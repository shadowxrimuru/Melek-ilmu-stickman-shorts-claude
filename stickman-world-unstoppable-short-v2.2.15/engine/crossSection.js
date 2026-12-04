// Screen-space soil cross-section composer (v1.9).
//
// The example video's signature shot: one frame shows the sky AND the soil
// below the ground line, so cause (roots) and effect (growth) are visible
// together. This module draws that frame in screen space (1080x1920), like
// motion graphics — it does not use the 3D View. The dynamic pieces
// (seedChar, root, rockCrack, trees) are ILL cards drawn on top with
// drawCard(). See references/cross-section.md for the full recipe.
//
// Usage:
//   import { cutaway, drawCard } from '../../engine/crossSection.js';
//   import { thing } from '../../fallback/kit.mjs';
//   const cut = cutaway(g, f, { surfaceY: 800, scratch });
//   drawCard(g, thing('seedChar', { mood: 'sad', arms: true }),
//     { cx: cut.b.x, yBottom: cut.b.y, w: 300, defW: 320, defH: 340 });
//   drawCard(g, thing('root', { t: 0.8, glow: 0.5 }),
//     { anchor: 'top', cx: cut.b.x, yTop: cut.surfaceY + 10, w: 300, defW: 360, defH: 600 });

export const CUT_W = 1080, CUT_H = 1920;

