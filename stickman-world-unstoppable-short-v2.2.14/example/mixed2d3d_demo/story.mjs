// Mixed 2D/3D demo (v1.15, 31 s): characters are 2D again (engine/chars.js),
// the world stays 3D (props3d.js / mesh3d.js). The 2D cards stand ON the 3D
// terrain through personGround(): the same height function the terrain mesh
// is built from lifts the card's feet onto the ground, and Stage.sprite()
// depth-sorts the cards against the 3D meshes (a desk in front of a student
// really occludes the student's legs).
// Beat A 0-259: sawah bertingkat — 2D farmer walks the bund-top path,
//   2D hijab woman + 2D child plant on the front terrace (paddyTerrace +
//   ridge, both 3D).
// Beat B 260-519: kelas — roomShell + 3D blackboard/desks/chairs/bookshelf,
//   2D teacher at the blackboard + 3D students standing at their desks,
//   all facing the camera, waving in turn.
// Beat C 520-719: keluarga close-up — ayah (sidepart), ibuHijab (pasmina),
//   kakek (peci + elder + kumis), anakLaki (bowl), anakPerempuan (kidbuns),
//   waving in turn on flat 3D grass with a 3D tree.
// Beat D 720-929: pantai — two 2D walkers on the sand (beachH), 3D ocean +
//   barrel wave.
// Run: node fallback/render_segments.mjs example/mixed2d3d_demo/story.mjs out/mixed2d3d_demo --blur 2
import { View, W, H, Stage, skyGrad, personGround, thing3d, prop3D, roomShell, TH, text, pop } from '../../fallback/kit.mjs';
import { buildActor, actorSpec } from '../../engine/actions.js';
import { CH_COSTUMES } from '../../engine/chars.js';
import { drawHud } from '../../engine/hud.js';
import { genreOf, applyGenre, titleOpts, hudColors } from '../../engine/genres.js';
import { beachH } from '../../engine/props3d.js';
import { createCanvas } from '@napi-rs/canvas';
export const TOTAL = 930, FPS = 30, SHOTS = [{ id: 'mixed2d3d', a: 0, b: 929 }];
const scratch = createCanvas(1080, 1920);
const P = genreOf('education');
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const walkAlong = (pts, f0, f1) => {
  const segs = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = Math.round(f0 + (f1 - f0) * i / (pts.length - 1)), b = Math.round(f0 + (f1 - f0) * (i + 1) / (pts.length - 1));
    segs.push({ type: 'walk', a, b, to: pts[i + 1] });
  }
  return segs;
};
const CAM = (f) => {
  if (f < 260) return { pos: [0, 2.2, 7.5], look: [0, 0.5, -2.5], fov: 45, roll: 0, shift: 190 };
  if (f < 520) return { pos: [0, 2.0, 7.7], look: [0, 1.0, -2], fov: 50, roll: 0, shift: 190 }; // fov 50 (not 45): the 2D cards are 1.35 m wide — at fov 45 the left student and the teacher were half out of frame
  if (f < 720) return { pos: [0, 1.4, 8], look: [0, 1.0, 0], fov: 45, roll: 0, shift: 190 };
  return { pos: [0, 2.2, 7.5], look: [0, 0.3, -3.5], fov: 45, roll: 0, shift: 190 };
};
const camPos = (f) => CAM(f).pos;
// --- Beat A: farmer walks the bund (top terrace y 0.69); planters on the
// front terrace (y 0.08). Sideways walking shows the FRONT card.
const bundFarmer = buildActor([
  ...walkAlong([[-2.5, -1.85], [-1.2, -1.85], [0, -1.85], [1.2, -1.85], [2.5, -1.85]], 10, 250),
  { layer: 'arms', type: 'wave', a: 228, b: 255 }, { layer: 'face', face: 'happy', a: 228 },
], { start: [-2.5, 0, -1.85], scale: 1, camPos });
const planterW = buildActor([
  { type: 'idle', a: 0, b: 259 },
  { layer: 'arms', type: 'wave', a: 140, b: 180 }, { layer: 'face', face: 'smile', a: 140 },
], { start: [-1.2, 0, 0.5], scale: 1, camPos, yaw: 180 });
const planterC = buildActor([
  { type: 'idle', a: 0, b: 259 },
  { layer: 'arms', type: 'wave', a: 180, b: 220 }, { layer: 'face', face: 'happy', a: 180 },
], { start: [1.2, 0, 0.5], scale: 1, camPos, yaw: 180 });
// --- Beat B: teacher + 3 students facing the camera, waving in turn.
const teacher = buildActor([
  { type: 'idle', a: 260, b: 519 },
  { layer: 'arms', type: 'wave', a: 400, b: 450 }, { layer: 'face', face: 'smile', a: 400 },
], { start: [-2.2, 0, -2.8], scale: 1, camPos, yaw: 180 });
const students = [
  { look: { ...CH_COSTUMES.pelajar }, x: -0.85, wave: [300, 340], face: 'happy' },
  { look: { ...CH_COSTUMES.pelajarPutri, body: 'fem' }, x: 0, wave: [340, 380], face: 'smile' },
  { look: { ...CH_COSTUMES.anakSantai, body: 'child' }, x: 0.85, wave: [380, 420], face: 'happy' },
].map(({ look, x, wave, face }) => buildActor([
  { type: 'idle', a: 260, b: 519 },
  { layer: 'arms', type: 'wave', a: wave[0], b: wave[1] }, { layer: 'face', face, a: wave[0] },
], { start: [x, 0, 1.5], scale: 1, camPos, yaw: 180 }));
// --- Beat C: family line-up, close. 5 people, 0.66 spacing, camera z 8.
const family = [
  { look: { ...CH_COSTUMES.ayah }, x: -1.32, wave: [540, 580], face: 'smile' },
  { look: { ...CH_COSTUMES.ibuHijab }, x: -0.66, wave: [580, 620], face: 'happy' },
  { look: { ...CH_COSTUMES.kakek }, x: 0, wave: [620, 660], face: 'smile' },
  { look: { ...CH_COSTUMES.anakLaki }, x: 0.66, wave: [660, 700], face: 'happy' },
  { look: { ...CH_COSTUMES.anakPerempuan }, x: 1.32, wave: [690, 718], face: 'happy' },
].map(({ look, x, wave, face }) => buildActor([
  { type: 'idle', a: 520, b: 719 },
  { layer: 'arms', type: 'wave', a: wave[0], b: wave[1] }, { layer: 'face', face, a: wave[0] },
], { start: [x, 0, 0], scale: 1, camPos, yaw: 180 }));
// --- Beat D: two walkers on the sand along the shore. beachB walks a
// shorter, lower path and lags behind beachA: the 2D cards are 1.35 m wide,
// so the body_terrain spacing (0.6 m apart in x) made the two walkers
// overlap into one blob.
const beachA = buildActor([
  ...walkAlong([[-2, 0.5], [-1, 0.5], [0, 0.5], [1, 0.5], [2, 0.5]], 730, 920),
  { layer: 'arms', type: 'wave', a: 900, b: 925 }, { layer: 'face', face: 'happy', a: 900 },
], { start: [-2, 0, 0.5], scale: 1, camPos });
const beachB = buildActor([
  ...walkAlong([[-2.8, 1.5], [-2, 1.5], [-1.2, 1.5], [-0.4, 1.5], [0.2, 1.5]], 730, 920),
  { layer: 'arms', type: 'wave', a: 905, b: 925 }, { layer: 'face', face: 'smile', a: 905 },
], { start: [-2.8, 0, 1.5], scale: 1, camPos });
export const TIMELINES = { bundFarmer, planterW, planterC, teacher, beachA, beachB,
  ...Object.fromEntries(students.map((tl, i) => ['student' + i, tl])),
  ...Object.fromEntries(family.map((tl, i) => ['fam' + i, tl])) };
