// Verification for the v1.17 static mesh cache (fallback/kit.mjs thing3d()).
// Usage: node tools/verify_mesh_cache.mjs
// Exits 0 when every check passes, 1 otherwise. Prints one line per check.
// The cache must not change ONE pixel: cached meshes must be bit-identical
// to freshly built ones, and a frame rendered warm (cache hits) must be
// byte-identical to the same frame rendered cold (cache cleared).
import { createCanvas } from '@napi-rs/canvas';
import { thing3d, prop3D, meshCacheStatsRead, meshCacheClear } from '../fallback/kit.mjs';

// Deep-compare two meshes: exact equality, no epsilon — the same builder
// code must produce the same doubles bit for bit.
const meshEq = (a, b) => {
  if (a.faces.length !== b.faces.length) return `face count ${a.faces.length} != ${b.faces.length}`;
  for (let i = 0; i < a.faces.length; i++) {
    const fa = a.faces[i], fb = b.faces[i];
    if (fa.p.length !== fb.p.length) return `face ${i} vertex count`;
    for (let k = 0; k < fa.p.length; k++) for (let j = 0; j < 3; j++)
      if (!Object.is(fa.p[k][j], fb.p[k][j])) return `face ${i} vertex ${k}[${j}] ${fa.p[k][j]} != ${fb.p[k][j]}`;
    for (const key of ['col', 'ink', 'lw', 'alpha', 'dbl', 'shade', 'bias'])
      if (!Object.is(fa[key], fb[key])) return `face ${i} ${key} ${fa[key]} != ${fb[key]}`;
  }
  return null;
};
// Fresh build bypassing thing3d's cache entirely (prop3D + place directly).
const fresh = (kind, o, p, s) => { const m = prop3D(kind, o); m.place({ p, s }); return m; };

let pass = 0, fail = 0;
const check = (name, cond, extra = '') => { if (cond) { pass++; console.log(`PASS ${name}`); } else { fail++; console.log(`FAIL ${name} ${extra}`); } };

// 1. Identity: same params twice -> the same cached object.
meshCacheClear();
const t1 = thing3d('tree', {}, [-1.9, 0, -2.5], 0.9);
const t2 = thing3d('tree', {}, [-1.9, 0, -2.5], 0.9);
check('same params return the same object', t1 === t2);
check('second call was a hit', meshCacheStatsRead().hits >= 1, JSON.stringify(meshCacheStatsRead()));

// 2. Cached vs fresh: every mesh of the mixed2d3d demo, bit-identical.
const demoCalls = [
  ['paddyTerrace', {}, [0, 0, 0], 1],
  ['ridge', { peaks: [[-5, 4.0, 2.0], [0, 5.2, 2.5], [5, 4.0, 2.0]], snowH: 4.0 }, [0, 0, 0], 1],
  ['cloud', {}, [2.5, 3.0, -6], 0.8],
  ['sun', {}, [-3.5, 3.2, -6], 0.55],
  ['blackboard', {}, [0, 0, -3.85], 1.0],
  ['bookshelf', {}, [-3.6, 0, -3.7], 1.0],
  ['plant', {}, [3.6, 0, -3.5], 1.0],
  ['desk', {}, [-0.85, 0, 0.6], 1.0],
  ['desk', {}, [0.85, 0, 0.6], 1.0],
  ['chair', {}, [-0.85, 0, 1.3], 1.0],
  ['chair', {}, [0.85, 0, 1.3], 1.0],
  ['book', {}, [-0.85, 0.78, 0.6], 1.0],
  ['book', {}, [0.85, 0.78, 0.6], 1.0],
  ['tree', {}, [-1.9, 0, -2.5], 0.9],
  ['flower', {}, [2.2, 0, -1.5], 0.9],
  ['cloud', {}, [2, 3.0, -4], 0.8],
  ['beach', {}, [0, 0, 0], 1],
  ['ocean', { t: 12.5 }, [0, 0, 0], 1],
  ['wave', {}, [-1.6, 0, -2.5], 1.2],
  ['cloud', {}, [2.5, 3.2, -6], 0.8],
  ['sun', {}, [3.5, 3.8, -8], 0.6],
];
meshCacheClear();
let bad = null;
for (const [kind, o, p, s] of demoCalls) {
  const got = thing3d(kind, o, p, s);
  const want = fresh(kind, o, p, s);
  const diff = meshEq(got, want);
  if (diff) { bad = `${kind}: ${diff}`; break; }
}
check('all demo meshes cached == fresh (bit-identical)', bad === null, bad || '');

