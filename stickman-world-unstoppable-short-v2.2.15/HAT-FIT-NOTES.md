# HAT-FIT-NOTES.md — Audit & Perbaikan Item Kepala (v2.2)

**Perintah Ade, 29 Nov 2026 07:18 WIB:** kalau karakter memakai sesuatu
seperti topi, topinya **HARUS kena/menempel ke kepala, tidak boleh mengambang**.
Termasuk cacat lama: topi polisi "mengambang" di demo kamera (tercatat di
v2.1 / CAMERA-NOTES.md).

**Aturan rilis (WAJIB):** item yang dipakai harus kontak dengan kepala —
cek dari depan **DAN** samping sebelum rilis. Satu tampang saja tidak cukup:
celah yang tersembunyi dari depan sering terlihat dari samping (dan
sebaliknya). Juga cek: item tidak menutupi alis/mata secara salah, dan
detail kecil (kancing, pita, bintang, tassel) harus terlihat, bukan
terkubur di dalam mesh lain.

**Geometri acuan (head-local, origin = pusat kepala):** kulit ellipsoid
rx 0,28 / ry 0,27 / rz 0,28 (adult, `headR` 0,28); dome rambut r 0,295
berpusat di 0; garis rambut ~y 0,156; alis y 0,12. Rambut: dome bias
−0,02, strand bias −0,03. Sort painter: kunci = centroid depth + bias,
digambar jauh→dekat, bias negatif = digambar belakangan (seolah lebih
dekat). **Pelajaran terpenting audit ini:** face yang TINGGI (kerucut
0,55) punya centroid jauh dari tepinya, jadi bisa kalah sort dari rambut
yang secara geometri berada DI DALAMNYA — geometri benar belum tentu
tampak benar; bias dan/atau pemecahan face kadang diperlukan.

**Lokasi kode:** `engine/char3d.js` → `hat3D` (~baris 880–920);
`engine/chars.js` → `chHat` 2D (~baris 276). Semua perbaikan di bawah ini
hanya di engine (posisi/skala/geometri topi). GRADE tidak diubah, karakter
lain tidak diubah, demo lain tidak diubah.

## Tabel audit

| Item | Sebelum | Sesudah (v2.2) |
|---|---|---|
| `cap` 3D (topi polisi) | MENGAMBANG — kubah r 0,30 di y 0,14; tepi 0,075 dari rambut / 0,107 dari kulit botak; langit terlihat di bawah kubah; puncak 0,44 | Kubah ketat r 0,315 (th 50°, bias −0,04, seg [16,8]), tepi y 0,196 x 0,241 (0,024 dari rambut); brim naik 0,17/0,20; kancing y 0,32. Depan+samping: menempel, tanpa celah langit, alis terlihat |
| `hardhat` 3D | MENGAMBANG — kubah sama seperti cap + celah di mana tepi kubah menggantung 0,015 di luar tepi atas brim (r 0,28) | Kubah ketat sama seperti cap; tepi x 0,241 kini DI DALAM radius brim; ridge y 0,285. Duduk di brim, tanpa celah |
| `beanie` 3D | Kontak via cuff; celah 0,007 antara kubah dan cuff | Cuff naik y 0,18 (atas 0,215 menutup tepi kubah 0,212). Sambungan bersih |
| `crown` 3D | Kerucut duri mengambang 0,01 di atas band (y 0,36 vs band 0,35) | Duri turun y 0,40 (alas 0,34, terkubur 0,01 ke puncak band). Kelima duri duduk di band |
| `wizard` 3D | Rambut menembus kerucut (alas kerucut r 0,26 < bola rambut); bintang emas terkubur di dalam kerucut — tidak terlihat | Kerucut r 0,32, brim 0,38/0,32, bintang z 0,16 (terlihat). Lalu: kerucut dipecah jadi frustum + kerucut (bias −0,04, caps:false) karena centroid face tinggi kalah sort dari rambut — pita rambut sempat tampak menembus lereng bawah. Kini kerucut bersih, bintang terlihat, tanpa garis sambungan |
| `top` 3D | Pita merah (box 0,35×0,06×0,02 di z 0) seluruhnya DI DALAM silinder mahkota (r 0,17) — tidak terlihat | Pita → cincin r 0,18 di y 0,28 (bias −0,02), tepat di atas garis rambut, memeluk mahkota. Terlihat sebagai pita merah bersih (sempat terkubur di rambut di y 0,20, lalu sempat bergaris hitam dari ink facet mahkota — keduanya diperbaiki) |
| `grad` 3D | MENGAMBANG — papan (bawah y 0,325) melayang 0,03 di atas rambut (0,295), tanpa penyangga; tassel mulai 0,003 di luar tepi papan | DITAMBAH skullcap (sphere r 0,305, th 55°, bias −0,04) — puncak y 0,325 = bawah papan; tassel mulai di atas papan (0,19, 0,34, 0,09). Papan duduk di skullcap, tanpa celah |
| `headband` 3D | MENGAMBANG — torus R 0,285, tepi dalam 0,26, berjarak 0,012 dari rambut (0,248); langit terlihat di bawahnya | Torus R 0,27 (tepi dalam 0,245, tertanam 0,003 ke rambut) + bias −0,04 supaya strand rambut (bias −0,03) tidak menggambar di atas band. Band kini cincin merah utuh di atas rambut |
| `straw`, `peci`, `chef`, `cowboy`, `party` 3D | Kontak (brim/dasar menembus kepala) | Tidak diubah — still sesudah perbaikan byte-identik dengan sebelum |
| `hijab` 3D | Kontak (crown r 0,305 + drape + undercap, bagus) | Tidak diubah — byte-identik |
| `helmet` 3D | Sesuai desain (gelembung mengelilingi kepala, bawah mencapai bahu) — bukan cacat | Tidak diubah — byte-identik |
| `cap` 2D | Tombol emas mengambang ~20 px di atas puncak kubah | Tombol `cy−190` → `cy−160` (setengah terkubur di puncak kubah). Semua varian 2D lain kontak |

