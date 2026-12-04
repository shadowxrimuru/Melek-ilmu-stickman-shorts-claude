// Mood demo (v1.18): 12 ekspresi wajah — close-up tiap mood + satu adegan
// dialog yang memakai beberapa ekspresi. Render:
//   node fallback/render_segments.mjs example/mood_demo/story.mjs out/mood_demo --blur 2
// 930 frame @ 30 fps = 31 detik, portrait 1080x1920 (seperti demo lain).
import { View, Stage, skyGrad, personGround, thing3d } from '../../fallback/kit.mjs';
import { buildActor, actorSpec } from '../../engine/actions.js';
import { CH_COSTUMES } from '../../engine/chars.js';
import { drawHud } from '../../engine/hud.js';

export const TOTAL = 930, FPS = 30, SHOTS = [{ id: 'mood', a: 0, b: 929 }];

const flatGround = (v, g, col) => v.quad(g, [-10, 0, 10], [10, 0, 10], [10, 0, -10], [-10, 0, -10], col, { ink: false });
const put2d = (S, f, tl, base, hFn, scale) => { const r = personGround(f, tl, base, hFn, scale); S.sprite(r.img, r.p, r.s); };
const flat0 = () => 0;

// ---- 12 close-up: tiap mood 60 frame (2 detik) ---------------------------
const MOODS = [
  ['netral', 'Wajah tenang, senyum tipis.', CH_COSTUMES.petani, 'topi jerami'],
  ['senang', 'Senyum lembut, mata bulat.', CH_COSTUMES.anakSantai, 'anak santai'],
  ['bahagia', 'Mata melengkung, senyum lebar.', CH_COSTUMES.ibuHijab, 'hijab pasmina'],
  ['tertawa', 'Tawa lepas, mulut terbuka lebar.', CH_COSTUMES.anakLaki, 'rambut bowl'],
  ['marah', 'Alis miring ke dalam, cemberut.', CH_COSTUMES.ayah, 'kacamata + sidepart'],
  ['sedih', 'Alis terangkat di tengah, air mata.', CH_COSTUMES.pelajarPutri, 'kuncir dua'],
  ['menangis', 'Mulut menganga, air mata.', CH_COSTUMES.anakPerempuan, 'kidbuns'],
  ['terkejut', 'Mata membulat, mulut "o".', CH_COSTUMES.dokter, 'kacamata + jas'],
  ['takut', 'Mata membulat, keringat di pelipis.', CH_COSTUMES.pelajar, 'seragam'],
  ['malu', 'Pipi merona, senyum kecil.', CH_COSTUMES.hijabers, 'hijab'],
  ['lelah', 'Mata setengah tertutup, megap.', CH_COSTUMES.kakek, 'peci + kumis'],
  ['berpikir', 'Satu alis terangkat, mata melirik.', CH_COSTUMES.guru, 'batik + kacamata'],
];
const camPosClose = () => [0, 1.45, 2.6];
const closeTls = MOODS.map(([mood], i) =>
  buildActor([{ type: 'idle', a: i * 60, b: i * 60 + 59 }], { start: [0, 0, 0], yaw: 180, mood, camPos: camPosClose }));
const closeSpecs = MOODS.map(([, , look], i) => ({ look, seed: 11 + i, tag: 'm' + i }));

// ---- adegan dialog (frame 720-929): Rian & Sari ---------------------------
// Rian: senang -> takut -> sedih -> bahagia ; Sari: netral -> terkejut -> marah -> menangis -> bahagia
const camPosDialog = () => [0, 1.2, 7.6];
const rian = buildActor([
  { type: 'idle', a: 720, b: 929 },
  { layer: 'face', face: 'takut', a: 790 }, { layer: 'face', face: 'sedih', a: 860 },
  { layer: 'face', face: 'bahagia', a: 905 },
], { start: [-1.1, 0, 0], yaw: 180, mood: 'senang', camPos: camPosDialog });
const sari = buildActor([
  { type: 'idle', a: 720, b: 929 },
  { layer: 'face', face: 'terkejut', a: 760 }, { layer: 'face', face: 'marah', a: 820 },
  { layer: 'face', face: 'menangis', a: 885 }, { layer: 'face', face: 'bahagia', a: 905 },
], { start: [1.1, 0, 0], yaw: 180, mood: 'netral', camPos: camPosDialog });
const LINES = [
  [720, 'Rian: "Aku dapat nilai seratus!"', 'senang', 'netral'],
  [760, 'Sari: "Serius?! Seratus?!"', 'senang', 'terkejut'],
  [790, 'Rian: "Tapi PR-nya sepuluh halaman..."', 'takut', 'terkejut'],
  [820, 'Sari: "Sepuluh?! Kamu bercanda?"', 'takut', 'marah'],
  [860, 'Rian: "Maaf... aku cuma bercanda."', 'sedih', 'marah'],
  [885, 'Sari: "Huhuhu... aku sudah takut."', 'sedih', 'menangis'],
  [905, 'Rian & Sari: "Yuk kerjakan bareng!"', 'bahagia', 'bahagia'],
];
const lineAt = (f) => { let cur = LINES[0]; for (const L of LINES) if (f >= L[0]) cur = L; return cur; };

