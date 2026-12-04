# Mesh cache (v1.17) — static-mesh caching, JS side

## Why

`fallback/kit.mjs`'s `thing3d()` rebuilt every prop mesh from scratch on
every frame — even though most props never change between frames (terrain
heightfields, room props, trees, sun, clouds...). Profiling in v1.16
(`WASM-NOTES.md` §1) showed geometry was only ~3–4% of frame time
(beat A 43 ms, B 1 ms, C 4 ms, D 7 ms) — small, but free: the meshes are
pure functions of their parameters, so caching them costs nothing but a
Map lookup. The WASM vertex port (v1.16) only gave ~2–4% and stayed
opt-in; this cache is the zero-risk follow-up from `WASM-NOTES.md` §5.

## What is cached, and the key

Only `thing3d()` results are cached — the mesh **after** `place({p, s})`,
i.e. the exact object `Stage.mesh()` receives. The cache key is:

```
kind + '\0' + stableKey(options) + '\0' + stableKey(position) + '\0' + stableKey(scale)
```

`stableKey` serialises a JSON value with sorted object keys; anything
that cannot be keyed safely (function, `undefined`, symbol, bigint,
non-finite number, `Date` or any non-plain object) makes the call skip
the cache and build fresh — never a wrong hit.

Why the key is sufficient (no separate invalidation step is needed):

- **Static props** (terrain, room props, trees, sun, clouds, beach,
  wave): same kind + options + position + scale every frame → same key →
  hit. Their builders are deterministic: no `Math.random` anywhere in
  the mesh path (builders use seeded `rnd()` / `vhash`); verified in
  `tools/verify_mesh_cache.mjs` — cached meshes are **bit-identical**
  (exact `Object.is` equality on every vertex number and every face
  field) to freshly built ones.
- **Animated props** (`ocean`/`river` with `t`, `butterfly` with
  `flap`, `streetlamp` with `on`): their options change every frame,
  so the key changes every frame and they simply never hit the cache —
  they are rebuilt exactly as before. Verified: ocean `t=1` vs `t=2`
  and butterfly `flap=0.2` vs `flap=0.8` produce different meshes.

## Why returning the same Mesh object is safe

Every `thing3d()` caller passes the result straight to `Stage.mesh()`,
and `drawMesh` only **reads** the mesh (it sorts its own `items` array,
never mutates face points) — verified by reading `fallback/r3d.mjs`.
`prop3D()` itself is deliberately NOT cached: its callers may
`place()` / `merge()` the returned mesh, which mutates it in place
(e.g. `P.forest`, `P.paddyTerrace`, `char3d.js`).

## Limits

LRU, max 32 entries / 200,000 faces (the demo needs ~25 entries,
~30k faces). Eviction deletes the least-recently-used entry; an evicted
key rebuilds bit-identically on demand (verified).

Disable for benchmarking: `STICKMAN_NO_MESH_CACHE=1`.

## Verification (tools/verify_mesh_cache.mjs — 23 checks, all pass)

- Same params twice → the same object (hit); different position /
  scale / animated param → a different mesh.
- All 21 `thing3d()` calls of the `mixed2d3d_demo` → cached mesh
  bit-identical to a fresh `prop3D()` + `place()` build.
- Function / `NaN` options → build fresh, no throw, never cached.
- Eviction: 40 distinct meshes → ≤ 32 entries, ≤ 200,000 faces;
  evicted key rebuilds bit-identically.
- Frames f100 / f300 / f600 / f800 rendered cold (cache cleared) vs
  warm (hits) → **byte-identical, 0 bytes differ**, with cache hits
  recorded on the warm renders.

## Benchmark (honest numbers)

### Geometry — the part the cache actually removes

`tools/profile.mjs` (a) rebuilds one frame's meshes 10× and divides by
10; `tools/bench_mesh_cache.mjs` times 200 back-to-back calls with a
warm cache (the true steady-state cost — the (a) loop amortises one
build across 10 calls and overstates the cached cost).

| beat | mesh build / frame, no cache | mesh build / frame, cache (steady-state) |
|------|-----------------------------|------------------------------------------|
| A (terrace+ridge+cloud+sun) | 34.4 ms (bench) / 44.6 ms (profile) | 0.020 ms |
| B (room props) | 0.59 ms | 0.014 ms |
| C (tree+flower+cloud) | 2.54 ms | 0.004 ms |
| D (beach+ocean+wave+cloud+sun) | 4.32 ms (bench) / 8.3 ms (profile) | 0.007 ms |

