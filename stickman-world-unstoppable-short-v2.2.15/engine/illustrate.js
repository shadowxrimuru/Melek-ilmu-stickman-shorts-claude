// V3 general 2D illustration library: anything the story needs to SHOW (fruit, objects, scenery, animals, text)
// drawn as transparent cards for the 3D world, in the same card contract as stickmanFront / birdFront.
//   style 'painted' (default): gradients, highlights, texture, soft shading, thin dark-tone outline  -> more realistic
//   style 'toon'            : flat colour, one cel-shade crescent, bold black ink                  -> matches the stickmen
// Still strictly 2D. Concatenated into toon.js, so every top-level name is prefixed il / ILL.
const ILL_INK = '#1a1518';
const ilRad = (d) => d * Math.PI / 180;
const ilClamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ilHex = (h) => { h = h.replace('#', ''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const ilRgb = (c) => '#' + c.map((v) => Math.round(ilClamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const ilShade = (h, k) => ilRgb(ilHex(h).map((v) => v * k));
const ilMix = (a, b, t) => { const A = ilHex(a), B = ilHex(b); return ilRgb(A.map((v, i) => v + (B[i] - v) * t)); };
const ilRnd = (seed) => { let a = (Math.floor(seed * 9973) + 1) >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
function ilBlob(g, pts) { const n = pts.length, mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], m0 = mid(pts[n - 1], pts[0]); g.moveTo(m0[0], m0[1]); for (let i = 0; i < n; i++) { const m = mid(pts[i], pts[(i + 1) % n]); g.quadraticCurveTo(pts[i][0], pts[i][1], m[0], m[1]); } g.closePath(); }
const ilEllP = (x, y, rx, ry, rot = 0) => (g) => { g.moveTo(x + rx * Math.cos(rot), y + rx * Math.sin(rot)); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); };
const ilStroke = (g, pts, w, col, cap = 'round') => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); g.lineWidth = w; g.strokeStyle = col; g.lineCap = cap; g.lineJoin = 'round'; g.stroke(); };

/** Fill a path with the chosen style. path(g) only adds segments. bb=[x,y,w,h] guides the gradient. o: style, lw, light, ink. */
function ilFill(g, path, base, bb, o = {}) {
  const st = o.style || 'painted', lw = o.lw ?? 6, [bx, by, bw, bh] = bb, cx = bx + bw / 2, cy = by + bh / 2, L = o.light || [-0.45, -0.55];
  g.save(); g.beginPath(); path(g);
  if (st === 'toon') {
    g.fillStyle = base; g.fill(); g.save(); g.clip(); g.fillStyle = ilShade(base, 0.76); g.beginPath(); g.ellipse(bx + bw * 0.66, by + bh * 1.06, bw * 0.78, bh * 0.46, 0, 0, Math.PI * 2); g.fill(); g.restore();
  } else {
    const gr = g.createRadialGradient(cx + L[0] * bw * 0.32, cy + L[1] * bh * 0.32, 0, cx, cy, Math.max(bw, bh) * 0.72);
    gr.addColorStop(0, ilMix(base, '#ffffff', 0.36)); gr.addColorStop(0.5, base); gr.addColorStop(1, ilShade(base, 0.58)); g.fillStyle = gr; g.fill();
  }
  if (lw) { g.lineWidth = lw; g.lineJoin = 'round'; g.strokeStyle = o.ink || (st === 'toon' ? ILL_INK : ilShade(base, 0.38)); g.beginPath(); path(g); g.stroke(); }
  g.restore();
}
const ilSpec = (g, x, y, rx, ry, rot = -0.6, a = 0.55) => { g.save(); g.fillStyle = `rgba(255,255,255,${a})`; g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fill(); g.restore(); };
const ilClipDo = (g, path, fn) => { g.save(); g.beginPath(); path(g); g.clip(); fn(); g.restore(); };
const ilLeaf = (g, x, y, rot, len, w, col, o) => { g.save(); g.translate(x, y); g.rotate(rot); ilFill(g, (c) => { c.moveTo(0, 0); c.bezierCurveTo(len * 0.3, -w, len * 0.75, -w * 0.8, len, 0); c.bezierCurveTo(len * 0.75, w * 0.8, len * 0.3, w, 0, 0); c.closePath(); }, col, [0, -w, len, w * 2], { ...o, lw: 4 }); ilStroke(g, [[len * 0.06, 0], [len * 0.9, 0]], 2.5, ilShade(col, 0.6)); g.restore(); };
const ilGlow = (g, x, y, r, col, a = 0.5) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, ilMix(col, '#ffffff', 0.4) + Math.round(a * 255).toString(16).padStart(2, '0')); gr.addColorStop(1, col + '00'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };

