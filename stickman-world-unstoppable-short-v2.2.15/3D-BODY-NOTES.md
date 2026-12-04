# 3D Body & Terrain Notes (v1.11)

Paket v1.11 "badan & terrain mulus" — perintah Ade 27 Nov 2026 22:23 WIB:
"v1.10.2 udah bagus. Buat mulus setiap permukaan tubuh dan badan, baju, dahi ke
tangan, badan ke kaki seperti manusia pada umumnya, badan masih segi empat
perbaiki, rambut, penutup kepala, hijab dimuluskan, dibuat dengan model yang
berbeda, permukaan tanah gunung sungai laut jalan ada gelombang, jalan naik
turun, sawah ada jalan di atas pematang, gunung tidak segitiga doang. Boleh
ambil contoh dari Google sambil belajar. Jangan terburu-buru — beres besok
jam 05:00 WIB dengan hasil memuaskan."

## Referensi (Google, dipelajari bentuknya — karakter kita sendiri)

File: `~/workspace/stickman-skill-work/refs-v111.md` + 7 gambar di
`~/workspace/stickman-skill-work/refs-v111/` (01–07). 28 URL, 4 per topik.

| Topik | Yang dipelajari |
|---|---|
| Karakter 3D kartun mulus | Dada→pinggang→pinggul = SATU kurva-S mengalir (bola/frustum bertumpuk dengan radius berubah halus, bukan 3 frustum disambung). Leher–bahu menyatu lewat trapezius. Lengan/kaki = kapsul meruncing. Proporsi Pixar: bahu ≈ 2 lebar kepala, pinggang ≈ 1,4, pinggul ≈ 1,8. |
| Hijab 3D | Bola kepala diperbesar ~10–15% + drape kapsul pipih melebar di bahu; hem bergelombang 2–3 lipatan; lipatan = shading, bukan garis; undercap = torus tipis 1–2 tingkat lebih gelap di garis dahi. |
| Pematang sawah | Bund = setengah kapsul/torus memanjang mengikuti kontur (puncak membulat = jalan); teras = pita melengkung mengikuti garis kontur, makin ke atas makin sempit; warna selang-seling hijau muda–hijau tua–coklat–biru pantulan air. |
| Punggung gunung + lembah | Ridge naik-turun + 2 lereng (terang vs bayangan, 1–2 tingkat warna) + topi salju bertepi bergelombang; terrain = bola raksasa pipih bertumpuk; lapisan jauh memudar biru pucat. Peringatan: kebanyakan hasil "kartun 3D" itu low-poly ber-facet — hindari; ambil komposisi, render dengan shading halus per-vertex. |
| Sungai | Pita melengkung melebar–menyempit (bola pipih/kapsul sepanjang kurva); aliran ditunjukkan murah dengan highlight putih di sekitar batu + batu bulat menonjol + riak tipis; air dangkal lebih terang dengan dasar berbatu samar, air dalam lebih gelap. |
| Ombak laut | Torus terbuka / kapsul bengkok membentuk barrel berongga; gradien 3 warna (biru gelap dasar → turquoise dinding → cyan/putih bibir); buih = bola-bola putih kecil bertumpuk + droplet; siluet satu kurva-S tebal, ink hanya di siluet luar. |
| Jalan berbukit | Pita kapsul/plat yang masing-masing mengikuti tinggi terrain (jangan satu bidang datar); tikungan = kurva-S lembut atau hairpin membulat; garis tengah kuning putus-putus = detail murah yang membuat jalan terbaca; komposisi: jalan masuk dari bawah-depan, berkelok, hilang di balik bukit. |

Benang merah semua referensi: semua membulat (bola + kapsul + torus bengkok
tessellasi tinggi); transisi = overlap + shading, bukan sambungan tepi-ke-tepi;
2–3 warna per objek (dasar + bayangan + highlight, satu gradien cahaya global);
ink hanya di siluet luar; figur manusia kecil di shot terrain lebar memberi
skala dan kehidupan.

## Perubahan engine

### `engine/mesh3d.js` — 2 primitif baru
- `lathe(cx, cy, cz, profile, col, o)` — permukaan revolusi; profile =
  `[[rx, rz, y], ...]` bawah→atas, penampang elips, `o.seg` default 16,
  `o.ph` rentang parsial (radian). Winding sama dengan `cyl` (terverifikasi
  +1.00). Radius harus > 0 (pakai 0.001, jangan 0).
- `heightfield(cx, cz, w, d, nx, nz, hfn, col, o)` — permukaan grid,
  y = hfn(x, z) deterministik, `o.colFn(x, z, h)` warna per-quad. Winding
  [p00, p01, p11, p10] menghadap +Y. Jaga nx/nz sedang (48×20 ≈ 1000 face)
  atau render frame melambat drastis.
