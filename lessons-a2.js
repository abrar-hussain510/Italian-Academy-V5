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
