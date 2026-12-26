'use strict';

/* Farm words, mainly for tomato work: plant, ripeness, places, tools, jobs, problems, safety, pay and what people say. Uses wordBook from gym-words.js. */
wordBook({
  prefix: 'fw', scope: 'farm', page: 'farmwords', quiz: 'farmquiz', data: 'farmData', title: 'Farm words', quizTitle: 'Farm quiz', intro: 'In campagna', from: 'mostly for work with tomatoes.', src: 'Farm words', find: 'Find a farm word', holder: 'crate, twine, maturo', place: 'Farm work', talks: 'Farm conversations', detail: 'Farm', ask: 'On the farm',
  parts: [
    {id: 'plant', title: 'The tomato plant', note: 'One is <b lang="it">il pomodoro</b>, many are <b lang="it">i pomodori</b>.', groups: [
      ['Parts of the plant', `
la pianta|plant|Questa pianta è alta.|This plant is tall.
il seme|seed (many: i semi)|Il seme è molto piccolo.|The seed is very small.
la piantina|seedling, young plant|Metti la piantina nel buco.|Put the seedling in the hole.
la radice|root|Non rompere la radice.|Don’t break the root.
il fusto|stem|Lega il fusto, ma non stretto.|Tie the stem, but not tightly.
il ramo|branch|Questo ramo è rotto.|This branch is broken.
la foglia|leaf (many: le foglie)|Togli le foglie gialle.|Take off the yellow leaves.
la femminella|side shoot, sucker|Le femminelle si tolgono con le mani.|You remove the side shoots by hand.
il fiore|flower|Il fiore del pomodoro è giallo.|The tomato flower is yellow.
il grappolo|truss, bunch|Taglia tutto il grappolo.|Cut the whole bunch.
il frutto|fruit|Ogni frutto va controllato.|Every fruit must be checked.
il picciolo|stalk of the fruit|Lascia il picciolo attaccato.|Leave the stalk on.
la cima|top of the plant|La cima arriva al filo.|The top reaches the wire.
la buccia|skin of the fruit|La buccia è sottile.|The skin is thin.`],
      ['Kinds of tomato', `
il ciliegino|cherry tomato|Il ciliegino si raccoglie piano.|Cherry tomatoes are picked gently.
il datterino|small, long and sweet tomato|Il datterino è molto dolce.|The datterino is very sweet.
il San Marzano|long tomato for sauce|Il San Marzano è per la salsa.|The San Marzano is for sauce.
il cuore di bue|beefsteak tomato (“ox heart”)|Il cuore di bue è grande.|The beefsteak tomato is big.
il pomodoro a grappolo|vine tomato|Il pomodoro a grappolo si vende con il ramo.|Vine tomatoes are sold on the stem.
il pomodoro da insalata|salad tomato|Il pomodoro da insalata è un po’ verde.|The salad tomato is a bit green.`],
      ['Ripe or not?', `
maturo|ripe (many: maturi)|Raccogli solo quelli maturi.|Pick only the ripe ones.
acerbo|unripe (many: acerbi)|Questo è ancora acerbo.|This one is still unripe.
troppo maturo|overripe|È troppo maturo, si rompe.|It’s overripe, it breaks.
marcio|rotten (many: marci)|Butta quelli marci.|Throw away the rotten ones.
ammaccato|bruised|Quello ammaccato va a parte.|The bruised one goes to one side.
spaccato|split, cracked|È spaccato per la troppa acqua.|It split from too much water.
sodo|firm|Un pomodoro sodo dura di più.|A firm tomato lasts longer.
morbido|soft|È troppo morbido, lascialo.|It’s too soft, leave it.
la prima scelta|top quality|Questa cassetta è di prima scelta.|This crate is top quality.
lo scarto|waste, rejects|Lo scarto va nel secchio.|The rejects go in the bucket.`]]},
    {id: 'places', title: 'Places and tools', note: 'Ask with one short question: <i lang="it">Dov’è la carriola?</i>', groups: [
      ['Where you work', `
la serra|greenhouse|Oggi lavoriamo in serra.|Today we work in the greenhouse.
il campo|field|Il campo è dietro la casa.|The field is behind the house.
la fila|row|Comincia da questa fila.|Start from this row.
il terreno|soil, ground|Il terreno è secco.|The soil is dry.
il solco|furrow|L’acqua passa nel solco.|The water runs in the furrow.
il vivaio|plant nursery|Le piantine arrivano dal vivaio.|The seedlings come from the nursery.
il capannone|shed, big warehouse|Porta le cassette nel capannone.|Take the crates to the shed.
la cella frigorifera|cold room|Chiudi bene la cella frigorifera.|Close the cold room properly.
l’ombra|shade|Fai la pausa all’ombra.|Take your break in the shade.`],
      ['Tools', `
la cassetta|crate|Riempi la cassetta, ma non troppo.|Fill the crate, but not too much.
il secchio|bucket|Il secchio è pieno.|The bucket is full.
la carriola|wheelbarrow|Prendi la carriola.|Get the wheelbarrow.
il carrello|trolley|Il carrello passa tra le file.|The trolley goes between the rows.
le forbici|scissors, pruning shears|Le forbici devono essere pulite.|The shears must be clean.
il coltello|knife|Attento, il coltello taglia molto.|Careful, the knife is very sharp.
la zappa|hoe|Con la zappa tolgo le erbacce.|I remove weeds with the hoe.
la vanga|spade|La vanga è nel capannone.|The spade is in the shed.
il rastrello|rake|Usa il rastrello per le foglie.|Use the rake for the leaves.
la pala|shovel|Mi serve una pala.|I need a shovel.
lo spago|twine, string|Lega la pianta con lo spago.|Tie the plant with the twine.
il filo|wire, line|Il filo tiene le piante dritte.|The wire keeps the plants straight.
le clip|plant clips|Metti le clip sotto la foglia.|Put the clips under the leaf.
il tutore|plant stake|Ogni pianta ha il suo tutore.|Every plant has its stake.
la scala|ladder|Tieni ferma la scala.|Hold the ladder still.
il bancale|pallet|Metti le cassette sul bancale.|Put the crates on the pallet.
la bilancia|scales|Passa prima dalla bilancia.|Go to the scales first.
l’etichetta|label|Ogni cassetta ha l’etichetta.|Every crate has a label.`],
      ['Water and machines', `
il tubo|hose, pipe|Il tubo perde acqua.|The hose is leaking.
il rubinetto|tap|Chiudi il rubinetto.|Turn off the tap.
l’impianto a goccia|drip irrigation|L’impianto a goccia parte alle sei.|The drip irrigation starts at six.
la pompa|pump|La pompa non funziona.|The pump isn’t working.
il trattore|tractor|Non stare dietro al trattore.|Don’t stand behind the tractor.
il rimorchio|trailer|Carica tutto sul rimorchio.|Load everything on the trailer.
il telo|plastic sheet, cover|Copri le piante con il telo.|Cover the plants with the sheet.
il muletto|forklift|Il muletto porta i bancali.|The forklift moves the pallets.`]]},
    {id: 'jobs', title: 'Daily jobs', note: 'The boss often says the plain verb or the short command: <i lang="it">Oggi raccogliere!</i> or <i lang="it">Raccogli!</i>', groups: [
      ['Growing the plants', `
seminare|to sow seeds|In serra si semina a febbraio.|In the greenhouse you sow in February.
trapiantare|to plant out seedlings|Oggi trapiantiamo mille piantine.|Today we plant out a thousand seedlings.
annaffiare|to water|Annaffia la mattina presto.|Water early in the morning.
concimare|to fertilise|Domani dobbiamo concimare.|Tomorrow we have to fertilise.
legare|to tie|Lega le piante al filo.|Tie the plants to the wire.
sfemminellare|to remove side shoots|Sfemminelliamo una volta a settimana.|We remove the side shoots once a week.
sfogliare|to take off leaves|Bisogna sfogliare in basso.|You have to take the leaves off at the bottom.
cimare|to cut the top|A fine stagione si cima la pianta.|At the end of the season you cut the top of the plant.
zappare|to hoe|Zappo tra le file.|I hoe between the rows.
togliere le erbacce|to weed|Oggi togliamo le erbacce.|Today we’re weeding.
aprire la serra|to open the greenhouse for air|Apri la serra, fa caldo.|Open the greenhouse, it’s hot.`],
      ['Harvest and packing', `
raccogliere|to pick, to harvest|Raccogliamo dalle sei a mezzogiorno.|We pick from six to midday.
staccare|to detach, to pick off|Stacca il pomodoro senza tirare.|Take the tomato off without pulling.
scegliere|to sort, to choose|Scegli i pomodori per colore.|Sort the tomatoes by colour.
pulire|to clean|Pulisci bene le cassette.|Clean the crates well.
pesare|to weigh|Peso ogni cassetta.|I weigh every crate.
riempire|to fill|Riempi prima queste.|Fill these first.
svuotare|to empty|Svuota il secchio piano.|Empty the bucket gently.
impilare|to stack|Non impilare più di otto cassette.|Don’t stack more than eight crates.
caricare|to load|Carichiamo il camion alle due.|We load the truck at two.
scaricare|to unload|Mi aiuti a scaricare?|Will you help me unload?
contare|to count|Conta le cassette, per favore.|Count the crates, please.`],
      ['How much?', `
il chilo|kilo|Una cassetta pesa dieci chili.|A crate weighs ten kilos.
il quintale|100 kilos|Abbiamo raccolto due quintali.|We’ve picked 200 kilos.
la tonnellata|ton, 1,000 kilos|Il camion porta dieci tonnellate.|The truck carries ten tons.
l’ettaro|hectare|Il campo è di due ettari.|The field is two hectares.
mezzo|half (mezza cassetta = half a crate)|Manca mezza cassetta.|Half a crate is missing.`]]},
    {id: 'problems', title: 'Problems and safety', note: 'Learn this group first. In an emergency in Italy, call <b>112</b>.', groups: [
      ['Plant problems', `
l’erbaccia|weed (many: le erbacce)|Ci sono troppe erbacce.|There are too many weeds.
l’insetto|insect|C’è un insetto sotto la foglia.|There’s an insect under the leaf.
gli afidi|aphids|Gli afidi sono piccoli e verdi.|Aphids are small and green.
la mosca bianca|whitefly|La mosca bianca sta in serra.|Whitefly lives in greenhouses.
il ragnetto rosso|red spider mite|Il ragnetto rosso ama il caldo.|The red spider mite loves heat.
la lumaca|snail, slug|Le lumache escono di notte.|Snails come out at night.
la peronospora|blight (a plant disease)|La peronospora fa macchie scure.|Blight makes dark spots.
la muffa|mould|Qui c’è la muffa.|There’s mould here.
la macchia|spot, stain|Vedo una macchia sulla foglia.|I can see a spot on the leaf.
malato|sick (la pianta è malata)|Questa pianta è malata.|This plant is sick.
secco|dry|Questa fila è secca.|This row is dry.
la grandine|hail|La grandine rovina tutto.|Hail ruins everything.
il gelo|frost|Il gelo brucia le piantine.|Frost burns the seedlings.`],
      ['Protect yourself', `
i guanti|gloves|Metti sempre i guanti.|Always wear gloves.
gli stivali|boots|Servono gli stivali, c’è fango.|You need boots, it’s muddy.
il cappello|hat|Metti il cappello, il sole è forte.|Put your hat on, the sun is strong.
la mascherina|mask|Metti la mascherina per la polvere.|Wear a mask for the dust.
gli occhiali protettivi|safety glasses|Dove sono gli occhiali protettivi?|Where are the safety glasses?
la tuta|overalls|La tuta è nell’armadietto.|The overalls are in the locker.
la crema solare|sun cream|Mi metto la crema solare.|I put on sun cream.
la borraccia|water bottle|Porta sempre la borraccia.|Always bring your water bottle.
il pronto soccorso|first aid; emergency room|Dov’è la cassetta del pronto soccorso?|Where is the first-aid box?
il prodotto chimico|chemical|Non toccare i prodotti chimici.|Don’t touch the chemicals.
il trattamento|spraying of plants|Dopo il trattamento non si entra.|After spraying nobody goes in.`],
      ['Danger and help', `
Attento!|Careful! (to a woman: Attenta!)
Fermo!|Stop! Don’t move!
Non toccare!|Don’t touch!
Vietato entrare|No entry
Aiuto!|Help!
Mi sono tagliato.|I’ve cut myself. (a woman: tagliata)
Mi gira la testa.|I feel dizzy.
Mi sento male.|I feel ill.
Fa troppo caldo, devo bere.|It’s too hot, I need to drink.
Mi è andato il prodotto negli occhi.|I got the chemical in my eyes.
Mi bruciano gli occhi.|My eyes are burning.
Chiama un’ambulanza!|Call an ambulance!`]]},
    {id: 'pay', title: 'Contract and pay', note: 'Keep a copy of every paper, and write down your hours each day.', groups: [
      ['Contract and hours', `
il contratto|contract|Vorrei una copia del contratto.|I’d like a copy of the contract.
in regola|legal, with a proper contract|Lavoro in regola.|I work with a proper contract.
il bracciante|farm worker|Lavoro come bracciante agricolo.|I work as a farm worker.
stagionale|seasonal|È un lavoro stagionale.|It’s seasonal work.
il caposquadra|team leader|Il caposquadra ci dice cosa fare.|The team leader tells us what to do.
l’orario|working hours|Qual è l’orario?|What are the working hours?
il turno|shift|Il mio turno comincia alle sei.|My shift starts at six.
la pausa|break|La pausa è alle dieci.|The break is at ten.
la giornata|day of work|Questo mese ho fatto venti giornate.|This month I worked twenty days.
il giorno di riposo|day off|Domenica è il giorno di riposo.|Sunday is the day off.
la visita medica|medical check|Prima di cominciare c’è la visita medica.|Before you start there’s a medical check.
il corso di sicurezza|safety course|Devo fare il corso di sicurezza.|I have to do the safety course.`],
      ['Money', `
la paga|pay|Quant’è la paga?|How much is the pay?
all’ora|per hour|Quanto si prende all’ora?|How much do you get per hour?
la busta paga|payslip|Non ho ricevuto la busta paga.|I haven’t received my payslip.
il lordo|before tax|Questo è il lordo.|This is the amount before tax.
il netto|after tax|Quant’è il netto?|How much is it after tax?
gli straordinari|overtime|Gli straordinari sono pagati?|Is overtime paid?
il bonifico|bank transfer|Mi pagano con il bonifico.|They pay me by bank transfer.
l’acconto|advance payment|Posso avere un acconto?|Can I have an advance?`]]},
    {id: 'talk', title: 'What people say', note: 'With the boss, use <b lang="it">Lei</b> until he says <i lang="it">diamoci del tu</i>.', groups: [
      ['The boss says', `
Comincia da qui.|Start from here.
Solo quelli rossi!|Only the red ones!
Lascia quelli verdi.|Leave the green ones.
Fai piano, sono delicati.|Be gentle, they’re delicate.
Non schiacciarli!|Don’t squash them!
Riempi la cassetta fino a qui.|Fill the crate up to here.
Finisci questa fila, poi vieni.|Finish this row, then come.
Guarda come faccio io.|Watch how I do it.
Più veloce, per favore.|Faster, please.
Facciamo una pausa.|Let’s take a break.
Domani si comincia alle sei.|Tomorrow we start at six.
Bravo, bel lavoro!|Well done, good job!`],
      ['You say', `
Da dove comincio?|Where do I start?
Così va bene?|Is it OK like this?
Questo è maturo?|Is this one ripe?
Dove metto le cassette?|Where do I put the crates?
Ho finito questa fila.|I’ve finished this row.
Cosa faccio adesso?|What do I do now?
Mi fa vedere, per favore?|Can you show me, please?
Non ho capito, può ripetere?|I didn’t understand, can you repeat?
Mi servono altre cassette.|I need more crates.
Questa pianta è malata, guardi.|This plant is sick, look.
Posso bere un po’ d’acqua?|Can I drink some water?
A che ora finiamo?|What time do we finish?
A che ora comincio domani?|What time do I start tomorrow?`]]}
  ]
});
