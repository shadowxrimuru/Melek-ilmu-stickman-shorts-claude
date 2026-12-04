# Look-Match — Laporan Terukur + Loop Perbaikan (v1.20)

Diadopsi dari referensi `claude-animated-shorts` (mromidev, MIT) — yang
diambil hanya **METODE + ANGKA**. Tidak ada frame, karakter, atau naskah
mereka yang disalin ke skill ini. Semua angka di bawah diukur dari frame
MILIK KITA SENDIRI: demo mood v1.18 (`demo-mood-v1.18.mp4`, 31 dtk) dan
video EPS 35 "Introvert vs Extrovert" (Melek Ilmu, 53 dtk, dibuat Ade
dengan v1.18). EPS 35 dipakai sebagai **bar** (video yang sudah tayang),
bukan sebagai target gaya — gaya kita (maskot kepala bulat, Bahasa
Indonesia, kartu judul besar, CTA) tetap gaya kita.

Prinsip yang diadopsi: **angka, bukan kata sifat.** Setiap klaim "terlalu
gelap / terlalu pucat / garis terlalu tebal" harus disertai angka dari
`tools/measure_frames.py` atau `tools/frame_qa.py`.

## 1. Metode pengukuran

- Sampling: setiap frame ke-15 (0,5 dtk) pada 540x960 — grid yang sama
  dengan referensi. Mood demo: 62 frame. EPS 35: 107 frame.
- Luma Y' = 0.2126 R' + 0.7152 G' + 0.0722 B' pada nilai sRGB 0..1.
- Ink: proxy sederhana — piksel Y' < 0.10 dihitung ink; referensi memakai
  black top-hat (lebih teliti). Fraksi ink kita karena itu tidak persis
  sebanding, tapi arahnya sama.
