// Cross-section demo (31 s): the two-seed story from the example video,
// retold with the v1.9 tools — cross-section shot, character seed, roots
// growing down, a cracking rock, a day counter, and a storm.
// Block A 0-179: field — the farmer sows two seeds (good soil left, rocks right).
// Block B 180-479: cross-section — seed A grows fast (shallow roots), seed B
//   struggles underground, roots grow deep, day counter runs.
// Block C 480-599: the rock cracks and the sprout breaks through.
// Block D 600-779: storm — rain, lightning, the shallow tree falls.
// Block E 780-929: calm after the storm — one tree fallen, one standing.
// Run: node fallback/render_segments.mjs example/cross_section_demo/story.mjs out/cross_section_demo --blur 2
import { View, W, H, Stage, skyGrad, person, thing, text, pop, sparkle } from '../../fallback/kit.mjs';
import { buildActor, actorSpec } from '../../engine/actions.js';
import { CH_COSTUMES } from '../../engine/chars.js';
import { growStage, seedFall, rootGrow, tween } from '../../engine/anim.js';
import { drawHud } from '../../engine/hud.js';
import { lowerThird, dayCounter } from '../../engine/motiongfx.js';
import { genreOf, applyGenre, rainFrame, titleOpts, hudColors } from '../../engine/genres.js';
import { cutaway, drawCard } from '../../engine/crossSection.js';
import { createCanvas } from '@napi-rs/canvas';
export const TOTAL = 930, FPS = 30, SHOTS = [{ id: 'cross', a: 0, b: 929 }];
const scratch = createCanvas(1080, 1920); // one scratch canvas, reused every frame
const P_EDU = genreOf('education'), P_STORM = genreOf('storm');
const CAM = { pos: [0, 1.6, 7.0], look: [0, 0.5, -1.5], fov: 42, roll: 0, shift: 190 }, camPos = (f) => CAM.pos;
// The farmer sows at x = -0.9 (good soil) and x = 0.9 (rocks), then watches from x = 0.3.
const farmer = buildActor([
  { type: 'walk', a: 0, b: 55, to: [-0.9, -1.4] }, { type: 'idle', a: 55, b: 85 },
  { type: 'walk', a: 85, b: 150, to: [0.9, -1.4] }, { type: 'idle', a: 150, b: 180 },
  { type: 'idle', a: 180, b: 780 },
  { type: 'walk', a: 780, b: 830, to: [0.3, -1.4] }, { type: 'idle', a: 830, b: 930 },
  { layer: 'arms', type: 'pose', pose: 'hold', a: 0, b: 55 }, { layer: 'arms', type: 'wave', a: 60, b: 80 },
  { layer: 'arms', type: 'pose', pose: 'hold', a: 85, b: 150 }, { layer: 'arms', type: 'wave', a: 155, b: 175 },
  { layer: 'arms', type: 'wave', a: 850, b: 920 },
  { layer: 'head', type: 'look', dir: 'down', a: 60, b: 80 }, { layer: 'head', type: 'look', dir: 'down', a: 155, b: 175 },
  { layer: 'face', face: 'smile', a: 60 }, { layer: 'face', face: 'smile', a: 155 },
  { layer: 'face', face: 'happy', a: 300 }, { layer: 'face', face: 'laugh', a: 850 },
], { start: [-1.4, 0, -1.4], scale: 0.66, camPos });
export const TIMELINES = { farmer };
// Two sowing stops: [release frame, landing x]. Seeds fall from the hand (y 0.85) to the ground.
const SOWS = [[62, -0.6], [157, 1.2]];
const HUD = { ep: 102, title: 'Dua biji', watermark: null, colors: hudColors('education'),
  headlines: [
    { a: 0, b: 179, lines: ['DUA BIJI', 'DUA NASIB'], colors: ['#ffffff', '#ffd23a', '#ffffff', '#ffd23a'] },
    { a: 180, b: 479, lines: ['DI BAWAH', 'TANAH'], colors: ['#ffffff', '#7ddb6a', '#ffffff', '#7ddb6a'] },
    { a: 480, b: 599, lines: ['BATU', 'RETAK'], colors: ['#ffffff', '#ffd23a', '#ffffff', '#ffd23a'] },
    { a: 600, b: 779, lines: ['BADAI', 'DATANG'], colors: ['#ffffff', '#ff5040', '#ffffff', '#ff5040'] },
    { a: 780, b: 929, lines: ['AKAR KUAT', 'BERTAHAN'], colors: ['#ffffff', '#7ddb6a', '#ffffff', '#7ddb6a'] },
  ],
  chips: [[10, 55, 'SAWAH'], [60, 80, 'TABUR 1'], [155, 175, 'TABUR 2'], [200, 300, 'CEPAT TUMBUH'], [330, 420, 'AKAR DALAM'], [480, 560, 'BATU RETAK'], [600, 700, 'BADAI'], [850, 920, 'AKAR KUAT']].map(([a, b, t]) => ({ a, b, text: t, x: 640, y: 540 })) };
