// Character action library: stand, walk, run, sneak, sit, stand up, jump, crouch, fall, dance, punch, kick, plus head looks (left, right, up, down, nod, shake)
// and arm gestures (wave, point, clap, cheer, shrug, hold, think...). Everything is a pure function of the frame number, smooth by construction:
// segments overlap with 8-frame cross-blends, walking and running are distance-matched (planted feet), the eyes lead the head, and arms/head are separate layers
// on top of the body so a character can walk while waving and looking around.
//   const tl = buildActor([
//     { type: 'walk', a: 0, b: 60, to: [1.2, -1.5] },  { type: 'sit', a: 60, b: 80 }, { type: 'sitIdle', a: 80, b: 160, arms: 'lap' }, { type: 'stand', a: 160, b: 180 }, { type: 'run', a: 180, b: 230, to: [-2, -1.5] },
//     { layer: 'head', type: 'look', dir: 'left', a: 90, b: 110 }, { layer: 'head', type: 'look', dir: 'right', a: 112, b: 132 }, { layer: 'arms', type: 'wave', a: 20, b: 50 },
//     { layer: 'face', face: 'happy', a: 0 }, { layer: 'face', face: 'shock', a: 200 } ], { start: [-2, 0, -1.5] });
//   const s = tl.at(f);   // { pos, yaw, facing, pose, rot, phase, moving, kind, eyeX, eyeY }  -> person(f, { look, pose: s.pose, faces: tl.faces, facing: s.facing })
import { EASE, blend, clamp01, lerp, walkCycle } from './anim.js';
import { CH_POSE0, CH_POSES } from './chars.js';
const R2 = Math.PI / 180;
const full = (o = {}) => ({ ...CH_POSE0, ...o, armL: { ...CH_POSE0.armL, ...(o.armL || {}) }, armR: { ...CH_POSE0.armR, ...(o.armR || {}) }, legL: { ...CH_POSE0.legL, ...(o.legL || {}) }, legR: { ...CH_POSE0.legR, ...(o.legR || {}) } });
const named = (n) => full(typeof n === 'string' ? CH_POSES[n] || {} : n);
export const STRIDE = { walk: 0.9, run: 1.7, sneak: 0.6 };   // metres of ground per walk cycle
// ---------------------------------------------------------------- cycles and one-shot poses (all return full pose objects)
export const walkPose = (phase) => { const c = walkCycle(phase, 46, 26); return full({ legL: c.legL, legR: c.legR, armL: c.armL, armR: c.armR, bob: c.bob, lean: c.lean, headTilt: c.headTilt, sy: c.sy }); };
export const runPose = (phase) => { const a = phase * Math.PI * 2, s = Math.sin(a), c = Math.cos(a); return full({ lean: 11 + s * 1.5, bob: -Math.abs(c) * 20, sy: 1 + Math.abs(c) * 0.02, headTilt: -s * 2, legL: { dx: s * 74, lift: Math.max(0, c) * 56 }, legR: { dx: -s * 74, lift: Math.max(0, -c) * 56 }, armL: { sh: 38 + s * 34, el: 98 }, armR: { sh: 38 - s * 34, el: 98 } }); };
export const sneakPose = (phase) => { const a = phase * Math.PI * 2, s = Math.sin(a), c = Math.cos(a); return full({ crouch: 0.32, lean: 7, bob: -Math.abs(c) * 3, legL: { dx: s * 26, lift: Math.max(0, c) * 22 }, legR: { dx: -s * 26, lift: Math.max(0, -c) * 22 }, armL: { sh: 20 + s * 8, el: 70 }, armR: { sh: 20 - s * 8, el: 70 }, lookY: 0.15 }); };
export const dancePose = (phase, style = 'bounce') => { const a = phase * Math.PI * 2, s = Math.sin(a), c = Math.cos(a), up = (v) => Math.max(0, v);
  if (style === 'sway') return full({ lean: s * 7, bob: -Math.abs(c) * 6, headTilt: s * 8, armL: { sh: 60 + s * 40, el: 30 }, armR: { sh: 60 - s * 40, el: 30 }, legL: { dx: s * 18, lift: up(c) * 10 }, legR: { dx: s * 18, lift: up(-c) * 10 } });
  if (style === 'robot') { const q = (v) => Math.round(v * 2) / 2; return full({ lean: q(s) * 5, headTilt: q(c) * 10, armL: { sh: 90, el: q(s) * 70 }, armR: { sh: 90, el: -q(s) * 70 }, legL: { dx: q(s) * 24, lift: 0 }, legR: { dx: -q(s) * 24, lift: 0 } }); }
  return full({ lean: s * 6, bob: -Math.abs(s) * 16, sy: 1 + Math.abs(s) * 0.03, headTilt: s * 7, armL: { sh: 40 + up(s) * 125, el: 20 }, armR: { sh: 40 + up(-s) * 125, el: 20 }, legL: { dx: s * 22, lift: up(s) * 26 }, legR: { dx: s * 22, lift: up(-s) * 26 } }); };
