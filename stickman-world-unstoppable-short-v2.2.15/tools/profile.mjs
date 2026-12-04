// Profiler for the stickman renderer (v1.16 tool, added — does not change
// the render path). Measures where a 31 s render's wall time goes, in ms:
//   (a) geometry math — rebuilding 3D meshes per frame (prop3D / lathe /
//       sphere / heightfield), because thing3d() is called inside
//       renderFrame with no cache;
//   (b) canvas calls — drawMesh (normals, edge maps, gradients, poly
//       fill+stroke) and the 2D character cards (person() redraws the
//       600x1000 card from scratch every frame: the cache key contains
//       f.toFixed(2), so no frame ever hits the cache);
//   (c) readback + encode — c.data() + Buffer.from + the ffmpeg pipe.
// Usage: node tools/profile.mjs [framesPerBeat] [reps]
// Prints a component budget + an end-to-end renderFrame cost per beat.
import { createCanvas } from '@napi-rs/canvas';
import { View, thing3d, person, Stage, skyGrad } from '../fallback/kit.mjs';
import { CH_COSTUMES } from '../engine/chars.js';
// WASM (v1.16): STICKMAN_WASM=1 enables the WASM meshgen path so the same
// profile can be run both ways (compare the (a) geometry numbers).
if (process.env.STICKMAN_WASM === '1') {
  const W = await import('../engine/wasm/meshgen.mjs');
  const { setWasmMeshgen } = await import('../engine/mesh3d.js');
  if (await W.loadWasmMeshgen()) { setWasmMeshgen(W); W.setUseWasm(true); console.log('WASM meshgen ON'); }
}

const N = +(process.argv[2] || 20);      // frames sampled per beat
const REPS = +(process.argv[3] || 3);    // repetitions of each micro-benchmark
const story = await import('../example/mixed2d3d_demo/story.mjs');

const bench = (label, fn, reps = REPS) => {
  const ts = [];
  for (let r = 0; r < reps; r++) { const t0 = performance.now(); fn(); ts.push(performance.now() - t0); }
  ts.sort((a, b) => a - b);
  console.log(`${label.padEnd(46)} median ${ts[Math.floor(ts.length / 2)].toFixed(1)} ms  (min ${ts[0].toFixed(1)}, max ${ts[ts.length - 1].toFixed(1)})`);
  return ts[Math.floor(ts.length / 2)];
};

// ---- (a) geometry math: rebuild the meshes of one frame, per beat ----
// Beat A: paddyTerrace + ridge + cloud + sun. Beat B: blackboard +
// bookshelf + plant + 2 desks + 2 chairs + 2 books. Beat D: beach +
// ocean(t) + wave + cloud + sun.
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
const buildD = () => {
  thing3d('beach', {}, [0, 0, 0], 1);
  thing3d('ocean', { t: 12.5 }, [0, 0, 0], 1);
  thing3d('wave', {}, [-1.6, 0, -2.5], 1.2);
  thing3d('cloud', {}, [2.5, 3.2, -6], 0.8);
  thing3d('sun', {}, [3.5, 3.8, -8], 0.6);
};
console.log('--- (a) geometry math: rebuild all meshes of one frame ---');
const aA = bench('beat A mesh build (terrace+ridge+cloud+sun)', () => { for (let i = 0; i < 10; i++) buildA(); }) / 10;
const aB = bench('beat B mesh build (room props)', () => { for (let i = 0; i < 10; i++) buildB(); }) / 10;
const aD = bench('beat D mesh build (beach+ocean+wave+cloud+sun)', () => { for (let i = 0; i < 10; i++) buildD(); }) / 10;

