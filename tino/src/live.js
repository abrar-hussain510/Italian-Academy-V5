/* Tino in live 3D: one hidden 3D picture, drawn again for every place where he stands. Makes tino-live.js. */
import {makeBunny, makeStage, LOOKS, carrotOf, detail} from './mascot.js';
import {MOVES} from './moves.js';
import {pose as opening} from './openpose.js';
import * as T from 'three';
const PI = Math.PI, sin = Math.sin, cos = Math.cos, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), up = (t, a, b) => { const k = clamp((t - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
const BASE = {x: 0, y: 0, z: 0, sq: 0, rx: 0, ry: 0, rz: 0, lean: 0, arms: [[-1, .3], [-1, .3]], ears: [[.13, 0, 0], [.14, 1.35, 0]], eye: 'open', look: [0, 0], blink: 0, wide: 0, brow: 0, worry: 0, mouth: 'grin', chew: 0, feet: [[0, 0, 0], [0, 0, 0]], carrot: null};
const mix = (a, b, k) => typeof a === 'number' ? a + (b - a) * k : Array.isArray(a) ? a.map((v, i) => mix(v, b[i], k)) : k < .5 ? a : b;
const near = a => a - PI * 2 * Math.round(a / PI / 2);
/* From one move to the next without a jump. Whole turns are taken away first. */
const blend = (a, b, k) => { const p = {}; for (const n in BASE) p[n] = n === 'chew' ? b[n] : n === 'rx' || n === 'ry' ? near(a[n]) + (b[n] - near(a[n])) * k : mix(a[n], b[n], k); p.juggle = b.juggle; return p; };
const at = (name, t) => { const m = MOVES[name] || MOVES.idle; return {...BASE, ...m[3](m[2] ? t % m[0] : Math.min(t, m[0]))}; };

/* The small things around him, drawn flat on top. */
const pic = (pen, W, H) => {
  const u = W / 360, go = (x, y, s, turn, f, alpha = 1) => { if (s <= 0 || alpha <= 0) return; pen.save(); pen.globalAlpha = clamp(alpha, 0, 1); pen.translate(x * W, y * H); pen.rotate(turn || 0); pen.scale(s * u, s * u); pen.lineJoin = pen.lineCap = 'round'; f(); pen.restore(); }, edge = (c, w = 7) => { pen.lineWidth = w; pen.strokeStyle = '#fff'; pen.stroke(); pen.fillStyle = c; pen.fill(); };
  const starPath = r => { pen.beginPath(); for (let i = 0; i < 10; i++) { const w = i * PI / 5 - PI / 2, q = i % 2 ? r * .5 : r; pen.lineTo(cos(w) * q, sin(w) * q); } pen.closePath(); };
  const d = {
    heart: (x, y, s, c) => go(x, y, s, 0, () => { pen.beginPath(); pen.moveTo(0, 15); pen.bezierCurveTo(-32, -6, -14, -30, 0, -13); pen.bezierCurveTo(14, -30, 32, -6, 0, 15); edge(c); }),
    star: (x, y, s, c, turn) => go(x, y, s, turn, () => { starPath(17); edge(c, 6); }),
    note: (x, y, s, c, two) => go(x, y, .55 + .6 * s, .15, () => { pen.beginPath(); pen.ellipse(-8, 14, 9, 7, -.4, 0, 7); if (two) pen.ellipse(14, 10, 9, 7, -.4, 0, 7); pen.lineWidth = 11; pen.strokeStyle = '#5b3ad0'; pen.stroke(); pen.beginPath(); pen.moveTo(0, 13); pen.lineTo(0, -18); if (two) { pen.lineTo(22, -22); pen.lineTo(22, 9); } else pen.quadraticCurveTo(6, -8, 14, -6); pen.lineWidth = 11; pen.stroke(); pen.lineWidth = 5; pen.strokeStyle = c; pen.stroke(); pen.fillStyle = c; pen.beginPath(); pen.ellipse(-8, 14, 9, 7, -.4, 0, 7); pen.fill(); if (two) { pen.beginPath(); pen.ellipse(14, 10, 9, 7, -.4, 0, 7); pen.fill(); } }, s * 3),
    drop: (x, y, s, turn) => go(x, y, s, turn, () => { pen.beginPath(); pen.moveTo(0, -14); pen.bezierCurveTo(12, 2, 10, 13, 0, 13); pen.bezierCurveTo(-10, 13, -12, 2, 0, -14); edge('#4fc3ff', 5); }),
    dash: (x, y, turn, a) => go(x, y, 1, turn, () => { pen.beginPath(); pen.moveTo(0, 12); pen.lineTo(0, -12); pen.lineWidth = 15; pen.strokeStyle = '#fff'; pen.stroke(); pen.lineWidth = 8; pen.strokeStyle = '#ff9a1a'; pen.stroke(); }, a * 2),
    wave: (x, y, r, a) => go(x, y, 1, 0, () => { pen.beginPath(); pen.arc(0, 0, r * 360, PI - .7, PI + .7); pen.lineWidth = 11; pen.strokeStyle = '#fff'; pen.stroke(); pen.lineWidth = 6; pen.strokeStyle = '#7a57f2'; pen.stroke(); }, a),
    text: (x, y, s, word, c, a, turn) => go(x, y, s, turn, () => { pen.font = '800 46px Bricolage Grotesque, system-ui'; pen.textAlign = 'center'; pen.textBaseline = 'middle'; pen.lineWidth = 11; pen.strokeStyle = '#fff'; pen.strokeText(word, 0, 0); pen.fillStyle = c; pen.fillText(word, 0, 0); }, a),
    zed: (x, y, s, a) => d.text(x, y, s * .8, 'z', '#5b3ad0', a, -.15), ask: (x, y, s) => d.text(x, y, s * 1.25, '?', '#ff8416', 1, .14),
    burst: (x, y, k, c, n, w, h, kind) => { k = clamp(k, 0, 1); const e = 1 - (1 - k) ** 2; for (let i = 0; i < n; i++) { const q = i / n * PI * 2 + .3, px = x + cos(q) * w * (.5 + .5 * e), py = y + sin(q) * h * (.5 + .5 * e); kind ? d.star(px, py, 1 - k, c, q + k * 3) : go(px, py, 1 - k, 0, () => { pen.beginPath(); pen.arc(0, 0, 8, 0, 7); pen.fillStyle = c; pen.fill(); }); } }
  }; return d;
};

/* The picture is wider and higher than his place on the page, so that he can jump out of it. */
export const EDGE = {left: .25, right: .25, top: .35, bottom: .05};
let st, bunny, loose, three, camera, film, big = [0, 0];
function size(w, h) { if (w <= big[0] && h <= big[1]) return; big = [Math.max(w, big[0]), Math.max(h, big[1])]; st.r.setSize(big[0], big[1], false); }
function start() {
  detail(1.55); st = makeStage(480, 560); st.r.setPixelRatio(1); st.r.autoClear = false; st.s.traverse(o => { if (o.isDirectionalLight && o.castShadow) o.shadow.mapSize.set(512, 512); }); bunny = makeBunny(LOOKS.viola); st.s.add(bunny); loose = carrotOf(0); st.s.add(loose); loose.visible = false; three = [0, 1, 2].map(() => { const c = carrotOf(0); c.scale.setScalar(.72); c.visible = false; st.s.add(c); return c; });
  const W = 720, H = 860; camera = new T.PerspectiveCamera(24, W / H, .1, 80); camera.position.set(0, 2.6, 13.2); camera.lookAt(0, 2.3, 0); camera.setViewOffset(W, H, -W * EDGE.left, -H * EDGE.top, W * (1 + EDGE.left + EDGE.right), H * (1 + EDGE.top + EDGE.bottom));
  film = new T.PerspectiveCamera(24, 480 / 720, .1, 80); film.setViewOffset(480, 720, -120, -200, 720, 980);
}
function take(cam, w, h) { size(w, h); const r = st.r; r.setViewport(0, 0, w, h); r.setScissor(0, 0, w, h); r.setScissorTest(true); r.clear(); r.render(st.s, cam); return [st.canvas, 0, big[1] - h, w, h]; }
const live = window.TinoLive = {
  moves: Object.fromEntries(Object.entries(MOVES).map(([n, m]) => [n, {len: m[0], loop: !!m[2]}])), edge: EDGE, at, blend, lost: false,
  /* Draws one pose on a canvas that covers his place and its edge. */
  draw(pen, w, h, pose, name, t) {
    bunny.visible = true; loose.visible = false; const j = pose.juggle; three.forEach((c, i) => { c.visible = j !== undefined; if (!c.visible) return; const q = (j / 1.6 + i / 3) % 1, half = q < .5, k = half ? q * 2 : q * 2 - 1, s = half ? 1 : -1; c.position.set(s * (-1.0 + 2.0 * k), 1.55 + 4 * 2.05 * k * (1 - k), 1.35); c.rotation.set(0, 0, s * -PI * 2 * k); });
    bunny.pose(pose); pen.clearRect(0, 0, w, h); const [src, x, y, sw, sh] = take(camera, w, h); pen.drawImage(src, x, y, sw, sh, 0, 0, w, h);
    const fx = MOVES[name]?.[4]; if (fx) { const W = w / (1 + EDGE.left + EDGE.right), H = h / (1 + EDGE.top + EDGE.bottom); pen.save(); pen.translate(W * EDGE.left, H * EDGE.top); fx(pic(pen, W, H), t); pen.restore(); }
  },
  /* One moment of the opening. part 1: only the carrot, for in front of the hill. */
  opening(t, part, scale) {
    const [p, c] = opening(t); three.forEach(x => { x.visible = false; }); if (part && !(c && t < 1.12)) return null; bunny.pose({...BASE, ...p}); bunny.visible = !part; loose.visible = !!c; if (c) { loose.position.set(c.x, c.y + 1.28, .3); loose.scale.set(1.15 * (1 - c.s * .5), 1.15 * (1 + c.s), 1.15 * (1 - c.s * .5)); loose.rotation.z = c.r; }
    const shake = t < 1.92 ? 0 : .1 * Math.exp(-(t - 1.92) * 9) * sin((t - 1.92) * 70), push = up(t, 2.1, 2.45) - up(t, 2.75, 3); film.position.set(shake, 2.7 - push * .3, 14.6 - push * 2.6); film.lookAt(shake, 2.25 - .3 * push, 0); return take(film, Math.round(720 * scale), Math.round(980 * scale));
  },
  names: Object.keys(MOVES)
};
try { start(); st.canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); live.lost = true; }); st.canvas.addEventListener('webglcontextrestored', () => { live.lost = false; }); live.draw(document.createElement('canvas').getContext('2d'), 40, 40, at('idle', 0), 'idle', 0); live.ready = true; } catch (err) { live.ready = false; live.error = String(err); }
window.dispatchEvent(new Event('tinolive'));
