// Shared helpers for the episode: characters, cached cards, stage sorting, overlays, particles, rooms.
// DEFAULT (v1.15, Ade 28 Nov 2026): characters are 2D again — person()/thing()
// draw the 2D engine (engine/chars.js). The WORLD stays 3D: terrain and props
// come from engine/props3d.js via thing3d()/prop3D(), and 2D characters stand
// on it through personGround() below. The 3D character engine (person3d,
// engine/char3d.js, 4D hair) is kept as an ALTERNATIVE path, not the default
// — the skill is only ever added to, never deleted.
import { View, W, H, INK, cached, mulC, mixC, glow, darkness } from './r3d.mjs';
import { idle, blinkAt, q, M, lerp, ramp, clamp } from '../engine/motion.js';
import { stickmanFront } from '../engine/stickman.js';
import { drawThing, drawText, drawThingView } from '../engine/illustrate.js';
import { charFront, robotFront } from '../engine/chars.js';
import { actorOpts } from '../engine/actor.js';
import { actorSpec } from '../engine/actions.js';
import { char3D, robot3D, char3DFromTimeline } from '../engine/char3d.js';
import { prop3D, soilBlock3d, bird3D } from '../engine/props3d.js';
import { drawMesh } from '../engine/mesh3d.js';
export { char3D, robot3D, char3DFromTimeline, prop3D, soilBlock3d, bird3D, drawMesh };
export { View, W, H, INK, mulC, mixC, glow, darkness, idle, blinkAt, q, M, lerp, ramp, clamp, cached };
/** Smooth character card: no cache quantisation, so motion is continuous. spec = { look, seed, poses, faces, walk, env, robot }. */
export const person = (f, spec) => { const o = actorOpts(f, spec), c = cached('p' + f.toFixed(2) + '_' + (spec.seed || 1) + '_' + (spec.tag || ''), 600, 1000, (g) => (spec.robot ? robotFront : charFront)({ g }, o)); return c; };
export const thing = (kind, o = {}) => cached('t' + kind + JSON.stringify(o), 600, 1000, (g) => drawThing({ g }, kind, { anchor: 'ground', ...o }));
export const text = (t, o = {}) => cached('x' + t + JSON.stringify(o), 600, 1000, (g) => drawText({ g }, t, o));
export class Stage {
  constructor(v, g) { this.v = v; this.g = g; this.items = []; }
  add(z, fn) { this.items.push({ z, fn }); }
  sprite(img, p, s, o) { this.add(this.v.depth(p) + (o && o.bias || 0), () => this.v.sprite(this.g, img, p, s, o)); }
  box(x0, y0, z0, x1, y1, z1, col, o) { this.add(this.v.depth([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2]), () => this.v.box(this.g, x0, y0, z0, x1, y1, z1, col, o)); }
  /** A 3D mesh already placed in world coordinates. p = a world point for the
      sort depth (defaults to the mesh centroid); o.bias nudges the sort. */
  mesh(m, p, o) { const c = p || meshCentre(m); this.add(this.v.depth(c) + (o && o.bias || 0), () => drawMesh(this.v, this.g, m)); }
  fn(p, fn) { this.add(this.v.depth(p), fn); }
  flush() { this.items.sort((a, b) => b.z - a.z).forEach((i) => i.fn()); this.items.length = 0; }
}
/** Centroid of a mesh (mean of face centroids) — the sort point for Stage.mesh. */
export const meshCentre = (m) => { let s = [0, 0, 0], n = 0;
  for (const f of m.faces) for (const p of f.p) { s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; n++; }
  return n ? [s[0] / n, s[1] / n, s[2] / n] : [0, 0, 0];
};
/** 3D character from an actor timeline at frame f (same spec as the 2D person:
    { look, seed, poses, faces, walk, env, robot }). The mesh is placed at the
    timeline's position and facing — pass it straight to S.mesh().
    ALTERNATIVE path since v1.15 (characters are 2D by default again); kept
    because the skill is only ever added to, never deleted. */
export const person3d = (f, tl, base = {}, scale = 1) => char3DFromTimeline(tl, f, base, scale);
/** The 2D character, by its plain name (v1.15): person() is the default
    character path again; person2d is the same function, spelled out. */
