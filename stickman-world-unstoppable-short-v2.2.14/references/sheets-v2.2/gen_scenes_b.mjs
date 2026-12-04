// Sheets 14-16 (v2.2): genre presets, VS components, light presets.
// Run from the work-copy root: node references/sheets-v2.2/gen_scenes_b.mjs
import { createCanvas } from '@napi-rs/canvas';
import { View, grade } from '../../fallback/r3d.mjs';
import { Stage, skyGrad, thing3d } from '../../fallback/kit.mjs';
import { drawMesh } from '../../engine/mesh3d.js';
import { char3D } from '../../engine/char3d.js';
import { CH_COSTUMES, CH_FACES } from '../../engine/chars.js';
import { GENRES, GENRE_IDS, applyGenre, gradeWash, vignetteFrame } from '../../engine/genres.js';
import { drawVsMeter, drawVsStamp, drawVsSlider, VS_SAFE } from '../../engine/vs.js';
import { sheet, safeCells, expandHex, FRONT } from './sheet_lib.mjs';

const PETANI = expandHex(CH_COSTUMES.petani);

// ---- 14: 8 genre presets, same base scene, applyGenre() --------------------
const genreCell = (id) => {
  const P = GENRES[id];
  const c = createCanvas(1080, 1920), g = c.getContext('2d');
  const scratch = createCanvas(1080, 1920);
  skyGrad(g, P.sky[0], P.sky[1]);
  const v = new View({ pos: [0, 1.2, 7.4], look: [0, 1.0, 0], fov: 40, shift: 0 });
  v.quad(g, [-5, 0, 8], [5, 0, 8], [5, 0, -4], [-5, 0, -4], '#7a9a4a', { ink: false });
  const S = new Stage(v, g);
  S.mesh(thing3d('house', {}, [-4, 0, -6], 1));
  S.mesh(thing3d('tree', {}, [4, 0, -5], 1));
  S.mesh(char3D({ look: PETANI, pose: {}, face: CH_FACES.happy }));
  S.flush();
  try {
    applyGenre(g, 30, id, { scratch, holes: id === 'horror' ? [[540, 1150, 360]] : [] });
  } catch (e) {
    console.log('applyGenre', id, 'FAILED, retry wash-only:', e.message);
    gradeWash(g, P); vignetteFrame(g, P.vignette.strength, P.vignette.color);
  }
  return c;
};
console.log('genres:', GENRE_IDS.length, GENRE_IDS.join(', '));
const genreSub = (id) => {
  const P = GENRES[id], bits = [];
  if (P.wash) bits.push('wash ' + P.wash.alpha);
  if (P.darkness) bits.push('gelap ' + P.darkness.alpha);
  bits.push('vig ' + P.vignette.strength);
  if (P.grain.amount) bits.push('grain ' + P.grain.amount);
  if (P.letterbox) bits.push('letterbox ' + P.letterbox.bar);
  if (P.rain) bits.push('hujan');
  return bits.join(' · ');
};
sheet(safeCells(GENRE_IDS, (id) => ({
  name: id + ' — ' + GENRES[id].name, sub: genreSub(id),
  img: genreCell(id),
})), 3, '14-genres.png');

