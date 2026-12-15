'use strict';

/* CEFR final exams. Separate from lesson quizzes, practice exams and Patente B.
   Bank files (finals-a1.js … finals-c2.js) push tasks into finalBank and passages into finalPassages. */
const finalBank = {A1: [], A2: [], B1: [], B2: [], C1: [], C2: []};
const finalPassages = {};
const FINAL_SKILLS = ['reading', 'listening', 'vocabulary', 'grammar', 'writing', 'speaking'];
const SKILL_NAMES = {reading: 'Reading', listening: 'Listening', vocabulary: 'Vocabulary', grammar: 'Grammar', writing: 'Writing', speaking: 'Speaking'};
const CHOICE_TYPES = new Set(['mc', 'multi']);
const TEXT_TYPES = new Set(['fill', 'translate', 'conjugate', 'correct']);
const PRODUCTIVE_TYPES = new Set(['speak', 'write']);
const masteryThreshold = level => ['C1', 'C2'].includes(level) ? 85 : 80;

const fxRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
function finalsState() {
  if (!fxRecord(state.finals)) state.finals = {};
  if (!fxRecord(state.finals.runs)) state.finals.runs = {};
  if (!Array.isArray(state.finals.history)) state.finals.history = [];
  if (!fxRecord(state.finals.view)) state.finals.view = {level: 'A1', result: null};
  return state.finals;
}
const fxNorm = value => String(value ?? '').normalize('NFC').toLowerCase().replace(/[’‘`´]/g, "'")
  .replace(/[.,!?;:«»"“”()¿¡]/g, ' ').replace(/\s*'\s*/g, "'").replace(/\s+/g, ' ').trim();
const fxShuffle = list => {
  const copy = [...list];
  for (let index = copy.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
};
const fxTask = (level, id) => finalBank[level].find(task => task.id === id);
const accepted = task => task.type === 'order' ? (task.answer || [task.words.join(' ')]) : task.answer;

/* Shuffle within skill and topic groups so every exam keeps the intended coverage. */
function buildFinalOrder(level) {
  const order = [];
  for (const skill of FINAL_SKILLS) {
    const topics = new Map();
    for (const task of finalBank[level].filter(item => item.skill === skill)) {
      if (!topics.has(task.topic)) topics.set(task.topic, new Map());
      const units = topics.get(task.topic);
      const unit = task.passage ? `p:${task.passage}` : `t:${task.id}`;
      if (!units.has(unit)) units.set(unit, []);
      units.get(unit).push(task.id);
    }
    for (const units of fxShuffle([...topics.values()])) {
      for (const unit of fxShuffle([...units.values()])) order.push(...unit);
    }
  }
  return order;
}

function startFinal(level) {
  const finals = finalsState();
  const order = buildFinalOrder(level);
  const perm = {};
  for (const id of order) {
    const task = fxTask(level, id);
    if (CHOICE_TYPES.has(task.type)) perm[id] = fxShuffle(task.choices.map((_, index) => index));
    if (task.type === 'order') perm[id] = fxShuffle(task.words.map((_, index) => index));
  }
  finals.runs[level] = {level, order, perm, answers: {}, i: 0, startedAt: new Date().toISOString(), bankSize: order.length};
  finals.view = {level, result: null};
  save();
  render();
  window.scrollTo(0, 0);
}

function answered(task, answer) {
  if (answer === undefined || answer === null) return false;
  if (task.type === 'mc') return Number.isInteger(answer);
  if (task.type === 'multi' || task.type === 'order') return Array.isArray(answer) && answer.length > 0;
  if (TEXT_TYPES.has(task.type)) return String(answer).trim() !== '';
  if (task.type === 'speak') return fxRecord(answer) && answer.spoken === true;
  if (task.type === 'write') return fxRecord(answer) && String(answer.text || '').trim().length > 0;
  return false;
}

function autoCorrect(task, answer) {
  if (!answered(task, answer)) return false;
  if (task.type === 'mc') return answer === task.answer;
  if (task.type === 'multi') {
    const given = [...answer].sort((a, b) => a - b).join(',');
    return given === [...task.answer].sort((a, b) => a - b).join(',');
  }
  if (task.type === 'order') {
    const sentence = fxNorm(answer.map(index => task.words[index]).join(' '));
    return accepted(task).some(option => fxNorm(option) === sentence);
  }
  return task.answer.some(option => fxNorm(option) === fxNorm(answer));
}

function shownAnswer(task, answer) {
  if (!answered(task, answer)) return 'No answer';
  if (task.type === 'mc') return task.choices[answer];
  if (task.type === 'multi') return answer.map(index => task.choices[index]).join(' · ');
  if (task.type === 'order') return answer.map(index => task.words[index]).join(' ');
  if (PRODUCTIVE_TYPES.has(task.type)) return answer.text || (answer.spoken ? 'Spoken response' : 'No answer');
  return String(answer);
}
function correctAnswer(task) {
  if (task.type === 'mc') return task.choices[task.answer];
  if (task.type === 'multi') return task.answer.map(index => task.choices[index]).join(' · ');
  if (PRODUCTIVE_TYPES.has(task.type)) return task.model;
  return accepted(task).join(' / ');
}

function submitFinal(level) {
  const finals = finalsState();
  const run = finals.runs[level];
  if (!run) return;
  const skills = {};
  const topics = {};
  const wrong = [];
  const productive = [];
  let correct = 0;
  let total = 0;
  for (const id of run.order) {
    const task = fxTask(level, id);
    if (!task) continue;
    const answer = run.answers[id];
    if (PRODUCTIVE_TYPES.has(task.type)) {
      productive.push({id, response: answered(task, answer) ? shownAnswer(task, answer) : '', submitted: answered(task, answer), review: null});
      continue;
    }
    const ok = autoCorrect(task, answer);
    correct += Number(ok);
    total += 1;
    skills[task.skill] = skills[task.skill] || {c: 0, t: 0};
    skills[task.skill].c += Number(ok);
    skills[task.skill].t += 1;
    topics[task.topic] = topics[task.topic] || {c: 0, t: 0, lessons: []};
    topics[task.topic].c += Number(ok);
    topics[task.topic].t += 1;
    for (const lesson of task.lessons || []) if (!topics[task.topic].lessons.includes(lesson)) topics[task.topic].lessons.push(lesson);
    if (!ok) wrong.push({id, given: shownAnswer(task, answer)});
  }
  const entry = {
    id: Date.now().toString(36), level, date: new Date().toISOString(), startedAt: run.startedAt,
    bankSize: run.order.length, target: FINAL_TARGETS[level], complete: run.order.length >= FINAL_TARGETS[level],
    auto: {c: correct, t: total}, skills, topics, wrong, productive, threshold: masteryThreshold(level)
  };
  finals.history.push(entry);
  if (finals.history.length > 30) finals.history.splice(0, finals.history.length - 30);
  delete finals.runs[level];
  finals.view = {level, result: entry.id};
  addXP(Math.round(correct / Math.max(1, total) * 50));
  save();
  render();
  window.scrollTo(0, 0);
}

/* Status rules: 80% (A1–B2) or 85% (C1–C2) overall, at least 70% in every assessed skill,
   and every speaking and writing task manually reviewed. A submitted response never counts on its own. */
function finalSummary(entry) {
  const skills = Object.fromEntries(Object.entries(entry.skills).map(([skill, value]) => [skill, {...value}]));
  let points = entry.auto.c;
  let possible = entry.auto.t;
  let pending = 0;
  for (const item of entry.productive) {
    const task = fxTask(entry.level, item.id);
    if (!task) continue;
    skills[task.skill] = skills[task.skill] || {c: 0, t: 0};
    skills[task.skill].t += 1;
    possible += 1;
    if (!item.review) { pending += 1; continue; }
    const max = task.rubric.length * 2;
    const score = item.review.scores.reduce((sum, value) => sum + value, 0) / max;
    skills[task.skill].c += score;
    points += score;
  }
  const overall = possible ? points / possible * 100 : 0;
  const weakSkills = Object.entries(skills).filter(([, value]) => value.t && value.c / value.t * 100 < 70).map(([skill]) => skill);
  let status = 'not';
  if (!entry.complete) status = 'draft';
  else if (pending) status = 'pending';
  else if (overall >= entry.threshold && !weakSkills.length) status = 'mastery';
  return {skills, overall, pending, weakSkills, status};
}
const statusLabel = {
  mastery: ['is-mastery', 'Internal app mastery achieved'],
  pending: ['is-pending', 'Awaiting speaking and writing review'],
  not: ['is-not', 'Mastery not yet reached'],
  draft: ['is-pending', 'Draft exam · bank still in development']
};

/* ---------- Views ---------- */
function openFinal(level) {
  finalsState().view = {level, result: null};
  save();
  navigate5('finals');
}
function openFinalResult(level, id) {
  finalsState().view = {level, result: id};
  save();
  navigate5('finals');
}

function finalTaskBody(task, answer, run) {
  const passage = task.passage ? finalPassages[task.passage] : null;
  let body = '';
  if (passage && passage.audio) body += `<div class="lp-say">${audioBtn(passage.text, 'lp-big-audio')}<span class="lp-hint">${esc(passage.title || 'Listen')} · replay as needed. The transcript appears in your corrections.</span></div>`;
  else if (passage) body += `<h3>${esc(passage.title || 'Read the text')}</h3><div class="lp-passage" lang="it">${esc(passage.text)}</div>`;
  if (task.audio) body += `<div class="lp-say">${audioBtn(task.audio, 'lp-big-audio')}<span class="lp-hint">Listen</span></div>`;
  body += `<h2 class="lp-q">${esc(task.q)}</h2>`;
  if (task.type === 'mc' || task.type === 'multi') {
    const multi = task.type === 'multi';
    body += multi ? '<p class="lp-hint">Choose every correct answer.</p>' : '';
    body += `<div class="lp-choices">${run.perm[task.id].map(index => {
      const picked = multi ? Array.isArray(answer) && answer.includes(index) : answer === index;
      return `<button class="lp-choice ${picked ? 'is-picked' : ''}" aria-pressed="${picked}" onclick="fxChoose('${task.id}', ${index})">${esc(task.choices[index])}</button>`;
    }).join('')}</div>`;
  } else if (TEXT_TYPES.has(task.type)) {
    const hint = {fill: 'Type the missing word or words.', translate: 'Type your Italian translation.', conjugate: 'Type the correct verb form.', correct: 'Type the corrected sentence.'}[task.type];
    body += `<label class="lp-hint" for="fxText">${hint}</label><input type="text" id="fxText" data-task="${esc(task.id)}" lang="it" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(answer ?? '')}">`;
  } else if (task.type === 'order') {
    const chosen = Array.isArray(answer) ? answer : [];
    body += `<p class="lp-hint">Tap the words in the right order.</p><div class="fx-chips fx-built" lang="it">${chosen.map(index => `<span class="fx-chip">${esc(task.words[index])}</span>`).join('') || '<span class="lp-hint">Your sentence appears here.</span>'}</div>
      <div class="fx-chips" lang="it">${run.perm[task.id].map(index => `<button class="fx-chip" ${chosen.includes(index) ? 'disabled' : ''} onclick="fxWord('${task.id}', ${index})">${esc(task.words[index])}</button>`).join('')}</div>
      <button onclick="fxUndoWord('${task.id}')">Undo last word</button> <button onclick="fxClearWords('${task.id}')">Clear</button>`;
  } else if (task.type === 'write') {
    body += `<p class="lp-hint">Write in Italian. After you submit, you or a tutor will score it with the rubric.</p><textarea id="fxText" data-task="${esc(task.id)}" rows="7" lang="it">${esc(answer?.text || '')}</textarea>`;
  } else if (task.type === 'speak') {
    body += `<p class="lp-hint">Speak your answer aloud for about ${esc(task.seconds || 60)} seconds. Use the Voice lab or your phone to record it so a tutor can review it. You can note what you said below.</p>
      <textarea id="fxText" data-task="${esc(task.id)}" rows="4" lang="it" placeholder="Optional notes or transcript">${esc(answer?.text || '')}</textarea>
      <label class="fx-confirm"><input type="checkbox" ${answer?.spoken ? 'checked' : ''} onchange="fxSpoken('${task.id}', this.checked)"> I have spoken my answer aloud</label>`;
  }
  return body;
}

