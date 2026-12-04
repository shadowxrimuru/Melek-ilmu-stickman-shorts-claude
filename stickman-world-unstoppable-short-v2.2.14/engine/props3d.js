// 3D props (v1.10): every ILL kind from engine/illustrate.js rebuilt as a real
// 3D mesh — same catalogue, same colours, same identity, only the form is 3D.
// Local space: origin at the object's base centre, +Y up, +Z toward the
// viewer (the front). Sizes are real-world metres (a desk is 0.75 m tall, a
// tree ~2.5 m, an apple ~0.09 m). prop3D(kind, o) returns a Mesh; o.color
// overrides the main colour, o.seed varies deterministic details.
// The 2D drawThing cards stay as legacy (deprecated); new stories use
// thing3d() in fallback/kit.mjs, which calls prop3D.
import { Mesh, eulerMat } from './mesh3d.js';
import { mixC } from '../fallback/r3d.mjs';

// Smoothstep blend (0..1) — hard colour thresholds cut visible seams and
// stepped bands across terrain (v1.11 fix: the ridge's dhdx > 0 cut a
// vertical seam at every crest, the valley's fbm > 0.55 cut flat patches).
const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// Cone pointing along a direction in the XY plane: cyl/cone ignore o.tf, so
// build the cone in a temp mesh and rotate it (rz deg maps +Y to the ray).
const coneDir = (m, p, rzDeg, r, h, col, o = {}) => { const t = new Mesh(); t.cone(0, 0, 0, r, h, col, o); t.xform(eulerMat(0, 0, rzDeg), p); m.merge(t); };

const INK = '#17121a';
const shade = (h, k) => { const n = parseInt(h.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; return '#' + [r * k, g * k, b * k].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join(''); };
const rnd = (seed) => { let a = (Math.floor(seed * 9973) + 1) >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// ---------------------------------------------------------------- fruit
const P = {};
P.apple = (m, o) => { const c = o.color || '#d8342f';
  m.sphere(0, 0.055, 0, 0.05, c, { r: [0.05, 0.048, 0.05], seg: [12, 8], lw: 2 });
  m.limb([0, 0.10, 0], [0.008, 0.135, 0], 0.006, '#5a3a1e', {});
  m.sphere(0.035, 0.125, 0, 0.022, '#4f9a3a', { r: [0.035, 0.012, 0.02], seg: [8, 5], lw: 1 });
};
P.banana = (m, o) => { const c = o.color || '#f3d23a';
  // a curved banana: three limb segments, thicker in the middle
  const pts = [[-0.09, 0.03, 0], [-0.04, 0.055, 0], [0.03, 0.06, 0], [0.09, 0.035, 0]];
  for (let i = 0; i < 3; i++) m.limb(pts[i], pts[i + 1], 0.021, c, { joint: 0 });
  m.sphere(-0.09, 0.03, 0, 0.02, '#6b4a2a', { seg: [7, 5], lw: 1 });
  m.sphere(0.09, 0.035, 0, 0.014, '#4a3320', { seg: [7, 5], lw: 1 });
};
P.orange = (m, o) => { const c = o.color || '#f08a24';
  m.sphere(0, 0.055, 0, 0.055, c, { seg: [12, 8], lw: 2 });
  m.sphere(0, 0.115, 0, 0.012, '#6a8a2a', { seg: [6, 4], lw: 1 });
  m.sphere(0.03, 0.115, 0, 0.018, '#4f9a3a', { r: [0.028, 0.01, 0.016], seg: [8, 5], lw: 1 });
};
P.strawberry = (m, o) => { const c = o.color || '#d9303b';
  m.sphere(0, 0.07, 0, 0.05, c, { r: [0.05, 0.068, 0.05], seg: [12, 8], lw: 2 });
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; m.sphere(Math.cos(a) * 0.028, 0.135, Math.sin(a) * 0.028, 0.012, '#3f9a45', { r: [0.03, 0.01, 0.014], seg: [6, 4], lw: 1 }); }
  m.limb([0, 0.135, 0], [0, 0.16, 0], 0.005, '#4a7a2a', {});
  for (let i = 0; i < 6; i++) { const a = i * 1.1, r = rnd(o.seed || 2); m.sphere(Math.cos(a) * 0.03, 0.04 + r() * 0.05, Math.sin(a) * 0.03, 0.004, '#f2d77a', { seg: [5, 4], lw: 0 }); }
};
P.watermelon = (m, o) => { const c = o.color || '#ea3f50';
  m.sphere(0, 0.10, 0, 0.16, '#2f8f3a', { r: [0.17, 0.10, 0.16], seg: [14, 8], lw: 3 }); // half melon, rind up
  m.sphere(0, 0.105, 0, 0.14, '#e8f0b8', { r: [0.145, 0.085, 0.135], seg: [14, 8], lw: 0 });
  m.sphere(0, 0.11, 0, 0.125, c, { r: [0.125, 0.07, 0.115], seg: [14, 8], lw: 0 });
  const r = rnd(o.seed || 3); for (let i = 0; i < 7; i++) m.sphere((r() - 0.5) * 0.16, 0.15, (r() - 0.5) * 0.14, 0.008, '#1d1416', { r: [0.006, 0.01, 0.006], seg: [5, 4], lw: 0 });
};
P.grapes = (m, o) => { const c = o.color || '#7b3fa0';
  const rows = [[3, 0.10], [4, 0.075], [3, 0.05], [2, 0.025]];
  rows.forEach(([n, y], ri) => { for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 0.045; m.sphere(x, y, 0, 0.024, shade(c, 1 + (ri % 2) * 0.06), { seg: [8, 6], lw: 1 }); } });
  m.limb([0, 0.10, 0], [0.01, 0.15, 0], 0.006, '#5a3a1e', {});
  m.sphere(0.03, 0.145, 0, 0.02, '#4f9a3a', { r: [0.03, 0.01, 0.018], seg: [8, 5], lw: 1 });
};
P.pineapple = (m, o) => { const c = o.color || '#e8a824';
  m.sphere(0, 0.13, 0, 0.11, c, { r: [0.085, 0.115, 0.085], seg: [12, 9], lw: 2 });
  for (let i = 0; i < 7; i++) { const a = -0.9 + i * 0.3; m.limb([0, 0.24, 0], [Math.sin(a) * 0.09, 0.24 + Math.cos(a) * 0.09, 0], 0.012, i % 2 ? '#3f8a3a' : '#4fa045', {}); }
};
P.pear = (m, o) => { const c = o.color || '#b8cc3a';
  m.sphere(0, 0.05, 0, 0.05, c, { r: [0.05, 0.045, 0.05], seg: [12, 8], lw: 2 });
  m.sphere(0, 0.105, 0, 0.038, c, { r: [0.038, 0.045, 0.038], seg: [12, 8], lw: 2 });
  m.limb([0, 0.145, 0], [0.005, 0.17, 0], 0.005, '#5a3a1e', {});
};

// ---------------------------------------------------------------- objects
P.book = (m, o) => { const c = o.color || '#b8323a';
  m.box(0, 0.015, 0, 0.20, 0.03, 0.15, '#f4ecd8', { lw: 2 }); // pages
  m.box(0, 0.032, 0, 0.21, 0.012, 0.16, c, { lw: 2 });       // cover
  m.box(-0.095, 0.032, 0, 0.02, 0.014, 0.16, shade(c, 0.6), { lw: 1 }); // spine
  m.box(0.03, 0.04, 0.081, 0.09, 0.002, 0.001, '#e8c874', { lw: 1 });   // title plate (front face)
};
P.mug = (m, o) => { const c = o.color || '#e8e2d4';
  m.cyl(0, 0.06, 0, 0.055, 0.05, 0.12, c, { seg: [14], lw: 2 });
  m.disc(0, 0.118, 0, 0.048, '#5a3a22', { lw: 2 }); // coffee
  m.torus(0.055, 0.06, 0, 0.032, 0.009, c, { plane: 'yz', seg: [10, 5], lw: 2 }); // handle
};
P.key = (m, o) => { const c = o.color || '#e0b030';
  m.torus(-0.07, 0.02, 0, 0.028, 0.009, c, { seg: [12, 5], lw: 2 });
  m.limb([-0.045, 0.02, 0], [0.09, 0.02, 0], 0.011, c, {});
  m.box(0.075, 0.005, 0, 0.012, 0.03, 0.012, c, { lw: 1 });
  m.box(0.095, 0.01, 0, 0.012, 0.02, 0.012, c, { lw: 1 });
};
P.clock = (m, o) => { const c = o.color || '#c9962c';
  m.sphere(0, 0.125, 0, 0.125, c, { r: [0.125, 0.125, 0.02], seg: [18, 12], lw: 2 }); // flat body, face toward +Z
  m.disc(0, 0.125, 0.03, 0.108, '#f6efdc', { plane: 'xy', lw: 2 }); // face, 0.01 proud of the body
  const t = o.time || [10, 10], ha = (((t[0] % 12) + t[1] / 60) * 30 - 90) * Math.PI / 180, ma = (t[1] * 6 - 90) * Math.PI / 180;
  m.limb([0, 0.125, 0.035], [Math.cos(ha) * 0.05, 0.125 + Math.sin(ha) * 0.05, 0.035], 0.006, '#2a2024', {});
  m.limb([0, 0.125, 0.035], [Math.cos(ma) * 0.075, 0.125 + Math.sin(ma) * 0.075, 0.035], 0.004, '#2a2024', {});
  m.sphere(0, 0.125, 0.037, 0.008, '#b02a2a', { seg: [6, 4], lw: 1 });
  m.box(0, 0.005, 0, 0.05, 0.01, 0.04, '#2a2024', { lw: 1 }); // little stand
};
P.coin = (m, o) => { const c = o.color || '#e8b92c';
  m.cyl(0, 0.008, 0, 0.05, 0.05, 0.016, c, { seg: [16], lw: 2 });
  m.cyl(0, 0.008, 0, 0.038, 0.038, 0.018, shade(c, 0.94), { seg: [16], lw: 1 });
};
P.bottle = (m, o) => { const c = o.color || '#3f9a6a';
  m.cyl(0, 0.11, 0, 0.055, 0.055, 0.22, c, { seg: [14], lw: 2 });
  m.cyl(0, 0.25, 0, 0.028, 0.045, 0.08, c, { seg: [12], lw: 2 });
  m.cyl(0, 0.30, 0, 0.03, 0.03, 0.03, '#b07a3c', { seg: [10], lw: 2 });
  m.box(0, 0.10, 0.062, 0.07, 0.07, 0.004, '#f1e8d0', { lw: 1 }); // label, proud of the glass
};
P.lightbulb = (m, o) => { const c = o.on === false ? '#cfd8dc' : '#fff1a8';
  m.sphere(0, 0.11, 0, 0.055, c, { seg: [12, 8], lw: 2 });
  m.cyl(0, 0.035, 0, 0.028, 0.024, 0.05, '#aeb4ba', { seg: [10], lw: 2 });
  m.cyl(0, 0.008, 0, 0.02, 0.02, 0.016, '#555a60', { seg: [10], lw: 2 });
};
P.chest = (m, o) => { const c = o.color || '#8a5a2e';
  m.box(0, 0.14, 0, 0.55, 0.28, 0.35, c, { lw: 3 });
  m.sphere(0, 0.28, 0, 0.17, shade(c, 1.08), { r: [0.275, 0.12, 0.175], th: [0, Math.PI / 2], seg: [14, 5], lw: 3 });
  m.box(-0.18, 0.16, 0.176, 0.035, 0.26, 0.008, '#b8bfc6', { lw: 2 });
  m.box(0.18, 0.16, 0.176, 0.035, 0.26, 0.008, '#b8bfc6', { lw: 2 });
  m.box(0, 0.22, 0.178, 0.07, 0.07, 0.01, '#e0b030', { lw: 2 });
};

