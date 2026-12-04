// VS demo (v2, item 9): "Pagi vs Malam" — 30 dtk, 1080x1920, 30fps, Mode B.
// Topik orisinal (bukan EPS 35 "Introvert vs Extrovert", bukan trik hitung
// Tambah Pinter): kapan kamu paling fokus — pagi yang segar, atau malam
// yang sunyi? Menunjukkan: mode fokus (satu pihak layar penuh, kamera
// diam), mode split (membandingkan), meter, stamp, slider di posisi aman.
// Aturan layout yang dipakai (VS-EXPLAINER-NOTES.md + LOOK-MATCH-NOTES.md §7):
//   1. judul bersih antar-beat (headline a/b = batas beat, tanpa tumpang),
//   2. meter di atas kepala + karakter digeser ke bawah (tidak setinggi wajah),
//   3. divider DI BELAKANG karakter (digambar sebelum Stage.flush()),
//   4. margin aman tepi (karakter split di x ±1.15, skala 0.8),
//   5. sisi non-aktif berisi hiasan idle (vsSplit.idle),
//   6. divider + lantai satu sistem geometri (garis dunia x = 0 yang sama),
//   7. redup mengikuti topik via activeSide (sisi dibahas terang, sisi lain ~0.45).
// Render:
//   node fallback/render_segments.mjs example/vs_demo/story.mjs out/vs_demo --blur 2
// 900 frame @ 30 fps = 30 detik. Satu segmen per beat (resumable).
import { View, Stage, skyGrad, personGround, thing3d, stars, vsSplit, VS_CAM } from '../../fallback/kit.mjs';
import { buildActor } from '../../engine/actions.js';
import { drawHud } from '../../engine/hud.js';
import { drawVsMeter, drawVsStamp, drawVsSlider } from '../../engine/vs.js';

export const TOTAL = 900, FPS = 30;
export const SHOTS = [
  { id: 'judul', a: 0, b: 99 }, { id: 'pagi_energi', a: 100, b: 199 },
  { id: 'malam_energi', a: 200, b: 299 }, { id: 'dua_baterai', a: 300, b: 399 },
  { id: 'pagi_mikir', a: 400, b: 499 }, { id: 'mitos', a: 500, b: 599 },
  { id: 'slider', a: 600, b: 699 }, { id: 'malam_ide', a: 700, b: 799 },
  { id: 'penutup', a: 800, b: 899 },
];

// ---- karakter: dua look orisinal (bukan maskot referensi mana pun) --------
const PAGI_LOOK = { skin: '#f5cfa6', hair: { style: 'short', color: '#2a1e18' }, outfit: { type: 'tshirt', color: '#f2c230' }, sleeve: 'short', bottom: { type: 'shorts', color: '#2a5a8a' }, shoes: { type: 'sneaker', color: '#f4f0e6' } };
const MALAM_LOOK = { skin: '#f5cfa6', hair: { style: 'side', color: '#1a1410' }, outfit: { type: 'hoodie', color: '#2a3a6a' }, sleeve: 'long', bottom: { type: 'long', color: '#1a2233' }, shoes: { type: 'sneaker', color: '#8a96a6' } };

// ---- beat: mode / sisi aktif / langit / lantai -----------------------------
const BEATS = [
  { mode: 'split', active: 'both' },   // 0 judul
  { mode: 'focus', side: 'left' },    // 1 pagi: meter energi 90
  { mode: 'focus', side: 'right' },   // 2 malam: meter energi 35
  { mode: 'split', active: 'left' },  // 3 dua meter berdampingan
  { mode: 'focus', side: 'left' },    // 4 pagi berpikir (pose think v2)
  { mode: 'focus', side: 'right' },   // 5 mitos + stamp "BUKAN ITU!"
  { mode: 'split', active: 'both' },  // 6 slider SEIMBANG di bawah karakter
  { mode: 'focus', side: 'right' },   // 7 malam: meter kreativitas 80
  { mode: 'split', active: 'both' },  // 8 penutup: sama-sama baik
];
const beatAt = (f) => BEATS[Math.min(8, Math.floor(f / 100))];
const MORNING_SKY = ['#ffb85a', '#ffe9b8'], NIGHT_SKY = ['#0e1430', '#2a3a6a'];
const MORNING_GROUND = '#7ec850', NIGHT_GROUND = '#33415e';

