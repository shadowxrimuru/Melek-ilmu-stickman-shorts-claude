// Mesh-generation math in AssemblyScript (v1.16, WASM experiment).
// Ports the vertex generation of engine/mesh3d.js + the terrain height
// functions of engine/props3d.js, formula for formula, in f64 — so the
// vertices it produces match the JS path to within a few ulp (invisible:
// ~1e-13 px on screen). Colours stay in JS (the colFn closures), as do
// the transforms (Mesh.xform/place) and all drawing.
// Output contract: every generator fills two scratch buffers and returns
// the face count:
//   verts  : Float64Array, xyz triples in face order (3 f64 per vertex)
//   counts : Int32Array, vertex count per face (3 or 4)
// JS reads them via vertsPtr()/countsPtr() + the returned face count.
// Compile: npx asc engine/wasm/meshgen.ts --target release \
//   --outFile engine/wasm/meshgen.wasm --textFile engine/wasm/meshgen.wat \
//   --runtime stub --optimize
// (or: node engine/wasm/build.mjs)

const VERTS_CAP: i32 = 1 << 20; // 1M f64 = 8 MiB
const COUNTS_CAP: i32 = 1 << 17; // 128K faces
const verts = new Float64Array(VERTS_CAP);
const counts = new Int32Array(COUNTS_CAP);
let vp: i32 = 0; // write cursor into verts (in f64 slots)
let cp: i32 = 0; // write cursor into counts (in faces)

export function vertsPtr(): usize { return verts.dataStart; }
export function countsPtr(): usize { return counts.dataStart; }

function reset(): void { vp = 0; cp = 0; }
function pushVert(x: f64, y: f64, z: f64): void {
  verts[vp] = x; verts[vp + 1] = y; verts[vp + 2] = z; vp += 3;
}
function pushFace(n: i32): void { counts[cp] = n; cp += 1; }

