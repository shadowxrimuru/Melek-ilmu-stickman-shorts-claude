# Melek Ilmu Stickman Shorts — Claude Skill

A Claude skill for producing vertical (9:16) animated stickman shorts with round-headed 3D characters, blushing cheeks, and a stylized 3D cartoon world — built from the real production workflow of the Indonesian educational channel **Melek Ilmu**.

> **Note:** the skill itself is written in Indonesian, because it produces Indonesian videos — scripts, narration, hooks, and on-screen text are all in Indonesian. This README is in English so anyone can understand what the skill does and how to use it.

## What's in this repo

- `stickman-world-unstoppable-short-v2.2.15/` — the skill, version **v2.2.15** (latest):
  - `SKILL.md` — the main guide (flow: intake → idea → script → build video → render + finish)
  - `engine/` — the 3D render engine (Node.js, no GPU needed), with camera, characters, and motion graphics
  - `tools/` — helpers (audio, rendering, frame QA, motion measurement)
  - `references/` — pattern notes: camera, characters, 3D props, genres, and video patterns
  - `example/` — demo story examples
- `stickman-world-unstoppable-short-v2.2.14/` — the previous version, kept as-is.

The folder name and the name inside the skill are kept as-is (`stickman-world-unstoppable-short-v2.2.15`).

## What's new in v2.2.15

- The hair reference sheet (`references/sheets-v2.2/06-hair.webp`) is replaced with Ade's own sheet, "Berbagai Macam Gaya Rambut Rapi" — 12 neat male styles + 12 neat female styles. The original photo Ade sent is included as `06-hair-sumber-ade.jpg`.
- `SKILL.md` updated (hair-sheet reference, character neatness notes, and sheet notes).

## What this skill can make

- Short educational videos (maths, manners/adab, religious motivation, and more) in 9:16
- Two-character dialogues (Q&A) with a different voice per character
- Split-screen comparison videos (VS explainers)
- Prayer scenes with the full sequence from takbir to salam (v2.2.14)
- 3D characters with varied costumes, hats, hair, expressions, and poses
- Motion graphics, kinetic text, and lip-sync that follows the narration
- GPU-free rendering (Node.js fallback renderer)

## Signature rules of this skill

- **Neat characters (v2.2.14):** every character — children to the elderly — must look neat; anything untidy is removed, not left in. Hair is combed tidy; in prayer scenes, male characters wear a kopeah (cap) + sarung.
- **Show the thing itself:** when explaining something, show the actual object — don't just talk about it.
- **Nothing floats:** characters sit on chairs, hair stays on heads, a tree in focus shows its roots.
- **No title inside the video**, and no episode number spoken in the audio.
- Every video closes with a question for viewers + an invitation to write in the comments.

## How to use

1. Install the `stickman-world-unstoppable-short-v2.2.15` folder as a skill in Claude (or import the `.skill` file of the same name).
2. Ask Claude to make a short video: give it a topic, and the skill guides it from idea, script, and narration to a rendered MP4.
3. Rendering uses Node.js; no GPU is needed thanks to the fallback renderer.

## Premium version

A premium version of this skill is available on Agensi.io: https://agensi.io/creators/ade-nurcahya-dandika — it adds an exclusive 10-minute quick-start guide (idea to first video: a starter prompt, a pre-render checklist, and 5 common problems + fixes) that is not in this free repo. The free version here stays free and complete.

## Notes

- The complete binary assets (34 files: `.webp` reference sheets, the `.jpg` hair-sheet source photo, `.mp3` audio examples, and the `.wasm` module) are stored as **base64** text (`.b64` files next to the originals) because the snapshot upload route only accepts text files. Restore them with one command from the repo root: `node restore-assets.mjs` (Node.js only, no dependencies) — it restores the assets of every version folder in this repo. The `.b64` files are kept. `meshgen.wasm` can also be rebuilt from `engine/wasm/meshgen.ts` with AssemblyScript — see `engine/wasm/build.mjs`.
- This skill keeps improving version by version; only additions are made, nothing old is removed.

## Credit

Built and used for the **Melek Ilmu** channel (GitHub: [@shadowxrimuru](https://github.com/shadowxrimuru)).

## More skills from Oyen

- [Stickman World Unstoppable Shorts — Claude, Muse AI, ChatGPT & Gemini](https://github.com/shadowxrimuru/Melek-ilmu-stickman-shorts-claude) (free) — Make vertical 9:16 stickman Shorts with 3D cartoon characters — maths, manners, and motivation, built from the real Melek Ilmu production workflow.
- [Oyen Stick Figure Shorts — Claude, Muse AI, ChatGPT & Gemini](https://github.com/shadowxrimuru/Oyen-stick-figure-shorts-Claude-Muse-ai-cgpt-Gemini-) (free) — Make vertical 9:16 stick-figure Shorts: a thin-line blue figure under a full moon, a minimalist house, and big bilingual text (Indonesian + English).
- [Stickman World Unstoppable Shorts — Claude, Muse AI, ChatGPT & Gemini](https://www.agensi.io/skills/stickman-world-unstoppable-shorts) ($2) — The complete edition of the stickman skill, with the exclusive BONUS-AGENSI.md quick-start guide.
- [Oyen Stick Figure Shorts — Claude, Muse AI, ChatGPT & Gemini](https://www.agensi.io/skills/oyen-stick-figure-shorts-claude-muse-ai-chatgpt-gemini) ($2) — The complete edition of the stick figure skill, with the full style study and a worked demo.
- [Animated Short Film Studio — Claude, Muse AI, ChatGPT, Gemini & Antigravity](https://github.com/shadowxrimuru/Animated-short-film-studio-Claude-Muse-ai-ChatGPT-Gemini-Antigravity) (free) — Make a vertical 9:16 animated short film from a raw idea to a finished MP4: character sheets, story bible, keyframes, shot plans, narration, and ffmpeg assembly.
- [Animated Short Film Studio — Claude, Muse AI, ChatGPT, Gemini & Antigravity](https://www.agensi.io/skills/animated-short-film-studio-claude-muse-ai-chatgpt-gemini) ($6) — The complete edition of the animated short film skill, with the technical notes (CATATAN-TEKNIS.md) not in the free version.
- [YouTube Chapter Clipper — Claude, Muse AI, ChatGPT, Gemini & Antigravity](https://github.com/shadowxrimuru/YouTube-chapter-clipper-Claude-Muse-ai-ChatGPT-Gemini-Antigravity) (free) — Turn a YouTube video into meaningful chapter clips: semantic chapter map, frame-accurate cuts, batch English → Indonesian subtitles, bilingual SRT, burned subtitles.
- [YouTube Chapter Clipper — Claude, Muse AI, ChatGPT, Gemini & Antigravity](https://www.agensi.io/skills/youtube-chapter-clipper-claude-muse-ai-chatgpt-gemini) ($6) — The complete edition of the chapter clipper skill, with the technical notes (CATATAN-TEKNIS.md) not in the free version.