const ILL = {};
// ---------------------------------------------------------------- fruit
ILL.apple = { w: 300, h: 310, draw(g, o) {
  const c = o.color || '#d8342f';
  ilFill(g, (k) => { k.moveTo(150, 78); k.bezierCurveTo(105, 35, 25, 60, 25, 165); k.bezierCurveTo(25, 255, 95, 300, 150, 285); k.bezierCurveTo(205, 300, 275, 255, 275, 165); k.bezierCurveTo(275, 60, 195, 35, 150, 78); k.closePath(); }, c, [25, 45, 250, 245], o);
  ilClipDo(g, (k) => ilEllP(150, 160, 125, 125)(k), () => { const r = ilRnd(o.seed || 1); g.strokeStyle = ilShade(c, 0.78); g.lineWidth = 3; for (let i = 0; i < 26; i++) { const x = 40 + r() * 220, y = 80 + r() * 190; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 3, y + 14 + r() * 12); g.globalAlpha = 0.35; g.stroke(); } g.globalAlpha = 1; });
  ilStroke(g, [[150, 82], [152, 50], [170, 22]], 11, '#5a3a1e'); ilLeaf(g, 168, 44, -0.55, 96, 24, '#4f9a3a', o); ilSpec(g, 92, 120, 17, 36, -0.45);
} };
ILL.banana = { w: 400, h: 300, draw(g, o) {
  const c = o.color || '#f3d23a';
  ilFill(g, (k) => { k.moveTo(58, 70); k.bezierCurveTo(60, 205, 190, 285, 340, 232); k.bezierCurveTo(358, 226, 358, 205, 338, 205); k.bezierCurveTo(215, 218, 130, 150, 112, 58); k.bezierCurveTo(108, 36, 60, 42, 58, 70); k.closePath(); }, c, [58, 40, 300, 245], o);
  ilClipDo(g, (k) => { k.moveTo(58, 70); k.bezierCurveTo(60, 205, 190, 285, 340, 232); k.lineTo(338, 205); k.bezierCurveTo(215, 218, 130, 150, 112, 58); k.closePath(); }, () => { for (let i = 1; i < 4; i++) { g.strokeStyle = ilShade(c, 0.8); g.lineWidth = 3; g.beginPath(); g.moveTo(66 + i * 12, 62); g.bezierCurveTo(70 + i * 14, 180, 190, 252 - i * 10, 340, 230 - i * 8); g.stroke(); } });
  ilFill(g, (k) => { k.moveTo(58, 70); k.bezierCurveTo(56, 40, 106, 30, 112, 58); k.lineTo(100, 66); k.closePath(); }, '#6b4a2a', [58, 30, 54, 36], { ...o, lw: 4 });
  ilFill(g, (k) => { k.moveTo(332, 208); k.bezierCurveTo(358, 206, 358, 228, 338, 232); k.closePath(); }, '#4a3320', [330, 205, 30, 28], { ...o, lw: 3 }); ilSpec(g, 120, 140, 9, 54, -0.9, 0.45);
} };
ILL.orange = { w: 300, h: 320, draw(g, o) {
  const c = o.color || '#f08a24'; ilFill(g, ilEllP(150, 175, 132, 128), c, [18, 47, 264, 256], o);
  ilClipDo(g, ilEllP(150, 175, 132, 128), () => { const r = ilRnd(o.seed || 2); g.fillStyle = ilShade(c, 0.78); for (let i = 0; i < 90; i++) { g.globalAlpha = 0.4; g.beginPath(); g.arc(20 + r() * 260, 50 + r() * 250, 1.6 + r() * 1.6, 0, 7); g.fill(); } g.globalAlpha = 1; });
  ilFill(g, ilEllP(150, 52, 14, 10), '#6a8a2a', [136, 42, 28, 20], { ...o, lw: 3 }); ilLeaf(g, 152, 48, -0.4, 84, 22, '#4f9a3a', o); ilSpec(g, 98, 120, 24, 38, -0.6);
} };
ILL.strawberry = { w: 260, h: 330, draw(g, o) {
  const c = o.color || '#d9303b', shape = (k) => { k.moveTo(130, 56); k.bezierCurveTo(40, 52, 16, 132, 58, 212); k.bezierCurveTo(84, 268, 112, 312, 130, 312); k.bezierCurveTo(148, 312, 176, 268, 202, 212); k.bezierCurveTo(244, 132, 220, 52, 130, 56); k.closePath(); };
  ilFill(g, shape, c, [18, 52, 224, 262], o);
  ilClipDo(g, shape, () => { for (let r = 0; r < 7; r++) for (let q = 0; q < 5; q++) { const x = 52 + q * 38 + (r % 2) * 19, y = 100 + r * 30; g.fillStyle = '#f2d77a'; g.strokeStyle = ilShade(c, 0.5); g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, 5, 8, 0.2, 0, 7); g.fill(); g.stroke(); } });
  for (let i = 0; i < 6; i++) ilLeaf(g, 130, 60, ilRad(-90 + (i - 2.5) * 40), 70, 20, '#3f9a45', { ...o, lw: 4 }); ilStroke(g, [[130, 60], [136, 24]], 9, '#4a7a2a'); ilSpec(g, 78, 120, 14, 34, -0.35);
} };
ILL.watermelon = { w: 400, h: 240, draw(g, o) {
  const rind = (k) => { k.moveTo(20, 40); k.lineTo(380, 40); k.arc(200, 40, 180, 0, Math.PI); k.closePath(); };
  ilFill(g, rind, '#2f8f3a', [20, 40, 360, 180], o);
  ilClipDo(g, rind, () => { g.strokeStyle = '#1f6a2a'; g.lineWidth = 6; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(40 + i * 46, 200); g.quadraticCurveTo(60 + i * 46, 240, 80 + i * 46, 200); g.stroke(); } });
  ilFill(g, (k) => { k.moveTo(36, 40); k.lineTo(364, 40); k.arc(200, 40, 164, 0, Math.PI); k.closePath(); }, '#e8f0b8', [36, 40, 328, 164], { ...o, lw: 0 });
  const fl = (k) => { k.moveTo(52, 40); k.lineTo(348, 40); k.arc(200, 40, 148, 0, Math.PI); k.closePath(); };
  ilFill(g, fl, o.color || '#ea3f50', [52, 40, 296, 148], { ...o, lw: 0 });
  [[120, 80], [170, 110], [230, 90], [280, 120], [200, 150], [100, 130], [150, 70], [255, 70]].forEach(([x, y]) => { ilFill(g, (k) => { k.moveTo(x, y - 12); k.bezierCurveTo(x + 10, y - 2, x + 7, y + 11, x, y + 12); k.bezierCurveTo(x - 7, y + 11, x - 10, y - 2, x, y - 12); }, '#1d1416', [x - 10, y - 12, 20, 24], { ...o, lw: 0 }); });
  ilSpec(g, 90, 78, 10, 5, 0.3, 0.4);
} };
ILL.grapes = { w: 280, h: 360, draw(g, o) {
  const c = o.color || '#7b3fa0', rows = [[3, 60], [4, 96], [3, 132], [2, 168], [1, 204]]; ilStroke(g, [[140, 60], [150, 18]], 10, '#5a3a1e');
  for (let r = rows.length - 1; r >= 0; r--) { const [n, y0] = rows[r]; for (let i = 0; i < n; i++) { const x = 140 + (i - (n - 1) / 2) * 62, y = 70 + (r * 62); ilFill(g, ilEllP(x, y + 20, 34, 34), ilMix(c, '#ffffff', (r % 2) * 0.08), [x - 34, y - 14, 68, 68], { ...o, lw: 5 }); ilSpec(g, x - 10, y + 6, 6, 10, -0.5, 0.6); } }
  ilLeaf(g, 150, 30, -2.6, 90, 28, '#4f9a3a', o);
} };
ILL.pineapple = { w: 280, h: 460, draw(g, o) {
  const c = o.color || '#e8a824', body = ilEllP(140, 300, 100, 140);
  for (let i = 0; i < 9; i++) ilLeaf(g, 140, 170, ilRad(-90 + (i - 4) * 19), 140 - Math.abs(i - 4) * 8, 17, i % 2 ? '#3f8a3a' : '#4fa045', { ...o, lw: 4 });
  ilFill(g, body, c, [40, 160, 200, 280], o);
  ilClipDo(g, body, () => { g.strokeStyle = ilShade(c, 0.62); g.lineWidth = 4; for (let i = -6; i < 7; i++) { g.beginPath(); g.moveTo(140 + i * 34 - 150, 130); g.lineTo(140 + i * 34 + 150, 470); g.stroke(); g.beginPath(); g.moveTo(140 + i * 34 + 150, 130); g.lineTo(140 + i * 34 - 150, 470); g.stroke(); } g.fillStyle = ilShade(c, 0.5); for (let r = 0; r < 8; r++) for (let q = 0; q < 6; q++) { g.beginPath(); g.arc(46 + q * 34 + (r % 2) * 17, 190 + r * 34, 3, 0, 7); g.fill(); } });
  ilSpec(g, 96, 260, 12, 52, -0.15, 0.4);
} };
ILL.pear = { w: 250, h: 340, draw(g, o) {
  const c = o.color || '#b8cc3a';
  ilFill(g, (k) => { k.moveTo(125, 50); k.bezierCurveTo(158, 50, 166, 100, 182, 140); k.bezierCurveTo(244, 180, 240, 300, 125, 316); k.bezierCurveTo(10, 300, 6, 180, 68, 140); k.bezierCurveTo(84, 100, 92, 50, 125, 50); k.closePath(); }, c, [8, 50, 234, 266], o);
  ilClipDo(g, ilEllP(125, 220, 118, 96), () => { const r = ilRnd(o.seed || 3); g.fillStyle = ilShade(c, 0.7); g.globalAlpha = 0.45; for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(14 + r() * 220, 130 + r() * 190, 1.5 + r() * 1.5, 0, 7); g.fill(); } g.globalAlpha = 1; });
  ilStroke(g, [[125, 54], [130, 26], [148, 10]], 10, '#5a3a1e'); ilLeaf(g, 130, 30, -0.7, 80, 22, '#4f9a3a', o); ilSpec(g, 82, 210, 14, 44, -0.2);
} };
// ---------------------------------------------------------------- objects
ILL.book = { w: 300, h: 380, draw(g, o) {
  const c = o.color || '#b8323a', pages = (k) => { k.moveTo(46, 330); k.lineTo(276, 330); k.lineTo(276, 350); k.lineTo(46, 350); k.closePath(); };
  ilFill(g, (k) => k.roundRect(34, 28, 244, 314, 10), ilShade(c, 0.7), [34, 28, 244, 314], { ...o, lw: 5 });
  ilFill(g, pages, '#f4ecd8', [46, 330, 230, 20], { ...o, lw: 3 }); for (let i = 0; i < 4; i++) ilStroke(g, [[52, 335 + i * 4], [270, 335 + i * 4]], 1.5, '#cdbf9c');
  ilFill(g, (k) => k.roundRect(52, 22, 232, 312, 10), c, [52, 22, 232, 312], o);
  ilStroke(g, [[84, 28], [84, 330]], 5, ilShade(c, 0.6)); ilFill(g, (k) => k.roundRect(112, 72, 140, 78, 6), '#e8c874', [112, 72, 140, 78], { ...o, lw: 3 });
  ilStroke(g, [[128, 100], [236, 100]], 6, '#7a5a20'); ilStroke(g, [[128, 124], [208, 124]], 5, '#7a5a20'); ilFill(g, (k) => { k.moveTo(232, 22); k.lineTo(250, 22); k.lineTo(250, 58); k.lineTo(241, 50); k.lineTo(232, 58); k.closePath(); }, '#e8c874', [232, 22, 18, 36], { ...o, lw: 3 });
} };
ILL.mug = { w: 320, h: 300, draw(g, o) {
  const c = o.color || '#e8e2d4';
  g.save(); g.lineWidth = 26; g.strokeStyle = ilShade(c, 0.5); g.beginPath(); g.arc(244, 160, 48, -1.35, 1.35); g.stroke(); g.lineWidth = 16; g.strokeStyle = c; g.beginPath(); g.arc(244, 160, 48, -1.35, 1.35); g.stroke(); g.restore();
  ilFill(g, (k) => { k.moveTo(46, 70); k.lineTo(238, 70); k.lineTo(228, 250); k.quadraticCurveTo(142, 292, 56, 250); k.closePath(); }, c, [46, 70, 192, 222], o);
  ilFill(g, ilEllP(142, 70, 96, 22), '#5a3a22', [46, 48, 192, 44], { ...o, lw: 5 }); ilSpec(g, 78, 160, 10, 54, -0.05, 0.5);
  if (o.steam !== false) for (let i = 0; i < 3; i++) { g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(100 + i * 42, 40); g.bezierCurveTo(90 + i * 42, 20, 120 + i * 42, 10, 106 + i * 42, -14); g.stroke(); }
} };
ILL.key = { w: 400, h: 190, draw(g, o) {
  const c = o.color || '#e0b030'; ilFill(g, (k) => { k.rect(120, 80, 230, 28); }, c, [120, 80, 230, 28], { ...o, lw: 5 });
  ilFill(g, (k) => { k.rect(300, 108, 18, 44); k.rect(332, 108, 18, 34); }, c, [300, 108, 50, 44], { ...o, lw: 5 });
  ilFill(g, (k) => { ilEllP(70, 94, 62, 62)(k); k.moveTo(100, 94); k.arc(70, 94, 30, 0, Math.PI * 2, true); }, c, [8, 32, 124, 124], { ...o, lw: 6 }); ilSpec(g, 44, 62, 8, 20, -0.7, 0.6); ilSpec(g, 220, 88, 40, 4, 0, 0.5);
} };
ILL.clock = { w: 300, h: 300, draw(g, o) {
  ilFill(g, ilEllP(150, 150, 138, 138), o.color || '#c9962c', [12, 12, 276, 276], o); ilFill(g, ilEllP(150, 150, 114, 114), '#f6efdc', [36, 36, 228, 228], { ...o, lw: 4 });
  for (let i = 0; i < 12; i++) { const a = ilRad(i * 30 - 90); ilStroke(g, [[150 + Math.cos(a) * 94, 150 + Math.sin(a) * 94], [150 + Math.cos(a) * 106, 150 + Math.sin(a) * 106]], i % 3 ? 4 : 7, '#2a2024'); }
  const t = o.time || [10, 10], ha = ilRad(((t[0] % 12) + t[1] / 60) * 30 - 90), ma = ilRad(t[1] * 6 - 90);
  ilStroke(g, [[150, 150], [150 + Math.cos(ha) * 58, 150 + Math.sin(ha) * 58]], 10, '#2a2024'); ilStroke(g, [[150, 150], [150 + Math.cos(ma) * 86, 150 + Math.sin(ma) * 86]], 6, '#2a2024');
  ilFill(g, ilEllP(150, 150, 9, 9), '#b02a2a', [141, 141, 18, 18], { ...o, lw: 3 }); ilSpec(g, 100, 70, 40, 14, -0.5, 0.25);
} };
ILL.coin = { w: 260, h: 260, draw(g, o) {
  const c = o.color || '#e8b92c'; ilFill(g, ilEllP(130, 130, 118, 118), c, [12, 12, 236, 236], o); ilFill(g, ilEllP(130, 130, 94, 94), ilShade(c, 0.94), [36, 36, 188, 188], { ...o, lw: 4, ink: ilShade(c, 0.55) });
  g.fillStyle = ilShade(c, 0.55); g.font = 'bold 120px Impact, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.symbol || '$', 130, 138); ilSpec(g, 84, 70, 36, 12, -0.6, 0.45);
} };
ILL.bottle = { w: 200, h: 430, draw(g, o) {
  const c = o.color || '#3f9a6a', shape = (k) => { k.moveTo(78, 60); k.lineTo(122, 60); k.lineTo(122, 150); k.bezierCurveTo(122, 180, 170, 190, 170, 250); k.lineTo(170, 392); k.quadraticCurveTo(170, 412, 150, 412); k.lineTo(50, 412); k.quadraticCurveTo(30, 412, 30, 392); k.lineTo(30, 250); k.bezierCurveTo(30, 190, 78, 180, 78, 150); k.closePath(); };
  ilFill(g, shape, c, [30, 60, 140, 352], { ...o, lw: 6 });
  ilClipDo(g, shape, () => { g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(0, 0, 200, 230); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(140, 200, 40, 220); });
  ilFill(g, (k) => k.roundRect(76, 20, 48, 46, 8), '#b07a3c', [76, 20, 48, 46], { ...o, lw: 4 }); ilFill(g, (k) => k.roundRect(50, 270, 100, 90, 4), '#f1e8d0', [50, 270, 100, 90], { ...o, lw: 3 }); ilStroke(g, [[66, 300], [134, 300]], 6, '#7a5a30'); ilStroke(g, [[66, 326], [116, 326]], 5, '#7a5a30'); ilSpec(g, 54, 300, 7, 56, 0, 0.5);
} };
ILL.lightbulb = { w: 240, h: 380, draw(g, o) {
  if (o.on !== false) ilGlow(g, 120, 120, 170, '#ffe27a', 0.55);
  ilFill(g, (k) => { k.moveTo(78, 230); k.bezierCurveTo(30, 190, 20, 130, 42, 82); k.bezierCurveTo(70, 18, 170, 18, 198, 82); k.bezierCurveTo(220, 130, 210, 190, 162, 230); k.closePath(); }, o.on === false ? '#cfd8dc' : '#fff1a8', [22, 30, 196, 200], { ...o, lw: 6 });
  ilStroke(g, [[96, 230], [104, 150], [120, 120], [136, 150], [144, 230]], 5, '#b86a20'); ilFill(g, (k) => k.roundRect(76, 228, 88, 34, 6), '#aeb4ba', [76, 228, 88, 34], { ...o, lw: 5 }); ilFill(g, (k) => k.roundRect(80, 262, 80, 28, 6), '#8a9096', [80, 262, 80, 28], { ...o, lw: 5 }); ilFill(g, (k) => k.roundRect(88, 290, 64, 26, 10), '#555a60', [88, 290, 64, 26], { ...o, lw: 5 }); ilSpec(g, 70, 90, 10, 26, -0.4, 0.6);
} };
ILL.chest = { w: 400, h: 320, draw(g, o) {
  const wood = o.color || '#8a5a2e', band = '#b8bfc6';
  ilFill(g, (k) => k.roundRect(30, 130, 340, 170, 10), wood, [30, 130, 340, 170], o);
  ilClipDo(g, (k) => k.rect(30, 130, 340, 170), () => { g.strokeStyle = ilShade(wood, 0.62); g.lineWidth = 3; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(30, 130 + i * 34); g.lineTo(370, 130 + i * 34); g.stroke(); } });
  ilFill(g, (k) => { k.moveTo(30, 140); k.bezierCurveTo(30, 40, 370, 40, 370, 140); k.closePath(); }, ilShade(wood, 1.08), [30, 40, 340, 100], o);
  [90, 310].forEach((x) => ilFill(g, (k) => k.rect(x - 14, 62, 28, 238), band, [x - 14, 62, 28, 238], { ...o, lw: 4 }));
  ilFill(g, (k) => k.roundRect(172, 120, 56, 62, 8), '#e0b030', [172, 120, 56, 62], o); ilFill(g, ilEllP(200, 148, 8, 8), '#3a2a10', [192, 140, 16, 16], { ...o, lw: 0 });
  if (o.open) ilGlow(g, 200, 120, 140, '#ffd24a', 0.6);
} };
// ---------------------------------------------------------------- scenery
ILL.tree = { w: 380, h: 540, draw(g, o) {
  const leaf = o.color || '#4f9a3a';
  ilFill(g, (k) => { k.moveTo(160, 520); k.quadraticCurveTo(176, 440, 168, 300); k.lineTo(216, 300); k.quadraticCurveTo(210, 440, 232, 520); k.closePath(); }, '#7a5230', [160, 300, 72, 220], o);
  ilStroke(g, [[184, 330], [182, 420]], 4, '#4a3018'); ilStroke(g, [[204, 350], [208, 450]], 4, '#4a3018');
  [[190, 150, 130], [110, 210, 100], [270, 210, 100], [150, 110, 88], [240, 120, 90]].forEach(([x, y, r], i) => ilFill(g, ilEllP(x, y, r, r * 0.92), ilMix(leaf, '#ffffff', i * 0.03), [x - r, y - r, r * 2, r * 2], { ...o, lw: 6 }));
  const r = ilRnd(o.seed || 4); for (let i = 0; i < 26; i++) ilSpec(g, 70 + r() * 240, 60 + r() * 200, 8 + r() * 10, 5 + r() * 6, r() * 3, 0.14);
} };
ILL.pine = { w: 280, h: 540, draw(g, o) {
  const c = o.color || '#2f7a4a'; ilFill(g, (k) => k.rect(124, 440, 32, 90), '#6a4428', [124, 440, 32, 90], o);
  [[400, 118], [300, 98], [200, 78], [110, 58]].forEach(([y, hw], i) => ilFill(g, (k) => { k.moveTo(140, y - 130); k.lineTo(140 + hw + 22, y + 26); for (let j = 3; j >= -3; j--) k.lineTo(140 + j * (hw / 3.5), y + 8 + (j % 2 ? 10 : 22)); k.lineTo(140 - hw - 22, y + 26); k.closePath(); }, ilMix(c, '#ffffff', i * 0.04), [18, y - 130, 244, 170], o));
  if (o.snow) [[270, 70], [170, 50]].forEach(([y, w]) => ilFill(g, (k) => { k.moveTo(140, y - 80); k.lineTo(140 + w, y - 4); k.lineTo(140 - w, y - 4); k.closePath(); }, '#f4f8fc', [140 - w, y - 80, w * 2, 76], { ...o, lw: 0 }));
} };
ILL.cloud = { w: 420, h: 230, draw(g, o) {
  const c = o.color || '#ffffff', parts = [[110, 140, 70], [190, 100, 86], [280, 120, 76], [340, 150, 56], [220, 160, 70]]; g.lineJoin = 'round';
  if (o.style === 'toon') { g.fillStyle = ILL_INK; parts.forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r + 7, 0, 7); g.fill(); }); }
  parts.forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = c; g.fill(); });
  ilClipDo(g, (k) => parts.forEach(([x, y, r]) => { k.moveTo(x + r, y); k.arc(x, y, r, 0, 7); }), () => { const gr = g.createLinearGradient(0, 60, 0, 230); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(120,140,190,.38)'); g.fillStyle = gr; g.fillRect(0, 0, 420, 230); });
} };
ILL.mountain = { w: 520, h: 340, draw(g, o) {
  const c = o.color || '#7a8aa0'; [[130, 120, 260, 'a'], [330, 50, 360, 'b']].forEach(([cx, top, hw]) => {
    const base = 320, L = cx - hw * 0.5, R = cx + hw * 0.5; ilFill(g, (k) => { k.moveTo(L, base); k.lineTo(cx - 12, top + 18); k.lineTo(cx, top); k.lineTo(cx + 14, top + 22); k.lineTo(R, base); k.closePath(); }, c, [L, top, hw, base - top], o);
    ilClipDo(g, (k) => { k.moveTo(L, base); k.lineTo(cx, top); k.lineTo(R, base); k.closePath(); }, () => { g.fillStyle = 'rgba(20,30,60,.28)'; g.beginPath(); g.moveTo(cx, top); g.lineTo(R + 4, base); g.lineTo(cx + 20, base); g.lineTo(cx - 10, top + 120); g.closePath(); g.fill(); });
    ilFill(g, (k) => { k.moveTo(cx, top); k.lineTo(cx + 46, top + 70); k.lineTo(cx + 20, top + 62); k.lineTo(cx + 4, top + 84); k.lineTo(cx - 16, top + 62); k.lineTo(cx - 46, top + 74); k.closePath(); }, '#f6f9fc', [cx - 46, top, 92, 84], { ...o, lw: 3 }); });
} };
ILL.house = { w: 380, h: 400, draw(g, o) {
  const wall = o.color || '#e8d4a8';
  ilFill(g, (k) => k.rect(60, 190, 260, 190), wall, [60, 190, 260, 190], o); ilFill(g, (k) => k.rect(250, 70, 36, 90), '#a05a40', [250, 70, 36, 90], { ...o, lw: 4 });
  ilFill(g, (k) => { k.moveTo(30, 200); k.lineTo(190, 60); k.lineTo(350, 200); k.closePath(); }, '#b8503a', [30, 60, 320, 140], o);
  ilClipDo(g, (k) => { k.moveTo(30, 200); k.lineTo(190, 60); k.lineTo(350, 200); k.closePath(); }, () => { g.strokeStyle = 'rgba(60,20,10,.4)'; g.lineWidth = 3; for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(0, 60 + i * 28); g.lineTo(380, 60 + i * 28); g.stroke(); } });
  ilFill(g, (k) => k.roundRect(160, 270, 64, 110, [30, 30, 0, 0]), '#7a4a2a', [160, 270, 64, 110], o); ilFill(g, ilEllP(208, 330, 5, 5), '#e0b030', [203, 325, 10, 10], { ...o, lw: 0 });
  [[84, 230], [240, 230]].forEach(([x, y]) => { ilFill(g, (k) => k.rect(x, y, 56, 56), '#bfe3f5', [x, y, 56, 56], { ...o, lw: 5 }); ilStroke(g, [[x + 28, y], [x + 28, y + 56]], 4, '#6a4a2a'); ilStroke(g, [[x, y + 28], [x + 56, y + 28]], 4, '#6a4a2a'); });
} };
ILL.flower = { w: 220, h: 460, draw(g, o) {
  const c = o.color || '#e8507a'; ilStroke(g, [[110, 440], [112, 300], [108, 200]], 12, '#3f8a3a'); ilLeaf(g, 112, 380, -0.5, 90, 22, '#4fa045', o); ilLeaf(g, 112, 330, Math.PI + 0.5, 90, 22, '#4fa045', o);
  const n = o.petals || 8; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; g.save(); g.translate(108, 150); g.rotate(a); ilFill(g, ilEllP(54, 0, 52, 26), ilMix(c, '#ffffff', (i % 2) * 0.1), [2, -26, 104, 52], { ...o, lw: 4 }); g.restore(); }
  ilFill(g, ilEllP(108, 150, 30, 30), '#f2c230', [78, 120, 60, 60], o); const r = ilRnd(7); g.fillStyle = '#a06a10'; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(94 + r() * 28, 136 + r() * 28, 2.4, 0, 7); g.fill(); }
} };
ILL.rock = { w: 340, h: 240, draw(g, o) {
  const c = o.color || '#8a8f98', shape = (k) => ilBlob(k, [[40, 200], [30, 130], [90, 60], [170, 30], [250, 60], [310, 130], [300, 200], [170, 222]]); ilFill(g, shape, c, [30, 30, 280, 192], o);
  ilClipDo(g, shape, () => { g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.moveTo(90, 60); g.lineTo(170, 30); g.lineTo(190, 120); g.lineTo(110, 130); g.closePath(); g.fill(); g.fillStyle = 'rgba(10,10,30,.25)'; g.beginPath(); g.moveTo(190, 120); g.lineTo(250, 60); g.lineTo(310, 130); g.lineTo(300, 200); g.lineTo(200, 215); g.closePath(); g.fill(); g.strokeStyle = 'rgba(30,30,40,.5)'; g.lineWidth = 3; g.beginPath(); g.moveTo(110, 130); g.lineTo(190, 120); g.lineTo(200, 215); g.stroke(); });
  if (o.moss) ilClipDo(g, shape, () => { g.fillStyle = '#5a9a3a'; g.beginPath(); g.ellipse(150, 40, 90, 26, 0, 0, 7); g.fill(); });
} };
ILL.mushroom = { w: 280, h: 300, draw(g, o) {
  const c = o.color || '#d83a34'; ilFill(g, (k) => { k.moveTo(100, 150); k.lineTo(180, 150); k.lineTo(190, 270); k.quadraticCurveTo(140, 292, 90, 270); k.closePath(); }, '#f1e6d0', [90, 150, 100, 140], o);
  const cap = (k) => { k.moveTo(24, 160); k.bezierCurveTo(24, 30, 256, 30, 256, 160); k.quadraticCurveTo(140, 190, 24, 160); k.closePath(); }; ilFill(g, cap, c, [24, 40, 232, 140], o);
  ilClipDo(g, cap, () => { g.fillStyle = '#fff6e8'; [[80, 100, 22], [150, 70, 26], [210, 112, 20], [120, 140, 14], [186, 150, 12]].forEach(([x, y, r]) => { g.beginPath(); g.ellipse(x, y, r, r * 0.7, 0, 0, 7); g.fill(); }); }); ilSpec(g, 70, 74, 30, 10, -0.5, 0.35);
} };
ILL.sun = { w: 320, h: 320, draw(g, o) {
  const c = o.color || '#ffc830'; ilGlow(g, 160, 160, 160, c, 0.45);
  for (let i = 0; i < 12; i++) { g.save(); g.translate(160, 160); g.rotate(i * Math.PI / 6); ilFill(g, (k) => { k.moveTo(100, -16); k.lineTo(152, 0); k.lineTo(100, 16); k.closePath(); }, '#ffb020', [100, -16, 52, 32], { ...o, lw: 4 }); g.restore(); }
  ilFill(g, ilEllP(160, 160, 92, 92), c, [68, 68, 184, 184], o); ilSpec(g, 126, 120, 34, 18, -0.6, 0.4);
} };
ILL.moon = { w: 260, h: 280, draw(g, o) {
  const c = o.color || '#f4efd0', shape = (k) => { k.moveTo(180, 20); k.bezierCurveTo(30, 20, -10, 250, 180, 262); k.bezierCurveTo(90, 220, 90, 70, 180, 20); k.closePath(); }; ilGlow(g, 110, 140, 140, '#fff6c0', 0.25);
  ilFill(g, shape, c, [10, 20, 170, 242], o); ilClipDo(g, shape, () => { g.fillStyle = ilShade(c, 0.86); [[70, 100, 16], [60, 180, 22], [100, 140, 10]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }); });
} };
ILL.cactus = { w: 260, h: 460, draw(g, o) {
  const c = o.color || '#4a9a5a', arm = (k, side) => { const s = side; k.moveTo(130 + s * 40, 290); k.lineTo(130 + s * 90, 290); k.quadraticCurveTo(130 + s * 112, 290, 130 + s * 112, 260); k.lineTo(130 + s * 112, 180); k.quadraticCurveTo(130 + s * 112, 150, 130 + s * 86, 150); k.quadraticCurveTo(130 + s * 62, 150, 130 + s * 62, 180); k.lineTo(130 + s * 62, 236); k.lineTo(130 + s * 40, 236); };
  ilFill(g, (k) => arm(k, -1), c, [18, 150, 94, 140], o); ilFill(g, (k) => arm(k, 1), c, [148, 150, 94, 140], o);
  ilFill(g, (k) => { k.moveTo(86, 440); k.lineTo(86, 90); k.quadraticCurveTo(86, 28, 130, 28); k.quadraticCurveTo(174, 28, 174, 90); k.lineTo(174, 440); k.closePath(); }, c, [86, 28, 88, 412], o);
  for (let i = 0; i < 3; i++) ilStroke(g, [[112 + i * 18, 50], [112 + i * 18, 430]], 3, ilShade(c, 0.6)); const r = ilRnd(9); g.fillStyle = '#f8f0c8'; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc(92 + r() * 76, 60 + r() * 370, 2, 0, 7); g.fill(); }
  ilFill(g, ilEllP(130, 30, 16, 12), '#f06aa0', [114, 18, 32, 24], { ...o, lw: 3 });
} };
// ---------------------------------------------------------------- animals (generic quadruped + fish + butterfly; birds live in bird.js)
const ILL_QUAD = {
  cat: { body: '#c98a4a', belly: '#f0dcc0', ear: 'point', snout: 0.5, tail: 'whip', stripes: true, size: 1, patch: '#f0dcc0', nose: '#e88a90' },
  dog: { body: '#b0743a', belly: '#f0dcc0', ear: 'floppy', snout: 1, tail: 'whip', stripes: false, size: 1.1, patch: '#6a4222', nose: '#2a2024' },
  rabbit: { body: '#cfc6b8', belly: '#f6f2ea', ear: 'long', snout: 0.4, tail: 'ball', stripes: false, size: 0.95, patch: '#f6f2ea', nose: '#e88a90' },
  fox: { body: '#e0762a', belly: '#f6efe2', ear: 'point', snout: 1.3, tail: 'bushy', stripes: false, size: 1.05, patch: '#f6efe2', nose: '#2a2024', socks: '#3a2a22' },
};
const ilFur = (g, path, col, seed, n = 90, len = 14) => ilClipDo(g, path, () => { const r = ilRnd(seed); g.lineWidth = 2.4; g.lineCap = 'round'; for (let i = 0; i < n; i++) { const x = r() * 560, y = r() * 420; g.strokeStyle = r() > 0.5 ? ilShade(col, 0.82) : ilMix(col, '#ffffff', 0.18); g.globalAlpha = 0.45; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 3, y + len * (0.6 + r())); g.stroke(); } g.globalAlpha = 1; });
Object.keys(ILL_QUAD).forEach((kind) => { ILL[kind] = { w: 580, h: 430, draw(g, o) {
  const q = { ...ILL_QUAD[kind], ...(o.colors || {}) }, c = o.color || q.body, st = o, seed = o.seed || 5, walk = o.step ? Math.sin(o.step * Math.PI * 2) * 22 : 0;
  const bodyP = ilEllP(250, 235, 160, 98), headX = 428, headY = 160;
  // tail (behind)
  if (q.tail === 'whip') ilFill(g, (k) => { k.moveTo(100, 220); k.bezierCurveTo(40, 190, 20, 120, 60, 70); k.lineTo(78, 82); k.bezierCurveTo(52, 126, 66, 170, 120, 196); k.closePath(); }, c, [20, 70, 100, 150], { ...st, lw: 5 });
  if (q.tail === 'bushy') { ilFill(g, (k) => { k.moveTo(100, 230); k.bezierCurveTo(30, 250, 10, 150, 70, 100); k.bezierCurveTo(60, 160, 100, 200, 130, 206); k.closePath(); }, c, [10, 100, 120, 150], { ...st, lw: 5 }); ilFill(g, (k) => { k.moveTo(70, 100); k.bezierCurveTo(52, 124, 46, 150, 54, 176); k.bezierCurveTo(30, 150, 36, 120, 70, 100); k.closePath(); }, q.patch, [30, 100, 40, 76], { ...st, lw: 3 }); }
  if (q.tail === 'ball') ilFill(g, ilEllP(92, 214, 30, 30), q.belly, [62, 184, 60, 60], { ...st, lw: 5 });
  // far legs, body, near legs
  const leg = (x, dx, col) => { ilFill(g, (k) => { k.moveTo(x - 20, 270); k.lineTo(x + 20, 270); k.lineTo(x + 16 + dx, 388); k.lineTo(x - 18 + dx, 388); k.closePath(); }, col, [x - 20, 270, 40, 118], { ...st, lw: 5 }); ilFill(g, ilEllP(x + dx + 4, 392, 30, 16), q.socks || col, [x + dx - 26, 376, 60, 32], { ...st, lw: 5 }); };
  leg(170, walk, ilShade(c, 0.86)); leg(340, -walk, ilShade(c, 0.86));
  ilFill(g, bodyP, c, [90, 137, 320, 196], { ...st, lw: 6 }); ilFur(g, bodyP, c, seed);
  ilClipDo(g, bodyP, () => { g.fillStyle = q.belly; g.beginPath(); g.ellipse(270, 320, 170, 62, 0, 0, 7); g.fill(); if (q.stripes) { g.strokeStyle = ilShade(c, 0.62); g.lineWidth = 9; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(150 + i * 40, 142); g.quadraticCurveTo(156 + i * 40, 180, 148 + i * 40, 214); g.stroke(); } } });
  leg(130, -walk, c); leg(380, walk, c);
  // head
  const headP = ilEllP(headX, headY, 82, 76);
  if (q.ear === 'long') [[-30, -1], [26, 1]].forEach(([dx, s], i) => ilFill(g, ilEllP(headX + dx, headY - 120, 22, 78, 0.12 * s), i ? c : ilShade(c, 0.9), [headX + dx - 22, headY - 198, 44, 156], { ...st, lw: 5 }));
  else if (q.ear === 'point') [[-40, -1], [36, 1]].forEach(([dx, s]) => ilFill(g, (k) => { k.moveTo(headX + dx - 28, headY - 40); k.lineTo(headX + dx + s * 6, headY - 118); k.lineTo(headX + dx + 28, headY - 40); k.closePath(); }, c, [headX + dx - 28, headY - 118, 56, 78], { ...st, lw: 5 }));
  if (q.ear === 'floppy') ilFill(g, (k) => { k.moveTo(headX - 52, headY - 50); k.quadraticCurveTo(headX - 100, headY + 20, headX - 66, headY + 84); k.quadraticCurveTo(headX - 30, headY + 50, headX - 20, headY - 40); k.closePath(); }, q.patch, [headX - 100, headY - 50, 80, 134], { ...st, lw: 5 });
  const sn = 40 * q.snout; ilFill(g, ilEllP(headX + 62 + sn * 0.4, headY + 20, 30 + sn, 26 + sn * 0.3), q.snout > 0.8 ? q.belly : ilMix(c, '#ffffff', 0.18), [headX + 30, headY - 10, 70 + sn * 2, 60], { ...st, lw: 5 });
  ilFill(g, headP, c, [headX - 82, headY - 76, 164, 152], { ...st, lw: 6 }); ilFur(g, headP, c, seed + 3, 40, 10);
  ilFill(g, ilEllP(headX + 40, headY + 36, 50 + sn * 0.5, 34), q.snout > 0.8 ? q.belly : ilMix(c, '#ffffff', 0.2), [headX - 10, headY + 2, 100 + sn, 68], { ...st, lw: 0 });
  ilFill(g, ilEllP(headX + 76 + sn * 0.9, headY + 6, 13, 10), q.nose, [headX + 62, headY - 4, 28, 20], { ...st, lw: 4 });
  const ex = headX + 22, ey = headY - 18; ilFill(g, ilEllP(ex, ey, 17, 21), '#fffdf5', [ex - 17, ey - 21, 34, 42], { ...st, lw: 4 }); ilFill(g, ilEllP(ex + 4, ey + 1, 11, 15), '#3a2a18', [ex - 7, ey - 14, 22, 30], { ...st, lw: 0 }); g.fillStyle = '#060505'; g.beginPath(); g.arc(ex + 5, ey + 1, 7, 0, 7); g.fill(); ilSpec(g, ex, ey - 6, 4, 4, 0, 0.95);
  if (o.blink) ilStroke(g, [[ex - 16, ey], [ex + 16, ey]], 6, ILL_INK);
  ilStroke(g, [[headX + 60 + sn * 0.8, headY + 16], [headX + 60 + sn * 0.8, headY + 38], [headX + 40 + sn * 0.3, headY + 50]], 3.5, ilShade(c, 0.4));
  if (kind !== 'dog') [-1, 0, 1].forEach((i) => ilStroke(g, [[headX + 70 + sn * 0.8, headY + 22 + i * 4], [headX + 134 + sn * 0.9, headY + 14 + i * 16]], 2, '#f4f0e8'));
} }; });
ILL.fish = { w: 440, h: 280, draw(g, o) {
  const c = o.color || '#f08a2a'; ilFill(g, (k) => { k.moveTo(60, 140); k.lineTo(10, 70); k.quadraticCurveTo(40, 140, 10, 210); k.closePath(); }, ilShade(c, 0.9), [10, 70, 50, 140], o);
  ilFill(g, (k) => { k.moveTo(150, 70); k.quadraticCurveTo(200, 10, 270, 62); k.closePath(); }, ilShade(c, 0.88), [150, 10, 120, 60], o); ilFill(g, (k) => { k.moveTo(190, 200); k.quadraticCurveTo(210, 250, 250, 232); k.lineTo(240, 196); k.closePath(); }, ilShade(c, 0.88), [190, 196, 60, 54], o);
  const body = ilEllP(230, 140, 180, 82); ilFill(g, body, c, [50, 58, 360, 164], o);
  ilClipDo(g, body, () => { g.fillStyle = ilMix(c, '#ffffff', 0.55); g.beginPath(); g.ellipse(240, 220, 180, 50, 0, 0, 7); g.fill(); g.strokeStyle = ilShade(c, 0.7); g.lineWidth = 2.6; for (let r = 0; r < 5; r++) for (let q = 0; q < 9; q++) { g.beginPath(); g.arc(120 + q * 28 + (r % 2) * 14, 92 + r * 24, 13, 0.1 * Math.PI, 0.9 * Math.PI); g.stroke(); } });
  ilStroke(g, [[330, 80], [350, 140], [330, 200]], 5, ilShade(c, 0.5)); ilFill(g, ilEllP(366, 120, 15, 15), '#fffdf5', [351, 105, 30, 30], { ...o, lw: 4 }); g.fillStyle = '#080808'; g.beginPath(); g.arc(369, 121, 8, 0, 7); g.fill(); ilSpec(g, 365, 116, 3, 3, 0, 0.95); ilStroke(g, [[408, 150], [394, 160]], 4, ilShade(c, 0.4));
} };
ILL.butterfly = { w: 380, h: 320, draw(g, o) {
  const c = o.color || '#4a8ae0', f = 1 - 0.55 * (o.flap || 0);
  [-1, 1].forEach((s) => { g.save(); g.translate(190, 160); g.scale(f * s, 1); ilFill(g, (k) => { k.moveTo(0, -10); k.bezierCurveTo(60, -150, 170, -130, 168, -50); k.bezierCurveTo(166, 0, 70, 20, 0, 0); k.closePath(); }, c, [0, -150, 170, 160], { ...o, lw: 5 }); ilFill(g, (k) => { k.moveTo(0, 6); k.bezierCurveTo(90, 10, 150, 60, 120, 120); k.bezierCurveTo(90, 160, 20, 120, 0, 30); k.closePath(); }, ilShade(c, 1.12), [0, 6, 140, 150], { ...o, lw: 5 });
    g.fillStyle = '#fff6d8'; [[110, -70, 18], [70, 70, 14], [128, 84, 10]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }); g.restore(); });
  ilFill(g, ilEllP(190, 160, 10, 66), '#3a2a20', [180, 94, 20, 132], { ...o, lw: 4 }); ilStroke(g, [[188, 100], [150, 40]], 3.5, '#3a2a20'); ilStroke(g, [[192, 100], [232, 40]], 3.5, '#3a2a20');
} };
ILL.bird = { custom: true };

