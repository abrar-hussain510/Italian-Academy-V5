'use strict';

/* A1 final exam bank. Target: 100 tasks.
   Mix: reading 20, listening 20, vocabulary 20, grammar 30, writing 5, speaking 5. */
{
  const add = (n, skill, topic, lessons, type, q, rest) => finalBank.A1.push({id: `A1-${String(n).padStart(3, '0')}`, skill, topic, lessons, type, q, ...rest});
  const mc = (n, skill, topic, lessons, q, choices, answer, explain, extra = {}) => add(n, skill, topic, lessons, 'mc', q, {choices, answer, explain, ...extra});

  /* ---------- Reading (20) ---------- */
  finalPassages['A1-R1'] = {title: 'Annuncio', text: 'Affittasi camera singola in appartamento con due studentesse, vicino all’università. La camera è luminosa e ha una scrivania e un armadio grande. Cucina e bagno in comune. Prezzo: 350 euro al mese, spese incluse. Non si accettano animali. Telefonare a Chiara dopo le 18: 340 556 7788.'};
  mc(1, 'reading', 'Housing notice', [17, 113], 'What is for rent?', ['A single room', 'A whole flat', 'A double room'], 0, 'Affittasi camera singola.', {passage: 'A1-R1'});
  mc(2, 'reading', 'Housing notice', [17, 3], 'Who lives in the flat now?', ['Two female students', 'A family', 'Chiara’s parents'], 0, 'Con due studentesse.', {passage: 'A1-R1'});
  mc(3, 'reading', 'Housing notice', [17, 2], 'What does the price include?', ['Only the room', 'The bills', 'Breakfast'], 1, 'Spese incluse means bills included.', {passage: 'A1-R1'});
  mc(4, 'reading', 'Housing notice', [17, 89], 'Which statement is true?', ['Pets are welcome.', 'Pets are not accepted.', 'Only cats are accepted.'], 1, 'Non si accettano animali.', {passage: 'A1-R1'});
  mc(5, 'reading', 'Housing notice', [131, 2], 'When should you phone Chiara?', ['Before 6 p.m.', 'After 6 p.m.', 'Only at weekends'], 1, 'Dopo le 18.', {passage: 'A1-R1'});

  finalPassages['A1-R2'] = {title: 'Email da Lucia', text: 'Ciao Ben! Come stai? Io sto bene. Da settembre lavoro in un ufficio a Bologna. I miei colleghi sono simpatici, ma il lavoro è lungo: inizio alle otto e finisco alle sei. La sera sono stanca e cucino poco. Il sabato vado al mercato e la domenica faccio una passeggiata in collina con il mio cane, Pippo. Quando vieni a trovarmi? Un abbraccio, Lucia.'};
  mc(6, 'reading', 'Personal email', [18, 95], 'Where does Lucia work now?', ['In a shop in Bologna', 'In an office in Bologna', 'In a school in Bologna'], 1, 'Lavoro in un ufficio a Bologna.', {passage: 'A1-R2'});
  mc(7, 'reading', 'Personal email', [129, 18], 'What does Lucia think of her colleagues?', ['They are nice.', 'They are boring.', 'She doesn’t know them yet.'], 0, 'I miei colleghi sono simpatici.', {passage: 'A1-R2'});
  mc(8, 'reading', 'Personal email', [2, 14], 'How long is her working day?', ['From 9 to 5', 'From 8 to 6', 'From 8 to 4'], 1, 'Inizio alle otto e finisco alle sei.', {passage: 'A1-R2'});
  mc(9, 'reading', 'Personal email', [130, 6], 'What does Lucia do on Sundays?', ['She goes to the market.', 'She walks in the hills with her dog.', 'She cooks for friends.'], 1, 'La domenica faccio una passeggiata in collina con il mio cane.', {passage: 'A1-R2'});
  add(10, 'reading', 'Personal email', [14, 130], 'multi', 'Choose the two things Lucia says about her evenings and weekends.', {choices: ['She is tired in the evening.', 'She goes to the market on Saturdays.', 'She goes to the cinema on Fridays.', 'She cooks a lot in the evening.'], answer: [0, 1], explain: 'La sera sono stanca; il sabato vado al mercato. She cooks little (cucino poco).', passage: 'A1-R2'});

  finalPassages['A1-R3'] = {title: 'Orari della piscina comunale', text: 'Piscina comunale – Orario invernale. Lunedì: chiuso. Dal martedì al venerdì: 7:00–14:00 e 16:00–21:30. Sabato: 9:00–19:00. Domenica: 9:00–13:00. Ingresso adulti: 6 euro. Bambini sotto i 12 anni: 3 euro. È obbligatoria la cuffia. Lezioni di nuoto per principianti: martedì e giovedì alle 18:30.'};
  mc(11, 'reading', 'Timetable', [135, 6], 'On which day is the pool closed?', ['Monday', 'Saturday', 'Sunday'], 0, 'Lunedì: chiuso.', {passage: 'A1-R3'});
  mc(12, 'reading', 'Timetable', [135, 2], 'Can you swim on Wednesday at 3 p.m.?', ['Yes', 'No, it closes from 2 to 4 p.m.', 'No, it opens at 7 p.m.'], 1, 'The pool is open 7:00–14:00 and 16:00–21:30.', {passage: 'A1-R3'});
  mc(13, 'reading', 'Timetable', [2, 127], 'How much does a 10-year-old pay?', ['€3', '€6', 'Nothing'], 0, 'Bambini sotto i 12 anni: 3 euro.', {passage: 'A1-R3'});
  mc(14, 'reading', 'Timetable', [130, 93], 'What must every swimmer wear?', ['A swimming cap', 'Goggles', 'Flip-flops'], 0, 'È obbligatoria la cuffia.', {passage: 'A1-R3'});
  mc(15, 'reading', 'Timetable', [130, 6], 'When are the beginners’ lessons?', ['Tuesday and Thursday at 6:30 p.m.', 'Saturday at 9 a.m.', 'Every day at 6:30 p.m.'], 0, 'Martedì e giovedì alle 18:30.', {passage: 'A1-R3'});

  finalPassages['A1-R4'] = {title: 'Cartolina', text: 'Cara nonna, siamo a Lecce da tre giorni. La città è bellissima e fa molto caldo. L’albergo è piccolo ma pulito, e la colazione è buonissima. Oggi visitiamo il centro e domani andiamo al mare in autobus. Marco mangia gelato tre volte al giorno! Torniamo a casa sabato. Baci, Anna e Marco.'};
  mc(16, 'reading', 'Postcard', [19, 6], 'How long have Anna and Marco been in Lecce?', ['Two days', 'Three days', 'A week'], 1, 'Siamo a Lecce da tre giorni.', {passage: 'A1-R4'});
  mc(17, 'reading', 'Postcard', [15], 'What is the weather like?', ['Very hot', 'Rainy', 'Cold and windy'], 0, 'Fa molto caldo.', {passage: 'A1-R4'});
  mc(18, 'reading', 'Postcard', [132, 129], 'How do they describe the hotel?', ['Big and modern', 'Small but clean', 'Expensive and noisy'], 1, 'L’albergo è piccolo ma pulito.', {passage: 'A1-R4'});
  mc(19, 'reading', 'Postcard', [119, 19], 'How will they go to the beach tomorrow?', ['By train', 'By bus', 'On foot'], 1, 'Andiamo al mare in autobus.', {passage: 'A1-R4'});
  mc(20, 'reading', 'Postcard', [6], 'When are they going home?', ['On Friday', 'On Saturday', 'On Sunday'], 1, 'Torniamo a casa sabato.', {passage: 'A1-R4'});

  /* ---------- Listening (20) ---------- */
  finalPassages['A1-L1'] = {audio: true, title: 'Al bar', text: 'Buongiorno! Vorrei un cappuccino e una spremuta d’arancia. Per mia figlia una cioccolata calda. Quanto costa tutto? Sono sette euro e quaranta. Pago con la carta, grazie.'};
  mc(21, 'listening', 'Café order', [125], 'What does the customer order for herself?', ['A cappuccino and an orange juice', 'An espresso and a croissant', 'A hot chocolate'], 0, 'Vorrei un cappuccino e una spremuta d’arancia.', {passage: 'A1-L1'});
  mc(22, 'listening', 'Café order', [125, 3], 'What is for her daughter?', ['A hot chocolate', 'A fruit juice', 'A croissant'], 0, 'Per mia figlia una cioccolata calda.', {passage: 'A1-L1'});
  mc(23, 'listening', 'Café order', [125, 2], 'How much does everything cost?', ['€4.70', '€7.40', '€7.14'], 1, 'Sette euro e quaranta.', {passage: 'A1-L1'});
  mc(24, 'listening', 'Café order', [125, 134], 'How does she pay?', ['In cash', 'By card', 'Her daughter pays'], 1, 'Pago con la carta.', {passage: 'A1-L1'});

  finalPassages['A1-L2'] = {audio: true, title: 'Annuncio in stazione', text: 'Il treno regionale delle nove e venticinque per Ancona partirà dal binario cinque con un ritardo di quindici minuti. Ci scusiamo per il disagio.'};
  mc(25, 'listening', 'Station announcement', [133], 'Where is the train going?', ['Ancona', 'Arezzo', 'Avellino'], 0, 'Per Ancona.', {passage: 'A1-L2'});
  mc(26, 'listening', 'Station announcement', [133, 2], 'What was the scheduled departure time?', ['9:25', '9:15', '5:25'], 0, 'Delle nove e venticinque.', {passage: 'A1-L2'});
  mc(27, 'listening', 'Station announcement', [133], 'Which platform?', ['Four', 'Five', 'Fifteen'], 1, 'Dal binario cinque.', {passage: 'A1-L2'});
  mc(28, 'listening', 'Station announcement', [133, 2], 'How late is the train?', ['Five minutes', 'Fifteen minutes', 'Twenty-five minutes'], 1, 'Un ritardo di quindici minuti.', {passage: 'A1-L2'});

  finalPassages['A1-L3'] = {audio: true, title: 'Messaggio in segreteria', text: 'Ciao Paola, sono Gianni. Sabato faccio una festa per il mio compleanno, a casa mia, alle otto. Vieni? Porta anche tua sorella! Rispondimi entro giovedì. Il mio numero è tre tre nove, quarantadue, sessantotto, zero cinque.'};
  mc(29, 'listening', 'Voicemail invitation', [136, 127], 'Why is Gianni having a party?', ['It’s his birthday', 'He has a new job', 'He is moving house'], 0, 'Una festa per il mio compleanno.', {passage: 'A1-L3'});
  mc(30, 'listening', 'Voicemail invitation', [136, 2], 'When does the party start?', ['Friday at 8', 'Saturday at 8', 'Saturday at 6'], 1, 'Sabato… alle otto.', {passage: 'A1-L3'});
  mc(31, 'listening', 'Voicemail invitation', [136, 3], 'Who else is invited?', ['Paola’s sister', 'Paola’s brother', 'Paola’s colleague'], 0, 'Porta anche tua sorella.', {passage: 'A1-L3'});
  mc(32, 'listening', 'Voicemail invitation', [136, 6], 'By when should Paola answer?', ['Wednesday', 'Thursday', 'Saturday'], 1, 'Rispondimi entro giovedì.', {passage: 'A1-L3'});
  mc(33, 'listening', 'Voicemail invitation', [131, 2], 'Which is Gianni’s number?', ['339 42 68 05', '339 24 86 05', '393 42 68 50'], 0, 'Tre tre nove, quarantadue, sessantotto, zero cinque.', {passage: 'A1-L3'});

  finalPassages['A1-L4'] = {audio: true, title: 'Indicazioni', text: 'Per la farmacia? Allora, vada dritto fino al semaforo, poi giri a destra. La farmacia è dopo la banca, di fronte al supermercato. Sono cinque minuti a piedi.'};
  mc(34, 'listening', 'Directions', [94, 114], 'What should you do at the traffic lights?', ['Turn left', 'Turn right', 'Go straight on'], 1, 'Poi giri a destra.', {passage: 'A1-L4'});
  mc(35, 'listening', 'Directions', [112, 126], 'Where is the pharmacy?', ['Before the bank', 'After the bank, opposite the supermarket', 'Next to the traffic lights'], 1, 'Dopo la banca, di fronte al supermercato.', {passage: 'A1-L4'});
  mc(36, 'listening', 'Directions', [112, 111], 'How far is it?', ['Five minutes on foot', 'Fifteen minutes by bus', 'Five minutes by car'], 0, 'Sono cinque minuti a piedi.', {passage: 'A1-L4'});
  mc(37, 'listening', 'Directions', [87, 93], 'Is the speaker formal or informal?', ['Formal (Lei)', 'Informal (tu)', 'It is impossible to tell'], 0, 'Vada and giri are formal Lei imperatives.', {passage: 'A1-L4'});

  mc(38, 'listening', 'Numbers and time', [2], 'Listen. What time is it?', ['4:45', '5:15', '5:45'], 2, 'Sono le sei meno un quarto = 5:45.', {audio: 'Che ore sono? Sono le sei meno un quarto.'});
  mc(39, 'listening', 'Weather', [15], 'Listen. What is the weather like tomorrow?', ['Sunny and warm', 'Rainy in the morning, sunny in the afternoon', 'Snow all day'], 1, 'Domani piove la mattina, ma il pomeriggio c’è il sole.', {audio: 'Domani piove la mattina, ma il pomeriggio c’è il sole.'});
  mc(40, 'listening', 'Shopping', [139, 13], 'Listen. What does the customer buy?', ['300 g of ham and a kilo of bread', 'Three kilos of apples', 'Three bottles of water'], 0, 'Tre etti di prosciutto e un chilo di pane.', {audio: 'Buongiorno, vorrei tre etti di prosciutto e un chilo di pane, per favore.'});

  /* ---------- Vocabulary (20) ---------- */
  mc(41, 'vocabulary', 'Family', [3], 'La madre di mio padre è mia…', ['zia', 'nonna', 'cugina'], 1, 'Your father’s mother is your grandmother: nonna.');
  mc(42, 'vocabulary', 'Family', [3], 'Il figlio di mia zia è mio…', ['cugino', 'nipote', 'fratello'], 0, 'Your aunt’s son is your cousin: cugino.');
  mc(43, 'vocabulary', 'Days and months', [6], 'Which day comes after giovedì?', ['mercoledì', 'venerdì', 'sabato'], 1, 'Giovedì (Thursday) → venerdì (Friday).');
  mc(44, 'vocabulary', 'Days and months', [6, 15], 'Which month is in winter in Italy?', ['luglio', 'febbraio', 'maggio'], 1, 'Febbraio (February) is a winter month.');
  mc(45, 'vocabulary', 'Food', [4, 134], 'Which one is a drink?', ['il pane', 'il latte', 'il formaggio'], 1, 'Il latte (milk) is a drink.');
  mc(46, 'vocabulary', 'Food', [4, 139], 'Which one is a fruit?', ['la carota', 'la pesca', 'la cipolla'], 1, 'La pesca (peach) is a fruit.');
  mc(47, 'vocabulary', 'Home', [17], 'Where do you usually sleep?', ['in cucina', 'in camera da letto', 'in bagno'], 1, 'La camera da letto is the bedroom.');
  mc(48, 'vocabulary', 'Home', [17], 'What do you use to open a door?', ['la chiave', 'la sedia', 'la finestra'], 0, 'La chiave is the key.');
  mc(49, 'vocabulary', 'Health', [16], 'Ho mal di testa. Where does it hurt?', ['The head', 'The stomach', 'The teeth'], 0, 'La testa is the head.');
  mc(50, 'vocabulary', 'Transport', [19, 133], 'Where do you buy a train ticket?', ['in biglietteria', 'in farmacia', 'in libreria'], 0, 'La biglietteria is the ticket office.');
  mc(51, 'vocabulary', 'Colours', [5], 'What colour do you get by mixing giallo and blu?', ['rosso', 'verde', 'viola'], 1, 'Yellow and blue make green: verde.');
  mc(52, 'vocabulary', 'Weather', [15], 'Fa freddo e c’è la neve. What season is it probably?', ['l’estate', 'l’inverno', 'la primavera'], 1, 'Cold and snow suggest winter: l’inverno.');
  mc(53, 'vocabulary', 'Work', [18], 'Who works in a hospital and helps the doctor?', ['l’infermiere', 'il cameriere', 'il commesso'], 0, 'L’infermiere is a nurse.');
  mc(54, 'vocabulary', 'Opposites', [129, 113], 'What is the opposite of alto?', ['basso', 'grande', 'magro'], 0, 'Alto (tall) ↔ basso (short).');
  mc(55, 'vocabulary', 'Opposites', [135], 'What is the opposite of aperto?', ['chiuso', 'libero', 'pieno'], 0, 'Aperto (open) ↔ chiuso (closed).');
  add(56, 'vocabulary', 'Food', [4, 139, 134], 'multi', 'Select the three vegetables.', {choices: ['la zucchina', 'la mela', 'la patata', 'gli spinaci', 'la fragola'], answer: [0, 2, 3], explain: 'Zucchina, patata and spinaci are vegetables; mela and fragola are fruit.'});
  add(57, 'vocabulary', 'Classroom words', [138], 'multi', 'Select the two questions that ask about meaning or how to say something.', {choices: ['Che cosa significa “stanco”?', 'Come si dice “window”?', 'Dove abiti?', 'Quanti anni hai?'], answer: [0, 1], explain: 'Che cosa significa…? asks the meaning; Come si dice…? asks the Italian word.'});
  add(58, 'vocabulary', 'Free time', [130], 'fill', 'Complete with one word: Il sabato ___ a tennis con mio fratello. (I play)', {answer: ['gioco'], explain: 'Giocare a + sport: gioco a tennis.'});
  add(59, 'vocabulary', 'Free time', [130], 'fill', 'Complete with one word: Mia sorella ___ il pianoforte. (plays an instrument)', {answer: ['suona'], explain: 'Instruments take suonare: suona.'});
  add(60, 'vocabulary', 'Numbers', [2], 'fill', 'Write the number in words: 17', {answer: ['diciassette'], explain: '17 = diciassette.'});

  /* ---------- Grammar (30) ---------- */
  mc(61, 'grammar', 'Articles', [9, 88], 'Choose the article: ___ studente', ['il', 'lo', 'l’'], 1, 'Before s + consonant, masculine singular uses lo.');
  mc(62, 'grammar', 'Articles', [9, 88], 'Choose the article: ___ amica', ['la', 'l’', 'un'], 1, 'La becomes l’ before a vowel.');
  mc(63, 'grammar', 'Articles', [9], 'Choose the plural: gli ___', ['zaino', 'zaini', 'zaine'], 1, 'Lo zaino → gli zaini.');
  mc(64, 'grammar', 'Indefinite articles', [88], 'Choose the article: ___ zio', ['un', 'uno', 'una'], 1, 'Before z, masculine uses uno.');
  mc(65, 'grammar', 'Essere and avere', [7, 127], 'Choose the correct sentence.', ['Ho trent’anni.', 'Sono trent’anni.', 'Ho trent’anno.'], 0, 'Age uses avere + anni.');
  mc(66, 'grammar', 'Formal Lei', [87, 0], 'You meet your new manager. Choose the right question.', ['Come sta?', 'Come stai?', 'Come state?'], 0, 'Formal Lei takes the third person: sta.');
  mc(67, 'grammar', 'C’è and ci sono', [126], 'Complete: In questa strada ___ tre bar.', ['c’è', 'ci sono', 'è'], 1, 'Plural noun: ci sono.');
  mc(68, 'grammar', 'Sapere and conoscere', [137], 'Complete: ___ bene questa città? (tu)', ['Sai', 'Conosci', 'Sei'], 1, 'Places take conoscere.');
  mc(69, 'grammar', 'Prepositions', [12, 19], 'Complete: Vado ___ Roma in treno.', ['in', 'a', 'da'], 1, 'Cities take a.');
  mc(70, 'grammar', 'Prepositions', [12, 19], 'Complete: Abito ___ Italia.', ['a', 'in', 'di'], 1, 'Countries take in.');
  mc(71, 'grammar', 'Possessives', [3], 'Complete: ___ sorella si chiama Anna.', ['La mia', 'Mia', 'Il mio'], 1, 'With singular family nouns, the article is dropped: mia sorella.');
  mc(72, 'grammar', 'Adjective agreement', [129, 128], 'Complete: Le ragazze sono ___.', ['spagnole', 'spagnoli', 'spagnola'], 0, 'Feminine plural: spagnole.');
  mc(73, 'grammar', 'Negation', [89], 'Choose “I never eat meat.”', ['Non mangio mai carne.', 'Mangio mai carne.', 'Non mai mangio carne.'], 0, 'Non + verb + mai.');
  mc(74, 'grammar', 'Questions', [10], 'Choose the question word: ___ abiti? – A Milano.', ['Dove', 'Quando', 'Chi'], 0, 'Dove asks where.');
  add(75, 'grammar', 'Regular present', [8], 'conjugate', 'Conjugate: parlare · noi', {answer: ['parliamo'], explain: '-are verbs: noi parliamo.'});
  add(76, 'grammar', 'Regular present', [8], 'conjugate', 'Conjugate: scrivere · loro', {answer: ['scrivono'], explain: '-ere verbs: loro scrivono.'});
  add(77, 'grammar', 'Regular present', [8, 138], 'conjugate', 'Conjugate: capire · io', {answer: ['capisco'], explain: '-isc- verb: io capisco.'});
  add(78, 'grammar', 'Irregular present', [11, 130], 'conjugate', 'Conjugate: fare · voi', {answer: ['fate'], explain: 'Fare: voi fate.'});
  add(79, 'grammar', 'Irregular present', [11, 19], 'conjugate', 'Conjugate: andare · loro', {answer: ['vanno'], explain: 'Andare: loro vanno.'});
  add(80, 'grammar', 'Modal verbs', [90, 132], 'fill', 'Complete with the right form of dovere: Domani noi ___ partire presto.', {answer: ['dobbiamo'], explain: 'Dovere: noi dobbiamo.'});
  add(81, 'grammar', 'Modal verbs', [90, 131], 'fill', 'Complete with the right form of potere: ___ parlare con il direttore? (io)', {answer: ['posso'], explain: 'Potere: io posso.'});
  add(82, 'grammar', 'Essere and avere', [7], 'fill', 'Complete with essere or avere: Noi ___ fame. (we are hungry)', {answer: ['abbiamo'], explain: 'Avere fame: noi abbiamo fame.'});
  add(83, 'grammar', 'Word order', [10, 126], 'order', 'Put the words in order to ask if there is a pharmacy near here.', {words: ['C’è', 'una', 'farmacia', 'qui', 'vicino?'], explain: 'C’è + una farmacia + qui vicino?'});
  add(84, 'grammar', 'Word order', [89, 130], 'order', 'Put the words in order: “We never watch TV in the evening.”', {words: ['La', 'sera', 'non', 'guardiamo', 'mai', 'la', 'TV.'], answer: ['La sera non guardiamo mai la TV.', 'Non guardiamo mai la TV la sera.'], explain: 'Non + verb + mai; la sera can go first or last.'});
  add(85, 'grammar', 'Error correction', [127, 7], 'correct', 'Correct the sentence: Mio figlio è dieci anni.', {answer: ['Mio figlio ha dieci anni.'], explain: 'Age takes avere: ha dieci anni.'});
  add(86, 'grammar', 'Error correction', [126], 'correct', 'Correct the sentence: Nel parco c’è molti alberi.', {answer: ['Nel parco ci sono molti alberi.'], explain: 'Molti alberi is plural: ci sono.'});
  add(87, 'grammar', 'Error correction', [130], 'correct', 'Correct the sentence: Gioco la chitarra ogni giorno.', {answer: ['Suono la chitarra ogni giorno.'], explain: 'Instruments take suonare.'});
  add(88, 'grammar', 'Translation', [0, 128], 'translate', 'Translate into Italian: I am English and I speak a little Italian.', {answer: ['Sono inglese e parlo un po’ di italiano.', 'Sono inglese e parlo un po’ d’italiano.', 'Io sono inglese e parlo un po’ di italiano.', 'Sono inglese e parlo un po’ italiano.'], explain: 'Sono + nationality (small letter); parlo un po’ di italiano.'});
  add(89, 'grammar', 'Translation', [133, 2], 'translate', 'Translate into Italian: The train leaves at eight.', {answer: ['Il treno parte alle otto.', 'Il treno parte alle 8.'], explain: 'Partire: il treno parte; alle + hour.'});
  add(90, 'grammar', 'Translation', [134, 90], 'translate', 'Translate into Italian (polite request): I would like the bill, please.', {answer: ['Vorrei il conto, per favore.', 'Vorrei il conto per favore.', 'Il conto, per favore.'], explain: 'Vorrei il conto, per favore.'});

  /* ---------- Writing (5) – manual review ---------- */
  const writing = (n, topic, lessons, q, model) => add(n, 'writing', topic, lessons, 'write', q, {model, rubric: ['Task completed: all requested points included', 'Vocabulary suitable for the topic', 'Verb forms and agreement mostly correct', 'Register suitable for the reader (tu or Lei)'], explain: 'Compare with the model and the rubric.'});
  writing(91, 'Introduce yourself', [0, 95, 128], 'Write 4–5 sentences to a new Italian pen-friend: name, age, nationality, city, job or studies, and one hobby.', 'Ciao! Mi chiamo Tom, ho ventotto anni e sono inglese. Abito a Leeds e lavoro in una banca. Nel tempo libero gioco a calcio e suono la chitarra. E tu?');
  writing(92, 'Describe your home', [17, 126], 'Describe your home in 4–5 sentences: where it is, the rooms, and what there is near it.', 'Abito in un appartamento in centro. Ci sono due camere, una cucina piccola e un bagno. Il soggiorno è luminoso. Vicino a casa c’è un parco e ci sono molti negozi.');
  writing(93, 'Invitation reply', [136], 'A friend invites you to dinner on Friday. Reply: you can’t on Friday because of work; suggest another day and time.', 'Ciao Marta, grazie dell’invito! Mi dispiace, venerdì non posso perché lavoro fino a tardi. Sabato sera va bene? Ci vediamo alle otto da te?');
  writing(94, 'Hotel email', [132], 'Write a short formal email to a hotel to ask if there is a single room for two nights next weekend and if there is parking.', 'Buongiorno, avete una camera singola libera per due notti, dal 14 al 16 giugno? C’è un parcheggio per gli ospiti? Grazie, cordiali saluti, Paul Smith.');
  writing(95, 'Daily routine', [14, 8], 'Describe a normal weekday in 5 sentences, with at least three times of day.', 'Mi sveglio alle sette e faccio colazione. Alle otto prendo l’autobus. Lavoro dalle nove alle cinque. La sera cucino e guardo la TV. Vado a letto alle undici.');

  /* ---------- Speaking (5) – manual review ---------- */
  const speaking = (n, topic, lessons, q, model) => add(n, 'speaking', topic, lessons, 'speak', q, {model, seconds: 45, rubric: ['Task completed: all requested points included', 'Pronunciation understandable', 'Basic grammar mostly correct', 'Appropriate greeting and register'], explain: 'Compare with the model and the rubric.'});
  speaking(96, 'Greetings and introductions', [0, 87], 'You arrive at a language school reception. Greet the receptionist formally, say your name and that you have a lesson at ten.', 'Buongiorno! Mi chiamo Ana Costa. Ho una lezione alle dieci con la professoressa Bianchi.');
  speaking(97, 'Café order', [125], 'Order two drinks and a snack at a bar counter, ask the total, and say thank you.', 'Buongiorno, vorrei un caffè, un cappuccino e un cornetto, per favore. Quant’è? Grazie mille!');
  speaking(98, 'Directions', [94, 114], 'Ask a passer-by politely how to get to the station and whether it is far.', 'Scusi, per andare alla stazione? È lontano? Grazie!');
  speaking(99, 'Family', [3, 129], 'Talk for 45 seconds about your family: who they are, their ages, and one adjective for each person.', 'Nella mia famiglia siamo in quattro. Mio padre ha sessant’anni ed è simpatico. Mia madre è gentile. Ho una sorella di venticinque anni: è alta e molto sportiva.');
  speaking(100, 'Phone call', [131], 'Phone a doctor’s office: say who you are, ask to speak to the doctor, and leave your phone number.', 'Buongiorno, sono Marco Rossi. Posso parlare con il dottor Bianchi? Va bene, lascio il mio numero: tre quattro sette, dodici, trentaquattro, cinquantasei.');
}
