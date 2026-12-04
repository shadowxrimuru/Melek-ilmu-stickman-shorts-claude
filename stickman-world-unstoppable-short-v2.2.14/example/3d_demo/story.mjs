// 3D demo (31 s): the whole skill in 3D — characters, props, world, camera.
// Beat A 0-309: sawah, wide — 3D farmer walks + sows, 3D rice + tree grow.
// Beat B 310-619: classroom, medium — 3D teacher + 2 students, 3D furniture.
// Beat C 620-774: close-up + orbit — 3D girl, the camera orbits around her.
// Beat D 775-929: soil-block diorama — two 3D seeds, roots grow, rock cracks.
// Run: node fallback/render_segments.mjs example/3d_demo/story.mjs out/3d_demo --blur 2
import { View, W, H, Stage, skyGrad, person3d, thing3d, soilBlock3d, prop3D, roomShell, TH, text, pop, sparkle } from '../../fallback/kit.mjs';
import { buildActor, actorSpec } from '../../engine/actions.js';
import { CH_COSTUMES } from '../../engine/chars.js';
import { growStage, seedFall } from '../../engine/anim.js';
import { drawHud } from '../../engine/hud.js';
import { timeline, counter, lowerThird, dayCounter } from '../../engine/motiongfx.js';
import { genreOf, applyGenre, titleOpts, hudColors } from '../../engine/genres.js';
import { createCanvas } from '@napi-rs/canvas';
export const TOTAL = 930, FPS = 30, SHOTS = [{ id: '3d', a: 0, b: 929 }];
const scratch = createCanvas(1080, 1920); // one scratch canvas, reused every frame for the filter grade
const P = genreOf('education');
const clamp01 = (x) => Math.max(0, Math.min(1, x));
// Camera per beat: A wide sawah, B classroom, C orbit close-up, D soil diorama.
const CAM = (f) => {
  if (f < 310) return { pos: [0, 1.6, 7.0], look: [0, 0.5, -1.5], fov: 42, roll: 0, shift: 190 };
  if (f < 620) return { pos: [0, 1.5, 6.5], look: [0, 1.2, -2.0], fov: 42, roll: 0, shift: 190 };
  if (f < 775) { const a = (f - 620) / 155 * 1.5; return { pos: [Math.sin(a) * 2.6, 1.5, Math.cos(a) * 2.6], look: [0, 1.2, 0], fov: 40, roll: 0, shift: 190 }; }
  return { pos: [0, 1.0, 3.8], look: [0, 0.45, 0], fov: 40, roll: 0, shift: 190 };
};
const camPos = (f) => CAM(f).pos;
// --- Beat A: the farmer walks the field, sowing at x = -0.9, 0.15, 0.9.
const farmer = buildActor([
  { type: 'walk', a: 0, b: 55, to: [-0.9, -1.4] }, { type: 'idle', a: 55, b: 85 },
  { type: 'walk', a: 85, b: 140, to: [0.15, -1.4] }, { type: 'idle', a: 140, b: 170 },
  { type: 'walk', a: 170, b: 225, to: [0.9, -1.4] }, { type: 'idle', a: 225, b: 255 },
  { type: 'walk', a: 255, b: 309, to: [1.3, -1.4] },
  { layer: 'arms', type: 'pose', pose: 'hold', a: 0, b: 55 }, { layer: 'arms', type: 'wave', a: 60, b: 80 },
  { layer: 'arms', type: 'pose', pose: 'hold', a: 85, b: 140 }, { layer: 'arms', type: 'wave', a: 145, b: 165 },
  { layer: 'arms', type: 'pose', pose: 'hold', a: 170, b: 225 }, { layer: 'arms', type: 'wave', a: 230, b: 250 },
  { layer: 'head', type: 'look', dir: 'down', a: 60, b: 80 }, { layer: 'head', type: 'look', dir: 'down', a: 145, b: 165 },
  { layer: 'head', type: 'look', dir: 'down', a: 230, b: 250 },
  { layer: 'face', face: 'smile', a: 60 }, { layer: 'face', face: 'smile', a: 145 }, { layer: 'face', face: 'smile', a: 230 },
  { layer: 'face', face: 'happy', a: 260 },
], { start: [-1.4, 0, -1.4], scale: 0.85, camPos });
// --- Beat B: teacher at the front, two students behind their desks.
const teacher = buildActor([
  { type: 'idle', a: 310, b: 619 },
  { layer: 'arms', type: 'point', dir: 'right', a: 330, b: 420 },
  { layer: 'arms', type: 'wave', a: 430, b: 500 },
  { layer: 'arms', type: 'point', dir: 'left', a: 510, b: 580 },
  { layer: 'head', type: 'look', dir: 'right', a: 330, b: 420 },
  { layer: 'head', type: 'look', dir: 'left', a: 510, b: 580 },
  { layer: 'face', face: 'smile', a: 330 }, { layer: 'face', face: 'happy', a: 430 },
], { start: [0, 0, -2.2], scale: 0.8, camPos, yaw: 180 });
const boy = buildActor([
  { type: 'idle', a: 310, b: 619 },
  { layer: 'arms', type: 'wave', a: 440, b: 500 },
  { layer: 'face', face: 'happy', a: 440 },
], { start: [-0.85, 0, 0.6], scale: 0.7, camPos, yaw: 180 });
const girl = buildActor([
  { type: 'idle', a: 310, b: 619 },
  { layer: 'arms', type: 'wave', a: 520, b: 580 },
  { layer: 'face', face: 'smile', a: 520 },
], { start: [0.85, 0, 0.6], scale: 0.7, camPos, yaw: 180 });
// --- Beat C: close-up girl, camera orbits (she stands still, waves at the end).
const closeGirl = buildActor([
  { type: 'idle', a: 620, b: 774 },
  { layer: 'arms', type: 'wave', a: 700, b: 770 },
  { layer: 'face', face: 'smile', a: 620 }, { layer: 'face', face: 'laugh', a: 700 },
], { start: [0, 0, 0], scale: 1, camPos, yaw: 180 });
export const TIMELINES = { farmer, teacher, boy, girl, closeGirl };
const SOWS = [[62, -0.6], [147, 0.45], [232, 1.2]];
const RICE_KINDS = ['seed', 'sprout', 'riceYoung', 'riceGrown', 'riceRipe'];
const RICE_SIZES = [1.5, 1.5, 1.2, 1.2, 1.2];
const TREE_KINDS = ['seed', 'sprout', 'sapling', 'tree'];
const TREE_SIZES = [1.5, 1.5, 1.0, 0.8];
const GROW_X = 0.45, GROW_Z = -1.4, TREE_X = -1.0, TREE_Z = -1.6;
const HUD = { ep: 110, title: 'Dunia 3D', watermark: null, colors: hudColors('education'),
  headlines: [
    { a: 0, b: 309, lines: ['SAWAH 3D', 'PETANI MENABUR'], colors: ['#ffffff', '#ffd23a', '#ffffff', '#ffd23a'] },
    { a: 310, b: 619, lines: ['KELAS 3D', 'GURU & MURID'], colors: ['#ffffff', '#7ddb6a', '#ffffff', '#7ddb6a'] },
    { a: 620, b: 774, lines: ['WAJAH 3D', 'KAMERA MENGORBIT'], colors: ['#ffffff', '#f2c230', '#ffffff', '#f2c230'] },
    { a: 775, b: 929, lines: ['POTONGAN TANAH 3D', 'AKAR TUMBUH'], colors: ['#ffffff', '#e8b92c', '#ffffff', '#e8b92c'] },
  ].map((h) => h),
  chips: [[10, 55, 'SAWAH'], [60, 80, 'TABUR 1'], [145, 165, 'TABUR 2'], [230, 250, 'TABUR 3'], [320, 400, 'KELAS'], [440, 500, 'MURID'], [620, 700, 'ORBIT'], [700, 770, 'LAMBAI'], [780, 850, 'AKAR'], [880, 920, 'RETAK']].map(([a, b, t]) => ({ a, b, text: t, x: 110, y: 540 })) };
