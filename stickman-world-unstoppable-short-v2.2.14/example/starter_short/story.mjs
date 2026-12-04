// =====================================================================
// STARTER SHORT — template short lengkap (v2, item 7 V2-PLAN.md)
// ---------------------------------------------------------------------
// SATU short yang tinggal disalin dan diganti ceritanya. Cara pakai ada
// di README-STARTER.md di folder ini. Ringkasnya: salin folder ini,
// lalu ganti HANYA bagian yang ditandai "GANTI DI SINI" (1-5 di bawah).
// Semua yang lain (kamera, layout, HUD, subtitle, render) sudah jadi.
//
// TOPIK CONTOH (dari bank ide REKOMENDASI-KONTEN-JUDUL.md §5 no. 10):
//   "Kenapa pintu kulkas susah dibuka habis ditutup!?"
//   Judul video: "Kok bisa pintu kulkas lengket habis ditutup!?"
//   Struktur 4 langkah (§2.2 dokumen itu):
//     hook → mekanisme + 1 analogi → angka wow → twist → penutup + CTA
//
// KARAKTER (kita sendiri, bukan karakter referensi):
//   Dito — anak laki, rambut bowl, kaos hijau (kostum anakLaki diwarnai
//     ulang). Ratna — ibu, hijab pasmina teal (kostum ibuHijab diwarnai
//     ulang). Nama + warna mereka ada di CONFIG di bawah (bagian 3).
//
// KULKAS dibuat dari box 3D di file ini (tidak ada prop kulkas di skill):
//   badan = 5 panel box, pintu = Mesh berengsel (yaw -100° = terbuka).
//
// ATURAN LAYOUT yang dipakai (V2-PLAN item 6, dari referensi Arifin):
//   - pita teks (subtitle) di y 1250-1420, maks. 2 baris
//   - dagu karakter <= 1235 (kamera + shift 190 menjaga ini)
//   - area aman Shorts: x 100-980, y 220-1500
//   - judul beat lama hilang SEBELUM judul baru masuk (headline HUD
//     memakai rentang frame yang tidak tumpang tindih — cek §7
//     LOOK-MATCH-NOTES.md sebelum render penuh)
//
// Render:
//   node fallback/render_segments.mjs example/starter_short/story.mjs out/starter_short --blur 2
//   (1080 frame @ 30 fps = 36 detik, portrait 1080x1920)
// =====================================================================
import { View, W, H, Stage, skyGrad, personGround, thing3d, text, pop, TH, roomShell, table } from '../../fallback/kit.mjs';
import { buildActor, actorSpec } from '../../engine/actions.js';
import { CH_COSTUMES } from '../../engine/chars.js';
import { drawHud } from '../../engine/hud.js';
import { genreOf, applyGenre, titleOpts, hudColors } from '../../engine/genres.js';
import { Mesh } from '../../engine/mesh3d.js';
import { createCanvas } from '@napi-rs/canvas';

export const TOTAL = 1080, FPS = 30;
export const SHOTS = [
  { id: 'hook', a: 0, b: 89 },
  { id: 'mekanisme', a: 90, b: 329 },
  { id: 'analogi', a: 330, b: 569 },
  { id: 'angka_twist', a: 570, b: 839 },
  { id: 'penutup_cta', a: 840, b: 1079 },
];

