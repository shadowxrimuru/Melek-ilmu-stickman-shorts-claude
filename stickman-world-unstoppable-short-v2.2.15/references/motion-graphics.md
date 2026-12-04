# Motion graphics (`engine/motiongfx.js`)

Animated graphics for explaining facts: charts, numbers, keyword text, callouts, icons, lists, comparisons, timelines, transitions and split screens. Everything is a pure function of the frame number, draws on a 1080x1920 2D context, and uses the same look as `hud.js` (navy panels, gold borders, thick ink). Draw order each frame: scene, then motion graphics, then `drawHud`.

Every element takes `{ a, b, ... }` (visible from frame a to b): it pops or slides in over about 12 frames and animates out in the last 8. Get `a` and `b` from the voice timing (`work/phrases.json`), so the graphic appears when the narrator says the fact.

| Element | Call | Use it for |
|---|---|---|
| Bar chart (vertical or horizontal) | `barChart(g, f, {a,b,x,y,w,h,title,items:[{label,value,color}],unit,horizontal,max})` | Comparing amounts, rankings; bars grow with overshoot and values count up |
| Line chart | `lineChart(...,{points:[{label,value}],color,unit})` | Trends over time; the line draws itself, dots pop |
| Donut / pie | `pieChart(...,{x,y,r,items,hole,centerText,legend})` | Shares of a whole; slices sweep, percentages appear |
| Count-up number | `counter(...,{x,y,from,to,decimals,prefix,suffix,size,label})` | One big number (Indonesian format 1.234,5) |
| Day counter (v1.9) | `dayCounter(...,{x,y,days:[2,3,15,54,212,317],label,size,color})` | "HARI N" stepping through milestones for a time-lapse; counts up inside each slice, so a long gap takes the same screen time as a short one |
| Progress bar | `progressBar(...,{x,y,w,from,to,label})` | Percentages, completion |
| Stat card | `statCard(...,{x,y,w,h,from,to,suffix,label,icon})` | Icon + big number + label |
| Kinetic keywords | `kineticText(g,f,{b,x,y,maxW,size,words:[{t,f}],style:'pop'|'slide'|'drop'|'wave'})` | Key words that pop in at their frame, newest highlighted |
| Lower third | `lowerThird(...,{y,title,subtitle})` | Naming a person, place, term |
| Callout line | `calloutLine(...,{from,via,to,label})` | Point at a thing and label it (draws on) |
| Hand-drawn circle | `circleMark(...,{x,y,rx,ry})` | Circle a detail |
| Curved arrow | `arrowDraw(...,{from,to,bend})` | Direction, cause and effect |
| Spotlight | `spotlight(...,{x,y,r,dim})` | Dim everything except the focus |
| Focus brackets | `focusBrackets(...,{x,y,w,h})` | Frame a subject |
| Icons | `drawIcon(g,name,x,y,size,t,color)` | check cross question exclaim bulb heart star clock magnifier warning arrow moon drop lock |
| List reveal | `listReveal(...,{x,y,w,items:[{text,icon}]})` | Steps and tips appearing one by one |
| Comparison | `compare(...,{x,y,w,h,left:{title,items},right:{title,items}})` | Myth vs fact, before vs after (VS badge) |
| Timeline | `timeline(...,{x,y,h,items:[{label,sub}]})` | Sequences in time |
| Transition | `transition(g,f,{a,b,type,x,y,color}, drawPrev, drawNext)` | iris irisOut wipeL wipeR wipeU wipeD diamond blinds bars slideL slideR zoom flash panels |
| Split screen | `splitScreen(g,f,{a,b,dir,ratio,labels}, drawA, drawB)` | Two scenes at once |
| One list | `drawMotion(g, f, [{type:'barChart', ...}, ...])` | A per-shot "motion graphics track" |

```js
import { barChart, counter, calloutLine, transition, MG } from './motiongfx.js';
export const renderFrame = (g, f) => {
  scene(g, f);                                            // characters, props, background
  barChart(g, f, { a: 70, b: 190, x: 90, y: 480, w: 900, h: 800, title: 'ALASAN', unit: '%', items: [{ label: 'Gelap', value: 62 }, { label: 'Nyamuk', value: 25 }] });
  counter(g, f, { a: 200, b: 280, x: 540, y: 1250, from: 0, to: 86.5, decimals: 1, suffix: '%', label: 'SETUJU' });
  drawHud(g, f, HUD);
};
```
Rules
1. **Facts only, never subtitles.** Kinetic text carries 1-4 key words per sentence at most; the HUD rule "no subtitle file or transcript layer" still holds.
2. **Safe area:** keep graphics below the headline panel (y > 470) and above the bottom watermark (y < 1800). Panels are 900 px wide, centred.
3. **One graphic idea per shot**, at most two elements at once (a chart plus a callout, a counter plus a bar). Hold a finished chart 1.5 s before it leaves.
4. Time `a` to the moment the narrator says the fact; the value labels count up during the first second.
5. Use real numbers with the unit and a source in the narration; mark invented demo data as "contoh" in the title.
6. Use colours from `MG`/`MG_PALETTE`; keep to 3-4 bars/slices per chart so labels stay readable on a phone.
7. Transitions: iris or wipe between locations, `flash` for a time jump, `panels` for a chapter change; one every 2-3 shots at most. The renderer calls `transition(g, f, cfg, drawPrev, drawNext)` where each drawer renders a whole scene.
8. In the shot plan add a **motion graphics** column naming each element, its frames and its data.
Test: `node tools/mgsheet.mjs out.png` renders every icon and transition; `example/motiongfx_demo/story.mjs` (22 s) uses every element.
