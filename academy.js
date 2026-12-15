'use strict';

const challengePhases = [
  { level: 'A1', days: 6, target: 50 },
  { level: 'A2', days: 7, target: 55 },
  { level: 'B1', days: 8, target: 60 },
  { level: 'B2', days: 9, target: 65 }
];
const studyActivities = [
  ['Lessons', 25, 'course5'],
  ['Vocabulary', 15, 'words4'],
  ['Grammar', 15, 'grammar4'],
  ['Speaking', 15, 'voice5'],
  ['Listening & reading', 15, 'listen4'],
  ['Revision & assessment', 15, 'exams4']
];
let challengeHours = Number(state.challengeHours);
if (![3, 4, 6, 8].includes(challengeHours)) challengeHours = 6;

function openChallengeLesson(id) {
  const lesson = LESSONS[id];
  if (!lesson) return;
  level4(lesson.level);
  courseOpen5(id);
}

VIEWS.plan4 = () => {
  let day = 0;
  let remaining = 0;
  const phases = challengePhases.map(({level, days, target}) => {
    const lessons = LESSONS.filter(lesson => lesson.level === level).slice(0, target);
    remaining += lessons.filter(lesson => !state.done.includes(lesson.id)).length;
    const assignments = Array.from({length: days}, (_, index) => {
      const list = lessons.slice(Math.floor(index * lessons.length / days), Math.floor((index + 1) * lessons.length / days));
      const completed = list.filter(lesson => state.done.includes(lesson.id)).length;
      return `<details class="card"><summary>Day ${++day} · ${completed}/${list.length} lessons complete</summary>
        <div class="challenge-links">${list.map(lesson => `<button onclick="openChallengeLesson(${lesson.id})">${state.done.includes(lesson.id) ? '✓ ' : ''}${esc(lesson.title)}</button>`).join('')}</div>
        <div class="row">${studyActivities.slice(1).map(([label, , route]) => `<button onclick="go('${route}')">${label}</button>`).join('')}</div></details>`;
    }).join('');
    return `<h2>${level}</h2><p>${lessons.length} of ${target} target lessons available</p>${assignments}`;
  }).join('');

  return `<section class="hero4"><h1>30-day B2 challenge</h1><p>Reaching B2 in 30 days is an ambitious goal. Progress depends on your starting level, study time and practice.</p></section>
    <div class="card"><label for="challengeHours">Daily study target</label><select id="challengeHours">
    ${[3, 4, 6, 8].map(hours => `<option value="${hours}" ${hours === challengeHours ? 'selected' : ''}>${hours} hours</option>`).join('')}
    </select><p>${remaining} available lessons remaining</p><ul>
    ${studyActivities.map(([label, percent, route]) => `<li><button onclick="go('${route}')">${label} · ${challengeHours * 60 * percent / 100} minutes</button></li>`).join('')}
    </ul></div>${phases}`;
};

const profileView = VIEWS.profile4;
VIEWS.profile4 = () => profileView() + `<section class="card"><h2>Progress backup</h2>
  ${loadedProgress.issue ? `<p role="status">${esc(loadedProgress.issue)}</p>` : ''}
  <p>Save a copy before switching devices or restoring a backup. Restoring replaces the active progress on this device.</p>
  <div class="row"><button id="backupExport">Download backup</button><button id="backupPick">Restore backup</button></div>
  <input id="backupImport" aria-label="Choose a progress backup file" type="file" accept=".json,application/json" hidden>
  <p id="backupStatus" role="status"></p></section>`;