// 3. Animated params must NOT collide: ocean t differs -> different mesh.
meshCacheClear();
const oc1 = thing3d('ocean', { t: 1 }, [0, 0, 0], 1);
const oc2 = thing3d('ocean', { t: 2 }, [0, 0, 0], 1);
check('ocean t=1 vs t=2 are different meshes', oc1 !== oc2 && meshEq(oc1, oc2) !== null);
const oc1b = thing3d('ocean', { t: 1 }, [0, 0, 0], 1);
check('ocean same t twice is a hit', oc1b === oc1);
const bf1 = thing3d('butterfly', { flap: 0.2 }, [1.3, 2.2, 0.3], 0.8);
const bf2 = thing3d('butterfly', { flap: 0.8 }, [1.3, 2.2, 0.3], 0.8);
check('butterfly flap 0.2 vs 0.8 are different meshes', bf1 !== bf2 && meshEq(bf1, bf2) !== null);

// 4. Position / scale are part of the key.
meshCacheClear();
const d1 = thing3d('desk', {}, [-0.85, 0, 0.6], 1.0);
const d2 = thing3d('desk', {}, [0.85, 0, 0.6], 1.0);
const d3 = thing3d('desk', {}, [-0.85, 0, 0.6], 1.0);
check('same kind, different position -> different mesh', d1 !== d2 && meshEq(d1, d2) !== null);
check('same kind, same position -> hit', d3 === d1);
const s1 = thing3d('sun', {}, [0, 0, 0], 0.55);
const s2 = thing3d('sun', {}, [0, 0, 0], 0.6);
check('same kind, different scale -> different mesh', s1 !== s2 && meshEq(s1, s2) !== null);

// 5. Unsafe options skip the cache (no throw, no false hit).
meshCacheClear();
let threw = false, u1, u2;
try {
  u1 = thing3d('tree', { fn: () => 1 }, [0, 0, 0], 1);
  u2 = thing3d('tree', { fn: () => 1 }, [0, 0, 0], 1);
} catch (e) { threw = true; }
check('function option builds fresh without throwing', !threw && !!u1 && !!u2);
check('function option is NOT cached (two distinct objects)', u1 !== u2);
const n1 = thing3d('tree', { x: NaN }, [0, 0, 0], 1);
const n2 = thing3d('tree', { x: NaN }, [0, 0, 0], 1);
check('NaN option is NOT cached', n1 !== n2);

// 6. Eviction bound: 40 distinct static meshes -> entries <= 32, faces <= 200k;
//    an evicted key still rebuilds bit-identically on demand.
meshCacheClear();
for (let i = 0; i < 40; i++) thing3d('tree', {}, [i * 3, 0, -2.5], 0.9);
const st = meshCacheStatsRead();
check('eviction keeps entries <= 32', st.entries <= 32, `entries=${st.entries}`);
check('eviction keeps faces <= 200000', st.faces <= 200000, `faces=${st.faces}`);
const evicted = thing3d('tree', {}, [0, 0, -2.5], 0.9);
check('evicted key rebuilds bit-identically', meshEq(evicted, fresh('tree', {}, [0, 0, -2.5], 0.9)) === null);

// 7. Pixel-identical frames: same frame cold (cache cleared) vs warm (hits).
const story = await import('../example/mixed2d3d_demo/story.mjs');
const renderBytes = (f) => {
  const c = createCanvas(1080, 1920), g = c.getContext('2d');
  story.renderFrame(g, f);
  return Buffer.from(c.data());
};
const bytesEq = (a, b) => {
  if (a.length !== b.length) return `length ${a.length} != ${b.length}`;
  let diff = 0;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) diff++;
  return diff === 0 ? null : `${diff} bytes differ`;
};
for (const f of [100, 300, 600, 800]) {
  meshCacheClear();
  const cold = renderBytes(f);
  const warm = renderBytes(f); // second render hits the cache
  const diff = bytesEq(cold, warm);
  check(`frame f${f} cold vs warm byte-identical`, diff === null, diff || '');
  const stF = meshCacheStatsRead();
  check(`frame f${f} warm render had cache hits`, stF.hits > 0, JSON.stringify(stF));
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
