// Look v2 demo: "Pulang di Bawah Bulan" — cerita + karakter KITA sendiri.
// Dito (anak laki-laki) pulang saat senja; lampu jalan padam, bulan muncul,
// ia berjalan pulang diterangi bulan; Nenek menyambut di pintu rumah.
// 930 frame @ 30 fps = 31 detik, 1080x1920. Adegan SENJA/MALAM supaya
// sebanding dengan target referensi malam (REF-MEASURE-NOTES.md).
// Render:
//   node fallback/render_segments.mjs example/look_v2_demo/story.mjs out/look_v2_demo --blur 2
// Look v2 di sini: grade akhir diterapkan SENTRAL oleh
// fallback/render_segments.mjs (r3d.mjs GRADE) — story ini TIDAK memanggil
// grade() sendiri supaya tidak double-grade. Cahaya mesh3d dijinakkan,
// ink diringankan.
// TIDAK ada panel headline navy besar (itu sumber ink di demo lama) —
// hanya pill judul kecil + subtitle terang. Kamera: camFromKeys di semua
// shot (creep push-in selalu jalan) supaya tidak ada frozen span.
import { View, Stage, skyGrad, personGround, thing3d, stars, glow, darkness, sparkle } from '../../fallback/kit.mjs';
import { buildActor, actorSpec } from '../../engine/actions.js';
import { CH_COSTUMES } from '../../engine/chars.js';
import { camFromKeys } from '../../engine/motion.js';
import { drawHud } from '../../engine/hud.js';

export const TOTAL = 930, FPS = 30, SHOTS = [{ id: 'bulan', a: 0, b: 929 }];

const flatGround = (v, g, col) => v.quad(g, [-12, 0, 12], [12, 0, 12], [12, 0, -12], [-12, 0, -12], col, { ink: false });
const road = (v, g) => v.quad(g, [-12, 0.01, 1.4], [12, 0.01, 1.4], [12, 0.01, -0.7], [-12, 0.01, -0.7], '#63545e', { ink: false });
const put2d = (S, f, tl, base, hFn, scale, o = {}) => { const r = personGround(f, tl, base, hFn, scale); S.sprite(r.img, r.p, r.s, o); };
// Napas idle (temuan terverifikasi agen starter, item 7): kartu karakter
// naik-turun ~5 px terus-menerus via sprite dy — bayangan tetap di tanah
// (digambar di titik ground, bukan di kartu). Creep kamera pelan saja TIDAK
// cukup: geseran sub-piksel tidak terdeteksi frame_qa pada skala 180x320.
// Pola ini yang menghilangkan frozen span sampai 0 di demo starter
// (run 1: 8 span, terpanjang 99f → run 3: PASS 0 span).
const breath = (f, seed) => 0.0055 * Math.sin(f * 0.12 + seed * 1.7);
const flat0 = () => 0;

// ---- Dito: jalan (0-239) -> diam takut (240-479) -> jalan (480-719) -> diam (720-929)
const dito = buildActor([
  { type: 'walk', a: 0, b: 239, to: [-0.6, 0.5] },
  { type: 'idle', a: 240, b: 479 },
  { layer: 'head', type: 'look', dir: 'left', a: 300, b: 340 },
  { layer: 'head', type: 'look', dir: 'right', a: 350, b: 390 },
  { layer: 'head', type: 'look', dir: 'up', a: 400, b: 460 },
  { layer: 'face', face: 'takut', a: 285 },
  { layer: 'face', face: 'berpikir', a: 400 },
  { type: 'walk', a: 480, b: 719, to: [1.9, 0.5] },
  { layer: 'face', face: 'bahagia', a: 480 },
  { type: 'idle', a: 720, b: 929 },
  { layer: 'arms', type: 'wave', a: 780, b: 880 },
  { layer: 'face', face: 'bahagia', a: 720 },
], { start: [-3.4, 0, 0.5], yaw: 180, mood: 'senang', camPos: (f) => camFor(f).pos });
// ---- Nenek: di pintu rumah, shot terakhir saja (idle + melambai)
const nenek = buildActor([
  { type: 'idle', a: 720, b: 929 },
  { layer: 'arms', type: 'wave', a: 740, b: 900 },
], { start: [3.4, 0, -0.6], yaw: 180, mood: 'bahagia', camPos: (f) => camFor(f).pos });

