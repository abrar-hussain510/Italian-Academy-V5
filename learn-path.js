'use strict';

/* Learn tab: lesson path per level and a one-step-at-a-time lesson screen.
   The dashboard, five tabs and academy directory are unchanged. */

for (const [id, lesson] of Object.entries(expandedLessons)) lessonWorkshops.set(Number(id), lesson);

const lessonIsComplete = id => lessonWorkshops.has(id) && lessonGaps(lessonWorkshops.get(id)).length === 0;
const lessonIsDone = id => state.done.includes(id);
function lessonRuns() {
  if (!state.lessonRuns || typeof state.lessonRuns !== 'object' || Array.isArray(state.lessonRuns)) state.lessonRuns = {};
  return state.lessonRuns;
}
function curriculumCounts() {
  const rows = LEVELS.map(level => {
    const ids = LESSONS.filter(lesson => lesson.level === level).map(lesson => lesson.id);
    return {level, catalogue: ids.length, complete: ids.filter(lessonIsComplete).length, target: LESSON_TARGETS[level],
      done: ids.filter(lessonIsDone).length};
  });
  const sum = key => rows.reduce((total, row) => total + row[key], 0);
  return {rows, catalogue: sum('catalogue'), complete: sum('complete'), target: sum('target'), done: sum('done')};
}

/* ---------- Path ---------- */
const pathOffsets = [0, 34, 52, 34, 0, -34, -52, -34];
/* Short topic names for path units, keyed by the first lesson ID in the unit.
   Units without a name fall back to their first two lesson titles. */
const unitThemes = {
  A1: {0: 'First steps: greetings, sounds, numbers, family', 6: 'Core grammar: essere, avere and the present', 12: 'Everyday life: shopping, routine, weather, home',
    18: 'Work, travel and sentence basics', 90: 'Getting things done: modals, past, instructions', 111: 'Around town: position, size, routes and buses',
    126: 'Meeting people: places, age, nationality, free time', 132: 'Travel and services: hotel, train, restaurant', 138: 'Class and market'}
};
function unitTheme(level, unit) {
  return unitThemes[level]?.[unit[0].id] || unit.map(item => item.title).slice(0, 2).join(' · ') + (unit.length > 2 ? ' …' : '');
}

function pathView() {
  const level = LEVELS.includes(state.level) ? state.level : 'A1';
  const lessons = LESSONS.filter(lesson => lesson.level === level);
  const done = lessons.filter(lesson => lessonIsDone(lesson.id)).length;
  const next = lessons.find(lesson => !lessonIsDone(lesson.id));
  const complete = lessons.filter(lesson => lessonIsComplete(lesson.id)).length;
  const units = [];
  for (let index = 0; index < lessons.length; index += 6) units.push(lessons.slice(index, index + 6));
  const finalTasks = (finalBank[level] || []).length;
  const percent = lessons.length ? Math.round(done / lessons.length * 100) : 0;
  return `<div class="lp-path-page">
    <header class="lp-path-head">
      <div><h1>Learn Italian</h1><p>${esc(levelName(level))} · follow the path or open any lesson.</p></div>
      <div class="lp-levels" role="group" aria-label="Course level">${LEVELS.map(item =>
        `<button ${item === level ? 'aria-current="true"' : ''} onclick="level4('${item}')">${item}</button>`).join('')}</div>
    </header>
    <section class="lp-stats" aria-label="Level progress">
      <div><b>${done} / ${lessons.length}</b><small>lessons finished</small></div>
      <div><b>${complete} / ${LESSON_TARGETS[level]}</b><small>full lessons written</small></div>
      <div><b>${state.xp || 0}</b><small>XP</small></div>
      <div class="lp-meter" role="progressbar" aria-label="${level} lessons finished" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100"><i style="width:${percent}%"></i></div>
    </section>
    ${next ? `<button class="lp-continue" onclick="courseOpen5(${next.id})"><span>Continue</span><b>${esc(next.title)}</b></button>` : ''}
    ${units.map((unit, unitIndex) => `<section class="lp-unit" aria-labelledby="lpUnit${unitIndex}">
      <div class="lp-unit-banner lp-tint-${unitIndex % 4}"><small>${level} · Unit ${unitIndex + 1} · lessons ${unitIndex * 6 + 1}–${unitIndex * 6 + unit.length}</small><h2 id="lpUnit${unitIndex}">${esc(unitTheme(level, unit))}</h2></div>
      <ol class="lp-nodes">${unit.map((lesson, index) => {
        const finished = lessonIsDone(lesson.id);
        const full = lessonIsComplete(lesson.id);
        const isNext = lesson === next;
        const number = unitIndex * 6 + index + 1;
        return `<li style="--x:${pathOffsets[(unitIndex * 6 + index) % pathOffsets.length]}px">
          <button class="lp-node ${finished ? 'is-done' : ''} ${isNext ? 'is-next' : ''} ${full ? '' : 'is-short'}" onclick="courseOpen5(${lesson.id})"
            aria-label="Lesson ${number}: ${esc(lesson.title)}${finished ? ', finished' : ''}${full ? '' : ', short unit'}">
            <span class="lp-orb" aria-hidden="true">${finished ? '✓' : esc(lesson.emoji || '📘')}</span>
            <span class="lp-node-text"><b>${esc(lesson.title)}</b><small>${isNext ? 'Up next' : finished ? 'Finished' : full ? `Lesson ${number}` : `Lesson ${number} · short unit`}</small></span>
          </button></li>`;
      }).join('')}</ol></section>`).join('')}
    <section class="lp-unit"><button class="lp-checkpoint" onclick="openFinal('${level}')">
      <span class="lp-orb" aria-hidden="true">🏁</span><span><b>${level} final exam</b>
      <small>${finalTasks >= FINAL_TARGETS[level] ? `${FINAL_TARGETS[level]} tasks · internal mastery check` : `In development · ${finalTasks} of ${FINAL_TARGETS[level]} tasks written`}</small></span></button></section>
  </div>`;
}

