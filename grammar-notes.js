/* Auto "Remember" notes for vocabulary examples: articulated prepositions (sulla, nel, dal...) and c’è / ci sono. */
(function () {
  const ART = {il: 'the (masc.)', lo: 'the (masc., before s+consonant, z, gn)', 'l’': 'the (before a vowel)', la: 'the (fem.)', i: 'the (masc. plural)', gli: 'the (masc. plural, before vowel, s+consonant, z)', le: 'the (fem. plural)'};
  const PREP = {
    a: ['to / at', {il: 'al', lo: 'allo', 'l’': 'all’', la: 'alla', i: 'ai', gli: 'agli', le: 'alle'}],
    da: ['from / by', {il: 'dal', lo: 'dallo', 'l’': 'dall’', la: 'dalla', i: 'dai', gli: 'dagli', le: 'dalle'}],
    di: ['of', {il: 'del', lo: 'dello', 'l’': 'dell’', la: 'della', i: 'dei', gli: 'degli', le: 'delle'}],
    in: ['in', {il: 'nel', lo: 'nello', 'l’': 'nell’', la: 'nella', i: 'nei', gli: 'negli', le: 'nelle'}],
    su: ['on', {il: 'sul', lo: 'sullo', 'l’': 'sull’', la: 'sulla', i: 'sui', gli: 'sugli', le: 'sulle'}],
    con: ['with', {il: 'col', i: 'coi'}]
  };
  const LOOKUP = {};
  for (const [prep, [meaning, forms]] of Object.entries(PREP)) {
    for (const [art, form] of Object.entries(forms)) LOOKUP[form] = {prep, art, meaning, forms};
  }
  const AMBIGUOUS = new Set(['dai', 'col', 'coi', 'dei']);
  window.grammarNotes = function (example) {
    if (typeof example !== 'string') return null;
    const tokens = (example.toLowerCase().replace(/[’']/g, '’').match(/[a-zàèéìòù]+’?/g) || []);
    const lines = [], seen = new Set();
    for (const token of tokens) {
      const info = LOOKUP[token];
      if (!info || seen.has(token) || (AMBIGUOUS.has(token) && token !== 'dei' && !(token === 'dai' && !/\bdai\s*[,!]/i.test(example)))) continue;
      if (lines.length >= 4) break;
      seen.add(token);
      const art = info.art === 'l’' ? 'l’' : info.art;
      const join = info.art === 'l’' ? `${info.prep} + l’` : `${info.prep} + ${art}`;
      lines.push(`${token} = ${join}. ${info.prep} = ${info.meaning} · ${art} = ${ART[info.art]}. The two words join: ${join} → ${token}.`);
      lines.push(`Same family with “${info.prep}”: ${Object.values(info.forms).join(', ')}.`);
    }
    if (/c’è|ci sono/.test(example.toLowerCase().replace(/'/g, '’'))) {
      lines.push('c’è = ci + è = there is (one thing). ci sono = there are (more than one). Question: C’è…? Negative: Non c’è… / Non ci sono…');
    }
    return lines.length ? lines : null;
  };
})();