// ---- (b) canvas calls: drawMesh for a pre-built mesh set ----
const c = createCanvas(1080, 1920), g = c.getContext('2d');
const view = new View({ pos: [0, 2.2, 7.5], look: [0, 0.5, -2.5], fov: 45, shift: 190 });
import { drawMesh } from '../engine/mesh3d.js';
const meshesA = [thing3d('paddyTerrace', {}, [0, 0, 0], 1), thing3d('ridge', { peaks: [[-5, 4.0, 2.0], [0, 5.2, 2.5], [5, 4.0, 2.0]], snowH: 4.0 }, [0, 0, 0], 1), thing3d('cloud', {}, [2.5, 3.0, -6], 0.8), thing3d('sun', {}, [-3.5, 3.2, -6], 0.55)];
const meshesB = [thing3d('blackboard', {}, [0, 0, -3.85], 1.0), thing3d('bookshelf', {}, [-3.6, 0, -3.7], 1.0), thing3d('plant', {}, [3.6, 0, -3.5], 1.0), thing3d('desk', {}, [-0.85, 0, 0.6], 1.0), thing3d('desk', {}, [0.85, 0, 0.6], 1.0), thing3d('chair', {}, [-0.85, 0, 1.3], 1.0), thing3d('chair', {}, [0.85, 0, 1.3], 1.0)];
const meshesD = [thing3d('beach', {}, [0, 0, 0], 1), thing3d('ocean', { t: 12.5 }, [0, 0, 0], 1), thing3d('wave', {}, [-1.6, 0, -2.5], 1.2), thing3d('cloud', {}, [2.5, 3.2, -6], 0.8), thing3d('sun', {}, [3.5, 3.8, -8], 0.6)];
const faceCount = (ms) => ms.reduce((s, m) => s + m.faces.length, 0);
console.log(`--- (b) canvas calls: drawMesh (pre-built meshes; faces A=${faceCount(meshesA)} B=${faceCount(meshesB)} D=${faceCount(meshesD)}) ---`);
const bA = bench('beat A drawMesh', () => { for (const m of meshesA) drawMesh(view, g, m); }) ;
const bB = bench('beat B drawMesh', () => { for (const m of meshesB) drawMesh(view, g, m); });
const bD = bench('beat D drawMesh', () => { for (const m of meshesD) drawMesh(view, g, m); });

// ---- (b2) 2D character card: person() redraws from scratch each frame ----
const spec = { look: CH_COSTUMES.petani, seed: 5, tag: 'prof' };
console.log('--- (b2) canvas calls: 2D character card redraw (cache miss, one card) ---');
let fi = 0;
const bCard = bench('one person() card (600x1000)', () => { person(fi++, spec); });
const bCards3 = bench('three person() cards', () => { person(fi++, spec); person(fi++, { look: CH_COSTUMES.ibuHijab, seed: 6, tag: 'prof2' }); person(fi++, { look: CH_COSTUMES.anakLaki, seed: 7, tag: 'prof3' }); });

// ---- (c) readback: c.data() + Buffer.from on a full 1080x1920 frame ----
console.log('--- (c) readback: full-frame RGBA readback ---');
bench('c.data() + Buffer.from (1080x1920 RGBA)', () => { Buffer.from(c.data()); });

// ---- end-to-end renderFrame per beat (blur 1, includes sky + stage + HUD) ----
console.log(`--- end-to-end renderFrame, ${N} frames per beat (blur 1) ---`);
const e2e = (label, frames) => {
  const ts = [];
  for (let r = 0; r < REPS; r++) {
    const t0 = performance.now();
    for (const f of frames) story.renderFrame(g, f);
    ts.push((performance.now() - t0) / frames.length);
  }
  ts.sort((a, b) => a - b);
  console.log(`${label.padEnd(46)} median ${ts[Math.floor(ts.length / 2)].toFixed(1)} ms/frame`);
  return ts[Math.floor(ts.length / 2)];
};
const range = (a, b) => { const out = []; for (let f = a; f < a + N; f++) out.push(f); return out; };
const eA = e2e('beat A renderFrame (f 100..)', range(100, 100 + N));
const eB = e2e('beat B renderFrame (f 300..)', range(300, 300 + N));
const eC = e2e('beat C renderFrame (f 600..)', range(600, 600 + N));
const eD = e2e('beat D renderFrame (f 800..)', range(800, 800 + N));

console.log('--- component budget per frame (ms, median) ---');
console.log(`beat A: mesh build ${aA.toFixed(1)} + drawMesh ${bA.toFixed(1)} + cards ~${(bCards3).toFixed(1)} (3 cards) = ${(aA + bA + bCards3).toFixed(1)} of ${eA.toFixed(1)} e2e`);
console.log(`beat B: mesh build ${aB.toFixed(1)} + drawMesh ${bB.toFixed(1)} + cards ~${(bCards3).toFixed(1)} (3 cards) = ${(aB + bB + bCards3).toFixed(1)} of ${eB.toFixed(1)} e2e`);
console.log(`beat D: mesh build ${aD.toFixed(1)} + drawMesh ${bD.toFixed(1)} + cards ~${(bCards3 * 2 / 3).toFixed(1)} (2 cards) = ${(aD + bD + bCards3 * 2 / 3).toFixed(1)} of ${eD.toFixed(1)} e2e`);
console.log(`one card alone: ${bCard.toFixed(1)} ms`);
