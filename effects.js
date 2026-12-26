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
    no: [[0, 311, .2, .13, 'tone', 294], [.15, 247, .34, .13, 'tone', 220]],
    row: [[0, 784, .3, .18, 'bell'], [.08, 988, .3, .18, 'bell'], [.16, 1175, .3, .18, 'bell'], [.24, 1568, .7, .2, 'bell'], [.3, 900, .3, .05, 'air', 4200]],
    done: [[0, 523, .4, .17, 'bell'], [.12, 659, .4, .17, 'bell'], [.24, 784, .4, .17, 'bell'], [.36, 1047, .9, .2, 'bell'], [.36, 659, .8, .1, 'bell'], [.36, 262, .7, .12, 'tone'], [.56, 1319, .8, .14, 'bell'], [.7, 1568, .9, .12, 'bell'], [.3, 800, .6, .05, 'air', 5200]],
    end: [[0, 523, .4, .13, 'bell'], [.15, 587, .5, .13, 'bell']],
    crunch: [[0, 1900, .05, .3, 'bite'], [.045, 1300, .06, .24, 'bite'], [.13, 1700, .04, .14, 'bite'], [.2, 1100, .05, .1, 'bite']],
    boing: [[0, 180, .32, .2, 'pluck', 620], [.6, 200, .22, .13, 'pluck', 560]], hello: [[0, 659, .3, .14, 'bell'], [.13, 880, .45, .15, 'bell']]
  };
  let noise = null;
  function note(at, pitch, length, volume, kind, to) {
    const out = audio.createGain(); out.connect(audio.destination); out.gain.setValueAtTime(.0001, at);
    if (kind === 'air' || kind === 'bite') {
      if (!noise) { noise = audio.createBuffer(1, audio.sampleRate, audio.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      const n = audio.createBufferSource(), f = audio.createBiquadFilter(); n.buffer = noise; f.type = 'bandpass'; f.Q.value = kind === 'air' ? .8 : 1.4; f.frequency.setValueAtTime(pitch, at); if (to) f.frequency.exponentialRampToValueAtTime(to, at + length);
      out.gain.linearRampToValueAtTime(volume, at + (kind === 'air' ? length * .45 : .004)); out.gain.exponentialRampToValueAtTime(.0001, at + length); n.connect(f).connect(out); n.start(at, Math.random() * .5); n.stop(at + length + .02); return;
    }
    out.gain.linearRampToValueAtTime(volume, at + (kind === 'tone' ? .025 : .005)); out.gain.exponentialRampToValueAtTime(.0001, at + length);
    for (const [times, loud, short] of kind === 'bell' ? [[1, 1, 1], [3.93, .22, .25], [9.2, .06, .1]] : kind === 'tone' ? [[1, .8, 1], [2, .2, 1]] : [[1, 1, 1]]) {
      const o = audio.createOscillator(), g = audio.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(pitch * times, at); if (to) o.frequency.exponentialRampToValueAtTime(to * times, at + length * (kind === 'pluck' ? .7 : 1)); g.gain.setValueAtTime(loud, at); if (short < 1) g.gain.exponentialRampToValueAtTime(.0001, at + length * short); o.connect(g).connect(out); o.start(at); o.stop(at + length + .03);
    }
  }
  let audio = null, rest = 0, row = 0;
  const log = [];
  function play(name) {
    log.push(name);
    if (!isOn()) return;
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      audio ||= new Audio();
      const start = () => {
        const now = audio.currentTime + .01;
        /* Every right answer in a row sounds one step higher. */
        const up = name === 'ok' ? 2 ** ([0, 2, 4, 5, 7][Math.max(0, row - 1) % 5] / 12) : 1;
        TUNES[name].forEach(([at, pitch, length, volume, kind, to]) => note(now + at, pitch * up, length, volume, kind, to));
      };
      if (audio.state === 'running') start(); else audio.resume().then(start, () => {});
      /* Let go of the phone's audio afterwards, so the microphone and the Italian voice are not disturbed. */
      clearTimeout(rest); rest = setTimeout(() => audio.suspend().catch(() => {}), 1400);
    } catch (e) { /* No sound is never a reason to stop the lesson. */ }
  }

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
  const RIGHT = '.eq-right, .j-tip.is-ok, .lp-yes, .lp-feedback.is-right, .wo-ok', WRONG = '.eq-wrong, .j-tip.is-no, .lp-no, .lp-feedback.is-wrong, .wo-bad';
  const place = () => `${current}|${courseId}|${current === 'nativescene' ? nativeTalkData.S.id + nativeTalkData.S.tab : ''}`;
  /* A number from 0 to 1 when something has just been finished, otherwise null. */
  function finished() {
    if (current === 'fastrun') { const run = fastData.run; return run && run.i >= run.steps.length ? run.right / Math.max(1, run.right + run.wrong) : null; }
    if (current === 'session7') return jRun && jRun.i >= jRun.queue.length ? jRun.right / Math.max(1, jRun.right + jRun.wrong) : null;
    if (current === 'nativescene') { const {S, scenes} = nativeTalkData, scene = scenes.find(item => item.id === S.id); return S.tab === 'speak' && scene && S.turn >= scene.lines.length && S.said ? 1 : null; }
    if (current === 'course5' && courseId !== null && lessonWorkshops.has(courseId)) { const run = lessonRun(courseId), total = lessonWorkshops.get(courseId).questions.length; return run.qi >= total && run.picks.length >= total ? run.picks.filter((pick, k) => pick === lessonWorkshops.get(courseId).questions[k][2]).length / total : null; }
    const score = document.querySelector('#page .hero4 h1')?.textContent.trim().match(/^(\d+)\s*\/\s*(\d+)$/);
    return score ? score[1] / Math.max(1, score[2]) : null;
  }
  let seen = {place: '', right: 0, wrong: 0, done: false};
  function look() {
    const page = $('page'), now = {place: place(), right: page.querySelectorAll(RIGHT).length, wrong: page.querySelectorAll(WRONG).length}, mark = finished();
    now.done = mark !== null;
    const same = now.place === seen.place, old = seen; seen = now;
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

  /* ---------- Switch in Profile ---------- */
  window.fxToggle = () => { state.effects = !isOn(); save(); render(); if (isOn()) { play('done'); celebrate(2, 'Bravo!'); } else stop(); };
  const oldProfile = VIEWS.profile4;
  VIEWS.profile4 = () => { const html = oldProfile(), at = html.indexOf('</section>') + 10; return html.slice(0, at) + `<section class="card yay-card"><h2>Sounds and celebration</h2><button role="switch" aria-checked="${isOn()}" class="${isOn() ? 'active' : ''}" onclick="fxToggle()">${isOn() ? 'On' : 'Off'}</button></section>` + html.slice(at); };
  window.fxData = {log, look, celebrate, play};
})();
