// 3D character renderer (v1.10): the SAME cast as chars.js — same identity,
// same 24 CH_COSTUMES, same CH_POSES / CH_FACES parameters — built as real
// 3D meshes instead of flat 2D cards. A character is a hierarchy of
// primitives (sphere head, capsule torso, cylinder limbs, torus face
// features) driven by the same pose/face numbers charFront took, so every
// timeline, costume and story API keeps working. Local space: origin at the
// feet, +Y up, +Z forward (the character faces +Z). Scale: 1 design px =
// 0.00225 m (600x1000 card = 2.25 m tall).
import { Mesh, eulerMat, matVec, ikKnee } from './mesh3d.js';
import { CH_COSTUMES, CH_TORSO, CH_MOODS, CH_FACES } from './chars.js';
import { actorOpts } from './actor.js';
import { clamp01 } from './anim.js';

const U = 0.00225;                 // design px -> metres
const INK = '#17121a';
const D2R = Math.PI / 180;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const shade = (h, k) => { const n = parseInt(h.slice(1), 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255; return '#' + [r * k, g * k, b * k].map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join(''); };
const HEAD_Y = 1.435, HEAD_R = 0.28, HIP_Y = 0.693, SH_Y = 1.071, SH_X = 0.175, HIP_X = 0.09;
const UP_LEN = 0.207, FORE_LEN = 0.189, THIGH = 0.31, SHIN = 0.31, SHOE_Y = 0.072;
// Body models (v1.11): different silhouettes — not one model for everyone.
// prof = lathe profile [[rx, rz, y], ...] hips -> neck, ONE flowing S-curve
// (chest -> waist -> hip) per the cartoon-character reference: shoulders
// ~2 head widths, waist ~1.4, hips ~1.8; the neck-shoulder blend is the
// trapezius slope at the top of the profile. look.body selects the model;
// default 'adult'. The lathe is the outfit itself (the colour is the
// outfit colour), so clothes follow the body instead of being a box.
const BODY_MODELS = {
  adult: { prof: [[0.20, 0.13, 0.66], [0.21, 0.135, 0.72], [0.17, 0.115, 0.86], [0.185, 0.125, 0.95], [0.21, 0.135, 1.02], [0.20, 0.13, 1.08], [0.19, 0.12, 1.11], [0.10, 0.09, 1.16], [0.075, 0.075, 1.19]], headR: 0.28, headY: 1.435, hipY: 0.693, shY: 1.071, shX: 0.175, hipX: 0.09, upLen: 0.207, foreLen: 0.189, thigh: 0.31, shin: 0.31, limbR: 0.045, handR: 0.056, shoeY: 0.072 },
  fem: { prof: [[0.22, 0.14, 0.66], [0.215, 0.14, 0.72], [0.15, 0.105, 0.86], [0.17, 0.115, 0.95], [0.20, 0.13, 1.02], [0.185, 0.12, 1.08], [0.175, 0.11, 1.11], [0.095, 0.085, 1.16], [0.072, 0.072, 1.19]], headR: 0.27, headY: 1.42, hipY: 0.693, shY: 1.06, shX: 0.16, hipX: 0.095, upLen: 0.20, foreLen: 0.185, thigh: 0.30, shin: 0.30, limbR: 0.042, handR: 0.052, shoeY: 0.072 },
  slim: { prof: [[0.17, 0.11, 0.66], [0.175, 0.115, 0.72], [0.145, 0.10, 0.86], [0.16, 0.105, 0.95], [0.18, 0.115, 1.02], [0.175, 0.11, 1.08], [0.165, 0.105, 1.11], [0.09, 0.08, 1.16], [0.07, 0.07, 1.19]], headR: 0.27, headY: 1.435, hipY: 0.693, shY: 1.071, shX: 0.16, hipX: 0.08, upLen: 0.207, foreLen: 0.189, thigh: 0.31, shin: 0.31, limbR: 0.04, handR: 0.05, shoeY: 0.072 },
  heavy: { prof: [[0.25, 0.16, 0.66], [0.255, 0.165, 0.72], [0.225, 0.145, 0.86], [0.235, 0.15, 0.95], [0.26, 0.165, 1.02], [0.25, 0.16, 1.08], [0.235, 0.15, 1.11], [0.11, 0.10, 1.16], [0.08, 0.08, 1.19]], headR: 0.29, headY: 1.44, hipY: 0.693, shY: 1.071, shX: 0.19, hipX: 0.10, upLen: 0.207, foreLen: 0.189, thigh: 0.31, shin: 0.31, limbR: 0.052, handR: 0.06, shoeY: 0.072 },
  child: { prof: [[0.17, 0.11, 0.50], [0.175, 0.115, 0.55], [0.145, 0.095, 0.66], [0.16, 0.105, 0.73], [0.18, 0.115, 0.79], [0.175, 0.11, 0.83], [0.165, 0.105, 0.85], [0.09, 0.08, 0.89], [0.068, 0.068, 0.92]], headR: 0.30, headY: 1.14, hipY: 0.52, shY: 0.82, shX: 0.14, hipX: 0.075, upLen: 0.16, foreLen: 0.145, thigh: 0.235, shin: 0.235, limbR: 0.038, handR: 0.048, shoeY: 0.06 },
};
const BM = (look) => BODY_MODELS[look.body] || BODY_MODELS.adult;
// Front surface depth of the torso lathe at height y (interpolated rz) —
// outfit details (tie, zip, buttons) sit on the surface, not at a fixed z.
const frontZ = (prof, y) => {
  if (y <= prof[0][2]) return prof[0][1];
  for (let i = 0; i < prof.length - 1; i++) {
    const a = prof[i], b = prof[i + 1];
    if (y >= a[2] && y <= b[2]) { const t = (y - a[2]) / Math.max(1e-6, b[2] - a[2]); return a[1] + (b[1] - a[1]) * t; }
  }
  return prof[prof.length - 1][1];
};
// Torso profile for an outfit type: the base model profile, extended down
// for long garments (robe/labcoat to the ankles, dress to a flared hem).
const torsoProfile = (B, O) => {
  const prof = B.prof.map((p) => [...p]);
  if (O.type === 'robe') prof.unshift([0.30, 0.19, 0.10], [0.28, 0.18, 0.30], [0.24, 0.16, 0.50]);
  else if (O.type === 'labcoat') prof.unshift([0.26, 0.17, 0.15], [0.24, 0.16, 0.35], [0.22, 0.15, 0.50]);
  else if (O.type === 'dress') prof.unshift([0.30, 0.19, 0.35], [0.26, 0.17, 0.50]);
  return prof;
};

// Rotate every point of mesh m about pivot p by matrix M.
const rotAbout = (m, p, M) => { for (const f of m.faces) f.p = f.p.map((q) => { const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], r = matVec(M, d); return [r[0] + p[0], r[1] + p[1], r[2] + p[2]]; }); return m; };
const rotDir = (rx, ry, rz) => matVec(eulerMat(rx, ry, rz), [0, -1, 0]);

// ---------------------------------------------------------------- face (head-local: origin = head centre, +Z = face)
// Place a small feature mesh so its local +Z faces along the head-surface
// radial direction at (x, y, z) (v1.11 fix 7): face features built as flat
// discs facing +Z were thin in Z but wide in X, so in profile the wide edge
// stuck out ~0.025 past the head sphere and read as a black dot on the
// cheek. A feature whose short axis points along the local radial direction
// lies in the tangent plane and stays on the face from every angle.
// The temp mesh is built around the origin, rotated, then moved to (x,y,z).
const onFace = (t, x, y, z) => {
  const r = Math.hypot(x, y, z) || 1, dx = x / r, dy = y / r;
  const rx = -Math.asin(clamp(dy, -1, 1)) * 180 / Math.PI;
  const ry = Math.asin(clamp(dx / Math.cos(rx * Math.PI / 180), -1, 1)) * 180 / Math.PI;
  t.xform(eulerMat(rx, ry, 0), [x, y, z]);
  return t;
};
function face3D(m, F, look) {
  const skin = look.skin, dark = INK;
  const eyeY = 0.03 + (F.eyeY || 0) * 0.015, eyeX = (F.eyeX || 0) * 0.02;
  const open = clamp((F.eyeOpen ?? 1) * (1 - (F.blink || 0)), 0.06, 1.4), hap = clamp(F.happy || 0);
  [-1, 1].forEach((s) => {
    const ex = s * 0.105 + eyeX, ey = eyeY;
    // Eyes and brows sit in the tangent plane of the head sphere (onFace,
    // v1.11 fix 7): the old flat discs facing +Z were thin in Z but 0.068
    // wide in X, so in profile the wide edge stuck out ~0.025 past the head
    // surface and read as a black dot on the cheek. (The earlier z 0.262 ->
    // 0.254 change alone did not fix it — the zoomed f400 check still showed
    // the pill, because the protrusion is in X, not Z.)
    if (hap < 1) { const t = new Mesh(); t.sphere(0, 0, 0, 0.034, dark, { r: [0.034, 0.034 * open, 0.014], seg: [8, 6], lw: 2, bias: -0.01 }); m.merge(onFace(t, ex, ey, 0.254)); }
    if (hap > 0.05) { const t = new Mesh(); t.torus(0, 0, 0, 0.034, 0.008, dark, { arc: [Math.PI * 1.12, Math.PI * 1.88], seg: [8, 5], lw: 2, bias: -0.01 }); m.merge(onFace(t, ex, ey + 0.01, 0.254)); }
    // brow (rotated by browAngle, mirrored per side) — seated on the head
    // surface (z 0.235; the surface at the brow is ~0.228, so a floating bar
    // in profile was the old z 0.255).
    const by = ey + 0.09 + (F.browY || 0) * 0.002, ba = (F.browAngle || 0) * (s > 0 ? -1 : 1);
    { const t = new Mesh(); t.box(0, 0, 0, 0.085, 0.012, 0.012, dark, { tf: { rz: ba }, lw: 2, bias: -0.01 }); m.merge(onFace(t, ex, by, 0.235)); }
    // blush
    // blush (v1.10.2 fix): flat colour, no 3D shade — it is a soft makeup
    // mark, not a solid object; the per-face gradient cut a visible facet
    // grid across the tiny translucent sphere in close-up.
    if ((F.blush || 0) > 0.01) m.sphere(s * 0.175, -0.05, 0.222, 0.045, '#ff7a96', { r: [0.045, 0.032, 0.018], alpha: clamp(0.55 * F.blush, 0, 0.85), seg: [12, 8], lw: 0, shade: false });
  });
  if ((F.tear || 0) > 0.05) m.sphere(0.125, -0.06, 0.245, 0.02, '#6ec8ff', { r: [0.014, 0.024, 0.012], alpha: clamp(F.tear, 0, 1), lw: 0 });
  if ((F.sweat || 0) > 0.05) m.sphere(0.24, 0.10, 0.20, 0.028, '#78d2ff', { r: [0.02, 0.032, 0.014], alpha: clamp(F.sweat, 0, 1), lw: 0 });
  // mouth
  const my = -0.13, mw = 0.05 * (F.mouthW || 1), c = F.mouthCurve ?? 0.35, o = clamp(F.mouthOpen || 0);
  // mouth — smile arc when mouthOpen is low, open mouth (dark red) when high.
  // All built in the tangent plane via onFace (v1.11 fix 7) so the mouth
  // never sticks out of the face in profile either.
  if (o > 0.06) {
    // Open mouth: kept small and flat so it never reads as a big red hole,
    // especially in profile (v1.10.1 fix — the laugh mouth was a red oval).
    { const t = new Mesh(); t.sphere(0, 0, 0, 0.05, '#6a1a26', { r: [mw * 0.9, 0.018 + o * 0.028, 0.010], seg: [10, 6], lw: 2, bias: -0.01 }); m.merge(onFace(t, 0, my - 0.01, 0.232)); }
    if (o > 0.4) { const t = new Mesh(); t.sphere(0, 0, 0, 0.03, '#ff8a9a', { r: [mw * 0.45, 0.012, 0.008], seg: [8, 5], lw: 0, bias: -0.01 }); m.merge(onFace(t, 0, my - 0.03, 0.238)); }
  } else if (c >= 0) { const t = new Mesh(); t.torus(0, 0, 0, 0.05, 0.009, dark, { arc: [Math.PI * (1.15 + c * 0.05), Math.PI * (1.85 - c * 0.05)], seg: [10, 5], lw: 2, bias: -0.01 }); m.merge(onFace(t, 0, my + 0.01, 0.246)); }
  else { const t = new Mesh(); t.torus(0, 0, 0, 0.05, 0.009, dark, { arc: [Math.PI * 0.12, Math.PI * 0.88], seg: [10, 5], lw: 2, bias: -0.01 }); m.merge(onFace(t, 0, my - 0.03, 0.246)); }
  // face accessories
  const acc = look.acc || [];
  if (acc.includes('glasses') || acc.includes('sunglasses')) {
    if (acc.includes('glasses')) {
      [-1, 1].forEach((s) => { const t = new Mesh(); t.torus(0, 0, 0, 0.072, 0.007, dark, { seg: [12, 5], lw: 2, bias: -0.01 }); m.merge(onFace(t, s * 0.105, eyeY, 0.254)); });
      { const t = new Mesh(); t.limb([-0.033, 0, 0], [0.033, 0, 0], 0.006, dark, { bias: -0.01 }); m.merge(onFace(t, 0, eyeY, 0.254)); }
    } else {
      [-1, 1].forEach((s) => { const t = new Mesh(); t.box(0, 0, 0, 0.135, 0.075, 0.012, dark, { lw: 2, bias: -0.01 }); m.merge(onFace(t, s * 0.105, eyeY, 0.254)); });
      { const t = new Mesh(); t.box(0, 0, 0, 0.05, 0.012, 0.012, dark, { lw: 2, bias: -0.01 }); m.merge(onFace(t, 0, eyeY, 0.254)); }
    }
  }
  if (acc.includes('goggles')) { [-1, 1].forEach((s) => m.cyl(s * 0.105, 0.17, 0.24, 0.062, 0.062, 0.03, '#78dcff', { alpha: 0.75, seg: [10], lw: 2 })); m.box(0, 0.17, 0.24, 0.24, 0.02, 0.01, '#e08a2a', { lw: 2 }); }
  if (acc.includes('mask')) m.box(0, -0.09, 0.245, 0.30, 0.15, 0.025, '#e8f4fa', { lw: 2 });
  if (acc.includes('mustache')) m.sphere(0, -0.055, 0.25, 0.05, look.hair?.color || '#3a2a1a', { r: [0.10, 0.028, 0.025], seg: [10, 6], lw: 2 });
  if (acc.includes('beard')) m.sphere(0, -0.17, 0.17, 0.22, look.hair?.color || '#3a2a1a', { r: [0.19, 0.15, 0.12], seg: [10, 7], lw: 2 });
  if (acc.includes('eyepatch')) { const t = new Mesh(); t.sphere(0, 0, 0, 0.05, dark, { r: [0.055, 0.05, 0.015], seg: [8, 6], lw: 2, bias: -0.01 }); m.merge(onFace(t, 0.105, 0.03, 0.254)); m.box(0, 0.10, 0.246, 0.42, 0.014, 0.01, dark, { tf: { rz: -8 }, lw: 2, bias: -0.01 }); }
  if (acc.includes('flower')) { for (let i = 0; i < 5; i++) { const a = i * 1.2566; m.sphere(0.20 + Math.cos(a) * 0.035, 0.17 + Math.sin(a) * 0.035, 0.20, 0.022, '#ff8fb8', { seg: [6, 5], lw: 1 }); } m.sphere(0.20, 0.17, 0.20, 0.016, '#f2c230', { seg: [6, 5], lw: 1 }); }
  if (acc.includes('freckles')) { [[-0.06, 0.06], [-0.045, 0.075], [0.06, 0.06], [0.045, 0.075]].forEach(([x, y]) => m.sphere(x, y, 0.258, 0.008, '#965232', { alpha: 0.6, seg: [5, 4], lw: 0 })); }
}

