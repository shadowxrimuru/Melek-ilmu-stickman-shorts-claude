# WEB-RENDER-NOTES.md — Validasi jalur render web three.js (kit cartoon-audio-short)

Tugas: ITEM 3 V2-PLAN.md — VALIDASI saja, bukan integrasi.
Tanggal: 28 Nov 2026 (Sabtu malam WIB). Scratch: `~/workspace/stickman-skill-work/v2-scratch/web/`
Kit asli TIDAK diubah. Semua percobaan di scratch. Karakter bean-head mereka TIDAK disalin —
yang divalidasi hanya jalurnya.

## Verdict: JALAN SEBAGIAN — berfungsi, tapi GAGAL target kecepatan

Jalur render web three.js **jalan** di VM ini (frame ter-render benar, kualitas bagus),
tetapi **~37 dtk/frame**, yaitu 4–12× lebih lambat dari klaim kit (3–10 dtk/frame)
dan **12–70× lebih lambat dari fallback kita**. Bukan kemenangan kecepatan —
di VM ini jalur web adalah jalur paling lambat yang tersedia. Jangan integrasikan
untuk alasan kecepatan sebelum ada GPU/mesin yang jauh lebih besar.

Koreksi penting soal klaim: klaim "3–10 dtk/frame" pun sebenarnya TIDAK lebih
cepat dari fallback kita. 930 frame (video 31 dtk) × 3,5 dtk/frame = ~54 menit,
sementara fallback kita tercatat 8–14 menit untuk video 31 dtk yang sama.
Perbandingan "3–10 dtk/frame vs 11–23 menit" di rencana mencampur satuan
(per-frame vs total) — yang benar dibandingkan adalah total-vs-total (lihat tabel §4).

## 1. Cara kerja jalur ini (dari membaca kit)

- `engine/web/story.js` — semua shot/aktor/cahaya sebagai fungsi murni dari nomor
  frame `f` (`SHOTS`, `shotAt`, `camAt`, `dofAt`, `lightFor`, `worldAt`,
  `actorsAt(f, T)`, `fxAt(f, T)`). Contoh Mountain Man: `FPS = 30, TOTAL = 1254`
  (41,8 dtk, 12 shot).
- `engine/web/main.js` — renderer three.js r160: material toon + triplanar,
  world builder, kartu karakter 2D (canvas 1200×2000, origin di telapak kaki),
  ink dari pass normal+depth, grade (saturasi/gain/lift/vignette/flash), DOF
  48 tap. Alur: colour (RT HalfFloat, samples 4) → normal/depth → ink+grade →
  DOF ke layar. Mengekspos `window.renderFrame(f)` (mengembalikan data URL
  JPEG) dan `window.ready`.
- `engine/web/toonbase.js` — Pen API dari `mromidev/claude-animated-shorts`
  `toon.ts` (MIT, type sudah di-strip). `cast.js`/`castdefs.js` — karakter
  + outfit contoh (dhoti, kurta, sari, pagri, janggut, palu dua tangan).
  `cat toonbase.js cast.js > toon.js` (dibangun `tools/setup.sh`).
- `engine/render.mjs` — Playwright: server HTTP lokal menyajikan `web/`,
  `chromium.launch` dengan `--use-angle=swiftshader --enable-unsafe-swiftshader
  --ignore-gpu-blocklist --disable-gpu-sandbox`, viewport 1080×1920,
  tunggu `window.ready`, lalu per frame: `page.evaluate(renderFrame(f))` →
  tulis `frames/fNNNN.jpg`. `RESUME=1` melewati frame yang sudah ada.
  Mode `stills/<nama> "5,40,90"` dan mode `page` (screenshot `charsheet.html`).
- `finish.sh` — gain linear ke ~−14 LUFS + limiter −1 dBFS, encode H.264 CRF 17
  + AAC, QA freeze/black + loudness, `qa_sheet.jpg`. (Tidak dijalankan di
  validasi ini — hanya frame yang diuji.)
- Dependensi: Node 22.6+, Python 3 + numpy + Pillow, ffmpeg, Playwright +
  Chromium, three.js r160 (npm).

## 2. Lingkungan VM ini (diukur saat validasi)

