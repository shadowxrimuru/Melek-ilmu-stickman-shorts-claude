# Tabel Keputusan Kamera 3 Mode (v2 — DRAFT)

Draf untuk skill stickman v2, 28 Nov 2026. Status: **dokumen saja, belum
diimplementasikan di kode**. Sumber angka: `LOOK-MATCH-NOTES.md` §5,
`VS-EXPLAINER-NOTES.md`, `ref-animationyt-arifin/SKILL.md`, dan laporan
`ref-claude-animated-shorts/reports/motion.md` (angka referensi
diukur pada frame 720×1280; angka px/frame di bawah memakai skala itu —
untuk 1080×1920 kalikan 1,5).

Aturan utama (keputusan Ade): **tulis modenya di tiap baris shot plan**.
Satu video boleh memakai lebih dari satu mode (misal cerita lalu
bandingkan), tapi **satu shot hanya punya satu mode**, dan aturan mode itu
berlaku penuh untuk shot tersebut. Jangan campur grammar dalam satu shot.

## 1. Tabel keputusan

| | Mode A — Story | Mode B — VS explainer | Mode C — Explainer satu maskot |
|---|---|---|---|
| **Kapan dipakai** | Cerita / aksi / perjalanan: ada tokoh bergerak, tempat berganti, waktu berjalan (dua biji, pos ronda, dialog Rian & Sari) | Membandingkan DUA pihak / dua cara / dua pilihan (EPS 35: introvert vs extrovert) | Menjelaskan SATU topik oleh SATU maskot, tanpa lawan banding (gaya Arifin) |
| **Kamera** | SELALU bergerak — tidak ada hold statis ≥ 4 frame | DIAM per beat; pindah antar-beat lewat CUT | ZOOM saja (in/out bergantian); TANPA geser ke samping |
| **Framing** | Glide mengikuti tokoh; kamera tidak pernah meninggalkan karakter yang dibahas | Mode fokus: satu pihak layar penuh, karakter di tengah. Mode split: hanya saat membandingkan | Maskot di tengah-bawah frame; dagu ≤ 1235 (lihat `LAYOUT-ARIFIN-NOTES.md`) |
| **Transisi antar-shot** | Glide (cut hanya pada lompatan besar) | CUT (bukan gerakan kamera) | Zoom (in ke adegan lama → adegan baru mundur pelan); `cut`/`flash` hanya untuk potongan keras / benturan |
| **Gerakan idle** | WAJIB: creep / napas / kedip di setiap hold | TIDAK ADA — hold diam adalah kehendak, bukan cacat | WAJIB: `camFlow` hidup di tiap adegan + gerak tubuh terkunci ke kata |
| **Contoh video Ade** | Dua biji; pos ronda / Rian; dialog akhir demo mood v1.18 | EPS 35 "Introvert vs Extrovert" | (Belum ada video Ade dengan mode ini — ini mode baru dari referensi Arifin) |

## 2. Mode A — Story: kamera SELALU bergerak

### 2.1 Aturan

- **Glide smootherstep 18–45 frame** untuk setiap perpindahan kamera.
  Gerakan simetris ease-in-out: ~10 frame masuk, ~10 frame keluar,
  total ~23 frame untuk glide biasa; glide panjang sampai 90 frame
  untuk crane/pull-out. Puncak kecepatan **≤ 25 px/frame @720**
  (median referensi 14–16 px/f; p75 24,6). Gerakan kita yang lama
  memuncak 115 px/f (sampai 488) dengan attack 3 frame — itu SNAP,
  bukan glide, dan dilarang.
- **Tidak ada hold statis ≥ 4 frame.** Setiap hold punya creep /
  push-in pelan: target **~0,14 %/frame** (median referensi di frame
  tenang; p75 0,34; p90 0,70). Pada kata penekan, push-in boleh sampai
  **0,6 %/frame**. Zoom aktif (≥ 0,05 %/f) di ~70% frame tenang
  referensi, 83% di antaranya push-in.
- **Roll drama 3–5°** pada momen tegang; **flip-shake 7 frame** pada
  impact (tanda berbalik tiap frame, meluruh; offset ~3 px, roll
  ±0,1–0,35°, hilang dalam 6–8 frame; push-in berhenti saat hit).
- **Walk bob 3–7%**, lean 1–7°, langkah 9–12 frame; **blink tiap
  0,5–2,3 dtk, 4 frame** (setengah/tutup/tutup/setengah).
