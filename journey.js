'use strict';

/* Journey interface: new look, five tabs, Home, train-line path, verb page, My Mistakes and the daily session.
   Loaded last. It replaces views and keeps every lesson, quiz and saved-progress field as it was. */

/* ---------- Icons and shared bits ---------- */
Object.assign(studioGlyphs, {
  train: '<rect x="5" y="3" width="14" height="14" rx="4"/><path d="M5 11h14M8 21l2-4M16 21l-2-4"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.500 15.500 5 5"/>',
  back: '<path d="m15 4-8 8 8 8"/>',
  close: '<path d="M5 5l14 14M19 5 5 19"/>',
  sound: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.500 8.500a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/>',
  star: '<path d="m12 3 2.700 5.700 6.300.8-4.600 4.300 1.200 6.200-5.600-3-5.600 3 1.200-6.200L3 9.500l6.300-.8z"/>'
});
audioBtn = function (text, extra = '') {
  return `<button class="audio ${extra}" data-say="${esc(text)}" title="Listen" aria-label="Listen">${studioIcon('sound')}</button>`;
};
const jDay = (ago = 0) => new Date(Date.now() - ago * 864e5).toLocaleDateString('en-CA');
const jCities = {A1: 'Torino', A2: 'Genova', B1: 'Firenze', B2: 'Roma', C1: 'Napoli', C2: 'Palermo'};
const jLevel = () => LEVELS.includes(state.level) ? state.level : 'A1';
const jLessons = level => LESSONS.filter(lesson => lesson.level === level);
const jNext = level => jLessons(level).find(lesson => !state.done.includes(lesson.id));
function jStreak() {
  const recent = [0, 1].some(ago => new Date(Date.now() - ago * 864e5).toISOString().slice(0, 10) === state.lastDay);
  return recent ? state.streak || 0 : 0;
}
function jTiles(rows) {
  return `<div class="j-tiles">${rows.map(([route, name, text, tint, call]) => `<button class="j-tile j-${tint}" onclick="${call || `go('${route}')`}"><b>${esc(name)}</b><span>${esc(text)}</span></button>`).join('')}</div>`;
}

/* ---------- Tabs and top bar ---------- */
const jRoots = {home6: 'Ciao, Abrar!', course5: 'Your journey', practise7: 'Practise', grammar7: 'Grammar', profile4: 'Profile'};
studioTabs.splice(0, studioTabs.length,
  ['home6', 'home', 'Home', ['home6', 'explore']],
  ['course5', 'train', 'Journey', ['course5', 'levels', 'lessons']],
  ['practise7', 'bolt', 'Practise', ['practise7', 'session7', 'mistakes7', 'cards', 'quiz', 'family7', 'talk4', 'daily4', 'nativescene', 'nativeqa', 'nativewords', 'gymwords', 'gymquiz', 'farmwords', 'farmquiz', 'toolwords', 'toolquiz', 'homewords', 'homequiz', 'marketwords', 'marketquiz', 'doctorwords', 'doctorquiz', 'fastwords', 'fastrun', 'professional4', 'news4', 'politics4', 'hr', 'chat', 'voice5',
    'listen4', 'writing4', 'native', 'translation', 'coach', 'patterns', 'words4', 'families', 'visual', 'everyday6', 'fav', 'exams4', 'finals', 'exam6', 'placement', 'drive6']],
  ['grammar7', 'learn', 'Grammar', ['grammar7', 'grammar4', 'grammar', 'verbs4', 'verbs', 'tenses', 'tensequiz', 'cheat', 'endquiz', 'prepositions', 'prepquiz', 'helpers', 'helpquiz', 'pronouns', 'pronquiz', 'drills', 'modals', 'articoli']],
  ['profile4', 'person', 'Profile', ['profile4', 'dashboard', 'plan4']]);
$('studioNav').innerHTML = studioNavItems() + `<button data-studio-tab="explore" onclick="go('explore')">${studioIcon('grid')}<span>Explore academies</span></button>`;
bottomBar6.innerHTML = studioNavItems();
PAGES.push({id: 'practise7', label: 'Practise', icon: ''}, {id: 'grammar7', label: 'Grammar', icon: ''},
  {id: 'session7', label: 'Daily session', icon: ''}, {id: 'mistakes7', label: 'My mistakes', icon: ''});

const jBar = document.querySelector('.topbar');
jBar.insertAdjacentHTML('afterbegin', `<button id="jBack" class="j-round" onclick="back5()" aria-label="Back">${studioIcon('back')}</button><h1 id="jTitle"></h1>`);
jBar.insertAdjacentHTML('beforeend', `<button id="jStreak" onclick="go('dashboard')"></button><button id="jFind" class="j-round" aria-label="Search the academy" aria-expanded="false">${studioIcon('search')}</button>`);
function jSearch(open) {
  jBar.classList.toggle('j-searching', open);
  $('jFind').setAttribute('aria-expanded', String(open));
  $('jFind').innerHTML = studioIcon(open ? 'close' : 'search');
  if (open) $('globalQuery').focus(); else { $('globalQuery').value = ''; globalSearch(); }
}
$('jFind').addEventListener('click', () => jSearch(!jBar.classList.contains('j-searching')));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && jBar.classList.contains('j-searching')) jSearch(false); });
const jOpenResult = globalOpen;
globalOpen = function (index) { jOpenResult(index); jSearch(false); };

const jRender = render;
let jPlace = '';
render = function () {
  /* Leaving a page switches the microphone and any recording off. */
  const place = `${current}|${courseId}`;
  if (jPlace && place !== jPlace) {
    if (lpVoice) lpVoiceRelease(lpVoice, false);
    if (rec5?.state === 'recording') rec5.stop();
  }
  jPlace = place;
  jRender();
  const lessonOpen = current === 'course5' && courseId !== null && LESSONS[courseId]?.level === state.level;
  const root = jRoots[current] && !lessonOpen;
  document.body.classList.toggle('j-lesson', lessonOpen);
  document.body.classList.toggle('j-focus', current === 'session7' || current === 'fastrun');
  $('jTitle').hidden = !root;
  $('jTitle').textContent = root ? jRoots[current] : '';
  $('jBack').hidden = !!root;
  const streak = jStreak();
  $('jStreak').hidden = current !== 'home6';
  $('jStreak').innerHTML = `<svg aria-hidden="true" width="14" height="18" viewBox="0 0 14 18"><path d="M7 0c1 4 7 6 7 11a7 7 0 0 1-14 0c0-3 2-4 3-7 1 1 2 2 2 3 1-2 2-4 2-7z" fill="#d3283b"/></svg>${streak} ${streak === 1 ? 'day' : 'days'}`;
  /* Older pages start their titles with an emoji. Keep the words. */
  document.querySelectorAll('#page h1').forEach(title => {
    const first = title.firstChild;
    if (first?.nodeType === 3) first.nodeValue = first.nodeValue.replace(/^[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u200D\s]+/u, '');
  });
};
const jThemeMeta = document.querySelectorAll('meta[name="theme-color"]');
const jApplyTheme = applyTheme;
applyTheme = function () {
  jApplyTheme();
  jThemeMeta.forEach(meta => { meta.content = document.documentElement.dataset.theme === 'dark' ? '#0d1833' : '#e9f1fa'; });
};
if (colorPreference.addEventListener) colorPreference.addEventListener('change', () => applyTheme());