- Node v24.22.1, npm 10.9.4, ffmpeg ada, python3 + numpy + PIL ada.
- CPU: `nproc` = 4, tapi cell berbagi 1,5 CPU; RAM total ~8 GB, tersedia
  ~1,2 GB saat pengujian. Tanpa GPU.
- Playwright: TIDAK terinstal global, tidak ada `~/.cache/ms-playwright`.
- Chrome sistem `/opt/meta-chromium/chrome` = "Muse Browser 157.0.8103.81"
  (lihat §5: tidak bisa dipakai Playwright).
- Chrome headless shell sudah ada di VM:
  `~/workspace/makefun/chrome-headless-shell-linux64/chrome-headless-shell`
  = Google Chrome for Testing 158.0.8127.88 — inilah yang akhirnya dipakai.

## 3. Langkah menjalankan (persis seperti yang dilakukan)

```bash
# 1. Salin kit ke scratch (kit asli hanya dibaca)
mkdir -p ~/workspace/stickman-skill-work/v2-scratch/web
cp -r ~/workspace/stickman-skill-work/ref-cartoon-short-full/kit \
  ~/workspace/stickman-skill-work/v2-scratch/web/kit-copy

# 2. Setup kit (salin engine ke proyek + install three.js + bangun toon.js)
cd ~/workspace/stickman-skill-work/v2-scratch/web
bash kit-copy/tools/setup.sh ~/workspace/stickman-skill-work/v2-scratch/web/mountain
# -> three@0.160.0 terinstal (web/node_modules), web/toon.js terbentuk.
#    setup.sh mencetak: "install playwright: npm i -g playwright && npx playwright install chromium"
#    (wajar: tidak ada Playwright global)

# 3. Install Playwright (lokal, di proyek) — BERHASIL
cd ~/workspace/stickman-skill-work/v2-scratch/web/mountain
npm i playwright --no-audit --no-fund        # "added 2 packages"

# 4. Install browser Playwright — GAGAL (lihat §5, jangan diulang tanpa izin Ade)
npx playwright install chromium
# -> Error: Failed to download Chrome for Testing 159.0.8154.6
#    (playwright chromium v1255), Download failure, code=1

# 5. Uji WebGL dengan Chrome headless shell yang sudah ada — BERHASIL
#    gl_test.mjs: playwright chromium.launch({ executablePath: <headless-shell>,
#    args: swiftshader... }) -> WebGL 2.0, renderer:
#    "ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)"

# 6. Varian render.mjs untuk scratch (SATU-SATUNYA perubahan dari kit):
#    render_local.mjs = render.mjs + executablePath ke headless shell di atas.
sed 's#const browser = await chromium.launch({#const browser = await chromium.launch({ executablePath: process.env.CHROME_EXE || "/home/hatch/workspace/makefun/chrome-headless-shell-linux64/chrome-headless-shell",#' render.mjs > render_local.mjs

# 7. Smoke test — 3 stills
node render_local.mjs stills/smoke "5,40,90"
# 8. Run berwaktu — 10 frame berurutan, shot 1 (frame 100-109)
node render_local.mjs frames/timed10 "100-109"
# 9. Pembanding fallback (salinan scratch dari skill kita + @napi-rs/canvas)
#    mkdir fallback-cmp; cp -r <skill>/fallback <skill>/engine + example/mixed2d3d_demo
#    npm i @napi-rs/canvas ; node time_frames.mjs   (renderFrame frame 0-59)
```

Contoh kit yang dipakai: **Mountain Man** (`story.js` bawaan kit, TOTAL 1254 frame).
Catatan: kit lengkap ini TIDAK berisi contoh soldier — soldier hanya ada di kit
ringkas (`ref-cartoon-short-kit/`). Jadi tidak ada pilihan contoh yang lebih kecil
di kit lengkap ini.

## 4. Angka terukur (semua dari perintah yang benar-benar dijalankan)

### 4.1 Render web kit (Mountain Man, 1080×1920, JPEG q0.95)

