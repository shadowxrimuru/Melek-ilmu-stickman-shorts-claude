# Props in 3D (v1.10)

Every prop of the old 2D illustration library is a 3D mesh now. The old `drawThing` (`engine/illustrate.js`) is legacy; new stories use `prop3D`.

## Entry points

```js
import { prop3D, bird3D, soilBlock3d, PROP_KINDS } from '../../engine/props3d.js';
import { thing3d } from '../../fallback/kit.mjs';

// One prop, built + placed in one call:
S.mesh(thing3d('tree', {}, [2.3, 0, -3.9], 0.95));

// Or build the mesh, then place it yourself:
const m = prop3D('laptop', { on: true });
m.place({ p: [0, 0.8, 0], yaw: 15, s: 1 });
S.mesh(m);
```

`prop3D(kind, o)` — `kind` is one of `PROP_KINDS` (all 74 kinds below), `o` carries the kind's options. Props are built at the origin, standing on y = 0, facing +Z, at roughly 1 m tall unless the kind says otherwise; scale with `place({ s })`.

## All 74 kinds

Fruit & food: `apple`, `banana`, `orange`, `strawberry`, `watermelon`, `grapes`, `pineapple`, `pear`, `mug`, `bottle`, `plate`, `chest`.
Household & school: `book`, `key`, `clock`, `coin`, `lightbulb`, `desk`, `blackboard`, `poster`, `bookshelf`, `lamp`, `bench`, `fence`, `bed`, `plant`, `phone`, `tablet`, `laptop`, `tv`, `chair`, `sofa`, `signboard`, `broom`, `knife`, `nailclipper`, `lantern`, `streetlamp`.
Nature & scenery: `tree`, `pine`, `cloud`, `mountain`, `house`, `flower`, `rock`, `mushroom`, `sun`, `moon`, `cactus`, `fish`, `butterfly`, `bird`, `ball`, `snake`, `mosquito`, `ghost`, `heart`, `seed`, `sprout`, `riceYoung`, `riceGrown`, `riceRipe`, `sapling`, `paddyField`, `seedChar`, `root`, `rockCrack`, `soilCut`.
Vehicles & places: `car`, `mosque`.

Plus `bird3D(o)` (a bird with flapping wings) and `soilBlock3d(o)` (the 3D soil diorama — grass top, layered back wall, side walls, floor, optional rocks; see below).

## Special options per kind

- `root { t, glow }` — a root growing down; `t` 0..1 is the growth, `glow` lights the tip gold (when it finds water).
- `rockCrack { crack, split }` — a rock with a crack line; `crack` 0..1 grows the crack, `split` 0..1 opens the split.
- `seedChar { mood, headband, arms, armWave }` — the personified seed (a face on a grain); moods `happy` / `sad` / `tired` / `determined`; `headband: true` adds the red headband; `arms` 0..1 raises the arms, `armWave` 0..1 waves one arm.
- `clock { time }` — `time` is `[hours, minutes]`; the hands are set from it.
- `mosque`, `streetlamp`, `lantern`, `tv` — `{ on: true }` lights them (glowing windows / lamp / screen).
- `butterfly { flap }` — `flap` 0..1 opens the wings.

## The soil-block diorama

`soilBlock3d(o)` builds the cross-section as a real 3D box the camera looks into: grass on top, a layered brown back wall, side walls and a floor. Seeds, roots and rocks sit inside it (at z ≈ −0.15, close to the back wall, so they read as "in" the soil). The old 2D `cutaway()` (screen-space) is legacy; `drawCard` in `engine/crossSection.js` stays for text/UI cards only.

```js
// One frame of the diorama (from example/3d_demo/story.mjs):
const m = soilBlock3d({ rocks: true });
m.merge(prop3D('seedChar', { mood: 'happy' }).place({ p: [-0.35, 0.55, -0.15], s: 0.11 }));
m.merge(prop3D('root', { t: 0.6 }).place({ p: [-0.35, 0.55, -0.13], s: 0.09 }));
m.merge(prop3D('rockCrack', { crack: 0.8, split: 0.4 }).place({ p: [0.4, -0.1, -0.15], s: 0.11 }));
S.mesh(m);
```

## Painter's-sort rule (the most common prop bug)

`drawMesh` sorts faces by `View.depth` of the face centroid, and the view axis tilts slightly down — so a detail below its backing face's centroid loses depth and gets covered. A surface-mounted detail (door, screen, label, tray, clock face, poster pin) must protrude enough to beat `Δy × ~0.13`, or it will be hidden by the face behind it. When a prop detail is invisible, check the protrusion before anything else. (This is how the house door was fixed: the door was only 0.03 m proud of the wall and the wall's centroid is 0.4 m above the door's, so the wall won the sort; protruding the door 0.08 m fixed it.)

## Two engine gotchas (found while converting)

- **`cyl` / `cone` ignore `o.tf`** — only `box` / `frustum` apply it. A cone that needs to point somewhere other than straight up must be built in a temp mesh, rotated with `eulerMat(0, 0, rzDeg)`, and merged — see the `coneDir` helper in `props3d.js` (used for sun rays, fish tail, bird beak/tail, knife tip, heart bottom).
- **`eulerMat` takes DEGREES, not radians.** A tilt passed in radians (≈1°) is essentially zero. (This is why the first sprout leaves, plant leaves and rice blades stood straight up.)

## Test sheet

`node tools/prop3dsheet.mjs` renders every kind in `PROP_KINDS` (plus the bird and a soil-block diorama with two seedChars + roots) into `example/prop3d_demo/` (`prop-sheet.webp`, `soil-block.webp`). The framing fits both the vertical fov (40°) and the horizontal fov (aspect-corrected), and the camera is raised so flat props (plate, coin, book) read instead of going edge-on. Look at the sheet before using a new kind in a story.
