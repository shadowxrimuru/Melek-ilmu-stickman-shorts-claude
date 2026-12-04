# CAMERA-NOTES — demo camera_shots (v2)

Demo pembuktian `references/camera-shots.md`: satu cerita pendek yang
mempertunjukkan 8 jenis shot (9 segmen) dengan Mode A (kamera selalu
bergerak), karakter 2D di dunia 3D milik skill ini — BUKAN karakter video
contoh.

## Demo: "Ronda Malam" (31 detik, 1080×1920, 30 fps, Mode A)

Cerita: penjaga ronda (jaga, kostum polisi) berjaga di kampung malam,
mendengar ketukan, menatap kebun gelap, bertanya ke nenek di warung malam,
menatap kebun gelap, lalu istrinya (hijabers) melihat "Rian" — yang
ternyata bukan Rian — di balik jendela. Setiap beat punya label shot di
kartu judul HUD + chip kecil, supaya jenis shot-nya terlihat tanpa
membaca kode.

> **v2.1 (29 Nov 2026): FULL MALAM.** v2 punya 3 shot siang/senja (shot
> 5–6 genre `education` = langit biru siang; shot 7 genre `drama` = langit
> pink senja) — Ade minta cerita malam jangan ada siang. v2.1: semua 9 shot
> genre `horror` (langit malam + bintang + bulan + lampu jalan menyala),
> satu HUD malam, light holes untuk warung + back view, warna properti
> warung digelapkan. Detail + QA di seksi "v2.1 — FULL MALAM" di akhir file.

| # | Segmen | Shot | Frame | Detik | Kamera |
|---|---|---|---|---|---|
| 1 | `aerial` | Aerial / drone | 0–119 | 0,0–4,0 | `shotKeys('aerial')` — craneDown 9 m → 6 m |
| 2 | `medium` | Medium shot | 120–239 | 4,0–8,0 | `shotKeys('medium')` — pushIn fov 38 → ~27 |
| 3 | `closeup` | Close-up | 240–329 | 8,0–11,0 | `shotKeys('closeUp')` — pushIn, dilonggarkan (lihat bawah) |
| 4 | `ots` | Over-the-shoulder (+ tracking) | 330–449 | 11,0–15,0 | `povCam('tpp')` mengikuti jaga berjalan |
| 5 | `reverseA` | Shot (sisi A dialog) | 450–524 | 15,0–17,5 | `shotCam('shotReverse', yaw 80)` + pushIn |
| 6 | `reverseB` | Reverse-shot (sisi B dialog) | 525–599 | 17,5–20,0 | `shotCam('shotReverse', yaw 280)` + pushIn |
| 7 | `backview` | Back view | 600–719 | 20,0–24,0 | TPP dist 4,5 → 3,6 (dolly-in) |
| 8 | `window` | Frame-dalam-frame (jendela) | 720–809 | 24,0–27,0 | Kamera statis + pushIn pelan, dinding `S.box` |
| 9 | `windowPush` | Slow push-in | 810–929 | 27,0–31,0 | `shotKeys('slowPushIn')` fov 34 → ~20 + fade to black |

Shot yang TIDAK didemo di sini (ada di doc + demo lain): `establishing`
(mirip aerial, mulai lebih rendah), `wide` (kontras dua pohon — lihat
`cross_section_demo`), `extremeCloseUp` (1–2 dtk, varian close-up),
`pov` (FPP — lihat `example/pov_demo/story.mjs`, 9 dtk), `tracking`
sebagai shot sendiri (di sini tracking menyatu dengan OTS shot 4),
`pushIn` sebagai shot sendiri (di sini push-in adalah move di dalam
medium/close-up/reverse).

## Cara pakai

```sh
# Render (dari root paket):
node fallback/render_segments.mjs example/camera_shots_demo/story.mjs out/camera_shots_demo --blur 2
# Stills per shot (cek visual cepat, tanpa render video):
node frame_test.mjs [f1 f2 ...]   # default: 60 180 280 390 490 560 660 770 890 -> /tmp/camshots/fNNN.png
# Audit engine (semua 13 shot):
node shots_test.mjs
# Audit gerakan aktor (snapping):
node tools/actioncheck.mjs example/camera_shots_demo/story.mjs
```

