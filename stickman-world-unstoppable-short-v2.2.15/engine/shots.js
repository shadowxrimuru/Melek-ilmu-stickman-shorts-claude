// Named film shots (v1.10): framing presets on top of engine/camera.js.
// A shot = FRAMING (where the camera sits vs the subject) + MOVE (how it travels).
// This names the combinations the two example videos prove work; it does not
// replace Cam / shotMove / povCam / tppCam / fppCam — it calls them.
//   - 3D shots: shotCam(id, target, o) -> { pos, look, fov, roll }; shotKeys(id, target, f0, f1, o) -> keys.
//   - overShoulder / backView / pov: pass a character state { pos, yaw, height, moving, phase } as target.
//   - windowFrame: a screen-space composition, not a 3D camera — shotCam returns null (see references/camera-shots.md).
import { Cam, camMove, tppCam, fppCam, MOVES } from './camera.js';

const RAD = Math.PI / 180;
const fwdOf = (yaw) => [Math.sin(yaw * RAD), 0, -Math.cos(yaw * RAD)];

/** SHOTS[id]: { name, when, emotion, dist (m), fov (deg), height (m), move (MOVES name), framing }.
 *  dist = camera-to-subject distance; height = camera height above the ground.
 *  lookY = where the camera aims on the subject (1.1 chest, 1.45 head, 0.9 waist). */
