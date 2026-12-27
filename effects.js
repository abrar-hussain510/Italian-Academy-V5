'use strict';

/* Soft sounds for right and wrong answers, and a small celebration at the end of a quiz, session, conversation or lesson.
   Sounds are made in the browser, so nothing is downloaded. The page itself is never changed. Off switch: Profile. Loaded last. */
(function () {
  const isOn = () => state.effects !== false, calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Sounds: [start in seconds, frequency, length, loudness, kind, glides to] ----------
     bell = a soft wooden bell, pluck = a short drop, air = moving air, bite = a crunchy bite, tone = a plain soft tone */
  const TUNES = {
    tap: [[0, 520, .06, .07, 'pluck', 380]], pop: [[0, 420, .09, .16, 'pluck', 860]], swish: [[0, 700, .2, .05, 'air', 2600]],
    ok: [[0, 784, .32, .2, 'bell'], [.09, 1175, .5, .22, 'bell']],
    no: [[0, 415, .17, .17, 'horn', 392], [.17, 311, .36, .19, 'horn', 262]],
    almost: [[0, 659, .16, .15, 'horn'], [.16, 659, .26, .13, 'horn', 622]], again: [[0, 587, .2, .1, 'bell'], [.1, 494, .3, .1, 'bell']],
    /* Three hops and a rising tune: as long as the bunny needs to cross the screen. */
    row: [[0, 784, .3, .18, 'bell'], [.12, 988, .3, .18, 'bell'], [.24, 1175, .3, .18, 'bell'], [.36, 1568, .5, .2, 'bell'], [.1, 170, .16, .2, 'pluck', 420], [.62, 190, .16, .2, 'pluck', 470], [1.14, 210, .16, .2, 'pluck', 520], [.72, 1175, .3, .16, 'bell'], [.84, 1568, .3, .16, 'bell'], [.96, 1976, .4, .16, 'bell'], [1.26, 1568, .8, .18, 'bell'], [1.26, 2349, .9, .12, 'bell'], [1.2, 900, .5, .05, 'air', 5200]],
    done: [[0, 523, .4, .17, 'bell'], [.14, 659, .4, .17, 'bell'], [.28, 784, .4, .17, 'bell'], [.42, 1047, .6, .2, 'bell'], [.42, 262, .5, .13, 'tone'], [.72, 880, .3, .16, 'bell'], [.86, 1047, .3, .16, 'bell'], [1.0, 1319, .6, .2, 'bell'], [1.0, 349, .5, .13, 'tone'], [1.34, 1175, .3, .16, 'bell'], [1.48, 1319, .3, .16, 'bell'], [1.62, 1568, 1.2, .2, 'bell'], [1.62, 1047, 1.2, .12, 'bell'], [1.62, 262, 1.0, .14, 'tone'], [1.7, 2093, 1.1, .09, 'bell'], [.3, 800, .6, .05, 'air', 5200], [1.55, 900, .8, .06, 'air', 6000],
      ...Array.from({length: 26}, (_, i) => [.5 + i * .085 + (i * 7 % 5) * .012, 1150 + (i * 13 % 7) * 130, .05, .05 + .05 * Math.sin(i / 25 * Math.PI), 'bite'])],
    hops: [[.05, 170, .13, .09, 'pluck', 380], [.42, 180, .13, .09, 'pluck', 400]],
    /* The opening film: falls, looks out, leaps, lands, bites, cheers. */
    opening: [[.05, 3000, .24, .08, 'air', 700], [.28, 190, .2, .3, 'pluck', 90], [.58, 170, .12, .16, 'pluck', 110], [.54, 520, .1, .14, 'pluck', 880], [.62, 700, .1, .14, 'pluck', 1190], [.8, 880, .1, .12, 'pluck', 1300], [.88, 1175, .12, .12, 'pluck', 1500], [1.1, 180, .42, .28, 'pluck', 780], [1.1, 500, .5, .1, 'air', 5000], [1.46, 1319, .5, .16, 'bell'], [1.52, 1760, .6, .13, 'bell'], [1.5, 4500, .4, .06, 'air', 900], [1.92, 220, .28, .36, 'pluck', 80], [1.94, 330, .4, .16, 'horn', 160],
      [2.42, 1900, .05, .34, 'bite'], [2.465, 1300, .06, .26, 'bite'], [2.55, 1700, .04, .16, 'bite'], [2.66, 1500, .05, .16, 'bite'], [2.8, 1500, .05, .14, 'bite'], [3, 523, .4, .16, 'bell'], [3.07, 659, .4, .16, 'bell'], [3.14, 784, .4, .16, 'bell'], [3.21, 1047, .5, .17, 'bell'], [3.32, 1047, 1, .15, 'bell'], [3.32, 1319, 1, .15, 'bell'], [3.32, 1568, 1, .15, 'bell'], [3.32, 262, .7, .14, 'tone'], [3.54, 2093, .7, .1, 'bell'], [2.95, 1200, .6, .05, 'air', 7000]],
    end: [[0, 523, .4, .13, 'bell'], [.15, 587, .5, .13, 'bell']],
    crunch: [[0, 1900, .05, .3, 'bite'], [.045, 1300, .06, .24, 'bite'], [.13, 1700, .04, .14, 'bite'], [.2, 1100, .05, .1, 'bite']],
    boing: [[0, 180, .32, .2, 'pluck', 620], [.6, 200, .22, .13, 'pluck', 560]], hello: [[0, 659, .3, .14, 'bell'], [.13, 880, .45, .15, 'bell']],
    laugh: [[.05, 700, .09, .15, 'pluck', 980], [.2, 760, .09, .15, 'pluck', 1040], [.35, 700, .09, .15, 'pluck', 960], [.5, 640, .09, .14, 'pluck', 880], [.65, 580, .12, .13, 'pluck', 780]],
    love: [[0, 784, .5, .13, 'bell'], [.16, 988, .5, .13, 'bell'], [.32, 1319, .8, .14, 'bell']], clap: [.24, .48, .72, .97, 1.21, 1.45].map((t, i) => [t, 1500, .06, i % 2 ? .2 : .26, 'bite']),
    wow: [[0, 420, .3, .18, 'pluck', 1250], [.28, 1319, .6, .14, 'bell']], dizzy: [[0, 900, .4, .1, 'tone', 600], [.4, 760, .4, .1, 'tone', 500], [.8, 620, .4, .1, 'tone', 400], [1.2, 1568, .3, .08, 'bell'], [1.35, 1319, .4, .08, 'bell']],
    dance: [523, 659, 784, 659, 587, 740, 880, 1047].map((f, i) => [i * .2, f, .22, .13, 'bell']).concat([0, .4, .8, 1.2].map(t => [t, 160, .12, .2, 'pluck', 80]))
  };
  let noise = null;
  function note(at, pitch, length, volume, kind, to) {
    const out = audio.createGain(); out.connect(bus); out.gain.setValueAtTime(.0001, at);
    if (kind === 'air' || kind === 'bite') {
      if (!noise) { noise = audio.createBuffer(1, audio.sampleRate, audio.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      const n = audio.createBufferSource(), f = audio.createBiquadFilter(); n.buffer = noise; f.type = 'bandpass'; f.Q.value = kind === 'air' ? .8 : 1.4; f.frequency.setValueAtTime(pitch, at); if (to) f.frequency.exponentialRampToValueAtTime(to, at + length);
      out.gain.linearRampToValueAtTime(volume, at + (kind === 'air' ? length * .45 : .004)); out.gain.exponentialRampToValueAtTime(.0001, at + length); n.connect(f).connect(out); n.start(at, Math.random() * .5); n.stop(at + length + .02); return;
    }
    out.gain.linearRampToValueAtTime(volume, at + (kind === 'tone' ? .025 : kind === 'horn' ? .012 : .005)); out.gain.exponentialRampToValueAtTime(.0001, at + length);
    for (const [times, loud, short] of kind === 'bell' ? [[1, 1, 1], [3.93, .22, .25], [9.2, .06, .1]] : kind === 'tone' ? [[1, .8, 1], [2, .2, 1]] : kind === 'horn' ? [[1, .5, 1], [2, .42, .9], [3, .24, .7], [4, .1, .5]] : [[1, .8, 1], [2, .35, .8]]) {
      const o = audio.createOscillator(), g = audio.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(pitch * times, at); if (to) o.frequency.exponentialRampToValueAtTime(to * times, at + length * (kind === 'pluck' ? .7 : 1)); g.gain.setValueAtTime(loud, at); if (short < 1) g.gain.exponentialRampToValueAtTime(.0001, at + length * short); o.connect(g).connect(out); o.start(at); o.stop(at + length + .03);
    }
  }
  let audio = null, rest = 0, row = 0;
  const log = [];
  /* An iPhone lets sound start only from a tap, and stops it after a call, the microphone or another app. So every tap makes the sound ready (wake),
     it stays ready while you practise, and it lets go at once when the microphone starts (hush). */
  let bus = null, asleep = 0;
  const session = type => { try { if (navigator.audioSession) navigator.audioSession.type = type; } catch (e) { /* older phone */ } };
  function make() { const Audio = window.AudioContext || window.webkitAudioContext; if (!Audio) return null; audio = new Audio(); noise = null; bus = audio.createDynamicsCompressor(); bus.threshold.value = -14; bus.ratio.value = 5; const loud = audio.createGain(); loud.gain.value = 1.5; loud.connect(bus); bus.connect(audio.destination); bus = loud; return audio; }
  function wake() {
    if (!isOn()) return;
    try {
      if (audio && (audio.state === 'closed' || asleep && Date.now() - asleep > 700 && audio.state !== 'running')) { audio.close?.().catch(() => {}); audio = null; }
      if (!audio && !make()) return; if (audio.state !== 'running') { session('playback'); asleep ||= Date.now(); audio.resume().then(() => { asleep = 0; }, () => {}); } later();
    } catch (e) { /* No sound is never a reason to stop the lesson. */ }
  }
  function later() { clearTimeout(rest); rest = setTimeout(hush, 20000); }
  function hush() { clearTimeout(rest); asleep = 0; session('auto'); try { if (audio?.state === 'running') audio.suspend().catch(() => {}); } catch (e) { /* nothing to stop */ } }
  function play(name) {
    log.push(name);
    if (!isOn()) return;
    try {
      if (!audio) wake(); if (!audio) return; const mine = audio, asked = Date.now();
      const start = () => {
        if (mine !== audio || Date.now() - asked > 600) return; asleep = 0;
        const now = audio.currentTime + .01;
        /* Every right answer in a row sounds one step higher. */
        const up = name === 'ok' ? 2 ** ([0, 2, 4, 5, 7][Math.max(0, row - 1) % 5] / 12) : 1;
        TUNES[name].forEach(([at, pitch, length, volume, kind, to]) => note(now + at, pitch * up, length, volume, kind, to));
      };
      if (audio.state === 'running') start(); else { wake(); audio.resume().then(start, () => {}); }
      later();
    } catch (e) { /* No sound is never a reason to stop the lesson. */ }
  }
  const MIC = '.lp-mic, [class*="mic"], [onclick*="isten("], [onclick*="record"], [onclick*="micStart"]';
  const tapped = e => { if (!e.target.closest?.(MIC)) wake(); };
  function listen(doc) { doc.addEventListener('touchend', tapped, {capture: true, passive: true}); doc.addEventListener('click', tapped, true); }
  listen(document);
  document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });
  /* The microphone comes first. */
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (Speech?.prototype?.start) { const start = Speech.prototype.start; Speech.prototype.start = function () { hush(); return start.apply(this, arguments); }; }
  if (navigator.mediaDevices?.getUserMedia) { const ask = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices); navigator.mediaDevices.getUserMedia = wants => { hush(); return ask(wants); }; }

  /* ---------- Celebration: confetti, and the little red train crossing the screen ---------- */
  const TRAIN = '<svg viewBox="0 0 230 62" aria-hidden="true"><path d="M8 14h150q44 0 62 34v4H8q-6 0-6-6V20q0-6 6-6z" fill="#d62a3c"/><path d="M2 40h214l4 8v4H8q-6 0-6-6z" fill="#fff"/><path d="M2 46h217v6H8q-6 0-6-6z" fill="#c22437"/><g fill="#cfe9f7"><rect x="14" y="21" width="24" height="14" rx="3"/><rect x="46" y="21" width="24" height="14" rx="3"/><rect x="78" y="21" width="24" height="14" rx="3"/><rect x="110" y="21" width="24" height="14" rx="3"/><path d="M144 21h16q18 0 30 14h-46z"/></g><g fill="#14285a"><circle cx="34" cy="54" r="7"/><circle cx="70" cy="54" r="7"/><circle cx="136" cy="54" r="7"/><circle cx="172" cy="54" r="7"/></g></svg>';
  const COLORS = ['#0b6e44', '#c22437', '#ffc73a', '#3f8fd9', '#ffffff', '#14285a'];
  let party = null;
  function stop() { party?.box.remove(); if (party) cancelAnimationFrame(party.frame); party = null; }
  function celebrate(size, title) {
    if (!isOn()) return;
    stop();
    const box = document.createElement('div');
    box.className = 'yay-party' + (calm() ? ' is-calm' : ''); box.setAttribute('aria-hidden', 'true');
    box.innerHTML = `${title ? `<b class="yay-title">${title}</b>` : ''}${size > 1 && !calm() ? `<canvas></canvas><div class="yay-train">${TRAIN}</div>` : calm() ? '' : '<canvas></canvas>'}`;
    document.body.append(box);
    party = {box, frame: 0}; window.fxData?.onParty?.(box, size > 1);
    const canvas = box.querySelector('canvas'), length = size > 1 ? 3400 : 1700;
    if (!canvas) { setTimeout(() => { if (party?.box === box) stop(); }, 1800); return; }
    const wide = innerWidth, high = innerHeight, ratio = Math.min(2, devicePixelRatio || 1), pen = canvas.getContext('2d');
    canvas.width = wide * ratio; canvas.height = high * ratio; pen.scale(ratio, ratio);
    const bits = Array.from({length: size > 1 ? 110 : 36}, (_, k) => ({x: wide / 2 + (Math.random() - .5) * wide * (size > 1 ? .9 : .4), y: size > 1 ? -20 - Math.random() * high * .45 : high * .3, vx: (Math.random() - .5) * (size > 1 ? 1.6 : 6), vy: size > 1 ? 2 + Math.random() * 2.6 : -3 - Math.random() * 4, turn: Math.random() * 6, spin: (Math.random() - .5) * .3, w: 6 + Math.random() * 6, h: 8 + Math.random() * 7, color: COLORS[k % COLORS.length], round: k % 5 === 0}));
    const from = performance.now(); let last = from;
    const draw = now => {
      const step = Math.min(3, (now - last) / 16.7); last = now;
      pen.clearRect(0, 0, wide, high); pen.globalAlpha = Math.max(0, Math.min(1, (length - (now - from)) / 500));
      bits.forEach(bit => {
        bit.vy += .07 * step; bit.x += bit.vx * step; bit.y += bit.vy * step; bit.turn += bit.spin * step;
        pen.save(); pen.translate(bit.x, bit.y); pen.rotate(bit.turn); pen.scale(1, Math.abs(Math.cos(bit.turn * 1.4)) * .8 + .2); pen.fillStyle = bit.color;
        if (bit.round) { pen.beginPath(); pen.arc(0, 0, bit.w / 2, 0, 7); pen.fill(); } else pen.fillRect(-bit.w / 2, -bit.h / 2, bit.w, bit.h);
        pen.restore();
      });
      if (now - from < length) party.frame = requestAnimationFrame(draw); else if (party?.box === box) stop();
    };
    party.frame = requestAnimationFrame(draw);
  }

  /* ---------- When: watch the page for a new result ---------- */
  let lastSound = 0;
  function answered(right) {
    if (Date.now() - lastSound < 200) return;
    lastSound = Date.now(); row = right ? row + 1 : 0; window.fxData?.onAnswer?.(right);
    if (right && row % 5 === 0) { play('row'); celebrate(1, `${row} in a row!`); }
    else play(right ? 'ok' : 'no');
  }
  const RIGHT = '.fb.ok, .eq-right, .j-tip.is-ok, .lp-yes, .lp-feedback.is-right, .wo-ok', WRONG = '.fb.no, .eq-wrong, .j-tip.is-no, .lp-no, .lp-feedback.is-wrong, .wo-bad';
  const place = () => `${current}|${courseId}|${current === 'nativescene' ? nativeTalkData.S.id + nativeTalkData.S.tab : ''}`;
  /* A number from 0 to 1 when something has just been finished, otherwise null. */
  function finished() {
    if (current === 'fastrun') { const run = fastData.run; return run && run.i >= run.steps.length ? run.right / Math.max(1, run.right + run.wrong) : null; }
    if (current === 'famrun') { const run = famQuiz.run; return run && run.i >= run.steps.length ? run.right / Math.max(1, run.right + run.wrong) : null; }
    if (current === 'mywordsrun') { const run = myWords.run; return run && run.i >= run.steps.length ? run.right / Math.max(1, run.right + run.wrong) : null; }
    if (current === 'session7') return jRun && jRun.i >= jRun.queue.length ? jRun.right / Math.max(1, jRun.right + jRun.wrong) : null;
    if (current === 'nativescene') { const {S, scenes} = nativeTalkData, scene = scenes.find(item => item.id === S.id); return S.tab === 'speak' && scene && S.turn >= scene.lines.length && S.said ? 1 : null; }
    if (current === 'course5' && courseId !== null && lessonWorkshops.has(courseId)) { const run = lessonRun(courseId), total = lessonWorkshops.get(courseId).questions.length; return run.qi >= total && run.picks.length >= total ? run.picks.filter((pick, k) => pick === lessonWorkshops.get(courseId).questions[k][2]).length / total : null; }
    const score = document.querySelector('#page .hero4 h1')?.textContent.trim().match(/^(\d+)\s*\/\s*(\d+)$/);
    return score ? score[1] / Math.max(1, score[2]) : null;
  }
  let seen = {place: '', right: 0, wrong: 0, done: false};
  function look(records) {
    const page = $('page'), now = {place: place(), right: page.querySelectorAll(RIGHT).length, wrong: page.querySelectorAll(WRONG).length}, mark = finished();
    now.done = mark !== null;
    const same = now.place === seen.place, old = seen; seen = now;
    /* New feedback in the same box, such as a second try. */
    const box = Array.isArray(records) && same && !now.done && records.filter(record => record.target !== page).flatMap(record => [...record.addedNodes]).filter(node => node.nodeType === 1 && node.isConnected);
    if (box && box.length) { const has = q => box.some(node => node.matches(q) || node.querySelector(q)); if (has('.fb.meh')) return play('almost'); if (has(WRONG)) return answered(false); if (has(RIGHT)) return answered(true); }
    if (!same) { if (!old.place.startsWith(current + '|')) row = 0; return; }
    if (now.done && !old.done) {
      const words = ['Perfetto!', 'Bravo!'];
      lastSound = Date.now();
      if (mark >= .6) { play('done'); setTimeout(() => celebrate(2, mark === 1 ? words[0] : words[1]), 60); } else play('end');
    } else if (!now.done) { if (now.wrong > old.wrong) answered(false); else if (now.right > old.right) answered(true); }
  }
  new MutationObserver(look).observe($('page'), {childList: true, subtree: true});
  /* Right answers that leave no mark on the page, such as a spoken line in a conversation. */
  const oldXP = addXP;
  addXP = function (points) { oldXP(points); if (points <= 5) setTimeout(() => { if (!seen.done) answered(true); }, 30); };

  /* Exercises that go on without showing feedback. */
  const wrap = (name, after) => { const old = window[name]; if (typeof old === 'function') window[name] = function () { const before = after.before?.(), out = old.apply(this, arguments); after(before); return out; }; };
  const level = before => answered(pl.score > before); level.before = () => pl.score; wrap('answerPlacement', level);
  const chat = before => { if (chatState.log.length > before && chatState.log.at(-1).verdict !== 'ok') { row = 0; play('almost'); } }; chat.before = () => chatState.log.length; wrap('sendChat', chat);
  wrap('cardAgain', () => { row = 0; play('again'); });
  /* "Start" and "Try again" of a quiz that is already open. */
  for (const name of ['hwStart', 'prStart', 'tqStart', 'tqMenu', 'eqStart', 'gwStart', 'fwStart']) { const quiz = before => { if (before === current) { render(); window.scrollTo(0, 0); } }; quiz.before = () => current; wrap(name, quiz); }

  /* ---------- Switch in Profile ---------- */
  window.fxToggle = () => { state.effects = !isOn(); save(); render(); if (isOn()) { play('done'); celebrate(2, 'Bravo!'); } else stop(); };
  const oldProfile = VIEWS.profile4;
  VIEWS.profile4 = () => { const html = oldProfile(), at = html.indexOf('</section>') + 10; return html.slice(0, at) + `<section class="card yay-card"><h2>Sounds and celebration</h2><button role="switch" aria-checked="${isOn()}" class="${isOn() ? 'active' : ''}" onclick="fxToggle()">${isOn() ? 'On' : 'Off'}</button></section>` + html.slice(at); };
  window.fxData = {log, look, celebrate, play, listen, hush, answered};
})();