Render memakan waktu ~37 menit di VM ini (930 frame × blur 2, ~2,4 dtk/
frame, 1,5 core). Renderer melewatkan segmen yang `seg_*.mp4`-nya sudah
ada — hapus dulu sebelum render ulang.

## Hasil cek visual per shot (stills `frame_test.mjs`, 1080×1920)

- **f060 aerial (2,0 dtk): LULUS.** Sudut tinggi menyusuri jalan kampung
  malam; jaga kecil di kanan bawah (< 15% tinggi frame), rumah + pagar +
  pohon membentuk garis pandu. Kartu judul menutupi sepertiga atas — itu
  HUD, bukan cacat. Jalan di paruh bawah agak kosong/gelap, tapi light
  pool menjaga jaga tetap terbaca.
- **f180 medium (6,0 dtk): LULUS dengan catatan.** Jaga kepala–lutut
  memenuhi frame — ini framing default medium (dist 2,7 m) untuk karakter
  berkepala besar; BUKAN "pinggang ke atas" teksbook. Wajah terbaca,
  tangan + properti masuk frame. Chip "MEDIUM" nyaris menyentuh topi
  (y 540 vs puncak topi ~560) — tidak menutupi.
- **f280 close-up (9,3 dtk): LULUS (setelah perbaikan).** Wajah + bahu
  masuk frame, dagu utuh, ekspresi nervous terbaca, keringat (tetes biru
  di pelipis) terlihat. Alis kanan ekspresi nervous tampak terbelah
  menjadi dua potong kecil — artefak mesh wajah, sudah ada sejak awal,
  minor (lihat "Yang belum diperbaiki").
- **f320 close-up akhir (10,7 dtk): LULUS (setelah perbaikan).** Di ujung
  push-in, mulut + dagu + bahu tetap masuk frame. Sebelum perbaikan,
  dagu terpotong dan bahu hilang (framing jadi extreme close-up).
- **f390 OTS (13,0 dtk): LULUS dengan catatan.** Punggung + bahu jaga di
  paruh bawah frame, pagar + pohon gelap di depannya — terbaca sebagai
  OTS. Lebih dekat dari spek "sepertiga bawah" (kepala+bahu ~setengah
  frame); longgarkan dengan TPP `dist` 3,2 m bila mau sesuai spek.
- **f490 shot / f560 reverse (16,3 / 18,7 dtk): LULUS (setelah
  perbaikan).** Dua medium bersih, garis 180° terjaga (jaga menghadap
  kanan, nenek menghadap kiri — eyeline bersilangan), nenek shock +
  melambai terlihat penuh, meja warung masuk frame kiri di reverse.
  Sebelum perbaikan, kepala lawan bicara masuk frame sebagai gumpalan
  besar tak terbaca di tepi (lihat "Bug yang diperbaiki").
- **f660 back view (22,0 dtk): LULUS dengan catatan.** Jaga utuh dari
  belakang di tengah bawah frame, menatap kebun + pagar. Dua catatan:
  (1) di akhir dolly-in (dist 3,6) kaki terpotong tepi bawah — tahan
  dist 4,5 m kalau mau tokoh utuh sampai akhir; (2) beat "senja" ini
  terbaca terang (langit drama pink + pohon hijau cerah), bukan redup —
  transisi malam→fajar video 2 hanya tersampaikan lewat langit, karena
  warna pohon/rumah tidak ikut berubah dengan genre.
- **f770 jendela (25,7 dtk): LULUS (setelah perbaikan).** Istri di dalam
  ruangan (depan dinding), wajah kembaran HANYA terlihat lewat lubang
  jendela kanan, tiang tengah + ambang menutupi badannya yang di balik
  dinding. Sebelum perbaikan, kaki kembaran tampak menembus dinding
  padat di bawah ambang.
- **f890 slow push-in (29,7 dtk): LULUS.** Wajah kembaran memenuhi frame
  lewat jendela, senyum smug terbaca, tiang jendela melintas di depan
  topinya (oklusi benar), fade to black mulai f905.

## Hasil actioncheck (terakhir dijalankan setelah semua perbaikan)

```
jaga       smooth | top speed 1.54 m/s | walk 4.1 m = 4.5 cycles
jagaWarung smooth | top speed 0.00 m/s |
nenek      smooth | top speed 0.00 m/s |
jagaDusk   smooth | top speed 0.00 m/s |
istri      smooth | top speed 0.00 m/s |
ganda      smooth | top speed 0.00 m/s |

no snapping in any action timeline
```

