'use strict';

const expandedA1 = {
  1: {
    title: 'Spell your name',
    objectives: ['Distinguish hard and soft c and g sounds.', 'Ask someone to repeat or spell a surname.', 'Confirm a name at a reception desk.'],
    explanation: [
      'Davanti a e e i, c e g hanno un suono dolce, come in cena e giro. Negli stessi contesti, h mantiene il suono duro, come in chi e ghiaccio. La h non si pronuncia da sola.',
      'Before e or i, c and g are soft in words such as cena and giro. In che, chi, ghe and ghi, h keeps the consonant hard. Compare the opening sounds in cena and che, then in giro and ghiaccio.'
    ],
    words: [
      ['la lettera', 'feminine', 'le lettere', 'letter', 'Il mio nome ha cinque lettere.'],
      ['il cognome', 'masculine', 'i cognomi', 'surname', 'Come si scrive il suo cognome?'],
      ['la tessera', 'feminine', 'le tessere', 'card or pass', 'Sulla tessera c’è il mio nome.'],
      ['l’errore', 'masculine', 'gli errori', 'mistake', 'C’è un errore nel cognome.']
    ],
    construction: 'Use Come + si scrive + singular noun to ask how something is written. With a plural noun use si scrivono. Wait for the answer, then repeat the spelling to verify it. Use con due + letter to clarify doubled consonants.',
    verb: ['Scrivere · presente', 'scrivo, scrivi, scrive, scriviamo, scrivete, scrivono'],
    registers: [
      ['Formal', 'Può ripetere il suo cognome, per favore?', 'Could you repeat your surname, please?'],
      ['Informal', 'Puoi ripetere il tuo cognome?', 'Can you repeat your surname?']
    ],
    dialogue: [
      ['Addetta', 'Buongiorno. Come si scrive il suo cognome?', 'Good morning. How do you spell your surname?'],
      ['Cliente', 'Ricci. Erre, i, ci, ci, i. Con due ci.', 'Ricci. R, I, C, C, I. With two Cs.'],
      ['Addetta', 'Grazie. Controlli il nome sulla tessera, per favore.', 'Thank you. Please check the name on the card.'],
      ['Cliente', 'Sì, adesso è giusto.', 'Yes, it is correct now.']
    ],
    reading: ['Sulla tessera della biblioteca c’è scritto “Rici”. Elena mostra un documento all’addetta. Il cognome sul documento è “Ricci”. L’addetta corregge la tessera.', 'Which document shows the correct spelling?', 'The document Elena shows the attendant gives the correct spelling, Ricci. The library card has a missing C.'],
    listening: ['Mi chiamo Gina, con la gi. Il mio cognome è Galli, con due elle.', 'Listen for Gina’s surname and the letter she repeats.', 'Galli, with two Ls.'],
    speaking: 'Spell your surname aloud. Then play “Come si scrive il suo cognome?” from the dialogue and reply as if you were at reception.',
    writing: ['Write a two-line request asking a receptionist to correct one letter in your surname. State which letter belongs there.', 'Scusi, c’è un errore nel cognome. Si scrive Galli, con due elle.'],
    correction: ['Si scrive i cognomi.', 'Si scrivono i cognomi.', 'With a plural noun, use the plural form scrivono in this construction.'],
    questions: [
      ['Which word starts with the same consonant sound as cena?', ['casa', 'chiave', 'cinema'], 2, 'Cena and cinema both use soft c.'],
      ['Which word starts with the same hard consonant as gatto?', ['giro', 'ghiaccio', 'gelato'], 1, 'The h in ghiaccio keeps g hard before i.'],
      ['Choose the singular question “How is the surname written?”', ['Come si scrive il cognome?', 'Come si scrivono il cognome?', 'Quando scrivi il nome?'], 0, 'Use si scrive with the singular il cognome.'],
      ['At a public counter, how can you politely ask someone to repeat their surname?', ['Ripeti il tuo cognome!', 'Come ti chiami?', 'Può ripetere il suo cognome, per favore?'], 2, 'Può and suo are compatible with formal Lei in this context.'],
      ['What is the plural of la tessera?', ['i tesseri', 'le tessere', 'gli tessere'], 1, 'Tessera is feminine. The plural is le tessere.'],
      ['In the dialogue, how many Cs does Ricci contain?', ['Two', 'One', 'Three'], 0, 'The visitor says con due ci and spells both letters.'],
      ['In the reading, why does Elena show her document?', ['To ask for a new library', 'To pay for a card', 'To confirm the spelling of her surname'], 2, 'The document shows Ricci with both Cs.'],
      ['Listen to Gina. Which surname does she give?', ['Gali', 'Galli', 'Cali'], 1, 'Gina says Galli and specifies con due elle.', 'listen'],
      ['Complete “Noi ___ il nome sul modulo.”', ['scrivo', 'scrivete', 'scriviamo'], 2, 'Noi takes scriviamo.'],
      ['Which instruction means “Please check the name on the card”?', ['Controlli il nome sulla tessera, per favore.', 'Scrivo il numero sul foglio.', 'Come si scrivono i nomi?'], 0, 'Controlli is a formal instruction to check the name on the card.']
    ]
  },
  2: {
    title: 'Tell the time and confirm an appointment',
    objectives: ['Ask for and tell the time.', 'Distinguish a clock time from an appointment time.', 'Confirm a changed appointment clearly.'],
    explanation: [
      'Per dire l’ora, usa È l’una oppure Sono le più un numero. Per un appuntamento usa all’una o alle più un numero. Puoi usare e un quarto per quindici minuti ed e mezza per trenta minuti.',
      'Use È l’una for one o’clock and Sono le for the other numbered hours. Use all’una or alle when saying at what time an event takes place. For thirty minutes past the hour, say e mezza or e trenta. Written schedules often use the 24-hour clock.'
    ],
    words: [
      ['l’ora', 'feminine', 'le ore', 'hour', 'Il corso dura due ore.'],
      ['il minuto', 'masculine', 'i minuti', 'minute', 'Aspettiamo cinque minuti.'],
      ['l’appuntamento', 'masculine', 'gli appuntamenti', 'appointment', 'Il mio appuntamento è alle tre.'],
      ['il quarto', 'masculine', 'i quarti', 'quarter', 'Sono le due e un quarto.']
    ],
    construction: 'Use the pattern Sono le + hour + e + minutes for the current time. To ask for an appointment time, use A che ora + verb. To confirm a change, repeat both the day and the new time.',
    verb: ['Essere · presente', 'sono, sei, è, siamo, siete, sono'],
    registers: [
      ['Formal', 'Scusi, mi conferma l’orario?', 'Excuse me, can you confirm the time for me?'],
      ['Informal', 'Mi confermi l’orario?', 'Can you confirm the time for me?']
    ],
    dialogue: [
      ['Segreteria', 'Buongiorno. Possiamo spostare l’appuntamento alle tre e un quarto?', 'Good morning. Can we move the appointment to quarter past three?'],
      ['Paolo', 'Martedì alle tre e un quarto, giusto?', 'Tuesday at quarter past three, right?'],
      ['Segreteria', 'Sì, martedì alle quindici e quindici.', 'Yes, Tuesday at 15:15.'],
      ['Paolo', 'Va bene, grazie. A martedì.', 'That works. Thank you. See you Tuesday.']
    ],
    reading: ['Messaggio della biblioteca. Il laboratorio di sabato inizia alle 10:30 in sala due. La biblioteca apre alle dieci. Per il laboratorio arriva cinque minuti prima.', 'When does the library open, and when should participants arrive?', 'It opens at 10:00. Participants should arrive at 10:25.'],
    listening: ['Il corso del mattino comincia alle nove e mezza. La pausa è alle undici.', 'Listen for the start time and the break time.', 'The course starts at 9:30 and the break is at 11:00.'],
    speaking: 'Say the current time in Italian. Then imagine an appointment moves from 14:00 to 15:30 and repeat the new day and time aloud.',
    writing: ['Write a short message confirming a meeting on Thursday at 13:15. Include a greeting and farewell.', 'Ciao, ti confermo il nostro incontro di giovedì all’una e un quarto. A giovedì!'],
    correction: ['Sono le una. Il corso comincia alle una.', 'È l’una. Il corso comincia all’una.', 'One o’clock is singular, and a + l’una becomes all’una.'],
    questions: [
      ['What is the natural answer to Che ore sono? at 1:00?', ['Sono le uno.', 'È l’una.', 'È alle una.'], 1, 'One o’clock uses the singular È l’una.'],
      ['Choose “The appointment is at one.”', ['L’appuntamento è all’una.', 'L’appuntamento sono l’una.', 'L’appuntamento è alle una.'], 0, 'Use all’una for at one o’clock.'],
      ['Which phrase expresses 2:15?', ['Le due meno un quarto', 'Le due e mezza', 'Le due e un quarto'], 2, 'E un quarto adds fifteen minutes.'],
      ['What time does Paolo confirm in the dialogue?', ['15:15', '13:15', '15:30'], 0, 'Le tre e un quarto and le quindici e quindici both refer to 15:15 in this dialogue.'],
      ['At what time should workshop participants arrive?', ['10:35', '10:25', '10:00'], 1, 'Five minutes before 10:30 is 10:25.'],
      ['Listen to the morning announcement. When does the break start?', ['09:30', '10:30', '11:00'], 2, 'The announcement says La pausa è alle undici.', 'listen'],
      ['Which question asks for the time at which class starts?', ['A che ora comincia il corso?', 'Quante ore dura il corso?', 'Che giorno è oggi?'], 0, 'A che ora asks when an event occurs.'],
      ['Which request uses the informal second person?', ['Scusi, mi conferma l’orario?', 'Mi confermi l’orario?', 'Ci conferma l’orario, signora?'], 1, 'Confermi is the present form for tu in a direct question.'],
      ['What is the plural of l’appuntamento?', ['le appuntamente', 'i appuntamenti', 'gli appuntamenti'], 2, 'Use gli before a masculine plural noun beginning with a vowel.'],
      ['Complete “___ le sette e mezza.”', ['Sono', 'È', 'Siamo'], 0, 'Use Sono le to tell time for other numbered hours.']
    ]
  }
};
