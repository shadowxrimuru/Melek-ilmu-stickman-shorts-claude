// Character 3D test sheet (v1.10): renders every CH_COSTUMES look from the
// front and the back, plus a pose sheet and a face close-up sheet, so the 3D
// cast can be checked visually before it enters a story.
// Usage: node tools/char3dsheet.mjs [outdir]   (default example/char3d_demo/)
// NOTE (v1.18): this tool still writes .png. The shipped sheets are WebP
// (lossy q80, 50% scale) — after regenerating, run
// `node tools/compress_media.mjs` for candidates, read the smallest legible
// one per file, and replace the .png with the chosen .webp (see
// COMPRESSION-NOTES.md).
import { createCanvas } from '@napi-rs/canvas';
import fs from 'fs';
import { View } from '../fallback/r3d.mjs';
import { drawMesh } from '../engine/mesh3d.js';
import { char3D } from '../engine/char3d.js';
import { CH_COSTUMES, CH_POSES, CH_FACES } from '../engine/chars.js';
import { walkPose, dancePose } from '../engine/actions.js';

const out = process.argv[2] || 'example/char3d_demo/';
fs.mkdirSync(out, { recursive: true });
const CW = 540, CH = 960;
const renderOne = (mesh, cam, bg = '#9ad8f2') => {
  // NOTE: View hardcodes the 1080x1920 frame (r3d.mjs W/H), so render at
  // full size and downscale when composing the sheet — a smaller canvas
  // would push the subject to the right/bottom edge.
  const c = createCanvas(1080, 1920), g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  const v = new View(cam);
  v.quad(g, [-5, 0, 8], [5, 0, 8], [5, 0, -4], [-5, 0, -4], '#b08a4a', { ink: false });
  drawMesh(v, g, mesh);
  return c;
};
const sheet = (cells, cols, label) => {
  const rows = Math.ceil(cells.length / cols), W = cols * CW, H = rows * CH;
  const c = createCanvas(W, H), g = c.getContext('2d');
  cells.forEach((cell, i) => { const x = (i % cols) * CW, y = Math.floor(i / cols) * CH; g.drawImage(cell.img, x, y, CW, CH); g.fillStyle = 'rgba(10,10,30,.75)'; g.fillRect(x, y, CW, 44); g.fillStyle = '#fff'; g.font = 'bold 26px Arial'; g.fillText(cell.name, x + 12, y + 32); });
  fs.writeFileSync(out + label, c.toBuffer('image/png'));
  console.log('wrote', out + label, W + 'x' + H);
};
const FRONT = { pos: [0, 1.2, 7.4], look: [0, 1.0, 0], fov: 40, shift: 0 };
const BACK = { pos: [0, 1.2, -7.4], look: [0, 1.0, 0], fov: 40, shift: 0 };
const names = Object.keys(CH_COSTUMES);
console.log('costumes:', names.length, names.join(', '));
sheet(names.map((n) => ({ name: n, img: renderOne(char3D({ look: CH_COSTUMES[n], pose: {}, face: CH_FACES.happy }), FRONT) })), 6, 'front-sheet.png');
sheet(names.map((n) => ({ name: n, img: renderOne(char3D({ look: CH_COSTUMES[n], pose: {}, face: CH_FACES.happy }), BACK) })), 6, 'back-sheet.png');
const poses = [
  ['wave', { ...CH_POSES.wave }], ['sit', { sit: 1 }], ['point', { ...CH_POSES.point }],
  ['cheer', { ...CH_POSES.cheer }], ['walk 0.25', walkPose(0.25)], ['dance', dancePose(0.3)],
];
sheet(poses.map(([n, p]) => ({ name: n, img: renderOne(char3D({ look: CH_COSTUMES.petani, pose: p, face: CH_FACES.happy }), FRONT) })), 3, 'pose-sheet.png');
const faces = ['happy', 'laugh', 'sad', 'angry', 'shock', 'nervous'];
const CLOSE = { pos: [0, 1.5, 1.7], look: [0, 1.44, 0], fov: 30, shift: 0 };
sheet(faces.map((n) => ({ name: n, img: renderOne(char3D({ look: CH_COSTUMES.petani, pose: {}, face: CH_FACES[n] }), CLOSE) })), 3, 'face-sheet.png');
console.log('done');