// ---------------------------------------------------------------- furniture & room dressing (v1.3)
// Props that fill a location so no wall or floor reads empty: classroom, living room,
// bedroom, kitchen, office, park, street, garden, schoolyard. See references/scene-dressing.md.
ILL.desk = { w: 520, h: 340, draw(g, o) {
  const wood = o.color || '#b27a44', dk = ilShade(wood, 0.72);
  ilFill(g, (k) => k.roundRect(20, 30, 480, 46, 12), wood, [20, 30, 480, 46], o);                    // tabletop
  ilFill(g, (k) => k.roundRect(48, 76, 424, 118, 8), ilShade(wood, 0.88), [48, 76, 424, 118], { ...o, lw: 5 }); // modesty panel
  ilClipDo(g, (k) => k.roundRect(48, 76, 424, 118, 8), () => { g.strokeStyle = 'rgba(60,30,10,.35)'; g.lineWidth = 3; for (let y = 110; y < 190; y += 26) { g.beginPath(); g.moveTo(48, y); g.lineTo(472, y); g.stroke(); } });
  ilFill(g, (k) => k.roundRect(52, 194, 26, 136, 6), dk, [52, 194, 26, 136], { ...o, lw: 5 });      // legs
  ilFill(g, (k) => k.roundRect(442, 194, 26, 136, 6), dk, [442, 194, 26, 136], { ...o, lw: 5 });
  ilFill(g, (k) => k.roundRect(78, 268, 364, 24, 6), dk, [78, 268, 364, 24], { ...o, lw: 5 });      // lower shelf
  [['#b8323a', 100, 56], ['#3a8ae0', 130, 68], ['#58b848', 158, 48]].forEach(([c, x, h]) => ilFill(g, (k) => k.roundRect(x, 268 - h, 24, h, 4), c, [x, 268 - h, 24, h], { ...o, lw: 4 })); // books on the shelf
  ilSpec(g, 90, 52, 60, 8, 0, 0.3);
} };
ILL.blackboard = { w: 520, h: 300, draw(g, o) {
  const board = o.color || '#2f5a3a';
  ilFill(g, (k) => k.roundRect(16, 16, 488, 240, 10), '#7a4a28', [16, 16, 488, 240], o);             // wood frame
  ilFill(g, (k) => k.roundRect(30, 30, 460, 212, 6), board, [30, 30, 460, 212], { ...o, lw: 4 });  // board
  g.save(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 5; g.lineCap = 'round';        // chalk sun
  g.beginPath(); g.arc(90, 90, 26, 0, 7); g.stroke();
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(90 + Math.cos(a) * 34, 90 + Math.sin(a) * 34); g.lineTo(90 + Math.cos(a) * 46, 90 + Math.sin(a) * 46); g.stroke(); }
  g.restore();
  g.fillStyle = 'rgba(255,255,255,.9)'; g.font = 'bold 64px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('2 + 2 = 4', 300, 100);
  g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 4; g.beginPath(); g.moveTo(170, 150); g.lineTo(430, 150); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.75)'; g.font = 'bold 40px sans-serif'; g.fillText('A B C', 300, 195);
  ilFill(g, (k) => k.roundRect(30, 248, 460, 18, 6), '#8a6a42', [30, 248, 460, 18], { ...o, lw: 4 }); // chalk tray
  ilFill(g, (k) => k.roundRect(400, 232, 64, 16, 4), '#5a4a3a', [400, 232, 64, 16], { ...o, lw: 3 }); // eraser
  ilFill(g, (k) => k.roundRect(60, 236, 34, 10, 3), '#ffffff', [60, 236, 34, 10], { ...o, lw: 2 });  // chalk stick
} };
ILL.poster = { w: 360, h: 480, draw(g, o) {
  const head = o.color || '#3a8ae0';
  ilFill(g, (k) => k.roundRect(14, 14, 332, 452, 10), '#f6f2e8', [14, 14, 332, 452], o);             // paper
  ilFill(g, (k) => k.roundRect(14, 14, 332, 96, [10, 10, 0, 0]), head, [14, 14, 332, 96], { ...o, lw: 5 }); // header band
  g.save(); g.translate(180, 210); g.fillStyle = '#f2c230'; g.strokeStyle = ilShade('#f2c230', 0.5); g.lineWidth = 5; g.beginPath(); // star
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 34 : 78; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
  g.closePath(); g.fill(); g.stroke(); g.restore();
  [[60, 320, 240], [80, 352, 200], [70, 384, 220]].forEach(([x, y, w]) => { g.fillStyle = '#8a8f98'; g.beginPath(); g.roundRect(x, y, w, 14, 7); g.fill(); }); // text lines
  [[30, 30], [330, 30], [30, 450], [330, 450]].forEach(([x, y]) => { g.fillStyle = '#c0302a'; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); }); // pins
  ilSpec(g, 70, 60, 40, 10, -0.5, 0.2);
} };
ILL.bookshelf = { w: 420, h: 520, draw(g, o) {
  const wood = o.color || '#8a5a2e', dk = ilShade(wood, 0.7);
  ilFill(g, (k) => k.roundRect(20, 20, 380, 480, 10), wood, [20, 20, 380, 480], o);                 // frame
  ilFill(g, (k) => k.rect(44, 44, 332, 432), ilShade(wood, 0.6), [44, 44, 332, 432], { ...o, lw: 3 }); // inner back
  [170, 300, 430].forEach((y) => ilFill(g, (k) => k.roundRect(44, y, 332, 18, 4), dk, [44, y, 332, 18], { ...o, lw: 4 })); // shelves
  const cols = ['#b8323a', '#3a8ae0', '#58b848', '#f2c230', '#8a5ad0', '#e060a8', '#f08a2a'], r = ilRnd(o.seed || 11);
  [[44, 170], [44, 300], [44, 430]].forEach(([x0, y1]) => { let x = x0 + 8;
    while (x < 340) { const w = 22 + r() * 14, h = 62 + r() * 46, c = cols[Math.floor(r() * cols.length)];
      ilFill(g, (k) => k.roundRect(x, y1 - h, w, h, 3), c, [x, y1 - h, w, h], { ...o, lw: 3 });
      ilStroke(g, [[x + 4, y1 - h + 12], [x + w - 4, y1 - h + 12]], 3, 'rgba(255,255,255,.5)');
      x += w + 4; if (r() < 0.12) x += 18; } });
  ilFill(g, ilEllP(330, 144, 26, 26), '#e84a4a', [304, 118, 52, 52], { ...o, lw: 4 });             // ball on the top shelf
} };
ILL.lamp = { w: 220, h: 380, draw(g, o) {
  if (o.on !== false) ilGlow(g, 110, 130, 150, '#ffe08a', 0.5);
  ilFill(g, (k) => k.roundRect(70, 330, 80, 26, 8), '#4a3e48', [70, 330, 80, 26], { ...o, lw: 5 }); // base
  ilFill(g, (k) => k.roundRect(102, 190, 16, 140, 6), '#8a7a5a', [102, 190, 16, 140], { ...o, lw: 4 }); // stem
  const shade = o.color || '#e0705a';
  ilFill(g, (k) => { k.moveTo(50, 190); k.lineTo(170, 190); k.lineTo(196, 60); k.lineTo(24, 60); k.closePath(); }, shade, [24, 60, 172, 130], o); // shade
  ilFill(g, ilEllP(110, 190, 72, 12), ilShade(shade, 0.7), [38, 178, 144, 24], { ...o, lw: 3 });
  ilSpec(g, 70, 100, 14, 30, -0.4, 0.4);
} };
ILL.bench = { w: 460, h: 300, draw(g, o) {
  const wood = o.color || '#a8743a', iron = '#3a3e48';
  [50, 390].forEach((x) => ilFill(g, (k) => k.roundRect(x, 60, 20, 230, 6), iron, [x, 60, 20, 230], { ...o, lw: 4 })); // end posts
  [70, 110].forEach((y) => ilFill(g, (k) => k.roundRect(70, y, 320, 30, 8), wood, [70, y, 320, 30], { ...o, lw: 5 })); // backrest slats
  [165, 200].forEach((y) => ilFill(g, (k) => k.roundRect(60, y, 340, 26, 8), ilShade(wood, 1.05), [60, y, 340, 26], { ...o, lw: 5 })); // seat slats
  [40, 380].forEach((x) => ilFill(g, (k) => k.roundRect(x, 150, 40, 14, 7), iron, [x, 150, 40, 14], { ...o, lw: 4 })); // armrests
  ilSpec(g, 100, 80, 60, 8, 0, 0.25);
} };
ILL.fence = { w: 520, h: 240, draw(g, o) {
  const c = o.color || '#f4f0e6';
  [90, 150].forEach((y) => ilFill(g, (k) => k.roundRect(10, y, 500, 20, 6), ilShade(c, 0.85), [10, y, 500, 20], { ...o, lw: 4 })); // rails
  for (let i = 0; i < 7; i++) { const x = 24 + i * 72;
    ilFill(g, (k) => { k.moveTo(x, 220); k.lineTo(x, 40); k.lineTo(x + 26, 14); k.lineTo(x + 52, 40); k.lineTo(x + 52, 220); k.closePath(); }, c, [x, 14, 52, 206], { ...o, lw: 4 });
    ilFill(g, ilEllP(x + 26, 30, 5, 5), ilShade(c, 0.6), [x + 21, 25, 10, 10], { ...o, lw: 0 }); }
} };
ILL.bed = { w: 520, h: 340, draw(g, o) {
  const blanket = o.color || '#3a8ae0';
  ilFill(g, (k) => k.roundRect(30, 40, 40, 230, 10), '#7a4a28', [30, 40, 40, 230], o);              // headboard
  ilFill(g, (k) => k.roundRect(60, 200, 430, 70, 14), '#f4f0e6', [60, 200, 430, 70], o);           // mattress
  ilFill(g, (k) => k.roundRect(76, 130, 120, 70, 16), '#ffffff', [76, 130, 120, 70], { ...o, lw: 4 }); // pillow
  ilFill(g, (k) => { k.moveTo(210, 200); k.lineTo(490, 200); k.lineTo(490, 260); k.lineTo(210, 260); k.closePath(); }, blanket, [210, 200, 280, 60], { ...o, lw: 5 }); // blanket
  ilFill(g, (k) => k.roundRect(210, 200, 280, 14, 6), ilShade(blanket, 1.2), [210, 200, 280, 14], { ...o, lw: 0 });
  [[60, 270], [470, 270]].forEach(([x, y]) => ilFill(g, (k) => k.roundRect(x, y, 20, 60, 5), '#5a3a20', [x, y, 20, 60], { ...o, lw: 4 })); // legs
  ilSpec(g, 120, 210, 60, 8, 0, 0.25);
} };
ILL.plant = { w: 260, h: 420, draw(g, o) {
  const leaf = o.color || '#4f9a3a';
  [[130, 90, 46, 110, -0.5], [90, 130, 40, 100, -0.9], [170, 130, 40, 100, 0.9], [130, 60, 42, 120, 0], [70, 180, 36, 90, -1.2], [190, 180, 36, 90, 1.2]].forEach(([x, y, rx, ry, rot]) => ilFill(g, ilEllP(x, y, rx, ry, rot), leaf, [x - rx, y - ry, rx * 2, ry * 2], { ...o, lw: 4 })); // leaves
  ilSpec(g, 100, 80, 12, 30, -0.4, 0.35);
  ilFill(g, (k) => { k.moveTo(70, 260); k.lineTo(190, 260); k.lineTo(176, 380); k.lineTo(84, 380); k.closePath(); }, '#b85a30', [70, 260, 120, 120], o); // pot
  ilFill(g, (k) => k.roundRect(60, 244, 140, 26, 8), '#c86a3a', [60, 244, 140, 26], { ...o, lw: 5 }); // pot rim
  ilFill(g, (k) => k.roundRect(104, 380, 52, 20, 6), '#8a4a26', [104, 380, 52, 20], { ...o, lw: 4 }); // pot foot
} };

