// VS explainer components (v2, Mode B) — screen-space drawing on the
// 1080x1920 frame canvas, called from the story AFTER Stage.flush() (like
// drawHud). Implements the v1.19 spec (VS-EXPLAINER-NOTES.md):
//   meter/baterai, stamp, slider — plus the safe-zone rules from V2-PLAN
//   item 6 (Arifin): area aman x 100..980, y 220..1500; pita teks
//   y 1250..1420; dagu karakter <= 1235. Nothing here touches the 3D world;
//   the layout helpers (vsSplit / vsFocus) live in fallback/kit.mjs.
import { clamp, M } from './motion.js';

export const VS_SAFE = { x0: 100, x1: 980, y0: 220, y1: 1500, textY0: 1250, textY1: 1420, chinMax: 1235 };
const FONT = '"Poppins", "Montserrat", "Segoe UI", "Arial Black", "Helvetica Neue", Arial, sans-serif';
const INK = '#17121a';

/** Outlined label text (white fill, ink stroke) — readable on any background. */
const vsText = (g, text, x, y, size, fill = '#ffffff', align = 'center') => {
  g.save(); g.font = `900 ${size}px ${FONT}`; g.textAlign = align; g.textBaseline = 'middle';
  g.lineJoin = 'round'; g.lineWidth = Math.max(4, size * 0.14); g.strokeStyle = INK;
  g.strokeText(text, x, y); g.fillStyle = fill; g.fillText(text, x, y); g.restore();
};

/** Meter / battery colour: hijau >= 60, kuning 30-59, merah < 30. */
export const vsMeterColor = (level) => (level >= 60 ? '#58b848' : level >= 30 ? '#f2c230' : '#e84a4a');

/** Meter / baterai — reusable. o: { x, y, w, h, level (0-100), label,
 *  color? }. Label kecil di bawah badan meter. Posisikan SELALU di atas
 *  kepala dengan jarak aman, atau di bawah karakter — JANGAN setinggi wajah
 *  (VS-EXPLAINER-NOTES.md aturan 2: kalau meter tampil, karakter digeser
 *  ke bawah). */
export const drawVsMeter = (g, o = {}) => {
  const x = o.x ?? 240, y = o.y ?? 480, w = o.w ?? 600, h = o.h ?? 72;
  const level = clamp(o.level ?? 50, 0, 100), col = o.color || vsMeterColor(level);
  g.save();
  g.beginPath(); g.roundRect(x, y, w, h, 18);
  g.fillStyle = 'rgba(10,10,30,.85)'; g.fill();
  g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  // terminal nub (ujung baterai, kanan)
  g.beginPath(); g.roundRect(x + w + 2, y + h * 0.28, 22, h * 0.44, 8);
  g.fillStyle = INK; g.fill();
  // fill
  const fw = Math.max(0, (w - 24) * level / 100);
  if (fw > 4) { g.beginPath(); g.roundRect(x + 12, y + 12, fw, h - 24, 10); g.fillStyle = col; g.fill(); }
  // angka level di tengah badan meter (putih + outline, terbaca di atas isi maupun kosong)
  vsText(g, Math.round(level) + '%', x + w / 2, y + h / 2 + 2, 44);
  // label kecil di bawah
  if (o.label) vsText(g, o.label, x + w / 2, y + h + 36, 38, '#ffd23a');
  g.restore();
};

/** Stamp — teks stempel miring yang menimpa judul (contoh: "BUKAN ITU!").
 *  o: { text, x, y, size, rot (derajat, default -10), color, f, f0 }.
 *  Animasi: masuk cepat (pop back-ease ~9 frame) + goyang kecil yang
 *  meluruh, lalu menetap. Sebelum f0 tidak digambar sama sekali. */
export const drawVsStamp = (g, o = {}) => {
  const f = o.f ?? 0, f0 = o.f0 ?? 0, t = f - f0;
  if (t < 0) return;
  const text = o.text || 'BUKAN ITU!', x = o.x ?? 540, y = o.y ?? 290;
  const size = o.size || 120, col = o.color || '#d81e2a';
  const k = t < 9 ? M.back(t / 9, 2.6) : 1;                    // pop-in cepat
  const wob = t < 30 ? Math.sin(t * 0.9) * 3 * (1 - t / 30) : 0; // goyang lalu menetap
  g.save(); g.translate(x, y); g.rotate(((o.rot ?? -10) + wob) * Math.PI / 180); g.scale(k, k);
  g.font = `900 ${size}px ${FONT}`;
  const tw = g.measureText(text).width, padX = 46, padY = 26, bw = tw + padX * 2, bh = size + padY * 2;
  g.globalAlpha = 0.92;
  g.beginPath(); g.roundRect(-bw / 2, -bh / 2, bw, bh, 14);
  g.fillStyle = 'rgba(255,255,255,.92)'; g.fill();
  g.lineWidth = 10; g.strokeStyle = col; g.stroke();
  g.beginPath(); g.roundRect(-bw / 2 + 12, -bh / 2 + 12, bw - 24, bh - 24, 8);
  g.lineWidth = 4; g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col;
  g.fillText(text, 0, 4);
  g.restore();
};

/** Slider dua ujung dengan penanda tengah. o: { x, x1, y, pos (0-1),
 *  left, right, center, avoid? }.
 *  ATURAN PALING PENTING (cacat EPS 35 #1): slider TIDAK PERNAH setinggi
 *  wajah. Posisi default DI BAWAH karakter (y ~1620, di bawah kaki) atau
 *  di atas kepala dengan jarak aman. Kalau caller mengisi avoid {top,
 *  bottom} = zona wajah, slider yang jatuh di zona itu otomatis didorong
 *  ke bawah zona wajah. */
export const drawVsSlider = (g, o = {}) => {
  let y = o.y ?? 1620;
  if (o.avoid && y > o.avoid.top - 70 && y < o.avoid.bottom + 70) y = o.avoid.bottom + 90;
  const x0 = o.x ?? 140, x1 = o.x1 ?? 940, pos = clamp(o.pos ?? 0.5, 0, 1);
  const mx = x0 + (x1 - x0) * pos;
  g.save();
  // rel
  g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y);
  g.lineWidth = 14; g.strokeStyle = INK; g.lineCap = 'round'; g.stroke();
  g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y);
  g.lineWidth = 8; g.strokeStyle = '#ffffff'; g.stroke();
  // ujung-ujung (titik)
  [x0, x1].forEach((ex) => { g.beginPath(); g.arc(ex, y, 16, 0, 7); g.fillStyle = '#ffd23a'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); });
  // label ujung (di ATAS rel, kecil, tidak menutupi apa pun)
  if (o.left) vsText(g, o.left, x0, y - 56, 42, '#ffffff', 'left');
  if (o.right) vsText(g, o.right, x1, y - 56, 42, '#ffffff', 'right');
  // penanda tengah (lingkaran emas + label di bawah rel)
  g.beginPath(); g.arc(mx, y, 34, 0, 7); g.fillStyle = '#ffd23a'; g.fill();
  g.lineWidth = 7; g.strokeStyle = INK; g.stroke();
  g.beginPath(); g.arc(mx, y, 12, 0, 7); g.fillStyle = INK; g.fill();
  if (o.center) vsText(g, o.center, mx, y + 62, 40, '#ffd23a');
  g.restore();
  return { y, markerX: mx };
};