- **`keyOf` (baris ~197): BUG sejak v1.10 diperbaiki.** `Math.sin(2π)` =
  -2.4e-16 sehingga seam ph bola menghasilkan "-0.00000" di satu sisi dan
  "0.00000" di sisi lain — vertex seam tidak pernah merge, tepinya di-ink
  sebagai siluet: garis gelap vertikal di tengah setiap wajah dan topi hijab.
  Sekarang nilai |v| < 5e-6 dinormalisasi ke 0 sebelum toFixed(5). Garis
  hilang dari semua wajah dan topi hijab.

### `engine/char3d.js` — badan mulus + 5 model + rambut/hijab
- **`BODY_MODELS`**: `adult`, `fem`, `slim`, `heavy`, `child` — masing-masing
  punya lathe `prof` ([[rx, rz, y], ...] pinggul→leher, satu kurva-S mengalir),
  `headR`, `headY`, `hipY`, `shY`, `shX`, `hipX`, `upLen`, `foreLen`, `thigh`,
  `shin`, `limbR`, `handR`, `shoeY`. Dipilih lewat `look.body` (default
  'adult'); helper `BM(look)`. Adult: [[0.20,0.13,0.66],[0.21,0.135,0.72],
  [0.17,0.115,0.86],[0.185,0.125,0.95],[0.21,0.135,1.02],[0.20,0.13,1.08],
  [0.19,0.12,1.11],[0.10,0.09,1.16],[0.075,0.075,1.19]]. Fem: bahu lebih
  sempit (0.175), pinggang 0.15, pinggul 0.22. Slim: radius ×~0.86. Heavy:
  ×~1.22, pinggang kurang terjepit. Child: torso 0.50–0.92, headR 0.30,
  headY 1.14, hipY 0.52, anggota lebih pendek.
- **`frontZ(prof, y)`** — kedalaman permukaan depan terinterpolasi; detail
  baju duduk DI permukaan, bukan di z tetap. **`torsoProfile(B, O)`** —
  memperpanjang profile ke bawah untuk pakaian panjang (robe ke y 0.10,
  labcoat ke 0.15, dress melebar ke 0.35).
- **`torso3D` ditulis ulang: frustum → lathe seg 32.** Lathe ITU bajunya
  (warnanya = warna baju), jadi baju mengikuti lekuk badan. Semua detail
  (stripe/zip/tie/kerah/saku/vest/bib/apron/lapel/patch/plate/depan labcoat +
  aksesori scarf/bowtie/kalung/stetoskop/badge/lanyard/toolbelt/cape/backpack)
  diposisikan ulang lewat `Y(y)` (diskala profile-top/1.19) dan `fz(y)`
  (frontZ + 0.006); item punggung (cape/backpack) pakai `-frontZ(y) - 0.02/-0.03`.
- **`arm3D`**: bahu + **bola sendi siku** (lengan terbaca satu kapsul
  meruncing, bukan dua silinder bertemu di satu titik); tangan = bola pipih +
  **benjolan jempol** (bola polos terbaca seperti sarung tangan).
  **`leg3D`**: **bola sendi lutut** (tekukan halus, bukan kink); logika sepatu
  tidak berubah. **`bottom3D`**: posisi y diskala `B.hipY/HIP_Y`, lebar
  diskala rasio lebar pinggul `B.prof[0][0]/0.20`.
- **`char3D`**: `drop` diskala `B.hipY/HIP_Y`; leher = **silinder meruncing**
  (r0 0.078 di bahu, r1 0.062 di dagu — terbaca trapezius) di
  `B.headY - 0.245`; kepala dibangun skala dewasa lalu **diskala k =
  B.headR/HEAD_R** agar fitur wajah tetap di permukaan untuk model lain
  (kepala anak lebih besar); kepala di `B.headY`; telinga masuk ke **±0.255,
  r 0.038** (dulu ±0.27 menembus kubah rambut: tepi luar 0.31 > kubah 0.295).
- **Rambut panjang/bob**: slab frustum lama → **lathe drape** (profile
  [[0.295,0.295,0.02],[0.31,0.31,-0.12],[0.33,0.33,bot*0.6],[0.35,0.35,bot]],
  ph [50°,310°], seg 24, bias -0.02), melebar halus ke bawah punggung,
  terbuka di depan.
- **Hijab**: silinder parsial lama → **lathe drape** (profile
  [[0.305,0.305,0.08],[0.32,0.32,-0.05],[0.35,0.35,-0.20],[0.39,0.39,-0.32],
  [0.43,0.43,-0.42]], ph [40°,320°], seg 28, bias -0.02) + **topi mahkota
  penuh** (lihat bug di bawah) + **pita undercap** (patch bola r 0.31,
  th [52°,66°], ph [305°,55°], shade(col, 0.68) — patch bola, jadi mengikuti
  kepala; torus datar tidak bisa).