| Run | Frame | Waktu | Catatan |
|---|---|---|---|
| Smoke | f5 | 54,67 dtk | frame pertama (termasuk warmup shader) |
| Smoke | f40 | 41,59 dtk | = 2×48,13 − 54,67 (dari rata-rata kumulatif) |
| Smoke | f90 | 33,85 dtk | = 3×43,37 − 2×48,13 |
| Smoke total | 3 frame | 130,1 dtk render; wall 200,6 dtk | startup browser+page ≈ 70,5 dtk |
| Timed10 | f100 | 59,32 dtk | frame pertama run (warmup) |
| Timed10 | f101–f109 | 30,92 / 32,58 / 29,02 / 32,06 / 32,58 / 49,52 / 31,60 / 30,00 / 44,50 dtk | dihitung dari rata-rata kumulatif |
| **Timed10** | **10 frame** | **372,1 dtk → rata-rata 37,21 dtk/frame** | **rentang 29,0–59,3 dtk/frame** |

Steady-state (tanpa frame warmup pertama, f101–f109): 312,78 dtk / 9 = **34,75 dtk/frame**.
Ukuran output: tiap frame ~200–555 KB JPEG (smoke ~205–218 KB; f0109 555 KB —
shot 2 wide desa, lebih ramai). 10 frame timed10 = 3,3 MB.
Tidak ada error halaman selama render (`[page]`/`[pageerror]` kosong).

Proyeksi (dihitung, bukan diukur penuh):
- Video 31 dtk (930 frame) di jalur web ini: 930 × 37,21 ≈ **9,6 jam**.
- Mountain Man penuh (1254 frame): 1254 × 37,21 ≈ **13,0 jam**.
- Dengan klaim kit (3,5 dtk/frame): 930 × 3,5 ≈ 54 menit — tetap lebih lambat
  dari fallback (baris di bawah).

### 4.2 Pembanding: fallback kita (Node + @napi-rs/canvas, demo mixed2d3d 31 dtk)

Diukur di VM yang sama, sesi yang sama (sampel saya, `time_frames.mjs`, frame 0–59,
renderFrame saja, tanpa encode ffmpeg):

| Ukuran | Nilai |
|---|---|
| 60 frame | 189,5 dtk → **rata-rata 3,06 dtk/frame** |
| Median / min / maks | 2,70 / 1,60 / 8,92 dtk/frame |
| 10 frame terakhir (steady) | ~2,00 dtk/frame |
| Proyeksi video 31 dtk (930 f) | ~47 mnt (rata-rata) / ~31 mnt (steady) |

Angka fallback TERCATAT di SKILL.md kita (v1.17, run sebelumnya, mesin/beban
saat itu tidak tercatat — bukan pengukuran saya hari ini):
renderFrame beat A 528–531 ms/frame; full demo 31 dtk wall time 8 mnt 22 dtk /
11 mnt 34 dtk / 14 mnt 22 dtk (tiga run kode identik).

Selisih sampel saya (3,06 dtk/frame) vs catatan (0,53 dtk/frame) belum saya
selidiki penyebabnya — kemungkinan: VM berbagi 1,5 CPU sedang padat (agen v2
lain mungkin jalan bersamaan), frame 0–59 adalah beat terberat + warmup, dan
angka catatan mungkin dari mesin/beban berbeda. Yang pasti: di SEMUA angka
yang ada, fallback jauh lebih cepat dari web.

### 4.3 Tabel perbandingan total (video 31 dtk = 930 frame)

| Jalur | dtk/frame | Total 31 dtk | vs fallback |
|---|---|---|---|
| Web kit — klaim SKILL.md kit (~3,5 dtk/f, 2 core) | 3,5 | ~54 mnt | ~4–6× LEBIH LAMBAT dari fallback tercatat |
| Web kit — terukur VM ini | 37,21 | ~9,6 jam | ~12× dari sampel fallback sesi ini; ~69× dari fallback tercatat (8m22s) |
| Fallback kita — sampel VM ini | 3,06 | ~47 mnt | — |
| Fallback kita — tercatat SKILL.md v1.17 | ~0,54 (wall) | 8–14 mnt | — |
| Referensi Arifin (V2-PLAN item 15, klaim skill itu) | — | ~3–4 mnt per menit video | tercepat yang diklaim; belum divalidasi di sini |

## 5. Yang GAGAL + error persis + perbaikan yang dicoba

