'use strict';

/* Home, supermarket and doctor words. Uses wordBook from gym-words.js; pictures come from pictures.js. */
wordBook({
  prefix: 'hm', scope: 'home', page: 'homewords', quiz: 'homequiz', data: 'homeData', title: 'Home words', quizTitle: 'Home quiz', intro: 'A casa', from: 'for every room.', src: 'Home words', find: 'Find a home word', holder: 'pillow, fridge, forno', place: 'Home', talks: 'Home conversations', detail: 'Home', ask: 'At home',
  parts: [
    {id: 'rooms', title: 'Rooms and furniture', note: 'For rooms say <b lang="it">in</b> without the article: <i lang="it">Sono in cucina.</i>', groups: [
      ['Rooms', `
la casa|house, home|La mia casa è piccola.|My house is small.
l’appartamento|flat, apartment|L’appartamento è al secondo piano.|The flat is on the second floor.
la cucina|kitchen|Mangiamo in cucina.|We eat in the kitchen.
il soggiorno|living room|La TV è in soggiorno.|The TV is in the living room.
la camera da letto|bedroom|La camera da letto è fredda.|The bedroom is cold.
il bagno|bathroom|Il bagno è occupato.|The bathroom is busy.
il corridoio|hallway|Lascia le scarpe nel corridoio.|Leave your shoes in the hallway.
il balcone|balcony|Stendo i panni sul balcone.|I hang the washing on the balcony.
la cantina|cellar|Le bici sono in cantina.|The bikes are in the cellar.
il giardino|garden|I bambini sono in giardino.|The children are in the garden.
le scale|stairs|L’ascensore è rotto, prendo le scale.|The lift is broken, I’ll take the stairs.
l’ascensore|lift, elevator|L’ascensore arriva.|The lift is coming.`],
      ['Parts of the house', `
la porta|door|Chiudi la porta!|Close the door!
la finestra|window|Apri la finestra, per favore.|Open the window, please.
il muro|wall|Il muro è bianco.|The wall is white.
il pavimento|floor|Il pavimento è bagnato.|The floor is wet.
il soffitto|ceiling|C’è una macchia sul soffitto.|There’s a stain on the ceiling.
il tetto|roof|Il tetto perde acqua.|The roof is leaking.
la chiave|key|Ho perso la chiave di casa.|I’ve lost my house key.
il campanello|doorbell|Suona il campanello.|Ring the doorbell.
il termosifone|radiator|Il termosifone è freddo.|The radiator is cold.
la caldaia|boiler|La caldaia fa rumore.|The boiler is making a noise.
la luce|light|Spegni la luce.|Turn off the light.`],
      ['Furniture', `
il tavolo|table|Il piatto è sul tavolo.|The plate is on the table.
la sedia|chair|Prendi una sedia.|Take a chair.
il divano|sofa|Dormo sul divano.|I sleep on the sofa.
il letto|bed|Faccio il letto ogni mattina.|I make the bed every morning.
l’armadio|wardrobe|Metti la giacca nell’armadio.|Put your jacket in the wardrobe.
il cassetto|drawer|Le forchette sono nel cassetto.|The forks are in the drawer.
lo scaffale|shelf|I libri sono sullo scaffale.|The books are on the shelf.
la lampada|lamp|Accendi la lampada.|Turn on the lamp.
lo specchio|mirror|Lo specchio è in bagno.|The mirror is in the bathroom.
la tenda|curtain|Chiudi le tende.|Close the curtains.
il tappeto|rug|Il tappeto è nuovo.|The rug is new.
la televisione|television|Abbassa la televisione.|Turn the television down.`]]},
    {id: 'kitchen', title: 'Kitchen', note: 'To set the table is <b lang="it">apparecchiare</b>. To clear it is <b lang="it">sparecchiare</b>.', groups: [
      ['Machines', `
il frigorifero|fridge (people say: il frigo)|Il latte è nel frigorifero.|The milk is in the fridge.
il congelatore|freezer|Metti il pesce nel congelatore.|Put the fish in the freezer.
il forno|oven|La pizza è nel forno.|The pizza is in the oven.
il fornello|hob, burner|Spegni il fornello!|Turn off the hob!
il microonde|microwave|Lo scaldo nel microonde.|I’ll heat it in the microwave.
la lavastoviglie|dishwasher|La lavastoviglie è piena.|The dishwasher is full.
il bollitore|kettle|L’acqua è nel bollitore.|The water is in the kettle.
la moka|coffee pot|Preparo la moka.|I’ll make coffee in the moka.
il lavandino|sink|I piatti sono nel lavandino.|The dishes are in the sink.`],
      ['On the table', `
il piatto|plate|Mi passi il piatto?|Can you pass me the plate?
il bicchiere|glass|Un bicchiere d’acqua, grazie.|A glass of water, please.
la tazza|cup, mug|La tazza è calda.|The cup is hot.
la forchetta|fork|Manca una forchetta.|There’s a fork missing.
il coltello|knife|Il coltello non taglia.|The knife doesn’t cut.
il cucchiaio|spoon|Mangio la zuppa con il cucchiaio.|I eat soup with a spoon.
la ciotola|bowl|Metti l’insalata nella ciotola.|Put the salad in the bowl.
la bottiglia|bottle|Apri la bottiglia.|Open the bottle.
il tovagliolo|napkin|Prendi un tovagliolo.|Take a napkin.
la pentola|pot|L’acqua bolle nella pentola.|The water is boiling in the pot.
la padella|frying pan|Cuocio le uova nella padella.|I cook the eggs in the frying pan.
il coperchio|lid|Metti il coperchio.|Put the lid on.`]]},
    {id: 'bath', title: 'Bathroom, bed and cleaning', note: 'Hot water is <b lang="it">acqua calda</b>. Careful: <b lang="it">caldo</b> means hot, not cold.', groups: [
      ['Bathroom and bed', `
la doccia|shower|Faccio la doccia.|I’m having a shower.
la vasca|bathtub|La vasca è piena.|The bathtub is full.
il water|toilet|Il water è bloccato.|The toilet is blocked.
la carta igienica|toilet paper|È finita la carta igienica.|The toilet paper has run out.
il sapone|soap|Lavati le mani con il sapone.|Wash your hands with soap.
lo spazzolino|toothbrush|Dov’è il mio spazzolino?|Where is my toothbrush?
il dentifricio|toothpaste|Compra il dentifricio.|Buy toothpaste.
l’asciugamano|towel|L’asciugamano è pulito.|The towel is clean.
il cuscino|pillow|Mi serve un altro cuscino.|I need another pillow.
la coperta|blanket|Ho freddo, prendo una coperta.|I’m cold, I’ll get a blanket.
il lenzuolo|sheet (many: le lenzuola)|Cambio le lenzuola.|I change the sheets.`],
      ['Cleaning', `
la lavatrice|washing machine|La lavatrice ha finito.|The washing machine has finished.
il detersivo|detergent|Metti poco detersivo.|Use a little detergent.
i panni|laundry, clothes|I panni sono asciutti.|The clothes are dry.
il ferro da stiro|iron|Il ferro da stiro è caldo.|The iron is hot.
la scopa|broom|Dov’è la scopa?|Where is the broom?
lo straccio|cloth|Pulisci con lo straccio.|Clean it with the cloth.
la spazzatura|rubbish|Porta giù la spazzatura.|Take the rubbish down.
la raccolta differenziata|recycling|Qui si fa la raccolta differenziata.|Here you have to separate your rubbish.`]]},
    {id: 'chores', title: 'Housework and phrases', short: 'What people say', note: 'At home people use <b lang="it">tu</b> and short commands.', groups: [
      ['What you do', `
cucinare|to cook|Stasera cucino io.|Tonight I’m cooking.
apparecchiare|to set the table|Apparecchi tu?|Will you set the table?
lavare i piatti|to wash the dishes|Lavo i piatti dopo cena.|I wash the dishes after dinner.
fare il bucato|to do the laundry|Faccio il bucato la domenica.|I do the laundry on Sundays.
stendere|to hang out washing|Stendi i panni fuori.|Hang the clothes outside.
stirare|to iron|Devo stirare la camicia.|I have to iron the shirt.
passare l’aspirapolvere|to vacuum|Passo l’aspirapolvere una volta a settimana.|I vacuum once a week.
accendere|to turn on|Accendi il riscaldamento.|Turn the heating on.
spegnere|to turn off|Spegni la TV.|Turn the TV off.
svegliarsi|to wake up|Mi sveglio alle sei.|I wake up at six.
addormentarsi|to fall asleep|Mi addormento tardi.|I fall asleep late.`],
      ['What you say', `
Sono a casa!|I’m home!
C’è qualcuno?|Is anybody there?
Entra, accomodati!|Come in, make yourself at home!
Dove hai messo le chiavi?|Where did you put the keys?
È pronto!|Dinner is ready!
Mi dai una mano?|Can you give me a hand?
Abbassa il volume!|Turn the volume down!
Fa freddo qui.|It’s cold in here.
Non c’è acqua calda.|There’s no hot water.
È andata via la luce.|The power has gone out.
Buonanotte, a domani.|Good night, see you tomorrow.`]]}
  ]
});