const field = (v, g) => {
  // Ground: mud base; left half good green soil, right half grey rocky ground.
  v.quad(g, [-5, 0, 8], [5, 0, 8], [5, 0, -4], [-5, 0, -4], '#7d8a52', { ink: false });
  v.quad(g, [-5, 0.02, 0.4], [-0.1, 0.02, 0.4], [-0.1, 0.02, -4], [-5, 0.02, -4], '#6a9a4a', { ink: false });
  v.quad(g, [0.1, 0.02, 0.4], [5, 0.02, 0.4], [5, 0.02, -4], [0.1, 0.02, -4], '#8a8f98', { ink: false });
};
// Field view (blocks A and E). fallen = true draws the two trees after the storm.
const drawField = (g, f, fallen) => {
  const v = new View(CAM), S = new Stage(v, g);
  skyGrad(g, P_EDU.sky[0], P_EDU.sky[1]); field(v, g);
  S.sprite(thing('mountain', {}), [-1.7, 0, -3.9], 1.2);
  S.sprite(thing('cloud', {}), [1.6, 2.5, -3.9], 0.8);
  S.sprite(thing('cloud', {}), [-0.2, 2.8, -3.9], 0.7);
  S.sprite(thing('sun', {}), [2.3, 2.4, -3.9], 0.55);
  S.sprite(thing('tree', {}), [2.3, 0, -3.9], 0.95);
  S.sprite(thing('riceYoung', {}), [-1.3, 0, -3.0], 0.5);
  S.sprite(thing('rock', {}), [1.4, 0, -2.2], 0.8);
  S.sprite(thing('rock', { moss: true }), [1.9, 0, -1.2], 0.55);
  S.sprite(thing('flower', {}), [-1.3, 0, 0.4], 0.35);
  // Falling + landed seeds from the two sowing stops.
  SOWS.forEach(([f0, x0]) => { for (let j = 0; j < 3; j++) { const d = seedFall(f, f0 + j * 5, 16); if (d.t <= 0) continue;
    const x = x0 + (j - 1) * 0.16, y = 0.85 - d.y * 0.82;
    S.sprite(thing('seed', {}), [x, y, -1.4], 0.09); } });
  // After the storm: tree A lies fallen (top to the left), tree B stands and sways.
  if (fallen) {
    S.sprite(thing('tree', {}), [-0.9, 0, -1.4], 0.9, { rot: -82 });
    S.sprite(thing('tree', {}), [0.9, 0, -1.4], 0.9, { rot: Math.sin(f * 0.2) * 2 });
    S.sprite(thing('riceRipe', {}), [-0.2, 0, -2.6], 0.5);
  }
  const s = farmer.at(f);
  S.sprite(person(f, { ...actorSpec(farmer, f, { look: CH_COSTUMES.petani, seed: 5, tag: 'farmer' }) }), s.pos, 0.66, { rot: s.rot });
  S.flush();
};
// Cross-section view (blocks B and C): sky + soil in one frame, two seed spots.
const drawCut = (g, f) => {
  const cut = cutaway(g, f, { surfaceY: 800, dark: (f >= 330 && f < 480) ? 0.45 : 0, hole: { x: 780, y: 830, r: 280 }, scratch });
  // Sky dressing: sun + cloud cards in the sky region.
  drawCard(g, thing('sun', {}), { cx: 880, yBottom: 420, w: 170, defW: 320, defH: 320 });
  drawCard(g, thing('cloud', {}), { cx: 220, yBottom: 330, w: 260, defW: 420, defH: 230 });
  // Seed A (good soil, left): grows fast sprout -> sapling -> tree, shallow roots.
  const A = growStage(f, 200, 440, 3);
  const A_KINDS = ['sprout', 'sapling', 'tree'], A_DEFS = [[260, 340], [300, 460], [380, 540]], A_W = [150, 260, 380];
  if (A.stage > 0) drawCard(g, thing(A_KINDS[A.stage - 1], {}), { cx: cut.a.x, yBottom: cut.surfaceY, w: A_W[A.stage - 1], defW: A_DEFS[A.stage - 1][0], defH: A_DEFS[A.stage - 1][1], alpha: 1 - A.k });
  drawCard(g, thing(A_KINDS[A.stage], {}), { cx: cut.a.x, yBottom: cut.surfaceY, w: A_W[A.stage] * (0.6 + 0.4 * A.k), defW: A_DEFS[A.stage][0], defH: A_DEFS[A.stage][1], alpha: A.k });
  const rA = rootGrow(f, 200, 440);
  drawCard(g, thing('root', { t: rA.t * 0.35 }), { anchor: 'top', cx: cut.a.x, yTop: cut.surfaceY + 10, w: 200, defW: 360, defH: 600 });
  // Seed B (rocks, right): the rock, deep roots, the character seed, the breakthrough.
  const crack = tween(f, 480, 560, 0, 1, 'out'), split = tween(f, 540, 600, 0, 1, 'out');
  drawCard(g, thing('rockCrack', { crack, split }), { cx: cut.b.x, yBottom: cut.surfaceY + 90, w: 340, defW: 380, defH: 300 });
  const rB = rootGrow(f, 200, 560);
  drawCard(g, thing('root', { t: rB.t, glow: rB.t > 0.85 ? (rB.t - 0.85) / 0.15 : 0 }), { anchor: 'top', cx: cut.b.x, yTop: cut.surfaceY + 10, w: 420, defW: 360, defH: 600 });
  const mood = f < 330 ? 'sad' : f < 420 ? 'tired' : 'determined';
  drawCard(g, thing('seedChar', { mood, arms: true, headband: mood === 'determined' }), { cx: cut.b.x, yBottom: cut.surfaceY + 34, w: 300, defW: 320, defH: 340, alpha: 1 - split });
  if (split > 0) drawCard(g, thing('sprout', {}), { cx: cut.b.x, yBottom: cut.surfaceY - split * 120, w: 200, defW: 260, defH: 340, alpha: split });
  // Day counter (block B only), parked on the empty sandy bottom so it never
  // covers the seed's face or the rock.
  if (f >= 200 && f <= 560) dayCounter(g, f, { a: 200, b: 560, x: 540, y: 1780, days: [2, 3, 15, 54, 212, 317], label: 'SEJAK DITABUR', size: 120 });
  if (f >= 540 && f <= 556) { const a = 1 - (f - 540) / 16; sparkle(g, 780, 700, 30, a); sparkle(g, 700, 640, 20, a * 0.8); }
};
// Storm view (block D): same cutaway, storm sky, both trees above ground.
const drawStorm = (g, f) => {
  const cut = cutaway(g, f, { surfaceY: 800, sky: P_STORM.sky });
  const fall = tween(f, 640, 700, 0, 82, 'in');
  drawCard(g, thing('tree', {}), { cx: cut.a.x, yBottom: cut.surfaceY, w: 380, defW: 380, defH: 540, rot: -fall });
  drawCard(g, thing('tree', {}), { cx: cut.b.x, yBottom: cut.surfaceY, w: 360, defW: 380, defH: 540, rot: Math.sin(f * 0.22) * 3 });
  drawCard(g, thing('root', { t: 0.35 }), { anchor: 'top', cx: cut.a.x, yTop: cut.surfaceY + 10, w: 200, defW: 360, defH: 600 });
  drawCard(g, thing('root', { t: 1, glow: 0.8 }), { anchor: 'top', cx: cut.b.x, yTop: cut.surfaceY + 10, w: 420, defW: 360, defH: 600 });
  drawCard(g, thing('rockCrack', { crack: 1, split: 1 }), { cx: cut.b.x, yBottom: cut.surfaceY + 90, w: 340, defW: 380, defH: 300 });
  applyGenre(g, f, 'storm', { scratch, lightning: [{ f: 620, n: 10 }, { f: 700, n: 10 }], rain: false });
  // Rain only above the ground line — it must not fall through the soil.
  g.save(); g.beginPath(); g.rect(0, 0, 1080, cut.surfaceY); g.clip(); rainFrame(g, f, P_STORM, {}); g.restore();
};
export const renderFrame = (g, f) => {
  if (f < 180) {
    drawField(g, f, false);
    if (f >= 5 && f <= 55) pop(g, text('DUA\nBIJI', { ...titleOpts('education'), size: 150 }), 700, 760, 520, f, 5, 55);
    applyGenre(g, f, 'education', { scratch });
  } else if (f < 600) {
    drawCut(g, f);
    applyGenre(g, f, 'education', { scratch });
  } else if (f < 780) {
    drawStorm(g, f);
  } else {
    drawField(g, f, true);
    if (f >= 860) lowerThird(g, f, { a: 860, b: 925, y: 1560, title: 'AKAR KUAT', subtitle: 'Bukan yang tercepat — yang akarnya terkuat' });
    applyGenre(g, f, 'education', { scratch });
  }
  drawHud(g, f, HUD);
};
