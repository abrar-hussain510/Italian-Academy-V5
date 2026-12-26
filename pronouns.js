/* Pronouns & possessives lesson: tu / ti / te / tuo / tua / tuoi / tue, and every other person. */
(function () {
  const JOB = {subject: 'subject (who does it)', direct: 'direct object (receives it)', indirect: 'to / for someone', prep: 'after a preposition (con, per, di…)', poss: 'possessive (belongs to)', refl: 'reflexive (myself, yourself…)'};
  // who: [Italian, English subject, object, possessive, rows [form, job, italian, english]]
  const PERSONS = [
    {who: 'io', en: 'I · me · my', fam: ['io', 'mi', 'me', 'mio'], rows: [
      ['io', 'subject', 'Io sono Abrar.', 'I am Abrar.'],
      ['mi', 'direct', 'Mi chiami domani?', 'Will you call me tomorrow?'],
      ['mi', 'indirect', 'Mi scrivi una mail?', 'Will you write me an email?'],
      ['mi', 'refl', 'Mi chiamo Abrar.', 'My name is Abrar. (I call myself)'],
      ['me', 'prep', 'Vieni con me?', 'Are you coming with me?']]},
    {who: 'tu', en: 'you · you · your', fam: ['tu', 'ti', 'te', 'tuo'], rows: [
      ['tu', 'subject', 'Tu parli bene l’italiano.', 'You speak Italian well.'],
      ['ti', 'direct', 'Ti vedo domani.', 'I see you tomorrow.'],
      ['ti', 'indirect', 'Ti scrivo una mail.', 'I write you an email.'],
      ['ti', 'refl', 'Come ti chiami?', 'What is your name? (How do you call yourself?)'],
      ['te', 'prep', 'Questo regalo è per te.', 'This gift is for you.']]},
    {who: 'lui', en: 'he · him · his', fam: ['lui', 'lo', 'gli', 'suo'], rows: [
      ['lui', 'subject', 'Lui lavora in banca.', 'He works in a bank.'],
      ['lo', 'direct', 'Lo vedo ogni giorno.', 'I see him every day.'],
      ['gli', 'indirect', 'Gli parlo domani.', 'I speak to him tomorrow.'],
      ['lui', 'prep', 'Esco con lui.', 'I go out with him.']]},
    {who: 'lei', en: 'she · her · her', fam: ['lei', 'la', 'le', 'suo'], rows: [
      ['lei', 'subject', 'Lei abita a Roma.', 'She lives in Rome.'],
      ['la', 'direct', 'La chiamo stasera.', 'I call her this evening.'],
      ['le', 'indirect', 'Le scrivo una mail.', 'I write her an email.'],
      ['lei', 'prep', 'Parlo di lei.', 'I speak about her.']]},
    {who: 'noi', en: 'we · us · our', fam: ['noi', 'ci', 'nostro', 'nostra'], rows: [
      ['noi', 'subject', 'Noi abitiamo a Cressa.', 'We live in Cressa.'],
      ['ci', 'direct', 'Maria ci aspetta alla stazione.', 'Maria waits for us at the station.'],
      ['ci', 'indirect', 'Ci scrivi una mail?', 'Will you write us an email?'],
      ['noi', 'prep', 'Vieni con noi?', 'Are you coming with us?']]},
    {who: 'voi', en: 'you (plural) · you · your', fam: ['voi', 'vi', 'vostro', 'vostra'], rows: [
      ['voi', 'subject', 'Voi siete in ritardo.', 'You (all) are late.'],
      ['vi', 'direct', 'Vi aspetto alla stazione.', 'I wait for you at the station.'],
      ['vi', 'indirect', 'Vi do una notizia.', 'I give you some news.'],
      ['voi', 'prep', 'Questo è per voi.', 'This is for you (all).']]},
    {who: 'loro', en: 'they · them · their', fam: ['loro', 'li', 'gli', 'le'], rows: [
      ['loro', 'subject', 'Loro arrivano alle nove.', 'They arrive at nine.'],
      ['li', 'direct', 'Li vedo spesso.', 'I often see them. (masculine / mixed group)'],
      ['le', 'direct', 'Le vedo spesso.', 'I often see them. (all women or feminine things)'],
      ['gli', 'indirect', 'Gli dico la verità.', 'I tell them the truth.'],
      ['loro', 'prep', 'Parlo di loro.', 'I speak about them.']]}
  ];
  // possessives: id, English, rows [form, article, gender tag, noun, italian, english]
  const POSS = [
    {id: 'mio', en: 'my', rows: [
      ['mio', 'il', 'masculine singular', 'il libro', 'Il mio libro è sul tavolo.', 'My book is on the table.'],
      ['mia', 'la', 'feminine singular', 'la casa', 'La mia casa è a Milano.', 'My house is in Milan.'],
      ['miei', 'i', 'masculine plural', 'i libri', 'I miei amici sono qui.', 'My friends are here.'],
      ['mie', 'le', 'feminine plural', 'le chiavi', 'Le mie chiavi sono nella borsa.', 'My keys are in the bag.']]},
    {id: 'tuo', en: 'your (one person, “tu”)', rows: [
      ['tuo', 'il', 'masculine singular', 'il telefono', 'Dov’è il tuo telefono?', 'Where is your phone?'],
      ['tua', 'la', 'feminine singular', 'la tessera', 'La tua tessera è sulla sedia.', 'Your card is on the chair.'],
      ['tuoi', 'i', 'masculine plural', 'i genitori', 'I tuoi genitori abitano a Roma.', 'Your parents live in Rome.'],
      ['tue', 'le', 'feminine plural', 'le scarpe', 'Le tue scarpe sono belle.', 'Your shoes are beautiful.']]},
    {id: 'suo', en: 'his · her · its · formal your (Suo)', rows: [
      ['suo', 'il', 'masculine singular', 'il cognome', 'Il suo cognome è Rossi.', 'His / her surname is Rossi.'],
      ['sua', 'la', 'feminine singular', 'la macchina', 'La sua macchina è rossa.', 'His / her car is red.'],
      ['suoi', 'i', 'masculine plural', 'i figli', 'I suoi figli studiano a Torino.', 'His / her children study in Turin.'],
      ['sue', 'le', 'feminine plural', 'le amiche', 'Le sue amiche arrivano alle nove.', 'His / her friends arrive at nine.']]},
    {id: 'nostro', en: 'our', rows: [
      ['nostro', 'il', 'masculine singular', 'l’ufficio', 'Il nostro ufficio è in centro.', 'Our office is in the centre.'],
      ['nostra', 'la', 'feminine singular', 'la scuola', 'La nostra scuola è grande.', 'Our school is big.'],
      ['nostri', 'i', 'masculine plural', 'i colleghi', 'I nostri colleghi sono gentili.', 'Our colleagues are kind.'],
      ['nostre', 'le', 'feminine plural', 'le borse', 'Le nostre borse sono qui.', 'Our bags are here.']]},
    {id: 'vostro', en: 'your (several people, “voi”)', rows: [
      ['vostro', 'il', 'masculine singular', 'il treno', 'Il vostro treno parte alle dieci.', 'Your train leaves at ten.'],
      ['vostra', 'la', 'feminine singular', 'la camera', 'La vostra camera è al primo piano.', 'Your room is on the first floor.'],
      ['vostri', 'i', 'masculine plural', 'i documenti', 'I vostri documenti sono pronti.', 'Your documents are ready.'],
      ['vostre', 'le', 'feminine plural', 'le amiche', 'Le vostre amiche sono simpatiche.', 'Your friends are nice.']]},
    {id: 'loro', en: 'their (never changes)', rows: [
      ['loro', 'il', 'masculine singular', 'il cane', 'Il loro cane è piccolo.', 'Their dog is small.'],
      ['loro', 'la', 'feminine singular', 'la casa', 'La loro casa è vicino al parco.', 'Their house is near the park.'],
      ['loro', 'i', 'masculine plural', 'i figli', 'I loro figli giocano nel parco.', 'Their children play in the park.'],
      ['loro', 'le', 'feminine plural', 'le amiche', 'Le loro amiche arrivano oggi.', 'Their friends arrive today.']]}
  ];
  const cls = g => /masculine/.test(g) ? 'm' : 'f';
  const personRow = (who, [form, job, it, en]) => `<div class="hw-row hw-mf"><div class="hw-form"><b lang="it">${esc(form)}</b> ${audioBtn(form)}<span class="hw-sum">${esc(who)}</span></div><div class="hw-body"><p class="hw-mean"><b>${esc(form)}</b> · ${esc(JOB[job])}</p><p class="hw-ex" lang="it"><i>${esc(it)}</i> ${audioBtn(it)}</p><p class="muted">${esc(en)}</p></div></div>`;
  const possRow = (p, [form, art, g, noun, it, en]) => `<div class="hw-row hw-${cls(g)}"><div class="hw-form"><b lang="it">${esc(art === 'il' || art === 'la' || art === 'i' || art === 'le' ? art + ' ' + form : form)}</b> ${audioBtn(art + ' ' + form)}<span class="hw-sum">${esc(p.id)}</span></div><div class="hw-body"><p class="hw-mean"><b>${esc(form)} = ${esc(p.en.split(' (')[0])}</b></p><p><span class="hw-tag hw-${cls(g)}">${esc(g)}</span> <span class="hw-for">goes with: ${esc(noun)}</span></p><p class="hw-ex" lang="it"><i>${esc(it)}</i> ${audioBtn(it)}</p><p class="muted">${esc(en)}</p></div></div>`;

  // The 7 rules: [title, question to ask, English idea, forms by person (io,tu,lui,lei,noi,voi,loro), tip, examples [it,en]]
  const RULES = [
    ['The doer of the action → subject pronoun', 'Who does the action?', 'English: I, you, he, she, we, they',
      ['io', 'tu', 'lui', 'lei', 'noi', 'voi', 'loro'], 'Italian often drops it, because the verb ending already shows who: <i lang="it">Parli bene</i> = (you) speak well. Use it to stress or to contrast.',
      [['Tu parli bene l’italiano.', 'You speak Italian well.'], ['Parli bene l’italiano.', '(You) speak Italian well. (tu dropped)'], ['Lui lavora in banca, io lavoro in un negozio.', 'He works in a bank, I work in a shop.']]],
    ['Receives the action directly → direct object', 'Who or what gets the action? (I see HIM, I call YOU)', 'English: me, you, him, her, us, them',
      ['mi', 'ti', 'lo', 'la', 'ci', 'vi', 'li / le'], 'Place it <b>before the verb</b>. lo / la shorten to l’ before a vowel: <i lang="it">L’ho visto.</i> = I saw him.',
      [['Ti vedo domani.', 'I see you tomorrow.'], ['Lo vedo ogni giorno.', 'I see him every day.'], ['La chiamo stasera.', 'I call her this evening.']]],
    ['“To” or “for” someone → indirect object', 'Is there an English “to” or “for” (tell, give, write, phone, ask, speak)?', 'English: to me, to you, to him, to her, to us, to them',
      ['mi', 'ti', 'gli', 'le', 'ci', 'vi', 'gli'], 'The key difference: <b>him = lo</b> (direct), <b>to him = gli</b>. <b>her = la</b>, <b>to her = le</b>. Verbs: dire, dare, scrivere, telefonare, parlare, chiedere.',
      [['Ti scrivo una mail.', 'I write you an email. (to you)'], ['Gli parlo domani.', 'I speak to him tomorrow.'], ['Le dico la verità.', 'I tell her the truth.']]],
    ['After a preposition → stressed pronoun', 'Is it right after con, per, di, da, a, su, tra, senza?', 'English: with me, for you, about him…',
      ['me', 'te', 'lui', 'lei', 'noi', 'voi', 'loro'], 'Only io → <b>me</b> and tu → <b>te</b> change. Never “con tu”. Also for emphasis: <i lang="it">A me piace, a te no.</i>',
      [['Questo regalo è per te.', 'This gift is for you.'], ['Vieni con me?', 'Are you coming with me?'], ['Parlo di lei.', 'I speak about her.']]],
    ['The action returns to the doer → reflexive', 'Does the person do it to themselves? (call oneself, get up, feel)', 'English: myself, yourself, himself…',
      ['mi', 'ti', 'si', 'si', 'ci', 'vi', 'si'], 'Verbs ending in -si: chiamarsi, alzarsi, svegliarsi, sentirsi, lavarsi. Goes before the verb.',
      [['Mi chiamo Abrar.', 'My name is Abrar. (I call myself Abrar)'], ['Come ti chiami?', 'What is your name? (How do you call yourself?)'], ['Ci alziamo alle sette.', 'We get up at seven.']]],
    ['Belongs to someone → possessive, matching the THING', 'Does something belong to a person? Then check the thing: masculine or feminine, one or many?', 'English: my, your, his/her, our, your, their',
      ['mio', 'tuo', 'suo', 'suo', 'nostro', 'vostro', 'loro'], 'Four forms: <b>-o, -a, -i, -e</b> (tuo, tua, tuoi, tue). It follows the <b>noun</b>, not the owner: <i lang="it">la sua casa</i> = his house or her house.',
      [['La tua tessera è sulla sedia.', 'Your card is on the chair. (tessera = feminine singular → tua)'], ['I tuoi genitori abitano a Roma.', 'Your parents live in Rome. (masculine plural → tuoi)'], ['Le tue scarpe sono belle.', 'Your shoes are beautiful. (feminine plural → tue)']]],
    ['Use the article, except for singular family', 'Is it a singular family member (mother, father, sister)?', 'English has no article here: “my book”. Italian says “the my book”.',
      ['il mio', 'il tuo', 'il suo', 'il suo', 'il nostro', 'il vostro', 'il loro'], '<b>Always the article:</b> il mio libro, la mia casa. <b>No article, singular family:</b> mia madre, tuo padre, sua sorella. <b>Plural family has it:</b> i miei fratelli. <b>loro always has it:</b> la loro madre. suo is unclear? say <i lang="it">la casa di lui / di lei</i>.',
      [['Il mio libro è sul tavolo.', 'My book is on the table.'], ['Mia madre è a casa.', 'My mother is at home. (no article)'], ['I miei fratelli studiano.', 'My brothers study. (plural: article needed)']]]
  ];
  const PERS = ['io', 'tu', 'lui', 'lei', 'noi', 'voi', 'loro'];
  const ruleCard = ([title, ask, eng, forms, tip, ex], k) => `<div class="hw-rule"><p class="hw-rn"><span class="hw-num">${k + 1}</span> <b>${esc(title)}</b></p>
      <p class="hw-ask">Ask: ${esc(ask)}</p><p class="muted">${esc(eng)}</p>
      <div class="cs-wrap"><table class="cs hw-wrap"><thead><tr>${PERS.map(p => `<th>${p}</th>`).join('')}</tr></thead><tbody><tr>${forms.map((f, i) => `<td lang="it" class="${i === 1 ? 'hw-hi' : ''}"><b>${esc(f)}</b></td>`).join('')}</tr></tbody></table></div>
      <p class="cs-note">${tip}</p>
      ${ex.map(([it, en]) => `<p class="hw-ex" lang="it"><i>${esc(it)}</i> ${audioBtn(it)}<br><span class="muted" lang="en">${esc(en)}</span></p>`).join('')}</div>`;
  const grid = () => `<div class="cs-wrap"><table class="cs hw-wrap"><thead><tr><th>Person</th><th>Subject<br>(does it)</th><th>Direct<br>(receives it)</th><th>To / for<br>someone</th><th>After a<br>preposition</th><th>Possessive<br>(belongs)</th></tr></thead><tbody>
    ${[['io (I)', 'io', 'mi', 'mi', 'me', 'mio'], ['tu (you)', 'tu', 'ti', 'ti', 'te', 'tuo'], ['lui (he)', 'lui', 'lo', 'gli', 'lui', 'suo'], ['lei (she)', 'lei', 'la', 'le', 'lei', 'suo'], ['Lei (formal you)', 'Lei', 'La', 'Le', 'Lei', 'Suo'], ['noi (we)', 'noi', 'ci', 'ci', 'noi', 'nostro'], ['voi (you all)', 'voi', 'vi', 'vi', 'voi', 'vostro'], ['loro (they)', 'loro', 'li / le', 'gli', 'loro', 'loro']].map((r, k) => `<tr class="${r[0].startsWith('tu') ? 'hw-hi' : ''}"><th scope="row">${esc(r[0])}</th>${r.slice(1).map(c => `<td lang="it"><b>${esc(c)}</b></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const agree = () => `<div class="cs-wrap"><table class="cs hw-wrap"><thead><tr><th aria-label="Person"></th><th>il … (m. sing.)</th><th>la … (f. sing.)</th><th>i … (m. pl.)</th><th>le … (f. pl.)</th></tr></thead><tbody>
    ${POSS.map(p => `<tr><th scope="row">${esc(p.id)}<br><small>${esc(p.en.split(' (')[0])}</small></th>${p.rows.map(r => `<td lang="it"><b>${esc(r[1] + ' ' + r[0])}</b></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const view = () => `<section class="hero4"><h1>Pronouns &amp; possessives</h1><p>tu · ti · te · tuo · tua · tuoi · tue, and every other person. Each form: its job, English meaning and an example.</p></section>
  <details class="cs-sec" open><summary>The 7 rules: which word, and when</summary>
    <p>English changes the word by <b>job</b>: <i>he / him / his</i>. Italian does the same. “tu” alone has <b>four jobs</b>: <b>tu</b> (you do it), <b>ti</b> (it happens to you), <b>te</b> (after a preposition), <b>tuo / tua / tuoi / tue</b> (belongs to you). Learn them with 7 rules. Ask the question in each rule and you will know the word.</p>
    <ol class="hw-uses">${RULES.map(r => `<li><b>${esc(r[0])}</b> <span class="muted">· ${esc(r[1])}</span></li>`).join('')}</ol></details>
  ${RULES.map((r, k) => `<details class="cs-sec"${k < 2 ? ' open' : ''}><summary>Rule ${k + 1}: ${esc(r[0])}</summary>${ruleCard(r, k)}</details>`).join('')}
  <details class="cs-sec" open><summary>The big grid: all persons, all jobs</summary>${grid()}<p class="cs-note">Read across: <b>tu · ti · te · tuo</b>. Lei with a capital L is the formal “you” (La ringrazio = I thank you).</p></details>
  <details class="cs-sec" open><summary>Possessives: they agree with the thing, not the owner</summary>
    <p>English: <i>his book</i> and <i>her book</i> are different words. Italian: <b>il suo libro</b> is both. The word follows the <b>noun</b> (masculine / feminine, singular / plural):</p>${agree()}
    <ul class="hw-uses"><li><b>Use the article:</b> il mio libro, la mia casa, i miei amici. (English has no “the”: Italian does.)</li><li><b>Family, singular, no article:</b> mia madre, mio padre, tua sorella, suo fratello. <b>Plural needs it:</b> i miei fratelli, le mie sorelle. <b>loro always needs it:</b> la loro madre.</li><li><b>suo = his, her, its</b>. If it is unclear whose it is, say <i lang="it">la casa di lui</i> (his house) or <i lang="it">la casa di lei</i> (her house).</li><li><b>Suo (capital)</b> = formal “your”: <i lang="it">Il Suo passaporto, signora.</i> = Your passport, madam.</li></ul></details>
  ${PERSONS.map(p => `<details class="cs-sec"${p.who === 'tu' ? ' open' : ''}><summary>${p.who} · ${p.en}</summary><p>Family: ${p.fam.map(f => `<b lang="it">${esc(f)}</b>`).join(' · ')}</p>${p.rows.map(r => personRow(p.who, r)).join('')}</details>`).join('')}
  ${POSS.map(p => `<details class="cs-sec"${p.id === 'tuo' || p.id === 'suo' ? ' open' : ''}><summary>${p.id} = ${p.en}</summary>${p.rows.map(r => possRow(p, r)).join('')}</details>`).join('')}
  <details class="cs-sec"><summary>Word order and position</summary><ul class="hw-uses"><li><b>Small pronouns go before the verb:</b> <i lang="it">Ti vedo. Lo chiamo. Mi piace.</i></li><li><b>With an infinitive they stick to the end:</b> <i lang="it">Voglio vederti.</i> = I want to see you. <i lang="it">Posso aiutarla?</i> = Can I help her?</li><li><b>Past:</b> lo / la shorten to l’: <i lang="it">L’ho visto.</i> = I saw him. <i lang="it">L’ho vista.</i> = I saw her. (ending agrees)</li><li><b>Emphasis:</b> <i lang="it">A me piace, a te no.</i> = I like it, you don’t.</li><li><b>Two together:</b> <i lang="it">Te lo dico.</i> = I tell it to you. (ti becomes te)</li></ul></details>
  <details class="cs-sec"><summary>Common mistakes</summary><ul class="hw-uses"><li><b>✗ tuo libro</b> → ✓ il tuo libro</li><li><b>✗ la suo casa</b> → ✓ la sua casa (casa is feminine)</li><li><b>✗ i tuo amici</b> → ✓ i tuoi amici (plural)</li><li><b>✗ con tu</b> → ✓ con te (after a preposition)</li><li><b>✗ Vedo ti</b> → ✓ Ti vedo (before the verb)</li><li><b>✗ il mia fratello</b> → ✓ mio fratello (family, singular: no article)</li><li><b>✗ la sua casa = only “her house”</b> → it can also be “his house”</li></ul></details>
  <button class="primary" onclick="prStart()">Practise: tu, ti, te, tuo…</button> <button onclick="go('helpers')">Helping words (al, nel…)</button> <button onclick="go('grammar4')">← Grammar</button>`;

  // ---------- practice ----------
  const rnd = n => Math.floor(Math.random() * n);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const RULE_OF = {subject: 1, direct: 2, indirect: 3, prep: 4, refl: 5};
  const items = [];
  PERSONS.forEach(p => p.rows.forEach(([form, job, it, en]) => items.push({kind: 'pron', form, it, en, choices: p.fam, hint: `person: ${p.who} (${p.en.split(' · ')[0]}) · job: ${JOB[job]}`, rule: `Rule ${RULE_OF[job]}: ${p.who}: ${p.fam.join(' · ')}. “${form}” is the ${JOB[job]} form.`})));
  POSS.filter(p => p.id !== 'loro').forEach(p => p.rows.forEach(([form, art, g, noun, it, en]) => items.push({kind: 'poss', form, it, en, choices: p.rows.map(r => r[0]), hint: `${p.en.split(' (')[0]} · the thing is ${noun} (${g})`, rule: `Rule 6: ${p.id} must match the thing owned: ${noun} is ${g}, so “${art} ${form}”. Forms: ${p.rows.map(r => r[0]).join(' · ')}.`})));
  const S = {qs: [], i: 0, score: 0, picked: null, wrong: [], on: false};
  function build(item) {
    const re = new RegExp('(^|[^a-zàèéìòù’])' + item.form.replace(/’/g, '[’\']') + '(?![a-zàèéìòù])', 'i');
    const blank = item.it.replace(re, (x, pre) => pre + '____');
    const others = shuffle(item.choices.filter(c => c !== item.form)).slice(0, 3);
    return {...item, blank, options: shuffle([item.form, ...others])};
  }
  window.prStart = function () { S.qs = shuffle(items).slice(0, 10).map(build); S.i = 0; S.score = 0; S.picked = null; S.wrong = []; S.on = true; go('pronquiz'); };
  window.prPick = function (k) { if (S.picked !== null) return; const q = S.qs[S.i]; S.picked = k; if (q.options[k] === q.form) S.score++; else { S.wrong.push(q); window.recordMistake?.({q: `${q.blank} (${q.en})`, a: q.form, opts: q.options, why: q.rule, src: 'Pronouns quiz'}); } render(); };
  window.prNext = function () { S.i++; S.picked = null; render(); };
  const quizView = () => {
    if (!S.on) return `<section class="hero4"><h1>Pronouns quiz</h1></section><button class="primary" onclick="prStart()">Start</button> <button onclick="go('pronouns')">← Lesson</button>`;
    if (S.i >= S.qs.length) return `<section class="hero4"><h1>${S.score} / ${S.qs.length}</h1><p>${S.score >= 9 ? 'Excellent!' : S.score >= 7 ? 'Good work.' : 'Keep practising: re-read the four questions at the top.'}</p></section>
      ${S.wrong.length ? `<div class="card"><h2>Review your mistakes</h2>${S.wrong.map(q => `<p lang="it"><b>${esc(q.it)}</b> ${audioBtn(q.it)}<br><small class="muted">${esc(q.en)} · ${esc(q.rule)}</small></p>`).join('')}</div>` : '<div class="card"><p>No mistakes. 🎉</p></div>'}
      <button class="primary" onclick="prStart()">Try again</button> <button onclick="go('pronouns')">← Lesson</button>`;
    const q = S.qs[S.i], done = S.picked !== null;
    return `<section class="hero4"><small>Pronouns · ${S.i + 1} of ${S.qs.length} · score ${S.score}</small><h1 style="font-size:21px" lang="it">${esc(q.blank)}</h1><p>${esc(q.en)}</p><small>${esc(q.hint)}</small></section>
      <div class="eq-choices">${q.options.map((c, k) => `<button class="eq-choice${done ? (c === q.form ? ' eq-right' : k === S.picked ? ' eq-wrong' : '') : ''}" lang="it" ${done ? 'disabled' : ''} onclick="prPick(${k})">${esc(c)}</button>`).join('')}</div>
      ${done ? `<div class="card"><p>${q.options[S.picked] === q.form ? '<b class="wo-ok">✓ Correct!</b>' : `<b class="wo-bad">✗ Not quite.</b> Correct: <b lang="it">${esc(q.form)}</b>`} ${audioBtn(q.it)}</p><p class="muted">${esc(q.rule)}</p><button class="primary" onclick="prNext()">${S.i + 1 >= S.qs.length ? 'See score' : 'Next'}</button></div>` : ''}
      <button onclick="go('pronouns')">← Quit</button>`;
  };
  window.pronounData = {PERSONS, POSS, items};
  if (typeof VIEWS !== 'undefined') { VIEWS.pronouns = view; VIEWS.pronquiz = quizView; }
})();
