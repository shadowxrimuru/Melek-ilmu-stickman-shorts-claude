# Scene dressing — no empty locations (v1.3)

Every location in a video must feel lived in. A bare wall, an empty stretch of
floor or a blank patch of sky in frame reads as unfinished, even when the
characters and the story are good. Dress every scene: put things in it,
whether the characters use them or not. A poster nobody reads, a clock nobody
checks, a bookshelf nobody opens — all of them count. Decoration is dressing.

## The density rule

- **Every scene has at least 5 props**, at least 3 of them in the background
  or midground layers (not small hand props).
- **No bare expanse wider than ~1.5 m in frame**: every wall that appears in
  frame carries at least 1 item; every floor zone in frame carries at least 1
  item.
- **One look per family**: `painted` (default) for all props in one video, so
  the world stays consistent. Keep the palette with the room theme
  (`TH.bright` / `TH.dusk` / `TH.night` in `fallback/kit.mjs`).
- **Props never cover a character's face or body** and never cover the HUD:
  place them behind the characters in depth (further from the camera), or at
  the frame edges. In the fallback room (`roomShell`: x -5..5, z -4..8,
  height 3.4) the headline panel covers roughly the top 470 px of the frame,
  so **wall props on the back wall (z = -4) must top out at about 2.05 m**;
  check the stills sheet (4.6) before the long render.
- **Decorative or used, both count**: a prop may sit untouched, or a
  character may use it (`holdProp` for hand props, `sit` on a chair, a book
  opened on a desk). A used prop still dresses the scene before it is used.

## Layers

| Layer | Where (fallback room) | What goes there |
|---|---|---|
| Background | back wall, z ≈ -3.9 | blackboard, poster, clock, pictures, window (built into `roomShell`) |
| Midground | floor, z ≈ -2.2..-3.2 | bookshelf, desk, bench, bed, plant, sofa, tv |
| Foreground | floor, z ≈ -0.3..-0.8, frame edges only | plant, rock, flower, small table — only where it cannot cover a character |

