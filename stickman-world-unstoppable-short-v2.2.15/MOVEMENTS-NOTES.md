# Character movements — notes for v1.1 (27 November 2026)

This package completes the **character movements** part of the skill (85% → 100%).
Nothing that already existed was changed or deleted; the items below were only
added, plus two one-line staging fixes in the demo story (see "Fixes").

## What was added

1. **SKILL.md — new section "Character movements (addition)"** (appended at the
   end, after the Motion graphics checklist; no existing line was touched).
   It documents: body segment types and their options, the three layers
   (head / arms / face), a `buildActor` usage example, `tl.at(f)` +
   `actorSpec`, the `CH_POSE0` pose parameters, the named poses in `CH_POSES`
   and faces in `CH_FACES`, holding a prop (`holdProp` / `heldView`),
   the smoothness rules (8-frame cross-blends, distance-matched walk/run,
   eyes lead the head), how to run `tools/actioncheck.mjs`, the demo story,
   and a four-point checklist.
2. **Demo video `example/actions_demo/actions_demo.mp4`** — rendered from the
   skill's own fallback renderer (no generative video): 22.0 s, 660 frames,
   1080x1920, 30 fps, H.264, 3,713,582 bytes. Render command (from the skill
   root, after `npm i @napi-rs/canvas` per `references/fallback-renderer.md`):
   `node fallback/render_segments.mjs example/actions_demo/story.mjs out/actions --blur 2`
3. **This file (`MOVEMENTS-NOTES.md`)** — what was added, the visual check,
   and the audit results.

## Fixes (demo staging only — no engine file was touched)

Two defects were found in the visual check of `example/actions_demo/story.mjs`
and fixed with one coordinate each:

1. **Run destination out of frame** — `story.mjs` line 13:
   `to: [-1.3, -1.4]` → `to: [-0.5, -1.4]`.
   Reason: the boy ran to x = -1.3, outside the fixed camera's horizontal
   half-width (about ±1.3 m around x = -0.2 at the character's depth), so
   jump, dance, punch, kick, fall and getup (frames 226-480, ~7 s) played
   half to three-quarters out of frame; the punch arm and the kicking leg
   were not visible at all. After the fix the whole second half stays in
   frame. The run is now 0.8 m (was 1.6 m) and still distance-matched.
2. **Laptop covering the face** — `story.mjs` line 25:
   `[0.3, 0.55, -0.9]` → `[0.3, 0.48, -1.22]`.
   Reason: the laptop floated 0.5 m in front of the seated boy at chin height
   and covered his mouth for frames 80-200. It now sits on his lap, below
   the chin, and the full face (including the look directions) is visible.

## Visual check (16 key frames, rendered from the story's own renderFrame)

| Movement | Frame(s) | Verdict |
|---|---|---|
| Walk | 12, 25, 38 | Good — legs stride, opposite phases visible, wave layer works |
| Sit | 68 | Good — seated on the chair, reads as sitting |
| SitIdle + look left/right/up/down | 112, 140, 165 | Good after fix 2 — laptop on lap, face and looks fully visible |
| Stand | 212 | Good — rising, arms out, happy face |
| Run | 245 | Good — forward lean, bent arms, flight phase |
| Jump | 286 | Good after fix 1 — fully in frame, arms up, airborne |
| Dance | 334 | Good after fix 1 — fully in frame, laughing, arm up |
| Punch | 377 | Good after fix 1 — punching arm and guard fully visible |
| Kick | 407 | Good after fix 1 — kicking leg fully visible |
| Fall | 442 | Good — tilted body, sad face, flailing arms |
| Getup | 469 | Good — rising, leaning, smiling |
| Phones front vs back | 560 | Excellent — front-facing girl's phone shows its back, back-turned girl's phone shows its screen |

## actioncheck results

Command: `node tools/actioncheck.mjs example/actions_demo/story.mjs`

Before the fixes:
```
boy   smooth | top speed 1.89 m/s | walk 1.5 m = 1.7 cycles, run 1.6 m = 0.9 cycles
girlA smooth | top speed 0.00 m/s |
girlB smooth | top speed 0.00 m/s |
no snapping in any action timeline
```

After the fixes (run destination shortened):
```
boy   smooth | top speed 1.23 m/s | walk 1.5 m = 1.7 cycles, run 0.8 m = 0.5 cycles
girlA smooth | top speed 0.00 m/s |
girlB smooth | top speed 0.00 m/s |
no snapping in any action timeline
```

No snapping in any action timeline, before and after the fixes; walk/run stay
distance-matched (no foot sliding).

## What was NOT changed

- No engine file (`engine/*.js`), tool, reference, or other example was
  modified. The only edited file is `example/actions_demo/story.mjs`
  (the two coordinates above).
- No existing line of `SKILL.md` or `README.md` was changed; the movements
  section was appended at the end of `SKILL.md`.
- The back-view objects in `engine/illustrate.js` and the genre presets were
  not touched — they belong to the next release, not this one.

## Perbaikan hijab belakang (v1.2, 27 Nov 2026)

- Temuan Ade: di adegan HP depan-vs-belakang, wajah karakter perempuan berhijab tidak terlihat.
- Penyebab: dua hal. Pertama, karakter itu memang membelakangi kamera sesuai desain adegan (yang kiri menghadap kamera, yang kanan membelakangi), jadi wajahnya tidak digambar — itu benar. Kedua, bentuk hijab belakang di `engine/chars.js` (`chHatBack`) terlalu besar: 400 lebar x 410 tinggi (sampai pinggang), padahal kepala hanya 264 lebar dan bahu baju hanya 150 lebar — sehingga tampak seperti balon pink tanpa wajah yang menelan bahu dan badan atas.
- Perbaikan: `chHatBack` diubah jadi kubah seukuran kepala (lebar maks 300) yang menjuntai sampai garis bahu saja (bawah di cy+140 = 456, tepat di atas torso). Hanya fungsi itu yang disentuh; tidak ada file engine lain yang berubah.
- Verifikasi: demo dirender ulang (22,0 detik, 1080x1920, 30 fps) dan dua frame adegan HP dilihat langsung — hijab sekarang proporsional, bahu dan gaun ungu terlihat penuh, layar HP tetap terlihat dari sisi yang benar.