- Lebar garis ink: ESTIMASI run-length horizontal piksel gelap (Y' < 0.25)
  — lihat §5, ada cacatnya (over-read).
- Warna: HSV S, colourfulness Hasler-Susstrunk (skala 0..255), chroma C*ab
  lit (L* 40-85) via sRGB → XYZ → Lab.
- Vignette: rasio Y' sudut (r ≥ 0.9) / tengah (r < 0.3).
- Gerakan: proxy MAD (mean absolute difference luma antar-frame pada
  180x320) — BUKAN px/frame; kecepatan kamera px/frame yang sebenarnya
  (phase correlation seperti referensi) BELUM diimplementasikan, lihat §6.
- QA temporal: `tools/frame_qa.py` — frame hitam/putih, frozen span
  (MAD < 0.5 selama ≥ 12 frame = 0,4 dtk), dan POP (loncatan yang kembali).

Target (cluster day referensi, dari laporan grade/motion/outlines mereka):

| Ukuran | Target referensi |
|---|---|
| Y' p50 (median luma) | ~0.57 |
| non-ink Y' p5 | ~0.23 (tidak ada hitam pekat) |
| Y' p99 | ~0.97 (ada near-white) |
| Lit C* p50 / p90 | ~34 / ~55 |
| Colourfulness | ~83 |
| Black point | hangat ~(35,19,20) |
| Vignette sudut/tengah | ~0.86 (sudut sedikit gelap) |
| Fraksi ink | ~0.023-0.026 |
| Lebar garis ink | ~3 px @1080, hampir konstan di layar |
| Kamera: hold / drift / move | 10% / 24% / 65% (px/f) |
| Gerakan kamera per 10 dtk | ~6,0 burst; puncak median ~14 px/f @720 |
| Hold creep | ~0.14 %/frame; tidak ada hold statis ≥ 4 frame |
| Walk bob / lean / langkah | 3-7% / 1-7° / 9-12 frame |
| Blink | tiap 0.5-2.3 dtk, 4 frame (setengah/tutup/tutup/setengah) |

## 2. Hasil ukur — angka kita sendiri

| Ukuran (median per frame) | Mood demo v1.18 (62 fr) | EPS 35 (107 fr) | Target | Penilaian |
|---|---|---|---|---|
| Y' p50 | 0.731 | 0.604 | ~0.57 | Mood TERLALU TERANG; EPS 35 dekat |
| Y' p5 | 0.099 | 0.143 | ~0.21 | Keduanya TERLALU GELAP di darks |
| non-ink Y' p5 | 0.145 | 0.145 | ~0.23 | Darks kita remuk (+0.09 di bawah target) |
| Y' p99 | 0.999 | 0.992 | ~0.97 | OK — near-white ada |
| Y' mean / std | 0.652 / 0.278 | 0.600 / 0.238 | 0.558 / 0.202 | Kontras kita lebih tinggi |
| HSV S mean / p50 / p90 | 0.440 / 0.368 / 0.828 | 0.443 / 0.388 / 0.785 | 0.439 / 0.429 / 0.737 | Saturasi rata-rata SAMA; p90 kita lebih tinggi |
| Colourfulness | 85.4 | 86.8 | ~83 | OK — sama/lebih berwarna |
| Lit C* p50 / p90 | 31.4 / 69.6 | 34.1 / 67.8 | ~34 / ~55 | p50 OK; p90 TERLALU TINGGI (highlight over-saturasi) |
| Vignette sudut/tengah | 1.390 | 0.969 | ~0.86 | Mood TERBALIK (sudut lebih terang); EPS 35 tanpa vignette |
| Black point | (15, 6, 12) | (15, 5, 14) | (35,19,20) | Hitam kita DINGIN + GELAP (biru-hitam, bukan hangat) |
| White point | (254, 255, 253) | (253, 255, 253) | (254,251,246) | OK |
| Fraksi ink | 0.051 | 0.020 | ~0.026 | Mood 2x TERLALU BANYAK gelap; EPS 35 OK |
| Lebar garis ink (ESTIMASI, §5) | ~12 px | ~6 px | ~3 px | OVER-READ — bukan lebar garis sebenarnya |
| Hue dominan | shadows azure 77%, mids chartreuse 41%, highlights cyan 80% | shadows azure 82%, mids orange 38%, highlights orange 64% | day: orange/azure | Tergantung konten adegan (sawah hijau vs split biru/kuning) — JANGAN dibandingkan lintas konten |

Bacaan jujur dari tabel ini:

1. **Darks kita remuk.** non-ink p5 0.145 di kedua video vs target 0.23.
   Hitam pekat kita (15,5,13) dingin dan gelap; target hangat (35,19,20).
   Resep: angkat black point (lift hangat di grade), dan ganti material
   hitam pekat dengan dark berwarna (navy/ungu tua, L* 16-22) — sama
   seperti temuan referensi.
2. **Mood demo terlalu terang di tengah** (p50 0.731) dan **terlalu banyak
   area gelap** (ink 0.051) sekaligus — kontrasnya melebar ke dua arah.
   Itu ciri demo ekspresi: latar langit terang + panel judul navy besar.
   Bukan cacat render, tapi angka yang harus dibaca per adegan, bukan
   dicampur.
3. **Highlight over-saturasi** (C* p90 ~68-70 vs 55). Warna cerah kita
   (hijau sawah, kuning) lebih jenuh dari referensi. Kalau terasa
   "menyengat", turunkan saturasi highlight, bukan saturasi global.
4. **Tidak ada vignette.** Mood 1.39 (sudut lebih TERANG — langit di
   sudut), EPS 35 0.97 (datar). Target 0.86. Resep: vignette ringan
   (k ~0.06-0.10) di grade akhir; hati-hati, langit terang di sudut akan
   melawan vignette — ukur lagi setelah dipasang.
5. **Colourfulness dan lit C* p50 sudah setara referensi** (85-87 vs 83;
   31-34 vs 34). Fondasi warna kita sehat — yang perlu diperbaiki hanya
   darks, highlight, dan vignette.

## 3. QA temporal — bukti jalan `tools/frame_qa.py` pada mood demo

`python3 tools/frame_qa.py ~/workspace/your_files/demo-mood-v1.18.mp4`

| Check | Hasil |
|---|---|
| Frame hitam | 0 |
| Frame putih | 0 |
| Frame POP | 0 |
| Frozen span (≥ 12 frame) | **5 span**: f746-759 (14f), f771-789 (19f), f801-819 (19f), f831-859 (29f), f871-884 (14f) — semuanya di dtk 24.9-29.5, akhir video |
| Verdict | CHECK |

Arti temuan: 5 detik terakhir demo adalah adegan dialog Rian & Sari yang
gambarnya DIAM TOTAL antar pergantian ekspresi — karakter tidak bernapas,
kamera tidak creep. Ini persis aturan referensi: "flat holds read as
freezes (≥12 f): every hold needs a creeping push-in". Perbaikan (bukan
di v1.20, masuk daftar kerja): beri creep pelan pada hold dialog, atau
pastikan `idle()` benar-benar menggerakkan piksel (napas/kedip) selama
hold. Laporan JSON: `~/workspace/your_files/qa-mood-demo-v1.20.json`;
sheet frame yang ditandai: `~/workspace/your_files/qa-sheet-mood-v1.20.jpg`.