`shots_test.mjs`: semua 13 shot mengembalikan kamera/keys yang benar;
`shotKeys` mengembalikan `null` untuk overShoulder/backView/pov/
windowFrame/shotReverse (sesuai desain); id salah melempar error.

## Bug yang diperbaiki saat menyelesaikan demo ini (jujur)

1. **Shot/reverse-shot: kepala lawan bicara masuk frame (f490/f560).**
   Penyebab: jarak aktor 1,8 m (x −0,9/+0,9); kamera shotReverse berdiri
   2,7 m dari pembicara, jadi hanya ~0,9 m dari lawan — kepalanya (radius
   sudut ~20°) memenuhi tepi frame meski pusatnya di luar frame. Komentar
   kode lama ("lawan bicara keluar dari frame") SALAH — frame membuktikan
   sebaliknya. Perbaikan: jarak aktor 1,8 m → 3 m (x −1,5/+1,5); lawan
   jatuh di belakang bidang kamera. Garis 180° tetap terjaga (kedua kamera
   di sisi −Z, yaw 80/280). Contoh kode di `camera-shots.md` §5 ikut
   diperbaiki (dulu ±0,9).
2. **Jendela: tokoh luar menembus dinding (f770).** Penyebab: dinding
   dibangun dengan `v.box` (immediate mode — digambar SEBELUM `S.flush()`),
   jadi semua mesh karakter selalu menimpa dinding. Perbaikan: dinding
   memakai `S.box` sehingga ikut depth-sort Stage — dinding (z −1)
   digambar setelah kembaran (z −1,6) dan menutupi kakinya, sementara
   istri (z −0,7) tetap di depan dinding. Ini perbaikan demo-lokal
   (memakai API `Stage.box` yang sudah ada); engine/fallback tidak diubah.
3. **Close-up: dagu terpotong + bahu hilang (f280/f320).** Penyebab
   ganda: (a) default `closeUp` di `engine/shots.js` dist 1,8 m — terlalu
   dekat untuk kepala besar skill ini (framing yang dihasilkan adalah
   extreme close-up, bukan close-up); (b) pushIn default (by 0,7) mengecil
   hingga fov ~22 di akhir shot. Perbaikan: (a) satu angka engine
   `closeUp.dist` 1,8 → 2,2 m (angka yang selama ini tertulis di doc);
   (b) demo memakai `moveOpts: { by: 0.85 }` + `lookY: 1.35` supaya fov
   akhir ~27 dan dagu masuk frame. Hanya `camera_shots_demo` yang memakai
   `closeUp` di antara semua example — tidak ada demo lain yang berubah
   (diverifikasi dengan grep).
4. **Angka dist di doc tidak cocok dengan engine (koreksi dokumen).**
   Doc lama menulis medium 4,5 m, wide 8 m, tracking 4,5 m, shotReverse
   4,5 m — engine memakai 2,7 / 5 / 3,5 / 2,7 m. Tabel §4
   `camera-shots.md` kini memakai angka engine, diverifikasi dari frame
   demo. Ini koreksi dokumen, bukan perubahan perilaku.

## Yang belum diperbaiki (diketahui, dibiarkan)

- **Alis nervous terbelah** (f280): alis kanan ekspresi nervous tampak
  dua potong kecil pada sudut close-up. Artefak mesh wajah (`chars.js`),
  di luar scope tugas kamera — dicatat di sini supaya agen berikutnya
  tidak mengira itu cacat framing.
- **Topi polisi tampak "mengambang"** di close-up/back view: kubah topi
  besar dengan celah tipis di atas kepala. Ciri kostum `polisi` (mesh
  topi), bukan framing — terlihat di semua demo yang memakai kostum itu.
- **Beat "senja" back view terbaca terang** (f660): warna pohon/rumah
  tidak ikut genre — langit saja yang berubah. Perlu preset genre yang
  menggelapkan properti, bukan tugas kamera.
  → **SELESAI di v2.1 (bukan dengan preset baru, tapi dengan genre horror
  untuk semua shot + warna properti warung digelapkan manual)** — lihat
  seksi v2.1 di akhir file. Catatan: akar masalahnya tetap ada (warna
  properti `thing3d` tidak ikut genre; grade horror-lah yang
  menggelapkannya) — preset genre yang menggelapkan properti tetap
  pekerjaan lanjutan untuk agen look.