1. **`npx playwright install chromium` gagal download.**
   Error persis:
   `Error: Failed to download Chrome for Testing 159.0.8154.6 (playwright chromium v1255), caused by Error: Download failure, code=1`
   Penyebab: tidak diketahui pasti (download dari CDN Playwright gagal;
   npm registry sendiri bisa diakses — `npm i three` dan `npm i playwright`
   berhasil). Ada pemberitahuan persetujuan yang tidak terjawab tepat waktu
   untuk aksi ini — **jangan ulangi perintah ini tanpa Ade memintanya**.
   Perbaikan: pakai Chrome headless shell 158 yang SUDAH ADA di VM
   (`~/workspace/makefun/chrome-headless-shell-linux64/`) lewat
   `executablePath` — BERHASIL, WebGL jalan.
2. **Chrome sistem `/opt/meta-chromium/chrome` (Muse Browser 157.0.8103.81)
   ditolak Playwright.**
   Error persis (dari log Playwright):
   `[1128/151303.416827:ERROR:chrome/app/chrome_main_delegate.cc:1283] Hatch WebGL domain policy is required for browser startup`
   lalu proses exit code 13. Ini Chrome browser Muse yang dikunci policy —
   bukan browser untuk Playwright. Perbaikan: jangan pakai yang ini; pakai
   headless shell (butir 1). Tidak ada perbaikan lain yang dicoba.
3. **`--use-angle=gl` tidak mengubah backend.**
   Uji WebGL dengan `--use-gl=angle --use-angle=gl` tetap melaporkan
   `ANGLE (Google, Vulkan 1.3.0 (SwiftShader ...))` — flag diabaikan headless
   shell. Tidak ada backend GL/llvmpipe yang berhasil dipilih. Dampak: tidak
   bisa membuktikan apakah SwiftShader-Vulkan vs OpenGL yang lebih cepat;
   tetap di Vulkan SwiftShader.
4. **Kecepatan 10× di bawah klaim kit** (37 vs ~3,5 dtk/frame). Bukan error —
   hasil ukur. Penyebab pasti belum dibuktikan. Kandidat: hanya 1,5 vCPU
   berbagi (klaim "2 core" mungkin mesin lebih kencang), SwiftShader Vulkan,
   beban 1080×1920 + RT HalfFloat 4× MSAA + DOF 48 tap + ink pass,
   plus `toDataURL('image/jpeg', .95)` per frame. Profiling per-pass
   BELUM dilakukan (butuh instrumentasi `main.js` — tidak dikerjakan di
   validasi ini).
5. **Hal kecil:** `setup.sh` mencetak warning `cp: warning: behavior of -n
   is non-portable...` (kosmetik, setup tetap selesai) dan baris
   `install playwright: npm i -g playwright && npx playwright install chromium`
   (ekspektasi: tidak ada Playwright global — sesuai kenyataan VM).

## 6. Kualitas frame (dicek visual)

- `stills/smoke/f0040.jpg` (shot 1): BENAR — Manjhi bean-head, pagri merah,
  palu menghantam dinding batu retak, percikan + debu, ink hitam, shading
  toon, dunia 3D di belakang. 1080×1920 RGB.
- `frames/timed10/f0109.jpg` (shot 2): BENAR — crane dari wide: desa
  (rumah lumpur atap khapra, palem, pohon), ridge, Manjhi kecil berjalan di
  jalan desa, cahaya golden morning, bayangan, ink. Perpindahan shot 1 → 2
  dan kamera bergerak terbukti (bukan frame beku).
- `fallback-cmp/frames/fb_f0030.png`: pembanding fallback kita ter-render
  benar (karakter kita sendiri + HUD "EPS 115 · KARAKTER 2D DI DUNIA 3D",
  sawah 3D, papan judul).
- Yang TIDAK dicek: full video + audio + `finish.sh` (di luar scope
  validasi frame ini). Tidak ada frame hitam/putih di sampel yang dicek.

## 7. Status jalur web di skill KITA (dibaca, tidak diubah)

Jalur web sudah ADA kodenya di skill kita, tapi memang BELUM PERNAH dites
(sesuai catatan):
- `tools/render.mjs` — driver Playwright + SwiftShader (mirip kit, tanpa
  `executablePath`; viewport 1080×1920; menunggu `window.ready || window.err`).
- `engine/index.html` + `engine/main.js` — `main.js` baris 1:
  `import * as THREE from './lib/three.module.js'`; mengekspos
  `window.renderFrame` (baris 401) dan `window.ready` (baris 429).