/* ---------- My mistakes ---------- */
/* Every wrong answer is saved. It returns the same day, then after 1, 3 and 7 days, and leaves after four right answers in a row. */
const jGaps = [1, 3, 7];
function jMistakes() {
  if (!state.mistakes || typeof state.mistakes !== 'object' || Array.isArray(state.mistakes)) state.mistakes = {};
  return state.mistakes;
}
window.recordMistake = function (item) {
  if (!item || !item.a || (!item.q && !item.en)) return;
  const all = jMistakes();
  const key = `${item.kind || 'choice'}|${item.q || item.en}|${item.a}`.slice(0, 300);
  const old = all[key];
  all[key] = {...item, box: 0, due: Date.now(), misses: (old?.misses || 0) + 1, at: Date.now()};
  const keys = Object.keys(all);
  if (keys.length > 300) keys.sort((x, y) => all[x].at - all[y].at).slice(0, keys.length - 300).forEach(extra => delete all[extra]);
  save();
};
function jMistakeResult(key, right) {
  const all = jMistakes(), entry = all[key];
  if (!entry) return;
  if (!right) { entry.box = 0; entry.due = Date.now(); entry.misses += 1; entry.at = Date.now(); }
  else if (entry.box >= jGaps.length) { delete all[key]; state.mistakesFixed = (state.mistakesFixed || 0) + 1; }
  else { entry.due = Date.now() + jGaps[entry.box] * 864e5; entry.box += 1; }
  save();
}
const jDueMistakes = () => Object.entries(jMistakes()).filter(([, item]) => item && item.a && item.due <= Date.now()).sort((x, y) => y[1].misses - x[1].misses || x[1].at - y[1].at);

const jLessonPick = lessonPick;
lessonPick = function (id, option) {
  const run = lessonRun(id), index = run.qi, fresh = !Number.isInteger(run.picks[index]);
  jLessonPick(id, option);
  const lesson = lessonWorkshops.get(id), question = lesson.questions[index];
  if (!fresh || !question || option === question[2]) return;
  recordMistake({q: question[0], a: question[1][question[2]], opts: question[1], why: question[3] || '', src: LESSONS[id]?.title || 'Lesson',
    say: question[4] === 'listen' ? lesson.listening[0] : ''});
};

VIEWS.mistakes7 = () => {
  const all = Object.entries(jMistakes()).sort((x, y) => x[1].due - y[1].due), due = jDueMistakes().length;
  const when = item => item.due <= Date.now() ? 'Ready now' : `Back in ${Math.max(1, Math.ceil((item.due - Date.now()) / 864e5))} ${Math.ceil((item.due - Date.now()) / 864e5) > 1 ? 'days' : 'day'}`;
  return `<section class="j-banner j-yellow"><h1>My mistakes</h1>
    <p>${all.length ? `${all.length} saved. Each one comes back until you have answered it correctly four times.` : 'Nothing saved yet. When you get an answer wrong in a lesson or a quiz, it will appear here.'}</p>
    ${due ? `<button class="primary" onclick="jStart(['mist'])">Practise ${Math.min(due, 10)} now</button>` : ''}</section>
    ${state.mistakesFixed ? `<p class="j-note">You have fixed ${state.mistakesFixed} ${state.mistakesFixed === 1 ? 'mistake' : 'mistakes'} for good.</p>` : ''}
    <ul class="j-list">${all.map(([, item]) => `<li><p>${esc(item.q || item.en)}</p><p class="j-answer" lang="it">${esc(item.a)}</p>
      ${item.why ? `<p class="j-why">${esc(item.why)}</p>` : ''}<small>${esc(item.src || '')}${item.src ? ', ' : ''}${when(item).toLowerCase()}</small></li>`).join('')}</ul>`;
};

/* ---------- Daily session ---------- */
const jGroups = {card: 'Flashcards', mist: 'My mistakes', order: 'Word order', verb: 'Verb of the day'};
const jCommon = RAW.split(';').map(row => row.split(':')[0].trim()).filter((it, index, list) => list.indexOf(it) === index && !it.endsWith('si') && it !== 'piacere').slice(0, 60);
function jDaily() {
  if (!state.daily || state.daily.day !== jDay()) state.daily = {day: jDay(), done: {}};
  return state.daily;
}
const jVerbOfDay = () => { const it = jCommon[Math.floor(new Date(jDay() + 'T12:00').getTime() / 864e5) % jCommon.length]; return VERBS.find(verb => verb.it === it); };