// ---- 15: VS explainer components (engine/vs.js + vs_demo stills) -----------
const vsStory = await import('../../example/vs_demo/story.mjs');
const vsStill = (f) => {
  const c = createCanvas(1080, 1920), g = c.getContext('2d');
  vsStory.renderFrame(g, f);
  grade(g, {});
  return c;
};
const drawCell = (bg, fn) => {
  const c = createCanvas(1080, 1920), g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  fn(g);
  return c;
};
const title = (g, text, y = 300) => { // y 300: di bawah bar label sheet (78 px @540 = 156 px @1080)
  g.save(); g.font = '900 64px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineJoin = 'round'; g.lineWidth = 10; g.strokeStyle = '#17121a';
  g.strokeText(text, 540, y); g.fillStyle = '#ffffff'; g.fillText(text, 540, y); g.restore();
};
const meterCell = drawCell('#1a2440', (g) => {
  title(g, 'METER / BATERAI');
  drawVsMeter(g, { x: 240, y: 400, level: 85, label: 'PAGI — 85%' });
  drawVsMeter(g, { x: 240, y: 700, level: 50, label: 'SEDANG — 50%' });
  drawVsMeter(g, { x: 240, y: 1000, level: 20, label: 'MALAM — 20%' });
  g.save(); g.font = '28px Arial'; g.fillStyle = '#ffe9a0'; g.textAlign = 'center';
  g.fillText('hijau ≥ 60 · kuning 30–59 · merah < 30', 540, 1300);
  g.fillText('SELALU di atas kepala / di bawah karakter', 540, 1350);
  g.fillText('JANGAN setinggi wajah', 540, 1400); g.restore();
});
const stampCell = drawCell('#2a4a6a', (g) => {
  title(g, 'STAMP');
  drawVsStamp(g, { text: 'BUKAN ITU!', x: 540, y: 750, f: 30, f0: 0 });
  drawVsStamp(g, { text: 'MITOS!', x: 540, y: 1150, size: 90, color: '#1a6a2a', f: 30, f0: 0 });
  g.save(); g.font = '28px Arial'; g.fillStyle = '#ffe9a0'; g.textAlign = 'center';
  g.fillText('pop 9 frame + goyang, lalu menetap', 540, 1450);
  g.fillText('rot default −10° · menimpa judul', 540, 1500); g.restore();
});
const sliderCell = drawCell('#1a2440', (g) => {
  title(g, 'SLIDER');
  drawVsSlider(g, { y: 700, pos: 0.5, left: 'PAGI', right: 'MALAM', center: 'AMBIVERT' });
  drawVsSlider(g, { y: 1100, pos: 0.15, left: 'INTROVERT', right: 'EXTROVERT', center: 'LEBIH INTROVERT' });
  g.save(); g.font = '28px Arial'; g.fillStyle = '#ffe9a0'; g.textAlign = 'center';
  g.fillText('TIDAK PERNAH setinggi wajah', 540, 1450);
  g.fillText('default y ~1620 (di bawah kaki)', 540, 1500); g.restore();
});
const safeCell = drawCell('#223', (g) => {
  title(g, 'VS_SAFE — AREA AMAN');
  g.save();
  g.strokeStyle = '#f2c230'; g.lineWidth = 6;
  g.strokeRect(VS_SAFE.x0, VS_SAFE.y0, VS_SAFE.x1 - VS_SAFE.x0, VS_SAFE.y1 - VS_SAFE.y0);
  g.strokeStyle = '#2fa89a'; g.lineWidth = 6;
  g.strokeRect(VS_SAFE.x0, VS_SAFE.textY0, VS_SAFE.x1 - VS_SAFE.x0, VS_SAFE.textY1 - VS_SAFE.textY0);
  g.strokeStyle = '#e84a4a'; g.lineWidth = 4; g.setLineDash([18, 12]);
  g.beginPath(); g.moveTo(0, VS_SAFE.chinMax); g.lineTo(1080, VS_SAFE.chinMax); g.stroke();
  g.setLineDash([]);
  g.font = 'bold 34px Arial'; g.fillStyle = '#f2c230'; g.textAlign = 'left';
  g.fillText('area aman x 100–980', 120, 440);
  g.fillText('y 220–1500', 120, 490);
  g.fillStyle = '#2fa89a'; g.fillText('pita teks y 1250–1420', 120, 1300);
  g.fillStyle = '#e84a4a'; g.fillText('dagu karakter ≤ 1235', 120, 1210);
  g.restore();
});
sheet([
  { name: 'meter — 85 / 50 / 20', sub: 'drawVsMeter · warna ikut level', img: meterCell },
  { name: 'stamp — BUKAN ITU! / MITOS!', sub: 'drawVsStamp · pop 9f, rot −10°', img: stampCell },
  { name: 'slider — PAGI/MALAM', sub: 'drawVsSlider · y ~1620, bawah kaki', img: sliderCell },
  { name: 'VS_SAFE — area aman', sub: 'x 100–980 · y 220–1500 · dagu ≤1235', img: safeCell },
  { name: 'split — dua baterai', sub: 'vsSplit · divider di belakang karakter', img: vsStill(350) },
  { name: 'focus — Pagi, meter 90', sub: 'vsFocus · satu pihak layar penuh', img: vsStill(150) },
], 3, '15-vs-components.png');