// =====================================================================
// GANTI DI SINI (1/5) — JUDUL, TOPIK & NASKAH
// ---------------------------------------------------------------------
// Satu-satunya tempat naskah ditulis. Tiap beat: [a, b, judul HUD
// (2 baris), subtitle di pita teks (1-2 baris)]. Ganti teksnya, durasi
// (a/b) ikut disesuaikan, dan SHOTS di atas + TOTAL bila total berubah.
// =====================================================================
const STORY = {
  title: 'Pintu Kulkas Lengket',
  ep: 0, // isi nomor episode videomu (0 = template, belum dipakai)
  beats: [
    { id: 'hook', a: 0, b: 89,
      headline: ['KOK BISA PINTU', 'KULKAS LENGKET!?'],
      sub: ['Dito habis nutup kulkas…', 'ditarik lagi, kok nggak kebuka!?'] },
    { id: 'mekanisme', a: 90, b: 329,
      headline: ['UDARA DINGIN', 'MENYUSUT DI DALAM'],
      sub: ['Udara dingin di dalam menyusut,', 'tekanan di dalam jadi lebih rendah.'] },
    { id: 'analogi', a: 330, b: 569,
      headline: ['SEPERTI KARET HISAP', 'RAKSASA DI PINTU'],
      sub: ['Pintu seperti ditempel', 'karet hisap raksasa.'] },
    { id: 'angka_twist', a: 570, b: 839,
      headline: ['BUKAN MAGNETNYA!', 'TEKANAN UDARA YANG MENAHAN'],
      sub: ['Tekanan luar menahan pintu —', 'setara puluhan kilo!'] },
    { id: 'penutup_cta', a: 840, b: 1079,
      headline: ['TUNGGU 5 DETIK', 'COBA LAGI — KEBUKA!'],
      sub: ['Tunggu 5 detik, tekanannya seimbang,', 'pintunya kebuka lagi.'] },
  ],
};

// =====================================================================
// GANTI DI SINI (2/5) — SHOT PLAN (kamera + mood per beat)
// ---------------------------------------------------------------------
// Mode kamera (V2-PLAN item 5 — tulis modenya di tiap baris):
//   A = story, kamera SELALU bergerak (glide/creep, tidak statis)
//   B = VS explainer, kamera DIAM (dipakai kalau videomu VS, bukan ini)
//   C = explainer satu maskot, zoom saja (in/out bergantian, tanpa geser)
// Template ini Mode A di semua beat: tiap beat punya creep (push-in
// pelan) supaya tidak ada hold beku >= 12 frame (cek frame_qa.py).
//   cam: [pos awal, pos akhir] + look — kamera bergerak dari pos awal
//     ke pos akhir selama beat (smootherstep), lalu cut ke beat berikut.
//   mood: ekspresi Dito di beat itu (12 mood v1.18 — lihat GANTI 3/5).
// =====================================================================
const SHOT_PLAN = [
  { beat: 'hook',        mode: 'A', fov: 45, camA: [-0.4, 1.5, 7.8], camB: [-0.2, 1.45, 7.3], look: [0.3, 1.0, -2.2], mood: 'terkejut' },
  { beat: 'mekanisme',   mode: 'A', fov: 45, camA: [0.3, 1.5, 6.4],  camB: [0.15, 1.45, 6.0], look: [0.55, 1.05, -2.5], mood: 'berpikir' },
  { beat: 'analogi',     mode: 'A', fov: 45, camA: [-0.4, 1.5, 7.6], camB: [0.2, 1.45, 7.1], look: [0.4, 1.05, -2.4], mood: 'senang' },
  { beat: 'angka_twist', mode: 'A', fov: 50, camA: [-0.5, 1.5, 8.2], camB: [0.1, 1.45, 7.8], look: [0.4, 1.0, -1.6], mood: 'bahagia' },
  { beat: 'penutup_cta', mode: 'A', fov: 45, camA: [0, 1.6, 8.2],    camB: [0, 1.55, 7.6],   look: [0.3, 1.0, -2.2], mood: 'bahagia' },
];

