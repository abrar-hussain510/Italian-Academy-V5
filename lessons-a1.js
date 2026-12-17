'use strict';

/* A1 lessons. expandedLessons holds full lessons for existing unit ids (0-118); addedLessons gets new units with fixed ids. */
const expandedLessons = {};

/* ---------- Existing unit 0, upgraded to the full standard ---------- */
expandedLessons[0] = {
  level: 'A1', title: 'Greetings', focus: 'Greet friends and strangers, introduce yourself and say goodbye.',
  objectives: ['Choose a greeting that suits the time of day and the person.', 'Ask how someone is with tu and with formal Lei.', 'Introduce yourself and close a short conversation politely.'],
  explanation: [
    'Usa ciao con amici e familiari, sia quando arrivi sia quando vai via. Con una persona che non conosci usa buongiorno (di giorno) o buonasera (dal tardo pomeriggio). Per chiedere come sta un amico dici Come stai?; con il Lei formale dici Come sta?',
    'Use ciao with friends and family, both to say hello and goodbye. With someone you do not know, say buongiorno in the daytime and buonasera from late afternoon. Ask a friend Come stai? and use the formal Lei form Come sta? with strangers, older people and staff.'
  ],
  pronunciation: ['In ciao the letters ci make a soft ch sound and the i is not a separate syllable: say chow. In buongiorno the gi is a soft j sound and the double r is not needed: there is one r.', 'Ciao, buongiorno, buonasera, arrivederci.'],
  words: [
    ['il saluto', 'masculine', 'i saluti', 'greeting', 'Il saluto dipende dall’ora.', 'The greeting depends on the time of day.'],
    ['la collega', 'feminine', 'le colleghe', 'colleague (female)', 'La collega arriva alle nove.', 'The colleague arrives at nine.'],
    ['il negozio', 'masculine', 'i negozi', 'shop', 'Nel negozio dico buongiorno.', 'In the shop I say good morning.'],
    ['la sera', 'feminine', 'le sere', 'evening', 'La sera dico buonasera.', 'In the evening I say good evening.'],
    ['il nome', 'masculine', 'i nomi', 'first name', 'Il mio nome è Sara.', 'My name is Sara.'],
    ['piacere', 'expression', '—', 'pleased to meet you', 'Piacere, io sono Luca.', 'Pleased to meet you, I am Luca.']
  ],
  construction: 'Greeting + name: Buongiorno, mi chiamo Sara. Question: Come + stai (tu) or sta (Lei). Answer with the verb first: Sto bene, grazie. E tu? / E Lei?',
  patterns: [['Ciao, Nina! Come stai?', 'Hi Nina! How are you?'], ['Buonasera, signora. Come sta?', 'Good evening, madam. How are you?'], ['Mi chiamo Sara. E Lei?', 'My name is Sara. And you?']],
  verb: ['Stare · present', 'io sto, tu stai, lui/lei/Lei sta, noi stiamo, voi state, loro stanno'],
  registers: [['Formal', 'Buongiorno, signor Bassi. Come sta?', 'Good morning, Mr Bassi. How are you?'], ['Informal', 'Ciao Marco, come stai?', 'Hi Marco, how are you?']],
  dialogue: [
    ['Sara', 'Buongiorno, mi chiamo Sara Conti. La signora Bassi è qui?', 'Good morning, my name is Sara Conti. Is Mrs Bassi here?'],
    ['Receptionist', 'Buongiorno, signora Conti. La collega arriva alle nove.', 'Good morning, Ms Conti. Your colleague arrives at nine.'],
    ['Sara', 'Grazie, aspetto qui.', 'Thank you, I’ll wait here.'],
    ['Receptionist', 'Va bene. Si accomodi.', 'All right. Please take a seat.'],
    ['Nina', 'Ciao Sara! Come stai?', 'Hi Sara! How are you?'],
    ['Sara', 'Abbastanza bene, grazie. E tu? Ci vediamo domani?', 'Fairly well, thanks. And you? See you tomorrow?']
  ],
  reading: ['Messaggio di Nina: Ciao Sara! Domani sera c’è la festa di Paolo. Arrivo alle otto. Porto la mia collega Giulia: è simpatica. A domani!', 'Who is Nina bringing to the party, and at what time does she arrive?', 'She is bringing her colleague Giulia and arrives at eight (alle otto).'],
  listening: ['Buonasera, signor Rossi. Come sta? Bene, grazie, e Lei? Anch’io bene. Arrivederci, buona serata!', 'Listen. Is the conversation formal or informal, and how does it end?', 'It is formal (Come sta? and Lei). It ends with Arrivederci, buona serata.'],
  speaking: 'Greet a friend and ask how they are. Then greet a hotel receptionist in the evening, say your name and close politely.',
  writing: ['Write a three-line formal exchange with your name and a polite farewell.', 'Buonasera, mi chiamo Elisa Ferri.\nBuonasera, signora Ferri. Piacere!\nPiacere mio. Arrivederci!', 'Check: a greeting that fits the time of day, mi chiamo + your name, formal forms (Lei, sta), and a polite closing such as arrivederci.'],
  corrections: [
    ['Come stai, signora?', 'Come sta, signora?', 'Signora calls for formal Lei, which uses the third-person form sta.'],
    ['Buongiorno! (at 9 p.m.)', 'Buonasera!', 'Use buonasera from late afternoon onwards; buongiorno is for the morning and early afternoon.']
  ],
  questions: [
    ['You enter a bakery at 9 a.m. Which greeting suits a shopkeeper you have never met?', ['Buongiorno', 'Ciao Marco', 'Buonanotte'], 0, 'Buongiorno is appropriate in daytime service encounters.'],
    ['Complete the question to a friend. Come ___?', ['sta', 'stai', 'stanno'], 1, 'Stai is the second-person singular of stare.'],
    ['Complete the question to an unfamiliar adult. Come ___, signora?', ['sto', 'stai', 'sta'], 2, 'Formal Lei takes the third-person singular form sta.'],
    ['What does Anche a Lei mean after Buona giornata?', ['You too', 'See you tomorrow', 'I am well'], 0, 'Anche means also. A Lei refers politely to the other person.'],
    ['The receptionist says Buongiorno. Which reply politely introduces you?', ['Mi chiami Sara.', 'Buongiorno, mi chiamo Sara.', 'Ciao, si chiama Sara.'], 1, 'Mi chiamo means my name is. The greeting matches the receptionist’s register.'],
    ['Which expression politely closes a daytime conversation at a counter?', ['Arrivederci, buona giornata.', 'Come stai?', 'Piacere di conoscerti.'], 0, 'Arrivederci closes the encounter. Buona giornata wishes someone a good day.'],
    ['The receptionist says La collega arriva alle nove. When will the colleague arrive?', ['At eight', 'At nine', 'At ten'], 1, 'Alle nove means at nine.'],
    ['A friend asks Come va? Choose the answer that says you are doing fairly well.', ['Mi chiamo Nina.', 'A domani.', 'Abbastanza bene, grazie.'], 2, 'Abbastanza bene means fairly well.'],
    ['Listen to the recording. Which farewell closes the conversation?', ['Ciao, a presto!', 'Arrivederci, buona serata!', 'Buonanotte!'], 1, 'The speaker says Arrivederci, buona serata.', 'listen'],
    ['Two friends plan to meet tomorrow. Which farewell refers specifically to that plan?', ['A domani!', 'Buongiorno!', 'Piacere!'], 0, 'A domani means see you tomorrow.']
  ]
};

/* ---------- New A1 units (fixed ids from 125) ---------- */
addedLessons.push({
  id: 125, level: 'A1', title: 'Order at a café counter', emoji: '☕',
  objectives: ['Order a drink and a snack with vorrei and per me.', 'Ask how much something costs and understand the price.', 'Pay and say whether you are staying or taking it away.'],
  explanation: [
    'Al bar ordini con Vorrei un caffè o, più semplicemente, Un cappuccino, per favore. Per chiedere il prezzo usi Quanto costa? per una cosa e Quanto costano? per più cose. Alla fine chiedi Quant’è? per sapere il totale.',
    'At an Italian bar you order with Vorrei (I would like) or just name the item and add per favore. Ask Quanto costa? for one item and Quanto costano? for several. Quant’è? asks for the total. In many bars you pay first at the till (la cassa) and then show the receipt at the counter.'
  ],
  pronunciation: ['Double consonants are held longer: caffè has a long ff, cappuccino has long pp and long cc. Compare the short p in capo with the long pp in cappuccino.', 'Un caffè e un cappuccino, per favore.'],
  words: [
    ['il caffè', 'masculine', 'i caffè', 'espresso coffee', 'Prendo un caffè al banco.', 'I’ll have an espresso at the counter.'],
    ['il cornetto', 'masculine', 'i cornetti', 'croissant', 'Vorrei un cornetto alla crema.', 'I’d like a custard croissant.'],
    ['la spremuta', 'feminine', 'le spremute', 'fresh-squeezed juice', 'Una spremuta d’arancia, per favore.', 'A fresh orange juice, please.'],
    ['lo scontrino', 'masculine', 'gli scontrini', 'receipt', 'Pago alla cassa e prendo lo scontrino.', 'I pay at the till and take the receipt.'],
    ['la cassa', 'feminine', 'le casse', 'till, cash desk', 'La cassa è vicino alla porta.', 'The till is near the door.'],
    ['il tavolino', 'masculine', 'i tavolini', 'small café table', 'Ci sediamo al tavolino fuori.', 'We sit at the little table outside.']
  ],
  construction: 'Order: Vorrei + un/una + item (+ per favore). Price: Quanto costa + singular? / Quanto costano + plural? Total: Quant’è? Where: al banco (standing at the counter) or al tavolo (seated, often more expensive).',
  patterns: [['Vorrei un caffè e un cornetto.', 'I’d like an espresso and a croissant.'], ['Quanto costano due spremute?', 'How much are two fresh juices?'], ['Per me un cappuccino, grazie.', 'A cappuccino for me, thanks.']],
  verb: ['Prendere · present', 'io prendo, tu prendi, lui/lei/Lei prende, noi prendiamo, voi prendete, loro prendono'],
  registers: [['Formal', 'Buongiorno, vorrei un caffè macchiato, per favore. Quant’è?', 'Good morning, I would like a macchiato, please. How much is it?'], ['Informal', 'Cosa prendi? Io prendo un cappuccino.', 'What are you having? I’m having a cappuccino.']],
  dialogue: [
    ['Barista', 'Buongiorno! Cosa prende?', 'Good morning! What will you have?'],
    ['Cliente', 'Vorrei un cappuccino e un cornetto alla marmellata.', 'I’d like a cappuccino and a jam croissant.'],
    ['Barista', 'Al banco o al tavolo?', 'At the counter or at a table?'],
    ['Cliente', 'Al banco, grazie. Quant’è?', 'At the counter, thanks. How much is it?'],
    ['Barista', 'Sono tre euro e venti. Paga alla cassa, per favore.', 'That’s three euros twenty. Please pay at the till.'],
    ['Cliente', 'Ecco lo scontrino. Grazie mille!', 'Here’s the receipt. Thanks a lot!']
  ],
  reading: ['Listino del Bar Centrale\nCaffè al banco: 1,20 €. Caffè al tavolo: 2,00 €.\nCappuccino: 1,80 €. Cornetto: 1,40 €.\nSpremuta d’arancia: 3,50 €.\nLa mattina, dalle 7 alle 10, cappuccino e cornetto insieme costano 2,80 €.', 'How much do a cappuccino and a croissant cost together at 8 a.m.?', '2,80 € – the morning offer runs from 7 to 10.'],
  listening: ['Allora, due caffè al banco e una spremuta. Sono sei euro e dieci. Paga alla cassa, grazie.', 'Listen to the barista. What is the total?', 'Six euros ten (sei euro e dieci).'],
  speaking: 'Order a drink and a croissant at the counter, ask the total, and say thank you. Then ask a friend what they are having.',
  writing: ['Write a short note to a colleague offering to bring coffee: ask what they want and say what you are having.', 'Ciao Marta! Vado al bar. Cosa prendi? Io prendo un caffè e un cornetto. A dopo!', 'Check: an informal greeting, a question with prendi, your own order with prendo, and a closing such as a dopo.'],
  corrections: [
    ['Quanto costa due caffè?', 'Quanto costano due caffè?', 'Two coffees are plural, so use costano.'],
    ['Vorrei una caffè.', 'Vorrei un caffè.', 'Caffè is masculine, so the article is un.']
  ],
  questions: [
    ['What does the customer order in the conversation?', ['A coffee and a juice', 'A cappuccino and a jam croissant', 'Two cappuccinos'], 1, 'Vorrei un cappuccino e un cornetto alla marmellata.'],
    ['Where does the customer drink?', ['At the counter', 'At a table outside', 'At home'], 0, 'Al banco, grazie means at the counter.'],
    ['How much does the customer pay?', ['€2.30', '€3.20', '€3.50'], 1, 'Tre euro e venti is three euros twenty.'],
    ['According to the price list, how much is a coffee at a table?', ['€1.20', '€1.80', '€2.00'], 2, 'Caffè al tavolo costs 2,00 €.'],
    ['Listen to the barista. How many coffees are ordered?', ['One', 'Two', 'Three'], 1, 'Due caffè means two coffees.', 'listen'],
    ['Choose the question for the price of several items.', ['Quanto costa i cornetti?', 'Quanto costano i cornetti?', 'Quanti costa i cornetti?'], 1, 'Plural subject i cornetti takes costano.'],
    ['Complete: Io ___ un caffè.', ['prendo', 'prende', 'prendi'], 0, 'Io takes prendo.'],
    ['Which phrase asks for the total?', ['Quant’è?', 'Che ore sono?', 'Dov’è?'], 0, 'Quant’è? means how much is it (in total)?'],
    ['Which article goes with spremuta?', ['un', 'una', 'uno'], 1, 'Spremuta is feminine and starts with a consonant: una spremuta.'],
    ['What is lo scontrino?', ['The menu', 'The receipt', 'The tip'], 1, 'Lo scontrino is the till receipt.']
  ]
});

addedLessons.push({
  id: 126, level: 'A1', title: 'C’è and ci sono: describe a place', emoji: '🏘️',
  objectives: ['Say what there is in a place with c’è and ci sono.', 'Ask whether a place has something.', 'Describe a neighbourhood in three or four sentences.'],
  explanation: [
    'C’è (ci è) si usa con un nome singolare: C’è una farmacia. Ci sono si usa con un nome plurale: Ci sono due bar. Per la domanda basta cambiare l’intonazione: C’è un supermercato qui vicino? Per la negazione metti non prima: Non c’è un cinema.',
    'Use c’è (there is) with a singular noun and ci sono (there are) with a plural noun. Questions keep the same word order with rising intonation. Put non in front for the negative: non c’è, non ci sono. Use the indefinite article (un, una) or a number after c’è and ci sono.'
  ],
  pronunciation: ['C’è sounds like the English word chair without the r. Ci sono has a soft ch sound: chee SOH-noh. Do not pronounce the apostrophe as a pause.', 'C’è una farmacia? Ci sono due bar.'],
  words: [
    ['la farmacia', 'feminine', 'le farmacie', 'pharmacy', 'C’è una farmacia in piazza.', 'There is a pharmacy in the square.'],
    ['il supermercato', 'masculine', 'i supermercati', 'supermarket', 'Ci sono due supermercati in centro.', 'There are two supermarkets in the centre.'],
    ['la piazza', 'feminine', 'le piazze', 'square', 'Nella piazza c’è una fontana.', 'In the square there is a fountain.'],
    ['il quartiere', 'masculine', 'i quartieri', 'neighbourhood', 'Il mio quartiere è tranquillo.', 'My neighbourhood is quiet.'],
    ['la fermata', 'feminine', 'le fermate', 'stop (bus, tram)', 'Qui vicino c’è una fermata.', 'There is a stop near here.'],
    ['vicino', 'adverb', '—', 'near, nearby', 'C’è un parco qui vicino?', 'Is there a park nearby?']
  ],
  construction: 'Place phrase + c’è + singular noun, or ci sono + plural noun: In centro ci sono molti negozi. Question: C’è…? / Ci sono…? Negative: Non c’è… / Non ci sono…',
  patterns: [['Nel mio quartiere c’è un mercato.', 'In my neighbourhood there is a market.'], ['Ci sono molti turisti in piazza.', 'There are many tourists in the square.'], ['Qui non c’è una banca.', 'There is no bank here.']],
  verb: ['Esserci · present', 'c’è (singular), ci sono (plural) · negative: non c’è, non ci sono'],
  registers: [['Formal', 'Scusi, c’è una farmacia qui vicino?', 'Excuse me, is there a pharmacy near here?'], ['Informal', 'Ehi, ci sono bar aperti adesso?', 'Hey, are there any bars open now?']],
  dialogue: [
    ['Turista', 'Scusi, c’è un supermercato qui vicino?', 'Excuse me, is there a supermarket nearby?'],
    ['Signora', 'Sì, ce n’è uno in via Roma, dopo la piazza.', 'Yes, there is one in Via Roma, after the square.'],
    ['Turista', 'E c’è anche una farmacia?', 'And is there a pharmacy too?'],
    ['Signora', 'In piazza ci sono due farmacie, ma la domenica sono chiuse.', 'There are two pharmacies in the square, but on Sundays they are closed.'],
    ['Turista', 'Oggi è domenica… C’è una farmacia di turno?', 'Today is Sunday… Is there a duty pharmacy?'],
    ['Signora', 'Sì, vicino alla stazione. Non è lontano.', 'Yes, near the station. It isn’t far.']
  ],
  reading: ['Il mio quartiere si chiama San Lorenzo. È piccolo ma vivace. Ci sono tre bar, una libreria e un mercato coperto. Non c’è un cinema, ma c’è un teatro. Vicino a casa mia c’è anche una fermata del tram.', 'Name one thing that San Lorenzo does not have.', 'It does not have a cinema (non c’è un cinema).'],
  listening: ['In questa via ci sono due ristoranti e un bar. Non c’è una banca, ma c’è un bancomat vicino alla posta.', 'Listen. Is there a bank in the street?', 'No. There is no bank, but there is a cash machine near the post office.'],
  speaking: 'Describe your street or neighbourhood: say three things that there are and one thing that there isn’t.',
  writing: ['Write four sentences about your neighbourhood using c’è, ci sono and one negative.', 'Nel mio quartiere ci sono due parchi e molti negozi. C’è una scuola vicino a casa mia. Non c’è una piscina. C’è anche una fermata dell’autobus.', 'Check: c’è before singular nouns, ci sono before plural nouns, non before c’è or ci sono, and an article or number after them.'],
  corrections: [
    ['C’è due bar.', 'Ci sono due bar.', 'Due bar is plural, so use ci sono.'],
    ['Ci è una farmacia.', 'C’è una farmacia.', 'Ci and è contract to c’è.']
  ],
  questions: [
    ['What does the tourist look for first?', ['A pharmacy', 'A supermarket', 'A station'], 1, 'Scusi, c’è un supermercato qui vicino?'],
    ['Why can’t the tourist use the pharmacies in the square?', ['They are far away', 'They are closed on Sundays', 'They are full'], 1, 'La domenica sono chiuse.'],
    ['Where is the duty pharmacy?', ['Near the station', 'In Via Roma', 'In the square'], 0, 'Vicino alla stazione.'],
    ['Which place does San Lorenzo have instead of a cinema?', ['A theatre', 'A library', 'A museum'], 0, 'Non c’è un cinema, ma c’è un teatro.'],
    ['Listen. What is near the post office?', ['A bank', 'A cash machine', 'A restaurant'], 1, 'C’è un bancomat vicino alla posta.', 'listen'],
    ['Complete: In piazza ___ tre negozi.', ['c’è', 'ci sono', 'ci è'], 1, 'Tre negozi is plural: ci sono.'],
    ['Complete: Qui vicino ___ una fermata.', ['c’è', 'ci sono', 'sono'], 0, 'Una fermata is singular: c’è.'],
    ['Make it negative: C’è un parco.', ['C’è non un parco.', 'Non c’è un parco.', 'Ci non è un parco.'], 1, 'Non goes before c’è.'],
    ['What is il quartiere?', ['The neighbourhood', 'The quarter hour', 'The square'], 0, 'Il quartiere is a district or neighbourhood.'],
    ['Which question politely asks a stranger about a bank?', ['C’è una banca qui vicino, scusi?', 'Dove sei banca?', 'Ci sono una banca?'], 0, 'C’è + singular noun, with scusi for formal politeness.']
  ]
});

addedLessons.push({
  id: 127, level: 'A1', title: 'Say your age and birthday', emoji: '🎂',
  objectives: ['Say your age with avere and anni.', 'Ask and give a birthday date.', 'Write a short birthday message.'],
  explanation: [
    'In italiano l’età si esprime con il verbo avere: Ho trent’anni (non “sono trenta”). Per chiedere l’età: Quanti anni hai? (informale) o Quanti anni ha? (formale). Per il compleanno: Quando è il tuo compleanno? È il 12 marzo. Con le date si usa il + numero, ma il primo del mese è il primo.',
    'Italian uses avere (to have) for age: Ho trent’anni – literally “I have thirty years”. Never use essere for age. Dates use the article il with a cardinal number (il 12 marzo, l’8 aprile), except the first of the month: il primo maggio. Months take a small letter.'
  ],
  pronunciation: ['Anni has a long nn: AN-nee. Compare nonna (grandmother, long nn) with nona (ninth, short n) – the double consonant changes the word. Compleanno also has a long nn.', 'Ho ventidue anni. Il mio compleanno è il primo giugno.'],
  words: [
    ['l’anno', 'masculine', 'gli anni', 'year', 'Mio fratello ha dieci anni.', 'My brother is ten years old.'],
    ['il compleanno', 'masculine', 'i compleanni', 'birthday', 'Il mio compleanno è il 3 luglio.', 'My birthday is on 3 July.'],
    ['la data', 'feminine', 'le date', 'date', 'Qual è la data di oggi?', 'What is today’s date?'],
    ['la festa', 'feminine', 'le feste', 'party', 'Sabato faccio una festa.', 'On Saturday I’m having a party.'],
    ['il regalo', 'masculine', 'i regali', 'present, gift', 'Questo regalo è per te.', 'This present is for you.'],
    ['gli auguri', 'masculine plural', 'gli auguri', 'best wishes', 'Tanti auguri per il tuo compleanno!', 'Happy birthday!']
  ],
  construction: 'Age: avere + number + anni (Ho 25 anni). Question: Quanti anni hai/ha? Birthday: Il mio compleanno è + il + number + month. First of the month: il primo + month.',
  patterns: [['Quanti anni hai? Ho diciannove anni.', 'How old are you? I’m nineteen.'], ['Mia madre ha cinquantadue anni.', 'My mother is fifty-two.'], ['Il suo compleanno è l’11 novembre.', 'Her birthday is on 11 November.']],
  verb: ['Avere · present', 'io ho, tu hai, lui/lei/Lei ha, noi abbiamo, voi avete, loro hanno'],
  registers: [['Formal', 'Mi scusi, qual è la Sua data di nascita?', 'Excuse me, what is your date of birth?'], ['Informal', 'Quando è il tuo compleanno?', 'When is your birthday?']],
  dialogue: [
    ['Luca', 'Giulia, quanti anni hai?', 'Giulia, how old are you?'],
    ['Giulia', 'Ho ventitré anni. E tu?', 'I’m twenty-three. And you?'],
    ['Luca', 'Io ho ventisei anni. Quando è il tuo compleanno?', 'I’m twenty-six. When is your birthday?'],
    ['Giulia', 'È il quattordici febbraio, a San Valentino!', 'It’s the fourteenth of February, on Valentine’s Day!'],
    ['Luca', 'Davvero? Il mio è il primo marzo.', 'Really? Mine is the first of March.'],
    ['Giulia', 'Allora facciamo una festa insieme!', 'Then let’s have a party together!']
  ],
  reading: ['Invito! Sabato 18 maggio Marco compie trent’anni. Festa a casa sua, in via Dante 4, alle otto di sera. Porta da bere, non un regalo: Marco vuole solo gli amici. Rispondi entro il 15 maggio.', 'What should guests bring instead of a present?', 'Something to drink (da bere). Marco only wants his friends, not presents.'],
  listening: ['Mia nonna si chiama Rosa e ha ottantacinque anni. Il suo compleanno è il ventotto agosto.', 'Listen. How old is Rosa and when is her birthday?', 'She is 85, and her birthday is on 28 August.'],
  speaking: 'Say your age and your birthday. Then ask a friend and a new colleague (formally) the same questions.',
  writing: ['Write a short birthday message to a friend who turns 30, with wishes and an invitation for a coffee.', 'Tanti auguri, Paolo! Trent’anni sono importanti. Ti offro un caffè domani mattina? Un abbraccio, Anna.', 'Check: tanti auguri, the age with anni, a question with tu, and a friendly closing.'],
  corrections: [
    ['Sono trenta anni.', 'Ho trent’anni.', 'Italian uses avere for age, not essere.'],
    ['Il mio compleanno è il uno maggio.', 'Il mio compleanno è il primo maggio.', 'The first day of the month uses the ordinal primo.']
  ],
  questions: [
    ['How old is Giulia?', ['23', '26', '33'], 0, 'Ho ventitré anni.'],
    ['When is Luca’s birthday?', ['14 February', '1 March', '18 May'], 1, 'Il mio è il primo marzo.'],
    ['How old is Marco turning?', ['Thirty', 'Thirteen', 'Eighteen'], 0, 'Compie trent’anni.'],
    ['By when should guests reply to Marco’s invitation?', ['15 May', '18 May', '4 May'], 0, 'Rispondi entro il 15 maggio.'],
    ['Listen. How old is grandmother Rosa?', ['75', '85', '95'], 1, 'Ottantacinque anni is 85.', 'listen'],
    ['Choose the correct sentence.', ['Ho venti anni.', 'Sono venti anni.', 'Ho venti anno.'], 0, 'Avere + number + anni (plural).'],
    ['Ask a new colleague their age politely.', ['Quanti anni hai?', 'Quanti anni ha?', 'Quanto anni sei?'], 1, 'Formal Lei uses ha.'],
    ['Complete: Noi ___ diciotto anni.', ['abbiamo', 'avete', 'hanno'], 0, 'Noi takes abbiamo.'],
    ['How do you say “1 June” in a date?', ['il uno giugno', 'il primo giugno', 'la prima giugno'], 1, 'The first of the month is il primo.'],
    ['What do you say to someone on their birthday?', ['Tanti auguri!', 'Buon appetito!', 'In bocca al lupo!'], 0, 'Tanti auguri is the usual birthday wish.']
  ]
});

addedLessons.push({
  id: 128, level: 'A1', title: 'Nationalities and languages', emoji: '🌍',
  objectives: ['Say where you are from with essere di and vengo da.', 'Make nationality adjectives agree with masculine and feminine.', 'Say which languages you speak.'],
  explanation: [
    'Per dire la provenienza usi Sono di + città (Sono di Napoli) oppure Vengo da + paese (Vengo dalla Francia). Gli aggettivi di nazionalità in -o cambiano: italiano, italiana, italiani, italiane. Quelli in -e hanno una sola forma per maschile e femminile: inglese, francese. Si scrivono con la lettera minuscola.',
    'Say where you are from with sono di + city, or vengo da + country (with an article for most countries: dalla Spagna, dagli Stati Uniti). Nationality adjectives ending in -o have four forms (italiano/a/i/e); those ending in -e have two (inglese, inglesi). Nationalities and languages take a small letter; the language usually takes the article: parlo l’italiano or parlo italiano.'
  ],
  pronunciation: ['The ending -ese is pronounced with a stressed open e: in-GLEH-ze, fran-CHEH-ze. In spagnolo, gn sounds like ny in canyon.', 'Sono inglese, ma parlo spagnolo e un po’ di italiano.'],
  words: [
    ['il paese', 'masculine', 'i paesi', 'country (also village)', 'Da quale paese vieni?', 'Which country are you from?'],
    ['la lingua', 'feminine', 'le lingue', 'language', 'Parlo tre lingue.', 'I speak three languages.'],
    ['italiano', 'adjective', 'italiani', 'Italian', 'Marta è italiana.', 'Marta is Italian.'],
    ['inglese', 'adjective', 'inglesi', 'English', 'Tom e Kate sono inglesi.', 'Tom and Kate are English.'],
    ['la città', 'feminine', 'le città', 'city, town', 'Sono di una piccola città.', 'I’m from a small town.'],
    ['straniero', 'adjective', 'stranieri', 'foreign; foreigner', 'In classe ci sono molti studenti stranieri.', 'There are many foreign students in the class.']
  ],
  construction: 'Origin: Sono di + city / Vengo da + (article) country. Nationality: essere + adjective agreeing with the subject (Lei è tedesca). Languages: parlare + (l’)language; un po’ di + language for “a little”.',
  patterns: [['Sono di Lione, sono francese.', 'I’m from Lyon, I’m French.'], ['Vengo dal Brasile.', 'I come from Brazil.'], ['Parli inglese? Sì, e anche un po’ di tedesco.', 'Do you speak English? Yes, and a little German too.']],
  verb: ['Venire · present', 'io vengo, tu vieni, lui/lei/Lei viene, noi veniamo, voi venite, loro vengono'],
  registers: [['Formal', 'Di dov’è, signora? Parla inglese?', 'Where are you from, madam? Do you speak English?'], ['Informal', 'Di dove sei? Parli spagnolo?', 'Where are you from? Do you speak Spanish?']],
  dialogue: [
    ['Insegnante', 'Benvenuti! Allora, di dove siete?', 'Welcome! So, where are you from?'],
    ['Ana', 'Io sono di Lisbona, sono portoghese.', 'I’m from Lisbon, I’m Portuguese.'],
    ['Insegnante', 'E tu, Kenji?', 'And you, Kenji?'],
    ['Kenji', 'Vengo dal Giappone, da Osaka. Parlo giapponese e inglese.', 'I come from Japan, from Osaka. I speak Japanese and English.'],
    ['Ana', 'Io parlo portoghese, spagnolo e un po’ di italiano.', 'I speak Portuguese, Spanish and a little Italian.'],
    ['Insegnante', 'Benissimo! Qui parliamo solo italiano.', 'Excellent! Here we speak only Italian.']
  ],
  reading: ['Nella mia classe di italiano siamo otto studenti. Ci sono due ragazze tedesche, un ragazzo americano, una signora cinese e tre spagnoli. Io sono irlandese. L’insegnante, Laura, è di Bologna. Parliamo inglese solo nella pausa.', 'Where is the teacher from, and when do the students speak English?', 'Laura is from Bologna. The students speak English only during the break.'],
  listening: ['Ciao, mi chiamo Olga. Sono ucraina ma abito a Torino. Parlo ucraino, russo e italiano.', 'Listen. Where does Olga live and how many languages does she speak?', 'She lives in Turin and speaks three languages: Ukrainian, Russian and Italian.'],
  speaking: 'Introduce yourself: name, city, nationality and the languages you speak. Then ask a classmate the same, first with tu and then with Lei.',
  writing: ['Write a short profile for a language-exchange website: where you are from, your nationality and the languages you speak or want to learn.', 'Ciao! Mi chiamo Hannah, sono di Monaco e sono tedesca. Parlo tedesco e inglese. Studio italiano da sei mesi e cerco un partner per fare conversazione.', 'Check: sono di + city, a nationality that agrees with you (tedesco/tedesca), parlare + languages, small letters for nationalities and languages.'],
  corrections: [
    ['Maria è italiano.', 'Maria è italiana.', 'Nationality adjectives in -o agree with a feminine subject: italiana.'],
    ['Sono Italiano e parlo Inglese.', 'Sono italiano e parlo inglese.', 'Nationalities and languages take a small letter in Italian.']
  ],
  questions: [
    ['Where is Ana from?', ['Lisbon', 'Osaka', 'Bologna'], 0, 'Io sono di Lisbona.'],
    ['Which languages does Kenji speak?', ['Japanese and Italian', 'Japanese and English', 'English and Spanish'], 1, 'Parlo giapponese e inglese.'],
    ['How many Spanish students are in the class described in the text?', ['Two', 'Three', 'Eight'], 1, 'Tre spagnoli.'],
    ['What nationality is the writer of the text?', ['Irish', 'American', 'German'], 0, 'Io sono irlandese.'],
    ['Listen. Where does Olga live?', ['In Kyiv', 'In Turin', 'In Rome'], 1, 'Abito a Torino.', 'listen'],
    ['Complete: Anna e Sofia sono ___ (Italian).', ['italiani', 'italiane', 'italiana'], 1, 'Feminine plural: italiane.'],
    ['Complete: Paul e Claire sono ___ (French).', ['francese', 'francesi', 'franceses'], 1, 'Adjectives in -e have the plural -i.'],
    ['Complete: Io ___ dalla Spagna.', ['vengo', 'vieni', 'viene'], 0, 'Io takes vengo.'],
    ['Ask a stranger where they are from.', ['Di dov’è?', 'Di dove sei?', 'Dove vai?'], 0, 'Formal Lei: Di dov’è?'],
    ['How do you say “a little Italian”?', ['un po’ di italiano', 'un poco italiano', 'piccolo italiano'], 0, 'Un po’ di + language means a little of it.']
  ]
});

addedLessons.push({
  id: 129, level: 'A1', title: 'Describe people with adjectives', emoji: '🧑',
  objectives: ['Describe appearance and character with essere and avere.', 'Make adjectives agree in gender and number.', 'Place adjectives after the noun in most cases.'],
  explanation: [
    'Gli aggettivi concordano con il nome: un ragazzo alto, una ragazza alta, due ragazzi alti, due ragazze alte. Gli aggettivi in -e hanno solo singolare e plurale: gentile, gentili. Di solito l’aggettivo va dopo il nome. Per l’aspetto usi anche avere: Ha i capelli corti e gli occhi verdi.',
    'Adjectives agree with the noun: -o/-a/-i/-e for adjectives like alto, and -e/-i for adjectives like gentile. Most adjectives follow the noun. Use essere for qualities (È simpatica) and avere for features (Ha i capelli ricci). A mixed masculine and feminine group takes the masculine plural.'
  ],
  pronunciation: ['In capelli the double l is long and the stress is on pel: ca-PEL-li. In occhi, cch is a hard k sound held long: OK-kee.', 'Ha i capelli lunghi e gli occhi azzurri.'],
  words: [
    ['alto', 'adjective', 'alti', 'tall', 'Mio padre è alto.', 'My father is tall.'],
    ['simpatico', 'adjective', 'simpatici', 'nice, likeable', 'La nuova collega è simpatica.', 'The new colleague is nice.'],
    ['gentile', 'adjective', 'gentili', 'kind, polite', 'I vicini sono gentili.', 'The neighbours are kind.'],
    ['i capelli', 'masculine plural', 'i capelli', 'hair (on the head)', 'Ha i capelli neri.', 'He has black hair.'],
    ['l’occhio', 'masculine', 'gli occhi', 'eye', 'Ha gli occhi castani.', 'She has brown eyes.'],
    ['la barba', 'feminine', 'le barbe', 'beard', 'Il professore ha la barba.', 'The teacher has a beard.']
  ],
  construction: 'Noun + adjective in agreement (una casa piccola). Qualities: essere + adjective (Luca è timido). Features: avere + article + noun + adjective (Ha gli occhi verdi). Mixed group: masculine plural (Marco e Anna sono alti).',
  patterns: [['Mia sorella è bassa e molto simpatica.', 'My sister is short and very nice.'], ['I miei amici sono gentili.', 'My friends are kind.'], ['Ha i capelli ricci e porta gli occhiali.', 'He has curly hair and wears glasses.']],
  verb: ['Essere · present', 'io sono, tu sei, lui/lei/Lei è, noi siamo, voi siete, loro sono'],
  registers: [['Formal', 'Il signor Neri è alto, ha la barba e porta un cappotto grigio.', 'Mr Neri is tall, has a beard and is wearing a grey coat.'], ['Informal', 'Com’è il tuo ragazzo? È carino?', 'What’s your boyfriend like? Is he cute?']],
  dialogue: [
    ['Elena', 'Domani arriva mio cugino Davide. Puoi prenderlo alla stazione?', 'My cousin Davide arrives tomorrow. Can you pick him up at the station?'],
    ['Paolo', 'Certo. Ma com’è? Non lo conosco.', 'Of course. But what does he look like? I don’t know him.'],
    ['Elena', 'È alto e magro, ha i capelli biondi e corti.', 'He’s tall and thin, with short blond hair.'],
    ['Paolo', 'Ha la barba?', 'Does he have a beard?'],
    ['Elena', 'No, ma porta gli occhiali. È molto simpatico e un po’ timido.', 'No, but he wears glasses. He’s very nice and a bit shy.'],
    ['Paolo', 'Perfetto, lo trovo subito!', 'Perfect, I’ll find him straight away!']
  ],
  reading: ['Cerco la mia gatta! Si chiama Luna. È piccola e nera, con gli occhi gialli. È molto dolce ma timida con le persone che non conosce. Ha un collare rosso. Se la vedete, chiamate il 333 4567 890. Grazie!', 'What colour is Luna’s collar and what is she like with strangers?', 'Her collar is red. She is shy with people she does not know.'],
  listening: ['La mia insegnante di yoga è alta, ha i capelli lunghi e grigi ed è sempre calma e gentile.', 'Listen. Describe the yoga teacher’s hair.', 'Her hair is long and grey.'],
  speaking: 'Describe a friend or relative: two features with avere and two qualities with essere. Then describe yourself.',
  writing: ['Write a short message describing yourself so a new colleague can recognise you at the airport.', 'Ciao, sono Marta. Sono bassa, ho i capelli rossi e ricci e porto una giacca blu. Ho una valigia gialla. A domani!', 'Check: adjectives agree with you, avere for hair and eyes, essere for size and character, a clothing detail.'],
  corrections: [
    ['Ha i capelli lungo.', 'Ha i capelli lunghi.', 'Capelli is masculine plural, so the adjective is lunghi.'],
    ['È una alta ragazza.', 'È una ragazza alta.', 'Most descriptive adjectives follow the noun.']
  ],
  questions: [
    ['Who is arriving tomorrow?', ['Elena’s brother', 'Elena’s cousin', 'Paolo’s friend'], 1, 'Mio cugino Davide.'],
    ['What colour is Davide’s hair?', ['Black', 'Blond', 'Red'], 1, 'Ha i capelli biondi e corti.'],
    ['What helps Paolo recognise Davide?', ['A beard', 'Glasses', 'A red jacket'], 1, 'Porta gli occhiali; he has no beard.'],
    ['How is Luna with strangers?', ['Shy', 'Aggressive', 'Playful'], 0, 'Timida con le persone che non conosce.'],
    ['Listen. What is the yoga teacher always like?', ['Calm and kind', 'Quick and funny', 'Strict and tired'], 0, 'È sempre calma e gentile.', 'listen'],
    ['Complete: Le mie amiche sono ___ (nice).', ['simpatici', 'simpatiche', 'simpatica'], 1, 'Feminine plural of simpatico is simpatiche.'],
    ['Complete: Marco e Giulia sono ___ (tall).', ['alti', 'alte', 'alta'], 0, 'A mixed group takes the masculine plural.'],
    ['Which verb describes eye colour?', ['essere', 'avere', 'stare'], 1, 'Ha gli occhi verdi uses avere.'],
    ['Choose the natural word order.', ['una gentile signora', 'una signora gentile', 'signora una gentile'], 1, 'The adjective usually follows the noun.'],
    ['Plural of l’occhio?', ['gli occhi', 'i occhii', 'le occhie'], 0, 'L’occhio becomes gli occhi.']
  ]
});

addedLessons.push({
  id: 130, level: 'A1', title: 'Free time with fare and giocare', emoji: '⚽',
  objectives: ['Talk about hobbies with fare, giocare and suonare.', 'Say how often you do them.', 'Ask a friend about their free time.'],
  explanation: [
    'Per molte attività si usa fare: fare sport, fare una passeggiata, fare yoga. Giocare a si usa con giochi e sport con la palla: gioco a calcio, a tennis, a carte. Suonare si usa con gli strumenti: suono la chitarra. Nel tempo libero = in your free time.',
    'Italian splits “play” in two: giocare a for games and ball sports (giocare a calcio), and suonare for instruments (suonare il pianoforte). Fare covers many activities (fare nuoto, fare una passeggiata). Frequency words: sempre, spesso, qualche volta, mai (with non before the verb).'
  ],
  pronunciation: ['Gioco has a soft g (like j) and the i is silent: JOH-koh. In giochiamo the ch is a hard k: joh-KYAH-moh.', 'Gioco a tennis e suono la chitarra.'],
  words: [
    ['il tempo libero', 'masculine', '—', 'free time', 'Nel tempo libero leggo molto.', 'In my free time I read a lot.'],
    ['il calcio', 'masculine', '—', 'football (soccer)', 'Il sabato gioco a calcio.', 'On Saturdays I play football.'],
    ['la chitarra', 'feminine', 'le chitarre', 'guitar', 'Mia figlia suona la chitarra.', 'My daughter plays the guitar.'],
    ['la passeggiata', 'feminine', 'le passeggiate', 'walk', 'La sera facciamo una passeggiata.', 'In the evening we go for a walk.'],
    ['la palestra', 'feminine', 'le palestre', 'gym', 'Vado in palestra due volte alla settimana.', 'I go to the gym twice a week.'],
    ['il fine settimana', 'masculine', 'i fine settimana', 'weekend', 'Cosa fai nel fine settimana?', 'What do you do at the weekend?']
  ],
  construction: 'fare + activity (faccio yoga), giocare a + game (gioco a scacchi), suonare + article + instrument (suono il violino). Frequency: spesso/sempre after the verb; non + verb + mai for never.',
  patterns: [['Faccio sport tre volte alla settimana.', 'I do sport three times a week.'], ['Non gioco mai a carte.', 'I never play cards.'], ['Suoni qualche strumento?', 'Do you play any instrument?']],
  verb: ['Fare · present', 'io faccio, tu fai, lui/lei/Lei fa, noi facciamo, voi fate, loro fanno'],
  registers: [['Formal', 'Che cosa fa nel tempo libero, dottoressa?', 'What do you do in your free time, doctor?'], ['Informal', 'Che fai sabato? Giochiamo a tennis?', 'What are you doing on Saturday? Shall we play tennis?']],
  dialogue: [
    ['Sofia', 'Ciao Matteo, cosa fai nel tempo libero?', 'Hi Matteo, what do you do in your free time?'],
    ['Matteo', 'Gioco a basket con gli amici e suono la batteria.', 'I play basketball with friends and I play the drums.'],
    ['Sofia', 'La batteria! Fai concerti?', 'The drums! Do you do concerts?'],
    ['Matteo', 'Qualche volta, in un pub vicino a casa. E tu?', 'Sometimes, in a pub near my house. And you?'],
    ['Sofia', 'Io faccio nuoto e il fine settimana faccio lunghe passeggiate in montagna.', 'I swim, and at weekends I go on long walks in the mountains.'],
    ['Matteo', 'Che bello! Non faccio mai trekking: mi porti con te?', 'How nice! I never go hiking: will you take me with you?']
  ],
  reading: ['Centro sportivo Aurora – corsi per adulti. Lunedì e mercoledì: yoga (ore 18). Martedì e giovedì: nuoto (ore 19). Venerdì: tennis per principianti (ore 17). Il sabato mattina la piscina è aperta a tutti. Prima lezione gratis!', 'On which days can an adult do a swimming course, and what is free?', 'Tuesday and Thursday at 7 p.m. The first lesson is free.'],
  listening: ['Il martedì faccio yoga, il giovedì gioco a pallavolo e la domenica suono il pianoforte con mia nonna.', 'Listen. What does the speaker do on Sundays and with whom?', 'Plays the piano with their grandmother.'],
  speaking: 'Say three things you do in your free time and how often. Use fare, giocare a and suonare at least once each.',
  writing: ['Reply to a new friend who asks about your hobbies. Mention two activities, how often you do them and ask a question back.', 'Ciao Luca! Nel tempo libero faccio yoga due volte alla settimana e gioco a scacchi con mio fratello. Non suono nessuno strumento. E tu, cosa fai?', 'Check: giocare a for games, suonare for instruments, fare for other activities, a frequency expression, and a question.'],
  corrections: [
    ['Gioco la chitarra.', 'Suono la chitarra.', 'Use suonare for musical instruments.'],
    ['Gioco calcio.', 'Gioco a calcio.', 'Giocare takes a before the name of the game or sport.']
  ],
  questions: [
    ['Which instrument does Matteo play?', ['Guitar', 'Drums', 'Piano'], 1, 'Suono la batteria.'],
    ['Where does Matteo sometimes perform?', ['In a pub', 'At school', 'In a church'], 0, 'In un pub vicino a casa.'],
    ['What does Sofia do at weekends?', ['Plays tennis', 'Goes for long mountain walks', 'Swims in the sea'], 1, 'Faccio lunghe passeggiate in montagna.'],
    ['What time is the beginners’ tennis course?', ['5 p.m.', '6 p.m.', '7 p.m.'], 0, 'Venerdì: tennis per principianti (ore 17).'],
    ['Listen. What does the speaker play on Thursdays?', ['Volleyball', 'Football', 'Piano'], 0, 'Il giovedì gioco a pallavolo.', 'listen'],
    ['Complete: Noi ___ una passeggiata.', ['facciamo', 'fanno', 'fate'], 0, 'Noi takes facciamo.'],
    ['Complete: Lei ___ il violino.', ['gioca', 'suona', 'fa'], 1, 'Instruments take suonare.'],
    ['Choose the sentence meaning “I never play cards.”', ['Non gioco mai a carte.', 'Gioco mai a carte.', 'Mai non gioco carte.'], 0, 'Non + verb + mai.'],
    ['What is la palestra?', ['The gym', 'The swimming pool', 'The pitch'], 0, 'La palestra is a gym.'],
    ['Which frequency word means “sometimes”?', ['sempre', 'qualche volta', 'mai'], 1, 'Qualche volta means sometimes.']
  ]
});

addedLessons.push({
  id: 131, level: 'A1', title: 'Make a simple phone call', emoji: '📞',
  objectives: ['Open and close a phone call politely.', 'Ask to speak to someone and leave a message.', 'Spell a name and give a phone number.'],
  explanation: [
    'Al telefono si risponde con Pronto? Per chiedere di una persona: Posso parlare con il signor Riva? Se la persona non c’è: Vuole lasciare un messaggio? Per dire chi sei: Sono Anna Ferri oppure Parla Anna Ferri. I numeri di telefono si dicono spesso a coppie: 33 45 67…',
    'Answer the phone with Pronto? To ask for someone: Posso parlare con…? or C’è…? To identify yourself say Sono… (not Mi chiamo…). If the person is out, you may hear Vuole lasciare un messaggio? Close with Grazie, arrivederci or, with friends, Ciao, ci sentiamo.'
  ],
  pronunciation: ['Pronto has a rolled single r and stress on the first syllable: PRON-toh. When you spell, use city names: A come Ancona, B come Bologna, R come Roma.', 'Pronto? Sono Anna Ferri: F come Firenze, E come Empoli.'],
  words: [
    ['il telefono', 'masculine', 'i telefoni', 'telephone', 'Il telefono squilla.', 'The phone is ringing.'],
    ['il numero', 'masculine', 'i numeri', 'number', 'Mi dai il tuo numero?', 'Can you give me your number?'],
    ['il messaggio', 'masculine', 'i messaggi', 'message', 'Lascio un messaggio per Marco.', 'I’ll leave a message for Marco.'],
    ['la chiamata', 'feminine', 'le chiamate', 'call', 'Ho una chiamata persa.', 'I have a missed call.'],
    ['richiamare', 'verb', '—', 'to call back', 'Può richiamare più tardi?', 'Can you call back later?'],
    ['la segreteria', 'feminine', 'le segreterie', 'answering machine; secretary’s office', 'Lascio un messaggio in segreteria.', 'I’ll leave a message on the voicemail.']
  ],
  construction: 'Open: Pronto? / Buongiorno, sono + name. Ask: Posso parlare con + person? / C’è + person? Message: Può dire a + person + che ho chiamato? Close: Grazie, arrivederci.',
  patterns: [['Pronto, sono Luca. C’è Giulia?', 'Hello, it’s Luca. Is Giulia there?'], ['Posso parlare con la dottoressa Russo?', 'May I speak to Dr Russo?'], ['Può dirgli di richiamarmi?', 'Can you tell him to call me back?']],
  verb: ['Potere · present', 'io posso, tu puoi, lui/lei/Lei può, noi possiamo, voi potete, loro possono'],
  registers: [['Formal', 'Buongiorno, sono Anna Ferri. Posso parlare con il signor Riva?', 'Good morning, this is Anna Ferri. May I speak to Mr Riva?'], ['Informal', 'Pronto? Ciao, sono io! Ti chiamo dopo, va bene?', 'Hello? Hi, it’s me! I’ll call you later, OK?']],
  dialogue: [
    ['Segretaria', 'Studio Riva, buongiorno.', 'Riva office, good morning.'],
    ['Anna', 'Buongiorno, sono Anna Ferri. Posso parlare con il signor Riva?', 'Good morning, this is Anna Ferri. May I speak to Mr Riva?'],
    ['Segretaria', 'Mi dispiace, è in riunione. Vuole lasciare un messaggio?', 'I’m sorry, he’s in a meeting. Would you like to leave a message?'],
    ['Anna', 'Sì, può dirgli di richiamarmi? Il mio numero è 347 21 58 90.', 'Yes, can you ask him to call me back? My number is 347 21 58 90.'],
    ['Segretaria', 'Come si scrive il cognome?', 'How do you spell your surname?'],
    ['Anna', 'F come Firenze, E, doppia R, I. Grazie, arrivederci.', 'F as in Florence, E, double R, I. Thank you, goodbye.']
  ],
  reading: ['Messaggio per Giorgio: ha chiamato la signora Bassi alle 11. La riunione di giovedì è spostata a venerdì alle 10. Deve richiamare entro oggi al numero 06 4455 2210. – Chiara', 'What has changed about the meeting, and what must Giorgio do today?', 'The meeting moves from Thursday to Friday at 10. He must call Mrs Bassi back today.'],
  listening: ['Pronto, sono Davide. Sono in ritardo di venti minuti perché c’è traffico. Ci vediamo alle sette e mezza.', 'Listen to the voicemail. Why is Davide late and when will he arrive?', 'Because of traffic; he will arrive at half past seven.'],
  speaking: 'Phone an office: introduce yourself, ask for a person, leave your number and spell your surname.',
  writing: ['Write a phone message for a colleague: who called, when, why, and the number to call back.', 'Per Marco: ha chiamato il signor Conti alle 15. Vuole spostare l’appuntamento di lunedì. Richiamare al 339 112 2334. – Sara', 'Check: who called (ha chiamato), the time, the reason, the number, and your name.'],
  corrections: [
    ['Pronto, mi chiamo Anna. Posso parlare a Marco?', 'Pronto, sono Anna. Posso parlare con Marco?', 'On the phone say sono + name; parlare con means speak to someone.'],
    ['Posso parlare con signor Riva?', 'Posso parlare con il signor Riva?', 'When you talk about someone, titles such as signor, signora and dottor take the article. Drop it only when you address the person directly: Buongiorno, signor Riva.']
  ],
  questions: [
    ['Why can’t Mr Riva come to the phone?', ['He is in a meeting', 'He is on holiday', 'He is ill'], 0, 'È in riunione.'],
    ['What does Anna ask the secretary to do?', ['Send an email', 'Ask Mr Riva to call her back', 'Book an appointment'], 1, 'Può dirgli di richiamarmi?'],
    ['How is Ferri spelled with double letters?', ['Double F', 'Double R', 'Double I'], 1, 'Doppia R.'],
    ['When did Mrs Bassi call?', ['At 10', 'At 11', 'At 2 p.m.'], 1, 'Ha chiamato alle 11.'],
    ['Listen. How late is Davide?', ['Ten minutes', 'Twenty minutes', 'Half an hour'], 1, 'In ritardo di venti minuti.', 'listen'],
    ['How do Italians usually answer the phone?', ['Ciao?', 'Pronto?', 'Prego?'], 1, 'Pronto? is the standard phone greeting.'],
    ['How do you say who you are on the phone?', ['Sono Marco.', 'Io chiamo Marco.', 'È Marco.'], 0, 'Sono + name.'],
    ['Complete: ___ parlare con la dottoressa Russo?', ['Posso', 'Puoi', 'Possono'], 0, 'Io form: posso.'],
    ['What does Vuole lasciare un messaggio? mean?', ['Would you like to leave a message?', 'Did you get my message?', 'Can you send a text?'], 0, 'Lasciare un messaggio = to leave a message.'],
    ['Choose “F as in Florence”.', ['F per Firenze', 'F come Firenze', 'F di Firenze'], 1, 'Italians spell with come + city name.']
  ]
});

addedLessons.push({
  id: 132, level: 'A1', title: 'Check in at a hotel', emoji: '🏨',
  objectives: ['Say you have a booking and give your details.', 'Ask about breakfast, Wi-Fi and check-out time.', 'Report a simple problem in the room.'],
  explanation: [
    'Alla reception dici Buonasera, ho una prenotazione a nome Smith. Il receptionist può chiedere un documento: Mi dà un documento, per favore? Per informazioni usi A che ora…? (A che ora è la colazione?) e C’è…? (C’è il wi-fi?). Per un problema: Il riscaldamento non funziona.',
    'At reception say Ho una prenotazione a nome… (I have a booking under the name…). Expect to show an ID: un documento or il passaporto. Ask times with A che ora…? and facilities with C’è…? Report problems with non funziona (it doesn’t work) for one thing and non funzionano for several.'
  ],
  pronunciation: ['Prenotazione ends in -zione: the z sounds like ts and the stress falls on -zio-: pre-no-ta-TSYOH-ne. Colazione follows the same pattern.', 'Ho una prenotazione. A che ora è la colazione?'],
  words: [
    ['la prenotazione', 'feminine', 'le prenotazioni', 'booking, reservation', 'Ho una prenotazione per due notti.', 'I have a booking for two nights.'],
    ['la camera', 'feminine', 'le camere', 'room (hotel, bedroom)', 'La camera è al terzo piano.', 'The room is on the third floor.'],
    ['la chiave', 'feminine', 'le chiavi', 'key', 'Ecco la chiave della camera.', 'Here is the room key.'],
    ['la colazione', 'feminine', 'le colazioni', 'breakfast', 'La colazione è dalle sette alle dieci.', 'Breakfast is from seven to ten.'],
    ['il documento', 'masculine', 'i documenti', 'ID document', 'Mi serve un documento, per favore.', 'I need an ID, please.'],
    ['l’ascensore', 'masculine', 'gli ascensori', 'lift, elevator', 'L’ascensore è a destra.', 'The lift is on the right.']
  ],
  construction: 'Ho una prenotazione a nome + surname. Una camera singola/doppia per + number + notti. A che ora + è + noun? Noun + non funziona.',
  patterns: [['Vorrei una camera doppia per tre notti.', 'I’d like a double room for three nights.'], ['A che ora devo lasciare la camera?', 'What time do I have to leave the room?'], ['L’aria condizionata non funziona.', 'The air conditioning doesn’t work.']],
  verb: ['Dovere · present', 'io devo, tu devi, lui/lei/Lei deve, noi dobbiamo, voi dovete, loro devono'],
  registers: [['Formal', 'Buonasera, ho una prenotazione a nome Clarke. Ecco il passaporto.', 'Good evening, I have a booking under the name Clarke. Here’s my passport.'], ['Informal', 'Che camera abbiamo? Hai tu la chiave?', 'Which room are we in? Have you got the key?']],
  dialogue: [
    ['Receptionist', 'Buonasera, benvenuta all’Hotel Sole.', 'Good evening, welcome to the Hotel Sole.'],
    ['Cliente', 'Buonasera. Ho una prenotazione a nome Clarke, per due notti.', 'Good evening. I have a booking under the name Clarke, for two nights.'],
    ['Receptionist', 'Sì, una camera singola. Mi dà un documento, per favore?', 'Yes, a single room. Could I have an ID, please?'],
    ['Cliente', 'Ecco il passaporto. A che ora è la colazione?', 'Here’s my passport. What time is breakfast?'],
    ['Receptionist', 'Dalle sette alle dieci, al piano terra. La camera è la 304: l’ascensore è a sinistra.', 'From seven to ten, on the ground floor. Your room is 304: the lift is on the left.'],
    ['Cliente', 'Perfetto. E il check-out? A che ora devo lasciare la camera?', 'Perfect. And check-out? What time do I have to leave the room?']
  ],
  reading: ['Informazioni per gli ospiti: la colazione è servita dalle 7 alle 10. Il check-out è entro le 11. La password del wi-fi è sul retro della chiave. Il garage costa 15 euro al giorno. La reception è aperta 24 ore su 24.', 'Where is the Wi-Fi password, and how much does the garage cost?', 'On the back of the key; the garage costs 15 euros a day.'],
  listening: ['Pronto, reception? Sono nella camera 215. La doccia non funziona e non ci sono asciugamani.', 'Listen. What two problems does the guest report?', 'The shower doesn’t work and there are no towels.'],
  speaking: 'Check in at a hotel: give your name, the number of nights, ask about breakfast and Wi-Fi, then report that the TV doesn’t work.',
  writing: ['Write a short email to a hotel asking if they have a double room for two nights in May and whether breakfast is included.', 'Buongiorno, avete una camera doppia libera per due notti, dal 10 al 12 maggio? La colazione è inclusa? Grazie, cordiali saluti, Emma Clarke.', 'Check: a formal greeting, avete for the hotel, dates with dal… al…, a yes/no question, and a formal closing.'],
  corrections: [
    ['Ho una prenotazione sotto il nome Clarke.', 'Ho una prenotazione a nome Clarke.', 'Italian says a nome + surname, not sotto il nome.'],
    ['La doccia e la luce non funziona.', 'La doccia e la luce non funzionano.', 'Two subjects take the plural verb funzionano.']
  ],
  questions: [
    ['How many nights has the guest booked?', ['One', 'Two', 'Three'], 1, 'Per due notti.'],
    ['What does the receptionist ask for?', ['A credit card', 'An ID', 'The booking email'], 1, 'Mi dà un documento?'],
    ['Where is the lift?', ['On the left', 'On the right', 'Opposite reception'], 0, 'L’ascensore è a sinistra.'],
    ['By what time must guests check out?', ['10 a.m.', '11 a.m.', 'Midday'], 1, 'Il check-out è entro le 11.'],
    ['Listen. What room is the guest in?', ['205', '215', '250'], 1, 'Duecentoquindici.', 'listen'],
    ['Complete: A che ora ___ la colazione?', ['è', 'sono', 'ha'], 0, 'La colazione is singular: è.'],
    ['Report that the lights don’t work.', ['Le luci non funziona.', 'Le luci non funzionano.', 'Le luci non funzionare.'], 1, 'Plural subject: funzionano.'],
    ['Complete: Noi ___ lasciare la camera alle 11.', ['dobbiamo', 'devono', 'dovete'], 0, 'Noi takes dobbiamo.'],
    ['What is una camera doppia?', ['A room with two beds or a double bed', 'A room for two nights', 'A room on the second floor'], 0, 'Doppia refers to two people.'],
    ['How do you say “under the name Rossi”?', ['a nome Rossi', 'sotto Rossi', 'per nome Rossi'], 0, 'A nome + surname.']
  ]
});

addedLessons.push({
  id: 133, level: 'A1', title: 'Buy a train ticket', emoji: '🚆',
  objectives: ['Buy a one-way or return ticket.', 'Ask about departure time and platform.', 'Understand a simple station announcement.'],
  explanation: [
    'In biglietteria dici Un biglietto per Firenze, per favore. Solo andata o andata e ritorno? Per l’orario chiedi A che ora parte il treno? e Da quale binario parte? Prima di salire su alcuni treni regionali devi convalidare il biglietto.',
    'Ask for un biglietto per + destination. A one-way ticket is solo andata; a return is andata e ritorno. Ask A che ora parte…? (departs) and A che ora arriva…? (arrives). Il binario is the platform. On some regional trains you must validate a paper ticket before boarding (convalidare).'
  ],
  pronunciation: ['In biglietto, gli sounds like the lli in million: bee-LYET-toh, with a long tt. Binario has the stress on na: bi-NA-ryoh.', 'Un biglietto di andata e ritorno per Bologna.'],
  words: [
    ['il biglietto', 'masculine', 'i biglietti', 'ticket', 'Il biglietto costa nove euro.', 'The ticket costs nine euros.'],
    ['il binario', 'masculine', 'i binari', 'platform, track', 'Il treno parte dal binario 5.', 'The train leaves from platform 5.'],
    ['la partenza', 'feminine', 'le partenze', 'departure', 'Guardo il tabellone delle partenze.', 'I look at the departures board.'],
    ['l’arrivo', 'masculine', 'gli arrivi', 'arrival', 'L’arrivo è previsto alle 12.', 'Arrival is expected at 12.'],
    ['il ritardo', 'masculine', 'i ritardi', 'delay', 'Il treno ha dieci minuti di ritardo.', 'The train is ten minutes late.'],
    ['la biglietteria', 'feminine', 'le biglietterie', 'ticket office', 'La biglietteria apre alle sei.', 'The ticket office opens at six.']
  ],
  construction: 'Un biglietto per + city, solo andata / andata e ritorno. A che ora parte/arriva + il treno (per + city)? Da quale binario parte? Il treno per + city parte dal binario + number.',
  patterns: [['Due biglietti per Verona, andata e ritorno.', 'Two return tickets to Verona.'], ['A che ora arriva il treno a Napoli?', 'What time does the train arrive in Naples?'], ['Il treno per Pisa parte dal binario tre.', 'The Pisa train leaves from platform three.']],
  verb: ['Partire · present', 'io parto, tu parti, lui/lei/Lei parte, noi partiamo, voi partite, loro partono'],
  registers: [['Formal', 'Buongiorno, un biglietto per Siena, solo andata. Da quale binario parte?', 'Good morning, a one-way ticket to Siena. Which platform does it leave from?'], ['Informal', 'Hai già i biglietti? Il treno parte tra dieci minuti!', 'Have you got the tickets already? The train leaves in ten minutes!']],
  dialogue: [
    ['Viaggiatore', 'Buongiorno, un biglietto per Firenze, per favore.', 'Good morning, a ticket to Florence, please.'],
    ['Impiegata', 'Solo andata o andata e ritorno?', 'One way or return?'],
    ['Viaggiatore', 'Andata e ritorno. A che ora parte il prossimo treno?', 'Return. What time does the next train leave?'],
    ['Impiegata', 'Alle dieci e un quarto. Arriva a Firenze alle undici e quaranta.', 'At a quarter past ten. It arrives in Florence at eleven forty.'],
    ['Viaggiatore', 'Da quale binario parte?', 'Which platform does it leave from?'],
    ['Impiegata', 'Dal binario sei. Sono ventotto euro. Buon viaggio!', 'From platform six. That’s twenty-eight euros. Have a good trip!']
  ],
  reading: ['Partenze – Regionale 4521 per Verona: ore 14:05, binario 3, in orario. Frecciarossa 9530 per Milano: ore 14:20, binario 7, ritardo 15 minuti. Regionale 4523 per Brescia: ore 14:35, binario 2, cancellato.', 'Which train is cancelled, and which one is late?', 'The 14:35 to Brescia is cancelled; the 14:20 Frecciarossa to Milan is 15 minutes late.'],
  listening: ['Attenzione: il treno regionale per Pisa delle ore sedici e dieci partirà dal binario quattro invece che dal binario due.', 'Listen to the announcement. What has changed?', 'The 16:10 regional train to Pisa will leave from platform 4 instead of platform 2.'],
  speaking: 'At the ticket office: buy a return ticket to a city, ask for the departure time and the platform, and thank the clerk.',
  writing: ['Text a friend with your travel details: the train time, the platform and your arrival time.', 'Ciao! Prendo il treno delle 9:30 dal binario 8. Arrivo a Roma alle 11:15. Mi vieni a prendere?', 'Check: prendo il treno delle + time, dal binario + number, arrivo + alle + time, and a question.'],
  corrections: [
    ['Un biglietto a Firenze.', 'Un biglietto per Firenze.', 'Tickets and trains use per + destination.'],
    ['Il treno parte del binario 6.', 'Il treno parte dal binario 6.', 'Parte da (from) + il = dal.']
  ],
  questions: [
    ['What kind of ticket does the traveller buy?', ['One way', 'Return', 'Season ticket'], 1, 'Andata e ritorno.'],
    ['What time does the next train leave?', ['10:15', '10:45', '11:40'], 0, 'Alle dieci e un quarto.'],
    ['How much does the ticket cost?', ['€18', '€28', '€38'], 1, 'Ventotto euro.'],
    ['According to the board, which train is on time?', ['The train to Verona', 'The train to Milan', 'The train to Brescia'], 0, 'Regionale per Verona: in orario.'],
    ['Listen. Which platform will the Pisa train leave from now?', ['Two', 'Four', 'Ten'], 1, 'Dal binario quattro invece che dal binario due.', 'listen'],
    ['What is il binario?', ['The ticket', 'The platform', 'The timetable'], 1, 'Il binario is the platform or track.'],
    ['Complete: A che ora ___ il treno per Roma?', ['parte', 'parti', 'partono'], 0, 'Il treno is singular: parte.'],
    ['Complete: Noi ___ alle otto.', ['partono', 'partiamo', 'partite'], 1, 'Noi takes partiamo.'],
    ['What does in ritardo mean?', ['Early', 'Late', 'Cancelled'], 1, 'In ritardo means delayed.'],
    ['Ask for “two one-way tickets to Bari”.', ['Due biglietti per Bari, solo andata.', 'Due biglietti a Bari, ritorno.', 'Due biglietto per Bari, andata.'], 0, 'Plural biglietti, per + city, solo andata.']
  ]
});

addedLessons.push({
  id: 134, level: 'A1', title: 'Order a meal and ask for the bill', emoji: '🍝',
  objectives: ['Book a table and order courses in a restaurant.', 'Ask about a dish and state a dietary need.', 'Ask for the bill and pay.'],
  explanation: [
    'Al ristorante prenoti con Un tavolo per due, per favore. Il cameriere chiede Cosa prendete? Ordini per portate: per primo, per secondo, come contorno. Se hai un’allergia dici Sono allergico alle noci. Alla fine chiedi Il conto, per favore. Spesso c’è il coperto, un costo fisso per persona.',
    'Book with Un tavolo per + number. Order by course: per primo (pasta, risotto), per secondo (meat or fish), come contorno (side dish). Say allergies with Sono allergico/allergica a… and ask C’è…? about ingredients. Ask for the bill with Il conto, per favore. The menu may list il coperto, a fixed cover charge per person.'
  ],
  pronunciation: ['In gnocchi, gn sounds like ny and cch is a long hard k: NYOK-kee. Conto has a clear o in both syllables: KON-toh.', 'Per primo prendo gli gnocchi. Il conto, per favore.'],
  words: [
    ['il cameriere', 'masculine', 'i camerieri', 'waiter', 'Il cameriere porta il menù.', 'The waiter brings the menu.'],
    ['il primo', 'masculine', 'i primi', 'first course', 'Per primo prendo il risotto.', 'For the first course I’ll have the risotto.'],
    ['il secondo', 'masculine', 'i secondi', 'main course', 'Come secondo c’è il pesce.', 'For the main course there is fish.'],
    ['il contorno', 'masculine', 'i contorni', 'side dish', 'Vorrei un contorno di patate.', 'I’d like a side of potatoes.'],
    ['il conto', 'masculine', 'i conti', 'bill', 'Possiamo avere il conto?', 'Can we have the bill?'],
    ['la carne', 'feminine', 'le carni', 'meat', 'Non mangio carne.', 'I don’t eat meat.']
  ],
  construction: 'Book: Un tavolo per + number + persone. Order: Per primo/secondo + prendo + dish. Ask: C’è + ingredient + in + dish? Diet: Sono allergico/a a + noun; Non mangio + noun. Pay: Il conto, per favore. Posso pagare con la carta?',
  patterns: [['Per secondo prendo il pollo con un contorno di insalata.', 'For the main course I’ll have the chicken with a side salad.'], ['C’è il formaggio in questo piatto?', 'Is there cheese in this dish?'], ['Possiamo pagare separatamente?', 'Can we pay separately?']],
  verb: ['Volere · present', 'io voglio, tu vuoi, lui/lei/Lei vuole, noi vogliamo, voi volete, loro vogliono · polite: vorrei'],
  registers: [['Formal', 'Scusi, possiamo avere il conto? Posso pagare con la carta?', 'Excuse me, may we have the bill? Can I pay by card?'], ['Informal', 'Che prendi? Io voglio la pizza.', 'What are you having? I want the pizza.']],
  dialogue: [
    ['Cameriere', 'Buonasera. Siete pronti per ordinare?', 'Good evening. Are you ready to order?'],
    ['Cliente', 'Sì. Per primo prendo gli gnocchi al pomodoro. C’è il formaggio?', 'Yes. For the first course I’ll have gnocchi with tomato sauce. Is there cheese?'],
    ['Cameriere', 'Sì, il parmigiano. Lo togliamo?', 'Yes, Parmesan. Shall we leave it out?'],
    ['Cliente', 'Sì, grazie: sono allergica al latte. Per secondo vorrei il pesce del giorno.', 'Yes, thanks: I’m allergic to milk. For the main course I’d like the fish of the day.'],
    ['Cameriere', 'Benissimo. Da bere?', 'Very good. Anything to drink?'],
    ['Cliente', 'Acqua frizzante, per favore. E alla fine il conto: posso pagare con la carta?', 'Sparkling water, please. And at the end the bill: can I pay by card?']
  ],
  reading: ['Trattoria Da Nino – Menù del giorno: 15 euro. Primo: lasagne o minestra di verdure. Secondo: pollo arrosto o frittata. Contorno: insalata o patate. Acqua e caffè inclusi. Coperto: 2 euro. Il menù del giorno è disponibile solo a pranzo.', 'What is included in the 15-euro menu, and when can you order it?', 'A first course, a main course, a side, water and coffee; only at lunchtime. The cover charge is 2 euros extra.'],
  listening: ['Allora, due primi, una bistecca, un’insalata e mezzo litro di vino rosso. Sono trentotto euro con il coperto.', 'Listen to the waiter. How much is the bill, and does it include the cover charge?', 'Thirty-eight euros, including the cover charge.'],
  speaking: 'In a restaurant: order a first and second course, ask whether a dish contains meat, and ask for the bill.',
  writing: ['Write a message to book a table: day, time, number of people and a dietary request.', 'Buonasera, vorrei prenotare un tavolo per quattro persone sabato alle otto. Una persona è vegetariana. Grazie, Luca Bianchi.', 'Check: vorrei prenotare, the number of people, day and time, a dietary note, and your name.'],
  corrections: [
    ['Posso avere la conta?', 'Posso avere il conto?', 'The bill is il conto (masculine).'],
    ['Sono allergico di noci.', 'Sono allergico alle noci.', 'Allergico takes a + article: alle noci.']
  ],
  questions: [
    ['What does the customer order as a first course?', ['Lasagne', 'Gnocchi with tomato sauce', 'Vegetable soup'], 1, 'Gli gnocchi al pomodoro.'],
    ['Why does the customer want the cheese removed?', ['She is vegan', 'She is allergic to milk', 'She doesn’t like it'], 1, 'Sono allergica al latte.'],
    ['What does she drink?', ['Red wine', 'Still water', 'Sparkling water'], 2, 'Acqua frizzante.'],
    ['When is the menu of the day available at Da Nino?', ['Only at lunch', 'Only at dinner', 'All day'], 0, 'Solo a pranzo.'],
    ['Listen. How much is the bill?', ['€28', '€38', '€48'], 1, 'Trentotto euro con il coperto.', 'listen'],
    ['What is il coperto?', ['A fixed cover charge', 'A tip', 'A side dish'], 0, 'Il coperto is a cover charge per person.'],
    ['Which course is pasta usually?', ['Il primo', 'Il secondo', 'Il contorno'], 0, 'Pasta and risotto are primi.'],
    ['Complete: Noi ___ una pizza margherita.', ['vogliamo', 'vogliono', 'volete'], 0, 'Noi takes vogliamo.'],
    ['Which is the most polite way to order?', ['Voglio il pesce.', 'Vorrei il pesce.', 'Dammi il pesce.'], 1, 'Vorrei is the polite conditional.'],
    ['Ask to pay by card.', ['Posso pagare con la carta?', 'Posso pagare per carta?', 'Pago di carta?'], 0, 'Pagare con la carta.']
  ]
});

addedLessons.push({
  id: 135, level: 'A1', title: 'Ask about opening hours', emoji: '🕘',
  objectives: ['Ask when a place opens and closes.', 'Understand opening-hours notices with dalle… alle…', 'Say on which days a place is closed.'],
  explanation: [
    'Per chiedere l’orario: A che ora apre la banca? A che ora chiude il museo? La risposta usa alle (Apre alle nove) oppure dalle… alle… (È aperto dalle 9 alle 13). Molti negozi fanno la pausa pranzo. Il giorno di chiusura: Il lunedì è chiuso. Con l’articolo (il lunedì) significa ogni lunedì.',
    'Ask A che ora apre/chiude…? Answer with alle + time, or dalle… alle… for a range. Aperto means open and chiuso means closed. With an article, a day means every week: il lunedì = on Mondays. Without it, it means one specific day: lunedì = this coming Monday. Many shops close for lunch (orario continuato means no lunch break).'
  ],
  pronunciation: ['Apre and aperto have a short p and the stress on the first a: A-pre, a-PER-to. Chiude has a hard k sound: KYOO-de.', 'Il museo apre alle nove e chiude alle diciannove.'],
  words: [
    ['l’orario', 'masculine', 'gli orari', 'timetable, opening hours', 'Qual è l’orario della biblioteca?', 'What are the library’s opening hours?'],
    ['aperto', 'adjective', 'aperti', 'open', 'Il supermercato è aperto anche la domenica.', 'The supermarket is open on Sundays too.'],
    ['chiuso', 'adjective', 'chiusi', 'closed', 'Il lunedì il museo è chiuso.', 'On Mondays the museum is closed.'],
    ['la pausa pranzo', 'feminine', 'le pause pranzo', 'lunch break', 'Durante la pausa pranzo il negozio chiude.', 'During the lunch break the shop closes.'],
    ['il giorno festivo', 'masculine', 'i giorni festivi', 'public holiday', 'Nei giorni festivi la posta è chiusa.', 'On public holidays the post office is closed.'],
    ['la biblioteca', 'feminine', 'le biblioteche', 'library', 'La biblioteca apre alle otto e mezza.', 'The library opens at half past eight.']
  ],
  construction: 'A che ora apre/chiude + il/la + place? Apre alle + time. È aperto/a dalle + time + alle + time. Il + day + è chiuso/a. Agreement: il museo è aperto, la farmacia è aperta.',
  patterns: [['La farmacia è aperta dalle 8:30 alle 19:30.', 'The pharmacy is open from 8:30 to 7:30 p.m.'], ['Il sabato pomeriggio la banca è chiusa.', 'On Saturday afternoons the bank is closed.'], ['Fate orario continuato?', 'Do you stay open without a lunch break?']],
  verb: ['Aprire / chiudere · present', 'apro, apri, apre, apriamo, aprite, aprono · chiudo, chiudi, chiude, chiudiamo, chiudete, chiudono'],
  registers: [['Formal', 'Scusi, a che ora chiude l’ufficio postale oggi?', 'Excuse me, what time does the post office close today?'], ['Informal', 'Sai se il supermercato è aperto adesso?', 'Do you know if the supermarket is open now?']],
  dialogue: [
    ['Turista', 'Buongiorno, a che ora apre il museo?', 'Good morning, what time does the museum open?'],
    ['Guardiano', 'Apre alle nove e chiude alle sette di sera.', 'It opens at nine and closes at seven in the evening.'],
    ['Turista', 'È aperto anche domani? Domani è lunedì.', 'Is it open tomorrow too? Tomorrow is Monday.'],
    ['Guardiano', 'No, il lunedì è chiuso. Però il martedì sera è aperto fino alle dieci.', 'No, it’s closed on Mondays. But on Tuesday evenings it’s open until ten.'],
    ['Turista', 'E la biglietteria chiude prima?', 'And does the ticket office close earlier?'],
    ['Guardiano', 'Sì, un’ora prima della chiusura del museo.', 'Yes, one hour before the museum closes.']
  ],
  reading: ['Panificio Rossi – Orario: dal lunedì al venerdì 7:00–13:00 e 16:30–19:30. Sabato 7:00–13:00 (chiuso il pomeriggio). Domenica chiuso. Ad agosto chiuso per ferie dal 10 al 25.', 'Can you buy bread on Saturday at 5 p.m., and when is the bakery closed in August?', 'No, it is closed on Saturday afternoons. In August it is closed from the 10th to the 25th.'],
  listening: ['Gentili clienti, il supermercato chiude tra quindici minuti. Domenica siamo aperti dalle nove alle tredici.', 'Listen. When does the supermarket close today, and what are the Sunday hours?', 'In fifteen minutes; on Sunday it is open from 9 to 1 p.m.'],
  speaking: 'Ask a passer-by when the pharmacy opens and closes, and whether it is open on Sunday.',
  writing: ['Write a notice for your shop door with your opening hours and closing day.', 'Orario: dal martedì al sabato, dalle 9:30 alle 13:00 e dalle 15:30 alle 19:30. Lunedì chiuso. Grazie!', 'Check: dal… al… for days, dalle… alle… for hours, a closing day, and correct agreement of chiuso/chiusa.'],
  corrections: [
    ['Il museo apre a le nove.', 'Il museo apre alle nove.', 'A + le combines into alle.'],
    ['La farmacia è chiuso.', 'La farmacia è chiusa.', 'Chiuso agrees with the feminine noun farmacia.']
  ],
  questions: [
    ['What time does the museum close?', ['5 p.m.', '7 p.m.', '10 p.m.'], 1, 'Chiude alle sette di sera.'],
    ['Why can’t the tourist visit tomorrow?', ['It’s a public holiday', 'The museum is closed on Mondays', 'The ticket office is closed'], 1, 'Il lunedì è chiuso.'],
    ['When does the ticket office close?', ['One hour before the museum', 'At the same time', 'At midday'], 0, 'Un’ora prima della chiusura.'],
    ['When is the bakery closed on Saturdays?', ['In the morning', 'In the afternoon', 'All day'], 1, 'Chiuso il pomeriggio.'],
    ['Listen. When does the supermarket close today?', ['In five minutes', 'In fifteen minutes', 'In fifty minutes'], 1, 'Chiude tra quindici minuti.', 'listen'],
    ['What does il sabato mean in La banca è chiusa il sabato?', ['This Saturday only', 'Every Saturday', 'Last Saturday'], 1, 'The article makes it habitual.'],
    ['Complete: La biblioteca è ___ fino alle 18.', ['aperto', 'aperta', 'aperti'], 1, 'Feminine singular: aperta.'],
    ['Complete: Il negozio è aperto ___ 9 ___ 13.', ['dalle… alle', 'alle… dalle', 'da… a…'], 0, 'Dalle… alle… marks a time range.'],
    ['Complete: A che ora ___ le banche?', ['chiude', 'chiudono', 'chiudiamo'], 1, 'Plural subject: chiudono.'],
    ['What is orario continuato?', ['Open without a lunch break', 'Open 24 hours', 'Closed all day'], 0, 'Continuato means without the midday break.']
  ]
});

addedLessons.push({
  id: 136, level: 'A1', title: 'Make and answer an invitation', emoji: '💌',
  objectives: ['Invite someone with Vuoi…? and Ti va di…?', 'Accept or decline politely and give a reason.', 'Agree a time and place to meet.'],
  explanation: [
    'Per invitare un amico chiedi Vuoi venire al cinema stasera? oppure Ti va di prendere un aperitivo? Per accettare: Volentieri! / Sì, perché no? Per rifiutare con gentilezza: Mi dispiace, non posso, devo lavorare. Poi fissi l’appuntamento: Ci vediamo alle otto davanti al cinema.',
    'Invite with Vuoi + infinitive? or the friendly Ti va di + infinitive? Accept with Volentieri (gladly) or Certo. Decline softly: Mi dispiace, non posso + a reason (devo lavorare, sono stanco). Fix the meeting with Ci vediamo + time + place. With Lei, use Vuole…? or Le va di…?'
  ],
  pronunciation: ['Volentieri has stress on tie: vo-len-TYEH-ree. In Ci vediamo the c is soft: chee ve-DYAH-mo. Keep the voice rising at the end of the question Ti va?', 'Ti va di venire? Volentieri! Ci vediamo alle otto.'],
  words: [
    ['l’invito', 'masculine', 'gli inviti', 'invitation', 'Grazie dell’invito!', 'Thanks for the invitation!'],
    ['l’appuntamento', 'masculine', 'gli appuntamenti', 'appointment, date, meeting', 'Abbiamo un appuntamento alle sei.', 'We are meeting at six.'],
    ['stasera', 'adverb', '—', 'this evening', 'Stasera esco con Paola.', 'This evening I’m going out with Paola.'],
    ['volentieri', 'adverb', '—', 'gladly, with pleasure', 'Vengo volentieri alla tua festa.', 'I’ll gladly come to your party.'],
    ['davanti a', 'preposition', '—', 'in front of', 'Ci vediamo davanti alla stazione.', 'Let’s meet in front of the station.'],
    ['la mostra', 'feminine', 'le mostre', 'exhibition', 'C’è una mostra di fotografia.', 'There is a photography exhibition.']
  ],
  construction: 'Invite: Vuoi / Ti va di + infinitive (+ time)? Accept: Volentieri! / Sì, perché no? Decline: Mi dispiace, non posso + perché + reason. Arrange: Ci vediamo + alle + time + davanti a / a / da + place.',
  patterns: [['Ti va di andare a una mostra sabato?', 'Do you fancy going to an exhibition on Saturday?'], ['Mi dispiace, non posso: ho un esame.', 'Sorry, I can’t: I have an exam.'], ['Ci vediamo alle sette da me.', 'Let’s meet at seven at my place.']],
  verb: ['Uscire · present', 'io esco, tu esci, lui/lei/Lei esce, noi usciamo, voi uscite, loro escono'],
  registers: [['Formal', 'Signora Neri, vuole venire alla presentazione di giovedì?', 'Mrs Neri, would you like to come to Thursday’s presentation?'], ['Informal', 'Ti va di uscire stasera?', 'Fancy going out tonight?']],
  dialogue: [
    ['Chiara', 'Ciao Tommaso! Ti va di andare al cinema venerdì sera?', 'Hi Tommaso! Do you fancy going to the cinema on Friday evening?'],
    ['Tommaso', 'Mi dispiace, venerdì non posso: devo lavorare fino a tardi.', 'Sorry, I can’t on Friday: I have to work late.'],
    ['Chiara', 'Peccato! E sabato? C’è anche una mostra in centro.', 'Shame! What about Saturday? There’s also an exhibition in the centre.'],
    ['Tommaso', 'Sabato volentieri! Prima la mostra e poi una pizza?', 'Saturday, gladly! First the exhibition and then a pizza?'],
    ['Chiara', 'Perfetto. Ci vediamo alle cinque davanti al museo.', 'Perfect. Let’s meet at five in front of the museum.'],
    ['Tommaso', 'D’accordo, a sabato!', 'Agreed, see you Saturday!']
  ],
  reading: ['Cari amici, domenica 9 giugno festeggio la laurea! Vi aspetto a casa mia per un pranzo all’aperto, dalle 13. Portate il costume: c’è la piscina! Per favore, rispondete entro mercoledì. Un abbraccio, Federica.', 'What is Federica celebrating, and what should the guests bring?', 'Her graduation (la laurea); a swimsuit, because there is a pool.'],
  listening: ['Ciao Marco, sono Elisa. Domani pomeriggio vado a correre al parco. Vuoi venire? Ci vediamo alle quattro al cancello principale.', 'Listen. What is Elisa inviting Marco to do, and where will they meet?', 'To go running in the park tomorrow afternoon; at four at the main gate.'],
  speaking: 'Invite a friend to do something this weekend. Then play the friend: decline one day with a reason and accept another.',
  writing: ['Reply to Federica’s invitation: accept, thank her, and ask if you can bring something.', 'Cara Federica, grazie dell’invito! Vengo volentieri. Posso portare un dolce? A domenica, un bacio, Giulia.', 'Check: a greeting, thanks for the invitation, volentieri or another acceptance, a question, and a friendly closing.'],
  corrections: [
    ['Ti va di vieni al cinema?', 'Ti va di venire al cinema?', 'Ti va di is followed by an infinitive.'],
    ['Mi dispiace, non posso perché devo di lavorare.', 'Mi dispiace, non posso perché devo lavorare.', 'Dovere is followed directly by the infinitive, without di.']
  ],
  questions: [
    ['Why can’t Tommaso go on Friday?', ['He is ill', 'He has to work late', 'He has another date'], 1, 'Devo lavorare fino a tardi.'],
    ['What will they do first on Saturday?', ['See the exhibition', 'Eat a pizza', 'Go to the cinema'], 0, 'Prima la mostra e poi una pizza.'],
    ['Where do they meet?', ['In front of the museum', 'At the cinema', 'At Chiara’s house'], 0, 'Davanti al museo.'],
    ['By when should Federica’s guests reply?', ['Sunday', 'Wednesday', 'Friday'], 1, 'Rispondete entro mercoledì.'],
    ['Listen. What time does Elisa suggest?', ['Two o’clock', 'Four o’clock', 'Five o’clock'], 1, 'Alle quattro.', 'listen'],
    ['Which phrase accepts an invitation?', ['Volentieri!', 'Peccato!', 'Mi dispiace.'], 0, 'Volentieri means gladly.'],
    ['Complete: Ti va di ___ un caffè?', ['prendere', 'prendi', 'prendo'], 0, 'Ti va di + infinitive.'],
    ['Complete: Stasera noi ___ con i colleghi.', ['usciamo', 'escono', 'uscite'], 0, 'Noi takes usciamo.'],
    ['Invite your manager politely.', ['Ti va di venire?', 'Vuole venire alla riunione?', 'Vieni o no?'], 1, 'Formal Lei: vuole.'],
    ['What does Peccato! express?', ['Disappointment: what a shame', 'Agreement', 'Surprise at a gift'], 0, 'Peccato means what a pity.']
  ]
});

addedLessons.push({
  id: 137, level: 'A1', title: 'Sapere and conoscere', emoji: '🧠',
  objectives: ['Use conoscere for people and places.', 'Use sapere for facts and for skills with an infinitive.', 'Ask Sai…? and Conosci…? questions correctly.'],
  explanation: [
    'Conoscere significa avere familiarità con una persona, un luogo o un’opera: Conosco Marco. Conosci Venezia? Sapere si usa con un’informazione (So dov’è la stazione, Sai che ore sono?) e con un infinito per un’abilità: So nuotare. Non si dice “conosco nuotare”.',
    'Both verbs translate “to know”. Conoscere = be acquainted with a person, place or thing (Conosco un buon ristorante). Sapere = know a fact, often before che, dove, quando, se (So che è tardi), or know how to do something with an infinitive (Sai guidare? Can you drive?).'
  ],
  pronunciation: ['Conosco has a hard sc (sk) sound: ko-NOS-ko. Conosci and conosce have a soft sc (sh) before i and e: ko-NO-shee, ko-NO-she.', 'Conosco Marco. Conosci sua sorella? Sì, la conosco.'],
  words: [
    ['conoscere', 'verb', '—', 'to know (people, places), to meet for the first time', 'Conosci un buon dentista?', 'Do you know a good dentist?'],
    ['sapere', 'verb', '—', 'to know (facts); to know how to', 'Non so dove abita.', 'I don’t know where she lives.'],
    ['la strada', 'feminine', 'le strade', 'road, way', 'Sai la strada per il porto?', 'Do you know the way to the harbour?'],
    ['la risposta', 'feminine', 'le risposte', 'answer', 'Non so la risposta.', 'I don’t know the answer.'],
    ['guidare', 'verb', '—', 'to drive', 'Mia figlia sa guidare.', 'My daughter can drive.'],
    ['il vicino', 'masculine', 'i vicini', 'neighbour', 'Conosco bene i miei vicini.', 'I know my neighbours well.']
  ],
  construction: 'conoscere + person / place / thing (Conosco Roma). sapere + che / dove / quando / se + clause (So che…). sapere + infinitive for ability (So cucinare). Short answer: Lo so / Non lo so.',
  patterns: [['Non conosco questa città.', 'I don’t know this city.'], ['Sai se il museo è aperto?', 'Do you know if the museum is open?'], ['Sapete parlare tedesco?', 'Can you (all) speak German?']],
  verb: ['Sapere · present', 'io so, tu sai, lui/lei/Lei sa, noi sappiamo, voi sapete, loro sanno · conoscere: conosco, conosci, conosce, conosciamo, conoscete, conoscono'],
  registers: [['Formal', 'Scusi, sa dov’è l’ufficio anagrafe?', 'Excuse me, do you know where the registry office is?'], ['Informal', 'Conosci Luca? È il mio nuovo collega.', 'Do you know Luca? He’s my new colleague.']],
  dialogue: [
    ['Irene', 'Conosci un buon ristorante qui vicino?', 'Do you know a good restaurant near here?'],
    ['Nicola', 'Sì, conosco una trattoria in via Garibaldi. Sai dov’è?', 'Yes, I know a trattoria in Via Garibaldi. Do you know where it is?'],
    ['Irene', 'No, non conosco bene il quartiere.', 'No, I don’t know the area well.'],
    ['Nicola', 'È dietro la chiesa. Conosco anche il proprietario, è molto simpatico.', 'It’s behind the church. I also know the owner, he’s very nice.'],
    ['Irene', 'Sai se è aperto il lunedì?', 'Do you know if it’s open on Mondays?'],
    ['Nicola', 'Non lo so. Chiamiamo e chiediamo!', 'I don’t know. Let’s call and ask!']
  ],
  reading: ['Cerchiamo una babysitter per due bambini di 4 e 7 anni. Deve sapere nuotare e guidare. È importante conoscere un po’ di inglese. Non è necessario conoscere la città: abitiamo vicino alla scuola. Scrivete a famigliaferri@esempio.it.', 'Which two skills must the babysitter have, and what is not necessary?', 'She must be able to swim and drive. Knowing the city is not necessary.'],
  listening: ['Non conosco Napoli, ma so che la pizza lì è buonissima. E so anche fare la pizza!', 'Listen. Has the speaker been to Naples, and what can the speaker do?', 'No, the speaker doesn’t know Naples, but can make pizza.'],
  speaking: 'Say three things you can do (So…), two places you know (Conosco…), and one fact you don’t know (Non so se…).',
  writing: ['Answer a job ad: say which languages you know, two things you can do, and whether you know the city.', 'Buongiorno, mi chiamo Laura. So parlare inglese e spagnolo. So guidare e so usare il computer. Conosco bene Torino perché abito qui da dieci anni.', 'Check: sapere + infinitive for skills, conoscere + place, correct forms (so, conosco), and a formal greeting.'],
  corrections: [
    ['Conosco nuotare.', 'So nuotare.', 'Skills with an infinitive take sapere.'],
    ['So Maria da molti anni.', 'Conosco Maria da molti anni.', 'People take conoscere.']
  ],
  questions: [
    ['What does Irene ask Nicola for?', ['A good restaurant', 'A hotel', 'A pharmacy'], 0, 'Conosci un buon ristorante?'],
    ['Where is the trattoria?', ['Behind the church', 'Next to the station', 'In the square'], 0, 'È dietro la chiesa.'],
    ['What does Nicola not know?', ['The owner', 'Whether it’s open on Mondays', 'The street'], 1, 'Sai se è aperto il lunedì? – Non lo so.'],
    ['Which language should the babysitter know a little?', ['French', 'English', 'German'], 1, 'Conoscere un po’ di inglese.'],
    ['Listen. What can the speaker make?', ['Pasta', 'Pizza', 'Coffee'], 1, 'So anche fare la pizza.', 'listen'],
    ['Complete: ___ mio fratello? (tu)', ['Sai', 'Conosci', 'Conosce'], 1, 'People take conoscere: conosci.'],
    ['Complete: Non ___ dove abita Luca. (io)', ['conosco', 'so', 'sa'], 1, 'A fact introduced by dove takes sapere.'],
    ['Complete: I bambini ___ nuotare.', ['sanno', 'sapono', 'conoscono'], 0, 'Loro form of sapere: sanno.'],
    ['Choose “I don’t know” as a short answer.', ['Non lo conosco.', 'Non lo so.', 'Non so lo.'], 1, 'Non lo so is the set phrase.'],
    ['Which sentence is correct?', ['Conosci Roma?', 'Sai Roma?', 'Sapete Roma?'], 0, 'Places take conoscere.']
  ]
});

addedLessons.push({
  id: 138, level: 'A1', title: 'Classroom language: ask how to say it', emoji: '🙋',
  objectives: ['Ask how to say or write something in Italian.', 'Ask someone to repeat or speak more slowly.', 'Say that you don’t understand and ask for an example.'],
  explanation: [
    'In classe e fuori puoi chiedere: Come si dice “window” in italiano? Che cosa significa “finestra”? Come si scrive? Se non capisci: Non ho capito, può ripetere? Può parlare più lentamente, per favore? Con un compagno usi il tu: Puoi ripetere?',
    'Useful survival questions: Come si dice…? (How do you say…?), Che cosa significa…? / Cosa vuol dire…? (What does … mean?), Come si scrive? (How is it spelled?). Ask for repetition with Può ripetere? (formal) or Puoi ripetere? (informal), and for slower speech with più lentamente.'
  ],
  pronunciation: ['Significa has stress on the second i: si-NYEE-fi-ka, with gn as ny. Ripetere has stress on pe: ri-PEH-te-re.', 'Scusi, non ho capito. Può ripetere più lentamente?'],
  words: [
    ['la parola', 'feminine', 'le parole', 'word', 'Non conosco questa parola.', 'I don’t know this word.'],
    ['la frase', 'feminine', 'le frasi', 'sentence', 'Leggi la frase ad alta voce.', 'Read the sentence aloud.'],
    ['il significato', 'masculine', 'i significati', 'meaning', 'Qual è il significato di “pigro”?', 'What is the meaning of “pigro”?'],
    ['l’esempio', 'masculine', 'gli esempi', 'example', 'Può fare un esempio?', 'Can you give an example?'],
    ['capire', 'verb', '—', 'to understand', 'Non capisco questa domanda.', 'I don’t understand this question.'],
    ['il compito', 'masculine', 'i compiti', 'homework, task', 'Il compito è per lunedì.', 'The homework is for Monday.']
  ],
  construction: 'Come si dice + English word + in italiano? Che cosa significa + Italian word? Come si scrive? Può (formal) / Puoi (informal) + ripetere / parlare più lentamente / fare un esempio? Past for “I didn’t understand”: Non ho capito.',
  patterns: [['Come si dice “Thank you very much”?', 'How do you say “thank you very much”?'], ['Cosa vuol dire “magari”?', 'What does “magari” mean?'], ['Puoi scriverlo alla lavagna?', 'Can you write it on the board?']],
  verb: ['Capire · present (-isc- verb)', 'io capisco, tu capisci, lui/lei/Lei capisce, noi capiamo, voi capite, loro capiscono'],
  registers: [['Formal', 'Professoressa, può ripetere la domanda, per favore?', 'Professor, could you repeat the question, please?'], ['Informal', 'Scusa, non ho capito. Cosa vuol dire “sbrigati”?', 'Sorry, I didn’t get it. What does “sbrigati” mean?']],
  dialogue: [
    ['Insegnante', 'Per domani leggete il testo a pagina dodici.', 'For tomorrow, read the text on page twelve.'],
    ['Studente', 'Scusi, non ho capito. Può ripetere, per favore?', 'Excuse me, I didn’t understand. Could you repeat, please?'],
    ['Insegnante', 'Certo: leggete il testo a pagina dodici, per domani.', 'Of course: read the text on page twelve, for tomorrow.'],
    ['Studente', 'Grazie. E che cosa significa “riassunto”?', 'Thanks. And what does “riassunto” mean?'],
    ['Insegnante', 'È un testo breve con le idee principali. Per esempio, il riassunto di un film.', 'It’s a short text with the main ideas. For example, the summary of a film.'],
    ['Studente', 'Ah, ho capito: “summary”! Come si scrive? Con due esse?', 'Ah, I get it: “summary”! How is it spelled? With two s’s?']
  ],
  reading: ['Regole della classe: 1. Parliamo italiano anche quando è difficile. 2. Se non capisci una parola, chiedi “Che cosa significa?”. 3. Usiamo il dizionario solo alla fine dell’esercizio. 4. I compiti sono sul sito della scuola ogni venerdì.', 'When can students use the dictionary, and where is the homework?', 'Only at the end of the exercise; the homework is on the school website every Friday.'],
  listening: ['Ragazzi, aprite il libro a pagina trentacinque e fate l’esercizio tre in coppia. Avete dieci minuti.', 'Listen. Which page and which exercise, and how long do students have?', 'Page 35, exercise 3, in pairs; ten minutes.'],
  speaking: 'Practise with a partner: ask how to say three English words in Italian, ask what an Italian word means, and ask your partner to repeat more slowly.',
  writing: ['Write a message to your teacher: you missed the lesson, ask what the homework is and what a word in the textbook means.', 'Buongiorno professoressa, oggi non sono venuto a lezione perché ero malato. Qual è il compito per lunedì? E che cosa significa “riassunto”? Grazie, Daniel.', 'Check: formal address, a reason, clear questions with qual è and che cosa significa, and a polite closing.'],
  corrections: [
    ['Come si dice “finestra” in inglese? (asking what an Italian word means)', 'Che cosa significa “finestra”?', 'To ask the meaning of an Italian word use significa or vuol dire; come si dice asks for the Italian word.'],
    ['Non capiscio.', 'Non capisco.', 'The io form of capire is capisco, with -isc- and a hard sc sound.']
  ],
  questions: [
    ['What is the homework in the dialogue?', ['Read the text on page twelve', 'Write a summary', 'Learn twelve words'], 0, 'Leggete il testo a pagina dodici.'],
    ['What does the student ask about first?', ['A spelling', 'A repetition', 'The meaning of riassunto'], 1, 'Può ripetere, per favore?'],
    ['How does the teacher explain riassunto?', ['With a translation only', 'With a definition and an example', 'With a drawing'], 1, 'She defines it and gives the example of a film.'],
    ['According to the class rules, when is homework posted?', ['Every Friday', 'Every Monday', 'Every day'], 0, 'Ogni venerdì.'],
    ['Listen. How long do the students have?', ['Five minutes', 'Ten minutes', 'Thirty-five minutes'], 1, 'Avete dieci minuti.', 'listen'],
    ['Ask how to say “table” in Italian.', ['Come si dice “table” in italiano?', 'Che cosa significa “table”?', 'Come si scrive table?'], 0, 'Come si dice asks for the Italian word.'],
    ['Ask a classmate to repeat.', ['Può ripetere?', 'Puoi ripetere?', 'Ripete?'], 1, 'Informal tu: puoi.'],
    ['Complete: Loro non ___ la domanda.', ['capiscono', 'capono', 'capiscano'], 0, '-isc- verbs: capiscono.'],
    ['How do you say “I didn’t understand”?', ['Non capito.', 'Non ho capito.', 'Non sono capito.'], 1, 'Passato prossimo with avere: ho capito.'],
    ['What is il compito in a school context?', ['Homework', 'The classroom', 'The textbook'], 0, 'Il compito means homework or task.']
  ]
});

addedLessons.push({
  id: 139, level: 'A1', title: 'Quantities at the market', emoji: '🧺',
  objectives: ['Ask for food by weight and by container.', 'Understand un etto, mezzo chilo and un pacco.', 'Ask the price per kilo and finish a purchase.'],
  explanation: [
    'Al mercato chiedi le quantità con di: un chilo di mele, mezzo chilo di pomodori, due etti di prosciutto (un etto = 100 grammi). Per i contenitori: una bottiglia d’acqua, un pacco di pasta, una scatola di biscotti. Il venditore chiede Altro? e tu rispondi Basta così, grazie.',
    'Quantity + di + noun: un chilo di arance, un litro di latte. Un etto is 100 grams, a common unit for cheese and cold meats. Ask the price per kilo with Quanto costano al chilo? The stallholder asks Altro? (Anything else?) and you can answer Basta così, grazie (That’s all, thanks).'
  ],
  pronunciation: ['Chilo has a hard k sound: KEE-loh. Etto has a long tt: ET-toh. In bottiglia, gli sounds like lli in million.', 'Due etti di prosciutto e mezzo chilo di pomodori.'],
  words: [
    ['il chilo', 'masculine', 'i chili', 'kilo', 'Un chilo di patate, per favore.', 'A kilo of potatoes, please.'],
    ['l’etto', 'masculine', 'gli etti', '100 grams', 'Tre etti di formaggio.', 'Three hundred grams of cheese.'],
    ['la bottiglia', 'feminine', 'le bottiglie', 'bottle', 'Prendo due bottiglie d’acqua.', 'I’ll take two bottles of water.'],
    ['il pacco', 'masculine', 'i pacchi', 'packet, parcel', 'Un pacco di pasta costa un euro.', 'A packet of pasta costs one euro.'],
    ['la mela', 'feminine', 'le mele', 'apple', 'Queste mele sono dolci.', 'These apples are sweet.'],
    ['maturo', 'adjective', 'maturi', 'ripe', 'I pomodori sono maturi?', 'Are the tomatoes ripe?']
  ],
  construction: 'Number/quantity + di + noun: mezzo chilo di fragole, due etti di olive. Before a vowel di becomes d’: una bottiglia d’olio. Price: Quanto costa/costano al chilo? Finish: Altro? – No, basta così, grazie.',
  patterns: [['Vorrei un chilo e mezzo di arance.', 'I’d like one and a half kilos of oranges.'], ['Quanto costano le pesche al chilo?', 'How much are the peaches per kilo?'], ['Mi dà anche una scatola di uova?', 'Can you also give me a box of eggs?']],
  verb: ['Dare · present', 'io do, tu dai, lui/lei/Lei dà, noi diamo, voi date, loro danno · request: Mi dà…? (formal) / Mi dai…? (informal)'],
  registers: [['Formal', 'Buongiorno, mi dà mezzo chilo di ciliegie, per favore?', 'Good morning, could you give me half a kilo of cherries, please?'], ['Informal', 'Mi passi due bottiglie di latte dal frigo?', 'Can you pass me two bottles of milk from the fridge?']],
  dialogue: [
    ['Fruttivendolo', 'Buongiorno, signora! Cosa le do?', 'Good morning, madam! What can I get you?'],
    ['Cliente', 'Vorrei un chilo di mele e mezzo chilo di pomodori. Sono maturi?', 'I’d like a kilo of apples and half a kilo of tomatoes. Are they ripe?'],
    ['Fruttivendolo', 'Maturissimi, perfetti per l’insalata. Altro?', 'Very ripe, perfect for salad. Anything else?'],
    ['Cliente', 'Quanto costano le fragole al chilo?', 'How much are the strawberries per kilo?'],
    ['Fruttivendolo', 'Sei euro al chilo. Ne vuole mezzo chilo?', 'Six euros a kilo. Would you like half a kilo?'],
    ['Cliente', 'Sì, grazie. Basta così. Quant’è?', 'Yes, thanks. That’s all. How much is it?']
  ],
  reading: ['Lista della spesa per la cena di sabato: 1 kg di pasta (due pacchi), 3 etti di parmigiano, 1 bottiglia di olio, mezzo chilo di funghi, 2 litri di acqua frizzante, 6 uova. Pane: lo compra Marco.', 'How many packets of pasta and how much Parmesan are on the list?', 'Two packets of pasta (1 kg) and 300 grams of Parmesan. Marco is buying the bread.'],
  listening: ['Allora: due etti di prosciutto crudo, un etto e mezzo di mozzarella e un pacco di grissini. Sono nove euro e cinquanta.', 'Listen. How much mozzarella is bought, and what is the total?', '150 grams (un etto e mezzo); nine euros fifty.'],
  speaking: 'At a market stall: ask for two items by weight, ask the price per kilo of a third item, and finish with basta così.',
  writing: ['Write a shopping list for a picnic for four people with quantities.', 'Pane: 1 kg. Prosciutto: 3 etti. Formaggio: 2 etti. Pomodori: mezzo chilo. Acqua: 2 bottiglie. Frutta: 1 kg di pesche.', 'Check: realistic quantities, chilo/etto/bottiglia with di, and correct plurals (etti, bottiglie).'],
  corrections: [
    ['Un chilo mele.', 'Un chilo di mele.', 'Quantities need di before the noun.'],
    ['Mezza chilo di pomodori.', 'Mezzo chilo di pomodori.', 'Chilo is masculine, so mezzo.']
  ],
  questions: [
    ['How many apples does the customer ask for?', ['Half a kilo', 'One kilo', 'Two kilos'], 1, 'Un chilo di mele.'],
    ['What are the tomatoes perfect for?', ['Sauce', 'Salad', 'Soup'], 1, 'Perfetti per l’insalata.'],
    ['How much do the strawberries cost per kilo?', ['€4', '€6', '€8'], 1, 'Sei euro al chilo.'],
    ['Who is buying the bread for Saturday’s dinner?', ['The writer', 'Marco', 'Nobody'], 1, 'Pane: lo compra Marco.'],
    ['Listen. How much is the total?', ['€9.15', '€9.50', '€19.50'], 1, 'Nove euro e cinquanta.', 'listen'],
    ['How many grams is un etto?', ['10 grams', '100 grams', '1,000 grams'], 1, 'Un etto = 100 grammi.'],
    ['Complete: una bottiglia ___ olio.', ['di', 'd’', 'da'], 1, 'Di becomes d’ before a vowel.'],
    ['Complete: Quanto ___ le pesche al chilo?', ['costa', 'costano', 'costate'], 1, 'Plural subject: costano.'],
    ['What do you say when you don’t need anything else?', ['Basta così, grazie.', 'Altro, grazie.', 'Ancora, grazie.'], 0, 'Basta così means that’s enough.'],
    ['Ask the stallholder formally for 200 g of olives.', ['Mi dà due etti di olive?', 'Mi dai due etti olive?', 'Dammi due etto di olive?'], 0, 'Formal mi dà, plural etti, di before the noun.']
  ]
});

/* ---------- Milestone 2: existing A1 units upgraded to the full standard ---------- */
expandedLessons[1] = {
  level: 'A1', title: 'Spell your name', focus: 'The Italian alphabet, hard and soft c and g, and spelling at a counter.',
  objectives: ['Distinguish hard and soft c and g sounds.', 'Ask someone to repeat or spell a surname.', 'Confirm a name at a reception desk.'],
  explanation: ["Davanti a e e i, c e g hanno un suono dolce, come in cena e giro. Negli stessi contesti, h mantiene il suono duro, come in chi e ghiaccio. La h non si pronuncia da sola.","Before e or i, c and g are soft in words such as cena and giro. In che, chi, ghe and ghi, h keeps the consonant hard. Compare the opening sounds in cena and che, then in giro and ghiaccio."],
  pronunciation: ['The Italian alphabet has 21 letters; j, k, w, x and y appear in foreign words. Say the letter names: a, bi, ci, di, e, effe, gi, acca, i, elle, emme, enne, o, pi, qu, erre, esse, ti, u, vu, zeta. A double letter is spelled con due or doppia: doppia elle.', 'A, bi, ci, di, e, effe, gi, acca, i, elle, emme, enne.'],
  words: [
    ['la lettera', 'feminine', 'le lettere', 'letter', 'Il mio nome ha cinque lettere.', 'My name has five letters.'],
    ['il cognome', 'masculine', 'i cognomi', 'surname', 'Come si scrive il suo cognome?', 'How do you spell your surname?'],
    ['la tessera', 'feminine', 'le tessere', 'card or pass', 'Sulla tessera c’è il mio nome.', 'My name is on the card.', [
      'Sulla = su + la. Two small words join into one.',
      'su = on · la = the (before a feminine word). su + la → sulla (note the double l).',
      'Sulla tessera = on the card.',
      'The same joining happens with every “the”: su + il → sul · su + lo → sullo · su + l’ → sull’ · su + la → sulla · su + i → sui · su + gli → sugli · su + le → sulle.',
      'c’è = ci + è = there is. For more than one, use ci sono (there are).',
      'Sulla tessera c’è il mio nome = literally “On the card there is my name”, so we say in English “My name is on the card”.'
    ]],
    ['c’è', 'expression (ci + è)', 'ci sono', 'there is', 'Nella borsa c’è una tessera.', 'There is a card in the bag.', [
      'c’è = there is (one thing). ci sono = there are (more than one).',
      'Question: C’è un errore? = Is there a mistake? Negative: Non c’è = There isn’t.',
      'Tip: c’è sounds like “cheh”. The c is soft, like in cena.'
    ]],
    ['l’errore', 'masculine', 'gli errori', 'mistake', 'C’è un errore nel cognome.', 'There is a mistake in the surname.'],
    ['il suono', 'masculine', 'i suoni', 'sound', 'La c di cena ha un suono dolce.', 'The c in cena has a soft sound.'],
    ['il modulo', 'masculine', 'i moduli', 'form (to fill in)', 'Scriva il nome sul modulo.', 'Write your name on the form.']
  ],
  construction: "Use Come + si scrive + singular noun to ask how something is written. With a plural noun use si scrivono. Wait for the answer, then repeat the spelling to verify it. Use con due + letter to clarify doubled consonants.",
  patterns: [['Come si scrive “Ghezzi”? Gi, acca, e, doppia zeta, i.', 'How do you spell Ghezzi? G, H, E, double Z, I.'], ['Si scrive con la ci o con la gi?', 'Is it spelled with a C or a G?'], ['Può ripetere più lentamente?', 'Could you repeat more slowly?']],
  verb: ["Scrivere · presente","scrivo, scrivi, scrive, scriviamo, scrivete, scrivono"],
  registers: [["Formal","Può ripetere il suo cognome, per favore?","Could you repeat your surname, please?"],["Informal","Puoi ripetere il tuo cognome?","Can you repeat your surname?"]],
  dialogue: [
    ['Addetta', 'Buongiorno. Come si chiama?', 'Good morning. What is your name?'],
    ['Cliente', 'Elena Ricci.', 'Elena Ricci.'],
    ['Addetta', 'Come si scrive il suo cognome?', 'How do you spell your surname?'],
    ['Cliente', 'Ricci. Erre, i, ci, ci, i. Con due ci.', 'Ricci. R, I, C, C, I. With two Cs.'],
    ['Addetta', 'Grazie. Controlli il nome sulla tessera, per favore.', 'Thank you. Please check the name on the card.'],
    ['Cliente', 'Sì, adesso è giusto. Grazie mille.', 'Yes, it is correct now. Thanks a lot.']
  ],
  reading: ['Sulla tessera della biblioteca c’è scritto “Rici”. Elena mostra un documento all’addetta. Il cognome sul documento è “Ricci”, con due c. L’addetta corregge la tessera e chiede scusa. Elena prende in prestito due libri.', 'Which document shows the correct spelling?', 'The document Elena shows the attendant gives the correct spelling, Ricci. The library card has a missing C.'],
  listening: ["Mi chiamo Gina, con la gi. Il mio cognome è Galli, con due elle.","Listen for Gina’s surname and the letter she repeats.","Galli, with two Ls."],
  speaking: "Spell your surname aloud. Then play “Come si scrive il suo cognome?” from the dialogue and reply as if you were at reception.",
  writing: ["Write a two-line request asking a receptionist to correct one letter in your surname. State which letter belongs there.", "Scusi, c’è un errore nel cognome. Si scrive Galli, con due elle.", 'Check: a polite opening (Scusi), the problem (c’è un errore), the correct spelling, and con due or doppia for double letters.'],
  corrections: [
    ["Si scrive i cognomi.","Si scrivono i cognomi.","With a plural noun, use the plural form scrivono in this construction."],
    ['Il mio nome è Chiara: ci, i, a, erre, a.', 'Il mio nome è Chiara: ci, acca, i, a, erre, a.', 'Chiara has an h after the c; without it, the c would be soft (ciara).']
  ],
  questions: [["Which word starts with the same consonant sound as cena?",["casa","chiave","cinema"],2,"Cena and cinema both use soft c."],["Which word starts with the same hard consonant as gatto?",["giro","ghiaccio","gelato"],1,"The h in ghiaccio keeps g hard before i."],["Choose the singular question “How is the surname written?”",["Come si scrive il cognome?","Come si scrivono il cognome?","Quando scrivi il nome?"],0,"Use si scrive with the singular il cognome."],["At a public counter, how can you politely ask someone to repeat their surname?",["Ripeti il tuo cognome!","Come ti chiami?","Può ripetere il suo cognome, per favore?"],2,"Può and suo are compatible with formal Lei in this context."],["What is the plural of la tessera?",["i tesseri","le tessere","gli tessere"],1,"Tessera is feminine. The plural is le tessere."],["In the dialogue, how many Cs does Ricci contain?",["Two","One","Three"],0,"The visitor says con due ci and spells both letters."],["In the reading, why does Elena show her document?",["To ask for a new library","To pay for a card","To confirm the spelling of her surname"],2,"The document shows Ricci with both Cs."],["Listen to Gina. Which surname does she give?",["Gali","Galli","Cali"],1,"Gina says Galli and specifies con due elle.","listen"],["Complete “Noi ___ il nome sul modulo.”",["scrivo","scrivete","scriviamo"],2,"Noi takes scriviamo."],["Which instruction means “Please check the name on the card”?",["Controlli il nome sulla tessera, per favore.","Scrivo il numero sul foglio.","Come si scrivono i nomi?"],0,"Controlli is a formal instruction to check the name on the card."]]
};

expandedLessons[2] = {
  level: 'A1', title: 'Tell the time and confirm an appointment', focus: 'Numbers to 60, telling the time and confirming appointments.',
  objectives: ["Ask for and tell the time.","Distinguish a clock time from an appointment time.","Confirm a changed appointment clearly."],
  explanation: ["Per dire l’ora, usa È l’una oppure Sono le più un numero. Per un appuntamento usa all’una o alle più un numero. Puoi usare e un quarto per quindici minuti ed e mezza per trenta minuti.","Use È l’una for one o’clock and Sono le for the other numbered hours. Use all’una or alle when saying at what time an event takes place. For thirty minutes past the hour, say e mezza or e trenta. Written schedules often use the 24-hour clock."],
  pronunciation: ['Numbers have stress on predictable syllables: VEN-ti, TREN-ta, QUA-ran-ta. Words ending in -tré carry a written accent: ventitré. Mezza has a voiced z (dz): MED-dza.', 'Sono le sette e mezza. È l’una e un quarto.'],
  words: [
    ['l’ora', 'feminine', 'le ore', 'hour', 'Il corso dura due ore.', 'The course lasts two hours.'],
    ['il minuto', 'masculine', 'i minuti', 'minute', 'Aspettiamo cinque minuti.', 'We wait five minutes.'],
    ['l’appuntamento', 'masculine', 'gli appuntamenti', 'appointment', 'Il mio appuntamento è alle tre.', 'My appointment is at three.'],
    ['il quarto', 'masculine', 'i quarti', 'quarter', 'Sono le due e un quarto.', 'It is a quarter past two.'],
    ['la mezzanotte', 'feminine', 'le mezzanotti', 'midnight', 'Il negozio chiude a mezzanotte.', 'The shop closes at midnight.'],
    ['in anticipo', 'expression', '—', 'early, in advance', 'Arrivo dieci minuti in anticipo.', 'I arrive ten minutes early.']
  ],
  construction: "Use the pattern Sono le + hour + e + minutes for the current time. To ask for an appointment time, use A che ora + verb. To confirm a change, repeat both the day and the new time.",
  patterns: [['Che ore sono? Sono le quattro meno dieci.', 'What time is it? It is ten to four.'], ['A che ora comincia il film? Alle nove.', 'What time does the film start? At nine.'], ['È mezzogiorno.', 'It is midday.']],
  verb: ["Essere · presente","sono, sei, è, siamo, siete, sono"],
  registers: [["Formal","Scusi, mi conferma l’orario?","Excuse me, can you confirm the time for me?"],["Informal","Mi confermi l’orario?","Can you confirm the time for me?"]],
  dialogue: [
    ['Segreteria', 'Buongiorno, studio dentistico Neri.', 'Good morning, Neri dental practice.'],
    ['Paolo', 'Buongiorno, sono Paolo Fumagalli. Ho un appuntamento martedì alle due.', 'Good morning, this is Paolo Fumagalli. I have an appointment on Tuesday at two.'],
    ['Segreteria', 'Possiamo spostare l’appuntamento alle tre e un quarto?', 'Can we move the appointment to quarter past three?'],
    ['Paolo', 'Martedì alle tre e un quarto, giusto?', 'Tuesday at quarter past three, right?'],
    ['Segreteria', 'Sì, martedì alle quindici e quindici.', 'Yes, Tuesday at 15:15.'],
    ['Paolo', 'Va bene, grazie. A martedì.', 'That works. Thank you. See you Tuesday.']
  ],
  reading: ['Messaggio della biblioteca. Il laboratorio di sabato inizia alle 10:30 in sala due e finisce a mezzogiorno. La biblioteca apre alle dieci. Per il laboratorio arriva cinque minuti prima. Il caffè è nella pausa delle undici e un quarto.', 'When does the library open, and when should participants arrive?', 'It opens at 10:00. Participants should arrive at 10:25.'],
  listening: ["Il corso del mattino comincia alle nove e mezza. La pausa è alle undici.","Listen for the start time and the break time.","The course starts at 9:30 and the break is at 11:00."],
  speaking: "Say the current time in Italian. Then imagine an appointment moves from 14:00 to 15:30 and repeat the new day and time aloud.",
  writing: ["Write a short message confirming a meeting on Thursday at 13:15. Include a greeting and farewell.", "Ciao, ti confermo il nostro incontro di giovedì all’una e un quarto. A giovedì!", 'Check: the day, alle or all’una for the time, the 12- or 24-hour form used consistently, and a greeting and farewell.'],
  corrections: [
    ["Sono le una. Il corso comincia alle una.","È l’una. Il corso comincia all’una.","One o’clock is singular, and a + l’una becomes all’una."],
    ['Sono le tre e mezzo e un quarto.', 'Sono le tre e tre quarti. / Sono le quattro meno un quarto.', 'For 3:45, say e tre quarti or count back from the next hour with meno un quarto.']
  ],
  questions: [["What is the natural answer to Che ore sono? at 1:00?",["Sono le uno.","È l’una.","È alle una."],1,"One o’clock uses the singular È l’una."],["Choose “The appointment is at one.”",["L’appuntamento è all’una.","L’appuntamento sono l’una.","L’appuntamento è alle una."],0,"Use all’una for at one o’clock."],["Which phrase expresses 2:15?",["Le due meno un quarto","Le due e mezza","Le due e un quarto"],2,"E un quarto adds fifteen minutes."],["What time does Paolo confirm in the dialogue?",["15:15","13:15","15:30"],0,"Le tre e un quarto and le quindici e quindici both refer to 15:15 in this dialogue."],["At what time should workshop participants arrive?",["10:35","10:25","10:00"],1,"Five minutes before 10:30 is 10:25."],["Listen to the morning announcement. When does the break start?",["09:30","10:30","11:00"],2,"The announcement says La pausa è alle undici.","listen"],["Which question asks for the time at which class starts?",["A che ora comincia il corso?","Quante ore dura il corso?","Che giorno è oggi?"],0,"A che ora asks when an event occurs."],["Which request uses the informal second person?",["Scusi, mi conferma l’orario?","Mi confermi l’orario?","Ci conferma l’orario, signora?"],1,"Confermi is the present form for tu in a direct question."],["What is the plural of l’appuntamento?",["le appuntamente","i appuntamenti","gli appuntamenti"],2,"Use gli before a masculine plural noun beginning with a vowel."],["Complete “___ le sette e mezza.”",["Sono","È","Siamo"],0,"Use Sono le to tell time for other numbered hours."]]
};

expandedLessons[3] = {
  level: 'A1', title: 'Family and possessives', focus: 'Talk about your family with mio, tuo, suo and the article rule.',
  objectives: ['Name close family members.', 'Use possessives with and without the article.', 'Ask about someone’s family with tu and Lei.'],
  explanation: [
    'Il possessivo concorda con la cosa posseduta, non con il possessore: mio fratello, mia sorella, i miei genitori, le mie cugine. Con i nomi di famiglia al singolare non si usa l’articolo (mia madre), ma si usa al plurale (le mie sorelle), con loro (la loro figlia) e con nomi modificati (la mia sorellina).',
    'Possessives agree with the noun owned, not the owner: suo marito can be her husband or his husband. Drop the article with singular, unmodified family nouns (mio padre, tua zia), but keep it in the plural (i miei fratelli), with loro (il loro figlio) and with diminutives or adjectives (la mia sorella maggiore).'
  ],
  pronunciation: ['Figlio and figlia use gli, like lli in million: FEE-lyo. Fratello has a long ll: fra-TEL-lo. Miei is one syllable glide: myay.', 'Mio fratello, mia figlia e i miei genitori.'],
  words: [
    ['il fratello', 'masculine', 'i fratelli', 'brother', 'Mio fratello abita a Genova.', 'My brother lives in Genoa.'],
    ['la sorella', 'feminine', 'le sorelle', 'sister', 'Le mie sorelle sono gemelle.', 'My sisters are twins.'],
    ['il genitore', 'masculine', 'i genitori', 'parent', 'I miei genitori sono in pensione.', 'My parents are retired.'],
    ['il marito', 'masculine', 'i mariti', 'husband', 'Suo marito fa il cuoco.', 'Her husband is a cook.'],
    ['la moglie', 'feminine', 'le mogli', 'wife', 'Mia moglie lavora in ospedale.', 'My wife works in a hospital.'],
    ['il nipote', 'masculine', 'i nipoti', 'grandson; nephew', 'Mio nipote ha due anni.', 'My nephew is two years old.']
  ],
  construction: 'Singular family noun: possessive without article (mio zio). Plural, loro, or modified noun: article + possessive (i tuoi cugini, la loro madre, il mio fratellino). Question: Hai fratelli? / Ha figli? Answer: Sì, ho una sorella. / No, sono figlio unico.',
  patterns: [['Hai fratelli o sorelle?', 'Do you have brothers or sisters?'], ['Sua figlia studia medicina.', 'His/her daughter studies medicine.'], ['La loro casa è grande.', 'Their house is big.']],
  verb: ['Avere · present', 'ho, hai, ha, abbiamo, avete, hanno · Ho due fratelli. Avete figli?'],
  registers: [['Formal', 'Signora, ha figli?', 'Madam, do you have children?'], ['Informal', 'Come si chiama tua sorella?', 'What’s your sister called?']],
  dialogue: [
    ['Marta', 'Chi è in questa foto?', 'Who is in this photo?'],
    ['Davide', 'È la mia famiglia. Questi sono i miei genitori.', 'It’s my family. These are my parents.'],
    ['Marta', 'E il ragazzo alto?', 'And the tall boy?'],
    ['Davide', 'È mio fratello Luca. Ha diciotto anni.', 'That’s my brother Luca. He’s eighteen.'],
    ['Marta', 'E la bambina con il cane?', 'And the little girl with the dog?'],
    ['Davide', 'È mia nipote Sara, la figlia di mia sorella.', 'That’s my niece Sara, my sister’s daughter.']
  ],
  reading: ['Mi chiamo Giorgio e ho settant’anni. Mia moglie, Carla, è insegnante in pensione. Abbiamo due figli: nostro figlio Andrea vive a Londra, nostra figlia Paola abita vicino a noi. Paola e suo marito hanno tre bambini. La domenica i nostri nipoti pranzano sempre da noi.', 'Where does Andrea live, and who has lunch with Giorgio on Sundays?', 'Andrea lives in London. The grandchildren have lunch with Giorgio and Carla every Sunday.'],
  listening: ['La mia famiglia è piccola: mio padre, mia madre e io. Sono figlia unica, ma ho tanti cugini.', 'Listen. Does the speaker have brothers or sisters?', 'No. She is an only child (figlia unica), but she has many cousins.'],
  speaking: 'Show (or imagine) a family photo and describe four people: who they are, their age and one detail.',
  writing: ['Write five sentences about your family. Use at least one plural possessive and one singular family noun without the article.', 'La mia famiglia abita a Bari. Mio padre si chiama Nicola e mia madre si chiama Anna. I miei nonni hanno ottant’anni. Ho una sorella: si chiama Lucia. Le mie cugine abitano a Roma.', 'Check: no article with singular family nouns (mio padre), the article in the plural (i miei nonni), and agreement with the noun owned.'],
  corrections: [
    ['La mia madre è medico.', 'Mia madre è medico.', 'Singular family nouns drop the article.'],
    ['Miei fratelli sono alti.', 'I miei fratelli sono alti.', 'Plural family nouns keep the article.']
  ],
  questions: [
    ['Who is the tall boy in the photo?', ['Davide’s brother', 'Davide’s cousin', 'Davide’s father'], 0, 'È mio fratello Luca.'],
    ['Who is Sara?', ['Davide’s sister', 'Davide’s niece', 'Davide’s daughter'], 1, 'Mia nipote Sara, la figlia di mia sorella.'],
    ['How many grandchildren does Giorgio have through Paola?', ['Two', 'Three', 'Four'], 1, 'Paola e suo marito hanno tre bambini.'],
    ['What was Carla’s job?', ['Doctor', 'Teacher', 'Nurse'], 1, 'Insegnante in pensione.'],
    ['Listen. What does figlia unica mean?', ['Only child', 'Youngest daughter', 'Twin'], 0, 'Figlia unica: she has no brothers or sisters.', 'listen'],
    ['Complete: ___ padre lavora in banca.', ['Il mio', 'Mio', 'Mia'], 1, 'Singular family noun without article: mio padre.'],
    ['Complete: ___ sorelle abitano a Roma.', ['Mie', 'Le mie', 'I miei'], 1, 'Feminine plural with article: le mie.'],
    ['Complete: ___ figlio studia a Pisa. (their)', ['Loro', 'Il loro', 'Suo'], 1, 'Loro always takes the article: il loro figlio.'],
    ['Suo marito can mean…', ['only his husband', 'his or her husband', 'only your husband'], 1, 'Suo agrees with marito, not with the owner.'],
    ['Ask a new colleague formally if they have children.', ['Hai figli?', 'Ha figli?', 'Avete figlio?'], 1, 'Formal Lei: ha.']
  ]
};

expandedLessons[4] = {
  level: 'A1', title: 'Food', focus: 'Meals of the day, what you eat and drink, and simple preferences.',
  objectives: ['Name common foods and the three main meals.', 'Say what you eat and drink with mangiare and bere.', 'Say what you like with mi piace and mi piacciono.'],
  explanation: [
    'I pasti principali sono la colazione, il pranzo e la cena. Per dire cosa mangi usi mangiare (mangio la pasta) e per le bevande bere, che è irregolare (bevo un tè). Per i gusti usi mi piace con un nome singolare o un verbo (mi piace il pesce, mi piace cucinare) e mi piacciono con un nome plurale (mi piacciono le verdure).',
    'The main meals are la colazione (breakfast), il pranzo (lunch) and la cena (dinner). Use mangiare for food and the irregular bere (bevo, bevi, beve…) for drinks. For likes, use mi piace + singular noun or infinitive and mi piacciono + plural noun. The thing you like is the grammatical subject.'
  ],
  pronunciation: ['Piace has a soft c: PYAH-che. Piacciono has a long cc and stress on the first syllable: PYAT-cho-no. Formaggio has a long gg: for-MAD-jo.', 'Mi piace il formaggio, ma non mi piacciono i funghi.'],
  words: [
    ['la colazione', 'feminine', 'le colazioni', 'breakfast', 'A colazione bevo un caffè.', 'At breakfast I drink a coffee.'],
    ['il pranzo', 'masculine', 'i pranzi', 'lunch', 'Il pranzo è all’una.', 'Lunch is at one.'],
    ['la cena', 'feminine', 'le cene', 'dinner', 'La cena è pronta!', 'Dinner is ready!'],
    ['la verdura', 'feminine', 'le verdure', 'vegetables', 'Mangio molta verdura.', 'I eat a lot of vegetables.'],
    ['il formaggio', 'masculine', 'i formaggi', 'cheese', 'Questo formaggio è molto buono.', 'This cheese is very good.'],
    ['il pesce', 'masculine', 'i pesci', 'fish', 'Il venerdì mangiamo pesce.', 'On Fridays we eat fish.']
  ],
  construction: 'A + meal + verb: A pranzo mangio un panino. Likes: mi piace + singular / infinitive, mi piacciono + plural. Dislikes: non mi piace / non mi piacciono. Ask: Ti piace…? (tu) / Le piace…? (Lei).',
  patterns: [['A cena mangiamo la minestra.', 'For dinner we eat soup.'], ['Ti piacciono i dolci?', 'Do you like sweets?'], ['Non bevo latte.', 'I don’t drink milk.']],
  verb: ['Bere · present', 'io bevo, tu bevi, lui/lei/Lei beve, noi beviamo, voi bevete, loro bevono'],
  registers: [['Formal', 'Le piace la cucina italiana, signora?', 'Do you like Italian cooking, madam?'], ['Informal', 'Cosa mangi a colazione?', 'What do you eat for breakfast?']],
  dialogue: [
    ['Nonna', 'Cosa mangi a colazione, Leo?', 'What do you eat for breakfast, Leo?'],
    ['Leo', 'Pane e marmellata, e bevo un succo di frutta.', 'Bread and jam, and I drink a fruit juice.'],
    ['Nonna', 'Solo questo? E a pranzo?', 'Is that all? And at lunch?'],
    ['Leo', 'A scuola mangio un primo e un po’ di verdura.', 'At school I eat a first course and some vegetables.'],
    ['Nonna', 'Ti piacciono le verdure?', 'Do you like vegetables?'],
    ['Leo', 'Mi piacciono le carote, ma non mi piacciono gli spinaci!', 'I like carrots, but I don’t like spinach!']
  ],
  reading: ['In Italia la colazione è spesso dolce: un caffè o un cappuccino e un cornetto o dei biscotti. Il pranzo è all’una o alle due e molte persone mangiano un primo, come la pasta. La cena è tardi, alle otto o alle nove di sera. La domenica la famiglia pranza insieme.', 'What is a typical Italian breakfast, and when is dinner?', 'Something sweet: coffee or cappuccino with a croissant or biscuits. Dinner is late, at eight or nine p.m.'],
  listening: ['Io sono vegetariano: non mangio carne e non mangio pesce. Mi piacciono molto i legumi e il formaggio.', 'Listen. What doesn’t the speaker eat, and what does he like?', 'He doesn’t eat meat or fish; he likes legumes and cheese.'],
  speaking: 'Say what you eat at each meal on a normal day, and name two foods you like and one you don’t.',
  writing: ['Write a short message to an Italian host family about your eating habits: meals, likes and one thing you don’t eat.', 'Buongiorno! A colazione bevo un tè e mangio yogurt. Mi piace molto la pasta e mi piacciono le verdure. Non mangio carne di maiale. Grazie!', 'Check: a + meal, mi piace vs mi piacciono, bere forms, and a polite tone for a host family.'],
  corrections: [
    ['Mi piace le verdure.', 'Mi piacciono le verdure.', 'A plural subject (le verdure) needs piacciono.'],
    ['Io piaccio la pizza.', 'Mi piace la pizza.', 'The thing liked is the subject; the person is mi (to me).']
  ],
  questions: [
    ['What does Leo drink at breakfast?', ['Milk', 'Fruit juice', 'Tea'], 1, 'Bevo un succo di frutta.'],
    ['Where does Leo have lunch?', ['At home', 'At school', 'At his grandmother’s'], 1, 'A scuola mangio un primo.'],
    ['What vegetable doesn’t Leo like?', ['Carrots', 'Spinach', 'Potatoes'], 1, 'Non mi piacciono gli spinaci.'],
    ['According to the text, when is dinner in Italy?', ['At six', 'At eight or nine', 'At midnight'], 1, 'Alle otto o alle nove di sera.'],
    ['Listen. What kind of diet does the speaker follow?', ['Vegan', 'Vegetarian', 'Gluten-free'], 1, 'Sono vegetariano.', 'listen'],
    ['Complete: Mi ___ il caffè.', ['piace', 'piacciono', 'piaccio'], 0, 'Singular subject: piace.'],
    ['Complete: Ti ___ i biscotti?', ['piace', 'piacciono', 'piaci'], 1, 'Plural subject: piacciono.'],
    ['Complete: Noi ___ acqua frizzante.', ['beviamo', 'bevemo', 'bevono'], 0, 'Bere: noi beviamo.'],
    ['Which meal is il pranzo?', ['Breakfast', 'Lunch', 'Dinner'], 1, 'Il pranzo is lunch.'],
    ['Ask your manager if she likes fish.', ['Ti piace il pesce?', 'Le piace il pesce?', 'Lei piace il pesce?'], 1, 'Formal: Le piace.']
  ]
};

expandedLessons[5] = {
  level: 'A1', title: 'Colors', focus: 'Colour adjectives, their agreement and the invariable colours.',
  objectives: ['Name the main colours.', 'Make colour adjectives agree with the noun.', 'Recognise colours that never change (blu, rosa, viola, beige).'],
  explanation: [
    'I colori sono aggettivi e vanno dopo il nome. Quelli in -o hanno quattro forme (rosso, rossa, rossi, rosse); quelli in -e ne hanno due (verde, verdi; arancione, arancioni). Alcuni colori sono invariabili: blu, rosa, viola, beige e i colori con chiaro o scuro (una maglia verde scuro).',
    'Colours follow the noun. Adjectives in -o have four forms, those in -e two. Blu, rosa, viola, beige and compound colours like verde chiaro never change: le scarpe blu, i fiori rosa. Ask Di che colore è…? for one thing and Di che colore sono…? for several.'
  ],
  pronunciation: ['Giallo has a soft gi and a long ll: JAL-lo. Arancione has a soft ci and stress on cio: a-ran-CHO-ne. Grigio sounds GREE-jo.', 'Una borsa gialla, due maglie arancioni, un cappotto grigio.'],
  words: [
    ['rosso', 'adjective', 'rossi', 'red', 'Ho una macchina rossa.', 'I have a red car.'],
    ['giallo', 'adjective', 'gialli', 'yellow', 'I taxi di New York sono gialli.', 'New York taxis are yellow.'],
    ['verde', 'adjective', 'verdi', 'green', 'Lei ha gli occhi verdi.', 'She has green eyes.'],
    ['blu', 'adjective (invariable)', 'blu', 'blue', 'Le mie scarpe sono blu.', 'My shoes are blue.'],
    ['la maglia', 'feminine', 'le maglie', 'jumper, top', 'Questa maglia è grigia.', 'This jumper is grey.'],
    ['il colore', 'masculine', 'i colori', 'colour', 'Qual è il tuo colore preferito?', 'What is your favourite colour?']
  ],
  construction: 'Noun + colour, agreeing: una gonna nera, due gonne nere. Invariable: blu, rosa, viola, beige, and colour + chiaro/scuro. Question: Di che colore è/sono + noun?',
  patterns: [['Di che colore è la tua bici? È bianca.', 'What colour is your bike? It’s white.'], ['Vorrei la stessa maglia in blu.', 'I’d like the same jumper in blue.'], ['I pomodori sono rossi e le banane sono gialle.', 'Tomatoes are red and bananas are yellow.']],
  verb: ['Preferire · present (-isc-)', 'preferisco, preferisci, preferisce, preferiamo, preferite, preferiscono'],
  registers: [['Formal', 'Questa giacca ce l’avete anche in nero?', 'Do you have this jacket in black as well?'], ['Informal', 'Che colore preferisci, il rosso o il verde?', 'Which colour do you prefer, red or green?']],
  dialogue: [
    ['Commessa', 'Buongiorno, posso aiutarla?', 'Good morning, can I help you?'],
    ['Cliente', 'Sì, cerco una maglia per mia figlia. Le piace il viola.', 'Yes, I’m looking for a jumper for my daughter. She likes purple.'],
    ['Commessa', 'Abbiamo questa maglia viola e questa rosa.', 'We have this purple jumper and this pink one.'],
    ['Cliente', 'Quella viola è bella. Ce l’avete anche in verde scuro?', 'The purple one is nice. Do you have it in dark green too?'],
    ['Commessa', 'Sì, ecco. Preferisce la viola o la verde?', 'Yes, here it is. Do you prefer the purple or the green one?'],
    ['Cliente', 'Prendo la viola: è il suo colore preferito.', 'I’ll take the purple one: it’s her favourite colour.']
  ],
  reading: ['La bandiera italiana ha tre colori: verde, bianco e rosso. Per questo si chiama “il Tricolore”. Le magliette della nazionale di calcio, però, sono azzurre, e i tifosi chiamano la squadra “gli Azzurri”. A Milano i taxi sono bianchi, a Roma anche.', 'What are the colours of the Italian flag, and what colour are the national football shirts?', 'Green, white and red; the football shirts are azzurre (light blue).'],
  listening: ['Il mio gatto è nero con le zampe bianche. Il cane del vicino è marrone e ha un collare rosso.', 'Listen. Describe the speaker’s cat.', 'Black with white paws.'],
  speaking: 'Describe what you are wearing today, with colours, and say your favourite colour.',
  writing: ['Write four sentences describing a room or an outfit, with at least one invariable colour.', 'La mia camera è piccola. Le pareti sono bianche e il letto è blu. Ci sono due cuscini rosa e una lampada gialla. Il tappeto è verde scuro.', 'Check: colours after the noun, agreement for -o and -e adjectives, and invariable blu/rosa/viola.'],
  corrections: [
    ['Ho due maglie blue.', 'Ho due maglie blu.', 'Blu is invariable.'],
    ['Una rossa macchina.', 'Una macchina rossa.', 'Colour adjectives follow the noun.']
  ],
  questions: [
    ['What colour does the daughter like?', ['Pink', 'Purple', 'Green'], 1, 'Le piace il viola.'],
    ['Which jumper does the customer buy?', ['The pink one', 'The purple one', 'The dark green one'], 1, 'Prendo la viola.'],
    ['What is the Italian flag called?', ['Il Tricolore', 'Gli Azzurri', 'La Bandiera Rossa'], 0, 'Si chiama il Tricolore.'],
    ['What colour are the national football shirts?', ['Green', 'Red', 'Light blue'], 2, 'Le magliette sono azzurre.'],
    ['Listen. What colour is the neighbour’s dog’s collar?', ['Red', 'Brown', 'Black'], 0, 'Ha un collare rosso.', 'listen'],
    ['Complete: due scarpe ___ (black)', ['nero', 'nere', 'neri'], 1, 'Feminine plural: nere.'],
    ['Complete: tre fiori ___ (pink)', ['rosi', 'rose', 'rosa'], 2, 'Rosa is invariable.'],
    ['Complete: gli occhi ___ (green)', ['verdi', 'verde', 'verdes'], 0, 'Adjectives in -e: plural -i.'],
    ['Ask what colour the car is.', ['Di che colore è la macchina?', 'Che colore ha la macchina?', 'Quale colore è macchina?'], 0, 'Di che colore è…?'],
    ['Complete: Io ___ il blu. (prefer)', ['preferisco', 'prefero', 'preferiscono'], 0, '-isc- verb: preferisco.']
  ]
};

expandedLessons[6] = {
  level: 'A1', title: 'Days and months', focus: 'Days, months, seasons and dates for plans.',
  objectives: ['Say the days of the week and the months.', 'Give dates and say when something happens.', 'Distinguish lunedì (this Monday) from il lunedì (every Monday).'],
  explanation: [
    'Giorni e mesi si scrivono con la lettera minuscola. I giorni sono maschili, tranne la domenica. Senza articolo il giorno indica un giorno preciso (lunedì vado dal medico); con l’articolo indica un’abitudine (il lunedì vado in palestra). Per i mesi si usa a o in: a maggio, in maggio. Le stagioni: la primavera, l’estate, l’autunno, l’inverno.',
    'Days and months are lowercase. All days are masculine except domenica. Without an article a day means a specific day; with il/la it means every week. Use a or in with months (a marzo, in marzo) and in with seasons (in estate). Ask the date with Che giorno è oggi? or Quanti ne abbiamo oggi?'
  ],
  pronunciation: ['Lunedì, martedì, mercoledì, giovedì and venerdì are stressed on the final ì, written with an accent. Domenica is stressed on me: do-MEH-ni-ka.', 'Lunedì, martedì, mercoledì, giovedì, venerdì, sabato, domenica.'],
  words: [
    ['il giorno', 'masculine', 'i giorni', 'day', 'Lavoro cinque giorni alla settimana.', 'I work five days a week.'],
    ['la settimana', 'feminine', 'le settimane', 'week', 'La prossima settimana sono in ferie.', 'Next week I’m on holiday.'],
    ['il mese', 'masculine', 'i mesi', 'month', 'Agosto è il mese delle vacanze.', 'August is the holiday month.'],
    ['la stagione', 'feminine', 'le stagioni', 'season', 'La mia stagione preferita è l’autunno.', 'My favourite season is autumn.'],
    ['il fine settimana', 'masculine', 'i fine settimana', 'weekend', 'Il fine settimana dormo tanto.', 'At the weekend I sleep a lot.'],
    ['oggi', 'adverb', '—', 'today', 'Oggi è venerdì.', 'Today is Friday.']
  ],
  construction: 'Specific day: lunedì + verb. Habit: il lunedì + verb. Month: a/in + month. Season: in + season. Date: Oggi è + il + number + month. Ask: Che giorno è oggi?',
  patterns: [['Sabato vado al mare.', 'On Saturday (this one) I’m going to the seaside.'], ['Il sabato vado al mare.', 'On Saturdays I go to the seaside.'], ['In inverno fa freddo.', 'In winter it is cold.']],
  verb: ['Andare · present', 'vado, vai, va, andiamo, andate, vanno'],
  registers: [['Formal', 'Le va bene giovedì 12 alle dieci?', 'Is Thursday the 12th at ten all right for you?'], ['Informal', 'Che fai domenica?', 'What are you doing on Sunday?']],
  dialogue: [
    ['Laura', 'Che giorno è oggi?', 'What day is it today?'],
    ['Pietro', 'È mercoledì, il 3 aprile.', 'It’s Wednesday, 3 April.'],
    ['Laura', 'Allora venerdì è il compleanno di Anna!', 'So Friday is Anna’s birthday!'],
    ['Pietro', 'È vero! Il venerdì però lavoro fino alle sette.', 'That’s true! But on Fridays I work until seven.'],
    ['Laura', 'Facciamo la festa sabato, allora?', 'Shall we have the party on Saturday, then?'],
    ['Pietro', 'Perfetto, sabato 6 aprile.', 'Perfect, Saturday 6 April.']
  ],
  reading: ['Calendario del corso di cucina: le lezioni sono il martedì e il giovedì sera, da ottobre a dicembre. A dicembre non c’è lezione il 24 e il 26. A gennaio il corso ricomincia giovedì 9. In primavera c’è un corso speciale sui dolci.', 'On which days are the lessons, and when does the course restart in January?', 'On Tuesday and Thursday evenings; it restarts on Thursday 9 January.'],
  listening: ['Il museo è chiuso il lunedì. Questo mese, però, lunedì 15 è aperto per una mostra speciale.', 'Listen. Is the museum normally open on Mondays? What is different this month?', 'No, it is closed on Mondays; but on Monday the 15th it is open for a special exhibition.'],
  speaking: 'Say today’s date, your favourite day of the week and why, and one thing you do every week on a specific day.',
  writing: ['Write your weekly timetable in four sentences, using il + day for habits and one specific plan for next week.', 'Il lunedì e il mercoledì vado in palestra. Il martedì studio italiano. Il sabato faccio la spesa. Giovedì prossimo vado dal dentista.', 'Check: lowercase days, il + day for habits, no article for one specific day, and correct verb forms.'],
  corrections: [
    ['Oggi è Lunedì 5 Marzo.', 'Oggi è lunedì 5 marzo.', 'Days and months are lowercase.'],
    ['Il domenica dormo.', 'La domenica dormo.', 'Domenica is feminine: la domenica.']
  ],
  questions: [
    ['What is the date in the dialogue?', ['Wednesday 3 April', 'Friday 5 April', 'Saturday 6 April'], 0, 'È mercoledì, il 3 aprile.'],
    ['Why can’t Pietro celebrate on Friday?', ['He works until seven', 'He is away', 'He has a lesson'], 0, 'Il venerdì lavoro fino alle sette.'],
    ['On which days is the cooking course?', ['Monday and Wednesday', 'Tuesday and Thursday', 'Saturday and Sunday'], 1, 'Il martedì e il giovedì sera.'],
    ['When is the special dessert course?', ['In autumn', 'In winter', 'In spring'], 2, 'In primavera c’è un corso speciale sui dolci.'],
    ['Listen. When is the museum normally closed?', ['On Mondays', 'On Sundays', 'On the 15th'], 0, 'Il museo è chiuso il lunedì.', 'listen'],
    ['What does Il sabato gioco a calcio mean?', ['I play football this Saturday', 'I play football on Saturdays', 'I played football on Saturday'], 1, 'Article + day = every week.'],
    ['Which day is feminine?', ['sabato', 'domenica', 'venerdì'], 1, 'La domenica.'],
    ['Complete: ___ estate andiamo al mare.', ['A', 'In', 'Di'], 1, 'Seasons take in.'],
    ['Which month comes after luglio?', ['giugno', 'agosto', 'settembre'], 1, 'Luglio (July) → agosto (August).'],
    ['Complete: Domani noi ___ a Firenze.', ['andiamo', 'vanno', 'andate'], 0, 'Andare: noi andiamo.']
  ]
};

expandedLessons[7] = {
  level: 'A1', title: 'Essere and avere', focus: 'The two key verbs and the expressions that use avere.',
  objectives: ['Conjugate essere and avere in the present.', 'Use essere for identity, origin and description.', 'Use avere for possession, age and expressions like avere fame.'],
  explanation: [
    'Essere si usa per dire chi sei, com’è una cosa e da dove vieni: Sono Marta, sono stanca, sono di Torino. Avere indica possesso (ho una bici) e si usa in molte espressioni dove l’inglese usa “to be”: avere fame, sete, caldo, freddo, sonno, fretta, paura e avere vent’anni.',
    'Use essere (to be) for identity, nationality, origin and description: È medico, è alto. Use avere (to have) for possession and in many expressions where English uses “to be”: ho fame (I’m hungry), ho sete (thirsty), ho freddo (cold), ho sonno (sleepy), ho fretta (in a hurry), ho paura (afraid), ho 30 anni.'
  ],
  pronunciation: ['The h in ho, hai, ha, hanno is silent: ho sounds like o. È (is) has an open e, while e (and) is closed. Hanno has a long nn: AN-no.', 'Ho fame, hai sete, ha sonno, hanno fretta.'],
  words: [
    ['la fame', 'feminine', '—', 'hunger', 'Ho fame: mangiamo?', 'I’m hungry: shall we eat?'],
    ['la sete', 'feminine', '—', 'thirst', 'Hai sete? C’è dell’acqua.', 'Are you thirsty? There’s some water.'],
    ['il sonno', 'masculine', '—', 'sleepiness', 'I bambini hanno sonno.', 'The children are sleepy.'],
    ['la fretta', 'feminine', '—', 'hurry', 'Scusa, ho fretta!', 'Sorry, I’m in a hurry!'],
    ['stanco', 'adjective', 'stanchi', 'tired', 'Sono stanco dopo il lavoro.', 'I’m tired after work.'],
    ['la paura', 'feminine', 'le paure', 'fear', 'Mio figlio ha paura del buio.', 'My son is afraid of the dark.']
  ],
  construction: 'essere + noun/adjective/di + city (Sono insegnante, Sono stanca, Sono di Pisa). avere + noun (Ho una casa). avere + fame/sete/caldo/freddo/sonno/fretta/paura. Note: stanco uses essere, sonno uses avere.',
  patterns: [['Siamo in ritardo e abbiamo fretta.', 'We are late and in a hurry.'], ['Hai freddo? Chiudo la finestra.', 'Are you cold? I’ll close the window.'], ['Lei è di Milano e ha due figli.', 'She is from Milan and has two children.']],
  verb: ['Essere and avere · present', 'essere: sono, sei, è, siamo, siete, sono · avere: ho, hai, ha, abbiamo, avete, hanno'],
  registers: [['Formal', 'Ha freddo, signora? Vuole una coperta?', 'Are you cold, madam? Would you like a blanket?'], ['Informal', 'Sei stanco? Hai sonno?', 'Are you tired? Are you sleepy?']],
  dialogue: [
    ['Mamma', 'Ragazzi, siete pronti? Siamo in ritardo!', 'Kids, are you ready? We’re late!'],
    ['Giulio', 'Io sono pronto, ma ho fame.', 'I’m ready, but I’m hungry.'],
    ['Mamma', 'Hai fame? Ecco una banana. E tu, Sofia?', 'You’re hungry? Here’s a banana. And you, Sofia?'],
    ['Sofia', 'Io ho sonno e ho freddo.', 'I’m sleepy and I’m cold.'],
    ['Mamma', 'Prendi la giacca! Abbiamo fretta.', 'Take your jacket! We’re in a hurry.'],
    ['Sofia', 'Va bene, mamma. Ecco, sono pronta.', 'OK, mum. There, I’m ready.']
  ],
  reading: ['Questo è Bruno. È un cane di sei anni ed è molto buono. Ha il pelo marrone e le orecchie lunghe. Bruno ha sempre fame e ha paura dei temporali. D’estate ha caldo e dorme in cucina, dove il pavimento è fresco.', 'How old is Bruno, and what is he afraid of?', 'He is six; he is afraid of thunderstorms.'],
  listening: ['Scusi, ho molta sete. C’è un bar qui vicino? Ho fretta perché il mio treno parte tra dieci minuti.', 'Listen. What does the speaker need, and why is he in a hurry?', 'He is very thirsty and wants a bar; his train leaves in ten minutes.'],
  speaking: 'Say how you are right now using three expressions with avere and one with essere.',
  writing: ['Write a short note to a flatmate saying how you feel today and what you need.', 'Ciao Marco, oggi sono stanco e ho un po’ di freddo. Ho anche fame: c’è ancora la pasta di ieri? A stasera!', 'Check: essere for stanco, avere for freddo and fame, and correct forms for io.'],
  corrections: [
    ['Sono fame.', 'Ho fame.', 'Hunger uses avere in Italian.'],
    ['Ho stanco.', 'Sono stanco.', 'Stanco is an adjective, so it uses essere.']
  ],
  questions: [
    ['Why does Giulio get a banana?', ['He is hungry', 'He is tired', 'He is cold'], 0, 'Ho fame.'],
    ['How does Sofia feel?', ['Hungry and thirsty', 'Sleepy and cold', 'Hot and tired'], 1, 'Ho sonno e ho freddo.'],
    ['What colour is Bruno’s fur?', ['Black', 'Brown', 'White'], 1, 'Ha il pelo marrone.'],
    ['Where does Bruno sleep in summer?', ['In the garden', 'In the kitchen', 'On the sofa'], 1, 'Dorme in cucina.'],
    ['Listen. What is the speaker looking for?', ['A station', 'A bar', 'A pharmacy'], 1, 'C’è un bar qui vicino?', 'listen'],
    ['Complete: Noi ___ caldo.', ['siamo', 'abbiamo', 'avete'], 1, 'Avere caldo: abbiamo.'],
    ['Complete: Voi ___ di Napoli?', ['siete', 'avete', 'sono'], 0, 'Origin uses essere: siete.'],
    ['Complete: I bambini ___ paura del cane.', ['sono', 'hanno', 'ha'], 1, 'Avere paura: hanno.'],
    ['Which sentence is correct?', ['Ho venticinque anni.', 'Sono venticinque anni.', 'Ho venticinque anno.'], 0, 'Age uses avere + anni.'],
    ['Which sentence says “I am in a hurry”?', ['Ho fretta.', 'Sono fretta.', 'Ho fame.'], 0, 'Avere fretta.']
  ]
};

expandedLessons[8] = {
  level: 'A1', title: 'Regular present', focus: 'The three regular verb groups: -are, -ere, -ire.',
  objectives: ['Conjugate regular -are, -ere and -ire verbs in the present.', 'Recognise -isc- verbs like finire and capire.', 'Talk about everyday actions.'],
  explanation: [
    'I verbi regolari hanno tre gruppi. Togli -are, -ere o -ire e aggiungi le desinenze: parlo, parli, parla, parliamo, parlate, parlano; scrivo, scrivi, scrive, scriviamo, scrivete, scrivono; dormo, dormi, dorme, dormiamo, dormite, dormono. Alcuni verbi in -ire aggiungono -isc-: finisco, finisci, finisce, finiamo, finite, finiscono.',
    'Remove -are, -ere or -ire and add the endings. The io form always ends in -o and the noi form in -iamo. -ere and -ire share most endings, except voi (-ete / -ite) and loro (-ono for both). Many -ire verbs insert -isc- in io, tu, lui/lei and loro: capisco, preferisci, pulisce, finiscono. The present also covers near-future plans: Domani parto.'
  ],
  pronunciation: ['In the loro form, stress falls on the third-last syllable: PAR-la-no, SCRI-vo-no, DOR-mo-no, fi-NI-sco-no. Do not stress the ending -ano.', 'Parlano, scrivono, dormono, finiscono.'],
  words: [
    ['parlare', 'verb', '—', 'to speak', 'Parliamo italiano in classe.', 'We speak Italian in class.'],
    ['abitare', 'verb', '—', 'to live (reside)', 'Abito in via Verdi.', 'I live in Via Verdi.'],
    ['leggere', 'verb', '—', 'to read', 'Leggi il giornale ogni giorno?', 'Do you read the newspaper every day?'],
    ['dormire', 'verb', '—', 'to sleep', 'Il gatto dorme sul divano.', 'The cat sleeps on the sofa.'],
    ['finire', 'verb (-isc-)', '—', 'to finish', 'Finisco di lavorare alle sei.', 'I finish work at six.'],
    ['ogni giorno', 'expression', '—', 'every day', 'Studio un po’ ogni giorno.', 'I study a little every day.']
  ],
  construction: 'Subject (often omitted) + present verb + rest: (Io) lavoro in un ufficio. Questions keep the same order: Lavori il sabato? Negation: non + verb.',
  patterns: [['Dove abiti? Abito a Pavia.', 'Where do you live? I live in Pavia.'], ['A che ora finite la lezione?', 'What time do you (all) finish the lesson?'], ['Non leggono molto.', 'They don’t read much.']],
  verb: ['Regular endings', '-are: -o, -i, -a, -iamo, -ate, -ano · -ere: -o, -i, -e, -iamo, -ete, -ono · -ire: -o, -i, -e, -iamo, -ite, -ono'],
  registers: [['Formal', 'Dove abita, signor Galli? Lavora qui vicino?', 'Where do you live, Mr Galli? Do you work nearby?'], ['Informal', 'Dove abiti? Lavori qui vicino?', 'Where do you live? Do you work nearby?']],
  dialogue: [
    ['Sara', 'Ciao! Abiti qui?', 'Hi! Do you live here?'],
    ['Omar', 'Sì, abito al terzo piano. Tu?', 'Yes, I live on the third floor. You?'],
    ['Sara', 'Io abito al primo. Lavori in centro?', 'I live on the first. Do you work in the centre?'],
    ['Omar', 'No, insegno in una scuola fuori città. E tu cosa fai?', 'No, I teach at a school outside town. What about you?'],
    ['Sara', 'Studio medicina e la sera lavoro in un ristorante.', 'I study medicine and in the evening I work in a restaurant.'],
    ['Omar', 'Allora dormi poco!', 'So you don’t sleep much!']
  ],
  reading: ['La giornata di Ines: si sveglia presto e prende il treno alle sette. Lavora in una libreria dalle nove alle cinque. In pausa pranzo legge un libro al parco. La sera cucina con il suo compagno e guardano un film. Non dormono mai prima di mezzanotte.', 'Where does Ines work, and what does she do in her lunch break?', 'In a bookshop; she reads a book in the park.'],
  listening: ['Io e mia sorella abitiamo insieme. Io pulisco la cucina e lei pulisce il bagno. Il sabato puliamo tutta la casa.', 'Listen. Who cleans the bathroom, and when do they clean the whole house?', 'The sister cleans the bathroom; they clean the whole house on Saturdays.'],
  speaking: 'Talk about your normal week using at least one -are, one -ere and one -ire verb, including one -isc- verb.',
  writing: ['Write five sentences about the daily life of a friend or family member, in the third person.', 'Mio fratello abita a Torino. Lavora in una banca e finisce alle sei. La sera legge o guarda la TV. Il sabato gioca a calcio. Dorme otto ore ogni notte.', 'Check: third-person endings (-a, -e), the -isc- form finisce, and time expressions.'],
  corrections: [
    ['Loro parlono inglese.', 'Loro parlano inglese.', '-are verbs take -ano in the loro form.'],
    ['Io capo la domanda.', 'Io capisco la domanda.', 'Capire is an -isc- verb: capisco.']
  ],
  questions: [
    ['Which floor does Omar live on?', ['First', 'Third', 'Fifth'], 1, 'Abito al terzo piano.'],
    ['What does Sara do in the evening?', ['She studies', 'She works in a restaurant', 'She teaches'], 1, 'La sera lavoro in un ristorante.'],
    ['What is Omar’s job?', ['Doctor', 'Teacher', 'Cook'], 1, 'Insegno in una scuola.'],
    ['What time does Ines take the train?', ['At seven', 'At nine', 'At five'], 0, 'Prende il treno alle sette.'],
    ['Listen. Who cleans the kitchen?', ['The speaker', 'The sister', 'Both together'], 0, 'Io pulisco la cucina.', 'listen'],
    ['Complete: Voi ___ (dormire) troppo!', ['dormete', 'dormite', 'dormiate'], 1, '-ire verbs: voi dormite.'],
    ['Complete: Loro ___ (scrivere) una mail.', ['scrivono', 'scrivano', 'scriveno'], 0, '-ere verbs: loro scrivono.'],
    ['Complete: Tu ___ (finire) alle sei?', ['fini', 'finisci', 'finiscono'], 1, '-isc- verb: tu finisci.'],
    ['Complete: Noi ___ (abitare) in centro.', ['abitamo', 'abitiamo', 'abitano'], 1, 'Noi always ends in -iamo.'],
    ['Which sentence means “She doesn’t read much”?', ['Non legge molto.', 'Legge non molto.', 'Non leggo molto.'], 0, 'Non + third-person legge.']
  ]
};

expandedLessons[9] = {
  level: 'A1', title: 'Articles and plurals', focus: 'Definite articles and how nouns make the plural.',
  objectives: ['Choose il, lo, la, l’, i, gli, le correctly.', 'Make regular nouns plural.', 'Recognise common irregular plurals.'],
  explanation: [
    'L’articolo determinativo dipende dal genere e dalla prima lettera del nome. Maschile: il (il libro), lo davanti a s + consonante, z, gn, ps, y (lo studente, lo zaino), l’ davanti a vocale (l’albero); plurale i o gli. Femminile: la, l’ davanti a vocale; plurale sempre le. Plurale dei nomi: -o → -i, -a → -e, -e → -i.',
    'Masculine: il / i before most consonants; lo / gli before s + consonant, z, gn, ps, y; l’ / gli before a vowel. Feminine: la (l’ before a vowel) / le. Plurals: -o → -i (libro, libri), -a → -e (casa, case), -e → -i (chiave, chiavi). Words ending in an accented vowel or a consonant do not change: la città, le città; il bar, i bar. Some plurals are irregular: l’uomo, gli uomini; l’uovo, le uova.'
  ],
  pronunciation: ['Gli sounds like lli in million; before a vowel it is not written as gl’ today: gli amici. Lo and la are never stressed: lo ZAI-no, la CA-sa.', 'Lo zaino, gli zaini; l’amica, le amiche.'],
  words: [
    ['il libro', 'masculine', 'i libri', 'book', 'Il libro è sul tavolo.', 'The book is on the table.'],
    ['lo zaino', 'masculine', 'gli zaini', 'backpack', 'Gli zaini sono in classe.', 'The backpacks are in the classroom.'],
    ['l’amico', 'masculine', 'gli amici', 'friend (male)', 'Gli amici di Luca sono simpatici.', 'Luca’s friends are nice.'],
    ['la chiave', 'feminine', 'le chiavi', 'key', 'Dove sono le chiavi?', 'Where are the keys?'],
    ['la città', 'feminine', 'le città', 'city', 'Le città italiane sono belle.', 'Italian cities are beautiful.'],
    ['l’uomo', 'masculine', 'gli uomini', 'man', 'Gli uomini aspettano fuori.', 'The men are waiting outside.']
  ],
  construction: 'Look at gender and the first letter: il/lo/l’ (m.), la/l’ (f.); plural i/gli (m.), le (f.). Then change the ending: -o→-i, -a→-e, -e→-i; accented vowels and foreign words stay the same.',
  patterns: [['Lo studente legge un libro.', 'The student reads a book.'], ['Gli studenti leggono i libri.', 'The students read the books.'], ['Le amiche di Anna sono qui.', 'Anna’s friends (female) are here.']],
  verb: ['Leggere · present', 'leggo, leggi, legge, leggiamo, leggete, leggono'],
  registers: [['Formal', 'Scusi, dove sono gli uffici?', 'Excuse me, where are the offices?'], ['Informal', 'Hai visto le mie chiavi?', 'Have you seen my keys?']],
  dialogue: [
    ['Papà', 'Bambini, avete gli zaini?', 'Kids, have you got your backpacks?'],
    ['Lisa', 'Sì, ma non trovo l’astuccio.', 'Yes, but I can’t find my pencil case.'],
    ['Papà', 'L’astuccio è sul tavolo, vicino ai libri.', 'The pencil case is on the table, next to the books.'],
    ['Tommi', 'E le chiavi di casa?', 'And the house keys?'],
    ['Papà', 'Le chiavi sono nella borsa. Andiamo, gli amici aspettano!', 'The keys are in the bag. Let’s go, your friends are waiting!'],
    ['Lisa', 'Un momento, prendo gli occhiali!', 'One moment, I’ll get my glasses!']
  ],
  reading: ['Oggetti smarriti in biblioteca questa settimana: due ombrelli neri, uno zaino blu, tre libri di storia, gli occhiali di un signore, le chiavi di una macchina e un’agenda rossa. Gli oggetti sono alla reception fino a venerdì.', 'Which lost item is red, and until when are the items at reception?', 'A diary (un’agenda rossa); until Friday.'],
  listening: ['Sul tavolo ci sono i piatti, i bicchieri, le forchette e i coltelli. Mancano solo gli asciugamani in bagno.', 'Listen. What is missing?', 'The towels in the bathroom (gli asciugamani).'],
  speaking: 'Look around you and name six objects with the definite article, then say three of them in the plural.',
  writing: ['Write a list of eight things in your bag or on your desk with the correct articles, four of them plural.', 'Nella mia borsa ci sono il telefono, il portafoglio, lo specchio, l’agenda, le chiavi, gli occhiali, i fazzoletti e le penne.', 'Check: lo for s + consonant and z, l’ before vowels, gli for masculine plural before vowels and s + consonant, le for all feminine plurals.'],
  corrections: [
    ['I studenti sono in aula.', 'Gli studenti sono in aula.', 'Studente starts with s + consonant, so the plural article is gli.'],
    ['Le cittè sono grandi.', 'Le città sono grandi.', 'Nouns ending in an accented vowel do not change in the plural.']
  ],
  questions: [
    ['What can’t Lisa find?', ['Her backpack', 'Her pencil case', 'Her keys'], 1, 'Non trovo l’astuccio.'],
    ['Where are the house keys?', ['On the table', 'In the bag', 'In the car'], 1, 'Le chiavi sono nella borsa.'],
    ['How many umbrellas are in the lost property list?', ['One', 'Two', 'Three'], 1, 'Due ombrelli neri.'],
    ['Whose glasses were lost?', ['A lady’s', 'A child’s', 'A man’s'], 2, 'Gli occhiali di un signore.'],
    ['Listen. Which room are the towels missing from?', ['The kitchen', 'The bathroom', 'The bedroom'], 1, 'Gli asciugamani in bagno.', 'listen'],
    ['Choose the article: ___ zucchero', ['il', 'lo', 'l’'], 1, 'Before z: lo.'],
    ['Choose the article: ___ isole', ['gli', 'le', 'l’'], 1, 'Feminine plural: le.'],
    ['Plural of il caffè?', ['i caffè', 'i caffi', 'gli caffè'], 0, 'Accented ending: no change.'],
    ['Plural of l’uovo?', ['gli uovi', 'le uova', 'le uove'], 1, 'Irregular: le uova.'],
    ['Plural of lo psicologo?', ['gli psicologi', 'i psicologi', 'le psicologhe'], 0, 'Ps takes lo / gli.']
  ]
};

expandedLessons[10] = {
  level: 'A1', title: 'Questions', focus: 'Yes/no questions and question words.',
  objectives: ['Ask yes/no questions with intonation.', 'Use chi, che cosa, dove, quando, perché, come, quanto, quale.', 'Answer with perché and short replies.'],
  explanation: [
    'In italiano una domanda sì/no ha lo stesso ordine di una frase: Parli inglese? Cambia solo l’intonazione, che sale alla fine. Le parole interrogative vanno all’inizio: Dove abiti? Quando parti? Perché sei qui? La risposta a perché comincia con perché: Perché lavoro qui. Quanto e quale concordano: Quanti anni hai? Quali libri leggi?',
    'Yes/no questions use statement word order with rising intonation. Question words go first, usually followed by the verb: Dove lavora Marco? Perché means both “why” and “because”. Quanto agrees with the noun (quanto, quanta, quanti, quante) and quale has the plural quali; before è, quale becomes qual: Qual è il tuo numero?'
  ],
  pronunciation: ['Let your voice rise at the end of a yes/no question (Parli inglese? ↗) and fall at the end of a question with a question word (Dove abiti? ↘). Perché has a closed final é.', 'Parli inglese? Dove abiti? Perché studi italiano?'],
  words: [
    ['chi', 'question word', '—', 'who', 'Chi è quella ragazza?', 'Who is that girl?'],
    ['che cosa', 'question word', '—', 'what', 'Che cosa fai stasera?', 'What are you doing tonight?'],
    ['dove', 'question word', '—', 'where', 'Dove sono i bagni?', 'Where are the toilets?'],
    ['quando', 'question word', '—', 'when', 'Quando arriva il treno?', 'When does the train arrive?'],
    ['perché', 'question word / conjunction', '—', 'why; because', 'Perché ridi? Perché sono felice.', 'Why are you laughing? Because I’m happy.'],
    ['la domanda', 'feminine', 'le domande', 'question', 'Posso fare una domanda?', 'May I ask a question?']
  ],
  construction: 'Yes/no: statement + rising tone (Sei stanco?). Question word + verb (+ subject): Dove lavora tua sorella? Quanto/quanta/quanti/quante + noun. Qual è + singular, Quali sono + plural.',
  patterns: [['Come ti chiami? Mi chiamo Ivo.', 'What’s your name? My name is Ivo.'], ['Quante sorelle hai?', 'How many sisters do you have?'], ['Qual è il tuo indirizzo?', 'What’s your address?']],
  verb: ['Fare · present', 'faccio, fai, fa, facciamo, fate, fanno · Che cosa fai?'],
  registers: [['Formal', 'Come si chiama? Di dov’è? Che lavoro fa?', 'What’s your name? Where are you from? What do you do?'], ['Informal', 'Come ti chiami? Di dove sei? Che lavoro fai?', 'What’s your name? Where are you from? What do you do?']],
  dialogue: [
    ['Giornalista', 'Buongiorno, posso fare qualche domanda?', 'Good morning, may I ask a few questions?'],
    ['Signora', 'Certo. Che cosa vuole sapere?', 'Of course. What would you like to know?'],
    ['Giornalista', 'Dove abita e quanti anni ha?', 'Where do you live and how old are you?'],
    ['Signora', 'Abito qui a Siena e ho sessantotto anni.', 'I live here in Siena and I’m sixty-eight.'],
    ['Giornalista', 'Perché va al mercato ogni mattina?', 'Why do you go to the market every morning?'],
    ['Signora', 'Perché la frutta è fresca e perché incontro le amiche!', 'Because the fruit is fresh and because I meet my friends!']
  ],
  reading: ['Modulo di iscrizione al corso di yoga. Nome e cognome: ______. Quanti anni hai? ______. Dove abiti? ______. Perché vuoi fare yoga? ______. Quale giorno preferisci: martedì o giovedì? ______. Come conosci la nostra scuola? ______.', 'Which question asks about your preferred day, and which asks how you heard about the school?', 'Quale giorno preferisci?; Come conosci la nostra scuola?'],
  listening: ['Chi viene alla festa? Quando comincia? E dove? Perché non mi dici niente?', 'Listen. Which four question words do you hear?', 'Chi, quando, dove, perché.'],
  speaking: 'Interview a partner: ask six questions using six different question words, and answer one perché question.',
  writing: ['Write six questions to ask a new flatmate, each with a different question word.', 'Come ti chiami? Di dove sei? Che cosa studi? Quando torni a casa la sera? Quanti anni hai? Perché hai scelto questa città?', 'Check: question word first, correct verb form for tu, quanto agreeing with the noun, and question marks.'],
  corrections: [
    ['Dove tu abiti?', 'Dove abiti?', 'Put the verb right after the question word; the subject pronoun is usually omitted.'],
    ['Quale è il tuo numero?', 'Qual è il tuo numero?', 'Before è, quale drops the e without an apostrophe: qual è.']
  ],
  questions: [
    ['Where does the woman live?', ['In Siena', 'In Pisa', 'In Florence'], 0, 'Abito qui a Siena.'],
    ['How old is she?', ['58', '68', '78'], 1, 'Sessantotto anni.'],
    ['Why does she go to the market? Choose the reason she gives.', ['To meet her friends', 'To work', 'To sell fruit'], 0, 'Perché incontro le amiche (and the fruit is fresh).'],
    ['Which form question asks your reason for doing yoga?', ['Quale giorno preferisci?', 'Perché vuoi fare yoga?', 'Dove abiti?'], 1, 'Perché asks why.'],
    ['Listen. Which question word is NOT in the recording?', ['Chi', 'Quanto', 'Dove'], 1, 'The speaker says chi, quando, dove and perché.', 'listen'],
    ['Choose the word: ___ costa questo libro?', ['Quanto', 'Quale', 'Chi'], 0, 'Quanto costa asks the price.'],
    ['Choose the word: ___ ore lavori al giorno?', ['Quanto', 'Quante', 'Quanti'], 1, 'Ore is feminine plural: quante.'],
    ['Choose the word: ___ è quel signore?', ['Che', 'Chi', 'Come'], 1, 'Chi asks who.'],
    ['Which question asks a stranger their job?', ['Che lavoro fai?', 'Che lavoro fa?', 'Che lavoro fanno?'], 1, 'Formal Lei: fa.'],
    ['How does the intonation of Parli francese? change?', ['It rises at the end', 'It falls at the end', 'It stays flat'], 0, 'Yes/no questions rise at the end.']
  ]
};

expandedLessons[11] = {
  level: 'A1', title: 'Irregular present', focus: 'The most frequent irregular verbs: andare, fare, venire, stare, dare, uscire, dire.',
  objectives: ['Conjugate the key irregular verbs in the present.', 'Use andare a/in and venire da correctly.', 'Talk about plans and movements.'],
  explanation: [
    'Alcuni verbi molto frequenti sono irregolari: andare (vado, vai, va, andiamo, andate, vanno), fare (faccio, fai, fa, facciamo, fate, fanno), venire (vengo, vieni, viene, veniamo, venite, vengono), stare (sto, stai, sta, stiamo, state, stanno), uscire (esco, esci, esce, usciamo, uscite, escono), dire (dico, dici, dice, diciamo, dite, dicono).',
    'The noi and voi forms are usually regular (andiamo, andate) while the others change the stem (vad-, vai, va, vanno). Use andare a + city/infinitive (Vado a Roma, Vado a dormire) and andare in + country or place like ufficio, banca (Vado in banca). Venire means come towards the speaker: Vieni con me?'
  ],
  pronunciation: ['Faccio and facciamo have a long cc (cch sound): FAT-cho. Esco has a hard sc (sk), while esci and esce have a soft sc (sh): ES-ko, E-shi, E-she.', 'Esco alle otto. Esci con noi? Esce sempre tardi.'],
  words: [
    ['andare', 'verb (irregular)', '—', 'to go', 'Vado al lavoro in bici.', 'I go to work by bike.'],
    ['venire', 'verb (irregular)', '—', 'to come', 'Vieni al cinema con noi?', 'Are you coming to the cinema with us?'],
    ['uscire', 'verb (irregular)', '—', 'to go out', 'Il venerdì esco con gli amici.', 'On Fridays I go out with friends.'],
    ['dire', 'verb (irregular)', '—', 'to say, to tell', 'Cosa dice il professore?', 'What does the teacher say?'],
    ['stare', 'verb (irregular)', '—', 'to stay; to be (health)', 'Oggi sto a casa.', 'Today I’m staying at home.'],
    ['la banca', 'feminine', 'le banche', 'bank', 'Vado in banca prima di pranzo.', 'I’m going to the bank before lunch.']
  ],
  construction: 'andare a + city / infinitive; andare in + country / banca / ufficio / montagna; andare al / alla + other places (al cinema, alla stazione). venire da + place of origin. uscire con + person.',
  patterns: [['Andiamo a mangiare?', 'Shall we go and eat?'], ['Vengono da Bari in macchina.', 'They are coming from Bari by car.'], ['Che cosa dici?', 'What are you saying?']],
  verb: ['Andare / venire · present', 'vado, vai, va, andiamo, andate, vanno · vengo, vieni, viene, veniamo, venite, vengono'],
  registers: [['Formal', 'Viene anche Lei alla cena di venerdì, dottore?', 'Are you coming to Friday’s dinner too, doctor?'], ['Informal', 'Esci stasera? Dove vai?', 'Are you going out tonight? Where are you going?']],
  dialogue: [
    ['Fabio', 'Che fai stasera?', 'What are you doing tonight?'],
    ['Nora', 'Esco con Giulia. Andiamo a un concerto in piazza.', 'I’m going out with Giulia. We’re going to a concert in the square.'],
    ['Fabio', 'Bello! Posso venire anch’io?', 'Nice! Can I come too?'],
    ['Nora', 'Certo! Vieni con la macchina o a piedi?', 'Of course! Are you coming by car or on foot?'],
    ['Fabio', 'Vengo a piedi. A che ora andate?', 'I’ll come on foot. What time are you going?'],
    ['Nora', 'Usciamo alle nove. Ti dico dove ci troviamo.', 'We’re leaving at nine. I’ll tell you where we’re meeting.']
  ],
  reading: ['Nel fine settimana la famiglia Conti fa sempre qualcosa di diverso. Il sabato mattina i genitori vanno al mercato e i figli vanno in piscina. Il pomeriggio stanno a casa e fanno i compiti. La domenica vengono i nonni a pranzo e la sera tutti escono a fare una passeggiata.', 'Who comes on Sunday, and what does everyone do on Sunday evening?', 'The grandparents come for lunch; in the evening everyone goes out for a walk.'],
  listening: ['Domani vado in banca, poi vado a Milano in treno. Torno la sera, ma non esco perché sto male.', 'Listen. Where does the speaker go first, and why won’t he go out in the evening?', 'First to the bank; he won’t go out because he feels unwell.'],
  speaking: 'Describe your weekend plans using andare, fare, uscire and venire.',
  writing: ['Write a message to a friend about your plans for Saturday: where you are going, what you are doing and who is coming.', 'Ciao Pia! Sabato mattina vado in palestra, poi faccio la spesa. La sera esco con Marco: andiamo a una festa. Vieni anche tu?', 'Check: andare in/a correctly, irregular forms (vado, faccio, esco), and a question with vieni.'],
  corrections: [
    ['Io ando al cinema.', 'Io vado al cinema.', 'Andare is irregular: vado.'],
    ['Loro fano i compiti.', 'Loro fanno i compiti.', 'Fare: loro fanno, with a double n.']
  ],
  questions: [
    ['Where are Nora and Giulia going?', ['To a concert', 'To a restaurant', 'To the cinema'], 0, 'Andiamo a un concerto in piazza.'],
    ['How will Fabio get there?', ['By car', 'On foot', 'By bus'], 1, 'Vengo a piedi.'],
    ['What time are they leaving?', ['At eight', 'At nine', 'At ten'], 1, 'Usciamo alle nove.'],
    ['Where do the Conti children go on Saturday morning?', ['To the market', 'To the swimming pool', 'To their grandparents'], 1, 'I figli vanno in piscina.'],
    ['Listen. How does the speaker travel to Milan?', ['By car', 'By train', 'By plane'], 1, 'Vado a Milano in treno.', 'listen'],
    ['Complete: Noi ___ (venire) da Lecce.', ['veniamo', 'vengiamo', 'vengono'], 0, 'Venire: noi veniamo.'],
    ['Complete: Tu ___ (uscire) stasera?', ['uschi', 'esci', 'esce'], 1, 'Uscire: tu esci.'],
    ['Complete: Cosa ___ (dire) voi?', ['dicete', 'dite', 'dicono'], 1, 'Dire: voi dite.'],
    ['Choose the preposition: Vado ___ banca.', ['a', 'in', 'da'], 1, 'Andare in banca.'],
    ['Complete: Oggi Marta ___ (stare) a casa.', ['sta', 'stai', 'stanno'], 0, 'Stare: lei sta.']
  ]
};

expandedLessons[12] = {
  level: 'A1', title: 'Prepositions basics', focus: 'a, in, di, da, con, per, su, tra/fra for places, origin and company.',
  objectives: ['Use a with cities and in with countries and regions.', 'Use di for origin and possession, da for coming from and at someone’s place.', 'Use con, per and tra/fra in everyday sentences.'],
  explanation: [
    'Le preposizioni semplici sono di, a, da, in, con, su, per, tra, fra. Si usa a con le città (Abito a Genova) e in con paesi e regioni (Vivo in Spagna, in Toscana). Di indica l’origine con essere (Sono di Lecce) e il possesso (il libro di Marta). Da indica la provenienza (Vengo da Parigi) e la casa di qualcuno (Vado da Luca). Tra e fra significano lo stesso: tra due ore.',
    'Use a with cities and small islands, in with countries, regions and large islands. Di + essere for hometown (Sono di Lecce), di for possession (la macchina di Pia). Da for coming from (vengo da Roma) and for going to someone’s home or shop (vado dal medico). Con = with, per = for/through, tra/fra = between or “in” (time from now).'
  ],
  pronunciation: ['Simple prepositions are unstressed and link to the next word: a-Ge-NO-va, in-I-ta-lia. Da (from) has no accent, while dà (gives) does.', 'Sono di Lecce, abito a Bologna e lavoro in Emilia.'],
  words: [
    ['la regione', 'feminine', 'le regioni', 'region', 'La Toscana è una regione bellissima.', 'Tuscany is a beautiful region.'],
    ['il paese', 'masculine', 'i paesi', 'country; village', 'Vivo in un piccolo paese.', 'I live in a small village.'],
    ['l’isola', 'feminine', 'le isole', 'island', 'Andiamo in Sicilia, poi a Capri.', 'We’re going to Sicily, then to Capri.'],
    ['l’ufficio', 'masculine', 'gli uffici', 'office', 'Lavoro in ufficio.', 'I work in an office.'],
    ['il regalo', 'masculine', 'i regali', 'gift', 'Questo è un regalo per te.', 'This is a present for you.'],
    ['il medico', 'masculine', 'i medici', 'doctor', 'Domani vado dal medico.', 'Tomorrow I’m going to the doctor’s.']
  ],
  construction: 'a + city; in + country / region / large island; di + city (origin with essere); da + place (coming from) or person (at their place); con + person; per + person or purpose; tra/fra + time = in … time.',
  patterns: [['Vivo in Germania, a Berlino.', 'I live in Germany, in Berlin.'], ['Stasera ceniamo da mia madre.', 'Tonight we’re having dinner at my mother’s.'], ['Il treno parte tra dieci minuti.', 'The train leaves in ten minutes.']],
  verb: ['Vivere · present', 'vivo, vivi, vive, viviamo, vivete, vivono'],
  registers: [['Formal', 'Lei è di Roma o vive a Roma per lavoro?', 'Are you from Rome or do you live in Rome for work?'], ['Informal', 'Vieni da me stasera?', 'Are you coming to my place tonight?']],
  dialogue: [
    ['Anna', 'Di dove sei, Paul?', 'Where are you from, Paul?'],
    ['Paul', 'Sono di Manchester, ma vivo in Italia da due anni.', 'I’m from Manchester, but I’ve lived in Italy for two years.'],
    ['Anna', 'Dove abiti? A Milano?', 'Where do you live? In Milan?'],
    ['Paul', 'No, abito a Bergamo, in Lombardia. Lavoro in una scuola di lingue.', 'No, I live in Bergamo, in Lombardy. I work in a language school.'],
    ['Anna', 'E a Natale torni in Inghilterra?', 'And at Christmas do you go back to England?'],
    ['Paul', 'Sì, vado dai miei genitori con la mia ragazza. Partiamo tra una settimana.', 'Yes, I go to my parents’ with my girlfriend. We leave in a week.']
  ],
  reading: ['Cara Elisa, sono in vacanza in Sardegna con Marco. Siamo a Cagliari da tre giorni e domani andiamo in barca a un’isola piccola. Il ristorante dell’albergo è di un signore di Napoli: la pizza è fantastica! Torniamo a Torino tra una settimana. Un bacio, Giada.', 'Who owns the hotel restaurant, and when are they going back to Turin?', 'A man from Naples; in a week.'],
  listening: ['Il dottor Ferri non è in ufficio oggi: è a Roma per una conferenza. Torna tra due giorni.', 'Listen. Where is Dr Ferri and when will he be back?', 'In Rome for a conference; in two days.'],
  speaking: 'Say where you are from, where you live now (city and country), and where you go at the weekend and with whom.',
  writing: ['Write a short profile: your origin, where you live, where you work and a trip you are taking soon.', 'Sono di Valencia, ma vivo in Italia, a Padova. Lavoro in un hotel in centro. Tra un mese vado in Grecia con mia sorella.', 'Check: di for origin, a for cities, in for countries, tra for future time, con for company.'],
  corrections: [
    ['Abito in Roma.', 'Abito a Roma.', 'Cities take a.'],
    ['Vado al medico.', 'Vado dal medico.', 'Going to a person’s place takes da: dal medico.']
  ],
  questions: [
    ['Where is Paul from?', ['Bergamo', 'Manchester', 'Milan'], 1, 'Sono di Manchester.'],
    ['Which region does Paul live in?', ['Lombardy', 'Tuscany', 'Sardinia'], 0, 'A Bergamo, in Lombardia.'],
    ['When does Paul leave for England?', ['Tomorrow', 'In a week', 'In two days'], 1, 'Partiamo tra una settimana.'],
    ['How long has Giada been in Cagliari?', ['Two days', 'Three days', 'A week'], 1, 'Siamo a Cagliari da tre giorni.'],
    ['Listen. Why is Dr Ferri in Rome?', ['For a conference', 'On holiday', 'To see a patient'], 0, 'È a Roma per una conferenza.', 'listen'],
    ['Complete: Lavoro ___ Francia.', ['a', 'in', 'di'], 1, 'Countries take in.'],
    ['Complete: Sono ___ Palermo.', ['di', 'da', 'in'], 0, 'Origin with essere: di.'],
    ['Complete: Stasera vado ___ Marco.', ['a', 'da', 'in'], 1, 'At someone’s place: da.'],
    ['Complete: Il film comincia ___ cinque minuti.', ['tra', 'per', 'su'], 0, 'Tra + time = in … time.'],
    ['Complete: Questo caffè è ___ te.', ['per', 'con', 'di'], 0, 'Per = for.']
  ]
};

expandedLessons[13] = {
  level: 'A1', title: 'Shopping', focus: 'Shopping for clothes: sizes, prices, trying things on.',
  objectives: ['Ask for an item in your size and colour.', 'Ask the price with quanto costa / costano.', 'Use questo and quello to point at items.'],
  explanation: [
    'In un negozio di abbigliamento chiedi Avete questa maglia in blu? oppure Posso provare questi pantaloni? La taglia per i vestiti si chiede con Che taglia porta?, il numero per le scarpe con Che numero porta? Per il prezzo: Quanto costa questa giacca? / Quanto costano queste scarpe? Durante i saldi c’è lo sconto.',
    'Ask Avete…? (Do you have…?) and Posso provare…? (Can I try on…?). Clothes have a taglia (size), shoes a numero. Ask the price with Quanto costa + singular or Quanto costano + plural. Questo means this (near you), quello that (far away). If it doesn’t fit: È troppo grande / piccolo. To buy: Lo prendo / La prendo.'
  ],
  pronunciation: ['In costano the stress is on the first syllable: KOS-ta-no. Sconto has a hard sc (sk): SKON-to. Scarpe also starts with sk.', 'Quanto costano queste scarpe? C’è lo sconto?'],
  words: [
    ['la taglia', 'feminine', 'le taglie', 'clothing size', 'Porto la taglia 42.', 'I wear size 42.'],
    ['la giacca', 'feminine', 'le giacche', 'jacket', 'Questa giacca è troppo stretta.', 'This jacket is too tight.'],
    ['i pantaloni', 'masculine plural', 'i pantaloni', 'trousers', 'Posso provare questi pantaloni?', 'Can I try on these trousers?'],
    ['la scarpa', 'feminine', 'le scarpe', 'shoe', 'Le scarpe costano 80 euro.', 'The shoes cost 80 euros.'],
    ['lo sconto', 'masculine', 'gli sconti', 'discount', 'C’è uno sconto del 30 per cento.', 'There is a 30 per cent discount.'],
    ['il camerino', 'masculine', 'i camerini', 'fitting room', 'Il camerino è in fondo a destra.', 'The fitting room is at the back on the right.']
  ],
  construction: 'Avete + item + in + colour / size? Posso provare + item? Quanto costa / costano + questo/a/i/e + item? È troppo + adjective. Buying: Lo / la / li / le prendo.',
  patterns: [['Avete questa camicia nella taglia M?', 'Do you have this shirt in size M?'], ['Quella borsa in vetrina quanto costa?', 'How much is that bag in the window?'], ['Sono troppo larghi. Avete una taglia più piccola?', 'They’re too big. Do you have a smaller size?']],
  verb: ['Provare · present', 'provo, provi, prova, proviamo, provate, provano'],
  registers: [['Formal', 'Buongiorno, posso provare quella giacca in vetrina?', 'Good morning, may I try on that jacket in the window?'], ['Informal', 'Come mi sta? Ti piace questo colore?', 'How does it look on me? Do you like this colour?']],
  dialogue: [
    ['Commesso', 'Buongiorno, desidera?', 'Good morning, can I help you?'],
    ['Cliente', 'Vorrei provare questi pantaloni neri. Avete la 44?', 'I’d like to try on these black trousers. Do you have a 44?'],
    ['Commesso', 'Sì, eccoli. Il camerino è lì a sinistra.', 'Yes, here they are. The fitting room is there on the left.'],
    ['Cliente', 'Sono un po’ lunghi. Quanto costano?', 'They’re a bit long. How much are they?'],
    ['Commesso', 'Costano sessanta euro, ma oggi c’è il venti per cento di sconto.', 'They cost sixty euros, but today there’s twenty per cent off.'],
    ['Cliente', 'Allora li prendo. Posso pagare con il bancomat?', 'Then I’ll take them. Can I pay by debit card?']
  ],
  reading: ['SALDI! Fino al 31 gennaio tutte le giacche e i cappotti sono scontati del 40%. Le scarpe da donna costano 50 euro. Gli articoli in saldo non si cambiano. Il negozio è aperto anche la domenica pomeriggio.', 'What is the discount on coats, and can you exchange sale items?', '40% off; no, sale items cannot be exchanged.'],
  listening: ['Questa camicia costa trentacinque euro, quella bianca ventinove. Le taglie piccole sono finite.', 'Listen. How much is the white shirt, and which sizes are sold out?', 'Twenty-nine euros; the small sizes are sold out.'],
  speaking: 'In a clothes shop: ask for an item in your size and colour, try it on, say it is too big, and ask the price of a smaller one.',
  writing: ['Write a short review of a clothes shop: what you bought, the price and the staff.', 'Ieri ho comprato una giacca blu in questo negozio. Costa settanta euro, ma c’era lo sconto. Il commesso è stato molto gentile e il camerino è comodo.', 'Check: costa / costano agreement, colour after the noun, and simple opinions with essere.'],
  corrections: [
    ['Quanto costa questi pantaloni?', 'Quanto costano questi pantaloni?', 'Pantaloni is plural: costano.'],
    ['Che taglia porta per le scarpe?', 'Che numero porta?', 'Shoes have a numero, not a taglia.']
  ],
  questions: [
    ['What size does the customer ask for?', ['42', '44', '46'], 1, 'Avete la 44?'],
    ['What is the problem with the trousers?', ['They’re too long', 'They’re too tight', 'The colour'], 0, 'Sono un po’ lunghi.'],
    ['How much is the discount?', ['10%', '20%', '40%'], 1, 'Il venti per cento di sconto.'],
    ['Until when are coats on sale?', ['31 January', '1 February', '31 December'], 0, 'Fino al 31 gennaio.'],
    ['Listen. How much is the first shirt?', ['€29', '€35', '€53'], 1, 'Trentacinque euro.', 'listen'],
    ['Complete: Quanto ___ quella borsa?', ['costa', 'costano', 'costi'], 0, 'Singular: costa.'],
    ['Complete: Posso ___ questa gonna?', ['provo', 'provare', 'prova'], 1, 'Posso + infinitive.'],
    ['You like the shoes and decide to buy them. Say:', ['Le prendo.', 'Li prendo.', 'La prendo.'], 0, 'Le scarpe: le prendo.'],
    ['Where do you try on clothes?', ['in cassa', 'in camerino', 'in vetrina'], 1, 'Il camerino is the fitting room.'],
    ['Plural of la giacca?', ['le giacce', 'le giacche', 'le giaccie'], 1, '-ca → -che keeps the hard sound.']
  ]
};

expandedLessons[14] = {
  level: 'A1', title: 'Daily routine', focus: 'Reflexive verbs and the order of your day.',
  objectives: ['Conjugate reflexive verbs like svegliarsi and alzarsi.', 'Describe a typical day in order with prima, poi, dopo.', 'Say what time you do things.'],
  explanation: [
    'I verbi riflessivi hanno un pronome prima del verbo: mi sveglio, ti alzi, si lava, ci vestiamo, vi riposate, si addormentano. All’infinito il pronome si attacca: svegliarsi, alzarsi. Per mettere le azioni in ordine si usano prima, poi, dopo, alla fine.',
    'Reflexive verbs describe actions you do to yourself. Put the pronoun (mi, ti, si, ci, vi, si) before the verb: Mi alzo alle sette. With the infinitive the pronoun attaches to the end: Devo alzarmi presto. Order events with prima (first), poi (then), dopo (after), alla fine (finally).'
  ],
  pronunciation: ['Sveglio uses gli (lli in million): ZVEL-lyo. The s before v sounds like z. Addormento has long dd and mm sounds: ad-dor-MEN-to.', 'Mi sveglio alle sette, mi alzo e mi lavo.'],
  words: [
    ['svegliarsi', 'reflexive verb', '—', 'to wake up', 'Mi sveglio senza sveglia.', 'I wake up without an alarm.'],
    ['alzarsi', 'reflexive verb', '—', 'to get up', 'Ci alziamo alle sei e mezza.', 'We get up at half past six.'],
    ['vestirsi', 'reflexive verb', '—', 'to get dressed', 'Mio figlio si veste da solo.', 'My son gets dressed by himself.'],
    ['la doccia', 'feminine', 'le docce', 'shower', 'Faccio la doccia la sera.', 'I shower in the evening.'],
    ['la sveglia', 'feminine', 'le sveglie', 'alarm clock', 'La sveglia suona alle sette.', 'The alarm goes off at seven.'],
    ['addormentarsi', 'reflexive verb', '—', 'to fall asleep', 'Mi addormento davanti alla TV.', 'I fall asleep in front of the TV.']
  ],
  construction: 'Reflexive pronoun + verb: mi lavo, ti vesti, si pettina. Negative: non + pronoun + verb (Non mi alzo). Time: alle + hour. Sequence: prima…, poi…, dopo…, alla fine…',
  patterns: [['Prima mi lavo, poi mi vesto.', 'First I wash, then I get dressed.'], ['A che ora ti svegli?', 'What time do you wake up?'], ['La domenica non ci alziamo presto.', 'On Sundays we don’t get up early.']],
  verb: ['Svegliarsi · present', 'mi sveglio, ti svegli, si sveglia, ci svegliamo, vi svegliate, si svegliano'],
  registers: [['Formal', 'A che ora si alza di solito, signora?', 'What time do you usually get up, madam?'], ['Informal', 'A che ora ti alzi domani?', 'What time are you getting up tomorrow?']],
  dialogue: [
    ['Intervistatore', 'Com’è la sua giornata tipica?', 'What is your typical day like?'],
    ['Fornaia', 'Mi sveglio alle tre di notte, perché faccio il pane.', 'I wake up at three at night, because I make bread.'],
    ['Intervistatore', 'Alle tre! E poi?', 'At three! And then?'],
    ['Fornaia', 'Mi lavo, mi vesto e alle tre e mezza sono in negozio.', 'I wash, get dressed and at half past three I’m in the shop.'],
    ['Intervistatore', 'E il pomeriggio si riposa?', 'And do you rest in the afternoon?'],
    ['Fornaia', 'Sì, dopo pranzo dormo un po’. La sera mi addormento alle nove.', 'Yes, after lunch I sleep a little. In the evening I fall asleep at nine.']
  ],
  reading: ['La mattina di Matteo è sempre di corsa. La sveglia suona alle sette, ma lui si alza alle sette e venti. Si fa la doccia in cinque minuti, si veste e beve un caffè in piedi. Alle otto meno un quarto prende l’autobus. La sera, però, si rilassa: cucina, legge e si addormenta tardi.', 'What time does Matteo actually get up, and how does he have his coffee?', 'At 7:20; standing up (in piedi).'],
  listening: ['Il sabato non mi sveglio presto. Mi alzo alle dieci, faccio colazione con calma e poi esco con il cane.', 'Listen. What time does the speaker get up on Saturdays, and what does she do after breakfast?', 'At ten; she goes out with the dog.'],
  speaking: 'Describe your morning routine in order, with times, using at least four reflexive verbs.',
  writing: ['Write about your typical weekday in six sentences, with times and sequence words.', 'Mi sveglio alle sei e mezza. Prima mi faccio la doccia, poi mi vesto. Faccio colazione alle sette. Esco di casa alle sette e mezza. La sera mi riposo sul divano. Alla fine mi addormento verso le undici.', 'Check: reflexive pronoun before the verb, alle + time, and sequence words prima / poi / alla fine.'],
  corrections: [
    ['Io sveglio alle sette.', 'Io mi sveglio alle sette.', 'Waking up yourself is reflexive: mi sveglio.'],
    ['Devo mi alzare presto.', 'Devo alzarmi presto. / Mi devo alzare presto.', 'With an infinitive, attach the pronoun to it or put it before the modal verb.']
  ],
  questions: [
    ['Why does the baker wake up at three?', ['To make bread', 'To catch a train', 'To walk the dog'], 0, 'Perché faccio il pane.'],
    ['When does the baker sleep a little?', ['After lunch', 'At midnight', 'At breakfast'], 0, 'Dopo pranzo dormo un po’.'],
    ['What time does Matteo take the bus?', ['7:20', '7:45', '8:15'], 1, 'Alle otto meno un quarto.'],
    ['What does Matteo do in the evening?', ['Goes to the gym', 'Cooks and reads', 'Works late'], 1, 'Cucina, legge e si addormenta tardi.'],
    ['Listen. What time does the speaker get up on Saturdays?', ['Seven', 'Nine', 'Ten'], 2, 'Mi alzo alle dieci.', 'listen'],
    ['Complete: Noi ___ alle sette. (alzarsi)', ['ci alziamo', 'si alziamo', 'alziamo'], 0, 'Noi: ci alziamo.'],
    ['Complete: Loro ___ in fretta. (vestirsi)', ['si vestono', 'vi vestite', 'si veste'], 0, 'Loro: si vestono.'],
    ['Complete: Tu a che ora ___? (svegliarsi)', ['ti svegli', 'si sveglia', 'mi sveglio'], 0, 'Tu: ti svegli.'],
    ['Which word means “then” in a sequence?', ['poi', 'prima', 'mai'], 0, 'Poi = then.'],
    ['Make it negative: Mi alzo presto.', ['Non mi alzo presto.', 'Mi non alzo presto.', 'Mi alzo non presto.'], 0, 'Non goes before the reflexive pronoun.']
  ]
};

expandedLessons[15] = {
  level: 'A1', title: 'Weather', focus: 'Describe the weather and plan around it.',
  objectives: ['Describe the weather with fa, c’è and weather verbs.', 'Understand a simple forecast.', 'Suggest plans based on the weather.'],
  explanation: [
    'Per il tempo si usa fare: fa caldo, fa freddo, fa bel tempo, fa brutto tempo. Con c’è si indica un fenomeno: c’è il sole, c’è vento, c’è nebbia. Alcuni verbi non hanno soggetto: piove, nevica, tira vento. Per chiedere: Che tempo fa? Per le previsioni: Domani piove (presente con valore di futuro).',
    'Use fa with temperature and general weather (fa caldo, fa freddo, fa bello), c’è / ci sono with things you see (c’è il sole, ci sono nuvole), and weather verbs with no subject (piove, nevica, grandina). Ask Che tempo fa? Temperatures: Ci sono 25 gradi. Note: Ho caldo (I feel hot) vs Fa caldo (it is hot).'
  ],
  pronunciation: ['Nevica is stressed on the first syllable: NE-vi-ka. Nebbia has a long bb: NEB-bya. Piove has two syllables: PYO-ve.', 'Che tempo fa? Piove, tira vento e fa freddo.'],
  words: [
    ['il tempo', 'masculine', '—', 'weather; time', 'Che tempo fa oggi?', 'What’s the weather like today?'],
    ['il sole', 'masculine', '—', 'sun', 'Oggi c’è il sole.', 'Today it’s sunny.'],
    ['la pioggia', 'feminine', 'le piogge', 'rain', 'Con questa pioggia resto a casa.', 'With this rain I’m staying at home.'],
    ['la nuvola', 'feminine', 'le nuvole', 'cloud', 'Ci sono molte nuvole.', 'There are a lot of clouds.'],
    ['il grado', 'masculine', 'i gradi', 'degree', 'Ci sono trenta gradi.', 'It’s thirty degrees.'],
    ['l’ombrello', 'masculine', 'gli ombrelli', 'umbrella', 'Prendi l’ombrello, piove!', 'Take the umbrella, it’s raining!']
  ],
  construction: 'Fa + caldo / freddo / bello / brutto. C’è + il sole / vento / nebbia; ci sono + nuvole / gradi. Weather verbs alone: piove, nevica. Plans: Se piove, + present (Se piove, andiamo al cinema).',
  patterns: [['Oggi fa bel tempo: andiamo al parco?', 'Today the weather is nice: shall we go to the park?'], ['A Milano c’è nebbia.', 'In Milan it’s foggy.'], ['Se nevica, restiamo a casa.', 'If it snows, we’ll stay at home.']],
  verb: ['Weather verbs', 'piove (it rains), nevica (it snows), grandina (it hails), tira vento (it’s windy) · fa caldo / freddo'],
  registers: [['Formal', 'Che tempo fa lì da voi, dottore?', 'What’s the weather like where you are, doctor?'], ['Informal', 'Che tempo fa a Londra? Piove?', 'What’s the weather like in London? Is it raining?']],
  dialogue: [
    ['Marco', 'Pronto, Giulia? Che tempo fa a Palermo?', 'Hello, Giulia? What’s the weather like in Palermo?'],
    ['Giulia', 'Fa caldo! Ci sono ventotto gradi e c’è il sole.', 'It’s hot! It’s twenty-eight degrees and sunny.'],
    ['Marco', 'Beata te! Qui a Torino piove e fa freddo.', 'Lucky you! Here in Turin it’s raining and cold.'],
    ['Giulia', 'Davvero? E domani?', 'Really? And tomorrow?'],
    ['Marco', 'Domani forse nevica in montagna.', 'Tomorrow it might snow in the mountains.'],
    ['Giulia', 'Allora vieni qui! Andiamo al mare.', 'Then come here! We’ll go to the seaside.']
  ],
  reading: ['Previsioni per domani. Al nord: nuvoloso al mattino, pioggia nel pomeriggio; temperature tra 8 e 12 gradi. Al centro: sole e vento forte sulla costa. Al sud: bel tempo, caldo, fino a 24 gradi. Nebbia in pianura la sera.', 'Where will it rain tomorrow, and what is the highest temperature in the south?', 'In the north in the afternoon; up to 24 degrees in the south.'],
  listening: ['Oggi a Firenze c’è il sole, ma tira vento. La temperatura massima è di quindici gradi. Stasera piove.', 'Listen. What will happen this evening, and what is the maximum temperature?', 'It will rain this evening; the maximum is fifteen degrees.'],
  speaking: 'Describe today’s weather where you are, then suggest a plan for tomorrow if it rains and if it is sunny.',
  writing: ['Write a message to a friend who is visiting your town: describe the weather this week and what to pack.', 'Ciao Kate! Questa settimana fa freddo: ci sono 5 gradi e piove spesso. Porta un ombrello e un cappotto pesante. Forse nel fine settimana c’è il sole!', 'Check: fa for temperature, c’è for sun or wind, weather verbs without a subject, and practical advice.'],
  corrections: [
    ['È freddo oggi.', 'Fa freddo oggi.', 'Weather temperature uses fare: fa freddo.'],
    ['Ho freddo fuori, la temperatura è bassa.', 'Fa freddo fuori, la temperatura è bassa.', 'Ho freddo describes how you feel; fa freddo describes the weather.']
  ],
  questions: [
    ['What’s the weather like in Palermo?', ['Hot and sunny', 'Rainy and cold', 'Windy'], 0, 'Fa caldo… c’è il sole.'],
    ['How many degrees are there in Palermo?', ['18', '28', '38'], 1, 'Ventotto gradi.'],
    ['What might happen tomorrow in the mountains near Turin?', ['Rain', 'Snow', 'Fog'], 1, 'Domani forse nevica in montagna.'],
    ['In the forecast, where will it be windy?', ['On the central coast', 'In the north', 'In the south'], 0, 'Al centro: sole e vento forte sulla costa.'],
    ['Listen. What’s the weather like in Florence today?', ['Sunny but windy', 'Foggy', 'Snowy'], 0, 'C’è il sole, ma tira vento.', 'listen'],
    ['Complete: D’estate ___ caldo.', ['è', 'fa', 'c’è'], 1, 'Fa caldo.'],
    ['Complete: Oggi ___ nebbia.', ['fa', 'c’è', 'è'], 1, 'C’è nebbia.'],
    ['Which sentence means “It’s snowing”?', ['Nevica.', 'Fa neve.', 'È neve.'], 0, 'Nevicare: nevica.'],
    ['Ask about the weather.', ['Che tempo fa?', 'Che tempo è?', 'Come tempo fa?'], 0, 'Che tempo fa? is the fixed question.'],
    ['What do you take when it rains?', ['l’ombrello', 'gli occhiali da sole', 'il costume'], 0, 'L’ombrello = umbrella.']
  ]
};

expandedLessons[16] = {
  level: 'A1', title: 'Health', focus: 'Body parts, saying what hurts, and visiting the doctor or pharmacy.',
  objectives: ['Name common body parts.', 'Say what hurts with ho mal di and mi fa male.', 'Ask for help at a pharmacy.'],
  explanation: [
    'Per dire che una parte del corpo fa male usi ho mal di + nome senza articolo (ho mal di testa, ho mal di denti) oppure mi fa male + singolare e mi fanno male + plurale (mi fa male la gamba, mi fanno male i piedi). Per i sintomi: ho la febbre, ho la tosse, ho il raffreddore. Per dire come stai: sto bene, sto male, sto meglio.',
    'Use ho mal di + body part (no article) for common pains: mal di testa, mal di gola, mal di schiena. Or use mi fa male + singular / mi fanno male + plural, with the article. Symptoms take avere + article: ho la febbre, ho la tosse. Some body parts have irregular plurals: la mano → le mani, il braccio → le braccia, il ginocchio → le ginocchia.'
  ],
  pronunciation: ['Gola has an open o; schiena starts with sk: SKYE-na. Ginocchio has a long cch: ji-NOK-kyo. Tosse has a long ss.', 'Ho mal di gola, la tosse e mi fa male la schiena.'],
  words: [
    ['la testa', 'feminine', 'le teste', 'head', 'Ho mal di testa da stamattina.', 'I’ve had a headache since this morning.'],
    ['la gola', 'feminine', 'le gole', 'throat', 'Mi fa male la gola.', 'My throat hurts.'],
    ['la schiena', 'feminine', 'le schiene', 'back', 'Ho mal di schiena dopo la palestra.', 'I have backache after the gym.'],
    ['la mano', 'feminine', 'le mani', 'hand', 'Lavati le mani!', 'Wash your hands!'],
    ['la febbre', 'feminine', 'le febbri', 'fever, temperature', 'Il bambino ha la febbre alta.', 'The child has a high temperature.'],
    ['la farmacia', 'feminine', 'le farmacie', 'pharmacy', 'La farmacia di turno è in piazza.', 'The duty pharmacy is in the square.']
  ],
  construction: 'Ho mal di + body part (no article). Mi fa male + la/il + singular; mi fanno male + i/le + plural. Ho + la febbre / la tosse / il raffreddore. Ask: Che cosa ha? / Cosa ti fa male? Request: Ha qualcosa per + il mal di gola?',
  patterns: [['Ha qualcosa per il mal di testa?', 'Do you have something for a headache?'], ['Mi fanno male gli occhi.', 'My eyes hurt.'], ['Da quanto tempo ha la febbre?', 'How long have you had a temperature?']],
  verb: ['Stare · present (health)', 'sto, stai, sta, stiamo, state, stanno · Come stai? Sto meglio, grazie.'],
  registers: [['Formal', 'Che cosa si sente, signora? Dove le fa male?', 'How are you feeling, madam? Where does it hurt?'], ['Informal', 'Come stai? Ti fa ancora male la testa?', 'How are you? Does your head still hurt?']],
  dialogue: [
    ['Farmacista', 'Buongiorno, mi dica.', 'Good morning, how can I help?'],
    ['Cliente', 'Buongiorno. Ho mal di gola e un po’ di tosse.', 'Good morning. I have a sore throat and a bit of a cough.'],
    ['Farmacista', 'Ha anche la febbre?', 'Do you have a temperature as well?'],
    ['Cliente', 'No, la febbre no. Ma mi fa male la testa.', 'No, no temperature. But my head hurts.'],
    ['Farmacista', 'Allora prenda queste pastiglie tre volte al giorno. Se non sta meglio fra tre giorni, vada dal medico.', 'Then take these lozenges three times a day. If you don’t feel better in three days, go to the doctor.'],
    ['Cliente', 'Grazie mille. Quanto le devo?', 'Thank you very much. How much do I owe you?']
  ],
  reading: ['Avviso dello studio medico. Il dottor Bassi riceve dal lunedì al venerdì, dalle 9 alle 12. Per le visite è necessario prendere appuntamento per telefono. Se hai la febbre alta, non venire in studio: chiama e il medico viene a casa. Il sabato e la domenica chiama la guardia medica.', 'What should you do if you have a high temperature, and whom do you call at the weekend?', 'Don’t go to the surgery: phone and the doctor comes to your home. At weekends call the guardia medica (out-of-hours service).'],
  listening: ['Mi sono fatto male giocando a calcio. Mi fa male il ginocchio e non posso camminare bene.', 'Listen. What hurts, and how did it happen?', 'His knee; he hurt it playing football.'],
  speaking: 'Role-play a pharmacy visit: describe two symptoms, answer a question about fever, and ask the price.',
  writing: ['Write a message to your teacher or manager saying you are ill today and can’t come.', 'Buongiorno, oggi sto male: ho la febbre e mal di gola. Purtroppo non posso venire. Spero di stare meglio domani. Cordiali saluti, Ana.', 'Check: sto male, ho + symptom, ho mal di without article, and a polite opening and closing.'],
  corrections: [
    ['Ho male alla testa di.', 'Ho mal di testa. / Mi fa male la testa.', 'Use the fixed pattern ho mal di + body part, or mi fa male.'],
    ['Mi fa male i piedi.', 'Mi fanno male i piedi.', 'Plural subject: fanno.']
  ],
  questions: [
    ['What symptoms does the customer have?', ['Sore throat and cough', 'Fever and backache', 'Stomach ache'], 0, 'Mal di gola e un po’ di tosse.'],
    ['How often should he take the lozenges?', ['Once a day', 'Twice a day', 'Three times a day'], 2, 'Tre volte al giorno.'],
    ['When should he see the doctor?', ['Immediately', 'If he isn’t better in three days', 'Next week'], 1, 'Se non sta meglio fra tre giorni.'],
    ['When does Dr Bassi see patients?', ['Monday to Friday mornings', 'Every afternoon', 'Weekends only'], 0, 'Dal lunedì al venerdì, dalle 9 alle 12.'],
    ['Listen. What part of the body hurts?', ['The ankle', 'The knee', 'The back'], 1, 'Mi fa male il ginocchio.', 'listen'],
    ['Complete: Ho mal ___ denti.', ['di', 'ai', 'il'], 0, 'Fixed pattern: mal di denti.'],
    ['Complete: Mi ___ male le gambe.', ['fa', 'fanno', 'fai'], 1, 'Plural: fanno.'],
    ['Plural of la mano?', ['le mane', 'le mani', 'i mani'], 1, 'Irregular: le mani (still feminine).'],
    ['Plural of il braccio?', ['i bracci', 'le braccia', 'le braccie'], 1, 'Body part with irregular plural: le braccia.'],
    ['Ask a friend how they are feeling.', ['Come sta?', 'Come stai?', 'Che cosa ha?'], 1, 'Informal: Come stai?']
  ]
};

expandedLessons[17] = {
  level: 'A1', title: 'Home', focus: 'Rooms, furniture and describing where you live.',
  objectives: ['Name rooms and common furniture.', 'Describe a flat with numbers, size and position.', 'Ask about a flat to rent.'],
  explanation: [
    'Per descrivere la casa usi i nomi delle stanze (la cucina, il soggiorno, la camera da letto, il bagno) e dici quante stanze ci sono: è un trilocale, ha due camere. Per la posizione dei mobili usi accanto a, davanti a, dietro, sopra, sotto, in fondo a. Il piano si dice con il numero ordinale: abito al secondo piano.',
    'Describe a home with the names of rooms and furniture. Italians count rooms: un monolocale (studio), un bilocale (two rooms), un trilocale (three rooms). Floors use ordinal numbers: al pianterreno (ground floor), al primo piano. Position: accanto al divano (next to), davanti alla finestra (in front of), sopra il tavolo (on/above), sotto il letto (under), in fondo al corridoio (at the end of).'
  ],
  pronunciation: ['Soggiorno has a long gg: sod-JOR-no. Armadio is stressed on ma: ar-MA-dyo. Scrivania starts with sk and is stressed on ni: skri-va-NEE-a.', 'In soggiorno c’è un divano, in camera c’è un armadio.'],
  words: [
    ['il soggiorno', 'masculine', 'i soggiorni', 'living room', 'Guardiamo la TV in soggiorno.', 'We watch TV in the living room.'],
    ['la camera da letto', 'feminine', 'le camere da letto', 'bedroom', 'La camera da letto è luminosa.', 'The bedroom is bright.'],
    ['il divano', 'masculine', 'i divani', 'sofa', 'Il gatto dorme sul divano.', 'The cat sleeps on the sofa.'],
    ['l’armadio', 'masculine', 'gli armadi', 'wardrobe', 'L’armadio è troppo piccolo.', 'The wardrobe is too small.'],
    ['il piano', 'masculine', 'i piani', 'floor, storey', 'Abito al quarto piano senza ascensore.', 'I live on the fourth floor without a lift.'],
    ['l’affitto', 'masculine', 'gli affitti', 'rent', 'L’affitto è di 700 euro al mese.', 'The rent is 700 euros a month.']
  ],
  construction: 'La casa ha + number + stanze / camere. Abito al + ordinal + piano. Position: accanto a, davanti a, in fondo a + article (accanto al letto). Questions about renting: Quant’è l’affitto? Le spese sono incluse? È arredato?',
  patterns: [['È un bilocale al terzo piano.', 'It’s a two-room flat on the third floor.'], ['La scrivania è davanti alla finestra.', 'The desk is in front of the window.'], ['L’appartamento è arredato?', 'Is the flat furnished?']],
  verb: ['Affittare · present', 'affitto, affitti, affitta, affittiamo, affittate, affittano'],
  registers: [['Formal', 'Buongiorno, chiamo per l’appartamento in affitto. È ancora libero?', 'Good morning, I’m calling about the flat for rent. Is it still available?'], ['Informal', 'Com’è la tua nuova casa?', 'What’s your new home like?']],
  dialogue: [
    ['Agente', 'Ecco il soggiorno. È molto luminoso, vero?', 'Here’s the living room. It’s very bright, isn’t it?'],
    ['Kim', 'Sì, è bello. Quante camere da letto ci sono?', 'Yes, it’s nice. How many bedrooms are there?'],
    ['Agente', 'Due: una grande con l’armadio a muro e una piccola.', 'Two: a big one with a built-in wardrobe and a small one.'],
    ['Kim', 'E il bagno?', 'And the bathroom?'],
    ['Agente', 'È in fondo al corridoio, con la doccia e la lavatrice.', 'It’s at the end of the corridor, with a shower and a washing machine.'],
    ['Kim', 'Quant’è l’affitto? Le spese sono incluse?', 'How much is the rent? Are the bills included?']
  ],
  reading: ['Affittasi trilocale arredato in zona universitaria, al secondo piano con ascensore. Cucina abitabile, soggiorno, due camere da letto e un bagno con vasca. Balcone sul cortile. Affitto: 850 euro al mese, spese escluse. Libero da settembre. No animali.', 'Is the flat furnished, and are pets allowed?', 'Yes, it is furnished (arredato); no, pets are not allowed.'],
  listening: ['La mia camera è piccola ma comoda. Il letto è accanto alla finestra e la scrivania è davanti all’armadio.', 'Listen. Where is the bed, and where is the desk?', 'The bed is next to the window; the desk is in front of the wardrobe.'],
  speaking: 'Describe your home: what kind of flat or house, which floor, the rooms and where two pieces of furniture are.',
  writing: ['Write a short ad to rent your room or flat to a student.', 'Affitto camera singola in appartamento con due studentesse, al primo piano. La camera ha un letto, una scrivania e un armadio. Cucina e bagno in comune. 400 euro al mese, spese incluse.', 'Check: room and furniture vocabulary, al + ordinal + piano, the rent with al mese, and what is included.'],
  corrections: [
    ['Abito in secondo piano.', 'Abito al secondo piano.', 'Floors take al.'],
    ['La lampada è accanto il letto.', 'La lampada è accanto al letto.', 'Accanto needs a: accanto al letto.']
  ],
  questions: [
    ['How many bedrooms does the flat in the dialogue have?', ['One', 'Two', 'Three'], 1, 'Due: una grande e una piccola.'],
    ['Where is the bathroom?', ['Next to the kitchen', 'At the end of the corridor', 'On the first floor'], 1, 'In fondo al corridoio.'],
    ['Which floor is the flat in the ad on?', ['Ground', 'First', 'Second'], 2, 'Al secondo piano.'],
    ['How much is the rent in the ad?', ['€700', '€850', '€400'], 1, '850 euro al mese, spese escluse.'],
    ['Listen. Where is the speaker’s bed?', ['Next to the window', 'Next to the door', 'Under the window'], 0, 'Il letto è accanto alla finestra.', 'listen'],
    ['Complete: Il tappeto è ___ tavolo. (under)', ['sotto il', 'sopra il', 'davanti'], 0, 'Sotto = under.'],
    ['What is un bilocale?', ['A two-room flat', 'A two-floor house', 'A shared room'], 0, 'Bi- = two rooms.'],
    ['Ask if the flat is furnished.', ['È arredato?', 'È affittato?', 'È luminoso?'], 0, 'Arredato = furnished.'],
    ['Plural of l’armadio?', ['gli armadi', 'le armadie', 'gli armadii'], 0, '-io → -i: gli armadi.'],
    ['Complete: Noi ___ un appartamento in centro. (affittare)', ['affittiamo', 'affittano', 'affittamo'], 0, 'Noi: affittiamo.']
  ]
};

expandedLessons[18] = {
  level: 'A1', title: 'Work', focus: 'Jobs, workplaces and talking about what you do.',
  objectives: ['Say your job with faccio il/la… and sono….', 'Describe where and when you work.', 'Ask others about their work formally and informally.'],
  explanation: [
    'Per la professione si dice faccio il / la + mestiere (faccio l’infermiera) oppure sono + mestiere senza articolo (sono infermiera). Per il posto di lavoro: lavoro in un ufficio, in banca, in ospedale, da casa, per un’azienda. Molti nomi di professione hanno forma maschile e femminile: il cameriere / la cameriera, l’infermiere / l’infermiera.',
    'State your job with sono + job (no article) or faccio il/la + job. Ask Che lavoro fai? / Che lavoro fa? Say where: lavoro in ufficio, in un negozio, da casa, per una ditta. Many job nouns change for gender: il commesso / la commessa, il cuoco / la cuoca. Some end in -ista for both: il / la giornalista.'
  ],
  pronunciation: ['Ingegnere uses gn (like ny in canyon): in-je-NYE-re. Cameriere is stressed on rie: ka-me-RYE-re. Azienda has a voiced z: a-DZYEN-da.', 'Sono ingegnere e lavoro per un’azienda di Torino.'],
  words: [
    ['il lavoro', 'masculine', 'i lavori', 'work, job', 'Il mio lavoro è interessante.', 'My job is interesting.'],
    ['l’azienda', 'feminine', 'le aziende', 'company', 'Lavoro per un’azienda tedesca.', 'I work for a German company.'],
    ['il collega', 'masculine', 'i colleghi', 'colleague (male)', 'I miei colleghi sono simpatici.', 'My colleagues are nice.'],
    ['l’infermiera', 'feminine', 'le infermiere', 'nurse (female)', 'Mia sorella fa l’infermiera.', 'My sister is a nurse.'],
    ['lo stipendio', 'masculine', 'gli stipendi', 'salary', 'Lo stipendio arriva il 27.', 'The salary arrives on the 27th.'],
    ['il turno', 'masculine', 'i turni', 'shift', 'Questa settimana faccio il turno di notte.', 'This week I’m on the night shift.']
  ],
  construction: 'Sono + job (Sono cuoco). Faccio il / la / l’ + job (Faccio il cuoco). Lavoro in + place / per + company / da + time (Lavoro qui da tre anni). Question: Che lavoro fai? Dove lavori? Ti piace il tuo lavoro?',
  patterns: [['Faccio il commesso in un negozio di scarpe.', 'I’m a shop assistant in a shoe shop.'], ['Lavoro da casa due giorni alla settimana.', 'I work from home two days a week.'], ['Lavoro qui da cinque anni.', 'I’ve worked here for five years.']],
  verb: ['Lavorare · present', 'lavoro, lavori, lavora, lavoriamo, lavorate, lavorano'],
  registers: [['Formal', 'Che lavoro fa, se posso chiedere?', 'What do you do for a living, if I may ask?'], ['Informal', 'Che lavoro fai? Ti piace?', 'What do you do? Do you like it?']],
  dialogue: [
    ['Ugo', 'Allora, Rita, che lavoro fai?', 'So, Rita, what do you do?'],
    ['Rita', 'Sono infermiera all’ospedale San Paolo.', 'I’m a nurse at San Paolo hospital.'],
    ['Ugo', 'Fai anche i turni di notte?', 'Do you do night shifts too?'],
    ['Rita', 'Sì, una settimana al mese. E tu?', 'Yes, one week a month. And you?'],
    ['Ugo', 'Io faccio il programmatore per un’azienda di Bologna, ma lavoro da casa.', 'I’m a programmer for a company in Bologna, but I work from home.'],
    ['Rita', 'Che fortuna! Niente traffico la mattina.', 'Lucky you! No traffic in the morning.']
  ],
  reading: ['Cercasi cameriere o cameriera per ristorante in centro. Orario: dal martedì alla domenica, dalle 18 alle 23. È necessario parlare italiano e inglese. Esperienza minima di un anno. Stipendio: 1.300 euro al mese. Inviare il curriculum via email al ristorante.', 'What are the working hours, and which languages are required?', 'Tuesday to Sunday, 6 p.m. to 11 p.m.; Italian and English.'],
  listening: ['Faccio la giornalista da dieci anni. Lavoro in redazione la mattina e il pomeriggio faccio le interviste in città.', 'Listen. How long has she been a journalist, and what does she do in the afternoon?', 'Ten years; she does interviews around the city.'],
  speaking: 'Say what you do (or want to do), where, your hours, and one thing you like and one you don’t like about it.',
  writing: ['Write a short introduction for a work networking site: job, company type, years of experience and languages.', 'Mi chiamo Nadia e sono contabile. Lavoro per un’azienda di trasporti a Verona da quattro anni. Parlo italiano, inglese e arabo. Mi piace lavorare in squadra.', 'Check: sono + job without article, lavoro per/in, da + time for duration, and correct gender of the job noun.'],
  corrections: [
    ['Sono un infermiere.', 'Sono infermiere.', 'After sono, the job usually has no article.'],
    ['Lavoro qui per tre anni.', 'Lavoro qui da tre anni.', 'Use da + time for something still going on.']
  ],
  questions: [
    ['Where does Rita work?', ['In a school', 'In a hospital', 'In a restaurant'], 1, 'All’ospedale San Paolo.'],
    ['How often does Rita work nights?', ['Every week', 'One week a month', 'Never'], 1, 'Una settimana al mese.'],
    ['Where does Ugo work?', ['In Bologna', 'From home', 'In an office downtown'], 1, 'Lavoro da casa.'],
    ['How much experience does the restaurant require?', ['None', 'At least one year', 'Five years'], 1, 'Esperienza minima di un anno.'],
    ['Listen. What does the journalist do in the morning?', ['Interviews', 'Works in the newsroom', 'Travels'], 1, 'Lavoro in redazione la mattina.', 'listen'],
    ['Complete: Mio padre ___ il medico.', ['fa', 'è', 'lavora'], 0, 'Fare il + job.'],
    ['Complete: Mia madre è ___. (cook)', ['cuoco', 'cuoca', 'la cuoca'], 1, 'Feminine, no article after è.'],
    ['Plural of il collega?', ['i collegi', 'i colleghi', 'le colleghe'], 1, '-ga → -ghi in the masculine plural.'],
    ['Ask a customer politely what their job is.', ['Che lavoro fai?', 'Che lavoro fa?', 'Cosa lavori?'], 1, 'Formal: fa.'],
    ['Complete: Loro ___ in una fabbrica.', ['lavorano', 'lavorono', 'lavoriamo'], 0, '-are verb: lavorano.']
  ]
};

expandedLessons[19] = {
  level: 'A1', title: 'Transport', focus: 'Means of transport, buying a bus ticket and getting around a city.',
  objectives: ['Say how you travel with in and a.', 'Ask about buses, stops and tickets.', 'Understand simple transport information.'],
  explanation: [
    'Con i mezzi di trasporto si usa in senza articolo: in autobus, in treno, in macchina, in bici, in metro, in aereo. Si dice però a piedi e a cavallo. Il biglietto dell’autobus si compra spesso in tabaccheria o con l’app e si deve convalidare (timbrare) quando sali. Per chiedere: Quale autobus va in centro? Dov’è la fermata?',
    'Use in + vehicle without the article: in autobus, in tram, in macchina. Exceptions: a piedi (on foot), a cavallo. In many Italian cities you buy bus tickets at a tabaccheria or with an app, then validate (convalidare / timbrare) them on board. Ask: Quale autobus va a…? Dove devo scendere? Ogni quanto passa?'
  ],
  pronunciation: ['Fermata is stressed on ma: fer-MA-ta. Tabaccheria has a hard ch and stress on ri: ta-bak-ke-REE-a. Metropolitana: me-tro-po-li-TA-na.', 'Scusi, dov’è la fermata dell’autobus?'],
  words: [
    ['l’autobus', 'masculine', 'gli autobus', 'bus', 'L’autobus passa ogni dieci minuti.', 'The bus comes every ten minutes.'],
    ['la fermata', 'feminine', 'le fermate', 'stop', 'Scendo alla prossima fermata.', 'I’m getting off at the next stop.'],
    ['la metro', 'feminine', 'le metro', 'underground, metro', 'Vado al lavoro in metro.', 'I go to work by metro.'],
    ['la bici', 'feminine', 'le bici', 'bike', 'In bici ci metto un quarto d’ora.', 'By bike it takes me a quarter of an hour.'],
    ['l’abbonamento', 'masculine', 'gli abbonamenti', 'season ticket, pass', 'Ho l’abbonamento mensile.', 'I have a monthly pass.'],
    ['scendere', 'verb', '—', 'to get off', 'Dove devo scendere per il museo?', 'Where do I get off for the museum?']
  ],
  construction: 'Vado + in + vehicle (in autobus) / a piedi. Ci metto + time (Ci metto venti minuti). Quale autobus va a / in + place? Ogni quanto passa? Dove devo scendere? Devo cambiare?',
  patterns: [['Quale autobus va alla stazione?', 'Which bus goes to the station?'], ['Ci metto mezz’ora in macchina.', 'It takes me half an hour by car.'], ['Deve scendere alla terza fermata.', 'You need to get off at the third stop.']],
  verb: ['Prendere · present', 'prendo, prendi, prende, prendiamo, prendete, prendono · Prendo il 12.'],
  registers: [['Formal', 'Scusi, per piazza Dante devo cambiare?', 'Excuse me, do I need to change for Piazza Dante?'], ['Informal', 'Come vai a scuola? In bici?', 'How do you go to school? By bike?']],
  dialogue: [
    ['Turista', 'Scusi, quale autobus va al museo?', 'Excuse me, which bus goes to the museum?'],
    ['Signore', 'Il 64. La fermata è lì, davanti alla farmacia.', 'The 64. The stop is there, in front of the pharmacy.'],
    ['Turista', 'Dove compro il biglietto?', 'Where do I buy the ticket?'],
    ['Signore', 'In tabaccheria o con l’app. Poi lo convalida sull’autobus.', 'At the tobacconist’s or with the app. Then you validate it on the bus.'],
    ['Turista', 'Ogni quanto passa?', 'How often does it come?'],
    ['Signore', 'Ogni quindici minuti. Scenda alla quinta fermata.', 'Every fifteen minutes. Get off at the fifth stop.']
  ],
  reading: ['Informazioni per i passeggeri. Il biglietto ordinario costa 1,50 euro e vale 90 minuti su autobus, tram e metro. Il biglietto deve essere convalidato all’inizio del viaggio. Chi viaggia senza biglietto paga una multa di 60 euro. L’abbonamento mensile per studenti costa 22 euro.', 'How long is a ticket valid, and what happens if you travel without one?', '90 minutes; you pay a 60-euro fine.'],
  listening: ['Io vado al lavoro in metro, ci metto venti minuti. Il fine settimana invece vado in centro a piedi.', 'Listen. How does the speaker get to work and how long does it take?', 'By metro; twenty minutes.'],
  speaking: 'Explain how you get to work or school: means of transport, how long it takes, and whether you need to change.',
  writing: ['Write directions by public transport for a friend coming from the station to your home.', 'Dalla stazione prendi la metro, linea A, e scendi a Flaminio. Poi prendi il tram 2 e scendi alla quarta fermata. Ci metti circa trenta minuti. Il biglietto costa 1,50 euro.', 'Check: prendere + line, scendere a + stop, ci metti + time, and in + vehicle where used.'],
  corrections: [
    ['Vado al lavoro con la bici ogni giorno, in piedi la domenica.', 'Vado al lavoro in bici ogni giorno, a piedi la domenica.', 'Routine travel uses in + vehicle; on foot is always a piedi.'],
    ['Prendo il treno a Firenze e scendo in Pisa.', 'Prendo il treno a Firenze e scendo a Pisa.', 'Scendere a + city or stop.']
  ],
  questions: [
    ['Which bus goes to the museum?', ['The 46', 'The 64', 'The 14'], 1, 'The man says: Il 64.'],
    ['Where is the bus stop?', ['In front of the pharmacy', 'Next to the museum', 'At the station'], 0, 'Davanti alla farmacia.'],
    ['How often does the bus come?', ['Every 5 minutes', 'Every 15 minutes', 'Every hour'], 1, 'Ogni quindici minuti.'],
    ['How much is the student monthly pass?', ['€1.50', '€22', '€60'], 1, 'L’abbonamento mensile per studenti costa 22 euro.'],
    ['Listen. How does the speaker go to the centre at weekends?', ['By metro', 'By bus', 'On foot'], 2, 'Vado in centro a piedi.', 'listen'],
    ['Complete: Vado a Roma ___ treno.', ['in', 'con il', 'a'], 0, 'In + vehicle.'],
    ['Complete: Ci ___ dieci minuti. (I take)', ['metto', 'prendo', 'faccio'], 0, 'Metterci = take (time).'],
    ['What do you do to a ticket on board?', ['Convalidarlo', 'Venderlo', 'Scriverlo'], 0, 'You validate it.'],
    ['Ask politely where to get off for the station.', ['Dove devo scendere per la stazione?', 'Dove scendi tu?', 'Quando parte la stazione?'], 0, 'Dove devo scendere per…?'],
    ['Complete: Noi ___ l’autobus delle otto. (prendere)', ['prendiamo', 'prendono', 'prendete'], 0, 'Noi: prendiamo.']
  ]
};

expandedLessons[86] = {
  level: 'A1', title: 'Subject pronouns', focus: 'io, tu, lui, lei, noi, voi, loro — and when to leave them out.',
  objectives: ['Know the six subject pronouns.', 'Understand why Italian usually omits the subject pronoun.', 'Use pronouns for contrast and emphasis.'],
  explanation: [
    'I pronomi soggetto sono io, tu, lui, lei, Lei (formale), noi, voi, loro. In italiano di solito non si usano, perché la desinenza del verbo indica già la persona: Parlo spagnolo (= io parlo). Si usano per contrasto (Io lavoro, tu dormi!), per enfasi (Pago io!) o quando la persona non è chiara (Lui è di Roma, lei è di Bari).',
    'Italian verb endings already show who is acting, so subject pronouns are normally dropped: Abito a Milano, not usually Io abito a Milano. Use them to contrast two people, to stress who does something (Ci penso io = I’ll take care of it), after anche (anche io / anch’io), or to separate lui and lei, who share the same verb form. Note: io is never capitalised unless it starts a sentence.'
  ],
  pronunciation: ['Io has two syllables: EE-o. Lui is one gliding syllable: lwee. Loro has two open o sounds: LO-ro.', 'Io studio, tu lavori, lui cucina e lei canta.'],
  words: [
    ['io', 'pronoun', '—', 'I', 'Io sono di Lima, e tu?', 'I’m from Lima, and you?'],
    ['tu', 'pronoun', '—', 'you (informal singular)', 'Tu cosa prendi?', 'What are you having?'],
    ['lui / lei', 'pronoun', '—', 'he / she', 'Lui è medico, lei è avvocata.', 'He is a doctor, she is a lawyer.'],
    ['noi', 'pronoun', '—', 'we', 'Noi partiamo domani.', 'We leave tomorrow.'],
    ['voi', 'pronoun', '—', 'you (plural)', 'Voi venite alla festa?', 'Are you (all) coming to the party?'],
    ['loro', 'pronoun', '—', 'they', 'Loro abitano in campagna.', 'They live in the countryside.']
  ],
  construction: 'Normal sentence: verb without pronoun (Studio inglese). Contrast: pronoun + verb, pronoun + verb (Io cucino, tu lavi i piatti). Emphasis: verb + pronoun at the end (Pago io). Also: anch’io, neanche io, e tu?',
  patterns: [['Io prendo un caffè, e tu?', 'I’ll have a coffee, and you?'], ['Offro io stasera!', 'It’s on me tonight!'], ['Anch’io sono stanco.', 'I’m tired too.']],
  verb: ['Essere with pronouns', 'io sono, tu sei, lui/lei/Lei è, noi siamo, voi siete, loro sono'],
  registers: [['Formal', 'E Lei, signora, di dov’è?', 'And you, madam, where are you from?'], ['Informal', 'Io sono di Napoli. E tu?', 'I’m from Naples. And you?']],
  dialogue: [
    ['Cameriere', 'Allora, cosa prendete?', 'So, what are you having?'],
    ['Bea', 'Io prendo una pizza margherita.', 'I’ll have a margherita pizza.'],
    ['Teo', 'Anch’io. E una birra.', 'Me too. And a beer.'],
    ['Cameriere', 'E per lei, signorina?', 'And for you, miss?'],
    ['Lia', 'Io invece prendo un’insalata. Loro hanno più fame di me!', 'I’ll have a salad instead. They’re hungrier than me!'],
    ['Teo', 'Stasera pago io, ragazze.', 'Tonight I’m paying, girls.']
  ],
  reading: ['Nella mia famiglia siamo in quattro. Io lavoro in un museo, mio marito fa il cuoco. Lui cucina benissimo, io no! I nostri figli sono gemelli, ma sono molto diversi: lui ama lo sport, lei preferisce leggere. Noi la domenica andiamo sempre al lago, e voi?', 'Who cooks well in the family, and how are the twins different?', 'The husband (lui); the boy loves sport, the girl prefers reading.'],
  listening: ['Noi andiamo al cinema stasera. Voi venite? Loro non possono, hanno un esame domani.', 'Listen. Who can’t come, and why?', 'They (loro) can’t come because they have an exam tomorrow.'],
  speaking: 'Introduce yourself and two other people, using pronouns only where you contrast or stress someone.',
  writing: ['Write four sentences comparing what you and a friend or partner do, using pronouns for contrast.', 'Io mi alzo presto, lei dorme fino alle nove. Io bevo il tè, lei beve il caffè. Lei ama il mare, io preferisco la montagna. Il sabato però noi facciamo sempre colazione insieme.', 'Check: pronouns only where there is contrast, correct verb endings, and no capital I for io.'],
  corrections: [
    ['Io mi chiamo Ana. Io sono spagnola. Io abito a Roma.', 'Mi chiamo Ana. Sono spagnola. Abito a Roma.', 'Repeating io sounds heavy; the verb ending already shows the subject.'],
    ['Anche me sono stanco.', 'Anch’io sono stanco.', 'After anche, as a subject, use io (anch’io).']
  ],
  questions: [
    ['Who orders a salad?', ['Bea', 'Teo', 'Lia'], 2, 'Lia: Io invece prendo un’insalata.'],
    ['What does Teo order?', ['A pizza and a beer', 'A salad', 'Only a beer'], 0, 'Anch’io (a pizza). E una birra.'],
    ['Who pays tonight?', ['Lia', 'Teo', 'The waiter'], 1, 'Stasera pago io, says Teo.'],
    ['In the reading, what is the husband’s job?', ['Cook', 'Museum guide', 'Teacher'], 0, 'Mio marito fa il cuoco.'],
    ['Listen. Where are the speakers going tonight?', ['To the cinema', 'To an exam', 'To the theatre'], 0, 'Noi andiamo al cinema stasera.', 'listen'],
    ['Which pronoun matches siamo?', ['voi', 'noi', 'loro'], 1, 'Noi siamo.'],
    ['Which pronoun matches avete?', ['voi', 'loro', 'tu'], 0, 'Voi avete.'],
    ['Why do Italians usually omit io?', ['The verb ending shows the person', 'It is rude', 'It is only written'], 0, 'Parlo already means I speak.'],
    ['Say “I’m paying!” with emphasis.', ['Pago io!', 'Io pago!', 'Pago me!'], 0, 'Putting io after the verb stresses it.'],
    ['Say “Me too” as a subject.', ['Anche me.', 'Anch’io.', 'Io anche.'], 1, 'Anch’io.']
  ]
};

expandedLessons[87] = {
  level: 'A1', title: 'Formal Lei', focus: 'When and how to use the formal you.',
  objectives: ['Recognise when to use Lei instead of tu.', 'Conjugate verbs in the Lei form (third person singular).', 'Use formal greetings, titles and requests.'],
  explanation: [
    'Con persone che non conosci, con gli anziani e in situazioni di lavoro o di servizio si usa il Lei: Come si chiama? Di dov’è? Il verbo è alla terza persona singolare, anche se parli a un uomo. I possessivi diventano suo e i pronomi La/Le: La ringrazio, Le piace? Con il Lei si usano signore, signora, dottore e buongiorno / arrivederci.',
    'Use Lei (often capitalised in writing) with strangers, older people, officials and in shops or offices. The verb uses the third-person singular, whatever the person’s gender: Lei è molto gentile, signor Rossi. Formal possessive: suo; object pronouns La / Le. Titles drop the final -e before a name: signore → signor Bianchi, dottore → dottor Neri. Switch to tu only when invited: Diamoci del tu!'
  ],
  pronunciation: ['Scusi (formal) vs scusa (informal): only the last vowel changes. Arrivederci is stressed on der: ar-ri-ve-DER-chi. Prego has an open e.', 'Scusi, signora, Lei è la dottoressa Neri?'],
  words: [
    ['il signore', 'masculine', 'i signori', 'gentleman, Mr', 'Buongiorno, signor Ferri.', 'Good morning, Mr Ferri.'],
    ['la signora', 'feminine', 'le signore', 'lady, Mrs, Ms', 'Prego, signora, si accomodi.', 'Please, madam, take a seat.'],
    ['il dottore', 'masculine', 'i dottori', 'doctor; graduate', 'Il dottor Neri è in riunione.', 'Dr Neri is in a meeting.'],
    ['la dottoressa', 'feminine', 'le dottoresse', 'doctor (female)', 'La dottoressa La riceve subito.', 'The doctor will see you right away.'],
    ['accomodarsi', 'reflexive verb', '—', 'to take a seat, come in', 'Si accomodi pure.', 'Please, come in / take a seat.'],
    ['arrivederci', 'expression', '—', 'goodbye', 'Grazie e arrivederci!', 'Thank you and goodbye!']
  ],
  construction: 'Lei + third-person verb: (Lei) parla italiano? Formal imperative for requests: Scusi, Senta, Prego, Si accomodi. Possessive: il suo nome. Pronouns: La ringrazio, Le dispiace? Title + surname: signor / dottor / professor + surname.',
  patterns: [['Senta, scusi, è libero questo posto?', 'Excuse me, is this seat free?'], ['Le dispiace chiudere la finestra?', 'Would you mind closing the window?'], ['Possiamo darci del tu?', 'Can we use tu with each other?']],
  verb: ['Lei forms of common verbs', 'è, ha, parla, vuole, può, viene, si chiama · Come sta? Che cosa desidera?'],
  registers: [['Formal', 'Buonasera, signora. Come sta?', 'Good evening, madam. How are you?'], ['Informal', 'Ciao, Giulia! Come stai?', 'Hi, Giulia! How are you?']],
  dialogue: [
    ['Impiegata', 'Buongiorno. Si accomodi, prego.', 'Good morning. Please take a seat.'],
    ['Sig. Kumar', 'Grazie. Ho un appuntamento con il dottor Leoni.', 'Thank you. I have an appointment with Dr Leoni.'],
    ['Impiegata', 'Certo. Come si chiama, scusi?', 'Of course. What’s your name, please?'],
    ['Sig. Kumar', 'Raj Kumar. Ecco il mio documento.', 'Raj Kumar. Here’s my ID.'],
    ['Impiegata', 'Grazie, signor Kumar. Il dottore La riceve tra cinque minuti.', 'Thank you, Mr Kumar. The doctor will see you in five minutes.'],
    ['Sig. Kumar', 'Perfetto, La ringrazio.', 'Perfect, thank you.']
  ],
  reading: ['Gentile signora Martini, La informiamo che il Suo ordine è pronto. Può ritirarlo in negozio da lunedì a sabato, dalle 9 alle 19. Se preferisce la consegna a casa, ci chiami al numero del negozio. La ringraziamo per la fiducia. Cordiali saluti, il team del Negozio Verdi.', 'How can Mrs Martini get her order delivered, and how does the letter close?', 'She can call the shop; it closes with Cordiali saluti.'],
  listening: ['Buonasera, professor Rossi. Le presento mia madre. Mamma, questo è il mio professore di storia.', 'Listen. Who is introduced, and to whom?', 'The speaker introduces his/her mother to Professor Rossi, the history teacher.'],
  speaking: 'Role-play checking in at an office: greet formally, give your name, say who you have an appointment with and thank the receptionist.',
  writing: ['Write a short formal email to a teacher asking for a meeting.', 'Gentile professoressa Sala, vorrei chiederLe un appuntamento per parlare del mio esame. È disponibile giovedì pomeriggio? La ringrazio. Cordiali saluti, Omar Haddad.', 'Check: Gentile + title, Lei forms (è disponibile), formal pronouns Le / La, and a formal closing.'],
  corrections: [
    ['Signora, come ti chiami?', 'Signora, come si chiama?', 'With signora you use Lei: si chiama.'],
    ['Buongiorno, signore Bianchi.', 'Buongiorno, signor Bianchi.', 'Signore drops the -e before a surname.']
  ],
  questions: [
    ['Who does Mr Kumar have an appointment with?', ['Dr Leoni', 'Dr Neri', 'Mrs Martini'], 0, 'Con il dottor Leoni.'],
    ['How long must Mr Kumar wait?', ['Two minutes', 'Five minutes', 'Fifteen minutes'], 1, 'Tra cinque minuti.'],
    ['What does Mr Kumar show?', ['His ticket', 'His ID document', 'His order'], 1, 'Ecco il mio documento.'],
    ['When can Mrs Martini collect her order?', ['Monday to Saturday, 9–19', 'Every day', 'Only on Monday'], 0, 'Da lunedì a sabato, dalle 9 alle 19.'],
    ['Listen. What subject does Professor Rossi teach?', ['Maths', 'History', 'Italian'], 1, 'Il mio professore di storia.', 'listen'],
    ['Formal: “Where are you from?”', ['Di dove sei?', 'Di dov’è?', 'Di dove siete?'], 1, 'Formal Lei takes è: Di dov’è?'],
    ['Formal: “Do you speak English?”', ['Parli inglese?', 'Parla inglese?', 'Parlate inglese?'], 1, 'Lei: parla.'],
    ['Complete: Buongiorno, ___ Galli. (Dr)', ['dottore', 'dottor', 'dottora'], 1, 'Title before surname: dottor.'],
    ['Which phrase invites someone to sit down formally?', ['Siediti!', 'Si accomodi.', 'Accomodati.'], 1, 'Formal: si accomodi.'],
    ['Which expression proposes switching to tu?', ['Diamoci del tu.', 'Mi dia del Lei.', 'Le dispiace?'], 0, 'Darsi del tu = to use tu with each other.']
  ]
};

expandedLessons[88] = {
  level: 'A1', title: 'Indefinite articles', focus: 'un, uno, una, un’ — and how to say “some”.',
  objectives: ['Choose un, uno, una or un’.', 'Distinguish the indefinite from the definite article.', 'Say “some” with dei, degli, delle.'],
  explanation: [
    'L’articolo indeterminativo si usa per una cosa non specifica o nuova nel discorso. Maschile: un (un libro, un amico), uno davanti a s + consonante, z, gn, ps, y (uno zaino, uno studente). Femminile: una (una casa), un’ davanti a vocale (un’amica). Al plurale si usano dei, degli, delle (dei libri, degli amici, delle case) per dire “alcuni”.',
    'Use the indefinite article (a / an) for something new or non-specific. Masculine: un before vowels and most consonants (no apostrophe: un amico), uno before s + consonant, z, gn, ps, y. Feminine: una, or un’ before a vowel (un’amica). The plural “some” uses di + article: dei, degli, delle. Compare: Ho un cane (a dog) / Il cane è nero (the dog we know).'
  ],
  pronunciation: ['Un’amica links into one word: u-na-MEE-ka. Uno zaino: U-no DZAI-no. Degli uses gli: DEL-lyi.', 'Un amico, un’amica, uno zio e degli amici.'],
  words: [
    ['l’amica', 'feminine', 'le amiche', 'friend (female)', 'Stasera esco con un’amica.', 'Tonight I’m going out with a friend.'],
    ['lo specchio', 'masculine', 'gli specchi', 'mirror', 'C’è uno specchio in bagno.', 'There’s a mirror in the bathroom.'],
    ['lo zio', 'masculine', 'gli zii', 'uncle', 'Ho uno zio in Argentina.', 'I have an uncle in Argentina.'],
    ['l’idea', 'feminine', 'le idee', 'idea', 'Ho un’idea!', 'I have an idea!'],
    ['l’ospite', 'masculine/feminine', 'gli ospiti', 'guest', 'Stasera abbiamo degli ospiti.', 'Tonight we have some guests.'],
    ['la sedia', 'feminine', 'le sedie', 'chair', 'Ci servono delle sedie.', 'We need some chairs.']
  ],
  construction: 'Masc.: un + most nouns (un uomo), uno + s+consonant / z / gn / ps / y. Fem.: una, un’ + vowel. Plural “some”: dei (for il/i words), degli (for lo/gli words), delle (for la/le words).',
  patterns: [['Vorrei un caffè e una brioche.', 'I’d like a coffee and a croissant.'], ['C’è uno studente nuovo in classe.', 'There’s a new student in class.'], ['Ho comprato delle mele.', 'I bought some apples.']],
  verb: ['Volere · present', 'voglio, vuoi, vuole, vogliamo, volete, vogliono · Vorrei (conditional, polite)'],
  registers: [['Formal', 'Vorrei un’informazione, per favore.', 'I’d like some information, please.'], ['Informal', 'Hai una penna?', 'Have you got a pen?']],
  dialogue: [
    ['Ada', 'Sabato faccio una festa. Mi aiuti?', 'I’m having a party on Saturday. Will you help me?'],
    ['Tim', 'Certo! Cosa serve?', 'Of course! What do we need?'],
    ['Ada', 'Delle sedie, dei bicchieri e uno stereo.', 'Some chairs, some glasses and a stereo.'],
    ['Tim', 'Io ho uno stereo e degli altoparlanti.', 'I have a stereo and some speakers.'],
    ['Ada', 'Perfetto! Poi preparo una torta e un’insalata.', 'Perfect! Then I’ll make a cake and a salad.'],
    ['Tim', 'E io porto un amico, va bene?', 'And I’ll bring a friend, is that OK?']
  ],
  reading: ['Annuncio: vendo un divano blu, uno specchio antico, una lampada da tavolo e delle sedie di legno. Regalo anche degli scatoloni per il trasloco. Gli oggetti sono in buono stato. Per vederli, chiama la sera dopo le sei.', 'What is being given away for free, and when should you call?', 'Some moving boxes (scatoloni); in the evening after six.'],
  listening: ['Nel frigo ci sono delle uova, un po’ di formaggio, uno yogurt e una bottiglia di latte.', 'Listen. Which items are in the fridge?', 'Some eggs, a bit of cheese, a yogurt and a bottle of milk.'],
  speaking: 'Describe what is in your room or bag using un, uno, una, un’ and at least one plural with dei / degli / delle.',
  writing: ['Write a shopping list for a picnic with articles, then a sentence explaining who brings what.', 'Per il picnic: un pane, uno yogurt, una torta, un’anguria, dei panini, degli asciugamani e delle bibite. Io porto la torta e tu porti le bibite.', 'Check: uno before z / s + consonant, un’ only with feminine vowel nouns, and dei / degli / delle for “some”.'],
  corrections: [
    ['Ho un’amico a Roma.', 'Ho un amico a Roma.', 'Masculine un never takes an apostrophe.'],
    ['C’è un studente nuovo.', 'C’è uno studente nuovo.', 'Before s + consonant use uno.']
  ],
  questions: [
    ['What is Ada organising?', ['A dinner', 'A party', 'A picnic'], 1, 'Faccio una festa.'],
    ['What does Tim have?', ['Chairs and glasses', 'A stereo and speakers', 'A cake'], 1, 'Uno stereo e degli altoparlanti.'],
    ['What will Ada prepare?', ['A cake and a salad', 'Pizza', 'Sandwiches'], 0, 'Una torta e un’insalata.'],
    ['What colour is the sofa for sale?', ['Blue', 'Red', 'Brown'], 0, 'Un divano blu.'],
    ['Listen. How many yogurts are in the fridge?', ['One', 'Two', 'None'], 0, 'Uno yogurt.', 'listen'],
    ['Choose: ___ zaino', ['un', 'uno', 'un’'], 1, 'Before z: uno.'],
    ['Choose: ___ isola', ['un', 'una', 'un’'], 2, 'Feminine before a vowel: un’.'],
    ['Choose: ___ ombrello', ['un', 'uno', 'un’'], 0, 'Masculine before a vowel: un, no apostrophe.'],
    ['“Some students” is…', ['dei studenti', 'degli studenti', 'delle studenti'], 1, 'Studente takes lo/gli, so degli.'],
    ['“Some chairs” is…', ['dei sedie', 'delle sedie', 'degli sedie'], 1, 'Feminine plural: delle.']
  ]
};

expandedLessons[89] = {
  level: 'A1', title: 'Negation', focus: 'non, mai, niente, nessuno and the double negative.',
  objectives: ['Make sentences negative with non.', 'Use non… mai, non… niente, non… nessuno.', 'Answer politely with no, grazie and non ancora.'],
  explanation: [
    'Per negare si mette non prima del verbo: Non lavoro il sabato. Con i pronomi, non va prima del pronome: Non mi piace. In italiano la doppia negazione è normale: Non vedo nessuno, Non mangio niente, Non vado mai al cinema. Se nessuno, niente o mai sono all’inizio della frase, non si usa non: Nessuno risponde. Mai più!',
    'Put non directly before the verb (and before any pronoun): Non ti capisco. Italian requires double negatives: non… mai (never), non… niente / nulla (nothing), non… nessuno (nobody), non… più (no longer), non… ancora (not yet). If the negative word comes before the verb, drop non: Niente è impossibile.'
  ],
  pronunciation: ['Non is short and unstressed, linked to the verb: non-LA-vo-ro. Nessuno has a long ss: nes-SU-no. Niente: NYEN-te.', 'Non vado mai in palestra e non mangio niente dopo le otto.'],
  words: [
    ['mai', 'adverb', '—', 'never; ever', 'Non bevo mai il caffè la sera.', 'I never drink coffee in the evening.'],
    ['niente', 'pronoun', '—', 'nothing', 'Non ho capito niente.', 'I didn’t understand anything.'],
    ['nessuno', 'pronoun', '—', 'nobody; no', 'Non c’è nessuno in ufficio.', 'There’s nobody in the office.'],
    ['più', 'adverb', '—', 'no longer (with non)', 'Non fumo più.', 'I don’t smoke any more.'],
    ['ancora', 'adverb', '—', 'yet; still', 'Non ho ancora finito.', 'I haven’t finished yet.'],
    ['neanche', 'adverb', '—', 'not even; neither', 'Neanche io lo so.', 'I don’t know either.']
  ],
  construction: 'non + (pronoun) + verb: Non lo so. Double negative: non + verb + mai / niente / nessuno / più / ancora. Negative word first, no non: Nessuno lo sa. Short answers: No, grazie. Neanche io. Non ancora.',
  patterns: [['Non conosco nessuno qui.', 'I don’t know anyone here.'], ['Non c’è niente nel frigo.', 'There’s nothing in the fridge.'], ['— Hai mangiato? — Non ancora.', '— Have you eaten? — Not yet.']],
  verb: ['Sapere · present', 'so, sai, sa, sappiamo, sapete, sanno · Non lo so.'],
  registers: [['Formal', 'Mi dispiace, non lo so. Non sono di qui.', 'I’m sorry, I don’t know. I’m not from here.'], ['Informal', 'Boh, non lo so!', 'Dunno!']],
  dialogue: [
    ['Coinquilina', 'C’è qualcosa da mangiare?', 'Is there anything to eat?'],
    ['Max', 'No, non c’è niente. Non ho fatto la spesa.', 'No, there’s nothing. I didn’t do the shopping.'],
    ['Coinquilina', 'Ma tu non fai mai la spesa!', 'But you never do the shopping!'],
    ['Max', 'Non è vero! La faccio il lunedì.', 'That’s not true! I do it on Mondays.'],
    ['Coinquilina', 'Oggi è giovedì… Ordiniamo una pizza?', 'Today’s Thursday… Shall we order a pizza?'],
    ['Max', 'Va bene, ma non chiamo io. Non ho più credito!', 'OK, but I’m not calling. I have no credit left!']
  ],
  reading: ['Regole della biblioteca: non si mangia e non si beve in sala lettura. Non si parla al telefono. Nessun libro può uscire senza registrazione. I libri rari non si prestano mai. Chi non restituisce un libro entro trenta giorni non può prendere altri libri.', 'Which books are never lent, and what happens if you don’t return a book within thirty days?', 'Rare books; you cannot borrow other books.'],
  listening: ['Mi dispiace, il dottore non c’è. Non è ancora arrivato e non risponde al telefono.', 'Listen. Is the doctor in? Has he arrived?', 'No, he isn’t in; he hasn’t arrived yet and isn’t answering the phone.'],
  speaking: 'Say five things you never do, one thing you no longer do and one thing you haven’t done yet today.',
  writing: ['Write a note listing four house rules for guests, all with negatives.', 'Benvenuti! Per favore, non fumate in casa. Non lasciate niente sul balcone. Dopo le undici non fate rumore. Non aprite mai la porta del giardino: c’è il cane!', 'Check: non before the verb, double negatives with niente / mai, and voi forms for the guests.'],
  corrections: [
    ['Vedo nessuno.', 'Non vedo nessuno.', 'After the verb, nessuno needs non before the verb.'],
    ['Io mai non bevo vino.', 'Io non bevo mai vino.', 'Non goes before the verb, mai after it.']
  ],
  questions: [
    ['Why is there nothing to eat?', ['Max didn’t do the shopping', 'The shops are closed', 'They ate everything'], 0, 'Non ho fatto la spesa.'],
    ['When does Max say he does the shopping?', ['On Thursdays', 'On Mondays', 'Never'], 1, 'La faccio il lunedì.'],
    ['Why won’t Max call for the pizza?', ['He has no phone credit left', 'He’s not hungry', 'He doesn’t like pizza'], 0, 'Non ho più credito.'],
    ['Which books are never lent?', ['New books', 'Rare books', 'Children’s books'], 1, 'I libri rari non si prestano mai.'],
    ['Listen. Is the doctor answering the phone?', ['Yes', 'No', 'Only in the morning'], 1, 'Non risponde al telefono.', 'listen'],
    ['Complete: Non ___ mai la TV. (guardare, io)', ['guardo', 'guardi', 'guarda'], 0, 'Io guardo.'],
    ['Make negative: Mi piace il tè.', ['Non mi piace il tè.', 'Mi non piace il tè.', 'Mi piace non il tè.'], 0, 'Non before the pronoun.'],
    ['Which sentence is correct?', ['Nessuno viene.', 'Non nessuno viene.', 'Nessuno non viene.'], 0, 'Negative word first: no non.'],
    ['“I don’t live here any more” is…', ['Non abito ancora qui.', 'Non abito più qui.', 'Non abito mai qui.'], 1, 'Non… più = no longer.'],
    ['Reply “Me neither”.', ['Anch’io.', 'Neanche io.', 'Io no anche.'], 1, 'Neanche io.']
  ]
};

expandedLessons[90] = {
  level: 'A1', title: 'Modal verbs', focus: 'potere, volere, dovere + infinitive for ability, wishes and obligations.',
  objectives: ['Conjugate potere, volere and dovere in the present.', 'Use them with an infinitive.', 'Make polite requests with posso and vorrei.'],
  explanation: [
    'Potere (possibilità o permesso), volere (desiderio) e dovere (obbligo) sono seguiti da un infinito: Posso entrare? Voglio imparare l’italiano. Devo lavorare domani. Sono irregolari: posso, puoi, può, possiamo, potete, possono; voglio, vuoi, vuole, vogliamo, volete, vogliono; devo, devi, deve, dobbiamo, dovete, devono. Per una richiesta gentile si usa vorrei invece di voglio.',
    'Potere = can / may, volere = want, dovere = must / have to. All three are irregular and take a plain infinitive with no preposition: Devo partire. In shops and with strangers, voglio sounds abrupt: use vorrei (I would like) or posso avere…? Pronouns can go before the modal or attach to the infinitive: Lo posso fare / Posso farlo.'
  ],
  pronunciation: ['Voglio uses gli: VOL-lyo. Possiamo has a long ss: pos-SYA-mo. Dobbiamo has a long bb: dob-BYA-mo.', 'Posso pagare con la carta? Devo andare. Vorrei un tè.'],
  words: [
    ['potere', 'modal verb', '—', 'can, to be able', 'Puoi aprire la finestra?', 'Can you open the window?'],
    ['volere', 'modal verb', '—', 'to want', 'Vogliamo andare al mare.', 'We want to go to the seaside.'],
    ['dovere', 'modal verb', '—', 'must, to have to', 'Devi studiare per l’esame.', 'You have to study for the exam.'],
    ['il permesso', 'masculine', 'i permessi', 'permission; leave', 'Chiedo il permesso al capo.', 'I ask my boss for permission.'],
    ['la carta', 'feminine', 'le carte', 'card; paper', 'Posso pagare con la carta?', 'Can I pay by card?'],
    ['presto', 'adverb', '—', 'early; soon', 'Domani devo alzarmi presto.', 'Tomorrow I have to get up early.']
  ],
  construction: 'Modal + infinitive: Posso uscire? Non voglio aspettare. Dobbiamo partire alle sei. Polite: Vorrei + noun / infinitive. Questions: Puoi + infinitive? (request to a friend) / Può + infinitive? (formal).',
  patterns: [['Posso fare una domanda?', 'May I ask a question?'], ['Vorrei prenotare un tavolo per due.', 'I’d like to book a table for two.'], ['Non posso venire: devo lavorare.', 'I can’t come: I have to work.']],
  verb: ['Potere · volere · dovere', 'posso, puoi, può, possiamo, potete, possono · voglio, vuoi, vuole, vogliamo, volete, vogliono · devo, devi, deve, dobbiamo, dovete, devono'],
  registers: [['Formal', 'Scusi, può ripetere più lentamente?', 'Excuse me, could you repeat more slowly?'], ['Informal', 'Vuoi venire al cinema con me?', 'Do you want to come to the cinema with me?']],
  dialogue: [
    ['Elisa', 'Vuoi venire al concerto sabato?', 'Do you want to come to the concert on Saturday?'],
    ['Nico', 'Voglio venire, ma non posso.', 'I want to come, but I can’t.'],
    ['Elisa', 'Perché? Devi lavorare?', 'Why? Do you have to work?'],
    ['Nico', 'Sì, devo fare il turno fino alle dieci.', 'Yes, I have to do a shift until ten.'],
    ['Elisa', 'Peccato! Possiamo andare insieme domenica, allora?', 'Shame! Can we go together on Sunday, then?'],
    ['Nico', 'Domenica posso, sì. Vorrei vedere la mostra al castello.', 'Sunday I can, yes. I’d like to see the exhibition at the castle.']
  ],
  reading: ['Regolamento della piscina: prima di entrare in acqua dovete fare la doccia. Dovete indossare la cuffia. I bambini sotto i dieci anni non possono nuotare da soli. Potete usare gli armadietti gratuitamente, ma dovete portare un lucchetto. Chi vuole un corso di nuoto può iscriversi alla reception.', 'What must you bring to use the lockers, and who cannot swim alone?', 'A padlock; children under ten.'],
  listening: ['Scusi, posso lasciare la valigia qui? Devo andare in farmacia, ma voglio tornare tra dieci minuti.', 'Listen. What does the speaker want to do with the suitcase, and why?', 'Leave it there; he has to go to the pharmacy and will be back in ten minutes.'],
  speaking: 'Say three things you have to do this week, two things you want to do, and ask politely if you can do something.',
  writing: ['Write a message declining an invitation: say you want to come, explain what you must do, and suggest another day.', 'Ciao Marta, grazie per l’invito! Voglio venire, ma venerdì non posso: devo finire un progetto. Possiamo vederci sabato? Un abbraccio.', 'Check: modal + infinitive with no preposition, correct irregular forms, and a polite alternative.'],
  corrections: [
    ['Devo di studiare.', 'Devo studiare.', 'Modals take a plain infinitive, no di.'],
    ['Voglio un caffè. (to a waiter)', 'Vorrei un caffè, per favore.', 'Vorrei is the polite way to order.']
  ],
  questions: [
    ['Why can’t Nico go to the concert?', ['He has to work a shift', 'He is ill', 'He doesn’t like music'], 0, 'Devo fare il turno fino alle dieci.'],
    ['When can Nico and Elisa meet?', ['Saturday', 'Sunday', 'Friday'], 1, 'Domenica posso.'],
    ['What does Nico want to see?', ['A film', 'The exhibition at the castle', 'A concert'], 1, 'Vorrei vedere la mostra al castello.'],
    ['What must you wear in the pool?', ['A swimming cap', 'Goggles', 'Shoes'], 0, 'Dovete indossare la cuffia.'],
    ['Listen. Where does the speaker have to go?', ['To the pharmacy', 'To the station', 'To the bank'], 0, 'Devo andare in farmacia.', 'listen'],
    ['Complete: Noi ___ partire alle otto. (dovere)', ['dobbiamo', 'doviamo', 'devono'], 0, 'Dovere: noi dobbiamo.'],
    ['Complete: ___ usare il bagno? (io, potere)', ['Posso', 'Puoi', 'Può'], 0, 'Io: posso.'],
    ['Complete: Loro ___ imparare a ballare. (volere)', ['vuole', 'vogliono', 'volono'], 1, 'Volere: loro vogliono.'],
    ['The polite way to order a dessert:', ['Voglio un dolce.', 'Vorrei un dolce.', 'Devo un dolce.'], 1, 'Vorrei is polite.'],
    ['Which sentence is correct?', ['Posso farlo.', 'Posso di farlo.', 'Posso a farlo.'], 0, 'Modal + bare infinitive.']
  ]
};

expandedLessons[91] = {
  level: 'A1', title: 'Demonstratives', focus: 'questo and quello to point at people and things.',
  objectives: ['Use questo for things near you and quello for things far away.', 'Make quello agree like the definite article.', 'Use questo and quello as pronouns.'],
  explanation: [
    'Questo indica qualcosa vicino a chi parla e ha quattro forme: questo, questa, questi, queste. Quello indica qualcosa lontano e cambia come l’articolo determinativo: quel libro, quello zaino, quell’albero, quella casa, quei libri, quegli zaini, quelle case. Come pronomi si usano senza nome: Quale vuoi? Quello rosso.',
    'Questo = this (near the speaker): questo, questa, questi, queste; before a vowel, quest’ is possible (quest’anno). Quello = that (far away) and follows the definite article pattern: quel (il), quello (lo), quell’ (l’), quella (la), quei (i), quegli (gli), quelle (le). Used alone as pronouns, they keep the full forms: Questo è mio, quello è tuo. Quelli sono i miei amici.'
  ],
  pronunciation: ['Questo starts with kw: KWE-sto. Quegli uses gli: KWEL-lyi. Quell’albero links: kwel-LAL-be-ro.', 'Questa borsa è mia, quella è di Anna.'],
  words: [
    ['questo', 'demonstrative', 'questi', 'this', 'Questo zaino è nuovo.', 'This backpack is new.'],
    ['quello', 'demonstrative', 'quelli', 'that', 'Quella casa è di mio zio.', 'That house is my uncle’s.'],
    ['la borsa', 'feminine', 'le borse', 'bag', 'Questa borsa è troppo cara.', 'This bag is too expensive.'],
    ['il palazzo', 'masculine', 'i palazzi', 'building', 'Quel palazzo è del Seicento.', 'That building is from the 1600s.'],
    ['l’albero', 'masculine', 'gli alberi', 'tree', 'Quegli alberi sono molto vecchi.', 'Those trees are very old.'],
    ['la vetrina', 'feminine', 'le vetrine', 'shop window', 'Mi piace quella giacca in vetrina.', 'I like that jacket in the window.']
  ],
  construction: 'Questo / questa / questi / queste + noun (near). Quel / quello / quell’ / quella / quei / quegli / quelle + noun (far), following the article rule. As pronouns: questo, quello, quelli, quelle.',
  patterns: [['Quanto costa quel cappello?', 'How much is that hat?'], ['Quest’anno vado in Puglia.', 'This year I’m going to Puglia.'], ['Preferisco quelli verdi.', 'I prefer the green ones.']],
  verb: ['Costare · present', 'costa (singular), costano (plural) · Quanto costano quelle scarpe?'],
  registers: [['Formal', 'Mi fa vedere quella borsa, per cortesia?', 'Could you show me that bag, please?'], ['Informal', 'Ti piace questo o quello?', 'Do you like this one or that one?']],
  dialogue: [
    ['Cliente', 'Scusi, quanto costano quelle pesche?', 'Excuse me, how much are those peaches?'],
    ['Fruttivendolo', 'Quelle gialle? Tre euro al chilo.', 'The yellow ones? Three euros a kilo.'],
    ['Cliente', 'E queste qui, vicino a me?', 'And these ones here, next to me?'],
    ['Fruttivendolo', 'Queste sono bio: quattro euro.', 'These are organic: four euros.'],
    ['Cliente', 'Allora un chilo di quelle gialle e due di quei limoni.', 'Then a kilo of the yellow ones and two of those lemons.'],
    ['Fruttivendolo', 'Ecco qua. Questi limoni sono di Sorrento!', 'Here you are. These lemons are from Sorrento!']
  ],
  reading: ['Durante la visita guidata la guida dice: “Questa piazza è del Trecento. Quel palazzo a destra è il municipio e quella torre è la più alta della città. Quegli edifici bianchi sono l’università. Questo bar, invece, è il più antico: qui prendiamo un caffè!”', 'What is the building on the right, and what are the white buildings?', 'The town hall; the university.'],
  listening: ['Questi pantaloni sono troppo stretti. Posso provare quelli neri sullo scaffale?', 'Listen. What is the problem, and what does the speaker want to try?', 'These trousers are too tight; the black ones on the shelf.'],
  speaking: 'Point at objects around you and compare them: say what is near you with questo and what is far with quello.',
  writing: ['Write a short caption for a photo of your town, using questo and three forms of quello.', 'Questa è la piazza principale del mio paese. Quel campanile è del Cinquecento, quella fontana è nuova e quegli alberi sono platani. Quell’edificio giallo è la scuola.', 'Check: quel / quello / quell’ / quegli following the article rule, and agreement with each noun.'],
  corrections: [
    ['Quello libro è interessante.', 'Quel libro è interessante.', 'Before a normal consonant, quello becomes quel (like il).'],
    ['Quei zaini sono pesanti.', 'Quegli zaini sono pesanti.', 'Zaini takes gli, so quegli.']
  ],
  questions: [
    ['How much are the yellow peaches?', ['€3 a kilo', '€4 a kilo', '€2 a kilo'], 0, 'Tre euro al chilo.'],
    ['Why are the closer peaches more expensive?', ['They’re organic', 'They’re bigger', 'They’re imported'], 0, 'Queste sono bio.'],
    ['Where are the lemons from?', ['Sicily', 'Sorrento', 'Spain'], 1, 'Questi limoni sono di Sorrento.'],
    ['Which is the tallest building in the guided tour?', ['The town hall', 'The tower', 'The university'], 1, 'Quella torre è la più alta della città.'],
    ['Listen. Which trousers does the speaker want to try?', ['The black ones', 'The tight ones', 'The blue ones'], 0, 'Quelli neri sullo scaffale.', 'listen'],
    ['Choose: ___ studenti (those)', ['quei', 'quegli', 'quelle'], 1, 'Gli studenti → quegli.'],
    ['Choose: ___ amica (that)', ['quell’', 'quella’', 'quello'], 0, 'L’amica → quell’amica.'],
    ['Choose: ___ ragazzi (those)', ['quei', 'quegli', 'quelli'], 0, 'I ragazzi → quei.'],
    ['Choose: ___ chiavi (these)', ['questi', 'queste', 'quelle'], 1, 'Feminine plural near: queste.'],
    ['“I prefer that one” (a jacket):', ['Preferisco quella.', 'Preferisco quel.', 'Preferisco quell’.'], 0, 'As a pronoun, use the full form: quella.']
  ]
};

expandedLessons[92] = {
  level: 'A1', title: 'Basic past events', focus: 'The passato prossimo with avere and essere for simple past events.',
  objectives: ['Form the passato prossimo with avere + past participle.', 'Use essere with movement verbs and make the participle agree.', 'Talk about what you did yesterday or last weekend.'],
  explanation: [
    'Il passato prossimo si forma con avere o essere al presente + participio passato. Participi regolari: -are → -ato (parlato), -ere → -uto (venduto), -ire → -ito (dormito). Molti verbi usano avere: Ho mangiato, Abbiamo visto. I verbi di movimento o cambiamento (andare, venire, partire, arrivare, uscire, tornare, restare, nascere) usano essere e il participio concorda: Sono andata, Siamo tornati.',
    'Use the passato prossimo for completed actions: ieri, la settimana scorsa, sabato. Most verbs take avere and the participle does not change: Lei ha comprato. Verbs of motion and change of state take essere and the participle agrees with the subject: Marco è partito, Anna è partita, loro sono partiti. Common irregular participles: fatto, visto, preso, letto, scritto, detto, venuto, stato.'
  ],
  pronunciation: ['Keep the stress on the participle ending: man-GIA-to, dor-MI-to, ve-NU-to. Ho is silent-h: o man-GIA-to.', 'Ieri sono andata al mare e ho mangiato il pesce.'],
  words: [
    ['ieri', 'adverb', '—', 'yesterday', 'Ieri ho lavorato fino a tardi.', 'Yesterday I worked until late.'],
    ['scorso', 'adjective', 'scorsi', 'last (week, month…)', 'La settimana scorsa sono stato a Torino.', 'Last week I was in Turin.'],
    ['fa', 'adverb', '—', 'ago', 'Sono arrivata due anni fa.', 'I arrived two years ago.'],
    ['la gita', 'feminine', 'le gite', 'trip, outing', 'Domenica abbiamo fatto una gita in montagna.', 'On Sunday we went on a trip to the mountains.'],
    ['il viaggio', 'masculine', 'i viaggi', 'journey, trip', 'Il viaggio è stato lungo.', 'The journey was long.'],
    ['tornare', 'verb (essere)', '—', 'to return', 'Siamo tornati a mezzanotte.', 'We came back at midnight.']
  ],
  construction: 'avere / essere (present) + participle. With avere: no agreement (Lei ha dormito). With essere: agreement (Lei è uscita, Loro sono usciti). Time words: ieri, ieri sera, sabato scorso, due giorni fa. Negative: Non ho visto.',
  patterns: [['Che cosa hai fatto ieri?', 'What did you do yesterday?'], ['Sabato scorso siamo andati a una festa.', 'Last Saturday we went to a party.'], ['Non ho ancora mangiato.', 'I haven’t eaten yet.']],
  verb: ['Andare and mangiare · passato prossimo', 'sono andato/a, sei andato/a, è andato/a, siamo andati/e, siete andati/e, sono andati/e · ho mangiato, hai mangiato, ha mangiato, abbiamo mangiato, avete mangiato, hanno mangiato'],
  registers: [['Formal', 'Ha fatto buon viaggio, signora?', 'Did you have a good journey, madam?'], ['Informal', 'Cosa hai fatto nel weekend?', 'What did you do at the weekend?']],
  dialogue: [
    ['Carla', 'Ciao Sam! Com’è andato il fine settimana?', 'Hi Sam! How did the weekend go?'],
    ['Sam', 'Benissimo! Sabato sono andato a Verona con mia sorella.', 'Really well! On Saturday I went to Verona with my sister.'],
    ['Carla', 'Che bello! Cosa avete visto?', 'How lovely! What did you see?'],
    ['Sam', 'Abbiamo visitato l’Arena e abbiamo mangiato in una trattoria.', 'We visited the Arena and ate in a trattoria.'],
    ['Carla', 'E domenica?', 'And Sunday?'],
    ['Sam', 'Domenica siamo rimasti a casa e abbiamo dormito tanto!', 'On Sunday we stayed at home and slept a lot!']
  ],
  reading: ['Caro diario, oggi è stata una giornata strana. Mi sono svegliata tardi e ho perso l’autobus. Sono arrivata in ufficio alle dieci. A pranzo ho incontrato un vecchio amico di scuola: abbiamo parlato per un’ora! La sera sono tornata a casa stanca, ma felice.', 'Why was she late, and whom did she meet at lunch?', 'She woke up late and missed the bus; an old school friend.'],
  listening: ['Ieri sera io e Paolo siamo usciti. Abbiamo visto un film e poi abbiamo preso un gelato.', 'Listen. What did they do after the film?', 'They had an ice cream.'],
  speaking: 'Tell someone what you did last weekend: three things with avere and two with essere.',
  writing: ['Write a short diary entry (five sentences) about yesterday.', 'Ieri mi sono alzato alle sette. Ho fatto colazione e sono andato al lavoro in bici. A pranzo ho mangiato un’insalata. La sera ho chiamato mia madre. Sono andato a letto alle undici.', 'Check: avere or essere correctly, participle agreement with essere, and past time expressions.'],
  corrections: [
    ['Ho andato al cinema.', 'Sono andato al cinema.', 'Andare takes essere.'],
    ['Maria è tornato ieri.', 'Maria è tornata ieri.', 'With essere, the participle agrees: tornata.']
  ],
  questions: [
    ['Where did Sam go on Saturday?', ['Venice', 'Verona', 'Vicenza'], 1, 'Sono andato a Verona.'],
    ['Who did Sam go with?', ['His sister', 'His friend', 'Carla'], 0, 'Con mia sorella.'],
    ['What did Sam do on Sunday?', ['Visited the Arena', 'Stayed home and slept', 'Went to a trattoria'], 1, 'Siamo rimasti a casa e abbiamo dormito.'],
    ['What time did the diary writer get to the office?', ['At nine', 'At ten', 'At eleven'], 1, 'Sono arrivata in ufficio alle dieci.'],
    ['Listen. What did they watch?', ['A match', 'A film', 'A concert'], 1, 'Abbiamo visto un film.', 'listen'],
    ['Complete: Ieri noi ___ una pizza.', ['abbiamo mangiato', 'siamo mangiati', 'abbiamo mangiati'], 0, 'Mangiare takes avere, no agreement.'],
    ['Complete: Le ragazze ___ alle otto.', ['sono uscite', 'hanno uscito', 'sono uscito'], 0, 'Uscire takes essere; feminine plural.'],
    ['Past participle of fare?', ['fatto', 'faciuto', 'fato'], 0, 'Irregular: fatto.'],
    ['Past participle of prendere?', ['prenduto', 'preso', 'prendito'], 1, 'Irregular: preso.'],
    ['“I arrived three days ago” is…', ['Sono arrivato tre giorni fa.', 'Ho arrivato tre giorni fa.', 'Sono arrivato fa tre giorni.'], 0, 'Arrivare takes essere; fa follows the time.']
  ]
};

expandedLessons[93] = {
  level: 'A1', title: 'Basic instructions', focus: 'The imperative for instructions, recipes and signs.',
  objectives: ['Give instructions with the tu and voi imperative.', 'Make negative instructions with non + infinitive.', 'Understand formal instructions on signs and in recipes.'],
  explanation: [
    'L’imperativo serve per dare istruzioni. Per tu: -are → -a (parla, gira), -ere/-ire → -i (prendi, apri). Per voi è uguale al presente (parlate, prendete). Per tu, il negativo è non + infinito: Non toccare! Per voi: Non toccate! Sui cartelli e nelle ricette si usa spesso l’infinito: Non fumare, Mescolare bene. Alcuni imperativi irregolari: va’, fa’, da’, di’, sta’.',
    'Imperative for tu: -are verbs end in -a (aspetta!), -ere and -ire verbs in -i (scrivi! senti!). Voi uses the present form (aspettate!). Negative tu = non + infinitive (non correre!); negative voi = non + voi form (non correte!). Signs, manuals and recipes often use the infinitive: Spingere, Tirare, Cuocere per 10 minuti. Pronouns attach to the affirmative imperative: Prendilo! Aiutami!'
  ],
  pronunciation: ['Stress stays where it is in the infinitive stem: GI-ra, PREN-di, A-pri. With attached pronouns, the stress doesn’t move: A-iu-ta-mi.', 'Gira a destra, prendi la seconda strada e aspettami lì.'],
  words: [
    ['girare', 'verb', '—', 'to turn', 'Gira a sinistra al semaforo.', 'Turn left at the traffic lights.'],
    ['mescolare', 'verb', '—', 'to stir, mix', 'Mescola la salsa ogni tanto.', 'Stir the sauce now and then.'],
    ['spingere', 'verb', '—', 'to push', 'Spingere la porta.', 'Push the door.'],
    ['tirare', 'verb', '—', 'to pull', 'Tirare la maniglia.', 'Pull the handle.'],
    ['il pulsante', 'masculine', 'i pulsanti', 'button', 'Premi il pulsante verde.', 'Press the green button.'],
    ['la pentola', 'feminine', 'le pentole', 'pot, saucepan', 'Metti l’acqua nella pentola.', 'Put the water in the pot.']
  ],
  construction: 'Tu: verb stem + -a (-are) / -i (-ere, -ire). Voi: same as present. Negative tu: non + infinitive. Negative voi: non + voi form. Signs and recipes: infinitive. Pronouns attach: Chiamami! Non chiamarmi!',
  patterns: [['Apri la finestra, per favore.', 'Open the window, please.'], ['Non preoccuparti!', 'Don’t worry!'], ['Ragazzi, fate silenzio!', 'Kids, be quiet!']],
  verb: ['Imperative · tu / voi', 'parla! parlate! · prendi! prendete! · apri! aprite! · finisci! finite! · non parlare! non parlate!'],
  registers: [['Formal', 'Prego, entri pure e aspetti qui.', 'Please, come in and wait here.'], ['Informal', 'Entra pure e aspetta qui!', 'Come on in and wait here!']],
  dialogue: [
    ['Nonna', 'Allora, oggi facciamo la pasta al pomodoro. Prendi la pentola grande.', 'So, today we’re making pasta with tomato sauce. Take the big pot.'],
    ['Luca', 'Questa? E poi?', 'This one? And then?'],
    ['Nonna', 'Metti l’acqua e accendi il fuoco. Non dimenticare il sale!', 'Put the water in and turn on the heat. Don’t forget the salt!'],
    ['Luca', 'Fatto. Quando metto la pasta?', 'Done. When do I put the pasta in?'],
    ['Nonna', 'Quando l’acqua bolle, metti la pasta. Intanto mescola il sugo.', 'When the water boils, put the pasta in. Meanwhile stir the sauce.'],
    ['Luca', 'Va bene, nonna. Non toccare niente tu, eh, oggi cucino io!', 'OK, grandma. Don’t you touch anything, today I’m cooking!']
  ],
  reading: ['Istruzioni per la lavatrice: aprire lo sportello e mettere i vestiti. Non superare i sette chili. Mettere il detersivo nella vaschetta a sinistra. Scegliere il programma e premere il pulsante verde. Non aprire lo sportello durante il lavaggio. Alla fine aspettare due minuti prima di aprire.', 'What is the maximum load, and when must you not open the door?', 'Seven kilos; during the wash.'],
  listening: ['Ragazzi, ascoltate: prendete il libro, aprite a pagina venti e non scrivete ancora niente.', 'Listen. What page should the students open, and what should they not do yet?', 'Page twenty; they should not write anything yet.'],
  speaking: 'Give a friend instructions for a simple recipe or to get to your home: four affirmative and two negative instructions.',
  writing: ['Write instructions for a house-sitter: four things to do and two things not to do (tu form).', 'Annaffia le piante il lunedì e il giovedì. Dai da mangiare al gatto due volte al giorno. Chiudi sempre la finestra della cucina. Prendi la posta. Non lasciare la porta aperta e non dare il latte al gatto!', 'Check: -a / -i endings for tu, non + infinitive for negatives, and irregular forms like dai.'],
  corrections: [
    ['Non tocca!', 'Non toccare!', 'Negative tu imperative = non + infinitive.'],
    ['Prendi la pentola e metta l’acqua.', 'Prendi la pentola e metti l’acqua.', 'Keep the same person: tu → metti.']
  ],
  questions: [
    ['Which pot should Luca take?', ['The small one', 'The big one', 'The red one'], 1, 'Prendi la pentola grande.'],
    ['What must Luca not forget?', ['The salt', 'The pasta', 'The sauce'], 0, 'Non dimenticare il sale!'],
    ['When should he put the pasta in?', ['Immediately', 'When the water boils', 'After the sauce'], 1, 'Quando l’acqua bolle, metti la pasta.'],
    ['Where does the detergent go?', ['In the right compartment', 'In the left compartment', 'In the drum'], 1, 'Nella vaschetta a sinistra.'],
    ['Listen. What page should students open to?', ['Ten', 'Twenty', 'Twelve'], 1, 'Aprite a pagina venti.', 'listen'],
    ['Tu imperative of parlare:', ['parla', 'parli', 'parlare'], 0, '-are verbs: parla!'],
    ['Tu imperative of aprire:', ['apra', 'apri', 'aprite'], 1, '-ire verbs: apri!'],
    ['Negative tu of correre:', ['Non corri!', 'Non correre!', 'Non corra!'], 1, 'Non + infinitive.'],
    ['On a door sign, Tirare means…', ['Push', 'Pull', 'Open'], 1, 'Tirare = pull.'],
    ['Voi imperative of scrivere:', ['scrivi', 'scrivete', 'scrivere'], 1, 'Voi = present form: scrivete!']
  ]
};

expandedLessons[94] = {
  level: 'A1', title: 'Directions', focus: 'Ask the way politely and understand where a place is.',
  objectives: ['Stop a passer-by and ask where a place is.', 'Understand distance and position words like vicino, lontano, di fronte.', 'Thank people and check you have understood.'],
  explanation: [
    'Per chiedere la strada si comincia con Scusi (formale): Scusi, dov’è la stazione? / Sa dov’è una farmacia? / C’è un bancomat qui vicino? Le risposte spesso indicano la posizione: è qui vicino, è lontano, è a cinque minuti a piedi, è di fronte alla chiesa, è all’angolo. Per controllare: Quindi è dopo il ponte, giusto?',
    'Start with Scusi to a stranger. Use dov’è…? for a known place (the station) and c’è un / una… qui vicino? for any place of that type (a pharmacy). Answers give position: vicino / lontano (near / far), di fronte a (opposite), all’angolo (on the corner), a due passi (very close), a dieci minuti a piedi. Repeat the key detail to check: Dopo il ponte, giusto?'
  ],
  pronunciation: ['Dov’è links into one word: do-VE. Angolo is stressed on the first syllable: AN-go-lo. Di fronte: di-FRON-te.', 'Scusi, sa dov’è la stazione? È lontano?'],
  words: [
    ['la strada', 'feminine', 'le strade', 'road, way', 'Mi sono perso: mi indica la strada?', 'I’m lost: can you show me the way?'],
    ['vicino', 'adverb / adjective', 'vicini', 'near, nearby', 'C’è un supermercato qui vicino?', 'Is there a supermarket nearby?'],
    ['lontano', 'adverb / adjective', 'lontani', 'far', 'Il porto è lontano da qui?', 'Is the port far from here?'],
    ['l’angolo', 'masculine', 'gli angoli', 'corner', 'Il bar è all’angolo.', 'The bar is on the corner.'],
    ['la piazza', 'feminine', 'le piazze', 'square', 'La chiesa è in piazza.', 'The church is in the square.'],
    ['il bancomat', 'masculine', 'i bancomat', 'cash machine; debit card', 'Dov’è il bancomat più vicino?', 'Where is the nearest cash machine?']
  ],
  construction: 'Scusi, dov’è + il / la + place? C’è un / una + place + qui vicino? È lontano? Quanto ci vuole a piedi? Answers: È + vicino / lontano / di fronte a / accanto a / all’angolo. Ci vogliono + time.',
  patterns: [['Scusi, c’è una farmacia qui vicino?', 'Excuse me, is there a pharmacy nearby?'], ['È a cinque minuti a piedi.', 'It’s five minutes’ walk.'], ['Quanto ci vuole a piedi?', 'How long does it take on foot?']],
  verb: ['Sapere (to know information)', 'so, sai, sa, sappiamo, sapete, sanno · Scusi, sa dov’è…?'],
  registers: [['Formal', 'Mi scusi, sa se c’è un bancomat qui vicino?', 'Excuse me, do you know if there’s a cash machine nearby?'], ['Informal', 'Sai dov’è la biblioteca?', 'Do you know where the library is?']],
  dialogue: [
    ['Turista', 'Scusi, sa dov’è il Duomo?', 'Excuse me, do you know where the cathedral is?'],
    ['Passante', 'Sì, non è lontano. È a dieci minuti a piedi.', 'Yes, it isn’t far. It’s ten minutes’ walk.'],
    ['Turista', 'E c’è una farmacia vicino al Duomo?', 'And is there a pharmacy near the cathedral?'],
    ['Passante', 'Sì, proprio di fronte, accanto a un bar.', 'Yes, right opposite, next to a bar.'],
    ['Turista', 'Quindi la farmacia è di fronte al Duomo, giusto?', 'So the pharmacy is opposite the cathedral, right?'],
    ['Passante', 'Esatto. Buona giornata!', 'Exactly. Have a nice day!']
  ],
  reading: ['Come arrivare al nostro B&B: siamo in centro, a due passi da piazza Garibaldi. Dalla piazza, la nostra casa è nella prima strada a destra, di fronte a una gelateria. Il portone è verde. La stazione è un po’ lontana: ci vogliono venti minuti a piedi o cinque in taxi.', 'What is opposite the B&B, and how long does it take from the station on foot?', 'An ice-cream shop; twenty minutes.'],
  listening: ['Il supermercato non è lontano: è all’angolo, accanto alla banca. Ci vogliono due minuti.', 'Listen. Where is the supermarket?', 'On the corner, next to the bank, two minutes away.'],
  speaking: 'Stop a passer-by (role-play): ask if there is a cash machine nearby, how far it is, and check the answer.',
  writing: ['Write a short message telling a guest where the nearest pharmacy and bus stop are from your home.', 'La farmacia è vicina: è all’angolo, di fronte al supermercato. La fermata dell’autobus è un po’ più lontana, a cinque minuti a piedi, in piazza Verdi.', 'Check: vicino / lontano, di fronte a + article, all’angolo, and time with a piedi.'],
  corrections: [
    ['Dove è una farmacia qui vicino?', 'C’è una farmacia qui vicino?', 'For “any” pharmacy, ask C’è una…? Use dov’è for a specific place.'],
    ['È di fronte la chiesa.', 'È di fronte alla chiesa.', 'Di fronte needs a: di fronte alla chiesa.']
  ],
  questions: [
    ['How far is the cathedral?', ['Five minutes on foot', 'Ten minutes on foot', 'Twenty minutes by bus'], 1, 'È a dieci minuti a piedi.'],
    ['Where is the pharmacy?', ['Opposite the cathedral', 'Behind the station', 'In the square'], 0, 'Proprio di fronte.'],
    ['What is next to the pharmacy?', ['A bank', 'A bar', 'A church'], 1, 'Accanto a un bar.'],
    ['What colour is the B&B’s front door?', ['Green', 'Red', 'Blue'], 0, 'Il portone è verde.'],
    ['Listen. What is next to the supermarket?', ['The bank', 'The pharmacy', 'The station'], 0, 'Accanto alla banca.', 'listen'],
    ['Ask if there is a bank nearby.', ['C’è una banca qui vicino?', 'Dov’è banca vicino?', 'Ci sono banca vicino?'], 0, 'C’è una… qui vicino?'],
    ['What does a due passi mean?', ['Very close', 'Two kilometres away', 'Up two floors'], 0, 'Literally “two steps”: very close.'],
    ['Complete: Il bar è ___ angolo.', ['all’', 'nell’', 'dall’'], 0, 'All’angolo = on the corner.'],
    ['Ask how long it takes on foot.', ['Quanto ci vuole a piedi?', 'Quanto costa a piedi?', 'Quando a piedi?'], 0, 'Volerci for time.'],
    ['Formal: “Do you know where the station is?”', ['Sai dov’è la stazione?', 'Sa dov’è la stazione?', 'Sapete dov’è stazione?'], 1, 'Lei: sa.']
  ]
};

expandedLessons[95] = {
  level: 'A1', title: 'Personal information', focus: 'Give and spell personal details for forms and registrations.',
  objectives: ['Give your name, address, date of birth, phone number and email.', 'Understand the fields on an Italian form.', 'Spell and read out numbers clearly.'],
  explanation: [
    'Nei moduli italiani trovi: nome, cognome, data e luogo di nascita, indirizzo (via, numero civico, CAP, città), telefono, email, cittadinanza e codice fiscale. Le date si scrivono giorno/mese/anno. Per l’email si dice chiocciola per @ e punto per il punto. I numeri di telefono si leggono spesso a gruppi: tre quattro sette, due due…',
    'Italian forms ask for nome (first name), cognome (surname), data e luogo di nascita (date and place of birth, day/month/year), indirizzo (address: via + number, postcode CAP, city), cittadinanza (citizenship) and often the codice fiscale (tax code). Say emails with chiocciola (@), punto (.), trattino (-) and trattino basso (_). Read phone numbers in single digits or pairs.'
  ],
  pronunciation: ['Chiocciola has hard ch and soft cc: KYOT-cho-la. CAP is said as a word: kap. Codice fiscale: KO-di-che fi-SKA-le.', 'La mia email è anna punto ricci chiocciola mail punto it.'],
  words: [
    ['l’indirizzo', 'masculine', 'gli indirizzi', 'address', 'Qual è il suo indirizzo?', 'What is your address?'],
    ['la data di nascita', 'feminine', 'le date di nascita', 'date of birth', 'La data di nascita è il 3 maggio 1995.', 'The date of birth is 3 May 1995.'],
    ['il luogo', 'masculine', 'i luoghi', 'place', 'Luogo di nascita: Casablanca.', 'Place of birth: Casablanca.'],
    ['la cittadinanza', 'feminine', 'le cittadinanze', 'citizenship', 'Ho la cittadinanza brasiliana.', 'I have Brazilian citizenship.'],
    ['il modulo', 'masculine', 'i moduli', 'form', 'Compili questo modulo, per favore.', 'Fill in this form, please.'],
    ['la firma', 'feminine', 'le firme', 'signature', 'Metta la firma qui in basso.', 'Put your signature here at the bottom.']
  ],
  construction: 'Qual è il suo / tuo + indirizzo / numero / email? Sono nato / nata a + city il + date. Abito in via + name + number. Il mio numero è… Email: name chiocciola domain punto it. Compilare un modulo, firmare.',
  patterns: [['Sono nata a Lagos il 12 marzo 1998.', 'I was born in Lagos on 12 March 1998.'], ['Abito in via Roma 15, a Pisa.', 'I live at Via Roma 15, in Pisa.'], ['Mi può scrivere l’email qui?', 'Could you write the email here for me?']],
  verb: ['Compilare · present', 'compilo, compili, compila, compiliamo, compilate, compilano'],
  registers: [['Formal', 'Mi può dire la sua data di nascita?', 'Could you tell me your date of birth?'], ['Informal', 'Mi dai il tuo numero?', 'Will you give me your number?']],
  dialogue: [
    ['Segretaria', 'Buongiorno. Per l’iscrizione mi servono alcuni dati. Nome e cognome?', 'Good morning. For the enrolment I need some details. First name and surname?'],
    ['Studente', 'Tariq Hamdan. Hamdan si scrive acca, a, emme, di, a, enne.', 'Tariq Hamdan. Hamdan is spelled H, A, M, D, A, N.'],
    ['Segretaria', 'Data e luogo di nascita?', 'Date and place of birth?'],
    ['Studente', 'Sono nato ad Amman il 7 ottobre 2001.', 'I was born in Amman on 7 October 2001.'],
    ['Segretaria', 'Indirizzo e numero di telefono?', 'Address and phone number?'],
    ['Studente', 'Via Mazzini 22, Firenze. Il numero è 347 228 9105.', 'Via Mazzini 22, Florence. The number is 347 228 9105.']
  ],
  reading: ['Modulo di iscrizione alla palestra. Nome: Lucia. Cognome: Moretti. Nata a: Bari. Data di nascita: 14/02/1990. Indirizzo: via Dante 8, 70121 Bari. Telefono: 333 456 7890. Email: lucia.moretti@posta.it. Corso scelto: pilates, martedì e giovedì. Firma: Lucia Moretti.', 'When was Lucia born, and which course did she choose?', '14 February 1990; pilates on Tuesdays and Thursdays.'],
  listening: ['La mia email è marco trattino bianchi chiocciola libero punto it.', 'Listen. Write the email address.', 'marco-bianchi@libero.it'],
  speaking: 'Role-play registering at a language school: give your name and spell your surname, your date and place of birth, your address and your phone number.',
  writing: ['Fill in a short registration card for a library in sentence form.', 'Mi chiamo Ines Duarte. Sono nata a Porto il 30 giugno 1993. Ho la cittadinanza portoghese. Abito in via Garibaldi 4, a Genova. Il mio numero è 340 112 2334 e la mia email è ines.duarte@email.it.', 'Check: sono nato/a a + city il + date, abito in via…, and correct email words.'],
  corrections: [
    ['Sono nato in 7 ottobre.', 'Sono nato il 7 ottobre.', 'Dates take the article il.'],
    ['Abito a via Mazzini.', 'Abito in via Mazzini.', 'Streets take in: in via, in piazza.']
  ],
  questions: [
    ['Where was Tariq born?', ['Amman', 'Florence', 'Cairo'], 0, 'Sono nato ad Amman.'],
    ['When was Tariq born?', ['7 October 2001', '17 October 2001', '7 August 2001'], 0, 'Il 7 ottobre 2001.'],
    ['What is Tariq’s street?', ['Via Mazzini', 'Via Dante', 'Via Roma'], 0, 'Via Mazzini 22.'],
    ['Which course did Lucia choose?', ['Yoga', 'Pilates', 'Swimming'], 1, 'Corso scelto: pilates.'],
    ['Listen. Which symbol is between marco and bianchi?', ['A dot', 'A hyphen', 'An underscore'], 1, 'Trattino = hyphen.', 'listen'],
    ['How do you say @ in Italian?', ['chiocciola', 'punto', 'trattino'], 0, '@ = chiocciola.'],
    ['What is the CAP?', ['The postcode', 'The tax code', 'The phone prefix'], 0, 'CAP = codice di avviamento postale.'],
    ['Complete: Sono nata ___ Roma.', ['a', 'in', 'di'], 0, 'Born in a city: a.'],
    ['Ask formally for someone’s address.', ['Qual è il tuo indirizzo?', 'Qual è il suo indirizzo?', 'Dove è tuo indirizzo?'], 1, 'Formal: il suo.'],
    ['Complete: Abito ___ piazza Cavour.', ['in', 'a', 'su'], 0, 'In piazza.']
  ]
};

expandedLessons[111] = {
  level: 'A1', title: 'Speed and manner', focus: 'Say how something is done with adverbs: piano, veloce, bene, male, -mente.',
  objectives: ['Use common adverbs of manner: bene, male, piano, forte, veloce.', 'Form adverbs with -mente.', 'Ask someone to speak slowly or louder.'],
  explanation: [
    'Gli avverbi di modo dicono come si fa un’azione e non cambiano: parla bene, guida male, cammina piano. Molti si formano con il femminile dell’aggettivo + -mente (lenta → lentamente, attenta → attentamente). Gli aggettivi in -e aggiungono solo -mente (veloce → velocemente), quelli in -le e -re perdono la e (facile → facilmente, regolare → regolarmente).',
    'Adverbs describe how an action is done and never change form. Make them from the feminine adjective + -mente: rapida → rapidamente. Adjectives in -e just add -mente (veloce → velocemente), but those ending in -le or -re drop the e (gentile → gentilmente, regolare → regolarmente). Some short adverbs are very common: bene, male, piano (slowly / quietly), forte (loudly / hard), veloce, presto, tardi. Compare: È un buon cuoco (adjective) / Cucina bene (adverb).'
  ],
  pronunciation: ['In -mente adverbs the stress falls on men: len-ta-MEN-te, fa-cil-MEN-te. Piano has two syllables: PYA-no.', 'Parli piano, per favore. Parla velocemente!'],
  words: [
    ['piano', 'adverb', '—', 'slowly; quietly', 'Può parlare più piano?', 'Could you speak more slowly?'],
    ['forte', 'adverb', '—', 'loudly; hard', 'Parla più forte, non ti sento!', 'Speak louder, I can’t hear you!'],
    ['veloce', 'adjective / adverb', 'veloci', 'fast', 'Il treno va veloce.', 'The train goes fast.'],
    ['lentamente', 'adverb', '—', 'slowly', 'Leggo lentamente in italiano.', 'I read slowly in Italian.'],
    ['attentamente', 'adverb', '—', 'carefully', 'Ascoltate attentamente.', 'Listen carefully.'],
    ['purtroppo', 'adverb', '—', 'unfortunately', 'Purtroppo non posso venire.', 'Unfortunately I can’t come.']
  ],
  construction: 'Verb + adverb: Guida piano. Adjective (feminine) + -mente: tranquilla → tranquillamente. -le / -re adjectives drop -e: facilmente. Comparisons: più piano, più forte, più lentamente. Requests: Può parlare più piano?',
  patterns: [['Scusi, può parlare più lentamente?', 'Excuse me, could you speak more slowly?'], ['Mia figlia nuota benissimo.', 'My daughter swims very well.'], ['Guida con attenzione: piove!', 'Drive carefully: it’s raining!']],
  verb: ['Guidare · present', 'guido, guidi, guida, guidiamo, guidate, guidano'],
  registers: [['Formal', 'Mi scusi, può ripetere più lentamente?', 'Excuse me, could you repeat more slowly?'], ['Informal', 'Parla più forte, c’è rumore!', 'Speak up, it’s noisy!']],
  dialogue: [
    ['Istruttore', 'Bene, partiamo. Guida piano, mi raccomando.', 'Right, let’s go. Drive slowly, please.'],
    ['Allieva', 'Così va bene?', 'Is this all right?'],
    ['Istruttore', 'Sì, ma gira il volante più lentamente.', 'Yes, but turn the wheel more slowly.'],
    ['Allieva', 'Scusi, non sento bene. Può parlare più forte?', 'Sorry, I can’t hear well. Could you speak louder?'],
    ['Istruttore', 'Ho detto: più lentamente! E guarda attentamente lo specchietto.', 'I said: more slowly! And look carefully in the mirror.'],
    ['Allieva', 'Va bene. Purtroppo sono un po’ nervosa.', 'OK. Unfortunately I’m a bit nervous.']
  ],
  reading: ['Consigli per imparare una lingua: ascolta regolarmente la radio, anche solo dieci minuti al giorno. Leggi lentamente e ad alta voce. Non parlare velocemente all’inizio: è meglio parlare piano e chiaramente. Ripeti spesso le parole nuove e scrivi brevemente cosa hai fatto ogni giorno.', 'How often should you listen to the radio, and how should you speak at first?', 'Regularly, even just ten minutes a day; slowly and clearly.'],
  listening: ['Il mio collega parla velocemente e non capisco niente. Per fortuna mi scrive sempre chiaramente le istruzioni.', 'Listen. What is the problem with the colleague, and what helps?', 'He speaks fast; luckily he always writes the instructions clearly.'],
  speaking: 'Say how you do five things (cook, drive, sing, study, speak Italian) using different adverbs, and ask someone politely to speak more slowly.',
  writing: ['Write a short message to a new colleague describing how your manager works, using four adverbs.', 'Il nostro capo parla velocemente ma spiega tutto chiaramente. Lavora tranquillamente e risponde sempre gentilmente alle email. Purtroppo arriva spesso tardi alle riunioni!', 'Check: -mente formed from the feminine (chiaramente), -le adjectives dropping e (gentilmente), and adverbs after the verb.'],
  corrections: [
    ['Parla italiano molto buono.', 'Parla italiano molto bene.', 'After a verb, use the adverb bene, not the adjective buono.'],
    ['Guida lentomente.', 'Guida lentamente.', '-mente attaches to the feminine form: lenta → lentamente.']
  ],
  questions: [
    ['How should the student drive?', ['Fast', 'Slowly', 'Loudly'], 1, 'Guida piano.'],
    ['What does the student ask the instructor?', ['To speak louder', 'To stop the car', 'To drive'], 0, 'Può parlare più forte?'],
    ['How does the student feel?', ['Tired', 'Nervous', 'Happy'], 1, 'Sono un po’ nervosa.'],
    ['According to the tips, how should you read?', ['Quickly and silently', 'Slowly and aloud', 'Only at night'], 1, 'Leggi lentamente e ad alta voce.'],
    ['Listen. How does the colleague write instructions?', ['Quickly', 'Clearly', 'Badly'], 1, 'Mi scrive sempre chiaramente le istruzioni.', 'listen'],
    ['Adverb from facile:', ['facilemente', 'facilmente', 'facilamente'], 1, '-le adjectives drop e: facilmente.'],
    ['Adverb from attento:', ['attentomente', 'attentamente', 'attentemente'], 1, 'Feminine attenta + -mente.'],
    ['Complete: Marco canta molto ___. (well)', ['buono', 'bene', 'bello'], 1, 'Adverb: bene.'],
    ['Ask politely for slower speech.', ['Può parlare più piano?', 'Parli più alto?', 'Può parlare più forte?'], 0, 'Più piano = more slowly.'],
    ['What does purtroppo mean?', ['Fortunately', 'Unfortunately', 'Too much'], 1, 'Purtroppo = unfortunately.']
  ]
};

expandedLessons[112] = {
  level: 'A1', title: 'Distance and position', focus: 'Prepositions of place and saying how far things are.',
  objectives: ['Describe position with sopra, sotto, dentro, fuori, davanti, dietro, tra.', 'Say how far something is in metres, kilometres or minutes.', 'Combine a, di, da, in, su with the article.'],
  explanation: [
    'Per la posizione si usano sopra, sotto, dentro, fuori, davanti a, dietro, accanto a, tra / fra. Molte preposizioni si uniscono all’articolo: a + il = al, di + la = della, da + i = dai, in + lo = nello, su + le = sulle. Per la distanza si dice: Il lago è a tre chilometri da qui. La scuola è a cento metri dalla stazione. È lontano dal centro?',
    'Position words: sopra (on top of, above), sotto (under), dentro (inside), fuori (outside), davanti a (in front of), dietro (behind), accanto a (next to), tra / fra (between). Simple prepositions a, di, da, in, su join the article: sul tavolo, nella borsa, dalla finestra, agli amici. Distance: a + amount + da + place: a due chilometri dal mare, a cinque minuti dalla stazione.'
  ],
  pronunciation: ['Combined forms keep a double consonant: nella (NEL-la), sulla (SUL-la), dalla (DAL-la). Chilometri: ki-LO-me-tri.', 'Le chiavi sono sul tavolo, nella borsa o sotto il libro?'],
  words: [
    ['sopra', 'preposition / adverb', '—', 'on, above', 'Il gatto dorme sopra l’armadio.', 'The cat sleeps on top of the wardrobe.'],
    ['sotto', 'preposition / adverb', '—', 'under, below', 'Le scarpe sono sotto il letto.', 'The shoes are under the bed.'],
    ['dentro', 'preposition / adverb', '—', 'inside', 'Il portafoglio è dentro lo zaino.', 'The wallet is inside the backpack.'],
    ['dietro', 'preposition / adverb', '—', 'behind', 'Il parcheggio è dietro la chiesa.', 'The car park is behind the church.'],
    ['il chilometro', 'masculine', 'i chilometri', 'kilometre', 'L’aeroporto è a venti chilometri.', 'The airport is twenty kilometres away.'],
    ['il metro', 'masculine', 'i metri', 'metre', 'La fermata è a cento metri.', 'The stop is a hundred metres away.']
  ],
  construction: 'Position: sopra / sotto / dentro / dietro + article + noun; davanti a / accanto a + article (davanti alla porta). Combined prepositions: al, allo, alla, ai, agli, alle (and nel, sul, dal, del…). Distance: È a + number + metri / chilometri / minuti + da + place.',
  patterns: [['Il telecomando è sul divano.', 'The remote is on the sofa.'], ['La spiaggia è a due chilometri dall’albergo.', 'The beach is two kilometres from the hotel.'], ['Il bagno è tra la cucina e la camera.', 'The bathroom is between the kitchen and the bedroom.']],
  verb: ['Trovare · present', 'trovo, trovi, trova, troviamo, trovate, trovano · Non trovo le chiavi!'],
  registers: [['Formal', 'Scusi, il parcheggio è lontano dall’albergo?', 'Excuse me, is the car park far from the hotel?'], ['Informal', 'Dove hai messo il caricabatterie?', 'Where did you put the charger?']],
  dialogue: [
    ['Giada', 'Mamma, non trovo il telefono!', 'Mum, I can’t find my phone!'],
    ['Mamma', 'Hai guardato sul tavolo della cucina?', 'Have you looked on the kitchen table?'],
    ['Giada', 'Sì, e anche nella borsa e sotto il divano.', 'Yes, and in my bag and under the sofa too.'],
    ['Mamma', 'E dentro la giacca? È lì, dietro la porta.', 'And inside your jacket? It’s there, behind the door.'],
    ['Giada', 'Eccolo! Era nella tasca della giacca.', 'Here it is! It was in the jacket pocket.'],
    ['Mamma', 'Brava. Adesso vai, l’autobus è a cinque minuti!', 'Well done. Now go, the bus is five minutes away!']
  ],
  reading: ['Il campeggio “Le Pinete” è a cinquecento metri dal mare e a tre chilometri dal paese. Le tende sono tra gli alberi, dietro il ristorante. Il supermercato è dentro il campeggio, accanto alla reception. Davanti all’ingresso c’è la fermata dell’autobus per la città, che è a venticinque chilometri.', 'How far is the campsite from the sea, and where is the supermarket?', '500 metres; inside the campsite, next to reception.'],
  listening: ['Il parcheggio è dietro il museo, a duecento metri. L’ingresso è tra la biglietteria e il bar.', 'Listen. Where is the car park, and where is the entrance?', 'Behind the museum, 200 metres away; between the ticket office and the bar.'],
  speaking: 'Describe the position of five things in your room and how far your home is from work, a station and a shop.',
  writing: ['Write a message to a guest explaining where things are in your flat and how far it is from the station.', 'Le chiavi sono sotto il vaso, davanti alla porta. Gli asciugamani sono nell’armadio del bagno. La macchina del caffè è sul tavolo, accanto al frigo. La stazione è a dieci minuti a piedi.', 'Check: combined prepositions (sul, nell’, al), davanti a / accanto a with a, and distance with a + amount.'],
  corrections: [
    ['Il libro è su il tavolo.', 'Il libro è sul tavolo.', 'Su + il combine into sul.'],
    ['La scuola è due chilometri da qui.', 'La scuola è a due chilometri da qui.', 'Distance needs a before the amount.']
  ],
  questions: [
    ['Where had Giada already looked?', ['On the table, in her bag, under the sofa', 'In the car', 'In her room only'], 0, 'Sul tavolo, nella borsa, sotto il divano.'],
    ['Where was the phone?', ['In the jacket pocket', 'Under the bed', 'On the sofa'], 0, 'Era nella tasca della giacca.'],
    ['Where is the jacket?', ['Behind the door', 'On the chair', 'In the bag'], 0, 'Dietro la porta.'],
    ['How far is the campsite from the village?', ['500 metres', '3 kilometres', '25 kilometres'], 1, 'A tre chilometri dal paese.'],
    ['Listen. How far is the car park?', ['200 metres', '2 kilometres', '20 metres'], 0, 'A duecento metri.', 'listen'],
    ['Complete: Le chiavi sono ___ borsa. (in + la)', ['nella', 'in la', 'nela'], 0, 'In + la = nella.'],
    ['Complete: Il gatto è ___ tetto. (su + il)', ['sul', 'su il', 'sullo'], 0, 'Su + il = sul.'],
    ['Complete: Abito ___ due passi dal centro.', ['a', 'in', 'da'], 0, 'Distance: a due passi.'],
    ['Opposite of sopra:', ['sotto', 'dietro', 'fuori'], 0, 'Sopra / sotto.'],
    ['Complete: La banca è davanti ___ posta.', ['alla', 'la', 'della'], 0, 'Davanti a + la = alla.']
  ]
};

expandedLessons[113] = {
  level: 'A1', title: 'Size and weight', focus: 'Describe size and weight, and buy things by the kilo, gram or size.',
  objectives: ['Describe things as grande, piccolo, lungo, corto, pesante, leggero.', 'Use molto, troppo and abbastanza with adjectives.', 'Ask and answer about weight and measurements.'],
  explanation: [
    'Per descrivere le dimensioni si usano grande, piccolo, alto, basso, lungo, corto, largo, stretto; per il peso pesante e leggero. Con molto si rafforza (molto pesante), con troppo si dice che è più del necessario (troppo grande), con abbastanza che è sufficiente (abbastanza leggero). Per il peso: Quanto pesa? Pesa due chili. Il chilo, il grammo, l’etto (100 grammi).',
    'Size adjectives agree with the noun: una valigia pesante, due borse leggere. Molto = very, troppo = too, abbastanza = enough / quite, poco = not very. Ask Quanto pesa? (How much does it weigh?) and Quanto è lungo / alto? Italians often buy food by the etto (100 g): due etti di prosciutto. Measurements: È lungo due metri. Misura 30 centimetri.'
  ],
  pronunciation: ['Etto has a long tt: ET-to. Pesante has an open e: pe-SAN-te. Leggero has a long gg: led-JE-ro.', 'Questa valigia è troppo pesante: pesa venticinque chili!'],
  words: [
    ['pesante', 'adjective', 'pesanti', 'heavy', 'Lo zaino è molto pesante.', 'The backpack is very heavy.'],
    ['leggero', 'adjective', 'leggeri', 'light', 'Questa giacca è leggera e calda.', 'This jacket is light and warm.'],
    ['il chilo', 'masculine', 'i chili', 'kilo', 'Un chilo di mele, per favore.', 'A kilo of apples, please.'],
    ['l’etto', 'masculine', 'gli etti', '100 grams', 'Vorrei due etti di formaggio.', 'I’d like 200 grams of cheese.'],
    ['la valigia', 'feminine', 'le valigie', 'suitcase', 'La valigia non può superare 23 chili.', 'The suitcase can’t exceed 23 kilos.'],
    ['largo', 'adjective', 'larghi', 'wide; loose', 'Questi pantaloni sono troppo larghi.', 'These trousers are too loose.']
  ],
  construction: 'molto / troppo / abbastanza / poco + adjective (agreeing with the noun). Quanto pesa / pesano? Pesa + number + chili / grammi. È lungo / largo / alto + measurement. Food: un etto / due etti di + noun.',
  patterns: [['Il pacco pesa tre chili e mezzo.', 'The parcel weighs three and a half kilos.'], ['Questo tavolo è troppo grande per la cucina.', 'This table is too big for the kitchen.'], ['Mi dà tre etti di prosciutto cotto?', 'Can I have 300 grams of cooked ham?']],
  verb: ['Pesare · present', 'peso, pesi, pesa, pesiamo, pesate, pesano · Quanto pesa la valigia?'],
  registers: [['Formal', 'Scusi, quanto pesa questo pacco?', 'Excuse me, how much does this parcel weigh?'], ['Informal', 'Ti sta troppo largo, prova la taglia più piccola.', 'It’s too loose on you, try the smaller size.']],
  dialogue: [
    ['Impiegato', 'Buongiorno. Mette la valigia sulla bilancia, per favore?', 'Good morning. Could you put the suitcase on the scales, please?'],
    ['Passeggera', 'Ecco. Quanto pesa?', 'There. How much does it weigh?'],
    ['Impiegato', 'Venticinque chili. È troppo pesante: il massimo è ventitré.', 'Twenty-five kilos. It’s too heavy: the maximum is twenty-three.'],
    ['Passeggera', 'Allora tolgo questi libri e li metto nello zaino.', 'Then I’ll take out these books and put them in my backpack.'],
    ['Impiegato', 'Adesso pesa ventidue chili. Va bene.', 'Now it weighs twenty-two kilos. That’s fine.'],
    ['Passeggera', 'Perfetto. Lo zaino però è abbastanza pesante adesso!', 'Perfect. But the backpack is quite heavy now!']
  ],
  reading: ['Al banco della gastronomia: “Buongiorno, vorrei due etti di prosciutto crudo, un etto e mezzo di mortadella e mezzo chilo di mozzarella. Il pane è a fette? Sì? Allora una pagnotta piccola, grazie.” Il commesso pesa tutto e dice: “Sono quindici euro e quaranta.”', 'How much mortadella does the customer ask for, and how much is the total?', '150 grams (un etto e mezzo); €15.40.'],
  listening: ['Il divano è lungo due metri, ma la parete del soggiorno è lunga solo un metro e ottanta. È troppo grande!', 'Listen. Why can’t the sofa go in the living room?', 'It is two metres long but the wall is only 1.80 m: it’s too big.'],
  speaking: 'Describe three objects near you by size and weight, using molto, troppo and abbastanza, and order three foods by weight at a deli counter.',
  writing: ['Write a message selling a bike online, with its size, weight and condition.', 'Vendo bicicletta da città, colore grigio. È leggera: pesa solo dodici chili. Il telaio è medio, va bene per persone alte da 1,65 a 1,80. È in buono stato. Prezzo: 150 euro.', 'Check: adjectives agreeing with the noun, pesa + number, and measurements with metri / centimetri.'],
  corrections: [
    ['La valigia è troppa pesante.', 'La valigia è troppo pesante.', 'Before an adjective, troppo is an adverb and does not change.'],
    ['Vorrei due etto di formaggio.', 'Vorrei due etti di formaggio.', 'Plural of etto is etti.']
  ],
  questions: [
    ['How much does the suitcase weigh at first?', ['22 kilos', '23 kilos', '25 kilos'], 2, 'Venticinque chili.'],
    ['What is the maximum weight?', ['20 kilos', '23 kilos', '25 kilos'], 1, 'Il massimo è ventitré.'],
    ['What does the passenger take out of the suitcase?', ['Shoes', 'Books', 'Clothes'], 1, 'Tolgo questi libri.'],
    ['How much prosciutto crudo does the customer order?', ['100 g', '200 g', '500 g'], 1, 'Due etti di prosciutto crudo.'],
    ['Listen. How long is the sofa?', ['1.80 metres', '2 metres', '2.80 metres'], 1, 'Il divano è lungo due metri.', 'listen'],
    ['How many grams are in un etto?', ['10', '100', '1000'], 1, 'Un etto = 100 grammi.'],
    ['Complete: Queste scarpe sono troppo ___. (tight)', ['strette', 'stretti', 'stretta'], 0, 'Feminine plural: strette.'],
    ['Opposite of pesante:', ['leggero', 'largo', 'lungo'], 0, 'Pesante / leggero.'],
    ['Ask how much the parcel weighs.', ['Quanto pesa il pacco?', 'Quanto costa il pacco?', 'Quanto è il pacco grande?'], 0, 'Pesare = to weigh.'],
    ['Complete: Lo zaino è ___ leggero per il viaggio. (quite)', ['abbastanza', 'troppa', 'molti'], 0, 'Abbastanza = quite, enough.']
  ]
};

expandedLessons[114] = {
  level: 'A1', title: 'Directions', focus: 'Follow and give step-by-step route instructions.',
  objectives: ['Understand route instructions with vai dritto, gira, prendi, attraversa.', 'Use ordinal numbers for streets: la prima, la seconda a destra.', 'Give simple directions to your home or a landmark.'],
  explanation: [
    'Per dare indicazioni si usa l’imperativo: vai / vada dritto, gira / giri a destra o a sinistra, prendi / prenda la seconda strada, attraversa / attraversi la piazza, continua fino al semaforo. I numeri ordinali indicano la strada: la prima a destra, la terza a sinistra. Le parole utili sono semaforo, incrocio, rotonda, ponte, fino a, dopo, alla fine di.',
    'Route instructions use the imperative: informal vai dritto, gira, prendi, attraversa; formal vada dritto, giri, prenda, attraversi. Streets are counted with ordinals: prendi la seconda a sinistra (the second street on the left). Landmarks: il semaforo (traffic lights), l’incrocio (crossroads), la rotonda (roundabout), il ponte (bridge). Fino a = as far as; dopo = after; alla fine della strada = at the end of the road.'
  ],
  pronunciation: ['Dritto has a long tt: DRIT-to. Semaforo is stressed on the second syllable: se-MA-fo-ro. Attraversa: at-tra-VER-sa.', 'Vai dritto fino al semaforo, poi gira a sinistra.'],
  words: [
    ['dritto', 'adverb', '—', 'straight on', 'Vada sempre dritto.', 'Keep going straight on.'],
    ['il semaforo', 'masculine', 'i semafori', 'traffic lights', 'Al semaforo gira a destra.', 'At the traffic lights turn right.'],
    ['l’incrocio', 'masculine', 'gli incroci', 'crossroads, junction', 'Dopo l’incrocio c’è la scuola.', 'After the crossroads there’s the school.'],
    ['la rotonda', 'feminine', 'le rotonde', 'roundabout', 'Alla rotonda prendi la seconda uscita.', 'At the roundabout take the second exit.'],
    ['il ponte', 'masculine', 'i ponti', 'bridge', 'Attraversa il ponte e continua.', 'Cross the bridge and continue.'],
    ['attraversare', 'verb', '—', 'to cross', 'Attraversiamo la strada qui.', 'Let’s cross the road here.']
  ],
  construction: 'Vai / Vada + dritto (fino a + place). Gira / Giri + a destra / a sinistra (al semaforo). Prendi / Prenda + la prima / seconda / terza + a destra / a sinistra. Attraversa / Attraversi + il ponte / la piazza. È + sulla destra / sulla sinistra.',
  patterns: [['Prenda la terza a destra.', 'Take the third street on the right.'], ['Alla fine della strada gira a sinistra.', 'At the end of the road turn left.'], ['Il museo è sulla sinistra, dopo il ponte.', 'The museum is on the left, after the bridge.']],
  verb: ['Girare · imperative', 'tu: gira! · Lei: giri! · voi: girate! · non girare!'],
  registers: [['Formal', 'Vada dritto e prenda la seconda a sinistra.', 'Go straight on and take the second on the left.'], ['Informal', 'Vai dritto e prendi la seconda a sinistra.', 'Go straight on and take the second on the left.']],
  dialogue: [
    ['Ospite', 'Ciao Rosa, sono alla stazione. Come arrivo a casa tua?', 'Hi Rosa, I’m at the station. How do I get to your place?'],
    ['Rosa', 'Esci dalla stazione e vai dritto fino al semaforo.', 'Leave the station and go straight on as far as the traffic lights.'],
    ['Ospite', 'Ok, al semaforo giro a destra?', 'OK, do I turn right at the lights?'],
    ['Rosa', 'No, a sinistra. Poi attraversa il ponte e prendi la seconda a destra.', 'No, left. Then cross the bridge and take the second on the right.'],
    ['Ospite', 'La seconda a destra dopo il ponte. E poi?', 'The second on the right after the bridge. And then?'],
    ['Rosa', 'La mia casa è sulla sinistra, numero 12, con il portone blu.', 'My house is on the left, number 12, with the blue door.']
  ],
  reading: ['Percorso a piedi per il castello: dalla piazza del mercato vai dritto per via Roma. Al primo incrocio gira a destra e continua fino alla rotonda. Alla rotonda prendi la terza uscita e sali la strada fino al parco. Attraversa il parco: il castello è alla fine del sentiero, sulla destra. Ci vogliono circa venti minuti.', 'What should you do at the roundabout, and where is the castle?', 'Take the third exit; at the end of the path, on the right.'],
  listening: ['Giri a sinistra dopo la farmacia, poi vada dritto per duecento metri. L’ufficio postale è sulla destra.', 'Listen. Where do you turn, and which side is the post office on?', 'Turn left after the pharmacy; the post office is on the right.'],
  speaking: 'Give step-by-step directions from a station or bus stop to your home, using at least four instructions and one landmark.',
  writing: ['Write directions for a friend from the main square of your town to your favourite café.', 'Dalla piazza principale vai dritto per via Mazzini. Al secondo semaforo gira a destra. Attraversa il ponte e prendi la prima a sinistra. Il bar è sulla destra, accanto alla libreria.', 'Check: tu imperative forms (vai, gira, prendi, attraversa), ordinals with a destra / a sinistra, and a final landmark.'],
  corrections: [
    ['Gira alla destra al semaforo.', 'Gira a destra al semaforo.', 'The fixed expression is a destra / a sinistra.'],
    ['Prenda la due strada a sinistra.', 'Prenda la seconda strada a sinistra.', 'Use ordinal numbers for streets: seconda.']
  ],
  questions: [
    ['Where should the guest go first?', ['Straight on to the traffic lights', 'Over the bridge', 'Left after the station'], 0, 'Vai dritto fino al semaforo.'],
    ['Which way at the traffic lights?', ['Right', 'Left', 'Straight on'], 1, 'No, a sinistra.'],
    ['What colour is Rosa’s door?', ['Green', 'Blue', 'Red'], 1, 'Con il portone blu.'],
    ['How long does the walk to the castle take?', ['About 10 minutes', 'About 20 minutes', 'About an hour'], 1, 'Circa venti minuti.'],
    ['Listen. After what do you turn left?', ['The pharmacy', 'The bank', 'The post office'], 0, 'Giri a sinistra dopo la farmacia.', 'listen'],
    ['Formal: “Turn right.”', ['Gira a destra.', 'Giri a destra.', 'Girate a destra.'], 1, 'Lei imperative: giri.'],
    ['Informal: “Take the first on the left.”', ['Prendi la prima a sinistra.', 'Prenda la prima a sinistra.', 'Prendi la uno a sinistra.'], 0, 'Tu imperative + ordinal.'],
    ['What is il semaforo?', ['Traffic lights', 'A roundabout', 'A bridge'], 0, 'Semaforo = traffic lights.'],
    ['Complete: Vai dritto ___ alla chiesa. (as far as)', ['fino', 'dopo', 'tra'], 0, 'Fino a = as far as.'],
    ['Where is something that is sulla destra?', ['On the right', 'Straight ahead', 'Behind you'], 0, 'Sulla destra = on the right.']
  ]
};
