# Perbaikan visual demo 3D — v1.10.1

Paket v1.10.1 memperbaiki 7 cacat visual demo 3D yang ditemukan Ade
setelah menonton demo v1.10 (27 Nov 2026, "Perbaiki dulu lihat jadi gini"),
plus 1 bug tambahan yang ketahuan saat verifikasi sheet (muka jam dan
kawah bulan tidak pernah tergambar sejak v1.10).

Demo baru: `example/3d_demo/3d_demo.mp4` — 31,0 detik, 1080×1920, 30 fps,
7.407.336 byte. `actioncheck` bersih ("no snapping in any action
timeline"). Semua frame di bawah dicek visual dari render baru.

## 1. Garis wireframe di mana-mana (akar masalah)

**Sebelum:** `drawMesh`/`View.poly` menggambar SETIAP sisi face mesh
sebagai garis gelap — kepala, awan, tajuk pohon, batu, dan biji terlihat
seperti bola kawat.

**Perbaikan — `engine/mesh3d.js` (baris 136–190, `drawMesh` ditulis ulang):**
ink digambar HANYA pada edge yang memenuhi salah satu syarat:

- silhouette edge — sisi yang berbatasan dengan face yang ter-cull
  (tetangga tidak terlihat kamera), atau
- crease keras — sudut dihedral antar face > **75°** (cos 0,259;
  `o.crease` menimpa nilai default).

Cara kerja: edge map berindeks ujung terkuantisasi; normal tiap face
yang menghadap kamera + visibilitas tetangga dihitung dulu; fill
digambar dengan `{ink: false}`; ink digambar per-face tepat setelah
fill-nya (urutan painter, jadi fill yang lebih dekat menutupi ink yang
lebih jauh) lewat `v.line(g, a, b, lw, col)`; dilewati bila
`f.ink === false` atau `!(f.lw > 0)`. Opsi face baru `shade`
(`Mesh.add` menyimpan `shade: o.shade !== false`; `drawMesh` memakai
warna datar bila `shade === false`) — dipakai awan.

**Sesudah (verifikasi smoke test + frame demo):** kepala petani dan
murid halus tanpa jaring; awan, pohon, gunung, dan batu bersih dari grid.

## 2. Awan — gumpalan putih lembut

**Sebelum:** bola-bola awan abu-abu bergaris grid.

**Perbaikan — `engine/props3d.js` baris 128–134 (`P.cloud`):** kelima bola
awan sekarang `{shade: false}` (putih datar; toon band sebelumnya
membuat face bawah jadi abu-abu). Bentuk gumpalan datang dari siluet
bola-bola yang tumpang tindih, bukan dari garis.

**Sesudah (frame f150):** awan putih lembut, tanpa garis sama sekali.

## 3. Gunung — lereng terbaca 3D, topi salju duduk di puncak

**Sebelum:** segitiga datar abu-biru satu warna; topi salju melayang /
tersembunyi.

**Perbaikan — `engine/props3d.js` baris 140–153 (`pyr` + `P.mountain`
ditulis ulang):** helper baru `pyr(m, cx, cy, cz, r, h, cols)` membangun
piramida segiempat eksplisit dengan warna per sisi: lereng depan-kiri
`shade(c, 1.25)`, depan-kanan `shade(c, 0.72)`, belakang `0.6` / `0.55`.
Topi salju adalah piramida putih dengan kemiringan yang sama dengan
puncak (besar r 0,175 h 0,30 cy 1,80; kecil r 0,155 h 0,24 cy 1,32).

**Sesudah (frame f150):** lereng kiri terang biru-abu, lereng kanan
gelap — gunung terbaca 3D; topi salju putih duduk di puncak.
Catatan jujur: dasar topi salju sedikit lebih lebar (~0,03) dari puncak
di bawahnya, jadi ujungnya menonjol tipis — disengaja supaya topi tidak
tenggelam, terbaca sebagai salju.

## 4. Close-up orbit murid perempuan

**Sebelum:** mulut terbuka jadi lubang oval merah besar saat profil;
rambut jadi gumpalan hitam raksasa; fitur wajah bergeser aneh.

**Perbaikan — `engine/char3d.js`:**

- Mulut terbuka lebih kecil/datar (baris 46–51): bola mulut
  `r [mw*0.9, 0.018+o*0.028, 0.010]`, z 0,235; lidah
  `r [mw*0.45, 0.012, 0.008]`, z 0,242.
- Alis z 0,255 → 0,235 (baris 35–39) — duduk di permukaan kepala
  (~0,228 di posisi alis), bukan melayang.
- Kuncir dua (pigtails) lebih tipis/pendek (baris 88): r 0,06 → 0,045,
  joint 0,06 → 0,05, ujung [±0,30, -0,10, -0,32].
- Kuncir kuda (ponytail) lebih tipis (baris 87): r 0,07 → 0,055,
  ujung [0,14, -0,22, -0,40].
- Rambut panjang/bob lebih kecil (baris ~95): frustum 0,46/0,50 lebar,
  dalam 0,10/0,08, bawah panjang -0,55 → -0,45.

**Sesudah (frame f700, orbit ~44°):** senyum tertawa kecil berupa busur
gelap, bukan lubang merah; kuncir jadi sanggul kecil di sisi kepala;
mata dan alis stabil saat profil.

## 5. Framing kelas

**Sebelum:** kedua murid samping terpotong setengah di tepi frame.

**Perbaikan — `example/3d_demo/story.mjs`:** posisi awal murid
[-1,3 / 1,0] → [-0,85 / 0,85] (baris 55, 60); meja + kursi
x ±1,0 → ±0,85 (baris 138–139); kamera kelas z 6,0 → 6,5 (baris 22).

**Sesudah (frame f450):** kedua murid masuk frame penuh di belakang
meja masing-masing; guru di tengah depan papan tulis.

## 6. Batu diorama — seperti batu, bukan piring UFO

**Sebelum:** ellipsoid abu-abu berkawat terbaca seperti piring logam.

**Perbaikan — `engine/props3d.js`:** helper baru `jhash`/`rockify(m, amt)`
(baris 172–173) — jitter deterministik per-vertex (posisi yang sama →
offset yang sama, jadi vertex bersama tetap rapat/watertight).
`P.rock` warna `#8a8f98` → `#7d6a52` coklat + rockify 0,04
(baris 174–175); batu `soilBlock3d` coklat (`#7d6a52` / `#8a7a5e`) +
rockify 0,03 (baris 530); batu `P.rockCrack` coklat + rockify 0,025
(baris 377–378).

**Sesudah (frame f850):** batu coklat, bentuk tak beraturan, tanpa grid;
retakan di batu kanan terbaca.

## 7. Topi petani — duduk di kepala

**Sebelum:** cakram datar berkawat melayang di atas kepala.

**Perbaikan — `engine/char3d.js` baris 92–113 (`hat3D`):** semua tepi
topi (brim) diubah dari disc datar menjadi frustum dangkal yang miring
ke bawah ke arah luar: straw `cyl(0, 0.17, 0, 0.35, 0.22, 0.06)`,
hardhat `cyl(0, 0.13, 0, 0.36, 0.28, 0.05)`, top
`cyl(0, 0.14, 0, 0.32, 0.20, 0.05)`, wizard
`cyl(0, 0.14, 0, 0.34, 0.24, 0.05)`, cowboy
`cyl(0, 0.14, 0, 0.38, 0.24, 0.05)` — semua `seg [16]`.

**Sesudah (frame f150):** topi jerami duduk di kepala petani, tepinya
miring ke bawah seperti topi sungguhan; hal yang sama terverifikasi di
char sheet untuk semua topi (koki, polisi, tukang, penyihir, ratu,
turis, pemadam, detektif, bajak laut, pakKantor).

## 8. Bug tambahan: muka jam & kawah bulan tidak pernah tergambar

Ditemukan saat verifikasi sekunder (render ulang prop sheet dengan ink
baru — lihat bawah): muka jam krem dan ketiga kawah bulan HILANG dari
sheet. Akar masalah: `Mesh.disc` bidang `xy` (`engine/mesh3d.js`
baris 122–128) memakai winding `+sin(a)` yang menghasilkan normal -Z
(menghadap menjauhi kamera) — disc ter-cull oleh backface-culling dan
tidak pernah dirender sejak v1.10. Sheet v1.10 tidak dirender ulang
setelah protrusion pass, jadi bug ini tidak ketahuan.

**Perbaikan:** winding bidang `xy` dibalik menjadi `-sin(a)` (normal
+Z). Bidang `xz` tidak diubah (normal +Y, sudah benar — dipakai
permukaan kopi di mug dan alas jamur). Pemakai `xy` hanya muka jam dan
kawah bulan, keduanya memang harus menghadap kamera.

**Sesudah (prop sheet baru):** jam menunjukkan muka krem + bingkai emas
+ jarum + titik merah + kaki; bulan menunjukkan 3 kawah abu-abu.
Perbaikan ini tidak mengubah demo (demo tidak memakai jam/bulan), jadi
demo tidak perlu dirender ulang untuk bug ini.

## Verifikasi sekunder: sheet karakter & prop

- `node tools/char3dsheet.mjs` — 24 kostum depan/belakang + pose +
  close-up wajah: semua kepala halus, topi duduk, tidak ada wireframe.
- `node tools/prop3dsheet.mjs` — 74 prop + diorama: protrusi
  terverifikasi — papan tulis (baki kapur + penghapus + kapur terlihat),
  poster (pita biru + 4 pin merah + matahari kuning), laptop (layar +
  alas + keyboard), TV (layar + kaki), phone/tablet (layar), jam dan
  bulan (setelah perbaikan §8).

## Keterbatasan yang tersisa (belum diperbaiki)

- **Belah shading toon di wajah close-up:** pada orbit f700, wajah
  murid terbagi dua tone (terang atas, gelap bawah-kiri) dengan batas
  diagonal yang cukup terlihat. Ini gaya toon 3-band yang sudah ada
  sejak v1.10, bukan garis wireframe — tapi di close-up batasnya
  menonjol. Perlu pertimbangan apakah band shading dihaluskan untuk
  close-up di paket berikutnya.
- **Kuncir jauh mengintip:** saat orbit, ujung kuncir sisi jauh
  menonjol sedikit melewati siluet kepala dan terbaca sebagai batang
  hitam vertikal di tepi wajah (f700). Geometrinya benar (kuncir di
  belakang kepala), tapi secara visual agak aneh.
- **Kursi di depan meja (staging kelas):** kursi berada di sisi kamera
  dari meja sementara murid berdiri di belakang meja — terbaca seperti
  murid berdiri di belakang meja dengan kursi kosong di depannya. Ini
  staging v1.10, bukan salah satu dari 7 cacat; belum diubah.
- **Biji di diorama:** wajah biji setengah tertutup tepi rumput dari
  sudut kamera bawah (f850) — geometrinya konsisten (biji menggantung
  tepat di bawah rumput), tapi wajahnya kurang penuh terlihat.
- **Topi salju:** dasarnya sedikit lebih lebar dari puncak (lihat §3).
- **Yang tidak berubah dari v1.10:** demo tanpa audio; teks papan tulis
  tetap kartu screen-space (papan 3D kosong); jalur web three.js belum
  dikonversi/diuji; torso samping tipis saat profil.

## File yang berubah (v1.10 → v1.10.1)

- `engine/mesh3d.js` — `drawMesh` ditulis ulang (ink siluet/crease),
  opsi face `shade`, winding `disc` bidang `xy`.
- `engine/char3d.js` — mulut, alis, kuncir, rambut, semua brim topi.
- `engine/props3d.js` — `P.cloud` (flat), `pyr` + `P.mountain`,
  `jhash`/`rockify`, warna + jitter batu.
- `example/3d_demo/story.mjs` — framing kelas (posisi murid/meja,
  kamera z 6,5).
- `example/3d_demo/3d_demo.mp4` — render baru (7.407.336 byte).
- `example/char3d_demo/*.png`, `example/prop3d_demo/*.png` —
  sheet dirender ulang dengan ink baru.
- `SKILL.md` — bagian baru "3D ink rule (v1.10.1)" di akhir
  (append saja, teks lama tidak diubah).
- `3D-FIX-NOTES.md` — file ini.
- Tidak disentuh: `example/camera_shots_demo/story.mjs` (tugas kamera
  yang dijeda) dan semua paket lama v1–v1.10.