export const person2d = person;
/** 2D character standing on 3D terrain (v1.15): returns { img, p, s } for
    Stage.sprite(). f = frame, tl = buildActor timeline, base = actorSpec base
    ({ look, seed, tag, ... }), hFn = the ground-height function the terrain
    mesh itself is built from (valleyH / beachH / a constant for flat ground).
    The card's feet land exactly on the ground point; jump lift from the
    timeline is added on top. scale: sprite scale (1 = 2.25 m tall); children
    (look.body 'child') auto-scale to 0.78 unless a scale is given. */
export const personGround = (f, tl, base, hFn, scale) => {
  const s = tl.at(f), p = s.pos;
  const sc = scale ?? ((base.look && base.look.body === 'child') ? 0.78 : 1);
  return { img: person(f, actorSpec(tl, f, base)), p: [p[0], hFn(p[0], p[2]) + 0.03 + (p[1] || 0), p[2]], s: sc };
};
/** 3D prop, placed at world point p with scale s (defaults: ground origin, 1).
    kind = any PROP_KINDS entry; o = prop options (color, seed, t, crack, ...). */
// ---- Static mesh cache (v1.17) ----
// thing3d() used to rebuild every prop mesh from scratch on every frame,
// but most props are STATIC: same kind + same options + same position/scale
// on every frame (terrain, room props, trees...). Animated props (ocean /
// river t, butterfly flap) change their options every frame, so their keys
// change too and they simply never hit the cache — correctness is preserved
// by the key itself, not by a special case.
// The cache returns the SAME Mesh object (no clone): safe because every
// thing3d() caller passes it straight to Stage.mesh(), and drawMesh only
// READS the mesh (it never mutates face points). prop3D() itself is NOT
// cached: its callers may place()/merge() the returned mesh, which mutates
// it in place. Set STICKMAN_NO_MESH_CACHE=1 to disable (benchmarking).
const meshCache = new Map(); // key -> Mesh, insertion order = LRU order
let meshCacheFaces = 0;
const meshCacheStats = { hits: 0, misses: 0, skipped: 0 };
const meshCacheOff = typeof process !== 'undefined' && process.env && process.env.STICKMAN_NO_MESH_CACHE === '1';
const MESH_CACHE_MAX_ENTRIES = 32, MESH_CACHE_MAX_FACES = 200000;
/** Stable content key for a JSON value; null when the value cannot be keyed
    safely (function, undefined, symbol, bigint, non-finite number, Date or
    any non-plain object) — those calls skip the cache and build fresh. */