/* ---------- Lesson flow ---------- */
function lessonSteps(lesson) {
  const steps = [['goals', 'Goals']];
  if (lesson.pronunciation) steps.push(['sounds', 'Sounds']);
  steps.push(['words', 'Words'], ['build', 'Build sentences'], ['talk', 'Conversation'], ['read', 'Reading'], ['listen', 'Listening'],
    ['speak', 'Speaking'], ['write', 'Writing'], ['mistakes', 'Common mistakes'], ['quiz', 'Lesson quiz']);
  return steps;
}
function lessonRun(id) {
  const runs = lessonRuns();
  const run = runs[id];
  if (!run || typeof run !== 'object' || !Number.isInteger(run.step) || !Array.isArray(run.picks)) runs[id] = {step: 0, qi: 0, picks: []};
  return runs[id];
}
function corrections(lesson) {
  return Array.isArray(lesson.corrections) ? lesson.corrections : lesson.correction ? [lesson.correction] : [];
}
const line = (italian, english, speaker = '') => `<div class="lp-line">${speaker ? `<b>${esc(speaker)}</b>` : ''}
  <p lang="it">${esc(italian)} ${audioBtn(italian)}</p>${english ? `<p class="lp-en">${esc(english)}</p>` : ''}</div>`;

function stepBody(lesson, key, run, id) {
  const [italian, english] = lesson.explanation;
  switch (key) {
    case 'goals': return `<h2>What you will learn</h2><ul class="lp-goals">${lesson.objectives.map(item => `<li>${esc(item)}</li>`).join('')}</ul>
      <h3>In Italiano</h3><p lang="it">${esc(italian)}</p><h3>In English</h3><p>${esc(english)}</p>`;
    case 'sounds': return `<h2>Pronunciation</h2><p>${esc(lesson.pronunciation[0])}</p>
      <div class="lp-say"><p lang="it">${esc(lesson.pronunciation[1])}</p>${audioBtn(lesson.pronunciation[1], 'lp-big-audio')}</div>
      <p class="lp-hint">Listen, then repeat aloud. Change the audio speed in the menu if needed.</p>`;
    case 'words': return `<h2>Vocabulary</h2><div class="lp-words">${lesson.words.map(([word, gender, plural, translation, example, exampleEn]) => `<article class="lp-word">
      <h3 lang="it">${esc(word)} ${audioBtn(word)}</h3><p><b>${esc(translation)}</b> · ${esc(gender)}${plural && plural !== '—' ? ` · plural <span lang="it">${esc(plural)}</span>` : ''}</p>
      ${example ? `<p lang="it" class="lp-ex">${esc(example)} ${audioBtn(example)}</p>` : ''}${exampleEn ? `<p class="lp-en">${esc(exampleEn)}</p>` : ''}</article>`).join('')}</div>`;
    case 'build': return `<h2>Build the sentence</h2><p>${esc(lesson.construction)}</p>
      ${(lesson.patterns || []).map(([it, en]) => line(it, en)).join('')}
      <h3>${esc(lesson.verb[0])}</h3><p lang="it" class="lp-forms">${esc(lesson.verb[1])} ${audioBtn(lesson.verb[1])}</p>
      <h3>Formal and informal</h3>${lesson.registers.map(([register, it, en]) => line(it, en, register)).join('')}`;
    case 'talk': return `<h2>Conversation</h2>${audioBtn(lesson.dialogue.map(row => row[1]).join(' '), 'lp-big-audio')} <span class="lp-hint">Play the whole conversation</span>
      ${lesson.dialogue.map(([speaker, it, en]) => line(it, en, speaker)).join('')}`;
    case 'read': return `<h2>Reading</h2><div class="lp-passage" lang="it">${esc(lesson.reading[0])}</div>
      <p><b>${esc(lesson.reading[1])}</b></p><details><summary>Show the answer</summary><p>${esc(lesson.reading[2])}</p></details>`;
    case 'listen': return `<h2>Listening</h2><p>${esc(lesson.listening[1])}</p>
      <div class="lp-say">${audioBtn(lesson.listening[0], 'lp-big-audio')}<span class="lp-hint">Tap to listen. Replay as often as you need.</span></div>
      <details><summary>Reveal the transcript and answer</summary><p lang="it">${esc(lesson.listening[0])}</p><p>${esc(lesson.listening[2])}</p></details>`;
    case 'speak': return `<h2>Speaking</h2><p>${esc(lesson.speaking)}</p>
      ${lesson.registers.map(([register, it]) => `<div class="lp-say"><span class="lp-hint">${esc(register)} model</span><p lang="it">${esc(it)}</p>${audioBtn(it)}</div>`).join('')}
      <p class="lp-hint">Say your answer aloud, then compare it with the models. Use the Voice lab to record yourself.</p>`;
    case 'write': {
      const [prompt, model, guidance] = lesson.writing;
      return `<h2>Writing</h2><label for="workshopWriting">${esc(prompt)}</label>
      <textarea id="workshopWriting" rows="5">${esc(state.workshopDrafts?.[id] || '')}</textarea>
      <details><summary>Compare with a model answer</summary><p lang="it">${esc(model)}</p>
      <p>${esc(guidance || 'Check the verb forms, the register and the word order against the model. Ask a tutor to review your writing.')}</p></details>`;
    }
    case 'mistakes': return `<h2>Common mistakes</h2>${corrections(lesson).map(([wrong, right, why]) => `<div class="lp-mistake">
      <p><span class="lp-x" aria-label="Incorrect">✗</span> <del lang="it">${esc(wrong)}</del></p>
      <p><span class="lp-tick" aria-label="Correct">✓</span> <b lang="it">${esc(right)}</b> ${audioBtn(right)}</p><p>${esc(why)}</p></div>`).join('')}`;
    case 'quiz': return quizBody(lesson, run, id);
  }
  return '';
}

