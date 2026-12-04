# V3.1 title HUD (`engine/hud.js`)

Screen-space overlay for every video (1080x1920), in the style of the reference: a white pill at the top with `EPS n · SHORT TITLE`, a navy headline panel with a gold border (line 1 white, line 2 yellow), small yellow chips (`SIANG`), onomatopoeia words (`BZZZ`) and optional object labels.

```js
import { drawHud } from './hud.js';
const HUD = { ep: 17, title: 'Pamali: mitos atau fakta?',        // short, 2-5 words, shown upper-case in the pill
  headlines: [{ a: 0, b: 287, lines: ['PAMALI ITU', 'MITOS ATAU FAKTA?'] }, { a: 288, b: 563, lines: ['ZAMAN DULU', 'BELUM ADA LISTRIK'] }],
  chips: [{ a: 300, b: 560, text: 'MALAM', x: 120, y: 520 }], words: [{ a: 668, b: 700, text: 'AUW!', x: 800, y: 780, rot: -6 }],
  watermark: null };                                              // set per video, see below
drawHud(g, f, HUD);                                                // after the scene, before the final encode
```
Rules
- One headline per story section (about every 6-12 s), two short lines (max about 18 characters each), key words in yellow. Headlines are labels, not subtitles: never transcribe the voice.
- The pill shows the episode number and a short title (max about 40 characters). It slides in at the first frame.
- Keep the action below the panel: give the camera a lens shift of about 190 px (`cam.shift`, supported by `fallback/r3d.mjs` View; in the WebGL engine use `camera.setViewOffset` or shift the look-at point) and keep important faces below y = 470.
- **Watermark: never part of the skill.** Ask the person for the watermark text when a video is being made. If they give one, set `HUD.watermark = { text: '...', opacity: 0.9 }` (bottom centre, y = 1842) for that video only; if they give none, leave it null. Never write a channel name into any skill file, example or template.
- No second subtitle layer; no per-word karaoke captions.