const field = (v, g) => {
  // Mostly mud with narrow water strips (the old version was mostly light-blue
  // water and read as sky, not a paddy field).
  v.quad(g, [-5, 0, 8], [5, 0, 8], [5, 0, -4], [-5, 0, -4], '#8a7a4a', { ink: false });
  const water = (z0, z1, col) => v.quad(g, [-5, 0.02, z1], [5, 0.02, z1], [5, 0.02, z0], [-5, 0.02, z0], col, { ink: false });
  const bund = (z) => v.quad(g, [-5, 0.03, z + 0.09], [5, 0.03, z + 0.09], [5, 0.03, z - 0.09], [-5, 0.03, z - 0.09], '#b08a4a', { ink: false });
  water(-3.6, -3.0, '#6aa8b8'); bund(-2.95); water(-2.5, -1.9, '#6aa8b8'); bund(-1.85); water(-1.1, -0.5, '#6aa8b8'); bund(-0.45); water(0.3, 0.9, '#6aa8b8'); bund(0.95); water(1.8, 2.4, '#6aa8b8'); bund(2.45); water(3.6, 4.4, '#6aa8b8'); bund(4.45);
};
const drawGrowth3d = (S, kinds, sizes, x, z, f, f0, f1) => {
  const { stage, k } = growStage(f, f0, f1, kinds.length);
  if (stage > 0) S.mesh(thing3d(kinds[stage - 1], {}, [x, 0, z], sizes[stage - 1]));
  S.mesh(thing3d(kinds[stage], {}, [x, 0, z], sizes[stage] * (0.6 + 0.4 * k)));
};
// Beat D: the two-seeds diorama — seeds + roots inside the soil block, the
// rock cracks and a sprout breaks through on the right.
const soilDiorama = (f) => {
  const m = soilBlock3d({ rocks: true });
  const tA = clamp01((f - 780) / 60), tB = clamp01((f - 800) / 80);
  const s1 = prop3D('seedChar', { mood: 'happy' }); s1.place({ p: [-0.35, 0.55, -0.15] }); m.merge(s1);
  const r1 = prop3D('root', { t: tA, glow: tA }); r1.place({ p: [-0.35, 0.62, -0.13] }); m.merge(r1);
  const s2 = prop3D('seedChar', { mood: 'determined', headband: true }); s2.place({ p: [0.4, 0.55, -0.15] }); m.merge(s2);
  const r2 = prop3D('root', { t: tB }); r2.place({ p: [0.4, 0.62, -0.13] }); m.merge(r2);
  const crack = clamp01((f - 850) / 40), split = clamp01((f - 880) / 40);
  const rc = prop3D('rockCrack', { crack, split }); rc.place({ p: [0.4, 0.1, -0.1] }); m.merge(rc);
  if (f > 800) { const sp = prop3D('sprout', {}); sp.place({ p: [-0.35, 0.78, -0.15], s: clamp01((f - 800) / 80) * 1.2 }); m.merge(sp); }
  if (f > 880) { const sp = prop3D('sprout', {}); sp.place({ p: [0.4, 0.78, -0.15], s: clamp01((f - 880) / 40) * 0.5 }); m.merge(sp); }
  return m;
};
export const renderFrame = (g, f) => {
  const v = new View(CAM(f)), S = new Stage(v, g);
  skyGrad(g, P.sky[0], P.sky[1]);
  if (f < 310) {
    field(v, g);
    S.mesh(thing3d('mountain', {}, [-1.7, 0, -3.9], 1.2));
    S.mesh(thing3d('cloud', {}, [1.6, 2.5, -3.9], 0.8));
    S.mesh(thing3d('cloud', {}, [-0.2, 2.8, -3.9], 0.7));
    S.mesh(thing3d('sun', {}, [2.3, 2.4, -3.9], 0.55));
    S.mesh(thing3d('tree', {}, [1.9, 0, -3.5], 0.95));
    S.mesh(thing3d('paddyField', {}, [0.9, 0, -3.0], 1.0));
    S.mesh(thing3d('flower', {}, [-1.0, 0, 0.8], 0.9));
    S.mesh(thing3d('butterfly', { flap: 0.5 + 0.5 * Math.sin(f * 0.25) }, [1.3, 2.2, 0.3], 0.8));
    S.mesh(thing3d('cat', {}, [-1.2, 0, -0.2], 0.9));
    SOWS.forEach(([f0, x0]) => { for (let j = 0; j < 3; j++) { const d = seedFall(f, f0 + j * 5, 16); if (d.t <= 0) continue;
      if (f >= 300 && x0 === GROW_X) continue;
      const x = x0 + (j - 1) * 0.16, y = 0.85 - d.y * 0.82;
      S.mesh(thing3d('seed', {}, [x, y, -1.4], 1.5)); } });
    if (f >= 60) drawGrowth3d(S, RICE_KINDS, RICE_SIZES, GROW_X, GROW_Z, f, 60, 300);
    if (f >= 120) drawGrowth3d(S, TREE_KINDS, TREE_SIZES, TREE_X, TREE_Z, f, 120, 300);
    S.mesh(person3d(f, farmer, actorSpec(farmer, f, { look: CH_COSTUMES.petani, seed: 5, tag: 'farmer' }), 0.85));
    S.flush();
    if (f >= 5 && f <= 55) pop(g, text('DUNIA 3D\nSAWAH', { ...titleOpts('education'), size: 150 }), 700, 760, 520, f, 5, 55);
  } else if (f < 620) {
    roomShell(v, g, TH.bright);
    S.mesh(thing3d('blackboard', {}, [0, 0, -3.85], 1.0));
    S.mesh(thing3d('bookshelf', {}, [-3.6, 0, -3.7], 1.0));
    S.mesh(thing3d('plant', {}, [3.6, 0, -3.5], 1.0));
    S.mesh(thing3d('desk', {}, [-0.85, 0, 0.6], 1.0));
    S.mesh(thing3d('desk', {}, [0.85, 0, 0.6], 1.0));
    S.mesh(thing3d('chair', {}, [-0.85, 0, 1.3], 1.0));
    S.mesh(thing3d('chair', {}, [0.85, 0, 1.3], 1.0));
    S.mesh(thing3d('book', {}, [-0.85, 0.78, 0.6], 1.0));
    S.mesh(thing3d('book', {}, [0.85, 0.78, 0.6], 1.0));
    S.mesh(person3d(f, teacher, actorSpec(teacher, f, { look: CH_COSTUMES.guru, seed: 3, tag: 'guru' }), 0.8));
    S.mesh(person3d(f, boy, actorSpec(boy, f, { look: CH_COSTUMES.pelajar, seed: 4, tag: 'boy' }), 0.7));
    S.mesh(person3d(f, girl, actorSpec(girl, f, { look: CH_COSTUMES.pelajarPutri, seed: 6, tag: 'girl' }), 0.7));
    S.flush();
    if (f >= 315 && f <= 365) pop(g, text('KELAS 3D', { ...titleOpts('education'), size: 150 }), 700, 760, 520, f, 315, 365);
  } else if (f < 775) {
    v.quad(g, [-8, 0, 8], [8, 0, 8], [8, 0, -6], [-8, 0, -6], '#7d8a52', { ink: false });
    S.mesh(thing3d('tree', {}, [-2.2, 0, -2.5], 0.9));
    S.mesh(thing3d('flower', {}, [1.6, 0, -1.0], 0.9));
    S.mesh(thing3d('cloud', {}, [1.5, 2.6, -3.5], 0.8));
    S.mesh(person3d(f, closeGirl, actorSpec(closeGirl, f, { look: CH_COSTUMES.pelajarPutri, seed: 6, tag: 'close' }), 1.0));
    S.flush();
    if (f >= 625 && f <= 675) pop(g, text('WAJAH 3D', { ...titleOpts('education'), size: 150 }), 280, 200, 520, f, 625, 675);
  } else {
    v.quad(g, [-8, 0, 8], [8, 0, 8], [8, 0, -6], [-8, 0, -6], '#b08a4a', { ink: false });
    S.mesh(soilDiorama(f));
    S.flush();
    if (f >= 780 && f <= 830) pop(g, text('POTONGAN\nTANAH 3D', { ...titleOpts('education'), size: 130 }), 700, 760, 520, f, 780, 830);
    dayCounter(g, f, { a: 780, b: 925, x: 540, y: 1760, days: [2, 3, 15, 54, 212, 317], size: 110 });
  }
  applyGenre(g, f, 'education', { scratch });
  drawHud(g, f, HUD);
};