- `tools/setup.sh` / `setup_v3.sh` — vendoring three.module.js + build
  `web/toon.js` + symlink Playwright global (yang tidak ada di VM ini).
- Di VM ini, `tools/render.mjs` kita akan gagal di `chromium.launch`
  dengan cara yang sama seperti kit sebelum `executablePath` ditambahkan —
  belum dibuktikan dengan menjalankan (sengaja tidak dijalankan: validasi
  ini memakai kit, bukan skill kita).

## 8. Langkah integrasi yang MASIH dibutuhkan (dokumentasi saja — JANGAN dikerjakan sekarang)

1. **Keputusan dulu: untuk apa?** Dengan angka di atas, integrasi jalur web
   TIDAK memberi kecepatan. Satu-satunya alasan integrasi adalah kualitas/
   fitur engine kit (DOF, ink, grade, route lines, map view) — bukan speed.
   Kalau Ade tetap mau, lanjut ke butir 2–6.
2. **Browser provisioning:** pilih SATU dan jadikan standar — (a) pakai
   headless shell yang sudah ada + `executablePath` dari env
   (perlu ditambahkan ke `tools/render.mjs` kita + kit), atau (b) install
   Playwright Chromium resmi (butuh persetujuan Ade + download berhasil —
   butir §5.1). Jangan andalkan Chrome sistem Muse (policy-locked).
3. **Port pola, bukan contoh:** ambil dari kit hanya pola pipeline-nya
   (driver `render.mjs` + flag SwiftShader + loop RESUME + alur
   stills → sheet → full render + `finish.sh`). `story.js`/`cast.js`/
   `castdefs.js` kit adalah contoh — JANGAN disalin (karakter bean-head
   bukan milik kita). Dunia + cast kita tetap dari engine skill kita.
4. **Uji jalur web KITA end-to-end** (belum pernah): vendoring three.js via
   `setup_v3.sh`, render beberapa stills dari `engine/main.js` kita, ukur
   dtk/frame-nya sendiri — diperkirakan sekelas kit (~30–40 dtk/frame di
   VM ini) karena bebannya mirip, tapi ini baru dugaan.
5. **Profiling bila kecepatan mau dikejar:** instrumentasi per-pass di
   `main.js` (colour vs normal/depth vs ink+grade vs DOF vs toDataURL),
   coba turunkan MSAA/DO tap atau resolusi kerja, dan uji di mesin dengan
   GPU/vCPU lebih besar. Tanpa ini, klaim "3–10 dtk/frame" tidak bisa
   dipegang.
6. **Catatan paket:** three.js r160 + Playwright + Chromium menambah ukuran/
   dependensi besar — v2 dibatasi 1–10 MB (keputusan Ade); engine web
   kemungkinan besar TIDAK muat sebagai vendor di paket dan harus tetap
   diinstal saat setup (seperti sekarang: `npm i three` saat setup).

## 9. File bukti (semua di scratch)

- Draft ini: `~/workspace/stickman-skill-work/v2-scratch/web/WEB-RENDER-NOTES.md`
- Proyek kit: `~/workspace/stickman-skill-work/v2-scratch/web/mountain/`
  (salinan setup.sh + `render_local.mjs` + `web/node_modules/three`)
- Kit asli (hanya dibaca): `~/workspace/stickman-skill-work/v2-scratch/web/kit-copy/`
- Smoke stills: `mountain/stills/smoke/f0005.jpg, f0040.jpg, f0090.jpg`
- Run berwaktu: `mountain/frames/timed10/f0100.jpg`–`f0109.jpg` (3,3 MB),
  log: `~/workspace/stickman-skill-work/v2-scratch/web/timed10.log`
  (isi: `frame 100 done (1 rendered, 59.32 s/frame)` … `DONE 10 frames in 372.1 s`)
- Uji WebGL: `~/workspace/stickman-skill-work/v2-scratch/web/gl_test.mjs`,
  `gl_test2.mjs`
- Pembanding fallback: `~/workspace/stickman-skill-work/v2-scratch/web/fallback-cmp/`
  (`time_frames.mjs`, `frames/fb_f0000.png, fb_f0030.png, fb_f0059.png`)
