/* Word-order trainer: cheat sheet + tap-to-order drills built from each lesson's own sentences. */
(function () {
  const norm = text => String(text).toLowerCase().replace(/[.,;:!?¿“”"«»]/g, '').replace(/[’']/g, '’').replace(/\s+/g, ' ').trim();
  const tokensOf = text => String(text).trim().replace(/[.!?]+$/, '').split(/\s+/);
  const eligible = it => {
    if (typeof it !== 'string') return false;
    const text = it.trim();
    if (/[“”"«»]/.test(text) || /[.!?]\s+\S/.test(text)) return false;   // one plain sentence only
    const n = tokensOf(text).length;
    return n >= 3 && n <= 9;
  };
  function pool(lesson) {
    const out = [], seen = new Set();
    const add = (it, en) => { if (eligible(it) && !seen.has(norm(it))) { seen.add(norm(it)); out.push([it.trim(), en || '']); } };
    (lesson.patterns || []).forEach(([it, en]) => add(it, en));
    (lesson.words || []).forEach(row => add(row[4], row[5]));
    (lesson.dialogue || []).forEach(([, it, en]) => add(it, en));
    (lesson.registers || []).forEach(([, it, en]) => add(it, en));
    return out;
  }
  function shuffled(tokens) {
    const idx = tokens.map((_, i) => i);
    for (let tries = 0; tries < 8; tries++) {
      for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
      if (idx.some((v, i) => v !== i)) break;
    }
    return idx;
  }
  const CHEAT = `<details class="wo-cheat"><summary>Italian word order: the 7 rules</summary>
    <ol>
      <li><b>Subject + verb + the rest.</b> The subject is often dropped: <i lang="it">(Io) mangio una pizza.</i> = I eat a pizza.</li>
      <li><b>Negative: <i>non</i> goes right before the verb.</b> <i lang="it">Non mangio carne.</i> = I don’t eat meat.</li>
      <li><b>Questions keep the same order.</b> Just raise your voice: <i lang="it">Hai una tessera?</i> Question words go first: <i lang="it">Dove abiti?</i></li>
      <li><b>Small pronouns go before the verb:</b> mi, ti, lo, la, ci. <i lang="it">Mi chiamo Abrar. Lo vedo.</i></li>
      <li><b>Adjective usually after the noun:</b> <i lang="it">una pizza buona</i>. Short common ones (bello, buono, grande, piccolo) can go before.</li>
      <li><b>Place and time are flexible:</b> <i lang="it">Domani vado a Roma.</i> = <i lang="it">Vado a Roma domani.</i></li>
      <li><b>With c’è, place comes first:</b> <i lang="it">Sulla tessera c’è il mio nome.</i> = On the card there is my name.</li>
    </ol></details>`;
  window.wordOrderPool = pool;
  window.wordOrderTokens = tokensOf;
  window.wordOrderBlock = function (lesson) {
    const items = pool(lesson).slice(0, 5);
    let html = `<h3>Word order</h3>${CHEAT}`;
    if (!items.length) return html;
    html += `<p class="lp-hint">Tap the words to build each sentence in the right order. Tap a word in your sentence to take it back.</p>`;
    html += items.map(([it, en]) => {
      const tokens = tokensOf(it);
      const bank = shuffled(tokens).map(i => `<button type="button" class="fx-chip wo-chip" data-wo="add" data-i="${i}">${esc(tokens[i])}</button>`).join('');
      return `<div class="wo-ex" data-tokens="${esc(JSON.stringify(tokens))}" data-it="${esc(it)}" data-en="${esc(en)}">
        <p class="wo-en">${en ? esc(en) : 'Build the sentence'}</p>
        <div class="fx-chips fx-built wo-built" lang="it"></div>
        <div class="fx-chips wo-bank" lang="it">${bank}</div>
        <div class="wo-actions"><button type="button" data-wo="check">Check</button> <button type="button" data-wo="reset">Reset</button></div>
        <p class="wo-msg" aria-live="polite"></p></div>`;
    }).join('');
    return html;
  };
  document.addEventListener('click', event => {
    const btn = event.target.closest && event.target.closest('[data-wo]');
    if (!btn) return;
    const ex = btn.closest('.wo-ex');
    if (!ex) return;
    const built = ex.querySelector('.wo-built'), bank = ex.querySelector('.wo-bank'), msg = ex.querySelector('.wo-msg');
    const act = btn.dataset.wo;
    if (act === 'add') { btn.dataset.wo = 'remove'; built.appendChild(btn); msg.textContent = ''; }
    else if (act === 'remove') { btn.dataset.wo = 'add'; bank.appendChild(btn); msg.textContent = ''; }
    else if (act === 'reset') { [...built.children].forEach(c => { c.dataset.wo = 'add'; bank.appendChild(c); }); msg.textContent = ''; msg.className = 'wo-msg'; }
    else if (act === 'check') {
      const tokens = JSON.parse(ex.dataset.tokens);
      const mine = [...built.children].map(c => c.textContent).join(' ');
      if (!built.children.length) { msg.textContent = 'Tap the words first.'; msg.className = 'wo-msg wo-bad'; return; }
      if (norm(mine) === norm(tokens.join(' '))) {
        msg.className = 'wo-msg wo-ok';
        msg.innerHTML = `✓ Correct! <span lang="it"><b>${esc(ex.dataset.it)}</b></span> ${audioBtn(ex.dataset.it)}`;
      } else {
        msg.className = 'wo-msg wo-bad';
        msg.textContent = built.children.length < tokens.length ? 'Not yet. You still have words left.' : 'Not quite. Check where the verb and non go, then try again.';
      }
    }
  });
})();
