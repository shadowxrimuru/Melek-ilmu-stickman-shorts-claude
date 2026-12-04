# Lembar Referensi Visual — Semua Isi Skill (v2.2)

Perintah Ade 29 Nov 2026 07:31 WIB: gambar yang memperlihatkan **apa saja
yang ada di skill ini**, sebagai contoh untuk Claude nanti; dikompres, makin
banyak makin baik. Lokasi: `references/sheets-v2.2/` (22 file WebP — 17 di tabel + 5 sheet tekstur Eps 40 — + 8 script generator + 1 script kompresi + 1 file sumber JPG sheet 06). **Hanya menambah** — 0 file lama
diubah/dihapus, 0 file engine disentuh, SKILL.md tidak diedit (koordinator
yang memasukkan daftar ini ke seksi v2.2).

## Daftar sheet (total 17 file, 1.435.804 byte = 1,37 MiB)

| # | File | Isi (jumlah sel) | Ukuran | Dimensi WebP |
|---|---|---|---|---|
| 01 | `01-bodies-family.webp` | 5 model tubuh + 7 kostum keluarga (12) | 39.266 | 810×1920 |
| 02 | `02-costumes-front.webp` | 29 kostum, tampak depan (29) | 94.240 | 1620×2400 |
| 03 | `03-costumes-back.webp` | 29 kostum, tampak belakang (29) | 80.614 | 1620×2400 |
| 04 | `04-poses.webp` | 25 pose (25) | 63.068 | 1620×2400 |
| 05 | `05-torso-wardrobe.webp` | 17 tipe torso / pakaian atas (17) | 45.834 | 1620×1440 |
| 06 | `06-hair.webp` | Berbagai Macam Gaya Rambut Rapi — 12 laki-laki + 12 perempuan (24) | 228.828 | 1312×1199 |
| 07 | `07-expressions.webp` | 16 wajah + mood senang (17) | 127.278 | 1080×2400 |
| 08 | `08-props-makanan.webp` | 8 buah (8) | 21.952 | 1080×960 |
| 09 | `09-props-alam.webp` | alam + hewan + biji/padi (37) | 107.492 | 1620×3360 |
| 10 | `10-props-benda.webp` | benda + rumah + kendaraan + diorama soil-block (40) | 96.570 | 1620×3360 |
| 11 | `11-candi-borobudur.webp` | Candi Borobudur, 6 sudut/parameter (6) | 34.512 | 810×960 |
| 12 | `12-terrain.webp` | lembah, sawah terasering, pantai (3) | 35.268 | 810×480 |
| 13 | `13-camera-shots.webp` | 13 shot + shotReverse-B (14) | 101.876 | 810×2400 |
| 14 | `14-genres.webp` | 8 preset genre (8) | 32.836 | 810×1440 |
| 15 | `15-vs-components.webp` | meter, stamp, slider, VS_SAFE, split, focus (6) | 53.956 | 810×960 |
| 16 | `16-light-presets.webp` | 6 preset cahaya (6) | 23.854 | 810×960 |
| 17 | `17-hats.webp` | 15 tipe topi 3D + hijab ×3 gaya, depan (17) + 8 topi perbaikan v2.2 dari samping (8) + 15 topi 2D (15) = 40 sel | 248.360 | 1080×4800 |
| | **TOTAL 321 sel** | | **1.435.804 byte (1,37 MiB)** | |

Anggaran: paket v2.1 = 2,93 MB; paket v2.2 dengan sheet ini ≈ 2,93 + 1,99
(dir ini total 2.091.481 byte termasuk script + sumber JPG sheet 06) ≈ **4,9 MB** — masih dalam
rentang 1–10 MB. Kompresi **WebP lossy q80 @50%** (resep v1.18,
COMPRESSION-NOTES.md) — TIDAK perlu turun ke q70 @40%: total sheet hanya
1,42 MiB, jauh di bawah batas ~4 MB. Semua WebP divalidasi (dibuka ulang
dengan PIL, dimensi cocok dengan 50% PNG).

