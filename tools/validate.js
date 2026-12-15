'use strict';
/* Run: node tools/validate.js   (from the repository root). Exit code 1 on any error. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const errors = [];
const warnings = [];
const fail = message => errors.push(message);
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const {LESSON_TARGETS, FINAL_TARGETS, lessonGaps} = require('../lesson-standard.js');
const {correctionEnglish} = require('../corrections-en.js');

/* ---------- Catalogue ---------- */
const html = read('index.html');
const raw = html.match(/const LESSONS_RAW=`([\s\S]*?)`;/);
if (!raw) throw new Error('LESSONS_RAW not found in index.html');
const legacy = raw[1].trim().split('\n').filter(Boolean).map((line, id) => ({id, level: line.split('|')[0], title: line.split('|')[1]}));

const lessonFiles = ['cefr-lessons.js', 'lessons-a1.js', 'lessons-a2.js', 'lessons-b1.js', 'lessons-b2.js', 'lessons-c1.js', 'lessons-c2.js', 'a1-lessons.js'];
for (const file of lessonFiles) if (!html.includes(`src="./${file}"`)) fail(`index.html does not load ${file}`);
const lessonCode = lessonFiles.map(read).join('\n;\n') + '\n;({addedLessons, expandedLessons, expandedA1})';
const {addedLessons, expandedLessons, expandedA1} = vm.runInNewContext(lessonCode, {console});

const ordered = addedLessons.map((lesson, index) => [lesson.id ?? 119 + index, lesson]).sort((a, b) => a[0] - b[0]);
const catalogue = [...legacy];
for (const [id, lesson] of ordered) {
  if (id !== catalogue.length) fail(`Lesson id ${id} (${lesson.title}) breaks the sequence; expected ${catalogue.length}`);
  if (!LEVELS.includes(lesson.level)) fail(`Lesson ${id} has invalid level ${lesson.level}`);
  catalogue.push({id, level: lesson.level, title: lesson.title});
}
if (new Set(catalogue.map(lesson => lesson.id)).size !== catalogue.length) fail('Duplicate lesson ids');
if (legacy.length !== 119) fail(`Legacy catalogue changed: ${legacy.length} units instead of 119`);

/* Frozen ids: titles of existing units must never move. */
const frozenPath = path.join(__dirname, 'lesson-ids.json');
if (fs.existsSync(frozenPath)) {
  const frozen = JSON.parse(fs.readFileSync(frozenPath, 'utf8'));
  for (const [id, title] of Object.entries(frozen)) {
    if (!catalogue[id]) fail(`Frozen lesson ${id} (${title}) is missing`);
    else if (catalogue[id].title !== title) fail(`Lesson ${id} was "${title}" and is now "${catalogue[id].title}"`);
  }
}
if (process.argv.includes('--freeze')) {
  fs.writeFileSync(frozenPath, JSON.stringify(Object.fromEntries(catalogue.map(lesson => [lesson.id, lesson.title])), null, 1) + '\n');
}

const titleCount = new Map();
for (const lesson of catalogue) {
  const key = `${lesson.level}|${lesson.title.toLowerCase()}`;
  titleCount.set(key, [...(titleCount.get(key) || []), lesson.id]);
}
const knownDuplicates = new Set(['A1|directions']);
for (const [key, ids] of titleCount) if (ids.length > 1) (knownDuplicates.has(key) ? warnings : errors).push(`Duplicate title ${key} on ids ${ids.join(', ')}`);

