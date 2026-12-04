// Genre pack (v1.6): cinematic atmosphere presets for the stickman short skill.
//
// A genre is a LOOK (grade + fog + vignette + grain + letterbox) + a TITLE
// style + a HUD palette + an AUDIO direction (audio_engine.py parameters) +
// a STORY shape. Everything draws on the 2D context AFTER the scene and
// BEFORE drawHud() — the same slot motion graphics uses.
//
// The fallback renderer has no shader grade, so the look is built from canvas
// primitives that exist in the fallback path: colour washes ('source-over',
// 'multiply', 'screen'), a filter pass through a scratch canvas (ctx.filter
// works in @napi-rs/canvas), drifting fog bands, a radial vignette,
// deterministic grain, letterbox bars, a darkness layer with light holes and
// lightning (flash + bolt). Each preset also carries grade3d { sat, gain,
// lift } — the same numbers for the three.js path in engine/main.js (the
// inkU uniforms), so a story keeps its look in both renderers.
//
// Usage (fallback story):
//   import { applyGenre, titleOpts, hudColors } from '../../engine/genres.js';
//   import { createCanvas } from '@napi-rs/canvas';
//   const scratch = createCanvas(1080, 1920);   // one per story, reused
//   // ... draw sky, room, actors, S.flush() ...
//   applyGenre(g, f, 'horror', { scratch, lightning: [{ f: 90, n: 8 }], holes: [[540, 1150, 340]] });
//   drawHud(g, f, HUD);
// The scratch canvas is supplied by the story because genres.js must stay
// free of environment-specific imports (it runs in Node and in the browser).
// Without a scratch canvas the filter grade is skipped; every other layer
// still applies.
import { clamp01 } from './anim.js';

export const W = 1080, H = 1920; // matches fallback/r3d.mjs

