// V3.1 title HUD (screen-space, 1080x1920): top pill "EPS n · short title", big headline panel, chips, onomatopoeia, optional watermark.
// The watermark is NEVER part of the skill: it is a per-video setting that the person gives while the video is being made (cfg.watermark).
// Keep the story camera's lens shift (View.shift / cam.shift ~ 190 px) so the action sits below the headline panel (y > ~470).
const HUD_FONT = '"Poppins", "Montserrat", "Segoe UI", "Arial Black", "Helvetica Neue", Arial, sans-serif';
const hz = { clamp: (x) => Math.max(0, Math.min(1, x)), back: (t, s = 1.8) => 1 + (s + 1) * (t - 1) ** 3 + s * (t - 1) ** 2, out: (t) => 1 - (1 - t) ** 3 };
const fit = (g, text, weight, size, maxW) => { g.font = `${weight} ${size}px ${HUD_FONT}`; const w = g.measureText(text).width; return w > maxW ? size * maxW / w : size; };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
/** cfg: { ep, title, pillIn=0, headlines:[{a,b,lines:[..],colors?}], chips:[{a,b,text,x?,y?}], words:[{a,b,text,x,y,rot?,size?}], watermark:{text,opacity?}|null,
 *        colors:{navy,gold,yellow,white} } */
export const drawHud = (g, f, cfg) => {
  const C = { navy: '#12236b', gold: '#f6b800', yellow: '#ffd23a', white: '#ffffff', ink: '#17121a', ...(cfg.colors || {}) }, W = 1080;
  g.save(); g.textAlign = 'center'; g.textBaseline = 'middle';
  if (cfg.title !== undefined && f >= (cfg.pillIn || 0)) {
    const t = hz.clamp((f - (cfg.pillIn || 0)) / 14), y = 64 - (1 - hz.back(t, 1.4)) * 130, label = `EPS ${cfg.ep} · ${String(cfg.title).toUpperCase()}`;
    g.save(); g.shadowColor = 'rgba(0,0,0,.18)'; g.shadowBlur = 14; g.shadowOffsetY = 4; rr(g, 60, y, 960, 56, 28); g.fillStyle = 'rgba(255,255,255,.95)'; g.fill(); g.restore();
    const fs = fit(g, label, 800, 34, 900); g.font = `800 ${fs}px ${HUD_FONT}`; g.fillStyle = C.ink; g.fillText(label, W / 2, y + 30);
  }
  const H = (cfg.headlines || []).find((h) => f >= h.a && f <= h.b);
  if (H) {
    const t = hz.clamp((f - H.a) / 12), out = hz.clamp((f - (H.b - 6)) / 6), k = hz.back(t, 1.5), cols = H.colors || [C.white, C.yellow, C.white, C.yellow], n = H.lines.length, y0 = 146 - out * 40;
    g.save(); g.globalAlpha = 1 - out; g.translate(W / 2, y0 + 145); g.scale(0.55 + 0.45 * k, 0.55 + 0.45 * k); g.translate(-W / 2, -(y0 + 145));
    g.shadowColor = 'rgba(0,0,0,.25)'; g.shadowBlur = 20; g.shadowOffsetY = 8; rr(g, 86, y0, 908, 290, 38); g.fillStyle = C.navy; g.fill(); g.shadowColor = 'transparent'; g.lineWidth = 9; g.strokeStyle = C.gold; g.stroke();
    const base = n > 2 ? 86 : 122, sz = Math.min(...H.lines.map((l) => fit(g, l, 900, base, 820))), lh = sz * 1.02, top = y0 + 145 - ((n - 1) * lh) / 2;
    H.lines.forEach((l, i) => { g.font = `900 ${sz}px ${HUD_FONT}`; g.fillStyle = cols[i % cols.length]; g.fillText(l, W / 2, top + i * lh + 4); });
    g.restore();
  }
  (cfg.chips || []).forEach((c) => { if (f < c.a || f > c.b) return; const t = hz.clamp((f - c.a) / 10), k = hz.back(t, 2.2), fs = 46; g.save(); g.font = `900 ${fs}px ${HUD_FONT}`; const w = g.measureText(c.text).width + 56, x = c.x ?? 132, y = c.y ?? 560; g.translate(x + w / 2, y + 34); g.scale(k, k); rr(g, -w / 2, -34, w, 68, 22); g.fillStyle = C.yellow; g.fill(); g.lineWidth = 6; g.strokeStyle = C.ink; g.stroke(); g.fillStyle = C.ink; g.fillText(c.text, 0, 3); g.restore(); });
  (cfg.words || []).forEach((w) => { if (f < w.a || f > w.b) return; const t = hz.clamp((f - w.a) / 8), k = hz.back(t, 2.6), sz = w.size || 110; g.save(); g.translate(w.x, w.y + Math.sin(f * 0.4) * 4); g.rotate(((w.rot || 0) + Math.sin(f * 0.5) * 2) * Math.PI / 180); g.scale(k, k); g.font = `900 ${sz}px ${HUD_FONT}`; g.lineJoin = 'round'; g.lineWidth = sz * 0.16; g.strokeStyle = C.ink; g.strokeText(w.text, 0, 0); g.fillStyle = w.color || C.white; g.fillText(w.text, 0, 0); g.restore(); });
  if (cfg.watermark && cfg.watermark.text) { g.save(); g.font = `800 44px ${HUD_FONT}`; g.globalAlpha = cfg.watermark.opacity ?? 0.9; g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 6; g.shadowOffsetY = 2; g.fillStyle = '#fff'; g.fillText(cfg.watermark.text, W / 2, cfg.watermark.y ?? 1842); g.restore(); }
  g.restore();
};
