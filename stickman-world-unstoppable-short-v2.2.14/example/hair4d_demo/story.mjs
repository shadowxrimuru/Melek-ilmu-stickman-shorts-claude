// Hair 4D demo (v1.14, 31 s): real hair — fine strands (not a solid
// dome) + hair that moves with the walk, the head and the wind.
// Beat A 0-259: strand close-up — cepak, pompadour, long (medium-close,
//   slow pan; the locks on the dome + the fringe wisps are readable).
// Beat B 260-519: walking — ayah (sidepart), anak laki (bowl), ibu
//   (long) walk left -> right and back; the long drape trails behind
//   and the tips bounce with the steps.
// Beat C 520-719: wind — long (wind 0.85), wavy (0.7), hijab pasmina
//   (0.6) stand in the wind; locks + drape hem sway side to side.
// Beat D 720-929: masculine men — ayah (sidepart), anak laki (bowl),
//   kakek (grandpa), cepak, flattop in a row, waving in turn.
// Run: node fallback/render_segments.mjs example/hair4d_demo/story.mjs out/hair4d_demo --blur 2
import { View, W, H, Stage, skyGrad, person3d, thing3d, prop3D, TH, text, pop } from '../../fallback/kit.mjs';
import { buildActor, actorSpec } from '../../engine/actions.js';
import { CH_COSTUMES } from '../../engine/chars.js';
import { drawHud } from '../../engine/hud.js';
import { genreOf, applyGenre, titleOpts, hudColors } from '../../engine/genres.js';
import { createCanvas } from '@napi-rs/canvas';
export const TOTAL = 930, FPS = 30, SHOTS = [{ id: 'hair4d_demo', a: 0, b: 929 }];
const scratch = createCanvas(1080, 1920);
const P = genreOf('education');
const CAM = (f) => {
  // Beat A shift 100 (not 190): the close-up characters are big, and
  // shift 190 cut their legs at the knees — the heads still clear the
  // HUD headline area (they sit at y ~850 px).
  if (f < 260) { const k = f / 260; return { pos: [-0.3 + k * 0.6, 1.45, 4.6], look: [0, 1.30, 0], fov: 35, roll: 0, shift: 100 }; }
  if (f < 520) return { pos: [0, 1.5, 6.5], look: [0, 1.0, 0], fov: 45, roll: 0, shift: 190 };
  if (f < 720) return { pos: [0, 1.4, 5.0], look: [0, 1.1, 0], fov: 45, roll: 0, shift: 190 };
  const k = (f - 720) / 210; return { pos: [-0.4 + k * 0.8, 1.4, 7.0], look: [0, 1.15, 0], fov: 45, roll: 0, shift: 190 };
};
const camPos = (f) => CAM(f).pos;
const walkAlong = (pts, f0, f1) => {
  const segs = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = Math.round(f0 + (f1 - f0) * i / (pts.length - 1)), b = Math.round(f0 + (f1 - f0) * (i + 1) / (pts.length - 1));
    segs.push({ type: 'walk', a, b, to: pts[i + 1] });
  }
  return segs;
};
// --- Beat A: 3 close-up, idle + wave in turn.
const rowA = [
  { style: 'cepak', color: '#2a1e18' },
  { style: 'pompadour', color: '#2a1e18' },
  { style: 'long', color: '#3a2a1a' },
].map((h, i) => buildActor([
  { type: 'idle', a: 0, b: 259 },
  { layer: 'arms', type: 'wave', a: 30 + i * 60, b: 65 + i * 60 }, { layer: 'face', face: i % 2 ? 'smile' : 'happy', a: 30 + i * 60 },
], { start: [-0.55 + i * 0.55, 0, 0], scale: 1, camPos, yaw: 180 }));
// --- Beat B: 3 walkers, there and back (the turn swings the hair).
// Time-staggered (walker i starts i*50 frames later): round 1 had all
// three walking in sync on lanes 0.4 m apart, so they overlapped into
// one blob at the frame edge.
const walkers = [
  { look: CH_COSTUMES.ayah, tag: 'wA' },
  { look: CH_COSTUMES.anakLaki, tag: 'wB' },
  { look: { ...CH_COSTUMES.ibu, hair: { style: 'long', color: '#3a2a1a', wind: 0.2 } }, tag: 'wC' },
].map(({ look, tag }, i) => buildActor([
  ...walkAlong([[-1.25, 0.4 - i * 0.4], [1.25, 0.4 - i * 0.4]], 265 + i * 50, 390 + i * 50),
  ...(i < 2 ? walkAlong([[1.25, 0.4 - i * 0.4], [-1.25, 0.4 - i * 0.4]], 390 + i * 50, 515) : []),
  { layer: 'arms', type: 'wave', a: 490, b: 515 }, { layer: 'face', face: 'happy', a: 490 },
], { start: [-1.25, 0, 0.4 - i * 0.4], scale: 1, camPos }));
// --- Beat C: 3 in the wind, standing.
const windRow = [
  { look: { ...CH_COSTUMES.ibu, hair: { style: 'long', color: '#2a1e18', wind: 0.85 } }, tag: 'windA' },
  { look: { ...CH_COSTUMES.ibu, hair: { style: 'wavy', color: '#6a4a2a', wind: 0.7 } }, tag: 'windB' },
  { look: { ...CH_COSTUMES.ibuHijab, hat: { ...CH_COSTUMES.ibuHijab.hat, wind: 0.6 } }, tag: 'windC' },
].map(({ look, tag }, i) => buildActor([
  { type: 'idle', a: 520, b: 719 },
  { layer: 'arms', type: 'wave', a: 640 + i * 25, b: 665 + i * 25 }, { layer: 'face', face: 'smile', a: 640 + i * 25 },
], { start: [-0.7 + i * 0.7, 0, 0], scale: 1, camPos, yaw: 180 }));
// --- Beat D: 5 masculine men in a row, waving in turn.
const menRow = [
  CH_COSTUMES.ayah,
  CH_COSTUMES.anakLaki,
  { ...CH_COSTUMES.kakek, hair: { style: 'grandpa', color: '#dfe3e8' }, hat: null, acc: [] },
  { ...CH_COSTUMES.pelajar, hair: { style: 'cepak', color: '#1a1a1a' }, outfit: { type: 'tshirt', color: '#3a8ae0' }, acc: [] },
  { ...CH_COSTUMES.pelajar, hair: { style: 'flattop', color: '#2a1e18' }, outfit: { type: 'tshirt', color: '#58b848' }, acc: [] },
].map((look, i) => buildActor([
  { type: 'idle', a: 720, b: 929 },
  { layer: 'arms', type: 'wave', a: 740 + i * 30, b: 770 + i * 30 }, { layer: 'face', face: i % 2 ? 'smile' : 'happy', a: 740 + i * 30 },
], { start: [-1.2 + i * 0.6, 0, 0], scale: 1, camPos, yaw: 180 }));
export const TIMELINES = { ...Object.fromEntries(rowA.map((tl, i) => ['rowA' + i, tl])), ...Object.fromEntries(walkers.map((tl, i) => ['walk' + i, tl])), ...Object.fromEntries(windRow.map((tl, i) => ['wind' + i, tl])), ...Object.fromEntries(menRow.map((tl, i) => ['men' + i, tl])) };
const HUD = { ep: 114, title: 'Rambut 4D', watermark: null, colors: hudColors('education'),
  headlines: [
    { a: 0, b: 259, lines: ['RAMBUT 4D', 'HELAI HALUS · BUKAN BONGGOL'], colors: ['#ffffff', '#7ddb6a', '#ffffff', '#7ddb6a'] },
    { a: 260, b: 519, lines: ['RAMBUT BERGERAK', 'BERGOYANG SAAT BERJALAN'], colors: ['#ffffff', '#ffd23a', '#ffffff', '#ffd23a'] },
    { a: 520, b: 719, lines: ['ANGIN BERTIUP', 'RAMBUT & HIJAB BERAYUN'], colors: ['#ffffff', '#f2c230', '#ffffff', '#f2c230'] },
    { a: 720, b: 929, lines: ['RAMBUT LAKI-LAKI', 'AYAH · ANAK · KAKEK · CEPAK'], colors: ['#ffffff', '#7ddbff', '#ffffff', '#7ddbff'] },
  ].map((h) => h),
  chips: [[10, 60, 'CEPAK'], [70, 120, 'POMPADOUR'], [130, 180, 'PANJANG'], [270, 320, 'JALAN'], [330, 380, 'AYAH'], [390, 440, 'ANAK'], [530, 580, 'ANGIN'], [590, 640, 'HIJAB'], [730, 780, 'AYAH'], [790, 840, 'KAKEK'], [850, 900, 'FLATTOP']].map(([a, b, t]) => ({ a, b, text: t, x: 110, y: 540 })) };