function finalRunView(level, run) {
  const total = run.order.length;
  if (run.i >= total) {
    const missing = run.order.filter(id => !answered(fxTask(level, id), run.answers[id])).length;
    return `<div class="fx-page"><div class="lp-top"><button class="lp-close" onclick="fxExit()" aria-label="Save and leave the exam">✕</button><div class="lp-bar"><i style="width:100%"></i></div></div>
      <section class="fx-card"><h1>Ready to submit?</h1><p>${total - missing} of ${total} tasks answered.${missing ? ` ${missing} unanswered tasks will be marked wrong.` : ''}</p>
      <p>Automatic tasks are scored straight away. Speaking and writing tasks wait for a manual review before any mastery result.</p>
      <div class="fx-actions">${missing ? `<button onclick="fxFirstMissing('${level}')">Go to first unanswered</button>` : ''}<button onclick="fxMove('${level}', -1)">Back</button>
      <button class="primary" onclick="submitFinal('${level}')">Submit exam</button></div></section></div>`;
  }
  const task = fxTask(level, run.order[run.i]);
  const percent = Math.round(run.i / total * 100);
  return `<div class="fx-page"><div class="lp-top"><button class="lp-close" onclick="fxExit()" aria-label="Save and leave the exam">✕</button>
    <div class="lp-bar" role="progressbar" aria-label="Exam progress" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100"><i style="width:${percent}%"></i></div>
    <span class="lp-stepcount">${run.i + 1}/${total}</span></div>
    <p class="lp-crumbs">${esc(level)} final exam · progress saves after every answer</p>
    <section class="fx-card" aria-live="polite"><span class="fx-tag">${esc(SKILL_NAMES[task.skill])}</span><span class="fx-tag">${esc(task.topic)}</span>${finalTaskBody(task, run.answers[task.id], run)}</section>
    <div class="fx-actions">${run.i ? `<button onclick="fxMove('${level}', -1)">Back</button>` : '<span></span>'}
      <button class="primary" onclick="fxMove('${level}', 1)">${run.i + 1 === total ? 'Review and submit' : 'Next'}</button></div></div>`;
}

