// Family hair demo (v1.13, 31 s): a hair catalogue for the whole family —
// men, hijab-wearing women, children, parents, and grandparents. Every
// style keeps the upper forehead covered (v1.12 hairline rule); the
// grandparents' hair reads grey/white; the hijab comes in three lengths.
// Beat A 0-259: the family row — kakek (grandpa), nenek (grandma-bun),
//   ayah (sidepart + grey flecks), ibu (hijab pasmina + pin), anak laki
//   (bowl, child body), anak perempuan (kidbuns, child body).
//   Medium shot, slow pan left -> right.
// Beat B 260-519: the hijab row — pasmina, syar'i, bergo, nenek syar'i
//   (white), anak pasmina (child body). Medium shot, slow pan right -> left.
// Beat C 520-719: the kids row (child body) — bowl, kidspiky, kidcurly,
//   kidbuns, pigtails. Medium shot, slow pan left -> right, camera lower
//   (kids are shorter, head height ~1.14).
// Beat D 720-929: parents & grandparents row — grandpa, balding,
//   grandma-bun, grandma-bob, ayah (sidepart + grey), ibu (lowbun).
//   Medium shot, slow pan right -> left.
// Run: node fallback/render_segments.mjs example/family_demo/story.mjs out/family_demo --blur 2
import { View, W, H, Stage, skyGrad, person3d, thing3d, prop3D, TH, text, pop } from '../../fallback/kit.mjs';
import { buildActor, actorSpec } from '../../engine/actions.js';
import { CH_COSTUMES } from '../../engine/chars.js';
import { drawHud } from '../../engine/hud.js';
import { genreOf, applyGenre, titleOpts, hudColors } from '../../engine/genres.js';
import { createCanvas } from '@napi-rs/canvas';
export const TOTAL = 930, FPS = 30, SHOTS = [{ id: 'family_demo', a: 0, b: 929 }];
const scratch = createCanvas(1080, 1920);
const P = genreOf('education');
const CAM = (f) => {
  // Horizontal half-width at the characters' plane (portrait, fov 45):
  // ~0.233 * z. A 6-row spans x ±1.375 + 0.25 half-body = ±1.63, so it
  // needs z 8.0 (half-width 1.86); a 5-row spans ±1.45, so z 7.5. Round 1
  // used z 7.0 for the 6-rows and the edge characters were half-cut.
  if (f < 260) { const k = f / 260; return { pos: [-0.5 + k * 1.0, 1.4, 8.0], look: [0, 1.15, 0], fov: 45, roll: 0, shift: 190 }; }
  if (f < 520) { const k = (f - 260) / 260; return { pos: [0.5 - k * 1.0, 1.4, 7.5], look: [0, 1.15, 0], fov: 45, roll: 0, shift: 190 }; }
  // Kids row: the children are shorter (head ~1.14), so the camera sits
  // lower and a touch closer (z 6.0) so the row still fills the frame; the
  // row is narrowed to ±1.0 so all five fit (round 1: ±1.2 cut the edges).
  if (f < 720) { const k = (f - 520) / 200; return { pos: [-0.4 + k * 0.8, 1.0, 6.0], look: [0, 0.85, 0], fov: 45, roll: 0, shift: 190 }; }
  const k = (f - 720) / 210; return { pos: [0.5 - k * 1.0, 1.4, 8.0], look: [0, 1.15, 0], fov: 45, roll: 0, shift: 190 };
};
const camPos = (f) => CAM(f).pos;
// A row of characters waving in turn. xs are world x positions.
const row = (looks, a0, b0, xs) => looks.map((look, i) => {
  const w0 = a0 + 20 + i * 40;
  return buildActor([
    { type: 'idle', a: a0, b: b0 },
    { layer: 'arms', type: 'wave', a: w0, b: w0 + 35 }, { layer: 'face', face: i % 2 ? 'smile' : 'happy', a: w0 },
  ], { start: [xs[i], 0, 0], scale: 1, camPos, yaw: 180 });
});
const lookFor = (o) => ({
  ...CH_COSTUMES.pelajar,
  hair: o.hair,
  body: o.body || 'adult',
  outfit: o.outfit || { type: 'tshirt', color: '#3a8ae0' },
  bottom: o.bottom || { type: 'pants', color: '#3a4a6a' },
  hat: o.hat || null,
  acc: [],
});
// Beat A: the family (6). Kids use body 'child' — shorter, bigger head.
const FAM_A = [
  { hair: { style: 'grandpa', color: '#e8ecf0' }, outfit: { type: 'tshirt', color: '#3a8ae0' } },
  { hair: { style: 'grandma-bun', color: '#e8ecf0' }, body: 'fem', outfit: { type: 'blouse', color: '#8a5ad0' } },
  { hair: { style: 'sidepart', color: '#2a1e18', gray: true }, outfit: { type: 'batik', color: '#2fa89a' } },
  { hair: { style: 'lowbun', color: '#2a1e18' }, body: 'fem', outfit: { type: 'dress', color: '#e84a9a' }, hat: { type: 'hijab', color: '#e84a9a', style: 'pasmina', pin: true } },
  { hair: { style: 'bowl', color: '#1a1a1a' }, body: 'child', outfit: { type: 'tshirt', color: '#58b848' } },
  { hair: { style: 'kidbuns', color: '#2a1e18' }, body: 'child', outfit: { type: 'tshirt', color: '#e84a9a' } },
];
// Beat B: the hijab row (5) — pasmina, syar'i, bergo, nenek syar'i, anak.
const FAM_B = [
  { hair: { style: 'lowbun', color: '#2a1e18' }, body: 'fem', outfit: { type: 'dress', color: '#8a5ad0' }, hat: { type: 'hijab', color: '#e84a9a', style: 'pasmina', pin: true } },
  { hair: { style: 'lowbun', color: '#2a1e18' }, body: 'fem', outfit: { type: 'dress', color: '#3a4a8a' }, hat: { type: 'hijab', color: '#5a3ad0', style: 'syari' } },
  { hair: { style: 'lowbun', color: '#2a1e18' }, body: 'fem', outfit: { type: 'tshirt', color: '#2fa89a' }, hat: { type: 'hijab', color: '#2fa89a', style: 'bergo' } },
  { hair: { style: 'grandma-bun', color: '#e8ecf0' }, body: 'fem', outfit: { type: 'dress', color: '#8a5ad0' }, hat: { type: 'hijab', color: '#f4f0e6', style: 'syari' } },
  { hair: { style: 'kidbuns', color: '#2a1e18' }, body: 'child', outfit: { type: 'tshirt', color: '#e84a9a' }, hat: { type: 'hijab', color: '#e84a9a', style: 'pasmina' } },
];
// Beat C: the kids row (5, all child body).
const FAM_C = [
  { hair: { style: 'bowl', color: '#1a1a1a' }, body: 'child', outfit: { type: 'tshirt', color: '#3a8ae0' } },
  { hair: { style: 'kidspiky', color: '#2a1e18' }, body: 'child', outfit: { type: 'tshirt', color: '#f2a230' } },
  { hair: { style: 'kidcurly', color: '#2a1e18' }, body: 'child', outfit: { type: 'tshirt', color: '#58b848' } },
  { hair: { style: 'kidbuns', color: '#2a1e18' }, body: 'child', outfit: { type: 'tshirt', color: '#e84a9a' } },
  { hair: { style: 'pigtails', color: '#2a1e18' }, body: 'child', outfit: { type: 'tshirt', color: '#8a5ad0' } },
];
// Beat D: parents & grandparents (6).
const FAM_D = [
  { hair: { style: 'grandpa', color: '#e8ecf0' }, outfit: { type: 'tshirt', color: '#3a8ae0' } },
  { hair: { style: 'balding', color: '#e8ecf0' }, outfit: { type: 'tshirt', color: '#2fa89a' } },
  { hair: { style: 'grandma-bun', color: '#e8ecf0' }, body: 'fem', outfit: { type: 'blouse', color: '#8a5ad0' } },
  { hair: { style: 'grandma-bob', color: '#d8dce4' }, body: 'fem', outfit: { type: 'blouse', color: '#f2c230' } },
  { hair: { style: 'sidepart', color: '#2a1e18', gray: true }, outfit: { type: 'batik', color: '#2fa89a' } },
  { hair: { style: 'lowbun', color: '#2a1e18' }, body: 'fem', outfit: { type: 'blouse', color: '#e84a4a' } },
];
const rowA = row(FAM_A.map(lookFor), 0, 259, [-1.375, -0.825, -0.275, 0.275, 0.825, 1.375]);
const rowB = row(FAM_B.map(lookFor), 260, 519, [-1.2, -0.6, 0, 0.6, 1.2]);
const rowC = row(FAM_C.map(lookFor), 520, 719, [-1.0, -0.5, 0, 0.5, 1.0]);
const rowD = row(FAM_D.map(lookFor), 720, 929, [-1.375, -0.825, -0.275, 0.275, 0.825, 1.375]);
export const TIMELINES = { ...Object.fromEntries(rowA.map((tl, i) => ['rowA' + i, tl])), ...Object.fromEntries(rowB.map((tl, i) => ['rowB' + i, tl])), ...Object.fromEntries(rowC.map((tl, i) => ['rowC' + i, tl])), ...Object.fromEntries(rowD.map((tl, i) => ['rowD' + i, tl])) };
const HUD = { ep: 113, title: 'Rambut Keluarga 3D', watermark: null, colors: hudColors('education'),
  headlines: [
    { a: 0, b: 259, lines: ['KELUARGA 3D', 'KAKEK · NENEK · AYAH · IBU · ANAK'], colors: ['#ffffff', '#7ddb6a', '#ffffff', '#7ddb6a'] },
    { a: 260, b: 519, lines: ['HIJAB 3 GAYA', 'PASMINA · SYAR\'I · BERGO'], colors: ['#ffffff', '#ffd23a', '#ffffff', '#ffd23a'] },
    { a: 520, b: 719, lines: ['RAMBUT ANAK', 'MANGKUK · SPIKY · CURLY · SANGGUL'], colors: ['#ffffff', '#f2c230', '#ffffff', '#f2c230'] },
    { a: 720, b: 929, lines: ['ORANG TUA & LANSIA', 'UBAN · BOTAK · SANGGUL PUTIH'], colors: ['#ffffff', '#7ddbff', '#ffffff', '#7ddbff'] },
  ].map((h) => h),
  chips: [
    [10, 60, 'KAKEK'], [60, 100, 'NENEK'], [100, 140, 'AYAH'], [140, 180, 'IBU HIJAB'], [180, 220, 'ANAK LAKI'], [220, 259, 'ANAK PEREMPUAN'],
    [270, 310, 'PASMINA'], [310, 350, 'SYAR\'I'], [350, 390, 'BERGO'], [390, 430, 'NENEK SYAR\'I'], [430, 470, 'ANAK HIJAB'],
    [530, 570, 'MANGKUK'], [570, 610, 'SPIKY'], [610, 650, 'CURLY'], [650, 690, 'SANGGUL'], [690, 719, 'PIGTAILS'],
    [730, 770, 'KAKEK'], [770, 810, 'BOTAK'], [810, 850, 'SANGGUL'], [850, 890, 'BOB PUTIH'], [890, 929, 'AYAH · IBU'],
  ].map(([a, b, t]) => ({ a, b, text: t, x: 110, y: 540 })) };
