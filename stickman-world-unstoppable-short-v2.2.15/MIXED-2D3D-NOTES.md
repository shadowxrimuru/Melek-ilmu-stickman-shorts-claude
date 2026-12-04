# Mixed 2D/3D — Characters back to 2D, world stays 3D (v1.15)

Ade's decision, 28 Nov 2026: **karakter kembali 2D, benda/alam tetap 3D**.
Characters go back to the original 2D drawing engine; props, mountains, sea,
land, rice fields and roads stay 3D. The 3D character code (char3d.js, 4D
hair) is NOT deleted — it stays in the skill as an alternative path, per
Ade's additions-only rule.

## What went back to 2D

- `fallback/kit.mjs`: `person()` (the 2D character from `engine/chars.js`)
  is the default character path again; `person2d` is the same function
  spelled out. `person3d()` still exists and still works, but nothing in
  the default path calls it. Header comment in kit.mjs documents this.
- All 24 costumes, poses, faces, walk cycles and hair styles come from the
  2D engine again — including the v1.5 neck fix (neck is skin-coloured and
  joined to the torso; the head never floats) and the v1.12 hairline rule
  (the top of the forehead is always covered by a natural hairline).
- The 2D hair catalogue was extended to the v1.12–v1.14 style names
  (`CH_HAIR2D` in `engine/chars.js`): sidepart, quiff, pompadour, undercut,
  twoblock, comma, curtain, buzz, crop, wolfcut/wavy, topknot, bowl,
  kidspiky, kidcurly, kidbuns, lowbun, grandpa, balding, grandma-bun,
  grandma-bob, cepak, flattop. Front variants added in `chHair`
  (raised quiff/pompadour dome + tuft, low buzz/cepak dome, wavy side
  locks, bowl straight fringe, topknot bun, kidbuns two buns, lowbun
  dome-only, balding crown crescent, flattop trapezoid). Back-view
  variants added in `chHair` (back) and `chHairBackView` (balding side
  ring, lowbun nape bun, kidbuns, topknot).
- The 3D strand system (v1.14, ribbons/tubes/sway) was NOT moved to 2D.
  2D hair is drawn in the skill's 2D style: dome + hairline + strand
  lines + sheen. It is neat and varied, and the forehead stays covered.

## What stays 3D

- Everything in `engine/props3d.js` and `engine/mesh3d.js`, unchanged:
  props (desk, blackboard, chair, bench, bookshelf, plant, book, tree,
  flower, cloud, sun, butterfly, cat…), terrain (`valley`, `ridge`,
  `river`, `roadHill`, `paddyTerrace`, `beach`, `ocean`, `wave`,
  `forest`), and the v1.11 living-terrain height functions (`valleyH`,
  `beachH`, `roadPath`).
- The room shell (`roomShell` in kit.mjs) is still the 3D room.

## How a 2D character stands in the 3D world

