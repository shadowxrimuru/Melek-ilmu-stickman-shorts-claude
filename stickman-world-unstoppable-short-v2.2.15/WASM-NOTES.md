# WASM di renderer (v1.16) — catatan eksperimen

Perintah Ade 28 Nov 2026 08:55 WIB: "coba WASM di renderer stickman biar
render lebih cepat". Aturan: profiling dulu sebelum port; port hanya
matematika terpanas; benchmark; kalau keuntungan <15%, WASM TIDAK jadi
default — dikemas sebagai eksperimen, bukan default.

## 1. Profiling — ke mana waktu render 31 detik pergi

Patokan: demo `mixed2d3d_demo` (930 frame, blur 2), waktu dasar v1.15
**11 mnt 34 dtk (694 dtk)**. Diukur di mesin ini (CPU berbagi 1,5 core,
agen lain ikut jalan — angka absolut bergoyang ±10% antar run, tapi
rasionya stabil). Alat: `tools/profile.mjs`, `tools/profile_drawmesh.mjs`,
`tools/profile_post.mjs`, `tools/cpu_prof.mjs` (Node --cpu-prof).

Per-frame (blur 1, median) — total per beat:

| beat | renderFrame | mesh build (a) | drawMesh (b) | kartu 2D | post | readback |
|------|-------------|----------------|--------------|----------|------|----------|
| A sawah (f 100) | 705 ms | 43 ms (6%) | 532 ms (75%) | 6 ms | 37 ms | 21 ms |
| B kelas (f 300) | 117 ms | 1 ms | 27 ms (24%) | 6 ms | 37 ms | 21 ms |
| C keluarga (f 600) | 472 ms | 4 ms | 142 ms (30%) | 6 ms | 37 ms | 21 ms |
| D pantai (f 800) | 294 ms | 7 ms | 192 ms (65%) | 4 ms | 37 ms | 21 ms |

Face count per frame: A 13.845 (paddyTerrace + ridge heightfield),
B 778, C 3.560 (tree 2.340 + flower 420 + cloud 800), D 4.586.

### (a) Matematika geometri — KECIL
Mesh dibangun ulang tiap frame (`thing3d()` di dalam `renderFrame`, tanpa
cache): beat A 43 ms, B 1 ms, C 4 ms, D 7 ms. Total ~3–4% dari waktu
render. Heightfield terbesar: ridge 80×30 (2.400 quad), ocean 48×30,
valley 48×32, beach 40×12.

### (b) Pemanggilan canvas — DOMINAN
`drawMesh` 24–75% dari frame. Di dalamnya, diukur dengan konteks canvas
palsu (semua pemanggilan canvas jadi no-op, matematikanya tetap jalan):
beat A 939 ms nyata vs 496 ms palsu; beat D 195 ms vs 98 ms — jadi
**~50% drawMesh adalah matematika JS, ~50% pemanggilan canvas nyata**.
CPU profile 20 frame beat C (--cpu-prof): `drawImage` **38,9%** (sprite
kartu karakter yang di-scale + filter grade full-frame), fungsi-fungsi
`mesh3d.js` ~30% (normal, `keyOf` string 5,3%, smooth normal, sort),
`fill`/`stroke`/`addColorStop` ~6%, GC 2,4%.
`applyGenre` (post chain: fog, wash, vignette, grain, filter grade via
scratch canvas) = **37 ms/frame** di semua beat; `drawHud` 0,2 ms (diabaikan);
`skyGrad` ~0 ms. Kartu karakter 2D murah: 1,4 ms per kartu (cache miss).

### (c) Encode — BUKAN bottleneck
60 frame beat C lewat driver asli (render + readback + ffmpeg): 15,45 dtk
(257 ms/frame); render saja tanpa ffmpeg: ~256 ms/frame. ffmpeg
(libx264 veryfast, crf 17) jalan paralel dan mengimbangi — encode hampir
tidak menambah wall time. Readback `c.data()` + `Buffer.from` = 21 ms/frame.

