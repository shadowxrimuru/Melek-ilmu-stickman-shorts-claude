// Motion-graphics test sheet: all icons (animated at three moments) and every transition type at mid-way.
// usage: node tools/mgsheet.mjs [out.png]     (needs @napi-rs/canvas)
import { createCanvas } from '@napi-rs/canvas'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url)), M = await import(path.resolve(here, '../engine/motiongfx.js'));
const icons = ['check', 'cross', 'question', 'exclaim', 'bulb', 'heart', 'star', 'clock', 'magnifier', 'warning', 'arrow', 'moon', 'drop', 'lock'], trans = ['iris', 'irisOut', 'wipeL', 'wipeR', 'wipeU', 'wipeD', 'diamond', 'blinds', 'bars', 'slideL', 'slideR', 'zoom', 'flash', 'panels'];
const sheet = createCanvas(1400, 1000), sg = sheet.getContext('2d'); sg.fillStyle = '#12236b'; sg.fillRect(0, 0, 1400, 1000); sg.font = '16px sans-serif'; sg.textAlign = 'center';
icons.forEach((n, i) => { [0.45, 1].forEach((t, k) => { const x = 70 + (i % 7) * 190 + k * 80, y = 90 + Math.floor(i / 7) * 130; M.drawIcon(sg, n, x, y, 70, t, '#ffd23a'); }); sg.fillStyle = '#fff'; sg.fillText(n, 70 + (i % 7) * 190 + 40, 150 + Math.floor(i / 7) * 130); });
const A = (g) => { g.fillStyle = '#3a8ae0'; g.fillRect(0, 0, 1080, 1920); g.fillStyle = '#fff'; g.font = '400px sans-serif'; g.fillText('A', 400, 1000); }, B = (g) => { g.fillStyle = '#e8402a'; g.fillRect(0, 0, 1080, 1920); g.fillStyle = '#fff'; g.font = '400px sans-serif'; g.fillText('B', 400, 1000); };
trans.forEach((ty, i) => { const c = createCanvas(1080, 1920), g = c.getContext('2d'); M.transition(g, 10, { a: 0, b: 20, type: ty }, A, B); const x = 20 + (i % 7) * 195, y = 300 + Math.floor(i / 7) * 350; sg.drawImage(c, x, y, 180, 320); sg.fillStyle = '#fff'; sg.fillText(ty, x + 90, y + 338); });
fs.writeFileSync(process.argv[2] || 'mgsheet.png', sheet.toBuffer('image/png')); console.log('wrote', process.argv[2] || 'mgsheet.png');