// =====================================================================
// GANTI DI SINI (3/5) — KARAKTER
// ---------------------------------------------------------------------
// 12 mood v1.18 (dipakai di `mood:` SHOT_PLAN dan di face layer):
//   netral, senang, bahagia, tertawa, marah, sedih, menangis,
//   terkejut, takut, malu, lelah, berpikir
// Kostum: mulai dari CH_COSTUMES lalu ubah warnanya supaya karaktermu
// beda dari demo lain. JANGAN pakai karakter referensi (bean-head,
// soldier, mountain man, stickman topi kuning).
// =====================================================================
const DITO_LOOK = {
  ...CH_COSTUMES.anakLaki,
  outfit: { ...CH_COSTUMES.anakLaki.outfit, type: 'tshirt', color: '#58b848' }, // kaos hijau
  bottom: { ...CH_COSTUMES.anakLaki.bottom, type: 'shorts', color: '#2a4a8a' }, // celana biru
};
const RATNA_LOOK = {
  ...CH_COSTUMES.ibuHijab,
  hat: { ...CH_COSTUMES.ibuHijab.hat, type: 'hijab', color: '#2f9a8a', style: 'pasmina' }, // hijab teal
  outfit: { ...CH_COSTUMES.ibuHijab.outfit, type: 'dress', color: '#e07840' }, // gaun oranye
};

// =====================================================================
// GANTI DI SINI (4/5) — KARTU JUDUL BESAR + CTA
// ---------------------------------------------------------------------
// pop() = kartu judul besar di tengah layar (muncul sebentar di awal
// beat). Ganti teks + frame munculnya. CTA di beat terakhir.
// =====================================================================
const TITLE_CARDS = [
  { a: 8, b: 58, lines: 'DITO vs\nKULKAS', cx: 690, cy: 700, w: 460 },
  { a: 578, b: 628, lines: 'PULUHAN\nKILO!', cx: 540, cy: 700, w: 480 },
  { a: 990, b: 1060, lines: 'SUKA? LIKE &\nFOLLOW\nMELEK ILMU', cx: 540, cy: 700, w: 560 },
];

