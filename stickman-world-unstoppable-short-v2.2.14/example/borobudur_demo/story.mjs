// Demo Borobudur: "Candi Borobudur" — Dito mengunjungi Candi Borobudur.
// 930 frame @ 30 fps = 31 detik, 1080x1920, Mode A (story), SIANG hari
// (pagi cerah: langit biru, bukit hijau + kabut tipis, jalan tanah).
// Karakter: Dito (CH_COSTUMES.anakLaki) TANPA topi/item kepala apa pun.
// Candi: prop 'candi' (BOROBUDUR-NOTES.md) — dipakai apa adanya, tidak diubah.
// Render:
//   node fallback/render_segments.mjs example/borobudur_demo/story.mjs out/borobudur_demo --blur 2
// Grade akhir diterapkan SENTRAL oleh fallback/render_segments.mjs (r3d.mjs
// GRADE) — story ini TIDAK memanggil grade() sendiri supaya tidak double-grade.
// Kamera: camFromKeys di semua shot (creep push-in selalu jalan) supaya
// tidak ada frozen span. Keputusan diskrit (shot, subtitle) memakai fr
// (frame integer) seperti demo look — sub-frame blur di batas cut tidak
// boleh jadi ghost (dua Dito / dua subtitle menumpuk).
import { View, Stage, skyGrad, personGround, thing3d, glow } from '../../fallback/kit.mjs';
import { buildActor, actorSpec } from '../../engine/actions.js';
import { CH_COSTUMES } from '../../engine/chars.js';
import { camFromKeys } from '../../engine/motion.js';
import { drawHud } from '../../engine/hud.js';

export const TOTAL = 930, FPS = 30, SHOTS = [
  { id: 'jalan', a: 0, b: 185 },
  { id: 'takjub', a: 186, b: 371 },
  { id: 'teras', a: 372, b: 557 },
  { id: 'stupa', a: 558, b: 743 },
  { id: 'megah', a: 744, b: 929 },
];

const flatGround = (v, g, col) => v.quad(g, [-18, 0, 22], [18, 0, 22], [18, 0, -14], [-18, 0, -14], col, { ink: false });
const path = (v, g) => v.quad(g, [-0.9, 0.01, 12], [0.9, 0.01, 12], [0.9, 0.01, -1.0], [-0.9, 0.01, -1.0], '#c2a06a', { ink: false });
const put2d = (S, f, tl, base, hFn, scale, o = {}) => { const r = personGround(f, tl, base, hFn, scale); S.sprite(r.img, r.p, r.s, o); };
// Napas idle (pola demo look/starter): kartu karakter naik-turun terus-
// menerus via sprite dy — bayangan tetap di tanah. Creep kamera saja TIDAK
// cukup: geseran sub-piksel tidak terdeteksi frame_qa pada 180x320.
// Dua sinus (run 2: satu sinus 0,009 masih menyisakan 2 span): sinus lambat
// 0,007 @0,12 rad/f + sinus cepat 0,004 @0,31 rad/f — kecepatan napas
// nyaris tidak pernah nol, jadi MAD tidak jatuh di titik balik napas.
// Amplitudo total maks 0,011 (~10 px @1080): masih goyangan napas, bukan
// lompat; komponen cepat ±4 px terlalu kecil untuk terbaca gemetar.
const breath = (f, seed) => 0.007 * Math.sin(f * 0.12 + seed * 1.7) + 0.004 * Math.sin(f * 0.31 + seed * 2.3);
const flat0 = () => 0;

// ---- Dito: jalan mendekati (0-185) -> diam menengadah (186-371) ->
// jalan menyusuri teras (372-557) -> diam menunjuk stupa (558-743) ->
// jalan ke tengah depan lalu melambai (744-929)
const dito = buildActor([
  { type: 'walk', a: 0, b: 185, to: [0, 4.0] },
  { type: 'idle', a: 186, b: 371 },
  { layer: 'head', type: 'look', dir: 'up', a: 196, b: 371 },
  { layer: 'arms', type: 'point', dir: 'up', a: 200, b: 370 },
  { layer: 'face', face: 'terkejut', a: 200 },
  { type: 'walk', a: 372, b: 557, to: [2.6, 0.6] },
  { layer: 'face', face: 'bahagia', a: 372 },
  { type: 'idle', a: 558, b: 743 },
  { layer: 'head', type: 'look', dir: 'up', a: 562, b: 743 },
  { layer: 'arms', type: 'point', dir: 'up', a: 566, b: 740 },
  { layer: 'face', face: 'terkejut', a: 570 },
  { type: 'walk', a: 744, b: 820, to: [0, 2.5] },
  { type: 'idle', a: 821, b: 929 },
  { layer: 'arms', type: 'wave', both: true, a: 824, b: 929 },
  { layer: 'face', face: 'bahagia', a: 744 },
], { start: [0, 0, 7.5], yaw: 180, mood: 'senang', camPos: (f) => camFor(f).pos });