- **Reaksi visual mendarat 0–3 frame SEBELUM kata** yang bersangkutan.
- **Tidak ada handheld float.** Referensi: tidak ada float sama sekali
  (residual frekuensi tinggi 0,08 px). Hapus sine float.
- **Whip pan** hanya kalau memang dibutuhkan: 0,45 per menit,
  45–93 px/f selama 7–25 frame, ramp 2–3 frame, dengan motion blur
  arah yang kuat. Bukan gerakan default.
- **Kaki menapak.** Kaki yang menapak bergerak ≤ 1,1 px/f mengikuti
  tanah; tidak meluncur (skating).
- **Cut hanya pada lompatan besar** (ganti tempat / lompat waktu).
  Sisanya glide.

### 2.2 Cara menulisnya di shot plan

Satu baris per shot. Format baris (kolom dipisah `|`):

```
| no | MODE | kamera | durasi | isi / aksi | kata kunci audio |
```

Contoh — video "dua biji" (Mode A):

```
| 01 | A | glide 24f, wide → medium, tanah datar | 3,0 dtk | Petani jalan, dua biji jatuh | "dua biji jatuh" |
| 02 | A | creep 0,14%/f push-in ke biji 1 | 2,5 dtk | Close-up biji 1 di tanah subur | "tanah sempurna" |
| 03 | A | glide 30f tracking, soil cross-section | 4,0 dtk | Akar dangkal tumbuh cepat, day counter Hari 2→15 | "tumbuh cepat" |
| 04 | A | glide 40f + roll 4°, badai | 3,5 dtk | Biji 1 tumbang; flip-shake 7f saat patah | "badai datang" |
| 05 | A | creep 0,14%/f, close-up biji 2 di batu | 3,0 dtk | Akar dalam membelah batu | "akarnya dalam" |
```

Contoh — "pos ronda / Rian" (Mode A, bahasa kamera horor):

```
| 01 | A | glide 30f aerial establishing → medium | 3,0 dtk | Pos ronda malam, Rian jaga | "malam pertama" |
| 02 | A | creep 0,2%/f push-in + over-shoulder | 2,5 dtk | Rian menoleh ke rumpun bambu | "TOK! TOK!" |
| 03 | A | glide 24f POV → close-up + keringat | 2,0 dtk | Ketukan ketiga, tidak ada siapa-siapa | "tidak ada apa-apa" |
| 04 | A | glide 18f back-view, slow push-in 0,14%/f | 3,0 dtk | Kembaran Rian di jendela, glitch 6f | "kembaran itu menyeringai" |
```

### 2.3 QA Mode A

- `tools/frame_qa.py`: **0 frozen span ≥ 12 frame**. Hold yang beku =
  creep/idle tidak jalan = GAGAL, harus diperbaiki.
- `camcheck.mjs` + `motioncheck.mjs`: tidak ada SNAP (puncak gerak
  > 25 px/f @720 tanpa ramp ≥ 8 frame = gagal).
- `frame_qa.py`: 0 frame POP, 0 frame hitam/putih yang tidak disengaja.
- Cek visual: kamera tidak pernah meninggalkan karakter yang dibahas;
  reaksi mendarat 0–3 frame sebelum kata.

## 3. Mode B — VS explainer: kamera DIAM

### 3.1 Aturan

- **Kamera diam per beat.** Pindah antar-beat lewat **CUT**, bukan
  gerakan kamera yang berkeliaran lalu meninggalkan karakter.
- **Mode fokus (bahas SATU pihak): layar penuh karakter itu saja**,
  karakter di tengah frame, detail topik terlihat (baterai, gelembung
  pikir, dsb). TIDAK di-split. Tidak ada sisi lain di layar — jadi
  aturan redup dan sisi-kosong **tidak berlaku** di mode ini
  (masalahnya hilang, bukan diperbaiki).
- **Mode split HANYA saat membandingkan:** judul, kontras
  berdampingan, ambivert, penutup. Di mode split: divider di belakang
  karakter (tidak membelah wajah/badan); satu state `activeSide` per
  beat mengatur terang/redup (sisi dibahas terang penuh, sisi lain
  redup ~0,45 + desaturasi), diganti tepat di batas beat.
- **Slider tidak pernah setinggi wajah** — posisi default DI BAWAH
  karakter atau di atas kepala dengan jarak aman (lihat
  `LAYOUT-ARIFIN-NOTES.md` §4).
