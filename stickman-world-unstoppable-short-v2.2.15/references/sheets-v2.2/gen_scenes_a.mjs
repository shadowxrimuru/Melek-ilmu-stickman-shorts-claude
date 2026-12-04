// Sheets 12-13 (v2.2): terrain scenes + 13 camera shots.
// Run from the work-copy root: node references/sheets-v2.2/gen_scenes_a.mjs
import { createCanvas } from '@napi-rs/canvas';
import { View, grade } from '../../fallback/r3d.mjs';
import { Stage, skyGrad, thing3d } from '../../fallback/kit.mjs';
import { drawMesh } from '../../engine/mesh3d.js';
import { char3D } from '../../engine/char3d.js';
import { CH_COSTUMES, CH_FACES } from '../../engine/chars.js';
import { shotCam, SHOTS } from '../../engine/shots.js';
import { sheet, safeCells, expandHex } from './sheet_lib.mjs';

// ---- 12: terrain — stills from example/body_terrain_demo/story.mjs --------
const terrainStory = await import('../../example/body_terrain_demo/story.mjs');
const still = (f) => {
  const c = createCanvas(1080, 1920), g = c.getContext('2d');
  terrainStory.renderFrame(g, f);
  grade(g, {});
  return c;
};
sheet([
  { name: 'Lembah + jalan + sungai', sub: 'valleyH · roadPath · river (f100)', img: still(100) },
  { name: 'Sawah terasering', sub: 'paddyTerrace · bund path (f400)', img: still(400) },
  { name: 'Pantai + laut', sub: 'beachH · ocean animasi · wave (f800)', img: still(800) },
], 3, '12-terrain.png');

// ---- 13: 13 shots, one fixed scene, shotCam() -----------------------------
// Scene: petani (F) at origin facing camera; gazer (G) at [3.5,0,1] facing
// the candi at [0,0,-9]; dialog pair A/B at [-1.5,0,-1]/[1.5,0,-1].
const F = char3D({ look: expandHex(CH_COSTUMES.petani), pose: {}, face: CH_FACES.happy });
const G = char3D({ look: expandHex(CH_COSTUMES.nenek), pose: {}, face: CH_FACES.happy });
G.place({ p: [3.5, 0, 1], yaw: -19 });
const A = char3D({ look: expandHex(CH_COSTUMES.ayah), pose: {}, face: CH_FACES.happy });
A.place({ p: [-1.5, 0, -1], yaw: 80 });
const B = char3D({ look: expandHex(CH_COSTUMES.ibu), pose: {}, face: CH_FACES.happy });
B.place({ p: [1.5, 0, -1], yaw: 280 });
const GSTATE = { pos: [3.5, 0, 1], yaw: -19, height: 1.44, moving: 0, phase: 0 };

const renderScene = (cam) => {
  const c = createCanvas(1080, 1920), g = c.getContext('2d');
  skyGrad(g, '#9ad8f2', '#d8f0fa');
  const v = new View(cam);
  v.quad(g, [-14, 0, 16], [14, 0, 16], [14, 0, -14], [-14, 0, -14], '#7a9a4a', { ink: false });
  const S = new Stage(v, g);
  S.mesh(thing3d('house', {}, [-4, 0, -6], 1));
  S.mesh(thing3d('tree', {}, [4, 0, -5], 1));
  S.mesh(thing3d('candi', {}, [0, 0, -9], 0.8));
  S.mesh(F); S.mesh(G); S.mesh(A); S.mesh(B);
  S.flush();
  return c;
};
// windowFrame: close-up + screen-space window frame drawn on top.
const renderWindow = () => {
  const cam = shotCam('closeUp', [0, 0, 0]);
  const c = renderScene(cam), g = c.getContext('2d');
  g.save();
  g.fillStyle = '#17121a';
  g.fillRect(0, 0, 1080, 300); g.fillRect(0, 1500, 1080, 420);
  g.fillRect(0, 300, 140, 1200); g.fillRect(940, 300, 140, 1200);
  g.fillStyle = '#2a2e3a'; g.fillRect(520, 300, 40, 1200); g.fillRect(140, 880, 800, 40);
  g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 6;
  g.strokeRect(140, 300, 800, 1200);
  g.restore();
  return c;
};
// Mode per shot (references/camera-shots.md §3).
const MODES = { establishing: 'A/B/C', aerial: 'A', wide: 'A/B/C', medium: 'A/B/C', closeUp: 'A/B/C', extremeCloseUp: 'A/B/C', overShoulder: 'A', pov: 'A', backView: 'A', shotReverse: 'A', tracking: 'A', slowPushIn: 'A/C', windowFrame: 'A' };
const SHOT_LIST = Object.keys(SHOTS);
console.log('shots:', SHOT_LIST.length, SHOT_LIST.join(', '));
const shotCells = safeCells(SHOT_LIST, (id) => {
  const P = SHOTS[id];
  let img;
  if (id === 'windowFrame') img = renderWindow();
  else if (id === 'overShoulder' || id === 'backView' || id === 'pov') img = renderScene(shotCam(id, GSTATE));
  else if (id === 'shotReverse') img = renderScene(shotCam(id, [-1.5, 0, -1], { yaw: 80 }));
  else img = renderScene(shotCam(id, [0, 0, 0]));
  return {
    name: id + ' · ' + MODES[id],
    sub: (P.dist ? 'dist ' + P.dist + ' m · ' : '') + 'fov ' + (P.fov || '—') + ' · ' + P.move,
    img,
  };
});
// shotReverse-B: the other side of the dialog (mirror of A).
shotCells.push({
  name: 'shotReverse-B · A', sub: 'dist 2.7 m · fov 38 · cut · sisi lawan',
  img: renderScene(shotCam('shotReverse', [1.5, 0, -1], { yaw: 280 })),
});
sheet(shotCells, 3, '13-camera-shots.png');
console.log('done gen_scenes_a');
