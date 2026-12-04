// Body & terrain demo (v1.11, 31 s): smooth human bodies (5 models), living
// terrain (ridge mountains, river, climbing road, rice terraces with a bund
// path, waving ocean). Characters walk ON the terrain — their meshes are
// lifted by the same height function the ground is built from.
// Beat A 0-259: valley wide — 3 walkers (adult, slim, child) climb the road,
//   river on the left, ridge behind.
// Beat B 260-519: rice terraces — farmer walks the bund-top path, hijab
//   woman + child plant on the front terrace.
// Beat C 520-719: model line-up — adult, fem (hijab), heavy, child, close.
// Beat D 720-929: beach — two walkers on the sand, animated ocean, barrel wave.
// Run: node fallback/render_segments.mjs example/body_terrain_demo/story.mjs out/body_terrain_demo --blur 2
import { View, W, H, Stage, skyGrad, person3d, thing3d, prop3D, TH, text, pop } from '../../fallback/kit.mjs';
import { buildActor, actorSpec } from '../../engine/actions.js';
import { CH_COSTUMES } from '../../engine/chars.js';
import { drawHud } from '../../engine/hud.js';
import { genreOf, applyGenre, titleOpts, hudColors } from '../../engine/genres.js';
import { eulerMat } from '../../engine/mesh3d.js';
import { valleyH, beachH, roadPath } from '../../engine/props3d.js';
import { createCanvas } from '@napi-rs/canvas';
export const TOTAL = 930, FPS = 30, SHOTS = [{ id: 'body_terrain', a: 0, b: 929 }];
const scratch = createCanvas(1080, 1920);
const P = genreOf('education');
const clamp01 = (x) => Math.max(0, Math.min(1, x));
// Lift a character mesh onto the terrain: the timeline gives the XZ pos,
// the shared height function gives the ground height there.
const onGround = (m, f, tl, hFn) => { const p = tl.at(f).pos; m.xform(eulerMat(0, 0, 0), [0, hFn(p[0], p[2]) + 0.03, 0]); return m; };
// Walk segments along the road curve, s0 -> s1 over f0..f1.
const roadWalk = (s0, s1, f0, f1, steps = 5) => {
  const segs = [];
  for (let i = 0; i < steps; i++) {
    const a = Math.round(f0 + (f1 - f0) * i / steps), b = Math.round(f0 + (f1 - f0) * (i + 1) / steps);
    const [x, z] = roadPath(s0 + (s1 - s0) * (i + 1) / steps);
    segs.push({ type: 'walk', a, b, to: [x, z] });
  }
  return segs;
};
const walkAlong = (pts, f0, f1) => {
  const segs = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = Math.round(f0 + (f1 - f0) * i / (pts.length - 1)), b = Math.round(f0 + (f1 - f0) * (i + 1) / (pts.length - 1));
    segs.push({ type: 'walk', a, b, to: pts[i + 1] });
  }
  return segs;
};
const CAM = (f) => {
  if (f < 260) return { pos: [0.5, 3.5, 13], look: [0.8, 1.0, -3], fov: 50, roll: 0, shift: 190 };
  if (f < 520) return { pos: [0, 2.2, 7.5], look: [0, 0.5, -2.5], fov: 45, roll: 0, shift: 190 };
  if (f < 720) { const k = (f - 520) / 200; return { pos: [-0.4 + k * 0.8, 1.4, 8], look: [0, 1.0, 0], fov: 45, roll: 0, shift: 190 }; }
  return { pos: [0, 2.2, 7.5], look: [0, 0.3, -3.5], fov: 45, roll: 0, shift: 190 }; // (v1.11 fix round 2 reverted: the higher/closer camera [0,3,6.5] cut the walkers off at the waist and pushed the shells out of frame sideways — a portrait frame from 6.5 m is only ~2.5 m wide at the sand, so the walkers must be shot from 7.5 m; the empty-sand fix is the dressing placement, not the camera)
};
const camPos = (f) => CAM(f).pos;
// --- Beat A: three walkers climb the road (staggered along it).
const walkerA = buildActor([...roadWalk(0.20, 0.60, 10, 250), { layer: 'arms', type: 'wave', a: 228, b: 255 }, { layer: 'face', face: 'happy', a: 228 }], { start: [roadPath(0.20)[0], 0, roadPath(0.20)[1]], scale: 1, camPos });
const walkerB = buildActor([...roadWalk(0.12, 0.52, 10, 250), { layer: 'arms', type: 'wave', a: 232, b: 255 }, { layer: 'face', face: 'smile', a: 232 }], { start: [roadPath(0.12)[0], 0, roadPath(0.12)[1]], scale: 1, camPos });
const walkerC = buildActor([...roadWalk(0.04, 0.44, 10, 250), { layer: 'arms', type: 'wave', a: 236, b: 255 }, { layer: 'face', face: 'happy', a: 236 }], { start: [roadPath(0.04)[0], 0, roadPath(0.04)[1]], scale: 1, camPos });
// --- Beat B: farmer walks the bund-top path; hijab woman + child plant.
const bundFarmer = buildActor([
  ...walkAlong([[-2.5, -1.85], [-1.2, -1.85], [0, -1.85], [1.2, -1.85], [2.5, -1.85]], 270, 500),
  { layer: 'arms', type: 'wave', a: 480, b: 510 }, { layer: 'face', face: 'happy', a: 480 },
], { start: [-2.5, 0, -1.85], scale: 1, camPos });
const planterW = buildActor([
  { type: 'idle', a: 260, b: 519 },
  { layer: 'arms', type: 'wave', a: 400, b: 450 }, { layer: 'face', face: 'smile', a: 400 },
], { start: [-1.2, 0, 0.5], scale: 1, camPos, yaw: 180 });
const planterC = buildActor([
  { type: 'idle', a: 260, b: 519 },
  { layer: 'arms', type: 'wave', a: 450, b: 500 }, { layer: 'face', face: 'happy', a: 450 },
], { start: [1.2, 0, 0.5], scale: 1, camPos, yaw: 180 });
// --- Beat C: the four body models stand in a row, waving in turn.
// (v1.11 fix: x ±1.35 put the leftmost model half out of frame — tightened
// to ±1.0, camera pulled back to z 8 so all four fit with margin)
const lineUp = [
  { look: { ...CH_COSTUMES.guru }, x: -1.0, wave: [540, 580], face: 'smile' },
  { look: { ...CH_COSTUMES.hijabers, body: 'fem' }, x: -0.33, wave: [580, 620], face: 'happy' },
  { look: { ...CH_COSTUMES.tukang, body: 'heavy' }, x: 0.33, wave: [620, 660], face: 'smile' },
  { look: { ...CH_COSTUMES.anakSantai, body: 'child' }, x: 1.0, wave: [660, 700], face: 'happy' },
].map(({ look, x, wave, face }) => buildActor([
  { type: 'idle', a: 520, b: 719 },
  { layer: 'arms', type: 'wave', a: wave[0], b: wave[1] }, { layer: 'face', face, a: wave[0] },
], { start: [x, 0, 0], scale: 1, camPos, yaw: 180 }));
// --- Beat D: two walkers on the sand along the shore (near the water so the
// foreground berm cannot hide their legs).
const beachA = buildActor([
  ...walkAlong([[-2, 0.5], [-1, 0.5], [0, 0.5], [1, 0.5], [2, 0.5]], 730, 920),
  { layer: 'arms', type: 'wave', a: 900, b: 925 }, { layer: 'face', face: 'happy', a: 900 },
], { start: [-2, 0, 0.5], scale: 1, camPos });
const beachB = buildActor([
  ...walkAlong([[-2.6, 1.1], [-1.6, 1.1], [-0.6, 1.1], [0.4, 1.1], [1.4, 1.1]], 730, 920),
  { layer: 'arms', type: 'wave', a: 905, b: 925 }, { layer: 'face', face: 'smile', a: 905 },
], { start: [-2.6, 0, 1.1], scale: 1, camPos });
export const TIMELINES = { walkerA, walkerB, walkerC, bundFarmer, planterW, planterC, beachA, beachB, ...Object.fromEntries(lineUp.map((tl, i) => ['line' + i, tl])) };
const HUD = { ep: 111, title: 'Badan & Terrain 3D', watermark: null, colors: hudColors('education'),
  headlines: [
    { a: 0, b: 259, lines: ['LEMBANG 3D', 'SUNGAI & JALAN MENANJAK'], colors: ['#ffffff', '#7ddb6a', '#ffffff', '#7ddb6a'] },
    { a: 260, b: 519, lines: ['SAWAH BERTINGKAT', 'JALAN DI ATAS PEMATANG'], colors: ['#ffffff', '#ffd23a', '#ffffff', '#ffd23a'] },
    { a: 520, b: 719, lines: ['EMPAT MODEL BADAN', 'TINGGI · KURUS · GEMUK · ANAK'], colors: ['#ffffff', '#f2c230', '#ffffff', '#f2c230'] },
    { a: 720, b: 929, lines: ['PANTAI 3D', 'LAUT BERGELOMBANG'], colors: ['#ffffff', '#7ddbff', '#ffffff', '#7ddbff'] },
  ].map((h) => h),
  chips: [[10, 60, 'LEMBANG'], [120, 180, 'SUNGAI'], [200, 250, 'JALAN NAIK'], [270, 330, 'SAWAH'], [400, 450, 'TANAM'], [520, 580, 'DEWASA'], [580, 620, 'HIJAB'], [620, 660, 'GEMUK'], [660, 700, 'ANAK'], [730, 800, 'PANTAI'], [800, 880, 'OMBAK']].map(([a, b, t]) => ({ a, b, text: t, x: 110, y: 540 })) };
