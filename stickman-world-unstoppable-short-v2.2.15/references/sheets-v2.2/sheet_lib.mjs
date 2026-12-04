// Shared helpers for the v2.2 visual reference sheets (Ade, 29 Nov 07:31 WIB).
// Writes PNG intermediates to /tmp/sheets-v22-oyan/ — compress_sheets.py turns
// them into the shipped WebP q80 @50% files in this same directory.
// Pattern follows tools/char3dsheet.mjs + tools/prop3dsheet.mjs (1080x1920
// renders, downscaled into 540x960 cells, labelled bars on top).
import { createCanvas } from '@napi-rs/canvas';
import fs from 'fs';
import { View } from '../../fallback/r3d.mjs';
import { drawMesh } from '../../engine/mesh3d.js';

export const OUT = '/tmp/sheets-v22-oyan/';
fs.mkdirSync(OUT, { recursive: true });

export const CW = 540, CH = 960;

/** Render one 3D mesh full-frame (1080x1920), like tools/char3dsheet.mjs. */
export const renderMesh = (mesh, cam, bg = '#9ad8f2', ground = '#b08a4a') => {
  const c = createCanvas(1080, 1920), g = c.getContext('2d');
  if (typeof bg === 'function') bg(g);
  else { g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); }
  const v = new View(cam);
  if (ground) v.quad(g, [-5, 0, 8], [5, 0, 8], [5, 0, -4], [-5, 0, -4], ground, { ink: false });
  drawMesh(v, g, mesh);
  return c;
};

export const FRONT = { pos: [0, 1.2, 7.4], look: [0, 1.0, 0], fov: 40, shift: 0 };
export const BACK = { pos: [0, 1.2, -7.4], look: [0, 1.0, 0], fov: 40, shift: 0 };
export const CLOSE = { pos: [0, 1.5, 1.7], look: [0, 1.44, 0], fov: 30, shift: 0 };

/** Expand 3-digit hex ('#222' -> '#222222') deep inside a look object.
 *  WORKAROUND (bug engine, bukan sheet): fallback/r3d.mjs hex() assumes
 *  6-digit hex — hex('#222') = [34, 2, NaN] — so drawMesh's gradient path
 *  (engine/mesh3d.js) throws addColorStop('#2102NaN') and the WHOLE frame
 *  fails. Affects CH_COSTUMES dokter + koki (shoes '#222') in ANY 3D render,
 *  and polisi tieColor '#222' is silently miscoloured (solid path ignores
 *  the invalid fillStyle instead of throwing). The sheet renders the
 *  intended colour; the engine bug itself is NOT fixed here (only the
 *  coordinator / a later fix may touch engine files). */
export const expandHex = (v) => {
  if (typeof v === 'string') return /^#[0-9a-fA-F]{3}$/.test(v) ? '#' + [...v.slice(1)].map((c) => c + c).join('') : v;
  if (Array.isArray(v)) return v.map(expandHex);
  if (v && typeof v === 'object') { const o = {}; for (const k of Object.keys(v)) o[k] = expandHex(v[k]); return o; }
  return v;
};

const trunc = (s, n) => (s && s.length > n ? s.slice(0, n - 1) + '…' : (s || ''));

/** Compose labelled cells into a PNG sheet. cells: [{img, name, sub}]. */
export const sheet = (cells, cols, file) => {
  const rows = Math.ceil(cells.length / cols), W = cols * CW, H = rows * CH;
  const c = createCanvas(W, H), g = c.getContext('2d');
  g.fillStyle = '#223'; g.fillRect(0, 0, W, H);
  cells.forEach((cell, i) => {
    const x = (i % cols) * CW, y = Math.floor(i / cols) * CH;
    g.drawImage(cell.img, x, y, CW, CH);
    const barH = cell.sub ? 78 : 46;
    g.fillStyle = 'rgba(10,10,30,.78)'; g.fillRect(x, y, CW, barH);
    g.fillStyle = '#fff'; g.font = 'bold 26px Arial';
    g.fillText(trunc(cell.name, 38), x + 12, y + 32);
    if (cell.sub) { g.font = '20px Arial'; g.fillStyle = '#ffe9a0'; g.fillText(trunc(cell.sub, 50), x + 12, y + 62); }
  });
  const p = OUT + file;
  fs.writeFileSync(p, c.toBuffer('image/png'));
  console.log('wrote', p, W + 'x' + H, cells.length + ' cells');
  return p;
};

/** Run a list of [key, fn] renders, catching per-item errors (a broken item
 *  must not kill the whole sheet — it is reported instead). */
export const safeCells = (items, fn) => {
  const cells = [], failed = [];
  for (const it of items) {
    try { const r = fn(it); if (r) cells.push(r); }
    catch (e) { failed.push(it.key || it); console.log('RENDER FAIL', it.key || it, '-', e.message); }
  }
  if (failed.length) console.log('failed:', failed.length, failed.join(', '));
  return cells;
};