// ---------------------------------------------------------------- hair + hats (head-local)
// ================================================================
// Real hair 4D (v1.14) — strand system + motion.
// The old solid dome reads as one smooth helmet: every style has the
// same silhouette, so men looked like women and every haircut looked
// like a bowl. Strands break the shell into fine locks with colour
// variation, and the tips sway with the walk, the head and the wind.
// Everything here is built from the existing mesh primitives (quads
// in a Mesh) — no physics engine, no outside library — and the strand
// count is capped so a 31 s demo still renders in a sane time.
// Deterministic hash: Math.random() would make every strand jump to a
// new place every frame (flicker), so each strand's jitter is a pure
// function of its index.
// ================================================================
// Local vector helpers (mesh3d.js has its own but does not export them).
const vsub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const vcross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const vnorm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const hrnd = (i, s = 0) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
// Head-sphere point: th deg from the top pole, ph deg around (0 = face
// +Z, 90 = +X right side, 180 = back, 270 = -X). Head radius ~0.295.
const sphPt = (th, ph, r) => { const t = th * D2R, p = ph * D2R; return [r * Math.sin(t) * Math.sin(p), r * Math.cos(t), r * Math.sin(t) * Math.cos(p)]; };
// Sway offset of a free strand tip: step bounce (2 bumps per walk cycle,
// synced to the body bob in actorOpts), wind (slow sine in time) and a
// tiny idle sway so the hair is never frozen solid. |sway| stays small
// (<= ~0.02 m) so tips never poke through the face or the neck.
const swayVec = (S, i, k = 1) => {
  const step = Math.sin(4 * Math.PI * S.phase + i * 1.7);
  const wind = Math.sin(S.t * 0.09 + i * 2.3);
  const idle = Math.sin(S.t * 0.05 + i * 1.3);
  const amp = (0.0025 + S.moving * 0.011 + S.wind * 0.009) * k;
  const dx = amp * (0.65 * step + 0.35 * wind) + 0.0015 * idle;
  const dz = -(S.moving * 0.007 + S.wind * 0.005) - amp * 0.3 * Math.cos(4 * Math.PI * S.phase + i);
  return [dx, 0, dz];
};
// A ribbon: a V-folded strip (two quads meeting at a slightly raised
// ridge) along a centreline. The ridge catches the light, the 1px ink
// on the outline separates the locks — together they read as strands
// instead of one flat sheet. dbl:true so the face is never culled by a
// winding mistake; bias -0.03 draws strands just after the dome.
const ribbon = (m, pts, w0, w1, col, o = {}) => {
  const fold = o.fold ?? 0.0035;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    const dir = vnorm(vsub(b, a));
    const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    let side = vcross(dir, mid); const sl = Math.hypot(side[0], side[1], side[2]) || 1; side = [side[0] / sl, side[1] / sl, side[2] / sl];
    const rl = Math.hypot(mid[0], mid[1], mid[2]) || 1; const rad = [mid[0] / rl, mid[1] / rl, mid[2] / rl];
    const wa = (w0 + (w1 - w0) * (i / (pts.length - 1))) / 2, wb = (w0 + (w1 - w0) * ((i + 1) / (pts.length - 1))) / 2;
    const rA = [a[0] + rad[0] * fold, a[1] + rad[1] * fold, a[2] + rad[2] * fold];
    const rB = [b[0] + rad[0] * fold, b[1] + rad[1] * fold, b[2] + rad[2] * fold];
    const eL = (p, w) => [p[0] - side[0] * w, p[1] - side[1] * w, p[2] - side[2] * w];
    const eR = (p, w) => [p[0] + side[0] * w, p[1] + side[1] * w, p[2] + side[2] * w];
    m.add([eL(a, wa), rA, rB, eL(b, wb)], col, { lw: 1, dbl: true, bias: -0.03 });
    m.add([rA, eR(a, wa), eR(b, wb), rB], col, { lw: 1, dbl: true, bias: -0.03 });
  }
};
// Surface flow strands: thin locks combed from the crown toward the
// hairline / the back, lying just above the dome (r 0.2965 -> 0.3005).
// Two sets: FRONT (ph -50..50 — the texture the front camera sees) and
// BACK (ph 100..260, combed further down, for the 3/4 + back views).
// Round 1 put them only on the sides/back (ph 55..305), so the dome
// front stayed a smooth shell and the side strands read as edge-on
// scratches. The tip gets 40% of the sway; the root stays glued.
const flowStrands = (m, cols, S, o = {}) => {
  const n = o.n ?? 20, th1 = o.th1 ?? 58;
  const frontN = Math.round(n * 0.6), backN = n - frontN;
  for (let i = 0; i < frontN; i++) {
    const u = hrnd(i, 7), v = hrnd(i, 13);
    const ph = -50 + u * 100, r0 = (o.th0 ?? 12) + v * 18, r1 = th1 + (hrnd(i, 29) - 0.5) * 10;
    const dph = (hrnd(i, 41) - 0.5) * 24;
    const p0 = sphPt(r0, ph, 0.2965);
    const p1 = sphPt(r0 + (r1 - r0) * 0.55, ph + dph * 0.5, 0.2985);
    const p2 = sphPt(r1, ph + dph, 0.3005);
    const sw = swayVec(S, i, 0.4); p2[0] += sw[0]; p2[2] += sw[2];
    ribbon(m, [p0, p1, p2], o.w0 ?? 0.016, o.w1 ?? 0.006, cols[i % cols.length], {});
  }
  for (let i = 0; i < backN; i++) {
    const u = hrnd(i, 17), v = hrnd(i, 19);
    const ph = 100 + u * 160, r0 = 15 + v * 15, r1 = th1 + 35 + (hrnd(i, 23) - 0.5) * 12;
    const dph = (hrnd(i, 31) - 0.5) * 20;
    const p0 = sphPt(r0, ph, 0.2965);
    const p1 = sphPt(r0 + (r1 - r0) * 0.55, ph + dph * 0.5, 0.2985);
    const p2 = sphPt(r1, ph + dph, 0.3005);
    const sw = swayVec(S, 50 + i, 0.4); p2[0] += sw[0]; p2[2] += sw[2];
    ribbon(m, [p0, p1, p2], o.w0 ?? 0.016, o.w1 ?? 0.006, cols[(i + 1) % cols.length], {});
  }
};
// Fringe strands: short wisps hanging just below the hairline edge.
// Round 1 kept them at r 0.299..0.301 all the way down, but the forehead
// curves AWAY below the hairline (skin r 0.28), so the tips floated
// 0.024 in front of the face and read as sticks. Now the radius SHRINKS
// down the strand (0.2965 -> 0.290 -> 0.2855) so the lock hugs the
// forehead, and the ribbon is wider (0.015 -> 0.006) so it reads as hair,
// not a needle. Tips stay above the brows (thEdge+6 -> y ~0.125).
const fringeStrands = (m, cols, S, thEdge, o = {}) => {
  const n = o.n ?? 10;
  for (let i = 0; i < n; i++) {
    const ph = -40 + (i / (n - 1)) * 80 + (hrnd(i, 53) - 0.5) * 5;
    const p0 = sphPt(thEdge - 4, ph, 0.2965);
    const p1 = sphPt(thEdge + 3, ph + (hrnd(i, 59) - 0.5) * 4, 0.290);
    const p2 = sphPt(thEdge + 6, ph + (hrnd(i, 61) - 0.5) * 6, 0.2855);
    const sw = swayVec(S, 100 + i, 1); p1[0] += sw[0] * 0.4; p1[2] += sw[2] * 0.4; p2[0] += sw[0]; p2[2] += sw[2];
    ribbon(m, [p0, p1, p2], 0.015, 0.006, cols[(i + 2) % cols.length], {});
  }
};
// Drape strands: locks running down a long-hair / hijab drape (back and
// sides only, ph 60..300). Round 1 used flat ribbons: a ribbon lying on
// the drape's side is seen EDGE-ON from the front, so the locks read as
// thin black wires hanging in the air. Now they are TUBES (two limb
// segments) — a tube has the same projected width from every angle, so
// the lock reads as a lock from the front, the side and the back. The
// drape radius flares with depth; rAt is a linear fit of the lathe
// profile (0.295 at y 0.02 -> ~0.35 at the bottom).
const drapeStrands = (m, cols, S, bot, o = {}) => {
  const n = o.n ?? 12;
  const rAt = (y) => 0.295 + Math.max(0, 0.02 - y) * 0.11;
  for (let i = 0; i < n; i++) {
    const ph = 60 + (i / (n - 1)) * 240 + (hrnd(i, 67) - 0.5) * 10;
    const sp = ph * D2R;
    const p0 = sphPt(95, ph, 0.2965);
    const y1 = -0.12, r1 = rAt(y1) + 0.004, p1 = [r1 * Math.sin(sp), y1, r1 * Math.cos(sp)];
    const y2 = bot * 0.6, r2 = rAt(y2) + 0.004, p2 = [r2 * Math.sin(sp), y2, r2 * Math.cos(sp)];
    const y3 = bot + 0.03, r3 = rAt(bot) + 0.004, p3 = [r3 * Math.sin(sp), y3, r3 * Math.cos(sp)];
    const sw = swayVec(S, 200 + i, 1); p2[0] += sw[0] * 0.5; p2[2] += sw[2] * 0.5; p3[0] += sw[0]; p3[2] += sw[2];
    const col = cols[i % cols.length];
    m.limb(p0, p1, 0.006, col, { joint: 0.006, lw: 1 });
    m.limb(p1, p2, 0.006, col, { joint: 0.006, lw: 1 });
    m.limb(p2, p3, 0.005, col, { joint: 0.005, lw: 1 });
  }
};
// A lathe drape whose hem swings: shear grows linearly from the top
// (fixed at the head) to the bottom — steps push it forward/back, wind
// leans it sideways. Built in a temp mesh so the shear touches only
// this drape; the v1.13 winding fix (full sheet, not two flaps) is
// preserved because the lathe itself is unchanged.
const drapeLathe = (m, cx, cy, cz, profile, col, o, S) => {
  const tmp = new Mesh();
  tmp.lathe(cx, cy, cz, profile, col, o);
  const yTop = profile[profile.length - 1][2];
  const kx = S.wind * 0.05 + (S.moving * 0.02 + S.wind * 0.02) * Math.sin(4 * Math.PI * S.phase + 1.2);
  const kz = -(S.moving * 0.025 + S.wind * 0.015) - S.moving * 0.01 * Math.sin(4 * Math.PI * S.phase);
  if (Math.abs(kx) + Math.abs(kz) > 0.0005) {
    for (const f of tmp.faces) for (const p of f.p) { const k = Math.min(1, Math.max(0, (yTop - p[1]) / 0.5)); p[0] += kx * k; p[2] += kz * k; }
  }
  m.merge(tmp);
  return m;
};

