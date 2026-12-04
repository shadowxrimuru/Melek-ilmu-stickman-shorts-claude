// Hair & shirt-motif demo (v1.12, 31 s): 10 modern hair styles with a
// natural hairline (upper forehead covered in every style), plus shirt
// motifs (stripes, colour-block, dots, stars, chest prints).
// Beat A 0-259: modern styles row 1 — undercut, pompadour, twoblock, comma,
//   wolfcut (medium shot, slow pan left -> right).
// Beat B 260-519: modern styles row 2 — curtain, buzz, crop, wavy, topknot
//   (medium shot, slow pan right -> left).
// Beat C 520-719: orbit close-up on the pompadour — the hairline from front
//   -> 3/4 -> profile -> back -> 3/4 -> front (one full turn).
// Beat D 720-929: motif line-up — stripes, colour-block, dots, heart print,
//   bolt print, number 7 (medium shot, slow push-in).
// Run: node fallback/render_segments.mjs example/hair_demo/story.mjs out/hair_demo --blur 2
import { View, W, H, Stage, skyGrad, person3d, thing3d, prop3D, TH, text, pop } from '../../fallback/kit.mjs';
import { buildActor, actorSpec } from '../../engine/actions.js';
import { CH_COSTUMES } from '../../engine/chars.js';
import { drawHud } from '../../engine/hud.js';
import { genreOf, applyGenre, titleOpts, hudColors } from '../../engine/genres.js';
import { createCanvas } from '@napi-rs/canvas';
export const TOTAL = 930, FPS = 30, SHOTS = [{ id: 'hair_demo', a: 0, b: 929 }];
const scratch = createCanvas(1080, 1920);
const P = genreOf('education');
const CAM = (f) => {
  if (f < 260) { const k = f / 260; return { pos: [-0.5 + k * 1.0, 1.4, 7.0], look: [0, 1.15, 0], fov: 45, roll: 0, shift: 190 }; }
  if (f < 520) { const k = (f - 260) / 260; return { pos: [0.5 - k * 1.0, 1.4, 7.0], look: [0, 1.15, 0], fov: 45, roll: 0, shift: 190 }; }
  // Orbit close-up: radius 2.2 (round 1: 1.8 filled the frame and the HUD
  // headline box covered the top of the head), look slightly lower so the
  // head clears the headline box.
  if (f < 720) { const k = (f - 520) / 200, a = k * Math.PI * 2; return { pos: [2.2 * Math.sin(a), 1.55, 2.2 * Math.cos(a)], look: [0, 1.38, 0], fov: 30, roll: 0, shift: 190 }; }
  // Motif row: slow pan (round 1: a push-in cropped the outer characters).
  const k = (f - 720) / 210; return { pos: [-0.4 + k * 0.8, 1.4, 8], look: [0, 1.0, 0], fov: 45, roll: 0, shift: 190 };
};
const camPos = (f) => CAM(f).pos;
// Five in a row, waving in turn. x ±1.2 (spacing 0.6) so all five fit at
// z 7.0 (portrait frame is ~3.3 m wide there) with breathing room.
const row = (styles, a0, b0, outfits) => styles.map((s, i) => {
  const x = -1.2 + i * 0.6, w0 = a0 + 20 + i * 40;
  return buildActor([
    { type: 'idle', a: a0, b: b0 },
    { layer: 'arms', type: 'wave', a: w0, b: w0 + 35 }, { layer: 'face', face: i % 2 ? 'smile' : 'happy', a: w0 },
  ], { start: [x, 0, 0], scale: 1, camPos, yaw: 180 });
});
const HAIR_COLS = ['#2a1e18', '#6a4a2a', '#1a1a1a', '#8a5a2a', '#3a2a1a'];
const TSHIRT_COLS = ['#2fa89a', '#e84a4a', '#3a8ae0', '#58b848', '#8a5ad0'];
const rowA = row(['undercut', 'pompadour', 'twoblock', 'comma', 'wolfcut'], 0, 259);
const rowB = row(['curtain', 'buzz', 'crop', 'wavy', 'topknot'], 260, 519);
const orbitCh = buildActor([
  { type: 'idle', a: 520, b: 719 },
  { layer: 'arms', type: 'wave', a: 640, b: 690 }, { layer: 'face', face: 'happy', a: 640 },
], { start: [0, 0, 0], scale: 1, camPos, yaw: 180 });
// Six motif shirts in a row (x ±1.5 at z 8 -> 6.5, portrait frame ~3.7 m
// wide at z 8, ~3.0 m at z 6.5 — the push-in ends with the row filling it).
const motifLooks = [
  { type: 'tshirt', color: '#2fa89a', pattern: 'stripes', color2: '#ffffff' },
  { type: 'tshirt', color: '#3a8ae0', pattern: 'colorblock', color2: '#f2c230' },
  { type: 'tshirt', color: '#8a5ad0', pattern: 'dots', color2: '#ffd23a' },
  { type: 'tshirt', color: '#2fa89a', print: 'heart' },
  { type: 'tshirt', color: '#f4f0e6', print: 'bolt', printColor: '#f2c230' },
  { type: 'tshirt', color: '#3a8ae0', print: 'num7', printColor: '#22222a' },
];
const rowD = motifLooks.map((o, i) => buildActor([
  { type: 'idle', a: 720, b: 929 },
  { layer: 'arms', type: 'wave', a: 740 + i * 30, b: 770 + i * 30 }, { layer: 'face', face: i % 2 ? 'smile' : 'happy', a: 740 + i * 30 },
], { start: [-1.5 + i * 0.6, 0, 0], scale: 1, camPos, yaw: 180 }));
export const TIMELINES = { ...Object.fromEntries(rowA.map((tl, i) => ['rowA' + i, tl])), ...Object.fromEntries(rowB.map((tl, i) => ['rowB' + i, tl])), orbitCh, ...Object.fromEntries(rowD.map((tl, i) => ['rowD' + i, tl])) };
const HUD = { ep: 112, title: 'Rambut & Motif 3D', watermark: null, colors: hudColors('education'),
  headlines: [
    { a: 0, b: 259, lines: ['GAYA RAMBUT MODERN', 'UNDERCUT · POMPADOUR · TWO-BLOCK'], colors: ['#ffffff', '#7ddb6a', '#ffffff', '#7ddb6a'] },
    { a: 260, b: 519, lines: ['GAYA RAMBUT MODERN 2', 'CURTAIN · BUZZ · CROP · WAVY'], colors: ['#ffffff', '#ffd23a', '#ffffff', '#ffd23a'] },
    { a: 520, b: 719, lines: ['CLOSE-UP ORBIT', 'GARIS RAMBUT DARI SEMUA SISI'], colors: ['#ffffff', '#f2c230', '#ffffff', '#f2c230'] },
    { a: 720, b: 929, lines: ['MOTIF BAJU', 'GARIS · WARNA · PRINT DI DADA'], colors: ['#ffffff', '#7ddbff', '#ffffff', '#7ddbff'] },
  ].map((h) => h),
  chips: [[10, 60, 'UNDERCUT'], [60, 100, 'POMPADOUR'], [100, 140, 'TWO-BLOCK'], [140, 180, 'COMMA'], [180, 220, 'WOLFCUT'], [270, 310, 'CURTAIN'], [310, 350, 'BUZZ'], [350, 390, 'CROP'], [390, 430, 'WAVY'], [430, 470, 'TOPKNOT'], [520, 620, 'ORBIT'], [730, 780, 'GARIS'], [780, 830, 'WARNA'], [830, 880, 'PRINT']].map(([a, b, t]) => ({ a, b, text: t, x: 110, y: 540 })) };