## Verifikasi (still, depan + samping)

- Skrip scratch `hat_stills_tmp.mjs` (BUKAN bagian paket — dihapus sebelum
  serah terima) merender close-up kepala 3D depan + samping + crop kepala
  2D untuk tiap topi: 47 PNG. Baseline di
  `~/workspace/stickman-skill-work/hat_audit_before/`, sesudah perbaikan di
  `~/workspace/stickman-skill-work/hat_audit_after/` (di luar direktori
  paket supaya tidak ikut terkemas).
- Polisi depan+samping: kubah rendah menempel, tanpa celah langit, alis
  terlihat, kancing di puncak. Dari depan brim terbaca sebagai pita visor
  emas lebar (geometri brim tidak diubah, hanya kubah yang mengecil).
- Semua topi yang diperbaiki dicek depan+samping sesudah perbaikan terakhir
  dan lolos. Topi yang tidak diubah dibuktikan byte-identik (sha256) antara
  still sebelum dan sesudah — tidak ada perubahan sampingan.

## Bug/error yang ketemu (jujur, aturan Ade)

1. **Strand bleed-through (ronde 1):** kubah ketat pertama (r 0,305,
   bias −0,02) hanya 0,005 di luar strand rambut (bias −0,03) — strand
   tergambar DI ATAS kubah sebagai goresan hitam. Diperbaiki: bias kubah
   −0,04 + r 0,315.
2. **Sisa 1 bintik hitam kecil (~5 px pada close-up ekstrem) per kubah
   cap/hardhat dekat puncak** — artefak sort centroid painter di tepi
   siluet. `seg [12,6] → [16,8]` menguranginya dari beberapa goresan
   menjadi 1 bintik. **Keputusan: STOP mengejar bintik ini** — menaikkan
   bias lebih jauh berisiko menimpa brim. Didokumentasikan sebagai
   kekurangan yang tersisa.
3. **Wizard: rambut menembus kerucut meski geometri sudah benar**
   (kerucut r 0,32 membersihkan rambut di semua ketinggian). Penyebab:
   sort centroid painter — face kerucut 0,55 tinggi punya centroid di
   tengah, jauh di belakang quad rambut di alas. Diperbaiki dengan
   memecah kerucut jadi frustum + kerucut (kemiringan sama, sambungan
   tak terlihat) + `caps:false` (dua cakram internal di sambungan
   sempat menggambar garis cincin tipis di kerucut).
4. **Top: pita cincin pertama (y 0,20) terkubur di rambut** (rambut
   radial 0,217 > cincin 0,175 di ketinggian itu) — pindah ke y 0,28.
   Lalu **garis hitam vertikal di pita** — ink facet mahkota menggambar
   di atas cincin tipis; diperbaiki dengan bias cincin −0,02 (bukan
   dengan memperlebar cincin; r 0,175 → 0,18 saja tidak cukup).
5. **Headband: strand rambut menggambar di atas band** setelah torus
   dirapatkan — diperbaiki dengan bias torus −0,04.
6. **Skrip still (bug skrip, sudah diperbaiki):** memutar mesh yaw 90° +
   kamera di +X menghasilkan tampang depan lagi; tampang samping yang
   benar = mesh TIDAK diputar, kamera dipindah ke `[1.5, 1.46, 0]`.
7. **`/tmp` dibersihkan runtime** di tengah pekerjaan — direktori bukti
   dipindah ke `~/workspace/stickman-skill-work/hat_audit_*/`.

## Yang masih kurang / catatan

- 1 bintik hitam kecil per kubah cap/hardhat (butir 2 di atas).
- Pada `straw`/`cowboy`/`chef` yang dikombinasikan dengan rambut (bukan
  kostum aslinya — petani/koki tidak punya rambut), ujung strand rambut
  menembus dekat dasar kubah kecil (interaksi bias strand −0,03). Hanya
  muncul di kostum acak, bukan di kostum asli.
- Demo kamera di-render ulang untuk v2.2 (mesh topi polisi berubah):
  `~/workspace/your_files/demo-camera-v2.2-final.mp4` — lihat
  CAMERA-NOTES.md untuk QA-nya.
