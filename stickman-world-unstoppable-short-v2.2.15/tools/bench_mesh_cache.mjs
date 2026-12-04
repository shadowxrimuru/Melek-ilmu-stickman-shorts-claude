// Focused benchmark for the v1.17 static mesh cache.
// Usage: node tools/bench_mesh_cache.mjs
//   (run again with STICKMAN_NO_MESH_CACHE=1 for the no-cache baseline.)
// Measures the STEADY-STATE per-call cost of thing3d() — one frame's worth
// of mesh building per beat — with a warm cache (all hits) vs a cold build.
// The tools/profile.mjs (a) loop calls buildX() 10x and divides by 10, which
// amortises one build across 10 calls and OVERSTATES the steady-state cost
// with the cache on; this tool times 200 back-to-back calls instead, so the
// single warm-up build is negligible. Also times end-to-end renderFrame per
// beat (20 distinct frames, warmed up first) the same way profile.mjs does.
import { createCanvas } from '@napi-rs/canvas';
import { thing3d, meshCacheStatsRead, meshCacheClear } from '../fallback/kit.mjs';

const off = process.env.STICKMAN_NO_MESH_CACHE === '1';
console.log(`mesh cache: ${off ? 'OFF (baseline)' : 'ON'}`);

const bench = (label, fn, n = 200) => {
  fn(); // warm up (with the cache on this fills it; the timed calls all hit)
  const ts = [];
  for (let r = 0; r < 5; r++) { const t0 = performance.now(); for (let i = 0; i < n; i++) fn(); ts.push((performance.now() - t0) / n); }
  ts.sort((a, b) => a - b);
  console.log(`${label.padEnd(52)} median ${ts[2].toFixed(3)} ms/call (min ${ts[0].toFixed(3)}, max ${ts[4].toFixed(3)})`);
  return ts[2];
};

const buildA = () => {
  thing3d('paddyTerrace', {}, [0, 0, 0], 1);
  thing3d('ridge', { peaks: [[-5, 4.0, 2.0], [0, 5.2, 2.5], [5, 4.0, 2.0]], snowH: 4.0 }, [0, 0, 0], 1);
  thing3d('cloud', {}, [2.5, 3.0, -6], 0.8);
  thing3d('sun', {}, [-3.5, 3.2, -6], 0.55);
};
const buildB = () => {
  thing3d('blackboard', {}, [0, 0, -3.85], 1.0);
  thing3d('bookshelf', {}, [-3.6, 0, -3.7], 1.0);
  thing3d('plant', {}, [3.6, 0, -3.5], 1.0);
  thing3d('desk', {}, [-0.85, 0, 0.6], 1.0); thing3d('desk', {}, [0.85, 0, 0.6], 1.0);
  thing3d('chair', {}, [-0.85, 0, 1.3], 1.0); thing3d('chair', {}, [0.85, 0, 1.3], 1.0);
  thing3d('book', {}, [-0.85, 0.78, 0.6], 1.0); thing3d('book', {}, [0.85, 0.78, 0.6], 1.0);
};
const buildC = () => {
  thing3d('tree', {}, [-1.9, 0, -2.5], 0.9);
  thing3d('flower', {}, [2.2, 0, -1.5], 0.9);
  thing3d('cloud', {}, [2, 3.0, -4], 0.8);
};
const buildD = () => {
  thing3d('beach', {}, [0, 0, 0], 1);
  thing3d('ocean', { t: 12.5 }, [0, 0, 0], 1);
  thing3d('wave', {}, [-1.6, 0, -2.5], 1.2);
  thing3d('cloud', {}, [2.5, 3.2, -6], 0.8);
  thing3d('sun', {}, [3.5, 3.8, -8], 0.6);
};
console.log('--- steady-state mesh build per frame (200 calls, warm) ---');
bench('beat A mesh build (terrace+ridge+cloud+sun)', buildA);
bench('beat B mesh build (room props)', buildB);
bench('beat C mesh build (tree+flower+cloud)', buildC);
bench('beat D mesh build (beach+ocean+wave+cloud+sun)', buildD);
console.log('cache stats:', JSON.stringify(meshCacheStatsRead()));

// End-to-end renderFrame per beat, warmed up first (so the cache is hot).
const story = await import('../example/mixed2d3d_demo/story.mjs');
const c = createCanvas(1080, 1920), g = c.getContext('2d');
const e2e = (label, frames) => {
  for (const f of frames) story.renderFrame(g, f); // warm-up (fills the cache)
  const ts = [];
  for (let r = 0; r < 3; r++) { const t0 = performance.now(); for (const f of frames) story.renderFrame(g, f); ts.push((performance.now() - t0) / frames.length); }
  ts.sort((a, b) => a - b);
  console.log(`${label.padEnd(52)} median ${ts[1].toFixed(1)} ms/frame`);
  return ts[1];
};
console.log('--- end-to-end renderFrame, 20 frames per beat (warmed) ---');
const range = (a, n) => { const out = []; for (let f = a; f < a + n; f++) out.push(f); return out; };
e2e('beat A renderFrame (f 100..119)', range(100, 20));
e2e('beat B renderFrame (f 300..319)', range(300, 20));
e2e('beat C renderFrame (f 600..619)', range(600, 20));
e2e('beat D renderFrame (f 800..819)', range(800, 20));
console.log('cache stats:', JSON.stringify(meshCacheStatsRead()));
