# Scene dressing + video duration — notes for v1.3 (27 November 2026)

This package adds TWO things Ade asked for: (1) locations must never read
empty — every scene is dressed with props, indoors or outdoors; (2) a short
is at least 30 seconds and at most 5 minutes long. Nothing that already
existed was changed or deleted; the items below were only added, plus the
demo story extension (see "Demo changes").

## What was added

1. **`references/scene-dressing.md` (new)** — the scene dressing rules: the
   density rule (every scene ≥ 5 props, ≥ 3 in background/midground; no
   bare wall/floor expanse wider than ~1.5 m), the three layers
   (background / midground / foreground) with fallback-room coordinates,
   the HUD clearance rule (wall props on the back wall top out at ~2.05 m),
   decorative vs used props, how to call `thing()` / `thingV()` with
   `S.sprite`, the world-size formula, and 10 location presets with props
   per layer: indoors — classroom, living room, bedroom, kitchen, office;
   outdoors — park, street, beach, garden, schoolyard. Plus the checklist.
2. **SKILL.md — two new sections appended at the end** ("Scene dressing
   (addition)" and "Video duration for shorts (addition)"; no existing line
   was touched):
   - Scene dressing: the density rule, layers, presets pointer, the 9 new
     furniture kinds, the classroom worked example, and the checklist.
   - Duration: **a short is 30 s minimum and 5 min maximum** — binding for
     every new video; it replaces the old "20-30 s default" in Stage 1
     (default target is now 30-60 s). Structure by length (30-60 s: one
     scene, 3-5 beats; 1-3 min: multi-scene with acts; 3-5 min: multi-act
     with chapter title cards), segment planning (Total frames =
     round(duration × 30)), narration length (~3.7 words/s: 30 s ≈ 110
     words, 5 min ≈ 1,100), render time (fallback ≈ 40 s of render per
     22 s of video, so ~1 min for a 30 s short and ~9 min for a 5 min
     video; render per segment, resumable), and the duration checklist.
3. **9 new furniture kinds in `engine/illustrate.js`** (new section
   "furniture & room dressing (v1.3)", added before the generic card
   wrapper; `ILL_KINDS` picks them up automatically since it is built from
   `Object.keys(ILL)` at the end of the file): `desk`, `blackboard`,
   `poster`, `bookshelf`, `lamp`, `bench`, `fence`, `bed`, `plant`. Each
   follows the "Adding something new" pattern (`ilFill`, `ilClipDo`,
   `ilSpec`, `ilStroke`, `ilLeaf`, `ilGlow`, `ilRnd`; highlight + shadow +
   texture, never a flat fill). Test sheet (required before use):
   `node tools/illsheet.mjs ../things-v13.png painted
   desk,blackboard,poster,bookshelf,lamp,bench,fence,bed,plant` — all 9
   read clearly (desk with books on its shelf, blackboard with a chalk sun
   and "2 + 2 = 4 / A B C", poster with a star, bookshelf full of coloured
   books, lamp with glow, bench, picket fence, bed with blanket and
   pillow, potted plant). No drawing defect was found; nothing was fixed.
4. **`references/illustration-library.md` — one new table row added**
   ("Furniture (v1.3)") listing the 9 kinds and their options. No existing
   row was changed.
5. **Demo video `example/actions_demo/actions_demo.mp4`** — re-rendered
   from the skill's own fallback renderer: **31.0 s, 930 frames, 1080x1920,
   30 fps, H.264, 5,846,425 bytes** (render took ~71 s). Render command
   (from the skill root): `node fallback/render_segments.mjs
   example/actions_demo/story.mjs out/actions --blur 2` (the old segment
   files were deleted first — the driver skips segments that already exist).
6. **This file (`SCENE-DRESSING-NOTES.md`)** — what was added, the visual
   check, and the audit results.

## Demo changes (`example/actions_demo/story.mjs` only)

- **Dressing (classroom preset, both cameras):** back wall — blackboard
  `[0.55, 1.35, -3.9]` scale 0.95, poster `[-0.5, 1.45, -3.9]` scale 0.42,
  clock `[1.28, 1.7, -3.9]` scale 0.28 (`time: [10, 10]`); midground —
  bookshelf `[1.15, 0, -3.1]` scale 0.85, desk `[-0.95, 0, -2.7]` scale
  0.95, desk `[0.85, 0, -2.4]` scale 0.95. Plus the existing chair and
  laptop. That is 8 items in the room (6 new + chair + laptop).
- **Duration (22 s → 31 s):** TOTAL 660 → 930, SHOTS `b: 659` → `b: 929`.
  New closing segment (frames 660-929): the boy walks in from the left to
  the centre `[0, -1.4]` (660-720), waves (724-790), face happy (660) then
  laugh (800); both girls lower their phones (`phoneLow`, 660-929), nod
  (680-716) and laugh (face `laugh` from 660). New HUD headline
  "SAMPAI JUMPA / DI VIDEO BERIKUTNYA" (660-929) and chips "MELAMBAI"
  (724-790) and "TERTAWA" (800-920).

## Visual check (5 key frames from the new render)

| Frame | What is checked | Verdict |
|---|---|---|
| 100 (boy sitting, CAM1) | Classroom dressing | Good — window, poster with star, blackboard "2+2=4 / ABC", wall clock, desk with books, bookshelf; boy on the chair with the laptop on his lap, face fully visible |
| 300 (boy mid-jump, CAM1) | Dressing + action | Good — same dressing, boy fully in frame mid-jump, empty chair visible behind him |
| 560 (girls + phones, CAM2) | Dressing in the second camera | Good — poster, blackboard, clock, bookshelf and desks visible behind the girls; phones show the correct views (front girl: phone back; back girl: screen with 12:30); hijab still proportionate (v1.2 fix intact) |
| 700 (boy walks in, CAM2) | Closing segment | Good — boy at the centre between the girls, all three laughing, headline "SAMPAI JUMPA" showing |
| 850 (wave done, laughing, CAM2) | Closing segment | Good — all three laughing, "TERTAWA" chip showing, dressing visible behind them |

Notes: the wall clock and the bookshelf are partly cut by the right frame
edge in both cameras — that is the room continuing past the frame, not a
defect; both still read clearly. No prop covers a character's face or body,
the headline panel, or a HUD chip in any checked frame. The floor in the
lower half stays open on purpose: it is the stage where the characters
move (foreground dressing is edge-only by rule).

## actioncheck results

Command: `node tools/actioncheck.mjs example/actions_demo/story.mjs`

```
boy        smooth | top speed 1.23 m/s | walk 1.5 m = 1.7 cycles, run 0.8 m = 0.5 cycles, walk 0.5 m = 0.6 cycles
girlA      smooth | top speed 0.00 m/s |
girlB      smooth | top speed 0.00 m/s |

no snapping in any action timeline
```

The new closing walk (0.5 m = 0.6 cycles) stays distance-matched; top
speed is unchanged from v1.2.

## What was NOT changed

- No existing line of `SKILL.md`, `README.md`, `MOVEMENTS-NOTES.md`, or
  `references/illustration-library.md` was changed; the new SKILL.md
  sections were appended at the end, and one table row was added to the
  illustration catalogue.
- No existing `ILL` kind, engine file, tool, or other example was modified.
  The only edited files are `engine/illustrate.js` (9 kinds appended),
  `example/actions_demo/story.mjs` (dressing + extension), and the two
  files above.
- The back-view objects and the genre presets were not touched — they
  belong to the next release, not this one.
