// Mood contact sheet (v1.18): renders a contact
// sheet of all 12 moods via charFront (o.mood + look.mood paths) and 4 moods
// via char3D, plus a timeline face-layer check. Run from the work-copy root:
//   node tools/moodsheet.mjs
import { createCanvas } from '@napi-rs/canvas';
import fs from 'fs';
import { charFront } from '../engine/chars.js';
import { CH_COSTUMES } from '../engine/chars.js';
import { char3D } from '../engine/char3d.js';
import { View } from '../fallback/r3d.mjs';
import { drawMesh } from '../engine/mesh3d.js';
import { buildActor, actorSpec } from '../engine/actions.js';
import { person } from '../fallback/kit.mjs';

const MOODS = ['netral', 'senang', 'bahagia', 'tertawa', 'marah', 'sedih', 'menangis', 'terkejut', 'takut', 'malu', 'lelah', 'berpikir'];
const LOOKS = [CH_COSTUMES.petani, CH_COSTUMES.anakSantai, CH_COSTUMES.ibuHijab, CH_COSTUMES.anakLaki, CH_COSTUMES.ayah, CH_COSTUMES.pelajarPutri, CH_COSTUMES.anakPerempuan, CH_COSTUMES.dokter, CH_COSTUMES.pelajar, CH_COSTUMES.hijabers, CH_COSTUMES.kakek, CH_COSTUMES.guru];

// --- 2D sheet: 12 moods via o.mood (first 6) / look.mood (last 6), + neutral default
const CW = 300, CH = 500;
const sheet2d = createCanvas(CW * 4, CH * 4), g2 = sheet2d.getContext('2d');
MOODS.forEach((m, i) => {
  const c = createCanvas(600, 1000), g = c.getContext('2d');
  g.fillStyle = '#9ad8f2'; g.fillRect(0, 0, 600, 1000);
  const look = { ...LOOKS[i] };
  if (i < 6) charFront({ g }, { look, mood: m });
  else charFront({ g }, { look: { ...look, mood: m } });
  const x = (i % 4) * CW, y = Math.floor(i / 4) * CH;
  g2.drawImage(c, x, y, CW, CH);
  g2.fillStyle = 'rgba(10,10,30,.8)'; g2.fillRect(x, y, CW, 36);
  g2.fillStyle = '#fff'; g2.font = 'bold 24px Arial'; g2.fillText(m + (i < 6 ? ' (o.mood)' : ' (look.mood)'), x + 8, y + 26);
});
// default (no mood) + timeline face layer
const extra = [
  ['default', () => { const c = createCanvas(600, 1000), g = c.getContext('2d'); g.fillStyle = '#9ad8f2'; g.fillRect(0, 0, 600, 1000); charFront({ g }, { look: CH_COSTUMES.petani }); return c; }],
  ['timeline takut', () => {
    const tl = buildActor([{ type: 'idle', a: 0, b: 60 }, { layer: 'face', face: 'takut', a: 0 }], { start: [0, 0, 0], yaw: 180 });
    return person(30, actorSpec(tl, 30, { look: CH_COSTUMES.pelajar, seed: 3, tag: 'tt' }));
  }],
  ['timeline marah', () => {
    const tl = buildActor([{ type: 'idle', a: 0, b: 60 }, { layer: 'face', face: 'marah', a: 0 }], { start: [0, 0, 0], yaw: 180 });
    return person(30, actorSpec(tl, 30, { look: CH_COSTUMES.ayah, seed: 4, tag: 'tm' }));
  }],
  ['look.mood bahagia', () => {
    const tl = buildActor([{ type: 'idle', a: 0, b: 60 }], { start: [0, 0, 0], yaw: 180 });
    return person(30, actorSpec(tl, 30, { look: { ...CH_COSTUMES.ibuHijab, mood: 'bahagia' }, seed: 5, tag: 'lb' }));
  }],
];
extra.forEach(([name, fn], j) => {
  const x = (j % 4) * CW, y = 3 * CH;
  g2.drawImage(fn(), x, y, CW, CH);
  g2.fillStyle = 'rgba(10,10,30,.8)'; g2.fillRect(x, y, CW, 36);
  g2.fillStyle = '#fff'; g2.font = 'bold 24px Arial'; g2.fillText(name, x + 8, y + 26);
});
fs.writeFileSync('/tmp/mood-2d.png', sheet2d.toBuffer('image/png'));
console.log('wrote /tmp/mood-2d.png');

// --- 3D sheet: 4 moods via char3D look.mood
const CLOSE = { pos: [0, 1.5, 1.7], look: [0, 1.44, 0], fov: 30, shift: 0 };
const sheet3d = createCanvas(CW * 4, CH), g3 = sheet3d.getContext('2d');
['takut', 'lelah', 'bahagia', 'marah'].forEach((m, i) => {
  const c = createCanvas(1080, 1920), g = c.getContext('2d');
  g.fillStyle = '#9ad8f2'; g.fillRect(0, 0, 1080, 1920);
  const v = new View(CLOSE);
  v.quad(g, [-5, 0, 8], [5, 0, 8], [5, 0, -4], [-5, 0, -4], '#b08a4a', { ink: false });
  drawMesh(v, g, char3D({ look: { ...CH_COSTUMES.petani, mood: m }, pose: {}, face: {} }));
  g3.drawImage(c, i * CW, 0, CW, CH);
  g3.fillStyle = 'rgba(10,10,30,.8)'; g3.fillRect(i * CW, 0, CW, 36);
  g3.fillStyle = '#fff'; g3.font = 'bold 24px Arial'; g3.fillText('3D ' + m, i * CW + 8, 26);
});
fs.writeFileSync('/tmp/mood-3d.png', sheet3d.toBuffer('image/png'));
console.log('wrote /tmp/mood-3d.png');
