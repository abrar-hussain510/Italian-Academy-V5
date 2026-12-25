/* Which tense? The 7 rules: one sentence in every time period, for any verb, plus a quiz and an irregular-verb vault. */
(function () {
  const rnd = n => Math.floor(Math.random() * n);
  const pick = a => a[rnd(a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  // Irregular past participles missing from the explorer's data (so the explorer and the quiz stop producing “prenduto”, “scrivuto”…)
  const PPMAP = 'prendere:preso;riprendere:ripreso;apprendere:appreso;sorprendere:sorpreso;mettere:messo;ammettere:ammesso;rimettere:rimesso;trasmettere:trasmesso;smettere:smesso;scrivere:scritto;iscrivere:iscritto;iscriversi:iscritto;leggere:letto;chiedere:chiesto;richiedere:richiesto;chiudere:chiuso;racchiudere:racchiuso;includere:incluso;escludere:escluso;aprire:aperto;perdere:perso;rispondere:risposto;vincere:vinto;spendere:speso;decidere:deciso;correre:corso;scorrere:scorso;percorrere:percorso;rompere:rotto;interrompere:interrotto;offrire:offerto;soffrire:sofferto;scoprire:scoperto;coprire:coperto;accendere:acceso;succedere:successo;piangere:pianto;ridere:riso;sorridere:sorriso;scendere:sceso;spingere:spinto;dipingere:dipinto;fingere:finto;aggiungere:aggiunto;raggiungere:raggiunto;giungere:giunto;assumere:assunto;attendere:atteso;intendere:inteso;estendere:esteso;stendere:steso;tendere:teso;rendere:reso;dipendere:dipeso;sospendere:sospeso;pretendere:preteso;offendere:offeso;accorgere:accorto;eleggere:eletto;sorgere:sorto;volgere:volto;svolgere:svolto;sciogliere:sciolto;spargere:sparso;persuadere:persuaso;invadere:invaso;prevedere:previsto;rivedere:rivisto;uccidere:ucciso;mordere:morso;dirigere:diretto;cuocere:cotto'.split(';').map(x => x.split(':'));
  PPMAP.forEach(([k, pp]) => { if (!IRREG[k] && VERBS.some(v => baseOf(v.it) === k)) IRREG[k] = ['', pp]; });
  if (!IRREG.spegnere && VERBS.some(v => v.it === 'spegnere')) IRREG.spegnere = ['spengo spegni spegne spegniamo spegnete spengono', 'spento'];
  if (!IRREG.cadere && VERBS.some(v => v.it === 'cadere')) IRREG.cadere = ['', 'caduto', 'cadr'];
  // The explorer drops the i of -iare verbs in the future and conditional (studerò, camberò) and has a few other gaps. Fix them here.
  ['conoscere:conosciuto', 'riconoscere:riconosciuto', 'crescere:cresciuto'].forEach(x => { const [k, pp] = x.split(':'); if (!IRREG[k] && VERBS.some(v => baseOf(v.it) === k)) IRREG[k] = ['', pp]; });
  const FUT_END = ['ò', 'ai', 'à', 'emo', 'ete', 'anno'], COND_END = ['ei', 'esti', 'ebbe', 'emmo', 'este', 'ebbero'];
  const origConj = window.conj;
  window.conj = function (verb, t, p, f) {
    const out = origConj.apply(this, arguments);
    if ((t !== 2 && t !== 4) || typeof out !== 'string' || !out) return out;
    try {
      const b = baseOf(verb);
      if (b === 'nascere') return 'nascer' + (t === 2 ? FUT_END : COND_END)[p];
      if (b === 'morire') return out.replace(/morr/, 'morir');
      if (IRREG[b]) return out;
      if (/[^cg]iare$/.test(b)) { const wrong = b.slice(0, -4) + 'er', right = b.slice(0, -3) + 'er'; return out.replace(wrong, right); }
    } catch (e) { /* keep the explorer's own answer */ }
    return out;
  };
  const EXTRA = {essere: ['a casa', 'at home'], avere: ['tempo', 'time'], stare: ['a casa', 'at home'], potere: ['venire', 'come'], volere: ['un caffè', 'a coffee'],
    dovere: ['partire', 'leave'], sapere: ['la risposta', 'the answer'], dare: ['un regalo', 'a present'], dire: ['la verità', 'the truth'], vedere: ['un film', 'a film'],
    sentire: ['la musica', 'the music'], uscire: ['con gli amici', 'with friends'], conoscere: ['il direttore', 'the manager'], rimanere: ['a casa', 'at home'], spegnere: ['la luce', 'the light'], accendere: ['la luce', 'the light']};
  Object.keys(EXTRA).forEach(k => { if (!CONTEXT[k]) CONTEXT[k] = EXTRA[k][0]; if (!CTX_EN[k]) CTX_EN[k] = EXTRA[k][1]; });
  const PECULIAR = {piacere: 'piacere works backwards: “Mi piace la pizza” = I like pizza (the pizza is pleasing to me). The verb agrees with the thing you like: piace (one thing), piacciono (many). The forms below show the verb alone.'};
  const NOCONT = new Set(['essere', 'avere', 'potere', 'volere', 'dovere', 'sapere', 'piacere', 'stare', 'conoscere']);
  const T = {v: 'andare', p: 0, f: false};
  // Hand-written real-life sentences (verb-stories-*.js): 9 slots per verb, null = not natural for that verb
  const STORIES = {};
  (window.VERB_STORY_TEXT || []).forEach(txt => String(txt).split(/^@/m).slice(1).forEach(b => {
    const L = b.split('\n').map(x => x.trim()).filter(Boolean), name = L.shift();
    if (L.length !== 9) return;
    STORIES[name] = L.map(l => { if (l === '-') return null; const a = l.split('|'); return a.length === 2 ? [a[0].trim(), a[1].trim()] : null; });
  }));
  const hasStory = v => !!STORIES[v.it];
  // Avere or Essere, plus a memory label such as: lui/lei + ricevere (to receive) (Avere), past (passato prossimo)
  const auxOf = v => (ESSERE_VERBS.has(baseOf(v.it)) || /si$/.test(v.it)) ? 'Essere' : 'Avere';
  const TENLBL = ['present (presente)', 'past (passato prossimo)', 'future (futuro semplice)', 'past habit (imperfetto)', 'would (condizionale)', 'right now (stare + gerundio)', 'past before past (trapassato prossimo)', 'future perfect (futuro anteriore)'];
  const PSHORT = ['io', 'tu', 'lui/lei', 'noi', 'voi', 'loro'];
  const enTo = v => 'to ' + String(v.en).replace(/^to /, '');
  const tagOf = (v, p, k) => `${PSHORT[p]} + ${v.it} (${enTo(v)}) (${auxOf(v)}), ${(k === 'pc' ? 'was doing (stavo + gerundio)' : TENLBL[k])}`;
  const NOSLOT = n => n === 2 || n === 5 ? 'This verb is not normally used with stare + gerund, so Italian uses the simple present or imperfect instead.' : 'This time slot does not sound natural with this verb, so there is no model sentence for it.';
  const NOEX = 'No real-life example for this verb yet. The forms are shown so you can still practise them.';
  const getV = () => VERBS.find(x => x.it === T.v) || VERBS[0];
  const ctxIt = v => (CONTEXT[v.it] ? ' ' + CONTEXT[v.it] : '');
  const ctxEn = v => (CTX_EN[v.it] ? ' ' + CTX_EN[v.it] : '');
  const COLORS = ['#2f7d4f', '#1f8a8a', '#2b6cb0', '#c0762b', '#b8456b', '#6b4bb8', '#8a6d1f'];
  // run englishForm with fixed gender/mode so it never depends on the explorer's settings
  function enRaw(v, t, p, f, full) {
    const g = gender, m = mode;
    try { gender = f; mode = 'statement'; return englishForm(v, t, p, full); } finally { gender = g; mode = m; }
  }
  function pastCont(v, p, f) { return conj(v.it, 5, p, f).replace(/\b(sto|stai|sta|stiamo|state|stanno)\b/, IRREG.stare[4].split(' ')[p]); }
  // English for each tense, without a time word
  function enBase(v, t, p, f) {
    let s;
    if (t === 1) s = enRaw(v, 1, p, f, true).replace(/ yesterday$/, '');
    else if (t === 'pc') s = enRaw(v.it === 'fare' ? Object.assign({}, v, {en: 'to take'}) : v, 5, p, f, false).replace(/ (am|are|is) /, p === 0 || p === 2 ? ' was ' : ' were ') + ctxEn(v);
    else s = enRaw(v.it === 'fare' ? Object.assign({}, v, {en: 'to take'}) : v, t, p, f, false) + ctxEn(v);
    return /^English meaning/.test(s) ? `(${v.en})` : s.replace(/\s+/g, ' ').trim();
  }
  function itForm(v, k, p, f) {
    return k === 'pc' ? pastCont(v, p, f) : conj(v.it, k, p, f);
  }
  const RULES = [
    {n: 1, k: 0, title: 'Now and always', en: 'Present', ask: 'Is it a fact, a habit, or true now?',
      clues: [['ogni giorno', 'every day'], ['di solito', 'usually'], ['ogni mattina', 'every morning'], ['sempre', 'always']],
      recipe: 'Endings: -are: o, i, a, iamo, ate, ano · -ere: o, i, e, iamo, ete, ono · -ire: o, i, e, iamo, ite, ono. Many common verbs are irregular: vado, faccio, sono, ho, vengo.',
      trick: 'This is the film of your normal life: facts, routine, now. Italian also uses it for sure plans: Domani vado a Milano. = Tomorrow I am going to Milan.'},
    {n: 2, k: 5, title: 'Right now, in the middle of it', en: 'Present continuous', ask: 'Is it happening at this very moment?',
      clues: [['adesso', 'right now'], ['in questo momento', 'at this moment']],
      recipe: 'stare (sto, stai, sta, stiamo, state, stanno) + gerund. -are → -ando (andando). -ere / -ire → -endo (prendendo, dormendo). Irregular: fare → facendo, dire → dicendo, bere → bevendo.',
      trick: 'sto = “I am in the middle of it”. English “I am going” is usually just vado. Use sto + -ando when you stress “right now”.'},
    {n: 3, k: 1, title: 'Finished past: one event', en: 'Passato prossimo (I went, I have gone)', ask: 'Did it happen once and it is finished?',
      clues: [['ieri', 'yesterday'], ['ieri sera', 'last night'], ['la settimana scorsa', 'last week'], ['due anni fa', 'two years ago'], ['stamattina', 'this morning']],
      recipe: 'avere or essere (present) + past participle: -are → -ato, -ere → -uto, -ire → -ito. Essere verbs (movement and change: andare, venire, partire, arrivare, uscire, stare, nascere, morire, and all reflexives) agree: sono andato / andata, siamo andati. Irregular: fatto, detto, preso, visto, scritto, letto, messo, aperto, chiuso, bevuto.',
      trick: 'Think PHOTO: one finished event with a clear end. It answers “What happened?”. Signals: ieri, scorso, fa, ieri sera.'},
    {n: 4, k: 3, title: 'Past habit and background', en: 'Imperfetto (I used to, I was)', ask: 'Was it a habit, a description or a state, with no clear end?',
      clues: [['ogni estate', 'every summer'], ['da bambino', 'as a child'], ['spesso, da giovane', 'often, when I was young'], ['tutte le domeniche', 'every Sunday']],
      recipe: 'Stem + vo, vi, va, vamo, vate, vano with the vowel of the verb: -are → -avo, -ere → -evo, -ire → -ivo. Irregular: essere → ero, fare → facevo, dire → dicevo, bere → bevevo, porre → ponevo.',
      trick: 'Think VIDEO: habits, descriptions, age, weather, time, feelings, “used to”. No clear start or end. Signals: sempre, spesso, ogni, di solito, da bambino, mentre.'},
    {n: 5, k: 'pc', title: 'Was doing when something happened', en: 'Past continuous', ask: 'Was one action in progress when another one interrupted it?',
      clues: [['quando ha telefonato Marco', 'when Marco called'], ['quando è arrivato il capo', 'when the boss arrived']],
      recipe: 'stare in the imperfect (stavo, stavi, stava, stavamo, stavate, stavano) + gerund (-ando / -endo). The interruption uses the passato prossimo: ha telefonato, è arrivato.',
      trick: 'The VIDEO (stavo andando) is interrupted by a PHOTO (ha telefonato). The simple imperfect also works: andavo a Milano quando ha telefonato Marco.'},
    {n: 6, k: 6, title: 'Past before another past', en: 'Trapassato prossimo (I had gone)', ask: 'Did it happen before another past moment?',
      clues: [['prima della riunione', 'before the meeting'], ['prima di cena', 'before dinner'], ['prima delle otto', 'before eight o’clock']],
      recipe: 'avere or essere in the imperfect (avevo, avevi… / ero, eri…) + past participle: avevo mangiato, ero andato. The same helper verb as the passato prossimo.',
      trick: 'The earlier past needs a second “had”: avevo, ero. English: I had gone.'},
    {n: 7, k: 2, title: 'The future', en: 'Futuro semplice (I will go)', ask: 'Will it happen later: plan, promise or prediction?',
      clues: [['domani', 'tomorrow'], ['la settimana prossima', 'next week'], ['tra due anni', 'in two years'], ['l’anno prossimo', 'next year']],
      recipe: 'Future stem + ò, ai, à, emo, ete, anno. -are → -er (parlare → parlerò), -ere → -er, -ire → -ir. Irregular stems: essere sar-, avere avr-, fare far-, andare andr-, venire verr-, vedere vedr-, potere potr-, volere vorr-, dovere dovr-, dare dar-, stare star-.',
      trick: 'The present also works for sure plans (domani parto). Use the future for predictions, promises and guesses: sarà a casa = he will be home / he must be home.'}
  ];
  const BONUS = [
    {k: 4, title: 'Would, polite wishes', en: 'Condizionale', clue: ['volentieri', 'gladly'], recipe: 'Future stem + ei, esti, ebbe, emmo, este, ebbero: andrei, vorrei, mangerei. Use it for “would” and for polite requests: Vorrei un caffè.'},
    {k: 7, title: 'Will have done', en: 'Futuro anteriore', clue: ['entro domani', 'by tomorrow'], recipe: 'Future of avere / essere + participle: avrò mangiato, sarò andato. For an action finished before a future moment.'}
  ];
  // returns [italian, english, note, isModel]
  function sentence(r, v, p, f) {
    if (hasStory(v)) {
      const m = STORIES[v.it][r.n - 1];
      if (m) return [m[0], m[1], '', true];
      return ['', '', NOSLOT(r.n), false];
    }
    return [itForm(v, r.k, p, f), '', NOEX, false];
  }
  function sentenceBonus(b, v, p, f) {
    if (hasStory(v)) {
      const m = STORIES[v.it][b.k === 4 ? 7 : 8];
      return m ? [m[0], m[1], '', true] : ['', '', NOSLOT(0), false];
    }
    return [conj(v.it, b.k, p, f), '', NOEX, false];
  }
  // one example block (Italian + English + note)
  const exBlock = ([it, en, note, model]) => `${it ? `<p lang="it" class="tn-it">${esc(it)} ${audioBtn(it)}</p>` : ''}${en ? `<p class="muted">${esc(en)}</p>` : ''}${note ? `<p class="cs-note">ⓘ ${esc(note)}</p>` : ''}`;

  const ruleCard = r => {
    const v = getV(), [it, en, note] = sentence(r, v, T.p, T.f), c = COLORS[r.n - 1];
    return `<details class="cs-sec tn-rule" open style="--tc:${c}"><summary><span class="tn-num">${r.n}</span> ${esc(r.title)} <small>· ${esc(r.en)}</small></summary>
      <p class="hw-ask">Ask: ${esc(r.ask)}</p>
      <p class="cs-note tn-tag"><b>Pattern:</b> ${esc(tagOf(v, T.p, r.k === 'pc' ? 'pc' : r.k))}</p>
      <p class="tn-clues"><b>Clue words:</b> ${r.clues.map(([a, b]) => `<span class="tn-chip" lang="it"><b>${esc(a)}</b> = ${esc(b)}</span>`).join(' ')}</p>
      <div class="tn-ex">${exBlock([it, en, note, true])}</div>
      <p class="cs-note"><b>How to make it:</b> ${esc(r.recipe)}</p>
      <p class="cs-note tn-trick"><b>Remember:</b> ${esc(r.trick)}</p>
      <details><summary>${esc(v.it)}: all persons</summary><table class="cs hw-wrap"><tbody>${PERSONS.map((pn, i) => `<tr><th scope="row">${pn}<br><small>${ENP[i]}</small></th><td lang="it"><b>${esc(itForm(v, r.k, i, T.f))}</b> ${audioBtn(itForm(v, r.k, i, T.f))}</td></tr>`).join('')}</tbody></table></details></details>`;
  };
  const timeline = () => `<div class="tn-line"><div class="tn-zone"><b>◀ PAST</b>${[6, 3, 4, 5].map(n => `<span class="tn-dot" style="background:${COLORS[n - 1]}">${n}</span>`).join('')}<small>had done · did · used to · was doing</small></div>
    <div class="tn-zone tn-now"><b>NOW</b>${[1, 2].map(n => `<span class="tn-dot" style="background:${COLORS[n - 1]}">${n}</span>`).join('')}<small>do · am doing</small></div>
    <div class="tn-zone"><b>FUTURE ▶</b><span class="tn-dot" style="background:${COLORS[6]}">7</span><small>will do</small></div></div>`;
  const opt = x => `<option value="${esc(x.it)}"${x.it === T.v ? ' selected' : ''}>${esc(x.it)} — ${esc(x.en)}</option>`;
  const options = () => `<optgroup label="★ With real-life examples (${VERBS.filter(hasStory).length})">${VERBS.filter(hasStory).map(opt).join('')}</optgroup><optgroup label="Other verbs (forms only)">${VERBS.filter(x => !hasStory(x)).map(opt).join('')}</optgroup>`;
  const vault = () => {
    const keys = Object.keys(IRREG).filter(k => VERBS.some(x => x.it === k)).sort();
    return `<input type="search" class="tr-in" placeholder="Search irregular verb (e.g. fare, to do)…" oninput="tnVault(this.value)" aria-label="Search irregular verbs">
      <div class="cs-wrap"><table class="cs hw-wrap tn-vault"><thead><tr><th>Verb</th><th>Io presente</th><th>Io passato</th><th>Io futuro</th><th>Io imperfetto</th></tr></thead><tbody>
      ${keys.map(k => { const v = VERBS.find(x => x.it === k); return `<tr data-s="${esc((k + ' ' + v.en).toLowerCase())}"><th scope="row" lang="it">${esc(k)} ${audioBtn(k)}<br><small class="muted" lang="en">${esc(v.en)}</small></th>${[0, 1, 2, 3].map(t => `<td lang="it"><b>${esc(conj(k, t, 0, false))}</b></td>`).join('')}</tr>`; }).join('')}</tbody></table></div>`;
  };
  const cellOf = (it, en, note) => it ? `<b>${esc(it)}</b> ${audioBtn(it)}${en ? `<br><small class="muted" lang="en">${esc(en)}</small>` : ''}${note ? `<br><small class="muted">ⓘ ${esc(note)}</small>` : ''}` : `<small class="muted">${esc(note)}</small>`;
  const view = () => {
    const v = getV(), rows = RULES.map(r => [r, ...sentence(r, v, T.p, T.f)]);
    return `<section class="hero4"><h1>Which tense? The 7 rules</h1><p>Real-life sentences for every time period, written verb by verb. Pick a verb and see what to use, and when.</p></section>
    <div class="card"><label>Verb · ${VERBS.filter(hasStory).length} with real-life examples · ${VERBS.length} in total</label><select onchange="tnSet('v',this.value)">${options()}</select>
      <p class="cs-note" style="margin-top:6px">${hasStory(v) ? '★ Model sentences are written by hand for this verb. The person and gender below change only the verb-form tables.' : 'No hand-written sentences for this verb yet: you see the forms only. Pick a ★ verb to see real-life examples.'}</p><div class="grid" style="margin-top:6px"><div><label>Person (for the form tables)</label><select onchange="tnSet('p',+this.value)">${PERSONS.map((p, i) => `<option value="${i}"${i === T.p ? ' selected' : ''}>${p} — ${ENP[i]}</option>`).join('')}</select></div>
      <div><label>Gender (for essere verbs)</label><select onchange="tnSet('f',this.value==='f')"><option value="m">Masculine</option><option value="f"${T.f ? ' selected' : ''}>Feminine</option></select></div></div>
      <div class="row" style="margin-top:8px"><button onclick="tnRandom()">🎲 Random verb</button> <button class="primary" onclick="tqMenu()">🎯 Practise</button> <button onclick="go('verbs')">Verb explorer</button></div></div>
    <div class="card"><p class="tn-tag" lang="en"><b lang="it">${esc(v.it)}</b> (${esc(enTo(v))}) uses <b>${auxOf(v)}</b> in the compound tenses: <span lang="it">${esc(conj(v.it, 1, T.p, T.f))}</span>.</p></div>
    ${PECULIAR[v.it] ? `<div class="card"><p class="cs-note">ⓘ ${esc(PECULIAR[v.it])}</p></div>` : ''}
    ${timeline()}
    <details class="cs-sec" open><summary>The whole map in one table:&nbsp;<span lang="it">${esc(v.it)}</span></summary>
      <div class="cs-wrap"><table class="cs hw-wrap tn-map"><thead><tr><th>#</th><th>Time</th><th>Italian and English</th></tr></thead><tbody>
      ${rows.map(([r, it, en, note]) => `<tr><td><span class="tn-num" style="--tc:${COLORS[r.n - 1]}">${r.n}</span></td><td><b>${esc(r.title)}</b><br><small>${esc(r.en)}</small></td><td lang="it">${cellOf(it, en, note)}</td></tr>`).join('')}
      ${BONUS.map(b => { const [it, en, note] = sentenceBonus(b, v, T.p, T.f); return `<tr class="tn-bonus"><td>+</td><td><b>${esc(b.title)}</b><br><small>${esc(b.en)}</small></td><td lang="it">${cellOf(it, en, note)}</td></tr>`; }).join('')}
      </tbody></table></div></details>
    <details class="cs-sec" open><summary>Photo or video? The one trick</summary><ul class="hw-uses">
      <li><b>📷 PHOTO</b> = one finished event → <b>passato prossimo</b>. <i lang="it">Ieri sono andato a Milano.</i></li>
      <li><b>🎬 VIDEO</b> = habit, description, background → <b>imperfetto</b>. <i lang="it">Da bambino andavo a Milano ogni estate.</i></li>
      <li><b>Both together:</b> <i lang="it">Stavo andando a Milano (video) quando ha telefonato Marco (photo).</i></li>
      <li><b>Ask 3 questions, in order:</b> 1) When is it: past, now or future? 2) Past: one finished event (3), a habit (4), or in progress (5)? Before another past (6)? 3) Now: always (1) or right now (2)?</li></ul></details>
    ${RULES.map(ruleCard).join('')}
    ${BONUS.map((b, i) => `<details class="cs-sec"><summary>Bonus ${i + 1}: ${esc(b.title)} <small>· ${esc(b.en)}</small></summary><p class="cs-note">${esc(b.recipe)}</p><div class="tn-ex">${exBlock(sentenceBonus(b, v, T.p, T.f))}</div></details>`).join('')}
    <details class="cs-sec"><summary>Irregular verb vault: ${Object.keys(IRREG).filter(k => VERBS.some(x => x.it === k)).length} verbs to memorise</summary><p class="cs-note">These break the normal pattern, and they are the most used verbs. Read a row aloud, cover it, then say it from memory. Tap the speaker to check.</p>${vault()}</details>
    <details class="cs-sec"><summary>Common mistakes</summary><ul class="hw-uses">
      <li><b>✗ Ieri vado a Milano</b> → ✓ Ieri sono andato a Milano (finished past).</li>
      <li><b>✗ Ieri ho andato</b> → ✓ sono andato (essere verb: movement).</li>
      <li><b>✗ Domani andavo</b> → ✓ Domani andrò / vado (future).</li>
      <li><b>✗ Sono andato ogni estate</b> → ✓ Andavo ogni estate (habit).</li>
      <li><b>✗ Ho prenduto</b> → ✓ Ho preso (irregular participle).</li></ul></details>
    <button class="primary" onclick="tqMenu()">🎯 Practise: choose the right tense</button> <button onclick="go('cheat')">Verb cheat sheet</button> <button onclick="go('verbs')">← Verb explorer</button>`;
  };
  window.tnSet = (k, val) => { T[k] = val; render(); };
  window.tnRandom = () => { T.v = pick(VERBS.filter(hasStory)).it; render(); };
  window.tnOpen = it => { T.v = it; go('tenses'); };
  window.tnVault = q => { q = q.toLowerCase().trim(); document.querySelectorAll('.tn-vault tbody tr').forEach(r => { r.hidden = !!q && !r.dataset.s.includes(q); }); };

  // ---------- quiz ----------
  const EXCL = {1: [], 2: ['pres'], 3: [], 4: ['pc'], 5: ['imp'], 6: ['pp', 'imp'], 7: ['pres']};
  const KEYMAP = {pres: 0, pp: 1, fut: 2, imp: 3, cond: 4, cont: 5, tp: 6, pc: 'pc'};
  const OF_RULE = {1: 'pres', 2: 'cont', 3: 'pp', 4: 'imp', 5: 'pc', 6: 'tp', 7: 'fut'};
  const Q = {mode: null, qs: [], i: 0, score: 0, picked: null, wrong: [], on: false};
  const pool = () => VERBS.filter(x => x.it !== 'piacere' && !/meaning not|\(/i.test(x.en) && /^[a-zàèéìòù]+$/.test(x.it.replace(/ /g, '')));
  // find the verb form inside a model sentence (any person / gender): returns {form, p, f} or null
  const esc2 = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function findForm(v, k, sentenceIt) {
    let best = null;
    for (let p = 0; p < 6; p++) for (const f of [false, true]) {
      let form; try { form = itForm(v, k, p, f); } catch (e) { continue; }
      if (!form || /undefined/.test(form)) continue;
      const m = new RegExp('(^|[^a-zàèéìòùA-Z])(' + esc2(form) + ')(?![a-zàèéìòù])', 'i').exec(sentenceIt);
      if (m && (!best || form.length > best.form.length)) best = {form, p, f, at: m.index + m[1].length, text: m[2]};
    }
    return best;
  }
  const storyVerbs = () => VERBS.filter(hasStory);
  function timeQuestion(tries = 0) {
    if (tries > 60) return formQuestion(0, 1);
    const v = pick(storyVerbs()), n = 1 + rnd(7), r = RULES[n - 1], m = STORIES[v.it][n - 1];
    if (!m) return timeQuestion(tries + 1);
    const correctKey = OF_RULE[r.n], k = KEYMAP[correctKey], hit = findForm(v, k, m[0]);
    if (!hit) return timeQuestion(tries + 1);
    const {p, f} = hit;
    const correct = itForm(v, k, p, f);
    const others = Object.keys(KEYMAP).filter(x => x !== correctKey && !EXCL[r.n].includes(x)).map(x => itForm(v, KEYMAP[x], p, f)).filter(x => x !== correct && !/undefined/.test(x));
    const uniq = [...new Set(others)];
    if (uniq.length < 3) return timeQuestion(tries + 1);
    const options = shuffle([correct, ...shuffle(uniq).slice(0, 3)]);
    let stem = m[0].slice(0, hit.at) + '____' + m[0].slice(hit.at + hit.text.length);
    return {kind: 'time', v, p, rule: r, correct, options, en: m[1],
      stem, hint: `${v.it} (${enTo(v)}) (${auxOf(v)}) · what does the time of the sentence tell you?`,
      full: m[0].slice(0, hit.at) + correct + m[0].slice(hit.at + hit.text.length),
      why: `Rule ${r.n}: ${r.title} (${r.en}). Remember: ${tagOf(v, p, k)}. ${r.trick}`};
  }
  const FORMQ = [[0, 'Present'], [1, 'Passato prossimo'], [2, 'Future'], [3, 'Imperfect']];
  function regularOf(k, t, p, f) {
    const saved = IRREG[k]; delete IRREG[k];
    try { return conj(k, t, p, f); } finally { IRREG[k] = saved; }
  }
  function formQuestion(tries = 0, final = 0) {
    if (tries > 40) return final ? {kind: 'form', v: VERBS[0], p: 0, correct: 'vado', options: ['vado', 'vao', 'vo', 'vai'], en: 'andare', stem: 'Io · Present: andare', hint: '', full: 'vado', why: 'andare is irregular.'} : timeQuestion();
    const irr = Object.keys(IRREG).filter(k => k !== 'essere' && k !== 'avere' && k !== 'stare' && !/rre$/.test(k) && VERBS.some(x => baseOf(x.it) === k && !/si$/.test(x.it)));
    const k = pick(irr), v = VERBS.find(x => x.it === k), p = rnd(6), f = Math.random() < 0.5;
    const usable = FORMQ.filter(([t]) => conj(k, t, p, f) !== regularOf(k, t, p, f));
    if (!usable.length) return formQuestion(tries + 1, final);
    const [t, tn] = pick(usable);
    const correct = conj(k, t, p, f), wrong = regularOf(k, t, p, f);
    const others = shuffle(irr.filter(x => x !== k)).map(x => conj(x, t, p, f)).filter(x => x !== correct && x !== wrong);
    const options = shuffle([correct, wrong, ...[...new Set(others)].slice(0, 2)]);
    return {kind: 'form', v, p, correct, options, en: `${v.it} = to ${v.en.replace(/^to /, '')}`,
      stem: `${PERSONS[p]} · ${tn}: ${v.it}`, hint: 'Choose the correct form of this irregular verb.',
      full: correct, why: `${v.it} is irregular. ${tn}, ${PERSONS[p].toLowerCase()}: ${correct}. The regular-looking form “${wrong}” does not exist.`};
  }
  window.tqMenu = () => { Q.on = false; Q.mode = null; go('tensequiz'); };
  window.tqStart = mode => {
    Q.mode = mode; Q.i = 0; Q.score = 0; Q.picked = null; Q.wrong = []; Q.on = true;
    Q.qs = Array.from({length: 10}, () => mode === 'time' ? timeQuestion() : mode === 'form' ? formQuestion() : (Math.random() < 0.5 ? timeQuestion() : formQuestion()));
    render();
  };
  window.tqPick = k => { if (Q.picked !== null) return; Q.picked = k; const q = Q.qs[Q.i]; if (q.options[k] === q.correct) Q.score++; else { Q.wrong.push(q); window.recordMistake?.({q: `${q.stem} (${q.en})`, a: q.correct, opts: q.options, why: q.why, src: 'Tense quiz'}); } render(); };
  window.tqNext = () => {
    Q.i++; Q.picked = null;
    if (Q.i >= Q.qs.length) { try { const key = 'ia-tq-' + Q.mode, best = +localStorage.getItem(key) || 0; if (Q.score > best) localStorage.setItem(key, Q.score); } catch (e) { /* ignore */ } }
    render();
  };
  const best = m => { try { return +localStorage.getItem('ia-tq-' + m) || 0; } catch (e) { return 0; } };
  const quizView = () => {
    if (!Q.on) return `<section class="hero4"><h1>Tense quiz</h1><p>10 questions, any of ${pool().length} verbs. Each answer tells you the rule.</p></section>
      <div class="card"><button class="primary" style="width:100%;margin:6px 0" onclick="tqStart('time')">🕰️ Which tense fits the time? <small>best ${best('time')}/10</small></button>
      <button style="width:100%;margin:6px 0" onclick="tqStart('form')">⚡ Irregular verb forms <small>best ${best('form')}/10</small></button>
      <button style="width:100%;margin:6px 0" onclick="tqStart('mix')">🔀 Mixed <small>best ${best('mix')}/10</small></button></div>
      <button onclick="go('tenses')">← The 7 rules</button>`;
    if (Q.i >= Q.qs.length) return `<section class="hero4"><h1>${Q.score} / ${Q.qs.length}</h1><p>${Q.score >= 9 ? 'Excellent!' : Q.score >= 7 ? 'Good work.' : 'Keep going: re-read the 7 rules, then try again.'} Best: ${best(Q.mode)}/10</p></section>
      ${Q.wrong.length ? `<div class="card"><h2>Review your mistakes</h2>${Q.wrong.map(q => `<p lang="it"><b>${esc(q.full)}</b> ${audioBtn(q.full)}<br><small class="muted" lang="en">${esc(q.en)} · ${esc(q.why)}</small></p>`).join('')}</div>` : '<div class="card"><p>No mistakes. 🎉</p></div>'}
      <button class="primary" onclick="tqStart('${Q.mode}')">Try again</button> <button onclick="tqMenu()">Menu</button> <button onclick="go('tenses')">The 7 rules</button>`;
    const q = Q.qs[Q.i], done = Q.picked !== null;
    return `<section class="hero4"><small>${Q.i + 1} of ${Q.qs.length} · score ${Q.score}</small>
      <h1 style="font-size:20px" lang="it">${esc(q.stem)}</h1><p>${esc(q.kind === 'time' ? q.en : q.en)}</p><small>${esc(q.hint)}</small></section>
      <div class="eq-choices">${q.options.map((c, k) => `<button class="eq-choice${done ? (c === q.correct ? ' eq-right' : k === Q.picked ? ' eq-wrong' : '') : ''}" lang="it" ${done ? 'disabled' : ''} onclick="tqPick(${k})">${esc(c)}</button>`).join('')}</div>
      ${done ? `<div class="card"><p>${q.options[Q.picked] === q.correct ? '<b class="wo-ok">✓ Correct!</b>' : `<b class="wo-bad">✗ Not quite.</b> Correct: <b lang="it">${esc(q.correct)}</b>`} ${audioBtn(q.full)}</p><p lang="it"><b>${esc(q.full)}</b></p><p class="muted">${esc(q.why)}</p><button class="primary" onclick="tqNext()">${Q.i + 1 >= Q.qs.length ? 'See score' : 'Next'}</button></div>` : ''}
      <button onclick="tqMenu()">← Quit</button>`;
  };
  VIEWS.tenses = view;
  VIEWS.tensequiz = quizView;
  window.tensesData = {RULES, BONUS, sentence, timeQuestion, formQuestion, T, findForm, STORIES, KEYMAP, OF_RULE};

  // Hooks in the verb explorer
  const oldVerbs = VIEWS.verbs;
  VIEWS.verbs = function () {
    return oldVerbs().replace(/(<h1>🔤 Verb explorer<\/h1><p class="muted">[^<]*<\/p>)/, `$1<p><button class="primary" onclick="go('tenses')">🕰️ Which tense? The 7 rules</button> <button onclick="tqMenu()">🎯 Tense quiz</button></p>`);
  };
  const oldResult = window.verbResult;
  window.verbResult = function () {
    oldResult.apply(this, arguments);
    const v = VERBS[vi], box = document.getElementById('vr');
    const h2 = box && box.querySelector('h2');
    if (v && h2) h2.insertAdjacentHTML('afterend', `<p class="cs-note tn-tag"><b>${esc(tagOf(v, pi, ti))}</b></p>`);
    if (v && box) box.insertAdjacentHTML('afterbegin', `<div class="card"><button class="primary" onclick="tnOpen('${v.it.replace(/'/g, "\\'")}')">🕰️ See “${esc(v.it)}” in the 7 rules, every time period</button></div>`);
  };
})();
