'use strict';

/* A translator in a bubble, on every page. Tap the bubble: a small window opens. Swipe it away, tap outside, or wait: it is a bubble again.
   First it looks in the app's own sentences (written by hand), then it uses Mozilla's translator, which runs inside the phone (translator/worker.js). */
(function () {
  const S = {pair: 'en-it', text: '', out: '', open: false, have: [], from: '', also: [], busy: false, save: null, error: ''};
  let worker = null, n = 0, waiting = new Map(), bubble, card, typing, idle, rest, turn = 0, pairs = null, picked = {text: '', at: 0};
  const LANG = {en: ['English', 'en-GB'], it: ['Italian', 'it-IT']}, from = () => S.pair.slice(0, 2), to = () => S.pair.slice(3);
  const icon = {copy: '<path d="M9 9h10v11H9zM5 15V4h10"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', swap: '<path d="M4 9h15l-4-4M20 15H5l4 4"/>', mic: '<path d="M12 4a2.5 2.5 0 0 0-2.5 2.5v5a2.5 2.5 0 0 0 5 0v-5A2.5 2.5 0 0 0 12 4zM6.5 11a5.5 5.5 0 0 0 11 0M12 16.5V20"/>', wipe: '<path d="M9 6h11v12H9l-5-6zM12 10l4 4M16 10l-4 4"/>'};
  const svg = k => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon[k]}</svg>`;

  /* ---------- The engine ---------- */
  function ask(data, step) {
    if (!worker) { worker = new Worker('./translator/worker.js'); worker.onmessage = ({data}) => { const w = waiting.get(data.id); if (!w) return; if (data.percent !== undefined) return w.step?.(data.percent); waiting.delete(data.id); data.error ? w.no(new Error(data.error)) : w.ok(data); }; worker.onerror = e => { const all = [...waiting.values()]; waiting.clear(); worker?.terminate(); worker = null; all.forEach(w => w.no(new Error(e.message || 'worker'))); }; }
    clearTimeout(rest); rest = setTimeout(quit, 240000); /* give the memory back when nobody translates */
    return new Promise((ok, no) => { const id = ++n; waiting.set(id, {ok, no, step}); worker.postMessage({id, ...data}); });
  }
  function quit() { if (waiting.size) { rest = setTimeout(quit, 60000); return; } worker?.terminate(); worker = null; }
  const check = () => ask({job: 'have'}).then(d => { S.have = d.have; }).catch(() => {});

  /* ---------- Sentences of the app, written by hand ---------- */
  const key = t => searchNorm(t);
  function memory() {
    if (pairs) return pairs; pairs = {'en-it': new Map(), 'it-en': new Map()};
    const add = (map, a, b) => { const k = key(a); if (!k || !b || b.length > 160) return; if (!map.has(k)) map.set(k, []); const list = map.get(k); if (!list.some(x => key(x) === key(b))) list.push(b); };
    if (!globalIndex) globalIndex = searchIndex();
    globalIndex.forEach(r => { if (!r.it || !r.en || /…|\.\.\.|___/.test(r.it + r.en) || r.ti !== undefined && r.detail !== 'Infinitive') return; add(pairs['it-en'], r.it, r.en); const one = r.en.replace(/\s*\([^)]*\)/g, '').trim(); (/[.!?]$/.test(one) ? [one] : one.split(/\s*[,;/=]\s*/)).forEach(e => { add(pairs['en-it'], e, r.it); if (/^to /.test(e)) add(pairs['en-it'], e.slice(3), r.it); }); });
    return pairs;
  }

  /* ---------- Small repairs before and after the machine ---------- */
  function before(text) {
    let t = text.trim().replace(/[’‘]/g, "'");
    if (from() === 'en' && !/[.!?…]$/.test(t) && /^((what|where|when|why|who|how|which)('s| (much|many|long|old|often|time|kind of \w+))? (is|are|was|were|do|does|did|will|would|can|could|should|have|has)|what's|where's|who's|how's|(is|are|was|were|do|does|did|will|would|can|could|should|have|has|may) (i|you|he|she|it|we|they|there|this|that|the|my|your))\b/i.test(t)) t += '?';
    if (from() === 'it') t = t.replace(/^abito (?=(in|a|qui|vicino|con|da|al)\b)/i, 'Io abito ');
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  const broken = t => !t.trim() || /\s[b-hj-np-z]\s*[.?!]?\s*$/.test(t) || /(\s\S)\1\s*$/.test(t);
  function after(t, src) {
    t = t.trim().replace(/^[-–]\s*/, ''); const same = t.match(/^(.{2,}?[.!?])\s+\1$/); if (same) t = same[1]; const parts = t.match(/^(.{4,}?[.!?])\s+(.{2,})$/); if (parts && !/[.!?]\s/.test(src) && parts[1].startsWith(parts[2].replace(/[.!?]$/, ''))) t = parts[1];
    t = t.replace(/\b([Pp]erch|[Cc]io)e'/g, '$1é').replace(/(^|\s)([eE])'(?=\s)/g, (m, a, b) => a + (b === 'E' ? 'È' : 'è')).replace(/'/g, '’');
    if (/^[a-zà-ÿ]/.test(src.trim()) && !/[.!?]/.test(src) && src.trim().split(/\s+/).length < 3) t = t.charAt(0).toLowerCase() + t.slice(1);
    return t;
  }
  /* The machine sometimes makes an Italian word that does not exist, or takes the wrong person after “I would”. */
  function polish(t, src) {
    if (to() === 'en') return t.replace(/\bgonna\b/g, 'going to').replace(/\bwanna\b/g, 'want to');
    if (/\b(i would|i'd|i wouldn't)\b/i.test(src.replace(/’/g, "'")) && !/\b(he|she|it|they) would\b/i.test(src)) t = t.replace(/([a-zà-ÿ]+r)ebbe\b/g, (m, a, at) => /\b(lui|lei|mi|ci|vi|gli|che)\s$/i.test(t.slice(0, at)) ? m : a + 'ei');
    if (CoachBrain.ready()) t = t.replace(/[A-Za-zÀ-ÿ]+/g, (word, at) => { if (word.length < 5 || word !== word.toLowerCase() && at) return word; const w = word.toLowerCase(), big = x => word[0] === w[0] ? x : x[0].toUpperCase() + x.slice(1); if (CoachBrain.known(w)) return word; const twice = w.replace(/erer(ò|ai|à|emo|ete|anno|ei|esti|ebbe)$/, 'er$1'); if (twice !== w && CoachBrain.known(twice)) return big(twice); const r = CoachBrain.check(w, ['unknown']); return r.issues.length ? big(r.corrected.toLowerCase()) : word; });
    /* “I am tired”: a man says stanco, a woman says stanca. */
    if (/\bi('m| am| was|'ve been| have been)\b/i.test(src.replace(/’/g, "'")) || /^i /i.test(src)) t.replace(/\b(sono|ero|sono stat[oa]) (molto |così |un po’ |davvero |già )?([a-zà-ÿ]+?)([oa])\b/i, (m, v, adv, stem, end) => { if (/^(un|quest|quell|cas|nostr|cos|dentr|sott|sopr|dop)$/.test(stem)) return m; const man = CoachBrain.look(stem + 'o').some(r => r.code === 'ms' || r.code === 'Pms'), woman = CoachBrain.look(stem + 'a').some(r => r.code === 'fs' || r.code === 'Pfs'); if (!man || !woman) return m; const say = g => t.replace(m, `${v.replace(/stat[oa]/, 'stat' + g)} ${adv || ''}${stem}${g}`), a = say('o'), b = say('a'); S.woman = b; t = a; return m; });
    return t;
  }
  async function machine(text) {
    S.woman = '';
    const lines = text.split('\n'), out = []; for (const line of lines) { if (!line.trim()) { out.push(''); continue; } const first = before(line), tries = [first, first.replace(/^Cosa /, 'Che cosa '), first.replace(/^Che cosa /, 'Cosa '), first.replace(/[?.!]+$/, ''), first + ' ' + (from() === 'en' ? 'Please.' : 'Grazie.')]; let t = '';
      for (const one of new Set(tries)) { t = (await ask({pair: S.pair, text: one})).text; if (!broken(t)) break; } out.push(polish(after(t, line), line)); } return out.join('\n');
  }

  async function run() {
    const mine = ++turn, text = S.text.trim(); S.error = ''; S.also = []; S.woman = ''; if (!text) { S.out = ''; S.from = ''; S.busy = false; return show(); }
    const own = memory()[S.pair].get(key(text)) || []; if (own.length) { S.out = own[0]; S.also = own.slice(1, 4); S.from = 'app'; S.busy = false; show(); return; }
    if (!S.have.includes(S.pair)) { S.out = ''; S.from = ''; S.busy = false; return show(); }
    S.busy = true; show();
    try { const t = await machine(text); if (mine !== turn) return; S.out = t; S.from = 'machine'; } catch (e) { if (mine !== turn) return; S.out = ''; S.error = 'The translator could not start. Close the app, open it again, and try once more.'; }
    S.busy = false; show();
  }

  /* ---------- Download, once ---------- */
  async function get() {
    if (S.save) return; const todo = [S.pair, S.pair === 'en-it' ? 'it-en' : 'en-it'].filter(p => !S.have.includes(p)); navigator.storage?.persist?.().catch(() => {}); S.error = '';
    try { for (const [i, pair] of todo.entries()) { S.save = {pair, i: i + 1, of: todo.length, percent: 0}; show(); await ask({job: 'save', pair}, p => { S.save.percent = p; progress(); }); S.have.push(pair); S.save = null; if (pair === S.pair) run(); } } catch (e) { S.error = navigator.onLine ? 'The download stopped. Tap the button to go on. What you have is kept.' : 'You are offline. Connect to the internet and tap again. What you have is kept.'; }
    S.save = null; show();
  }
  const progress = () => { const bar = card?.querySelector('progress'); if (bar) { bar.value = S.save.percent; card.querySelector('.tb-pc').textContent = `${S.save.percent}%`; } };

  /* ---------- The window ---------- */
  function result() {
    const need = !S.have.includes(S.pair), g = `https://translate.google.com/?sl=${from()}&tl=${to()}&op=translate&text=${encodeURIComponent(S.text.trim())}`;
    const load = S.save ? `<div class="tb-load" role="status"><p><b>Downloading ${S.save.of > 1 ? `part ${S.save.i} of ${S.save.of}` : ''}</b> <span class="tb-pc">${S.save.percent}%</span></p><progress max="100" value="${S.save.percent}" aria-label="Download"></progress><p>You can close this window. Do not close the app.</p></div>`
      : need ? `<div class="tb-load"><p><b>One download is needed</b></p><p>Then it works without internet, and your sentences stay on your phone. ${S.have.length ? '32' : '70'} MB, better with Wi-Fi.</p><button class="tb-get" data-tr="get">Download the translator</button></div>` : '';
    if (S.error) return `<p class="tb-err" role="alert">${esc(S.error)}</p>${need ? load : ''}`;
    if (S.busy && !S.out) return '<p class="tb-wait" role="status">Translating…</p>'; if (!S.out) return load;
    const it = to() === 'it' ? S.out : S.text, tu = to() === 'it' && /\byou|\byour/i.test(S.text) && /\b(ti|tu|tuo|tua|tuoi|tue|hai|sei|puoi|stai|vuoi|devi|fai|vai|sai|potresti|\w+(arti|erti|irti))\b/i.test(S.out);
    return `<div class="tb-out ${S.busy ? 'is-old' : ''}"><p lang="${to()}" class="tb-text">${esc(S.out)}</p>${S.also.length ? `<p class="tb-also">Also: ${S.also.map(x => `<span lang="${to()}">${esc(x)}</span>`).join(' · ')}</p>` : ''}
      ${S.woman ? `<p class="tb-also">A woman says: <span lang="it">${esc(S.woman)}</span></p>` : ''}
      <div class="tb-row">${audioBtn(it)}<button class="tb-b" data-tr="copy" aria-label="Copy the translation">${svg('copy')}</button><a class="tb-g" href="${g}" target="_blank" rel="noopener">Compare in Google Translate</a></div>
      <p class="tb-note">${S.from === 'app' ? 'From the lessons of this app.' : 'Made by a machine. It is usually right, not always.'}${tu ? ' This is for a friend or one person you know (tu).' : ''}</p></div>${need && S.save ? load : ''}`;
  }
  function show() { const box = card?.querySelector('.tb-res'); if (box) box.innerHTML = result(); bubble.classList.toggle('is-busy', !!S.save); }
  function draw() {
    card.innerHTML = `<div class="tb-top"><span class="tb-grip" aria-hidden="true"></span><div class="tb-langs"><b>${LANG[from()][0]}</b><button class="tb-b tb-swap" data-tr="swap" aria-label="Change direction: ${LANG[to()][0]} to ${LANG[from()][0]}">${svg('swap')}</button><b>${LANG[to()][0]}</b></div><button class="tb-b" data-tr="close" aria-label="Close the translator">${svg('x')}</button></div>
      <div class="tb-in"><textarea id="trText" rows="2" maxlength="600" lang="${from()}" aria-label="${LANG[from()][0]} text" placeholder="${from() === 'en' ? 'Write in English' : 'Scrivi in italiano'}" autocapitalize="sentences" enterkeyhint="done">${esc(S.text)}</textarea><div class="tb-side">${window.SpeechRecognition || window.webkitSpeechRecognition ? `<button class="tb-b" data-tr="mic" aria-label="Speak">${svg('mic')}</button>` : ''}<button class="tb-b" data-tr="wipe" aria-label="Clear the text">${svg('wipe')}</button></div></div><div class="tb-res" aria-live="polite"></div>`;
    show(); fit();
  }
  const fit = () => { const t = card.querySelector('textarea'); t.style.height = 'auto'; t.style.height = Math.min(150, t.scrollHeight + 2) + 'px'; };
  function wake() { clearTimeout(idle); idle = setTimeout(() => { if (S.save || S.busy) return wake(); close(); }, 60000); }

  function open(text) {
    if (typeof text === 'string' && text.trim()) { S.text = text.trim().slice(0, 600); if (looksItalian(S.text)) S.pair = 'it-en'; else S.pair = 'en-it'; S.out = ''; }
    S.open = true; card.hidden = false; bubble.setAttribute('aria-expanded', 'true'); bubble.hidden = true; const r = JSON.parse(bubble.dataset.at || '{"left":true}'); card.style.transformOrigin = r.left ? '0 40%' : '100% 40%'; card.classList.remove('is-off'); card.style.transform = ''; draw(); wake();
    Promise.all([check(), window.coachReady?.()]).then(() => { if (S.open) run(); }); if (!S.text) card.querySelector('textarea').focus();
  }
  function close() { if (!S.open) return; S.open = false; clearTimeout(idle); try { hear?.abort(); } catch (e) {} const back = card.contains(document.activeElement); document.activeElement?.blur?.(); card.classList.add('is-off'); setTimeout(() => { if (!S.open) card.hidden = true; }, 190); bubble.hidden = false; bubble.setAttribute('aria-expanded', 'false'); if (back) bubble.focus({preventScroll: true}); }
  function looksItalian(t) { const w = key(t).split(' '), en = /^(the|is|are|you|i|to|and|of|my|your|it|what|will|do|does|in|for|have|has|with|this|that|we|he|she|they|not|a|how|where|can|want|would|am|was)$/, it = /^(il|lo|la|gli|le|un|una|di|che|e|è|sono|non|mi|ti|si|ci|per|con|ho|hai|ha|del|della|al|alla|nel|io|tu|noi|come|cosa|dove|in|questo|questa|ma|a|i|sei|da)$/; const score = w.reduce((s, x) => s + (it.test(x) ? 1 : 0) - (en.test(x) ? 1 : 0), 0); if (score) return score > 0; return !!memory()['it-en'].get(key(t)) || w.filter(x => /[aeio]$/.test(x)).length > w.length / 2; }

  let hear = null;
  function mic() {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition, b = card.querySelector('[data-tr="mic"]'); if (hear) { hear.stop(); return; }
    const use = 'Use the microphone on your keyboard: tap the text box, then the microphone.';
    try { hear = new R(); hear.lang = LANG[from()][1]; hear.interimResults = false; hear.onresult = e => { S.text = e.results[0][0].transcript; card.querySelector('textarea').value = S.text; fit(); run(); }; hear.onerror = e => { if (e.error !== 'aborted' && e.error !== 'no-speech') { S.error = use; show(); } }; hear.onend = () => { hear = null; b.classList.remove('is-on'); }; hear.start(); b.classList.add('is-on'); } catch (e) { hear = null; S.error = use; show(); }
  }
  const DO = {
    swap() { const old = S.out; S.pair = to() + '-' + from(); if (old) S.text = old; S.out = ''; turn++; draw(); run(); }, close, get, mic,
    wipe() { S.text = ''; S.out = ''; turn++; S.error = ''; draw(); card.querySelector('textarea').focus(); },
    copy() { const b = card.querySelector('[data-tr="copy"]'); navigator.clipboard?.writeText(S.out).then(() => { b.classList.add('is-ok'); setTimeout(() => b.classList.remove('is-ok'), 900); toast('Copied'); }).catch(() => toast('Press and hold the text to copy it')); }
  };

  /* ---------- Build ---------- */
  bubble = document.createElement('button'); bubble.id = 'trBubble'; bubble.type = 'button'; bubble.setAttribute('aria-label', 'EN IT translator, English and Italian'); bubble.setAttribute('aria-expanded', 'false'); bubble.innerHTML = '<span aria-hidden="true" data-plain><b>EN</b><i></i><b>IT</b></span>';
  card = document.createElement('section'); card.id = 'trCard'; card.hidden = true; card.setAttribute('role', 'dialog'); card.setAttribute('aria-label', 'Translator');
  document.body.append(bubble, card);
  const place = (left, y) => { const top = Math.max(70, Math.min(innerHeight - 170, y)); bubble.style.top = top + 'px'; bubble.style.left = left ? '6px' : 'auto'; bubble.style.right = left ? 'auto' : '6px'; bubble.style.transform = ''; bubble.dataset.at = JSON.stringify({left, y: top / innerHeight}); };
  const home = () => { const p = state.trPlace || {left: false, y: .56}; place(p.left, p.y * innerHeight); }; home(); addEventListener('resize', home);

  let drag = null;
  bubble.addEventListener('pointerdown', e => { const s = String(getSelection?.() || '').trim(); if (s) picked = {text: s, at: Date.now()}; const r = bubble.getBoundingClientRect(); drag = {x: e.clientX, y: e.clientY, left: r.left, top: r.top, moved: false}; bubble.setPointerCapture?.(e.pointerId); });
  bubble.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.moved && Math.hypot(dx, dy) < 9) return; drag.moved = true; bubble.classList.add('is-drag'); bubble.style.transform = `translate(${dx}px,${dy}px) scale(1.08)`; });
  const drop = e => { if (!drag) return; const d = drag; drag = null; bubble.classList.remove('is-drag'); if (!d.moved) return; bubble.dataset.just = Date.now(); const x = d.left + e.clientX - d.x + 27, y = d.top + e.clientY - d.y; place(x < innerWidth / 2, y); state.trPlace = {left: x < innerWidth / 2, y: Math.max(70, Math.min(innerHeight - 170, y)) / innerHeight}; save(); };
  bubble.addEventListener('pointerup', drop); bubble.addEventListener('pointercancel', drop);
  bubble.addEventListener('click', () => { if (Date.now() - (+bubble.dataset.just || 0) < 350) return; open(Date.now() - picked.at < 8000 ? picked.text : ''); picked.text = ''; });
  document.addEventListener('selectionchange', () => { const s = String(getSelection?.() || '').trim(); if (s && s.length < 600 && !card.contains(getSelection().anchorNode)) picked = {text: s, at: Date.now()}; });

  card.addEventListener('click', e => { wake(); const b = e.target.closest('[data-tr]'); if (b) DO[b.dataset.tr](); });
  card.addEventListener('input', e => { if (e.target.id !== 'trText') return; wake(); S.text = e.target.value; fit(); clearTimeout(typing); turn++; if (!S.text.trim()) return run(); typing = setTimeout(run, 420); });
  card.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') close(); if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.target.blur?.(); clearTimeout(typing); run(); } });
  /* Swipe the window away, from its top bar, in any direction. */
  let pull = null; card.addEventListener('pointerdown', e => { if (e.target.closest('.tb-top') && !e.target.closest('button')) { pull = {x: e.clientX, y: e.clientY}; card.setPointerCapture?.(e.pointerId); } });
  card.addEventListener('pointermove', e => { if (pull) { card.style.transition = 'none'; card.style.transform = `translate(${e.clientX - pull.x}px,${e.clientY - pull.y}px)`; } });
  const let_go = e => { if (!pull) return; const far = Math.hypot(e.clientX - pull.x, e.clientY - pull.y); pull = null; card.style.transition = ''; card.style.transform = ''; if (far > 60) close(); }; card.addEventListener('pointerup', let_go); card.addEventListener('pointercancel', let_go);
  /* A tap anywhere else makes it a bubble again. */
  document.addEventListener('pointerdown', e => { if (S.open && !card.contains(e.target) && !bubble.contains(e.target)) close(); }, true);
  addEventListener('blur', () => { if (S.open && document.activeElement?.tagName === 'IFRAME') close(); });
  new MutationObserver(() => { if (S.open && document.getElementById('wordSheet') && card.dataset.sheet !== '1') { card.dataset.sheet = '1'; close(); } if (!document.getElementById('wordSheet')) card.dataset.sheet = ''; }).observe(document.body, {childList: true});
  window.trOpen = text => { try { jSearch(false); } catch (e) {} const g = $('globalResults'); if (g) g.hidden = true; open(text); };
  window.translatorTest = {S, run, before, after, memory};
})();
