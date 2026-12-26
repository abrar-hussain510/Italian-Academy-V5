'use strict';

/* Language choice, and the Urdu layer over the finished pages. In English only the choice itself is added. Loaded last. */
(function () {
  const both = extra => `<div class="lang-two ${extra}"><button onclick="setLang('en')" aria-pressed="${state.lang ? LANG === 'en' : false}" class="${state.lang && LANG === 'en' ? 'active' : ''}"><b lang="en" dir="ltr">English</b><small lang="en" dir="ltr">Learn Italian in English</small></button><button onclick="setLang('ur')" aria-pressed="${LANG === 'ur'}" class="${LANG === 'ur' ? 'active' : ''}"><b class="u" lang="ur" dir="rtl">اردو</b><small class="u" lang="ur" dir="rtl">اردو میں اٹالین سیکھیں</small></button></div>`;
  const oldProfile = VIEWS.profile4;
  VIEWS.profile4 = () => `<section class="card lang-card" data-keep><h2><span lang="en" dir="ltr">Language</span> · <span class="u" lang="ur">زبان</span></h2>${both('')}</section>` + oldProfile();
  /* First opening: language, then for new learners why they learn and how much a day, then the first words. */
  const TEXT = {
    en: {why: 'Why are you learning Italian?', whyNote: 'You can choose more than one.', goal: 'What is your daily goal?', goalNote: 'You can change it later.', next: 'Continue', start: 'Start my first words', perDay: 'new words a day', paces: ['Easy', 'Normal', 'Fast'], minutes: ['about 5 minutes', 'about 10 minutes', 'about 15 minutes'], topics: {farm: 'Farm work', tools: 'Tools and repairs', home: 'Life at home', market: 'Shopping and food', doctor: 'Doctor', gym: 'Gym'}},
    ur: {why: 'آپ اٹالین کیوں سیکھ رہے ہیں؟', whyNote: 'آپ ایک سے زیادہ چن سکتے ہیں۔', goal: 'روز کتنا سیکھنا ہے؟', goalNote: 'یہ بعد میں بدل سکتے ہیں۔', next: 'آگے', start: 'پہلے الفاظ شروع کریں', perDay: 'نئے الفاظ روز', paces: ['آسان', 'نارمل', 'تیز'], minutes: ['تقریباً 5 منٹ', 'تقریباً 10 منٹ', 'تقریباً 15 منٹ'], topics: {farm: 'کھیت کا کام', tools: 'اوزار اور مرمت', home: 'گھر کی زندگی', market: 'خریداری اور کھانا', doctor: 'ڈاکٹر', gym: 'جم'}}
  };
  const places = {farm: 'place/Farm work', tools: 'il martello', home: 'place/Home', market: 'place/Supermarket', doctor: 'place/Doctor', gym: 'place/Gym'};
  const box = inner => { $('langPick')?.remove(); document.body.insertAdjacentHTML('beforeend', `<div id="langPick" role="dialog" aria-modal="true" aria-label="Italian Academy" data-keep><div>${inner}</div></div>`); };
  const steps = n => `<div class="lp-dots" aria-hidden="true">${[1, 2, 3].map(k => `<i class="${k <= n ? 'is-on' : ''}"></i>`).join('')}</div>`;
  const choice = {topics: [], pace: 8};
  function askWhy() {
    const t = TEXT[LANG], u = LANG === 'ur' ? 'class="u" dir="rtl"' : '';
    box(`${steps(2)}<h1 ${u}>${t.why}</h1><p ${u}>${t.whyNote}</p><div class="lp-topics">${Object.entries(t.topics).map(([id, name]) => `<button aria-pressed="${choice.topics.includes(id)}" class="${choice.topics.includes(id) ? 'active' : ''}" onclick="langTopic('${id}')"><span class="pic-tile">${pic(places[id])}</span><b ${u}>${name}</b></button>`).join('')}</div><button class="primary lp-go" ${choice.topics.length ? '' : 'disabled'} onclick="langGoal()"><span ${u}>${t.next}</span></button>`);
  }
  window.langTopic = id => { choice.topics = choice.topics.includes(id) ? choice.topics.filter(item => item !== id) : [...choice.topics, id]; askWhy(); };
  window.langPace = pace => { choice.pace = pace; langGoal(); };
  window.langGoal = () => {
    const t = TEXT[LANG], u = LANG === 'ur' ? 'class="u" dir="rtl"' : '';
    box(`${steps(3)}<h1 ${u}>${t.goal}</h1><p ${u}>${t.goalNote}</p><div class="lp-goals">${[4, 8, 12].map((pace, k) => `<button aria-pressed="${choice.pace === pace}" class="${choice.pace === pace ? 'active' : ''}" onclick="langPace(${pace})"><b ${u}>${t.paces[k]}</b><span ${u}>${pace} ${t.perDay}</span><small ${u}>${t.minutes[k]}</small></button>`).join('')}</div><button class="primary lp-go" onclick="langDone()"><span ${u}>${t.start}</span></button>`);
  };
  window.langDone = () => { const fast = fastData.store(); fast.topics = choice.topics.length ? choice.topics : fast.topics; fast.pace = choice.pace; delete state.langSetup; save(); $('langPick').remove(); go('home6'); fwtStart(); };
  const isNew = !state.xp && !(state.done || []).length && !Object.keys(state.fast?.words || {}).length;
  window.setLang = lang => {
    if (!state.lang && isNew) state.langSetup = 1;
    state.lang = lang; save();
    if (lang !== LANG) { location.reload(); return; }
    $('langPick')?.remove(); if (state.langSetup) askWhy(); else render();
  };
  if (!state.lang) box(`${steps(1)}<h1 lang="en">I speak…</h1><h1 class="u" lang="ur" dir="rtl">میں بولتا ہوں…</h1>${both('is-big')}<p><span lang="en">You can change it later in Profile.</span><br><span class="u" lang="ur" dir="rtl">آپ اسے بعد میں پروفائل میں بدل سکتے ہیں۔</span></p>`);
  else if (state.langSetup) askWhy();
  if (LANG !== 'ur') return;

  const UI = window.UR_UI, HTML = window.UR_HTML, RULES = window.UR_RULES, arabic = /[\u0600-\u06ff]/, latin = /[A-Za-z]{2}/;
  const memo = new Map();
  function word(text) {
    if (UI[text]) return UI[text];
    for (const [rule, make] of RULES) { const hit = text.match(rule); if (hit) { const out = make(hit, piece => urText(piece)); if (out) return out; } }
    return '';
  }
  /* A whole text first, then sentence by sentence. Text that is not translated yet stays in English. */
  function urText(text) {
    const key = text.replace(/\s+/g, ' ').trim();
    if (!latin.test(key)) return key;
    if (memo.has(key)) return memo.get(key);
    let out = word(key);
    if (!out) for (const cut of [/(?<=[.!?])\s+/, / · /, /, /]) {
      const parts = key.split(cut);
      if (parts.length < 2) continue;
      const done = parts.map(part => latin.test(part) && !arabic.test(part) ? word(part) : part);
      if (done.every(Boolean)) { out = done.join(cut.source === ' · ' ? ' · ' : cut.source === ', ' ? '، ' : ' '); break; }
    }
    if (memo.size > 4000) memo.clear();
    memo.set(key, out || '');
    return out || '';
  }
  window.urText = urText; window.urMissing = new Set();
  const skip = node => { const near = node.closest('[lang], [data-keep], script, style, svg, textarea'); return near && (near.lang === 'it' || near.lang === 'ur' && near.dataset.done === undefined || near.matches('[data-keep], script, style, svg, textarea')); };
  /* Urdu lines run right to left, also when they begin with a number or an Italian word. A line led by an Italian word in its own tag stays left to right. */
  function mark(el) {
    if (el.classList.contains('u')) return;
    el.classList.add('u');
    if (el.hasAttribute('dir')) return;
    const first = [...el.childNodes].find(node => node.nodeType === 1 && !node.matches('svg, .pic-tile') || node.nodeType === 3 && node.nodeValue.trim());
    el.dir = first?.nodeType === 1 && (first.lang === 'it' || first.querySelector?.('[lang="it"]')) ? 'ltr' : 'rtl';
  }
  function paint(root) {
    if (root.nodeType === 3) root = root.parentElement;
    if (!root || root.nodeType !== 1 || !root.isConnected) return;
    if (root.closest('[data-keep]')) return;
    [root, ...root.querySelectorAll('p, li, h1, h2, h3, td, th, small, summary, span, button, label')].forEach(el => {
      if (!el.firstElementChild || el.childElementCount > 14) return;
      const html = el.innerHTML; if (html.length > 900) return;
      const out = HTML[html.replace(/\s+/g, ' ').trim()];
      if (out) el.innerHTML = out;
    });
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const text = node.nodeValue, el = node.parentElement;
      if (!el || !text.trim()) return;
      if (latin.test(text) && !skip(el)) {
        const out = text.trim() === 'Home' && el.closest('.nt-places, .nt-list, .fwt-topics, .j-tile, .hero4') ? 'گھر' : urText(text);
        if (out && out !== text.trim()) node.nodeValue = text.replace(/^(\s*)[\s\S]*?(\s*)$/, (all, a, b) => a + out + b);
        else if (!out && !arabic.test(text)) urMissing.add(text.replace(/\s+/g, ' ').trim());
      }
      if (arabic.test(node.nodeValue)) mark(el);
    });
    [root, ...root.querySelectorAll('[placeholder], [aria-label], [title]')].forEach(el => ['placeholder', 'aria-label', 'title'].forEach(name => {
      const text = el.getAttribute?.(name); if (!text || !latin.test(text) || el.closest('[data-keep]')) return;
      const out = urText(text); if (out) el.setAttribute(name, out); else urMissing.add('@' + text);
    }));
  }
  const watch = new MutationObserver(list => { new Set(list.flatMap(item => item.type === 'characterData' ? [item.target] : [...item.addedNodes].length ? [item.target] : [])).forEach(paint); watch.takeRecords(); });
  paint(document.body);
  watch.observe(document.body, {childList: true, characterData: true, subtree: true});
  document.title = 'Italian Academy اردو';
})();