// Top sweep strands: locks combed from the hairline over the crown
// toward the back — the swept top of a pompadour / quiff / undercut.
// Round 1 put the mid point at a fixed height (topY) ABOVE the dome,
// so the strands stuck up like a crown of thorns. Now they follow the
// dome sphere (r 0.302) from the hairline over the crown to the back
// side — except for a real volume ball (pompadour, topY given), where
// the mid point rides on the ball itself. The tip falls at the back
// with full sway; the root stays glued to the hairline.
const sweepStrands = (m, cols, S, o = {}) => {
  const n = o.n ?? 6;
  for (let i = 0; i < n; i++) {
    const ph = -35 + (i / (n - 1)) * 70 + (hrnd(i, 71) - 0.5) * 6;
    const p0 = sphPt(52, ph, 0.3005);
    let p1, p2;
    if (o.topY) { p1 = [p0[0] * 0.9, o.topY, 0.08]; p2 = [p0[0] * 0.8, o.topY - 0.03, o.backZ ?? -0.12]; }
    else { p1 = sphPt(25, ph * 0.7, 0.302); p2 = sphPt(55, ph + 120, 0.302); }
    const sw = swayVec(S, 300 + i, 1); p1[0] += sw[0] * 0.4; p1[2] += sw[2] * 0.4; p2[0] += sw[0]; p2[2] += sw[2];
    ribbon(m, [p0, p1, p2], 0.014, 0.005, cols[i % cols.length], {});
  }
};
// Curl arcs: a short arc ribbon over the top of each curl ball, so a
// curl reads as a lock, not a smooth ball.
const curlArcs = (m, cols, S, balls, o = {}) => {
  for (let i = 0; i < balls.length; i++) {
    const [bx, by, bz, r] = balls[i];
    const p0 = [bx - r * 0.7, by + r * 0.6, bz + r * 0.3];
    const p1 = [bx, by + r * 0.95, bz + r * 0.3];
    const p2 = [bx + r * 0.7, by + r * 0.6, bz + r * 0.3];
    const sw = swayVec(S, 400 + i, 0.7); p2[0] += sw[0]; p2[2] += sw[2];
    ribbon(m, [p0, p1, p2], 0.012, 0.005, cols[i % cols.length], {});
  }
};
function hair3D(m, H, skin, S = { t: 0, phase: 0, moving: 0, wind: 0.15 }) {
  if (!H || !H.style || H.style === 'none') return;
  const s = H.style;
  // Grandparent styles default to grey/white hair when no colour is given
  // (v1.13): a grandpa/grandma reads as elderly from the hair colour alone.
  const GRAY_DEF = { grandpa: '#e8ecf0', balding: '#e8ecf0', 'grandma-bun': '#e8ecf0', 'grandma-bob': '#d8dce4' };
  const c = H.color || GRAY_DEF[s] || '#3a2a1a';
  // bias -0.02 (v1.10.2, hair-slit fix): the dome is a thin shell 0.015
  // outside the skin sphere — without the bias the painter's sort flips
  // dome quads behind skin quads near the seams and skin shows through
  // as tan slits in the hair (orbit close-up).
  const dome = (th1, ph0 = 45, ph1 = 315, r = 0.295) => m.sphere(0, 0, 0, r, c, { th: [0, th1 * D2R], ph: [ph0 * D2R, ph1 * D2R], seg: [20, 12], lw: 3, bias: -0.02 });
  // Fringe / hairline (v1.12): a front patch that closes the dome's front
  // gap (ph -45..45) down to a natural hairline. Before v1.12 the whole
  // upper forehead was bare skin — from the front the character read as
  // bald (Ade, 28 Nov 2026: "rambut nya lebih bagus jangan sampai bagian
  // atas dahi kosong"). The patch is a sphere patch at the SAME radius and
  // centre as the dome, with its th steps matched to the dome's lat grid
  // (th1/12), so its side edges coincide exactly with the dome's front
  // edges (keyOf merges them — no seam line at the temples) and only the
  // lower edge is inked: that edge IS the hairline. Hairline height (head
  // r 0.27, hairline y = 0.295*cos(thEdge)): 58 deg -> y 0.156 (natural
  // short), 67 deg -> y 0.117 (low fringe, just above the brows at 0.12),
  // 48 deg -> y 0.197 (elder, higher/receding but still covered).
  const fringe = (thEdgeDeg, th1, ph0 = -45, ph1 = 45, r = 0.295) => {
    const step = th1 / 12, nLat = Math.max(1, Math.round(thEdgeDeg / step));
    const nLon = Math.max(2, Math.round((ph1 - ph0) / 15));
    m.sphere(0, 0, 0, r, c, { th: [0, nLat * step * D2R], ph: [ph0 * D2R, ph1 * D2R], seg: [nLon, nLat], lw: 3, bias: -0.02 });
  };
  // 3 strand shades (v1.14): base, darker, lighter — locks alternate so
  // the hair is never one flat colour.
  const cols = [c, shade(c, 0.78), shade(c, 1.15)];
  // Masculine hairline (v1.14): the temples recede ~10 deg, so the
  // hairline has square corners instead of a smooth round arc — the
  // straight v1.12 fringe is what made men's hair read as a girl's bob.
  // The side patches meet the dome at ph ±45 (double-covered, same
  // colour, harmless); the step between the centre patch (down to
  // thEdge) and the side patches (thEdge-10) is a bare temple triangle
  // — short sides, like a real men's cut. partPh splits the centre
  // patch for a side part.
  const fringeMasc = (thEdge, th1, partPh = null, phOut = 55) => {
    if (partPh === null) { fringe(thEdge, th1, -28, 28); } else { fringe(thEdge, th1, -22, 28); fringe(thEdge - 10, th1, -28, -22); }
    fringe(thEdge - 10, th1, -phOut, -28); fringe(thEdge - 10, th1, 28, phOut);
  };
  // Grey flecks (v1.13, H.gray): a few small light-grey balls half-buried
  // in the dome at the temples — a parent's first grey hairs. Centres sit
  // at radial ~0.29 (r 0.022), so they hug the dome like the comma curl
  // (round 1 tried balls in FRONT of the fringe and they read as balls
  // stuck on the forehead — the v1.12 lesson). Only called for
  // parent/adult styles, at the end of their branches.
  const grayFlecks = () => {
    if (!H.gray) return;
    const g = '#e8ecf0';
    [[-0.27, 0.06, 0.10], [0.27, 0.06, 0.10], [-0.28, -0.02, 0.06], [0.28, -0.02, 0.06], [-0.24, 0.13, 0.12], [0.24, 0.13, 0.12]].forEach(([x, y, z]) => m.sphere(x, y, z, 0.022, g, { seg: [6, 5], lw: 1 }));
  };
  if (s === 'afro') {
    // Afro (v1.12 fix): the old full sphere (r 0.36, no th/ph) enclosed
    // the whole head — the face was completely hidden behind the ball.
    // Now a patchwork sphere (same centre/radius throughout, so shared
    // edges merge): big puff over the top/sides/back (ph 55..305, th
    // 0..125) + a front band down to a hairline at y ~0.17, leaving the
    // face open. Both patches use th steps of 125/12 = 10.42 deg.
    const R = 0.365, cy = 0.06, cz = -0.04;
    m.sphere(0, cy, cz, R, c, { th: [0, 125 * D2R], ph: [55 * D2R, 305 * D2R], seg: [20, 12], lw: 3, bias: -0.02 });
    m.sphere(0, cy, cz, R, c, { th: [0, 7 * (125 / 12) * D2R], ph: [-55 * D2R, 55 * D2R], seg: [10, 7], lw: 3, bias: -0.02 });
    // Curl arcs on the puff (v1.14): short sideways arcs lying on the
    // puff surface (r 0.368 around the puff centre) — texture on the
    // big smooth ball, so it reads as curls, not a helmet.
    for (let i = 0; i < 8; i++) {
      const ph = -60 + i * 17 + (hrnd(i, 83) - 0.5) * 8, th = 35 + hrnd(i, 89) * 35;
      const q = (t, p) => { const v = sphPt(t, p, 0.368); return [v[0], 0.06 + v[1], -0.04 + v[2]]; };
      ribbon(m, [q(th, ph - 8), q(th - 4, ph), q(th, ph + 8)], 0.016, 0.007, cols[i % cols.length], {});
    }
    return;
  }
  if (s === 'mohawk') {
    // Fin (v1.12, round 3): a triangular prism — thin in X, triangular
    // profile in the YZ plane (apex top-centre, base front-to-back along
    // the head). The wedge in round 2 had its ridge along Z, so from the
    // side it read as a flat-topped rectangle. The fin's two big faces
    // are triangles facing +-X (winding checked: normals outward).
    // Shaved sides: the dome only covers ph 70..290, so the sides of the
    // head are bare skin and the strip stands alone.
    const fw = 0.05, fy0 = 0.22, fy1 = 0.40, fz = 0.17;
    m.add([[-fw, fy0, -fz], [-fw, fy0, fz], [-fw, fy1, 0]], c, { lw: 3 });
    m.add([[fw, fy0, fz], [fw, fy0, -fz], [fw, fy1, 0]], c, { lw: 3 });
    m.add([[fw, fy1, 0], [-fw, fy1, 0], [-fw, fy0, fz], [fw, fy0, fz]], c, { lw: 3 });
    m.add([[-fw, fy1, 0], [fw, fy1, 0], [fw, fy0, -fz], [-fw, fy0, -fz]], c, { lw: 3 });
    dome(70, 70, 290);
    fringe(58, 70, -18, 18);
    // Crest strands along the fin ridge (v1.14): two ribbons lying on the
    // ridge, front + back halves — they catch the light and break the
    // flat prism look; the tips sway.
    for (let i = 0; i < 2; i++) {
      const z0 = i === 0 ? 0.16 : 0, z1 = i === 0 ? 0.02 : -0.16;
      const p0 = [0, 0.24, z0], p1 = [0, 0.385, (z0 + z1) / 2], p2 = [0, 0.30, z1];
      const sw = swayVec(S, 500 + i, 0.8); p2[0] += sw[0]; p2[2] += sw[2];
      ribbon(m, [p0, p1, p2], 0.018, 0.008, cols[i % cols.length], {});
    }
    fringeStrands(m, cols, S, 58, { n: 6 });
    return;
  }
  // --- Modern styles (v1.12, round 4) — "gaya kita jaman sekarang" (Ade,
  // 28 Nov 2026). Every one keeps the fringe: the upper forehead is always
  // covered by a natural hairline. The differences are the volume on top
  // and the sides.
  if (s === 'undercut') {
    // Short sides (dome ph 60..300 leaves the front-sides open) + a long
    // top swept to one side. The fringe spans ph -60..60 so its side edges
    // meet the dome's front edges — no skin slit at the temple.
    dome(100, 60, 300);
    fringeMasc(58, 100, null, 60);
    m.sphere(0.10, 0.24, 0.14, 0.10, c, { r: [0.10, 0.06, 0.06], seg: [10, 8], lw: 2 });
    flowStrands(m, cols, S, { n: 16, th1: 55 });
    fringeStrands(m, cols, S, 58, { n: 8 });
    sweepStrands(m, cols, S, { n: 5 });
    return;
  }
  if (s === 'pompadour') {
    // Big volume swept up at the front: a large flattened ball on top of
    // the dome's front, rising above the hairline like a quiff.
    dome(100);
    fringe(58, 100);
    // Flatter and wider than the v1.12 ball (y-radius 0.085): the tall
    // round ball read as a bun/topknot from the front in the hair_demo.
    m.sphere(0, 0.29, 0.06, 0.14, c, { r: [0.15, 0.06, 0.11], seg: [12, 10], lw: 3 });
    flowStrands(m, cols, S, { n: 16, th1: 55 });
    fringeStrands(m, cols, S, 58, { n: 8 });
    // Strands over the pompadour ball (v1.14): short locks following the
    // ball's ellipsoid surface (centre (0,0.29,0.06), radii (0.15,0.06,
    // 0.11), scaled 1.02 so the locks sit just above it). The straight
    // chord version floated in front of the ball and read as spikes.
    for (let i = 0; i < 5; i++) {
      const ph = -30 + i * 15 + (hrnd(i, 103) - 0.5) * 5;
      const bp = (th, p) => { const t = th * D2R, q = p * D2R; return [0.152 * Math.sin(t) * Math.sin(q), 0.29 + 0.061 * Math.cos(t), 0.06 + 0.112 * Math.sin(t) * Math.cos(q)]; };
      const p0 = bp(75, ph), p1 = bp(35, ph * 0.8), p2 = bp(75, 180 - ph * 0.5);
      const sw = swayVec(S, 310 + i, 0.8); p2[0] += sw[0]; p2[2] += sw[2];
      ribbon(m, [p0, p1, p2], 0.014, 0.005, cols[i % cols.length], {});
    }
    return;
  }
  if (s === 'twoblock') {
    // Long top like a cap over the dome (the dome IS the short under-layer).
    // Flatter and wider than the pompadour, centred instead of swept forward.
    dome(100);
    fringe(58, 100);
    m.sphere(0, 0.25, 0.0, 0.14, c, { r: [0.14, 0.065, 0.12], seg: [12, 10], lw: 3 });
    flowStrands(m, cols, S, { n: 16, th1: 55 });
    fringeStrands(m, cols, S, 58, { n: 8 });
    sweepStrands(m, cols, S, { n: 5 });
    return;
  }
  if (s === 'comma') {
    // A comma curl: a small ball dipping down at the right of the hairline
    // with a tiny tail — the fringe underneath still covers the forehead.
    dome(100);
    fringe(58, 100);
    // Curl balls ON the fringe surface (round 3: balls centred in FRONT of
    // the fringe hung below its lower edge and read as balls on the
    // forehead). Fringe surface z at (0.11, 0.19) is ~0.197, at (0.17, 0.15)
    // ~0.189 — the balls hug it. Main curl stays above the fringe's lower
    // edge (bottom y 0.16 > 0.156); the tail dips just below it at the
    // temple, as a comma curl should.
    m.sphere(0.11, 0.19, 0.20, 0.042, c, { r: [0.042, 0.03, 0.015], seg: [8, 6], lw: 2 });
    m.sphere(0.17, 0.15, 0.19, 0.03, c, { r: [0.03, 0.022, 0.012], seg: [7, 5], lw: 2 });
    flowStrands(m, cols, S, { n: 16, th1: 55 });
    fringeStrands(m, cols, S, 58, { n: 8 });
    return;
  }
  if (s === 'wolfcut') {
    // Shaggy layers: small tufts sticking out below the dome's lower edge
    // at the sides and back, plus two spikes on top.
    dome(100);
    fringe(58, 100);
    // Shaggy layers: tufts BELOW the dome's lower edge (y -0.05) at the
    // sides and back, so they stick out past the dome's silhouette (round 4:
    // tufts at y -0.05, x ±0.26 sat inside the dome's silhouette and the
    // 3/4 view read as a bowl cut).
    [[-0.28, -0.12, -0.05], [0.28, -0.12, -0.05], [-0.18, -0.10, -0.24], [0.18, -0.10, -0.24], [0, -0.08, -0.29]].forEach(([x, y, z]) => m.sphere(x, y, z, 0.075, c, { seg: [7, 5], lw: 2 }));
    flowStrands(m, cols, S, { n: 16, th1: 55 });
    fringeStrands(m, cols, S, 58, { n: 8 });
    drapeStrands(m, cols, S, -0.14, { n: 10 });
    return;
  }
  if (s === 'curtain') {
    // Centre part, built from the fringe itself — NO separate masses
    // (rounds 2–3: wing balls read as buns, then as a brim). The hairline
    // is HIGHER in the middle (thEdge 48, y 0.197) and LOWER at the sides
    // (thEdge 58, y 0.156): the hair parts in the middle and sweeps to both
    // sides. The thin skin slit between the patches IS the part line.
    // Side fringes run to ph ±55° so they overlap the dome's front edges
    // (ph ±45°) — no skin slit at the temples. Part slit ph ±3° (round 4:
    // ±6° read as a rectangular bald notch, not a part line).
    dome(100);
    fringe(58, 100, -55, -3);
    fringe(58, 100, 3, 55);
    fringe(48, 100, -3, 3);
    flowStrands(m, cols, S, { n: 16, th1: 55 });
    fringeStrands(m, cols, S, 58, { n: 8 });
    return;
  }
  if (s === 'buzz') {
    // Very short: a thin dome close to the head (r 0.292) that ends above
    // the ears (th 75), so the ears show — the hair is still a full cap
    // over the forehead, just barely there.
    dome(75, 45, 315, 0.292);
    fringe(58, 75, -45, 45, 0.292);
    flowStrands(m, cols, S, { n: 12, w0: 0.012, th1: 55 });
    fringeStrands(m, cols, S, 58, { n: 8 });
    return;
  }
  if (s === 'crop') {
    // Textured crop: short dome + fringe + five small messy balls on top.
    dome(100);
    fringe(58, 100);
    [[0, 0.28, 0.05], [-0.10, 0.27, 0.05], [0.10, 0.27, 0.05], [-0.05, 0.28, -0.08], [0.05, 0.28, -0.08]].forEach(([x, y, z]) => m.sphere(x, y, z, 0.045, c, { r: [0.045, 0.032, 0.045], seg: [7, 5], lw: 2 }));
    flowStrands(m, cols, S, { n: 16, th1: 55 });
    fringeStrands(m, cols, S, 58, { n: 8 });
    return;
  }
  if (s === 'wavy') {
    // Long wavy: the long drape (same lathe as 'long') + wave balls down
    // both sides, sitting on the drape's surface (radial distance from the
    // lathe axis, not from the origin).
    dome(115);
    fringe(58, 115);
    // Lathe drape (v1.11, winding fixed v1.13): the profile MUST be listed
    // bottom -> top (the lathe's contract, like cyl and the torso) — v1.11
    // listed it top -> bottom, so the faces wound inward and the drape's
    // back-centre was backface-culled from behind (the hijab read as two
    // flaps from the back). Same fix for the long/bob/wavy drapes.
    // v1.14: drapeLathe — the hem swings with the steps and the wind.
    drapeLathe(m, 0, 0, -0.02, [[0.35, 0.35, -0.45], [0.33, 0.33, -0.27], [0.31, 0.31, -0.12], [0.295, 0.295, 0.02]], c, { seg: 24, ph: [50 * D2R, 310 * D2R], lw: 3, bias: -0.02 }, S);
    [[-0.29, -0.05, -0.10], [0.29, -0.05, -0.10], [-0.31, -0.20, -0.12], [0.31, -0.20, -0.12], [-0.32, -0.35, -0.10], [0.32, -0.35, -0.10]].forEach(([x, y, z]) => m.sphere(x, y, z, 0.065, c, { seg: [7, 5], lw: 2 }));
    flowStrands(m, cols, S, { n: 14, th1: 60 });
    fringeStrands(m, cols, S, 58, { n: 8 });
    drapeStrands(m, cols, S, -0.45, { n: 12 });
    return;
  }
  if (s === 'topknot') {
    // Hair pulled up into a knot on top centre (higher and more central
    // than the bun, which sits at the back) + a small hair-tie ring at its base.
    dome(100);
    fringe(58, 100);
    m.sphere(0, 0.37, 0.02, 0.08, c, { seg: [8, 6], lw: 2 });
    // Tie ring hugs the knot (round 1: r 0.06 at y 0.30 stuck out past the
    // knot and read as a red plate under the ball).
    m.torus(0, 0.32, 0.02, 0.055, 0.012, '#e84a4a', { plane: 'xz', seg: [10, 5], lw: 1 });
    flowStrands(m, cols, S, { n: 14, th1: 55 });
    fringeStrands(m, cols, S, 58, { n: 8 });
    curlArcs(m, cols, S, [[0, 0.37, 0.02, 0.08]], {});
    return;
  }
  // --- New masculine styles (v1.14) — Ade, 28 Nov 2026: men's hair must
  // read clearly male (short, neat, firm), no hijab, no feminine bob look.
  if (s === 'cepak') {
    // Cepak (military buzz): very short and flat — a thin dome ending
    // high (th 80) with a square masculine hairline. No volume on top,
    // no fringe sweep, ears fully visible.
    dome(80, 45, 315, 0.29);
    fringeMasc(58, 80);
    flowStrands(m, cols, S, { n: 10, w0: 0.011, th1: 50 });
    fringeStrands(m, cols, S, 58, { n: 6 });
    return;
  }
  if (s === 'flattop') {
    // Flattop: a flat square top — a short cylinder whose flat top cap
    // sits on the dome. The cylinder radius (0.14) matches the dome's
    // cross-section at its bottom (y 0.26, r 0.139), so the rim meets
    // the dome with no overhang shelf.
    dome(95);
    fringeMasc(58, 95);
    m.cyl(0, 0.30, 0, 0.14, 0.14, 0.08, c, { seg: [16], lw: 2 });
    // Bristles (v1.14): short tubes standing on the flat top cap — a
    // flattop is cut flat with short bristles, and the bare cap read as
    // a hat. 7 tubes, 0.015 tall, scattered inside the top disc.
    for (let i = 0; i < 7; i++) {
      const a = hrnd(i, 107) * Math.PI * 2, rr = 0.03 + hrnd(i, 109) * 0.08;
      const x = Math.cos(a) * rr, z = Math.sin(a) * rr;
      m.limb([x, 0.338, z], [x + (hrnd(i, 113) - 0.5) * 0.01, 0.353, z + (hrnd(i, 117) - 0.5) * 0.01], 0.004, cols[i % cols.length], { joint: 0.004, lw: 1 });
    }
    flowStrands(m, cols, S, { n: 12, th1: 52 });
    fringeStrands(m, cols, S, 58, { n: 6 });
    return;
  }
  // --- Family hair (v1.13) — Ade, 28 Nov 2026: "buatkan rambut untuk laki
  // laki, dan perempuan yang pakai hijab, anak orang tua kakek nenek".
  // Every style keeps the fringe: the upper forehead is always covered.
  if (s === 'sidepart') {
    // Neat side part (ayah) — v1.14 masculine retune: the v1.13 version
    // (smooth round dome + straight fringe + tall sweep ball) read as a
    // girl's bob in the family_demo. Now: shorter sides (dome th 92,
    // ears peek below), square temple hairline (fringeMasc with the
    // part slit), a flatter sweep ball, and strand texture.
    dome(92);
    fringeMasc(58, 92, -25);
    m.sphere(0.06, 0.23, 0.15, 0.09, c, { r: [0.10, 0.045, 0.06], seg: [10, 8], lw: 2 });
    flowStrands(m, cols, S, { n: 16, th1: 55 });
    fringeStrands(m, cols, S, 58, { n: 8 });
    sweepStrands(m, cols, S, { n: 5 });
    grayFlecks();
    return;
  }
  if (s === 'quiff') {
    // Short quiff (round 2): a wide, flat swept mass hugging the dome's
    // front-top — round 1 used a round ball on top of the dome and it read
    // as a bun/topknot from the front. Centre sits ON the dome surface
    // (radial 0.30), the ball is wide (x ±0.10) and flat (y ±0.05).
    // v1.14: even flatter, square hairline, shorter sides, strands.
    dome(92);
    fringeMasc(58, 92);
    m.sphere(0, 0.26, 0.13, 0.08, c, { r: [0.10, 0.04, 0.07], seg: [10, 8], lw: 2 });
    flowStrands(m, cols, S, { n: 16, th1: 55 });
    fringeStrands(m, cols, S, 58, { n: 8 });
    sweepStrands(m, cols, S, { n: 5 });
    grayFlecks();
    return;
  }
  if (s === 'bowl') {
    // Bowl cut (anak) — v1.14 masculine retune: the v1.13 bowl (dome th
    // 120 + straight fringe) was a perfect round shell, identical in
    // silhouette to the girls' bob. Now th 108 + square temples
    // (fringeMasc) + strand texture, so it reads as a boy's bowl.
    dome(108);
    fringeMasc(58, 108);
    flowStrands(m, cols, S, { n: 18, th1: 58 });
    fringeStrands(m, cols, S, 58, { n: 8 });
    return;
  }
  if (s === 'kidspiky') {
    // Child spikes: fewer and shorter cones than the adult 'spiky'.
    dome(100);
    fringe(58, 100);
    for (let i = -2; i <= 2; i++) m.cone(i * 0.06, 0.28, 0.02, 0.04, 0.10, c, { seg: [6], lw: 2 });
    flowStrands(m, cols, S, { n: 10, th1: 55 });
    fringeStrands(m, cols, S, 58, { n: 6 });
    return;
  }
  if (s === 'kidcurly') {
    // Child curls (round 2): smaller, tighter balls than the adult 'curly'
    // — round 1 used radius 0.24 / r 0.06 (outer 0.30, barely outside the
    // 0.295 dome) and the curls were invisible from the front. Now radius
    // 0.26 / r 0.07 (outer 0.33, sticks out 0.035 like the adult curls).
    dome(100);
    fringe(58, 100);
    const cb = [];
    for (let i = 0; i < 9; i++) { const a = Math.PI + (i / 8) * Math.PI; const b = [Math.cos(a) * 0.26, 0.02 + Math.sin(a) * 0.26, 0, 0.07]; cb.push(b); m.sphere(b[0], b[1], b[2], b[3], c, { seg: [7, 5], lw: 2 }); }
    curlArcs(m, cols, S, cb, {});
    flowStrands(m, cols, S, { n: 10, th1: 55 });
    fringeStrands(m, cols, S, 58, { n: 6 });
    return;
  }
  if (s === 'kidbuns') {
    // Two small buns (anak perempuan): half-buried balls on the dome's
    // upper sides — not floating (the v1.12 lesson).
    dome(100);
    fringe(58, 100);
    [-1, 1].forEach((d) => m.sphere(d * 0.17, 0.26, -0.06, 0.055, c, { seg: [8, 6], lw: 2 }));
    curlArcs(m, cols, S, [[-0.17, 0.26, -0.06, 0.055], [0.17, 0.26, -0.06, 0.055]], {});
    flowStrands(m, cols, S, { n: 14, th1: 55 });
    fringeStrands(m, cols, S, 58, { n: 8 });
    return;
  }
  if (s === 'lowbun') {
    // Low bun (ibu): the bun sits at the nape, behind and below the head —
    // invisible from the front, a clear bun from the back/3-4.
    dome(100);
    fringe(58, 100);
    m.sphere(0, -0.08, -0.29, 0.085, c, { seg: [8, 6], lw: 2 });
    curlArcs(m, cols, S, [[0, -0.08, -0.29, 0.085]], {});
    flowStrands(m, cols, S, { n: 14, th1: 55 });
    fringeStrands(m, cols, S, 58, { n: 8 });
    grayFlecks();
    return;
  }
  if (s === 'grandpa') {
    // Grandpa (kakek) — v1.14 masculine retune: the v1.13 version (big
    // white sweep ball + smooth white dome) read as a white cap/hijab
    // and was nearly identical to nenek's white bob. Now a THIN white
    // layer (dome r 0.292, th 90), a flat low sweep, square temples,
    // and sparse grey strands — thin old-man's hair, not a cap.
    dome(80, 45, 315, 0.292);
    fringeMasc(48, 80);
    m.sphere(0.04, 0.235, 0.12, 0.08, c, { r: [0.08, 0.025, 0.05], seg: [10, 8], lw: 2 });
    flowStrands(m, cols, S, { n: 10, w0: 0.012, th1: 50 });
    fringeStrands(m, cols, S, 48, { n: 6 });
    return;
  }
  if (s === 'balding') {
    // Balding grandpa (round 2): the top of the head is BARE skin. Round 1
    // used a fringe cap (th 0..50) in front — from the front it read as a
    // full head of white hair, and from the back as a grey cap. Now the
    // front hair is only a thin band at the hairline (th 40..52, y
    // 0.23..0.18) and the sides/back are a ring (th 50..120); the bald cap
    // is th 0..40 in front, th 0..50 at the sides. Grey by default.
    m.sphere(0, 0, 0, 0.295, c, { th: [40 * D2R, 52 * D2R], ph: [-50 * D2R, 50 * D2R], seg: [8, 1], lw: 3, bias: -0.02 });
    m.sphere(0, 0, 0, 0.295, c, { th: [50 * D2R, 120 * D2R], ph: [60 * D2R, 300 * D2R], seg: [20, 7], lw: 3, bias: -0.02 });
    // Wisps (v1.14): a few short strands rooted INSIDE the hair band
    // (th 44..54) and the side ring (th 50..110) — never on the bare
    // cap, or they would float above the skin.
    for (let i = 0; i < 6; i++) {
      const ph = -40 + i * 16 + (hrnd(i, 97) - 0.5) * 6;
      const p0 = sphPt(44, ph, 0.2965), p1 = sphPt(49, ph, 0.2975), p2 = sphPt(54, ph, 0.2985);
      const sw = swayVec(S, 600 + i, 0.8); p2[0] += sw[0]; p2[2] += sw[2];
      ribbon(m, [p0, p1, p2], 0.010, 0.004, cols[i % cols.length], {});
    }
    for (let i = 0; i < 8; i++) {
      const ph = 70 + i * 30 + (hrnd(i, 101) - 0.5) * 10;
      const p0 = sphPt(55, ph, 0.2965), p1 = sphPt(80, ph, 0.2985), p2 = sphPt(105, ph, 0.3005);
      const sw = swayVec(S, 650 + i, 0.4); p2[0] += sw[0]; p2[2] += sw[2];
      ribbon(m, [p0, p1, p2], 0.010, 0.005, cols[i % cols.length], {});
    }
    return;
  }
  if (s === 'grandma-bun') {
    // Grandma's bun (nenek): a low bun like 'lowbun', slightly bigger, grey
    // by default — the bun reads from the back, the grey from the front.
    dome(100);
    fringe(58, 100);
    m.sphere(0, -0.06, -0.28, 0.095, c, { seg: [8, 6], lw: 2 });
    curlArcs(m, cols, S, [[0, -0.06, -0.28, 0.095]], {});
    flowStrands(m, cols, S, { n: 14, th1: 55 });
    fringeStrands(m, cols, S, 58, { n: 8 });
    return;
  }
  if (s === 'grandma-bob') {
    // Grandma's bob (nenek): a short bob with a shorter drape than 'bob'
    // (bot -0.28), grey by default.
    dome(115);
    fringe(58, 115);
    drapeLathe(m, 0, 0, -0.02, [[0.35, 0.35, -0.28], [0.33, 0.33, -0.20], [0.31, 0.31, -0.12], [0.295, 0.295, 0.02]], c, { seg: 24, ph: [50 * D2R, 310 * D2R], lw: 3, bias: -0.02 }, S);
    flowStrands(m, cols, S, { n: 14, th1: 60 });
    fringeStrands(m, cols, S, 58, { n: 8 });
    drapeStrands(m, cols, S, -0.28, { n: 10 });
    return;
  }
  const th1 = s === 'long' || s === 'bob' ? 115 : s === 'elder' ? 95 : 100;
  dome(th1);
  // Hairline per style (v1.12): bangs straight and low with a centre dip
  // between the brows, elder higher and receding, everything else a
  // natural short hairline. 'side' keeps its swept ball tuft on top of
  // the same fringe.
  if (s === 'bangs') { fringe(58, th1); fringe(67, th1, -18, 18, 0.298); }
  else if (s === 'elder') fringe(48, th1);
  else fringe(58, th1);
  if (s === 'side') m.sphere(0.06, 0.21, 0.21, 0.09, c, { r: [0.08, 0.05, 0.045], seg: [8, 6], lw: 2 });
  // (bangs box removed v1.12: it was a flat slab floating across the
  // forehead like a visor — the curved fringe patch IS the bangs now.)
  if (s === 'spiky') {
    for (let i = -3; i <= 3; i++) m.cone(i * 0.07, 0.30, 0.02, 0.05, 0.14, c, { seg: [6], lw: 2 });
    // Tip strands on the spikes (v1.14): a thin ribbon riding each cone
    // tip — the cones read as locks, not plain spikes.
    for (let i = -3; i <= 3; i++) {
      const x = i * 0.07, p0 = [x, 0.32, 0.02], p1 = [x, 0.42, 0.02], p2 = [x, 0.46, 0.02];
      const sw = swayVec(S, 700 + i + 3, 0.9); p2[0] += sw[0]; p2[2] += sw[2]; p1[0] += sw[0] * 0.4; p1[2] += sw[2] * 0.4;
      ribbon(m, [p0, p1, p2], 0.014, 0.005, cols[(i + 3) % cols.length], {});
    }
  }
  if (s === 'curly') {
    const cb = [];
    for (let i = 0; i < 9; i++) { const a = Math.PI + (i / 8) * Math.PI; const b = [Math.cos(a) * 0.26, 0.02 + Math.sin(a) * 0.26, 0, 0.075]; cb.push(b); m.sphere(b[0], b[1], b[2], b[3], c, { seg: [7, 5], lw: 2 }); }
    curlArcs(m, cols, S, cb, {});
  }
  if (s === 'long' || s === 'bob') {
    // Lathe drape (v1.11, winding fixed v1.13 — see the wavy note above).
    // v1.14: drapeLathe — the hem swings with the steps and the wind.
    const bot = s === 'long' ? -0.45 : -0.32;
    drapeLathe(m, 0, 0, -0.02, [[0.35, 0.35, bot], [0.33, 0.33, bot * 0.6], [0.31, 0.31, -0.12], [0.295, 0.295, 0.02]], c, { seg: 24, ph: [50 * D2R, 310 * D2R], lw: 3, bias: -0.02 }, S);
    drapeStrands(m, cols, S, bot, { n: s === 'long' ? 12 : 10 });
  }
  if (s === 'ponytail') {
    // Two-segment tail (v1.14): the single straight limb was rigid — now
    // the tail bends at the middle and the tip swings with the steps.
    const sw = swayVec(S, 800, 1.2);
    const mid = [0.07 + sw[0] * 0.5, -0.04, -0.35 + sw[2] * 0.5], end = [0.14 + sw[0], -0.22, -0.40 + sw[2]];
    m.limb([0, 0.14, -0.27], mid, 0.055, c, { joint: 0.055, lw: 2 });
    m.limb(mid, end, 0.045, c, { joint: 0.045, lw: 2 });
    // Tail strands: 3 thin locks along the tail, tips swaying.
    for (let i = 0; i < 3; i++) {
      const off = (i - 1) * 0.03;
      const p0 = [off * 0.5, 0.14, -0.27 - 0.055], p1 = [mid[0] + off, mid[1], mid[2] - 0.05], p2 = [end[0] + off, end[1], end[2] - 0.045];
      ribbon(m, [p0, p1, p2], 0.012, 0.005, cols[i % cols.length], {});
    }
  }
  if (s === 'pigtails') [-1, 1].forEach((d) => {
    const sw = swayVec(S, 900 + d, 1.2);
    const mid = [d * 0.25 + sw[0] * 0.5, 0.0, -0.28 + sw[2] * 0.5], end = [d * 0.30 + sw[0], -0.10, -0.32 + sw[2]];
    m.limb([d * 0.20, 0.10, -0.24], mid, 0.045, c, { joint: 0.05, lw: 2 });
    m.limb(mid, end, 0.038, c, { joint: 0.04, lw: 2 });
  });
  if (s === 'bun') { m.sphere(0, 0.32, -0.04, 0.10, c, { seg: [8, 6], lw: 2 }); curlArcs(m, cols, S, [[0, 0.32, -0.04, 0.10]], {}); }
  if (s === 'elder') { m.sphere(-0.26, -0.04, 0.04, 0.06, '#e8ecf0', { seg: [7, 5], lw: 2 }); m.sphere(0.26, -0.04, 0.04, 0.06, '#e8ecf0', { seg: [7, 5], lw: 2 }); }
  // Strands for the generic styles (v1.14): flow + fringe for every
  // style that reaches here (short/side/bangs/spiky/curly/long/bob/
  // ponytail/pigtails/bun/elder). Sparse for the elder (thin hair).
  if (s === 'elder') { flowStrands(m, cols, S, { n: 10, w0: 0.011, th1: 50 }); fringeStrands(m, cols, S, 48, { n: 6 }); }
  else { flowStrands(m, cols, S, { n: s === 'long' || s === 'bob' ? 14 : 18, th1: s === 'long' || s === 'bob' ? 60 : 58 }); fringeStrands(m, cols, S, 58, { n: 8 }); }
  grayFlecks();
}
function hat3D(m, Ht, S = { t: 0, phase: 0, moving: 0, wind: 0.15 }) {
  if (!Ht || !Ht.type) return;
  const c = Ht.color || '#e8cf8a', c2 = Ht.band || shade(c, 0.7), t = Ht.type;
  // Brims are shallow frustums sloping down outward (v1.10.1 fix): a flat disc
  // floated above the head like a plate; the sloped brim meets the dome and
  // sits on the head.
  if (t === 'straw') { m.cyl(0, 0.17, 0, 0.35, 0.22, 0.06, c, { seg: [16], lw: 2 }); m.sphere(0, 0.20, 0, 0.20, c, { th: [0, Math.PI / 2], seg: [16, 8], lw: 3 }); m.torus(0, 0.20, 0, 0.20, 0.022, c2, { plane: 'xz', seg: [14, 5], lw: 2 }); }
  // Shell domes over the skin sphere (cap, beanie, hardhat, hijab) get the same -0.02 sort bias as the hair dome (v1.10.2 hair-slit fix): they sit only 0.02 outside the skin and would show the same slits.
  // (v1.12): the old cap dome sat at y 0.10 with th 99 deg — it covered
  // the whole forehead down to the eyes and hid the brows. Raised to y
  // 0.14, th 79 deg: the edge sits at y 0.19, just above the brows, the
  // hair fringe shows below it, and the brim now meets the dome edge
  // instead of floating in front of the face.
  // (v2.2, hat-fit): the old dome (y 0.14, r 0.30, th 79 deg) was a big
  // shell whose rim (y 0.196, x 0.295) stood 0.075 off the hair (0.107 off
  // bare skin — polisi has no hair) with sky visible under it: the
  // "floating police cap" of CAMERA-NOTES. New dome hugs the hair sphere
  // (r 0.315 centred 0, th 50 deg): rim y 0.196, x 0.241 — 0.024 off the
  // hair, crown 0.315 (0.02 above the hair, was 0.145). Brim raised so its
  // top (y 0.20) tucks under the dome rim; button lowered to the new crown.
  // (v2.2b) r was 0.305 first — only 0.005 outside the hair strands, and
  // their -0.03 sort bias drew them over the dome as scratches; 0.315
  // (0.015 clear) + dome bias -0.04 fixed it (see the note on the cap line).
  if (t === 'cap') { m.sphere(0, 0, 0, 0.315, c, { th: [0, 50 * D2R], seg: [16, 8], lw: 3, bias: -0.04 }); m.frustum(0, 0.17, 0.20, 0.34, 0.28, 0.32, 0.26, c2, { cz: 0.26, lw: 2 }); m.sphere(0, 0.32, 0, 0.03, c2, { seg: [6, 5], lw: 1 }); } // (v2.2b) bias -0.02 -> -0.04 + r 0.305 -> 0.315: the first tight dome sat only 0.005 outside the hair strands (bias -0.03), so strands drew over it as scratches (seen on hardhat still). -0.04 draws the dome after the strands; 0.315 gives it 0.015 of real clearance.
  // (v1.12): the old beanie dome (y 0.08, th 111.6 deg) covered the face
  // down to the mouth — a balaclava, not a beanie. Raised to y 0.17, th 82
  // deg: the edge sits at y 0.21, above the brows; the folded cuff sits
  // just below it (y 0.135..0.205) and the hair fringe shows under it.
  // (v2.2, hat-fit): cuff raised 0.17 -> 0.18 so its top (y 0.215) overlaps
  // the dome rim (y 0.212) — the old 0.007 slit showed background between
  // dome and cuff. Dome itself is captured by the cuff (contact) and stays.
  if (t === 'beanie') { m.sphere(0, 0.17, 0, 0.30, c, { th: [0, 82 * D2R], seg: [12, 6], lw: 3, bias: -0.02 }); m.cyl(0, 0.18, 0, 0.305, 0.305, 0.07, c2, { seg: [12], lw: 2 }); m.sphere(0, 0.47, 0, 0.05, c2, { seg: [7, 5], lw: 2 }); }
  if (t === 'peci') m.cyl(0, 0.24, 0, 0.235, 0.22, 0.16, c === '#e8cf8a' ? '#1d1a22' : c, { seg: [12], lw: 3 });
  if (t === 'hijab') {
    const col = Ht.color && Ht.color !== '#e8cf8a' ? Ht.color : '#e060a8';
    const hs = Ht.style || 'pasmina';
    // Crown cap (v1.11): the old shell was a wedge open to the pole, so the
    // top-front of the head stayed bare and the face-frame torus floated
    // like a halo. Now the cap is a full crown down to the hairline
    // (th 62 deg), the back shell overlaps it below, and the face opening
    // is an oval on the front — like the reference (cap + drape + undercap).
    m.sphere(0, 0, 0, 0.305, col, { th: [0, 62 * D2R], seg: [20, 12], lw: 3, bias: -0.02 });
    m.sphere(0, 0, 0, 0.308, col, { th: [58 * D2R, 125 * D2R], ph: [50 * D2R, 310 * D2R], seg: [20, 12], lw: 3, bias: -0.02 });
    // Drape (v1.13): three lengths — pasmina (shoulders, the v1.11 drape),
    // syar'i (long, covers the chest), bergo/instant (short, ends at the neck).
    // Profiles are listed BOTTOM -> TOP (the lathe winding rule, v1.13 fix:
    // the v1.11 top -> bottom order wound the faces inward, so the drape's
    // back-centre was backface-culled and the hijab read as two flaps
    // from behind).
    const drape = hs === 'syari'
      ? [[0.50, 0.50, -0.60], [0.44, 0.44, -0.38], [0.38, 0.38, -0.20], [0.33, 0.33, -0.05], [0.305, 0.305, 0.08]]
      : hs === 'bergo'
        ? [[0.37, 0.37, -0.26], [0.35, 0.35, -0.16], [0.32, 0.32, -0.05], [0.305, 0.305, 0.08]]
        : [[0.43, 0.43, -0.42], [0.39, 0.39, -0.32], [0.35, 0.35, -0.20], [0.32, 0.32, -0.05], [0.305, 0.305, 0.08]];
    // v1.14: drapeLathe — the hem swings gently with the steps and the
    // wind (the v1.13 winding fix is preserved: the lathe itself is
    // unchanged, only its vertices are sheared after building).
    drapeLathe(m, 0, 0, 0, drape, col, { seg: 28, ph: [40 * D2R, 320 * D2R], lw: 3, bias: -0.02 }, S);
    // Syar'i front panel (v1.13): the main drape is open at the front (ph
    // -40..40) so the chest shows through between the two long flaps. The
    // panel closes the front from the chin down to the chest; its side
    // edges (ph ±42) tuck just outside the drape's opening edges (±40).
    if (hs === 'syari') drapeLathe(m, 0, 0, 0, [[0.48, 0.48, -0.55], [0.42, 0.42, -0.35], [0.36, 0.36, -0.18]], col, { seg: 12, ph: [-42 * D2R, 42 * D2R], lw: 3, bias: -0.02 }, S);
    // undercap: a darker band hugging the forehead just inside the cap edge
    // (a sphere patch, so it follows the head — a flat torus cannot).
    // Ht.inner overrides its colour (v1.13).
    m.sphere(0, 0, 0, 0.31, Ht.inner || shade(col, 0.68), { th: [52 * D2R, 66 * D2R], ph: [305 * D2R, 55 * D2R], seg: [10, 4], lw: 2 });
    // Pin/brooch (v1.13, Ht.pin): a small gold stud at the right temple
    // with a tiny pearl on top — half-buried in the cap so it never floats.
    if (Ht.pin) {
      m.sphere(0.21, 0.125, 0.19, 0.02, '#f2c230', { seg: [7, 5], lw: 1 });
      m.sphere(0.225, 0.134, 0.204, 0.011, '#ffffff', { seg: [6, 5], lw: 1 });
    }
  }
  // (v1.12, round 2): the brim first sat at y 0.15 (top 0.175) while the
  // raised dome edge is at y 0.19 — the 0.02 gap showed the dark hair as a
  // stripe across the forehead. Brim raised to y 0.17 (top 0.195) so it
  // tucks under the dome edge.
  // (v2.2, hat-fit): same floating dome as cap (rim 0.295, 0.075 off the
  // hair) + a see-through slit where the rim overhung the brim top (r 0.28).
  // Low dome (r 0.315 centred 0, th 50 deg): rim x 0.241 sits INSIDE the
  // brim top radius, on the brim disc — no overhang, no slit. Ridge lowered
  // 0.41 -> 0.285 so it still pokes 0.03 above the new crown (was 0.02).
  if (t === 'hardhat') { m.sphere(0, 0, 0, 0.315, c === '#e8cf8a' ? '#f2c230' : c, { th: [0, 50 * D2R], seg: [16, 8], lw: 3, bias: -0.04 }); m.cyl(0, 0.17, 0, 0.36, 0.28, 0.05, c === '#e8cf8a' ? '#f2c230' : c, { seg: [16], lw: 2 }); m.box(0, 0.285, 0, 0.06, 0.10, 0.30, c === '#e8cf8a' ? '#f2c230' : c, { lw: 2 }); } // (v2.2b) bias -0.02 -> -0.04, same strand-bleed reason as cap (v2.2b note there).
  if (t === 'chef') { m.sphere(-0.13, 0.28, 0, 0.15, '#ffffff', { seg: [8, 6], lw: 2 }); m.sphere(0.13, 0.28, 0, 0.15, '#ffffff', { seg: [8, 6], lw: 2 }); m.sphere(0, 0.30, 0, 0.17, '#ffffff', { seg: [8, 6], lw: 2 }); m.cyl(0, 0.16, 0, 0.26, 0.26, 0.10, '#ffffff', { seg: [12], lw: 2 }); }
  // (v2.2, hat-fit): the red band was a flat box (0.35 x 0.06 x 0.02) centred
  // at z 0 — entirely INSIDE the crown cylinder (r 0.17), so it was
  // invisible except for 0.005 tips at x +/-0.175. Now a thin cylinder ring
  // (r 0.175) hugging the crown — the band reads.
  if (t === 'top') { m.cyl(0, 0.32, 0, 0.17, 0.17, 0.34, c === '#e8cf8a' ? '#222222' : c, { seg: [12], lw: 3 }); m.cyl(0, 0.14, 0, 0.32, 0.20, 0.05, c === '#e8cf8a' ? '#222222' : c, { seg: [16], lw: 2 }); m.cyl(0, 0.28, 0, 0.18, 0.18, 0.06, '#d83a3a', { seg: [16], lw: 2, bias: -0.02 }); } // (v2.2f) ring bias -0.02: the crown's facet-edge ink drew black bars across the thin ring; the ring draws after the crown now. (v2.2e) ring y 0.20 -> 0.28: at y 0.20 the ring (r 0.175) was buried INSIDE the hair dome (radial 0.217 there) — still invisible. At y 0.28 the crown has emerged from the hair (hair radial 0.09), so the ring hugs the crown and reads as the hat band, just above the hairline.
  // (v2.2, hat-fit): spike cones floated 0.01 above the band top (band top
  // y 0.35, cone bases y 0.36). Lowered 0.42 -> 0.40: bases y 0.34, buried
  // 0.01 into the band.
  if (t === 'crown') { m.cyl(0, 0.28, 0, 0.22, 0.22, 0.14, '#f2c230', { seg: [10], lw: 3 }); for (let i = -2; i <= 2; i++) m.cone(i * 0.09, 0.40, 0, 0.045, 0.12, '#f2c230', { seg: [5], lw: 2 }); }
  // (v2.2, hat-fit): the cone (base r 0.26 at y 0.145) was NARROWER than the
  // hair sphere below y ~0.29, so the hair dome burst through the cone's
  // front slope; and the gold star (z 0.10) sat inside the cone (surface
  // z 0.13 at y 0.42) — invisible. Cone widened to r 0.32 (clears the hair
  // everywhere), brim widened to match (top r 0.32 so the cone base sits on
  // it), star moved onto the cone surface (z 0.16 = cone radius at y 0.42).
  // (v2.2c) the widened single cone STILL showed a hair band across its
  // lower slope: a 0.55-tall cone face has its centroid at mid-height, far
  // behind the hair quads it must cover, so the painter drew the hair over
  // it. The cone is therefore built as TWO pieces on the same slope — a
  // frustum (y 0.145..0.42, r 0.32..0.16) + a cone (y 0.42..0.695, r 0.16..0)
  // — whose face centroids sit close to the surface they cover. Joint at
  // y 0.42 is invisible (same slope, no crease); the star sits on it.
  if (t === 'wizard') { m.cyl(0, 0.2825, 0, 0.32, 0.16, 0.275, c === '#e8cf8a' ? '#4a3aa8' : c, { seg: [12], lw: 3, bias: -0.04, caps: false }); m.cone(0, 0.5575, 0, 0.16, 0.275, c === '#e8cf8a' ? '#4a3aa8' : c, { seg: [12], lw: 3, bias: -0.04, caps: false }); m.cyl(0, 0.14, 0, 0.38, 0.32, 0.05, c === '#e8cf8a' ? '#4a3aa8' : c, { seg: [16], lw: 2 }); m.sphere(0, 0.42, 0.16, 0.02, '#f2c230', { seg: [5, 4], lw: 1, bias: -0.05 }); } // (v2.2d) caps:false on both pieces: the two internal discs at the y 0.42 joint inked a faint ring around the cone. The joint is now just two flush walls; the interior stays hidden (brim disc below, cone walls around).
  if (t === 'cowboy') { m.sphere(0, 0.18, 0, 0.24, c === '#e8cf8a' ? '#9a6a3a' : c, { th: [0, Math.PI * 0.5], seg: [12, 5], lw: 3 }); m.cyl(0, 0.14, 0, 0.38, 0.24, 0.05, c === '#e8cf8a' ? '#9a6a3a' : c, { seg: [16], lw: 2 }); }
  // (v2.2, hat-fit): the torus (R 0.285, tube 0.025) had its inner edge at
  // 0.26, 0.012 off the hair (0.248 at y 0.16) — a ring hovering around the
  // head with sky visible under it at front/back. R 0.27: inner edge 0.245,
  // embedded 0.003 in the hair = contact; outer edge 0.295 flush with the
  // hair dome.
  if (t === 'headband') m.torus(0, 0.16, 0, 0.27, 0.025, c === '#e8cf8a' ? '#e84a4a' : c, { plane: 'xz', seg: [16, 5], lw: 2, bias: -0.04 }); // (v2.2b) bias -0.04: the hair strands (bias -0.03) drew OVER the band, breaking it up. The band sits ON the hair, so it draws after the strands.
  // (v2.2, hat-fit): the board (bottom y 0.325) hovered 0.03 above the hair
  // top (0.295) with NOTHING under it — sky visible under the board, only
  // the tassel touched the head. Added a skullcap dome (same hug-the-hair
  // sphere as cap/hardhat, top y 0.325) so the board sits ON the cap. Tassel
  // start nudged (0.20,0.10) -> (0.19,0.09) so it starts on the board
  // (|x|+|z| 0.30 -> 0.28, inside the 0.297 half-diagonal).
  if (t === 'grad') { m.sphere(0, 0.02, 0, 0.305, '#22222a', { th: [0, 55 * D2R], seg: [12, 6], lw: 3, bias: -0.04 }); m.box(0, 0.34, 0, 0.42, 0.03, 0.42, '#22222a', { tf: { ry: 45 }, lw: 3 }); m.limb([0.19, 0.34, 0.09], [0.24, 0.10, 0.14], 0.008, '#f2c230', {}); } // (v2.2b) skullcap bias -0.04, same strand-bleed reason as cap.
  if (t === 'party') { m.cone(0, 0.36, 0, 0.14, 0.34, c === '#e8cf8a' ? '#e060a8' : c, { seg: [10], lw: 3 }); m.sphere(0, 0.54, 0, 0.03, '#f2c230', { seg: [6, 5], lw: 1 }); }
  if (t === 'helmet') { m.sphere(0, 0.02, 0, 0.34, '#bfe6ff', { alpha: 0.35, dbl: true, seg: [12, 8], lw: 2 }); m.torus(0, -0.02, 0, 0.34, 0.012, '#e8eef4', { plane: 'xz', seg: [14, 5], lw: 2 }); }
}