Gerakan (proxy MAD, 180x320, 930 frame mood demo): hold 13.3% / drift
32.6% / move 54.0%; median MAD 2.11; burst gerak (≥6 frame) 18x = 5.8
per 10 dtk. Referensi (px/f): hold 10% / drift 24% / move 65%; 6.0 burst
per 10 dtk. Arahnya mirip, TAPI satuannya beda (MAD vs px/f) — jangan
dibandingkan mentah-mentah. Pengukuran px/f sebenarnya masih TODO (§6).

## 4. Loop look-match (prosedur)

Dipakai setiap kali ada yang bilang "bikin tampilannya seperti X" atau
setiap ronde perbaikan tampilan. Satu ronde = ukur → sandbox → merge →
verifikasi.

1. **Ukur dulu.** `python3 tools/measure_frames.py <folder frame>` pada
   frame demo (tiap frame ke-15, 540x960) + `python3 tools/frame_qa.py`
   pada mp4-nya. Tulis angkanya ke tabel §2 (tambah kolom baru, jangan
   timpa angka lama). Laporan adalah sumber kebenaran — bukan kesan mata.
2. **Sandbox per area (satu pemilik per file).** Salin work copy ke
   `sandbox_<area>/` dan kerjakan HANYA file area itu:
   - cam: `engine/camera.js`, `fallback/` camera, `references/camera-moves.md`
   - world: `engine/mesh3d.js` (cahaya/langit/fog), painter dunia
   - mat: `engine/paint.js` + props (tekstur, albedo)
   - char: `engine/chars.js`, `engine/char3d.js` (gambar, pose, ekspresi)
   - post: grade/vignette/blur akhir (fallback post)
   Jangan sentuh file area lain. Render stills dari sandbox itu saja.
3. **Merge.** Salin HANYA file milik area itu kembali ke work copy.
   Lalu sinkronkan ulang semua sandbox dari work copy sebelum ronde
   berikut. Jangan pernah merge dengan menimpa file yang bukan miliknya.
4. **Verifikasi dengan skor angka.** Buat sheet side-by-side
   (`tools/sbs_sheet.py`) — kiri = hasil baru, kanan = bar (EPS 35 atau
   frame referensi milik sendiri). Seorang verifier baru (bukan yang
   membangun) memberi skor 0-10 per area + daftar perbaikan bernomor
   dengan nomor frame:
   - warna (day) / warna (golden) / cahaya / ink / tekstur / karakter /
     depth / komposisi
   Tiap perbaikan dipetakan ke pemilik areanya, lalu ronde berikutnya
   mulai dari langkah 2 untuk area itu saja. Catat skor tiap ronde
   (format: `r1 5/3/4/5/4/7/4/6 → r2 ...`) supaya kemajuan terlihat.
5. **Berhenti saat stabil.** Dua ronde berturut-turut tanpa perbaikan
   bernomor yang baru = selesai. Jangan mengejar 10/10 — target kerja
   adalah 7 di tiap area (angka referensi setelah 4 ronde: 7/5-6/5-6/
   6/5-6/7/6-7/6-7).

## 5. Kamera dua mode (keputusan Ade, WAJIB)

Skill ini punya KEDUA grammar kamera. Pilih mode di shot plan, per shot,
dan jangan campur aturannya.

### Mode A — story short: kamera SELALU bergerak
- Glide smootherstep 18-45 frame; tidak ada hold statis ≥ 4 frame.
- Setiap hold creep / push-in pelan (target ~0.14 %/frame; 0.6 %/frame
  pada kata penekan).
- Roll drama 3-5°; flip-shake 7 frame pada impact (tanda berbalik tiap
  frame, meluruh).
- Cut hanya pada lompatan besar; sisanya glide. Tidak ada handheld float.
- Walk bob 3-7%, lean 1-7°, langkah 9-12 frame; blink tiap 0.5-2.3 dtk,
  4 frame.
- Reaksi visual mendarat 0-3 frame SEBELUM kata yang bersangkutan.
- Cek dengan `camcheck.mjs` + `motioncheck.mjs` (tidak ada SNAP) dan
  `frame_qa.py` (tidak ada frozen span ≥ 12 frame — hold yang beku
  berarti creep-nya tidak jalan).

### Mode B — VS explainer: kamera DIAM
- Kamera diam per beat; pindah antar-beat lewat CUT, bukan gerakan.
- Saat membahas SATU pihak: FOKUS PENUH ke pihak itu (layar penuh,
  karakter di tengah frame, detail topik terlihat). TIDAK di-split.
- Split-screen HANYA saat membandingkan: judul, kontras berdampingan,
  ambivert, penutup.
