// Motion graphics for the vertical short (screen-space, 1080x1920, pure functions of the frame number).
// Everything draws on a 2D context `g` AFTER the scene and BEFORE drawHud(), in the same look as hud.js (navy panels, gold borders, thick ink).
// Every element takes {a, b, ...}: it is visible from frame a to frame b, animates in over a few frames and animates out before b.
// Rules: graphics explain facts (numbers, steps, comparisons); they are NOT subtitles. Keyword-only kinetic text, never a full transcript.
import { EASE, clamp01, lerp } from './anim.js';

export const MG = { navy: '#12236b', gold: '#f6b800', yellow: '#ffd23a', white: '#ffffff', ink: '#17121a', red: '#e8402a', green: '#2fa84a', blue: '#3a8ae0', pink: '#e060a8', teal: '#2fa89a', orange: '#f08a2a', purple: '#8a5ad0', paper: '#fff6dc' };
export const MG_PALETTE = [MG.blue, MG.orange, MG.green, MG.pink, MG.purple, MG.teal, MG.red, MG.yellow];
const FONT = '"Poppins", "Montserrat", "Segoe UI", "Arial Black", "Helvetica Neue", Arial, sans-serif';
const prog = (f, a, d = 12, ease = 'out') => (EASE[ease] || EASE.out)(clamp01((f - a) / Math.max(1, d)));
const live = (f, a, b) => f >= a && f <= b;
const outK = (f, b, d = 8) => (f > b - d ? clamp01((b - f) / d) : 1);
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const fit = (g, text, weight, size, maxW) => { g.font = `${weight} ${size}px ${FONT}`; const w = g.measureText(text).width; return w > maxW ? size * maxW / w : size; };
const fmt = (v, o = {}) => { const d = o.decimals ?? 0, s = Math.abs(v).toFixed(d).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, o.thousand ?? '.'); return (v < 0 ? '-' : '') + (o.prefix || '') + s.join(o.decimal ?? ',') + (o.suffix || ''); };
const shadeHex = (h, k) => '#' + [1, 3, 5].map((i) => Math.max(0, Math.min(255, Math.round(parseInt(h.slice(i, i + 2), 16) * k))).toString(16).padStart(2, '0')).join('');
const outlined = (g, t, x, y, size, fill, ink = MG.ink, k = 0.14, weight = 900) => { g.font = `${weight} ${size}px ${FONT}`; g.lineJoin = 'round'; g.lineWidth = size * k; g.strokeStyle = ink; g.strokeText(t, x, y); g.fillStyle = fill; g.fillText(t, x, y); };
/** Panel used behind charts and cards. kind: 'navy' | 'paper' | 'glass'. */
export const panel = (g, x, y, w, h, kind = 'navy', r = 36) => {
  g.save(); g.shadowColor = 'rgba(0,0,0,.28)'; g.shadowBlur = 24; g.shadowOffsetY = 10; rr(g, x, y, w, h, r); g.fillStyle = kind === 'paper' ? MG.paper : kind === 'glass' ? 'rgba(10,20,60,.72)' : MG.navy; g.fill(); g.restore();
  g.lineWidth = 8; g.strokeStyle = kind === 'paper' ? '#b8860b' : MG.gold; rr(g, x, y, w, h, r); g.stroke();
};
const popScale = (g, cx, cy, k) => { g.translate(cx, cy); g.scale(k, k); g.translate(-cx, -cy); };
const textCol = (kind) => (kind === 'paper' ? MG.ink : MG.white);

