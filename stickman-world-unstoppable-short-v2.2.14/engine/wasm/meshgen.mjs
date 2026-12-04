// JS wrapper for the WASM mesh-generation module (v1.16, experiment).
// Loads engine/wasm/meshgen.wasm and exposes the same face arrays the JS
// mesh builders produce — so engine/mesh3d.js can delegate vertex
// generation to WASM behind an opt-in flag, with the JS path as fallback.
// Default: OFF (the benchmark shows the gain is below the 15% bar — see
// WASM-NOTES.md). Enable with STICKMAN_WASM=1 (checked by the render
// driver) or by calling setUseWasm(true) after loadWasmMeshgen().
// The .wasm file is loaded asynchronously; until it loads, every call
// falls back to JS — the renderer never waits on WASM.
import { readFile } from 'fs/promises';
import { fileURLToPath } from 'url';
import path from 'path';

let instance = null;
let loadFailed = false;
let enabled = false;

export async function loadWasmMeshgen() {
  if (instance || loadFailed) return !!instance;
  try {
    const wasmPath = path.join(path.dirname(fileURLToPath(import.meta.url)), 'meshgen.wasm');
    const bytes = await readFile(wasmPath);
    const mod = await WebAssembly.instantiate(bytes, {
      env: {
        abort(msg, file, line, col) {
          throw new Error(`wasm abort at ${file}:${line}:${col} (${msg})`);
        },
      },
    });
    instance = mod.instance;
    return true;
  } catch (e) {
    loadFailed = true;
    console.warn('WASM meshgen unavailable, using JS mesh builders:', e.message);
    return false;
  }
}
export const wasmReady = () => !!instance;
export const setUseWasm = (v) => { enabled = !!v && !!instance; };
export const useWasm = () => enabled && !!instance;

// Read the faces the last generator call wrote into the scratch buffers.
// n = face count returned by the generator. Counts are read first so the
// vertex view is exactly the written length (never past the buffer).
function readFaces(n) {
  const mem = instance.exports.memory.buffer;
  const vp = instance.exports.vertsPtr();
  const cp = instance.exports.countsPtr();
  const counts = new Int32Array(mem, cp, n);
  let total = 0;
  for (let f = 0; f < n; f++) total += counts[f];
  const verts = new Float64Array(mem, vp, total * 3);
  const faces = [];
  let vi = 0;
  for (let f = 0; f < n; f++) {
    const k = counts[f];
    const pts = [];
    for (let j = 0; j < k; j++) pts.push([verts[vi], verts[vi + 1], verts[vi + 2]]), vi += 3;
    faces.push(pts);
  }
  return faces;
}

const need = () => { if (!instance) throw new Error('WASM meshgen not loaded'); };
const call = (name, ...args) => { need(); return instance.exports[name](...args); };

export const wasmHeightfieldRidge = (cx, cz, w, d, nx, nz, peaks) => {
  const n = call('heightfieldRidge', cx, cz, w, d, nx, nz,
    peaks[0][0], peaks[0][1], peaks[0][2], peaks[1][0], peaks[1][1], peaks[1][2], peaks[2][0], peaks[2][1], peaks[2][2]);
  return readFaces(n);
};
export const wasmHeightfieldValley = (cx, cz, w, d, nx, nz) => readFaces(call('heightfieldValley', cx, cz, w, d, nx, nz));
export const wasmHeightfieldBeach = (cx, cz, w, d, nx, nz) => readFaces(call('heightfieldBeach', cx, cz, w, d, nx, nz));
export const wasmHeightfieldOcean = (cx, cz, w, d, nx, nz, t) => readFaces(call('heightfieldOcean', cx, cz, w, d, nx, nz, t));
export const wasmLathe = (cx, cy, cz, profile, seg = 16, ph0 = 0, ph1 = Math.PI * 2) => {
  need();
  const mem = instance.exports.memory.buffer;
  const pp = instance.exports.profilePtr();
  new Float64Array(mem, pp, profile.length * 3).set(profile.flat());
  const n = instance.exports.lathe(cx, cy, cz, profile.length, seg, ph0, ph1);
  return readFaces(n);
};
export const wasmSphere = (cx, cy, cz, r, o = {}) => {
  const R = o.r || [r, r, r], th = o.th || [0, Math.PI], ph = o.ph || [0, Math.PI * 2], seg = o.seg || [12, 8];
  const n = call('sphere', cx, cy, cz, R[0], R[1], R[2], seg[0], seg[1], th[0], th[1], ph[0], ph[1]);
  return readFaces(n);
};
export const wasmCyl = (cx, cy, cz, r0, r1, h, o = {}) => {
  const n = o.seg || 12, ph = o.ph || [0, Math.PI * 2];
  const partial = ph[1] - ph[0] < Math.PI * 2 - 1e-6;
  const caps = (o.caps !== false && !partial) ? 1 : 0;
  const faces = call('cyl', cx, cy, cz, r0, r1, h, n, ph[0], ph[1], caps);
  return readFaces(faces);
};
export const wasmTorus = (cx, cy, cz, R, r, o = {}) => {
  const seg = o.seg || [18, 6], arc = o.arc || [0, Math.PI * 2];
  const plane = o.plane === 'yz' ? 1 : o.plane === 'xz' ? 2 : 0;
  const n = call('torus', cx, cy, cz, R, r, seg[0], seg[1], arc[0], arc[1], plane);
  return readFaces(n);
};
export const wasmDisc = (cx, cy, cz, r, o = {}) => {
  const n = o.seg || 12, plane = o.plane === 'xy' ? 1 : 0;
  const faces = call('disc', cx, cy, cz, r, n, plane);
  return readFaces(faces);
};
export const wasmBox = (cx, cy, cz, sx, sy, sz) => readFaces(call('box', cx, cy, cz, sx, sy, sz));
export const wasmFrustum = (cx, y0, y1, w0, w1, d0, d1, cz = 0) => readFaces(call('frustum', cx, y0, y1, w0, w1, d0, d1, cz));
export const wasmWedge = (cx, cy, cz, sx, sy, sz) => readFaces(call('wedge', cx, cy, cz, sx, sy, sz));
