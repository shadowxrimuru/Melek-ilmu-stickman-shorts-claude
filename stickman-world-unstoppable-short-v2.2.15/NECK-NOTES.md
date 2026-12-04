# Perbaikan leher (v1.5, 27 Nov 2026)

## Temuan Ade
Leher dan badan karakter terlihat terpisah — kepala melayang di atas badan dengan
celah latar belakang di antaranya.

## Penyebab
Di `engine/chars.js` (`charFront`) tidak ada leher yang digambar sama sekali.
Kepala adalah elips yang bawahnya di y=442, sedangkan atasan (torso) baru mulai
di y=452–456 — jadi ada celah 10–14 unit yang memperlihatkan latar belakang.
Paling jelas terlihat pada karakter perempuan di adegan HP (dagu ke kerah baju
putih dipisahkan strip dinding cokelat).

## Perbaikan
Satu bentuk leher ditambahkan di grup kepala `charFront` (`engine/chars.js`,
tepat setelah `g.save()` grup kepala, sebelum rambut/telinga):
`roundRect(300-32, 408, 64, 72)` warna kulit dengan outline — dari dalam kepala
(y=408) sampai ke dalam atasan (y=480), sehingga leher menyambung dagu ke
kerah baju. Leher ikut berputar bersama kepala (`headTilt`) karena berada di
dalam transform grup kepala. Tidak ada file engine lain yang diubah.

## Verifikasi
Demo dirender ulang penuh (31,0 detik, 1080×1920, 30 fps) dan dua frame dicek
langsung (anak laki-laki duduk f100, anak perempuan f520): leher sekarang
menyambung dagu ke badan pada keduanya; kepala tidak lagi melayang.
Catatan render: `fallback/render_segments.mjs` melewatkan segmen yang file
outputnya sudah ada — render pertama sesudah perbaikan memakai video lama
(identik byte-nya); render ulang dilakukan setelah menghapus `out/actions/seg_*.mp4`.