wordBook({
  prefix: 'sm', scope: 'market', page: 'marketwords', quiz: 'marketquiz', data: 'marketData', title: 'Supermarket and food', quizTitle: 'Food quiz', intro: 'Al supermercato', from: 'from fruit to the till.', src: 'Food words', find: 'Find a food word', holder: 'chicken, onion, scontrino', place: 'Supermarket', talks: 'Supermarket conversations', detail: 'Food', ask: 'At the supermarket',
  parts: [
    {id: 'fresh', title: 'Fruit and vegetables', note: 'In many shops you wear the plastic glove, weigh the fruit yourself and stick on the label.', groups: [
      ['Fruit', `
la mela|apple|Un chilo di mele, per favore.|A kilo of apples, please.
la banana|banana|Le banane sono mature.|The bananas are ripe.
l’arancia|orange|Spremo un’arancia.|I squeeze an orange.
il limone|lemon|Metto il limone sul pesce.|I put lemon on the fish.
la pera|pear|Questa pera è dolce.|This pear is sweet.
la pesca|peach|Le pesche si mangiano d’estate.|You eat peaches in summer.
l’uva|grapes|L’uva bianca costa meno.|White grapes cost less.
la fragola|strawberry|Le fragole sono finite.|There are no strawberries left.
la ciliegia|cherry|Le ciliegie sono care.|Cherries are expensive.
l’anguria|watermelon|Prendiamo mezza anguria.|Let’s take half a watermelon.
il melone|melon|Il melone è profumato.|The melon smells good.
l’ananas|pineapple|L’ananas è in scatola.|The pineapple is tinned.`],
      ['Vegetables', `
il pomodoro|tomato|I pomodori sono in offerta.|Tomatoes are on offer.
la patata|potato|Compro due chili di patate.|I buy two kilos of potatoes.
la cipolla|onion|La cipolla mi fa piangere.|Onions make me cry.
l’aglio|garlic|Uno spicchio d’aglio basta.|One clove of garlic is enough.
la carota|carrot|Taglia le carote.|Cut the carrots.
il peperone|pepper|Il peperone rosso è dolce.|The red pepper is sweet.
il peperoncino|chilli|Ti piace il peperoncino?|Do you like chilli?
la melanzana|aubergine, eggplant|La melanzana è viola.|The aubergine is purple.
la zucchina|courgette, zucchini|Faccio la pasta con le zucchine.|I make pasta with courgettes.
il cetriolo|cucumber|Metti il cetriolo nell’insalata.|Put cucumber in the salad.
l’insalata|salad, lettuce|Lava bene l’insalata.|Wash the salad well.
i broccoli|broccoli|I broccoli fanno bene.|Broccoli is good for you.
i piselli|peas|I piselli sono surgelati.|The peas are frozen.
i funghi|mushrooms|Un risotto ai funghi.|A mushroom risotto.`]]},
    {id: 'food', title: 'Meat, dairy and basics', note: 'At the counter, ask by weight: <b lang="it">un etto</b> is 100 grams. <i lang="it">Due etti di formaggio.</i>', groups: [
      ['Meat, fish and eggs', `
la carne|meat|Non mangio carne.|I don’t eat meat.
il pollo|chicken|Vorrei un petto di pollo.|I’d like a chicken breast.
il manzo|beef|Il manzo costa di più.|Beef costs more.
il maiale|pork|C’è maiale in questo prodotto?|Is there pork in this product?
l’agnello|lamb|A Pasqua si mangia l’agnello.|At Easter people eat lamb.
il pesce|fish|Il pesce è fresco?|Is the fish fresh?
il tonno|tuna|Prendo due scatole di tonno.|I’ll take two tins of tuna.
i gamberetti|prawns, shrimps|I gamberetti sono surgelati.|The prawns are frozen.
l’uovo|egg (many: le uova)|Mi servono sei uova.|I need six eggs.`],
      ['Dairy and bread', `
il latte|milk|Un litro di latte.|A litre of milk.
il formaggio|cheese|Due etti di formaggio, grazie.|200 grams of cheese, please.
lo yogurt|yoghurt|Lo yogurt scade domani.|The yoghurt expires tomorrow.
il burro|butter|Il burro è nel frigo.|The butter is in the fridge.
la mozzarella|mozzarella|La mozzarella è per la pizza.|The mozzarella is for the pizza.
il pane|bread|Il pane è fresco di oggi.|The bread is fresh today.
il biscotto|biscuit, cookie|Mangio due biscotti con il latte.|I eat two biscuits with milk.`],
      ['Basics', `
la pasta|pasta|Butto la pasta?|Shall I put the pasta on?
il riso|rice|Il riso è nella corsia quattro.|The rice is in aisle four.
la farina|flour|Mi serve la farina per il pane.|I need flour for the bread.
i ceci|chickpeas|I ceci sono in scatola.|The chickpeas are tinned.
le lenticchie|lentils|Cuocio le lenticchie per mezz’ora.|I cook the lentils for half an hour.
i fagioli|beans|I fagioli sono vicino al riso.|The beans are near the rice.
l’olio|oil|L’olio d’oliva è caro.|Olive oil is expensive.
l’aceto|vinegar|Olio e aceto sull’insalata.|Oil and vinegar on the salad.
il sale|salt|Manca il sale.|It needs salt.
il pepe|black pepper|Vuoi un po’ di pepe?|Would you like some pepper?
lo zucchero|sugar|Il caffè senza zucchero, grazie.|Coffee without sugar, please.
il miele|honey|Metto il miele nel tè.|I put honey in my tea.`],
      ['Drinks', `
l’acqua|water|Naturale o frizzante?|Still or sparkling?
il caffè|coffee|Il caffè è finito.|We’re out of coffee.
il tè|tea|Bevo il tè con il latte.|I drink tea with milk.
il succo|juice|Il succo è senza zucchero.|The juice has no sugar.
la birra|beer|La birra è in frigo.|The beer is in the fridge.
il vino|wine|Il vino rosso è in offerta.|The red wine is on offer.`]]},
    {id: 'shop', title: 'In the shop', note: 'Bring a bag, or ask for one at the till: <i lang="it">Mi dà un sacchetto?</i>', groups: [
      ['Around the shop', `
il carrello|trolley|Serve una moneta per il carrello.|You need a coin for the trolley.
il cestino|basket|Prendo solo un cestino.|I’ll just take a basket.
la corsia|aisle|Che corsia è?|Which aisle is it?
il reparto|department|Dov’è il reparto pesce?|Where is the fish department?
il banco|counter|Prendi il numero al banco.|Take a number at the counter.
la bilancia|scales|Metti le mele sulla bilancia.|Put the apples on the scales.
la cassa|till, checkout|C’è coda alla cassa.|There’s a queue at the till.
la cassa automatica|self-checkout|Uso la cassa automatica.|I use the self-checkout.
il sacchetto|bag|Un sacchetto, per favore.|A bag, please.
lo scontrino|receipt|Conserva lo scontrino.|Keep the receipt.
la tessera|loyalty card|Ha la tessera?|Do you have a loyalty card?
il resto|change|Ecco il resto.|Here’s your change.`],
      ['Prices and labels', `
il prezzo|price|Il prezzo non c’è.|There’s no price.
l’offerta|special offer|L’offerta finisce oggi.|The offer ends today.
lo sconto|discount|C’è lo sconto del venti per cento.|There’s a twenty per cent discount.
due per uno|two for one|Il caffè è due per uno.|The coffee is two for one.
la scadenza|expiry date|Controlla la scadenza.|Check the expiry date.
da consumarsi entro|use by|Da consumarsi entro venerdì.|Use by Friday.
gli ingredienti|ingredients|Leggo gli ingredienti.|I read the ingredients.
senza glutine|gluten-free|Avete il pane senza glutine?|Do you have gluten-free bread?
senza lattosio|lactose-free|Il latte senza lattosio è lì.|The lactose-free milk is there.
fresco|fresh|Il pesce è fresco.|The fish is fresh.
surgelato|frozen|Prendo gli spinaci surgelati.|I’ll take frozen spinach.`],
      ['How much?', `
un etto|100 grams|Un etto di prosciutto.|100 grams of ham.
mezzo chilo|half a kilo|Mezzo chilo di pane.|Half a kilo of bread.
un pacco|a packet|Un pacco di pasta.|A packet of pasta.
una scatola|a box, a tin|Una scatola di fagioli.|A tin of beans.
una fetta|a slice|Una fetta di torta.|A slice of cake.
un vasetto|a small jar, a pot|Un vasetto di miele.|A small jar of honey.
una bottiglia|a bottle|Una bottiglia d’acqua.|A bottle of water.`]]},
    {id: 'talk', title: 'What people say', note: 'At the counter the shop assistant says <i lang="it">Mi dica!</i> Then it is your turn.', groups: [
      ['You say', `
Dove trovo il pane?|Where can I find the bread?
Quanto costa al chilo?|How much is it per kilo?
Vorrei due etti di questo.|I’d like 200 grams of this.
Un po’ di più, per favore.|A little more, please.
Basta così, grazie.|That’s all, thanks.
Posso pagare con la carta?|Can I pay by card?
Posso assaggiare?|Can I taste it?
Questo è in offerta?|Is this on offer?
Il prezzo è sbagliato.|The price is wrong.
È lei l’ultimo?|Are you the last in the queue? (to a woman: l’ultima)`],
      ['They say', `
Mi dica!|How can I help you?
A chi tocca?|Whose turn is it?
Altro?|Anything else?
Che numero ha?|What number do you have?
Vuole un sacchetto?|Would you like a bag?
Contanti o carta?|Cash or card?
Ha spiccioli?|Do you have small change?
Inserisca la carta.|Insert your card.
È finito, mi dispiace.|It’s sold out, sorry.`]]}
  ]
});

