import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {hose, gloss, mesh, V} from './toy.js';
import {tomato} from './scenes.js';
const PI = Math.PI, g4 = (...o) => { const g = new T.Group(); g.add(...o); return g; };
const put = (o, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); return o; };
const box = (w, h, d, c, r = .12) => mesh(new RoundedBoxGeometry(w, h, d, 5, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), gloss(c, .35));
const ball = (r, c, sy = 1) => { const o = mesh(new T.SphereGeometry(r, 40, 28), gloss(c, .3)); o.scale.y = sy; return o; };
const rod = (r, h, c, r2 = r) => mesh(new T.CylinderGeometry(r, r2, h, 48), gloss(c, .35));
const cut = (pts, depth, c, holes = [], curve) => { const s = curve || new T.Shape(pts.map(p => new T.Vector2(...p))); const o = mesh(new T.ExtrudeGeometry(s, {depth, bevelEnabled: true, bevelSize: .07, bevelThickness: .07, bevelSegments: 6, curveSegments: 24}), gloss(c, .35)); o.geometry.translate(0, 0, -depth / 2); return o; };
const tube = (pts, r, c, n = 40) => hose(new T.CatmullRomCurve3(pts.map(p => V(...p))).getPoints(n), () => r, gloss(c, .3), 18);
const ring = (r, t, c, arc = PI * 2) => mesh(new T.TorusGeometry(r, t, 20, 60, arc), gloss(c, .3));
const bubble = (w, h, c, side = 1) => g4(box(w, h, .42, c, .2), put(cut([[-.16, .2], [.2, .2], [-.22 * 1, -.3]].map(([x, y]) => [x * side, y]), .24, c), -w * .24 * side, -h / 2 - .08, 0));
const dots = (n, c, gap = .3) => g4(...Array.from({length: n}, (_, i) => put(ball(.1, c), (i - (n - 1) / 2) * gap, 0, 0)));
const W = '#ffffff', R = '#f0354b', Y = '#ffc93c', B = '#2f7de1', G = '#1fae6b', O = '#ff8a1f', N = '#1d2f63', P = '#8a4fe0';
const MAKE = {
  actions: () => g4(box(1.9, 1.45, .4, R, .3), put(cut([[-.3, -.42], [.46, 0], [-.3, .42]], .14, W), 0, 0, .22)),
  talks: () => g4(put(bubble(1.5, 1.0, W, 1), -.2, .3, 0), put(dots(3, N), -.2, .3, .24), put(bubble(1.15, .78, Y, -1), .42, -.42, .42), put(dots(2, N, .32), .42, -.42, .66)),
  quick: () => put(cut([[.2, 1.1], [-.68, -.12], [-.1, -.12], [-.26, -1.1], [.68, .22], [.08, .22]], .3, Y), 0, 0, 0),
  coach: () => g4(put(ball(.5, '#dfe6f2', 1.15), 0, .55, 0), put(rod(.51, .16, R), 0, .32, 0), ...[.55, .78, .95].map((y, i) => put(ring([.5, .46, .36][i], .025, '#9fb0cc'), 0, y, 0, PI / 2)), put(rod(.24, 1.1, N, .15), 0, -.45, 0), put(ball(.17, N), 0, -1.0, 0)),
  listen: () => g4(put(ring(.82, .11, N, PI), 0, .08, 0), ...[-1, 1].flatMap(s => [put(box(.36, .82, .62, R, .16), s * .8, -.3, 0), put(box(.2, .66, .5, Y, .1), s * .56, -.3, 0)])),
  phrases: () => g4(put(rod(.22, 1.1, O, .72), .25, .1, 0, 0, 0, PI / 2 - .12), put(rod(.74, .14, W), .82, .17, 0, 0, 0, PI / 2 - .12), put(rod(.27, .3, N), -.42, .03, 0, 0, 0, PI / 2 - .12), put(box(.24, .7, .26, N, .1), -.12, -.55, 0, 0, 0, .25)),
  mistakes: () => g4(put(ring(.72, .17, W, PI * 1.55), 0, 0, 0, 0, 0, PI * .35), put(mesh(new T.ConeGeometry(.42, .62, 40), gloss(W, .35)), Math.cos(PI * .35) * .72 + .1, Math.sin(PI * .35) * .72 - .02, 0, 0, 0, PI * .35 + PI + .1), put(ball(.24, Y), 0, 0, 0)),
  words: () => g4(put(box(1.15, 1.5, .16, Y, .14), -.42, .05, -.2, 0, 0, .22), put(box(1.15, 1.5, .16, W, .14), .2, 0, .05, 0, 0, -.1), put(cut(null, .08, R, [], (() => { const s = new T.Shape(); s.moveTo(-.32, -.4); s.lineTo(-.08, .4); s.lineTo(.08, .4); s.lineTo(.32, -.4); s.lineTo(.16, -.4); s.lineTo(.1, -.18); s.lineTo(-.1, -.18); s.lineTo(-.16, -.4); s.closePath(); return s; })()), .2, 0, .2, 0, 0, -.1)),
  sentences: () => { const s = new T.Shape(); s.moveTo(-.7, -.7); s.lineTo(.7, -.7); s.lineTo(.7, -.24); s.absarc(.86, 0, .27, -PI * .68, PI * .68, false); s.lineTo(.7, .7); s.lineTo(.24, .7); s.absarc(0, .86, .27, -PI * .18, PI * 1.18, false); s.lineTo(-.7, .7); s.lineTo(-.7, .22); s.absarc(-.56, 0, .25, PI * .62, -PI * .62, true); s.closePath(); return put(cut(null, .3, G, [], s), -.08, -.08, 0, 0, 0, .12); },
  quiz: () => g4(tube([[-.48, .42, 0], [-.36, .86, 0], [.05, 1.02, 0], [.44, .82, 0], [.48, .42, 0], [.2, .12, 0], [.02, -.12, 0], [.01, -.42, 0]], .19, W), put(ball(.23, Y), .01, -.92, 0)),
  work: () => g4(put(ring(.34, .09, '#6b3a1c', PI), 0, .56, 0), box(1.9, 1.3, .6, '#a9622f', .2), put(box(1.94, .16, .64, '#6b3a1c', .06), 0, .12, 0), put(box(.32, .36, .12, Y, .06), 0, .08, .34)),
  exams: () => g4(put(rod(.62, .5, N, .56), 0, -.12, 0), put(box(1.75, .14, 1.75, '#2c478f', .06), 0, .26, 0, 0, PI / 4, 0), put(ball(.1, Y), 0, .38, 0), tube([[0, .37, 0], [.6, .36, .5], [.82, .3, .62], [.84, -.2, .64]], .035, Y), put(rod(.05, .34, Y, .12), .84, -.38, .64)),
  farm: () => put(tomato(.95), 0, 0, 0), 
  home: () => g4(put(box(1.4, 1.0, 1.0, '#fff1dc', .06), 0, -.35, 0), put(cut([[-1.0, 0], [1.0, 0], [0, .85]], 1.1, R), 0, .18, 0), put(box(.38, .62, .1, B, .05), -.25, -.52, .52), put(box(.36, .36, .1, Y, .05), .36, -.3, .52)),
  market: () => g4(put(rod(.95, .85, G, .66), 0, -.35, 0), put(ring(.95, .08, '#8fe6b8'), 0, .08, 0, PI / 2), put(ring(.78, .07, '#8fe6b8', PI), 0, .1, 0), put(ball(.34, R), -.38, .22, .3), put(ball(.32, Y), .34, .22, .28), put(ball(.3, O), 0, .26, -.2)),
  doctor: () => g4(box(1.8, 1.8, .4, W, .4), put(box(1.1, .36, .2, R, .08), 0, 0, .2), put(box(.36, 1.1, .2, R, .08), 0, 0, .2)),
  tools: () => put(g4(put(box(.28, 1.8, .28, O, .12), 0, -.25, 0), put(box(1.15, .44, .46, '#8fa0bd', .1), -.02, .72, 0), put(box(.24, .56, .56, '#6b7c9c', .08), -.52, .72, 0)), 0, 0, 0, 0, 0, -.5),
  gym: () => put(g4(put(rod(.1, 1.9, '#c9d3e4'), 0, 0, 0, 0, 0, PI / 2), ...[-1, 1].flatMap(s => [put(rod(.6, .28, R), s * .62, 0, 0, 0, 0, PI / 2), put(rod(.42, .22, N), s * .88, 0, 0, 0, 0, PI / 2)])), 0, 0, 0, 0, 0, .35),
  cards: () => g4(put(box(1.1, 1.45, .14, P, .14), -.3, .05, -.15, 0, 0, .25), put(box(1.1, 1.45, .14, W, .14), .2, -.02, .08, 0, 0, -.08), put(cut(null, .08, Y, [], star(.38)), .2, -.02, .2)),
  star: () => cut(null, .34, Y, [], star(1.0)),
  book: () => g4(...[-1, 1].map(s => put(box(.98, 1.4, .16, s < 0 ? B : G, .08), s * .48, 0, 0, 0, -s * .32, 0)), ...[-1, 1].map(s => put(box(.86, 1.24, .14, W, .05), s * .46, .02, .13, 0, -s * .32, 0))),
  pen: () => put(g4(put(rod(.2, 1.5, Y), 0, .15, 0), put(rod(.2, .24, R), 0, 1.0, 0), put(mesh(new T.CylinderGeometry(.2, .03, .45, 40), gloss('#ffdfb5', .5)), 0, -.82, 0), put(ball(.06, N), 0, -1.02, 0)), 0, 0, 0, 0, 0, -.6),
  car: () => g4(put(box(2.0, .55, .95, R, .2), 0, -.2, 0), put(box(1.15, .55, .85, '#ff6b7c', .2), -.05, .2, 0), put(box(.95, .34, .88, '#cfe9ff', .08), -.05, .22, 0), ...[-.58, .58].flatMap(x => [-1, 1].map(s => put(rod(.24, .16, N), x, -.48, s * .44, PI / 2))), put(ball(.1, Y), .98, -.18, .28))
};
function star(r) { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = PI / 2 + i * PI / 5, q = i % 2 ? r * .5 : r; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } s.closePath(); return s; }
const canvas = document.createElement('canvas'), r = new T.WebGLRenderer({canvas, antialias: true, alpha: true, preserveDrawingBuffer: true}); r.setSize(480, 480, false); r.setClearColor(0, 0); r.toneMapping = T.NeutralToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
const s = new T.Scene(); s.environment = new T.PMREMGenerator(r).fromScene(new RoomEnvironment(), .04).texture; s.environmentIntensity = .65; s.add(new T.HemisphereLight('#ffffff', '#cfd8ff', 1.0)); const sun = new T.DirectionalLight('#fff4e4', 1.7); sun.position.set(-3, 5, 6); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.normalBias = .03; sun.shadow.radius = 5; s.add(sun);
const cam = new T.PerspectiveCamera(24, 1, .1, 60); window.names = Object.keys(MAKE); let old = null;
window.shot = name => { if (old) s.remove(old); old = new T.Group(); const o = MAKE[name](); old.add(o); old.rotation.set(.22, -.42, 0); s.add(old); old.updateMatrixWorld(true); const b = new T.Box3().setFromObject(old), c = b.getCenter(V(0, 0, 0)), z = b.getSize(V(0, 0, 0)), d = Math.max(z.x, z.y) / 2 / Math.tan(12 * PI / 180) * 1.1 + z.z / 2; cam.position.set(c.x, c.y, c.z + d); cam.lookAt(c); r.render(s, cam); return canvas.toDataURL('image/png'); };
window.ready = 1;