// ---- kamera per shot (camFromKeys: glide + creep push-in di setiap shot)
// Geometri dihitung supaya kaki Dito selalu di dalam frame bawah dan
// candi (alas 8 m, tinggi ~7 m di z=-6) terbaca utuh dari tiap sudut.
const KEYS_A = [{ f: 0, pos: [0.6, 1.8, 13.5], look: [0, 1.3, -1], fov: 44 }, { f: 185, pos: [0.4, 1.7, 12.0], look: [0, 1.4, -2], fov: 44 }];
const KEYS_B = [{ f: 186, pos: [0, 1.9, 13.5], look: [0, 2.6, -3], fov: 40 }, { f: 371, pos: [0, 1.8, 12.5], look: [0, 2.8, -3], fov: 40 }];
const KEYS_C = [{ f: 372, pos: [-1.8, 1.3, 10.5], look: [-0.5, 1.9, 0.5], fov: 38 }, { f: 557, pos: [1.6, 1.25, 9.8], look: [2.0, 1.9, 0], fov: 38 }];
const KEYS_D = [{ f: 558, pos: [2.0, 1.5, 11.5], look: [1.2, 3.0, -4], fov: 40 }, { f: 743, pos: [1.8, 1.45, 10.8], look: [1.2, 3.2, -4], fov: 40 }];
const KEYS_E = [{ f: 744, pos: [0, 3.0, 17], look: [0, 3.0, -6], fov: 44 }, { f: 929, pos: [0, 2.7, 15], look: [0, 3.0, -6], fov: 44 }];
const camFor = (f) => {
  const K = f < 186 ? KEYS_A : f < 372 ? KEYS_B : f < 558 ? KEYS_C : f < 744 ? KEYS_D : KEYS_E;
  const c = camFromKeys(K, f, { creep: 0.0022 });
  return { ...c, shift: 190 };
};

const SUBS = [
  [0, 'Candi ini berdiri 1.200 tahun — tanpa semen.'],
  [186, 'Bayangkan: 160.000 batu andesit disusun tangan.'],
  [372, 'Lima teras persegi, tiga teras melingkar.'],
  [558, 'Tiap stupa lonceng menyimpan arca Buddha.'],
  [744, 'Borobudur — warisan dunia dari abad ke-9.'],
];
const subAt = (f) => { let cur = SUBS[0]; for (const s of SUBS) if (f >= s[0]) cur = s; return cur[1]; };

const HUD = { ep: 202, title: 'Candi Borobudur', watermark: null, headlines: [], chips: [] };

const subtitle = (g, text) => {
  g.save(); g.font = '700 42px Arial'; const w = Math.min(980, g.measureText(text).width + 64);
  g.fillStyle = 'rgba(64,52,66,.85)'; g.beginPath(); g.roundRect((1080 - w) / 2, 1560, w, 84, 24); g.fill();
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 540, 1604); g.restore();
};

// Pohon di sisi jalan (di luar jalur x -1,5..1,5 dan di luar alas candi)
const TREES = [
  [-4.5, 6, 1.0], [4.8, 5, 0.9], [-5.5, 1, 1.1], [5.2, 0.5, 0.85],
  [-4.0, -3.5, 1.0], [5.0, -3.0, 0.95], [-6.5, 9, 1.2], [6.5, 8.5, 1.1],
  [-3.5, 11, 0.9], [3.8, 10.5, 1.0],
];

export const TIMELINES = { dito };

export const renderFrame = (g, f) => {
  const fr = Math.round(f);
  const shot = fr < 186 ? 'A' : fr < 372 ? 'B' : fr < 558 ? 'C' : fr < 744 ? 'D' : 'E';
  const cam = camFor(fr), v = new View(cam), S = new Stage(v, g);
  // langit pagi cerah: biru di atas, hampir putih di horizon
  skyGrad(g, '#6fb7ec', '#dceefb');
  // awan melayang pelan (pakai f pecahan: gerak kontinu, anti-frozen)
  S.mesh(thing3d('cloud', {}, [-4 + f * 0.002, 8.5, -12], 1.6));
  S.mesh(thing3d('cloud', {}, [3.5 + f * 0.0015, 10.5, -13], 1.2));
  S.mesh(thing3d('cloud', {}, [7 - f * 0.001, 7.5, -9], 1.0));
  // bukit hijau di belakang candi (tanpa salju: snowH 99; puncak <=2,8 m
  // supaya tetap hijau — colFn ridge mengubah h>2,6 jadi batu gundul)
  S.mesh(thing3d('ridge', { peaks: [[-13, 2.5, 3], [-7, 2.5, 2.5], [0, 2.8, 2.5], [7, 2.5, 2.5], [13, 2.5, 3]], snowH: 99, w: 40 }, [0, 0, -13], 1));
  flatGround(v, g, '#69a844');
  path(v, g);
  for (const [tx, tz, ts] of TREES) S.mesh(thing3d('tree', { color: '#4f9a3a' }, [tx, 0, tz], ts));
  // Candi Borobudur: tangga menghadap +Z (ke kamera/jalan)
  S.mesh(thing3d('candi', { detail: 'high', moss: true }, [0, 0, -6], 1));
  put2d(S, f, dito, { look: CH_COSTUMES.anakLaki, seed: 31, tag: 'dito' }, flat0, 1, { dy: breath(f, 31) });
  S.flush();
  // silau matahari pagi dari kiri atas (halus, siang tetap terang)
  const sunScr = v.to2([-7, 9, -12]);
  if (sunScr) glow(g, sunScr[0], sunScr[1], 300, '#fff3c0', 0.22);
  drawHud(g, f, HUD);
  subtitle(g, subAt(fr));
};
