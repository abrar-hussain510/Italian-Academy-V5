'use strict';

/* Daily word trainer. New words are met with picture and sound, then asked three ways: hear it, choose it, say it.
   A word comes back after 1, 3, 7, 14, 30 and 60 days. A wrong answer brings it back in the same session and starts it again tomorrow. */
(function () {
  const GAPS = [1, 3, 7, 14, 30, 60], KNOWN = 4;
  const books = () => window.wordBooks || [];
  const idOf = (book, row) => `${book.scope}|${row.it}`;
  const icon = {farm: 'Farm work', gym: 'Gym', tools: 'Warehouse', home: 'Home', market: 'Supermarket', doctor: 'Doctor'};
  const names = {farm: 'Farm', gym: 'Gym', tools: 'Tools', home: 'Home', market: 'Food', doctor: 'Doctor'};
  function store() {
    if (!state.fast || typeof state.fast !== 'object') state.fast = {};
    const fast = state.fast;
    if (!fast.words || typeof fast.words !== 'object') fast.words = {};
    if (!Array.isArray(fast.topics) || !fast.topics.length) fast.topics = ['farm'];
    if (![4, 8, 12].includes(fast.pace)) fast.pace = 8;
    if (fast.day !== jDay()) { fast.day = jDay(); fast.fresh = 0; }
    return fast;
  }
  /* Take words from every part of a topic in turn, so each day mixes objects, jobs, safety and phrases. */
  function mixed(book, all) {
    const parts = book.parts.map(part => all.filter(row => row.part === part.id)), out = [];
    for (let k = 0; parts.some(list => k < list.length); k++) parts.forEach(list => { if (list[k]) out.push(list[k]); });
    return out;
  }
  const entry = (item, row) => ({id: idOf(item.book, row), row, book: item.book, all: item.all});
  function waiting(now = Date.now()) {
    const words = store().words;
    return books().flatMap(item => item.all.filter(row => words[idOf(item.book, row)]?.due <= now).map(row => entry(item, row))).sort((x, y) => words[x.id].due - words[y.id].due);
  }
  function fresh(count) {
    const fast = store(), lists = fast.topics.map(topic => books().find(item => item.book.scope === topic)).filter(Boolean).map(item => mixed(item.book, item.all).filter(row => !fast.words[idOf(item.book, row)]).map(row => entry(item, row))), out = [];
    for (let k = 0; out.length < count && lists.some(list => k < list.length); k++) lists.forEach(list => { if (list[k] && out.length < count) out.push(list[k]); });
    return out;
  }
  const counts = () => { const list = Object.values(store().words); return {met: list.length, known: list.filter(word => word.box >= KNOWN).length}; };
  const left = () => Math.max(0, store().pace - store().fresh);
  const meaning = row => row.en.split(' (')[0];

  /* ---------- Building a session ---------- */
  function choices(word) {
    const same = word.book.parts.find(part => part.id === word.row.part), near = same.groups.find(group => group.rows.includes(word.row)).rows;
    const used = new Set([meaning(word.row)]);
    const others = [...shuffle(near), ...shuffle(same.rows)].filter(row => !used.has(meaning(row)) && row.it !== word.row.it && used.add(meaning(row))).slice(0, 3);
    return shuffle([word.row, ...others]);
  }
  const art = word => pic(word.row.it, word.book.scope) ? `<span class="pic-tile">${pic(word.row.it, word.book.scope)}</span>` : ['exercises', 'muscles'].includes(word.row.part) ? muscleMap(word.row.part === 'muscles' ? word.row.it : word.row.extra) : '';
  const step = (kind, word, isNew) => ({kind, word, isNew, options: kind === 'hear' || kind === 'pick' ? choices(word) : null});
  let run = null;
  window.fwtStart = extra => {
    const due = waiting().slice(0, 20), words = fresh(extra ? store().pace : left()), steps = [];
    due.forEach(word => steps.push(step(['hear', 'pick', 'say'][Math.min(2, Math.max(0, store().words[word.id].box - 1))], word, false)));
    /* New words in groups of four: meet, hear, choose, say. */
    for (let k = 0; k < words.length; k += 4) {
      const group = words.slice(k, k + 4);
      ['meet', 'hear', 'pick', 'say'].forEach(kind => (kind === 'meet' ? group : shuffle(group)).forEach(word => steps.push(step(kind, word, true))));
    }
    if (!steps.length) { toast('No words left here. Choose another topic.'); go('fastwords'); return; }
    run = {steps, i: 0, right: 0, wrong: 0, missed: new Set(), result: '', pick: -1, heard: '', silent: false, total: words.length, due: due.length};
    if (current === 'fastrun') render(); else go('fastrun');
    window.scrollTo(0, 0); voice();
  };
  function voice() { const now = run?.steps[run.i]; if (now && (now.kind === 'meet' || now.kind === 'hear')) speak(now.word.row.it); }
  /* Each review and each finished new word gets its next date once. */
  const plan = (word, isNew) => dated(word.id, isNew, run.missed.has(word.id));
  function dated(id, isNew, bad) {
    const words = store().words, old = words[id];
    const box = bad ? 1 : isNew ? 1 : Math.min(GAPS.length, (old?.box || 0) + 1);
    /* A new or missed word returns tomorrow; after that the memory model decides (memory.js). */
    const next = memoryNext(old, !bad, old?.s ? undefined : old?.box ? GAPS[Math.min(GAPS.length, old.box) - 1] : 0), wait = bad || isNew ? 1 : next.interval;
    words[id] = {...next, interval: wait, box, due: new Date(jDay() + 'T00:00').getTime() + wait * 864e5};
    if (isNew) store().fresh += 1;
    save();
  }
  function answer(right) {
    const now = run.steps[run.i], id = now.word.id;
    run.result = right ? 'ok' : 'no'; run[right ? 'right' : 'wrong'] += 1;
    if (right) addXP(now.kind === 'say' ? 3 : 2);
    else { run.missed.add(id); run.steps.splice(Math.min(run.steps.length, run.i + 4), 0, {...step(now.kind === 'say' ? 'pick' : now.kind, now.word, now.isNew), again: true}); }
    const later = run.steps.slice(run.i + 1).some(item => item.word.id === id);
    if (!later) plan(now.word, now.isNew);
    render(); if (now.kind !== 'say' || !right) speak(now.word.row.it);
  }
  window.fwtPick = k => { const now = run?.steps[run.i]; if (!now || run.result) return; run.pick = k; answer(now.options[k] === now.word.row); };
  const bare = text => text.replace(/^(il|lo|la|i|gli|le|un|uno|una)\s|^l’/i, '');
  window.fwtSpoken = (heard, alternatives = [heard]) => {
    const now = run?.steps[run.i], status = $('fwtMic'), field = $('fwtSay');
    if (!now || now.kind !== 'say' || run.result || !heard.trim()) return;
    const it = now.word.row.it;
    if (alternatives.some(item => nativeTalkData.matches(it, item) || nativeTalkData.matches(bare(it), item))) { run.heard = heard; answer(true); return; }
    if (status) status.textContent = `Not accepted yet. You said “${heard}”. Try again, or tap “I don’t know”.`;
    if (field) field.value = '';
  };
  window.fwtListen = () => lpListen('it-IT', 'fwtMic', (heard, alternatives) => fwtSpoken(heard, alternatives), 'fwtSay');
  window.fwtUnknown = () => { if (run && !run.result) answer(false); };
  /* No speaking now (bus, work): the same words are asked as a choice. */
  window.fwtSilent = () => { run.silent = true; run.steps = run.steps.map((item, k) => k >= run.i && item.kind === 'say' ? {...step('pick', item.word, item.isNew), again: item.again} : item); render(); };
  window.fwtNext = () => {
    run.i += 1; run.result = ''; run.pick = -1; run.heard = '';
    if (run.silent) { const now = run.steps[run.i]; if (now?.kind === 'say') run.steps[run.i] = step('pick', now.word, now.isNew); }
    if (run.i >= run.steps.length) { touchStreak(); save(); }
    render(); window.scrollTo(0, 0); voice();
  };
  window.fwtQuit = () => { stopSpeak(); if (trail5.length) back5(); else go('home6'); };

  /* ---------- Session screen ---------- */
  const example = row => row.extraEn ? `<p class="pp-ex"><i lang="it">${esc(row.extra)}</i> ${audioBtn(row.extra)}<br><span class="muted">${esc(row.extraEn)}</span></p>` : row.extra && row.part === 'body' ? `<p class="pp-ex"><span class="muted">Plural:</span> <span lang="it">${esc(row.extra)}</span> ${audioBtn(row.extra)}</p>` : '';
  const runView = () => {
    if (!run) { setTimeout(() => { if (current === 'fastrun' && !run) go('fastwords'); }, 0); return ''; }
    const total = run.steps.length, now = run.steps[run.i];
    const top = `<header class="j-stop"><button class="j-round" onclick="fwtQuit()" aria-label="Close">${studioIcon('close')}</button><div class="j-line" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${run.i}"><i style="width:${Math.max(4, Math.round((run.i + (run.result ? 1 : 0)) / total * 100))}%"></i></div><b>${Math.min(run.i + 1, total)} of ${total}</b></header>`;
    if (!now) {
      const {met, known} = counts(), topic = store().topics[0];
      return `<div class="j-session">${top}<div class="j-ask"><h1>${run.wrong ? 'Well done!' : 'Perfetto!'}</h1><p class="j-big">${run.total ? `${run.total} new words` : `${run.due} words reviewed`}</p></div><div class="j-sheet">${jRabbit(false)}
        <p>You have met <b>${met}</b> words and <b>${known}</b> are in your long memory. ${run.missed.size ? `${run.missed.size === 1 ? 'The one you missed comes' : `The ${run.missed.size} you missed come`} back tomorrow.` : 'They come back tomorrow, then less and less often.'}</p>
        <div class="j-foot"><button class="primary" onclick="nativeTalkData.S.place='${icon[topic]}';nativeTalkData.S.level='Mix';go('daily4')">Now use them in a conversation</button><button onclick="fwtStart(true)">${store().pace} more words</button><button onclick="fwtQuit()">Finish</button></div></div></div>`;
    }
    const row = now.word.row, done = !!run.result, big = art(now.word);
    let ask, body, foot;
    if (now.kind === 'meet') {
      ask = `<h1>New word</h1>${big ? `<div class="pic-big">${big}</div>` : ''}<p class="j-big" lang="it">${esc(row.it)} ${audioBtn(row.it)}</p><p class="fwt-en">${esc(row.en)}</p>`;
      body = `<div class="fwt-ex">${example(row)}<p class="muted">Say it out loud once.</p></div>`; foot = '<button class="primary" onclick="fwtNext()">Continue</button>';
    } else {
      const note = done ? `<div class="j-tip ${run.result === 'ok' ? 'is-ok' : 'is-no'}" aria-live="polite"><h2>${run.result === 'ok' ? 'Bravo!' : 'Not this time. You will see it again.'}</h2><p><b lang="it">${esc(row.it)}</b> ${audioBtn(row.it)} = ${esc(row.en)}</p>${run.result === 'no' ? example(row) : ''}</div>` : '';
      if (now.kind === 'hear') {
        const pictures = now.options.every(item => pic(item.it, now.word.book.scope)) && new Set(now.options.map(item => pic(item.it, now.word.book.scope))).size === 4;
        ask = `<h1>What do you hear?</h1><button class="fwt-play" onclick="speak(${esc(JSON.stringify(row.it))})" aria-label="Play the word">${studioIcon('sound')}</button>`;
        body = `<div class="j-options ${pictures ? 'fwt-pics' : ''}">${now.options.map((item, k) => `<button ${done ? 'disabled' : ''} class="${done && item === row ? 'is-ok' : done && k === run.pick ? 'is-no' : ''}" onclick="fwtPick(${k})">${pictures ? `<span class="pic-tile">${pic(item.it, now.word.book.scope)}</span>` : ''}${esc(meaning(item))}</button>`).join('')}</div>${note}`;
      } else if (now.kind === 'pick') {
        ask = `<h1>Choose the Italian</h1>${big ? `<div class="pic-big">${big}</div>` : ''}<p class="j-big">${esc(row.en)}</p>`;
        body = `<div class="j-options" lang="it">${now.options.map((item, k) => `<button ${done ? 'disabled' : ''} class="${done && item === row ? 'is-ok' : done && k === run.pick ? 'is-no' : ''}" onclick="fwtPick(${k})">${esc(item.it)}</button>`).join('')}</div>${note}`;
      } else {
        ask = `<h1>Say it in Italian</h1>${big ? `<div class="pic-big">${big}</div>` : ''}<p class="j-big">${esc(row.en)}</p>`;
        body = done ? note : `<div class="fwt-say"><button class="lp-mic" onclick="fwtListen()">🎤 Speak</button><p id="fwtMic" class="lp-hint" role="status"></p><div class="lp-dictate"><input id="fwtSay" lang="it" aria-label="The Italian word" placeholder="Speak or type in Italian" autocomplete="off" onkeydown="if(event.key==='Enter')fwtSpoken(this.value)"><button onclick="fwtSpoken($('fwtSay').value)">Check</button></div></div>`;
      }
      foot = done ? '<button class="primary" onclick="fwtNext()">Continue</button>' : now.kind === 'say' ? '<button onclick="fwtUnknown()">I don’t know</button><button onclick="fwtSilent()">I can’t speak now</button>' : '';
    }
    return `<div class="j-session fwt">${top}<div class="j-ask">${ask}</div><div class="j-sheet">${body}<div class="j-foot">${foot}</div></div></div>`;
  };

  /* ---------- Topic and speed ---------- */
  window.fwtTopic = topic => { const fast = store(); fast.topics = fast.topics.includes(topic) ? fast.topics.filter(item => item !== topic) : [...fast.topics, topic]; if (!fast.topics.length) fast.topics = [topic]; save(); render(); };
  window.fwtPace = pace => { store().pace = pace; save(); render(); };
  const bar = (part, whole) => `<div class="j-line"><i style="width:${whole ? Math.round(part / whole * 100) : 0}%"></i></div>`;
  const homeView = () => {
    const fast = store(), due = waiting().length, {met, known} = counts();
    return `<section class="hero4"><h1>Learn words fast</h1><p>See it, hear it, say it. Each word comes back just before you forget it.</p><small>${met} words met · ${known} in long memory</small></section>
      <button class="primary fwt-go" onclick="fwtStart(${left() || due ? '' : 'true'})">${left() || due ? `Start: ${[left() && `${left()} new`, due && `${due} to review`].filter(Boolean).join(', ')}` : `Done for today. ${fast.pace} more`}</button>
      <h2 class="j-h">What do you need now?</h2><p class="muted">New words come from the topics you choose.</p>
      <div class="fwt-topics">${books().map(({book, all}) => { const on = fast.topics.includes(book.scope), seen = all.filter(row => fast.words[idOf(book, row)]).length; return `<button aria-pressed="${on}" class="${on ? 'active' : ''}" onclick="fwtTopic('${book.scope}')"><span class="pic-tile">${pic(book.scope === 'tools' ? 'il martello' : 'place/' + icon[book.scope])}</span><b>${names[book.scope]}</b><small>${seen} of ${all.length}</small>${bar(seen, all.length)}</button>`; }).join('')}</div>
      <h2 class="j-h">How fast?</h2><div class="nt-levels" role="group" aria-label="New words a day">${[[4, 'Easy'], [8, 'Normal'], [12, 'Fast']].map(([pace, name]) => `<button aria-pressed="${pace === fast.pace}" class="${pace === fast.pace ? 'active' : ''}" onclick="fwtPace(${pace})">${name}: ${pace}</button>`).join('')}</div>
      <p class="muted">New words a day. ${fast.pace} a day is about ${fast.pace * 30} words in a month. If the reviews feel too many, choose a slower speed.</p>`;
  };
  VIEWS.fastwords = homeView; VIEWS.fastrun = runView;

  /* ---------- Home card ---------- */
  const card = () => {
    const fast = store(), due = waiting().length, fresh = left(), {met} = counts();
    return `<section class="fwt-card"><div><h2>${fresh || due ? 'Today’s words' : 'Words done today'}</h2><p>${fresh || due ? [fresh && `${fresh} new`, due && `${due} to review`].filter(Boolean).join(' · ') : `${met} words met so far`}</p><button onclick="go('fastwords')">${fast.topics.map(topic => names[topic]).join(', ')} · change</button></div>
      <button class="j-start" onclick="fwtStart(${fresh || due ? '' : 'true'})">${fresh || due ? 'Start' : 'More'}</button></section>`;
  };
  const oldHome = VIEWS.home6;
  VIEWS.home6 = () => oldHome().replace('<div class="j-side">', `<div class="j-side">${card()}`);
  const oldPractise = VIEWS.practise7;
  VIEWS.practise7 = () => card() + oldPractise();
  /* For "My words": every word met here, with its record, and a way to give it its next date. */
  const all = () => { const words = store().words; return books().flatMap(item => item.all.filter(row => words[idOf(item.book, row)]).map(row => ({id: idOf(item.book, row), row, scope: item.book.scope, rec: words[idOf(item.book, row)]}))); };
  const planned = (id, bad) => dated(id, false, bad);
  window.fastData = {store, waiting, fresh, counts, all, plan: planned, get run() { return run; }};
})();
