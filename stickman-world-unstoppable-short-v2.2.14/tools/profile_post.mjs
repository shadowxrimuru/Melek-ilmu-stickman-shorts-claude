// Measure the per-frame post-processing cost: applyGenre (fog, wash,
// vignette, grain, filter grade via scratch canvas, rain, letterbox) and
// drawHud (title pill, headline panel, chips). These run on EVERY frame
// after the stage flush, on the full 1080x1920 canvas.
import { createCanvas } from '@napi-rs/canvas';
import { applyGenre, hudColors } from '../engine/genres.js';
import { drawHud } from '../engine/hud.js';

// HUD cfg, same shape as the mixed2d3d_demo story's (its HUD is private).
const HUD = { ep: 115, title: 'Karakter 2D di Dunia 3D', watermark: null, colors: hudColors('education'),
  headlines: [
    { a: 0, b: 259, lines: ['SAWAH 3D', 'KARAKTER 2D BERJALAN DI PEMATANG'], colors: ['#ffffff', '#ffd23a', '#ffffff', '#ffd23a'] },
    { a: 260, b: 519, lines: ['KELAS 3D', 'MEJA & PAPAN TULIS 3D, MURID 2D'], colors: ['#ffffff', '#7ddbff', '#ffffff', '#7ddbff'] },
  ],
  chips: [[10, 60, 'SAWAH'], [140, 180, 'TANAM'], [270, 330, 'KELAS']].map(([a, b, text]) => ({ a, b, text, x: 110, y: 540 })) };

const c = createCanvas(1080, 1920), g = c.getContext('2d');
const scratch = createCanvas(1080, 1920);
const time = (label, fn, reps = 5) => {
  const ts = [];
  for (let r = 0; r < reps; r++) { const t0 = performance.now(); fn(); ts.push(performance.now() - t0); }
  ts.sort((a, b) => a - b);
  const m = ts[Math.floor(ts.length / 2)];
  console.log(`${label.padEnd(52)} median ${m.toFixed(1)} ms`);
  return m;
};
// Fill the canvas with something first (post passes cost the same on a
// blank canvas, but keep it realistic).
g.fillStyle = '#7a9a4a'; g.fillRect(0, 0, 1080, 1920);
time('applyGenre education (full post chain)', () => applyGenre(g, 150, 'education', { scratch }));
time('drawHud (HUD cfg of mixed2d3d_demo)', () => drawHud(g, 150, HUD));
time('applyGenre + drawHud', () => { applyGenre(g, 150, 'education', { scratch }); drawHud(g, 150, HUD); });
// skyGrad alone, for scale
import { skyGrad } from '../fallback/kit.mjs';
time('skyGrad (one full-frame gradient fill)', () => skyGrad(g, '#7db8e8', '#e8f4ff'));