const flatGround = (v, g, col) => v.quad(g, [-10, 0, 10], [10, 0, 10], [10, 0, -10], [-10, 0, -10], col, { ink: false });
const lookA = (h, i) => ({ ...CH_COSTUMES.pelajar, hair: { style: h.style, color: h.color }, outfit: { type: 'tshirt', color: ['#2fa89a', '#e84a4a', '#3a8ae0'][i] }, acc: [] });
export const renderFrame = (g, f) => {
  const v = new View(CAM(f)), S = new Stage(v, g);
  skyGrad(g, P.sky[0], P.sky[1]);
  flatGround(v, g, '#69a844');
  S.mesh(thing3d('tree', {}, [-2.4, 0, -2.5], 0.9));
  S.mesh(thing3d('flower', {}, [2.4, 0, -2], 0.9));
  S.mesh(thing3d('cloud', {}, [2, 3.0, -4], 0.8));
  S.mesh(thing3d('sun', {}, [-3, 3.2, -5], 0.55));
  if (f < 260) {
    const styles = [{ style: 'cepak', color: '#2a1e18' }, { style: 'pompadour', color: '#2a1e18' }, { style: 'long', color: '#3a2a1a' }];
    rowA.forEach((tl, i) => S.mesh(person3d(f, tl, actorSpec(tl, f, { look: lookA(styles[i], i), seed: 3 + i, tag: 'rowA' + i }), 1)));
    S.flush();
    if (f >= 5 && f <= 55) pop(g, text('RAMBUT\\n4D', { ...titleOpts('education'), size: 130 }), 700, 760, 520, f, 5, 55);
  } else if (f < 520) {
    walkers.forEach((tl, i) => S.mesh(person3d(f, tl, actorSpec(tl, f, { look: [CH_COSTUMES.ayah, CH_COSTUMES.anakLaki, { ...CH_COSTUMES.ibu, hair: { style: 'long', color: '#3a2a1a', wind: 0.2 } }][i], seed: 8 + i, tag: 'walk' + i }), 1)));
    S.flush();
    if (f >= 265 && f <= 315) pop(g, text('RAMBUT\\nBERGERAK', { ...titleOpts('education'), size: 130 }), 700, 760, 520, f, 265, 315);
  } else if (f < 720) {
    windRow.forEach((tl, i) => S.mesh(person3d(f, tl, actorSpec(tl, f, { look: [{ ...CH_COSTUMES.ibu, hair: { style: 'long', color: '#2a1e18', wind: 0.85 } }, { ...CH_COSTUMES.ibu, hair: { style: 'wavy', color: '#6a4a2a', wind: 0.7 } }, { ...CH_COSTUMES.ibuHijab, hat: { ...CH_COSTUMES.ibuHijab.hat, wind: 0.6 } }][i], seed: 13 + i, tag: 'wind' + i }), 1)));
    S.flush();
    if (f >= 525 && f <= 575) pop(g, text('ANGIN\\nBERTIUP', { ...titleOpts('education'), size: 130 }), 700, 760, 520, f, 525, 575);
  } else {
    const menLooks = [CH_COSTUMES.ayah, CH_COSTUMES.anakLaki, { ...CH_COSTUMES.kakek, hair: { style: 'grandpa', color: '#dfe3e8' }, hat: null, acc: [] }, { ...CH_COSTUMES.pelajar, hair: { style: 'cepak', color: '#1a1a1a' }, outfit: { type: 'tshirt', color: '#3a8ae0' }, acc: [] }, { ...CH_COSTUMES.pelajar, hair: { style: 'flattop', color: '#2a1e18' }, outfit: { type: 'tshirt', color: '#58b848' }, acc: [] }];
    menRow.forEach((tl, i) => S.mesh(person3d(f, tl, actorSpec(tl, f, { look: menLooks[i], seed: 18 + i, tag: 'men' + i }), 1)));
    S.flush();
    if (f >= 725 && f <= 775) pop(g, text('LAKI-LAKI\\nTEGAS', { ...titleOpts('education'), size: 130 }), 700, 760, 520, f, 725, 775);
  }
  drawHud(g, f, HUD);
  applyGenre(g, f, 'education', { scratch });
};