- **Judul bersih antar-beat:** judul lama hilang SEPENUHNYA sebelum
  judul baru masuk; dua judul tidak boleh terlihat bersamaan walau
  sepersekian detik. Transisi fade yang membuat seluruh frame memudar
  jadi pucat dilarang.

### 3.2 Cara menulisnya di shot plan

Tulis `B-fokus` atau `B-split` (bukan cuma `B`), supaya jelas mana
yang berlaku di shot itu. Format baris sama dengan Mode A.

Contoh — EPS 35 "Introvert vs Extrovert" (ditulis ulang dengan benar;
ini perbaikan atas video aslinya, bukan deskripsi video aslinya):

```
| 01 | B-split | DIAM, split biru/kuning | 2,5 dtk | Judul: INTROVERT vs EXTROVERT | "introvert lawan extrovert" |
| 02 | B-fokus | DIAM, layar penuh introvert | 4,0 dtk | Mitos: "introvert itu pemalu" | "katanya introvert itu pemalu" |
| 03 | B-fokus | DIAM, stamp "BUKAN ITU!" | 1,5 dtk | Stempel menimpa judul mitos | "bukan itu!" |
| 04 | B-fokus | DIAM, layar penuh introvert | 4,0 dtk | Baterai introvert terisi saat sendiri | "sendiri itu ngecas" |
| 05 | B-fokus | DIAM, layar penuh extrovert | 4,0 dtk | Baterai extrovert terisi saat bertemu orang | "ketemu orang itu ngecas" |
| 06 | B-split | DIAM, dua baterai berdampingan | 3,0 dtk | Kontras: dua cara isi energi | "dua cara, sama-sama ngecas" |
| 07 | B-fokus | DIAM, layar penuh introvert | 3,5 dtk | Cara berpikir: gelembung pikir | "mikir dulu baru ngomong" |
| 08 | B-split | DIAM, slider DI BAWAH karakter | 3,0 dtk | Ambivert di tengah slider | "kamu bisa di tengah" |
| 09 | B-split | DIAM, penutup | 2,5 dtk | "Sama-sama baik" + CTA | "kirim ke temanmu" |
```

Perhatikan: beat 04–05 dan 07 membahas SATU pihak → `B-fokus`,
bukan split. Di video EPS 35 aslinya beat-beat ini masih split —
itulah akar cacat 5 (sisi non-aktif kosong) dan 8 (redup kebalik).

### 3.3 QA Mode B

- `frame_qa.py` **TIDAK dipakai untuk menuntut creep di Mode B.**
  Hold diam di sini adalah KEHENDAK, bukan cacat. Frozen span di
  Mode B = LULUS (dengan catatan: karakter tetap boleh bernapas /
  berkedip — diam yang dimaksud adalah KAMERA, bukan karakter beku
  total; kalau karakter juga diam total > 12 frame, catat sebagai
  catatan, bukan kegagalan).
- Yang dicek di Mode B adalah daftar jebakan `LOOK-MATCH-NOTES.md`
  §7 bagian VS: judul bertumpuk, HUD menutupi wajah, karakter
  terpotong tepi, divider membelah karakter, slider setinggi wajah,
  divider vs lantai tidak sinkron, `activeSide` salah arah.
- Cek tiap beat: sisi yang dibahas terang, sisi lain redup — cek di
  tiap beat, bukan sekali saja.

## 4. Mode C — Explainer satu maskot: zoom saja

Diambil dari referensi Arifin (`ref-animationyt-arifin/SKILL.md`).
Grammar KETIGA, setelah glide (Mode A) dan diam (Mode B). Jangan
meniru maskot Arifin (stickman topi kuning) — yang diambil hanya
grammar kameranya, dipakai untuk maskot KITA sendiri.

### 4.1 Aturan

- **Transisi antaradegan = zoom.** Zoom in ke adegan lama, adegan
  baru mundur pelan ke posisi normal. **Jangan pakai geser/slide ke
  samping.** `tr` kosong = zoom; `tr: 'cut'` hanya untuk adegan
  terakhir atau potongan keras; `tr: 'flash'` hanya untuk benturan
  besar.
- **Arah zoom bergantian antaradegan** (in, out, in, out, ...).
  `camFlow`: `dir: 1` = zoom in pelan sepanjang adegan, `dir: -1` =
  zoom out pelan.