- **Efek glitch RGB** klimaks video 2 tidak bisa dibuat renderer fallback;
  demo memakai slow push-in + fade to black sebagai ganti (keputusan lama,
  dipertahankan).
- **Mode B dan Mode C belum punya demo di paket ini.** Doc menjelaskan
  keduanya dengan contoh EPS 35 (Mode B) dan pola Arifin (Mode C), tapi
  `camera_shots_demo` seluruhnya Mode A. Demo Mode B/C adalah pekerjaan
  lanjutan (Tugas VS v1.19 / template starter).

## Verifikasi render final

- Perintah: `node fallback/render_segments.mjs example/camera_shots_demo/story.mjs out/camera_shots_demo --blur 2`
- Render: 15:03–15:47 UTC 28 Nov 2026 (~44 menit, 930 frame, ~2,4–6 dtk/
  frame — pace melambat di tengah render, CPU VM berbagi dengan agen lain).
  9/9 segmen + `silent.mp4` tertulis.
- `silent.mp4`: 1080×1920, 30 fps, 31,000 dtk, 10.245.800 byte, H.264
  (ffprobe). Salinan untuk Ade: `~/workspace/your_files/demo-camera-v2.mp4`
  (nama baru, sha256 sama dengan `out/camera_shots_demo/silent.mp4`).
- Cek visual dari mp4 final (ffmpeg, 1 frame per shot: n 60/180/280/390/
  490/560/660/770/890): semua 9 shot terbaca seperti stills
  `frame_test.mjs`; dua shot yang diperbaiki terkonfirmasi di video final
  (reverseA f490 bersih; jendela f770 — kembaran hanya lewat lubang).
  Stills lain (aerial/medium/close-up/OTS/backview/push-in) diverifikasi
  lewat `frame_test.mjs` pasca-perbaikan (jalur render sama, tanpa
  kompresi mp4) — lihat "Hasil cek visual per shot" di atas.
- `frame_qa.py` pada `silent.mp4`: 930 frame, **0 frame hitam, 0 frame
  putih, 0 POP, verdict CHECK dengan 6 frozen span ≥ 12 frame**:
  `(16,32,17), (86,110,25), (216,227,12), (734,750,17), (781,800,20),
  (829,845,17)`. Semua di BATAS shot (awal/akhir aerial, akhir medium,
  awal/akhir window, awal windowPush) — ekor ease smootherstep +
  `hold(8)` standar `shotKeys`, bukan freeze di tengah shot. Diverifikasi
  visual: f016 vs f032 hampir identik (ease-in crane + judul pop hampir
  selesai), tapi f016 vs f060 jelas berbeda (kamera turun, jaga membesar)
  — kamera bergerak di tiap shot, hanya pelan di ekor ease. Ini sifat
  pola standar `shotKeys` (dipakai semua demo), bukan cacat demo ini;
  aturan Mode A di `camera-shots.md` §2 dirumuskan ulang supaya
  membedakan freeze tengah-shot vs ekor ease di batas shot. Tindak lanjut
  (bukan tugas ini): creep saat hold — sudah masuk daftar perbaikan look v2.
- `actioncheck.mjs`: bersih (lihat atas). `shots_test.mjs`: bersih.

## v2.1 — FULL MALAM (29 Nov 2026, perbaikan dari feedback Ade 04:47 WIB)

Ade: demo ke-3 ini ceritanya malam, tapi ada adegan siang di dalamnya —
"itu full malam jangan ada siang nya kan ceritanya malam". Penyebab (v2):
`genreAt()` membagi cerita jadi malam (`horror`, shot 1–4 + 8–9) / siang
(`education`, shot 5–6 warung) / senja (`drama`, shot 7 back view).
Baseline sebelum perbaikan (stills `frame_test.mjs` dari story v2):
f490 langit biru siang + rumput hijau terang; f660 langit pink senja +
pohon hijau cerah.

### Yang diubah (hanya `example/camera_shots_demo/story.mjs`)

1. **`genreAt()` selalu `'horror'`** — langit `#0c1236 → #1a2440` +
   bintang di semua 9 shot; `street()` selalu `night=true` (lampu jalan
   menyala, bulan, tanah/jalan gelap — tidak ada lagi matahari).
