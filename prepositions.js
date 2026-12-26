'use strict';

/* Prepositions page: everyday phrases with di, a, da, in, con, su, per, tra/fra, longer place and time words, and a quiz you can tap or speak.
   Line format: phrase | English | sentence | English | other prepositions that would also be right (never offered as wrong answers, accepted when spoken). */
(function () {
  const read = text => text.trim().split('\n').map(line => { const [phrase, en, it, itEn, also = ''] = line.trim().split('|'); return {phrase, en, it, itEn, also: also.split(' ').filter(Boolean)}; });
  const GROUPS = [
    {id: 'di', en: 'of · from (origin) · made of · about', tip: 'Think: <b>whose, what kind, what part of the day</b>. Before a vowel it can become d’: <i lang="it">un bicchiere d’acqua</i>.', rows: read(`
      di notte|at night|Lavoro di notte.|I work at night.
      di giorno|in the daytime|Di giorno dormo poco.|I don’t sleep much in the daytime.
      di mattina|in the morning|Studio meglio di mattina.|I study better in the morning.
      di sera|in the evening|Di sera guardo un film.|In the evening I watch a film.
      di solito|usually|Di solito ceno alle otto.|I usually have dinner at eight.
      di nuovo|again|Il treno è di nuovo in ritardo.|The train is late again.
      di fretta|in a hurry|Scusa, vado di fretta.|Sorry, I am in a hurry.|in
      di corsa|in a rush, running|Vado al lavoro di corsa.|I rush to work.
      di legno|made of wood|Il tavolo è di legno.|The table is made of wood.|in
      di cotone|made of cotton|La camicia è di cotone.|The shirt is made of cotton.|in
      di Luca|Luca’s (belongs to Luca)|Questa è la macchina di Luca.|This is Luca’s car.
      di Milano|from Milan (where you are from)|Sono di Milano.|I am from Milan.
      di lavoro|about work|Parliamo di lavoro.|We talk about work.
      più alto di me|taller than me|Marco è più alto di me.|Marco is taller than me.
      bottiglia di vino|bottle of wine|Compro una bottiglia di vino.|I buy a bottle of wine.|da
      bisogno di aiuto|need for help|Ho bisogno di aiuto.|I need help.
      di niente|you’re welcome|Grazie mille! Di niente.|Thanks a lot! You’re welcome.`)},
    {id: 'a', en: 'at · to · in (a city or a month)', tip: 'Think: <b>one point</b>: a city, a time, a place you go to. Before a vowel, especially another a, it can become ad: <i lang="it">ad agosto</i>.', rows: read(`
      a casa|at home, home|Stasera resto a casa.|This evening I stay at home.|in
      a Milano|to Milan, in Milan|Domani vado a Milano.|Tomorrow I go to Milan.|per
      a scuola|at school, to school|I bambini sono a scuola.|The children are at school.
      a piedi|on foot|Vado al lavoro a piedi.|I go to work on foot.
      a letto|in bed|Sono a letto con la febbre.|I am in bed with a fever.
      a tavola|at the table (to eat)|Siamo tutti a tavola.|We are all at the table.|in
      a mano|by hand|Questa pasta è fatta a mano.|This pasta is made by hand.
      a pranzo|for lunch, at lunch|Mangio la pasta a pranzo.|I eat pasta for lunch.|per
      a cena|for dinner, to dinner|Vieni a cena stasera?|Are you coming to dinner this evening?|per
      a teatro|at / to the theatre|Domani andiamo a teatro.|Tomorrow we are going to the theatre.
      a destra|to the right|Gira a destra.|Turn right.
      a sinistra|on the left|La banca è a sinistra.|The bank is on the left.
      a mezzogiorno|at midday|Pranziamo a mezzogiorno.|We have lunch at midday.|per
      a luglio|in July|Andiamo al mare a luglio.|We go to the seaside in July.|in
      a Natale|at Christmas|A Natale vado dai miei genitori.|At Christmas I go to my parents’ house.|per
      a volte|sometimes|A volte cucino io.|Sometimes I do the cooking.
      a Marco|to Marco|Scrivo un messaggio a Marco.|I write a message to Marco.|per
      comincio a studiare|I start studying|Comincio a studiare alle nove.|I start studying at nine.
      a presto|see you soon|Ciao, a presto!|Bye, see you soon!
      a domani|see you tomorrow|Buonanotte, a domani!|Good night, see you tomorrow!`)},
    {id: 'da', en: 'from · since / for · at someone’s place · to (do)', tip: 'Think: <b>the starting point</b>. With time it means the action is still going, so Italian uses the <b>present</b>: <i lang="it">Vivo qui da anni</i>. A woman says <b lang="it">da sola</b> and <b lang="it">da bambina</b>.', rows: read(`
      da solo|alone, by myself|Abito da solo.|I live alone.
      da Roma|from Rome|Il treno arriva da Roma.|The train is coming from Rome.
      da qui|from here|La stazione è lontana da qui.|The station is far from here.
      da lontano|from far away|Ti ho visto da lontano.|I saw you from far away.
      da vicino|up close|Guarda la foto da vicino.|Look at the photo up close.
      da ieri|since yesterday|Piove da ieri.|It has been raining since yesterday.
      da anni|for years (and still now)|Vivo qui da anni.|I have lived here for years.
      da due mesi|for two months (and still now)|Studio l’italiano da due mesi.|I have been studying Italian for two months.
      da oggi|from today|Da oggi studio ogni giorno.|From today I study every day.
      da bambino|as a child|Da bambino giocavo a calcio.|As a child I used to play football.
      da Marco|at Marco’s place|Stasera ceno da Marco.|This evening I have dinner at Marco’s place.
      qualcosa da mangiare|something to eat|Vorrei qualcosa da mangiare.|I would like something to eat.|per
      qualcosa da bere|something to drink|Vuoi qualcosa da bere?|Do you want something to drink?|per
      cose da fare|things to do|Ho molte cose da fare.|I have many things to do.|per
      occhiali da sole|sunglasses|Dove sono i miei occhiali da sole?|Where are my sunglasses?|per
      da nessuna parte|nowhere|Domenica non vado da nessuna parte.|On Sunday I am not going anywhere.|in`)},
    {id: 'in', en: 'in · to (a country) · by (transport)', tip: 'Think: <b>inside an area</b>: a country, a room, a season, a vehicle. These phrases have <b>no article</b>: <i lang="it">in cucina</i>, not “nella cucina”, when you mean your own kitchen.', rows: read(`
      in treno|by train|Vado a Torino in treno.|I go to Turin by train.|con
      in auto|by car (also: in macchina)|Andiamo al mare in auto.|We go to the seaside by car.|con
      in bici|by bike|Vado al parco in bici.|I go to the park by bike.|con
      in Italia|in Italy, to Italy|Vivo in Italia.|I live in Italy.
      in ufficio|at the office|Oggi sono in ufficio.|Today I am at the office.
      in cucina|in the kitchen|Il caffè è in cucina.|The coffee is in the kitchen.
      in banca|at / to the bank|Devo andare in banca.|I have to go to the bank.
      in farmacia|at the pharmacy|Compro le medicine in farmacia.|I buy medicine at the pharmacy.
      in centro|in the town centre|Abitano in centro.|They live in the town centre.
      in montagna|in / to the mountains|Domenica andiamo in montagna.|On Sunday we are going to the mountains.
      in vacanza|on holiday|La settimana prossima sono in vacanza.|Next week I am on holiday.
      in estate|in summer|In estate fa molto caldo.|In summer it is very hot.|di
      in inverno|in winter|In inverno fa freddo.|In winter it is cold.|di
      in ritardo|late|Scusi, sono in ritardo.|Excuse me, I am late.
      in orario|on time|Il treno è in orario.|The train is on time.
      in anticipo|early|Arrivo sempre in anticipo.|I always arrive early.|con
      in tempo|in time|Siamo arrivati in tempo.|We arrived in time.|a
      in piedi|standing|Resto in piedi, grazie.|I will stay standing, thanks.
      in contanti|in cash|Posso pagare in contanti?|Can I pay in cash?|con
      in italiano|in Italian|Come si dice in italiano?|How do you say it in Italian?`)},
    {id: 'con', en: 'with · by (using)', tip: 'Think: <b>together with, or using something</b>. It usually stays separate: <i lang="it">con il, con la</i>.', rows: read(`
      con me|with me|Vuoi venire con me?|Do you want to come with me?|da
      con gli amici|with friends|Esco con gli amici.|I go out with friends.
      con il latte|with milk|Vorrei un caffè con il latte.|I would like a coffee with milk.
      con la carta|by card|Posso pagare con la carta?|Can I pay by card?
      con calma|calmly, without rushing|Fai con calma.|Take your time.
      con piacere|with pleasure|Vengo con piacere.|I will be happy to come.|per
      con attenzione|carefully|Leggi con attenzione.|Read carefully.
      con questo tempo|in this weather|Con questo tempo resto a casa.|In this weather I stay at home.|in`)},
    {id: 'su', en: 'on · about · out of', tip: 'Think: <b>on top of, or about a topic</b>. With an article it joins: sul, sulla, sui…', rows: read(`
      su Internet|online|Cerco lavoro su Internet.|I look for work online.|in
      su WhatsApp|on WhatsApp|Ti scrivo su WhatsApp.|I will write to you on WhatsApp.|con per
      su questa sedia|on this chair|Posso sedermi su questa sedia?|Can I sit on this chair?|in
      un libro su Roma|a book about Rome|Leggo un libro su Roma.|I am reading a book about Rome.|di
      studenti su dieci|students out of ten|Passano tre studenti su dieci.|Three students out of ten pass.|di in tra
      su di me|on me|Puoi contare su di me.|You can count on me.
      su misura|made to measure|È un vestito su misura.|It is a made-to-measure suit.|a
      su richiesta|on request|Il menu in inglese è su richiesta.|The English menu is on request.|a`)},
    {id: 'per', en: 'for · in order to · through', tip: 'Think: <b>the goal or the reason</b>. With time it means a finished period: <i lang="it">Ho studiato per due ore</i>.', rows: read(`
      per te|for you|Questo regalo è per te.|This gift is for you.
      per favore|please|Un caffè, per favore.|A coffee, please.
      per lavoro|for work|Sono a Torino per lavoro.|I am in Turin for work.
      il treno per Milano|the train to Milan|Il treno per Milano parte alle nove.|The train to Milan leaves at nine.|a
      per due ore|for two hours (finished)|Ho studiato per due ore.|I studied for two hours.
      per imparare|in order to learn|Studio per imparare.|I study to learn.|a
      per telefono|by phone|Parliamo per telefono.|We talk by phone.|a
      per strada|in / on the street|Ho incontrato Anna per strada.|I met Anna in the street.|in
      per terra|on the floor|Le chiavi sono per terra.|The keys are on the floor.|a in
      per caso|by chance|L’ho trovato per caso.|I found it by chance.
      per esempio|for example|Mi piace la frutta, per esempio le mele.|I like fruit, for example apples.|a
      per fortuna|luckily|Per fortuna non piove.|Luckily it is not raining.
      per sempre|forever|Voglio vivere qui per sempre.|I want to live here forever.`)},
    {id: 'tra', title: 'tra / fra', en: 'between · among · in (time from now)', tip: '<b>tra</b> and <b>fra</b> mean the same. Use the one that sounds easier. With time it looks to the <b>future</b>: <i lang="it">tra due ore</i> = two hours from now.', rows: read(`
      tra poco|soon, in a short while|Il treno arriva tra poco.|The train arrives soon.|a
      tra due ore|two hours from now|Ci vediamo tra due ore.|See you two hours from now.|in
      tra una settimana|a week from now|Parto tra una settimana.|I leave a week from now.|in
      tra Novara e Milano|between Novara and Milan|Il treno è tra Novara e Milano.|The train is between Novara and Milan.
      tra la banca e il bar|between the bank and the bar|La farmacia è tra la banca e il bar.|The pharmacy is between the bank and the bar.
      tra amici|among friends|È una cena tra amici.|It is a dinner among friends.|con di per
      tra noi|between us|Questo resta tra noi.|This stays between us.|con per`)}
  ];
  const MORE = [
    ['Where', read(`
      vicino a|near|Abito vicino alla stazione.|I live near the station.
      lontano da|far from|L’ufficio è lontano dal centro.|The office is far from the centre.
      davanti a|in front of|Ti aspetto davanti al bar.|I am waiting for you in front of the bar.
      di fronte a|opposite|La banca è di fronte alla scuola.|The bank is opposite the school.
      dietro|behind|Il parcheggio è dietro la casa.|The car park is behind the house.
      accanto a|next to|Maria è seduta accanto a me.|Maria is sitting next to me.
      sopra|above, over|La lampada è sopra il tavolo.|The lamp is above the table.
      sotto|under|Il gatto è sotto il letto.|The cat is under the bed.
      dentro|inside|Le chiavi sono dentro la borsa.|The keys are inside the bag.
      fuori da|outside|Aspetto fuori dal negozio.|I am waiting outside the shop.
      in mezzo a|in the middle of|C’è un albero in mezzo al parco.|There is a tree in the middle of the park.
      verso|towards|Cammino verso casa.|I am walking towards home.
      attraverso|through|Passiamo attraverso il parco.|We go through the park.
      oltre|beyond, past|Il bar è oltre il ponte.|The bar is past the bridge.`)],
    ['When', read(`
      prima di|before|Prima di cena studio un’ora.|Before dinner I study for an hour.
      dopo|after|Dopo il lavoro vado in palestra.|After work I go to the gym.
      durante|during|Durante il viaggio leggo.|During the journey I read.
      fino a|until, as far as|Lavoro fino alle sei.|I work until six.
      entro|by (a deadline)|Finisco entro venerdì.|I will finish by Friday.`)],
    ['How and why', read(`
      senza|without|Bevo il caffè senza zucchero.|I drink coffee without sugar.
      insieme a|together with|Studio insieme a un amico.|I study together with a friend.
      contro|against|Domenica giochiamo contro il Novara.|On Sunday we play against Novara.
      secondo|according to|Secondo me hai ragione.|In my opinion you are right.
      invece di|instead of|Prendo il tè invece del caffè.|I will have tea instead of coffee.
      grazie a|thanks to|Ho trovato lavoro grazie a un amico.|I found a job thanks to a friend.
      a causa di|because of|Il treno è in ritardo a causa della neve.|The train is late because of the snow.`)]
  ];
  /* Verbs that always bring the same preposition. */
  const VERB_PREPS = [
    ['Verb + a', read(`
      pensare a|to think about someone|Penso spesso a te.|I often think about you.
      telefonare a|to phone|Telefono a mia madre.|I phone my mother.
      chiedere a|to ask someone|Chiedo a Marco.|I ask Marco.
      rispondere a|to answer|Rispondo a una mail.|I answer an email.
      partecipare a|to take part in|Partecipo a un corso di italiano.|I take part in an Italian course.
      andare a + verb|to go and do|Vado a comprare il pane.|I am going to buy bread.
      cominciare a + verb|to start doing|Comincio a capire.|I am starting to understand.
      imparare a + verb|to learn to do|Imparo a cucinare.|I am learning to cook.
      riuscire a + verb|to manage to do|Non riesco a dormire.|I can’t sleep.
      aiutare a + verb|to help to do|Ti aiuto a cucinare.|I help you cook.`)],
    ['Verb + di', read(`
      parlare di|to talk about|Parliamo di calcio.|We talk about football.
      avere bisogno di|to need|Ho bisogno di una penna.|I need a pen.
      avere paura di|to be afraid of|Ho paura di volare.|I am afraid of flying.
      avere voglia di|to feel like|Ho voglia di un gelato.|I feel like an ice cream.
      finire di + verb|to finish doing|Finisco di lavorare alle sei.|I finish working at six.
      cercare di + verb|to try to do|Cerco di parlare italiano.|I try to speak Italian.
      smettere di + verb|to stop doing|Ha smesso di fumare.|He has stopped smoking.
      dimenticare di + verb|to forget to do|Ho dimenticato di chiamare.|I forgot to call.
      pensare di + verb|to plan to do|Penso di partire domani.|I am planning to leave tomorrow.
      sperare di + verb|to hope to do|Spero di trovare lavoro.|I hope to find a job.`)],
    ['Verb + da, in, con, per, su', read(`
      venire da|to come from|Vengo da un piccolo paese.|I come from a small town.
      dipendere da|to depend on|Dipende da te.|It depends on you.
      entrare in|to go into|Entro in un negozio.|I go into a shop.
      credere in|to believe in|Credo in te.|I believe in you.
      parlare con|to talk to|Parlo con il medico.|I talk to the doctor.
      uscire con|to go out with|Esco con Anna.|I go out with Anna.
      partire per|to leave for|Parto per Roma domani.|I leave for Rome tomorrow.
      grazie per|thanks for|Grazie per l’aiuto.|Thanks for the help.
      contare su|to count on|Conto su di te.|I am counting on you.`)]
  ];
  if (window.urPrepositions) urPrepositions(GROUPS, MORE, VERB_PREPS);
  const JOINED = window.helpersData?.PREPS || [];
  const WHICH = [
    ['City or town', 'a', 'a Milano, a Cressa'], ['Country or region', 'in', 'in Italia, in Piemonte'], ['Where you come from', 'da / di', 'Vengo da Roma. · Sono di Roma.'],
    ['A person’s place', 'da', 'da Marco, dal medico'], ['Transport', 'in', 'in treno, in auto (but a piedi)'], ['Part of the day', 'di', 'di mattina, di sera, di notte'],
    ['Month', 'a', 'a luglio, a dicembre'], ['Season', 'in', 'in estate, in inverno'], ['Started before, still going', 'da', 'Studio da due mesi.'],
    ['Finished period', 'per', 'Ho studiato per due ore.'], ['Time from now', 'tra / fra', 'Parto tra due ore.']];
  const WRONG = [['Vado Milano', 'Vado a Milano', 'a city needs a'], ['Vado in Milano', 'Vado a Milano', 'city = a, country = in'], ['Vivo a Italia', 'Vivo in Italia', 'country = in'], ['Vado al casa', 'Vado a casa', 'no article with casa'],
    ['Vado a Marco', 'Vado da Marco', 'a person’s place = da'], ['Vivo qui per due anni', 'Vivo qui da due anni', 'still going = da + present'], ['Vado con piedi', 'Vado a piedi', 'fixed phrase'], ['Sono da Milano', 'Sono di Milano', 'essere + di for origin']];

  const word = (group, row) => new RegExp('(^|[^a-zàèéìòù])(' + group.id + ')(?![a-zàèéìòù’])', 'i').exec(row.phrase);
  /* Where the preposition stands in the sentence. */
  function spot(group, row) {
    const start = row.it.toLowerCase().indexOf(row.phrase.toLowerCase()), hit = word(group, row);
    return start < 0 || !hit ? -1 : start + hit.index + hit[1].length;
  }
  const marked = (group, row) => { const at = spot(group, row), end = at + group.id.length; return `${esc(row.it.slice(0, at))}<b>${esc(row.it.slice(at, end))}</b>${esc(row.it.slice(end))}`; };
  const rowHtml = (row, sentence) => `<div class="pp-row"><p class="pp-head"><b lang="it">${esc(row.phrase)}</b> ${audioBtn(row.phrase)}<span>${esc(row.en)}</span></p><p class="pp-ex"><i lang="it">${sentence}</i> ${audioBtn(row.it)}<br><span class="muted">${esc(row.itEn)}</span></p></div>`;
  const name = group => group.title || group.id;
  const total = GROUPS.reduce((sum, group) => sum + group.rows.length, 0) + [...MORE, ...VERB_PREPS].reduce((sum, part) => sum + part[1].length, 0) + JOINED.reduce((sum, part) => sum + part.rows.length, 0);

  const view = () => `<section class="hero4"><h1>Prepositions</h1><p>Le preposizioni: di, a, da, in, con, su, per, tra. ${total} examples of every type, each with a sentence and sound.</p></section>
  <button class="primary" onclick="ppStart()">Start the quiz: tap or speak</button>
  <details class="cs-sec" open><summary>Which one do I need?</summary><div class="cs-wrap"><table class="cs hw-wrap"><tbody>${WHICH.map(([when, use, ex]) => `<tr><th scope="row">${esc(when)}</th><td lang="it"><b>${esc(use)}</b></td><td lang="it">${esc(ex)}</td></tr>`).join('')}</tbody></table></div></details>
  <h2>The simple prepositions</h2>
  ${GROUPS.map((group, k) => `<details class="cs-sec"${k < 1 ? ' open' : ''}><summary>${esc(name(group))} = ${esc(group.en)}</summary><p class="cs-note">${group.tip}</p>${group.rows.map(row => rowHtml(row, marked(group, row))).join('')}<button onclick="ppStart('${group.id}')">Practise ${esc(name(group))}</button></details>`).join('')}
  <h2>Joined with the article</h2><p class="muted">a + il = <b lang="it">al</b>, di + la = <b lang="it">della</b>, in + il = <b lang="it">nel</b>.</p>
  ${JOINED.map(part => `<details class="cs-sec"><summary>${esc(part.id)} + the: ${part.rows.map(row => esc(row[0])).join(', ')}</summary>${part.rows.map(([form, article, noun, it, en]) => rowHtml({phrase: form, en: `${part.id} + ${article}, for example ${noun}`, it, itEn: en}, esc(it))).join('')}</details>`).join('')}
  <button onclick="go('helpers')">Rules and quiz: al, dal, del, nel, sul</button>
  <h2>Verb + preposition</h2><p class="muted">Learn the verb and its small word together.</p>
  ${VERB_PREPS.map(([title, rows]) => `<details class="cs-sec"><summary>${esc(title)}</summary>${rows.map(row => rowHtml(row, esc(row.it))).join('')}</details>`).join('')}
  <h2>Longer prepositions</h2>
  ${MORE.map(([title, rows]) => `<details class="cs-sec"><summary>${esc(title)}: ${rows.slice(0, 3).map(row => esc(row.phrase)).join(', ')}…</summary>${rows.map(row => rowHtml(row, esc(row.it))).join('')}</details>`).join('')}
  <details class="cs-sec"><summary>Common mistakes</summary><ul class="hw-uses">${WRONG.map(([bad, good, why]) => `<li><b lang="it">✗ ${esc(bad)}</b> → <span lang="it">✓ ${esc(good)}</span> <span class="muted">(${esc(why)})</span></li>`).join('')}</ul></details>
  <button onclick="go('grammar7')">← Grammar</button>`;

  /* ---------- Quiz ---------- */
  const shuffle = list => { const out = list.slice(); for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; } return out; };
  const items = GROUPS.flatMap(group => group.rows.map(row => ({...row, form: group.id, at: spot(group, row), why: `${row.phrase} = ${row.en}. ${name(group)}: ${group.en}.`})));
  const S = {on: false, only: '', qs: [], i: 0, score: 0, picked: null, spoken: '', wrong: []};
  const build = item => {
    const near = ['di', 'a', 'da', 'in'], all = GROUPS.map(group => group.id), ok = id => id !== item.form && !item.also.includes(id);
    const others = [...shuffle(near.filter(ok)), ...shuffle(all.filter(id => ok(id) && !near.includes(id)))].slice(0, 3);
    return {...item, blank: item.it.slice(0, item.at) + '____' + item.it.slice(item.at + item.form.length), options: shuffle([item.form, ...others])};
  };
  window.ppStart = only => { S.only = only || ''; S.qs = shuffle(items.filter(item => !only || item.form === only)).slice(0, 10).map(build); S.i = S.score = 0; S.picked = null; S.spoken = ''; S.wrong = []; S.on = true; if (current === 'prepquiz') render(); else go('prepquiz'); window.scrollTo(0, 0); };
  window.ppPick = (option, spoken = '') => {
    const q = S.qs[S.i];
    if (!q || S.picked !== null) return;
    S.picked = option; S.spoken = spoken;
    if (option === q.form) { S.score++; addXP(spoken ? 2 : 1); }
    else { S.wrong.push(q); window.recordMistake?.({q: `${q.blank} (${q.itEn})`, a: q.form, opts: q.options, why: q.why, src: 'Prepositions quiz'}); }
    render();
  };
  window.ppNext = () => { S.i++; S.picked = null; S.spoken = ''; render(); window.scrollTo(0, 0); };
  /* Every sentence that is right here: the listed one, fra for tra, and the other prepositions that also work. */
  const accepted = q => [q.form, ...q.also, ...(q.form === 'tra' ? ['fra'] : [])].map(id => q.it.slice(0, q.at) + id + q.it.slice(q.at + q.form.length));
  window.ppSpoken = (heard, alternatives = [heard]) => {
    const q = S.qs[S.i], status = $('ppMic');
    if (!q || S.picked !== null || !heard.trim()) return;
    const good = alternatives.find(item => accepted(q).some(sentence => sameSentence(sentence, item)));
    if (good) return ppPick(q.form, good);
    const {missed, extra} = sentenceGap(q.it, heard), field = $('ppSay');
    /* The missing preposition is the answer, so say that it is wrong without giving it away. */
    const rest = missed.filter(item => item !== q.form);
    if (status) status.textContent = `Not accepted yet. You said “${heard}”.${missed.includes(q.form) ? ' Check the small word.' : ''}${rest.length ? ` Missing: ${rest.join(', ')}.` : ''}${extra.length ? ` Not in the sentence: ${extra.join(', ')}.` : ''} Say the whole sentence again.`;
    if (field) field.value = '';
  };
  window.ppListen = () => lpListen('it-IT', 'ppMic', (heard, alternatives) => ppSpoken(heard, alternatives), 'ppSay');
  const quizView = () => {
    if (!S.on) return `<section class="hero4"><h1>Prepositions quiz</h1><p>Tap the missing word, or say the whole sentence.</p></section><button class="primary" onclick="ppStart()">Start</button> <button onclick="go('prepositions')">← Examples</button>`;
    if (S.i >= S.qs.length) return `<section class="hero4"><h1>${S.score} / ${S.qs.length}</h1><p>${S.score === S.qs.length ? 'Perfetto!' : S.score >= S.qs.length * .7 ? 'Good work.' : 'Read the examples once more, then try again.'}</p></section>
      ${S.wrong.length ? `<div class="card"><h2>Review your mistakes</h2>${S.wrong.map(q => `<p><b lang="it">${esc(q.it)}</b> ${audioBtn(q.it)}<br><small class="muted">${esc(q.itEn)} · ${esc(q.why)}</small></p>`).join('')}</div>` : ''}
      <button class="primary" onclick="ppStart('${S.only}')">Try again</button> <button onclick="go('prepositions')">← Examples</button>`;
    const q = S.qs[S.i], done = S.picked !== null, right = S.picked === q.form;
    return `<section class="hero4"><small>Prepositions · ${S.i + 1} of ${S.qs.length} · score ${S.score}</small><h1 class="pp-q" lang="it">${esc(done ? q.it : q.blank)}</h1><p>${esc(q.itEn)}</p></section>
      <div class="eq-choices pp-choices">${q.options.map(option => `<button class="eq-choice${done ? (option === q.form ? ' eq-right' : option === S.picked ? ' eq-wrong' : '') : ''}" lang="it" ${done ? 'disabled' : ''} onclick="ppPick('${option}')">${option}</button>`).join('')}</div>
      ${done ? `<div class="card"><p>${right ? '<b class="wo-ok">✓ Correct!</b>' : `<b class="wo-bad">✗ Not quite.</b> Correct: <b lang="it">${esc(q.form)}</b>`}${S.spoken ? ` You said: <span lang="it">“${esc(S.spoken)}”</span>` : ''} ${audioBtn(q.it)}</p><p class="muted">${esc(q.why)}</p><button class="primary" onclick="ppNext()">${S.i + 1 >= S.qs.length ? 'See score' : 'Next'}</button></div>`
        : `<div class="card pp-speak"><button class="lp-mic" onclick="ppListen()">🎤 Say the whole sentence</button><p id="ppMic" class="lp-hint" role="status"></p><div class="lp-dictate"><input id="ppSay" lang="it" aria-label="Your sentence" placeholder="Speak or type the whole sentence" autocomplete="off" onkeydown="if(event.key==='Enter')ppSpoken(this.value)"><button onclick="ppSpoken($('ppSay').value)">Check</button></div></div>`}
      <button onclick="go('prepositions')">← Quit</button>`;
  };
  window.prepositionData = {GROUPS, MORE, VERB_PREPS, items, build, accepted, sentences: [...items, ...[...MORE, ...VERB_PREPS].flatMap(part => part[1])].map(row => row.it)};
  VIEWS.prepositions = view; VIEWS.prepquiz = quizView;
})();
