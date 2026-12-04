// Split drawMesh time into (i) JS-side math/bookkeeping and (ii) real
// canvas calls. Runs drawMesh twice over the same pre-built meshes: once
// with the real Skia context, once with a fake context whose methods are
// no-ops (all the JS math — normals, edge maps, smooth normals, sort,
// gradient-stop computation — still runs; only rasterisation + gradient
// object creation are skipped). The difference is the canvas-call cost.
import { createCanvas } from '@napi-rs/canvas';
import { View } from '../fallback/r3d.mjs';
import { thing3d } from '../fallback/kit.mjs';
import { drawMesh } from '../engine/mesh3d.js';

const fakeCtx = new Proxy({}, {
  get: (t, p) => {
    if (p === 'createLinearGradient') return () => ({ addColorStop: () => {} });
    if (typeof p === 'string') return () => {};
    return undefined;
  },
  set: () => true,
});
const c = createCanvas(1080, 1920), g = c.getContext('2d');
const view = new View({ pos: [0, 2.2, 7.5], look: [0, 0.5, -2.5], fov: 45, shift: 190 });
const meshesA = [thing3d('paddyTerrace', {}, [0, 0, 0], 1), thing3d('ridge', { peaks: [[-5, 4.0, 2.0], [0, 5.2, 2.5], [5, 4.0, 2.0]], snowH: 4.0 }, [0, 0, 0], 1), thing3d('cloud', {}, [2.5, 3.0, -6], 0.8), thing3d('sun', {}, [-3.5, 3.2, -6], 0.55)];
const meshesD = [thing3d('beach', {}, [0, 0, 0], 1), thing3d('ocean', { t: 12.5 }, [0, 0, 0], 1), thing3d('wave', {}, [-1.6, 0, -2.5], 1.2), thing3d('cloud', {}, [2.5, 3.2, -6], 0.8), thing3d('sun', {}, [3.5, 3.8, -8], 0.6)];
const time = (label, fn, reps = 5) => {
  const ts = [];
  for (let r = 0; r < reps; r++) { const t0 = performance.now(); fn(); ts.push(performance.now() - t0); }
  ts.sort((a, b) => a - b);
  const m = ts[Math.floor(ts.length / 2)];
  console.log(`${label.padEnd(52)} median ${m.toFixed(1)} ms`);
  return m;
};
console.log('faces: beat A =', meshesA.reduce((s, m) => s + m.faces.length, 0), ', beat D =', meshesD.reduce((s, m) => s + m.faces.length, 0));
const realA = time('beat A drawMesh — REAL canvas context', () => { for (const m of meshesA) drawMesh(view, g, m); });
const fakeA = time('beat A drawMesh — FAKE context (JS math only)', () => { for (const m of meshesA) drawMesh(view, fakeCtx, m); });
console.log(`beat A: canvas calls ≈ ${(realA - fakeA).toFixed(1)} ms (${((realA - fakeA) / realA * 100).toFixed(0)}% of drawMesh), JS math ≈ ${fakeA.toFixed(1)} ms (${(fakeA / realA * 100).toFixed(0)}%)`);
const realD = time('beat D drawMesh — REAL canvas context', () => { for (const m of meshesD) drawMesh(view, g, m); });
const fakeD = time('beat D drawMesh — FAKE context (JS math only)', () => { for (const m of meshesD) drawMesh(view, fakeCtx, m); });
console.log(`beat D: canvas calls ≈ ${(realD - fakeD).toFixed(1)} ms (${((realD - fakeD) / realD * 100).toFixed(0)}% of drawMesh), JS math ≈ ${fakeD.toFixed(1)} ms (${(fakeD / realD * 100).toFixed(0)}%)`);