// ---------------------------------------------------------------- scenery
P.tree = (m, o) => { const leaf = o.color || '#4f9a3a';
  // Lathe trunk (v1.11): gentle taper + root flare, not a straight pipe.
  m.lathe(0, 0, 0, [[0.20, 0.20, 0], [0.16, 0.16, 0.5], [0.13, 0.13, 1.1], [0.11, 0.11, 1.6]], '#7a5230', { seg: 12, lw: 2 });
  [[0, 1.55, 0, 0.62], [-0.45, 1.25, 0.1, 0.45], [0.45, 1.25, -0.1, 0.45], [0, 1.95, 0, 0.42], [0.35, 1.6, 0.25, 0.36], [-0.35, 1.6, -0.25, 0.36]].forEach(([x, y, z, r]) =>
    m.sphere(x, y, z, r, leaf, { seg: [24, 16], lw: 2 })); // one colour for the whole canopy (v1.11 fix: a slightly different shade per ball read as flat polygonal patches) + finer tessellation
};
P.pine = (m, o) => { const c = o.color || '#2f7a4a';
  m.cyl(0, 0.25, 0, 0.07, 0.07, 0.5, '#6a4428', { seg: [8], lw: 2 });
  [[0.55, 0.62], [1.05, 0.52], [1.55, 0.42], [2.0, 0.32]].forEach(([y, r], i) =>
    m.cone(0, y, 0, r, 0.85, shade(c, 1 + i * 0.04), { seg: [10], lw: 2 }));
  if (o.snow) m.cone(0, 2.05, 0, 0.30, 0.4, '#f4f8fc', { seg: [10], lw: 1 });
};
P.cloud = (m, o) => { const c = o.color || '#ffffff';
  // Flat white (shade: false): toon bands would turn the lower faces grey.
  // The clump shape comes from the overlapping balls' silhouettes.
  [[-0.5, 0.05, 0, 0.28], [0, 0.15, 0, 0.36], [0.5, 0.05, 0, 0.3], [0.25, -0.05, 0.1, 0.26], [-0.25, -0.05, -0.1, 0.26]].forEach(([x, y, z, r]) =>
    m.sphere(x, y, z, r, c, { seg: [16, 10], lw: 1, shade: false })); // finer silhouette (v1.10.2)
};
// A 4-sided pyramid with a different colour per side face, so the two front
// slopes shade differently and read as 3D (a single-colour cone read as one
// flat grey-blue triangle). cols: [frontLeft, frontRight, backLeft, backRight]
// (the camera looks at +Z, so p1 (+Z) is the front).
const pyr = (m, cx, cy, cz, r, h, cols) => {
  const apex = [cx, cy + h / 2, cz], y0 = cy - h / 2;
  const p = [[cx + r, y0, cz], [cx, y0, cz + r], [cx - r, y0, cz], [cx, y0, cz - r]];
  [[1, 0, cols[1]], [2, 1, cols[0]], [3, 2, cols[2]], [0, 3, cols[3]]].forEach(([i, j, col]) => m.add([apex, p[i], p[j]], col, { lw: 3 }));
  m.add([p[0], p[1], p[2], p[3]], cols[2], { lw: 1 }); // base (at ground level)
  return m;
};
P.mountain = (m, o) => { const c = o.color || '#7a8aa0';
  const slopes = [shade(c, 1.25), shade(c, 0.72), shade(c, 0.6), shade(c, 0.55)];
  pyr(m, -0.5, 0.7, 0, 0.9, 1.4, slopes);
  pyr(m, 0.55, 0.95, 0, 1.1, 1.9, slopes);
  // snow caps: same slope as the mountain, apex a touch above the peak, base
  // only ~0.03 wider than the mountain at that height (wider reads as a
  // separate white pyramid behind the peak)
  pyr(m, 0.55, 1.80, 0, 0.175, 0.30, ['#f6f9fc', '#f6f9fc', '#f6f9fc', '#f6f9fc']);
  pyr(m, -0.5, 1.32, 0, 0.155, 0.24, ['#f6f9fc', '#f6f9fc', '#f6f9fc', '#f6f9fc']);
};
// ---------------------------------------------------------------- living terrain (v1.11)
// Deterministic value noise — the same (x, z) always gives the same height,
// so the story and the prop share one terrain function (characters walk ON
// the terrain, they do not float above it or sink into it).
const vhash = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
const vnoise = (x, z) => {
  const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
  const a = vhash(xi, zi), b = vhash(xi + 1, zi), c = vhash(xi, zi + 1), d = vhash(xi + 1, zi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const fbm = (x, z, oct = 3) => { let s = 0, amp = 0.5, f = 1; for (let i = 0; i < oct; i++) { s += amp * vnoise(x * f, z * f); amp *= 0.5; f *= 2.03; } return s; };

// The demo valley (exported: the story places characters with it). A ridge
// rises at the back (z < -8), the ground rolls gently in the middle, a
// river channel cuts the left, a road hill climbs on the right.
export const valleyH = (x, z) => {
  const ridge = Math.max(0, (-8 - z)) * 0.28 + (fbm(x * 0.08 + 5, z * 0.08, 3) - 0.5) * 1.2 * Math.max(0, Math.min(1, (-6 - z) / 6));
  const roll = (fbm(x * 0.15 + 11, z * 0.15 + 3, 3) - 0.5) * 0.6;
  const river = -1.1 * Math.exp(-Math.pow((x + 3.2 - Math.sin(z * 0.35) * 0.8) / 1.6, 2));
  const road = 0.9 * Math.max(0, Math.min(1, (x - 1) / 3)) * Math.max(0, Math.min(1, (2 - z) / 8));
  return ridge + roll + river + road;
};
// The beach (exported): sand slopes gently down to the sea at z = -1.
export const beachH = (x, z) => -0.05 + 0.25 * Math.max(0, Math.min(1, (z + 1) / 9)) + (fbm(x * 0.2 + 3, z * 0.2, 2) - 0.5) * 0.1; // gentle slope (0.4 hid walkers' legs behind the foreground berm)
// The road path through the valley (exported): from the foreground up the
// right hill. Characters walk along it; the road ribbon uses the same path.
export const roadPath = (s) => [1.2 + s * 3.2 + Math.sin(s * Math.PI) * 0.8, 8 - s * 14];
// A ribbon of quads along a centreline — river water, road surface, dirt
// path. pts: [[x, z], ...]; yFn(x, z) gives the height; w = half-width.
const ribbon = (m, pts, w, col, o = {}) => {
  const yFn = o.yFn || (() => 0);
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, z0] = pts[i], [x1, z1] = pts[i + 1];
    const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz) || 1, nx = -dz / L * w, nz = dx / L * w;
    const y0 = yFn(x0, z0), y1 = yFn(x1, z1);
    m.add([[x0 + nx, y0, z0 + nz], [x1 + nx, y1, z1 + nz], [x1 - nx, y1, z1 - nz], [x0 - nx, y0, z0 - nz]], col, { lw: o.lw ?? 2, shade: o.shade });
  }
  return m;
};
// Ridge mountains (v1.11): NOT triangles — a heightfield with three peaks,
// a rolling ridge line and fbm roughness, snow by height, rock mid-slope,
// grass at the foot. The old `mountain` (pyramid) stays for compatibility.
// o.peaks = [[cx, height, width], ...] (default: tall centre peak with two
// lower shoulders and a DEEP dip between them, so the range reads as several
// peaks, not one smooth hill); o.snowH = snow-line height; o.cz/o.w/o.d =
// field centre/size. The two slopes blend over a band of dhdx — the old
// hard `dhdx > 0` cut a perfectly vertical seam at every crest (v1.11 fix).
P.ridge = (m, o) => {
  const peaks = o.peaks || [[-5.5, 5, 2.2], [0, 8, 2.5], [5.5, 4.5, 2.2]];
  const snowH = o.snowH ?? 5.5, cz = o.cz ?? -13, w = o.w ?? 36, d = o.d ?? 14;
  const H = (x, z) => {
    const zf = Math.max(0, Math.min(1, (-8 - z) / 6)); // 0 at z=-8, 1 at z=-14
    const peak = ([cx, h, pw]) => h * Math.exp(-Math.pow((x - cx) / pw, 2));
    const base = peaks.reduce((s, p) => s + peak(p), 0) * zf;
    // Narrow peaks (width ~2.2) with valleys ~1.7–4.6 below the peaks, so
    // three peaks read inside the narrow portrait frame (v1.11 fix 4 — the
    // old widths 4–4.5 overlapped into one dome: the valley was only 0.66
    // below the side peaks, and at ±9 they were out of frame anyway).
    // Roughness kept small (±0.75) so it wavers the skyline without
    // filling the valleys back in.
    const rough = (fbm(x * 0.12 + 7, z * 0.12, 3) - 0.5) * 1.5 * zf;
    return Math.max(0, base + rough);
  };
  m.heightfield(0, cz, w, d, 80, 30, H, '#5da244', {
    // Snow line is wavy (fbm), not a straight height cut — the reference
    // cap has a dripping edge. The two slopes shade differently (light from
    // the left): the slope direction comes from the peaks' derivative, so
    // the lit slope is lighter and the shaded slope darker, like the
    // reference's two-tone mountain. One rock colour per slope — a second
    // rock shade chosen by fbm read as a checkerboard.
    colFn: (x, z, h) => {
      const zf = Math.max(0, Math.min(1, (-8 - z) / 6));
      const dPeak = ([cx, hh, pw]) => hh * Math.exp(-Math.pow((x - cx) / pw, 2)) * (-2 * (x - cx) / (pw * pw)) * zf;
      const dhdx = peaks.reduce((s, p) => s + dPeak(p), 0);
      // blend the lit/shaded slopes over a band of dhdx, with fbm jitter
      // so the boundary wavers instead of running straight down the crest
      const s = sstep(-0.25, 0.25, dhdx + (fbm(x * 0.3 + 2, z * 0.3, 2) - 0.5) * 0.5);
      const snow = sstep(snowH - 0.6, snowH + 0.6, h + (fbm(x * 0.2 + 4, z * 0.2, 2) - 0.5) * 2.2);
      const rock = mixC('#6a5f56', '#9a8f84', s);
      const grass = mixC('#5da244', '#6a9a4a', sstep(0.9, 1.5, h));
      const ground = mixC(grass, rock, sstep(2.6, 3.6, h));
      return mixC(ground, mixC('#e8f0f8', '#ffffff', s), snow);
    }, lw: 1,
    // WASM (v1.16): the ridge height function is built into the WASM
    // module — these hints let Mesh.heightfield delegate to it when WASM
    // is enabled. The JS path ignores them.
    wasmKind: 'ridge', wasmPeaks: peaks,
  });
};
// The valley floor: rolling ground (not a flat plane), with the river
// channel and the road hill baked in — same function the story walks on.
P.valley = (m, o) => {
  m.heightfield(0, -4, 30, 24, 48, 32, valleyH, '#69a844', {
    // all colour bands blend (v1.11 fix): the old hard thresholds cut
    // flat rectangular patches across the valley floor
    colFn: (x, z, h) => {
      const ch = Math.exp(-Math.pow((x + 3.2 - Math.sin(z * 0.35) * 0.8) / 1.6, 2));
      const grass = mixC('#69a844', '#5d9a3e', sstep(0.5, 0.6, fbm(x * 0.25 + 9, z * 0.25, 2)));
      const banked = mixC(grass, '#8a7a5a', sstep(0.45, 0.65, ch)); // river banks: bare earth at the water's edge
      return mixC(banked, '#7ab04a', sstep(1.0, 1.4, h));
    }, lw: 1,
    wasmKind: 'valley', // WASM (v1.16) — see ridge above
  });
};
// The river: a winding water ribbon in the valley channel, with rocks
// poking out and white foam streaks around them (the cheap way to show
// flow: highlights + rocks, per the reference). o.t animates the ripple.
P.river = (m, o) => {
  const t = o.t || 0, pts = [];
  for (let z = -14; z <= 8; z += 1) pts.push([-3.2 + Math.sin(z * 0.35) * 0.8, z]);
  ribbon(m, pts, 0.85, '#3aa8d8', { yFn: (x, z) => -0.55 + 0.04 * Math.sin(z * 1.5 + t * 2) + 0.03 * Math.sin(x * 3 + t * 3), lw: 0 }); // no ink on segment joints — water, not planks
  // foam streaks: thin white ribbons along the water near the rocks
  [[-3.0, -6], [-3.8, 0], [-2.9, 4]].forEach(([x, z], i) => {
    const sub = [];
    for (let k = 0; k <= 3; k++) sub.push([x + Math.sin(z + k) * 0.2, z - 1 + k * 0.7]);
    ribbon(m, sub, 0.12, '#eaf8ff', { yFn: (xx, zz) => -0.50 + 0.04 * Math.sin(zz * 1.5 + t * 2), lw: 0, shade: false });
  });
  // rocks poking out of the water
  [[-3.0, -6, 0.32], [-3.8, 0, 0.26], [-2.9, 4, 0.38]].forEach(([x, z, r]) => {
    const rk = new Mesh(); rk.sphere(0, 0, 0, r, '#7d6a52', { seg: [12, 8], lw: 2 }); rockify(rk, 0.05); rk.xform(eulerMat(0, 0, 0), [x, -0.48, z], [1, 0.7, 1]); m.merge(rk);
  });
};
// The ocean: layered sine waves (animated by o.t), deep blue to turquoise
// by wave height, pale near the shore.
P.ocean = (m, o) => {
  const t = o.t || 0;
  // Reaches z -25 so the far edge sits near the horizon and fades into the
  // sky colour (a hard edge at z -15 read as a flat wall across the frame).
  m.heightfield(0, -13, 30, 24, 48, 30, (x, z) => 0.22 * Math.sin(x * 0.45 + t * 1.1) + 0.14 * Math.sin((x + z) * 0.8 + t * 1.7) + 0.1 * Math.sin(z * 0.6 - t * 0.9), '#2a8fc8', {
    // One base colour: the smooth per-vertex shading makes the waves read
    // (hard height bands read as flat zigzag graphics). Only the shore is
    // paler — shallow water over sand; the far water fades to sky haze.
    // lw: 0 (v1.11 fix 5 round 2) — the far boundary edge of the heightfield
    // was inked and read as a thin dark line across the sky at the horizon;
    // the fade to sky haze already dissolves the edge without the ink.
    colFn: (x, z, h) => z > -3 ? '#5ab8d8' : z < -18 ? '#a8d8e8' : '#2a8fc8', lw: 0,
    wasmKind: 'ocean', wasmT: t, // WASM (v1.16) — see ridge above
  });
};
// The beach sand: a gentle slope down to the sea.
P.beach = (m, o) => {
  m.heightfield(0, 3.5, 30, 9, 40, 12, beachH, '#e8d8a8', {
    colFn: () => '#e8d8a8', lw: 1, // one colour; the shading varies it
    wasmKind: 'beach', // WASM (v1.16) — see ridge above
  });
  // foreground dressing (v1.11 fix): the lower half of the beach frame was
  // empty sand — shells, starfish, pebbles and footprints along the shore.
  // Round 2: the first version's shells/starfish never showed — they sit
  // only 0.02–0.08 above the sand, so the painter's sort (by centroid
  // depth) often drew the sand faces over them. bias -0.02 on every dressing
  // piece forces them to paint on top of the sand, and they sit a touch
  // higher now. Round 2b: they were ALSO out of frame — placed at z 3.4–6.6
  // where a portrait frame from a 7.5 m camera is only ~1.2–2.7 m wide, so
  // every shell sat outside the frame horizontally. Round 2c: the fov is
  // VERTICAL (45° vertical = only ~26° horizontal), so the visible band at
  // z 2–3.5 is just |x| < ~1.0–1.3 — the 2b positions (|x| up to 1.8) were
  // still half out of frame. They now sit at z 1.8–3.4, |x| ≤ 0.9, where
  // the frame is wide enough, just in front of the walkers' path (z 0.5/1.1)
  // so nothing overlaps a character. (The walkers are at z 0.5/1.1, the
  // dressing at z ≥ 1.8, so the bias can never paint a shell over a
  // character.)
  const bh = (x, z) => beachH(x, z);
  [[-0.9, 2.0, '#ff9ab0'], [0.7, 2.4, '#ffffff'], [0.1, 3.0, '#ffb060'], [-0.5, 3.2, '#e8b8d8'], [0.9, 3.0, '#ff9ab0'], [-0.2, 2.6, '#ffffff']].forEach(([x, z, c]) => { // shells
    m.sphere(x, bh(x, z) + 0.045, z, 0.09, c, { r: [0.09, 0.035, 0.07], seg: [10, 5], lw: 2, bias: -0.02 });
    m.sphere(x, bh(x, z) + 0.065, z, 0.05, shade(c, 1.15), { r: [0.05, 0.02, 0.04], seg: [8, 4], lw: 1, bias: -0.02 });
  });
  [[0.5, 2.0], [-0.7, 3.4]].forEach(([x, z]) => { // starfish: centre + 5 arms
    m.sphere(x, bh(x, z) + 0.04, z, 0.05, '#f08a4a', { r: [0.06, 0.02, 0.06], seg: [8, 4], lw: 1, bias: -0.02 });
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; m.sphere(x + Math.cos(a) * 0.09, bh(x, z) + 0.035, z + Math.sin(a) * 0.09, 0.03, '#f08a4a', { r: [0.05, 0.015, 0.025], seg: [6, 4], lw: 1, bias: -0.02 }); }
  });
  [[-0.3, 2.8], [0.8, 3.4], [-0.9, 2.8]].forEach(([x, z]) => m.sphere(x, bh(x, z) + 0.03, z, 0.06, '#8a7a6a', { r: [0.07, 0.03, 0.05], seg: [8, 5], lw: 1, bias: -0.02 })); // pebbles
  // footprints along the walkers' paths (z 0.5 and 1.1, x -2..2)
  for (let x = -1.8; x <= 1.9; x += 0.55) {
    m.disc(x, bh(x, 0.5) + 0.012, 0.5 + (Math.round(x * 10) % 2 ? 0.07 : -0.07), 0.065, '#b89a6a', { plane: 'xz', lw: 0, shade: false });
    m.disc(x + 0.27, bh(x + 0.27, 1.1) + 0.012, 1.1 + (Math.round(x * 10) % 2 ? -0.07 : 0.07), 0.065, '#b89a6a', { plane: 'xz', lw: 0, shade: false });
  }
};
// A curling barrel wave (v1.11): an open torus in the vertical plane — the
// barrel's hollow S-curve — with a darker inner torus for the shadowed
// inside and foam balls along the lip, per the reference.
P.wave = (m, o) => {
  m.torus(0, 0.55, 0, 0.55, 0.20, '#2fa8c8', { plane: 'yz', arc: [Math.PI * 0.15, Math.PI * 1.35], seg: [16, 8], lw: 2 });
  m.torus(0, 0.55, 0, 0.42, 0.14, '#1a6fb0', { plane: 'yz', arc: [Math.PI * 0.25, Math.PI * 1.25], seg: [12, 6], lw: 1 });
  // foam ON the lip (v1.11 fix): balls centred on the tube's outer surface
  // (radius 0.72 from the barrel centre), half-embedded in the tube — the
  // old balls floated in the hollow of the curl like white balloons
  [0.3, 0.45, 0.6, 0.75, 0.9, 1.05].forEach((k, i) => {
    const a = Math.PI * k, rr = 0.72;
    m.sphere(0, 0.55 + rr * Math.sin(a), rr * Math.cos(a), 0.09 + (i % 2) * 0.03, '#ffffff', { seg: [8, 6], lw: 1, shade: false });
  });
  // foam where the wave meets the mound: flattened, half-buried in the mound
  [[0, 0.06, 0.45], [0, 0.04, -0.4], [0, 0.08, 0.1]].forEach(([x, y, z], i) =>
    m.sphere(x, y, z, 0.08 + (i % 2) * 0.02, '#ffffff', { r: [0.12, 0.05, 0.09], seg: [8, 5], lw: 1, shade: false }));
  // base mound the wave breaks on: wide and flat so it reads as a sandbar, not a floating disc
  m.sphere(0, -0.08, 0, 0.7, '#3ab8d8', { r: [1.1, 0.16, 0.8], seg: [16, 8], lw: 2 });
};
// The road climbing the right hill: a dirt ribbon that follows the terrain
// (never one flat plane) + a dashed yellow centre line, per the reference.
P.roadHill = (m, o) => {
  const yFn = o.yFn || valleyH, pts = [];
  for (let s = 0; s <= 1.001; s += 0.05) pts.push(roadPath(s));
  ribbon(m, pts, 0.45, '#8a7a5a', { yFn: (x, z) => yFn(x, z) + 0.03, lw: 0 }); // no ink on segment joints — a dirt path, not planks
  // dashed centre line
  for (let s = 0.03; s < 1; s += 0.09) {
    const [x, z] = roadPath(s), [x2, z2] = roadPath(Math.min(1, s + 0.02));
    const hd = Math.atan2(x2 - x, z2 - z) * 180 / Math.PI;
    m.box(x, yFn(x, z) + 0.05, z, 0.07, 0.015, 0.32, '#f2c230', { tf: { ry: hd }, lw: 0 });
  }
};
// Rice terraces (v1.11): stepped plots climbing the hill, each a flat water
// plot with rice clumps, separated by rounded bunds (half-buried horizontal
// cylinders — the rounded crest IS the path, per the reference). A dirt
// path runs on top of the middle bund.
P.paddyTerrace = (m, o) => {
  const levels = [[0, 0, 7, 3.2], [0.38, -3.4, 6.4, 3.0], [0.76, -6.6, 5.8, 2.8]];
  levels.forEach(([y, z, w, d], li) => {
    m.box(0, y + 0.02, z, w, 0.12, d, '#7a5a3a', { lw: 2 }); // earth bed
    m.box(0, y + 0.09, z, w - 0.8, 0.03, d - 0.8, '#3a7a8a', { lw: 1 }); // water, inset so a mud rim shows (deep teal, not sky blue)
    const cols = ['#58b848', '#7ac858', '#4a9a3a'];
    for (let i = 0; i < 9; i++) {
      const x = -w / 2 + 0.7 + (i % 3) * (w - 1.4) / 2 + ((i * 7) % 3 - 1) * 0.2, zz = z - d / 2 + 0.7 + Math.floor(i / 3) * (d - 1.4) / 2;
      // The clump is built at y=0 — lift it onto this level's water surface.
      const sub = new Mesh(); riceClump(sub, x, zz, 0.35 + (li === 2 ? 0.15 : 0), cols[(i + li) % 3], 5 + i + li * 3);
      sub.xform(eulerMat(0, 0, 0), [0, y + 0.05, 0]); m.merge(sub);
    }
    // bund: rounded ridge at the front edge of the level (half-buried limb)
    m.limb([-w / 2 - 0.2, y + 0.12, z + d / 2], [w / 2 + 0.2, y + 0.12, z + d / 2], 0.17, '#6a9a3a', { joint: 0 });
  });
  // dirt path on top of the middle bund's crest
  ribbon(m, [[-3.2, -1.75], [0, -1.85], [3.2, -1.75]], 0.28, '#c8a878', { yFn: () => 0.38 + 0.12 + 0.17 + 0.02, lw: 1 });
  // foreground: a dirt path leading in from the bottom edge + grass tufts,
  // so the ground in front of the first terrace is not an empty green slab
  ribbon(m, [[0, 8], [0, 5], [0.2, 3], [0, 1.6]], 0.7, '#c8b088', { yFn: () => 0.02, lw: 0 });
  // (the portrait frame is narrow: at z 4 only x ±0.8 is in frame, so the
  // tufts must flank the path, not sit at the sides)
  [[-0.6, 4.5], [0.7, 5.5], [-0.5, 3], [0.6, 3.2], [-0.7, 6.2]].forEach(([tx, tz], i) => {
    const sub = new Mesh(); riceClump(sub, tx, tz, 0.4, '#58b848', 40 + i); m.merge(sub);
  });
};
// A varied forest (v1.11): seeded mix of round trees and pines, different
// sizes — not a row of identical trees.
P.forest = (m, o) => {
  const n = o.n || 8, seed = o.seed || 1, w = o.w || 10, d = o.d || 6;
  for (let i = 0; i < n; i++) {
    const x = (vhash(i * 3.7 + seed, 1) - 0.5) * w, z = (vhash(i * 3.7 + seed, 2) - 0.5) * d, s = 0.7 + vhash(i, seed) * 0.7;
    const sub = new Mesh();
    (vhash(i, seed + 5) > 0.5 ? P.tree : P.pine)(sub, { color: vhash(i, seed + 9) > 0.5 ? '#4f9a3a' : '#3f8a3a' });
    sub.xform(eulerMat(0, vhash(i, seed + 2) * 360, 0), [x, 0, z], [s, s, s]); m.merge(sub);
  }
};
P.house = (m, o) => { const wall = o.color || '#e8d4a8';
  m.box(0, 0.75, 0, 1.3, 1.5, 1.1, wall, { lw: 3 });
  m.wedge(0, 1.85, 0, 1.6, 0.7, 1.3, '#b8503a', { lw: 3 });
  m.box(0.45, 2.15, 0.2, 0.16, 0.5, 0.16, '#a05a40', { lw: 2 }); // chimney
  m.box(0, 0.35, 0.58, 0.28, 0.7, 0.1, '#7a4a2a', { lw: 2 }); // door, 0.08 proud of the wall (painter's sort: a detail below the wall centroid needs the protrusion)
  m.sphere(0.09, 0.35, 0.64, 0.02, '#e0b030', { seg: [6, 4], lw: 1 });
  [-0.4, 0.4].forEach((x) => { m.box(x, 1.0, 0.60, 0.3, 0.3, 0.06, '#bfe3f5', { lw: 2 }); m.box(x, 1.0, 0.64, 0.03, 0.3, 0.02, '#6a4a2a', { lw: 1 }); });
};
P.flower = (m, o) => { const c = o.color || '#e8507a';
  m.limb([0, 0, 0], [0, 0.35, 0], 0.012, '#3f8a3a', {});
  m.sphere(-0.06, 0.2, 0, 0.03, '#4fa045', { r: [0.07, 0.02, 0.03], seg: [8, 5], lw: 1 });
  // petals face the camera (XY plane), arranged in a ring around the centre
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; m.sphere(Math.cos(a) * 0.07, 0.42 + Math.sin(a) * 0.07, 0, 0.035, shade(c, 1 + (i % 2) * 0.08), { r: [0.055, 0.035, 0.015], seg: [8, 5], lw: 1 }); }
  m.sphere(0, 0.42, 0.01, 0.035, '#f2c230', { seg: [8, 6], lw: 1 });
};
// Deterministic per-vertex jitter (same position -> same offset, so shared
// vertices stay watertight): makes a perfect ellipsoid read as a rock.
const jhash = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
const rockify = (m, amt = 0.03) => { for (const f of m.faces) f.p = f.p.map((p) => [p[0] + (jhash(p[0], p[1], p[2]) - 0.5) * amt, p[1] + (jhash(p[1], p[2], p[0]) - 0.5) * amt, p[2] + (jhash(p[2], p[0], p[1]) - 0.5) * amt]); return m; };
P.rock = (m, o) => { const c = o.color || '#7d6a52'; // brown rock, not grey metal
  const t = new Mesh(); t.sphere(0, 0.14, 0, 0.28, c, { r: [0.32, 0.22, 0.26], seg: [16, 10], lw: 2 }); rockify(t, 0.04); m.merge(t);
  if (o.moss) m.sphere(-0.05, 0.32, 0.05, 0.12, '#5a9a3a', { r: [0.14, 0.05, 0.1], seg: [8, 5], lw: 1 });
};
P.mushroom = (m, o) => { const c = o.color || '#d83a34';
  m.cyl(0, 0.12, 0, 0.05, 0.06, 0.24, '#f1e6d0', { seg: [10], lw: 2 });
  m.sphere(0, 0.26, 0, 0.16, c, { r: [0.17, 0.11, 0.17], th: [0, Math.PI / 2], seg: [14, 6], lw: 2 });
  [[-0.08, 0.32], [0.05, 0.35], [0.1, 0.30], [-0.02, 0.28]].forEach(([x, y]) => m.sphere(x, y, 0.13, 0.025, '#fff6e8', { r: [0.025, 0.018, 0.012], seg: [6, 4], lw: 0 }));
};
P.sun = (m, o) => { const c = o.color || '#ffc830';
  m.sphere(0, 0, 0, 0.28, c, { seg: [14, 10], lw: 2 });
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; coneDir(m, [Math.cos(a) * 0.36, Math.sin(a) * 0.36, 0], a * 180 / Math.PI - 90, 0.045, 0.16, '#ffb020', { seg: [4], lw: 1 }); }
};
P.moon = (m, o) => { const c = o.color || '#f4efd0';
  m.sphere(0, 0, 0, 0.24, c, { seg: [14, 10], lw: 2 });
  // craters as flat dark discs hugging the surface (domes read as rocks)
  [[-0.08, 0.06, 0.03], [0.06, -0.08, 0.045], [0.09, 0.1, 0.025]].forEach(([x, y, r]) => { const z = Math.sqrt(Math.max(0.001, 0.24 * 0.24 - x * x - y * y)) + 0.002; m.disc(x, y, z, r, shade(c, 0.82), { plane: 'xy', lw: 0 }); });
};
P.cactus = (m, o) => { const c = o.color || '#4a9a5a';
  m.cyl(0, 0.5, 0, 0.09, 0.09, 1.0, c, { seg: [12], lw: 2 });
  m.sphere(0, 1.0, 0, 0.09, c, { seg: [10, 6], lw: 2 });
  [-1, 1].forEach((s) => { m.limb([s * 0.09, 0.45, 0], [s * 0.22, 0.45, 0], 0.05, c, {}); m.limb([s * 0.22, 0.45, 0], [s * 0.22, 0.75, 0], 0.05, c, {}); m.sphere(s * 0.22, 0.75, 0, 0.05, c, { seg: [8, 5], lw: 2 }); });
  m.sphere(0, 1.06, 0, 0.03, '#f06aa0', { seg: [8, 5], lw: 1 });
};

