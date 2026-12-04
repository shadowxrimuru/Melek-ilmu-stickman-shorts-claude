// Motion graphics demo (22 s). Shows every element of engine/motiongfx.js on a vertical canvas.
// Run: node fallback/render_segments.mjs example/motiongfx_demo/story.mjs out/mg      (needs @napi-rs/canvas + ffmpeg)
import { View, W, H, INK, Stage, skyGrad, person, thing } from '../../fallback/kit.mjs';
import { CH_COSTUMES } from '../../engine/chars.js';
import { drawHud } from '../../engine/hud.js';
import { barChart, lineChart, pieChart, counter, progressBar, statCard, kineticText, lowerThird, calloutLine, circleMark, arrowDraw, spotlight, focusBrackets, listReveal, compare, timeline, transition, splitScreen, drawIcon, MG } from '../../engine/motiongfx.js';
export const TOTAL = 660, FPS = 30, SHOTS = [{ id: 'mg', a: 0, b: 659 }];
export const ACTORS = {};
const sceneA = (g, f) => { skyGrad(g, '#2a3a9a', '#5a8af0'); g.save(); g.globalAlpha = 0.12; g.fillStyle = '#fff'; for (let i = 0; i < 14; i++) { const x = ((i * 173 + f * (0.4 + (i % 4) * 0.2)) % 1300) - 110, y = 380 + ((i * 251) % 1300); g.beginPath(); g.arc(x, y, 40 + (i % 5) * 18, 0, 7); g.fill(); } g.restore(); };
const BOY = { skin: '#dca673', hair: { style: 'spiky', color: '#1a1410' }, outfit: { type: 'tshirt', color: '#3a8ae0', pattern: 'stripes', color2: '#ffffff' }, sleeve: 'short', bottom: { type: 'shorts', color: '#e8a02a' }, shoes: { type: 'sneaker', color: '#e84a4a' } };
const IBU = { skin: '#f5cfa6', hat: { type: 'hijab', color: '#d8508f' }, outfit: { type: 'dress', color: '#8a5ad0' }, sleeve: 'long', shoes: { type: 'sandal', color: '#f4f0e6' } };
const cam = { pos: [0.1, 1.4, 6.2], look: [0, 1.1, -1.2], fov: 38, roll: 0, shift: 190 };
let SP = {};   // screen positions of the characters, filled by sceneB
const sceneB = (g, f) => { const v = new View(cam), S = new Stage(v, g); skyGrad(g, '#f0846a', '#ffd9a0'); v.quad(g, [-90, 0, 40], [90, 0, 40], [90, 0, -80], [-90, 0, -80], '#5aa84a', { ink: false }); v.quad(g, [-1.4, 0.01, 8], [1.6, 0.01, 8], [0.9, 0.01, -9], [-0.6, 0.01, -9], '#c8a878', { ink: false });
  S.sprite(thing('mosque', {}), [2.6, 0, -9], 4.2, { shadowA: 0.12 }); S.sprite(thing('tree', {}), [-3.4, 0, -4], 2.6, { shadowA: 0.15 });
  S.sprite(person(f, { look: BOY, seed: 3, tag: 'b', poses: [[0, 'stand'], [350, 'think']], faces: [[0, 'smile'], [350, 'nervous']] }), [0.5, 0, -1.2], 0.9); S.sprite(person(f, { look: IBU, seed: 1, tag: 'i', poses: [[0, 'stand'], [380, 'present']], faces: [[0, 'smile']] }), [-0.8, 0, -1.4], 1.0); S.flush();
  SP = { boy: v.to2([0.5, 1.0, -1.2]), boyBox: [v.to2([0.0, 1.5, -1.2]), v.to2([1.0, 0.0, -1.2])], ibu: v.to2([-0.8, 1.2, -1.4]) }; };