### Kesimpulan profiling
Bottleneck BUKAN matematika geometri (hanya ~3–4%) dan BUKAN encode.
Bottleneck adalah **drawMesh + pemanggilan canvas**: fill/stroke/gradient
per wajah + `drawImage` (sprite + filter grade) + matematika JS di dalam
drawMesh (peta string `keyOf`/`edgeKey`, normal halus per verteks, sort).

## 2. Port ke WASM (AssemblyScript) — eksperimen

Yang di-port: **hanya matematika pembuatan verteks** (mesh generation).
Semua yang lain (warna per wajah, shading, ink, sort, canvas, post,
encode) tetap di JS — memang di sanalah waktunya pergi.

- `engine/wasm/meshgen.ts` — AssemblyScript, formula-per-formula sama
  dengan JS (f64): `vhash`/`vnoise`/`fbm`/`sstep`, height `valleyH`/
  `beachH`/`ridgeH` (3 peak sebagai parameter)/`oceanH` (parameter t),
  emitter heightfield (grid dihitung sekali, quad [a,b,c,e] seperti JS,
  urutan loop i-luar/j-dalam SAMA dengan JS supaya urutan face identik)
  dan primitif `lathe`/`sphere`/`cyl`/`torus`/`disc`/`box`/`frustum`/
  `wedge` (termasuk winding v1.10.2: top/bottom sphere, bottom cap cyl
  yang dibalik). Dua scratch buffer: `verts` Float64Array (1M f64) dan
  `counts` Int32Array (128K face); tiap generator mengembalikan jumlah
  face. Grid heightfield memakai satu buffer scratch tetap (8192 f64) —
  bukan alokasi per panggilan (runtime stub tidak membebaskan memori).
  Warna tetap di JS (colFn closure tidak bisa menyeberang ke WASM),
  transformasi tetap di JS (`Mesh.xform`/`place`).
- `engine/wasm/build.mjs` — membangun ulang .wasm dari .ts
  (`npx asc … --runtime stub --optimize`); compiler AssemblyScript
  adalah dev tool di `~/workspace/stickman-skill-work/node_modules`,
  TIDAK ikut di paket skill. Output yang ikut: `meshgen.wasm`
  (11.319 byte) + `meshgen.wat` (bentuk teks, untuk audit).
- `engine/wasm/meshgen.mjs` — wrapper JS: memuat .wasm (async, dengan
  stub `env.abort`), membaca scratch buffer jadi array face JS,
  `loadWasmMeshgen()` / `wasmReady()` / `setUseWasm()` / `useWasm()`.
  Sampai .wasm termuat, semua panggilan fallback ke JS — renderer tidak
  pernah menunggu WASM.
- Wiring di `engine/mesh3d.js` (additive, API tidak berubah): tiap
  metode primitif mendelegasikan pembuatan verteks ke WASM **hanya**
  kalau WASM aktif (`useWasm()`); konstruksi face (`Mesh.add` dengan
  col + options) tetap di JS, jadi objek face identik di kedua jalur.
  `box`/`frustum` hanya lewat WASM kalau tidak ada `o.tf`/`o.s`
  (rotasi/skala tetap di JS). `heightfield` hanya lewat WASM kalau
  pemanggil memberi `o.wasmKind` — `engine/props3d.js` memberi hint
  itu untuk keempat terrain (`ridge` + `wasmPeaks`, `valley`, `beach`,
  `ocean` + `wasmT`); heightfield lain (mis. paddyTerrace bukan
  heightfield — ia pakai box/limb/ribbon) tetap jalur JS.
- `fallback/render_segments.mjs` — `STICKMAN_WASM=1` mengaktifkan
  WASM (dynamic import, path relatif terhadap file driver). Default
  (tanpa env var): perilaku tidak berubah — wrapper bahkan tidak
  di-import. `tools/profile.mjs` juga mengenal env var yang sama.
- Alat verifikasi (ikut di paket, di `tools/`): `tools/verify_wasm.mjs`
  (bandingkan verteks WASM vs JS per primitif) dan
  `tools/compare_wasm_frames.mjs` (bandingkan piksel frame WASM-on vs
  off lewat story asli).

