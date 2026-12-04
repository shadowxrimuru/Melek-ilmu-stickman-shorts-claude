// V3.3 back-view test sheet.  usage: node backviewsheet.mjs [outdir] [painted|toon]   (run from the project root)
// Draws every kind in ILL_HAS_BACK twice — front and back, side by side —
// so you can check the real back view reads correctly before using it.
// Writes <outdir>/backview-sheet.png (all 9 pairs) plus one <outdir>/backview-<kind>.png per kind.
// NOTE (v1.18): this tool still writes .png. The shipped sheets are WebP
// (lossy q80, 50% scale) — after regenerating, run
// `node tools/compress_media.mjs` for candidates, read the smallest legible
// one per file, and replace the .png with the chosen .webp (see
// COMPRESSION-NOTES.md).
// Uses @napi-rs/canvas when installed, otherwise Playwright's Chromium (the same one render.mjs uses).
import fs from 'fs'; import path from 'path';
const outdir = process.argv[2] || 'example/backview_demo', style = process.argv[3] || 'painted';
const src = fs.readFileSync([path.resolve('web/illustrate.js'), path.resolve(path.dirname(new URL(import.meta.url).pathname), '../engine/illustrate.js')].find(fs.existsSync), 'utf8');
fs.mkdirSync(outdir, { recursive: true });

const run = async (mk, mod) => {
  const kinds = [...mod.ILL_HAS_BACK];
  const CW = 300, CH = 500, LAB = 34, GAP = 12; // one card size, label strip, gap between the two cards
  const pairW = CW * 2 + GAP, pairH = LAB * 2 + CH;
  const drawPair = (kind) => {
    const pair = mk(pairW, pairH), g = pair.getContext('2d');
    g.fillStyle = '#f4f0e6'; g.fillRect(0, 0, pairW, pairH);
    for (const [i, view] of ['front', 'back'].entries()) {
      const c = mk(600, 1000); mod.drawThingView({ g: c.getContext('2d') }, kind, { view, style, anchor: 'center', fitW: 560, fitH: 700 });
      g.drawImage(c, i * (CW + GAP), LAB, CW, CH);
      g.fillStyle = '#17121a'; g.font = 'bold 20px sans-serif'; g.textAlign = 'center';
      g.fillText(view.toUpperCase(), i * (CW + GAP) + CW / 2, LAB + CH + 26);
    }
    g.fillStyle = '#17121a'; g.font = 'bold 26px sans-serif'; g.textAlign = 'center';
    g.fillText(kind, pairW / 2, 26);
    return pair;
  };
  // individual pair files (full-size evidence)
  for (const kind of kinds) fs.writeFileSync(path.join(outdir, `backview-${kind}.png`), drawPair(kind).toBuffer('image/png'));
  // one overview sheet: 3 columns x 3 rows of pairs
  const cols = 3, rows = Math.ceil(kinds.length / cols), sheet = mk(cols * pairW + (cols + 1) * GAP, rows * pairH + (rows + 1) * GAP), sg = sheet.getContext('2d');
  sg.fillStyle = '#cfe8d8'; sg.fillRect(0, 0, sheet.width, sheet.height);
  kinds.forEach((kind, i) => sg.drawImage(drawPair(kind), GAP + (i % cols) * (pairW + GAP), GAP + Math.floor(i / cols) * (pairH + GAP)));
  fs.writeFileSync(path.join(outdir, 'backview-sheet.png'), sheet.toBuffer('image/png'));
  return kinds.length;
};
let done = false, n = 0;
try { const { createCanvas } = await import('@napi-rs/canvas'); const mod = await import('data:text/javascript;base64,' + Buffer.from(src).toString('base64')); n = await run(createCanvas, mod); done = true; } catch (e) { if (process.env.DEBUG) console.log(e); }
if (!done) {
  const { chromium } = await import('playwright'); const b = await chromium.launch(), pg = await b.newPage();
  const url = await pg.evaluate(async ({ src, outdir, style }) => {
    const mod = await import('data:text/javascript;base64,' + btoa(unescape(encodeURIComponent(src)))), mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
    const kinds = [...mod.ILL_HAS_BACK], CW = 300, CH = 500, LAB = 34, GAP = 12, pairW = CW * 2 + GAP, pairH = LAB * 2 + CH;
    const drawPair = (kind) => { const pair = mk(pairW, pairH), g = pair.getContext('2d'); g.fillStyle = '#f4f0e6'; g.fillRect(0, 0, pairW, pairH); for (const [i, view] of ['front', 'back'].entries()) { const c = mk(600, 1000); mod.drawThingView({ g: c.getContext('2d') }, kind, { view, style, anchor: 'center', fitW: 560, fitH: 700 }); g.drawImage(c, i * (CW + GAP), LAB, CW, CH); g.fillStyle = '#17121a'; g.font = 'bold 20px sans-serif'; g.textAlign = 'center'; g.fillText(view.toUpperCase(), i * (CW + GAP) + CW / 2, LAB + CH + 26); } g.fillStyle = '#17121a'; g.font = 'bold 26px sans-serif'; g.textAlign = 'center'; g.fillText(kind, pairW / 2, 26); return pair; };
    const cols = 3, rows = Math.ceil(kinds.length / cols), sheet = mk(cols * pairW + (cols + 1) * GAP, rows * pairH + (rows + 1) * GAP), sg = sheet.getContext('2d'); sg.fillStyle = '#cfe8d8'; sg.fillRect(0, 0, sheet.width, sheet.height);
    kinds.forEach((kind, i) => sg.drawImage(drawPair(kind), GAP + (i % cols) * (pairW + GAP), GAP + Math.floor(i / cols) * (pairH + GAP)));
    return sheet.toDataURL('image/png');
  }, { src, outdir, style });
  fs.writeFileSync(path.join(outdir, 'backview-sheet.png'), Buffer.from(url.split(',')[1], 'base64'));
  n = 9; // individual pair files are only written by the canvas path; the sheet is the evidence in the Playwright path
  await b.close();
}
console.log('wrote', n, 'back-view pairs to', outdir);
