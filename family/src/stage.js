import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {makePerson} from './toy.js';
import {SCENES} from './scenes.js';
/* Joins everything that never moves into a few big pieces, so a phone can draw it quickly. */
export function join(root, moving) {
  root.updateMatrixWorld(true); const back = root.matrixWorld.clone().invert(), lots = new Map();
  (function walk(o) { for (const c of [...o.children]) { if (moving.has(c)) continue; if (c.isMesh && !c.children.length) { const k = c.material.uuid + c.castShadow; if (!lots.has(k)) lots.set(k, []); lots.get(k).push(c); } else walk(c); } })(root);
  for (const list of lots.values()) { if (list.length < 2) continue; const parts = list.map(m => { let g = m.geometry.clone(); if (g.index) g = g.toNonIndexed(); for (const n of Object.keys(g.attributes)) if (n !== 'position' && n !== 'normal') g.deleteAttribute(n); g.applyMatrix4(back.clone().multiply(m.matrixWorld)); return g; }), one = new T.Mesh(mergeGeometries(parts), list[0].material); one.castShadow = list[0].castShadow; one.receiveShadow = list[0].receiveShadow; list.forEach(m => m.removeFromParent()); root.add(one); parts.forEach(g => g.dispose()); }
}
/* Shows one action with one person on a canvas. */
export function makeStage(canvas, preserve = false) {
  const r = new T.WebGLRenderer({canvas, antialias: true, preserveDrawingBuffer: preserve, powerPreference: 'high-performance'}); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.08; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
  const s = new T.Scene(); s.environment = new T.PMREMGenerator(r).fromScene(new RoomEnvironment(), .04).texture; s.environmentIntensity = .5; s.background = new T.Color('#fff'); s.fog = new T.Fog('#fff', 13, 34);
  const sun = new T.DirectionalLight('#fff0d6', 2.7); sun.position.set(4.5, 8.5, 6.5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, {left: -7, right: 7, top: 7, bottom: -4, near: 1, far: 26}); sun.shadow.radius = 5; sun.shadow.bias = -.0003; sun.shadow.normalBias = .025; const rim = new T.DirectionalLight('#cfe6ff', 1.3); rim.position.set(-6, 6, -5); s.add(sun, rim);
  const cam = new T.PerspectiveCamera(30, 1.2, .1, 80), people = {}, sets = {}; let now = null, who = '', last = 0, slow = 16, ratio = 2, tries = 0, W = 1, H = 1;
  return {
    show(verb, person) { if (now) sets[now].visible = false; if (who) people[who].visible = false; now = verb; who = person; if (!sets[verb]) { const g = new T.Group(); SCENES[verb].build(g); const moving = new Set(Object.values(SCENES[verb]).flat().filter(o => o && o.isObject3D)); join(g, moving); moving.forEach(o => { if (!o.isMesh) join(o, moving); }); sets[verb] = g; s.add(g); } if (!people[person]) { people[person] = makePerson(person); s.add(people[person]); } sets[verb].visible = people[person].visible = true; s.background.set(SCENES[verb].sky); s.fog.color.set(SCENES[verb].sky); },
    draw(t) { const v = SCENES[now], [from, to] = v.cam, start = performance.now(); if (start - last < 400) { slow = slow * .94 + (start - last) * .06; if (slow > 34 && ratio > 1 && ++tries > 40) { ratio = Math.max(1, ratio - .35); tries = 0; r.setPixelRatio(ratio); r.setSize(W, H, false); slow = 20; } } last = start; v.frame(t, people[who]); const a = Math.sin(t * .35) * .22; cam.position.set(from[0] + a, from[1] + a * .15, from[2]); cam.lookAt(to[0], to[1], to[2]); r.render(s, cam); },
    portrait(id) { const p = people[id] || (people[id] = makePerson(id)); if (!p.parent) s.add(p); const was = [now && sets[now].visible, who && people[who].visible]; Object.values(sets).forEach(g => g.visible = false); Object.values(people).forEach(q => q.visible = false); p.visible = true; const bg = s.background.clone(), fog = s.fog; s.fog = null; s.background.set({nina: '#ffd777', beppe: '#a9d8c6', karim: '#bfe6fb'}[id]); p.pose({x: 180, legs: [[4, 4], [-4, 4]], arms: [{a: [-6, 8]}, {a: [6, 12]}], turn: -30, face: {look: [.05, 0]}}); const keep = [cam.aspect, cam.fov]; cam.aspect = 1; cam.fov = 17; cam.updateProjectionMatrix(); cam.position.set(4.6, 4.5, 6.6); cam.lookAt(.05, 4.1, 0); const size = r.getSize(new T.Vector2()), was2 = r.getPixelRatio(); r.setPixelRatio(1); r.setSize(300, 300, false); r.render(s, cam); const url = canvas.toDataURL('image/jpeg', .9); r.setPixelRatio(was2); r.setSize(size.x, size.y, false); [cam.aspect, cam.fov] = keep; cam.updateProjectionMatrix(); s.fog = fog; s.background.copy(bg); p.visible = false; if (now) sets[now].visible = true; if (who) people[who].visible = true; return url; },
    size(w, h, dpr = Math.min(2, devicePixelRatio)) { ratio = Math.min(ratio, dpr); W = w; H = h; r.setPixelRatio(ratio); r.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < 1.15 ? 32 : 29; cam.updateProjectionMatrix(); }, info: () => r.info.render
  };
}
export {SCENES};