function quizBody(lesson, run, id) {
  const questions = lesson.questions;
  if (run.qi >= questions.length) {
    const correct = run.picks.filter((pick, index) => pick === questions[index][2]).length;
    const passed = correct / questions.length >= 0.8;
    const lessons = LESSONS.filter(item => item.level === LESSONS[id].level);
    const next = lessons[lessons.findIndex(item => item.id === id) + 1];
    return `<div class="lp-result ${passed ? 'is-pass' : ''}"><span class="lp-result-icon" aria-hidden="true">${passed ? '🎉' : '📝'}</span>
      <h2>${correct} of ${questions.length} correct</h2>
      <p>${passed ? 'Lesson finished. It is marked complete on your path.' : 'You need 8 of 10 to finish this lesson. Review the explanations and try again.'}</p>
      <div class="lp-review">${questions.map(([prompt, choices, key, explanation], index) => `<details><summary>${run.picks[index] === key ? '✓' : '✗'} ${esc(prompt)}</summary>
        <p>Your answer: ${esc(choices[run.picks[index]] ?? '—')}<br>Correct answer: <b>${esc(choices[key])}</b></p><p>${esc(explanation)}</p></details>`).join('')}</div>
      <div class="lp-result-actions"><button onclick="lessonRetry(${id})">Try the quiz again</button>
      ${next ? `<button class="primary" onclick="courseOpen5(${next.id})">Next lesson</button>` : `<button class="primary" onclick="lessonExit()">Back to the path</button>`}</div></div>`;
  }
  const [prompt, choices, key, explanation, kind] = questions[run.qi];
  const picked = run.picks[run.qi];
  const answered = Number.isInteger(picked);
  return `<p class="lp-qcount">Question ${run.qi + 1} of ${questions.length}</p><h2 class="lp-q">${esc(prompt)}</h2>
    ${kind === 'listen' ? `<div class="lp-say">${audioBtn(lesson.listening[0], 'lp-big-audio')}<span class="lp-hint">Listen first</span></div>` : ''}
    <div class="lp-choices" role="group" aria-label="Answers">${choices.map((choice, option) => `<button class="lp-choice ${answered && option === key ? 'is-right' : ''} ${answered && option === picked && picked !== key ? 'is-wrong' : ''}"
      ${answered ? 'disabled' : ''} onclick="lessonPick(${id}, ${option})">${esc(choice)}</button>`).join('')}</div>
    ${answered ? `<div class="lp-feedback ${picked === key ? 'is-right' : 'is-wrong'}" role="status"><b>${picked === key ? 'Correct!' : `Correct answer: ${esc(choices[key])}`}</b><p>${esc(explanation)}</p></div>` : ''}`;
}