Characters play at about z = -1.2..-1.6. Keep midground props behind that
line (z ≤ -2.2) and foreground props out of the character lane
(x within the characters' range). A prop partly cut by the frame edge is
normal — the room continues past the frame — but a prop must never be cut so
much that it stops reading as itself.

## Calling it (fallback renderer)

```js
import { thing, thingV } from '../../fallback/kit.mjs';
// wall item: the sprite's y is the BOTTOM of the card (anchor 'ground')
S.sprite(thing('blackboard', {}), [0.55, 1.35, -3.9], 0.95);
// floor item: y = 0, it stands on the floor
S.sprite(thing('bookshelf', {}), [1.15, 0, -3.1], 0.85);
// wall clock with its hands set: thing('clock', { time: [10, 10] })
// a prop with a real back view: thingV('chair', { view: 'back' })
```

World size of a kind at sprite scale `s`: the card is 2.25·s m tall and
1.35·s m wide; the item is drawn inside it scaled by
`k = min(fitW / w, fitH / h)` (default fitW 520, fitH 620), so the item is
about `(w·k / 600) · 1.35·s` m wide and `(h·k / 1000) · 2.25·s` m tall.
Worked example: `blackboard` (w 520, h 300, k = 1) at scale 0.95 is
1.11 m wide and 0.64 m tall. In the web world (`web/main.js`) the same kinds
drop in as `drawThing` cards with the same contract.

## Presets

Each preset lists props per layer. Mix the new furniture kinds with the
existing catalogue (`ILL_KINDS`: fruit, book, mug, key, clock, coin, bottle,
lightbulb, chest, tree, pine, cloud, mountain, house, flower, rock, mushroom,
sun, moon, cactus, animals, phone, tablet, laptop, tv, chair, sofa,
signboard, car, ball, mosque, streetlamp, plate, lantern, knife, broom,
ghost, heart, seed, sprout, riceYoung, riceGrown, riceRipe, sapling,
paddyField). A preset is a starting point, not a cage: swap a prop for
another of the same layer when the story asks for it, but keep the count.

### Indoor

**Classroom** (worked example: `example/actions_demo/story.mjs`)
- Background: blackboard, poster, clock
- Midground: bookshelf, desk ×2, chair
- Foreground: — (the characters fill it)
- Small: book, laptop (on the desk / on a lap)

**Living room**
- Background: poster, clock
- Midground: sofa, bookshelf, desk + lamp on it, plant
- Foreground: plant at the edge
- Small: book, mug, tv

**Bedroom**
- Background: poster, clock
- Midground: bed, desk + lamp on it, bookshelf
- Foreground: plant at the edge
- Small: book, clock

**Kitchen**
- Background: clock, poster
- Midground: desk (as the table), chair ×2, plant
- Foreground: —
- Small: mug, bottle, apple, orange, plate on the table

**Office**
- Background: blackboard or poster, clock
- Midground: desk, bookshelf, chair, lamp
- Foreground: plant at the edge
- Small: laptop, book, mug on the desk

### Outdoor

**Park**
- Background: tree, pine, mountain, cloud, sun
- Midground: bench, fence, flower, rock
- Foreground: butterfly, mushroom

**Street**
- Background: house, mountain, cloud
- Midground: car, streetlamp, fence, tree
- Foreground: rock, flower

**Beach**
- Background: sun, cloud, mountain (distant)
- Midground: rock, tree, bench (promenade)
- Foreground: flower, ball

**Garden**
- Background: tree, pine, flower, mountain
- Midground: fence, bench, mushroom, rock
- Foreground: butterfly, flower, cat

**Schoolyard**
- Background: house (the school building), tree, cloud, sun
- Midground: bench, fence, ball
- Foreground: butterfly, flower

**Sawah** (v1.7; worked example: `example/seed_demo/story.mjs`)
- Background: mountain, cloud, sun, house (distant), tree
- Midground: paddyField ×3, fence, riceGrown rows
- Foreground: riceRipe, flower, butterfly
- Small: seed (in the farmer's hand / on the ground), sprout

## New furniture kinds (v1.3)

Added to `engine/illustrate.js` following "Adding something new" in
`references/illustration-library.md`, each with a test sheet
(`tools/illsheet.mjs`, sheet `things-v13.png` in the work log):

| Kind | Size (w×h) | Options | Used by |
|---|---|---|---|
| desk | 520×340 | `color` (wood) | classroom, office, kitchen, living room |
| blackboard | 520×300 | `color` (board) | classroom, office |
| poster | 360×480 | `color` (header band) | classroom, living room, bedroom, kitchen, office |
| bookshelf | 420×520 | `color` (wood), `seed` | classroom, living room, bedroom, office |
| lamp | 220×380 | `color` (shade), `on:false` | living room, bedroom, office |
| bench | 460×300 | `color` (wood) | park, garden, schoolyard, beach |
| fence | 520×240 | `color` | garden, park, street, schoolyard |
| bed | 520×340 | `color` (blanket) | bedroom |
| plant | 260×420 | `color` (leaves) | living room, bedroom, office, classroom, kitchen |

## Seed cycle kinds (v1.7)

Added to `engine/illustrate.js` following "Adding something new" in
`references/illustration-library.md`, each with a test sheet
(`tools/illsheet.mjs`, sheet `seed-things.png` in the work log). Growth is
not one drawing that stretches: each stage is its own kind, and the story
swaps them with `growStage()` (`engine/anim.js`) — scale + crossfade, so the
plant grows out of the ground instead of snapping. See
`references/seed-cycle.md`.

| Kind | Size (w×h) | Options | Used by |
|---|---|---|---|
| seed | 200×160 | `color` (grain) | sawah, garden |
| sprout | 260×340 | `color` (leaves) | sawah, garden |
| riceYoung | 380×460 | `color` (leaves) | sawah |
| riceGrown | 420×520 | `color` (leaves) | sawah |
| riceRipe | 460×520 | `color` (grain) | sawah |
| sapling | 300×460 | `color` (leaves) | sawah, park, garden |
| paddyField | 520×300 | `color` (water) | sawah |

## Scene dressing checklist (in addition to the earlier checklists)

1. Every scene in the shot plan names its location preset and lists at
   least 5 props (3+ in background/midground).
2. No wall or floor expanse wider than ~1.5 m is bare in any frame.
3. No prop covers a character's face or body, the headline panel, or a HUD
   chip in any frame (check the stills sheet).
4. Props keep one look (`painted` default) and a palette that matches the
   room theme.
5. New kinds go through the illustration test sheet before they enter a
   story.
