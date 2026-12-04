# Stickman World Short Kit V2

A vertical short-video production kit using **2D cartoon-stickman characters inside a stylized 3D cartoon environment**.

## Visual standard
Characters follow the supplied reference sheet: oversized white round heads, large expressive black eyes and eyebrows, small expressive mouths, compact coloured shirts, thin stick-like arms and legs, readable cartoon hands/gloves, simple shoes, and bold black outlines. They remain flat 2D transparent cards. The world (sets, buildings, props, vehicles, terrain and lighting) remains 3D.

## Audio and subtitles
- `tools/mix.py` mixes voiceover + music + SFX using the kit's RMS/peak rules.
- `audio.py` creates stems only (`music.wav`, `sfx.wav`).
- No subtitle generator, SRT, subtitle TXT, WebVTT, or burned-in captions are included. Add subtitles later in your editor.
- A plain narration script may be used by `timing.py` for timing only; it is not a subtitle asset.

## Quick start
```bash
bash tools/setup.sh ~/shorts/my-short
```
See `Skill.md` for the complete production workflow, shot planning, rendering, audio mixing and QA instructions.

## V3.1 additions (v2 files unchanged)
- **Characters + wardrobe** (`engine/chars.js`, `engine/actor.js`, `references/characters-wardrobe.md`): reference-style people and robots; skins, hair, hats, outfits, long/short sleeves, long/short trousers, shoes, accessories; 24 costumes plus a random-look generator.
- **Smooth motion** (`engine/anim.js`, `tools/motioncheck.mjs`, `references/motion-smoothness.md`): tweens, springs, walk cycle, idle life, follow-through, squash and stretch, lip flap.
- **Title HUD** (`engine/hud.js`, `references/hud-titles.md`): `EPS n · SHORT TITLE` pill, headline panel, chips, onomatopoeia; watermark is a per-video setting only.
- **Audio variety** (`tools/audio_engine.py`, `tools/envelope.py`, `references/audio-variety.md`): 8 music styles, 5 SFX palettes, history so no two videos sound alike.
- **Camera-move library** (`engine/camera.js`, `tools/camcheck.mjs`), **illustration library** (`engine/illustrate.js`, `engine/bird.js`).
- **Fallback renderer** (`fallback/`, `references/fallback-renderer.md`): Node + canvas + ffmpeg, no browser or GPU needed. Demo: `example/v31_demo/story.mjs`.
- Setup: `bash tools/setup_v3.sh ~/shorts/my-short`.

## Stickman World Unstoppable Short V1 (this skill's name) and V3.2 additions
- **POV cameras**: TPP (behind the character, back-view cards) and FPP (eyes of the character plus hands overlay), `references/pov-cameras.md`, demo `example/pov_demo/story.mjs`.
- **Sleeves** join the shoulder and cover shoulder and armpit; **hair** is more realistic (hair only); back view for characters.
- Watermark and channel name are never stored in the skill; they are chosen for each video when it is made.

## Motion graphics (added)
- `engine/motiongfx.js`: animated charts (bar, line, donut), count-up numbers, progress bars, stat cards, keyword kinetic text, lower thirds, callouts (line, circle, arrow, spotlight, brackets), icons, list reveal, comparison, timeline, 14 transitions, split screen. Docs: `references/motion-graphics.md`. Test sheet: `tools/mgsheet.mjs`. Demo: `example/motiongfx_demo/story.mjs`.