// ---------------------------------------------------------------- animals (generic quadruped; birds live in bird3D below)
const QUAD = {
  cat: { body: '#c98a4a', belly: '#f0dcc0', ear: 'point', snout: 0.5, tail: 'whip', size: 1, patch: '#f0dcc0', nose: '#e88a90' },
  dog: { body: '#b0743a', belly: '#f0dcc0', ear: 'floppy', snout: 1, tail: 'whip', size: 1.1, patch: '#6a4222', nose: '#2a2024' },
  rabbit: { body: '#cfc6b8', belly: '#f6f2ea', ear: 'long', snout: 0.4, tail: 'ball', size: 0.95, patch: '#f6f2ea', nose: '#e88a90' },
  fox: { body: '#e0762a', belly: '#f6efe2', ear: 'point', snout: 1.3, tail: 'bushy', size: 1.05, patch: '#f6efe2', nose: '#2a2024' },
};
['cat', 'dog', 'rabbit', 'fox'].forEach((kind) => {
  P[kind] = (m, o) => { const q = { ...QUAD[kind], ...(o.colors || {}) }, c = o.color || q.body, s = q.size;
    // body (long axis = X), head at +X, tail at -X
    m.sphere(0, 0.32 * s, 0, 0.2 * s, c, { r: [0.26 * s, 0.17 * s, 0.15 * s], seg: [14, 9], lw: 2 });
    m.sphere(0, 0.26 * s, 0, 0.16 * s, q.belly, { r: [0.2 * s, 0.1 * s, 0.12 * s], seg: [12, 7], lw: 0 });
    [[-0.16, -0.08], [0.16, -0.08], [-0.16, 0.08], [0.16, 0.08]].forEach(([x, z]) => m.limb([x, 0.3 * s, z], [x, 0.02, z], 0.045 * s, c, {}));
    // tail
    if (q.tail === 'whip') m.limb([-0.26 * s, 0.36 * s, 0], [-0.48 * s, 0.5 * s, 0], 0.035 * s, c, {});
    if (q.tail === 'bushy') { m.limb([-0.26 * s, 0.34 * s, 0], [-0.5 * s, 0.42 * s, 0], 0.07 * s, c, {}); m.sphere(-0.5 * s, 0.42 * s, 0, 0.07 * s, q.patch, { seg: [8, 6], lw: 1 }); }
    if (q.tail === 'ball') m.sphere(-0.27 * s, 0.32 * s, 0, 0.05 * s, q.belly, { seg: [8, 6], lw: 1 });
    // head
    const hx = 0.3 * s, hy = 0.42 * s;
    m.sphere(hx, hy, 0, 0.13 * s, c, { r: [0.13 * s, 0.12 * s, 0.11 * s], seg: [12, 9], lw: 2 });
    if (q.ear === 'point') [-1, 1].forEach((e) => m.cone(hx - 0.02, hy + 0.13 * s, e * 0.06, 0.035 * s, 0.09 * s, c, { seg: [4], lw: 1 }));
    if (q.ear === 'long') [-1, 1].forEach((e) => { m.limb([hx - 0.02, hy + 0.1 * s, e * 0.05], [hx - 0.04, hy + 0.28 * s, e * 0.06], 0.028 * s, c, {}); });
    if (q.ear === 'floppy') m.sphere(hx - 0.06, hy + 0.02, 0.1 * s, 0.05 * s, q.patch, { r: [0.04 * s, 0.09 * s, 0.03 * s], seg: [8, 6], lw: 1 });
    // snout + nose + eye
    const sn = 0.05 * q.snout;
    m.sphere(hx + 0.1 * s + sn, hy - 0.02 * s, 0, 0.05 * s, q.snout > 0.8 ? q.belly : c, { r: [(0.05 + sn) * s, 0.045 * s, 0.05 * s], seg: [10, 7], lw: 1 });
    m.sphere(hx + 0.16 * s + sn, hy + 0.01 * s, 0, 0.018 * s, q.nose, { seg: [7, 5], lw: 1 });
    m.sphere(hx + 0.02, hy + 0.04 * s, 0.1 * s, 0.02 * s, '#3a2a18', { seg: [7, 5], lw: 0 });
  };
});
P.fish = (m, o) => { const c = o.color || '#f08a2a';
  m.sphere(0, 0.08, 0, 0.12, c, { r: [0.16, 0.08, 0.05], seg: [14, 9], lw: 2 });
  coneDir(m, [-0.19, 0.08, 0], 90, 0.07, 0.1, shade(c, 0.9), { seg: [4], lw: 1 });
  coneDir(m, [0.02, 0.17, 0], 0, 0.04, 0.08, shade(c, 0.88), { seg: [4], lw: 1 });
  m.sphere(0.11, 0.10, 0.04, 0.012, '#fffdf5', { seg: [6, 4], lw: 1 });
  m.sphere(0.11, 0.10, 0.048, 0.006, '#080808', { seg: [5, 4], lw: 0 });
};
P.butterfly = (m, o) => { const c = o.color || '#4a8ae0', f = 1 - 0.55 * (o.flap || 0);
  [-1, 1].forEach((s) => {
    m.sphere(s * 0.07 * f, 0.10, 0, 0.05, c, { r: [0.07 * f, 0.06, 0.008], seg: [8, 6], lw: 1 });
    m.sphere(s * 0.06 * f, 0.02, 0, 0.04, shade(c, 1.12), { r: [0.06 * f, 0.045, 0.008], seg: [8, 6], lw: 1 });
  });
  m.limb([0, 0.01, 0], [0, 0.11, 0], 0.012, '#3a2a20', {});
  m.limb([0, 0.11, 0], [-0.03, 0.16, 0], 0.003, '#3a2a20', {});
  m.limb([0, 0.11, 0], [0.03, 0.16, 0], 0.003, '#3a2a20', {});
};
/** A 3D bird in the same toon style (engine/bird.js birdFront is the 2D card). */
export function bird3D(o = {}) { const m = new Mesh(); const c = o.color || '#5a8ac8';
  m.sphere(0, 0.10, 0, 0.08, c, { r: [0.09, 0.07, 0.06], seg: [12, 8], lw: 2 });
  m.sphere(0.08, 0.17, 0, 0.05, c, { seg: [10, 7], lw: 2 });
  coneDir(m, [0.145, 0.16, 0], -90, 0.018, 0.05, '#f0a030', { seg: [6], lw: 1 });
  m.sphere(0.09, 0.19, 0.035, 0.01, '#17121a', { seg: [6, 4], lw: 0 });
  m.sphere(-0.02, 0.13, 0.06, 0.04, shade(c, 0.85), { r: [0.07, 0.03, 0.01], seg: [8, 5], lw: 1 });
  coneDir(m, [-0.13, 0.10, 0], 90, 0.035, 0.09, shade(c, 0.8), { seg: [4], lw: 1 });
  m.limb([-0.02, 0.03, 0.02], [-0.02, 0, 0.02], 0.006, '#f0a030', {});
  m.limb([0.02, 0.03, -0.02], [0.02, 0, -0.02], 0.006, '#f0a030', {});
  return m;
}
P.bird = (m, o) => { m.merge(bird3D(o)); };