/** Piecewise-smooth keyframes: kf([[t, v], ...], t) interpolates with smoothstep between neighbours (continuous, no jumps). */
const kf = (keys, t) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const [t0, v0] = keys[i - 1], [t1, v1] = keys[i]; return lerp(v0, v1, EASE.smooth((t - t0) / (t1 - t0))); } return keys[keys.length - 1][1]; };
/** Jump over t 0..1: crouch (anticipation), push-off stretch, flight, landing squash. Returns { pose, lift (m) }. All channels are continuous. */
export const jumpPose = (t, h = 0.7) => {
  const crouch = kf([[0, 0], [0.22, 0.85], [0.38, 0], [0.74, 0], [0.86, 0.6], [1, 0]], t), arms = kf([[0, 8], [0.18, 50], [0.4, 150], [0.6, 125], [0.82, 100], [1, 8]], t), legUp = kf([[0, 0], [0.3, 0], [0.45, 70], [0.65, 60], [0.8, 0], [1, 0]], t), sy = kf([[0, 1], [0.2, 0.94], [0.34, 1.09], [0.5, 1.04], [0.78, 1.0], [0.84, 0.9], [1, 1]], t);
  const u = clamp01((t - 0.3) / 0.5), air = t > 0.3 && t < 0.8, lift = air ? h * 4 * u * (1 - u) : 0;
  return { lift, pose: full({ crouch, sy, sx: 1 / Math.sqrt(sy), armL: { sh: arms, el: 10 }, armR: { sh: arms, el: 10 }, legL: { dx: 0, lift: legUp }, legR: { dx: 0, lift: legUp * 0.8 }, lean: kf([[0, 0], [0.2, 4], [0.34, -3], [0.8, -2], [1, 0]], t) }) };
};
export const punchPose = (t) => { const w = t < 0.3 ? EASE.smooth(t / 0.3) : 1 - EASE.smooth(clamp01((t - 0.5) / 0.5)), k = t < 0.3 ? 0 : t < 0.55 ? EASE.out((t - 0.3) / 0.25) : 1 - EASE.smooth(clamp01((t - 0.55) / 0.4)); const guard = named('guard'), wind = full({ lean: -6, armR: { sh: 70, el: 100 }, armL: guard.armL }), strike = full({ lean: 12, armR: { sh: 92, el: 0 }, armL: guard.armL, legL: { dx: -20, lift: 0 }, legR: { dx: 30, lift: 0 } }); return blend(blend(full(), blend(guard, wind, w), Math.min(1, t * 6)), strike, k); };
export const kickPose = (t) => { const w = t < 0.3 ? EASE.smooth(t / 0.3) : 0, hit = t >= 0.3 && t < 0.55 ? EASE.out((t - 0.3) / 0.25) : t >= 0.55 ? 1 - EASE.smooth((t - 0.55) / 0.45) : 0; return full({ lean: -8 * w + 6 * hit, armL: { sh: 70 + 30 * hit, el: 30 }, armR: { sh: 60, el: 40 }, legR: { dx: 20 * w + 70 * hit, lift: 40 * w + 60 * hit }, legL: { dx: -10, lift: 0 } }); };
/** Head layer helpers: direction names are screen directions. */
export const LOOK = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1], center: [0, 0], camera: [0, 0], upleft: [-1, -1], upright: [1, -1], downleft: [-1, 1], downright: [1, 1] };
const env = (f, a, b, d = 8) => EASE.smooth(clamp01((f - a) / d)) * EASE.smooth(clamp01((b - f) / d));
// ---------------------------------------------------------------- the sequencer
/** segs: body segments (type idle|walk|run|sneak|sit|sitIdle|stand|jump|crouch|dance|punch|kick|fall|getup) and layers 'head' (look|nod|shake|tilt), 'arms' (wave|point|clap|cheer|shrug|hold|think|hips|pose), 'face' ({face, a}). opts: { start:[x,y,z], yaw, facing, blend, camPos:(f)=>[x,y,z] }. */
export const buildActor = (segs, opts = {}) => {
  const body = segs.filter((s) => !s.layer || s.layer === 'body').sort((a, b) => a.a - b.a), heads = segs.filter((s) => s.layer === 'head'), arms = segs.filter((s) => s.layer === 'arms'), faces = segs.filter((s) => s.layer === 'face').sort((a, b) => a.a - b.a), BL = opts.blend ?? 8, SCL = opts.scale ?? 1;
  let pos = [...(opts.start || [0, 0, 0])], dist = 0, yaw = opts.yaw ?? 180, facing = opts.facing ?? 1; const moving = ['walk', 'run', 'sneak'];
  const R = body.map((seg) => { const start = [...pos]; let end = [...pos], d = 0; if (moving.includes(seg.type)) { end = [seg.to[0], seg.y ?? start[1], seg.to[1]]; const dx = end[0] - start[0], dz = end[2] - start[2]; d = Math.hypot(dx, dz); if (d > 0.001) { yaw = Math.atan2(dx, -dz) / R2; if (Math.abs(dx) > 0.3 * Math.abs(dz)) facing = dx >= 0 ? 1 : -1; } } const r = { seg, start, end, d, d0: dist, yaw: (!moving.includes(seg.type) && opts.faceCamera !== false) ? (seg.yaw ?? opts.restYaw ?? opts.yaw ?? 180) : yaw, facing }; pos = end; dist += d; return r; });
  const bodyAt = (r, f) => { const s = r.seg, t = clamp01((f - s.a) / Math.max(1, s.b - s.a)), ty = s.type; let pose = full(), p = lerp3(r.start, r.end, 0), ph = r.d0 / (STRIDE.walk * SCL), mv = 0, rot = 0, lift = 0, speed = 0;
    if (moving.includes(ty)) { const e = EASE[s.ease || 'inOut'](t), dd = r.d * e; p = lerp3(r.start, r.end, e); ph = (r.d0 + dd) / (STRIDE[ty] * SCL); const wgt = Math.min(1, (f - s.a) / 7, (s.b - f) / 7); mv = clamp01(wgt); pose = blend(full(), ty === 'run' ? runPose(ph) : ty === 'sneak' ? sneakPose(ph) : walkPose(ph), mv); speed = r.d / Math.max(1, s.b - s.a); }
    else if (ty === 'sit') { const k = EASE.settle(t); pose = full({ sit: k, lean: Math.sin(t * Math.PI) * -3, ...(s.arms ? CH_POSES[s.arms] : {}) }); if (s.arms) pose = blend(full({ sit: k }), pose, EASE.smooth(t)); }
    else if (ty === 'sitIdle') pose = full({ sit: 1, ...(CH_POSES[s.arms || 'lap'] || {}) });
    else if (ty === 'stand') { const k = EASE.settle(t); pose = full({ sit: 1 - k, lean: Math.sin(t * Math.PI) * 9, armL: { sh: 10 + 30 * Math.sin(t * Math.PI), el: 30 }, armR: { sh: 10 + 30 * Math.sin(t * Math.PI), el: 30 } }); }
    else if (ty === 'crouch') pose = full({ crouch: s.hold ? EASE.settle(clamp01((f - s.a) / 10)) * (f > s.b - 10 ? clamp01((s.b - f) / 10) : 1) : EASE.settle(t), lean: 4 });
    else if (ty === 'jump') { const j = jumpPose(t, s.height ?? 0.7); pose = j.pose; lift = j.lift; ph = r.d0 / (STRIDE.walk * SCL); }
    else if (ty === 'dance') pose = dancePose((f - s.a) * (s.speed ?? 0.045), s.style), mv = 0;
    else if (ty === 'punch') pose = punchPose(t); else if (ty === 'kick') pose = kickPose(t);
    else if (ty === 'fall') { const k = EASE.smooth(Math.min(1, t * 1.6)), bounceB = t > 0.6 ? Math.sin(((t - 0.6) / 0.4) * Math.PI) * 4 : 0; pose = full({ armL: { sh: 120 * k, el: 30 }, armR: { sh: 120 * k, el: 30 }, legL: { dx: 20 * k, lift: 20 * k }, legR: { dx: -20 * k, lift: 10 * k } }); rot = (s.dir ?? 1) * (88 * EASE.in(Math.min(1, t * 1.3)) - bounceB); }
    else if (ty === 'getup') { const k = EASE.settle(t); pose = full({ crouch: (1 - k) * 0.6, lean: (1 - k) * 6 }); rot = (s.dir ?? 1) * 88 * (1 - EASE.smooth(Math.min(1, t * 1.4))); }
    else pose = named(s.pose || 'stand');
    return { pose, pos: [p[0], p[1] + lift, p[2]], phase: ph, moving: mv, rot, kind: ty, speed }; };
  const idx = (f) => { let i = 0; while (i + 1 < R.length && f >= R[i + 1].seg.a) i++; return i; };
  const at = (f) => {
    const i = Math.max(0, idx(f)), r = R[i] || { seg: { type: 'idle', a: 0, b: 1 }, start: pos, end: pos, d: 0, d0: 0, yaw, facing }, cur = bodyAt(r, f); let out = cur;
    if (i > 0 && f - r.seg.a < BL) { const pv = bodyAt(R[i - 1], f), w = EASE.smooth(clamp01((f - r.seg.a) / BL)); out = { ...cur, pose: blend(pv.pose, cur.pose, w), rot: lerp(pv.rot, cur.rot, w) }; }
    let pose = out.pose;
    arms.forEach((s) => { const w = env(f, s.a, s.b, s.fade ?? 8); if (w <= 0.001) return; const k = (f - s.a) * (s.speed ?? 0.5); let tgt = null; const ty = s.type;
      if (ty === 'wave') { const sw = Math.sin(k * 1.2) * 28; tgt = { armR: { sh: 150, el: 24 + sw } }; if (s.both) tgt.armL = { sh: 150, el: 24 - sw }; if (s.hand === 'L') { tgt = { armL: tgt.armR }; } }
      else if (ty === 'point') { const d = s.dir || 'right', a0 = { right: 92, up: 150, down: 40, left: 92 }[d] ?? 92; tgt = d === 'left' ? { armL: { sh: a0, el: 0 } } : { armR: { sh: a0, el: 0 } }; }
      else if (ty === 'clap') { const c = 0.5 + 0.5 * Math.sin(k * 2.6), wide = CH_POSES.wide, near = CH_POSES.chest; tgt = { armL: blend(full(wide).armL, full(near).armL, c), armR: blend(full(wide).armR, full(near).armR, c) }; tgt.armL = { sh: lerp(55, 25, c), el: lerp(40, -134, c) }; tgt.armR = { ...tgt.armL }; }
      else if (ty === 'cheer') { const b = Math.sin(k * 1.4) * 10; tgt = { armL: { sh: 160 + b, el: 8 }, armR: { sh: 160 - b, el: 8 } }; }
      else if (ty === 'shrug') tgt = { armL: { sh: 42, el: 52 }, armR: { sh: 42, el: 52 } }; else if (ty === 'think') tgt = CH_POSES.think; else if (ty === 'hips') tgt = CH_POSES.hips;
      else if (ty === 'hold' || ty === 'pose') tgt = CH_POSES[s.pose || 'hold'];
      if (!tgt) return; const T = full(tgt); pose = { ...pose, armL: tgt.armL ? blend(pose.armL, T.armL, w) : pose.armL, armR: tgt.armR ? blend(pose.armR, T.armR, w) : pose.armR }; });
    let lookX = 0, lookY = 0, tilt = 0, nodD = 0, eyeX = 0, eyeY = 0;
    heads.forEach((s) => { const w = env(f, s.a, s.b, s.fade ?? 9), we = env(f + 4, s.a, s.b, s.fade ?? 9);   // the eyes start 4 frames before the head
      if (s.type === 'look') { const [x, y] = LOOK[s.dir] || s.xy || [0, 0]; lookX = lerp(lookX, x * (s.amt ?? 1), w); lookY = lerp(lookY, y * (s.amt ?? 1), w); eyeX = lerp(eyeX, x * 1.2, we); eyeY = lerp(eyeY, y * 1.2, we); tilt += (x * 3) * w; }
      if (s.type === 'nod') nodD += Math.sin((f - s.a) * (s.speed ?? 0.55)) * 0.5 * w; if (s.type === 'shake') lookX += Math.sin((f - s.a) * (s.speed ?? 0.7)) * 0.5 * w; if (s.type === 'tilt') tilt += (s.deg ?? 12) * w; });
    pose = { ...pose, lookX: pose.lookX + lookX, lookY: pose.lookY + lookY + nodD, headTilt: pose.headTilt + tilt };
    const cam = opts.camPos ? opts.camPos(f) : null; let view = 'front'; if (cam) { const fw = [Math.sin(r.yaw * R2), -Math.cos(r.yaw * R2)], d = [cam[0] - out.pos[0], cam[2] - out.pos[2]], dl = Math.hypot(...d) || 1; view = (fw[0] * d[0] + fw[1] * d[1]) / dl >= -0.35 ? 'front' : 'back'; }   // sideways walking uses the front card
    return { ...out, pose, yaw: r.yaw, facing: r.facing, eyeX, eyeY, view };
  };
  return { at, faces: faces.length ? [[0, opts.mood || 'neutral'], ...faces.map((s) => [s.a, s.face, s.ease, s.dur])] : [[0, opts.mood || 'neutral']], end: R.length ? R[R.length - 1].seg.b : 0, segments: R };
};
const lerp3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
/** Spec for person()/actorOpts from a timeline at frame f: person(f, actorSpec(tl, f, { look, seed })). */
export const actorSpec = (tl, f, base) => { const s = tl.at(f); return { ...base, pose: s.pose, faces: tl.faces, facing: s.facing, view: s.view, eyeBias: [s.eyeX, s.eyeY] }; };

