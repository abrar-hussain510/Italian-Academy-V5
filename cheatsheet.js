/* Verb cheat sheet: endings for every person and tense. Page (VIEWS.cheat) and a compact copy inside each lesson's Build step. */
(function () {
  const P = ['io', 'tu', 'lui / lei', 'noi', 'voi', 'loro'];
  const E = s => `<b class="cs-end">${s}</b>`;
  // stem + bold ending for regular verbs
  const split = (stem, ends) => ends.map(e => `${stem}${E(e)}`);
  const table = (head, rows, note) => `<div class="cs-wrap"><table class="cs"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row">${c}</th>` : `<td lang="it">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${note ? `<p class="cs-note">${note}</p>` : ''}`;
  const byPerson = cols => P.map((p, i) => [p, ...cols.map(c => c[i])]);

  const SECTIONS = [
    ['1. Present: regular endings', () => table(['', '-ARE parlare', '-ERE vedere', '-IRE dormire', '-IRE + isc capire'],
      byPerson([split('parl', ['o', 'i', 'a', 'iamo', 'ate', 'ano']), split('ved', ['o', 'i', 'e', 'iamo', 'ete', 'ono']), split('dorm', ['o', 'i', 'e', 'iamo', 'ite', 'ono']), split('cap', ['isco', 'isci', 'isce', 'iamo', 'ite', 'iscono'])]),
      'Remember: io <b>-o</b> · tu <b>-i</b> · lui/lei <b>-a / -e</b> · noi <b>-iamo</b> · voi <b>-ate / -ete / -ite</b> · loro <b>-ano / -ono</b>. -isc verbs (capire, finire, preferire, spedire) add <b>isc</b> except noi and voi. Verbs in -care / -gare add h: cerchi, cerchiamo, paghi.')],
    ['2. Present: the most useful irregular verbs', () => table(['', 'essere be', 'avere have', 'fare do', 'andare go', 'stare stay', 'venire come'],
      byPerson([['sono', 'sei', 'è', 'siamo', 'siete', 'sono'], ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'], ['faccio', 'fai', 'fa', 'facciamo', 'fate', 'fanno'], ['vado', 'vai', 'va', 'andiamo', 'andate', 'vanno'], ['sto', 'stai', 'sta', 'stiamo', 'state', 'stanno'], ['vengo', 'vieni', 'viene', 'veniamo', 'venite', 'vengono']])) +
      table(['', 'volere want', 'potere can', 'dovere must', 'sapere know', 'uscire go out', 'dire say'],
      byPerson([['voglio', 'vuoi', 'vuole', 'vogliamo', 'volete', 'vogliono'], ['posso', 'puoi', 'può', 'possiamo', 'potete', 'possono'], ['devo', 'devi', 'deve', 'dobbiamo', 'dovete', 'devono'], ['so', 'sai', 'sa', 'sappiamo', 'sapete', 'sanno'], ['esco', 'esci', 'esce', 'usciamo', 'uscite', 'escono'], ['dico', 'dici', 'dice', 'diciamo', 'dite', 'dicono']]))],
    ['3. Past (passato prossimo): helper + participle', () => table(['', 'with avere (most verbs)', 'with essere (go, come, stay, arrive…)'],
      byPerson([['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'].map(a => `${E(a)} parlato`), ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'].map((a, i) => `${E(a)} andat${i === 3 || i === 4 || i === 5 ? 'i / e' : 'o / a'}`)])) +
      table(['Ending', 'Participle', 'Example'], [['-are', E('-ato'), 'parlare → parlato'], ['-ere', E('-uto'), 'vedere → veduto · avere → avuto'], ['-ire', E('-ito'), 'dormire → dormito']],
        'Essere verbs: the participle agrees with the subject (Maria è andata, loro sono andati). Avere verbs never change. Irregular participles to learn: fatto, detto, visto, preso, scritto, letto, aperto, chiuso, messo, perso, scelto, bevuto, venuto, stato.')],
    ['4. Imperfect (used to / was doing)', () => table(['', '-ARE parlare', '-ERE vedere', '-IRE dormire', 'essere'],
      byPerson([split('parl', ['avo', 'avi', 'ava', 'avamo', 'avate', 'avano']), split('ved', ['evo', 'evi', 'eva', 'evamo', 'evate', 'evano']), split('dorm', ['ivo', 'ivi', 'iva', 'ivamo', 'ivate', 'ivano']), ['ero', 'eri', 'era', 'eravamo', 'eravate', 'erano']]),
      'Same pattern for all three: v + vowel (<b>-av- / -ev- / -iv-</b>) + <b>-o, -i, -a, -amo, -ate, -ano</b>.')],
    ['5. Future (will)', () => table(['', 'parlare', 'vedere', 'dormire', 'essere'],
      byPerson([split('parler', ['ò', 'ai', 'à', 'emo', 'ete', 'anno']), split('vedr', ['ò', 'ai', 'à', 'emo', 'ete', 'anno']), split('dormir', ['ò', 'ai', 'à', 'emo', 'ete', 'anno']), split('sar', ['ò', 'ai', 'à', 'emo', 'ete', 'anno'])]),
      'Endings: <b>-ò, -ai, -à, -emo, -ete, -anno</b>. -are verbs change to -er-: parlare → parler-. Short stems: avere avr- · andare andr- · fare far- · dare dar- · stare star- · venire verr- · potere potr- · volere vorr- · dovere dovr- · vedere vedr- · sapere sapr-.')],
    ['6. Conditional (would / polite requests)', () => table(['', 'parlare', 'volere', 'potere', 'essere'],
      byPerson([split('parler', ['ei', 'esti', 'ebbe', 'emmo', 'este', 'ebbero']), split('vorr', ['ei', 'esti', 'ebbe', 'emmo', 'este', 'ebbero']), split('potr', ['ei', 'esti', 'ebbe', 'emmo', 'este', 'ebbero']), split('sar', ['ei', 'esti', 'ebbe', 'emmo', 'este', 'ebbero'])]),
      'Same stems as the future. Most useful: <i lang="it">Vorrei un caffè.</i> = I would like a coffee. <i lang="it">Potrei entrare?</i> = Could I come in?')],
    ['7. Commands (imperative)', () => table(['', '-ARE parlare', '-ERE vedere', '-IRE dormire'],
      [['tu', `${E('parla!')}`, `${E('vedi!')}`, `${E('dormi!')}`], ['Lei (formal)', E('parli!'), E('veda!'), E('dorma!')], ['noi (let’s)', E('parliamo!'), E('vediamo!'), E('dormiamo!')], ['voi', E('parlate!'), E('vedete!'), E('dormite!')]],
      'No to a friend: <b>non + infinitive</b> (Non parlare!). Irregular tu: va’ / vai · fa’ · di’ · da’ · sta’ · sii. Pronouns attach: Dimmi! Scusami!')],
    ['8. Reflexive verbs (chiamarsi, alzarsi…)', () => table(['', 'pronoun', 'chiamarsi', 'alzarsi'],
      [['io', E('mi'), 'chiamo', 'alzo'], ['tu', E('ti'), 'chiami', 'alzi'], ['lui / lei', E('si'), 'chiama', 'alza'], ['noi', E('ci'), 'chiamiamo', 'alziamo'], ['voi', E('vi'), 'chiamate', 'alzate'], ['loro', E('si'), 'chiamano', 'alzano']],
      'Pronoun goes before the verb: <i lang="it">Mi chiamo Abrar.</i> = My name is Abrar (I call myself). Past uses essere: mi sono alzato/a.')],
    ['9. Doing right now (stare + gerund)', () => table(['', '-ARE', '-ERE / -IRE'],
      [['ending', E('-ando'), E('-endo')], ['example', 'parlare → sto parlando', 'vedere → sto vedendo · dormire → sto dormendo']],
      'sto, stai, sta, stiamo, state, stanno + gerund. <i lang="it">Sto studiando.</i> = I am studying.')]
  ];
  const body = () => SECTIONS.map(([title, fn]) => `<details class="cs-sec"><summary>${title}</summary>${fn()}</details>`).join('');
  window.verbCheatHtml = body;
  window.verbCheatBlock = () => `<details class="wo-cheat"><summary>Verb cheat sheet: endings for every person</summary>${body()}<button class="primary" onclick="go('endquiz')">Practise with the endings quiz</button></details>`;
  if (typeof VIEWS !== 'undefined') {
    VIEWS.cheat = () => `<section class="hero4"><h1>Verb cheat sheet</h1><p>Endings for every person. Tap a title to open it.</p></section>${body().split('<details class="cs-sec">').join('<details class="cs-sec" open>')}<button class="primary" onclick="go('endquiz')">Practise with the endings quiz</button> <button onclick="go('helpers')">Helping words (al, nel, sulla…)</button> <button onclick="go('verbs4')">← Verbs</button>`;
  }
})();
