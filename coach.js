'use strict';

/* Connects the brain (coach-brain.js, coach-words.txt) to the app: the Sentence coach page, and every other place that checks a sentence.
   Until the dictionary has loaded, the older rules answer. */
(function () {
  const old = {analyze, unknown: window.unknownWords, page: VIEWS.coach}, marks = text => String(text).replace(/'/g, '’');
  let loading = null;
  window.coachReady = () => loading || (loading = fetch('./coach-words.txt').then(r => { if (!r.ok) throw new Error(r.status); return r.text(); }).then(text => {
    CoachBrain.load(text); CoachBrain.learn([...(window.appWords?.() || [])]);
  }).catch(error => { loading = null; console.warn('coach words', error); }));
  analyze = text => {
    if (!CoachBrain.ready()) return old.analyze(text);
    const r = CoachBrain.check(text), big = r.issues.filter(i => !i.small);
    return {corrected: marks(r.corrected), issues: big.map(i => ({...i, wrong: marks(i.wrong), right: marks(i.right)})), small: r.issues.filter(i => i.small).map(i => ({...i, wrong: marks(i.wrong), right: marks(i.right)}))};
  };
  window.unknownWords = text => CoachBrain.ready() ? [...new Set((String(text).replace(/[’‘`´]/g, "'").match(/[A-Za-zÀ-ÿ]+'?/g) || []).filter((w, i) => !(/^[A-ZÀ-Ý]/.test(w) && i) && w.length > 3 && !CoachBrain.known(w)))] : old.unknown(text);

  /* Put a red line under each wrong part of what the learner wrote. */
  function paint(text, issues) {
    const src = marks(text), low = src.toLowerCase(), cuts = []; issues.forEach(i => { const w = i.wrong.toLowerCase(); let at = low.indexOf(w); while (at >= 0 && (/[a-zà-ÿ]/.test(low[at - 1] || '') || /[a-zà-ÿ]/.test(low[at + w.length] || '') && !w.endsWith('’') || cuts.some(c => at < c[1] && at + w.length > c[0]))) at = low.indexOf(w, at + 1); if (at >= 0 && w.length < src.length) cuts.push([at, at + w.length]); });
    let out = '', from = 0; cuts.sort((a, b) => a[0] - b[0]).forEach(([a, b]) => { out += esc(src.slice(from, a)) + `<mark class="co-bad">${esc(src.slice(a, b))}</mark>`; from = b; }); return out + esc(src.slice(from));
  }
  const row = (i, n) => `<li><span class="co-n" aria-hidden="true">${n}</span><div><p class="co-fix"><s lang="it">${esc(i.wrong)}</s> <span aria-label="should be">→</span> <b lang="it">${esc(i.right)}</b></p><p class="co-why">${esc(marks(i.explanation))}</p><small>${esc(i.type)}</small></div></li>`;

  VIEWS.coach = () => old.page().replace(/<div class="card"><h2>What the coach catches<\/h2>[\s\S]*$/, `<div class="card"><h2>What the coach checks</h2><ul class="co-list" data-plain>
    <li><b>Verbs:</b> <span lang="it">io ha → io ho</span>, <span lang="it">ho andato → sono andato</span>, <span lang="it">voglio mangio → voglio mangiare</span></li>
    <li><b>Masculine, feminine, one, many:</b> <span lang="it">la problema → il problema</span>, <span lang="it">due libro → due libri</span></li>
    <li><b>Articles:</b> <span lang="it">il zaino → lo zaino</span>, <span lang="it">la mia madre → mia madre</span></li>
    <li><b>Prepositions:</b> <span lang="it">in Milano → a Milano</span>, <span lang="it">a il mare → al mare</span></li>
    <li><b>Time:</b> <span lang="it">ieri vado → ieri sono andato</span></li>
    <li><b>Spelling, accents and capital letters</b></li></ul>
    <p class="muted">It works on your phone, also without internet. It finds most mistakes, but not all. For an important letter, ask an Italian speaker too.</p>
    <p class="muted co-credit">Word list: Morph-it! by M. Baroni and E. Zanchetta, CC BY-SA 2.0.</p></div>`);

  runCoach = function () {
    const text = $('coachInput').value.trim(); if (!text) return;
    if (!CoachBrain.ready() && !runCoach.tried) { runCoach.tried = true; $('coachOut').innerHTML = '<p class="muted" role="status">One moment…</p>'; coachReady().then(() => { if ($('coachInput')) runCoach(); }); return; }
    runCoach.tried = false;
    const r = analyze(text), small = r.small || [], n = r.issues.length, odd = unknownWords(r.corrected); coachResult = r; state.attempts = (state.attempts || 0) + 1;
    if (!n) { state.correct = (state.correct || 0) + 1; addXP(2); }
    const changed = n || small.length, right = `<div class="co-right"><small>Correct sentence</small><p lang="it" data-plain>${esc(r.corrected)} ${audioBtn(r.corrected)}</p></div>`;
    $('coachOut').innerHTML = `<div class="fb ${n ? 'no' : 'ok'} co" role="status"><h2 class="co-h">${n ? `${n} mistake${n > 1 ? 's' : ''}${small.length ? ` and ${small.length} small point${small.length > 1 ? 's' : ''}` : ' found'}` : small.length ? 'Good Italian! Only small points.' : 'I found no mistakes. Well done!'}</h2>
      ${n ? `<div class="co-yours"><small>You wrote</small><p lang="it" data-plain>${paint(text, r.issues)}</p></div>` : ''}${changed ? right : `<p lang="it" data-plain class="co-ok">${esc(text)} ${audioBtn(text)}</p>`}
      ${n ? `<ol class="co-rows">${r.issues.map((i, k) => row(i, k + 1)).join('')}</ol>` : ''}
      ${small.length ? `<h3 class="co-h3">Small point${small.length > 1 ? 's' : ''} for writing</h3><ul class="co-small">${small.map(i => `<li><b lang="it">${esc(i.wrong)} → ${esc(i.right)}</b> ${esc(marks(i.explanation))}</li>`).join('')}</ul>` : ''}
      ${odd.length ? `<p class="co-odd">I do not know ${odd.length > 1 ? 'these words' : 'this word'}: <b lang="it">${esc(odd.join(', '))}</b>. If ${odd.length > 1 ? 'they are names' : 'it is a name'}, that is fine.</p>` : ''}</div>`;
    save();
  };
  (window.requestIdleCallback || (f => setTimeout(f, 2500)))(() => setTimeout(coachReady, 1500));
})();