const flatGround = (v, g, col) => v.quad(g, [-10, 0, 10], [10, 0, 10], [10, 0, -10], [-10, 0, -10], col, { ink: false });
const lookFor = (style, i, outfit) => ({
  ...CH_COSTUMES.pelajar,
  hair: { style, color: HAIR_COLS[i % HAIR_COLS.length] },
  // Plain tshirt in a varied colour, no backpack/tie (round 1: the pelajar
  // uniform's backpack was a big orange box on the orbit character's back,
  // and the identical uniforms made the row look crowded).
  outfit: outfit || { type: 'tshirt', color: TSHIRT_COLS[i % TSHIRT_COLS.length] },
  acc: [],
});
export const renderFrame = (g, f) => {
  const v = new View(CAM(f)), S = new Stage(v, g);
  skyGrad(g, P.sky[0], P.sky[1]);
  flatGround(v, g, '#69a844');
  S.mesh(thing3d('tree', {}, [-2.4, 0, -2.5], 0.9));
  S.mesh(thing3d('flower', {}, [2.4, 0, -2], 0.9));
  S.mesh(thing3d('cloud', {}, [2, 3.0, -4], 0.8));
  S.mesh(thing3d('sun', {}, [-3, 3.2, -5], 0.55));
  if (f < 260) {
    const styles = ['undercut', 'pompadour', 'twoblock', 'comma', 'wolfcut'];
    rowA.forEach((tl, i) => S.mesh(person3d(f, tl, actorSpec(tl, f, { look: lookFor(styles[i], i), seed: 3 + i, tag: 'rowA' + i }), 1)));
    S.flush();
    if (f >= 5 && f <= 55) pop(g, text('RAMBUT\nMODERN 3D', { ...titleOpts('education'), size: 130 }), 700, 760, 520, f, 5, 55);
  } else if (f < 520) {
    const styles = ['curtain', 'buzz', 'crop', 'wavy', 'topknot'];
    rowB.forEach((tl, i) => S.mesh(person3d(f, tl, actorSpec(tl, f, { look: lookFor(styles[i], i), seed: 8 + i, tag: 'rowB' + i }), 1)));
    S.flush();
    if (f >= 265 && f <= 315) pop(g, text('GAYA\nRAMBUT 2', { ...titleOpts('education'), size: 130 }), 700, 760, 520, f, 265, 315);
  } else if (f < 720) {
    S.mesh(person3d(f, orbitCh, actorSpec(orbitCh, f, { look: lookFor('pompadour', 0), seed: 5, tag: 'orbit' }), 1));
    S.flush();
    if (f >= 525 && f <= 575) pop(g, text('CLOSE-UP\nORBIT', { ...titleOpts('education'), size: 130 }), 700, 760, 520, f, 525, 575);
  } else {
    rowD.forEach((tl, i) => S.mesh(person3d(f, tl, actorSpec(tl, f, { look: lookFor('short', i, motifLooks[i]), seed: 13 + i, tag: 'rowD' + i }), 1)));
    S.flush();
    if (f >= 725 && f <= 775) pop(g, text('MOTIF\nBAJU 3D', { ...titleOpts('education'), size: 130 }), 700, 760, 520, f, 725, 775);
  }
  applyGenre(g, f, 'education', { scratch });
  drawHud(g, f, HUD);
};
