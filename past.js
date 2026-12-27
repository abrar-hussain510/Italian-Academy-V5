'use strict';

/* The past, step by step: 24 small lessons, from very easy to the way Italians really speak. Steps 1 to 14 come before the A2 lessons “Passato prossimo”, “Imperfect” and “Past contrast”.
   One idea at a time: the idea, a picture of the rule, examples to hear, one typical mistake, then ten questions from easy to hard.
   The questions are also in the Word quiz memory, so the ones that were missed come back. */
(function () {
  /* q: sentence with ___ (or “?…” = what does it mean) | English | right / wrong / wrong | why */
  const STEPS = [
    {id: 1, lv: 'Easy', t: 'Two words make the past', idea: ['In English one word is enough: I <b>ate</b>.', 'Italian needs <b>two</b> words: a small helper, <b lang="it">ho</b>, and the action, <b lang="it">mangiato</b>.', 'Together they mean “I ate” and also “I have eaten”. Italian has one form for both.'],
      box: [['ho', 'helper'], ['mangiato', 'action'], ['I ate', 'meaning']], ex: ['Ho mangiato.|I ate. / I have eaten.', 'Ho mangiato una pizza.|I ate a pizza.', 'Ieri ho mangiato a casa.|Yesterday I ate at home.', 'Ho lavorato.|I worked.', 'Ieri ho lavorato molto.|Yesterday I worked a lot.'],
      care: ['Io mangiato.', 'Io ho mangiato.', 'Never forget the helper “ho”.'],
      q: `?Mangio una pizza.||I eat a pizza. (now)/I ate a pizza. (past)/I will eat a pizza.|One word, mangio: this is now.
?Ho mangiato una pizza.||I ate a pizza. (past)/I eat a pizza. (now)/I want a pizza.|Two words, ho + mangiato: this is the past.
?Ho lavorato.||I worked./I work./I must work.|Ho + lavorato is the past.
___ mangiato.|I ate.|Ho/Sto/È|The helper is ho.
Ieri ___ lavorato.|Yesterday I worked.|ho/sono/faccio|Ieri means yesterday, so you need the past: ho lavorato.
Ho ___ una mela.|I ate an apple.|mangiato/mangio/mangiare|After ho, the action ends in -ato: mangiato.
Ho ___ molto.|I worked a lot.|lavorato/lavoro/lavorare|After ho: lavorato.
Ieri ___ una pizza.|Yesterday I ate a pizza.|ho mangiato/mangio/ho mangio|Two words: ho + mangiato.
Oggi ___ lavorato molto.|Today I worked a lot.|ho/sono/vado|Also for today, when it is finished: ho lavorato.
Ieri ___ a casa.|Yesterday I worked at home.|ho lavorato/lavoro/ho lavorare|Ieri + past: ho lavorato.`},
    {id: 2, lv: 'Easy', t: 'Verbs in -are: change to -ato', idea: ['Many verbs end in <b lang="it">-are</b>: parl<b>are</b>, compr<b>are</b>, studi<b>are</b>.', 'For the past, take away <b lang="it">-are</b> and put <b lang="it">-ato</b>. That is all.'],
      box: [['parlare', 'to speak'], ['parlato', '-are → -ato'], ['ho parlato', 'I spoke']], ex: ['Ho parlato con il capo.|I spoke with the boss.', 'Ho comprato il pane.|I bought the bread.', 'Ho studiato italiano.|I studied Italian.', 'Ho cucinato il riso.|I cooked the rice.', 'Ho telefonato a mia madre.|I phoned my mother.', 'Ho aspettato il treno.|I waited for the train.'],
      care: ['Ho comprare il pane.', 'Ho comprato il pane.', 'After “ho”, never use the basic form in -are.'],
      q: `?Ho comprato il pane.||I bought the bread./I buy the bread./I will buy the bread.|Ho comprato is the past of comprare.
Parlare: ho ___ .|to speak: I spoke|parlato/parlito/parluto|-are becomes -ato.
Comprare: ho ___ .|to buy: I bought|comprato/comprito/comprare|-are becomes -ato.
Studiare: ho ___ .|to study: I studied|studiato/studio/studiuto|-are becomes -ato.
Ho ___ con il capo.|I spoke with the boss.|parlato/parlare/parlo|After ho: parlato.
Ho ___ il riso.|I cooked the rice.|cucinato/cucino/cucinare|cucinare → cucinato.
Ieri ho ___ italiano.|Yesterday I studied Italian.|studiato/studiare/studio|studiare → studiato.
Ho ___ il treno per un’ora.|I waited for the train for an hour.|aspettato/aspettuto/aspetto|aspettare → aspettato.
Ieri ___ a mia madre.|Yesterday I phoned my mother.|ho telefonato/telefono/ho telefonare|Helper + -ato: ho telefonato.
Stamattina ___ il latte.|This morning I bought the milk.|ho comprato/compro/ho compro|Helper + -ato: ho comprato.`},
    {id: 3, lv: 'Easy', t: 'I, you, he, we: only the helper changes', idea: ['The action stays the same for everybody: <b lang="it">mangiato</b>.', 'Only the helper changes. It is the verb <b lang="it">avere</b> (to have). You know it already: ho, hai, ha…'],
      table: ['io|ho mangiato|I ate', 'tu|hai mangiato|you ate', 'lui, lei|ha mangiato|he, she ate', 'noi|abbiamo mangiato|we ate', 'voi|avete mangiato|you all ate', 'loro|hanno mangiato|they ate'], ex: ['Hai parlato con Marco?|Did you speak with Marco?', 'Mia moglie ha cucinato.|My wife cooked.', 'Noi abbiamo comprato una macchina.|We bought a car.', 'I miei figli hanno studiato.|My children studied.', 'Lei ha lavorato a Dubai?|Did you work in Dubai? (formal)'],
      care: ['Marco ho mangiato.', 'Marco ha mangiato.', '“Ho” is only for “io”. For one other person it is “ha”.'],
      q: `Io ___ mangiato.|I ate.|ho/hai/ha|io → ho.
Tu ___ mangiato?|Did you eat?|hai/ho/ha|tu → hai.
Marco ___ mangiato.|Marco ate.|ha/ho/hanno|Marco is one person (lui) → ha.
Noi ___ mangiato.|We ate.|abbiamo/hanno/avete|noi → abbiamo.
Mia moglie ___ cucinato.|My wife cooked.|ha/ho/hai|mia moglie = lei → ha.
I miei figli ___ studiato.|My children studied.|hanno/ha/abbiamo|i miei figli = loro → hanno.
Voi ___ lavorato ieri?|Did you all work yesterday?|avete/abbiamo/hanno|voi → avete.
Io e mia moglie ___ comprato il pane.|My wife and I bought the bread.|abbiamo/hanno/ho|I and another person = noi → abbiamo.
Lei ___ lavorato in Italia?|Did you work in Italy? (formal)|ha/hai/avete|The polite Lei takes the same form as she: ha.
Loro ___ parlato con il direttore.|They spoke with the manager.|hanno/avete/ha|loro → hanno.`},
    {id: 4, lv: 'Easy', t: 'Verbs in -ere and -ire: -uto and -ito', idea: ['There are three families of verbs. Look at the end of the verb:', '<b lang="it">-are → -ato</b>, <b lang="it">-ere → -uto</b>, <b lang="it">-ire → -ito</b>.', 'Remember the three sounds: <b lang="it">ato, uto, ito</b>.'],
      table: ['parlare|parlato|spoken', 'vendere|venduto|sold', 'dormire|dormito|slept'], ex: ['Ho venduto la macchina.|I sold the car.', 'Ho avuto un problema.|I had a problem.', 'Ho dormito bene.|I slept well.', 'Ho finito il lavoro.|I finished the work.', 'Non ho capito.|I didn’t understand.', 'Abbiamo ricevuto la merce.|We received the goods.'],
      care: ['Ho dormato bene.', 'Ho dormito bene.', 'Dormire ends in -ire, so it is dormito.'],
      q: `Dormire: ho ___ .|to sleep: I slept|dormito/dormato/dormuto|-ire → -ito.
Vendere: ho ___ .|to sell: I sold|venduto/vendito/vendato|-ere → -uto.
Finire: ho ___ .|to finish: I finished|finito/finato/finuto|-ire → -ito.
Avere: ho ___ .|to have: I had|avuto/avito/avato|-ere → -uto: avuto.
Ho ___ bene stanotte.|I slept well last night.|dormito/dormire/dormo|dormire → dormito.
Hai ___ ?|Did you understand?|capito/caputo/capire|capire → capito.
Abbiamo ___ la merce.|We received the goods.|ricevuto/ricevito/ricevere|ricevere → ricevuto.
Marco ha ___ la macchina.|Marco sold the car.|venduto/vendere/vendato|vendere → venduto.
Ieri ___ un problema.|Yesterday I had a problem.|ho avuto/ho avere/ho hai|avere has itself as a helper: ho avuto.
___ il lavoro?|Did you finish the work?|Hai finito/Hai finire/Ho finisci|tu → hai, finire → finito.`},
    {id: 5, lv: 'Easy', t: 'Not, questions and “when”', idea: ['<b>Not:</b> put <b lang="it">non</b> before the helper. <span lang="it">Non ho mangiato.</span>', '<b>Question:</b> change nothing. Only your voice goes up. <span lang="it">Hai mangiato?</span> You do not need a word for “did”.', '<b>When:</b> <span lang="it">fa</span> means “ago” and comes at the end: <span lang="it">due giorni fa</span>.'],
      table: ['ieri|yesterday|', 'ieri sera|last night|', 'stamattina|this morning|', 'due giorni fa|two days ago|', 'la settimana scorsa|last week|', 'il mese scorso|last month|'], ex: ['Non ho dormito.|I didn’t sleep.', 'Hai finito?|Did you finish?', 'Due giorni fa ho parlato con lui.|Two days ago I spoke with him.', 'La settimana scorsa abbiamo lavorato molto.|Last week we worked a lot.', 'Che cosa hai comprato ieri?|What did you buy yesterday?'],
      care: ['Ho non mangiato.', 'Non ho mangiato.', '“Non” always comes first.'],
      q: `?Non ho dormito.||I didn’t sleep./I slept./I don’t sleep.|Non + past = didn’t.
?Hai mangiato?||Did you eat?/Do you eat?/Are you hungry?|Hai mangiato with a question = did you eat.
___ ho capito.|I didn’t understand.|Non/No/Niente|Before a verb, “not” is non.
Ho parlato con lui due giorni ___ .|I spoke with him two days ago.|fa/scorso/dopo|fa = ago, always at the end.
Il mese ___ ho lavorato molto.|Last month I worked a lot.|scorso/scorsa/fa|mese is masculine: il mese scorso.
La settimana ___ ho dormito poco.|Last week I slept little.|scorsa/scorso/fa|settimana is feminine: la settimana scorsa.
Marco ___ studiato.|Marco didn’t study.|non ha/ha non/no ha|Non comes before the helper.
Che cosa ___ comprato?|What did you buy?|hai/fai/ho|tu → hai. There is no word for “did”.
Non ___ la merce.|We didn’t receive the goods.|abbiamo ricevuto/riceviamo/abbiamo ricevere|noi → abbiamo, ricevere → ricevuto.
Tre anni fa ___ a Dubai.|Three years ago I worked in Dubai.|ho lavorato/lavoro/ho lavoro|Tre anni fa is past: ho lavorato.`},
    {id: 6, lv: 'Medium', t: 'Ten strong verbs to learn by heart', idea: ['Some verbs do not follow ato, uto, ito. English has them too: see → <b>seen</b>, not “seed”.', 'Learn these ten. You will use them every day. Say them out loud together with <b lang="it">ho</b>.'],
      table: ['fare|ho fatto|I did, made', 'dire|ho detto|I said', 'vedere|ho visto|I saw', 'prendere|ho preso|I took', 'scrivere|ho scritto|I wrote', 'leggere|ho letto|I read', 'mettere|ho messo|I put', 'aprire|ho aperto|I opened', 'chiudere|ho chiuso|I closed', 'bere|ho bevuto|I drank'], ex: ['Ho fatto la spesa.|I did the shopping.', 'Che cosa ha detto il capo?|What did the boss say?', 'Hai visto le mie chiavi?|Did you see my keys?', 'Abbiamo preso il treno.|We took the train.', 'Ho scritto una mail al fornitore.|I wrote an email to the supplier.', 'Chi ha aperto la porta?|Who opened the door?'],
      care: ['Ho prenduto il treno.', 'Ho preso il treno.', 'Prendere is a strong verb: preso.'],
      q: `Fare: ho ___ .|to do: I did|fatto/farto/fato|Learn it by heart: fatto.
Dire: ho ___ .|to say: I said|detto/dito/diciuto|dire → detto.
Vedere: ho ___ .|to see: I saw|visto/vedito/vedato|vedere → visto.
Ho ___ il treno alle otto.|I took the train at eight.|preso/prenduto/prendito|prendere → preso.
Ho ___ un caffè.|I drank a coffee.|bevuto/beruto/bevito|bere → bevuto.
Hai ___ il giornale?|Did you read the newspaper?|letto/leggiuto/leggito|leggere → letto.
Marco ha ___ una mail.|Marco wrote an email.|scritto/scrivuto/scrivito|scrivere → scritto.
Dove hai ___ le chiavi?|Where did you put the keys?|messo/mettuto/mettito|mettere → messo.
Chi ha ___ la porta?|Who opened the door?|aperto/aprito/apruto|aprire → aperto.
Il negozio ha ___ alle sette.|The shop closed at seven.|chiuso/chiuduto/chiudito|chiudere → chiuso.`},
    {id: 7, lv: 'Medium', t: 'Go, come, stay: the helper is “essere”', idea: ['Some verbs do not want <b lang="it">ho</b>. They want <b lang="it">sono</b>.', 'Think of a <b>house</b>: you <b>go</b> to it, you <b>arrive</b>, you <b>enter</b>, you <b>stay</b>, you <b>go out</b>, you <b>come back</b>. When you move from place to place, or stay in a place, use <b lang="it">sono</b>.', 'So “I went” is <b lang="it">sono andato</b>.'],
      table: ['andare|sono andato|I went', 'venire|sono venuto|I came', 'arrivare|sono arrivato|I arrived', 'partire|sono partito|I left', 'entrare|sono entrato|I went in', 'uscire|sono uscito|I went out', 'tornare|sono tornato|I came back', 'restare|sono restato|I stayed', 'essere, stare|sono stato|I was'], ex: ['Ieri sono andato a Milano.|Yesterday I went to Milan.', 'Sono arrivato alle nove.|I arrived at nine.', 'Sono tornato a casa tardi.|I came back home late.', 'Il treno è partito.|The train has left.', 'Sono stato dal medico.|I was at the doctor’s.'],
      care: ['Ho andato a Milano.', 'Sono andato a Milano.', '“Andare” means you move from place to place: use “sono”.'],
      q: `?Sono andato a Milano.||I went to Milan./I go to Milan./I am in Milan.|Sono + andato = I went.
Ieri ___ andato a Milano.|Yesterday I went to Milan.|sono/ho/vado|You move from place to place: sono.
___ arrivato alle nove.|I arrived at nine.|Sono/Ho/Sto|Arrivare wants essere: sono arrivato.
___ mangiato alle nove.|I ate at nine.|Ho/Sono/Sto|You do not move when you eat: ho mangiato.
Il treno ___ partito.|The train has left.|è/ha/sta|The train moves; one thing → è partito.
___ tornato a casa tardi.|I came back home late.|Sono/Ho/Faccio|Tornare wants essere.
Venire: sono ___ .|to come: I came|venuto/venito/viene|venire → venuto.
Ieri sera non sono ___ .|Last night I didn’t go out.|uscito/uscuto/uscire|uscire → uscito.
Stamattina sono ___ dal medico.|This morning I was at the doctor’s.|stato/essuto/stare|essere → stato: sono stato = I was.
Due giorni fa ___ a Torino.|Two days ago I went to Turin.|sono andato/ho andato/vado|andare: sono andato.`},
    {id: 8, lv: 'Medium', t: 'With “essere”, look at who: -o, -a, -i, -e', idea: ['With <b lang="it">ho</b>, the last letter never changes: <span lang="it">Maria ha mangiat<b>o</b></span>.', 'With <b lang="it">sono, è, siamo</b>, the last letter shows <b>who</b> did it. It works like a describing word: <span lang="it">bello, bella, belli, belle</span>.'],
      table: ['Marco|è andato|one man: -o', 'Maria|è andata|one woman: -a', 'Marco e Maria|sono andati|a group: -i', 'Maria e Anna|sono andate|only women: -e'], ex: ['Mio figlio è uscito.|My son went out.', 'Mia moglie è uscita.|My wife went out.', 'I miei figli sono arrivati.|My children arrived.', 'Le ragazze sono tornate.|The girls came back.', 'Io e mia moglie siamo andati al lago.|My wife and I went to the lake.'],
      care: ['Mia moglie è andato a casa.', 'Mia moglie è andata a casa.', 'She is a woman, so the end is -a.'],
      q: `Marco è ___ a casa.|Marco went home.|andato/andata/andati|One man: -o.
Maria è ___ a casa.|Maria went home.|andata/andato/andate|One woman: -a.
I ragazzi sono ___ a casa.|The boys went home.|andati/andato/andate|More than one: -i.
Le ragazze sono ___ a casa.|The girls went home.|andate/andati/andata|Only women: -e.
Mia moglie è ___ tardi.|My wife arrived late.|arrivata/arrivato/arrivate|One woman: -a.
Mia moglie ha ___ la pizza.|My wife ate the pizza.|mangiato/mangiata/mangiati|With “ha” the end never changes: mangiato.
Io e mia moglie siamo ___ al lago.|My wife and I went to the lake.|andati/andato/andate|A man and a woman together: -i.
La merce è ___ ieri.|The goods arrived yesterday.|arrivata/arrivato/arrivati|la merce is feminine and singular: -a.
I clienti sono ___ .|The customers went out.|usciti/uscito/uscite|i clienti: more than one → -i.
Maria e Anna ___ ieri.|Maria and Anna came back yesterday.|sono tornate/hanno tornato/sono tornati|Tornare wants essere, and two women: -e.`},
    {id: 9, lv: 'Medium', t: '“Ho” or “sono”? How to choose', idea: ['Ask one question: <b>“What?”</b>', 'Can you answer it? I ate… what? <b>a pizza</b>. I bought… what? <b>the bread</b>. Then use <b lang="it">ho</b>.', 'You cannot answer it, and it is about <b>moving, staying or changing</b> (I went, I stayed, I was born)? Then use <b lang="it">sono</b>.', 'Be careful with six verbs. They have no “what”, but they take <b lang="it">ho</b>: <span lang="it">dormire, lavorare, camminare, viaggiare, parlare, telefonare</span>.'],
      table: ['Ho visto un film.|what? a film|ho', 'Sono andato a casa.|moving|sono', 'Sono rimasto a casa.|staying|sono', 'È nato mio figlio.|changing|è', 'Ho dormito.|one of the six|ho'], ex: ['Ho comprato una giacca e sono tornato a casa.|I bought a jacket and came back home.', 'Sono nato in Pakistan.|I was born in Pakistan.', 'Ho lavorato fino alle sei.|I worked until six.', 'Siamo rimasti a casa e abbiamo visto un film.|We stayed at home and watched a film.', 'Che cosa è successo?|What happened?'],
      care: ['Sono lavorato ieri.', 'Ho lavorato ieri.', 'Lavorare is one of the six: ho lavorato.'],
      q: `___ visto un film.|I watched a film.|Ho/Sono/Sto|I watched… what? A film → ho.
___ andato al cinema.|I went to the cinema.|Sono/Ho/Sto|Moving → sono.
___ comprato una giacca.|I bought a jacket.|Ho/Sono/Vado|Bought… what? A jacket → ho.
___ nato in Pakistan.|I was born in Pakistan.|Sono/Ho/Ero|To be born is a change → sono nato.
Ieri ___ lavorato fino alle sei.|Yesterday I worked until six.|ho/sono/sto|Lavorare is one of the six with ho.
___ dormito otto ore.|I slept eight hours.|Ho/Sono/Sto|Dormire is one of the six with ho.
Che cosa ___ successo?|What happened?|è/ha/sta|Succedere (to happen) wants essere: è successo.
Marco ___ rimasto a casa.|Marco stayed at home.|è/ha/sta|Staying → è rimasto.
Io ___ la porta e sono uscito.|I closed the door and went out.|ho chiuso/sono chiuso/ho chiudere|Closed… what? The door → ho chiuso.
Loro ___ alle otto e hanno cenato.|They arrived at eight and had dinner.|sono arrivati/hanno arrivato/sono arrivato|Moving → sono; more than one → arrivati.`},
    {id: 10, lv: 'Medium', t: 'My morning: mi sono svegliato', idea: ['Some verbs have a small <b lang="it">mi</b> in front, because you do it to yourself: <span lang="it">mi sveglio</span> (I wake up), <span lang="it">mi alzo</span> (I get up).', 'In the past they <b>always</b> want <b lang="it">sono</b>: <b lang="it">mi sono svegliato</b>.', 'The order is: mi + sono + action.'],
      table: ['io|mi sono alzato|I got up', 'tu|ti sei alzato|you got up', 'lui|si è alzato|he got up', 'lei|si è alzata|she got up', 'noi|ci siamo alzati|we got up', 'voi|vi siete alzati|you all got up', 'loro|si sono alzati|they got up'], ex: ['Mi sono svegliato alle sei.|I woke up at six.', 'Mi sono lavato e mi sono vestito.|I washed and got dressed.', 'Mia moglie si è svegliata tardi.|My wife woke up late.', 'Non mi sono riposato.|I didn’t rest.', 'Ci siamo incontrati al bar.|We met at the bar.'],
      care: ['Mi ho svegliato alle sei.', 'Mi sono svegliato alle sei.', 'With “mi, ti, si”, the helper is always essere.'],
      q: `Mi ___ svegliato alle sei.|I woke up at six.|sono/ho/sto|With mi, always sono.
Ti ___ alzato presto?|Did you get up early?|sei/hai/è|tu → ti sei.
Marco si ___ vestito.|Marco got dressed.|è/ha/sono|lui → si è.
Mia moglie si è ___ tardi.|My wife woke up late.|svegliata/svegliato/svegliati|One woman: -a.
___ siamo alzati alle sette.|We got up at seven.|Ci/Vi/Si|noi → ci siamo.
I bambini si ___ lavati.|The children washed.|sono/è/hanno|loro → si sono.
Non mi ___ riposato.|I didn’t rest.|sono/ho/è|With mi, always sono.
Ci siamo ___ al bar.|We met at the bar.|incontrati/incontrato/incontrare|noi: more than one → -i.
Stamattina ___ tardi.|This morning I got up late.|mi sono alzato/mi ho alzato/sono mi alzato|Order: mi + sono + alzato.
Le mie figlie ___ alle otto.|My daughters woke up at eight.|si sono svegliate/si sono svegliati/si hanno svegliato|Only women: -e.`},
    {id: 11, lv: 'Medium', t: 'Already, not yet, never, just', idea: ['These small words go <b>in the middle</b>, between the helper and the action.', '<span lang="it">Ho <b>già</b> mangiato.</span> <span lang="it">Non ho <b>ancora</b> mangiato.</span> <span lang="it">Non ho <b>mai</b> mangiato.</span>'],
      table: ['già|already|Ho già finito.', 'ancora|yet (with non)|Non ho ancora finito.', 'mai|never (with non)|Non ho mai fumato.', 'mai|ever (question)|Hai mai visto Roma?', 'appena|just|Sono appena arrivato.', 'sempre|always|Ho sempre lavorato.'], ex: ['Ho già parlato con il fornitore.|I have already spoken with the supplier.', 'Non sono ancora andato in Comune.|I haven’t been to the town hall yet.', 'Non ho mai lavorato di notte.|I have never worked at night.', 'Sei mai stato a Firenze?|Have you ever been to Florence?', 'Il treno è appena partito.|The train has just left.'],
      care: ['Ho mai fumato.', 'Non ho mai fumato.', '“Never” needs two words: non … mai.'],
      q: `Ho ___ finito.|I have already finished.|già/mai/ancora|già = already.
Non ho ___ finito.|I haven’t finished yet.|ancora/già/appena|non … ancora = not yet.
Non ho ___ fumato.|I have never smoked.|mai/già/appena|non … mai = never.
Sono ___ arrivato.|I have just arrived.|appena/mai/ancora|appena = just.
Sei ___ stato a Firenze?|Have you ever been to Florence?|mai/già non/sempre|In a question, mai = ever.
Ho ___ lavorato con i numeri.|I have always worked with numbers.|sempre/mai/ancora|sempre = always.
___ ho mai visto la neve.|I have never seen the snow.|Non/No/Mai|Never = non … mai.
Il treno è ___ partito.|The train has just left.|appena/fa/ieri|appena goes in the middle.
Non ___ il direttore.|I haven’t called the manager yet.|ho ancora chiamato/ancora ho chiamo/ho chiamato già|Order: non + ho + ancora + chiamato.
Mia moglie ___ .|My wife has already gone out.|è già uscita/ha già uscito/già è uscire|Moving → è; a woman → uscita; già in the middle.`},
    {id: 12, lv: 'Hard', t: 'A second past: “I was”, “I used to”', idea: ['Until now you learned the past for things that <b>happened</b>: I ate, I went.', 'Italian has another past for how things <b>were</b>, and for what you <b>always did</b> before: “I <b>was</b> tired”, “I <b>used to</b> play”. It is called <b lang="it">imperfetto</b>.', 'It is easy: one word, and a “v” inside. <span lang="it">Lavora<b>v</b>o</span> = I used to work, I was working.'],
      table: ['io|lavoravo|I used to work', 'tu|lavoravi|you used to work', 'lui, lei|lavorava|he, she used to work', 'noi|lavoravamo|we used to work', 'voi|lavoravate|you all used to work', 'loro|lavoravano|they used to work'], ex: ['Da bambino giocavo a cricket.|As a child I used to play cricket.', 'A Dubai lavoravo in un negozio.|In Dubai I used to work in a shop.', 'Ero stanco.|I was tired.', 'Avevo fame.|I was hungry.', 'C’era molta gente.|There were a lot of people.', 'Faceva caldo.|It was hot.'],
      care: ['Da bambino ho giocato sempre a calcio.', 'Da bambino giocavo sempre a calcio.', 'You did it many times, as a habit: use the imperfetto.'],
      q: `?Lavoravo in un negozio.||I used to work in a shop./I work in a shop./I will work in a shop.|-avo = I used to, I was …ing.
?Ero stanco.||I was tired./I am tired./I got a car.|ero = I was.
Da bambino ___ a cricket.|As a child I used to play cricket.|giocavo/gioco/giocare|A habit in the past: giocavo.
Ieri ___ stanco.|Yesterday I was tired.|ero/sono/stavo|How you were: ero.
Non ho mangiato perché non ___ fame.|I didn’t eat because I wasn’t hungry.|avevo/ho/avere|How you were: avevo fame.
Tu ___ a Dubai?|Did you use to live in Dubai?|abitavi/abitavo/abitava|tu → -avi.
Noi ___ sempre insieme.|We always used to eat together.|mangiavamo/mangiavano/mangiamo|noi → -avamo.
Ieri ___ molto freddo.|Yesterday it was very cold.|faceva/fa/faccio|The weather in the past: faceva freddo.
___ molta gente al mercato.|There were a lot of people at the market.|C’era/C’è/Ci sono|c’è → c’era.
I miei nonni ___ in campagna.|My grandparents used to live in the countryside.|vivevano/viveva/vivono|loro → -evano.`},
    {id: 13, lv: 'Hard', t: 'Photo or video? Which past do I use?', idea: ['Think of your phone.', 'A <b>photo</b> is one thing that happened, and it is finished: <b lang="it">ho mangiato, sono arrivato</b>.', 'A <b>video</b> is what was going on around it, how it was, what you always did: <b lang="it">mangiavo, ero, faceva freddo</b>.', 'Often both are in one sentence. The video is running, then you take a photo: <span lang="it">Mentre <b>dormivo</b>, <b>è arrivato</b> Marco.</span>'],
      table: ['Dormivo…|video|I was sleeping…', '…è arrivato Marco.|photo|…Marco arrived.', 'mentre|while|then a video', 'all’improvviso|suddenly|then a photo', 'di solito, sempre|usually, always|then a video', 'ieri alle otto|yesterday at eight|then a photo'], ex: ['Mentre cucinavo, ha telefonato mia madre.|While I was cooking, my mother phoned.', 'Ero stanco, così sono andato a letto.|I was tired, so I went to bed.', 'Quando sono uscito, pioveva.|When I went out, it was raining.', 'Di solito prendevo il treno, ma ieri ho preso l’autobus.|I usually took the train, but yesterday I took the bus.', 'Aspettavo l’autobus quando ho visto Luca.|I was waiting for the bus when I saw Luca.'],
      care: ['Mentre ho dormito, è arrivato Marco.', 'Mentre dormivo, è arrivato Marco.', 'After “mentre” (while) the video is running: imperfetto.'],
      q: `Mentre ___ , ha telefonato Marco.|While I was sleeping, Marco phoned.|dormivo/ho dormito/dormo|mentre = video.
Mentre cucinavo, ___ mia madre.|While I was cooking, my mother phoned.|ha telefonato/telefonava/telefona|One thing that happened: photo.
___ stanco, così sono andato a letto.|I was tired, so I went to bed.|Ero/Sono stato/Ho|How you were: video.
Ieri alle otto ___ a casa.|Yesterday at eight I arrived home.|sono arrivato/arrivavo/arrivo|One moment, finished: photo.
Quando sono uscito, ___ .|When I went out, it was raining.|pioveva/ha piovuto/piove|What was going on around: video.
Da bambino ___ sempre al mare.|As a child I always went to the seaside.|andavo/sono andato/vado|sempre, a habit: video.
Una volta ___ in montagna.|Once I went to the mountains.|sono andato/andavo/vado|One time: photo.
Aspettavo l’autobus quando ___ Luca.|I was waiting for the bus when I saw Luca.|ho visto/vedevo/vedo|One thing that happened: photo.
Di solito ___ il treno, ma ieri ho preso l’autobus.|I usually took the train, but yesterday I took the bus.|prendevo/ho preso/prendo|di solito, a habit: video.
All’improvviso ___ a piovere.|Suddenly it started to rain.|ha iniziato/iniziava/inizia|all’improvviso = photo.`},
    {id: 14, lv: 'Hard', t: 'Now tell your day', idea: ['You know everything you need. Now put it together, one short sentence after another.', 'Use these words to connect them: <b lang="it">prima</b> (first), <b lang="it">poi</b> (then), <b lang="it">dopo</b> (after), <b lang="it">alla fine</b> (in the end).', 'Read the story below. Every sentence uses something from the last 13 steps.'],
      ex: ['Ieri mi sono svegliato alle sette.|Yesterday I woke up at seven.', 'Fuori faceva freddo.|It was cold outside.', 'Prima ho bevuto un caffè, poi sono uscito.|First I drank a coffee, then I went out.', 'Mentre aspettavo il treno, ho visto un amico.|While I was waiting for the train, I saw a friend.', 'Abbiamo parlato un po’.|We talked a little.', 'Dopo il lavoro sono andato al supermercato e ho comprato il pane.|After work I went to the supermarket and bought the bread.', 'Mia moglie ha cucinato e i bambini hanno fatto i compiti.|My wife cooked and the children did their homework.', 'Alla fine ero stanco, ma contento.|In the end I was tired, but happy.'],
      care: ['Poi ho uscito e sono comprato il pane.', 'Poi sono uscito e ho comprato il pane.', 'Moving → sono. Bought… what? The bread → ho.'],
      q: `Ieri mi ___ svegliato alle sette.|Yesterday I woke up at seven.|sono/ho/ero|With mi, always sono.
Fuori ___ freddo.|It was cold outside.|faceva/ha fatto/fa|How it was: video.
Prima ho ___ un caffè.|First I drank a coffee.|bevuto/bere/beruto|bere → bevuto.
Poi ___ uscito di casa.|Then I left home.|sono/ho/ero|Moving → sono.
Mentre ___ il treno, ho visto un amico.|While I was waiting for the train, I saw a friend.|aspettavo/ho aspettato/aspetto|mentre = video.
Noi ___ parlato un po’.|We talked a little.|abbiamo/siamo/hanno|Parlare is one of the six with avere; noi → abbiamo.
Dopo il lavoro ___ al supermercato.|After work I went to the supermarket.|sono andato/ho andato/andavo|One thing that happened, moving: sono andato.
Mia moglie è ___ alle sei.|My wife came back at six.|tornata/tornato/tornate|One woman: -a.
I bambini ___ i compiti.|The children did their homework.|hanno fatto/sono fatti/ha fatto|Did… what? The homework → hanno; fare → fatto.
Alla fine ___ stanco, ma contento.|In the end I was tired, but happy.|ero/ho/sono stato|How you were: ero.`},
    {id: 15, lv: 'Advanced', t: 'The past before the past: “I had eaten”', idea: ['Two things happened. Which one was <b>first</b>? For the first one, English says “I <b>had</b> eaten”.', 'Italian does the same. Change the helper: <b lang="it">ho → avevo</b>, <b lang="it">sono → ero</b>. The action stays the same.', '<span lang="it">Quando sono arrivato, il treno <b>era partito</b>.</span> First the train left. Then I arrived.'],
      table: ['ho mangiato|avevo mangiato|I had eaten', 'ho finito|avevo finito|I had finished', 'sono uscito|ero uscito|I had gone out', 'è partito|era partito|it had left', 'abbiamo visto|avevamo visto|we had seen', 'sono arrivati|erano arrivati|they had arrived'], ex: ['Quando sono arrivato, avevano già mangiato.|When I arrived, they had already eaten.', 'Non avevo fame perché avevo mangiato tardi.|I wasn’t hungry because I had eaten late.', 'Ho trovato le chiavi che avevo perso.|I found the keys that I had lost.', 'Prima di allora non ero mai stato in Italia.|Before then I had never been to Italy.', 'Me l’avevi già detto.|You had already told me.'],
      care: ['Quando sono arrivato, il treno è già partito.', 'Quando sono arrivato, il treno era già partito.', 'The train left first, so it needs the older past: era partito.'],
      q: `?Avevo già mangiato.||I had already eaten./I have already eaten./I was eating.|avevo + mangiato = had eaten.
Quando sono arrivato, il treno ___ già partito.|When I arrived, the train had already left.|era/è/ha|The train left first: era partito.
Non avevo fame perché ___ già mangiato.|I wasn’t hungry because I had already eaten.|avevo/ho/ero|First I ate: avevo mangiato.
Ho trovato le chiavi che ___ perso.|I found the keys that I had lost.|avevo/ho/ero|First I lost them: avevo perso.
Quando ho chiamato, Maria ___ già uscita.|When I called, Maria had already gone out.|era/aveva/è|Moving → essere: era uscita.
Prima di allora non ___ mai stato in Italia.|Before then I had never been to Italy.|ero/avevo/sono|stato wants essere: ero stato.
Il cliente era arrabbiato perché ___ due ore.|The customer was angry because he had waited two hours.|aveva aspettato/ha aspettato/aspetta|First he waited, then he was angry.
Noi ___ già finito l’inventario.|We had already finished the stock count.|avevamo/abbiamo/eravamo|noi → avevamo.
Sapevo la risposta perché ___ il libro.|I knew the answer because I had read the book.|avevo letto/ho letto/leggevo|First I read, then I knew.
Quando siamo arrivati, i negozi ___ già chiuso.|When we arrived, the shops had already closed.|avevano/hanno/erano|i negozi hanno chiuso → avevano chiuso.`},
    {id: 16, lv: 'Advanced', t: 'One verb, two helpers', idea: ['Some verbs can take <b>both</b> helpers. Use the question from step 9: <b>“What?”</b>', '<span lang="it"><b>Ho</b> finito il lavoro.</span> I finished… what? The work. → <b lang="it">ho</b>', '<span lang="it">Il film <b>è</b> finito.</span> The film ended. No “what”. → <b lang="it">è</b>'],
      table: ['finire|Ho finito il lavoro.|È finito il film.', 'iniziare|Ho iniziato il corso.|Il corso è iniziato.', 'cambiare|Ho cambiato casa.|Sei cambiato!', 'passare|Ho passato una bella serata.|È passato il treno.', 'salire|Ho salito le scale.|Sono salito in ufficio.', 'aumentare|Hanno aumentato i prezzi.|I prezzi sono aumentati.'], ex: ['Ho iniziato il nuovo lavoro lunedì.|I started the new job on Monday.', 'La riunione è iniziata alle nove.|The meeting started at nine.', 'I prezzi sono aumentati molto.|Prices have gone up a lot.', 'Il fornitore ha aumentato i prezzi.|The supplier put up the prices.', 'Come passa il tempo! È già passato un anno.|How time flies! A year has already gone by.', 'Ha piovuto tutta la notte.|It rained all night.'],
      care: ['La riunione ha iniziato alle nove.', 'La riunione è iniziata alle nove.', 'The meeting does not start something. It starts by itself: è iniziata.'],
      q: `___ finito il lavoro.|I finished the work.|Ho/Sono/È|Finished… what? The work → ho.
Il film ___ finito tardi.|The film ended late.|è/ha/sta|No “what”: è finito.
La riunione ___ iniziata alle nove.|The meeting started at nine.|è/ha/sta|It started by itself: è iniziata.
Marco ___ iniziato un corso di italiano.|Marco started an Italian course.|ha/è/si è|Started… what? A course → ha.
I prezzi ___ aumentati.|The prices have gone up.|sono/hanno/si hanno|They went up by themselves: sono aumentati.
Il fornitore ___ aumentato i prezzi.|The supplier put up the prices.|ha/è/sono|Put up… what? The prices → ha.
Come sei ___ !|How you have changed! (to Anna)|cambiata/cambiato/cambiati|With essere, and Anna is a woman: cambiata.
___ cambiato numero di telefono.|I changed my phone number.|Ho/Sono/Mi sono|Changed… what? The number → ho.
Abbiamo ___ una bella serata.|We had a lovely evening.|passato/passata/passati|With avere the end does not change: passato.
Le vacanze sono ___ in fretta.|The holidays went by quickly.|passate/passato/passati|le vacanze + essere → -e.`},
    {id: 17, lv: 'Advanced', t: 'Had to, could, wanted: dovevo or ho dovuto?', idea: ['With <b lang="it">dovere, potere, volere, sapere</b> the two pasts have <b>different meanings</b>.', '<b>Video</b>, <span lang="it">dovevo</span>: that was the idea. We don’t know if it happened. “I was supposed to”.', '<b>Photo</b>, <span lang="it">ho dovuto</span>: I had to, and <b>I did it</b>.'],
      table: ['dovevo|was supposed to|maybe I did not', 'ho dovuto|had to|and I did it', 'potevo|could, was able|it was possible', 'ho potuto|managed to|and I did it', 'sapevo|knew|I had the information', 'ho saputo|found out|I heard the news', 'conoscevo|knew a person|already', 'ho conosciuto|met|for the first time'], ex: ['Dovevo lavorare, ma sono rimasto a casa.|I was supposed to work, but I stayed at home.', 'Ho dovuto lavorare fino alle nove.|I had to work until nine. (and I did)', 'Lo sapevo già.|I already knew it.', 'Ho saputo che hai cambiato lavoro.|I heard that you changed jobs.', 'Ho conosciuto mia moglie in Pakistan.|I met my wife in Pakistan.', 'Sono dovuto tornare a casa.|I had to go back home.'],
      care: ['Ieri ho saputo già la notizia.', 'Ieri sapevo già la notizia.', '“I already knew” is a video: sapevo. “Ho saputo” means “I found out”.'],
      q: `___ lavorare, ma sono rimasto a casa.|I was supposed to work, but I stayed at home.|Dovevo/Ho dovuto/Devo|It did not happen: dovevo.
Ieri ___ lavorare fino alle nove.|Yesterday I had to work until nine, and I did.|ho dovuto/dovevo/devo|It really happened: ho dovuto.
Lo ___ già.|I already knew it.|sapevo/ho saputo/so|I had the information: sapevo.
___ che hai cambiato lavoro.|I heard that you changed jobs.|Ho saputo/Sapevo/So sapere|I found out, one moment: ho saputo.
Ho ___ mia moglie in Pakistan.|I met my wife in Pakistan.|conosciuto/conoscevo/saputo|Met for the first time: ho conosciuto.
Non ___ nessuno a Milano, all’inizio.|I didn’t know anybody in Milan at first.|conoscevo/ho conosciuto/sapevo|For people, use conoscere; how it was: conoscevo.
Non sono ___ venire alla festa.|I couldn’t come to the party.|potuto/potevo/potere|venire wants essere: non sono potuto venire.
Scusa, ieri non ___ telefonarti.|Sorry, I couldn’t phone you yesterday. (I didn’t)|ho potuto/posso/potere|Finished, it did not happen: non ho potuto.
Marco non è ___ venire.|Marco didn’t want to come.|voluto/voleva/volere|venire wants essere: non è voluto venire.
Il treno ___ arrivare alle otto, ma è in ritardo.|The train was supposed to arrive at eight, but it is late.|doveva/ha dovuto/deve|Supposed to: doveva.`},
    {id: 18, lv: 'Advanced', t: 'I saw him, I bought them: l’ho visto', idea: ['“I saw <b>him</b>”: the small word goes <b>before</b> the helper: <span lang="it"><b>L’</b>ho visto.</span>', 'And now something new. After <b lang="it">lo, la, li, le</b>, the last letter follows the small word, also with <b lang="it">ho</b>.', '<span lang="it">Hai visto Maria? Sì, l’ho vist<b>a</b>.</span>'],
      table: ['il pane (lo)|l’ho comprato|I bought it', 'la pizza (la)|l’ho comprata|I bought it', 'i libri (li)|li ho comprati|I bought them', 'le mele (le)|le ho comprate|I bought them', 'di mele, due (ne)|ne ho comprate due|I bought two of them'], ex: ['Hai chiamato Marco? Sì, l’ho chiamato.|Did you call Marco? Yes, I called him.', 'Dove hai messo la chiave? L’ho messa sul tavolo.|Where did you put the key? I put it on the table.', 'I documenti? Li ho già mandati.|The documents? I have already sent them.', 'Le fatture? Le ho controllate ieri.|The invoices? I checked them yesterday.', 'Quante scatole hai preso? Ne ho prese tre.|How many boxes did you take? I took three of them.', 'Gli ho scritto una mail.|I wrote him an email.'],
      care: ['Le chiavi? Le ho perso.', 'Le chiavi? Le ho perse.', 'After “le” the end is -e. After “gli” (to him) nothing changes: gli ho scritto.'],
      q: `Hai visto Marco? Sì, ___ ho visto.|Did you see Marco? Yes, I saw him.|l’/gli/li|him = lo, and before ho it becomes l’.
La chiave? L’ho ___ sul tavolo.|The key? I put it on the table.|messa/messo/messe|la chiave → -a: messa.
I documenti? Li ho già ___ .|The documents? I have already sent them.|mandati/mandato/mandate|li → -i: mandati.
Le fatture? ___ ho controllate ieri.|The invoices? I checked them yesterday.|Le/Li/L’|le fatture → le.
Quante scatole hai preso? ___ ho prese tre.|How many boxes did you take? I took three of them.|Ne/Le/Ci|With a number, use ne.
Ho parlato con Luca e ___ ho detto tutto.|I spoke with Luca and told him everything.|gli/lo/l’|to him = gli.
Maria? L’ho ___ ieri al mercato.|Maria? I saw her yesterday at the market.|vista/visto/viste|her → -a: vista.
Ho scritto a mia madre e le ho ___ una foto.|I wrote to my mother and sent her a photo.|mandato/mandata/mandate|Here le means “to her”, so nothing changes: mandato.
Il pane? L’ho già ___ .|The bread? I have already bought it.|comprato/comprata/comprati|il pane → -o.
Le chiavi? Non ___ .|The keys? I didn’t find them.|le ho trovate/l’ho trovato/le ho trovato|le → trovate.`},
    {id: 19, lv: 'Native', t: 'I was doing, I was about to', idea: ['Italians use <b lang="it">stavo</b> all the time when they talk.', '<b lang="it">Stavo mangiando</b> = I was eating, <b>in that moment</b>.', '<b lang="it">Stavo per mangiare</b> = I was <b>about to</b> eat. It had not started yet.', 'Watch the little <b lang="it">per</b>. It changes everything.'],
      table: ['stavo + -ando, -endo|stavo mangiando|I was eating', '|stavo leggendo|I was reading', '|stavo uscendo|I was going out', 'stavo per + verb|stavo per uscire|I was about to go out', '|stavo per dire|I was about to say'], ex: ['Scusa, stavo parlando al telefono.|Sorry, I was talking on the phone.', 'Stavo giusto pensando a te!|I was just thinking of you!', 'Stavo per chiamarti.|I was about to call you.', 'Che cosa stavi dicendo?|What were you saying?', 'Stavamo per perdere il treno.|We nearly missed the train.'],
      care: ['Stavo per uscendo quando ha chiamato.', 'Stavo per uscire quando ha chiamato.', 'After “stavo per”, use the basic form of the verb.'],
      q: `?Stavo per uscire.||I was about to go out./I was going out every day./I have gone out.|stavo per = I was about to.
?Stavo uscendo.||I was going out (in that moment)./I was about to go out./I went out.|stavo + -endo: it was happening.
Scusa, stavo ___ al telefono.|Sorry, I was talking on the phone.|parlando/parlare/parlato|stavo + -ando.
Stavo per ___ .|I was about to call you.|chiamarti/chiamando/chiamato|After stavo per: the basic form.
Che cosa ___ dicendo?|What were you saying?|stavi/stai/eri|tu, in the past → stavi.
Quando sei arrivato, noi ___ mangiando.|When you arrived, we were eating.|stavamo/eravamo/siamo|noi → stavamo.
Stavamo ___ perdere il treno.|We were about to miss the train.|per/a/di|stavamo per + verb.
I bambini stavano ___ .|The children were sleeping.|dormendo/dormire/dormito|-ire → -endo: dormendo.
Il negozio stava ___ chiudere.|The shop was about to close.|per/di/già|stava per + chiudere.
Mentre ___ leggendo, è andata via la luce.|While I was reading, the power went out.|stavo/sto/sono|Past, in that moment: stavo leggendo.`},
    {id: 20, lv: 'Native', t: 'I liked it, it came to me: mi è piaciuto', idea: ['With <b lang="it">piacere</b> the <b>thing</b> does the action, not you: “the film pleased me”.', 'So the past follows the <b>thing</b>, and the helper is always <b lang="it">essere</b>: <span lang="it">Il film mi <b>è piaciuto</b>. La cena mi <b>è piaciuta</b>.</span>', 'Many real Italian phrases work like this: <span lang="it">mi è successo, mi è mancato, mi è venuto in mente</span>.'],
      table: ['il film|mi è piaciuto|I liked it', 'la cena|mi è piaciuta|I liked it', 'i libri|mi sono piaciuti|I liked them', 'le foto|mi sono piaciute|I liked them', 'mia moglie|mi è mancata|I missed her', 'un’idea|mi è venuta|I had an idea'], ex: ['Ti è piaciuta la cena?|Did you like the dinner?', 'Mi sei mancato!|I missed you!', 'Mi è venuta un’idea.|I’ve had an idea.', 'Mi è successa una cosa strana.|A strange thing happened to me.', 'Non mi è venuto in mente.|It didn’t occur to me.', 'Mi è caduto il telefono.|I dropped my phone.'],
      care: ['Ho piaciuto il film.', 'Mi è piaciuto il film.', 'The film pleased me: always “mi è piaciuto”.'],
      q: `Il film mi ___ piaciuto.|I liked the film.|è/ha/ho|The film does it, with essere: è piaciuto.
La cena mi è ___ .|I liked the dinner.|piaciuta/piaciuto/piaciute|la cena → -a.
Le foto mi ___ molto.|I liked the photos a lot.|sono piaciute/hanno piaciuto/è piaciuto|More than one, feminine: sono piaciute.
Mi ___ venuta un’idea.|I’ve had an idea.|è/ha/ho|The idea came to me: è venuta.
Ti è ___ il telefono?|Did you drop your phone?|caduto/caduta/cadere|il telefono → -o.
Mi è ___ una cosa strana.|A strange thing happened to me.|successa/successo/succeduta|una cosa → -a.
Ciao Anna, mi sei ___ !|Hi Anna, I missed you!|mancata/mancato/mancati|Anna is a woman: mancata.
Che cosa ti ___ successo?|What happened to you?|è/ha/sei|Che cosa ti è successo? You will hear it every day.
Non mi è venuto in ___ .|It didn’t occur to me.|mente/mano/idea|The phrase is “venire in mente”.
I tuoi amici mi sono ___ simpatici.|I found your friends nice (at once).|sembrati/sembrato/sembrare|i tuoi amici → -i: mi sono sembrati.`},
    {id: 21, lv: 'Native', t: 'The polite past: “Volevo chiederle…”', idea: ['Italians often use the past to be <b>soft and polite</b>, even when they speak about <b>now</b>.', '<span lang="it">Voglio un caffè</span> sounds hard. <span lang="it"><b>Volevo</b> un caffè</span> sounds kind, like “I was hoping for…”.', 'The video past is also used in easy speech for things you wish were different: <span lang="it">Se lo sapevo, venivo.</span> You will hear it. When you write, use step 22.'],
      table: ['Volevo un’informazione.|polite|I’d like some information', 'Volevo chiederle una cosa.|polite|I wanted to ask you something', 'Cercavo il direttore.|polite|I’m looking for the manager', 'Pensavo di uscire.|soft idea|I was thinking of going out', 'Dovevi vedere!|feeling|You should have seen it!'], ex: ['Buongiorno, volevo un’informazione.|Good morning, I’d like some information.', 'Volevo chiederle se il posto è ancora libero.|I wanted to ask you if the job is still open.', 'Scusi, cercavo il signor Rossi.|Excuse me, I’m looking for Mr Rossi.', 'Pensavo di prendere un giorno di ferie.|I was thinking of taking a day off.', 'Dovevi vedere la sua faccia!|You should have seen his face!'],
      care: ['Voglio chiederle una cosa.', 'Volevo chiederle una cosa.', 'The first is correct grammar, but it sounds hard. In an office or a shop, say “volevo” or “vorrei”.'],
      q: `?Buongiorno, volevo un’informazione.||Good morning, I’d like some information./Good morning, I had some information./Good morning, I don’t want information.|Volevo is polite here. He wants it now.
Buongiorno, ___ chiederle una cosa. (polite)|Good morning, I wanted to ask you something.|volevo/voglio/ho voluto|The polite past: volevo.
Scusi, ___ il signor Rossi. (polite)|Excuse me, I’m looking for Mr Rossi.|cercavo/ho cercato/cercare|The polite past: cercavo.
___ di prendere un giorno di ferie.|I was thinking of taking a day off.|Pensavo/Ho pensare/Penso che|A soft idea: pensavo di.
Dovevi ___ la sua faccia!|You should have seen his face!|vedere/visto/vedevi|dovevi + the basic form.
?Se lo sapevo, venivo.||If I had known, I would have come./I knew it and I came./If I know it, I come.|Easy speech for “se lo avessi saputo, sarei venuto”.
Volevo ___ se il posto è ancora libero.|I wanted to know if the job is still open.|sapere/so/sapevo|volevo + the basic form.
In un negozio: “Buonasera, ___ vedere quella giacca.”|In a shop: “Good evening, I’d like to see that jacket.”|volevo/ho voluto/volere|The polite past: volevo.
Che cosa ___ dirmi?|What did you want to tell me?|volevi/vuoi stato/hai volere|tu → volevi.
Pensavamo ___ andare al lago domenica.|We were thinking of going to the lake on Sunday.|di/a/per|pensare di + verb.`},
    {id: 22, lv: 'Native', t: 'If I had known: regrets and “should have”', idea: ['Now you can speak about what did <b>not</b> happen.', '<b lang="it">Avrei dovuto</b> = I should have. <b lang="it">Avrei potuto</b> = I could have. <b lang="it">Avrei voluto</b> = I would have liked to.', 'With “if”: <span lang="it">Se <b>avessi saputo</b>, <b>sarei venuto</b>.</span> After <b lang="it">se</b> comes <b lang="it">avessi</b> or <b lang="it">fossi</b>. The result has <b lang="it">avrei</b> or <b lang="it">sarei</b>.'],
      table: ['avrei dovuto|I should have|', 'avrei potuto|I could have|', 'avrei voluto|I would have liked to|', 'se avessi saputo|if I had known|', 'se fossi venuto|if I had come|', 'sarei venuto|I would have come|', 'avrei comprato|I would have bought|'], ex: ['Avrei dovuto studiare di più.|I should have studied more.', 'Potevi dirmelo! Avrei cucinato per tutti.|You could have told me! I would have cooked for everyone.', 'Se avessi saputo, sarei venuto prima.|If I had known, I would have come earlier.', 'Se fossi partito alle sei, non avrei perso il treno.|If I had left at six, I wouldn’t have missed the train.', 'Non avrei mai immaginato di vivere in Italia.|I would never have imagined living in Italy.'],
      care: ['Se avrei saputo, sarei venuto.', 'Se avessi saputo, sarei venuto.', 'Never “se avrei”. After “se” use avessi or fossi.'],
      q: `___ dovuto studiare di più.|I should have studied more.|Avrei/Sarei/Avessi|avrei dovuto = I should have.
Se ___ saputo, sarei venuto.|If I had known, I would have come.|avessi/avrei/avevo avuto|After se: avessi.
Se avessi saputo, ___ venuto.|If I had known, I would have come.|sarei/avrei/fossi|venire wants essere: sarei venuto.
Se ___ partito prima, non avrei perso il treno.|If I had left earlier, I wouldn’t have missed the train.|fossi/avessi/sarei|partire wants essere: fossi partito.
Se avessi avuto i soldi, ___ comprato la casa.|If I had had the money, I would have bought the house.|avrei/sarei/avessi|The result: avrei comprato.
Avresti ___ dirmelo!|You could have told me!|potuto/potere/potevi|avresti potuto = you could have.
Non ___ mai immaginato di vivere in Italia.|I would never have imagined living in Italy.|avrei/avessi/sarei|avrei immaginato = I would have imagined.
Se il fornitore ___ chiamato, avremmo cambiato l’ordine.|If the supplier had called, we would have changed the order.|avesse/avrebbe/ha|lui, after se: avesse.
Mia moglie sarebbe ___ volentieri.|My wife would gladly have come.|venuta/venuto/venire|With essere, a woman: venuta.
?Avrei voluto vederti.||I would have liked to see you./I wanted to see you and I did./I want to see you.|avrei voluto = I would have liked to. It did not happen.`},
    {id: 23, lv: 'Native', t: 'The past in books: “andò, disse, nacque”', idea: ['In books, history and fairy tales you meet another past, in <b>one</b> word: <b lang="it">passato remoto</b>. In the south of Italy people also say it every day.', 'In northern Italy people almost never say it. So <b>understand it</b>, but you do not need to speak it.', 'It means the same as the photo past: <b lang="it">andò</b> = <span lang="it">è andato</span>.'],
      table: ['andò|è andato|he went', 'arrivò|è arrivato|he arrived', 'fu|è stato|he was', 'ebbe|ha avuto|he had', 'disse|ha detto|he said', 'fece|ha fatto|he did, made', 'vide|ha visto|he saw', 'nacque|è nato|he was born', 'morì|è morto|he died', 'venne|è venuto|he came'], ex: ['Dante nacque a Firenze nel 1265.|Dante was born in Florence in 1265.', 'Il re disse di no.|The king said no.', 'Cristoforo Colombo arrivò in America nel 1492.|Christopher Columbus arrived in America in 1492.', 'La bambina vide un lupo e scappò.|The little girl saw a wolf and ran away.', 'Vissero felici e contenti.|They lived happily ever after.'],
      care: ['Ieri andai al supermercato. (in the north)', 'Ieri sono andato al supermercato.', 'For your own day, in the north, always use the photo past.'],
      q: `?Dante nacque a Firenze.||Dante was born in Florence./Dante died in Florence./Dante lives in Florence.|nacque = è nato.
?Il re disse di no.||The king said no./The king says no./The king was not there.|disse = ha detto.
?La bambina vide un lupo.||The little girl saw a wolf./The little girl sees a wolf./The little girl had a wolf.|vide = ha visto.
?Arrivò tardi.||He arrived late./I arrive late./He will arrive late.|arrivò, with the accent at the end = è arrivato.
?Fu una grande festa.||It was a big party./It will be a big party./There is a big party.|fu = è stata.
Andò = ___|he went|è andato/ha andato/andava|andò is the book form of è andato.
Fece = ___|he did, he made|ha fatto/è fatto/faceva|fece is the book form of ha fatto.
Ebbe = ___|he had|ha avuto/è avuto/aveva|ebbe is the book form of ha avuto.
Vissero felici e ___ .|They lived happily ever after.|contenti/stanchi/grandi|The last line of every Italian fairy tale.
A Novara, un amico racconta: “Ieri ___ al cinema.”|In Novara, a friend says: “Yesterday I went to the cinema.”|sono andato/andai/andò|In the north people say sono andato.`},
    {id: 24, lv: 'Native', t: 'Tell it like an Italian', idea: ['Italians do not only use correct verbs. They <b>tell</b> a story: they open it, they stop you, they close it.', 'Open: <b lang="it">Allora…</b>, <b lang="it">Senti, non sai cosa mi è successo!</b>', 'In the middle: <b lang="it">a un certo punto</b> (at some point), <b lang="it">e niente…</b> (and so…), <b lang="it">fatto sta che</b> (the fact is that).', 'Close: <b lang="it">Insomma</b>, <b lang="it">alla fine</b>, <b lang="it">per fortuna</b>. And everybody uses these verbs: <b lang="it">me ne sono andato, ce l’ho fatta, ci sono rimasto male</b>.'],
      table: ['Ce l’ho fatta!|I made it!|', 'Non ce l’ho fatta.|I couldn’t manage it.|', 'Me ne sono andato.|I left.|', 'Me la sono cavata.|I got by all right.|', 'Ci sono rimasto male.|I was hurt by it.|', 'Me lo sono dimenticato.|I forgot it.|', 'Ci ho messo un’ora.|It took me an hour.|', 'Non me ne sono accorto.|I didn’t notice.|'], ex: ['Senti, non sai cosa mi è successo ieri!|Listen, you won’t believe what happened to me yesterday!', 'Allora, stavo andando al lavoro, ed ero già in ritardo.|So, I was going to work, and I was already late.', 'A un certo punto mi accorgo che avevo dimenticato le chiavi.|At some point I realise that I had forgotten my keys.', 'E niente, sono dovuto tornare indietro.|And so, I had to go back.', 'Ci ho messo un’ora, ma alla fine ce l’ho fatta.|It took me an hour, but in the end I made it.', 'Insomma, me la sono cavata.|In short, I got by all right.'],
      care: ['Ho andato via perché ero stanco.', 'Me ne sono andato perché ero stanco.', 'Both “sono andato via” and “me ne sono andato” are right. The second sounds very Italian.'],
      q: `?Ce l’ho fatta!||I made it!/I made him do it!/I have it!|farcela = to manage, to make it.
?Me ne sono andato.||I left./I went there./I have two of them.|andarsene = to leave.
?Ci sono rimasto male.||I was hurt by it./I stayed there and was ill./It is bad there.|rimanerci male = to feel hurt.
Alla fine ce l’ho ___ !|In the end I made it!|fatta/fatto/fatti|Always -a in this phrase: ce l’ho fatta.
___ ho messo un’ora.|It took me an hour.|Ci/Mi/Ne|metterci = to take time: ci ho messo.
Non me ne sono ___ .|I didn’t notice.|accorto/accorso/accorgere|accorgersi → accorto.
Senti, non sai cosa mi ___ successo ieri!|Listen, you won’t believe what happened to me yesterday!|è/ha/sta|mi è successo.
A un certo ___ ho visto Luca.|At some point I saw Luca.|punto/momento fa/volta|The phrase is “a un certo punto”.
Il colloquio? Me la sono ___ .|The interview? I got by all right.|cavata/cavato/cavate|cavarsela → me la sono cavata.
Scusa, me ne sono ___ !|Sorry, I forgot about it!|dimenticato/dimentico/dimenticare|me ne sono dimenticato = I forgot about it.`}
  ];
  const NOTE = {Easy: 'You learn: I ate, I worked, I didn’t sleep.', Medium: 'You learn: I went, I got up, never, already.', Hard: 'You learn: I was, I used to, and how to tell your day.', Advanced: 'You learn: I had eaten, I was supposed to, I saw her.', Native: 'You learn: how Italians really speak and tell a story.'};
  const TITLE = 'The past', group = s => `${TITLE} ${s.id}: ${s.t}`, st = () => { if (!state.past || typeof state.past !== 'object') state.past = {}; return state.past; }, isDone = s => !!st()[s.id], LESSON = [20, 21, 22];
  window.pastQuestions = STEPS.flatMap(s => s.q.split('\n').map((l, i) => { const [text, en, opts, why] = l.split('|'); return {text, en, opts: opts.split('/'), why, g: group(s), n: i, step: s.id}; }));
  const nextStep = () => STEPS.find(s => !isDone(s));
  let open = 1;
  window.pastOpen = id => { open = id; if (current === 'paststep') render(); else go('paststep'); window.scrollTo(0, 0); };
  window.pastPractise = id => fqStart(group(STEPS[id - 1]), 'step');
  /* 7 of 10 right at once opens the next step; every step is always free to open. */
  window.pastFinish = (g, right, total) => { const s = STEPS.find(x => group(x) === g); if (!s) return null; const good = right / total >= .7; if (good) st()[s.id] = Math.max(st()[s.id] || 0, right); return {step: s, good, next: STEPS[s.id]}; };
  /* A hyphen that does not break the line: -ato, -ito */
  const h = t => esc(t).replace(/(^|[\s(“])-(?=[a-z])/g, '$1\u2011');
  const line = x => { const [it, en] = x.split('|'); return `<li><b lang="it">${esc(it)}</b> ${audioBtn(it)}<span>${esc(en)}</span></li>`; };
  VIEWS.past8 = () => {
    const full = `<h2 class="j-h">Now try real conversations</h2><div class="pa-list">${LESSON.map(id => `<button onclick="openChallengeLesson(${id})"><i>A2</i><b>${esc({20: 'Passato prossimo, with a conversation', 21: 'Imperfetto, with a conversation', 22: 'Both together'}[id])}</b></button>`).join('')}</div>`;
    const n = nextStep(), did = STEPS.filter(isDone).length, tick = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    return `<section class="l-hero mw-hero"><p role="heading" aria-level="1">The past, step by step</p><h2${n && n.t.length > 22 ? ' class="is-long"' : ''}>${n ? esc(n.t) : 'You know the past!'}</h2><div class="l-tino" data-tino="${n ? 'wave idle' : 'flip eat idle'}"><span class="t-shade"></span></div><button class="l-go" onclick="${n ? `pastOpen(${n.id})` : `fqStart('The past')`}">${n ? did ? `Continue: step ${n.id}` : 'Start with step 1' : 'Repeat all steps'}</button></section>
      ${['Easy', 'Medium', 'Hard', '', 'Advanced', 'Native'].map(lv => !lv ? full : `<h2 class="j-h">${lv}</h2>${NOTE[lv] ? `<p class="pa-note">${NOTE[lv]}</p>` : ''}<div class="pa-list">${STEPS.filter(s => s.lv === lv).map(s => `<button onclick="pastOpen(${s.id})" class="${isDone(s) ? 'is-done' : s === n ? 'is-next' : ''}"><i>${isDone(s) ? tick + '<span class="sr-only">done</span>' : s.id}</i><b>${h(s.t)}</b></button>`).join('')}</div>`).join('')}
      `;
  };
  VIEWS.paststep = () => {
    const s = STEPS[open - 1];
    return `<div class="pa"><section class="card mu"><p class="pa-lv pa-${s.lv.toLowerCase()}">Step ${s.id} of ${STEPS.length} · ${s.lv}</p><h1>${h(s.t)}</h1>${s.idea.map(p => `<p>${p}</p>`).join('')}
        ${s.box ? `<div class="pa-box" data-plain>${s.box.map(([a, b]) => `<div><b>${esc(a)}</b><small>${esc(b)}</small></div>`).join('')}</div>` : ''}
        ${s.table ? `<table class="pa-table" data-plain><tbody>${s.table.map(r => { const [a, b, c] = r.split('|'); return `<tr><td lang="it">${esc(a)}</td><td class="pa-b">${h(b)}</td>${c ? `<td>${h(c)}</td>` : ''}</tr>`; }).join('')}</tbody></table>` : ''}</section>
      <section class="card mu"><h2>${s.id === 14 || s.id === 24 ? 'The story' : 'Examples'}</h2><p>Listen and repeat each one.</p><ul>${s.ex.map(line).join('')}</ul></section>
      <section class="card mu"><h2>Be careful</h2><p class="pa-no" lang="it" data-plain><span class="sr-only">Wrong: </span>${esc(s.care[0])}</p><p class="pa-yes" lang="it" data-plain><span class="sr-only">Right: </span>${esc(s.care[1])} ${audioBtn(s.care[1])}</p><p>${h(s.care[2])}</p></section>
      ${s.id === 14 || s.id === 24 ? `<section class="card mu"><h2>Your turn</h2><p>${s.id === 14 ? 'Write four sentences about your day yesterday.' : 'Tell something funny or strange that happened to you. Start with “Senti, non sai cosa mi è successo!”'} The Sentence coach checks them.</p><button class="pa-second" onclick="go('coach')">Open the Sentence coach</button></section>` : ''}
      <button class="mu-go" onclick="pastPractise(${s.id})">Practise: 10 questions</button><button class="pa-second" onclick="go('past8')">All steps</button></div>`;
  };
  PAGES.push({id: 'past8', label: 'The past', icon: ''}, {id: 'paststep', label: 'The past', icon: ''});

  /* ---------- Doors ---------- */
  const door = text => `<button class="mw-door pa-door" onclick="go('past8')"><img src="./tino/icons/book.webp" alt="" width="64" height="64"><span><b>The past, step by step</b><small>${text}</small></span></button>`;
  const status = () => { const did = STEPS.filter(isDone).length; return did === STEPS.length ? 'All steps done' : did ? `${did} of ${STEPS.length} steps done` : 'From very easy to native. Start with step 1'; };
  /* The first page of the three A2 lessons: the steps come first, the long rule is folded. */
  const course = VIEWS.course5;
  VIEWS.course5 = () => {
    const html = course(); if (!LESSON.includes(courseId) || (state.lessonRuns?.[courseId]?.step || 0) > 0 || !html.includes('<h3>In Italiano</h3>')) return html;
    const box = document.createElement('div'); box.innerHTML = html; const card = box.querySelector('.lp-card'), h = [...card.querySelectorAll('h3')].find(x => x.textContent === 'In Italiano'); if (!h) return html;
    const fold = document.createElement('details'); fold.className = 'pa-fold'; fold.innerHTML = '<summary>Read the whole rule</summary>'; let n = h; const list = []; while (n) { list.push(n); n = n.nextSibling; } fold.append(...list); card.append(fold); card.insertAdjacentHTML('beforebegin', door(status())); return box.innerHTML;
  };
  const grammar = VIEWS.grammar7; if (grammar) VIEWS.grammar7 = () => { const html = grammar(), at = html.indexOf('<div class="l-boxes">'); return at < 0 ? door(status()) + html : html.slice(0, at) + door(status()) + html.slice(at); };
  window.pastData = {STEPS, group, isDone};
})();