// ---------------------------------------------------------------- furniture & room dressing (v1.3)
P.desk = (m, o) => { const c = o.color || '#b27a44', dk = shade(c, 0.72);
  m.box(0, 0.72, 0, 1.05, 0.06, 0.6, c, { lw: 3 });
  m.box(0, 0.5, 0.2, 0.9, 0.35, 0.03, shade(c, 0.88), { lw: 2 });
  [-0.45, 0.45].forEach((x) => m.box(x, 0.33, 0.2, 0.06, 0.66, 0.05, dk, { lw: 2 }));
  m.box(0, 0.1, 0.2, 0.85, 0.05, 0.05, dk, { lw: 2 });
  [['#b8323a', -0.3], ['#3a8ae0', -0.22], ['#58b848', -0.14]].forEach(([cc, x]) => m.box(x, 0.16, 0.22, 0.05, 0.12, 0.04, cc, { lw: 1 }));
};
P.blackboard = (m, o) => { const c = o.color || '#2f5a3a';
  m.box(0, 1.1, 0, 1.9, 1.1, 0.06, '#7a4a28', { lw: 3 });
  m.box(0, 1.1, 0.05, 1.75, 0.95, 0.02, c, { lw: 2 });
  m.box(0, 0.52, 0.10, 1.75, 0.05, 0.08, '#8a6a42', { lw: 2 }); // chalk tray, 0.08 proud of the board
  m.box(0.6, 0.56, 0.15, 0.16, 0.04, 0.03, '#5a4a3a', { lw: 1 }); // eraser
  m.box(-0.6, 0.56, 0.15, 0.09, 0.025, 0.02, '#ffffff', { lw: 1 }); // chalk
  // the writing itself stays a screen-space drawText card (3D boards are blank)
};
P.poster = (m, o) => { const c = o.color || '#3a8ae0';
  m.box(0, 1.0, 0, 0.7, 1.0, 0.02, '#f6f2e8', { lw: 2 });
  m.box(0, 1.4, 0.03, 0.7, 0.2, 0.01, c, { lw: 1 });
  m.cone(0, 1.0, 0.04, 0.14, 0.02, '#f2c230', { seg: [5], lw: 1 }); // star, flat
  [[-0.28, 0.55], [0.28, 0.55], [-0.28, 1.45], [0.28, 1.45]].forEach(([x, y]) => m.sphere(x, y, 0.08, 0.015, '#c0302a', { seg: [6, 4], lw: 1 })); // pins, 0.07 proud
};
P.bookshelf = (m, o) => { const c = o.color || '#8a5a2e', dk = shade(c, 0.7);
  m.box(0, 0.95, 0, 0.9, 1.9, 0.3, c, { lw: 3 });
  m.box(0, 0.95, 0.13, 0.8, 1.75, 0.03, shade(c, 0.6), { lw: 1 });
  [0.45, 0.95, 1.45].forEach((y) => m.box(0, y, 0.15, 0.82, 0.04, 0.05, dk, { lw: 2 }));
  const cols = ['#b8323a', '#3a8ae0', '#58b848', '#f2c230', '#8a5ad0', '#e060a8', '#f08a2a'], r = rnd(o.seed || 11);
  [0.45, 0.95, 1.45].forEach((y) => { let x = -0.36; while (x < 0.32) { const w = 0.05 + r() * 0.03, h = 0.2 + r() * 0.12, cc = cols[Math.floor(r() * cols.length)]; m.box(x + w / 2, y + 0.02 + h / 2, 0.15, w, h, 0.06, cc, { lw: 1 }); x += w + 0.01; } });
  m.sphere(0.3, 1.6, 0.15, 0.05, '#e84a4a', { seg: [8, 6], lw: 1 });
};
P.lamp = (m, o) => { const c = o.color || '#e0705a';
  m.cyl(0, 0.02, 0, 0.09, 0.07, 0.04, '#4a3e48', { seg: [10], lw: 2 });
  m.cyl(0, 0.3, 0, 0.018, 0.018, 0.5, '#8a7a5a', { seg: [8], lw: 2 });
  m.cyl(0, 0.58, 0, 0.16, 0.10, 0.18, c, { seg: [12], lw: 2 });
  m.disc(0, 0.49, 0, 0.15, shade(c, 0.7), { lw: 1 });
};
P.bench = (m, o) => { const c = o.color || '#a8743a', iron = '#3a3e48';
  [-0.5, 0.5].forEach((x) => { m.box(x, 0.35, 0, 0.05, 0.7, 0.05, iron, { lw: 2 }); });
  [0.62, 0.78].forEach((y) => m.box(0, y, -0.12, 1.05, 0.07, 0.05, c, { lw: 2 }));
  [0.42, 0.55].forEach((y) => m.box(0, y, 0.05, 1.05, 0.06, 0.3, shade(c, 1.05), { lw: 2 }));
};
P.fence = (m, o) => { const c = o.color || '#f4f0e6';
  [0.45, 0.75].forEach((y) => m.box(0, y, 0, 1.5, 0.05, 0.03, shade(c, 0.85), { lw: 1 }));
  for (let i = 0; i < 6; i++) { const x = -0.65 + i * 0.26; m.box(x, 0.5, 0, 0.07, 1.0, 0.03, c, { lw: 1 }); m.cone(x, 1.02, 0, 0.05, 0.08, c, { seg: [4], lw: 1 }); }
};
P.bed = (m, o) => { const c = o.color || '#3a8ae0';
  m.box(-0.85, 0.5, 0, 0.07, 1.0, 0.5, '#7a4a28', { lw: 2 });
  m.box(0, 0.32, 0, 1.7, 0.22, 0.55, '#f4f0e6', { lw: 2 });
  m.box(-0.6, 0.48, 0, 0.4, 0.12, 0.45, '#ffffff', { lw: 2 });
  m.box(0.25, 0.45, 0, 0.9, 0.1, 0.5, c, { lw: 2 });
  [[-0.8, -0.22], [0.8, -0.22], [-0.8, 0.22], [0.8, 0.22]].forEach(([x, z]) => m.box(x, 0.1, z, 0.06, 0.2, 0.06, '#5a3a20', { lw: 1 }));
};
P.plant = (m, o) => { const c = o.color || '#4f9a3a';
  m.cyl(0, 0.16, 0, 0.14, 0.11, 0.32, '#b85a30', { seg: [12], lw: 2 });
  m.cyl(0, 0.33, 0, 0.15, 0.15, 0.05, '#c86a3a', { seg: [12], lw: 2 });
  [[0, 0.75, 0, 0.5], [-0.12, 0.6, 0.05, 0.4], [0.12, 0.6, -0.05, 0.4], [0, 0.85, 0, 0.4], [-0.08, 0.5, -0.08, 0.35], [0.08, 0.5, 0.08, 0.35]].forEach(([x, y, z, len]) => {
    const t = new Mesh(); t.sphere(0, 0, 0, 0.09, c, { r: [0.05, len / 2, 0.05], seg: [8, 6], lw: 1 }); t.xform(eulerMat(0, 0, x * 300), [x, y, z]); m.merge(t); // eulerMat takes DEGREES
  });
};

