// V3.1 actor composer: turns "what the character is doing" into smooth charFront options for any frame.
// poses/faces are keyframe lists [[frame, name|object, ease?, dur?], ...]; everything glides, nothing snaps; idle life is always added.
import { CH_POSE0, CH_POSES, CH_FACE0, CH_FACES, CH_MOODS } from './chars.js';
import { track, idleLife, blinkAmt, walkCycle, blend, clamp01, talk } from './anim.js';
const full = (n) => { const b = typeof n === 'string' ? (CH_POSES[n] || {}) : n; return { ...CH_POSE0, ...b, armL: { ...CH_POSE0.armL, ...(b.armL || {}) }, armR: { ...CH_POSE0.armR, ...(b.armR || {}) }, legL: { ...CH_POSE0.legL, ...(b.legL || {}) }, legR: { ...CH_POSE0.legR, ...(b.legR || {}) } }; };
const fullFace = (n) => ({ ...CH_FACE0, ...(typeof n === 'string' ? (CH_MOODS[n] || CH_FACES[n] || {}) : n) });
/** actorOpts(f, { look, seed, poses, faces, walk:{phase, weight}, env, envF, wave, mood }) -> options for charFront / robotFront.
 *  mood (v1.18): a.mood or a.look.mood names the character's resting mood
 *  (Indonesian CH_MOODS or English CH_FACES); it fills a leading 'neutral'
 *  face key, so timeline {layer:'face'} keys still override it when set. */
export const actorOpts = (f, a) => {
  const seed = a.seed || 1, id = idleLife(f, seed);
  let pose = a.pose ? full(a.pose) : full(track(f, (a.poses || [[0, 'stand']]).map(([kf, n, e, d]) => [kf, full(n), e, d]), 14, 'settle'));
  const moodName = a.mood || (a.look && a.look.mood) || null;
  let faceKeys = (a.faces || [[0, 'neutral']]).map(([kf, n, e, d]) => [kf, n, e, d]);
  if (moodName && faceKeys.length && faceKeys[0][1] === 'neutral') faceKeys[0] = [faceKeys[0][0], moodName, faceKeys[0][2], faceKeys[0][3]];
  const face = { ...fullFace(track(f, faceKeys.map(([kf, n, e, d]) => [kf, fullFace(n), e, d]), 10, 'smooth')) };
  pose = { ...pose, armL: { ...pose.armL }, armR: { ...pose.armR }, legL: { ...pose.legL }, legR: { ...pose.legR } };
  if (a.walk && a.walk.weight > 0) { const w = clamp01(a.walk.weight), c = walkCycle(a.walk.phase); pose = blend(pose, { ...pose, legL: c.legL, legR: c.legR, armL: { sh: pose.armL.sh + (c.armL.sh - 8), el: pose.armL.el }, armR: { sh: pose.armR.sh + (c.armR.sh - 8), el: pose.armR.el }, bob: pose.bob + c.bob, lean: pose.lean + c.lean, headTilt: pose.headTilt + c.headTilt, sy: pose.sy * c.sy }, w); }
  const calm = a.walk && a.walk.weight > 0 ? 1 - clamp01(a.walk.weight) * 0.8 : 1;
  pose.bob += id.bob * calm; pose.lean += id.lean * calm; pose.headTilt += id.headTilt; pose.headNod += id.headNod; pose.sx *= id.sx; pose.sy *= id.sy; pose.turn += id.eyeX * 0.12;
  pose.armL.sh += id.armSway * 0.6 * calm; pose.armR.sh -= id.armSway * 0.6 * calm;
  if (a.wave) { const w = Math.sin(f * 0.55) * a.wave; pose.armR.el += w; }
  face.blink = Math.max(face.blink || 0, blinkAmt(f, seed)); face.eyeX += id.eyeX + (a.eyeBias ? a.eyeBias[0] : 0); face.eyeY += id.eyeY + (a.eyeBias ? a.eyeBias[1] : 0);
  if (a.env) face.mouthOpen = Math.max(face.mouthOpen, talk(a.env, f) * 0.95);
  return { look: a.look, pose, face, facing: a.facing, view: a.view, held: a.held };
};