const HUD = { ep: 99, title: 'Demo motion graphic', watermark: null, chips: [], words: [], headlines: [['KATA KUNCI', 'MUNCUL PER KATA', 0, 69], ['GRAFIK BATANG', 'TUMBUH & BERHITUNG', 70, 129], ['GRAFIK GARIS', 'MENGGAMBAR DIRI', 130, 189], ['DIAGRAM LINGKARAN', 'MENYAPU', 190, 249], ['ANGKA BESAR', 'DAN PROGRES', 250, 309], ['TRANSISI IRIS', 'ANTAR ADEGAN', 310, 339], ['CALLOUT', 'GARIS, PANAH, SOROT', 340, 419], ['DAFTAR LANGKAH', 'MUNCUL BERURUTAN', 420, 479], ['PERBANDINGAN', 'A VS B', 480, 539], ['TIMELINE', 'URUTAN WAKTU', 540, 599], ['LAYAR TERBAGI', 'DUA ADEGAN', 600, 659]].map(([a, b, x, y]) => ({ a: x, b: y, lines: [a, b] })) };
export const renderFrame = (g, f) => {
  if (f < 310) sceneA(g, f); else if (f < 340) transition(g, f, { a: 316, b: 336, type: 'iris', x: 540, y: 1180 }, sceneA, sceneB); else if (f < 600) sceneB(g, f); else splitScreen(g, f, { a: 600, b: 659, dir: 'v', ratio: 0.5, labels: ['MITOS', 'FAKTA'] }, (gg) => { sceneA(gg, f); }, (gg) => { sceneB(gg, f); });
  if (f < 70) { kineticText(g, f, { b: 66, x: 540, y: 880, maxW: 900, size: 150, words: [{ t: 'FAKTA', f: 8 }, { t: 'ATAU', f: 24 }, { t: 'MITOS?', f: 40 }] }); lowerThird(g, f, { a: 22, b: 66, y: 1500, title: 'Contoh lower third', subtitle: 'Eps 99 · demo motion graphic' }); }
  barChart(g, f, { a: 70, b: 129, x: 90, y: 480, w: 900, h: 800, title: 'ALASAN ORANG TUA (contoh)', unit: '%', items: [{ label: 'Gelap', value: 62 }, { label: 'Nyamuk', value: 25 }, { label: 'Lalu lintas', value: 13 }] });
  lineChart(g, f, { a: 130, b: 189, x: 90, y: 480, w: 900, h: 800, title: 'KASUS PER BULAN (contoh)', unit: '', points: [{ label: 'Jan', value: 12 }, { label: 'Feb', value: 30 }, { label: 'Mar', value: 22 }, { label: 'Apr', value: 48 }, { label: 'Mei', value: 64 }] });
  pieChart(g, f, { a: 190, b: 249, x: 540, y: 960, r: 290, title: 'PEMBAGIAN (contoh)', centerText: '100%', items: [{ label: 'Cahaya', value: 45 }, { label: 'Nyamuk', value: 30 }, { label: 'Waktu keluarga', value: 25 }] });
  statCard(g, f, { a: 250, b: 309, x: 100, y: 500, w: 880, h: 260, from: 0, to: 12500, label: 'ORANG MENONTON', icon: 'star', size: 120 }); progressBar(g, f, { a: 256, b: 309, x: 140, y: 900, w: 800, from: 0, to: 0.72, label: 'Pemahaman' }); counter(g, f, { a: 262, b: 309, x: 540, y: 1250, from: 0, to: 86.5, decimals: 1, suffix: '%', size: 220, label: 'SETUJU' });
  if (f >= 340 && f < 420 && SP.boy) { circleMark(g, f, { a: 346, b: 416, x: SP.boy[0], y: SP.boy[1] - 60, rx: 150, ry: 240 }); arrowDraw(g, f, { a: 362, b: 416, from: [220, 1040], to: [SP.ibu[0] - 20, SP.ibu[1] - 40], bend: -120 }); calloutLine(g, f, { a: 372, b: 416, from: [SP.boy[0] + 130, SP.boy[1] + 40], via: [SP.boy[0] + 250, SP.boy[1] + 140], to: [920, SP.boy[1] + 140], label: 'ANAK' }); focusBrackets(g, f, { a: 388, b: 416, x: SP.boyBox[0][0] - 60, y: SP.boyBox[0][1] - 20, w: 360, h: SP.boyBox[1][1] - SP.boyBox[0][1] + 40 }); }
  if (f >= 392 && f < 420 && SP.ibu) spotlight(g, f, { a: 392, b: 419, x: SP.ibu[0], y: SP.ibu[1] + 60, r: 330 });
  listReveal(g, f, { a: 420, b: 479, x: 90, y: 520, w: 900, items: [{ text: 'Lihat jam azan', icon: 'clock' }, { text: 'Panggil anak pulang', icon: 'check' }, { text: 'Tutup pintu' }, { text: 'Makan bersama' }], size: 50 });
  compare(g, f, { a: 480, b: 539, x: 60, y: 500, w: 960, h: 760, left: { title: 'MITOS', items: ['Diculik hantu', 'Rezeki hilang'] }, right: { title: 'FAKTA', items: ['Gelap & bahaya', 'Nyamuk aktif'] } });
  timeline(g, f, { a: 540, b: 599, x: 200, y: 560, h: 800, items: [{ label: 'Magrib', sub: 'azan berkumandang' }, { label: 'Senja', sub: 'cahaya remang' }, { label: 'Malam', sub: 'anak sudah di rumah' }] });
  drawHud(g, f, HUD);
};
