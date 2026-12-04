// Camera-shots demo (31 s, 9 shots): the same night-watch story as example
// video 2, re-staged with OUR OWN characters (polisi watchman, nenek neighbour,
// hijabers wife, polisi doppelganger) in the 3D skill. One shot per idea:
// aerial -> medium -> close-up -> over-the-shoulder -> shot/reverse-shot x2
// -> back view -> window frame -> slow push-in. Every shot is built with
// engine/shots.js (shotCam / shotKeys / shotAt) or povCam (TPP).
// v2.1 (29 Nov 2026): FULL MALAM — semua 9 shot genre horror (langit malam,
// bulan, lampu jalan menyala). v2 punya 3 shot siang/senja (reverseA/B genre
// education = langit biru siang; backview genre drama = langit pink senja)
// karena genreAt membagi cerita jadi malam/siang/senja; Ade minta cerita
// malam jangan ada siang. Perbaikan v2.1: genreAt selalu 'horror', street()
// selalu night=true, HUD + light holes ikut malam, warna properti warung
// digelapkan (jebakan v2: warna properti tidak ikut genre).
// Run: node fallback/render_segments.mjs example/camera_shots_demo/story.mjs out/camera_shots_demo --blur 2
import { View, W, H, Stage, skyGrad, person3d, thing3d, text, pop, stars } from '../../fallback/kit.mjs';
import { buildActor, actorSpec } from '../../engine/actions.js';
import { CH_COSTUMES } from '../../engine/chars.js';
import { shotCam, shotKeys, shotAt } from '../../engine/shots.js';
import { Cam, povCam, tppCam } from '../../engine/camera.js';
import { shotMove } from '../../engine/camera.js';
import { drawHud } from '../../engine/hud.js';
import { genreOf, applyGenre, titleOpts, hudColors } from '../../engine/genres.js';
import { createCanvas } from '@napi-rs/canvas';
export const TOTAL = 930, FPS = 30;
export const SHOTS = [
  { id: 'aerial', a: 0, b: 119 }, { id: 'medium', a: 120, b: 239 },
  { id: 'closeup', a: 240, b: 329 }, { id: 'ots', a: 330, b: 449 },
  { id: 'reverseA', a: 450, b: 524 }, { id: 'reverseB', a: 525, b: 599 },
  { id: 'backview', a: 600, b: 719 }, { id: 'window', a: 720, b: 809 },
  { id: 'windowPush', a: 810, b: 929 },
];
const scratch = createCanvas(1080, 1920);
const clamp01 = (x) => Math.max(0, Math.min(1, x));