2. **HUD disatukan jadi satu `HUD_NIGHT`** (warna horror): `HUD_DAY`
   (biru terang) + `HUD_DUSK` (pink senja) dihapus. Judul beat ikut malam:
   shot 5–6 "SHOT / REVERSE-SHOT — DI WARUNG MALAM", shot 7 "BACK VIEW —
   MENATAP KEBUN GELAP". Chip SHOT / REVERSE / BACK VIEW ditambahkan ke
   `HUD_NIGHT` (dulu milik HUD_DAY/HUD_DUSK).
3. **Light holes untuk shot 5–7** (dulu `[]` karena siang/senja tidak punya
   darkness layer): warung `[540, 1050, 450]`, back view `[540, 1250, 420]`
   — wajah pembicara tetap terbaca di balik darkness layer horror (alpha
   0,45).
4. **Warna properti warung digelapkan manual** (jebakan v2: warna properti
   tidak ikut genre): `desk` `#b27a44` → `#6a4526`, `signboard` `#c8954a`
   → `#7a5a30` (lewat `o.color` `thing3d`, tanpa ubah engine).
5. **Aktor `jagaDusk` → `jagaNight`** (nama + tag `jagaD` → `jagaN`).
   Tidak ada perubahan framing, kamera, durasi, atau timeline aktor lain.
   Engine, `GRADE`, dan paket `.skill` tidak disentuh.

### Verifikasi render v2.1

- Perintah: `node fallback/render_segments.mjs example/camera_shots_demo/story.mjs out/camera_shots_demo --blur 2`
  (segmen lama `seg_*.mp4` + `silent.mp4` dihapus dulu supaya tidak
  terlewat renderer).
- Render: 21:50:21–22:06:05 WIB 29 Nov 2026 (~15 mnt 44 dtk — jauh lebih
  cepat dari v2 yang ~44 menit; VM lebih lengang). 9/9 segmen +
  `silent.mp4` tertulis.
- `silent.mp4`: 1080×1920, 30 fps, 31,000 dtk, 8.947.867 byte, H.264
  (ffprobe). Salinan untuk Ade: `~/workspace/your_files/demo-camera-v2.1-final.mp4`
  (nama baru, sha256 `845760ca26bd0fa22642df65fe6cc91b942c94d0250c37238650ee723899a26f`
  — sama dengan `out/camera_shots_demo/silent.mp4`).
  Demo v2 TIDAK ditimpa: `demo-camera-v2-final.mp4` masih sha256
  `11a8021c6ee4bab112216c634d0559e7188e3aa00e8f739ad50f8a5f9fd1cfdc`.
- `actioncheck.mjs`: bersih, `no snapping in any action timeline`
  (jaga 1,54 m/s; lainnya 0,00 m/s). `shots_test.mjs`: OK.

### Hasil frame_qa v2.1 (`python3 tools/frame_qa.py out/camera_shots_demo/silent.mp4`)

```
frames: 930 (31.0 s)
black frames: 0  []
white frames: 0  []
frozen spans (>=12f): 8  [(16, 39, 24), (77, 113, 37), (213, 228, 16),
  (615, 660, 46), (662, 710, 49), (734, 800, 67), (825, 852, 28), (888, 905, 18)]
POP frames: 0  []
verdict: CHECK
```

Laporan JSON: `/tmp/camshots/qa-v2.1.json`, contact sheet:
`/tmp/camshots/qa-sheet-v2.1.jpg`.

### Penjelasan tiap frozen span (jujur — 2 span baru vs v2)

- **(16,39,24) + (77,113,37) — aerial; (213,228,16) — akhir medium:**
  ekor ease `smootherstep` `shotKeys` di batas shot, sama seperti v2.
  Kamera bergerak (crane turun / push-in), hanya pelan di ekor ease.
- **(734,800,67) — window; (825,852,28) + (888,905,18) — windowPush:**
  slow push-in di adegan sangat gelap; perubahan luma per frame di bawah
  ambang MAD 0,5 (180×320). BUKTI ini artefak ambang, bukan freeze:
  f734 vs f800 dari mp4 final menunjukkan push-in jelas (jendela, istri,
  dan kembaran membesar nyata); dan QA yang SAMA dijalankan hari ini pada
  file v2 yang tidak disentuh (`demo-camera-v2-final.mp4`) memberi span
  yang sama persis di wilayah ini: `(734,765,32), (767,800,34),
  (825,852,28), (888,905,18)` — padahal kode shot jendela v2.1 tidak
  berubah dari v2.
