# VS Explainer — Catatan Review EPS 35 (v1.19, docs-only)

Catatan masukan dari Ade + review Oyen atas video **EPS 35 "Introvert vs
Extrovert" (Melek Ilmu, 53 detik, 1080x1920, 30fps, audio AAC)** yang dibuat
Ade dengan skill v1.18. Ditonton Oyen 28 Nov 2026 17:39 WIB (contact sheet
penuh + 7 frame dicek penuh: 2.0, 16.2, 23.3, 26.4, 33.5, 41.6, 44.6 dtk).

Versi ini HANYA catatan (docs-only, tanpa perubahan kode): 1 file baru
(`VS-EXPLAINER-NOTES.md`) + 1 seksi tambahan di akhir `SKILL.md`. Implementasi
kode (komponen + aturan layout + perbaikan pose) masuk versi berikut setelah
Ade setuju.

## Yang sudah bagus

- Split-screen biru (introvert) / kuning (extrovert) konsisten dari awal
  sampai akhir; kedua karakter konsisten (kostum, warna, ekspresi).
- Metafora baterai sangat jelas — langsung paham beda cara isi energi.
- Alur ide rapi: mitos -> dibantah (stempel "BUKAN ITU!") -> cara isi
  energi -> cara berpikir -> lingkaran -> ambivert -> penutup "sama-sama
  baik" -> CTA kirim ke teman.
- Ekspresi v1.18 terbaca (tertawa, berpikir, senang); teks besar dan mudah
  dibaca; header episode + watermark "Melek Ilmu" konsisten.

## 10 kekurangan (jujur, dengan bukti frame)

1. **Slider AMBIVERT menutupi wajah karakter tengah total (44,6 dtk)** —
   cacat paling jelas. Slider digambar tepat setinggi wajah; mata dan mulut
   tertutup total, hanya puncak rambut yang terlihat di atas slider.
2. **Garis divider membelah wajah/badan karakter tengah (41,6 dtk)** —
   karakter ambivert berdiri tepat di garis; garis putih membelah wajah dan
   badan jadi dua.
3. **Karakter terpotong tepi layar** — introvert di 41,6 dtk hanya setengah
   badan di tepi kiri; di transisi (4 dtk, 16,2 dtk, 28 dtk) karakter juga
   setengah keluar frame.
4. **Judul beat bertumpuk saat transisi** — judul lama masih pudar terlihat
   saat judul baru masuk (terlihat di ~5 tempat: 13 dtk, 23 dtk, 26 dtk,
   30 dtk, 40 dtk, 44,6 dtk). Transisi fade membuat seluruh frame memudar
   jadi pucat di antara beat.
5. **Sisi non-aktif kosong/datar saat karakter keluar (16-23 dtk)** —
   setengah layar terlihat mati (cokelat kosong / biru kosong).
6. **Lengan pose berpikir introvert menekuk aneh seperti kait (2 dtk,
   26,4 dtk)** — lengan kanan membentuk huruf J; siku tidak wajar. Pose
   "tangan di dagu" perlu diperbaiki di `engine/chars.js`.
7. **Label "BERTEMU ORANG" menempel di rambut (23,3 dtk)** — label hampir
   menutupi kepala extrovert.
8. **Redup tidak konsisten (tidak mengikuti topik)** — sisi yang dibahas
   seharusnya terang, sisi lain redup. Di beat extrovert-energi (23,3 dtk)
   sisi extrovert justru COKELAT GELAP sementara sisi introvert terang —
   kebalikan dari yang dibahas. Di beat introvert-pikir (26,4 dtk) sudah
   benar (introvert terang, extrovert gelap). Jadi redupnya diatur per-beat
   dan kadang salah; bukan kebalikan sistematis, tapi tidak ada satu aturan
   yang mengikatnya ke topik.
9. **Garis pembatas vs garis lantai tidak sinkron (44,6 dtk)** — di beat
   ambivert, batas warna / lantai miring diagonal sementara garis pembatas
   putih tetap vertikal; garis lantai kedua sisi tidak bertemu di titik yang
   sama.
10. **Kamera meninggalkan karakter** — kamera tidak fokus ke karakter/topik
    yang dibahas: karakter berjalan keluar frame, tidak ada push-in ke detail
    yang dibahas (baterai kecil, slider malah menutupi wajah), karakter
    tengah tidak di-center.

