# V3 camera-move library (`engine/camera.js`)

Goal: every shot moves, and no two shots in a row move the same way. All moves compile to keyframes for `camFromKeys` in `motion.js`, so smootherstep glides, spline paths, creeping holds and impact kicks keep working.

## Quick use
```js
import { Cam, camMove, shotMove, pickMove, MOVES, hfovOf } from './camera.js';
const KEYS = Cam.start({ pos: [0, 2, 8], look: [0, 1.6, 0], fov: 40 }, 120)   // shot starts at frame 120
  .hold(10).zoomIn(30, { by: 0.75 }).panRight(36, { deg: 8 }).kick(0, 0.04).keys();
export const camAt = (f) => camMove(KEYS, f, { handheld: 0.3, kicks: [{ f: 190, a: 0.05 }] });
```
`Cam.start(state, f0)` takes `{pos, look, fov, roll}`. Each method takes a frame count `n` and moves from where the previous one ended. `.keys()` returns the keyframes, `.end()` the last frame, `.kicks` the impact shakes added with `.kick(offset, a)`.
One-liner per shot: `shotMove(start, f0, f1, 'orbit')` (name from `MOVES`, or a `(cam, n) => ...` function) builds hold, move, hold.

## Moves
| Call | What the viewer sees | Use it for |
|---|---|---|
| `zoomIn(n,{by:.75}\|{to})` / `zoomOut` | Lens pushes in/out, perspective unchanged | Hook close-ups, quiet realisations, reveal of scale |
| `dollyIn(n,{m})` / `dollyOut` | Camera physically moves forward/back, parallax | Pushing toward a prop, pulling back to show the world |
| `dollyZoom(n,{m})` | Vertigo: subject steady, background stretches | The twist, a shock, "something is wrong" |
| `panLeft/panRight(n,{deg})` | Camera turns on the spot | Following a look or a walk, subject-to-subject |
| `tiltUp/tiltDown(n,{deg})` | Camera tips up/down | Reveal a tall thing (tower, bird taking off), look at the ground |
| `truckLeft/truckRight(n,{m})` | Camera slides sideways, subject stays framed | Walks, crowds, a reveal behind foreground objects |
| `pedestalUp/Down(n,{m})` | Camera rises/sinks straight | Gentle height change, peeking over things |
| `craneUp(n,{m,back})` / `craneDown` | Rise while looking at the subject, optional pull back | Establishing reveals, epic ending |
| `orbit(n,{deg})` | Camera arcs around the target (deg>0 = camera swings right) | Hero moment, 360 feel, bird landing |
| `whipPan(n,{deg,dir})` | Fast pan with a settling roll | Transitions between places, comedic snap |
| `roll(n,{deg})` | Dutch tilt | Tension, drunk/dizzy, wrong-ness |
| `lookTo(n, target)` | Re-aim at a new subject | Rack pan between two characters |
| `follow(n, subjectEnd)` | Camera tracks a moving subject | Birds in flight, chases |
| `goTo(n, {pos,look,fov,roll}, {path, ease})` | Anything custom (`path` = via-points for curves) | Hand-designed moves |
| `kick(offset, a)` | Flip-shake on an impact frame | Stamps, crashes, stings |

Eases (`ease:`): `smooth` (default glide), `easeOut` (fast start, soft landing: whips, bursts), `easeIn`, `back` (overshoot, pops), `anticip` (wind-up).

## Pick by story beat
- **Hook (frame 0)**: start tight (zoom/dolly in 10-20 frames), then pull out to the wide as the setup sentence lands.
- **Setting / escalation**: alternate families: truck, then push, then orbit, then pan. `pickMove(i, prevMove, mood)` does the rotation for you (`mood`: calm / tense / reveal / impact).
- **Doubters / reaction**: small dutch roll + push-in.
- **Pivot ("But when...")**: `whipPan` or a fast `dollyIn` with `easeOut`.
- **Twist line**: `dollyZoom` or hard push-in with `kick`, matching the sting.
- **Payoff**: `craneUp` + `zoomOut` or a slow `orbit` while the last word plays.
Rule of thumb: 20-30 s short = 6-10 shots, at least 5 different move types.

## Rules of the 9:16 frame
- Vertical fov 40 gives only about 23 degrees of horizontal view (`hfovOf(fov)`). A pan wider than that replaces the whole picture: keep subject-to-subject pans at 6-15 degrees, use `whipPan` or a cut for bigger turns.
- Keep dolly end distance above about 1.5 m from the subject (`dollyIn` already stops 0.6 m short of the look point).
- Moves of 30-60 frames feel natural; under 12 frames reads as a whip; over 90 frames drifts (use hold + creep instead).
- Cameras must not pass through railings, roofs or bushes: re-check with the stills sheet (4.6).
- `handheld` in `camMove`: 0 = locked, 0.2-0.4 = steady, 1 = documentary. Use 0 for clean cartoon shots and 0.3 for a living feel.

## Audit before rendering
`node camcheck.mjs web/story.js` prints one row per shot (move type, fov change, travel) and warns about: same move twice in a row, locked-off shots over 24 frames, fast cameras, pans wider than the frame. Flip-shakes and deliberate whip glides can trigger the "fast turn" warning; that is expected. `example/camera_variety/cams_variety.js` re-blocks the soldier story with 7 different move types as a worked example.

## Sound sync (extends 4.7)
Whoosh SFX on `whipPan`, `craneUp` and fast `dollyIn`; low thud on `kick`; a rising tone under `dollyZoom`. Cue frames come from `CamPath.log` (`{tag, a, b}` per segment).
