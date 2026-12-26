'use strict';

/* The bunny (Tino) and all the movement and small sounds of the app. Pictures of the bunny are film sheets in tino/, drawn on a small canvas.
   motion.css holds the movements, effects.js the tunes. Nothing here changes a page's content: it only adds to it. Loaded last. */
(function () {
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches, sound = name => window.fxData?.play(name), $$ = (q, from = document) => [...from.querySelectorAll(q)];
  /* name: [pictures, per second, repeats, columns, width, height, and where the cut-out sits on the full picture: x, y, w, h] */
  const CLIPS = {"idle": [56, 14, 1, 9, 285, 331, 0.1125, 0.1849, 0.7736, 0.7512], "wave": [44, 22, 0, 8, 320, 354, 0.0542, 0.1302, 0.8681, 0.8035], "eat": [60, 12.5, 1, 7, 328, 323, 0.0736, 0.2023, 0.8917, 0.7349], "joy": [46, 24, 0, 7, 358, 412, 0.0167, 0.0, 0.9722, 0.9372], "yes": [26, 24, 0, 8, 323, 368, 0.0681, 0.0965, 0.8764, 0.8372], "sad": [35, 16, 0, 8, 298, 317, 0.0944, 0.2198, 0.8083, 0.7198], "think": [45, 14, 1, 9, 275, 326, 0.0889, 0.1977, 0.7458, 0.7407], "sleep": [48, 12, 1, 8, 290, 260, 0.0931, 0.3453, 0.7875, 0.5919], "run": [12, 20, 1, 10, 250, 426, 0.2361, 0.0326, 0.6778, 0.9674]};
  const BITES = [.56, 2.16, 3.76], sheets = new Map();
  function sheet(name) {
    let img = sheets.get(name); if (img) { sheets.delete(name); sheets.set(name, img); return img; }
    img = new Image(); img.decoding = 'async'; img.src = `./tino/b-${name}.webp`; sheets.set(name, img); if (sheets.size > 4) { const old = sheets.keys().next().value; sheets.delete(old); } return img;
  }
  const actors = new Map(), W = 360, H = 430; let frame = 0;
  function play(el, list, loud) { const a = actors.get(el); if (!a) return; a.list = list.split(' '); a.at = 0; a.k = 0; a.shown = -1; a.loud = loud; a.bite = 0; wake(); }
  function mount(el) {
    if (actors.has(el)) return; const canvas = document.createElement('canvas'), first = sheet('idle'); canvas.width = W; canvas.height = H; canvas.setAttribute('aria-hidden', 'true'); el.prepend(canvas);
    actors.set(el, {canvas, pen: canvas.getContext('2d'), list: ['idle'], at: 0, k: 0, shown: -1, bite: 0}); play(el, el.dataset.tino || 'idle', el.dataset.loud);
    if (getComputedStyle(el).pointerEvents !== 'none') el.addEventListener('click', e => { e.stopPropagation(); const tricks = ['eat idle', 'joy idle', 'wave idle'], n = el.trick = ((el.trick ?? -1) + 1) % 3; play(el, tricks[n], true); if (n === 1) sound('boing'); if (n === 2) sound('hello'); el.dispatchEvent(new CustomEvent('tino', {bubbles: true, detail: n})); });
  }
  function draw(now) {
    frame = 0; let busy = false;
    for (const [el, a] of actors) {
      if (!el.isConnected) { actors.delete(el); continue; }
      const name = a.list[a.k], [n, fps, loop, cols, w, h, x, y, ww, hh] = CLIPS[name], img = sheet(name); busy = true;
      if (!img.complete || !img.naturalWidth) continue;
      if (!a.at) a.at = now; const t = (now - a.at) / 1000; let i = calm() ? Math.floor(n * (name === 'idle' ? .1 : .4)) : Math.floor(t * fps);
      if (a.loud && name === 'eat' && a.bite < 3 && t > BITES[a.bite]) { a.bite++; sound('crunch'); }
      if (i >= n) { if (a.k < a.list.length - 1 && (!loop || !a.list.stay)) { a.k++; a.at = 0; continue; } i = loop ? i % n : n - 1; if (loop && i === 0) a.loud = false; }
      if (name + i === a.shown) continue; a.shown = name + i;
      const next = a.list[a.k + 1]; if (next) sheet(next);
      if (el.style.background !== 'none') el.style.background = 'none'; a.pen.clearRect(0, 0, W, H); a.pen.drawImage(img, i % cols * w, Math.floor(i / cols) * h, w, h, x * W, y * H, ww * W, hh * H);
    }
    if (busy && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function wake() { if (!frame && !document.hidden) frame = requestAnimationFrame(draw); }
  document.addEventListener('visibilitychange', wake);
  const body = clips => `<div class="t-body" data-tino="${clips}"><span class="t-shade"></span></div>`;

  /* ---------- Home: hello, and what to do next ---------- */
  const TALK = [['Mmm! Che buona la carota!', 'Mmm! This carrot is so good!'], ['Evviva! Sei bravissimo!', 'Hooray! You are great!'], ['Ciao ciao! Ci vediamo dopo!', 'Bye bye! See you later!']];
  function hello() {
    const hour = new Date().getHours(), day = hour < 13 ? 'Buongiorno!' : hour < 18 ? 'Buon pomeriggio!' : 'Buonasera!', daily = jDaily(), left = Object.keys(jGroups).filter(group => !daily.done[group]).length;
    const text = !left ? ['Che bravo! Hai finito per oggi.', 'Well done! You finished for today.', '', ''] : left < 4 ? ['Ancora un po’! Forza!', `Almost there: ${left} more ${left === 1 ? 'part' : 'parts'} today.`, 'Andiamo!', 'jStart()'] : [day, 'Ten minutes of Italian, then a carrot for me!', 'Andiamo!', 'jStart()'];
    return `<section class="t-home" aria-label="Tino the rabbit">${body(hour > 22 || hour < 6 ? 'sleep' : left ? 'wave idle' : 'eat idle')}<div class="t-say" aria-live="polite"><b lang="it" data-plain>${text[0]}</b><small>${text[1]}</small>${text[2] ? `<button onclick="${text[3]}" lang="it">${text[2]}</button>` : ''}</div></section>`;
  }
  document.addEventListener('tino', e => { const say = e.target.closest('.t-home')?.querySelector('.t-say'); if (!say) return; const [it, en] = TALK[e.detail]; say.querySelector('b').textContent = it; say.querySelector('small').textContent = en; say.style.animation = 'none'; void say.offsetWidth; say.style.animation = ''; });
  const oldHome = VIEWS.home6; VIEWS.home6 = () => hello() + oldHome();
  const oldFamily = VIEWS.family7; VIEWS.family7 = () => { const html = oldFamily(); setTimeout(() => { if (document.querySelector('.t-wait:not(.out)')) sound('hops'); }, 120); return `<div style="position:relative">${html.replace('onload="familyFit()"', 'onload="familyFit();motion.arrived(this)"')}<div class="t-wait">${body('run')}<span lang="it" data-plain>Arrivo!</span></div></div>`; };

  /* ---------- The bunny looks in after an answer ---------- */
  const YES = ['Bravo!', 'Esatto!', 'Ottimo!', 'Così si fa!', 'Perfetto!', 'Benissimo!'], NO = ['Quasi!', 'Riprova!', 'Coraggio!', 'Non fa niente!']; let turn = 0, gone = 0;
  function peek(right) {
    if (state.effects === false || current === 'family7' || document.querySelector('.j-tino')) return; clearTimeout(gone); document.getElementById('tPeek')?.remove();
    const box = document.createElement('div'); box.id = 'tPeek'; box.className = right ? '' : 'no'; box.setAttribute('aria-hidden', 'true'); box.innerHTML = `<b lang="it">${(right ? YES : NO)[turn++ % (right ? 6 : 4)]}</b>${body(right ? 'yes idle' : 'sad idle')}`; document.body.append(box); mount(box.lastChild);
    gone = setTimeout(() => { box.classList.add('out'); setTimeout(() => box.remove(), 300); }, 1500);
  }
  let finger = [innerWidth / 2, innerHeight / 2, 0];
  function spark(x, y, colors = ['#ffc73a', '#0b9a5b', '#ff8a1f', '#fff']) { if (calm()) return; for (let i = 0; i < 9; i++) { const s = document.createElement('i'), a = i / 9 * 6.28, r = 26 + Math.random() * 26; s.className = 't-spark'; s.style.cssText = `left:${x - 4}px;top:${y - 4}px;background:${colors[i % colors.length]}`; document.body.append(s); s.animate([{transform: 'scale(.4)', opacity: 1}, {transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) scale(1)`, opacity: 1, offset: .6}, {transform: `translate(${Math.cos(a) * r * 1.2}px,${Math.sin(a) * r * 1.2 + 14}px) scale(.2)`, opacity: 0}], {duration: 560, easing: 'cubic-bezier(.1,.7,.4,1)'}).onfinish = () => s.remove(); } }
  const oldXP = addXP; addXP = function (points) { oldXP(points); if (!(points > 0) || current === 'family7' && !points) return; const fresh = Date.now() - finger[2] < 1500, x = fresh ? finger[0] : innerWidth / 2, y = fresh ? finger[1] : innerHeight / 2, tag = document.createElement('div'); tag.className = 't-xp'; tag.setAttribute('aria-hidden', 'true'); tag.textContent = `+${points} XP`; tag.style.cssText = `left:${Math.max(8, Math.min(innerWidth - 84, x - 36))}px;top:${Math.max(60, y - 58)}px`; document.body.append(tag); setTimeout(() => tag.remove(), 1000); spark(x, y); };

  /* ---------- Taps, flying words, page changes ---------- */
  const PUT = '.j-tray button, .j-bank button, .bank button, .built button, .wo-ex button:not([data-wo])', QUIET = '.audio, [data-say], .lp-mic, [class*="mic"], [data-ws="back"], .w-tap, .t-body, [data-ans], [data-act], [data-verb], [data-pair], [data-tf], .j-options button, .lp-choice, .opt, .eq-choice, [onclick^="check"], [onclick^="runCoach"], [onclick^="sendChat"], [onclick^="card"], [onclick^="jCheck"]';
  function watch(doc, outer) {
    let fly = null; const shift = () => { const f = outer?.getBoundingClientRect(); return f ? [f.left, f.top] : [0, 0]; };
    doc.addEventListener('pointerdown', e => { const [x, y] = shift(); finger = [e.clientX + x, e.clientY + y, Date.now()]; }, true);
    doc.addEventListener('click', e => {
      const b = e.target.closest?.('button, summary, .line'); if (!b || b.disabled) return;
      if (b.matches(PUT)) { const r = b.getBoundingClientRect(); fly = {text: b.textContent.trim(), r, b}; sound('pop'); requestAnimationFrame(land); return; }
      if (b.closest('.bottom6')) { requestAnimationFrame(() => { const on = document.querySelector('.bottom6 [aria-current], .bottom6 .active'); on?.classList.add('m-hop'); setTimeout(() => on?.classList.remove('m-hop'), 500); }); }
      if (!b.matches(QUIET) && !b.classList.contains('lp-listening') && !doc.querySelector('.lp-listening')) sound('tap');
      if (/^(continue|next|start|avanti|andiamo|i knew it|not yet)\b/i.test(b.textContent.trim())) going = Date.now();
    }, true);
    function land() {
      if (!fly || calm()) return; const {text, r} = fly, same = [...doc.querySelectorAll(PUT)].filter(x => x.textContent.trim() === text && x.getBoundingClientRect().width && x.style.visibility !== 'hidden'); let best = null, far = 12;
      for (const x of same) { const q = x.getBoundingClientRect(), d = Math.hypot(q.left - r.left, q.top - r.top); if (d > far && (!best || x.closest('.j-tray, .built') || x === fly.b)) { best = [x, q]; far = same.length > 1 ? 12 : d; } }
      fly = null; if (!best) return; const [x, q] = best; x.animate([{transform: `translate(${r.left - q.left}px,${r.top - q.top}px)`, offset: 0}, {transform: `translate(${(r.left - q.left) * .12}px,${(r.top - q.top) * .12 - 6}px) scale(1.06)`, offset: .7}, {transform: 'none'}], {duration: 240, easing: 'cubic-bezier(.3,.7,.3,1)'});
    }
  }
  let going = 0, lastBar = {place: '', width: 0};
  const TABS = ['home6', 'path', 'plan4', 'practise7', 'grammar7', 'profile4', 'talk8'], page = $('page');
  function enter(kind) { if (calm()) return; page.classList.remove('m-in', 'm-next', 'm-back'); void page.offsetWidth; page.classList.add(kind); clearTimeout(enter.t); enter.t = setTimeout(() => page.classList.remove('m-in', 'm-next', 'm-back'), 700); }
  const oldGo = go; go = function (id) { const from = current; oldGo(id); if (current !== id) return; if (from !== id) enter(TABS.includes(id) ? 'm-in' : 'm-next'); };
  if (typeof back5 === 'function') { const oldBack = back5; back5 = function () { oldBack.apply(this, arguments); enter('m-back'); sound('swish'); }; }
  function after() {
    $$('[data-tino]').forEach(mount);
    const stop = page.querySelector('.j-unit li.is-next button'); if (stop && !stop.querySelector('.t-stop')) { const t = document.createElement('span'); t.className = 't-stop'; t.dataset.tino = 'idle'; stop.append(t); mount(t); }
    /* The next question slides in. */
    if (Date.now() - going < 500 && !page.querySelector('.j-tip.is-ok, .j-tip.is-no, .lp-feedback')) { going = 0; const part = page.querySelector('.j-ask'); if (part && !calm()) { [part, page.querySelector('.j-options, .j-bank, .j-card')].forEach(x => x?.animate([{opacity: 0, transform: 'translateX(70px)'}, {opacity: 1, transform: 'none'}], {duration: 280, easing: 'cubic-bezier(.2,.9,.3,1)'})); sound('swish'); } else if (page.querySelector('.lp-lesson, .hero4, .card')) { enter('m-next'); sound('swish'); } }
    /* The progress bar grows from where it was. */
    const bar = page.querySelector('.j-stop .j-line i, .lp-meter i'); if (bar) { const width = parseFloat(bar.style.width) || 0, place = current + '|' + (typeof courseId === 'undefined' ? '' : courseId); if (lastBar.place === place && width > lastBar.width && !calm()) { bar.animate([{width: lastBar.width + '%'}, {width: width + '%'}], {duration: 420, easing: 'cubic-bezier(.3,1.3,.5,1)'}); bar.classList.add('m-hot'); setTimeout(() => { const r = bar.getBoundingClientRect(); if (r.width) spark(r.right, r.top + r.height / 2, ['#0b9a5b', '#7ee096', '#ffc73a']); }, 300); } lastBar = {place, width}; }
  }
  new MutationObserver(after).observe(page, {childList: true, subtree: true});
  /* effects.js tells us when an answer is right or wrong. */
  const old = {answered: window.fxData.onAnswer}; window.fxData.onAnswer = right => {
    old.answered?.(right); navigator.vibrate?.(right ? 12 : [18, 40, 18]); if (calm()) return;
    requestAnimationFrame(() => { const hit = page.querySelectorAll(right ? '.j-options .is-ok, .j-tray.is-ok button, .eq-right, .lp-choice.is-right, .lp-yes, .wo-ok' : '.j-options .is-no, .j-tray.is-no, .eq-wrong, .lp-choice.is-wrong, .lp-no, .wo-bad'); [...hit].slice(0, 14).forEach((x, i) => { x.style.animationDelay = i * 45 + 'ms'; x.classList.add(right ? 'm-win' : 'm-no'); }); page.querySelector('.j-tip.is-ok, .j-tip.is-no, .lp-feedback')?.classList.add('m-tip'); peek(right); });
  };
  /* The celebration gets the bunny in the middle. */
  window.fxData.onParty = (box, big) => { if (calm()) return; box.insertAdjacentHTML('beforeend', big ? body('joy eat') : `<div class="t-run" data-tino="run"></div>`); $$('[data-tino]', box).forEach(mount); if (big) box.querySelector('.yay-title')?.style.setProperty('top', '20%'); };

  window.motion = {mount, play, peek, watch, arrived(iframe) { const wait = iframe.parentElement?.querySelector('.t-wait'); setTimeout(() => { wait?.classList.add('out'); setTimeout(() => wait?.remove(), 320); }, 350); try { const d = iframe.contentDocument; watch(d, iframe); window.fxData.listen(d); } catch (err) { /* another address */ } }};
  watch(document); $$('[data-tino]').forEach(mount); render(); for (const name of ['wave', 'yes', 'sad']) setTimeout(() => sheet(name), 2500);
})();
