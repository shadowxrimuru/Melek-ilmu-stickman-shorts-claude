// V3.1 character renderer: round head, big glossy eyes, blush, simple body, circle hands (the look of the reference character),
// with a full wardrobe (skin, hair, hats, outfits, patterns, bottoms, shoes, accessories) and CONTINUOUS pose/face parameters so
// motion never snaps. Same card contract as stickmanFront: draw on p.g, design canvas 600x1000, feet near y=960.
// Concatenated into toon.js: every top-level name is prefixed ch / CH / CHR.
const CH_INK = '#17121a';
const chRad = (d) => d * Math.PI / 180;
const chClamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const chLerp = (a, b, t) => a + (b - a) * t;
const chHex = (h) => { h = h.replace('#', ''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const chRgb = (c) => '#' + c.map((v) => Math.round(chClamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const chShade = (h, k) => chRgb(chHex(h).map((v) => v * k));
const chMix = (a, b, t) => { const A = chHex(a), B = chHex(b); return chRgb(A.map((v, i) => chLerp(v, B[i], t))); };
const chStroke = (g, w, col = CH_INK) => { g.lineWidth = w; g.strokeStyle = col; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); };
const chFS = (g, fill, lw = 8) => { g.fillStyle = fill; g.fill(); if (lw) chStroke(g, lw); };
const chEll = (g, x, y, rx, ry, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); };
let CH_BACK = false;   // true while drawing the back view (third-person camera)
const chPoly = (g, pts) => { g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); };

export const CH_SKIN = { white: '#ffffff', porcelain: '#fff3e6', light: '#ffe0c2', fair: '#f5cfa6', tan: '#dca673', brown: '#b27a4c', dark: '#8a5634', deep: '#5e3a22', blue: '#9fd8f0', green: '#b4e49a', lilac: '#d8c0f0' };
export const CH_PALETTE = ['#e84a4a', '#f08a2a', '#f2c230', '#58b848', '#2fa89a', '#3a8ae0', '#4a5ad8', '#8a5ad0', '#e060a8', '#c8954a', '#6a4a3a', '#2a2e3a', '#f4f0e6', '#7a8a9a'];
export const CH_POSE0 = { sit: 0, crouch: 0, lookX: 0, lookY: 0, bob: 0, lean: 0, sx: 1, sy: 1, headTilt: 0, headNod: 0, turn: 0, armL: { sh: 8, el: 6 }, armR: { sh: 8, el: 6 }, legL: { dx: 0, lift: 0 }, legR: { dx: 0, lift: 0 } };
export const CH_FACE0 = { eyeOpen: 1, happy: 0, wide: 0, browAngle: 0, browY: 0, mouthCurve: 0.35, mouthOpen: 0, mouthW: 1, blush: 1, eyeX: 0, eyeY: 0, blink: 0, sweat: 0, tear: 0 };

// ---- two-bone IK so poses can be written as "hand goes here": returns {sh, el} for the arm on side (-1 screen-left, +1 screen-right)
const CH_UP = 92, CH_FORE = 84, CH_SH = 78, CH_SHY = 484;
const chWrap = (d) => { d = ((d + 180) % 360 + 360) % 360 - 180; return d; };
/** Pose helper: arm angles so the hand lands on (x,y). bend +1 = elbow on the outer/lower side (hips, chest, hold), -1 = elbow up/out (scared, salute, facepalm). */
export const chReach = (side, x, y, bend = 1) => {
  const dx = x - (300 + side * CH_SH), dy = y - CH_SHY; let d = Math.hypot(dx, dy); d = chClamp(d, Math.abs(CH_UP - CH_FORE) + 2, CH_UP + CH_FORE - 2);
  const phi = Math.atan2(side * dx, dy), al = Math.acos(chClamp((CH_UP * CH_UP + d * d - CH_FORE * CH_FORE) / (2 * CH_UP * d), -1, 1)), sh = phi + bend * al;
  const a2 = Math.atan2(side * (dx - side * Math.sin(sh) * CH_UP), dy - Math.cos(sh) * CH_UP), shd = chWrap(sh * 180 / Math.PI);
  return { sh: shd, el: chWrap(a2 * 180 / Math.PI - shd) };
};
const R = chReach, A = (sh, el) => ({ sh, el });
export const CH_POSES = {
  stand: {}, hips: { armL: R(-1, 205, 646), armR: R(1, 395, 646) }, wave: { armR: A(150, 22), armL: A(8, 6) }, point: { armR: A(92, 2) }, pointUp: { armR: A(150, 0) },
  // v2 (VS explainer, EPS 35 butir 6): tangan ditaruh di DAGU (328,410), bukan di
  // dada/leher (338,452) — lipatan siku 147° -> 119°, lengan tidak lagi menekuk
  // seperti kait huruf J; tangan menopang dagu, mulut tetap terbaca.
  think: { armR: R(1, 328, 410), armL: A(8, 6) }, cheer: { armL: A(165, 8), armR: A(165, 8) }, shrug: { armL: A(42, 52), armR: A(42, 52) }, crossed: { armL: R(-1, 340, 566), armR: R(1, 260, 566) },
  scared: { armL: R(-1, 232, 432, -1), armR: R(1, 368, 432, -1) }, chest: { armL: R(-1, 262, 540), armR: R(1, 338, 540) }, salute: { armR: R(1, 372, 330, -1) }, hold: { armL: R(-1, 250, 600), armR: R(1, 350, 600) },
  facepalm: { armR: R(1, 330, 300, -1) }, pray: { armL: R(-1, 285, 520), armR: R(1, 315, 520) }, present: { armL: A(60, 40), armR: A(8, 6) }, wide: { armL: A(80, 0), armR: A(80, 0) }, shy: { armL: R(-1, 250, 600), armR: R(1, 340, 450) },
};
export const CH_FACES = {
  neutral: {}, happy: { happy: 1, mouthCurve: 1, mouthOpen: 0.35, browY: -6 }, smile: { mouthCurve: 0.9, mouthOpen: 0, browY: -3 }, laugh: { happy: 1, mouthCurve: 1, mouthOpen: 1, mouthW: 1.25, browY: -8 },
  sad: { browAngle: -16, browY: -4, mouthCurve: -0.9, eyeOpen: 0.85, tear: 1 }, angry: { browAngle: 22, browY: 4, mouthCurve: -0.8, eyeOpen: 0.9, blush: 0.4 }, shock: { wide: 1, browY: -14, mouthOpen: 0.9, mouthCurve: 0, mouthW: 0.7 },
  nervous: { browAngle: -12, browY: -8, mouthCurve: -0.2, mouthOpen: 0.15, sweat: 1, wide: 0.4 }, think: { browAngle: 10, browY: -2, mouthCurve: -0.15, eyeX: 0.6, eyeY: -0.5 }, sleepy: { eyeOpen: 0.2, mouthCurve: 0.1, mouthOpen: 0.2 },
  smug: { browAngle: 12, browY: -4, mouthCurve: 0.8, eyeOpen: 0.65 }, cry: { browAngle: -18, mouthCurve: -0.1, mouthOpen: 0.85, mouthW: 0.65, tear: 1, happy: 0, wide: 0 }, shy: { mouthCurve: 0.5, blush: 1.6, eyeX: -0.6, eyeY: 0.5, browY: -4 }, stubborn: { browAngle: 18, mouthCurve: -0.5, eyeOpen: 0.8 },
  scared: { wide: 1, browAngle: -10, browY: -10, mouthOpen: 0.5, mouthCurve: -0.1, mouthW: 0.6, sweat: 1, eyeOpen: 1 }, tired: { eyeOpen: 0.35, browY: 3, browAngle: 6, mouthCurve: -0.25, mouthOpen: 0.3, sweat: 0.6 },
};
// ---- moods (v1.18): the same 12 expressions by their Indonesian names.
// look.mood / o.mood / buildActor opts.mood / timeline {layer:'face'} all
// accept these names (and the English CH_FACES names). Each entry is a full
// CH_FACE0 override — the 2D (chars.js) and 3D (char3d.js face3D) engines
// read the same numbers, so every mood mirrors to 3D automatically, except
// `wide`: face3D does not use it (3D eyes use eyeOpen) — scared/shocked in
// 3D read through the brows + mouth + sweat instead (see EXPRESSIONS-NOTES.md).
export const CH_MOODS = {
  netral: { ...CH_FACES.neutral },
  senang: { mouthCurve: 0.9, mouthOpen: 0.15, browY: -4 },
  bahagia: { ...CH_FACES.happy },
  tertawa: { ...CH_FACES.laugh },
  marah: { ...CH_FACES.angry },
  sedih: { ...CH_FACES.sad },
  menangis: { ...CH_FACES.cry },
  terkejut: { ...CH_FACES.shock },
  takut: { ...CH_FACES.scared },
  malu: { ...CH_FACES.shy },
  lelah: { ...CH_FACES.tired },
  berpikir: { ...CH_FACES.think },
};
/** Resolve a mood name (Indonesian or English) to face params, or {} if unknown. */
export const chMood = (name) => (typeof name === 'string' ? (CH_MOODS[name] || CH_FACES[name] || {}) : {});

// ---- wardrobe
export const CH_TORSO = {
  tunic: { w0: 178, w1: 166, top: 456, bot: 650, notch: 1 }, tshirt: { w0: 170, w1: 160, top: 456, bot: 640, sleeve: 'short' }, hoodie: { w0: 188, w1: 180, top: 452, bot: 660, sleeve: 'long', hood: 1 }, jacket: { w0: 180, w1: 172, top: 454, bot: 650, sleeve: 'long', zip: 1 },
  vest: { w0: 176, w1: 164, top: 456, bot: 640, vest: 1 }, labcoat: { w0: 186, w1: 206, top: 454, bot: 800, sleeve: 'long', coat: 1 }, overalls: { w0: 170, w1: 164, top: 456, bot: 650, bib: 1 }, apron: { w0: 176, w1: 166, top: 456, bot: 650, apron: 1 },
  batik: { w0: 176, w1: 166, top: 456, bot: 650, sleeve: 'short', pattern: 'batik', collar: 1 }, uniform: { w0: 174, w1: 164, top: 456, bot: 650, sleeve: 'short', tie: 1, pocket: 1 }, sweater: { w0: 184, w1: 176, top: 454, bot: 650, sleeve: 'long', pattern: 'stripes' },
  robe: { w0: 176, w1: 250, top: 456, bot: 880, sleeve: 'long' }, dress: { w0: 150, w1: 270, top: 456, bot: 770, sleeve: 'none' }, blouse: { w0: 168, w1: 160, top: 456, bot: 650, sleeve: 'short', collar: 1 }, suit: { w0: 178, w1: 168, top: 454, bot: 650, sleeve: 'long', tie: 1, lapel: 1 },
  spacesuit: { w0: 192, w1: 184, top: 452, bot: 660, sleeve: 'long', patch: 1 }, armor: { w0: 190, w1: 174, top: 454, bot: 650, sleeve: 'none', plate: 1 },
};
function chTorsoPath(g, T) {
  const x = 300, a = T.w0 / 2, b = T.w1 / 2; g.beginPath(); g.moveTo(x - a, T.top + 10); g.quadraticCurveTo(x - a, T.top, x - a + 16, T.top);
  if (T.notch) { g.lineTo(x - 26, T.top); g.lineTo(x, T.top + 36); g.lineTo(x + 26, T.top); } else g.lineTo(x + a - 16, T.top);
  g.lineTo(x + a - 16, T.top); g.quadraticCurveTo(x + a, T.top, x + a, T.top + 10); g.lineTo(x + b, T.bot); g.quadraticCurveTo(x, T.bot + 10, x - b, T.bot); g.closePath();
}
function chPattern(g, kind, col, T) {
  g.save(); chTorsoPath(g, T); g.clip(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 8;
  if (kind === 'stripes') for (let y = T.top + 20; y < T.bot + 10; y += 30) { g.beginPath(); g.moveTo(180, y); g.lineTo(420, y); g.stroke(); }
  if (kind === 'dots') for (let y = T.top + 20; y < T.bot + 10; y += 34) for (let x = 200 + ((y / 34) % 2) * 17; x < 410; x += 34) { g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); }
  if (kind === 'plaid') { g.globalAlpha = 0.55; for (let y = T.top + 14; y < T.bot + 10; y += 36) { g.beginPath(); g.moveTo(180, y); g.lineTo(420, y); g.stroke(); } for (let x = 200; x < 410; x += 36) { g.beginPath(); g.moveTo(x, T.top); g.lineTo(x, T.bot + 10); g.stroke(); } }
  if (kind === 'batik') { g.lineWidth = 4; for (let y = T.top + 26; y < T.bot + 10; y += 44) for (let x = 196 + ((y / 44) % 2) * 22; x < 420; x += 44) { g.beginPath(); g.moveTo(x, y - 14); g.lineTo(x + 14, y); g.lineTo(x, y + 14); g.lineTo(x - 14, y); g.closePath(); g.stroke(); g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); } }
  if (kind === 'stars') for (let y = T.top + 26; y < T.bot + 10; y += 46) for (let x = 204 + ((y / 46) % 2) * 23; x < 410; x += 46) { g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 5 : 11, a = i * Math.PI / 5 - Math.PI / 2; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); g.fill(); }
  g.restore();
}
function chOutfit(g, O, skin) {
  const T = { ...(CH_TORSO[O.type] || CH_TORSO.tunic) }, c = O.color || '#c8954a', c2 = O.color2 || chShade(c, 0.75); if (CH_BACK) { T.notch = 0; }
  if (T.hood && !CH_BACK) { chEll(g, 300, 452, 92, 46); chFS(g, c2); }
  chTorsoPath(g, T); chFS(g, c); if (O.pattern || T.pattern) chPattern(g, O.pattern || T.pattern, c2, T);
  g.save(); chTorsoPath(g, T); g.clip(); g.fillStyle = 'rgba(20,10,30,.12)'; g.beginPath(); g.ellipse(360, T.bot + 20, 140, 90, 0, 0, 7); g.fill(); g.restore();
  chTorsoPath(g, T); chStroke(g, 8);
  const mid = (T.top + T.bot) / 2; if (CH_BACK) { g.beginPath(); g.moveTo(262, T.top + 4); g.quadraticCurveTo(300, T.top + 26, 338, T.top + 4); chStroke(g, 5, chShade(c, 0.6)); }
  if (T.zip && !CH_BACK) { g.beginPath(); g.moveTo(300, T.top + 6); g.lineTo(300, T.bot); chStroke(g, 5); }
  if (T.coat) { g.beginPath(); g.moveTo(300, T.top + 30); g.lineTo(300, T.bot + 6); chStroke(g, 5); if (!CH_BACK) chPoly(g, [[300, T.top], [262, T.top + 8], [286, T.top + 70]]); chFS(g, '#ffffff', 5); if (!CH_BACK) { chPoly(g, [[300, T.top], [338, T.top + 8], [314, T.top + 70]]); chFS(g, '#ffffff', 5); chPoly(g, [[262, 560], [296, 560], [296, 596], [262, 596]]); g.lineWidth = 4; g.strokeStyle = CH_INK; g.stroke(); } }
  if (T.vest && !CH_BACK) { chPoly(g, [[222, T.top + 6], [300, T.top + 46], [378, T.top + 6], [380, T.bot - 6], [220, T.bot - 6]]); g.fillStyle = c2; g.fill(); chStroke(g, 6); }
  if (T.bib && !CH_BACK) { chPoly(g, [[252, 520], [348, 520], [350, T.bot], [250, T.bot]]); chFS(g, c2, 6); [-1, 1].forEach((s) => { g.beginPath(); g.moveTo(300 + s * 36, 520); g.lineTo(300 + s * 62, T.top + 4); chStroke(g, 12, CH_INK); g.beginPath(); g.moveTo(300 + s * 36, 520); g.lineTo(300 + s * 62, T.top + 4); chStroke(g, 7, c2); }); }
  if (T.apron && !CH_BACK) { chPoly(g, [[250, 508], [350, 508], [358, T.bot + 14], [242, T.bot + 14]]); chFS(g, c2 === chShade(c, 0.75) ? '#f6f0e0' : c2, 6); }
  if (T.tie && !CH_BACK) { chPoly(g, [[300, T.top + 8], [286, T.top + 22], [292, T.top + 36], [286, 586], [300, 604], [314, 586], [308, T.top + 36], [314, T.top + 22]]); chFS(g, O.tieColor || '#d83a3a', 5); chPoly(g, [[300, T.top], [270, T.top + 8], [300, T.top + 30], [330, T.top + 8]]); chFS(g, '#ffffff', 5); }
  if (T.lapel && !CH_BACK) { chPoly(g, [[300, T.top + 30], [262, T.top], [248, T.top + 60], [286, 560]]); chFS(g, c2, 5); chPoly(g, [[300, T.top + 30], [338, T.top], [352, T.top + 60], [314, 560]]); chFS(g, c2, 5); }
  if (T.collar && !CH_BACK) { chPoly(g, [[300, T.top + 34], [262, T.top - 2], [252, T.top + 34]]); chFS(g, '#ffffff', 5); chPoly(g, [[300, T.top + 34], [338, T.top - 2], [348, T.top + 34]]); chFS(g, '#ffffff', 5); }
  if (T.pocket && !CH_BACK) { g.beginPath(); g.rect(246, 520, 34, 30); chStroke(g, 4); }
  if (T.patch && !CH_BACK) { chEll(g, 340, 540, 20, 20); chFS(g, '#e84a4a', 5); chEll(g, 262, 540, 12, 12); chFS(g, '#3a8ae0', 4); }
  if (T.plate) { g.beginPath(); g.moveTo(236, 500); g.lineTo(364, 500); chStroke(g, 5); g.beginPath(); g.moveTo(240, 560); g.lineTo(360, 560); chStroke(g, 5); }
  return T;
}
function chLegs(g, look, hip, foot, side, knee) {
  const B = look.bottom || { type: 'stick' }, bt = B.type === 'pants' ? 'long' : (B.type || 'stick'), limbs = look.limbs || 'skin', col = B.color || '#3a4a6a', skin = look.skin;
  const stick = limbs === 'stick' && (bt === 'stick' || bt === 'skirt' || bt === 'sarong'), end = [foot[0], foot[1] - 26], kn = knee || [(hip[0] + end[0]) / 2, (hip[1] + end[1]) / 2];
  const L1 = Math.hypot(kn[0] - hip[0], kn[1] - hip[1]), L2 = Math.hypot(end[0] - kn[0], end[1] - kn[1]), kf = L1 / ((L1 + L2) || 1) || 0.5;
  const pt = (k) => (k <= kf ? [hip[0] + (kn[0] - hip[0]) * (k / kf), hip[1] + (kn[1] - hip[1]) * (k / kf)] : [kn[0] + (end[0] - kn[0]) * ((k - kf) / (1 - kf)), kn[1] + (end[1] - kn[1]) * ((k - kf) / (1 - kf))]);
  const seg = (k0, k1, w, c, cap = 'butt') => { const pts = [pt(Math.max(0, k0))]; if (k0 < kf && k1 > kf) pts.push(kn); pts.push(pt(Math.min(1, k1))); g.beginPath(); g.moveTo(...pts[0]); pts.slice(1).forEach((q) => g.lineTo(...q)); g.lineWidth = w; g.strokeStyle = c; g.lineCap = cap; g.lineJoin = 'round'; g.stroke(); };
  if (stick) { seg(0, 1, 12, CH_INK, 'round'); return; }
  seg(-0.02, 1, 36, CH_INK, 'round'); seg(-0.02, 1, 22, skin, 'round');
  const cover = bt === 'long' ? 0.96 : bt === 'shorts' ? 0.42 : bt === 'capri' ? 0.72 : 0;
  if (cover > 0) { seg(-0.02, cover, 66, CH_INK, 'butt'); seg(-0.02, cover, 50, col, 'butt'); seg(cover - 0.07, cover, 50, chShade(col, 0.74), 'butt'); }
}
function chHips(g, look) {
  const B = look.bottom || {}, bt = B.type === 'pants' ? 'long' : B.type; if (!['long', 'shorts', 'capri'].includes(bt)) return; const col = B.color || '#3a4a6a';
  g.beginPath(); g.moveTo(246, 636); g.lineTo(354, 636); g.lineTo(362, 704); g.quadraticCurveTo(300, 722, 238, 704); g.closePath(); g.fillStyle = col; g.fill();
  g.beginPath(); g.moveTo(246, 636); g.lineTo(238, 704); chStroke(g, 8); g.beginPath(); g.moveTo(354, 636); g.lineTo(362, 704); chStroke(g, 8); g.beginPath(); g.moveTo(300, 690); g.lineTo(300, 716); chStroke(g, 4, chShade(col, 0.6));
  g.beginPath(); g.moveTo(240, 700); g.quadraticCurveTo(300, 726, 360, 700); chStroke(g, 4, CH_INK);
  if (B.belt !== false) { g.beginPath(); g.rect(238, 636, 124, 18); g.fillStyle = B.belt || chShade(col, 0.55); g.fill(); chStroke(g, 5); chEll(g, 300, 645, 9, 8); chFS(g, '#f2c230', 3); }
}
function chShoes(g, S, fx, fy, side) {
  const col = S.color || '#2f4fd8', t = S.type || 'sneaker';
  if (t === 'none') return;
  if (t === 'boots') { g.beginPath(); g.moveTo(fx - 22, fy - 52); g.lineTo(fx + 22, fy - 52); g.lineTo(fx + 24 + side * 14, fy + 6); g.quadraticCurveTo(fx + 28 + side * 30, fy + 28, fx + side * 20, fy + 30); g.lineTo(fx - 30 + side * 4, fy + 30); g.quadraticCurveTo(fx - 36, fy - 4, fx - 22, fy - 52); g.closePath(); chFS(g, col, 7); return; }
  if (t === 'sandal') { chEll(g, fx + side * 8, fy + 16, 40, 14); chFS(g, chShade(col, 1.05), 6); g.beginPath(); g.moveTo(fx - 16, fy + 8); g.lineTo(fx + 16, fy + 8); chStroke(g, 7, CH_INK); return; }
  if (t === 'formal') { chEll(g, fx + side * 10, fy + 14, 44, 19); chFS(g, col, 7); return; }
  chEll(g, fx + side * 10, fy + 12, 46, 23); chFS(g, col, 7); g.beginPath(); g.moveTo(fx + side * 10 - 36, fy + 24); g.quadraticCurveTo(fx + side * 10, fy + 32, fx + side * 10 + 36, fy + 24); chStroke(g, 4, 'rgba(255,255,255,.85)');
}
function chArm(g, side, a, look, skin, handCol, T0) {
  const O = look.outfit || {}, T = T0 || CH_TORSO[O.type] || CH_TORSO.tunic, sl = look.sleeve || O.sleeve || T.sleeve || 'none', limbs = look.limbs || 'skin', sc = O.sleeveColor || O.color || '#c8954a';
  const sh = chRad(a.sh), el = chRad(a.sh + a.el), S = [300 + side * CH_SH, CH_SHY], E = [S[0] + side * Math.sin(sh) * CH_UP, S[1] + Math.cos(sh) * CH_UP], Hd = [E[0] + side * Math.sin(el) * CH_FORE, E[1] + Math.cos(el) * CH_FORE];
  const along = (k) => { if (k <= 0.5454) { const t = k / 0.5454; return [S[0] + (E[0] - S[0]) * t, S[1] + (E[1] - S[1]) * t]; } const t = (k - 0.5454) / 0.4546; return [E[0] + (Hd[0] - E[0]) * t, E[1] + (Hd[1] - E[1]) * t]; };
  const seg = (k0, k1, w, col, cap = 'butt') => { const pts = [along(k0)]; if (k0 < 0.5454 && k1 > 0.5454) pts.push(E); pts.push(along(k1)); g.beginPath(); g.moveTo(...pts[0]); pts.slice(1).forEach((q) => g.lineTo(...q)); g.lineWidth = w; g.strokeStyle = col; g.lineJoin = 'round'; g.lineCap = cap; g.stroke(); };
  if (limbs === 'stick') { seg(0, 1, 14, CH_INK, 'round'); } else { seg(0, 1, 36, CH_INK, 'round'); seg(0, 1, 22, skin, 'round'); }
  const cover = sl === 'long' ? 0.9 : sl === 'short' ? 0.4 : 0;
  if (cover > 0) {
    const c2 = chShade(sc, 0.72), wS = 46, wC = 40;   // sleeve is a little wider at the shoulder than at the cuff
    // 1) sleeve with a rounded shoulder cap (one ink pass, one fill pass, so there is no seam inside the sleeve)
    const body = (w, col, capEnd) => { seg(0, cover, w, col, 'round'); };
    body(wS + 16, CH_INK); body(wC + 16, CH_INK); seg(0, 0.2, wS + 16, CH_INK, 'round'); seg(0.2, cover, wC + 16, CH_INK, 'butt');
    seg(0, 0.2, wS, sc, 'round'); seg(0.2, cover, wC, sc, 'butt'); seg(cover - 0.07, cover, wC, c2, 'butt');
    // 2) shoulder patch: refill the shirt colour over the torso side where the sleeve starts, so shoulder and armpit are covered by cloth
    g.save(); chTorsoPath(g, T); g.clip(); g.fillStyle = sc;
    g.beginPath(); g.moveTo(300 + side * 24, T.top - 6); g.lineTo(300 + side * 120, T.top - 6); g.lineTo(300 + side * 120, T.top + 96); g.lineTo(300 + side * 66, T.top + 112); g.lineTo(300 + side * 24, T.top + 70); g.closePath(); g.fill(); g.restore();
    // 3) armpit gusset when the arm is raised: cloth fills the gap between the sleeve underside and the torso side
    const el0 = Math.max(0, Math.min(1, (a.sh - 25) / 60));
    if (el0 > 0.02) { const un = [S[0] + side * Math.cos(sh) * 0 , S[1]], tx = 300 + side * (T.w0 / 2 - 2); g.beginPath(); g.moveTo(S[0], S[1] + 6); g.lineTo(S[0] + side * 26 * Math.sin(sh), S[1] + 24 + 8 * el0); g.lineTo(tx, T.top + 96 + 22 * el0); g.lineTo(300 + side * 56, T.top + 100); g.closePath(); g.fillStyle = sc; g.fill(); g.beginPath(); g.moveTo(S[0] + side * 26 * Math.sin(sh), S[1] + 24 + 8 * el0); g.lineTo(tx, T.top + 96 + 22 * el0); chStroke(g, 7); }
  }
  chEll(g, Hd[0], Hd[1], 25, 25); chFS(g, handCol || skin, 8); return Hd;
}
const CHX = 300, CHY = 316;
function chUnion(g, shapes, col, lw = 7) { g.lineJoin = 'round'; g.lineCap = 'round'; shapes.forEach((sh) => { g.beginPath(); sh(g); g.lineWidth = lw * 2; g.strokeStyle = CH_INK; g.stroke(); }); shapes.forEach((sh) => { g.beginPath(); sh(g); g.fillStyle = col; g.fill(); }); }
/** Hair realism: gloss band, shaded underside, flowing strand lines that follow the hair, all clipped inside the hair shape. */
function chHairDetail(g, shapes, col, o = {}) {
  const lum = (chHex(col)[0] * 0.3 + chHex(col)[1] * 0.59 + chHex(col)[2] * 0.11) / 255, dark = lum < 0.22, hi = chMix(col, '#ffffff', dark ? 0.62 : 0.42), lo = dark ? chMix(col, '#ffffff', 0.18) : chShade(col, 0.62), x = CHX, y = CHY;
  g.save(); g.beginPath(); shapes.forEach((sh) => sh(g)); g.clip(); g.lineCap = 'round';
  const grad = g.createLinearGradient(0, y - 170, 0, y + (o.low || 20)); grad.addColorStop(0, 'rgba(255,255,255,0.10)'); grad.addColorStop(0.55, 'rgba(0,0,0,0)'); grad.addColorStop(1, 'rgba(10,5,15,0.30)'); g.fillStyle = grad; g.fillRect(x - 300, y - 300, 600, 700);
  (o.strands || []).forEach((st, i) => { g.beginPath(); g.moveTo(st[0], st[1]); g.quadraticCurveTo(st[2], st[3], st[4], st[5]); g.lineWidth = 2.6 + (i % 3) * 0.9; g.strokeStyle = lo; g.globalAlpha = 0.55; g.stroke(); });
  g.globalAlpha = 1;
  (o.sheen || []).forEach((st, i) => { g.beginPath(); g.moveTo(st[0], st[1]); g.quadraticCurveTo(st[2], st[3], st[4], st[5]); g.lineWidth = 12 - i * 3; g.strokeStyle = hi; g.globalAlpha = 0.5 - i * 0.12; g.stroke(); });
  g.restore(); g.globalAlpha = 1;
}
const chDome = (top = 0, w = 0) => (g) => { const x = CHX, y = CHY; g.moveTo(x - 130 - w, y + 10); g.bezierCurveTo(x - 150 - w, y - 96 - top, x - 88, y - 158 - top, x, y - 160 - top); g.bezierCurveTo(x + 88, y - 158 - top, x + 150 + w, y - 96 - top, x + 130 + w, y + 10); };
const chHLpart = (g) => { const x = CHX, y = CHY; g.quadraticCurveTo(x + 118, y - 46, x + 80, y - 70); g.quadraticCurveTo(x + 42, y - 92, x + 4, y - 72); g.quadraticCurveTo(x - 24, y - 104, x - 80, y - 72); g.quadraticCurveTo(x - 118, y - 50, x - 130, y + 10); g.closePath(); };
const chHLcenter = (g) => { const x = CHX, y = CHY; g.quadraticCurveTo(x + 116, y - 56, x + 66, y - 82); g.quadraticCurveTo(x + 30, y - 98, x + 3, y - 68); g.quadraticCurveTo(x - 30, y - 100, x - 66, y - 82); g.quadraticCurveTo(x - 116, y - 56, x - 130, y + 10); g.closePath(); };
const chHLhigh = (g) => { const x = CHX, y = CHY; g.quadraticCurveTo(x + 112, y - 90, x + 50, y - 112); g.quadraticCurveTo(x, y - 124, x - 50, y - 112); g.quadraticCurveTo(x - 112, y - 90, x - 130, y + 10); g.closePath(); };
const chStrandsTop = (n = 9, hl = 78) => { const x = CHX, y = CHY, out = []; for (let i = 0; i < n; i++) { const u = i / (n - 1) - 0.5; out.push([x + u * 40, y - 150, x + u * 190, y - 118, x + u * 236, y - hl + Math.abs(u) * 60]); } return out; };
const chSheenTop = () => { const x = CHX, y = CHY; return [[x - 96, y - 78, x - 70, y - 144, x + 6, y - 150], [x - 70, y - 62, x - 56, y - 118, x - 6, y - 128]]; };
const chTuft = (x1, y1, x2, y2, w) => (g) => { const dx = x2 - x1, dy = y2 - y1, nx = -dy / Math.hypot(dx, dy) * w, ny = dx / Math.hypot(dx, dy) * w; g.moveTo(x1 + nx, y1 + ny); g.quadraticCurveTo(x1 + dx * 0.55 + nx * 0.5, y1 + dy * 0.55 + ny * 0.5, x2, y2); g.quadraticCurveTo(x1 + dx * 0.5 - nx * 0.4, y1 + dy * 0.5 - ny * 0.4, x1 - nx, y1 - ny); g.closePath(); };
// Ellipse as a path shape: the moveTo first is REQUIRED — without it, when
// several shapes share one path (chHairDetail's clip), the canvas joins the
// previous subpath's end to the ellipse start with a straight line, which
// lands across the forehead as a visible diagonal shadow band (found v1.15:
// kidbuns/topknot front). chTuft shapes already moveTo first, so they are safe.
const chEllShape = (cx, cy, rx, ry, rot = 0) => (g) => { g.moveTo(cx + rx * Math.cos(rot), cy + rx * Math.sin(rot)); g.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2); };
// v1.15 (characters back to 2D): the v1.12–v1.14 style names from the 3D era
// map onto 2D shapes in the same silhouette language as this engine (dome +
// hairline) — forehead always covered (v1.12 rule). The 3D strand system is
// NOT moved to 2D; these are plain 2D variants, drawn with the helpers above.
const CH_HAIR2D = {
  sidepart: 'side', quiff: 'quiff', pompadour: 'pompadour', undercut: 'side',
  twoblock: 'side', comma: 'side', curtain: 'bangs', buzz: 'buzz', crop: 'buzz',
  wolfcut: 'wavy', wavy: 'wavy', topknot: 'topknot', bowl: 'bowl',
  kidspiky: 'spiky', kidcurly: 'curly', kidbuns: 'kidbuns', lowbun: 'lowbun',
  grandpa: 'elder', balding: 'balding', 'grandma-bun': 'bun', 'grandma-bob': 'bob',
  cepak: 'cepak', flattop: 'flattop',
};
function chHair(g, H, skin, back) {
  if (!H || !H.style || H.style === 'none') return; const c = H.color || '#3a2a1a', s = CH_HAIR2D[H.style] || H.style, x = CHX, y = CHY;
  const sideburn = (d) => chTuft(x + d * 120, y - 6, x + d * 126, y + 44, 15);
  if (back) {
    let sh = [], det = { low: 60, strands: [] };
    if (s === 'long' || s === 'bob') { const bot = s === 'long' ? 270 : 128; sh = [(g) => { g.moveTo(x - 134, y - 30); g.bezierCurveTo(x - 168, y + bot * 0.4, x - 150, y + bot * 0.8, x - 146, y + bot); for (let i = 0; i <= 5; i++) g.quadraticCurveTo(x - 146 + (i + 0.5) * 48.7, y + bot + (i % 2 ? 4 : 26), x - 146 + (i + 1) * 48.7, y + bot + (i % 2 ? 22 : 6)); g.bezierCurveTo(x + 150, y + bot * 0.8, x + 168, y + bot * 0.4, x + 134, y - 30); g.closePath(); }];
      for (let i = -3; i <= 3; i++) det.strands.push([x + i * 38, y - 10, x + i * 46, y + bot * 0.5, x + i * 44 + (i % 2) * 8, y + bot - 10]); }
    if (s === 'ponytail') { sh = [(g) => { g.moveTo(x + 104, y - 84); g.bezierCurveTo(x + 232, y - 112, x + 268, y + 70, x + 176, y + 170); g.bezierCurveTo(x + 200, y + 50, x + 170, y - 6, x + 98, y - 22); g.closePath(); }]; det.strands = [[x + 124, y - 80, x + 214, y - 20, x + 190, y + 120], [x + 130, y - 60, x + 232, y + 10, x + 196, y + 140]]; }
    if (s === 'pigtails') { sh = [-1, 1].map((d) => (g) => { g.moveTo(x + d * 118, y - 20); g.bezierCurveTo(x + d * 188, y - 30, x + d * 206, y + 100, x + d * 168, y + 120); g.bezierCurveTo(x + d * 150, y + 70, x + d * 140, y + 30, x + d * 112, y + 22); g.closePath(); }); det.strands = [-1, 1].flatMap((d) => [[x + d * 136, y - 6, x + d * 190, y + 40, x + d * 170, y + 100], [x + d * 128, y + 10, x + d * 170, y + 50, x + d * 156, y + 92]]); }
    if (s === 'afro') { sh = [(g) => { g.ellipse(x, y - 44, 176, 158, 0, 0, Math.PI * 2); }]; for (let i = 0; i < 14; i++) { const a = i * 0.45; det.strands.push([x + Math.cos(a) * 60, y - 44 + Math.sin(a) * 50, x + Math.cos(a + 0.4) * 130, y - 44 + Math.sin(a + 0.4) * 110, x + Math.cos(a + 0.2) * 168, y - 44 + Math.sin(a + 0.2) * 150]); } }
    if (s === 'bun') { sh = [(g) => { g.ellipse(x, y - 160, 58, 52, 0, 0, Math.PI * 2); }]; det.strands = [[x - 40, y - 176, x, y - 210, x + 40, y - 176], [x - 30, y - 150, x, y - 184, x + 30, y - 150]]; }
    if (s === 'elder') { sh = [-1, 1].map((d) => (g) => { g.ellipse(x + d * 124, y + 6, 32, 54, d * 0.1, 0, Math.PI * 2); }); det.strands = [-1, 1].flatMap((d) => [[x + d * 112, y - 30, x + d * 148, y + 6, x + d * 120, y + 46]]); }
    if (s === 'kidbuns') { sh = [-1, 1].map((d) => chEllShape(x + d * 96, y - 128, 30, 28)); }
    if (s === 'topknot') { sh = [chEllShape(x, y - 172, 34, 30)]; }
    if (!sh.length) return; chUnion(g, sh, c, 7); chHairDetail(g, sh, c, det); if (s === 'bun') { g.beginPath(); g.moveTo(x - 62, y - 128); g.quadraticCurveTo(x, y - 108, x + 62, y - 128); chStroke(g, 12, chShade(c, 0.6)); }
    return;
  }
  const parted = ['short', 'spiky', 'side', 'bangs'].includes(s), hl = s === 'elder' || s === 'mohawk' ? chHLhigh : parted ? chHLpart : chHLcenter;
  let sh = [(g) => { chDome(s === 'afro' ? 14 : 0)(g); hl(g); }];
  if (['short', 'side', 'bangs'].includes(s)) sh.push(sideburn(-1), sideburn(1));
  if (s === 'spiky') { sh.unshift(...[[-100, 1.0], [-72, 1.35], [-40, 1.15], [-8, 1.55], [26, 1.2], [58, 1.45], [90, 1.05]].map(([ox, k]) => chTuft(x + ox, y - 120, x + ox * 1.28 + 6, y - 120 - 94 * k, 26))); sh.push(sideburn(-1), sideburn(1)); }
  if (s === 'curly') { sh = [(g) => { chDome(-6)(g); chHLcenter(g); }]; for (let i = 0; i < 9; i++) { const a = Math.PI + (i / 8) * Math.PI, cx0 = x + Math.cos(a) * 118, cy0 = y - 8 + Math.sin(a) * 126; sh.push((g) => { g.moveTo(cx0 + 38, cy0); g.arc(cx0, cy0, 38, 0, Math.PI * 2); }); } }
  if (s === 'mohawk') { sh = [(g) => { g.moveTo(x - 40, y - 110); g.quadraticCurveTo(x - 46, y - 190, x - 22, y - 250); g.quadraticCurveTo(x - 6, y - 210, x, y - 262); g.quadraticCurveTo(x + 8, y - 212, x + 24, y - 250); g.quadraticCurveTo(x + 48, y - 190, x + 40, y - 110); g.quadraticCurveTo(x, y - 94, x - 40, y - 110); g.closePath(); }]; }
  if (s === 'elder') sh = [(g) => { chDome(-24)(g); chHLhigh(g); }];
  // v1.15 2D variants (see CH_HAIR2D above): same dome + hairline language.
  if (s === 'quiff') { sh = [(g) => { chDome(16)(g); chHLcenter(g); }, chTuft(x - 30, y - 140, x + 10, y - 200, 26)]; }
  if (s === 'pompadour') { sh = [(g) => { chDome(26)(g); chHLcenter(g); }, chTuft(x - 40, y - 150, x + 20, y - 224, 34)]; }
  if (s === 'buzz' || s === 'cepak') { sh = [(g) => { chDome(-16)(g); (s === 'cepak' ? chHLpart : chHLhigh)(g); }]; }
  if (s === 'wavy') { sh = [(g) => { chDome(0)(g); chHLcenter(g); }, chTuft(x - 128, y - 20, x - 136, y + 30, 14), chTuft(x + 128, y - 20, x + 136, y + 30, 14)]; } // v1.15: shorter, narrower side locks — the old 70px tufts read as dark flags at the ears
  if (s === 'bowl') { sh = [(g) => { g.moveTo(x - 130, y + 10); g.lineTo(x - 128, y - 96); g.quadraticCurveTo(x, y - 158, x + 128, y - 96); g.lineTo(x + 130, y + 10); g.quadraticCurveTo(x + 84, y - 66, x, y - 74); g.quadraticCurveTo(x - 84, y - 66, x - 130, y + 10); g.closePath(); }]; }
  if (s === 'topknot') { sh = [(g) => { chDome(0)(g); chHLcenter(g); }, chEllShape(x, y - 172, 34, 30)]; }
  if (s === 'kidbuns') { sh = [(g) => { chDome(0)(g); chHLcenter(g); }, chEllShape(x - 96, y - 128, 30, 28), chEllShape(x + 96, y - 128, 30, 28)]; }
  if (s === 'lowbun') { sh = [(g) => { chDome(0)(g); chHLcenter(g); }]; }
  // v1.15 fix #2: the thin crescent ALSO read as a headband — a band across
  // the forehead with ink on both edges is a headband by definition. Real
  // balding hair is a thin cap hugging the CROWN: outer edge = the head's
  // own top arc (shares the head outline, no double line), inner edge =
  // the hairline 14px below. No side patches — the crescent's ends reach
  // the temples by themselves.
  if (s === 'balding') { sh = [(g) => { g.moveTo(x - 126, y - 20); g.bezierCurveTo(x - 148, y - 96, x - 88, y - 158, x, y - 160); g.bezierCurveTo(x + 88, y - 158, x + 148, y - 96, x + 126, y - 20); g.lineTo(x + 126, y - 36); g.bezierCurveTo(x + 130, y - 100, x + 80, y - 144, x, y - 146); g.bezierCurveTo(x - 80, y - 144, x - 130, y - 100, x - 126, y - 36); g.closePath(); }]; }
  if (s === 'flattop') { sh = [(g) => { g.moveTo(x - 128, y + 10); g.lineTo(x - 128, y - 108); g.lineTo(x + 128, y - 108); g.lineTo(x + 128, y + 10); g.quadraticCurveTo(x + 84, y - 70, x, y - 78); g.quadraticCurveTo(x - 84, y - 70, x - 128, y + 10); g.closePath(); }]; }
  chUnion(g, sh, c, 7);
  const det = { strands: s === 'balding' ? [] : s === 'spiky' ? chStrandsTop(11, 76).concat([[x - 60, y - 140, x - 70, y - 190, x - 66, y - 214], [x + 20, y - 150, x + 30, y - 200, x + 30, y - 218]]) : s === 'mohawk' ? [[x - 20, y - 120, x - 24, y - 190, x - 14, y - 236], [x + 20, y - 120, x + 24, y - 190, x + 14, y - 236], [x, y - 120, x, y - 190, x, y - 244]] : chStrandsTop(s === 'afro' || s === 'curly' || s === 'buzz' || s === 'cepak' ? 7 : 11, parted ? 78 : 82), sheen: s === 'mohawk' ? [[x - 18, y - 130, x - 20, y - 200, x - 8, y - 236]] : chSheenTop(), low: -10 };
  chHairDetail(g, sh, c, det);
  if (s === 'short' || s === 'side' || s === 'bangs') { g.beginPath(); g.moveTo(x + 4, y - 74); g.quadraticCurveTo(x - 20, y - 114, x - 60, y - 150); chStroke(g, 4, chShade(c, 0.55)); }   // the parting
}
/** Hair seen from behind (third-person camera): a full dome with a crown swirl, plus the back/length of each style. */
function chHairBackView(g, H, skin) {
  if (!H || !H.style || H.style === 'none') return; const c = H.color || '#3a2a1a', s = CH_HAIR2D[H.style] || H.style, x = CHX, y = CHY + 6;
  const dome = (g) => { g.ellipse(x, y - 4, 132, 128, 0, 0, Math.PI * 2); };
  let sh = [dome], low = 0;
  if (s === 'balding') sh = [-1, 1].map((d) => chEllShape(x + d * 122, y + 10, 30, 50, d * 0.1)); // bare crown + side ring only
  if (s === 'lowbun') sh.push(chEllShape(x, y + 118, 44, 36)); // nape bun, pokes out under the dome
  if (s === 'kidbuns') [-1, 1].forEach((d) => sh.push(chEllShape(x + d * 96, y - 120, 30, 28)));
  if (s === 'topknot') sh.push(chEllShape(x, y - 150, 32, 28));
  if (s === 'long' || s === 'bob') { const bot = s === 'long' ? 250 : 120; sh.push((g) => { g.moveTo(x - 128, y - 10); g.bezierCurveTo(x - 160, y + bot * 0.5, x - 140, y + bot * 0.85, x - 130, y + bot); for (let i = 0; i <= 5; i++) g.quadraticCurveTo(x - 130 + (i + 0.5) * 52, y + bot + (i % 2 ? 2 : 24), x - 130 + (i + 1) * 52, y + bot + (i % 2 ? 20 : 6)); g.bezierCurveTo(x + 140, y + bot * 0.85, x + 160, y + bot * 0.5, x + 128, y - 10); g.closePath(); }); }
  if (s === 'ponytail') sh.push((g) => { g.moveTo(x - 24, y - 70); g.bezierCurveTo(x - 100, y - 20, x - 90, y + 130, x - 20, y + 200); g.bezierCurveTo(x + 40, y + 120, x + 60, y - 10, x + 24, y - 70); g.closePath(); });
  if (s === 'pigtails') [-1, 1].forEach((d) => sh.push((g) => { g.moveTo(x + d * 110, y - 40); g.bezierCurveTo(x + d * 192, y - 30, x + d * 206, y + 110, x + d * 164, y + 130); g.bezierCurveTo(x + d * 146, y + 78, x + d * 132, y + 30, x + d * 104, y + 8); g.closePath(); }));
  if (s === 'afro') sh = [(g) => { g.ellipse(x, y - 40, 176, 160, 0, 0, Math.PI * 2); }];
  if (s === 'bun') sh.push((g) => { g.ellipse(x, y - 146, 58, 52, 0, 0, Math.PI * 2); });
  if (s === 'spiky') [-100, -66, -30, 6, 40, 76, 106].forEach((ox, i) => sh.unshift(chTuft(x + ox, y - 100, x + ox * 1.25, y - 100 - 70 - (i % 3) * 18, 24)));
  if (s === 'mohawk') sh = [(g) => { g.moveTo(x - 36, y + 50); g.quadraticCurveTo(x - 46, y - 120, x - 20, y - 230); g.quadraticCurveTo(x, y - 190, x + 20, y - 230); g.quadraticCurveTo(x + 46, y - 120, x + 36, y + 50); g.closePath(); }];
  if (s === 'elder') sh = [(g) => { g.ellipse(x, y + 20, 132, 100, 0, 0, Math.PI * 2); }];
  if (s === 'curly') for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, cx0 = x + Math.cos(a) * 116, cy0 = y - 6 + Math.sin(a) * 112; sh.push((g) => { g.moveTo(cx0 + 34, cy0); g.arc(cx0, cy0, 34, 0, Math.PI * 2); }); }
  chUnion(g, sh, c, 7);
  const strands = []; for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; strands.push([x + Math.cos(a) * 10, y - 70 + Math.sin(a) * 10, x + Math.cos(a + 0.5) * 70, y - 70 + Math.sin(a + 0.5) * 70, x + Math.cos(a + 0.25) * 128, y - 60 + Math.sin(a + 0.25) * 124]); }
  chHairDetail(g, sh, c, { strands, sheen: [[x - 92, y - 40, x - 70, y - 118, x + 20, y - 124]], low: 100 });
  g.beginPath(); g.arc(x, y - 70, 7, 0, 7); g.fillStyle = chShade(c, 0.6); g.fill();   // crown swirl
}
function chHatBack(g, Ht) {
  if (!Ht || Ht.type !== 'hijab') return; const cx = 300, cy = 316, col = Ht.color && Ht.color !== '#e8cf8a' ? Ht.color : '#e060a8';
  // Hijab from behind: a cap over the head (head is 264 wide) draping over the shoulders down to the torso top (456). Was 400 wide and down to cy+250 (waist), which read as a giant faceless balloon.
  g.beginPath(); g.moveTo(cx, cy - 160); g.bezierCurveTo(cx - 150, cy - 160, cx - 156, cy + 40, cx - 132, cy + 140); g.lineTo(cx + 132, cy + 140); g.bezierCurveTo(cx + 156, cy + 40, cx + 150, cy - 160, cx, cy - 160); g.closePath(); chFS(g, col, 8);
}
function chHat(g, Ht, skin) {
  if (!Ht || !Ht.type) return; const c = Ht.color || '#e8cf8a', c2 = Ht.band || chShade(c, 0.7), cx = 300, cy = 316, t = Ht.type;
  if (t === 'straw') { chEll(g, cx, cy - 98, 150, 34); chFS(g, c, 8); g.beginPath(); g.moveTo(cx - 90, cy - 104); g.bezierCurveTo(cx - 90, cy - 190, cx + 90, cy - 190, cx + 90, cy - 104); g.closePath(); chFS(g, c, 8); g.beginPath(); g.moveTo(cx - 88, cy - 118); g.quadraticCurveTo(cx, cy - 96, cx + 88, cy - 118); chStroke(g, 22, c2); g.beginPath(); g.moveTo(cx - 90, cy - 104); g.bezierCurveTo(cx - 90, cy - 190, cx + 90, cy - 190, cx + 90, cy - 104); chStroke(g, 8); }
  if (t === 'cap') { g.beginPath(); g.moveTo(cx - 118, cy - 70); g.bezierCurveTo(cx - 118, cy - 200, cx + 118, cy - 200, cx + 118, cy - 70); g.closePath(); chFS(g, c, 8); if (!CH_BACK) { g.beginPath(); g.moveTo(cx + 40, cy - 74); g.quadraticCurveTo(cx + 150, cy - 90, cx + 190, cy - 56); g.quadraticCurveTo(cx + 120, cy - 44, cx + 40, cy - 60); g.closePath(); chFS(g, c2, 7); } chEll(g, cx, cy - 160, 12, 10); chFS(g, c2, 5); } // (v2.2, hat-fit): button was at cy-190, ~20 px above the dome top (fill top measured cy-158) — floating. Now cy-160, half-buried in the dome.
  if (t === 'beanie') { g.beginPath(); g.moveTo(cx - 126, cy - 56); g.bezierCurveTo(cx - 130, cy - 210, cx + 130, cy - 210, cx + 126, cy - 56); g.closePath(); chFS(g, c, 8); g.beginPath(); g.rect(cx - 130, cy - 86, 260, 40); chFS(g, c2, 8); chEll(g, cx, cy - 196, 24, 24); chFS(g, c2, 6); }
  if (t === 'peci') { g.beginPath(); g.moveTo(cx - 100, cy - 78); g.lineTo(cx - 90, cy - 170); g.lineTo(cx + 90, cy - 170); g.lineTo(cx + 100, cy - 78); g.closePath(); chFS(g, c === '#e8cf8a' ? '#1d1a22' : c, 8); }
  if (t === 'hijab' && !CH_BACK) { g.beginPath(); g.moveTo(cx - 126, cy - 40); g.quadraticCurveTo(cx, cy - 120, cx + 126, cy - 40); chStroke(g, 14, CH_INK); g.beginPath(); g.moveTo(cx - 126, cy - 40); g.quadraticCurveTo(cx, cy - 120, cx + 126, cy - 40); chStroke(g, 8, Ht.color && Ht.color !== '#e8cf8a' ? Ht.color : '#e060a8'); }
  if (t === 'hardhat') { g.beginPath(); g.moveTo(cx - 124, cy - 68); g.bezierCurveTo(cx - 124, cy - 210, cx + 124, cy - 210, cx + 124, cy - 68); g.closePath(); chFS(g, c === '#e8cf8a' ? '#f2c230' : c, 8); g.beginPath(); g.rect(cx - 150, cy - 82, 300, 24); chFS(g, c === '#e8cf8a' ? '#f2c230' : c, 8); g.beginPath(); g.rect(cx - 14, cy - 205, 28, 130); chStroke(g, 6); }
  if (t === 'chef') { chEll(g, cx, cy - 170, 90, 70); chFS(g, '#ffffff', 8); chEll(g, cx - 70, cy - 150, 50, 50); chFS(g, '#ffffff', 8); chEll(g, cx + 70, cy - 150, 50, 50); chFS(g, '#ffffff', 8); g.beginPath(); g.rect(cx - 100, cy - 112, 200, 50); chFS(g, '#ffffff', 8); }
  if (t === 'top') { g.beginPath(); g.rect(cx - 80, cy - 250, 160, 160); chFS(g, c === '#e8cf8a' ? '#222' : c, 8); chEll(g, cx, cy - 92, 140, 28); chFS(g, c === '#e8cf8a' ? '#222' : c, 8); g.beginPath(); g.rect(cx - 80, cy - 140, 160, 30); chFS(g, '#d83a3a', 6); }
  if (t === 'crown') { g.beginPath(); g.moveTo(cx - 100, cy - 86); g.lineTo(cx - 108, cy - 190); g.lineTo(cx - 50, cy - 140); g.lineTo(cx, cy - 210); g.lineTo(cx + 50, cy - 140); g.lineTo(cx + 108, cy - 190); g.lineTo(cx + 100, cy - 86); g.closePath(); chFS(g, '#f2c230', 8); [[-100, -190], [0, -210], [100, -190]].forEach(([x, y]) => { chEll(g, cx + x, cy + y, 11, 11); chFS(g, '#e84a4a', 4); }); }
  if (t === 'wizard') { g.beginPath(); g.moveTo(cx - 140, cy - 76); g.lineTo(cx + 20, cy - 330); g.lineTo(cx + 140, cy - 76); g.quadraticCurveTo(cx, cy - 50, cx - 140, cy - 76); g.closePath(); chFS(g, c === '#e8cf8a' ? '#4a3aa8' : c, 8); chEll(g, cx, cy - 76, 160, 26); chFS(g, c === '#e8cf8a' ? '#4a3aa8' : c, 8); g.fillStyle = '#f2c230'; [[0, -170], [40, -250]].forEach(([x, y]) => { g.beginPath(); g.arc(cx + x, cy + y, 9, 0, 7); g.fill(); }); }
  if (t === 'cowboy') { chEll(g, cx, cy - 90, 170, 36); chFS(g, c === '#e8cf8a' ? '#9a6a3a' : c, 8); g.beginPath(); g.moveTo(cx - 90, cy - 96); g.quadraticCurveTo(cx - 100, cy - 190, cx - 40, cy - 160); g.quadraticCurveTo(cx, cy - 190, cx + 40, cy - 160); g.quadraticCurveTo(cx + 100, cy - 190, cx + 90, cy - 96); g.closePath(); chFS(g, c === '#e8cf8a' ? '#9a6a3a' : c, 8); }
  if (t === 'headband') { g.beginPath(); g.moveTo(cx - 124, cy - 54); g.quadraticCurveTo(cx, cy - 100, cx + 124, cy - 54); chStroke(g, 26, CH_INK); g.beginPath(); g.moveTo(cx - 124, cy - 54); g.quadraticCurveTo(cx, cy - 100, cx + 124, cy - 54); chStroke(g, 15, c === '#e8cf8a' ? '#e84a4a' : c); }
  if (t === 'grad') { chPoly(g, [[cx - 150, cy - 112], [cx, cy - 160], [cx + 150, cy - 112], [cx, cy - 66]]); chFS(g, '#22222a', 8); g.beginPath(); g.moveTo(cx + 110, cy - 116); g.lineTo(cx + 130, cy - 40); chStroke(g, 5, '#f2c230'); }
  if (t === 'party') { chPoly(g, [[cx - 60, cy - 84], [cx + 60, cy - 84], [cx, cy - 250]]); chFS(g, c === '#e8cf8a' ? '#e060a8' : c, 8); chEll(g, cx, cy - 252, 16, 16); chFS(g, '#f2c230', 5); }
  if (t === 'helmet') { chEll(g, cx, cy + 4, 156, 160); g.fillStyle = 'rgba(190,230,255,.28)'; g.fill(); chStroke(g, 10, '#e8eef4'); g.beginPath(); g.arc(cx, cy + 4, 140, 3.6, 4.5); chStroke(g, 12, 'rgba(255,255,255,.7)'); }
}
function chAcc(g, name, ctx) {
  const { skin } = ctx;
  if (name === 'scarf') { g.beginPath(); g.roundRect(222, 440, 156, 34, 14); chFS(g, ctx.accColor || '#e84a4a', 7); g.beginPath(); g.roundRect(330, 460, 32, 90, 10); chFS(g, ctx.accColor || '#e84a4a', 7); }
  if (name === 'bowtie') { chPoly(g, [[300, 468], [262, 448], [262, 488]]); chFS(g, '#d83a3a', 6); chPoly(g, [[300, 468], [338, 448], [338, 488]]); chFS(g, '#d83a3a', 6); chEll(g, 300, 468, 10, 10); chFS(g, '#a82828', 5); }
  if (name === 'necklace') { g.beginPath(); g.arc(300, 440, 56, 0.25, Math.PI - 0.25); chStroke(g, 5, '#f2c230'); chEll(g, 300, 498, 11, 11); chFS(g, '#e84a4a', 4); }
  if (name === 'stethoscope') { g.beginPath(); g.moveTo(256, 446); g.bezierCurveTo(240, 560, 360, 560, 344, 446); chStroke(g, 12, CH_INK); g.beginPath(); g.moveTo(256, 446); g.bezierCurveTo(240, 560, 360, 560, 344, 446); chStroke(g, 6, '#8a9aaa'); chEll(g, 300, 566, 18, 18); chFS(g, '#cfd8dc', 6); }
  if (name === 'badge') { g.beginPath(); g.roundRect(330, 520, 40, 52, 6); chFS(g, '#ffffff', 5); g.beginPath(); g.moveTo(336, 548); g.lineTo(364, 548); chStroke(g, 4); }
  if (name === 'lanyard') { g.beginPath(); g.moveTo(262, 452); g.lineTo(300, 560); g.lineTo(338, 452); chStroke(g, 6, '#3a8ae0'); g.beginPath(); g.roundRect(280, 556, 40, 52, 6); chFS(g, '#ffffff', 5); }
  if (name === 'toolbelt') { g.beginPath(); g.rect(212, 622, 176, 26); chFS(g, '#8a5a30', 6); g.beginPath(); g.rect(330, 626, 30, 40); chFS(g, '#c8954a', 5); }
}
function chFaceAcc(g, name, ex, ey, face) {
  if (name === 'glasses') { [-1, 1].forEach((s) => { chEll(g, ex + s * 46, ey - 6, 34, 31); g.fillStyle = 'rgba(255,255,255,.18)'; g.fill(); chStroke(g, 6); }); g.beginPath(); g.moveTo(ex - 12, ey - 10); g.lineTo(ex + 12, ey - 10); chStroke(g, 6); }
  if (name === 'sunglasses') { [-1, 1].forEach((s) => { g.beginPath(); g.roundRect(ex + s * 46 - 36, ey - 30, 72, 46, 14); chFS(g, '#17121a', 6); g.beginPath(); g.moveTo(ex + s * 46 - 22, ey - 12); g.lineTo(ex + s * 46 - 6, ey - 12); chStroke(g, 5, 'rgba(255,255,255,.7)'); }); g.beginPath(); g.moveTo(ex - 10, ey - 8); g.lineTo(ex + 10, ey - 8); chStroke(g, 6); }
  if (name === 'goggles') { [-1, 1].forEach((s) => { chEll(g, ex + s * 46, ey - 70, 34, 30); g.fillStyle = 'rgba(120,220,255,.55)'; g.fill(); chStroke(g, 7); }); g.beginPath(); g.moveTo(ex - 120, ey - 74); g.lineTo(ex + 120, ey - 74); chStroke(g, 8, '#e08a2a'); }
  if (name === 'mask') { g.beginPath(); g.moveTo(ex - 92, ey + 22); g.quadraticCurveTo(ex, ey + 10, ex + 92, ey + 22); g.lineTo(ex + 78, ey + 112); g.quadraticCurveTo(ex, ey + 130, ex - 78, ey + 112); g.closePath(); chFS(g, '#e8f4fa', 6); }
  if (name === 'mustache') { g.beginPath(); g.moveTo(ex, ey + 50); g.quadraticCurveTo(ex - 34, ey + 28, ex - 74, ey + 50); g.quadraticCurveTo(ex - 40, ey + 66, ex, ey + 58); g.quadraticCurveTo(ex + 40, ey + 66, ex + 74, ey + 50); g.quadraticCurveTo(ex + 34, ey + 28, ex, ey + 50); g.closePath(); chFS(g, face.hairColor || '#3a2a1a', 6); }
  if (name === 'beard') { g.beginPath(); g.moveTo(ex - 118, ey + 30); g.quadraticCurveTo(ex - 110, ey + 170, ex, ey + 168); g.quadraticCurveTo(ex + 110, ey + 170, ex + 118, ey + 30); g.quadraticCurveTo(ex + 60, ey + 62, ex, ey + 60); g.quadraticCurveTo(ex - 60, ey + 62, ex - 118, ey + 30); g.closePath(); chFS(g, face.hairColor || '#3a2a1a', 7); }
  if (name === 'eyepatch') { chEll(g, ex + 46, ey, 32, 30); chFS(g, '#17121a', 5); g.beginPath(); g.moveTo(ex - 120, ey - 40); g.lineTo(ex + 120, ey - 16); chStroke(g, 5); }
  if (name === 'flower') { for (let i = 0; i < 5; i++) { const a = i * 1.2566; chEll(g, ex + 80 + Math.cos(a) * 16, ey - 100 + Math.sin(a) * 16, 12, 12); chFS(g, '#ff8fb8', 4); } chEll(g, ex + 80, ey - 100, 8, 8); chFS(g, '#f2c230', 4); }
  if (name === 'freckles') { g.fillStyle = 'rgba(150,90,50,.6)'; [[-60, 26], [-46, 34], [-72, 36], [60, 26], [46, 34], [72, 36]].forEach(([x, y]) => { g.beginPath(); g.arc(ex + x, ey + y, 3.2, 0, 7); g.fill(); }); }
}
function chFaceBase(g, F, P, skin, look) {
  const cx = 300 + P.turn * 26 + (P.lookX || 0) * 46, cy = 322 + P.headNod * 0.9 + (P.lookY || 0) * 30, ex = [cx - 46 + F.eyeX * 5, cx + 46 + F.eyeX * 5], ey = cy - 6 + F.eyeY * 4, open = chClamp(F.eyeOpen * (1 - F.blink), 0, 1.4), hap = chClamp(F.happy);
  chFaceAcc(g, 'freckles', cx, cy, {}); (look.acc || []).forEach((n) => { if (['mustache', 'beard', 'eyepatch', 'mask'].includes(n)) chFaceAcc(g, n, cx, cy, { hairColor: look.hair && look.hair.color }); });
  if (F.blush > 0.01) { g.fillStyle = `rgba(255,120,150,${chClamp(0.62 * F.blush)})`; [-1, 1].forEach((s) => { chEll(g, cx + s * 78, cy + 40, 24, 14); g.fill(); }); }
  [-1, 1].forEach((s, i) => {
    const x = ex[i];
    if (F.wide > 0.05) { chEll(g, x, ey, 25 * F.wide + 14 * (1 - F.wide), 28 * F.wide + 21 * (1 - F.wide)); g.fillStyle = `rgba(255,255,255,${F.wide})`; g.fill(); if (F.wide > 0.4) chStroke(g, 5); }
    if (hap < 1) { g.save(); g.globalAlpha = 1 - hap; chEll(g, x, ey, 13.5, 21 * Math.max(0.06, open)); g.fillStyle = CH_INK; g.fill(); if (open > 0.4) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 4, ey - 7 * open, 5.2, 0, 7); g.fill(); g.beginPath(); g.arc(x - 4, ey + 8 * open, 2.4, 0, 7); g.fill(); } g.restore(); }
    if (hap > 0) { g.save(); g.globalAlpha = hap; g.beginPath(); g.arc(x, ey + 8, 17, Math.PI * 1.12, Math.PI * 1.88); chStroke(g, 7); g.restore(); }
    if (Math.abs(F.browAngle) > 2 || Math.abs(F.browY) > 2) { const by = ey - 40 + F.browY, ia = F.browAngle * 0.55, oa = -F.browAngle * 0.4; const inner = [x - s * 0 + (i ? -16 : 16), by + ia], outer = [x + (i ? 18 : -18), by + oa]; g.beginPath(); g.moveTo(...inner); g.lineTo(...outer); chStroke(g, 7); }
  });
  if (F.tear > 0.05) { g.fillStyle = `rgba(110,200,255,${F.tear})`; chEll(g, ex[1] + 14, ey + 38 + Math.max(0, F.tear) * 4, 7, 12); g.fill(); }
  if (F.sweat > 0.05) { g.fillStyle = `rgba(120,210,255,${F.sweat})`; g.beginPath(); g.moveTo(cx + 108, cy - 70); g.quadraticCurveTo(cx + 132, cy - 30, cx + 108, cy - 28); g.quadraticCurveTo(cx + 84, cy - 30, cx + 108, cy - 70); g.fill(); chStroke(g, 4); }
  if (!(look.acc || []).includes('mask')) {
    const my = cy + 64, w = 28 * F.mouthW, c = F.mouthCurve, o = chClamp(F.mouthOpen);
    if (o > 0.06) { const h = 8 + o * 34; g.beginPath(); g.moveTo(cx - w * 1.1, my - 2 + (c < 0 ? 4 : -2)); g.quadraticCurveTo(cx, my - 6 - c * 8 + (c > 0 ? 0 : 6), cx + w * 1.1, my - 2 + (c < 0 ? 4 : -2)); g.quadraticCurveTo(cx + w * 0.9, my + h + c * 8, cx, my + h + 4 + c * 8); g.quadraticCurveTo(cx - w * 0.9, my + h + c * 8, cx - w * 1.1, my - 2 + (c < 0 ? 4 : -2)); g.closePath(); g.fillStyle = '#6a1a26'; g.fill(); if (o > 0.4) { chEll(g, cx, my + h * 0.8, w * 0.5, h * 0.2); g.fillStyle = '#ff8a9a'; g.fill(); } chStroke(g, 6); }
    else { g.beginPath(); g.moveTo(cx - w, my); g.quadraticCurveTo(cx, my + c * 26, cx + w, my); chStroke(g, 7); }
  }
  (look.acc || []).forEach((n) => { if (['glasses', 'sunglasses', 'goggles', 'flower'].includes(n)) chFaceAcc(g, n, cx, cy, {}); });
}