## Prinsip VS-explainer dari Ade (28 Nov 17:46 WIB)

> Untuk video perbandingan, kamera DIAM (static). Saat membahas SATU pihak,
> FOKUS PENUH ke pihak itu — TIDAK di-split. Split-screen hanya untuk momen
> membandingkan.

- **Mode fokus** (bahas satu pihak): layar penuh karakter itu saja, kamera
  diam, karakter di tengah frame dengan detail topiknya terlihat (baterai,
  gelembung pikir, dsb). Tidak ada sisi lain di layar.
- **Mode split** (membandingkan): judul, momen kontras berdampingan (misal
  dua baterai), ambivert, penutup.
- **Kamera diam per beat**; pindah antar-beat lewat cut, bukan gerakan
  kamera yang berkeliaran lalu meninggalkan karakter.
- Prinsip ini menghilangkan akar masalah butir 8 dan 5: tidak ada lagi redup
  yang kebalik dan sisi kosong saat mode fokus (tidak ada sisi lain di layar).

## Aturan layout (untuk diimplementasikan)

1. **Judul bersih antar-beat** — judul lama harus hilang sepenuhnya (fade-out
   selesai) sebelum judul baru masuk; dua judul tidak boleh terlihat
   bersamaan, walau sepersekian detik.
2. **HUD / label / meter tidak boleh menutupi wajah** — zona label ada di
   atas kepala dengan jarak aman; kalau meter tampil, karakter digeser ke
   bawah.
3. **Divider di belakang karakter** — garis pembatas tidak boleh membelah
   wajah/badan; karakter yang berdiri di tengah digambar DI ATAS divider,
   atau posisinya digeser jelas ke satu sisi.
4. **Margin aman tepi layar** — karakter berhenti di dalam frame; tidak
   berjalan sampai terpotong tepi.
5. **Sisi non-aktif berisi hiasan idle** (hanya berlaku di mode split) —
   siluet pudar / ikon kecil / pola, supaya tidak kosong saat karakternya
   keluar.
6. **Satu sistem geometri untuk divider + lantai** — divider dan garis lantai
   digambar dari layout yang sama (x divider sama, y lantai sama di kedua
   sisi); kalau split-nya diagonal, divider mengikuti diagonal yang sama.
7. **Redup mengikuti topik (mode split)** — satu state `activeSide` per beat
   yang otomatis mengatur terang/redup (sisi dibahas terang penuh, sisi lain
   redup ~0,45 + desaturasi), diganti tepat di batas beat, tanpa lag.

## Komponen yang perlu dibuat (spesifikasi, belum diimplementasi)

- **Meter / baterai** — reusable (level 0-100%, warna hijau/kuning/merah,
  label kecil di bawah). Dipakai di beat energi.
- **Stamp** — teks stempel miring (contoh: "BUKAN ITU!") yang muncul
  menimpa judul mitos; animasi masuk cepat + sedikit goyang, lalu menetap.
- **Slider** — garis geser dua ujung (contoh: INTROVERT <-> EXTROVERT
  dengan penanda AMBIVERT di tengah); posisi default DI BAWAH karakter
  atau di atas kepala dengan jarak aman — TIDAK PERNAH setinggi wajah.
- **Mode split / mode fokus** — helper layout di `fallback/kit.mjs` (atau
  `engine/`): `vsSplit({left, right})` dan `vsFocus({side})` dengan kamera
  diam per beat.

## Perbaikan tertunda (di luar catatan ini)

- Pose berpikir (tangan di dagu) — perbaiki bentuk lengan di
  `engine/chars.js` (butir 6 di atas).
- Tugas 1 kamera (shot presets: medium, close-up, push-in) — kini punya
  kasus pakai konkret (VS-explainer: frame karakter aktif, push-in ke
  detail yang dibahas); perlu di-scoping ulang ke skill karakter-2D /
  dunia-3D saat Ade menyetujui memulainya.

## Verifikasi v1.19

- Docs-only: `VS-EXPLAINER-NOTES.md` baru + seksi VS explainer di akhir
  `SKILL.md`; 0 file diubah selain `SKILL.md` (append); 0 file dihapus.
- v1-v1.18 tidak tersentuh (21/21 paket lama utuh — dicek sha256 + ukuran).
- 0 mp4 di paket; file kamera ter-exclude; root `out/` ter-exclude.
