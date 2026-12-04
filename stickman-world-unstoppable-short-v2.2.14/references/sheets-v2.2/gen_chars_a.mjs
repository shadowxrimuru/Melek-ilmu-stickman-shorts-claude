// Sheets 01-03 (v2.2): body models + family, all costumes front, all costumes back.
// Run from the work-copy root: node references/sheets-v2.2/gen_chars_a.mjs
import { char3D } from '../../engine/char3d.js';
import { CH_COSTUMES, CH_FACES } from '../../engine/chars.js';
import { renderMesh, sheet, safeCells, expandHex, FRONT, BACK } from './sheet_lib.mjs';

const HAPPY = CH_FACES.happy;

// ---- 01: 5 body models + 7 family costumes -------------------------------
// BODY_MODELS (engine/char3d.js): adult headY 1.435 headR 0.28; fem 1.42/0.27;
// slim 1.435/0.27; heavy 1.44/0.29; child 1.14/0.30. Total height ~ headY+headR.
const NEUTRAL = { skin: '#f5cfa6', hair: { style: 'short', color: '#2a1e18' }, outfit: { type: 'tshirt', color: '#3a8ae0' }, sleeve: 'short', bottom: { type: 'long', color: '#2a2e3a' }, shoes: { type: 'sneaker', color: '#f4f0e6' } };
const BODIES = [
  ['adult', 'default · tinggi ~1,72 m · headY 1,44'],
  ['fem', 'pinggul lebar · tinggi ~1,69 m · headY 1,42'],
  ['slim', 'kurus · tinggi ~1,71 m · headY 1,44'],
  ['heavy', 'besar · tinggi ~1,73 m · headY 1,44'],
  ['child', 'kepala besar · tinggi ~1,44 m · headY 1,14'],
];
const FAMILY = [
  ['ayah', 'adult · batik #4a8a9a · kacamata'],
  ['ibu', 'fem · blouse #e060a8 · kalung'],
  ['ibuHijab', 'fem · hijab pasmina #e060a8 · dress'],
  ['anakLaki', 'child · bowl · tshirt #3a8ae0'],
  ['anakPerempuan', 'child · kidbuns · tshirt #ff8fb8'],
  ['kakek', 'adult · peci · batik #4a8a9a · kumis'],
  ['nenek', 'adult · bun uban · blouse #8a5ad0'],
];
const bodyCells = safeCells(BODIES, ([b, sub]) => ({
  name: 'body: ' + b, sub,
  img: renderMesh(char3D({ look: expandHex({ ...NEUTRAL, body: b }), pose: {}, face: HAPPY }), FRONT),
}));
const famCells = safeCells(FAMILY, ([n, sub]) => ({
  name: n, sub,
  img: renderMesh(char3D({ look: expandHex(CH_COSTUMES[n]), pose: {}, face: HAPPY }), FRONT),
}));
sheet([...bodyCells, ...famCells], 3, '01-bodies-family.png');

// ---- 02 + 03: all 29 costumes, front + back ------------------------------
const names = Object.keys(CH_COSTUMES);
console.log('costumes:', names.length, names.join(', '));
const costumeSub = (n) => {
  const L = CH_COSTUMES[n];
  const top = (L.hat ? 'topi ' + L.hat.type + (L.hat.style ? ' ' + L.hat.style : '') : (L.hair ? 'rambut ' + (L.hair.style || 'none') : 'tanpa rambut'));
  return (L.outfit ? L.outfit.type : '?') + ' ' + (L.outfit && L.outfit.color ? L.outfit.color : '') + ' · ' + top;
};
sheet(safeCells(names, (n) => ({
  name: n, sub: costumeSub(n),
  img: renderMesh(char3D({ look: expandHex(CH_COSTUMES[n]), pose: {}, face: HAPPY }), FRONT),
})), 6, '02-costumes-front.png');
sheet(safeCells(names, (n) => ({
  name: n, sub: costumeSub(n),
  img: renderMesh(char3D({ look: expandHex(CH_COSTUMES[n]), pose: {}, face: HAPPY }), BACK),
})), 6, '03-costumes-back.png');
console.log('done gen_chars_a');