const stableKey = (v) => {
  if (v === null) return 'null';
  const t = typeof v;
  if (t === 'boolean' || t === 'string') return JSON.stringify(v);
  if (t === 'number') return Number.isFinite(v) ? String(v) : null;
  if (Array.isArray(v)) { const parts = []; for (const x of v) { const k = stableKey(x); if (k === null) return null; parts.push(k); } return '[' + parts.join(',') + ']'; }
  if (t === 'object') {
    const proto = Object.getPrototypeOf(v);
    if (proto !== Object.prototype && proto !== null) return null; // Date, class instance, ...
    const keys = Object.keys(v).sort(), parts = [];
    for (const k of keys) { const kv = stableKey(v[k]); if (kv === null) return null; parts.push(JSON.stringify(k) + ':' + kv); }
    return '{' + parts.join(',') + '}';
  }
  return null;
};
const meshCacheKey = (kind, o, p, s) => {
  const ok = stableKey(o), pk = stableKey(p), sk = stableKey(s);
  if (ok === null || pk === null || sk === null) return null;
  return kind + '\0' + ok + '\0' + pk + '\0' + sk;
};
/** Cache counters (hits / misses / skipped-unsafe) + current size, for tools. */
export const meshCacheStatsRead = () => ({ ...meshCacheStats, entries: meshCache.size, faces: meshCacheFaces });
export const meshCacheClear = () => { meshCache.clear(); meshCacheFaces = 0; meshCacheStats.hits = meshCacheStats.misses = meshCacheStats.skipped = 0; };
export const thing3d = (kind, o = {}, p = [0, 0, 0], s = 1) => {
  if (!meshCacheOff) {
    const key = meshCacheKey(kind, o, p, s);
    if (key !== null) {
      const hit = meshCache.get(key);
      if (hit) { meshCache.delete(key); meshCache.set(key, hit); meshCacheStats.hits++; return hit; } // refresh LRU
      meshCacheStats.misses++;
      const m = prop3D(kind, o); m.place({ p, s });
      meshCache.set(key, m); meshCacheFaces += m.faces.length;
      while ((meshCache.size > MESH_CACHE_MAX_ENTRIES || meshCacheFaces > MESH_CACHE_MAX_FACES) && meshCache.size > 1) {
        const [oldKey, old] = meshCache.entries().next().value; // LRU victim
        meshCache.delete(oldKey); meshCacheFaces -= old.faces.length;
      }
      return m;
    }
    meshCacheStats.skipped++;
  }
  const m = prop3D(kind, o); m.place({ p, s }); return m;
};
/** Sprite of a text/prop card centred (not feet-anchored) at world point c with scale s. */
export const centred = (c, s) => [c[0], c[1] - 0.48 * 2.25 * s, c[2]];
/** Screen overlay: pop-in card (design centre 300,480) centred at cx,cy, width wpx, alive f0..f1. */
export const pop = (g, img, cx, cy, wpx, f, f0, f1, o = {}) => {
  if (f < f0 || f > f1) return; const t = f - f0, sc0 = wpx / 600, a = f > f1 - 6 ? (f1 - f) / 6 : 1, k = t < 10 ? M.back(t / 10, 2.4) : 1 + (o.pulse ?? 0.015) * Math.sin(t * 0.35);
  g.save(); g.globalAlpha = clamp(a); g.translate(cx, cy + (o.dy || 0) * (1 - M.easeOut(t / 10))); g.rotate((o.rot || 0) * Math.PI / 180); g.scale(sc0 * k, sc0 * k); g.drawImage(img, -300, -480, 600, 1000); g.restore();
};
export const flash = (g, f, f0, n = 6) => { const d = f - f0; if (d < 0 || d >= n) return; g.save(); g.globalAlpha = 1 - d / n; g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.restore(); };
export const sparkle = (g, x, y, r, a = 1, col = '#fff6c0') => { g.save(); g.globalAlpha = a; g.fillStyle = col; g.beginPath(); for (let i = 0; i < 8; i++) { const ang = i * Math.PI / 4, rr = i % 2 ? r * 0.28 : r; g.lineTo(x + Math.cos(ang) * rr, y + Math.sin(ang) * rr); } g.closePath(); g.fill(); g.restore(); };
export const puff = (g, x, y, r, a, col = '#f4f4f8') => { g.save(); g.globalAlpha = a; g.fillStyle = col; [[0, 0, 1], [-0.7, 0.2, 0.7], [0.7, 0.15, 0.75], [0.1, -0.6, 0.65]].forEach(([dx, dy, k]) => { g.beginPath(); g.arc(x + dx * r, y + dy * r, r * k, 0, 7); g.fill(); }); g.restore(); };
export const rnd = (seed) => { let a = seed * 9301 + 49297; return () => { a = (a * 9301 + 49297) % 233280; return a / 233280; }; };
export const stars = (g, f, n = 60, seed = 3, ymax = 0.55) => { const r = rnd(seed); g.save(); for (let i = 0; i < n; i++) { const x = r() * W, y = r() * H * ymax, tw = 0.5 + 0.5 * Math.sin(f * 0.08 + i); g.globalAlpha = 0.35 + 0.5 * tw; g.fillStyle = '#fff'; g.fillRect(x, y, 3 + r() * 3, 3 + r() * 3); } g.restore(); };
export const skyGrad = (g, top, bot) => { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, W, H); };
/** Interior room shell: x -5..5, z -4..8, height 3.4. th = colours. */
export const roomShell = (v, g, th) => {
  const X = 5, Z0 = -4, Z1 = 8, Y = 3.4, Q = (a, b, c, d, col, o = { ink: false }) => v.quad(g, a, b, c, d, col, o);
  Q([-X, Y, Z0], [X, Y, Z0], [X, Y, Z1], [-X, Y, Z1], th.ceil); Q([-X, 0, Z1], [X, 0, Z1], [X, 0, Z0], [-X, 0, Z0], th.floor);
  for (let i = -5; i <= 5; i++) v.line(g, [i, 0, Z1], [i, 0, Z0], 3, th.seam); for (let z = Z0; z <= Z1; z += 1.5) v.line(g, [-X, 0, z], [X, 0, z], 2.5, th.seam);
  Q([-X, 0, Z0], [X, 0, Z0], [X, Y, Z0], [-X, Y, Z0], th.wall); Q([-X, 0, Z0], [X, 0, Z0], [X, 1.05, Z0], [-X, 1.05, Z0], th.wain); v.line(g, [-X, 1.05, Z0], [X, 1.05, Z0], 8, th.trim);
  Q([-X, 0, Z1], [-X, 0, Z0], [-X, Y, Z0], [-X, Y, Z1], th.wall2); Q([-X, 0, Z1], [-X, 0, Z0], [-X, 1.05, Z0], [-X, 1.05, Z1], th.wain); v.line(g, [-X, 1.05, Z1], [-X, 1.05, Z0], 8, th.trim);
  Q([X, 0, Z0], [X, 0, Z1], [X, Y, Z1], [X, Y, Z0], th.wall2); Q([X, 0, Z0], [X, 0, Z1], [X, 1.05, Z1], [X, 1.05, Z0], th.wain); v.line(g, [X, 1.05, Z0], [X, 1.05, Z1], 8, th.trim);
  // window on the back wall
  const wz = Z0 + 0.03, wx0 = -2.7, wx1 = -0.9, wy0 = 1.3, wy1 = 2.8;
  v.quad(g, [wx0 - 0.12, wy0 - 0.12, wz], [wx1 + 0.12, wy0 - 0.12, wz], [wx1 + 0.12, wy1 + 0.12, wz], [wx0 - 0.12, wy1 + 0.12, wz], th.frame, { lw: 5 });
  v.quad(g, [wx0, wy0, wz + 0.01], [wx1, wy0, wz + 0.01], [wx1, wy1, wz + 0.01], [wx0, wy1, wz + 0.01], th.sky, { lw: 3 });
  v.line(g, [(wx0 + wx1) / 2, wy0, wz + 0.02], [(wx0 + wx1) / 2, wy1, wz + 0.02], 7, th.frame); v.line(g, [wx0, (wy0 + wy1) / 2, wz + 0.02], [wx1, (wy0 + wy1) / 2, wz + 0.02], 7, th.frame);
  v.quad(g, [wx0 - 0.45, wy0 - 0.3, wz + 0.04], [wx0 - 0.05, wy0 - 0.3, wz + 0.04], [wx0 - 0.05, wy1 + 0.25, wz + 0.04], [wx0 - 0.45, wy1 + 0.25, wz + 0.04], th.curtain, { lw: 4 });
  v.quad(g, [wx1 + 0.05, wy0 - 0.3, wz + 0.04], [wx1 + 0.45, wy0 - 0.3, wz + 0.04], [wx1 + 0.45, wy1 + 0.25, wz + 0.04], [wx1 + 0.05, wy1 + 0.25, wz + 0.04], th.curtain, { lw: 4 });
  // framed pictures on the right wall + back wall
  [[1.6, 1.9, 0.9, 0.7], [3.3, 2.0, 0.7, 0.9]].forEach(([x, y, w, h], i) => { v.quad(g, [x, y, Z0 + 0.03], [x + w, y, Z0 + 0.03], [x + w, y + h, Z0 + 0.03], [x, y + h, Z0 + 0.03], th.frame, { lw: 4 }); v.quad(g, [x + 0.08, y + 0.08, Z0 + 0.04], [x + w - 0.08, y + 0.08, Z0 + 0.04], [x + w - 0.08, y + h - 0.08, Z0 + 0.04], [x + 0.08, y + h - 0.08, Z0 + 0.04], i ? th.pic2 : th.pic, { lw: 2 }); });
  return { wz, wx: (wx0 + wx1) / 2, wy: (wy0 + wy1) / 2 };
};
export const table = (S, x, z, th, w = 1.7, d = 0.9) => { S.box(x - w / 2, 0.72, z - d / 2, x + w / 2, 0.8, z + d / 2, th.tableTop); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => S.box(x + a * (w / 2 - 0.1) - 0.05, 0, z + b * (d / 2 - 0.1) - 0.05, x + a * (w / 2 - 0.1) + 0.05, 0.72, z + b * (d / 2 - 0.1) + 0.05, th.tableLeg)); };
export const TH = {
  dusk: { ceil: '#cfa98a', floor: '#b07a4a', seam: '#8a5a32', wall: '#e8c08a', wall2: '#d8ac78', wain: '#a86a3a', trim: '#6a3e22', frame: '#6a3e22', sky: '#ff9a52', curtain: '#b84a4a', pic: '#7ab0c8', pic2: '#c8a070', tableTop: '#9a6234', tableLeg: '#6a3e22' },
  night: { ceil: '#4a4a66', floor: '#5a4040', seam: '#3a2a2e', wall: '#6a6a92', wall2: '#585882', wain: '#4a3a52', trim: '#2a2236', frame: '#2a2236', sky: '#0c1236', curtain: '#5a2a3a', pic: '#46607a', pic2: '#6a5a4a', tableTop: '#6a4a30', tableLeg: '#3a2a20' },
  bright: { ceil: '#f2e6cc', floor: '#c8904e', seam: '#9a6a36', wall: '#f6dca0', wall2: '#ecc888', wain: '#b87a42', trim: '#7a4a28', frame: '#7a4a28', sky: '#9ad8f2', curtain: '#e0705a', pic: '#7ab8d8', pic2: '#d8aa70', tableTop: '#b27a44', tableLeg: '#7a4a28' },
};
/** Prop card with a front/back view (o.view): cached 600x1000 card. */
export const thingV = (kind, o = {}) => cached('tv' + kind + JSON.stringify(o), 600, 1000, (g) => drawThingView({ g }, kind, { anchor: 'ground', ...o }));

