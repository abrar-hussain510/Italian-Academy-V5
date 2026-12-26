'use strict';

const studioGlyphs = {
  home: '<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-7h6v7"/>',
  learn: '<path d="M12 7c-3-3-6-3-10-2v14c4-1 7-1 10 2 3-3 6-3 10-2V5c-4-1-7-1-10 2zM12 7v14"/>',
  talk: '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.5-4A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8 11h8m-8 4h5"/>',
  exam: '<path d="M8 21h8m-4-4v4M7 3h10v9a5 5 0 0 1-10 0zm0 2H3v3a4 4 0 0 0 4 4m10-7h4v3a4 4 0 0 1-4 4"/>',
  person: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  headphones: '<path d="M3 14v-2a9 9 0 0 1 18 0v2m-18 0v4a2 2 0 0 0 2 2h3v-8H5a2 2 0 0 0-2 2Zm18 0v4a2 2 0 0 1-2 2h-3v-8h3a2 2 0 0 1 2 2Z"/>',
  cards: '<rect x="6" y="3" width="14" height="16" rx="2"/><path d="M3 7v12a3 3 0 0 0 3 3h11M10 8h6m-6 4h6"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  flame: '<path d="M12 22c-4.4 0-7-3-7-6.5 0-3 1.6-5.8 4-7.5 0 2.5 1 3.5 2 4 2-3 2-6 1-10 4 2.5 7 7 7 13.5A7 7 0 0 1 12 22Z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 5h4m2 0h4"/>',
  pen: '<path d="m4 20 4-1 12-12-3-3L5 16Zm10-13 3 3"/>'
};
function studioIcon(name) {
  return `<svg class="studio-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${studioGlyphs[name]}</svg>`;
}

const studioTabs = [
  ['home6', 'home', 'Home', ['home6']],
  ['course5', 'learn', 'Learn', ['course5', 'levels', 'lessons', 'grammar', 'grammar4', 'words4', 'families', 'visual', 'everyday6', 'verbs4', 'verbs', 'tenses', 'tensequiz', 'cheat', 'endquiz', 'prepositions', 'prepquiz', 'helpers', 'helpquiz', 'pronouns', 'pronquiz', 'drills', 'modals', 'articoli', 'patterns', 'coach']],
  ['talk4', 'talk', 'Talk', ['talk4', 'family7', 'daily4', 'nativescene', 'nativeqa', 'nativewords', 'gymwords', 'gymquiz', 'farmwords', 'farmquiz', 'toolwords', 'toolquiz', 'homewords', 'homequiz', 'marketwords', 'marketquiz', 'doctorwords', 'doctorquiz', 'fastwords', 'fastrun', 'professional4', 'news4', 'politics4', 'hr', 'chat', 'voice5', 'listen4', 'writing4', 'native', 'translation']],
  ['exams4', 'exam', 'Exams', ['exams4', 'exam6', 'quiz', 'placement', 'drive6']],
  ['profile4', 'person', 'Profile', ['profile4', 'dashboard', 'cards', 'fav', 'plan4']]
];
function studioNavItems() {
  return studioTabs.map(([route, icon, name]) =>
    `<button data-studio-tab="${route}" onclick="go('${route}')">${studioIcon(icon)}<span>${name}</span></button>`).join('');
}
$('studioNav').innerHTML = studioNavItems() + `<button data-studio-tab="explore" onclick="go('explore')">${studioIcon('grid')}<span>Explore academies</span></button>`;
bottomBar6.innerHTML = studioNavItems();

