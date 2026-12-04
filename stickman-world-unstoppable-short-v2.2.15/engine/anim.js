// V3.1 smooth-motion toolkit. Everything is a pure function of the frame number (stateless), so any frame can be rendered alone.
// Rule of thumb: nothing snaps. Poses and expressions are numbers that glide (ease + small overshoot), parts lag behind the body
// (follow-through), and every standing character keeps breathing, shifting weight and blinking.
export const clamp01 = (x) => Math.max(0, Math.min(1, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const EASE = {
  lin: (t) => t, smooth: (t) => t * t * t * (t * (t * 6 - 15) + 10), inOut: (t) => t * t * (3 - 2 * t), out: (t) => 1 - (1 - t) ** 3, in: (t) => t ** 3,
  back: (t, s = 1.6) => 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2,                     // overshoot then settle
  elastic: (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.exp(-6 * t) * Math.cos(t * 9)),    // springy settle
  settle: (t) => { const sm = t * t * t * (t * (t * 6 - 15) + 10); return sm + 0.12 * Math.sin(Math.PI * t) * t; },   // smootherstep + ~2.5% overshoot that settles: the default for poses
  anticip: (t) => { const s = 1.7; return t * t * ((s + 1) * t - s); },                  // small wind-up then go
};
/** Blend two numbers or two plain objects of numbers (recursively). Non-numbers switch at t >= 0.5. */
export const blend = (a, b, t) => {
  if (typeof a === 'number' && typeof b === 'number') return a + (b - a) * t;
  if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a)) { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = k in a && k in b ? blend(a[k], b[k], t) : (k in b ? (t >= 0.5 ? b[k] : undefined) : (t < 0.5 ? a[k] : undefined)); return o; }
  return t >= 0.5 ? b : a;
};
/** Value between two keyframes: tween(f, f0, f1, a, b, 'back'). */
export const tween = (f, f0, f1, a, b, ease = 'inOut') => blend(a, b, (EASE[ease] || EASE.inOut)(clamp01((f - f0) / Math.max(1, f1 - f0))));
/** Keyframe track: keys = [[frame, value, ease?, dur?], ...] sorted by frame. Each key starts a glide at its frame that lasts `dur`
 *  frames (default 14) with the given ease (default 'settle' = gentle start, small overshoot). Interrupted glides continue from where they were,
 *  so values never jump. Values may be numbers or plain objects (poses, expressions). */