export const SHOTS = {
  establishing: { name: 'Establishing', when: 'Shot pertama sebuah tempat: penonton harus tahu DI MANA cerita terjadi sebelum tahu SIAPA yang ada di sana.', emotion: 'Orientasi, tenang, luas.', dist: 12, fov: 48, height: 3.5, lookY: 0.5, move: 'craneDown', framing: 'Seluruh tempat masuk frame: jalan, deret rumah, langit. Subjek kecil (di bawah 15% tinggi frame).' },
  aerial: { name: 'Aerial / drone', when: 'Menurun dari langit ke tempat cerita (opening), atau naik meninggalkan tempat (penutup).', emotion: 'Megah, lalu intim saat mendarat.', dist: 10, fov: 50, height: 9, lookY: 0, move: 'craneDown', framing: 'Kamera tinggi, menatap ke bawah ~35 derajat; jalan dan atap membentuk garis pandu ke subjek.' },
  wide: { name: 'Wide shot', when: 'Menunjukkan subjek BESERTA dunianya: berjalan di jalan, berdiri di depan rumah.', emotion: 'Konteks, jarak, kesepian atau kebersamaan.', dist: 5, fov: 42, height: 1.6, lookY: 0.9, move: 'truckRight', framing: 'Subjek penuh dari kepala sampai kaki, ruang kosong di sekelilingnya ikut bercerita.' },
  medium: { name: 'Medium shot', when: 'Shot kerja sehari-hari: bicara, duduk, bekerja. Sebagian besar video memakai ini.', emotion: 'Netral, jelas, aman.', dist: 2.7, fov: 38, height: 1.5, lookY: 1.1, move: 'pushIn', framing: 'Subjek dari pinggang ke atas; wajah terbaca, tangan dan properti ikut masuk frame.' },
  closeUp: { name: 'Close-up', when: 'Emosi harus terbaca: takut, sedih, sadar, bertekad. Reaksi terhadap suara atau kabar.', emotion: 'Intim, tegang, jujur.', dist: 2.2, fov: 32, height: 1.55, lookY: 1.45, move: 'pushIn', framing: 'Kepala dan bahu memenuhi frame; latar blur oleh kedekatan, bukan oleh lensa.' },
  extremeCloseUp: { name: 'Extreme close-up', when: 'Satu detail yang tidak boleh terlewat: mata, keringat, tangan gemetar, benda kecil.', emotion: 'Sesak, fokus total, klimaks kecil.', dist: 1.3, fov: 28, height: 1.5, lookY: 1.5, move: 'pushIn', framing: 'Hanya wajah (atau hanya benda) — sisanya keluar frame. Tahan 1-2 detik saja.' },
  overShoulder: { name: 'Over-the-shoulder', when: 'Tokoh menatap sesuatu: kebun gelap, pintu, orang lain. Penonton melihat APA yang ia lihat, DARI sisinya.', emotion: 'Ikut mengintip, ikut takut, ikut penasaran.', dist: 2.8, fov: 42, height: 1.05, lookY: 0.78, move: 'tpp', framing: 'Punggung + bahu tokoh di tepi bawah frame (sepertiga), yang ditatapnya di dua pertiga sisanya.' },
  pov: { name: 'POV (first-person)', when: 'Ketakutan, penemuan, kejutan: "apa yang dilihat tokoh". Pendek saja (2-5 detik).', emotion: '"Aku di sana" — paling menakutkan, paling langsung.', dist: 0, fov: 56, height: 0.93, lookY: 0, move: 'fpp', framing: 'Tidak ada tubuh tokoh; hanya pandangannya + tangan bila perlu (chFppHands).' },
  backView: { name: 'Back view (tampak belakang)', when: 'Tokoh menatap sesuatu yang jauh/besar; penonton berdiri DI BELAKANGNYA, bukan di depannya.', emotion: 'Merenung, sendirian, menghadap sesuatu yang lebih besar darinya.', dist: 4.5, fov: 40, height: 1.15, lookY: 0.78, move: 'tpp', framing: 'Tokoh utuh dari belakang di tengah bawah frame; yang ditatapnya mengisi latar.' },
  shotReverse: { name: 'Shot / reverse-shot', when: 'Dialog dua orang: kamera A di belakang bahu B, kamera B di belakang bahu A, bergantian tiap giliran bicara.', emotion: 'Percakapan hidup; penonton ikut "duduk" di antara mereka.', dist: 2.7, fov: 38, height: 1.5, lookY: 1.1, move: 'cut', framing: 'Dua medium shot berlawanan arah; JAGA garis 180 derajat: jangan melompati garis imajiner di antara kedua tokoh.' },
  tracking: { name: 'Tracking / follow', when: 'Mengikuti tokoh yang bergerak: berjalan, berlari, dikejar. Kamera bergerak BERSAMA subjek.', emotion: 'Perjalanan, urgensi, kebersamaan.', dist: 3.5, fov: 40, height: 1.5, lookY: 1.1, move: 'follow', framing: 'Subjek tetap di titik yang sama dalam frame sementara dunia bergerak di belakangnya.' },
  slowPushIn: { name: 'Slow push-in', when: 'Ketegangan yang dibangun pelan: sesuatu akan terjadi, kamera mendekat tanpa henti.', emotion: 'Mencekam, tidak bisa kabur, klimaks yang merayap.', dist: 3.5, fov: 34, height: 1.55, lookY: 1.45, move: 'zoomIn', framing: 'Mulai medium, berakhir close-up; gerakan lambat (seluruh shot), tanpa goyangan.' },
  windowFrame: { name: 'Frame-dalam-frame (jendela)', when: 'Klimaks yang harus terasa "mengintip": wajah di balik kaca, orang di dalam vs di luar.', emotion: 'Terjebak, diawasi, rahasia yang ketahuan.', dist: 0, fov: 0, height: 0, lookY: 0, move: 'screen', framing: 'KOMPOSISI layar, bukan kamera 3D: bingkai jendela membingkai wajah; kaca memisahkan dua dunia.' },
};

/** Camera state for a framing: { pos, look, fov, roll }.
 *  target = [x, y, z] (kaki subjek) untuk shot 3D; untuk overShoulder/backView/pov,
 *  target = state karakter { pos, yaw, height, moving, phase }.
 *  o: { yaw (arah hadap subjek, derajat; 180 = menghadap kamera di +z), dist, fov, height, side, lookY }. */
