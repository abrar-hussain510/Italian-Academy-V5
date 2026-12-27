'use strict';

/* wordBook builds a word page with topics, sound, search and a tap-or-speak quiz. Used here for the gym and in farm-words.js.
   Lines: Italian | English | detail | English of the detail. The detail is a plural (body), muscles (exercises) or a sentence. */
function wordBook(book) {
  const PARTS = book.parts, P = book.prefix;
  PARTS.forEach(part => { part.groups = part.groups.map(([title, text]) => ({title, rows: text.trim().split('\n').map(line => { const [it, en, extra = '', extraEn = ''] = line.split('|'); return {it, en, extra, extraEn, part: part.id}; })})); part.rows = part.groups.flatMap(group => group.rows); });
  const all = PARTS.flatMap(part => part.rows);
  const S = {part: PARTS[0].id, query: '', on: false, quiz: '', list: [], i: 0, score: 0, picked: null, spoken: '', wrong: []};
  const shuffle = list => { const out = list.slice(); for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; } return out; };
  const part = () => PARTS.find(item => item.id === S.part) || PARTS[0];

  /* A picture of the thing, or the body with the muscles in red. */
  function wordPicture(row) {
    const photo = exercisePhoto(row.it);
    if (photo) return photo;
    if (row.part === 'exercises') return muscleMap(row.extra);
    if (row.part === 'muscles') return muscleMap(row.it);
    const art = pic(row.it, book.scope);
    return art && `<span class="pic-tile">${art}</span>`;
  }
  function rowHtml(row) {
    const label = PARTS.find(item => item.id === row.part).label;
    const detail = !row.extra ? '' : row.extraEn ? `<p class="pp-ex"><i lang="it">${esc(row.extra)}</i> ${audioBtn(row.extra)}<br><span class="muted">${esc(row.extraEn)}</span></p>`
      : `<p class="pp-ex"><span class="muted">${label}:</span> <span lang="it">${esc(row.extra)}</span>${label === 'Plural' ? ' ' + audioBtn(row.extra) : ''}</p>`;
    const picture = wordPicture(row);
    return `<div class="pp-row${picture ? ' has-pic' : ''}">${picture}<div><p class="pp-head"><b lang="it">${esc(row.it)}</b> ${audioBtn(row.it)}<span>${esc(row.en)}</span></p>${detail}</div></div>`;
  }
  function results() {
    const words = searchNorm(S.query).split(' ').filter(Boolean);
    if (words.length) {
      const hits = all.filter(row => words.every(word => searchNorm(row.it + ' ' + row.en + ' ' + row.extra).includes(word)));
      return `<section class="card">${hits.length ? hits.map(rowHtml).join('') : '<p>No word found. Try another word, in Italian or English.</p>'}</section>`;
    }
    const now = part();
    return `<h2 class="j-h">${esc(now.title)}</h2><p class="muted">${now.note}</p>${book.map?.includes(now.id) ? bodyMap(now.id) : ''}<button class="primary" onclick="${P}Start('${now.id}')">Quiz: ${esc(now.title.toLowerCase())}</button>
      ${now.groups.map((group, k) => `<details class="cs-sec"${k < 1 ? ' open' : ''}><summary>${esc(group.title)} (${group.rows.length})</summary>${group.rows.map(rowHtml).join('')}</details>`).join('')}`;
  }
  window[P + 'Part'] = id => { S.part = id; S.query = ''; render(); };
  window[P + 'Find'] = value => { S.query = value; $(P + 'Out').innerHTML = results(); };
  const view = () => `<section class="hero4"><h1>${book.title}</h1><p>${book.intro}: ${all.length} words and phrases, ${book.from}</p></section>
    <div class="nt-places" role="group" aria-label="Topic">${PARTS.map(item => `<button aria-pressed="${item.id === S.part}" class="${item.id === S.part ? 'active' : ''}" onclick="${P}Part('${item.id}')">${esc(item.short || item.title)}</button>`).join('')}</div>
    <div class="j-find gw-find"><label for="${P}Query">${book.find}</label><input id="${P}Query" type="search" value="${esc(S.query)}" placeholder="${book.holder}" autocomplete="off" oninput="${P}Find(this.value)"></div>
    <div id="${P}Out" class="gw-out">${results()}</div>
    <button onclick="${P}Start('')">Quiz: everything mixed</button> <button onclick="${P}Talks()">${book.talks}</button>
    <p class="pic-credit">Exercise photos: free-exercise-db (public domain). Pictures: Fluent Emoji (Microsoft), Material Design Icons, Health Icons, react-native-body-highlighter, and game-icons.net by Lorc, Delapouite and contributors (CC BY 3.0).</p>`;
  window[P + 'Talks'] = () => { nativeTalkData.S.place = book.place; nativeTalkData.S.level = 'Mix'; go('daily4'); };

  /* ---------- Quiz: English to Italian, tap or speak ---------- */
  const bare = text => text.replace(/^(il|lo|la|i|gli|le)\s|^l’/i, '');
  window[P + 'Start'] = id => {
    S.quiz = id || ''; const pool = all.filter(row => !id || row.part === id);
    S.list = shuffle(pool).slice(0, 10).map(row => {
      const same = PARTS.find(item => item.id === row.part), near = same.groups.find(group => group.rows.includes(row)).rows, meaning = row.en.split(' (')[0];
      const others = [...shuffle(near), ...shuffle(same.rows)].filter((item, k, list) => item.it !== row.it && item.en.split(' (')[0] !== meaning && list.findIndex(x => x.it === item.it) === k).slice(0, 3);
      return {...row, options: shuffle([row.it, ...others.map(item => item.it)])};
    });
    S.i = S.score = 0; S.picked = null; S.spoken = ''; S.wrong = []; S.on = true;
    if (current === book.quiz) render(); else go(book.quiz);
    window.scrollTo(0, 0);
  };
  window[P + 'Pick'] = (k, spoken = '') => {
    const q = S.list[S.i];
    if (!q || S.picked !== null) return;
    S.picked = q.options[k]; S.spoken = spoken;
    if (S.picked === q.it) { S.score++; addXP(spoken ? 2 : 1); }
    else { S.wrong.push(q); window.recordMistake?.({q: `${book.ask}: ${q.en}`, a: q.it, opts: q.options, why: q.extraEn ? q.extra : `${q.it} = ${q.en}`, src: book.src}); }
    render(); speak(q.it);
  };
  window[P + 'Spoken'] = (heard, alternatives = [heard]) => {
    const q = S.list[S.i], status = $(P + 'Mic'), field = $(P + 'Say');
    if (!q || S.picked !== null || !heard.trim()) return;
    /* The article may be left out, but a wrong article is not accepted. */
    if (alternatives.some(item => nativeTalkData.matches(q.it, item) || nativeTalkData.matches(bare(q.it), item))) return window[P + 'Pick'](q.options.indexOf(q.it), heard);
    if (status) status.textContent = `Not accepted yet. You said “${heard}”. Try again.`;
    if (field) field.value = '';
  };
  window[P + 'Listen'] = () => lpListen('it-IT', P + 'Mic', (heard, alternatives) => window[P + 'Spoken'](heard, alternatives), P + 'Say');
  window[P + 'Next'] = () => { S.i++; S.picked = null; S.spoken = ''; render(); window.scrollTo(0, 0); };
  const quizView = () => {
    if (!S.on) return `<section class="hero4"><h1>${book.quizTitle}</h1><p>See the English, then tap or say the Italian.</p></section><button class="primary" onclick="${P}Start('')">Start</button> <button onclick="go('${book.page}')">← ${book.title}</button>`;
    if (S.i >= S.list.length) return `<section class="hero4"><h1>${S.score} / ${S.list.length}</h1><p>${S.score === S.list.length ? 'Perfetto!' : 'Good practice. Look at these, then try again.'}</p></section>
      ${S.wrong.length ? `<div class="card"><h2>Review your mistakes</h2>${S.wrong.map(rowHtml).join('')}</div>` : ''}<button class="primary" onclick="${P}Start('${S.quiz}')">Again</button> <button onclick="go('${book.page}')">← ${book.title}</button>`;
    const q = S.list[S.i], done = S.picked !== null;
    return `<section class="hero4"><small>${book.title} · ${S.i + 1} of ${S.list.length} · score ${S.score}</small><h1>${esc(q.en)}</h1></section>${wordPicture(q) ? `<div class="pic-big">${wordPicture(q)}</div>` : ''}
      <div class="eq-choices">${q.options.map((option, k) => `<button class="eq-choice${done ? option === q.it ? ' eq-right' : option === S.picked ? ' eq-wrong' : '' : ''}" lang="it" ${done ? 'disabled' : ''} onclick="${P}Pick(${k})">${esc(option)}</button>`).join('')}</div>
      ${done ? `<div class="card"><p>${S.picked === q.it ? '<b class="wo-ok">✓ Correct!</b>' : '<b class="wo-bad">✗ Not quite.</b>'}${S.spoken ? ` You said: <span lang="it">“${esc(S.spoken)}”</span>` : ''}</p>${rowHtml(q)}<button class="primary" onclick="${P}Next()">${S.i + 1 >= S.list.length ? 'See score' : 'Next'}</button></div>`
        : `<div class="card"><button class="lp-mic" onclick="${P}Listen()">🎤 Say it in Italian</button><p id="${P}Mic" class="lp-hint" role="status"></p><div class="lp-dictate"><input id="${P}Say" lang="it" aria-label="The Italian word" placeholder="Speak or type in Italian" autocomplete="off" onkeydown="if(event.key==='Enter')${P}Spoken(this.value)"><button onclick="${P}Spoken($('${P}Say').value)">Check</button></div></div>`}
      <button onclick="go('${book.page}')">← Quit</button>`;
  };

  window[book.data] = {PARTS, all, S};
  (window.wordBooks = window.wordBooks || []).push({book, all, S});
  (window.wordBookSentences = window.wordBookSentences || []).push(...all.flatMap(row => [row.it, row.extra]));
  VIEWS[book.page] = view; VIEWS[book.quiz] = quizView;
}