export const track = (f, keys, defDur = 14, defEase = 'settle') => {
  const ev = (n, ff) => { if (n === 0) return keys[0][1]; const [kf, v, ease, dur] = keys[n], from = ev(n - 1, kf); return blend(from, v, (EASE[ease || defEase] || EASE.settle)(clamp01((ff - kf) / (dur ?? defDur)))); };
  let n = 0; while (n + 1 < keys.length && f >= keys[n + 1][0]) n++; return ev(n, f);
};
/** Closed-form damped spring from `from` to `to` starting at f0 (freq in Hz-ish, zeta 0.3-0.7 = bouncy, 1 = no overshoot). */
export const spring = (f, f0, from, to, freq = 2.2, zeta = 0.45, fps = 30) => {
  const t = Math.max(0, f - f0) / fps, w = freq * 2 * Math.PI, d = w * Math.sqrt(Math.max(1e-6, 1 - zeta * zeta)), e = Math.exp(-zeta * w * t);
  return to + (from - to) * e * (Math.cos(d * t) + (zeta * w / d) * Math.sin(d * t));
};
/** Follow-through: sample any function of frame a few frames late (hats, hair, tails, held props lag the body). */
export const lag = (fn, f, frames) => fn(f - frames);
const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
/** Eyelid closed amount 0..1 with a smooth 6-frame blink at pseudo-random intervals. */
export const blinkAmt = (f, seed = 1) => { const period = 78 + hash(seed) * 40; const k = ((f + hash(seed + 3) * period) % period); return k < 6 ? Math.sin(k / 6 * Math.PI) : 0; };
/** Continuous idle for a standing character: breathing, weight shift, tiny head drift. All in the units charFront expects. */
export const idleLife = (f, seed = 1) => {
  const a = f * 0.075 + seed * 2.3, b = f * 0.021 + seed * 5.1;
  return { bob: Math.sin(a) * 3.2, sx: 1 + Math.sin(a) * 0.006, sy: 1 - Math.sin(a) * 0.008, lean: Math.sin(b) * 1.6, headTilt: Math.sin(f * 0.034 + seed) * 2.2 + Math.sin(f * 0.011 + seed * 3) * 1.4, headNod: Math.sin(f * 0.027 + seed * 1.7) * 1.8, armSway: Math.sin(a * 0.9) * 2.4, eyeX: Math.sin(f * 0.013 + seed) * 0.35, eyeY: Math.sin(f * 0.017 + seed * 2) * 0.15 };
};
/** Walk cycle for continuous phase (cycles, not frames). Returns leg/arm offsets and the body bob. stride in design px. */
export const walkCycle = (phase, stride = 46, lift = 26) => {
  const a = phase * Math.PI * 2, s = Math.sin(a), c = Math.cos(a);
  return { legL: { dx: s * stride, lift: Math.max(0, c) * lift }, legR: { dx: -s * stride, lift: Math.max(0, -c) * lift }, bob: -Math.abs(c) * 7, lean: s * 1.4, armL: { sh: 8 - s * 18, el: 8 }, armR: { sh: 8 + s * 18, el: 8 }, headTilt: s * 1.5, sy: 1 - Math.abs(c) * 0.012 };
};
/** Distance-matched walking: returns {x, phase, moving} along x0 -> x1 between frames f0 and f1, with ease-in/out so feet never slide. */
export const walkAlong = (f, f0, f1, x0, x1, stridePerCycle = 0.9) => {
  const t = clamp01((f - f0) / Math.max(1, f1 - f0)), e = EASE.inOut(t), x = lerp(x0, x1, e), dist = Math.abs(x - x0);
  return { x, phase: dist / stridePerCycle, moving: t > 0 && t < 1, speed: Math.abs(x1 - x0) * (6 * t * (1 - t)) / Math.max(1, f1 - f0) };
};
/** Bouncing prop: height (m) and squash/stretch for a ball-like hop of period T frames starting at f0. */
export const bounce = (f, f0, h = 0.5, T = 24) => { const k = (((f - f0) % T) + T) % T / T, y = h * 4 * k * (1 - k), land = k < 0.08 ? 1 - k / 0.08 : k > 0.92 ? (k - 0.92) / 0.08 : 0; return { y, sx: 1 + land * 0.18, sy: 1 - land * 0.18 + (y > 0 ? 0.04 : 0) }; };
/** Gentle float/sway for scenery and props so nothing is frozen: returns {dy (m), rot (deg)}. */
export const floaty = (f, seed = 1, amp = 0.03, rot = 2) => ({ dy: Math.sin(f * 0.06 + seed * 3) * amp, rot: Math.sin(f * 0.045 + seed * 5) * rot });
/** Pop-in with anticipation and overshoot: scale 0 -> 1 starting at f0. */
export const popIn = (f, f0, dur = 12) => f < f0 ? 0 : (EASE.back(clamp01((f - f0) / dur), 2.0));
/** Growth-stage mapper (seed cycle, v1.7): n stages spread evenly between frames f0 and f1.
 *  Returns { stage (0..n-1), k (0..1 eased progress inside the stage) }. Pair with a per-stage
 *  sprite scale (about 0.6 + 0.4*k) and a crossfade (previous stage alpha 1-k, current alpha k),
 *  so a plant grows out of the ground instead of snapping between drawings. */
export const growStage = (f, f0, f1, n) => {
  const t = clamp01((f - f0) / Math.max(1, f1 - f0)), x = t * n, stage = Math.min(n - 1, Math.floor(x)), k = EASE.out(x - stage);
  return { stage, k };
};
/** A falling seed (seed cycle, v1.7): f0 = release frame, dur = frames to land.
 *  Returns { t (0..1), y (0..1 drop progress, accelerating like gravity), landed }. */
export const seedFall = (f, f0, dur = 18) => {
  const t = clamp01((f - f0) / Math.max(1, dur));
  return { t, y: t * t, landed: t >= 1 };
};
/** A root growing down (cross-section, v1.9): f0 = start frame, f1 = fully grown.
 *  Returns { t (0..1, eased-out — fast at first, slowing as it goes deep),
 *  landed }. Pair with ILL.root's o.t so the drawing follows the same
 *  progress; the story multiplies t by its own max depth. */
export const rootGrow = (f, f0, f1) => {
  const t = EASE.out(clamp01((f - f0) / Math.max(1, f1 - f0)));
  return { t, landed: t >= 1 };
};
/** Lip-flap amount 0..1 from a per-frame voice envelope array (tools/envelope.py) with smoothing. */
export const talk = (env, f, k = 2) => { let s = 0, n = 0; for (let i = -k; i <= k; i++) { const v = env[Math.max(0, Math.min(env.length - 1, f + i))] ?? 0; s += v * (k + 1 - Math.abs(i)); n += k + 1 - Math.abs(i); } return clamp01((s / n) * 1.6); };