## Cakupan per kategori (tugas Ade)

1. **5 model tubuh + kostum keluarga** — sheet 01: `adult, fem, slim,
   heavy, child` (BODY_MODELS, engine/char3d.js; tinggi ~1,69–1,73 m,
   child ~1,44 m; headY/headR di label) + keluarga `ayah, ibu, ibuHijab,
   anakLaki, anakPerempuan, kakek, nenek`. Kostum lengkap 29 nama ada di
   sheet 02/03.
2. **Gaya rambut — target visual dari Ade (v2.2.15)** — sheet 06: lembar
   "Berbagai Macam Gaya Rambut Rapi" dari Ade (4 Des 2026): 12 gaya
   laki-laki + 12 gaya perempuan (24 sel). Lembar ini TARGET VISUAL,
   bukan hasil render engine: gaya yang sudah terverifikasi rapih di
   engine tetap hanya `cepak` / `buzz` / `bowl` / `peci` (lelaki) dan
   hijab `pasmina, syari, bergo` / ponytail / sanggul / bob (perempuan);
   `quiff` dan `sidepart` tetap dilarang (terbukti kusut di uji render);
   `kepang` tidak ada di engine; gaya lain di lembar wajib uji render
   still dulu sebelum dipakai (lihat `KERAPIAN-KARAKTER-NOTES.md` §7).
   File sumber asli gambar Ade: `06-hair-sumber-ade.jpg` di folder yang
   sama. (Lembar lama — 37 gaya render engine + 3 hijab — diganti 4 Des
   2026 atas perintah Ade.)
3. **12 ekspresi** — sheet 07: ke-12 mood `CH_MOODS` (netral, senang,
   bahagia, tertawa, marah, sedih, menangis, terkejut, takut, malu,
   lelah, berpikir) + 5 wajah `CH_FACES` lain (senyum, mengantuk,
   sombong, gugup, keras kepala) = 17 sel. `senang` tidak ada di
   CH_FACES — dirender via `look.mood`.
4. **Semua prop/benda termasuk candi Borobudur baru** — sheet 08+09+10:
   **84/84 `PROP_KINDS`** (8 makanan + 37 alam + 39 benda) + diorama
   `soil-block` (2 biji + akar). Sheet 11 khusus candi: depan (tangga
   +Z), 3/4, dari atas (stupa puncak), `detail:'low'` (19 stupa),
   `moss:false`, dan skala vs karakter (candi scale 1,2 ≈ 8,4 m vs
   petani 1,7 m). Ukuran terukur candi: 4.172 face, 8×8×~7 m @ scale 1
   (BOROBUDUR-NOTES.md).
5. **Terrain** — sheet 12: stills asli `example/body_terrain_demo`
   (dengan GRADE, seperti video final): lembah + jalan + sungai (f100),
   sawah terasering (f400), pantai + laut (f800). Fungsi tanah:
   `valleyH`, `beachH`, `roadPath` (engine/props3d.js). Prop terrain
   sebagai objek ada di sheet 09 (valley, beach, paddyTerrace, forest,
   mountain, ridge, river, ocean, wave, roadHill, paddyField).
6. **13 shot kamera / 3 mode** — sheet 13: ke-13 id `SHOTS`
   (engine/shots.js) dirender dari SATU adegan yang sama via `shotCam()`
   + `shotReverse-B` (sisi lawan dialog) = 14 sel. Label tiap sel: mode
   (A/B/C, dari `references/camera-shots.md` §3) + dist + fov + move.
   `windowFrame` = komposisi layar (bukan kamera 3D — `shotCam`
   mengembalikan null; bingkai jendela digambar di atas close-up).
   `slowPushIn` = frame AWAL (medium, fov 34); gerakannya zoomIn pelan
   ke close-up (lihat `shotKeys`).
