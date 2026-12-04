// V3.1 demo (6 s): new characters + wardrobe, smooth poses/faces/walk, painted props, HUD title, camera moves with lens shift.
// Run:  node fallback/render_segments.mjs example/v31_demo/story.mjs out/demo   (needs @napi-rs/canvas + ffmpeg)
import { View, W, H, INK, Stage, centred, skyGrad, person, thing, text, rnd } from '../../fallback/kit.mjs';
import { CH_COSTUMES } from '../../engine/chars.js';
import { track, tween, EASE, walkAlong, bounce, floaty, popIn, clamp01 } from '../../engine/anim.js';
import { drawHud } from '../../engine/hud.js';
import { Cam, camMove } from '../../engine/camera.js';
export const TOTAL = 180, FPS = 30;
export const SHOTS = [{ id: 'demo', a: 0, b: 179 }];
const KEYS = (() => { const c = Cam.start({ pos: [0.1, 1.5, 7.6], look: [0, 1.1, -0.5], fov: 38 }, 0); c.hold(20).dollyIn(120, { m: 1.5 }).truckRight(40, { m: 0.2 }); return c; })();
export const camAt = (f) => ({ ...camMove(KEYS.keys(), f, { handheld: 0.15 }), shift: 190 });
export const ACTORS = {
  farmer: { look: CH_COSTUMES.petani, seed: 1, poses: [[0, 'stand'], [75, 'wave'], [118, 'hips'], [150, 'think']], faces: [[0, 'smile'], [75, 'happy'], [118, 'smug'], [150, 'think']] },
  robot: { robot: true, look: { body: '#6a5ad8' }, seed: 2, poses: [[0, 'stand'], [60, 'present'], [110, 'shrug'], [155, 'wave']], faces: [[0, 'neutral'], [60, 'happy'], [110, 'nervous'], [155, 'happy']] },
  kid: { look: CH_COSTUMES.anakHoodie, seed: 3, poses: [[0, 'stand'], [95, 'cheer'], [140, 'stand']], faces: [[0, 'smile'], [95, 'laugh'], [140, 'smile']] },
};
export const HUD = { ep: 99, title: 'Demo karakter baru', headlines: [{ a: 4, b: 88, lines: ['KOSTUM &', 'GERAK MULUS'] }, { a: 90, b: 179, lines: ['BANYAK', 'PILIHAN'] }], chips: [{ a: 20, b: 84, text: 'PETANI', x: 120, y: 520 }], words: [{ a: 96, b: 140, text: 'HAI!', x: 800, y: 780, rot: -6 }], watermark: null };
export const renderFrame = (g, f) => {
  const v = new View(camAt(f)); skyGrad(g, '#3aaeff', '#bfe6ff'); const S = new Stage(v, g);
  v.quad(g, [-80, 0, 40], [80, 0, 40], [80, 0, -70], [-80, 0, -70], '#52b85c', { ink: false }); for (let z = -30; z < 12; z += 2) v.line(g, [-60, 0, z], [60, 0, z], 4, '#46a850');
  [[-6, -9, 'tree', 3.4], [6.5, -10, 'tree', 3.6], [-3.5, -7, 'pine', 2.4], [3.8, -6.5, 'pine', 2.2]].forEach(([x, z, k, s]) => S.sprite(thing(k, {}), [x, 0, z], s, { shadowA: 0.18 }));
  S.sprite(thing('cloud', {}), [-3, 5.5, -14], 4, { noShadow: true, shadow: false, alpha: 0.95 });
  const wf = walkAlong(f, 8, 70, -2.6, -0.75), fx = f < 70 ? wf.x : -0.75;
  S.sprite(person(f, { ...ACTORS.farmer, tag: 'f', walk: { phase: wf.phase, weight: wf.moving ? Math.min(1, (f - 8) / 6, (70 - f) / 6) : 0 } }), [fx, 0, -0.4], 1.0);
  S.sprite(person(f, { ...ACTORS.robot, tag: 'r' }), [0.3, 0, -0.2], 0.85);
  const kx = tween(f, 60, 100, 3.2, 1.0, 'out'); S.sprite(person(f, { ...ACTORS.kid, tag: 'k', facing: -1 }), [kx, 0, -0.9], 0.62);
  const b = bounce(f, 90, 0.35, 26), ap = popIn(f, 80, 14); S.sprite(thing('apple', {}), [0.1, b.y, 0.6], 0.2 * ap, { sx: b.sx, sy: b.sy, shadow: true, shadowA: 0.25 });
  const bx = Math.sin(f * 0.05) * 1.4 + 0.2, by = 1.9 + Math.sin(f * 0.11) * 0.25; S.sprite(thing('butterfly', { flap: 0.5 + 0.5 * Math.sin(f * 0.9) }), [bx, by, -0.6], 0.34, { shadow: false, rot: Math.sin(f * 0.11) * 10 });
  S.flush(); drawHud(g, f, HUD);
};
