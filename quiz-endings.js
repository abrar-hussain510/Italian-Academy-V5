/* Endings quiz: present, past (passato prossimo) and future, 10 questions per round, tap the right form. */
(function () {
  const P = ['io', 'tu', 'lui/lei', 'noi', 'voi', 'loro'];
  const AVERE = ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'], ESSERE = ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'];
  const FUT = ['ò', 'ai', 'à', 'emo', 'ete', 'anno'];
  const MODES = {
    present: ['Present: regular verbs', 'parlo, parli, parla…'],
    irregular: ['Present: irregular verbs', 'vado, vai, va…'],
    past: ['Past: ho / sono + participle', 'ho parlato, sono andato…'],
    future: ['Future: will', 'parlerò, parlerai…'],
    mixed: ['Mixed', 'Everything together']
  };
  const rnd = n => Math.floor(Math.random() * n);
  const pick = arr => arr[rnd(arr.length)];
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uniq = arr => [...new Set(arr)];
  function pastForm(v, i) {
    const helper = (v.aux === 'E' ? ESSERE : AVERE)[i];
    const part = v.aux === 'E' && i >= 3 ? v.participle.replace(/o$/, 'i') : v.participle;
    return `${helper} ${part}`;
  }
  function futForms(v) { const stem = v.future.slice(0, -1); return FUT.map(e => stem + e); }
  function make(kind) {
    const db = window.verbDB || [];
    let v, i = rnd(6), answer, options, prompt, row, rule, must = null;
    if (kind === 'present' || kind === 'irregular') {
      v = pick(db.filter(x => kind === 'present' ? x.reg : !x.reg));
      answer = v.present[i];
      options = v.present.filter(f => f !== answer);
      row = v.present.map((f, k) => `${P[k]} ${f}`).join(' · ');
      rule = v.reg ? `${P[i]} takes the ending “${answer.slice(v.inf.length - 3)}”. Full row: ${row}.` : `Irregular, learn the whole row: ${row}.`;
      prompt = `${P[i]} + ${v.inf} (${v.gloss}) · present`;
    } else if (kind === 'past') {
      v = pick(db.filter(x => x.inf !== 'essere'));
      answer = pastForm(v, i);
      const wrongAux = `${(v.aux === 'E' ? AVERE : ESSERE)[i]} ${v.aux === 'E' && i >= 3 ? v.participle.replace(/o$/, 'i') : v.participle}`;
      options = uniq([wrongAux, ...[0, 1, 2, 3, 4, 5].filter(k => k !== i).map(k => pastForm(v, k))]).filter(f => f !== answer);
      options = [wrongAux, ...shuffle(options.filter(f => f !== wrongAux))];
      must = wrongAux;
      rule = `${v.inf} uses ${v.aux === 'E' ? 'essere (and the participle agrees: -o / -a / -i / -e)' : 'avere'}: ${P[i]} + ${answer}. Participle: ${v.participle}.`;
      prompt = `${P[i]} + ${v.inf} (${v.gloss}) · past (passato prossimo)${v.aux === 'E' ? ' · masculine' : ''}`;
    } else {
      v = pick(db.filter(x => x.inf !== 'essere' || true));
      const forms = futForms(v);
      answer = forms[i];
      options = forms.filter(f => f !== answer);
      rule = `Future = stem ${v.future.slice(0, -1)}- + ò, ai, à, emo, ete, anno. ${P[i]} → ${answer}. Full row: ${forms.map((f, k) => `${P[k]} ${f}`).join(' · ')}.`;
      prompt = `${P[i]} + ${v.inf} (${v.gloss}) · future`;
    }
    const others = shuffle(options.filter(f => f !== must));
    const choices = shuffle(uniq([answer, ...(must ? [must] : []), ...others]).slice(0, 4));
    if (!choices.includes(answer)) choices[0] = answer;
    return {prompt, answer, choices, rule};
  }
  const state = {mode: null, qs: [], i: 0, score: 0, picked: null, wrong: []};
  const best = mode => { try { return +localStorage.getItem('ia-endquiz-' + mode) || 0; } catch (e) { return 0; } };
  window.eqStart = function (mode) {
    const kinds = mode === 'mixed' ? ['present', 'irregular', 'past', 'future'] : [mode];
    state.mode = mode; state.i = 0; state.score = 0; state.picked = null; state.wrong = [];
    const seen = new Set(); state.qs = [];
    for (let guard = 0; state.qs.length < 10 && guard < 200; guard++) {
      const q = make(mode === 'mixed' ? kinds[state.qs.length % kinds.length] : mode);
      if (!seen.has(q.prompt)) { seen.add(q.prompt); state.qs.push(q); }
    }
    render();
  };
  window.eqPick = function (k) {
    if (state.picked !== null) return;
    const q = state.qs[state.i];
    state.picked = k;
    if (q.choices[k] === q.answer) state.score++; else { state.wrong.push(q); window.recordMistake?.({q: q.prompt, a: q.answer, opts: q.choices, why: q.rule, src: 'Endings quiz'}); }
    render();
  };
  window.eqNext = function () {
    state.i++; state.picked = null;
    if (state.i >= state.qs.length) { try { if (state.score > best(state.mode)) localStorage.setItem('ia-endquiz-' + state.mode, state.score); } catch (e) {} }
    render();
  };
  window.eqMenu = function () { state.mode = null; render(); };
  const view = () => {
    if (!state.mode) {
      return `<section class="hero4"><h1>Endings quiz</h1><p>10 questions. Tap the correct form.</p></section>
        <div class="academyGrid4">${Object.entries(MODES).map(([m, [t, d]]) => `<button class="academyTile4" onclick="eqStart('${m}')"><b>${t}</b><small>${d}</small>${best(m) ? `<small>Best: ${best(m)}/10</small>` : ''}</button>`).join('')}</div>
        <button onclick="go('cheat')">Open the cheat sheet</button>`;
    }
    if (state.i >= state.qs.length) {
      const msg = state.score >= 9 ? 'Excellent!' : state.score >= 7 ? 'Good work.' : state.score >= 5 ? 'Getting there. Review the cheat sheet.' : 'Keep practising. Open the cheat sheet first.';
      return `<section class="hero4"><h1>${state.score} / ${state.qs.length}</h1><p>${msg}</p></section>
        ${state.wrong.length ? `<div class="card"><h2>Review your mistakes</h2>${state.wrong.map(q => `<p><b>${esc(q.prompt)}</b><br><span lang="it">${esc(q.answer)}</span> ${audioBtn(q.answer)}<br><small class="muted">${esc(q.rule)}</small></p>`).join('')}</div>` : '<div class="card"><p>No mistakes. 🎉</p></div>'}
        <button class="primary" onclick="eqStart('${state.mode}')">Try again</button> <button onclick="eqMenu()">Other quizzes</button> <button onclick="go('cheat')">Cheat sheet</button>`;
    }
    const q = state.qs[state.i], done = state.picked !== null;
    return `<section class="hero4"><small>${MODES[state.mode][0]} · ${state.i + 1} of ${state.qs.length} · score ${state.score}</small><h1 style="font-size:22px">${esc(q.prompt)}</h1></section>
      <div class="eq-choices">${q.choices.map((c, k) => {
        const cls = !done ? '' : c === q.answer ? ' eq-right' : k === state.picked ? ' eq-wrong' : '';
        return `<button class="eq-choice${cls}" lang="it" ${done ? 'disabled' : ''} onclick="eqPick(${k})">${esc(c)}</button>`;
      }).join('')}</div>
      ${done ? `<div class="card"><p>${q.choices[state.picked] === q.answer ? '<b class="wo-ok">✓ Correct!</b>' : `<b class="wo-bad">✗ Not quite.</b> Correct: <b lang="it">${esc(q.answer)}</b>`} ${audioBtn(q.answer)}</p><p class="muted">${esc(q.rule)}</p><button class="primary" onclick="eqNext()">${state.i + 1 >= state.qs.length ? 'See score' : 'Next'}</button></div>` : ''}
      <button onclick="eqMenu()">← Quit</button>`;
  };
  window.eqState = state;
  if (typeof VIEWS !== 'undefined') VIEWS.endquiz = () => view();
})();
