'use strict';

/* Native Italian: full conversations by level or mixed, question-and-answer practice, and the short words native speakers use.
   Replaces the old Daily talk page. */
(function () {
  /* # id | level | Italian title | English title | topic      Speaker: Italian | English
     ? question | right answer | wrong | wrong                 w word | what it means here */
  const SCENES = `
# stazione|A1|In stazione|Which platform?|Train
Luca: Scusi, un’informazione!|Excuse me, can I ask you something?
Signora: Sì, mi dica.|Yes, go ahead.
Luca: Il treno per Milano, da che binario parte?|The train to Milan, which platform does it leave from?
Signora: Dal tre. Però guardi, è in ritardo.|From three. But look, it’s late.
Luca: Ah, ecco. Di quanto?|Ah, I see. By how much?
Signora: Boh, dieci minuti, credo.|No idea, ten minutes, I think.
Luca: Vabbè, dai. Grazie mille!|Oh well, all right. Thanks a lot!
Signora: Si figuri. Buon viaggio!|You’re welcome. Have a good journey!
? Da che binario parte il treno?|Dal binario tre|Dal binario dieci|Dal binario due
? Il treno è in orario?|No, è in ritardo|Sì, è in orario|No, è cancellato
w mi dica|“tell me” = go ahead, how can I help? (polite)
w guardi|“look”: gets attention before some news (polite)
w ecco|here: “I see, that explains it”
w boh|I don’t know, no idea
w vabbè|short for va bene: “oh well, never mind”
w si figuri|don’t mention it (polite). With a friend: figurati
# bar|A1|Al bar|Breakfast at the bar|Bar and restaurant
Barista: Ciao, dimmi!|Hi, what can I get you?
Sara: Un caffè e un cornetto, grazie.|A coffee and a croissant, please.
Barista: Vuoto o alla crema?|Plain or with custard?
Sara: Mah, alla crema, dai.|Hmm, with custard, go on.
Barista: Ecco qua. Altro?|Here you are. Anything else?
Sara: No, basta così. Quant’è?|No, that’s all. How much is it?
Barista: Sono tre euro.|That’s three euros.
Sara: Ecco a te. Buona giornata!|Here you go. Have a nice day!
Barista: Anche a te, ciao ciao!|You too, bye!
? Che cosa mangia Sara?|Un cornetto alla crema|Un cornetto vuoto|Un panino
? Quanto paga?|Tre euro|Due euro|Dieci euro
w dimmi|“tell me” = what would you like? (friendly)
w mah|hmm, let me think
w ecco qua|here you are
w basta così|that’s all, thanks
w quant’è?|short for quanto è? = how much is it?
# strada|A1|Per strada|Where is the pharmacy?|Street
Marco: Scusa, sai dov’è la farmacia?|Excuse me, do you know where the pharmacy is?
Anna: Allora, sempre dritto, poi la prima a destra.|Right, so, straight on, then the first on the right.
Marco: È lontana?|Is it far?
Anna: Ma no, saranno cinque minuti a piedi.|Not at all, it’s about five minutes on foot.
Marco: Quindi dritto e poi a destra, giusto?|So straight on and then right, correct?
Anna: Esatto! La vedi subito, è vicino alla banca.|Exactly! You’ll see it straight away, it’s near the bank.
Marco: Perfetto, grazie!|Perfect, thanks!
Anna: Figurati, ciao!|No problem, bye!
? Dov’è la farmacia?|Vicino alla banca|Vicino alla stazione|Vicino al bar
? Quanto ci vuole a piedi?|Circa cinque minuti|Circa dieci minuti|Un’ora
w allora|so, right: starts an answer and gives you time
w ma no|not at all
w saranno|future for a guess: “it’s probably…”
w giusto?|right? correct?
w figurati|no problem, you’re welcome (friendly)
# piacere|A1|Piacere!|Meeting someone new|Friends
Giulia: Ciao! Piacere, Giulia.|Hi! Nice to meet you, I’m Giulia.
Omar: Piacere mio, sono Omar.|Nice to meet you too, I’m Omar.
Giulia: Di dove sei?|Where are you from?
Omar: Sono egiziano, ma abito a Novara.|I’m Egyptian, but I live in Novara.
Giulia: Ah, che bello! E da quanto sei qui?|Oh, how nice! And how long have you been here?
Omar: Da un anno, più o meno.|For a year, more or less.
Giulia: Però, parli bene!|Wow, you speak well!
Omar: Eh, insomma, ci provo!|Well, so-so, I try!
? Dove abita Omar?|A Novara|A Milano|In Egitto
? Da quanto tempo è in Italia?|Da circa un anno|Da un mese|Da dieci anni
w piacere|short for piacere di conoscerti = nice to meet you
w però|here, alone at the start: “wow, not bad!”
w insomma|so-so, not really
w più o meno|more or less, about
w ci provo|I try, I do my best
# cassa|A1|Alla cassa|At the supermarket till|Supermarket
Cassiera: Buongiorno! Ha la tessera?|Good morning! Do you have a loyalty card?
Paolo: No, non ce l’ho.|No, I don’t have one.
Cassiera: Vuole un sacchetto?|Would you like a bag?
Paolo: Sì, uno, grazie.|Yes, one, please.
Cassiera: Sono quindici euro. Carta o contanti?|That’s fifteen euros. Card or cash?
Paolo: Carta. Posso?|Card. May I?
Cassiera: Prego, appoggi pure qui.|Please, just tap it here.
Paolo: Fatto.|Done.
Cassiera: Perfetto. Ecco lo scontrino, arrivederci!|Perfect. Here’s your receipt, goodbye!
? Come paga Paolo?|Con la carta|In contanti|Con il telefono
? Paolo ha la tessera?|No, non ce l’ha|Sì, ce l’ha|L’ha persa
w non ce l’ho|I don’t have it: natives always add ce (ce l’ho = I have it)
w posso?|may I? One word is enough
w prego|please, go ahead
w pure|softens an order: “feel free, go ahead”
w fatto|done!
# telefonata|A1|Una telefonata veloce|A quick phone call|Friends
Davide: Pronto?|Hello?
Elena: Ehi, ciao! Sono io. Dove sei?|Hey, hi! It’s me. Where are you?
Davide: Sto arrivando, due minuti!|I’m coming, two minutes!
Elena: Sì, sì, dici sempre così!|Yeah, yeah, you always say that!
Davide: Dai, giuro! Sono già in macchina.|Come on, I swear! I’m already in the car.
Elena: Ok, ti aspetto davanti al bar.|OK, I’ll wait for you in front of the bar.
Davide: Va bene, a tra poco!|All right, see you soon!
Elena: Ciao, ciao, ciao!|Bye, bye!
? Dove aspetta Elena?|Davanti al bar|In macchina|A casa
? Dov’è Davide?|In macchina|Al bar|In treno
w pronto?|hello? Only on the phone
w ehi|hey
w sto arrivando|I’m on my way
w dai|come on!
w a tra poco|see you in a short while
# autobus|A2|Sull’autobus|Where do I get off?|Bus
Yasmin: Scusi, questo va in centro?|Excuse me, does this one go to the centre?
Autista: Sì sì, salga pure.|Yes, yes, hop on.
Yasmin: E dove devo scendere per il mercato?|And where should I get off for the market?
Autista: Alla quarta fermata. Anzi no, alla quinta.|At the fourth stop. Actually no, the fifth.
Yasmin: Mi può avvisare lei, per favore?|Could you let me know, please?
Autista: Certo, non si preoccupi.|Of course, don’t worry.
Yasmin: Il biglietto si fa qui?|Can I buy the ticket here?
Autista: Sì, basta appoggiare la carta lì.|Yes, you just tap your card there.
Yasmin: Ah, comodo! Grazie.|Oh, handy! Thanks.
? A quale fermata deve scendere Yasmin?|Alla quinta|Alla quarta|Alla prima
? Come fa il biglietto?|Con la carta, sull’autobus|In edicola|Con i contanti
w questo|this one: no need to say “autobus”
w anzi|or rather, actually: corrects what you just said
w certo|of course
w si fa|people do it, you can get it
w basta + verb|you only need to…
# biglietteria|A2|Alla biglietteria|Buying a train ticket|Train
Cliente: Buongiorno, un biglietto per Torino, per favore.|Good morning, a ticket to Turin, please.
Impiegato: Solo andata o andata e ritorno?|One way or return?
Cliente: Andata e ritorno. Quanto viene?|Return. How much does it come to?
Impiegato: Venti euro. Parte adesso?|Twenty euros. Are you leaving now?
Cliente: Sì, il primo che c’è.|Yes, the first one there is.
Impiegato: Allora, c’è quello delle nove, però deve cambiare.|So, there’s the nine o’clock one, but you have to change.
Cliente: Ah, mannaggia. Non c’è un diretto?|Oh, damn. Isn’t there a direct one?
Impiegato: Sì, ma parte fra un’ora.|Yes, but it leaves in an hour.
Cliente: Vabbè, aspetto. Prendo quello.|Oh well, I’ll wait. I’ll take that one.
? Che biglietto vuole il cliente?|Andata e ritorno|Solo andata|Un abbonamento
? Perché non prende il treno delle nove?|Perché deve cambiare|Perché costa troppo|Perché è pieno
w quanto viene?|how much does it cost? (more natural than quanto costa)
w quello delle nove|the nine o’clock one
w mannaggia|damn, oh no (mild, not rude)
w un diretto|a direct train: natives drop “treno”
w fra un’ora|an hour from now
# binario|A2|Sul binario|My train is cancelled|Train
Nina: Scusa, sai se questo ferma a Borgomanero?|Excuse me, do you know if this one stops at Borgomanero?
Teo: Mi sa di sì, però non sono sicuro.|I think so, but I’m not sure.
Nina: Ma è quello delle otto?|But is it the eight o’clock one?
Teo: No no, quello è cancellato.|No, no, that one is cancelled.
Nina: Ma dai! Di nuovo?|You’re kidding! Again?
Teo: Eh sì, c’è sciopero.|Yeah, there’s a strike.
Nina: Ci mancava solo questa!|That’s all I needed!
Teo: Tranquilla, il prossimo è tra mezz’ora.|Don’t worry, the next one is in half an hour.
? Perché il treno delle otto non c’è?|C’è sciopero|C’è un guasto|C’è la neve
? Quando parte il prossimo?|Tra mezz’ora|Tra un’ora|Alle otto
w mi sa di sì|I think so (mi sa che = I think that)
w ma dai!|no way! you’re kidding!
w eh sì|yeah, I’m afraid so
w ci mancava solo questa|that’s all I needed!
w tranquilla|don’t worry (to a man: tranquillo)
# ristorante|A2|Al ristorante|A table for two|Bar and restaurant
Cameriere: Buonasera, in quanti siete?|Good evening, how many are you?
Rita: Siamo in due. C’è posto?|There are two of us. Is there room?
Cameriere: Certo, accomodatevi pure lì.|Of course, please take a seat over there.
Rita: Grazie. Cosa ci consiglia?|Thanks. What do you recommend?
Cameriere: Oggi il risotto è buonissimo.|Today the risotto is really good.
Rita: Allora vada per il risotto!|Then let’s go for the risotto!
Cameriere: Ottimo. E da bere?|Great. And to drink?
Rita: Un’acqua naturale e basta, grazie.|Just a still water, thanks.
? Che cosa mangiano?|Il risotto|La pizza|La pasta
? Che cosa bevono?|Acqua naturale|Vino rosso|Acqua frizzante
w in quanti siete?|how many of you are there?
w siamo in due|there are two of us
w accomodatevi|make yourselves comfortable, sit down
w vada per…|let’s go for…
w e basta|and that’s all
# medico|A2|Dal medico|Booking an appointment|Doctor
Segretaria: Studio medico, buongiorno.|Doctor’s office, good morning.
Karim: Buongiorno, vorrei prendere un appuntamento.|Good morning, I’d like to make an appointment.
Segretaria: È urgente?|Is it urgent?
Karim: Beh, ho mal di gola da tre giorni.|Well, I’ve had a sore throat for three days.
Segretaria: Ho capito. Domani alle undici le va bene?|I see. Is tomorrow at eleven OK for you?
Karim: Un po’ più tardi si può?|Would a bit later be possible?
Segretaria: Vediamo. Alle quattro?|Let’s see. At four?
Karim: Perfetto, segni pure.|Perfect, put me down.
Segretaria: A posto così. A domani!|All set. See you tomorrow!
? Che problema ha Karim?|Ha mal di gola|Ha mal di testa|Ha la febbre
? A che ora è l’appuntamento?|Alle quattro|Alle undici|Alle tre
w beh|well…
w le va bene?|does that suit you? (polite; friendly: ti va bene?)
w si può?|is it possible? can we?
w vediamo|let’s see
w a posto così|all done, all set
# farmacia|A2|In farmacia|Something for a headache|Doctor
Farmacista: Buonasera, mi dica.|Good evening, how can I help?
Lina: Salve, ha qualcosa per il mal di testa?|Hello, do you have something for a headache?
Farmacista: Sì. È per lei?|Yes. Is it for you?
Lina: No, è per mio marito.|No, it’s for my husband.
Farmacista: Prende altri farmaci?|Does he take any other medicines?
Lina: Che io sappia, no.|Not that I know of.
Farmacista: È allergico a qualcosa?|Is he allergic to anything?
Lina: No, niente di particolare.|No, nothing in particular.
Farmacista: Bene. Legga il foglietto, mi raccomando.|Good. Make sure you read the leaflet.
Lina: Certo, ci mancherebbe. Grazie!|Of course, absolutely. Thank you!
? Per chi è la medicina?|Per il marito di Lina|Per Lina|Per il figlio di Lina
? Che cosa deve leggere Lina?|Il foglietto|La ricetta|Lo scontrino
w salve|hello: safe when you don’t know if ciao or buongiorno fits
w che io sappia|as far as I know
w niente di particolare|nothing special
w mi raccomando|please don’t forget, make sure
w ci mancherebbe|of course, goes without saying
# stasera|A2|Che fai stasera?|Plans with a friend|Friends
Fede: Oh, che fai stasera?|Hey, what are you doing tonight?
Ale: Niente di che. Perché?|Nothing much. Why?
Fede: Ti va una pizza?|Do you fancy a pizza?
Ale: Magari! A che ora?|I’d love to! What time?
Fede: Facciamo alle sette?|Shall we say seven?
Ale: Alle sette non ce la faccio. Alle otto?|I can’t make it at seven. At eight?
Fede: Ok, ci sta. Passo a prenderti?|OK, that works. Shall I pick you up?
Ale: Grande! Allora ci vediamo dopo.|Great! See you later then.
? A che ora si vedono?|Alle otto|Alle sette|Alle nove
? Che cosa mangiano?|Una pizza|Un gelato|Il sushi
w che fai?|short for che cosa fai?
w niente di che|nothing much
w ti va…?|do you feel like…?
w magari!|I’d love to! if only!
w non ce la faccio|I can’t manage, I can’t make it
w ci sta|that works, fair enough
# vestiti|A2|Nel negozio di vestiti|Trying on a shirt|Shop
Commessa: Ciao, posso aiutarti?|Hi, can I help you?
Ivan: No grazie, do solo un’occhiata.|No thanks, I’m just having a look.
Commessa: Fai pure!|Go ahead!
Ivan: Anzi, scusa, c’è la media di questa?|Actually, sorry, do you have this in a medium?
Commessa: Aspetta che guardo. Sì, eccola!|Hang on, I’ll check. Yes, here it is!
Ivan: La posso provare?|Can I try it on?
Commessa: Certo, i camerini sono in fondo.|Sure, the fitting rooms are at the back.
Ivan: Mi sta un po’ larga, mi sa.|It’s a bit loose on me, I think.
Commessa: Ma no, ti sta benissimo!|Not at all, it looks great on you!
? Dove sono i camerini?|In fondo|All’entrata|Al primo piano
? Secondo Ivan, com’è la maglia?|Un po’ larga|Un po’ stretta|Troppo corta
w do un’occhiata|I’m having a look
w fai pure|go ahead, feel free
w aspetta che guardo|hang on, let me check
w eccola|here it is (la = the shirt)
w mi sta…|it fits me…
w mi sa|I think (at the end of a sentence too)
# weekend|B1|Lunedì in ufficio|How was your weekend?|Colleagues
Carla: Allora, com’è andato il weekend?|So, how was your weekend?
Enzo: Guarda, lasciamo perdere.|Look, don’t even ask.
Carla: Perché, cos’è successo?|Why, what happened?
Enzo: Mi si è rotta la macchina in autostrada.|My car broke down on the motorway.
Carla: Oddio, che sfortuna! E come hai fatto?|Oh God, what bad luck! So what did you do?
Enzo: Per fortuna mi ha aiutato un tizio.|Luckily some guy helped me.
Carla: Meno male, va’. Un caffè?|Thank goodness for that. Coffee?
Enzo: Sì, che ne ho proprio bisogno.|Yes, I really need one.
? Che problema ha avuto Enzo?|La macchina si è rotta|Ha perso il treno|È stato male
? Chi l’ha aiutato?|Uno sconosciuto|Carla|La polizia
w lasciamo perdere|let’s forget it, don’t ask
w oddio|oh my God (common and mild)
w un tizio|some guy
w meno male|thank goodness
w proprio|really, truly
# magazzino|B1|Un problema in magazzino|The stock doesn’t match|Warehouse
Capo: Senti, hai un attimo?|Listen, have you got a second?
Samir: Sì, dimmi pure.|Yes, go ahead.
Capo: Mi sa che i conti non tornano.|I think the numbers don’t add up.
Samir: Cioè? Cosa manca?|Meaning what? What’s missing?
Capo: Mancano dieci scatole, più o meno.|Ten boxes are missing, more or less.
Samir: Strano. Le avevo contate ieri.|Strange. I had counted them yesterday.
Capo: Eh, lo so. Ci dai un’occhiata tu?|Yeah, I know. Will you take a look?
Samir: Certo, ci penso io. Ti faccio sapere entro oggi.|Sure, I’ll take care of it. I’ll let you know by the end of today.
? Che cosa manca?|Dieci scatole|Due pacchi|I documenti
? Chi controlla?|Samir|Il capo|Un collega
w senti|listen: starts a conversation (polite: senta)
w hai un attimo?|do you have a moment?
w i conti non tornano|the numbers don’t add up
w cioè?|meaning? can you explain?
w ci penso io|I’ll take care of it
w ti faccio sapere|I’ll let you know
# appartamento|B1|Cerco casa|Calling about a flat|Landlord
Signora: Pronto, chi parla?|Hello, who’s speaking?
Adil: Buongiorno, chiamo per l’appartamento. È ancora libero?|Good morning, I’m calling about the flat. Is it still available?
Signora: Sì, guardi, per ora sì.|Yes, look, for now it is.
Adil: E le spese sono comprese?|And are the bills included?
Signora: No, quelle sono a parte. Saranno cento euro al mese.|No, those are separate. They’re about a hundred euros a month.
Adil: Ah, ecco. E si può vedere?|Ah, I see. And can I see it?
Signora: Come no! Quando le farebbe comodo?|Of course! When would suit you?
Adil: Per me anche domani, tanto sono libero.|Tomorrow is fine for me, I’m free anyway.
? Le spese sono comprese?|No, sono a parte|Sì, sono comprese|Non si sa
? Quando può vedere la casa Adil?|Anche domani|Solo sabato|Tra un mese
w per ora|for now
w a parte|separate, not included
w come no!|of course! (it is a yes, not a no)
w le farebbe comodo?|would it suit you?
w tanto|here: anyway, in any case
# comune|B1|Allo sportello del Comune|Registering residence|Offices
Impiegata: Avanti! A chi tocca?|Next! Whose turn is it?
Yusuf: Tocca a me. Vorrei chiedere la residenza.|It’s my turn. I’d like to apply for residence.
Impiegata: Ha già compilato il modulo?|Have you already filled in the form?
Yusuf: No, veramente non sapevo che servisse.|No, actually I didn’t know I needed one.
Impiegata: Eccolo. Mi serve anche un documento.|Here it is. I also need an ID.
Yusuf: Ce l’ho qui. E quanto ci vuole, di solito?|I have it here. And how long does it usually take?
Impiegata: Dipende. Passa un vigile a controllare.|It depends. An officer comes by to check.
Yusuf: Ah, quindi devo farmi trovare in casa?|Oh, so I have to be at home?
Impiegata: Eh, sarebbe meglio, sì.|Well, it would be better, yes.
? Che cosa vuole chiedere Yusuf?|La residenza|Il passaporto|Un lavoro
? Chi passa a controllare?|Un vigile|Un medico|Il postino
w a chi tocca?|whose turn is it? Answer: tocca a me
w veramente|actually, to be honest
w mi serve|I need (it is needed by me)
w quanto ci vuole?|how long does it take?
w dipende|it depends
# vicino|B1|Il vicino rumoroso|Noise next door|Home
Vicina: Scusa se ti disturbo, eh.|Sorry to bother you.
Leo: Ma figurati, dimmi.|No problem at all, tell me.
Vicina: È che ieri sera c’era un po’ di rumore.|It’s just that last night there was a bit of noise.
Leo: Oddio, hai ragione, scusami!|Oh God, you’re right, I’m sorry!
Vicina: Niente di grave, è solo che mi alzo alle cinque.|It’s nothing serious, it’s just that I get up at five.
Leo: Caspita! Non lo sapevo mica.|Wow! I had no idea.
Vicina: Tranquillo, non te la prendere.|Don’t worry, don’t take it badly.
Leo: No no, anzi, hai fatto bene a dirmelo.|No, no, on the contrary, you were right to tell me.
? Qual è il problema?|C’era rumore|C’era un cattivo odore|Mancava l’acqua
? A che ora si alza la vicina?|Alle cinque|Alle otto|Alle dieci
w è che…|it’s just that…: a soft way to explain a problem
w niente di grave|nothing serious
w caspita|wow, goodness
w mica|makes “not” stronger: not at all
w non te la prendere|don’t get upset, don’t take it badly
# partita|B1|Parlando della partita|Arguing about football|Friends
Gino: Hai visto la partita ieri?|Did you see the match yesterday?
Beppe: Lascia stare, che rabbia!|Don’t get me started, so annoying!
Gino: Ma il rigore c’era o no?|But was it a penalty or not?
Beppe: Macché! Non l’ha nemmeno toccato!|No way! He didn’t even touch him!
Gino: Secondo me sì, invece.|I think it was, actually.
Beppe: Ma va’! Che partita hai visto?|Come off it! What match did you watch?
Gino: Vabbè, tanto non andiamo mai d’accordo.|Oh well, we never agree anyway.
Beppe: Appunto. Offri tu da bere?|Exactly. Are you buying the drinks?
? Secondo Beppe, c’era il rigore?|No|Sì|Non lo sa
? Gino e Beppe vanno d’accordo?|No, mai|Sì, sempre|Solo sul calcio
w lascia stare|forget it, don’t get me started
w macché!|no way! not at all!
w invece|instead: “I say the opposite”
w ma va’!|come off it! no way!
w appunto|exactly, that’s my point
# colloquio|B2|Com’è andato il colloquio?|After a job interview|Employer
Marta: Allora? Com’è andato ’sto colloquio?|So? How did this interview go?
Ravi: Mah, non saprei. Bene, credo.|Hmm, I couldn’t say. Well, I think.
Marta: Cioè? Raccontami un po’.|Meaning? Tell me a bit.
Ravi: Niente, mi hanno fatto un sacco di domande.|Well, they asked me loads of questions.
Marta: E tu te la sei cavata?|And did you manage?
Ravi: Direi di sì. A un certo punto mi sono bloccato, però.|I’d say so. At one point I froze, though.
Marta: Capita a tutti. Vedrai che ti richiamano!|It happens to everyone. They’ll call you back, you’ll see!
Ravi: Speriamo bene, va’.|Let’s hope so.
Marta: In bocca al lupo!|Good luck!
Ravi: Crepi!|Thanks!
? Come si è sentito Ravi a un certo punto?|Si è bloccato|Si è arrabbiato|Si è annoiato
? Che cosa pensa Marta?|Che lo richiameranno|Che non è andata bene|Che deve cambiare città
w ’sto|short for questo (’sta = questa). Only spoken, only informal
w niente|here a filler: “well, so…”, not “nothing”
w un sacco di|loads of
w cavarsela|to manage, to get by
w in bocca al lupo|good luck! The answer is crepi! (or viva il lupo!)
# meccanico|B2|Dal meccanico|Talking about the price|Shop
Meccanico: Allora, ho dato un’occhiata alla macchina.|So, I’ve had a look at the car.
Cliente: E quindi? È grave?|And so? Is it serious?
Meccanico: Grave no, però i freni sono da cambiare.|Not serious, but the brakes need changing.
Cliente: Ahia. E quanto mi viene a costare?|Ouch. And how much is it going to cost me?
Meccanico: Sui trecento euro, euro più, euro meno.|Around three hundred euros, give or take.
Cliente: Accidenti! Non si può fare qualcosina?|Blimey! Can’t you take a little off?
Meccanico: Dai, facciamo duecentottanta e non se ne parla più.|All right, let’s say two hundred and eighty and that’s final.
Cliente: Affare fatto. Per quando è pronta?|Deal. When will it be ready?
? Che cosa bisogna cambiare?|I freni|Le gomme|Il motore
? Qual è il prezzo finale?|Duecentottanta euro|Trecento euro|Duecento euro
w ahia|ouch
w sui trecento euro|around three hundred euros
w accidenti|blimey, wow
w non si può fare qualcosina?|can you give me a small discount?
w affare fatto|deal!
# franco|B2|Hai sentito?|Gossip about a colleague|Colleagues
Lia: Oh, hai sentito di Franco?|Hey, did you hear about Franco?
Ugo: No, che è successo?|No, what happened?
Lia: Si è licenziato, così, di punto in bianco.|He quit, just like that, out of the blue.
Ugo: Ma non mi dire! E perché?|You don’t say! Why?
Lia: A quanto pare si è stufato.|Apparently he got fed up.
Ugo: Beh, un po’ me l’aspettavo.|Well, I half expected it.
Lia: Davvero? Io ci sono rimasta di sasso.|Really? I was stunned.
Ugo: Acqua in bocca però, mi raccomando!|Keep it to yourself though, please!
? Che cosa ha fatto Franco?|Ha lasciato il lavoro|Ha cambiato casa|Si è sposato
? Ugo è molto sorpreso?|No, un po’ se l’aspettava|Sì, moltissimo|Non ci crede
w di punto in bianco|out of the blue
w non mi dire!|you don’t say!
w a quanto pare|apparently
w stufarsi|to get fed up
w restarci di sasso|to be stunned (“left like a stone”)
w acqua in bocca|keep it secret (“water in your mouth”)
# conto|B2|Chi paga?|Fighting over the bill|Bar and restaurant
Pia: Allora, chiediamo il conto?|So, shall we ask for the bill?
Nico: Lascia stare, faccio io.|Leave it, I’ll get it.
Pia: Ma no, figurati! Facciamo alla romana.|No, no, don’t be silly! Let’s split it.
Nico: Non se ne parla proprio!|Absolutely not!
Pia: Dai, mi metti in imbarazzo.|Come on, you’re embarrassing me.
Nico: La prossima volta offri tu, va bene?|Next time it’s on you, OK?
Pia: E va bene, ma guarda che ci conto!|All right then, but I’m holding you to it!
Nico: Promesso. Tanto lo so che te ne dimentichi!|Promise. I know you’ll forget anyway!
? Chi paga questa volta?|Nico|Pia|Metà per uno
? Che cosa vuol dire “fare alla romana”?|Dividere il conto|Mangiare a Roma|Non pagare
w faccio io|I’ll do it, I’ll pay
w fare alla romana|to split the bill equally
w non se ne parla|no way, out of the question
w offri tu|it’s your treat
w ci conto|I’m counting on it
# riunione|C1|Una riunione tesa|A tense meeting|Manager
Direttrice: Dunque, veniamo al sodo: siamo in ritardo.|So, let’s get to the point: we’re behind.
Tommaso: Sì, però non è che sia tutta colpa nostra.|Yes, but it’s not as if it’s all our fault.
Direttrice: Per carità, non sto dicendo questo.|Goodness, I’m not saying that.
Tommaso: Diciamo che i fornitori ci hanno messo del loro.|Let’s say the suppliers did their bit to make it worse.
Direttrice: Fatto sta che il cliente è furioso.|The fact remains that the client is furious.
Tommaso: Lo capisco, ma più di così non si poteva fare.|I understand, but we couldn’t have done more than this.
Direttrice: Tagliamo la testa al toro: consegniamo venerdì.|Let’s settle it once and for all: we deliver on Friday.
Tommaso: Ci sto. Basta che poi non si cambi idea.|I’m in. As long as nobody changes their mind later.
? Quando consegnano?|Venerdì|Lunedì|Oggi
? Secondo Tommaso, di chi è la colpa?|Anche dei fornitori|Solo sua|Del cliente
w veniamo al sodo|let’s get to the point
w non è che…|it’s not as if… (then the subjunctive: sia)
w per carità|heaven forbid, of course not
w fatto sta che|the fact remains that
w tagliare la testa al toro|to settle something once and for all
w ci sto|I’m in, I agree
# quantotempo|C1|Quanto tempo!|Meeting an old friend|Friends
Silvia: Ma guarda chi si vede! Quanto tempo!|Look who it is! Long time no see!
Dario: Eh già, sarà una vita che non ci vediamo!|Yeah, it must be ages since we saw each other!
Silvia: Non sei cambiato di una virgola.|You haven’t changed one bit.
Dario: Magari! Ho messo su qualche chilo, altroché.|I wish! I’ve put on a few kilos, I sure have.
Silvia: Ma smettila! E il lavoro, come va?|Oh, stop it! And work, how’s it going?
Dario: Si tira avanti, non mi lamento.|Getting by, I can’t complain.
Silvia: Dobbiamo assolutamente rivederci.|We absolutely have to meet up again.
Dario: Volentieri, basta che non finisca come l’altra volta!|Gladly, as long as it doesn’t end like last time!
? Secondo Silvia, Dario è cambiato?|No, per niente|Sì, molto|Solo un po’
? Come va il lavoro di Dario?|Si tira avanti|Va benissimo|L’ha perso
w guarda chi si vede!|look who it is!
w eh già|yeah, indeed
w una vita|here: ages, a very long time
w magari!|I wish!
w altroché|and how! you bet
w si tira avanti|getting by
# cena|A1|Che c’è per cena?|What’s for dinner?|Home
Marta: Amore, che c’è per cena?|Love, what’s for dinner?
Paolo: Boh, pasta? Ti va?|Dunno, pasta? Do you fancy it?
Marta: Sì, dai. Apparecchio io?|Yes, go on. Shall I lay the table?
Paolo: Sì, grazie. Ah, manca il pane.|Yes, thanks. Oh, there’s no bread.
Marta: Uffa! Vado io, faccio in un attimo.|Ugh! I’ll go, I’ll be quick.
Paolo: Prendi anche il latte, va’.|Get some milk too, will you.
Marta: Ok. Butta la pasta tra dieci minuti!|OK. Put the pasta on in ten minutes!
Paolo: Agli ordini!|Yes, boss!
? Che cosa manca?|Il pane|L’acqua|La pasta
? Chi va a comprarlo?|Marta|Paolo|Nessuno
w amore|love, darling: couples use it all the time
w uffa|ugh, I don’t feel like it
w faccio in un attimo|I’ll be really quick
w butta la pasta|put the pasta in the water (“throw the pasta”)
w agli ordini|yes, boss! (joking)
# mattina|A2|Di corsa, la mattina|A rushed morning|Home
Papà: Sveglia! È tardissimo!|Wake up! It’s really late!
Nadia: Ancora cinque minuti, dai.|Five more minutes, come on.
Papà: Macché cinque minuti! L’autobus passa alle otto.|Five minutes? No way! The bus comes at eight.
Nadia: Uffa. Hai visto le mie scarpe?|Ugh. Have you seen my shoes?
Papà: Saranno sotto il letto, come al solito.|They’ll be under the bed, as usual.
Nadia: Trovate! Il bagno è libero?|Found them! Is the bathroom free?
Papà: Sì, ma sbrigati!|Yes, but hurry up!
Nadia: Arrivo, arrivo!|Coming, coming!
? A che ora passa l’autobus?|Alle otto|Alle sette|Alle nove
? Dove sono le scarpe?|Sotto il letto|In bagno|In cucina
w macché|no way! not at all!
w saranno|a guess: “they’re probably…”
w come al solito|as usual
w sbrigati|hurry up!
w arrivo|I’m coming! (not “I arrive”)
# pulizie|B1|Tocca a te!|Whose turn is it to clean?|Home
Irene: Senti, i piatti chi li lava?|Listen, who’s washing the dishes?
Matteo: Eh, non toccava a te oggi?|Hey, wasn’t it your turn today?
Irene: Ma se li ho lavati ieri!|But I washed them yesterday!
Matteo: Ah, già. Scusa, me n’ero dimenticato.|Oh, right. Sorry, I’d forgotten.
Irene: Come no! E la spazzatura?|Yeah, sure! And the rubbish?
Matteo: La porto giù dopo, promesso.|I’ll take it down later, promise.
Irene: Dopo quando? Puzza!|Later when? It stinks!
Matteo: Va bene, va bene, vado subito!|All right, all right, I’m going now!
? Chi ha lavato i piatti ieri?|Irene|Matteo|Nessuno dei due
? Che cosa fa subito Matteo?|Porta giù la spazzatura|Lava i piatti|Va a dormire
w tocca a te|it’s your turn
w ma se…|but I already…! (protest)
w ah, già|oh, right, now I remember
w come no!|yeah, sure! (ironic here)
w promesso|promise
# palestra1|A1|Primo giorno in palestra|First day at the gym|Gym
Istruttore: Ciao! Prima volta qui?|Hi! First time here?
Hamid: Sì, vorrei fare una prova.|Yes, I’d like to try it out.
Istruttore: Certo! Hai il certificato medico?|Sure! Do you have the medical certificate?
Hamid: No, non ancora. Serve subito?|No, not yet. Do I need it right away?
Istruttore: Per la prova no, tranquillo.|Not for the trial, don’t worry.
Hamid: Ottimo. E quanto costa al mese?|Great. And how much is it per month?
Istruttore: Sono trenta euro.|It’s thirty euros.
Hamid: Ok, ci sta. Dove mi cambio?|OK, fair enough. Where do I get changed?
Istruttore: Gli spogliatoi sono lì, a sinistra.|The changing rooms are there, on the left.
? Che cosa serve per iscriversi?|Il certificato medico|La patente|Una foto
? Dove sono gli spogliatoi?|A sinistra|A destra|In fondo
w prima volta?|first time? No need for “è la tua”
w non ancora|not yet
w serve?|is it needed?
w ci sta|fair enough, that works
w mi cambio|I get changed
# palestra2|A2|Hai finito qui?|Sharing a machine|Gym
Dino: Scusa, ti manca molto qui?|Sorry, have you got long left on this?
Vera: No, l’ultima serie e ho finito.|No, last set and I’m done.
Dino: Tranquilla, fai con calma.|Don’t worry, take your time.
Vera: Se vuoi ci alterniamo.|We can take turns if you like.
Dino: Ah, volentieri! Quanto carichi?|Oh, gladly! How much weight do you use?
Vera: Venti chili. Tu?|Twenty kilos. You?
Dino: Magari! Io ne faccio dieci.|I wish! I do ten.
Vera: Ma va’, si comincia sempre così!|Oh come on, everyone starts like that!
? Quanti chili usa Vera?|Venti|Dieci|Cinque
? Che cosa propone Vera?|Di alternarsi|Di aspettare|Di uscire insieme
w ti manca molto?|have you got long left?
w fai con calma|take your time
w ci alterniamo|we take turns
w magari|I wish!
w ma va’|oh come on! don’t say that!
# palestra3|B1|Sono distrutto|After training|Gym
Sonia: Oh, come va? Hai una faccia!|Hey, how’s it going? You look awful!
Rocco: Sono distrutto. Ieri ho fatto gambe.|I’m wrecked. I did legs yesterday.
Sonia: Ahia. Non riesci a fare le scale, eh?|Ouch. Can’t manage the stairs, huh?
Rocco: Non me ne parlare!|Don’t talk to me about it!
Sonia: Oggi vacci piano, allora.|Take it easy today, then.
Rocco: Sì, faccio giusto un po’ di corsa.|Yes, I’ll just do a bit of running.
Sonia: E ricordati di bere, mi raccomando.|And remember to drink, please.
Rocco: Sì, mamma!|Yes, Mum!
? Perché Rocco è stanco?|Ieri ha fatto gambe|Ha dormito poco|Ha lavorato tanto
? Che cosa fa oggi?|Un po’ di corsa|Le gambe|Niente
w hai una faccia!|you look terrible! (the tone says it)
w sono distrutto|I’m wrecked, exhausted
w non me ne parlare|don’t get me started
w vacci piano|take it easy
w giusto|here: just, only
# fermata|A1|Alla fermata|Waiting for the bus|Bus
Hana: Scusi, l’autobus è già passato?|Excuse me, has the bus already gone?
Signore: No no, non ancora.|No, no, not yet.
Hana: Meno male! Ogni quanto passa?|Thank goodness! How often does it come?
Signore: Mah, ogni venti minuti, in teoria.|Well, every twenty minutes, in theory.
Hana: In teoria?|In theory?
Signore: Eh, è sempre in ritardo!|Yeah, it’s always late!
Hana: Ah, ecco. Eccolo, arriva!|Ah, I see. There it is, it’s coming!
Signore: Oh, che miracolo!|Oh, what a miracle!
? Ogni quanto passa l’autobus?|Ogni venti minuti|Ogni ora|Ogni dieci minuti
? L’autobus di solito è puntuale?|No, è sempre in ritardo|Sì, sempre|Sì, quasi sempre
w meno male|thank goodness
w ogni quanto?|how often?
w in teoria|in theory (but not really)
w eccolo|there it is! (la: eccola)
w che miracolo|what a miracle! (ironic)
# visita|B1|La visita|In the doctor’s room|Doctor
Dottoressa: Allora, che succede?|So, what’s going on?
Bilal: Mi fa male la schiena da una settimana.|My back has been hurting for a week.
Dottoressa: Ha fatto qualche sforzo?|Did you strain it?
Bilal: Eh, al lavoro sollevo pesi tutto il giorno.|Well, at work I lift heavy things all day.
Dottoressa: Ecco, appunto. Qui le fa male?|There, exactly. Does it hurt here?
Bilal: Ahia! Sì, proprio lì.|Ouch! Yes, right there.
Dottoressa: Niente di grave, ma deve riposare.|Nothing serious, but you need to rest.
Bilal: Mi può fare il certificato per il lavoro?|Can you give me a sick note for work?
Dottoressa: Certo. Se non passa, torni pure.|Of course. If it doesn’t go away, do come back.
? Che cosa fa male a Bilal?|La schiena|La testa|Il ginocchio
? Che cosa chiede Bilal?|Il certificato per il lavoro|Una medicina|Un altro medico
w che succede?|what’s going on?
w mi fa male|it hurts me: mi fa male la schiena
w ecco, appunto|there, that’s exactly it
w proprio lì|right there
w se non passa|if it doesn’t go away
# permesso|A2|Chiedere un permesso|Asking for time off|Manager
Amir: Ha un minuto? Dovrei chiederle una cosa.|Do you have a minute? I need to ask you something.
Responsabile: Sì, dimmi pure.|Yes, go ahead.
Amir: Venerdì avrei bisogno di un permesso.|On Friday I would need some time off.
Responsabile: Tutto il giorno?|The whole day?
Amir: No, basta la mattina. Ho una visita.|No, the morning is enough. I have an appointment.
Responsabile: Va bene, nessun problema.|All right, no problem.
Amir: Grazie mille, davvero.|Thanks a lot, really.
Responsabile: Figurati. Mandami solo una mail, così me lo segno.|No problem. Just send me an email, so I can note it down.
? Quando è libero Amir?|Venerdì mattina|Venerdì tutto il giorno|Giovedì sera
? Che cosa deve mandare?|Una mail|Un certificato|Un messaggio vocale
w dovrei chiederle|softer than devo: a polite way to start
w avrei bisogno di|I would need (politer than ho bisogno)
w basta la mattina|the morning is enough
w davvero|really, truly
w me lo segno|I’ll note it down
# ritardo|B1|Di nuovo in ritardo|The manager is not happy|Manager
Responsabile: Senti, possiamo parlare un attimo?|Listen, can we talk for a moment?
Tarek: Certo. È per il ritardo, vero?|Of course. It’s about being late, right?
Responsabile: Eh sì. È la terza volta questo mese.|Yes, it is. It’s the third time this month.
Tarek: Ha ragione, mi scusi. Il treno è un disastro.|You’re right, I’m sorry. The train is a disaster.
Responsabile: Lo capisco, però così non va.|I understand, but it can’t go on like this.
Tarek: E se iniziassi mezz’ora dopo?|What if I started half an hour later?
Responsabile: Mah, si può fare. Però poi recuperi la sera.|Hmm, we can do that. But then you make it up in the evening.
Tarek: Per me va benissimo. Grazie della comprensione.|That’s perfectly fine for me. Thanks for understanding.
? Perché Tarek arriva tardi?|Per colpa del treno|Perché dorme troppo|Per colpa della macchina
? Qual è la soluzione?|Iniziare mezz’ora dopo|Cambiare lavoro|Lavorare da casa
w vero?|right? isn’t it?
w così non va|this isn’t good enough
w e se…?|what if…?
w si può fare|it can be done
w recuperare|to make up the time
# aumento|B2|Chiedere un aumento|Asking for a raise|Manager
Farah: Volevo parlarle del mio stipendio.|I wanted to talk to you about my salary.
Direttore: Prego, si sieda. L’ascolto.|Please, sit down. I’m listening.
Farah: Ormai sono qui da tre anni, e le responsabilità sono aumentate.|I’ve been here three years by now, and my responsibilities have grown.
Direttore: Questo è vero, non lo nego.|That’s true, I don’t deny it.
Farah: Ecco, mi sembrerebbe giusto rivedere la cifra.|Well, I think it would be fair to review the figure.
Direttore: Guardi, quest’anno il budget è quello che è.|Look, this year the budget is what it is.
Farah: Capisco. E un premio a fine anno?|I understand. And a bonus at the end of the year?
Direttore: Su quello possiamo ragionare. Mi dia una settimana.|That we can discuss. Give me a week.
? Da quanto tempo lavora lì Farah?|Da tre anni|Da un anno|Da dieci anni
? Che cosa propone alla fine?|Un premio a fine anno|Più ferie|Un altro ufficio
w volevo parlarle|I wanted to: the past makes a request polite
w ormai|by now, at this point
w è quello che è|it is what it is
w possiamo ragionare|we can talk about it, there’s room
w mi dia|give me (polite)
# azienda|A2|Cercate personale?|Looking for work|Employer
Moussa: Buongiorno, cercate personale?|Good morning, are you looking for staff?
Titolare: Dipende. Che esperienza ha?|It depends. What experience do you have?
Moussa: Ho lavorato due anni in un negozio.|I worked in a shop for two years.
Titolare: Bene. E gli orari? È disponibile il sabato?|Good. And the hours? Are you available on Saturdays?
Moussa: Sì, nessun problema.|Yes, no problem.
Titolare: Ha la patente?|Do you have a driving licence?
Moussa: Sì, e sono automunito.|Yes, and I have my own car.
Titolare: Perfetto. Mi lasci il curriculum, la chiamo io.|Perfect. Leave me your CV, I’ll call you.
? Dove ha lavorato Moussa?|In un negozio|In un bar|In una fabbrica
? Che cosa deve lasciare?|Il curriculum|La patente|Il passaporto
w cercate personale?|are you hiring? (to ask in person)
w dipende|it depends
w automunito|with my own car: a word from job adverts
w la chiamo io|I’ll be the one to call you
# contratto|B1|Parliamo del contratto|Talking about the contract|Employer
Titolare: Allora, la prova è andata bene.|So, the trial went well.
Selma: Mi fa piacere! E adesso?|I’m glad! And now?
Titolare: Le propongo un contratto di sei mesi.|I’m offering you a six-month contract.
Selma: A tempo pieno?|Full time?
Titolare: Sì, quaranta ore. Poi, se va bene, la confermiamo.|Yes, forty hours. Then, if it goes well, we’ll make it permanent.
Selma: E gli straordinari sono pagati?|And is overtime paid?
Titolare: Ci mancherebbe altro!|Of course it is!
Selma: Perfetto. Posso leggerlo con calma stasera?|Perfect. Can I read it calmly tonight?
Titolare: Certo, mi faccia sapere entro domani.|Of course, let me know by tomorrow.
? Quanto dura il contratto?|Sei mesi|Un anno|Tre mesi
? Quando risponde Selma?|Entro domani|Subito|Tra una settimana
w mi fa piacere|I’m glad
w a tempo pieno|full time
w gli straordinari|overtime
w ci mancherebbe altro|of course, it goes without saying
w con calma|without rushing
w mi faccia sapere|let me know (polite)
# magazzino1|A1|Primo giorno in magazzino|First day in the warehouse|Warehouse
Capo: Ciao, sei tu quello nuovo?|Hi, are you the new one?
Idris: Sì, sono Idris. Piacere.|Yes, I’m Idris. Nice to meet you.
Capo: Piacere. Hai le scarpe da lavoro?|Nice to meet you. Do you have safety shoes?
Idris: Sì, eccole.|Yes, here they are.
Capo: Bravo. Allora, i pacchi vanno qui.|Well done. So, the parcels go here.
Idris: Tutti? Anche quelli grandi?|All of them? The big ones too?
Capo: No, quelli grandi vanno in fondo.|No, the big ones go at the back.
Idris: Ok, ho capito.|OK, got it.
Capo: Se hai dubbi, chiedi pure!|If you’re not sure, just ask!
? Dove vanno i pacchi grandi?|In fondo|Qui davanti|Fuori
? Che cosa porta Idris?|Le scarpe da lavoro|I guanti|Il pranzo
w quello nuovo|the new guy
w eccole|here they are (le = le scarpe)
w vanno qui|they go here, their place is here
w in fondo|at the back, at the end
w chiedi pure|feel free to ask
# camion|A2|Arriva il camion|Unloading a truck|Warehouse
Pino: Ragazzi, è arrivato il camion!|Guys, the truck’s here!
Kofi: Arrivo! Quanti bancali sono?|Coming! How many pallets are there?
Pino: Dodici. Mi dai una mano?|Twelve. Can you give me a hand?
Kofi: Certo. Prendo il muletto?|Sure. Shall I get the forklift?
Pino: Sì, ma occhio, il pavimento è bagnato.|Yes, but careful, the floor is wet.
Kofi: Ok, vado piano. Dove li metto?|OK, I’ll go slowly. Where do I put them?
Pino: Lì a destra, vicino alla porta.|Over there on the right, near the door.
Kofi: Fatto! Pausa caffè?|Done! Coffee break?
Pino: Eh, ce la siamo meritata!|Yeah, we’ve earned it!
? Quanti bancali ci sono?|Dodici|Due|Venti
? Perché bisogna stare attenti?|Il pavimento è bagnato|Il camion è rotto|La porta è chiusa
w dare una mano|to give a hand, to help
w il bancale|the pallet
w il muletto|the forklift (“little mule”)
w occhio|watch out! (“eye”)
w vado piano|I’ll go slowly
w ce la siamo meritata|we’ve earned it
# campi|A1|Nei campi|Working on a farm|Farm work
Contadino: Buongiorno! Pronto per lavorare?|Good morning! Ready to work?
Ali: Prontissimo! Da dove comincio?|More than ready! Where do I start?
Contadino: Oggi raccogliamo i pomodori.|Today we’re picking tomatoes.
Ali: Solo quelli rossi, giusto?|Only the red ones, right?
Contadino: Esatto. Quelli verdi, lasciali lì.|Exactly. The green ones, leave them there.
Ali: Ok. E dove li metto?|OK. And where do I put them?
Contadino: Nelle cassette. Piano, eh, sono delicati!|In the crates. Gently, they’re delicate!
Ali: Va bene. Che caldo, però!|All right. It’s so hot, though!
Contadino: Eh, lo so. Bevi tanta acqua, mi raccomando.|Yeah, I know. Make sure you drink lots of water.
? Che cosa raccolgono?|I pomodori|Le mele|L’uva
? Dove li mettono?|Nelle cassette|Nei sacchi|Sul camion
w prontissimo|super ready: -issimo = very
w da dove comincio?|where do I start?
w lasciali lì|leave them there (li = i pomodori)
w piano|gently, slowly
w che caldo!|it’s so hot!
# vendemmia|A2|La vendemmia|The grape harvest|Farm work
Bruno: Hai mai fatto la vendemmia?|Have you ever done a grape harvest?
Lamin: No, mai. È difficile?|No, never. Is it hard?
Bruno: Ma no, è solo faticoso. Guarda, si taglia così.|Not at all, it’s just tiring. Look, you cut like this.
Lamin: Ah, ho capito. E le foglie?|Ah, I see. And the leaves?
Bruno: Quelle le togli. Attento alle dita!|You take those off. Mind your fingers!
Lamin: Sì, sì. A che ora si stacca?|Yes, yes. What time do we knock off?
Bruno: A mezzogiorno, poi si riprende alle due.|At midday, then we start again at two.
Lamin: Se domani piove?|What if it rains tomorrow?
Bruno: Se piove, niente. Ti chiamo io.|If it rains, no work. I’ll call you.
? Lamin ha già fatto la vendemmia?|No, mai|Sì, una volta|Sì, ogni anno
? A che ora si ricomincia?|Alle due|A mezzogiorno|Alle quattro
w faticoso|tiring (hard on the body)
w si taglia così|this is how you cut it: si = people, you
w attento a|watch out for, mind
w staccare|to finish work, to knock off
w niente|here: nothing doing, no work
# stalla|B1|Un problema in stalla|A sick cow|Farm work
Agricoltore: Singh, vieni un attimo?|Singh, can you come here a second?
Singh: Dimmi, che c’è?|Tell me, what’s up?
Agricoltore: Questa mucca non mi convince. Ha mangiato?|I’m not happy with this cow. Has she eaten?
Singh: No, stamattina non ha toccato niente.|No, this morning she didn’t touch anything.
Agricoltore: Mannaggia. Allora chiamo il veterinario.|Damn. Then I’ll call the vet.
Singh: Intanto la separo dalle altre?|Meanwhile, shall I separate her from the others?
Agricoltore: Bravo, meglio così. E il trattore, l’hai sistemato?|Good idea, better that way. And the tractor, did you fix it?
Singh: Quasi, mi manca un pezzo.|Almost, I’m missing a part.
Agricoltore: Va bene, ci pensiamo dopo.|All right, we’ll deal with it later.
? Perché l’agricoltore è preoccupato?|La mucca non mangia|Il trattore è nuovo|Manca il fieno
? Chi chiama?|Il veterinario|Il meccanico|La moglie
w che c’è?|what’s up? what’s wrong?
w non mi convince|something isn’t right with it
w intanto|meanwhile, in the meantime
w meglio così|better that way
w sistemare|to fix, to sort out
w quasi|almost
# caldaia|A2|La caldaia non va|No hot water|Landlord
Sami: Pronto, signora Rossi? Sono Sami, l’inquilino.|Hello, Mrs Rossi? It’s Sami, the tenant.
Padrona: Ah, ciao Sami! Tutto bene?|Oh, hi Sami! Everything all right?
Sami: Insomma. La caldaia non va.|Not really. The boiler isn’t working.
Padrona: Di nuovo? Non c’è acqua calda?|Again? Is there no hot water?
Sami: No, da ieri sera.|No, since last night.
Padrona: Oddio, scusa! Chiamo subito il tecnico.|Oh dear, sorry! I’ll call the engineer right away.
Sami: Grazie. Io sono a casa dopo le cinque.|Thanks. I’m at home after five.
Padrona: Perfetto. Ti faccio sapere, ok?|Perfect. I’ll let you know, OK?
? Qual è il problema?|La caldaia non funziona|La porta è rotta|Manca la luce
? Quando è a casa Sami?|Dopo le cinque|La mattina|Domani
w l’inquilino|the tenant (the landlord: il padrone di casa)
w insomma|not really, so-so
w non va|it doesn’t work (= non funziona)
w di nuovo?|again?
w subito|right away
# affitto|B1|L’affitto è in ritardo|Paying the rent late|Landlord
Padrone: Buonasera. Volevo chiederti dell’affitto.|Good evening. I wanted to ask you about the rent.
Rashid: Sì, lo so, scusi. Lo stipendio arriva venerdì.|Yes, I know, sorry. My pay comes on Friday.
Padrone: Capisco, ma avvisami prima, no?|I understand, but tell me earlier, won’t you?
Rashid: Ha ragione, colpa mia.|You’re right, my fault.
Padrone: Non è la fine del mondo, dai.|It’s not the end of the world.
Rashid: Le faccio il bonifico venerdì sera, va bene?|I’ll send the transfer on Friday evening, is that OK?
Padrone: D’accordo. E mandami la ricevuta.|Agreed. And send me the receipt.
Rashid: Senz’altro. Grazie per la pazienza.|Certainly. Thanks for your patience.
? Quando paga Rashid?|Venerdì sera|Oggi|A fine mese
? Come paga?|Con un bonifico|In contanti|Con un assegno
w volevo chiederti|a polite way to bring up a subject
w avvisami|let me know, warn me
w colpa mia|my fault
w il bonifico|the bank transfer
w d’accordo|agreed, OK
w senz’altro|certainly, definitely
# amici|A1|Ciao, come va?|Bumping into a friend|Friends
Tina: Ehi, Rami! Come va?|Hey, Rami! How’s it going?
Rami: Ciao! Tutto bene, tu?|Hi! All good, you?
Tina: Non c’è male, dai. Dove vai di bello?|Not bad. Where are you off to?
Rami: A casa. Sono stanco morto!|Home. I’m dead tired!
Tina: Ti va un caffè al volo?|Fancy a quick coffee?
Rami: Perché no? Offro io, però!|Why not? It’s on me, though!
Tina: Ma no, dai!|No, come on!
Rami: Insisto!|I insist!
? Dove va Rami?|A casa|Al lavoro|In palestra
? Chi offre il caffè?|Rami|Tina|Il barista
w non c’è male|not bad
w dove vai di bello?|where are you off to? (di bello makes it friendly)
w stanco morto|dead tired
w al volo|quick, on the fly
w offro io|it’s on me
# scarpe|A1|Un paio di scarpe|Buying shoes|Shop
Commesso: Salve, cerca qualcosa?|Hello, are you looking for something?
Dina: Sì, queste in nero ci sono?|Yes, do you have these in black?
Commesso: Che numero porta?|What size do you take?
Dina: Il trentotto.|A thirty-eight.
Commesso: Un attimo che controllo. Eccole!|One second, I’ll check. Here they are!
Dina: Mmm, sono un po’ strette.|Hmm, they’re a bit tight.
Commesso: Vuole provare un numero in più?|Would you like to try a size up?
Dina: Sì, grazie. Ah, queste vanno bene!|Yes, please. Ah, these are fine!
? Di che colore le vuole Dina?|Nere|Rosse|Bianche
? Come sono le prime scarpe?|Un po’ strette|Troppo grandi|Troppo care
w salve|hello (neither formal nor informal)
w che numero porta?|what shoe size are you? (clothes: che taglia?)
w un attimo che controllo|one second while I check
w un numero in più|one size up
w vanno bene|they fit, they’re fine
# reso|B1|Vorrei cambiare questo|Returning something|Shop
Cliente: Salve, vorrei cambiare questa maglia.|Hello, I’d like to exchange this jumper.
Commessa: Certo. C’è qualche difetto?|Of course. Is there something wrong with it?
Cliente: No, è che mi va piccola.|No, it’s just that it’s too small for me.
Commessa: Ha lo scontrino?|Do you have the receipt?
Cliente: Sì, dovrei averlo qui da qualche parte. Eccolo!|Yes, I should have it here somewhere. Here it is!
Commessa: Purtroppo la taglia grande è finita.|Unfortunately we’re out of the large.
Cliente: Ah, peccato. Si può avere il rimborso?|Oh, what a shame. Can I get a refund?
Commessa: No, mi dispiace, solo un buono.|No, I’m sorry, only a voucher.
Cliente: E vabbè, pazienza. Va bene il buono.|Oh well, never mind. The voucher is fine.
? Perché vuole cambiare la maglia?|È piccola|È rotta|È brutta
? Che cosa riceve alla fine?|Un buono|I soldi|Un’altra maglia
w è che…|it’s just that…
w mi va piccola|it’s too small on me
w da qualche parte|somewhere
w è finita|we’ve run out of it
w peccato|what a shame
w pazienza|oh well, never mind (“patience”)
# corsia|A2|Dove trovo il riso?|Asking in the supermarket|Supermarket
Samira: Scusi, dove trovo il riso?|Excuse me, where can I find the rice?
Commesso: Corsia quattro, in basso.|Aisle four, at the bottom.
Samira: Ci sono già stata, ma non lo vedo.|I’ve already been there, but I can’t see it.
Commesso: Strano. Venga, l’accompagno.|Strange. Come with me, I’ll take you.
Samira: Gentilissimo, grazie.|Very kind of you, thanks.
Commesso: Eccolo qua. Questo oggi è in offerta.|Here it is. This one is on offer today.
Samira: Ah, allora ne prendo due!|Oh, then I’ll take two!
Commesso: Fa bene! Le serve altro?|Good idea! Do you need anything else?
Samira: No, sono a posto così, grazie.|No, I’m fine like this, thanks.
? In quale corsia è il riso?|Nella quattro|Nella due|Nella dieci
? Quanti pacchi prende Samira?|Due|Uno|Tre
w venga|come with me (polite)
w gentilissimo|very kind of you (to a woman: gentilissima)
w in offerta|on offer
w ne prendo due|I’ll take two of them
w fa bene|good idea, you’re right to
w sono a posto così|I’m fine, I don’t need anything else
# serra|A1|Primo giorno in serra|First day in the greenhouse|Farm work
Capo: Buongiorno! Sei qui per i pomodori?|Good morning! Are you here for the tomatoes?
Nabil: Sì, è il mio primo giorno.|Yes, it’s my first day.
Capo: Bene. Hai i guanti?|Good. Do you have gloves?
Nabil: Sì, eccoli.|Yes, here they are.
Capo: Allora, comincia da questa fila.|So, start from this row.
Nabil: Ok. Prendo solo quelli rossi?|OK. Do I take only the red ones?
Capo: Esatto. Fai piano, si rompono subito.|Exactly. Be gentle, they break easily.
Nabil: Così va bene?|Is it OK like this?
Capo: Perfetto, bravo!|Perfect, well done!
? Dove comincia Nabil?|Da questa fila|Dal capannone|Dal campo
? Quali pomodori prende?|Quelli rossi|Quelli verdi|Tutti
w eccoli|here they are (li = i guanti)
w allora|so, right
w fai piano|be gentle, go slowly
w così va bene?|is it OK like this?
w bravo|well done (to a woman: brava)
# cassette|A1|Quante cassette?|Counting the crates|Farm work
Capo: Allora, quante cassette hai fatto?|So, how many crates have you done?
Nabil: Dodici, più o meno.|Twelve, more or less.
Capo: Più o meno? Contale bene!|More or less? Count them properly!
Nabil: Un attimo. Sì, sono dodici.|One moment. Yes, there are twelve.
Capo: Ottimo. Mettile sul bancale.|Great. Put them on the pallet.
Nabil: Tutte insieme?|All together?
Capo: No, otto qui e quattro là.|No, eight here and four there.
Nabil: Fatto! E adesso?|Done! And now?
Capo: Adesso pausa, dai!|Now a break, come on!
? Quante cassette ha fatto Nabil?|Dodici|Otto|Quattro
? Dove le mette?|Sul bancale|Sul camion|Per terra
w più o meno|more or less
w contale|count them (le = le cassette)
w mettile|put them
w qui e là|here and there
w e adesso?|and now? what next?
# legare|A2|Legare le piante|Tying up the plants|Farm work
Rosa: Oggi leghiamo le piante. L’hai già fatto?|Today we’re tying up the plants. Have you done it before?
Imran: No, mai. Mi fai vedere?|No, never. Can you show me?
Rosa: Certo. Prendi lo spago e fai un giro così.|Sure. Take the twine and go round once like this.
Imran: Stretto?|Tight?
Rosa: No no, largo! Il fusto deve crescere.|No, no, loose! The stem has to grow.
Imran: Ah, giusto. E questa foglia?|Ah, right. And this leaf?
Rosa: Se è gialla, toglila pure.|If it’s yellow, go ahead and take it off.
Imran: Ho capito. Dai, provo io.|Got it. Right, let me try.
Rosa: Vedi? Mica difficile!|See? Not hard at all!
? Come deve essere lo spago?|Largo|Stretto|Corto
? Quali foglie si tolgono?|Quelle gialle|Quelle grandi|Tutte
w mi fai vedere?|can you show me?
w fai un giro|go round once
w giusto|right, of course
w toglila pure|go ahead and take it off
w provo io|let me try
w mica difficile|not hard at all
# femminelle|A2|Che cosa sono le femminelle?|Removing side shoots|Farm work
Capo: Stamattina togliamo le femminelle.|This morning we’re removing the side shoots.
Imran: Scusi, le cosa?|Sorry, the what?
Capo: Le femminelle! Guarda, i rametti qui in mezzo.|The side shoots! Look, the little branches here in the middle.
Imran: Ah, ecco! E perché si tolgono?|Ah, I see! And why do you take them off?
Capo: Perché rubano forza alla pianta.|Because they steal strength from the plant.
Imran: Uso le forbici?|Do I use the shears?
Capo: Macché! Con le dita, così: tac!|No way! With your fingers, like this: snap!
Imran: Facile! E la cima la lascio?|Easy! And do I leave the top?
Capo: Quella sì, mi raccomando!|Yes, leave that one, please!
? Che cosa sono le femminelle?|Rametti in mezzo alla pianta|Foglie gialle|Pomodori piccoli
? Come si tolgono?|Con le dita|Con le forbici|Con il coltello
w le cosa?|the what? A quick way to ask about one word
w in mezzo|in the middle
w macché|no way!
w tac|snap! (the sound)
w mi raccomando|please be careful, don’t forget
# caldo|A2|Fa troppo caldo|Too hot in the greenhouse|Farm work
Yara: Mamma mia, che caldo qui dentro!|My goodness, it’s hot in here!
Joseph: Eh sì. Tutto bene? Sei bianca.|Yeah. Are you OK? You look pale.
Yara: Insomma, mi gira la testa.|Not really, I feel dizzy.
Joseph: Fermati subito! Vieni all’ombra.|Stop right now! Come into the shade.
Yara: Ma devo finire la fila.|But I have to finish the row.
Joseph: Lascia stare la fila! Bevi un po’ d’acqua.|Forget the row! Drink some water.
Yara: Grazie. Lo dici tu al capo?|Thanks. Will you tell the boss?
Joseph: Certo, ci penso io. Tu riposati.|Sure, I’ll take care of it. You rest.
? Che problema ha Yara?|Le gira la testa|Si è tagliata|Ha fame
? Dove va?|All’ombra|A casa|In ospedale
w mamma mia|my goodness!
w qui dentro|in here
w sei bianca|you look pale (to a man: sei bianco)
w lascia stare|forget it, leave it
w ci penso io|I’ll take care of it
# campagna|A2|Cerco lavoro in campagna|Asking for farm work|Farm work
Tariq: Buongiorno, cercate gente per i pomodori?|Good morning, are you looking for people for the tomatoes?
Signora: Sì, ci serve qualcuno. Ha esperienza?|Yes, we need someone. Do you have experience?
Tariq: Non molta, però imparo in fretta.|Not much, but I learn quickly.
Signora: Va bene. Si comincia presto, eh: alle sei.|All right. We start early, mind you: at six.
Tariq: Nessun problema. E il contratto?|No problem. And the contract?
Signora: Stagionale, tutto in regola.|Seasonal, all legal.
Tariq: Perfetto. Quant’è la paga?|Perfect. How much is the pay?
Signora: Ne parliamo in ufficio. Venga, si accomodi.|Let’s talk about it in the office. Come in, have a seat.
? A che ora si comincia?|Alle sei|Alle otto|Alle dieci
? Che contratto è?|Stagionale|Fisso|A ore
w cercate gente?|are you looking for people?
w ci serve|we need
w in fretta|quickly
w in regola|legal, with proper papers
w ne parliamo|we’ll talk about it
w si accomodi|come in, have a seat (polite)
# trattamento|B1|Non entrare in serra!|The greenhouse was sprayed|Farm work
Capo: Fermo! Dove stai andando?|Stop! Where are you going?
Nabil: In serra, a finire la fila di ieri.|To the greenhouse, to finish yesterday’s row.
Capo: Non si può, hanno appena trattato.|You can’t, they’ve just sprayed.
Nabil: Ah, non lo sapevo. Quando si può entrare?|Oh, I didn’t know. When can we go in?
Capo: C’è scritto sul cartello: dopodomani.|It’s written on the sign: the day after tomorrow.
Nabil: Meno male che me l’ha detto!|Good thing you told me!
Capo: Guarda sempre il cartello, non si scherza.|Always look at the sign, it’s no joke.
Nabil: Ha ragione. Intanto cosa faccio?|You’re right. What do I do in the meantime?
Capo: Vai nel capannone, c’è da lavare le cassette.|Go to the shed, there are crates to wash.
? Perché Nabil non può entrare?|Hanno appena trattato|È troppo tardi|Fa troppo caldo
? Che cosa fa intanto?|Lava le cassette|Va a casa|Raccoglie i pomodori
w non si può|you can’t, it’s not allowed
w appena|just, a moment ago
w c’è scritto|it’s written, it says
w non si scherza|it’s no joke, it’s serious
w intanto|in the meantime
w c’è da lavare|there is washing to do
# bustapaga|B1|La busta paga|Something is missing from my pay|Farm work
Tariq: Scusi, avrei una domanda sulla busta paga.|Excuse me, I have a question about my payslip.
Ufficio: Dimmi, cosa non ti torna?|Tell me, what doesn’t add up?
Tariq: Qui ci sono quindici giornate, ma ne ho fatte venti.|There are fifteen days here, but I worked twenty.
Ufficio: Sei sicuro? Aspetta che controllo.|Are you sure? Hang on while I check.
Tariq: Sì, le ho segnate tutte sul telefono.|Yes, I noted them all on my phone.
Ufficio: Hai ragione, mancano cinque giorni. Colpa nostra.|You’re right, five days are missing. Our fault.
Tariq: E quando me li pagate?|And when will you pay me for them?
Ufficio: Con la prossima busta. Va bene?|With the next payslip. Is that OK?
Tariq: D’accordo, però me lo può scrivere, per favore?|Agreed, but can you put it in writing for me, please?
? Quante giornate ha fatto Tariq?|Venti|Quindici|Cinque
? Che cosa chiede alla fine?|Di scriverlo|Un aumento|Un giorno libero
w avrei una domanda|a polite way to start: “I would have a question”
w non ti torna?|doesn’t it add up for you?
w ne ho fatte venti|I did twenty of them
w le ho segnate|I noted them down
w colpa nostra|our fault
w me lo può scrivere?|can you put it in writing for me?`;

  /* level | question | English | natural answer | English | wrong | wrong | why */
  const QA = `
A1|Come va?|How’s it going?|Tutto bene, tu?|All good, you?|A piedi, grazie.|Alle otto.|Natives answer short and ask back: tu? or e tu?
A1|Quant’è?|How much is it?|Due euro.|Two euros.|Sono due.|È lontano.|Quant’è? is short for quanto è?, asked when you pay.
A1|Che ore sono?|What time is it?|Quasi le tre.|Almost three.|Tre ore fa.|Sono tre euro.|Quasi = almost. Natives rarely give the exact minute.
A1|Posso?|May I?|Prego, entra pure!|Please, come in!|Sì, sono io.|Di niente.|Posso? alone asks to come in, to sit or to take something.
A1|Sei pronto?|Are you ready?|Un attimo, arrivo!|One second, I’m coming!|Pronto, chi parla?|Sì, è di legno.|Un attimo = one moment. Arrivo! = coming!
A1|Hai fame?|Are you hungry?|Da morire!|I’m starving!|Ho vent’anni.|Sì, ho freddo.|Da morire = “to die for”: a lot, extremely.
A1|Dove vai?|Where are you going?|A fare la spesa.|To do the shopping.|Con il treno delle otto.|Da due anni.|Natives skip “vado” because the question already has it.
A1|Vuoi un caffè?|Do you want a coffee?|Volentieri, grazie!|Gladly, thanks!|Sì, sono un caffè.|È in cucina.|Volentieri = with pleasure. Warmer than sì.
A2|Ti va di uscire?|Do you feel like going out?|Magari un’altra volta, dai.|Maybe another time.|Vado in uscita.|Sì, è uscito.|Here magari = maybe. It is a kind way to say no.
A2|Tutto a posto?|Everything OK?|Sì, tranquillo!|Yes, don’t worry!|È al suo posto.|Il posto è libero.|Tutto a posto? asks how you are, not about a place.
A2|È libero questo posto?|Is this seat free?|Sì, sì, prego.|Yes, yes, please.|No, sono libero stasera.|Sì, è in libertà.|If it is taken: No, è occupato, mi dispiace.
A2|Quanto ci metti ad arrivare?|How long will you take to get here?|Una mezz’oretta.|Half an hour or so.|Ci metto lo zucchero.|Mezzo chilo.|-etta makes it vague and friendly: mezz’oretta = about half an hour.
A2|Come mai sei in ritardo?|How come you’re late?|Eh, ho perso il treno.|Well, I missed the train.|Mai, grazie.|Sono in orario perfetto.|Come mai? = how come? It is softer than perché?
A2|Ci sei stasera?|Will you be there tonight?|Sì, ci sono!|Yes, I’ll be there!|C’è la luna.|Sono stasera.|Esserci = to be there. Ci sei? Ci sono!
A2|Hai da accendere?|Do you have a light?|No, mi dispiace, non fumo.|No, sorry, I don’t smoke.|Sì, accendo la TV.|Ho da fare.|Hai da…? = do you have something to…?
A2|Ce l’hai la macchina?|Do you have a car?|Sì, ce l’ho.|Yes, I do.|Sì, la sono.|Ce la faccio.|Spoken Italian says the thing twice: ce l’hai… la macchina.
B1|Che ne dici?|What do you say?|Per me va bene.|Fine by me.|Dico la verità sempre.|Ne ho due.|Che ne dici? asks for your opinion on a plan.
B1|Ti dispiace se apro la finestra?|Do you mind if I open the window?|No, fai pure.|No, go ahead.|Sì, mi piace la finestra.|No, è chiusa a chiave da me.|No = I don’t mind. Fai pure = go ahead.
B1|Com’è finita poi?|How did it end up?|Niente, abbiamo fatto pace.|Well, we made up.|È finito il pane.|Finisce per o.|Niente is a filler here, not “nothing”.
B1|Ma scherzi?|Are you kidding?|No no, dico sul serio!|No, I’m serious!|Sì, è uno scherzo di carnevale da comprare.|Rido sempre.|Dire sul serio = to be serious.
B1|Ti è piaciuto il film?|Did you like the film?|Insomma, niente di che.|Meh, nothing special.|Sì, gli piaccio.|Il film piace a loro due.|Insomma = so-so. Niente di che = nothing special.
B1|Ci pensi tu?|Will you take care of it?|Sì, lascia fare a me.|Yes, leave it to me.|Sì, ti penso spesso.|No, non penso a te.|Ci pensi tu? is about a job to do, not about thinking.
B2|Che fine hai fatto?|Where have you been hiding?|Scusa, sono stato incasinato.|Sorry, I’ve had a crazy time.|La fine è alle nove.|Ho finito il libro.|Incasinato = in a mess, very busy (informal).
B2|Te la senti?|Do you feel up to it?|Sì, dai, ci provo.|Yes, all right, I’ll try.|Sì, la sento bene.|Mi sento freddo.|Sentirsela = to feel up to something.
B2|Quanto ci avete messo?|How long did it take you?|Un’eternità, c’era una coda!|Forever, there was such a queue!|Ci abbiamo messo il sale.|Tre chili circa.|Metterci = to take time. Una coda! with this tone = a huge queue.
B2|Ce l’hai con me?|Are you angry with me?|Ma no, figurati!|No, of course not!|Sì, ce l’ho nella borsa.|Vengo con te.|Avercela con = to be angry with someone.
B2|Che c’entra?|What’s that got to do with it?|C’entra eccome!|It has everything to do with it!|È in centro.|Entra pure.|C’entrare = to be relevant. Eccome! = and how!
C1|Non ti sembra di esagerare?|Don’t you think you’re overdoing it?|Forse mi sono fatto prendere la mano.|Maybe I got carried away.|Sì, sembro mio padre.|Esagerare è un verbo in -are.|Farsi prendere la mano = to get carried away.
C1|E adesso come la mettiamo?|So what do we do now?|Troviamo una via di mezzo.|Let’s find a middle ground.|La mettiamo sul tavolo.|La metto domani.|Come la mettiamo? asks how to solve a problem.
C1|Ti ha dato buca?|Did he stand you up?|Eh sì, per l’ennesima volta.|Yeah, for the umpteenth time.|No, la strada è nuova.|Sì, mi ha dato la mano.|Dare buca = not to turn up to a meeting.`;

  /* word | meaning | example | English */
  const WORDS = [
    ['Reactions', 'One word is a full answer.', `
Boh!|no idea|Dov’è Marco? Boh!|Where’s Marco? No idea!
Mah…|hmm, I’m not sure|Mah, non mi convince.|Hmm, I’m not convinced.
Beh…|well…|Beh, dipende.|Well, it depends.
Dai!|come on!|Dai, andiamo!|Come on, let’s go!
Ma dai!|no way! really?|Ma dai, non ci credo!|No way, I don’t believe it!
Magari!|I wish! I’d love to!|Vieni al mare? Magari!|Coming to the seaside? I wish!
Macché!|not at all!|Stanco? Macché!|Tired? Not at all!
Figurati!|no problem, don’t mention it|Grazie! Figurati!|Thanks! No problem!
Meno male!|thank goodness!|Meno male che sei qui!|Thank goodness you’re here!
Mannaggia!|damn! (mild)|Mannaggia, ho perso il treno!|Damn, I missed the train!
Caspita!|wow!|Caspita, che bella casa!|Wow, what a beautiful house!
Oddio!|oh my God!|Oddio, che paura!|Oh my God, how scary!
Accidenti!|blimey!|Accidenti, com’è tardi!|Blimey, it’s so late!
Che palle!|what a pain! (a bit rude, only with friends)|Che palle, piove ancora!|What a pain, it’s still raining!
Uffa!|ugh! (bored or annoyed)|Uffa, che noia!|Ugh, how boring!`],
    ['Helping words', 'They give you time to think and hold the sentence together.', `
allora|so, right, then|Allora, cosa facciamo?|So, what do we do?
cioè|I mean, that is|Arrivo dopo, cioè alle nove.|I’ll come later, I mean at nine.
quindi|so, therefore|Piove, quindi resto a casa.|It’s raining, so I’m staying at home.
insomma|in short; so-so|Come stai? Insomma.|How are you? So-so.
comunque|anyway|Comunque, ci sentiamo domani.|Anyway, let’s talk tomorrow.
tipo|like, kind of|Ci vediamo tipo alle otto.|See you at like eight.
praticamente|basically|Praticamente ho finito.|I’ve basically finished.
diciamo|let’s say|È, diciamo, un po’ caro.|It’s, let’s say, a bit expensive.
ecco|here it is; exactly; well|Ecco, adesso ho capito!|There, now I’ve got it!
guarda|look|Guarda, non lo so.|Look, I don’t know.
senti|listen|Senti, hai un minuto?|Listen, do you have a minute?
anzi|or rather, on the contrary|Non disturbi, anzi!|You’re not bothering me, quite the opposite!
tanto|anyway, it makes no difference|Vai piano, tanto è presto.|Take it slow, it’s early anyway.
pure|go ahead; also|Siediti pure.|Go ahead, sit down.
mica|not at all|Non è mica difficile!|It’s not difficult at all!
proprio|really, exactly|È proprio buono!|It’s really good!`],
    ['Short forms', 'What the book writes, and what people really say.', `
po’|= poco|Aspetta un po’.|Wait a bit.
’sto, ’sta|= questo, questa (informal)|Che buona ’sta pizza!|This pizza is so good!
com’è, dov’è, cos’è|= come è, dove è, cosa è|Cos’è questo?|What’s this?
c’è, c’era|= ci è, ci era|C’è posto?|Is there room?
ce l’ho|I have it|Il biglietto? Ce l’ho.|The ticket? I’ve got it.
mezz’ora|= mezza ora|Torno tra mezz’ora.|I’ll be back in half an hour.
va’, fa’, di’|= go!, do!, say! (tu)|Va’ piano!|Go slowly!
che fai?|= che cosa fai?|Che fai domani?|What are you doing tomorrow?
bici, moto, auto, foto|= bicicletta, motocicletta, automobile, fotografia|Mi fai una foto?|Will you take a photo of me?
prof|= professore, professoressa|Il prof è malato.|The teacher is ill.
raga|= ragazzi: guys (young people)|Raga, andiamo?|Guys, shall we go?
buondì|= buongiorno (friendly)|Buondì a tutti!|Morning, everyone!`],
    ['Everyday chunks', 'Learn them whole, like one word.', `
mi sa che|I think that|Mi sa che piove.|I think it’s raining.
non vedo l’ora|I can’t wait|Non vedo l’ora di partire!|I can’t wait to leave!
non ce la faccio|I can’t manage|Non ce la faccio più.|I can’t take it any more.
ci penso io|I’ll take care of it|Tranquillo, ci penso io.|Don’t worry, I’ll take care of it.
ti va?|do you fancy it?|Ti va un gelato?|Do you fancy an ice cream?
ci sta|fair enough, that works|Otto euro? Ci sta.|Eight euros? Fair enough.
ho da fare|I’m busy|Oggi ho da fare.|I’m busy today.
fammi sapere|let me know|Poi fammi sapere.|Let me know then.
lascia stare|forget it, leave it|Lascia stare, faccio io.|Leave it, I’ll do it.
non importa|it doesn’t matter|Non importa, grazie lo stesso.|It doesn’t matter, thanks anyway.
in che senso?|what do you mean?|In che senso? Spiegami.|What do you mean? Explain.
per carità|goodness no; please|Per carità, non dirlo!|For goodness’ sake, don’t say it!
di sicuro|for sure|Domani vengo di sicuro.|I’ll come tomorrow for sure.
un sacco di|loads of|Ho un sacco di lavoro.|I have loads of work.`],
    ['In messages', 'What Italians write on WhatsApp. Read them, but don’t use them in a work email.', `
cmq|= comunque|Comunque arrivo dopo.|Anyway, I’ll arrive later.
nn|= non|Non posso stasera.|I can’t tonight.
xké, xché|= perché|Perché non vieni?|Why aren’t you coming?
x|= per|È per te.|It’s for you.
tvb|= ti voglio bene|Ti voglio bene!|I love you! (friends and family)
grz|= grazie|Grazie mille!|Thanks a lot!
msg|= messaggio|Ti mando un messaggio.|I’ll send you a message.
risp|= rispondi|Rispondi appena puoi.|Answer as soon as you can.`]
  ];

  const NT_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const lines = text => text.trim().split('\n').map(line => line.trim()).filter(Boolean);
  const scenes = [];
  lines(SCENES).forEach(line => {
    const scene = scenes[scenes.length - 1];
    if (line.startsWith('# ')) { const [id, level, it, en, topic] = line.slice(2).split('|'); scenes.push({id, level, it, en, topic, lines: [], questions: [], words: []}); }
    else if (line.startsWith('? ')) { const [q, ...options] = line.slice(2).split('|'); scene.questions.push({q, options}); }
    else if (line.startsWith('w ')) scene.words.push(line.slice(2).split('|'));
    else { const at = line.indexOf(': '), [it, en] = line.slice(at + 2).split('|'); scene.lines.push({who: line.slice(0, at), it, en}); }
  });
  const pairs = lines(QA).map(line => { const [level, q, qen, a, aen, w1, w2, why] = line.split('|'); return {level, q, qen, a, aen, options: [a, w1, w2], why}; });
  const words = WORDS.map(([title, note, text]) => ({title, note, rows: lines(text).map(line => line.split('|'))}));
  if (window.urNative) urNative(scenes, pairs, words);

  const PLACES = ['Home', 'Gym', 'Bus', 'Train', 'Doctor', 'Manager', 'Employer', 'Warehouse', 'Farm work', 'Landlord', 'Friends', 'Shop', 'Supermarket', 'Bar and restaurant', 'Colleagues', 'Street', 'Offices'];
  const WORD_PAGES = {Gym: ['gymwords', 'Gym words: body, exercises, machines, equipment'], 'Farm work': ['farmwords', 'Farm words: tomatoes, tools, safety, pay'], Warehouse: ['toolwords', 'Tools: names and pictures'], Home: ['homewords', 'Home words with pictures'], Supermarket: ['marketwords', 'Food and shop words with pictures'], Doctor: ['doctorwords', 'Doctor words with pictures']};
  const S = {place: '', level: 'Mix', id: '', tab: 'listen', english: true, slow: false, playing: -1, token: 0, order: [], role: '', turn: 0, hint: false, said: 0, picks: [], opts: []};
  const Q = {on: false, level: 'Mix', list: [], i: 0, score: 0, picked: null, spoken: '', wrong: []};
  const shuffle = list => { const out = list.slice(); for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; } return out; };
  const scene = () => scenes.find(item => item.id === S.id) || scenes[0];
  const cast = item => [...new Set(item.lines.map(line => line.who))];
  const done = () => { if (!state.nativeTalk || typeof state.nativeTalk !== 'object') state.nativeTalk = {}; return state.nativeTalk; };
  const chips = (now, call) => `<div class="nt-levels" role="group" aria-label="Level">${['Mix', ...NT_LEVELS].map(level => `<button ${level === now ? 'aria-pressed="true" class="active"' : 'aria-pressed="false"'} onclick="${call}('${level}')">${level}</button>`).join('')}</div>`;

  /* ---------- Voices: two different ones when the phone has them, otherwise a lower tone for the second speaker ---------- */
  function sayLine(text, second, next) {
    const engine = window.speechSynthesis;
    if (!engine || !window.SpeechSynthesisUtterance) { toast('Your browser has no Italian voice.'); return; }
    if (engine.speaking || engine.pending) stopSpeak();
    const u = new SpeechSynthesisUtterance(text.replace(/^’st/i, 'st')), all = italianVoices5(), first = all.find(voice => voice.voiceURI === state.voice5) || all.find(voice => voice.localService) || all[0];
    const other = all.find(voice => voice !== first && voice.name !== first?.name);
    voiceHold = u;
    u.lang = 'it-IT'; u.rate = S.slow ? .65 : Math.min(1.05, (Number(state.speed) || .9) + .1);
    const voice = second ? other || first : first;
    if (voice) u.voice = voice;
    if (second && !other) u.pitch = .7;
    let over = false;
    const end = () => { if (over) return; over = true; next && next(); };
    u.onend = end; u.onerror = event => { if (event.error !== 'canceled' && event.error !== 'interrupted') end(); };
    if (engine.paused) engine.resume();
    engine.speak(u);
  }
  const quiet = () => { S.token++; S.playing = -1; stopSpeak(); };
  const second = (item, who) => cast(item).indexOf(who) === 1;
  function mark() { document.querySelectorAll('.nt-line').forEach((row, k) => row.classList.toggle('is-on', k === S.playing)); const button = $('ntPlay'); if (button) button.textContent = S.playing < 0 ? '▶ Play the conversation' : '■ Stop'; }
  window.ntPlay = () => {
    if (S.playing >= 0) { quiet(); mark(); return; }
    quiet();
    const token = S.token, item = scene();
    const step = k => {
      if (token !== S.token) return;
      if (current !== 'nativescene' || S.tab !== 'listen' || k >= item.lines.length) { S.playing = -1; mark(); return; }
      S.playing = k; mark();
      document.querySelectorAll('.nt-line')[k]?.scrollIntoView({block: 'nearest', behavior: 'smooth'});
      sayLine(item.lines[k].it, second(item, item.lines[k].who), () => setTimeout(() => step(k + 1), 350));
    };
    step(0);
  };
  window.ntSay = k => { quiet(); mark(); const item = scene(); sayLine(item.lines[k].it, second(item, item.lines[k].who)); };
  window.ntToggle = key => { quiet(); S[key] = !S[key]; render(); };

  /* ---------- List ---------- */
  window.ntLevel = level => { S.level = level; render(); };
  window.ntPlace = place => { S.place = S.place === place ? '' : place; render(); };
  const shown = () => scenes.filter(item => (S.level === 'Mix' || item.level === S.level) && (!S.place || item.topic === S.place));
  window.ntOpen = id => { quiet(); S.id = id; S.tab = 'listen'; S.role = ''; S.picks = []; S.opts = scene().questions.map(q => shuffle(q.options)); if (current === 'nativescene') render(); else go('nativescene'); window.scrollTo(0, 0); };
  window.ntSurprise = () => { const match = shown(), pool = match.length > 1 || match[0]?.id !== S.id && match.length ? match : scenes, fresh = pool.filter(item => !done()[item.id] && item.id !== S.id); ntOpen(shuffle(fresh.length ? fresh : pool)[0].id); };
  const list = () => {
    const show = shown(), finished = scenes.filter(item => done()[item.id]).length;
    const rows = S.level === 'Mix' ? NT_LEVELS.map(level => [level, show.filter(item => item.level === level)]).filter(row => row[1].length) : [[S.level, show]];
    return `<section class="hero4"><h1>Native Italian</h1><p>Hear how Italians really talk, then take one of the parts yourself.</p><small>${finished} of ${scenes.length} conversations finished</small></section>
    ${chips(S.level, 'ntLevel')}
    <div class="j-tiles nt-top"><button class="j-tile j-red" onclick="ntSurprise()"><b>Surprise me</b><span>A random conversation</span></button><button class="j-tile j-navy" onclick="nqStart('${S.level}')"><b>Quick answers</b><span>They ask, you answer</span></button><button class="j-tile j-yellow" onclick="go('nativewords')"><b>Short words</b><span>boh, dai, magari, cioè</span></button><button class="j-tile j-green" onclick="go('native')"><b>Phrase list</b><span>By situation</span></button></div>
    <h2 class="j-h">Choose a place</h2><div class="nt-places" role="group" aria-label="Place">${PLACES.map(place => `<button aria-pressed="${place === S.place}" class="${place === S.place ? 'active' : ''}" onclick="ntPlace('${place}')">${pic('place/' + place)} ${place}</button>`).join('')}</div>
    ${WORD_PAGES[S.place] ? `<div class="nt-gym"><button class="primary" onclick="go('${WORD_PAGES[S.place][0]}')">${WORD_PAGES[S.place][1]}</button></div>` : ''}
    ${!show.length ? `<p>No ${S.level} conversation for ${esc(S.place.toLowerCase())} yet. Tap Mix to see the other levels.</p>` : rows.map(([level, items]) => `<h2 class="j-h">${level}</h2><div class="nt-list">${items.map(item => `<button onclick="ntOpen('${item.id}')"><em class="pic-tile">${pic('place/' + item.topic)}</em><span><b lang="it">${esc(item.it)}</b><small>${esc(item.en)}</small></span><i>${done()[item.id] ? '✓ Done' : esc(item.topic)}</i></button>`).join('')}</div>`).join('')}`;
  };

  /* ---------- One conversation ---------- */
  window.ntTab = tab => { quiet(); S.tab = tab; if (tab === 'speak' && !S.role) ntRole(cast(scene())[0]); else { render(); window.scrollTo(0, 0); } };
  const bubble = (item, line, k, you) => `<div class="nt-line ${second(item, line.who) ? 'nt-b' : 'nt-a'}"><small>${esc(line.who)}${you ? ' (you)' : ''}</small><p lang="it">${bold(item, line.it)}</p>${S.english || S.tab === 'speak' ? `<p class="nt-en">${esc(line.en)}</p>` : ''}<button class="audio" onclick="ntSay(${k})" aria-label="Listen">${studioIcon('sound')}</button></div>`;
  /* Native words of this conversation stand out in the text. */
  function bold(item, text) {
    let html = esc(text);
    item.words.map(row => row[0].replace(/[?!…]|\s\+.*/g, '').trim()).filter(Boolean).sort((a, b) => b.length - a.length).forEach(word => {
      const safe = esc(word).replace(/[.*+?^$()[\]{}|\\]/g, '\\$&');
      html = html.replace(new RegExp(`(^|[^a-zàèéìòù>])(${safe})(?![a-zàèéìòù])(?![^<]*</b>)`, 'i'), '$1<b>$2</b>');
    });
    return html;
  }
  const listenTab = item => `<div class="nt-bar"><button id="ntPlay" class="primary" onclick="ntPlay()">▶ Play the conversation</button><button aria-pressed="${S.slow}" onclick="ntToggle('slow')">${S.slow ? 'Slow: on' : 'Slow: off'}</button><button aria-pressed="${S.english}" onclick="ntToggle('english')">${S.english ? 'Hide English' : 'Show English'}</button></div>
    <div class="nt-talk">${item.lines.map((line, k) => bubble(item, line, k)).join('')}</div>
    <h2 class="j-h">Native words in this conversation</h2><dl class="nt-words">${item.words.map(([word, en]) => `<div><dt lang="it">${esc(word)}</dt><dd>${esc(en)}</dd></div>`).join('')}</dl>
    <button class="primary" onclick="ntTab('speak')">Now you speak</button>`;

  /* ---------- Speaking a part ---------- */
  const FILLERS = new Set('boh mah beh be bè eh ah oh ehi mmm dai allora ecco vabbè vabbe guarda guardi senti va\' beh'.split(' '));
  const DIGITS = {'30': 'trenta', '38': 'trentotto', '40': 'quaranta', '100': 'cento', '280': 'duecentottanta', '300': 'trecento'};
  const plain = text => lpTokens(String(text).replace(/(\d+)[:.]00/g, '$1').replace(/\b(30|38|40|100|280|300)\b/g, number => DIGITS[number]).replace(/€/g, ' euro').replace(/\bva (bè|beh|be['’])(?=\W|$)/gi, 'vabbè').replace(/\bok(ay|ei)\b/gi, 'ok').replace(/\bpò(?=\W|$)/gi, 'po’').replace(/week[\s-]end/gi, 'weekend'));
  const trim = list => { const out = list.filter(word => !FILLERS.has(word)); return out.length ? out : list; };
  /* Right when every word is there in order. The small native fillers may be left out or added. */
  const matches = (target, heard) => sameSentence(plain(target).join(' '), plain(heard).join(' ')) || sameSentence(trim(plain(target)).join(' '), trim(plain(heard)).join(' '));
  window.ntRole = who => { quiet(); S.role = who; S.turn = 0; S.said = 0; S.hint = false; S.tab = 'speak'; ntAdvance(); };
  /* The other person's lines are spoken by the app until it is your turn. */
  function ntAdvance() {
    const item = scene(); let k = S.turn;
    while (k < item.lines.length && item.lines[k].who !== S.role) k++;
    const theirs = item.lines.slice(S.turn, k), token = ++S.token;
    S.turn = k; S.hint = false;
    if (k >= item.lines.length) { done()[item.id] = 1; save(); }
    render();
    document.querySelector('.nt-turn')?.scrollIntoView({block: 'nearest'});
    const next = n => { if (token === S.token && current === 'nativescene' && theirs[n]) sayLine(theirs[n].it, second(item, theirs[n].who), () => next(n + 1)); };
    next(0);
  }
  window.ntHint = () => { S.hint = true; render(); };
  window.ntSkip = () => { S.turn++; ntAdvance(); };
  window.ntSpoken = (heard, alternatives = [heard]) => {
    const line = scene().lines[S.turn], status = $('ntMic'), field = $('ntSayBox');
    if (!line || S.tab !== 'speak' || !heard.trim()) return;
    if (alternatives.some(item => matches(line.it, item))) { S.said++; S.turn++; addXP(2); ntAdvance(); return; }
    const {missed, extra} = sentenceGap(trim(plain(line.it)).join(' '), trim(plain(heard)).join(' '));
    if (status) status.textContent = `Not accepted yet. You said “${heard}”.${missed.length ? ` Missing: ${missed.join(', ')}.` : ''}${extra.length ? ` Not in the sentence: ${extra.join(', ')}.` : ''}${!missed.length && !extra.length ? ' The words are right, but the order is different.' : ''} Say it again.`;
    if (field) field.value = '';
  };
  window.ntListen = () => { quiet(); lpListen('it-IT', 'ntMic', (heard, alternatives) => ntSpoken(heard, alternatives), 'ntSayBox'); };
  const speakTab = item => {
    const people = cast(item), mine = item.lines.filter(line => line.who === S.role).length, over = S.turn >= item.lines.length, line = item.lines[S.turn];
    return `<div class="nt-bar"><span>You are</span>${people.map(who => `<button aria-pressed="${who === S.role}" class="${who === S.role ? 'active' : ''}" onclick="ntRole('${who}')">${esc(who)}</button>`).join('')}</div>
    <div class="nt-talk">${item.lines.slice(0, S.turn).map((row, k) => bubble(item, row, k, row.who === S.role)).join('')}</div>
    ${over ? `<div class="card nt-turn"><h2>Bravo!</h2><p>You said ${S.said} of ${mine} lines correctly.</p><button class="primary" onclick="ntTab('questions')">Answer the questions</button> <button onclick="ntRole('${people.find(who => who !== S.role)}')">Change part</button></div>`
      : `<div class="card nt-turn"><small>Your turn. Say this in Italian:</small><p class="nt-say">${esc(line.en)}</p>${S.hint ? `<p class="nt-it" lang="it">${esc(line.it)} ${audioBtn(line.it)}</p>` : '<button onclick="ntHint()">Show the Italian</button> '}<button class="lp-mic" onclick="ntListen()">🎤 Speak</button><p id="ntMic" class="lp-hint" role="status"></p>
        <div class="lp-dictate"><input id="ntSayBox" lang="it" aria-label="Your line in Italian" placeholder="Speak or type in Italian" autocomplete="off" onkeydown="if(event.key==='Enter')ntSpoken(this.value)"><button onclick="ntSpoken($('ntSayBox').value)">Check</button></div><button onclick="ntSkip()">Skip this line</button></div>`}`;
  };

  /* ---------- Questions about the conversation ---------- */
  window.ntPick = (index, option) => {
    const item = scene(), q = item.questions[index];
    if (S.picks[index] !== undefined) return;
    const pick = S.opts[index][option]; S.picks[index] = pick;
    if (pick === q.options[0]) addXP(1);
    else window.recordMistake?.({q: `${item.it}: ${q.q}`, a: q.options[0], opts: S.opts[index], why: item.lines.map(line => line.it).join(' '), src: 'Native Italian'});
    if (item.questions.every((_, k) => S.picks[k] !== undefined)) { done()[item.id] = 1; save(); }
    render();
  };
  const questionTab = item => `${item.questions.map((q, index) => { const pick = S.picks[index]; return `<div class="card"><h2 lang="it">${esc(q.q)} ${audioBtn(q.q)}</h2><div class="eq-choices">${S.opts[index].map((option, k) => `<button class="eq-choice${pick !== undefined ? option === q.options[0] ? ' eq-right' : option === pick ? ' eq-wrong' : '' : ''}" lang="it" ${pick !== undefined ? 'disabled' : ''} onclick="ntPick(${index},${k})">${esc(option)}</button>`).join('')}</div>${pick === undefined ? '' : pick === q.options[0] ? '<b class="wo-ok">✓ Correct!</b>' : '<b class="wo-bad">✗ Not quite.</b> Listen to the conversation again.'}</div>`; }).join('')}
    ${item.questions.every((_, k) => S.picks[k] !== undefined) ? '<button class="primary" onclick="ntSurprise()">Next conversation</button> ' : ''}<button onclick="go('daily4')">All conversations</button>`;
  const sceneView = () => {
    const item = scene();
    if (S.opts.length !== item.questions.length) S.opts = item.questions.map(q => shuffle(q.options));
    return `<section class="hero4"><small>${item.level} · ${esc(item.topic)}</small><h1 lang="it">${esc(item.it)}</h1><p>${esc(item.en)}</p></section>
    <div class="nt-tabs" role="group" aria-label="Steps">${[['listen', '1. Listen'], ['speak', '2. Speak'], ['questions', '3. Questions']].map(([tab, name]) => `<button aria-pressed="${tab === S.tab}" class="${tab === S.tab ? 'active' : ''}" onclick="ntTab('${tab}')">${name}</button>`).join('')}</div>
    ${S.tab === 'speak' ? speakTab(item) : S.tab === 'questions' ? questionTab(item) : listenTab(item)}`;
  };

  /* ---------- Quick answers ---------- */
  window.nqStart = level => {
    quiet(); Q.level = level; Q.list = shuffle(pairs.filter(pair => level === 'Mix' || pair.level === level)).slice(0, 8).map(pair => ({...pair, options: shuffle(pair.options)}));
    Q.i = Q.score = 0; Q.picked = null; Q.spoken = ''; Q.wrong = []; Q.on = true;
    if (current === 'nativeqa') render(); else go('nativeqa');
    window.scrollTo(0, 0); nqAsk();
  };
  window.nqOpen = pair => { nqStart('Mix'); Q.list = [{...pair, options: shuffle(pair.options)}]; render(); };
  window.nqAsk = () => { const q = Q.list[Q.i]; if (q && current === 'nativeqa') sayLine(q.q, true); };
  window.nqPick = (option, spoken = '') => {
    const q = Q.list[Q.i];
    if (!q || Q.picked !== null) return;
    Q.picked = option; Q.spoken = spoken;
    if (option === q.a) { Q.score++; addXP(spoken ? 2 : 1); } else { Q.wrong.push(q); window.recordMistake?.({q: `“${q.q}” What do you answer?`, a: q.a, opts: q.options, why: q.why, src: 'Quick answers'}); }
    render(); quiet(); sayLine(q.a, false);
  };
  window.nqSpoken = (heard, alternatives = [heard]) => {
    const q = Q.list[Q.i], status = $('nqMic'), field = $('nqSay');
    if (!q || Q.picked !== null || !heard.trim()) return;
    const hit = q.options.find(option => alternatives.some(item => matches(option, item)));
    if (hit) return nqPick(hit, heard);
    if (status) status.textContent = `Not accepted yet. You said “${heard}”. Say one of the three answers, every word.`;
    if (field) field.value = '';
  };
  window.nqListen = () => { quiet(); lpListen('it-IT', 'nqMic', (heard, alternatives) => nqSpoken(heard, alternatives), 'nqSay'); };
  window.nqNext = () => { Q.i++; Q.picked = null; Q.spoken = ''; quiet(); render(); window.scrollTo(0, 0); nqAsk(); };
  const qaView = () => {
    if (!Q.on) return `<section class="hero4"><h1>Quick answers</h1><p>An Italian asks you something. Choose or say the natural answer.</p></section>${chips(Q.level, 'nqStart')}<button class="primary" onclick="nqStart('Mix')">Start</button>`;
    if (Q.i >= Q.list.length) return `<section class="hero4"><h1>${Q.score} / ${Q.list.length}</h1><p>${Q.score === Q.list.length ? 'Perfetto! You answer like a native.' : 'Good practice. Read the ones below, then try again.'}</p></section>
      ${Q.wrong.length ? `<div class="card"><h2>Review</h2>${Q.wrong.map(q => `<p><span lang="it">${esc(q.q)}</span> <b lang="it">${esc(q.a)}</b> ${audioBtn(q.q + ' ' + q.a)}<br><small class="muted">${esc(q.why)}</small></p>`).join('')}</div>` : ''}
      <button class="primary" onclick="nqStart('${Q.level}')">Again</button> <button onclick="go('daily4')">All conversations</button>`;
    const q = Q.list[Q.i], over = Q.picked !== null;
    return `<section class="hero4"><small>Quick answers · ${q.level} · ${Q.i + 1} of ${Q.list.length} · score ${Q.score}</small><h1 lang="it">${esc(q.q)}</h1><p>${esc(q.qen)}</p></section>
      <button onclick="nqAsk()">🔊 Hear the question again</button>
      <div class="eq-choices">${q.options.map((option, k) => `<button class="eq-choice${over ? option === q.a ? ' eq-right' : option === Q.picked ? ' eq-wrong' : '' : ''}" lang="it" ${over ? 'disabled' : ''} onclick="nqTap(${k})">${esc(option)}</button>`).join('')}</div>
      ${over ? `<div class="card"><p>${Q.picked === q.a ? '<b class="wo-ok">✓ Correct!</b>' : '<b class="wo-bad">✗ Not natural here.</b>'} <b lang="it">${esc(q.a)}</b> ${audioBtn(q.a)}<br>${esc(q.aen)}</p><p class="muted">${esc(q.why)}</p><button class="primary" onclick="nqNext()">${Q.i + 1 >= Q.list.length ? 'See score' : 'Next'}</button></div>`
        : `<div class="card"><button class="lp-mic" onclick="nqListen()">🎤 Say the answer</button><p id="nqMic" class="lp-hint" role="status"></p><div class="lp-dictate"><input id="nqSay" lang="it" aria-label="Your answer in Italian" placeholder="Speak or type the answer" autocomplete="off" onkeydown="if(event.key==='Enter')nqSpoken(this.value)"><button onclick="nqSpoken($('nqSay').value)">Check</button></div></div>`}`;
  };
  window.nqTap = k => nqPick(Q.list[Q.i].options[k]);

  /* ---------- Short words ---------- */
  const wordsView = () => `<section class="hero4"><h1>Short words</h1><p>The little words Italians use all day. ${words.reduce((sum, group) => sum + group.rows.length, 0)} of them, each in a sentence.</p></section>
    ${words.map((group, k) => `<details class="cs-sec"${k < 2 ? ' open' : ''}><summary>${esc(group.title)}</summary><p class="cs-note">${esc(group.note)}</p>${group.rows.map(([word, en, it, itEn]) => `<div class="pp-row"><p class="pp-head"><b lang="it">${esc(word)}</b> <span>${esc(en)}</span></p><p class="pp-ex"><i lang="it">${esc(it)}</i> ${audioBtn(it)}<br><span class="muted">${esc(itEn)}</span></p></div>`).join('')}</details>`).join('')}
    <button class="primary" onclick="nqStart('Mix')">Practise quick answers</button> <button onclick="go('daily4')">All conversations</button>`;

  window.nativeTalkData = {PLACES, bold, scenes, pairs, words, matches, S, Q, sentences: [...scenes.flatMap(item => item.lines.map(line => line.it)), ...pairs.flatMap(pair => [pair.q, pair.a]), ...words.flatMap(group => group.rows.map(row => row[2]))]};
  VIEWS.daily4 = list; VIEWS.nativescene = sceneView; VIEWS.nativeqa = qaView; VIEWS.nativewords = wordsView;
})();
