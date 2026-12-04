// Action demo (31 s): walk, sit, look left/right/up/down, stand, run, jump, dance, punch, kick, fall, get up, then phones seen from the front and from behind, then a closing wave and laugh.
// Run: node fallback/render_segments.mjs example/actions_demo/story.mjs out/actions --blur 2
import { View, W, H, Stage, skyGrad, roomShell, TH, person, thing, thingV } from '../../fallback/kit.mjs';
import { CH_COSTUMES } from '../../engine/chars.js';
import { buildActor, actorSpec, holdProp, heldView } from '../../engine/actions.js';
import { drawHud } from '../../engine/hud.js';
export const TOTAL = 930, FPS = 30, SHOTS = [{ id: 'act', a: 0, b: 929 }];
const BOY = { skin: '#dca673', hair: { style: 'spiky', color: '#1a1410' }, outfit: { type: 'tshirt', color: '#3a8ae0', pattern: 'stripes', color2: '#ffffff' }, sleeve: 'short', bottom: { type: 'shorts', color: '#e8a02a' }, shoes: { type: 'sneaker', color: '#e84a4a' } };
const GIRL = CH_COSTUMES.pelajarPutri, HIJAB = CH_COSTUMES.hijabers;
const CAM1 = { pos: [0, 1.25, 6.0], look: [-0.2, 0.85, -1.4], fov: 34, roll: 0, shift: 190 }, CAM2 = { pos: [0, 1.15, 4.4], look: [0, 0.95, -1.2], fov: 34, roll: 0, shift: 190 }, camFor = (f) => (f < 480 ? CAM1 : CAM2), camPos = (f) => camFor(f ?? 0).pos;
const boy = buildActor([
  { type: 'walk', a: 0, b: 55, to: [0.3, -1.4] }, { type: 'sit', a: 55, b: 80 }, { type: 'sitIdle', a: 80, b: 200, arms: 'lap' }, { type: 'stand', a: 200, b: 224 },
  { type: 'run', a: 226, b: 264, to: [-0.5, -1.4] }, { type: 'jump', a: 270, b: 302 }, { type: 'dance', a: 306, b: 362, style: 'bounce' }, { type: 'punch', a: 366, b: 388 }, { type: 'kick', a: 394, b: 420 }, { type: 'fall', a: 430, b: 454 }, { type: 'getup', a: 458, b: 480 },
  { type: 'walk', a: 660, b: 720, to: [0, -1.4] }, { type: 'idle', a: 720, b: 930 },
  { layer: 'arms', type: 'wave', a: 8, b: 44 }, { layer: 'arms', type: 'wave', a: 724, b: 790 }, { layer: 'head', type: 'look', dir: 'left', a: 100, b: 124 }, { layer: 'head', type: 'look', dir: 'right', a: 128, b: 152 }, { layer: 'head', type: 'look', dir: 'up', a: 156, b: 174 }, { layer: 'head', type: 'look', dir: 'down', a: 178, b: 196 }, { layer: 'head', type: 'nod', a: 84, b: 98 },
  { layer: 'face', face: 'smile', a: 0 }, { layer: 'face', face: 'think', a: 100 }, { layer: 'face', face: 'happy', a: 200 }, { layer: 'face', face: 'shock', a: 268 }, { layer: 'face', face: 'laugh', a: 306 }, { layer: 'face', face: 'angry', a: 366 }, { layer: 'face', face: 'sad', a: 432 }, { layer: 'face', face: 'smile', a: 462 }, { layer: 'face', face: 'happy', a: 660 }, { layer: 'face', face: 'laugh', a: 800 },
], { start: [-1.2, 0, -1.4], scale: 0.66, camPos });
const girlA = buildActor([{ type: 'idle', a: 480, b: 930 }, { layer: 'arms', type: 'pose', pose: 'phoneHold', a: 486, b: 659 }, { layer: 'arms', type: 'pose', pose: 'phoneLow', a: 660, b: 929 }, { layer: 'head', type: 'look', dir: 'down', a: 490, b: 560 }, { layer: 'head', type: 'nod', a: 680, b: 716 }, { layer: 'face', face: 'smile', a: 480 }, { layer: 'face', face: 'laugh', a: 660 }], { start: [-0.5, 0, -1.2], yaw: 180, scale: 0.7, camPos });
const girlB = buildActor([{ type: 'idle', a: 480, b: 930 }, { layer: 'arms', type: 'pose', pose: 'phoneHold', a: 486, b: 659 }, { layer: 'arms', type: 'pose', pose: 'phoneLow', a: 660, b: 929 }, { layer: 'head', type: 'look', dir: 'down', a: 490, b: 560 }, { layer: 'head', type: 'nod', a: 680, b: 716 }, { layer: 'face', face: 'smile', a: 480 }, { layer: 'face', face: 'laugh', a: 660 }], { start: [0.5, 0, -1.2], yaw: 0, scale: 0.7, camPos });
export const TIMELINES = { boy, girlA, girlB };
const HUD = { ep: 99, title: 'Demo aksi karakter', watermark: null, words: [], headlines: [['JALAN, DUDUK', 'MENOLEH & BERDIRI', 0, 224], ['LARI, LOMPAT', 'JOGET & AKSI', 225, 479], ['HP DI TANGAN', 'TAMPAK DEPAN VS BELAKANG', 480, 659], ['SAMPAI JUMPA', 'DI VIDEO BERIKUTNYA', 660, 929]].map(([a, b, x, y]) => ({ a: x, b: y, lines: [a, b] })),
  chips: [[10, 55, 'JALAN'], [60, 200, 'DUDUK'], [100, 196, 'MENOLEH'], [202, 224, 'BERDIRI'], [228, 264, 'LARI'], [272, 302, 'LOMPAT'], [308, 362, 'JOGET'], [368, 388, 'PUKUL'], [396, 420, 'TENDANG'], [432, 454, 'JATUH'], [460, 479, 'BANGUN'], [490, 650, 'LAYAR TERLIHAT'], [724, 790, 'MELAMBAI'], [800, 920, 'TERTAWA']].map(([a, b, t]) => ({ a, b, text: t, x: 110, y: 540 })) };