// ---- 16: light presets (LIGHT-PRESETS.md — DOKUMEN saja, belum di kode) -----
// Visualisasi warna langit + posisi matahari + wash dari tiap preset, di atas
// karakter yang sama (petani, FRONT). Bukan render engine — preset cahaya
// belum diimplementasikan di kode mana pun.
const lightCell = (top, hor, groundCol, sun, wash, dim) => {
  const c = createCanvas(1080, 1920), g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 1920);
  gr.addColorStop(0, top); gr.addColorStop(1, hor);
  g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
  if (sun) {
    const sg = g.createRadialGradient(sun.x, sun.y, 0, sun.x, sun.y, sun.r * 3);
    sg.addColorStop(0, sun.col); sg.addColorStop(0.35, sun.col + '88'); sg.addColorStop(1, sun.col + '00');
    g.fillStyle = sg; g.beginPath(); g.arc(sun.x, sun.y, sun.r * 3, 0, 7); g.fill();
    g.fillStyle = sun.col; g.beginPath(); g.arc(sun.x, sun.y, sun.r, 0, 7); g.fill();
  }
  const v = new View(FRONT);
  v.quad(g, [-5, 0, 8], [5, 0, 8], [5, 0, -4], [-5, 0, -4], groundCol, { ink: false });
  drawMesh(v, g, char3D({ look: PETANI, pose: {}, face: CH_FACES.happy }));
  if (wash) { g.save(); g.globalAlpha = wash.alpha; g.fillStyle = wash.color; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  if (dim) { g.save(); g.globalAlpha = dim; g.fillStyle = '#05070f'; g.fillRect(0, 0, 1080, 1920); g.restore(); }
  return c;
};
const indoorCell = (() => {
  const c = createCanvas(1080, 1920), g = c.getContext('2d');
  g.fillStyle = '#e8dcc8'; g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = '#8a7a68'; g.fillRect(0, 1400, 1080, 520); // lantai kayu
  g.fillStyle = '#fff3d0'; g.fillRect(120, 260, 320, 520); // jendela = sumber cahaya
  g.strokeStyle = '#17121a'; g.lineWidth = 10; g.strokeRect(120, 260, 320, 520);
  g.beginPath(); g.moveTo(280, 260); g.lineTo(280, 780); g.moveTo(120, 520); g.lineTo(440, 520); g.stroke();
  const v = new View(FRONT);
  v.quad(g, [-5, 0, 8], [5, 0, 8], [5, 0, -4], [-5, 0, -4], '#8a7a68', { ink: false });
  drawMesh(v, g, char3D({ look: PETANI, pose: {}, face: CH_FACES.happy }));
  return c;
})();
sheet([
  { name: 'SIANG (day)', sub: 'az 75°/el 48° · sunI 2,3 · hemiI 0,9', img: lightCell('#4284d3', '#c9cdee', '#b08a4a', { x: 878, y: 667, r: 90, col: '#fff3e0' }, null, 0) },
  { name: 'SENJA (golden)', sub: 'az 15°/el 9° · sunI 5,5 · hemiI 0,5', img: lightCell('#443876', '#ffd08a', '#8a6a4a', { x: 631, y: 1048, r: 110, col: '#ffd9a0' }, { color: '#ffab5e', alpha: 0.08 }, 0) },
  { name: 'INDOOR — TURUNAN', sub: 'az 10°/el 25° · sunI 1,8 · belum tervalidasi', img: indoorCell },
  { name: 'VS SPLIT — sisi BIRU', sub: "lit [1,30, 1,40, 1,54] · redup 0,45", img: lightCell('#2f5aa8', '#7aa8d8', '#4a6a8a', null, { color: '#3a6ac8', alpha: 0.10 }, 0) },
  { name: 'VS SPLIT — sisi KUNING', sub: "lit [1,54, 1,47, 1,10] · redup 0,45", img: lightCell('#f2c230', '#ffe9a0', '#c8954a', null, { color: '#ffd23a', alpha: 0.08 }, 0) },
  { name: 'MALAM — target v2', sub: "Y' p50 0,39 · colourfulness 56 · vig 0,71", img: lightCell('#0c1236', '#1a2440', '#3a3a4a', { x: 850, y: 300, r: 70, col: '#f4f0e6' }, null, 0.35) },
], 3, '16-light-presets.png');
console.log('done gen_scenes_b');
