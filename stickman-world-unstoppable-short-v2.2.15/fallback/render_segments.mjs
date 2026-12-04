// Generic driver: node fallback/render_segments.mjs <story.mjs> <outdir> [--blur 3] [--only id,id] [--wm "text"]
// The story module exports { TOTAL, SHOTS:[{id,a,b}], renderFrame(g, f) }. Writes silent H.264 segments <outdir>/seg_<id>.mp4 (resumable),
// then <outdir>/silent.mp4. --blur N averages N sub-frames per frame (cheap motion blur, N=3 is plenty). The watermark is a per-video flag.
// v2: the final grade (r3d.mjs GRADE) is applied here to every frame; a story may export GRADE = {...} to override or GRADE = false to skip.
import { createCanvas } from '@napi-rs/canvas'; import { spawn, spawnSync } from 'child_process'; import fs from 'fs'; import path from 'path'; import { pathToFileURL, fileURLToPath } from 'url';
import { grade } from './r3d.mjs'; // v2 look-match: final grade (GRADE defaults) applied to every frame here, so no story has to remember it.
// WASM mesh generation (v1.16, opt-in experiment): STICKMAN_WASM=1 loads
// engine/wasm/meshgen.wasm and lets the mesh builders delegate vertex
// generation to it (JS stays the fallback). Default (unset): unchanged
// behaviour — the wrapper is never even imported.
if (process.env.STICKMAN_WASM === '1') {
  try {
    const here = path.dirname(fileURLToPath(import.meta.url));
    const W = await import(pathToFileURL(path.join(here, '../engine/wasm/meshgen.mjs')));
    const { setWasmMeshgen } = await import(pathToFileURL(path.join(here, '../engine/mesh3d.js')));
    if (await W.loadWasmMeshgen()) { setWasmMeshgen(W); W.setUseWasm(true); console.log('WASM meshgen ON (STICKMAN_WASM=1)'); }
    else console.log('WASM meshgen load failed — falling back to JS');
  } catch (e) { console.log('WASM meshgen unavailable — falling back to JS:', e.message); }
}
const args = process.argv.slice(2), arg = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const story = await import(pathToFileURL(path.resolve(args[0]))), out = args[1] || 'out', blur = +arg('--blur', 1), only = arg('--only', '') ? arg('--only').split(',') : null, W = 1080, H = 1920;
if (arg('--wm') && story.HUD) story.HUD.watermark = { text: arg('--wm') };
fs.mkdirSync(out, { recursive: true }); const c = createCanvas(W, H), g = c.getContext('2d'), acc = createCanvas(W, H), ag = acc.getContext('2d'), shots = story.SHOTS || [{ id: 'all', a: 0, b: story.TOTAL - 1 }];
for (const s of shots) {
  const file = path.join(out, `seg_${s.id}.mp4`); if ((only && !only.includes(s.id)) || fs.existsSync(file)) continue;
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', '-an', file + '.tmp.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((r) => ff.on('close', r)), t0 = Date.now();
  for (let f = s.a; f <= s.b; f++) {
    let buf;
    // v2 look-match: the final grade (GRADE defaults in r3d.mjs) is applied
    // HERE, once per composited frame, so every story gets the v2 look
    // without calling grade() itself. A story can override with
    // `export const GRADE = {...}` or skip it entirely with
    // `export const GRADE = false` (e.g. a story that grades itself).
    const doGrade = story.GRADE !== false, gOver = (story.GRADE && typeof story.GRADE === 'object') ? story.GRADE : {};
    if (blur > 1) { for (let i = 0; i < blur; i++) { story.renderFrame(g, f + (i / blur - 0.5) * 0.5); ag.globalAlpha = 1 / (i + 1); ag.drawImage(c, 0, 0); } if (doGrade) grade(ag, gOver); buf = acc.data(); } else { story.renderFrame(g, f); if (doGrade) grade(g, gOver); buf = c.data(); }
    if (!ff.stdin.write(Buffer.from(buf))) await new Promise((r) => ff.stdin.once('drain', r)); if ((f - s.a) % 60 === 0) console.log(s.id, f, ((Date.now() - t0) / 1000).toFixed(0) + 's');
  }
  ff.stdin.end(); await done; fs.renameSync(file + '.tmp.mp4', file); console.log('done', s.id);
}
fs.writeFileSync(path.join(out, 'list.txt'), shots.map((s) => `file 'seg_${s.id}.mp4'`).join('\n') + '\n'); spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(out, 'list.txt'), '-c', 'copy', path.join(out, 'silent.mp4')]); console.log('wrote', path.join(out, 'silent.mp4'));