// ---- cast (our own characters; NOT the example video's) ---------------------
// 'jaga': watchman at the bench, shots 1-4. 'jagaWarung': the same man at the
// warung (separate timeline so there is no teleport between shots).
const jaga = buildActor([
  { type: 'idle', a: 0, b: 119 },
  { type: 'idle', a: 120, b: 239 },
  { type: 'idle', a: 240, b: 329 },
  { type: 'walk', a: 330, b: 449, to: [0.5, -5.0] },
  { layer: 'head', type: 'look', dir: 'left', a: 40, b: 80 },
  { layer: 'head', type: 'look', dir: 'right', a: 90, b: 115 },
  { layer: 'head', type: 'look', dir: 'left', a: 150, b: 190 },
  { layer: 'head', type: 'look', dir: 'right', a: 200, b: 235 },
  { layer: 'head', type: 'look', dir: 'up', a: 250, b: 290 },
  { layer: 'head', type: 'look', dir: 'left', a: 295, b: 325 },
  { layer: 'face', face: 'nervous', a: 240 },
  { layer: 'face', face: 'shock', a: 300 },
], { start: [1.2, 0, -1], scale: 0.85, yaw: 180 });
const jagaWarung = buildActor([
  { type: 'idle', a: 450, b: 599 },
  { layer: 'arms', type: 'point', dir: 'left', a: 460, b: 520 },
  { layer: 'face', face: 'nervous', a: 450 },
  { layer: 'face', face: 'smile', a: 540 },
], { start: [-1.5, 0, -1], scale: 0.85, yaw: 90 });
const nenek = buildActor([
  { type: 'idle', a: 450, b: 599 },
  { layer: 'arms', type: 'wave', a: 530, b: 580 },
  { layer: 'face', face: 'shock', a: 460 },
  { layer: 'face', face: 'think', a: 540 },
], { start: [1.5, 0, -1], scale: 0.8, yaw: 270 });
const jagaNight = buildActor([
  { type: 'idle', a: 600, b: 719 },
  { layer: 'head', type: 'look', dir: 'down', a: 650, b: 700 },
  { layer: 'face', face: 'nervous', a: 600 },
], { start: [0, 0, -3.5], scale: 0.85, yaw: 0 });
const istri = buildActor([
  { type: 'idle', a: 720, b: 929 },
  { layer: 'arms', type: 'pose', pose: 'scared', a: 800, b: 929 },
  { layer: 'face', face: 'nervous', a: 720 },
  { layer: 'face', face: 'shock', a: 800 },
], { start: [-0.55, 0, -0.7], scale: 0.85, yaw: 0 });
const ganda = buildActor([
  { type: 'idle', a: 720, b: 929 },
  { layer: 'head', type: 'tilt', deg: 8, a: 850, b: 929 },
  { layer: 'face', face: 'smug', a: 850 },
], { start: [0.35, 0, -1.6], scale: 0.9, yaw: 180 });
export const TIMELINES = { jaga, jagaWarung, nenek, jagaNight, istri, ganda };

// ---- cameras (one per shot, all from engine/shots.js / engine/camera.js) ----
const K_AERIAL = shotKeys('aerial', [0, 0, -2], 0, 119);
const K_MEDIUM = shotKeys('medium', [1.2, 0, -1], 120, 239);
// Close-up dilonggarkan dari default (pushIn by 0.7 -> 0.85, lookY 1.45 ->
// 1.35): pushIn default menutup dagu + menghilangkan bahu di AKHIR shot —
// demo ini harus menunjukkan "kepala DAN bahu" sampai akhir. (Default dist
// closeUp sudah 2,2 m di engine/shots.js, sesuai spek doc; yang dilonggarkan
// di sini hanya ujung zoom-nya.)
const K_CLOSE = shotKeys('closeUp', [1.2, 0, -1], 240, 329, { lookY: 1.35, moveOpts: { by: 0.85 } });
// Shot/reverse-shot: target = the SPEAKING actor. Jarak antar-aktor 3 m
// (x -1.5 / +1.5): dengan jarak 1,8 m (x -0.9 / +0.9, versi awal demo ini)
// kepala lawan bicara masuk frame sebagai gumpalan besar tak terbaca di tepi
// — kamera shotReverse berdiri 2,7 m dari pembicara, jadi lawan yang hanya
// ~0,9 m dari kamera memenuhi sudut pandang meski pusatnya di luar frame.
// Pada 3 m, lawan jatuh DI BELAKANG bidang kamera dan keluar frame (medium
// bersih); aturan garis 180 derajat tetap terjaga karena kedua kamera tetap
// di sisi -Z dari garis A-B (yaw 80 / 280).
const K_REVA = shotMove(shotCam('shotReverse', [-1.5, 0, -1], { yaw: 80 }), 450, 524, 'pushIn');
const K_REVB = shotMove(shotCam('shotReverse', [1.5, 0, -1], { yaw: 280 }), 525, 599, 'pushIn');
const BV_STATE = { pos: [0, 0, -3.5], yaw: 0, height: 1.445, moving: 0, phase: 0 };
const K_BACK = Cam.start(tppCam(BV_STATE, { dist: 4.5 }), 600).hold(8).goTo(103, tppCam(BV_STATE, { dist: 3.6 })).hold(8).keys();
const K_WIN = shotMove({ pos: [0.2, 1.5, 4.0], look: [0, 1.35, -1.6], fov: 48, roll: 0 }, 720, 809, 'pushIn');
const K_PUSH = shotKeys('slowPushIn', [0.35, 0, -1.6], 810, 929);
const stateAt = (f) => { const s = jaga.at(f); return { pos: s.pos, yaw: s.yaw, height: 1.445, moving: s.moving, phase: s.phase }; };
const CAM = (f) => {
  let c;
  if (f < 120) c = shotAt(K_AERIAL, f);
  else if (f < 240) c = shotAt(K_MEDIUM, f);
  else if (f < 330) c = shotAt(K_CLOSE, f);
  else if (f < 450) c = povCam(f, 'tpp', stateAt, { dist: 2.8, height: 1.05, lookAhead: 3.2, fov: 42 });
  else if (f < 525) c = shotAt(K_REVA, f);
  else if (f < 600) c = shotAt(K_REVB, f);
  else if (f < 720) c = shotAt(K_BACK, f);
  else if (f < 810) c = shotAt(K_WIN, f);
  else c = shotAt(K_PUSH, f);
  return { ...c, shift: 190 };
};
export const camAt = CAM;
const camPos = (f) => CAM(f).pos;