// ---------------------------------------------------------------- seed cycle (v1.7)
P.seed = (m, o) => { const c = o.color || '#e8b92c';
  m.sphere(0, 0.04, 0, 0.035, c, { r: [0.035, 0.045, 0.03], seg: [10, 7], lw: 2 });
  m.limb([0, 0.08, 0], [0.004, 0.095, 0], 0.004, '#c8901e', {});
};
P.sprout = (m, o) => { const c = o.color || '#6fbf4a';
  m.sphere(0, 0.01, 0, 0.09, '#6a4a2a', { r: [0.09, 0.015, 0.09], seg: [10, 5], lw: 1 });
  m.limb([0, 0.02, 0], [0, 0.12, 0], 0.008, '#4f9a3a', {});
  [-1, 1].forEach((s) => { const t = new Mesh(); t.sphere(0, 0, 0, 0.03, c, { r: [0.045, 0.02, 0.012], seg: [8, 5], lw: 1 }); t.xform(eulerMat(0, 0, s * 72), [s * 0.035, 0.13, 0]); m.merge(t); }); // eulerMat takes DEGREES
};
const riceClump = (m, x, z, h, col, seed) => { const r = rnd(seed || 5);
  // upright grass tuft (v1.11 fix): 13 thin blades, tight base, tilt only
  // ±11 deg, outer blades shorter — the old 9 blades at ±25 deg from one
  // point read as a palm fan
  for (let i = 0; i < 13; i++) { const a = -1.1 + (i / 12) * 2.2; const len = h * (0.72 + 0.28 * (1 - Math.abs(a) / 1.2)) * (0.9 + r() * 0.2); const t = new Mesh(); t.sphere(0, 0, 0, 0.02, shade(col, 1 + (i % 3) * 0.04), { r: [0.007, len / 2, 0.007], seg: [6, 4], lw: 1 }); t.xform(eulerMat(0, 0, a * 10), [x + Math.sin(a) * 0.035, len / 2, z]); m.merge(t); }
  m.limb([x, 0, z], [x, h * 0.6, z], 0.008, shade(col, 0.7), {});
};
P.riceYoung = (m, o) => { const c = o.color || '#58b848'; m.sphere(0, 0.01, 0, 0.12, '#6a4a2a', { r: [0.12, 0.015, 0.12], seg: [10, 5], lw: 1 }); riceClump(m, 0, 0, 0.4, c, o.seed); };
P.riceGrown = (m, o) => { const c = o.color || '#3f8a3a'; m.sphere(0, 0.01, 0, 0.16, '#5a3a22', { r: [0.16, 0.015, 0.16], seg: [10, 5], lw: 1 }); riceClump(m, -0.1, 0.02, 0.65, c, o.seed); riceClump(m, 0.1, -0.02, 0.65, c, (o.seed || 5) + 1); riceClump(m, 0, 0.06, 0.7, shade(c, 1.1), (o.seed || 5) + 2); };
P.riceRipe = (m, o) => { const c = o.color || '#e8b92c';
  m.sphere(0, 0.01, 0, 0.16, '#5a3a22', { r: [0.16, 0.015, 0.16], seg: [10, 5], lw: 1 });
  for (let i = 0; i < 5; i++) { const x = -0.12 + i * 0.06; m.limb([x, 0.02, 0], [x + (i - 2) * 0.03, 0.55, 0], 0.007, shade(c, 0.72), {}); for (let j = 0; j < 4; j++) m.sphere(x + (i - 2) * 0.03 + (j % 2 ? 0.015 : -0.015), 0.55 + j * 0.03, 0, 0.012, j % 2 ? c : shade(c, 1.14), { r: [0.008, 0.014, 0.008], seg: [6, 4], lw: 0 }); }
};
P.sapling = (m, o) => { const c = o.color || '#6fbf4a';
  m.sphere(0, 0.01, 0, 0.1, '#6a4a2a', { r: [0.1, 0.015, 0.1], seg: [10, 5], lw: 1 });
  m.limb([0, 0.02, 0], [0, 0.35, 0], 0.015, '#7a5230', {});
  [[0, 0.5, 0, 0.14], [-0.09, 0.42, 0, 0.1], [0.09, 0.42, 0, 0.1], [0, 0.62, 0, 0.09]].forEach(([x, y, z, r], i) => m.sphere(x, y, z, r, shade(c, 1 + i * 0.04), { seg: [9, 6], lw: 1 }));
};
P.paddyField = (m, o) => {
  m.box(0, 0.03, 0, 1.1, 0.06, 0.7, '#b08a4a', { lw: 2 });
  m.box(0, 0.02, 0, 1.0, 0.04, 0.6, '#a9c6d4', { lw: 1 });
  for (let i = 0; i < 10; i++) { const x = -0.4 + (i % 5) * 0.2, z = -0.2 + Math.floor(i / 5) * 0.4; riceClump(m, x, z, 0.16, '#4f9a3a', (o.seed || 3) + i); }
};