const HUD = { ep: 115, title: 'Karakter 2D di Dunia 3D', watermark: null, colors: hudColors('education'),
  headlines: [
    { a: 0, b: 259, lines: ['SAWAH 3D', 'KARAKTER 2D BERJALAN DI PEMATANG'], colors: ['#ffffff', '#ffd23a', '#ffffff', '#ffd23a'] },
    { a: 260, b: 519, lines: ['KELAS 3D', 'MEJA & PAPAN TULIS 3D, MURID 2D'], colors: ['#ffffff', '#7ddbff', '#ffffff', '#7ddbff'] },
    { a: 520, b: 719, lines: ['KELUARGA 2D', 'AYAH · IBU · KAKEK · ANAK'], colors: ['#ffffff', '#f2c230', '#ffffff', '#f2c230'] },
    { a: 720, b: 929, lines: ['PANTAI 3D', 'DUA PEJALAN 2D DI PASIR'], colors: ['#ffffff', '#7ddbff', '#ffffff', '#7ddbff'] },
  ].map((h) => h),
  chips: [[10, 60, 'SAWAH'], [140, 180, 'TANAM'], [270, 330, 'KELAS'], [340, 380, 'MURID'], [520, 580, 'AYAH'], [580, 620, 'IBU'], [620, 660, 'KAKEK'], [660, 700, 'ANAK'], [730, 800, 'PANTAI'], [800, 880, 'OMBAK']].map(([a, b, t]) => ({ a, b, text: t, x: 110, y: 540 })) };
