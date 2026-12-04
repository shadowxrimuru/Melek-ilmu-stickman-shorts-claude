# Seed cycle — siklus biji (v1.7)

Make an educational video about a seed growing: a farmer walks through a
rice field (sawah) sowing seeds, and one seed grows step by step into rice
(or a tree). The pieces are in `engine/illustrate.js` (the drawings),
`engine/anim.js` (`growStage`, `seedFall`), the `sawah` preset in
`references/scene-dressing.md`, and the education genre in `engine/genres.js`.
Worked example: `example/seed_demo/story.mjs` (31 s).

## The stages

### Rice (padi)

| # | Stage | Kind | Rough age | What changes |
|---|---|---|---|---|
| 0 | Biji | `seed` | Hari 0 | One golden grain, husk lines |
| 1 | Kecambah | `sprout` | Hari 7 | Two small leaves on a stem, soil mound |
| 2 | Padi muda | `riceYoung` | Hari 30 | Bright-green fan of young leaves |
| 3 | Padi dewasa | `riceGrown` | Hari 60 | Taller, darker, more tillers |
| 4 | Menguning / panen | `riceRipe` | Hari 120 | Golden stalks, drooping grain panicles |

### Tree (pohon)

| # | Stage | Kind | What changes |
|---|---|---|---|
| 0 | Biji | `seed` | Same grain |
| 1 | Kecambah | `sprout` | Same sprout |
| 2 | Anakan | `sapling` | Thin trunk, small round canopy |
| 3 | Pohon | `tree` | The existing big tree (darker, taller) |

The stages must read as different plants at a glance: colour (gold →
green → gold again for rice), height, and leaf count all change. Check the
stills sheet before the long render.

## The helpers (`engine/anim.js`)

```js
import { growStage, seedFall } from '../../engine/anim.js';
// five rice stages spread over frames 300..620
const { stage, k } = growStage(f, 300, 620, 5);
// stage 0..4, k 0..1 eased progress inside the stage
const KINDS = ['seed', 'sprout', 'riceYoung', 'riceGrown', 'riceRipe'];
const SIZES = [0.12, 0.22, 0.35, 0.5, 0.62];
// a seed released at frame 62, lands 18 frames later
const drop = seedFall(f, 62, 18); // { t, y (0..1, accelerating), landed }
```

Growth is a swap, not a stretch: draw the previous stage with alpha `1-k`
and the new stage with alpha `k` and scale `0.6 + 0.4*k`, both anchored at
the same ground point. The plant grows out of the ground; it never snaps
between drawings. `S.sprite` takes `o.alpha`, `o.sx`, `o.sy` for this.

## Building the scene

**The field (outdoor, no `roomShell`).** The fallback renderer has no
outdoor shell, so build the ground from quads: `skyGrad` for the sky, one
big ground quad (muddy green-brown), water plots as lighter blue quads, and
bund (pematang) strips as thin brown quads between them. Distant scenery
(mountain, cloud, sun, house, tree) goes on vertical sprites at z ≈ -3.9.
Rice rows stand in the water plots. Use the `sawah` preset in
`references/scene-dressing.md` (≥5 props, 3+ in background/midground).

**The farmer.** Use the ready costume `CH_COSTUMES.petani` (straw hat,
tunic, boots) with `buildActor`. Walk with `walkAlong` distances (STRIDE
walk 0.9 m per cycle × actor scale). While he walks he carries the seed
basket: arm layer `pose` with `pose: 'hold'`. To sow, stop (idle) and swing
the right arm — arm layer `wave` — while 3 seeds drop from his hand with
`seedFall` (stagger the releases a few frames apart, scatter the landing
x a little). The seeds stay on the ground where they land.

**The time-lapse.** Pick one sown spot as the focus (the middle one, so the
audience saw the seed land there). Hold the camera still, grow the plant
with `growStage`, and label each stage with the motion-graphics `timeline`
(`engine/motiongfx.js`: one dot per stage, sub-label with the day count)
plus a `counter` for the last days (100 → 120) as the rice ripens. One graphic idea per shot: the
timeline sits on the left and the counter sits low at the bottom, only while the rice is ripe.

**Genre.** Use the `education` genre (`engine/genres.js`): bright sky,
`sign` title cards, no fog, no lightning. The education story beats fit:
question → fact 1 (sowing) → fact 2 (growth) → common mistake (planting
too deep / too dry) → recap + quiz question.

## Example shot plan (31 s, 930 frames)

| Frames | Shot | What happens |
|---|---|---|
| 0–299 | Menabur | Farmer walks across the sawah, sows at three stops; seeds fall and land |
| 300–629 | Tumbuh | Time-lapse at the middle spot: seed → sprout → young → grown → ripe; timeline + day counter |
| 630–929 | Pohon + panen | A second seed grows into a tree; ripe rice rows; farmer waves, closing title |

## Seed cycle checklist (in addition to the earlier checklists)

1. Every stage is checked on the stills sheet (`tools/illsheet.mjs`): the
   five rice stages and the three tree stages each read differently.
2. Growth uses `growStage` with scale + crossfade — no stage pops in at
   full size.
3. Seeds fall with `seedFall` (accelerating, staggered) and land where the
   growth later happens.
4. The farmer uses `CH_COSTUMES.petani`; walk distances match the stride
   (actioncheck clean).
5. The sawah preset dresses the scene (≥5 props); no bare ground wider
   than ~1.5 m in frame.
6. Timeline labels name the real stage and day count; no invented numbers.
