// V3: 2D bird renderer for transparent cards inside the 3D world.
// Same card contract as stickman.js (600x1000 design canvas, feet near y=960, props via opts),
// but a natural-looking bird: layered feathers, folding/flapping wings, fanned tail, hooked/open beak,
// real eye (iris ring + pupil + catchlight), scaled legs with toes and claws, species palettes.
// Still strictly 2D: flat colour + restrained cel shading + bold ink outline. NOT a 3D model.
// This file is concatenated into toon.js after stickman.js, so every top-level name is prefixed bd/BIRD.
const BIRD_INK = '#1a1518';
const bdRad = (d) => d * Math.PI / 180;
const bdLerp = (a, b, t) => a + (b - a) * t;
const bdClamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const bdHex = (h) => { h = h.replace('#', ''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const bdRgb = (c) => '#' + c.map((v) => Math.round(bdClamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const bdShade = (h, k) => bdRgb(bdHex(h).map((v) => v * k));
const bdMix = (a, b, t) => { const A = bdHex(a), B = bdHex(b); return bdRgb(A.map((v, i) => bdLerp(v, B[i], t))); };

export const BIRD_SPECIES = {
  sparrow: { body: '#9a7653', belly: '#eadfc9', wing: '#7b4f2e', prim: '#4a2f1b', head: '#9a7653', cap: '#8a4a2a', cheek: '#e8dcc6', bib: '#2b2321',
    beak: '#c8a46c', beakDark: '#6e5330', leg: '#d19a7a', iris: '#2a1c10', size: 0.95, beakLen: 0.75, beakDepth: 0.75, hook: 0, tailLen: 1.0, crest: 0 },
  pigeon: { body: '#98a0ae', belly: '#b3bac6', wing: '#8b94a4', prim: '#464c5a', head: '#7d8696', sheen: '#3fae86', sheen2: '#9d5fbf',
    beak: '#e6e0d6', beakDark: '#6a6c76', leg: '#d9576d', iris: '#e8892a', size: 1.1, beakLen: 0.6, beakDepth: 0.6, hook: 0, tailLen: 1.0, crest: 0, bars: true },
  crow: { body: '#2a2a33', belly: '#33333d', wing: '#23232b', prim: '#16161c', head: '#2a2a33', sheen: '#4b5b8a',
    beak: '#34343c', beakDark: '#15151a', leg: '#1f1f24', iris: '#4a3a30', size: 1.2, beakLen: 1.15, beakDepth: 1.0, hook: 0.08, tailLen: 1.2, crest: 0 },
  parrot: { body: '#3fb15a', belly: '#7bd36a', wing: '#2a8f4a', prim: '#2b5fc7', head: '#3fb15a', cap: '#e23b3b', cheek: '#f5e65a',
    beak: '#f0a030', beakDark: '#b8631a', leg: '#8d8a80', iris: '#f2d060', size: 1.15, beakLen: 0.85, beakDepth: 1.25, hook: 0.9, tailLen: 1.5, crest: 0, tail: '#2b5fc7' },
  robin: { body: '#8a6a4e', belly: '#f1e4d4', breast: '#e8662b', wing: '#6d523c', prim: '#3e2e22', head: '#8a6a4e',
    beak: '#3a2e28', beakDark: '#1d1613', leg: '#b88a6e', iris: '#1c1412', size: 0.95, beakLen: 0.6, beakDepth: 0.55, hook: 0, tailLen: 1.0, crest: 0 },
  cardinal: { body: '#d63a35', belly: '#e4584a', wing: '#b02a2a', prim: '#7c1c20', head: '#d63a35', mask: '#1d1416',
    beak: '#f0873a', beakDark: '#a85418', leg: '#c88a70', iris: '#1c1412', size: 1.05, beakLen: 0.7, beakDepth: 1.1, hook: 0, tailLen: 1.25, crest: 3 },
  eagle: { body: '#5b3a22', belly: '#6e4a30', wing: '#4a2e1a', prim: '#2a1a10', head: '#f4f1ea', neckWhite: true, tail: '#f4f1ea',
    beak: '#f2c230', beakDark: '#b8860b', leg: '#f2c230', iris: '#f2b21a', size: 1.25, beakLen: 0.95, beakDepth: 1.3, hook: 1.0, tailLen: 1.0, crest: 0, stern: true },
};

const BD_EXPR = {
  neutral: { eye: 'open', beak: 0 }, smile: { eye: 'happy', beak: 0.2 }, happy: { eye: 'happy', beak: 0.25 },
  sing: { eye: 'happy', beak: 0.85, head: 'sing' }, laugh: { eye: 'happy', beak: 0.7 }, grin: { eye: 'happy', beak: 0.4 },
  shock: { eye: 'wide', beak: 0.55 }, angry: { eye: 'angry', beak: 0.15 }, stern: { eye: 'angry', beak: 0 }, stubborn: { eye: 'angry', beak: 0 },
  sad: { eye: 'sad', beak: 0 }, nervous: { eye: 'wide', beak: 0.12 }, squint: { eye: 'closed', beak: 0 },
  sleep: { eye: 'closed', beak: 0, head: 'tuck' }, snore: { eye: 'closed', beak: 0.1, head: 'tuck' },
};

// wing presets: theta in degrees (canvas angles, 180 = straight back, 250 = up-and-back, 115 = down), spread 0..1
const BD_WING = { fold: [188, 0], half: [214, 0.5], spread: [232, 1], up: [252, 0.9], down: [116, 0.85] };

function bdBlob(g, pts) { // smooth closed curve through points (appends to the current path)
  const n = pts.length, mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const m0 = mid(pts[n - 1], pts[0]); g.moveTo(m0[0], m0[1]);
  for (let i = 0; i < n; i++) { const m = mid(pts[i], pts[(i + 1) % n]); g.quadraticCurveTo(pts[i][0], pts[i][1], m[0], m[1]); }
  g.closePath();
}
function bdFeather(g, len, w, fill, lw, shaft) { // feather pointing +x from the origin
  g.beginPath(); g.moveTo(0, 0);
  g.bezierCurveTo(len * 0.2, -w, len * 0.78, -w * 1.05, len, -w * 0.14);
  g.quadraticCurveTo(len * 1.035, 0, len, w * 0.14);
  g.bezierCurveTo(len * 0.78, w * 1.05, len * 0.2, w, 0, 0); g.closePath();
  g.fillStyle = fill; g.fill(); g.lineWidth = lw; g.strokeStyle = BIRD_INK; g.lineJoin = 'round'; g.stroke();
  if (shaft) { g.beginPath(); g.moveTo(len * 0.1, 0); g.lineTo(len * 0.88, 0); g.lineWidth = Math.max(2, lw * 0.34); g.strokeStyle = shaft; g.stroke(); }
}
const bdFeatherAt = (g, x, y, ang, len, w, fill, lw, shaft) => { g.save(); g.translate(x, y); g.rotate(ang); bdFeather(g, len, w, fill, lw, shaft); g.restore(); };

function bdBodyPath(g) { g.moveTo(-175, 22); g.bezierCurveTo(-125, -95, 0, -128, 92, -96); g.bezierCurveTo(165, -70, 180, 22, 124, 86); g.bezierCurveTo(60, 138, -92, 122, -175, 22); g.closePath(); }
function bdNeckPath(g, hx, hy) { bdBlob(g, [[28, -98], [hx - 46, hy - 56], [hx + 8, hy - 58], [hx + 40, hy + 52], [132, 34], [70, 8]]); }

function bdWing(g, sp, th, spread, L, dark) {
  const rad = bdRad(th), dx = Math.cos(rad), dy = Math.sin(rad), nx = -dy, ny = dx, trail = th < 180 ? 1 : -1;
  const arm = L * 0.52, col = dark ? bdShade(sp.wing, 0.8) : sp.wing, prim = dark ? bdShade(sp.prim, 0.85) : sp.prim;
  const shaft = bdShade(col, 0.55), P = (t, o = 0) => [dx * arm * t + nx * o, dy * arm * t + ny * o];
  // secondaries (trailing edge, along the arm)
  const nS = 6;
  for (let i = nS - 1; i >= 0; i--) {
    const t = 0.1 + i * (0.82 / (nS - 1)), p = P(t), ang = rad + trail * bdRad(bdLerp(5, 60, spread) * (0.55 + 0.45 * t));
    bdFeatherAt(g, p[0], p[1], ang, L * (0.66 - 0.1 * t), 22, bdShade(col, 0.92 + 0.02 * i), 7, shaft);
  }
  // primaries (fan from the wrist)
  const nP = 7, w0 = P(1);
  for (let i = nP - 1; i >= 0; i--) {
    const u = i / (nP - 1), ang = rad + trail * bdRad(bdLerp(-6 * spread - 2, 14 + 26 * spread, u));
    bdFeatherAt(g, w0[0], w0[1], ang, L * (0.64 - 0.22 * u) + 6, 19, bdMix(col, prim, 0.55 + 0.3 * (1 - u)), 7, bdShade(prim, 0.7));
  }
  // arm: tapered base shape
  const a0 = P(0, -34), a1 = P(0, 34), b1 = P(1, 20), b0 = P(1, -20), tip = P(1.08);
  g.beginPath(); bdBlob(g, [a0, P(0.5, -28), b0, tip, b1, P(0.5, 30), a1, P(-0.12)]);
  g.fillStyle = col; g.fill(); g.lineWidth = 9; g.strokeStyle = BIRD_INK; g.lineJoin = 'round'; g.stroke();
  // covert rows (overlapping scallop feathers)
  const rows = [{ off: 8, len: 50, w: 17, n: 5, k: 1.04 }, { off: -12, len: 34, w: 13, n: 6, k: 1.1 }];
  rows.forEach((r) => { for (let j = r.n - 1; j >= 0; j--) { const t = 0.12 + j * (0.84 / (r.n - 1)), p = P(t, r.off * trail * -1), ang = rad + trail * bdRad(bdLerp(8, 40, spread)); bdFeatherAt(g, p[0], p[1], ang, r.len, r.w, bdShade(col, r.k), 3.5, null); } });
  if (sp.bars) { [0.35, 0.65].forEach((t) => { const p = P(t, 0); g.beginPath(); g.moveTo(p[0] - nx * 20, p[1] - ny * 20); g.lineTo(p[0] + nx * 20, p[1] + ny * 20); g.lineWidth = 8; g.strokeStyle = 'rgba(30,30,40,.7)'; g.lineCap = 'round'; g.stroke(); }); }
}

function bdLeg(g, sp, hx, hy, fx, fy, tuck) {
  g.lineCap = 'round'; g.lineJoin = 'round';
  if (tuck) { // flight: legs folded back under the tail
    const k = [[hx, hy], [hx - 42, hy + 30], [hx - 78, hy + 26]];
    g.beginPath(); g.moveTo(...k[0]); g.lineTo(...k[1]); g.lineTo(...k[2]); g.lineWidth = 19; g.strokeStyle = BIRD_INK; g.stroke();
    g.lineWidth = 9; g.strokeStyle = sp.leg; g.stroke(); return;
  }
  const ax = hx - 16, ay = hy + (fy - hy) * 0.5; // ankle bends backwards like a real bird leg
  g.beginPath(); g.moveTo(hx, hy); g.lineTo(ax, ay); g.lineTo(fx, fy - 6); g.lineWidth = 19; g.strokeStyle = BIRD_INK; g.stroke();
  const toes = [[52, -2], [46, 7], [-30, 2]];
  toes.forEach(([dx, dy]) => { g.beginPath(); g.moveTo(fx, fy - 6); g.lineTo(fx + dx, fy + dy); g.lineWidth = 17; g.strokeStyle = BIRD_INK; g.stroke(); });
  g.beginPath(); g.moveTo(hx, hy); g.lineTo(ax, ay); g.lineTo(fx, fy - 6); g.lineWidth = 9; g.strokeStyle = sp.leg; g.stroke();
  toes.forEach(([dx, dy]) => { g.beginPath(); g.moveTo(fx, fy - 6); g.lineTo(fx + dx, fy + dy); g.lineWidth = 8; g.strokeStyle = sp.leg; g.stroke(); });
  g.fillStyle = bdShade(sp.leg, 0.45); // claws
  toes.forEach(([dx, dy]) => { const s = Math.sign(dx); g.beginPath(); g.moveTo(fx + dx, fy + dy - 5); g.lineTo(fx + dx + s * 12, fy + dy + 3); g.lineTo(fx + dx, fy + dy + 6); g.closePath(); g.fill(); });
  g.strokeStyle = bdShade(sp.leg, 0.6); g.lineWidth = 3; // scale marks on the tarsus
  for (let i = 1; i < 4; i++) { const t = i / 4, x = bdLerp(ax, fx, t), y = bdLerp(ay, fy - 6, t); g.beginPath(); g.moveTo(x - 6, y); g.lineTo(x + 6, y + 2); g.stroke(); }
}

function bdBeak(g, sp, open, scale = 1) { // origin = beak base on the head, pointing +x
  const bl = 78 * sp.beakLen * scale, bd = 30 * sp.beakDepth * scale, hook = sp.hook, op = open * 30;
  const upper = () => {
    g.beginPath(); g.moveTo(-6, -bd); g.bezierCurveTo(bl * 0.4, -bd * 1.08, bl * 0.86, -bd * 0.55 + hook * bd * 0.1, bl, bd * 0.12 + hook * bd * 0.9);
    if (hook > 0.5) g.quadraticCurveTo(bl * 0.9, bd * 0.2, bl * 0.82, bd * 0.18); else g.quadraticCurveTo(bl * 0.96, bd * 0.18, bl * 0.84, bd * 0.12);
    g.quadraticCurveTo(bl * 0.45, bd * 0.2, -6, bd * 0.08); g.closePath();
  };
  const lower = () => { g.beginPath(); g.moveTo(-6, bd * 0.05); g.quadraticCurveTo(bl * 0.5, bd * 0.2, bl * 0.84, bd * 0.2); g.quadraticCurveTo(bl * 0.62, bd * 0.85, -6, bd * 0.72); g.closePath(); };
  g.lineJoin = 'round';
  g.save(); g.rotate(bdRad(op)); lower(); g.fillStyle = bdShade(sp.beak, 0.88); g.fill(); g.lineWidth = 9; g.strokeStyle = BIRD_INK; g.stroke(); g.restore();
  if (open > 0.08) { g.beginPath(); g.moveTo(-4, bd * 0.06); g.lineTo(bl * 0.8, bd * 0.18); g.lineTo(bl * 0.78, bd * 0.18 + Math.sin(bdRad(op)) * bl * 0.8); g.lineTo(-4, bd * 0.7); g.closePath(); g.fillStyle = '#4a1219'; g.fill(); g.fillStyle = '#e87a80'; g.beginPath(); g.ellipse(bl * 0.38, bd * 0.34 + Math.sin(bdRad(op)) * bl * 0.2, bl * 0.2, bd * 0.18, 0, 0, Math.PI * 2); g.fill(); }
  upper(); g.fillStyle = sp.beak; g.fill(); g.lineWidth = 9; g.strokeStyle = BIRD_INK; g.stroke();
  g.beginPath(); g.moveTo(bl * 0.12, -bd * 0.72); g.quadraticCurveTo(bl * 0.5, -bd * 0.8, bl * 0.78, -bd * 0.28); g.lineWidth = 5; g.strokeStyle = bdMix(sp.beak, '#ffffff', 0.45); g.stroke();
  g.beginPath(); g.ellipse(bl * 0.2, -bd * 0.45, 5, 3.4, 0, 0, Math.PI * 2); g.fillStyle = sp.beakDark; g.fill();
}

function bdEye(g, sp, kind, look, blink, headCol) { // origin = eye centre
  const lx = look * 4;
  if (blink && kind !== 'closed' && kind !== 'happy') kind = 'closed';
  if (kind === 'closed' || kind === 'happy') {
    g.beginPath(); g.lineCap = 'round'; g.lineWidth = 9; g.strokeStyle = BIRD_INK;
    if (kind === 'happy') g.arc(0, 8, 17, Math.PI * 1.12, Math.PI * 1.88); else g.arc(0, -8, 17, Math.PI * 0.12, Math.PI * 0.88);
    g.stroke(); return;
  }
  const wide = kind === 'wide', ri = wide ? 25 : 20, pr = wide ? 9 : 11.5;
  if (wide) { g.beginPath(); g.arc(0, 0, ri + 6, 0, Math.PI * 2); g.fillStyle = '#fffdf5'; g.fill(); g.lineWidth = 7; g.strokeStyle = BIRD_INK; g.stroke(); }
  g.beginPath(); g.arc(lx * 0.5, 0, ri, 0, Math.PI * 2); g.fillStyle = sp.iris; g.fill(); g.lineWidth = 6; g.strokeStyle = BIRD_INK; g.stroke();
  g.beginPath(); g.arc(lx, 0, pr, 0, Math.PI * 2); g.fillStyle = '#060505'; g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(lx - 6, -7, 5.2, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(lx + 6, 6, 2.4, 0, Math.PI * 2); g.fill();
  if (kind === 'angry' || kind === 'sad') { // upper lid
    const a = kind === 'angry' ? [[-34, -26], [34, -4]] : [[-34, -6], [34, -28]];
    g.beginPath(); g.moveTo(a[0][0], a[0][1] - 40); g.lineTo(a[1][0], a[1][1] - 40); g.lineTo(a[1][0], a[1][1]); g.lineTo(a[0][0], a[0][1]); g.closePath();
    g.fillStyle = headCol; g.fill(); g.lineWidth = 8; g.strokeStyle = BIRD_INK; g.lineCap = 'round';
    g.beginPath(); g.moveTo(a[0][0], a[0][1]); g.lineTo(a[1][0], a[1][1]); g.stroke();
  }
}

/** Draw a 2D bird on a transparent card (design canvas 600x1000, ground at y~960, bird faces +x).
 * opts: species (sparrow|pigeon|crow|parrot|robin|cardinal|eagle), expr, blink, look, facing (1|-1), seed,
 *   wing ('fold'|'half'|'spread'|'up'|'down') or flap (0..1 phase, takes over), wingAngle, wingSpread,
 *   head ('neutral'|'up'|'down'|'sing'|'tuck'), peck (0..1), beak (0..1 open), headTilt (deg), tilt (deg), pitch (deg),
 *   gait ('walk'|'hop'), step (0..1 phase), bob, lift (flight height), puff (0..1 fluffed), colors {body,...}.
 * Scale it down on the actor (`s`: 0.3-0.55 for songbirds, 0.6-0.9 for eagle) so it sits correctly next to stickmen. */
export const birdFront = (p, opts = {}) => {
  const g = p.g, sp = { ...(BIRD_SPECIES[opts.species || 'sparrow'] || BIRD_SPECIES.sparrow), ...(opts.colors || {}) };
  const ex = BD_EXPR[opts.expr || (sp.stern ? 'stern' : 'neutral')] || BD_EXPR.neutral;
  const facing = opts.facing === -1 ? -1 : 1, step = opts.step || 0, gait = opts.gait || (opts.step ? 'walk' : '');
  const flying = opts.flap !== undefined || (opts.lift || 0) > 0.03;
  let th, spread;
  if (opts.flap !== undefined) { const e = 0.5 - 0.5 * Math.cos(opts.flap * Math.PI * 2); th = bdLerp(252, 112, e); spread = bdLerp(0.95, 0.7, e); }
  else { const w = BD_WING[opts.wing || 'fold'] || BD_WING.fold; th = w[0]; spread = w[1]; }
  if (opts.wingAngle !== undefined) th = opts.wingAngle; if (opts.wingSpread !== undefined) spread = opts.wingSpread;
  const sc = sp.size * 0.75 * (1 + (opts.puff || 0) * 0.07), GROUND = 960;
  const hopLift = gait === 'hop' ? Math.abs(Math.sin(step * Math.PI)) * 64 : 0;
  const bob = (opts.bob || 0) * 1000, lift = (opts.lift || 0) * 1000;
  const bx = 330, by = 722 + bob - lift - hopLift;
  g.save(); g.translate(300, 0); g.scale(facing, 1); g.translate(-300, 0);

  // legs (behind the belly feathers)
  if (flying) { bdLeg(g, sp, bx - 14, by + 92, 0, 0, true); bdLeg(g, sp, bx + 6, by + 94, 0, 0, true); }
  else {
    const sw = gait === 'walk' ? Math.sin(step * Math.PI * 2) * 38 : 0, lf = gait === 'walk' ? Math.max(0, Math.cos(step * Math.PI * 2)) * 24 : hopLift * 0.9;
    const lf2 = gait === 'walk' ? Math.max(0, -Math.cos(step * Math.PI * 2)) * 24 : hopLift * 0.9;
    bdLeg(g, sp, bx - 26, by + 94, bx - 18 - sw, GROUND - lf2, false);
    bdLeg(g, sp, bx + 6, by + 96, bx + 18 + sw, GROUND - lf, false);
  }

  g.save(); g.translate(bx, by); g.rotate(bdRad((opts.tilt || 0) + (opts.pitch || (flying ? -8 : 0)))); g.scale(sc, sc);
  const wsx = 14, wsy = -38;
  // head pose
  const poseName = opts.head || ex.head || 'neutral', peck = opts.peck || 0;
  const HP = { neutral: [122, -70, 0], up: [120, -86, -8], sing: [112, -100, -22], down: [150, -22, 30], tuck: [74, -52, 18] }[poseName] || [122, -70, 0];
  let hx = HP[0], hy = HP[1], hrot = HP[2];
  if (peck) { hx = bdLerp(hx, 152, peck); hy = bdLerp(hy, -18, peck); hrot = bdLerp(hrot, 34, peck); }
  hrot += (opts.headTilt || 0);
  const beakOpen = opts.beak !== undefined ? opts.beak : ex.beak, tuck = poseName === 'tuck';
  const inHead = (fn) => { g.save(); g.translate(hx, hy); g.rotate(bdRad(hrot)); fn(); g.restore(); };
  const headPath = () => { g.beginPath(); g.ellipse(0, 0, 84, 78, 0, 0, Math.PI * 2); };

  // far wing (darker), tail
  if (flying || spread > 0.3) { g.save(); g.translate(wsx - 14, wsy - 8); bdWing(g, sp, th + (th > 180 ? -12 : 12), spread, 250, true); g.restore(); }
  const tn = 5, tl = 175 * sp.tailLen, tcol = sp.tail || bdShade(sp.wing, 0.92);
  for (let i = 0; i < tn; i++) { const k = Math.abs(i - (tn - 1) / 2), idx = [0, 4, 1, 3, 2][i]; const a = bdRad(180 + (flying ? -6 : 8) + (idx - 2) * 9 * (flying ? 1.5 : 1));
    bdFeatherAt(g, -150, 24, a, tl * (1 - k * 0.07), 22, bdShade(tcol, 0.9 + 0.03 * idx), 8, bdShade(tcol, 0.55)); }
  if (sp.crest) inHead(() => { for (let i = 0; i < sp.crest; i++) bdFeatherAt(g, -22 + i * 10, -62 + i * 2, bdRad(-118 + i * 14 - 20), 62 - i * 6, 14, sp.head, 7, null); });

  // body + neck + head: outline pass (union silhouette) then fill pass
  const outline = 12;
  g.lineJoin = 'round'; g.strokeStyle = BIRD_INK; g.lineWidth = outline * 2;
  g.beginPath(); bdBodyPath(g); g.stroke(); g.beginPath(); bdNeckPath(g, hx, hy); g.stroke(); inHead(() => { headPath(); g.stroke(); });
  g.fillStyle = sp.body; g.beginPath(); bdBodyPath(g); g.fill();
  g.fillStyle = sp.neckWhite ? sp.head : sp.body; g.beginPath(); bdNeckPath(g, hx, hy); g.fill();
  inHead(() => { headPath(); g.fillStyle = sp.head; g.fill(); });

  // body shading, belly, scallop feathers
  g.save(); g.beginPath(); bdBodyPath(g); g.clip();
  g.fillStyle = sp.belly; g.beginPath(); g.ellipse(48, 78, 150, 78, -0.12, 0, Math.PI * 2); g.fill();
  if (sp.breast) { g.fillStyle = sp.breast; g.beginPath(); g.ellipse(112, 28, 74, 78, 0, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = 'rgba(15,10,25,.16)'; g.beginPath(); g.ellipse(-20, -118, 220, 56, 0.05, 0, Math.PI * 2); g.fill(); // cel shade on the back
  g.strokeStyle = 'rgba(20,10,10,.24)'; g.lineWidth = 3.6; g.lineCap = 'round';
  for (let r = 0; r < 6; r++) for (let c = -5; c < 6; c++) { const x = 28 + c * 28 + (r % 2) * 14, y = 30 + r * 20; if (y > 20 && x > -60) { g.beginPath(); g.arc(x, y, 12, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke(); } }
  g.restore();
  if (sp.sheen) { g.save(); g.beginPath(); bdNeckPath(g, hx, hy); g.clip(); const gr = g.createLinearGradient(40, -80, 130, 30); gr.addColorStop(0, sp.sheen); gr.addColorStop(1, sp.sheen2 || sp.sheen); g.fillStyle = gr; g.globalAlpha = 0.9; g.beginPath(); g.ellipse(88, -34, 62, 52, 0.5, 0, Math.PI * 2); g.fill(); g.restore(); }

  // head markings, eye, beak
  inHead(() => {
    g.save(); headPath(); g.clip();
    if (sp.cap) { g.fillStyle = sp.cap; g.beginPath(); g.moveTo(-90, -4); g.quadraticCurveTo(0, -30, 90, -26); g.lineTo(90, -90); g.lineTo(-90, -90); g.closePath(); g.fill(); }
    if (sp.cheek) { g.fillStyle = sp.cheek; g.beginPath(); g.ellipse(14, 40, 58, 32, 0.15, 0, Math.PI * 2); g.fill(); }
    if (sp.bib) { g.fillStyle = sp.bib; g.beginPath(); g.ellipse(52, 62, 34, 22, 0.2, 0, Math.PI * 2); g.fill(); }
    if (sp.mask) { g.fillStyle = sp.mask; g.beginPath(); g.ellipse(64, 14, 34, 36, 0, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = 'rgba(15,10,25,.14)'; g.beginPath(); g.ellipse(-10, -86, 100, 36, 0, 0, Math.PI * 2); g.fill();
    g.restore();
    g.save(); g.translate(30, -10); bdEye(g, sp, ex.eye, opts.look || 0, !!opts.blink || tuck, sp.cap && ex.eye !== 'open' ? sp.cap : sp.head); g.restore();
    g.save(); g.translate(68, 8); bdBeak(g, sp, bdClamp(beakOpen), 1); g.restore();
  });

  // near wing in front of the body (a tucked wing covers the head side when asleep)
  g.save(); g.translate(wsx, wsy); bdWing(g, sp, th, spread, 250, false); g.restore();
  g.restore(); g.restore();
};

/** Wing-flap phase (0..1) for frame f: hz flaps per second (songbird 4-8, crow 3, eagle 1.5-2). */
export const birdFlap = (f, f0 = 0, hz = 4, fps = 30) => (((f - f0) / fps) * hz) % 1;
/** Hop/walk step phase (0..1) and travelled distance (m). */
export const birdStep = (f, f0 = 0, hz = 2.5, stride = 0.22, fps = 30) => { const t = Math.max(0, f - f0) / fps; return { phase: (t * hz) % 1, dist: t * hz * stride }; };
/** Idle life for a perched bird: breathing bob, tail-bob tilt, quick head cocks. Use on every on-screen bird. */
export const birdIdle = (f, seed = 1) => ({
  bob: 0.003 * Math.sin((f + seed * 9) * 0.16),
  tilt: 1.4 * Math.sin((f + seed * 5) * 0.06),
  headTilt: 6 * Math.max(0, Math.sin((f + seed * 23) * 0.045)) ** 6 * 1.0 - 3 * Math.max(0, Math.sin((f + seed * 17) * 0.031 + 2)) ** 8,
});
