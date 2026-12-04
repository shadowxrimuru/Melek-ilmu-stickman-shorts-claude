# Aturan Tata Letak dari Referensi Arifin (v2 — DRAFT)

Draf untuk skill stickman v2, 28 Nov 2026. Status: **dokumen saja, belum
diimplementasikan di kode**. Sumber: `ref-animationyt-arifin/SKILL.md`
bagian "Tata letak (kanvas 1080 × 1920)" + `VS-EXPLAINER-NOTES.md`
(10 cacat EPS 35 + 7 aturan layout) + `LOOK-MATCH-NOTES.md` §7.

Yang diambil dari Arifin HANYA aturan tata letaknya (angka koordinat).
Karakternya (stickman topi kuning, hoodie kuning) TIDAK ditiru — maskot
kita tetap maskot kita sendiri. Semua koordinat dalam dokumen ini pada
kanvas **1080 × 1920** (x 0–1080 kiri→kanan, y 0–1920 atas→bawah),
kecuali dinyatakan lain.

## 1. Aturan inti Arifin (verbatim, diadaptasi)

| # | Aturan | Angka |
|---|---|---|
| L1 | **Pita teks layar** | y **1250–1420**. Wajah karakter TIDAK BOLEH masuk ke pita ini. |
| L2 | **Dagu karakter** | dagu = `y − 0,57·s` (y = telapak kaki, s = tinggi karakter). Pastikan **dagu ≤ 1235**. Lebih kecil lagi kalau kamera di-zoom atau karakter melompat. |
| L3 | **Area aman Shorts / Reels / TikTok** | x **100–980**, y **220–1500**. Properti penting HARUS di dalamnya. |
| L4 | **Contoh posisi aman (karakter Arifin)** | `s: 1000, y: 1790` (dekat); `s: 900, y: 1740` (paling sering); `s: 640, y: 1590` (jauh). Kaki boleh terpotong di bawah layar. |
| L5 | **Lebar karakter** | sekitar `0,5·s`; lengan terbuka (kaget, bersorak) melebar sampai `0,7·s`. Kepala besar `0,4·s`. |
| L6 | **Ruang di atas kepala saat bersorak** | Lengan naik melewati kepala → sisakan ruang di atas kepala; properti jangan menempel di atas kepala pada kalimat `cheer`. |
| L7 | **Posisi CTA** | `subscribeBtn` sekitar (500, 560) + `bell` di (880, 560); `loveBtn` sekitar (760, 560); `commentBox` sekitar (540, 560). Karakter `s: 900, y: 1740` di bawahnya. |

### Cara memakai L2 dengan karakter KITA

Rumus dagu Arifin (`dagu = y − 0,57·s`) berlaku untuk proporsi
karakter Arifin (kepala 0,4·s). **Karakter kita berkepala lebih besar
relatif terhadap badan** (diukur di `LIGHT-PRESETS.md` §5: tinggi total
~2,6 kepala; wajah saja H/W 0,87). Karena itu:

- Untuk karakter kita, ukur dagu LANGSUNG dari frame (bukan dari rumus
  Arifin): dagu = y puncak kepala + tinggi kepala terukur.
- Aturan yang tetap: **dagu ≤ 1235 di setiap adegan, apa pun
  karakternya**. Kalau karakter kita lebih berkepala besar, artinya
  `y` (telapak kaki) harus LEBIH RENDAH / `s` LEBIH KECIL daripada
  contoh Arifin untuk memenuhi dagu ≤ 1235.
- Titik awal yang aman untuk karakter kita (full-body, belum
  divalidasi render — HARUS dicek dengan `snap`/frame): `s: 850,
  y: 1740` (dagu perkiraan ≈ 1740 − 0,62·850 ≈ 1213, di bawah 1235
  dengan margin 22 px). Margin ini TIPIS — kalau ragu, turunkan
  `s` ke 800 DAN turunkan `y` ke 1720 (dagu ≈ 1720 − 0,62·800 ≈
  1224). Jangan hanya mengecilkan `s` tanpa menggerakkan `y`:
  `s: 800, y: 1740` memberi dagu ≈ 1244 — MASIH di atas 1235,
  gagal.
