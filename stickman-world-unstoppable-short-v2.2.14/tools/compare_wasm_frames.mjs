// Pixel-compare WASM-on vs WASM-off renders (v1.16).
// Renders the same frames of mixed2d3d_demo both ways through the real
// story renderFrame and reports max |Δ| per channel + differing pixels.
// Expectation: 0 differences (the WASM vertices match JS to ≤1e-12 m,
// and all shading runs in JS). Any difference means the wiring changed
// something visible.
// Usage: node tools/compare_wasm_frames.mjs [frame,frame,...]
import { createCanvas } from '@napi-rs/canvas';
import * as W from '../engine/wasm/meshgen.mjs';
import { setWasmMeshgen } from '../engine/mesh3d.js';
import { pathToFileURL } from 'url';
import path from 'path';

const frames = process.argv.slice(2).map(Number).filter((n) => Number.isFinite(n));
const use = frames.length ? frames : [0, 150, 300, 450, 600, 750, 900];
const story = await import(pathToFileURL(path.resolve('example/mixed2d3d_demo/story.mjs')));
const c = createCanvas(1080, 1920), g = c.getContext('2d');
const shot = (f) => { story.renderFrame(g, f); return Buffer.from(c.data()); };
const js = new Map();
for (const f of use) js.set(f, shot(f));
await W.loadWasmMeshgen();
setWasmMeshgen(W);
W.setUseWasm(true);
console.log('WASM on:', W.useWasm());
let worst = 0, worstFrame = -1;
for (const f of use) {
  const a = js.get(f), b = shot(f);
  let max = 0, diff = 0;
  for (let i = 0; i < a.length; i++) {
    const d = Math.abs(a[i] - b[i]);
    if (d) diff++;
    if (d > max) max = d;
  }
  console.log(`frame ${f}: max|Δ| ${max}  differing bytes ${diff} / ${a.length}`);
  if (max > worst) { worst = max; worstFrame = f; }
}
console.log(worst === 0 ? 'PASS: WASM-on frames are pixel-identical to WASM-off' : `CHECK: frame ${worstFrame} differs by up to ${worst} — investigate`);
