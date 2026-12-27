'use strict';

/* All the forms of the describing words in Vocabulary families (nuovo, nuova, nuovi, nuove), words for people (direttore, direttrice), and quiz sentences about the endings.
   Loaded after families.js and before word-quiz.js. r.f = the forms, shown on the card and found by the search. */
(function () {
  const four = w => {
    if (/ista$/.test(w)) return [w, w.slice(0, -1) + 'i', w.slice(0, -1) + 'e'];
    if (/e$/.test(w)) return [w, w.slice(0, -1) + 'i'];
    const s = w.slice(0, -1);
    if (/ic$/.test(s)) return [w, s + 'a', s + 'i', s + 'he'];
    if (/[cg]$/.test(s)) return [w, s + 'a', s + 'hi', s + 'he'];
    if (/i$/.test(s)) return [w, s + 'a', s, s + 'e'];
    return [w, s + 'a', s + 'i', s + 'e'];
  };
  const NOT = {'-ive → -ivo': ['preventivo', 'motivo'], 'Everyday · Speed': ['piano']};
  const ALL = ['-able/-ible → -abile/-ibile', '-ous → -oso', '-ive → -ivo', '-al/-ic → -ale/-ico', 'Everyday · Speed', 'Everyday · Size', 'Everyday · Quality'];
  const SOME = {
    'Exceptions': 'serio,temporaneo,confortevole,portatile,efficace,scienziato', '-ary/-ory → -ario/-orio': 'necessario,ordinario,straordinario,primario,secondario,contrario,obbligatorio,provvisorio,bancario,segretario,volontario,proprietario',
    'False friends': 'morboso,morbido,annoiato,caldo,crudo,educato,grosso,simpatico,straniero,bravo,ragionevole,sensibile,gentile,casuale,parente', 'Quantity': 'molto,tanto,troppo,poco,parecchio,doppio,tutto,altro', 'People': 'altro,stesso', 'Questions': 'quanto,quale',
    'Similar': 'cliente,paziente', 'Weather': 'nuvoloso,sereno,umido', 'Health': 'allergico,malato', 'Work and warehouse': 'esaurito'
  };
  const base = r => r.it.split(' / ')[0].replace(/ \(.*$/, ''), dash = f => f.join(' · ');
  familyRows.forEach(r => {
    const w = base(r); if (/ |mente$/.test(w)) return; /* velocemente never changes */
    if (r.g === '-or/-er → -ore') { if (/^(motore|generatore|calcolatore|colore|errore|settore|valore|fattore)$/.test(w)) return; const s = /^(dottore|professore)$/.test(w) ? w.slice(0, -1) + 'essa' : w.replace(/tore$/, 'trice'); if (s !== w) r.f = dash([w, s, w.slice(0, -1) + 'i', /essa$/.test(s) ? s.slice(0, -1) + 'e' : s.slice(0, -1) + 'i']); return; }
    const yes = /ista$/.test(w) && r.g.startsWith('-ism') || ALL.includes(r.g) && /[oe]$/.test(w) && !(NOT[r.g] || []).includes(w) || (SOME[r.g] || '').split(',').includes(w) || r.g === 'Feelings' && (/ \/ /.test(r.it) || /^(felice|triste)$/.test(w)) && w !== 'soli';
    if (yes) r.f = dash(four(w));
  });
  const at = (g, it) => familyRows.find(r => r.g === g && r.it === it), alone = at('Everyday · Manner', 'da solo'); if (alone) alone.f = 'da solo · da sola · da soli · da sole';
  const note = (g, it, t, more = []) => { const k = g + '|' + it, old = helperExamples[k]; helperExamples[k] = [t, [...(old ? old[1] : []), ...more]]; };
  const never = 'Here it means “only”, and it never changes: Maria mangia solo pasta. When it means “alone”, it changes: solo, sola, soli, sole.';
  note('Quantity', 'solo', never); note('Everyday · Manner', 'solo', never);
  note('Everyday · Manner', 'da solo', 'It changes with the person. A man says “da solo”, a woman says “da sola”.', [['Maria vive da sola.', 'Maria lives alone.'], ['I bambini giocano da soli.', 'The children play by themselves.']]);
  note('Everyday · Quality', 'bello', 'Before the thing it gets shorter, like il, lo, i, gli: un bel libro, un bell’uomo, bei libri, begli occhi. For “la” words: una bella casa.');
  note('Everyday · Quality', 'buono', 'Before a masculine word it gets shorter: un buon caffè, buon giorno. For “la” words: una buona idea.');

  /* sentence | English | first form | f1 = la, m1 = il, mp = i, fp = le | the word it goes with */
  const E = 'Nuovo, nuova, nuovi, nuove', Q = `La casa è ___ .|The house is new.|nuovo|f1|la casa
Il telefono è ___ .|The phone is new.|nuovo|m1|il telefono
Ho comprato due libri ___ .|I bought two new books.|nuovo|mp|i libri
Queste scarpe sono ___ .|These shoes are new.|nuovo|fp|le scarpe
Maria è ___ a casa.|Maria is alone at home.|solo|f1|Maria
Marco è ___ in ufficio.|Marco is alone in the office.|solo|m1|Marco
Stasera i ragazzi sono ___ .|The boys are alone this evening.|solo|mp|i ragazzi
Anna e Giulia sono ___ in casa.|Anna and Giulia are alone at home.|solo|fp|Anna e Giulia
Mia sorella vive da ___ .|My sister lives alone.|solo|f1|mia sorella
La porta è ___ .|The door is open.|aperto|f1|la porta
I negozi sono ___ .|The shops are open.|aperto|mp|i negozi
Le banche sono ___ la domenica.|Banks are closed on Sundays.|chiuso|fp|le banche
Il magazzino è ___ .|The warehouse is full.|pieno|m1|il magazzino
La bottiglia è ___ .|The bottle is empty.|vuoto|f1|la bottiglia
Le scatole sono ___ .|The boxes are empty.|vuoto|fp|le scatole
La stanza è ___ .|The room is clean.|pulito|f1|la stanza
I piatti sono ___ .|The plates are dirty.|sporco|mp|i piatti
Le mani sono ___ .|The hands are dirty.|sporco|fp|le mani
Mia moglie è ___ .|My wife is tired.|stanco|f1|mia moglie
I miei colleghi sono ___ .|My colleagues are tired.|stanco|mp|i colleghi
Le ragazze sono ___ .|The girls are tired.|stanco|fp|le ragazze
Oggi l’acqua è ___ .|Today the water is cold.|freddo|f1|l’acqua
La cucina è ___ .|The kitchen is small.|piccolo|f1|la cucina
Le camere sono ___ .|The bedrooms are small.|piccolo|fp|le camere
Il palazzo è ___ .|The building is tall.|alto|m1|il palazzo
I prezzi sono ___ .|The prices are high.|alto|mp|i prezzi
La strada è ___ .|The road is long.|lungo|f1|la strada
I giorni sono ___ d’estate.|The days are long in summer.|lungo|mp|i giorni
Le riunioni sono ___ .|The meetings are long.|lungo|fp|le riunioni
La macchina è ___ .|The car is old.|vecchio|f1|la macchina
Questi mobili sono ___ .|This furniture is old.|vecchio|mp|i mobili
Queste foto sono ___ .|These photos are old.|vecchio|fp|le foto
Milano è una città ___ .|Milan is a big city.|grande|f1|la città
Le città ___ sono care.|Big cities are expensive.|grande|fp|le città
L’esercizio è ___ .|The exercise is easy.|facile|m1|l’esercizio
Le domande sono ___ .|The questions are easy.|facile|fp|le domande
La valigia è ___ .|The suitcase is heavy.|pesante|f1|la valigia
I pacchi sono ___ .|The parcels are heavy.|pesante|mp|i pacchi
Mia figlia è ___ .|My daughter is happy.|felice|f1|mia figlia
I clienti sono ___ .|The customers are pleased.|contento|mp|i clienti
La nostra vicina è ___ .|Our neighbour is nice. (a woman)|simpatico|f1|la vicina
I nostri vicini sono ___ .|Our neighbours are nice.|simpatico|mp|i vicini
Le mie colleghe sono ___ .|My colleagues are nice. (women)|simpatico|fp|le colleghe
La riunione è ___ .|The meeting is important and necessary.|necessario|f1|la riunione
I documenti sono ___ .|The documents are necessary.|necessario|mp|i documenti
Le informazioni sono ___ .|The information is necessary.|necessario|fp|le informazioni
Questa giacca è troppo ___ .|This jacket is too expensive.|caro|f1|la giacca
I biglietti sono ___ .|The tickets are expensive.|caro|mp|i biglietti
La risposta è ___ .|The answer is wrong.|sbagliato|f1|la risposta
Il problema è ___ .|The problem is serious.|serio|m1|il problema
I problemi sono ___ .|The problems are different.|diverso|mp|i problemi
La merce è ___ .|The goods are sold out.|esaurito|f1|la merce`.replace('important and necessary', 'necessary');
  const KIND = {m1: 'one, masculine', f1: 'one, feminine', mp: 'more than one, masculine', fp: 'more than one, feminine'}, I = {m1: 0, f1: 1, mp: 2, fp: 3};
  const SPECIAL = {'le mani': 'La mano ends in -o but it is feminine: la mano, le mani.', 'il problema': 'Il problema ends in -a but it is masculine: il problema, i problemi.', 'i problemi': 'Il problema ends in -a but it is masculine: il problema, i problemi.', 'le foto': 'La foto is short for la fotografia, so it is feminine: le foto.', 'la città': 'La città never changes its end: la città, le città. The describing word shows if it is one or more.', 'le città': 'La città never changes its end: la città, le città. The describing word shows if it is one or more.'};
  window.endingName = E;
  window.endingQuestions = Q.split('\n').map(l => { const [text, en, w, k, noun] = l.split('|'), f = four(w), two = f.length === 2, right = two ? f[k[1] === '1' || k === 'm1' ? 0 : 1] : f[I[k]];
    const wrong = two ? [f.find(x => x !== right), w.slice(0, -1) + (k[0] === 'f' ? 'a' : 'o')] : f.filter(x => x !== right).sort((a, b) => (text.length + a.length * 7) % 3 - (text.length + b.length * 7) % 3).slice(0, 2);
    const person = /^[A-Z]/.test(noun), show = noun[0].toUpperCase() + noun.slice(1);
    return [text, en, [right, ...wrong], `${show}: ${KIND[k]}, so ${right}. ${two ? `Words in -e have only two forms: ${dash(f)}.` : `The four forms: ${dash(f)}.`}${SPECIAL[noun] ? ' ' + SPECIAL[noun] : ''}`]; });
})();
