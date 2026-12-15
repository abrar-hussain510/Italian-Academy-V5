'use strict';

/* A2 lessons: new units (fixed ids) are pushed to addedLessons; expansions of existing units go in expandedLessons by id. */

addedLessons.push({
  id: 140, level: 'A2', title: 'Book a doctor’s appointment', emoji: '🩺',
  objectives: ['Phone a surgery and ask for an appointment.', 'Say how long you have had a symptom with da + time.', 'Understand the receptionist’s questions and instructions.'],
  explanation: [
    'Per prenotare una visita dici Vorrei prendere un appuntamento con il dottor… Per dire da quanto tempo hai un sintomo usi il presente con da: Ho la tosse da una settimana (e ce l’ho ancora). La segreteria può chiedere: È la prima volta? Ha la tessera sanitaria? Per i bambini si va dal pediatra.',
    'To book, say Vorrei prendere un appuntamento. To say how long something has been going on, Italian uses the present tense + da: Ho mal di schiena da tre giorni (I have had backache for three days). Be ready for questions about your tessera sanitaria (health card), whether it is urgent (è urgente?) and which times suit you (le va bene…?).'
  ],
  pronunciation: ['Tessera sanitaria: TES-se-ra sa-ni-TA-rya. In the da construction, link da to the number: da-TRE-gior-ni. Pediatra is stressed on a: pe-DYA-tra.', 'Ho la febbre da due giorni. Vorrei un appuntamento, per favore.'],
  words: [
    ['la visita', 'feminine', 'le visite', 'medical appointment, check-up', 'La visita dura venti minuti.', 'The appointment lasts twenty minutes.'],
    ['la tessera sanitaria', 'feminine', 'le tessere sanitarie', 'health card', 'Porti la tessera sanitaria, per favore.', 'Please bring your health card.'],
    ['il sintomo', 'masculine', 'i sintomi', 'symptom', 'Quali sintomi ha?', 'What symptoms do you have?'],
    ['la ricetta', 'feminine', 'le ricette', 'prescription; recipe', 'Il medico mi ha fatto la ricetta.', 'The doctor wrote me a prescription.'],
    ['il pediatra', 'masculine', 'i pediatri', 'paediatrician', 'Mio figlio ha la visita dal pediatra.', 'My son has an appointment with the paediatrician.'],
    ['urgente', 'adjective', 'urgenti', 'urgent', 'Non è urgente, ma vorrei una visita.', 'It isn’t urgent, but I’d like an appointment.']
  ],
  construction: 'Booking: Vorrei prendere / fissare un appuntamento (con + doctor). Duration: present tense + da + time (Ho la tosse da lunedì). Availability: Le va bene + day / time? Mi va bene. / Non posso, ho un impegno.',
  patterns: [['Ho mal di gola da tre giorni.', 'I’ve had a sore throat for three days.'], ['Le va bene domani alle 17?', 'Does tomorrow at 5 p.m. suit you?'], ['C’è qualcosa prima?', 'Is there anything earlier?']],
  verb: ['Prenotare · present and passato prossimo', 'prenoto, prenoti, prenota, prenotiamo, prenotate, prenotano · ho prenotato'],
  registers: [['Formal', 'Buongiorno, vorrei fissare una visita con la dottoressa Ruggeri.', 'Good morning, I’d like to book an appointment with Dr Ruggeri.'], ['Informal', 'Ho chiamato il medico: mi visita domani.', 'I called the doctor: he’s seeing me tomorrow.']],
  dialogue: [
    ['Segreteria', 'Studio medico Ruggeri, buongiorno.', 'Dr Ruggeri’s surgery, good morning.'],
    ['Paziente', 'Buongiorno, vorrei prendere un appuntamento. Ho la tosse da una settimana.', 'Good morning, I’d like to make an appointment. I’ve had a cough for a week.'],
    ['Segreteria', 'Ha anche la febbre? È urgente?', 'Do you have a temperature too? Is it urgent?'],
    ['Paziente', 'No, la febbre no. Non è urgente, ma non passa.', 'No temperature. It isn’t urgent, but it won’t go away.'],
    ['Segreteria', 'Le va bene giovedì alle dieci e mezza?', 'Does Thursday at half past ten suit you?'],
    ['Paziente', 'C’è qualcosa nel pomeriggio? La mattina lavoro.', 'Is there anything in the afternoon? I work in the mornings.'],
    ['Segreteria', 'Giovedì alle diciassette. Porti la tessera sanitaria.', 'Thursday at 5 p.m. Bring your health card.']
  ],
  reading: ['Avviso ai pazienti. Le visite si prenotano solo per telefono, dalle 8 alle 10, oppure con l’app dello studio. Per le ricette dei farmaci che prendete da molto tempo non serve la visita: scrivete una mail con il nome del farmaco. Il martedì pomeriggio lo studio è chiuso. Per le urgenze di notte chiamate la guardia medica.', 'How can patients book, and what should you do for a repeat prescription?', 'By phone from 8 to 10 or with the surgery’s app; for repeat prescriptions, send an email with the medicine’s name.'],
  listening: ['Buongiorno, sono Lina Costa. Mia figlia ha mal d’orecchio da ieri sera. Vorrei una visita dal pediatra oggi, se possibile.', 'Listen. Who is ill, since when, and when does the caller want the appointment?', 'Her daughter; since last night; today if possible.'],
  speaking: 'Phone a surgery (role-play): book an appointment, describe one symptom with da + time, and ask for a different time.',
  writing: ['Write a short message to the surgery asking to move your appointment.', 'Buongiorno, sono Karim Benali. Ho una visita giovedì alle 17, ma purtroppo non posso venire. È possibile spostarla a venerdì mattina? Grazie, cordiali saluti.', 'Check: a formal greeting, your name, the original appointment, a reason (purtroppo non posso), a clear request and a formal closing.'],
  corrections: [
    ['Ho la tosse per una settimana.', 'Ho la tosse da una settimana.', 'For something still going on, use the present + da, not per.'],
    ['Sono avuto la febbre ieri.', 'Ho avuto la febbre ieri.', 'Avere takes avere as its auxiliary: ho avuto.']
  ],
  questions: [
    ['How long has the patient had a cough?', ['Since yesterday', 'For a week', 'For a month'], 1, 'Ho la tosse da una settimana.'],
    ['Why does the patient want an afternoon appointment?', ['He works in the mornings', 'The doctor is busy', 'He has a temperature'], 0, 'La mattina lavoro.'],
    ['What time is the final appointment?', ['10:30', '17:00', '15:30'], 1, 'Giovedì alle diciassette.'],
    ['What must the patient bring?', ['A prescription', 'His health card', 'A blood test'], 1, 'Porti la tessera sanitaria.'],
    ['According to the notice, when is the surgery closed?', ['Monday morning', 'Tuesday afternoon', 'All weekend'], 1, 'Il martedì pomeriggio lo studio è chiuso.'],
    ['Listen. Who does the caller want an appointment with?', ['The paediatrician', 'The dentist', 'The pharmacist'], 0, 'Vorrei una visita dal pediatra.', 'listen'],
    ['“I’ve had a headache since this morning” is…', ['Ho mal di testa da stamattina.', 'Ho avuto mal di testa per stamattina.', 'Ho mal di testa fa stamattina.'], 0, 'Present + da for an ongoing situation.'],
    ['Which question checks if a time suits the patient?', ['Le va bene alle nove?', 'Le fa male alle nove?', 'Va lei alle nove?'], 0, 'Le va bene…? = does … suit you?'],
    ['What is a ricetta at the doctor’s?', ['A prescription', 'A bill', 'A waiting room'], 0, 'At the doctor’s, la ricetta is a prescription.'],
    ['Complete: Ieri ___ dal medico. (andare, io)', ['sono andato', 'ho andato', 'vado stato'], 0, 'Andare takes essere.']
  ]
});

addedLessons.push({
  id: 141, level: 'A2', title: 'Send a parcel at the post office', emoji: '📦',
  objectives: ['Ask how to send a parcel and compare options.', 'Understand prices, weights and delivery times.', 'Fill in sender and recipient details.'],
  explanation: [
    'In posta prendi il numero (il biglietto per la fila) e aspetti il tuo turno. Per spedire chiedi: Vorrei spedire questo pacco in Germania. L’impiegato chiede il peso e se vuoi la spedizione normale o veloce, e se serve la ricevuta di ritorno. Sul modulo scrivi il mittente (chi spedisce) e il destinatario (chi riceve).',
    'At an Italian post office you usually take a ticket for the queue and wait for your number. Say Vorrei spedire… (I’d like to send…). You will hear: Quanto pesa? (How much does it weigh?), Normale o prioritaria / veloce?, Ci vogliono tre giorni (It takes three days). The sender is il mittente, the recipient il destinatario. A raccomandata is registered mail.'
  ],
  pronunciation: ['Raccomandata has long cc: rak-ko-man-DA-ta. Destinatario is stressed on ta: de-sti-na-TA-ryo. Spedire: spe-DEE-re.', 'Vorrei spedire una raccomandata e un pacco in Spagna.'],
  words: [
    ['il pacco', 'masculine', 'i pacchi', 'parcel', 'Il pacco pesa due chili.', 'The parcel weighs two kilos.'],
    ['la busta', 'feminine', 'le buste', 'envelope', 'Mi serve una busta grande.', 'I need a big envelope.'],
    ['il francobollo', 'masculine', 'i francobolli', 'stamp', 'Quanti francobolli servono per gli Stati Uniti?', 'How many stamps are needed for the United States?'],
    ['il mittente', 'masculine', 'i mittenti', 'sender', 'Scriva il mittente sul retro.', 'Write the sender on the back.'],
    ['il destinatario', 'masculine', 'i destinatari', 'recipient', 'L’indirizzo del destinatario è sbagliato.', 'The recipient’s address is wrong.'],
    ['la raccomandata', 'feminine', 'le raccomandate', 'registered letter', 'Ho ricevuto una raccomandata dalla banca.', 'I received a registered letter from the bank.']
  ],
  construction: 'Vorrei spedire + item + in / a + place. Quanto costa spedire…? Quanto ci vuole / Quanti giorni ci vogliono? Ci vuole un giorno / Ci vogliono tre giorni. Serve + singular / Servono + plural (Servono due francobolli).',
  patterns: [['Quanto ci vuole per arrivare a Parigi?', 'How long does it take to get to Paris?'], ['Ci vogliono quattro giorni lavorativi.', 'It takes four working days.'], ['Mi serve la ricevuta, per favore.', 'I need the receipt, please.']],
  verb: ['Spedire · present (-isc-)', 'spedisco, spedisci, spedisce, spediamo, spedite, spediscono · ho spedito'],
  registers: [['Formal', 'Scusi, quale modulo devo compilare per la raccomandata?', 'Excuse me, which form do I fill in for registered mail?'], ['Informal', 'Ti ho spedito il pacco ieri: arriva lunedì.', 'I sent you the parcel yesterday: it arrives on Monday.']],
  dialogue: [
    ['Impiegato', 'Numero 48! Prego, mi dica.', 'Number 48! Go ahead, how can I help?'],
    ['Cliente', 'Vorrei spedire questo pacco in Portogallo.', 'I’d like to send this parcel to Portugal.'],
    ['Impiegato', 'Lo metta sulla bilancia. Tre chili e due. Normale o veloce?', 'Put it on the scales. Three point two kilos. Standard or express?'],
    ['Cliente', 'Quanto ci vuole con la spedizione normale?', 'How long does standard delivery take?'],
    ['Impiegato', 'Circa una settimana. Con quella veloce ci vogliono tre giorni, ma costa venti euro in più.', 'About a week. Express takes three days, but costs twenty euros more.'],
    ['Cliente', 'Va bene la normale. Non è urgente.', 'Standard is fine. It isn’t urgent.'],
    ['Impiegato', 'Compili il modulo con mittente e destinatario, per favore.', 'Please fill in the form with sender and recipient.']
  ],
  reading: ['Pacchi dall’estero: se il destinatario non è in casa, il corriere lascia un avviso nella cassetta delle lettere. Il pacco resta all’ufficio postale per dieci giorni lavorativi. Per ritirarlo servono l’avviso e un documento d’identità. Se il ritiro è fatto da un’altra persona, serve anche una delega firmata.', 'How long does the parcel stay at the post office, and what does someone else need to collect it?', 'Ten working days; a signed delegation (delega) as well as the notice and an ID.'],
  listening: ['Per gli Stati Uniti la lettera costa tre euro e mezzo. Le servono due francobolli. Arriva in circa dieci giorni.', 'Listen. How much does the letter cost and how long does it take?', '€3.50; about ten days.'],
  speaking: 'At the counter (role-play): say what you want to send and where, ask the price and delivery time for two options, and choose one with a reason.',
  writing: ['Write a message to a friend abroad saying you have sent a parcel: when, which service, and when it should arrive.', 'Ciao Sofia! Ieri ti ho spedito un pacco con la posta normale. L’impiegato ha detto che ci vuole circa una settimana, quindi dovrebbe arrivare martedì prossimo. Fammi sapere!', 'Check: passato prossimo for sending (ho spedito), ci vuole / ci vogliono for time, and a clear arrival estimate.'],
  corrections: [
    ['Ci vuole tre giorni.', 'Ci vogliono tre giorni.', 'With a plural amount of time, use ci vogliono.'],
    ['Vorrei spedire un pacco a Francia.', 'Vorrei spedire un pacco in Francia.', 'Countries take in.']
  ],
  questions: [
    ['Where is the parcel going?', ['Spain', 'Portugal', 'Germany'], 1, 'In Portogallo.'],
    ['How much does the parcel weigh?', ['2.3 kg', '3.2 kg', '3 kg'], 1, 'Tre chili e due.'],
    ['How long does express delivery take?', ['One day', 'Three days', 'A week'], 1, 'Con quella veloce ci vogliono tre giorni.'],
    ['Why does the customer choose standard delivery?', ['It isn’t urgent', 'Express is unavailable', 'It’s heavier'], 0, 'Non è urgente.'],
    ['How long does an undelivered parcel stay at the post office?', ['Five days', 'Ten working days', 'One month'], 1, 'Per dieci giorni lavorativi.'],
    ['Listen. How many stamps does the letter to the USA need?', ['One', 'Two', 'Three'], 1, 'Le servono due francobolli.', 'listen'],
    ['Who is il mittente?', ['The person who sends', 'The person who receives', 'The postman'], 0, 'Mittente = sender.'],
    ['Complete: ___ due ore per arrivare. (It takes)', ['Ci vuole', 'Ci vogliono', 'Ci vado'], 1, 'Plural amount: ci vogliono.'],
    ['Complete: Ieri ___ una raccomandata. (spedire, noi)', ['abbiamo spedito', 'siamo spediti', 'spediamo stato'], 0, 'Spedire takes avere.'],
    ['What do you take when you arrive at the post office?', ['A queue number', 'A stamp', 'A parcel'], 0, 'Prendi il numero for the queue.']
  ]
});

addedLessons.push({
  id: 142, level: 'A2', title: 'Open a bank account', emoji: '🏦',
  objectives: ['Ask what you need to open an account.', 'Understand basic banking words: conto, carta, bonifico, IBAN.', 'Ask about costs and online banking.'],
  explanation: [
    'Per aprire un conto corrente in banca chiedi: Che documenti servono? Di solito servono un documento d’identità, il codice fiscale e un indirizzo. Puoi chiedere se c’è un canone (un costo mensile), se la carta di debito è inclusa e se puoi usare l’app. Per pagare l’affitto si fa spesso un bonifico con l’IBAN.',
    'To open an account (un conto corrente) ask Che documenti servono? You usually need an ID, your codice fiscale (tax code) and an address. Ask about il canone mensile (monthly fee), la carta di debito / il bancomat, and l’home banking or the app. Rent and salaries are paid by bonifico (bank transfer) using an IBAN.'
  ],
  pronunciation: ['Bonifico is stressed on ni: bo-NEE-fi-ko. IBAN is said as a word: EE-ban. Canone: KA-no-ne.', 'Vorrei aprire un conto corrente. Quanto costa il canone?'],
  words: [
    ['il conto corrente', 'masculine', 'i conti correnti', 'current account', 'Ho un conto corrente in questa banca.', 'I have a current account at this bank.'],
    ['il bonifico', 'masculine', 'i bonifici', 'bank transfer', 'Pago l’affitto con un bonifico.', 'I pay the rent by bank transfer.'],
    ['il codice fiscale', 'masculine', 'i codici fiscali', 'tax code', 'Mi serve il suo codice fiscale.', 'I need your tax code.'],
    ['il canone', 'masculine', 'i canoni', 'fee (monthly, yearly)', 'Il canone è di tre euro al mese.', 'The fee is three euros a month.'],
    ['il prelievo', 'masculine', 'i prelievi', 'withdrawal', 'I prelievi al bancomat sono gratuiti.', 'Cash machine withdrawals are free.'],
    ['lo sportello', 'masculine', 'gli sportelli', 'counter; branch window', 'Si rivolga allo sportello numero tre.', 'Please go to counter number three.']
  ],
  construction: 'Che documenti servono per + infinitive? Servono + plural / Serve + singular. C’è un canone? È incluso / inclusa? Posso + infinitive + online? Asking for clarification: Cosa significa…? Può spiegarmi…?',
  patterns: [['Che cosa serve per aprire un conto?', 'What do I need to open an account?'], ['La carta è inclusa nel canone?', 'Is the card included in the fee?'], ['Posso fare i bonifici dall’app?', 'Can I make transfers from the app?']],
  verb: ['Aprire · present and passato prossimo', 'apro, apri, apre, apriamo, aprite, aprono · ho aperto (irregular participle)'],
  registers: [['Formal', 'Mi può spiegare quanto costano i bonifici?', 'Could you explain how much transfers cost?'], ['Informal', 'Mi mandi il tuo IBAN? Ti faccio il bonifico.', 'Will you send me your IBAN? I’ll transfer the money.']],
  dialogue: [
    ['Impiegata', 'Buongiorno, si accomodi. Come posso aiutarla?', 'Good morning, take a seat. How can I help you?'],
    ['Cliente', 'Vorrei aprire un conto corrente. Mi sono trasferito qui per lavoro.', 'I’d like to open a current account. I’ve moved here for work.'],
    ['Impiegata', 'Certo. Mi servono un documento d’identità e il codice fiscale.', 'Of course. I need an ID document and your tax code.'],
    ['Cliente', 'Ecco. Quanto costa il conto? C’è un canone?', 'Here they are. How much does the account cost? Is there a fee?'],
    ['Impiegata', 'Il canone è di quattro euro al mese, con la carta di debito inclusa.', 'The fee is four euros a month, with the debit card included.'],
    ['Cliente', 'E i bonifici online sono gratuiti?', 'And are online transfers free?'],
    ['Impiegata', 'Sì, dall’app sono gratuiti. Allo sportello costano due euro.', 'Yes, from the app they’re free. At the counter they cost two euros.']
  ],
  reading: ['Conto Giovani: per chi ha meno di 30 anni. Nessun canone per i primi due anni, poi due euro al mese. Carta di debito gratuita. Prelievi gratis in tutti gli sportelli della banca in Italia; all’estero ogni prelievo costa un euro e cinquanta. Bonifici online illimitati e gratuiti. Per aprirlo bastano un documento, il codice fiscale e lo smartphone.', 'How much does the account cost after two years, and how much is a withdrawal abroad?', 'Two euros a month; €1.50 per withdrawal abroad.'],
  listening: ['Per pagare l’affitto faccia un bonifico a questo IBAN entro il cinque di ogni mese. Nella causale scriva il suo nome e il mese.', 'Listen. When must the rent be paid, and what goes in the payment description?', 'By the 5th of each month; your name and the month.'],
  speaking: 'At the bank (role-play): say you want to open an account, ask which documents are needed, and ask two questions about costs.',
  writing: ['Write a short email to your landlord asking for the IBAN to pay the deposit.', 'Gentile signor Valli, per pagare la caparra ho bisogno del suo IBAN. Me lo può mandare? Farò il bonifico appena lo ricevo. Cordiali saluti, Joon Park.', 'Check: formal Gentile + name, the purpose (per pagare…), a clear request, and a formal closing.'],
  corrections: [
    ['Ho aprito un conto.', 'Ho aperto un conto.', 'Aprire has the irregular participle aperto.'],
    ['Che documenti serve?', 'Che documenti servono?', 'Documenti is plural, so the verb is servono.']
  ],
  questions: [
    ['Why has the customer moved?', ['For work', 'For study', 'For family'], 0, 'Mi sono trasferito qui per lavoro.'],
    ['What does the bank need?', ['ID and tax code', 'Payslip and passport', 'Only a phone number'], 0, 'Un documento d’identità e il codice fiscale.'],
    ['How much is the monthly fee?', ['€2', '€4', 'Free'], 1, 'Quattro euro al mese.'],
    ['How much does a transfer at the counter cost?', ['Free', '€1.50', '€2'], 2, 'Allo sportello costano due euro.'],
    ['Who is the Conto Giovani for?', ['Under-30s', 'Students only', 'Retired people'], 0, 'Per chi ha meno di 30 anni.'],
    ['Listen. What should you write in the payment description?', ['Your name and the month', 'The IBAN', 'The address'], 0, 'Nella causale scriva il suo nome e il mese.', 'listen'],
    ['What is un bonifico?', ['A bank transfer', 'A cash withdrawal', 'A credit card'], 0, 'Bonifico = bank transfer.'],
    ['Past participle of aprire?', ['aprito', 'aperto', 'apruto'], 1, 'Irregular: aperto.'],
    ['Complete: Che cosa ___ per aprire un conto? (is needed)', ['serve', 'servono', 'servi'], 0, 'Che cosa (singular) + serve.'],
    ['Ask if the card is included.', ['La carta è inclusa?', 'La carta è chiusa?', 'La carta include?'], 0, 'È inclusa = is included.']
  ]
});

addedLessons.push({
  id: 143, level: 'A2', title: 'Report a repair to the landlord', emoji: '🔧',
  objectives: ['Describe something broken in your home.', 'Say since when there is a problem and what you have already done.', 'Agree a time for the repair.'],
  explanation: [
    'Per segnalare un guasto dici cosa non funziona: Il riscaldamento non funziona, Il rubinetto perde, La lavatrice si è rotta. Con il passato prossimo racconti cosa è successo e cosa hai già fatto: Ho già chiamato l’idraulico, ma non ha risposto. Con già e non… ancora indichi se un’azione è avvenuta: Non è ancora venuto nessuno.',
    'Describe the problem with non funziona (doesn’t work), perde (leaks), si è rotto / rotta (has broken), è bloccato (is stuck). Use the passato prossimo for what has happened and già / non… ancora for what has or hasn’t been done. Rompersi takes essere, so the participle agrees: la caldaia si è rotta, i termosifoni si sono rotti.'
  ],
  pronunciation: ['Riscaldamento: ri-skal-da-MEN-to. Rubinetto has a long tt: ru-bi-NET-to. Idraulico is stressed on rau: i-DRAU-li-ko.', 'Il rubinetto perde e la caldaia si è rotta.'],
  words: [
    ['il guasto', 'masculine', 'i guasti', 'fault, breakdown', 'C’è un guasto all’impianto elettrico.', 'There’s a fault in the electrical system.'],
    ['il riscaldamento', 'masculine', 'i riscaldamenti', 'heating', 'Il riscaldamento non funziona da ieri.', 'The heating hasn’t worked since yesterday.'],
    ['la caldaia', 'feminine', 'le caldaie', 'boiler', 'La caldaia fa un rumore strano.', 'The boiler is making a strange noise.'],
    ['il rubinetto', 'masculine', 'i rubinetti', 'tap', 'Il rubinetto della cucina perde.', 'The kitchen tap is leaking.'],
    ['l’idraulico', 'masculine', 'gli idraulici', 'plumber', 'L’idraulico viene domani mattina.', 'The plumber is coming tomorrow morning.'],
    ['il padrone di casa', 'masculine', 'i padroni di casa', 'landlord', 'Ho scritto al padrone di casa.', 'I wrote to the landlord.']
  ],
  construction: 'Problem: [thing] + non funziona / perde / è rotto. Since when: da + time (da ieri, da lunedì). Done or not: Ho già + participle / Non ho ancora + participle. Request: Può mandare qualcuno? Quando può venire?',
  patterns: [['La lavatrice si è rotta stamattina.', 'The washing machine broke this morning.'], ['Ho già chiuso l’acqua.', 'I’ve already turned off the water.'], ['Non è ancora venuto nessuno.', 'Nobody has come yet.']],
  verb: ['Rompersi · passato prossimo', 'mi sono rotto/a, ti sei rotto/a, si è rotto/a, ci siamo rotti/e, vi siete rotti/e, si sono rotti/e'],
  registers: [['Formal', 'Signor Neri, le scrivo perché la caldaia si è rotta.', 'Mr Neri, I’m writing because the boiler has broken.'], ['Informal', 'Ciao, il frigo non funziona più. Che facciamo?', 'Hi, the fridge has stopped working. What shall we do?']],
  dialogue: [
    ['Inquilina', 'Buongiorno signor Neri, sono Mei dell’appartamento al secondo piano.', 'Good morning Mr Neri, it’s Mei from the second-floor flat.'],
    ['Padrone', 'Buongiorno, Mei. Ci sono problemi?', 'Good morning, Mei. Is there a problem?'],
    ['Inquilina', 'Sì, il riscaldamento non funziona da ieri sera e in casa fa molto freddo.', 'Yes, the heating hasn’t worked since last night and it’s very cold in the flat.'],
    ['Padrone', 'Ha già controllato la caldaia?', 'Have you already checked the boiler?'],
    ['Inquilina', 'Sì, l’ho spenta e riaccesa, ma non è cambiato niente.', 'Yes, I switched it off and on again, but nothing changed.'],
    ['Padrone', 'Allora chiamo subito il tecnico. Le va bene domani alle nove?', 'Then I’ll call the technician right away. Is tomorrow at nine all right?'],
    ['Inquilina', 'Perfetto, sarò a casa. Grazie mille.', 'Perfect, I’ll be at home. Thanks a lot.']
  ],
  reading: ['Avviso condominiale. Martedì dalle 9 alle 13 l’acqua sarà chiusa in tutto il palazzo per un guasto alla tubatura principale. Gli idraulici hanno già trovato il problema, ma non hanno ancora finito il lavoro. Vi consigliamo di prendere un po’ d’acqua lunedì sera. Ci scusiamo per il disagio. L’amministratore.', 'When will the water be off, and what does the notice advise?', 'Tuesday 9 a.m.–1 p.m.; to store some water on Monday evening.'],
  listening: ['Il rubinetto del bagno perde da tre giorni. Ho già chiamato l’idraulico due volte, ma non è ancora venuto.', 'Listen. What is the problem, and has the plumber come?', 'The bathroom tap has been leaking for three days; no, the plumber hasn’t come yet.'],
  speaking: 'Call your landlord (role-play): describe a broken appliance, say since when, what you have already tried, and agree a time for the repair.',
  writing: ['Write a formal email to your landlord reporting a problem in the flat.', 'Gentile signora Fabbri, le scrivo perché da lunedì la lavatrice non funziona: si ferma dopo pochi minuti. Ho già controllato la spina e il filtro, ma il problema resta. Può mandare un tecnico questa settimana? Sono a casa ogni giorno dopo le 18. Cordiali saluti, Ahmed Saleh.', 'Check: the problem and since when (da + time), what you already did (ho già…), a clear request, your availability and a formal closing.'],
  corrections: [
    ['La caldaia si è rotto.', 'La caldaia si è rotta.', 'Rompersi takes essere, so the participle agrees with the feminine caldaia.'],
    ['Ho ancora non chiamato.', 'Non ho ancora chiamato.', 'The pattern is non + auxiliary + ancora + participle.']
  ],
  questions: [
    ['Which floor does Mei live on?', ['First', 'Second', 'Third'], 1, 'L’appartamento al secondo piano.'],
    ['Since when has the heating not worked?', ['Since last night', 'For a week', 'Since this morning'], 0, 'Da ieri sera.'],
    ['What has Mei already tried?', ['Switching the boiler off and on', 'Calling a plumber', 'Buying a heater'], 0, 'L’ho spenta e riaccesa.'],
    ['When will the technician come?', ['Today at five', 'Tomorrow at nine', 'Next Monday'], 1, 'Domani alle nove.'],
    ['In the notice, have the plumbers finished the work?', ['Yes', 'No, not yet', 'They haven’t started'], 1, 'Non hanno ancora finito il lavoro.'],
    ['Listen. How long has the bathroom tap been leaking?', ['Since yesterday', 'For three days', 'For a week'], 1, 'Perde da tre giorni.', 'listen'],
    ['What does il rubinetto perde mean?', ['The tap is leaking', 'The tap is lost', 'The tap is cold'], 0, 'Perdere = to leak here.'],
    ['Complete: I termosifoni si sono ___.', ['rotto', 'rotti', 'rotte'], 1, 'Masculine plural with essere: rotti.'],
    ['“I haven’t called the plumber yet” is…', ['Non ho ancora chiamato l’idraulico.', 'Ho già chiamato l’idraulico.', 'Non chiamo mai l’idraulico.'], 0, 'Non… ancora = not yet.'],
    ['Who is il padrone di casa?', ['The landlord', 'The tenant', 'The caretaker'], 0, 'Padrone di casa = landlord.']
  ]
});

addedLessons.push({
  id: 144, level: 'A2', title: 'Talk about childhood memories', emoji: '🧸',
  objectives: ['Describe habits and situations in the past with the imperfetto.', 'Use quando ero piccolo/a and da bambino/a.', 'Compare past and present with adesso and invece.'],
  explanation: [
    'Per i ricordi d’infanzia si usa l’imperfetto, che descrive abitudini e situazioni del passato: Da bambino abitavo in campagna, Ogni estate andavamo dai nonni. Le desinenze sono -avo, -evo, -ivo (giocavo, leggevo, dormivo). Essere è irregolare: ero, eri, era, eravamo, eravate, erano. Per confrontare con oggi: Adesso invece abito in città.',
    'Use the imperfetto for how things used to be and what you used to do: Da piccola avevo un cane (When I was little I had a dog). Endings: -avo / -evo / -ivo, -avi / -evi / -ivi, -ava / -eva / -iva, -avamo… Essere is irregular (ero, eri, era…), and fare becomes facevo. Typical time words: da bambino, quando ero piccolo, sempre, ogni estate, di solito.'
  ],
  pronunciation: ['In imperfetto forms the stress falls on the syllable before -vo: gio-CA-vo, leg-GE-vo, dor-MI-vo. In the loro form it moves back: gio-CA-va-no.', 'Da bambina giocavo sempre in giardino con mio fratello.'],
  words: [
    ['l’infanzia', 'feminine', 'le infanzie', 'childhood', 'Ho avuto un’infanzia felice.', 'I had a happy childhood.'],
    ['il ricordo', 'masculine', 'i ricordi', 'memory', 'È un bel ricordo.', 'It’s a lovely memory.'],
    ['il giocattolo', 'masculine', 'i giocattoli', 'toy', 'Il mio giocattolo preferito era un treno.', 'My favourite toy was a train.'],
    ['il cortile', 'masculine', 'i cortili', 'courtyard', 'Giocavamo a pallone in cortile.', 'We played football in the courtyard.'],
    ['il compagno di classe', 'masculine', 'i compagni di classe', 'classmate', 'Vedo ancora un compagno di classe delle elementari.', 'I still see a primary-school classmate.'],
    ['timido', 'adjective', 'timidi', 'shy', 'Da piccolo ero molto timido.', 'As a child I was very shy.']
  ],
  construction: 'Da bambino/a / Quando ero piccolo/a + imperfetto. Habit words: sempre, spesso, ogni + time, di solito. Description: ero / avevo / c’era. Contrast with today: Adesso invece + present.',
  patterns: [['Quando ero piccola, abitavo vicino al mare.', 'When I was little, I lived near the sea.'], ['Ogni domenica mangiavamo dai nonni.', 'Every Sunday we ate at our grandparents’.'], ['Prima ero timido, adesso invece parlo con tutti.', 'I used to be shy, but now I talk to everyone.']],
  verb: ['Giocare and essere · imperfetto', 'giocavo, giocavi, giocava, giocavamo, giocavate, giocavano · ero, eri, era, eravamo, eravate, erano'],
  registers: [['Formal', 'Dove abitava da bambino, professore?', 'Where did you live as a child, professor?'], ['Informal', 'Che cosa facevi da piccolo?', 'What did you use to do when you were little?']],
  dialogue: [
    ['Nipote', 'Nonno, com’era la tua vita da bambino?', 'Grandad, what was your life like as a child?'],
    ['Nonno', 'Abitavamo in un paesino di montagna. Non c’era la televisione.', 'We lived in a little mountain village. There was no television.'],
    ['Nipote', 'E cosa facevi tutto il giorno?', 'And what did you do all day?'],
    ['Nonno', 'La mattina andavo a scuola a piedi, il pomeriggio aiutavo mio padre con le mucche.', 'In the morning I walked to school, in the afternoon I helped my father with the cows.'],
    ['Nipote', 'E quando giocavi?', 'And when did you play?'],
    ['Nonno', 'La sera, in piazza, con gli altri bambini. Eravamo poveri, ma eravamo felici.', 'In the evening, in the square, with the other children. We were poor, but we were happy.'],
    ['Nipote', 'Adesso invece i bambini giocano con il telefono!', 'Whereas now children play with their phones!']
  ],
  reading: ['Quando ero piccola passavo ogni estate dalla zia Rina, in Puglia. La sua casa era bianca e aveva un grande giardino con gli ulivi. La mattina andavamo al mare in bicicletta e il pomeriggio dormivamo perché faceva troppo caldo. La sera mangiavamo fuori e la zia raccontava storie divertenti. Adesso la casa non c’è più, ma il ricordo è sempre vivo.', 'What did they do in the afternoons, and why?', 'They slept, because it was too hot.'],
  listening: ['Da bambino ero molto sportivo: giocavo a calcio tre volte alla settimana e nuotavo d’estate. Adesso invece lavoro in ufficio e non faccio più sport.', 'Listen. What sports did he play as a child, and what has changed?', 'Football three times a week and swimming in summer; now he works in an office and doesn’t do sport any more.'],
  speaking: 'Describe your childhood: where you lived, what your home was like, one habit and one game, then compare with today.',
  writing: ['Write a short paragraph (60–80 words) about a childhood memory, using the imperfetto for description and habits.', 'Da bambino abitavo a Rabat con i miei genitori e mia sorella. La nostra casa era piccola, ma aveva una terrazza. Ogni venerdì andavamo dalla nonna e mangiavamo il cuscus. Io ero molto curioso e facevo sempre domande. Adesso abito in Italia, ma penso spesso a quei pranzi.', 'Check: imperfetto for habits and descriptions (abitavo, era, andavamo), time words (ogni venerdì, sempre), and a contrast with now.'],
  corrections: [
    ['Da bambino ho giocato sempre in cortile.', 'Da bambino giocavo sempre in cortile.', 'Repeated past habits use the imperfetto.'],
    ['Quando ero piccolo, ero un cane.', 'Quando ero piccolo, avevo un cane.', 'Possession uses avere: avevo.']
  ],
  questions: [
    ['Where did the grandfather live as a child?', ['In a mountain village', 'By the sea', 'In a big city'], 0, 'In un paesino di montagna.'],
    ['How did he go to school?', ['By bus', 'On foot', 'By bike'], 1, 'Andavo a scuola a piedi.'],
    ['When did he play with other children?', ['In the morning', 'In the evening in the square', 'At school'], 1, 'La sera, in piazza.'],
    ['Where did the writer spend her summers?', ['In Puglia with her aunt', 'In the mountains', 'At home'], 0, 'Dalla zia Rina, in Puglia.'],
    ['How did they go to the sea?', ['By car', 'By bicycle', 'On foot'], 1, 'Andavamo al mare in bicicletta.'],
    ['Listen. How often did he play football?', ['Once a week', 'Three times a week', 'Every day'], 1, 'Tre volte alla settimana.', 'listen'],
    ['Complete: Da piccola io ___ molto timida. (essere)', ['ero', 'sono stata', 'era'], 0, 'Imperfetto io: ero.'],
    ['Complete: Ogni estate noi ___ al mare. (andare)', ['andavamo', 'siamo andati', 'andiamo'], 0, 'Habit in the past: andavamo.'],
    ['Imperfetto of fare, io:', ['facevo', 'farevo', 'favo'], 0, 'Irregular stem fac-: facevo.'],
    ['Which word introduces a contrast with today?', ['invece', 'sempre', 'ogni'], 0, 'Adesso invece = whereas now.']
  ]
});

addedLessons.push({
  id: 145, level: 'A2', title: 'Tell what happened on a trip', emoji: '🧳',
  objectives: ['Narrate events with the passato prossimo.', 'Set the scene with the imperfetto.', 'Order a story with prima, poi, all’improvviso, alla fine.'],
  explanation: [
    'In un racconto si usano due tempi: il passato prossimo per i fatti, cioè cosa è successo (siamo partiti, abbiamo perso il treno), e l’imperfetto per lo sfondo, cioè com’era la situazione (pioveva, eravamo stanchi). Mentre + imperfetto indica un’azione in corso interrotta da un fatto: Mentre aspettavamo, è arrivato un messaggio.',
    'Stories mix two past tenses. The passato prossimo moves the story forward with completed events. The imperfetto describes the background: weather, feelings, time, what was going on. Mentre (while) + imperfetto sets up an action that another event interrupts. Sequence words help: prima, poi, dopo, all’improvviso (suddenly), per fortuna, alla fine.'
  ],
  pronunciation: ['All’improvviso has long ll and vv: al-lim-prov-VEE-zo. Purtroppo: pur-TROP-po. Keep participles stressed on the ending: par-TI-ti, ar-ri-VA-ti.', 'Mentre aspettavamo il treno, all’improvviso ha cominciato a piovere.'],
  words: [
    ['il volo', 'masculine', 'i voli', 'flight', 'Il volo è partito con due ore di ritardo.', 'The flight left two hours late.'],
    ['il ritardo', 'masculine', 'i ritardi', 'delay', 'Il treno era in ritardo.', 'The train was late.'],
    ['la coincidenza', 'feminine', 'le coincidenze', 'connection (transport)', 'Abbiamo perso la coincidenza a Bologna.', 'We missed the connection in Bologna.'],
    ['all’improvviso', 'expression', '—', 'suddenly', 'All’improvviso è andata via la luce.', 'Suddenly the power went off.'],
    ['per fortuna', 'expression', '—', 'luckily', 'Per fortuna c’era un altro autobus.', 'Luckily there was another bus.'],
    ['il bagaglio', 'masculine', 'i bagagli', 'luggage', 'Il mio bagaglio non è arrivato.', 'My luggage didn’t arrive.']
  ],
  construction: 'Background (imperfetto): Era sabato, pioveva, eravamo stanchi. Events (passato prossimo): Siamo partiti, abbiamo perso, è arrivato. Interruption: Mentre + imperfetto, passato prossimo. Order: Prima… poi… all’improvviso… per fortuna… alla fine…',
  patterns: [['Mentre dormivo, è suonato il telefono.', 'While I was sleeping, the phone rang.'], ['Faceva freddo, quindi siamo rimasti in albergo.', 'It was cold, so we stayed in the hotel.'], ['Alla fine siamo arrivati a mezzanotte.', 'In the end we arrived at midnight.']],
  verb: ['Perdere · passato prossimo and imperfetto', 'ho perso, hai perso, ha perso… · perdevo, perdevi, perdeva…'],
  registers: [['Formal', 'Il viaggio è andato bene? Ha avuto problemi?', 'Did the journey go well? Did you have any problems?'], ['Informal', 'Allora, com’è andato il viaggio? Racconta!', 'So, how did the trip go? Tell me!']],
  dialogue: [
    ['Bruno', 'Allora, com’è andato il viaggio a Napoli?', 'So, how did the trip to Naples go?'],
    ['Alice', 'Un’avventura! Il treno era in ritardo e abbiamo perso la coincidenza a Roma.', 'An adventure! The train was late and we missed the connection in Rome.'],
    ['Bruno', 'Oh no! E cosa avete fatto?', 'Oh no! And what did you do?'],
    ['Alice', 'Mentre cercavamo un altro treno, ho visto un autobus per Napoli. Siamo saliti subito.', 'While we were looking for another train, I saw a bus to Naples. We got on straight away.'],
    ['Bruno', 'Per fortuna! A che ora siete arrivati?', 'Lucky! What time did you arrive?'],
    ['Alice', 'Alle undici di sera. Eravamo stanchissimi, ma la pizza era buonissima!', 'At eleven at night. We were exhausted, but the pizza was delicious!'],
    ['Bruno', 'Alla fine è stato un bel viaggio, allora.', 'So in the end it was a good trip.']
  ],
  reading: ['L’anno scorso sono andato a Lisbona con due amici. Era agosto e faceva molto caldo. Il primo giorno abbiamo visitato il centro e abbiamo mangiato pesce alla griglia. Il secondo giorno, mentre prendevamo il tram, un signore mi ha rubato il portafoglio. Per fortuna i documenti erano in albergo. Siamo andati alla polizia e poi abbiamo continuato la vacanza.', 'What happened on the second day, and why was it not a disaster?', 'A man stole his wallet on the tram; luckily his documents were at the hotel.'],
  listening: ['Mentre eravamo all’aeroporto, hanno annunciato che il volo era cancellato. Abbiamo dormito in un albergo vicino e siamo partiti il giorno dopo.', 'Listen. What was announced, and what did they do?', 'The flight was cancelled; they slept in a nearby hotel and left the next day.'],
  speaking: 'Tell the story of a trip where something went wrong: set the scene with the imperfetto, then give at least four events in order.',
  writing: ['Write a story (80–100 words) about a journey, mixing imperfetto for background and passato prossimo for events.', 'Era venerdì sera e pioveva molto. Ero alla stazione di Milano e aspettavo il treno per Torino. All’improvviso hanno annunciato uno sciopero. Ho chiamato mia sorella, ma non rispondeva. Per fortuna ho incontrato una collega che andava a Torino in macchina. Siamo partite insieme e abbiamo parlato tutto il viaggio. Alla fine sono arrivata a casa prima del previsto!', 'Check: imperfetto for weather, time and what was going on; passato prossimo for events; essere with motion verbs; sequence words.'],
  corrections: [
    ['Mentre ho aspettato, è arrivato Marco.', 'Mentre aspettavo, è arrivato Marco.', 'The interrupted background action takes the imperfetto.'],
    ['Ieri pioveva e siamo stati stanchi.', 'Ieri pioveva ed eravamo stanchi.', 'Describing a feeling as background uses the imperfetto.']
  ],
  questions: [
    ['Where did Alice miss her connection?', ['Naples', 'Rome', 'Florence'], 1, 'Abbiamo perso la coincidenza a Roma.'],
    ['How did they get to Naples in the end?', ['By train', 'By bus', 'By car'], 1, 'Ho visto un autobus per Napoli.'],
    ['What time did they arrive?', ['9 p.m.', '11 p.m.', 'Midnight'], 1, 'Alle undici di sera.'],
    ['What was the weather like in Lisbon?', ['Very hot', 'Rainy', 'Cold'], 0, 'Faceva molto caldo.'],
    ['Where were the documents?', ['In the wallet', 'At the hotel', 'With a friend'], 1, 'I documenti erano in albergo.'],
    ['Listen. What happened to the flight?', ['It was cancelled', 'It was delayed by an hour', 'It left early'], 0, 'Il volo era cancellato.', 'listen'],
    ['Choose the background description:', ['Pioveva.', 'È piovuto un’ora.', 'Ha cominciato a piovere.'], 0, 'Weather as background: imperfetto.'],
    ['Complete: Mentre ___, è suonato il campanello. (cucinare, io)', ['cucinavo', 'ho cucinato', 'cucino'], 0, 'Mentre + imperfetto.'],
    ['What does all’improvviso mean?', ['Suddenly', 'Finally', 'Luckily'], 0, 'All’improvviso = suddenly.'],
    ['Complete: Ieri noi ___ il treno delle otto. (perdere)', ['abbiamo perso', 'perdevamo', 'siamo persi'], 0, 'A completed event: passato prossimo with avere.']
  ]
});

addedLessons.push({
  id: 146, level: 'A2', title: 'Plan a weekend trip', emoji: '🗺️',
  objectives: ['Talk about future plans with the futuro semplice.', 'Make suggestions with perché non…? and potremmo.', 'Say what you will do depending on conditions with se + present.'],
  explanation: [
    'Per i progetti si usa il futuro semplice: partiremo venerdì, dormiremo in un agriturismo, visiteremo il lago. Per le proposte: Perché non andiamo…? / Potremmo… / Che ne dici di…? Con se si fa un’ipotesi reale: Se fa bello, andremo in barca. Nella lingua parlata si usa spesso anche il presente per il futuro: Sabato andiamo a Verona.',
    'The futuro semplice has endings -ò, -ai, -à, -emo, -ete, -anno: partirò, visiteremo. -are verbs change a to e (visitare → visiterò). Common irregular futures: sarò, avrò, andrò, verrò, farò, potrò, vorrò, dovrò. Suggestions: Perché non…? (Why don’t we…?), Potremmo + infinitive (We could…), Che ne dici di + infinitive? Conditions: Se + present, future.'
  ],
  pronunciation: ['The future stresses the ending: par-ti-RÒ, an-dre-MO, fa-RAN-no. Keep the final ò and à short and clear.', 'Se fa bello, sabato andremo al lago e faremo un giro in barca.'],
  words: [
    ['l’agriturismo', 'masculine', 'gli agriturismi', 'farm stay', 'Dormiremo in un agriturismo in Toscana.', 'We’ll sleep at a farm stay in Tuscany.'],
    ['la gita', 'feminine', 'le gite', 'day trip, outing', 'Facciamo una gita al lago?', 'Shall we take a trip to the lake?'],
    ['il sentiero', 'masculine', 'i sentieri', 'path, trail', 'Il sentiero arriva fino al rifugio.', 'The trail goes up to the mountain hut.'],
    ['prenotare', 'verb', '—', 'to book', 'Prenoterò la camera stasera.', 'I’ll book the room tonight.'],
    ['le previsioni', 'feminine plural', 'le previsioni', 'forecast', 'Le previsioni dicono sole.', 'The forecast says sun.'],
    ['il programma', 'masculine', 'i programmi', 'plan, schedule', 'Qual è il programma per domenica?', 'What’s the plan for Sunday?']
  ],
  construction: 'Future: verb stem + -ò / -ai / -à / -emo / -ete / -anno (-are → -er-). Suggestion: Perché non + present? / Potremmo + infinitive / Che ne dici di + infinitive? Condition: Se + present, future (Se piove, resteremo a casa).',
  patterns: [['Che ne dici di partire venerdì sera?', 'What about leaving on Friday evening?'], ['Se c’è il sole, faremo il sentiero.', 'If it’s sunny, we’ll do the trail.'], ['Prenoterò io il ristorante.', 'I’ll book the restaurant.']],
  verb: ['Andare and fare · futuro semplice', 'andrò, andrai, andrà, andremo, andrete, andranno · farò, farai, farà, faremo, farete, faranno'],
  registers: [['Formal', 'Signora, verrà anche Lei alla gita di sabato?', 'Madam, will you also come on Saturday’s trip?'], ['Informal', 'Perché non andiamo al mare questo weekend?', 'Why don’t we go to the seaside this weekend?']],
  dialogue: [
    ['Dario', 'Che ne dici di fare qualcosa questo fine settimana?', 'How about doing something this weekend?'],
    ['Elena', 'Buona idea! Potremmo andare sul lago di Garda.', 'Good idea! We could go to Lake Garda.'],
    ['Dario', 'Perfetto. Partiremo sabato mattina presto e prenderemo il treno fino a Desenzano.', 'Perfect. We’ll leave early on Saturday morning and take the train to Desenzano.'],
    ['Elena', 'E dove dormiremo?', 'And where will we sleep?'],
    ['Dario', 'C’è un agriturismo vicino a Sirmione. Lo prenoterò stasera.', 'There’s a farm stay near Sirmione. I’ll book it tonight.'],
    ['Elena', 'E se piove?', 'And if it rains?'],
    ['Dario', 'Se piove, visiteremo il castello e faremo un giro dei musei.', 'If it rains, we’ll visit the castle and go round the museums.']
  ],
  reading: ['Programma del fine settimana del gruppo escursionisti. Sabato: partenza alle 7 dalla stazione, arrivo a Bormio alle 10. Faremo il sentiero del lago (tre ore). Pranzo al sacco. La sera ceneremo al rifugio. Domenica: se il tempo sarà bello, saliremo fino al ghiacciaio; se pioverà, visiteremo le terme. Rientro previsto alle 19.', 'What will the group do on Sunday if it rains, and when will they return?', 'Visit the thermal baths; around 7 p.m.'],
  listening: ['Domani andremo in montagna con i bambini. Se fa freddo, porteremo le giacche pesanti e torneremo prima di cena.', 'Listen. Where are they going, and what will they do if it’s cold?', 'To the mountains; bring heavy jackets and come back before dinner.'],
  speaking: 'Plan a weekend with a friend (role-play): make two suggestions, agree on a plan using the future, and say what you will do if the weather is bad.',
  writing: ['Write a message to a friend proposing a weekend trip: where, how, where you will sleep, and a plan B.', 'Ciao Luca! Che ne dici di andare a Bologna sabato? Partiremo alle nove con il treno e torneremo domenica sera. Dormiremo in un B&B in centro, l’ho già trovato. Se piove, visiteremo i musei e mangeremo tortellini! Fammi sapere entro giovedì.', 'Check: a suggestion (che ne dici di…), future forms (partiremo, dormiremo), a se + present condition, and a deadline for the reply.'],
  corrections: [
    ['Domani visitarò il museo.', 'Domani visiterò il museo.', 'In the future, -are verbs change a to e: visiterò.'],
    ['Domani andarò al mare.', 'Domani andrò al mare.', 'Andare has a contracted future stem: andr-.']
  ],
  questions: [
    ['Where do Dario and Elena decide to go?', ['Lake Garda', 'Lake Como', 'Venice'], 0, 'Potremmo andare sul lago di Garda.'],
    ['How will they travel?', ['By car', 'By train', 'By bus'], 1, 'Prenderemo il treno fino a Desenzano.'],
    ['What will they do if it rains?', ['Stay at the farm', 'Visit the castle and museums', 'Go home'], 1, 'Visiteremo il castello e faremo un giro dei musei.'],
    ['How long is the lake trail in the group programme?', ['One hour', 'Three hours', 'All day'], 1, 'Il sentiero del lago (tre ore).'],
    ['Where will the group have dinner on Saturday?', ['At a mountain hut', 'At the station', 'At the spa'], 0, 'La sera ceneremo al rifugio.'],
    ['Listen. When will they come back?', ['Before dinner', 'After midnight', 'On Monday'], 0, 'Torneremo prima di cena.', 'listen'],
    ['Future of visitare, noi:', ['visiteremo', 'visitaremo', 'visitiamo'], 0, '-are verbs: visit- + -eremo.'],
    ['Future of essere, io:', ['sarò', 'essrò', 'sono'], 0, 'Irregular: sarò.'],
    ['Which phrase makes a suggestion?', ['Che ne dici di uscire?', 'Sei uscito?', 'Esci mai?'], 0, 'Che ne dici di + infinitive?'],
    ['Complete: Se fa bello, ___ in spiaggia. (andare, noi)', ['andremo', 'andavamo', 'siamo andati'], 0, 'Se + present, future.']
  ]
});

addedLessons.push({
  id: 147, level: 'A2', title: 'Ask for and give advice', emoji: '💡',
  objectives: ['Give advice with dovresti, potresti and al tuo posto.', 'Ask for advice politely with cosa mi consigli?', 'Respond to advice by accepting or explaining a problem.'],
  explanation: [
    'Per dare un consiglio si usa il condizionale presente: Dovresti dormire di più, Potresti chiedere al capo, Al tuo posto parlerei con lui. Per chiedere un consiglio: Cosa mi consigli? / Secondo te, cosa dovrei fare? Con il Lei: Cosa mi consiglia? Per rispondere: Hai ragione, lo farò oppure Sì, ma il problema è che…',
    'Advice uses the conditional: dovresti (you should), potresti (you could), al tuo posto + conditional (in your place I would…). Conditional endings are -ei, -esti, -ebbe, -emmo, -este, -ebbero on the future stem: parlerei, faresti, andrebbe. Ask Cosa mi consigli? or Secondo te, cosa dovrei fare? Use consigliare di + infinitive: Ti consiglio di riposare.'
  ],
  pronunciation: ['Conditional endings carry the stress: do-VRE-sti, po-TRE-sti, par-le-REI. Keep the double ss in consiglio light: kon-SIL-lyo (gli).', 'Al tuo posto parlerei con il medico. Dovresti riposare.'],
  words: [
    ['il consiglio', 'masculine', 'i consigli', 'piece of advice', 'Ti do un consiglio: non partire stasera.', 'Let me give you some advice: don’t leave tonight.'],
    ['consigliare', 'verb', '—', 'to advise, recommend', 'Mi ha consigliato un buon dentista.', 'She recommended a good dentist to me.'],
    ['lo stress', 'masculine', '—', 'stress', 'Ho troppo stress al lavoro.', 'I have too much stress at work.'],
    ['riposarsi', 'reflexive verb', '—', 'to rest', 'Dovresti riposarti un po’.', 'You should rest a bit.'],
    ['la soluzione', 'feminine', 'le soluzioni', 'solution', 'Non trovo una soluzione.', 'I can’t find a solution.'],
    ['avere ragione', 'expression', '—', 'to be right', 'Hai ragione, chiamo subito.', 'You’re right, I’ll call straight away.']
  ],
  construction: 'Advice: Dovresti / Potresti + infinitive. Al tuo / suo posto + conditional (parlerei, andrei). Ti consiglio di + infinitive. Asking: Cosa mi consigli? / Secondo te, cosa dovrei fare? Responding: Hai ragione. / È una buona idea, ma…',
  patterns: [['Secondo te, dovrei cambiare lavoro?', 'Do you think I should change jobs?'], ['Al tuo posto, chiederei un aumento.', 'If I were you, I’d ask for a raise.'], ['Ti consiglio di prenotare prima.', 'I advise you to book in advance.']],
  verb: ['Dovere and potere · condizionale presente', 'dovrei, dovresti, dovrebbe, dovremmo, dovreste, dovrebbero · potrei, potresti, potrebbe, potremmo, potreste, potrebbero'],
  registers: [['Formal', 'Dovrebbe fare più movimento, signor Riva.', 'You should get more exercise, Mr Riva.'], ['Informal', 'Dovresti uscire di più con gli amici.', 'You should go out with friends more.']],
  dialogue: [
    ['Sara', 'Sono stanchissima. Lavoro dieci ore al giorno e dormo male.', 'I’m exhausted. I work ten hours a day and sleep badly.'],
    ['Luigi', 'Dovresti parlare con il tuo capo.', 'You should talk to your boss.'],
    ['Sara', 'Hai ragione, ma ho paura. Secondo te, cosa dovrei dirgli?', 'You’re right, but I’m scared. What do you think I should tell him?'],
    ['Luigi', 'Al tuo posto spiegherei che hai troppi progetti insieme.', 'If I were you, I’d explain that you have too many projects at once.'],
    ['Sara', 'E per dormire meglio?', 'And to sleep better?'],
    ['Luigi', 'Potresti spegnere il telefono un’ora prima di andare a letto.', 'You could switch your phone off an hour before going to bed.'],
    ['Sara', 'È una buona idea. Ci provo stasera.', 'That’s a good idea. I’ll try tonight.']
  ],
  reading: ['Rubrica “Chiedi a Paola”. Cara Paola, mi sono trasferito a Torino da due mesi e non conosco nessuno. Cosa mi consigli? — Marco. Caro Marco, all’inizio è normale. Dovresti iscriverti a un corso o a una squadra sportiva: è il modo più facile per conoscere gente. Potresti anche fare volontariato nel fine settimana. E non chiuderti in casa la sera!', 'What is Marco’s problem, and what two things does Paola suggest?', 'He has just moved to Turin and knows nobody; joining a course or sports team, and volunteering at weekends.'],
  listening: ['Se hai mal di schiena, dovresti fare un po’ di stretching ogni mattina. Al tuo posto non porterei borse pesanti.', 'Listen. What two pieces of advice are given for backache?', 'Do some stretching every morning, and don’t carry heavy bags.'],
  speaking: 'A friend tells you a problem (too much work, no money, a noisy neighbour). Give three pieces of advice with dovresti, potresti and al tuo posto.',
  writing: ['Reply to a friend who has asked for advice about learning Italian faster. Give at least three suggestions.', 'Ciao Ana! Secondo me dovresti ascoltare podcast in italiano ogni giorno, anche solo dieci minuti. Potresti anche trovare un tandem: tu insegni inglese e lui ti insegna italiano. Al tuo posto guarderei le serie con i sottotitoli italiani. In bocca al lupo!', 'Check: conditional forms (dovresti, potresti, guarderei), varied structures, and a friendly opening and closing.'],
  corrections: [
    ['Dovresti di riposare.', 'Dovresti riposare.', 'Dovere and potere take a plain infinitive, with no di.'],
    ['Ti consiglio riposare.', 'Ti consiglio di riposare.', 'Consigliare takes di before the infinitive.']
  ],
  questions: [
    ['Why is Sara tired?', ['She works ten hours a day and sleeps badly', 'She has a new baby', 'She is ill'], 0, 'Lavoro dieci ore al giorno e dormo male.'],
    ['What does Luigi first suggest?', ['Talking to her boss', 'Changing jobs', 'Taking a holiday'], 0, 'Dovresti parlare con il tuo capo.'],
    ['What tip does Luigi give for sleeping?', ['Switch off the phone an hour before bed', 'Drink milk', 'Go to bed earlier'], 0, 'Potresti spegnere il telefono un’ora prima.'],
    ['How long has Marco lived in Turin?', ['Two weeks', 'Two months', 'Two years'], 1, 'Da due mesi.'],
    ['What does Paola tell Marco not to do?', ['Stay shut in at home in the evening', 'Join a team', 'Volunteer'], 0, 'Non chiuderti in casa la sera.'],
    ['Listen. When should you do stretching?', ['Every evening', 'Every morning', 'Once a week'], 1, 'Ogni mattina.', 'listen'],
    ['Complete: Al tuo posto, io ___ con lei. (parlare)', ['parlerei', 'parlerò', 'parlavo'], 0, 'Conditional io: parlerei.'],
    ['Complete: Lei ___ fare più sport, signora. (dovere)', ['dovrebbe', 'dovresti', 'deve stato'], 0, 'Formal Lei, conditional: dovrebbe.'],
    ['Ask a friend for advice.', ['Cosa mi consigli?', 'Cosa ti consiglio?', 'Cosa consigli me?'], 0, 'Mi = to me.'],
    ['Which reply accepts advice?', ['Hai ragione, lo faccio.', 'Non ho fame.', 'Sono d’accordo con nessuno.'], 0, 'Hai ragione = you’re right.']
  ]
});

addedLessons.push({
  id: 148, level: 'A2', title: 'Complain politely at a hotel', emoji: '🛎️',
  objectives: ['Explain a problem with a room or service politely.', 'Use the conditional to make polite requests.', 'Ask for a solution or compensation.'],
  explanation: [
    'Per lamentarti in modo cortese cominci con Scusi, c’è un problema oppure Mi dispiace disturbarla, ma… Poi spieghi il problema e chiedi una soluzione con il condizionale: Vorrei cambiare camera, Potrebbe mandare qualcuno?, Sarebbe possibile avere uno sconto? Il tono rimane calmo: Capisco, ma…',
    'Open politely (Scusi, mi dispiace disturbarla, ma… / Volevo segnalare un problema), describe the problem, then ask for a solution with the conditional: Vorrei…, Potrebbe…?, Sarebbe possibile…? If the answer isn’t enough, use Capisco, però… to insist politely. Volevo (imperfetto) also softens a request: Volevo chiedere se…'
  ],
  pronunciation: ['Sarebbe has a long bb: sa-REB-be. Disturbarla: di-stur-BAR-la. Keep the tone falling and calm at the end of requests.', 'Mi dispiace disturbarla, ma l’aria condizionata non funziona.'],
  words: [
    ['la camera', 'feminine', 'le camere', 'room (hotel)', 'La camera dà sulla strada.', 'The room faces the street.'],
    ['il rumore', 'masculine', 'i rumori', 'noise', 'C’è troppo rumore di notte.', 'There’s too much noise at night.'],
    ['l’aria condizionata', 'feminine', '—', 'air conditioning', 'L’aria condizionata non funziona.', 'The air conditioning isn’t working.'],
    ['sporco', 'adjective', 'sporchi', 'dirty', 'Gli asciugamani erano sporchi.', 'The towels were dirty.'],
    ['il rimborso', 'masculine', 'i rimborsi', 'refund', 'Vorrei un rimborso parziale.', 'I’d like a partial refund.'],
    ['la reception', 'feminine', 'le reception', 'reception desk', 'Ho chiamato la reception due volte.', 'I called reception twice.']
  ],
  construction: 'Opening: Scusi, c’è un problema con… / Mi dispiace disturbarla, ma… Problem: [thing] non funziona / è sporco / c’è troppo rumore. Request: Vorrei + infinitive / Potrebbe + infinitive? / Sarebbe possibile + infinitive? Insisting: Capisco, però…',
  patterns: [['Sarebbe possibile cambiare camera?', 'Would it be possible to change rooms?'], ['Potrebbe mandare qualcuno a controllare?', 'Could you send someone to check?'], ['Volevo segnalare un problema con la doccia.', 'I wanted to report a problem with the shower.']],
  verb: ['Essere and potere · condizionale (Lei)', 'sarebbe (it would be) · potrebbe (could you) · vorrei (I would like)'],
  registers: [['Formal', 'Mi scusi, ma la camera non è stata pulita oggi.', 'Excuse me, but the room hasn’t been cleaned today.'], ['Informal', 'Che rabbia, la doccia è fredda di nuovo!', 'How annoying, the shower’s cold again!']],
  dialogue: [
    ['Ospite', 'Buonasera. Mi dispiace disturbarla, ma c’è un problema nella camera 214.', 'Good evening. I’m sorry to bother you, but there’s a problem in room 214.'],
    ['Receptionist', 'Mi dica, signora.', 'Go ahead, madam.'],
    ['Ospite', 'L’aria condizionata non funziona e fa molto caldo. Inoltre la camera dà sulla strada e c’è tanto rumore.', 'The air conditioning doesn’t work and it’s very hot. Also, the room faces the street and it’s very noisy.'],
    ['Receptionist', 'Mi scuso. Mando subito il tecnico.', 'I apologise. I’ll send the technician right away.'],
    ['Ospite', 'Grazie, ma sarebbe possibile cambiare camera? Domani mi alzo alle cinque.', 'Thank you, but would it be possible to change rooms? Tomorrow I get up at five.'],
    ['Receptionist', 'Vediamo… sì, ho una camera sul cortile al terzo piano.', 'Let’s see… yes, I have a room overlooking the courtyard on the third floor.'],
    ['Ospite', 'Perfetto, la ringrazio molto.', 'Perfect, thank you very much.']
  ],
  reading: ['Recensione: Hotel Belvedere, tre stelle. La posizione è ottima e il personale è gentile, ma la nostra camera era piccola e la doccia perdeva. Abbiamo segnalato il problema alla reception, che ha mandato subito un tecnico. La colazione era abbondante. Purtroppo il wi-fi non funzionava quasi mai. Voto: 3 su 5.', 'What problems did the reviewers have, and how did reception react?', 'Small room, a leaking shower and wi-fi that hardly worked; reception sent a technician straight away.'],
  listening: ['Scusi, abbiamo prenotato una camera matrimoniale, ma ci avete dato due letti singoli. Sarebbe possibile sistemare il problema?', 'Listen. What did they book, and what did they get?', 'A double room; they got two single beds.'],
  speaking: 'At reception (role-play): report two problems with your room politely, ask for a solution, and insist calmly when the first answer isn’t enough.',
  writing: ['Write a short, polite complaint email to a hotel after your stay, asking for a partial refund.', 'Gentile direzione, ho soggiornato nel vostro hotel dal 3 al 5 maggio. Purtroppo la camera non è stata pulita per due giorni e il riscaldamento non funzionava. Ho segnalato il problema alla reception, ma nessuno è venuto. Sarebbe possibile ricevere un rimborso parziale? Cordiali saluti, Clara Weiss.', 'Check: dates of the stay, facts in the past (passato prossimo / imperfetto), what you already did, a conditional request and a formal closing.'],
  corrections: [
    ['Voglio cambiare camera subito!', 'Vorrei cambiare camera, per favore.', 'Vorrei sounds polite; voglio can sound like a demand.'],
    ['Può essere possibile cambiare?', 'Sarebbe possibile cambiare?', 'The natural polite form is sarebbe possibile + infinitive.']
  ],
  questions: [
    ['What is the room number?', ['204', '214', '241'], 1, 'Camera 214.'],
    ['What two problems does the guest report?', ['Air conditioning and street noise', 'A dirty bathroom and no towels', 'A broken TV and no wi-fi'], 0, 'L’aria condizionata non funziona… c’è tanto rumore.'],
    ['Why does she want a quiet room?', ['She gets up at five', 'She is ill', 'She has a meeting'], 0, 'Domani mi alzo alle cinque.'],
    ['Where is the new room?', ['On the courtyard, third floor', 'On the street, second floor', 'Near the lift'], 0, 'Una camera sul cortile al terzo piano.'],
    ['What score did the reviewers give?', ['2 out of 5', '3 out of 5', '4 out of 5'], 1, 'Voto: 3 su 5.'],
    ['Listen. What kind of room did they book?', ['A single room', 'A double room', 'A suite'], 1, 'Una camera matrimoniale.', 'listen'],
    ['Which request is the most polite?', ['Sarebbe possibile avere altri asciugamani?', 'Datemi altri asciugamani.', 'Voglio asciugamani.'], 0, 'Sarebbe possibile… is very polite.'],
    ['Complete: ___ mandare qualcuno? (Could you, formal)', ['Potrebbe', 'Potresti', 'Può stato'], 0, 'Formal conditional: potrebbe.'],
    ['What is un rimborso?', ['A refund', 'A reservation', 'A receipt'], 0, 'Rimborso = refund.'],
    ['Which phrase insists politely?', ['Capisco, però…', 'Basta!', 'Non mi interessa.'], 0, 'Capisco, però… acknowledges and insists.']
  ]
});

addedLessons.push({
  id: 149, level: 'A2', title: 'Join a gym or sports course', emoji: '🏋️',
  objectives: ['Ask about courses, timetables and prices.', 'Talk about sports with fare, giocare and andare.', 'Describe your fitness habits and goals.'],
  explanation: [
    'Con gli sport si usano verbi diversi: giocare a + sport di squadra o con la palla (gioco a tennis), fare + molti sport e attività (faccio yoga, faccio nuoto), andare + luogo (vado in palestra, vado a correre). In palestra chiedi l’orario dei corsi, il prezzo dell’abbonamento e se c’è una lezione di prova gratuita. Serve spesso un certificato medico.',
    'Giocare a for games and ball sports (giocare a calcio, a pallavolo), fare for most activities (fare nuoto, fare pilates, fare una passeggiata), andare for places and movement (andare in palestra, andare in piscina, andare a correre). At a gym ask about l’abbonamento (membership), i corsi, una lezione di prova (trial class) and the certificato medico often required in Italy.'
  ],
  pronunciation: ['Palestra: pa-LE-stra. Pallavolo is stressed on la: pal-la-VO-lo. Abbonamento has a long bb: ab-bo-na-MEN-to.', 'Gioco a pallavolo e vado in palestra due volte alla settimana.'],
  words: [
    ['la palestra', 'feminine', 'le palestre', 'gym', 'La palestra apre alle sei.', 'The gym opens at six.'],
    ['l’iscrizione', 'feminine', 'le iscrizioni', 'enrolment, registration', 'L’iscrizione costa trenta euro.', 'Registration costs thirty euros.'],
    ['la lezione di prova', 'feminine', 'le lezioni di prova', 'trial class', 'La lezione di prova è gratuita.', 'The trial class is free.'],
    ['l’allenatore', 'masculine', 'gli allenatori', 'coach, trainer', 'L’allenatore è molto paziente.', 'The coach is very patient.'],
    ['il certificato medico', 'masculine', 'i certificati medici', 'medical certificate', 'Per iscriverti serve il certificato medico.', 'To enrol you need a medical certificate.'],
    ['allenarsi', 'reflexive verb', '—', 'to train, work out', 'Mi alleno tre volte alla settimana.', 'I train three times a week.']
  ],
  construction: 'giocare a + game / ball sport; fare + activity; andare in palestra / in piscina; andare a + infinitive (andare a correre). Asking: Che corsi avete? A che ora è il corso di…? Quanto costa l’abbonamento mensile? C’è una lezione di prova?',
  patterns: [['Vorrei iscrivermi al corso di nuoto.', 'I’d like to sign up for the swimming course.'], ['Quante volte alla settimana ti alleni?', 'How many times a week do you train?'], ['Il mio obiettivo è correre dieci chilometri.', 'My goal is to run ten kilometres.']],
  verb: ['Allenarsi · present', 'mi alleno, ti alleni, si allena, ci alleniamo, vi allenate, si allenano'],
  registers: [['Formal', 'Buongiorno, vorrei informazioni sui corsi di pilates.', 'Good morning, I’d like some information about the pilates classes.'], ['Informal', 'Vieni a correre con me domani mattina?', 'Are you coming running with me tomorrow morning?']],
  dialogue: [
    ['Cliente', 'Buongiorno, vorrei informazioni sui corsi. Che cosa offrite?', 'Good morning, I’d like information about your classes. What do you offer?'],
    ['Istruttrice', 'Abbiamo yoga, pilates, nuoto e un corso di boxe per principianti.', 'We have yoga, pilates, swimming and a beginners’ boxing class.'],
    ['Cliente', 'Mi interessa il nuoto. A che ora sono le lezioni?', 'I’m interested in swimming. What time are the lessons?'],
    ['Istruttrice', 'Il martedì e il giovedì alle sette di sera. L’abbonamento mensile costa quarantacinque euro.', 'Tuesdays and Thursdays at seven p.m. The monthly membership costs forty-five euros.'],
    ['Cliente', 'C’è una lezione di prova?', 'Is there a trial class?'],
    ['Istruttrice', 'Sì, la prima è gratuita. Per iscriversi però serve il certificato medico.', 'Yes, the first one is free. But to enrol you need a medical certificate.'],
    ['Cliente', 'Va bene, allora vengo giovedì per la prova.', 'OK, then I’ll come on Thursday for the trial.']
  ],
  reading: ['Mi chiamo Tommaso e fino a un anno fa non facevo sport. Poi un collega mi ha convinto a giocare a calcetto il lunedì sera. Adesso mi alleno tre volte alla settimana: il lunedì gioco con i colleghi, il mercoledì vado in piscina e il sabato faccio una corsa al parco. Ho perso cinque chili e dormo molto meglio.', 'What does Tommaso do on Wednesdays, and what changes has he noticed?', 'He goes to the swimming pool; he has lost five kilos and sleeps much better.'],
  listening: ['Il corso di yoga per principianti è il lunedì alle diciotto e trenta. Portate un tappetino e una bottiglia d’acqua.', 'Listen. When is the beginners’ yoga class, and what should you bring?', 'Monday at 6:30 p.m.; a mat and a bottle of water.'],
  speaking: 'Describe your sports habits (or ones you want to start) using giocare a, fare and andare, then ask a gym three questions about a course.',
  writing: ['Write a message to a sports centre asking for information about a course.', 'Buongiorno, vorrei informazioni sul corso di tennis per adulti. In quali giorni sono le lezioni e quanto costa l’abbonamento mensile? È possibile fare una lezione di prova? Grazie, saluti, Irene Lund.', 'Check: the activity, specific questions (giorni, prezzo, prova), polite opening and closing.'],
  corrections: [
    ['Faccio a calcio il sabato.', 'Gioco a calcio il sabato.', 'Team and ball sports use giocare a.'],
    ['Vado alla palestra ogni giorno.', 'Vado in palestra ogni giorno.', 'The usual expression is andare in palestra.']
  ],
  questions: [
    ['Which course interests the customer?', ['Yoga', 'Swimming', 'Boxing'], 1, 'Mi interessa il nuoto.'],
    ['When are the swimming lessons?', ['Monday and Wednesday', 'Tuesday and Thursday at 7 p.m.', 'Every morning'], 1, 'Il martedì e il giovedì alle sette di sera.'],
    ['How much is the monthly membership?', ['€35', '€45', '€54'], 1, 'Quarantacinque euro.'],
    ['What is needed to enrol?', ['A medical certificate', 'A photo', 'A deposit'], 0, 'Serve il certificato medico.'],
    ['How much weight has Tommaso lost?', ['Three kilos', 'Five kilos', 'Ten kilos'], 1, 'Ho perso cinque chili.'],
    ['Listen. What two things should yoga students bring?', ['A mat and water', 'Shoes and a towel', 'A ball and water'], 0, 'Un tappetino e una bottiglia d’acqua.', 'listen'],
    ['Complete: Mia figlia ___ a pallavolo.', ['gioca', 'fa', 'va'], 0, 'Ball sport: giocare a.'],
    ['Complete: Il sabato ___ yoga.', ['faccio', 'gioco a', 'vado a'], 0, 'Fare yoga.'],
    ['Complete: Noi ___ tre volte alla settimana. (allenarsi)', ['ci alleniamo', 'si allenano', 'alleniamo noi'], 0, 'Noi: ci alleniamo.'],
    ['What is una lezione di prova?', ['A trial class', 'An exam', 'A private lesson'], 0, 'Prova = trial.']
  ]
});

addedLessons.push({
  id: 150, level: 'A2', title: 'Describe your town to a visitor', emoji: '🏘️',
  objectives: ['Describe a town’s size, places and atmosphere.', 'Recommend places with ti consiglio and vale la pena.', 'Use relative che to add details.'],
  explanation: [
    'Per descrivere una città parli delle dimensioni (è una città piccola ma vivace), dei luoghi (c’è un centro storico, ci sono molti parchi) e dell’atmosfera (è tranquilla, è caotica). Per consigliare: Ti consiglio di visitare…, Vale la pena vedere…, Da non perdere è… Con che aggiungi informazioni: C’è un mercato che apre ogni sabato.',
    'Describe size and character with adjectives (piccola, vivace, tranquilla, caotica, turistica), places with c’è / ci sono, and recommend with ti consiglio di + infinitive, vale la pena + infinitive (it’s worth…), da non perdere (not to be missed). Che (who / which / that) joins a detail to a noun: il ponte che vedi è del Seicento.'
  ],
  pronunciation: ['Vivace has a soft c: vi-VA-che. Vale la pena: VA-le la PE-na. Centro storico: CHEN-tro STO-ri-ko.', 'La mia città è piccola ma vivace: vale la pena visitare il centro storico.'],
  words: [
    ['il centro storico', 'masculine', 'i centri storici', 'old town, historic centre', 'Il centro storico è pedonale.', 'The old town is pedestrianised.'],
    ['vivace', 'adjective', 'vivaci', 'lively', 'La sera la piazza è molto vivace.', 'In the evening the square is very lively.'],
    ['tranquillo', 'adjective', 'tranquilli', 'quiet, calm', 'Il mio quartiere è tranquillo.', 'My neighbourhood is quiet.'],
    ['il quartiere', 'masculine', 'i quartieri', 'neighbourhood, district', 'Abito in un quartiere popolare.', 'I live in a working-class neighbourhood.'],
    ['il lungomare', 'masculine', 'i lungomari', 'seafront promenade', 'Facciamo una passeggiata sul lungomare.', 'Let’s go for a walk on the seafront.'],
    ['valere la pena', 'expression', '—', 'to be worth it', 'Vale la pena salire sulla torre.', 'It’s worth climbing the tower.']
  ],
  construction: 'È una città + adjective. C’è + singular / Ci sono + plural. Ti consiglio di + infinitive. Vale la pena + infinitive. Noun + che + verb (Il museo che preferisco è…). Contrast: è piccola ma vivace.',
  patterns: [['Ti consiglio di andare al mercato del sabato.', 'I recommend going to the Saturday market.'], ['Vale la pena vedere il tramonto dal porto.', 'It’s worth seeing the sunset from the harbour.'], ['C’è un bar che fa un caffè buonissimo.', 'There’s a bar that makes amazing coffee.']],
  verb: ['Consigliare · present', 'consiglio, consigli, consiglia, consigliamo, consigliate, consigliano'],
  registers: [['Formal', 'Le consiglio di visitare la cattedrale la mattina presto.', 'I recommend visiting the cathedral early in the morning.'], ['Informal', 'Devi assolutamente provare la focaccia!', 'You absolutely have to try the focaccia!']],
  dialogue: [
    ['Hana', 'Il mese prossimo vengo a trovarti a Lecce! Com’è la città?', 'Next month I’m coming to see you in Lecce! What’s the town like?'],
    ['Giulia', 'È una città piccola ma molto bella e vivace. Il centro storico è tutto in pietra chiara.', 'It’s a small but very beautiful, lively town. The old town is all in pale stone.'],
    ['Hana', 'Cosa mi consigli di vedere?', 'What do you recommend I see?'],
    ['Giulia', 'Vale la pena visitare piazza del Duomo di sera, quando è illuminata.', 'It’s worth visiting Piazza del Duomo in the evening, when it’s lit up.'],
    ['Hana', 'E il mare è lontano?', 'And is the sea far?'],
    ['Giulia', 'No, ci sono spiagge bellissime a venti minuti in macchina.', 'No, there are beautiful beaches twenty minutes away by car.'],
    ['Hana', 'Perfetto! E da mangiare?', 'Perfect! And to eat?'],
    ['Giulia', 'Ti consiglio il pasticciotto, un dolce che si mangia a colazione.', 'I recommend the pasticciotto, a pastry you eat for breakfast.']
  ],
  reading: ['Benvenuti a Camogli! È un piccolo paese di pescatori sulla costa ligure, a mezz’ora da Genova. Le case sul porto sono alte e colorate. Il lungomare è perfetto per una passeggiata al tramonto. Vale la pena prendere il battello per San Fruttuoso, un’abbazia che si raggiunge solo dal mare o a piedi. A maggio c’è la Sagra del Pesce, una festa che attira migliaia di visitatori.', 'How can you reach San Fruttuoso, and what happens in May?', 'Only by sea or on foot; the Sagra del Pesce, a fish festival that attracts thousands of visitors.'],
  listening: ['Il mio quartiere è tranquillo, ma non è noioso. C’è un parco grande e ci sono tanti piccoli ristoranti che sono aperti fino a tardi.', 'Listen. How does the speaker describe the neighbourhood?', 'Quiet but not boring, with a big park and many small restaurants open until late.'],
  speaking: 'Describe your town or city to a visitor: size, atmosphere, two places to see with vale la pena, and one food to try.',
  writing: ['Write a short guide (70–90 words) to your town for a friend who is visiting.', 'La mia città, Lione, è grande ma non caotica. Il centro storico, che si chiama Vieux Lyon, è pieno di vicoli stretti. Ti consiglio di salire sulla collina di Fourvière: la vista è magnifica. Vale la pena anche fare una passeggiata lungo il fiume la sera. Da non perdere sono i “bouchon”, ristoranti tipici che servono piatti tradizionali.', 'Check: descriptive adjectives with agreement, c’è / ci sono, ti consiglio di, vale la pena + infinitive, and at least one che clause.'],
  corrections: [
    ['La città è piccolo ma vivace.', 'La città è piccola ma vivace.', 'Città is feminine, so the adjective agrees: piccola.'],
    ['Ci è un bel parco.', 'C’è un bel parco.', 'Ci + è contracts to c’è.']
  ],
  questions: [
    ['How does Giulia describe Lecce?', ['Small but beautiful and lively', 'Big and chaotic', 'Quiet and boring'], 0, 'Piccola ma molto bella e vivace.'],
    ['When should Hana visit Piazza del Duomo?', ['In the morning', 'In the evening', 'At lunchtime'], 1, 'Di sera, quando è illuminata.'],
    ['How far are the beaches?', ['Five minutes on foot', 'Twenty minutes by car', 'An hour by train'], 1, 'A venti minuti in macchina.'],
    ['What is a pasticciotto?', ['A breakfast pastry', 'A type of pasta', 'A local wine'], 0, 'Un dolce che si mangia a colazione.'],
    ['How far is Camogli from Genoa?', ['Half an hour', 'One hour', 'Two hours'], 0, 'A mezz’ora da Genova.'],
    ['Listen. Until when are the restaurants open?', ['Until late', 'Until 9 p.m.', 'Only at lunch'], 0, 'Aperti fino a tardi.', 'listen'],
    ['Complete: Ti consiglio ___ provare la focaccia.', ['di', 'a', 'per'], 0, 'Consigliare di + infinitive.'],
    ['Complete: C’è un mercato ___ apre il sabato.', ['che', 'chi', 'cui'], 0, 'Relative che as subject.'],
    ['Complete: Nel centro ___ molti musei.', ['ci sono', 'c’è', 'ci è'], 0, 'Plural: ci sono.'],
    ['What does vivace mean?', ['Lively', 'Expensive', 'Ancient'], 0, 'Vivace = lively.']
  ]
});

addedLessons.push({
  id: 151, level: 'A2', title: 'Italian holidays and celebrations', emoji: '🎉',
  objectives: ['Name the main Italian holidays and their dates.', 'Describe what people usually do with si impersonale.', 'Exchange holiday greetings.'],
  explanation: [
    'Le feste principali in Italia sono Natale (25 dicembre), Capodanno (1° gennaio), l’Epifania (6 gennaio), Pasqua e Pasquetta, la Festa della Liberazione (25 aprile), la Festa dei Lavoratori (1° maggio), la Festa della Repubblica (2 giugno) e Ferragosto (15 agosto). Per descrivere le tradizioni si usa il si impersonale: A Natale si mangia il panettone, a Ferragosto si va al mare.',
    'Use si + third-person verb to say what people generally do: si mangia (people eat), si va (people go). With a plural object the verb is plural: si mangiano le lenticchie. Greetings: Buon Natale!, Buon anno!, Buona Pasqua!, Auguri! (for any celebration, including birthdays). Pasquetta is Easter Monday, often a picnic day.'
  ],
  pronunciation: ['Epifania is stressed on ni: e-pi-fa-NEE-a. Ferragosto: fer-ra-GO-sto. Auguri: au-GU-ri.', 'Auguri! Buon Natale e felice anno nuovo!'],
  words: [
    ['la festa', 'feminine', 'le feste', 'holiday, party', 'Il 2 giugno è festa nazionale.', '2 June is a national holiday.'],
    ['il Natale', 'masculine', 'i Natali', 'Christmas', 'A Natale torno dai miei genitori.', 'At Christmas I go back to my parents.'],
    ['la Pasqua', 'feminine', 'le Pasque', 'Easter', 'A Pasqua si regalano uova di cioccolato.', 'At Easter people give chocolate eggs.'],
    ['il ponte', 'masculine', 'i ponti', 'long weekend (bridge day)', 'Facciamo il ponte del primo maggio.', 'We’re taking the long weekend around 1 May.'],
    ['la tradizione', 'feminine', 'le tradizioni', 'tradition', 'È una tradizione di famiglia.', 'It’s a family tradition.'],
    ['gli auguri', 'masculine plural', 'gli auguri', 'best wishes', 'Ti faccio tanti auguri!', 'All the best to you!']
  ],
  construction: 'Si impersonale: si + third-person singular (si mangia il panettone) or plural with a plural noun (si mangiano le lenticchie). Dates: il 25 dicembre, il primo maggio (ordinal for the 1st). Greetings: Buon / Buona + holiday; Auguri!',
  patterns: [['A Capodanno si mangiano le lenticchie.', 'On New Year’s Day people eat lentils.'], ['Il 6 gennaio arriva la Befana.', 'On 6 January the Befana arrives.'], ['Per il ponte andiamo in montagna.', 'We’re going to the mountains for the long weekend.']],
  verb: ['Festeggiare · present and passato prossimo', 'festeggio, festeggi, festeggia, festeggiamo, festeggiate, festeggiano · ho festeggiato'],
  registers: [['Formal', 'Le porgo i miei migliori auguri di buone feste.', 'I offer you my best wishes for the holidays.'], ['Informal', 'Buone feste! Ci vediamo dopo Capodanno.', 'Happy holidays! See you after New Year.']],
  dialogue: [
    ['Yuki', 'Cosa si fa in Italia a Natale?', 'What do people do in Italy at Christmas?'],
    ['Matteo', 'Di solito si passa il giorno con la famiglia e si mangia tantissimo!', 'Usually people spend the day with family and eat a huge amount!'],
    ['Yuki', 'E il 6 gennaio? Ho sentito parlare della Befana.', 'And 6 January? I’ve heard about the Befana.'],
    ['Matteo', 'Sì, è l’Epifania. La Befana porta dolci ai bambini buoni e carbone a quelli cattivi.', 'Yes, it’s Epiphany. The Befana brings sweets to good children and coal to naughty ones.'],
    ['Yuki', 'Che bello! E a Ferragosto?', 'How lovely! And at Ferragosto?'],
    ['Matteo', 'Il 15 agosto quasi tutti sono in vacanza. Si va al mare o in montagna e le città sono vuote.', 'On 15 August almost everyone is on holiday. People go to the sea or the mountains and the cities are empty.'],
    ['Yuki', 'Allora quest’anno festeggio Ferragosto con voi!', 'Then this year I’ll celebrate Ferragosto with you!']
  ],
  reading: ['Il 25 aprile in Italia si festeggia la Liberazione, cioè la fine dell’occupazione nazifascista nel 1945. Le scuole e molti uffici sono chiusi. Nelle città ci sono cerimonie e concerti. Se il 25 aprile è un giovedì, molti italiani “fanno il ponte”: prendono un giorno di ferie il venerdì e hanno quattro giorni di vacanza.', 'What does 25 April celebrate, and what does fare il ponte mean here?', 'Liberation (the end of the Nazi-Fascist occupation in 1945); taking Friday off to get a four-day break.'],
  listening: ['A Pasquetta di solito si fa un picnic in campagna con gli amici. Si porta da mangiare e si gioca a pallone.', 'Listen. What do people usually do at Pasquetta?', 'They have a picnic in the countryside with friends, bring food and play football.'],
  speaking: 'Describe a holiday from your country with the si impersonale: when it is, what people eat and do, and how you celebrate.',
  writing: ['Write a holiday message to an Italian colleague and explain one tradition from your country.', 'Caro Paolo, ti faccio tanti auguri di buon anno! Da noi in Iran il nuovo anno si festeggia il 21 marzo: si chiama Nowruz. Si pulisce tutta la casa e si prepara una tavola con sette oggetti speciali. Spero di festeggiare insieme un giorno! Un abbraccio, Shirin.', 'Check: greeting (auguri / buon…), the date, si impersonale with correct agreement, and a friendly closing.'],
  corrections: [
    ['A Natale si mangia i tortellini.', 'A Natale si mangiano i tortellini.', 'With a plural noun, the si impersonale verb is plural.'],
    ['Buono Natale!', 'Buon Natale!', 'Buono shortens to buon before a masculine noun.']
  ],
  questions: [
    ['How do people usually spend Christmas Day in Italy, according to Matteo?', ['With family, eating a lot', 'At the beach', 'Working'], 0, 'Si passa il giorno con la famiglia e si mangia tantissimo.'],
    ['What does the Befana bring to naughty children?', ['Sweets', 'Coal', 'Toys'], 1, 'Carbone a quelli cattivi.'],
    ['What date is Ferragosto?', ['15 August', '2 June', '25 April'], 0, 'Il 15 agosto.'],
    ['What year does the Liberation holiday refer to?', ['1945', '1946', '1918'], 0, 'Nel 1945.'],
    ['If 25 April is a Thursday, how many days of holiday do people get by “making the bridge”?', ['Two', 'Three', 'Four'], 2, 'Hanno quattro giorni di vacanza.'],
    ['Listen. Where do people go at Pasquetta?', ['To the countryside', 'To church', 'To the city centre'], 0, 'Un picnic in campagna.', 'listen'],
    ['Complete: A Capodanno si ___ le lenticchie. (mangiare)', ['mangiano', 'mangia', 'mangiamo'], 0, 'Plural noun: si mangiano.'],
    ['Complete: In estate si ___ al mare. (andare)', ['va', 'vanno', 'andiamo'], 0, 'No object: si va.'],
    ['Which greeting works for any celebration?', ['Auguri!', 'Buon appetito!', 'Salute!'], 0, 'Auguri! fits birthdays and holidays.'],
    ['When is the Festa della Repubblica?', ['2 June', '1 May', '6 January'], 0, 'Il 2 giugno.']
  ]
});

addedLessons.push({
  id: 152, level: 'A2', title: 'Follow a recipe', emoji: '🍝',
  objectives: ['Understand recipe instructions in the infinitive and imperative.', 'Use quantities and the pronoun ne.', 'Explain how to cook a simple dish.'],
  explanation: [
    'Le ricette usano spesso l’infinito (Tagliare le cipolle) o l’imperativo (Taglia le cipolle / Tagliate le cipolle). Le quantità si esprimono con grammi, cucchiai, un pizzico, q.b. (quanto basta). Il pronome ne sostituisce una quantità: Quante uova servono? Ne servono due. Con le parole di tempo organizzi i passaggi: prima, poi, nel frattempo, infine.',
    'Recipes use the infinitive (Cuocere per 10 minuti) or the imperative (Cuoci / Cuocete). Quantities: 200 grammi di, un cucchiaio di (a tablespoon of), un pizzico di sale (a pinch of salt), q.b. = quanto basta (as needed). Ne replaces di + noun: Quanta farina usi? Ne uso mezzo chilo. Sequence: prima, poi, nel frattempo (meanwhile), quando + present, infine.'
  ],
  pronunciation: ['Cucchiaio: kuk-KYA-yo. Soffriggere has long ff and gg: sof-FRID-je-re. Q.b. is read as quanto basta.', 'Fate soffriggere la cipolla, poi aggiungete i pomodori.'],
  words: [
    ['la cipolla', 'feminine', 'le cipolle', 'onion', 'Taglia la cipolla a pezzetti.', 'Chop the onion into small pieces.'],
    ['il cucchiaio', 'masculine', 'i cucchiai', 'spoon, tablespoon', 'Aggiungi due cucchiai d’olio.', 'Add two tablespoons of oil.'],
    ['la padella', 'feminine', 'le padelle', 'frying pan', 'Scalda l’olio in padella.', 'Heat the oil in a frying pan.'],
    ['mescolare', 'verb', '—', 'to stir', 'Mescolate ogni tanto.', 'Stir from time to time.'],
    ['scolare', 'verb', '—', 'to drain', 'Scola la pasta al dente.', 'Drain the pasta al dente.'],
    ['il pizzico', 'masculine', 'i pizzichi', 'pinch', 'Un pizzico di sale e basta.', 'A pinch of salt and that’s it.']
  ],
  construction: 'Instructions: infinitive (Lavare le verdure) or imperative tu / voi (Lava / Lavate). Quantities: number + di + noun. Ne + verb for quantities: Ne metto un po’. Time: Cuocere per + time; Quando l’acqua bolle, + instruction.',
  patterns: [['Quanto sale ci vuole? Ne basta un pizzico.', 'How much salt is needed? A pinch is enough.'], ['Nel frattempo, fate bollire l’acqua.', 'Meanwhile, bring the water to the boil.'], ['Cuocete a fuoco basso per venti minuti.', 'Cook over a low heat for twenty minutes.']],
  verb: ['Cuocere · present and imperative', 'cuocio, cuoci, cuoce, cuociamo, cuocete, cuociono · imperative: cuoci! cuocete!'],
  registers: [['Formal', 'Mi scusi, quanto tempo devo cuocere l’arrosto?', 'Excuse me, how long should I cook the roast?'], ['Informal', 'Mi passi la ricetta del tiramisù?', 'Will you give me the tiramisu recipe?']],
  dialogue: [
    ['Kofi', 'Zia, come si fa la pasta al pomodoro?', 'Auntie, how do you make pasta with tomato sauce?'],
    ['Zia', 'È facile. Prima fai soffriggere una cipolla con l’olio in padella.', 'It’s easy. First fry an onion gently in oil in a pan.'],
    ['Kofi', 'Quanto olio?', 'How much oil?'],
    ['Zia', 'Ne bastano tre cucchiai. Poi aggiungi i pomodori e un pizzico di sale.', 'Three tablespoons are enough. Then add the tomatoes and a pinch of salt.'],
    ['Kofi', 'E la pasta?', 'And the pasta?'],
    ['Zia', 'Nel frattempo fai bollire l’acqua. Quando bolle, butta la pasta e scolala al dente.', 'Meanwhile bring the water to the boil. When it boils, put the pasta in and drain it al dente.'],
    ['Kofi', 'E il basilico?', 'And the basil?'],
    ['Zia', 'Alla fine, qualche foglia fresca. Mai cotto!', 'At the end, a few fresh leaves. Never cooked!']
  ],
  reading: ['Frittata di zucchine (per 4 persone). Ingredienti: 6 uova, 2 zucchine, 50 grammi di parmigiano, olio, sale e pepe q.b. Preparazione: lavare e tagliare le zucchine a rondelle. Cuocerle in padella con un po’ d’olio per 10 minuti. Nel frattempo, sbattere le uova con il parmigiano, il sale e il pepe. Versare le uova sulle zucchine e cuocere a fuoco basso per 5 minuti per lato.', 'How many eggs are needed, and how long do you cook each side?', 'Six eggs; five minutes per side.'],
  listening: ['Per il tiramisù servono quattro uova, ma io ne uso solo tre. Ci metto anche un po’ di cacao amaro sopra.', 'Listen. How many eggs does the recipe need, and how many does the speaker use?', 'The recipe needs four; she uses only three.'],
  speaking: 'Explain how to make a simple dish from your country: ingredients with quantities, then at least five steps in order.',
  writing: ['Write a short recipe (ingredients and 5–6 steps) using the infinitive or the voi imperative.', 'Insalata di riso (per 4 persone). Ingredienti: 300 g di riso, 1 scatola di tonno, 10 pomodorini, olive, olio e sale q.b. Cuocere il riso in acqua salata per 15 minuti. Scolarlo e lasciarlo raffreddare. Nel frattempo, tagliare i pomodorini a metà. Unire il tonno, le olive e i pomodorini. Condire con olio e sale. Servire fredda.', 'Check: consistent infinitive or imperative, quantities with di, sequence words, and cooking times with per.'],
  corrections: [
    ['Quante uova servono? Servono due di loro.', 'Quante uova servono? Ne servono due.', 'Use ne to replace a quantity: ne servono due.'],
    ['Cuocete la pasta per dieci minuti e poi scolatelo.', 'Cuocete la pasta per dieci minuti e poi scolatela.', 'Pasta is feminine, so the pronoun attached to the imperative is la.']
  ],
  questions: [
    ['What is the first step for the tomato sauce?', ['Gently frying an onion', 'Boiling water', 'Adding basil'], 0, 'Prima fai soffriggere una cipolla.'],
    ['How much oil does the aunt use?', ['One tablespoon', 'Three tablespoons', 'Half a glass'], 1, 'Ne bastano tre cucchiai.'],
    ['When should you add the basil?', ['At the beginning', 'At the end, fresh', 'With the pasta water'], 1, 'Alla fine, qualche foglia fresca.'],
    ['How many people is the frittata for?', ['Two', 'Four', 'Six'], 1, 'Per 4 persone.'],
    ['How long do you cook the courgettes?', ['5 minutes', '10 minutes', '15 minutes'], 1, 'Per 10 minuti.'],
    ['Listen. What does the speaker put on top of the tiramisu?', ['Bitter cocoa', 'Sugar', 'Coffee beans'], 0, 'Un po’ di cacao amaro sopra.', 'listen'],
    ['What does q.b. mean?', ['As much as needed', 'A quarter kilo', 'Very hot'], 0, 'Quanto basta.'],
    ['Complete: Quanti pomodori usi? ___ uso cinque.', ['Ne', 'Li', 'Ci'], 0, 'Ne replaces the quantity.'],
    ['Voi imperative of mescolare:', ['mescolate', 'mescola', 'mescolare'], 0, 'Voi: mescolate!'],
    ['What does nel frattempo mean?', ['Meanwhile', 'Finally', 'Before'], 0, 'Nel frattempo = meanwhile.']
  ]
});

addedLessons.push({
  id: 153, level: 'A2', title: 'Sort out an online order', emoji: '🛒',
  objectives: ['Describe a problem with an online order.', 'Use direct object pronouns with the passato prossimo (l’ho ricevuto).', 'Ask for a replacement or refund in writing or by chat.'],
  explanation: [
    'Per un problema con un ordine online spieghi cosa è successo: L’ordine non è arrivato, Ho ricevuto un prodotto sbagliato, La scatola era danneggiata. Con i pronomi diretti al passato prossimo il participio concorda: La borsa? L’ho ricevuta ieri. Le scarpe? Le ho restituite. Per chiedere: Vorrei sostituirlo / Vorrei il rimborso.',
    'Explain the issue: non è ancora arrivato, è arrivato in ritardo, è danneggiato (damaged), è sbagliato (wrong item / size). With lo / la / li / le before avere, the participle agrees: l’ho ricevuto (lo), l’ho ricevuta (la), li ho ricevuti, le ho ricevute. Request a reso (return), una sostituzione (replacement) or un rimborso (refund), and quote il numero d’ordine.'
  ],
  pronunciation: ['Danneggiato has long nn and gg: dan-ned-JA-to. Sostituzione: so-sti-tu-TSYO-ne. Reso: RE-so.', 'L’ho ricevuta ieri, ma la scatola era danneggiata.'],
  words: [
    ['l’ordine', 'masculine', 'gli ordini', 'order', 'Il numero d’ordine è 4471.', 'The order number is 4471.'],
    ['la consegna', 'feminine', 'le consegne', 'delivery', 'La consegna è prevista per martedì.', 'Delivery is expected on Tuesday.'],
    ['danneggiato', 'adjective', 'danneggiati', 'damaged', 'Il pacco è arrivato danneggiato.', 'The parcel arrived damaged.'],
    ['il reso', 'masculine', 'i resi', 'return (of goods)', 'Il reso è gratuito entro trenta giorni.', 'Returns are free within thirty days.'],
    ['la sostituzione', 'feminine', 'le sostituzioni', 'replacement', 'Ho chiesto la sostituzione del prodotto.', 'I asked for the product to be replaced.'],
    ['il servizio clienti', 'masculine', 'i servizi clienti', 'customer service', 'Ho scritto al servizio clienti.', 'I wrote to customer service.']
  ],
  construction: 'Problem: L’ordine non è (ancora) arrivato / è arrivato danneggiato / ho ricevuto + wrong item. Pronoun + avere + agreeing participle: l’ho ricevuta, li ho restituiti. Request: Vorrei + rimborso / sostituzione / fare il reso. Reference: Il mio numero d’ordine è…',
  patterns: [['Ho ordinato una taglia M, ma mi avete mandato una L.', 'I ordered a size M, but you sent me an L.'], ['Le scarpe? Le ho restituite lunedì.', 'The shoes? I returned them on Monday.'], ['Quando riceverò il rimborso?', 'When will I receive the refund?']],
  verb: ['Ricevere · passato prossimo with pronouns', 'l’ho ricevuto / ricevuta · li ho ricevuti · le ho ricevute'],
  registers: [['Formal', 'Vi scrivo perché l’ordine n. 4471 non è ancora arrivato.', 'I’m writing because order no. 4471 hasn’t arrived yet.'], ['Informal', 'Il pacco? Non l’ho ancora ricevuto, che disastro!', 'The parcel? I haven’t received it yet, what a mess!']],
  dialogue: [
    ['Operatore', 'Servizio clienti, sono Fabio. Come posso aiutarla?', 'Customer service, this is Fabio. How can I help you?'],
    ['Cliente', 'Buongiorno. Ho ordinato una lampada la settimana scorsa. L’ho ricevuta ieri, ma è rotta.', 'Good morning. I ordered a lamp last week. I received it yesterday, but it’s broken.'],
    ['Operatore', 'Mi dispiace. Mi dà il numero d’ordine?', 'I’m sorry. Can you give me the order number?'],
    ['Cliente', 'Sì, è 58 213. La scatola era già danneggiata.', 'Yes, it’s 58 213. The box was already damaged.'],
    ['Operatore', 'Preferisce la sostituzione o il rimborso?', 'Do you prefer a replacement or a refund?'],
    ['Cliente', 'La sostituzione, per favore. Mi piace molto quella lampada.', 'A replacement, please. I really like that lamp.'],
    ['Operatore', 'Perfetto. Il corriere ritirerà quella rotta e le porterà la nuova venerdì.', 'Perfect. The courier will collect the broken one and bring you the new one on Friday.']
  ],
  reading: ['Condizioni di reso: puoi restituire un prodotto entro 30 giorni dalla consegna. Il prodotto deve essere nella confezione originale e non usato. Il reso è gratuito se il prodotto è difettoso o sbagliato; negli altri casi costa 4,90 euro. Il rimborso arriva sul tuo conto entro 14 giorni dal momento in cui riceviamo il pacco.', 'When is a return free, and how long does the refund take?', 'If the product is faulty or wrong; within 14 days of the shop receiving the parcel.'],
  listening: ['Ho ordinato due magliette blu, ma ne ho ricevute due rosse. Le ho già rimandate indietro e aspetto quelle giuste.', 'Listen. What was wrong with the order, and what has the speaker done?', 'She got two red T-shirts instead of blue; she has already sent them back and is waiting for the right ones.'],
  speaking: 'Call customer service (role-play): give your order number, explain what went wrong, and ask for a replacement or a refund.',
  writing: ['Write a short email to an online shop about an order that has not arrived.', 'Gentile servizio clienti, il 3 marzo ho ordinato un paio di cuffie (ordine n. 90 152). La consegna era prevista per l’8 marzo, ma non le ho ancora ricevute. Potete verificare dov’è il pacco? Se non è possibile, vorrei il rimborso. Cordiali saluti, Tomás Ruiz.', 'Check: order number and dates, the problem, pronoun + agreeing participle (non le ho ricevute), a clear request and a formal closing.'],
  corrections: [
    ['La borsa? L’ho ricevuto ieri.', 'La borsa? L’ho ricevuta ieri.', 'With la before avere, the participle agrees: ricevuta.'],
    ['Li ho restituito.', 'Li ho restituiti.', 'With li, the participle is masculine plural.']
  ],
  questions: [
    ['What did the customer order?', ['A lamp', 'A chair', 'A phone'], 0, 'Ho ordinato una lampada.'],
    ['What was wrong with it?', ['It was broken', 'Wrong colour', 'It never arrived'], 0, 'L’ho ricevuta ieri, ma è rotta.'],
    ['What does the customer choose?', ['A refund', 'A replacement', 'A discount'], 1, 'La sostituzione, per favore.'],
    ['When will the new item arrive?', ['Tomorrow', 'Friday', 'Next week'], 1, 'Le porterà la nuova venerdì.'],
    ['How much is a return if the product is not faulty?', ['Free', '€4.90', '€9.40'], 1, 'Negli altri casi costa 4,90 euro.'],
    ['Listen. What colour were the T-shirts she received?', ['Blue', 'Red', 'Green'], 1, 'Ne ho ricevute due rosse.', 'listen'],
    ['Complete: Le scarpe? Le ho ___ ieri. (ricevere)', ['ricevute', 'ricevuto', 'ricevuti'], 0, 'Le → feminine plural participle.'],
    ['Complete: Il pacco? Non ___ ancora ricevuto.', ['l’ho', 'lo ho', 'ne ho'], 0, 'Lo + ho = l’ho.'],
    ['What is il reso?', ['A return of goods', 'A receipt', 'A delivery'], 0, 'Reso = return.'],
    ['What should you always give customer service?', ['Your order number', 'Your password', 'Your bank PIN'], 0, 'Il numero d’ordine identifies the order. Never share passwords or PINs.']
  ]
});

addedLessons.push({
  id: 154, level: 'A2', title: 'Leave a voicemail message', emoji: '📞',
  objectives: ['Leave a clear voicemail with who you are, why you call and how to reach you.', 'Use richiamare, farsi sentire and other phone expressions.', 'Understand a recorded message and note the key details.'],
  explanation: [
    'In un messaggio in segreteria dici chi sei (Sono Laura Bassi, del corso di inglese), perché chiami (Chiamo per…, Volevo sapere se…) e come richiamarti (Mi può richiamare al…). Si usa volevo invece di voglio per essere gentili. Ripeti il numero lentamente e saluta: Grazie, a presto. Se il messaggio è per un amico: Fatti sentire! (Call me back / Get in touch!).',
    'A good voicemail has four parts: who you are, why you’re calling, what you need, and how to reach you. Volevo + infinitive softens a request (Volevo chiedere…). Richiamare = call back; mi può richiamare? (formal), mi richiami? (informal). Say phone numbers in small groups and slowly. Fatti sentire is an informal “let me hear from you”.'
  ],
  pronunciation: ['Segreteria is stressed on ri: se-gre-te-REE-a. Richiamare: ri-kya-MA-re. Say numbers in pairs: tre-quattro-sette, ventidue, diciotto.', 'Sono Laura Bassi. Mi può richiamare al tre quattro sette, ventidue, diciotto, novanta?'],
  words: [
    ['la segreteria telefonica', 'feminine', 'le segreterie telefoniche', 'voicemail, answering machine', 'Ti ho lasciato un messaggio in segreteria.', 'I left you a message on your voicemail.'],
    ['richiamare', 'verb', '—', 'to call back', 'La richiamo nel pomeriggio.', 'I’ll call you back in the afternoon.'],
    ['il messaggio', 'masculine', 'i messaggi', 'message', 'Ho sentito il tuo messaggio.', 'I heard your message.'],
    ['disponibile', 'adjective', 'disponibili', 'available', 'Sono disponibile dopo le tre.', 'I’m available after three.'],
    ['il numero di telefono', 'masculine', 'i numeri di telefono', 'phone number', 'Le lascio il mio numero di telefono.', 'I’ll leave you my phone number.'],
    ['farsi sentire', 'expression', '—', 'to get in touch', 'Fatti sentire quando arrivi!', 'Get in touch when you arrive!']
  ],
  construction: 'Who: Sono + name (+ di / del / della + place). Why: Chiamo per + noun / infinitive; Volevo + infinitive. Action: Mi può richiamare al + number? / Le mando una mail. Availability: Sono disponibile + time. Closing: Grazie, arrivederci / a presto.',
  patterns: [['Chiamo per l’appuntamento di giovedì.', 'I’m calling about Thursday’s appointment.'], ['Volevo sapere se c’è ancora posto nel corso.', 'I wanted to know if there’s still a place on the course.'], ['Sono disponibile tutto il giorno.', 'I’m available all day.']],
  verb: ['Richiamare · present and imperative', 'richiamo, richiami, richiama… · Mi richiami! (Lei) / Richiamami! (tu)'],
  registers: [['Formal', 'Buongiorno, sono Omar Diallo. Volevo confermare il colloquio di domani. Mi può richiamare?', 'Good morning, this is Omar Diallo. I wanted to confirm tomorrow’s interview. Could you call me back?'], ['Informal', 'Ciao Bea, sono io! Richiamami quando puoi.', 'Hi Bea, it’s me! Call me back when you can.']],
  dialogue: [
    ['Segreteria', 'Studio Fontana. In questo momento non possiamo rispondere. Lasciate un messaggio dopo il segnale.', 'Fontana office. We can’t answer at the moment. Leave a message after the tone.'],
    ['Cliente', 'Buongiorno, sono Laura Bassi.', 'Good morning, this is Laura Bassi.'],
    ['Cliente', 'Chiamo per l’appuntamento di giovedì alle dieci.', 'I’m calling about Thursday’s appointment at ten.'],
    ['Cliente', 'Purtroppo giovedì non posso. Volevo sapere se è possibile spostarlo a venerdì.', 'Unfortunately I can’t on Thursday. I wanted to know if it can be moved to Friday.'],
    ['Cliente', 'Sono disponibile tutto il giorno.', 'I’m available all day.'],
    ['Cliente', 'Mi può richiamare al 347 22 18 90? Ripeto: 347 22 18 90.', 'Could you call me back on 347 22 18 90? I repeat: 347 22 18 90.'],
    ['Cliente', 'Grazie, arrivederci.', 'Thank you, goodbye.']
  ],
  reading: ['Messaggi ricevuti oggi. Ore 9:12, Marco Silvestri: chiede se il preventivo è pronto; richiamare entro le 18 al numero 333 410 2271. Ore 11:40, signora Ferri: l’ordine è arrivato ma manca una sedia; vuole sapere quando arriva. Ore 15:05, numero privato: nessun messaggio.', 'What does Mrs Ferri want to know, and by when should Marco Silvestri be called back?', 'When the missing chair will arrive; by 6 p.m.'],
  listening: ['Ciao Chiara, sono Teo. Stasera la cena è spostata alle nove perché Luca arriva tardi. Fatti sentire!', 'Listen. Who is calling, what has changed, and why?', 'Teo; dinner has been moved to nine because Luca is arriving late.'],
  speaking: 'Leave a voicemail (record yourself): say who you are, why you are calling, one question, when you are available and your number repeated twice.',
  writing: ['Write the text of a voicemail to a language school asking about a course, then a short note summarising a message you received.', 'Buongiorno, sono Pedro Alves. Volevo sapere se c’è ancora posto nel corso di italiano A2 del martedì sera e quanto costa. Mi può richiamare al 349 55 66 70? Sono disponibile dopo le cinque. Grazie, arrivederci.', 'Check: the four parts (who, why, request, how to reach you), volevo for politeness, the number in groups, and a closing.'],
  corrections: [
    ['Voglio sapere il prezzo. Chiamami!', 'Volevo sapere il prezzo. Mi può richiamare?', 'Volevo and a question sound polite on a voicemail to a business.'],
    ['Mi può chiamare indietro?', 'Mi può richiamare?', 'Italian uses richiamare, not chiamare indietro.']
  ],
  questions: [
    ['Who is calling the office?', ['Laura Bassi', 'Marco Silvestri', 'Mrs Ferri'], 0, 'Sono Laura Bassi.'],
    ['Why can’t she keep the appointment?', ['She can’t on Thursday', 'She is ill', 'She is abroad'], 0, 'Purtroppo giovedì non posso.'],
    ['What day does she ask for?', ['Wednesday', 'Friday', 'Monday'], 1, 'Spostarlo a venerdì.'],
    ['When is she available?', ['All day', 'Only in the morning', 'After six'], 0, 'Sono disponibile tutto il giorno.'],
    ['What is missing from Mrs Ferri’s order?', ['A table', 'A chair', 'A lamp'], 1, 'Manca una sedia.'],
    ['Listen. What time is dinner now?', ['Eight', 'Nine', 'Ten'], 1, 'La cena è spostata alle nove.', 'listen'],
    ['Which opening is polite for a business voicemail?', ['Volevo chiedere un’informazione.', 'Dammi un’informazione.', 'Voglio subito una risposta.'], 0, 'Volevo softens the request.'],
    ['Formal: “Could you call me back?”', ['Mi può richiamare?', 'Richiamami?', 'Mi richiamate tu?'], 0, 'Lei: mi può richiamare?'],
    ['What does fatti sentire mean?', ['Get in touch', 'Speak louder', 'Listen to me'], 0, 'Farsi sentire = to get in touch.'],
    ['Why repeat your phone number?', ['So it can be noted correctly', 'Because it is polite to talk longer', 'To fill time'], 0, 'Repeating numbers avoids mistakes.']
  ]
});

addedLessons.push({
  id: 155, level: 'A2', title: 'Write a short CV profile', emoji: '📄',
  objectives: ['Describe your education and work experience with the passato prossimo and da + time.', 'List skills and languages with livello and conoscenza.', 'Write a short personal profile for a CV.'],
  explanation: [
    'Nel curriculum (CV) c’è un breve profilo personale, poi le esperienze di lavoro, la formazione (studi), le lingue e le competenze. Per le esperienze concluse si usa il passato prossimo: Ho lavorato come cameriere dal 2019 al 2021. Per il lavoro attuale: Lavoro come… da due anni. Per le lingue: Inglese: livello B2; buona conoscenza del francese.',
    'An Italian CV usually has a short profile, esperienze professionali (most recent first), formazione (education), lingue (with CEFR levels) and competenze (skills). Use the passato prossimo for finished jobs (ho lavorato, mi sono occupato di…), present + da for your current job (lavoro qui da…), and noun phrases for skills: ottima conoscenza di Excel, capacità di lavorare in squadra.'
  ],
  pronunciation: ['Curriculum is said as in Latin: kur-REE-ku-lum. Competenze: kom-pe-TEN-tse. Formazione: for-ma-TSYO-ne.', 'Ho lavorato come magazziniere dal 2020 al 2023.'],
  words: [
    ['il curriculum', 'masculine', 'i curriculum', 'CV, résumé', 'Ho mandato il curriculum a tre aziende.', 'I sent my CV to three companies.'],
    ['l’esperienza', 'feminine', 'le esperienze', 'experience', 'Ho cinque anni di esperienza nella ristorazione.', 'I have five years of experience in catering.'],
    ['la formazione', 'feminine', 'le formazioni', 'education, training', 'Nella formazione scrivi il diploma.', 'Under education, write your diploma.'],
    ['la competenza', 'feminine', 'le competenze', 'skill, competence', 'Tra le mie competenze c’è la contabilità.', 'Accounting is among my skills.'],
    ['il diploma', 'masculine', 'i diplomi', 'diploma, school certificate', 'Ho il diploma di scuola superiore.', 'I have a secondary-school diploma.'],
    ['la laurea', 'feminine', 'le lauree', 'university degree', 'Ho una laurea in economia.', 'I have a degree in economics.']
  ],
  construction: 'Past job: Ho lavorato come + job + presso / per + company + dal… al… Current job: Lavoro come + job + da + time. Duties: Mi sono occupato/a di + noun / infinitive. Languages: [lingua]: livello B1 / madrelingua. Skills: buona / ottima conoscenza di + noun.',
  patterns: [['Dal 2021 lavoro come addetta alle vendite.', 'Since 2021 I have worked as a sales assistant.'], ['Mi sono occupato della gestione degli ordini.', 'I was responsible for managing orders.'], ['Arabo: madrelingua. Italiano: livello B1.', 'Arabic: native. Italian: level B1.']],
  verb: ['Occuparsi di · passato prossimo', 'mi sono occupato/a, ti sei occupato/a, si è occupato/a, ci siamo occupati/e…'],
  registers: [['Formal', 'Allego il mio curriculum e resto a disposizione per un colloquio.', 'I attach my CV and remain available for an interview.'], ['Informal', 'Mi aiuti a sistemare il CV? Domani lo mando.', 'Will you help me fix my CV? I’m sending it tomorrow.']],
  dialogue: [
    ['Consulente', 'Allora, vediamo il suo curriculum. Che esperienze ha?', 'So, let’s look at your CV. What experience do you have?'],
    ['Amina', 'Ho lavorato come cameriera a Tunisi per tre anni. In Italia lavoro in un supermercato da un anno.', 'I worked as a waitress in Tunis for three years. In Italy I’ve worked in a supermarket for a year.'],
    ['Consulente', 'Bene. Di che cosa si occupa al supermercato?', 'Good. What do you do at the supermarket?'],
    ['Amina', 'Mi occupo della cassa e del magazzino.', 'I handle the till and the stockroom.'],
    ['Consulente', 'E le lingue?', 'And languages?'],
    ['Amina', 'Arabo madrelingua, francese molto buono e italiano livello B1.', 'Native Arabic, very good French and Italian at B1.'],
    ['Consulente', 'Ottimo. Nel profilo scriva anche che sa lavorare in squadra.', 'Excellent. In the profile, also write that you can work in a team.']
  ],
  reading: ['Profilo: sono una persona precisa e organizzata, con quattro anni di esperienza nella logistica. Esperienze: da marzo 2022 lavoro come magazziniere presso Trasporti Rapidi, dove mi occupo del controllo delle merci. Dal 2019 al 2022 ho lavorato come corriere. Formazione: diploma tecnico. Lingue: rumeno madrelingua, italiano C1, inglese B1. Patente B.', 'What does he do in his current job, and what did he do before?', 'He checks goods as a warehouse worker; before that he was a courier.'],
  listening: ['Mi chiamo Rui e sono infermiere. Mi sono laureato a Lisbona nel 2018. Lavoro in un ospedale di Bologna da due anni.', 'Listen. What is Rui’s job, and how long has he worked in Bologna?', 'He is a nurse; for two years.'],
  speaking: 'Present yourself as in a job interview: your current or last job, one past experience, your education, and your languages with levels.',
  writing: ['Write a short CV profile (3–4 lines) and list two experiences with dates.', 'Profilo: sono una persona affidabile e puntuale, con esperienza nella ristorazione e nelle pulizie. Esperienze: dal 2023 lavoro come aiuto cuoco presso Trattoria Da Gino. Dal 2020 al 2022 ho lavorato come addetto alle pulizie presso un hotel di Rimini. Lingue: bengalese madrelingua, italiano B1, inglese B2.', 'Check: adjectives describing you, present + da for the current job, passato prossimo + dal… al… for past jobs, and language levels.'],
  corrections: [
    ['Lavoro come cuoco per due anni (e lavoro ancora lì).', 'Lavoro come cuoco da due anni.', 'For a job you still have, use present + da.'],
    ['Ho lavorato come un cameriere.', 'Ho lavorato come cameriere.', 'After come, the job name has no article.']
  ],
  questions: [
    ['Where did Amina work as a waitress?', ['In Tunis', 'In Milan', 'In Paris'], 0, 'A Tunisi per tre anni.'],
    ['How long has she worked in the supermarket?', ['Six months', 'One year', 'Three years'], 1, 'Da un anno.'],
    ['What does she handle at the supermarket?', ['The till and the stockroom', 'The bakery', 'Deliveries'], 0, 'Mi occupo della cassa e del magazzino.'],
    ['What is her Italian level?', ['A2', 'B1', 'C1'], 1, 'Italiano livello B1.'],
    ['Since when has the man in the reading worked as a warehouse worker?', ['2019', 'March 2022', '2018'], 1, 'Da marzo 2022.'],
    ['Listen. Where did Rui graduate?', ['Bologna', 'Lisbon', 'Porto'], 1, 'Mi sono laureato a Lisbona.', 'listen'],
    ['What does madrelingua mean?', ['Native speaker', 'Beginner', 'Translator'], 0, 'Madrelingua = mother tongue.'],
    ['Complete: Ho lavorato in banca ___ 2015 ___ 2019.', ['dal / al', 'da / a', 'per / per'], 0, 'Dal… al… for a period with years.'],
    ['Which section lists your studies?', ['Formazione', 'Competenze', 'Esperienze'], 0, 'Formazione = education.'],
    ['Complete: Mi sono ___ di marketing. (occuparsi, she)', ['occupata', 'occupato', 'occupati'], 0, 'Essere auxiliary: agrees with a female subject.']
  ]
});

addedLessons.push({
  id: 156, level: 'A2', title: 'Describe personality and relationships', emoji: '🤝',
  objectives: ['Describe personality with adjectives and their opposites.', 'Talk about relationships with andare d’accordo, conoscersi and litigare.', 'Use reciprocal verbs (ci conosciamo, si vedono).'],
  explanation: [
    'Per il carattere si usano aggettivi come simpatico, gentile, generoso, timido, testardo, allegro, e i loro contrari (antipatico, egoista, estroverso). Per le relazioni: andare d’accordo con qualcuno, litigare, fare pace, fidarsi di. I verbi reciproci usano ci, vi, si: Ci conosciamo da dieci anni, Si sentono ogni giorno, Vi vedete spesso?',
    'Personality adjectives agree with the person: è simpatica, sono testardi. Many have opposites with a prefix: simpatico / antipatico, paziente / impaziente. Relationship verbs: andare d’accordo con (get on with), litigare (argue), fare pace (make up), fidarsi di (trust). Reciprocal actions use the plural reflexive pronouns: ci, vi, si (ci vediamo, si sono conosciuti all’università).'
  ],
  pronunciation: ['Simpatico is stressed on pa: sim-PA-ti-ko. Testardo: te-STAR-do. Andiamo d’accordo: an-DYA-mo dak-KOR-do.', 'Mia sorella è testarda, ma andiamo molto d’accordo.'],
  words: [
    ['simpatico', 'adjective', 'simpatici', 'nice, likeable', 'Il nuovo collega è molto simpatico.', 'The new colleague is very nice.'],
    ['testardo', 'adjective', 'testardi', 'stubborn', 'Mio padre è testardo come un mulo.', 'My father is as stubborn as a mule.'],
    ['generoso', 'adjective', 'generosi', 'generous', 'Lei è generosa con tutti.', 'She is generous with everyone.'],
    ['litigare', 'verb', '—', 'to argue, quarrel', 'Litighiamo sempre per i soldi.', 'We always argue about money.'],
    ['fidarsi di', 'reflexive verb', '—', 'to trust', 'Mi fido di te.', 'I trust you.'],
    ['il rapporto', 'masculine', 'i rapporti', 'relationship', 'Ho un ottimo rapporto con mia suocera.', 'I have a great relationship with my mother-in-law.']
  ],
  construction: 'Description: essere + adjective (agreeing). Relationships: andare d’accordo con + person; litigare con / per; fidarsi di. Reciprocal: ci / vi / si + plural verb (ci conosciamo); passato prossimo with essere (ci siamo conosciuti). Contrast: è un po’ + adjective, però…',
  patterns: [['Ci siamo conosciuti a un matrimonio.', 'We met at a wedding.'], ['Non vado d’accordo con il mio coinquilino.', 'I don’t get on with my flatmate.'], ['È un po’ timida, però è molto divertente.', 'She’s a bit shy, but she’s really funny.']],
  verb: ['Conoscersi · reciprocal', 'ci conosciamo, vi conoscete, si conoscono · ci siamo conosciuti/e'],
  registers: [['Formal', 'Come si trova con i nuovi colleghi?', 'How are you getting on with your new colleagues?'], ['Informal', 'Vai d’accordo con la tua nuova coinquilina?', 'Do you get on with your new flatmate?']],
  dialogue: [
    ['Irene', 'Come vi siete conosciuti tu e Samir?', 'How did you and Samir meet?'],
    ['Olga', 'Ci siamo conosciuti a un corso di cucina, tre anni fa.', 'We met at a cooking class, three years ago.'],
    ['Irene', 'Che tipo è?', 'What’s he like?'],
    ['Olga', 'È generoso e molto paziente. Però è un po’ testardo!', 'He’s generous and very patient. But he’s a bit stubborn!'],
    ['Irene', 'Litigate mai?', 'Do you ever argue?'],
    ['Olga', 'A volte, per piccole cose, ma facciamo pace subito.', 'Sometimes, about little things, but we make up right away.'],
    ['Irene', 'Si vede che andate d’accordo!', 'You can see you get on well!']
  ],
  reading: ['Io e Giada siamo amiche dalle elementari. Siamo molto diverse: lei è estroversa e parla con tutti, io sono timida e preferisco ascoltare. Lei è disordinata, io sono precisa. Però ci capiamo con uno sguardo. Ci sentiamo quasi ogni giorno, anche se adesso lei vive a Berlino. Di lei mi fido completamente.', 'How are the two friends different, and how often do they talk?', 'Giada is outgoing and messy, the writer is shy and precise; they talk almost every day.'],
  listening: ['Con mio fratello non andavo d’accordo da piccolo: litigavamo sempre. Adesso invece ci vediamo ogni domenica e siamo molto amici.', 'Listen. How was the relationship before, and how is it now?', 'They argued all the time as children; now they see each other every Sunday and are good friends.'],
  speaking: 'Describe a person important to you: their personality (three adjectives, one negative), how you met, and how you get on.',
  writing: ['Write a short paragraph (60–80 words) about a friend or family member and your relationship.', 'Il mio migliore amico si chiama Diego. Ci siamo conosciuti all’università, a Madrid. È allegro e generoso, ma un po’ disordinato. Andiamo molto d’accordo perché abbiamo gli stessi interessi: il calcio e la musica. A volte litighiamo per politica, ma facciamo pace subito. Ci sentiamo ogni settimana.', 'Check: adjective agreement, a reciprocal verb in the passato prossimo (ci siamo conosciuti), andare d’accordo, and però / ma for contrast.'],
  corrections: [
    ['Ci abbiamo conosciuto nel 2019.', 'Ci siamo conosciuti nel 2019.', 'Reciprocal verbs take essere in the passato prossimo, and the participle agrees.'],
    ['Vado d’accordo a mia sorella.', 'Vado d’accordo con mia sorella.', 'Andare d’accordo takes con.']
  ],
  questions: [
    ['Where did Olga and Samir meet?', ['At a cooking class', 'At work', 'At university'], 0, 'A un corso di cucina.'],
    ['How long ago did they meet?', ['One year', 'Three years', 'Ten years'], 1, 'Tre anni fa.'],
    ['What is Samir’s negative trait?', ['He’s a bit stubborn', 'He’s lazy', 'He’s mean'], 0, 'È un po’ testardo.'],
    ['How does the writer describe herself?', ['Shy and precise', 'Outgoing and messy', 'Funny and lazy'], 0, 'Io sono timida… io sono precisa.'],
    ['Where does Giada live now?', ['Berlin', 'Rome', 'Paris'], 0, 'Adesso lei vive a Berlino.'],
    ['Listen. How often does he see his brother now?', ['Every Sunday', 'Every day', 'Once a month'], 0, 'Ci vediamo ogni domenica.', 'listen'],
    ['Opposite of simpatico:', ['antipatico', 'insimpatico', 'disimpatico'], 0, 'Simpatico / antipatico.'],
    ['Complete: Marco e Lia si ___ ogni giorno. (sentire)', ['sentono', 'sente', 'sentiamo'], 0, 'Reciprocal loro: si sentono.'],
    ['Complete: Mi ___ di te. (fidarsi)', ['fido', 'fida', 'fidi'], 0, 'Io: mi fido.'],
    ['Complete: Le mie sorelle sono molto ___. (generous)', ['generose', 'generosi', 'generosa'], 0, 'Feminine plural: generose.']
  ]
});

addedLessons.push({
  id: 157, level: 'A2', title: 'Give your opinion on films and books', emoji: '🎬',
  objectives: ['Give opinions with secondo me, per me and mi è piaciuto.', 'Describe a plot briefly in the present.', 'Agree and disagree politely.'],
  explanation: [
    'Per dare un’opinione si usa secondo me, per me, a mio parere, trovo che. Al passato: Il film mi è piaciuto / I libri mi sono piaciuti (piacere usa essere e concorda con la cosa che piace). La trama si racconta di solito al presente: Il film parla di una ragazza che… Per essere d’accordo: Sono d’accordo, Hai ragione. Per non esserlo: Non sono d’accordo, Secondo me invece…',
    'Opinions: secondo me, per me, a mio parere (in my opinion), trovo che + clause (I find that). In the past, piacere takes essere and agrees with the thing liked: Mi è piaciuta la storia, non mi sono piaciuti gli attori. Summarise plots in the present: Il libro racconta / parla di… Agree: Sono d’accordo. Disagree softly: Capisco, però secondo me…'
  ],
  pronunciation: ['Piaciuto: pya-CHU-to. Noioso has two o sounds: no-YO-zo. Emozionante: e-mo-tsyo-NAN-te.', 'Secondo me il film è emozionante, ma il finale non mi è piaciuto.'],
  words: [
    ['la trama', 'feminine', 'le trame', 'plot', 'La trama è un po’ complicata.', 'The plot is a bit complicated.'],
    ['il finale', 'masculine', 'i finali', 'ending', 'Il finale è stato una sorpresa.', 'The ending was a surprise.'],
    ['il protagonista', 'masculine', 'i protagonisti', 'main character', 'Il protagonista è un medico.', 'The main character is a doctor.'],
    ['noioso', 'adjective', 'noiosi', 'boring', 'Il secondo tempo è noioso.', 'The second half is boring.'],
    ['emozionante', 'adjective', 'emozionanti', 'moving, exciting', 'È un libro emozionante.', 'It’s a moving book.'],
    ['la recensione', 'feminine', 'le recensioni', 'review', 'Ho letto una recensione positiva.', 'I read a positive review.']
  ],
  construction: 'Opinion: Secondo me / Per me / A mio parere + clause. Past liking: mi è piaciuto (m. sing.), mi è piaciuta (f. sing.), mi sono piaciuti / piaciute (plural). Plot: Il film parla di / racconta + noun; present tense. Agree / disagree: Sono d’accordo / Non sono d’accordo, secondo me invece…',
  patterns: [['Il film parla di due fratelli che aprono un ristorante.', 'The film is about two brothers who open a restaurant.'], ['La musica mi è piaciuta moltissimo.', 'I really liked the music.'], ['Non sono d’accordo: secondo me è troppo lungo.', 'I disagree: I think it’s too long.']],
  verb: ['Piacere · passato prossimo', 'mi è piaciuto/a (one thing), mi sono piaciuti/e (several) · ti è piaciuto? gli / le è piaciuto?'],
  registers: [['Formal', 'Le è piaciuto lo spettacolo, signora?', 'Did you enjoy the show, madam?'], ['Informal', 'Allora, ti è piaciuto il film?', 'So, did you like the film?']],
  dialogue: [
    ['Marco', 'Allora, ti è piaciuto il film?', 'So, did you like the film?'],
    ['Lucia', 'Sì, moltissimo! La storia è emozionante e gli attori sono bravissimi.', 'Yes, a lot! The story is moving and the actors are excellent.'],
    ['Marco', 'Secondo me invece è troppo lungo. Due ore e mezza!', 'I think it’s too long, though. Two and a half hours!'],
    ['Lucia', 'È vero, è lungo, ma non è mai noioso.', 'True, it’s long, but it’s never boring.'],
    ['Marco', 'E il finale? A me non è piaciuto per niente.', 'And the ending? I didn’t like it at all.'],
    ['Lucia', 'Non sono d’accordo. Per me è il momento più bello del film.', 'I disagree. For me it’s the best moment in the film.'],
    ['Marco', 'Va bene, la prossima volta scegli tu!', 'All right, next time you choose!']
  ],
  reading: ['Recensione: “La casa sul lago” è il primo romanzo di Elena Sarti. Racconta la storia di Anna, una donna di quarant’anni che torna nel paese dove è cresciuta dopo la morte della madre. Lì scopre un segreto di famiglia. Secondo me la prima parte è un po’ lenta, ma dalla metà in poi il libro è molto emozionante. I personaggi sono credibili e il finale mi è piaciuto molto. Voto: 4 stelle su 5.', 'What is the novel about, and what is the reviewer’s criticism?', 'Anna returns to her home village after her mother’s death and discovers a family secret; the first part is a bit slow.'],
  listening: ['Ho visto la serie che mi hai consigliato. Gli attori mi sono piaciuti, ma la storia secondo me è troppo prevedibile.', 'Listen. What did the speaker like, and what is the criticism?', 'The actors; the story is too predictable.'],
  speaking: 'Talk about a film, series or book you saw or read recently: what it is about, what you liked and didn’t like, and a score out of five.',
  writing: ['Write a short review (70–90 words) of a film or book.', 'Ieri ho visto “Perfetti sconosciuti”, un film italiano del 2016. Parla di sette amici che, durante una cena, decidono di leggere ad alta voce tutti i messaggi dei loro telefoni. Secondo me l’idea è geniale e i dialoghi sono molto divertenti. Gli attori mi sono piaciuti tutti. Il finale però è un po’ strano. Voto: 4 su 5.', 'Check: a plot summary in the present, at least two opinion phrases, piacere in the past with agreement, and a final score.'],
  corrections: [
    ['Mi ha piaciuto il film.', 'Mi è piaciuto il film.', 'Piacere takes essere in the passato prossimo.'],
    ['Mi è piaciuto le canzoni.', 'Mi sono piaciute le canzoni.', 'With a plural feminine subject: sono piaciute.']
  ],
  questions: [
    ['What does Lucia think of the actors?', ['They’re excellent', 'They’re boring', 'She didn’t notice'], 0, 'Gli attori sono bravissimi.'],
    ['What is Marco’s criticism?', ['It’s too long', 'It’s too violent', 'It’s too short'], 0, 'Secondo me invece è troppo lungo.'],
    ['How long is the film?', ['Two hours', 'Two and a half hours', 'Three hours'], 1, 'Due ore e mezza.'],
    ['Why does Anna go back to her village?', ['Her mother died', 'She got married', 'She lost her job'], 0, 'Dopo la morte della madre.'],
    ['How many stars does the reviewer give?', ['Three', 'Four', 'Five'], 1, 'Voto: 4 stelle su 5.'],
    ['Listen. What is wrong with the story, according to the speaker?', ['Too predictable', 'Too sad', 'Too complicated'], 0, 'Troppo prevedibile.', 'listen'],
    ['Complete: La canzone mi è ___. (piacere)', ['piaciuta', 'piaciuto', 'piaciute'], 0, 'Feminine singular: piaciuta.'],
    ['Which phrase introduces an opinion?', ['Secondo me', 'Mentre', 'Fino a'], 0, 'Secondo me = in my opinion.'],
    ['Disagree politely:', ['Non sono d’accordo, secondo me…', 'Hai torto e basta.', 'Sei stupido.'], 0, 'Polite disagreement with a reason.'],
    ['What does noioso mean?', ['Boring', 'Noisy', 'New'], 0, 'Noioso = boring.']
  ]
});

addedLessons.push({
  id: 158, level: 'A2', title: 'Recycling and the environment at home', emoji: '♻️',
  objectives: ['Understand the raccolta differenziata (separate waste collection).', 'Say where things go with va / vanno + in.', 'Talk about small eco-friendly habits with bisogna and si deve.'],
  explanation: [
    'In Italia la raccolta differenziata divide i rifiuti in carta, plastica (spesso con metallo), vetro, organico (umido) e indifferenziato (secco). Per dire dove va una cosa: La bottiglia di vetro va nel vetro, I giornali vanno nella carta. Per le regole si usa bisogna + infinito o si deve: Bisogna lavare i barattoli, Non si deve buttare l’olio nel lavandino.',
    'Italian towns separate waste: carta (paper), plastica e metalli, vetro (glass), organico / umido (food waste) and indifferenziato / secco (general waste). Collection days vary by comune. Say where things go with andare in: va nell’organico, vanno nella plastica. Rules: bisogna + infinitive (it’s necessary to), si deve / non si deve + infinitive. Habits: spegnere la luce, risparmiare acqua.'
  ],
  pronunciation: ['Differenziata: dif-fe-ren-TSYA-ta. Rifiuti: ri-FYU-ti. Vetro has an open e: VE-tro.', 'La plastica va nel sacco giallo, il vetro nella campana verde.'],
  words: [
    ['i rifiuti', 'masculine plural', 'i rifiuti', 'waste, rubbish', 'Porto fuori i rifiuti la sera.', 'I take the rubbish out in the evening.'],
    ['il vetro', 'masculine', 'i vetri', 'glass', 'Il vetro si raccoglie il giovedì.', 'Glass is collected on Thursdays.'],
    ['l’organico', 'masculine', '—', 'food waste, organic waste', 'Le bucce vanno nell’organico.', 'Peelings go in the food waste.'],
    ['il cassonetto', 'masculine', 'i cassonetti', 'large street bin', 'Il cassonetto della carta è pieno.', 'The paper bin is full.'],
    ['risparmiare', 'verb', '—', 'to save', 'Bisogna risparmiare acqua d’estate.', 'You need to save water in summer.'],
    ['buttare', 'verb', '—', 'to throw away', 'Non buttare le pile nella plastica!', 'Don’t throw batteries in the plastic!']
  ],
  construction: 'Where: [thing] va in + article + bin (va nel vetro); plural: vanno. Rules: Bisogna + infinitive; Si deve / Non si deve + infinitive. Collection: Il / La + type + si raccoglie + il + day. Advice: È meglio + infinitive.',
  patterns: [['Le lattine vanno con la plastica.', 'Cans go with the plastic.'], ['Bisogna sciacquare i barattoli prima di buttarli.', 'You need to rinse jars before throwing them away.'], ['Non si deve lasciare la spazzatura fuori dal cassonetto.', 'You mustn’t leave rubbish outside the bin.']],
  verb: ['Buttare · present and imperative', 'butto, butti, butta, buttiamo, buttate, buttano · non buttare! (tu) · non butti! (Lei)'],
  registers: [['Formal', 'Scusi, sa in che giorno si raccoglie la carta?', 'Excuse me, do you know which day paper is collected?'], ['Informal', 'Dove butto il cartone della pizza?', 'Where do I throw the pizza box?']],
  dialogue: [
    ['Nuovo inquilino', 'Scusi, sono appena arrivato. Come funziona la raccolta differenziata qui?', 'Excuse me, I’ve just moved in. How does recycling work here?'],
    ['Vicina', 'Allora: la carta va nel sacco blu, la plastica e le lattine in quello giallo.', 'So: paper goes in the blue bag, plastic and cans in the yellow one.'],
    ['Nuovo inquilino', 'E il vetro?', 'And glass?'],
    ['Vicina', 'Il vetro va nella campana verde all’angolo. Non si mette nei sacchi.', 'Glass goes in the green bell bin on the corner. You don’t put it in bags.'],
    ['Nuovo inquilino', 'E gli avanzi di cibo?', 'And food leftovers?'],
    ['Vicina', 'Vanno nell’organico, nel bidoncino marrone. Si raccoglie il lunedì e il giovedì.', 'They go in the food waste, in the small brown bin. It’s collected on Mondays and Thursdays.'],
    ['Nuovo inquilino', 'Grazie mille, è stata gentilissima!', 'Thank you so much, you’ve been very kind!']
  ],
  reading: ['Comune di Novara – Calendario raccolta. Lunedì: organico. Martedì: carta e cartone. Mercoledì: plastica e metalli. Giovedì: organico. Venerdì: indifferenziato. I sacchi si espongono la sera prima, dopo le 20. Il vetro si porta nelle campane stradali. Pile e farmaci scaduti vanno negli appositi contenitori nei negozi e nelle farmacie. Chi non rispetta le regole può ricevere una multa.', 'When should bags be put out, and where do expired medicines go?', 'The evening before, after 8 p.m.; in special containers in pharmacies (and shops).'],
  listening: ['Il cartone della pizza, se è sporco di olio, non va nella carta: va nell’indifferenziato.', 'Listen. Where does a greasy pizza box go?', 'In the general waste (indifferenziato), not the paper.'],
  speaking: 'Explain to a new flatmate how to separate the rubbish in your home and give two eco-friendly tips with bisogna.',
  writing: ['Write a short note for your flatmates with the recycling rules and collection days.', 'Ragazzi, ecco le regole! La carta va nel sacco blu (martedì), la plastica e le lattine nel sacco giallo (mercoledì). L’organico va nel bidoncino marrone (lunedì e giovedì). Il vetro si porta nella campana in piazza. Bisogna portare fuori i sacchi la sera prima. Non buttate le pile nei sacchi!', 'Check: va / vanno + in + article, collection days, bisogna + infinitive, and a negative voi imperative.'],
  corrections: [
    ['Le bottiglie va nel vetro.', 'Le bottiglie vanno nel vetro.', 'Plural subject: vanno.'],
    ['Bisogna di lavare i barattoli.', 'Bisogna lavare i barattoli.', 'Bisogna takes the infinitive directly, with no di.']
  ],
  questions: [
    ['What colour is the paper bag in the dialogue?', ['Blue', 'Yellow', 'Brown'], 0, 'La carta va nel sacco blu.'],
    ['Where does glass go?', ['In the green bell bin on the corner', 'In the yellow bag', 'In the brown bin'], 0, 'Nella campana verde all’angolo.'],
    ['When is food waste collected?', ['Monday and Thursday', 'Tuesday only', 'Every day'], 0, 'Il lunedì e il giovedì.'],
    ['In Novara, when is plastic collected?', ['Tuesday', 'Wednesday', 'Friday'], 1, 'Mercoledì: plastica e metalli.'],
    ['What can happen if you don’t follow the rules?', ['You can get a fine', 'Nothing', 'You lose your flat'], 0, 'Può ricevere una multa.'],
    ['Listen. Where does a greasy pizza box go?', ['Paper', 'General waste', 'Food waste'], 1, 'Va nell’indifferenziato.', 'listen'],
    ['Complete: I giornali ___ nella carta.', ['vanno', 'va', 'andiamo'], 0, 'Plural: vanno.'],
    ['Complete: ___ spegnere la luce quando esci.', ['Bisogna', 'Bisogna di', 'Si bisogna'], 0, 'Bisogna + infinitive.'],
    ['What is l’organico?', ['Food waste', 'Glass', 'Paper'], 0, 'Organico / umido = food waste.'],
    ['Informal: “Don’t throw the batteries away!”', ['Non buttare le pile!', 'Non butti le pile!', 'Non buttate pile tu!'], 0, 'Negative tu imperative: non + infinitive.']
  ]
});

addedLessons.push({
  id: 159, level: 'A2', title: 'Get a document at the town hall', emoji: '🏛️',
  objectives: ['Ask which office handles a document and what you need to bring.', 'Understand opening hours, appointments and requirements.', 'Use bisogna, serve / servono and è necessario.'],
  explanation: [
    'Per i documenti (residenza, carta d’identità, certificati) si va in Comune, spesso all’Ufficio Anagrafe. Molti uffici ricevono solo su appuntamento, che si prende online o per telefono. Per chiedere cosa portare: Che documenti servono? Si risponde con Serve il passaporto, Servono due foto, È necessario portare il contratto d’affitto. La marca da bollo è una tassa che si compra in tabaccheria.',
    'Town-hall services are run by il Comune; residence and ID cards are handled by l’Ufficio Anagrafe. Many offices work su appuntamento (by appointment). Requirements: serve + singular, servono + plural, è necessario + infinitive, bisogna + infinitive. A marca da bollo is a revenue stamp bought at a tabaccheria and attached to some applications.'
  ],
  pronunciation: ['Anagrafe is stressed on the first a after n: a-NA-gra-fe. Residenza: re-si-DEN-tsa. Marca da bollo: MAR-ka da BOL-lo.', 'Scusi, per la carta d’identità serve l’appuntamento?'],
  words: [
    ['il Comune', 'masculine', 'i Comuni', 'town hall, municipality', 'Il Comune è aperto la mattina.', 'The town hall is open in the morning.'],
    ['l’anagrafe', 'feminine', 'le anagrafi', 'registry office', 'All’anagrafe c’è sempre la fila.', 'There’s always a queue at the registry office.'],
    ['la residenza', 'feminine', 'le residenze', 'official residence', 'Ho chiesto la residenza a Bologna.', 'I applied for residence in Bologna.'],
    ['la carta d’identità', 'feminine', 'le carte d’identità', 'identity card', 'La carta d’identità elettronica arriva per posta.', 'The electronic ID card arrives by post.'],
    ['la marca da bollo', 'feminine', 'le marche da bollo', 'revenue stamp', 'Serve una marca da bollo da 16 euro.', 'You need a 16-euro revenue stamp.'],
    ['lo sportello', 'masculine', 'gli sportelli', 'service counter', 'Vada allo sportello 4.', 'Go to counter 4.']
  ],
  construction: 'Which office: A quale ufficio devo andare per + noun? Requirements: Serve + singular / Servono + plural / È necessario + infinitive / Bisogna + infinitive. Appointment: Si riceve solo su appuntamento; Si prenota online. Timing: Quanto tempo ci vuole?',
  patterns: [['Per la residenza servono il passaporto e il contratto d’affitto.', 'For residence you need your passport and rental contract.'], ['È necessario prenotare online.', 'You need to book online.'], ['Quanto tempo ci vuole per avere la carta?', 'How long does it take to get the card?']],
  verb: ['Servire (to be needed) · present', 'serve (singular), servono (plural) · mi serve, ti servono…'],
  registers: [['Formal', 'Buongiorno, vorrei sapere quali documenti servono per la residenza.', 'Good morning, I’d like to know which documents are needed for residence.'], ['Informal', 'Sai se in Comune bisogna prendere appuntamento?', 'Do you know if you need an appointment at the town hall?']],
  dialogue: [
    ['Cittadino', 'Buongiorno, vorrei fare la carta d’identità. È questo l’ufficio giusto?', 'Good morning, I’d like to get an identity card. Is this the right office?'],
    ['Impiegata', 'Sì, è l’Anagrafe. Ha l’appuntamento?', 'Yes, this is the registry office. Do you have an appointment?'],
    ['Cittadino', 'No, non sapevo che serviva.', 'No, I didn’t know I needed one.'],
    ['Impiegata', 'Per la carta d’identità bisogna prenotare online, sul sito del Comune.', 'For an ID card you need to book online, on the town hall website.'],
    ['Cittadino', 'D’accordo. E che cosa devo portare?', 'All right. And what do I need to bring?'],
    ['Impiegata', 'Servono una foto recente, il vecchio documento e il codice fiscale. Si paga con il bancomat.', 'You need a recent photo, your old document and your tax code. You pay by card.'],
    ['Cittadino', 'Perfetto, prenoto subito. Grazie.', 'Perfect, I’ll book right away. Thank you.']
  ],
  reading: ['Comune di Parma – Cambio di residenza. Chi si trasferisce a Parma deve comunicarlo entro 20 giorni. La domanda si presenta online o allo sportello, su appuntamento. Servono: un documento d’identità, il codice fiscale e il contratto d’affitto o di acquisto della casa. Dopo la domanda, un vigile urbano viene a controllare l’indirizzo. La residenza è confermata entro 45 giorni.', 'Within how many days must you report the move, and who checks the address?', 'Within 20 days; a local police officer (vigile urbano).'],
  listening: ['Per il certificato di nascita non serve l’appuntamento. Venga allo sportello 3 dal lunedì al venerdì, dalle nove alle dodici.', 'Listen. Do you need an appointment for a birth certificate? When can you go?', 'No; Monday to Friday, 9 to 12, at counter 3.'],
  speaking: 'At the town hall (role-play): ask which office handles residence, what documents you need, whether an appointment is required and how long it takes.',
  writing: ['Write an email to the town hall asking for information about changing your residence.', 'Gentile Ufficio Anagrafe, mi sono trasferita a Parma il mese scorso e vorrei chiedere il cambio di residenza. Quali documenti servono? È necessario prendere un appuntamento? Grazie per l’attenzione. Cordiali saluti, Lena Fischer.', 'Check: formal opening, the situation (mi sono trasferita…), two clear questions with servono / è necessario, and a formal closing.'],
  corrections: [
    ['Serve due foto.', 'Servono due foto.', 'Plural items take servono.'],
    ['È necessario di prenotare.', 'È necessario prenotare.', 'È necessario takes the infinitive directly.']
  ],
  questions: [
    ['What document does the citizen want?', ['An identity card', 'A passport', 'A driving licence'], 0, 'Vorrei fare la carta d’identità.'],
    ['How do you book for an ID card?', ['Online on the town hall website', 'By phone only', 'At the counter'], 0, 'Bisogna prenotare online, sul sito del Comune.'],
    ['Which of these is NOT in the list of things to bring?', ['A recent photo', 'A rental contract', 'The old document'], 1, 'Photo, old document and tax code are needed.'],
    ['How do you pay?', ['By card', 'In cash only', 'With a revenue stamp'], 0, 'Si paga con il bancomat.'],
    ['Within how many days is residence confirmed?', ['20', '30', '45'], 2, 'Entro 45 giorni.'],
    ['Listen. Which counter handles birth certificates?', ['Counter 1', 'Counter 3', 'Counter 4'], 1, 'Venga allo sportello 3.', 'listen'],
    ['Complete: Per la domanda ___ il contratto d’affitto.', ['serve', 'servono', 'servi'], 0, 'Singular: serve.'],
    ['Where do you buy a marca da bollo?', ['At a tabaccheria', 'At the bank', 'At the post office only'], 0, 'Si compra in tabaccheria.'],
    ['What does su appuntamento mean?', ['By appointment', 'Without waiting', 'Online only'], 0, 'Su appuntamento = by appointment.'],
    ['Which office handles residence?', ['L’Anagrafe', 'La Questura', 'La Posta'], 0, 'L’Ufficio Anagrafe.']
  ]
});

addedLessons.push({
  id: 160, level: 'A2', title: 'Rent a car and fill up', emoji: '🚗',
  objectives: ['Rent a car: ask about prices, insurance and fuel policy.', 'Understand instructions at a petrol station.', 'Use the future and conditional in practical requests.'],
  explanation: [
    'Al noleggio auto chiedi: Vorrei noleggiare una macchina per tre giorni. Ti chiederanno la patente e la carta di credito per il deposito. Chiedi se l’assicurazione è inclusa e come funziona il carburante: pieno/pieno significa che la ritiri con il serbatoio pieno e la restituisci piena. Al distributore puoi scegliere self-service o servito; benzina e gasolio (diesel) sono carburanti diversi.',
    'Car hire: noleggiare (to rent), il noleggio (rental), la patente (driving licence), il deposito / la cauzione (deposit), l’assicurazione (insurance), il chilometraggio illimitato (unlimited mileage). Fuel policy pieno/pieno = full-to-full. At the pump: benzina (petrol), gasolio / diesel, self (you serve yourself) or servito (attendant, more expensive). Watch for ZTL (limited traffic zones) in city centres.'
  ],
  pronunciation: ['Noleggiare has long gg: no-led-JA-re. Gasolio: ga-ZO-lyo. Assicurazione: as-si-ku-ra-TSYO-ne.', 'Vorrei noleggiare una macchina piccola per tre giorni.'],
  words: [
    ['la patente', 'feminine', 'le patenti', 'driving licence', 'Mi fa vedere la patente, per favore?', 'Can I see your driving licence, please?'],
    ['noleggiare', 'verb', '—', 'to rent, hire', 'Abbiamo noleggiato una macchina all’aeroporto.', 'We rented a car at the airport.'],
    ['l’assicurazione', 'feminine', 'le assicurazioni', 'insurance', 'L’assicurazione completa costa di più.', 'Full insurance costs more.'],
    ['il serbatoio', 'masculine', 'i serbatoi', 'fuel tank', 'Il serbatoio è quasi vuoto.', 'The tank is almost empty.'],
    ['il distributore', 'masculine', 'i distributori', 'petrol station', 'C’è un distributore all’uscita dell’autostrada.', 'There’s a petrol station at the motorway exit.'],
    ['la ZTL', 'feminine', 'le ZTL', 'limited traffic zone', 'Non entrare nella ZTL: arriva la multa!', 'Don’t enter the ZTL: you’ll get a fine!']
  ],
  construction: 'Vorrei noleggiare + vehicle + per + time. È inclusa l’assicurazione? Il chilometraggio è illimitato? Fuel: Devo restituirla con il pieno? At the pump: Il pieno, per favore / Venti euro di benzina. Return: La riporterò domenica alle sei.',
  patterns: [['Venti euro di gasolio, per favore.', 'Twenty euros of diesel, please.'], ['Devo restituirla con il serbatoio pieno?', 'Do I have to return it with a full tank?'], ['La riporterò all’aeroporto lunedì mattina.', 'I’ll bring it back to the airport on Monday morning.']],
  verb: ['Restituire · present and future', 'restituisco, restituisci, restituisce… · restituirò, restituirai, restituirà…'],
  registers: [['Formal', 'Potrebbe spiegarmi come funziona il deposito?', 'Could you explain how the deposit works?'], ['Informal', 'Facciamo benzina prima di partire?', 'Shall we get petrol before we leave?']],
  dialogue: [
    ['Impiegato', 'Buongiorno. Ha una prenotazione?', 'Good morning. Do you have a booking?'],
    ['Cliente', 'No. Vorrei noleggiare una macchina piccola per tre giorni.', 'No. I’d like to rent a small car for three days.'],
    ['Impiegato', 'Abbiamo una Panda a quaranta euro al giorno. Mi servono la patente e una carta di credito per il deposito.', 'We have a Panda at forty euros a day. I need your licence and a credit card for the deposit.'],
    ['Cliente', 'L’assicurazione è inclusa?', 'Is insurance included?'],
    ['Impiegato', 'Quella base sì. Quella completa costa dodici euro in più al giorno.', 'The basic one is. Full cover costs twelve euros more per day.'],
    ['Cliente', 'E il carburante?', 'And the fuel?'],
    ['Impiegato', 'Pieno/pieno: la ritira con il pieno e la riporta con il pieno. Attenzione alle ZTL in centro!', 'Full-to-full: you collect it full and bring it back full. Watch out for the ZTLs in the centre!']
  ],
  reading: ['Al distributore: le colonnine self-service sono aperte 24 ore su 24 e accettano carte e contanti. Scegli il numero della pompa, inserisci la carta o i soldi e poi scegli il carburante: verde per la benzina, nero o giallo per il gasolio. Attenzione: se metti la benzina in una macchina diesel, il motore si può rompere. Il servizio con l’addetto costa circa 20 centesimi in più al litro.', 'What colour is the petrol nozzle, and how much more does attended service cost?', 'Green; about 20 cents more per litre.'],
  listening: ['La macchina va restituita domenica entro le diciotto, con il pieno. Se arriva in ritardo, paga un giorno in più.', 'Listen. When must the car be returned, and what happens if you are late?', 'By 6 p.m. on Sunday with a full tank; you pay an extra day.'],
  speaking: 'At a car-rental desk (role-play): ask for a car for a weekend, ask about insurance and fuel, and say when you will return it.',
  writing: ['Write a message to a friend explaining the car-rental arrangements for your trip.', 'Ciao Ali! Ho noleggiato una macchina per il weekend: una Fiat 500 a 45 euro al giorno, assicurazione base inclusa. La ritiriamo venerdì alle 10 all’aeroporto e la riporteremo domenica entro le 18, con il pieno. Porta la patente!', 'Check: passato prossimo for what you have done (ho noleggiato), future for plans (la riporteremo), prices and times, and a reminder.'],
  corrections: [
    ['Vorrei affittare una macchina per tre giorni.', 'Vorrei noleggiare una macchina per tre giorni.', 'For short-term car hire, Italians say noleggiare; affittare is mostly for homes.'],
    ['Dieci euro della benzina, per favore.', 'Dieci euro di benzina, per favore.', 'Quantities take di without an article.']
  ],
  questions: [
    ['How long does the customer want the car for?', ['One day', 'Three days', 'A week'], 1, 'Per tre giorni.'],
    ['How much does the Panda cost per day?', ['€30', '€40', '€52'], 1, 'Quaranta euro al giorno.'],
    ['How much extra is full insurance per day?', ['€10', '€12', '€20'], 1, 'Dodici euro in più al giorno.'],
    ['What does pieno/pieno mean?', ['Collect it full, return it full', 'Pay for fuel in advance', 'Fuel is free'], 0, 'La ritira con il pieno e la riporta con il pieno.'],
    ['What colour is diesel at the pump, according to the text?', ['Green', 'Black or yellow', 'Red'], 1, 'Nero o giallo per il gasolio.'],
    ['Listen. What time must the car be returned on Sunday?', ['By 10 a.m.', 'By 6 p.m.', 'By midnight'], 1, 'Entro le diciotto.', 'listen'],
    ['What is la patente?', ['Driving licence', 'Petrol station', 'Car key'], 0, 'Patente = driving licence.'],
    ['Complete: Domenica la ___ con il pieno. (riportare, io, future)', ['riporterò', 'riporto stato', 'riportavo'], 0, 'Future io: riporterò.'],
    ['What is a ZTL?', ['A limited traffic zone', 'A toll road', 'A car park'], 0, 'Zona a traffico limitato.'],
    ['Ask for twenty euros of petrol.', ['Venti euro di benzina, per favore.', 'Venti euro della benzina.', 'Benzina per venti, grazie euro.'], 0, 'Amount + di + fuel.']
  ]
});

addedLessons.push({
  id: 161, level: 'A2', title: 'Report a lost wallet', emoji: '👛',
  objectives: ['Report a loss or theft and describe the item.', 'Tell what happened with imperfetto and passato prossimo.', 'Understand what to do: block cards, make a report (denuncia).'],
  explanation: [
    'Se perdi il portafoglio o te lo rubano, prima blocchi le carte chiamando la banca, poi fai la denuncia ai Carabinieri o alla Polizia. Devi spiegare quando e dove è successo: Ero sull’autobus e quando sono sceso non avevo più il portafoglio. Descrivi l’oggetto: È di pelle marrone, dentro c’erano la carta d’identità e due carte. Il numero di emergenza è il 112.',
    'Losing something vs theft: ho perso il portafoglio / mi hanno rubato il portafoglio. First block your cards (bloccare le carte), then file a report (fare la denuncia) at the Carabinieri or Polizia — you need it to replace documents. Narrate with imperfetto for the situation (ero in metro, c’era tanta gente) and passato prossimo for events (mi sono accorto, ho chiamato). 112 is the single emergency number.'
  ],
  pronunciation: ['Denuncia: de-NUN-cha. Carabinieri: ka-ra-bi-NYE-ri. Portafoglio uses gli: por-ta-FOL-lyo.', 'Mi hanno rubato il portafoglio in metro. Vorrei fare la denuncia.'],
  words: [
    ['il portafoglio', 'masculine', 'i portafogli', 'wallet', 'Il portafoglio era nella tasca della giacca.', 'The wallet was in my jacket pocket.'],
    ['la denuncia', 'feminine', 'le denunce', 'police report', 'Per il nuovo documento serve la denuncia.', 'You need the police report for the new document.'],
    ['rubare', 'verb', '—', 'to steal', 'Mi hanno rubato il telefono.', 'Someone stole my phone.'],
    ['accorgersi', 'reflexive verb', '—', 'to notice, realise', 'Mi sono accorta del furto a casa.', 'I noticed the theft at home.'],
    ['bloccare', 'verb', '—', 'to block, cancel', 'Ho bloccato subito le carte.', 'I blocked my cards straight away.'],
    ['la pelle', 'feminine', 'le pelli', 'leather; skin', 'È un portafoglio di pelle nera.', 'It’s a black leather wallet.']
  ],
  construction: 'Loss / theft: Ho perso + item / Mi hanno rubato + item. Situation (imperfetto): Ero…, c’era…, stavo… Events (passato prossimo): Mi sono accorto/a…, ho chiamato… Description: È di + material + colour; Dentro c’erano + items. Request: Vorrei fare la denuncia.',
  patterns: [['Quando mi sono accorto, era troppo tardi.', 'By the time I noticed, it was too late.'], ['Dentro c’erano la patente e cinquanta euro.', 'Inside were my driving licence and fifty euros.'], ['Ho chiamato la banca per bloccare la carta.', 'I called the bank to block the card.']],
  verb: ['Accorgersi · passato prossimo', 'mi sono accorto/a, ti sei accorto/a, si è accorto/a… (irregular participle: accorto)'],
  registers: [['Formal', 'Buongiorno, vorrei denunciare il furto del mio portafoglio.', 'Good morning, I’d like to report the theft of my wallet.'], ['Informal', 'Non trovo più il portafoglio! L’hai visto?', 'I can’t find my wallet! Have you seen it?']],
  dialogue: [
    ['Carabiniere', 'Buongiorno. Mi dica.', 'Good morning. How can I help?'],
    ['Turista', 'Vorrei fare una denuncia. Mi hanno rubato il portafoglio.', 'I’d like to make a report. My wallet has been stolen.'],
    ['Carabiniere', 'Quando e dove è successo?', 'When and where did it happen?'],
    ['Turista', 'Stamattina verso le dieci. Ero sull’autobus 40, c’era tantissima gente. Quando sono sceso, la borsa era aperta.', 'This morning around ten. I was on bus 40 and it was very crowded. When I got off, my bag was open.'],
    ['Carabiniere', 'Com’è il portafoglio? Cosa c’era dentro?', 'What’s the wallet like? What was inside?'],
    ['Turista', 'È di pelle rossa. Dentro c’erano il passaporto, due carte e circa ottanta euro. Le carte le ho già bloccate.', 'It’s red leather. Inside were my passport, two cards and about eighty euros. I’ve already blocked the cards.'],
    ['Carabiniere', 'Bene. Compiliamo il verbale. Con la copia della denuncia può andare al consolato per il passaporto.', 'Good. Let’s fill in the report. With a copy of the report you can go to the consulate for your passport.']
  ],
  reading: ['Cosa fare se perdi i documenti: 1. Blocca subito carte di credito e bancomat chiamando il numero verde della tua banca. 2. Fai la denuncia presso una stazione dei Carabinieri o un commissariato di Polizia: è gratuita. 3. Con la denuncia puoi chiedere una nuova carta d’identità in Comune. 4. Se sei straniero, contatta il tuo consolato per il passaporto. In caso di pericolo, chiama il 112.', 'What do you need in order to request a new ID card, and whom should foreign visitors contact for a passport?', 'The police report (denuncia); their consulate.'],
  listening: ['Stavo pagando alla cassa del supermercato quando mi sono accorta che il telefono non c’era più. Forse l’ho lasciato sul bancone del bar.', 'Listen. When did she notice the phone was missing, and where might she have left it?', 'While paying at the supermarket till; on the bar counter.'],
  speaking: 'At the police station (role-play): say what was lost or stolen, when and where, describe the item and its contents, and what you have already done.',
  writing: ['Write a short statement for a police report about a lost bag.', 'Il giorno 12 maggio, verso le 18, ero alla stazione Centrale di Milano. Aspettavo il treno e c’era molta confusione. Quando sono salita sul treno, mi sono accorta che non avevo più la borsa. È una borsa di tela blu. Dentro c’erano il portafoglio, le chiavi di casa e gli occhiali. Ho già bloccato la carta di credito.', 'Check: date, time and place; imperfetto for the situation; passato prossimo for events; a description with di + material; what you already did.'],
  corrections: [
    ['Hanno rubato a me il portafoglio.', 'Mi hanno rubato il portafoglio.', 'Use the indirect pronoun mi before the verb.'],
    ['Quando sono sceso, ho avuto la borsa aperta.', 'Quando sono sceso, la borsa era aperta.', 'A state or description in the past uses the imperfetto.']
  ],
  questions: [
    ['Where was the tourist robbed?', ['On a bus', 'In a museum', 'At the station'], 0, 'Ero sull’autobus 40.'],
    ['What colour is the wallet?', ['Red', 'Black', 'Brown'], 0, 'È di pelle rossa.'],
    ['How much money was inside?', ['About €50', 'About €80', 'About €100'], 1, 'Circa ottanta euro.'],
    ['What has the tourist already done?', ['Blocked the cards', 'Called the consulate', 'Got a new passport'], 0, 'Le carte le ho già bloccate.'],
    ['Is making a police report free, according to the guide?', ['Yes', 'No, it costs €16', 'Only for residents'], 0, 'È gratuita.'],
    ['Listen. What did she lose?', ['Her phone', 'Her wallet', 'Her keys'], 0, 'Il telefono non c’era più.', 'listen'],
    ['What is the single emergency number in Italy?', ['112', '911', '999'], 0, 'Chiama il 112.'],
    ['Complete: Mi ___ del furto a casa. (accorgersi, io, f.)', ['sono accorta', 'ho accorto', 'sono accorgiuta'], 0, 'Essere auxiliary; participle accorto/a.'],
    ['Choose the background description:', ['C’era tanta gente.', 'C’è stata tanta gente un’ora.', 'Ha avuto tanta gente.'], 0, 'Imperfetto for the situation.'],
    ['What is la denuncia?', ['A police report', 'A fine', 'A receipt'], 0, 'Denuncia = official report.']
  ]
});

addedLessons.push({
  id: 162, level: 'A2', title: 'Get help with a phone or internet problem', emoji: '📱',
  objectives: ['Describe a technical problem with a phone, computer or internet connection.', 'Follow simple step-by-step instructions.', 'Use stare + gerundio and non… più for problems.'],
  explanation: [
    'Per un problema tecnico descrivi cosa succede: Il telefono non si accende più, Internet non funziona da stamattina, Lo schermo è rotto. Con stare + gerundio dici cosa stai facendo in questo momento: Sto provando a riavviare. Il tecnico ti darà istruzioni: Spenga il router e lo riaccenda, Controlli che il cavo sia collegato… Per dire che una cosa prima funzionava e adesso no: non… più.',
    'Describe the issue: non si accende (won’t turn on), si blocca (freezes), non si connette (won’t connect), la batteria si scarica subito (drains fast). Use stare + gerund for what is happening now (sta caricando, sto aspettando) and non… più for things that stopped working. Instructions use the formal imperative: spenga, riaccenda, tenga premuto (press and hold), aspetti.'
  ],
  pronunciation: ['Riavviare has long vv: ri-av-VYA-re. Router is often said ROO-ter. Schermo starts with sk: SKER-mo.', 'Sto provando a riavviare il router, ma internet non funziona più.'],
  words: [
    ['lo schermo', 'masculine', 'gli schermi', 'screen', 'Lo schermo del telefono è rotto.', 'The phone screen is broken.'],
    ['la batteria', 'feminine', 'le batterie', 'battery', 'La batteria si scarica in due ore.', 'The battery runs down in two hours.'],
    ['riavviare', 'verb', '—', 'to restart, reboot', 'Prova a riavviare il computer.', 'Try restarting the computer.'],
    ['la connessione', 'feminine', 'le connessioni', 'connection', 'La connessione è molto lenta.', 'The connection is very slow.'],
    ['la password', 'feminine', 'le password', 'password', 'Ho dimenticato la password del wi-fi.', 'I’ve forgotten the wi-fi password.'],
    ['l’assistenza', 'feminine', '—', 'support, help desk', 'Ho chiamato l’assistenza tecnica.', 'I called technical support.']
  ],
  construction: 'Problem: [device] non si accende / non funziona più / si blocca. In progress: stare + gerund (sto scaricando, sta aggiornando). Gerund: -are → -ando, -ere / -ire → -endo. Instructions (formal): spenga, riaccenda, tenga premuto, controlli. Asking: Cosa devo fare? Ha provato a…?',
  patterns: [['Il computer si blocca quando apro la posta.', 'The computer freezes when I open my email.'], ['Sto aspettando l’aggiornamento.', 'I’m waiting for the update.'], ['Tenga premuto il tasto per dieci secondi.', 'Press and hold the button for ten seconds.']],
  verb: ['Stare + gerundio', 'sto provando, stai scrivendo, sta caricando, stiamo aspettando, state uscendo, stanno dormendo'],
  registers: [['Formal', 'Ha già provato a spegnere e riaccendere il modem?', 'Have you already tried turning the modem off and on again?'], ['Informal', 'Mi aiuti? Il telefono non si accende più!', 'Can you help me? My phone won’t turn on any more!']],
  dialogue: [
    ['Tecnico', 'Assistenza clienti, buongiorno. Qual è il problema?', 'Customer support, good morning. What’s the problem?'],
    ['Cliente', 'Internet non funziona più da stamattina. La spia del modem è rossa.', 'The internet hasn’t worked since this morning. The modem light is red.'],
    ['Tecnico', 'Ha provato a riavviare il modem?', 'Have you tried restarting the modem?'],
    ['Cliente', 'Sì, due volte, ma non è cambiato niente.', 'Yes, twice, but nothing changed.'],
    ['Tecnico', 'Allora controlli che il cavo grigio sia collegato bene dietro al modem.', 'Then check that the grey cable is properly connected behind the modem.'],
    ['Cliente', 'Un momento… Ecco, era staccato! Adesso la spia sta diventando verde.', 'One moment… There, it was unplugged! Now the light is turning green.'],
    ['Tecnico', 'Perfetto. Aspetti un paio di minuti e la connessione tornerà.', 'Perfect. Wait a couple of minutes and the connection will come back.']
  ],
  reading: ['Il telefono non si accende? Prima di portarlo in assistenza, prova così. 1. Collegalo al caricabatterie per almeno trenta minuti: forse la batteria è completamente scarica. 2. Tieni premuti insieme il tasto di accensione e il tasto del volume per quindici secondi. 3. Se lo schermo resta nero, prova con un altro cavo. 4. Se ancora non funziona, contatta il centro assistenza e porta lo scontrino per la garanzia.', 'How long should you charge the phone first, and what should you bring to the service centre?', 'At least thirty minutes; the receipt, for the warranty.'],
  listening: ['Scusa, non posso parlare adesso: sto aggiornando il computer e si sta riavviando. Ti richiamo tra dieci minuti.', 'Listen. What is the speaker doing, and when will he call back?', 'Updating his computer, which is restarting; in ten minutes.'],
  speaking: 'Call technical support (role-play): describe a problem with your phone or internet, say what you have tried, and follow two instructions.',
  writing: ['Write a message to your landlord or IT help desk describing a technical problem and what you have already tried.', 'Buongiorno, da ieri sera il wi-fi dell’appartamento non funziona più. Ho già riavviato il modem tre volte e ho controllato i cavi, ma la spia resta rossa. Potete mandare un tecnico o dirmi cosa devo fare? Lavoro da casa e ne ho bisogno. Grazie, Nadia Haddad.', 'Check: the problem with non… più, since when (da…), what you have tried (ho già…), a clear request and why it is urgent.'],
  corrections: [
    ['Sto provare a riavviare.', 'Sto provando a riavviare.', 'Stare takes the gerund: provando.'],
    ['Il telefono non si accende niente.', 'Il telefono non si accende più.', 'For something that stopped working, use non… più.']
  ],
  questions: [
    ['Since when has the internet not worked?', ['Since this morning', 'Since yesterday', 'For a week'], 0, 'Da stamattina.'],
    ['What colour was the modem light at first?', ['Green', 'Red', 'Orange'], 1, 'La spia del modem è rossa.'],
    ['What was the actual problem?', ['A cable was unplugged', 'The modem was broken', 'The bill was unpaid'], 0, 'Era staccato!'],
    ['How long should the customer wait?', ['A couple of minutes', 'An hour', 'Until tomorrow'], 0, 'Aspetti un paio di minuti.'],
    ['How long should you hold the two buttons?', ['Five seconds', 'Fifteen seconds', 'One minute'], 1, 'Per quindici secondi.'],
    ['Listen. Why can’t the speaker talk now?', ['He is updating his computer', 'He is driving', 'He is at a meeting'], 0, 'Sto aggiornando il computer.', 'listen'],
    ['Gerund of scrivere:', ['scrivendo', 'scrivando', 'scritto'], 0, '-ere → -endo.'],
    ['Complete: Il telefono ___ caricando. (stare)', ['sta', 'è', 'stanno'], 0, 'Lui / esso: sta.'],
    ['Formal instruction: “Switch off the router.”', ['Spenga il router.', 'Spegni il router, Lei.', 'Spegnete il router tu.'], 0, 'Lei imperative: spenga.'],
    ['What does si blocca mean for a computer?', ['It freezes', 'It is locked by a password', 'It turns off'], 0, 'Bloccarsi = to freeze, hang.']
  ]
});

/* ---------- A2: existing units upgraded to the full standard (ids unchanged) ---------- */
expandedLessons[20] = {
  level: 'A2', title: 'Passato prossimo', focus: 'Choose avere or essere and form the past participle correctly.',
  objectives: ['Form the passato prossimo with avere and essere.', 'Recognise common irregular participles.', 'Talk about what you did last week.'],
  explanation: [
    'Il passato prossimo = presente di avere o essere + participio passato. La maggior parte dei verbi usa avere (ho studiato, abbiamo letto). Usano essere i verbi di movimento e cambiamento (andare, arrivare, partire, uscire, diventare, nascere, morire), stare, restare e tutti i verbi riflessivi. Con essere il participio concorda con il soggetto: Giulia è partita, i ragazzi sono usciti.',
    'Most verbs take avere, and the participle stays in -o: Anna ha mangiato. Verbs of motion or change of state, plus essere, stare, restare and all reflexive verbs, take essere, and the participle agrees: Anna è arrivata, loro si sono alzati. Learn the common irregular participles: fatto, detto, scritto, letto, preso, messo, visto, aperto, chiuso, venuto, stato, nato, morto, rimasto.'
  ],
  pronunciation: ['Stress the participle ending: stu-DIA-to, CHIU-so, ri-MA-sto. Don’t drop the auxiliary: sono and ho are short and unstressed.', 'Ieri ho scritto una mail e sono uscita presto.'],
  words: [
    ['ieri', 'adverb', '—', 'yesterday', 'Ieri ho lavorato fino alle sette.', 'Yesterday I worked until seven.'],
    ['il fine settimana', 'masculine', 'i fine settimana', 'weekend', 'Il fine settimana scorso sono stato al mare.', 'Last weekend I was at the seaside.'],
    ['l’altro ieri', 'expression', '—', 'the day before yesterday', 'L’altro ieri abbiamo visto un film.', 'The day before yesterday we watched a film.'],
    ['finalmente', 'adverb', '—', 'finally, at last', 'Finalmente ho trovato casa!', 'At last I’ve found a flat!'],
    ['succedere', 'verb (essere)', '—', 'to happen', 'Che cosa è successo?', 'What happened?'],
    ['rimanere', 'verb (essere)', '—', 'to stay, remain', 'Siamo rimasti a casa tutto il giorno.', 'We stayed at home all day.']
  ],
  construction: 'avere + participle (no agreement): ho / hai / ha… + -ato / -uto / -ito. essere + participle (agrees): sono andato/a, siamo andati/e. Negative: non + auxiliary + participle. Time words: ieri, la settimana scorsa, due giorni fa, stamattina.',
  patterns: [['Che cosa hai fatto ieri sera?', 'What did you do last night?'], ['Le mie amiche sono arrivate in ritardo.', 'My friends arrived late.'], ['Non ho ancora letto quel libro.', 'I haven’t read that book yet.']],
  verb: ['Fare and venire · passato prossimo', 'ho fatto, hai fatto, ha fatto, abbiamo fatto, avete fatto, hanno fatto · sono venuto/a, sei venuto/a, è venuto/a, siamo venuti/e, siete venuti/e, sono venuti/e'],
  registers: [['Formal', 'Ha ricevuto la mia mail, dottoressa?', 'Did you receive my email, doctor?'], ['Informal', 'Sei andato alla festa sabato?', 'Did you go to the party on Saturday?']],
  dialogue: [
    ['Lucia', 'Ciao Omar! Cosa hai fatto nel fine settimana?', 'Hi Omar! What did you do at the weekend?'],
    ['Omar', 'Sabato sono andato a Bergamo con mio cugino.', 'On Saturday I went to Bergamo with my cousin.'],
    ['Lucia', 'Bello! Cosa avete visto?', 'Nice! What did you see?'],
    ['Omar', 'Abbiamo preso la funicolare e abbiamo visitato la Città Alta.', 'We took the funicular and visited the Upper Town.'],
    ['Lucia', 'E domenica?', 'And Sunday?'],
    ['Omar', 'Domenica sono rimasto a casa: ho studiato e ho scritto un tema per il corso.', 'On Sunday I stayed at home: I studied and wrote an essay for my course.'],
    ['Lucia', 'Bravo! Io invece non ho fatto niente.', 'Well done! I, on the other hand, did nothing.']
  ],
  reading: ['Sabato scorso Marta ha compiuto trent’anni. Gli amici hanno organizzato una festa a sorpresa. Lei è arrivata a casa alle otto, ha aperto la porta e tutti hanno gridato “Auguri!”. Marta è rimasta senza parole. Hanno mangiato, hanno ballato e sono andati a dormire alle tre. Il giorno dopo Marta ha detto: “È stata la festa più bella della mia vita.”', 'What did the friends organise, and what time did they go to bed?', 'A surprise party; at three in the morning.'],
  listening: ['Stamattina mi sono svegliata tardi, ho perso l’autobus e sono arrivata in ufficio alle dieci.', 'Listen. What went wrong this morning?', 'She woke up late, missed the bus and arrived at the office at ten.'],
  speaking: 'Tell a partner five things you did last week: at least two with essere and two irregular participles.',
  writing: ['Write a short message (50–70 words) telling a friend about your weekend.', 'Ciao Pia! Sabato sono andata al mercato e ho comprato un vestito nuovo. La sera ho visto un film con Luca. Domenica siamo andati in bici al lago e abbiamo fatto un picnic. Siamo tornati a casa stanchissimi ma contenti. E tu, cosa hai fatto?', 'Check: the right auxiliary, participle agreement with essere, irregular participles, and a question at the end.'],
  corrections: [
    ['Ho andato al mare.', 'Sono andato al mare.', 'Andare is a verb of motion: it takes essere.'],
    ['Abbiamo leggiuto il libro.', 'Abbiamo letto il libro.', 'Leggere has the irregular participle letto.']
  ],
  questions: [
    ['Where did Omar go on Saturday?', ['Bergamo', 'Brescia', 'Como'], 0, 'Sabato sono andato a Bergamo.'],
    ['How did they get up to the Upper Town?', ['By funicular', 'On foot', 'By bus'], 0, 'Abbiamo preso la funicolare.'],
    ['What did Omar do on Sunday?', ['He studied and wrote an essay', 'He went to the cinema', 'He worked'], 0, 'Ho studiato e ho scritto un tema.'],
    ['How old did Marta turn?', ['Twenty', 'Thirty', 'Forty'], 1, 'Ha compiuto trent’anni.'],
    ['How did Marta react to the surprise?', ['She was speechless', 'She cried', 'She left'], 0, 'È rimasta senza parole.'],
    ['Listen. What time did she arrive at the office?', ['At nine', 'At ten', 'At eleven'], 1, 'Sono arrivata in ufficio alle dieci.', 'listen'],
    ['Which verb takes essere in the passato prossimo?', ['partire', 'mangiare', 'leggere'], 0, 'Partire is a verb of motion: sono partito.'],
    ['Participle of mettere:', ['messo', 'mettuto', 'mettito'], 0, 'Irregular: messo.'],
    ['Complete: Le ragazze ___ alle sei. (uscire)', ['sono uscite', 'hanno uscito', 'sono usciti'], 0, 'Essere; feminine plural.'],
    ['Complete: Che cosa ___? (succedere)', ['è successo', 'ha successo', 'ha succeduto'], 0, 'Succedere takes essere; participle successo.']
  ]
};

expandedLessons[21] = {
  level: 'A2', title: 'Imperfect', focus: 'Describe how people, places and situations used to be.',
  objectives: ['Conjugate the imperfetto, including essere, fare, bere and dire.', 'Describe people, places and situations in the past.', 'Compare “then” and “now” with prima and adesso.'],
  explanation: [
    'L’imperfetto descrive com’erano le cose nel passato: persone (Mia nonna era alta e aveva i capelli bianchi), luoghi (La piazza era piena di negozi), situazioni (Non c’era internet). Si forma dalla radice dell’infinito + -avo, -evo, -ivo. Irregolari: essere (ero), fare (facevo), bere (bevevo), dire (dicevo).',
    'Use the imperfetto to describe how things were: appearance, age, weather, time, feelings and situations (era, aveva, c’era, faceva freddo, erano le otto). Endings: -avo, -avi, -ava, -avamo, -avate, -avano (and -evo / -ivo). Irregular stems: ero (essere), facevo (fare), bevevo (bere), dicevo (dire). Contrast: Prima il quartiere era tranquillo, adesso è pieno di traffico.'
  ],
  pronunciation: ['In the loro form the stress moves back: a-BI-ta-va-no, a-VE-va-no. Eravamo: e-ra-VA-mo.', 'Prima il paese era piccolo e c’erano solo due negozi.'],
  words: [
    ['prima', 'adverb', '—', 'before, previously', 'Prima abitavo in un monolocale.', 'Previously I lived in a studio flat.'],
    ['una volta', 'expression', '—', 'once; in the old days', 'Una volta qui c’era un cinema.', 'There used to be a cinema here.'],
    ['il paese', 'masculine', 'i paesi', 'village; country', 'Il mio paese era molto tranquillo.', 'My village was very quiet.'],
    ['i capelli', 'masculine plural', 'i capelli', 'hair', 'Da giovane aveva i capelli lunghi.', 'When she was young she had long hair.'],
    ['il negozio', 'masculine', 'i negozi', 'shop', 'In via Roma c’erano tanti negozi.', 'There were lots of shops in Via Roma.'],
    ['cambiare', 'verb', '—', 'to change', 'La città è cambiata molto.', 'The city has changed a lot.']
  ],
  construction: 'Description in the past: era / erano + adjective; aveva + feature; c’era / c’erano + noun. Weather and time: faceva caldo, erano le dieci. Contrast: Prima / Una volta + imperfetto, adesso + presente.',
  patterns: [['Una volta in questa strada c’era un mercato.', 'There used to be a market in this street.'], ['Mio nonno era un uomo serio, ma molto gentile.', 'My grandfather was a serious man, but very kind.'], ['Prima la vita costava meno.', 'Life used to cost less.']],
  verb: ['Essere and avere · imperfetto', 'ero, eri, era, eravamo, eravate, erano · avevo, avevi, aveva, avevamo, avevate, avevano'],
  registers: [['Formal', 'Com’era la città quando Lei era giovane?', 'What was the city like when you were young?'], ['Informal', 'Com’era la tua prima casa?', 'What was your first home like?']],
  dialogue: [
    ['Giornalista', 'Signora Elsa, lei abita in questo quartiere da sessant’anni. Com’era una volta?', 'Mrs Elsa, you have lived in this neighbourhood for sixty years. What was it like in the old days?'],
    ['Elsa', 'Era molto diverso. Le strade erano strette e non c’erano tante macchine.', 'It was very different. The streets were narrow and there weren’t many cars.'],
    ['Giornalista', 'E i negozi?', 'And the shops?'],
    ['Elsa', 'C’era un fornaio, un macellaio e un piccolo bar dove tutti si conoscevano.', 'There was a baker, a butcher and a little bar where everyone knew each other.'],
    ['Giornalista', 'Le persone com’erano?', 'What were the people like?'],
    ['Elsa', 'Erano più povere, ma più tranquille. La sera si parlava in cortile.', 'They were poorer, but calmer. In the evenings people chatted in the courtyard.'],
    ['Giornalista', 'E adesso?', 'And now?'],
    ['Elsa', 'Adesso c’è un supermercato e nessuno ha tempo!', 'Now there’s a supermarket and nobody has time!']
  ],
  reading: ['Nel 1990 la mia scuola era in un vecchio palazzo del centro. Le aule erano grandi e fredde e d’inverno portavamo il cappotto anche in classe. Non c’erano computer: scrivevamo tutto a mano. La mia maestra si chiamava Rosa; era bassa, portava gli occhiali e aveva una voce dolcissima. Oggi al posto della scuola c’è un albergo di lusso.', 'What was the classroom like in winter, and what is there now instead of the school?', 'Cold, so they wore coats in class; a luxury hotel.'],
  listening: ['Quando abitavo a Napoli, la mia casa era vicino al porto. Dalla finestra vedevo le navi e sentivo sempre il rumore del mare.', 'Listen. Where was the speaker’s home in Naples, and what could he see?', 'Near the harbour; the ships.'],
  speaking: 'Describe a place you knew well in the past (a school, a house, a street): what it was like, who was there, and how it has changed.',
  writing: ['Write 60–80 words describing a person you remember from your childhood.', 'Il mio vicino di casa si chiamava signor Bruno. Era un uomo anziano, alto e magro, con una barba bianca. Abitava da solo con un gatto nero. Ogni mattina leggeva il giornale sul balcone e salutava tutti i bambini. Aveva sempre caramelle in tasca. Adesso la sua casa è vuota, ma io penso spesso a lui.', 'Check: imperfetto for appearance, habits and situations; c’era / aveva; and one adesso sentence for contrast.'],
  corrections: [
    ['Quando ero piccolo, la casa è stata grande.', 'Quando ero piccolo, la casa era grande.', 'Descriptions in the past use the imperfetto.'],
    ['Prima ci erano due cinema.', 'Prima c’erano due cinema.', 'Ci + erano becomes c’erano.']
  ],
  questions: [
    ['How long has Elsa lived in the neighbourhood?', ['Thirty years', 'Sixty years', 'Ten years'], 1, 'Da sessant’anni.'],
    ['How were the streets in the past?', ['Narrow, with few cars', 'Wide and busy', 'Dirty'], 0, 'Le strade erano strette e non c’erano tante macchine.'],
    ['Where did people chat in the evening?', ['In the courtyard', 'At the bar only', 'At church'], 0, 'La sera si parlava in cortile.'],
    ['What do people lack today, according to Elsa?', ['Time', 'Money', 'Shops'], 0, 'Nessuno ha tempo!'],
    ['What did the students wear in class in winter?', ['Their coats', 'Uniforms', 'Hats'], 0, 'Portavamo il cappotto anche in classe.'],
    ['Listen. What did the speaker always hear?', ['The sea', 'Traffic', 'Music'], 0, 'Sentivo sempre il rumore del mare.', 'listen'],
    ['Imperfetto of bere, io:', ['bevevo', 'berevo', 'bevo'], 0, 'Irregular stem bev-: bevevo.'],
    ['Complete: Da giovane mia madre ___ i capelli rossi. (avere)', ['aveva', 'ha avuto', 'avevo'], 0, 'Description: aveva.'],
    ['Complete: Una volta qui ___ un cinema.', ['c’era', 'c’è stato un’ora', 'ci sono'], 0, 'C’era = there used to be.'],
    ['Imperfetto of dire, noi:', ['dicevamo', 'dirvamo', 'dicemmo'], 0, 'Irregular stem dic-: dicevamo.']
  ]
};

expandedLessons[22] = {
  level: 'A2', title: 'Past contrast', focus: 'Passato prossimo vs imperfetto with mentre, quando and all’improvviso.',
  objectives: ['Decide between passato prossimo and imperfetto.', 'Use mentre and quando to connect a background and an event.', 'Explain an unexpected event at home or work.'],
  explanation: [
    'Il passato prossimo racconta fatti conclusi in un momento preciso (ha telefonato, è caduto). L’imperfetto descrive lo sfondo o un’azione in corso (studiavo, pioveva). Mentre + imperfetto introduce un’azione in corso; quando + passato prossimo introduce il fatto che la interrompe: Mentre cucinavo, è suonato il campanello. Due azioni contemporanee e lunghe: Mentre io lavavo i piatti, lui guardava la TV.',
    'Ask yourself: is it an event that happened (passato prossimo) or the scene / an action in progress (imperfetto)? Mentre + imperfetto sets up an ongoing action; another action in the passato prossimo interrupts it. Two ongoing actions both take the imperfetto. Signal words: all’improvviso, a un certo punto, quando → event; mentre, di solito, sempre → background or habit.'
  ],
  pronunciation: ['Contrast the rhythms: stu-DIA-vo (imperfetto, three syllables before the end) and ho stu-DIA-to. A un certo punto: a un CHER-to PUN-to.', 'Mentre studiavo, all’improvviso è andata via la luce.'],
  words: [
    ['mentre', 'conjunction', '—', 'while', 'Mentre parlavo, è entrato il capo.', 'While I was talking, the boss came in.'],
    ['a un certo punto', 'expression', '—', 'at a certain point', 'A un certo punto ho sentito un rumore.', 'At a certain point I heard a noise.'],
    ['cadere', 'verb (essere)', '—', 'to fall', 'Il bicchiere è caduto per terra.', 'The glass fell on the floor.'],
    ['suonare', 'verb', '—', 'to ring; to play', 'È suonato il telefono.', 'The phone rang.'],
    ['la luce', 'feminine', 'le luci', 'light; power', 'È andata via la luce.', 'The power went off.'],
    ['il vicino', 'masculine', 'i vicini', 'neighbour', 'Il vicino ha bussato alla porta.', 'The neighbour knocked on the door.']
  ],
  construction: 'Mentre + imperfetto, passato prossimo (interruption). Mentre + imperfetto, imperfetto (two ongoing actions). Quando + passato prossimo, imperfetto (state found): Quando sono arrivato, pioveva. Event markers: all’improvviso, a un certo punto, poi.',
  patterns: [['Mentre facevo la doccia, è finita l’acqua calda.', 'While I was having a shower, the hot water ran out.'], ['Quando sono uscita, nevicava.', 'When I went out, it was snowing.'], ['Mentre lui cucinava, io apparecchiavo.', 'While he was cooking, I was laying the table.']],
  verb: ['Telefonare · two pasts', 'imperfetto: telefonavo, telefonavi, telefonava… · passato prossimo: ho telefonato, hai telefonato, ha telefonato…'],
  registers: [['Formal', 'Mentre compilavo il modulo, il sistema si è bloccato.', 'While I was filling in the form, the system crashed.'], ['Informal', 'Indovina! Mentre ero in fila, ho incontrato Paolo!', 'Guess what! While I was in the queue, I bumped into Paolo!']],
  dialogue: [
    ['Capo', 'Fabio, perché non ha finito il report ieri?', 'Fabio, why didn’t you finish the report yesterday?'],
    ['Fabio', 'Mi dispiace. Mentre lavoravo al report, è andata via la luce in tutto l’ufficio.', 'I’m sorry. While I was working on the report, the power went off in the whole office.'],
    ['Capo', 'Non l’aveva salvato?', 'Hadn’t you saved it?'],
    ['Fabio', 'Purtroppo no. Quando la luce è tornata, il file era vuoto.', 'Unfortunately not. When the power came back, the file was empty.'],
    ['Capo', 'Capisco. E poi?', 'I see. And then?'],
    ['Fabio', 'Ho ricominciato, ma alle sette l’ufficio chiudeva e sono dovuto uscire.', 'I started again, but the office was closing at seven and I had to leave.'],
    ['Capo', 'Va bene. Lo finisca entro mezzogiorno, per favore.', 'All right. Please finish it by midday.']
  ],
  reading: ['Domenica pomeriggio ero sul divano e leggevo un libro. Fuori pioveva e la casa era silenziosa. A un certo punto ho sentito un rumore in cucina. Mi sono alzata e sono andata a vedere: il gatto era sul tavolo e mangiava il mio pollo arrosto! Quando mi ha visto, è saltato giù ed è scappato sotto il letto.', 'What was the writer doing, and what had the cat done?', 'She was reading on the sofa; the cat was on the table eating her roast chicken.'],
  listening: ['Mentre aspettavo l’autobus, ha cominciato a piovere. Non avevo l’ombrello, quindi sono entrata in un bar.', 'Listen. What happened while she was waiting, and what did she do?', 'It started to rain; she had no umbrella, so she went into a bar.'],
  speaking: 'Tell a short anecdote about an unexpected event: set the scene with two imperfetto verbs, then say what happened with three passato prossimo verbs.',
  writing: ['Write an explanation (60–80 words) to your teacher about why you were late, mixing the two past tenses.', 'Gentile professoressa, mi scusi per il ritardo di stamattina. Ero alla fermata alle otto, come sempre. Mentre aspettavo, è arrivato un messaggio: l’autobus era guasto. Allora ho chiamato un taxi, ma c’era molto traffico e sono arrivata alle nove e mezza. Mi dispiace molto. Cordiali saluti, Mei.', 'Check: imperfetto for the scene and waiting, passato prossimo for events, mentre / quando used correctly, and a polite tone.'],
  corrections: [
    ['Mentre ho cucinato, è suonato il telefono.', 'Mentre cucinavo, è suonato il telefono.', 'The ongoing action after mentre takes the imperfetto.'],
    ['Ieri pioveva tutto il giorno e poi è smesso.', 'Ieri ha piovuto tutto il giorno e poi ha smesso.', 'A bounded period (tutto il giorno) and an ending are events: passato prossimo.']
  ],
  questions: [
    ['Why didn’t Fabio finish the report?', ['The power went off', 'He was ill', 'He forgot'], 0, 'È andata via la luce.'],
    ['What had happened to the file?', ['It was empty', 'It was deleted by the boss', 'It was sent'], 0, 'Il file era vuoto.'],
    ['By when must Fabio finish the report?', ['By midday', 'By tonight', 'By Friday'], 0, 'Entro mezzogiorno.'],
    ['What was the weather like on Sunday afternoon?', ['It was raining', 'It was sunny', 'It was snowing'], 0, 'Fuori pioveva.'],
    ['Where did the cat run?', ['Under the bed', 'Out of the window', 'Into the garden'], 0, 'È scappato sotto il letto.'],
    ['Listen. Why did she go into a bar?', ['She had no umbrella', 'She was hungry', 'She met a friend'], 0, 'Non avevo l’ombrello.', 'listen'],
    ['Complete: Mentre io ___, lui ha telefonato. (dormire)', ['dormivo', 'ho dormito', 'dormo'], 0, 'Ongoing action after mentre: imperfetto.'],
    ['Complete: Quando sono arrivato, ___ già buio. (essere)', ['era', 'è stato', 'sarà'], 0, 'A state found on arrival: imperfetto.'],
    ['Which word usually introduces a sudden event?', ['all’improvviso', 'di solito', 'mentre'], 0, 'All’improvviso signals an event.'],
    ['Complete: Mentre Anna leggeva, Marco ___ la cena. (preparare)', ['preparava', 'ha preparato un attimo', 'prepara'], 0, 'Two simultaneous ongoing actions: imperfetto.']
  ]
};

expandedLessons[23] = {
  level: 'A2', title: 'Future', focus: 'Predictions, promises and guesses with the futuro semplice.',
  objectives: ['Form the future, including irregular stems.', 'Make predictions and promises.', 'Use the future to guess about the present (Sarà a casa).'],
  explanation: [
    'Il futuro semplice serve per previsioni (Domani pioverà), promesse (Ti chiamerò stasera) e progetti. Si forma con l’infinito senza -e + -ò, -ai, -à, -emo, -ete, -anno; nei verbi in -are la a diventa e (parlerò). Molti verbi hanno una radice corta: avrò, sarò, andrò, potrò, dovrò, vedrò, vivrò, verrò, vorrò, berrò, rimarrò. Il futuro esprime anche una supposizione sul presente: Che ore sono? Saranno le tre.',
    'Use the future for forecasts, promises and plans. Stems: parlare → parler-, scrivere → scriver-, finire → finir-. Contracted stems: andr-, avr-, dovr-, potr-, sapr-, vedr-, vivr- ; double r: verr-, vorr-, berr-, rimarr-. Verbs in -care / -gare add h: cercherò, pagherò. The future also expresses a guess about now: Dov’è Luca? Sarà in ufficio (He’s probably at the office). After quando and se about the future, Italian often uses the future too: Quando arriverò, ti chiamerò.'
  ],
  pronunciation: ['The future stress falls on the ending: pio-VE-rà, chia-me-RÒ, sa-RAN-no. Keep the double r in verrò and vorrò long.', 'Domani pioverà, ma sabato farà bel tempo.'],
  words: [
    ['domani', 'adverb', '—', 'tomorrow', 'Domani sarà una giornata lunga.', 'Tomorrow will be a long day.'],
    ['la settimana prossima', 'feminine', '—', 'next week', 'La settimana prossima comincerò il corso.', 'Next week I’ll start the course.'],
    ['fra / tra', 'preposition', '—', 'in (time from now)', 'Fra due anni finirò l’università.', 'In two years I’ll finish university.'],
    ['probabilmente', 'adverb', '—', 'probably', 'Probabilmente arriveremo tardi.', 'We’ll probably arrive late.'],
    ['promettere', 'verb', '—', 'to promise', 'Ti prometto che non lo farò più.', 'I promise I won’t do it again.'],
    ['il futuro', 'masculine', 'i futuri', 'future', 'Nel futuro vivrò in campagna.', 'In the future I’ll live in the countryside.']
  ],
  construction: 'Regular: infinitive minus final -e (-are → -er-) + ò / ai / à / emo / ete / anno. Contracted and irregular stems: sar-, avr-, andr-, potr-, dovr-, vedr-, verr-, vorr-, farò, darò, starò. Guess: future of essere / avere about the present (Avrà trent’anni). Time: domani, fra / tra + time, il prossimo / la prossima…',
  patterns: [['Ti prometto che ti scriverò ogni settimana.', 'I promise I’ll write to you every week.'], ['Fra dieci anni le macchine guideranno da sole.', 'In ten years cars will drive themselves.'], ['Non risponde: sarà in riunione.', 'He isn’t answering: he must be in a meeting.']],
  verb: ['Essere and avere · futuro semplice', 'sarò, sarai, sarà, saremo, sarete, saranno · avrò, avrai, avrà, avremo, avrete, avranno'],
  registers: [['Formal', 'Le manderemo la conferma entro domani.', 'We will send you confirmation by tomorrow.'], ['Informal', 'Vedrai, andrà tutto bene!', 'You’ll see, everything will be fine!']],
  dialogue: [
    ['Mamma', 'Allora, sei pronta per il trasferimento a Londra?', 'So, are you ready for the move to London?'],
    ['Nina', 'Quasi. Partirò lunedì e lavorerò in un ospedale.', 'Almost. I’ll leave on Monday and I’ll work in a hospital.'],
    ['Mamma', 'Avrai una casa tutta tua?', 'Will you have a place of your own?'],
    ['Nina', 'All’inizio dormirò da un’amica. Poi cercherò un appartamento.', 'At first I’ll stay with a friend. Then I’ll look for a flat.'],
    ['Mamma', 'Mi chiamerai ogni settimana?', 'Will you call me every week?'],
    ['Nina', 'Te lo prometto. E a Natale verrò a casa.', 'I promise. And at Christmas I’ll come home.'],
    ['Mamma', 'Vedrai, sarà un’esperienza bellissima.', 'You’ll see, it will be a wonderful experience.']
  ],
  reading: ['Previsioni per la settimana. Lunedì e martedì il tempo sarà instabile al nord, con piogge e temporali. Al centro ci saranno nuvole, ma non pioverà. Da mercoledì arriverà un anticiclone e farà più caldo in tutta Italia: le temperature saliranno fino a 30 gradi al sud. Il fine settimana sarà soleggiato quasi ovunque.', 'What will the weather be like in the north on Monday and Tuesday, and what will happen from Wednesday?', 'Unsettled, with rain and storms; a high-pressure system will arrive and it will get warmer everywhere.'],
  listening: ['Il treno arriverà con venti minuti di ritardo. Ci scusiamo per il disagio.', 'Listen. How late will the train be?', 'Twenty minutes.'],
  speaking: 'Make three predictions about your life in five years, one promise to someone, and one guess about where a friend is right now.',
  writing: ['Write a message (50–70 words) to a friend with your plans and promises for next month.', 'Ciao Sara! Il mese prossimo comincerò un nuovo lavoro in una libreria. Lavorerò dal martedì al sabato, quindi la domenica sarò libera. Ti prometto che verrò a trovarti a Torino! Prenderò il treno e porterò i dolci di mia nonna. Ti farò sapere la data.', 'Check: future forms (including irregular verrò, sarò), time expressions, and at least one promise.'],
  corrections: [
    ['Domani andarò in banca.', 'Domani andrò in banca.', 'Andare has the contracted stem andr-.'],
    ['Pagerò con la carta.', 'Pagherò con la carta.', 'Verbs in -gare add h to keep the hard g: pagherò.']
  ],
  questions: [
    ['When will Nina leave?', ['On Monday', 'On Friday', 'At Christmas'], 0, 'Partirò lunedì.'],
    ['Where will she work?', ['In a hospital', 'In a school', 'In a bank'], 0, 'Lavorerò in un ospedale.'],
    ['Where will she sleep at first?', ['At a friend’s', 'In a hotel', 'In her own flat'], 0, 'Dormirò da un’amica.'],
    ['When will she come home?', ['At Christmas', 'In summer', 'Next month'], 0, 'A Natale verrò a casa.'],
    ['How high will temperatures go in the south?', ['25 degrees', '30 degrees', '35 degrees'], 1, 'Fino a 30 gradi al sud.'],
    ['Listen. Why does the announcement apologise?', ['The train will be late', 'The train is cancelled', 'The platform changed'], 0, 'Arriverà con venti minuti di ritardo.', 'listen'],
    ['Future of venire, io:', ['verrò', 'venirò', 'vengherò'], 0, 'Irregular stem verr-.'],
    ['Future of cercare, noi:', ['cercheremo', 'cerceremo', 'cercaremo'], 0, '-care verbs add h.'],
    ['What does Sarà a casa express here: “Luca non risponde. Sarà a casa.”?', ['A guess about the present', 'A plan', 'A command'], 0, 'Future of probability.'],
    ['Complete: Fra due anni io ___ in Canada. (vivere)', ['vivrò', 'viverò', 'vivo stato'], 0, 'Contracted stem vivr-.']
  ]
};

expandedLessons[24] = {
  level: 'A2', title: 'Conditional', focus: 'Polite requests, wishes and preferences with the condizionale presente.',
  objectives: ['Form the present conditional, including irregular stems.', 'Make polite requests and offers (Potrebbe…? Vorrebbe…?).', 'Express wishes and preferences (Mi piacerebbe…, Preferirei…).'],
  explanation: [
    'Il condizionale presente rende più gentili richieste e desideri: Vorrei un caffè, Potrebbe ripetere?, Mi piacerebbe vivere al mare. Si forma con la stessa radice del futuro + -ei, -esti, -ebbe, -emmo, -este, -ebbero. Quindi: parlerei, prenderei, finirei; e con le radici irregolari: sarei, avrei, andrei, potrei, dovrei, verrei, vorrei, berrei, farei, starei.',
    'Use the conditional to soften requests (Potrebbe aiutarmi?), to express wishes (Mi piacerebbe imparare il cinese) and preferences (Preferirei il treno). It uses the future stem + -ei, -esti, -ebbe, -emmo, -este, -ebbero. The noi form has a double m (parleremmo), which distinguishes it from the future (parleremo). Avoid “Voglio” in shops and offices: “Vorrei” is the polite norm.'
  ],
  pronunciation: ['Stress the ending: vor-REI, po-TRE-sti, sa-REB-be. Keep the double m in andremmo and the double b in vorrebbe.', 'Mi piacerebbe tanto andare in Sicilia quest’estate.'],
  words: [
    ['vorrei', 'conditional of volere', '—', 'I would like', 'Vorrei prenotare un tavolo per due.', 'I’d like to book a table for two.'],
    ['potrebbe', 'conditional of potere', '—', 'could you (formal)', 'Potrebbe parlare più lentamente?', 'Could you speak more slowly?'],
    ['mi piacerebbe', 'conditional of piacere', '—', 'I would like / love to', 'Mi piacerebbe vedere l’aurora boreale.', 'I’d love to see the northern lights.'],
    ['preferire', 'verb', '—', 'to prefer', 'Preferirei un posto vicino al finestrino.', 'I’d prefer a window seat.'],
    ['il favore', 'masculine', 'i favori', 'favour', 'Mi faresti un favore?', 'Would you do me a favour?'],
    ['il sogno', 'masculine', 'i sogni', 'dream', 'Il mio sogno sarebbe aprire un bar.', 'My dream would be to open a café.']
  ],
  construction: 'Future stem + -ei / -esti / -ebbe / -emmo / -este / -ebbero. Requests: Potrebbe / Potresti + infinitive? Mi daresti…? Wishes: Vorrei / Mi piacerebbe + infinitive. Preferences: Preferirei + noun / infinitive. Offers: Le andrebbe un caffè? Ti andrebbe di uscire?',
  patterns: [['Potresti chiudere la finestra, per favore?', 'Could you close the window, please?'], ['Ti andrebbe di venire al cinema stasera?', 'Would you fancy coming to the cinema tonight?'], ['Al posto tuo, prenderei il treno delle otto.', 'In your place, I’d take the eight o’clock train.']],
  verb: ['Volere and potere · condizionale presente', 'vorrei, vorresti, vorrebbe, vorremmo, vorreste, vorrebbero · potrei, potresti, potrebbe, potremmo, potreste, potrebbero'],
  registers: [['Formal', 'Scusi, potrebbe dirmi dov’è l’uscita?', 'Excuse me, could you tell me where the exit is?'], ['Informal', 'Mi presteresti la bici domani?', 'Would you lend me your bike tomorrow?']],
  dialogue: [
    ['Cameriere', 'Buonasera, desiderate?', 'Good evening, what would you like?'],
    ['Hana', 'Vorrei un risotto ai funghi, per favore.', 'I’d like a mushroom risotto, please.'],
    ['Jonas', 'Per me… preferirei qualcosa di leggero. Cosa mi consiglierebbe?', 'For me… I’d prefer something light. What would you recommend?'],
    ['Cameriere', 'Le piacerebbe il pesce? Oggi abbiamo un’orata alla griglia.', 'Would you like fish? Today we have grilled sea bream.'],
    ['Jonas', 'Perfetto. Potrebbe portarci anche dell’acqua frizzante?', 'Perfect. Could you also bring us some sparkling water?'],
    ['Cameriere', 'Certo. Vorreste anche del vino?', 'Of course. Would you also like some wine?'],
    ['Hana', 'No, grazie. Domani dovremmo alzarci presto.', 'No, thanks. Tomorrow we should get up early.']
  ],
  reading: ['Cosa faresti con un anno libero? Abbiamo chiesto a tre persone. Giorgio, 35 anni: “Farei il giro del mondo in barca a vela.” Amira, 28 anni: “Imparerei a suonare il pianoforte e scriverei un libro.” Franco, 62 anni: “Starei con i miei nipoti e coltiverei l’orto. Non mi servirebbe altro.”', 'What would Amira do, and what would Franco not need?', 'Learn the piano and write a book; anything else.'],
  listening: ['Scusi, sarebbe possibile cambiare camera? Questa dà sulla strada e preferirei una stanza più tranquilla.', 'Listen. What does the guest ask, and why?', 'To change room, because it faces the street and she’d prefer a quieter one.'],
  speaking: 'Answer: Cosa faresti con un anno libero? Give four sentences in the conditional, then make two polite requests to a hotel receptionist.',
  writing: ['Write a short, polite message to a neighbour asking for a favour.', 'Gentile signora Rossi, la settimana prossima sarò via per lavoro. Potrebbe annaffiare le mie piante mercoledì e venerdì? Le lascerei le chiavi domenica sera. Mi farebbe un grande favore! Al mio ritorno le porterei un dolce. Grazie mille, Leila (interno 4).', 'Check: conditional verbs for requests and offers, Lei form, clear days and a thank-you.'],
  corrections: [
    ['Voglio un cappuccino.', 'Vorrei un cappuccino.', 'In a bar or shop, vorrei is the polite form.'],
    ['Noi andremo volentieri, ma non possiamo.', 'Noi andremmo volentieri, ma non possiamo.', 'The conditional noi form has a double m; andremo is the future.']
  ],
  questions: [
    ['What does Hana order?', ['A mushroom risotto', 'Grilled fish', 'A salad'], 0, 'Vorrei un risotto ai funghi.'],
    ['What kind of food would Jonas prefer?', ['Something light', 'Something spicy', 'Meat'], 0, 'Preferirei qualcosa di leggero.'],
    ['Why don’t Hana and Jonas want wine?', ['They should get up early', 'They don’t drink', 'It’s too expensive'], 0, 'Domani dovremmo alzarci presto.'],
    ['What would Giorgio do with a free year?', ['Sail around the world', 'Write a book', 'Grow vegetables'], 0, 'Farei il giro del mondo in barca a vela.'],
    ['Who would spend time with grandchildren?', ['Franco', 'Amira', 'Giorgio'], 0, 'Starei con i miei nipoti.'],
    ['Listen. What is the problem with the room?', ['It faces the street', 'It is too small', 'It is dirty'], 0, 'Questa dà sulla strada.', 'listen'],
    ['Conditional of essere, lui:', ['sarebbe', 'essrebbe', 'sarà'], 0, 'Stem sar- + -ebbe.'],
    ['Which is the conditional (not the future)?', ['parleremmo', 'parleremo', 'parlavamo'], 0, 'Conditional noi has double m.'],
    ['Polite: “Could you repeat, please?” (formal)', ['Potrebbe ripetere, per favore?', 'Ripeti!', 'Può ripeterà?'], 0, 'Potrebbe + infinitive.'],
    ['Complete: Ti ___ di fare una passeggiata? (andare)', ['andrebbe', 'andresti', 'andrei'], 0, 'Ti andrebbe di… = would you like to…']
  ]
};

expandedLessons[25] = {
  level: 'A2', title: 'Continuous', focus: 'Stare + gerundio in the present and past, and stare per + infinitive.',
  objectives: ['Use stare + gerund for actions in progress now.', 'Use stavo + gerund for actions in progress in the past.', 'Say something is about to happen with stare per.'],
  explanation: [
    'Stare + gerundio indica un’azione in corso: Sto cucinando (adesso, in questo momento). Al passato si usa l’imperfetto di stare: Stavo uscendo quando hai chiamato. Il gerundio: -are → -ando, -ere e -ire → -endo; irregolari: facendo, dicendo, bevendo. Stare per + infinito indica un’azione imminente: Il treno sta per partire.',
    'Italian uses stare + gerund only for actions really in progress at that moment, much less than English uses -ing: for plans and habits use the simple present (Domani parto, not sto partendo). Past continuous: stavo / stavi / stava… + gerund, often interrupted by a passato prossimo. Stare per + infinitive = to be about to. Pronouns go before stare or attach to the gerund: Lo sto leggendo / Sto leggendolo.'
  ],
  pronunciation: ['The gerund is stressed on -an- or -en-: man-JAN-do, scri-VEN-do, dor-MEN-do. Sta per: “stap-per”, linked together.', 'Aspetta, sto per uscire: ti richiamo tra un’ora.'],
  words: [
    ['adesso', 'adverb', '—', 'now', 'Adesso sto lavorando, ti chiamo dopo.', 'I’m working now, I’ll call you later.'],
    ['in questo momento', 'expression', '—', 'at the moment', 'In questo momento il dottore sta visitando.', 'The doctor is seeing a patient at the moment.'],
    ['stare per', 'expression', '—', 'to be about to', 'Il film sta per cominciare.', 'The film is about to start.'],
    ['cercare', 'verb', '—', 'to look for', 'Sto cercando le chiavi.', 'I’m looking for my keys.'],
    ['piovere', 'verb', '—', 'to rain', 'Sta piovendo forte.', 'It’s raining hard.'],
    ['la riunione', 'feminine', 'le riunioni', 'meeting', 'Stavo andando alla riunione.', 'I was going to the meeting.']
  ],
  construction: 'Present: sto / stai / sta / stiamo / state / stanno + gerund. Past: stavo / stavi / stava… + gerund (+ quando + passato prossimo). Imminent: stare per + infinitive. Pronouns: lo sto facendo = sto facendolo.',
  patterns: [['Cosa stai facendo? Sto preparando la cena.', 'What are you doing? I’m making dinner.'], ['Stavamo dormendo quando è suonato l’allarme.', 'We were sleeping when the alarm went off.'], ['Sbrigati, il treno sta per partire!', 'Hurry up, the train is about to leave!']],
  verb: ['Fare · stare + gerundio', 'sto facendo, stai facendo, sta facendo, stiamo facendo, state facendo, stanno facendo · stavo facendo…'],
  registers: [['Formal', 'La dottoressa sta parlando con un paziente. Può attendere?', 'The doctor is speaking with a patient. Can you wait?'], ['Informal', 'Che stai combinando? Ti sento affannato!', 'What are you up to? You sound out of breath!']],
  dialogue: [
    ['Papà', 'Pronto, Sofia? Cosa state facendo?', 'Hello, Sofia? What are you all doing?'],
    ['Sofia', 'Io sto studiando per l’esame e Luca sta giocando in giardino.', 'I’m studying for the exam and Luca is playing in the garden.'],
    ['Papà', 'E la mamma?', 'And Mum?'],
    ['Sofia', 'Sta facendo la spesa. Ha scritto che sta per tornare.', 'She’s doing the shopping. She texted that she’s about to come back.'],
    ['Papà', 'Bene. Io stavo uscendo dall’ufficio, ma c’è un temporale.', 'Good. I was leaving the office, but there’s a storm.'],
    ['Sofia', 'Anche qui sta cominciando a piovere. Luca, dentro!', 'It’s starting to rain here too. Luca, inside!'],
    ['Papà', 'Arrivo tra mezz’ora. A dopo!', 'I’ll be there in half an hour. See you later!']
  ],
  reading: ['Sabato, ore 10, piazza del mercato. Un signore anziano sta comprando le arance. Due ragazze stanno bevendo un caffè al bar e stanno ridendo. Un bambino sta piangendo perché il palloncino gli è volato via. Il fruttivendolo sta gridando i prezzi e un cane sta dormendo all’ombra della fontana. Il campanile sta per suonare le dieci e mezza.', 'Why is the child crying, and what is the dog doing?', 'His balloon flew away; sleeping in the shade of the fountain.'],
  listening: ['Scusa se non ho risposto: stavo guidando. Adesso sono al parcheggio e sto per entrare in palestra.', 'Listen. Why didn’t he answer, and what is he about to do?', 'He was driving; he’s about to go into the gym.'],
  speaking: 'Look around you and describe five things people are doing right now; then say what you were doing yesterday at 8 p.m.',
  writing: ['Write a short message to a friend describing what is happening at home right now.', 'Ciao Bea! Qui è un caos: mia sorella sta suonando la chitarra, mio fratello sta guardando la partita a tutto volume e il cane sta abbaiando. Io sto cercando di studiare… impossibile! Sto per uscire e andare in biblioteca. Ci vediamo lì?', 'Check: stare + gerund for actions in progress, stare per for something imminent, and correct gerund forms.'],
  corrections: [
    ['Domani sto partendo per Roma.', 'Domani parto per Roma.', 'For a future plan, Italian uses the simple present, not stare + gerund.'],
    ['Stavo facevo la doccia quando hai chiamato.', 'Stavo facendo la doccia quando hai chiamato.', 'After stavo, use the gerund: facendo.']
  ],
  questions: [
    ['What is Sofia doing?', ['Studying for an exam', 'Cooking', 'Shopping'], 0, 'Sto studiando per l’esame.'],
    ['Where is Luca playing?', ['In the garden', 'At school', 'In his room'], 0, 'Luca sta giocando in giardino.'],
    ['What is Mum about to do?', ['Come back', 'Leave the shop', 'Call Dad'], 0, 'Sta per tornare.'],
    ['What is happening to the weather at Sofia’s home?', ['It’s starting to rain', 'It’s snowing', 'It’s sunny'], 0, 'Sta cominciando a piovere.'],
    ['What are the two girls doing in the market square?', ['Drinking coffee and laughing', 'Buying oranges', 'Crying'], 0, 'Stanno bevendo un caffè… e stanno ridendo.'],
    ['Listen. Where is he about to go?', ['Into the gym', 'Into the office', 'Home'], 0, 'Sto per entrare in palestra.', 'listen'],
    ['Gerund of bere:', ['bevendo', 'berendo', 'beendo'], 0, 'Irregular: bevendo.'],
    ['Complete: Il concerto ___ per cominciare.', ['sta', 'è', 'stava facendo'], 0, 'Stare per + infinitive.'],
    ['Complete: Quando sei arrivato, noi ___ cenando.', ['stavamo', 'stiamo', 'siamo stati'], 0, 'Past progressive: imperfetto of stare.'],
    ['Which sentence is natural Italian for a plan?', ['Stasera vado al cinema.', 'Stasera sto andando al cinema per un piano.', 'Stasera sto per andando al cinema.'], 0, 'Plans use the simple present.']
  ]
};

expandedLessons[26] = {
  level: 'A2', title: 'Reflexive verbs', focus: 'Daily routine with reflexive verbs in the present and past.',
  objectives: ['Conjugate reflexive verbs with mi, ti, si, ci, vi, si.', 'Describe a daily routine.', 'Use reflexive verbs in the passato prossimo with essere and agreement.'],
  explanation: [
    'I verbi riflessivi (svegliarsi, alzarsi, lavarsi, vestirsi, divertirsi) hanno un pronome che cambia con il soggetto: mi alzo, ti alzi, si alza, ci alziamo, vi alzate, si alzano. Al passato prossimo usano sempre essere e il participio concorda: Lei si è svegliata, noi ci siamo divertiti. Con i verbi modali il pronome va prima o si attacca all’infinito: Mi devo alzare = Devo alzarmi.',
    'Reflexive pronoun + verb: mi lavo, ti vesti, si pettina. Many routine verbs are reflexive in Italian but not in English: svegliarsi (wake up), alzarsi (get up), farsi la doccia (have a shower), sbrigarsi (hurry), annoiarsi (get bored), sentirsi (feel). In the passato prossimo: pronoun + essere + agreeing participle (mi sono alzata). With body parts use the article, not a possessive: mi lavo i denti.'
  ],
  pronunciation: ['Gli in svegliarsi and sveglio: zvel-LYAR-si. Mi sono vestito flows as one unit: mi-so-no-ve-STI-to.', 'Di solito mi sveglio alle sette, ma oggi mi sono svegliata tardi.'],
  words: [
    ['svegliarsi', 'reflexive verb', '—', 'to wake up', 'Mi sveglio senza sveglia.', 'I wake up without an alarm.'],
    ['alzarsi', 'reflexive verb', '—', 'to get up', 'La domenica ci alziamo tardi.', 'On Sundays we get up late.'],
    ['vestirsi', 'reflexive verb', '—', 'to get dressed', 'I bambini si vestono da soli.', 'The children get dressed by themselves.'],
    ['farsi la doccia', 'reflexive expression', '—', 'to have a shower', 'Mi faccio la doccia la sera.', 'I have a shower in the evening.'],
    ['sbrigarsi', 'reflexive verb', '—', 'to hurry up', 'Sbrigati, siamo in ritardo!', 'Hurry up, we’re late!'],
    ['addormentarsi', 'reflexive verb', '—', 'to fall asleep', 'Mi sono addormentato sul divano.', 'I fell asleep on the sofa.']
  ],
  construction: 'Present: mi / ti / si / ci / vi / si + verb. Past: pronoun + essere + participle agreeing with the subject. With modals: Mi devo sbrigare / Devo sbrigarmi. Imperative: Alzati! Sbrigatevi! Body parts: mi lavo le mani (not le mie mani).',
  patterns: [['A che ora ti alzi la mattina?', 'What time do you get up in the morning?'], ['Ieri sera ci siamo divertiti molto.', 'We had a lot of fun last night.'], ['Devo prepararmi in dieci minuti.', 'I have to get ready in ten minutes.']],
  verb: ['Alzarsi · present and passato prossimo', 'mi alzo, ti alzi, si alza, ci alziamo, vi alzate, si alzano · mi sono alzato/a, ti sei alzato/a, si è alzato/a…'],
  registers: [['Formal', 'Si accomodi, prego. Come si sente oggi?', 'Please take a seat. How are you feeling today?'], ['Informal', 'Ti sei divertita alla festa?', 'Did you have fun at the party?']],
  dialogue: [
    ['Dottore', 'Mi descriva la sua giornata tipo.', 'Describe a typical day for me.'],
    ['Paziente', 'Mi sveglio alle sei, mi faccio la doccia e mi vesto in fretta.', 'I wake up at six, have a shower and get dressed in a hurry.'],
    ['Dottore', 'Fa colazione?', 'Do you have breakfast?'],
    ['Paziente', 'No, non ho tempo. Mi devo sbrigare per prendere il treno.', 'No, I don’t have time. I have to hurry to catch the train.'],
    ['Dottore', 'E la sera a che ora si addormenta?', 'And what time do you fall asleep at night?'],
    ['Paziente', 'Tardi. Ieri mi sono addormentato all’una davanti alla TV.', 'Late. Yesterday I fell asleep at one in front of the TV.'],
    ['Dottore', 'Capisco perché si sente stanco. Deve riposarsi di più.', 'I understand why you feel tired. You need to rest more.']
  ],
  reading: ['La domenica di Carla è diversa dagli altri giorni. Non si sveglia con la sveglia: si alza verso le nove, si prepara un caffè e si siede sul balcone a leggere. Poi si veste con calma e va a correre al parco. Il pomeriggio si riposa o si incontra con le amiche. La sera si fa un bagno caldo e si addormenta presto, perché il lunedì si deve alzare alle cinque e mezza.', 'What does Carla do after getting dressed, and why does she fall asleep early on Sunday?', 'She goes running in the park; because on Monday she has to get up at half past five.'],
  listening: ['Stamattina i bambini si sono svegliati tardi, si sono vestiti in cinque minuti e sono arrivati a scuola di corsa.', 'Listen. What happened to the children this morning?', 'They woke up late, got dressed in five minutes and ran to school.'],
  speaking: 'Describe your typical weekday with at least six reflexive verbs, then say what was different last Sunday using the passato prossimo.',
  writing: ['Write 60–80 words comparing your routine on a weekday and on a holiday.', 'Durante la settimana mi sveglio alle sei e mezza. Mi lavo, mi vesto e mi preparo un caffè veloce. Torno a casa alle sette e la sera mi riposo un po’. In vacanza invece non mi sveglio mai prima delle nove! Mi faccio una lunga colazione e poi mi rilasso in spiaggia. Ieri, per esempio, mi sono addormentata sotto l’ombrellone.', 'Check: reflexive pronouns matching the subject, essere + agreeing participle in the past, and contrast words (invece, ma).'],
  corrections: [
    ['Mi ho svegliato tardi.', 'Mi sono svegliato tardi.', 'Reflexive verbs always take essere in the passato prossimo.'],
    ['Mi lavo le mie mani.', 'Mi lavo le mani.', 'With body parts, the reflexive pronoun already shows whose: no possessive.']
  ],
  questions: [
    ['What time does the patient wake up?', ['At six', 'At seven', 'At five'], 0, 'Mi sveglio alle sei.'],
    ['Why doesn’t the patient have breakfast?', ['He has to hurry for the train', 'He isn’t hungry', 'He is on a diet'], 0, 'Mi devo sbrigare per prendere il treno.'],
    ['What time did the patient fall asleep yesterday?', ['At one', 'At eleven', 'At midnight'], 0, 'Mi sono addormentato all’una.'],
    ['Where does Carla drink her Sunday coffee?', ['On the balcony', 'At a bar', 'In bed'], 0, 'Si siede sul balcone a leggere.'],
    ['What time does Carla get up on Mondays?', ['At 5:30', 'At 6:30', 'At 9'], 0, 'Si deve alzare alle cinque e mezza.'],
    ['Listen. How long did the children take to get dressed?', ['Five minutes', 'Ten minutes', 'Half an hour'], 0, 'Si sono vestiti in cinque minuti.', 'listen'],
    ['Complete: Noi ___ alziamo presto.', ['ci', 'si', 'vi'], 0, 'Noi → ci.'],
    ['Complete: Giulia ___ divertita alla festa.', ['si è', 'si ha', 'è si'], 0, 'Pronoun + essere: si è divertita.'],
    ['Another way to say Mi devo sbrigare:', ['Devo sbrigarmi', 'Devo mi sbrigare', 'Devo sbrigare me'], 0, 'The pronoun can attach to the infinitive.'],
    ['Informal imperative of alzarsi (tu):', ['Alzati!', 'Ti alza!', 'Alzarti!'], 0, 'Tu imperative + attached pronoun.']
  ]
};

expandedLessons[27] = {
  level: 'A2', title: 'Direct pronouns', focus: 'Lo, la, li, le (and mi, ti, ci, vi) to avoid repeating the object.',
  objectives: ['Replace a direct object with lo, la, li, le.', 'Place the pronoun before a conjugated verb or attach it to an infinitive.', 'Make the participle agree after lo / la / li / le in the passato prossimo.'],
  explanation: [
    'I pronomi diretti sostituiscono il complemento oggetto: Compri il pane? Sì, lo compro. Mangi la pizza? Sì, la mangio. Li e le sono per i plurali. Altri pronomi diretti: mi, ti, ci, vi (Mi senti? Ti chiamo dopo). Il pronome va prima del verbo coniugato, ma si attacca all’infinito: Devo chiamarla / La devo chiamare. Al passato prossimo lo e la diventano l’ e il participio concorda: L’ho vista, Li ho comprati.',
    'Direct object pronouns answer “who / what?”: lo (him / it m.), la (her / it f.), li (them m.), le (them f.), plus mi, ti, ci, vi. Position: before a conjugated verb (la conosco), attached to an infinitive (voglio vederlo) or an informal imperative (prendilo!). In the passato prossimo, lo and la elide (l’ho) and the participle agrees with lo / la / li / le: le ho comprate. In the formal register, La (capital) means “you”: La ringrazio.'
  ],
  pronunciation: ['Make the elision smooth: l’ho = “lo”, l’abbiamo = “lab-BYA-mo”. Stress stays on the verb: CHIA-ma-la, com-PRAR-li.', 'Le chiavi? Le ho lasciate in macchina!'],
  words: [
    ['conoscere', 'verb', '—', 'to know (a person / place)', 'Conosci Marta? Sì, la conosco bene.', 'Do you know Marta? Yes, I know her well.'],
    ['invitare', 'verb', '—', 'to invite', 'Li invito a cena sabato.', 'I’m inviting them to dinner on Saturday.'],
    ['aspettare', 'verb', '—', 'to wait for', 'Ti aspetto davanti al cinema.', 'I’ll wait for you in front of the cinema.'],
    ['le chiavi', 'feminine plural', 'le chiavi', 'keys', 'Dove le hai messe?', 'Where did you put them?'],
    ['gli occhiali', 'masculine plural', 'gli occhiali', 'glasses', 'Li cerco da un’ora.', 'I’ve been looking for them for an hour.'],
    ['ringraziare', 'verb', '—', 'to thank', 'La ringrazio per l’aiuto.', 'Thank you (formal) for your help.']
  ],
  construction: 'Pronoun + conjugated verb: lo / la / li / le vedo. Infinitive: devo vederlo (or lo devo vedere). Passato prossimo: l’ho visto / l’ho vista / li ho visti / le ho viste. Negative: non lo so, non la trovo. Formal you: La chiamo domani.',
  patterns: [['Il giornale? L’ho già letto.', 'The newspaper? I’ve already read it.'], ['I biscotti? Li compro io.', 'The biscuits? I’ll buy them.'], ['Mi aspetti? Arrivo subito!', 'Will you wait for me? I’m coming right away!']],
  verb: ['Vedere · with direct pronouns', 'lo vedo, la vedi, li vede… · l’ho visto, l’ho vista, li ho visti, le ho viste'],
  registers: [['Formal', 'La richiamo appena ho notizie.', 'I’ll call you back as soon as I have news.'], ['Informal', 'Ti chiamo appena arrivo, va bene?', 'I’ll call you as soon as I arrive, OK?']],
  dialogue: [
    ['Sara', 'Hai preso i biglietti per il concerto?', 'Did you get the tickets for the concert?'],
    ['Leo', 'Sì, li ho comprati ieri online.', 'Yes, I bought them online yesterday.'],
    ['Sara', 'E la torta per Giulia?', 'And the cake for Giulia?'],
    ['Leo', 'La ritiro domani mattina in pasticceria.', 'I’m picking it up tomorrow morning at the pastry shop.'],
    ['Sara', 'Hai invitato anche Marco e Paolo?', 'Did you invite Marco and Paolo too?'],
    ['Leo', 'No, devo ancora chiamarli. Lo faccio adesso.', 'No, I still have to call them. I’ll do it now.'],
    ['Sara', 'Perfetto. E le candeline? Le porto io!', 'Perfect. And the candles? I’ll bring them!']
  ],
  reading: ['Cara Elena, ieri ho finalmente visto Roma! Il Colosseo l’ho visitato la mattina, con una guida bravissima. La Fontana di Trevi l’ho vista di sera, tutta illuminata. Ho fatto tante foto: le metto online domani. Ho comprato anche due cartoline per i miei genitori, ma non le ho ancora spedite. Ti chiamo quando torno! Baci, Ines.', 'When did Ines see the Trevi Fountain, and what hasn’t she done with the postcards yet?', 'In the evening, lit up; she hasn’t sent them yet.'],
  listening: ['Gli occhiali? Li ho cercati dappertutto. Alla fine li ho trovati in frigorifero!', 'Listen. Where did he finally find his glasses?', 'In the fridge.'],
  speaking: 'Answer these with a pronoun: Hai visto l’ultimo film di Sorrentino? Conosci i tuoi vicini? Dove compri la frutta? Quando hai fatto i compiti?',
  writing: ['Write a to-do list conversation: answer each question with a pronoun.', '— Hai pagato la bolletta? — Sì, l’ho pagata ieri. — E i biglietti del treno? — Li compro stasera online. — Hai chiamato la nonna? — No, la chiamo domani mattina. — E le camicie? — Le ho portate in lavanderia.', 'Check: the right pronoun for gender and number, pronoun position, and participle agreement with l’ / li / le.'],
  corrections: [
    ['La pizza? L’ho mangiato tutta.', 'La pizza? L’ho mangiata tutta.', 'After la (l’), the participle agrees: mangiata.'],
    ['Voglio lo vedere.', 'Voglio vederlo. / Lo voglio vedere.', 'The pronoun attaches to the infinitive or goes before the modal.']
  ],
  questions: [
    ['When did Leo buy the tickets?', ['Yesterday, online', 'Today, at the box office', 'Last week'], 0, 'Li ho comprati ieri online.'],
    ['Where will Leo pick up the cake?', ['At the pastry shop', 'At the supermarket', 'At Giulia’s house'], 0, 'La ritiro domani mattina in pasticceria.'],
    ['Who will bring the candles?', ['Sara', 'Leo', 'Marco'], 0, 'Le porto io!'],
    ['When did Ines visit the Colosseum?', ['In the morning', 'In the evening', 'At night'], 0, 'L’ho visitato la mattina.'],
    ['What will Ines do with the photos tomorrow?', ['Put them online', 'Print them', 'Delete them'], 0, 'Le metto online domani.'],
    ['Listen. What was he looking for?', ['His glasses', 'His keys', 'His phone'], 0, 'Gli occhiali? Li ho cercati dappertutto.', 'listen'],
    ['Complete: Conosci Anna? Sì, ___ conosco.', ['la', 'lo', 'le'], 0, 'Anna is feminine singular: la.'],
    ['Complete: I libri? ___ ho letti tutti.', ['Li', 'Le', 'L’'], 0, 'Masculine plural: li.'],
    ['Complete: Le lettere? Le ho ___ ieri. (scrivere)', ['scritte', 'scritto', 'scritti'], 0, 'After le: feminine plural participle.'],
    ['Which is correct?', ['Devo chiamarti.', 'Devo ti chiamare.', 'Devo chiamare ti.'], 0, 'Pronoun attached to the infinitive.']
  ]
};

expandedLessons[28] = {
  level: 'A2', title: 'Indirect pronouns', focus: 'Mi, ti, gli, le, ci, vi, gli for “to me / to him / to her…”.',
  objectives: ['Replace a + person with an indirect pronoun.', 'Use indirect pronouns with verbs like dare, dire, scrivere, telefonare, regalare.', 'Use formal Le for “to you”.'],
  explanation: [
    'I pronomi indiretti sostituiscono a + persona: Scrivo a Marco → Gli scrivo. Scrivo a Giulia → Le scrivo. Le forme sono: mi, ti, gli (a lui), le (a lei), Le (a Lei, formale), ci, vi, gli (a loro). Si usano con verbi come dare, dire, chiedere, mandare, regalare, telefonare, rispondere, spiegare. Il pronome va prima del verbo coniugato o si attacca all’infinito: Devo telefonargli.',
    'Indirect object pronouns answer “to whom?”: mi (to me), ti (to you), gli (to him), le (to her), Le (to you, formal), ci (to us), vi (to you all), gli (to them; formal writing also uses loro after the verb). Typical verbs: dare, dire, chiedere, mandare, regalare, telefonare a, rispondere a, spiegare. In the passato prossimo the participle does NOT agree with indirect pronouns: Le ho telefonato (not telefonata).'
  ],
  pronunciation: ['Gli is one sound, like the “lli” in “million”: GLI. Don’t confuse le (to her) and li (them): LE vs LI.', 'Gli ho scritto ieri, ma non mi ha ancora risposto.'],
  words: [
    ['regalare', 'verb', '—', 'to give (as a present)', 'Le regalo un libro per il compleanno.', 'I’m giving her a book for her birthday.'],
    ['spiegare', 'verb', '—', 'to explain', 'Mi spieghi questo esercizio?', 'Will you explain this exercise to me?'],
    ['rispondere', 'verb', '—', 'to reply, answer', 'Gli rispondo domani.', 'I’ll reply to him tomorrow.'],
    ['prestare', 'verb', '—', 'to lend', 'Ci presti la macchina?', 'Will you lend us the car?'],
    ['consigliare', 'verb', '—', 'to advise, recommend', 'Cosa mi consigli?', 'What do you recommend to me?'],
    ['il regalo', 'masculine', 'i regali', 'present, gift', 'Che regalo gli facciamo?', 'What present shall we get him?']
  ],
  construction: 'a + person → pronoun before the verb: Telefono a mia madre → Le telefono. With modal + infinitive: Devo dirgli / Gli devo dire. Passato prossimo: no agreement (Gli ho scritto, Le ho telefonato). Formal: Le mando il preventivo (to you).',
  patterns: [['Cosa regali a tuo padre? Gli regalo una cravatta.', 'What are you giving your father? I’m giving him a tie.'], ['Ti mando l’indirizzo per messaggio.', 'I’ll send you the address by text.'], ['Le confermo l’appuntamento per giovedì.', 'I confirm your appointment for Thursday (formal).']],
  verb: ['Dire · present with indirect pronouns', 'gli dico, le dici, ci dice, vi diciamo, gli dite, mi dicono · passato: gli ho detto'],
  registers: [['Formal', 'Le scrivo per chiederLe un’informazione.', 'I’m writing to ask you for some information.'], ['Informal', 'Ti chiedo un favore: mi presti cinque euro?', 'Can I ask you a favour: will you lend me five euros?']],
  dialogue: [
    ['Ada', 'Sabato è il compleanno di Tommaso. Cosa gli regaliamo?', 'It’s Tommaso’s birthday on Saturday. What shall we give him?'],
    ['Bruno', 'Gli piace cucinare. Potremmo regalargli un corso di cucina.', 'He likes cooking. We could give him a cooking course.'],
    ['Ada', 'Ottima idea! E a sua moglie, Irene, cosa diciamo?', 'Great idea! And what do we tell his wife, Irene?'],
    ['Bruno', 'Le telefono io stasera e le spiego tutto.', 'I’ll ring her tonight and explain everything to her.'],
    ['Ada', 'Mi mandi poi il link del corso?', 'Will you send me the course link afterwards?'],
    ['Bruno', 'Certo, te lo mando subito. Ci dividiamo la spesa?', 'Of course, I’ll send it to you right away. Shall we split the cost?'],
    ['Ada', 'Sì, ti do la mia parte domani.', 'Yes, I’ll give you my share tomorrow.']
  ],
  reading: ['Gentile signora Conti, Le scrivo per confermarLe la visita dell’appartamento di via Manzoni, martedì alle 17. Il proprietario mi ha chiesto di mostrarLe anche la cantina. Se ha domande, mi può telefonare al numero qui sotto. Ai suoi figli abbiamo già mandato le foto, come ci hanno chiesto. Cordiali saluti, Matteo Galli, Agenzia Casa Più.', 'What will be shown to Mrs Conti besides the flat, and what was sent to her children?', 'The cellar; the photos.'],
  listening: ['Ho chiesto a Marta di aiutarmi con il trasloco, ma non mi ha ancora risposto. Le scrivo di nuovo stasera.', 'Listen. What did the speaker ask Marta, and what will he do tonight?', 'To help with the move; write to her again.'],
  speaking: 'Talk about presents: what you gave three people last year (gli / le / ci…) and what people gave you.',
  writing: ['Write a short message to a colleague explaining what you told the boss and what you will send to the clients.', 'Ciao Marco, ho parlato con la direttrice: le ho spiegato il problema delle consegne e le ho chiesto più tempo. Ai clienti di Torino scrivo domani: gli mando un’email per scusarci. Ti mando invece il nuovo calendario entro stasera. A presto, Ilaria.', 'Check: the right pronoun (gli / le / ti) before the verb, and no participle agreement with indirect pronouns (le ho spiegato).'],
  corrections: [
    ['Ho telefonato a lei e le ho telefonata ancora.', 'Le ho telefonato due volte.', 'Le already means “to her”, and the participle does not agree with an indirect pronoun.'],
    ['Lo scrivo una lettera a Paolo.', 'Gli scrivo una lettera.', 'To him = gli, not lo (direct object).']
  ],
  questions: [
    ['Whose birthday is on Saturday?', ['Tommaso’s', 'Irene’s', 'Bruno’s'], 0, 'Il compleanno di Tommaso.'],
    ['What present do they choose?', ['A cooking course', 'A book', 'A tie'], 0, 'Un corso di cucina.'],
    ['Who will phone Irene?', ['Bruno', 'Ada', 'Tommaso'], 0, 'Le telefono io stasera.'],
    ['When is the flat viewing?', ['Tuesday at 5 p.m.', 'Monday at 10 a.m.', 'Thursday at 5 p.m.'], 0, 'Martedì alle 17.'],
    ['Who has already received the photos?', ['Mrs Conti’s children', 'The owner', 'Mrs Conti'], 0, 'Ai suoi figli abbiamo già mandato le foto.'],
    ['Listen. Why will he write to Marta again?', ['She hasn’t answered yet', 'She said no', 'She lost his number'], 0, 'Non mi ha ancora risposto.', 'listen'],
    ['Complete: Scrivo a mio fratello → ___ scrivo.', ['Gli', 'Lo', 'Le'], 0, 'A lui = gli.'],
    ['Complete: Telefono alla nonna → ___ telefono.', ['Le', 'La', 'Gli'], 0, 'A lei = le.'],
    ['Complete: Le ho ___ un messaggio. (mandare)', ['mandato', 'mandata', 'mandate'], 0, 'No agreement with indirect pronouns.'],
    ['Formal: “I’ll send you the quote.”', ['Le mando il preventivo.', 'La mando il preventivo.', 'Ti mando il preventivo, signora.'], 0, 'Formal indirect: Le.']
  ]
};

expandedLessons[29] = {
  level: 'A2', title: 'Piacere', focus: 'Likes and dislikes with piacere, and similar verbs (mancare, servire, interessare).',
  objectives: ['Use piace / piacciono with the indirect pronoun.', 'Talk about likes in the past (mi è piaciuto).', 'Use verbs that work like piacere: mancare, servire, interessare.'],
  explanation: [
    'Con piacere la cosa che piace è il soggetto, la persona è il complemento indiretto: Mi piace il mare (singolare), Mi piacciono i gatti (plurale), Mi piace leggere (infinito → singolare). Con un nome: A Marco piace il calcio; A me piace, a te no. Funzionano allo stesso modo mancare (Mi manchi), servire (Mi serve una penna), interessare (Ti interessa l’arte?).',
    'Think “X is pleasing to me”: the liked thing decides the verb form — piace (one thing or an infinitive) or piacciono (plural). The person is an indirect pronoun (mi, ti, gli, le, ci, vi, gli) or a + noun. For emphasis or contrast use a me, a te, a lui: A me piace, a lei no. Same pattern: mancare (to miss — Mi manca casa), servire (to need), interessare (to interest), bastare (to be enough).'
  ],
  pronunciation: ['Piacciono has a long cc: PYAC-cho-no, stress on the first syllable. Piace: PYA-che.', 'Mi piacciono molto i film italiani, ma mi piace di più leggere.'],
  words: [
    ['piacere', 'verb (essere)', '—', 'to be pleasing, to like', 'Ti piace il jazz?', 'Do you like jazz?'],
    ['mancare', 'verb (essere)', '—', 'to be missing, to miss', 'Mi mancano i miei amici.', 'I miss my friends.'],
    ['servire', 'verb (essere)', '—', 'to be needed', 'Ci servono due sedie.', 'We need two chairs.'],
    ['interessare', 'verb (essere)', '—', 'to interest', 'Non mi interessa la politica.', 'Politics doesn’t interest me.'],
    ['il genere', 'masculine', 'i generi', 'genre, kind', 'Che genere di musica ti piace?', 'What kind of music do you like?'],
    ['da morire', 'expression', '—', 'to death, terribly', 'Mi piace da morire!', 'I absolutely love it!']
  ],
  construction: 'Mi / ti / gli / le / ci / vi / gli + piace + singular noun / infinitive; + piacciono + plural noun. A + name / noun + piace: A Luca piacciono le moto. Emphasis: A me sì, a te no. Past: mi è piaciuto/a, mi sono piaciuti/e. Same pattern: mancare, servire, interessare.',
  patterns: [['A mia sorella piacciono i film horror.', 'My sister likes horror films.'], ['Mi piace cucinare, ma non mi piace lavare i piatti.', 'I like cooking, but I don’t like washing up.'], ['Ti manca il tuo paese?', 'Do you miss your country?']],
  verb: ['Piacere · present', 'piaccio, piaci, piace, piacciamo, piacete, piacciono (usually: piace / piacciono)'],
  registers: [['Formal', 'Le piace la cucina piemontese, signor Bianchi?', 'Do you like Piedmontese cooking, Mr Bianchi?'], ['Informal', 'Ti piacciono queste scarpe? Sono nuove!', 'Do you like these shoes? They’re new!']],
  dialogue: [
    ['Emma', 'Cosa ti piace fare nel tempo libero?', 'What do you like doing in your free time?'],
    ['Karim', 'Mi piace tantissimo camminare in montagna. E mi piacciono i giochi da tavolo.', 'I really love hiking in the mountains. And I like board games.'],
    ['Emma', 'A me la montagna non piace molto: preferisco il mare.', 'I don’t really like the mountains: I prefer the sea.'],
    ['Karim', 'E ai tuoi figli cosa piace?', 'And what do your children like?'],
    ['Emma', 'A Nico piace il calcio, a Lia piacciono gli animali. Vuole un cane!', 'Nico likes football, Lia likes animals. She wants a dog!'],
    ['Karim', 'Ti manca la Francia?', 'Do you miss France?'],
    ['Emma', 'Un po’. Mi mancano soprattutto i miei genitori.', 'A bit. I mostly miss my parents.']
  ],
  reading: ['Sondaggio: cosa piace agli italiani nel tempo libero? Al 60% degli intervistati piace guardare serie TV. Ai giovani piacciono soprattutto i videogiochi e la musica dal vivo, mentre agli over 60 piace di più leggere e fare giardinaggio. Lo sport interessa a tutte le età: il calcio è il più seguito, ma piacciono molto anche il ciclismo e il tennis. Al 40% degli italiani manca il tempo per gli hobby.', 'What do people over 60 prefer, and what do 40% of Italians lack?', 'Reading and gardening; time for hobbies.'],
  listening: ['Il concerto mi è piaciuto molto, ma le canzoni nuove non mi sono piaciute per niente.', 'Listen. What did the speaker like and dislike?', 'Liked the concert; didn’t like the new songs at all.'],
  speaking: 'Talk about likes and dislikes: three things you like, two you don’t, what a family member likes, and something you miss.',
  writing: ['Write a short profile (50–70 words) for a language-exchange app about your likes.', 'Ciao! Sono Diego, ho 27 anni e vivo a Bologna. Mi piace molto viaggiare e mi piacciono le lingue: parlo spagnolo e inglese e sto imparando l’italiano. Mi interessano la storia e la fotografia. Non mi piace il caldo! Mi manca il mare della mia città, Valencia. Cerco qualcuno per fare conversazione.', 'Check: piace vs piacciono, the indirect pronoun, and at least one similar verb (mancare, interessare).'],
  corrections: [
    ['Io piaccio la pizza.', 'Mi piace la pizza.', 'The pizza is the subject; the person is an indirect pronoun.'],
    ['Mi piace i cani.', 'Mi piacciono i cani.', 'A plural subject needs piacciono.']
  ],
  questions: [
    ['What does Karim love doing?', ['Hiking in the mountains', 'Swimming', 'Cooking'], 0, 'Mi piace tantissimo camminare in montagna.'],
    ['What does Emma prefer to the mountains?', ['The sea', 'The city', 'The lake'], 0, 'Preferisco il mare.'],
    ['What does Lia want?', ['A dog', 'A football', 'A cat'], 0, 'A Lia piacciono gli animali. Vuole un cane!'],
    ['Who does Emma miss most?', ['Her parents', 'Her friends', 'Her children'], 0, 'Mi mancano soprattutto i miei genitori.'],
    ['What do 60% of people like?', ['Watching TV series', 'Playing football', 'Reading'], 0, 'Al 60% degli intervistati piace guardare serie TV.'],
    ['Listen. How did the speaker find the new songs?', ['Didn’t like them at all', 'Loved them', 'Didn’t hear them'], 0, 'Non mi sono piaciute per niente.', 'listen'],
    ['Complete: Mi ___ i dolci.', ['piacciono', 'piace', 'piaccio'], 0, 'Plural: piacciono.'],
    ['Complete: A Paolo ___ ballare.', ['piace', 'piacciono', 'piaci'], 0, 'Infinitive → singular piace.'],
    ['How do you say “I miss you” to a friend?', ['Mi manchi.', 'Ti manco.', 'Mi manco te.'], 0, 'You are missing to me: mi manchi.'],
    ['Complete: Ci ___ due biglietti. (servire)', ['servono', 'serve', 'serviamo'], 0, 'Plural subject: servono.']
  ]
};

expandedLessons[30] = {
  level: 'A2', title: 'Combined prepositions', focus: 'Di, a, da, in, su + article: del, al, dal, nel, sul…',
  objectives: ['Combine di, a, da, in, su with the definite article.', 'Use the right combined form for places, times and possession.', 'Know when no article is used (a casa, in Italia, in ufficio).'],
  explanation: [
    'Le preposizioni di, a, da, in, su si uniscono all’articolo determinativo: di + il = del, a + la = alla, da + i = dai, in + lo = nello, su + le = sulle. Si usano quando il nome ha l’articolo: Vado al bar, Torno dal medico, Le chiavi sono nella borsa, Il libro è sul tavolo. Con, per, tra non si uniscono (con il, per la). Senza articolo: a casa, a scuola, in banca, in Italia, a Roma.',
    'Pattern: preposition + article → one word. a: al, allo, all’, alla, ai, agli, alle. di: del, dello, dell’, della, dei, degli, delle. da: dal, dallo… in: nel, nello, nell’, nella, nei, negli, nelle. su: sul, sullo… Common article-free expressions: a casa, a letto, in centro, in ufficio, in macchina, in banca, in farmacia, and countries (in Spagna) vs. regions with an adjective (nell’Italia del nord).'
  ],
  pronunciation: ['Double l in the combined forms: AL-lo, DAL-la, NEL-la, SUL-le. Make them clearly longer than single l.', 'Il gatto dorme sulla sedia nella cucina della nonna.'],
  words: [
    ['il cassetto', 'masculine', 'i cassetti', 'drawer', 'Le forbici sono nel cassetto.', 'The scissors are in the drawer.'],
    ['lo scaffale', 'masculine', 'gli scaffali', 'shelf', 'Il dizionario è sullo scaffale.', 'The dictionary is on the shelf.'],
    ['il dentista', 'masculine', 'i dentisti', 'dentist', 'Domani vado dal dentista.', 'Tomorrow I’m going to the dentist’s.'],
    ['la stazione', 'feminine', 'le stazioni', 'station', 'L’hotel è vicino alla stazione.', 'The hotel is near the station.'],
    ['il centro commerciale', 'masculine', 'i centri commerciali', 'shopping centre', 'Ci vediamo al centro commerciale.', 'See you at the shopping centre.'],
    ['l’armadio', 'masculine', 'gli armadi', 'wardrobe', 'Le giacche sono nell’armadio.', 'The jackets are in the wardrobe.']
  ],
  construction: 'Places: vado al / alla / all’ + place; torno dal / dalla + place or person; sono nel / nella + room / container; è sul / sulla + surface. Time: alle otto, dalle nove alle cinque, nel 2020. Possession / part: la porta della cucina, il libro dei bambini.',
  patterns: [['Lavoro dalle nove alle cinque.', 'I work from nine to five.'], ['Il telefono è sul divano, sotto il cuscino.', 'The phone is on the sofa, under the cushion.'], ['Vado dal parrucchiere e poi alla posta.', 'I’m going to the hairdresser’s and then to the post office.']],
  verb: ['Andare · with combined prepositions', 'vado al mercato, vai alla posta, va dal medico, andiamo all’aeroporto, andate ai giardini, vanno dalla nonna'],
  registers: [['Formal', 'Il modulo è disponibile allo sportello o sul sito del Comune.', 'The form is available at the counter or on the town hall website.'], ['Informal', 'Ci vediamo al bar sotto casa?', 'Shall we meet at the café downstairs?']],
  dialogue: [
    ['Nonna', 'Lorenzo, hai visto i miei occhiali?', 'Lorenzo, have you seen my glasses?'],
    ['Lorenzo', 'Hai guardato nella borsa?', 'Have you looked in your bag?'],
    ['Nonna', 'Sì, e anche nel cassetto della cucina.', 'Yes, and also in the kitchen drawer.'],
    ['Lorenzo', 'Forse sono sul tavolo del salotto, vicino ai giornali.', 'Maybe they’re on the living-room table, next to the newspapers.'],
    ['Nonna', 'No… Aspetta! Sono sulla mia testa!', 'No… Wait! They’re on my head!'],
    ['Lorenzo', 'Ah ah! Allora andiamo? Alle dieci dobbiamo essere dal medico.', 'Ha ha! Shall we go then? At ten we have to be at the doctor’s.'],
    ['Nonna', 'Sì, e dopo passiamo dalla farmacia.', 'Yes, and afterwards we’ll stop at the chemist’s.']
  ],
  reading: ['Benvenuti all’Ostello del Sole! La reception è aperta dalle sette alle ventitré. La colazione si serve nella sala al piano terra, dalle sette e mezza alle dieci. Gli asciugamani sono negli armadietti delle camere. Le biciclette si prendono in prestito dal custode. Per andare al centro storico, prendete l’autobus 12 alla fermata davanti all’ostello.', 'Where are the towels, and who lends the bikes?', 'In the lockers in the rooms; the caretaker.'],
  listening: ['Il pacco è arrivato: l’ho messo sullo scaffale dell’ingresso, vicino agli ombrelli.', 'Listen. Where has the parcel been put?', 'On the shelf in the entrance, near the umbrellas.'],
  speaking: 'Describe where things are in your room or kitchen with at least six combined prepositions, then say where you go during a typical week.',
  writing: ['Write a note for a house-sitter explaining where things are.', 'Ciao Anna! Le chiavi della cantina sono nel primo cassetto della cucina. Il cibo del gatto è sullo scaffale in alto, vicino alle tazze. Le lenzuola pulite sono nell’armadio della camera piccola. Il veterinario riceve dalle nove alle dodici, il numero è sul frigorifero. Grazie mille!', 'Check: correct combined forms (nel, sullo, dell’, dalle…), gender and number of the article, and clear locations.'],
  corrections: [
    ['Il libro è su il tavolo.', 'Il libro è sul tavolo.', 'Su + il always combines: sul.'],
    ['Vado alla casa alle sei.', 'Vado a casa alle sei.', '“Home” is a casa, with no article.']
  ],
  questions: [
    ['What is the grandmother looking for?', ['Her glasses', 'Her keys', 'Her bag'], 0, 'Hai visto i miei occhiali?'],
    ['Where were the glasses in the end?', ['On her head', 'In the drawer', 'On the table'], 0, 'Sono sulla mia testa!'],
    ['Where do they have to be at ten?', ['At the doctor’s', 'At the chemist’s', 'At the bank'], 0, 'Alle dieci dobbiamo essere dal medico.'],
    ['When is breakfast served at the hostel?', ['7:30 to 10', '7 to 11', '8 to 10:30'], 0, 'Dalle sette e mezza alle dieci.'],
    ['Which bus goes to the old town?', ['Bus 12', 'Bus 21', 'Bus 2'], 0, 'Prendete l’autobus 12.'],
    ['Listen. What is next to the parcel?', ['The umbrellas', 'The shoes', 'The keys'], 0, 'Vicino agli ombrelli.', 'listen'],
    ['in + lo =', ['nello', 'nel', 'inlo'], 0, 'In + lo = nello.'],
    ['Complete: Torno ___ università alle sei.', ['dall’', 'dal', 'dalla'], 0, 'Da + l’ before a vowel: dall’.'],
    ['Complete: I bambini giocano ___ giardini pubblici.', ['ai', 'agli', 'alle'], 0, 'A + i = ai (giardini).'],
    ['Which needs no article?', ['Vado in banca.', 'Vado nella banca.', 'Vado alla banca.'], 0, 'In banca: fixed expression without article.']
  ]
};

expandedLessons[31] = {
  level: 'A2', title: 'Comparatives', focus: 'Più / meno… di or che, and (così)… come / tanto… quanto.',
  objectives: ['Compare people and things with più / meno + di.', 'Choose che when comparing two adjectives, verbs or quantities.', 'Express equality with come and quanto, and use migliore / peggiore.'],
  explanation: [
    'Per confrontare due persone o cose si usa più / meno + aggettivo + di: Roma è più grande di Firenze. Si usa che quando si confrontano due aggettivi, due verbi, due quantità o due elementi introdotti da preposizione: È più bello che utile, Mi piace più leggere che guardare la TV, In Italia fa più caldo che in Svezia. Per l’uguaglianza: (così) … come oppure (tanto) … quanto. Comparativi irregolari: migliore (più buono), peggiore (più cattivo).',
    'Più / meno + adjective + di + noun or pronoun: Marco è più alto di me. Use che instead of di when comparing two qualities (più simpatico che bello), two verbs (meglio camminare che correre), two quantities (più tè che caffè) or two phrases with prepositions (più caldo a Napoli che a Milano). Equality: è alto come te / è tanto alto quanto te. Irregular: migliore / peggiore (adjectives), meglio / peggio (adverbs).'
  ],
  pronunciation: ['Più is stressed on the u: PYU. Migliore: mil-LYO-re. Peggiore: ped-JO-re.', 'Il treno è più comodo dell’autobus, ma è meno economico.'],
  words: [
    ['più', 'adverb', '—', 'more', 'Questo appartamento è più luminoso.', 'This flat is brighter.'],
    ['meno', 'adverb', '—', 'less', 'Il pullman è meno caro del treno.', 'The coach is cheaper than the train.'],
    ['migliore', 'adjective', 'migliori', 'better', 'Questa pizzeria è migliore di quella.', 'This pizzeria is better than that one.'],
    ['peggiore', 'adjective', 'peggiori', 'worse', 'Il traffico oggi è peggiore di ieri.', 'The traffic today is worse than yesterday.'],
    ['comodo', 'adjective', 'comodi', 'comfortable, convenient', 'La bici è più comoda in città.', 'A bike is more convenient in the city.'],
    ['economico', 'adjective', 'economici', 'cheap, economical', 'Il mercato è più economico del supermercato.', 'The market is cheaper than the supermarket.']
  ],
  construction: 'più / meno + adjective + di (+ article) + noun / pronoun: più veloce dell’autobus, meno alto di me. più / meno … che + adjective / verb / quantity / preposition phrase. Equality: come / quanto. Irregular: migliore, peggiore; meglio, peggio.',
  patterns: [['Mia sorella è più giovane di me.', 'My sister is younger than me.'], ['È più facile parlare che scrivere.', 'It’s easier to speak than to write.'], ['Il nuovo ufficio è grande come il vecchio.', 'The new office is as big as the old one.']],
  verb: ['Essere · comparing', 'sono più alto di te, sei meno stanco di me, è grande come…, siamo migliori di…, siete peggiori di…, sono tanto bravi quanto…'],
  registers: [['Formal', 'Questa soluzione è meno costosa di quella proposta.', 'This solution is less expensive than the one proposed.'], ['Informal', 'Dai, il tuo telefono è molto meglio del mio!', 'Come on, your phone is much better than mine!']],
  dialogue: [
    ['Agente', 'Ho due appartamenti per lei: uno in centro e uno in periferia.', 'I have two flats for you: one in the centre and one on the outskirts.'],
    ['Cliente', 'Qual è più grande?', 'Which is bigger?'],
    ['Agente', 'Quello in periferia: 80 metri quadri. È più grande e anche meno caro dell’altro.', 'The one on the outskirts: 80 square metres. It’s bigger and also cheaper than the other.'],
    ['Cliente', 'E quello in centro?', 'And the one in the centre?'],
    ['Agente', 'È più piccolo, ma è più comodo per i trasporti. E la zona è più vivace che tranquilla.', 'It’s smaller, but more convenient for transport. And the area is more lively than quiet.'],
    ['Cliente', 'Per me è più importante dormire bene che uscire la sera.', 'For me it’s more important to sleep well than to go out in the evening.'],
    ['Agente', 'Allora la periferia è la scelta migliore.', 'Then the outskirts are the best choice.']
  ],
  reading: ['Città a confronto. Milano è più grande di Bologna e offre più lavoro, ma la vita è più cara: un monolocale costa circa il doppio. Bologna è meno caotica di Milano e più comoda da girare in bici. Gli studenti dicono che a Bologna si vive meglio che a Milano, ma molti professionisti preferiscono Milano per la carriera. Il clima? D’inverno fa freddo a Bologna come a Milano.', 'Why is Bologna more convenient, and how is the winter climate compared?', 'It’s easier to get around by bike and less chaotic; it’s as cold in Bologna as in Milan.'],
  listening: ['Il treno è più veloce del pullman, ma il pullman costa meno. Per me è meglio arrivare presto che risparmiare.', 'Listen. Which is faster, which is cheaper, and what does the speaker prefer?', 'The train is faster, the coach cheaper; she prefers arriving early to saving money.'],
  speaking: 'Compare two cities you know, or two ways of travelling: use più … di, meno … di, più … che and come at least once each.',
  writing: ['Write 60–80 words comparing your old job (or school) and your new one.', 'Il mio nuovo lavoro è più interessante del vecchio, ma è anche più stancante. L’ufficio è più vicino a casa, quindi vado a piedi invece che in macchina. I colleghi sono simpatici come quelli di prima. Lo stipendio è migliore, ma ho meno tempo libero. In generale, per me è più importante imparare che guadagnare.', 'Check: di before nouns and pronouns, che before verbs and adjectives, come for equality, and migliore / peggiore.'],
  corrections: [
    ['Luca è più alto che Marco.', 'Luca è più alto di Marco.', 'Comparing two people with one adjective: di.'],
    ['Questo vino è più buono di quello.', 'Questo vino è migliore di quello.', 'Più buono exists, but migliore is the standard comparative of buono.']
  ],
  questions: [
    ['How big is the flat on the outskirts?', ['80 m²', '60 m²', '100 m²'], 0, '80 metri quadri.'],
    ['What is the advantage of the flat in the centre?', ['Better for transport', 'Bigger', 'Cheaper'], 0, 'È più comodo per i trasporti.'],
    ['What matters most to the client?', ['Sleeping well', 'Going out', 'Being near work'], 0, 'Più importante dormire bene che uscire la sera.'],
    ['How does the cost of a studio in Milan compare with Bologna?', ['About double', 'About half', 'The same'], 0, 'Un monolocale costa circa il doppio.'],
    ['Why do many professionals prefer Milan?', ['For their career', 'For the climate', 'For the bikes'], 0, 'Preferiscono Milano per la carriera.'],
    ['Listen. What does the speaker think is better?', ['Arriving early', 'Saving money', 'Travelling at night'], 0, 'È meglio arrivare presto che risparmiare.', 'listen'],
    ['Complete: Il caffè è più forte ___ tè.', ['del', 'che il', 'come'], 0, 'Two nouns: di + article = del.'],
    ['Complete: Mi piace più nuotare ___ correre.', ['che', 'di', 'del'], 0, 'Two verbs: che.'],
    ['Complete: Anna è alta ___ sua madre.', ['come', 'che', 'di più'], 0, 'Equality: come.'],
    ['Irregular comparative of cattivo:', ['peggiore', 'più cattivo di peggio', 'pessimo'], 0, 'Cattivo → peggiore (pessimo is the absolute superlative).']
  ]
};

expandedLessons[32] = {
  level: 'A2', title: 'Imperative', focus: 'Informal (tu, voi) and formal (Lei) commands, positive and negative.',
  objectives: ['Give instructions with the tu, noi and voi imperative.', 'Use the formal Lei imperative (Prenda, Scusi, Vada).', 'Make negative commands and attach pronouns correctly.'],
  explanation: [
    'L’imperativo serve per istruzioni, consigli e inviti. Tu: parla!, prendi!, senti!, finisci! Voi e noi sono uguali al presente: parlate!, andiamo! Il negativo del tu è non + infinito: Non parlare! Il formale (Lei) usa il congiuntivo: parli, prenda, senta, vada, venga, faccia, scusi. Con tu, noi, voi i pronomi si attaccano al verbo (Dimmi!, Prendilo!); con Lei vanno prima (Mi dica, Lo prenda).',
    'Tu: -are → -a (aspetta), -ere / -ire → -i (prendi, senti). Short forms: va’ / vai, fa’ / fai, da’ / dai, di’, sta’ / stai — and with pronouns the consonant doubles: dimmi, fammi, dallo. Negative tu = non + infinitive (non toccare). Lei (formal): -are → -i (aspetti), -ere / -ire → -a (prenda, senta); irregular: vada, venga, faccia, dica, abbia, sia. Pronouns go before the Lei form: Si accomodi, Mi scusi.'
  ],
  pronunciation: ['Stress on the first syllable for the tu form: AS-pet-ta → as-PET-ta; PREN-di, SEN-ti. Doubling with pronouns: DIM-mi, FAM-mi.', 'Scusi, mi dica: per il Duomo vada sempre dritto e poi giri a destra.'],
  words: [
    ['girare', 'verb', '—', 'to turn', 'Giri a sinistra al semaforo.', 'Turn left at the traffic lights (formal).'],
    ['attraversare', 'verb', '—', 'to cross', 'Attraversa sulle strisce!', 'Cross at the zebra crossing!'],
    ['accomodarsi', 'reflexive verb', '—', 'to take a seat, come in', 'Si accomodi, prego.', 'Please come in / take a seat.'],
    ['toccare', 'verb', '—', 'to touch', 'Non toccare, scotta!', 'Don’t touch, it’s hot!'],
    ['il semaforo', 'masculine', 'i semafori', 'traffic lights', 'Al semaforo, vada dritto.', 'At the lights, go straight on.'],
    ['sbagliare', 'verb', '—', 'to make a mistake', 'Non preoccuparti se sbagli.', 'Don’t worry if you make a mistake.']
  ],
  construction: 'Tu: aspetta / prendi / senti / finisci; negative: non + infinitive. Noi / voi: = present (andiamo, aspettate). Lei: aspetti / prenda / senta / finisca; irregular vada, venga, faccia, dica. Pronouns: attached to tu / noi / voi (aiutami, diteglielo), before Lei (mi aiuti).',
  patterns: [['Mi dica, signora, come posso aiutarla?', 'Tell me, madam, how can I help you?'], ['Non preoccuparti, andrà tutto bene.', 'Don’t worry, everything will be fine.'], ['Ragazzi, spegnete i telefoni, per favore.', 'Guys, switch off your phones, please.']],
  verb: ['Andare and fare · imperative', 'tu: va’ / vai, fa’ / fai · Lei: vada, faccia · noi: andiamo, facciamo · voi: andate, fate · non andare, non fare'],
  registers: [['Formal', 'Prego, si sieda e compili questo modulo.', 'Please sit down and fill in this form.'], ['Informal', 'Dai, sbrigati, che perdiamo il treno!', 'Come on, hurry up, we’ll miss the train!']],
  dialogue: [
    ['Turista', 'Scusi, per andare al museo archeologico?', 'Excuse me, how do I get to the archaeological museum?'],
    ['Signore', 'Allora, vada dritto fino al semaforo e poi giri a destra.', 'So, go straight on to the traffic lights and then turn right.'],
    ['Turista', 'È lontano?', 'Is it far?'],
    ['Signore', 'Dieci minuti a piedi. Attraversi la piazza e prenda la seconda strada a sinistra.', 'Ten minutes on foot. Cross the square and take the second street on the left.'],
    ['Turista', 'Grazie mille. C’è un autobus?', 'Thanks very much. Is there a bus?'],
    ['Signore', 'Sì, ma non lo prenda adesso: c’è troppo traffico. Faccia una passeggiata!', 'Yes, but don’t take it now: there’s too much traffic. Have a walk!'],
    ['Turista', 'Va bene, seguo il suo consiglio.', 'OK, I’ll follow your advice.']
  ],
  reading: ['Regole della piscina comunale. Fate la doccia prima di entrare in acqua. Mettete sempre la cuffia. Non correte sul bordo della vasca: è scivoloso. Non mangiate negli spogliatoi. Bambini sotto i 10 anni: venite in piscina solo con un adulto. In caso di problemi, chiamate il bagnino. Buona nuotata!', 'What must you always wear, and who must children under 10 come with?', 'A swimming cap; an adult.'],
  listening: ['Senti, prima di uscire chiudi la finestra, spegni il riscaldamento e non dimenticare le chiavi!', 'Listen. What three things must he do before going out?', 'Close the window, switch off the heating and not forget the keys.'],
  speaking: 'Give directions from your home to a nearby place, first to a friend (tu), then to an older stranger (Lei).',
  writing: ['Write instructions for a friend who is looking after your flat (tu), with at least two negative commands.', 'Ciao Tim! Quando arrivi, apri la porta con la chiave grande. Annaffia le piante ogni due giorni e da’ da mangiare al pesce la mattina. Non aprire la finestra del bagno: si rompe! Non usare la lavatrice dopo le dieci di sera. Se hai problemi, chiamami. Grazie!', 'Check: tu imperative endings, negative with non + infinitive, and attached pronouns (chiamami).'],
  corrections: [
    ['Non parla così forte! (to a friend)', 'Non parlare così forte!', 'The negative tu imperative is non + infinitive.'],
    ['Signora, prendi pure una sedia.', 'Signora, prenda pure una sedia.', 'With Lei, use the formal form: prenda.']
  ],
  questions: [
    ['Where does the tourist want to go?', ['The archaeological museum', 'The station', 'The cathedral'], 0, 'Per andare al museo archeologico?'],
    ['Where should the tourist turn right?', ['At the traffic lights', 'At the square', 'At the church'], 0, 'Vada dritto fino al semaforo e poi giri a destra.'],
    ['Why shouldn’t the tourist take the bus?', ['There’s too much traffic', 'It’s expensive', 'It’s on strike'], 0, 'Non lo prenda adesso: c’è troppo traffico.'],
    ['Why mustn’t you run by the pool?', ['It’s slippery', 'It disturbs others', 'It’s forbidden on Sundays'], 0, 'È scivoloso.'],
    ['Who should you call if there’s a problem at the pool?', ['The lifeguard', 'The manager', 'The police'], 0, 'Chiamate il bagnino.'],
    ['Listen. What should he not forget?', ['The keys', 'His phone', 'The umbrella'], 0, 'Non dimenticare le chiavi!', 'listen'],
    ['Tu imperative of finire:', ['finisci', 'finisca', 'finire'], 0, 'Tu: finisci!'],
    ['Formal imperative of venire:', ['venga', 'vieni', 'veni'], 0, 'Lei: venga.'],
    ['Negative tu: “Don’t worry!”', ['Non preoccuparti!', 'Non ti preoccupi!', 'Non preoccupati!'], 0, 'Non + infinitive with attached pronoun.'],
    ['“Tell me!” (to a friend)', ['Dimmi!', 'Mi di’!', 'Dicami!'], 0, 'Di’ + mi → dimmi.']
  ]
};

expandedLessons[33] = {
  level: 'A2', title: 'Indefinite words', focus: 'Qualcuno, nessuno, ognuno, ogni, alcuni, qualche and the double negative.',
  objectives: ['Use qualcuno / nessuno and the double negative non… nessuno.', 'Use ogni and qualche (always + singular noun).', 'Use alcuni / alcune and ognuno.'],
  explanation: [
    'Qualcuno = una persona non precisata (C’è qualcuno?). Nessuno = zero persone: dopo il verbo serve non (Non c’è nessuno), prima del verbo no (Nessuno è venuto). Ogni e qualche sono invariabili e vogliono il nome singolare: ogni giorno, qualche amico (= alcuni amici). Alcuni / alcune concordano e vogliono il plurale. Ognuno = ogni persona (Ognuno porta qualcosa). Nessuno come aggettivo: Non ho nessun problema.',
    'Qualcuno (someone) vs nessuno (no one): Non ho visto nessuno — Italian keeps both negatives when nessuno follows the verb. Ogni (every) and qualche (some, a few) never change and always take a singular noun: ogni settimana, qualche volta. Alcuni / alcune (some) take a plural noun. Ognuno / ognuna = each one. As an adjective nessuno shortens like un: nessun dubbio, nessuna idea.'
  ],
  pronunciation: ['Qualcuno: kwal-KU-no. Ognuno: on-NYU-no, with the gn sound of “canyon”. Qualche: KWAL-ke.', 'Non c’è nessuno in ufficio: ognuno è in ferie!'],
  words: [
    ['qualcuno', 'pronoun', '—', 'someone, anyone', 'Qualcuno ha chiamato per te.', 'Someone called for you.'],
    ['nessuno', 'pronoun / adjective', '—', 'no one; no, not any', 'Nessuno parla inglese qui.', 'No one speaks English here.'],
    ['ognuno', 'pronoun', '—', 'each one, everyone', 'Ognuno paga il suo.', 'Everyone pays for their own.'],
    ['ogni', 'adjective (invariable)', '—', 'every, each', 'Ogni mattina corro nel parco.', 'Every morning I run in the park.'],
    ['qualche', 'adjective (invariable)', '—', 'some, a few', 'Ho qualche domanda.', 'I have a few questions.'],
    ['alcuni / alcune', 'adjective / pronoun', '—', 'some, a few', 'Alcune amiche vivono all’estero.', 'Some friends live abroad.']
  ],
  construction: 'Non + verb + nessuno / nessun + noun (double negative). Nessuno + verb (no non). Ogni / qualche + singular noun. Alcuni / alcune + plural noun. Ognuno + singular verb. C’è qualcuno? / Non c’è nessuno.',
  patterns: [['C’è qualcuno che parla spagnolo?', 'Is there anyone who speaks Spanish?'], ['Non ho nessuna voglia di uscire.', 'I have no desire at all to go out.'], ['Ogni studente riceve un attestato.', 'Every student receives a certificate.']],
  verb: ['Conoscere · with indefinites', 'conosco qualcuno, non conosco nessuno, ognuno conosce…, conosciamo alcuni vicini, conoscete qualche ristorante?'],
  registers: [['Formal', 'C’è qualcuno che può aiutarmi con questo modulo?', 'Is there someone who can help me with this form?'], ['Informal', 'Nessuno mi ha detto niente!', 'Nobody told me anything!']],
  dialogue: [
    ['Nuova collega', 'Scusa, c’è qualcuno in sala riunioni?', 'Sorry, is there anyone in the meeting room?'],
    ['Davide', 'No, non c’è nessuno. È libera.', 'No, there’s no one. It’s free.'],
    ['Nuova collega', 'Perfetto. Ogni lunedì facciamo la riunione lì, vero?', 'Perfect. Every Monday we have the meeting there, right?'],
    ['Davide', 'Sì. Ognuno porta il suo computer e presenta il suo progetto.', 'Yes. Everyone brings their own computer and presents their project.'],
    ['Nuova collega', 'Ho qualche dubbio sulla presentazione…', 'I have a few doubts about the presentation…'],
    ['Davide', 'Nessun problema: alcuni colleghi ti possono aiutare. Chiedi a Rita!', 'No problem: some colleagues can help you. Ask Rita!'],
    ['Nuova collega', 'Grazie, sei gentilissimo.', 'Thanks, you’re very kind.']
  ],
  reading: ['Festa di quartiere – sabato 14 giugno. Ognuno può portare qualcosa da mangiare o da bere. Alcuni volontari prepareranno la griglia, altri si occuperanno dei giochi per bambini. Non serve nessuna prenotazione e l’ingresso è gratuito per tutti. Se qualcuno ha delle sedie pieghevoli, le porti in piazza venerdì sera. Ogni contributo è benvenuto!', 'Do you need to book, and when should folding chairs be brought?', 'No booking is needed; on Friday evening.'],
  listening: ['Ho bussato alla porta, ma non ha risposto nessuno. Forse qualcuno è in giardino.', 'Listen. What happened when the speaker knocked?', 'Nobody answered.'],
  speaking: 'Describe your building or class: is there anyone who…? Does everyone…? Use qualcuno, nessuno, ogni, qualche and alcuni.',
  writing: ['Write a short notice for your building about a meeting, using at least four indefinite words.', 'Cari vicini, giovedì alle 20 c’è la riunione di condominio nell’atrio. Ognuno può proporre qualche idea per il giardino. Alcuni di noi vorrebbero mettere delle panchine. Se qualcuno non può venire, mi lasci un messaggio. Non ci sono spese: nessuno deve pagare niente. Grazie, Fatima (interno 6).', 'Check: non… nessuno, ogni / qualche + singular, alcuni + plural, ognuno + singular verb.'],
  corrections: [
    ['Ho visto nessuno.', 'Non ho visto nessuno.', 'When nessuno follows the verb, add non before the verb.'],
    ['Ho comprato qualche libri.', 'Ho comprato qualche libro. / Ho comprato alcuni libri.', 'Qualche always takes a singular noun.']
  ],
  questions: [
    ['Is anyone in the meeting room?', ['No, nobody', 'Yes, Rita', 'Yes, the boss'], 0, 'Non c’è nessuno.'],
    ['When is the team meeting?', ['Every Monday', 'Every Friday', 'Once a month'], 0, 'Ogni lunedì.'],
    ['What does everyone bring to the meeting?', ['Their own computer', 'Coffee', 'A report'], 0, 'Ognuno porta il suo computer.'],
    ['Who can help with the presentation?', ['Some colleagues, like Rita', 'Nobody', 'Only the boss'], 0, 'Alcuni colleghi ti possono aiutare. Chiedi a Rita!'],
    ['How much is entry to the street party?', ['Free', '€5', '€10'], 0, 'L’ingresso è gratuito per tutti.'],
    ['Listen. Where might someone be?', ['In the garden', 'At work', 'Upstairs'], 0, 'Forse qualcuno è in giardino.', 'listen'],
    ['Complete: Non conosco ___ in questa città.', ['nessuno', 'qualcuno', 'ognuno'], 0, 'Non… nessuno.'],
    ['Complete: Ci vediamo ___ settimana.', ['ogni', 'ognuna', 'alcune'], 0, 'Ogni + singular.'],
    ['Same meaning as “qualche giorno”:', ['alcuni giorni', 'ogni giorno', 'nessun giorno'], 0, 'Qualche + singular = alcuni + plural.'],
    ['Complete: Non ho ___ idea.', ['nessuna', 'nessun', 'nessuno'], 0, 'Idea is feminine: nessuna.']
  ]
};

expandedLessons[34] = {
  level: 'A2', title: 'Frequency', focus: 'Adverbs and expressions of frequency, and where to put them.',
  objectives: ['Say how often you do things with sempre, spesso, a volte, raramente, mai.', 'Use expressions like una volta alla settimana, ogni tanto, tutti i giorni.', 'Place frequency words correctly, including with the passato prossimo.'],
  explanation: [
    'Gli avverbi di frequenza dicono quanto spesso facciamo qualcosa: sempre, quasi sempre, di solito, spesso, a volte / qualche volta, ogni tanto, raramente, quasi mai, mai. Di solito vanno dopo il verbo (Vado spesso al cinema); con il passato prossimo sempre, spesso e mai vanno tra ausiliare e participio (Sono sempre arrivato puntuale). Di solito e a volte possono stare all’inizio della frase. Altre espressioni: una volta al giorno, due volte alla settimana, tutti i giorni, ogni mese.',
    'Scale: sempre > quasi sempre > di solito > spesso > a volte / qualche volta / ogni tanto > raramente > quasi mai > (non…) mai. Position: after the conjugated verb (mangio spesso fuori), between auxiliary and participle (ho sempre lavorato), or at the start for di solito, a volte, ogni tanto. Number of times: una volta / due volte + al giorno, alla settimana, al mese, all’anno.'
  ],
  pronunciation: ['Raramente: ra-ra-MEN-te. Settimana: set-ti-MA-na, with a long tt. Ogni tanto: ON-nyi TAN-to.', 'Di solito vado in palestra tre volte alla settimana.'],
  words: [
    ['di solito', 'expression', '—', 'usually', 'Di solito ceno alle otto.', 'I usually have dinner at eight.'],
    ['ogni tanto', 'expression', '—', 'every now and then', 'Ogni tanto mangio sushi.', 'Every now and then I eat sushi.'],
    ['raramente', 'adverb', '—', 'rarely', 'Raramente guardo la TV.', 'I rarely watch TV.'],
    ['la volta', 'feminine', 'le volte', 'time (occasion)', 'Lo vedo due volte al mese.', 'I see him twice a month.'],
    ['quasi', 'adverb', '—', 'almost', 'Non bevo quasi mai alcol.', 'I almost never drink alcohol.'],
    ['l’abitudine', 'feminine', 'le abitudini', 'habit', 'È una buona abitudine.', 'It’s a good habit.']
  ],
  construction: 'Verb + sempre / spesso / raramente: Leggo spesso. Auxiliary + sempre / spesso / mai + participle: Non ho mai visto… Start of the sentence: Di solito / A volte / Ogni tanto… Times: una volta + al giorno / alla settimana / al mese / all’anno. Question: Quante volte…? Ogni quanto…?',
  patterns: [['Quante volte alla settimana fai sport?', 'How many times a week do you do sport?'], ['Non sono mai stato in Sardegna.', 'I’ve never been to Sardinia.'], ['Ogni quanto passa l’autobus? Ogni venti minuti.', 'How often does the bus come? Every twenty minutes.']],
  verb: ['Andare · with frequency words', 'vado sempre, vai spesso, va raramente, non andiamo mai · sono sempre andato/a, non sono mai andato/a'],
  registers: [['Formal', 'Con quale frequenza prende questo farmaco?', 'How often do you take this medicine?'], ['Informal', 'Vai spesso in discoteca?', 'Do you often go clubbing?']],
  dialogue: [
    ['Ricercatrice', 'Posso farle qualche domanda sulle sue abitudini? Quante volte alla settimana cucina?', 'May I ask you a few questions about your habits? How many times a week do you cook?'],
    ['Signor Ferri', 'Cucino quasi tutti i giorni. Solo il sabato mangiamo fuori.', 'I cook almost every day. Only on Saturdays do we eat out.'],
    ['Ricercatrice', 'E fa sport?', 'And do you do any sport?'],
    ['Signor Ferri', 'Vado in bici due volte alla settimana e ogni tanto nuoto.', 'I cycle twice a week and swim every now and then.'],
    ['Ricercatrice', 'Guarda spesso la TV?', 'Do you watch TV often?'],
    ['Signor Ferri', 'Raramente. Preferisco leggere. Non ho mai avuto la TV in camera.', 'Rarely. I prefer reading. I’ve never had a TV in the bedroom.'],
    ['Ricercatrice', 'Ottimo. Grazie mille per il suo tempo!', 'Excellent. Thank you very much for your time!']
  ],
  reading: ['Le abitudini degli italiani con il caffè. Quasi tutti bevono il caffè ogni giorno, di solito al mattino a colazione e dopo pranzo. Molti lo prendono al bar almeno una volta al giorno, in piedi al bancone. Il cappuccino si beve raramente dopo le undici e quasi mai dopo i pasti. Il caffè americano? Lo ordinano soprattutto i turisti.', 'When do Italians usually drink coffee, and when do they almost never drink cappuccino?', 'At breakfast and after lunch; after meals.'],
  listening: ['L’autobus 7 passa ogni quindici minuti, ma la domenica passa solo una volta all’ora.', 'Listen. How often does the number 7 bus run on weekdays and on Sundays?', 'Every fifteen minutes; once an hour on Sundays.'],
  speaking: 'Interview a partner about their habits: food, sport, screens, family visits. Use quante volte…? and answer with at least six different frequency expressions.',
  writing: ['Write 60–80 words about your weekly routine and habits.', 'Di solito mi alzo alle sette e faccio colazione a casa. Vado al lavoro in bici quasi tutti i giorni, ma quando piove prendo l’autobus. Due volte alla settimana vado a lezione di italiano. Ogni tanto esco con i colleghi il venerdì sera. Non mangio quasi mai carne e raramente bevo alcol. La domenica telefono sempre ai miei genitori.', 'Check: a range of frequency words, correct position (vado spesso; non ho mai…), and volte + al / alla.'],
  corrections: [
    ['Mai vado al cinema.', 'Non vado mai al cinema.', 'Mai after the verb needs non before it.'],
    ['Faccio sport due volte in settimana.', 'Faccio sport due volte alla settimana.', 'The usual pattern is volte + alla settimana / al mese.']
  ],
  questions: [
    ['How often does Mr Ferri cook?', ['Almost every day', 'Twice a week', 'Rarely'], 0, 'Cucino quasi tutti i giorni.'],
    ['When does his family eat out?', ['On Saturdays', 'On Sundays', 'Every Friday'], 0, 'Solo il sabato mangiamo fuori.'],
    ['How often does he cycle?', ['Twice a week', 'Every day', 'Once a month'], 0, 'Vado in bici due volte alla settimana.'],
    ['What does Mr Ferri prefer to watching TV?', ['Reading', 'Cycling', 'Cooking'], 0, 'Preferisco leggere.'],
    ['When is cappuccino rarely drunk?', ['After eleven', 'At breakfast', 'On holiday'], 0, 'Si beve raramente dopo le undici.'],
    ['Listen. How often does the bus run on Sundays?', ['Once an hour', 'Every fifteen minutes', 'Every half hour'], 0, 'La domenica passa solo una volta all’ora.', 'listen'],
    ['Put in order: ho / mai / non / visto / Venezia', ['Non ho mai visto Venezia.', 'Non mai ho visto Venezia.', 'Mai non ho visto Venezia.'], 0, 'Non + auxiliary + mai + participle.'],
    ['Which is the most frequent?', ['quasi sempre', 'spesso', 'ogni tanto'], 0, 'Quasi sempre is near the top of the scale.'],
    ['Ask “How often?”', ['Ogni quanto?', 'Quanto tempo fa?', 'Da quando?'], 0, 'Ogni quanto = how often.'],
    ['Complete: Vado dal dentista una volta ___ anno.', ['all’', 'al', 'per'], 0, 'Una volta all’anno.']
  ]
};

expandedLessons[35] = {
  level: 'A2', title: 'Connectors', focus: 'Linking ideas with perché, quindi, però, mentre, se, quando, anche se, invece.',
  objectives: ['Give reasons and consequences with perché, siccome, quindi, allora.', 'Contrast ideas with ma, però, invece, anche se.', 'Link time and conditions with quando, mentre, se, prima di, dopo.'],
  explanation: [
    'I connettivi collegano le frasi. Causa: perché (dopo la frase principale), siccome (all’inizio): Siccome piove, resto a casa. Conseguenza: quindi, allora, per questo. Contrasto: ma, però, invece, anche se (= although). Tempo: quando, mentre, prima di + infinito, dopo + infinito passato o dopo che. Condizione: se + presente (Se hai tempo, chiamami).',
    'Reason: perché (because) normally follows the main clause; siccome (since / as) starts the sentence. Result: quindi, allora, per questo (so, therefore). Contrast: ma / però (but), invece (instead, whereas), anche se (even though). Time: quando, mentre, prima di + infinitive (prima di uscire), dopo aver + participle (dopo aver mangiato). Condition: se + present / future. Connectors make A2 speaking and writing sound much more natural.'
  ],
  pronunciation: ['Perché ends with a closed é: per-KÉ. Siccome: sik-KO-me. Però is stressed at the end: pe-RÒ.', 'Siccome era tardi, abbiamo preso un taxi, anche se costava molto.'],
  words: [
    ['perché', 'conjunction', '—', 'because; why', 'Resto a casa perché sono stanco.', 'I’m staying home because I’m tired.'],
    ['siccome', 'conjunction', '—', 'since, as', 'Siccome non c’è latte, prendo un tè.', 'Since there’s no milk, I’ll have tea.'],
    ['quindi', 'conjunction', '—', 'so, therefore', 'Ho perso il treno, quindi arrivo tardi.', 'I missed the train, so I’ll be late.'],
    ['però', 'conjunction', '—', 'but, however', 'È caro, però è bellissimo.', 'It’s expensive, but it’s beautiful.'],
    ['invece', 'adverb', '—', 'instead, whereas', 'Io bevo tè, mio marito invece beve caffè.', 'I drink tea, whereas my husband drinks coffee.'],
    ['anche se', 'conjunction', '—', 'even though, although', 'Esco anche se piove.', 'I’m going out even though it’s raining.']
  ],
  construction: 'Main clause + perché + reason. Siccome + reason, main clause. Fact, quindi / allora + result. Idea, ma / però + contrast; A…, B invece… Anche se + indicative. Prima di + infinitive; dopo aver / essere + participle. Se + present, present / future / imperative.',
  patterns: [['Siccome lavoro domani, stasera non esco.', 'Since I’m working tomorrow, I’m not going out tonight.'], ['Prima di partire, controlla il passaporto.', 'Before leaving, check your passport.'], ['Dopo aver cenato, abbiamo fatto una passeggiata.', 'After having dinner, we went for a walk.']],
  verb: ['Fare · in linked sentences', 'Se fa bel tempo, facciamo un picnic. · Siccome faceva freddo, abbiamo fatto il fuoco. · Dopo aver fatto la spesa, torno a casa.'],
  registers: [['Formal', 'La riunione è rinviata, quindi La preghiamo di non venire in ufficio.', 'The meeting is postponed, so we ask you not to come to the office.'], ['Informal', 'Volevo venire, però mi è venuto il mal di testa.', 'I wanted to come, but I got a headache.']],
  dialogue: [
    ['Giada', 'Vieni alla festa di Simone sabato?', 'Are you coming to Simone’s party on Saturday?'],
    ['Paolo', 'Vorrei, ma non so se ce la faccio, perché lavoro fino alle nove.', 'I’d like to, but I don’t know if I’ll make it, because I work until nine.'],
    ['Giada', 'Non importa. Anche se arrivi tardi, la festa dura fino all’una.', 'It doesn’t matter. Even if you arrive late, the party goes on until one.'],
    ['Paolo', 'Allora vengo! Siccome è lontano, però, prendo la macchina.', 'Then I’m coming! Since it’s far, though, I’ll take the car.'],
    ['Giada', 'Se prendi la macchina, puoi passare a prendermi?', 'If you take the car, can you pick me up?'],
    ['Paolo', 'Certo. Prima di venire ti scrivo un messaggio.', 'Of course. Before I come I’ll text you.'],
    ['Giada', 'Perfetto, così non ti aspetto in strada.', 'Perfect, so I won’t wait for you in the street.']
  ],
  reading: ['Ho studiato in Italia per un anno. All’inizio è stato difficile perché non capivo quasi niente. Siccome vivevo con tre ragazze italiane, però, parlavo italiano tutti i giorni, quindi ho fatto progressi velocemente. Le lezioni erano interessanti, anche se alcuni professori parlavano molto in fretta. I miei amici stranieri, invece, vivevano insieme e parlavano sempre inglese. Vorrei tanto tornarci!', 'Why did the writer improve quickly, and how were her foreign friends different?', 'She lived with Italian flatmates and spoke Italian every day; they lived together and always spoke English.'],
  listening: ['Siccome il volo era in ritardo, abbiamo perso la coincidenza, quindi abbiamo dormito in albergo a Francoforte.', 'Listen. Why did they miss the connection, and what happened next?', 'The flight was late; they slept in a hotel in Frankfurt.'],
  speaking: 'Talk about a decision you made (moving, a job, a course): why, what the problems were, and what happened, using at least six connectors.',
  writing: ['Write a short paragraph (70–90 words) about the advantages and disadvantages of living in a big city.', 'Vivere in una grande città ha molti vantaggi. Per esempio, ci sono tanti servizi e quindi è facile trovare lavoro. Siccome i mezzi pubblici funzionano bene, non serve la macchina. Però la vita è cara e c’è molto rumore. In campagna, invece, si vive con calma, anche se è difficile spostarsi. Secondo me, se sei giovane, la città è la scelta migliore.', 'Check: at least one connector each for reason, result, contrast and condition, and correct position of perché / siccome.'],
  corrections: [
    ['Perché piove, resto a casa.', 'Siccome piove, resto a casa. / Resto a casa perché piove.', 'At the start of the sentence, use siccome for the reason.'],
    ['Prima di uscire, ho chiuso la porta e dopo di mangiare ho dormito.', 'Prima di uscire ho chiuso la porta, e dopo aver mangiato ho dormito.', 'Dopo takes aver / essere + participle, not di + infinitive.']
  ],
  questions: [
    ['Why might Paolo not make it to the party?', ['He works until nine', 'He is ill', 'He has no car'], 0, 'Perché lavoro fino alle nove.'],
    ['Until what time does the party go on?', ['One a.m.', 'Midnight', 'Two a.m.'], 0, 'La festa dura fino all’una.'],
    ['Why will Paolo take the car?', ['Because it’s far', 'Because it will rain', 'To bring drinks'], 0, 'Siccome è lontano, prendo la macchina.'],
    ['Why was the start difficult for the student?', ['She understood almost nothing', 'She had no friends', 'The lessons were boring'], 0, 'Perché non capivo quasi niente.'],
    ['What was the problem with some professors?', ['They spoke very fast', 'They were absent', 'They spoke English'], 0, 'Alcuni professori parlavano molto in fretta.'],
    ['Listen. Where did they sleep?', ['In a hotel in Frankfurt', 'At the airport', 'On the plane'], 0, 'Abbiamo dormito in albergo a Francoforte.', 'listen'],
    ['Complete: ___ non avevo fame, non ho cenato.', ['Siccome', 'Quindi', 'Anche se'], 0, 'Reason at the start: siccome.'],
    ['Complete: Ho studiato tanto, ___ ho passato l’esame.', ['quindi', 'anche se', 'mentre'], 0, 'Result: quindi.'],
    ['Complete: Esco ___ fa freddo.', ['anche se', 'siccome', 'quindi'], 0, 'Contrast: even though = anche se.'],
    ['“After eating” in Italian:', ['dopo aver mangiato', 'dopo di mangiare', 'dopo mangiando'], 0, 'Dopo + aver + participle.']
  ]
};

expandedLessons[36] = {
  level: 'A2', title: 'Travel', focus: 'Delays, connections, strikes and platform changes on a train journey.',
  objectives: ['Understand station announcements about delays, cancellations and platforms.', 'Ask about connections and alternatives politely.', 'Explain a travel problem and ask for a refund or change.'],
  explanation: [
    'In viaggio possono esserci problemi: il treno è in ritardo, è stato soppresso (cancellato), c’è uno sciopero, il binario è cambiato. Per chiedere: Da quale binario parte il regionale per Verona? Ho perso la coincidenza: cosa posso fare? Posso cambiare il biglietto? Gli annunci usano il futuro e il passivo: Il treno partirà dal binario 6, Il treno è stato soppresso.',
    'Key travel problems: il ritardo (delay), la soppressione (cancellation), lo sciopero (strike), la coincidenza (connection), il cambio binario (platform change). Useful requests: Posso prendere il treno successivo con questo biglietto? Ho diritto a un rimborso? Announcements: Il treno… è in arrivo al binario…, viaggia con un ritardo previsto di… minuti, partirà dal binario… invece che dal binario…'
  ],
  pronunciation: ['Binario: bi-NA-ryo. Coincidenza: ko-in-chi-DEN-tsa. Sciopero: SHO-pe-ro, stress on the first syllable.', 'Scusi, il regionale per Verona parte dal binario sei o dal sette?'],
  words: [
    ['il binario', 'masculine', 'i binari', 'platform, track', 'Il treno parte dal binario 3.', 'The train leaves from platform 3.'],
    ['la coincidenza', 'feminine', 'le coincidenze', 'connection', 'A Bologna ho una coincidenza per Rimini.', 'In Bologna I have a connection to Rimini.'],
    ['il ritardo', 'masculine', 'i ritardi', 'delay', 'Il treno ha venti minuti di ritardo.', 'The train is twenty minutes late.'],
    ['lo sciopero', 'masculine', 'gli scioperi', 'strike', 'Venerdì c’è sciopero dei treni.', 'There’s a train strike on Friday.'],
    ['soppresso', 'adjective', 'soppressi', 'cancelled (train)', 'Il treno delle 8 è stato soppresso.', 'The 8 o’clock train has been cancelled.'],
    ['il rimborso', 'masculine', 'i rimborsi', 'refund', 'Per ritardi di un’ora si ha diritto a un rimborso.', 'For delays of an hour you are entitled to a refund.']
  ],
  construction: 'Asking: Da quale binario parte…? A che ora arriva…? Problems: Ho perso la coincidenza / Il mio treno è stato soppresso. Requests: Posso prendere il prossimo treno? Ho diritto al rimborso? Announcements: future (partirà) and passive (è stato soppresso).',
  patterns: [['Il treno per Napoli viaggia con un ritardo di 15 minuti.', 'The train to Naples is running 15 minutes late.'], ['A causa dello sciopero, alcuni treni potranno subire variazioni.', 'Because of the strike, some trains may be changed.'], ['Con questo biglietto posso prendere il treno successivo?', 'Can I take the next train with this ticket?']],
  verb: ['Partire · present, future and passato prossimo', 'parto, parti, parte… · partirò, partirai, partirà… · sono partito/a'],
  registers: [['Formal', 'Mi scusi, il mio treno è stato soppresso. Che alternative ci sono?', 'Excuse me, my train has been cancelled. What alternatives are there?'], ['Informal', 'Il treno è in ritardo: arrivo mezz’ora dopo, scusa!', 'The train’s late: I’ll arrive half an hour later, sorry!']],
  dialogue: [
    ['Viaggiatrice', 'Buongiorno. Avevo il Frecciarossa delle 9:10 per Roma, ma è in ritardo di un’ora.', 'Good morning. I had the 9:10 Frecciarossa to Rome, but it’s an hour late.'],
    ['Impiegato', 'Sì, c’è stato un guasto sulla linea. Ha una coincidenza a Roma?', 'Yes, there was a fault on the line. Do you have a connection in Rome?'],
    ['Viaggiatrice', 'Sì, alle 13 per Lecce. Così la perdo!', 'Yes, at 1 p.m. to Lecce. This way I’ll miss it!'],
    ['Impiegato', 'Non si preoccupi. Le cambio il biglietto sul treno successivo, alle 14:05, senza costi.', 'Don’t worry. I’ll change your ticket to the next train, at 14:05, at no cost.'],
    ['Viaggiatrice', 'Grazie. E per il ritardo ho diritto a un rimborso?', 'Thank you. And am I entitled to a refund for the delay?'],
    ['Impiegato', 'Sì, al 25% del prezzo. Compili il modulo online dopo il viaggio.', 'Yes, 25% of the price. Fill in the form online after the journey.'],
    ['Viaggiatrice', 'Perfetto, molto gentile.', 'Perfect, very kind of you.']
  ],
  reading: ['Avviso ai viaggiatori. Venerdì 7 marzo, dalle 21 di giovedì alle 21 di venerdì, è previsto uno sciopero nazionale del personale ferroviario. Sono garantiti i treni regionali nelle fasce orarie 6–9 e 18–21. Le Frecce circoleranno regolarmente. Chi ha già acquistato un biglietto per un treno cancellato può chiedere il rimborso completo o cambiare il viaggio senza costi.', 'Which regional trains are guaranteed during the strike, and what can people with a cancelled train do?', 'Those between 6–9 and 18–21; get a full refund or change the journey free of charge.'],
  listening: ['Attenzione: il treno regionale 2104 per Venezia partirà dal binario 9 invece che dal binario 4.', 'Listen. What has changed for the train to Venice?', 'The platform: it will leave from platform 9 instead of 4.'],
  speaking: 'At the ticket office (role-play): your train is cancelled and you have a connection. Explain the problem, ask for alternatives and ask about a refund.',
  writing: ['Write a message to a friend who is waiting for you, explaining a train problem and your new arrival time.', 'Ciao Elisa, brutte notizie: il mio treno è stato soppresso per un guasto. Ho già cambiato il biglietto e prendo il regionale delle 16:20, che arriva a Firenze alle 18:05, binario 7. Mi dispiace tanto per il ritardo! Se non puoi venire in stazione, prendo un taxi. A dopo!', 'Check: the problem (soppresso / ritardo), the solution, the new times and platform, and an apology.'],
  corrections: [
    ['Il treno è cancellato da sciopero.', 'Il treno è stato soppresso a causa dello sciopero.', 'Use a causa di for the reason; soppresso is the usual railway word.'],
    ['Ho perso la connessione a Bologna.', 'Ho perso la coincidenza a Bologna.', 'A connecting train is la coincidenza; connessione is for the internet.']
  ],
  questions: [
    ['How late is the Frecciarossa?', ['One hour', 'Twenty minutes', 'Two hours'], 0, 'È in ritardo di un’ora.'],
    ['What caused the delay?', ['A fault on the line', 'A strike', 'Bad weather'], 0, 'C’è stato un guasto sulla linea.'],
    ['What time is the new train to Lecce?', ['14:05', '13:00', '15:10'], 0, 'Sul treno successivo, alle 14:05.'],
    ['How much refund can she get?', ['25% of the price', 'The full price', 'Nothing'], 0, 'Al 25% del prezzo.'],
    ['Which trains will run normally during the strike?', ['The Frecce', 'All regional trains', 'None'], 0, 'Le Frecce circoleranno regolarmente.'],
    ['Listen. Which platform will the Venice train leave from now?', ['Platform 9', 'Platform 4', 'Platform 2'], 0, 'Partirà dal binario 9 invece che dal binario 4.', 'listen'],
    ['What is la coincidenza?', ['A connecting train', 'A coincidence fee', 'A seat reservation'], 0, 'Coincidenza = connection.'],
    ['What does soppresso mean for a train?', ['Cancelled', 'Full', 'Delayed'], 0, 'Soppresso = cancelled.'],
    ['Ask politely: “Can I take the next train?”', ['Posso prendere il treno successivo?', 'Prendo il treno dopo, va?', 'Voglio il prossimo treno subito.'], 0, 'Posso + infinitive.'],
    ['Complete: Il treno ___ dal binario 2. (partire, future)', ['partirà', 'partiva', 'parta'], 0, 'Announcements often use the future.']
  ]
};

expandedLessons[37] = {
  level: 'A2', title: 'Recruiter calls', focus: 'A first phone call with a recruiter: availability, experience and arranging an interview.',
  objectives: ['Answer a recruiter’s call formally with Lei.', 'Talk about your availability, experience and notice period.', 'Arrange or move an interview and confirm details.'],
  explanation: [
    'Quando un selezionatore (recruiter) ti chiama, usa il Lei: Sì, sono io. Mi dica. Ti chiederà se sei ancora interessato alla posizione, la tua disponibilità (Quando può iniziare? È disponibile per un colloquio?) e la tua esperienza. Rispondi con frasi chiare: Sono disponibile da lunedì, Ho un preavviso di un mese, Lavoro nel settore da tre anni. Alla fine conferma data, ora e luogo del colloquio.',
    'Typical recruiter questions: È ancora interessato/a alla posizione? Attualmente lavora? Qual è la sua disponibilità? Ha un periodo di preavviso? Quali sono le sue aspettative economiche? Useful answers: Sì, sono molto interessato/a; Posso iniziare subito / dal 1° del mese; Preferirei un colloquio di mattina; Potremmo spostarlo a giovedì? Always repeat back the date, time and address, and ask for the interviewer’s name.'
  ],
  pronunciation: ['Colloquio: kol-LO-kwyo, long ll. Disponibile: di-spo-NI-bi-le. Preavviso: pre-av-VI-zo.', 'Sono disponibile per un colloquio giovedì mattina, dalle nove in poi.'],
  words: [
    ['il colloquio', 'masculine', 'i colloqui', 'job interview', 'Ho un colloquio martedì alle dieci.', 'I have an interview on Tuesday at ten.'],
    ['la posizione', 'feminine', 'le posizioni', 'position, job', 'La posizione è a tempo pieno.', 'The position is full-time.'],
    ['disponibile', 'adjective', 'disponibili', 'available', 'Sono disponibile anche il sabato.', 'I’m also available on Saturdays.'],
    ['il preavviso', 'masculine', 'i preavvisi', 'notice period', 'Ho un mese di preavviso.', 'I have a month’s notice.'],
    ['il selezionatore', 'masculine', 'i selezionatori', 'recruiter', 'Il selezionatore mi richiama domani.', 'The recruiter is calling me back tomorrow.'],
    ['il contratto a tempo determinato', 'masculine', 'i contratti…', 'fixed-term contract', 'Offrono un contratto a tempo determinato di un anno.', 'They’re offering a one-year fixed-term contract.']
  ],
  construction: 'Opening: Sì, sono io. Mi dica. / La ringrazio per la chiamata. Availability: Sono disponibile + day / time; Posso iniziare + date. Experience: Lavoro come… da…; Ho lavorato per… Moving: Sarebbe possibile spostare il colloquio a…? Confirming: Allora ci vediamo giovedì alle 10 in via… Con chi devo parlare?',
  patterns: [['Sì, sono ancora molto interessata alla posizione.', 'Yes, I’m still very interested in the position.'], ['Potrei iniziare dal primo ottobre.', 'I could start from 1 October.'], ['Mi può mandare l’indirizzo per email?', 'Could you send me the address by email?']],
  verb: ['Potere · present and conditional', 'posso, può (Lei) · potrei, potrebbe (Lei) — Potrebbe ripetere l’indirizzo?'],
  registers: [['Formal', 'La ringrazio, a giovedì. Buona giornata.', 'Thank you, see you on Thursday. Have a good day.'], ['Informal', 'Mi hanno chiamato per un colloquio, incrocia le dita!', 'They called me for an interview, cross your fingers!']],
  dialogue: [
    ['Selezionatrice', 'Buongiorno, parlo con il signor Adeyemi? Sono Laura Pini di Logistica Nord.', 'Good morning, am I speaking to Mr Adeyemi? This is Laura Pini from Logistica Nord.'],
    ['Tunde', 'Sì, sono io. Buongiorno, mi dica.', 'Yes, speaking. Good morning, how can I help?'],
    ['Selezionatrice', 'Ha inviato la candidatura per magazziniere. È ancora interessato?', 'You applied for the warehouse worker position. Are you still interested?'],
    ['Tunde', 'Sì, molto. Lavoro in un magazzino da due anni, con il muletto.', 'Yes, very. I’ve worked in a warehouse for two years, with a forklift.'],
    ['Selezionatrice', 'Ottimo. Sarebbe disponibile per un colloquio mercoledì alle 15?', 'Excellent. Would you be available for an interview on Wednesday at 3 p.m.?'],
    ['Tunde', 'Mercoledì lavoro fino alle 16. Sarebbe possibile giovedì mattina?', 'On Wednesday I work until 4. Would Thursday morning be possible?'],
    ['Selezionatrice', 'Sì, giovedì alle 9:30, in via dell’Industria 12. Le mando una mail di conferma.', 'Yes, Thursday at 9:30, at Via dell’Industria 12. I’ll send you a confirmation email.']
  ],
  reading: ['Gentile signor Adeyemi, come concordato telefonicamente, Le confermo il colloquio per la posizione di magazziniere giovedì 18 aprile alle ore 9:30 presso la nostra sede di via dell’Industria 12, Brescia. Porti con sé un documento d’identità e il patentino per il muletto. Il colloquio durerà circa 45 minuti. Per qualsiasi imprevisto, mi contatti al 030 456 7788. Cordiali saluti, Laura Pini.', 'What must Tunde bring, and how long will the interview last?', 'An ID document and his forklift licence; about 45 minutes.'],
  listening: ['Buongiorno, sono Marco Ricci dell’agenzia Lavoro Più. La chiamo per il posto di cassiera. Mi richiami al 347 123 4567, grazie.', 'Listen. Who is calling and about which job?', 'Marco Ricci from the Lavoro Più agency; the cashier job.'],
  speaking: 'Role-play a recruiter call: confirm interest, describe your experience in two sentences, give your availability and move the interview to another day.',
  writing: ['Write a short email to confirm an interview and ask one practical question.', 'Gentile dottoressa Pini, La ringrazio per la telefonata di oggi. Le confermo la mia presenza al colloquio di giovedì 18 aprile alle 9:30 in via dell’Industria 12. Posso parcheggiare nel cortile dell’azienda? Cordiali saluti, Tunde Adeyemi.', 'Check: formal greeting, a thank-you, the exact date, time and place, one polite question and a formal closing.'],
  corrections: [
    ['Sì, è io.', 'Sì, sono io.', 'With io, the verb is sono: sono io.'],
    ['Posso venire per il colloquio giovedì, va bene per te?', 'Posso venire al colloquio giovedì. Le va bene?', 'Use Lei with a recruiter; and venire al colloquio.']
  ],
  questions: [
    ['Which company does Laura Pini work for?', ['Logistica Nord', 'Lavoro Più', 'Trasporti Sud'], 0, 'Sono Laura Pini di Logistica Nord.'],
    ['What job did Tunde apply for?', ['Warehouse worker', 'Driver', 'Cashier'], 0, 'La candidatura per magazziniere.'],
    ['How long has Tunde worked in a warehouse?', ['Two years', 'Six months', 'Five years'], 0, 'Lavoro in un magazzino da due anni.'],
    ['Why can’t he come on Wednesday?', ['He works until 4', 'He has a doctor’s appointment', 'He is on holiday'], 0, 'Mercoledì lavoro fino alle 16.'],
    ['What time is the interview on Thursday?', ['9:30', '15:00', '10:30'], 0, 'Giovedì alle 9:30.'],
    ['Listen. What does Marco Ricci ask?', ['To be called back', 'To send a CV', 'To come tomorrow'], 0, 'Mi richiami al 347…', 'listen'],
    ['What is il preavviso?', ['Notice period', 'Salary', 'Probation'], 0, 'Preavviso = notice period.'],
    ['Polite way to move an interview:', ['Sarebbe possibile spostarlo a venerdì?', 'Lo sposto a venerdì.', 'Venerdì e basta.'], 0, 'Conditional for a polite request.'],
    ['Answer the phone formally when they ask for you:', ['Sì, sono io. Mi dica.', 'Chi sei?', 'Sì, dimmi tutto.'], 0, 'Formal: mi dica.'],
    ['Which document must he bring besides ID?', ['Forklift licence', 'Passport photos', 'Bank details'], 0, 'Il patentino per il muletto.']
  ]
};

expandedLessons[38] = {
  level: 'A2', title: 'Workplace', focus: 'Describing your job, duties, colleagues and deadlines.',
  objectives: ['Describe your duties with occuparsi di, essere responsabile di, dovere.', 'Talk about deadlines, shifts and tasks.', 'Ask a colleague for help and report progress.'],
  explanation: [
    'Per descrivere il tuo lavoro: Mi occupo di (+ nome / infinito), Sono responsabile di, Lavoro nel reparto…, Faccio i turni. Per le scadenze: La scadenza è venerdì, Devo consegnare il report entro le cinque. Per chiedere aiuto a un collega: Mi daresti una mano con…? Per aggiornare il capo: Ho finito la prima parte, sto lavorando alla seconda, mi manca solo…',
    'Duties: mi occupo dei clienti / di rispondere al telefono; sono responsabile del magazzino. Workplace words: il reparto (department), il turno (shift), la scadenza (deadline), il capo / il responsabile (manager), le ferie (paid holiday), lo straordinario (overtime). Progress: ho già…, non ho ancora…, sto…, mi manca / mi mancano… Deadlines: entro (by) + time.'
  ],
  pronunciation: ['Scadenza: ska-DEN-tsa. Responsabile: re-spon-SA-bi-le. Straordinario: stra-or-di-NA-ryo.', 'Mi occupo degli ordini e sono responsabile del magazzino.'],
  words: [
    ['occuparsi di', 'reflexive verb', '—', 'to deal with, be in charge of', 'Mi occupo della contabilità.', 'I deal with the accounts.'],
    ['la scadenza', 'feminine', 'le scadenze', 'deadline', 'La scadenza è domani a mezzogiorno.', 'The deadline is tomorrow at midday.'],
    ['il turno', 'masculine', 'i turni', 'shift', 'Questa settimana faccio il turno di notte.', 'This week I’m on the night shift.'],
    ['il reparto', 'masculine', 'i reparti', 'department', 'Lavoro nel reparto vendite.', 'I work in the sales department.'],
    ['le ferie', 'feminine plural', 'le ferie', 'paid holiday', 'Ad agosto vado in ferie.', 'I’m going on holiday in August.'],
    ['lo straordinario', 'masculine', 'gli straordinari', 'overtime', 'Ieri ho fatto due ore di straordinario.', 'Yesterday I did two hours of overtime.']
  ],
  construction: 'Duties: Mi occupo di + noun / infinitive; Sono responsabile di + noun. Obligations: Devo + infinitive + entro + time. Progress: Ho già finito / Non ho ancora… / Sto + gerund / Mi manca + singular, mi mancano + plural. Help: Mi daresti / Mi potresti dare una mano con…?',
  patterns: [['Devo consegnare il progetto entro venerdì.', 'I have to hand in the project by Friday.'], ['Mi mancano solo due pagine.', 'I’ve only got two pages left.'], ['Mi potresti dare una mano con questa tabella?', 'Could you give me a hand with this table?']],
  verb: ['Occuparsi · present', 'mi occupo, ti occupi, si occupa, ci occupiamo, vi occupate, si occupano'],
  registers: [['Formal', 'Dottor Neri, Le comunico che il report sarà pronto entro le 17.', 'Dr Neri, I’d like to let you know the report will be ready by 5 p.m.'], ['Informal', 'Mi copri il turno sabato? Ti faccio io il tuo martedì.', 'Will you cover my shift on Saturday? I’ll do yours on Tuesday.']],
  dialogue: [
    ['Responsabile', 'Ciao Priya, a che punto sei con l’inventario?', 'Hi Priya, how far have you got with the stocktake?'],
    ['Priya', 'Ho già contato tutti i prodotti del primo piano. Sto facendo il secondo.', 'I’ve already counted all the products on the first floor. I’m doing the second.'],
    ['Responsabile', 'Ricorda che la scadenza è giovedì.', 'Remember the deadline is Thursday.'],
    ['Priya', 'Lo so. Mi mancano solo gli scaffali del reparto bevande.', 'I know. I’ve only got the shelves in the drinks department left.'],
    ['Responsabile', 'Ce la fai da sola?', 'Can you manage on your own?'],
    ['Priya', 'Se Marco mi dà una mano domani, finisco entro mercoledì.', 'If Marco gives me a hand tomorrow, I’ll finish by Wednesday.'],
    ['Responsabile', 'Perfetto, glielo dico io. E grazie per gli straordinari di ieri!', 'Perfect, I’ll tell him. And thanks for yesterday’s overtime!']
  ],
  reading: ['Mi chiamo Ana e lavoro in un hotel a quattro stelle a Rimini. Sono responsabile della reception e mi occupo dei turni dei miei sei colleghi. D’estate lavoriamo tantissimo: spesso faccio straordinari e prendo le ferie solo a novembre. Il lavoro è stancante, però mi piace perché parlo con persone di tutto il mondo e uso quattro lingue ogni giorno.', 'What is Ana responsible for, and when does she take her holidays?', 'The reception and her six colleagues’ shifts; only in November.'],
  listening: ['Ho finito le fatture di marzo, ma non ho ancora mandato quelle di aprile. Le mando entro stasera.', 'Listen. What has the speaker finished, and what is still to do?', 'The March invoices; sending the April ones, by tonight.'],
  speaking: 'Describe your job (or a job you would like): your department, three duties, your hours or shifts, and one thing you like and one you don’t.',
  writing: ['Write a short progress update (50–70 words) to your manager.', 'Gentile dottoressa Rossi, Le scrivo per aggiornarLa sul progetto. Ho già finito l’analisi dei dati e sto preparando la presentazione. Mi mancano solo le slide sui costi. Penso di consegnare tutto entro venerdì alle 12. Se ha bisogno di qualcosa prima, mi faccia sapere. Cordiali saluti, Javier.', 'Check: ho già / sto + gerund / mi mancano, a clear deadline with entro, and formal Lei.'],
  corrections: [
    ['Mi occupo per i clienti.', 'Mi occupo dei clienti.', 'Occuparsi takes di (+ article).'],
    ['Mi manca due capitoli.', 'Mi mancano due capitoli.', 'Mancare agrees with what is missing: plural → mancano.']
  ],
  questions: [
    ['What is Priya working on?', ['The stocktake', 'A presentation', 'Invoices'], 0, 'A che punto sei con l’inventario?'],
    ['When is the stocktake deadline?', ['Thursday', 'Wednesday', 'Friday'], 0, 'La scadenza è giovedì.'],
    ['What has Priya still got left?', ['The drinks department shelves', 'The first floor', 'Nothing'], 0, 'Mi mancano solo gli scaffali del reparto bevande.'],
    ['What does the manager thank Priya for?', ['Yesterday’s overtime', 'Her report', 'Covering a shift'], 0, 'Grazie per gli straordinari di ieri!'],
    ['How many languages does Ana use every day?', ['Four', 'Two', 'Six'], 0, 'Uso quattro lingue ogni giorno.'],
    ['Listen. By when will the April invoices be sent?', ['By tonight', 'Tomorrow', 'Next week'], 0, 'Le mando entro stasera.', 'listen'],
    ['What is la scadenza?', ['Deadline', 'Salary', 'Shift'], 0, 'Scadenza = deadline.'],
    ['Complete: Mi occupo ___ ordini.', ['degli', 'per gli', 'agli'], 0, 'Occuparsi di + gli = degli.'],
    ['Complete: Devo finire ___ le cinque.', ['entro', 'per', 'fra'], 0, 'Entro = by (a deadline).'],
    ['Ask a colleague for help politely:', ['Mi daresti una mano?', 'Dammi la mano subito.', 'Tu aiuti me?'], 0, 'Conditional + dare una mano.']
  ]
};

expandedLessons[39] = {
  level: 'A2', title: 'Writing emails', focus: 'Structure and set phrases for formal and semi-formal emails.',
  objectives: ['Open and close a formal email correctly.', 'State the purpose and make a request with set phrases.', 'Attach documents and ask for confirmation.'],
  explanation: [
    'Una email formale ha: oggetto chiaro, saluto (Gentile signora Bassi, / Gentile dottor Ricci, / Spettabile Ditta…), motivo (Le scrivo per…), richiesta (Vorrei sapere se…, Le chiedo cortesemente di…), allegati (In allegato trova…), chiusura (Resto in attesa di una Sua risposta, Cordiali saluti) e firma. Con persone che conosci poco ma in modo meno rigido: Buongiorno Marco, … Un saluto, Anna.',
    'Formal email kit: Oggetto: (subject) · Gentile + title + surname, · Le scrivo per + infinitive / in merito a + noun (regarding) · Vorrei chiedere / sapere… · La ringrazio in anticipo · In allegato invio / trova… · Resto a disposizione per qualsiasi chiarimento · Cordiali saluti. Use Lei and capitalised Le / La / Sua in very formal style. Avoid Ciao and exclamation marks with people you don’t know.'
  ],
  pronunciation: ['Gentile: jen-TI-le (soft g). Cordiali: kor-DYA-li. Allegato: al-le-GA-to, long ll.', 'Gentile signora Bassi, Le scrivo in merito all’annuncio di ieri.'],
  words: [
    ['l’oggetto', 'masculine', 'gli oggetti', 'subject (of an email); object', 'Scrivi sempre l’oggetto della mail.', 'Always write the email subject.'],
    ['in allegato', 'expression', '—', 'attached', 'In allegato trova il mio curriculum.', 'Please find my CV attached.'],
    ['in merito a', 'expression', '—', 'regarding', 'Le scrivo in merito alla fattura n. 32.', 'I’m writing regarding invoice no. 32.'],
    ['cortesemente', 'adverb', '—', 'kindly', 'Le chiedo cortesemente di rispondere entro lunedì.', 'I kindly ask you to reply by Monday.'],
    ['la risposta', 'feminine', 'le risposte', 'reply, answer', 'Resto in attesa di una Sua risposta.', 'I look forward to your reply.'],
    ['cordiali saluti', 'expression', '—', 'kind regards', 'Cordiali saluti, Elena Moretti.', 'Kind regards, Elena Moretti.']
  ],
  construction: 'Oggetto → Gentile + title + surname, → Le scrivo per / in merito a… → request with vorrei / potrebbe / Le chiedo → In allegato… → La ringrazio / Resto in attesa… → Cordiali saluti, + name. Semi-formal: Buongiorno + name, … Un cordiale saluto.',
  patterns: [['Le scrivo per chiedere informazioni sul corso serale.', 'I’m writing to ask for information about the evening course.'], ['Potrebbe confermarmi la data entro venerdì?', 'Could you confirm the date by Friday?'], ['La ringrazio in anticipo per la disponibilità.', 'Thank you in advance for your help.']],
  verb: ['Scrivere · formal phrases', 'Le scrivo per… · Le ho scritto ieri… · Le scriverò appena possibile · Mi scriva pure a questo indirizzo.'],
  registers: [['Formal', 'Gentile dottoressa Lodi, Le scrivo in merito al colloquio di martedì.', 'Dear Dr Lodi, I am writing regarding Tuesday’s interview.'], ['Informal', 'Ciao Giulia! Ti mando le foto della gita. Un abbraccio!', 'Hi Giulia! I’m sending you the photos from the trip. Hugs!']],
  dialogue: [
    ['Kemal', 'Carla, mi aiuti con questa mail? Devo scrivere alla segreteria dell’università.', 'Carla, will you help me with this email? I have to write to the university office.'],
    ['Carla', 'Certo. Come cominci?', 'Of course. How are you starting?'],
    ['Kemal', 'Ho scritto: “Ciao, voglio sapere quando c’è l’esame.”', 'I wrote: “Hi, I want to know when the exam is.”'],
    ['Carla', 'Troppo informale! Scrivi: “Gentile segreteria, Le scrivo per chiedere la data dell’esame di storia.”', 'Too informal! Write: “Dear office, I’m writing to ask the date of the history exam.”'],
    ['Kemal', 'E alla fine? “Ciao, grazie”?', 'And at the end? “Bye, thanks”?'],
    ['Carla', 'No: “La ringrazio e resto in attesa di una Sua risposta. Cordiali saluti.” E metti il tuo numero di matricola.', 'No: “Thank you, I look forward to your reply. Kind regards.” And add your student number.'],
    ['Kemal', 'Perfetto. E l’oggetto?', 'Perfect. And the subject line?'],
    ['Carla', '“Richiesta data esame di storia – matricola 45 678.” Chiaro e breve.', '“Request for history exam date – student no. 45 678.” Clear and short.']
  ],
  reading: ['Oggetto: Richiesta di rimborso – ordine n. 7731. Gentile servizio clienti, Le scrivo in merito all’ordine n. 7731 del 2 febbraio. Il prodotto è arrivato danneggiato, come può vedere dalle foto in allegato. Vorrei quindi chiedere il rimborso completo. Potrebbe indicarmi come restituire l’articolo? La ringrazio in anticipo per la disponibilità. Resto in attesa di una Sua risposta. Cordiali saluti, Hiroshi Tanaka.', 'Why is Hiroshi writing, and what has he attached?', 'To ask for a full refund because the product arrived damaged; photos.'],
  listening: ['Ricordati: nelle mail formali non si scrive “Ciao”. Si comincia con “Gentile” e si finisce con “Cordiali saluti”.', 'Listen. How should a formal email begin and end?', 'Begin with “Gentile”, end with “Cordiali saluti”.'],
  speaking: 'Explain to a classmate the five parts of a formal Italian email, with one set phrase for each part.',
  writing: ['Write a formal email (70–90 words) to a language school asking about a course.', 'Oggetto: Informazioni corso di italiano B1. Gentile segreteria, Le scrivo per chiedere informazioni sul corso di italiano B1 che inizia a ottobre. Vorrei sapere quanti giorni alla settimana sono le lezioni e quanto costa il corso. È possibile pagare in due rate? In allegato invio il certificato del mio livello A2. La ringrazio in anticipo. Cordiali saluti, Nour Haddad.', 'Check: subject line, Gentile…, Le scrivo per…, polite questions, in allegato, a thank-you and Cordiali saluti.'],
  corrections: [
    ['Caro signor Rossi, voglio un appuntamento.', 'Gentile signor Rossi, vorrei fissare un appuntamento.', 'Gentile is the standard formal opening; vorrei is more polite than voglio.'],
    ['Ti mando in allegato il contratto, dottore.', 'Le invio in allegato il contratto, dottore.', 'Use Lei (Le) when you address someone as dottore.']
  ],
  questions: [
    ['Who is Kemal writing to?', ['The university office', 'A professor', 'A friend'], 0, 'Alla segreteria dell’università.'],
    ['What was wrong with Kemal’s first version?', ['It was too informal', 'It was too long', 'It was in English'], 0, 'Troppo informale!'],
    ['What number should Kemal add?', ['His student number', 'His phone number', 'His exam mark'], 0, 'Metti il tuo numero di matricola.'],
    ['What is wrong with Hiroshi’s product?', ['It arrived damaged', 'It never arrived', 'Wrong colour'], 0, 'Il prodotto è arrivato danneggiato.'],
    ['What does Hiroshi ask for?', ['A full refund', 'A replacement', 'A discount'], 0, 'Vorrei chiedere il rimborso completo.'],
    ['Listen. What should you not write in formal emails?', ['Ciao', 'Gentile', 'Cordiali saluti'], 0, 'Nelle mail formali non si scrive “Ciao”.', 'listen'],
    ['What does in allegato mean?', ['Attached', 'In the subject line', 'Urgently'], 0, 'In allegato = attached.'],
    ['A formal opening:', ['Gentile dottoressa Fabbri,', 'Ciao dottoressa!', 'Ehi Fabbri,'], 0, 'Gentile + title + surname.'],
    ['Complete: Le scrivo ___ merito alla Sua offerta.', ['in', 'per', 'di'], 0, 'In merito a = regarding.'],
    ['A formal closing:', ['Cordiali saluti', 'Baci', 'A dopo!'], 0, 'Cordiali saluti = kind regards.']
  ]
};

expandedLessons[40] = {
  level: 'A2', title: 'Subjunctive intro', focus: 'Present subjunctive after penso che, credo che, spero che, è importante che.',
  objectives: ['Recognise when che + opinion or wish needs the subjunctive.', 'Form the present subjunctive of regular verbs and of essere, avere, fare, andare.', 'Give opinions with penso che / credo che + subjunctive, or di + infinitive when the subject is the same.'],
  explanation: [
    'Dopo verbi di opinione, speranza, desiderio e dubbio (penso che, credo che, spero che, voglio che, mi sembra che, è importante che) si usa il congiuntivo presente: Penso che Marco sia stanco. Spero che tu stia meglio. Forme regolari: parlare → parli, prendere → prenda, partire → parta; per noi -iamo, per loro -ino / -ano. Irregolari: sia, abbia, faccia, vada, possa, debba, voglia, venga, stia. Se il soggetto è lo stesso, si usa di + infinito: Penso di partire domani.',
    'Trigger + che + different subject → subjunctive: Credo che il negozio chiuda alle otto. Facts after so che, è vero che, sono sicuro che stay in the indicative. Singular forms are identical (che io / tu / lui parli), so add the subject when needed: Penso che tu abbia ragione. Same subject → di + infinitive: Spero di vederti presto (not Spero che io ti veda). At A2 you mainly need sia, abbia, faccia, vada, possa and regular -i / -a endings.'
  ],
  pronunciation: ['Sia: SEE-a, two syllables. Abbia: AB-bya, long bb. Faccia: FAC-cha.', 'Penso che sia una buona idea, ma spero che non costi troppo.'],
  words: [
    ['penso che', 'expression', '—', 'I think that', 'Penso che sia tardi.', 'I think it’s late.'],
    ['credo che', 'expression', '—', 'I believe that', 'Credo che abbiano ragione.', 'I believe they are right.'],
    ['spero che', 'expression', '—', 'I hope that', 'Spero che domani faccia bel tempo.', 'I hope the weather is good tomorrow.'],
    ['è importante che', 'expression', '—', 'it’s important that', 'È importante che tu dorma bene.', 'It’s important that you sleep well.'],
    ['mi sembra che', 'expression', '—', 'it seems to me that', 'Mi sembra che il prezzo sia giusto.', 'It seems to me the price is fair.'],
    ['avere ragione', 'expression', '—', 'to be right', 'Penso che tu abbia ragione.', 'I think you’re right.']
  ],
  construction: 'Penso / Credo / Spero / Voglio / Mi sembra / È importante + che + different subject + subjunctive. Regular: -are → -i (parli), -ere / -ire → -a (prenda, parta); noi -iamo; loro -ino / -ano. Irregular: sia, abbia, faccia, vada, stia, possa. Same subject: penso / spero di + infinitive. Facts: so che / sono sicuro che + indicative.',
  patterns: [['Credo che il museo apra alle nove.', 'I believe the museum opens at nine.'], ['Spero che vi divertiate!', 'I hope you have fun!'], ['Penso di cambiare lavoro.', 'I’m thinking of changing jobs.']],
  verb: ['Essere and avere · congiuntivo presente', 'che io sia, tu sia, lui sia, noi siamo, voi siate, loro siano · che io abbia, tu abbia, lui abbia, noi abbiamo, voi abbiate, loro abbiano'],
  registers: [['Formal', 'Credo che il direttore sia in riunione fino alle undici.', 'I believe the director is in a meeting until eleven.'], ['Informal', 'Spero che tu stia meglio, fammi sapere!', 'I hope you’re feeling better, let me know!']],
  dialogue: [
    ['Rosa', 'Secondo te, Marta viene alla cena?', 'Do you think Marta is coming to dinner?'],
    ['Ivan', 'Penso che venga, ma credo che arrivi tardi: lavora fino alle otto.', 'I think she’s coming, but I believe she’ll arrive late: she works until eight.'],
    ['Rosa', 'Allora è meglio che cominciamo alle nove.', 'Then it’s better that we start at nine.'],
    ['Ivan', 'Sì. Spero che non piova, perché mangiamo in terrazza.', 'Yes. I hope it doesn’t rain, because we’re eating on the terrace.'],
    ['Rosa', 'Mi sembra che le previsioni siano buone.', 'It seems to me that the forecast is good.'],
    ['Ivan', 'Bene. Ah, è importante che tu porti il vino: io non ho tempo di comprarlo.', 'Good. Oh, it’s important that you bring the wine: I don’t have time to buy it.'],
    ['Rosa', 'Tranquillo, penso di passare dall’enoteca domani.', 'Don’t worry, I’m planning to drop by the wine shop tomorrow.']
  ],
  reading: ['Cara Martina, ho saputo che cambi città! Penso che sia una scelta coraggiosa e credo che Torino ti piacerà moltissimo. È importante che tu trovi subito una casa vicino al lavoro, perché i trasporti la mattina sono pieni. Spero che i nuovi colleghi siano simpatici. Io penso di venirti a trovare a maggio. Un abbraccio forte, Giovanna.', 'What does Giovanna think about Martina’s choice, and when does she plan to visit?', 'She thinks it is a brave choice; in May.'],
  listening: ['Non so se Luca abbia ricevuto il messaggio. Spero che lo legga prima della riunione.', 'Listen. What does the speaker hope?', 'That Luca reads the message before the meeting.'],
  speaking: 'Give your opinion on three things (your city, a new law, a film) with penso che / credo che / mi sembra che + subjunctive, then say one hope for a friend.',
  writing: ['Write a short message (50–70 words) to a friend who is starting a new job, with opinions and hopes.', 'Ciao Ahmed! Domani è il tuo primo giorno: in bocca al lupo! Penso che tu sia la persona giusta per quel lavoro. Credo che all’inizio sia un po’ difficile, ma è importante che tu faccia domande. Spero che i colleghi siano gentili e che il capo non sia troppo severo. Penso di chiamarti domani sera per sapere com’è andata!', 'Check: subjunctive after penso / credo / spero / è importante che with a different subject, and di + infinitive with the same subject.'],
  corrections: [
    ['Penso che Marco è stanco.', 'Penso che Marco sia stanco.', 'Penso che + different subject takes the subjunctive.'],
    ['Spero che io trovo lavoro.', 'Spero di trovare lavoro.', 'Same subject: spero di + infinitive.']
  ],
  questions: [
    ['Why will Marta arrive late?', ['She works until eight', 'Her train is late', 'She lives far away'], 0, 'Lavora fino alle otto.'],
    ['Where will they eat?', ['On the terrace', 'At a restaurant', 'In the kitchen'], 0, 'Mangiamo in terrazza.'],
    ['What must Rosa bring?', ['The wine', 'The dessert', 'Chairs'], 0, 'È importante che tu porti il vino.'],
    ['Where is Martina moving to?', ['Turin', 'Milan', 'Rome'], 0, 'Credo che Torino ti piacerà moltissimo.'],
    ['Why should Martina live near work?', ['Morning transport is crowded', 'Rents are cheaper', 'It’s safer'], 0, 'I trasporti la mattina sono pieni.'],
    ['Listen. When should Luca read the message?', ['Before the meeting', 'Tonight', 'Tomorrow'], 0, 'Spero che lo legga prima della riunione.', 'listen'],
    ['Complete: Credo che lui ___ ragione. (avere)', ['abbia', 'ha avuto', 'avrebbe'], 0, 'Credo che + subjunctive: abbia.'],
    ['Complete: Spero che voi ___ bene. (stare)', ['stiate', 'state', 'stavate'], 0, 'Subjunctive voi: stiate.'],
    ['Which sentence needs the indicative?', ['So che è tardi.', 'Penso che sia tardi.', 'Spero che non sia tardi.'], 0, 'So che states a fact: indicative.'],
    ['Same subject: “I hope to see you soon.”', ['Spero di vederti presto.', 'Spero che io ti veda presto.', 'Spero che ti vedo presto.'], 0, 'Same subject → di + infinitive.']
  ]
};

expandedLessons[41] = {
  level: 'A2', title: 'Past perfect', focus: 'Trapassato prossimo: an action before another past action.',
  objectives: ['Form the trapassato prossimo with avevo / ero + participle.', 'Order two past events with già, prima, quando, perché.', 'Tell a story where something had already happened.'],
  explanation: [
    'Il trapassato prossimo indica un’azione passata avvenuta prima di un’altra azione passata: Quando sono arrivato alla stazione, il treno era già partito. Si forma con l’imperfetto di avere o essere + participio: avevo mangiato, eri uscita, eravamo arrivati. Con essere il participio concorda. Spesso compare con già, prima, perché, dato che e mai.',
    'Use the trapassato for the earlier of two past events: Non avevo mai visto il mare prima di quel viaggio. Auxiliary choice is the same as in the passato prossimo: avere (avevo finito) or essere (ero andata), with agreement after essere. Typical frames: Quando + passato prossimo, + trapassato (Quando sono arrivata, la lezione era già cominciata); perché + trapassato to explain the cause (Ero stanco perché avevo lavorato tutta la notte).'
  ],
  pronunciation: ['Avevo and ero are unstressed helpers: a-VE-vo fi-NI-to, E-ro u-SCI-to. Già: JA, one syllable.', 'Quando sono arrivata, il film era già cominciato.'],
  words: [
    ['già', 'adverb', '—', 'already', 'Avevo già mangiato.', 'I had already eaten.'],
    ['prima', 'adverb', '—', 'before, earlier', 'Non ero mai stato a Roma prima.', 'I had never been to Rome before.'],
    ['dimenticare', 'verb', '—', 'to forget', 'Avevo dimenticato le chiavi in ufficio.', 'I had forgotten my keys at the office.'],
    ['chiudere', 'verb', '—', 'to close', 'Il negozio aveva già chiuso.', 'The shop had already closed.'],
    ['finire', 'verb', '—', 'to finish', 'Quando mi hai chiamato, avevo appena finito.', 'When you called me, I had just finished.'],
    ['appena', 'adverb', '—', 'just (with past tenses)', 'Erano appena usciti.', 'They had just gone out.']
  ],
  construction: 'Imperfetto of avere / essere + participle: avevo letto, ero partito/a. Two past events: Quando + passato prossimo, trapassato (+ già). Cause: perché + trapassato. Never before: Non avevo mai + participle + prima. Just: avevo appena + participle.',
  patterns: [['Quando sono arrivato, il treno era già partito.', 'When I arrived, the train had already left.'], ['Ero stanchissima perché avevo dormito poco.', 'I was exhausted because I had slept little.'], ['Non avevo mai mangiato il pesce crudo prima.', 'I had never eaten raw fish before.']],
  verb: ['Partire and finire · trapassato prossimo', 'ero partito/a, eri partito/a, era partito/a, eravamo partiti/e… · avevo finito, avevi finito, aveva finito, avevamo finito…'],
  registers: [['Formal', 'Quando ho ricevuto la Sua mail, avevo già spedito il pacco.', 'When I received your email, I had already sent the parcel.'], ['Informal', 'Scusa, non ti avevo visto!', 'Sorry, I hadn’t seen you!']],
  dialogue: [
    ['Valentina', 'Com’è andato il concerto ieri sera?', 'How did the concert go last night?'],
    ['Hugo', 'Un disastro! Quando siamo arrivati, aveva già cominciato.', 'A disaster! When we arrived, it had already started.'],
    ['Valentina', 'Perché siete arrivati tardi?', 'Why did you arrive late?'],
    ['Hugo', 'Perché avevo dimenticato i biglietti a casa e sono dovuto tornare.', 'Because I’d forgotten the tickets at home and had to go back.'],
    ['Valentina', 'Oh no! E poi?', 'Oh no! And then?'],
    ['Hugo', 'Poi abbiamo scoperto che Sara aveva già mandato i biglietti sul telefono!', 'Then we found out that Sara had already sent the tickets to our phones!'],
    ['Valentina', 'Ah ah! La prossima volta controlla la mail prima di uscire.', 'Ha ha! Next time check your email before you go out.']
  ],
  reading: ['Quando Amir è arrivato in Italia nel 2019, non aveva mai studiato l’italiano. Aveva lavorato per cinque anni in un ristorante a Il Cairo e aveva imparato un po’ di inglese con i turisti. I primi mesi sono stati difficili, ma un vicino gli aveva consigliato una scuola serale. Dopo un anno parlava già bene e aveva trovato lavoro come cuoco in una trattoria di Bari.', 'What had Amir done in Cairo, and who had advised him to go to the evening school?', 'He had worked for five years in a restaurant; a neighbour.'],
  listening: ['Sono andata al supermercato alle nove, ma aveva già chiuso. Così ho cenato con pane e formaggio.', 'Listen. Why couldn’t she do her shopping?', 'The supermarket had already closed.'],
  speaking: 'Tell about a day when something went wrong because you had forgotten, missed or not done something earlier.',
  writing: ['Write 60–80 words about your first day in a new place, using at least three trapassato verbs.', 'Il mio primo giorno a Milano è stato strano. Non ero mai stato in una città così grande. Avevo prenotato una stanza vicino alla stazione, ma quando sono arrivato ho scoperto che il proprietario aveva dato la stanza a un altro. Per fortuna un amico mi aveva lasciato il numero di un ostello. Quella sera ero stanchissimo perché avevo viaggiato per dodici ore.', 'Check: trapassato for earlier events, passato prossimo for the main events, and agreement with essere.'],
  corrections: [
    ['Quando sono arrivato, il film è già cominciato.', 'Quando sono arrivato, il film era già cominciato.', 'The earlier action takes the trapassato.'],
    ['Avevo andato a Parigi prima.', 'Ero andato a Parigi prima.', 'Andare takes essere also in the trapassato.']
  ],
  questions: [
    ['What had happened when Hugo arrived at the concert?', ['It had already started', 'It had been cancelled', 'It had finished'], 0, 'Aveva già cominciato.'],
    ['Why did Hugo go back home?', ['He had forgotten the tickets', 'He had forgotten his wallet', 'He felt ill'], 0, 'Avevo dimenticato i biglietti a casa.'],
    ['Who had sent the tickets to their phones?', ['Sara', 'Valentina', 'The theatre'], 0, 'Sara aveva già mandato i biglietti sul telefono!'],
    ['When did Amir arrive in Italy?', ['In 2019', 'In 2015', 'In 2021'], 0, 'Nel 2019.'],
    ['Where does Amir work now?', ['In a trattoria in Bari', 'In a hotel in Milan', 'In a school'], 0, 'Come cuoco in una trattoria di Bari.'],
    ['Listen. What did she have for dinner?', ['Bread and cheese', 'Pasta', 'Nothing'], 0, 'Ho cenato con pane e formaggio.', 'listen'],
    ['Trapassato of uscire, lei:', ['era uscita', 'aveva uscito', 'è uscita'], 0, 'Essere + agreeing participle.'],
    ['Complete: Non ___ mai visto la neve prima. (io)', ['avevo', 'ero', 'ho avuto'], 0, 'Vedere takes avere: avevo visto.'],
    ['Which action happened first? “Quando ho chiamato, Luca era già uscito.”', ['Luca went out', 'I called', 'At the same time'], 0, 'The trapassato marks the earlier action.'],
    ['Complete: Ero stanco perché ___ tutto il giorno. (lavorare)', ['avevo lavorato', 'ho lavorato', 'lavoravo stato'], 0, 'Cause before the state: trapassato.']
  ]
};

expandedLessons[96] = {
  level: 'A2', title: 'Ci for places', focus: 'Ci = there (a / in + place), and ci in fixed expressions (ci vuole, ci metto, ci penso).',
  objectives: ['Replace a / in / da + place with ci.', 'Place ci correctly with modal verbs and the passato prossimo.', 'Use common expressions: ci vuole / ci vogliono, metterci, pensarci.'],
  explanation: [
    'Ci sostituisce un luogo introdotto da a, in, da, su: Vai in palestra? Sì, ci vado ogni lunedì. Sei mai stato a Napoli? Sì, ci sono stato due volte. Ci va prima del verbo coniugato o si attacca all’infinito: Ci devo tornare / Devo tornarci. Si usa anche in espressioni frequenti: ci vuole un’ora (it takes an hour), ci vogliono due ore, ci metto venti minuti (it takes me twenty minutes), ci penso io (I’ll take care of it).',
    'Ci = “there”, replacing a place already mentioned: Abiti a Torino? Sì, ci abito da tre anni. With essere in the passato prossimo: ci sono andato/a. With modals: ci posso andare = posso andarci. Expressions: volerci (ci vuole + singular, ci vogliono + plural — impersonal time / things needed), metterci (personal: ci metto, ci metti…), pensarci (to think about it / deal with it), crederci (to believe in it).'
  ],
  pronunciation: ['Ci sounds like “chee”. Ci vogliono: chi-VOL-lyo-no. Andarci: an-DAR-chi.', 'Quanto ci vuole per arrivare a Siena? Ci vuole un’ora in macchina.'],
  words: [
    ['andarci', 'verb + ci', '—', 'to go there', 'Domani non posso andarci.', 'I can’t go there tomorrow.'],
    ['tornarci', 'verb + ci', '—', 'to go back there', 'Ci torno volentieri.', 'I’d happily go back there.'],
    ['volerci', 'verb + ci', '—', 'to take (time), to be needed', 'Ci vogliono tre uova.', 'It takes three eggs.'],
    ['metterci', 'verb + ci', '—', 'to take (someone time)', 'Ci metto mezz’ora per arrivare.', 'It takes me half an hour to get there.'],
    ['pensarci', 'verb + ci', '—', 'to think about it; to see to it', 'Non ti preoccupare, ci penso io.', 'Don’t worry, I’ll see to it.'],
    ['la palestra', 'feminine', 'le palestre', 'gym', 'Vai in palestra oggi? No, ci vado domani.', 'Are you going to the gym today? No, I’m going tomorrow.']
  ],
  construction: 'Ci + conjugated verb (ci vado); infinitive + ci (andarci); ci + essere + participle (ci sono stato/a). Volerci: ci vuole + singular / ci vogliono + plural. Metterci: ci metto / ci metti / ci mette + time. Negative: non ci vado.',
  patterns: [['Sei mai stata in Puglia? No, non ci sono mai stata.', 'Have you ever been to Puglia? No, I’ve never been there.'], ['Quanto ci metti per andare al lavoro?', 'How long does it take you to get to work?'], ['Per fare il tiramisù ci vogliono i savoiardi.', 'To make tiramisu you need ladyfingers.']],
  verb: ['Andarci · present and passato prossimo', 'ci vado, ci vai, ci va, ci andiamo, ci andate, ci vanno · ci sono andato/a…'],
  registers: [['Formal', 'Quanto ci vuole per avere il permesso? Ci vogliono circa due mesi.', 'How long does it take to get the permit? It takes about two months.'], ['Informal', 'Al mercato? Ci vado io, tu resta a casa.', 'To the market? I’ll go, you stay at home.']],
  dialogue: [
    ['Zoe', 'Sei mai stato a Matera?', 'Have you ever been to Matera?'],
    ['Pietro', 'Sì, ci sono stato l’anno scorso con i miei. È bellissima!', 'Yes, I went there last year with my parents. It’s beautiful!'],
    ['Zoe', 'Ci vorrei andare a giugno. Quanto ci vuole da Bari?', 'I’d like to go there in June. How long does it take from Bari?'],
    ['Pietro', 'In autobus ci vuole circa un’ora e mezza. In macchina ci metti un’ora.', 'By bus it takes about an hour and a half. By car it takes you an hour.'],
    ['Zoe', 'E per vedere i Sassi quanti giorni ci vogliono?', 'And how many days do you need to see the Sassi?'],
    ['Pietro', 'Ci vogliono almeno due giorni. Io ci tornerei subito!', 'You need at least two days. I’d go back there right away!'],
    ['Zoe', 'Allora vieni con me! Per l’hotel ci penso io.', 'Then come with me! I’ll take care of the hotel.']
  ],
  reading: ['Il lago di Braies è uno dei luoghi più fotografati delle Dolomiti. In estate ci vanno migliaia di turisti, quindi è meglio arrivarci presto la mattina. Dalla stazione di Villabassa ci vogliono venti minuti in autobus. Il giro completo del lago è facile: ci si mette circa un’ora a piedi. D’inverno il lago è ghiacciato e ci si può camminare sopra, ma solo quando è sicuro.', 'Why is it better to get there early, and how long does the walk around the lake take?', 'Thousands of tourists go there in summer; about an hour on foot.'],
  listening: ['In ufficio ci vado in bici: ci metto un quarto d’ora. In macchina, con il traffico, ci vorrebbe il doppio.', 'Listen. How does the speaker get to the office and how long does it take?', 'By bike, a quarter of an hour; by car it would take twice as long.'],
  speaking: 'Talk about three places you go regularly (how often, how long it takes you) and one place you have been to and would like to go back to.',
  writing: ['Answer a friend’s questions about your town in a short message, using ci at least four times.', 'Ciao Lisa! Il museo? Sì, ci sono andata domenica: è gratis la prima domenica del mese. Per arrivarci dalla stazione ci vogliono dieci minuti a piedi. Il castello invece è fuori città: in autobus ci metti mezz’ora. Io ci torno a maggio con mia sorella: vieni anche tu? Per i biglietti ci penso io!', 'Check: ci for places, ci vuole / ci vogliono vs ci metto, and ci + essere + agreeing participle.'],
  corrections: [
    ['A Roma? Sì, sono stato là ci.', 'A Roma? Sì, ci sono stato.', 'Ci goes before the auxiliary.'],
    ['Ci vuole due ore per arrivare.', 'Ci vogliono due ore per arrivare.', 'With a plural (due ore), use ci vogliono.']
  ],
  questions: [
    ['When did Pietro go to Matera?', ['Last year', 'Last month', 'Never'], 0, 'Ci sono stato l’anno scorso.'],
    ['How long does it take from Bari by bus?', ['About 1.5 hours', 'About 30 minutes', 'About 3 hours'], 0, 'In autobus ci vuole circa un’ora e mezza.'],
    ['How many days do you need for the Sassi?', ['At least two', 'One', 'A week'], 0, 'Ci vogliono almeno due giorni.'],
    ['Who will take care of the hotel?', ['Zoe', 'Pietro', 'His parents'], 0, 'Per l’hotel ci penso io.'],
    ['How long is the bus ride from Villabassa to the lake?', ['Twenty minutes', 'An hour', 'Ten minutes'], 0, 'Ci vogliono venti minuti in autobus.'],
    ['Listen. How would the car journey compare?', ['It would take twice as long', 'It would be faster', 'The same'], 0, 'Ci vorrebbe il doppio.', 'listen'],
    ['Replace the place: Vado in banca → ___ vado.', ['Ci', 'Ne', 'La'], 0, 'Ci replaces in + place.'],
    ['Complete: Quanto ci ___ tu per arrivare a scuola? (metterci)', ['metti', 'vuole', 'metto'], 0, 'Metterci is personal: tu ci metti.'],
    ['Complete: Per questa torta ci ___ quattro uova.', ['vogliono', 'vuole', 'metto'], 0, 'Plural noun: ci vogliono.'],
    ['Which means “I’ll see to it”?', ['Ci penso io.', 'Ci credo io.', 'Ci sono io.'], 0, 'Pensarci = take care of it.']
  ]
};

expandedLessons[97] = {
  level: 'A2', title: 'Ne for quantities', focus: 'Ne for “of it / of them” with numbers and quantities, and ne in the passato prossimo.',
  objectives: ['Use ne to replace a noun after a number or quantity word.', 'Make the participle agree after ne in the passato prossimo.', 'Use ne in fixed expressions (non ne posso più, che ne pensi?).'],
  explanation: [
    'Ne sostituisce un nome quando parliamo di una quantità: Quanti fratelli hai? Ne ho due. Vuoi delle mele? Sì, ne prendo un chilo. Con nessuno o niente: Non ne ho nessuno. Ne va prima del verbo, ma si attacca all’infinito: Ne voglio comprare tre / Voglio comprarne tre. Al passato prossimo il participio concorda con la quantità: Quante pizze hai mangiato? Ne ho mangiate due.',
    'Ne = “of it / of them / some / any”. You must keep the number or quantity word: Ne ho tre, Ne voglio un po’, Non ne ho. Compare: Li compro (I’m buying them — all of them) vs Ne compro due (I’m buying two of them). In the passato prossimo the participle agrees with the noun ne replaces: Ne ho letti tre (libri), Ne ho bevute due (birre). Fixed expressions: Che ne pensi? (What do you think about it?), Non ne posso più (I can’t take it any more), Me ne vado (I’m leaving).'
  ],
  pronunciation: ['Ne: NE, with an open e. Comprarne: kom-PRAR-ne. Non ne posso più: non-ne-POS-so-PYU.', 'Quanti caffè bevi al giorno? Ne bevo tre, a volte quattro.'],
  words: [
    ['un etto', 'masculine', 'gli etti', '100 grams', 'Ne vorrei due etti.', 'I’d like 200 grams of it.'],
    ['un paio', 'masculine', 'le paia', 'a couple, a pair', 'Ne ho un paio a casa.', 'I’ve got a couple at home.'],
    ['un sacco', 'expression', '—', 'loads, a lot', 'Di amici? Ne ha un sacco.', 'Friends? He has loads.'],
    ['la fetta', 'feminine', 'le fette', 'slice', 'Ne vuoi un’altra fetta?', 'Do you want another slice of it?'],
    ['avanzare', 'verb (essere)', '—', 'to be left over', 'Di pizza ne è avanzata poca.', 'There’s a little pizza left over.'],
    ['bastare', 'verb (essere)', '—', 'to be enough', 'Ne basta un cucchiaino.', 'One teaspoon of it is enough.']
  ],
  construction: 'Ne + verb + quantity: ne ho due / ne compro un chilo / non ne ho. Infinitive: voglio comprarne tre. Passato prossimo: ne ho comprati / comprate + quantity (agreement). Questions: Quanti / Quante… ? → Ne + verb + number. Expressions: Che ne pensi? Non ne posso più.',
  patterns: [['Quante lingue parli? Ne parlo tre.', 'How many languages do you speak? I speak three.'], ['Vuoi del formaggio? No, grazie, ne ho già mangiato troppo.', 'Do you want some cheese? No thanks, I’ve already eaten too much.'], ['Che ne pensi del nuovo direttore?', 'What do you think of the new director?']],
  verb: ['Avere · with ne', 'ne ho, ne hai, ne ha, ne abbiamo, ne avete, ne hanno · non ne ho più'],
  registers: [['Formal', 'Quante copie Le servono? Ne servono dieci.', 'How many copies do you need? Ten are needed.'], ['Informal', 'Quanti biscotti hai mangiato? Ne ho mangiati solo due, giuro!', 'How many biscuits did you eat? I only ate two, I swear!']],
  dialogue: [
    ['Salumiere', 'Buongiorno, desidera?', 'Good morning, what would you like?'],
    ['Cliente', 'Vorrei del prosciutto crudo.', 'I’d like some cured ham.'],
    ['Salumiere', 'Quanto ne vuole?', 'How much of it would you like?'],
    ['Cliente', 'Ne prendo due etti. E ha ancora le olive di ieri?', 'I’ll take 200 grams. And do you still have yesterday’s olives?'],
    ['Salumiere', 'Mi dispiace, non ne ho più. Ho venduto le ultime stamattina.', 'Sorry, I haven’t got any left. I sold the last ones this morning.'],
    ['Cliente', 'Peccato! Allora mi dia del parmigiano. Ne basta un pezzo piccolo.', 'Pity! Then give me some Parmesan. A small piece is enough.'],
    ['Salumiere', 'Ecco qua. Altro?', 'Here you are. Anything else?'],
    ['Cliente', 'No, grazie. Quanto le devo?', 'No, thanks. How much do I owe you?']
  ],
  reading: ['Indagine sul caffè in ufficio. Abbiamo chiesto ai dipendenti quanti caffè bevono al lavoro. Il 45% ne beve due al giorno, il 30% ne beve tre o più e il 25% non ne beve nessuno. Chi ne beve di più? I colleghi dell’amministrazione: alcuni ne prendono anche cinque! Le macchinette, però, sono solo due: secondo molti ne servirebbero almeno quattro.', 'What percentage drinks no coffee at work, and how many machines do many people think are needed?', '25%; at least four.'],
  listening: ['Ho comprato sei uova, ma ne ho rotte due tornando a casa. Me ne servono altre due per la torta.', 'Listen. How many eggs broke, and how many more does she need?', 'Two broke; she needs two more.'],
  speaking: 'Answer with ne: How many siblings / pets / languages / coffees a day do you have or drink? How many books have you read this year?',
  writing: ['Write a short shopping conversation at a market stall, using ne at least four times.', '— Buongiorno! Vorrei dei pomodori. — Quanti ne vuole? — Ne prendo un chilo. Le pesche sono buone? — Buonissime, ne ho vendute tante oggi. — Allora ne prendo sei. E le fragole? — Mi dispiace, non ne ho più. — Va bene, grazie. Quanto le devo?', 'Check: ne + quantity, non ne ho più, and agreement after ne in the passato prossimo (ne ho vendute).'],
  corrections: [
    ['Quanti figli hai? Ho due.', 'Quanti figli hai? Ne ho due.', 'With a number and no noun, Italian needs ne.'],
    ['Delle birre? Ne ho bevuto tre.', 'Delle birre? Ne ho bevute tre.', 'After ne, the participle agrees with the noun replaced (birre → bevute).']
  ],
  questions: [
    ['How much ham does the customer take?', ['200 grams', '100 grams', 'Half a kilo'], 0, 'Ne prendo due etti.'],
    ['Why can’t she buy olives?', ['There are none left', 'They are too expensive', 'They are not fresh'], 0, 'Non ne ho più.'],
    ['How much Parmesan does she want?', ['A small piece', 'Half a kilo', 'Grated cheese'], 0, 'Ne basta un pezzo piccolo.'],
    ['What percentage of employees drink two coffees a day?', ['45%', '30%', '25%'], 0, 'Il 45% ne beve due al giorno.'],
    ['Which department drinks the most coffee?', ['Administration', 'Sales', 'IT'], 0, 'I colleghi dell’amministrazione.'],
    ['Listen. What does she need the eggs for?', ['A cake', 'An omelette', 'Pasta'], 0, 'Me ne servono altre due per la torta.', 'listen'],
    ['Complete: Hai sigarette? No, non ___ ho.', ['ne', 'le', 'ci'], 0, 'Non ne ho = I don’t have any.'],
    ['Complete: Quante lettere hai scritto? Ne ho ___ cinque.', ['scritte', 'scritto', 'scritti'], 0, 'Lettere is feminine plural: scritte.'],
    ['Same meaning as “Ne voglio comprare due”:', ['Voglio comprarne due.', 'Voglio ne comprare due.', 'Voglio comprare due ne.'], 0, 'Ne can attach to the infinitive.'],
    ['What does Che ne pensi? mean?', ['What do you think about it?', 'How many do you want?', 'Where are you going?'], 0, 'Fixed expression with ne.']
  ]
};

expandedLessons[98] = {
  level: 'A2', title: 'Relative che', focus: 'Joining sentences with che, and cui after prepositions.',
  objectives: ['Join two sentences with the relative pronoun che.', 'Use che for people and things, as subject or object.', 'Use preposition + cui (con cui, in cui, di cui).'],
  explanation: [
    'Che unisce due frasi e sostituisce un nome già detto: Ho un’amica. L’amica vive a Parigi → Ho un’amica che vive a Parigi. Che non cambia mai e si usa per persone e cose, come soggetto (Il treno che parte alle otto) o come oggetto (Il libro che leggo). Dopo una preposizione si usa cui: la persona con cui lavoro, la città in cui sono nato, il film di cui ti ho parlato.',
    'Che (who / which / that) is invariable and cannot be left out as it often is in English: Il film che ho visto (the film I saw). After a preposition use cui: con cui (with whom / which), in cui (in which, where), di cui (about which / whom), a cui (to whom), per cui (for which). Don’t use che after a preposition: la ragazza con cui esco, not con che.'
  ],
  pronunciation: ['Che: KE. Cui: KOO-ee, one quick syllable. Keep the relative clause in one breath: il-ra-GAZ-zo-che-ho-co-no-SCIU-to.', 'Il ragazzo che ho conosciuto ieri lavora nel bar in cui facciamo colazione.'],
  words: [
    ['che', 'relative pronoun', '—', 'who, which, that', 'La signora che abita sopra è molto gentile.', 'The lady who lives upstairs is very kind.'],
    ['cui', 'relative pronoun', '—', 'whom, which (after a preposition)', 'È l’amico di cui ti ho parlato.', 'He’s the friend I told you about.'],
    ['il collega', 'masculine', 'i colleghi', 'colleague', 'Il collega con cui lavoro è spagnolo.', 'The colleague I work with is Spanish.'],
    ['il quartiere', 'masculine', 'i quartieri', 'neighbourhood', 'Il quartiere in cui vivo è tranquillo.', 'The neighbourhood I live in is quiet.'],
    ['consigliare', 'verb', '—', 'to recommend', 'Il ristorante che mi hai consigliato è ottimo.', 'The restaurant you recommended is excellent.'],
    ['il motivo', 'masculine', 'i motivi', 'reason', 'Il motivo per cui studio italiano è il lavoro.', 'The reason I study Italian is work.']
  ],
  construction: 'Noun + che + verb (subject): la ragazza che canta. Noun + che + subject + verb (object): la canzone che canto. Noun + preposition + cui + verb: la casa in cui vivo, l’amico con cui esco, il libro di cui parlo. Il motivo per cui… = the reason why…',
  patterns: [['La persona che cerchi non è in ufficio.', 'The person you’re looking for isn’t in the office.'], ['È il paese in cui sono cresciuto.', 'It’s the village where I grew up.'], ['Ecco la ragione per cui sono in ritardo.', 'Here’s the reason why I’m late.']],
  verb: ['Conoscere · in relative clauses', 'la donna che conosco, le persone che conosci, il ragazzo che ha conosciuto Marta, gli amici che abbiamo conosciuto'],
  registers: [['Formal', 'Le invio il documento di cui abbiamo parlato.', 'I’m sending you the document we discussed.'], ['Informal', 'Hai visto la serie che ti ho detto?', 'Did you watch the series I told you about?']],
  dialogue: [
    ['Nadia', 'Chi è il ragazzo che parla con Francesca?', 'Who is the boy talking to Francesca?'],
    ['Luca', 'È Tommaso, il collega di cui ti ho parlato.', 'It’s Tommaso, the colleague I told you about.'],
    ['Nadia', 'Quello che suona la chitarra?', 'The one who plays the guitar?'],
    ['Luca', 'Sì! E la ragazza con cui è venuto è sua sorella.', 'Yes! And the girl he came with is his sister.'],
    ['Nadia', 'Lavorano nell’ufficio in cui lavori tu?', 'Do they work in the office where you work?'],
    ['Luca', 'Lui sì, lei no. Lei ha aperto la pasticceria che c’è in piazza.', 'He does, she doesn’t. She opened the pastry shop that’s in the square.'],
    ['Nadia', 'Davvero? È la pasticceria che fa i cornetti più buoni della città!', 'Really? It’s the pastry shop that makes the best croissants in town!']
  ],
  reading: ['Il paese in cui sono nata è piccolissimo: ci abitano trecento persone. C’è una sola strada che porta in città e un bar che è anche negozio e ufficio postale. La signora che gestisce il bar conosce tutti. La scuola in cui ho studiato adesso è chiusa, perché i bambini sono pochi. Ma la festa che si fa ogni agosto porta in paese tantissimi turisti.', 'What else is the bar, and why is the school closed now?', 'It is also a shop and post office; there are few children.'],
  listening: ['Il ristorante che mi hai consigliato era chiuso, così siamo andati in quello in cui siamo stati a Natale.', 'Listen. What happened to the recommended restaurant, and where did they go?', 'It was closed; to the one where they went at Christmas.'],
  speaking: 'Describe three people and two places in your life with relative clauses: la persona che…, il posto in cui…, l’amico con cui…',
  writing: ['Write 60–80 words about your street or neighbourhood with at least four relative clauses.', 'Abito in una via che si chiama via dei Mille. È una strada in cui ci sono tanti negozi. Il mio preferito è la libreria che sta all’angolo: il libraio, con cui parlo spesso, mi consiglia sempre libri bellissimi. Di fronte c’è il bar in cui faccio colazione la domenica. Il motivo per cui amo questa via è la gente che ci vive.', 'Check: che for subject and object, preposition + cui, and no che after prepositions.'],
  corrections: [
    ['La ragazza con che esco è medico.', 'La ragazza con cui esco è medico.', 'After a preposition, use cui.'],
    ['Il film ho visto ieri era bello.', 'Il film che ho visto ieri era bello.', 'Italian cannot drop che as English drops “that”.']
  ],
  questions: [
    ['Who is the boy talking to Francesca?', ['Tommaso, Luca’s colleague', 'Francesca’s brother', 'A guitar teacher'], 0, 'È Tommaso, il collega di cui ti ho parlato.'],
    ['Who came with Tommaso?', ['His sister', 'His girlfriend', 'Luca'], 0, 'La ragazza con cui è venuto è sua sorella.'],
    ['What did Tommaso’s sister open?', ['A pastry shop', 'A bar', 'A bookshop'], 0, 'Lei ha aperto la pasticceria che c’è in piazza.'],
    ['How many people live in the writer’s village?', ['Three hundred', 'Three thousand', 'Thirty'], 0, 'Ci abitano trecento persone.'],
    ['What brings many tourists to the village?', ['The festival in August', 'The school', 'The post office'], 0, 'La festa che si fa ogni agosto.'],
    ['Listen. Why didn’t they eat at the recommended restaurant?', ['It was closed', 'It was full', 'It was too expensive'], 0, 'Il ristorante che mi hai consigliato era chiuso.', 'listen'],
    ['Complete: Il treno ___ prendo parte alle sette.', ['che', 'cui', 'in cui'], 0, 'Object of prendo: che.'],
    ['Complete: L’amico ___ vado in vacanza è simpatico.', ['con cui', 'che', 'con che'], 0, 'With a preposition: con cui.'],
    ['Complete: La città ___ abito è Torino.', ['in cui', 'che', 'cui in'], 0, 'In cui = where.'],
    ['“The reason why I’m here”:', ['Il motivo per cui sono qui', 'Il motivo che perché sono qui', 'Il motivo cui sono qui'], 0, 'Per cui = why / for which.']
  ]
};

expandedLessons[99] = {
  level: 'A2', title: 'Superlatives', focus: 'Il più / il meno… di, -issimo, and ottimo, pessimo, il migliore, il peggiore.',
  objectives: ['Form the relative superlative: il più / il meno + adjective + di.', 'Form the absolute superlative with -issimo or molto.', 'Use irregular forms: il migliore, il peggiore, ottimo, pessimo.'],
  explanation: [
    'Il superlativo relativo confronta una cosa con un gruppo: È il ristorante più caro della città. È la meno costosa di tutte. Si forma con articolo + (nome) + più / meno + aggettivo + di. Il superlativo assoluto indica una qualità al massimo grado, senza confronto: bellissimo, carissima, velocissimi (oppure molto bello). Forme irregolari: buono → il migliore / ottimo; cattivo → il peggiore / pessimo.',
    'Relative: article + noun + più / meno + adjective + di + group: la città più grande d’Italia, lo studente meno stanco della classe. Absolute: drop the final vowel and add -issimo/a/i/e: bello → bellissimo, facile → facilissimo; -co / -go add h: ricchissimo, larghissimo. Irregular: migliore / peggiore (relative: il migliore), ottimo / pessimo (absolute). Don’t say “molto bellissimo” or “più migliore”.'
  ],
  pronunciation: ['Stress -issimo on the first i: bel-LIS-si-mo, ca-RIS-si-ma. Ottimo and pessimo are stressed on the first syllable: OT-ti-mo, PES-si-mo.', 'È la pizzeria più famosa di Napoli e la pizza è buonissima.'],
  words: [
    ['famoso', 'adjective', 'famosi', 'famous', 'È la piazza più famosa di Siena.', 'It’s the most famous square in Siena.'],
    ['ottimo', 'adjective', 'ottimi', 'excellent, very good', 'Questo vino è ottimo.', 'This wine is excellent.'],
    ['pessimo', 'adjective', 'pessimi', 'terrible, very bad', 'Il servizio è stato pessimo.', 'The service was terrible.'],
    ['il migliore', 'adjective', 'i migliori', 'the best', 'È il migliore amico che ho.', 'He’s the best friend I have.'],
    ['alto', 'adjective', 'alti', 'tall, high', 'Il Monte Bianco è la montagna più alta d’Europa occidentale.', 'Mont Blanc is the highest mountain in Western Europe.'],
    ['antico', 'adjective', 'antichi', 'ancient, old', 'È la chiesa più antica della città.', 'It’s the oldest church in the city.']
  ],
  construction: 'Relative: il / la / i / le + (noun) + più / meno + adjective + di (+ article) + group. Absolute: adjective stem + -issimo/a/i/e, or molto + adjective. Irregular: il migliore / il peggiore (of a group), ottimo / pessimo (very good / very bad).',
  patterns: [['È il giorno più bello della mia vita.', 'It’s the most beautiful day of my life.'], ['Questo esercizio è facilissimo.', 'This exercise is very easy.'], ['Secondo me è il peggiore film dell’anno.', 'In my opinion it’s the worst film of the year.']],
  verb: ['Essere · superlatives', 'sono il più giovane, sei la più brava, è il migliore, siamo i più veloci, siete le meno stanche, sono bravissimi'],
  registers: [['Formal', 'Il nostro albergo offre le camere più spaziose della zona.', 'Our hotel offers the most spacious rooms in the area.'], ['Informal', 'Questo gelato è buonissimo, il migliore della città!', 'This ice cream is delicious, the best in town!']],
  dialogue: [
    ['Turista', 'Qual è il museo più importante di Firenze?', 'What is the most important museum in Florence?'],
    ['Guida', 'Gli Uffizi, senza dubbio. Ma è anche il più affollato.', 'The Uffizi, without a doubt. But it’s also the most crowded.'],
    ['Turista', 'E il meno caro?', 'And the cheapest?'],
    ['Guida', 'Il museo del Bargello costa pochissimo ed è bellissimo.', 'The Bargello museum costs very little and is beautiful.'],
    ['Turista', 'Dove si mangia la migliore bistecca?', 'Where do you eat the best steak?'],
    ['Guida', 'In una trattoria vicino al mercato: è ottima e non è carissima.', 'In a trattoria near the market: it’s excellent and not very expensive.'],
    ['Turista', 'Grazie, lei è la guida più gentile che ho conosciuto!', 'Thank you, you’re the kindest guide I’ve met!']
  ],
  reading: ['Italia dei record. Il fiume più lungo d’Italia è il Po (652 km). Il lago più grande è il lago di Garda. La regione più piccola è la Valle d’Aosta, mentre la più grande è la Sicilia. La città più visitata è Roma, ma Venezia è forse la più fotografata. E il vulcano attivo più alto d’Europa? L’Etna, altissimo e bellissimo, in Sicilia.', 'What is the smallest region, and which is the highest active volcano in Europe?', 'Valle d’Aosta; Etna.'],
  listening: ['Abbiamo provato tre pizzerie: la prima era buona, la seconda pessima, ma la terza era la migliore di tutte.', 'Listen. Which pizzeria was the best and which was terrible?', 'The third was the best; the second was terrible.'],
  speaking: 'Talk about records in your country or family: the biggest city, the most beautiful place, the best dish, the oldest person, using relative and absolute superlatives.',
  writing: ['Write a short review (60–80 words) of a holiday, using at least five superlatives.', 'Le vacanze in Puglia sono state le più belle della mia vita! Il mare era limpidissimo e le spiagge erano pulitissime. Abbiamo dormito in una masseria antichissima. Il ristorante migliore è stato una trattoria a Polignano: la pasta era ottima. L’unica cosa negativa? Il traffico in agosto era pessimo!', 'Check: il più… di for comparisons in a group, -issimo with correct agreement, and ottimo / pessimo / il migliore.'],
  corrections: [
    ['È la città più bella in Italia.', 'È la città più bella d’Italia.', 'The relative superlative takes di (+ article) for the group.'],
    ['Questa torta è molto buonissima.', 'Questa torta è buonissima. / Questa torta è molto buona.', 'Don’t combine molto with -issimo.']
  ],
  questions: [
    ['What is the most important museum in Florence?', ['The Uffizi', 'The Bargello', 'Palazzo Pitti'], 0, 'Gli Uffizi, senza dubbio.'],
    ['What is the drawback of the Uffizi?', ['It’s the most crowded', 'It’s the most expensive', 'It’s closed on Sundays'], 0, 'È anche il più affollato.'],
    ['Where can you eat the best steak, according to the guide?', ['In a trattoria near the market', 'In a hotel', 'At the Bargello'], 0, 'In una trattoria vicino al mercato.'],
    ['What is the longest river in Italy?', ['The Po', 'The Tiber', 'The Arno'], 0, 'Il fiume più lungo d’Italia è il Po.'],
    ['Which is the largest Italian region?', ['Sicily', 'Valle d’Aosta', 'Lombardy'], 0, 'La più grande è la Sicilia.'],
    ['Listen. How was the second pizzeria?', ['Terrible', 'The best', 'Good'], 0, 'La seconda pessima.', 'listen'],
    ['Absolute superlative of ricco:', ['ricchissimo', 'riccissimo', 'più ricco'], 0, '-co adds h: ricchissimo.'],
    ['Complete: È il ristorante più caro ___ città.', ['della', 'in', 'che la'], 0, 'Relative superlative: di + la.'],
    ['Which means “excellent”?', ['ottimo', 'pessimo', 'peggiore'], 0, 'Ottimo = very good.'],
    ['Correct form:', ['il migliore', 'il più migliore', 'il più buonissimo'], 0, 'Migliore already contains “more”.']
  ]
};

expandedLessons[100] = {
  level: 'A2', title: 'Housing and services', focus: 'Renting a flat: viewings, contracts, bills and deposits.',
  objectives: ['Ask about a flat: rent, bills, deposit and contract.', 'Understand a rental advertisement.', 'Arrange a viewing and ask polite questions with vorrei sapere and potrebbe.'],
  explanation: [
    'Per cercare casa leggi gli annunci: bilocale (due stanze), arredato (con i mobili), spese condominiali (costi del palazzo), caparra o deposito cauzionale (soldi di garanzia), contratto 4+4 (quattro anni rinnovabili). Per chiedere informazioni: Vorrei sapere se l’appartamento è ancora libero. Le spese sono incluse? Quanto è la caparra? Quando si può vedere?',
    'Housing words: l’affitto (rent), le bollette (utility bills: luce, gas, acqua), le spese condominiali (building charges), la caparra / il deposito (deposit, usually two or three months), il contratto (4+4, 3+2 canone concordato, transitorio), arredato / non arredato, il proprietario / la proprietaria (landlord). Polite questions: Vorrei sapere se…, Potrebbe dirmi…, Sarebbe possibile vedere l’appartamento…?'
  ],
  pronunciation: ['Bilocale: bi-lo-KA-le. Condominiali: kon-do-mi-NYA-li. Caparra: ka-PAR-ra, long rr.', 'Vorrei sapere se le spese condominiali sono incluse nell’affitto.'],
  words: [
    ['l’affitto', 'masculine', 'gli affitti', 'rent', 'L’affitto è di 650 euro al mese.', 'The rent is 650 euros a month.'],
    ['la bolletta', 'feminine', 'le bollette', 'utility bill', 'Le bollette sono a parte.', 'The bills are extra.'],
    ['la caparra', 'feminine', 'le caparre', 'deposit', 'Chiedono tre mesi di caparra.', 'They’re asking for three months’ deposit.'],
    ['arredato', 'adjective', 'arredati', 'furnished', 'Cerco un monolocale arredato.', 'I’m looking for a furnished studio.'],
    ['il proprietario', 'masculine', 'i proprietari', 'owner, landlord', 'Il proprietario abita al piano di sopra.', 'The landlord lives upstairs.'],
    ['le spese condominiali', 'feminine plural', '—', 'building service charges', 'Le spese condominiali sono 50 euro al mese.', 'The building charges are 50 euros a month.']
  ],
  construction: 'Asking: Vorrei sapere se + clause; Potrebbe dirmi + question word…; È ancora disponibile? Le spese sono incluse? Quanto è la caparra? Viewing: Sarebbe possibile vederlo + day / time? Contract: Che tipo di contratto è? Per quanto tempo?',
  patterns: [['L’appartamento è ancora disponibile?', 'Is the flat still available?'], ['Le bollette sono comprese nell’affitto?', 'Are the bills included in the rent?'], ['Sarebbe possibile vederlo giovedì pomeriggio?', 'Would it be possible to see it on Thursday afternoon?']],
  verb: ['Affittare · present and passato prossimo', 'affitto, affitti, affitta, affittiamo, affittate, affittano · ho affittato'],
  registers: [['Formal', 'Buongiorno, la chiamo per l’annuncio del bilocale in via Verdi.', 'Good morning, I’m calling about the ad for the two-room flat in Via Verdi.'], ['Informal', 'Ho trovato casa! Un bilocale vicino al lavoro.', 'I’ve found a flat! A two-room place near work.']],
  dialogue: [
    ['Wei', 'Buongiorno, la chiamo per l’annuncio del bilocale in via Garibaldi. È ancora libero?', 'Good morning, I’m calling about the ad for the two-room flat in Via Garibaldi. Is it still available?'],
    ['Proprietaria', 'Sì, è libero dal primo del mese. È arredato e al terzo piano con ascensore.', 'Yes, it’s free from the first of the month. It’s furnished and on the third floor with a lift.'],
    ['Wei', 'Vorrei sapere se le spese condominiali sono incluse.', 'I’d like to know whether the building charges are included.'],
    ['Proprietaria', 'Sì, sono incluse nei 700 euro. Le bollette invece sono a parte.', 'Yes, they’re included in the 700 euros. The bills, however, are extra.'],
    ['Wei', 'E quanto chiede di caparra?', 'And how much deposit are you asking?'],
    ['Proprietaria', 'Due mesi. Il contratto è un 4+4.', 'Two months. The contract is a 4+4.'],
    ['Wei', 'Perfetto. Sarebbe possibile vederlo sabato mattina?', 'Perfect. Would it be possible to see it on Saturday morning?'],
    ['Proprietaria', 'Sì, alle dieci va bene. Porti un documento e la busta paga.', 'Yes, ten o’clock is fine. Bring an ID and your payslip.']
  ],
  reading: ['AFFITTASI – Bologna, zona universitaria. Bilocale arredato di 50 mq al secondo piano senza ascensore: soggiorno con angolo cottura, camera matrimoniale, bagno con doccia. Riscaldamento autonomo. Affitto 750 €/mese + 60 € di spese condominiali. Caparra tre mensilità. Contratto transitorio di 18 mesi. No animali. Libero da settembre. Tel. 051 223 344 (ore serali).', 'What is the monthly total including building charges, and are pets allowed?', '810 euros; no.'],
  listening: ['L’appartamento mi piace, ma l’affitto è troppo alto per me. E poi la caparra di tre mesi non posso pagarla subito.', 'Listen. What two problems does the speaker have?', 'The rent is too high, and she can’t pay a three-month deposit right away.'],
  speaking: 'Call about a flat (role-play): ask if it’s available, the rent, bills, deposit and contract, and arrange a viewing.',
  writing: ['Write an email replying to a rental ad: introduce yourself, ask three questions and propose a viewing time.', 'Gentile signora Neri, ho letto il Suo annuncio per il bilocale in via Saragozza. Sono un’infermiera di 30 anni e lavoro all’ospedale Maggiore. Vorrei sapere se l’appartamento è ancora disponibile, se le bollette sono comprese e che tipo di contratto offre. Sarebbe possibile vederlo martedì dopo le 18? Cordiali saluti, Maria Santos.', 'Check: formal greeting, who you are, polite indirect questions (vorrei sapere se…), a viewing proposal and a formal closing.'],
  corrections: [
    ['Voglio sapere se è libero l’appartamento?', 'Vorrei sapere se l’appartamento è libero.', 'Vorrei sapere introduces an indirect question: no question mark, normal word order.'],
    ['Le spese sono incluse nel affitto?', 'Le spese sono incluse nell’affitto?', 'In + l’ = nell’ before a vowel.']
  ],
  questions: [
    ['Which floor is the flat in Via Garibaldi on?', ['Third, with a lift', 'Second, no lift', 'Ground floor'], 0, 'Al terzo piano con ascensore.'],
    ['What is included in the 700 euros?', ['Building charges', 'All bills', 'Internet'], 0, 'Sono incluse nei 700 euro.'],
    ['How much is the deposit in the dialogue?', ['Two months', 'Three months', 'One month'], 0, 'Due mesi.'],
    ['What must Wei bring to the viewing?', ['ID and payslip', 'Cash', 'A reference letter'], 0, 'Porti un documento e la busta paga.'],
    ['How long is the contract in the Bologna ad?', ['18 months', '4+4 years', '2 years'], 0, 'Contratto transitorio di 18 mesi.'],
    ['Listen. Why can’t the speaker take the flat?', ['The rent and deposit are too high', 'It’s too small', 'It’s too far'], 0, 'L’affitto è troppo alto… la caparra di tre mesi non posso pagarla.', 'listen'],
    ['What does arredato mean?', ['Furnished', 'Rented', 'Heated'], 0, 'Arredato = with furniture.'],
    ['What are le bollette?', ['Utility bills', 'Building charges', 'Keys'], 0, 'Luce, gas, acqua.'],
    ['Polite indirect question:', ['Vorrei sapere quanto costa l’affitto.', 'Quanto costa l’affitto, dimmi.', 'Voglio sapere quanto costa?'], 0, 'Vorrei sapere + indirect question.'],
    ['What is un bilocale?', ['A two-room flat', 'A shared room', 'A detached house'], 0, 'Bilocale = two rooms (plus kitchen / bath).']
  ]
};

expandedLessons[115] = {
  level: 'A2', title: 'Quantity and degree', focus: 'Molto, poco, troppo, tanto, abbastanza: agreement with nouns vs invariable with adjectives.',
  objectives: ['Use molto, poco, troppo, tanto with nouns (agreeing).', 'Use them as adverbs with adjectives and verbs (invariable).', 'Use abbastanza, un po’ and per niente.'],
  explanation: [
    'Molto, poco, troppo e tanto cambiano quando accompagnano un nome: molta acqua, pochi soldi, troppe persone, tanto lavoro. Quando modificano un aggettivo, un verbo o un avverbio non cambiano: è molto stanca, lavorano troppo, sono poco gentili. Abbastanza non cambia mai: abbastanza tempo, abbastanza grandi. Un po’ di + nome indica una piccola quantità; per niente rafforza la negazione: Non sono per niente stanco.',
    'Before a noun these words are adjectives and agree: molto / molta / molti / molte (also poco, troppo, tanto). Before an adjective or after a verb they are adverbs and never change: Le scarpe sono troppo care. Lavoriamo molto. Abbastanza (enough, quite) is invariable. Un po’ di + noun (some, a bit of); un po’ + adjective (a bit). Per niente (not at all) needs non: non mi piace per niente.'
  ],
  pronunciation: ['Molto: MOL-to. Troppo has a long pp: TROP-po. Un po’ is one syllable: un-PO.', 'C’è troppa gente e la musica è troppo alta.'],
  words: [
    ['molto', 'adjective / adverb', 'molti', 'much, many; very', 'Ho molti amici, ma sono molto timido.', 'I have many friends, but I’m very shy.'],
    ['poco', 'adjective / adverb', 'pochi', 'little, few; not very', 'C’è poco latte nel frigo.', 'There’s not much milk in the fridge.'],
    ['troppo', 'adjective / adverb', 'troppi', 'too much / many; too', 'Hai messo troppo sale.', 'You’ve put in too much salt.'],
    ['abbastanza', 'invariable', '—', 'enough; quite', 'Abbiamo abbastanza sedie?', 'Do we have enough chairs?'],
    ['un po’ di', 'expression', '—', 'a bit of, some', 'Vuoi un po’ di torta?', 'Do you want some cake?'],
    ['per niente', 'expression', '—', 'not at all', 'Non è per niente difficile.', 'It isn’t difficult at all.']
  ],
  construction: 'molto / poco / troppo / tanto + noun → agree: molta pazienza, pochi giorni, troppe tasse. + adjective / adverb, or after a verb → invariable: molto bella, troppo presto, dorme poco. abbastanza + noun or adjective → invariable. un po’ di + noun; non… per niente.',
  patterns: [['In questa città ci sono troppe macchine.', 'There are too many cars in this city.'], ['La camera è abbastanza grande per due.', 'The room is big enough for two.'], ['Non ho per niente fame.', 'I’m not hungry at all.']],
  verb: ['Lavorare · with degree words', 'lavoro molto, lavori poco, lavora troppo, lavoriamo abbastanza, lavorate tanto, non lavorano per niente'],
  registers: [['Formal', 'La ringrazio molto per la Sua pazienza.', 'Thank you very much for your patience.'], ['Informal', 'Sono troppo stanca, stasera non esco.', 'I’m too tired, I’m not going out tonight.']],
  dialogue: [
    ['Medico', 'Come va il sonno?', 'How’s your sleep?'],
    ['Paziente', 'Male. Dormo poco, cinque ore al massimo.', 'Bad. I sleep little, five hours at most.'],
    ['Medico', 'Quanti caffè beve al giorno?', 'How many coffees do you drink a day?'],
    ['Paziente', 'Molti… forse sei. E lavoro tante ore al computer.', 'Lots… maybe six. And I work many hours at the computer.'],
    ['Medico', 'Sei caffè sono troppi. E fa abbastanza movimento?', 'Six coffees is too many. And do you get enough exercise?'],
    ['Paziente', 'No, per niente. Ho poco tempo.', 'No, not at all. I have little time.'],
    ['Medico', 'Allora: meno caffè, un po’ di sport e niente schermi dopo le dieci. Vedrà che dorme molto meglio.', 'So: less coffee, a bit of sport and no screens after ten. You’ll see you sleep much better.']
  ],
  reading: ['Recensione dell’Hotel Panorama: la posizione è ottima e le camere sono abbastanza grandi, ma ci sono alcuni problemi. Al mattino c’è troppa gente a colazione e poche sedie libere. Il personale è molto gentile, però la reception è chiusa dopo mezzanotte. Il prezzo? Un po’ alto per i servizi offerti. Il wi-fi non funziona per niente nelle camere al terzo piano.', 'What problems are there at breakfast, and where does the wi-fi not work?', 'Too many people and few free chairs; in the rooms on the third floor.'],
  listening: ['Non c’è abbastanza pasta per tutti: siamo in otto e ne abbiamo solo mezzo chilo. Compra un po’ di pane, per favore.', 'Listen. What is the problem, and what does the speaker ask?', 'There isn’t enough pasta for eight; to buy some bread.'],
  speaking: 'Describe your city or workplace: what there is too much of, too little of, and whether there is enough of something; use molto as both adjective and adverb.',
  writing: ['Write a short online review (60–80 words) of a café, restaurant or gym.', 'Il bar Aurora è molto carino e abbastanza economico. I cornetti sono buonissimi, ma ce ne sono pochi dopo le dieci. Il personale è molto simpatico, anche se a volte c’è troppa gente e bisogna aspettare tanto. La musica è un po’ alta. Il wi-fi non funziona per niente. In generale però ci torno volentieri: voto 4 su 5!', 'Check: agreement before nouns (troppa gente, pochi cornetti), invariable forms before adjectives (molto carino), abbastanza and per niente.'],
  corrections: [
    ['Ci sono molto persone.', 'Ci sono molte persone.', 'Before a noun, molto agrees: molte persone.'],
    ['Le scarpe sono molte care.', 'Le scarpe sono molto care.', 'Before an adjective, molto is an adverb and doesn’t change.']
  ],
  questions: [
    ['How many hours does the patient sleep?', ['Five at most', 'Eight', 'Seven'], 0, 'Cinque ore al massimo.'],
    ['How many coffees does the patient drink?', ['About six', 'Two', 'None'], 0, 'Forse sei.'],
    ['Why doesn’t the patient exercise?', ['Little time', 'Back pain', 'No gym nearby'], 0, 'Ho poco tempo.'],
    ['What is good about the Hotel Panorama?', ['Location and very kind staff', 'The wi-fi', 'The breakfast room'], 0, 'La posizione è ottima… il personale è molto gentile.'],
    ['What does the reviewer think of the price?', ['A bit high', 'Very cheap', 'Fair'], 0, 'Un po’ alto per i servizi offerti.'],
    ['Listen. How many people are there?', ['Eight', 'Six', 'Four'], 0, 'Siamo in otto.', 'listen'],
    ['Complete: Ho ___ cose da fare oggi.', ['tante', 'tanto', 'tanta'], 0, 'Cose is feminine plural: tante.'],
    ['Complete: Questi esercizi sono ___ facili.', ['molto', 'molti', 'molte'], 0, 'Before an adjective: invariable molto.'],
    ['Complete: Non abbiamo ___ tempo.', ['abbastanza', 'abbastanzo', 'abbastanze'], 0, 'Abbastanza never changes.'],
    ['“I don’t like it at all”:', ['Non mi piace per niente.', 'Mi piace per niente.', 'Non mi piace per tutto.'], 0, 'Non… per niente.']
  ]
};