function finalResultView(entry) {
  const summary = finalSummary(entry);
  const [badgeClass, badgeText] = statusLabel[summary.status];
  const weakTopics = Object.entries(entry.topics).filter(([, value]) => value.c / value.t < 0.7).sort((a, b) => a[1].c / a[1].t - b[1].c / b[1].t);
  const level = entry.level;
  return `<div class="fx-page"><nav class="lp-crumbs"><button onclick="go('exams4')">Exams</button> › ${esc(level)} final exam result</nav>
    <section class="fx-card"><h1>${esc(level)} final exam</h1><p>${esc(entry.date.slice(0, 10))} · ${entry.bankSize} tasks</p>
      <p><span class="fx-badge ${badgeClass}">${badgeText}</span></p>
      <p><b>${summary.pending ? 'Automatic tasks: ' : 'Overall: '}${summary.pending ? `${Math.round(entry.auto.c / Math.max(1, entry.auto.t) * 100)}%` : `${Math.round(summary.overall)}%`}</b> · mastery needs ${entry.threshold}% overall and 70% in each skill.</p>
      <p class="lp-hint">This is an internal app mastery check, not an official CEFR certificate.</p>
      ${Object.entries(summary.skills).map(([skill, value]) => {
        const pct = value.t ? Math.round(value.c / value.t * 100) : 0;
        const waiting = ['writing', 'speaking'].includes(skill) && entry.productive.some(item => !item.review && fxTask(level, item.id)?.skill === skill);
        return `<div class="fx-skill"><span>${esc(SKILL_NAMES[skill])}</span><div class="lp-meter"><i style="width:${waiting ? 0 : pct}%"></i></div><b>${waiting ? 'review' : pct + '%'}</b></div>`;
      }).join('')}</section>
    ${weakTopics.length ? `<section class="fx-card"><h2>Topics to revise</h2>${weakTopics.map(([topic, value]) => `<p><b>${esc(topic)}</b> · ${value.c}/${value.t}</p>
      <div class="row">${value.lessons.filter(id => LESSONS[id]).map(id => `<button onclick="openChallengeLesson(${id})">${esc(LESSONS[id].title)}</button>`).join('')}</div>`).join('')}</section>` : ''}
    ${entry.productive.length ? `<section class="fx-card"><h2>Speaking and writing review</h2><p>Score each criterion: 0 not shown, 1 partly, 2 fully. A tutor review is the most reliable.</p>
      ${entry.productive.map((item, index) => {
        const task = fxTask(level, item.id);
        if (!task) return '';
        return `<details ${item.review ? '' : 'open'}><summary>${item.review ? '✓' : '○'} ${esc(SKILL_NAMES[task.skill])}: ${esc(task.q)}</summary>
          <p><b>Response:</b> <span lang="it">${esc(item.response || 'No response submitted')}</span></p>
          <p><b>Model:</b> <span lang="it">${esc(task.model)}</span> ${audioBtn(task.model)}</p>
          <form class="fx-rubric" onsubmit="fxReview(event, '${entry.id}', ${index})">${task.rubric.map((criterion, c) => `<label>${esc(criterion)}
            <select name="c${c}">${[0, 1, 2].map(score => `<option value="${score}" ${item.review?.scores[c] === score ? 'selected' : ''}>${score}</option>`).join('')}</select></label>`).join('')}
            <label>Reviewed by <select name="reviewer"><option value="tutor" ${item.review?.reviewer === 'tutor' ? 'selected' : ''}>Tutor or teacher</option><option value="self" ${item.review?.reviewer === 'self' ? 'selected' : ''}>Self-review</option></select></label>
            ${item.submitted ? `<button class="primary" type="submit">${item.review ? 'Update review' : 'Save review'}</button>` : '<p>No response was submitted, so this task scores 0.</p><button type="submit">Record score of 0</button>'}</form></details>`;
      }).join('')}</section>` : ''}
    <section class="fx-card"><h2>Corrections</h2>${entry.wrong.length ? entry.wrong.map(item => {
      const task = fxTask(level, item.id);
      if (!task) return '';
      const passage = task.passage ? finalPassages[task.passage] : null;
      return `<details><summary>✗ ${esc(task.q)}</summary><p>Your answer: ${esc(item.given)}</p><p>Correct: <b lang="it">${esc(correctAnswer(task))}</b></p>
        <p>${esc(task.explain)}</p>${passage?.audio ? `<p class="lp-hint">Transcript: <span lang="it">${esc(passage.text)}</span></p>` : ''}${task.audio ? `<p class="lp-hint">Transcript: <span lang="it">${esc(task.audio)}</span></p>` : ''}</details>`;
    }).join('') : '<p>No automatic task was wrong.</p>'}</section>
    <div class="fx-actions"><button onclick="go('exams4')">Exam centre</button><button class="primary" onclick="openFinal('${level}')">Back to ${esc(level)} final</button></div></div>`;
}