/** Draw a prop card (600x1000, centred, e.g. drawThing anchor 'center') in a character's hand. Pass it as `held` to charFront/actorOpts. o: { hand:'R'|'L', k (scale), rot (deg), dx, dy }. */
export const holdProp = (img, o = {}) => (g, hands, info) => { const h = o.hand === 'L' ? hands[0] : hands[1]; if (!h) return; g.save(); g.translate(h[0] + (o.dx || 0), h[1] + (o.dy || 0)); g.rotate((o.rot || 0) * R2); const k = o.k ?? 0.14; g.scale(k * (info && info.facing === -1 ? -1 : 1), k); g.drawImage(img, -300, -500, 600, 1000); g.restore(); };
/** Which side of a held screen prop the camera sees. holderYaw: where the holder faces (0 = away from a camera at +z, 180 = toward it). screenFaces: 'holder' (a person reading or using it) or 'away' (pointing it at something, e.g. filming). Returns 'front' (the screen) or 'back'. */
export const heldView = ({ holderYaw = 180, screenFaces = 'holder' }, camPos, holderPos) => { const ny = (holderYaw + (screenFaces === 'holder' ? 180 : 0)) * R2, fw = [Math.sin(ny), -Math.cos(ny)], d = [camPos[0] - holderPos[0], camPos[2] - holderPos[2]], l = Math.hypot(...d) || 1; return (fw[0] * d[0] + fw[1] * d[1]) / l >= 0 ? 'front' : 'back'; };