- `personGround(f, tl, base, hFn, scale)` (kit.mjs): takes an actor
  timeline, reads its position with `tl.at(f)`, draws the 2D card with
  `person()`, and returns `{ img, p, s }` for `Stage.sprite()`. The
  ground point is `[x, hFn(x, z) + 0.03 + jumpLift, z]` — the SAME height
  function the terrain mesh is built from (`valleyH`, `beachH`, or a
  constant for flat ground / a terrace top), so the card's feet land
  exactly on the ground. `Stage.sprite()` places the card feet-anchored
  (the card's feet are at 960/1000 of its height) and depth-sorts it
  against the 3D meshes: a desk in front of a student really hides the
  student's legs, a nearer walker really passes in front of a farther one.
- Scale: 1 = 2.25 m tall; a `child` body auto-scales to 0.78 unless a
  scale is given.
- Facing: `tl.at(f).view` is `'front'` unless the character's forward
  vector points away from the camera (dot < −0.35 → `'back'`); sideways
  walking uses the front card, so a farmer walking along a bund still
  shows his face. Idle characters use the rest yaw (180 = facing camera).
- Sort-depth gotcha (found in the demo, Beat D): a big ground mesh is
  sorted by its CENTROID. The beach mesh's centroid (z 3.5) is nearer the
  camera than the walkers, so the sand was drawn over their legs. Fix:
  `put2d()` in the demo passes `{ bias: -2.5 }` to `Stage.sprite()` for
  the beach walkers, pulling their sort depth in front of the beach mesh.
  The same trick applies anywhere a character walks on a wide ground mesh
  whose centroid is nearer than the character.

## Bugs found and fixed while making this version

1. **Diagonal shadow band across the forehead (kidbuns, topknot).**
   `chHairDetail()` builds ONE clip path from all hair shapes. A bare
   `g.ellipse()` in a non-empty path joins the previous subpath's end to
   the ellipse start with a straight line — for kidbuns that line ran
   from the dome's bottom-left corner across the forehead to the bun.
   The clip region then included that triangle, filled with the dark end
   of the hair gradient. Fix: new helper `chEllShape(cx, cy, rx, ry,
   rot)` — `moveTo()` to the ellipse start first, then `ellipse()`.
   All new ellipse shapes (front and back, `chHair` and
   `chHairBackView`) use it. The pre-existing shapes that use `chTuft`
   were already safe (tufts `moveTo` first).
2. **Balding read as a white headband (twice).** First version: a thick
   straight band across the forehead + triangular sideburns = a headband
   with earmuffs. Second version: a thinner crescent + temple ellipses =
   still a headband. Final version: a thin crescent hugging the CROWN —
   outer edge = the head's own top arc (shares the head outline, no
   double line), inner edge = the hairline 14 px below; no side patches.
   Reads as a balding elderly man.
3. **Wavy side locks read as dark flags at the ears.** The old tufts
   were 70 px long, 20 wide. Shortened to 30 px, width 14 — short locks
   hugging the head.
4. **Classroom framing.** The 2D cards are 1.35 m wide (transparent
   margins included). At the old fov 45 the left student and the teacher
   were half out of frame. Fix: classroom camera fov 50, z 7.7; students
   moved to x ±0.85 (directly in front of their desks), which also
   cleared the teacher at x −2.2 from behind the left student.
5. **Beach walkers overlapped into one blob.** The body_terrain spacing
   (0.6 m apart in x) was made for 0.5 m-wide 3D characters. The second
   walker now walks a shorter, lower path and lags behind (see #4 above
   for the sort-depth part of the same beat).

## Demo

`example/mixed2d3d_demo/` — 31 s, 930 frames, genre education, EPS 115.
Beat A sawah bertingkat (farmer on the bund, hijab woman + child planting);
Beat B kelas (teacher + 3 students at 3D desks, blackboard, bookshelf);
Beat C keluarga (ayah sidepart, ibuHijab pasmina, kakek peci + elder +
kumis, anakLaki bowl, anakPerempuan kidbuns); Beat D pantai (two walkers
on the sand, 3D ocean + barrel wave). Rendered from the skill's own
engine (`node fallback/render_segments.mjs example/mixed2d3d_demo/story.mjs
out/mixed2d3d_demo --blur 2`); output is `out/mixed2d3d_demo/silent.mp4`.
Every beat was checked frame by frame (f150/f390/f620/f850) after the
fixes above; see the v1.15 report for the per-beat results.

## Limits (honest)

- 2D characters are flat cards: they cannot turn in 3D, so a character
  walking away shows the flat back card (correct, but less rich than the
  3D back view), and a character seen from a low camera angle still
  shows the same card — no foreshortening.
- The sort-depth bias is per-sprite and hand-tuned; a character walking
  across a wide ground mesh may need its bias adjusted (see above).
- Pompadour and quiff read almost the same from the front (both are a
  tall front tuft); cepak and buzz are near-identical (both are short
  crops) — that is honest variety at the 2D style's resolution.
- The hijab front is a bit boxy/squared at the bottom (pre-existing 2D
  hijab shape, unchanged since v1.2).
- The beach wave's foam is still a bit ball-like (pre-existing, v1.11).
- The demo has no audio (all skill demos so far are silent).
- The sawah beat's foreground is a large empty tan patch (the
  paddyTerrace front apron, pre-existing prop).
- The classroom's red curtain reads as a red pillar next to the window
  (pre-existing roomShell dressing).