// ---------------------------------------------------------------- seed cycle (v1.7)
// A farmer sows a seed, the seed grows into rice (or a tree). Stages are
// separate kinds so a story can swap them with growStage() (engine/anim.js):
// seed -> sprout -> riceYoung -> riceGrown -> riceRipe (rice) and
// seed -> sprout -> sapling -> tree (tree). See references/seed-cycle.md.
ILL.seed = { w: 200, h: 160, draw(g, o) {
  const c = o.color || '#e8b92c';
  const grain = (k) => { k.moveTo(100, 12); k.bezierCurveTo(158, 34, 176, 86, 148, 128); k.bezierCurveTo(128, 152, 72, 152, 52, 128); k.bezierCurveTo(24, 86, 42, 34, 100, 12); k.closePath(); };
  ilFill(g, grain, c, [24, 12, 152, 140], o);
  ilClipDo(g, grain, () => { g.strokeStyle = ilShade(c, 0.62); g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(78, 30); g.quadraticCurveTo(66, 80, 80, 128); g.stroke();
    g.beginPath(); g.moveTo(122, 30); g.quadraticCurveTo(134, 80, 120, 128); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; g.beginPath(); g.moveTo(100, 20); g.quadraticCurveTo(104, 70, 100, 132); g.stroke(); });
  ilStroke(g, [[100, 12], [104, -6]], 5, '#c8901e'); ilSpec(g, 72, 60, 10, 26, -0.5, 0.5);
} };
ILL.sprout = { w: 260, h: 340, draw(g, o) {
  const leaf = o.color || '#6fbf4a';
  ilFill(g, ilEllP(130, 322, 96, 20), '#6a4a2a', [34, 302, 192, 40], { ...o, lw: 4 });   // soil mound
  ilStroke(g, [[130, 322], [128, 250]], 9, '#4f9a3a');                                     // stem
  ilStroke(g, [[130, 322], [112, 332], [100, 336]], 4, '#8a6a3a'); ilStroke(g, [[130, 322], [150, 332], [162, 336]], 4, '#8a6a3a'); // roots into the mound
  ilLeaf(g, 128, 252, -2.2, 110, 26, leaf, o); ilLeaf(g, 132, 252, -0.9, 118, 26, ilMix(leaf, '#ffffff', 0.12), o);
  ilLeaf(g, 130, 210, -1.57, 84, 20, ilMix(leaf, '#ffffff', 0.2), o); ilSpec(g, 96, 200, 8, 18, -0.4, 0.4);
} };
const ilRiceClump = (g, o, cx, baseY, leaves) => {   // leaves: [angle(rad, -PI/2 = up), len, w, shade]
  leaves.forEach(([a, len, w, sh], i) => { const col = ilMix(o.color || '#58b848', '#ffffff', sh);
    ilLeaf(g, cx, baseY, a, len, w, col, o); });
  ilStroke(g, [[cx, baseY], [cx, baseY - 60]], 7, ilShade(o.color || '#58b848', 0.7)); };
