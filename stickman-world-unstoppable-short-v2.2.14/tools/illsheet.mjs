// V3 illustration test sheet.  usage: node illsheet.mjs [out.png] [painted|toon] [kind,kind,...]   (run from the project root)
// Draws every catalogue item (or the listed kinds) so you can check shapes, colours and clipping before using them.
// Uses @napi-rs/canvas when installed, otherwise Playwright's Chromium (the same one render.mjs uses).
import fs from 'fs'; import path from 'path';
const out = process.argv[2] || 'stills/things.png', style = process.argv[3] || 'painted', only = process.argv[4] ? process.argv[4].split(',') : null;
const src = fs.readFileSync([path.resolve('web/illustrate.js'), path.resolve(path.dirname(new URL(import.meta.url).pathname), '../engine/illustrate.js')].find(fs.existsSync), 'utf8');
fs.mkdirSync(path.dirname(out), { recursive: true });
const run = async (mk, mod) => {
  const kinds = (only || mod.ILL_KINDS).filter((k) => k !== 'bird'), per = 8, W = 240, H = 330, rows = Math.ceil((kinds.length + 1) / per);
  const sheet = mk(W * per, H * rows), sg = sheet.getContext('2d'); sg.fillStyle = '#cfe8d8'; sg.fillRect(0, 0, sheet.width, sheet.height);
  kinds.forEach((k, i) => { const c = mk(600, 1000); mod.drawThing({ g: c.getContext('2d') }, k, { style, anchor: 'center', fitW: 560, fitH: 700 }); sg.drawImage(c, (i % per) * W, Math.floor(i / per) * H, W, H); sg.fillStyle = '#000'; sg.font = '15px sans-serif'; sg.fillText(k, (i % per) * W + 6, Math.floor(i / per) * H + 16); });
  const t = mk(600, 1000); mod.drawText({ g: t.getContext('2d') }, 'TEXT CARD', { style: 'title', size: 120 }); const i = kinds.length; sg.drawImage(t, (i % per) * W, Math.floor(i / per) * H, W, H);
  return sheet;
};
let done = false;
try { const { createCanvas } = await import('@napi-rs/canvas'); const mod = await import('data:text/javascript;base64,' + Buffer.from(src).toString('base64')); fs.writeFileSync(out, (await run(createCanvas, mod)).toBuffer('image/png')); done = true; } catch (e) { if (process.env.DEBUG) console.log(e); }
if (!done) {
  const { chromium } = await import('playwright'); const b = await chromium.launch(), pg = await b.newPage();
  const url = await pg.evaluate(async ({ src, only, style }) => {
    const mod = await import('data:text/javascript;base64,' + btoa(unescape(encodeURIComponent(src)))), mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
    const kinds = (only || mod.ILL_KINDS).filter((k) => k !== 'bird'), per = 8, W = 240, H = 330, rows = Math.ceil((kinds.length + 1) / per), sheet = mk(W * per, H * rows), sg = sheet.getContext('2d'); sg.fillStyle = '#cfe8d8'; sg.fillRect(0, 0, sheet.width, sheet.height);
    kinds.forEach((k, i) => { const c = mk(600, 1000); mod.drawThing({ g: c.getContext('2d') }, k, { style, anchor: 'center', fitW: 560, fitH: 700 }); sg.drawImage(c, (i % per) * W, Math.floor(i / per) * H, W, H); sg.fillStyle = '#000'; sg.font = '15px sans-serif'; sg.fillText(k, (i % per) * W + 6, Math.floor(i / per) * H + 16); });
    return sheet.toDataURL('image/png');
  }, { src, only, style }); fs.writeFileSync(out, Buffer.from(url.split(',')[1], 'base64')); await b.close();
}
console.log('wrote', out);