7. **Preset genre** — sheet 14: 8 genre `GENRES` (cinematic, horror,
   education, comedy, action, drama, fantasy, storm), adegan dasar yang
   sama + `applyGenre()` asli (wash, darkness + light hole horror,
   vignette, grain, filter, rain storm, letterbox cinematic). Label:
   nilai wash/gelap/vig/grain/letterbox per genre.
8. **Komponen VS explainer** — sheet 15: `drawVsMeter` (level 85/50/20
   + aturan warna hijau ≥60 / kuning 30–59 / merah <30),
   `drawVsStamp` (BUKAN ITU! + MITOS!), `drawVsSlider` (PAGI/MALAM +
   INTROVERT/EXTROVERT), diagram `VS_SAFE` (x 100–980, y 220–1500,
   pita teks y 1250–1420, dagu ≤ 1235), still split `vs_demo` f350
   (dua baterai) + still focus f150 (Pagi, meter 90).
9. **Preset cahaya** — sheet 16: SIANG (az 75°/el 48°, sunI 2,3, hemiI
   0,9), SENJA (az 15°/el 9°, sunI 5,5, hemiI 0,5), INDOOR (az 10°/el
   25°, sunI 1,8 — TURUNAN), VS SPLIT biru/kuning (lit per-kanal +
   redup 0,45), MALAM/target v2 (Y' p50 0,39, colourfulness 56,
   vignette 0,71). **Semua preset cahaya adalah DOKUMEN saja
   (LIGHT-PRESETS.md) — belum diimplementasikan di kode mana pun.**
   Sheet ini memvisualisasikan warna langit + posisi matahari + wash
   dari angkanya, BUKAN render engine.

Bonus di luar 9 kategori: sheet 04 = **25 pose** (CH_POSES ternyata
berisi 25, bukan 18 — ada 7 tambahan dari `Object.assign`: lap, typing,
phoneHold, phoneLow, guard, punch, runArms); sheet 05 = **17 tipe
torso** (CH_TORSO) dengan flag-nya (hood/zip/vest/coat/bib/apron/
pattern/collar/tie/pocket/patch/plate/notch).

## Cara Claude memakai sheet ini

- Pilih karakter: sheet 01 (model tubuh + keluarga) → 02/03 (kostum
  depan/belakang — nama di label = kunci `CH_COSTUMES`) → 06 (rambut:
  `hair: { style, color }`; hijab: `hat: { type: 'hijab', style }`) →
  05 (tipe `outfit.type`) → 07 (ekspresi: nama mood Indonesia =
  `CH_MOODS`, atau nama Inggris = `CH_FACES`).
- Pilih pose: sheet 04 (nama = kunci `CH_POSES`; `think` = tangan di
  DAGU (328,410), perbaikan v2).
- Pilih benda/terrain: sheet 08/09/10 (nama = kunci `PROP_KINDS`,
  pakai `prop3D(kind, o)` / `thing3d(kind, o, p, s)`; jumlah face di
  label = biaya render) → 11 (candi) → 12 (terrain + `valleyH` /
  `beachH` / `roadPath`).
- Pilih kamera: sheet 13 (id = kunci `SHOTS`; mode A/B/C di label;
  aturan tiap mode di CAMERA-DECISION.md).
- Pilih suasana: sheet 14 (id genre = kunci `GENRES`) + 16 (preset
  cahaya — angka dari LIGHT-PRESETS.md, perlu diterjemahkan ke render
  karena belum ada di kode).
- VS explainer: sheet 15 (`drawVsMeter/drawVsStamp/drawVsSlider` di
  engine/vs.js; `vsSplit/vsFocus` di fallback/kit.mjs; aturan layout di
  VS-EXPLAINER-NOTES.md + LAYOUT-ARIFIN-NOTES.md).
- Pilih topi/aksesori kepala: sheet 17 (nama = `hat.type` di
  `hat: { type, color, band, style, pin }`; hijab: `hat: { type:
  'hijab', style: 'pasmina'|'syari'|'bergo', pin }`; sel samping
  membuktikan topi menempel — aturan rilis: cek depan DAN samping;
  sel "(2D)" = wujud yang sama di jalur gambar 2D `chHat`).