// ------------------------------------------------------------------ charts
/** Animated bar chart. c: { a, b, x, y, w, h, title, items:[{label,value,color}], max, unit, horizontal, stagger, dur, kind, decimals } */
export const barChart = (g, f, c) => {
  if (!live(f, c.a, c.b)) return; const k = prog(f, c.a, 12, 'back') * outK(f, c.b), kind = c.kind || 'navy', n = c.items.length, max = c.max ?? Math.max(...c.items.map((i) => i.value)) * 1.15, tc = textCol(kind);
  g.save(); g.globalAlpha = clamp01(k); popScale(g, c.x + c.w / 2, c.y + c.h / 2, 0.85 + 0.15 * Math.min(1, k)); panel(g, c.x, c.y, c.w, c.h, kind); g.textAlign = 'center'; g.textBaseline = 'middle';
  if (c.title) { g.fillStyle = kind === 'paper' ? MG.navy : MG.yellow; g.font = `900 ${fit(g, c.title, 900, 52, c.w - 80)}px ${FONT}`; g.fillText(c.title, c.x + c.w / 2, c.y + 62); }
  const top = c.y + (c.title ? 130 : 50), bot = c.y + c.h - 90, left = c.x + 50, right = c.x + c.w - 50, st = c.stagger ?? 6, dur = c.dur ?? 26;
  g.strokeStyle = kind === 'paper' ? 'rgba(0,0,0,.18)' : 'rgba(255,255,255,.22)'; g.lineWidth = 3; for (let i = 0; i <= 4; i++) { const y = bot - ((bot - top) * i) / 4; g.beginPath(); g.moveTo(left, y); g.lineTo(right, y); g.stroke(); }
  c.items.forEach((it, i) => {
    const p = prog(f, c.a + 8 + i * st, dur, 'back'), col = it.color || MG_PALETTE[i % MG_PALETTE.length], v = it.value * Math.min(1.0, p) * (p > 1 ? 1 : 1), val = fmt(it.value * clamp01(prog(f, c.a + 8 + i * st, dur, 'out')), { decimals: c.decimals ?? 0, suffix: c.unit || '' });
    if (!c.horizontal) { const bw = Math.min(150, ((right - left) / n) * 0.62), cx = left + ((right - left) / n) * (i + 0.5), h = ((bot - top) * v) / max;
      g.fillStyle = shadeHex(col, 0.75); rr(g, cx - bw / 2, bot - h, bw, Math.max(0, h), 18); g.fill(); g.fillStyle = col; rr(g, cx - bw / 2, bot - h, bw * 0.78, Math.max(0, h), 18); g.fill(); g.lineWidth = 6; g.strokeStyle = MG.ink; rr(g, cx - bw / 2, bot - h, bw, Math.max(0, h), 18); g.stroke();
      outlined(g, val, cx, bot - h - 34, 44, MG.white); g.fillStyle = tc; g.font = `800 ${fit(g, it.label, 800, 34, (right - left) / n - 10)}px ${FONT}`; g.fillText(it.label, cx, bot + 46); }
    else { const rowH = (bot - top) / n, bh = Math.min(70, rowH * 0.62), cy = top + rowH * (i + 0.5), w = ((right - left - 200) * v) / max;
      g.fillStyle = tc; g.textAlign = 'left'; g.font = `800 34px ${FONT}`; g.fillText(it.label, left, cy - bh / 2 - 22); g.fillStyle = col; rr(g, left, cy - bh / 2, Math.max(0, w), bh, 16); g.fill(); g.lineWidth = 6; g.strokeStyle = MG.ink; rr(g, left, cy - bh / 2, Math.max(0, w), bh, 16); g.stroke(); outlined(g, val, left + Math.max(0, w) + 70, cy, 40, MG.white); g.textAlign = 'center'; }
  }); g.restore();
};
/** Line chart that draws itself. c: { a,b,x,y,w,h,title,points:[{label,value}], color, kind, unit, area } */
export const lineChart = (g, f, c) => {
  if (!live(f, c.a, c.b)) return; const k = prog(f, c.a, 12, 'back') * outK(f, c.b), kind = c.kind || 'navy', P = c.points, n = P.length, max = c.max ?? Math.max(...P.map((p) => p.value)) * 1.2, min = c.min ?? 0, tc = textCol(kind), col = c.color || MG.orange;
  g.save(); g.globalAlpha = clamp01(k); popScale(g, c.x + c.w / 2, c.y + c.h / 2, 0.85 + 0.15 * Math.min(1, k)); panel(g, c.x, c.y, c.w, c.h, kind); g.textAlign = 'center'; g.textBaseline = 'middle';
  if (c.title) { g.fillStyle = kind === 'paper' ? MG.navy : MG.yellow; g.font = `900 ${fit(g, c.title, 900, 52, c.w - 80)}px ${FONT}`; g.fillText(c.title, c.x + c.w / 2, c.y + 62); }
  const top = c.y + (c.title ? 140 : 60), bot = c.y + c.h - 100, left = c.x + 70, right = c.x + c.w - 60, X = (i) => left + ((right - left) * i) / Math.max(1, n - 1), Y = (v) => bot - ((bot - top) * (v - min)) / (max - min);
  g.strokeStyle = kind === 'paper' ? 'rgba(0,0,0,.18)' : 'rgba(255,255,255,.22)'; g.lineWidth = 3; for (let i = 0; i <= 4; i++) { const y = bot - ((bot - top) * i) / 4; g.beginPath(); g.moveTo(left, y); g.lineTo(right, y); g.stroke(); }
  const t = prog(f, c.a + 10, c.dur ?? 40, 'smooth'), segF = t * (n - 1), cnt = Math.floor(segF), pts = []; for (let i = 0; i <= cnt && i < n; i++) pts.push([X(i), Y(P[i].value)]); if (cnt < n - 1) { const fr = segF - cnt; pts.push([lerp(X(cnt), X(cnt + 1), fr), lerp(Y(P[cnt].value), Y(P[cnt + 1].value), fr)]); }
  if (c.area !== false && pts.length > 1) { const gr = g.createLinearGradient(0, top, 0, bot); gr.addColorStop(0, col + '88'); gr.addColorStop(1, col + '00'); g.beginPath(); g.moveTo(pts[0][0], bot); pts.forEach((p) => g.lineTo(...p)); g.lineTo(pts[pts.length - 1][0], bot); g.closePath(); g.fillStyle = gr; g.fill(); }
  g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.lineWidth = 16; g.strokeStyle = MG.ink; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); g.lineWidth = 9; g.strokeStyle = col; g.stroke();
  P.forEach((p, i) => { const pk = prog(f, c.a + 10 + ((c.dur ?? 40) * i) / Math.max(1, n - 1), 8, 'back'); if (pk <= 0) return; g.beginPath(); g.arc(X(i), Y(p.value), 15 * pk, 0, 7); g.fillStyle = MG.white; g.fill(); g.lineWidth = 6; g.strokeStyle = MG.ink; g.stroke(); outlined(g, fmt(p.value, { suffix: c.unit || '', decimals: c.decimals ?? 0 }), X(i), Y(p.value) - 40 * pk, 36 * pk, MG.white); g.fillStyle = tc; g.font = `800 ${Math.min(32, (right - left) / n - 8)}px ${FONT}`; g.fillText(p.label, X(i), bot + 44); });
  g.restore();
};
/** Donut / pie chart with sweeping slices. c: { a,b,x,y (centre),r,title,items:[{label,value,color}], hole (0..0.8), centerText } */
export const pieChart = (g, f, c) => {
  if (!live(f, c.a, c.b)) return; const k = prog(f, c.a, 12, 'back') * outK(f, c.b), tot = c.items.reduce((s, i) => s + i.value, 0), hole = c.hole ?? 0.5, sweep = prog(f, c.a + 6, c.dur ?? 40, 'smooth') * Math.PI * 2;
  g.save(); g.globalAlpha = clamp01(k); popScale(g, c.x, c.y, 0.8 + 0.2 * Math.min(1, k)); g.textAlign = 'center'; g.textBaseline = 'middle'; let a0 = -Math.PI / 2;
  c.items.forEach((it, i) => { const ang = (it.value / tot) * Math.PI * 2, s0 = a0, e0 = Math.min(a0 + ang, -Math.PI / 2 + sweep); if (e0 > s0) { g.beginPath(); g.moveTo(c.x, c.y); g.arc(c.x, c.y, c.r, s0, e0); g.closePath(); g.fillStyle = it.color || MG_PALETTE[i % MG_PALETTE.length]; g.fill(); g.lineWidth = 7; g.strokeStyle = MG.ink; g.stroke(); } if (e0 >= a0 + ang - 0.001 && sweep > 0) { const m = a0 + ang / 2, pk = prog(f, c.a + 6 + ((c.dur ?? 40) * (a0 + ang + Math.PI / 2)) / (Math.PI * 2), 10, 'back'); outlined(g, Math.round((it.value / tot) * 100) + '%', c.x + Math.cos(m) * c.r * (0.5 + hole * 0.5), c.y + Math.sin(m) * c.r * (0.5 + hole * 0.5), 46 * pk, MG.white); } a0 += ang; });
  if (hole > 0) { g.beginPath(); g.arc(c.x, c.y, c.r * hole, 0, 7); g.fillStyle = MG.navy; g.fill(); g.lineWidth = 7; g.strokeStyle = MG.ink; g.stroke(); if (c.centerText) { g.fillStyle = MG.yellow; g.font = `900 ${fit(g, c.centerText, 900, 64, c.r * hole * 1.6)}px ${FONT}`; g.fillText(c.centerText, c.x, c.y); } }
  if (c.title) outlined(g, c.title, c.x, c.y - c.r - 54, fit(g, c.title, 900, 54, c.r * 2.6), MG.white);
  if (c.legend !== false) { const lx = c.x - c.r, ly = c.y + c.r + 60; g.textAlign = 'left'; c.items.forEach((it, i) => { const yy = ly + i * 52; g.fillStyle = it.color || MG_PALETTE[i % MG_PALETTE.length]; rr(g, lx, yy - 16, 32, 32, 8); g.fill(); g.lineWidth = 4; g.strokeStyle = MG.ink; g.stroke(); outlined(g, it.label, lx + 48, yy, 36, MG.white, MG.ink, 0.12, 800); }); }
  g.restore();
};
// ------------------------------------------------------------------ numbers
/** Count-up number. c: { a,b,x,y,from,to,dur,decimals,prefix,suffix,size,color,label } (Indonesian format: 1.234,5). */
export const counter = (g, f, c) => {
  if (!live(f, c.a, c.b)) return; const k = prog(f, c.a, 10, 'back') * outK(f, c.b), v = lerp(c.from ?? 0, c.to, prog(f, c.a + 4, c.dur ?? 36, 'out')), size = c.size ?? 200;
  g.save(); g.globalAlpha = clamp01(k); popScale(g, c.x, c.y, 0.6 + 0.4 * Math.min(1.08, k)); g.textAlign = 'center'; g.textBaseline = 'middle'; const s = fmt(v, c);
  outlined(g, s, c.x, c.y, fit(g, s, 900, size, c.maxW ?? 940), c.color || MG.yellow, MG.ink, 0.12);
  if (c.label) outlined(g, c.label, c.x, c.y + size * 0.62, fit(g, c.label, 800, size * 0.28, c.maxW ?? 940), MG.white, MG.ink, 0.14, 800); g.restore();
};
/** Day counter (v1.9): "HARI N" stepping through milestones, for time-lapses.
 *  c: { a, b, x, y, days: [2, 3, 15, 54, 212, 317], label, size, color, maxW }.
 *  The value counts up from days[i] to days[i+1] across each equal slice of
 *  the range, so a long gap (54 -> 212) takes the same screen time as a
 *  short one (2 -> 3) — the jump itself is the point. Same look as counter. */
