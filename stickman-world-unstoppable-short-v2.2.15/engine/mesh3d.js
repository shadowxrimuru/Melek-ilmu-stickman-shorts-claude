// 3D mesh kit (v1.10): real 3D geometry on top of fallback/r3d.mjs View.
// A Mesh is a list of flat faces {p: [[x,y,z]...], col, ink, lw, alpha, dbl}.
// Faces are built in local space, transformed with rotation matrices, and
// drawn with a painter's algorithm (backface cull + far-to-near sort + toon
// shade + ink via View.poly). Normals are computed from the transformed
// vertices at draw time, so non-uniform scaling never breaks shading.
// Units are metres; character space: origin at the feet, +Y up, +Z forward.
import { INK, mulC } from '../fallback/r3d.mjs';

// WASM mesh generation (v1.16, opt-in experiment): the Node driver sets
// the loaded wrapper module via setWasmMeshgen(); until then (and in the
// browser, where the wrapper is never imported) every method below runs
// the original JS code. The WASM path only replaces VERTEX computation —
// face construction (Mesh.add with col + options) stays in JS, so face
// objects are identical either way. See engine/wasm/meshgen.mjs.
let wasmMesh = null;
export const setWasmMeshgen = (mod) => { wasmMesh = mod; };
const wasmOn = () => wasmMesh && wasmMesh.useWasm();

const D2R = Math.PI / 180;
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

