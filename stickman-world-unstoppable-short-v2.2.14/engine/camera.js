// V3 camera-move library. Builds keyframes for camFromKeys() in motion.js, so every move gets the same
// smootherstep glides, spline paths, creeping holds and impact kicks as before.
//
//   import { Cam, camMove, pickMove } from './camera.js';
//   const KEYS = Cam.start({ pos: [0, 2, 8], look: [0, 1.6, 0], fov: 40 }, 0)   // shot starts at frame 0
//     .hold(12).zoomIn(30, { to: 28 }).panRight(36, { deg: 10 }).dollyOut(24, { m: 2 }).keys();
//   export const camAt = (f) => camMove(KEYS, f, { handheld: 0.4, kicks: [{ f: 70, a: 0.04 }] });
//
// Conventions: pos/look are world metres [x,y,z]; fov is the VERTICAL fov in degrees; deg is camera rotation.
// "Right" = the camera's right-hand side. Frames are relative durations (n) from the current end of the chain.
import { camFromKeys } from './motion.js';

const RAD = Math.PI / 180, DEG = 180 / Math.PI;
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const len = (a) => Math.hypot(a[0], a[1], a[2]);
const norm = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const UP = [0, 1, 0];
const clampFov = (v) => Math.max(8, Math.min(85, v));

/** Horizontal fov of the 9:16 vertical frame for a vertical fov. A pan bigger than this replaces the whole picture. */
export const hfovOf = (vfov) => 2 * Math.atan(Math.tan(vfov * RAD / 2) * 0.5625) * DEG;

/** Basis of a camera: forward, right, up (world up stays up; roll is separate). */
export const basis = (pos, look) => { const f = norm(sub(look, pos)), r = norm(cross(f, UP)), u = cross(r, f); return { f, r, u }; };

/** Rotate the look-at point around the camera: yaw (right>0) and pitch (up>0), degrees. */
const turn = (pos, look, yaw = 0, pitch = 0) => {
  const d = len(sub(look, pos)), { f, r, u } = basis(pos, look);
  let v = add(mul(f, Math.cos(yaw * RAD)), mul(r, Math.sin(yaw * RAD)));
  v = add(mul(v, Math.cos(pitch * RAD)), mul(u, Math.sin(pitch * RAD)));
  return add(pos, mul(norm(v), d));
};
/** Orbit the camera position around a centre (world up axis). deg>0 moves the camera to its right. */
const orbitPos = (pos, centre, deg) => {
  const v = sub(pos, centre), a = deg * RAD, c = Math.cos(a), s = Math.sin(a);
  return add(centre, [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c]);
};

export class CamPath {
  constructor(st, f0 = 0) { this.st = { pos: [...st.pos], look: [...st.look], fov: st.fov, roll: st.roll || 0 }; this.f = f0; this.K = [{ f: f0, ...this.st }]; this.kicks = []; this.log = []; }
  /** Generic move to an explicit state. Every named move below is built on this. */
  goTo(n, to = {}, { ease = 'smooth', path = null, tag = 'goTo' } = {}) {
    const s = { pos: to.pos || this.st.pos, look: to.look || this.st.look, fov: clampFov(to.fov ?? this.st.fov), roll: to.roll ?? this.st.roll };
    this.f += n; const k = { f: this.f, pos: [...s.pos], look: [...s.look], fov: s.fov, roll: s.roll, ease };
    if (path) k.path = path.map((p) => [...p]);
    this.K.push(k); this.log.push({ tag, a: this.f - n, b: this.f, from: this.st, to: s }); this.st = s; return this;
  }
  /** Stay put (the creep in camFromKeys still pushes in slightly, so nothing is ever frozen). */
  hold(n) { return this.goTo(n, {}, { ease: 'smooth', tag: 'hold' }); }

  // ---- lens moves (camera stays, fov changes) ----
  /** Optical zoom in. { to: fov } or { by: 0.7 } (x0.7 fov). */
  zoomIn(n, { to, by = 0.72, ease = 'smooth' } = {}) { return this.goTo(n, { fov: to ?? this.st.fov * by }, { ease, tag: 'zoomIn' }); }
  zoomOut(n, { to, by = 1.4, ease = 'smooth' } = {}) { return this.goTo(n, { fov: to ?? this.st.fov * by }, { ease, tag: 'zoomOut' }); }