// ---------------------------------------------------------------- torso + arms + legs
// The torso is a lathe (v1.11) — one flowing S-curve, not a frustum box.
// The lathe IS the outfit: its colour is the outfit colour, so clothes
// follow the body's curves. Details sit on the surface via frontZ().
function torso3D(m, look, P, B) {
  const O = look.outfit || {}, T = CH_TORSO[O.type] || CH_TORSO.tunic, c = O.color || '#c8954a', c2 = O.color2 || shade(c, 0.75);
  const prof = torsoProfile(B, O), kY = prof[prof.length - 1][2] / 1.19, Y = (y) => y * kY, fz = (y) => frontZ(prof, Y(y)) + 0.006;
  m.lathe(0, 0, 0, prof, c, { seg: 32, lw: 4 });
  if (T.pattern === 'stripes' || O.pattern === 'stripes') for (let i = 0; i < 3; i++) m.box(0, Y(0.82 + i * 0.12), fz(0.82 + i * 0.12), 0.38, 0.03, 0.01, c2, { lw: 1 });
  // Surface z at (x, y) on the torso lathe (an ellipse rx×rz at each height)
  // — small details hug the curve instead of floating at the edges (a flat
  // box at fz() sits ~0.03 proud of the surface at x ±0.11).
  const surfZ = (x, y) => {
    const Yy = Y(y);
    let rx = prof[0][0], rz = prof[0][1];
    for (let i = 0; i < prof.length - 1; i++) { const a = prof[i], b = prof[i + 1]; if (Yy >= a[2] && Yy <= b[2]) { const t = (Yy - a[2]) / Math.max(1e-6, b[2] - a[2]); rx = a[0] + (b[0] - a[0]) * t; rz = a[1] + (b[1] - a[1]) * t; break; } }
    return rz * Math.sqrt(Math.max(0, 1 - (x / rx) * (x / rx))) + 0.006;
  };
  // Shirt motifs (v1.12): the lathe is one flat colour — real tees have
  // stripes, colour blocks and chest prints (Ade, 28 Nov 2026: "motif baju
  // pun jangan terlalu kosong atau hanya warna"). O.pattern picks a surface
  // motif (colour2 is the motif colour); O.print picks a chest graphic on
  // a light patch. Small pieces use surfZ() so they hug the body's curve.
  if (O.pattern === 'vstripes') for (let i = -1; i <= 1; i++) m.box(i * 0.10, Y(0.94), surfZ(i * 0.10, 0.94), 0.045, 0.36 * kY, 0.012, c2, { lw: 1 });
  if (O.pattern === 'colorblock') m.box(0, Y(0.98), fz(0.98), 0.40, 0.13 * kY, 0.012, c2, { lw: 2 });
  if (O.pattern === 'dots') [[-0.08, 1.00], [0.08, 1.00], [0, 0.92], [-0.08, 0.84], [0.08, 0.84]].forEach(([x, y]) => m.sphere(x, Y(y), surfZ(x, y), 0.028, c2, { r: [0.028, 0.028, 0.012], seg: [8, 6], lw: 1 }));
  if (O.pattern === 'stars') [[-0.08, 1.00], [0.08, 0.98], [0, 0.88]].forEach(([x, y]) => { m.box(x, Y(y), surfZ(x, y), 0.06, 0.016, 0.012, c2, { lw: 1 }); m.box(x, Y(y), surfZ(x, y), 0.016, 0.06, 0.012, c2, { lw: 1 }); });
  // Chest prints (v1.12): a graphic on a light patch, like a printed tee.
  if (O.print) {
    const pc = O.printColor || '#e84a4a', bg = O.printBg || '#ffffff', py = 0.94, pz = fz(py);
    m.box(0, Y(py), pz, 0.22, 0.17 * kY, 0.012, bg, { lw: 2 });
    const gz = pz + 0.008; // graphic sits on the patch's front face
    if (O.print === 'heart') {
      m.sphere(-0.035, Y(0.98), gz, 0.035, pc, { r: [0.035, 0.032, 0.012], seg: [8, 6], lw: 1 });
      m.sphere(0.035, Y(0.98), gz, 0.035, pc, { r: [0.035, 0.032, 0.012], seg: [8, 6], lw: 1 });
      m.add([[0.07, Y(0.97), gz], [-0.07, Y(0.97), gz], [0, Y(0.88), gz]], pc, { lw: 2 }); // downward triangle, +Z winding
    }
    if (O.print === 'bolt') {
      // Two stacked downward triangles, the top one wider and its apex
      // offset left — their union is one zigzag bolt. lw: 0 (round 2:
      // inked outlines drew a dark V across the joint, so the two
      // triangles read as two separate triangles).
      m.add([[0.06, Y(1.03), gz], [-0.06, Y(1.03), gz], [-0.01, Y(0.92), gz]], pc, { lw: 0 });
      m.add([[0.04, Y(0.95), gz], [-0.04, Y(0.95), gz], [0, Y(0.85), gz]], pc, { lw: 0 });
    }
    if (O.print === 'smiley') {
      m.sphere(0, Y(0.95), gz, 0.06, '#f2c230', { r: [0.06, 0.06, 0.012], seg: [12, 8], lw: 2 });
      m.sphere(-0.02, Y(0.97), gz + 0.010, 0.011, INK, { seg: [6, 5], lw: 0 });
      m.sphere(0.02, Y(0.97), gz + 0.010, 0.011, INK, { seg: [6, 5], lw: 0 });
      m.torus(0, Y(0.935), gz + 0.010, 0.028, 0.007, INK, { arc: [Math.PI * 1.15, Math.PI * 1.85], seg: [10, 5], lw: 1 });
    }
    if (O.print === 'num7') {
      m.box(0, Y(1.00), gz, 0.09, 0.02, 0.012, pc, { lw: 1 });
      m.box(0.035, Y(0.955), gz, 0.02, 0.09, 0.012, pc, { lw: 1 });
    }
    if (O.print === 'letterA') {
      // tf.rz sign (round 1): +18 on the LEFT bar leans its top LEFT (the
      // bars met at the BOTTOM and read as a V). Swapped: the bars meet at
      // the TOP, crossbar at 1/3 from the bottom — a proper A.
      m.box(-0.025, Y(0.95), gz, 0.02, 0.11, 0.012, pc, { tf: { rz: -18 }, lw: 1 });
      m.box(0.025, Y(0.95), gz, 0.02, 0.11, 0.012, pc, { tf: { rz: 18 }, lw: 1 });
      m.box(0, Y(0.93), gz, 0.05, 0.018, 0.012, pc, { lw: 1 });
    }
  }
  if (T.hood) m.sphere(0, Y(1.16), -0.08, 0.20, c2, { th: [0, Math.PI * 0.6], seg: [10, 5], lw: 3 });
  if (T.zip) m.box(0, Y(0.92), fz(0.92), 0.02, 0.42 * kY, 0.012, shade(c, 0.5), { lw: 1 });
  if (T.tie) { m.box(0, Y(0.92), fz(0.92), 0.07, 0.34 * kY, 0.015, O.tieColor || '#d83a3a', { lw: 2 }); m.box(0, Y(1.10), fz(1.10), 0.09, 0.06, 0.02, O.tieColor || '#d83a3a', { lw: 2 }); }
  if (T.collar) { m.box(-0.07, Y(1.11), fz(1.11), 0.10, 0.05, 0.015, '#ffffff', { tf: { rz: 18 }, lw: 2 }); m.box(0.07, Y(1.11), fz(1.11), 0.10, 0.05, 0.015, '#ffffff', { tf: { rz: -18 }, lw: 2 }); }
  if (T.pocket) m.box(-0.10, Y(0.80), fz(0.80), 0.09, 0.07, 0.012, c2, { lw: 2 });
  if (T.vest) m.box(0, Y(0.92), fz(0.92), 0.34, 0.40 * kY, 0.02, c2, { lw: 3 });
  if (T.bib) { m.box(0, Y(0.85), fz(0.85), 0.22, 0.30 * kY, 0.02, c2, { lw: 2 }); m.box(-0.10, Y(1.05), fz(1.05), 0.05, 0.22 * kY, 0.015, c2, { lw: 2 }); m.box(0.10, Y(1.05), fz(1.05), 0.05, 0.22 * kY, 0.015, c2, { lw: 2 }); }
  if (T.apron) m.box(0, Y(0.88), fz(0.88), 0.26, 0.40 * kY, 0.02, c2 === shade(c, 0.75) ? '#f6f0e0' : c2, { lw: 2 });
  if (T.lapel) { m.box(-0.08, Y(1.00), fz(1.00), 0.06, 0.30 * kY, 0.015, c2, { tf: { rz: 22 }, lw: 2 }); m.box(0.08, Y(1.00), fz(1.00), 0.06, 0.30 * kY, 0.015, c2, { tf: { rz: -22 }, lw: 2 }); }
  if (T.patch) { m.sphere(0.10, Y(0.92), fz(0.92), 0.035, '#e84a4a', { r: [0.035, 0.035, 0.012], seg: [8, 5], lw: 1 }); m.sphere(-0.10, Y(0.92), fz(0.92), 0.022, '#3a8ae0', { r: [0.022, 0.022, 0.01], seg: [8, 5], lw: 1 }); }
  if (T.plate) { m.box(0, Y(0.98), fz(0.98), 0.36, 0.02, 0.012, shade(c, 0.6), { lw: 1 }); m.box(0, Y(0.82), fz(0.82), 0.36, 0.02, 0.012, shade(c, 0.6), { lw: 1 }); }
  if (O.type === 'labcoat') { m.box(0, Y(0.85), fz(0.85), 0.20, 0.60 * kY, 0.02, '#ffffff', { lw: 2 }); }
  const acc = look.acc || [];
  if (acc.includes('scarf')) { m.torus(0, Y(1.14), 0, 0.16, 0.035, look.accColor || '#e84a4a', { plane: 'xz', seg: [14, 6], lw: 2 }); m.box(0.09, Y(1.00), fz(1.00), 0.09, 0.22 * kY, 0.03, look.accColor || '#e84a4a', { lw: 2 }); }
  if (acc.includes('bowtie')) { m.box(-0.05, Y(1.12), fz(1.12), 0.09, 0.06, 0.02, '#d83a3a', { tf: { rz: 20 }, lw: 2 }); m.box(0.05, Y(1.12), fz(1.12), 0.09, 0.06, 0.02, '#d83a3a', { tf: { rz: -20 }, lw: 2 }); m.sphere(0, Y(1.12), fz(1.12) + 0.005, 0.02, '#a82828', { seg: [6, 5], lw: 1 }); }
  if (acc.includes('necklace')) { m.torus(0, Y(1.06), fz(1.06), 0.14, 0.012, '#f2c230', { arc: [Math.PI, Math.PI * 2], seg: [10, 5], lw: 1 }); m.sphere(0, Y(0.92), fz(0.92), 0.025, '#e84a4a', { seg: [7, 5], lw: 1 }); }
  if (acc.includes('stethoscope')) { m.torus(0, Y(1.00), fz(1.00), 0.16, 0.014, '#8a9aaa', { arc: [Math.PI, Math.PI * 2], seg: [12, 5], lw: 1 }); m.sphere(0, Y(0.84), fz(0.84), 0.038, '#cfd8dc', { r: [0.038, 0.038, 0.015], seg: [8, 5], lw: 2 }); }
  if (acc.includes('badge')) m.box(0.10, Y(0.90), fz(0.90), 0.09, 0.11, 0.012, '#ffffff', { lw: 2 });
  if (acc.includes('lanyard')) { m.box(-0.05, Y(0.96), fz(0.96), 0.02, 0.28 * kY, 0.01, '#3a8ae0', { tf: { rz: 12 }, lw: 1 }); m.box(0.05, Y(0.96), fz(0.96), 0.02, 0.28 * kY, 0.01, '#3a8ae0', { tf: { rz: -12 }, lw: 1 }); m.box(0, Y(0.80), fz(0.80), 0.09, 0.11, 0.012, '#ffffff', { lw: 2 }); }
  if (acc.includes('toolbelt')) { m.box(0, Y(0.70), 0, 0.40, 0.06, 0.24, '#8a5a30', { lw: 3 }); m.box(0.12, Y(0.64), 0.12, 0.10, 0.12, 0.06, '#c8954a', { lw: 2 }); }
  if (acc.includes('cape')) m.box(0, Y(0.68), -frontZ(prof, Y(0.68)) - 0.02, 0.46, 0.85 * kY, 0.02, look.capeColor || '#d83a3a', { tf: { rx: 6 }, lw: 3 });
  if (acc.includes('backpack')) { m.box(0, Y(0.95), -frontZ(prof, Y(0.95)) - 0.03, 0.30, 0.36 * kY, 0.14, look.packColor || '#e08a2a', { lw: 3 }); m.box(0, Y(0.88), -frontZ(prof, Y(0.88)) - 0.10, 0.20, 0.14 * kY, 0.04, shade(look.packColor || '#e08a2a', 0.82), { lw: 2 }); }
  return T;
}