// ---- timeline karakter (satu jadwal wajah/lengan, dua posisi: fokus/split) --
const mkTl = (startX, mood, faces, arms) => buildActor([
  { type: 'idle', a: 0, b: 899 },
  ...faces.map(([a, face]) => ({ layer: 'face', face, a })),
  ...arms.map(([a, b, type]) => ({ layer: 'arms', type, a, b })),
], { start: [startX, 0, 0], yaw: 180, mood, camPos: () => [0, 1.3, 5.3] });
const pagiFocus = mkTl(0, 'bahagia', [[400, 'berpikir'], [500, 'bahagia']], [[400, 499, 'think'], [800, 899, 'cheer']]);
const pagiSplit = mkTl(-0.8, 'bahagia', [[400, 'berpikir'], [500, 'bahagia']], [[800, 899, 'cheer']]);
const malamFocus = mkTl(0, 'senang', [[200, 'lelah'], [600, 'senang'], [800, 'bahagia']], [[800, 899, 'cheer']]);
const malamSplit = mkTl(0.8, 'senang', [[200, 'lelah'], [600, 'senang'], [800, 'bahagia']], [[800, 899, 'cheer']]);
export const TIMELINES = { pagiFocus, pagiSplit, malamFocus, malamSplit };

const flatGround = (v, g, col) => v.quad(g, [-10, 0, 10], [10, 0, 10], [10, 0, -10], [-10, 0, -10], col, { ink: false });
const put2d = (S, f, tl, base, scale) => { const r = personGround(f, tl, base, () => 0, scale); S.sprite(r.img, r.p, r.s); };
const PAGI_BASE = { look: PAGI_LOOK, seed: 31, tag: 'pagi' };
const MALAM_BASE = { look: MALAM_LOOK, seed: 32, tag: 'malam' };

const HUD = {
  ep: 'DEMO', title: 'Pagi vs Malam', watermark: null,
  headlines: [
    { a: 0, b: 99, lines: ['PAGI vs MALAM', 'KAPAN KAMU PALING FOKUS?'] },
    { a: 100, b: 199, lines: ['PAGI: BANGUN SEGAR', 'MATAHARI BARU NAIK'] },
    { a: 200, b: 299, lines: ['MALAM: BEGADANG', 'LAMPU MASIH MENYALA'] },
    { a: 300, b: 399, lines: ['DUA BATERAI, DUA NASIB', 'PAGI 90% · MALAM 35%'] },
    { a: 400, b: 499, lines: ['PAGI MIKIR DULU', 'KERJAAN BERES SEBELUM SIANG'] },
    { a: 500, b: 599, lines: ['MITOS: BEGADANG = FOKUS', 'PADAHAL OTAK SUDAH LELAH'] },
    { a: 600, b: 699, lines: ['JADI, KAMU TIM APA?', 'GESER KE TENGAH: SEIMBANG'] },
    { a: 700, b: 799, lines: ['MALAM: IDE DATANG', 'SAAT SUNYI, OTAK BEBAS'] },
    { a: 800, b: 899, lines: ['SAMA-SAMA BAIK', 'PAGI ATAU MALAM — TIDUR CUKUP'] },
  ],
};
const SUBTITLES = [
  'Dua cara isi energi — mana yang menang?',
  'Bangun pagi, badan segar, otak langsung jalan.',
  'Begadang sampai larut, mata makin berat.',
  'Pagi terisi penuh, malam tinggal sisa.',
  'Pagi mikir: kerjaan beres sebelum siang.',
  'Begadang bukan fokus — itu utang tidur.',
  'Tidak harus pilih satu — seimbang lebih awet.',
  'Malam sunyi, ide liar bermunculan.',
  'Kamu tim Pagi atau Malam? Tulis di komentar!',
];
const subtitle = (g, text) => {
  // v2 fix: font mengecil supaya teks SELALU muat di dalam bar (dulu teks
  // panjang meluber keluar bar karena lebar bar di-cap 960 px).
  g.save(); let fs = 44; g.font = `700 ${fs}px Arial`; let w = g.measureText(text).width;
  if (w > 896) { fs = Math.max(28, Math.floor(44 * 896 / w)); g.font = `700 ${fs}px Arial`; w = g.measureText(text).width; }
  const bw = Math.min(1000, w + 64);
  g.fillStyle = 'rgba(10,10,30,.78)'; g.beginPath(); g.roundRect((1080 - bw) / 2, 1760, bw, 84, 24); g.fill();
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 540, 1804); g.restore();
};
// Gelembung pikir beat 5: di kanan kepala (kepala berakhir ~x 685), y 600-780.
const thoughtBubble = (g, f) => {
  const bob = Math.sin(f * 0.08) * 4;
  g.save(); g.translate(0, bob);
  g.fillStyle = '#ffffff'; g.strokeStyle = '#17121a'; g.lineWidth = 6;
  [[700, 780, 14], [668, 800, 10]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); });
  g.beginPath(); g.ellipse(855, 690, 165, 78, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#17121a'; g.font = '800 40px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('Kerja beres!', 855, 692); g.restore();
};