### Verifikasi kebenaran (sebelum wiring dipakai render penuh)
`tools/verify_wasm.mjs` — 15 cek, semua lolos: 11 primitif
(lathe, sphere [24,16], sphere partial, cyl ±caps, torus xy/xz,
disc xz/xy, box, frustum, wedge) **bit-identik (max|Δ| = 0)** dengan
JS; 4 heightfield (ridge/valley/beach/ocean) max|Δ| ≤ **1,07e-12 m**
(valley, fbm) — selisih ulp terakhir antara libm V8 dan
AssemblyScript, ~1e-9 px di layar, tidak terlihat. Satu bug ketemu
dan diperbaiki saat verifikasi: loop quad WASM semula j-luar/i-dalam,
sedangkan JS i-luar/j-dalam — himpunan face sama tapi urutannya beda
(max|Δ| sempat 34,7 m pada perbandingan per-face); sesudah urutan
disamakan, semua cek lolos.
`tools/compare_wasm_frames.mjs` — 7 frame mixed2d3d_demo (satu per
beat + ujung): WASM-on vs WASM-off **pixel-identik (0 byte berbeda
dari 8.294.400 byte/frame)**.
Render penuh JS sesudah wiring (default, WASM off): md5 silent.mp4 =
**53502bbd…** — sama persis dengan demo v1.15, jadi wiring tidak
mengubah keluaran jalur JS sama sekali.

## 3. Benchmark — WASM vs JS (demo yang sama, mixed2d3d_demo 31 dtk)

Perintah render sama untuk kedua run
(`node fallback/render_segments.mjs example/mixed2d3d_demo/story.mjs
out/mixed2d3d_demo --blur 2`), mesin yang sama, segmen dihapus dulu
tiap run:

| run | waktu | md5 silent.mp4 |
|-----|-------|----------------|
| JS (default, WASM off) | **862 dtk (14 mnt 22 dtk)** | 53502bbd… |
| WASM on (`STICKMAN_WASM=1`) | **715 dtk (11 mnt 55 dtk)** | 53502bbd… (identik) |

Selisih nominal: **−147 dtk (−17,1%)**. Tapi angka itu **tidak bisa
diklaim sebagai efek WASM** — dan inilah kejujurannya:

- Pembagian per-beat menunjukkan selisih tersebar di SEMUA beat,
  termasuk beat yang hampir tidak punya geometri: frame 600–900
  (beat C/D, mesh build hanya 4–7 ms/frame) JS 199 dtk vs WASM 176 dtk
  (−12%). Di beat itu WASM hampir tidak menghemat apa-apa, jadi
  selisih 12% di sana pasti berasal dari beban mesin, bukan WASM.
- Micro-benchmark terkontrol (`tools/profile.mjs`, kedua mode
  berurutan dalam satu perintah, median): matematika geometri memang
  lebih cepat 30–47% dengan WASM (beat A 89,4 → 62,8 ms/frame,
  beat D 19,2 → 10,2 ms/frame), TAPI renderFrame end-to-end tetap
  dalam noise (beat A −3,5%, B +56%, C +12%, D +3%) — komponen
  drawMesh saja bergoyang +27–29% antar run padahal kodenya identik
  (murni beban mesin berbagi 1,5 CPU; run JS berjalan bersamaan
  dengan finisher PNG-squeeze dan pekerjaan bounty lain).
- Dari penghematan geometri saja, keuntungan end-to-end yang
  sesungguhnya ≈ **2–4%** (geometri hanya 3–9% dari waktu frame) —
  jauh di bawah bar 15%.
- Catatan beban: render v1.15 sendiri 694 dtk; kedua run hari ini
  lebih lambat secara absolut (862/715) karena mesin berbagi sedang
  sibuk — waktu absolut bergoyang, yang stabil hanya rasio di dalam
  satu run terkontrol.

**Keputusan: WASM TIDAK jadi default.** Ia dikemas sebagai eksperimen
opt-in (`STICKMAN_WASM=1`), dengan modul + alat verifikasi + catatan
ini. Jalur default tetap JS — keluarannya terbukti byte-identik
(md5 53502bbd… di ketiga render: v1.15, JS v1.16, WASM v1.16).

## 4. Aturan kemasan baru (Ade, 28 Nov 2026 09:13 WIB) — berlaku v1.16+