// =====================================================================
// GANTI DI SINI (5/5) — DUNIA (opsional, kalau topikmu butuh set lain)
// ---------------------------------------------------------------------
// Set dapur: roomShell + kulkas box 3D + meja + tanaman + jam dinding.
// Kalau topikmu di luar ruangan, ganti bagian ini dengan terrain
// (lihat example/mixed2d3d_demo: paddyTerrace / beach / ridge).
// =====================================================================
const GENRE = 'education';
const P = genreOf(GENRE);
const scratch = createCanvas(1080, 1920);
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const ss = (t) => { t = clamp01(t); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

// ---- kamera: creep smootherstep di dalam tiap beat (Mode A) ----------
const CAM = (f) => {
  const i = SHOT_PLAN.findIndex((s, j) => {
    const b = STORY.beats[j]; return f >= b.a && f <= b.b;
  });
  const plan = SHOT_PLAN[Math.max(0, i)], beat = STORY.beats[Math.max(0, i)];
  const t = ss((f - beat.a) / Math.max(1, beat.b - beat.a));
  return { pos: lerp3(plan.camA, plan.camB, t), look: plan.look, fov: plan.fov || 45, roll: 0, shift: 190 };
};
const camPos = (f) => CAM(f).pos;

// ---- kulkas 3D (box + pintu berengsel) --------------------------------
// Badan: kotak terbuka di depan (5 panel). Pintu: Mesh, engsel di tepi
// kiri (x 0.58), yaw 0 = tertutup, yaw -100 = terbuka ke arah kamera.
const FRIDGE = { x0: 0.55, x1: 1.55, y0: 0, y1: 1.95, zBack: -2.95, zFront: -2.30, hinge: [0.58, 0, -2.28] };
const doorAngle = (f) => {
  if (f < 90) { // beat 1: Dito menarik — pintu bergoyang 6 derajat lalu menutup lagi
    if (f >= 55 && f <= 85) return -6 * Math.sin(((f - 55) / 30) * Math.PI);
    return 0;
  }
  if (f < 330) return -100; // beat 2: terbuka (cut ke tampilan dalam)
  if (f < 840) return 0; // beat 3-4: tertutup lagi
  return -100 * ss((f - 840) / 60); // beat 5: terbuka pelan, lalu diam terbuka
};
const doorMesh = (angleDeg) => {
  const m = new Mesh();
  m.box(0.48, 0.975, 0, 0.96, 1.95, 0.07, '#dfe8ee'); // panel pintu
  m.box(0.48, 1.90, 0, 0.96, 0.10, 0.075, '#b8c8d4'); // lis atas
  m.box(0.86, 1.05, 0.055, 0.06, 0.55, 0.05, '#5a6a7a'); // gagang
  m.box(0.22, 1.45, 0.045, 0.14, 0.14, 0.02, '#e8507a'); // magnet tempel (petunjuk twist!)
  m.place({ p: FRIDGE.hinge, yaw: angleDeg });
  return m;
};

// ---- aktor -----------------------------------------------------------
// Dito: jalan masuk (f 5-50), tarik pintu (50-88), tunjuk (120-200),
// berpikir (210-300), presentasi analogi (340-420), tunjuk ke atas
// (580-640), ceria + melambai di penutup (1000-1079).
const dito = buildActor([
  { type: 'walk', a: 5, b: 45, to: [-0.35, 0.2] }, // jalan menyamping (dz kecil) supaya kartu DEPAN yang dipakai, wajah tetap ke kamera
  { type: 'idle', a: 45, b: 1079 },
  { layer: 'arms', type: 'hold', a: 50, b: 88 },
  { layer: 'arms', type: 'point', dir: 'right', a: 120, b: 200 }, // PERANGKAP: sisi layar 'point' mengikuti `facing` aktor — Dito habis jalan ke kanan (facing 1) jadi 'right' = sisi KANAN layar = arah kulkas. Kalau karaktermu jalan ke kiri (facing -1), pakai 'left' untuk menunjuk ke kanan layar. Cek di frame uji!
  { layer: 'arms', type: 'think', a: 210, b: 260 },
  { layer: 'arms', type: 'wave', a: 265, b: 300 }, // lambaian kecil supaya beat tidak beku saat menjelaskan
  { layer: 'arms', type: 'present', a: 340, b: 420 },
  { layer: 'arms', type: 'wave', a: 440, b: 520 }, // jeda presentasi -> lambaian, beat tetap bergerak
  { layer: 'arms', type: 'point', dir: 'up', a: 580, b: 640 },
  { layer: 'arms', type: 'cheer', a: 660, b: 700 }, // antusias soal twist
  { layer: 'arms', type: 'wave', a: 720, b: 780 },
  { layer: 'arms', type: 'cheer', a: 1000, b: 1079 },
  { layer: 'face', face: 'terkejut', a: 55 },
  { layer: 'face', face: 'berpikir', a: 95 },
  { layer: 'face', face: 'senang', a: 340 },
  { layer: 'face', face: 'terkejut', a: 575 },
  { layer: 'face', face: 'bahagia', a: 640 },
  { layer: 'face', face: 'tertawa', a: 1000 },
], { start: [-1.9, 0, 0.6], yaw: 180, mood: 'netral', camPos });
// Ratna: masuk dari kanan di beat 4 (575-620, entrance dari tepi kanan),
// lalu diam di samping kulkas (x 1.85 — di kanan kulkas, tidak menutupi pintu).
const ratna = buildActor([
  { type: 'walk', a: 575, b: 620, to: [1.85, -1.6] },
  { type: 'idle', a: 620, b: 1079 },
  { layer: 'arms', type: 'point', dir: 'right', a: 650, b: 720 }, // Ratna habis jalan ke kiri (facing -1) jadi 'right' = sisi KIRI layar = arah kulkas (kebalikan Dito — lihat catatan di atas)
  { layer: 'arms', type: 'present', a: 730, b: 770 },
  { layer: 'arms', type: 'wave', a: 775, b: 835 },
  { layer: 'arms', type: 'wave', a: 1000, b: 1079 },
  { layer: 'face', face: 'senang', a: 640 },
  { layer: 'face', face: 'bahagia', a: 900 },
], { start: [2.6, 0, -1.4], yaw: 180, mood: 'netral', camPos });

export const TIMELINES = { dito, ratna };

// ---- HUD: pill judul + panel headline per beat + watermark (kosong) ---
const HUD = {
  ep: STORY.ep, title: STORY.title, watermark: null,
  colors: hudColors(GENRE),
  headlines: STORY.beats.map((b, i) => ({
    a: b.a, b: b.b, lines: b.headline,
    colors: i % 2 ? ['#ffffff', '#7ddbff', '#ffffff', '#7ddbff'] : ['#ffffff', '#ffd23a', '#ffffff', '#ffd23a'],
  })),
};

// ---- subtitle di pita teks y 1250-1420 (maks 2 baris) -----------------
const subtitle = (g, lines) => {
  g.save(); g.font = '700 40px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach((line, i) => {
    const w = Math.min(960, g.measureText(line).width + 56), y = lines.length === 1 ? 1335 : 1290 + i * 82;
    g.fillStyle = 'rgba(10,10,30,.78)'; g.beginPath(); g.roundRect((1080 - w) / 2, y - 40, w, 80, 24); g.fill();
    g.fillStyle = '#fff'; g.fillText(line, 540, y + 2);
  });
  g.restore();
};