## Cara sheet dibuat (reproduksi)

- Generator: `references/sheets-v2.2/gen_chars_a.mjs` (01–03),
  `gen_chars_b.mjs` (04–07), `gen_props.mjs` (08–11),
  `gen_scenes_a.mjs` (12–13), `gen_scenes_b.mjs` (14–16),
  `gen_hats.mjs` (17), dibantu
  `sheet_lib.mjs` (render 1080×1920 → sel 540×960 + bar label).
  Pola mengikuti `tools/char3dsheet.mjs` / `tools/prop3dsheet.mjs`
  (View + drawMesh + char3D/prop3D) dan `look_stills.mjs` (stills
  story + grade). Semua render memakai engine skill sendiri — bukan
  gambar tempelan. Sheet 17 memakai kamera close-up sendiri
  (`HAT_CLOSE` dist 2,2 m + shift +140, supaya ujung kerucut wizard
  tidak tertutup bar label; `HAT_SIDE` kamera di +X tanpa memutar
  mesh) dan TIDAK memakai `expandHex()` — bug hex 3-digit sudah
  diperbaiki di engine (`fallback/r3d.mjs`, v2.2). Sel 2D sheet 17
  dirender via `charFront` (600×1000, geser +30 px supaya kerucut
  wizard tidak terpotong tepi atas) lalu di-crop ke daerah kepala.
- Kompresi: `references/sheets-v2.2/compress_sheets.py` (PIL, WebP
  q80 @50%, method 6; memvalidasi tiap WebP dengan membuka ulang).
  PNG antara ada di `/tmp/sheets-v22-oyan/` (scratch, bukan bagian
  paket). Regenerasi: jalankan generator → jalankan compress lagi.
- Waktu render total: ~3 menit (render karakter ~0,3 dtk/frame;
  ~300 render 3D + 5 stills story).

## Batasan + temuan jujur (dibaca sebelum memakai)

1. **BUG ENGINE DITEMUKAN — warna hex 3-digit crash render 3D.**
   `fallback/r3d.mjs` `hex()` mengasumsikan hex 6 digit:
   `hex('#222') = [34, 2, NaN]` → `mulC` → `'#2102NaN'` → jalur
   gradien `drawMesh` (engine/mesh3d.js) melempar
   `addColorStop('#2102NaN')` dan SELURUH frame gagal. Korban:
   kostum **dokter + koki** (sepatu `color: '#222'`) — keduanya TIDAK
   BISA dirender 3D apa adanya oleh skill ini (story apa pun yang
   memakai mereka akan crash di frame itu). `polisi` (`tieColor:
   '#222'`) tidak crash tapi dasinya salah warna — terverifikasi: mesh
   polisi berisi 12 face `col '#222'` (dasi, engine/char3d.js:1006);
   `mulC` menghasilkan fillStyle invalid yang diabaikan canvas secara
   diam-diam, jadi dasi digambar dengan warna face sebelumnya (menyatu
   dengan seragam, dasi praktis tidak terlihat). **Sheet ini memakai
   workaround di sisi generator saja**
   (`sheet_lib.mjs` `expandHex()`: `'#222'` → `'#222222'` pada look
   yang diteruskan ke `char3D`) — engine TIDAK diubah. Perbaikan
   sebenarnya (buat `hex()`/`shade()` tahan 3-digit, atau ubah
   `'#222'` → `'#222222'` di `CH_COSTUMES`) diserahkan ke koordinator
   / agen perbaikan engine.
2. **Karakter kecil di frame.** Sheet 01–05 memakai kamera yang sama
   dengan `tools/char3dsheet.mjs` (dist 7,4 m) — karakter memenuhi
   ~25% tinggi sel, banyak langit/tanah kosong. Konsisten dengan sheet
   v1.10 yang sudah ada di paket; label tetap terbaca, kostum tetap
   dikenali. Close-up (sheet 06–07) memakai kamera CLOSE (dist 1,7 m)
   dan memenuhi frame.