function arm3D(m, side, a, look, T, B) {
  const O = look.outfit || {}, sl = look.sleeve || O.sleeve || (T && T.sleeve) || 'none', limbs = look.limbs || 'skin', sc = O.sleeveColor || O.color || '#c8954a', skin = look.skin;
  const mv = clamp01(look._moving || 0), sh = a.sh, el = a.el;
  const dirU = rotDir((sh - 8) * mv, 0, side * sh * (1 - mv));
  const dirF = rotDir((sh + el - 8) * mv, 0, side * (sh + el) * (1 - mv));
  const S = [side * B.shX, B.shY, 0], E = [S[0] + dirU[0] * B.upLen, S[1] + dirU[1] * B.upLen, S[2] + dirU[2] * B.upLen], Hd = [E[0] + dirF[0] * B.foreLen, E[1] + dirF[1] * B.foreLen, E[2] + dirF[2] * B.foreLen];
  const stick = limbs === 'stick';
  const upCol = sl !== 'none' ? sc : skin, foreCol = sl === 'long' ? sc : skin;
  const rU = stick ? 0.014 : B.limbR, rF = stick ? 0.014 : B.limbR * 0.88;
  // shoulder cap + elbow joint spheres: the limb reads as one tapering
  // capsule, not two cylinders meeting at a point (v1.11).
  m.sphere(S[0], S[1], S[2], sl !== 'none' ? B.limbR * 1.28 : B.limbR * 1.12, sl !== 'none' ? sc : skin, { seg: [12, 10], lw: 2 });
  m.limb(S, E, rU, stick ? INK : upCol, { joint: 0 });
  m.sphere(E[0], E[1], E[2], rU * 0.95, stick ? INK : upCol, { seg: [10, 8], lw: 2 });
  m.limb(E, Hd, rF, stick ? INK : foreCol, { joint: 0 });
  // hand: flattened sphere + thumb bump (a bare ball read as a mitten)
  m.sphere(Hd[0], Hd[1], Hd[2], B.handR, look.gloves || skin, { r: [B.handR * 0.85, B.handR * 1.05, B.handR * 0.9], seg: [12, 10], lw: 2 });
  m.sphere(Hd[0] + side * 0.01, Hd[1] - 0.01, Hd[2] + B.handR * 0.75, B.handR * 0.38, look.gloves || skin, { seg: [8, 6], lw: 1 });
  return Hd;
}