/** Face with head-turn compression: when the head turns left/right or up/down the features squeeze a little around their centre. */
function chFace(g, F, P, skin, look) { const lx = Math.abs(P.lookX || 0), ly = Math.abs(P.lookY || 0), cx = 300 + P.turn * 26 + (P.lookX || 0) * 46, cy = 322 + P.headNod * 0.9 + (P.lookY || 0) * 30; g.save(); g.translate(cx, cy); g.scale(1 - 0.2 * lx, 1 - 0.1 * ly); g.translate(-cx, -cy); chFaceBase(g, F, P, skin, look); g.restore(); }
/** Draw a character card. opts: { look, pose, face, facing (1|-1), pose names allowed via poseName/faceName }. */
export const charFront = (p, o = {}) => {
  CH_BACK = o.view === 'back';
  const g = p.g, look = { skin: '#ffffff', outfit: { type: 'tunic', color: '#c8954a' }, bottom: { type: 'stick' }, shoes: { type: 'sneaker', color: '#2f4fd8' }, acc: [], ...(o.look || {}) };
  const P = { ...CH_POSE0, ...(o.pose || {}) }, F = { ...CH_FACE0, ...chMood(o.mood), ...chMood(look.mood), ...(o.face || {}) }, skin = look.skin, O = look.outfit, HIP = 652, facing = o.facing === -1 ? -1 : 1;
  const armL = { ...CH_POSE0.armL, ...(P.armL || {}) }, armR = { ...CH_POSE0.armR, ...(P.armR || {}) }, lL = { ...CH_POSE0.legL, ...(P.legL || {}) }, lR = { ...CH_POSE0.legR, ...(P.legR || {}) };
  g.save(); g.translate(300, 0); g.scale(facing, 1); g.translate(-300, 0); g.translate(300, 960); g.scale(P.sx, P.sy); g.translate(-300, -960 + P.bob);
  const acc = look.acc || [], T0 = CH_TORSO[O.type] || CH_TORSO.tunic, SIT = chClamp(P.sit || 0), CRO = chClamp(P.crouch || 0), drop = SIT * 108 + CRO * 118;
  g.save(); g.translate(0, drop);
  if (acc.includes('cape') && !CH_BACK) { g.beginPath(); g.moveTo(236, 452); g.lineTo(364, 452); g.lineTo(420, 860); g.quadraticCurveTo(300, 900, 180, 860); g.closePath(); chFS(g, look.capeColor || '#d83a3a', 8); }
  if (acc.includes('backpack') && !CH_BACK) { g.beginPath(); g.roundRect(228, 470, 144, 170, 24); chFS(g, look.packColor || '#e08a2a', 8); }
  g.restore();
  // legs (a knee point lets the legs fold for sitting and crouching)
  const hipL = [300 - 40, HIP + drop], hipR = [300 + 40, HIP + drop], footL = [300 - 62 + lL.dx - CRO * 26, 928 - lL.lift], footR = [300 + 62 + lR.dx + CRO * 26, 928 - lR.lift];
  const kneeOf = (hip, foot, side) => { const end = [foot[0], foot[1] - 26], st = [(hip[0] + end[0]) / 2, (hip[1] + end[1]) / 2], ks = [hip[0] + side * 18, hip[1] + 52], kc = [hip[0] + side * 60, hip[1] + 74]; const a1 = [st[0] + (ks[0] - st[0]) * SIT, st[1] + (ks[1] - st[1]) * SIT]; return [a1[0] + (kc[0] - a1[0]) * CRO, a1[1] + (kc[1] - a1[1]) * CRO]; };
  const bent = SIT > 0.001 || CRO > 0.001; chLegs(g, look, hipL, footL, -1, bent ? kneeOf(hipL, footL, -1) : undefined); chLegs(g, look, hipR, footR, 1, bent ? kneeOf(hipR, footR, 1) : undefined); g.save(); g.translate(0, drop); chHips(g, look); g.restore();
  chShoes(g, look.shoes || {}, footL[0], footL[1], -1); chShoes(g, look.shoes || {}, footR[0], footR[1], 1);
  if (look.bottom && (look.bottom.type === 'skirt' || look.bottom.type === 'sarong')) { g.save(); const bt = Math.min(look.bottom.type === 'sarong' ? 880 : 760, 905); g.beginPath(); g.moveTo(232, 626 + drop); g.lineTo(368, 626 + drop); g.lineTo(look.bottom.type === 'sarong' ? 384 : 410, bt); g.lineTo(look.bottom.type === 'sarong' ? 216 : 190, bt); g.closePath(); chFS(g, look.bottom.color || '#8a5ad0', 8); if (look.bottom.pattern) { g.save(); g.clip(); chPattern(g, look.bottom.pattern, chShade(look.bottom.color || '#8a5ad0', 0.7), { top: 620 + drop, bot: bt, w0: 220, w1: 220 }); g.restore(); } g.restore(); }
  // upper body
  g.save(); g.translate(0, drop); g.translate(300, HIP); g.rotate(chRad(P.lean)); g.translate(-300, -HIP);
  const T = chOutfit(g, O, skin);
  acc.forEach((n) => (CH_BACK ? ['toolbelt', 'scarf'] : ['scarf', 'bowtie', 'necklace', 'stethoscope', 'badge', 'lanyard', 'toolbelt']).includes(n) && chAcc(g, n, { skin, accColor: look.accColor }));
  if (CH_BACK && acc.includes('cape')) { g.beginPath(); g.moveTo(232, 454); g.lineTo(368, 454); g.lineTo(424, 880); g.quadraticCurveTo(300, 920, 176, 880); g.closePath(); chFS(g, look.capeColor || '#d83a3a', 8); g.beginPath(); g.moveTo(300, 470); g.lineTo(300, 890); chStroke(g, 4, chShade(look.capeColor || '#d83a3a', 0.6)); }
  if (CH_BACK && acc.includes('backpack')) { g.beginPath(); g.roundRect(226, 466, 148, 186, 26); chFS(g, look.packColor || '#e08a2a', 8); g.beginPath(); g.roundRect(246, 520, 108, 70, 14); g.fillStyle = chShade(look.packColor || '#e08a2a', 0.82); g.fill(); chStroke(g, 5); g.beginPath(); g.moveTo(246, 480); g.lineTo(354, 480); chStroke(g, 5); }
  if (CH_BACK && T.hood) { chEll(g, 300, 470, 82, 44); chFS(g, chShade(O.color || '#c8954a', 0.85), 7); g.beginPath(); g.moveTo(300, 440); g.lineTo(300, 500); chStroke(g, 4, chShade(O.color || '#c8954a', 0.55)); }
  if (!CH_BACK && acc.includes('backpack')) [-1, 1].forEach((s) => { g.beginPath(); g.moveTo(300 + s * 48, 456); g.lineTo(300 + s * 62, 600); chStroke(g, 14, CH_INK); g.beginPath(); g.moveTo(300 + s * 48, 456); g.lineTo(300 + s * 62, 600); chStroke(g, 8, look.packColor || '#e08a2a'); });
  // head group
  g.save(); g.translate(300, 432); g.rotate(chRad(P.headTilt)); g.translate(-300, -432);
  // Neck: bridges the head (bottom 442) to the torso (top 452-456). Without it the head floats above the body with a band of background showing.
  g.beginPath(); g.roundRect(300 - 32, 408, 64, 72, 18); chFS(g, skin, 7);
  if (!CH_BACK) { chHatBack(g, look.hat); chHair(g, look.hair, skin, true); }
  [-1, 1].forEach((s) => { chEll(g, 300 + s * 123, 330, 17, 22); chFS(g, skin, 7); });
  chEll(g, 300, 322, 124, 120 - P.headNod * 0.3); chFS(g, skin, 8);
  if (CH_BACK) { if (look.hat && look.hat.type === 'hijab') chHatBack(g, look.hat); else chHairBackView(g, look.hair, skin); } else { chFace(g, F, P, skin, look); g.save(); g.translate((P.lookX || 0) * 10, (P.lookY || 0) * 6); chHair(g, look.hair, skin, false); g.restore(); }
  g.save(); if (!CH_BACK) g.translate((P.lookX || 0) * 10, (P.lookY || 0) * 6); chHat(g, look.hat, skin); g.restore();
  g.restore();
  // arms in front
  const hands = [chArm(g, -1, armL, look, skin, look.gloves, T), chArm(g, 1, armR, look, skin, look.gloves, T)];
  if (o.held) o.held(g, hands, { view: CH_BACK ? 'back' : 'front', facing, pose: P });   // draw a prop at the hands, in the same (flipped, leaned) space
  g.restore(); g.restore(); CH_BACK = false;
  return hands;
};