// Rotation matrix from Euler angles (degrees), order R = Ry * Rx * Rz.
export const eulerMat = (rx = 0, ry = 0, rz = 0) => {
  const ax = rx * D2R, ay = ry * D2R, az = rz * D2R;
  const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay), cz = Math.cos(az), sz = Math.sin(az);
  const Rx = [[1, 0, 0], [0, cx, -sx], [0, sx, cx]], Ry = [[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]], Rz = [[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]];
  const mul = (A, B) => A.map((row) => B[0].map((_, j) => row[0] * B[0][j] + row[1] * B[1][j] + row[2] * B[2][j]));
  return mul(Ry, mul(Rx, Rz));
};
export const matVec = (M, p) => [M[0][0] * p[0] + M[0][1] * p[1] + M[0][2] * p[2], M[1][0] * p[0] + M[1][1] * p[1] + M[1][2] * p[2], M[2][0] * p[0] + M[2][1] * p[1] + M[2][2] * p[2]];
// Rotation that maps +Y onto the unit direction d (for limbs).
export const rotYto = (d) => {
  const y = norm(d), a = [0, 1, 0], ax = norm(cross(a, y)), c = clamp(dot(a, y), -1, 1);
  if (Math.hypot(...ax) < 1e-6) return c < 0 ? [[-1, 0, 0], [0, -1, 0], [0, 0, 1]] : [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  const s = Math.sqrt(1 - c * c), K = [[0, -ax[2], ax[1]], [ax[2], 0, -ax[0]], [-ax[1], ax[0], 0]];
  const I = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  return I.map((row, i) => row.map((v, j) => v + s * K[i][j] + (1 - c) * (K[i][0] * K[0][j] + K[i][1] * K[1][j] + K[i][2] * K[2][j])));
};
const xformPt = (p, M, t, s = [1, 1, 1]) => { const q = matVec(M, [p[0] * s[0], p[1] * s[1], p[2] * s[2]]); return [q[0] + t[0], q[1] + t[1], q[2] + t[2]]; };

export class Mesh {
  constructor() { this.faces = []; }
  add(pts, col, o = {}) {
    if (!pts.every((p) => p.every((v) => typeof v === 'number' && Number.isFinite(v)))) { console.warn('Mesh.add: skipped a face with a non-finite vertex (check the caller\'s arguments)', JSON.stringify(pts)); return this; }
    // bias (v1.10.2, hair-slit fix): a per-face nudge to the painter's sort
    // key, in metres. 0 by default; a negative bias draws the face later
    // (as if nearer). Used by thin outer shells (hair, hijab, cap) that sit
    // ~0.02 outside the skin sphere: see drawMesh.
    this.faces.push({ p: pts, col, ink: o.ink, lw: o.lw ?? 3, alpha: o.alpha ?? 1, dbl: !!o.dbl, shade: o.shade !== false, bias: o.bias ?? 0 }); return this;
  }
  merge(m) { if (m) this.faces.push(...m.faces); return this; }
  // Transform every point in place: rotation matrix M, translation t, scale s.
  xform(M, t = [0, 0, 0], s = [1, 1, 1]) { for (const f of this.faces) f.p = f.p.map((p) => xformPt(p, M, t, s)); return this; }
  // Place the mesh in the world: yaw (deg, about Y), rx/rz (deg), position p, scale s.
  place(o = {}) { const M = eulerMat(o.rx || 0, o.yaw || 0, o.rz || 0); const s = typeof o.s === 'number' ? [o.s, o.s, o.s] : (o.s || [1, 1, 1]); return this.xform(M, o.p || [0, 0, 0], s); }
  // ---- primitives (local coords, centre c, then optional rotation o.tf={rx,ry,rz} about c) ----
  _tf(pts, c, o = {}) { if (!o.tf && !o.s) return pts.map((p) => [p[0] + c[0], p[1] + c[1], p[2] + c[2]]); const M = eulerMat((o.tf || {}).rx || 0, (o.tf || {}).ry || 0, (o.tf || {}).rz || 0); const s = o.s || [1, 1, 1]; return pts.map((p) => xformPt(p, M, c, s)); }
  _q(a, b, c, d, col, o) { return this.add([a, b, c, d], col, o); }
  box(cx, cy, cz, sx, sy, sz, col, o = {}) {
    // WASM path (v1.16): only when no rotation/scale transform is set —
    // the WASM emitter generates the centred box; _tf stays in JS.
    if (wasmOn() && !o.tf && !o.s) {
      for (const pts of wasmMesh.wasmBox(cx, cy, cz, sx, sy, sz)) this.add(pts, col, o);
      return this;
    }
    const x0 = -sx / 2, x1 = sx / 2, y0 = -sy / 2, y1 = sy / 2, z0 = -sz / 2, z1 = sz / 2, c = [cx, cy, cz];
    const P = (x, y, z) => [x, y, z];
    const F = [[P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)], [P(x1, y0, z0), P(x0, y0, z0), P(x0, y1, z0), P(x1, y1, z0)],
      [P(x0, y0, z0), P(x0, y0, z1), P(x0, y1, z1), P(x0, y1, z0)], [P(x1, y0, z1), P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1)],
      [P(x0, y1, z1), P(x1, y1, z1), P(x1, y1, z0), P(x0, y1, z0)], [P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1), P(x0, y0, z1)]];
    F.forEach((f) => this.add(this._tf(f, c, o), col, o)); return this;
  }
  // Truncated pyramid: bottom rect w0×d0 at y0, top rect w1×d1 at y1 (torso, dress, skirt, robe).
  frustum(cx, y0, y1, w0, w1, d0, d1, col, o = {}) {
    if (wasmOn() && !o.tf && !o.s) {
      for (const pts of wasmMesh.wasmFrustum(cx, y0, y1, w0, w1, d0, d1, o.cz || 0)) this.add(pts, col, o);
      return this;
    }
    const c = [cx, 0, o.cz || 0], a = (w, d, y) => [[-w / 2, y, -d / 2], [w / 2, y, -d / 2], [w / 2, y, d / 2], [-w / 2, y, d / 2]];
    const B = a(w0, d0, y0), T = a(w1, d1, y1);
    // Winding (v1.10.2 fix): every face was wound INWARD (dot with the
    // geometric outward normal = -1.00), so the torso/dress/skirt rendered
    // inside-out with upside-down shading, like the sphere. Reversing
    // each face's vertex order makes the normals point outward.
    const F = [[T[0], T[3], T[2], T[1]], [B[1], B[2], B[3], B[0]],
      [B[0], B[3], T[3], T[0]], [B[1], T[1], T[2], B[2]], [B[3], B[2], T[2], T[3]], [B[0], T[0], T[1], B[1]]];
    F.forEach((f) => this.add(this._tf(f, c, o), col, o)); return this;
  }
  // Sphere / ellipsoid. o.seg=[lon,lat]; o.r=[rx,ry,rz]; o.th=[theta0,theta1] (0=top pole..PI), o.ph=[phi0,phi1] (rad, 0=+Z, toward +X).
  sphere(cx, cy, cz, r, col, o = {}) {
    if (wasmOn()) {
      for (const pts of wasmMesh.wasmSphere(cx, cy, cz, r, o)) this.add(pts, col, o);
      return this;
    }
    const [nLon, nLat] = o.seg || [12, 8], R = o.r || [r, r, r], th0 = (o.th || [0, Math.PI])[0], th1 = (o.th || [0, Math.PI])[1], ph0 = (o.ph || [0, Math.PI * 2])[0], ph1 = (o.ph || [0, Math.PI * 2])[1];
    const pt = (i, j) => { const th = th0 + (th1 - th0) * (i / nLat), ph = ph0 + (ph1 - ph0) * (j / nLon); return [cx + R[0] * Math.sin(th) * Math.sin(ph), cy + R[1] * Math.cos(th), cz + R[2] * Math.sin(th) * Math.cos(ph)]; };
    for (let i = 0; i < nLat; i++) for (let j = 0; j < nLon; j++) {
      const a = pt(i, j), b = pt(i, j + 1), c = pt(i + 1, j + 1), d = pt(i + 1, j);
      const top = i === 0 && th0 === 0, bot = i === nLat - 1 && th1 === Math.PI;
      // Winding (v1.10.2 fix): the vertex order [a,b,c,d] gave INWARD
      // normals (dot with the geometric outward normal = -1.00 for every
      // face), so drawMesh culled the FRONT faces and drew the BACK faces
      // with inward normals — every sphere rendered inside-out and the
      // shading came out upside-down (top dark, bottom bright). Reversing
      // the order makes the normals point outward, so the front faces are
      // drawn and lit correctly (bright toward the light, up-left).
      if (top) this.add([a, d, c], col, o); else if (bot) this.add([a, c, b], col, o); else this.add([a, d, c, b], col, o);
    }
    return this;
  }
  // Vertical cylinder (Y axis), bottom radius r0, top r1 (0 = cone). o.caps (default true), o.seg, o.ph (partial range), o.tf.
  cyl(cx, cy, cz, r0, r1, h, col, o = {}) {
    if (wasmOn()) {
      for (const pts of wasmMesh.wasmCyl(cx, cy, cz, r0, r1, h, o)) this.add(pts, col, o);
      return this;
    }
    const n = o.seg || 12, ph0 = (o.ph || [0, Math.PI * 2])[0], ph1 = (o.ph || [0, Math.PI * 2])[1], partial = ph1 - ph0 < Math.PI * 2 - 1e-6;
    const pt = (r, y, j) => { const ph = ph0 + (ph1 - ph0) * (j / n); return [cx + r * Math.sin(ph), y, cz + r * Math.cos(ph)]; };
    for (let j = 0; j < n; j++) this.add([pt(r0, cy - h / 2, j), pt(r0, cy - h / 2, j + 1), pt(r1, cy + h / 2, j + 1), pt(r1, cy + h / 2, j)], col, o);
    if (o.caps !== false && !partial) {
      const bot = [], top = []; for (let j = 0; j < n; j++) { bot.push(pt(r0, cy - h / 2, j)); top.push(pt(r1, cy + h / 2, j)); }
      if (r0 > 0) this.add(bot.reverse(), col, o); if (r1 > 0) this.add(top, col, o);
    }
    return this;
  }
  cone(cx, cy, cz, r, h, col, o = {}) { return this.cyl(cx, cy, cz, r, 0, h, col, o); }
  capsule(cx, cy, cz, r, len, col, o = {}) {
    this.cyl(cx, cy, cz, r, r, len, col, { ...o, caps: false });
    this.sphere(cx, cy + len / 2, cz, r, col, { ...o, th: [0, Math.PI / 2] });
    this.sphere(cx, cy - len / 2, cz, r, col, { ...o, th: [Math.PI / 2, Math.PI] });
    return this;
  }
  // Torus. o.plane 'xy' (ring facing +Z, for face features) or 'xz' (ring around Y, for headband/necklace). o.arc=[a0,a1] partial.
  torus(cx, cy, cz, R, r, col, o = {}) {
    if (wasmOn()) {
      for (const pts of wasmMesh.wasmTorus(cx, cy, cz, R, r, o)) this.add(pts, col, o);
      return this;
    }
    const [nA, nT] = o.seg || [18, 6], a0 = (o.arc || [0, Math.PI * 2])[0], a1 = (o.arc || [0, Math.PI * 2])[1], plane = o.plane || 'xy';
    const pt = (i, j) => { const a = a0 + (a1 - a0) * (i / nA), t = (j / nT) * Math.PI * 2; const c = [Math.cos(a), Math.sin(a)];
      if (plane === 'xy') return [cx + (R + r * Math.cos(t)) * c[0], cy + (R + r * Math.cos(t)) * c[1], cz + r * Math.sin(t)];
      if (plane === 'yz') return [cx + r * Math.sin(t), cy + (R + r * Math.cos(t)) * c[1], cz + (R + r * Math.cos(t)) * c[0]];
      return [cx + (R + r * Math.cos(t)) * c[0], cy + r * Math.sin(t), cz + (R + r * Math.cos(t)) * c[1]]; };
    for (let i = 0; i < nA; i++) for (let j = 0; j < nT; j++) this.add([pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)], col, o);
    return this;
  }
  // Cylinder between two points (limbs, stems, rails). o.joint: sphere radius at both ends.
  limb(p0, p1, r, col, o = {}) {
    const d = sub(p1, p0), len = Math.hypot(...d) || 1e-6, M = rotYto(d), mid = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, (p0[2] + p1[2]) / 2];
    const tmp = new Mesh().cyl(0, 0, 0, r, r, len, col, { ...o, caps: false });
    tmp.xform(M, mid); this.merge(tmp);
    if (o.joint) { this.sphere(p0[0], p0[1], p0[2], o.joint, col, o); this.sphere(p1[0], p1[1], p1[2], o.joint, col, o); }
    return this;
  }
  // Triangular prism (roof): ridge along Z at the top, base sx×sz.
  wedge(cx, cy, cz, sx, sy, sz, col, o = {}) {
    if (wasmOn()) {
      for (const pts of wasmMesh.wasmWedge(cx, cy, cz, sx, sy, sz)) this.add(pts, col, o);
      return this;
    }
    const x0 = cx - sx / 2, x1 = cx + sx / 2, z0 = cz - sz / 2, z1 = cz + sz / 2, y0 = cy - sy / 2, y1 = cy + sy / 2;
    const F = [[[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]],
      // Winding (v1.10.2 fix): the two slopes and the two end triangles
      // were wound INWARD (dot with outward = -0.71 / -0.95), so the roof
      // rendered inside-out; only the bottom face was correct. Reversing
      // those four faces makes their normals point outward.
      [[x0, y0, z0], [x0, y0, z1], [cx, y1, z1], [cx, y1, z0]],
      [[x1, y0, z1], [x1, y0, z0], [cx, y1, z0], [cx, y1, z1]],
      [[x0, y0, z0], [cx, y1, z0], [x1, y0, z0]], [[x1, y0, z1], [cx, y1, z1], [x0, y0, z1]]];
    F.forEach((f) => this.add(f, col, o)); return this;
  }
  disc(cx, cy, cz, r, col, o = {}) {
    if (wasmOn()) {
      for (const pts of wasmMesh.wasmDisc(cx, cy, cz, r, o)) this.add(pts, col, o);
      return this;
    }
    const n = o.seg || 12, plane = o.plane || 'xz', pts = [];
    // xy discs face +Z (toward the viewer): the points must run counter-
    // clockwise seen from +Z, so the winding is -sin(a) — the old +sin(a)
    // gave a -Z normal and backface-culling hid the clock face and the
    // moon craters entirely (found on the v1.10.1 prop sheet, 27 Nov).
    for (let j = 0; j < n; j++) { const a = (j / n) * Math.PI * 2; pts.push(plane === 'xz' ? [cx + r * Math.sin(a), cy, cz + r * Math.cos(a)] : [cx - r * Math.sin(a), cy + r * Math.cos(a), cz]); }
    this.add(pts, col, o); return this;
  }
  // Surface of revolution about Y (v1.11): profile = [[rx, rz, y], ...]
  // bottom -> top, elliptical cross-section (rx = half-width, rz = half-
  // depth). Used for the smooth human torso (chest/waist/hip), hair and
  // hijab drapes, dress/robe flares — all the shapes the old frustum made
  // boxy. Winding matches cyl (bottom ring -> top ring, [a,b,c,d]); the
  // smooth per-vertex normals in drawMesh make gentle profile changes read
  // as one continuous curved surface, while a sharp profile corner (dihedral
  // >= 75 deg) keeps a crisp edge. Keep radii > 0 (use 0.001, never 0) so
  // no ring degenerates into a zero-area fan.
  lathe(cx, cy, cz, profile, col, o = {}) {
    if (wasmOn()) {
      for (const pts of wasmMesh.wasmLathe(cx, cy, cz, profile, o.seg || 16, (o.ph || [0, Math.PI * 2])[0], (o.ph || [0, Math.PI * 2])[1])) this.add(pts, col, o);
      return this;
    }
    const n = o.seg || 16, ph0 = (o.ph || [0, Math.PI * 2])[0], ph1 = (o.ph || [0, Math.PI * 2])[1];
    const pt = (i, j) => { const ph = ph0 + (ph1 - ph0) * (j / n), pr = profile[i]; return [cx + pr[0] * Math.sin(ph), cy + pr[2], cz + pr[1] * Math.cos(ph)]; };
    for (let i = 0; i < profile.length - 1; i++) for (let j = 0; j < n; j++) {
      const a = pt(i, j), b = pt(i, j + 1), c = pt(i + 1, j + 1), d = pt(i + 1, j);
      this.add([a, b, c, d], col, o);
    }
    return this;
  }
  // Grid terrain surface over XZ (v1.11): y = hfn(x, z), deterministic.
  // col is a single colour, or o.colFn(x, z, h) picks a colour per quad
  // (grass / rock / snow by height and slope). Winding [p00, p01, p11, p10]
  // faces +Y. Shared grid vertices + smooth normals make rolling ground
  // read as continuous curves; a ridge crest steeper than the 75 deg crease
  // threshold stays crisp. nx/nz are cell counts — keep them modest (a
  // 48x20 field is ~1000 faces) or the frame render slows down a lot.
  heightfield(cx, cz, w, d, nx, nz, hfn, col, o = {}) {
    // WASM path (v1.16): only when the caller names a known height
    // function via o.wasmKind (set by props3d.js) — the WASM module has the
    // four terrain heights built in. Colour selection still runs in JS
    // (colFn closures cannot cross into WASM), on the WASM heights.
    if (wasmOn() && o.wasmKind) {
      const wk = o.wasmKind;
      const faces = wk === 'ridge' ? wasmMesh.wasmHeightfieldRidge(cx, cz, w, d, nx, nz, o.wasmPeaks)
        : wk === 'valley' ? wasmMesh.wasmHeightfieldValley(cx, cz, w, d, nx, nz)
        : wk === 'beach' ? wasmMesh.wasmHeightfieldBeach(cx, cz, w, d, nx, nz)
        : wasmMesh.wasmHeightfieldOcean(cx, cz, w, d, nx, nz, o.wasmT || 0);
      for (const [a, b, c, e] of faces) {
        const colHere = o.colFn ? o.colFn((a[0] + c[0]) / 2, (a[2] + c[2]) / 2, (a[1] + c[1]) / 2) : col;
        this.add([a, b, c, e], colHere, o);
      }
      return this;
    }
    const x0 = cx - w / 2, z0 = cz - d / 2;
    const pt = (i, j) => { const x = x0 + (w * i) / nx, z = z0 + (d * j) / nz; return [x, hfn(x, z), z]; };
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const a = pt(i, j), b = pt(i, j + 1), c = pt(i + 1, j + 1), e = pt(i + 1, j);
      const colHere = o.colFn ? o.colFn((a[0] + c[0]) / 2, (a[2] + c[2]) / 2, (a[1] + c[1]) / 2) : col;
      this.add([a, b, c, e], colHere, o);
    }
    return this;
  }
}