export const shotCam = (id, target, o = {}) => {
  const P = SHOTS[id];
  if (!P) throw new Error(`shotCam: shot '${id}' tidak ada — pilih dari: ${Object.keys(SHOTS).join(', ')}`);
  if (P.move === 'screen') return null; // windowFrame: komposisi layar, bukan kamera 3D
  if (P.move === 'tpp' || P.move === 'fpp') {
    const st = target;
    if (!st || !st.pos) throw new Error(`shotCam('${id}'): butuh state karakter { pos, yaw, height, moving, phase }`);
    return P.move === 'tpp'
      ? tppCam(st, { dist: o.dist ?? P.dist, height: o.height ?? 1.05, side: o.side ?? 0.35, lookAhead: o.lookAhead ?? 3.2, fov: o.fov ?? P.fov })
      : fppCam(st, { fov: o.fov ?? P.fov, pitch: o.pitch ?? 0, headYaw: o.headYaw ?? 0 });
  }
  const t = target, yaw = o.yaw ?? 180, f = fwdOf(yaw), dist = o.dist ?? P.dist, h = o.height ?? P.height, lookY = o.lookY ?? P.lookY;
  const pos = [t[0] + f[0] * dist, h, t[2] + f[2] * dist]; // camera on the side the subject FACES (yaw 180 = facing +Z = camera at +Z, sees the face)
  if (id === 'aerial') { pos[1] = h; pos[2] = t[2] + dist * 0.9; } // ~38° down-pitch, not a top-down view
  return { pos, look: [t[0], lookY, t[2]], fov: o.fov ?? P.fov, roll: o.roll ?? 0 };
};

/** Cam keys untuk satu shot penuh: hold 8 frame, lalu move, lalu hold sampai f1.
 *  o: { move (nama MOVES), moveOpts, to (tujuan follow), yaw, dist, fov, height }.
 *  Untuk overShoulder/backView/pov/windowFrame kembalikan null — pakai povKeys (camera.js) atau komposisi layar. */
export const shotKeys = (id, target, f0, f1, o = {}) => {
  const P = SHOTS[id];
  if (!P) throw new Error(`shotKeys: shot '${id}' tidak ada — pilih dari: ${Object.keys(SHOTS).join(', ')}`);
  if (P.move === 'tpp' || P.move === 'fpp' || P.move === 'screen' || P.move === 'cut') return null;
  const start = shotCam(id, target, o), c = Cam.start(start, f0), n = Math.max(6, f1 - f0 - 16);
  c.hold(8);
  const mv = o.move || P.move, mo = o.moveOpts || {};
  if (mv === 'follow') { const to = o.to || target; c.follow(n, [to[0], o.lookY ?? P.lookY, to[2]]); } // 'to' is feet [x,0,z]; follow needs the look point (feet + lookY), else the camera drops by lookY
  else if (mv === 'craneDown') c.craneDown(n, { m: mo.m ?? 3, back: mo.back ?? 0 });
  else if (mv === 'craneUp') c.craneUp(n, { m: mo.m ?? 2.2, back: mo.back ?? 0.8 });
  else if (mv === 'zoomIn') c.zoomIn(n, mo.to ? { to: mo.to } : { by: mo.by ?? (id === 'slowPushIn' ? 0.6 : 0.7) });
  else if (mv === 'zoomOut') c.zoomOut(n, mo.to ? { to: mo.to } : { by: mo.by ?? 1.4 });
  else if (mv === 'dollyIn') c.dollyIn(n, { m: mo.m ?? 2 });
  else if (mv === 'dollyOut') c.dollyOut(n, { m: mo.m ?? 2.4 });
  else if (MOVES[mv]) MOVES[mv](c, n);
  c.hold(Math.max(1, f1 - c.end()));
  return c.keys();
};

/** Evaluasi keys pada frame f (camMove dari camera.js). */
export const shotAt = (keys, f, o = {}) => camMove(keys, f, o);