// ---------------------------------------------------------------- cross-section (v1.9)
P.seedChar = (m, o) => { const c = o.color || '#e8b92c', mood = o.mood || 'happy';
  m.sphere(0, 0.14, 0, 0.11, c, { r: [0.1, 0.12, 0.08], seg: [20, 12], lw: 2 }); // seed body, finer (v1.10.2)
  if (o.arms !== false) { m.limb([-0.1, 0.12, 0.02], [-0.16, 0.08, 0.02], 0.008, c, {}); const w = (o.armWave || 0) * 1.9; m.limb([0.1, 0.12, 0.02], [0.16, 0.08 + w * 0.05, 0.02], 0.008, c, {}); }
  const dark = '#17121a';
  if (mood === 'sad') { m.sphere(-0.04, 0.17, 0.075, 0.012, dark, { seg: [6, 4], lw: 0 }); m.sphere(0.04, 0.17, 0.075, 0.012, dark, { seg: [6, 4], lw: 0 }); m.torus(0, 0.10, 0.075, 0.02, 0.005, dark, { arc: [Math.PI * 0.12, Math.PI * 0.88], seg: [8, 4], lw: 1 }); m.sphere(0.09, 0.13, 0.06, 0.01, '#7ab8d8', { r: [0.007, 0.012, 0.006], seg: [6, 4], lw: 0 }); }
  else if (mood === 'tired') { m.box(-0.04, 0.17, 0.075, 0.02, 0.004, 0.004, dark, { lw: 0 }); m.box(0.04, 0.17, 0.075, 0.02, 0.004, 0.004, dark, { lw: 0 }); m.sphere(0, 0.09, 0.075, 0.014, '#5a2018', { r: [0.012, 0.016, 0.008], seg: [8, 5], lw: 0 }); }
  else if (mood === 'determined') { m.sphere(-0.04, 0.17, 0.075, 0.012, dark, { seg: [6, 4], lw: 0 }); m.sphere(0.04, 0.17, 0.075, 0.012, dark, { seg: [6, 4], lw: 0 }); m.box(0, 0.095, 0.075, 0.035, 0.005, 0.004, dark, { lw: 0 }); }
  else { m.sphere(-0.04, 0.17, 0.075, 0.013, dark, { seg: [6, 4], lw: 0 }); m.sphere(0.04, 0.17, 0.075, 0.013, dark, { seg: [6, 4], lw: 0 }); m.torus(0, 0.105, 0.075, 0.022, 0.005, dark, { arc: [Math.PI * 1.15, Math.PI * 1.85], seg: [8, 4], lw: 1 }); }
  if (o.headband) { m.torus(0, 0.20, 0, 0.095, 0.014, '#d83a3a', { plane: 'xz', seg: [14, 5], lw: 1 }); }
};
P.root = (m, o) => { const t = o.t ?? 1, dark = '#8a7a5a', pale = o.color || '#e8dcc0';
  const tap = [[0, 0], [-0.01, -0.12], [0.01, -0.22], [-0.01, -0.32], [0.01, -0.42], [0, -0.52]];
  const lets = [[[0, -0.14], [-0.06, -0.2], [-0.09, -0.25]], [[0.01, -0.24], [0.07, -0.3], [0.09, -0.35]], [[-0.01, -0.33], [-0.07, -0.4], [-0.09, -0.45]], [[0.01, -0.4], [0.07, -0.46], [0.09, -0.5]]];
  const all = [tap, ...lets];
  // draw only the first t of the total length (roots grow with rootGrow())
  let total = 0; all.forEach((p) => { for (let i = 0; i + 1 < p.length; i++) total += Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]); });
  let budget = Math.max(0, Math.min(1, t)) * total;
  for (const p of all) for (let i = 0; i + 1 < p.length && budget > 0; i++) {
    const len = Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]), take = Math.min(len, budget);
    const k = take / len, e = [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k];
    m.limb([p[i][0], p[i][1], 0], [e[0], e[1], 0], 0.011, '#9a7a52', {}); // brown root; the toon ink gives the outline (a coaxial inner limb would be hidden)
    budget -= take; if (take >= len - 1e-9 && o.glow && budget <= 0.001) m.sphere(e[0], e[1], 0, 0.018, '#ffd23a', { seg: [7, 5], lw: 1 });
  }
};
P.rockCrack = (m, o) => { const c = o.color || '#7d6a52', crack = o.crack ?? 0, split = o.split ?? 0; // brown rock, not grey metal
  const dx = split * 0.08;
  const t1 = new Mesh(); t1.sphere(-0.12 - dx, 0.14, 0, 0.18, c, { r: [0.16, 0.14, 0.14], seg: [10, 7], lw: 2 }); rockify(t1, 0.025); m.merge(t1);
  const t2 = new Mesh(); t2.sphere(0.12 + dx, 0.14, 0, 0.18, c, { r: [0.16, 0.14, 0.14], seg: [10, 7], lw: 2 }); rockify(t2, 0.025); m.merge(t2);
  if (crack > 0 && split < 1) { const n = Math.max(1, Math.round(crack * 4)); for (let i = 0; i < n; i++) m.limb([0.02 * (i % 2 ? 1 : -1), 0.30 - i * 0.07, 0.145], [0.02 * (i % 2 ? -1 : 1), 0.23 - i * 0.07, 0.145], 0.004, '#2a2a30', {}); }
};
P.soilCut = (m, o) => {
  m.box(0, 0.5, 0, 1.0, 1.0, 0.3, '#6a4a2a', { lw: 2 }); // topsoil block
  m.box(0, 0.95, 0, 1.0, 0.1, 0.3, '#5a9a3a', { lw: 2 }); // grass strip
  m.box(0, 0.25, 0, 1.0, 0.4, 0.3, '#8a6a42', { lw: 1 }); // subsoil band
  m.box(0, 0.08, 0, 1.0, 0.16, 0.3, '#8a8f98', { lw: 1 }); // rock band
  m.sphere(0, 0.12, 0.16, 0.12, '#7ab8d8', { r: [0.3, 0.06, 0.02], seg: [10, 5], lw: 0 }); // water pocket
};