// ---- overlay diagram: termometer (beat 2, suhu 25 -> 4 C) -------------
const thermo = (g, v, f) => {
  const a = v.to2([1.78, 1.75, -2.30]); if (!a) return;
  // panel dijaga di dalam area aman (tepi kanan <= 976, bawah <= 1230)
  const x = Math.min(a[0] + 30, 840), y0 = a[1] - 30, h = 220, w = 46;
  const k = ss((f - 90) / 240), temp = Math.round(25 - 21 * k);
  g.save();
  g.fillStyle = 'rgba(10,10,30,.78)'; g.beginPath(); g.roundRect(x - 20, y0 - 70, w + 110, h + 110, 22); g.fill();
  g.fillStyle = '#22344a'; g.beginPath(); g.roundRect(x, y0, w, h, 20); g.fill();
  g.fillStyle = '#2f9ad8'; const fh = h * k;
  g.beginPath(); g.roundRect(x + 5, y0 + h - fh - 5, w - 10, Math.max(8, fh), 16); g.fill();
  g.fillStyle = '#fff'; g.font = '700 34px Arial'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.fillText('25°C', x + w + 8, y0 + 16); g.fillText('4°C', x + w + 8, y0 + h - 16);
  g.font = '900 40px Arial'; g.fillText(temp + '°C', x - 8, y0 - 38);
  g.restore();
};