- Karena mode fokus tidak punya sisi lain di layar, aturan redup dan
  sisi-kosong tidak berlaku di mode itu (masalahnya hilang, bukan
  diperbaiki).
- Di mode split: divider di belakang karakter; satu state `activeSide`
  per beat mengatur terang/redup (sisi dibahas terang penuh, sisi lain
  redup ~0.45 + desaturasi), diganti tepat di batas beat.
- `frame_qa.py` TIDAK dipakai untuk menuntut creep di mode B — hold diam
  di sini adalah KEHENDAK, bukan cacat. Yang dicek di mode B adalah
  daftar jebakan §7 (judul bertumpuk, HUD menutupi wajah, karakter
  terpotong tepi, divider membelah karakter).

Kapan pakai yang mana: cerita / aksi / perjalanan → Mode A. Perbandingan
dua pihak / penjelasan VS → Mode B. Kalau satu video punya keduanya
(misal cerita lalu bandingkan), tulis modenya di tiap baris shot plan.

## 6. Keterbatasan jujur alat ukur ini (baca sebelum percaya angkanya)

1. **Colourfulness salah skala di percobaan pertama** — versi awal
   `measure_frames.py` mengalikan 100, bukan 255 (hasil 33.5, padahal
   yang benar 85.4). Sudah diperbaiki; angka di §2 adalah yang benar
   (dihitung ulang dari frame yang sama). Pelajaran: validasi tiap
   metrik terhadap satu angka referensi yang diketahui sebelum dipakai.
2. **Lebar garis ink over-read.** Estimator run-length menghitung panel
   judul navy, teks hitam, dan rambut gelap sebagai "garis". Mood ~12 px
   dan EPS 35 ~6 px BUKAN lebar garis sebenarnya (target ~3 px). Yang
   benar butuh perpendicular scan seperti referensi (EW = luas
   dip / (background − ink)). Estimator ini hanya berguna sebagai
   alarm kasar ("banyak area gelap"), bukan sebagai ukuran garis.
3. **Kecepatan kamera px/frame BELUM diukur.** Angka gerak di §3 adalah
   proxy MAD, bukan px/f. Phase correlation (metode referensi) belum
   diimplementasikan — itu langkah berikut, bukan di v1.20.
4. **Hue tergantung konten.** Pembagian hue (hijau sawah vs oranye/biru
   split) mengikuti isi adegan. Jangan bandingkan hue lintas konten;
   bandingkan hanya video sejenis (story vs story, VS vs VS).
5. **Ink proxy sederhana.** Mask Y' < 0.10 bukan top-hat seperti
   referensi; fraksi ink tidak persis sebanding. Arahnya benar, nilainya
   kira-kira.
6. **Satu ronde ukur saja.** Angka §2 adalah ronde pertama (baseline).
   Belum ada ronde kedua, jadi belum ada skor 0-10 per area — skor
   pertama dibuat saat ronde look-match berikutnya jalan.

## 7. Daftar jebakan keterbacaan (checklist — cek tiap shot baru)

Konsolidasi dari: 10 cacat EPS 35 (VS-EXPLAINER-NOTES.md), cacat lama
(SKILL.md + catatan versi), dan SKILL.md baris ~117. Centang satu per
satu sebelum render penuh.

**Teks & judul**
- [ ] Judul beat lama hilang SEPENUHNYA sebelum judul baru masuk (tidak
  ada dua judul bersamaan, walau sepersekian detik).
- [ ] Label/HUD/meter tidak menutupi wajah — zona label di atas kepala
  dengan jarak aman; meter tampil → karakter digeser ke bawah.
- [ ] Label tidak menempel rambut/kepala (contoh: "BERTEMU ORANG" di
  EPS 35, 23,3 dtk).
- [ ] Teks tidak terpotong tepi; judul kartu tidak tumpang tindih dengan
  karakter.
- [ ] Tanda baca/angka di panel judul terbaca penuh (tidak ada yang
  terpotong).

**Karakter & framing**
- [ ] Karakter utuh di dalam frame — tidak terpotong tepi kiri/kanan
  (contoh: introvert setengah badan di EPS 35, 41,6 dtk).
- [ ] Karakter yang dibahas ada di tengah frame / fokus kamera — kamera
  tidak meninggalkan karakter.
- [ ] Lengan/pose tidak menekuk aneh (contoh: lengan pose berpikir
  seperti kait, EPS 35 2 dtk).
- [ ] Divider tidak membelah wajah/badan karakter tengah (mode split).
- [ ] Garis pembatas dan garis lantai satu sistem geometri (x dan y
  yang sama di kedua sisi; diagonal mengikuti diagonal).
