// V3.1 motion smoothness audit.  usage: node tools/motioncheck.mjs <story.mjs>   (story exports ACTORS = { name: actorSpec } and TOTAL)
// Samples every actor on every frame and reports the largest frame-to-frame jump of each pose parameter. A jump above the limit means a pose
// or expression snaps instead of gliding: lengthen its `dur`, add a mid pose, or use the 'back'/'smooth' ease.
import path from 'path'; import { pathToFileURL } from 'url';
import { actorOpts } from '../engine/actor.js';
const S = await import(pathToFileURL(path.resolve(process.argv[2]))), LIM = { arm: 32, leg: 30, bob: 16, lean: 6, head: 8, face: 0.45 };
const flat = (o) => ({ 'armL.sh': o.pose.armL.sh, 'armL.el': o.pose.armL.el, 'armR.sh': o.pose.armR.sh, 'armR.el': o.pose.armR.el, 'legL.dx': o.pose.legL.dx, 'legR.dx': o.pose.legR.dx, bob: o.pose.bob, lean: o.pose.lean, headTilt: o.pose.headTilt, mouthOpen: o.face.mouthOpen, eyeOpen: o.face.eyeOpen, mouthCurve: o.face.mouthCurve, browAngle: o.face.browAngle / 20 });
const lim = (k) => (k.startsWith('arm') ? LIM.arm : k.startsWith('leg') ? LIM.leg : k === 'bob' ? LIM.bob : k === 'lean' ? LIM.lean : k === 'headTilt' ? LIM.head : LIM.face);
let bad = 0;
for (const [name, spec] of Object.entries(S.ACTORS || {})) {
  let prev = flat(actorOpts(0, spec)); const worst = {};
  for (let f = 1; f < (S.TOTAL || 300); f++) { const cur = flat(actorOpts(f, spec)); for (const k in cur) { const d = Math.abs(cur[k] - prev[k]); if (!worst[k] || d > worst[k].d) worst[k] = { d, f }; } prev = cur; }
  const issues = Object.entries(worst).filter(([k, v]) => v.d > lim(k)).map(([k, v]) => `${k} jumps ${v.d.toFixed(1)} at f${v.f}`);
  console.log(name.padEnd(10), issues.length ? 'SNAP: ' + issues.join('; ') : 'smooth (max arm step ' + Math.max(...['armL.sh', 'armL.el', 'armR.sh', 'armR.el'].map((k) => worst[k].d)).toFixed(1) + ' deg/frame)'); bad += issues.length;
}
console.log(bad ? `\n${bad} snapping parameter(s)` : '\nno snapping poses or faces');