- **BUG hijab (ditemukan & diperbaiki ~22:40 WIB):** shell hijab lama adalah
  bola th [0,125°], ph [50°,310°] — wedge terbuka ke kutub, jadi bagian
  atas-depan kepala tetap telanjang (tan) dan torus bingkai wajah (R 0.27,
  pusat (0,0.10,0.10), bidang xy, arc [0.1π,0.9π]) melayang di atas kepala
  seperti halo (puncaknya y 0.37, 0.09 di atas puncak kepala). Didiagnosis
  lewat `hijab_diag.mjs` (shell merah #ff2020, tampak depan + samping).
  Perbaikan: shell diganti **topi mahkota penuh** (bola r 0.305, th [0,62°],
  ph penuh, seg [20,12], bias -0.02) + **shell belakang/samping** (r 0.308,
  th [58°,125°], ph [50°,310°]) tumpang tindih di th 58–62° (0.003 lebih
  besar, di luar, tanpa z-fight); torus bingkai wajah DIHAPUS (lingkaran
  planar tidak bisa memeluk bola — puncaknya melayang; tepi topi yang
  di-ink + pita undercap kini membingkai wajah).

### `engine/props3d.js` — terrain hidup
- Helper noise: `vhash`, `vnoise`, `fbm` (deterministik; (x,z) yang sama →
  tinggi yang sama, jadi story dan prop berbagi satu fungsi terrain).
- Fungsi tinggi yang diekspor: `valleyH(x, z)` (ridge naik di belakang z<-8;
  gulungan lembut; kanal sungai kiri; bukit jalan kanan), `beachH(x, z)`
  (pasir miring turun ke laut di z=-1), `roadPath(s)` (kurva jalan:
  x = 1.2 + s*3.2 + sin(sπ)*0.8, z = 8 - s*14).
- Helper `ribbon(m, pts, w, col, o)` — quad sepanjang garis tengah, y dari
  `o.yFn(x,z)`; winding terverifikasi +Y (terlihat dari atas).
- Prop baru: `ridge` (heightfield 36×14 di z -13, 80×30, 3 puncak (tinggi
  5.5/7.5/5, lebar 5/6/5) + kekasaran fbm, z-falloff 0 di z=-8 → 1 di z=-14;
  colFn: garis salju bergelombang (fbm), **lereng dua-nada dari turunan
  puncak dhdx** — lereng terang lebih cerah, lereng teduh lebih gelap,
  seperti referensi; satu warna batu per lereng — warna batu kedua oleh fbm
  terbaca seperti papan catur), `valley` (heightfield 30×24, valleyH, colFn:
  tepi sungai tanah gundul di mana faktor kanal > 0.55, rumput bervariasi
  oleh fbm), `river` (pita air berliku di kanal, y -0.55 + riak animasi via
  o.t, pita buih putih dekat batu, 3 batu rockify menonjol), `ocean`
  (heightfield 30×24 sampai z -25, gelombang sinus berlapis animasi o.t,
  colFn biru dalam → turquoise di tinggi gelombang, pucat dekat pantai,
  memudar ke biru langit pucat untuk z < -18 — horizon, bukan dinding),
  `beach` (heightfield lereng pasir, satu warna — shading yang
  memvariasikannya), `wave` (barrel melengkung: torus terbuka bidang 'yz'
  arc [0.15π,1.35π] R 0.55 r 0.20 turquoise + torus dalam lebih gelap R 0.42
  r 0.14 + 5 bola buih putih di bibir + gundukan dasar pipih), `roadHill`
  (pita tanah mengikuti valleyH + 0.03 + kotak garis tengah kuning putus
  diputar mengikuti arah jalan), `paddyTerrace` (3 tingkat y 0/0.38/0.76,
  bed tanah + permukaan air + 9 rumpun padi per tingkat + bund membulat =
  `limb` horizontal setengah terkubur + pita jalan tanah di puncak bund
  tengah + jalan tanah foreground + 5 rumpun rumput di foreground),
  `forest` (campuran P.tree/P.pine seeded, ukuran bervariasi 0.7–1.4, yaw
  acak).
- `P.tree` batang: cyl lurus → **lathe meruncing + flare akar** (profile
  [[0.20,0.20,0],[0.16,0.16,0.5],[0.13,0.13,1.1],[0.11,0.11,1.6]], seg 12).
  `mountain` lama (piramida pyr) dipertahankan untuk kompatibilitas.
- **Tata letak lembah diubah (~22:55 WIB):** sungai dipindah x -5.5 → **x -3.2**
  (kurva ±0.8) dan jalan x 2..8 → **x 1.2..4.4** — frame portrait (lebar 1080)
  sempit: di kedalaman 13–16 m setengah-lebar hanya ~3–4 m, jadi sungai/jalan
  lama di luar frame. Suku bukit-jalan di valleyH diperbarui ke
  `0.9 * min(1,(x-1)/3) * min(1,(2-z)/8)`; posisi x sungai/buih/batu dan
  colFn tepi lembah diperbarui mengikuti.
- **BUG padi melayang (ditemukan & diperbaiki ~22:55 WIB):** `riceClump`
  membangun di y=0 (origin dunia), tapi `P.paddyTerrace` memanggilnya
  langsung untuk tingkat 2–3 (y 0.38/0.76), jadi rumpun itu duduk 0.38/0.76 m
  di bawah plotnya (terlihat melayang/salah posisi). Perbaikan: tiap rumpun
  kini dibangun di sub-Mesh lalu ditranslasi `[0, y + 0.05, 0]` (dasar di
  permukaan air). Terverifikasi di re-render: rumpun kini duduk di plotnya.
- **`riceClump`**: kemiringan helai diubah ±36° → **±25°** (`a*30` → `a*21`,
  eulerMat memakai derajat) dan sebaran dasar 0.08 → 0.06 — rumpun tegak
  seperti padi, bukan kipas palem. Panjang helai 0.32–0.44 m.
- **BUG edit salah sasaran (~22:40 WIB):** saat menambahkan jalan + rumput
  foreground, edit `muse.edit` dengan old_text `return m;\n};` yang tidak
  unik mengenai helper `pyr` (bukan P.paddyTerrace) — setiap piramida gunung
  ikut menggambar jalan + rumput, dan pemanggilan `riceClump(tx*13+tz, 0.6)`
  memakai signature yang salah (argumen pertama harus mesh) sehingga
  P.mountain akan crash (m.merge undefined). Ditemukan lewat grep sebelum
  render demo; blok dipindah ke P.paddyTerrace dengan signature benar
  (`riceClump(sub, tx, tz, 0.4, '#58b848', 40+i)`). Pelajaran: edit harus
  selalu pakai konteks yang cukup unik; verifikasi lokasi dengan grep
  setelah edit.
- **Perubahan kecil lain:** pita jalan `lw: 2` → `lw: 0` (garis segmen
  terbaca seperti papan — jalan harus tanah mulus, bukan papan); pita sungai
  `lw: 1` → `lw: 0` (alasan sama); air sawah '#6ab8d8' → **'#3a7a8a'**
  (terbaca seperti langit) lalu kotak air diperkecil (w-0.3 → w-0.8) agar
  tepi lumpur coklat terlihat; ocean satu warna dasar + tint pantai (pita
  keras menurut tinggi terbaca seperti grafik zigzag datar); beach satu
  warna; beachH 0.4 → 0.25 (lereng 0.4 menyembunyikan kaki pejalan di balik
  gundukan foreground); ocean diperpanjang ke z -25 + fade horizon.

## Demo baru: `example/body_terrain_demo/` (31.0 detik, 930 frame)

Pola mengikuti `3d_demo/story.mjs` (View/Stage/skyGrad/person3d/thing3d,
`applyGenre` education, `drawHud`, `pop` title card). Karakter berjalan DI
ATAS terrain: setelah `person3d`, mesh ditranslasi dengan fungsi tinggi yang
sama dengan tanahnya (`onGround` — `tl.at(f).pos` → `valleyH`/`beachH`/konstanta
0.69 untuk jalan pematang / 0.08 untuk teras depan).

- **Beat A (0–259) lembang lebar:** 3 pejalan (petani/adult, pelajar/slim,
  anak/child) menanjak jalan dari s 0.04–0.20 ke 0.44–0.60 (segmen pendek
  mengikuti kurva `roadPath`), sungai kiri, ridge di belakang, hutan di tepi.
  Kamera [0.5, 3.5, 13] look [0.8, 1.0, -3] fov 50.
- **Beat B (260–519) sawah bertingkat:** petani berjalan di jalan puncak
  bund tengah (x -2.5→2.5, z -1.85, y 0.69); perempuan hijab + anak menanam
  di teras depan (y 0.08). Kamera [0, 2.2, 7.5] look [0, 0.5, -2.5] fov 45.
- **Beat C (520–719) lineup model:** 4 model (guru/adult, hijabers/fem,
  tukang/heavy, anakSantai/child) berdiri berbaris, melambai bergiliran,
  kamera drift pelan. Kamera [0, 1.4, 7] look [0, 1.0, 0] fov 45.
- **Beat D (720–929) pantai:** 2 pejalan di pasir dekat air (z 0.5/1.1),
  ocean animasi via `o.t = f * 0.06`, barrel ombak di tepi air. Kamera
  [0, 3.0, 9] look [0, 0.5, -4] fov 45.

`actioncheck` harus bersih ("no snapping") — jalankan sebelum paket.
**Hasil akhir:** demo `example/body_terrain_demo/body_terrain_demo.mp4`
**31.0 detik, 1080×1920, 30 fps, h264, 7.716.334 byte, md5
30f3d918b3d435df8b419caa7d2f7007**; render penuh 22 menit (1319 dtk);
actioncheck "no snapping in any action timeline". Frame video f100/f400/f600/
f850 diekstrak dari mp4 hasil render dan dicek visual — cocok dengan frame
kunci story (lihat "Hasil cek visual per beat" di bawah).

## Hasil cek visual per beat (frame kunci, SETELAH perbaikan)

- **Beat A f100:** ridge dengan topi salju + lereng dua-nada, lembah hijau
  bergelombang lembut, sungai biru mulus di kiri (batu + buih putih, tanpa
  garis papan), jalan tanah coklat mulus dengan garis kuning putus-putus,
  3 pejalan dari belakang di ATAS jalan (petani topi jerami memimpin,
  pelajar, anak baju hijau). Matahari + awan lembut terlihat. ✔
- **Beat B f350:** ketiga karakter penuh di frame — perempuan hijab (hijab
  pink, dress ungu mulus, tersenyum, menghadap kamera), petani (profil,
  berjalan di jalan pematang tan di atas bund), anak (rambut coklat panjang,
  baju hijau). Teras: bund hijau membulat, air teal dalam dengan tepi lumpur,
  rumpun padi tegak (bukan palem), jalan tanah foreground + rumput di depan,
  gunung piramida di latar. ✔
- **Beat C f600:** keempat model jelas berbeda — guru (dewasa, kemeja oranye,
  kacamata), hijabers (fem, pinggang terjepit, dress melebar, hijab pink),
  tukang (heavy, paling lebar, helm kuning, overall biru), anak (paling
  pendek, kepala lebih besar). Torso mulus, tanpa banding facet pada jarak
  demo. ✔
- **Beat D f800:** kedua pejalan terlihat penuh (kepala sampai kaki di pasir),
  barrel ombak teal + buih putih jelas di kiri, laut bergelombang lembut
  (satu warna + shading), horizon memudar ke biru pucat, tint pantai pucat
  di tepi air, matahari di kanan. ✔

## Tes kecil yang dilakukan (sebelum demo penuh)

- `lathe_test.mjs` / `lathe_test2.mjs`: lathe seg 20 vs 32 — **seg 32 jauh
  lebih mulus, banding hampir hilang**; seg 20 punya garis terang/gelap
  vertikal jelas. Keputusan: torso lathe seg 28–32 (dipakai 32).
- `models_test.mjs`: 5 model berdampingan + close-up hijab 3/4 — semua
  berbeda; hijab terbaca benar (topi + bukaan wajah oval + drape bahu/dada).
- `hijab_diag.mjs`: mendiagnosis bug wedge hijab (shell merah #ff2020).
- `terrain_test.mjs`: lembang, teras, pantai — menemukan framing kamera
  yang salah (bukan prop-nya) dan rumpun padi melayang.
- `demo_frames.mjs`: 4 frame kunci story (f100/f350/f600/f800), 3 putaran
  perbaikan kamera/warna sebelum render penuh.

## Keterbatasan (jujur)

- Siluet torso sedikit poligonal (32-gon) saat close-up ekstrem; pada jarak
  demo tidak terlihat. Banding lathe samar masih ada di seg 32 pada zoom
  ekstrem (jauh berkurang vs seg 20).
- Wajah saat profil: mata/mulut (disc di z 0.245–0.262) terlihat dari samping
  sebagai titik hitam kecil di pipi. Terlihat di petani saat berjalan profil
  (beat B/D). Bukan bug — fitur wajah memang planar — tapi dari samping
  terbaca aneh.
- Demo tanpa audio (sama seperti v1.10–v1.10.2).
- Web three.js path masih belum dikonversi (tidak berubah sejak v1.10).
- Teks papan/poster masih screen-space card, bukan 3D.
- Cacat lama yang tidak disentuh v1.11: staging kursi di depan meja (kelas),
  wajah biji diorama setengah tertutup rumput, tajuk pohon masih sedikit
  facet saat di-zoom, telinga menembus kubah rambut sudah diperbaiki
  (±0.255) tapi belum diverifikasi ulang di demo 3d_demo (demo itu tidak
  diubah).
- `3d_demo` TIDAK diubah dan TIDAK di-render ulang (demo baru terpisah).
- File tugas kamera (references/camera-shots.md, frame_test.mjs,
  shots_test.mjs, example/camera_shots_demo/story.mjs) TIDAK disentuh dan
  di-exclude dari paket.

## Paket v1.11

- File: `~/workspace/user/files/stickman-world-unstoppable-short-v1.11.skill`
- Ukuran: **48.257.360 byte**, sha256
  **baa73b0480cb7383a19d5dc32ffc1b87f3805577f4fc169eba04de31d19aa625**
- Isi: 164 file (v1.10.2: 160 file; +4: `3D-BODY-NOTES.md`,
  `example/body_terrain_demo/` + `story.mjs` + `body_terrain_demo.mp4`).
  `unzip -t` bersih; file kamera ter-exclude; root `out/` ter-exclude;
  stem audio `audio/*/out/` utuh (12 entri).
- **v1–v1.10.2 terverifikasi tidak tersentuh (13/13 sha256 sama).**
- Demo: 31.0 detik, 1080×1920, 30 fps, 7.716.334 byte, md5
  30f3d918b3d435df8b419caa7d2f7007; actioncheck "no snapping".
- Selesai 28 Nov 2026 ~00:03 WIB (sebelum deadline 05:00 WIB).

## File yang diubah (v1.11)

- `engine/mesh3d.js`: +`lathe`, +`heightfield`, perbaikan `keyOf` (-0).
- `engine/char3d.js`: +`BODY_MODELS` + `BM` + `frontZ` + `torsoProfile`;
  `torso3D`/`arm3D`/`leg3D`/`bottom3D`/`char3D` ditulis ulang; rambut
  panjang/bob + hijab jadi lathe drape; telinga ±0.255.
- `engine/props3d.js`: +`vhash`/`vnoise`/`fbm`, `valleyH`/`beachH`/`roadPath`
  (diekspor), `ribbon`, prop baru `ridge`/`valley`/`river`/`ocean`/`beach`/
  `wave`/`roadHill`/`paddyTerrace`/`forest`; `P.tree` batang lathe;
  `riceClump` kemiringan ±25°; perbaikan bug padi melayang + edit pyr.
- `example/body_terrain_demo/story.mjs` (BARU): demo 31 detik.
- `3D-BODY-NOTES.md` (BARU, file ini).
- SKILL.md: hanya tambahan bagian baru di akhir bila perlu (tidak mengubah
  teks lama).
- File test (HAPUS sebelum paket): `lathe_test.mjs`, `lathe_test2.mjs`,
  `models_test.mjs`, `hijab_diag.mjs`, `terrain_test.mjs`, `demo_frames.mjs`.

## Perbaikan putaran 2 — sebelum diserahkan ke Ade (28 Nov 2026 ~00:10–00:40 WIB)

Cek visual Oyen atas demo v1.11 menemukan 7 cacat; semuanya diperbaiki
dan diverifikasi dengan render frame tunggal (`fix2_test.mjs`, frame
f100/f400/f600/f850) SEBELUM render ulang penuh. Paket TETAP v1.11
(belum diserahkan, jadi nomor versi tidak naik).

### 1. Gunung latar Beat B masih segitiga — WAJIB, SUDAH HILANG
- Penyebab: beat B masih memanggil `P.mountain`/`pyr` (piramida segitiga).
- Perbaikan: `example/body_terrain_demo/story.mjs` — semua `P.mountain`
  diganti `thing3d('ridge', { peaks: [[-5, 4.0, 2.0], [0, 5.2, 2.5],
  [5, 4.0, 2.0]], snowH: 4.0 })`. TIDAK ADA lagi `P.mountain`/`pyr` di
  demo ini (dicek dengan grep). Puncak tengah 5.2 melewati snowH 4.0 jadi
  dapat topi salju; puncak samping 4.0 tidak.
- Verifikasi f400: segitiga HILANG dari semua beat; latar sawah kini
  punggung hijau dengan puncak tengah bersalju.

### 2. Lineup Beat C terpotong setengah — WAJIB, SUDAH MASUK FRAME
- Perbaikan: `story.mjs` — posisi x lineup -1.35/-0.45/0.45/1.35 jadi
  -1.0/-0.33/0.33/1.0; kamera z 7 jadi 8.
- Verifikasi f600: keempat model (tinggi, hijab, gemuk, anak) masuk frame
  penuh, tidak ada yang terpotong.

### 3. Rumpun padi seperti palem mini — SUDAH DIPERBAIKI
- Penyebab: `riceClump` di `engine/props3d.js` — bilah miring ±25° dan
  menyebar lebar, terbaca sebagai kipas palem.
- Perbaikan: `riceClump` ditulis ulang — 13 bilah tegak (miring ±11°),
  pangkal rapat (sebar 0.035), bilah luar lebih pendek. Terbaca sebagai
  tuft padi, bukan palem.
- Verifikasi f400: rumpun di petak sawah kini tegak, rapat, kecil.

### 4. Ridge Beat A: seam vertikal + satu bukit halus — SUDAH DIPERBAIKI
- Penyebab: (a) `colFn` ridge memotong warna keras di `dhdx > 0` —
  garis lurus vertikal di tengah; (b) puncak default lebar 4–4.5 di
  jarak ±9 saling tumpang (lembah hanya 0.66 di bawah puncak samping)
  dan puncak samping di luar frame portrait, jadi terbaca satu kubah.
- Perbaikan `engine/props3d.js` `P.ridge`: `colFn` dihaluskan dengan
  `mixC`/`sstep` (campuran lereng terang/gelap + garis salju bergelombang
  fbm, tanpa potongan keras); puncak default dipersempit dan dirapatkan
  menjadi [[-5.5, 5, 2.2], [0, 8, 2.5], [5.5, 4.5, 2.2]] (lembah 1.7–4.6
  di bawah puncak) dan roughness 2.4 jadi 1.5 supaya tidak mengisi lembah.
- Verifikasi f100: seam HILANG; tiga puncak terbaca (tengah bersalju
  besar, kiri + kanan lebih rendah). Catatan jujur: puncak kiri
  puncaknya mepet tepi kiri frame (fov horizontal portrait hanya ~26°,
  jadi punggung di 26 m hanya muat ~±6.8 m) — terbaca sebagai puncak yang
  masuk dari tepi, bukan cacat besar, tapi komposisi tidak simetris
  sempurna.

### 5. Pantai Beat D: pasir bawah kosong + buih melayang — SUDAH DIPERBAIKI
- Penyebab buih: bola busa `P.wave` melayang 0.3 m di atas bibir barrel.
- Perbaikan `P.wave`: bola busa dipindah KE bibir torus (jarak 0.72 dari
  pusat barrel, setengah terbenam) + busa datar di dasar + gundukan dasar
  dilebarkan/diratakan. `P.beach`: kerang/bintang laut/kerikil/jejak kaki
  ditambahkan sebagai isi foreground.
- Penyebab kerang tidak kelihatan (dua lapis): (a) kerang hanya 0.02–0.08
  di atas pasir — painter's sort (berdasar kedalaman centroid) sering
  menggambar pasir DI ATAS kerang; (b) kerang diletakkan di z 3.4–6.6,
  padahal fov VERTIKAL 45° = horizontal hanya ~26°, jadi di z itu frame
  cuma selebar ~1.2–2.7 m — semua kerang di luar frame secara horizontal.
- Perbaikan: semua isi foreground diberi `bias: -0.02` (dipaksa tergambar
  di atas pasir) dan dipindah ke z 1.8–3.4, |x| ≤ 0.9 (pita yang memang
  masuk frame), tepat di depan jalur pejalan (z 0.5/1.1) supaya tidak
  menabrak karakter. Jejak kaki diperbesar (r 0.05 jadi 0.065) dan
  digelapkan (#c8b088 jadi #b89a6a).
- Perbaikan `P.ocean`: `lw: 1` jadi `lw: 0` — tepi jauh heightfield
  laut di-ink dan terbaca sebagai garis gelap tipis melintasi langit di
  horizon; fade warna ke haze langit sudah cukup tanpa ink.
- KESALAHAN SELAMA PERBAIKAN (jujur): kamera Beat D sempat diubah ke
  [0, 3.0, 6.5] (lebih tinggi + dekat) — hasilnya LEBIH BURUK: pejalan
  terpotong di pinggang/dada dan kerang malah keluar frame ke samping
  (frame portrait dari 6.5 m cuma ~2.5 m lebar di pasir). Kamera
  dikembalikan ke [0, 2.2, 7.5] look [0, 0.3, -3.5] semula; yang
  diperbaiki adalah penempatan isi foreground, bukan kamera. Ombak
  dipindah x -2.2 jadi -1.6 supaya masuk frame penuh dengan kamera lama.
- Verifikasi f850: kedua pejalan utuh dari kepala sampai kaki; ombak
  barrel utuh di kiri, busa menempel di ombaknya; garis horizon HILANG;
  kerang (pink/putih), bintang laut oranye (2), kerikil, dan jejak kaki
  SEMUA kelihatan di pasir; matahari kembali masuk frame kanan atas.
  Pasir bawah masih ~35% frame, tapi kini terisi — terbaca sebagai
  foreground pantai, bukan kosong.

### 6. Tajuk pohon masih facet — SUDAH DIPERBAIKI
- Perbaikan `P.tree` di `engine/props3d.js`: segmen kanopi [20,12] jadi
  [24,16] dan SATU warna untuk seluruh kanopi (variasi shade per bola
  terbaca sebagai tambalan poligonal).
- Verifikasi f100/f600: kanopi kini satu massa hijau halus; di zoom dekat
  masih ada sedikit facet poligonal (catatan jujur di bawah).

### 7. Wajah profil: mata/mulut jadi titik hitam di pipi — SUDAH DIPERBAIKI
- Penyebab: fitur wajah dibuat sebagai cakram datar menghadap +Z — tipis
  di Z tapi lebar 0.068 di X, jadi dari samping tepi lebarnya menonjol
  ~0.025 melewati permukaan kepala dan terbaca sebagai pil hitam di pipi.
  (Perubahan z 0.262 jadi 0.254 di putaran 1 TIDAK memperbaikinya, karena
  tonjolannya di arah X, bukan Z — dibuktikan oleh zoom f400.)
- Perbaikan `engine/char3d.js`: helper baru `onFace(t, x, y, z)` — mesh
  fitur dibangun di sekitar origin, diputar dengan `eulerMat(rx, ry, 0)`
  supaya sumbu pendeknya sejajar arah radial permukaan kepala di titik
  itu (rx = -asin(dy), ry = asin(dx/cos rx)), lalu dipindah ke (x,y,z).
  Diterapkan ke mata (bulat + happy torus), alis, mulut (senyum/cemberut/
  mulut terbuka/lidah), kacamata (bulat/kotak/hitam + jembatan), dan
  penutup mata. Tali penutup mata, goggle, masker, kumis, janggut,
  blush, freckles, air mata, keringat TIDAK diubah (objek 3D atau
  terlalu kecil).
- Verifikasi: zoom f400 — mata kini elips kecil DI TEPI wajah (posisi
  yang benar untuk profil), tidak lagi menonjol keluar siluet; dari
  depan (f400 wanita/anak, f600 lineup) mata/alismu/mulut tetap terbaca
  normal. Catatan jujur: di profil ketat masih ada tanda gelap kecil di
  tepi wajah — itu mata itu sendiri yang terlihat dari samping, yang
  memang benar secara geometri; bukan lagi cacat tonjolan.

### Render ulang penuh + paket — SELESAI 28 Nov 2026 ~00:44 WIB
- Render: `node fallback/render_segments.mjs
  example/body_terrain_demo/story.mjs out/body_terrain_demo --blur 2`
  (cache `seg_*.mp4` + `silent.mp4` dihapus dulu; render 26 menit,
  930 frame, exit 0). PENTING: renderer menulis hasil ke
  `out/body_terrain_demo/silent.mp4` — demo di
  `example/body_terrain_demo/body_terrain_demo.mp4` TIDAK ikut berubah
  (md5 lama 30f3d918… sempat tertinggal); demo baru disalin manual
  `cp out/body_terrain_demo/silent.mp4
  example/body_terrain_demo/body_terrain_demo.mp4`.
- Demo baru: **31.0 detik, 1080×1920, 30 fps, 7.444.748 byte, md5
  e906f01938cb7fcfd417465275d217b5** (lama: 7.716.334 byte, md5
  30f3d918b3d435df8b419caa7d2f7007). actioncheck: "no snapping in any
  action timeline".
- Verifikasi visual frame dari VIDEO FINAL (bukan test render):
  f100 tiga puncak + seam hilang + tajuk halus; f400 puncak tengah
  bersalju + rumpun tegak; f600 keempat model utuh; f850 pejalan utuh +
  ombak utuh + busa menempel + horizon hilang + kerang/bintang/kerikil/
  jejak kaki kelihatan. Semua cocok dengan frame test.
- Paket v1.11 (TETAP v1.11, timpa file lama):
  `~/workspace/user/files/stickman-world-unstoppable-short-v1.11.skill`,
  **47.994.602 byte, sha256
  792796b29139dd6e70397be4f7335da5c7e8614ed8794a93a5adedfe94bda3b6**
  (lama: 48.257.360 byte, sha256 baa73b04…).
  Catatan pengemasan (jujur): catatan ini ditulis SETELAH pengemasan
  pertama (sha256 7c1e56a6…, 47.993.968 byte), lalu paket dikemas ulang
  supaya catatan final ikut masuk — jadi hash di dalam paket (7c1e56a6…)
  adalah hash pengemasan pertama, sedangkan hash paket yang diserahkan
  adalah 792796b2… di atas. Ini tidak bisa dibuat sama persis (catatan
  mencatat hash paket, paket berisi catatan) — yang berlaku adalah hash
  di atas.
- **v1–v1.10.2 terverifikasi tidak tersentuh (13/13 sha256 sama).**
- `3d_demo` TIDAK berubah: `example/3d_demo/3d_demo.mp4` md5
  ae0bc9b799d2251203b89245f5b74c01 (sama dengan v1.10.2), story.mjs
  tidak disentuh. (Catatan: perubahan engine char3d/props3d memang
  mempengaruhi hasil render 3d_demo BILA di-render ulang — tapi file
  mp4-nya tidak di-render ulang, jadi isinya tetap v1.10.2.)
- Demo diserahkan: `~/workspace/your_files/demo-3d-v1.11.mp4` (nama file
  baru, pelajaran cache v1.10.2), md5 sama dengan demo paket.
- File test `fix2_test.mjs` sudah DIHAPUS sebelum pengemasan.
- Selesai 28 Nov 2026 ~00:44 WIB — jauh sebelum deadline 05:00 WIB.
