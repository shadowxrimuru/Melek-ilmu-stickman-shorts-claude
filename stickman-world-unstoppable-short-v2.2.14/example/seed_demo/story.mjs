// Seed demo (31 s): a farmer walks across a rice field (sawah) sowing seeds,
// then one seed grows step by step into rice, and a second seed into a tree.
// Block A 0-299: sowing at three stops. Block B 300-629: rice time-lapse with
// a motion-graphics timeline + day counter. Block C 630-929: tree growth +
// ripe rice + harvest wave. Education genre throughout.
// Run: node fallback/render_segments.mjs example/seed_demo/story.mjs out/seed_demo --blur 2
import { View, W, H, Stage, skyGrad, person, thing, text, pop, sparkle } from '../../fallback/kit.mjs';
import { buildActor, actorSpec } from '../../engine/actions.js';
import { CH_COSTUMES } from '../../engine/chars.js';
import { growStage, seedFall } from '../../engine/anim.js';
import { drawHud } from '../../engine/hud.js';
import { timeline, counter, lowerThird } from '../../engine/motiongfx.js';
import { genreOf, applyGenre, titleOpts, hudColors } from '../../engine/genres.js';
import { createCanvas } from '@napi-rs/canvas';
export const TOTAL = 930, FPS = 30, SHOTS = [{ id: 'seed', a: 0, b: 929 }];
const scratch = createCanvas(1080, 1920); // one scratch canvas, reused every frame for the filter grade
const P = genreOf('education');
const CAM = { pos: [0, 1.6, 7.0], look: [0, 0.5, -1.5], fov: 42, roll: 0, shift: 190 }, camPos = (f) => CAM.pos;
// The farmer walks the field, sowing at x = -0.9, 0.15, 0.9, then watches from x = 1.3.
const farmer = buildActor([
  { type: 'walk', a: 0, b: 55, to: [-0.9, -1.4] }, { type: 'idle', a: 55, b: 85 },
  { type: 'walk', a: 85, b: 140, to: [0.15, -1.4] }, { type: 'idle', a: 140, b: 170 },
  { type: 'walk', a: 170, b: 225, to: [0.9, -1.4] }, { type: 'idle', a: 225, b: 255 },
  { type: 'walk', a: 255, b: 299, to: [1.3, -1.4] }, { type: 'idle', a: 299, b: 930 },
  { layer: 'arms', type: 'pose', pose: 'hold', a: 0, b: 55 }, { layer: 'arms', type: 'wave', a: 60, b: 80 },
  { layer: 'arms', type: 'pose', pose: 'hold', a: 85, b: 140 }, { layer: 'arms', type: 'wave', a: 145, b: 165 },
  { layer: 'arms', type: 'pose', pose: 'hold', a: 170, b: 225 }, { layer: 'arms', type: 'wave', a: 230, b: 250 },
  { layer: 'arms', type: 'wave', a: 850, b: 920 },
  { layer: 'head', type: 'look', dir: 'down', a: 60, b: 80 }, { layer: 'head', type: 'look', dir: 'down', a: 145, b: 165 },
  { layer: 'head', type: 'look', dir: 'down', a: 230, b: 250 }, { layer: 'head', type: 'look', dir: 'left', a: 320, b: 360 },
  { layer: 'head', type: 'look', dir: 'left', a: 500, b: 540 },
  { layer: 'face', face: 'smile', a: 60 }, { layer: 'face', face: 'smile', a: 145 }, { layer: 'face', face: 'smile', a: 230 },
  { layer: 'face', face: 'happy', a: 300 }, { layer: 'face', face: 'laugh', a: 850 },
], { start: [-1.4, 0, -1.4], scale: 0.66, camPos });
export const TIMELINES = { farmer };
// Three sowing stops: [release frame, landing x]. Seeds fall from the hand (y 0.85) to the ground.
const SOWS = [[62, -0.6], [147, 0.45], [232, 1.2]];
const RICE_KINDS = ['seed', 'sprout', 'riceYoung', 'riceGrown', 'riceRipe'];
const RICE_SIZES = [0.12, 0.22, 0.35, 0.5, 0.62];
const TREE_KINDS = ['seed', 'sprout', 'sapling', 'tree'];
const TREE_SIZES = [0.12, 0.22, 0.45, 0.85];
const GROW_X = 0.45, GROW_Z = -1.4, TREE_X = -1.0, TREE_Z = -1.6;
const HUD = { ep: 101, title: 'Siklus biji', watermark: null, colors: hudColors('education'),
  headlines: [
    { a: 0, b: 299, lines: ['PETANI', 'MENABUR BIJI'], colors: ['#ffffff', '#ffd23a', '#ffffff', '#ffd23a'] },
    { a: 300, b: 629, lines: ['BIJI TUMBUH', 'JADI PADI'], colors: ['#ffffff', '#7ddb6a', '#ffffff', '#7ddb6a'] },
    { a: 630, b: 929, lines: ['PANEN!', 'BIJI JADI PADI'], colors: ['#ffffff', '#f2c230', '#ffffff', '#f2c230'] },
  ].map((h) => h),
  chips: [[10, 55, 'SAWAH'], [60, 80, 'TABUR 1'], [145, 165, 'TABUR 2'], [230, 250, 'TABUR 3'], [320, 400, 'KECAMBAH'], [470, 540, 'PADI MUDA'], [560, 620, 'MENGUNING'], [660, 720, 'ANAKAN'], [850, 920, 'PANEN']].map(([a, b, t]) => ({ a, b, text: t, x: 110, y: 540 })) };