- **Punch-in otomatis saat mood kuat** (`shock`, `laugh`, `cheer`,
  `angry`); tambah `punch: [T(s, w)]` untuk punch-in di kata tertentu.
  `auto: false` mematikan punch otomatis.
- **Satu adegan per kalimat.** Kalimat panjang boleh dibagi 2 adegan
  dengan `w`. Variasikan ukuran dan posisi karakter serta properti
  antaradegan — tapi variasinya lewat zoom dan posisi, bukan geser
  kamera.
- **Tanpa musik latar; SFX 60%.** Tanpa watermark/logo.
- **Tata letak mengikat mode ini** (lihat `LAYOUT-ARIFIN-NOTES.md`):
  pita teks y 1250–1420, dagu karakter ≤ 1235, area aman Shorts
  x 100–980 / y 220–1500. Saat bersorak, lengan naik melewati kepala —
  sisakan ruang di atas kepala (properti jangan menempel di atas
  kepala pada kalimat `cheer`).
- **Angka yang BELUM tervalidasi (jujur):** SKILL.md Arifin tidak
  memberi angka laju zoom (%/frame). Sebagai titik awal, pakai laju
  zoom frame tenang referensi Ricks: median **0,14 %/frame**
  (p75 0,34; p90 0,70) — angka ini dari laporan motion.md untuk
  kamera yang bergerak pelan, BUKAN dari Arifin. Harus diukur ulang
  pada video Mode C pertama kita (target: zoom terasa hidup tapi
  tidak memusingkan; kalau penonton merasa "mabuk zoom", turunkan
  ke 0,06 %/frame, angka median kamera kita yang lama).

  > Koreksi v2.1 (29 Nov 2026): laju zoom Mode C SUDAH diukur dari
  > kode template Arifin — lihat §4.4. Rata-rata adegan normal
  > 0,06–0,09 %/f (puncak ≤ 0,13 %/f); hanya hook pendek yang
  > menyentuh puncak 0,30 %/f. Titik awal 0,14 %/f di atas tetap
  > tercatat sebagai sejarah, tapi JANGAN lagi dipakai sebagai
  > patokan — pakai tabel §4.4.

### 4.2 Cara menulisnya di shot plan

Tulis arah zoom di tiap baris (`C-in` / `C-out`). Satu baris per
kalimat narasi (satu adegan per kalimat).

```
| no | MODE | kamera | durasi | isi / aksi | kalimat narasi (nomor) |
| 01 | C-in  | zoom in pelan, maskot masuk jalan | 3,2 dtk | Hook: maskot menunjuk kabel kendur | kalimat 1 |
| 02 | C-out | zoom out pelan, CTA subscribe | 2,8 dtk | Tombol subscribe + lonceng muncul | kalimat 2 |
| 03 | C-in  | zoom in, punch-in di kata "panas" | 3,5 dtk | Maskot menunjuk kabel memuai | kalimat 3 |
| 04 | C-out | zoom out pelan | 3,0 dtk | Analogi: kabel seperti tali jemuran | kalimat 4 |
| 05 | C-in  | zoom in, sparkle + ding | 2,5 dtk | Jawaban: angka wow | kalimat 5 |
| 06 | C-out | zoom out, loveBtn + commentBox | 3,0 dtk | CTA love + komentar | kalimat 6 |
```

### 4.3 QA Mode C

- Cek tiap adegan: dagu ≤ 1235 (lebih kecil lagi kalau kamera
  di-zoom atau karakter melompat); teks layar 1–2 kata, huruf kecil,
  di pita y 1250–1420; tidak ada yang menutupi wajah.
- Cek arah zoom benar-benar bergantian; dua adegan berturut-turut
  dengan arah zoom yang sama = catat dan perbaiki.
- Cek tidak ada transisi geser/slide.
- `snap.js` (atau setara kita): status jumlah kalimat benar, tanpa
  error adegan; MP4 1080×1920 dengan audio, durasi sama dengan suara.


### 4.4 Laju zoom TERUKUR dari template Arifin (v2.1, 29 Nov 2026)