  // ---- dolly (camera physically moves along its view axis) ----
  dollyIn(n, { m = 2, ease = 'smooth' } = {}) { const { f } = basis(this.st.pos, this.st.look); const d = len(sub(this.st.look, this.st.pos)); return this.goTo(n, { pos: add(this.st.pos, mul(f, Math.min(m, d - 0.6))) }, { ease, tag: 'dollyIn' }); }
  dollyOut(n, { m = 2, ease = 'smooth' } = {}) { const { f } = basis(this.st.pos, this.st.look); return this.goTo(n, { pos: sub(this.st.pos, mul(f, m)) }, { ease, tag: 'dollyOut' }); }
  /** Vertigo shot: camera moves back/forward while the fov compensates, so the subject keeps its size and the world stretches. */
  dollyZoom(n, { m = 3, ease = 'smooth' } = {}) {
    const { f } = basis(this.st.pos, this.st.look), d0 = len(sub(this.st.look, this.st.pos)), d1 = Math.max(0.8, d0 + m);
    const fov1 = clampFov(2 * Math.atan(Math.tan(this.st.fov * RAD / 2) * d0 / d1) * DEG);
    return this.goTo(n, { pos: sub(this.st.pos, mul(f, d1 - d0)), fov: fov1 }, { ease, tag: 'dollyZoom' });
  }

  // ---- pan / tilt (camera stays, aims elsewhere). Keep pans under hfovOf(fov) for subject-to-subject moves. ----
  panRight(n, { deg = 12, ease = 'smooth' } = {}) { return this.goTo(n, { look: turn(this.st.pos, this.st.look, deg, 0) }, { ease, tag: 'panRight' }); }
  panLeft(n, { deg = 12, ease = 'smooth' } = {}) { return this.goTo(n, { look: turn(this.st.pos, this.st.look, -deg, 0) }, { ease, tag: 'panLeft' }); }
  tiltUp(n, { deg = 10, ease = 'smooth' } = {}) { return this.goTo(n, { look: turn(this.st.pos, this.st.look, 0, deg) }, { ease, tag: 'tiltUp' }); }
  tiltDown(n, { deg = 10, ease = 'smooth' } = {}) { return this.goTo(n, { look: turn(this.st.pos, this.st.look, 0, -deg) }, { ease, tag: 'tiltDown' }); }
  /** Fast pan with overshoot feel: easeOut + a little roll that settles. */
  whipPan(n = 8, { deg = 30, dir = 1, ease = 'easeOut' } = {}) { return this.goTo(n, { look: turn(this.st.pos, this.st.look, deg * dir, 0), roll: this.st.roll + 2.5 * dir }, { ease, tag: 'whipPan' }).goTo(6, { roll: this.st.roll - 2.5 * dir }, { ease: 'smooth', tag: 'whipSettle' }); }

  // ---- truck / pedestal / crane (camera and target move together) ----
  truckRight(n, { m = 2, ease = 'smooth' } = {}) { const { r } = basis(this.st.pos, this.st.look), o = mul(r, m); return this.goTo(n, { pos: add(this.st.pos, o), look: add(this.st.look, o) }, { ease, tag: 'truckRight' }); }
  truckLeft(n, { m = 2, ease = 'smooth' } = {}) { return this.truckRight(n, { m: -m, ease }).retag('truckLeft'); }
  pedestalUp(n, { m = 1.5, ease = 'smooth' } = {}) { const o = [0, m, 0]; return this.goTo(n, { pos: add(this.st.pos, o), look: add(this.st.look, o) }, { ease, tag: 'pedestalUp' }); }
  pedestalDown(n, { m = 1.5, ease = 'smooth' } = {}) { return this.pedestalUp(n, { m: -m, ease }).retag('pedestalDown'); }
  /** Crane: camera rises while still looking at the subject (look point fixed), optionally pulling back for a reveal. */
  craneUp(n, { m = 3, back = 0, ease = 'smooth' } = {}) { const { f } = basis(this.st.pos, this.st.look); return this.goTo(n, { pos: add(sub(this.st.pos, mul([f[0], 0, f[2]], back)), [0, m, 0]) }, { ease, tag: 'craneUp' }); }
  craneDown(n, { m = 3, ease = 'smooth' } = {}) { return this.craneUp(n, { m: -m, ease }).retag('craneDown'); }

