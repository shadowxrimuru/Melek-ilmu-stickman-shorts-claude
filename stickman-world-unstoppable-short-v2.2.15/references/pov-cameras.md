# V3.2 point-of-view cameras: TPP and FPP (`engine/camera.js`, added at the end of the file)

| Mode | Camera | What is drawn |
|---|---|---|
| **TPP** (third-person) | Behind the character, slightly above and to one side (over-the-shoulder), looking where the character looks | The character from the **back** (`charFront(p, {..., view: 'back'})`: hair/hat/hijab from behind, backpack, cape, plain shirt back, no face) |
| **FPP** (first-person) | At the character's eyes, looking along the facing direction, with walk bob, sway and a little roll | The character's own body is **not** drawn; draw the hands with `chFppHands(g, W, H, look, {t, walk, phase, raise})` as a screen overlay |

A character state is `{ pos:[x,y,z] (feet), yaw (deg, 0 faces -z, +90 faces +x), height (m, 1.7 adult, 1.12 child at s 0.66), moving 0..1, phase (walk cycles) }`. Get `moving` and `phase` from `walkAlong` in `anim.js`.

```js
import { povCam, blendCam, tppCam, fppCam, viewOfYaw } from './camera.js';
const state = (f) => ({ pos: [0, 0, zAt(f)], yaw: 0, height: 1.12, moving: 1, phase: phaseAt(f) });
const cam = povCam(f, 'tpp', state, { dist: 5.2, height: 1.2, lookAhead: 5, fov: 40 });   // follows with natural lag (smoothState)
const eyes = povCam(f, 'fpp', state, { fov: 58, pitch: -3 });
const glide = blendCam(cam, eyes, EASE.smooth(clamp01((f - 118) / 34)));                    // "into the eyes" transition
```
- `tppCam` options: `dist` (3 m for an adult; scaled by body height), `height`, `side` (over-the-shoulder offset), `lookAhead`, `lookY`, `fov`, `roll`. `fppCam`: `eye`, `headYaw` (look around), `pitch`, `fov` (50-62), `bob`.
- `povKeys(f0, f1, mode, stateAt, opts, step)` gives keyframes for `camFromKeys`, so POV shots can be mixed with `Cam` paths, `kick` and hand-held wobble.
- `viewOfYaw(yaw, camPos, charPos)` returns `{view: 'front'|'back', facing}`: use it whenever a character walks toward or away from the camera so the right card is drawn. Cards have no profile; sideways walking uses the front card with `facing` flipped.
- In the fallback renderer use a lens shift (`cam.shift`, about 190 px) so the HUD panel does not cover the action; in FPP shift less (about 120) so the hands stay on screen.

When to use: TPP for following a character (walking home, chasing, exploring, reveal of what is ahead); FPP for fear, suspense, discovery, "what the character sees" and jokes about perspective. Rules: never mix TPP and FPP in consecutive shots without a `blendCam` glide or a cut on action; keep FPP shots 2-5 s; fade the character card out as the camera passes into the head (about 18 frames) so the camera never sits inside hair; in FPP add `chFppHands` only when hands matter (holding an object, pointing, waving). Demo: `example/pov_demo/story.mjs` (9 s: TPP, glide into the eyes, FPP with hands).
