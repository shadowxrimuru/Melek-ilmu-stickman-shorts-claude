// Sheet 17 (v2.2): hats / head accessories — 3D front + 3D side + 2D.
// Run from the work-copy root: node references/sheets-v2.2/gen_hats.mjs
// Closes the gap noted in SHEETS-NOTES.md §11: no dedicated hat sheet
// existed because the hat agent was changing char3d.js/chars.js while the
// other sheets were built. That fix is DONE now (HAT-FIT-NOTES.md), so
// this sheet renders the FIXED meshes (hats touching the head).
// Pattern follows gen_chars_b.mjs (sheet_lib: renderMesh + sheet + safeCells).
// NO expandHex() here: the 3-digit-hex engine bug is fixed in
// fallback/r3d.mjs (v2.2 fix, hex() expands '#222' -> '#222222'), so the
// workaround is no longer needed. Engine files are NOT touched.
import { createCanvas } from '@napi-rs/canvas';
import { char3D } from '../../engine/char3d.js';
import { CH_COSTUMES, CH_FACES, charFront } from '../../engine/chars.js';
import { renderMesh, sheet, safeCells } from './sheet_lib.mjs';

const HAPPY = CH_FACES.happy;
const NEUTRAL = { skin: '#f5cfa6', hair: { style: 'short', color: '#2a1e18' }, outfit: { type: 'tshirt', color: '#3a8ae0' }, sleeve: 'short', bottom: { type: 'long', color: '#2a2e3a' }, shoes: { type: 'sneaker', color: '#f4f0e6' } };

// Head close-up sized for the TALLEST hat (wizard cone tip y ~2.14):
// CLOSE (dist 1.7, look 1.44) clips it. dist 2.2 + shift +140 pushes the
// picture down so the wizard tip clears the label bar (top 156 px of the
// 1080x1920 cell image) while the chin stays in frame.
const HAT_CLOSE = { pos: [0, 1.60, 2.2], look: [0, 1.60, 0], fov: 30, shift: 140 };
// Side view (HAT-FIT-NOTES.md: mesh NOT rotated, camera moved to +X).
const HAT_SIDE = { pos: [2.2, 1.60, 0], look: [0, 1.60, 0], fov: 30, shift: 140 };

// ---- 3D front: all 15 hat types + hijab x3 styles --------------------------
// Look per hat = its source costume where one exists (polisi, tukang, ...),
// else NEUTRAL + the hat. 'top' / 'grad' / 'party' have no costume using
// them, so they render on NEUTRAL.
const HATS3D = [
  ['cap', CH_COSTUMES.polisi, 'polisi · kubah ketat v2.2 · menempel'],
  ['hardhat', CH_COSTUMES.tukang, 'tukang · kubah ketat v2.2 · menempel'],
  ['beanie', { ...NEUTRAL, hat: { type: 'beanie', color: '#d83a3a', band: '#f4f0e6' } }, 'bajak laut · cuff naik v2.2 · menempel'],
  ['crown', CH_COSTUMES.ratu, 'ratu · duri turun v2.2 · duduk di band'],
  ['wizard', CH_COSTUMES.penyihir, 'penyihir · kerucut lebar v2.2 · bintang terlihat'],
  ['top', { ...NEUTRAL, hat: { type: 'top' } }, 'topi tinggi · pita cincin v2.2 · terlihat'],
  ['grad', { ...NEUTRAL, hat: { type: 'grad' } }, 'wisuda · skullcap v2.2 · papan duduk'],
  ['headband', CH_COSTUMES.atlet, 'atlet · torus rapat v2.2 · menempel'],
  ['straw', CH_COSTUMES.petani, 'petani · kontak (tak diubah v2.2)'],
  ['peci', CH_COSTUMES.kakek, 'kakek · kontak (tak diubah v2.2)'],
  ['chef', CH_COSTUMES.koki, 'koki · kontak (tak diubah v2.2)'],
  ['cowboy', CH_COSTUMES.detektif, 'detektif · kontak (tak diubah v2.2)'],
  ['party', { ...NEUTRAL, hat: { type: 'party', color: '#e060a8' } }, 'pesta · kontak (tak diubah v2.2)'],
  ['helmet', CH_COSTUMES.astronot, 'astronot · gelembung (desain)'],
  ['hijab pasmina', { ...NEUTRAL, hair: { style: 'none' }, hat: { type: 'hijab', color: '#e060a8', style: 'pasmina', pin: true } }, 'hijab · pin emas · kontak'],
  ['hijab syari', { ...NEUTRAL, hair: { style: 'none' }, hat: { type: 'hijab', color: '#e060a8', style: 'syari' } }, 'hijab · drape panjang · kontak'],
  ['hijab bergo', { ...NEUTRAL, hair: { style: 'none' }, hat: { type: 'hijab', color: '#e060a8', style: 'bergo' } }, 'hijab · drape pendek · kontak'],
];
console.log('3D hats:', HATS3D.length);
const frontCells = safeCells(HATS3D, ([n, look, sub]) => ({
  name: n, sub,
  img: renderMesh(char3D({ look, pose: {}, face: HAPPY }), HAT_CLOSE),
}));