- **Koreksi jujur:** angka 0,62 di atas adalah PERKIRAAN kasar
  (kepala kita ~0,38 dari tinggi total vs 0,4 Arifin — mirip, tapi
  leher + bahu kita berbeda). JANGAN pakai rumus ini sebagai
  kebenaran; yang mengikat adalah **pengukuran dagu pada frame
  render** (lihat §6 cara cek). Contoh `s`/`y` di atas hanya titik
  awal untuk render pertama, bukan spesifikasi final.

## 2. Peta zona kanvas 1080 × 1920

```
y=0    ┌─────────────────────────────────┐
       │ ZONA A: header episode +        │  y 40–180
       │ watermark (jangan taruh judul   │
       │ beat di sini)                   │
y=220  ├─────────────────────────────────┤ ← batas atas area aman
       │                                 │
       │ ZONA B: panggung utama          │  y 220–1100
       │ wajah + badan karakter,         │
       │ properti penting, meter,        │
       │ gelembung pikir, CTA (y ~560)  │
       │                                 │
       │   ⚠ wajah TIDAK BOLEH turun    │
       │     melewati y 1235             │
       │                                 │
y=1100 │                                 │
       │ ZONA C: kaki / lantai /         │  y 1100–1250
       │ slider / tanah (zona            │
       │ transisi, bukan zona wajah)     │
y=1250 ├─────────────────────────────────┤ ← pita teks MULAI
       │ ZONA D: PITA TEKS LAYAR         │  y 1250–1420
       │ 1–2 kata, huruf kecil.          │  HANYA teks.
       │ TIDAK ADA wajah, tangan,        │  Tidak ada karakter,
       │ properti, atau HUD di sini.     │  tidak ada HUD.
y=1420 ├─────────────────────────────────┤ ← pita teks SELESAI
       │ ZONA E: bawah layar             │  y 1420–1500
       │ (area aman berakhir y 1500)     │  subtitle / caption
       │                                 │
y=1500 ├ - - - - - - - - - - - - - - - - ┤ ← batas bawah area aman
       │ ZONA F: luar area aman          │  y 1500–1920
       │ kaki boleh terpotong di sini;   │
       │ JANGAN taruh teks/HUD penting   │
       └─────────────────────────────────┘
y=1920
```

Margin horizontal: semua yang penting di x 100–980. Artinya margin
kiri/kanan masing-masing 100 px. Karakter tidak boleh terpotong tepi:
tepi terluar karakter (termasuk lengan terentang, topi, rambut,
kuncir) harus ≥ x 100 dan ≤ x 980 — dengan kata lain, **jarak aman
tepi = 100 px**, bukan 0.

## 3. Posisi aman tiap elemen (angka siap pakai)

| Elemen | Posisi aman @1080×1920 | Dilarang |
|---|---|---|
| Judul beat (kartu judul besar) | Tengah atas, y 220–420; lebar maks 880 (x 100–980); hilang SEPENUHNYA sebelum judul berikut masuk | Bertumpuk dengan judul lama; menutupi wajah; keluar x 100–980 |
| Header episode + watermark | y 40–180, x 100–980 (contoh EPS 35: konsisten, bagus — dipertahankan) | Menutupi wajah (tidak pernah terjadi di EPS 35; pertahankan) |
| Label kecil (nama konsep, "BERTEMU ORANG") | Di ATAS kepala dengan jarak aman: dasar label ≥ 60 px di atas puncak kepala/rambut; atau di samping kepala dengan jarak horizontal ≥ 40 px | Menempel rambut/kepala (cacat 7); menutupi wajah |
| Meter / baterai | y 300–700 (zona B atas), di samping karakter ATAU di atas kepala dengan jarak ≥ 60 px; kalau meter tampil, karakter digeser ke bawah supaya dagu tetap ≤ 1235 | Menutupi wajah; memaksa dagu > 1235 |
| Stamp ("BUKAN ITU!") | Menimpa judul mitos (zona judul, y 220–420), miring, masuk cepat + goyang kecil | Menimpa wajah |
| Slider (misal INTROVERT ↔ EXTROVERT) | **DI BAWAH karakter**: garis slider y 1150–1230 (zona C), penanda di tengah; ATAU di atas kepala y 300–420 dengan jarak ≥ 60 px dari puncak kepala. Lebar maks 880 (x 100–980) | **TIDAK PERNAH setinggi wajah** (cacat 1). Tidak di y 700–1100 kalau wajah ada di sana |
| Divider (mode split) | x = 540 (tengah) ATAU diagonal yang sama dengan garis lantai; digambar DI BELAKANG karakter | Membelah wajah/badan karakter tengah (cacat 2) |
| Garis lantai | y SAMA di kedua sisi split; kalau split diagonal, divider mengikuti diagonal yang sama (satu sistem geometri) | Lantai kiri/kanan tidak bertemu di titik yang sama (cacat 9) |
| Gelembung pikir | y 250–600, di samping kepala (jarak horizontal ≥ 40 px dari kepala) | Menutupi wajah; keluar area aman |
| CTA subscribe/love/komentar | Sekitar (500, 560) / (760, 560) / (540, 560) — zona B atas; karakter di bawahnya (`s: 900, y: 1740` pada karakter Arifin; sesuaikan untuk karakter kita, lihat §1) | Menutupi wajah; di pita teks |
| Subtitle / caption | Pita teks y 1250–1420 (L1); subtitle terjemahan kecil boleh di y 1430–1490 | Di luar y 1250–1500; menutupi karakter |
| Teks layar (1–2 kata) | Pita teks y 1250–1420, huruf kecil | Di atas y 1250 (masuk zona wajah) |