// ---- VS explainer layout helpers (v2, Mode B) — ADDITIVE ONLY, nothing above changed ----
// Spec: VS-EXPLAINER-NOTES.md (prinsip Ade + 7 aturan layout) + V2-PLAN item 6
// (area aman dari referensi Arifin: x 100..980, y 220..1500; pita teks
// y 1250..1420; dagu karakter <= 1235). Mode B: kamera DIAM per beat, pindah
// antar-beat lewat CUT. Mode fokus = satu pihak layar penuh (tidak ada sisi
// lain di layar, jadi aturan redup/sisi-kosong tidak berlaku). Mode split
// HANYA saat membandingkan.
/** Safe area (screen px, 1080x1920). */
export const VS_SAFE = { x0: 100, x1: 980, y0: 220, y1: 1500, textY0: 1250, textY1: 1420, chinMax: 1235 };
/** Inactive-side brightness in split mode (aturan 7): ~0.45. */
export const VS_DIM = 0.45;
/** Standard Mode B cameras (diukur dari still demo vs_demo): focus = satu
 *  karakter utuh, kepala bersih dari panel judul, kaki di atas pita subtitle;
 *  split = dua karakter skala 0.8 di dalam margin aman. */
export const VS_CAM = {
  focus: { pos: [0, 1.3, 5.3], look: [0, 1.1, 0], fov: 40, roll: 0, shift: 190 },
  split: { pos: [0, 1.3, 8.5], look: [0, 1.1, 0], fov: 40, roll: 0, shift: 190 },
};
/** Split-screen layout (Mode B). o: { active: 'left'|'right'|'both',
 *  dividerX?, leftX?, rightX?, scale? }.
 *  Satu state activeSide per beat mengatur terang/redup otomatis (aturan 7).
 *  Satu sistem geometri (aturan 6): divider = garis dunia x = 0; ground()
 *  membelah lantai di x = 0 yang SAMA, jadi divider dan garis lantai tidak
 *  bisa bergeser satu sama lain. */