// ---- 3D side: the 8 hats repaired in v2.2 (audit rule: check front AND side)
const FIXED = ['cap', 'hardhat', 'beanie', 'crown', 'wizard', 'top', 'grad', 'headband'];
const sideCells = safeCells(HATS3D.filter(([n]) => FIXED.includes(n)), ([n, look, sub]) => ({
  name: n + ' · samping', sub: 'samping · ' + sub.split('·').slice(1).join('·').trim(),
  img: renderMesh(char3D({ look, pose: {}, face: HAPPY }), HAT_SIDE),
}));

// ---- 2D: all 15 hat types via charFront (engine/chars.js chHat) ------------
// 2D head crop: canvas 600x1000, shifted down 30 px (wizard cone top would
// otherwise clip at y -14), crop x 90..510, y 0..520 (head + hat), drawn
// into a 1080x1920 cell canvas centred vertically. Hijab 2D front is only
// a thin face-frame arc, so it renders as the BACK view (drape over the
// shoulders is what reads as hijab in 2D).
const HATS2D = [
  ['cap', { type: 'cap', color: '#2a3a6a', band: '#f2c230' }, 'polisi · tombol turun v2.2'],
  ['hardhat', { type: 'hardhat', color: '#f2c230' }, 'tukang'],
  ['beanie', { type: 'beanie', color: '#d83a3a', band: '#f4f0e6' }, 'bajak laut'],
  ['crown', { type: 'crown' }, 'ratu'],
  ['wizard', { type: 'wizard', color: '#4a3aa8' }, 'penyihir · 2 bintang'],
  ['top', { type: 'top' }, 'topi tinggi'],
  ['grad', { type: 'grad' }, 'wisuda · tassel emas'],
  ['headband', { type: 'headband', color: '#e84a4a' }, 'atlet'],
  ['straw', { type: 'straw', color: '#e8cf8a', band: '#ff6fa0' }, 'petani'],
  ['peci', { type: 'peci', color: '#1d1a22' }, 'kakek'],
  ['chef', { type: 'chef' }, 'koki'],
  ['cowboy', { type: 'cowboy', color: '#8a6a3a' }, 'detektif'],
  ['party', { type: 'party', color: '#e060a8' }, 'pesta · pom emas'],
  ['helmet', { type: 'helmet' }, 'astronot · gelembung'],
  ['hijab', { type: 'hijab', color: '#e060a8', style: 'pasmina', pin: true }, 'belakang · drape bahu'],
];
const render2D = (hat) => {
  const c = createCanvas(600, 1000), g = c.getContext('2d');
  g.fillStyle = '#9ad8f2'; g.fillRect(0, 0, 600, 1000);
  const back = hat.type === 'hijab';
  g.save(); g.translate(0, 30);
  charFront({ g }, { look: { ...NEUTRAL, hair: back ? { style: 'none' } : NEUTRAL.hair, hat }, face: HAPPY, ...(back ? { view: 'back' } : {}) });
  g.restore();
  const cell = createCanvas(1080, 1920), cg = cell.getContext('2d');
  cg.fillStyle = '#9ad8f2'; cg.fillRect(0, 0, 1080, 1920);
  const ch = Math.round(520 * 1080 / 420);
  cg.drawImage(c, 90, 0, 420, 520, 0, (1920 - ch) / 2, 1080, ch);
  return cell;
};
console.log('2D hats:', HATS2D.length);
const cells2d = safeCells(HATS2D, ([n, hat, sub]) => ({
  name: n + ' (2D)', sub: '2D · chHat · ' + sub,
  img: render2D(hat),
}));

sheet([...frontCells, ...sideCells, ...cells2d], 4, '17-hats.png');
console.log('done gen_hats');