const flatGround = (v, g, col) => v.quad(g, [-10, 0, 10], [10, 0, 10], [10, 0, -10], [-10, 0, -10], col, { ink: false });
export const renderFrame = (g, f) => {
  const v = new View(CAM(f)), S = new Stage(v, g);
  skyGrad(g, P.sky[0], P.sky[1]);
  if (f < 260) {
    S.mesh(thing3d('valley', {}, [0, 0, 0], 1));
    S.mesh(thing3d('ridge', {}, [0, 0, 0], 1));
    S.mesh(thing3d('river', { t: f * 0.05 }, [0, 0, 0], 1));
    S.mesh(thing3d('roadHill', {}, [0, 0, 0], 1));
    const f1 = thing3d('forest', { n: 5, seed: 4, w: 6, d: 4 }, [-5.5, valleyH(-5.5, -5), -5], 1); S.mesh(f1);
    const f2 = thing3d('forest', { n: 4, seed: 9, w: 5, d: 3 }, [5.8, valleyH(5.8, -4), -4], 1); S.mesh(f2);
    S.mesh(thing3d('cloud', {}, [2, 3.2, -6], 0.9));
    S.mesh(thing3d('cloud', {}, [-3, 3.6, -7], 0.7));
    S.mesh(thing3d('sun', {}, [4, 3.5, -6], 0.6));
    S.mesh(onGround(person3d(f, walkerA, actorSpec(walkerA, f, { look: CH_COSTUMES.petani, seed: 5, tag: 'wA' }), 1), f, walkerA, valleyH));
    S.mesh(onGround(person3d(f, walkerB, actorSpec(walkerB, f, { look: { ...CH_COSTUMES.pelajar, body: 'slim' }, seed: 4, tag: 'wB' }), 1), f, walkerB, valleyH));
    S.mesh(onGround(person3d(f, walkerC, actorSpec(walkerC, f, { look: { ...CH_COSTUMES.anakSantai, body: 'child' }, seed: 6, tag: 'wC' }), 1), f, walkerC, valleyH));
    S.flush();
    if (f >= 5 && f <= 55) pop(g, text('BADAN &\nTERRAIN 3D', { ...titleOpts('education'), size: 130 }), 700, 760, 520, f, 5, 55);
  } else if (f < 520) {
    flatGround(v, g, '#7a9a4a');
    S.mesh(thing3d('paddyTerrace', {}, [0, 0, 0], 1));
    // background mountains are the ridge range (v1.11 fix): the old
    // triangle pyramids directly broke Ade's "gunung itu tidak segitiga
    // doang" — lower peaks here than in the valley so they sit in the same
    // band the pyramids occupied. Peaks kept narrow (width 2.0–2.5) and
    // close (±5) so all three read inside the portrait frame, and snowH
    // 4.0 so the 5.2 centre peak gets a snow cap (v1.11 fix 4 round 2 — the
    // first fix's ±10 peaks were out of frame and 5.2 never reached 4.8).
    S.mesh(thing3d('ridge', { peaks: [[-5, 4.0, 2.0], [0, 5.2, 2.5], [5, 4.0, 2.0]], snowH: 4.0 }, [0, 0, 0], 1));
    S.mesh(thing3d('cloud', {}, [2.5, 3.0, -6], 0.8));
    S.mesh(thing3d('sun', {}, [-3.5, 3.2, -6], 0.55));
    S.mesh(onGround(person3d(f, bundFarmer, actorSpec(bundFarmer, f, { look: CH_COSTUMES.petani, seed: 5, tag: 'bF' }), 1), f, bundFarmer, () => 0.69));
    S.mesh(onGround(person3d(f, planterW, actorSpec(planterW, f, { look: { ...CH_COSTUMES.hijabers, body: 'fem' }, seed: 6, tag: 'pW' }), 1), f, planterW, () => 0.08));
    S.mesh(onGround(person3d(f, planterC, actorSpec(planterC, f, { look: { ...CH_COSTUMES.anakSantai, body: 'child' }, seed: 7, tag: 'pC' }), 1), f, planterC, () => 0.08));
    S.flush();
    if (f >= 265 && f <= 315) pop(g, text('SAWAH\nBERTINGKAT', { ...titleOpts('education'), size: 130 }), 700, 760, 520, f, 265, 315);
  } else if (f < 720) {
    flatGround(v, g, '#69a844');
    S.mesh(thing3d('tree', {}, [-2.2, 0, -2], 0.9));
    S.mesh(thing3d('flower', {}, [2.2, 0, -1.5], 0.9));
    S.mesh(thing3d('cloud', {}, [2, 3.0, -4], 0.8));
    const looks = [
      { ...CH_COSTUMES.guru }, { ...CH_COSTUMES.hijabers, body: 'fem' },
      { ...CH_COSTUMES.tukang, body: 'heavy' }, { ...CH_COSTUMES.anakSantai, body: 'child' },
    ];
    lineUp.forEach((tl, i) => S.mesh(person3d(f, tl, actorSpec(tl, f, { look: looks[i], seed: 3 + i, tag: 'line' + i }), 1)));
    S.flush();
    if (f >= 525 && f <= 575) pop(g, text('EMPAT\nMODEL', { ...titleOpts('education'), size: 130 }), 700, 760, 520, f, 525, 575);
  } else {
    S.mesh(thing3d('beach', {}, [0, 0, 0], 1));
    S.mesh(thing3d('ocean', { t: f * 0.06 }, [0, 0, 0], 1));
    S.mesh(thing3d('wave', {}, [-1.6, 0, -2.5], 1.2)); // barrel at the water's edge, left of the walkers' path (x -1.6, not -2.2, so it stays fully in frame with the closer round-2 camera)
    S.mesh(thing3d('cloud', {}, [2.5, 3.2, -6], 0.8));
    S.mesh(thing3d('sun', {}, [3.5, 3.8, -8], 0.6)); // right side — the left side holds the PANTAI chip
    S.mesh(onGround(person3d(f, beachA, actorSpec(beachA, f, { look: CH_COSTUMES.petani, seed: 5, tag: 'sA' }), 1), f, beachA, beachH));
    S.mesh(onGround(person3d(f, beachB, actorSpec(beachB, f, { look: { ...CH_COSTUMES.pelajarPutri, body: 'fem' }, seed: 6, tag: 'sB' }), 1), f, beachB, beachH));
    S.flush();
    if (f >= 725 && f <= 775) pop(g, text('PANTAI 3D', { ...titleOpts('education'), size: 130 }), 700, 760, 520, f, 725, 775);
  }
  applyGenre(g, f, 'education', { scratch });
  drawHud(g, f, HUD);
};
