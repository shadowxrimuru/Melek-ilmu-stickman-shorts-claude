// CPU-profile driver: render 20 frames of one beat, write a .cpuprofile.
// Usage: node tools/cpu_prof.mjs <startFrame> [count]
import { createCanvas } from '@napi-rs/canvas';
import * as story from '../example/mixed2d3d_demo/story.mjs';
const start = +(process.argv[2] || 600), count = +(process.argv[3] || 20);
const c = createCanvas(1080, 1920), g = c.getContext('2d');
for (let f = start; f < start + count; f++) story.renderFrame(g, f);
console.log('rendered', count, 'frames from', start);