document.addEventListener('click', event => {
  const id = event.target.closest('button')?.id;
  if (id === 'backupPick') $('backupImport').click();
  if (id !== 'backupExport') return;
  try {
    const contents = JSON.stringify(AcademyProgress.backup(localStorage, state), null, 2);
    const url = URL.createObjectURL(new Blob([contents], {type: 'application/json'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'italian-academy-progress.json';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    $('backupStatus').textContent = 'Backup ready.';
  } catch {
    $('backupStatus').textContent = 'Browser storage could not be read.';
  }
});

document.addEventListener('change', async event => {
  if (event.target.id === 'challengeHours') {
    challengeHours = Number(event.target.value);
    state.challengeHours = challengeHours;
    save();
    render();
  }
  if (event.target.id !== 'backupImport') return;
  const file = event.target.files[0];
  const status = $('backupStatus');
  if (!file) return;
  event.target.value = '';
  try {
    if (file.size > 10 * 1024 * 1024) throw new Error('Choose a backup smaller than 10 MB.');
    const restored = AcademyProgress.readBackup(await file.text());
    if (!confirm('Replace active Italian Academy progress with this backup?')) return;
    const next = JSON.stringify({...progressDefaults, ...restored});
    const old = localStorage.getItem(STORE);
    if (old !== null) localStorage.setItem('italianAcademy6BeforeRestore', old);
    localStorage.setItem(STORE, next);
    location.reload();
  } catch (error) {
    status.textContent = error.message || 'The backup could not be restored.';
  }
});

const drawContext = drawReturn5;
drawReturn5 = function () {
  drawContext();
  if ($('return5').hidden) return;
  /* Drop loops: if a page appears again (Home › Learn › Home › Learn), keep only the first visit. */
  const path = [];
  for (const id of [...trail5.map(view => view.id), current]) {
    const seen = path.indexOf(id);
    if (seen >= 0) path.length = seen + 1; else path.push(id);
  }
  const crumb = document.createElement('span');
  crumb.className = 'academy-breadcrumb';
  crumb.textContent = [...path.map(label5), ...(current === 'course5' && LESSONS[courseId] ? [LESSONS[courseId].title] : [])].join(' › ');
  $('return5').append(crumb);
};

const startPractice = v6start;
v6start = function (level, lesson = null) {
  startPractice(level, lesson);
  render();
};

const submitPractice = v6answer;
v6answer = function () {
  const run = v6run;
  if (!run || run.i >= run.qs.length) return;
  submitPractice();
  if (run.i !== run.qs.length || run.finishedAt) return;
  run.finishedAt = new Date().toISOString();
  const topics = new Map();
  run.answers.forEach((answer, index) => {
    if (answer.ok) return;
    const topic = run.qs[index].l;
    if (LESSONS[topic]) topics.set(topic, (topics.get(topic) || 0) + 1);
  });
  const result = {
    date: run.finishedAt, level: run.level, lesson: run.lesson,
    total: run.qs.length, correct: run.answers.filter(answer => answer.ok).length,
    weak: [...topics].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([id]) => id)
  };
  if (!Array.isArray(state.practiceHistory)) state.practiceHistory = [];
  state.practiceHistory.push(result);
  save();
  render();
};

const examCentre = VIEWS.exams4;
VIEWS.exams4 = () => examCentre() + `<section class="card"><h2>Practice history</h2>
  <p>These scores reflect exact-answer practice.</p>
  ${(Array.isArray(state.practiceHistory) ? state.practiceHistory : []).slice(-20).reverse().map(result => {
    if (!result || typeof result !== 'object') return '';
    const topics = Array.isArray(result.weak) ? result.weak.filter(id => Number.isInteger(id) && LESSONS[id]) : [];
    return `<details><summary>${esc(String(result.date).slice(0, 10))} · ${esc(result.level)} · ${esc(result.correct)}/${esc(result.total)}</summary>
      ${topics.length ? `<p>Topics to revise</p><div class="row">${topics.map(id =>
        `<button onclick="openChallengeLesson(${id})">${esc(LESSONS[id].title)}</button>`).join('')}</div>` : ''}</details>`;
  }).join('') || '<p>Finish a practice session to see your results here.</p>'}
  </section>`;

const greetingQuestions = [
  ['You enter a bakery at 9 a.m. Which greeting suits a shopkeeper you have never met?', ['Buongiorno', 'Ciao Marco', 'Buonanotte'], 0, 'Buongiorno is appropriate in daytime service encounters.'],
  ['Complete the question to a friend. Come ___?', ['sta', 'stai', 'stanno'], 1, 'Stai is the second-person singular of stare.'],
  ['Complete the question to an unfamiliar adult. Come ___, signora?', ['sto', 'stai', 'sta'], 2, 'Formal Lei takes the third-person singular form sta.'],
  ['What does Anche a Lei mean after Buona giornata?', ['You too', 'See you tomorrow', 'I am well'], 0, 'Anche means also. A Lei refers politely to the other person.'],
  ['The receptionist says Buongiorno. Which reply politely introduces you?', ['Mi chiami Sara.', 'Buongiorno, mi chiamo Sara.', 'Ciao, si chiama Sara.'], 1, 'Mi chiamo means my name is. The greeting matches the receptionist’s register.'],
  ['Which expression politely closes a daytime conversation at a counter?', ['Arrivederci, buona giornata.', 'Come stai?', 'Piacere di conoscerti.'], 0, 'Arrivederci closes the encounter. Buona giornata wishes someone a good day.'],
  ['The receptionist says La collega arriva alle nove. When will the colleague arrive?', ['At eight', 'At nine', 'At ten'], 1, 'Alle nove means at nine.'],
  ['A friend asks Come va? Choose the answer that says you are doing fairly well.', ['Mi chiamo Nina.', 'A domani.', 'Abbastanza bene, grazie.'], 2, 'Abbastanza bene means fairly well.'],
  ['Choose the natural word order for asking an unfamiliar person how they are.', ['Come sta?', 'Sta come Lei?', 'Sta Lei come?'], 0, 'Put come before sta. The pronoun Lei can be omitted.'],
  ['Two friends plan to meet tomorrow. Which farewell refers specifically to that plan?', ['A domani!', 'Buongiorno!', 'Piacere!'], 0, 'A domani means see you tomorrow.']
];
const greetingsLesson = VIEWS.course5;
VIEWS.course5 = () => {
  const body = greetingsLesson();
  if (courseId !== 0 || state.level !== 'A1') return body;
  return body + `<section class="card"><h2>Greetings in context</h2>
    <p>Choose a greeting for a shop, introduce yourself, and switch between <i>tu</i> and formal <i>Lei</i>.</p>
    <p lang="it">Usa <i>ciao</i> con gli amici. In un negozio, puoi iniziare con <i>buongiorno</i>. Per chiedere come sta una persona che non conosci, usa la terza persona.</p>
    <p>Use <i>ciao</i> with friends and <i>buongiorno</i> to greet a shopkeeper in the daytime. In a polite question, formal <i>Lei</i> takes the same verb form as <i>lui</i> and <i>lei</i>.</p>
    <h3>Words to use</h3><ul><li>il saluto · masculine · i saluti · greeting ${audioBtn('il saluto, i saluti')}</li>
    <li>la collega · feminine · le colleghe · colleague ${audioBtn('la collega, le colleghe')}</li>
    <li>il negozio · masculine · i negozi · shop ${audioBtn('il negozio, i negozi')}</li></ul>
    <h3>Build a question</h3><p><i>Come</i> + <i>stai</i> (friend) or <i>sta</i> (formal). In a reply, put the verb before the description, as in <i>Sto bene</i>.</p>
    <p><b>Stare</b> · sto, stai, sta, stiamo, state, stanno ${audioBtn('sto, stai, sta, stiamo, state, stanno')}</p>
    <h3>At the reception desk</h3>
    <p lang="it">Sara: Buongiorno, mi chiamo Sara Conti. La signora Bassi è qui?<br>Receptionist: Buongiorno, signora Conti. La collega arriva alle nove.<br>Sara: Grazie, aspetto qui.<br>Receptionist: Va bene. Si accomodi.</p>
    <p>Sara introduces herself and asks for Ms Bassi. The receptionist tells her when Ms Bassi will arrive and invites her to sit down.</p>
    <h3>Meeting a friend</h3>
    <p lang="it">Sara: Ciao, Nina! Come stai?<br>Nina: Abbastanza bene, grazie. E tu?<br>Sara: Bene! Ci vediamo domani?<br>Nina: Sì, a domani!</p>
    <h3>Read, listen, speak and write</h3>
    <p>Read the reception dialogue. Where will Sara wait? Then listen for when the colleague arrives. Choose a slower speed in the menu if needed.</p>
    ${audioBtn('Buongiorno, mi chiamo Sara Conti. La signora Bassi è qui? Buongiorno, signora Conti. La collega arriva alle nove. Grazie, aspetto qui. Va bene. Si accomodi.')}
    <details><summary>Check the reading answer</summary><p>Sara will wait there at reception. <i>Aspetto qui</i> means I’ll wait here.</p></details>
    <p>Say one greeting to a friend and one to a receptionist. Compare your register with the two dialogues above.</p>
    <label for="greetingsWriting">Write a three-line formal exchange with your name and a polite farewell.</label>
    <textarea id="greetingsWriting" rows="3"></textarea>
    <details><summary>Compare with a model</summary><p lang="it">Buongiorno, mi chiamo Elisa.<br>Buongiorno, signora. Piacere!<br>Piacere mio. Arrivederci!</p><p>Check that you used a polite opening, introduced yourself and closed the exchange. Ask a tutor to review your writing.</p></details>
    <h3>Common mistake</h3><p>Use <i>Come sta, signora?</i> in a formal encounter. <i>Come stai, signora?</i> mixes an informal verb with a formal address.</p>
    </section>
    <section class="card"><h2>Greetings assessment</h2>
    ${greetingQuestions.map(([prompt, choices], index) => `<fieldset class="greeting-question"><legend>${index + 1}. ${esc(prompt)}</legend>
      ${choices.map((choice, option) => `<label><input type="radio" name="greeting-${index}" value="${option}"> ${esc(choice)}</label>`).join('')}
      <p class="muted" id="greetingFeedback${index}"></p></fieldset>`).join('')}
    <button class="primary" id="checkGreetings">Check answers</button><p id="greetingsScore" role="status"></p></section>`;
};

document.addEventListener('click', event => {
  if (event.target.id !== 'checkGreetings') return;
  const answers = greetingQuestions.map((_, index) =>
    document.querySelector(`input[name="greeting-${index}"]:checked`));
  if (answers.some(answer => !answer)) {
    $('greetingsScore').textContent = 'Answer all 10 questions before checking.';
    return;
  }
  let correct = 0;
  greetingQuestions.forEach(([, , key, explanation], index) => {
    const matches = Number(answers[index].value) === key;
    correct += Number(matches);
    $(`greetingFeedback${index}`).textContent = `${matches ? 'Correct.' : 'Review.'} ${explanation}`;
  });
  $('greetingsScore').textContent = `${correct} of 10 correct`;
});

const reviewDay = 86400000;
function reviewKey(card) {
  return JSON.stringify([fc.deck, card.it, card.en]);
}

function reviewRecords() {
  if (!state.reviews || typeof state.reviews !== 'object' || Array.isArray(state.reviews)) state.reviews = {};
  return state.reviews;
}

function recordReview(recalled) {
  const card = fc.queue[fc.i % fc.queue.length];
  if (!card) return;
  const records = reviewRecords();
  const key = reviewKey(card);
  const old = records[key];
  const interval = recalled ? Math.min(60, Math.max(1, (Number(old?.interval) || 0) * 2)) : 0;
  records[key] = {interval, due: Date.now() + (interval ? interval * reviewDay : 600000)};
  save();
}

const markRecalled = cardGood;
cardGood = function () {
  recordReview(true);
  markRecalled();
};

cardAgain = function () {
  recordReview(false);
  fc.again++;
  fc.i++;
  fc.flipped = false;
  render();
};

const flashcardDeck = buildDeck;
buildDeck = function (kind) {
  const cards = flashcardDeck(kind);
  const byKey = new Map(cards.map(card => [reviewKey(card), card]));
  const now = Date.now();
  const records = reviewRecords();
  return [...byKey].filter(([key]) => !records[key] || records[key].due <= now).map(([, card]) => card);
};

const cardsView = VIEWS.cards;
VIEWS.cards = () => {
  if ((!fc.active || !fc.queue.length || fc.i >= fc.queue.length) && !buildDeck(fc.deck).length) {
    fc.active = false;
    return `<section class="card"><h1>Flashcards</h1><p>This deck is up to date. Missed cards are due again in ten minutes.</p>
      <label for="reviewDeck">Choose a deck</label><select id="reviewDeck">${[
        ['lesson', 'Lesson vocabulary'], ['visual', 'Visual dictionary'], ['verbs', 'Verbs'],
        ['native', 'Native phrases'], ['articoli', 'Articulated prepositions'], ['hr', 'HR answers']
      ].map(([id, name]) => `<option value="${id}" ${fc.deck === id ? 'selected' : ''}>${name}</option>`).join('')}</select>
      <button onclick="render()">Check for due cards</button></section>`;
  }
  if (fc.i >= fc.queue.length) fc.active = false;
  return cardsView().replace('&quot;Again&quot; puts the card back.', '“Again” makes the card due in ten minutes.')
    .replace('"Again" puts the card back. "Got it" gives 2 XP.', 'Reveal the answer before rating. “Again” makes the card due in ten minutes.');
};

document.addEventListener('change', event => {
  if (event.target.id !== 'reviewDeck') return;
  fc.deck = event.target.value;
  fc.active = false;
  render();
});

const academyHome = VIEWS.home6;
VIEWS.home6 = () => {
  const completed = LESSONS.filter(lesson => state.done.includes(lesson.id)).length;
  const reviews = Object.entries(reviewRecords());
  const due = reviews.filter(([, entry]) => entry && entry.due <= Date.now()).length;
  const accuracy = state.attempts ? `${Math.round(100 * state.correct / state.attempts)}%` : '—';
  return academyHome() + `<section class="card"><h2>Your activity</h2><div class="grid">
    <button class="kpi" onclick="go('course5')"><span class="n">${completed}</span><span class="l">Completed · ${LESSONS.length - completed} available lessons remaining</span></button>
    <button class="kpi" onclick="go('cards')"><span class="n">${due}</span><span class="l">Previously reviewed cards due</span></button>
    <button class="kpi" onclick="go('dashboard')"><span class="n">${accuracy}</span><span class="l">Practice quiz accuracy</span></button>
    <button class="kpi" onclick="go('exams4')"><span class="n">${Array.isArray(state.practiceHistory) ? state.practiceHistory.length : 0}</span><span class="l">Recorded practice sessions</span></button>
    </div></section>`;
};

const drivingVocabulary = VIEWS.drive6;
VIEWS.drive6 = () => drivingVocabulary() + `<section class="card"><h2>Prova di teoria · Theory test</h2>
  <p lang="it">La prova prevede 30 affermazioni con risposta vero o falso. Il tempo è di 20 minuti e sono ammessi al massimo tre errori.</p>
  <p>The theory test gives you 20 minutes to answer 30 true-or-false statements. You can make up to three errors.</p>
  <p><a href="https://www.gazzettaufficiale.it/eli/id/2021/12/09/21A07153/sg" target="_blank" rel="noopener">Decreto del 27 ottobre 2021</a></p></section>`;
