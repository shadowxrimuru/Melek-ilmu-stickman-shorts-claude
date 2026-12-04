// V3 camera variety audit.  usage: node camcheck.mjs [story.js]   (run from the project root; default web/story.js)
// Prints one row per shot: the move type, fov change, how far the camera travelled and the turn, then flags
// repeated moves, locked-off shots, jerky frames and pans wider than the 9:16 frame.
import path from 'path'; import fs from 'fs'; import { pathToFileURL } from 'url';
const storyPath = path.resolve(process.argv[2] || 'web/story.js');
const camPath = [path.resolve('web/camera.js'), path.resolve(path.dirname(new URL(import.meta.url).pathname), '../engine/camera.js')].find((p) => fs.existsSync(p));
const S = await import(pathToFileURL(storyPath)); const C = await import(pathToFileURL(camPath));
if (!S.camAt || !S.SHOTS) { console.log('story.js must export camAt(f) and SHOTS'); process.exit(1); }
const len = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const rows = []; let warn = 0;
S.SHOTS.forEach((s, i) => {
  const a = S.camAt(s.a), b = S.camAt(s.b), kind = C.classify(a, b), n = s.b - s.a + 1;
  let maxStep = 0, maxTurn = 0, still = 0;
  for (let f = s.a + 1; f <= s.b; f++) {
    const p = S.camAt(f - 1), q = S.camAt(f), d = len(p.pos, q.pos), t = Math.hypot(...[0, 1, 2].map((k) => (q.look[k] - p.look[k]))) / Math.max(0.5, len(q.pos, q.look)) * 57.3;
    maxStep = Math.max(maxStep, d); maxTurn = Math.max(maxTurn, t); if (d < 1e-4 && t < 0.002 && Math.abs(q.fov - p.fov) < 0.002) still++;
  }
  const hf = C.hfovOf(a.fov), yaw = Math.abs(Math.atan2(b.look[0] - b.pos[0], b.look[2] - b.pos[2]) - Math.atan2(a.look[0] - a.pos[0], a.look[2] - a.pos[2])) * 57.3;
  const notes = [];
  if (i && rows[i - 1].kind === kind && kind !== 'static') notes.push('same move as previous shot');
  if (kind === 'static' && n > 24) notes.push('locked off for ' + n + ' f: add a push/pan/truck');
  if (still > 4) notes.push(still + ' frozen frames in a row risk');
  if (maxStep > 0.9 && kind !== 'static') notes.push('fast camera (' + maxStep.toFixed(2) + ' m/frame): check for motion sickness');
  if (maxTurn > 4.5) notes.push('fast turn (' + maxTurn.toFixed(1) + ' deg/frame)');
  if (yaw > hf * 1.2 && kind.startsWith('pan')) notes.push('pan ' + yaw.toFixed(0) + ' deg is wider than the frame (' + hf.toFixed(0) + ' deg)');
  rows.push({ id: s.id, kind, n, fov: a.fov.toFixed(0) + '>' + b.fov.toFixed(0), travel: len(a.pos, b.pos).toFixed(1) + ' m', notes }); warn += notes.length;
});
console.log('shot'.padEnd(12) + 'frames'.padEnd(8) + 'move'.padEnd(16) + 'fov'.padEnd(10) + 'travel'.padEnd(10) + 'notes');
rows.forEach((r) => console.log(r.id.padEnd(12) + String(r.n).padEnd(8) + r.kind.padEnd(16) + r.fov.padEnd(10) + r.travel.padEnd(10) + r.notes.join('; ')));
const kinds = new Set(rows.map((r) => r.kind)); console.log(`\n${kinds.size} different move types across ${rows.length} shots` + (warn ? `, ${warn} warning(s)` : ', no warnings'));
