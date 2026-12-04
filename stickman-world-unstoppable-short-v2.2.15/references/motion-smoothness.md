# V3.1 smooth motion (`engine/anim.js`)

Nothing may snap. Camera moves were already smooth; this makes characters, props and effects smooth too. All helpers are pure functions of the frame number.

| Need | Use |
|---|---|
| Character changes pose or face | `actorOpts` keyframe lists; every change glides over 14 frames with a gentle start and a 2-3 % overshoot (`settle`). Longer dur for big moves. |
| Any value that eases between keys | `track(f, [[0, a], [30, b, 'smooth', 20]])`, `tween(f, f0, f1, a, b, ease)`; eases: smooth, inOut, out, in, back, elastic, settle, anticip |
| Springy settle (props landing, signs dropping) | `spring(f, f0, from, to, freq, zeta)` (zeta 0.3-0.5 bouncy, 1 none) |
| Walking | `walkAlong(f, f0, f1, x0, x1)` gives x, phase, weight; pass phase and weight to `actorOpts({walk})` so feet are planted and the cycle eases in and out |
| Standing still | automatic: `idleLife` adds breathing, weight shift, small head drift, eye darts, blinks (`blinkAmt`) |
| Parts that trail (hats, bags, signs held in hand, tails) | `lag(fn, f, 3)` samples the same motion a few frames late (follow-through) |
| Bouncing prop | `bounce(f, f0, h, T)` returns y, squash and stretch |
| Prop appears | `popIn(f, f0)` (anticipation + overshoot), never an instant pop |
| Scenery and props at rest | `floaty(f, seed, amp, rot)` gentle float/sway; trees use `illSway` |
| Speaking character | `python3 tools/envelope.py voice.mp3 > work/env.json`, then `actorOpts({ env })` (lip flap follows the voice) |
| Camera | `camera.js` moves; add `--blur 3` in the fallback driver for sub-frame motion blur |

Audit: `node tools/motioncheck.mjs web/story.js` (story exports `ACTORS` and `TOTAL`) lists every pose parameter that jumps more than a limit in one frame. Fix by lengthening `dur`, adding an intermediate pose or a different ease. Big arm swings of about 160 degrees should take at least 14 frames.
Rules: 1) overlap actions (head turns a few frames after the body, hands settle after the arm), 2) every key has an ease, 3) pose holds are never perfectly still, 4) squash and stretch on landings, 5) props start and stop with overshoot, 6) the camera never moves in the same frame as a hard cut.