// ---- kamera per shot (camFromKeys: glide + creep push-in di setiap hold)
const KEYS_A = [{ f: 0, pos: [0, 1.5, 9.0], look: [-2.0, 1.2, 0], fov: 42 }, { f: 239, pos: [0, 1.4, 7.2], look: [-0.6, 1.2, 0], fov: 42 }];
const KEYS_B = [{ f: 240, pos: [0, 1.3, 6.2], look: [-0.6, 1.45, 0], fov: 40 }, { f: 479, pos: [0, 1.25, 5.4], look: [-0.6, 1.45, 0], fov: 40 }];
const KEYS_C = [{ f: 480, pos: [0, 1.4, 7.6], look: [0.4, 1.0, 0], fov: 38 }, { f: 719, pos: [0, 1.35, 6.3], look: [1.4, 1.0, 0], fov: 38 }];
const KEYS_D = [{ f: 720, pos: [0, 1.3, 7.2], look: [2.5, 1.2, 0], fov: 42 }, { f: 929, pos: [0, 1.25, 6.2], look: [2.5, 1.2, 0], fov: 42 }];
const camFor = (f) => {
  const K = f < 240 ? KEYS_A : f < 480 ? KEYS_B : f < 720 ? KEYS_C : KEYS_D;
  const c = camFromKeys(K, f, { creep: 0.0022 });
  return { ...c, shift: 190 };
};

const SUBS = [
  [0, 'Dito pulang saat senja — lampu jalan berkelip.'],
  [240, 'Lampu padam! Gelap... tapi bulan muncul.'],
  [480, 'Dito berjalan pulang diterangi bulan.'],
  [720, 'Nenek: "Dito! Cepat masuk, nak."'],
];
const subAt = (f) => { let cur = SUBS[0]; for (const s of SUBS) if (f >= s[0]) cur = s; return cur[1]; };

const HUD = { ep: 201, title: 'Pulang di Bawah Bulan', watermark: null, headlines: [], chips: [] };

const subtitle = (g, text) => {
  g.save(); g.font = '700 42px Arial'; const w = Math.min(980, g.measureText(text).width + 64);
  g.fillStyle = 'rgba(64,52,66,.85)'; g.beginPath(); g.roundRect((1080 - w) / 2, 1560, w, 84, 24); g.fill();
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 540, 1604); g.restore();
};
// kedip lampu jalan: terang, lalu berkedip liar menjelang padam (f 200-260)
const lampFlicker = (f) => {
  if (f < 190) return 0.85;
  if (f >= 260) return 0;
  const h = Math.abs(Math.sin(f * 12.9898) * 43758.5453 % 1);
  return h > 0.45 ? 0.85 : 0.12;
};

export const TIMELINES = { dito, nenek };