const studioRender = render;
render = function () {
  studioRender();
  document.body.dataset.view = current;
  const outerRoute = studioTabs.find(([, , , routes]) => routes.includes(current))?.[0] || current;
  document.querySelectorAll('[data-studio-tab]').forEach(button => {
    if (button.dataset.studioTab === outerRoute) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
};

function studioAcademyCards() {
  return academies4.map(([route, emoji, name, description], index) =>
    `<button class="studio-academy" onclick="go('${route}')">
      <span class="studio-academy-icon studio-tint-${index % 4}" aria-hidden="true">${emoji}</span>
      <span><b>${esc(name)}</b><small>${esc(description)}</small></span>${studioIcon('arrow')}
    </button>`).join('');
}
PAGES.push({id:'explore', label:'Explore academies', icon:'📚'});
VIEWS.explore = () => `<div class="studio-page-intro"><h1>Explore academies</h1>
  <p>Find a course, practise a skill or prepare for an exam.</p></div>
  <div class="studio-academies">${studioAcademyCards()}</div>`;

const studioShortcuts = [
  ['daily4', 'talk', 'Native Italian', 'Real conversations by level', 'speaking'],
  ['words4', 'cards', 'Vocabulary', 'Build your working vocabulary', 'words'],
  ['listen4', 'headphones', 'Listening', 'Train your ear for Italian', 'listening'],
  ['writing4', 'pen', 'Reading & writing', 'Work with Italian texts', 'writing']
];

VIEWS.home6 = () => {
  const available = LESSONS.filter(lesson => lesson.level === state.level);
  const completed = available.filter(lesson => state.done.includes(lesson.id)).length;
  const lesson = available.find(item => !state.done.includes(item.id));
  const streakToday = new Date();
  const yesterday = new Date(Date.now() - 86400000);
  const streak = [streakToday, yesterday].some(date => date.toISOString().slice(0, 10) === state.lastDay) ? state.streak : 0;
  const due = Object.values(reviewRecords()).filter(entry => entry && entry.due <= Date.now()).length;
  const totalDone = LESSONS.filter(item => state.done.includes(item.id)).length;
  const levelProgress = available.length ? Math.round(completed / available.length * 100) : 0;
  return `<div class="studio-page-intro studio-welcome"><div><h1>Ciao, Abrar.</h1>
    <p>What would you like to practise today?</p></div>
    <button class="studio-plain studio-explore-top" onclick="go('explore')">${studioIcon('grid')} Explore academies</button></div>
    <div class="studio-dashboard">
      <div class="studio-primary">
        <section class="studio-hero" aria-labelledby="studioHeroTitle">
          <div class="studio-hero-copy"><span class="studio-hero-tag"><i></i> ${esc(state.level)} · ${esc(levelName(state.level))}</span>
          <h2 id="studioHeroTitle">Your Italian<br>course</h2>
          <p>${lesson ? `Next lesson · ${esc(lesson.title)}` : 'Review your current level'}.</p>
          <button onclick="${lesson ? `openChallengeLesson(${lesson.id})` : "go('course5')"}">${lesson ? 'Continue learning' : 'Review course'} ${studioIcon('arrow')}</button></div>
        </section>
        <section class="studio-practice" aria-labelledby="studioPracticeTitle">
          <div class="studio-section-title"><h2 id="studioPracticeTitle">Choose a practice</h2><button class="studio-link" onclick="go('explore')">View all ${studioIcon('arrow')}</button></div>
          <div class="studio-shortcuts">${studioShortcuts.map(([route, icon, name, description, color]) => `<button class="studio-shortcut ${color}" onclick="go('${route}')">
            <span class="studio-shortcut-icon">${studioIcon(icon)}</span><b>${name}</b><small>${description}</small><span class="studio-card-arrow">${studioIcon('arrow')}</span></button>`).join('')}</div>
        </section>
      </div>
      <aside class="studio-activity" aria-label="Your learning activity">
        <section class="studio-panel studio-progress"><div class="studio-section-title"><h2>My progress</h2><span class="studio-level">${esc(state.level)}</span></div>
          <p><b>${completed} / ${available.length}</b> lessons at this level</p>
          <div class="studio-meter" role="progressbar" aria-label="Current level completion" aria-valuenow="${levelProgress}"><i style="width:${levelProgress}%"></i></div>
          <button class="studio-stat" onclick="go('dashboard')"><span class="studio-stat-icon studio-tint-1">${studioIcon('flame')}</span><span><b>${streak} day streak</b><small>${totalDone} lessons completed overall</small></span>${studioIcon('arrow')}</button>
          <button class="studio-stat" onclick="go('cards')"><span class="studio-stat-icon studio-tint-0">${studioIcon('cards')}</span><span><b>${due} cards due</b><small>Spaced review</small></span>${studioIcon('arrow')}</button>
        </section>
        <section class="studio-panel studio-challenge">
          <span class="studio-stat-icon studio-tint-2">${studioIcon('calendar')}</span>
          <h2>30-day B2 challenge</h2><p>Plan your daily lessons and skills practice.</p>
          <button class="studio-plain" onclick="go('plan4')">View study plan ${studioIcon('arrow')}</button>
        </section>
      </aside>
    </div>`;
};

tiles4 = function (rows) {
  return `<div class="studio-academies">${rows.map(([route, emoji, name, description], index) =>
    `<button class="studio-academy" onclick="go('${route}')"><span class="studio-academy-icon studio-tint-${index % 4}" aria-hidden="true">${emoji}</span>
      <span><b>${esc(name)}</b><small>${esc(description)}</small></span>${studioIcon('arrow')}</button>`).join('')}</div>`;
};

const studioLessonDetail = VIEWS.course5;
VIEWS.course5 = () => {
  if (courseId !== null && LESSONS[courseId]?.level === state.level) return studioLessonDetail();
  const level = LEVELS.includes(state.level) ? state.level : 'A1';
  const lessons = LESSONS.filter(lesson => lesson.level === level);
  const completed = lessons.filter(lesson => state.done.includes(lesson.id)).length;
  const next = lessons.find(lesson => !state.done.includes(lesson.id));
  return `<header class="studio-page-intro"><h1>Learn Italian</h1><p>Choose your level and work through lessons at your own pace.</p></header>
    <div class="studio-course-grid">
      <section class="studio-panel studio-course-list" aria-labelledby="studioCourseName">
        <h2 id="studioCourseName">${esc(levelName(level))} lessons</h2>
        <div class="studio-levels" aria-label="Course level">${LEVELS.map(item =>
          `<button ${item === level ? 'aria-current="true"' : ''} onclick="level4('${item}')">${item}</button>`).join('')}</div>
        <ol>${lessons.map((lesson, index) => {
          const done = state.done.includes(lesson.id);
          return `<li><button class="node6 studio-lesson-row" onclick="courseOpen5(${lesson.id})">
            <span class="studio-lesson-index" aria-hidden="true">${done ? '✓' : index + 1}</span>
            <span><b>${esc(lesson.title)}</b>${done ? '<small>Completed</small>' : next === lesson ? '<small>Up next</small>' : ''}</span>${studioIcon('arrow')}</button></li>`;
        }).join('')}</ol>
      </section>
      <section class="studio-panel studio-course-summary">
        <h2>Level ${esc(level)}</h2><p>${esc(levelDesc(level))}</p><p><b>${completed} / ${lessons.length}</b> lessons complete</p>
        <div class="studio-meter" role="progressbar" aria-label="Level completion" aria-valuenow="${lessons.length ? Math.round(completed / lessons.length * 100) : 0}"><i style="width:${lessons.length ? completed / lessons.length * 100 : 0}%"></i></div>
        <div class="row"><button onclick="go('grammar4')">Grammar</button><button onclick="go('quiz')">Practice quiz</button></div>
      </section>
    </div>`;
};

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !$('globalResults').hidden) {
    $('globalResults').hidden = true;
    $('globalQuery').focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.studio-search')) $('globalResults').hidden = true;
});

const studioPhoneMenu = window.matchMedia('(max-width: 999px)');
const studioMenuButton = document.querySelector('.topbar .burger');
studioMenuButton.setAttribute('aria-controls', 'sidebar');

function updateStudioMenu() {
  const sidebar = $('sidebar');
  const open = document.body.classList.contains('nav-open');
  sidebar.inert = studioPhoneMenu.matches && !open;
  studioMenuButton.setAttribute('aria-expanded', String(open));
}
const studioMenuObserver = new MutationObserver(updateStudioMenu);
studioMenuObserver.observe(document.body, {attributes: true, attributeFilter: ['class']});
if (studioPhoneMenu.addEventListener) studioPhoneMenu.addEventListener('change', updateStudioMenu);
else studioPhoneMenu.addListener(updateStudioMenu);
updateStudioMenu();