function lessonFlowView(id) {
  const lesson = lessonWorkshops.get(id);
  const steps = lessonSteps(lesson);
  const run = lessonRun(id);
  run.step = Math.min(Math.max(run.step, 0), steps.length - 1);
  const [key, label] = steps[run.step];
  const levelLessons = LESSONS.filter(item => item.level === LESSONS[id].level);
  const index = levelLessons.findIndex(item => item.id === id);
  const previous = levelLessons[index - 1];
  const next = levelLessons[index + 1];
  const quizDone = key === 'quiz' && run.qi >= lesson.questions.length;
  const quizWaiting = key === 'quiz' && !quizDone && !Number.isInteger(run.picks[run.qi]);
  const gaps = lessonGaps(lesson);
  const progress = Math.round((run.step + (quizDone ? 1 : 0)) / steps.length * 100);
  return `<div class="lp-lesson">
    <div class="lp-top"><button class="lp-close" onclick="lessonExit()" aria-label="Close lesson and return to the path">✕</button>
      <div class="lp-bar" role="progressbar" aria-label="Lesson progress" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100"><i style="width:${progress}%"></i></div>
      <span class="lp-stepcount">${run.step + 1}/${steps.length}</span></div>
    <nav class="lp-crumbs" aria-label="Breadcrumb"><button onclick="lessonExit()">Learn</button> › <button onclick="lessonExit()">${esc(LESSONS[id].level)}</button> › <span>Lesson ${index + 1}</span></nav>
    <header class="lp-lesson-head"><span class="lp-orb" aria-hidden="true">${esc(LESSONS[id].emoji || '📘')}</span>
      <div><small>${esc(label)}</small><h1>${esc(lesson.title || LESSONS[id].title)}</h1>${lesson.focus ? `<p>${esc(lesson.focus)}</p>` : ''}</div></header>
    ${gaps.length ? `<p class="lp-note">This lesson is being expanded. Still to add: ${esc(gaps.join(', '))}.</p>` : ''}
    <section class="lp-card" aria-live="polite">${stepBody(lesson, key, run, id)}</section>
    <div class="lp-actions">
      ${run.step > 0 ? `<button onclick="lessonStep(${id}, -1)">Back</button>` : previous ? `<button onclick="courseOpen5(${previous.id})">← Previous lesson</button>` : '<span></span>'}
      ${key === 'quiz' ? (quizDone ? '' : `<button class="primary" ${quizWaiting ? 'disabled' : ''} onclick="lessonNextQuestion(${id})">Continue</button>`) :
        `<button class="primary" onclick="lessonStep(${id}, 1)">${steps[run.step + 1]?.[0] === 'quiz' ? 'Start the quiz' : 'Continue'}</button>`}
    </div>
    <nav class="lp-around" aria-label="Other lessons">${previous ? `<button onclick="courseOpen5(${previous.id})">← ${esc(previous.title)}</button>` : '<span></span>'}
      ${next ? `<button onclick="courseOpen5(${next.id})">${esc(next.title)} →</button>` : `<button onclick="openFinal('${LESSONS[id].level}')">${LESSONS[id].level} final exam →</button>`}</nav>
  </div>`;
}