wordBook({
  prefix: 'gw', scope: 'gym', map: ['body', 'muscles'], page: 'gymwords', quiz: 'gymquiz', data: 'gymData', title: 'Gym words', quizTitle: 'Gym quiz', intro: 'In palestra', from: 'from your head to the safety clips.', src: 'Gym words', find: 'Find a gym word', holder: 'belt, rope, ginocchio', place: 'Gym', talks: 'Gym conversations', detail: 'Gym', ask: 'In the gym',
  parts: [
    {id: 'body', title: 'Body parts', note: 'Watch the plurals: some change gender. <i lang="it">il braccio</i> becomes <i lang="it">le braccia</i>.', label: 'Plural', groups: [
      ['Head and face', `
la testa|head|le teste
i capelli|hair (always plural)
la fronte|forehead|le fronti
il viso|face|i visi
l’occhio|eye|gli occhi
il sopracciglio|eyebrow|le sopracciglia
l’orecchio|ear|le orecchie
il naso|nose|i nasi
la guancia|cheek|le guance
la bocca|mouth|le bocche
il labbro|lip|le labbra
il dente|tooth|i denti
la lingua|tongue|le lingue
il mento|chin|i menti
la mascella|jaw|le mascelle`],
      ['Upper body', `
il collo|neck|i colli
la nuca|back of the neck
la gola|throat|le gole
la spalla|shoulder|le spalle
la scapola|shoulder blade|le scapole
la clavicola|collarbone|le clavicole
il petto|chest|i petti
l’ascella|armpit|le ascelle
il braccio|arm|le braccia
il gomito|elbow|i gomiti
l’avambraccio|forearm|gli avambracci
il polso|wrist|i polsi
la mano|hand (feminine!)|le mani
il palmo|palm|i palmi
il dito|finger|le dita
il pollice|thumb|i pollici
l’unghia|nail|le unghie`],
      ['Middle', `
la schiena|back|le schiene
la zona lombare|lower back
la pancia|belly|le pance
l’ombelico|belly button|gli ombelichi
la vita|waist
il fianco|side, hip|i fianchi
l’anca|hip joint|le anche
il bacino|pelvis|i bacini
l’inguine|groin|gli inguini
il sedere|bottom|i sederi`],
      ['Legs and feet', `
la gamba|leg|le gambe
la coscia|thigh|le cosce
il ginocchio|knee|le ginocchia
lo stinco|shin|gli stinchi
il polpaccio|calf|i polpacci
la caviglia|ankle|le caviglie
il piede|foot|i piedi
il tallone|heel|i talloni
la pianta del piede|sole of the foot|le piante dei piedi
il dito del piede|toe|le dita dei piedi
l’alluce|big toe|gli alluci`],
      ['Inside the body', `
il muscolo|muscle|i muscoli
l’osso|bone|le ossa
l’articolazione|joint|le articolazioni
il tendine|tendon|i tendini
il legamento|ligament|i legamenti
la colonna vertebrale|spine|le colonne vertebrali
la costola|rib|le costole
la pelle|skin
il sangue|blood
il cuore|heart|i cuori
il polmone|lung|i polmoni
il cervello|brain|i cervelli
lo stomaco|stomach|gli stomaci
il fegato|liver|i fegati
il rene|kidney|i reni`]]},
    {id: 'muscles', title: 'Muscles', note: 'In the gym people use the plural, often without the article: <i lang="it">Oggi faccio bicipiti.</i>', label: 'Where', groups: [
      ['Muscles', `
i pettorali|chest muscles, pecs|nel petto
i dorsali|lats|nella schiena
il trapezio|traps|tra il collo e le spalle
i deltoidi|deltoids, shoulder muscles|nelle spalle
i romboidi|rhomboids|tra le scapole
i lombari|lower back muscles|in basso nella schiena
i bicipiti|biceps|davanti, nel braccio
i tricipiti|triceps|dietro, nel braccio
gli avambracci|forearms|tra il gomito e il polso
gli addominali|abs|nella pancia
gli obliqui|obliques|nei fianchi
il core|core|addominali, obliqui e lombari
i glutei|glutes|nel sedere
i quadricipiti|quads|davanti, nella coscia
i femorali|hamstrings|dietro, nella coscia
gli adduttori|inner thigh muscles|dentro la coscia
gli abduttori|outer hip muscles|fuori, nel fianco
i polpacci|calves|sotto il ginocchio, dietro`]]},
    {id: 'exercises', title: 'Exercises', note: 'Many names stay in English. Say <b lang="it">fare</b> + the exercise: <i lang="it">Faccio squat.</i>', label: 'Works', groups: [
      ['Chest', `
la panca piana|bench press|petto, tricipiti, spalle
la panca inclinata|incline bench press|petto alto, spalle
la panca declinata|decline bench press|petto basso
le distensioni con manubri|dumbbell press|petto, tricipiti
le croci con manubri|dumbbell flyes|petto
le croci ai cavi|cable flyes|petto
i piegamenti|push-ups (also: le flessioni)|petto, tricipiti
i dip alle parallele|dips|petto basso, tricipiti
il pullover|pullover|petto, dorsali`],
      ['Back', `
le trazioni|pull-ups|dorsali, bicipiti
la lat machine|lat pulldown|dorsali
il rematore con bilanciere|barbell row|dorsali, trapezio
il rematore con manubrio|dumbbell row|dorsali
il pulley basso|seated cable row|dorsali, romboidi
lo stacco da terra|deadlift|schiena, glutei, femorali
le iperestensioni|back extensions|lombari
il face pull|face pull|spalle dietro, trapezio`],
      ['Shoulders', `
il lento avanti|overhead press|spalle, tricipiti
le alzate laterali|side raises|spalle
le alzate frontali|front raises|spalle davanti
le alzate posteriori|rear raises|spalle dietro
le tirate al mento|upright row|spalle, trapezio
le scrollate|shrugs|trapezio`],
      ['Arms', `
il curl con bilanciere|barbell curl|bicipiti
il curl con manubri|dumbbell curl|bicipiti
il curl a martello|hammer curl|bicipiti, avambracci
il curl alla panca Scott|preacher curl|bicipiti
il push down ai cavi|triceps pushdown|tricipiti
il french press|lying triceps extension|tricipiti
la panca stretta|close-grip bench press|tricipiti, petto
il kickback|triceps kickback|tricipiti
il curl per i polsi|wrist curl|avambracci`],
      ['Legs and glutes', `
lo squat|squat|quadricipiti, glutei
lo squat frontale|front squat|quadricipiti
gli affondi|lunges|gambe, glutei
gli affondi bulgari|Bulgarian split squats|gambe, glutei
la pressa|leg press|quadricipiti, glutei
la leg extension|leg extension|quadricipiti
il leg curl|leg curl|femorali
lo stacco rumeno|Romanian deadlift|femorali, glutei
l’hip thrust|hip thrust|glutei
il ponte per i glutei|glute bridge|glutei
i calf in piedi|standing calf raises|polpacci
i calf seduti|seated calf raises|polpacci`],
      ['Abs', `
i crunch|crunches|addominali
i sit-up|sit-ups|addominali
il plank|plank|core
il plank laterale|side plank|obliqui
il sollevamento delle gambe|leg raises|addominali bassi
il russian twist|Russian twist|obliqui
il mountain climber|mountain climbers|core, gambe`],
      ['Cardio, warm-up and Olympic lifts', `
il riscaldamento|warm-up|tutto il corpo
la corsa|running|gambe, cuore
la camminata in salita|incline walk|gambe, glutei
il salto con la corda|skipping|polpacci, cuore
i burpees|burpees|tutto il corpo
i jumping jack|jumping jacks|tutto il corpo
lo stretching|stretching|tutto il corpo
il defaticamento|cool-down|tutto il corpo
lo slancio|clean and jerk|tutto il corpo
lo strappo|snatch|tutto il corpo`]]},
    {id: 'machines', title: 'Machines', note: 'For machines say <b lang="it">alla</b> or <b lang="it">al</b>: <i lang="it">Sono alla pressa.</i>', label: '', groups: [
      ['Cardio machines', `
il tapis roulant|treadmill|Corro venti minuti sul tapis roulant.|I run for twenty minutes on the treadmill.
la cyclette|exercise bike|La cyclette è occupata.|The exercise bike is taken.
la spin bike|spin bike|Regolo il sellino della spin bike.|I adjust the seat of the spin bike.
l’ellittica|elliptical, cross trainer|L’ellittica non fa male alle ginocchia.|The elliptical doesn’t hurt your knees.
il vogatore|rowing machine|Il vogatore allena tutto il corpo.|The rowing machine trains the whole body.
la scala|stair climber|Faccio dieci minuti alla scala.|I do ten minutes on the stair climber.`],
      ['Weight machines', `
la lat machine|lat pulldown machine|Sei tu alla lat machine?|Are you using the lat machine?
il pulley|seated row machine|Al pulley tengo la schiena dritta.|On the row machine I keep my back straight.
la chest press|chest press machine|La chest press è facile per chi comincia.|The chest press is easy for beginners.
la shoulder press|shoulder press machine|Alla shoulder press spingo in alto.|On the shoulder press I push upwards.
la pectoral machine|pec deck, fly machine|Dopo la panca faccio la pectoral machine.|After the bench I use the fly machine.
la pressa|leg press machine|Metto altri dischi sulla pressa.|I put more plates on the leg press.
la leg extension|leg extension machine|Regola lo schienale della leg extension.|Adjust the backrest of the leg extension.
la leg curl|leg curl machine|La leg curl è rotta.|The leg curl machine is broken.
l’adductor machine|inner thigh machine|L’adductor machine è libera.|The inner thigh machine is free.
l’abductor machine|outer thigh machine|L’abductor machine allena i glutei.|The outer thigh machine trains the glutes.
la calf machine|calf raise machine|Dov’è la calf machine?|Where is the calf machine?
l’hack squat|hack squat machine|Oggi provo l’hack squat.|Today I’m trying the hack squat.
i cavi|cable machine (also: la stazione ai cavi)|Vado ai cavi per i tricipiti.|I’m going to the cables for triceps.
il multipower|Smith machine|Al multipower il bilanciere è guidato.|On the Smith machine the bar is guided.
la macchina per trazioni assistite|assisted pull-up machine|Uso la macchina per trazioni assistite.|I use the assisted pull-up machine.`],
      ['Benches, racks and stations', `
la panca|bench|È libera questa panca?|Is this bench free?
la panca regolabile|adjustable bench|Alza un po’ la panca regolabile.|Raise the adjustable bench a little.
la panca Scott|preacher bench|Alla panca Scott non muovo la schiena.|On the preacher bench I don’t move my back.
la panca per addominali|ab bench|La panca per addominali è in fondo.|The ab bench is at the back.
il rack|squat rack|Faccio squat al rack.|I squat at the rack.
la gabbia|power cage|Nella gabbia mi sento più sicuro.|In the power cage I feel safer.
la sbarra per le trazioni|pull-up bar|La sbarra per le trazioni è troppo alta.|The pull-up bar is too high.
le parallele|dip bars|Le parallele sono vicino ai cavi.|The dip bars are near the cables.
la rastrelliera|dumbbell rack|Rimetti i manubri sulla rastrelliera.|Put the dumbbells back on the rack.
la pedana|lifting platform|Lo stacco si fa sulla pedana.|You deadlift on the platform.`],
      ['Parts of a machine', `
il sellino|seat|Abbassa il sellino.|Lower the seat.
lo schienale|backrest|Appoggia la schiena allo schienale.|Lean your back against the backrest.
il pacco pesi|weight stack|Non far sbattere il pacco pesi.|Don’t let the weight stack bang.
il perno|selector pin|Metti il perno su venti chili.|Put the pin at twenty kilos.
il cavo|cable|Il cavo è rovinato.|The cable is damaged.
la carrucola|pulley|Abbassa la carrucola.|Lower the pulley.
il moschettone|carabiner, snap hook|Attacca la corda al moschettone.|Clip the rope to the carabiner.
la leva|lever|Tira la leva per regolare.|Pull the lever to adjust.
il cuscino|pad|Metti i piedi sotto il cuscino.|Put your feet under the pad.`]]},
    {id: 'equipment', short: 'Bars and equipment', title: 'Bars, grips and equipment', note: 'Bar has two names: <b lang="it">il bilanciere</b> has weights on it, <b lang="it">la barra</b> hangs from a cable.', label: '', groups: [
      ['Bars and weights', `
il bilanciere|barbell, bar|Il bilanciere pesa venti chili.|The bar weighs twenty kilos.
il bilanciere EZ|EZ curl bar|Con il bilanciere EZ i polsi non fanno male.|With the EZ bar your wrists don’t hurt.
il manubrio|dumbbell (two: i manubri)|Mi passi quel manubrio?|Can you pass me that dumbbell?
il disco|weight plate (two: i dischi)|Aggiungo un disco da dieci.|I add a ten-kilo plate.
i fermi|safety clips, collars (also: i fermadischi)|Metti sempre i fermi!|Always put the clips on!
il cuscinetto|bar pad|Uso il cuscinetto per l’hip thrust.|I use the bar pad for hip thrusts.
le barre di sicurezza|safety bars|Regola le barre di sicurezza.|Adjust the safety bars.
il kettlebell|kettlebell|Questo kettlebell pesa dodici chili.|This kettlebell weighs twelve kilos.
la palla medica|medicine ball|Lancia la palla medica.|Throw the medicine ball.`],
      ['Cable attachments', `
la corda|rope|Con la corda alleno i tricipiti.|I train my triceps with the rope.
la barra dritta|straight bar|Attacca la barra dritta.|Clip on the straight bar.
la barra a V|V-bar|Dov’è la barra a V?|Where is the V-bar?
la barra larga|wide lat bar|Prendi la barra larga per i dorsali.|Take the wide bar for your lats.
la maniglia|single handle|Uso una maniglia, un braccio alla volta.|I use one handle, one arm at a time.
il triangolo|close-grip handle|Con il triangolo la presa è stretta.|With the triangle the grip is narrow.
la cavigliera|ankle strap|Metto la cavigliera per i glutei.|I put on the ankle strap for glutes.`],
      ['Grips: how you hold the bar', `
la presa prona|overhand grip|Fai le trazioni con la presa prona.|Do pull-ups with an overhand grip.
la presa supina|underhand grip|La presa supina allena i bicipiti.|The underhand grip trains the biceps.
la presa neutra|neutral grip|Nella presa neutra i palmi si guardano.|In a neutral grip the palms face each other.
la presa mista|mixed grip|Per lo stacco uso la presa mista.|For deadlifts I use a mixed grip.
la presa larga|wide grip|Prova la presa larga.|Try a wide grip.
la presa stretta|close grip|La presa stretta è per i tricipiti.|The close grip is for the triceps.`],
      ['Your own gear', `
la cintura|weightlifting belt|Metto la cintura per lo stacco.|I put my belt on for deadlifts.
i guanti|gloves|Ho dimenticato i guanti.|I’ve forgotten my gloves.
le fasce per i polsi|wrist wraps|Le fasce per i polsi aiutano nella panca.|Wrist wraps help on the bench.
le ginocchiere|knee sleeves|Con le ginocchiere faccio squat meglio.|I squat better with knee sleeves.
le cinghie|lifting straps|Uso le cinghie quando la presa cede.|I use straps when my grip fails.
il magnesio|chalk|Il magnesio asciuga le mani.|Chalk dries your hands.
le scarpe da ginnastica|trainers|Servono scarpe da ginnastica pulite.|You need clean trainers.
l’asciugamano|towel|L’asciugamano è obbligatorio.|A towel is compulsory.
la borraccia|water bottle|Riempio la borraccia.|I fill my water bottle.
il borsone|gym bag|Il borsone va nell’armadietto.|The gym bag goes in the locker.
il lucchetto|padlock|Porta un lucchetto.|Bring a padlock.
le cuffie|headphones|Mi alleno con le cuffie.|I train with headphones on.`],
      ['Floor and small equipment', `
il tappetino|mat|Stendi il tappetino per terra.|Lay the mat on the floor.
gli elastici|resistance bands|Mi scaldo con gli elastici.|I warm up with resistance bands.
il rullo|foam roller|Uso il rullo per la schiena.|I use the foam roller for my back.
la fitball|exercise ball|Siediti sulla fitball.|Sit on the exercise ball.
lo step|step|Sali sullo step.|Step up onto the step.
la corda per saltare|skipping rope|Hai una corda per saltare?|Do you have a skipping rope?
gli anelli|gymnastic rings|Gli anelli sono difficili.|The rings are hard.
il TRX|suspension trainer|Il TRX è attaccato al muro.|The TRX is attached to the wall.
la ruota per addominali|ab wheel|La ruota per addominali è tosta!|The ab wheel is tough!`],
      ['Around the gym', `
la sala pesi|weights room|La sala pesi è al piano di sotto.|The weights room is downstairs.
lo spogliatoio|changing room|Lo spogliatoio è a sinistra.|The changing room is on the left.
l’armadietto|locker|Il mio armadietto è il numero dieci.|My locker is number ten.
la doccia|shower|Faccio la doccia a casa.|I shower at home.
lo specchio|mirror|Guardati allo specchio.|Look at yourself in the mirror.
la bilancia|scales|La bilancia è nello spogliatoio.|The scales are in the changing room.
lo spray|cleaning spray|Pulisci la panca con lo spray.|Clean the bench with the spray.
la tessera|membership card|Passa la tessera all’entrata.|Swipe your card at the entrance.
l’abbonamento|membership|L’abbonamento scade a luglio.|The membership runs out in July.
l’istruttore|trainer (a woman: l’istruttrice)|Chiedi all’istruttore.|Ask the trainer.`]]},
    {id: 'talk', short: 'What people say', title: 'Training words and what people say', note: 'Trainers use the short <b>tu</b> command: <i lang="it">Spingi! Respira!</i>', label: '', groups: [
      ['Training words', `
la serie|set (plural: le serie)|Faccio tre serie.|I do three sets.
la ripetizione|repetition, rep|Dieci ripetizioni per serie.|Ten reps per set.
il recupero|rest between sets|Il recupero è di un minuto.|The rest is one minute.
il carico|load, weight used|Aumenta il carico piano piano.|Increase the weight little by little.
il massimale|one-rep max|Il mio massimale è cento chili.|My one-rep max is a hundred kilos.
la scheda|training plan|L’istruttore mi ha fatto la scheda.|The trainer made me a plan.
il cedimento|failure|Oggi arrivo a cedimento.|Today I’m going to failure.
il superset|superset|Facciamo un superset?|Shall we do a superset?
i dolori muscolari|sore muscles|Ho i dolori muscolari alle gambe.|My legs are sore.`],
      ['Action verbs', `
spingere|to push|Spingi con i piedi.|Push with your feet.
tirare|to pull|Tira verso il petto.|Pull towards your chest.
sollevare|to lift|Solleva il peso piano.|Lift the weight slowly.
abbassare|to lower|Abbassa il bilanciere.|Lower the bar.
piegare|to bend|Piega le ginocchia.|Bend your knees.
stendere|to straighten|Stendi le braccia.|Straighten your arms.
stringere|to squeeze|Stringi i glutei.|Squeeze your glutes.
tenere|to hold|Tieni la posizione.|Hold the position.
inspirare|to breathe in|Inspira quando scendi.|Breathe in on the way down.
espirare|to breathe out|Espira quando spingi.|Breathe out when you push.
scaldarsi|to warm up|Mi scaldo cinque minuti.|I warm up for five minutes.
allenarsi|to train, to work out|Mi alleno tre volte a settimana.|I train three times a week.`],
      ['The trainer says', `
Schiena dritta!|Back straight!
Petto in fuori!|Chest out!
Spalle indietro!|Shoulders back!
Pancia in dentro!|Tummy in!
Scendi piano.|Go down slowly.
Non bloccare i gomiti.|Don’t lock your elbows.
Guarda avanti.|Look straight ahead.
Ancora due!|Two more!
Forza, non mollare!|Come on, don’t give up!
Respira!|Breathe!`],
      ['You say', `
Mi fai vedere come si fa?|Can you show me how to do it?
Come si usa questa macchina?|How do you use this machine?
Quante serie ti mancano?|How many sets have you got left?
Posso alternarmi con te?|Can I take turns with you?
Mi dai una mano con la panca?|Can you spot me on the bench?
Hai i fermi?|Do you have the safety clips?
Stai usando questi manubri?|Are you using these dumbbells?
Mi fa male la spalla.|My shoulder hurts.
Oggi faccio gambe.|Today I’m doing legs.
È troppo pesante.|It’s too heavy.
È troppo leggero.|It’s too light.
Sono sfinito!|I’m exhausted! (a woman: sfinita)`]]}
  ]
});