// ---------------------------------------------------------------- v3.2 / v3.1 / v3.3
P.ball = (m, o) => { const c = o.color || '#fafafa';
  m.sphere(0, 0.11, 0, 0.11, c, { seg: [14, 10], lw: 2 });
  m.sphere(0, 0.11, 0.1, 0.035, '#1d1a22', { r: [0.035, 0.035, 0.012], seg: [6, 5], lw: 1 });
  for (let i = 0; i < 5; i++) { const a = i * Math.PI * 0.4 - Math.PI / 2; m.sphere(Math.cos(a) * 0.085, 0.11 + Math.sin(a) * 0.085, 0.06, 0.022, '#1d1a22', { r: [0.022, 0.022, 0.012], seg: [6, 5], lw: 1 }); }
};
P.snake = (m, o) => { const c = o.color || '#58a838';
  const pts = [[-0.25, 0.05, 0], [-0.12, 0.12, 0.05], [0, 0.05, 0], [0.12, 0.14, -0.05], [0.22, 0.2, 0]];
  for (let i = 0; i < 4; i++) m.limb(pts[i], pts[i + 1], 0.035, c, {});
  m.sphere(0.24, 0.22, 0, 0.04, c, { r: [0.05, 0.035, 0.04], seg: [10, 7], lw: 2 });
  m.sphere(0.27, 0.23, 0.03, 0.008, '#ffffff', { seg: [5, 4], lw: 0 });
  m.limb([0.29, 0.21, 0], [0.33, 0.22, 0], 0.003, '#e0302a', {});
};
P.mosquito = (m, o) => {
  m.sphere(0, 0.09, 0, 0.04, '#4a4650', { r: [0.035, 0.05, 0.035], seg: [10, 7], lw: 2 });
  m.sphere(-0.02, 0.14, 0, 0.025, '#5a5660', { seg: [8, 6], lw: 2 });
  [-1, 1].forEach((s) => { const t = new Mesh(); t.sphere(0, 0, 0, 0.03, '#cfe8ff', { r: [0.025, 0.06, 0.005], alpha: 0.6, seg: [8, 5], lw: 1 }); t.xform(eulerMat(0, 0, s * 0.7), [s * 0.03, 0.15, 0]); m.merge(t); });
  for (let i = 0; i < 3; i++) { m.limb([-0.01, 0.06, 0], [-0.06 - i * 0.015, 0, 0], 0.003, '#2a2a30', {}); m.limb([0.01, 0.06, 0], [0.06 + i * 0.015, 0, 0], 0.003, '#2a2a30', {}); }
};
P.car = (m, o) => { const c = o.color || '#d83a3a';
  m.box(0, 0.22, 0, 0.95, 0.22, 0.42, c, { lw: 3 });
  m.box(-0.05, 0.42, 0, 0.55, 0.18, 0.36, shade(c, 0.9), { lw: 2 });
  m.box(-0.05, 0.42, 0.185, 0.45, 0.13, 0.01, '#b8e0f4', { lw: 1 });
  m.box(-0.05, 0.42, -0.185, 0.45, 0.13, 0.01, '#7a98ac', { lw: 1 });
  [[-0.32, 0.2], [0.32, 0.2], [-0.32, -0.2], [0.32, -0.2]].forEach(([x, z]) => { m.limb([x, 0.12, z - 0.03], [x, 0.12, z + 0.03], 0.11, '#1d1a22', {}); m.sphere(x, 0.12, z + (z > 0 ? 0.035 : -0.035), 0.045, '#9aa2ae', { r: [0.045, 0.045, 0.012], seg: [10, 7], lw: 1 }); });
  m.sphere(0.47, 0.22, 0.12, 0.03, '#fff6c0', { seg: [8, 5], lw: 1 });
  m.sphere(0.47, 0.22, -0.12, 0.03, '#fff6c0', { seg: [8, 5], lw: 1 });
  m.box(0, 0.16, 0.215, 0.3, 0.08, 0.01, '#2a2a32', { lw: 1 });
  m.box(0, 0.13, 0.215, 0.12, 0.04, 0.012, '#ffffff', { lw: 1 });
};
P.mosque = (m, o) => { const wall = o.color || '#f1e6cc', dome = '#2f9a6a';
  m.box(0, 0.75, 0, 1.7, 1.5, 1.2, wall, { lw: 3 });
  m.sphere(0, 1.5, 0, 0.55, dome, { r: [0.62, 0.5, 0.55], th: [0, Math.PI / 2], seg: [16, 7], lw: 3 });
  m.limb([0, 1.95, 0], [0, 2.15, 0], 0.015, '#c8a030', {});
  m.torus(0, 2.18, 0, 0.06, 0.012, '#f2c230', { arc: [Math.PI * 0.3, Math.PI * 1.4], seg: [8, 4], lw: 1 });
  [-0.55, 0, 0.55].forEach((x) => { m.box(x, 0.6, 0.61, 0.22, 0.85, 0.04, '#ffd878', { lw: 2 }); });
  m.cyl(1.05, 1.15, 0, 0.12, 0.12, 2.3, wall, { seg: [10], lw: 2 });
  m.sphere(1.05, 2.3, 0, 0.14, dome, { r: [0.14, 0.12, 0.14], th: [0, Math.PI / 2], seg: [10, 5], lw: 2 });
};
// ---------------------------------------------------------------- Borobudur (v1.21)
// Candi Borobudur — the 9th-century Mahayana temple in Magelang, Central
// Java: square stepped terraces, circular terraces, bell stupas, one great
// stupa on top. Built from the skill's own primitives only (box / cyl /
// lathe / cone / sphere); no copied model. Local space: base centre at y=0
// (the bottom terrace sits on the ground), +Z is the front (staircase side).
// Total height ~7.0 m at scale 1, base 8 m wide — the real temple is
// 123 m wide and 35 m tall, so this is a squat, readable miniature, not a
// scale model. o: { stone (andesite colour, default '#8a7f72'), moss
// (default true), detail ('high' = 30 small stupas, 'low' = 19), scale
// (default 1), seed }.
P.candi = (m, o) => {
  const stone = o.stone || '#8a7f72', sc = o.scale || 1, r = rnd(o.seed || 7);
  const high = (o.detail || 'high') !== 'low';
  // (1) teras persegi bertingkat — 5 tingkat, makin ke atas makin kecil.
  // Tiap tingkat: badan + lis bibir sedikit lebih lebar dan lebih gelap
  // (garis relief sederhana yang membuat undakan terbaca dari jauh).
  const sq = [[8.0, 0.75], [6.9, 0.75], [5.8, 0.75], [4.7, 0.75], [3.6, 0.75]];
  let y = 0;
  sq.forEach(([w, h], i) => {
    const k = 1 + ((i % 2) ? -0.05 : 0.04) + (r() - 0.5) * 0.02;
    m.box(0, y + h / 2, 0, w, h, w, shade(stone, k), { lw: 2 });
    m.box(0, y + h - 0.06, 0, w + 0.14, 0.12, w + 0.14, shade(stone, k * 0.82), { lw: 2 });
    y += h;
  });
  // Tangga depan (+Z): 3 anak tangga per teras, mengikuti kemunduran muka
  // teras di atasnya (tangga Borobudur menjorok ke dalam teras, bukan lurus).
  sq.forEach(([w], i) => {
    for (let j = 0; j < 3; j++)
      m.box(0, i * 0.75 + j * 0.25 + 0.125, w / 2 + (2 - j) * 0.3 + 0.15, 1.1, 0.25, 0.3, shade(stone, 0.9), { lw: 2 });
  });
  // (2) teras melingkar — 3 tingkat, cyl sedikit miring (r0 > r1) + lis bibir.
  // Jarak antar-tingkat (0,50 / 0,44) LEBIH BESAR dari diameter stupa kecil
  // (0,30): stupa berdiri BEBAS di bibir terasnya, bukan setengah terkubur
  // di dinding teras di atasnya (cacat v1: dinding 1,45 menelan stupa ring
  // 1,43 sehingga puncaknya tampak melayang terpisah).
  const circ = [[1.72, 0.55], [1.22, 0.55], [0.78, 0.55]];
  const tops = []; // top y of each circular terrace (where the stupas stand)
  circ.forEach(([rr, h], i) => {
    const k = 1 + ((i % 2) ? -0.04 : 0.05);
    m.cyl(0, y + h / 2, 0, rr, rr * 0.92, h, shade(stone, k), { seg: [24], lw: 2 });
    m.cyl(0, y + h - 0.04, 0, rr + 0.05, rr + 0.05, 0.08, shade(stone, k * 0.82), { seg: [24], lw: 2 });
    y += h; tops.push(y);
  });
  // (3) stupa lonceng kecil: alas + lonceng (lathe: membulat lalu meruncing)
  // + puncak runcing kecil. Dibangun sekali di origin lalu dipindah ke ring.
  const bell = (x, z, yy, col) => {
    const t = new Mesh();
    t.cyl(0, 0.03, 0, 0.16, 0.18, 0.06, shade(col, 0.85), { seg: [10], lw: 1 });
    t.lathe(0, 0.06, 0, [[0.14, 0.14, 0], [0.155, 0.155, 0.12], [0.125, 0.125, 0.26], [0.075, 0.075, 0.38], [0.025, 0.025, 0.46], [0.001, 0.001, 0.48]], shade(col, 1.05), { seg: 12, lw: 1 });
    t.cone(0, 0.63, 0, 0.045, 0.18, shade(col, 0.9), { seg: [8], lw: 1 });
    t.sphere(0, 0.73, 0, 0.02, shade(col, 0.9), { seg: [6, 4], lw: 1 });
    t.xform(eulerMat(0, 0, 0), [x, yy, z]); m.merge(t);
  };
  // Jumlah stupa per ring: asli 32+24+16 = 72; prop memakai 12+10+8 (high)
  // atau 8+6+5 (low) supaya jumlah face tetap masuk akal (~4.000 total).
  const counts = high ? [12, 10, 8] : [8, 6, 5];
  circ.forEach(([rr], i) => {
    const n = counts[i], ringR = rr - 0.24, off = i * 0.35; // offset antar-ring
    for (let j = 0; j < n; j++) { const a = off + (j / n) * Math.PI * 2; bell(Math.cos(a) * ringR, Math.sin(a) * ringR, tops[i], shade(stone, 1 + (j % 2) * 0.03)); }
  });
  // (4) stupa besar di puncak: alas + lonceng besar (lathe) + puncak runcing.
  // Alas dibuat ramping (r 0,38) supaya stupa ring 3 (tepi dalam 0,41) tidak
  // terkubur di dalamnya — stupa utama tetap dominan lewat tingginya.
  const topY = y; // 5.4
  m.cyl(0, topY + 0.10, 0, 0.38, 0.42, 0.20, shade(stone, 0.9), { seg: [20], lw: 2 });
  m.lathe(0, topY + 0.20, 0, [[0.30, 0.30, 0], [0.34, 0.34, 0.22], [0.28, 0.28, 0.50], [0.16, 0.16, 0.72], [0.05, 0.05, 0.86], [0.001, 0.001, 0.92]], shade(stone, 1.06), { seg: 20, lw: 2 });
  m.cone(0, topY + 1.18, 0, 0.12, 0.40, shade(stone, 0.88), { seg: [12], lw: 2 });
  m.sphere(0, topY + 1.42, 0, 0.05, shade(stone, 0.95), { seg: [10, 6], lw: 1 });
  m.cone(0, topY + 1.50, 0, 0.025, 0.14, shade(stone, 0.9), { seg: [8], lw: 1 });
  // (5) lumut: bercak hijau pipih di bibir teras + pangkal beberapa stupa.
  if (o.moss !== false) {
    const mossC = '#5a7a3a';
    sq.forEach(([w], i) => {
      const n = 2 + Math.floor(r() * 2);
      for (let j = 0; j < n; j++) {
        const side = Math.floor(r() * 4), u = (r() - 0.5) * (w - 1.4);
        const px = side < 2 ? u : (side === 2 ? w / 2 - 0.08 : -w / 2 + 0.08);
        const pz = side === 0 ? w / 2 - 0.08 : side === 1 ? -w / 2 + 0.08 : u;
        m.sphere(px, (i + 1) * 0.75 + 0.02, pz, 0.10 + r() * 0.05, mossC, { r: [0.13, 0.03, 0.13], seg: [8, 4], lw: 0, bias: -0.02 });
      }
    });
    for (let j = 0; j < 4; j++) { // pangkal 4 stupa ring terbawah (ring r 1,48)
      const a = j * (Math.PI / 2) + 0.2;
      m.sphere(Math.cos(a) * 1.48, tops[0] + 0.02, Math.sin(a) * 1.48, 0.09, mossC, { r: [0.12, 0.03, 0.12], seg: [8, 4], lw: 0, bias: -0.02 });
    }
  }
  if (sc !== 1) m.xform(eulerMat(0, 0, 0), [0, 0, 0], [sc, sc, sc]);
};
P.streetlamp = (m, o) => {
  m.cyl(0, 1.25, 0, 0.04, 0.04, 2.5, '#4a4e58', { seg: [10], lw: 2 });
  m.box(0, 0.03, 0, 0.22, 0.06, 0.22, '#3a3e48', { lw: 2 });
  m.limb([0, 2.45, 0], [-0.3, 2.55, 0], 0.03, '#4a4e58', {});
  m.box(-0.32, 2.52, 0, 0.18, 0.1, 0.12, o.on === false ? '#aeb4ba' : '#fff2a0', { lw: 2 });
};
P.plate = (m, o) => {
  m.cyl(0, 0.015, 0, 0.28, 0.24, 0.03, '#f4f6fa', { seg: [16], lw: 2 });
  m.cyl(0, 0.028, 0, 0.2, 0.2, 0.012, '#dfe8f2', { seg: [16], lw: 1 });
  m.sphere(-0.05, 0.04, 0, 0.06, '#fffdf2', { r: [0.09, 0.03, 0.07], seg: [10, 6], lw: 1 });
  m.sphere(0.12, 0.04, 0.02, 0.025, '#c8742a', { seg: [8, 5], lw: 1 });
};
P.lantern = (m, o) => { const d = '#3a3a42';
  m.box(0, 0.03, 0, 0.22, 0.06, 0.22, d, { lw: 2 });
  m.box(0, 0.42, 0, 0.2, 0.06, 0.2, d, { lw: 2 });
  [-0.09, 0.09].forEach((x) => m.limb([x, 0.06, 0], [x * 0.8, 0.39, 0], 0.012, d, {}));
  m.sphere(0, 0.24, 0, 0.11, o.on === false ? '#cfd8dc' : '#ffe8a0', { r: [0.09, 0.15, 0.09], seg: [12, 8], lw: 2 });
  m.sphere(0, 0.24, 0, 0.04, '#ff9a2a', { r: [0.02, 0.09, 0.02], seg: [8, 6], lw: 0 });
};
P.knife = (m, o) => {
  m.box(-0.13, 0.02, 0, 0.14, 0.04, 0.015, '#7a4a26', { lw: 2 });
  m.box(0.06, 0.02, 0, 0.24, 0.045, 0.008, '#cfd6dc', { lw: 2 });
  coneDir(m, [0.20, 0.02, 0], -90, 0.024, 0.06, '#cfd6dc', { seg: [4], lw: 1 });
};
P.nailclipper = (m, o) => {
  m.box(0, 0.02, 0, 0.22, 0.03, 0.03, '#b8c0c8', { lw: 2 });
  m.box(-0.02, 0.045, 0, 0.18, 0.015, 0.03, '#d4dae0', { lw: 1 });
  m.torus(-0.12, 0.02, 0, 0.018, 0.006, '#8a929a', { seg: [10, 5], lw: 1 });
};
P.broom = (m, o) => {
  m.limb([0, 0.65, 0], [0, 1.3, 0], 0.018, '#a8743a', {});
  m.frustum(0, 0.02, 0.65, 0.22, 0.06, 0.1, 0.06, '#d8b450', { lw: 2 }); // wide at the floor, narrow at the handle
};
P.ghost = (m, o) => { const c = o.color || '#f4f6fb';
  m.sphere(0, 0.42, 0, 0.2, c, { r: [0.19, 0.22, 0.14], seg: [14, 9], lw: 2 });
  m.box(0, 0.2, 0, 0.36, 0.28, 0.24, c, { lw: 2 });
  m.sphere(-0.07, 0.5, 0.13, 0.016, '#16121a', { r: [0.014, 0.022, 0.008], seg: [6, 4], lw: 0 });
  m.sphere(0.07, 0.5, 0.13, 0.016, '#16121a', { r: [0.014, 0.022, 0.008], seg: [6, 4], lw: 0 });
  m.sphere(0, 0.4, 0.13, 0.02, '#16121a', { r: [0.018, 0.026, 0.008], seg: [8, 5], lw: 0 });
};
P.heart = (m, o) => { const c = o.color || '#ee4a6a';
  m.sphere(-0.05, 0.12, 0, 0.055, c, { seg: [10, 7], lw: 2 });
  m.sphere(0.05, 0.12, 0, 0.055, c, { seg: [10, 7], lw: 2 });
  coneDir(m, [0, 0.06, 0], 180, 0.08, 0.11, c, { seg: [4], lw: 2 });
};
P.phone = (m, o) => { const c = o.color || '#2a2e3a';
  m.box(0, 0.09, 0, 0.08, 0.18, 0.012, '#17121a', { lw: 2 });
  m.box(0, 0.09, 0.02, 0.07, 0.165, 0.004, '#1a2a78', { lw: 1 }); // screen, proud of the body
  m.box(0, 0.09, -0.007, 0.08, 0.18, 0.002, c, { lw: 1 }); // back
  m.sphere(-0.02, 0.15, -0.009, 0.008, '#17121a', { seg: [6, 4], lw: 1 });
  m.sphere(0.02, 0.15, -0.009, 0.008, '#17121a', { seg: [6, 4], lw: 1 });
};
P.tablet = (m, o) => { const c = o.color || '#9aa2ae';
  m.box(0, 0.09, 0, 0.24, 0.18, 0.01, '#17121a', { lw: 2 });
  m.box(0, 0.09, 0.02, 0.22, 0.16, 0.004, '#2a4ac8', { lw: 1 }); // screen, proud of the body
  m.box(0, 0.09, -0.006, 0.24, 0.18, 0.002, c, { lw: 1 });
};
P.laptop = (m, o) => { const c = o.color || '#c8ced6';
  m.box(0, 0.13, 0.03, 0.34, 0.22, 0.015, '#2a2e3a', { lw: 2 }); // lid, screen faces +Z
  m.box(0, 0.13, 0.06, 0.31, 0.19, 0.004, '#1a2a78', { lw: 1 }); // screen, 0.02 proud of the lid
  m.box(0, 0.135, -0.01, 0.34, 0.02, 0.012, c, { lw: 2 }); // logo on the back
  m.box(0, 0.005, 0.05, 0.36, 0.01, 0.24, c, { lw: 2 }); // base
  m.box(0, 0.012, 0.05, 0.3, 0.004, 0.18, shade(c, 0.7), { lw: 1 }); // keyboard
};
P.tv = (m, o) => {
  m.box(0, 0.55, 0, 0.85, 0.5, 0.05, '#17121a', { lw: 2 });
  m.box(0, 0.55, 0.05, 0.78, 0.44, 0.01, o.on === false ? '#2a2e3a' : '#3a7af0', { lw: 1 }); // screen, 0.02 proud
  m.box(0, 0.55, -0.026, 0.85, 0.5, 0.01, '#2a2e3a', { lw: 1 });
  m.box(0, 0.16, 0, 0.3, 0.08, 0.2, '#2a2e3a', { lw: 2 });
  m.box(0, 0.03, 0, 0.4, 0.06, 0.3, '#3a3e4a', { lw: 2 });
};
P.chair = (m, o) => { const c = o.color || '#a8743a', dk = shade(c, 0.7);
  m.box(0, 0.65, -0.1, 0.42, 0.5, 0.05, c, { lw: 2 });
  m.box(0, 0.65, -0.1, 0.42, 0.08, 0.05, dk, { lw: 1 });
  m.box(0, 0.4, 0, 0.44, 0.05, 0.4, shade(c, 1.1), { lw: 2 });
  [[-0.18, -0.15], [0.18, -0.15], [-0.18, 0.15], [0.18, 0.15]].forEach(([x, z]) => m.box(x, 0.2, z, 0.05, 0.4, 0.05, dk, { lw: 1 }));
};
P.sofa = (m, o) => { const c = o.color || '#c8526a';
  m.box(0, 0.45, -0.2, 1.5, 0.6, 0.25, shade(c, 0.85), { lw: 2 });
  m.box(0, 0.3, 0, 1.4, 0.25, 0.6, shade(c, 1.12), { lw: 2 });
  [-0.7, 0.7].forEach((x) => m.box(x, 0.42, 0, 0.18, 0.35, 0.55, c, { lw: 2 }));
  [[-0.68, -0.22], [0.68, -0.22], [-0.68, 0.22], [0.68, 0.22]].forEach(([x, z]) => m.box(x, 0.05, z, 0.08, 0.1, 0.08, '#4a3018', { lw: 1 }));
};
P.signboard = (m, o) => {
  m.box(0, 0.5, 0, 0.09, 1.0, 0.09, '#6a4a2a', { lw: 2 });
  m.box(0, 1.15, 0, 0.8, 0.5, 0.06, o.color || '#c8954a', { lw: 2 });
  m.box(0, 1.15, -0.032, 0.8, 0.5, 0.01, '#8a6030', { lw: 1 }); // back
};