export const dayCounter = (g, f, c) => {
  if (!live(f, c.a, c.b)) return;
  const days = c.days || [0], n = days.length, total = Math.max(1, c.b - c.a);
  const t = clamp01((f - c.a) / total), seg = 1 / Math.max(1, n - 1);
  const i = Math.min(n - 2, Math.floor(t / seg)), local = EASE.out(clamp01((t - i * seg) / seg));
  const v = Math.round(lerp(days[i], days[i + 1], local)), size = c.size ?? 150;
  const k = prog(f, c.a, 10, 'back') * outK(f, c.b);
  g.save(); g.globalAlpha = clamp01(k); popScale(g, c.x, c.y, 0.6 + 0.4 * Math.min(1.08, k));
  g.textAlign = 'center'; g.textBaseline = 'middle';
  outlined(g, 'HARI ' + v, c.x, c.y, fit(g, 'HARI ' + v, 900, size, c.maxW ?? 940), c.color || MG.yellow, MG.ink, 0.12);
  if (c.label) outlined(g, c.label, c.x, c.y + size * 0.62, fit(g, c.label, 800, size * 0.28, c.maxW ?? 940), MG.white, MG.ink, 0.14, 800);
  g.restore();
};
/** Progress bar. c: { a,b,x,y,w,h,from,to (0..1),label,color,dur } */
export const progressBar = (g, f, c) => {
  if (!live(f, c.a, c.b)) return; const k = prog(f, c.a, 10, 'back') * outK(f, c.b), v = lerp(c.from ?? 0, c.to ?? 1, prog(f, c.a + 4, c.dur ?? 40, 'smooth')), h = c.h ?? 54;
  g.save(); g.globalAlpha = clamp01(k); rr(g, c.x, c.y, c.w, h, h / 2); g.fillStyle = 'rgba(0,0,0,.35)'; g.fill(); rr(g, c.x, c.y, Math.max(h, c.w * v), h, h / 2); g.fillStyle = c.color || MG.green; g.fill(); g.lineWidth = 7; g.strokeStyle = MG.ink; rr(g, c.x, c.y, c.w, h, h / 2); g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; outlined(g, Math.round(v * 100) + '%', c.x + c.w / 2, c.y + h / 2 + 2, h * 0.62, MG.white); if (c.label) outlined(g, c.label, c.x + c.w / 2, c.y - 34, 38, MG.white, MG.ink, 0.14, 800); g.restore();
};
/** Big-number card: icon + counter + label. c: { a,b,x,y,w,h,from,to,suffix,label,icon,color,kind } */
export const statCard = (g, f, c) => {
  if (!live(f, c.a, c.b)) return; const k = prog(f, c.a, 12, 'back') * outK(f, c.b), kind = c.kind || 'navy';
  g.save(); g.globalAlpha = clamp01(k); popScale(g, c.x + c.w / 2, c.y + c.h / 2, 0.8 + 0.2 * Math.min(1.05, k)); panel(g, c.x, c.y, c.w, c.h, kind); if (c.icon) drawIcon(g, c.icon, c.x + 110, c.y + c.h / 2, 120, prog(f, c.a + 6, 16, 'back'), c.color || MG.yellow);
  g.restore(); counter(g, f, { a: c.a + 4, b: c.b, x: c.x + c.w * (c.icon ? 0.62 : 0.5), y: c.y + c.h * 0.42, from: c.from ?? 0, to: c.to, decimals: c.decimals, suffix: c.suffix, prefix: c.prefix, size: c.size ?? 130, color: c.color || MG.yellow, label: c.label, maxW: c.w * 0.6 });
};
// ------------------------------------------------------------------ text
/** Keyword kinetic text: words pop in at given frames, the newest is highlighted. c: { b, x, y, maxW, size, words:[{t,f}], style:'pop'|'slide'|'drop'|'wave', colors:[main, highlight] } */
export const kineticText = (g, f, c) => {
  const a = Math.min(...c.words.map((w) => w.f)); if (!live(f, a, c.b)) return; const size = c.size ?? 120, [main, hi] = c.colors || [MG.white, MG.yellow], maxW = c.maxW ?? 900, lh = size * 1.12, fo = outK(f, c.b, 8);
  g.save(); g.globalAlpha = fo; g.textBaseline = 'middle'; g.font = `900 ${size}px ${FONT}`; const sp = size * 0.28; let lines = [[]], lw = 0;
  c.words.forEach((w) => { const ww = g.measureText(w.t).width; if (lw + ww > maxW && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push({ ...w, ww }); lw += ww + sp; });
  const newest = Math.max(...c.words.filter((w) => f >= w.f).map((w) => w.f), -1); const top = c.y - ((lines.length - 1) * lh) / 2;
  lines.forEach((ln, li) => { const tw = ln.reduce((s, w) => s + w.ww, 0) + sp * (ln.length - 1); let x = c.x - tw / 2; ln.forEach((w, wi) => { const p = prog(f, w.f, 9, 'back'), y = top + li * lh; if (p > 0) { const isNew = w.f === newest && f - w.f < 40, col = isNew ? hi : main; g.save(); g.translate(x + w.ww / 2, y); const st = c.style || 'pop'; if (st === 'pop') g.scale(p, p); if (st === 'slide') g.translate((1 - p) * -120, 0); if (st === 'drop') g.translate(0, (1 - p) * -160); if (st === 'wave') { g.scale(p, p); g.translate(0, Math.sin(f * 0.25 + wi) * 8); } g.globalAlpha = fo * clamp01(p * 1.4); g.textAlign = 'center'; outlined(g, w.t, 0, 0, size, col); g.restore(); } x += w.ww + sp; }); });
  g.restore();
};
/** Lower third (name / label bar). c: { a,b,y,title,subtitle,color } */
export const lowerThird = (g, f, c) => {
  if (!live(f, c.a, c.b)) return; const y = c.y ?? 1500, p = prog(f, c.a, 14, 'back'), o = 1 - prog(f, c.b - 10, 10, 'in'), x = lerp(-900, 60, Math.min(1, p)) - (1 - o) * 900, col = c.color || MG.gold;
  g.save(); g.textBaseline = 'middle'; g.shadowColor = 'rgba(0,0,0,.3)'; g.shadowBlur = 16; g.shadowOffsetY = 6; rr(g, x, y, 820, c.subtitle ? 150 : 104, 26); g.fillStyle = MG.navy; g.fill(); g.shadowColor = 'transparent'; rr(g, x, y, 28, c.subtitle ? 150 : 104, 14); g.fillStyle = col; g.fill(); g.lineWidth = 7; g.strokeStyle = col; rr(g, x, y, 820, c.subtitle ? 150 : 104, 26); g.stroke();
  g.textAlign = 'left'; g.fillStyle = MG.white; g.font = `900 ${fit(g, c.title, 900, 56, 720)}px ${FONT}`; g.fillText(c.title, x + 60, y + (c.subtitle ? 52 : 52)); if (c.subtitle) { g.fillStyle = MG.yellow; g.font = `700 ${fit(g, c.subtitle, 700, 36, 720)}px ${FONT}`; g.fillText(c.subtitle, x + 60, y + 108); } g.restore();
};
// ------------------------------------------------------------------ callouts (draw-on lines and highlights)
const along = (pts, t) => { const L = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), tot = L.reduce((s, v) => s + v, 0); let d = tot * t, out = [pts[0]]; for (let i = 0; i < L.length; i++) { if (d >= L[i]) { out.push(pts[i + 1]); d -= L[i]; } else { const k = d / L[i]; out.push([lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]); break; } } return out; };
/** Line from a point to a label (elbow), drawn on. c: { a,b,from:[x,y],via:[x,y]?,to:[x,y],label,color,size } */
export const calloutLine = (g, f, c) => {
  if (!live(f, c.a, c.b)) return; const col = c.color || MG.yellow, pts = c.via ? [c.from, c.via, c.to] : [c.from, c.to], p = prog(f, c.a, 16, 'smooth'), o = outK(f, c.b);
  g.save(); g.globalAlpha = o; const d = along(pts, p); g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); d.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q))); g.lineWidth = 16; g.strokeStyle = MG.ink; g.stroke(); g.lineWidth = 8; g.strokeStyle = col; g.stroke();
  const dk = prog(f, c.a, 8, 'back'); g.beginPath(); g.arc(c.from[0], c.from[1], 18 * dk, 0, 7); g.fillStyle = col; g.fill(); g.lineWidth = 6; g.strokeStyle = MG.ink; g.stroke();
  if (c.label) { const lk = prog(f, c.a + 12, 10, 'back'); g.save(); popScale(g, c.to[0], c.to[1], lk); g.font = `900 ${c.size ?? 46}px ${FONT}`; const w = g.measureText(c.label).width + 64, h = (c.size ?? 46) + 40, bx = c.to[0] - (c.to[0] > 540 ? w : 0), by = c.to[1] - h / 2; rr(g, bx, by, w, h, h / 2); g.fillStyle = col; g.fill(); g.lineWidth = 7; g.strokeStyle = MG.ink; g.stroke(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = MG.ink; g.fillText(c.label, bx + w / 2, by + h / 2 + 3); g.restore(); }
  g.restore();
};
/** Hand-drawn circle (ellipse drawn on, slightly overshooting). c: { a,b,x,y,rx,ry,color,width } */
export const circleMark = (g, f, c) => {
  if (!live(f, c.a, c.b)) return; const p = prog(f, c.a, c.dur ?? 18, 'smooth'), o = outK(f, c.b), w = c.width ?? 14; g.save(); g.globalAlpha = o; g.lineCap = 'round'; const a0 = -Math.PI / 2 - 0.3, a1 = a0 + Math.PI * 2 * 1.08 * p, N = 80;
  for (const [lw, col] of [[w + 8, MG.ink], [w, c.color || MG.red]]) { g.beginPath(); for (let i = 0; i <= N; i++) { const a = lerp(a0, a1, i / N), wob = 1 + 0.04 * Math.sin(a * 3 + 1) + 0.05 * (i / N), x = c.x + Math.cos(a) * c.rx * wob, y = c.y + Math.sin(a) * c.ry * wob; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.lineWidth = lw; g.strokeStyle = col; g.stroke(); } g.restore();
};
/** Curved arrow drawn on. c: { a,b,from:[x,y],to:[x,y],bend (px),color } */
export const arrowDraw = (g, f, c) => {
  if (!live(f, c.a, c.b)) return; const p = prog(f, c.a, 16, 'smooth'), o = outK(f, c.b), col = c.color || MG.yellow, mx = (c.from[0] + c.to[0]) / 2 + (c.bend ?? 120), my = (c.from[1] + c.to[1]) / 2 - (c.bend ?? 120) * 0.4, N = 40, pts = []; for (let i = 0; i <= N * p; i++) { const t = i / N; pts.push([(1 - t) * (1 - t) * c.from[0] + 2 * (1 - t) * t * mx + t * t * c.to[0], (1 - t) * (1 - t) * c.from[1] + 2 * (1 - t) * t * my + t * t * c.to[1]]); }
  g.save(); g.globalAlpha = o; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q))); g.lineWidth = 20; g.strokeStyle = MG.ink; g.stroke(); g.lineWidth = 11; g.strokeStyle = col; g.stroke();
  if (p > 0.92 && pts.length > 2) { const e = pts[pts.length - 1], q = pts[pts.length - 3], ang = Math.atan2(e[1] - q[1], e[0] - q[0]), hk = prog(f, c.a + 14, 6, 'back'); g.save(); g.translate(...e); g.rotate(ang); g.scale(hk, hk); g.beginPath(); g.moveTo(26, 0); g.lineTo(-18, -26); g.lineTo(-18, 26); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 8; g.strokeStyle = MG.ink; g.stroke(); g.restore(); } g.restore();
};
/** Spotlight: dims the frame except a moving circle. c: { a,b,x,y,r,from:[x,y,r]?,dim (0..1) } */
export const spotlight = (g, f, c) => {
  if (!live(f, c.a, c.b)) return; const k = prog(f, c.a, 14, 'smooth') * outK(f, c.b, 10), fr = c.from || [540, 960, 1800], x = lerp(fr[0], c.x, k), y = lerp(fr[1], c.y, k), r = lerp(fr[2], c.r, k);
  g.save(); g.fillStyle = `rgba(4,8,30,${(c.dim ?? 0.72) * Math.min(1, k * 1.5)})`; g.beginPath(); g.rect(0, 0, 1080, 1920); g.arc(x, y, r, 0, Math.PI * 2, true); g.fill(); g.lineWidth = 8; g.strokeStyle = `rgba(255,210,58,${k})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.restore();
};
/** Focus brackets that snap onto a rectangle. c: { a,b,x,y,w,h,color } */
export const focusBrackets = (g, f, c) => {
  if (!live(f, c.a, c.b)) return; const k = prog(f, c.a, 12, 'back'), o = outK(f, c.b), pad = 40 * (1 - Math.min(1, k)) + 10, L = Math.min(c.w, c.h) * 0.28; g.save(); g.globalAlpha = o; g.lineCap = 'round'; g.lineJoin = 'round'; const x0 = c.x - pad, y0 = c.y - pad, x1 = c.x + c.w + pad, y1 = c.y + c.h + pad;
  for (const [lw, col] of [[18, MG.ink], [10, c.color || MG.yellow]]) { g.lineWidth = lw; g.strokeStyle = col; [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]].forEach(([x, y, sx, sy]) => { g.beginPath(); g.moveTo(x + sx * L, y); g.lineTo(x, y); g.lineTo(x, y + sy * L); g.stroke(); }); } g.restore();
};
// ------------------------------------------------------------------ icons
/** Vector icon, t = 0..1 animation progress (draw-on or pop). names: check cross question exclaim bulb heart star clock magnifier warning arrow moon drop lock */
export const drawIcon = (g, name, x, y, size, t = 1, color = MG.yellow) => {
  if (t <= 0) return; const s = size / 100, tt = clamp01(t); g.save(); g.translate(x, y); g.scale(s, s); g.lineCap = 'round'; g.lineJoin = 'round';
  const st = (w, col, fn) => { g.lineWidth = w + 8; g.strokeStyle = MG.ink; fn(); g.stroke(); g.lineWidth = w; g.strokeStyle = col; fn(); g.stroke(); }; const popk = Math.min(1.12, t); const draw = (pts) => along(pts, clamp01(tt));
  if (name === 'check') st(18, MG.green, () => { g.beginPath(); draw([[-42, 4], [-12, 34], [44, -34]]).forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q))); });
  else if (name === 'cross') st(18, MG.red, () => { g.beginPath(); draw([[-36, -36], [36, 36]]).forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q))); const d2 = along([[36, -36], [-36, 36]], clamp01(tt * 1.4 - 0.4)); d2.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q))); });
  else { g.scale(popk, popk);
    if (name === 'question') { st(16, color, () => { g.beginPath(); g.arc(0, -16, 26, Math.PI * 1.15, Math.PI * 2.4); g.quadraticCurveTo(26, 14, 0, 22); g.lineTo(0, 34); }); g.beginPath(); g.arc(0, 56, 9, 0, 7); g.fillStyle = color; g.fill(); g.lineWidth = 6; g.strokeStyle = MG.ink; g.stroke(); }
    if (name === 'exclaim') { g.beginPath(); g.roundRect(-13, -50, 26, 74, 13); g.fillStyle = MG.red; g.fill(); g.lineWidth = 8; g.strokeStyle = MG.ink; g.stroke(); g.beginPath(); g.arc(0, 48, 14, 0, 7); g.fill(); g.stroke(); }
    if (name === 'bulb') { g.beginPath(); g.arc(0, -10, 38, 0, 7); g.fillStyle = color; g.fill(); g.lineWidth = 8; g.strokeStyle = MG.ink; g.stroke(); g.beginPath(); g.roundRect(-20, 26, 40, 30, 8); g.fillStyle = '#9aa2ae'; g.fill(); g.stroke(); for (let i = 0; i < 5; i++) { const a = -Math.PI + (i / 4) * Math.PI; g.beginPath(); g.moveTo(Math.cos(a) * 52, -10 + Math.sin(a) * 52); g.lineTo(Math.cos(a) * 68, -10 + Math.sin(a) * 68); g.lineWidth = 7; g.strokeStyle = color; g.stroke(); } }
    if (name === 'heart') { g.beginPath(); g.moveTo(0, 42); g.bezierCurveTo(-70, -6, -34, -56, 0, -20); g.bezierCurveTo(34, -56, 70, -6, 0, 42); g.fillStyle = MG.red; g.fill(); g.lineWidth = 8; g.strokeStyle = MG.ink; g.stroke(); }
    if (name === 'star') { g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 22 : 50, a = i * Math.PI / 5 - Math.PI / 2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fillStyle = color; g.fill(); g.lineWidth = 8; g.strokeStyle = MG.ink; g.stroke(); }
    if (name === 'clock') { g.beginPath(); g.arc(0, 0, 46, 0, 7); g.fillStyle = MG.white; g.fill(); g.lineWidth = 9; g.strokeStyle = MG.ink; g.stroke(); const a = tt * Math.PI * 4 - Math.PI / 2; st(8, MG.ink, () => { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 34, Math.sin(a) * 34); }); st(8, MG.ink, () => { g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -24); }); }
    if (name === 'magnifier') { g.beginPath(); g.arc(-8, -8, 30, 0, 7); g.fillStyle = 'rgba(190,230,255,.7)'; g.fill(); g.lineWidth = 10; g.strokeStyle = MG.ink; g.stroke(); st(14, color, () => { g.beginPath(); g.moveTo(14, 14); g.lineTo(46, 46); }); }
    if (name === 'warning') { g.beginPath(); g.moveTo(0, -48); g.lineTo(50, 38); g.lineTo(-50, 38); g.closePath(); g.fillStyle = MG.yellow; g.fill(); g.lineWidth = 9; g.strokeStyle = MG.ink; g.stroke(); g.fillStyle = MG.ink; g.beginPath(); g.roundRect(-5, -20, 10, 34, 5); g.fill(); g.beginPath(); g.arc(0, 26, 6, 0, 7); g.fill(); }
    if (name === 'arrow') { st(16, color, () => { g.beginPath(); g.moveTo(-44, 0); g.lineTo(40, 0); g.moveTo(14, -26); g.lineTo(42, 0); g.lineTo(14, 26); }); }
    if (name === 'moon') { g.beginPath(); g.moveTo(14, -48); g.bezierCurveTo(-60, -40, -60, 40, 14, 48); g.bezierCurveTo(-24, 24, -24, -24, 14, -48); g.fillStyle = color; g.fill(); g.lineWidth = 8; g.strokeStyle = MG.ink; g.stroke(); }
    if (name === 'drop') { g.beginPath(); g.moveTo(0, -50); g.bezierCurveTo(46, 4, 40, 44, 0, 44); g.bezierCurveTo(-40, 44, -46, 4, 0, -50); g.fillStyle = MG.blue; g.fill(); g.lineWidth = 8; g.strokeStyle = MG.ink; g.stroke(); }
    if (name === 'lock') { g.beginPath(); g.roundRect(-34, -6, 68, 54, 12); g.fillStyle = color; g.fill(); g.lineWidth = 8; g.strokeStyle = MG.ink; g.stroke(); st(10, '#9aa2ae', () => { g.beginPath(); g.arc(0, -8, 22, Math.PI, 0); }); }
  } g.restore();
};
// ------------------------------------------------------------------ infographic compositions
/** Numbered list that reveals row by row. c: { a,b,x,y,w,items:[{text,icon?}], stagger,size,kind,numbered } */
export const listReveal = (g, f, c) => {
  if (!live(f, c.a, c.b)) return; const st = c.stagger ?? 14, size = c.size ?? 50, rowH = size * 2.0, o = outK(f, c.b), kind = c.kind || 'navy'; g.save(); g.textBaseline = 'middle'; g.globalAlpha = o;
  c.items.forEach((it, i) => { const p = prog(f, c.a + i * st, 14, 'back'); if (p <= 0) return; const y = c.y + i * (rowH + 18), x = lerp(c.x - 500, c.x, Math.min(1, p)); g.save(); g.globalAlpha = o * clamp01(p * 1.6); rr(g, x, y, c.w, rowH, rowH / 2); g.fillStyle = kind === 'paper' ? MG.paper : MG.navy; g.fill(); g.lineWidth = 7; g.strokeStyle = kind === 'paper' ? '#b8860b' : MG.gold; g.stroke();
    g.beginPath(); g.arc(x + rowH / 2, y + rowH / 2, rowH * 0.36, 0, 7); g.fillStyle = MG_PALETTE[i % MG_PALETTE.length]; g.fill(); g.lineWidth = 6; g.strokeStyle = MG.ink; g.stroke(); if (c.numbered !== false && !it.icon) { g.textAlign = 'center'; outlined(g, String(i + 1), x + rowH / 2, y + rowH / 2 + 3, size * 0.9, MG.white); } if (it.icon) drawIcon(g, it.icon, x + rowH / 2, y + rowH / 2, rowH * 0.5, prog(f, c.a + i * st + 6, 12, 'back'), MG.yellow);
    g.textAlign = 'left'; g.fillStyle = kind === 'paper' ? MG.ink : MG.white; g.font = `800 ${fit(g, it.text, 800, size, c.w - rowH - 60)}px ${FONT}`; g.fillText(it.text, x + rowH + 24, y + rowH / 2 + 3); g.restore(); }); g.restore();
};
/** Two-column comparison with a VS badge. c: { a,b,x,y,w,h,left:{title,items,color},right:{title,items,color} } */
export const compare = (g, f, c) => {
  if (!live(f, c.a, c.b)) return; const o = outK(f, c.b), half = (c.w - 40) / 2; g.save(); g.globalAlpha = o; g.textBaseline = 'middle'; g.textAlign = 'center';
  [[c.left, c.x, 0], [c.right, c.x + half + 40, 1]].forEach(([s, x, i]) => { const p = prog(f, c.a + i * 6, 14, 'back'), col = s.color || (i ? MG.red : MG.green), ox = (i ? 1 : -1) * (1 - Math.min(1, p)) * 500; g.save(); g.globalAlpha = o * clamp01(p * 1.5); g.translate(ox, 0); rr(g, x, c.y, half, c.h, 34); g.fillStyle = MG.navy; g.fill(); g.lineWidth = 8; g.strokeStyle = col; g.stroke(); rr(g, x, c.y, half, 100, 34); g.fillStyle = col; g.fill(); g.lineWidth = 7; g.strokeStyle = MG.ink; g.stroke(); outlined(g, s.title, x + half / 2, c.y + 52, fit(g, s.title, 900, 54, half - 40), MG.white);
    s.items.forEach((t, j) => { const ip = prog(f, c.a + 14 + i * 6 + j * 10, 10, 'back'); if (ip <= 0) return; g.save(); g.globalAlpha = o * clamp01(ip * 1.5); drawIcon(g, i ? 'cross' : 'check', x + 54, c.y + 160 + j * 100, 54, ip); g.textAlign = 'left'; g.fillStyle = MG.white; g.font = `700 ${fit(g, t, 700, 38, half - 130)}px ${FONT}`; g.fillText(t, x + 100, c.y + 162 + j * 100); g.restore(); }); g.restore(); });
  const vp = prog(f, c.a + 10, 12, 'back'); g.save(); popScale(g, c.x + c.w / 2, c.y + c.h / 2, vp); g.beginPath(); g.arc(c.x + c.w / 2, c.y + c.h / 2, 54, 0, 7); g.fillStyle = MG.yellow; g.fill(); g.lineWidth = 8; g.strokeStyle = MG.ink; g.stroke(); outlined(g, 'VS', c.x + c.w / 2, c.y + c.h / 2 + 3, 54, MG.ink, MG.white, 0.0); g.fillStyle = MG.ink; g.font = `900 54px ${FONT}`; g.fillText('VS', c.x + c.w / 2, c.y + c.h / 2 + 3); g.restore(); g.restore();
};
/** Vertical timeline whose line draws down and nodes pop. c: { a,b,x,y,h,items:[{label,sub}],stagger,color } */
export const timeline = (g, f, c) => {
  if (!live(f, c.a, c.b)) return; const n = c.items.length, st = c.stagger ?? 22, o = outK(f, c.b), len = c.h, p = prog(f, c.a, st * n, 'smooth'); g.save(); g.globalAlpha = o; g.lineCap = 'round';
  g.beginPath(); g.moveTo(c.x, c.y); g.lineTo(c.x, c.y + len * p); g.lineWidth = 22; g.strokeStyle = MG.ink; g.stroke(); g.lineWidth = 12; g.strokeStyle = c.color || MG.gold; g.stroke(); g.textBaseline = 'middle';
  c.items.forEach((it, i) => { const y = c.y + (len * i) / Math.max(1, n - 1), pk = prog(f, c.a + i * st, 12, 'back'); if (pk <= 0) return; g.save(); g.globalAlpha = o * clamp01(pk * 1.5); g.beginPath(); g.arc(c.x, y, 30 * pk, 0, 7); g.fillStyle = MG_PALETTE[i % MG_PALETTE.length]; g.fill(); g.lineWidth = 8; g.strokeStyle = MG.ink; g.stroke(); g.textAlign = 'left'; outlined(g, it.label, c.x + 60 + (1 - pk) * 60, y - (it.sub ? 16 : 0), fit(g, it.label, 900, 52, 720), MG.white); if (it.sub) { g.fillStyle = MG.yellow; g.font = `700 36px ${FONT}`; g.fillText(it.sub, c.x + 60, y + 36); } g.restore(); }); g.restore();
};
// ------------------------------------------------------------------ transitions and layouts
/** Transition between two drawers. c: { a,b,type,color,x,y }. types: iris irisOut wipeL wipeR wipeU wipeD diamond blinds slideL slideR zoom flash panels */
export const transition = (g, f, c, drawPrev, drawNext) => {
  if (f < c.a) { drawPrev(g, f); return; } if (f > c.b) { drawNext(g, f); return; }
  const t = EASE.smooth(clamp01((f - c.a) / Math.max(1, c.b - c.a))), W = 1080, H = 1920, ty = c.type || 'iris', cx = c.x ?? W / 2, cy = c.y ?? H / 2, RMAX = Math.max(Math.hypot(cx, cy), Math.hypot(W - cx, cy), Math.hypot(cx, H - cy), Math.hypot(W - cx, H - cy)) + 4; drawPrev(g, f);
  g.save(); g.beginPath();
  if (ty === 'iris') g.arc(cx, cy, RMAX * t, 0, Math.PI * 2);
  else if (ty === 'irisOut') { g.rect(0, 0, W, H); g.arc(cx, cy, RMAX * (1 - t), 0, Math.PI * 2, true); }
  else if (ty === 'wipeL') g.rect(0, 0, W * t, H); else if (ty === 'wipeR') g.rect(W * (1 - t), 0, W * t, H); else if (ty === 'wipeU') g.rect(0, H * (1 - t), W, H * t); else if (ty === 'wipeD') g.rect(0, 0, W, H * t);
  else if (ty === 'diamond') { const r = RMAX * 1.42 * t; g.moveTo(cx, cy - r); g.lineTo(cx + r, cy); g.lineTo(cx, cy + r); g.lineTo(cx - r, cy); g.closePath(); }
  else if (ty === 'blinds') { const n = 10; for (let i = 0; i < n; i++) g.rect(0, (H / n) * i, W, (H / n) * t); }
  else if (ty === 'bars') { const n = 8; for (let i = 0; i < n; i++) g.rect((W / n) * i, i % 2 ? H * (1 - t) : 0, W / n + 1, H * t); }
  else g.rect(0, 0, W, H);
  g.clip();
  if (ty === 'slideL' || ty === 'slideR') { g.translate((ty === 'slideL' ? 1 : -1) * W * (1 - t), 0); } if (ty === 'zoom') { g.translate(cx, cy); g.scale(0.5 + 0.5 * t, 0.5 + 0.5 * t); g.translate(-cx, -cy); g.globalAlpha = t; } if (ty === 'flash') g.globalAlpha = t;
  drawNext(g, f); g.restore();
  if (ty === 'flash') { g.save(); g.globalAlpha = Math.sin(Math.PI * t); g.fillStyle = c.color || '#ffffff'; g.fillRect(0, 0, W, H); g.restore(); }
  if (ty === 'panels') { const col = c.color || MG.navy, k = Math.sin(Math.PI * t); g.save(); g.fillStyle = col; g.fillRect(0, 0, W * k * 0.5, H); g.fillRect(W - W * k * 0.5, 0, W * k * 0.5, H); g.fillStyle = MG.gold; g.fillRect(W * k * 0.5 - 14, 0, 14, H); g.fillRect(W - W * k * 0.5, 0, 14, H); g.restore(); }
};
/** Two scenes side by side (vertical divider) or stacked. c: { a,b,dir:'v'|'h',ratio,labels:[l,r] } */
export const splitScreen = (g, f, c, drawA, drawB) => {
  if (!live(f, c.a, c.b)) return; const W = 1080, H = 1920, p = prog(f, c.a, 16, 'smooth'), o = outK(f, c.b, 10), v = (c.dir || 'v') === 'v', r = (c.ratio ?? 0.5) * p + (1 - p) * 1;
  g.save(); g.globalAlpha = 1; const sa = v ? [0, 0, W * r, H] : [0, 0, W, H * r], sb = v ? [W * r, 0, W - W * r, H] : [0, H * r, W, H - H * r];
  g.save(); g.beginPath(); g.rect(...sa); g.clip(); drawA(g, f); g.restore(); g.save(); g.beginPath(); g.rect(...sb); g.clip(); drawB(g, f); g.restore();
  g.fillStyle = MG.gold; g.strokeStyle = MG.ink; g.lineWidth = 6; if (v) { g.fillRect(W * r - 8, 0, 16, H); } else { g.fillRect(0, H * r - 8, W, 16); }
  if (c.labels) { g.textAlign = 'center'; g.textBaseline = 'middle'; [[c.labels[0], v ? W * r * 0.5 : W / 2, v ? 520 : H * r * 0.5], [c.labels[1], v ? W * r + (W - W * r) * 0.5 : W / 2, v ? 520 : H * r + (H - H * r) * 0.5]].forEach(([t, x, y], i) => { const lk = prog(f, c.a + 8 + i * 4, 10, 'back'); g.save(); popScale(g, x, y, lk); g.font = `900 46px ${FONT}`; const w = g.measureText(t).width + 56; rr(g, x - w / 2, y - 38, w, 76, 38); g.fillStyle = i ? MG.red : MG.green; g.fill(); g.lineWidth = 7; g.strokeStyle = MG.ink; g.stroke(); g.fillStyle = MG.white; g.fillText(t, x, y + 3); g.restore(); }); }
  g.restore();
};
/** One call that draws many elements: items = [{ type:'barChart'|'counter'|..., ...cfg }]. Handy for a per-shot "motion graphics track" list. */
export const drawMotion = (g, f, items) => { const fn = { barChart, lineChart, pieChart, counter, dayCounter, progressBar, statCard, kineticText, lowerThird, calloutLine, circleMark, arrowDraw, spotlight, focusBrackets, listReveal, compare, timeline }; items.forEach((it) => fn[it.type] && fn[it.type](g, f, it)); };