const faceNormal = (p) => { const u = sub(p[1], p[0]), v = sub(p[2], p[0]); return norm(cross(u, v)); };
const centroid = (p) => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length, p.reduce((s, q) => s + q[2], 0) / p.length];

// Ink rule (v1.10.1 fix): a mesh edge gets ink only if it is a silhouette edge
// (the neighbouring face is backface-culled) or a hard crease (the dihedral
// angle between the two face normals is sharper than CREASE_DEG). The smooth
// facet joints of a curved surface (sphere / cylinder / cone) get NO ink —
// stroking every polygon edge made every curved surface read as wireframe
// (heads like globes, clouds like wire balls). o.crease (deg) overrides.
const CREASE_DEG = 75;
// v1.11: normalise -0 — Math.sin(2π) is -2.4e-16, so the sphere's ph seam
// produced "-0.00000" on one side and "0.00000" on the other, the seam
// vertices never merged, and the edge was inked as a silhouette: a dark
// line down the centre of every face and hijab cap since v1.10.
const keyOf = (p) => p.map((v) => (Math.abs(v) < 5e-6 ? 0 : v).toFixed(5)).join(',');
const edgeKey = (a, b) => { const ka = keyOf(a), kb = keyOf(b); return ka < kb ? ka + '|' + kb : kb + '|' + ka; };

