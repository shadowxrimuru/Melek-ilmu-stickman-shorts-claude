// Sheets 04-07 (v2.2): poses, torso wardrobe, hair styles (+hijab), expressions.
// Run from the work-copy root: node references/sheets-v2.2/gen_chars_b.mjs
import { char3D } from '../../engine/char3d.js';
import { CH_COSTUMES, CH_FACES, CH_POSES, CH_TORSO } from '../../engine/chars.js';
import { renderMesh, sheet, safeCells, expandHex, FRONT, CLOSE } from './sheet_lib.mjs';

const BASE = CH_COSTUMES.petani; // straw hat + tunic — poses read clearly on it
const NEUTRAL = { skin: '#f5cfa6', hair: { style: 'short', color: '#2a1e18' }, outfit: { type: 'tshirt', color: '#3a8ae0' }, sleeve: 'short', bottom: { type: 'long', color: '#2a2e3a' }, shoes: { type: 'sneaker', color: '#f4f0e6' } };

// ---- 04: all 18 poses ------------------------------------------------------
const POSES = Object.keys(CH_POSES);
console.log('poses:', POSES.length, POSES.join(', '));
sheet(safeCells(POSES, (n) => ({
  name: n, sub: n === 'think' ? 'tangan di DAGU (328,410) — v2' : '',
  img: renderMesh(char3D({ look: expandHex(BASE), pose: CH_POSES[n], face: CH_FACES.happy }), FRONT),
})), 6, '04-poses.png');

// ---- 05: all 17 torso types ----------------------------------------------
const TORSOS = Object.keys(CH_TORSO);
console.log('torsos:', TORSOS.length, TORSOS.join(', '));
const torsoSub = (t) => {
  const T = CH_TORSO[t], bits = [];
  if (T.sleeve) bits.push(T.sleeve);
  ['hood', 'zip', 'vest', 'coat', 'bib', 'apron', 'pattern', 'collar', 'tie', 'pocket', 'patch', 'plate', 'notch'].forEach((k) => { if (T[k]) bits.push(T[k] === 1 ? k : k + ':' + T[k]); });
  return bits.join(' · ') || 'polos';
};
sheet(safeCells(TORSOS, (t) => ({
  name: t, sub: torsoSub(t),
  img: renderMesh(char3D({ look: expandHex({ ...NEUTRAL, outfit: { type: t, color: '#c8954a' } }), pose: {}, face: CH_FACES.happy }), FRONT),
})), 6, '05-torso-wardrobe.png');

// ---- 06: all 36 hair styles + 3 hijab styles (head close-up) -------------
// Style list = the chRandomLook pool (engine/chars.js). 2D alias from
// CH_HAIR2D (styles not listed there draw under their own name in 2D).
// 3D: hair3D (engine/char3d.js) draws every style with the 4D strand system
// (dome + surface-flow / fringe / drape strands, sway + wind).
const HAIR2D = { sidepart: 'side', quiff: 'quiff', pompadour: 'pompadour', undercut: 'side', twoblock: 'side', comma: 'side', curtain: 'bangs', buzz: 'buzz', crop: 'buzz', wolfcut: 'wavy', wavy: 'wavy', topknot: 'topknot', bowl: 'bowl', kidspiky: 'spiky', kidcurly: 'curly', kidbuns: 'kidbuns', lowbun: 'lowbun', grandpa: 'elder', balding: 'balding', 'grandma-bun': 'bun', 'grandma-bob': 'bob', cepak: 'cepak', flattop: 'flattop' };
const HAIRS = ['short', 'spiky', 'bob', 'long', 'bun', 'ponytail', 'curly', 'afro', 'pigtails', 'side', 'mohawk', 'bangs', 'elder', 'undercut', 'pompadour', 'twoblock', 'comma', 'wolfcut', 'curtain', 'buzz', 'crop', 'wavy', 'topknot', 'sidepart', 'quiff', 'bowl', 'kidspiky', 'kidcurly', 'kidbuns', 'lowbun', 'grandpa', 'balding', 'grandma-bun', 'grandma-bob', 'cepak', 'flattop', 'none'];
const GRAY = new Set(['elder', 'grandpa', 'grandma-bun', 'grandma-bob']);
console.log('hair styles:', HAIRS.length);
const hairCells = safeCells(HAIRS, (s) => ({
  name: s, sub: HAIR2D[s] && HAIR2D[s] !== s ? '2D: ' + HAIR2D[s] : (s === 'none' ? 'botak (tanpa rambut)' : ''),
  img: renderMesh(char3D({ look: expandHex({ ...NEUTRAL, hair: { style: s, color: GRAY.has(s) ? '#e8ecf0' : '#2a1e18' } }), pose: {}, face: CH_FACES.happy }), CLOSE),
}));
const hijabCells = safeCells(['pasmina', 'syari', 'bergo'], (s) => ({
  name: 'hijab ' + s, sub: 'topi hijab · pin: ' + (s === 'pasmina' ? 'ya' : 'tidak'),
  img: renderMesh(char3D({ look: expandHex({ ...NEUTRAL, hair: { style: 'none' }, hat: { type: 'hijab', color: '#e060a8', style: s, pin: s === 'pasmina' } }), pose: {}, face: CH_FACES.happy }), CLOSE),
}));
sheet([...hairCells, ...hijabCells], 6, '06-hair.png');

// ---- 07: all 16 faces + mood 'senang' (12 moods total) --------------------
// CH_MOODS (12): netral, senang, bahagia, tertawa, marah, sedih, menangis,
// terkejut, takut, malu, lelah, berpikir. CH_FACES adds: smile, sleepy,
// smug, stubborn, nervous. 'senang' has no CH_FACES entry — rendered via look.mood.
const FACE_ID = { neutral: 'netral', happy: 'bahagia', smile: 'senyum', laugh: 'tertawa', sad: 'sedih', angry: 'marah', shock: 'terkejut', nervous: 'gugup', think: 'berpikir', sleepy: 'mengantuk', smug: 'sombong', cry: 'menangis', shy: 'malu', stubborn: 'keras kepala', scared: 'takut', tired: 'lelah' };
const FACES = Object.keys(CH_FACES);
console.log('faces:', FACES.length, FACES.join(', '));
const faceCells = safeCells(FACES, (n) => ({
  name: (FACE_ID[n] || n) + ' (' + n + ')', sub: 'mood: ' + (FACE_ID[n] || n),
  img: renderMesh(char3D({ look: expandHex(BASE), pose: {}, face: CH_FACES[n] }), CLOSE),
}));
const senangCell = safeCells(['senang'], () => ({
  name: 'senang (mood)', sub: 'mood: senang — bukan CH_FACES',
  img: renderMesh(char3D({ look: expandHex({ ...BASE, mood: 'senang' }), pose: {}, face: {} }), CLOSE),
}));
sheet([...faceCells, ...senangCell], 4, '07-expressions.png');
console.log('done gen_chars_b');
