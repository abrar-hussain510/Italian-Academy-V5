'use strict';

/* Tool names for work and home. Uses wordBook from gym-words.js; the pictures come from pictures.js. */
wordBook({
  prefix: 'tw', scope: 'tools', page: 'toolwords', quiz: 'toolquiz', data: 'toolData', title: 'Tools', quizTitle: 'Tools quiz', intro: 'Gli attrezzi', from: 'for work and for home.', src: 'Tools', find: 'Find a tool', holder: 'hammer, drill, vite', place: 'Warehouse', talks: 'Warehouse conversations', detail: 'Tools', ask: 'Tools',
  parts: [
    {id: 'hand', title: 'Hand tools', note: 'To ask for one: <i lang="it">Mi passi il martello?</i> (Can you pass me the hammer?)', groups: [
      ['The toolbox', `
la cassetta degli attrezzi|toolbox|La cassetta degli attrezzi è in macchina.|The toolbox is in the car.
il martello|hammer|Mi passi il martello?|Can you pass me the hammer?
il cacciavite|screwdriver|Questo cacciavite è troppo grande.|This screwdriver is too big.
il cacciavite a stella|Phillips screwdriver|Mi serve un cacciavite a stella.|I need a Phillips screwdriver.
il cacciavite a taglio|flat screwdriver|Il cacciavite a taglio ha la punta piatta.|The flat screwdriver has a flat tip.
la chiave inglese|adjustable wrench, spanner|Stringi con la chiave inglese.|Tighten it with the wrench.
la brugola|Allen key, hex key|I mobili si montano con la brugola.|You put the furniture together with the Allen key.
la pinza|pliers|Tieni il filo con la pinza.|Hold the wire with the pliers.
il tronchesino|wire cutters|Taglia la fascetta con il tronchesino.|Cut the cable tie with the wire cutters.
il taglierino|box cutter, utility knife|Attento con il taglierino!|Careful with the box cutter!
la sega|saw|La sega taglia il legno.|The saw cuts wood.
il seghetto|hacksaw|Il seghetto è per il metallo.|The hacksaw is for metal.
lo scalpello|chisel|Lo scalpello deve essere affilato.|The chisel must be sharp.
la lima|file|Passa la lima sul bordo.|Run the file along the edge.
la carta vetrata|sandpaper|Liscia il legno con la carta vetrata.|Smooth the wood with sandpaper.
il morsetto|clamp|Il morsetto tiene fermo il pezzo.|The clamp holds the piece still.`],
      ['Heavy tools', `
l’ascia|axe|L’ascia è pericolosa.|The axe is dangerous.
la mazza|sledgehammer|La mazza pesa cinque chili.|The sledgehammer weighs five kilos.
il piccone|pickaxe|Con il piccone rompo la terra dura.|I break hard ground with the pickaxe.
il piede di porco|crowbar (“pig’s foot”)|Apri la cassa con il piede di porco.|Open the crate with the crowbar.
la pala|shovel|Prendi la pala e la carriola.|Get the shovel and the wheelbarrow.
la carriola|wheelbarrow|La carriola ha la ruota sgonfia.|The wheelbarrow has a flat tyre.
la cazzuola|trowel (for cement)|Il muratore usa la cazzuola.|The bricklayer uses the trowel.
il transpallet|pallet jack, hand truck|Sposta il bancale con il transpallet.|Move the pallet with the pallet jack.`]]},
    {id: 'power', title: 'Power tools and electrics', note: 'Before you change a part: <b lang="it">stacca la spina!</b> (unplug it!)', groups: [
      ['Power tools', `
il trapano|drill|Il trapano fa molto rumore.|The drill makes a lot of noise.
l’avvitatore|electric screwdriver|L’avvitatore è scarico.|The electric screwdriver has no battery.
la punta|drill bit|Cambia la punta del trapano.|Change the drill bit.
il flessibile|angle grinder|Con il flessibile servono gli occhiali.|With the angle grinder you need glasses.
la sega circolare|circular saw|La sega circolare taglia veloce.|The circular saw cuts fast.
la motosega|chainsaw|La motosega si usa con i guanti.|You use the chainsaw with gloves.
la saldatrice|welding machine|Non guardare la saldatrice!|Don’t look at the welder!
la batteria|battery|La batteria è finita.|The battery is dead.`],
      ['Electrics and plumbing', `
la presa|socket|Dov’è la presa?|Where is the socket?
la spina|plug|Stacca la spina!|Unplug it!
l’interruttore|light switch|L’interruttore è vicino alla porta.|The light switch is near the door.
la lampadina|light bulb|Si è bruciata la lampadina.|The light bulb has gone.
la torcia|torch, flashlight|Fammi luce con la torcia.|Give me some light with the torch.
il fusibile|fuse|È saltato il fusibile.|The fuse has blown.
la prolunga|extension lead|Il cavo è corto, serve la prolunga.|The cable is short, we need the extension lead.
il rubinetto|tap|Il rubinetto perde.|The tap is dripping.
il tubo|pipe|Il tubo è rotto.|The pipe is broken.
lo sturalavandino|plunger|Il lavandino è bloccato, prendi lo sturalavandino.|The sink is blocked, get the plunger.`]]},
    {id: 'small', title: 'Small parts and measuring', note: 'You usually need more than one: <i lang="it">il chiodo, i chiodi · la vite, le viti</i>.', groups: [
      ['Small parts', `
il chiodo|nail (many: i chiodi)|Il chiodo è storto.|The nail is bent.
la vite|screw (many: le viti)|Manca una vite.|There’s a screw missing.
il bullone|bolt|Il bullone è troppo stretto.|The bolt is too tight.
il dado|nut|Il dado va sul bullone.|The nut goes on the bolt.
la rondella|washer|Metti la rondella prima del dado.|Put the washer on before the nut.
il tassello|wall plug|Nel muro ci vuole il tassello.|In a wall you need a wall plug.
il gancio|hook|Appendi il cappello al gancio.|Hang the hat on the hook.
la molla|spring|La molla è saltata via.|The spring has jumped out.
la catena|chain|La catena è arrugginita.|The chain is rusty.
la corda|rope|Lega tutto con la corda.|Tie everything with the rope.
il nastro adesivo|sticky tape|Chiudi la scatola con il nastro adesivo.|Close the box with the tape.
la colla|glue|La colla deve asciugare.|The glue has to dry.
la fascetta|cable tie|Stringi i cavi con una fascetta.|Tighten the cables with a cable tie.
il lucchetto|padlock|Ho perso la chiave del lucchetto.|I’ve lost the key to the padlock.
la chiave|key|La chiave è sul gancio.|The key is on the hook.`],
      ['Measuring', `
il metro|tape measure|Prendi il metro e misura.|Get the tape measure and measure.
la livella|spirit level|Con la livella vedi se è dritto.|With the level you see if it’s straight.
la squadra|set square|La squadra serve per gli angoli.|The set square is for corners.
il righello|ruler|Il righello è di plastica.|The ruler is plastic.
la matita|pencil|Segna il punto con la matita.|Mark the spot with the pencil.
la bilancia|scales|La bilancia segna dieci chili.|The scales say ten kilos.`]]},
    {id: 'paint', title: 'Painting, cleaning and safety', note: 'Safety clothes at work are called <b lang="it">i DPI</b>. Say it letter by letter: di-pi-i.', groups: [
      ['Painting', `
il pennello|paintbrush|Lava il pennello con l’acqua.|Wash the brush with water.
il rullo|paint roller|Il rullo è per le pareti.|The roller is for walls.
la vernice|paint|La vernice è ancora fresca.|The paint is still wet.
la spatola|putty knife, scraper|Togli la vernice vecchia con la spatola.|Take off the old paint with the scraper.
la scala|ladder|Tieni la scala, per favore.|Hold the ladder, please.`],
      ['Cleaning', `
la scopa|broom|Passa la scopa per terra.|Sweep the floor.
la paletta|dustpan|Dove sono scopa e paletta?|Where are the broom and dustpan?
il secchio|bucket|Riempi il secchio d’acqua.|Fill the bucket with water.
la spugna|sponge|La spugna è bagnata.|The sponge is wet.
il mocio|mop|Passo il mocio la sera.|I mop in the evening.
lo spray|spray|Usa lo spray per i vetri.|Use the spray for the windows.
l’aspirapolvere|vacuum cleaner|L’aspirapolvere non funziona.|The vacuum cleaner isn’t working.
il cestino|bin|Buttalo nel cestino.|Throw it in the bin.`],
      ['Safety', `
il casco|hard hat|Qui il casco è obbligatorio.|A hard hat is compulsory here.
i guanti da lavoro|work gloves|Metti i guanti da lavoro.|Put your work gloves on.
gli occhiali protettivi|safety glasses|Metti gli occhiali protettivi prima di tagliare.|Put on safety glasses before cutting.
le cuffie antirumore|ear defenders|Con il trapano uso le cuffie antirumore.|With the drill I use ear defenders.
le scarpe antinfortunistiche|safety shoes|Le scarpe antinfortunistiche hanno la punta dura.|Safety shoes have a hard toe.
il gilet ad alta visibilità|high-visibility vest|In magazzino serve il gilet ad alta visibilità.|In the warehouse you need the high-visibility vest.
l’estintore|fire extinguisher|L’estintore è vicino all’uscita.|The fire extinguisher is near the exit.
il cartello|warning sign|Leggi il cartello.|Read the sign.`]]},
    {id: 'talk', title: 'Verbs and phrases', short: 'What people say', note: 'If you don’t know a name, point and ask: <i lang="it">Come si chiama questo?</i>', groups: [
      ['What you do', `
avvitare|to screw in|Avvita piano.|Screw it in slowly.
svitare|to unscrew|Svita le quattro viti.|Undo the four screws.
stringere|to tighten|Stringi bene il dado.|Tighten the nut well.
allentare|to loosen|Allenta un po’ la vite.|Loosen the screw a little.
tagliare|to cut|Taglia qui.|Cut here.
forare|to drill a hole|Dobbiamo forare il muro.|We have to drill the wall.
misurare|to measure|Misura due volte.|Measure twice.
montare|to assemble|Montiamo lo scaffale.|Let’s assemble the shelf.
smontare|to take apart|Smonta la ruota.|Take the wheel off.
riparare|to repair|Riparo la porta domani.|I’ll repair the door tomorrow.
verniciare|to paint|Verniciamo il cancello.|We’re painting the gate.`],
      ['What you say', `
Come si chiama questo?|What is this called?
A cosa serve?|What is it for?
Mi passi quello, per favore?|Can you pass me that one, please?
Tieni fermo!|Hold it still!
Dove sono gli attrezzi?|Where are the tools?
Si è rotto.|It’s broken.
Non funziona.|It doesn’t work.
È scarico.|The battery is empty.
Manca un pezzo.|There’s a part missing.
Rimetti tutto a posto.|Put everything back.
Ci vuole una chiave più grande.|We need a bigger wrench.`]]}
  ]
});
