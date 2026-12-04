// No-GPU fallback renderer (Node + @napi-rs/canvas). Mini perspective renderer on a 2D canvas (Skia): projected polygons with toon shading + ink, camera roll, near-plane clipping,
// billboard cards with contact shadows. Stands in for the WebGL engine when no GPU browser is available.
import { createCanvas } from '@napi-rs/canvas';
export const W = 1080, H = 1920, INK = '#2b2226';
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const hex = (h) => { if (h.length === 4) h = '#' + [...h.slice(1)].map((c) => c + c).join(''); return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); }; // v2.2 fix: warna hex 3-digit ('#222') dulu jadi [34,2,NaN] dan melempar addColorStop sehingga seluruh frame gagal (kostum dokter/koki tidak bisa dirender 3D)
export const rgb = (c) => '#' + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
export const mulC = (h, k) => rgb(hex(h).map((v) => v * k));
export const mixC = (a, b, t) => { const A = hex(a), B = hex(b); return rgb(A.map((v, i) => v + (B[i] - v) * t)); };
const cache = new Map();
export const cached = (key, w, h, draw) => { let c = cache.get(key); if (c) return c; c = createCanvas(w, h); draw(c.getContext('2d')); cache.set(key, c); if (cache.size > 70) cache.delete(cache.keys().next().value); return c; };
export class View {
  constructor(cam) {
    this.pos = cam.pos; const f = norm(sub(cam.look, cam.pos)), r0 = norm(cross(f, [0, 1, 0])), u0 = cross(r0, f), a = (cam.roll || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    this.f = f; this.r = r0.map((v, i) => v * c + u0[i] * s); this.u = u0.map((v, i) => u0[i] * c - r0[i] * s);
    this.focal = (H / 2) / Math.tan(cam.fov * Math.PI / 360); this.shift = cam.shift || 0; /* lens shift in px: positive pushes the picture down to leave room for the title area */ this.light = norm([-0.45, 0.85, 0.5]); this.near = 0.12;
  }
  cam(p) { const v = sub(p, this.pos); return [dot(v, this.r), dot(v, this.u), dot(v, this.f)]; }
  scr(c) { return [W / 2 + this.focal * c[0] / c[2], H / 2 + this.shift - this.focal * c[1] / c[2]]; }
  depth(p) { return dot(sub(p, this.pos), this.f); }
  px(p, m) { const z = Math.max(this.near, this.depth(p)); return this.focal * m / z; } // projected size in px of m metres at p
  to2(p) { const c = this.cam(p); return c[2] < this.near ? null : this.scr(c); }
  poly(g, pts, fill, o = {}) {
    let cs = pts.map((p) => this.cam(p)); const out = [];
    for (let i = 0; i < cs.length; i++) { const a = cs[i], b = cs[(i + 1) % cs.length], ia = a[2] >= this.near, ib = b[2] >= this.near; if (ia) out.push(a); if (ia !== ib) { const t = (this.near - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, this.near]); } }
    if (out.length < 3) return; g.beginPath(); out.forEach((c, i) => { const s = this.scr(c); i ? g.lineTo(s[0], s[1]) : g.moveTo(s[0], s[1]); }); g.closePath();
    if (typeof fill === 'function') fill(g); else { g.fillStyle = fill; g.fill(); }
    if (o.ink !== false) { g.lineWidth = o.lw ?? 3; g.strokeStyle = o.inkColor || INK; g.lineJoin = 'round'; g.stroke(); }
  }
  quad(g, a, b, c, d, fill, o) { this.poly(g, [a, b, c, d], fill, o); }
  line(g, a, b, w, col) { let ca = this.cam(a), cb = this.cam(b); if (ca[2] < this.near && cb[2] < this.near) return; if (ca[2] < this.near) { const t = (this.near - ca[2]) / (cb[2] - ca[2]); ca = [ca[0] + (cb[0] - ca[0]) * t, ca[1] + (cb[1] - ca[1]) * t, this.near]; } else if (cb[2] < this.near) { const t = (this.near - cb[2]) / (ca[2] - cb[2]); cb = [cb[0] + (ca[0] - cb[0]) * t, cb[1] + (ca[1] - cb[1]) * t, this.near]; } const sa = this.scr(ca), sb = this.scr(cb); g.beginPath(); g.moveTo(sa[0], sa[1]); g.lineTo(sb[0], sb[1]); g.lineWidth = w; g.strokeStyle = col; g.lineCap = 'round'; g.stroke(); }
  shadeK(n) { const d = dot(n, this.light);
    // Smooth toon (v1.10.2 fix): one soft S-curve instead of two
    // smoothsteps. The old two-step version had FLAT plateaus (k = 0.88
    // for 0.25 < d < 0.45, k = 1.08 for d > 0.7), and the plateau edges
    // cut a visible diagonal band across every curved surface — the band
    // edge followed the quad boundaries in a staircase, so the facet grid
    // stayed readable even with smooth per-vertex shading. A single
    // tanh curve has no flat region at all: the brightness ramps softly
    // everywhere, like the soft shading in the example video, and the
    // per-face gradient along the light direction can follow it without
    // a band edge.
    // v2 look-match: range lowered from 0.68..1.08 to 0.68..1.00 (centre
    // 0.16). The old +8% highlight boost pushed lit faces past the
    // reference's tamed highlights (lit C* p90 ~44 vs our ~70); capping
    // at 1.00 keeps the brightest face at its albedo, and the lower
    // centre pulls the whole frame a touch darker toward Y' p50 ~0.39.
    return 0.84 + 0.16 * Math.tanh(d * 2.0);
  }
  shade(base, n) { return mulC(base, this.shadeK(n)); }
  box(g, x0, y0, z0, x1, y1, z1, col, o = {}) {
    const P = (x, y, z) => [x, y, z], c = [P(x0, y0, z0), P(x1, y0, z0), P(x1, y1, z0), P(x0, y1, z0), P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)];
    const F = [[[4, 5, 6, 7], [0, 0, 1]], [[1, 0, 3, 2], [0, 0, -1]], [[0, 4, 7, 3], [-1, 0, 0]], [[5, 1, 2, 6], [1, 0, 0]], [[3, 7, 6, 2], [0, 1, 0]], [[0, 1, 5, 4], [0, -1, 0]]];
    const mid = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2];
    F.map(([idx, n]) => ({ idx, n, c: [0, 1, 2].map((k) => (idx.reduce((s, i) => s + c[i][k], 0)) / 4) })).filter((f) => dot(f.n, sub(this.pos, f.c)) > 0)
      .sort((a, b) => this.depth(b.c) - this.depth(a.c)).forEach((f) => this.poly(g, f.idx.map((i) => c[i]), o.tex ? o.tex(f.n, g) : this.shade(col, f.n), o));
  }
  // billboard card: p = ground contact point, s = scale (1 = 2.25 m tall card), img = 600x1000 canvas
  sprite(g, img, p, s = 1, o = {}) {
    const z = this.depth(p); if (z < this.near) return; const sc = this.to2(p); if (!sc) return; const hpx = this.focal * 2.25 * s / z, wpx = hpx * 0.6, sh = o.shadow !== false;
    if (sh && !o.noShadow) { g.save(); g.fillStyle = `rgba(10,12,30,${o.shadowA ?? 0.3})`; g.beginPath(); g.ellipse(sc[0], sc[1], wpx * 0.26, wpx * 0.07, 0, 0, 7); g.fill(); g.restore(); }
    g.save(); g.globalAlpha = o.alpha ?? 1; g.translate(sc[0] + (o.dx || 0) * hpx, sc[1] + (o.dy || 0) * hpx); if (o.rot) g.rotate(o.rot * Math.PI / 180); const k = o.k ?? 1; g.scale(k * (o.sx || 1), k * (o.sy || 1)); g.drawImage(img, -wpx / 2, -hpx * 0.96, wpx, hpx); g.restore();
  }
}
export const glow = (g, x, y, r, col = '#ffc864', a = 0.55) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col + Math.round(a * 255).toString(16).padStart(2, '0')); gr.addColorStop(1, col + '00'); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); };
let dark = null;
/** Night: darken the frame with soft light holes [{x,y,r}] in screen px. */
export const darkness = (g, col, a, holes) => { dark = dark || createCanvas(W, H); const d = dark.getContext('2d'); d.globalCompositeOperation = 'source-over'; d.clearRect(0, 0, W, H); d.fillStyle = col; d.globalAlpha = a; d.fillRect(0, 0, W, H); d.globalAlpha = 1; d.globalCompositeOperation = 'destination-out';
  holes.forEach((h) => { const gr = d.createRadialGradient(h.x, h.y, h.r * 0.05, h.x, h.y, h.r); gr.addColorStop(0, `rgba(0,0,0,${h.a ?? 0.95})`); gr.addColorStop(0.5, `rgba(0,0,0,${(h.a ?? 0.95) * 0.5})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); d.fillStyle = gr; d.fillRect(h.x - h.r, h.y - h.r, h.r * 2, h.r * 2); }); g.drawImage(dark, 0, 0); };

/** Final grade (v2 look-match, from REF-MEASURE-NOTES.md — measured night
 *  reference: Y' p50 ~0.39, colourfulness ~56, lit C* p90 ~44, vignette
 *  ~0.71, warm black point ~(23,10,18), ink ~1%). Our v1.18 baseline was
 *  far brighter and more saturated (Y' p50 0.73, colourfulness 85, C* p90
 *  70, vignette 1.39, ink 5.1%). Four passes, all native canvas blends:
 *  1. multiply — global darken (mul < 1 pulls the median luma down);
 *  2. lighten floor — warm black point: per-channel max() with the lift
 *     colour sets a FLOOR at exactly (23,10,18) and leaves every pixel
 *     above it untouched. (The first version used a screen blend here —
 *     WRONG: screen lifts midtones too and pushed the ink fraction to
 *     0.000, i.e. no true blacks at all. Lighten is the correct tool for
 *     a black point; liftA < 1 softens the floor toward the original.)
 *  3. saturation blend with grey — desaturate (desat = strength 0..1);
 *  4. multiply vignette — radial gradient, centre untouched, corners
 *     multiplied by (1 - vig).
 *  Call LAST in renderFrame, after HUD/subtitles. Params live in GRADE so
 *  a story (or a still-tuning script) can override them per shot. */
export const GRADE = { mul: 1.0, lift: '#170a12', liftA: 1.0, desat: 0, vig: 0.15, vigR: 0.55 };
// Vignette gradient cache: one gradient PER CANVAS CONTEXT — a gradient
// created on one canvas must never be reused on another (render_segments
// grades two different canvases: the work canvas and the blur accumulator).
const vigCache = new WeakMap();
export const grade = (g, o = {}) => {
  const P = { ...GRADE, ...o };
  const grey = (k) => { const v = Math.max(0, Math.min(255, Math.round(k * 255))); return `rgb(${v},${v},${v})`; };
  g.save();
  if (P.mul !== 1) { g.globalCompositeOperation = 'multiply'; g.fillStyle = grey(P.mul); g.fillRect(0, 0, W, H); }
  if (P.liftA > 0) { g.globalCompositeOperation = 'lighten'; g.globalAlpha = P.liftA; g.fillStyle = P.lift; g.fillRect(0, 0, W, H); }
  if (P.desat > 0) { g.globalCompositeOperation = 'saturation'; g.globalAlpha = P.desat; g.fillStyle = '#808080'; g.fillRect(0, 0, W, H); }
  if (P.vig > 0) {
    const key = `${P.vig}|${P.vigR}`;
    let ent = vigCache.get(g);
    if (!ent || ent.key !== key) { const cx = W / 2, cy = H / 2, R = Math.hypot(cx, cy); const gr = g.createRadialGradient(cx, cy, R * P.vigR, cx, cy, R); gr.addColorStop(0, '#ffffff'); gr.addColorStop(P.vigR, '#ffffff'); gr.addColorStop(1, grey(1 - P.vig)); ent = { key, grad: gr }; vigCache.set(g, ent); }
    g.globalCompositeOperation = 'multiply'; g.globalAlpha = 1; g.fillStyle = ent.grad; g.fillRect(0, 0, W, H);
  }
  g.restore();
};