3. **Banyak gaya rambut 3D hanya beda tipis.** Di sheet 06, gaya
   short/bob/long/side/bangs/curtain/wavy/wolfcut/comma/twoblock/
   undercut/sidepart merender dome + fringe yang hampir sama; bedanya
   hanya detail siluet/fringe. Itu perilaku engine (`hair3D`), bukan
   cacat sheet — perbedaan antar-gaya jauh lebih kentara di jalur 2D
   (lihat alias "2D:" di label). Yang benar-benar beda bentuk di 3D:
   spiky, afro, mohawk, bun, topknot, kidbuns, pigtails, ponytail,
   balding, cepak, flattop, elder/grandpa/grandma (uban), long
   (juntai panjang), hijab.
4. **Prop datar/pipih nyaris tidak terbaca di sheet prop.** `ocean`,
   `beach`, `valley`, `ridge`, `coin` (sheet 09/10) adalah mesh lebar
   dan pipih — kamera bbox-fit melihatnya hampir edge-on sehingga
   hanya tampak selapis tipis. Lihat sheet 12 (adegan terrain) untuk
   wujud aslinya di dalam scene. Artefak yang sama ada di sheet prop
   v1.10 (`tools/prop3dsheet.mjs`) — bukan hal baru.
5. **Tanah di sheet prop berundak.** Quad tanah `[-8,0,12]…[8,0,-6]`
   dari `renderOne` (tools/prop3dsheet.mjs) tepi-tepinya tampak
   sebagai undakan cokelat di horizon, terutama pada prop besar
   (candi, mountain). Subjek tidak tertutup; ini artefak tooling lama.
6. **Sheet 13: artefak adegan.** Di sel `wide`, lengan karakter G
   (nenek) sedikit masuk di tepi kanan frame; di sel `pov`, ada
   sepotong atap rumah di tepi atas. Keduanya karena adegan berisi 4
   karakter sekaligus — framing tiap shot-nya sendiri sudah benar
   (sesuai `shotCam()`).
7. **Sheet 14: label storm terpotong.** Sub-label storm ("…hujan")
   terpotong elipsis 50 karakter oleh pemotong label. Hujan tetap
   terlihat di gambarnya (garis-garis hujan storm).
