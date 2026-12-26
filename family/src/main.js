import {makeTheatre} from './play.js';
import {INFO, ORDER, MORE, NOPE} from './people.js';
import {OWN} from './own.js';
import TALKS from './talks.json';
{
const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* A step is: say, en, ask, right answer, wrong answers, and what the character does. */
const TALK = {
  nina: [
    {say: 'Ciao! Io sono Nina. E tu, come ti chiami?', en: 'Hi! I am Nina. And you, what is your name?', move: 'salutare', ask: 'Answer Nina', ok: 'Ciao Nina, mi chiamo…', no: ['Buonanotte, Nina!', 'Ho due pomodori.'], after: 'Piacere!', afterEn: 'Nice to meet you!'},
    {say: 'Guarda! Che cosa faccio?', en: 'Look! What am I doing?', act: 'raccogliere', ask: 'What is Nina doing?', ok: 'Raccogli i pomodori.', no: ['Mangi la pizza.', 'Dormi.'], after: 'Sì! Raccolgo i pomodori.', afterEn: 'Yes! I am picking the tomatoes.'},
    {say: 'Ho fame!', en: '', ask: 'What does Nina mean?', ok: 'I am hungry', no: ['I am cold', 'I am late'], after: 'Che buona la pizza!', afterEn: 'How good the pizza is!', then: 'mangiare'},
    {say: 'Come stai oggi?', en: 'How are you today?', ask: 'Answer Nina', ok: 'Bene, grazie. E tu?', no: ['Sono le tre.', 'A domani!'], after: 'Benissimo!', afterEn: 'Very well!', then: 'ballare'},
    {say: 'Sono stanca… Buonanotte!', en: '', ask: 'What does Nina want to do?', ok: 'Dormire', no: ['Correre', 'Ballare'], after: 'Buonanotte!', afterEn: 'Good night!', then: 'dormire'}],
  beppe: [
    {say: 'Buongiorno! Che cosa prende?', en: 'Good morning! What will you have?', move: 'salutare', ask: 'Order from Beppe', ok: 'Un caffè, per favore.', no: ['Sono un caffè.', 'Dov’è la stazione?'], after: 'Subito!', afterEn: 'Right away!'},
    {say: 'Che cosa faccio?', en: 'What am I doing?', act: 'bere', ask: 'What is Beppe doing?', ok: 'Beve un caffè.', no: ['Mangia una mela.', 'Lava le tazze.'], after: 'Sì! Bevo un caffè.', afterEn: 'Yes! I am drinking a coffee.'},
    {say: 'Un euro e venti, grazie.', en: '', ask: 'How much is it?', ok: '€1.20', no: ['€1.12', '€20.00'], after: 'Perfetto!', afterEn: 'Perfect!'},
    {say: 'Che cosa faccio adesso?', en: 'What am I doing now?', act: 'cantare', ask: 'What is Beppe doing?', ok: 'Canta una canzone.', no: ['Apre la porta.', 'Beve un tè.'], after: 'Canto bene, vero?', afterEn: 'I sing well, don’t I?'},
    {say: 'Buona giornata!', en: 'Have a nice day!', ask: 'Answer Beppe', ok: 'Grazie, anche a Lei!', no: ['Prego, sono Beppe.', 'No, è rosso.'], after: 'Arrivederci!', afterEn: 'Goodbye!', then: 'salutare'}],
  karim: [
    {say: 'Ciao, io sono Karim! Da dove vieni?', en: 'Hi, I am Karim! Where do you come from?', move: 'salutare', ask: 'Answer Karim', ok: 'Vengo da…', no: ['Vado a letto.', 'Costa poco.'], after: 'Che bello!', afterEn: 'How nice!'},
    {say: 'Che cosa faccio?', en: 'What am I doing?', act: 'correre', ask: 'What is Karim doing?', ok: 'Corri.', no: ['Dormi.', 'Bevi.'], after: 'Sì! Corro ogni mattina.', afterEn: 'Yes! I run every morning.'},
    {say: 'Sono in ritardo!', en: '', ask: 'What does Karim mean?', ok: 'I am late', no: ['I am tired', 'I am ready'], after: 'Devo correre!', afterEn: 'I have to run!', then: 'correre'},
    {say: 'Andiamo a prendere un caffè?', en: 'Shall we go for a coffee?', ask: 'Say yes to Karim', ok: 'Sì, volentieri!', no: ['No, mai!', 'È di Karim.'], after: 'Andiamo!', afterEn: 'Let’s go!', then: 'camminare'},
    {say: 'Ci vediamo dopo!', en: '', ask: 'What does Karim mean?', ok: 'See you later!', no: ['I can’t see you!', 'Look at that!'], after: 'Ciao ciao!', afterEn: 'Bye bye!', then: 'salutare'}]
};
Object.assign(TALK, MORE);
const POKE = {head: ['Attenzione al mio naso!', 'Careful with my nose!'], body: ['Smettila! Mi fai il solletico!', 'Stop it! You are tickling me!']};
/* ---------- Voice and sounds ---------- */
const MEN = /luca|cosimo|diego|giuseppe|riccardo|benigno|calimero|cataldo|gianni|lisandro|rinaldo/i, MEN2 = /reed|eddy|rocko/i, WOMEN = /alice|federica|emma|paola|elsa|isabella|google/i;
const VOICE = {nina: {like: [WOMEN], pitch: 1.2, rate: .92}, karim: {like: [MEN, MEN2], pitch: 1.02, plain: .72, rate: .92}, marco: {like: [MEN, MEN2], pitch: .84, plain: .6, rate: 1.08}, giulia: {like: [WOMEN], pitch: 1, rate: .88}, pina: {like: [/grandma|nonna/i, WOMEN], pitch: .86, rate: .78}, rossi: {like: [MEN, MEN2], pitch: .9, plain: .62, rate: .84}, rita: {like: [WOMEN], pitch: .92, rate: 1}, sofia: {like: [WOMEN], pitch: 1.65, rate: .98}, micio: {like: [WOMEN], pitch: 1.95, rate: 1.05}, pepe: {like: [MEN, MEN2], pitch: .62, plain: .42, rate: .7}, beppe: {like: [MEN, /grandpa|nonno/i, MEN2], pitch: .76, plain: .5, rate: .8}};
let speech = 0, line = null, talker = null;
/* Each person has recorded sentences, kept in one file. If a sentence is missing, the phone's own Italian voice reads it. */
const packs = {}, player = new Audio(); let ready = false;
const load = id => packs[id] ||= fetch(id.startsWith('talk:') ? `./talk-${id.slice(5)}.json` : `./voice-${id}.json`).then(r => r.ok ? r.json() : {}).catch(() => { delete packs[id]; return {}; });
const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
function wake() { if (ready) return; ready = true; player.src = SILENT; player.play().catch(() => { ready = false; }); }
function hush() { speech++; try { player.pause(); speechSynthesis.cancel(); } catch (e) {} if (talker) talker.talking = false; }
function speak(id, text, done) {
  hush(); const a = talker = stage.actor(id), n = speech; let over = false;
  const end = () => { if (over || n !== speech) return; over = true; a.talking = false; done?.(); };
  load(id).then(pack => { if (n !== speech) return; if (!pack[text]) { phone(id, text, end, a); return; }
    player.onended = end; player.onerror = () => { if (n === speech) phone(id, text, end, a); }; player.onplaying = () => { if (n === speech) a.talking = true; }; player.src = 'data:audio/mpeg;base64,' + pack[text]; player.play().catch(() => { if (n === speech) phone(id, text, end, a); }); setTimeout(end, 14000); });
}
function phone(id, text, end, a) {
  const guess = 500 + text.length * 72 / VOICE[id].rate; a.talking = true;
  try { const u = new SpeechSynthesisUtterance(text.replace('…', '')), w = VOICE[id], all = speechSynthesis.getVoices().filter(v => /^it/i.test(v.lang)); let v; for (const like of w.like) if (v = all.find(x => like.test(x.name))) break; const own = v || !w.plain; v ||= all.find(x => WOMEN.test(x.name)) || all[0]; u.lang = 'it-IT'; u.rate = w.rate; u.pitch = own ? w.pitch : w.plain; if (v) u.voice = v; let began = false; u.onstart = () => began = true; u.onend = () => setTimeout(end, began ? 0 : guess); speechSynthesis.speak(u); setTimeout(() => { if (!began) end(); }, guess); setTimeout(end, guess * 2.2); } catch (e) { setTimeout(end, guess); }
}
/* The app around this page: points, saved progress and the sound switch. */
let app = null; try { app = parent !== window && parent.familyLink || null; } catch (e) {}
let audio; function ring(notes) { if (app && !app.sound()) return; try { audio ||= new (window.AudioContext || webkitAudioContext)(); audio.resume(); notes.forEach(([at, f, l]) => { const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + at; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.14, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + l); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + l); }); } catch (e) {} }
const GOOD = [[0, 659, .14], [.1, 988, .28]], BAD = [[0, 233, .18], [.13, 185, .28]], END = [[0, 523, .18], [.13, 659, .18], [.26, 784, .18], [.39, 1047, .5]];
function confetti(n) { if (calm) return; $('fly').innerHTML = Array.from({length: n}, (_, i) => `<i style="left:${Math.random() * 100}%;top:${-20 - Math.random() * 90}px;background:${['#ffc93c', '#ff4b5c', '#2fb67c', '#3b7ddd', '#fff'][i % 5]};--x:${Math.random() * 80 - 40}px;animation-delay:${Math.random() * .3}s"></i>`).join(''); setTimeout(() => $('fly').innerHTML = '', 2300); }
/* ---------- Pages ---------- */
const stage = makeTheatre($('stage')); let who = '', step = 0, mode = 'home', tries = 0, quiet = 0, busy = false, right = 0, timer = 0;
const later = (f, ms) => { clearTimeout(timer); timer = setTimeout(f, ms); };
function bubble(it, en) { line = it; $('say').hidden = false; $('say').querySelector('b').textContent = it; $('say').querySelector('small').textContent = en || ''; fit(); }
function say(it, en, move, done) { bubble(it, en); const a = stage.actor(who); a.play(move || 'talk'); speak(who, it, () => { if (a.move === 'talk') a.play('idle'); done?.(); }); quiet = 0; }
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'], talked = app ? app.talked() : {}; let tab = 'talks', level = app?.level() || 'A1';
const face = id => `<img src="face-${id}.jpg" alt="" width="72" height="72">`, seen = app ? app.seen() : {}, built = {}, tile = id => `<button data-who="${id}" class="${seen[id] ? 'yes' : ''}">${face(id)}<span>${INFO[id].n}</span><small>${INFO[id].d}</small></button>`;
function home() {
  mode = 'home'; who = ''; hush(); clearTimeout(timer); $('say').hidden = $('back').hidden = $('bar').hidden = $('box').hidden = true; $('photo').hidden = $('title').hidden = false; $('title').textContent = 'My Italian family';
  document.body.classList.remove('long', 'playing'); $('log').hidden = true; stage.bust(false); const doneIn = l => TALKS.filter(t => t.level === l && talked[t.id] !== undefined).length;
  $('low').innerHTML = `<div class="tabs"><button data-tab="talks" class="${tab === 'talks' ? 'on' : ''}">Long talks</button><button data-tab="people" class="${tab === 'people' ? 'on' : ''}">People</button></div>` + (tab === 'people'
    ? `<p><b>Choose a person.</b> They talk to you in Italian.</p><div class="who">${ORDER.map(tile).join('')}</div>`
    : `<div class="levels">${LEVELS.map(l => `<button data-level="${l}" class="${l === level ? 'on' : ''}">${l}<small>${doneIn(l)}/${TALKS.filter(t => t.level === l).length}</small></button>`).join('')}</div>${TALKS.filter(t => t.level === level).map(t => `<button class="talk" data-long="${t.id}">${face(t.who)}<span><b lang="it">${t.it}</b><small>${t.en}</small><small>${INFO[t.who].n} · ${t.turns.length} lines${talked[t.id] !== undefined ? ` · <b>✓ ${talked[t.id]}%</b>` : ''}</small></span></button>`).join('')}`);
  savedNote(); scrollTo(0, 0);
}
/* Tells the learner when every recording is on the phone. */
async function savedNote() { if (!app || !('caches' in window)) return; try { const name = (await caches.keys()).find(n => n.startsWith('italian-academy-voices-')), n = name ? (await (await caches.open(name)).keys()).length : 0; if (mode !== 'home') return; let p = $('saved'); if (!p) { p = document.createElement('p'); p.id = 'saved'; p.className = 'note'; $('low').append(p); } p.textContent = n >= 35 ? '✓ All voices are saved. Works offline.' : `Saving voices for offline: ${n} of 35`; if (n < 35) setTimeout(savedNote, 2500); } catch (e) {} }
function meet(id) {
  who = id; mode = 'meet'; hush(); load(id); clearTimeout(timer); $('photo').hidden = $('bar').hidden = true; $('box').hidden = $('back').hidden = $('title').hidden = $('say').hidden = false; $('title').textContent = INFO[id].n; $('say').querySelector('b').textContent = '…'; $('say').querySelector('small').textContent = ''; $('wait').hidden = !!built[id]; const n = INFO[id].n;
  $('low').innerHTML = `<button class="go" id="talk">Talk with ${n}</button><button id="card">Who is ${n}?</button><button id="tell">Tell ${n} what to do</button>`; scrollTo(0, 0);
  setTimeout(() => { if (who !== id) return; stage.stage(id, [id]); built[id] = 1; fit(); stage.jump(); $('wait').hidden = true; if (mode === 'meet') say(...INFO[id].hi, 'salutare', () => { if (mode === 'meet') stage.actor(id).play('idle'); }); }, 60);
}
function card() { mode = 'card'; const p = INFO[who]; $('low').innerHTML = `<div class="card">${p.card.map((c, i) => `<button data-line="${i}"><b lang="it">${c[0]}</b><small>${c[1]}</small></button>`).join('')}</div><h2>${p.n} knows</h2><div class="who">${p.pals.map(tile).join('')}</div><button class="go" id="talk">Talk with ${p.n}</button>`; tellLine(0, true); }
function tellLine(i, on) { const c = INFO[who].card[i]; document.querySelectorAll('[data-line]').forEach((b, k) => b.classList.toggle('yes', k === i)); say(c[0], c[1], '', () => { if (on && mode === 'card' && i < 3) later(() => { if (mode === 'card') tellLine(i + 1, true); }, 700); }); }
/* ---------- Long talks: they say a short line, you answer, and so on to the end ---------- */
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]), bare = w => w.replace(/[.,!?…“”:;]/g, ''); let L = null;
function voice(text, pack, done, actor) { hush(); const n = speech; let over = false; const end = () => { if (over || n !== speech) return; over = true; if (actor) actor.talking = false; done?.(); }; load(pack).then(p => { if (n !== speech) return; if (!p[text]) { setTimeout(end, 900); return; } if (actor) talker = actor; player.onended = end; player.onerror = () => setTimeout(end, 900); player.onplaying = () => { if (actor && n === speech) actor.talking = true; }; player.src = 'data:audio/mpeg;base64,' + p[text]; player.play().catch(() => setTimeout(end, 900)); setTimeout(end, 15000); }); }
function longTalk(id) {
  const t = TALKS.find(x => x.id === id); L = {t, i: 0, tries: 0, right: 0, total: 0, wait: 0, pack: 'talk:' + id}; who = t.who; mode = 'long'; hush(); clearTimeout(timer); load(L.pack); document.body.classList.remove('playing'); document.body.classList.add('long');
  $('photo').hidden = $('title').hidden = $('say').hidden = true; $('box').hidden = $('back').hidden = $('bar').hidden = $('log').hidden = false; $('bar').firstElementChild.style.width = '0'; $('log').innerHTML = `<p class="note"><b lang="it">${t.it}</b> · ${t.en}<br>Tap a line to hear it again${easy() ? '' : ' and see the English'}.</p>`; $('low').innerHTML = ''; $('wait').hidden = !!built[who]; scrollTo(0, 0);
  setTimeout(() => { if (L?.t !== t) return; stage.stage(who, [who]); built[who] = 1; stage.bust(true); fit(); stage.jump(); $('wait').hidden = true; stage.actor(who).play('salutare', 1.8, 'listen'); later(step1, 900); }, 60);
}
const easy = () => L.t.level[0] === 'A';
function put(side, x, hidden) { const b = document.createElement('button'); b.className = 'line ' + side + (hidden ? ' secret' : '') + (easy() || side === 'me' ? '' : ' no-en'); b.innerHTML = `<b lang="it"></b><small></small>`; b.firstChild.textContent = hidden ? '🎧 Listen…' : x.it; b.lastChild.textContent = hidden ? '' : x.en; b.onclick = () => { if (!b.classList.contains('secret')) b.classList.remove('no-en'); if (mode !== 'long' || L.busy) return; const a = side === 'me' ? null : stage.actor(who); voice(x.it, L.pack, null, a); }; $('log').append(b); down(); return b; }
const down = () => setTimeout(() => $('log').scrollTo({top: 1e6, behavior: calm ? 'auto' : 'smooth'}), 30);
function step1() {
  const t = L.t, x = t.turns[L.i]; $('bar').firstElementChild.style.width = L.i / (t.turns.length + t.check.length) * 100 + '%'; L.tries = 0; L.wait = 0; L.busy = true;
  if (!x) { check(0); return; }
  const a = stage.actor(who);
  if (x.k === 's' || x.k === 'l') { $('low').innerHTML = ''; const b = put('them', x, x.k === 'l'); a.play('talk'); voice(x.it, L.pack, () => { if (a.move === 'talk') a.play('listen'); if (x.k === 's') { L.i++; later(step1, 250); } else hear(x, b); }, a); return; }
  L.busy = false; L.total++; const say = `<p class="ask">${x.k === 'pick' ? `Answer ${INFO[who].n}` : `Say: <b>${x.en}</b>`}</p>`;
  if (x.k === 'pick') { $('low').innerHTML = say + shuffle([x.it, ...x.no]).map(o => `<button data-ans="${o === x.it ? 1 : 0}" lang="it">${o}</button>`).join(''); }
  else if (x.k === 'gap') { $('low').innerHTML = say + `<p class="gap" lang="it">${x.gap.replace('___', '<i>&nbsp;</i>')}</p><div class="three">${shuffle(x.opt).map(o => `<button data-ans="${o === x.opt[0] ? 1 : 0}" lang="it">${o}</button>`).join('')}</div>`; }
  else { const words = x.it.split(' ').map(bare).filter(Boolean), other = shuffle(t.turns.filter(y => y.k !== x.k && y !== x).flatMap(y => y.it.split(' ').map(bare)).filter(w => w.length > 2 && !words.some(v => v.toLowerCase() === w.toLowerCase()))); L.words = words; L.put = []; $('low').innerHTML = say + `<div class="built" lang="it" aria-label="Your sentence"></div><div class="bank">${shuffle([...words, ...other.slice(0, easy() ? 1 : 3)]).map((w, i) => `<button data-word="${i}" lang="it">${w}</button>`).join('')}</div>`; }
  down();
}
function hear(x, b) { L.busy = false; L.total++; const t = L.t, no = shuffle(t.turns.filter(y => (y.k === 's' || y.k === 'l') && y !== x && Math.abs(y.en.length - x.en.length) < 22)).slice(0, 2); L.secret = [x, b]; $('low').innerHTML = `<p class="ask">What did ${INFO[who].n} say? <button data-again="1">🔊 Again</button></p>` + shuffle([x, ...no]).map(o => `<button data-ans="${o === x ? 1 : 0}">${o.en}</button>`).join(''); down(); }
function good() {
  const x = L.t.turns[L.i], a = stage.actor(who); L.busy = true; if (!L.tries) { L.right++; if (app) app.right(); else ring(GOOD); } else ring([[0, 659, .1]]); const secret = x.k === 'l';
  if (secret) { const [, b] = L.secret; b.classList.remove('secret', 'no-en'); b.firstChild.textContent = x.it; b.lastChild.textContent = x.en; } later(() => { $('low').innerHTML = ''; if (!secret) put('me', x); a.play(secret ? 'nod' : 'listen'); const on = () => { L.i++; later(step1, 200); }; if (secret) later(on, 700); else voice(x.it, L.pack, on); }, 420);
}
function bad(b) { L.tries++; ring(BAD); b?.classList.add('no', 'off'); if (b) b.disabled = true; const a = stage.actor(who); a.play('wrong', 1.5, 'listen'); L.wait = 0; }
function word(b) {
  const x = L.t.turns[L.i], box = document.querySelector('.built'); if (L.busy) return; L.wait = 0;
  if (b.dataset.word !== undefined) { if (L.put.length >= L.words.length) return; L.put.push(b.textContent); b.style.visibility = 'hidden'; const c = document.createElement('button'); c.textContent = b.textContent; c.lang = 'it'; c.dataset.back = b.dataset.word; box.append(c); }
  else { const at = [...box.children].indexOf(b); L.put.splice(at, 1); document.querySelector(`[data-word="${b.dataset.back}"]`).style.visibility = ''; b.remove(); return; }
  if (L.put.length < L.words.length) return;
  if (L.put.join(' ') === L.words.join(' ')) { box.classList.add('yes'); good(); return; }
  bad(); L.busy = true; box.classList.add('no'); const w = L.t; setTimeout(() => { if (L?.t !== w || mode !== 'long') return; L.busy = false; box.classList.remove('no'); let ok = 0; while (L.put[ok] === L.words[ok]) ok++; [...box.children].slice(ok).forEach(c => { document.querySelector(`[data-word="${c.dataset.back}"]`).style.visibility = ''; c.remove(); }); L.put.length = ok; if (L.tries > 1) document.querySelector('.ask').innerHTML = `Copy it: <b lang="it">${x.it}</b>`; }, 1100);
}
function check(n) {
  const c = L.t.check[n]; mode = 'long'; L.busy = false; L.n = n; $('bar').firstElementChild.style.width = (L.t.turns.length + n) / (L.t.turns.length + L.t.check.length) * 100 + '%';
  if (!c) { finishLong(); return; } L.total++; $('low').innerHTML = `<p class="ask">Did you understand? Question ${n + 1} of ${L.t.check.length}</p><p><b>${c[0]}</b></p><div class="two"><button data-tf="1">True</button><button data-tf="0">False</button></div>`; down();
}
function truth(b) { if (L.busy) return; const ok = (b.dataset.tf === '1') === L.t.check[L.n][1]; L.busy = true; b.classList.add(ok ? 'yes' : 'no'); if (ok) { L.right++; if (app) app.right(); else ring(GOOD); stage.actor(who).play('nod', .9, 'listen'); } else { ring(BAD); document.querySelector(`[data-tf="${b.dataset.tf === '1' ? 0 : 1}"]`).classList.add('yes'); stage.actor(who).play('wrong', 1.2, 'listen'); } later(() => check(L.n + 1), ok ? 900 : 1700); }
function finishLong() { mode = 'over'; const t = L.t, p = Math.round(L.right / L.total * 100), k = TALKS.indexOf(t), next = TALKS[k + 1]; talked[t.id] = Math.max(p, talked[t.id] ?? 0); app?.talkDone(t.id, talked[t.id]); $('bar').firstElementChild.style.width = '100%'; if (p >= 60) { ring(END); confetti(70); } stage.actor(who).play('right', 1.8, OWN[who][k % 5][0]); $('low').innerHTML = `<h2>${p}% right the first time</h2><button class="go" id="replay">▶ Listen to the whole talk</button>${next ? `<button data-long="${next.id}">Next: ${next.level} · <span lang="it">${next.it}</span></button>` : ''}<button data-long="${t.id}">Do it again</button><button id="lessons">All lessons</button>`; down(); }
function replay(i = 0) { mode = 'replay'; document.body.classList.add('playing'); const x = L.t.turns[i], all = [...document.querySelectorAll('#log .line')], a = stage.actor(who); all.forEach((b, k) => b.classList.toggle('now', k === i)); if (!x) { mode = 'over'; document.body.classList.remove('playing'); a.play('salutare', 2, 'idle'); $('replay').textContent = '▶ Listen to the whole talk'; return; } $('log').scrollTo({top: all[i].offsetTop - $('log').offsetTop - $('log').clientHeight / 2 + 30, behavior: calm ? 'auto' : 'smooth'}); const me = x.k !== 's' && x.k !== 'l'; a.play(me ? 'listen' : 'talk'); voice(x.it, L.pack, () => later(() => { if (mode === 'replay') replay(i + 1); }, 300), me ? null : a); }
function ask() {
  mode = 'talk'; tries = 0; busy = false; const s = TALK[who][step]; $('title').hidden = true; $('bar').hidden = false; $('bar').firstElementChild.style.width = step / TALK[who].length * 100 + '%';
  const list = [s.ok, ...s.no].sort(() => Math.random() - .5); $('low').innerHTML = `<h2>${s.ask}</h2>${list.map(o => `<button data-pick="${s.ok === o ? 1 : 0}">${o}</button>`).join('')}`;
  say(s.say, s.en, s.act || s.move, () => { if (!busy && !s.act) stage.actor(who).play('listen'); });
}
function pick(b) {
  if (busy) return; const s = TALK[who][step], a = stage.actor(who); quiet = 0;
  if (b.dataset.pick === '1') { busy = true; if (!tries) right++; b.classList.add('yes'); document.querySelectorAll('[data-pick="0"]').forEach(x => x.classList.add('off')); if (app) app.right(); else ring(GOOD); confetti(26); a.play('right', 1.7); bubble(s.after, s.afterEn); speak(who, s.after, () => {}); $('bar').firstElementChild.style.width = (step + 1) / TALK[who].length * 100 + '%'; later(() => { if (s.then) a.play(s.then); else a.play('idle'); }, 1700); $('low').insertAdjacentHTML('beforeend', '<button class="go" id="next">Next</button>'); $('next').scrollIntoView({block: 'nearest', behavior: calm ? 'auto' : 'smooth'}); }
  else { tries++; b.classList.add('no', 'off'); b.disabled = true; ring(BAD); const no = NOPE[who] || ['Mmm, no. Riprova!', 'Hmm, no. Try again!']; a.play('wrong', 1.9, s.act || 'listen'); bubble(...no); speak(who, no[0], () => { if (!busy && mode === 'talk') bubble(s.say, s.en); }); }
}
function finish() { mode = 'end'; seen[who] = 1; app?.finished(who); ring(END); confetti(70); const n = TALK[who].length; $('low').innerHTML = `<h2>Bravo! ${right} of ${n} right the first time</h2><button class="go" id="tell">Tell ${INFO[who].n} what to do</button><button id="again">Talk again</button><button id="home">Choose another person</button>`; say('Bravo! Sei fantastico!', 'Well done! You are fantastic!', 'ballare'); }
function tell() { mode = 'tell'; $('bar').hidden = true; $('title').hidden = false; $('title').textContent = `Tell ${INFO[who].n}…`; $('low').innerHTML = `<div class="two">${OWN[who].map((d, i) => `<button data-do="${i}"><span lang="it">${d[1]}</span><small>${d[2]}</small></button>`).join('')}</div>`; if (who === 'pina' || who === 'rossi') $('low').insertAdjacentHTML('beforeend', `<p>With ${INFO[who].n} you use the polite form: <b lang="it">Lei</b>.</p>`); say('Dimmi! Che cosa faccio?', 'Tell me! What shall I do?', '', () => { if (mode === 'tell' && stage.actor(who).move === 'idle') stage.actor(who).play('listen'); }); }
document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });
document.addEventListener('click', e => {
  wake();
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset; quiet = 0;
  if (d.who) { document.body.classList.remove('long'); $('log').hidden = true; stage.bust(false); meet(d.who); } else if (d.long) longTalk(d.long); else if (d.tab) { tab = d.tab; home(); } else if (d.level) { level = d.level; home(); }
  else if (d.ans) { if (L.busy) return; if (d.ans === '1') { b.classList.add('yes'); good(); } else bad(b); } else if (d.word !== undefined || d.back !== undefined) word(b); else if (d.tf) truth(b); else if (d.again) { const x = L.secret[0]; voice(x.it, L.pack, null, stage.actor(who)); }
  else if (b.id === 'replay') { if (mode === 'replay') { mode = 'over'; document.body.classList.remove('playing'); hush(); clearTimeout(timer); b.textContent = '▶ Listen to the whole talk'; } else { b.textContent = '■ Stop'; replay(); } } else if (b.id === 'lessons') home(); else if (b.classList.contains('line')) return; else if (d.line) { clearTimeout(timer); tellLine(+d.line); } else if (b.id === 'card') card(); else if (d.pick) pick(b); else if (d.do) { const x = OWN[who][d.do]; clearTimeout(timer); document.querySelectorAll('[data-do]').forEach(q => q.classList.toggle('yes', q === b)); say(x[3], x[4], x[0]); }
  else if (b.id === 'talk' || b.id === 'again') { step = right = 0; ask(); } else if (b.id === 'tell') tell(); else if (b.id === 'next') { clearTimeout(timer); if (++step < TALK[who].length) ask(); else finish(); }
  else if (b.id === 'back' || b.id === 'home') home(); else if (b.id === 'hear' && line) { const a = stage.actor(who); if (['idle', 'listen'].includes(a.move)) a.play('talk'); speak(who, line, () => { if (a.move === 'talk') a.play(mode === 'talk' ? 'listen' : 'idle'); }); }
});
/* Eyes follow the finger; a tap on the person makes them laugh. */
const spot = e => { const r = $('box').getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2]; }; let rest = 0;
addEventListener('pointermove', e => { stage.look(...spot(e)); clearTimeout(rest); rest = setTimeout(stage.rest, 1600); }); addEventListener('pointerdown', e => { stage.look(...spot(e)); clearTimeout(rest); rest = setTimeout(stage.rest, 1600); });
$('box').addEventListener('click', e => { const hit = stage.touch(...spot(e)); if (!hit) return; quiet = 0; const a = stage.actor(who), back = a.move, keep = [line, $('say').querySelector('small').textContent], p = POKE[hit.part]; if (['boop', 'tickle', 'right'].includes(back) || mode === 'long' && L.busy || mode === 'replay') return; if (mode === 'long' || mode === 'over') { a.play(hit.part === 'head' ? 'boop' : 'tickle', 1.4, back === 'talk' ? 'listen' : back); ring([[0, 700, .08], [.08, 880, .1]]); return; } a.play(hit.part === 'head' ? 'boop' : 'tickle', 1.5, ['talk', 'salutare'].includes(back) ? 'idle' : back); ring(hit.part === 'head' ? [[0, 520, .1], [.07, 780, .14]] : [[0, 700, .08], [.08, 880, .08], [.16, 1040, .12]]); bubble(...p); speak(who, p[0], () => { if (line === p[0]) bubble(...keep); }); });
function fit() { const b = $('box'); if (b.clientWidth) stage.size(b.clientWidth, b.clientHeight); } new ResizeObserver(fit).observe($('box'));
let last = 0; function tick(now) { const dt = Math.min(.1, (now - last) / 1000 || .016); last = now; if (!document.hidden && mode !== 'home' && built[who]) { stage.draw(dt); quiet += dt; if (mode === 'long' && L && !L.busy) { L.wait += dt; const a = stage.actor(who); if (L.wait > 7 && a.move === 'listen') { L.wait = -6; a.play(OWN[who][Math.floor(Math.random() * 5)][0], 5, 'listen'); } } if (quiet > 14 && mode === 'talk' && !busy && !stage.actor(who).talking) { quiet = 0; const s = TALK[who][step]; bubble('Ci sei ancora?', 'Are you still there?'); const a = stage.actor(who); a.play('salutare', 2.4, s.act || 'listen'); speak(who, 'Ci sei ancora?', () => { if (!busy && mode === 'talk') bubble(s.say, s.en); }); } } requestAnimationFrame(tick); }
try { speechSynthesis.getVoices(); } catch (e) {}
home(); const wanted = app?.open?.(); if (wanted) { const t = TALKS.find(x => x.id === wanted); if (t) { level = t.level; longTalk(wanted); } } requestAnimationFrame(tick);
}
