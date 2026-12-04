# V3 illustration library (`engine/illustrate.js`)

Draw anything the story needs to show as a transparent 2D card inside the 3D world: fruit, objects, scenery, animals, birds and styled text. Same contract as the stickmen (600x1000 design canvas, `p.g` is the 2D context), so cards drop into the existing actor system, billboard to the camera and get the soft contact shadow.

## Two looks (`style`)
- `'painted'` (default): radial gradients, specular highlights, speckle and fur/vein texture, soft cel shadow, thin outline in a darker tone of the fill. Reads as a more realistic illustration.
- `'toon'`: flat colour, one shade crescent, bold black ink. Matches the stickmen exactly.
Pick one look per prop family and keep it for the whole film. Both are strictly 2D.

## Catalogue (`ILL_KINDS`)
| Group | Kinds | Item options |
|---|---|---|
| Fruit | apple, banana, orange, strawberry, watermelon (slice), grapes, pineapple, pear | `color`, `seed` (texture dots) |
| Objects | book, mug, key, clock, coin, bottle, lightbulb, chest | book/mug/key/bottle/chest `color`; mug `steam:false`; clock `time:[h,m]`; coin `symbol`; lightbulb `on:false`; chest `open:true` (glow) |
| Scenery | tree, pine, cloud, mountain, house, flower, rock, mushroom, sun, moon, cactus | `color`; pine `snow`; flower `petals`; rock `moss` |
| Animals | cat, dog, rabbit, fox, fish, butterfly, bird | quadrupeds: `colors:{body,belly,patch,nose,socks}`, `step` (0..1 walk phase), `blink`; butterfly `flap` (0..1 wing close); bird: all `birdFront` options (see `bird-cast.md`) |
| Furniture (v1.3) | desk, blackboard, poster, bookshelf, lamp, bench, fence, bed, plant | desk/blackboard/bookshelf/bench/fence/bed `color`; poster `color` (header band); lamp `color` (shade), `on:false`; plant `color` (leaves); bookshelf `seed` |
| Seed cycle (v1.7) | seed, sprout, riceYoung, riceGrown, riceRipe, sapling, paddyField | all `color`; swap the growth stages with `growStage()` (`engine/anim.js`) and drop seeds with `seedFall()` — see `references/seed-cycle.md` |
| Cross-section (v1.9) | seedChar, root, rockCrack, soilCut | `seedChar` `mood` (`happy`/`sad`/`tired`/`determined`), `arms:false`, `armWave` 0..1, `headband:true`; `root` `t` 0..1 (drive with `rootGrow()`), `glow` 0..1; `rockCrack` `crack`/`split` 0..1; `soilCut` `color` (topsoil) — see `references/cross-section.md` |

## Calling it
```js
// in story.js actors (T is the toon module, q() rounds for the card key)
out.push({ key: 'apple' + sty, draw: (p) => T.drawThing(p, 'apple', { style: sty }), x, y: DECK, z, s: 0.5 });
out.push({ key: 'clock' + q(f / 6, 0), draw: (p) => T.drawThing(p, 'clock', { time: [3, (f * 0.5) | 0 % 60] }), x, y: DECK + 1, z, s: 0.6, blob: false });
// swaying tree: skew around the trunk base
out.push({ key: 'tree' + q(T.illSway(f, 1), 1), draw: (p) => T.drawThing(p, 'tree', { skew: T.illSway(f, 1) }), x, y: GROUND, z, s: 2.2 });
```
Options for every item: `style`, `scale`, `fitW`/`fitH` (default 520x620 design px), `anchor` (`'ground'` = bottom at the card's feet line, `'center'`), `dx`/`dy`, `rot` (deg), `flip`, `sx`/`sy` (squash/stretch), `skew` (deg sway around the base), `seed`. Unknown names throw an error that lists the valid kinds.
Helpers: `illSquash(t, amt)` gives `{sx, sy}` for a bounce or landing (t 0..1), `illSway(f, seed, amp)` gives a wind sway angle.
Keys: build the card key from the style, the kind and every rounded animated value, so the canvas redraws only when the picture changes.

## Text cards (`T.drawText(p, text, opts)`)
Styles: `title` (extruded glossy lettering), `sign` (wooden board with nails), `carved` (stone slab, engraved), `neon` (glow), `hand` (slanted script with underline), `stamp` (rotated red stamp), `arc` (text on a curve), `plain`. Options: `size` (auto-shrinks to fit), `color`, `y` (design px, default 480), `dx`, `rot`, `maxW`, `font`, `arcR`. Multi-line with `\n`. Text is never mirrored. Boxed styles (sign, carved, stamp) keep 450 px of text width so the board fits the card. The fonts are system fonts with fallbacks (Impact, Arial Black, Arial); if the render machine lacks them the fallback is used, so look at the stills sheet.
Use text cards for words that belong to the world (a sign on the bridge, a carved message, a price, a date). They are not captions or subtitles, and no subtitle files are produced.

## Adding something new (a pumpkin, a car, a lantern, ...)
```js
ILL.pumpkin = { w: 320, h: 280, draw(g, o) {
  const c = o.color || '#f08a2a';
  ilFill(g, ilEllP(160, 150, 130, 105), c, [30, 45, 260, 210], o);          // body (path, base colour, bbox for the gradient, options)
  ilClipDo(g, ilEllP(160, 150, 130, 105), () => { /* ribs, texture clipped to the body */ });
  ilStroke(g, [[160, 50], [168, 20]], 12, '#5a3a1e');                       // stem
  ilLeaf(g, 172, 34, -0.4, 80, 22, '#4f9a3a', o); ilSpec(g, 100, 100, 18, 36); // leaf, highlight
} };
```
Rules for new items: local space is `w` x `h`, origin top-left; pass the `o` options object through to `ilFill` so `style` is honoured; shapes are built from the helpers (`ilFill`, `ilEllP`, `ilBlob`, `ilLeaf`, `ilStroke`, `ilClipDo`, `ilSpec`, `ilGlow`, `ilRnd` for seeded texture); give every item a believable colour variation (highlight + shadow + texture) rather than a flat fill; keep names prefixed `il`/`ILL` and add no imports (the file is concatenated into `toon.js`). Rebuild: `cat web/toonbase.js web/roman.js web/stickman.js web/bird.js web/illustrate.js > web/toon.js`.
Complex animals (a horse, an elephant) are best built from the quadruped template in `ILL_QUAD` (change the body, ear, snout and tail parameters) or as a new item copying `cat`.

## Realism tips that work in 2D
- Light comes from the upper left: highlights top-left, shade bottom-right, on every item in the shot.
- Add one believable texture per object (pores on the orange, seeds on the strawberry, grain on the chest, fur strokes on animals).
- Overlap shapes instead of drawing one flat blob (grapes, leaves behind fruit, canopy of a tree).
- Keep the outline thin and in a dark tone of the fill for `painted`; use black ink only for `toon`.
- Contrast: put realistic props against the simple stick world on purpose; it is the visual hook of this style.

## Test sheet (required before a new item goes into a story)
`node illsheet.mjs stills/things.png painted` (or `toon`, or a list of kinds as the 4th argument) renders everything plus a text card. Check clipped parts, colours, text fit. The sheet scales cards to a 240x330 grid, so slight stretching in the sheet is expected.
