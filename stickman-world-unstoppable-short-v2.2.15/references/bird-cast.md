# V3 bird cast (`engine/bird.js`)

Birds are one animal in the V3 illustration library (`illustrate.js`, `references/illustration-library.md`): `drawThing(p, 'bird', opts)` forwards to `birdFront`. Read this file only when a bird is a character; for any other prop, scenery, animal or text use the illustration library.

Natural-looking birds drawn as flat 2D transparent cards (same contract as `stickmanFront`), standing in the same 3D world. They are not 3D models and keep the kit's look: thick ink outline, flat colour, restrained cel shading.

What makes them read as real birds: body in profile with a teardrop shape and scalloped belly feathers; layered wings (secondaries, fanned primaries, covert rows) that fold, spread and flap; fanned tail feathers; a real beak (upper and lower mandible that open, hooked on parrot and eagle, nostril and highlight); an eye with iris ring, pupil and catchlight and a real lid for angry/sad; backward-bending legs with scaled tarsus, toes and claws.

## Species (`species:`)
`sparrow` (brown, small), `pigeon` (grey, iridescent neck), `crow` (black, heavy beak), `parrot` (green, red cap, hooked beak, long blue tail), `robin` (orange breast), `cardinal` (red crest, black mask), `eagle` (white head, yellow hooked beak, stern by default). Override any colour per character with `colors: { body, belly, wing, prim, head, beak, leg, iris, ... }`. Add a species by adding an entry to `BIRD_SPECIES` (copy `sparrow`, change colours, `size`, `beakLen`, `beakDepth`, `hook`, `tailLen`, `crest`).

## Options
`birdFront(p, opts)` with: `species`, `expr` (neutral, smile, happy, sing, laugh, grin, shock, angry, stern, sad, nervous, squint, sleep, snore), `blink`, `look` (-1..1), `facing` (1 = right, -1 = left), `wing` (fold, half, spread, up, down) or `flap` (0..1 phase), `wingAngle`/`wingSpread` (manual), `head` (neutral, up, down, sing, tuck), `peck` (0..1), `beak` (0..1 open), `headTilt`, `tilt`, `pitch` (deg), `gait` (walk, hop) with `step` (0..1), `bob`, `lift` (flight height, same units as `bob`), `puff` (fluffed 0..1), `colors`.
Helpers: `birdFlap(f, f0, hz)` flap phase (songbird 4-8 Hz, crow about 3, eagle 1.5-2), `birdStep(f, f0, hz, stride)` returns `{phase, dist}` for walks and hops, `birdIdle(f, seed)` returns `{bob, tilt, headTilt}` (breathing, tail-bob, quick head cocks). Use `birdIdle` on every perched bird so nothing freezes.

## Actor in story.js
```js
const BIRD = (T, species, o, pos, extra = {}) => ({ key: 'bird' + species + JSON.stringify(o), draw: (p) => T.birdFront(p, { ...o, species }), x: pos[0], y: pos[1], z: pos[2], s: 0.42, ...extra });
// perched, blinking, looking around
const id = T.birdIdle(f, 4); out.push(BIRD(T, 'robin', { ...Object.fromEntries(Object.entries(id).map(([k, v]) => [k, q(v, 3)])), blink: blinkAt(f, 4), expr: 'sing' }, [x, DECK, z]));
// flying across: position from a spline, flap phase from the frame
out.push(BIRD(T, 'crow', { flap: q(T.birdFlap(f, 120, 3), 2), lift: 0.14, facing: 1 }, [px, py, pz], { blob: false }));
```
Build the card key from `q()`-rounded values (same rule as stickmen) so the canvas redraws only when the pose changes. The bird art sits in the lower 55 % of the 600x1000 card, so scale with `s`: 0.3-0.5 for songbirds, 0.6-0.8 for an eagle; stickmen stay at `s` 1. Keep this cartoon scale consistent across shots.

## Motion recipes
- **Perched**: `birdIdle` + `blinkAt`; peck: ramp `peck` 0 to 1 over 6 frames and back, with a 2-frame beak open.
- **Hop**: `gait:'hop'`, `step` from `birdStep` at 2-3 Hz; the card lifts and the feet leave the ground by itself.
- **Walk**: `gait:'walk'`, `step` at 1.5-2.5 Hz, move x by `dist` so feet stay planted.
- **Take-off** (about 20 frames): anticipation (`wing:'down'`, `puff` 0.3, 4 frames), then `flap` at full rate with `lift` easing 0 to 0.15 using `M.easeOut` and `pitch` -10.
- **Flight path**: `spline()` from `motion.js` for position; set `facing` by travel direction; add 0.02 m vertical bob at the flap rate.
- **Landing**: slow flap to 1.5 Hz, `lift` back to 0 with `M.back`, `wing:'half'` for 4 frames, then `wing:'fold'` and a small hop.
- **Glide**: `wing:'spread'`, `lift` constant, slow `tilt` of 3-6 degrees.
- **Singing / alarm**: `expr:'sing'` plus a 6-frame head bob; `shock` with `wing:'half'` for a startle.
- **Sleep**: `expr:'sleep'` (head tucks automatically), `puff` 0.3, slow `bob`.
Birds are 2D billboards: they turn toward the camera like stickmen. Flip with `facing`; for a bird flying toward or away from camera, use a quick cross-fade or a cut instead of a turn.

## Audio cues for `audio.py`
Soft flutter bursts on take-off and landing (high-pass noise, 80-120 ms, repeated at the flap rate), chirp or caw as a short pitched blip (songbird 3-5 kHz, crow 600-900 Hz with noise), small tick on each hop, rustle on `puff`. Keep SFX at or below 50 % of the voice (mix.py enforces it).

## Test sheet (required before a new bird goes into a story)
`node birdsheet.mjs stills/birds.png sparrow,crow` renders each species in 8 poses. Look at it and fix clipped tails or beaks (the card is 600 px wide; large `size` plus long `tailLen` can clip) before rendering the film.