function finalIntroView(level) {
  const finals = finalsState();
  const bank = finalBank[level];
  const target = FINAL_TARGETS[level];
  const run = finals.runs[level];
  const history = finals.history.filter(entry => entry.level === level).slice().reverse();
  const counts = FINAL_SKILLS.map(skill => [skill, bank.filter(task => task.skill === skill).length]).filter(([, count]) => count);
  return `<div class="fx-page"><nav class="lp-crumbs"><button onclick="go('exams4')">Exams</button> › ${esc(level)} final exam</nav>
    <section class="fx-card"><h1>${esc(level)} final exam</h1>
      <p>${bank.length >= target ? `${target} tasks covering the whole ${esc(level)} level.` : `In development: ${bank.length} of ${target} tasks written. You can try the draft, but it cannot award mastery.`}</p>
      <p>Mastery needs ${masteryThreshold(level)}% overall and at least 70% in each skill. Speaking and writing are scored by manual review. Separate from Patente B practice.</p>
      <p>${counts.map(([skill, count]) => `<span class="fx-tag">${esc(SKILL_NAMES[skill])} · ${count}</span>`).join(' ')}</p>
      <div class="fx-actions">${run ? `<button onclick="fxRestart('${level}')">Start again</button><button class="primary" onclick="fxResume('${level}')">Resume · task ${Math.min(run.i + 1, run.order.length)} of ${run.order.length}</button>` :
        `<button class="primary" ${bank.length ? '' : 'disabled'} onclick="startFinal('${level}')">${bank.length >= target ? 'Start the final exam' : 'Try the draft exam'}</button>`}</div></section>
    <section class="fx-card"><h2>Exam history</h2>${history.length ? history.map(entry => {
      const summary = finalSummary(entry);
      return `<p><button onclick="openFinalResult('${level}', '${entry.id}')">${esc(entry.date.slice(0, 10))} · ${summary.pending ? `${Math.round(entry.auto.c / Math.max(1, entry.auto.t) * 100)}% automatic` : `${Math.round(summary.overall)}%`} · ${statusLabel[summary.status][1]}</button></p>`;
    }).join('') : '<p>No attempts yet.</p>'}</section></div>`;
}