export const vsSplit = (o = {}) => {
  const dividerX = o.dividerX ?? W / 2, active = o.active ?? 'both';
  const inactive = active === 'left' ? 'right' : active === 'right' ? 'left' : null;
  return {
    mode: 'split', dividerX, active, inactive,
    leftX: o.leftX ?? -0.8, rightX: o.rightX ?? 0.8, scale: o.scale ?? 0.9,
    /** Langit split: dua gradasi vertikal, kiri/kanan dividerX. Panggil sebelum ground. */
    sky(g, l, r) {
      const gl = g.createLinearGradient(0, 0, 0, H); gl.addColorStop(0, l[0]); gl.addColorStop(1, l[1]);
      g.fillStyle = gl; g.fillRect(0, 0, dividerX, H);
      const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, r[0]); gr.addColorStop(1, r[1]);
      g.fillStyle = gr; g.fillRect(dividerX, 0, W - dividerX, H);
    },
    /** Lantai split: dua quad yang berbagi jahitan x = 0 — garis yang sama
     *  dengan divider. z0 = tepi depan, z1 = tepi belakang. */
    ground(v, g, lCol, rCol, z0 = 10, z1 = -10) {
      v.quad(g, [-10, 0, z0], [0, 0, z0], [0, 0, z1], [-10, 0, z1], lCol, { ink: false });
      v.quad(g, [0, 0, z0], [10, 0, z0], [10, 0, z1], [0, 0, z1], rCol, { ink: false });
    },
    /** Divider DI BELAKANG karakter (aturan 3): panggil setelah ground,
     *  SEBELUM Stage.flush() — sprite karakter digambar di atasnya, jadi
     *  garis tidak pernah membelah wajah/badan. Strip screen-space setinggi
     *  layar penuh di dividerX; garis lantai (ground seam dunia x = 0)
     *  terproyeksi tepat di x yang sama, jadi keduanya satu sistem (aturan 6). */
    divider(g, o2 = {}) { const w = o2.w ?? 10; g.save(); g.fillStyle = o2.col ?? '#ffffff'; g.fillRect(dividerX - w / 2, 0, w, H); g.restore(); },
    /** Redup sisi non-aktif (aturan 7): panggil SETELAH Stage.flush().
     *  Overlay gelap (terang ~0.45) + composite 'saturation' yang menguras
     *  warna; strip 16 px di sekitar divider dibiarkan supaya divider
     *  tetap tajam. Kalau canvas tidak mendukung 'saturation', overlay
     *  gelap saja yang jalan (redup tetap benar). */
    dim(g) {
      if (!inactive) return;
      const x0 = inactive === 'left' ? 0 : dividerX + 8, x1 = inactive === 'left' ? dividerX - 8 : W;
      g.save(); g.fillStyle = 'rgba(12,12,28,0.55)'; g.fillRect(x0, 0, x1 - x0, H); g.restore();
      try { g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.fillRect(x0, 0, x1 - x0, H); g.restore(); } catch (e) { /* no saturation blend: dark overlay alone still dims */ }
    },
    /** Hiasan idle sisi non-aktif (aturan 5): bentuk pudar yang bergerak
     *  pelan supaya sisi itu tidak terbaca kosong saat karakternya keluar.
     *  side 'left' = pagi (burung + sinar), 'right' = malam (bintang). */
    idle(g, f, side) {
      g.save(); g.globalAlpha = 0.3;
      if (side === 'left') {
        g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.lineCap = 'round';
        const bx = 150 + Math.sin(f * 0.02) * 14, by = 700 + Math.sin(f * 0.013) * 10;
        [[0, 0], [70, 46], [150, -20]].forEach(([dx, dy]) => { g.beginPath(); g.moveTo(bx + dx - 16, by + dy); g.quadraticCurveTo(bx + dx, by + dy - 16, bx + dx + 16, by + dy); g.stroke(); });
        g.fillStyle = '#ffd23a'; g.beginPath(); g.arc(120, 300, 46, 0, 7); g.fill();
      } else {
        g.fillStyle = '#ffffff';
        [[880, 320], [980, 520], [840, 640], [960, 820], [900, 1020]].forEach(([sx, sy], i) => {
          const tw = 0.6 + 0.4 * Math.sin(f * 0.05 + i * 1.7), r = 9 * tw;
          g.beginPath(); g.moveTo(sx, sy - r * 2); g.lineTo(sx + r * 0.45, sy - r * 0.45); g.lineTo(sx + r * 2, sy); g.lineTo(sx + r * 0.45, sy + r * 0.45); g.lineTo(sx, sy + r * 2); g.lineTo(sx - r * 0.45, sy + r * 0.45); g.lineTo(sx - r * 2, sy); g.lineTo(sx - r * 0.45, sy - r * 0.45); g.closePath(); g.fill();
        });
      }
      g.restore();
    },
  };
};
/** Focus layout (Mode B): satu pihak layar penuh, kamera diam, karakter di
 *  tengah frame. Tidak ada sisi lain di layar, jadi tidak ada redup dan
 *  tidak ada sisi kosong. o: { side: 'left'|'right' }. */
export const vsFocus = (o = {}) => ({ mode: 'focus', side: o.side ?? 'left' });