// ---- the street (all shots night since v2.1; night=true = dark ground +
// road, streetlamps on, moon — never the day sun / bright grass) ----------
const street = (v, g, S, night) => {
  v.quad(g, [-12, 0, 6], [12, 0, 6], [12, 0, -12], [-12, 0, -12], night ? '#232b1e' : '#5a8a42', { ink: false });
  v.quad(g, [-1.6, 0.01, 4], [1.6, 0.01, 4], [1.6, 0.01, -9], [-1.6, 0.01, -9], night ? '#3a3a40' : '#8a7a62', { ink: false });
  S.mesh(thing3d('house', {}, [-3.6, 0, -6], 2.5));
  S.mesh(thing3d('house', {}, [3.6, 0, -6], 2.5));
  S.mesh(thing3d('house', {}, [-3.6, 0, -2], 2.5));
  S.mesh(thing3d('house', {}, [3.6, 0, 1], 2.5));
  S.mesh(thing3d('streetlamp', { on: night }, [-1.9, 0, -4], 2.2));
  S.mesh(thing3d('streetlamp', { on: night }, [1.9, 0, 0], 2.2));
  S.mesh(thing3d('bench', {}, [2.2, 0, -1.2], 1.0));
  S.mesh(thing3d('fence', {}, [-2, 0, -6.5], 1.2));
  S.mesh(thing3d('fence', {}, [0, 0, -6.5], 1.2));
  S.mesh(thing3d('fence', {}, [2, 0, -6.5], 1.2));
  S.mesh(thing3d('pine', {}, [-3.5, 0, -8], 2.4));
  S.mesh(thing3d('pine', {}, [-1, 0, -8.5], 2.8));
  S.mesh(thing3d('pine', {}, [1.5, 0, -8], 2.4));
  S.mesh(thing3d('pine', {}, [3.8, 0, -8.5], 2.8));
  S.mesh(thing3d('tree', {}, [-4.5, 0, -3.5], 2.0));
  S.mesh(thing3d('tree', {}, [4.5, 0, -3.5], 2.0));
  if (night) S.mesh(thing3d('moon', {}, [3.5, 4.5, -9], 1.0));
  else S.mesh(thing3d('sun', {}, [3.5, 4.5, -9], 1.0));
};
// ---- the window wall (frame-in-frame): wall at z = -1, opening x -0.75..0.75, y 0.85..2.15
// Dinding dibangun dengan S.box (masuk antrean depth-sort Stage), BUKAN
// v.box: v.box menggambar langsung ke kanvas SEBELUM S.flush(), jadi semua
// mesh karakter selalu menimpa dinding — kaki si kembaran (di LUAR, z -1.6)
// tampak menembus dinding padat di bawah ambang jendela. Dengan S.box,
// dinding (z -1, lebih dekat ke kamera) digambar SETELAH si kembaran dan
// menutupi kakinya yang memang di balik dinding, sementara istri (z -0.7,
// di DALAM ruangan) tetap di depan dinding. Lihat CAMERA-NOTES.md.
const windowWall = (S, v, g) => {
  const W = '#8a7a68', T = '#5a3a22';
  S.box(-4, 0, -1.05, -0.75, 4.5, -0.95, W); // left
  S.box(0.75, 0, -1.05, 4, 4.5, -0.95, W);   // right
  S.box(-0.75, 2.15, -1.05, 0.75, 4.5, -0.95, W); // header
  S.box(-0.75, 0, -1.05, 0.75, 0.85, -0.95, W);   // sill
  S.box(-0.05, 0.85, -1.08, 0.05, 2.15, -0.92, T); // centre mullion
  S.box(-0.75, 1.45, -1.08, 0.75, 1.55, -0.92, T); // transom
  S.box(-0.85, 0.75, -1.08, 0.85, 0.95, -0.92, T); // frame bottom
  S.box(-0.85, 2.05, -1.08, 0.85, 2.25, -0.92, T); // frame top
  S.box(-0.85, 0.75, -1.08, -0.65, 2.25, -0.92, T); // frame left
  S.box(0.65, 0.75, -1.08, 0.85, 2.25, -0.92, T);   // frame right
  S_floor(v, g);
};
const S_floor = (v, g) => { v.quad(g, [-6, 0, 6], [6, 0, 6], [6, 0, -6], [-6, 0, -6], '#5a4632', { ink: false }); };

