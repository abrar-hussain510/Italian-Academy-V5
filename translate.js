/* Translate-to-Italian drills: English sentences taken from each lesson's own examples, so they only use words taught in that lesson. */
(function () {
  const strip = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘`']/g, "'").replace(/[.,;:!?¿¡“”"«»()]/g, ' ').replace(/\s+/g, ' ').trim();
  const SUBJ = /^(io|tu|lui|lei|noi|voi|loro) /;
  const noSubj = t => strip(t).replace(SUBJ, '');
  const toks = t => strip(t).split(' ').filter(Boolean);
  const ok = t => typeof t === 'string' && t.trim();
  function pool(lesson) {
    const out = [], seen = new Set();
    const add = (it, en) => {
      if (!ok(it) || !ok(en)) return;
      if (/[“”"«»]/.test(it)) return;
      const n = toks(it).length;
      if (n < 2 || n > 12) return;
      const key = strip(it);
      if (seen.has(key)) return;
      seen.add(key); out.push([it.trim(), en.trim()]);
    };
    (lesson.words || []).forEach(r => add(r[4], r[5]));      // sentences built on the lesson's own words first
    (lesson.patterns || []).forEach(([it, en]) => add(it, en));
    (lesson.dialogue || []).forEach(([, it, en]) => add(it, en));
    (lesson.registers || []).forEach(([, it, en]) => add(it, en));
    return out;
  }
  // lesson vocabulary that appears in the sentence → shown as a help list
  function helpFor(lesson, it) {
    const s = ' ' + strip(it) + ' ', hits = [], seen = new Set();
    (lesson.words || []).forEach(r => {
      const head = strip(r[0]).replace(/^(il|lo|la|l'|i|gli|le|un|uno|una|un') ?/, '');
      const full = strip(r[0]);
      if (!head || seen.has(full)) return;
      if (s.includes(' ' + head + ' ') || s.includes(' ' + full + ' ') || s.includes(' ' + head + "'")) { seen.add(full); hits.push([r[0], r[3]]); }
    });
    return hits.slice(0, 6);
  }
  function render(items, helpFn, intro) {
    if (!items.length) return '';
    return `<h3>Translate into Italian</h3><p class="lp-hint">${intro}</p>` +
      items.map(([it, en], k) => {
        const help = helpFn(it);
        return `<div class="tr-ex" data-it="${esc(it)}">
          <p class="tr-en"><span class="tr-n">${k + 1}</span> ${esc(en)}</p>
          ${help.length ? `<details class="tr-help"><summary>Help words</summary><p>${help.map(([w, t]) => `<span class="tr-w" lang="it"><b>${esc(w)}</b> = ${esc(t)}</span>`).join(' ')}</p></details>` : ''}
          <input type="text" class="tr-in" lang="it" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Write in Italian…" aria-label="Your Italian translation">
          <div class="wo-actions"><button type="button" data-tr="check">Check</button> <button type="button" data-tr="show">Show answer</button></div>
          <p class="tr-msg" aria-live="polite"></p></div>`;
      }).join('');
  }
  window.translateBlock = function (lesson) {
    return render(pool(lesson).slice(0, 6), it => helpFor(lesson, it),
      'Read the English, write it in Italian, then tap Check. The sentences only use words from this lesson. Use the help words if you get stuck.');
  };
  // Short units: the unit's example sentence, then its vocabulary phrases.
  window.translateStubBlock = function (lesson) {
    const items = [];
    if (ok(lesson.it) && ok(lesson.en)) items.push([lesson.it, lesson.en]);
    (lesson.vocab || []).forEach(v => { if (ok(v.it) && ok(v.en)) items.push([v.it, v.en]); });
    const vocab = lesson.vocab || [];
    return render(items.slice(0, 6), it => {
      const s = ' ' + strip(it) + ' ';
      return vocab.filter(v => v.it !== it && s.includes(' ' + strip(v.it) + ' ')).map(v => [v.it, v.en]).slice(0, 5);
    }, 'Read the English and write it in Italian, then tap Check. These come from this lesson’s example and vocabulary.');
  };
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-tr]');
    if (!b) return;
    const ex = b.closest('.tr-ex'); if (!ex) return;
    const inp = ex.querySelector('.tr-in'), msg = ex.querySelector('.tr-msg'), it = ex.dataset.it;
    const ans = `<span lang="it"><b>${esc(it)}</b></span> ${audioBtn(it)}`;
    if (b.dataset.tr === 'show') { msg.className = 'tr-msg'; msg.innerHTML = `Answer: ${ans}`; return; }
    const mine = inp.value;
    if (!mine.trim()) { msg.className = 'tr-msg tr-bad'; msg.textContent = 'Write your translation first.'; return; }
    if (strip(mine) === strip(it) || noSubj(mine) === noSubj(it)) {
      const exactAccents = mine.trim().toLowerCase().replace(/[.!?]+$/, '') === it.toLowerCase().replace(/[.!?]+$/, '');
      msg.className = 'tr-msg tr-ok';
      msg.innerHTML = `✓ ${exactAccents ? 'Correct!' : 'Correct! Watch the accents and apostrophes:'} ${ans}`;
      return;
    }
    const have = new Set(toks(mine)), want = toks(it);
    const missing = want.filter(w => !have.has(w));
    const extra = toks(mine).filter(w => !want.includes(w));
    msg.className = 'tr-msg tr-bad';
    msg.innerHTML = (missing.length <= 1 && extra.length <= 1 && want.length === toks(mine).length ? 'Very close. ' : 'Not quite. ') +
      (missing.length > 2 ? `${missing.length} words are missing or different. ` :
        (missing.length ? `Missing: <b lang="it">${missing.map(esc).join(', ')}</b>. ` : '') +
        (extra.length ? `Check: <b lang="it">${extra.map(esc).join(', ')}</b>. ` : '')) +
      `Try again, or tap Show answer.`;
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    const inp = e.target.closest && e.target.closest('.tr-in'); if (!inp) return;
    const c = inp.closest('.tr-ex').querySelector('[data-tr="check"]'); if (c) c.click();
  });
})();