function lessonStep(id, delta) {
  const run = lessonRun(id);
  run.step += delta;
  save();
  render();
  window.scrollTo(0, 0);
}
function lessonPick(id, option) {
  const run = lessonRun(id);
  if (Number.isInteger(run.picks[run.qi])) return;
  run.picks[run.qi] = option;
  const correct = option === lessonWorkshops.get(id).questions[run.qi][2];
  state.attempts = (state.attempts || 0) + 1;
  if (correct) state.correct = (state.correct || 0) + 1;
  save();
  render();
}
function lessonNextQuestion(id) {
  const lesson = lessonWorkshops.get(id);
  const run = lessonRun(id);
  run.qi += 1;
  if (run.qi >= lesson.questions.length) {
    const correct = run.picks.filter((pick, index) => pick === lesson.questions[index][2]).length;
    state.workshopScores = {...state.workshopScores, [id]: correct};
    if (correct / lesson.questions.length >= 0.8) {
      if (!state.course5 || typeof state.course5 !== 'object') state.course5 = {};
      state.course5[id] = true;
      if (!state.done.includes(id)) { state.done.push(id); addXP(20); }
    }
  }
  save();
  render();
  window.scrollTo(0, 0);
}
function lessonRetry(id) {
  const run = lessonRun(id);
  run.qi = 0;
  run.picks = [];
  save();
  render();
  window.scrollTo(0, 0);
}
function lessonExit() {
  courseId = null;
  render();
  window.scrollTo(0, 0);
  writeHistory5(true);
}

const legacyLessonView = VIEWS.course5;
VIEWS.course5 = () => {
  if (courseId !== null && LESSONS[courseId]?.level === state.level) {
    if (lessonWorkshops.has(courseId)) return lessonFlowView(courseId);
    return `<p class="lp-note">This is a short unit. A full lesson with conversation, reading, listening, writing and a 10-question quiz is being written.</p>` + legacyLessonView();
  }
  return pathView();
};

/* Dashboard: one extra line in My progress, layout unchanged. */
const dashboardView = VIEWS.home6;
VIEWS.home6 = () => {
  const counts = curriculumCounts();
  return dashboardView().replace('<button class="studio-stat" onclick="go(\'dashboard\')">',
    `<p class="lp-dash-line">${counts.complete} of ${counts.target} full lessons written · ${counts.done} finished</p><button class="studio-stat" onclick="go('dashboard')">`);
};

document.addEventListener('input', event => {
  if (event.target.id !== 'workshopWriting' || courseId === null) return;
  state.workshopDrafts = {...state.workshopDrafts, [courseId]: event.target.value};
  save();
});

/* Open a lesson from anywhere (dashboard, exam results) with one history entry, so Back returns to where you were. */
openChallengeLesson = function (id) {
  const lesson = LESSONS[id];
  if (!lesson) return;
  const previous = snapshot5();
  writeHistory5(true);
  trail5 = [...trail5, previous];
  state.level = lesson.level;
  current = 'course5';
  courseId = id;
  courseAnswer = '';
  courseFeedback = '';
  document.body.classList.remove('nav-open');
  save();
  render();
  window.scrollTo(0, 0);
  writeHistory5();
};