8. **Sheet 15, sel split: sisi Malam nyaris siluet.** Itu BUKAN cacat
   sheet — itu kondisi skill saat ini (LIGHT-PRESETS.md §8.3: wajah
   Malam Y' p50 0,098; perbaikan redup 0,45 menunggu keputusan Ade).
9. **Sheet 16 bukan render engine.** Lihat butir 9 di atas: preset
   cahaya belum ada di kode; visualisasi langit/matahari/wash-nya
   digambar dari angka dokumen (warna langit biru/kuning VS adalah
   perkiraan dari tampilan EPS 35, bukan angka terukur).
10. **Cacat lama yang ikut terekam (bukan dibuat sheet ini):** alis
    `nervous` tampak terbelah di sheet 07 (cacat v2.1 yang sudah
    dicatat); topi polisi di sheet 02/03 tampak menempel di kepala
    pada render ini (agen topi sedang memperbaiki `char3d.js` /
    `chars.js` paralel saat sheet dibuat — tidak ada syntax error yang
    mengganggu render; bila hasil akhirnya berbeda, regenerasi sheet
    02/03 saja).
11. **Sheet 17 (topi) — cakupan + temuan.** 40 sel: 17 depan 3D (15
    tipe `hat3D` + hijab pasmina/syari/bergo), 8 samping 3D (kedelapan
    topi yang diperbaiki v2.2: cap, hardhat, beanie, crown, wizard,
    top, grad, headband), 15 depan 2D (`chHat`). Semua topi
    menempel ke kepala dari depan DAN samping — tanpa celah langit
    (yang dulu ada di cap/hardhat/grad/headband). Detail perbaikan
    v2.2 terbaca: kancing emas cap di puncak, bintang emas wizard di
    kerucut, pita merah top sebagai cincin, papan grad duduk di
    skullcap, tassel grad menggantung, headband cincin merah utuh,
    pin emas hijab pasmina. **Ukuran 248.360 byte — di atas target
    <150 KB** (40 sel close-up @50 KB/Mpx; diukur per seksi: depan
    132 KB, samping 46 KB, 2D 71 KB). Target itu tidak tercapai
    tanpa membuang isi: menghapus 8 sel samping saja hanya turun ke
    ~203 KB, dan crop ketat hanya menghemat ~12% (isi sel 3D sudah
    memenuhi 117–959 dari 960 px). Diterima apa adanya karena alasan
    targetnya tetap terpenuhi — total paket v2.2 ≈ 4,5 MB, jauh di
    bawah 10 MB. **Artefak yang ikut terekam (bukan cacat sheet,
    sudah ada di still audit `hat_audit_after/` yang disetujui):**
    (a) ujung strand rambut tampak sebagai takik kecil di atas brim
    wizard — di still audit berupa 3 bintik gelap (rambut pendek),
    di sheet ini berupa takik putih/abu karena penyihir berambut
    panjang abu-abu; (b) garis-garis hitam pendek di atas pita
    headband + di dahi bawah pita — ujung strand + ink facet torus,
    sama persis seperti di still audit; (c) 1 bintik hitam kecil
    dekat puncak kubah cap/hardhat (sudah dicatat di
    HAT-FIT-NOTES.md, keputusan STOP). Sel 2D hijab memakai tampang
    BELAKANG (depan 2D hanya busur tipis di dahi; drape bahu yang
    terbaca sebagai hijab ada di belakang).
12. **Yang TIDAK tercakup:** sheet audio (genre audio ada di
    `GENRE-NOTES.md` + `example/genre_demo/audio/`, bukan visual)
    dan sheet gerakan/animasi (video demo mp4 sudah ada di
    `~/workspace/your_files/`).

## Verifikasi visual (dilakukan 29 Nov 2026, sebelum penyerahan)

- Ke-16 WebP dibuka dan dibaca satu per satu: semua label terbaca,
  semua sel berisi gambar (0 sel blank), tidak ada item terpotong
  (kecuali butir 4/6/7 di atas yang dicatat).
- Sheet 17 (29 Nov 2026, setelah penyerahan sheet 01–16): WebP
  dibuka dan dibaca per seksi (depan 3D / samping 3D / 2D) + 5 sel
  di-zoom resolusi penuh (wizard + headband + cap depan, top +
  grad samping); 40/40 sel berisi gambar, 0 blank, 0 label
  terpotong, ujung kerucut wizard tidak tertutup bar label; tiap
  sel depan dibandingkan dengan still audit `hat_audit_after/`
  (wizard + headband) — artefak yang sama, tidak ada cacat baru.
  Dimensi WebP 1080×4800 = 50% dari PNG 2160×9600; file valid
  (dibuka ulang dengan PIL).
- Jumlah sel dihitung dari sumbernya: `Object.keys(CH_COSTUMES)` 29,
  `CH_POSES` 25, `CH_TORSO` 17, gaya rambut 37 + hijab 3,
  `CH_FACES` 16 + mood senang 1, `PROP_KINDS` 84 (dicek: tidak ada
  yang terlewat — 4 hewan cat/dog/rabbit/fox sempat tertinggal lalu
  ditambahkan), `SHOTS` 13 + shotReverse-B, `GENRE_IDS` 8.
- Dua kali perbaikan selama verifikasi: (a) judul dalam sel sheet 15
  (METER/STAMP/SLIDER/VS_SAFE) semula tertutup bar label → judul
  digeser ke bawah (y 150 → 300) dan label VS_SAFE digeser (y 300/350
  → 440/490), lalu sheet 15 di-render ulang + dikompres ulang;
  (b) 4 prop hewan ditambahkan ke sheet 09.