The two no-cache columns disagree (34.4 vs 44.6 ms for beat A) because
they ran at different moments under different machine load — the saving
itself (~34–45 ms/frame on beat A, ~4–8 ms on D, ~2.5 ms on C, <1 ms
on B) is far larger than the run-to-run wobble. Steady-state cache
stats after 200 calls × 4 beats: 21,000 hits, 21 misses, 21 entries,
22,817 faces.

### End-to-end renderFrame — what Ade actually feels

Two independent tools, 20 frames per beat, median ms/frame:

| beat | profile.mjs: no cache → cache | bench_mesh_cache.mjs: no cache → cache |
|------|-------------------------------|----------------------------------------|
| A | 563.5 → 531.2 (−32 ms, −5.7%) | 571.0 → 528.2 (−43 ms, −7.5%) |
| B | 111.1 → 119.8 (+8.7 ms) | 114.1 → 122.5 (+8.4 ms) |
| C | 335.7 → 228.1 (−108 ms) | 292.6 → 187.4 (−105 ms) |
| D | 193.7 → 178.9 (−15 ms) | 187.2 → 176.5 (−11 ms) |

Read this honestly: **beat A is the only beat with a real, repeatable
e2e win (~6–7%, matching the v1.16 estimate) — the geometry saving
(~34–45 ms) is visible because beat A is geometry-heavy.** Beat B
measures SLOWER with the cache on in both tools (+8 ms) although its
mesh saving is <1 ms: pure machine-load noise (drawMesh alone measured
24.4 → 28.2 ms between the same two runs). Beat C's −105 ms is far
larger than its ~2.5 ms mesh saving: also noise — beat C's e2e swung
292.6 / 335.7 ms between the two no-cache runs alone. Beat D's −11 to
−15 ms is roughly its ~4–8 ms mesh saving plus noise. The demo is
dominated by `drawMesh`/canvas, which the cache does not touch; the
cache removes the geometry slice and nothing else. The full 31 s demo
render time is reported below with the same caveat.

### A note on animated meshes churning the cache (observed, harmless)

Beat D's ocean has `t = f * 0.06`, a different key every frame, so each
frame inserts one new ocean mesh and the LRU evicts the oldest entry.
That is fine: the static meshes (beach, wave, cloud, sun) are touched
every frame, so they stay MRU and are never evicted; only stale ocean
variants (never needed again) get evicted. End-of-bench stats:
22,660 hits, 41 misses, 32 entries, 35,686 faces — within the
32-entry / 200,000-face budget.

### Full demo render

`example/mixed2d3d_demo/` 31 s, `--blur 2`, cache on:
md5 **53502bbd590a4e971184529bc8478f24 — byte-identical to v1.15/v1.16.
That is the proof the cache changed zero pixels.** 1080×1920, 30 fps,
31.0 s. Wall time this run: **8 mnt 22 dtk** — but do NOT quote that as
a cache win: the identical-code wall times on this shared machine were
11 mnt 34 dtk (v1.15) and 14 mnt 22 dtk (v1.16 JS run), so the
run-to-run spread (±24%) dwarfs any cache effect. The trustworthy
numbers are the per-frame ones above (beat A ~6–7% e2e, geometry
~34–45 ms/frame → ~0.02 ms).

## What did NOT change

- No pixel of output: full demo md5 identical to v1.15/v1.16 (see above).
- WASM stays opt-in (`STICKMAN_WASM=1`); the cache is orthogonal — it
  caches whatever `prop3D()` returns, JS or WASM built.
- `person()` 2D character cards are NOT cached across frames (their
  key contains the frame number) — out of scope for v1.17.
- No change to `engine/mesh3d.js`, `engine/props3d.js`,
  `fallback/r3d.mjs` — the cache lives entirely in `fallback/kit.mjs`
  (`thing3d` + `stableKey` + `meshCacheKey` + `meshCacheStatsRead` /
  `meshCacheClear`, ~60 lines) plus two new tools.

## Files

- `fallback/kit.mjs` — the cache (only file changed).
- `tools/verify_mesh_cache.mjs` — 23 correctness checks.
- `tools/bench_mesh_cache.mjs` — steady-state + e2e benchmark.
- `MESH-CACHE-NOTES.md` — this file.
