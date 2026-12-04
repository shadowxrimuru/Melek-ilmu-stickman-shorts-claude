// Sheets 08-11 (v2.2): props by category + Candi Borobudur spotlight.
// Run from the work-copy root: node references/sheets-v2.2/gen_props.mjs
import { createCanvas } from '@napi-rs/canvas';
import { View } from '../../fallback/r3d.mjs';
import { drawMesh } from '../../engine/mesh3d.js';
import { prop3D, PROP_KINDS, soilBlock3d } from '../../engine/props3d.js';
import { char3D } from '../../engine/char3d.js';
import { CH_COSTUMES, CH_FACES } from '../../engine/chars.js';
import { sheet, safeCells, expandHex } from './sheet_lib.mjs';

const bbox = (mesh) => {
  let mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
  for (const f of mesh.faces) for (const p of f.p) for (let i = 0; i < 3; i++) { mn[i] = Math.min(mn[i], p[i]); mx[i] = Math.max(mx[i], p[i]); }
  return { mn, mx, c: [(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, (mn[2] + mx[2]) / 2], size: Math.max(mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]) };
};
/** Bbox-fit render of one prop mesh (same math as tools/prop3dsheet.mjs).
 *  az = camera azimuth in degrees (0 = front/+Z, 90 = side/+X). */
const renderProp = (mesh, az = 0, el = 0.35) => {
  const b = bbox(mesh);
  const distV = (b.mx[1] - b.mn[1]) / 2 / Math.tan(20 * Math.PI / 180);
  const distH = (b.mx[0] - b.mn[0]) / 2 / Math.tan(20 * Math.PI / 180 * 1080 / 1920);
  const dist = Math.max(0.6, Math.max(distV, distH) * 1.35);
  const a = az * Math.PI / 180;
  const c = createCanvas(1080, 1920), g = c.getContext('2d');
  g.fillStyle = '#9ad8f2'; g.fillRect(0, 0, 1080, 1920);
  const v = new View({ pos: [b.c[0] + Math.sin(a) * dist, b.c[1] + b.size * el, b.c[2] + Math.cos(a) * dist], look: [b.c[0], b.c[1], b.c[2]], fov: 40, shift: 0 });
  v.quad(g, [-8, 0, 12], [8, 0, 12], [8, 0, -6], [-8, 0, -6], '#b08a4a', { ink: false });
  drawMesh(v, g, mesh);
  return c;
};
const propOpts = (k) => (k === 'seedChar' ? { mood: 'happy' } : k === 'rockCrack' ? { crack: 0.7, split: 0.3 } : {});
console.log('PROP_KINDS:', PROP_KINDS.length);

const FOOD = ['apple', 'banana', 'orange', 'strawberry', 'watermelon', 'grapes', 'pineapple', 'pear'];
const NATURE = ['tree', 'pine', 'cloud', 'mountain', 'ridge', 'valley', 'river', 'ocean', 'beach', 'wave', 'roadHill', 'paddyTerrace', 'forest', 'flower', 'rock', 'mushroom', 'sun', 'moon', 'cactus', 'fish', 'butterfly', 'bird', 'cat', 'dog', 'rabbit', 'fox', 'seed', 'sprout', 'riceYoung', 'riceGrown', 'riceRipe', 'sapling', 'paddyField', 'seedChar', 'root', 'rockCrack', 'soilCut'];
const THINGS = ['book', 'mug', 'key', 'clock', 'coin', 'bottle', 'lightbulb', 'chest', 'house', 'desk', 'blackboard', 'poster', 'bookshelf', 'lamp', 'bench', 'fence', 'bed', 'plant', 'ball', 'snake', 'mosquito', 'car', 'mosque', 'candi', 'streetlamp', 'plate', 'lantern', 'knife', 'nailclipper', 'broom', 'ghost', 'heart', 'phone', 'tablet', 'laptop', 'tv', 'chair', 'sofa', 'signboard'];
const covered = new Set([...FOOD, ...NATURE, ...THINGS]);
const missing = PROP_KINDS.filter((k) => !covered.has(k));
if (missing.length) console.log('WARNING props not in any sheet:', missing.join(', '));

const propCells = (list) => safeCells(list, (k) => {
  const mesh = prop3D(k, propOpts(k));
  return { name: k, sub: mesh.faces.length + ' face', img: renderProp(mesh) };
});
sheet(propCells(FOOD), 4, '08-props-makanan.png');
sheet(propCells(NATURE), 6, '09-props-alam.png');
// soil-block diorama (tools/prop3dsheet.mjs): 2 seed chars + roots in a soil cut
const soilCells = propCells(THINGS);
{
  const m = soilBlock3d({ rocks: true });
  const s1 = prop3D('seedChar', { mood: 'happy' }); s1.xform([[1, 0, 0], [0, 1, 0], [0, 0, 1]], [-0.35, 0.55, -0.15]); m.merge(s1);
  const r1 = prop3D('root', { t: 0.8, glow: 0.8 }); r1.xform([[1, 0, 0], [0, 1, 0], [0, 0, 1]], [-0.35, 0.62, -0.13]); m.merge(r1);
  const s2 = prop3D('seedChar', { mood: 'determined', headband: true }); s2.xform([[1, 0, 0], [0, 1, 0], [0, 0, 1]], [0.4, 0.55, -0.15]); m.merge(s2);
  const r2 = prop3D('root', { t: 1 }); r2.xform([[1, 0, 0], [0, 1, 0], [0, 0, 1]], [0.4, 0.62, -0.13]); m.merge(r2);
  soilCells.push({ name: 'soil-block (diorama)', sub: m.faces.length + ' face · 2 biji + akar', img: renderProp(m) });
}
sheet(soilCells, 6, '10-props-benda.png');

// ---- 11: Candi Borobudur spotlight (v2.2, BOROBUDUR-NOTES.md) -------------
// prop 8x8x~7 m @ scale 1, stone '#8a7f72', 30 stupa (high) / 19 (low).
const candiCells = safeCells([
  ['depan — tangga +Z', {}, 0, 0.35, 'scale 1 · 8x8x7 m · 30 stupa'],
  ['samping 3/4', {}, 45, 0.35, 'az 45° · teras 5 tingkat + 3 melingkar'],
  ['dari atas — stupa puncak', {}, 20, 1.1, 'stupa besar ~1,57 m di puncak'],
  ['detail low — 19 stupa', { detail: 'low' }, 0, 0.35, "detail:'low' · 8+6+5 stupa"],
  ['tanpa lumut', { moss: false }, 0, 0.35, "moss:false · batu andesit polos"],
], ([name, o, az, el, sub]) => ({
  name: 'candi — ' + name, sub,
  img: renderProp(prop3D('candi', o), az, el),
}));
{ // scale vs character: candi scale 1.2 at [0,0,-6] + petani (1.7 m) at origin
  const m = prop3D('candi', {}); m.place({ p: [0, 0, -6], s: 1.2 });
  const ch = char3D({ look: expandHex(CH_COSTUMES.petani), pose: {}, face: CH_FACES.happy });
  m.merge(ch);
  candiCells.push({ name: 'candi — skala vs karakter', sub: 'candi scale 1,2 (~8,4 m) vs petani 1,7 m', img: renderProp(m, 10, 0.3) });
}
sheet(candiCells, 3, '11-candi-borobudur.png');
console.log('done gen_props');