- **Video demo TIDAK masuk paket.** 10 file .mp4 demo (72 MB) di-exclude
  saat zip dengan pola presisi `*.mp4` saja (bukan pola direktori —
  pelajaran v1.6: pola terlalu luas pernah membuang stem audio di
  `audio/*/out/`). File mp4 di work copy TIDAK dihapus; demo tetap
  di-render dan disalin ke `~/workspace/your_files/` dengan nama baru
  (`demo-3d-v1.16.mp4`, md5 53502bbd…).
- **PNG lembar referensi — optimasi LOSSLESS.** 23 file
  (backview-*.png, char3d_demo/*-sheet.png, prop3d_demo/*):
  **10.290.984 → 10.080.568 byte (hemat 210.416 byte, 2,0%)**,
  semua pixel-identik (dicek per file sebelum diganti).
  Alat: `tools/optimize_pngs.py` (PIL `optimize=True`).
  `soil-block.png` dipertahankan aslinya (versi optimal 1,4% LEBIH
  besar). (v1.18: ke-23 file ini sekarang `.webp` lossy q80 skala
  50% — 10.080.568 → 883.140 byte; `soil-block.webp` 7.922 byte.
  Lihat `COMPRESSION-NOTES.md`.) optipng/oxipng tidak terpasang; pip menolak instal
  (PEP 668, environment externally-managed) — PIL adalah alat
  lossless yang tersedia. PNG-nya memang sudah terkompresi baik oleh
  encoder canvas, jadi hematnya kecil — itu hasil jujurnya.
- **Audio contoh — kompres ke mp3.** Dicek dulu: TIDAK ada kode yang
  membaca file wav genre_demo sebagai input engine — `music.wav`/
  `sfx.wav` adalah OUTPUT `tools/audio_engine.py` (ditulis, bukan
  dibaca); `tools/mix.py` mendekode input via ffmpeg sehingga mp3
  tetap bisa di-mix (diverifikasi: mix dengan stem mp3 menghasilkan
  `mix_raw.wav` 10,00 dtk tanpa error). 6 file wav →
  mp3 192k 48 kHz: **12.623.940 → 1.591.512 byte (hemat 11.032.428
  byte, 87,4%)**, durasi identik (10,6 dtk / 11,6 dtk). (v1.18: 6 mp3
  ini sekarang 96k — 1.591.512 → 803.682 byte, durasi tetap identik,
  mix terverifikasi end-to-end. Lihat `COMPRESSION-NOTES.md`.) Referensi
  path di dokumen diperbarui: `GENRE-NOTES.md` +
  `references/genre-pack.md` (hanya yang merujuk file contoh yang
  dikirim; alur generik di SKILL.md:124/127 + README.md:10 tetap
  menyebut .wav karena `audio_engine.py` tetap menulis .wav untuk
  pekerjaan baru). Koreksi: 3 file mp3 (`voice.mp3`) sudah mp3 dan
  tinggal di `audio/<genre>/`, bukan di `out/` — tidak ada yang
  perlu dikompres di sana. Total 9 file audio, direktori sama.
- Dampak ke ukuran paket: v1.15 88.895.708 byte (180 entri zip: 149 file,
  termasuk 10 mp4 ~73 MB) → **v1.16 10.773.582 byte (156 file, 0 mp4)**
  — 87,9% lebih kecil, hampir seluruhnya dari mp4 yang dikeluarkan
  (72 MB) + stem wav → mp3 (11 MB).

## 5. Tindak lanjut (bukan bagian v1.16)

Hotspot sebenarnya adalah matematika JS di dalam drawMesh (~30% CPU:
peta string `keyOf`/`edgeKey`, smooth normal, sort) — port core
matematika drawMesh ke WASM (adjacency berkunci integer, f64, urutan
operasi sama) plausibel menghemat 15–25% total, tapi perlu hati-hati
dengan selisih 1-ulp `Math.tanh`/`Math.hypot`. Dan cache mesh statis
di sisi JS (mesh dibangun ulang tiap frame tanpa alasan — beat A
hemat 43 ms/frame ≈ 6%) adalah kemenangan tanpa risiko. Keduanya
di luar cakupan v1.16.


