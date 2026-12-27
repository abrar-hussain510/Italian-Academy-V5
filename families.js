'use strict';

/* Vocabulary families: repairs, more words with an example sentence, and a page about molto, tanto, troppo and poco.
   The categories stay as they were. */
(function () {
  const row = (g, it) => familyRows.find(r => r.g === g && r.it === it);
  /* ---------- Meanings that were wrong or could mislead ---------- */
  const F = 'False friends', S = 'Similar', FIX = [
    ['Quantity', 'poco', 'little / not much'], ['Quantity', 'molto', 'a lot / very'], ['-ly → -mente', 'possibilmente', 'if possible (not “possibly”: forse)'], ['-ance/-ence → -anza/-enza', 'istanza', 'formal request (“for instance” is: per esempio)'],
    ['-ment → -mento', 'argomento (topic)', 'topic, subject (a quarrel is: una discussione, un litigio)'], ['-ation → -azione', 'educazione (upbringing)', 'good manners, upbringing (school education is: istruzione)'],
    [S, 'macchina', 'car / machine'], ['Connectors', 'siccome', 'since / because'], ['Connectors', 'così', 'so / like this'], ['Time', 'stanotte', 'tonight / last night'], ['Possessives', 'loro', 'their (never changes)'], ['Pronouns', 'le', 'them feminine / to her / to you formal'],
    ['Possessives', 'suo', 'his / her / your formal'], ['Possessives', 'sua', 'his / her / your formal'], ['Possessives', 'suoi', 'his / her / your formal'], ['Possessives', 'sue', 'his / her / your formal'],
    [F, 'in realtà', 'actually (attualmente = currently)'], [F, 'alla fine', 'eventually, in the end (eventualmente = if needed)'], [F, 'attualmente', 'currently (not “actually”)'], [F, 'biblioteca', 'library (libreria = bookshop)'], [F, 'libreria', 'bookshop / bookcase (not “library”)'], [F, 'fabbrica', 'factory (fabric = tessuto)'], [F, 'fattoria', 'farm (not “factory”)'],
    [F, 'genitore', 'parent (parente = relative)'], [F, 'parente', 'relative (not “parent”)'], [F, 'fingere', 'to pretend (pretendere = to demand)'], [F, 'richiesta', 'request (market demand = la domanda)'], [F, 'fotocamera', 'camera (camera = bedroom)'], [F, 'stanza', 'room (stanza of a poem = strofa)'], [F, 'istruzione', 'education (educazione = good manners)'], [F, 'università', 'college, university (collegio = boarding school)'],
    [F, 'litigio', 'argument, quarrel (argomento = topic)'], [F, 'frequentare', 'to attend a course (attendere = to wait)'], [F, 'aiutare', 'to assist, to help (assistere a = to watch, to be present at)'], [F, 'uscita', 'exit (esito = result)'], [F, 'francobollo', 'postage stamp (stampa = print / the press)'], [F, 'morboso', 'morbid (morbido = soft)'], [F, 'morbido', 'soft (not “morbid”)'], [F, 'ragionevole', 'sensible (sensibile = sensitive)'], [F, 'sensibile', 'sensitive (not “sensible”)'],
    [F, 'tessuto', 'fabric (fabbrica = factory)'], [F, 'coriandoli', 'paper confetti (confetti = sugared almonds)'], [F, 'pepe', 'black pepper (peperone = bell pepper)'], [F, 'avviso', 'notice (notizia = news)'], [F, 'successo', 'success / also: happened (è successo = it happened)']
  ];
  FIX.forEach(([g, it, en]) => { const r = row(g, it); if (r) r.en = en; else console.warn('families: no', g, it); });
  const hurry = everyday6.find(r => r[1] === 'in fretta'); if (hurry) { hurry[2] = 'quickly, in a hurry'; hurry[3] = 'Mangio sempre in fretta.'; hurry[4] = 'I always eat in a hurry.'; const r = row('Everyday · Speed', 'in fretta'); if (r) r.en = hurry[2]; }
  const book = everyday6.find(r => r[1] === 'sopra'); if (book) { book[2] = 'above / on top of'; const r = row('Everyday · Direction', 'sopra'); if (r) r.en = book[2]; }

  /* ---------- More words. Category, then: Italian | English | example | its meaning ---------- */
  const MORE = {
    'Quantity': `tanto|a lot / so much|Ho tanto lavoro oggi.|I have a lot of work today.
un sacco di|loads of (informal)|Ho un sacco di cose da fare.|I have loads of things to do.
un paio di|a couple of|Torno fra un paio di giorni.|I’ll be back in a couple of days.
pochi / poche|few|Ci sono pochi clienti stamattina.|There are few customers this morning.
qualche|some, a few (then a singular word)|Ho qualche domanda.|I have some questions.
nessuno / nessuna|no, not any|Non c’è nessun problema.|There is no problem.
la maggior parte di|most of|La maggior parte dei prodotti è esaurita.|Most of the products are sold out.
il resto|the rest / the change|Tenga il resto.|Keep the change.
di più|more (after the verb)|Vorrei guadagnare di più.|I would like to earn more.
di meno|less (after the verb)|Questo mese spendo di meno.|This month I spend less.
al massimo|at most|Ci vogliono al massimo dieci minuti.|It takes ten minutes at most.
la metà di|half of|Ho finito la metà del lavoro.|I have finished half of the work.
entrambi / entrambe|both|Entrambe le risposte sono giuste.|Both answers are right.`,
    'Prepositions': `presso|at, with (a company or an office)|Lavoro presso un’azienda di logistica.|I work at a logistics company.
di fronte a|opposite|Il bar è di fronte alla stazione.|The bar is opposite the station.
in mezzo a|in the middle of|La scatola è in mezzo al corridoio.|The box is in the middle of the corridor.
intorno a|around|C’è un parco intorno al lago.|There is a park around the lake.
lungo|along|Camminiamo lungo il fiume.|We walk along the river.
grazie a|thanks to|Ho trovato lavoro grazie a un amico.|I found a job thanks to a friend.
a causa di|because of|Il treno è in ritardo a causa della neve.|The train is late because of the snow.
invece di|instead of|Prendo il tè invece del caffè.|I’ll have tea instead of coffee.
oltre a|besides|Oltre all’inglese parlo un po’ di italiano.|Besides English I speak a little Italian.
insieme a|together with|Vengo insieme a mia moglie.|I’m coming together with my wife.
entro|by (a time limit)|Devo finire entro venerdì.|I must finish by Friday.
tranne|except|Siamo aperti tutti i giorni tranne la domenica.|We are open every day except Sunday.`,
    'Time': `l’altro ieri|the day before yesterday|L’altro ieri sono andato dal medico.|The day before yesterday I went to the doctor.
dopodomani|the day after tomorrow|Dopodomani ho un colloquio.|The day after tomorrow I have an interview.
in ritardo|late (person, train)|Scusi, sono in ritardo.|Sorry, I am late.
in anticipo|early, ahead of time|Arrivo sempre in anticipo.|I always arrive early.
in orario|on time|Il treno è in orario.|The train is on time.
nel pomeriggio|in the afternoon|Ci vediamo nel pomeriggio.|We’ll meet in the afternoon.
all’improvviso|suddenly|All’improvviso ha iniziato a piovere.|Suddenly it started to rain.
alla fine|in the end|Alla fine è andato tutto bene.|In the end everything went well.
ormai|by now|Ormai è troppo tardi.|By now it is too late.
una volta|once, in the past|Una volta vivevo a Dubai.|I once lived in Dubai.
da poco|recently, for a short time|Vivo in Italia da poco.|I have been living in Italy for a short time.
per ora|for now|Per ora va bene così.|For now it’s fine like this.
prima o poi|sooner or later|Prima o poi troverò lavoro.|Sooner or later I will find a job.
nel fine settimana|at the weekend|Nel fine settimana riposo.|At the weekend I rest.`,
    'Frequency': `una volta alla settimana|once a week|Faccio la spesa una volta alla settimana.|I do the shopping once a week.
ogni due giorni|every two days|Chiamo mia madre ogni due giorni.|I call my mother every two days.
tutte le mattine|every morning|Studio italiano tutte le mattine.|I study Italian every morning.
non … mai|never (with “non”)|Non arrivo mai tardi.|I never arrive late.
quasi sempre|almost always|Mangio quasi sempre a casa.|I almost always eat at home.
di rado|seldom|Vado di rado al cinema.|I seldom go to the cinema.
per la prima volta|for the first time|Sono qui per la prima volta.|I am here for the first time.
ancora una volta|once more|Può ripetere ancora una volta?|Can you repeat it once more?`,
    'Place': `laggiù|down there, over there|La fermata è laggiù.|The stop is over there.
in fondo a|at the end of|Il bagno è in fondo al corridoio.|The bathroom is at the end of the corridor.
all’angolo|on the corner|La farmacia è all’angolo.|The pharmacy is on the corner.
al piano di sopra|upstairs|L’ufficio è al piano di sopra.|The office is upstairs.
al piano di sotto|downstairs|I vicini abitano al piano di sotto.|The neighbours live downstairs.
da queste parti|around here|C’è un supermercato da queste parti?|Is there a supermarket around here?
in giro|out and about|Oggi sono stato in giro tutto il giorno.|Today I was out and about all day.
per strada|in the street|L’ho incontrato per strada.|I met him in the street.
in magazzino|in the warehouse / in stock|Il prodotto è ancora in magazzino.|The product is still in stock.
in campagna|in the countryside|Mi piace vivere in campagna.|I like living in the countryside.
al centro di|in the middle of, at the centre of|La fontana è al centro della piazza.|The fountain is in the middle of the square.`,
    'People': `ciascuna|each one (feminine)|Costano due euro ciascuna.|They cost two euros each.
la gente|people (always singular)|La gente è gentile.|People are kind.
tutti e due|both|Tutti e due parlano inglese.|Both of them speak English.
gli altri|the others|Dove sono gli altri?|Where are the others?
chi|the person who, those who|Chi dorme non piglia pesci.|You snooze, you lose.
stesso / stessa|same|Abbiamo lo stesso problema.|We have the same problem.`,
    'Questions': `quanta|how much (feminine)|Quanta acqua vuoi?|How much water do you want?
quanto tempo|how much time|Quanto tempo ci vuole?|How much time does it take?
come mai|how come|Come mai sei qui?|How come you are here?
a cosa serve|what is it for|A cosa serve questo pulsante?|What is this button for?
di chi|whose|Di chi è questa borsa?|Whose bag is this?
di dove|from where (origin)|Di dove sei?|Where are you from?
che tipo di|what kind of|Che tipo di lavoro cerca?|What kind of job are you looking for?
da quando|since when|Da quando vivi in Italia?|Since when have you lived in Italy?
a chi|to whom|A chi devo chiedere?|Who should I ask?`,
    'Connectors': `anzi|actually, on the contrary|Non è difficile, anzi è facile.|It isn’t difficult, on the contrary it’s easy.
tuttavia|however (formal)|Il prezzo è alto; tuttavia la qualità è ottima.|The price is high; however, the quality is excellent.
appena|as soon as|Ti chiamo appena arrivo.|I’ll call you as soon as I arrive.
finché|as long as, until|Resto finché non finisco.|I’ll stay until I finish.
dato che|given that|Dato che piove, resto a casa.|Given that it is raining, I’m staying at home.
visto che|seeing that|Visto che sei qui, mangia con noi.|Seeing that you’re here, eat with us.
per questo|that’s why|Ero malato, per questo non sono venuto.|I was ill, that’s why I didn’t come.
sia … sia|both … and|Parlo sia inglese sia italiano.|I speak both English and Italian.
né … né|neither … nor|Non bevo né vino né birra.|I drink neither wine nor beer.
prima … poi|first … then|Prima studio, poi esco.|First I study, then I go out.
di conseguenza|as a result|Le scorte sono finite; di conseguenza le vendite calano.|Stock has run out; as a result, sales are falling.
insomma|in short, well|Insomma, è stata una bella giornata.|In short, it was a nice day.`,
    'Expressions': `ho fretta|I am in a hurry|Scusi, ho fretta.|Sorry, I am in a hurry.
ho ragione|I am right|Questa volta ho ragione io.|This time I am right.
ho paura di|I am afraid of|Ho paura di sbagliare.|I am afraid of making mistakes.
ho intenzione di|I intend to|Ho intenzione di cambiare lavoro.|I intend to change jobs.
mi serve|I need (one thing)|Mi serve un documento.|I need a document.
mi servono|I need (more than one thing)|Mi servono due fotografie.|I need two photographs.
mi va di|I feel like|Non mi va di uscire.|I don’t feel like going out.
mi conviene|it is better for me|Mi conviene prendere il treno.|It’s better for me to take the train.
ci vuole|it takes (one thing)|Ci vuole un’ora.|It takes one hour.
ci vogliono|it takes (more than one)|Ci vogliono due ore.|It takes two hours.
vale la pena|it is worth it|Vale la pena provare.|It is worth trying.
non vedo l’ora di|I look forward to|Non vedo l’ora di cominciare.|I look forward to starting.
sono d’accordo|I agree|Sono d’accordo con Lei.|I agree with you.
sono abituato a|I am used to|Sono abituato a lavorare in gruppo.|I am used to working in a team.`,
    'Pronouns': `Lei|you (formal)|Lei parla inglese?|Do you speak English?
glielo|it to him / to her / to you formal|Glielo dico domani.|I’ll tell him tomorrow.
me lo|it to me|Me lo può ripetere?|Can you repeat it for me?
te lo|it to you|Te lo spiego subito.|I’ll explain it to you right away.
ce l’ho|I have it|Hai il biglietto? Sì, ce l’ho.|Do you have the ticket? Yes, I have it.
con me|with me|Vieni con me?|Are you coming with me?
che|who, that, which|Il collega che lavora con me è simpatico.|The colleague who works with me is nice.
cui|whom, which (after a, di, con, per…)|La persona con cui parlo è il direttore.|The person I am talking with is the manager.`
  };
  const EVERY = {
    'Speed': `rapido|quick|È una consegna rapida.|It is a quick delivery.
di corsa|in a rush, running|Esco di corsa.|I’m rushing out.
piano|slowly / quietly|Parla più piano.|Speak more quietly.
con calma|calmly, taking your time|Fai con calma.|Take your time.
al più presto|as soon as possible|Le rispondo al più presto.|I will reply to you as soon as possible.`,
    'Distance': `a due passi|a stone’s throw away|La stazione è a due passi.|The station is a stone’s throw away.
a un chilometro da|one kilometre from|Abito a un chilometro dal lago.|I live one kilometre from the lake.
qui vicino|near here|C’è una banca qui vicino?|Is there a bank near here?
di fronte|opposite|Il negozio è qui di fronte.|The shop is just opposite.
in mezzo|in the middle|Mettilo in mezzo.|Put it in the middle.`,
    'Direction': `su|up|Vieni su!|Come up!
giù|down|Vado giù un momento.|I’m going down for a moment.
avanti|forward / come in|Avanti, si accomodi.|Come in, have a seat.
indietro|back|Torniamo indietro.|Let’s go back.
sempre dritto|straight on|Vada sempre dritto fino al semaforo.|Go straight on to the traffic light.
la prima a destra|the first on the right|Prenda la prima a destra.|Take the first on the right.`,
    'Size': `medio|medium|Prendo una taglia media.|I’ll take a medium size.
enorme|huge|È una città enorme.|It is a huge city.
spesso|thick|Il libro è spesso.|The book is thick.
sottile|thin (thing)|Il foglio è sottile.|The sheet is thin.
magro|thin (person)|Mio fratello è magro.|My brother is thin.
grasso|fat|Il gatto è grasso.|The cat is fat.
profondo|deep|Il lago è profondo.|The lake is deep.`,
    'Quantity': `tanto|a lot / so much|Ti ringrazio tanto.|Thank you so much.
un po’|a little|Parlo un po’ di italiano.|I speak a little Italian.
parecchio|quite a lot|Ho dormito parecchio.|I slept quite a lot.
più|more|Voglio studiare di più.|I want to study more.
meno|less|Oggi c’è meno traffico.|Today there is less traffic.
nessuno|nobody|Non c’è nessuno in ufficio.|There is nobody in the office.
altro|anything else, other|Vuole altro?|Would you like anything else?`,
    'Time': `adesso|now|Adesso sono occupato.|I am busy now.
fra poco|in a little while|Fra poco esco.|I’m going out in a little while.
appena|just|Sono appena arrivato.|I have just arrived.
di nuovo|again|Ha chiamato di nuovo.|He called again.
qualche volta|sometimes|Qualche volta lavoro da casa.|Sometimes I work from home.
in orario|on time|Siamo in orario.|We are on time.
finalmente|at last|Finalmente è venerdì!|At last it’s Friday!`,
    'Quality': `buono|good (thing)|Il caffè è buono.|The coffee is good.
cattivo|bad|C’è un cattivo odore.|There is a bad smell.
bello|beautiful, nice|Che bello!|How nice!
brutto|ugly, bad|Il tempo è brutto.|The weather is bad.
utile|useful|È un consiglio utile.|It is useful advice.
inutile|useless|È inutile aspettare.|It is useless to wait.
morbido|soft|Il pane è morbido.|The bread is soft.
duro|hard|È stato un lavoro duro.|It was hard work.
asciutto|dry|I vestiti sono asciutti.|The clothes are dry.
bagnato|wet|Il pavimento è bagnato.|The floor is wet.
rumoroso|noisy|La strada è rumorosa.|The street is noisy.
tranquillo|quiet, calm|È un paese tranquillo.|It is a quiet village.
gratis|free (no cost)|L’ingresso è gratis.|Entry is free.
libero|free (not busy)|Sei libero domani?|Are you free tomorrow?
occupato|busy, taken|Il posto è occupato.|The seat is taken.`,
    'Manner': `meglio|better|Oggi sto meglio.|Today I feel better.
peggio|worse|Ieri stavo peggio.|Yesterday I felt worse.
così|like this|Si fa così.|You do it like this.
volentieri|gladly|Vengo volentieri.|I’ll gladly come.
apposta|on purpose|Non l’ho fatto apposta.|I didn’t do it on purpose.
per caso|by chance|L’ho trovato per caso.|I found it by chance.
a memoria|by heart|So la frase a memoria.|I know the sentence by heart.
davvero|really|Sei davvero bravo.|You are really good.
almeno|at least|Bevi almeno un bicchiere d’acqua.|Drink at least one glass of water.
forse|maybe|Forse ha ragione.|Maybe he is right.`
  };
  const NATIVE = `Come stai? Tutto bene?|How are you? All good?
In bocca al lupo!|Good luck! (answer: Crepi! or Grazie!)
Buon lavoro!|Have a good day at work!
Che ne dici?|What do you think? / How about it?
Che ne so!|How should I know! (informal)
Ma dai!|No way! / Come on!
Non mi va.|I don’t feel like it.
Non ce la faccio più.|I can’t take it any more.
Mi raccomando!|Please, don’t forget! / Be careful!
Fai pure.|Go ahead. (informal)
Faccia pure.|Go ahead. (formal)
Ci vuole pazienza.|It takes patience.
Non c’entra.|That has nothing to do with it.
Hai voglia!|You bet! / Plenty!
Si figuri!|Don’t mention it! (formal)
Ti va un caffè?|Do you fancy a coffee?
Che fai di bello?|What are you up to?
Quanto tempo!|Long time no see!
Lascia stare.|Leave it. / Forget it.
Permesso?|May I come in? / Excuse me.
Come non detto.|Forget I said it.
Acqua in bocca!|Keep it secret!
Piano piano.|Little by little.
Tocca a me.|It’s my turn.
Che ne pensa?|What do you think? (formal)
Ho capito male.|I misunderstood.`;
  const PATTERN = {
    '-tion → -zione': 'eccezione|exception;condizione|condition;posizione|position;reazione|reaction;collezione|collection;tradizione|tradition;transazione|transaction;edizione|edition;promozione|promotion;emozione|emotion',
    '-ation → -azione': 'situazione|situation;registrazione|registration;autorizzazione|authorization;generazione|generation;negoziazione|negotiation;pianificazione|planning;fatturazione|invoicing;formazione|training (a course);spiegazione|explanation;variazione|variation',
    '-sion → -sione': 'occasione|occasion, chance;professione|profession;pensione|pension;tensione|tension;dimensione|dimension;precisione|precision;confusione|confusion;estensione|extension;commissione|commission;passione|passion',
    '-ity → -ità': 'città|city;velocità|velocity, speed;difficoltà|difficulty;facilità|ease;novità|novelty, news;puntualità|punctuality;pubblicità|publicity, advertising;complessità|complexity;umidità|humidity;serietà|seriousness',
    '-ment → -mento': 'appartamento|apartment;trattamento|treatment;aggiornamento|update;aumento|increase;cambiamento|change;appuntamento|appointment;regolamento|regulations;rifornimento|supply, restocking;abbigliamento|clothing;allenamento|training (sport);ricevimento|reception',
    '-ance/-ence → -anza/-enza': 'influenza|influence / flu;conoscenza|knowledge;coscienza|conscience;evidenza|evidence, obviousness;emergenza|emergency;scadenza|deadline, expiry date;concorrenza|competition (business);partenza|departure;residenza|residence;licenza|licence;consulenza|consultancy',
    '-able/-ible → -abile/-ibile': 'stabile|stable;variabile|variable;sostenibile|sustainable;contabile|accountant / accounting;rimborsabile|refundable;lavabile|washable;utilizzabile|usable;comprensibile|understandable;reperibile|reachable',
    '-ous → -oso': 'numeroso|numerous;noioso|boring;geloso|jealous;rumoroso|noisy;goloso|greedy for sweets;faticoso|tiring;costoso|costly;spazioso|spacious;misterioso|mysterious;orgoglioso|proud',
    '-ive → -ivo': 'esclusivo|exclusive;intensivo|intensive;decisivo|decisive;espressivo|expressive;istruttivo|instructive;definitivo|definitive;sportivo|sporty;preventivo|estimate, quote;motivo|reason, motive;aggressivo|aggressive;comprensivo|understanding (person)',
    '-al/-ic → -ale/-ico': 'speciale|special;sociale|social;legale|legal;manuale|manual;mensile|monthly;annuale|annual;stagionale|seasonal;locale|local;logistico|logistic;statistico|statistical;politico|political;fisico|physical;medico|medical / doctor;simpatico|nice, friendly;domestico|domestic;artistico|artistic',
    '-ism/-ist → -ismo/-ista': 'autista|driver;barista|person who makes coffee;musicista|musician;farmacista|pharmacist;elettricista|electrician;ciclista|cyclist;commercialista|tax accountant;ciclismo|cycling;meccanismo|mechanism;organismo|organism;socialismo|socialism',
    '-logy/-graphy → -logia/-grafia': 'tipologia|type, typology;ideologia|ideology;cronologia|chronology, browser history;terminologia|terminology;archeologia|archaeology;radiografia|X-ray;calligrafia|handwriting;ortografia|spelling;bibliografia|bibliography',
    '-ary/-ory → -ario/-orio': 'orario|timetable, working hours;salario|salary;volontario|volunteer;contrario|contrary, opposite;proprietario|owner;binario|platform, railway track;bancario|bank (adjective);obbligatorio|compulsory;provvisorio|provisional;accessorio|accessory;calendario|calendar;scenario|scenario',
    '-ly → -mente': 'facilmente|easily;difficilmente|with difficulty, unlikely;chiaramente|clearly;completamente|completely;certamente|certainly;velocemente|quickly;lentamente|slowly;attualmente|currently (not “actually”);sicuramente|surely;solitamente|usually;raramente|rarely;correttamente|correctly;gentilmente|kindly',
    '-or/-er → -ore': 'fornitore|supplier;lavoratore|worker;venditore|seller, salesman;compratore|buyer;trasportatore|haulier;programmatore|programmer;amministratore|administrator;scrittore|writer;pittore|painter;colore|colour;errore|error;settore|sector;valore|value;fattore|factor;calcolatore|calculator',
    '-ure → -ura': 'creatura|creature;agricoltura|agriculture;scrittura|writing;lettura|reading;apertura|opening;chiusura|closing;avventura|adventure;frattura|fracture;pittura|painting;fattura|invoice',
    [S]: 'supermercato|supermarket;farmacia|pharmacy;stadio|stadium;museo|museum;teatro|theatre;radio|radio;film|film;chilometro|kilometre;numero|number;lista|list;gruppo|group;centro|centre;parco|park;porto|port;garage|garage;taxi|taxi;autobus|bus;pasta|pasta;insalata|salad;zucchero|sugar;tè|tea;vino|wine;paziente|patient;codice|code;etichetta|label;catalogo|catalogue;ordine|order',
    [F]: 'camera|bedroom, room (not a photo camera);confetti|sugared almonds (not paper confetti);pretendere|to demand, to expect (not “pretend”);attendere|to wait for (not “attend”);eventualmente|if needed, possibly (not “eventually”);parcheggio|car park, parking space;annoiato|bored (annoyed = infastidito);caldo|hot (not “cold”: freddo);magazzino|warehouse (a magazine = una rivista);crudo|raw (not “crude”);delusione|disappointment (not “delusion”);educato|polite (educated = istruito);firma|signature (a firm = un’azienda);gentile|kind (not “gentle”: delicato);grosso|big (gross weight = peso lordo);novella|short story (a novel = un romanzo);peperoni|bell peppers (the sausage = salame piccante);rumore|noise (a rumour = una voce);simpatico|nice, friendly (not “sympathetic”: comprensivo);straniero|foreigner (a stranger = uno sconosciuto);bravo|good at something (brave = coraggioso);incidente|accident (not only “incident”);casuale|random, by chance (casual clothes = casual, informale);patente|driving licence (a patent = un brevetto);domanda|question / market demand;ultimamente|lately (ultimately = alla fine);assumere|to hire (to assume = supporre);tasto|key, button (taste = gusto);cantina|cellar (a canteen = una mensa);rata|instalment (a rate = un tasso);sopportare|to bear, to put up with (to support = sostenere)'
  };
  const after = {}; familyRows.forEach((r, i) => { after[r.g] = i; });
  const fresh = [], put = (g, it, en, type, ex, exEn, note) => { if (familyRows.some(r => r.g === g && r.it.toLowerCase() === it.toLowerCase() && r.it === it)) return; fresh.push({g, it, en, type}); if (ex) helperExamples[g + '|' + it] = [note || '', [[ex, exEn]]]; };
  const lines = t => t.split('\n').map(l => l.split('|'));
  Object.entries(PATTERN).forEach(([g, t]) => t.split(';').forEach(x => { const [it, en] = x.split('|'); put(g, it, en, 'Word patterns'); }));
  Object.entries(MORE).forEach(([g, t]) => lines(t).forEach(([it, en, ex, exEn]) => put(g, it, en, 'Grammar helpers', ex, exEn)));
  lines(NATIVE).forEach(([it, en]) => put('Native expressions', it, en, 'Native expressions'));
  Object.entries(EVERY).forEach(([g, t]) => lines(t).forEach(([it, en, ex, exEn]) => { put('Everyday · ' + g, it, en, 'Everyday words', ex, exEn); everyday6.push([g, it, en, ex, exEn]); }));
  everyday6.forEach(([g, it, , ex, exEn]) => { helperExamples[`Everyday · ${g}|${it}`] ||= ['', [[ex, exEn]]]; });
  /* New words go to the end of their own category. */
  const order = familyGroups.slice(1), all = [...familyRows, ...fresh].map((r, i) => [r, i]).sort((a, b) => order.indexOf(a[0].g) - order.indexOf(b[0].g) || a[1] - b[1]).map(x => x[0]); const so = all.find(r => r.g === 'Quantity' && r.it === 'tanto'); all.splice(all.indexOf(so), 1); all.splice(all.findIndex(r => r.g === 'Quantity' && r.it === 'molto') + 1, 0, so); familyRows.splice(0, familyRows.length, ...all);
  Object.assign(helperExamples, {
    'Quantity|molto': ['Before a thing it changes: molto, molta, molti, molte. After a verb, or before “bello, tardi…”, it never changes.', [['Ho molto tempo.', 'I have a lot of time.'], ['Ho molta fame.', 'I am very hungry.'], ['Lavoro molto.', 'I work a lot.'], ['Maria è molto gentile.', 'Maria is very kind.']]],
    'Quantity|tanto': ['Like molto, but with more feeling: “so much”. It changes in the same way: tanto, tanta, tanti, tante.', [['Ho tanto lavoro oggi.', 'I have a lot of work today.'], ['C’è tanta gente!', 'There are so many people!'], ['Ti voglio tanto bene.', 'I love you so much.']]],
    'Quantity|troppo': ['Too much: more than is good. It changes before a thing: troppo, troppa, troppi, troppe.', [['Bevi troppo caffè.', 'You drink too much coffee.'], ['Ci sono troppe macchine.', 'There are too many cars.'], ['La borsa è troppo cara.', 'The bag is too expensive.']]],
    'Quantity|poco': ['Not enough, little. It changes before a thing: poco, poca, pochi, poche. “Un po’ di” is different: it means a little, and it is enough.', [['Ho poco tempo.', 'I have little time.'], ['Ho un po’ di tempo.', 'I have a little time.'], ['Ci sono poche persone.', 'There are few people.']]]
  });

  /* ---------- Molto, tanto, troppo, poco ---------- */
  const TABLE = [['molto', 'a lot', 'molto pane', 'molta acqua', 'molti amici', 'molte persone'], ['tanto', 'so much', 'tanto pane', 'tanta acqua', 'tanti amici', 'tante persone'], ['troppo', 'too much', 'troppo pane', 'troppa acqua', 'troppi amici', 'troppe persone'], ['poco', 'little', 'poco pane', 'poca acqua', 'pochi amici', 'poche persone']];
  const QUIZ = [
    ['Ho ___ amici a Milano.', 'I have many friends in Milan.', ['molti', 'molto', 'molte'], 'Amici is a thing you can count, masculine and plural, so it changes: molti.'],
    ['Mia moglie è ___ stanca.', 'My wife is very tired.', ['molto', 'molta', 'molte'], 'Stanca tells how she is. Before such a word, molto means “very” and never changes.'],
    ['Oggi c’è ___ gente al mercato!', 'There are so many people at the market today!', ['tanta', 'tanto', 'tanti'], 'La gente is feminine and singular in Italian, so: tanta gente.'],
    ['Lavoro ___ .', 'I work a lot.', ['molto', 'molta', 'molti'], 'After a verb it never changes: lavoro molto, dormo molto.'],
    ['Questa borsa è ___ cara.', 'This bag is too expensive.', ['troppo', 'troppa', 'troppe'], 'Cara tells how the bag is, so troppo does not change.'],
    ['Ci sono ___ macchine.', 'There are too many cars.', ['troppe', 'troppo', 'troppi'], 'Macchine is a thing, feminine and plural, so: troppe.'],
    ['Ho ___ tempo, devo correre!', 'I have little time, I must run!', ['poco', 'un po’ di', 'poca'], 'Poco means “not enough”. Tempo is masculine: poco tempo.'],
    ['Ho ___ tempo, prendiamo un caffè?', 'I have a little time, shall we have a coffee?', ['un po’ di', 'poco', 'pochi'], 'Un po’ di means “a little, and it is enough”.'],
    ['Bevo ___ acqua.', 'I drink a lot of water.', ['molta', 'molto', 'molti'], 'Acqua is a thing, feminine and singular: molta acqua.'],
    ['Le ragazze sono ___ brave.', 'The girls are very good.', ['molto', 'molte', 'molta'], 'Brave tells how they are, so molto stays the same, also for many girls.'],
    ['Ho ___ fame!', 'I am so hungry!', ['tanta', 'tanto', 'tante'], 'In Italian you “have hunger”. La fame is a feminine thing: tanta fame.'],
    ['Costa ___ .', 'It costs too much.', ['troppo', 'troppa', 'troppi'], 'After a verb it never changes: costa troppo.']
  ];
  let at = -1, good = 0, order2 = [], picks = [], picked = null;
  const say = t => t.replace(' .', '.');
  const next = () => { at++; picked = null; picks = [...QUIZ[order2[at]]?.[2] || []].sort(() => Math.random() - .5); };
  window.muchStart = () => { order2 = QUIZ.map((_, i) => i).sort(() => Math.random() - .5); at = -1; good = 0; next(); render(); document.querySelector('.mu-quiz')?.scrollIntoView({block: 'center'}); };
  window.muchNext = () => { next(); render(); document.querySelector('.mu-quiz')?.scrollIntoView({block: 'center'}); };
  window.muchPick = i => { if (picked !== null) return; picked = i; const right = picks[i] === QUIZ[order2[at]][2][0]; if (right) good++; state.attempts = (state.attempts || 0) + 1; if (right) { state.correct = (state.correct || 0) + 1; addXP(1); } render(); document.querySelector('.mu-quiz .j-tip')?.scrollIntoView({block: 'nearest'}); };
  function quiz() {
    if (at < 0) return `<button class="mu-go" onclick="muchStart()">Practise: 12 sentences</button>`;
    if (at >= QUIZ.length) return `<h2>${good} of ${QUIZ.length} right</h2><p>${good > 9 ? 'Bravo! Now you know them.' : 'Good start. Read the two rules again, then try once more.'}</p><button class="mu-go" onclick="muchStart()">Again</button>`;
    const q = QUIZ[order2[at]], right = q[2][0], full = say(q[0].replace('___', right));
    return `<p class="muted">${at + 1} of ${QUIZ.length}</p><p class="mu-q" lang="it" data-plain>${esc(say(q[0])).replace('___', picked === null ? '<span class="mu-gap" role="img" aria-label="missing word"></span>' : `<b>${esc(right)}</b>`)}</p><p class="muted">${esc(q[1])}</p>
      <div class="mu-opts">${picks.map((o, i) => `<button lang="it" data-plain ${picked !== null ? 'disabled' : ''} class="${picked === null ? '' : o === right ? 'is-right' : i === picked ? 'is-wrong' : ''}" onclick="muchPick(${i})">${esc(o)}</button>`).join('')}</div>
      ${picked === null ? '' : `<div class="j-tip ${picks[picked] === right ? 'is-ok' : 'is-no'}" role="status"><b>${picks[picked] === right ? 'Right!' : `It is “${esc(right)}”.`}</b> ${esc(q[3])} ${audioBtn(full)}</div><button class="mu-go" onclick="muchNext()">${at + 1 < QUIZ.length ? 'Next' : 'See my result'}</button>`}`;
  }
  const line = (it, en) => `<li><b lang="it">${esc(it)}</b> ${audioBtn(it)}<span>${esc(en)}</span></li>`;
  VIEWS.muchmany = () => `<section class="card mu"><h1>Molto, tanto, troppo, poco</h1><p>Look at the word that comes <b>after</b>. Is it a thing? Then change it. Is it not a thing? Then never change it.</p></section>
    <section class="card mu"><h2>1. Before a thing: it changes</h2><p>It takes the same ending as the thing.</p><div class="mu-wrap" tabindex="0" role="region" aria-label="Table of endings"><table data-plain><thead><tr><th scope="col">il</th><th scope="col">la</th><th scope="col">i</th><th scope="col">le</th></tr></thead><tbody>${TABLE.map(r => `<tr class="mu-row"><th colspan="4" scope="rowgroup">${r[0]}: ${r[1]}</th></tr><tr>${r.slice(2).map(x => { const [a, b] = x.split(' '); return `<td lang="it"><b>${a}</b> ${b}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div></section>
    <section class="card mu"><h2>2. After a verb, or before “bello, stanca, tardi”: it never changes</h2><ul>${[['Lavoro molto.', 'I work a lot.'], ['Maria è molto stanca.', 'Maria is very tired.'], ['Le case sono troppo care.', 'The houses are too expensive.'], ['È molto tardi.', 'It is very late.']].map(x => line(...x)).join('')}</ul></section>
    <section class="card mu"><h2>Molto or tanto?</h2><p>They mean almost the same. You can nearly always use both.</p><ul>${[['Ho molto lavoro.', 'I have a lot of work. (a simple fact)'], ['Ho tanto lavoro!', 'I have so much work! (with feeling)']].map(x => line(...x)).join('')}</ul><p>In a job interview, choose <b lang="it">molto</b>. With friends you hear <b lang="it">tanto</b> very often.</p>
      <p>Some phrases are fixed:</p><ul>${[['Ti voglio tanto bene.', 'I love you so much. (family, friends)'], ['Ogni tanto vado al cinema.', 'Now and then I go to the cinema.'], ['Grazie tante!', 'Thanks a lot!']].map(x => line(...x)).join('')}</ul></section>
    <section class="card mu"><h2>Poco or un po’?</h2><ul>${[['Ho poco tempo.', 'I have little time. It is not enough.'], ['Ho un po’ di tempo.', 'I have a little time. It is enough.']].map(x => line(...x)).join('')}</ul></section>
    <section class="card mu"><h2>These never change</h2><ul>${[['abbastanza pane, abbastanza amici', 'enough bread, enough friends'], ['più acqua, più libri', 'more water, more books'], ['meno traffico, meno macchine', 'less traffic, fewer cars'], ['qualche giorno', 'some days (always a singular word)']].map(x => line(...x)).join('')}</ul></section>
    <section class="card mu mu-quiz">${quiz()}</section>`;
  const oldMarkup = familyMarkup;
  familyMarkup = () => { const q = familyQuery.toLowerCase().trim(); return (familyFilter === 'Quantity' || familyFilter === 'Everyday · Quantity' || /^(molt|tant|tropp|poc)/.test(q) ? `<section class="card mu"><h2>Molto, tanto, troppo, poco</h2><p>When do they change? Two simple rules, examples and practice.</p><button class="mu-go" onclick="go('muchmany')">Learn them</button></section>` : '') + oldMarkup(); };
})();
