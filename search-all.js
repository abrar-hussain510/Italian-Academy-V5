'use strict';

/* The search at the top finds every word and sentence of the app, in English or Italian, and opens it at the right place. Loaded last. */
(function () {
  const oldIndex = searchIndex, oldOpen = globalOpen;
  /* Open a page, then show and mark the text there. */
  function openAt(page, text, setup) {
    if (setup) setup();
    if (current === page) render(); else go(page);
    setTimeout(() => {
      const want = searchNorm(text), spot = [...document.querySelectorAll('#page [lang="it"]')].find(item => searchNorm(item.textContent) === want);
      if (!spot) return;
      for (let box = spot.parentElement; box && box.id !== 'page'; box = box.parentElement) if (box.tagName === 'DETAILS') box.open = true;
      const row = spot.closest('.pp-row, .nt-line, .hw-row') || spot;
      row.scrollIntoView({block: 'center'}); row.classList.add('found');
      setTimeout(() => row.classList.remove('found'), 2600);
    }, 60);
  }
  searchIndex = function () {
    const rows = oldIndex(), add = (it, en, detail, page, run, more = '', art = '') => { if (it && en) rows.push({it: String(it), en: String(en), detail, page, run, more, art}); };
    (window.wordBooks || []).forEach(({book, all, S}) => all.forEach(row => {
      const open = () => openAt(book.page, row.it, () => { S.part = row.part; S.query = ''; }), art = ['body', 'muscles', 'exercises'].includes(row.part) && row.part !== 'body' ? '' : pic(row.it, book.scope);
      add(row.it, row.en, book.title, book.page, open, row.extraEn ? '' : row.extra, art);
      if (row.extraEn) add(row.extra, row.extraEn, `${book.title}: ${row.it}`, book.page, open);
    }));
    const native = nativeTalkData;
    native.scenes.forEach(scene => {
      add(scene.it, scene.en, `Conversation, ${scene.level}`, 'daily4', () => ntOpen(scene.id), scene.topic, pic('place/' + scene.topic));
      scene.lines.forEach(line => add(line.it, line.en, `Conversation: ${scene.it}`, 'nativescene', () => { ntOpen(scene.id); openAt('nativescene', line.it); }));
      scene.words.forEach(([it, en]) => add(it, en, `Conversation: ${scene.it}`, 'nativescene', () => { ntOpen(scene.id); openAt('nativescene', it); }));
    });
    native.pairs.forEach(pair => { add(pair.q, pair.qen, 'Quick answers', 'nativeqa', () => nqOpen(pair)); add(pair.a, pair.aen, 'Quick answers', 'nativeqa', () => nqOpen(pair)); });
    native.words.forEach(group => group.rows.forEach(([it, en, ex, exEn]) => { const open = () => openAt('nativewords', it); add(it, en, 'Short words', 'nativewords', open); add(ex, exEn, 'Short words', 'nativewords', open); }));
    (window.FAMILY_FIND || []).forEach(talk => { const open = () => familyOpen(talk.id); add(talk.it, talk.en, `Long talk, ${talk.level}`, 'family7', open); talk.lines.forEach(([it, en]) => add(it, en, `Long talk: ${talk.it}`, 'family7', open)); (talk.verbs || []).forEach(v => add(v[0], v[1], `Verb: ${v[2]}, ${v[3]}, ${v[4]}`, 'family7', open)); });
    const preps = prepositionData;
    (window.FAMILY_ACTS || []).forEach((act, i) => { const open = () => familyOpen(`film-${i}`); add(act.it, act.en, 'Action video', 'family7', open); act.lines.forEach(([it, en]) => add(it, en, `Action video: ${act.it}`, 'family7', open)); });
    [...preps.GROUPS.map(group => group.rows), ...preps.MORE.map(part => part[1]), ...preps.VERB_PREPS.map(part => part[1])].flat().forEach(row => { const open = () => openAt('prepositions', row.phrase); add(row.phrase, row.en, 'Prepositions', 'prepositions', open); add(row.it, row.itEn, 'Prepositions', 'prepositions', open); });
    helpersData.PREPS.forEach(prep => prep.rows.forEach(([form, article, noun, it, en]) => { add(form, `${prep.en.split(' · ')[0]} the (${prep.id} + ${article})`, 'Helping words', 'helpers', () => openAt('helpers', it)); add(it, en, 'Helping words', 'helpers', () => openAt('helpers', it)); }));
    pronounData.items.forEach(item => add(item.it, item.en, 'Pronouns', 'pronouns', () => openAt('pronouns', item.it), item.form));
    lessonWorkshops.forEach((lesson, id) => {
      const title = `Lesson ${LESSONS[id]?.level || ''}: ${LESSONS[id]?.title || ''}`, open = () => openChallengeLesson(id);
      (lesson.words || []).forEach(row => { add(row[0], row[3], title, 'course5', open, row[2]); add(row[4], row[5], title, 'course5', open); });
      (lesson.dialogue || []).forEach(row => add(row[1], row[2], title, 'course5', open));
      (lesson.patterns || []).forEach(row => add(row[0], row[1], title, 'course5', open));
    });
    const seen = new Set();
    return rows.filter(row => { const key = `${row.it}|${row.en}|${row.page}`; if (seen.has(key)) return false; seen.add(key); return true; }).map(prepare);
  };
  /* Meanings are compared one by one, so "belt" finds "weightlifting belt" and "bar" finds "barbell, bar". */
  function prepare(row) {
    const it = searchNorm(row.it), bare = it.replace(/^(il|lo|la|i|gli|le|l|un|uno|una) (?=.)/, '');
    row.names = [it, bare, ...String(row.en).split(/[,;(/=·]/).map(text => searchNorm(text).replace(/^(the|a|an|to) (?=.)/, ''))].filter(Boolean);
    row.text = ` ${it} ${searchNorm(row.en)} `; row.wide = `${row.text}${searchNorm(row.more)} ${searchNorm(row.detail)} `;
    return row;
  }
  function score(row, q, words) {
    if (row.names.includes(q)) return 100;
    if (row.names.some(name => name.startsWith(q + ' ') || name.endsWith(' ' + q))) return 85;
    if (row.text.includes(` ${q} `)) return 70;
    if (row.text.includes(' ' + q)) return 55;
    if (words.length > 1 && words.every(word => row.wide.includes(' ' + word))) return 45;
    if (q.length > 3 && row.text.includes(q)) return 30;
    return row.wide.includes(` ${q}`) ? 20 : 0;
  }
  globalSearch = function () {
    const out = $('globalResults'), q = searchNorm($('globalQuery').value).replace(/^(the|a|an|to) (?=.)/, '');
    out.hidden = !q;
    if (!q) { out.innerHTML = ''; return; }
    if (!globalIndex) globalIndex = searchIndex();
    const words = q.split(' '), hits = [];
    for (const row of globalIndex) { const points = score(row, q, words); if (points) hits.push([points - (row.vi !== undefined && row.ti !== undefined && row.detail !== 'Infinitive' ? 8 : 0) - Math.min(row.it.length, 60) / 12, row]); }
    hits.sort((x, y) => y[0] - x[0]);
    globalHits = hits.slice(0, 60).map(hit => hit[1]);
    const whole = $('globalQuery').value.trim(), ask = whole.split(/\s+/).length > 2 ? `<button class="sa-tr" onclick="trOpen($('globalQuery').value)"><b>Translate this sentence</b><span>${esc(whole)}</span></button>` : '';
    out.innerHTML = ask + (hits.length ? `<p class="muted">${hits.length > 60 ? `${hits.length} results, the best 60 first` : `${hits.length} result${hits.length > 1 ? 's' : ''}`}. Tap one to open it.</p><div class="sa-list">${globalHits.map((row, i) => `<div class="sa-row"><button onclick="globalOpen(${i})">${row.art ? `<em class="pic-tile">${row.art}</em>` : ''}<span><b lang="it">${esc(row.art ? '' : row.em || '')} ${esc(row.it)}</b><span class="sa-en">${esc(row.en)}</span><small>${esc(row.detail || PAGES.find(page => page.id === row.page)?.label || '')}</small></span></button>${audioBtn(row.it)}</div>`).join('')}</div>`
      : '<p>Nothing found. Try one word, in English or Italian.</p>');
  };
  globalOpen = function (index) {
    const row = globalHits[index];
    if (!row) return;
    if (!row.run) return oldOpen(index);
    $('globalResults').hidden = true; jSearch(false); row.run();
  };
  $('globalQuery').placeholder = 'Search in English or Italian';
  window.searchAll = {score, prepare};
})();