/* ---------- Lesson content ---------- */
const workshops = new Map(Object.entries(expandedA1).map(([id, lesson]) => [Number(id), lesson]));
for (const [id, lesson] of ordered) workshops.set(id, lesson);
for (const [id, lesson] of Object.entries(expandedLessons)) {
  if (Number(id) >= 119) fail(`expandedLessons[${id}] should be edited in its own lesson entry instead`);
  if (!catalogue[id]) fail(`expandedLessons[${id}] has no catalogue unit`);
  else if (lesson.level && lesson.level !== catalogue[id].level) fail(`expandedLessons[${id}] level ${lesson.level} differs from catalogue ${catalogue[id].level}`);
  workshops.set(Number(id), lesson);
}
const questionKeys = new Map();
let lessonQuestions = 0;
const counts = Object.fromEntries(LEVELS.map(level => [level, {catalogue: 0, complete: 0, expanded: 0, questions: 0, target: LESSON_TARGETS[level]}]));
const incomplete = [];
for (const lesson of catalogue) {
  counts[lesson.level].catalogue += 1;
  const workshop = workshops.get(lesson.id);
  if (!workshop) continue;
  counts[lesson.level].expanded += 1;
  const gaps = lessonGaps(workshop);
  if (gaps.length) incomplete.push(`${lesson.id} ${lesson.level} ${lesson.title}: ${gaps.join('; ')}`);
  else counts[lesson.level].complete += 1;
  const fixes = Array.isArray(workshop.corrections) ? workshop.corrections : workshop.correction ? [workshop.correction] : [];
  for (const [, right, , english] of fixes) if (!english && !correctionEnglish[right]) fail(`Lesson ${lesson.id}: no English translation for the correction "${right}" (add it to corrections-en.js)`);
  for (const question of workshop.questions || []) {
    const [prompt, choices, key] = question;
    if (!Array.isArray(choices) || !Number.isInteger(key) || key < 0 || key >= choices.length) fail(`Lesson ${lesson.id}: invalid answer key for "${prompt}"`);
    const signature = `${String(prompt).trim().toLowerCase()}|${(choices || []).join('|').toLowerCase()}`;
    if (questionKeys.has(signature)) fail(`Duplicate question in lessons ${questionKeys.get(signature)} and ${lesson.id}: "${prompt}"`);
    questionKeys.set(signature, lesson.id);
    counts[lesson.level].questions += 1;
    lessonQuestions += 1;
  }
}
/* The greetings unit (id 0) keeps its legacy section in academy.js until upgraded. */
if (!workshops.has(0) && /greetingQuestions = \[/.test(read('academy.js'))) {
  counts.A1.expanded += 1;
  counts.A1.questions += 10;
  lessonQuestions += 10;
  incomplete.push('0 A1 Greetings: legacy section in academy.js');
}

/* ---------- Final exams ---------- */
const finalFiles = LEVELS.map(level => `finals-${level.toLowerCase()}.js`);
for (const file of ['lesson-standard.js', 'finals.js', ...finalFiles, 'corrections-en.js', 'learn-path.js']) if (!html.includes(`src="./${file}"`)) fail(`index.html does not load ${file}`);
const sandbox = {
  console, LEVELS, FINAL_TARGETS, PAGES: [], VIEWS: {exams4: () => ''}, state: {}, LESSONS: catalogue,
  save() {}, render() {}, toast() {}, addXP() {}, navigate5() {}, go() {}, audioBtn: () => '', esc: value => String(value), confirm: () => true,
  document: {addEventListener() {}}, window: {scrollTo() {}}
};
const engine = vm.runInNewContext([read('finals.js'), ...finalFiles.map(read), ';({finalBank, finalPassages, autoCorrect, finalSummary, buildFinalOrder, fxNorm})'].join('\n;\n'), sandbox);
const {finalBank, finalPassages, autoCorrect, finalSummary, buildFinalOrder} = engine;
const SKILLS = ['reading', 'listening', 'vocabulary', 'grammar', 'writing', 'speaking'];
const TYPES = ['mc', 'multi', 'fill', 'translate', 'order', 'conjugate', 'correct', 'speak', 'write'];
const taskIds = new Set();
const finalCounts = {};
for (const level of LEVELS) {
  const bank = finalBank[level];
  const prompts = new Set();
  const types = new Set();
  const bySkill = {};
  for (const task of bank) {
    const where = `${level} final ${task.id}`;
    if (!task.id || taskIds.has(task.id)) fail(`${where}: missing or duplicate id`);
    taskIds.add(task.id);
    if (!task.id.startsWith(level)) fail(`${where}: id should start with ${level}`);
    if (!SKILLS.includes(task.skill)) fail(`${where}: invalid skill ${task.skill}`);
    if (!TYPES.includes(task.type)) fail(`${where}: invalid type ${task.type}`);
    if (!task.topic || !task.q) fail(`${where}: topic and prompt are required`);
    if (!Array.isArray(task.lessons) || !task.lessons.length || task.lessons.some(id => !catalogue[id])) fail(`${where}: revision lessons must be valid lesson ids`);
    if (task.passage && !finalPassages[task.passage]) fail(`${where}: passage ${task.passage} not found`);
    if (task.skill === 'listening' && !(task.audio || finalPassages[task.passage]?.audio)) fail(`${where}: listening task has no audio`);
    const prompt = `${task.passage || ''}|${String(task.q).trim().toLowerCase()}`;
    if (prompts.has(prompt)) fail(`${where}: duplicate prompt "${task.q}"`);
    prompts.add(prompt);
    types.add(task.type);
    bySkill[task.skill] = (bySkill[task.skill] || 0) + 1;
    if (['speak', 'write'].includes(task.type)) {
      if (!Array.isArray(task.rubric) || task.rubric.length < 3 || !task.model) fail(`${where}: needs a rubric of 3+ criteria and a model response`);
      continue;
    }
    if (!task.explain) fail(`${where}: explanation required`);
    let right;
    let wrong;
    if (task.type === 'mc') {
      if (!Array.isArray(task.choices) || task.choices.length < 3 || new Set(task.choices).size !== task.choices.length) fail(`${where}: 3+ unique choices required`);
      if (!Number.isInteger(task.answer) || task.answer < 0 || task.answer >= task.choices.length) { fail(`${where}: invalid answer index`); continue; }
      right = task.answer;
      wrong = (task.answer + 1) % task.choices.length;
    } else if (task.type === 'multi') {
      if (!Array.isArray(task.choices) || task.choices.length < 4 || !Array.isArray(task.answer) || task.answer.length < 2 ||
        task.answer.some(index => !Number.isInteger(index) || index < 0 || index >= task.choices.length) || new Set(task.answer).size !== task.answer.length) { fail(`${where}: invalid multiple-select task`); continue; }
      right = [...task.answer];
      wrong = [task.answer[0]];
    } else if (task.type === 'order') {
      if (!Array.isArray(task.words) || task.words.length < 3) { fail(`${where}: order needs 3+ words`); continue; }
      right = task.words.map((_, index) => index);
      wrong = [...right].reverse();
    } else {
      if (!Array.isArray(task.answer) || !task.answer.length || task.answer.some(option => !String(option).trim())) { fail(`${where}: accepted answers required`); continue; }
      right = task.answer[0];
      wrong = 'zzz';
      if (task.type === 'correct' && task.answer.some(option => engine.fxNorm(option) === engine.fxNorm(task.q.replace(/^[^:]*:\s*/, '')))) fail(`${where}: the corrected answer equals the faulty sentence`);
    }
    if (!autoCorrect(task, right)) fail(`${where}: the model answer is not scored correct`);
    if (autoCorrect(task, wrong)) fail(`${where}: a wrong answer is scored correct`);
  }
  const order = buildFinalOrder(level);
  if (order.length !== bank.length || new Set(order).size !== bank.length) fail(`${level}: shuffled exam does not contain every task exactly once`);
  const skillSequence = order.map(id => bank.find(task => task.id === id).skill).filter((skill, index, list) => skill !== list[index - 1]);
  if (new Set(skillSequence).size !== skillSequence.length) fail(`${level}: shuffled exam splits a skill section`);
  finalCounts[level] = {tasks: bank.length, target: FINAL_TARGETS[level], bySkill, types: [...types].sort()};
}

/* Scoring rules */
const entry = (level, autoC, autoT, skills, productive, complete = true) => ({level, complete, threshold: ['C1', 'C2'].includes(level) ? 85 : 80, auto: {c: autoC, t: autoT}, skills, productive, topics: {}, wrong: []});
const check = (label, actual, expected) => { if (actual !== expected) fail(`Scoring rule "${label}": got ${actual}, expected ${expected}`); };
check('A1 80% with all skills ≥70% is mastery', finalSummary(entry('A1', 80, 100, {grammar: {c: 40, t: 50}, reading: {c: 40, t: 50}}, [])).status, 'mastery');
check('A1 79% is not mastery', finalSummary(entry('A1', 79, 100, {grammar: {c: 40, t: 50}, reading: {c: 39, t: 50}}, [])).status, 'not');
check('C1 84% is not mastery', finalSummary(entry('C1', 84, 100, {grammar: {c: 42, t: 50}, reading: {c: 42, t: 50}}, [])).status, 'not');
check('C1 85% is mastery', finalSummary(entry('C1', 85, 100, {grammar: {c: 43, t: 50}, reading: {c: 42, t: 50}}, [])).status, 'mastery');
check('One skill under 70% blocks mastery', finalSummary(entry('B2', 90, 100, {grammar: {c: 60, t: 60}, listening: {c: 20, t: 40}}, [])).status, 'not');
check('Draft bank never awards mastery', finalSummary(entry('A1', 100, 100, {grammar: {c: 100, t: 100}}, [], false)).status, 'draft');
const firstWrite = Object.values(finalBank).flat().find(task => task.type === 'write');
if (firstWrite) {
  check('Unreviewed writing is pending', finalSummary(entry(firstWrite.id.slice(0, 2), 100, 100, {grammar: {c: 100, t: 100}}, [{id: firstWrite.id, submitted: true, review: null}])).status, 'pending');
  const max = firstWrite.rubric.map(() => 2);
  check('Reviewed strong writing allows mastery', finalSummary(entry(firstWrite.id.slice(0, 2), 100, 100, {grammar: {c: 100, t: 100}}, [{id: firstWrite.id, submitted: true, review: {scores: max}}])).status, 'mastery');
  check('Reviewed weak writing blocks mastery', finalSummary(entry(firstWrite.id.slice(0, 2), 100, 100, {grammar: {c: 100, t: 100}}, [{id: firstWrite.id, submitted: true, review: {scores: max.map(() => 0)}}])).status, 'not');
}

/* ---------- Progress migration ---------- */
const progress = vm.runInNewContext(read('progress.js') + ';AcademyProgress', {});
const memory = values => ({getItem: key => key in values ? values[key] : null});
const v5 = {level: 'A2', done: [1, 2, 20], fav: ['ciao'], xp: 120, course5: {1: true}};
const fromV5 = progress.load(memory({italianAcademy5: JSON.stringify(v5)}));
if (JSON.stringify(fromV5.data) !== JSON.stringify(v5)) fail('V5 progress is not carried over');
const v6 = {...v5, workshopScores: {1: 9}, lessonRuns: {1: {step: 3, qi: 0, picks: []}}, finals: {runs: {}, history: [], view: {level: 'A1', result: null}}};
const fromV6 = progress.load(memory({italianAcademy6Preview: JSON.stringify(v6), italianAcademy5: JSON.stringify(v5)}));
if (JSON.stringify(fromV6.data) !== JSON.stringify(v6)) fail('V6 progress with new fields is not preserved');
try { progress.readBackup(JSON.stringify(progress.backup(memory({}), v6))); } catch (error) { fail(`Backup with new fields is rejected: ${error.message}`); }
if (progress.activeKey !== 'italianAcademy6Preview') fail('Storage key changed');

/* ---------- Offline ---------- */
const sw = read('sw.js');
const scripts = [...html.matchAll(/<(?:script src|link rel="stylesheet" href)="\.\/([^"]+)"/g)].map(match => match[1]);
for (const file of scripts) if (!sw.includes(`'./${file}'`)) fail(`sw.js does not cache ${file}`);

/* ---------- Report ---------- */
const sum = key => LEVELS.reduce((total, level) => total + counts[level][key], 0);
const finalTotal = LEVELS.reduce((total, level) => total + finalCounts[level].tasks, 0);
console.log('Level  Catalogue  Target  Complete  Expanded  Lesson Qs  Final tasks');
for (const level of LEVELS) {
  const c = counts[level];
  console.log(`${level}     ${String(c.catalogue).padStart(5)}  ${String(c.target).padStart(6)}  ${String(c.complete).padStart(8)}  ${String(c.expanded).padStart(8)}  ${String(c.questions).padStart(9)}  ${String(finalCounts[level].tasks).padStart(5)} / ${FINAL_TARGETS[level]}`);
}
console.log(`Total  ${String(sum('catalogue')).padStart(5)}  ${String(sum('target')).padStart(6)}  ${String(sum('complete')).padStart(8)}  ${String(sum('expanded')).padStart(8)}  ${String(lessonQuestions).padStart(9)}  ${String(finalTotal).padStart(5)} / 1350`);
for (const level of LEVELS) if (finalCounts[level].tasks) console.log(`${level} final skills: ${JSON.stringify(finalCounts[level].bySkill)} types: ${finalCounts[level].types.join(', ')}`);
if (process.argv.includes('--gaps')) { console.log('\nExpanded but below the standard:'); incomplete.forEach(item => console.log('  ' + item)); }
else console.log(`\n${incomplete.length} expanded units are below the complete-lesson standard (run with --gaps to list).`);
warnings.forEach(item => console.log('Warning: ' + item));
errors.forEach(item => console.log('ERROR: ' + item));
console.log(errors.length ? `\n${errors.length} errors` : '\nAll checks passed.');
fs.writeFileSync(path.join(__dirname, 'counts.json'), JSON.stringify({counts, finalCounts, lessonQuestions, finalTotal, incomplete: incomplete.length}, null, 1) + '\n');
process.exit(errors.length ? 1 : 0);