  // ---- arcs ----
  /** Orbit the current look-at point. deg>0: camera swings to its right. Uses via-points so the arc is round, not a chord. */
  orbit(n, { deg = 40, ease = 'smooth', centre } = {}) {
    const c = centre || this.st.look, p0 = this.st.pos, via = [0.25, 0.5, 0.75].map((t) => orbitPos(p0, c, deg * t));
    const look = centre ? this.st.look : c; return this.goTo(n, { pos: orbitPos(p0, c, deg), look }, { ease, path: via, tag: 'orbit' });
  }
  /** Dutch tilt / roll. */
  roll(n, { deg = 4, ease = 'smooth' } = {}) { return this.goTo(n, { roll: this.st.roll + deg }, { ease, tag: 'roll' }); }
  /** Aim at a new target (rack-pan between subjects). */
  lookTo(n, target, { ease = 'smooth' } = {}) { return this.goTo(n, { look: target }, { ease, tag: 'lookTo' }); }
  /** Follow a moving subject: pass its positions per frame; the camera tracks sideways at a fixed offset. */
  follow(n, subjectEnd, { ease = 'smooth' } = {}) { const dl = sub(subjectEnd, this.st.look); return this.goTo(n, { pos: add(this.st.pos, dl), look: subjectEnd }, { ease, tag: 'follow' }); }

  /** Impact flip-shake at a frame offset from the chain's current end (passed on to camFromKeys). */
  kick(atOffset = 0, a = 0.04) { this.kicks.push({ f: this.f + atOffset, a }); return this; }
  retag(tag) { this.log[this.log.length - 1].tag = tag; return this; }
  keys() { return this.K; }
  end() { return this.f; }
}
export const Cam = { start: (st, f0 = 0) => new CamPath(st, f0) };

/** Deterministic hand-held wobble (small, slow). amp 0 = locked off, 0.3 = steady-cam, 1 = documentary. */
export const handheld = (f, amp = 0.4, seed = 1) => {
  const n = (a, b) => Math.sin((f + seed * 13) * a) * 0.6 + Math.sin((f + seed * 29) * b + 1.3) * 0.4;
  return { dl: [n(0.071, 0.113) * 0.045 * amp, n(0.087, 0.131) * 0.035 * amp, n(0.063, 0.097) * 0.045 * amp], droll: n(0.049, 0.083) * 0.22 * amp };
};

/** Evaluate a key list at frame f: camFromKeys glides + creep + kicks, plus optional hand-held wobble and a shake window. */
export const camMove = (K, f, { creep = 0.0012, kicks = [], handheld: hh = 0, seed = 1, shake } = {}) => {
  const c = camFromKeys(K, f, { creep, kicks });
  if (hh) { const h = handheld(f, hh, seed); c.look = add(c.look, mul(h.dl, len(sub(c.look, c.pos)) / 6)); c.roll = (c.roll || 0) + h.droll; }
  if (shake && f >= shake.f && f < shake.f + shake.n) { const k = 1 - (f - shake.f) / shake.n, s = Math.sin((f - shake.f) * 2.9) * shake.a * k; c.look = add(c.look, [s * 0.5, s * 0.35, s * 0.4]); c.roll = (c.roll || 0) + s * 9; }
  return c;
};

// ---- variety helper: pick a different move for each shot so the short never feels repetitive ----
export const MOVES = {
  pushIn: (c, n) => c.zoomIn(n, { by: 0.8 }),
  dollyPush: (c, n) => c.dollyIn(n, { m: 1.6 }),
  pullBack: (c, n) => c.dollyOut(n, { m: 2.4 }),
  zoomOut: (c, n) => c.zoomOut(n, { by: 1.3 }),
  panRight: (c, n) => c.panRight(n, { deg: 8 }),
  panLeft: (c, n) => c.panLeft(n, { deg: 8 }),
  truckRight: (c, n) => c.truckRight(n, { m: 1.6 }),
  truckLeft: (c, n) => c.truckLeft(n, { m: 1.6 }),
  craneUp: (c, n) => c.craneUp(n, { m: 2.2, back: 0.8 }),
  craneDown: (c, n) => c.craneDown(n, { m: 1.8 }),
  tiltUp: (c, n) => c.tiltUp(n, { deg: 7 }),
  tiltDown: (c, n) => c.tiltDown(n, { deg: 7 }),
  orbit: (c, n) => c.orbit(n, { deg: 28 }),
  orbitBack: (c, n) => c.orbit(n, { deg: -28 }),
  dutchPush: (c, n) => c.zoomIn(Math.round(n * 0.7), { by: 0.85 }).roll(Math.round(n * 0.3), { deg: 3 }),
  vertigo: (c, n) => c.dollyZoom(n, { m: 2.5 }),
};
const FAMILY = { pushIn: 'in', dollyPush: 'in', dutchPush: 'in', zoomOut: 'out', pullBack: 'out', vertigo: 'out', panRight: 'pan', panLeft: 'pan', whip: 'pan', truckRight: 'truck', truckLeft: 'truck', craneUp: 'crane', craneDown: 'crane', tiltUp: 'tilt', tiltDown: 'tilt', orbit: 'orbit', orbitBack: 'orbit' };
/** Choose a move for shot index i. Never repeats the previous move's family; alternates direction; `mood` biases the choice.
 *  mood: 'calm' | 'tense' | 'reveal' | 'impact' | 'any'. Returns the move name. */