## 4. Pemetaan: tiap cacat EPS 35 → aturan yang memperbaikinya

| # | Cacat EPS 35 (bukti frame) | Aturan yang memperbaikinya | Angka perbaikan |
|---|---|---|---|
| 1 | Slider AMBIVERT menutupi wajah total (44,6 dtk) | Slider DI BAWAH karakter atau DI ATAS kepala, tidak pernah setinggi wajah (§3 baris Slider) | Slider y 1150–1230 (di bawah) atau y 300–420 (di atas); wajah di y ~700–1100 — tidak ada tumpang tindih |
| 2 | Divider membelah wajah/badan karakter tengah (41,6 dtk) | Divider DI BELAKANG karakter; karakter tengah digambar DI ATAS divider, atau digeser jelas ke satu sisi | Divider x 540; karakter tengah x pusat ≠ 540 (geser ≥ 120 px) ATAU z-order: karakter di atas divider |
| 3 | Karakter terpotong tepi (41,6 dtk; transisi 4 / 16,2 / 28 dtk) | Margin aman tepi 100 px; karakter berhenti di dalam frame (§2) | Tepi terluar karakter (termasuk lengan/topi/kuncir) di x 100–980; cek di tiap frame transisi, bukan hanya frame diam |
| 4 | Judul beat bertumpuk saat transisi (~5 tempat: 13 / 23 / 26 / 30 / 40 / 44,6 dtk) + fade memudarkan seluruh frame (33,5 dtk) | Judul bersih antar-beat: fade-out judul lama SELESAI 100% sebelum judul baru masuk; transisi antar-beat = CUT, bukan fade seluruh frame | Jeda antar-judul ≥ 6 frame (0,2 dtk) dengan layar tanpa judul; fade hanya pada elemen judul, bukan seluruh frame |
| 5 | Sisi non-aktif kosong/datar (16–23 dtk) | Mode fokus (Mode B): tidak ada sisi lain di layar — masalah hilang. Kalau tetap split: sisi non-aktif berisi hiasan idle | Hiasan idle: siluet pudar / ikon kecil / pola, di zona B sisi non-aktif; JANGAN layar kosong |
| 6 | Lengan pose berpikir menekuk aneh seperti kait (2 dtk, 26,4 dtk) | BUKAN aturan layout — perbaikan pose di `engine/chars.js` (tertunda, v1.19). Aturan layout yang terkait: pose "tangan di dagu" harus dicek di frame diam sebelum render penuh | Cek pose di `snap`/frame: siku tidak membentuk huruf J; tangan di dagu tanpa menekuk > 90° yang tidak wajar |
| 7 | Label "BERTEMU ORANG" menempel rambut (23,3 dtk) | Label di atas kepala dengan jarak aman ≥ 60 px dari puncak rambut (§3 baris Label) | Dasar label y ≤ (puncak rambut y − 60); kalau puncak rambut y 700 → dasar label ≤ y 640 |
| 8 | Redup tidak konsisten / kebalik (23,3 dtk extrovert gelap padahal dibahas; 26,4 dtk sudah benar) | Satu state `activeSide` per beat; sisi dibahas terang penuh, sisi lain redup ~0,45 + desaturasi; diganti tepat di batas beat. Mode fokus menghilangkan masalah ini | `activeSide` = topik beat; cek terang/redup di TIAP beat (bukan sekali saja); redup 0,45 = sisi non-aktif 45% terang |
| 9 | Divider vs garis lantai tidak sinkron (44,6 dtk: lantai diagonal, divider vertikal) | Satu sistem geometri: x divider = x pertemuan lantai; kalau split diagonal, divider mengikuti diagonal yang sama | Divider dan lantai digambar dari SATU objek layout (satu x, satu y, satu sudut); cek titik pertemuan lantai kiri/kanan = titik di divider |
| 10 | Kamera meninggalkan karakter (karakter jalan keluar frame; tidak ada push-in ke detail: baterai kecil, slider menutupi wajah) | Mode B: kamera DIAM per beat + fokus penuh ke karakter/topik; Mode A: glide mengikuti tokoh (lihat `CAMERA-DECISION.md`) | Karakter yang dibahas di tengah frame (x pusat karakter dalam x 390–690 untuk mode fokus); detail yang dibahas (baterai/slider) TIDAK PERNAH menutupi wajah |