// ---- overlay diagram: karet hisap (beat 3, dijangkar ke pintu) --------
const suctionCup = (g, v, f) => {
  const c = v.to2([1.05, 1.2, -2.24]); if (!c) return;
  const [cx, cy] = c, r = 118, pulse = 1 + 0.05 * Math.sin(f * 0.12);
  g.save(); g.lineCap = 'round';
  // 4 panah menekan ke dalam — BERGERAK (slide) supaya beat tidak beku
  const slide = 14 * Math.sin(f * 0.18);
  [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([dx, dy]) => {
    const x0 = cx + dx * (r + 78 + slide), y0 = cy + dy * (r + 78 + slide), x1 = cx + dx * (r + 16), y1 = cy + dy * (r + 16);
    g.strokeStyle = '#ffd23a'; g.lineWidth = 10;
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    const ang = Math.atan2(dy, dx);
    g.fillStyle = '#ffd23a'; g.beginPath();
    g.moveTo(x1 + Math.cos(ang) * 22, y1 + Math.sin(ang) * 22);
    g.lineTo(x1 + Math.cos(ang + 2.5) * 20, y1 + Math.sin(ang + 2.5) * 20);
    g.lineTo(x1 + Math.cos(ang - 2.5) * 20, y1 + Math.sin(ang - 2.5) * 20);
    g.closePath(); g.fill();
  });
  // mangkuk karet hisap + gagang
  g.strokeStyle = '#e8507a'; g.lineWidth = 12;
  g.beginPath(); g.arc(cx, cy, r * pulse, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 7; g.beginPath(); g.arc(cx, cy, r * 0.55, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = '#5a6a7a'; g.lineWidth = 14;
  g.beginPath(); g.moveTo(cx, cy - r); g.lineTo(cx, cy - r - 74); g.stroke();
  g.fillStyle = '#5a6a7a'; g.beginPath(); g.arc(cx, cy - r - 82, 14, 0, Math.PI * 2); g.fill();
  g.restore();
};

// ---- overlay diagram: panah tekanan (beat 4, pintu tertutup) -----------
// Panah-panah kuning menekan pintu dari luar — BERGERAK (slide) supaya
// beat tidak beku saat kedua karakter diam. Sekaligus visual twist:
// yang menahan pintu adalah tekanan udara luar, bukan magnet.
const pressureArrows = (g, v, f) => {
  const c = v.to2([1.05, 1.2, -2.24]); if (!c) return;
  const [cx, cy] = c, slide = 16 * Math.sin(f * 0.16);
  g.save(); g.lineCap = 'round';
  // Panah datang dari KIRI (ruang kosong antara Dito dan kulkas) — JANGAN
  // dari kanan, karena Ratna berdiri di kanan pintu dan panah akan
  // menutupi wajahnya (cacat §7 LOOK-MATCH-NOTES).
  [-90, 0, 90].forEach((dy) => {
    const x0 = cx - 190 - slide, y0 = cy + dy, x1 = cx - 110, y1 = cy + dy;
    g.strokeStyle = '#ffd23a'; g.lineWidth = 10;
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    g.fillStyle = '#ffd23a'; g.beginPath();
    g.moveTo(x1 + 22, y1); g.lineTo(x1 - 2, y1 - 13); g.lineTo(x1 - 2, y1 + 13);
    g.closePath(); g.fill();
  });
  g.restore();
};

const flat0 = () => 0;
// Napas idle: kartu karakter naik-turun ~5 px terus-menerus (sin, bukan
// per-beat supaya tidak ada lompatan). Ini yang menggerakkan piksel saat
// karakter diam — tanpa ini, `frame_qa.py` melaporkan frozen span walau
// kamera sudah creep (creep pelan = geseran sub-piksel di skala 180x320).
// dy hanya menggeser KARTU (bayangan tetap di tanah). Fase beda per
// karakter (seed) supaya mereka tidak bernapas serempak.
const breathe = (f, phase = 0) => 0.008 * Math.sin(f * 0.16 + phase);
const put2d = (S, f, tl, base, hFn, scale) => { const r = personGround(f, tl, base, hFn, scale); S.sprite(r.img, r.p, r.s, { dy: breathe(f, base.seed || 0) }); };
const beatAt = (f) => STORY.beats.find((b) => f >= b.a && f <= b.b) || STORY.beats[0];

export const renderFrame = (g, f) => {
  const beat = beatAt(f), v = new View(CAM(f)), S = new Stage(v, g);
  roomShell(v, g, TH.bright);
  // perabot dapur (dressing — tidak kosong melompong)
  S.mesh(thing3d('plant', {}, [3.6, 0, -3.5], 1.0));
  table(S, -2.8, -2.2, TH.bright); // meja (helper box, bukan prop)
  S.mesh(thing3d('mug', {}, [-2.8, 0.8, -2.2], 0.5));
  S.mesh(thing3d('plate', {}, [-2.3, 0.8, -2.2], 0.5));
  // ---- kulkas: badan (5 panel, depan terbuka) + isi + pintu --------
  const F = FRIDGE;
  S.box(F.x0, F.y0, F.zBack, F.x1, F.y1, F.zBack + 0.07, '#8fa8b8'); // belakang
  S.box(F.x0, F.y0, F.zBack, F.x0 + 0.07, F.y1, F.zFront, '#b8c8d4'); // kiri
  S.box(F.x1 - 0.07, F.y0, F.zBack, F.x1, F.y1, F.zFront, '#a8bcc8'); // kanan
  S.box(F.x0, F.y1 - 0.07, F.zBack, F.x1, F.y1, F.zFront, '#c8d8e4'); // atas
  S.box(F.x0, F.y0, F.zBack, F.x1, F.y0 + 0.07, F.zFront, '#9ab0c0'); // bawah
  S.box(F.x0 + 0.07, F.y0 + 0.07, F.zBack + 0.07, F.x1 - 0.07, F.y1 - 0.07, F.zBack + 0.11, '#2a4a6a'); // dalam (gelap dingin)
  S.box(F.x0 + 0.07, 0.70, F.zBack + 0.11, F.x1 - 0.07, 0.74, F.zFront - 0.05, '#d8e4ee'); // rak 1
  S.box(F.x0 + 0.07, 1.25, F.zBack + 0.11, F.x1 - 0.07, 1.29, F.zFront - 0.05, '#d8e4ee'); // rak 2
  S.mesh(thing3d('bottle', { color: '#3f9a6a' }, [0.85, 0.74, -2.6], 0.6));
  S.mesh(thing3d('apple', {}, [1.25, 0.74, -2.6], 0.4));
  S.mesh(thing3d('mug', { color: '#e8b92c' }, [1.05, 1.29, -2.6], 0.5));
  S.mesh(doorMesh(doorAngle(f))); // pintu berengsel (di depan isi)
  // ---- karakter ------------------------------------------------------
  put2d(S, f, dito, { look: DITO_LOOK, seed: 31, tag: 'dito' }, flat0, 1);
  if (f >= 575) put2d(S, f, ratna, { look: RATNA_LOOK, seed: 32, tag: 'ratna' }, flat0, 1);
  // ---- uap dingin: DI DEPAN bukaan pintu (bukan di atas rak — supaya
  // terbaca sebagai udara yang tumpah keluar, bukan benda di dalam) ---
  if ((f >= 90 && f <= 329) || f >= 900) {
    const t0 = f >= 900 ? 900 : 90, span = f >= 900 ? 180 : 240;
    for (let i = 0; i < 3; i++) {
      // udara dingin TURUN (fisikanya begitu) — dari atas bukaan ke bawah,
      // plus goyangan horizontal supaya uapnya terus bergerak di tiap frame
      const y = 1.45 - 0.55 * ss((f - t0) / span) + 0.12 * Math.sin((f - t0) * 0.06 + i * 2.1);
      const x = 0.70 + i * 0.35 + 0.08 * Math.sin((f - t0) * 0.04 + i * 1.7);
      S.mesh(thing3d('cloud', { color: '#bfe0ff' }, [x, y, -2.02], 0.26));
    }
  }
  S.flush();
  // ---- overlay diagram (di atas dunia, di bawah HUD) -----------------
  if (beat.id === 'mekanisme') thermo(g, v, f);
  if (beat.id === 'analogi') suctionCup(g, v, f);
  if (beat.id === 'angka_twist') pressureArrows(g, v, f);
  // ---- kartu judul besar ---------------------------------------------
  for (const card of TITLE_CARDS) {
    if (f >= card.a && f <= card.b) {
      pop(g, text(card.lines, { ...titleOpts(GENRE), size: 130 }), card.cx, card.cy, card.w, f, card.a, card.b);
    }
  }
  applyGenre(g, f, GENRE, { scratch });
  drawHud(g, f, HUD);
  subtitle(g, beat.sub);
};
