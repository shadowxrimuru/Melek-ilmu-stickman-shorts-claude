// Action timeline audit. usage: node tools/actioncheck.mjs <story.mjs>   (story exports TIMELINES = { name: buildActor(...) } and TOTAL)
// Reports, per timeline: the largest frame-to-frame jump of every pose parameter (snapping), the fastest body speed (m/frame) and, for walking and
// running, foot sliding (ground covered per walk cycle versus the stride). Fix snapping by lengthening a segment or adding a blend.
import path from 'path'; import { pathToFileURL } from 'url'; import { STRIDE } from '../engine/actions.js';
const S = await import(pathToFileURL(path.resolve(process.argv[2]))), LIM = { arm: 50, leg: 40, bob: 22, lean: 10, head: 10, look: 0.3, sit: 0.15, crouch: 0.35 };   // arms/legs allow fast punches, kicks and push-offs
const flat = (p) => ({ 'armL.sh': p.armL.sh, 'armL.el': p.armL.el, 'armR.sh': p.armR.sh, 'armR.el': p.armR.el, 'legL.dx': p.legL.dx, 'legR.dx': p.legR.dx, bob: p.bob, lean: p.lean, headTilt: p.headTilt, lookX: p.lookX, lookY: p.lookY, sit: p.sit, crouch: p.crouch });
const lim = (k) => (k.startsWith('arm') ? LIM.arm : k.startsWith('leg') ? LIM.leg : k === 'bob' ? LIM.bob : k === 'lean' ? LIM.lean : k === 'headTilt' ? LIM.head : k.startsWith('look') ? LIM.look : k === 'sit' ? LIM.sit : LIM.crouch);
let bad = 0;
for (const [name, tl] of Object.entries(S.TIMELINES || {})) {
  let prev = tl.at(0), pf = flat(prev.pose); const worst = {}; let vmax = 0;
  for (let f = 1; f < (S.TOTAL || tl.end); f++) { const cur = tl.at(f), cf = flat(cur.pose); for (const k in cf) { const d = Math.abs(cf[k] - pf[k]); if (!worst[k] || d > worst[k].d) worst[k] = { d, f }; } vmax = Math.max(vmax, Math.hypot(cur.pos[0] - prev.pos[0], cur.pos[2] - prev.pos[2])); pf = cf; prev = cur; }
  const issues = Object.entries(worst).filter(([k, v]) => v.d > lim(k)).map(([k, v]) => `${k} jumps ${v.d.toFixed(2)} at f${v.f}`);
  const slide = (tl.segments || []).filter((r) => ['walk', 'run', 'sneak'].includes(r.seg.type)).map((r) => { const cyc = r.d / ((STRIDE[r.seg.type] || 1) * (tl.scale || 1)); return `${r.seg.type} ${r.d.toFixed(1)} m = ${cyc.toFixed(1)} cycles`; });
  console.log(name.padEnd(10), issues.length ? 'SNAP: ' + issues.join('; ') : 'smooth', '| top speed', (vmax * 30).toFixed(2), 'm/s |', slide.join(', ')); bad += issues.length;
}
console.log(bad ? `\n${bad} snapping parameter(s)` : '\nno snapping in any action timeline');