let fxReading = false;
VIEWS.finals = () => {
  const finals = finalsState();
  const level = LEVELS.includes(finals.view.level) ? finals.view.level : 'A1';
  if (finals.view.result) {
    const entry = finals.history.find(item => item.id === finals.view.result);
    if (entry) return finalResultView(entry);
  }
  if (finals.runs[level] && fxReading) return finalRunView(level, finals.runs[level]);
  return finalIntroView(level);
};
PAGES.push({id: 'finals', label: 'Final exam', icon: '🏁'});

function fxResume(level) { fxReading = true; finalsState().view = {level, result: null}; render(); window.scrollTo(0, 0); }
function fxRestart(level) { if (confirm('Start a new attempt? Your saved answers for this attempt will be cleared.')) { fxReading = true; startFinal(level); } }
const startFinalBase = startFinal;
startFinal = level => { fxReading = true; startFinalBase(level); };
function fxExit() { fxReading = false; save(); render(); toast('Exam saved. Resume it any time.'); }
function fxRun() { const view = finalsState().view; return finalsState().runs[view.level]; }
function fxMove(level, delta) {
  const run = finalsState().runs[level];
  run.i = Math.min(Math.max(run.i + delta, 0), run.order.length);
  save(); render(); window.scrollTo(0, 0);
}
function fxFirstMissing(level) {
  const run = finalsState().runs[level];
  run.i = Math.max(0, run.order.findIndex(id => !answered(fxTask(level, id), run.answers[id])));
  save(); render(); window.scrollTo(0, 0);
}
function fxChoose(id, index) {
  const run = fxRun();
  const task = fxTask(run.level, id);
  if (task.type === 'multi') {
    const current = Array.isArray(run.answers[id]) ? run.answers[id] : [];
    run.answers[id] = current.includes(index) ? current.filter(item => item !== index) : [...current, index];
  } else run.answers[id] = index;
  save(); render();
}
function fxWord(id, index) { const run = fxRun(); run.answers[id] = [...(run.answers[id] || []), index]; save(); render(); }
function fxUndoWord(id) { const run = fxRun(); run.answers[id] = (run.answers[id] || []).slice(0, -1); save(); render(); }
function fxClearWords(id) { const run = fxRun(); run.answers[id] = []; save(); render(); }
function fxSpoken(id, spoken) { const run = fxRun(); run.answers[id] = {...(fxRecord(run.answers[id]) ? run.answers[id] : {}), spoken}; save(); }
document.addEventListener('input', event => {
  if (event.target.id !== 'fxText') return;
  const run = fxRun();
  if (!run) return;
  const id = event.target.dataset.task;
  const task = fxTask(run.level, id);
  if (PRODUCTIVE_TYPES.has(task.type)) run.answers[id] = {...(fxRecord(run.answers[id]) ? run.answers[id] : {}), text: event.target.value};
  else run.answers[id] = event.target.value;
  save();
});
document.addEventListener('keydown', event => {
  if (event.target.id === 'fxText' && event.target.tagName === 'INPUT' && event.key === 'Enter') { event.preventDefault(); fxMove(fxRun().level, 1); }
});
function fxReview(event, entryId, index) {
  event.preventDefault();
  const entry = finalsState().history.find(item => item.id === entryId);
  const task = fxTask(entry.level, entry.productive[index].id);
  const form = new FormData(event.target);
  entry.productive[index].review = {scores: task.rubric.map((_, c) => Number(form.get(`c${c}`)) || 0), reviewer: form.get('reviewer') === 'self' ? 'self' : 'tutor', date: new Date().toISOString()};
  if (!entry.productive[index].submitted) entry.productive[index].review.scores = task.rubric.map(() => 0);
  save(); render(); toast('Review saved.');
}

/* Exam centre: final exams first, then the existing practice tools and history. */
const examCentreBefore = VIEWS.exams4;
VIEWS.exams4 = () => {
  const finals = finalsState();
  return `<section class="fx-card"><h2>CEFR final exams</h2><p>One comprehensive exam per level. Lesson quizzes and practice sessions are separate and do not count as finals.</p>
    <div class="fx-levels">${LEVELS.map(level => {
      const bank = finalBank[level].length;
      const last = finals.history.filter(entry => entry.level === level).at(-1);
      const summary = last && finalSummary(last);
      return `<article class="fx-level"><h3>${level}</h3><p>${bank >= FINAL_TARGETS[level] ? `${FINAL_TARGETS[level]} tasks` : `${bank} of ${FINAL_TARGETS[level]} tasks written`}</p>
        <p>${finals.runs[level] ? 'Attempt saved · resume any time' : summary ? statusLabel[summary.status][1] : 'Not attempted'}</p>
        <button onclick="openFinal('${level}')">${finals.runs[level] ? 'Resume' : 'Open'}</button></article>`;
    }).join('')}</div></section>` + examCentreBefore();
};
