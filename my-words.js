'use strict';

/* My words: every word the learner meets, on one page. It reads the words of "Today's words" (state.fast), the flashcards and lesson cards
   (state.reviews), the favourite verbs (state.fav) and the words saved with a star (state.myWords). The first three keep their own records:
   practising here only gives them their next date. A word that is in two places gets one line, and both places are updated. */
(function () {
  const DAY = 864e5, KNOWN = 14, GAPS = [1, 3, 7, 14, 30, 60];
  const flat = text => String(text || '').normalize('NFC').toLowerCase().replace(/['‘ʼ`´]/g, '’').replace(/[.,!?;:«»"“”…()]/g, ' ').replace(/\s+/g, ' ').trim();
  const saved = () => { if (!state.myWords || typeof state.myWords !== 'object' || Array.isArray(state.myWords)) state.myWords = {}; return state.myWords; };
  const q = value => esc(JSON.stringify(value));

  /* ---------- A small dictionary, made from the lessons and the word lists ---------- */
  let DICT = null, FORMS = null;
  function dict() {
    if (DICT) return DICT;
    DICT = new Map(); FORMS = new Map();
    const add = (it, en, ex, exEn, plural) => {
      const key = flat(it); if (!key || !en) return; const old = DICT.get(key);
      if (!old) DICT.set(key, {it: it.trim(), en, ex: ex || '', exEn: exEn || ''}); else if (!old.ex && ex) Object.assign(old, {ex, exEn: exEn || ''});
      for (const form of [key, flat(plural)]) { const bare = form.replace(/^(il|lo|la|i|gli|le|un|uno|una) |^(l|un)’/, ''); if (bare.length > 2 && !bare.includes(' ') && !FORMS.has(bare)) FORMS.set(bare, key); }
    };
    lessonWorkshops.forEach(lesson => (lesson.words || []).forEach(([it, , plural, en, ex, exEn]) => add(it, en, ex, exEn, plural)));
    (window.wordBooks || []).forEach(({all}) => all.forEach(row => add(row.it, row.en, row.extraEn ? row.extra : '', row.extraEn)));
    LESSONS.forEach(lesson => (lesson.vocab || []).forEach(word => add(word.it, word.en)));
    VERBS.forEach(verb => { const key = flat(verb.it); if (!DICT.has(key)) DICT.set(key, {it: verb.it, en: 'to ' + verb.en.replace(/^to /, ''), ex: '', exEn: ''}); });
    return DICT;
  }

  /* ---------- All words in one list ---------- */
  const daysOf = rec => Number(rec.interval) || (rec.box ? GAPS[Math.min(GAPS.length, rec.box) - 1] : 0);
  function list(now = Date.now()) {
    const words = new Map(), book = dict();
    const add = (it, en, rec, ref, more = {}) => {
      const key = flat(it), info = book.get(key) || {}, old = words.get(key), at = Number(rec.last) || (Number(rec.due) || 0) - daysOf(rec) * DAY;
      if (!old) { words.set(key, {key, it, en, ex: more.ex || info.ex || '', exEn: more.ex ? more.exEn || '' : info.exEn || '', rec, at, refs: [ref], star: !!more.star, row: more.row, scope: more.scope}); return; }
      old.refs.push(ref); old.star ||= !!more.star; old.ex ||= more.ex || ''; old.row ||= more.row; old.scope ||= more.scope; if (rec.due && at > old.at) { old.rec = rec; old.at = at; }
    };
    for (const item of fastData.all()) add(item.row.it, item.row.en, item.rec, bad => fastData.plan(item.id, bad), {ex: item.row.extraEn ? item.row.extra : '', exEn: item.row.extraEn, row: item.row, scope: item.scope});
    const cards = reviewRecords();
    for (const key of Object.keys(cards)) { let card; try { card = JSON.parse(key); } catch (err) { continue; } if (!Array.isArray(card) || !card[1] || !cards[key]) continue; add(card[1], card[2] || '', cards[key], bad => { const next = memoryNext(cards[key], !bad); cards[key] = {...next, due: Date.now() + (next.interval ? next.interval * DAY : 600000)}; }); }
    const own = (it, base) => bad => { const old = saved()[it] || base, next = memoryNext(old.last ? old : null, !bad); saved()[it] = {...old, ...next, due: Date.now() + (next.interval ? next.interval * DAY : 600000)}; };
    for (const [it, word] of Object.entries(saved())) if (word) add(it, word.en, word, own(it), {ex: word.ex, exEn: word.exEn, star: true});
    for (const it of state.fav || []) { if (saved()[it]) continue; const verb = VERBS.find(item => item.it === it); if (verb) { const base = {en: 'to ' + verb.en.replace(/^to /, ''), at: 0}; add(it, base.en, {}, own(it, base), {star: true}); } }
    for (const word of window.famQuiz?.studied() || []) add(word.it, word.en, word.rec, word.plan, {ex: word.ex, exEn: word.exEn});
    return [...words.values()].map(word => {
      const {rec} = word, days = daysOf(rec), fresh = !rec.last && !rec.box && !rec.interval && !rec.due;
      return {...word, days, due: fresh ? 0 : Number(rec.due) || 0, ready: fresh || (Number(rec.due) || 0) <= now, fails: Number(rec.f) || 0, kind: fresh ? 'new' : days >= KNOWN ? 'known' : 'learning', hard: !fresh && ((Number(rec.f) || 0) > 1 || (Number(rec.f) || 0) > 0 && days < KNOWN || !days && !!rec.last)};
    });
  }
  const midnight = time => new Date(time).setHours(0, 0, 0, 0);
  const inDays = word => word.ready ? 0 : Math.max(0, Math.round((midnight(word.due) - midnight(Date.now())) / DAY));
  const when = word => { const days = inDays(word); return word.kind === 'new' ? 'Ready to learn' : word.ready ? 'Ready now' : days < 1 ? 'Later today' : days === 1 ? 'Tomorrow' : days < 60 ? `In ${days} days` : `In ${Math.round(days / 30)} months`; };
  /* Words you forget come first, then the ones that have waited longest. */
  const order = words => [...words].sort((a, b) => b.hard - a.hard || b.fails - a.fails || a.due - b.due);

  /* ---------- Saving a word ---------- */
  const isSaved = it => !!saved()[it] || (state.fav || []).includes(it);
  window.mwSave = (it, en, ex, exEn) => {
    if (saved()[it]) { delete saved()[it]; if ((state.fav || []).includes(it)) state.fav = state.fav.filter(item => item !== it); }
    else if ((state.fav || []).includes(it)) state.fav = state.fav.filter(item => item !== it);
    else { const info = dict().get(flat(it)) || {}; saved()[it] = {en: en || info.en || '', ex: ex || info.ex || '', exEn: ex ? exEn || '' : info.exEn || '', at: Date.now()}; }
    save(); return isSaved(it);
  };
  const paintStar = (button, on) => { button.setAttribute('aria-pressed', on); button.classList.toggle('on', on); };
  document.addEventListener('click', event => {
    const button = event.target.closest?.('.mw-star'); if (!button) return; event.preventDefault(); event.stopPropagation();
    const {it, en, ex, exEn} = button.dataset, on = mwSave(it, en, ex, exEn); document.querySelectorAll('.mw-star').forEach(other => { if (other.dataset.it === it) paintStar(other, on); });
    fxData.play(on ? 'pop' : 'tap'); if (on && !calm()) button.animate([{transform: 'scale(.8)'}, {transform: 'scale(1.25) rotate(18deg)'}, {transform: 'none'}], {duration: 320, easing: 'cubic-bezier(.23, 1, .32, 1)'}); toast(on ? `Saved in My words: ${it}` : `Removed from My words: ${it}`);
  }, true);
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const star = (it, en, ex = '', exEn = '') => `<button class="mw-star ${isSaved(it) ? 'on' : ''}" data-it="${esc(it)}" data-en="${esc(en || '')}" data-ex="${esc(ex)}" data-ex-en="${esc(exEn || '')}" aria-pressed="${isSaved(it)}" aria-label="Save ${esc(it)} in My words">${studioIcon('star')}</button>`;
  /* A star beside every word of a lesson and of the word lists. */
  function stars() {
    for (const place of document.querySelectorAll('#page .lp-word h3, #page .pp-row .pp-head, #page .word6 h2')) {
      const audio = place.querySelector('.audio'); if (!audio || place.querySelector('.mw-star')) continue;
      const it = audio.dataset.say, info = dict().get(flat(it)); if (!info) continue; audio.insertAdjacentHTML('afterend', star(info.it, info.en, info.ex, info.exEn));
    }
  }
  /* The explanation of a coloured word also lists the other words of the sentence. */
  function sheet(info) {
    const o = info.o, text = info.sentence || '', book = dict(), rows = [], seen = new Set();
    const put = (it, en, ex) => { const key = flat(it); if (!it || seen.has(key)) return; seen.add(key); rows.push([it, en, ex]); };
    const verb = v => { const known = wordKit.verb(v); if (known) put(v, 'to ' + known.en.replace(/^to /, ''), text); };
    const cut = text.split(/(?<=[.!?])\s+/), line = cut.find(part => part.includes(o.w)) || text, tagged = wordKit.tag(line);
    if (o.k === 'verb') verb((o.main && !info.self ? o.main : o).v);
    for (const item of tagged) if (item.k === 'verb') verb((item.main || item).v);
    line.replace(/[\p{L}]+/gu, (word, at) => { if (tagged.some(item => at < item.e && at + word.length > item.s)) return; const key = FORMS.get(flat(word)); if (key) { const found = book.get(key); put(found.it, found.en, found.ex); } });
    if (!rows.length) return '';
    return `<section class="mw-words"><h2>Save words from this sentence</h2>${rows.slice(0, 8).map(([it, en, ex]) => { const found = book.get(flat(it)); return `<div class="ws-row three"><span class="mw-hold">${star(it, en, ex, found?.ex === ex ? found?.exEn : '')}</span><span><b lang="it" data-plain>${esc(it)}</b><small>${esc(en)}</small></span>${audioBtn(it)}</div>`; }).join('')}</section>`;
  }

  /* ---------- The page ---------- */
  const view = {tab: 'all', find: '', more: 40, open: ''};
  const TABS = [['all', 'All'], ['new', 'New'], ['learning', 'Learning'], ['known', 'Known'], ['hard', 'Hard']];
  const inTab = (word, tab) => tab === 'all' || (tab === 'hard' ? word.hard : word.kind === tab);
  const LABEL = {new: 'New', learning: 'Learning', known: 'Known'};
  window.mwTab = tab => { view.tab = tab; view.more = 40; view.open = ''; render(); };
  window.mwMore = () => { view.more += 60; render(); };
  window.mwOpen = key => { view.open = view.open === key ? '' : key; const box = $('mwList'); if (box) box.innerHTML = rows(list()); document.querySelector('.mw-row.open')?.scrollIntoView({block: 'nearest', behavior: calm() ? 'auto' : 'smooth'}); };
  window.mwFind = text => { view.find = text; view.more = 40; $('mwList').innerHTML = rows(list()); };
  window.mwDrop = it => { mwSave(it); render(); };
  function rows(all) {
    const find = flat(view.find), found = order(all.filter(word => inTab(word, view.tab) && (!find || word.key.includes(find) || flat(word.en).includes(find)))).sort((a, b) => view.tab === 'hard' ? 0 : a.ready === b.ready ? a.due - b.due : b.ready - a.ready), shown = found.slice(0, view.more);
    if (!shown.length) return `<p class="mw-none">${find ? `No word like “${esc(view.find)}” here.` : {hard: 'No hard words now. Words that you forget will wait for you here.', known: 'Words arrive here when you still know them after two weeks.', new: 'No new words waiting. Save one with a star.', learning: 'No words here yet.'}[view.tab] || ''}</p>`;
    return shown.map(word => {
      const open = view.open === word.key, long = word.it.length > 26;
      return `<article class="mw-row ${open ? 'open' : ''}"><div class="mw-line"><button class="mw-word" aria-expanded="${open}" onclick="mwOpen(${q(word.key)})"><b lang="it" data-plain class="${long ? 'long' : ''}">${esc(word.it)}</b><span>${esc(word.en)}</span><small class="mw-${word.ready ? 'now' : word.kind}">${when(word)}</small></button>${audioBtn(word.it)}</div>
        ${open ? `<div class="mw-more">${word.ex && flat(word.ex) !== word.key ? `<p class="mw-ex"><span lang="it">${esc(word.ex)}</span> ${audioBtn(word.ex)}${word.exEn ? `<br><small>${esc(word.exEn)}</small>` : ''}</p>` : ''}<p class="mw-state">${LABEL[word.kind]}${word.fails ? ` · forgotten ${word.fails === 1 ? 'once' : word.fails + ' times'}` : ''}${word.days ? ` · you remember it for about ${word.days === 1 ? 'a day' : word.days + ' days'}` : ''}</p><div class="mw-do"><button class="primary" onclick="mwStart('word', ${q(word.key)})">Practise this word</button>${word.star ? `<button onclick="mwDrop(${q(word.it)})">Remove the star</button>` : ''}</div></div>` : ''}</article>`;
    }).join('') + (found.length > shown.length ? `<button class="mw-next" onclick="mwMore()">Show more: ${found.length - shown.length} left</button>` : '');
  }
  function week(all) {
    const days = Array(7).fill(0); all.forEach(word => { const day = inDays(word); if (day < 7 && word.kind !== 'new') days[day]++; }); const top = Math.max(...days, 1), name = k => k ? new Date(Date.now() + k * DAY).toLocaleDateString('en-GB', {weekday: 'short'}) : 'Today';
    return `<section class="card mw-week"><h2>When your words come back</h2><div role="img" aria-label="${days.map((count, k) => `${name(k)} ${count}`).join(', ')}">${days.map((count, k) => `<span class="${k ? '' : 'now'}"><b>${count}</b><i style="height:${count ? Math.max(8, Math.round(count / top * 64)) : 3}px"></i><small>${name(k)}</small></span>`).join('')}</div></section>`;
  }
  VIEWS.mywords = () => {
    const all = list();
    if (!all.length) return `<section class="l-hero mw-hero"><p role="heading" aria-level="1">My words</p><h2>No words yet</h2><div class="l-tino" data-tino="think"><span class="t-shade"></span></div><button class="l-go" onclick="go('fastwords')">Learn your first words</button></section>
      <section class="card"><h2>How words get here</h2><p>Learn with <b>Today’s words</b> or <b>Flashcards</b>. Or tap the star beside a word in a lesson.</p><p>In a talk, tap a coloured word. You can save every word of that sentence.</p></section>`;
    const ready = all.filter(word => word.ready), count = tab => all.filter(word => inTab(word, tab)).length, hard = count('hard'), size = Math.min(12, ready.length);
    return `<section class="l-hero mw-hero"><p role="heading" aria-level="1">My words</p><h2>${all.length} ${all.length === 1 ? 'word' : 'words'}</h2><div class="l-tino" data-tino="${ready.length ? 'cheer idle' : 'love idle'}"><span class="t-shade"></span></div><button class="l-go" onclick="mwStart('${ready.length ? 'ready' : 'ahead'}')">${ready.length ? `Practise ${size} ${size === 1 ? 'word' : 'words'}` : 'All done. Practise anyway'}</button></section>
      ${hard ? `<section class="mw-hard"><div><h2>${hard === 1 ? '1 hard word' : `${hard} hard words`}</h2><p>You forgot ${hard === 1 ? 'it' : 'these'} before. A short extra practice helps.</p></div><button onclick="mwStart('hard')">Practise</button></section>` : ''}
      ${all.some(word => word.kind !== 'new') ? week(all) : ''}
      <div class="mw-tabs" role="group" aria-label="Which words">${TABS.map(([id, name]) => `<button aria-pressed="${view.tab === id}" onclick="mwTab('${id}')">${name} <b>${count(id)}</b></button>`).join('')}</div>
      ${all.length > 12 ? `<input id="mwFind" class="mw-find" type="search" placeholder="Find a word" aria-label="Find a word" value="${esc(view.find)}" autocomplete="off" oninput="mwFind(this.value)">` : ''}
      <section id="mwList" class="mw-list" aria-label="Words">${rows(all)}</section>`;
  };

  /* ---------- Practice ---------- */
  let run = null;
  const short = text => text.split(' (')[0];
  function choices(word, side) {
    const verb = /^to /.test(word.en), size = word.it.split(' ').length, used = new Set([flat(short(word.en))]), article = /^(il|lo|la|i|gli|le) |^l’/;
    const near = other => (/^to /.test(other.en) === verb) && Math.abs(other.it.split(' ').length - size) < (size > 3 ? 4 : 2) && (size > 3 || article.test(flat(other.it)) === article.test(word.key));
    const pool = [...shuffle(list()), ...shuffle([...dict().values()])], out = [];
    for (const strict of [true, false]) for (const other of pool) { if (out.length > 2) break; const en = flat(short(other.en)); if (flat(other.it) === word.key || !en || used.has(en) || strict && !near(other)) continue; used.add(en); out.push(other); }
    return shuffle([word, ...out]).map(item => ({it: item.it, en: short(item.en), ok: item === word}));
  }
  const step = (kind, word) => ({kind, word, options: kind === 'hear' || kind === 'pick' ? choices(word) : null});
  window.mwStart = (mode, key) => {
    const all = list(), pick = {ready: () => order(all.filter(word => word.ready)).slice(0, 12), hard: () => order(all.filter(word => word.hard)).slice(0, 12), ahead: () => [...all].sort((a, b) => a.due - b.due).slice(0, 10), word: () => all.filter(word => word.key === key)}[mode]();
    if (!pick.length) { toast('No words here now.'); return; }
    const long = word => word.it.split(' ').length > 4, first = [], second = [];
    for (const word of pick) { if (word.kind === 'new') first.push(step('meet', word)); (word.kind === 'new' ? second : first).push(step(long(word) ? 'pick' : word.kind === 'known' ? 'say' : ['hear', 'pick'][first.length % 2], word)); /* New and hard words get a second question. */ if (!long(word) && (mode !== 'ready' || word.kind === 'new' || word.hard)) second.push(step(word.kind === 'known' ? 'pick' : 'say', word)); }
    run = {steps: [...first, ...shuffle(second)], i: 0, right: 0, wrong: 0, missed: new Set(), result: '', pick: -1, words: pick, next: {}, silent: false};
    if (current === 'mywordsrun') render(); else go('mywordsrun'); window.scrollTo(0, 0); voice();
  };
  const voice = () => { const now = run?.steps[run.i]; if (now && (now.kind === 'meet' || now.kind === 'hear')) speak(now.word.it); };
  function answer(right) {
    const now = run.steps[run.i], {key} = now.word; run.result = right ? 'ok' : 'no'; run[right ? 'right' : 'wrong']++;
    if (right) addXP(now.kind === 'say' ? 3 : 2); else { run.missed.add(key); run.steps.splice(Math.min(run.steps.length, run.i + 3), 0, step(now.kind === 'say' ? 'pick' : now.kind, now.word)); }
    /* The last question about a word gives it its next date. */
    if (!run.steps.slice(run.i + 1).some(item => item.word.key === key)) { const bad = run.missed.has(key); now.word.refs.forEach(plan => plan(bad)); save(); }
    render(); if (now.kind !== 'say' || !right) speak(now.word.it);
  }
  window.mwPick = k => { const now = run?.steps[run.i]; if (!now || run.result) return; run.pick = k; answer(now.options[k].ok); };
  const bare = text => text.replace(/^(il|lo|la|i|gli|le|un|uno|una)\s|^(l|un)[’']/i, '');
  window.mwSpoken = (heard, others = [heard]) => {
    const now = run?.steps[run.i]; if (!now || now.kind !== 'say' || run.result || !heard.trim()) return; const {it} = now.word;
    if (others.some(item => nativeTalkData.matches(it, item) || nativeTalkData.matches(bare(it), item) || flat(item) === now.word.key)) { answer(true); return; }
    const status = $('fwtMic'); if (status) status.textContent = `Not accepted yet. You said “${heard}”. Try again, or tap “I don’t know”.`; if ($('fwtSay')) $('fwtSay').value = '';
  };
  window.mwListen = () => lpListen('it-IT', 'fwtMic', (heard, others) => mwSpoken(heard, others), 'fwtSay');
  window.mwUnknown = () => { if (run && !run.result) answer(false); };
  window.mwSilent = () => { run.silent = true; run.steps = run.steps.map((item, k) => k >= run.i && item.kind === 'say' ? step('pick', item.word) : item); render(); };
  window.mwNext = () => { run.i++; run.result = ''; run.pick = -1; if (run.i >= run.steps.length) { touchStreak(); save(); } render(); window.scrollTo(0, 0); voice(); };
  window.mwQuit = () => { stopSpeak(); run = null; go('mywords'); };
  const tino = clips => `<div class="j-tino" data-tino="${clips}"></div>`, mood = right => window.motion?.mood(right, run.i) || (right ? 'yes' : 'sad');
  VIEWS.mywordsrun = () => {
    if (!run) { setTimeout(() => { if (current === 'mywordsrun' && !run) go('mywords'); }, 0); return ''; }
    const total = run.steps.length, now = run.steps[run.i], top = `<header class="j-stop"><button class="j-round" onclick="mwQuit()" aria-label="Close">${studioIcon('close')}</button><div class="j-line" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${run.i}"><i style="width:${Math.max(4, Math.round((run.i + (run.result ? 1 : 0)) / total * 100))}%"></i></div><b>${Math.min(run.i + 1, total)} of ${total}</b></header>`;
    if (!now) {
      const fresh = new Map(list().map(word => [word.key, word])), left = [...fresh.values()].filter(word => word.ready).length;
      return `<div class="j-session">${top}<div class="j-ask"><h1>${run.wrong ? 'Well done!' : 'Perfetto!'}</h1><p class="j-big">${run.words.length} ${run.words.length === 1 ? 'word' : 'words'} practised</p></div><div class="j-sheet">${tino('flip dance')}
        <div class="mw-result">${run.words.map(word => { const bad = run.missed.has(word.key), later = fresh.get(word.key); return `<p class="${bad ? 'bad' : ''}"><span><b lang="it" data-plain>${esc(word.it)}</b><small>${esc(word.en)}</small></span><i>${bad ? 'Again soon' : later ? when(later) : ''}</i></p>`; }).join('')}</div>
        <div class="j-foot">${left ? `<button class="primary" onclick="mwStart('ready')">${Math.min(12, left)} more</button>` : ''}<button ${left ? '' : 'class="primary"'} onclick="mwQuit()">Finish</button></div></div></div>`;
    }
    const {word} = now, done = !!run.result, picture = word.scope ? pic(word.it, word.scope) : '', big = picture ? `<div class="pic-big"><span class="pic-tile">${picture}</span></div>` : '';
    const size = text => text.length > 34 ? 'j-big is-long' : 'j-big', note = done ? `<div class="j-tip ${run.result === 'ok' ? 'is-ok' : 'is-no'}" aria-live="polite"><h2>${run.result === 'ok' ? 'Bravo!' : 'Not this time. You will see it again.'}</h2><p><b lang="it">${esc(word.it)}</b> ${audioBtn(word.it)} = ${esc(word.en)}</p>${run.result === 'no' && word.ex ? `<p lang="it">${esc(word.ex)}</p>` : ''}</div>` : '';
    const options = lang => `<div class="j-options" ${lang === 'it' ? 'lang="it"' : ''}>${now.options.map((item, k) => `<button ${done ? 'disabled' : ''} class="${done && item.ok ? 'is-ok' : done && k === run.pick ? 'is-no' : ''}" onclick="mwPick(${k})">${esc(item[lang])}</button>`).join('')}</div>${note}`;
    let ask, body, foot = '';
    if (now.kind === 'meet') { ask = `<h1>New word</h1>${big}<p class="${size(word.it)}" lang="it">${esc(word.it)} ${audioBtn(word.it)}</p><p class="fwt-en">${esc(word.en)}</p>`; body = `<div class="fwt-ex">${word.ex ? `<p><span lang="it">${esc(word.ex)}</span> ${audioBtn(word.ex)}${word.exEn ? `<br><span class="muted">${esc(word.exEn)}</span>` : ''}</p>` : ''}<p class="muted">Say it out loud once.</p></div>`; foot = '<button class="primary" onclick="mwNext()">Continue</button>'; }
    else if (now.kind === 'hear') { ask = `<h1>What do you hear?</h1><button class="fwt-play" onclick="speak(${q(word.it)})" aria-label="Play the word">${studioIcon('sound')}</button>`; body = options('en'); }
    else if (now.kind === 'pick') { ask = `<h1>Choose the Italian</h1>${big}<p class="${size(short(word.en))}">${esc(short(word.en))}</p>`; body = options('it'); }
    else { ask = `<h1>Say it in Italian</h1>${big}<p class="${size(short(word.en))}">${esc(short(word.en))}</p>`; body = done ? note : `<div class="fwt-say"><button class="lp-mic" onclick="mwListen()">🎤 Speak</button><p id="fwtMic" class="lp-hint" role="status"></p><div class="lp-dictate"><input id="fwtSay" lang="it" aria-label="The Italian word" placeholder="Speak or type in Italian" autocomplete="off" autocapitalize="off" enterkeyhint="done" onkeydown="if(event.key==='Enter')mwSpoken(this.value)"><button onclick="mwSpoken($('fwtSay').value)">Check</button></div></div>`; foot = '<button onclick="mwUnknown()">I don’t know</button><button onclick="mwSilent()">I can’t speak now</button>'; }
    if (done) foot = '<button class="primary" onclick="mwNext()">Continue</button>';
    return `<div class="j-session fwt mw-run">${top}<div class="j-ask">${ask}</div><div class="j-sheet">${tino(done ? mood(run.result === 'ok') + ' idle' : now.kind === 'hear' ? 'listen' : now.kind === 'say' ? 'cheer idle' : 'idle')}${body}<div class="j-foot">${foot}</div></div></div>`;
  };

  /* ---------- Where it lives: Practise → Words ---------- */
  PAGES.push({id: 'mywords', label: 'My words', icon: ''}, {id: 'mywordsrun', label: 'My words', icon: ''});
  const words8 = VIEWS.words8;
  VIEWS.words8 = () => { const all = list(), ready = all.filter(word => word.ready).length; return words8().replace('<div class="l-boxes">', `<button class="mw-door" onclick="go('mywords')"><img src="./tino/icons/words.webp" alt="" width="64" height="64"><span><b>My words</b><small>${all.length ? `${all.length} ${all.length === 1 ? 'word' : 'words'}${ready ? `, ${ready} ready now` : ', all done for now'}` : 'Every word you learn, in one place'}</small></span></button><div class="l-boxes">`); };
  const drawn = render; render = function () { drawn.apply(this, arguments); document.body.classList.toggle('j-focus', ['session7', 'fastrun', 'mywordsrun', 'famrun'].includes(current)); try { stars(); } catch (err) { console.warn(err); } };
  window.myWords = {list, sheet, star, dict, get run() { return run; }};
})();