## 5. Checklist layout per shot (centang sebelum render penuh)

- [ ] Dagu karakter ≤ 1235 (ukur di frame render, bukan dari rumus).
- [ ] Pita teks y 1250–1420 hanya berisi teks — tidak ada wajah,
      tangan, properti, atau HUD.
- [ ] Semua yang penting di x 100–980, y 220–1500.
- [ ] Tepi terluar karakter (termasuk lengan terentang) di dalam
      x 100–980 — tidak terpotong tepi.
- [ ] Label/HUD/meter tidak menutupi wajah; jarak aman dari puncak
      kepala ≥ 60 px.
- [ ] Slider (kalau ada) di y 1150–1230 atau y 300–420 — tidak
      pernah setinggi wajah.
- [ ] Judul lama hilang 100% sebelum judul baru masuk (jeda ≥ 6 frame).
- [ ] Divider di belakang karakter; lantai kiri/kanan bertemu di
      divider.
- [ ] `activeSide` = topik beat (mode split); cek terang/redup per beat.
- [ ] Saat `cheer`: ruang kosong di atas kepala (lengan naik).

## 6. Cara cek (prosedur, bukan perkiraan)

1. Render / snapshot 1 frame per adegan (pakai `snap.js` atau
   setara kita).
2. Di tiap frame, ukur dengan piksel (bukan mata): posisi dagu (y),
   batas pita teks, tepi terluar karakter (x min/max).
3. Bandingkan dengan angka §2–§3. Satu pelanggaran = satu perbaikan
   bernomor dengan nomor frame — sama seperti loop look-match
   (`LOOK-MATCH-NOTES.md` §4).
4. Khusus dagu: karena rumus Arifin (0,57·s) TIDAK berlaku persis
   untuk karakter kita (§1), pengukuran dagu dari frame adalah SATU-
   SATUNYA patokan yang mengikat. Kalau dagu terukur > 1235, kecilkan
   `s` atau geser karakter ke bawah (nilai `y` lebih besar, kaki lebih
   ke bawah — ingat kaki BOLEH terpotong di bawah layar).

## 7. Yang TIDAK ada di dokumen ini (batas jujur)

- Contoh `s`/`y` untuk karakter kita di §1 adalah titik awal
  PERKIRAAN (faktor 0,62 ditebak dari proporsi terukur, bukan
  dihitung dari model karakter). Belum ada render Mode C dengan
  karakter kita — angka final harus datang dari pengukuran frame
  pertama.
- Posisi CTA Arifin ((500,560) dst.) adalah posisi untuk karakter
  Arifin `s: 900, y: 1740`. Untuk karakter kita, posisi CTA harus
  dicek ulang supaya tidak menutupi wajah yang posisinya berbeda.
- Cacat 6 (lengan pose berpikir) BUKAN masalah layout — dicatat di
  sini hanya supaya pemetaannya lengkap; perbaikannya ada di kode
  pose, bukan di dokumen ini.