- **(615,660,46) + (662,710,49) — back view: BARU di v2.1.** Penyebab:
  genre shot ini `drama` (terang) → `horror` (gelap); darkness layer
  horror (alpha 0,45) + multiply + brightness 0,88 menekan delta luma
  per frame di bawah ambang 0,5. BUKTI kamera tetap bergerak (bukan
  freeze): f615 vs f710 dari mp4 final — aktor membesar ~15–20% (kaki
  yang terlihat di f615 keluar frame di f710, pagar menebal); MAD
  full-res f615 vs f710 = **7,518** (per-frame MAD median 0,363, mean
  0,610 — gerak dolly 4,5 → 3,6 m selama ~103 frame memang pelan per
  frame, tapi nyata sepanjang shot). **Tidak diperbaiki dengan mengubah
  gerakan**: dolly 4,5 → 3,6 m adalah framing yang disetujui v2 (di 3,6 m
  kaki sudah terpotong tepi bawah — dolly lebih dalam/cepat hanya
  memperparah potongan); gerakannya nyata dan terbaca. Yang perlu
  diperbaiki adalah ambangnya (ambang MAD per genre / kecerahan adegan),
  bukan kameranya — masuk daftar perbaikan QA, bukan tugas ini.
- **Catatan soal angka v2:** catatan v2 menulis 6 span yang lebih pendek
  — mis. `(86,110,25)` vs `(77,113,37)` hari ini — untuk wilayah yang
  sama. Setelah dicek, file yang diserahkan Ade (9.589.710 byte) BUKAN
  file yang di-QA di catatan v2 (10.245.800 byte): silent.mp4 v2
  di-encode ulang/di-render ulang sesudah QA v2 tanpa QA ulang. Jadi
  angka v2 dan v2.1 tidak bisa dibandingkan butir-per-butir; yang
  sebanding adalah pola wilayahnya, dan polanya sama kecuali 2 span
  back view baru di atas (yang sudah dijelaskan).

### Hasil cek visual v2.1 (9 stills `frame_test.mjs` + 12 frame dari mp4 final)

Frame yang dicek dari mp4 final: f000 (awal), f490/f560 (warung),
f615/f660/f710 (back view, bukti gerak dolly), f734/f770/f800 (jendela),
f888/f905 (push-in), f929 (akhir, fade to black). Stills: f060/f180/
f280/f390/f490/f560/f660/f770/f890.

- **Semua 9 shot terbaca MALAM** (langit gelap + bintang, tidak ada
  langit biru/pink, tidak ada matahari, tidak ada rumput hijau terang).
  Shot 5–6: langit malam berbintang, meja warung cokelat gelap, nenek
  shock + melambai, jaga menunjuk — wajah terbaca lewat light pool.
  Shot 7: langit malam berbintang, pohon hijau gelap, pagar, jaga dari
  belakang menatap kebun.
- **Tidak ada karakter terpotong tepi** selain yang sudah dicatat di v2
  (lengan menunjuk jaga terpotong tepi kiri f490 — sama seperti v2;
  kaki jaga terpotong di akhir dolly-in back view — sama seperti v2).
- **Tidak ada properti siang yang lolos.** Pagar abu-abu terang di
  back view/OTS masih terlihat jelas, tapi itu warna pagar yang sama
  seperti di shot malam v2 (bukan properti siang) — di bawah grade
  horror terbaca sebagai pagar malam.
- **f929 (akhir):** fade to black jalan — adegan hitam; pil HUD atas
  "EPS 111 · RONDA MALAM" masih terlihat di atas fade (drawHud
  dipanggil SETELAH fade — perilaku v2, bukan regresi v2.1; mean luma
  f929 = 20,0, jadi bukan frame hitam menurut QA). Dicatat sebagai
  quirk untuk perbaikan lanjutan, bukan tugas ini.
- Artefak lama yang masih ada (bukan v2.1, sudah dicatat di v2): alis
  nervous terbelah di close-up; topi polisi tampak "mengambang".