Sumber: `ref-animationyt-arifin/assets/template.html` — `camFlow`
(baris 637–643), `renderFrame` (baris 258–260),
`estTiming`/`wWeight` (baris 189–195), `shake`/`handheld`
(baris 53–54). Analisis STATIS dari kode template — tidak ada video
Arifin lokal; durasi adegan dihitung dari model timing kata template
(tanpa audio). Dengan audio ElevenLabs asli durasi tiap adegan
bergeser (timing di-fit ulang ke narasi), tapi rentang zoom 12%
tetap, jadi laju di bawah bergeser paling-paling ~±30%.

- **Drift camFlow (gerakan utama tiap adegan):** z 1,00 → 1,12
  (`dir: 1`) atau 1,12 → 1,00 (`dir: -1`) — rentang **12% per
  adegan**, ease kubik in-out. Adegan 3 contoh memakai `from: 1.15`
  → 1,00 (15%).
- **Durasi adegan contoh** (6 kalimat "Kenapa langit malam gelap?",
  model `estTiming`): 1,98 / 6,71 / 3,30 / 5,26 / 4,57 / 5,80 dtk;
  total 27,9 dtk.

| Adegan contoh | d (dtk) | Rentang | Rata-rata | PUNCAK (ease 1,5×) |
|---|---|---|---|---|
| 1 hook | 1,98 | 12% | 0,202 %/f | **0,302 %/f** |
| 2 CTA subscribe | 6,71 | 12% | 0,060 %/f | 0,089 %/f |
| 3 galaksi | 3,30 | 15% | 0,151 %/f | 0,227 %/f |
| 4 jawaban | 5,26 | 12% | 0,076 %/f | 0,114 %/f |
| 5 CTA love | 4,57 | 12% | 0,088 %/f | 0,131 %/f |
| 6 CTA komentar | 5,80 | 12% | 0,069 %/f | 0,104 %/f |

- **Koreksi titik awal §4.1:** 0,14 %/f (pinjaman motion.md)
  ternyata mendekati PUNCAK adegan panjang, bukan rata-rata.
  Rata-rata Mode C sebenarnya **0,06–0,09 %/f** untuk adegan
  normal (4,5–7 dtk); hanya hook pendek (~2 dtk) yang menyentuh
  puncak 0,30 %/f. Aturan pakai yang baru: drift normal
  0,06–0,09 %/f rata-rata (puncak ≤ 0,13 %/f); hook/adegan ≤ 2 dtk
  boleh sampai puncak 0,30 %/f. Kalau penonton merasa "mabuk
  zoom", turunkan RENTANG zoom (`from`/`to`, misal 12% → 6% —
  membelah laju jadi dua), bukan durasi adegan.
- **Transisi antar-adegan (BUKAN drift):** akhir adegan zoom +45%
  dalam 0,22 dtk (easeIn, puncak **20,5 %/f**); awal adegan
  berikut zoom +30% → 0 dalam 0,22 dtk (easeOut, puncak
  **13,6 %/f**); dengan motion blur 6-pass (sampai +9% zoom per
  pass). Ini WHIP-zoom transisi — 50–200× lebih cepat dari drift
  camFlow, dan memang dirancang begitu. JANGAN pakai angka transisi
  ini sebagai patokan laju drift.
- **Punch-in otomatis** (mood kuat: shock/wow/scared/laugh/cheer/
  angry): +12% selama 0,9 dtk — naik 0,15 dtk (puncak 8,0 %/f),
  turun 0,75 dtk (puncak 0,8 %/f).
- **Yang BUKAN zoom murni:** `camFlow` menambah (a) handheld
  shake **±3 px @1080** (amp default 3, `shake: 2` → ±2 px;
  periode ~1,4 dtk) dan (b) **focus drift** — titik tengah layar
  bergeser ke arah `focus` sampai ~29 px selama adegan
  (`fk = (z−1)×4` maks 0,48; focus [600,1000] → geser x maks
  29 px). Jadi "zoom saja" Arifin tetap mengandung geser kecil
  ±3 px + drift ≤ 29 px — jangan klaim nol geser.
- **Batas ukur (jujur):** ini analisis kode template, bukan
  pengukuran piksel dari video Arifin. Kalau suatu hari ada video
  Arifin lokal, ukur ulang dengan `tools/measure_motion.py --zoom`
  dan bandingkan dengan tabel di atas.
