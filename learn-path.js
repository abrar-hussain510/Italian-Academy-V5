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
    case 'words': return `<h2>Vocabulary</h2><div class="lp-words">${lesson.words.map(([word, gender, plural, translation, example, exampleEn, note]) => `<article class="lp-word">
      <h3 lang="it">${esc(word)} ${audioBtn(word)}</h3><p><b>${esc(translation)}</b> · ${esc(gender)}${plural && plural !== '—' ? ` · plural <span lang="it">${esc(plural)}</span>` : ''}</p>
      ${example ? `<p lang="it" class="lp-ex">${esc(example)} ${audioBtn(example)}</p>` : ''}${exampleEn ? `<p class="lp-en">${esc(exampleEn)}</p>` : ''}${(() => { const n = window.vocabNotes ? window.vocabNotes(example, note) : {remember: Array.isArray(note) ? note : null}; return (n.remember ? `<div class="lp-remember"><b>Remember</b>${n.remember.map(line => `<p>${esc(line)}</p>`).join('')}</div>` : '') + (n.verb ? `<div class="lp-remember lp-verbhelp"><b>Verb help</b>${n.verb.map(line => `<p>${esc(line)}</p>`).join('')}</div>` : ''); })()}</article>`).join('')}</div>`;
    case 'build': return `<h2>Build the sentence</h2><p>${esc(lesson.construction)}</p>
      ${(lesson.patterns || []).map(([it, en]) => line(it, en)).join('')}
      ${window.wordOrderBlock ? window.wordOrderBlock(lesson) : ''}
      ${window.translateBlock ? window.translateBlock(lesson) : ''}
      ${window.verbCheatBlock ? window.verbCheatBlock() : ''}
      <p><button onclick="go('helpers')">🔗 Helping words: al, nel, sulla, dal, del…</button> <button onclick="go('pronouns')">🧩 tu, ti, te, tuo, tua, suo…</button></p>
      <h3>${esc(lesson.verb[0])}</h3><p lang="it" class="lp-forms">${esc(lesson.verb[1])} ${audioBtn(lesson.verb[1])}</p>
      <h3>Formal and informal</h3>${lesson.registers.map(([register, it, en]) => line(it, en, register)).join('')}`;
    case 'talk': return `<h2>Conversation</h2>${audioBtn(lesson.dialogue.map(row => row[1]).join(' '), 'lp-big-audio')} <span class="lp-hint">Play the whole conversation</span>
      ${lesson.dialogue.map(([speaker, it, en]) => line(it, en, speaker)).join('')}`;
    case 'read': return `<h2>Reading</h2><div class="lp-passage" lang="it">${esc(lesson.reading[0])}</div>
      <p><b>${esc(lesson.reading[1])}</b></p><details><summary>Show the answer</summary><p>${esc(lesson.reading[2])}</p></details>`;
    case 'listen': return `<h2>Listening</h2><p>${esc(lesson.listening[1])}</p>
      <div class="lp-say">${audioBtn(lesson.listening[0], 'lp-big-audio')}<span class="lp-hint">Tap to listen. Replay as often as you need.</span></div>
      <details><summary>Reveal the transcript and answer</summary><p lang="it">${esc(lesson.listening[0])}</p><p>${esc(lesson.listening[2])}</p></details>`;
    case 'speak': return speakStepBody(lesson, id);
    case 'write': {
      const [prompt, model, guidance] = lesson.writing;
      return `<h2>Writing</h2><label for="workshopWriting">${esc(prompt)}</label>
      <textarea id="workshopWriting" rows="5">${esc(state.workshopDrafts?.[id] || '')}</textarea>
      <details><summary>Compare with a model answer</summary><p lang="it">${esc(model)}</p>
      <p>${esc(guidance || 'Check the verb forms, the register and the word order against the model. Ask a tutor to review your writing.')}</p></details>`;
    }
    case 'mistakes': return `<h2>Common mistakes</h2>${corrections(lesson).map(([wrong, right, why, english]) => {
      const meaning = english || (typeof correctionEnglish === 'object' ? correctionEnglish[right] : '');
      return `<div class="lp-mistake">
      <p><span class="lp-x" aria-label="Incorrect">✗</span> <del lang="it">${esc(wrong)}</del></p>
      <p><span class="lp-tick" aria-label="Correct">✓</span> <b lang="it">${esc(right)}</b> ${audioBtn(right)}</p>${meaning ? `<p class="lp-en lp-meaning">${esc(meaning)}</p>` : ''}<p>${esc(why)}</p></div>`;
    }).join('')}`;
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
    ${quizSpeakBlock(id, questions[run.qi], answered, run)}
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
    return `<p class="lp-note">This is a short unit. A full lesson with conversation, reading, listening, writing and a 10-question quiz is being written.</p>` + legacyLessonView() + `<section class="card">${window.translateStubBlock ? window.translateStubBlock(LESSONS[courseId]) : ''}</section>`;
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

