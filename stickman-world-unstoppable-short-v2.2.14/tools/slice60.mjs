// 60-frame slice of the mixed demo (frames 600-659, beat C) for timing the
// real driver (render + readback + ffmpeg encode) against the render-only
// harness. Re-exports the story's renderFrame with a narrowed SHOTS range.
import * as s from '../example/mixed2d3d_demo/story.mjs';
export const TOTAL = 60, FPS = 30, SHOTS = [{ id: 'slice', a: 600, b: 659 }];
export const renderFrame = s.renderFrame;
