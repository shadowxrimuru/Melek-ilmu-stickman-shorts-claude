# Characters in 3D (v1.10)

The same cast as before — the same 24 costumes, the same poses, the same faces — only the shape is 3D now. The old 2D card renderer (`charFront` / `robotFront` in `engine/chars.js`) is legacy; new stories use the meshes below.

## Entry points

```js
import { char3D, robot3D, char3DFromTimeline } from '../../engine/char3d.js';
import { person3d } from '../../fallback/kit.mjs'; // = char3DFromTimeline

// One static pose:
const mesh = char3D({ look: CH_COSTUMES.petani, pose: CH_POSES.wave, face: CH_FACES.smile });
mesh.place({ p: [0, 0, 0], yaw: 0, s: 1 });
S.mesh(mesh);

// Timeline-driven (the normal story path):
S.mesh(person3d(f, tl, base, scale));
```

`char3D(opts)` takes the same `{ look, pose, face }` inputs as the old `charFront`. `look` is a `CH_COSTUMES` entry (skin, hair, hat, outfit, accessories). `pose` is a `CH_POSES` entry (continuous numbers: `armL`/`armR` `{sh, el}`, `legL`/`legR` `{dx, lift}`, `headTilt`, `headNod`, `turn`, `lookX`, `lookY`, `crouch`, `sit`, `rot`, `sx`, `sy`). `face` is a `CH_FACES` entry (`happy`, `mouthOpen`, `brows`, `tear`, `sweat`, `blush`, ...). `moving` (0..1) swings the arms in the sagittal plane while walking.

## Scale and proportions

1 design px = 0.00225 m. A character is 1.8 m tall at scale 1 (the old 600×1000 card was 2.25 m; the mesh is a little shorter because the card included margins). Head centre y = 1.435 m, head radius 0.28 m. Shoulders (±0.175, 1.071, 0). Hips (±0.09, 0.693, 0). Upper arm 0.207 m, forearm 0.189 m. Thigh 0.31 m, shin 0.31 m.

The head is deliberately oversized (about 35–40% of character height) — the reference look. From the front the torso is 0.40 m wide against a 0.56 m head; from the side the torso is only 0.22 m deep, so the side profile is thinner than the front. That is a known limitation (see `3D-NOTES.md`); do not "fix" it by shrinking the head — the big head is the character's identity.

## How a character is built (`engine/char3d.js`)

- **Head group**: a sphere (r 0.28, slightly flattened) + ears + the face. The whole head group is rotated about the head centre by yaw (`turn`×30° + `lookX`×25°, clamped ±45°), pitch (`headNod`×1.5° + `lookY`×20°, clamped ±25°) and roll (`headTilt`).
- **Face**: small meshes parented to the head — eyes (spheres, with blink/happy-arc variants), brows (thin boxes), mouth (torus arc, or a flattened open-mouth ellipsoid + tongue), blush, sweat, tear, glasses / sunglasses / goggles / mask / mustache / beard / eyepatch / flower / freckles.
- **Hair**: dome patches, cones and limbs per style — short, side, bangs, spiky, curly, long, bob, ponytail, pigtails, afro, bun, mohawk, elder. **Hats**: straw, cap, beanie, peci, hijab (dome with a 100° face opening + a partial-cylinder drape + a forehead band), hardhat, chef, top, crown, wizard, cowboy, headband, grad, party, helmet (translucent sphere).
- **Torso**: a frustum (bottom 0.37 m, top 0.40 m, depth 0.20–0.22 m) + outfit details (zip, tie, collar, pocket, vest, bib, apron, lapel, patch, plate, stripes, hood) + accessories (scarf, bowtie, necklace, stethoscope, badge, lanyard, toolbelt, cape, backpack). A skin-coloured neck cylinder runs from inside the head (y 1.19) into the torso so the head never floats.
- **Arms**: shoulder → elbow → hand, two-bone limbs (`limb` in `mesh3d.js`). `sh`/`el` rotate in the frontal plane when standing still; while `moving` (0..1) the swing moves to the sagittal plane. Sleeves: long / short / none. Hands are small spheres (gloves).
- **Legs**: hip → knee → foot, two-bone IK (`ikKnee` in `mesh3d.js`) with the knee pushed forward (+Z local). `dx` = fore-aft swing along the facing direction, `lift` = foot raised. Trousers long / shorts / capri; skirt / sarong are frustums. Shoes: sneaker / boots / sandal / formal / none.
- **Fall / squash**: `rot` rotates the whole mesh about the feet; `sx`/`sy` squash-and-stretch about the feet.

## Yaw convention (read this before debugging a facing bug)

The timeline yaw is the 2D facing `[sin(yaw), -cos(yaw)]` — yaw 180 = facing the camera at +Z, yaw 90 = facing +X. The mesh is built facing +Z and `Mesh.place` rotates by `Ry(yaw)`, which maps +Z to `[sin(yaw), cos(yaw)]`. Those two facings differ by a reflection in Z, so `char3DFromTimeline` places the mesh with **`yaw: 180 - s.yaw`**. This is correct for all yaw values (verified at 0/90/180/270). Do not "fix" it by passing the raw yaw — the character will face away from the camera in idle poses.

## Back views

There is no back-view drawing any more. The back of a character is the same mesh seen from behind: no face, hair and backpacks visible, hijab drape and long hair cover the back of the head. `view: 'back'` / `heldView` / `thingV` are legacy 2D and are not needed for characters.

## Test sheet

`node tools/char3dsheet.mjs` renders all 24 costumes front + back, 6 poses, 6 face close-ups into `example/char3d_demo/` (`front-sheet.webp`, `back-sheet.webp`, `pose-sheet.webp`, `face-sheet.webp`). Look at the sheets before using a new costume in a story.