export const pickMove = (i, prev = null, mood = 'any') => {
  const pool = { calm: ['pushIn', 'truckRight', 'panLeft', 'dollyPush', 'orbit', 'truckLeft'], tense: ['dutchPush', 'dollyPush', 'pushIn', 'vertigo', 'tiltUp'],
    reveal: ['pullBack', 'craneUp', 'zoomOut', 'tiltUp', 'orbitBack'], impact: ['dollyPush', 'dutchPush', 'pushIn'], any: Object.keys(MOVES) }[mood] || Object.keys(MOVES);
  const ok = pool.filter((m) => !prev || FAMILY[m] !== FAMILY[prev]); const list = ok.length ? ok : pool;
  return list[(i * 7 + 3) % list.length];
};
/** Convenience: build a whole shot's keys from a start state + a move name (or a function(cam, n)). */
export const shotMove = (start, f0, f1, move = 'pushIn', { holdIn = 8, holdOut = 6 } = {}) => {
  const c = Cam.start(start, f0), n = Math.max(6, f1 - f0 - holdIn - holdOut);
  c.hold(holdIn); (typeof move === 'function' ? move : MOVES[move])(c, n); c.hold(Math.max(1, f1 - c.end()));
  return c.keys();
};

/** Classify the move of a camera state change (used by tools/camcheck.mjs). */
export const classify = (a, b) => {
  const da = sub(b.pos, a.pos), dl = sub(b.look, a.look), d0 = len(sub(a.look, a.pos)), d1 = len(sub(b.look, b.pos));
  const A = basis(a.pos, a.look), B = basis(b.pos, b.look);
  const yaw = Math.atan2(-cross(A.f, B.f)[1], A.f[0] * B.f[0] + A.f[2] * B.f[2]) * DEG, pitch = (Math.asin(B.f[1]) - Math.asin(A.f[1])) * DEG;
  const fovR = b.fov / a.fov, moved = len(da);
  const side = Math.abs(da[0] * A.r[0] + da[1] * A.r[1] + da[2] * A.r[2]);
  if (Math.abs(fovR - 1) > 0.08 && moved < 0.15 * d0) return fovR < 1 ? 'zoom-in' : 'zoom-out';
  if (moved > 0.12 * d0 && Math.abs(yaw) < 3 && side > 0.6 * moved) return 'truck';
  if (moved > 0.12 * d0 && Math.abs(da[1]) > 0.7 * moved) return 'crane/pedestal';
  if (moved > 0.08 * d0 && Math.abs(d1 - d0) > 0.6 * moved) return d1 < d0 ? 'dolly-in' : 'dolly-out';
  if (moved > 0.1 * d0 && Math.abs(yaw) > 8) return 'orbit';
  if (Math.abs(yaw) > 3 && Math.abs(yaw) >= Math.abs(pitch)) return yaw > 0 ? 'pan-right' : 'pan-left';
  if (Math.abs(pitch) > 3) return pitch > 0 ? 'tilt-up' : 'tilt-down';
  if (Math.abs((b.roll || 0) - (a.roll || 0)) > 2) return 'dutch/roll';
  return 'static';
};