// ---- scalar helpers (same formulas as props3d.js) ----
function clamp01(x: f64): f64 { return x < 0.0 ? 0.0 : (x > 1.0 ? 1.0 : x); }
function vhash(x: f64, z: f64): f64 {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function vnoise(x: f64, z: f64): f64 {
  const xi = Math.floor(x), zi = Math.floor(z);
  const xf = x - xi, zf = z - zi;
  const u = xf * xf * (3.0 - 2.0 * xf), v = zf * zf * (3.0 - 2.0 * zf);
  const a = vhash(xi, zi), b = vhash(xi + 1.0, zi);
  const c = vhash(xi, zi + 1.0), d = vhash(xi + 1.0, zi + 1.0);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x: f64, z: f64, oct: i32): f64 {
  let s: f64 = 0.0, amp: f64 = 0.5, f: f64 = 1.0;
  for (let i: i32 = 0; i < oct; i++) {
    s += amp * vnoise(x * f, z * f);
    amp *= 0.5; f *= 2.03;
  }
  return s;
}

// ---- terrain height functions (props3d.js, verbatim) ----
export function valleyH(x: f64, z: f64): f64 {
  const ridge = Math.max(0.0, -8.0 - z) * 0.28
    + (fbm(x * 0.08 + 5.0, z * 0.08, 3) - 0.5) * 1.2
    * Math.max(0.0, Math.min(1.0, (-6.0 - z) / 6.0));
  const roll = (fbm(x * 0.15 + 11.0, z * 0.15 + 3.0, 3) - 0.5) * 0.6;
  const river = -1.1 * Math.exp(-((x + 3.2 - Math.sin(z * 0.35) * 0.8) / 1.6) * ((x + 3.2 - Math.sin(z * 0.35) * 0.8) / 1.6));
  const road = 0.9 * Math.max(0.0, Math.min(1.0, (x - 1.0) / 3.0))
    * Math.max(0.0, Math.min(1.0, (2.0 - z) / 8.0));
  return ridge + roll + river + road;
}
export function beachH(x: f64, z: f64): f64 {
  return -0.05 + 0.25 * Math.max(0.0, Math.min(1.0, (z + 1.0) / 9.0))
    + (fbm(x * 0.2 + 3.0, z * 0.2, 2) - 0.5) * 0.1;
}
// Ridge: peaks passed flat (3 peaks x [cx, height, width]).
export function ridgeH(x: f64, z: f64,
  p0x: f64, p0h: f64, p0w: f64,
  p1x: f64, p1h: f64, p1w: f64,
  p2x: f64, p2h: f64, p2w: f64): f64 {
  const zf = Math.max(0.0, Math.min(1.0, (-8.0 - z) / 6.0));
  const d0 = (x - p0x) / p0w, d1 = (x - p1x) / p1w, d2 = (x - p2x) / p2w;
  const base = (p0h * Math.exp(-(d0 * d0)) + p1h * Math.exp(-(d1 * d1)) + p2h * Math.exp(-(d2 * d2))) * zf;
  const rough = (fbm(x * 0.12 + 7.0, z * 0.12, 3) - 0.5) * 1.5 * zf;
  return Math.max(0.0, base + rough);
}
export function oceanH(x: f64, z: f64, t: f64): f64 {
  return 0.22 * Math.sin(x * 0.45 + t * 1.1)
    + 0.14 * Math.sin((x + z) * 0.8 + t * 1.7)
    + 0.1 * Math.sin(z * 0.6 - t * 0.9);
}

// ---- heightfield emitters (mesh3d.js heightfield, same vertex order) ----
// kind: 0 = ridge (peaks flat), 1 = valley, 2 = beach, 3 = ocean (t).
// Grid heights are computed once into a scratch grid, then quads are
// emitted [a, b, c, e] exactly like the JS version.
// Grid heights are computed once into a fixed scratch grid (81x31 max =
// the ridge field), then quads are emitted [a, b, c, e] exactly like the
// JS version. A fixed buffer (not a per-call allocation): with the stub
// runtime, per-call `new` would bump-allocate ~20 KB per frame and never
// free it over a 930-frame render.
const GRID_CAP: i32 = 8192;
const grid = new Float64Array(GRID_CAP);
function emitHeightfield(cx: f64, cz: f64, w: f64, d: f64, nx: i32, nz: i32,
  kind: i32, t: f64,
  p0x: f64, p0h: f64, p0w: f64,
  p1x: f64, p1h: f64, p1w: f64,
  p2x: f64, p2h: f64, p2w: f64): i32 {
  reset();
  const x0 = cx - w / 2.0, z0 = cz - d / 2.0;
  const gw = nx + 1, gh = nz + 1;
  for (let j: i32 = 0; j < gh; j++) {
    for (let i: i32 = 0; i < gw; i++) {
      const x = x0 + (w * <f64>i) / <f64>nx;
      const z = z0 + (d * <f64>j) / <f64>nz;
      let h: f64;
      if (kind == 0) h = ridgeH(x, z, p0x, p0h, p0w, p1x, p1h, p1w, p2x, p2h, p2w);
      else if (kind == 1) h = valleyH(x, z);
      else if (kind == 2) h = beachH(x, z);
      else h = oceanH(x, z, t);
      grid[j * gw + i] = h;
    }
  }
  // Quad loop order matches the JS version exactly (i outer, j inner):
  // face order feeds drawMesh's painter sort tie-breaking, so the WASM
  // path must emit faces in the same sequence as the JS path.
  for (let i: i32 = 0; i < nx; i++) {
    for (let j: i32 = 0; j < nz; j++) {
      const xA = x0 + (w * <f64>i) / <f64>nx, zA = z0 + (d * <f64>j) / <f64>nz;
      const xC = x0 + (w * <f64>(i + 1)) / <f64>nx, zC = z0 + (d * <f64>(j + 1)) / <f64>nz;
      pushVert(xA, grid[j * gw + i], zA);
      pushVert(xA, grid[(j + 1) * gw + i], zC);
      pushVert(xC, grid[(j + 1) * gw + (i + 1)], zC);
      pushVert(xC, grid[j * gw + (i + 1)], zA);
      pushFace(4);
    }
  }
  return cp;
}
export function heightfieldRidge(cx: f64, cz: f64, w: f64, d: f64, nx: i32, nz: i32,
  p0x: f64, p0h: f64, p0w: f64,
  p1x: f64, p1h: f64, p1w: f64,
  p2x: f64, p2h: f64, p2w: f64): i32 {
  return emitHeightfield(cx, cz, w, d, nx, nz, 0, 0.0, p0x, p0h, p0w, p1x, p1h, p1w, p2x, p2h, p2w);
}
export function heightfieldValley(cx: f64, cz: f64, w: f64, d: f64, nx: i32, nz: i32): i32 {
  return emitHeightfield(cx, cz, w, d, nx, nz, 1, 0.0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
}
export function heightfieldBeach(cx: f64, cz: f64, w: f64, d: f64, nx: i32, nz: i32): i32 {
  return emitHeightfield(cx, cz, w, d, nx, nz, 2, 0.0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
}
export function heightfieldOcean(cx: f64, cz: f64, w: f64, d: f64, nx: i32, nz: i32, t: f64): i32 {
  return emitHeightfield(cx, cz, w, d, nx, nz, 3, t, 0, 0, 0, 0, 0, 0, 0, 0, 0);
}

// ---- primitive emitters (mesh3d.js, same winding) ----
// Lathe: profile is a flat f64 array [rx, rz, y, rx, rz, y, ...] written by
// JS into the verts buffer first via profilePtr/profileLen — instead we
// take the profile through a second scratch region: JS calls
// setProfile(ptr) after copying the numbers into WASM memory.
const prof = new Float64Array(64 * 3);
export function profilePtr(): usize { return prof.dataStart; }
export function lathe(cx: f64, cy: f64, cz: f64, profLen: i32, seg: i32, ph0: f64, ph1: f64): i32 {
  reset();
  const n = seg;
  for (let i: i32 = 0; i < profLen - 1; i++) {
    for (let j: i32 = 0; j < n; j++) {
      // a=pt(i,j) b=pt(i,j+1) c=pt(i+1,j+1) d=pt(i+1,j); face [a,b,c,d]
      for (let k: i32 = 0; k < 4; k++) {
        const ii = k == 0 || k == 1 ? i : i + 1;
        const jj = k == 0 || k == 3 ? j : j + 1;
        const ph = ph0 + (ph1 - ph0) * (<f64>jj / <f64>n);
        const pr = prof[ii * 3];
        const pr1 = prof[ii * 3 + 1];
        const pr2 = prof[ii * 3 + 2];
        pushVert(cx + pr * Math.sin(ph), cy + pr2, cz + pr1 * Math.cos(ph));
      }
      pushFace(4);
    }
  }
  return cp;
}
export function sphere(cx: f64, cy: f64, cz: f64,
  rx: f64, ry: f64, rz: f64,
  nLon: i32, nLat: i32,
  th0: f64, th1: f64, ph0: f64, ph1: f64): i32 {
  reset();
  for (let i: i32 = 0; i < nLat; i++) {
    for (let j: i32 = 0; j < nLon; j++) {
      // pt(i,j) inline, 4 corners a,b,c,d
      const thA = th0 + (th1 - th0) * (<f64>i / <f64>nLat);
      const thC = th0 + (th1 - th0) * (<f64>(i + 1) / <f64>nLat);
      const phA = ph0 + (ph1 - ph0) * (<f64>j / <f64>nLon);
      const phB = ph0 + (ph1 - ph0) * (<f64>(j + 1) / <f64>nLon);
      const ax = cx + rx * Math.sin(thA) * Math.sin(phA);
      const ay = cy + ry * Math.cos(thA);
      const az = cz + rz * Math.sin(thA) * Math.cos(phA);
      const bx = cx + rx * Math.sin(thA) * Math.sin(phB);
      const by = cy + ry * Math.cos(thA);
      const bz = cz + rz * Math.sin(thA) * Math.cos(phB);
      const cx2 = cx + rx * Math.sin(thC) * Math.sin(phB);
      const cy2 = cy + ry * Math.cos(thC);
      const cz2 = cz + rz * Math.sin(thC) * Math.cos(phB);
      const dx = cx + rx * Math.sin(thC) * Math.sin(phA);
      const dy = cy + ry * Math.cos(thC);
      const dz = cz + rz * Math.sin(thC) * Math.cos(phA);
      const top = i == 0 && th0 == 0.0;
      const bot = i == nLat - 1 && th1 == Math.PI;
      if (top) {
        pushVert(ax, ay, az); pushVert(dx, dy, dz); pushVert(cx2, cy2, cz2); pushFace(3);
      } else if (bot) {
        pushVert(ax, ay, az); pushVert(cx2, cy2, cz2); pushVert(bx, by, bz); pushFace(3);
      } else {
        pushVert(ax, ay, az); pushVert(dx, dy, dz); pushVert(cx2, cy2, cz2); pushVert(bx, by, bz); pushFace(4);
      }
    }
  }
  return cp;
}
// Cylinder: caps = 1 to emit caps (JS: o.caps !== false && !partial).
export function cyl(cx: f64, cy: f64, cz: f64, r0: f64, r1: f64, h: f64,
  n: i32, ph0: f64, ph1: f64, caps: i32): i32 {
  reset();
  const partial = ph1 - ph0 < Math.PI * 2.0 - 1e-6;
  for (let j: i32 = 0; j < n; j++) {
    const pha = ph0 + (ph1 - ph0) * (<f64>j / <f64>n);
    const phb = ph0 + (ph1 - ph0) * (<f64>(j + 1) / <f64>n);
    pushVert(cx + r0 * Math.sin(pha), cy - h / 2.0, cz + r0 * Math.cos(pha));
    pushVert(cx + r0 * Math.sin(phb), cy - h / 2.0, cz + r0 * Math.cos(phb));
    pushVert(cx + r1 * Math.sin(phb), cy + h / 2.0, cz + r1 * Math.cos(phb));
    pushVert(cx + r1 * Math.sin(pha), cy + h / 2.0, cz + r1 * Math.cos(pha));
    pushFace(4);
  }
  if (caps == 1 && !partial) {
    if (r0 > 0.0) {
      // bot cap, reversed order
      for (let j: i32 = n - 1; j >= 0; j--) {
        const ph = ph0 + (ph1 - ph0) * (<f64>j / <f64>n);
        pushVert(cx + r0 * Math.sin(ph), cy - h / 2.0, cz + r0 * Math.cos(ph));
      }
      pushFace(n);
    }
    if (r1 > 0.0) {
      for (let j: i32 = 0; j < n; j++) {
        const ph = ph0 + (ph1 - ph0) * (<f64>j / <f64>n);
        pushVert(cx + r1 * Math.sin(ph), cy + h / 2.0, cz + r1 * Math.cos(ph));
      }
      pushFace(n);
    }
  }
  return cp;
}
// Torus: plane 0 = xy, 1 = yz, 2 = xz.
export function torus(cx: f64, cy: f64, cz: f64, R: f64, r: f64,
  nA: i32, nT: i32, a0: f64, a1: f64, plane: i32): i32 {
  reset();
  for (let i: i32 = 0; i < nA; i++) {
    for (let j: i32 = 0; j < nT; j++) {
      for (let k: i32 = 0; k < 4; k++) {
        const ii = k == 0 || k == 3 ? i : i + 1;
        const jj = k == 0 || k == 1 ? j : j + 1;
        const a = a0 + (a1 - a0) * (<f64>ii / <f64>nA);
        const t = (<f64>jj / <f64>nT) * Math.PI * 2.0;
        const c0 = Math.cos(a), c1 = Math.sin(a);
        const ct = Math.cos(t), st = Math.sin(t);
        if (plane == 0) pushVert(cx + (R + r * ct) * c0, cy + (R + r * ct) * c1, cz + r * st);
        else if (plane == 1) pushVert(cx + r * st, cy + (R + r * ct) * c1, cz + (R + r * ct) * c0);
        else pushVert(cx + (R + r * ct) * c0, cy + r * st, cz + (R + r * ct) * c1);
      }
      pushFace(4);
    }
  }
  return cp;
}
// Disc: single n-gon. plane 0 = xz, 1 = xy.
export function disc(cx: f64, cy: f64, cz: f64, r: f64, n: i32, plane: i32): i32 {
  reset();
  for (let j: i32 = 0; j < n; j++) {
    const a = (<f64>j / <f64>n) * Math.PI * 2.0;
    if (plane == 0) pushVert(cx + r * Math.sin(a), cy, cz + r * Math.cos(a));
    else pushVert(cx - r * Math.sin(a), cy + r * Math.cos(a), cz);
  }
  pushFace(n);
  return cp;
}
// Box: 6 faces, centre already added (no rotation — JS falls back when
// o.tf/o.s is set). Order matches JS box().
export function box(cx: f64, cy: f64, cz: f64, sx: f64, sy: f64, sz: f64): i32 {
  reset();
  const x0 = cx - sx / 2.0, x1 = cx + sx / 2.0;
  const y0 = cy - sy / 2.0, y1 = cy + sy / 2.0;
  const z0 = cz - sz / 2.0, z1 = cz + sz / 2.0;
  // F order from JS: front, back, left, right, top, bottom
  pushVert(x0, y0, z1); pushVert(x1, y0, z1); pushVert(x1, y1, z1); pushVert(x0, y1, z1); pushFace(4);
  pushVert(x1, y0, z0); pushVert(x0, y0, z0); pushVert(x0, y1, z0); pushVert(x1, y1, z0); pushFace(4);
  pushVert(x0, y0, z0); pushVert(x0, y0, z1); pushVert(x0, y1, z1); pushVert(x0, y1, z0); pushFace(4);
  pushVert(x1, y0, z1); pushVert(x1, y0, z0); pushVert(x1, y1, z0); pushVert(x1, y1, z1); pushFace(4);
  pushVert(x0, y1, z1); pushVert(x1, y1, z1); pushVert(x1, y1, z0); pushVert(x0, y1, z0); pushFace(4);
  pushVert(x0, y0, z0); pushVert(x1, y0, z0); pushVert(x1, y0, z1); pushVert(x0, y0, z1); pushFace(4);
  return cp;
}
// Frustum: centre [cx, 0, cz0]; bottom w0×d0 at y0, top w1×d1 at y1.
export function frustum(cx: f64, y0: f64, y1: f64, w0: f64, w1: f64, d0: f64, d1: f64, cz0: f64): i32 {
  reset();
  const zc = cz0;
  // B = a(w0,d0,y0), T = a(w1,d1,y1); a(w,d,y) = [[-w/2,y,-d/2],[w/2,y,-d/2],[w/2,y,d/2],[-w/2,y,d/2]]
  const b0x = cx - w0 / 2.0, b1x = cx + w0 / 2.0, b0z = zc - d0 / 2.0, b1z = zc + d0 / 2.0;
  const t0x = cx - w1 / 2.0, t1x = cx + w1 / 2.0, t0z = zc - d1 / 2.0, t1z = zc + d1 / 2.0;
  // F = [[T0,T3,T2,T1],[B1,B2,B3,B0],[B0,B3,T3,T0],[B1,T1,T2,B2],[B3,B2,T2,T3],[B0,T0,T1,B1]]
  pushVert(t0x, y1, t0z); pushVert(t0x, y1, t1z); pushVert(t1x, y1, t1z); pushVert(t1x, y1, t0z); pushFace(4);
  pushVert(b1x, y0, b0z); pushVert(b1x, y0, b1z); pushVert(b0x, y0, b1z); pushVert(b0x, y0, b0z); pushFace(4);
  pushVert(b0x, y0, b0z); pushVert(b0x, y0, b1z); pushVert(t0x, y1, t1z); pushVert(t0x, y1, t0z); pushFace(4);
  pushVert(b1x, y0, b0z); pushVert(t1x, y1, t0z); pushVert(t1x, y1, t1z); pushVert(b1x, y0, b1z); pushFace(4);
  pushVert(b0x, y0, b1z); pushVert(b1x, y0, b1z); pushVert(t1x, y1, t1z); pushVert(t0x, y1, t1z); pushFace(4);
  pushVert(b0x, y0, b0z); pushVert(t0x, y1, t0z); pushVert(t1x, y1, t0z); pushVert(b1x, y0, b0z); pushFace(4);
  return cp;
}
// Wedge (roof): 5 faces, no transform.
export function wedge(cx: f64, cy: f64, cz: f64, sx: f64, sy: f64, sz: f64): i32 {
  reset();
  const x0 = cx - sx / 2.0, x1 = cx + sx / 2.0;
  const z0 = cz - sz / 2.0, z1 = cz + sz / 2.0;
  const y0 = cy - sy / 2.0, y1 = cy + sy / 2.0;
  pushVert(x0, y0, z0); pushVert(x1, y0, z0); pushVert(x1, y0, z1); pushVert(x0, y0, z1); pushFace(4);
  pushVert(x0, y0, z0); pushVert(x0, y0, z1); pushVert(cx, y1, z1); pushVert(cx, y1, z0); pushFace(4);
  pushVert(x1, y0, z1); pushVert(x1, y0, z0); pushVert(cx, y1, z0); pushVert(cx, y1, z1); pushFace(4);
  pushVert(x0, y0, z0); pushVert(cx, y1, z0); pushVert(x1, y0, z0); pushFace(3);
  pushVert(x1, y0, z1); pushVert(cx, y1, z1); pushVert(x0, y0, z1); pushFace(3);
  return cp;
}
