// Verify the WASM mesh generators against the JS originals (v1.16).
// For every primitive + heightfield, build the same mesh both ways and
// report face counts and the max absolute vertex difference. A few ulp
// (≤1e-9 m) is expected — sin/exp differ in the last bits between V8 and
// the AssemblyScript libm — and is invisible (~1e-7 px). Anything larger
// means a formula mismatch.
// Usage: node tools/verify_wasm.mjs
import { Mesh } from '../engine/mesh3d.js';
import * as W from '../engine/wasm/meshgen.mjs';
import { valleyH, beachH, prop3D } from '../engine/props3d.js';

await W.loadWasmMeshgen();
console.log('wasm loaded:', W.wasmReady());

const diff = (jsFaces, wasmFaces, label) => {
  if (jsFaces.length !== wasmFaces.length) {
    console.log(`${label}: FACE COUNT MISMATCH js=${jsFaces.length} wasm=${wasmFaces.length}`);
    return Infinity;
  }
  let max = 0, worst = '';
  for (let f = 0; f < jsFaces.length; f++) {
    if (jsFaces[f].length !== wasmFaces[f].length) {
      console.log(`${label}: face ${f} vertex count mismatch js=${jsFaces[f].length} wasm=${wasmFaces[f].length}`);
      return Infinity;
    }
    for (let v = 0; v < jsFaces[f].length; v++) {
      for (let k = 0; k < 3; k++) {
        const d = Math.abs(jsFaces[f][v][k] - wasmFaces[f][v][k]);
        if (d > max) { max = d; worst = `face ${f} vert ${v} axis ${k}`; }
      }
    }
  }
  console.log(`${label.padEnd(38)} faces ${jsFaces.length}  max|Δ| ${max.toExponential(2)}  (${worst})`);
  return max;
};
const facesOf = (build) => { const m = new Mesh(); build(m); return m.faces.map((f) => f.p); };

let worst = 0;
// Ridge: JS side via prop3D (includes the fbm roughness), WASM side via
// the ridge heightfield with the same peaks.
worst = Math.max(worst, diff(
  prop3D('ridge', { peaks: [[-5, 4.0, 2.0], [0, 5.2, 2.5], [5, 4.0, 2.0]], snowH: 4.0 }).faces.map((f) => f.p),
  W.wasmHeightfieldRidge(0, -13, 36, 14, 80, 30, [[-5, 4.0, 2.0], [0, 5.2, 2.5], [5, 4.0, 2.0]]),
  'heightfield ridge (fbm)'));
worst = Math.max(worst, diff(
  facesOf((m) => m.heightfield(0, -4, 30, 24, 48, 32, valleyH, '#69a844')),
  W.wasmHeightfieldValley(0, -4, 30, 24, 48, 32),
  'heightfield valley (fbm)'));
worst = Math.max(worst, diff(
  facesOf((m) => m.heightfield(0, 3.5, 30, 9, 40, 12, beachH, '#e8d8a8')),
  W.wasmHeightfieldBeach(0, 3.5, 30, 9, 40, 12),
  'heightfield beach (fbm)'));
worst = Math.max(worst, diff(
  facesOf((m) => m.heightfield(0, -13, 30, 24, 48, 30, (x, z) => 0.22 * Math.sin(x * 0.45 + 12.5 * 1.1) + 0.14 * Math.sin((x + z) * 0.8 + 12.5 * 1.7) + 0.1 * Math.sin(z * 0.6 - 12.5 * 0.9), '#2a8fc8')),
  W.wasmHeightfieldOcean(0, -13, 30, 24, 48, 30, 12.5),
  'heightfield ocean (t=12.5)'));
worst = Math.max(worst, diff(
  facesOf((m) => m.lathe(0, 0, 0, [[0.001, 0.001, 0], [0.2, 0.18, 0.3], [0.24, 0.22, 0.7], [0.001, 0.001, 1.0]], '#888')),
  W.wasmLathe(0, 0, 0, [[0.001, 0.001, 0], [0.2, 0.18, 0.3], [0.24, 0.22, 0.7], [0.001, 0.001, 1.0]], 16),
  'lathe (torso profile)'));
worst = Math.max(worst, diff(
  facesOf((m) => m.sphere(0, 1, 0, 0.3, '#888', { seg: [24, 16] })),
  W.wasmSphere(0, 1, 0, 0.3, { seg: [24, 16] }),
  'sphere [24,16]'));
worst = Math.max(worst, diff(
  facesOf((m) => m.sphere(0, 1, 0, 0.3, '#888', { r: [0.3, 0.28, 0.3], seg: [12, 8], th: [0, Math.PI / 2] })),
  W.wasmSphere(0, 1, 0, 0.3, { r: [0.3, 0.28, 0.3], seg: [12, 8], th: [0, Math.PI / 2] }),
  'sphere partial (hemisphere)'));
worst = Math.max(worst, diff(
  facesOf((m) => m.cyl(0, 0, 0, 0.1, 0.08, 1.2, '#888', { seg: 12 })),
  W.wasmCyl(0, 0, 0, 0.1, 0.08, 1.2, { seg: 12 }),
  'cyl (tapered, caps)'));
worst = Math.max(worst, diff(
  facesOf((m) => m.cyl(0, 0, 0, 0.1, 0.1, 1.0, '#888', { seg: 12, caps: false })),
  W.wasmCyl(0, 0, 0, 0.1, 0.1, 1.0, { seg: 12, caps: false }),
  'cyl (no caps)'));
worst = Math.max(worst, diff(
  facesOf((m) => m.torus(0, 1, 0, 0.3, 0.05, '#888', { seg: [18, 6] })),
  W.wasmTorus(0, 1, 0, 0.3, 0.05, { seg: [18, 6] }),
  'torus xy'));
worst = Math.max(worst, diff(
  facesOf((m) => m.torus(0, 1, 0, 0.3, 0.05, '#888', { seg: [18, 6], plane: 'xz' })),
  W.wasmTorus(0, 1, 0, 0.3, 0.05, { seg: [18, 6], plane: 'xz' }),
  'torus xz'));
worst = Math.max(worst, diff(
  facesOf((m) => m.disc(0, 0, 0, 1.0, '#888', { seg: 12 })),
  W.wasmDisc(0, 0, 0, 1.0, { seg: 12 }),
  'disc xz'));
worst = Math.max(worst, diff(
  facesOf((m) => m.disc(0, 0, 0, 1.0, '#888', { seg: 12, plane: 'xy' })),
  W.wasmDisc(0, 0, 0, 1.0, { seg: 12, plane: 'xy' }),
  'disc xy'));
worst = Math.max(worst, diff(
  facesOf((m) => m.box(0, 1, 0, 1.0, 0.5, 0.8, '#888')),
  W.wasmBox(0, 1, 0, 1.0, 0.5, 0.8),
  'box'));
worst = Math.max(worst, diff(
  facesOf((m) => m.frustum(0, 0, 1.0, 0.5, 0.3, 0.4, 0.25, '#888')),
  W.wasmFrustum(0, 0, 1.0, 0.5, 0.3, 0.4, 0.25, 0),
  'frustum'));
worst = Math.max(worst, diff(
  facesOf((m) => m.wedge(0, 1, 0, 1.0, 0.6, 0.8, '#888')),
  W.wasmWedge(0, 1, 0, 1.0, 0.6, 0.8),
  'wedge'));
console.log('WORST max|Δ| overall:', worst.toExponential(2));
console.log(worst <= 1e-9 ? 'PASS: WASM vertices match JS to within 1e-9 m' : 'CHECK: differences above 1e-9 m — investigate before wiring');
