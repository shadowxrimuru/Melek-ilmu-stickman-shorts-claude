// V3 example: the 8 soldier shots re-blocked with a different camera move in almost every shot,
// using the chainable Cam builder instead of hand-typed keyframes. Same start positions as example/soldier/story.js.
// Check it with:  node tools/camcheck.mjs example/camera_variety/cams_variety.js
import { Cam, camMove, MOVES } from '../../engine/camera.js';
import { SHOTS } from '../soldier/story.js';
export { SHOTS };
const SH = Object.fromEntries(SHOTS.map((s) => [s.id, s]));
const build = (id, start, fn) => { const s = SH[id], c = Cam.start(start, s.a); fn(c, s.b - s.a); if (c.end() < s.b) c.hold(s.b - c.end()); return c; };

export const CAMS = {
  // hook: tight on the soldier, then a curved crane-style pull back to reveal the bridge
  hook: build('hook', { pos: [-19.35, 7.42, 1.55], look: [-21.5, 7.32, 0], fov: 34 }, (c) =>
    c.hold(16).goTo(44, { pos: [-30.5, 10.8, 12], look: [-15.5, 5.4, -3.5], fov: 46 }, { path: [[-24, 8.6, 5.5]], tag: 'craneUp' }).hold(27)),
  // refuse: slow orbit around the stubborn soldier while the lens eases in
  refuse: build('refuse', { pos: [-16.6, 7.42, 0.15], look: [-20.9, 7.05, -0.5], fov: 40 }, (c) =>
    c.hold(8).orbit(40, { deg: 16 }).zoomIn(14, { by: 0.94 })),
  // collapse: locked long lens on the far collapse, then a glide in to the soldier's reaction
  collapse: build('collapse', { pos: [-26.6, 7.25, 1.6], look: [30, 12.5, -12], fov: 22 }, (c) =>
    c.hold(46).zoomIn(18, { by: 0.93 }).goTo(18, { pos: [-24.4, 7.4, 0.9], look: [-21.5, 7.3, -0.15], fov: 30 }, { tag: 'lookTo' }).hold(14)),
  // crazy: sideways truck past the mocking crowd with a small tilt up
  crazy: build('crazy', { pos: [-12.9, 7.65, 0.0], look: [-19.5, 6.95, 0.0], fov: 42 }, (c) =>
    c.hold(6).truckLeft(30, { m: 1.4 }).tiltUp(12, { deg: 2 })),
  // workers: dolly push toward the helmet
  workers: build('workers', { pos: [-13.6, 7.75, 0.2], look: [-21.5, 7.15, 0], fov: 33 }, (c) =>
    c.hold(8).dollyIn(50, { m: 1.8 })),
  // inside: dutch push-in on the carved message
  inside: build('inside', { pos: [-18.75, 7.9, 0.15], look: [-19.6, 6.95, 0], fov: 40 }, (c) =>
    c.hold(10).zoomIn(60, { by: 0.78 }).roll(25, { deg: -4 })),
  // shock: impact kick + quick dolly
  shock: build('shock', { pos: [-16.2, 7.5, 0.15], look: [-21.5, 7.3, 0], fov: 30 }, (c) =>
    c.kick(0, 0.05).dollyIn(20, { m: 0.8, ease: 'easeOut' })),
  // under: a pedestal drop with an orbit to show the rotting supports
  under: build('under', { pos: [-15.5, 7.2, 5.6], look: [-11, 5.9, 0.5], fov: 42 }, (c) =>
    c.hold(10).craneDown(50, { m: 3.6 }).orbit(40, { deg: -22 }).roll(9, { deg: 3 })),
};
export const camAt = (f) => {
  const s = SHOTS.find((x) => f >= x.a && f <= x.b) || SHOTS[SHOTS.length - 1], c = CAMS[s.id];
  return camMove(c.keys(), f, { kicks: c.kicks, handheld: s.id === 'refuse' ? 0.25 : 0.12, seed: SHOTS.indexOf(s) + 1 });
};