const flatGround = (v, g, col) => v.quad(g, [-10, 0, 10], [10, 0, 10], [10, 0, -10], [-10, 0, -10], col, { ink: false });
export const renderFrame = (g, f) => {
  const v = new View(CAM(f)), S = new Stage(v, g);
  skyGrad(g, P.sky[0], P.sky[1]);
  flatGround(v, g, '#69a844');
  // Props pushed out of the rows' way (round 1: the tree at x -2.4 sat
  // behind the leftmost character and its canopy overlapped the hair).
  S.mesh(thing3d('tree', {}, [-3.6, 0, -3.5], 0.9));
  S.mesh(thing3d('flower', {}, [3.4, 0, -3.0], 0.9));
  S.mesh(thing3d('cloud', {}, [2, 3.0, -4], 0.8));
  S.mesh(thing3d('sun', {}, [-3, 3.2, -5], 0.55));
  if (f < 260) {
    rowA.forEach((tl, i) => S.mesh(person3d(f, tl, actorSpec(tl, f, { look: lookFor(FAM_A[i]), seed: 3 + i, tag: 'rowA' + i }), 1)));
    S.flush();
    if (f >= 5 && f <= 55) pop(g, text('KELUARGA\n3D', { ...titleOpts('education'), size: 130 }), 700, 760, 520, f, 5, 55);
  } else if (f < 520) {
    rowB.forEach((tl, i) => S.mesh(person3d(f, tl, actorSpec(tl, f, { look: lookFor(FAM_B[i]), seed: 8 + i, tag: 'rowB' + i }), 1)));
    S.flush();
    if (f >= 265 && f <= 315) pop(g, text('HIJAB\n3 GAYA', { ...titleOpts('education'), size: 130 }), 700, 760, 520, f, 265, 315);
  } else if (f < 720) {
    rowC.forEach((tl, i) => S.mesh(person3d(f, tl, actorSpec(tl, f, { look: lookFor(FAM_C[i]), seed: 13 + i, tag: 'rowC' + i }), 1)));
    S.flush();
    if (f >= 525 && f <= 575) pop(g, text('RAMBUT\nANAK 3D', { ...titleOpts('education'), size: 130 }), 700, 760, 520, f, 525, 575);
  } else {
    rowD.forEach((tl, i) => S.mesh(person3d(f, tl, actorSpec(tl, f, { look: lookFor(FAM_D[i]), seed: 18 + i, tag: 'rowD' + i }), 1)));
    S.flush();
    if (f >= 725 && f <= 775) pop(g, text('LANSIA\n3D', { ...titleOpts('education'), size: 130 }), 700, 760, 520, f, 725, 775);
  }
  applyGenre(g, f, 'education', { scratch });
  drawHud(g, f, HUD);
};