// ======================================================================================================================
// V3.2 point-of-view cameras (added, nothing above changed)
//   TPP = third-person: camera behind the character (over-the-shoulder), character shown from the back (charFront {view:'back'}).
//   FPP = first-person: camera at the character's eyes, the character's own body is not drawn (add chFppHands for hands).
// A character state is { pos:[x,y,z] (feet), yaw (deg; 0 faces -z, +90 faces +x), height (m, default 1.7), moving 0..1, phase (walk cycles) }.
// ======================================================================================================================
const fwdOf = (yaw) => [Math.sin(yaw * RAD), 0, -Math.cos(yaw * RAD)];
const rightOf = (yaw) => [Math.cos(yaw * RAD), 0, Math.sin(yaw * RAD)];
/** Third-person camera behind the character. o: dist (m, scales with height), height (camera height as fraction of body height), side (over-the-shoulder offset, m), lookAhead (m), lookY (fraction of height), fov, roll. */
export const tppCam = (c, o = {}) => {
  const h = c.height || 1.7, k = h / 1.7, f = fwdOf(c.yaw || 0), r = rightOf(c.yaw || 0), dist = (o.dist ?? 2.8) * k, side = (o.side ?? 0.35) * k;
  const pos = add(add(add(c.pos, [0, (o.height ?? 1.05) * h, 0]), mul(f, -dist)), mul(r, side));
  const look = add(add(c.pos, [0, (o.lookY ?? 0.78) * h, 0]), add(mul(f, (o.lookAhead ?? 3.2) * k), mul(r, side * 0.25)));
  return { pos, look, fov: o.fov ?? 42, roll: o.roll ?? 0 };
};
/** First-person camera at the eyes, with walk bob, sway and a little roll while moving. o: eye (fraction of height), headYaw/pitch (deg), fov, bob (0..1 strength). */
export const fppCam = (c, o = {}) => {
  const h = c.height || 1.7, f = fwdOf((c.yaw || 0) + (o.headYaw || 0)), r = rightOf(c.yaw || 0), mv = c.moving ?? 0, ph = (c.phase || 0) * Math.PI * 2, bobK = (o.bob ?? 1) * mv;
  const eye = add(add(c.pos, [0, (o.eye ?? 0.93) * h + Math.abs(Math.sin(ph)) * 0.04 * h * bobK, 0]), add(mul(f, 0.12 * h / 1.7), mul(r, Math.sin(ph) * 0.02 * h * bobK)));
  const pit = (o.pitch || 0) * RAD, d = [f[0] * Math.cos(pit), Math.sin(pit), f[2] * Math.cos(pit)];
  return { pos: eye, look: add(eye, mul(d, 8)), fov: o.fov ?? 56, roll: Math.sin(ph) * 0.9 * bobK + (o.roll || 0) };
};
/** Smoothed character state (average of recent frames) so the camera follows with natural lag instead of jittering with every step. */
export const smoothState = (stateAt, f, n = 6, step = 2) => {
  let px = 0, py = 0, pz = 0, sx = 0, sz = 0; for (let i = 0; i < n; i++) { const s = stateAt(f - i * step); px += s.pos[0]; py += s.pos[1]; pz += s.pos[2]; sx += Math.sin((s.yaw || 0) * RAD); sz += Math.cos((s.yaw || 0) * RAD); }
  const s0 = stateAt(f); return { ...s0, pos: [px / n, py / n, pz / n], yaw: Math.atan2(sx, sz) * DEG };
};
/** Camera for frame f. mode 'tpp' | 'fpp'. stateAt(f) returns the character state. tpp smooths the follow; fpp uses the exact state (the eyes move with the body). */
export const povCam = (f, mode, stateAt, o = {}) => (mode === 'fpp' ? fppCam(stateAt(f), o) : tppCam(smoothState(stateAt, f, o.smooth ?? 6, o.step ?? 2), o));
/** Interpolate two camera states (t 0..1): use it to glide from a normal camera into TPP, or from TPP into FPP ("into the eyes"). */
export const blendCam = (a, b, t) => ({ pos: lerp3v(a.pos, b.pos, t), look: lerp3v(a.look, b.look, t), fov: a.fov + (b.fov - a.fov) * t, roll: (a.roll || 0) + ((b.roll || 0) - (a.roll || 0)) * t });
const lerp3v = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
/** Which card to draw for a character seen by a camera: { view: 'front'|'back', facing: 1|-1 }. Billboards have no profile, so side views pick the nearer of front/back. */
export const viewOfYaw = (yaw, camPos, charPos) => {
  const f = fwdOf(yaw), r = rightOf(yaw), d = norm([camPos[0] - charPos[0], 0, camPos[2] - charPos[2]]), dotF = f[0] * d[0] + f[2] * d[2], dotR = r[0] * d[0] + r[2] * d[2];
  return { view: dotF >= 0 ? 'front' : 'back', facing: dotR >= 0 ? 1 : -1, towardCamera: dotF };
};
/** Keyframes for camFromKeys from a POV camera (every `step` frames), so POV shots can be mixed with Cam paths, kicks and handheld. */
export const povKeys = (f0, f1, mode, stateAt, o = {}, step = 4) => { const K = []; for (let f = f0; f <= f1 + step; f += step) { const c = povCam(Math.min(f, f1), mode, stateAt, o); K.push({ f: Math.min(f, f1), pos: c.pos, look: c.look, fov: c.fov, roll: c.roll, ease: 'linear' }); } return K; };