export const renderFrame = (g, f) => {
  // fr = frame terdekat (integer): SEMUA keputusan diskrit (shot, kamera,
  // lampu nyala/mati, subtitle, darkness) memakai fr, BUKAN f pecahan.
  // Alasan: --blur 2 me-render sub-frame f±0,125; di batas cut (240/480/
  // 720) satu sub-frame masih shot lama dan satu sudah shot baru, jadi
  // rata-ratanya jadi GHOST (dua Dito + dua subtitle menumpuk, ketemu di
  // sheet sbs pasangan ke-3, frame 480). Gerakan kontinu (timeline,
  // bintang, awan, glow) tetap memakai f pecahan supaya motion blur jalan.
  const fr = Math.round(f);
  const shot = fr < 240 ? 'A' : fr < 480 ? 'B' : fr < 720 ? 'C' : 'D';
  const cam = camFor(fr), v = new View(cam), S = new Stage(v, g);
  // langit senja -> malam: jingga di horizon memudar jadi biru malam
  const night = Math.min(1, Math.max(0, (f - 200) / 320));
  const mixH = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) + (parseInt(b.slice(i, i + 2), 16) - parseInt(a.slice(i, i + 2), 16)) * t).toString(16).padStart(2, '0')).join('');
  const top = mixH('#3d3468', '#2a3058', night);
  const bot = mixH('#e08a3a', '#585e88', night);
  skyGrad(g, top, bot);
  stars(g, f, 70, 3, 0.5);
  // bulan + awan yang bergeser membuka bulan di shot B
  S.mesh(thing3d('moon', {}, [1.2, 4.4, -7], 0.85));
  const cloudX = shot === 'A' ? 1.2 : shot === 'B' ? 1.2 + ((fr - 240) / 240) * 2.6 : 3.8;
  S.mesh(thing3d('cloud', { color: '#8a84a0' }, [cloudX, 4.6, -6.5], 1.4));
  S.mesh(thing3d('cloud', { color: '#8a84a0' }, [-2.5 - f * 0.001, 6.4, -7], 1.0));
  flatGround(v, g, '#707f5e');
  road(v, g);
  S.mesh(thing3d('tree', { color: '#5cab44' }, [-3.2, 0, -3.2], 0.9));
  S.mesh(thing3d('tree', { color: '#5cab44' }, [3.2, 0, -4.0], 0.75));
  S.mesh(thing3d('fence', {}, [-1.8, 0, -1.2], 1.0));
  // lampu jalan: menyala di shot A, padam di B ke atas
  const lampOn = shot === 'A';
  S.mesh(thing3d('streetlamp', { on: lampOn }, [-2.2, 0, -1.0], 1.0));
  if (shot === 'D') {
    S.mesh(thing3d('house', { color: '#b89a6a' }, [4.6, 0, -2.6], 1.15));
    S.mesh(thing3d('lantern', { on: true }, [3.9, 0.9, -2.0], 0.9));
  }
  put2d(S, f, dito, { look: CH_COSTUMES.anakLaki, seed: 31, tag: 'dito', talk: shot === 'D' && f >= 780 }, flat0, 1, { dy: breath(f, 31) });
  if (shot === 'D') put2d(S, f, nenek, { look: CH_COSTUMES.nenek, seed: 32, tag: 'nenek', talk: f >= 740 && f < 860 }, flat0, 1, { dy: breath(f, 32) });
  S.flush();
  // cahaya: pool lampu jalan (berkedip lalu mati), cahaya bulan, lentera rumah
  const lampScr = v.to2([-2.52, 2.52, -1.0]);
  if (lampScr && shot === 'A') glow(g, lampScr[0], lampScr[1], 260, '#ffc864', 0.55 * lampFlicker(f));
  const moonScr = v.to2([1.2, 4.4, -7]);
  if (moonScr && shot !== 'A') glow(g, moonScr[0], moonScr[1], 320, '#cfd8ff', 0.28 + 0.14 * night);
  if (shot === 'D') { const lScr = v.to2([3.9, 1.3, -2.0]); if (lScr) glow(g, lScr[0], lScr[1], 220, '#ffb84a', 0.5 + 0.08 * Math.sin(f * 0.3)); }
  // kunang-kunang di shot C (piksel selalu bergerak)
  if (shot === 'C') for (let i = 0; i < 5; i++) {
    const x = 540 + 320 * Math.sin(f * 0.02 + i * 1.7), y = 900 + 260 * Math.sin(f * 0.013 + i * 2.3);
    sparkle(g, x, y, 10 + 4 * Math.sin(f * 0.2 + i), 0.5 + 0.4 * Math.sin(f * 0.15 + i * 3), '#ffe89a');
  }
  // gelapkan malam: overlay tipis + lubang cahaya di bulan (shot B/C)
  if (shot === 'B' || shot === 'C') {
    const holes = moonScr ? [{ x: moonScr[0], y: moonScr[1], r: 420, a: 0.8 }] : [];
    darkness(g, '#0a0e24', 0.28, holes);
  }
  drawHud(g, f, HUD);
  subtitle(g, subAt(fr));
};
