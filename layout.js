'use strict';

/* The new layout: Home with one big Continue button, a Talk tab, a short Practise page, and Profile as an icon at the top.
   Every page of the old layout stays reachable. Profile has a switch that brings the old layout back (state.layout = 'old'). Loaded last. */
(function () {
  const isNew = () => state.layout !== 'old', classic = {home6: VIEWS.home6, practise7: VIEWS.practise7}, oldTabs = studioTabs.map(tab => [...tab]), oldLibrary = $('studioNav').innerHTML;
  const NAMES = {nina: 'Nina', beppe: 'Beppe', karim: 'Karim', pina: 'Pina', marco: 'Marco', giulia: 'Giulia', pepe: 'Pepe', sofia: 'Sofia', rossi: 'Signor Rossi', rita: 'Rita', micio: 'Micio'}, who = talk => talk.id.split('-')[1];
  studioGlyphs.chat8 = '<path d="M4 4h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-8l-5 4v-4H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"/><path d="M8 8.500h8M8 12h5"/>';

  /* ---------- What is done today ---------- */
  function today() { const day = jDay(); if (state.today8?.day !== day) state.today8 = {day, lessons: state.done.length, talk: 0}; return state.today8; }
  today();
  const oldDone = familyLink.talkDone; familyLink.talkDone = (id, score) => { today().talk = 1; oldDone(id, score); };
  const steps = () => { const t = today(), daily = jDaily(); return [state.done.length > t.lessons, !!t.talk, Object.keys(jGroups).every(group => daily.done[group])]; };
  /* The next long talk: daily life first, at the learner's level, then higher. */
  function nextTalk() {
    const done = state.familyTalks || {}, all = (window.FAMILY_FIND || []).filter(talk => !talk.id.includes('-job')), from = LEVELS.indexOf(jLevel()), day = talk => /-\d$/.test(talk.id) ? 0 : 1;
    for (let n = 0; n < LEVELS.length; n++) { const hit = all.filter(talk => talk.level === LEVELS[(from + n) % LEVELS.length]).sort((a, b) => day(a) - day(b)).find(talk => done[talk.id] === undefined); if (hit) return hit; }
    return all[new Date().getDate() % all.length];
  }

  /* ---------- Pieces ---------- */
  const box = ([route, name, text, icon, color, call]) => `<button class="l-box l-${color}" onclick="${call || `go('${route}')`}"><b>${esc(name)}</b><span>${esc(text)}</span><img src="./tino/icons/${icon}.webp" alt="" width="64" height="64" loading="lazy"></button>`;
  const boxes = rows => `<div class="l-boxes">${rows.map(box).join('')}</div>`;
  const hero = (small, title, clips, button, call) => `<section class="l-hero"><p>${esc(small)}</p><h2 class="${title.length > 30 ? 'is-long' : ''}">${esc(title)}</h2><div class="l-tino" data-tino="${clips}"><span class="t-shade"></span></div><button class="l-go" onclick="${call}">${esc(button)}</button></section>`;
  const tick = '<svg role="img" aria-label="Done" width="20" height="16" viewBox="0 0 18 14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m2 7 5 5 9-10"/></svg>';

  /* ---------- Home ---------- */
  function home() {
    const level = jLevel(), list = jLessons(level), next = jNext(level), done = list.filter(lesson => state.done.includes(lesson.id)).length, percent = list.length ? Math.round(done / list.length * 100) : 0;
    const step = next && state.lessonRuns?.[next.id]?.step, talk = nextTalk(), did = steps(), count = did.filter(Boolean).length, at = did.indexOf(false), hour = new Date().getHours();
    const due = Object.values(reviewRecords()).filter(entry => entry && entry.due <= Date.now()).length;
    const open = next ? `openChallengeLesson(${next.id})` : "go('course5')", calls = [open, `familyOpen('${talk.id}')`, 'jStart()'];
    return `<div class="l-page l-home">${hero(next ? `${jCities[level]}, lesson ${list.indexOf(next) + 1}` : `${jCities[level]}, level ${level}`, next ? next.title : `${level} finished!`, count === 3 ? 'flip eat idle' : hour > 22 || hour < 6 ? 'sleep' : 'wave idle', next ? step || done ? 'Continue' : 'Start' : 'Choose your next stop', open)}
      <section class="l-card" aria-labelledby="lToday"><div class="j-row"><h2 id="lToday">${count === 3 ? 'All done today! 🥕' : 'Today'}</h2><b>${count} of 3</b></div>
        <div class="l-steps">${['Lesson', 'Talk', '10 minutes'].map((name, i) => `<button onclick="${calls[i]}" class="${did[i] ? 'is-done' : i === at ? 'is-next' : ''}"><i>${did[i] ? tick : i + 1}</i>${name}</button>`).join('')}</div></section>
      <button class="l-card l-talk" onclick="familyOpen('${talk.id}')"><img src="./family/face-${who(talk)}.jpg" alt="" width="66" height="66"><span><b lang="it">${esc(talk.it)}</b><small>Talk of the day · ${NAMES[who(talk)]}</small></span><em>Talk</em></button>
      <section class="l-card"><div class="j-row"><h2>${level} progress</h2><b>${done} of ${list.length}</b></div><div class="j-line" role="progressbar" aria-label="${level} lessons finished" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><i style="width:${percent}%"></i></div>
        <dl class="l-stats"><div><dt>XP</dt><dd>${state.xp || 0}</dd></div><div><dt>Cards due</dt><dd>${due}</dd></div><div><dt>Quiz accuracy</dt><dd>${state.attempts ? Math.round(100 * state.correct / state.attempts) + '%' : 'None yet'}</dd></div></dl>
        <div class="j-links"><button onclick="go('plan4')">30-day B2 plan</button><button onclick="go('explore')">All academies</button></div></section></div>`;
  }

  /* ---------- Talk ---------- */
  VIEWS.talk8 = () => { const talk = nextTalk(), done = Object.keys(state.familyTalks || {}).filter(id => !id.includes('-job')).length, total = (window.FAMILY_FIND || []).filter(item => !item.id.includes('-job')).length;
    return `<div class="l-page"><section class="l-family"><button class="l-photo" onclick="go('family7')" aria-label="Open My Italian family"><img src="./family/face-family.jpg" alt="" width="900" height="860"></button><div><h2>My Italian family</h2><p>${done ? `${done} of ${total} long talks done` : `${total} long talks, A1 to C2`}</p><button class="l-go" onclick="familyOpen('${talk.id}')">${done ? 'Continue' : 'Start'} with ${NAMES[who(talk)]}</button><button class="l-more" onclick="go('family7')">All talks and people</button></div></section>
      ${boxes([['', 'Actions', `${(window.FAMILY_ACTS || []).length} verbs in video`, 'actions', 'red', "familyOpen('acts')"], ['daily4', 'Conversations', 'Train, bar, doctor', 'talks', 'blue'], ['nativeqa', 'Quick answers', 'They ask, you answer', 'quick', 'orange'], ['speak8', 'Speaking', 'Say it, get corrected', 'coach', 'green'], ['listen4', 'Listening', 'Train your ear', 'listen', 'purple'], ['phrases8', 'Phrases', 'Boh, dai, magari', 'phrases', 'navy']])}</div>`; };
  const group = (title, text, rows) => `<div class="l-page"><header class="l-head"><h1>${title}</h1><p>${text}</p></header>${boxes(rows)}</div>`;
  VIEWS.speak8 = () => group('Speaking', 'Use your voice. The app listens and helps.', [['coach', 'Sentence coach', 'Say it, get it corrected', 'coach', 'green'], ['chat', 'Chat partner', 'Practise a scene', 'talks', 'blue'], ['voice5', 'Voice lab', 'Record and compare', 'listen', 'purple']]);
  VIEWS.phrases8 = () => group('Phrases', 'Ready words for real life.', [['nativewords', 'Short words', 'boh, dai, magari, cioè', 'phrases', 'navy'], ['native', 'Phrase list', 'By situation', 'talks', 'blue'], ['patterns', 'Useful phrases', 'Ready-made patterns', 'sentences', 'orange']]);

  /* ---------- Practise ---------- */
  function practise() {
    const saved = Object.keys(jMistakes()).length, due = jDueMistakes().length, daily = jDaily(), left = Object.keys(jGroups).filter(item => !daily.done[item]).length;
    return `<div class="l-page">${hero(left ? 'Every day' : 'Done for today', '10 minutes with Tino', left ? 'cheer idle' : 'eat idle', !left ? 'Go again' : left < 4 ? 'Continue' : 'Start', 'jStart()')}
      ${boxes([['mistakes7', 'My mistakes', due ? `${due} ready to practise` : saved ? `${saved} saved for later` : 'None saved yet', 'mistakes', 'red'], ['words8', 'Words', 'Home, farm, gym, doctor', 'words', 'green'], ['sentences8', 'Sentences', 'Word order, writing', 'sentences', 'blue'], ['quiz', 'Quiz', `Mixed ${jLevel()} questions`, 'quiz', 'purple'], ['work8', 'Work', 'Stock, office, interviews', 'work', 'navy'], ['exams8', 'Exams', 'A1 to C2, Patente B', 'exams', 'orange']])}</div>`;
  }
  VIEWS.words8 = () => { const cards = Object.values(reviewRecords()).filter(entry => entry && entry.due <= Date.now()).length;
    return group('Words', 'New words every day, then come back to them.', [['fastwords', 'Today’s words', 'New words, step by step', 'star', 'red'], ['cards', 'Flashcards', cards ? `${cards} due now` : 'All decks', 'cards', 'purple'], ['farmwords', 'Farm', 'Tomatoes, tools, safety', 'farm', 'green'], ['homewords', 'Home', 'Rooms, kitchen, cleaning', 'home', 'blue'], ['marketwords', 'Supermarket', 'Food, prices, the till', 'market', 'orange'], ['doctorwords', 'Doctor', 'Pain, medicines, papers', 'doctor', 'navy'], ['toolwords', 'Tools', 'Hammer, drill, screws', 'tools', 'purple'], ['gymwords', 'Gym', 'Body, exercises, machines', 'gym', 'blue'], ['everyday6', 'Everyday words', 'With example sentences', 'words', 'green'], ['families', 'Word families', 'Connected vocabulary', 'sentences', 'orange'], ['visual', 'Visual dictionary', 'Learn with pictures', 'book', 'red'], ['fav', 'Favourites', `${state.fav.length} saved verbs`, 'star', 'navy']]); };
  VIEWS.sentences8 = () => group('Sentences', 'Build, translate, read and write.', [['', 'Word order', 'Build 10 sentences', 'sentences', 'blue', "jStart(['order'])"], ['translation', 'Translation', 'English to Italian', 'talks', 'green'], ['patterns', 'Useful phrases', 'Ready-made patterns', 'phrases', 'orange'], ['writing4', 'Reading and writing', 'Work with Italian texts', 'pen', 'purple']]);
  VIEWS.work8 = () => group('Work', 'Italian for your job.', [['professional4', 'Work Italian', 'Stock, retail, office', 'work', 'navy'], ['hr', 'Job interviews', 'Questions and answers', 'talks', 'green']]);
  VIEWS.exams8 = () => group('Exams', 'Check your level.', [['exams4', 'Exam centre', 'A1 to C2', 'exams', 'orange'], ['drive6', 'Patente B', 'Driving vocabulary', 'car', 'red']]);
  for (const [id, label] of [['talk8', 'Talk'], ['speak8', 'Speaking'], ['phrases8', 'Phrases'], ['words8', 'Words'], ['sentences8', 'Sentences'], ['work8', 'Work'], ['exams8', 'Exams']]) PAGES.push({id, label, icon: ''});
  jRoots.talk8 = 'Talk';

  VIEWS.home6 = () => isNew() ? home() : classic.home6();
  VIEWS.practise7 = () => isNew() ? practise() : classic.practise7();

  /* ---------- Tabs and the profile icon ---------- */
  const TALK = ['talk8', 'speak8', 'phrases8', 'family7', 'talk4', 'daily4', 'nativescene', 'nativeqa', 'nativewords', 'native', 'coach', 'chat', 'voice5', 'listen4'];
  document.querySelector('.topbar').insertAdjacentHTML('beforeend', `<button id="lProfile" class="j-round" onclick="go('profile4')" aria-label="Profile">${studioIcon('person')}</button>`);
  function tabs() {
    const practice = oldTabs.find(tab => tab[0] === 'practise7'), was = Object.fromEntries(oldTabs.map(tab => [tab[0], tab]));
    studioTabs.splice(0, studioTabs.length, ...(isNew() ? [was.home6, was.course5, ['talk8', 'chat8', 'Talk', TALK], ['practise7', 'bolt', 'Practise', [...practice[3].filter(id => !TALK.includes(id)), 'words8', 'mywords', 'mywordsrun', 'famquiz', 'famrun', 'past8', 'paststep', 'sentences8', 'work8', 'jobs8', 'muchmany', 'jobanswer', 'jobrun', 'exams8']], was.grammar7] : oldTabs));
    bottomBar6.innerHTML = studioNavItems();
    $('studioNav').innerHTML = isNew() ? studioNavItems() + `<button data-studio-tab="profile4" onclick="go('profile4')">${studioIcon('person')}<span>Profile</span></button><button data-studio-tab="explore" onclick="go('explore')">${studioIcon('grid')}<span>Explore academies</span></button>` : oldLibrary;
    document.body.classList.toggle('l-new', isNew());
  }
  const drawn = render; render = function () { drawn.apply(this, arguments); $('lProfile').hidden = !isNew() || current !== 'home6'; if (isNew() && ['profile4', 'dashboard', 'plan4'].includes(current)) document.querySelector('#studioNav [data-studio-tab="profile4"]')?.setAttribute('aria-current', 'page'); };

  window.layoutSet = value => { state.layout = value; save(); tabs(); render(); window.scrollTo(0, 0); };
  const oldProfile = VIEWS.profile4;
  VIEWS.profile4 = () => { const html = oldProfile(), at = html.indexOf('</section>') + 10; return html.slice(0, at) + `<section class="card l-switch"><h2>Layout</h2><div role="group" aria-label="Layout"><button aria-pressed="${isNew()}" onclick="layoutSet('new')">New layout</button><button aria-pressed="${!isNew()}" onclick="layoutSet('old')">Old layout</button></div></section>` + html.slice(at); };
  /* Tap Tino on Home or Practise: he answers. */
  const SAY = ['Mmm! Che buona!', 'Evviva!', 'Ciao ciao!'];
  document.addEventListener('tino', e => { const hero = e.target.closest('.l-hero'); if (!hero) return; hero.querySelector('.l-say')?.remove(); const b = document.createElement('span'); b.className = 'l-say'; b.lang = 'it'; b.dataset.plain = ''; b.textContent = SAY[e.detail]; hero.append(b); setTimeout(() => b.remove(), 2400); });
  window.layoutData = {nextTalk, steps, today};
  tabs(); render();
})();