// ---- HUD per beat (v2.1: satu HUD malam untuk semua 9 shot; v2 punya
// HUD_DAY biru terang + HUD_DUSK pink senja untuk shot 5-7 — ikut dihapus
// bersama genre siang/senja) ----------------------------------------------
const HUD_NIGHT = { ep: 111, title: 'Ronda Malam', watermark: null, colors: hudColors('horror'),
  headlines: [
    { a: 0, b: 119, lines: ['AERIAL', 'KAMPUNG MALAM'], colors: ['#ffffff', '#ffd23a', '#ffffff', '#ffd23a'] },
    { a: 120, b: 239, lines: ['MEDIUM SHOT', 'RONDA MALAM'], colors: ['#ffffff', '#7ddb6a', '#ffffff', '#7ddb6a'] },
    { a: 240, b: 329, lines: ['CLOSE-UP', 'DENGAR KETUKAN'], colors: ['#ffffff', '#ff5040', '#ffffff', '#ff5040'] },
    { a: 330, b: 449, lines: ['OVER-THE-SHOULDER', 'KEBUN GELAP'], colors: ['#ffffff', '#ffd23a', '#ffffff', '#ffd23a'] },
    { a: 450, b: 599, lines: ['SHOT / REVERSE-SHOT', 'DI WARUNG MALAM'], colors: ['#ffffff', '#7ddb6a', '#ffffff', '#7ddb6a'] },
    { a: 600, b: 719, lines: ['BACK VIEW', 'MENATAP KEBUN GELAP'], colors: ['#ffffff', '#ff5040', '#ffffff', '#ff5040'] },
    { a: 720, b: 809, lines: ['FRAME-DALAM-FRAME', 'WAJAH DI JENDELA'], colors: ['#ffffff', '#ff5040', '#ffffff', '#ff5040'] },
    { a: 810, b: 929, lines: ['SLOW PUSH-IN', '...DIA BUKAN RIAN'], colors: ['#ffffff', '#ff5040', '#ffffff', '#ff5040'] },
  ],
  chips: [[10, 110, 'AERIAL'], [130, 230, 'MEDIUM'], [250, 320, 'CLOSE-UP'], [340, 440, 'OVER-THE-SHOULDER'], [460, 515, 'SHOT'], [535, 590, 'REVERSE'], [610, 710, 'BACK VIEW'], [730, 800, 'JENDELA'], [820, 920, 'PUSH-IN']].map(([a, b, t]) => ({ a, b, text: t, x: 110, y: 540 })) };