function leg3D(m, side, leg, look, rootY, sit, B) {
  const Bo = look.bottom || {}, bt = Bo.type === 'pants' ? 'long' : (Bo.type || 'stick'), limbs = look.limbs || 'skin', col = Bo.color || '#3a4a6a', skin = look.skin;
  const hip = [side * B.hipX, rootY, 0];
  const foot = [side * (B.hipX + (sit ? 0.08 : 0.02)), B.shoeY + (leg.lift || 0) * U, (sit ? 0.22 : 0) + (leg.dx || 0) * U];
  const knee = ikKnee(hip, foot, B.thigh, B.shin, sit ? [side * 0.35, 0, 1] : [0, 0, 1]);
  const stick = limbs === 'stick' && (bt === 'stick' || bt === 'skirt' || bt === 'sarong');
  const cover = bt === 'long' ? 1 : bt === 'shorts' ? 0.45 : bt === 'capri' ? 0.72 : 0;
  const r = stick ? 0.013 : B.limbR * 1.15;
  if (stick) { m.limb(hip, knee, r, INK, {}); m.limb(knee, foot, r * 0.9, INK, {}); }
  else {
    m.limb(hip, knee, r, cover > 0 ? col : skin, { joint: 0 });
    m.sphere(knee[0], knee[1], knee[2], r * 0.95, cover > 0 ? col : skin, { seg: [10, 8], lw: 2 }); // knee joint: smooth bend, not a kink
    if (cover >= 1) m.limb(knee, foot, r * 0.92, col, { joint: 0 });
    else if (cover > 0) { const mid = [knee[0] + (foot[0] - knee[0]) * cover, knee[1] + (foot[1] - knee[1]) * cover, knee[2] + (foot[2] - knee[2]) * cover]; m.limb(knee, mid, r * 0.92, col, { joint: 0 }); m.limb(mid, foot, r * 0.85, skin, { joint: 0 }); }
    else m.limb(knee, foot, r * 0.92, skin, { joint: 0 });
  }
  // shoe
  const S = look.shoes || {}, scol = S.color || '#2f4fd8', st = S.type || 'sneaker';
  if (st === 'boots') { m.box(foot[0], 0.14, foot[2], 0.11, 0.24, 0.13, scol, { lw: 2 }); m.sphere(foot[0], 0.05, foot[2] + 0.03, 0.055, scol, { r: [0.055, 0.05, 0.10], seg: [8, 5], lw: 2 }); }
  else if (st === 'sandal') { m.sphere(foot[0], 0.035, foot[2] + 0.02, 0.05, shade(scol, 1.05), { r: [0.055, 0.025, 0.095], seg: [8, 5], lw: 2 }); m.box(foot[0], 0.06, foot[2] + 0.02, 0.10, 0.012, 0.03, INK, { lw: 1 }); }
  else if (st !== 'none') m.sphere(foot[0], 0.05, foot[2] + 0.03, 0.055, scol, { r: [0.055, 0.05, 0.10], seg: [8, 5], lw: 2 });
  return { hip, foot };
}