export const renderFrame = (g, f) => {
  // Blur renderer memanggil dengan f pecahan (f ± 0.25); di awal/akhir video
  // bisa keluar dari 0..899 (mis. -0.25) — clamp dulu supaya beatAt tidak
  // pernah menerima indeks di luar tabel.
  f = Math.max(0, Math.min(TOTAL - 1, f));
  const b = beatAt(f), bi = Math.min(8, Math.floor(f / 100));
  const split = b.mode === 'split';
  const v = new View(split ? VS_CAM.split : VS_CAM.focus), S = new Stage(v, g);
  let L = null;
  if (split) {
    L = vsSplit({ active: b.active });
    L.sky(g, MORNING_SKY, NIGHT_SKY);
    L.ground(v, g, MORNING_GROUND, NIGHT_GROUND);
    S.mesh(thing3d('sun', {}, [-2.0, 3.2, -4], 0.5));
    S.mesh(thing3d('moon', {}, [2.0, 3.2, -4], 0.5));
    S.mesh(thing3d('tree', {}, [-2.2, 0, -3], 0.7));
    S.mesh(thing3d('tree', { color: '#2a4a3a' }, [2.2, 0, -3], 0.7));
    L.divider(g); // SEBELUM flush: divider di belakang karakter (aturan 3)
    put2d(S, f, pagiSplit, PAGI_BASE, L.scale);
    put2d(S, f, malamSplit, MALAM_BASE, L.scale);
    S.flush();
    L.dim(g); // redup sisi non-aktif mengikuti topik (aturan 7)
    if (L.inactive) L.idle(g, f, L.inactive); // hiasan idle sisi non-aktif (aturan 5)
    if (bi === 3) { // dua meter berdampingan (HUD — tetap terang, seperti judul)
      drawVsMeter(g, { x: 90, y: 500, w: 360, h: 64, level: 90, label: 'ENERGI PAGI' });
      drawVsMeter(g, { x: 630, y: 500, w: 360, h: 64, level: 35, label: 'ENERGI MALAM' });
    }
    if (bi === 6) { // slider DI BAWAH karakter (y 1620, kaki ~1472) — tidak pernah setinggi wajah
      drawVsSlider(g, { x: 140, x1: 940, y: 1620, pos: 0.5, left: 'PAGI', right: 'MALAM', center: 'SEIMBANG', avoid: { top: 900, bottom: 1480 } });
    }
  } else {
    const pagi = b.side === 'left';
    if (pagi) { skyGrad(g, MORNING_SKY[0], MORNING_SKY[1]); flatGround(v, g, MORNING_GROUND); }
    else { skyGrad(g, NIGHT_SKY[0], NIGHT_SKY[1]); stars(g, f, 60, 3, 0.55); flatGround(v, g, NIGHT_GROUND); }
    S.mesh(thing3d(pagi ? 'sun' : 'moon', {}, [pagi ? -1.6 : 1.6, 3.4, -5], 0.5));
    put2d(S, f, pagi ? pagiFocus : malamFocus, pagi ? PAGI_BASE : MALAM_BASE, 1);
    S.flush();
    // Meter di atas kepala (y 480-552 + label), kepala mulai ~y 625 (aturan 2).
    if (bi === 1) drawVsMeter(g, { x: 240, y: 480, w: 600, h: 72, level: 90, label: 'ENERGI PAGI' });
    if (bi === 2) drawVsMeter(g, { x: 240, y: 480, w: 600, h: 72, level: 35, label: 'ENERGI MALAM' });
    if (bi === 4) thoughtBubble(g, f);
    if (bi === 7) drawVsMeter(g, { x: 240, y: 480, w: 600, h: 72, level: 80, label: 'KREATIVITAS MALAM' });
  }
  drawHud(g, f, HUD);
  // Stamp SETELAH drawHud: stempel harus menimpa panel judul mitos (dulu
  // digambar sebelum HUD, jadi tertutup panel dan hanya sudutnya yang mengintip).
  if (bi === 5) drawVsStamp(g, { text: 'BUKAN ITU!', x: 540, y: 290, size: 120, rot: -10, f, f0: 520 });
  subtitle(g, SUBTITLES[bi]);
};