const genreAt = (f) => 'horror'; // v2.1: FULL MALAM — dulu malam/siang/senja per beat
// Light pools so night faces/street stay readable: the horror darkness layer
// (alpha 0.45) otherwise buries the close-up face — and the face IS the shot.
// Screen px [x, y, r]; ignored by genres without a darkness layer.
const holesAt = (f) => {
  if (f < 120) return [[540, 1400, 560]];   // aerial: lift the street + watchman
  if (f < 240) return [[540, 1050, 400]];   // medium: face
  if (f < 330) return [[540, 1300, 430]];   // close-up: face
  if (f < 450) return [[420, 1250, 380]];   // OTS: the watchman's back
  if (f < 600) return [[540, 1050, 450]];   // warung (v2.1, dulu [] karena siang): speaker's face
  if (f < 720) return [[540, 1250, 420]];   // back view (v2.1, dulu [] karena senja): watchman
  if (f < 810) return [[540, 1200, 520]];   // window: window + both faces
  return [[540, 1300, 450]];                 // push-in: the doppelganger's face
};
export const renderFrame = (g, f) => {
  const cam = CAM(f), v = new View(cam), S = new Stage(v, g), G = genreAt(f), P = genreOf(G);
  skyGrad(g, P.sky[0], P.sky[1]);
  if (G === 'horror') stars(g, f, 60, 3);
  if (f < 450) {
    street(v, g, S, true);
    S.mesh(person3d(f, jaga, actorSpec(jaga, f, { look: CH_COSTUMES.polisi, seed: 7, tag: 'jaga' }), 0.85));
    S.flush();
    if (f >= 5 && f <= 55) pop(g, text('RONDA\nMALAM', { ...titleOpts('horror'), size: 150 }), 700, 760, 520, f, 5, 55);
  } else if (f < 600) {
    street(v, g, S, true); // v2.1: warung MALAM — dulu night=false (siang: matahari + rumput hijau terang)
    // Warung props digelapkan ikut genre malam (jebakan v2: warna properti
    // tidak ikut genre — desk/signboard default cokelat terang #b27a44/#c8954a).
    S.mesh(thing3d('desk', { color: '#6a4526' }, [-1.8, 0, -2.5], 1.0));
    S.mesh(thing3d('signboard', { color: '#7a5a30' }, [1.8, 0, -2.5], 1.0));
    S.mesh(person3d(f, jagaWarung, actorSpec(jagaWarung, f, { look: CH_COSTUMES.polisi, seed: 7, tag: 'jagaW' }), 0.85));
    S.mesh(person3d(f, nenek, actorSpec(nenek, f, { look: CH_COSTUMES.nenek, seed: 8, tag: 'nenek' }), 0.8));
    S.flush();
  } else if (f < 720) {
    street(v, g, S, true);
    S.mesh(person3d(f, jagaNight, actorSpec(jagaNight, f, { look: CH_COSTUMES.polisi, seed: 7, tag: 'jagaN' }), 0.85));
    S.flush();
  } else {
    windowWall(S, v, g);
    S.mesh(person3d(f, istri, actorSpec(istri, f, { look: CH_COSTUMES.hijabers, seed: 9, tag: 'istri' }), 0.85));
    S.mesh(person3d(f, ganda, actorSpec(ganda, f, { look: CH_COSTUMES.polisi, seed: 7, tag: 'ganda' }), 0.9));
    S.flush();
    if (f >= 905) { g.save(); g.globalAlpha = clamp01((f - 905) / 24); g.fillStyle = '#000000'; g.fillRect(0, 0, W, H); g.restore(); }
  }
  applyGenre(g, f, G, { scratch, holes: holesAt(f) });
  drawHud(g, f, HUD_NIGHT); // v2.1: satu HUD malam; dulu 3 HUD per genre
};