function bottom3D(m, look, drop = 0, B) {
  const Bo = look.bottom || {}, bt = Bo.type === 'pants' ? 'long' : Bo.type, col = Bo.color || '#3a4a6a';
  const kY = B.hipY / HIP_Y, w = B.prof[0][0] / 0.20; // scale to the model's hips
  if (['long', 'shorts', 'capri'].includes(bt)) {
    m.box(0, 0.66 * kY - drop, 0, 0.30 * w, 0.10 * kY, 0.22 * w, col, { lw: 3 });
    if (Bo.belt !== false) { m.box(0, 0.70 * kY - drop, 0, 0.31 * w, 0.035 * kY, 0.23 * w, Bo.belt || shade(col, 0.55), { lw: 2 }); m.sphere(0, 0.70 * kY - drop, 0.115 * w, 0.018, '#f2c230', { r: [0.018, 0.016, 0.008], seg: [6, 4], lw: 1 }); }
  }
  // Skirt/sarong drop with the hips too, but never below the ground.
  if (bt === 'skirt') m.frustum(0, Math.max(0.05, 0.30 * kY - drop), 0.66 * kY - drop, 0.52 * w, 0.32 * w, 0.30 * w, 0.22 * w, col, { lw: 3 });
  if (bt === 'sarong') m.frustum(0, Math.max(0.05, 0.08 * kY - drop), 0.66 * kY - drop, 0.44 * w, 0.32 * w, 0.26 * w, 0.22 * w, col, { lw: 3 });
}

