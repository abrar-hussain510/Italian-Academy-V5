/* Helping words lesson: articles + prepositions (a, da, di, in, su) and how they merge (al, dal, del, nel, sul...). */
(function () {
  const ART = {
    il: ['il', 'masculine singular', 'before most consonants', 'il libro (book) · il tavolo (table) · il bar'],
    lo: ['lo', 'masculine singular', 'before s + consonant, z, gn, ps, x, y', 'lo studente (student) · lo zaino (backpack) · lo stadio'],
    'l’': ['l’', 'masculine or feminine singular', 'before any vowel', 'l’amico (m.) · l’ufficio (m.) · l’amica (f.) · l’aula (f.)'],
    la: ['la', 'feminine singular', 'before a consonant', 'la casa (house) · la borsa (bag) · la sedia (chair)'],
    i: ['i', 'masculine plural of il', 'plural of il', 'i libri · i tavoli · i bar'],
    gli: ['gli', 'masculine plural of lo and l’', 'plural of lo / l’ (masculine)', 'gli studenti · gli zaini · gli amici · gli uffici'],
    le: ['le', 'feminine plural of la and l’', 'plural of la / l’ (feminine)', 'le case · le borse · le amiche · le aule']
  };
  const ORDER = ['il', 'lo', 'l’', 'la', 'i', 'gli', 'le'];
  const GENDER = {il: 'm', lo: 'm', 'l’': 'm/f', la: 'f', i: 'm', gli: 'm', le: 'f'};
  // preposition -> {en, base meaning of the merged form, uses, how it joins, rows:[form, article, noun, italian, english]}
  const PREPS = [
    {id: 'a', title: 'a', en: 'to · at · in (with a city)', merged: 'to the / at the',
      join: 'a keeps its letter. il → l (a + il = al). lo, la, l’ → double l (allo, alla, all’). i, gli, le stay as they are (ai, agli, alle).',
      uses: ['Going to a place: Vado al bar. = I go to the bar.', 'Being at a point: Siamo alla stazione. = We are at the station.', 'Clock time: alle nove = at nine.', '“To” a person (indirect object): Do un regalo ai bambini. = I give a present to the children.', 'Cities need no article: a Roma, a Milano.'],
      rows: [
        ['al', 'il', 'il bar (m.)', 'Vado al bar.', 'I go to the bar.'],
        ['allo', 'lo', 'lo stadio (m.)', 'Andiamo allo stadio.', 'We go to the stadium.'],
        ['all’', 'l’', 'l’amico (m.)', 'Telefono all’amico.', 'I phone the friend.'],
        ['alla', 'la', 'la stazione (f.)', 'Siamo alla stazione.', 'We are at the station.'],
        ['ai', 'i', 'i bambini (m. pl.)', 'Do un regalo ai bambini.', 'I give a present to the children.'],
        ['agli', 'gli', 'gli studenti (m. pl.)', 'Il professore parla agli studenti.', 'The teacher speaks to the students.'],
        ['alle', 'le', 'le nove (f. pl.)', 'Arrivo alle nove.', 'I arrive at nine o’clock.']]},
    {id: 'da', title: 'da', en: 'from · by · at someone’s place · since', merged: 'from the / by the / at the … place',
      join: 'da keeps its letter. il → l (da + il = dal). lo, la, l’ → double l (dallo, dalla, dall’). i, gli, le stay (dai, dagli, dalle).',
      uses: ['Starting point (from): Il treno parte dalla stazione. = The train leaves from the station.', 'Going to or being at a person’s home or shop: Vado dal medico. = I go to the doctor’s.', 'Time from / since: Lavoro dalle otto alle cinque. = I work from eight to five.', '“By” the person who does something: scritto da Dante.'],
      rows: [
        ['dal', 'il', 'il medico (m.)', 'Vado dal medico.', 'I go to the doctor’s (office).'],
        ['dallo', 'lo', 'lo zio (m.)', 'Pranzo dallo zio.', 'I have lunch at my uncle’s.'],
        ['dall’', 'l’', 'l’aeroporto (m.)', 'Parto dall’aeroporto.', 'I leave from the airport.'],
        ['dalla', 'la', 'la stazione (f.)', 'Il treno parte dalla stazione.', 'The train leaves from the station.'],
        ['dai', 'i', 'i nonni (m. pl.)', 'Domenica andiamo dai nonni.', 'On Sunday we go to my grandparents’ house.'],
        ['dagli', 'gli', 'gli amici (m. pl.)', 'Ceno dagli amici.', 'I have dinner at my friends’ house.'],
        ['dalle', 'le', 'le otto (f. pl.)', 'Lavoro dalle otto alle cinque.', 'I work from eight to five.']]},
    {id: 'di', title: 'di', en: 'of · ’s · about · made of', merged: 'of the / ’s',
      join: 'di becomes de- before the article: de + l = del. del, dello, dell’, della, dei, degli, delle.',
      uses: ['Belonging (English ’s): la macchina dell’amico = the friend’s car.', 'Of / about: il titolo del libro = the title of the book.', 'Some (partitive): del pane = some bread · dei libri = some books.', 'Origin and material: Sono di Roma. = I am from Rome. Una borsa di pelle = a leather bag.'],
      rows: [
        ['del', 'il', 'il libro (m.)', 'Questo è il titolo del libro.', 'This is the title of the book.'],
        ['dello', 'lo', 'lo studente (m.)', 'Il nome dello studente è Luca.', 'The student’s name is Luca.'],
        ['dell’', 'l’', 'l’amico (m.)', 'La macchina dell’amico è rossa.', 'The friend’s car is red.'],
        ['della', 'la', 'la casa (f.)', 'Il colore della casa è bianco.', 'The colour of the house is white.'],
        ['dei', 'i', 'i ragazzi (m. pl.)', 'I libri dei ragazzi sono qui.', 'The boys’ books are here.'],
        ['degli', 'gli', 'gli amici (m. pl.)', 'Le foto degli amici sono belle.', 'The photos of the friends are beautiful.'],
        ['delle', 'le', 'le camere (f. pl.)', 'Le chiavi delle camere sono qui.', 'The keys of the rooms are here.']]},
    {id: 'in', title: 'in', en: 'in · into · by (transport)', merged: 'in the / into the',
      join: 'in becomes ne- before the article: ne + l = nel. nel, nello, nell’, nella, nei, negli, nelle.',
      uses: ['Inside a place: Nel negozio dico buongiorno. = In the shop I say good morning.', 'Inside a thing: Il passaporto è nella borsa. = The passport is in the bag.', 'Years and some times: nel 2026 = in 2026 · in estate = in summer.', 'No article for countries, transport and set phrases: in Italia, in treno, in macchina, in centro.'],
      rows: [
        ['nel', 'il', 'il negozio (m.)', 'Nel negozio dico buongiorno.', 'In the shop I say good morning.'],
        ['nello', 'lo', 'lo zaino (m.)', 'Il libro è nello zaino.', 'The book is in the backpack.'],
        ['nell’', 'l’', 'l’armadio (m.)', 'I vestiti sono nell’armadio.', 'The clothes are in the wardrobe.'],
        ['nella', 'la', 'la borsa (f.)', 'Il passaporto è nella borsa.', 'The passport is in the bag.'],
        ['nei', 'i', 'i cassetti (m. pl.)', 'Le penne sono nei cassetti.', 'The pens are in the drawers.'],
        ['negli', 'gli', 'gli uffici (m. pl.)', 'Negli uffici c’è il wifi.', 'There is wifi in the offices.'],
        ['nelle', 'le', 'le scuole (f. pl.)', 'Nelle scuole italiane si studia l’inglese.', 'In Italian schools they study English.']]},
    {id: 'su', title: 'su', en: 'on · on top of · about', merged: 'on the / about the',
      join: 'su keeps its letter. il → l (su + il = sul). lo, la, l’ → double l (sullo, sulla, sull’). i, gli, le stay (sui, sugli, sulle).',
      uses: ['On top of something: Il telefono è sul tavolo. = The phone is on the table.', 'On a surface: Sulla tessera c’è il mio nome. = My name is on the card.', 'About a topic: un libro sulla storia = a book about history.', '“Out of” in numbers: tre su dieci = three out of ten.'],
      rows: [
        ['sul', 'il', 'il tavolo (m.)', 'Il telefono è sul tavolo.', 'The phone is on the table.'],
        ['sullo', 'lo', 'lo scaffale (m.)', 'Il libro è sullo scaffale.', 'The book is on the shelf.'],
        ['sull’', 'l’', 'l’autobus (m.)', 'Sull’autobus c’è molta gente.', 'There are many people on the bus.'],
        ['sulla', 'la', 'la tessera (f.)', 'Sulla tessera c’è il mio nome.', 'My name is on the card.'],
        ['sui', 'i', 'i tavoli (m. pl.)', 'Sui tavoli ci sono i menu.', 'On the tables there are the menus.'],
        ['sugli', 'gli', 'gli scaffali (m. pl.)', 'Sugli scaffali ci sono molti libri.', 'On the shelves there are many books.'],
        ['sulle', 'le', 'le sedie (f. pl.)', 'Le borse sono sulle sedie.', 'The bags are on the chairs.']]}
  ];
  const tag = art => `<span class="hw-tag hw-${GENDER[art] === 'm' ? 'm' : GENDER[art] === 'f' ? 'f' : 'mf'}">${ART[art][1]}</span>`;
  const rowHtml = (p, [form, art, noun, it, en]) => `<div class="hw-row hw-${GENDER[art] === 'm' ? 'm' : GENDER[art] === 'f' ? 'f' : 'mf'}">
      <div class="hw-form"><b lang="it">${esc(form)}</b> ${audioBtn(form)}<span class="hw-sum">${esc(p.id)} + ${esc(art)}</span></div>
      <div class="hw-body"><p class="hw-mean"><b>${esc(form)} = ${esc(p.merged)}</b></p><p>${tag(art)} <span class="hw-for">before: ${esc(ART[art][2])}</span></p>
      <p class="hw-ex" lang="it">${esc(noun)} → <i>${esc(it)}</i> ${audioBtn(it)}</p><p class="muted">${esc(en)}</p></div></div>`;
  const matrix = () => `<div class="cs-wrap" tabindex="0" role="group" aria-label="Table"><table class="cs hw-matrix hw-wrap"><thead><tr><th>The…</th><th>Gender · number</th>${PREPS.map(p => `<th>${p.id}</th>`).join('')}</tr></thead><tbody>${ORDER.map(a => `<tr class="hw-${GENDER[a] === 'm' ? 'm' : GENDER[a] === 'f' ? 'f' : 'mf'}"><th scope="row">${esc(a)}</th><td>${esc(ART[a][1].replace(' of lo and l’', '').replace(' of il', '').replace(' of la and l’', ''))}</td>${PREPS.map(p => `<td lang="it"><b>${esc(p.rows.find(r => r[1] === a)[0])}</b></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  // Full lists: by English meaning, and A-Z of every merged form.
  const EN_OF = {a: 'to the / at the', da: 'from the / by the / at the … place', di: 'of the / some', in: 'in the / into the', su: 'on the / about the'};
  const GNAME = {il: 'masc. sing.', lo: 'masc. sing.', 'l’': 'masc./fem. sing.', la: 'fem. sing.', i: 'masc. plural', gli: 'masc. plural', le: 'fem. plural'};
  const TWO = [['con', 'with the', 'con il collega (with the colleague)'], ['per', 'for the', 'per il lavoro (for the work)'], ['tra', 'between the / among the', 'tra i libri (among the books)']];
  const byEnglish = () => `<div class="cs-wrap" tabindex="0" role="group" aria-label="Table"><table class="cs hw-wrap hw-full"><thead><tr><th>English</th>${ORDER.map(a => `<th class="hw-${GENDER[a] === 'm' ? 'm' : GENDER[a] === 'f' ? 'f' : 'mf'}">${esc(a)}<br><small>${esc(GNAME[a])}</small></th>`).join('')}</tr></thead><tbody>
    ${PREPS.map(p => `<tr><th scope="row">${esc(EN_OF[p.id].split(' / ')[0])}<br><small>${esc(p.id)}</small></th>${p.rows.map(r => `<td lang="it"><b>${esc(r[0])}</b></td>`).join('')}</tr>`).join('')}
    ${TWO.map(([w, en]) => `<tr class="hw-two"><th scope="row">${esc(en)}<br><small>${w} (2 words)</small></th>${ORDER.map(a => `<td lang="it">${esc(w + ' ' + a + (a === 'l’' ? '' : ''))}</td>`).join('')}</tr>`).join('')}
    </tbody></table></div>`;
  const azList = () => {
    const rows = PREPS.flatMap(p => p.rows.map(r => ({form: r[0], p, art: r[1], noun: r[2], it: r[3], en: r[4]}))).sort((x, y) => x.form.replace('’', '').localeCompare(y.form.replace('’', ''), 'it'));
    return `<div class="cs-wrap" tabindex="0" role="group" aria-label="Table"><table class="cs hw-wrap hw-az"><thead><tr><th>Italian</th><th>English · gender</th><th>Example</th></tr></thead><tbody>
    ${rows.map(r => `<tr class="hw-${GENDER[r.art] === 'm' ? 'm' : GENDER[r.art] === 'f' ? 'f' : 'mf'}"><th scope="row" lang="it">${esc(r.form)} ${audioBtn(r.form)}<br><small class="muted">${esc(r.p.id)} + ${esc(r.art)}</small></th>
      <td><b>${esc(EN_OF[r.p.id])}</b><br><small>${esc(GNAME[r.art])}</small></td>
      <td lang="it"><i>${esc(r.it)}</i> ${audioBtn(r.it)}<br><small class="muted" lang="en">${esc(r.en)}</small></td></tr>`).join('')}</tbody></table></div>`;
  };
  const view = () => `<section class="hero4"><h1>Helping words</h1><p>a, da, di, in, su + the: al, dal, del, nel, sul… Every form, with English, gender and use.</p></section>
  <details class="cs-sec" open><summary>The idea in 30 seconds</summary>
    <p>In English you say “<b>on the</b> table” and “<b>in the</b> bag”. In Italian these two small words <b>join into one</b>: su + il = <b lang="it">sul</b> tavolo, in + la = <b lang="it">nella</b> borsa.</p>
    <p>They also <b>change with the noun</b>: Italian has no “it”. Every noun, even a thing, is masculine or feminine, singular or plural. A table is masculine (il tavolo), a card is feminine (la tessera). So English has one “the”, and Italian has seven.</p>
    <p><b>3 steps:</b> 1) find the noun and its article (il, lo, l’, la, i, gli, le) 2) take the little word you need (a, da, di, in, su) 3) join them with the big table below.</p></details>
  <details class="cs-sec" open><summary>Step 1: the 7 forms of “the” (gender and number)</summary>
    <div class="cs-wrap" tabindex="0" role="group" aria-label="Table"><table class="cs hw-wrap"><thead><tr><th>Article</th><th>Gender · number</th><th>Use it before</th><th>Examples</th></tr></thead><tbody>${ORDER.map(a => `<tr class="hw-${GENDER[a] === 'm' ? 'm' : GENDER[a] === 'f' ? 'f' : 'mf'}"><th scope="row" lang="it">${esc(a)}</th><td>${esc(ART[a][1])}</td><td>${esc(ART[a][2])}</td><td lang="it" style="white-space:normal">${esc(ART[a][3])}</td></tr>`).join('')}</tbody></table></div>
    <p class="cs-note"><span class="hw-tag hw-m">masculine</span> <span class="hw-tag hw-f">feminine</span> <span class="hw-tag hw-mf">both</span>. Things have gender too: il tavolo (m.), la sedia (f.), l’ufficio (m.), l’aula (f.). Learn each noun with its article.</p></details>
  <details class="cs-sec" open><summary>Step 2: the big table (a, da, di, in, su + the)</summary>${matrix()}
    <p class="cs-note">Read across: <b>in + la = nella</b>, <b>su + gli = sugli</b>, <b>di + il = del</b>. Never write “in il”, “a il”, “di il”, “su la”: they must join. With <b>con</b>, <b>per</b>, <b>tra / fra</b> keep two words: con il, per la, tra i.</p></details>
  <details class="cs-sec" open><summary>Full list 1: find it by the English (on the, of the, to the…)</summary>${byEnglish()}
    <p class="cs-note">Pick the English row, then the column for the noun: <b>del</b> = of the (masc.), <b>della</b> = of the (fem.), <b>delle</b> = of the (fem. plural). <b>di</b> also means “some”: <i lang="it">delle mele</i> = some apples. <b>con, per, tra</b> stay as two words.</p></details>
  <details class="cs-sec" open><summary>Full list 2: all 35 forms A to Z, with English and an example</summary>${azList()}</details>
  ${PREPS.map(p => `<details class="cs-sec" open><summary>${p.title} = ${p.en}</summary>
    <p class="hw-join"><b>How it joins:</b> ${esc(p.join)}</p>
    <p><b>Use ${p.id} for:</b></p><ul class="hw-uses">${p.uses.map(u => `<li>${esc(u)}</li>`).join('')}</ul>
    ${p.rows.map(r => rowHtml(p, r)).join('')}</details>`).join('')}
  <details class="cs-sec"><summary>con, per, tra / fra: keep two words</summary>
    <div class="cs-wrap" tabindex="0" role="group" aria-label="Table"><table class="cs"><thead><tr><th>Word</th><th>English</th><th>Examples</th></tr></thead><tbody>
    <tr><th scope="row">con</th><td>with</td><td lang="it" style="white-space:normal">con il collega (with the colleague) · con la collega · con i colleghi · con le amiche. Spoken short form: col, coi (optional).</td></tr>
    <tr><th scope="row">per</th><td>for · to · through</td><td lang="it" style="white-space:normal">per il lavoro (for work) · per la strada · per gli amici</td></tr>
    <tr><th scope="row">tra / fra</th><td>between · among · in (time)</td><td lang="it" style="white-space:normal">tra i libri (among the books) · fra le due case · tra un’ora (in an hour)</td></tr></tbody></table></div></details>
  <details class="cs-sec"><summary>Small words that need no article</summary>
    <ul class="hw-uses"><li>a casa (at home) · a scuola · a letto · a lavoro</li><li>in Italia (in Italy) · in centro · in ufficio · in macchina · in treno</li><li>da Roma (from Rome) · di Marco (Marco’s) · di sera (in the evening)</li><li>Cities: a Roma, a Milano. Countries: in Italia, in Francia.</li></ul></details>
  <details class="cs-sec"><summary>Common mistakes</summary>
    <ul class="hw-uses"><li><b>✗ in il negozio</b> → ✓ nel negozio</li><li><b>✗ su la tessera</b> → ✓ sulla tessera</li><li><b>✗ al stazione</b> → ✓ alla stazione (stazione is feminine)</li><li><b>✗ nel borsa</b> → ✓ nella borsa (borsa is feminine)</li><li><b>✗ del amico</b> → ✓ dell’amico (before a vowel use dell’)</li><li><b>✗ sul zaino</b> → ✓ sullo zaino (lo before z)</li></ul></details>
  <button class="primary" onclick="hwStart()">Practise: choose the right word</button> <button onclick="go('prepositions')">Prepositions: di notte, a casa…</button> <button onclick="go('pronouns')">Pronouns &amp; possessives</button> <button onclick="go('articoli')">Articles page</button> <button onclick="go('grammar4')">← Grammar</button>`;

  // ---------- practice ----------
  const rnd = n => Math.floor(Math.random() * n);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const all = PREPS.flatMap(p => p.rows.map(r => ({p, form: r[0], art: r[1], noun: r[2], it: r[3], en: r[4]})));
  const S = {qs: [], i: 0, score: 0, picked: null, wrong: [], on: false};
  const bare = noun => noun.replace(/^(il|lo|l’|la|i|gli|le) ?/, '').replace(/ \(.*\)$/, '');
  function question(item) {
    const re = new RegExp('(^|[^a-zàèéìòù’])' + item.form.replace(/’/g, '[’\']') + '(?![a-zàèéìòù])', 'i');
    const m = item.it.match(re);
    const blank = m ? item.it.replace(re, (x, pre) => pre + '____') : item.it;
    const choices = shuffle([item.form, ...shuffle(item.p.rows.map(r => r[0]).filter(f => f !== item.form)).slice(0, 3)]);
    return {...item, blank, choices, hint: `${item.p.id} + ${item.noun.replace(/^(il|lo|l’|la|i|gli|le) ?/, '')}`};
  }
  window.hwStart = function () {
    S.qs = shuffle(all).slice(0, 10).map(question); S.i = 0; S.score = 0; S.picked = null; S.wrong = []; S.on = true;
    go('helpquiz');
  };
  window.hwPick = function (k) { if (S.picked !== null) return; const q = S.qs[S.i]; S.picked = k; if (q.choices[k] === q.form) S.score++; else { S.wrong.push(q); window.recordMistake?.({q: `${q.blank} (${q.en})`, a: q.form, opts: q.choices, why: `${q.p.id} + ${q.art} = ${q.form}. ${q.it}`, src: 'Helping words quiz'}); } render(); };
  window.hwNext = function () { S.i++; S.picked = null; render(); };
  const quizView = () => {
    if (!S.on) return `<section class="hero4"><h1>Helping words quiz</h1></section><button class="primary" onclick="hwStart()">Start</button> <button onclick="go('helpers')">← Lesson</button>`;
    if (S.i >= S.qs.length) return `<section class="hero4"><h1>${S.score} / ${S.qs.length}</h1><p>${S.score >= 9 ? 'Excellent!' : S.score >= 7 ? 'Good work.' : 'Keep practising: review the big table.'}</p></section>
      ${S.wrong.length ? `<div class="card"><h2>Review your mistakes</h2>${S.wrong.map(q => `<p lang="it"><b>${esc(q.it)}</b> ${audioBtn(q.it)}<br><small class="muted">${esc(q.p.id)} + ${esc(q.art)} = ${esc(q.form)} (${esc(ART[q.art][1])}) · ${esc(q.en)}</small></p>`).join('')}</div>` : '<div class="card"><p>No mistakes. 🎉</p></div>'}
      <button class="primary" onclick="hwStart()">Try again</button> <button onclick="go('helpers')">← Lesson</button>`;
    const q = S.qs[S.i], done = S.picked !== null;
    return `<section class="hero4"><small>Helping words · ${S.i + 1} of ${S.qs.length} · score ${S.score}</small><h1 style="font-size:21px" lang="it">${esc(q.blank)}</h1><p>${esc(q.en)}</p><small>Use: ${esc(q.hint)} (${esc(ART[q.art][1])})</small></section>
      <div class="eq-choices">${q.choices.map((c, k) => `<button class="eq-choice${done ? (c === q.form ? ' eq-right' : k === S.picked ? ' eq-wrong' : '') : ''}" lang="it" ${done ? 'disabled' : ''} onclick="hwPick(${k})">${esc(c)}</button>`).join('')}</div>
      ${done ? `<div class="card"><p>${q.choices[S.picked] === q.form ? '<b class="wo-ok">✓ Correct!</b>' : `<b class="wo-bad">✗ Not quite.</b> Correct: <b lang="it">${esc(q.form)}</b>`} ${audioBtn(q.it)}</p><p class="muted">${esc(q.p.id)} + ${esc(q.art)} = <b>${esc(q.form)}</b> = ${esc(q.p.merged)}. ${esc(q.noun)} is ${esc(ART[q.art][1])}.</p><button class="primary" onclick="hwNext()">${S.i + 1 >= S.qs.length ? 'See score' : 'Next'}</button></div>` : ''}
      <button onclick="go('helpers')">← Quit</button>`;
  };
  window.helpersData = {PREPS, ART, all};
  if (typeof VIEWS !== 'undefined') { VIEWS.helpers = view; VIEWS.helpquiz = quizView; }
})();