export const renderFrame = (g, f) => {
  const CAM = camFor(f), v = new View(CAM), S = new Stage(v, g); skyGrad(g, '#9ad8f2', '#d8f0fa'); roomShell(v, g, TH.bright);
  // Scene dressing (classroom preset): back wall + midground, both cameras. Wall tops stay below ~2.05 m so the HUD panel never covers them.
  S.sprite(thing('blackboard', {}), [0.55, 1.35, -3.9], 0.95);
  S.sprite(thing('poster', {}), [-0.5, 1.45, -3.9], 0.42);
  S.sprite(thing('clock', { time: [10, 10] }), [1.28, 1.7, -3.9], 0.28);
  S.sprite(thing('bookshelf', {}), [1.15, 0, -3.1], 0.85);
  S.sprite(thing('desk', {}), [-0.95, 0, -2.7], 0.95);
  S.sprite(thing('desk', {}), [0.85, 0, -2.4], 0.95);
  if (f < 480) { S.sprite(thing('chair', {}), [0.3, 0, -1.58], 0.62, { shadowA: 0.2 }); const s = boy.at(f); S.sprite(person(f, { ...actorSpec(boy, f, { look: BOY, seed: 3, tag: 'boy' }) }), s.pos, 0.66, { rot: s.rot });
    if (f >= 80 && f < 200) S.sprite(thing('laptop', {}), [0.3, 0.48, -1.22], 0.22, { shadow: false, bias: -0.5 }); }
  else { const a = girlA.at(f), b = girlB.at(f);
    const vA = heldView({ holderYaw: a.yaw, screenFaces: 'holder' }, CAM.pos, a.pos), vB = heldView({ holderYaw: b.yaw, screenFaces: 'holder' }, CAM.pos, b.pos);
    S.sprite(person(f, { ...actorSpec(girlA, f, { look: GIRL, seed: 5, tag: 'gA', held: holdProp(thingV('phone', { anchor: 'center', fitW: 560, fitH: 700, view: vA }), { hand: 'R', k: 0.2, dy: -62 }) }) }), a.pos, 0.7);
    S.sprite(person(f, { ...actorSpec(girlB, f, { look: HIJAB, seed: 6, tag: 'gB', held: holdProp(thingV('phone', { anchor: 'center', fitW: 560, fitH: 700, view: vB }), { hand: 'R', k: 0.2, dy: -62 }) }) }), b.pos, 0.7);
    if (f >= 660) { const s = boy.at(f); S.sprite(person(f, { ...actorSpec(boy, f, { look: BOY, seed: 3, tag: 'boy' }) }), s.pos, 0.66, { rot: s.rot }); } }
  S.flush(); drawHud(g, f, HUD);
};