// ---------------------------------------------------------------- the character
/** Build a 3D character mesh. opts: { look, pose, face, moving (0..1), rot (deg, fall), held3d {mesh, hand} }.
 *  look/pose/face are the same shapes charFront takes. Returns a Mesh in local space (feet at origin, faces +Z). */
export const char3D = (o = {}) => {
  const look = { skin: '#ffffff', outfit: { type: 'tunic', color: '#c8954a' }, bottom: { type: 'stick' }, shoes: { type: 'sneaker', color: '#2f4fd8' }, acc: [], ...(o.look || {}) };
  const P0 = { sit: 0, crouch: 0, lookX: 0, lookY: 0, bob: 0, lean: 0, sx: 1, sy: 1, headTilt: 0, headNod: 0, turn: 0, armL: { sh: 8, el: 6 }, armR: { sh: 8, el: 6 }, legL: { dx: 0, lift: 0 }, legR: { dx: 0, lift: 0 } };
  const oP = o.pose || {};
  const P = { ...P0, ...oP, armL: { ...P0.armL, ...(oP.armL || {}) }, armR: { ...P0.armR, ...(oP.armR || {}) }, legL: { ...P0.legL, ...(oP.legL || {}) }, legR: { ...P0.legR, ...(oP.legR || {}) } };
  const moodF = (typeof o.mood === 'string' ? (CH_MOODS[o.mood] || CH_FACES[o.mood] || {}) : {}), moodFL = (typeof look.mood === 'string' ? (CH_MOODS[look.mood] || CH_FACES[look.mood] || {}) : {});
  const F = { eyeOpen: 1, happy: 0, wide: 0, browAngle: 0, browY: 0, mouthCurve: 0.35, mouthOpen: 0, mouthW: 1, blush: 1, eyeX: 0, eyeY: 0, blink: 0, sweat: 0, tear: 0, ...moodF, ...moodFL, ...(o.face || {}) };
  const B = BM(look);
  // Hair motion state (v1.14): t = frame number (wind + idle sway), phase =
  // walk phase in cycles (step-synced bounce — bob has 2 bumps per cycle),
  // moving = walk weight 0..1, wind = per-character wind 0..1 (look.hair.wind).
  const S = { t: o.hairT ?? 0, phase: o.hairPhase ?? 0, moving: clamp01(o.moving || 0), wind: (look.hair && typeof look.hair.wind === 'number') ? look.hair.wind : (look.hat && typeof look.hat.wind === 'number') ? look.hat.wind : 0.15 };
  const skin = look.skin, SIT = clamp01(P.sit || 0), CRO = clamp01(P.crouch || 0);
  const drop = (SIT * 0.243 + CRO * 0.266) * (B.hipY / HIP_Y), rootY = B.hipY - drop - (P.bob || 0) * U;
  const m = new Mesh();
  // legs + shoes (world space, not leaned)
  leg3D(m, -1, P.legL, look, rootY, SIT, B);
  leg3D(m, 1, P.legR, look, rootY, SIT, B);
  bottom3D(m, look, drop, B);
  // upper body (leaned about the hips) — dropped by `drop` when sitting/crouching
  // so the torso meets the legs (the legs already start at the dropped rootY).
  const up = new Mesh();
  const T = torso3D(up, look, P, B);
  // neck — tapered (wider at the shoulders, narrower at the chin) so the
  // neck-shoulder transition reads as trapezius, not a pipe (v1.11).
  up.cyl(0, B.headY - 0.245, 0, 0.078, 0.062, 0.20, skin, { seg: [20], lw: 2 });
  // head group (rotated about the head centre)
  const head = new Mesh();
  // Head sphere, high tessellation (v1.10.2): [10, 7] made every quad a big
  // flat facet — in close-up orbit the face read as a faceted globe. [24, 16]
  // keeps the silhouette smooth (sagitta ~1 px at close-up) and, with the
  // smooth per-vertex shading, the skin reads as one solid surface.
  head.sphere(0, 0, 0, HEAD_R, skin, { r: [0.28, 0.27, 0.28], seg: [24, 16], lw: 3 });
  // ears tucked in (v1.11): the old ±0.27 poked through the hair dome
  // (outer edge 0.31 > dome 0.295) and read as tan spots in the hair.
  head.sphere(-0.255, 0.02, 0, 0.038, skin, { seg: [7, 5], lw: 2 });
  head.sphere(0.255, 0.02, 0, 0.038, skin, { seg: [7, 5], lw: 2 });
  face3D(head, F, look);
  hair3D(head, look.hair, skin, S);
  hat3D(head, look.hat, S);
  // Head scale (v1.11): the face is built for the adult head (r 0.28);
  // scaling the whole head group keeps the eyes/mouth on the surface for
  // other models (a child's head is bigger relative to its body).
  const k = B.headR / HEAD_R;
  if (k !== 1) head.xform(eulerMat(0, 0, 0), [0, 0, 0], [k, k, k]);
  const yaw = clamp((P.turn || 0) * 30 + (P.lookX || 0) * 25, -45, 45), pitch = clamp((P.headNod || 0) * 1.5 + (P.lookY || 0) * 20, -25, 25);
  rotAbout(head, [0, 0, 0], eulerMat(pitch, yaw, P.headTilt || 0));
  head.xform(eulerMat(0, 0, 0), [0, B.headY, 0]);
  up.merge(head);
  // arms (in the leaned upper-body space)
  const lookMv = { ...look, _moving: clamp01(o.moving || 0) };
  const handL = arm3D(up, -1, P.armL, lookMv, T, B), handR = arm3D(up, 1, P.armR, lookMv, T, B);
  up.xform(eulerMat(0, 0, 0), [0, -drop, 0]);
  rotAbout(up, [0, rootY, 0], eulerMat(0, 0, P.lean || 0));
  m.merge(up);
  // held 3D prop (a Mesh placed at the hand; the hand y is in pre-drop `up` space)
  if (o.held3d && o.held3d.mesh) {
    const h = o.held3d.hand === 'L' ? handL : handR;
    const hm = o.held3d.mesh;
    hm.place({ p: [h[0], h[1] - drop, h[2] + 0.03], yaw: o.held3d.yaw || 0, rx: o.held3d.rx || 0, s: o.held3d.s || 1 });
    m.merge(hm);
  }
  // fall rotation about the feet, then squash/stretch about the feet
  if (o.rot) rotAbout(m, [0, 0, 0], eulerMat(o.rot, 0, 0));
  const sx = P.sx || 1, sy = P.sy || 1;
  if (sx !== 1 || sy !== 1) m.xform(eulerMat(0, 0, 0), [0, 0, 0], [sx, sy, sx]);
  return m;
};

/** Robot cast member (robotFront equivalent): boxy head + antenna + panel body. */
export const robot3D = (o = {}) => {
  const look = { skin: '#c8d2dc', outfit: { type: 'tunic', color: '#8a96a6' }, ...(o.look || {}) };
  const m = new Mesh(), c = look.outfit.color;
  m.box(0, 0.35, 0, 0.34, 0.62, 0.24, c, { lw: 4 });
  m.box(0, 0.72, 0.125, 0.20, 0.12, 0.01, '#3a8ae0', { lw: 2 });
  m.box(0, 1.30, 0, 0.30, 0.22, 0.10, shade(c, 0.8), { lw: 3 });
  m.box(0, 1.62, 0, 0.44, 0.44, 0.40, look.skin, { lw: 4 });
  m.sphere(-0.10, 1.66, 0.20, 0.045, '#17121a', { seg: [8, 6], lw: 1 });
  m.sphere(0.10, 1.66, 0.20, 0.045, '#17121a', { seg: [8, 6], lw: 1 });
  m.box(0, 1.52, 0.20, 0.12, 0.02, 0.01, '#17121a', { lw: 1 });
  m.limb([0, 1.86, 0], [0, 2.02, 0], 0.015, INK, {});
  m.sphere(0, 2.04, 0, 0.035, '#e84a4a', { seg: [7, 5], lw: 1 });
  m.limb([-0.17, 1.05, 0], [-0.28, 0.80, 0], 0.04, shade(c, 0.85), {});
  m.limb([0.17, 1.05, 0], [0.28, 0.80, 0], 0.04, shade(c, 0.85), {});
  m.limb([-0.09, 0.05, 0], [-0.09, 0.02, 0], 0.05, shade(c, 0.7), {});
  m.limb([0.09, 0.05, 0], [0.09, 0.02, 0], 0.05, shade(c, 0.7), {});
  return m;
};

/** Build a character mesh from a buildActor timeline at frame f.
 *  base = { look, seed, tag } (same as actorSpec base); scale = world scale (story sprite scale). */
export const char3DFromTimeline = (tl, f, base = {}, scale = 1) => {
  const s = tl.at(f);
  const opts = actorOpts(f, { ...base, pose: s.pose, faces: tl.faces, facing: s.facing, view: s.view, eyeBias: [s.eyeX, s.eyeY] });
  // Hair motion (v1.14): the frame number and the walk phase (cycles) drive
  // the strand sway — without them the hair would be frozen in time.
  const mesh = (base.robot ? robot3D : char3D)({ ...opts, moving: s.moving, rot: s.rot, hairT: f, hairPhase: s.phase });
  // Yaw convention: the 2D timeline's yaw is the facing [sin(yaw), -cos(yaw)]
  // (yaw 180 = facing the camera at +Z), but the mesh is built facing +Z and
  // Mesh.place rotates by Ry(yaw), which maps +Z to [sin(yaw), cos(yaw)].
  // yaw_3d = 180 - yaw_2d makes the two facings agree (checked at 0/90/180/270).
  mesh.place({ p: s.pos, yaw: 180 - s.yaw, s: scale });
  return mesh;
};

export { CH_COSTUMES };