ILL.riceYoung = { w: 380, h: 460, draw(g, o) {
  ilFill(g, ilEllP(190, 442, 90, 18), '#6a4a2a', [100, 424, 180, 36], { ...o, lw: 4 });   // muddy base
  ilRiceClump(g, { ...o, color: o.color || '#58b848' }, 190, 440,
    [[-2.72, 250, 15, 0], [-2.35, 300, 16, 0.06], [-1.95, 330, 17, 0.12], [-1.57, 340, 17, 0.16], [-1.19, 330, 17, 0.12], [-0.79, 300, 16, 0.06], [-0.42, 250, 15, 0]]);
} };
ILL.riceGrown = { w: 420, h: 520, draw(g, o) {
  const c = o.color || '#3f8a3a';
  ilFill(g, ilEllP(210, 502, 110, 20), '#5a3a22', [100, 482, 220, 40], { ...o, lw: 4 });
  ilRiceClump(g, { ...o, color: c }, 150, 500, [[-2.8, 300, 16, 0], [-2.4, 360, 17, 0.08], [-1.9, 390, 18, 0.14], [-1.4, 380, 17, 0.1]]);
  ilRiceClump(g, { ...o, color: c }, 270, 500, [[-1.7, 380, 17, 0.1], [-1.2, 390, 18, 0.14], [-0.7, 360, 17, 0.08], [-0.3, 300, 16, 0]]);
  ilRiceClump(g, { ...o, color: ilMix(c, '#ffffff', 0.1) }, 210, 500,
    [[-2.9, 340, 16, 0], [-2.5, 400, 18, 0.08], [-2.1, 430, 18, 0.14], [-1.57, 440, 18, 0.18], [-1.05, 430, 18, 0.14], [-0.65, 400, 18, 0.08], [-0.25, 340, 16, 0]]);
} };
ILL.riceRipe = { w: 460, h: 520, draw(g, o) {
  const gold = o.color || '#e8b92c', leaf = '#d8b830';
  ilFill(g, ilEllP(230, 502, 116, 20), '#5a3a22', [114, 482, 232, 40], { ...o, lw: 4 });
  // golden leaves behind the stalks
  [[-2.7, 300, 15], [-2.2, 340, 16], [-1.1, 350, 16], [-0.6, 320, 15], [-1.57, 360, 16]].forEach(([a, len, w]) => ilLeaf(g, 230, 498, a, len, w, leaf, o));
  // five stalks, each drooping into a panicle of grains
  const panicle = (x0, y0, dx, dy, n) => {
    ilStroke(g, [[x0, y0], [x0 + dx * 0.5, y0 + dy * 0.45], [x0 + dx, y0 + dy]], 7, ilShade(gold, 0.72));
    const tip = [x0 + dx, y0 + dy]; for (let i = 0; i < n; i++) { const t = i / (n - 1), px = tip[0] + (i % 2 ? 13 : -13) * (0.4 + 0.6 * t), py = tip[1] + 8 + t * 46;
      ilFill(g, ilEllP(px, py, 11, 17, (i % 2 ? 0.3 : -0.3)), i % 2 ? gold : ilMix(gold, '#ffffff', 0.14), [px - 11, py - 17, 22, 34], { ...o, lw: 3 }); } };
  panicle(230, 498, -150, -260, 9); panicle(230, 498, -70, -300, 10); panicle(230, 498, 0, -320, 10); panicle(230, 498, 70, -300, 10); panicle(230, 498, 150, -260, 9);
  ilSpec(g, 150, 300, 14, 40, -0.4, 0.3);
} };
ILL.sapling = { w: 300, h: 460, draw(g, o) {
  const leaf = o.color || '#6fbf4a';
  ilFill(g, ilEllP(150, 442, 70, 16), '#6a4a2a', [80, 426, 140, 32], { ...o, lw: 4 });
  ilStroke(g, [[150, 440], [146, 320], [150, 220]], 12, '#7a5230'); ilStroke(g, [[148, 330], [120, 280]], 7, '#7a5230'); ilStroke(g, [[150, 300], [182, 250]], 7, '#7a5230');
  [[150, 150, 72], [98, 196, 52], [202, 196, 52], [150, 104, 46]].forEach(([x, y, r], i) => ilFill(g, ilEllP(x, y, r, r * 0.9), ilMix(leaf, '#ffffff', i * 0.04), [x - r, y - r, r * 2, r * 2], { ...o, lw: 5 }));
  const r = ilRnd(o.seed || 6); for (let i = 0; i < 10; i++) ilSpec(g, 90 + r() * 120, 90 + r() * 130, 6 + r() * 7, 4 + r() * 5, r() * 3, 0.16);
} };
ILL.paddyField = { w: 520, h: 300, draw(g, o) {
  ilFill(g, (k) => k.roundRect(10, 60, 500, 34, 10), '#b08a4a', [10, 60, 500, 34], o);                    // bund (pematang)
  ilFill(g, (k) => k.roundRect(10, 60, 500, 12, 6), ilShade('#b08a4a', 1.2), [10, 60, 500, 12], { ...o, lw: 0 });
  ilFill(g, (k) => k.roundRect(20, 94, 480, 176, 8), '#a9c6d4', [20, 94, 480, 176], o);                 // water
  ilClipDo(g, (k) => k.roundRect(20, 94, 480, 176, 8), () => { g.fillStyle = 'rgba(255,255,255,.4)';
    [[60, 130, 90, 6], [300, 150, 120, 6], [150, 210, 100, 6], [380, 230, 90, 6]].forEach(([x, y, w, h]) => { g.beginPath(); g.ellipse(x, y, w / 2, h, 0, 0, 7); g.fill(); });
    g.strokeStyle = 'rgba(90,120,140,.5)'; g.lineWidth = 3; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(30, 170 + i * 34); g.lineTo(490, 170 + i * 34); g.stroke(); } });
  [[70, 150], [150, 150], [230, 150], [310, 150], [390, 150], [110, 220], [200, 220], [290, 220], [380, 220], [450, 220]].forEach(([x, y]) => {   // rice tufts in rows
    [-14, 0, 14].forEach((dx) => ilStroke(g, [[x + dx, y], [x + dx * 1.6, y - 34 - Math.abs(dx)]], 4, '#4f9a3a')); });
  ilFill(g, (k) => k.roundRect(20, 270, 480, 20, 6), '#8a6a42', [20, 270, 480, 20], { ...o, lw: 3 });  // mud edge
} };

