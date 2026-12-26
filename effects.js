'use strict';

/* Soft sounds for right and wrong answers, and a small celebration at the end of a quiz, session, conversation or lesson.
   Sounds are made in the browser, so nothing is downloaded. The page itself is never changed. Off switch: Profile. Loaded after lang-ui.js. */
(function () {
  const isOn = () => state.effects !== false, calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ur = LANG === 'ur';

  /* ---------- Sounds: [start in seconds, frequency, length, loudness] ---------- */
  const TUNES = {
    ok: [[0, 659, .12, .16], [.09, 988, .22, .16]],
    no: [[0, 233, .16, .13], [.12, 185, .24, .11]],
    row: [[0, 659, .1, .15], [.08, 784, .1, .15], [.16, 988, .1, .15], [.24, 1319, .3, .16]],
    done: [[0, 523, .16, .16], [.13, 659, .16, .16], [.26, 784, .16, .16], [.39, 1047, .5, .18], [.39, 659, .5, .09]],
    end: [[0, 523, .18, .12], [.15, 587, .3, .12]]
  };
  let audio = null, rest = 0;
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
        TUNES[name].forEach(([at, pitch, length, volume]) => {
          const tone = audio.createOscillator(), gain = audio.createGain();
          tone.type = name === 'no' ? 'sine' : 'triangle'; tone.frequency.value = pitch;
          gain.gain.setValueAtTime(0, now + at); gain.gain.linearRampToValueAtTime(volume, now + at + .015); gain.gain.exponentialRampToValueAtTime(.0001, now + at + length);
          tone.connect(gain).connect(audio.destination); tone.start(now + at); tone.stop(now + at + length + .03);
        });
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
    box.className = 'fx-party' + (calm() ? ' is-calm' : ''); box.setAttribute('aria-hidden', 'true'); box.dataset.keep = '';
    box.innerHTML = `${title ? `<b class="fx-title ${ur ? 'u' : ''}" ${ur ? 'dir="rtl"' : ''}>${title}</b>` : ''}${size > 1 && !calm() ? `<canvas></canvas><div class="fx-train">${TRAIN}</div>` : calm() ? '' : '<canvas></canvas>'}`;
    document.body.append(box);
    party = {box, frame: 0};
    const canvas = box.querySelector('canvas'), length = size > 1 ? 2600 : 1300;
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
  let row = 0, lastSound = 0;
  function answered(right) {
    if (Date.now() - lastSound < 200) return;
    lastSound = Date.now(); row = right ? row + 1 : 0;
    if (right && row % 5 === 0) { play('row'); celebrate(1, ur ? `لگاتار ${row} صحیح!` : `${row} in a row!`); }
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
      const words = ur ? ['پرفیکٹ!', 'شاباش!'] : ['Perfetto!', 'Bravo!'];
      lastSound = Date.now();
      if (mark >= .6) { play('done'); setTimeout(() => celebrate(2, mark === 1 ? words[0] : words[1]), 60); } else play('end');
    } else if (!now.done) { if (now.wrong > old.wrong) answered(false); else if (now.right > old.right) answered(true); }
  }
  new MutationObserver(look).observe($('page'), {childList: true, subtree: true});
  /* Right answers that leave no mark on the page, such as a spoken line in a conversation. */
  const oldXP = addXP;
  addXP = function (points) { oldXP(points); if (points <= 5) setTimeout(() => { if (!seen.done) answered(true); }, 30); };

  /* ---------- Switch in Profile ---------- */
  window.fxToggle = () => { state.effects = !isOn(); save(); render(); if (isOn()) { play('done'); celebrate(2, ur ? 'شاباش!' : 'Bravo!'); } else stop(); };
  const oldProfile = VIEWS.profile4;
  VIEWS.profile4 = () => { const html = oldProfile(), at = html.indexOf('</section>') + 10; return html.slice(0, at) + `<section class="card fx-card" data-keep><h2 ${ur ? 'class="u" dir="rtl"' : ''}>${ur ? 'آوازیں اور جشن' : 'Sounds and celebration'}</h2><button role="switch" aria-checked="${isOn()}" class="${isOn() ? 'active' : ''}" onclick="fxToggle()"><span ${ur ? 'class="u" dir="rtl"' : ''}>${isOn() ? (ur ? 'آن' : 'On') : ur ? 'آف' : 'Off'}</span></button></section>` + html.slice(at); };
  window.fxData = {log, look, celebrate, play};
})();