const flatGround = (v, g, col) => v.quad(g, [-10, 0, 10], [10, 0, 10], [10, 0, -10], [-10, 0, -10], col, { ink: false });
// Place a 2D character on 3D ground: personGround returns { img, p, s }.
// bias nudges the sprite's sort depth (Stage draws larger depth first):
// the beach mesh's centroid (z 3.5) is nearer the camera than the walkers,
// so without a negative bias the sand is drawn over their legs.
const put2d = (S, f, tl, base, hFn, scale, bias = 0) => { const r = personGround(f, tl, base, hFn, scale); S.sprite(r.img, r.p, r.s, bias ? { bias } : undefined); };
const flat0 = () => 0;
export const renderFrame = (g, f) => {
  const v = new View(CAM(f)), S = new Stage(v, g);
  skyGrad(g, P.sky[0], P.sky[1]);
  if (f < 260) {
    flatGround(v, g, '#7a9a4a');
    S.mesh(thing3d('paddyTerrace', {}, [0, 0, 0], 1));
    S.mesh(thing3d('ridge', { peaks: [[-5, 4.0, 2.0], [0, 5.2, 2.5], [5, 4.0, 2.0]], snowH: 4.0 }, [0, 0, 0], 1));
    S.mesh(thing3d('cloud', {}, [2.5, 3.0, -6], 0.8));
    S.mesh(thing3d('sun', {}, [-3.5, 3.2, -6], 0.55));
    put2d(S, f, bundFarmer, { look: CH_COSTUMES.petani, seed: 5, tag: 'mF' }, () => 0.69);
    put2d(S, f, planterW, { look: { ...CH_COSTUMES.ibuHijab, body: 'fem' }, seed: 6, tag: 'mW' }, () => 0.08);
    put2d(S, f, planterC, { look: { ...CH_COSTUMES.anakSantai, body: 'child' }, seed: 7, tag: 'mC' }, () => 0.08);
    S.flush();
    if (f >= 5 && f <= 55) pop(g, text('KARAKTER 2D\nDUNIA 3D', { ...titleOpts('education'), size: 130 }), 700, 760, 520, f, 5, 55);
  } else if (f < 520) {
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
    const sLooks = [
      { ...CH_COSTUMES.pelajar }, { ...CH_COSTUMES.pelajarPutri, body: 'fem' },
      { ...CH_COSTUMES.anakSantai, body: 'child' },
    ];
    put2d(S, f, teacher, { look: CH_COSTUMES.guru, seed: 3, tag: 'mT' }, flat0);
    students.forEach((tl, i) => put2d(S, f, tl, { look: sLooks[i], seed: 4 + i, tag: 'mS' + i }, flat0));
    S.flush();
    if (f >= 265 && f <= 315) pop(g, text('KELAS\nCAMPURAN', { ...titleOpts('education'), size: 130 }), 700, 760, 520, f, 265, 315);
  } else if (f < 720) {
    flatGround(v, g, '#69a844');
    S.mesh(thing3d('tree', {}, [-1.9, 0, -2.5], 0.9)); // was -2.2: the canopy was half out of frame
    S.mesh(thing3d('flower', {}, [2.2, 0, -1.5], 0.9));
    S.mesh(thing3d('cloud', {}, [2, 3.0, -4], 0.8));
    const fLooks = [
      { ...CH_COSTUMES.ayah }, { ...CH_COSTUMES.ibuHijab },
      { ...CH_COSTUMES.kakek }, { ...CH_COSTUMES.anakLaki },
      { ...CH_COSTUMES.anakPerempuan },
    ];
    family.forEach((tl, i) => put2d(S, f, tl, { look: fLooks[i], seed: 3 + i, tag: 'mK' + i }, flat0));
    S.flush();
    if (f >= 525 && f <= 575) pop(g, text('KELUARGA\n2D', { ...titleOpts('education'), size: 130 }), 700, 760, 520, f, 525, 575);
  } else {
    S.mesh(thing3d('beach', {}, [0, 0, 0], 1));
    S.mesh(thing3d('ocean', { t: f * 0.06 }, [0, 0, 0], 1));
    S.mesh(thing3d('wave', {}, [-1.6, 0, -2.5], 1.2));
    S.mesh(thing3d('cloud', {}, [2.5, 3.2, -6], 0.8));
    S.mesh(thing3d('sun', {}, [3.5, 3.8, -8], 0.6));
    put2d(S, f, beachA, { look: CH_COSTUMES.petani, seed: 5, tag: 'mBA' }, beachH, undefined, -2.5);
    put2d(S, f, beachB, { look: { ...CH_COSTUMES.pelajarPutri, body: 'fem' }, seed: 6, tag: 'mBB' }, beachH, undefined, -2.5);
    S.flush();
    if (f >= 725 && f <= 775) pop(g, text('PANTAI 3D', { ...titleOpts('education'), size: 130 }), 700, 760, 520, f, 725, 775);
  }
  applyGenre(g, f, 'education', { scratch });
  drawHud(g, f, HUD);
};
