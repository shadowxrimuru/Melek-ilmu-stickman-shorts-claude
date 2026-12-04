# V3.1 characters and wardrobe (`engine/chars.js`, `engine/actor.js`)

**Rule:** characters (people and robots) use this renderer: round head, big glossy eyes with a catch-light, pink blush, simple body, circle hands, thick ink outline (the look of the reference character). Everything that is not a character (fruit, objects, animals, scenery) stays in the painted illustration library and must NOT be drawn as flat vector shapes like the reference's plain apple, sun or fly.

## Drawing a character
```js
import { charFront, robotFront, CH_COSTUMES, CH_FACES, CH_POSES, chRandomLook } from './chars.js';
import { actorOpts } from './actor.js';
const opts = actorOpts(f, { look: CH_COSTUMES.dokter, seed: 3,
  poses: [[0, 'stand'], [60, 'point'], [120, 'hips']],      // [frame, pose name or object, ease?, duration?]
  faces: [[0, 'smile'], [60, 'shock'], [90, 'smile']],
  walk: { phase, weight } });                               // from walkAlong(): feet stay planted
charFront({ g }, opts);                                      // g = 2D context of a 600x1000 card, feet near y=960
```
Use a fresh card per frame (no cache quantisation) so motion is continuous. `robotFront` takes the same pose/face parameters.

## Wardrobe (`look`)
- `skin`: `CH_SKIN` (white, porcelain, light, fair, tan, brown, dark, deep, plus fantasy blue/green/lilac) or any hex.
- `limbs`: `'skin'` (default: arms and legs in the skin colour, with clothes layered on top) or `'stick'` (thin black stick limbs, the original reference look; see `CH_COSTUMES.petaniRef`).
- `sleeve`: `'long'` (to the wrist, with a cuff), `'short'` (upper arm only, skin forearm shows), `'none'` (sleeveless). It overrides the outfit's default for any outfit type.
- `bottom.type`: `'long'` (full-length trousers with cuff), `'shorts'` (above the knee, skin shins), `'capri'` (calf length), `'skirt'`, `'sarong'`, `'stick'`; `bottom.color`, `bottom.belt`, `bottom.pattern` (skirt/sarong).
- `outfit.type`: tunic, tshirt, hoodie, jacket, vest, labcoat, overalls, apron, batik, uniform, sweater, robe, dress, blouse, suit, spacesuit, armor; `color`, `color2`, `pattern` (stripes, dots, plaid, batik, stars), `tieColor`, `sleeveColor`.
- `hair.style`: short, spiky, bob, long, bun, ponytail, pigtails, curly, afro, mohawk, elder, side, bangs, none; `hair.color`.
- `hat.type`: straw, cap, beanie, peci, hijab, hardhat, chef, top, crown, wizard, cowboy, headband, grad, party, helmet; `color`, `band`.
- `shoes.type`: sneaker, boots, sandal, formal; `color`. `gloves` colours the hands.
- `acc`: glasses, sunglasses, goggles, mask, mustache, beard, eyepatch, flower, freckles, scarf, bowtie, necklace, stethoscope, badge, lanyard, toolbelt, backpack, cape (`capeColor`, `packColor`, `accColor`).
- 24 ready costumes in `CH_COSTUMES` (petani, dokter, guru, pelajar, pelajarPutri, nenek, kakek, koki, polisi, tukang, astronot, penyihir, ratu, turis, atlet, hijabers, anakHoodie, detektif, bajakLaut, penariBatik, pemadam, anakSantai, pakKantor, petaniRef).
- `chRandomLook(seed, usedLooks)` builds a coherent random costume and avoids repeating outfit colour + hat of looks already used, so a cast never looks alike.

## Poses and faces
Poses (`CH_POSES`): stand, hips, wave, point, pointUp, think, cheer, shrug, crossed, scared, chest, salute, hold, facepalm, pray, present, wide, shy. Write new ones with `chReach(side, x, y, bend)`: hand goes to (x,y) in card coordinates (side -1 = screen-left arm; bend +1 elbow outer/lower, -1 elbow up/out).
Faces (`CH_FACES`): neutral, smile, happy, laugh, sad, angry, shock, nervous, think, sleepy, smug, cry, shy, stubborn. A face is just numbers (eyeOpen, happy, wide, browAngle, browY, mouthCurve, mouthOpen, mouthW, blush, eyeX, eyeY, blink, sweat, tear), so any blend works.

## Cast rules
1. Lock one look per recurring character for the whole film; extras get different silhouettes (different hat or hair, different outfit colour, different sleeve/trouser length).
2. Mix skin tones, sleeve lengths and trouser lengths in every cast; no two characters in one shot share outfit colour.
3. Make a cast sheet before building (`node chars-sheet` pattern: draw every look in a row at 240x400) and look at it.
4. The older `stickmanFront` stays available for legacy stories; new videos use `charFront`.

## V3.2 additions
- **Sleeves join the shoulder.** A sleeve is one piece: wider at the shoulder, a rounded shoulder cap, a cuff at the end, no gap and no skin between shirt and sleeve. The shirt colour is refilled over the torso side where the sleeve starts, and an armpit gusset fills the gap when the arm is raised, so neither the shoulder joint nor the armpit shows through (`look.sleeve`: 'long' | 'short' | 'none'). Check with `CH_POSES.cheer`, `wide`, `scared` and `wave`.
- **Realistic hair** (hair only; nothing else changed): natural curved hairlines (side parting or centre parting), strand lines that follow the head, a gloss band, a shaded underside, sideburns, real spikes (no hat-like block), layered curls, a long and a bob style with wavy ends, ponytail, pigtails, bun, afro, mohawk, elder tufts. Very dark hair gets lighter strand and gloss colours so detail stays visible.
- **Back view** (`view: 'back'` for the third-person camera): hair dome with a crown swirl and the hair length of each style, hijab and hats from behind, backpack and cape in front of the torso, hood on hoodies, no face, tie, collar or pocket. `actorOpts({..., view:'back'})` passes it through. `chFppHands(g, W, H, look, opts)` draws the character's own sleeved forearms and hands for the first-person camera.
