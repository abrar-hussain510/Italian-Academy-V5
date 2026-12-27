'use strict';

/* Pictures for words, the body you can tap, and small muscle maps for exercises. Data: pictures.js. */
/* Real photo of an exercise or machine (start and end position, fading in turn). Photos: free-exercise-db, public domain. */
function exercisePhoto(word) {
  const id = typeof EXERCISE_PHOTOS === 'undefined' ? '' : EXERCISE_PHOTOS[word];
  return id ? `<span class="ex-photo" aria-hidden="true"><img src="./exercise-photos/${id}-0.jpg" alt="" loading="lazy"><img class="ex-end" src="./exercise-photos/${id}-1.jpg" alt="" loading="lazy"></span>` : '';
}
function pic(word, scope = '') {
  const art = PIC_ART[PIC_NAMES[`${scope}/${word}`] || PIC_NAMES[word]];
  return art ? `<svg class="pic" aria-hidden="true" viewBox="0 0 ${art[0]} ${art[1]}">${art[2]}</svg>` : '';
}

const BODY_BOX = {front: '0 0 724 1448', back: '724 0 724 1448'};
const BODY_NAMES = {
  body: {
    front: {hair: 'i capelli', head: 'il viso', neck: 'il collo', trapezius: 'il collo', deltoids: 'la spalla', chest: 'il petto', biceps: 'il braccio', triceps: 'il braccio', elbow: 'il gomito', forearm: 'l’avambraccio', wrist: 'il polso', hands: 'la mano', abs: 'la pancia', obliques: 'il fianco', navel: 'l’ombelico', adductors: 'la coscia', quadriceps: 'la coscia', knees: 'il ginocchio', tibialis: 'lo stinco', calves: 'il polpaccio', ankles: 'la caviglia', feet: 'il piede'},
    back: {hair: 'i capelli', head: 'la testa', neck: 'la nuca', trapezius: 'la schiena', deltoids: 'la spalla', 'upper-back': 'la schiena', 'lower-back': 'la zona lombare', triceps: 'il braccio', forearm: 'l’avambraccio', hands: 'la mano', gluteal: 'il sedere', adductors: 'la coscia', hamstring: 'la coscia', calves: 'il polpaccio', ankles: 'la caviglia', feet: 'il tallone'}},
  muscles: {
    front: {trapezius: 'il trapezio', deltoids: 'i deltoidi', chest: 'i pettorali', biceps: 'i bicipiti', triceps: 'i tricipiti', forearm: 'gli avambracci', abs: 'gli addominali', obliques: 'gli obliqui', adductors: 'gli adduttori', quadriceps: 'i quadricipiti', calves: 'i polpacci'},
    back: {trapezius: 'il trapezio', deltoids: 'i deltoidi', 'upper-back': 'i dorsali', 'lower-back': 'i lombari', triceps: 'i tricipiti', forearm: 'gli avambracci', gluteal: 'i glutei', adductors: 'gli adduttori', hamstring: 'i femorali', calves: 'i polpacci'}}
};
/* Small places that the drawing has no shape for: x, y, radius. */
const BODY_DOTS = {elbow: [[148, 540, 20], [576, 540, 20]], wrist: [[88, 706, 17], [636, 706, 17]], navel: [[362, 612, 13]]};