export const TIMELINES = { ...Object.fromEntries(closeTls.map((tl, i) => ['close_' + MOODS[i][0], tl])), rian, sari };

const HUD = {
  ep: 118, title: '12 Ekspresi Wajah', watermark: null,
  headlines: [
    ...MOODS.map(([mood, desc], i) => ({ a: i * 60, b: i * 60 + 59, lines: [mood.toUpperCase() + '  ·  ' + (i + 1) + '/12', desc], colors: ['#ffffff', '#ffd23a', '#ffffff', '#ffd23a'] })),
    { a: 720, b: 929, lines: ['DIALOG — RIAN & SARI', 'DELAPAN EKSPRESI DALAM SATU ADEGAN'], colors: ['#ffffff', '#7ddbff', '#ffffff', '#7ddbff'] },
  ],
  chips: [
    ...MOODS.map(([mood], i) => ({ a: i * 60, b: i * 60 + 59, text: "mood: '" + mood + "'", x: 110, y: 1700 })),
    ...MOODS.map(([, , , feat], i) => ({ a: i * 60, b: i * 60 + 59, text: feat, x: 110, y: 1780 })),
    ...LINES.map(([a, , rm, sm], j) => ({ a, b: (LINES[j + 1] ? LINES[j + 1][0] - 1 : 929), text: 'Rian: ' + rm + '  ·  Sari: ' + sm, x: 110, y: 1700 })),
  ],
};

const CAM_CLOSE = { pos: [0, 1.45, 2.6], look: [0, 1.45, 0], fov: 35, roll: 0, shift: 190 };
const CAM_DIALOG = { pos: [0, 1.2, 7.6], look: [0, 1.1, 0], fov: 45, roll: 0, shift: 190 };

const subtitle = (g, text) => {
  g.save(); g.font = '700 44px Arial'; const w = Math.min(960, g.measureText(text).width + 64);
  g.fillStyle = 'rgba(10,10,30,.78)'; g.beginPath(); g.roundRect((1080 - w) / 2, 1560, w, 84, 24); g.fill();
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 540, 1604); g.restore();
};

export const renderFrame = (g, f) => {
  const dialog = f >= 720;
  const v = new View(dialog ? CAM_DIALOG : CAM_CLOSE), S = new Stage(v, g);
  skyGrad(g, '#8fd0f5', '#cfeefb');
  flatGround(v, g, '#7ec850');
  S.mesh(thing3d('tree', {}, [-1.9, 0, -3.0], 0.8));
  S.mesh(thing3d('tree', {}, [1.9, 0, -3.0], 0.8));
  S.mesh(thing3d('sun', {}, [-3.4, 4.6, -6], 0.55));
  S.mesh(thing3d('cloud', {}, [1.5, 4.2, -5], 1.2));
  S.mesh(thing3d('cloud', {}, [-1.8, 4.8, -6], 0.9));
  if (!dialog) {
    const i = Math.max(0, Math.min(11, Math.floor(f / 60)));
    put2d(S, f, closeTls[i], closeSpecs[i], flat0, 1);
  } else {
    const [, line] = lineAt(f);
    const rianTalk = f < 760 || (f >= 790 && f < 820) || (f >= 860 && f < 885) || f >= 905;
    put2d(S, f, rian, { look: CH_COSTUMES.anakLaki, seed: 21, tag: 'rian', talk: rianTalk }, flat0, 1);
    put2d(S, f, sari, { look: CH_COSTUMES.anakPerempuan, seed: 22, tag: 'sari', talk: !rianTalk }, flat0, 1);
  }
  S.flush();
  drawHud(g, f, HUD);
  if (dialog) subtitle(g, lineAt(f)[1]);
};
