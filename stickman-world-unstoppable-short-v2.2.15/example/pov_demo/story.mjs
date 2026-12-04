// V3.2 demo (9 s): third-person camera (behind the character), a glide "into the eyes", then first-person camera with hands.
// Run: node fallback/render_segments.mjs example/pov_demo/story.mjs out/pov --blur 2
import { View, W, H, INK, Stage, centred, skyGrad, person, thing, text, mixC } from '../../fallback/kit.mjs';
import { CH_COSTUMES, chFppHands } from '../../engine/chars.js';
import { track, EASE, walkAlong, clamp01 } from '../../engine/anim.js';
import { povCam, blendCam, viewOfYaw } from '../../engine/camera.js';
import { drawHud } from '../../engine/hud.js';
export const TOTAL = 270, FPS = 30, SHOTS = [{ id: 'pov', a: 0, b: 269 }];
const BOY = { skin: '#dca673', hair: { style: 'spiky', color: '#1a1410' }, outfit: { type: 'tshirt', color: '#3a8ae0', pattern: 'stripes', color2: '#ffffff' }, sleeve: 'short', bottom: { type: 'shorts', color: '#e8a02a' }, shoes: { type: 'sneaker', color: '#e84a4a' } };
const IBU = { skin: '#f5cfa6', hat: { type: 'hijab', color: '#d8508f' }, outfit: { type: 'dress', color: '#8a5ad0' }, sleeve: 'long', shoes: { type: 'sandal', color: '#f4f0e6' }, acc: ['necklace'] };
const HB = 1.7 * 0.66;                                              // the boy is 0.66 of an adult
const walk = (f) => walkAlong(f, 0, 260, 3.2, -2.6);               // x of walkAlong is used as z here: the boy walks away from the start toward the house
const state = (f) => { const w = walk(f); return { pos: [0, 0, w.x], yaw: 0, height: HB, moving: w.moving ? 1 : 0, phase: w.phase }; };
const camAt = (f) => { const A = povCam(f, 'tpp', state, { dist: 5.2, height: 1.2, lookAhead: 5, fov: 40 }), B = povCam(f, 'fpp', state, { fov: 58 }), t = EASE.smooth(clamp01((f - 118) / 34)); return { ...blendCam(A, B, t), shift: f > 150 ? 120 : 190 - 70 * t }; };
export const ACTORS = {};
export const HUD = { ep: 99, title: 'Demo kamera TPP dan FPP', headlines: [{ a: 0, b: 124, lines: ['KAMERA TPP', 'DI BELAKANG KARAKTER'] }, { a: 125, b: 269, lines: ['KAMERA FPP', 'MATA KARAKTER'] }], chips: [{ a: 10, b: 110, text: 'TPP', x: 110, y: 540 }, { a: 160, b: 262, text: 'FPP', x: 110, y: 540 }], words: [], watermark: null };
export const renderFrame = (g, f) => {
  const cam = camAt(f), v = new View(cam), S = new Stage(v, g); skyGrad(g, '#f0846a', '#ffd9a0');
  v.quad(g, [-90, 0, 40], [90, 0, 40], [90, 0, -90], [-90, 0, -90], '#5aa84a', { ink: false }); v.quad(g, [-1.0, 0.01, 12], [1.0, 0.01, 12], [0.6, 0.01, -14], [-0.6, 0.01, -14], '#c8a878', { ink: false });
  [[-4, -2, 'tree', 3], [4.5, 1, 'tree', 3.2], [-3, 4, 'pine', 2.4], [3.5, -5, 'pine', 2.6], [-6, -9, 'tree', 3.4], [6.5, -8, 'tree', 3.2]].forEach(([x, z, k, s]) => S.sprite(thing(k, {}), [x, 0, z], s, { shadowA: 0.18 }));
  S.sprite(thing('mosque', {}), [3.6, 0, -14], 4.6, { shadowA: 0.1 }); S.sprite(thing('house', {}), [-1.2, 0, -5.4], 2.3, { shadowA: 0.15 });
  const st = state(f), vw = viewOfYaw(0, cam.pos, st.pos), tppAlpha = f < 112 ? 1 : clamp01(1 - (f - 112) / 18);
  if (tppAlpha > 0.01) S.sprite(person(f, { look: BOY, seed: 3, tag: 'boy', view: 'back', poses: [[0, 'stand']], faces: [[0, 'smile']], walk: { phase: st.phase, weight: st.moving ? Math.min(1, f / 8, (260 - f) / 8) : 0 } }), st.pos, 0.66, { alpha: tppAlpha });
  const ibuWave = f > 110 ? 'wave' : 'stand';
  S.sprite(person(f, { look: IBU, seed: 1, tag: 'ibu', poses: [[0, 'stand'], [110, 'wave'], [210, 'present']], faces: [[0, 'smile'], [110, 'happy']] }), [-0.7, 0, -5.0], 0.98);
  S.flush();
  if (f >= 150) { const w = walk(f); chFppHands(g, W, H, BOY, { t: f, walk: st.moving, phase: st.phase, raise: f > 220 ? EASE.smooth(clamp01((f - 220) / 20)) * 0.7 : 0 }); }
  drawHud(g, f, HUD);
};
