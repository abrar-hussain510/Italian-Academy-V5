'use strict';

/* Vocabulary families: repairs, more words with an example sentence, and a page about molto, tanto, troppo and poco.
   Since studio-60: words that break an ending rule have their own category (Exceptions), the double categories are joined, and there are five new ones. */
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

  /* ---------- New categories ---------- */
  const TOPICS = {
    'Feelings': `felice|happy|Sono felice di vederti.|I am happy to see you.
triste|sad|Oggi Sofia è triste.|Today Sofia is sad.
contento / contenta|glad, pleased|Sono contento del mio lavoro.|I am pleased with my job.
arrabbiato / arrabbiata|angry|Il cliente è arrabbiato.|The customer is angry.
stanco / stanca|tired|Stasera sono stanco.|This evening I am tired.
preoccupato / preoccupata|worried|Sono preoccupato per l’esame.|I am worried about the exam.
nervoso / nervosa|nervous|Prima del colloquio sono nervoso.|Before the interview I am nervous.
tranquillo / tranquilla|calm|Stai tranquillo, va tutto bene.|Stay calm, everything is fine.
annoiato / annoiata|bored|I bambini sono annoiati.|The children are bored.
sorpreso / sorpresa|surprised|Sono sorpreso della notizia.|I am surprised by the news.
deluso / delusa|disappointed|Siamo delusi del servizio.|We are disappointed with the service.
orgoglioso / orgogliosa|proud|Mia moglie è orgogliosa di me.|My wife is proud of me.
geloso / gelosa|jealous|Marco è geloso di suo fratello.|Marco is jealous of his brother.
imbarazzato / imbarazzata|embarrassed|Ero imbarazzato per l’errore.|I was embarrassed about the mistake.
innamorato / innamorata|in love|Luca è innamorato di Anna.|Luca is in love with Anna.
solo / sola|alone, lonely|Maria è sola a casa.|Maria is alone at home.
soli / sole|alone (more than one)|Siamo soli in ufficio.|We are alone in the office.
di buon umore|in a good mood|Oggi sono di buon umore.|Today I am in a good mood.
di cattivo umore|in a bad mood|Il capo è di cattivo umore.|The boss is in a bad mood.
la paura|fear|La paura è normale.|Fear is normal.
la gioia|joy|Che gioia vederti!|What a joy to see you!
la rabbia|anger|Parla senza rabbia.|Speak without anger.
la noia|boredom|Che noia questo film!|How boring this film is!
la speranza|hope|C’è ancora speranza.|There is still hope.
la fiducia|trust|Ho fiducia in te.|I trust you.
sentirsi|to feel|Come ti senti oggi?|How do you feel today?
piangere|to cry|Il bambino piange.|The child is crying.
ridere|to laugh|Mi fai ridere!|You make me laugh!
mi manca|I miss (one person)|Mi manca la mia famiglia.|I miss my family.`,
    'Weather': `il sole|the sun|Oggi c’è il sole.|Today it is sunny.
la pioggia|the rain|La pioggia è forte.|The rain is heavy.
la neve|the snow|In montagna c’è la neve.|There is snow in the mountains.
il vento|the wind|C’è molto vento.|It is very windy.
la nebbia|the fog|A novembre c’è spesso la nebbia.|In November there is often fog.
la nuvola|the cloud|Non c’è una nuvola nel cielo.|There isn’t a cloud in the sky.
nuvoloso|cloudy|Il cielo è nuvoloso.|The sky is cloudy.
sereno|clear (sky)|Domani il cielo sarà sereno.|Tomorrow the sky will be clear.
il temporale|the thunderstorm|Stanotte c’è stato un temporale.|Last night there was a thunderstorm.
il ghiaccio|the ice|Attento, c’è ghiaccio sulla strada.|Careful, there is ice on the road.
la temperatura|the temperature|La temperatura scende di notte.|The temperature drops at night.
fa caldo|it is hot|D’estate fa caldo.|In summer it is hot.
fa freddo|it is cold|Fa freddo, metti la giacca.|It is cold, put on your jacket.
fa fresco|it is cool|La sera fa fresco.|In the evening it is cool.
piove|it is raining|Piove, prendi l’ombrello.|It is raining, take the umbrella.
nevica|it is snowing|Guarda, nevica!|Look, it’s snowing!
tira vento|it is windy|Oggi tira vento.|It is windy today.
bel tempo|good weather|Con il bel tempo andiamo al lago.|In good weather we go to the lake.
brutto tempo|bad weather|Restiamo a casa per il brutto tempo.|We are staying at home because of the bad weather.
umido|humid, damp|D’estate qui è umido.|In summer it is humid here.
le previsioni del tempo|the weather forecast|Hai visto le previsioni del tempo?|Have you seen the weather forecast?
la primavera|spring|In primavera ci sono i fiori.|In spring there are flowers.
l’estate|summer|L’estate è la mia stagione preferita.|Summer is my favourite season.
l’autunno|autumn|In autunno piove spesso.|In autumn it often rains.
l’inverno|winter|L’inverno qui è lungo.|Winter here is long.`,
    'Health': `la salute|health|La salute è importante.|Health is important.
il medico di base|the family doctor|Devo chiamare il medico di base.|I must call my family doctor.
la ricetta|the prescription (also: recipe)|Ho bisogno di una ricetta.|I need a prescription.
la farmacia|the pharmacy|La farmacia chiude alle otto.|The pharmacy closes at eight.
il pronto soccorso|the emergency room|Dov’è il pronto soccorso?|Where is the emergency room?
l’appuntamento|the appointment|Vorrei prendere un appuntamento.|I would like to make an appointment.
la visita|the medical examination|La visita è alle nove.|The examination is at nine.
gli esami del sangue|the blood tests|Domani faccio gli esami del sangue.|Tomorrow I am having blood tests.
la febbre|the fever|Mio figlio ha la febbre.|My son has a fever.
la tosse|the cough|Ho la tosse da tre giorni.|I have had a cough for three days.
il raffreddore|the cold (illness)|Ho il raffreddore.|I have a cold.
l’influenza|the flu|Sono a letto con l’influenza.|I am in bed with the flu.
il mal di testa|the headache|Ho mal di testa.|I have a headache.
il mal di gola|the sore throat|Ho mal di gola.|I have a sore throat.
il mal di schiena|the back pain|Il mal di schiena è forte.|The back pain is strong.
mi fa male|it hurts (one part)|Mi fa male la gamba.|My leg hurts.
mi fanno male|they hurt (more parts)|Mi fanno male i piedi.|My feet hurt.
il dolore|the pain|Il dolore è passato.|The pain is gone.
allergico / allergica|allergic|Sono allergico alle noci.|I am allergic to walnuts.
malato / malata|ill|Oggi sono malato.|I am ill today.
guarire|to get better, to recover|Spero di guarire presto.|I hope to recover soon.
la tessera sanitaria|the health card|Mi dà la tessera sanitaria?|Can you give me your health card?
la pressione|blood pressure|Il medico misura la pressione.|The doctor measures the blood pressure.
la ferita|the wound|La ferita è piccola.|The wound is small.
il certificato medico|the medical certificate|Serve un certificato medico.|A medical certificate is needed.`,
    'Money and documents': `i soldi|the money (always plural)|I soldi sono sul tavolo.|The money is on the table.
il contante|cash|Pago in contanti.|I pay in cash.
la carta di credito|the credit card|Posso pagare con la carta di credito?|Can I pay by credit card?
il conto|the bill / the account|Il conto, per favore.|The bill, please.
lo scontrino|the receipt|Vuole lo scontrino?|Would you like the receipt?
la fattura|the invoice|La fattura è pronta.|The invoice is ready.
il resto|the change (money)|Ecco il resto.|Here is your change.
lo sconto|the discount|C’è uno sconto del dieci per cento.|There is a ten per cent discount.
lo stipendio|the salary|Lo stipendio arriva il dieci.|The salary arrives on the tenth.
la busta paga|the payslip|Ho ricevuto la busta paga.|I have received the payslip.
le tasse|the taxes|Devo pagare le tasse.|I must pay the taxes.
l’affitto|the rent|L’affitto è caro.|The rent is expensive.
la bolletta|the utility bill|È arrivata la bolletta della luce.|The electricity bill has arrived.
il bonifico|the bank transfer|Faccio il bonifico domani.|I’ll make the transfer tomorrow.
risparmiare|to save (money)|Voglio risparmiare un po’.|I want to save a little.
prestare|to lend|Mi puoi prestare dieci euro?|Can you lend me ten euros?
la carta d’identità|the identity card|Mi fa vedere la carta d’identità?|Can you show me your identity card?
il permesso di soggiorno|the residence permit|Devo rinnovare il permesso di soggiorno.|I have to renew the residence permit.
il codice fiscale|the tax code|Qual è il suo codice fiscale?|What is your tax code?
il passaporto|the passport|Il passaporto è scaduto.|The passport has expired.
il modulo|the form|Compili questo modulo, per favore.|Fill in this form, please.
la firma|the signature|Manca la firma.|The signature is missing.
la scadenza|the expiry date, the deadline|Controlla la scadenza del documento.|Check the document’s expiry date.
rinnovare|to renew|Dove posso rinnovare la patente?|Where can I renew my driving licence?
il Comune|the town hall|Vado in Comune per un certificato.|I’m going to the town hall for a certificate.
la marca da bollo|the revenue stamp|Serve una marca da bollo.|A revenue stamp is needed.`,
    'Work and warehouse': `il magazzino|the warehouse|Il magazzino è pieno.|The warehouse is full.
le scorte|the stock|Le scorte sono basse.|Stock is low.
la giacenza|the stock on hand|Controllo la giacenza ogni lunedì.|I check the stock on hand every Monday.
l’inventario|the stock count, inventory|Facciamo l’inventario due volte all’anno.|We do the stock count twice a year.
la merce|the goods|La merce arriva domani.|The goods arrive tomorrow.
la consegna|the delivery|La consegna è in ritardo.|The delivery is late.
la spedizione|the shipment|La spedizione parte stasera.|The shipment leaves this evening.
il fornitore|the supplier|Chiamo subito il fornitore.|I’ll call the supplier at once.
l’ordine|the order|L’ordine è confermato.|The order is confirmed.
lo scaffale|the shelf|Metti le scatole sullo scaffale.|Put the boxes on the shelf.
il bancale|the pallet|Il bancale è troppo alto.|The pallet is too high.
il carrello elevatore|the forklift|Sai guidare il carrello elevatore?|Can you drive the forklift?
il codice a barre|the barcode|Leggi il codice a barre.|Read the barcode.
il reparto|the department|Lavoro nel reparto vendite.|I work in the sales department.
il turno|the shift|Ho il turno di notte.|I am on the night shift.
lo straordinario|overtime|Oggi faccio lo straordinario.|I’m doing overtime today.
le ferie|holidays from work|Ad agosto sono in ferie.|In August I am on holiday.
il collega|the colleague|Il mio collega è gentile.|My colleague is kind.
il capo|the boss|Il capo vuole parlarti.|The boss wants to talk to you.
la riunione|the meeting|La riunione è alle dieci.|The meeting is at ten.
il colloquio|the job interview|Domani ho un colloquio.|Tomorrow I have a job interview.
il contratto a tempo determinato|the fixed-term contract|Ho un contratto a tempo determinato.|I have a fixed-term contract.
il contratto a tempo indeterminato|the permanent contract|Cerco un contratto a tempo indeterminato.|I’m looking for a permanent contract.
assumere|to hire|L’azienda assume nuovi lavoratori.|The company is hiring new workers.
esaurito|sold out, out of stock|Il prodotto è esaurito.|The product is out of stock.
la previsione della domanda|the demand forecast|La previsione della domanda è più precisa.|The demand forecast is more accurate.
il riordino|the reorder|Il sistema prepara il riordino.|The system prepares the reorder.
i guanti|the gloves|Metti sempre i guanti.|Always wear your gloves.
le scarpe antinfortunistiche|the safety shoes|Le scarpe antinfortunistiche sono obbligatorie.|Safety shoes are compulsory.`
  };
  const fresh = [], put = (g, it, en, type, ex, exEn, note) => { if (familyRows.some(r => r.g === g && r.it.toLowerCase() === it.toLowerCase() && r.it === it)) return; fresh.push({g, it, en, type}); if (ex) helperExamples[g + '|' + it] = [note || '', [[ex, exEn]]]; };
  const lines = t => t.split('\n').map(l => l.split('|'));
  Object.entries(PATTERN).forEach(([g, t]) => t.split(';').forEach(x => { const [it, en] = x.split('|'); put(g, it, en, 'Word patterns'); }));
  Object.entries(MORE).forEach(([g, t]) => lines(t).forEach(([it, en, ex, exEn]) => put(g, it, en, 'Grammar helpers', ex, exEn)));
  lines(NATIVE).forEach(([it, en]) => put('Native expressions', it, en, 'Native expressions'));
  Object.entries(EVERY).forEach(([g, t]) => lines(t).forEach(([it, en, ex, exEn]) => { put('Everyday · ' + g, it, en, 'Everyday words', ex, exEn); everyday6.push([g, it, en, ex, exEn]); }));
  everyday6.forEach(([g, it, , ex, exEn]) => { helperExamples[`Everyday · ${g}|${it}`] ||= ['', [[ex, exEn]]]; });
  Object.entries(TOPICS).forEach(([g, t]) => { lines(t).forEach(([it, en, ex, exEn]) => put(g, it, en, 'Everyday words', ex, exEn)); });
  Object.assign(familyIcons, {'Exceptions': '❗', 'Feelings': '😊', 'Weather': '🌦️', 'Health': '🩺', 'Money and documents': '💶', 'Work and warehouse': '📦', 'Place and direction': '🧭', 'Everyday · Speed': '⚡', 'Everyday · Size': '📏', 'Everyday · Quality': '✨', 'Everyday · Manner': '🙂'});
  familyRows.push(...fresh);
  /* Words that do not follow the ending rule of their group: one category for all. */
  const move = (r, g) => { const a = r.g + '|' + r.it, b = g + '|' + r.it; if (helperExamples[a]) { const old = helperExamples[b]; helperExamples[b] = old ? [old[0] || helperExamples[a][0], [...old[1], ...helperExamples[a][1].filter(x => !old[1].some(y => y[0] === x[0]))]] : helperExamples[a]; delete helperExamples[a]; } r.g = g; };
  const ENDS = {'-tion → -zione': /zione$/, '-ation → -azione': /azione$/, '-sion → -sione': /sione$/, '-ity → -ità': /t[àù]$/, '-ment → -mento': /mento$/, '-ance/-ence → -anza/-enza': /[ae]nza$/, '-able/-ible → -abile/-ibile': /[ai]bile$/, '-ous → -oso': /oso$/, '-ive → -ivo': /ivo$/, '-al/-ic → -ale/-ico': /(ale|ile|ico)$/, '-ism/-ist → -ismo/-ista': /is(mo|ta)$/, '-logy/-graphy → -logia/-grafia': /(logia|grafia)$/, '-ary/-ory → -ario/-orio': /[ao]rio$/, '-ly → -mente': /mente$/, '-or/-er → -ore': /ore$/, '-ure → -ura': /ura$/};
  familyRows.forEach(r => { const end = ENDS[r.g]; if (!end || end.test(r.it.replace(/ \(.*$/, ''))) return; const [en, it] = r.g.split(' → '); move(r, 'Exceptions'); helperExamples['Exceptions|' + r.it] = [`In English it looks like a ${en} word, but in Italian it does not end in ${it}.`, []]; });
  /* Double categories become one, and a word that was in both gets one line. */
  const JOIN = {'Everyday · Time': 'Time', 'Everyday · Quantity': 'Quantity', 'Place': 'Place and direction', 'Everyday · Direction': 'Place and direction', 'Everyday · Distance': 'Place and direction'}, seen = new Map(), all0 = [];
  const parts = t => t.split(/\s*[/,]\s*/).map(x => x.trim()).filter(Boolean);
  familyRows.forEach(r => { if (JOIN[r.g]) move(r, JOIN[r.g]); const key = r.g + '|' + r.it, old = seen.get(key); if (old) { const have = parts(old.en), more = parts(r.en).filter(x => !have.includes(x)); if (more.length && !/\(/.test(old.en + r.en)) old.en = [...have, ...more].join(' / '); return; } seen.set(key, r); all0.push(r); });
  const kept = familyGroups.slice(1).map(g => JOIN[g] || g).filter((g, i, a) => a.indexOf(g) === i); kept.splice(kept.indexOf('Similar'), 0, 'Exceptions'); kept.push(...Object.keys(TOPICS)); familyGroups.splice(1, familyGroups.length, ...kept);
  /* New words go to the end of their own category. */
  const order = kept, all = all0.map((r, i) => [r, i]).sort((a, b) => order.indexOf(a[0].g) - order.indexOf(b[0].g) || a[1] - b[1]).map(x => x[0]); const so = all.find(r => r.g === 'Quantity' && r.it === 'tanto'); all.splice(all.indexOf(so), 1); all.splice(all.findIndex(r => r.g === 'Quantity' && r.it === 'molto') + 1, 0, so); familyRows.splice(0, familyRows.length, ...all);
  Object.assign(helperExamples, {
    'Quantity|molto': ['Before a thing it changes: molto, molta, molti, molte. After a verb, or before “bello, tardi…”, it never changes.', [['Ho molto tempo.', 'I have a lot of time.'], ['Ho molta fame.', 'I am very hungry.'], ['Lavoro molto.', 'I work a lot.'], ['Maria è molto gentile.', 'Maria is very kind.']]],
    'Quantity|tanto': ['Like molto, but with more feeling: “so much”. It changes in the same way: tanto, tanta, tanti, tante.', [['Ho tanto lavoro oggi.', 'I have a lot of work today.'], ['C’è tanta gente!', 'There are so many people!'], ['Ti voglio tanto bene.', 'I love you so much.']]],
    'Quantity|troppo': ['Too much: more than is good. It changes before a thing: troppo, troppa, troppi, troppe.', [['Bevi troppo caffè.', 'You drink too much coffee.'], ['Ci sono troppe macchine.', 'There are too many cars.'], ['La borsa è troppo cara.', 'The bag is too expensive.']]],
    'Quantity|poco': ['Not enough, little. It changes before a thing: poco, poca, pochi, poche. “Un po’ di” is different: it means a little, and it is enough.', [['Ho poco tempo.', 'I have little time.'], ['Ho un po’ di tempo.', 'I have a little time.'], ['Ci sono poche persone.', 'There are few people.']]]
  });

  /* ---------- Molto, tanto, troppo, poco ---------- */
  const MUCH = 'Molto, tanto, troppo, poco';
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
    ['Costa ___ .', 'It costs too much.', ['troppo', 'troppa', 'troppi'], 'After a verb it never changes: costa troppo.'],
    ['Ci sono ___ scatole in magazzino.', 'There are many boxes in the warehouse.', ['molte', 'molti', 'molto'], 'Scatole is a thing, feminine and plural: molte scatole.'],
    ['Ho ___ esperienza nel commercio.', 'I have a lot of experience in retail.', ['molta', 'molto', 'molte'], 'Esperienza is feminine and singular: molta esperienza.'],
    ['Oggi ho ___ lavoro.', 'Today I have a lot of work.', ['molto', 'molta', 'molti'], 'Lavoro is masculine and singular here, so: molto lavoro.'],
    ['Il treno è ___ lento.', 'The train is too slow.', ['troppo', 'troppi', 'troppa'], 'Lento tells how the train is, so troppo stays the same.'],
    ['I miei figli mangiano ___ .', 'My children eat little.', ['poco', 'pochi', 'poca'], 'After a verb it never changes, also for many people: mangiano poco.'],
    ['Oggi ci sono ___ clienti.', 'Today there are few customers.', ['pochi', 'poco', 'poche'], 'Clienti is masculine and plural: pochi clienti. We write “ch” to keep the hard sound.'],
    ['Abbiamo ___ informazioni.', 'We have few pieces of information.', ['poche', 'pochi', 'poco'], 'Informazioni is feminine and plural: poche informazioni.'],
    ['Ti ringrazio ___ .', 'Thank you so much.', ['tanto', 'tanta', 'tanti'], 'After a verb it never changes: ti ringrazio tanto.'],
    ['Nel caffè c’è ___ zucchero.', 'There is too much sugar in the coffee.', ['troppo', 'troppa', 'troppi'], 'Zucchero is masculine and singular: troppo zucchero.'],
    ['Ho ___ sete!', 'I am so thirsty!', ['tanta', 'tanto', 'tanti'], 'La sete is a feminine thing: tanta sete.'],
    ['I prezzi sono ___ alti.', 'The prices are very high.', ['molto', 'molti', 'molte'], 'Alti tells how the prices are, so molto does not change.'],
    ['Ho ___ domande.', 'I have so many questions.', ['tante', 'tanti', 'tanto'], 'Domande is feminine and plural: tante domande.'],
    ['Parlo ___ italiano.', 'I speak a little Italian.', ['un po’ di', 'poca', 'pochi'], 'Un po’ di = a little. Good for an interview: it sounds positive.'],
    ['La merce arriva ___ tardi.', 'The goods arrive too late.', ['troppo', 'troppa', 'troppe'], 'Tardi is not a thing, so troppo does not change.'],
    ['Ho ___ soldi.', 'I have little money.', ['pochi', 'poco', 'poca'], 'Soldi is always plural in Italian: pochi soldi.'],
    ['Studio ___ la sera.', 'I study a lot in the evening.', ['molto', 'molta', 'molte'], 'It goes with the verb (studio), not with la sera, so it does not change.'],
    ['C’è ___ traffico stamattina.', 'There is so much traffic this morning.', ['tanto', 'tanta', 'tanti'], 'Traffico is masculine and singular: tanto traffico.'],
    ['Lei è ___ brava nel suo lavoro.', 'She is very good at her job.', ['molto', 'molta', 'molti'], 'Brava tells how she is, so molto does not change, also for a woman.'],
    ['Fa ___ caldo oggi.', 'It is too hot today.', ['troppo', 'troppa', 'troppe'], 'In “fa caldo”, troppo never changes.'],
    ['Lavoro qui da ___ anni.', 'I have worked here for many years.', ['molti', 'molto', 'molte'], 'Anni is masculine and plural: molti anni.'],
    ['Ho ___ pazienza con i bambini.', 'I have a lot of patience with children.', ['molta', 'molto', 'molti'], 'Pazienza is feminine and singular: molta pazienza.'],
    ['Queste scarpe sono ___ piccole.', 'These shoes are too small.', ['troppo', 'troppe', 'troppi'], 'Piccole tells how the shoes are, so troppo does not change.'],
    ['Vado ___ al cinema.', 'I seldom go to the cinema.', ['poco', 'poca', 'pochi'], 'After a verb it never changes: vado poco.'],
    ['Grazie, sei ___ gentile!', 'Thank you, you are so kind!', ['tanto', 'tanta', 'tanti'], 'Gentile tells how the person is, so tanto does not change.']
  ];
  window.muchQuestions = QUIZ;
  const line = (it, en) => `<li><b lang="it">${esc(it)}</b> ${audioBtn(it)}<span>${esc(en)}</span></li>`;
  VIEWS.muchmany = () => `<section class="card mu"><h1>Molto, tanto, troppo, poco</h1><p>Look at the word that comes <b>after</b>. Is it a thing? Then change it. Is it not a thing? Then never change it.</p></section>
    <section class="card mu"><h2>1. Before a thing: it changes</h2><p>It takes the same ending as the thing.</p><div class="mu-wrap" tabindex="0" role="region" aria-label="Table of endings"><table data-plain><thead><tr><th scope="col">il</th><th scope="col">la</th><th scope="col">i</th><th scope="col">le</th></tr></thead><tbody>${TABLE.map(r => `<tr class="mu-row"><th colspan="4" scope="rowgroup">${r[0]}: ${r[1]}</th></tr><tr>${r.slice(2).map(x => { const [a, b] = x.split(' '); return `<td lang="it"><b>${a}</b> ${b}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div></section>
    <section class="card mu"><h2>2. After a verb, or before “bello, stanca, tardi”: it never changes</h2><ul>${[['Lavoro molto.', 'I work a lot.'], ['Maria è molto stanca.', 'Maria is very tired.'], ['Le case sono troppo care.', 'The houses are too expensive.'], ['È molto tardi.', 'It is very late.']].map(x => line(...x)).join('')}</ul></section>
    <section class="card mu"><h2>Molto or tanto?</h2><p>They mean almost the same. You can nearly always use both.</p><ul>${[['Ho molto lavoro.', 'I have a lot of work. (a simple fact)'], ['Ho tanto lavoro!', 'I have so much work! (with feeling)']].map(x => line(...x)).join('')}</ul><p>In a job interview, choose <b lang="it">molto</b>. With friends you hear <b lang="it">tanto</b> very often.</p>
      <p>Some phrases are fixed:</p><ul>${[['Ti voglio tanto bene.', 'I love you so much. (family, friends)'], ['Ogni tanto vado al cinema.', 'Now and then I go to the cinema.'], ['Grazie tante!', 'Thanks a lot!']].map(x => line(...x)).join('')}</ul></section>
    <section class="card mu"><h2>Poco or un po’?</h2><ul>${[['Ho poco tempo.', 'I have little time. It is not enough.'], ['Ho un po’ di tempo.', 'I have a little time. It is enough.']].map(x => line(...x)).join('')}</ul></section>
    <section class="card mu"><h2>These never change</h2><ul>${[['abbastanza pane, abbastanza amici', 'enough bread, enough friends'], ['più acqua, più libri', 'more water, more books'], ['meno traffico, meno macchine', 'less traffic, fewer cars'], ['qualche giorno', 'some days (always a singular word)']].map(x => line(...x)).join('')}</ul></section>
    <section class="card mu mu-quiz"><h2>Practise</h2><p>${QUIZ.length} sentences. The ones you miss come back until you know them.</p><button class="mu-go" onclick="fqStart('${MUCH}')">Start the quiz</button></section>`;
  const oldMarkup = familyMarkup;
  familyMarkup = () => { const q = familyQuery.toLowerCase().trim(); return (familyFilter === 'Quantity' || /^(molt|tant|tropp|poc)/.test(q) ? `<section class="card mu"><h2>Molto, tanto, troppo, poco</h2><p>When do they change? Two simple rules, examples and practice.</p><button class="mu-go" onclick="go('muchmany')">Learn them</button></section>` : '') + oldMarkup(); };
})();