wordBook({
  prefix: 'dr', scope: 'doctor', page: 'doctorwords', quiz: 'doctorquiz', data: 'doctorData', title: 'Doctor and pharmacy', quizTitle: 'Doctor quiz', intro: 'Dal medico', from: 'to say what is wrong and understand the answer.', src: 'Doctor words', find: 'Find a health word', holder: 'fever, cough, ricetta', place: 'Doctor', talks: 'Doctor conversations', detail: 'Doctor', ask: 'At the doctor',
  parts: [
    {id: 'pain', title: 'What is wrong?', note: '<b lang="it">Ho mal di…</b> + a body part, or <b lang="it">Mi fa male…</b> + <i lang="it">il, la</i>. For more than one: <b lang="it">Mi fanno male</b> le gambe.', groups: [
      ['Pain', `
il dolore|pain|Il dolore è forte.|The pain is strong.
mal di testa|headache|Ho mal di testa da ieri.|I’ve had a headache since yesterday.
mal di gola|sore throat|Ho mal di gola.|I have a sore throat.
mal di pancia|stomach ache|Il bambino ha mal di pancia.|The child has a stomach ache.
mal di denti|toothache|Ho mal di denti, chiamo il dentista.|I have toothache, I’ll call the dentist.
mal di schiena|backache|Al lavoro mi viene mal di schiena.|I get backache at work.
Mi fa male il ginocchio.|My knee hurts.
Mi fanno male le gambe.|My legs hurt.`],
      ['Symptoms', `
la febbre|fever|Ho la febbre a trentotto.|I have a temperature of thirty-eight.
la tosse|cough|Ho la tosse secca.|I have a dry cough.
il raffreddore|cold|Ho preso il raffreddore.|I’ve caught a cold.
l’influenza|flu|È solo influenza.|It’s only flu.
la nausea|nausea|Ho la nausea dopo mangiato.|I feel sick after eating.
vomitare|to vomit|Ha vomitato due volte.|He vomited twice.
la diarrea|diarrhoea|Ho la diarrea da due giorni.|I’ve had diarrhoea for two days.
l’allergia|allergy|Ho un’allergia alla polvere.|I have an allergy to dust.
il prurito|itch|Ho prurito alle mani.|My hands are itchy.
gonfio|swollen|Il piede è gonfio.|The foot is swollen.
stanco|tired|Sono sempre stanco.|I’m always tired.
Non dormo bene.|I don’t sleep well.
Mi manca il respiro.|I’m short of breath.`],
      ['Injuries', `
la ferita|wound, cut|La ferita è pulita.|The wound is clean.
il sangue|blood|Esce molto sangue.|There’s a lot of blood.
la scottatura|burn|Ho una scottatura sul braccio.|I have a burn on my arm.
la frattura|fracture|È una frattura, non una botta.|It’s a fracture, not a bruise.
Sono caduto.|I fell. (a woman: caduta)
Mi sono fatto male.|I’ve hurt myself. (a woman: fatta)
Mi ha punto un insetto.|An insect stung me.`]]},
    {id: 'care', title: 'Doctor, pharmacy, hospital', note: 'Bring your <b lang="it">tessera sanitaria</b> (health card) and an ID each time.', groups: [
      ['People and places', `
il medico di base|family doctor, GP|Il mio medico di base è gentile.|My family doctor is kind.
il dentista|dentist|Ho appuntamento dal dentista.|I have an appointment at the dentist’s.
l’infermiere|nurse (a woman: l’infermiera)|L’infermiere misura la febbre.|The nurse takes the temperature.
il farmacista|pharmacist|Chiedo al farmacista.|I’ll ask the pharmacist.
la farmacia|pharmacy|La farmacia è aperta fino alle otto.|The pharmacy is open until eight.
l’ospedale|hospital|L’ospedale è a Novara.|The hospital is in Novara.
il pronto soccorso|emergency room|Andiamo al pronto soccorso.|Let’s go to the emergency room.
l’ambulanza|ambulance|L’ambulanza arriva subito.|The ambulance is coming right away.
la sala d’attesa|waiting room|Aspetti in sala d’attesa.|Wait in the waiting room.`],
      ['Medicines', `
la medicina|medicine|Prendo la medicina la sera.|I take the medicine in the evening.
la pastiglia|tablet, pill|Una pastiglia dopo i pasti.|One tablet after meals.
lo sciroppo|syrup|Lo sciroppo è per la tosse.|The syrup is for the cough.
la crema|cream|Metta la crema due volte al giorno.|Put the cream on twice a day.
le gocce|drops|Le gocce sono per gli occhi.|The drops are for the eyes.
l’antibiotico|antibiotic|Per l’antibiotico serve la ricetta.|You need a prescription for the antibiotic.
l’antidolorifico|painkiller|Posso prendere un antidolorifico?|Can I take a painkiller?
il cerotto|plaster|Mi serve un cerotto.|I need a plaster.
la benda|bandage|Cambi la benda domani.|Change the bandage tomorrow.
il termometro|thermometer|Dov’è il termometro?|Where is the thermometer?
la puntura|injection|La puntura non fa male.|The injection doesn’t hurt.
il vaccino|vaccine|Ho fatto il vaccino.|I’ve had the vaccine.`],
      ['Papers and tests', `
l’appuntamento|appointment|Vorrei prendere un appuntamento.|I’d like to make an appointment.
la tessera sanitaria|health card|Ecco la mia tessera sanitaria.|Here’s my health card.
la ricetta|prescription|Il medico mi manda la ricetta.|The doctor sends me the prescription.
il ticket|fee you pay for health care|Quanto è il ticket?|How much is the fee?
il certificato medico|sick note, medical certificate|Mi serve il certificato medico per il lavoro.|I need a sick note for work.
gli esami del sangue|blood tests|Domani faccio gli esami del sangue.|Tomorrow I’m having blood tests.
la radiografia|X-ray|La radiografia è pronta.|The X-ray is ready.
la visita|check-up, visit|La visita dura dieci minuti.|The visit lasts ten minutes.
a digiuno|without eating first|Venga a digiuno.|Come without eating first.`]]},
    {id: 'talk', title: 'What people say', note: 'In a real emergency call <b>112</b>. The call is free.', groups: [
      ['You say', `
Non mi sento bene.|I don’t feel well.
Mi fa male qui.|It hurts here.
Da tre giorni.|For three days.
Sono allergico alla penicillina.|I’m allergic to penicillin. (a woman: allergica)
Prendo già questa medicina.|I already take this medicine.
Quante volte al giorno?|How many times a day?
Prima o dopo i pasti?|Before or after meals?
È grave?|Is it serious?
Può scriverlo, per favore?|Can you write it down, please?
Ho bisogno di un medico.|I need a doctor.
C’è qualcuno che parla inglese?|Is there anyone who speaks English?`],
      ['The doctor says', `
Che cosa si sente?|What symptoms do you have?
Da quanto tempo?|For how long?
Dove le fa male?|Where does it hurt?
Apra la bocca.|Open your mouth.
Respiri profondamente.|Breathe deeply.
Si sdrai, per favore.|Lie down, please.
Si tolga la maglia.|Take off your top.
È allergico a qualcosa?|Are you allergic to anything?
Prenda una pastiglia ogni otto ore.|Take one tablet every eight hours.
Deve riposare.|You need to rest.
Torni tra una settimana.|Come back in a week.`]]}
  ]
});