function jVerbQuestion(verb, tense, person) {
  const forms = [0, 1, 2, 3, 4, 5].map(p => conj(verb.it, tense, p, false)), answer = forms[person];
  let options = [...new Set(forms)].filter(form => form !== answer);
  let why = `${PERSONS.map((name, p) => `${name.toLowerCase()} ${forms[p]}`).join(', ')}.`;
  if (tense === 1) {
    const essere = ESSERE_VERBS.has(baseOf(verb.it));
    const swapped = answer.replace(/^\S+/, (essere ? ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'] : ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'])[person]);
    options = [swapped, ...shuffle(options.filter(form => form !== swapped))];
    why = `${verb.it} uses ${essere ? 'essere' : 'avere'} in the past. ${why}`;
  } else options = shuffle(options);
  const english = englishForm(verb, tense, person);
  return {kind: 'choice', q: `${PERSONS[person].toLowerCase()} + ${verb.it}: ${english.charAt(0).toLowerCase() === 'i' && english[1] === ' ' ? english : english.charAt(0).toLowerCase() + english.slice(1)}`,
    a: answer, opts: shuffle([answer, ...options.slice(0, 3)]), why, src: `Verb: ${verb.it}`};
}
function jCards(count) {
  const records = reviewRecords(), level = jLevel(), next = jNext(level);
  const keyOf = card => JSON.stringify(['lesson', card.it, card.en]);
  const of = list => list.flatMap(lesson => lesson.vocab.map(word => ({it: word.it, en: word.en})));
  const due = of(LESSONS).filter(card => records[keyOf(card)]?.due <= Date.now());
  const near = of(jLessons(level).filter(lesson => state.done.includes(lesson.id) || lesson === next)).filter(card => !records[keyOf(card)]);
  const rest = of(jLessons(level)).filter(card => !records[keyOf(card)]);
  const seen = new Set();
  return [...shuffle(due), ...shuffle(near), ...rest].filter(card => !seen.has(keyOf(card)) && seen.add(keyOf(card))).slice(0, count).map(card => ({kind: 'card', key: keyOf(card), ...card}));
}
function jOrders(count) {
  const level = jLevel(), next = jNext(level), written = jLessons(level).filter(lesson => lessonWorkshops.has(lesson.id));
  const near = written.filter(lesson => state.done.includes(lesson.id) || lesson === next);
  const take = list => shuffle(list.flatMap(lesson => wordOrderPool(lessonWorkshops.get(lesson.id)).filter(row => row[1]).map(([it, en]) => ({kind: 'order', a: it, en, src: lesson.title}))));
  const seen = new Set();
  let list = take(near.slice(-8));
  if (list.length < count) list = [...list, ...take(written.length ? written : LESSONS.filter(lesson => lessonWorkshops.has(lesson.id)))];
  return list.filter(row => !seen.has(row.a) && seen.add(row.a)).slice(0, count);
}
function jRule(it) {
  const words = ` ${it.toLowerCase().replace(/[.,!?]/g, '')} `;
  if (/ non /.test(words)) return 'Non goes directly before the verb.';
  if (/ da (un|una|due|tre|quattro|cinque|sei|dieci|molto|tanto|anni|mesi)/.test(words)) return 'Use the present tense with da when something started in the past and is still true.';
  if (/^ (dove|quando|come|quanto|quanta|quanti|quante|chi|cosa|perché|quale|quali|a che|che) /.test(words)) return 'The question word comes first, then the verb.';
  if (/\?/.test(it)) return 'A question keeps the same order as a statement. Only your voice goes up.';
  if (/ (c’è|c'è|ci sono) /.test(words)) return 'C’è and ci sono mean there is and there are. The place can go first or last.';
  if (/ (mi|ti|lo|la|li|le|ci|vi|ne|si) (h|s|v|p|c|d|m|t|f|a|e)/.test(words) && / (mi|ti|ci|vi|ne|si) /.test(words)) return 'Small pronouns such as mi, ti, ci and ne go before the verb.';
  if (/^ (oggi|ieri|domani|stasera|stamattina|ogni|la sera|la mattina|di solito|alle) /.test(words)) return 'Time words often come first, then the verb.';
  return 'Usual order: who, verb, then the rest. Italian often leaves out io, tu and noi.';
}
function jQueue(groups) {
  const queue = [], only = groups.length === 1;
  const add = (group, items) => items.forEach(item => queue.push({...item, group}));
  for (const group of groups) {
    if (group === 'card') add(group, jCards(only ? 10 : 5));
    if (group === 'mist') {
      const due = jDueMistakes().slice(0, only ? 10 : 4).map(([key, item]) => ({...item, kind: item.kind || 'choice', key}));
      add(group, due.length ? due : shuffle(jCommon.slice(0, 30)).slice(0, 4).map((it, index) => jVerbQuestion(VERBS.find(verb => verb.it === it), [0, 1, 0, 1][index], Math.floor(Math.random() * 6))));
    }
    if (group === 'order') add(group, jOrders(only ? 10 : 5));
    if (group === 'verb') { const verb = jVerbOfDay(); add(group, [0, 1, 2].map(tense => jVerbQuestion(verb, tense, Math.floor(Math.random() * 6)))); }
  }
  return queue.map(item => item.kind === 'order' ? {...item, tokens: wordOrderTokens(item.a), bank: jMix(wordOrderTokens(item.a).length)} : item.kind === 'choice' ? {...item, opts: shuffle(item.opts || [item.a])} : item);
}
function jMix(count) {
  const straight = Array.from({length: count}, (_, index) => index);
  for (let tries = 0; tries < 9; tries++) { const mixed = shuffle(straight); if (mixed.some((value, index) => value !== index)) return mixed; }
  return straight.reverse();
}
let jRun = null;
window.jStart = function (groups) {
  const daily = jDaily();
  const wanted = groups || Object.keys(jGroups).filter(group => !daily.done[group]);
  jRun = {queue: jQueue(wanted.length ? wanted : Object.keys(jGroups)), i: 0, right: 0, wrong: 0, pick: null, order: [], result: '', flipped: false, daily: !groups};
  if (!jRun.queue.length) { jRun = null; toast('Nothing to practise here right now.'); return; }
  if (current === 'session7') { render(); window.scrollTo(0, 0); } else go('session7');
};
function jScore(right) {
  const item = jRun.queue[jRun.i];
  jRun[right ? 'right' : 'wrong'] += 1;
  jRun.result = right ? 'ok' : 'no';
  if (item.key && item.kind !== 'card') jMistakeResult(item.key, right);
  else if (!right && item.kind !== 'card') recordMistake({kind: item.kind, q: item.q, en: item.en, a: item.a, opts: item.opts, why: item.why || '', src: item.src});
  if (right) addXP(2); else save();
}
window.jPick = function (index) {
  if (!jRun || jRun.result) return;
  jRun.pick = index;
  jScore(jRun.queue[jRun.i].opts[index] === jRun.queue[jRun.i].a);
  render();
};
window.jFlip = function () { jRun.flipped = !jRun.flipped; render(); };
window.jKnow = function (known) {
  const item = jRun.queue[jRun.i], records = reviewRecords(), old = records[item.key];
  const interval = known ? Math.min(60, Math.max(1, (Number(old?.interval) || 0) * 2)) : 0;
  records[item.key] = {interval, due: Date.now() + (interval ? interval * 864e5 : 600000)};
  jScore(known);
  jGo();
};
window.jWord = function (index) { if (jRun.result === 'ok') return; jRun.result = ''; jRun.order = jRun.order.includes(index) ? jRun.order.filter(value => value !== index) : [...jRun.order, index]; render(); };
window.jCheck = function () {
  const item = jRun.queue[jRun.i];
  const same = norm(jRun.order.map(index => item.tokens[index]).join(' ')) === norm(item.tokens.join(' '));
  if (jRun.tried) { jRun.result = same ? 'ok' : 'no'; }
  else { jRun.tried = true; jScore(same); }
  render();
};
window.jReveal = function () { const item = jRun.queue[jRun.i]; jRun.order = item.tokens.map((_, index) => index); jRun.result = 'ok'; jRun.shown = true; render(); };
window.jGo = function () {
  const group = jRun.queue[jRun.i].group;
  Object.assign(jRun, {i: jRun.i + 1, pick: null, order: [], result: '', flipped: false, tried: false, shown: false});
  if (jRun.queue[jRun.i]?.group !== group) { jDaily().done[group] = true; touchStreak(); save(); }
  render();
  window.scrollTo(0, 0);
};
window.jQuit = function () { if (trail5.length) back5(); else go('home6'); };

const jRabbit = sad => `<svg class="j-rabbit" aria-hidden="true" viewBox="0 0 150 112"><path d="M52 52C38 18 42 2 52 2s16 20 14 48zM98 52c14-34 10-50 0-50S82 22 84 50z" fill="#fff"/><path d="M55 46C48 24 48 12 53 12s8 16 7 34zM95 46c7-22 7-34 2-34s-8 16-7 34z" fill="#f4a3a8"/><ellipse cx="75" cy="72" rx="40" ry="32" fill="#fff"/><path d="M44 52c8-16 54-16 62 0l3 6H41z" fill="#14285a"/><rect x="41" y="55" width="68" height="6" rx="3" fill="#c22437"/><circle cx="60" cy="74" r="3.500" fill="#14285a"/><circle cx="90" cy="74" r="3.500" fill="#14285a"/><ellipse cx="75" cy="81" rx="5" ry="3.500" fill="#d3283b"/><path d="${sad ? 'M68 94c4-4 10-4 14 0' : 'M66 88c4 6 14 6 18 0'}" fill="none" stroke="#14285a" stroke-width="2.500" stroke-linecap="round"/></svg>`;

VIEWS.session7 = () => {
  if (!jRun) { setTimeout(() => { if (current === 'session7' && !jRun) jQuit(); }, 0); return ''; }
  const total = jRun.queue.length, item = jRun.queue[jRun.i], answered = !!jRun.result;
  const top = `<header class="j-stop"><button class="j-round" onclick="jQuit()" aria-label="Close session">${studioIcon('close')}</button>
    <div class="j-line" role="progressbar" aria-label="Session progress" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${jRun.i}"><i style="width:${Math.max(4, Math.round((jRun.i + (answered ? 1 : 0)) / total * 100))}%"></i></div><b>${Math.min(jRun.i + 1, total)} of ${total}</b></header>`;
  if (!item) {
    const due = jDueMistakes().length;
    return `<div class="j-session">${top}<div class="j-ask"><h1>${jRun.wrong ? 'Session finished' : 'Perfetto!'}</h1><p class="j-big">${jRun.right} of ${jRun.right + jRun.wrong} right</p></div>
      <div class="j-sheet">${jRabbit(false)}<p>${jRun.wrong ? 'The ones you missed will come back in your next sessions, so you can get them right.' : 'No mistakes this time.'}</p>
      <div class="j-foot"><button class="primary" onclick="jQuit()">Finish</button>${due ? `<button onclick="jStart(['mist'])">Practise my mistakes (${due})</button>` : ''}<button onclick="jStart(['order'])">More word order</button></div></div></div>`;
  }
  const feedback = (title, text) => `<div class="j-tip ${jRun.result === 'ok' ? 'is-ok' : jRun.result === 'no' ? 'is-no' : ''}" aria-live="polite"><h2>${title}</h2><p>${text}</p></div>`;
  let ask, body, foot;
  if (item.kind === 'card') {
    ask = `<h1>${jRun.flipped ? 'Did you know it?' : 'What does it mean?'}</h1><p class="j-big" lang="it">${esc(item.it)} ${audioBtn(item.it)}</p>`;
    body = `<button class="j-card" onclick="jFlip()">${jRun.flipped ? `<b>${esc(item.en)}</b>` : '<span>Tap to see the answer</span>'}</button>`;
    foot = jRun.flipped ? `<div class="j-two"><button onclick="jKnow(false)">Not yet</button><button class="primary" onclick="jKnow(true)">I knew it</button></div>` : `<button class="primary" onclick="jFlip()">Show answer</button>`;
  } else if (item.kind === 'order') {
    const full = jRun.order.length === item.tokens.length, ok = jRun.result === 'ok';
    ask = `<h1>Build the sentence in Italian</h1><p class="j-big">${esc(item.en)}</p>`;
    body = `<div class="j-tray ${ok ? 'is-ok' : jRun.result === 'no' ? 'is-no' : ''}" lang="it">${jRun.order.map(index => `<button onclick="jWord(${index})">${esc(item.tokens[index])}</button>`).join('') || '<span lang="en">Tap the words in order</span>'}</div>
      <div class="j-bank" lang="it">${item.bank.filter(index => !jRun.order.includes(index)).map(index => `<button onclick="jWord(${index})">${esc(item.tokens[index])}</button>`).join('')}</div>
      ${ok ? feedback(jRun.shown ? 'The sentence' : 'Bravo! That is right.', `<span lang="it">${esc(item.a)}</span> ${audioBtn(item.a)}<br>${esc(jRule(item.a))}`) : feedback(jRun.result === 'no' ? 'Not yet. Tap a word to move it.' : 'The rule', esc(jRule(item.a)))}`;
    foot = ok ? `<button class="primary" onclick="jGo()">Continue</button>` : `<button class="primary" onclick="jCheck()" ${full ? '' : 'disabled'}>Check</button>${jRun.result === 'no' ? '<button onclick="jReveal()">Show the sentence</button>' : ''}`;
  } else {
    ask = `<h1>${esc(item.group === 'verb' ? jGroups.verb : item.src || jGroups[item.group])}</h1><p class="j-big ${item.q.length > 90 ? 'is-long' : ''}">${esc(item.q)} ${item.say ? audioBtn(item.say) : ''}</p>`;
    body = `<div class="j-options">${item.opts.map((option, index) => `<button ${answered ? 'disabled' : ''} class="${answered && option === item.a ? 'is-ok' : answered && index === jRun.pick ? 'is-no' : ''}" onclick="jPick(${index})">${esc(option)}</button>`).join('')}</div>
      ${answered ? feedback(jRun.result === 'ok' ? 'Bravo! That is right.' : 'Not this time.', `${jRun.result === 'ok' ? '' : `<b lang="it">${esc(item.a)}</b> ${audioBtn(item.a)}<br>`}${esc(item.why || '')}`) : ''}`;
    foot = answered ? `<button class="primary" onclick="jGo()">Continue</button>` : '';
  }
  return `<div class="j-session">${top}<div class="j-ask">${ask}</div><div class="j-sheet">${jRabbit(jRun.result === 'no')}${body}<div class="j-foot">${foot}</div></div></div>`;
};

/* ---------- Home ---------- */
const jPoster = `<svg class="j-poster-art" aria-hidden="true" viewBox="0 0 358 312" preserveAspectRatio="xMaxYMax slice"><circle cx="292" cy="62" r="30" fill="#ffcb3d"/><path d="M-300 170c120-40 220-20 300-4 50-34 92-38 140-14s80-26 126-20 66 22 92 14v80H-300z" fill="#5fb0dd"/><rect x="-300" y="178" width="658" height="134" fill="#1c6db5"/><g fill="#4c93d0"><rect x="22" y="194" width="46" height="3" rx="1.500"/><rect x="94" y="204" width="30" height="3" rx="1.500"/><rect x="150" y="192" width="38" height="3" rx="1.500"/></g><path d="M196 312V184c18-30 40-34 58-52 22-22 60-34 104-30v210z" fill="#0b5f3d"/><rect x="214" y="156" width="30" height="66" fill="#f4a3a8"/><path d="m211 156 18-12 18 12zM275 150l18-12 18 12zM304 124l29-17 25 14v3z" fill="#b21f31"/><rect x="244" y="138" width="34" height="84" fill="#ffcb3d"/><path d="m241 138 20-13 20 13z" fill="#d3283b"/><rect x="278" y="150" width="30" height="72" fill="#fff"/><rect x="308" y="124" width="50" height="98" fill="#ee6a50"/><path d="M221 166h6v10h-6zM232 166h6v10h-6zM221 184h6v10h-6zM232 184h6v10h-6zM251 150h7v11h-7zM264 150h7v11h-7zM251 170h7v11h-7zM264 170h7v11h-7zM285 162h6v10h-6zM296 162h6v10h-6zM285 180h6v10h-6zM296 180h6v10h-6zM317 138h8v12h-8zM334 138h8v12h-8zM317 162h8v12h-8zM334 162h8v12h-8z" fill="#14285a"/><path fill-rule="evenodd" d="M-300 222h658v90h-658zM-104 312v-46a22 22 0 0 1 44 0v46zM-44 312v-46a22 22 0 0 1 44 0v46zM16 312v-46a22 22 0 0 1 44 0v46zM76 312v-46a22 22 0 0 1 44 0v46zM136 312v-46a22 22 0 0 1 44 0v46zM196 312v-46a22 22 0 0 1 44 0v46zM256 312v-46a22 22 0 0 1 44 0v46zM316 312v-46a22 22 0 0 1 44 0v46z" fill="#f2d9b0"/><rect x="-300" y="219" width="658" height="6" fill="#c99c63"/><g class="j-train"><path d="M14 219v-24a7 7 0 0 1 7-7h150c18 0 30 12 38 31z" fill="#d3283b"/><rect x="14" y="208" width="190" height="4" fill="#fff"/><path d="M24 194h20v10H24zM50 194h20v10H50zM76 194h20v10H76zM102 194h20v10h-20zM128 194h20v10h-20zM160 194h12c9 0 14 4 19 10h-31z" fill="#cfebfb"/></g></svg>`;
function jTodayCard() {
  const daily = jDaily(), mistakes = Math.min(4, jDueMistakes().length);
  const steps = [['card', '5', 'Flashcards'], ['mist', String(mistakes || 4), mistakes ? 'My mistakes' : 'Verb endings'], ['order', '5', 'Word order'], ['verb', '3', 'Verb of the day']];
  const next = steps.find(([group]) => !daily.done[group])?.[0];
  return `<section class="j-today" aria-labelledby="jTodayTitle"><div class="j-row"><h2 id="jTodayTitle">${next ? 'Today, 10 minutes' : 'Done for today'}</h2>
    <button class="j-start" onclick="jStart()">${!next ? 'Go again' : Object.keys(daily.done).length ? 'Continue' : 'Start'}</button></div>
    <ol>${steps.map(([group, count, name]) => `<li><button onclick="jStart(['${group}'])" class="${daily.done[group] ? 'is-done' : group === next ? 'is-next' : ''}"><span>${daily.done[group] ? '<svg role="img" aria-label="Done" width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m2 7 5 5 9-10"/></svg>' : count}</span>${name}</button></li>`).join('')}</ol></section>`;
}
VIEWS.home6 = () => {
  const level = jLevel(), list = jLessons(level), next = jNext(level), done = list.filter(lesson => state.done.includes(lesson.id)).length;
  const due = Object.values(reviewRecords()).filter(entry => entry && entry.due <= Date.now()).length;
  const percent = list.length ? Math.round(done / list.length * 100) : 0;
  const step = next && state.lessonRuns?.[next.id]?.step;
  return `<div class="j-home"><section class="j-poster">${jPoster}<div class="j-poster-copy"><p>${jCities[level]} stop, level ${level}</p>
      <h2 class="${(next?.title || '').length > 34 ? 'is-long' : ''}">${esc(next ? next.title : `${level} finished`)}</h2></div>
      <button onclick="${next ? `openChallengeLesson(${next.id})` : "go('course5')"}">${next ? step ? 'Continue lesson' : 'Start lesson' : 'Choose your next stop'} ${studioIcon('arrow')}</button></section>
    <div class="j-side">${jTodayCard()}
    ${jTiles([['grammar7', 'Verbs', `${VERBS.length} verbs, ${TENSES.length} tenses`, 'green'], ['voice5', 'Speaking', 'Talk and get corrected', 'red', "go('coach')"],
      ['daily4', 'Native Italian', 'Real conversations', 'yellow'], ['exams4', 'Exams', 'A1 to C2, Patente B', 'navy']])}</div>
    <section class="j-panel"><div class="j-row"><h2>${level} progress</h2><b>${done} of ${list.length}</b></div>
      <div class="j-line" role="progressbar" aria-label="${level} lessons finished" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><i style="width:${percent}%"></i></div>
      <dl><div><dt>XP</dt><dd>${state.xp || 0}</dd></div><div><dt>Cards due</dt><dd>${due}</dd></div><div><dt>Quiz accuracy</dt><dd>${state.attempts ? Math.round(100 * state.correct / state.attempts) + '%' : 'None yet'}</dd></div></dl>
      <div class="j-links"><button onclick="go('plan4')">30-day B2 plan</button><button onclick="go('explore')">All academies</button></div></section></div>`;
};

/* ---------- Journey ---------- */
const jSky = '<circle cx="250" cy="32" r="17" fill="#ffcb3d"/>';
const jArt = {
  A1: jSky + '<path d="m150 128 50-70 26 34 30-52 40 56 24-30 70 62z" fill="#7dbfe4"/><path d="m200 58 12 16-10 6-10-8zM256 40l13 18-13 8-10-10z" fill="#fff"/><path d="M180 128c60-24 140-28 210-14v14z" fill="#0b7a4b"/><rect x="318" y="84" width="44" height="34" fill="#f2d9b0"/><path d="M322 84c2-22 34-22 36 0zM337 64h6V34l-3-12-3 12z" fill="#b21f31"/><path d="M326 94h6v12h-6zM337 94h6v12h-6zM348 94h6v12h-6z" fill="#14285a"/>',
  A2: jSky + '<rect y="98" width="390" height="30" fill="#1c6db5"/><path d="M250 128V96l70-20 70-8v60z" fill="#0b5f3d"/><path d="M332 22h18v60h-18z" fill="#fff"/><path d="M332 40h18v10h-18zM332 62h18v10h-18zM334 16l7-10 7 10z" fill="#d3283b"/><path d="M327 16h28v7h-28z" fill="#14285a"/><path d="M200 98h44l-7 12h-30z" fill="#fff"/><path d="M221 96V68l18 28z" fill="#ffcb3d"/>',
  B1: jSky + '<path d="M150 128c60-46 150-54 240-30v30z" fill="#0b7a4b"/><path d="M272 118V84h84v34z" fill="#f2d9b0"/><path d="M286 84c0-44 56-44 56 0z" fill="#d3283b"/><path d="M311 46h6V34h-6zM313 34v-9h2v9z" fill="#fff"/><path d="M360 118V50h16v68z" fill="#f2d9b0"/><path d="M357 50h22l-11-9zM281 94h8v14h-8zM310 92h9v26h-9zM340 94h8v14h-8zM365 60h6v12h-6zM365 82h6v12h-6z" fill="#14285a"/><path d="M236 116c-9 0-9-42 0-54 9 12 9 54 0 54z" fill="#0b5f3d"/>',
  B2: jSky + '<path d="M0 116h390v12H0z" fill="#0b7a4b"/><path fill-rule="evenodd" d="M226 118V46c50-12 90-8 104 8l26 8v56zM238 74V62a6 6 0 0 1 12 0v12zM258 72V60a6 6 0 0 1 12 0v12zM278 72V60a6 6 0 0 1 12 0v12zM298 73V62a6 6 0 0 1 12 0v11zM238 96V86a6 6 0 0 1 12 0v10zM258 96V86a6 6 0 0 1 12 0v10zM278 96V86a6 6 0 0 1 12 0v10zM298 96V86a6 6 0 0 1 12 0v10zM318 96V86a6 6 0 0 1 12 0v10zM336 96V86a6 6 0 0 1 12 0v10zM238 118v-8a6 6 0 0 1 12 0v8zM258 118v-8a6 6 0 0 1 12 0v8zM278 118v-8a6 6 0 0 1 12 0v8zM298 118v-8a6 6 0 0 1 12 0v8zM318 118v-8a6 6 0 0 1 12 0v8zM336 118v-8a6 6 0 0 1 12 0v8z" fill="#e8a66a"/><path d="M372 116V78h4v38z" fill="#7a4b2b"/><path d="M352 80c0-18 44-18 44 0z" fill="#0b5f3d"/>',
  C1: '<circle cx="190" cy="32" r="17" fill="#ffcb3d"/><path d="m170 104 66-60 14 8 12-10 128 62z" fill="#5a4a7a"/><path d="M247 40c-10-12 4-16-2-28 14 8 6 18 14 26z" fill="#fff"/><path d="M0 100h390v28H0z" fill="#1c6db5"/><path d="M318 104V80h22v24zM342 104V72h20v32z" fill="#ffcb3d"/><path d="M364 104V84h26v20z" fill="#ee6a50"/><path d="M324 86h5v7h-5zM332 86h5v7h-5zM347 80h5v7h-5zM355 80h5v7h-5zM372 90h5v7h-5z" fill="#14285a"/><path d="M206 104h40l-6 10h-28z" fill="#fff"/>',
  C2: jSky + '<path d="M150 112h240v16H150z" fill="#ffcb3d"/><path d="M280 114V78h92v36z" fill="#f2d9b0"/><path d="M286 78c0-20 26-20 26 0zM314 78c0-26 30-26 30 0zM346 78c0-20 24-20 24 0z" fill="#d3283b"/><path d="M288 114V98a6 6 0 0 1 12 0v16zM320 114V96a7 7 0 0 1 14 0v18zM352 114V98a6 6 0 0 1 12 0v16z" fill="#14285a"/><path d="M214 116c4-24 2-36-2-52l5-1c5 16 7 32 4 53z" fill="#7a4b2b"/><path d="M215 64c-20-10-32 0-34 12 10-8 20-8 34-12zM215 64c20-10 32 0 34 12-10-8-20-8-34-12zM215 64c-8-16-22-16-30-10 12 0 20 4 30 10zM215 64c8-16 22-16 30-10-12 0-20 4-30 10z" fill="#0b7a4b"/>'
};
pathView = function () {
  const level = jLevel(), list = jLessons(level), next = jNext(level), at = LEVELS.indexOf(level);
  const done = list.filter(lesson => state.done.includes(lesson.id)).length, tasks = (finalBank[level] || []).length;
  const units = [];
  for (let index = 0; index < list.length; index += 6) units.push(list.slice(index, index + 6));
  const stops = LEVELS.map(item => { const all = jLessons(item); return {item, full: all.every(lesson => state.done.includes(lesson.id))}; });
  return `<div class="j-path"><header class="j-map"><div class="j-stops" role="group" aria-label="Course level">${stops.map(({item, full}, index) =>
      `<button ${item === level ? 'aria-current="true"' : ''} class="${full ? 'is-done' : ''}" onclick="level4('${item}')"><b>${item}</b><span>${jCities[item]}</span></button>`).join('')}</div>
    <div class="j-city"><svg aria-hidden="true" viewBox="0 0 390 128" preserveAspectRatio="xMaxYMax slice">${jArt[level]}</svg><div><h2>${jCities[level]}</h2><p>${done} of ${list.length} lessons finished</p></div></div></header>
    ${units.map((unit, unitIndex) => {
      const finished = unit.filter(lesson => state.done.includes(lesson.id)).length;
      return `<details class="j-unit" ${unit.includes(next) || (!next && !unitIndex) ? 'open' : ''}><summary><span><b>${esc(unitThemes[level]?.[unit[0].id] || unit.slice(0, 2).map(lesson => lesson.title).join(', '))}</b><small>Lessons ${unitIndex * 6 + 1} to ${unitIndex * 6 + unit.length}</small></span><i>${finished === unit.length ? 'Done' : `${finished} of ${unit.length}`}</i></summary>
      <ol>${unit.map((lesson, index) => {
        const isDone = state.done.includes(lesson.id), isNext = lesson === next, full = lessonIsComplete(lesson.id), step = state.lessonRuns?.[lesson.id]?.step;
        const note = isDone ? 'Done' : isNext ? step ? `You are here, step ${step + 1}` : 'You are here' : full ? '' : 'Short lesson';
        return `<li class="${isDone ? 'is-done' : isNext ? 'is-next' : ''}"><button onclick="courseOpen5(${lesson.id})"><em aria-hidden="true">${unitIndex * 6 + index + 1}</em><span><b>${esc(lesson.title)}</b>${note ? `<small>${note}</small>` : ''}</span></button></li>`;
      }).join('')}</ol></details>`;
    }).join('')}
    <button class="j-terminus" onclick="openFinal('${level}')"><b>${level} final exam</b><span>${tasks >= FINAL_TARGETS[level] ? `${FINAL_TARGETS[level]} tasks` : 'Still being written'}</span></button></div>`;
};

/* ---------- Practise and Grammar ---------- */
VIEWS.practise7 = () => {
  const saved = Object.keys(jMistakes()).length, due = jDueMistakes().length;
  const cards = Object.values(reviewRecords()).filter(entry => entry && entry.due <= Date.now()).length;
  return `${jTodayCard()}
    ${jTiles([['mistakes7', 'My mistakes', due ? `${due} ready to practise` : saved ? `${saved} saved for later` : 'None saved yet', 'yellow'], ['', 'Word order', 'Build 10 sentences', 'navy', "jStart(['order'])"],
      ['cards', 'Flashcards', cards ? `${cards} due now` : 'All decks', 'green'], ['quiz', 'Practice quiz', `Mixed ${jLevel()} questions`, 'red']])}
    <h2 class="j-h">Native Italian</h2>${jTiles([['daily4', 'Conversations', 'Train, bar, doctor, work', 'plain'], ['nativeqa', 'Quick answers', 'They ask, you answer', 'plain'], ['nativewords', 'Short words', 'boh, dai, magari, cioè', 'plain'], ['native', 'Phrase list', 'By situation', 'plain']])}
    <h2 class="j-h">Speak and listen</h2>${jTiles([['coach', 'Sentence coach', 'Say it, get it corrected', 'plain'], ['chat', 'Chat partner', 'Practise a scene', 'plain'],
      ['voice5', 'Voice lab', 'Record and compare', 'plain'], ['listen4', 'Listening', 'Train your ear', 'plain']])}
    <h2 class="j-h">Words with pictures</h2>${jTiles([['farmwords', 'Farm', 'Tomatoes, tools, safety', 'plain'], ['homewords', 'Home', 'Rooms, kitchen, cleaning', 'plain'], ['marketwords', 'Supermarket', 'Food, prices, the till', 'plain'], ['doctorwords', 'Doctor', 'Pain, medicines, papers', 'plain'], ['toolwords', 'Tools', 'Hammer, drill, screws', 'plain'], ['gymwords', 'Gym', 'Body, exercises, machines', 'plain']])}
    <h2 class="j-h">More words</h2>${jTiles([ ['everyday6', 'Everyday words', 'With example sentences', 'plain'], ['families', 'Word families', 'Connected vocabulary', 'plain'], ['visual', 'Visual dictionary', 'Learn with pictures', 'plain'], ['fav', 'Favourites', `${state.fav.length} saved verbs`, 'plain']])}
    <h2 class="j-h">Work and writing</h2>${jTiles([['professional4', 'Work Italian', 'Stock, retail, office', 'plain'], ['hr', 'Job interviews', 'Questions and answers', 'plain'], ['translation', 'Translation', 'English to Italian', 'plain'], ['patterns', 'Useful phrases', 'Ready-made patterns', 'plain']])}
    <h2 class="j-h">Exams</h2>${jTiles([['exams4', 'Exam centre', 'A1 to C2', 'plain'], ['drive6', 'Patente B', 'Driving vocabulary', 'plain']])}`;
};
function jVerbFind(value) {
  const query = searchNorm(value);
  $('jVerbHits').innerHTML = !query ? '' : VERBS.map((verb, index) => ({verb, index})).filter(({verb}) => searchNorm(verb.it + ' ' + verb.en).includes(query))
    .sort((x, y) => (searchNorm(y.verb.it).startsWith(query) || searchNorm(y.verb.en).startsWith(query)) - (searchNorm(x.verb.it).startsWith(query) || searchNorm(x.verb.en).startsWith(query))).slice(0, 8)
    .map(({verb, index}) => `<button onclick="jVerbOpen(${index})"><b lang="it">${esc(verb.it)}</b> ${esc(verb.en)}</button>`).join('') || '<p>No verb found. You can add it in the verb explorer.</p>';
}
window.jVerbOpen = function (index) { vi = index; ti = 0; if (current === 'verbs') { render(); window.scrollTo(0, 0); } else go('verbs'); };
const jVerbSearch = () => `<div class="j-find"><label for="jVerbQuery">Find a verb</label><input id="jVerbQuery" type="search" placeholder="go, mangiare, work" autocomplete="off" oninput="jVerbFind(this.value)"><div id="jVerbHits"></div></div>`;
VIEWS.grammar7 = () => `<section class="j-panel">${jVerbSearch()}<div class="j-chips" lang="it">${['essere', 'avere', 'andare', 'fare', 'venire', 'potere', 'volere', 'dovere', 'mangiare', 'parlare'].map(it => { const index = VERBS.findIndex(verb => verb.it === it); return index < 0 ? '' : `<button onclick="jVerbOpen(${index})">${it}</button>`; }).join('')}</div></section>
  ${jTiles([['tenses', 'Which tense?', '7 simple rules', 'green'], ['cheat', 'Endings sheet', 'For every person', 'yellow'], ['tensequiz', 'Tense quiz', 'Pick the right tense', 'navy'], ['endquiz', 'Endings quiz', 'Tap the right form', 'red']])}
  <h2 class="j-h">Small words</h2>${jTiles([['prepositions', 'Prepositions', 'di, a, da, in, con, per', 'plain'], ['helpers', 'Helping words', 'al, nel, sulla, dal', 'plain'], ['pronouns', 'Pronouns', 'tu, ti, te, tuo', 'plain'], ['articoli', 'Articles', 'il, lo, la, un', 'plain'], ['modals', 'Can, must, want', 'posso, devo, voglio', 'plain']])}
  <h2 class="j-h">More</h2>${jTiles([['grammar', 'Grammar rules', 'By level', 'plain'], ['drills', 'Verb drills', 'Type the form', 'plain']])}`;

/* ---------- Verb page ---------- */
const jTenseNames = ['Now', 'Past', 'Future', 'Used to', 'Would', 'Right now', 'Had done', 'Will have done'];
const jEndings = [
  [/o$/, /i$/, /[aàeèò]$/, /iamo$/, /(?:a|e|i)te$/, /(?:anno|ono|ano|nno)$/], null,
  [/ò$/, /ai$/, /à$/, /emo$/, /ete$/, /anno$/], [/(?:[aei]v)?o$/, /(?:[aei]v)?i$/, /(?:[aei]v)?a$/, /(?:[aei]v)?amo$/, /(?:[aei]v)?ate$/, /(?:[aei]v)?ano$/],
  [/ei$/, /esti$/, /ebbe$/, /emmo$/, /este$/, /ebbero$/], null, null, null];
/* Mark the part that changes with the person: the ending, or the helper verb in compound tenses. */
function jMark(form, tense, person, essere) {
  const words = form.split(' '), last = words.pop(), hot = text => text ? `<b>${esc(text)}</b>` : '';
  const before = words.map(word => hot(word) + ' ').join('');
  if (jEndings[tense]) { const hit = last.match(jEndings[tense][person]); return before + (hit ? esc(last.slice(0, hit.index)) + hot(hit[0]) : esc(last)); }
  return before + (essere && tense !== 5 && /[oaie]$/.test(last) ? esc(last.slice(0, -1)) + hot(last.slice(-1)) : esc(last));
}
function jVerbHead() {
  const verb = VERBS[vi], essere = ESSERE_VERBS.has(baseOf(verb.it)) || verb.it.endsWith('si');
  const raw = verb.en.replace(/^to /, '').split(/\s*[/;]\s*/)[0].trim();
  const plain = index => englishForm(verb, index, 0).replace(/^I (am |have |will )?/, '');
  const known = !/^English meaning/.test(englishForm(verb, 0, 0));
  const irregular = EN_IR[raw.split(' ')[0]], tail = raw.split(' ').slice(1).join(' ');
  const past = known ? irregular && irregular[1] !== irregular[2] ? `${irregular[1]}, ${irregular[2]} ${tail}`.trim() : plain(1) : 'past';
  const key = [[known ? raw : 'now', conj(verb.it, 0, 0, gender)], [past, conj(verb.it, 1, 0, gender)], [known ? `will ${raw}` : 'future', conj(verb.it, 2, 0, gender)]];
  const sentence = example(verb.it, ti, pi), saved = state.fav.includes(verb.it);
  return `<header class="j-verb"><div class="j-row"><span>${IRREG[baseOf(verb.it)] ? 'Irregular' : 'Regular'}, past with ${essere ? 'essere' : 'avere'}</span>
      <button class="j-round" onclick="toggleFav()" aria-pressed="${saved}" aria-label="${saved ? 'Remove from favourites' : 'Save to favourites'}">${studioIcon('star')}</button></div>
      <h1 lang="it">${esc(verb.it)} ${audioBtn(verb.it)}</h1><p>to ${esc(verb.en.replace(/^to /, ''))}</p></header>
    <div class="j-key">${key.map(([en, it]) => `<div><span>${esc(en)}</span><b lang="it">${esc(it)}</b></div>`).join('')}</div>
    <div class="j-tenses" role="group" aria-label="Tense">${jTenseNames.map((name, index) => `<button aria-pressed="${index === ti}" onclick="jTense(${index})">${name}</button>`).join('')}</div>
    <p class="j-tense-name">${esc(TENSES[ti])}</p>
    <ul class="j-forms">${PERSONS.map((person, index) => { const form = conj(verb.it, ti, index, gender); return `<li class="${index === pi ? 'is-on' : ''}"><button onclick="jPerson(${index})" aria-label="${esc(person)} ${esc(form)}: show a sentence"><i lang="it">${esc(person.toLowerCase().replace('/', ', '))}</i><span lang="it">${jMark(form, ti, index, essere)}</span><small>${esc(englishForm(verb, ti, index).replace(/^English meaning: .*/, ''))}</small></button>${audioBtn(form)}</li>`; }).join('')}</ul>
    ${essere && [1, 6, 7].includes(ti) ? `<div class="j-gender" role="group" aria-label="Who is speaking"><button aria-pressed="${!gender}" onclick="jGender(false)">Man</button><button aria-pressed="${gender}" onclick="jGender(true)">Woman</button></div>` : ''}
    <section class="j-example"><h2>In a sentence</h2><p lang="it">${esc(sentence)} ${audioBtn(sentence)}</p><p>${esc(englishForm(verb, ti, pi, true))}</p></section>
    <button class="j-wide" onclick="tnOpen('${jsArg(verb.it)}')">See ${esc(verb.it)} in every time period</button>`;
}
const jSync = scroll => {
  if (!$('jVerbHead')) return;
  const strip = document.querySelector('.j-tenses')?.scrollLeft || 0;
  $('jVerbHead').innerHTML = jVerbHead();
  const bar = document.querySelector('.j-tenses'), on = bar.querySelector('[aria-pressed="true"]');
  bar.scrollLeft = strip;
  if (scroll || on.offsetLeft < bar.scrollLeft || on.offsetLeft + on.offsetWidth > bar.scrollLeft + bar.clientWidth) bar.scrollLeft = on.offsetLeft - 16;
};
window.jTense = index => { ti = index; verbResult(); };
window.jPerson = index => { pi = index; verbResult(); };
window.jGender = value => { gender = value; verbResult(); };
const jFullVerbs = VIEWS.verbs, jFullResult = verbResult;
VIEWS.verbs = () => `<div class="j-verbpage"><div id="jVerbHead"></div><section class="j-panel">${jVerbSearch()}</section>
  <details class="j-more"><summary>All tables, questions, negatives and adding a verb</summary>${jFullVerbs()}</details></div>`;
verbResult = function () { jFullResult.apply(this, arguments); jSync(); };

applyTheme();
render();