/* ---------- Speaking: spoken quiz answers, repeat-after-me and own-sentence checks ---------- */
const lpNorm = text => String(text || '').normalize('NFC').toLowerCase().replace(/[’‘ʼ`´]/g, "'")
  .replace(/[.,!?;:«»"“”()¿¡…—–€%-]/g, ' ').replace(/\s*'\s*/g, "' ").replace(/\s+/g, ' ').trim();
const lpTokens = text => lpNorm(text).split(' ').filter(Boolean);

/* One shared recogniser for every microphone button.
   iPhone and iPad (WebKit bug 321436, iOS 26-27, open in December 2026): after a session is cut with stop() or abort(),
   every later one opens the microphone but hears nothing. What works on real devices: say a short phrase first, start a
   new recogniser 0.4 s after it ends, never use continuous, and never cut a session. So on iOS the text is
   used as soon as you pause, while the recogniser closes by itself. Other browsers are stopped at once. */
const lpIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let lpVoice = null, lpClosing = null;
function lpVoiceRelease(session, deliver) {
  if (!session || session.done) return;
  session.done = true;
  ['silence', 'noSpeech', 'limit', 'lead'].forEach(name => clearTimeout(session[name]));
  const rec = session.rec;
  if (rec) {
    rec.onresult = rec.onerror = rec.onstart = rec.onspeechend = null;
    if (!lpIOS) {
      rec.onend = null;
      try { rec.stop(); } catch (e) {}
      setTimeout(() => { try { rec.abort(); } catch (e) {} }, 250);
    } else if (!session.ended) {
      lpClosing = session;
      const closed = () => { session.ended = true; clearTimeout(session.kill); if (lpClosing === session) lpClosing = null; };
      rec.onend = closed;
      /* Last resort, so the microphone never stays open. */
      session.kill = setTimeout(() => { try { rec.abort(); } catch (e) {} closed(); }, 20000);
    }
  }
  if (lpVoice === session) lpVoice = null;
  session.onStop && session.onStop();
  if (deliver) session.finish();
}
function lpVoiceStopAll() { if (lpVoice) lpVoiceRelease(lpVoice, true); }
window.addEventListener('pagehide', lpVoiceStopAll);
/* The iPhone permission pop-up also blurs the page, so ignore blur until listening has really started. */
window.addEventListener('blur', () => { if (lpVoice && lpVoice.started) lpVoiceStopAll(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) lpVoiceStopAll(); });

/* Say "Ti ascolto" (I'm listening), then call next() once. */
function lpLeadIn(session, next) {
  let gone = false;
  const go = wait => { if (gone) return; gone = true; clearTimeout(session.lead); session.lead = setTimeout(() => { if (!session.done) next(); }, wait); };
  const engine = window.speechSynthesis;
  if (!engine || !window.SpeechSynthesisUtterance) { go(0); return; }
  try {
    if (engine.speaking || engine.pending) stopSpeak();
    const phrase = session.phrase = new SpeechSynthesisUtterance('Ti ascolto');
    phrase.lang = 'it-IT';
    const voice = italianVoices5().find(item => item.voiceURI === state.voice5) || italianVoices5()[0];
    if (voice) phrase.voice = voice;
    phrase.onend = () => go(400);
    phrase.onerror = () => go(0);
    session.lead = setTimeout(() => go(0), 4000);
    engine.speak(phrase);
  } catch (e) { go(0); }
}

/* options: {lang, say(message), onInterim(text), onFinal(text, alternatives), onStart(), onStop(), typed()}
   typed() opens a text box for the keyboard microphone, which this bug does not touch. */
function lpVoiceListen(options) {
  const say = options.say || (() => {});
  if (lpVoice) { lpVoiceRelease(lpVoice, true); return; }            /* second tap = stop now */
  const failed = message => { say(message); options.typed && options.typed(); };
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) { failed('Voice input is not available here. Use the microphone key on your keyboard.'); return; }
  const session = {rec: null, done: false, ended: false, text: '', alternatives: [], problem: '', onStop: options.onStop};
  session.finish = () => {
    const p = session.problem;
    if (session.text) options.onFinal(session.text, session.alternatives.length ? session.alternatives : [session.text]);
    else if (p === 'not-allowed' || p === 'service-not-allowed') failed(lpIOS ? 'The iPhone blocked the microphone. Use the microphone key on your keyboard. It works without this permission.' : 'Microphone blocked. Allow it in your browser settings, or use the keyboard microphone.');
    else if (p && p !== 'aborted' && p !== 'no-speech') failed('Could not hear clearly (' + p + '). Tap 🎤 to try again.');
    else failed(lpIOS ? 'The iPhone did not pass on any words. Try again in a minute, or use the microphone key on your keyboard.' : 'No words heard. Tap 🎤 and speak a little closer.');
  };
  lpVoice = session;
  const start = () => {
    const rec = session.rec = new Recognition();
    rec.lang = options.lang || 'it-IT'; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 3;
    const quietAfter = ms => { clearTimeout(session.silence); session.silence = setTimeout(() => lpVoiceRelease(session, true), ms); };
    rec.onstart = () => {
      session.started = true;
      clearTimeout(session.noSpeech); clearTimeout(session.limit);
      session.noSpeech = setTimeout(() => lpVoiceRelease(session, true), lpIOS ? 9000 : 7000);
      session.limit = setTimeout(() => lpVoiceRelease(session, true), 20000);
      say('Listening… speak now. It stops by itself.');
      options.onStart && options.onStart();
    };
    rec.onresult = event => {
      clearTimeout(session.noSpeech);
      const results = Array.from(event.results);
      session.text = results.map(result => result[0].transcript).join(' ').replace(/\s+/g, ' ').trim();
      const last = results[results.length - 1];
      if (results.length === 1) session.alternatives = Array.from(last).map(alt => alt.transcript.trim()).filter(Boolean);
      if (session.text) { say('Heard: ' + session.text); options.onInterim && options.onInterim(session.text); }
      if (last.isFinal) lpVoiceRelease(session, true); else quietAfter(lpIOS ? 1800 : 1400);
    };
    rec.onspeechend = () => quietAfter(lpIOS ? 1200 : 500);
    rec.onerror = event => { session.problem = event.error; if (!lpIOS || !session.text) lpVoiceRelease(session, true); };
    rec.onend = () => { session.ended = true; lpVoiceRelease(session, true); };
    /* Before it starts, allow time to read and answer the permission pop-up. */
    session.limit = setTimeout(() => lpVoiceRelease(session, true), 45000);
    say(lpIOS ? 'Starting the microphone…' : 'Starting the microphone. Allow it if your browser asks.');
    try { rec.start(); } catch (e) { session.ended = true; session.problem = e.name === 'InvalidStateError' ? 'busy' : e.message; lpVoiceRelease(session, true); }
  };
  if (!lpIOS) {
    if (window.speechSynthesis?.speaking || window.speechSynthesis?.pending) try { stopSpeak(); } catch (e) {}
    start();
    return;
  }
  /* Let the previous recording close by itself first. */
  const asked = Date.now();
  const ready = () => {
    if (session.done) return;
    if (!lpClosing) { say('Wait for “Ti ascolto”, then speak.'); lpLeadIn(session, start); return; }
    if (Date.now() - asked > 8000) { session.problem = 'busy'; session.done = true; lpVoice = null; failed('The iPhone is still closing the last recording. Try again in a minute, or use the microphone key on your keyboard.'); return; }
    say('One moment, closing the last recording…');
    session.lead = setTimeout(ready, 250);
  };
  ready();
}
/* Show a button that opens a text box. Focusing it from a tap brings up the keyboard, with its microphone key. */
function lpTypedHelp(statusId, fieldId) {
  const status = document.getElementById(statusId), field = document.getElementById(fieldId);
  if (!status || !field) return;
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'lp-keyboard'; button.textContent = 'Open the keyboard';
  button.addEventListener('click', () => { field.scrollIntoView({block: 'center'}); field.focus(); });
  status.append(document.createElement('br'), button);
}

/* iPhone and iPad: 🎤 opens the text box, because the keyboard's own microphone always works and needs no permission.
   The app's microphone stays available as a small second option. */
function lpKeyboard(statusId, fieldId, direct) {
  const status = document.getElementById(statusId), field = document.getElementById(fieldId);
  if (!lpIOS || !field) return false;
  if (status) {
    status.textContent = 'Now tap the 🎤 key on your keyboard and speak.';
    const other = document.createElement('button');
    other.type = 'button'; other.className = 'lp-other-mic'; other.textContent = 'Use the app microphone instead';
    other.addEventListener('click', () => { field.blur(); direct(); });
    status.append(document.createElement('br'), other);
  }
  field.focus();
  field.scrollIntoView({block: 'center'});
  return true;
}
/* Dictation adds whole words at once and typing adds one letter at a time. Only dictated text is checked by itself. */
const lpDictated = {timer: 0, field: null, length: 0};
document.addEventListener('focusin', event => { if (event.target.value !== undefined) { clearTimeout(lpDictated.timer); lpDictated.field = event.target; lpDictated.length = event.target.value.length; } });
document.addEventListener('input', event => {
  const field = event.target;
  if (!lpIOS || !event.isTrusted || !/^(lpQuizSay|lpRepSay\d+|lpOwn|coachInput|ppSay|ntSayBox|nqSay|gwSay|fwSay|twSay|hmSay|smSay|drSay|fwtSay)$/.test(field.id)) return;
  const grew = field.value.length - (lpDictated.field === field ? lpDictated.length : 0);
  lpDictated.field = field; lpDictated.length = field.value.length;
  clearTimeout(lpDictated.timer);
  if (grew < 2 && !/dictation/i.test(event.inputType || '')) return;
  lpDictated.timer = setTimeout(() => {
    if (!field.isConnected || !field.value.trim()) return;
    if (field.id === 'lpOwn') lessonCheckOwn(courseId);
    else if (field.id === 'coachInput') runCoach();
    else field.nextElementSibling.click();
  }, field.tagName === 'TEXTAREA' ? 2600 : 1800);
});

function lpListen(lang, statusId, onText, fieldId, direct) {
  if (!direct && fieldId && lpKeyboard(statusId, fieldId, () => lpListen(lang, statusId, onText, fieldId, true))) return;
  const say = message => { const status = document.getElementById(statusId); if (status) status.textContent = message; };
  const tapped = window.event && window.event.target;
  const button = tapped && tapped.closest ? tapped.closest('button') : null;
  lpVoiceListen({lang, say, onFinal: (text, alternatives) => onText(text, alternatives), typed: () => fieldId && lpTypedHelp(statusId, fieldId),
    onStart: () => button && button.classList.add('lp-listening'), onStop: () => button && button.classList.remove('lp-listening')});
}

/* The Coach, Talk and Voice lab text boxes use the same listener. */
micStart5 = function (inputId, statusId, direct) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (!direct && lpKeyboard(statusId, inputId, () => micStart5(inputId, statusId, true))) return;
  const say = message => { const status = document.getElementById(statusId); if (status) status.textContent = message; };
  const fill = text => { input.value = text; input.dispatchEvent(new Event('input', {bubbles: true})); };
  const button = window.event && window.event.target && window.event.target.closest ? window.event.target.closest('button') : null;
  lpVoiceListen({lang: 'it-IT', say, typed: () => lpTypedHelp(statusId, inputId), onInterim: fill, onFinal: text => { fill(text); say('Done: ' + text); },
    onStart: () => button && button.classList.add('lp-listening'), onStop: () => button && button.classList.remove('lp-listening')});
};
stopMic = lpVoiceStopAll;

/* Answers in English need an English recogniser; Italian answers an Italian one. */
function lpChoiceLang(choices) {
  const words = lpTokens(choices.join(' ')).filter(word => /[a-zàèéìòù]/.test(word));
  if (!words.length) return 'it-IT';
  const italianish = words.filter(word => /[aeiouàèéìòù']$/.test(word) || ['non', 'per', 'con', 'in', 'un', 'il', 'del', 'al', 'dal', 'nel', 'sul', 'che'].includes(word)).length;
  const english = words.filter(word => ['the', 'of', 'is', 'are', 'and', 'he', 'she', 'they', 'his', 'her', 'was', 'with', 'from', 'it', 'an', 'at', 'by', 'too', 'very', 'every', 'for', 'to', 'you', 'on', 'my', 'your', 'their', 'them'].includes(word)).length;
  return italianish / words.length >= 0.6 && english * 4 < words.length ? 'it-IT' : 'en-GB';
}
const lpNumberWords = [['1', 'one', 'first', 'uno', 'una', 'prima', 'primo', 'a'], ['2', 'two', 'second', 'due', 'seconda', 'secondo', 'b'], ['3', 'three', 'third', 'tre', 'terza', 'terzo', 'c'], ['4', 'four', 'fourth', 'quattro', 'quarta', 'd']];

/* Score each choice against what was heard; returns the best option or -1 when unclear. */
function lpMatchChoice(heardList, choices) {
  let best = -1, bestScore = 0, second = 0;
  choices.forEach((choice, option) => {
    const target = lpTokens(choice);
    let score = 0;
    for (const heard of heardList) {
      const words = lpTokens(heard);
      if (!words.length || !target.length) continue;
      const set = new Set(words);
      const hits = target.filter(word => set.has(word)).length;
      const dice = 2 * hits / (target.length + words.length);
      const contained = hits === target.length ? 0.85 + Math.min(target.length, 10) / 100 : 0;
      let picked = words.filter(word => !['the', 'number', 'answer', 'option', 'choice', 'numero', 'risposta', 'il', 'la', 'is', 'è'].includes(word));
      if (picked.length === 2 && picked[1] === 'one') picked = [picked[0]];
      const number = picked.length === 1 && lpNumberWords[option]?.includes(picked[0]) && !choices.some(c => lpNorm(c) === words.join(' ')) ? 0.95 : 0;
      score = Math.max(score, dice, contained, number, lpNorm(heard) === lpNorm(choice) ? 1 : 0);
    }
    if (score > bestScore) { second = bestScore; bestScore = score; best = option; } else if (score > second) second = score;
  });
  return bestScore >= 0.6 && bestScore - second >= 0.1 ? best : -1;
}

function lessonSayAnswer(id) {
  const lesson = lessonWorkshops.get(id);
  const run = lessonRun(id);
  const question = lesson.questions[run.qi];
  if (!question || Number.isInteger(run.picks[run.qi])) return;
  const choices = question[1];
  lpListen(lpChoiceLang(choices), 'lpQuizMic', (heard, alternatives) => lessonUseSpoken(id, heard, alternatives), 'lpQuizSay');
}
function lessonUseSpoken(id, heard, alternatives = [heard]) {
  const lesson = lessonWorkshops.get(id);
  const run = lessonRun(id);
  const question = lesson.questions[run.qi];
  if (!question || Number.isInteger(run.picks[run.qi])) return;
  const option = lpMatchChoice(alternatives, question[1]);
  const status = document.getElementById('lpQuizMic');
  if (option < 0) {
    if (status) status.textContent = `I heard “${heard}”, but it doesn’t clearly match one answer. Say the whole answer, or tap it.`;
    return;
  }
  run.spoken = {...(run.spoken || {}), [run.qi]: heard};
  lessonPick(id, option);
}
function lessonTypedAnswer(id) {
  const field = document.getElementById('lpQuizSay');
  if (field && field.value.trim()) lessonUseSpoken(id, field.value.trim());
}

function quizSpeakBlock(id, question, answered, run) {
  if (answered) return run.spoken?.[run.qi] ? `<p class="lp-hint">You said: “${esc(run.spoken[run.qi])}”</p>` : '';
  const lang = lpChoiceLang(question[1]);
  return `<div class="lp-speakbox"><button class="lp-mic" onclick="lessonSayAnswer(${id})">🎤 Say the answer</button>
    <span class="lp-hint">${lang === 'it-IT' ? 'Say it in Italian' : 'Say it in English'} · you can also tap an answer</span>
    <div class="lp-dictate"><input id="lpQuizSay" lang="${lang.slice(0, 2)}" placeholder="…or use the keyboard mic" onkeydown="if(event.key==='Enter')lessonTypedAnswer(${id})" autocomplete="off"><button onclick="lessonTypedAnswer(${id})">Check</button></div>
    <p id="lpQuizMic" class="lp-hint" aria-live="polite"></p></div>`;
}

/* Repeat after me: compare what was heard with the model sentence word by word. */
function lpRepeatScore(target, heard) {
  const want = lpTokens(target), got = lpTokens(heard);
  const pool = [...got];
  const missed = [];
  want.forEach(word => { const at = pool.indexOf(word); if (at >= 0) pool.splice(at, 1); else missed.push(word); });
  return {percent: want.length ? Math.round((want.length - missed.length) / want.length * 100) : 0, missed};
}
function speakModels(lesson) {
  const models = [...(lesson.registers || []).map(row => row[1]), ...(lesson.patterns || []).map(row => row[0])];
  return [...new Set(models)].slice(0, 4);
}
function lessonRepeat(id, index) {
  lpListen('it-IT', 'lpRep' + index, (heard, alternatives) => lessonRepeatScore(id, index, alternatives), 'lpRepSay' + index);
}
function lessonRepeatTyped(id, index) {
  const field = document.getElementById('lpRepSay' + index);
  if (field && field.value.trim()) { lessonRepeatScore(id, index, [field.value.trim()]); field.value = ''; field.blur(); }
}
function lessonRepeatScore(id, index, alternatives) {
    const target = speakModels(lessonWorkshops.get(id))[index];
    const best = alternatives.map(heard => ({heard, ...lpRepeatScore(target, heard)})).sort((a, b) => b.percent - a.percent)[0];
    const box = document.getElementById('lpRep' + index);
    if (!box) return;
    const verdict = best.percent >= 90 ? '🎉 Excellent' : best.percent >= 70 ? '👍 Good' : '🔁 Try again';
    box.innerHTML = `<b>${verdict} · ${best.percent}%</b> — heard “${esc(best.heard)}”${best.missed.length ? `<br>Listen again for: <b lang="it">${esc(best.missed.join(', '))}</b>` : ''}`;
    if (best.percent >= 70) { state.speakingReps = (state.speakingReps || 0) + 1; save(); }
}

/* Own sentences: general rule checker plus this lesson's own common mistakes and vocabulary. */
function lessonMistakeSpans(lesson) {
  return corrections(lesson).map(([wrong, right, why]) => {
    const w = lpTokens(wrong.split(/\s\/\s|\(/)[0]), r = lpTokens(right.split(/\s\/\s|\(/)[0]);
    let start = 0; while (start < w.length && start < r.length && w[start] === r[start]) start++;
    let end = 0; while (end < w.length - start && end < r.length - start && w[w.length - 1 - end] === r[r.length - 1 - end]) end++;
    const from = Math.max(0, start - 1), to = Math.min(w.length, w.length - end + 1);
    const span = w.slice(from, to);
    const fix = r.slice(Math.max(0, start - 1), Math.min(r.length, r.length - end + 1));
    return span.length >= 2 ? {span: span.join(' '), fix: fix.join(' '), why, right} : null;
  }).filter(Boolean);
}
function lessonKeyWords(lesson) {
  const stem = word => {
    const longest = lpTokens(word).filter(token => !["il", "lo", "la", "l'", "i", "gli", "le", "un", "uno", "una", "un'", "di", "a", "da", "in", "per"].includes(token))
      .sort((x, y) => y.length - x.length)[0] || '';
    return /(arsi|ersi|irsi|are|ere|ire)$/.test(longest) ? longest.replace(/(arsi|ersi|irsi|are|ere|ire)$/, '') : longest.replace(/[aeiouàèéìòù]$/, '');
  };
  const words = (lesson.words || []).map(row => ({show: row[0], stem: stem(row[0])})).filter(item => item.stem.length >= 3);
  const forms = String(lesson.verb?.[1] || '').split(/[,·;:/()]/).map(form => lpNorm(form)).filter(form => form && form.length > 2 && !/…|\.\.\./.test(form) && /[aeiouàèéìòù]$/.test(form)).slice(0, 18);
  return {words, forms};
}
function lessonCheckOwn(id) {
  const lesson = lessonWorkshops.get(id);
  const field = document.getElementById('lpOwn');
  const out = document.getElementById('lpOwnOut');
  if (!field || !out) return;
  const text = field.value.trim();
  speakDrafts[id] = text;
  if (!text) { out.innerHTML = '<p class="lp-hint">Say or type a sentence first.</p>'; return; }
  const said = ' ' + lpNorm(text) + ' ';
  const issues = [];
  try { (analyze(text).issues || []).filter(issue => lpNorm(issue.wrong) !== lpNorm(issue.right)).forEach(issue => issues.push({wrong: issue.wrong, right: issue.right, why: issue.explanation})); } catch (e) {}
  lessonMistakeSpans(lesson).forEach(item => { if (said.includes(' ' + item.span + ' ')) issues.push({wrong: item.span, right: item.fix, why: item.why}); });
  const {words, forms} = lessonKeyWords(lesson);
  const tokens = lpTokens(text);
  const usedWords = words.filter(item => tokens.some(token => token.startsWith(item.stem))).map(item => item.show);
  const usedForms = forms.filter(form => said.includes(' ' + form + ' '));
  const used = [...new Set([...usedWords, ...usedForms])];
  const sentences = text.split(/[.!?]+/).filter(part => part.trim()).length;
  state.attempts = (state.attempts || 0) + 1;
  let html;
  if (issues.length) {
    html = `<div class="lp-feedback is-wrong"><b>✗ ${issues.length === 1 ? 'One thing to fix' : issues.length + ' things to fix'}</b>
      ${issues.map(issue => `<p><del lang="it">${esc(issue.wrong)}</del> → <b lang="it">${esc(issue.right)}</b><br>${esc(issue.why)}</p>`).join('')}</div>`;
  } else {
    state.correct = (state.correct || 0) + 1;
    addXP(2);
    html = `<div class="lp-feedback is-right"><b>✓ No mistakes found</b>
      <p>${used.length ? `You used this lesson: <b lang="it">${esc(used.join(', '))}</b>. Well done!` : `Correct as far as the checker can tell, but try to use this lesson’s words or structure: <b lang="it">${esc(words.slice(0, 4).map(item => item.show).join(', '))}</b>.`}</p></div>`;
  }
  if (issues.length && used.length) html += `<p class="lp-hint">Good: you used <b lang="it">${esc(used.join(', '))}</b> from this lesson.</p>`;
  if (sentences < 2) html += '<p class="lp-hint">Next step: add a second sentence (a reason with perché, or a time with quando).</p>';
  html += `<p class="lp-hint">${audioBtn(text)} Hear your sentence. The checker catches common mistakes and this lesson’s typical errors; it is not a teacher, so also compare with the models above.</p>`;
  out.innerHTML = html;
  save();
}
const speakDrafts = {};
function lessonSpeakOwn(id) {
  lpListen('it-IT', 'lpOwnMic', heard => {
    const field = document.getElementById('lpOwn');
    if (!field) return;
    field.value = (field.value.trim() ? field.value.trim() + ' ' : '') + heard.charAt(0).toUpperCase() + heard.slice(1) + (/[.!?]$/.test(heard) ? '' : '.');
    document.getElementById('lpOwnMic').textContent = 'Heard. Checking…';
    lessonCheckOwn(id);
  }, 'lpOwn');
}
function speakStepBody(lesson, id) {
  const models = speakModels(lesson);
  const {words} = lessonKeyWords(lesson);
  return `<h2>Speaking</h2><p>${esc(lesson.speaking)}</p>
    <h3>1 · Repeat after me</h3><p class="lp-hint">Listen, then tap 🎤 and say the sentence. You get a score and the words to practise.</p>
    ${models.map((it, index) => `<div class="lp-say"><p lang="it">${esc(it)}</p>${audioBtn(it)}<button class="lp-mic" onclick="lessonRepeat(${id}, ${index})" >🎤 Say it</button>
      <span id="lpRep${index}" class="lp-rep" aria-live="polite"></span>${lpIOS ? `<div class="lp-dictate"><input id="lpRepSay${index}" lang="it" aria-label="Say it with the keyboard microphone" placeholder="…or use the keyboard mic" autocomplete="off" onkeydown="if(event.key==='Enter')lessonRepeatTyped(${id}, ${index})"><button onclick="lessonRepeatTyped(${id}, ${index})">Check</button></div>` : ''}</div>`).join('')}
    <h3>2 · Make your own sentences</h3>
    <p class="lp-hint">Use this lesson: <b lang="it">${esc(words.slice(0, 6).map(item => item.show).join(' · '))}</b></p>
    <textarea id="lpOwn" lang="it" rows="3" placeholder="Tap 🎤 Speak, or tap here and use the keyboard microphone">${esc(speakDrafts[id] || '')}</textarea>
    <div class="lp-own-actions"><button class="lp-mic primary" onclick="lessonSpeakOwn(${id})">🎤 Speak</button><button onclick="lessonCheckOwn(${id})">Check my sentence</button>
      <button onclick="document.getElementById('lpOwn').value='';document.getElementById('lpOwnOut').innerHTML=''">Clear</button></div>
    <p id="lpOwnMic" class="lp-hint" aria-live="polite"></p><div id="lpOwnOut" aria-live="polite"></div>`;
}