/** Draw a mesh: backface-cull (unless face.dbl), sort far-to-near (opaque first, then alpha), toon shade + silhouette/crease ink. */
export const drawMesh = (v, g, mesh, o = {}) => {
  const creaseCos = Math.cos(((o.crease ?? CREASE_DEG) * Math.PI) / 180);
  // View data for every face (culled faces included — a culled neighbour is
  // what makes an edge a silhouette). n is the camera-facing normal.
  const info = mesh.faces.map((f, i) => {
    if (f.p.length < 3) return null;
    const n = faceNormal(f.p), c = centroid(f.p), d = dot(n, sub(v.pos, c));
    return { i, f, n: d < 0 ? [-n[0], -n[1], -n[2]] : n, c, depth: v.depth(c), vis: f.dbl || d > 0 };
  });
  // Edge map: each undirected edge -> the faces sharing it.
  const edges = new Map();
  for (const it of info) {
    if (!it) continue;
    const p = it.f.p;
    for (let k = 0; k < p.length; k++) {
      const key = edgeKey(p[k], p[(k + 1) % p.length]);
      let list = edges.get(key);
      if (!list) { list = []; edges.set(key, list); }
      list.push(it.i);
    }
  }
  const items = info.filter((it) => it && it.vis);
  // Sort key = centroid depth + per-face bias (v1.10.2, hair-slit fix).
  // Painter's sort by centroid depth alone misorders thin nested shells:
  // the hair dome sits only 0.015 outside the skin sphere, and near a quad
  // seam the dome quad's centroid can sit FARTHER than the skin quad's
  // centroid underneath it — so the skin was painted OVER the hair along
  // the seam and left 1-7 px tan slits through the black hair in the orbit
  // close-up (proved: forcing the hair to draw last removed the slits).
  // A -0.02 bias on shell faces makes the shell always draw after the skin
  // it covers (the gap it must overcome is < 0.005). The bias is far
  // smaller than the real gaps to neighbouring objects (hat brim ~0.1 in
  // front of the hair, back panel ~0.06 behind it), so no other ordering
  // flips. Faces without a bias behave exactly as before.
  items.sort((a, b) => ((b.f.alpha < 1) - (a.f.alpha < 1)) || ((b.depth + (b.f.bias || 0)) - (a.depth + (a.f.bias || 0))));
  // Smooth per-vertex normals (v1.10.2): for each vertex, average the normals
  // of the visible faces sharing it — but only across edges softer than the
  // crease threshold, so a sphere gets a smooth radial normal per vertex
  // (solid, facet-free shading) while a box, a frustum torso or a mountain
  // ridge (dihedral >= 75 deg) keeps its flat faces crisp. smoothN[i][k] is
  // the camera-facing smooth normal of vertex k of face i.
  const vmap = new Map();
  for (const it of info) {
    if (!it || !it.vis) continue;
    const p = it.f.p;
    for (let k = 0; k < p.length; k++) {
      const key = keyOf(p[k]);
      let list = vmap.get(key);
      if (!list) { list = []; vmap.set(key, list); }
      list.push(it.i);
    }
  }
  const smoothN = info.map((it) => {
    if (!it) return null;
    return it.f.p.map((p) => {
      const adj = vmap.get(keyOf(p)) || [];
      let nx = 0, ny = 0, nz = 0;
      for (const j of adj) {
        const nb = info[j];
        if (!nb || !nb.vis) continue;
        if (dot(it.n, nb.n) < creaseCos) continue; // hard edge: no smoothing across it
        nx += nb.n[0]; ny += nb.n[1]; nz += nb.n[2];
      }
      const n = norm([nx, ny, nz]);
      return dot(n, it.n) < 0 ? [-n[0], -n[1], -n[2]] : n;
    });
  });
  // Screen-space light direction (v1.10.2, second fix): the projection of
  // the 3D light vector onto the screen, one direction for the whole mesh.
  // The per-face gradient axis was the problem: every face ramped along its
  // OWN darkest->brightest diagonal, so the shading direction kinked at
  // every face boundary and the brightness sawtoothed along shared edges
  // (measured: 18-level steps on a bare test sphere). With ONE shared
  // direction D, the shading field is continuous across faces — no kinks,
  // no sawtooth — and each face's gradient reproduces the exact smooth
  // shade at every one of its vertices.
  const Lr = v.light[0] * v.r[0] + v.light[1] * v.r[1] + v.light[2] * v.r[2];
  const Lu = v.light[0] * v.u[0] + v.light[1] * v.u[1] + v.light[2] * v.u[2];
  const Dl = Math.hypot(Lr, Lu) || 1, D = [Lr / Dl, -Lu / Dl]; // screen y is down
  // Seam stroke (v1.10.2 fix): canvas antialiases each polygon edge
  // independently, so a hairline of background shows through between
  // adjacent faces — on dark surfaces (hair) it reads as a light grid
  // (measured: 1px lines of ~25% sky over the dark brown). Stroking every
  // face with its own fill colour (1px, centred on the edge) covers the
  // gap; the stroke colour matches the neighbour's edge colour, so it is
  // invisible everywhere except in the gap it is meant to close.
  // No seam stroke on translucent faces (alpha < 1): the overlapping
  // strokes would double the opacity along every edge and draw a dark
  // grid across the blush (found on the f700 close-up, 27 Nov).
  const solid = (col, seam = true) => (gg) => { gg.fillStyle = col; gg.fill(); if (seam) { gg.strokeStyle = col; gg.lineWidth = 1; gg.lineJoin = 'round'; gg.stroke(); } };
  for (const it of items) {
    const seam = it.f.alpha >= 1;
    // Fill: flat colour when shade is off (clouds) or the face is flat;
    // otherwise a Gouraud-style gradient interpolated from the per-vertex
    // smooth normals. Flat per-face shading is what made every sphere read
    // as a faceted globe — one colour per quad = a visible facet grid, and
    // the hard toon steps cut band lines across the face.
    let fill = solid(it.f.col, seam);
    if (it.f.shade !== false) {
      const ks = smoothN[it.i].map((n) => v.shadeK(n));
      const kMin = Math.min(...ks), kMax = Math.max(...ks);
      // Fallback colour: the AVERAGE smooth-normal shade, not the flat
      // face-normal shade — near a silhouette the face normal can point
      // far from the smooth normals, and the flat shade rendered one face
      // much darker than its neighbours (a dark spot on the test sphere).
      const kAvg = ks.reduce((a, b) => a + b, 0) / ks.length;
      if (kMax - kMin < 0.01) fill = solid(mulC(it.f.col, kAvg), seam);
      else {
        const s2 = it.f.p.map((p) => { const c = v.cam(p); return v.scr([c[0], c[1], Math.max(c[2], v.near)]); });
        // Project each vertex onto the shared light direction D; the
        // gradient is a function of that projection only, so neighbouring
        // faces agree exactly at their shared vertices (same u, same k)
        // and ramp the same way along the shared edge.
        const us = s2.map((s) => s[0] * D[0] + s[1] * D[1]);
        const uMin = Math.min(...us), uMax = Math.max(...us);
        if (uMax - uMin < 2) fill = solid(mulC(it.f.col, kAvg), seam);
        else {
          const stops = ks.map((k, j) => [(us[j] - uMin) / (uMax - uMin), mulC(it.f.col, k)])
            .sort((a, b) => a[0] - b[0])
            // Two vertices at (nearly) the same u but different k would
            // force a near-vertical step inside the gradient — that is
            // shade varying across D, which a gradient along D cannot
            // represent; keep one stop so the ramp stays smooth.
            .filter((s, j, arr) => j === 0 || s[0] - arr[j - 1][0] > 0.02);
          if (stops.length < 2) fill = solid(mulC(it.f.col, kAvg), seam);
          else {
            const gr = g.createLinearGradient(D[0] * uMin, D[1] * uMin, D[0] * uMax, D[1] * uMax);
            stops.forEach(([t, col]) => gr.addColorStop(t, col));
            fill = (gg) => { gg.fillStyle = gr; gg.fill(); if (seam) { gg.strokeStyle = gr; gg.lineWidth = 1; gg.lineJoin = 'round'; gg.stroke(); } };
          }
        }
      }
    }
    if (it.f.alpha < 1) { g.save(); g.globalAlpha = it.f.alpha; v.poly(g, it.f.p, fill, { ink: false }); g.restore(); }
    else v.poly(g, it.f.p, fill, { ink: false });
    // Ink right after the fill, in painter order: a nearer face drawn later
    // covers the ink of a farther face where it is occluded.
    if (it.f.ink === false || !(it.f.lw > 0)) continue;
    const lw = it.f.lw ?? 4, col = typeof it.f.ink === 'string' ? it.f.ink : INK;
    const p = it.f.p;
    for (let k = 0; k < p.length; k++) {
      const a = p[k], b = p[(k + 1) % p.length];
      const adj = edges.get(edgeKey(a, b)) || [];
      let ink = adj.length <= 1; // boundary edge (no neighbour face)
      if (!ink) for (const j of adj) {
        if (j === it.i) continue;
        const nb = info[j];
        if (!nb || !nb.vis || dot(it.n, nb.n) < creaseCos) { ink = true; break; }
      }
      if (ink) v.line(g, a, b, lw, col);
    }
  }
};

/** Two-bone IK in the plane containing hip->foot with the knee pushed toward bendDir (unit, roughly forward).
 *  Returns the knee point. L1/L2 are thigh/shin lengths. */
export const ikKnee = (hip, foot, L1, L2, bendDir) => {
  const dir = sub(foot, hip), d = clamp(Math.hypot(...dir), Math.abs(L1 - L2) + 0.01, L1 + L2 - 0.01), u = norm(dir);
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  let perp = sub(bendDir, [u[0] * dot(bendDir, u), u[1] * dot(bendDir, u), u[2] * dot(bendDir, u)]);
  if (Math.hypot(...perp) < 1e-4) perp = [0, 0, 1]; perp = norm(perp);
  return [hip[0] + u[0] * a + perp[0] * h, hip[1] + u[1] * a + perp[1] * h, hip[2] + u[2] * a + perp[2] * h];
};
