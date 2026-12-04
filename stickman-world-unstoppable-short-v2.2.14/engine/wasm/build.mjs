// Rebuild the WASM mesh-generation module (v1.16).
// Usage (from the skill root): node engine/wasm/build.mjs
// Needs: assemblyscript in ~/workspace/stickman-skill-work/node_modules
// (npm install assemblyscript) — the compiler is a dev tool, it is NOT
// shipped inside the .skill package. Outputs, both shipped:
//   engine/wasm/meshgen.wasm — the compiled module (loaded at runtime)
//   engine/wasm/meshgen.wat  — readable text form (audit / diff)
import { spawnSync } from 'child_process';
import { fileURLToPath } from 'url';
import path from 'path';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const asc = path.resolve(root, '../node_modules/.bin/asc');
const r = spawnSync(asc, [
  path.join(root, 'engine/wasm/meshgen.ts'),
  '--target', 'release',
  '--outFile', path.join(root, 'engine/wasm/meshgen.wasm'),
  '--textFile', path.join(root, 'engine/wasm/meshgen.wat'),
  '--runtime', 'stub',
  '--optimize',
], { stdio: 'inherit', cwd: root });
if (r.status !== 0) { console.error('asc failed with status', r.status); process.exit(r.status || 1); }
console.log('built engine/wasm/meshgen.wasm');