// ---- costume presets (named looks) and a variety generator
const cp = (o) => o;
export const CH_COSTUMES = {
  petaniRef: cp({ skin: '#ffffff', limbs: 'stick', hat: { type: 'straw', color: '#e8cf8a', band: '#ff6fa0' }, outfit: { type: 'tunic', color: '#c8954a' }, shoes: { type: 'sneaker', color: '#2f4fd8' } }),
  petani: cp({ skin: '#f5cfa6', hat: { type: 'straw', color: '#e8cf8a', band: '#ff6fa0' }, outfit: { type: 'tunic', color: '#c8954a' }, sleeve: 'short', bottom: { type: 'long', color: '#6a7a3a' }, shoes: { type: 'boots', color: '#5a3a1e' } }),
  dokter: cp({ skin: '#ffe0c2', hair: { style: 'short', color: '#2a1e18' }, outfit: { type: 'labcoat', color: '#ffffff' }, sleeve: 'long', bottom: { type: 'long', color: '#3a4a6a' }, acc: ['stethoscope', 'glasses'], shoes: { type: 'formal', color: '#222' } }),
  guru: cp({ skin: '#dca673', hair: { style: 'side', color: '#1a1410' }, outfit: { type: 'batik', color: '#c8742a', color2: '#7a3a14' }, sleeve: 'long', bottom: { type: 'long', color: '#2a2e3a' }, acc: ['glasses'], shoes: { type: 'formal', color: '#2a1e18' } }),
  pelajar: cp({ skin: '#f5cfa6', hair: { style: 'short', color: '#2a1e18' }, outfit: { type: 'uniform', color: '#ffffff' }, sleeve: 'short', bottom: { type: 'shorts', color: '#d83a3a' }, acc: ['backpack'], shoes: { type: 'sneaker', color: '#f4f0e6' } }),
  pelajarPutri: cp({ skin: '#dca673', hair: { style: 'pigtails', color: '#1a1410' }, outfit: { type: 'uniform', color: '#ffffff', tieColor: '#d83a3a' }, sleeve: 'short', bottom: { type: 'skirt', color: '#d83a3a' }, acc: ['backpack'], shoes: { type: 'sneaker', color: '#f4f0e6' } }),
  nenek: cp({ skin: '#f5cfa6', hair: { style: 'bun', color: '#d8dce4' }, outfit: { type: 'blouse', color: '#8a5ad0' }, sleeve: 'long', bottom: { type: 'sarong', color: '#a8643a', pattern: 'batik' }, acc: ['glasses', 'necklace'], shoes: { type: 'sandal', color: '#8a5a30' } }),
  kakek: cp({ skin: '#dca673', hair: { style: 'elder', color: '#e8ecf0' }, hat: { type: 'peci', color: '#1d1a22' }, outfit: { type: 'batik', color: '#4a8a9a', color2: '#2a5a6a' }, sleeve: 'long', bottom: { type: 'sarong', color: '#6a4a3a', pattern: 'stripes' }, acc: ['mustache'], shoes: { type: 'sandal', color: '#6a4a2a' } }),
  // Family costumes (v1.13): one named look per family group — ayah, ibu,
  // ibu berhijab, anak laki-laki, anak perempuan. Kakek/nenek already exist.
  ayah: cp({ skin: '#dca673', hair: { style: 'sidepart', color: '#2a1e18', gray: true }, outfit: { type: 'batik', color: '#4a8a9a', color2: '#2a5a6a' }, sleeve: 'long', bottom: { type: 'long', color: '#2a2e3a' }, acc: ['glasses'], shoes: { type: 'formal', color: '#2a1e18' } }),
  ibu: cp({ skin: '#f5cfa6', body: 'fem', hair: { style: 'lowbun', color: '#3a2a1a' }, outfit: { type: 'blouse', color: '#e060a8' }, sleeve: 'long', bottom: { type: 'sarong', color: '#6a4a3a' }, acc: ['necklace'], shoes: { type: 'sandal', color: '#8a5a30' } }),
  ibuHijab: cp({ skin: '#f5cfa6', body: 'fem', hair: { style: 'none' }, hat: { type: 'hijab', color: '#e060a8', style: 'pasmina', pin: true }, outfit: { type: 'dress', color: '#8a5ad0' }, sleeve: 'long', shoes: { type: 'formal', color: '#f4f0e6' } }),
  anakLaki: cp({ skin: '#f5cfa6', body: 'child', hair: { style: 'bowl', color: '#2a1e18' }, outfit: { type: 'tshirt', color: '#3a8ae0' }, sleeve: 'short', bottom: { type: 'shorts', color: '#2a2e3a' }, shoes: { type: 'sneaker', color: '#f4f0e6' } }),
  anakPerempuan: cp({ skin: '#dca673', body: 'child', hair: { style: 'kidbuns', color: '#1a1410' }, outfit: { type: 'tshirt', color: '#ff8fb8' }, sleeve: 'short', bottom: { type: 'skirt', color: '#d83a3a' }, shoes: { type: 'sneaker', color: '#f4f0e6' } }),
  koki: cp({ skin: '#fff3e6', hair: { style: 'none' }, hat: { type: 'chef' }, outfit: { type: 'apron', color: '#ffffff', color2: '#f4f0e0' }, sleeve: 'long', bottom: { type: 'long', color: '#3a3a44' }, acc: ['mustache'], shoes: { type: 'formal', color: '#222' } }),
  polisi: cp({ skin: '#b27a4c', hat: { type: 'cap', color: '#2a3a6a', band: '#f2c230' }, outfit: { type: 'uniform', color: '#4a6aa8', tieColor: '#222' }, sleeve: 'short', bottom: { type: 'long', color: '#2a3a6a' }, acc: ['badge'], shoes: { type: 'boots', color: '#17121a' } }),
  tukang: cp({ skin: '#8a5634', hat: { type: 'hardhat' }, outfit: { type: 'overalls', color: '#f4f0e6', color2: '#3a6ac8' }, sleeve: 'short', bottom: { type: 'long', color: '#3a6ac8' }, acc: ['toolbelt'], shoes: { type: 'boots', color: '#6a4a2a' } }),
  astronot: cp({ skin: '#fff3e6', hat: { type: 'helmet' }, outfit: { type: 'spacesuit', color: '#f4f6fa' }, sleeve: 'long', bottom: { type: 'long', color: '#e8ecf2' }, gloves: '#f4f6fa', shoes: { type: 'boots', color: '#8a96a6' } }),
  penyihir: cp({ skin: '#f5cfa6', hat: { type: 'wizard', color: '#4a3aa8' }, outfit: { type: 'robe', color: '#4a3aa8', color2: '#f2c230' }, sleeve: 'long', hair: { style: 'long', color: '#e8ecf0' }, acc: ['beard'], shoes: { type: 'boots', color: '#2a2250' } }),
  ratu: cp({ skin: '#dca673', hair: { style: 'long', color: '#2a1410' }, hat: { type: 'crown' }, outfit: { type: 'dress', color: '#c8308a' }, sleeve: 'none', acc: ['necklace', 'cape'], capeColor: '#8a2a6a', shoes: { type: 'formal', color: '#f2c230' } }),
  turis: cp({ skin: '#f5cfa6', hat: { type: 'cowboy', color: '#f0e0a8' }, outfit: { type: 'tshirt', color: '#f08a2a', pattern: 'stars', color2: '#fff3d0' }, sleeve: 'short', bottom: { type: 'shorts', color: '#58b8c8' }, acc: ['sunglasses', 'backpack'], shoes: { type: 'sandal', color: '#2a8a6a' } }),
  atlet: cp({ skin: '#b27a4c', hair: { style: 'curly', color: '#1a1410' }, hat: { type: 'headband', color: '#e84a4a' }, outfit: { type: 'tshirt', color: '#2fa89a' }, sleeve: 'none', bottom: { type: 'shorts', color: '#2a2e3a' }, shoes: { type: 'sneaker', color: '#f4f0e6' } }),
  hijabers: cp({ skin: '#f5cfa6', hat: { type: 'hijab', color: '#e060a8' }, outfit: { type: 'dress', color: '#8a5ad0' }, sleeve: 'long', shoes: { type: 'formal', color: '#f4f0e6' } }),
  anakHoodie: cp({ skin: '#dca673', hair: { style: 'spiky', color: '#1a1410' }, outfit: { type: 'hoodie', color: '#e8a02a' }, sleeve: 'long', bottom: { type: 'long', color: '#3a8ae0' }, shoes: { type: 'sneaker', color: '#e84a4a' } }),
  detektif: cp({ skin: '#fff3e6', hat: { type: 'cowboy', color: '#8a6a3a' }, outfit: { type: 'jacket', color: '#8a6a3a' }, sleeve: 'long', bottom: { type: 'long', color: '#3a3a44' }, acc: ['scarf'], accColor: '#c83a3a', shoes: { type: 'boots', color: '#2a1e18' } }),
  bajakLaut: cp({ skin: '#dca673', hat: { type: 'beanie', color: '#d83a3a', band: '#f4f0e6' }, outfit: { type: 'sweater', color: '#f4f0e6', color2: '#2a2e3a' }, sleeve: 'long', bottom: { type: 'capri', color: '#3a2a1a' }, acc: ['eyepatch', 'beard'], shoes: { type: 'boots', color: '#2a1e18' } }),
  penariBatik: cp({ skin: '#dca673', hair: { style: 'bun', color: '#1a1410' }, outfit: { type: 'blouse', color: '#e8c84a' }, sleeve: 'short', bottom: { type: 'sarong', color: '#7a4a2a', pattern: 'batik' }, acc: ['flower', 'necklace'], shoes: { type: 'sandal', color: '#c8954a' } }),
  pemadam: cp({ skin: '#b27a4c', hat: { type: 'hardhat', color: '#e84a2a' }, outfit: { type: 'jacket', color: '#e8902a', color2: '#f2e83a' }, sleeve: 'long', bottom: { type: 'long', color: '#3a3a44' }, shoes: { type: 'boots', color: '#17121a' } }),
  anakSantai: cp({ skin: '#f5cfa6', hair: { style: 'bob', color: '#8a5a2a' }, outfit: { type: 'tshirt', color: '#58b848', pattern: 'dots', color2: '#d8f4c8' }, sleeve: 'short', bottom: { type: 'capri', color: '#4a5ad8' }, shoes: { type: 'sneaker', color: '#f2c230' } }),
  pakKantor: cp({ skin: '#dca673', hair: { style: 'side', color: '#2a1e18' }, outfit: { type: 'suit', color: '#2a3a5a', color2: '#1a2a4a' }, sleeve: 'long', bottom: { type: 'long', color: '#2a3a5a' }, shoes: { type: 'formal', color: '#17121a' } }),
};
const chPick = (arr, r) => arr[Math.floor(r() * arr.length)];
const chRnd = (seed) => { let a = (Math.floor(seed * 9973) + 7) >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
/** A coherent random costume. `used` = array of earlier looks so a cast never repeats hats/hair/outfit colours. */
export const chRandomLook = (seed = 1, used = []) => {
  const r = chRnd(seed), skins = Object.values(CH_SKIN).slice(0, 8), hairs = ['#17110e', '#2a1e18', '#4a3020', '#8a5a2a', '#c8954a', '#d8dce4', '#e84a4a', '#3a8ae0'], types = Object.keys(CH_TORSO).filter((t) => !['spacesuit', 'armor', 'labcoat', 'suit'].includes(t));
  const taken = new Set(used.map((u) => (u.outfit && u.outfit.color) + '|' + (u.hat && u.hat.type))); let look;
  for (let tries = 0; tries < 12; tries++) {
    const otype = chPick(types, r), col = chPick(CH_PALETTE.slice(0, 10), r), hat = r() < 0.45 ? chPick(['straw', 'cap', 'beanie', 'peci', 'hardhat', 'cowboy', 'headband', 'party', 'hijab'], r) : null;
    look = { skin: chPick(skins, r), hair: hat === 'hijab' ? null : { style: chPick(['short', 'spiky', 'bob', 'long', 'bun', 'ponytail', 'curly', 'afro', 'pigtails', 'side', 'mohawk', 'bangs', 'elder', 'undercut', 'pompadour', 'twoblock', 'comma', 'wolfcut', 'curtain', 'buzz', 'crop', 'wavy', 'topknot', 'sidepart', 'quiff', 'bowl', 'kidspiky', 'kidcurly', 'kidbuns', 'lowbun', 'grandpa', 'balding', 'grandma-bun', 'grandma-bob', 'cepak', 'flattop', 'none'], r), color: chPick(hairs, r) }, hat: hat ? { type: hat, color: chPick(CH_PALETTE.slice(0, 10), r), ...(hat === 'hijab' ? { style: chPick(['pasmina', 'pasmina', 'syari', 'bergo'], r) } : {}) } : null,
      outfit: { type: otype, color: col, color2: chShade(chPick(CH_PALETTE.slice(0, 10), r), 0.85), pattern: otype === 'tunic' || otype === 'tshirt' ? chPick([null, null, 'stripes', 'dots', 'plaid', 'stars'], r) : undefined }, sleeve: chPick(['short', 'short', 'long', 'long', 'none'], r), bottom: { type: otype === 'dress' || otype === 'robe' ? 'stick' : chPick(['long', 'long', 'shorts', 'shorts', 'capri', 'skirt'], r), color: chPick(CH_PALETTE, r) },
      shoes: { type: chPick(['sneaker', 'sneaker', 'boots', 'sandal', 'formal'], r), color: chPick(CH_PALETTE, r) }, acc: [chPick(['glasses', 'scarf', 'backpack', 'bowtie', 'necklace', 'freckles', 'sunglasses', null, null, null], r), chPick(['badge', 'flower', 'mustache', null, null, null], r)].filter(Boolean), accColor: chPick(CH_PALETTE, r) };
    if (!taken.has(look.outfit.color + '|' + (look.hat && look.hat.type))) break;
  }
  return look;
};

// ---- robot character (boxy, glowing eyes) with the same continuous pose parameters
export const robotFront = (p, o = {}) => {
  const g = p.g, L = { body: '#6a5ad8', head: '#7a8494', limb: '#9aa2ae', eye: '#ff4a4a', leg: '#17121a', ...(o.look || {}) }, P = { ...CH_POSE0, ...(o.pose || {}) }, F = { ...CH_FACE0, ...(o.face || {}) };
  const armL = { ...CH_POSE0.armL, ...(P.armL || {}) }, armR = { ...CH_POSE0.armR, ...(P.armR || {}) }, lL = { ...CH_POSE0.legL, ...(P.legL || {}) }, lR = { ...CH_POSE0.legR, ...(P.legR || {}) };
  g.save(); g.translate(300, 960); g.scale(P.sx, P.sy); g.translate(-300, -960 + P.bob);
  [[-1, lL], [1, lR]].forEach(([s, l]) => { g.beginPath(); g.roundRect(300 + s * 40 - 24 + l.dx * 0.5, 650, 48, 280 - l.lift, 8); chFS(g, L.leg, 8); g.beginPath(); g.roundRect(300 + s * 40 - 34 + l.dx * 0.5, 918 - l.lift, 68, 34, 10); chFS(g, L.limb, 8); });
  g.save(); g.translate(300, 652); g.rotate(chRad(P.lean)); g.translate(-300, -652);
  g.beginPath(); g.roundRect(214, 452, 172, 200, 18); chFS(g, L.body, 9); g.beginPath(); g.roundRect(254, 500, 92, 60, 10); g.fillStyle = chShade(L.body, 0.8); g.fill(); chStroke(g, 5); [0, 1, 2].forEach((i) => { chEll(g, 276 + i * 24, 530, 7, 7); g.fillStyle = ['#ff6a6a', '#ffd23a', '#58e078'][i]; g.fill(); });
  g.save(); g.translate(300, 432); g.rotate(chRad(P.headTilt)); g.translate(-300, -432);
  [-1, 1].forEach((s) => { g.beginPath(); g.moveTo(300 + s * 50, 262); g.lineTo(300 + s * 64, 190 - Math.sin(Date.now() * 0) * 0); chStroke(g, 7); chEll(g, 300 + s * 64, 184, 13, 13); chFS(g, '#ff6a6a', 6); });
  g.beginPath(); g.roundRect(206, 258, 188, 176, 26); chFS(g, L.head, 9); g.beginPath(); g.roundRect(224, 280, 152, 112, 18); g.fillStyle = '#e8eef6'; g.fill(); chStroke(g, 5);
  const open = chClamp(F.eyeOpen * (1 - F.blink), 0, 1.3);
  [-1, 1].forEach((s) => { chEll(g, 300 + s * 36 + F.eyeX * 4, 328 + F.eyeY * 3, 20, 21 * Math.max(0.1, open)); g.fillStyle = L.eye; g.fill(); chStroke(g, 5); g.fillStyle = '#fff'; g.beginPath(); g.arc(300 + s * 36 + 6, 322, 6, 0, 7); g.fill(); });
  if (Math.abs(F.browAngle) > 2) [-1, 1].forEach((s, i) => { g.beginPath(); g.moveTo(300 + s * 36 + (i ? -16 : 16), 294 + F.browAngle * 0.5); g.lineTo(300 + s * 36 + (i ? 18 : -18), 294 - F.browAngle * 0.4); chStroke(g, 7); });
  const my = 372, c = F.mouthCurve, o2 = chClamp(F.mouthOpen); if (o2 > 0.08) { g.beginPath(); g.roundRect(282, my - 4, 36, 8 + o2 * 20, 8); g.fillStyle = '#6a1a26'; g.fill(); chStroke(g, 5); } else { g.beginPath(); g.moveTo(276, my); g.quadraticCurveTo(300, my + c * 20, 324, my); chStroke(g, 6); }
  g.restore();
  [[-1, armL], [1, armR]].forEach(([s, a]) => { const sh = chRad(a.sh), el = chRad(a.sh + a.el), S = [300 + s * 108, 490], E = [S[0] + s * Math.sin(sh) * 80, S[1] + Math.cos(sh) * 80], Hd = [E[0] + s * Math.sin(el) * 74, E[1] + Math.cos(el) * 74]; g.lineCap = 'butt'; g.beginPath(); g.moveTo(...S); g.lineTo(...E); g.lineTo(...Hd); g.lineWidth = 50; g.strokeStyle = CH_INK; g.lineJoin = 'round'; g.stroke(); g.beginPath(); g.moveTo(...S); g.lineTo(...E); g.lineTo(...Hd); g.lineWidth = 34; g.strokeStyle = L.limb; g.stroke(); g.beginPath(); g.roundRect(Hd[0] - 20, Hd[1] - 20, 40, 40, 8); chFS(g, L.limb, 7); });
  g.restore(); g.restore();
};

/** First-person hands: the character's own sleeved forearms and hands entering from the bottom of the screen (screen-space overlay).
 *  g = 2D context of the full frame (W x H). look = the character's look (sleeve colour, skin). o: { t (frame), walk 0..1, phase (walk cycle), raise 0..1, reach (px outward), gloves } */
export const chFppHands = (g, W, H, look, o = {}) => {
  const skin = o.gloves || look.skin || '#ffffff', O = look.outfit || {}, sc = O.sleeveColor || O.color || '#c8954a', sl = look.sleeve || O.sleeve || (CH_TORSO[O.type] || {}).sleeve || 'none', c2 = chShade(sc, 0.72);
  const bob = (o.walk || 0) * Math.sin((o.phase || 0) * Math.PI * 4) * 16, sway = Math.sin((o.t || 0) * 0.06) * 10;
  [-1, 1].forEach((side) => {
    const hx = W / 2 + side * (W * 0.24 + (o.reach || 0)) + sway * side * 0.5, hy = H * 0.86 + bob * side - (o.raise || 0) * H * 0.28, bx = W / 2 + side * W * 0.46, by = H * 1.08;
    const pt = (k) => [bx + (hx - bx) * k, by + (hy - by) * k]; g.lineCap = 'round'; g.lineJoin = 'round';
    const seg = (k0, k1, w, col, cap = 'butt') => { g.beginPath(); g.moveTo(...pt(k0)); g.lineTo(...pt(k1)); g.lineWidth = w; g.strokeStyle = col; g.lineCap = cap; g.stroke(); };
    seg(0, 1, 92, CH_INK, 'round'); seg(0, 1, 70, skin, 'round');
    if (sl !== 'none') { const cut = sl === 'long' ? 0.78 : 0.4; seg(0, cut, 124, CH_INK, 'butt'); seg(0, cut, 104, sc, 'butt'); seg(cut - 0.07, cut, 104, c2, 'butt'); }
    const [x, y] = pt(1); g.beginPath(); g.ellipse(x, y, 66, 74, side * -0.25, 0, Math.PI * 2); g.fillStyle = skin; g.fill(); chStroke(g, 12);
    g.beginPath(); g.ellipse(x - side * 40, y + 6, 20, 34, side * 0.6, 0, Math.PI * 2); g.fillStyle = skin; g.fill(); chStroke(g, 8);   // thumb
    for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(x + side * (10 + i * 14) - 20, y - 56); g.lineTo(x + side * (10 + i * 14) - 20, y - 20); chStroke(g, 4, chShade(skin, 0.7)); }
  });
};

// ---- extra arm presets for seated and action poses (added)
Object.assign(CH_POSES, {
  lap: { armL: chReach(-1, 236, 700), armR: chReach(1, 364, 700) }, typing: { armL: chReach(-1, 262, 640, 1), armR: chReach(1, 338, 640, 1) }, phoneHold: { armR: chReach(1, 352, 500, 1), armL: chReach(-1, 236, 700) }, phoneLow: { armR: chReach(1, 340, 600, 1), armL: chReach(-1, 236, 700) },
  guard: { armL: chReach(-1, 250, 470, -1), armR: chReach(1, 350, 470, -1) }, punch: { armR: { sh: 92, el: 0 }, armL: chReach(-1, 258, 470, -1) }, runArms: { armL: { sh: 48, el: 95 }, armR: { sh: 28, el: -90 } },
});