- **Zoom subjek vs zoom global (temuan windowPush, demo kamera
  v2, 29 Nov 2026):** `--zoom` mengukur skala GLOBAL gambar. Pada
  shot yang latarnya screen-space (langit gradien, bintang, HUD —
  tidak ikut kamera) dan properti 3D-nya terproyeksi keluar layar
  (kusen jendela windowPush), skala global terbaca 0,0 padahal
  kamera BENAR-BENAR zoom: fov 34°→20° (`camAt(f)` dari story),
  lebar wajah hangat 379→583 px (f815→f900, +0,54 %/f). Pelajaran:
  untuk shot semacam ini ukur JUGA lebar subjek (wajah) secara
  terpisah — angka global 0,0 bukan berarti kamera diam.

## 5. Tabel contoh dari video Ade sendiri

| Video Ade | Mode yang benar | Shot contoh | Kesalahan kamera di video aslinya (kalau ada) |
|---|---|---|---|
| Dua biji | A | Tracking soil cross-section, glide 30f; close-up wajah biji, creep 0,14%/f | — (video contoh; tidak ada catatan cacat kamera) |
| Pos ronda / Rian | A | Aerial establishing → medium (glide 30f); over-shoulder + slow push-in saat ketukan | — (video contoh; tidak ada catatan cacat kamera) |
| EPS 35 "Introvert vs Extrovert" | B (fokus + split) | Beat energi: `B-fokus` layar penuh satu pihak, DIAM | Aslinya beat satu pihak masih split → sisi kosong (16–23 dtk) + redup kebalik (23,3 dtk); kamera meninggalkan karakter (karakter jalan keluar frame) |
| Demo mood v1.18 (dialog Rian & Sari, dtk 24,9–29,5) | A | Dialog dua karakter, creep/idle di tiap hold | 5 frozen span (f746–884): dialog DIAM TOTAL — creep/idle tidak jalan; di Mode A ini GAGAL, harus ditambah creep pelan atau napas/kedip |
| Demo mood v1.18 (12 ekspresi, dtk 0–24,9) | A (close-up) | Close-up wajah per ekspresi, creep pelan | — (bagian ini lolos QA: 0 frozen span sebelum dtk 24,9) |

## 6. Cara memilih mode (pohon keputusan)

1. Videonya membandingkan DUA pihak? → **Mode B**.
   Masih ragu di satu beat? Tanya: "di beat ini, apakah penonton
   harus melihat KEDUA pihak sekaligus?" Ya → `B-split`. Tidak →
   `B-fokus`.
2. Bukan perbandingan, tapi SATU maskot menjelaskan SATU topik,
   durasi 30–60 dtk, gaya explainer? → **Mode C**.
3. Selain itu (cerita, aksi, perjalanan, dialog, horor) → **Mode A**.
4. Video campuran (misal cerita lalu bandingkan)? Tulis modenya di
   tiap baris shot plan; ganti mode HANYA di batas beat/shot, lewat
   cut.

## 7. Yang TIDAK ada di dokumen ini (batas jujur)

- Angka laju zoom Mode C belum diukur dari video Arifin (SKILL.md-nya
  tidak memberi angka). Titik awal 0,14 %/frame adalah pinjaman dari
  laporan motion.md — harus divalidasi di video Mode C pertama.
  Koreksi v2.1: sudah diukur dari KODE template (bukan video) — lihat
  §4.4. Validasi piksel dari video Arifin tetap belum ada.
- Angka px/frame Mode A (≤ 25 px/f, median 14–16) diukur pada frame
  720×1280 referensi Ricks; untuk 1080×1920 kalikan 1,5 (≈ 21–24
  px/f median, batas ≈ 37 px/f). Pengukuran px/frame pada video KITA
  sendiri (phase correlation) BELUM diimplementasikan
  (`LOOK-MATCH-NOTES.md` §6 butir 3) — jadi batas ini belum pernah
  diuji terhadap render kita. Koreksi v2.1: SUDAH diukur pada video
  kita sendiri dengan `tools/measure_motion.py` (phase correlation,
  29 Nov 2026) — demo kamera v2: translasi median 0,02 px/f @1080
  (maks reliabel 0,76 px/f), jauh di bawah batas glide; zoom push-in
  reverseA/B +0,35–0,43 %/f median. Pengecualian: windowPush
  terbaca zoom global 0,0 (latarnya screen-space statis) — zoom
  subjeknya (lebar wajah) +0,54 %/f, fov kamera 34°→20° (lihat
  catatan windowPush di §4.4).
- Mode C belum pernah dibuat videonya dengan skill kita. Contoh shot
  plan §4.2 adalah rencana, bukan hasil render.