const field = (v, g) => {
  // Ground: mud base, water plots, bund (pematang) strips. Drawn as quads, y just above the base so they never z-fight.
  v.quad(g, [-5, 0, 8], [5, 0, 8], [5, 0, -4], [-5, 0, -4], '#7d8a52', { ink: false });
  const water = (z0, z1, col) => v.quad(g, [-5, 0.02, z1], [5, 0.02, z1], [5, 0.02, z0], [-5, 0.02, z0], col, { ink: false });
  const bund = (z) => v.quad(g, [-5, 0.03, z + 0.09], [5, 0.03, z + 0.09], [5, 0.03, z - 0.09], [-5, 0.03, z - 0.09], '#b08a4a', { ink: false });
  water(-3.6, -2.7, '#a9c6d4'); bund(-2.61); water(-2.52, -1.3, '#9dbfd2'); bund(-1.21); water(-1.12, 0.1, '#a9c6d4'); bund(0.19); water(0.28, 8, '#9dbfd2'); bund(2.5); bund(5.0);
};
const drawGrowth = (g, S, kinds, sizes, x, z, f, f0, f1) => {
  const { stage, k } = growStage(f, f0, f1, kinds.length);
  if (stage > 0) S.sprite(thing(kinds[stage - 1], {}), [x, 0, z], sizes[stage - 1], { alpha: 1 - k });
  S.sprite(thing(kinds[stage], {}), [x, 0, z], sizes[stage] * (0.6 + 0.4 * k), { alpha: k });
  // sparkles at each stage change (the change frames are f0 + i * (f1 - f0) / n)
  const step = (f1 - f0) / kinds.length;
  for (let i = 1; i < kinds.length; i++) { const fc = f0 + i * step; if (f >= fc - 2 && f <= fc + 10) { const a = 1 - (f - fc) / 12; sparkle(g, 540 + (x - 0.45) * 290, 1080, 30, Math.max(0, a)); sparkle(g, 540 + (x - 0.45) * 290 - 90, 1160, 20, Math.max(0, a) * 0.8); } }
};
export const renderFrame = (g, f) => {
  const v = new View(CAM), S = new Stage(v, g);
  skyGrad(g, P.sky[0], P.sky[1]); field(v, g);
  // Distant scenery (z ≈ -3.9) and field dressing.
  S.sprite(thing('mountain', {}), [-1.7, 0, -3.9], 1.2);
  S.sprite(thing('cloud', {}), [1.6, 2.5, -3.9], 0.8);
  S.sprite(thing('cloud', {}), [-0.2, 2.8, -3.9], 0.7);
  S.sprite(thing('sun', {}), [2.3, 2.4, -3.9], 0.55);
  S.sprite(thing('tree', {}), [2.3, 0, -3.9], 0.95);
  S.sprite(thing('riceGrown', {}), [0.9, 0, -3.0], 0.5);
  S.sprite(thing('riceYoung', {}), [1.35, 0, -3.0], 0.42);
  S.sprite(thing('flower', {}), [-1.3, 0, 0.4], 0.35);
  S.sprite(thing('butterfly', { flap: 0.5 + 0.5 * Math.sin(f * 0.25) }), [1.3, 2.2, 0.3], 0.3);
  // Falling + landed seeds from the three sowing stops (visible until the growth block takes over the middle spot).
  SOWS.forEach(([f0, x0]) => { for (let j = 0; j < 3; j++) { const d = seedFall(f, f0 + j * 5, 16); if (d.t <= 0) continue;
    if (f >= 300 && x0 === GROW_X) continue; // the middle spot is the growing plant now
    const x = x0 + (j - 1) * 0.16, y = 0.85 - d.y * 0.82;
    S.sprite(thing('seed', {}), [x, y, -1.4], 0.09); } });
  // Rice time-lapse (block B) and the ripe plant that stays into block C.
  if (f >= 300) drawGrowth(g, S, RICE_KINDS, RICE_SIZES, GROW_X, GROW_Z, f, 300, 620);
  // Tree time-lapse (block C).
  if (f >= 650) drawGrowth(g, S, TREE_KINDS, TREE_SIZES, TREE_X, TREE_Z, f, 650, 900);
  // The farmer.
  const s = farmer.at(f);
  S.sprite(person(f, { ...actorSpec(farmer, f, { look: CH_COSTUMES.petani, seed: 5, tag: 'farmer' }) }), s.pos, 0.66, { rot: s.rot });
  S.flush();
  // Title card (up-right, clear of the farmer walking in from the left).
  if (f >= 5 && f <= 55) pop(g, text('SIKLUS\nBIJI', { ...titleOpts('education'), size: 150 }), 700, 760, 520, f, 5, 55);
  // Growth labels: timeline + day counter (block B only).
  if (f >= 300 && f <= 629) {
    timeline(g, f, { a: 310, b: 620, x: 110, y: 780, h: 540, items: [
      { label: 'BIJI', sub: 'Hari 0' }, { label: 'KECAMBAH', sub: 'Hari 7' },
      { label: 'PADI MUDA', sub: 'Hari 30' }, { label: 'DEWASA', sub: 'Hari 60' },
      { label: 'MENGUNING', sub: 'Hari 120' }] });
    counter(g, f, { a: 560, b: 620, x: 540, y: 1760, from: 100, to: 120, dur: 56, decimals: 0, suffix: ' HARI', label: 'UMUR PADI', size: 130 });
  }
  // Harvest lower third (block C).
  if (f >= 860) lowerThird(g, f, { a: 860, b: 925, y: 1560, title: 'PANEN!', subtitle: 'Dari biji jadi padi' });
  applyGenre(g, f, 'education', { scratch });
  drawHud(g, f, HUD);
};
