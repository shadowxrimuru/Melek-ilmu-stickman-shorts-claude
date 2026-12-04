// 3D prop test sheet (v1.10): renders every PROP_KINDS mesh (plus bird and
// the soil-block diorama) so the 3D props can be checked visually.
// Usage: node tools/prop3dsheet.mjs [outdir]   (default example/prop3d_demo/)
// NOTE (v1.18): this tool still writes .png. The shipped sheets are WebP
// (lossy q80, 50% scale) — after regenerating, run
// `node tools/compress_media.mjs` for candidates, read the smallest legible
// one per file, and replace the .png with the chosen .webp (see
// COMPRESSION-NOTES.md).
import { createCanvas } from '@napi-rs/canvas';
import fs from 'fs';
import { View } from '../fallback/r3d.mjs';
import { drawMesh } from '../engine/mesh3d.js';
import { prop3D, PROP_KINDS, soilBlock3d, bird3D } from '../engine/props3d.js';

const out = process.argv[2] || 'example/prop3d_demo/';
fs.mkdirSync(out, { recursive: true });
const bbox = (mesh) => { let mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
  for (const f of mesh.faces) for (const p of f.p) for (let i = 0; i < 3; i++) { mn[i] = Math.min(mn[i], p[i]); mx[i] = Math.max(mx[i], p[i]); }
  return { mn, mx, c: [(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, (mn[2] + mx[2]) / 2], size: Math.max(mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]) };
};
const renderOne = (mesh) => {
  const b = bbox(mesh);
  // vertical fov 40 deg; horizontal fov is narrower (9:16 frame), so fit the
  // WIDTH against the horizontal half-angle as well, and look slightly down
  // so flat props (plate, coin, book) read instead of going edge-on
  const distV = (b.mx[1] - b.mn[1]) / 2 / Math.tan(20 * Math.PI / 180);
  const distH = (b.mx[0] - b.mn[0]) / 2 / Math.tan(20 * Math.PI / 180 * 1080 / 1920);
  const dist = Math.max(0.6, Math.max(distV, distH) * 1.35);
  const c = createCanvas(1080, 1920), g = c.getContext('2d');
  g.fillStyle = '#9ad8f2'; g.fillRect(0, 0, 1080, 1920);
  const v = new View({ pos: [b.c[0], b.c[1] + b.size * 0.35, b.c[2] + dist], look: [b.c[0], b.c[1], b.c[2]], fov: 40, shift: 0 });
  v.quad(g, [-8, 0, 12], [8, 0, 12], [8, 0, -6], [-8, 0, -6], '#b08a4a', { ink: false });
  drawMesh(v, g, mesh);
  return c;
};
const CW = 540, CH = 960;
const sheet = (cells, cols, label) => {
  const rows = Math.ceil(cells.length / cols), W = cols * CW, H = rows * CH;
  const c = createCanvas(W, H), g = c.getContext('2d');
  cells.forEach((cell, i) => { const x = (i % cols) * CW, y = Math.floor(i / cols) * CH; g.drawImage(cell.img, x, y, CW, CH); g.fillStyle = 'rgba(10,10,30,.75)'; g.fillRect(x, y, CW, 44); g.fillStyle = '#fff'; g.font = 'bold 26px Arial'; g.fillText(cell.name, x + 12, y + 32); });
  fs.writeFileSync(out + label, c.toBuffer('image/png'));
  console.log('wrote', out + label, W + 'x' + H);
};
console.log('props:', PROP_KINDS.length, PROP_KINDS.join(', '));
const cells = [];
for (const k of PROP_KINDS) {
  try { const mesh = prop3D(k, k === 'seedChar' ? { mood: 'happy' } : k === 'rockCrack' ? { crack: 0.7, split: 0.3 } : {});
    cells.push({ name: k, img: renderOne(mesh) }); console.log(k, 'faces:', mesh.faces.length);
  } catch (e) { console.log(k, 'ERROR:', e.message); }
}
sheet(cells, 6, 'prop-sheet.png');
// soil block diorama with two seeds + roots
{
  const m = soilBlock3d({ rocks: true });
  const s1 = prop3D('seedChar', { mood: 'happy' }); s1.xform([[1, 0, 0], [0, 1, 0], [0, 0, 1]], [-0.35, 0.55, -0.15]); m.merge(s1);
  const r1 = prop3D('root', { t: 0.8, glow: 0.8 }); r1.xform([[1, 0, 0], [0, 1, 0], [0, 0, 1]], [-0.35, 0.62, -0.13]); m.merge(r1);
  const s2 = prop3D('seedChar', { mood: 'determined', headband: true }); s2.xform([[1, 0, 0], [0, 1, 0], [0, 0, 1]], [0.4, 0.55, -0.15]); m.merge(s2);
  const r2 = prop3D('root', { t: 1 }); r2.xform([[1, 0, 0], [0, 1, 0], [0, 0, 1]], [0.4, 0.62, -0.13]); m.merge(r2);
  const c = renderOne(m);
  fs.writeFileSync(out + 'soil-block.png', c.toBuffer('image/png'));
  console.log('wrote', out + 'soil-block.png', 'faces:', m.faces.length);
}
console.log('done');