// ---------------------------------------------------------------- cross-section diorama (v1.9, now 3D)
// A soil block you can see INTO: grass on top, layered soil, a seed with
// roots growing down and (optionally) a second seed between rocks. The front
// face is open (no front wall) so the seeds and roots are visible.
export function soilBlock3d(o = {}) {
  const m = new Mesh(), W = o.w || 1.4, H = o.h || 1.1, D = o.d || 0.7, sy = o.surfaceY ?? 0.75;
  m.box(0, sy + 0.03, 0, W, 0.06, D, '#5a9a3a', { lw: 2 }); // grass
  m.box(0, sy - 0.2, -D / 2 + 0.03, W, 0.44, 0.06, '#6a4a2a', { lw: 1 }); // back wall, topsoil
  m.box(0, sy - 0.55, -D / 2 + 0.03, W, 0.3, 0.06, '#8a6a42', { lw: 1 }); // back wall, subsoil
  m.box(0, sy - 0.75, -D / 2 + 0.03, W, 0.14, 0.06, '#8a8f98', { lw: 1 }); // back wall, rock band
  m.box(-W / 2 + 0.03, sy - (H - 0.06) / 2, 0, 0.06, H - 0.06, D, '#6a4a2a', { lw: 1 }); // left wall, top flush with the grass
  m.box(W / 2 - 0.03, sy - (H - 0.06) / 2, 0, 0.06, H - 0.06, D, '#6a4a2a', { lw: 1 }); // right wall
  m.box(0, sy - H + 0.03, 0, W, 0.06, D, '#8a8f98', { lw: 1 }); // floor
  if (o.rocks) { const r1 = new Mesh(); r1.sphere(-0.35, sy - 0.45, 0, 0.2, '#7d6a52', { r: [0.26, 0.13, 0.16], seg: [10, 7], lw: 2 }); rockify(r1, 0.03); m.merge(r1); const r2 = new Mesh(); r2.sphere(0.4, sy - 0.5, 0.05, 0.18, '#8a7a5e', { r: [0.24, 0.12, 0.15], seg: [10, 7], lw: 2 }); rockify(r2, 0.03); m.merge(r2); }
  return m;
}

/** Build a prop mesh. kind: any ILL_KINDS entry or 'bird'. o: { color, seed, t (root growth), crack, split, mood, headband, arms, armWave, time, on, flap, ... } */
export function prop3D(kind, o = {}) {
  const m = new Mesh();
  const fn = P[kind];
  if (!fn) throw new Error('unknown 3D prop: ' + kind + ' (try: ' + PROP_KINDS.join(', ') + ')');
  fn(m, o);
  return m;
}
export const PROP_KINDS = Object.keys(P);