const rng = (seed) => { let a = (seed >>> 0) || 1; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

/** Full-frame cutaway. o: { surfaceY (default 800), sky: [top, bottom],
 *  ax/bx (seed-spot x, default 300/780), dark (0..1, dim the soil — the
 *  struggle beat), hole: {x, y, r} (light hole inside the dim), scratch
 *  (canvas for the dim; without it the hole is skipped) }.
 *  Returns { surfaceY, a: {x, y}, b: {x, y} } — the two seed spots on the
 *  ground line (a = good soil, left; b = rocks, right). Layers are sized
 *  from the space below the ground line, so any surfaceY fills the frame. */
export const cutaway = (g, f, o = {}) => {
  const surfaceY = o.surfaceY ?? 800, sky = o.sky || ['#9ad8f2', '#d8f0fa'], rem = CUT_H - surfaceY;
  const gr = g.createLinearGradient(0, 0, 0, surfaceY);
  gr.addColorStop(0, sky[0]); gr.addColorStop(1, sky[1]);
  g.save(); g.fillStyle = gr; g.fillRect(0, 0, CUT_W, surfaceY); g.restore();
  // distant hill band hugging the ground line
  g.save(); g.fillStyle = '#7da05a'; g.beginPath();
  g.moveTo(0, surfaceY); g.quadraticCurveTo(270, surfaceY - 70, 540, surfaceY - 18);
  g.quadraticCurveTo(810, surfaceY - 60, 1080, surfaceY - 10); g.lineTo(1080, surfaceY); g.closePath(); g.fill(); g.restore();
  // soil layers: topsoil, subsoil, rock band, sandy bottom
  const layers = [
    [0, 0.28, '#6a4a2a'], [0.28, 0.32, '#8a6a42'], [0.60, 0.18, '#7a7f88'], [0.78, 0.22, '#9a7a52'],
  ];
  layers.forEach(([y0, h, col]) => { g.save(); g.fillStyle = col; g.fillRect(0, surfaceY + rem * y0, CUT_W, rem * h + 1); g.restore(); });
  // speckles + stones (fixed seed, so they never crawl between frames)
  const r = rng(41);
  g.save();
  for (let i = 0; i < 110; i++) { const x = r() * CUT_W, y = surfaceY + 16 + r() * (rem - 32); g.fillStyle = r() > 0.5 ? 'rgba(0,0,0,.18)' : 'rgba(255,255,255,.12)'; g.beginPath(); g.arc(x, y, 2 + r() * 4, 0, 7); g.fill(); }
  for (let i = 0; i < 16; i++) { const x = r() * CUT_W, y = surfaceY + rem * 0.30 + r() * rem * 0.45; g.fillStyle = '#9aa0a8'; g.beginPath(); g.ellipse(x, y, 14 + r() * 22, 10 + r() * 12, r() * 3, 0, 7); g.fill(); }
  g.restore();
  // water pocket in the rock band (the roots are reaching for this —
  // water trapped in the cracks, like in the example video)
  const wy = surfaceY + rem * 0.66;
  g.save(); g.fillStyle = '#7ab8d8'; g.beginPath(); g.ellipse(540, wy + 60, 420, 62, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(420, wy + 42, 180, 12, 0, 0, 7); g.fill(); g.restore();
  // ground line + grass tufts
  g.save(); g.lineWidth = 10; g.strokeStyle = '#3a2a18'; g.beginPath(); g.moveTo(0, surfaceY); g.lineTo(CUT_W, surfaceY); g.stroke(); g.restore();
  g.save(); g.strokeStyle = '#4f8a32'; g.lineWidth = 5; g.lineCap = 'round';
  for (let x = 30; x < CUT_W; x += 90) { g.beginPath(); g.moveTo(x, surfaceY); g.lineTo(x - 8, surfaceY - 26); g.stroke(); g.beginPath(); g.moveTo(x + 14, surfaceY); g.lineTo(x + 22, surfaceY - 30); g.stroke(); }
  g.restore();
  // optional dim over the soil, with a light hole (the struggle beat)
  if (o.dark) {
    if (o.scratch) {
      const sg = o.scratch.getContext('2d');
      sg.clearRect(0, 0, CUT_W, CUT_H);
      sg.globalCompositeOperation = 'source-over'; sg.globalAlpha = o.dark; sg.fillStyle = '#05070f';
      sg.fillRect(0, surfaceY, CUT_W, CUT_H - surfaceY);
      if (o.hole) {
        sg.globalAlpha = 1; sg.globalCompositeOperation = 'destination-out';
        const hg = sg.createRadialGradient(o.hole.x, o.hole.y, 0, o.hole.x, o.hole.y, o.hole.r);
        hg.addColorStop(0, 'rgba(0,0,0,1)'); hg.addColorStop(0.7, 'rgba(0,0,0,0.7)'); hg.addColorStop(1, 'rgba(0,0,0,0)');
        sg.fillStyle = hg; sg.beginPath(); sg.arc(o.hole.x, o.hole.y, o.hole.r, 0, 7); sg.fill();
      }
      g.drawImage(o.scratch, 0, 0);
    } else {
      g.save(); g.globalAlpha = o.dark; g.fillStyle = '#05070f'; g.fillRect(0, surfaceY, CUT_W, CUT_H - surfaceY); g.restore();
    }
  }
  return { surfaceY, a: { x: o.ax ?? 300, y: surfaceY + 30 }, b: { x: o.bx ?? 780, y: surfaceY + 30 } };
};

/** Draw a cached 600x1000 ILL/person card in screen space.
 *  o: { cx, yBottom (anchor 'bottom', default) or yTop (anchor 'top'),
 *  w (item width in screen px), defW, defH (the item's design size, from
 *  its ILL entry), rot (deg, around the anchor point), alpha }.
 *  The card math mirrors drawThing (fitW 520, fitH 620, anchor 'ground'):
 *  the item's bottom sits at card y 960 and its centre at card x 300, so
 *  the anchor lands exactly on the item's edge. Rotation is around the
 *  anchor point — a tree with anchor 'bottom' falls by rotating around its
 *  base. */
export const drawCard = (g, img, o = {}) => {
  const k = Math.min(520 / o.defW, 620 / o.defH), s = o.w / (o.defW * k);
  const topY = 960 - o.defH * k, anchorY = o.anchor === 'top' ? topY : 960;
  g.save(); g.globalAlpha = o.alpha ?? 1;
  g.translate(o.cx, o.anchor === 'top' ? o.yTop : o.yBottom);
  if (o.rot) g.rotate((o.rot * Math.PI) / 180);
  g.drawImage(img, -300 * s, -anchorY * s, 600 * s, 1000 * s);
  g.restore();
};