- [ ] Sisi non-aktif (mode split) berisi hiasan idle — tidak kosong.
- [ ] Redup mengikuti topik via `activeSide` (mode split); sisi dibahas
  terang, sisi lain redup — cek di tiap beat, bukan sekali saja.
- [ ] Foreground di bawah ~2 m dari lensa tidak jadi gumpalan besar
  terpotong tepi ("green ball"); prop foreground harus dikenali atau
  dihapus.
- [ ] Pagar/rel tidak memotong wajah karakter (kamera ~2,5 m ke atas
  supaya rel memotong kaki, bukan badan).
- [ ] Karakter tidak tersembunyi di balik pilar/prop.

**Dunia & benda**
- [ ] Busa ombak tidak terbaca sebagai bola putih menempel rambut.
- [ ] Matahari tidak terpotong setengah di tepi atas.
- [ ] Label chip ("KAKEK"/"IBU") tidak melayang di langit.
- [ ] Foreground sawah/keluarga tidak kosong melompong.
- [ ] Benda yang digantung/digambar tidak terbaca sebagai hal lain
  (contoh referensi: ayunan satu tali terbaca sebagai gantungan —
  selalu dua tali + papan lebar).
- [ ] Rambu/tanda yang disinari matahari samping tetap terbaca (beri
  material tanpa cahaya pada muka tanda).

**Gerakan & transisi (Mode A)**
- [ ] Tidak ada hold beku ≥ 12 frame (`frame_qa.py` bersih) — setiap
  hold punya creep atau idle yang menggerakkan piksel.
- [ ] Tidak ada frame POP (loncatan yang kembali) — `frame_qa.py` 0 pop.
- [ ] Tidak ada frame hitam/putih yang tidak disengaja.
- [ ] Transisi fade tidak membuat seluruh frame memudar jadi pucat
  di antara beat (contoh EPS 35, 33,5 dtk).

**VS explainer (Mode B)**
- [ ] Mode fokus: satu pihak saja di layar, kamera diam, karakter
  tengah.
- [ ] Mode split hanya saat membandingkan.
- [ ] Slider tidak pernah setinggi wajah (contoh: slider AMBIVERT
  menutupi wajah, EPS 35 44,6 dtk).
- [ ] Judul bersih antar-beat (lihat atas).

## 8. Tools baru v1.20

- `tools/measure_frames.py` — ukur folder frame (luma, saturasi,
  colourfulness, chroma lit, vignette, black/white point, hue, fraksi
  ink + estimasi lebar garis). Keluarannya JSON + tabel.
- `tools/frame_qa.py` — QA video: frame hitam/putih, frozen span,
  frame POP. Melengkapi `tools/finish.sh` (yang sudah punya freeze/
  black via ffmpeg + loudness + qa sheet). Keluarannya JSON + sheet
  frame yang ditandai.
- `tools/sbs_sheet.py` — sheet side-by-side: kiri frame kita, kanan
  frame bar (milik sendiri). Dipakai di langkah verifikasi loop §4.
- Bukti v1.20 (di `~/workspace/your_files/`, nama baru):
  `sbs-lookmatch-v1.20.jpg` (4 pasang: mood demo vs EPS 35),
  `qa-mood-demo-v1.20.json` + `qa-sheet-mood-v1.20.jpg` (QA mood demo).

## 9. Yang TIDAK dikerjakan di v1.20 (menyusul)

Template starter short lengkap; preset cahaya detail; proporsi karakter
detail; validasi jalur render web three.js; synth SFX/musik; pengukuran
kecepatan kamera px/frame (phase correlation); pengukuran lebar garis ink
yang benar (perpendicular scan EW).

## 10. Verifikasi v1.20

- File baru: `LOOK-MATCH-NOTES.md`, `tools/measure_frames.py`,
  `tools/sbs_sheet.py`, `tools/frame_qa.py`; SKILL.md hanya di-append
  (seksi v1.20); 0 file lain diubah, 0 dihapus.
- `measure_frames.py` dijalankan pada 62 frame mood demo + 107 frame
  EPS 35 (angka §2); `frame_qa.py` dijalankan pada demo-mood-v1.18.mp4
  (5 frozen span, 0 pop, 0 hitam/putih); `sbs_sheet.py` menghasilkan
  sheet 4 pasang (1096x1016).
- 0 mp4 di paket; folder `ref-claude-animated-shorts/` TIDAK masuk paket;
  file kamera ter-exclude; root `out/` ter-exclude.
- v1-v1.19 tidak tersentuh (22/22 paket lama utuh — dicek sha256 +
  ukuran, v1.19 cocok 2b66e060…).