const hexA = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`; };
const grng = (seed) => { let a = seed >>> 0 || 1; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// ---------------------------------------------------------------- presets
// grade fields:
//   wash / multiply / screen: { color, alpha } overlays (source-over / multiply / screen)
//   filter: CSS filter string for the scratch-canvas grade pass
//   grade3d: { sat, gain, lift } for engine/main.js inkU (three.js path)
//   vignette: { strength 0..1, color } — radial darkening of the frame edges
//   fog: null | { color, alpha, bands, speed, y0, y1 } — drifting bands
//   grain: { amount 0..1 } — deterministic speckles, seeded per frame
//   letterbox: null | { bar } — black bars top/bottom, px
//   darkness: null | { color, alpha } — global dim; holes (o.holes) stay lit
//   lightning: null | { color } — bolt+flash colour; strikes come from the story (o.lightning)
//   rain: null | { color, alpha, drops, speed, slant } — rain streaks (only storm); o.rain overrides
//   title: { style, color } — drawText style for the genre title card
//   hud: { navy, gold, yellow } — drawHud cfg.colors override
//   audio: { style, sfx, moods, cues } — audio_engine.py: --style <style>
//     --sfx <sfx>; moods are moods.json mood names; cues are SFX types + when
//   story: { beats, pacing, twist, length } — shape of an episode in this genre
export const GENRES = {
  cinematic: {
    id: 'cinematic', name: 'Film / Sinematik', tagline: 'Seperti film: hangat, luas, tenang.',
    useWhen: 'Cerita perjalanan, kenangan, atau momen besar yang butuh rasa film.',
    sky: ['#ff9a52', '#ffe0a0'], theme: 'dusk',
    wash: { color: '#ffb060', alpha: 0.10 }, multiply: null, screen: null,
    filter: 'saturate(1.15) brightness(1.02) contrast(1.05)',
    grade3d: { sat: 1.15, gain: '#ffd9a0', lift: '#0a0600' },
    vignette: { strength: 0.35, color: '#000000' },
    fog: { color: '#ffd9a0', alpha: 0.10, bands: 3, speed: 5, y0: 900, y1: 1500 },
    grain: { amount: 0.15 }, letterbox: { bar: 130 }, darkness: null, lightning: null,
    title: { style: 'title', color: '#ffd23a' },
    hud: { navy: '#0c1236', gold: '#f6b800', yellow: '#ffe9a0' },
    audio: { style: 'synth_pop', sfx: 'classic', moods: ['reveal', 'epic', 'calm'], cues: [{ type: 'whoosh', at: 'scene change' }, { type: 'chime', at: 'title card' }, { type: 'sting', at: 'the twist' }] },
    story: { beats: ['Cold open: satu gambar tenang tanpa penjelasan', 'Kartu judul', 'Perjalanan dimulai', 'Satu kebaikan atau pilihan kecil', 'Twist: yang dicari bukan yang dibutuhkan', 'Penutup tenang, satu gambar terakhir'], pacing: 'Lambat; tahan tiap shot 3-6 detik, biarkan gambar bicara.', twist: 'Di 70% cerita, setelah perjalanan.', length: '60-180 detik' },
    seed: 11,
  },
  horror: {
    id: 'horror', name: 'Horor', tagline: 'Dingin, gelap, sepi — lalu kilat.',
    useWhen: 'Cerita menakutkan, misteri, atau malam yang tidak beres.',
    sky: ['#0c1236', '#1a2440'], theme: 'night',
    wash: { color: '#4a6a9a', alpha: 0.18 }, multiply: { color: '#1a2440', alpha: 0.25 }, screen: null,
    filter: 'saturate(0.55) brightness(0.88) contrast(1.12)',
    grade3d: { sat: 0.7, gain: '#c8d8ff', lift: '#05070f' },
    vignette: { strength: 0.6, color: '#000000' },
    fog: { color: '#c8d0e0', alpha: 0.22, bands: 5, speed: 7, y0: 700, y1: 1600 },
    grain: { amount: 0.5 }, letterbox: null, darkness: { color: '#05070f', alpha: 0.45 }, lightning: { color: '#dfe8ff' },
    title: { style: 'neon', color: '#ff3a3a' },
    hud: { navy: '#120a1a', gold: '#c83030', yellow: '#ff5040' },
    audio: { style: 'music_box', sfx: 'retro', moods: ['mystery', 'tense', 'sneak'], cues: [{ type: 'sting', at: 'the scare' }, { type: 'knock', at: 'a door / a knock' }, { type: 'hum', at: 'dread, low and long' }, { type: 'whoosh', at: 'a shadow passes' }] },
    story: { beats: ['Ruangan tenang, semua normal', 'Satu detail kecil yang salah', 'Suara / bayangan', 'Kejutan (kilat + sting)', 'Twist: ternyata belum pergi', 'Hening, satu gambar terakhir'], pacing: 'Lambat lalu tiba-tiba; jeda hening yang panjang membuat kejutan terasa.', twist: 'Di 80%, sesudah kejutan.', length: '30-90 detik' },
    seed: 23,
  },
  education: {
    id: 'education', name: 'Edukasi', tagline: 'Terang, jelas, mudah dibaca.',
    useWhen: 'Menjelaskan sesuatu: kenapa, bagaimana, berapa.',
    sky: ['#9ad8f2', '#d8f0fa'], theme: 'bright',
    wash: null, multiply: null, screen: null,
    filter: 'saturate(1.05) brightness(1.03) contrast(1.0)',
    grade3d: { sat: 1.05, gain: '#ffffff', lift: '#000000' },
    vignette: { strength: 0.1, color: '#000000' },
    fog: null, grain: { amount: 0 }, letterbox: null, darkness: null, lightning: null,
    title: { style: 'sign', color: '#f6ecd0' },
    hud: { navy: '#123a6b', gold: '#f6b800', yellow: '#ffd23a' },
    audio: { style: 'ukulele_folk', sfx: 'classic', moods: ['calm', 'think', 'reveal'], cues: [{ type: 'ting', at: 'a key point' }, { type: 'chime', at: 'the answer' }, { type: 'pop', at: 'each step' }] },
    story: { beats: ['Pertanyaan (kenapa bisa begitu?)', 'Fakta 1 dengan grafik atau demo', 'Fakta 2, sedikit lebih sulit', 'Kesalahan umum', 'Rangkuman + satu pertanyaan kuis'], pacing: 'Satu fakta per 20-40 detik; jangan buru-buru melewati grafik.', twist: 'Kesalahan umum di 70%.', length: '60-300 detik' },
    seed: 37,
  },
  comedy: {
    id: 'comedy', name: 'Komedi', tagline: 'Cerah, ramai, konyol.',
    useWhen: 'Lelucon, salah paham, atau hari yang sial.',
    sky: ['#8ad8ff', '#ffe9a0'], theme: 'bright',
    wash: { color: '#ffd23a', alpha: 0.08 }, multiply: null, screen: null,
    filter: 'saturate(1.35) brightness(1.05) contrast(1.0)',
    grade3d: { sat: 1.3, gain: '#fff0c0', lift: '#000000' },
    vignette: { strength: 0, color: '#000000' },
    fog: null, grain: { amount: 0 }, letterbox: null, darkness: null, lightning: null,
    title: { style: 'arc', color: '#ffd23a' },
    hud: { navy: '#12236b', gold: '#f6b800', yellow: '#ffd23a' },
    audio: { style: 'pizz_playful', sfx: 'bubble', moods: ['playful', 'reveal'], cues: [{ type: 'boing', at: 'a slip / a bounce' }, { type: 'pop', at: 'each gag' }, { type: 'buzzer', at: 'a failed punchline' }, { type: 'squeak', at: 'a small surprise' }] },
    story: { beats: ['Setup (hari biasa)', 'Salah paham', 'Eskalasi (memburuk dua kali)', 'Punchline', 'Tag (satu lelucon lagi sesudah tawa)'], pacing: 'Cepat; satu beat tiap 5-10 detik.', twist: 'Punchline di 80%.', length: '30-60 detik' },
    seed: 41,
  },
  action: {
    id: 'action', name: 'Aksi', tagline: 'Kontras tinggi, cepat, keras.',
    useWhen: 'Kejaran, lomba, atau pertarungan.',
    sky: ['#5a7ab0', '#ffb060'], theme: 'dusk',
    wash: { color: '#ff8a3a', alpha: 0.08 }, multiply: { color: '#16203a', alpha: 0.18 }, screen: null,
    filter: 'saturate(1.25) brightness(1.0) contrast(1.15)',
    grade3d: { sat: 1.2, gain: '#ffd0a0', lift: '#0a0a18' },
    vignette: { strength: 0.45, color: '#000000' },
    fog: null, grain: { amount: 0.3 }, letterbox: null, darkness: null, lightning: null,
    title: { style: 'stamp', color: '#c0302a' },
    hud: { navy: '#1a0c12', gold: '#ff5040', yellow: '#ffd23a' },
    audio: { style: 'chiptune', sfx: 'retro', moods: ['tense', 'epic', 'playful'], cues: [{ type: 'zap', at: 'a hit' }, { type: 'whoosh', at: 'the chase' }, { type: 'thunk', at: 'an impact' }] },
    story: { beats: ['Tenang dulu (satu shot hening)', 'Kejaran dimulai', 'Rintangan 1', 'Rintangan 2, lebih sulit', 'Pertarungan akhir', 'Menang, tarik napas'], pacing: 'Cepat; potongan tiap 2-4 detik saat kejar-kejaran.', twist: 'Pertarungan akhir di 75%.', length: '30-120 detik' },
    seed: 53,
  },
  drama: {
    id: 'drama', name: 'Drama / Romantis', tagline: 'Hangat, lembut, pelan.',
    useWhen: 'Rindu, pertemuan, pilihan sulit, atau perpisahan.',
    sky: ['#ffb0a0', '#ffe8d0'], theme: 'dusk',
    wash: { color: '#ff9a7a', alpha: 0.10 }, multiply: null, screen: null,
    filter: 'saturate(1.1) brightness(1.02) contrast(0.98)',
    grade3d: { sat: 1.1, gain: '#ffd8c8', lift: '#0a0408' },
    vignette: { strength: 0.3, color: '#000000' },
    fog: { color: '#ffd0b0', alpha: 0.08, bands: 3, speed: 4, y0: 1000, y1: 1600 },
    grain: { amount: 0.2 }, letterbox: null, darkness: null, lightning: null,
    title: { style: 'hand', color: '#ff9a9a' },
    hud: { navy: '#3a1a2a', gold: '#e8a0b0', yellow: '#ffc8d0' },
    audio: { style: 'lofi_chill', sfx: 'soft', moods: ['sad', 'warm', 'calm'], cues: [{ type: 'chime', at: 'a memory' }, { type: 'hum', at: 'longing, low and long' }, { type: 'sparkles', at: 'hope' }] },
    story: { beats: ['Rindu (apa yang diinginkan)', 'Pertemuan', 'Konflik', 'Pilihan', 'Akhir yang manis-pahit'], pacing: 'Pelan; biarkan wajah yang bercerita.', twist: 'Pilihan di 70%.', length: '60-240 detik' },
    seed: 67,
  },
  fantasy: {
    id: 'fantasy', name: 'Fantasi / Petualangan', tagline: 'Ungu, berkilau, ajaib.',
    useWhen: 'Sihir muncul, dunia lain, atau pencarian.',
    sky: ['#2a1a5a', '#8a5ad0'], theme: 'night',
    wash: { color: '#8a5ad0', alpha: 0.12 }, multiply: null, screen: { color: '#5a8aff', alpha: 0.08 },
    filter: 'saturate(1.3) brightness(1.0) contrast(1.05)',
    grade3d: { sat: 1.25, gain: '#d8c8ff', lift: '#08001a' },
    vignette: { strength: 0.4, color: '#000000' },
    fog: { color: '#b08aff', alpha: 0.14, bands: 4, speed: 6, y0: 800, y1: 1600 },
    grain: { amount: 0.25 }, letterbox: null, darkness: null, lightning: null,
    title: { style: 'neon', color: '#c8a0ff' },
    hud: { navy: '#1a1040', gold: '#b07aff', yellow: '#e0c8ff' },
    audio: { style: 'music_box', sfx: 'classic', moods: ['mystery', 'reveal', 'epic'], cues: [{ type: 'sparkles', at: 'magic appears' }, { type: 'chime', at: 'a portal opens' }, { type: 'whoosh', at: 'flight' }] },
    story: { beats: ['Dunia biasa', 'Sihir muncul (sparkles + chime)', 'Pencarian dimulai', 'Ujian', 'Keajaiban (gambar penutup)'], pacing: 'Keajaiban pelan, ujian cepat.', twist: 'Ujian di 65%.', length: '60-300 detik' },
    seed: 71,
  },
  storm: {
    id: 'storm', name: 'Badai', tagline: 'Langit gelap, hujan deras, lalu kilat.',
    useWhen: 'Adegan badai, ujian, atau momen ketika sesuatu tumbang.',
    sky: ['#2a3448', '#5a6a80'], theme: 'night',
    wash: { color: '#3a4a6a', alpha: 0.22 }, multiply: { color: '#1a2438', alpha: 0.3 }, screen: null,
    filter: 'saturate(0.7) brightness(0.85) contrast(1.15)',
    grade3d: { sat: 0.75, gain: '#b8c8e0', lift: '#05070f' },
    vignette: { strength: 0.55, color: '#000000' },
    fog: { color: '#8a9ab0', alpha: 0.2, bands: 5, speed: 14, y0: 300, y1: 900 },
    grain: { amount: 0.35 }, letterbox: null, darkness: { color: '#0a0e18', alpha: 0.25 }, lightning: { color: '#dfe8ff' },
    rain: { color: '#c8d8f0', alpha: 0.55, drops: 90, speed: 26, slant: -0.25 },
    title: { style: 'stamp', color: '#c0302a' },
    hud: { navy: '#0c1226', gold: '#c83030', yellow: '#ffd23a' },
    audio: { style: 'chiptune', sfx: 'retro', moods: ['tense', 'epic', 'calm'], cues: [{ type: 'thunk', at: 'thunder' }, { type: 'whoosh', at: 'a wind gust' }, { type: 'sting', at: 'lightning' }] },
    story: { beats: ['Tenang dulu', 'Awan berkumpul', 'Hujan mulai turun', 'Kilat + guntur', 'Yang lemah tumbang', 'Tenang sesudah badai'], pacing: 'Ketegangan dibangun pelan, lalu badai cepat; tahan shot sesudah badai.', twist: 'Yang tumbang di 70% — bukan yang diduga.', length: '30-120 detik' },
    seed: 83,
  },
};
export const GENRE_IDS = Object.keys(GENRES);
/** Look a preset up by id; throws a clear error on a typo instead of silently falling back. */
export const genreOf = (id) => { const P = GENRES[id]; if (!P) throw new Error('unknown genre: ' + id + ' (try: ' + GENRE_IDS.join(', ') + ')'); return P; };

// ---------------------------------------------------------------- helpers
/** drawText options for the genre title card: text('JUDUL', titleOpts('horror')). */
export const titleOpts = (id, o = {}) => { const P = genreOf(id); return { style: o.style || P.title.style, color: o.color || P.title.color, size: o.size, sub: o.sub ?? P.title.sub }; };
/** drawHud cfg.colors override for the genre: drawHud(g, f, { ..., colors: hudColors('horror') }). */
export const hudColors = (id) => { const P = genreOf(id); return { ...P.hud }; };
/** Audio direction for audio_engine.py: { style, sfx, moods, cues }.
 *  Run: python3 tools/audio_engine.py --voice voice.mp3 --cues work/cues.json
 *  --moods work/moods.json --episode N --slug X --style <style> --sfx <sfx> */
export const audioFor = (id) => { const P = genreOf(id); return { style: P.audio.style, sfx: P.audio.sfx, moods: [...P.audio.moods], cues: P.audio.cues.map((c) => ({ ...c })) }; };
/** Build a moods.json array from shot ranges: [{ a, b, mood? }]. A range without
 *  a mood cycles through the genre's moods in order. */
export const moodsFor = (id, ranges) => { const P = genreOf(id); return ranges.map((r, i) => ({ a: r.a, b: r.b, mood: r.mood || P.audio.moods[i % P.audio.moods.length] })); };

// ---------------------------------------------------------------- layers
/** Drifting fog bands. Deterministic: band positions come from the preset seed,
 *  drift is a function of the frame number, so a re-render is identical. */
export const fogFrame = (g, f, preset, o = {}) => {
  const F = o.fog === undefined ? preset.fog : o.fog;
  if (!F) return;
  const r = grng(preset.seed * 7 + 11), bands = [];
  for (let i = 0; i < (F.bands || 4); i++) bands.push({ x: r() * W, y: F.y0 + r() * (F.y1 - F.y0), rx: 420 + r() * 320, ry: 50 + r() * 50, ph: r() * 6.28, sp: (F.speed || 6) * (0.6 + r() * 0.8) });
  g.save();
  bands.forEach((b) => {
    const x = ((b.x + f * b.sp) % (W + 900)) - 450, y = b.y + Math.sin(f * 0.02 + b.ph) * 14;
    g.save(); g.translate(x, y); g.scale(1, b.ry / b.rx);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, b.rx);
    gr.addColorStop(0, hexA(F.color, F.alpha)); gr.addColorStop(1, hexA(F.color, 0));
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, b.rx, 0, 7); g.fill(); g.restore();
  });
  g.restore();
};
/** Colour grade as overlays: wash (source-over), multiply (shadows), screen (glow). */
export const gradeWash = (g, preset) => {
  if (preset.wash) { g.save(); g.globalAlpha = preset.wash.alpha; g.fillStyle = preset.wash.color; g.fillRect(0, 0, W, H); g.restore(); }
  if (preset.multiply) { g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = preset.multiply.alpha; g.fillStyle = preset.multiply.color; g.fillRect(0, 0, W, H); g.restore(); }
  if (preset.screen) { g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = preset.screen.alpha; g.fillStyle = preset.screen.color; g.fillRect(0, 0, W, H); g.restore(); }
};
/** Global dim. holes = [[x, y, r], ...] in screen px: light pools that stay lit
 *  (the character in a horror scene). Needs a scratch canvas when holes are
 *  given, so the holes cut only the dim layer and not the scene underneath. */
export const darknessFrame = (g, color, alpha, holes = [], scratch = null) => {
  if (!alpha) return;
  if (!holes.length || !scratch) { g.save(); g.globalAlpha = alpha; g.fillStyle = color; g.fillRect(0, 0, W, H); g.restore(); return; }
  const sg = scratch.getContext('2d');
  sg.clearRect(0, 0, W, H);
  sg.globalCompositeOperation = 'source-over'; sg.globalAlpha = alpha; sg.fillStyle = color; sg.fillRect(0, 0, W, H);
  sg.globalAlpha = 1; sg.globalCompositeOperation = 'destination-out';
  holes.forEach(([x, y, r]) => { const gr = sg.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); sg.fillStyle = gr; sg.beginPath(); sg.arc(x, y, r, 0, 7); sg.fill(); });
  g.drawImage(scratch, 0, 0);
};
/** Radial darkening of the frame edges. strength 0..1. */
export const vignetteFrame = (g, strength, color = '#000000') => {
  if (!strength) return;
  const gr = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.42, W / 2, H / 2, Math.max(W, H) * 0.75);
  gr.addColorStop(0, hexA(color, 0)); gr.addColorStop(1, hexA(color, clamp01(strength)));
  g.save(); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
};
/** Deterministic film grain: speckles seeded by the frame number, so a
 *  re-render is identical and the grain does not crawl randomly. */
export const grainFrame = (g, f, amount, seed = 5) => {
  if (!amount) return;
  const r = grng(f * 31 + seed * 101), n = Math.round(amount * 420);
  g.save();
  for (let i = 0; i < n; i++) {
    g.globalAlpha = (0.05 + r() * 0.12) * amount; g.fillStyle = r() > 0.5 ? '#ffffff' : '#000000';
    g.fillRect(r() * W, r() * H, 2.5, 2.5);
  }
  g.restore();
};
/** Saturate/brightness/contrast pass. Copies the frame into the scratch canvas
 *  and draws it back with the preset filter. Skipped when there is no scratch
 *  canvas or the preset has no filter. */
export const applyFilterGrade = (g, preset, scratch) => {
  if (!scratch || !preset.filter) return;
  const sg = scratch.getContext('2d');
  sg.clearRect(0, 0, W, H);
  sg.drawImage(g.canvas, 0, 0);
  g.save();
  g.filter = preset.filter;
  g.drawImage(scratch, 0, 0);
  g.filter = 'none';
  g.restore();
};
/** Black bars top and bottom (cinematic). bar in px, 0 = off. */
export const letterboxFrame = (g, bar = 0) => {
  if (!bar) return;
  g.save(); g.fillStyle = '#000000'; g.fillRect(0, 0, W, bar); g.fillRect(0, H - bar, W, bar); g.restore();
};
/** Rain: fast slanted streaks, deterministic (drop positions come from the
 *  preset seed, fall is a function of the frame number, so a re-render is
 *  identical). o.rain overrides the preset: { color, alpha, drops, speed,
 *  slant } — slant is the wind (negative = rain leaning left). */
export const rainFrame = (g, f, preset, o = {}) => {
  const R = o.rain === undefined ? preset.rain : o.rain;
  if (!R) return;
  const r = grng(preset.seed * 13 + 7), n = R.drops || 90, speed = R.speed || 26, slant = R.slant ?? -0.25;
  g.save(); g.lineCap = 'round'; g.strokeStyle = R.color || '#c8d8f0'; g.globalAlpha = R.alpha ?? 0.5;
  for (let i = 0; i < n; i++) {
    const x0 = r() * (W + 200) - 100, y0 = r() * (H + 100) - 50, len = 30 + r() * 26, v = speed * (0.7 + r() * 0.6);
    const y = ((y0 + f * v) % (H + 120)) - 60, x = (((x0 + f * v * slant) % (W + 200)) + (W + 200)) % (W + 200) - 100;
    g.lineWidth = 2.5 + r() * 1.5;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + slant * len, y + len); g.stroke();
  }
  g.restore();
};
/** Lightning: strikes = [{ f, n }]. At frame f a white flash fades over n
 *  frames and a jagged bolt (seeded, so it is identical on re-render) strikes
 *  from the top of the frame. o.color overrides the bolt colour. */
export const lightningFrame = (g, f, strikes, o = {}) => {
  const col = o.color || '#dfe8ff';
  (strikes || []).forEach((s, si) => {
    const d = f - s.f, n = s.n || 8;
    if (d < 0 || d >= n) return;
    const a = 1 - d / n;
    g.save(); g.globalAlpha = a * 0.55; g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.restore();
    if (a <= 0.25) return;
    const r = grng(900 + si * 131);
    let x = 200 + r() * 680; const tx = 300 + r() * 480, ty = 700 + r() * 300, pts = [[x, 0]], segs = 10;
    for (let i = 1; i <= segs; i++) { const t = i / segs; pts.push([x + (tx - x) * t + (r() - 0.5) * 220 * (1 - t * 0.5), (ty - 0) * t]); }
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
    g.globalAlpha = a * 0.35; g.strokeStyle = col; g.lineWidth = 16;
    g.beginPath(); pts.forEach(([px, py], i) => (i ? g.lineTo(px, py) : g.moveTo(px, py))); g.stroke();
    g.globalAlpha = a; g.strokeStyle = '#ffffff'; g.lineWidth = 5;
    g.beginPath(); pts.forEach(([px, py], i) => (i ? g.lineTo(px, py) : g.moveTo(px, py))); g.stroke();
    g.restore();
    g.save(); g.globalCompositeOperation = 'screen';
    const gr = g.createRadialGradient(tx, ty, 0, tx, ty, 320);
    gr.addColorStop(0, hexA(col, a * 0.5)); gr.addColorStop(1, hexA(col, 0));
    g.fillStyle = gr; g.fillRect(tx - 320, ty - 320, 640, 640); g.restore();
  });
};

// ---------------------------------------------------------------- one call
/** Apply a whole genre look to frame f. Call AFTER the scene (S.flush()) and
 *  BEFORE drawHud(), so the HUD stays clean.
 *  o: { scratch, holes: [[x,y,r]...], lightning: [{f,n}...],
 *       fog, vignette, grain, letterbox, rain } — the last five override the preset. */
export const applyGenre = (g, f, id, o = {}) => {
  const P = genreOf(id);
  fogFrame(g, f, P, o);
  gradeWash(g, P);
  if (P.darkness) darknessFrame(g, P.darkness.color, P.darkness.alpha, o.holes || [], o.scratch);
  vignetteFrame(g, o.vignette ?? P.vignette.strength, P.vignette.color);
  grainFrame(g, f, o.grain ?? P.grain.amount, P.seed);
  applyFilterGrade(g, P, o.scratch);
  if (o.rain !== false && (P.rain || o.rain)) rainFrame(g, f, P, o); // o.rain === false skips rain (story draws it clipped itself)
  letterboxFrame(g, o.letterbox ?? (P.letterbox ? P.letterbox.bar : 0));
  if (o.lightning) lightningFrame(g, f, o.lightning, P.lightning || {});
  return P;
};
