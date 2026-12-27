'use strict';

/* Word quiz: every word of Vocabulary families, and the sentences for molto, tanto, troppo and poco. Each word has a memory record (state.famQuiz, FSRS):
   a word you know comes back later and later, a word you miss comes back in the same quiz and again soon. Questions get harder as you remember:
   choose the meaning, choose the Italian, complete the sentence, write or say it. */
(function () {
  const DAY = 864e5, SIZE = 12, NEW = 6, MUCH = 'Molto, tanto, troppo, poco', KNOWN = 14;
  const store = () => { if (!state.famQuiz || typeof state.famQuiz !== 'object' || Array.isArray(state.famQuiz)) state.famQuiz = {}; return state.famQuiz; };
  const flat = t => String(t || '').normalize('NFC').toLowerCase().replace(/['‘ʼ`´]/g, '’').replace(/\([^)]*\)/g, ' ').replace(/[.,!?;:«»"“”…]/g, ' ').replace(/\s+/g, ' ').trim();
  const q = v => esc(JSON.stringify(v)), short = t => { const s = t.replace(/\s*\([^)]*\)/g, '').trim(); return s || t; };
  let items = null;
  function all() {
    if (items) return items;
    items = familyRows.filter(r => r.g !== 'Possessives' || true).map(r => { const ex = helperExamples[r.g + '|' + r.it]?.[1] || []; return {id: r.g + '|' + r.it, g: r.g, it: r.it, en: r.en, f: r.f || '', ex: ex[0]?.[0] || '', exEn: ex[0]?.[1] || '', all: ex, mean: new Set(flat(r.en.replace(/[/,]/g, ' ~ ')).split('~').map(x => x.trim()).filter(Boolean))}; });
    muchQuestions.forEach(([text, en, opts, why]) => items.push({id: MUCH + '|' + text, g: MUCH, it: opts[0], en, much: {text, opts, why}, ex: text.replace('___', opts[0]).replace(' .', '.'), exEn: en}));
    /* Endings: nuovo, nuova, nuovi, nuove. */
    endingQuestions.forEach(([text, en, opts, why]) => items.push({id: endingName + '|' + text, g: endingName, it: opts[0], en, much: {text, opts, why}, ex: text.replace('___', opts[0]).replace(' .', '.'), exEn: en}));
    /* The past, step by step: a question comes here only after its step was practised once. */
    (window.pastQuestions || []).forEach(p => { const mean = p.text[0] === '?', full = mean ? p.text.slice(1) : p.text.replace('___', p.opts[0]).replace(' .', '.').replace(' ,', ',').replace(' ?', '?'); items.push({id: p.g + '|' + p.text, g: p.g, past: p.step, it: p.opts[0], en: mean ? p.opts[0] : p.en, much: {text: p.text, opts: p.opts, why: p.why, mean}, ex: full.replace(/^[^:]*: /, m => /: ho |: sono /.test(p.text) ? '' : m), exEn: mean ? p.opts[0] : p.en}); });
    return items;
  }
  const rec = item => store()[item.id], days = item => Number(rec(item)?.interval) || 0, ready = (item, now = Date.now()) => !!rec(item) && (Number(rec(item).due) || 0) <= now, hard = item => { const r = rec(item); return !!r && (Number(r.f) || 0) > 0 && days(item) < KNOWN || !!r && !days(item); };
  const plan = (item, bad) => { const next = memoryNext(rec(item) || null, !bad); store()[item.id] = {...next, due: Date.now() + (next.interval ? next.interval * DAY : 600000)}; };
  const inGroup = g => g ? all().filter(x => x.g === g || g === 'The past' && x.past) : all();
  const count = g => { const list = inGroup(g).filter(x => !x.past || rec(x) || g); return {all: list.length, due: list.filter(x => ready(x)).length, seen: list.filter(x => rec(x)).length, known: list.filter(x => days(x) >= KNOWN).length, hard: list.filter(hard).length}; };

  /* ---------- Questions ---------- */
  const close = (a, b) => flat(a.it) === flat(b.it) || [...a.mean].some(m => b.mean.has(m)) || flat(a.en) === flat(b.en);
  function others(item) {
    const form = flat(item.it), words = form.split(' ').length, art = t => /^(il|lo|la|i|gli|le) |^l’/.test(flat(t)), near = x => Math.abs(flat(x.it).split(' ').length - words) < 2 && art(x.it) === art(item.it), end = t => flat(t).slice(-1);
    const same = shuffle(all().filter(x => x.g === item.g && !x.much)), rest = shuffle(all().filter(x => x.g !== item.g && !x.much && !/→/.test(x.g))), out = [];
    for (const list of [same.filter(x => near(x) && end(x.it) === end(item.it)), same.filter(near), same, rest]) for (const x of list) { if (out.length > 2) return out; if (!close(x, item) && !out.some(o => close(o, x))) out.push(x); }
    return out;
  }
  const forms = item => flat(item.it.replace(/ \/ /g, '|').split('|')[0]) && item.it.split(/ \/ /).map(x => x.replace(/\s*\([^)]*\)/g, '').trim());
  /* The example with a gap where the word was. */
  function gap(item) {
    for (const [it, en] of item.all) for (const f of forms(item)) { if (/…/.test(f) || !f) continue; const at = it.toLowerCase().replace(/’/g, "'").search(new RegExp(`(^|[^a-zà-ÿ'])${f.toLowerCase().replace(/’/g, "'").replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![a-zà-ÿ])`)); if (at < 0) continue; const from = /^[^a-zà-ÿ]/i.test(it.slice(at)) && !it.slice(at).toLowerCase().replace(/’/g, "'").startsWith(f.toLowerCase().replace(/’/g, "'")) ? at + 1 : at; if (it.length - f.length < 6) continue; return {before: it.slice(0, from), after: it.slice(from + f.length), word: it.slice(from, from + f.length), en, full: it}; }
    return null;
  }
  const writable = item => !/…/.test(item.it) && flat(forms(item)[0]).split(' ').length < 4;
  function make(item, kind) {
    if (item.past && !item.much.mean && days(item) >= 7 && kind !== 'much') return {kind: 'fill', item};
    if (item.much) return {kind: 'much', item, options: shuffle(item.much.opts.map((t, i) => ({t, ok: !i})))};
    if (!kind) { const d = days(item), r = rec(item); kind = !r ? 'mean' : d < 3 ? ['pick', 'hear'][Math.floor(Math.random() * 2)] : d < KNOWN ? 'gap' : 'write'; }
    let hole = null; if (kind === 'gap') { hole = gap(item); if (!hole) kind = 'pick'; } if (kind === 'write' && !writable(item)) kind = 'pick';
    if (kind === 'write') return {kind, item};
    const list = shuffle([item, ...others(item)]), text = x => kind === 'mean' || kind === 'hear' ? short(x.en) : short(x.it);
    return {kind, item, hole, options: list.map(x => ({t: hole ? (x === item && /^[A-ZÀ-Ý]/.test(forms(item)[0]) ? hole.word : (x === item ? hole.word : forms(x)[0]).toLowerCase()) : text(x), ok: x === item}))};
  }

  let run = null;
  window.fqStart = (g = '', mode = '') => {
    const list = inGroup(g), due = shuffle(list.filter(x => ready(x))).sort((a, b) => hard(b) - hard(a) || rec(a).due - rec(b).due), fresh = list.filter(x => !rec(x) && !x.past);
    let pick; if (mode === 'step') pick = list; else if (mode === 'hard') pick = shuffle(list.filter(hard)).slice(0, SIZE); else { pick = due.slice(0, SIZE); const seenIt = new Set(pick.map(x => flat(x.it)));
      /* New words: from one category in its own order, or from many categories mixed. */
      const pool = g ? fresh : (() => { const by = {}; fresh.forEach(x => (by[x.g] ||= []).push(x)); const names = shuffle(Object.keys(by)); const out = []; for (let i = 0; out.length < 40 && i < 8; i++) names.forEach(n => by[n][i] && out.push(by[n][i])); return out; })();
      for (const x of pool) { if (pick.length >= SIZE || pick.length >= due.slice(0, SIZE).length + (due.length ? NEW : 8)) break; if (!x.much && seenIt.has(flat(x.it))) continue; seenIt.add(flat(x.it)); pick.push(x); }
      if (!pick.length) pick = [...list].sort((a, b) => (rec(a)?.due || 0) - (rec(b)?.due || 0)).slice(0, SIZE); }
    if (!pick.length) { toast('Nothing here now.'); return; }
    run = {g, mode, words: pick, steps: pick.map(x => make(x, mode === 'step' ? 'much' : '')), i: 0, right: 0, wrong: 0, missed: new Set(), result: '', pick: -1, said: ''};
    if (current === 'famrun') render(); else go('famrun'); window.scrollTo(0, 0); voice();
  };
  const voice = () => { const s = run?.steps[run.i]; if (s && (s.kind === 'mean' || s.kind === 'hear')) speak(forms(s.item)[0]); };
  function answer(ok) {
    const s = run.steps[run.i], {item} = s; run.result = ok ? 'ok' : 'no'; run[ok ? 'right' : 'wrong']++; state.attempts = (state.attempts || 0) + 1;
    if (ok) { state.correct = (state.correct || 0) + 1; addXP(s.kind === 'write' || s.kind === 'fill' ? 3 : 2); } else { run.missed.add(item.id); run.steps.splice(Math.min(run.steps.length, run.i + 3), 0, make(item, s.kind === 'write' || s.kind === 'gap' ? 'pick' : s.kind === 'fill' ? 'much' : s.kind)); }
    /* The last question about a word gives it its next date. */
    if (!run.steps.slice(run.i + 1).some(x => x.item.id === item.id)) { plan(item, run.missed.has(item.id)); save(); }
    render(); speak(item.much ? item.ex : s.hole ? s.hole.full : forms(item)[0]);
  }
  window.fqPick = k => { const s = run?.steps[run.i]; if (!s || run.result) return; run.pick = k; answer(s.options[k].ok); };
  const plainText = t => flat(t).normalize('NFD').replace(/[\u0300-\u036f’]/g, ''), noArt = t => t.replace(/^(il|lo|la|i|gli|le|un|uno|una) |^l(?=[aeiouh])/, '');
  window.fqSaid = (heard, list = [heard]) => {
    const s = run?.steps[run.i]; if (!s || !['write', 'fill'].includes(s.kind) || run.result || !String(heard).trim()) return; run.said = heard;
    const good = s.kind === 'fill' ? [plainText(s.item.it), plainText(s.item.ex)] : all().filter(x => !x.much && close(x, s.item) && x.g === s.item.g || x === s.item).flatMap(forms).map(plainText); /* a true synonym is right too */
    if (list.some(h => good.some(f => plainText(h) === f || noArt(plainText(h)) === noArt(f)))) { answer(true); return; }
    const box = $('fwtMic'); if (box) box.textContent = `Not yet: “${heard}”. Try again, or tap “I don’t know”.`;
  };
  window.fqListen = () => lpListen('it-IT', 'fwtMic', (heard, more) => fqSaid(heard, more), 'fwtSay');
  window.fqUnknown = () => { if (run && !run.result) answer(false); };
  window.fqNext = () => { run.i++; run.result = ''; run.pick = -1; run.said = ''; if (run.i >= run.steps.length) { if (run.mode === 'step') run.past = pastFinish(run.g, run.words.length - run.missed.size, run.words.length); touchStreak(); save(); } render(); window.scrollTo(0, 0); voice(); };
  window.fqQuit = () => { stopSpeak(); const g = run?.g; run = null; go(g === MUCH ? 'muchmany' : /^The past/.test(g) ? 'past8' : 'famquiz'); };
  const back = item => { const r = rec(item); if (!r) return ''; const d = Math.round((new Date(r.due).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / DAY); return !r.interval ? 'again soon' : d < 1 ? 'today' : d === 1 ? 'tomorrow' : d < 60 ? `in ${d} days` : `in ${Math.round(d / 30)} months`; };

  VIEWS.famrun = () => {
    if (!run) { setTimeout(() => { if (current === 'famrun' && !run) go('famquiz'); }, 0); return ''; }
    const total = run.steps.length, s = run.steps[run.i], tino = c => `<div class="j-tino" data-tino="${c}"></div>`, top = `<header class="j-stop"><button class="j-round" onclick="fqQuit()" aria-label="Close">${studioIcon('close')}</button><div class="j-line" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${run.i}"><i style="width:${Math.max(4, Math.round((run.i + (run.result ? 1 : 0)) / total * 100))}%"></i></div><b>${Math.min(run.i + 1, total)} of ${total}</b></header>`;
    if (!s) {
      const more = count(run.g), left = more.due + (more.all - more.seen); return `<div class="j-session">${top}<div class="j-ask"><h1>${run.missed.size ? 'Well done!' : 'Perfetto!'}</h1><p class="j-big">${run.words.length - run.missed.size} of ${run.words.length} right at once</p></div><div class="j-sheet">${tino('flip dance')}
        <div class="mw-result">${run.words.map(x => `<p class="${run.missed.has(x.id) ? 'bad' : ''}"><span><b lang="it" data-plain>${esc(x.much ? x.ex : x.it)}</b><small>${esc(x.en)}</small></span><i>${back(x)}</i></p>`).join('')}</div>
        <div class="j-foot">${run.past ? run.past.good ? run.past.next ? `<button class="primary" onclick="pastOpen(${run.past.next.id})">Next: step ${run.past.next.id}</button>` : `<button class="primary" onclick="go('past8')">You did it all!</button>` : `<button class="primary" onclick="pastOpen(${run.past.step.id})">Read step ${run.past.step.id} again</button>` : left ? `<button class="primary" onclick="fqStart(${q(run.g)})">Next quiz</button>` : ''}<button ${run.past || left ? '' : 'class="primary"'} onclick="fqQuit()">Finish</button></div></div></div>`;
    }
    const {item} = s, done = !!run.result, ok = run.result === 'ok', size = t => t.length > 34 ? 'j-big is-long' : 'j-big', hole = (a, w, b) => `<span lang="it">${esc(a)}${done ? `<b>${esc(w)}</b>` : '<span class="fq-gap" role="img" aria-label="missing word">&nbsp;</span>'}${esc(b)}</span>`;
    const pattern = /→/.test(item.g) ? `<p>Remember: ${esc(item.g)}</p>` : '', note = helperExamples[item.id]?.[0], ex = item.ex && !s.hole ? `<p><span lang="it">${esc(item.ex)}</span> ${audioBtn(item.ex)}<br>${esc(item.exEn)}</p>` : '';
    const tip = done ? `<div class="j-tip ${ok ? 'is-ok' : 'is-no'}" aria-live="polite"><h2>${ok ? 'Bravo!' : 'Not this time. It will come again.'}</h2>${item.much ? `<p><span lang="it">${esc(item.ex)}</span> ${audioBtn(item.ex)}</p><p>${esc(item.much.why)}</p>` : `<p><b lang="it">${esc(item.it)}</b> ${audioBtn(forms(item)[0])} = ${esc(item.en)}</p>${item.f ? `<p lang="it" data-plain>${esc(item.f)}</p>` : ''}${!ok || s.kind === 'mean' ? ex + (note && !/^Expresses|^Use /.test(note) ? `<p>${esc(note)}</p>` : pattern) : ''}`}</div>` : '';
    const opts = lang => `<div class="j-options" ${lang ? 'lang="it" data-plain' : ''}>${s.options.map((o, k) => `<button ${done ? 'disabled' : ''} class="${done && o.ok ? 'is-ok' : done && k === run.pick ? 'is-no' : ''}" onclick="fqPick(${k})">${esc(o.t)}</button>`).join('')}</div>${tip}`;
    const writeBox = `<div class="fwt-say"><button class="lp-mic" onclick="fqListen()">🎤 Speak</button><p id="fwtMic" class="lp-hint" role="status"></p><div class="lp-dictate"><input id="fwtSay" lang="it" aria-label="Your answer in Italian" placeholder="Speak or type in Italian" autocomplete="off" autocapitalize="off" enterkeyhint="done" onkeydown="if(event.key==='Enter')fqSaid(this.value)"><button onclick="fqSaid($('fwtSay').value)">Check</button></div></div>`;
    let ask, body, foot = '';
    if (s.kind === 'mean') { ask = `<h1>What does it mean?</h1><p class="${size(item.it)}" lang="it" data-plain>${esc(short(item.it))} ${audioBtn(forms(item)[0])}</p>`; body = opts(false); }
    else if (s.kind === 'hear') { ask = `<h1>What do you hear?</h1><button class="fwt-play" onclick="speak(${q(forms(item)[0])})" aria-label="Play the word">${studioIcon('sound')}</button>`; body = opts(false); }
    else if (s.kind === 'pick') { ask = `<h1>Choose the Italian</h1><p class="${size(short(item.en))}">${esc(item.en)}</p>`; body = opts(true); }
    else if (s.kind === 'gap') { ask = `<h1>Complete the sentence</h1><p class="${size(s.hole.full)}" data-plain>${hole(s.hole.before, s.hole.word, s.hole.after)}</p><p class="fwt-en">${esc(s.hole.en)}</p>`; body = opts(true); }
    else if (s.kind === 'much' && item.much.mean) { ask = `<h1>What does it mean?</h1><p class="${size(item.ex)}" lang="it" data-plain>${esc(item.ex)} ${audioBtn(item.ex)}</p>`; body = opts(false); }
    else if (s.kind === 'fill') { const [a, b] = item.much.text.replace(/ ([.,?])/, '$1').split('___'); ask = `<h1>Write the missing words</h1><p class="${size(item.ex)}" data-plain>${hole(a, item.it, b)}</p><p class="fwt-en">${esc(item.en)}</p>`; body = done ? tip : writeBox; }
    else if (s.kind === 'much') { const [a, b] = item.much.text.replace(/ ([.,?])/, '$1').split('___'); ask = `<h1>Complete the sentence</h1><p class="${size(item.ex)}" data-plain>${hole(a, item.it, b)}</p><p class="fwt-en">${esc(item.en)}</p>`; body = opts(true); }
    else { ask = `<h1>Write it or say it in Italian</h1><p class="${size(short(item.en))}">${esc(item.en)}</p>`; body = done ? tip : `<div class="fwt-say"><button class="lp-mic" onclick="fqListen()">🎤 Speak</button><p id="fwtMic" class="lp-hint" role="status"></p><div class="lp-dictate"><input id="fwtSay" lang="it" aria-label="The Italian word" placeholder="Speak or type in Italian" autocomplete="off" autocapitalize="off" enterkeyhint="done" onkeydown="if(event.key==='Enter')fqSaid(this.value)"><button onclick="fqSaid($('fwtSay').value)">Check</button></div></div>`; }
    foot = done ? '<button class="primary" onclick="fqNext()">Continue</button>' : '<button onclick="fqUnknown()">I don’t know</button>';
    return `<div class="j-session fwt mw-run">${top}<div class="j-ask">${ask}<small class="fq-cat">${esc(item.g)}</small></div><div class="j-sheet">${tino(done ? (window.motion?.mood(ok, run.i) || 'idle') + ' idle' : s.kind === 'hear' ? 'listen' : 'idle')}${body}<div class="j-foot">${foot}</div></div></div>`;
  };

  /* ---------- The page ---------- */
  VIEWS.famquiz = () => {
    const c = count(''), groups = [MUCH, endingName, ...(all().some(x => x.past && rec(x)) ? ['The past'] : []), ...familyGroups.slice(1)].map(g => [g, count(g)]).sort((a, b) => (b[1].due > 0) - (a[1].due > 0) || (b[0] === MUCH) - (a[0] === MUCH) || (b[0] === endingName) - (a[0] === endingName));
    return `<section class="l-hero mw-hero fq-top"><p role="heading" aria-level="1">Word quiz</p><h2>${c.due ? `${c.due} ${c.due === 1 ? 'word' : 'words'} to repeat` : c.seen ? 'Nothing to repeat now' : 'Learn, forget less'}</h2><div class="l-tino" data-tino="${c.due ? 'cheer idle' : 'wave idle'}"><span class="t-shade"></span></div><button class="l-go" onclick="fqStart()">${c.due ? 'Repeat now' : c.seen < c.all ? 'Learn new words' : 'Practise'}</button></section>
      <div class="fq-nums"><div><b>${c.seen}</b><span>started</span></div><div><b>${c.known}</b><span>known well</span></div><div><b>${c.all}</b><span>all</span></div></div>
      ${c.hard ? `<section class="mw-hard"><div><h2>${c.hard} hard ${c.hard === 1 ? 'word' : 'words'}</h2><p>You missed ${c.hard === 1 ? 'it' : 'these'} before.</p></div><button onclick="fqStart('', 'hard')">Practise</button></section>` : ''}
      <h2 class="j-h">Choose a category</h2><div class="fq-cats">${groups.map(([g, n]) => `<button onclick="fqStart(${q(g)})"><i aria-hidden="true">${g === MUCH ? '⚖️' : g === endingName ? '👫' : familyIcons[g] || '🔤'}</i><span><b>${esc(g)}</b><small>${n.seen ? `${n.seen} of ${n.all} started, ${n.known} known well` : `${n.all} ${g === MUCH || g === endingName ? 'sentences' : 'words'}`}</small><span class="fq-bar"><span style="width:${Math.round((n.seen + n.known) / 2 / n.all * 100)}%"></span></span></span>${n.due ? `<em>${n.due}<span class="sr-only"> to repeat</span></em>` : '<span></span>'}</button>`).join('')}</div>
      <section class="card"><h2>How it works</h2><p>A word you know comes back later: after a few days, then weeks, then months. A word you miss comes back in the same quiz, and again soon.</p><p>“Known well” means you still remember it after two weeks.</p></section>`;
  };
  PAGES.push({id: 'famquiz', label: 'Word quiz', icon: ''}, {id: 'famrun', label: 'Word quiz', icon: ''});

  /* ---------- Doors: Home, Words, Vocabulary families ---------- */
  const door = (c, text) => `<button class="mw-door fq-door" onclick="${c.due ? 'fqStart()' : "go('famquiz')"}"><img src="./tino/icons/quiz.webp" alt="" width="64" height="64"><span><b>Word quiz</b><small>${text}</small></span></button>`;
  const words8 = VIEWS.words8; VIEWS.words8 = () => { const c = count(''); return words8().replace('<button class="mw-door"', door({due: 0}, c.due ? `${c.due} to repeat now` : c.seen ? `${c.seen} started, nothing to repeat now` : `${c.all} words, they come back until you know them`) + '<button class="mw-door"'); };
  const home = VIEWS.home6; VIEWS.home6 = () => { const html = home(), c = count(''); return html.includes('l-home') ? html.replace('<button class="l-card l-talk"', door(c, c.due ? `${c.due} ${c.due === 1 ? 'word' : 'words'} to repeat today` : c.seen ? 'Nothing to repeat. Learn new words?' : 'Learn words and keep them') + '<button class="l-card l-talk"') : html; };
  const families = VIEWS.families; VIEWS.families = () => { const c = count(''); return door({due: 0}, c.due ? `${c.due} to repeat now` : 'Practise all these words') + families(); };
  const markup = familyMarkup; familyMarkup = () => (familyFilter !== 'All' ? `<button class="mu-go fq-this" onclick="fqStart(familyFilter)">Quiz: ${esc(familyFilter)}</button>` : '') + markup();

  window.famQuiz = {get run() { return run; }, count, all, gap, make, others, reset() { items = null; },
    /* Words that were started here are also in My words. */
    studied: () => all().filter(x => !x.much && rec(x)).map(x => ({it: forms(x)[0], en: x.en, ex: x.ex, exEn: x.exEn, rec: rec(x), plan: bad => plan(x, bad)}))};
})();