// ---------------------------------------------------------------- cross-section (v1.9)
// The example video's signature shot: one frame shows the sky AND the soil
// below the ground line, so roots (cause) and growth (effect) are visible
// together. These items are the pieces of that shot — see
// references/cross-section.md and engine/crossSection.js (the screen-space
// composer that frames them). All four follow the same ILL contract as the
// seed-cycle items above.
// Partial-polyline helper: walk a list of paths and return the segments that
// make up the first t (0..1) of their total length, plus the tip point where
// the drawing stopped. Roots and cracks grow by drawing with a rising t.
const ilTraceParts = (paths, t) => {
  let total = 0; const segs = [];
  paths.forEach((pts) => { for (let i = 0; i + 1 < pts.length; i++) { const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); segs.push([pts[i], pts[i + 1], len]); total += len; } });
  let budget = ilClamp(t, 0, 1) * total, out = [], tip = paths[0][0];
  for (const [a, b, len] of segs) {
    if (budget <= 0) break;
    const take = Math.min(len, budget), k = take / len, p = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
    out.push([a, p]); tip = p; budget -= take;
  }
  return { parts: out, tip };
};
const ilTrace = (g, paths, t, w, col) => {
  const { parts, tip } = ilTraceParts(paths, t);
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = w; g.strokeStyle = col;
  parts.forEach(([a, b]) => { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); });
  g.restore(); return tip;
};
// Character seed: the plain grain from v1.7, but with a face, arms and an
// optional red headband — the emotional anchor of the story. moods:
// 'happy' (smile, raised brows), 'sad' (frown, downturned brows, tear),
// 'tired' (half-closed eyes, small open mouth, sweat drop),
// 'determined' (angled brows, firm mouth; add headband: true for the
// struggle beat). arms: false hides the little arms; armWave 0..1 raises
// the right arm (waving / pushing).
ILL.seedChar = { w: 320, h: 340, draw(g, o) {
  const c = o.color || '#e8b92c', mood = o.mood || 'happy';
  const grain = (k) => { k.moveTo(160, 48); k.bezierCurveTo(232, 76, 252, 160, 222, 228); k.bezierCurveTo(198, 272, 122, 272, 98, 228); k.bezierCurveTo(68, 160, 88, 76, 160, 48); k.closePath(); };
  ilFill(g, grain, c, [68, 48, 184, 224], o);
  ilClipDo(g, grain, () => { g.strokeStyle = ilShade(c, 0.62); g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(128, 66); g.quadraticCurveTo(116, 160, 130, 250); g.stroke();
    g.beginPath(); g.moveTo(192, 66); g.quadraticCurveTo(204, 160, 190, 250); g.stroke(); });
  ilSpec(g, 118, 110, 12, 30, -0.5, 0.5);
  // little arms (thin strokes with a small hand dot); right arm waves with armWave
  if (o.arms !== false) {
    const arm = (x0, y0, ang) => { g.save(); g.translate(x0, y0); g.rotate(ang);
      g.lineCap = 'round'; g.lineWidth = 11; g.strokeStyle = ILL_INK; g.beginPath(); g.moveTo(0, 0); g.lineTo(46, 0); g.stroke();
      g.lineWidth = 7; g.strokeStyle = c; g.beginPath(); g.moveTo(0, 0); g.lineTo(46, 0); g.stroke();
      g.fillStyle = c; g.beginPath(); g.arc(50, 0, 9, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = ILL_INK; g.stroke(); g.restore(); };
    arm(96, 208, 0.5); arm(224, 208, -0.5 - (o.armWave || 0) * 1.9);
  }
  // face: eyes at (128,150) and (192,150), brows above, mouth at y ~205
  const eye = (x, y, ry) => { g.fillStyle = '#17121a'; g.beginPath(); g.ellipse(x, y, 11, ry, 0, 0, 7); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x - 3, y - 4, 3.5, 0, 7); g.fill(); };
  const brow = (x0, y0, x1, y1) => { g.lineCap = 'round'; g.lineWidth = 6; g.strokeStyle = ILL_INK; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
  const drop = (x, y, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(x, y - 12); g.quadraticCurveTo(x + 9, y + 2, x, y + 12); g.quadraticCurveTo(x - 9, y + 2, x, y - 12); g.fill(); };
  if (mood === 'sad') {
    brow(112, 128, 142, 140); brow(208, 128, 178, 140); eye(128, 152, 13); eye(192, 152, 13);
    g.lineCap = 'round'; g.lineWidth = 6; g.strokeStyle = ILL_INK; g.beginPath(); g.moveTo(142, 216); g.quadraticCurveTo(160, 196, 178, 216); g.stroke();
    drop(208, 178, '#7ab8d8');
  } else if (mood === 'tired') {
    brow(114, 134, 142, 138); brow(206, 134, 178, 138);
    g.fillStyle = '#17121a'; [[128, 152], [192, 152]].forEach(([x, y]) => { g.beginPath(); g.ellipse(x, y, 11, 5, 0, 0, 7); g.fill(); });
    g.fillStyle = '#5a2018'; g.beginPath(); g.ellipse(160, 212, 10, 14, 0, 0, 7); g.fill();
    drop(104, 122, '#7ab8d8');
  } else if (mood === 'determined') {
    brow(112, 122, 142, 140); brow(208, 122, 178, 140); eye(128, 150, 11); eye(192, 150, 11);
    g.lineCap = 'round'; g.lineWidth = 7; g.strokeStyle = ILL_INK; g.beginPath(); g.moveTo(142, 208); g.lineTo(178, 208); g.stroke();
  } else { // happy
    brow(112, 126, 142, 120); brow(208, 126, 178, 120); eye(128, 150, 14); eye(192, 150, 14);
    g.fillStyle = '#5a2018'; g.beginPath(); g.moveTo(138, 198); g.quadraticCurveTo(160, 232, 182, 198); g.quadraticCurveTo(160, 210, 138, 198); g.fill();
    g.lineWidth = 5; g.strokeStyle = ILL_INK; g.beginPath(); g.moveTo(138, 198); g.quadraticCurveTo(160, 232, 182, 198); g.stroke();
  }
  // red headband across the forehead (clipped to the grain), knot + tails on the right
  if (o.headband) {
    ilClipDo(g, grain, () => { g.fillStyle = '#d83a3a'; g.fillRect(66, 100, 190, 24); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(66, 100, 190, 7); });
    g.fillStyle = '#d83a3a'; g.beginPath(); g.arc(246, 112, 9, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = ILL_INK; g.stroke();
    g.lineCap = 'round'; g.lineWidth = 7; g.strokeStyle = '#d83a3a';
    g.beginPath(); g.moveTo(252, 114); g.quadraticCurveTo(272, 122, 282, 142); g.stroke();
    g.beginPath(); g.moveTo(250, 118); g.quadraticCurveTo(264, 134, 266, 154); g.stroke();
  }
} };
// Roots growing down: a taproot with side rootlets, drawn only up to t (0..1)
// of their total length — drive t with rootGrow() (engine/anim.js) so the
// roots grow smoothly instead of appearing. glow 0..1 adds a golden glow at
// the growing tip (the moment a root finds water).
ILL.root = { w: 360, h: 600, draw(g, o) {
  const pale = o.color || '#e8dcc0', dark = '#8a7a5a', t = o.t ?? 1;
  const tap = [[180, 8], [172, 90], [186, 180], [176, 280], [184, 380], [178, 480], [182, 580]];
  const lets = [[[180, 150], [128, 215], [104, 262]], [[182, 260], [248, 325], [272, 378]], [[178, 360], [112, 430], [88, 486]], [[184, 440], [252, 505], [276, 556]]];
  const paths = [tap, ...lets];
  ilTrace(g, paths, t, 15, dark); const tip = ilTrace(g, paths, t, 9, pale);
  if (o.glow) { ilGlow(g, tip[0], tip[1], 52, '#ffd23a', 0.7 * o.glow); ilFill(g, ilEllP(tip[0], tip[1], 9, 9), '#ffd23a', [tip[0] - 9, tip[1] - 9, 18, 18], { ...o, lw: 2 }); }
} };
// Rock that cracks and splits: crack 0..1 grows the jagged crack line from
// the top of the rock down; split 0..1 separates the two halves sideways
// (and tilts them) so a sprout can push through the gap. Drive crack with
// tween() and split a few frames later, timed to the sprout's growth.
ILL.rockCrack = { w: 380, h: 300, draw(g, o) {
  const c = o.color || '#8a8f98', crack = o.crack ?? 0, split = o.split ?? 0;
  const poly = (pts) => (k) => { pts.forEach(([x, y], i) => (i ? k.lineTo(x, y) : k.moveTo(x, y))); k.closePath(); };
  const C = [[190, 36], [170, 92], [200, 142], [175, 192], [195, 246]]; // crack, top -> bottom
  const leftPoly = [[180, 36], [90, 66], [30, 150], [40, 250], [180, 266], [195, 246], [175, 192], [200, 142], [170, 92], [190, 36]];
  const rightPoly = [[180, 36], [190, 36], [170, 92], [200, 142], [175, 192], [195, 246], [180, 266], [330, 250], [340, 150], [270, 66]];
  // dark gap behind the halves, widening with split
  if (split > 0) {
    g.save(); g.fillStyle = '#2a2a30'; g.beginPath();
    const off = split * 16; g.moveTo(190 - off, 36); g.lineTo(195 - off, 246); g.lineTo(195 + off, 246); g.lineTo(190 + off, 36); g.closePath(); g.fill(); g.restore();
  }
  const half = (pts, dx, dy, rot, patch) => {
    g.save(); g.translate(190 + dx, 150 + dy); g.rotate(rot); g.translate(-190, -150);
    ilFill(g, poly(pts), c, [30, 36, 310, 230], o);
    ilClipDo(g, poly(pts), () => { g.fillStyle = patch; g.beginPath(); g.moveTo(90, 66); g.lineTo(180, 36); g.lineTo(195, 130); g.lineTo(110, 140); g.closePath(); g.fill(); });
    g.restore();
  };
  half(leftPoly, -split * 30, split * 6, -split * 0.06, 'rgba(255,255,255,.2)');
  half(rightPoly, split * 30, split * 4, split * 0.06, 'rgba(10,10,30,.25)');
  // the growing crack line on top, fading as the rock splits open
  if (crack > 0 && split < 1) { g.save(); g.globalAlpha = 1 - split; ilTrace(g, [C], crack, 7, '#2a2a30'); g.restore(); }
} };
// Soil-layer card: grass + surface line, topsoil, subsoil, rock band and a
// water pocket — the static backdrop of a cross-section shot (the dynamic
// pieces sit in front of it). As a 3D sprite it works as a cutaway wall;
// for a full-frame shot use cutaway() in engine/crossSection.js instead.
ILL.soilCut = { w: 520, h: 1000, draw(g, o) {
  const top = o.color || '#6a4a2a';
  ilFill(g, (k) => k.rect(0, 96, 520, 54), '#5a9a3a', [0, 96, 520, 54], { ...o, lw: 0 }); // grass strip
  for (let i = 0; i < 12; i++) { const x = 22 + i * 42; ilLeaf(g, x, 96, -1.57 + (i % 2 ? 0.3 : -0.3), 46, 12, '#4f8a32', o); }
  ilStroke(g, [[0, 150], [520, 150]], 8, '#3a2a18'); // surface line
  ilFill(g, (k) => k.rect(0, 150, 520, 330), top, [0, 150, 520, 330], { ...o, lw: 0 }); // topsoil
  const r = ilRnd(o.seed || 5);
  g.save(); for (let i = 0; i < 46; i++) { g.fillStyle = r() > 0.5 ? 'rgba(0,0,0,.2)' : 'rgba(255,255,255,.12)'; g.beginPath(); g.arc(10 + r() * 500, 170 + r() * 290, 2 + r() * 4, 0, 7); g.fill(); } g.restore();
  g.save(); g.strokeStyle = '#c88a7a'; g.lineWidth = 6; g.lineCap = 'round'; // two worms in the topsoil
  g.beginPath(); g.moveTo(120, 300); g.quadraticCurveTo(150, 286, 176, 302); g.stroke();
  g.beginPath(); g.moveTo(360, 380); g.quadraticCurveTo(386, 366, 410, 382); g.stroke(); g.restore();
  ilFill(g, (k) => k.rect(0, 480, 520, 240), '#8a6a42', [0, 480, 520, 240], { ...o, lw: 0 }); // subsoil
  g.save(); for (let i = 0; i < 8; i++) { const x = 30 + r() * 460, y = 510 + r() * 180; g.fillStyle = '#9aa0a8'; g.beginPath(); g.ellipse(x, y, 14 + r() * 20, 10 + r() * 10, r() * 3, 0, 7); g.fill(); } g.restore();
  ilFill(g, (k) => k.rect(0, 720, 520, 140), '#8a8f98', [0, 720, 520, 140], { ...o, lw: 0 }); // rock band
  g.save(); for (let i = 0; i < 6; i++) { const x = 40 + r() * 440, y = 740 + r() * 100; g.fillStyle = '#6a6f78'; g.beginPath(); g.ellipse(x, y, 20 + r() * 24, 14 + r() * 12, r() * 3, 0, 7); g.fill(); } g.restore();
  ilFill(g, ilEllP(260, 930, 200, 55), '#7ab8d8', [60, 875, 400, 110], { ...o, lw: 0 }); // water pocket
  g.save(); g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(200, 912, 90, 10, 0, 0, 7); g.fill(); g.restore();
} };

// ---------------------------------------------------------------- generic card wrapper
/** Draw any catalogue item on a transparent card. opts: style ('painted'|'toon'), color, colors{}, scale, fitW/fitH, anchor ('ground'|'center'),
 *  dx/dy (design px), rot (deg), flip, sx/sy (squash/stretch), skew (deg, sway around the base), seed, plus per-item options
 *  (time:[h,m] clock, on lightbulb, open chest, symbol coin, petals flower, moss rock, snow pine, flap butterfly, step/blink animals, steam mug). */
export const drawThing = (p, kind, o = {}) => {
  if (kind === 'bird') return (typeof birdFront === 'function') ? birdFront(p, o) : undefined;
  const def = ILL[kind]; if (!def) throw new Error('unknown illustration: ' + kind + ' (try: ' + ILL_KINDS.join(', ') + ')');
  const g = p.g, k = Math.min((o.fitW || 520) / def.w, (o.fitH || 620) / def.h) * (o.scale || 1), anchor = o.anchor || 'ground';
  g.save(); g.translate(300 + (o.dx || 0), (anchor === 'ground' ? 960 : 500) + (o.dy || 0)); g.rotate(ilRad(o.rot || 0));
  if (o.skew) g.transform(1, 0, -Math.tan(ilRad(o.skew)), 1, 0, 0);
  g.scale(k * (o.flip ? -1 : 1) * (o.sx || 1), k * (o.sy || 1)); g.translate(-def.w / 2, anchor === 'ground' ? -def.h : -def.h / 2);
  def.draw(g, { style: 'painted', ...o }); g.restore();
};
/** Squash and stretch for bounces/lands: t in 0..1 over the contact. Returns {sx, sy} to pass to drawThing. */
export const illSquash = (t, amt = 0.18) => { const s = Math.sin(Math.min(1, Math.max(0, t)) * Math.PI) * amt; return { sx: 1 + s, sy: 1 - s }; };
/** Gentle wind sway in degrees for trees, flowers, grass. */
export const illSway = (f, seed = 1, amp = 2.5) => amp * Math.sin((f + seed * 17) * 0.07) + amp * 0.4 * Math.sin((f + seed * 5) * 0.19);

// ---------------------------------------------------------------- text cards
/** Draw readable, styled text on a transparent card (never mirrored). style: title | sign | carved | neon | hand | stamp | arc | plain.
 *  opts: size, color, y (design px, default 480), maxW (540), rot (deg), font, dx, arcR (arc radius), sub (second line smaller). */
export const drawText = (p, text, o = {}) => {
  const g = p.g, style = o.style || 'title', lines = (o.style === 'stamp' ? String(text).toUpperCase() : String(text)).split('\n'), maxW = o.maxW || (['sign', 'carved', 'stamp'].includes(style) ? 440 : 540), col = o.color || '#ffd23a';
  const font = o.font || (style === 'hand' ? '"Brush Script MT", "Segoe Script", "Comic Sans MS", cursive' : 'Impact, "Arial Black", "Helvetica Neue", Arial, sans-serif');
  const wt = style === 'hand' ? 'italic 700' : '900'; let size = o.size || 140; const F = (s) => `${wt} ${s}px ${font}`; g.font = F(size);
  const wmax = Math.max(...lines.map((l) => g.measureText(l).width)); if (wmax > maxW) { size *= maxW / wmax; g.font = F(size); }
  const lh = size * 1.14, W = Math.max(...lines.map((l) => g.measureText(l).width)), H = lh * lines.length;
  g.save(); g.translate(300 + (o.dx || 0), o.y || 480); g.rotate(ilRad(o.rot || (style === 'stamp' ? -8 : 0))); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.font = F(size);
  const each = (fn) => lines.forEach((l, i) => fn(l, (i - (lines.length - 1) / 2) * lh));
  if (style === 'title') {
    each((l, y) => { for (let i = 12; i > 0; i--) { g.fillStyle = ilShade(col, 0.42); g.fillText(l, i * 0.9, y + i * 1.4); } g.lineWidth = size * 0.13; g.strokeStyle = ILL_INK; g.strokeText(l, 0, y);
      const gr = g.createLinearGradient(0, y - size / 2, 0, y + size / 2); gr.addColorStop(0, ilMix(col, '#ffffff', 0.55)); gr.addColorStop(0.5, col); gr.addColorStop(1, ilShade(col, 0.7)); g.fillStyle = gr; g.fillText(l, 0, y); });
  } else if (style === 'sign') {
    const bw = W + 90, bh = H + 70; ilFill(g, (k) => k.roundRect(-bw / 2, -bh / 2, bw, bh, 16), '#a8743a', [-bw / 2, -bh / 2, bw, bh], { lw: 8, style: o.look || 'painted' });
    ilClipDo(g, (k) => k.roundRect(-bw / 2, -bh / 2, bw, bh, 16), () => { g.strokeStyle = 'rgba(60,30,10,.45)'; g.lineWidth = 3; for (let y = -bh / 2 + 36; y < bh / 2; y += 36) { g.beginPath(); g.moveTo(-bw / 2, y); g.lineTo(bw / 2, y); g.stroke(); } });
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => { g.fillStyle = '#3a3a40'; g.beginPath(); g.arc(sx * (bw / 2 - 20), sy * (bh / 2 - 20), 6, 0, 7); g.fill(); });
    each((l, y) => { g.lineWidth = size * 0.09; g.strokeStyle = '#3a1e0a'; g.strokeText(l, 0, y); g.fillStyle = o.color || '#f6ecd0'; g.fillText(l, 0, y); });
  } else if (style === 'carved') {
    const bw = W + 90, bh = H + 70; ilFill(g, (k) => k.roundRect(-bw / 2, -bh / 2, bw, bh, 20), '#9a9ea6', [-bw / 2, -bh / 2, bw, bh], { lw: 7, style: o.look || 'painted' });
    each((l, y) => { g.fillStyle = 'rgba(255,255,255,.55)'; g.fillText(l, 2.5, y + 2.5); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillText(l, -1.5, y - 1.5); g.fillStyle = '#4c5058'; g.fillText(l, 0, y); });
  } else if (style === 'neon') {
    each((l, y) => { g.shadowColor = col; g.shadowBlur = size * 0.35; g.lineWidth = size * 0.1; g.strokeStyle = col; g.strokeText(l, 0, y); g.shadowBlur = size * 0.12; g.strokeText(l, 0, y); g.shadowBlur = 0; g.lineWidth = size * 0.035; g.strokeStyle = '#ffffff'; g.strokeText(l, 0, y); });
  } else if (style === 'hand') {
    each((l, y) => { g.lineWidth = size * 0.06; g.strokeStyle = 'rgba(255,255,255,.85)'; g.strokeText(l, 0, y); g.fillStyle = o.color || '#2a2024'; g.fillText(l, 0, y); }); if (o.underline !== false) { g.strokeStyle = o.color || '#2a2024'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(-W / 2, H / 2 + 6); g.bezierCurveTo(-W / 4, H / 2 + 18, W / 4, H / 2 - 4, W / 2, H / 2 + 8); g.stroke(); }
  } else if (style === 'stamp') {
    const c2 = o.color || '#c0302a', bw = W + 70, bh = H + 50; g.globalAlpha = 0.9; g.strokeStyle = c2; g.lineWidth = 10; g.beginPath(); g.roundRect(-bw / 2, -bh / 2, bw, bh, 12); g.stroke(); g.lineWidth = 3.5; g.beginPath(); g.roundRect(-bw / 2 + 12, -bh / 2 + 12, bw - 24, bh - 24, 8); g.stroke(); each((l, y) => { g.fillStyle = c2; g.fillText(l.toUpperCase(), 0, y); }); g.globalAlpha = 1;
  } else if (style === 'arc') {
    const l = lines[0], R = o.arcR || 360, tw = g.measureText(l).width, ang = Math.min(Math.PI * 0.9, tw / R); let a = -ang / 2 - Math.PI / 2;
    for (const ch of l) { const w = g.measureText(ch).width, da = w / R; g.save(); g.rotate(a + da / 2 + Math.PI / 2); g.translate(0, -R); g.lineWidth = size * 0.12; g.strokeStyle = ILL_INK; g.strokeText(ch, 0, 0); g.fillStyle = col; g.fillText(ch, 0, 0); g.restore(); a += da; }
  } else { each((l, y) => { g.lineWidth = size * 0.1; g.strokeStyle = ILL_INK; g.strokeText(l, 0, y); g.fillStyle = col; g.fillText(l, 0, y); }); }
  g.restore();
};

// ---------------------------------------------------------------- v3.2 extra items (village / road / food / insects)
ILL.ball = { w: 220, h: 220, draw(g, o) {
  ilFill(g, ilEllP(110, 110, 100, 100), o.color || '#fafafa', [10, 10, 200, 200], o);
  ilClipDo(g, ilEllP(110, 110, 100, 100), () => { g.fillStyle = '#1d1a22'; const pent = (cx, cy, r, rot) => { g.beginPath(); for (let i = 0; i < 5; i++) { const a = rot + i * Math.PI * 0.4 - Math.PI / 2; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.closePath(); g.fill(); }; pent(110, 108, 30, 0); for (let i = 0; i < 5; i++) { const a = i * Math.PI * 0.4 - Math.PI / 2; pent(110 + Math.cos(a) * 84, 108 + Math.sin(a) * 84, 22, a + Math.PI / 2); g.strokeStyle = '#1d1a22'; g.lineWidth = 4; g.beginPath(); g.moveTo(110 + Math.cos(a) * 30, 108 + Math.sin(a) * 30); g.lineTo(110 + Math.cos(a) * 62, 108 + Math.sin(a) * 62); g.stroke(); } });
  ilSpec(g, 72, 66, 26, 14, -0.6, 0.5);
} };
ILL.snake = { w: 380, h: 220, draw(g, o) {
  const c = o.color || '#58a838', body = () => { g.beginPath(); g.moveTo(30, 170); g.bezierCurveTo(90, 80, 140, 210, 200, 140); g.bezierCurveTo(250, 90, 290, 170, 320, 120); g.lineCap = 'round'; };
  body(); g.lineWidth = 52; g.strokeStyle = ILL_INK; g.stroke(); body(); g.lineWidth = 38; g.strokeStyle = c; g.stroke(); body(); g.lineWidth = 12; g.strokeStyle = ilShade(c, 1.25); g.setLineDash([16, 22]); g.stroke(); g.setLineDash([]);
  ilFill(g, ilEllP(334, 108, 42, 30, -0.3), c, [292, 78, 84, 60], { ...o, lw: 6 }); g.fillStyle = '#fff'; g.beginPath(); g.arc(344, 98, 9, 0, 7); g.fill(); g.fillStyle = '#17121a'; g.beginPath(); g.arc(347, 98, 5, 0, 7); g.fill();
  ilStroke(g, [[372, 112], [392, 116], [404, 108]], 4, '#e0302a'); ilStroke(g, [[392, 116], [404, 124]], 4, '#e0302a');
} };
ILL.mosquito = { w: 240, h: 200, draw(g, o) {
  [[-1, 0.4], [1, -0.2]].forEach(([s, r]) => { g.save(); g.translate(112, 70); g.rotate(r * s - 0.5 * s); ilFill(g, ilEllP(0, -40, 22, 52), '#cfe8ff', [-22, -92, 44, 104], { ...o, lw: 3 }); g.restore(); });
  for (let i = 0; i < 3; i++) { ilStroke(g, [[110, 104], [60 - i * 14, 150 + i * 14], [40 - i * 12, 190]], 4, '#2a2a30'); ilStroke(g, [[118, 104], [170 + i * 14, 150 + i * 14], [190 + i * 12, 190]], 4, '#2a2a30'); }
  ilFill(g, ilEllP(110, 120, 24, 46, 0.3), '#4a4650', [86, 74, 48, 92], { ...o, lw: 5 }); [100, 116, 132].forEach((y) => ilStroke(g, [[92, y], [130, y + 8]], 4, '#cfcfd6'));
  ilFill(g, ilEllP(84, 66, 20, 18), '#5a5660', [64, 48, 40, 36], { ...o, lw: 5 }); ilStroke(g, [[70, 62], [20, 36]], 5, '#17121a'); g.fillStyle = '#e03030'; g.beginPath(); g.arc(78, 62, 5, 0, 7); g.fill();
} };
ILL.car = { w: 440, h: 320, draw(g, o) {
  const c = o.color || '#d83a3a'; ilFill(g, (k) => k.roundRect(40, 120, 360, 130, 30), c, [40, 120, 360, 130], o);
  ilFill(g, (k) => { k.moveTo(100, 122); k.lineTo(140, 40); k.lineTo(300, 40); k.lineTo(340, 122); k.closePath(); }, ilShade(c, 0.9), [100, 40, 240, 82], o);
  ilFill(g, (k) => { k.moveTo(122, 118); k.lineTo(152, 56); k.lineTo(288, 56); k.lineTo(318, 118); k.closePath(); }, '#b8e0f4', [122, 56, 196, 62], { ...o, lw: 5 }); ilStroke(g, [[220, 58], [220, 116]], 4, '#17121a');
  [[96, 186], [344, 186]].forEach(([x, y]) => { ilGlow(g, x, y, 90, '#fff2a0', 0.55); ilFill(g, ilEllP(x, y, 34, 26), '#fff6c0', [x - 34, y - 26, 68, 52], { ...o, lw: 5 }); });
  ilFill(g, (k) => k.roundRect(160, 178, 120, 42, 8), '#2a2a32', [160, 178, 120, 42], { ...o, lw: 5 }); for (let i = 0; i < 4; i++) ilStroke(g, [[172, 188 + i * 9], [268, 188 + i * 9]], 3, '#6a6a76');
  ilFill(g, (k) => k.roundRect(40, 236, 360, 28, 12), '#9aa2ae', [40, 236, 360, 28], { ...o, lw: 5 }); ilFill(g, (k) => k.roundRect(186, 240, 68, 22, 4), '#ffffff', [186, 240, 68, 22], { ...o, lw: 3 });
  [[70, 262], [340, 262]].forEach(([x, y]) => ilFill(g, (k) => k.roundRect(x, y, 34, 56, 8), '#1d1a22', [x, y, 34, 56], { ...o, lw: 5 }));
} };
ILL.mosque = { w: 560, h: 540, draw(g, o) {
  const wall = o.color || '#f1e6cc', dome = '#2f9a6a';
  ilFill(g, (k) => k.rect(60, 330, 340, 200), wall, [60, 330, 340, 200], o);
  [[130, 380], [230, 380], [330, 380]].forEach(([x, y]) => { ilFill(g, (k) => { k.moveTo(x - 24, y + 100); k.lineTo(x - 24, y + 30); k.quadraticCurveTo(x, y - 20, x + 24, y + 30); k.lineTo(x + 24, y + 100); k.closePath(); }, '#ffd878', [x - 24, y - 10, 48, 110], { ...o, lw: 5 }); ilGlow(g, x, y + 60, 70, '#ffc860', 0.4); });
  ilFill(g, (k) => { k.moveTo(110, 330); k.bezierCurveTo(110, 170, 350, 170, 350, 330); k.closePath(); }, dome, [110, 190, 240, 140], o); ilStroke(g, [[230, 192], [230, 150]], 6, '#c8a030');
  ilFill(g, (k) => { k.moveTo(222, 150); k.bezierCurveTo(206, 120, 244, 100, 252, 126); k.bezierCurveTo(240, 112, 226, 122, 232, 140); k.closePath(); }, '#f2c230', [206, 100, 46, 50], { ...o, lw: 3 });
  ilFill(g, (k) => k.rect(432, 150, 54, 380), wall, [432, 150, 54, 380], o); ilFill(g, (k) => k.rect(424, 240, 70, 18), '#c8a030', [424, 240, 70, 18], { ...o, lw: 4 }); ilFill(g, (k) => { k.moveTo(430, 150); k.bezierCurveTo(430, 90, 488, 90, 488, 150); k.closePath(); }, dome, [430, 100, 58, 50], o);
  ilStroke(g, [[459, 100], [459, 62]], 5, '#c8a030'); ilFill(g, (k) => { k.moveTo(452, 62); k.bezierCurveTo(440, 36, 474, 22, 478, 46); k.bezierCurveTo(468, 38, 456, 44, 460, 56); k.closePath(); }, '#f2c230', [440, 22, 40, 40], { ...o, lw: 3 });
  ilFill(g, (k) => { k.moveTo(446, 300); k.lineTo(446, 280); k.quadraticCurveTo(459, 262, 472, 280); k.lineTo(472, 300); k.closePath(); }, '#ffd878', [446, 262, 26, 38], { ...o, lw: 3 }); ilFill(g, (k) => { k.moveTo(446, 400); k.lineTo(446, 380); k.quadraticCurveTo(459, 362, 472, 380); k.lineTo(472, 400); k.closePath(); }, '#ffd878', [446, 362, 26, 38], { ...o, lw: 3 });
} };
ILL.streetlamp = { w: 160, h: 540, draw(g, o) {
  ilFill(g, (k) => k.roundRect(70, 120, 18, 410, 6), '#4a4e58', [70, 120, 18, 410], o); ilFill(g, (k) => k.roundRect(52, 500, 54, 30, 8), '#3a3e48', [52, 500, 54, 30], o);
  g.beginPath(); g.moveTo(79, 130); g.quadraticCurveTo(79, 50, 40, 60); g.lineWidth = 16; g.strokeStyle = ILL_INK; g.lineCap = 'round'; g.stroke(); g.lineWidth = 9; g.strokeStyle = '#4a4e58'; g.stroke();
  if (o.on !== false) ilGlow(g, 40, 90, 120, '#ffe08a', 0.6); ilFill(g, (k) => { k.moveTo(14, 66); k.lineTo(66, 66); k.lineTo(58, 104); k.lineTo(22, 104); k.closePath(); }, o.on === false ? '#aeb4ba' : '#fff2a0', [14, 66, 52, 38], { ...o, lw: 5 });
} };
ILL.plate = { w: 320, h: 220, draw(g, o) {
  ilFill(g, ilEllP(160, 130, 150, 64), '#f4f6fa', [10, 66, 300, 128], o); ilFill(g, ilEllP(160, 126, 118, 46), '#dfe8f2', [42, 80, 236, 92], { ...o, lw: 3 });
  ilFill(g, (k) => { k.moveTo(86, 128); k.bezierCurveTo(90, 60, 200, 56, 210, 128); k.bezierCurveTo(170, 148, 120, 148, 86, 128); k.closePath(); }, '#fffdf2', [86, 56, 124, 90], { ...o, lw: 4 });
  const r = ilRnd(3); g.fillStyle = 'rgba(190,175,130,.55)'; for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(100 + r() * 100, 80 + r() * 56, 4, 2, r() * 3, 0, 7); g.fill(); }
  ilFill(g, ilEllP(232, 118, 40, 24, -0.4), '#c8742a', [192, 94, 80, 48], { ...o, lw: 5 }); ilFill(g, ilEllP(268, 98, 10, 10), '#f4e8d0', [258, 88, 20, 20], { ...o, lw: 4 });
  ilFill(g, ilEllP(110, 150, 24, 8), '#58b848', [86, 142, 48, 16], { ...o, lw: 3 });
} };

// ---------------------------------------------------------------- v3.1 extra items used by episode builds
ILL.lantern = { w: 240, h: 400, draw(g, o) {
  const m = '#3a3a42'; ilFill(g, (k) => k.roundRect(50, 330, 140, 40, 8), m, [50, 330, 140, 40], { ...o, lw: 5 });
  ilStroke(g, [[70, 330], [64, 120]], 7, m); ilStroke(g, [[170, 330], [176, 120]], 7, m);
  ilFill(g, (k) => { k.moveTo(66, 330); k.bezierCurveTo(30, 260, 40, 170, 80, 140); k.lineTo(160, 140); k.bezierCurveTo(200, 170, 210, 260, 174, 330); k.closePath(); }, o.on === false ? '#cfd8dc' : '#ffe8a0', [40, 140, 160, 190], { ...o, lw: 5 });
  ilFill(g, (k) => { k.moveTo(120, 190); k.bezierCurveTo(98, 240, 100, 300, 120, 322); k.bezierCurveTo(140, 300, 142, 240, 120, 190); k.closePath(); }, '#ff9a2a', [98, 190, 44, 132], { ...o, lw: 0 });
  ilFill(g, (k) => { k.moveTo(120, 220); k.bezierCurveTo(110, 250, 112, 290, 120, 306); k.bezierCurveTo(128, 290, 130, 250, 120, 220); k.closePath(); }, '#fff6c0', [110, 220, 20, 86], { ...o, lw: 0 });
  ilFill(g, (k) => { k.moveTo(60, 140); k.lineTo(180, 140); k.lineTo(150, 96); k.lineTo(90, 96); k.closePath(); }, m, [60, 96, 120, 44], { ...o, lw: 5 });
  g.lineWidth = 8; g.strokeStyle = m; g.beginPath(); g.arc(120, 70, 30, Math.PI, 0); g.stroke(); ilSpec(g, 70, 210, 8, 40, 0, 0.45);
} };
ILL.knife = { w: 380, h: 120, draw(g, o) {
  ilFill(g, (k) => { k.moveTo(130, 30); k.lineTo(330, 30); k.quadraticCurveTo(372, 52, 340, 84); k.lineTo(130, 84); k.closePath(); }, '#cfd6dc', [130, 30, 240, 54], o);
  ilFill(g, (k) => k.roundRect(14, 34, 128, 46, 14), '#7a4a26', [14, 34, 128, 46], o); ilStroke(g, [[150, 36], [150, 82]], 6, '#9aa2aa');
  ilStroke(g, [[170, 44], [320, 44]], 5, 'rgba(255,255,255,.75)'); [40, 70, 100].forEach((x) => { g.fillStyle = '#d8b050'; g.beginPath(); g.arc(x, 57, 5, 0, 7); g.fill(); });
} };
ILL.nailclipper = { w: 320, h: 170, draw(g, o) {
  ilFill(g, (k) => { k.moveTo(40, 100); k.lineTo(250, 70); k.quadraticCurveTo(300, 80, 290, 112); k.lineTo(250, 128); k.lineTo(40, 124); k.closePath(); }, '#b8c0c8', [40, 70, 250, 58], o);
  ilFill(g, (k) => { k.moveTo(60, 94); k.lineTo(240, 50); k.lineTo(262, 66); k.lineTo(70, 108); k.closePath(); }, '#d4dae0', [60, 50, 200, 58], o);
  ilStroke(g, [[40, 112], [14, 70]], 7, '#8a929a'); g.beginPath(); g.arc(10, 62, 16, 0, 7); g.lineWidth = 6; g.strokeStyle = '#8a929a'; g.stroke(); ilSpec(g, 150, 84, 60, 5, -0.2, 0.6);
} };
ILL.broom = { w: 200, h: 560, draw(g, o) {
  ilFill(g, (k) => k.roundRect(88, 10, 22, 360, 8), '#a8743a', [88, 10, 22, 360], o);
  ilFill(g, (k) => { k.moveTo(70, 360); k.lineTo(128, 360); k.lineTo(180, 540); k.lineTo(20, 540); k.closePath(); }, '#d8b450', [20, 360, 160, 180], o);
  ilStroke(g, [[70, 366], [54, 534]], 3, '#8a6a20'); ilStroke(g, [[99, 366], [99, 534]], 3, '#8a6a20'); ilStroke(g, [[128, 366], [146, 534]], 3, '#8a6a20'); ilStroke(g, [[66, 372], [130, 372]], 10, '#6a4a20');
} };
ILL.ghost = { w: 260, h: 380, draw(g, o) {
  const c = o.color || '#f4f6fb', shape = (k) => { k.moveTo(30, 360); k.lineTo(30, 130); k.bezierCurveTo(30, 20, 230, 20, 230, 130); k.lineTo(230, 360); k.quadraticCurveTo(205, 330, 180, 360); k.quadraticCurveTo(155, 390, 130, 360); k.quadraticCurveTo(105, 330, 80, 360); k.quadraticCurveTo(55, 390, 30, 360); k.closePath(); };
  ilFill(g, shape, c, [30, 30, 200, 340], o); g.fillStyle = '#16121a'; [[98, 130], [162, 130]].forEach(([x, y]) => { g.beginPath(); g.ellipse(x, y, 14, 22, 0, 0, 7); g.fill(); }); g.beginPath(); g.ellipse(130, 190, 18, 26, 0, 0, 7); g.fill(); ilSpec(g, 90, 90, 14, 26, -0.4, 0.5);
} };
ILL.heart = { w: 220, h: 200, draw(g, o) {
  ilFill(g, (k) => { k.moveTo(110, 190); k.bezierCurveTo(-30, 90, 40, -20, 110, 56); k.bezierCurveTo(180, -20, 250, 90, 110, 190); k.closePath(); }, o.color || '#ee4a6a', [10, 10, 200, 180], o); ilSpec(g, 60, 60, 16, 26, -0.7, 0.6);
} };

// ---------------------------------------------------------------- v3.3 props with a real BACK view (o.view = 'back'): phone, tablet, laptop, tv, chair, sofa, signboard, car rear, book back
// Rule: a prop shows its screen/front only when its front normal points toward the camera; held in front of a person facing the camera, a phone shows its BACK.
const ilApp = (g, x, y, s, cols) => { cols.forEach((c, i) => { const ax = x + (i % 3) * s * 1.35, ay = y + Math.floor(i / 3) * s * 1.35; g.fillStyle = c; g.beginPath(); g.roundRect(ax, ay, s, s, s * 0.28); g.fill(); }); };
ILL.phone = { w: 200, h: 380, draw(g, o) {
  const c = o.color || '#2a2e3a';
  if (o.view === 'back') {
    ilFill(g, (k) => k.roundRect(46, 14, 108, 352, 26), c, [46, 14, 108, 352], { ...o, lw: 7 }); ilFill(g, (k) => k.roundRect(58, 28, 56, 60, 14), ilShade(c, 0.6), [58, 28, 56, 60], { ...o, lw: 5 });
    [[72, 44], [100, 44], [86, 72]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 11, 0, 7); g.fillStyle = '#17121a'; g.fill(); g.lineWidth = 3.5; g.strokeStyle = '#9aa2ae'; g.stroke(); g.beginPath(); g.arc(x - 3, y - 3, 3, 0, 7); g.fillStyle = 'rgba(255,255,255,.7)'; g.fill(); }); g.beginPath(); g.arc(126, 38, 5, 0, 7); g.fillStyle = '#ffe9a0'; g.fill();
    ilFill(g, ilEllP(100, 190, 20, 20), ilMix(c, '#ffffff', 0.35), [80, 170, 40, 40], { ...o, lw: 3 }); ilSpec(g, 72, 110, 10, 70, 0.1, 0.18); return; }
  ilFill(g, (k) => k.roundRect(46, 14, 108, 352, 26), '#17121a', [46, 14, 108, 352], { ...o, lw: 7 });
  const sc = g.createLinearGradient(0, 36, 0, 340); sc.addColorStop(0, '#1a2a78'); sc.addColorStop(1, '#4a8af0'); g.fillStyle = sc; g.beginPath(); g.roundRect(54, 24, 92, 332, 18); g.fill();
  g.fillStyle = '#17121a'; g.beginPath(); g.roundRect(84, 30, 32, 9, 5); g.fill(); g.fillStyle = '#fff'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.time || '12:30', 100, 82); ilApp(g, 64, 140, 20, ['#e8402a', '#2fa84a', '#f2c230', '#3a8ae0', '#e060a8', '#8a5ad0', '#f08a2a', '#2fa89a', '#ffffff', '#ff6a6a', '#58c8e8', '#a8d84a']); ilSpec(g, 120, 90, 8, 60, 0.1, 0.18);
} };
ILL.tablet = { w: 400, h: 300, draw(g, o) {
  const c = o.color || '#9aa2ae';
  if (o.view === 'back') { ilFill(g, (k) => k.roundRect(20, 20, 360, 260, 26), c, [20, 20, 360, 260], { ...o, lw: 7 }); g.beginPath(); g.arc(52, 52, 11, 0, 7); g.fillStyle = '#17121a'; g.fill(); ilFill(g, ilEllP(200, 150, 22, 22), ilMix(c, '#ffffff', 0.4), [178, 128, 44, 44], { ...o, lw: 3 }); return; }
  ilFill(g, (k) => k.roundRect(20, 20, 360, 260, 26), '#17121a', [20, 20, 360, 260], { ...o, lw: 7 }); const sc = g.createLinearGradient(0, 36, 0, 264); sc.addColorStop(0, '#2a4ac8'); sc.addColorStop(1, '#58a8f0'); g.fillStyle = sc; g.beginPath(); g.roundRect(34, 34, 332, 232, 14); g.fill(); ilApp(g, 56, 60, 40, ['#e8402a', '#2fa84a', '#f2c230', '#3a8ae0', '#e060a8', '#8a5ad0', '#f08a2a', '#2fa89a']); ilSpec(g, 300, 80, 12, 70, 0.9, 0.16);
} };
ILL.laptop = { w: 460, h: 340, draw(g, o) {
  const c = o.color || '#c8ced6';
  if (o.view === 'back') { ilFill(g, (k) => k.roundRect(60, 20, 340, 220, 16), c, [60, 20, 340, 220], { ...o, lw: 7 }); ilFill(g, ilEllP(230, 130, 26, 26), ilMix(c, '#ffffff', 0.45), [204, 104, 52, 52], { ...o, lw: 3 }); ilFill(g, (k) => { k.moveTo(30, 246); k.lineTo(430, 246); k.lineTo(410, 276); k.lineTo(50, 276); k.closePath(); }, ilShade(c, 0.85), [30, 246, 400, 30], { ...o, lw: 6 }); ilSpec(g, 120, 70, 12, 60, 0.9, 0.2); return; }
  ilFill(g, (k) => k.roundRect(60, 20, 340, 220, 16), '#2a2e3a', [60, 20, 340, 220], { ...o, lw: 7 }); const sc = g.createLinearGradient(0, 34, 0, 228); sc.addColorStop(0, '#1a2a78'); sc.addColorStop(1, '#58a8f0'); g.fillStyle = sc; g.beginPath(); g.roundRect(72, 32, 316, 196, 8); g.fill(); ilApp(g, 90, 52, 38, ['#e8402a', '#2fa84a', '#f2c230', '#3a8ae0', '#e060a8', '#8a5ad0']);
  ilFill(g, (k) => { k.moveTo(30, 246); k.lineTo(430, 246); k.lineTo(410, 290); k.lineTo(50, 290); k.closePath(); }, c, [30, 246, 400, 44], { ...o, lw: 6 }); for (let r = 0; r < 3; r++) for (let q = 0; q < 12; q++) { g.fillStyle = ilShade(c, 0.6); g.beginPath(); g.roundRect(72 + q * 26, 254 + r * 10, 20, 7, 2); g.fill(); } ilSpec(g, 300, 60, 12, 70, 0.9, 0.16);
} };
ILL.tv = { w: 480, h: 360, draw(g, o) {
  if (o.view === 'back') { ilFill(g, (k) => k.roundRect(30, 20, 420, 250, 14), '#2a2e3a', [30, 20, 420, 250], { ...o, lw: 7 }); ilFill(g, (k) => k.roundRect(150, 70, 180, 120, 10), '#3a3e4a', [150, 70, 180, 120], { ...o, lw: 5 }); [0, 1, 2].forEach((i) => { g.fillStyle = ['#e8402a', '#f2c230', '#3a8ae0'][i]; g.beginPath(); g.arc(190 + i * 50, 150, 10, 0, 7); g.fill(); }); ilFill(g, (k) => { k.moveTo(190, 270); k.lineTo(290, 270); k.lineTo(320, 330); k.lineTo(160, 330); k.closePath(); }, '#3a3e4a', [160, 270, 160, 60], { ...o, lw: 6 }); return; }
  ilFill(g, (k) => k.roundRect(30, 20, 420, 250, 14), '#17121a', [30, 20, 420, 250], { ...o, lw: 7 }); const sc = g.createLinearGradient(0, 36, 0, 260); sc.addColorStop(0, o.on === false ? '#2a2e3a' : '#3a7af0'); sc.addColorStop(1, o.on === false ? '#17121a' : '#e8a050'); g.fillStyle = sc; g.beginPath(); g.roundRect(44, 34, 392, 222, 8); g.fill(); if (o.on !== false) ilGlow(g, 240, 150, 260, '#8ac8ff', 0.25);
  ilFill(g, (k) => { k.moveTo(190, 270); k.lineTo(290, 270); k.lineTo(320, 330); k.lineTo(160, 330); k.closePath(); }, '#2a2e3a', [160, 270, 160, 60], { ...o, lw: 6 }); ilSpec(g, 120, 70, 14, 90, 0.9, 0.14);
} };
ILL.chair = { w: 260, h: 430, draw(g, o) {
  const c = o.color || '#a8743a', dk = ilShade(c, 0.7);
  if (o.view === 'back') { ilFill(g, (k) => k.roundRect(40, 20, 180, 210, 18), c, [40, 20, 180, 210], { ...o, lw: 6 }); [0, 1, 2].forEach((i) => ilStroke(g, [[74 + i * 56, 34], [74 + i * 56, 216]], 5, dk)); }
  else { ilFill(g, (k) => k.roundRect(36, 20, 20, 250, 8), dk, [36, 20, 20, 250], { ...o, lw: 6 }); ilFill(g, (k) => k.roundRect(204, 20, 20, 250, 8), dk, [204, 20, 20, 250], { ...o, lw: 6 }); ilFill(g, (k) => k.roundRect(44, 50, 172, 56, 10), c, [44, 50, 172, 56], { ...o, lw: 5 }); ilFill(g, (k) => k.roundRect(44, 130, 172, 56, 10), c, [44, 130, 172, 56], { ...o, lw: 5 }); }
  ilFill(g, (k) => { k.moveTo(24, 232); k.lineTo(236, 232); k.lineTo(222, 270); k.lineTo(38, 270); k.closePath(); }, ilShade(c, 1.1), [24, 232, 212, 38], { ...o, lw: 6 }); [[46, 270], [190, 270]].forEach(([x, y]) => ilFill(g, (k) => k.roundRect(x, y, 24, 150, 6), dk, [x, y, 24, 150], { ...o, lw: 5 }));
} };
ILL.sofa = { w: 520, h: 300, draw(g, o) {
  const c = o.color || '#c8526a';
  if (o.view === 'back') { ilFill(g, (k) => k.roundRect(30, 40, 460, 190, 40), c, [30, 40, 460, 190], { ...o, lw: 7 }); ilStroke(g, [[100, 60], [100, 210]], 4, ilShade(c, 0.7)); ilStroke(g, [[260, 60], [260, 210]], 4, ilShade(c, 0.7)); ilStroke(g, [[420, 60], [420, 210]], 4, ilShade(c, 0.7)); }
  else { ilFill(g, (k) => k.roundRect(50, 30, 420, 150, 40), ilShade(c, 0.85), [50, 30, 420, 150], { ...o, lw: 7 }); ilFill(g, (k) => k.roundRect(30, 130, 90, 130, 30), c, [30, 130, 90, 130], { ...o, lw: 7 }); ilFill(g, (k) => k.roundRect(400, 130, 90, 130, 30), c, [400, 130, 90, 130], { ...o, lw: 7 }); ilFill(g, (k) => k.roundRect(110, 150, 300, 90, 24), ilShade(c, 1.12), [110, 150, 300, 90], { ...o, lw: 6 }); ilStroke(g, [[260, 156], [260, 236]], 4, ilShade(c, 0.7)); }
  [[70, 262], [430, 262]].forEach(([x, y]) => ilFill(g, (k) => k.roundRect(x - 10, y - 4, 24, 34, 6), '#4a3018', [x - 10, y - 4, 24, 34], { ...o, lw: 5 }));
} };
ILL.signboard = { w: 380, h: 420, draw(g, o) {
  ilFill(g, (k) => k.roundRect(172, 160, 36, 250, 8), '#6a4a2a', [172, 160, 36, 250], { ...o, lw: 6 }); ilFill(g, (k) => k.roundRect(30, 30, 320, 170, 16), o.view === 'back' ? '#8a6030' : (o.color || '#c8954a'), [30, 30, 320, 170], { ...o, lw: 7 });
  if (o.view === 'back') { [0, 1, 2, 3].forEach((i) => ilStroke(g, [[40, 60 + i * 36], [340, 60 + i * 36]], 3, '#5a3a1a')); [[60, 48], [320, 48], [60, 180], [320, 180]].forEach(([x, y]) => { g.fillStyle = '#4a4a52'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); }); return; }
  g.fillStyle = '#3a1e0a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 54px sans-serif'; g.fillText(o.label || 'AWAS', 190, 115); [[60, 48], [320, 48], [60, 180], [320, 180]].forEach(([x, y]) => { g.fillStyle = '#4a4a52'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); });
} };
// car: rear view and book: back cover wrap the existing drawers
{ const carFront = ILL.car.draw, bookFront = ILL.book.draw;
  ILL.car.draw = (g, o) => { if (o.view !== 'back') return carFront(g, o); const c = o.color || '#d83a3a'; ilFill(g, (k) => k.roundRect(40, 120, 360, 130, 30), c, [40, 120, 360, 130], o); ilFill(g, (k) => { k.moveTo(100, 122); k.lineTo(140, 44); k.lineTo(300, 44); k.lineTo(340, 122); k.closePath(); }, ilShade(c, 0.9), [100, 44, 240, 78], o); ilFill(g, (k) => { k.moveTo(126, 118); k.lineTo(154, 60); k.lineTo(286, 60); k.lineTo(314, 118); k.closePath(); }, '#7a98ac', [126, 60, 188, 58], { ...o, lw: 5 });
    [[84, 176], [356, 176]].forEach(([x, y]) => { ilGlow(g, x, y, o.brake ? 100 : 40, '#ff3a2a', o.brake ? 0.6 : 0.25); ilFill(g, (k) => k.roundRect(x - 34, y - 18, 68, 36, 10), o.brake ? '#ff5a4a' : '#a82a2a', [x - 34, y - 18, 68, 36], { ...o, lw: 5 }); }); ilFill(g, (k) => k.roundRect(170, 190, 100, 36, 6), '#ffffff', [170, 190, 100, 36], { ...o, lw: 4 }); g.fillStyle = '#17121a'; g.font = 'bold 22px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.plate || 'B 1234 XY', 220, 208);
    ilFill(g, (k) => k.roundRect(40, 236, 360, 28, 12), '#9aa2ae', [40, 236, 360, 28], { ...o, lw: 5 }); [[70, 262], [340, 262]].forEach(([x, y]) => ilFill(g, (k) => k.roundRect(x, y, 34, 56, 8), '#1d1a22', [x, y, 34, 56], { ...o, lw: 5 })); ilStroke(g, [[220, 124], [220, 186]], 3, ilShade(c, 0.6)); };
  ILL.book.draw = (g, o) => { if (o.view !== 'back') return bookFront(g, o); const c = o.color || '#b8323a'; ilFill(g, (k) => k.roundRect(34, 28, 244, 314, 10), ilShade(c, 0.7), [34, 28, 244, 314], { ...o, lw: 5 }); ilFill(g, (k) => k.roundRect(24, 22, 232, 312, 10), c, [24, 22, 232, 312], o); ilStroke(g, [[236, 28], [236, 330]], 5, ilShade(c, 0.6)); ilFill(g, (k) => k.roundRect(52, 270, 90, 44, 6), '#f4ecd8', [52, 270, 90, 44], { ...o, lw: 3 }); for (let i = 0; i < 6; i++) ilStroke(g, [[60 + i * 12, 280], [60 + i * 12, 306]], 3, '#17121a'); }; }
/** Kinds that have a real back view; every other kind is mirrored when view is 'back'. */
export const ILL_HAS_BACK = new Set(['phone', 'tablet', 'laptop', 'tv', 'chair', 'sofa', 'signboard', 'car', 'book']);
/** drawThing with view support: view 'front' | 'back'. Kinds without a drawn back are mirrored (a symmetric back is a good approximation). */
export const drawThingView = (p, kind, o = {}) => { if (o.view !== 'back' || ILL_HAS_BACK.has(kind)) return drawThing(p, kind, o); const g = p.g; g.save(); g.translate(600, 0); g.scale(-1, 1); drawThing(p, kind, { ...o, view: 'front' }); g.restore(); };

export const ILL_KINDS = Object.keys(ILL);   // keep this line LAST so items added above are listed