const bodyRun = {kind: 'body', game: null};
const bodyWord = name => gymData.all.find(row => row.it === name);
function bodySide(kind, side) {
  const names = BODY_NAMES[kind][side];
  const shape = (slug, inner) => names[slug] ? `<g class="bm-part" data-name="${esc(names[slug])}" role="button" tabindex="0" aria-label="${esc(bodyWord(names[slug])?.en || names[slug])}" onclick="bmTap(this)" onkeydown="if(event.key==='Enter')bmTap(this)">${inner}</g>` : `<g class="bm-rest">${inner}</g>`;
  const dots = kind === 'body' && side === 'front' ? Object.entries(BODY_DOTS).map(([slug, list]) => shape(slug, list.map(([x, y, size]) => `<circle class="bm-dot" cx="${x}" cy="${y}" r="${size}"/>`).join(''))).join('') : '';
  return `<svg viewBox="${BODY_BOX[side]}" role="group" aria-label="${side === 'front' ? 'Front of the body' : 'Back of the body'}">${PIC_BODY[side].map(([slug, paths]) => shape(slug, paths.map(path => `<path d="${path}"/>`).join(''))).join('')}${dots}</svg>`;
}
function bodyMap(kind) {
  bodyRun.kind = kind; bodyRun.game = null;
  return `<div class="card bm"><div class="bm-out" id="bmOut" role="status">${bmHint()}</div><div class="bm-sides"><figure>${bodySide(kind, 'front')}<figcaption>Front</figcaption></figure><figure>${bodySide(kind, 'back')}<figcaption>Back</figcaption></figure></div><button onclick="bmGame()">Game: find it on the body</button></div>`;
}
const bmHint = () => `<p><b>Tap the body</b><br><span class="muted">See the name and hear it.</span></p>`;
function bmPaint(name, look) { document.querySelectorAll('.bm-part').forEach(part => { if (part.dataset.name === name) part.classList.add(look); }); }
function bmClean() { document.querySelectorAll('.bm-part').forEach(part => part.classList.remove('is-on', 'is-bad')); }
const bmName = name => { const row = bodyWord(name); return `<p><b lang="it">${esc(name)}</b> ${audioBtn(name)}<br><span>${esc(row?.en || '')}</span>${row?.extra && row.part === 'body' ? `<br><span class="muted">Plural: <i lang="it">${esc(row.extra)}</i></span>` : ''}</p>`; };
window.bmTap = part => {
  const name = part.dataset.name, game = bodyRun.game;
  bmClean();
  if (!game) { bmPaint(name, 'is-on'); $('bmOut').innerHTML = bmName(name); speak(name); return; }
  if (game.wait) return;
  const want = game.list[game.i];
  if (name === want) {
    game.right += game.missed ? 0 : 1; game.wait = true; if (!game.missed) addXP(1);
    bmPaint(name, 'is-on'); $('bmOut').innerHTML = `<p><b class="wo-ok">✓ Correct!</b> <b lang="it">${esc(name)}</b><br><span>${esc(bodyWord(name)?.en || '')}</span></p>`;
    setTimeout(() => { if (bodyRun.game !== game || !$('bmOut')) return; game.i++; game.missed = game.wait = false; bmClean(); bmAsk(); }, 1100);
  } else {
    game.missed = true; bmPaint(name, 'is-bad');
    $('bmOut').innerHTML = `<p>That is <b lang="it">${esc(name)}</b> (${esc(bodyWord(name)?.en || '')}).<br>Now find: <b lang="it">${esc(want)}</b> ${audioBtn(want)}</p>`;
  }
};
window.bmGame = () => {
  const names = [...new Set(['front', 'back'].flatMap(side => Object.values(BODY_NAMES[bodyRun.kind][side])))];
  bodyRun.game = {list: v6shuffle(names).slice(0, 8), i: 0, right: 0, missed: false, wait: false};
  bmClean(); bmAsk(); $('bmOut').scrollIntoView({block: 'center'});
};
function bmAsk() {
  const game = bodyRun.game, name = game.list[game.i];
  if (!name) { bodyRun.game = null; $('bmOut').innerHTML = `<p><b>${game.right} of ${game.list.length} right the first time</b><br><span class="muted">Tap the body to learn, or play again.</span></p>`; return; }
  $('bmOut').innerHTML = `<p><small>${game.i + 1} of ${game.list.length}</small><br>Tap: <b lang="it">${esc(name)}</b> ${audioBtn(name)}</p>`;
  speak(name);
}

/* Small body with the muscles of an exercise in red. The drawing is stored once and coloured through CSS variables. */
const MUSCLE_SLUGS = {petto: ['chest'], pettorali: ['chest'], spalle: ['deltoids'], deltoidi: ['deltoids'], tricipiti: ['triceps'], bicipiti: ['biceps'], dorsali: ['upper-back'], romboidi: ['upper-back'], trapezio: ['trapezius'], lombari: ['lower-back'], schiena: ['upper-back', 'lower-back'], glutei: ['gluteal'], femorali: ['hamstring'], quadricipiti: ['quadriceps'], gambe: ['quadriceps', 'hamstring', 'calves'], polpacci: ['calves'], avambracci: ['forearm'], addominali: ['abs'], obliqui: ['obliques'], core: ['abs', 'obliques'], adduttori: ['adductors'], abduttori: ['gluteal'],
  corpo: ['chest', 'deltoids', 'triceps', 'biceps', 'upper-back', 'trapezius', 'lower-back', 'gluteal', 'hamstring', 'quadriceps', 'calves', 'forearm', 'abs', 'obliques', 'adductors']};
document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${['front', 'back'].map(side => `<symbol id="mm-${side}" viewBox="${BODY_BOX[side]}">${PIC_BODY[side].map(([slug, paths]) => `<path style="fill:var(--m-${slug},var(--m-off))" d="${paths.join('')}"/>`).join('')}</symbol>`).join('')}</svg>`);
function muscleMap(text) {
  const slugs = [...new Set((String(text).toLowerCase().match(/[a-zàèéìòù]+/g) || []).flatMap(word => MUSCLE_SLUGS[word] || []))];
  if (!slugs.length) return '';
  const has = side => PIC_BODY[side].some(([slug]) => slugs.includes(slug));
  return `<span class="mm" style="${slugs.map(slug => `--m-${slug}:var(--accent)`).join(';')}" aria-hidden="true">${['front', 'back'].filter(has).map(side => `<svg viewBox="0 0 724 1448"><use href="#mm-${side}" width="724" height="1448"/></svg>`).join('')}</span>`;
}
