// V3 bird test sheet.  usage: node birdsheet.mjs [out.png] [species,species,...]   (run from the project root)
// One row per species, columns = perch / half wing / flap up / flap down / sing / shock / peck / sleep.
// Look at it before using a bird in a story (same rule as the stickman character test sheet).
// Uses @napi-rs/canvas when installed, otherwise Playwright's Chromium (the same one render.mjs uses).
import fs from 'fs'; import path from 'path';
const out = process.argv[2] || 'stills/birds.png', species = (process.argv[3] || 'sparrow,pigeon,crow,parrot,robin,cardinal,eagle').split(',');
const src = fs.readFileSync([path.resolve('web/bird.js'), path.resolve(path.dirname(new URL(import.meta.url).pathname), '../engine/bird.js')].find(fs.existsSync), 'utf8');
const POSES = [{}, { wing: 'half', expr: 'happy' }, { flap: 0.05, lift: 0.16 }, { flap: 0.45, lift: 0.16 }, { expr: 'sing' }, { expr: 'shock', wing: 'half' }, { head: 'down', peck: 1, gait: 'walk', step: 0.25 }, { expr: 'sleep' }];
const W = 260, H = 430, cols = POSES.length;
fs.mkdirSync(path.dirname(out), { recursive: true });
const draw = (createCanvas, mod) => { // shared drawing code
  const sheet = createCanvas(W * cols, H * species.length), sg = sheet.getContext('2d'); sg.fillStyle = '#bfe3f5'; sg.fillRect(0, 0, sheet.width, sheet.height);
  species.forEach((sp, r) => POSES.forEach((o, c) => { const cv = createCanvas(600, 1000); mod.birdFront({ g: cv.getContext('2d') }, { species: sp, ...o }); sg.drawImage(cv, c * W, r * H, W, H); }));
  return sheet;
};
let done = false;
try {
  const { createCanvas } = await import('@napi-rs/canvas'); const mod = await import('data:text/javascript;base64,' + Buffer.from(src).toString('base64'));
  fs.writeFileSync(out, draw(createCanvas, mod).toBuffer('image/png')); done = true;
} catch (e) { /* fall through to Playwright */ }
if (!done) {
  const { chromium } = await import('playwright'); const b = await chromium.launch(); const pg = await b.newPage();
  const url = await pg.evaluate(async ({ src, species, POSES, W, H }) => {
    const mod = await import('data:text/javascript;base64,' + btoa(unescape(encodeURIComponent(src))));
    const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
    const sheet = mk(W * POSES.length, H * species.length), sg = sheet.getContext('2d'); sg.fillStyle = '#bfe3f5'; sg.fillRect(0, 0, sheet.width, sheet.height);
    species.forEach((sp, r) => POSES.forEach((o, c) => { const cv = mk(600, 1000); mod.birdFront({ g: cv.getContext('2d') }, { species: sp, ...o }); sg.drawImage(cv, c * W, r * H, W, H); }));
    return sheet.toDataURL('image/png');
  }, { src, species, POSES, W, H });
  fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64')); await b.close();
}
console.log('wrote', out);
