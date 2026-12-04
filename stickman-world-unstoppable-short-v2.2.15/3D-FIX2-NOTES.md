# 3D-FIX2-NOTES.md — v1.10.2: bentuk 3D padat & halus (tanpa garis)

Perintah Ade, 27 Nov 2026 ~21:27 WIB (setelah menonton demo v1.10.1):
video contoh SUDAH berbentuk — tidak kelihatan garisnya sama sekali; muka,
tangan, badan, baju, hewan, benda, awan, gunung semuanya berbentuk padat.
Skill kita masih berupa garis: garis facet/edge masih kelihatan di permukaan
lengkung, paling jelas di kepala saat close-up orbit. Target: permukaan
lengkung mulus tanpa garis konstruksi/facet, shading lembut, outline hanya
garis siluet tipis yang lembut, warna datar dengan bayangan halus.

Video contoh yang dipakai: Rian pos ronda
(`~/workspace/user/media_library/video/43/4324a9...mp4`, 92,1 dtk) — kulit
wajah mulus tanpa facet, rambut gumpalan halus, baju datar tanpa garis jahit
konstruksi, awan/gunung/pohon/batu bentuk padat dengan shading lembut.

## Yang diperbaiki (urut penemuan, semua diukur — bukan ditebak)

### 1. Shading halus per-vertex, bukan per-face — `engine/mesh3d.js` drawMesh
v1.10.1 masih memakai shading datar per-face: satu warna per quad = kepala
terbaca seperti bola dunia (papan catur coklat), dan pita toon 3-band memotong
garis diagonal keras di wajah. Sekarang:
- **Smooth normals per-vertex**: tiap vertex merata-rata normal dari face
  tetangga yang terlihat, hanya melewati edge yang lebih lembut dari
  ambang crease 75° (`vmap` keyed `keyOf` toFixed(5), `creaseCos`).
  Bola jadi mulus; box/frustum/gunung tetap tajam.
- **Gradien per-face sepanjang satu arah cahaya global D**
  (`fallback/r3d.mjs`: `D = normalize([dot(L,r), -dot(L,u)])`): tiap face
  digradasi dari vertex tergelap ke paling terang SEPANJANG D yang sama
  untuk seluruh mesh. Percobaan gradien per-face (sumbu tiap face sendiri)
  GAGAL — pixel row menunjukkan sawtooth (terang naik 163→185 lalu jatuh
  ke 167 di batas face); gradien global-D membuat row monoton halus.
- **Tessellation naik** (masih dalam batas aman — lihat butir 3):
  kepala `[10,7]` → `[24,16]` (`engine/char3d.js` baris 240), kubah rambut
  `[12,6]` → `[20,12]`, afro `[12,8]` → `[20,12]`, hijab `[14,7]` →
  `[20,12]`, leher cyl `[10]` → `[20]`, bahu/tangan `[8,6]` → `[12,10]`,
  blush `[8,6]` → `[12,8]`, topi jerami `[12,5]` → `[16,8]`;
  `engine/props3d.js`: awan `[10,7]` → `[16,10]`, tajuk pohon `[10,7]` →
  `[20,12]`, batu `[12,8]` → `[16,10]`, badan biji `[12,9]` → `[20,12]`.

### 2. Winding terbalik sejak v1.10 — BUG BESAR (`engine/mesh3d.js`)
Bukti ukur: normal face atas bola mengarah ke BAWAH (-Y); shadeK-nya 0,68
(gelap) di puncak bola, padahal normal luar geometris memberi 1,08
(terang) — render TERBALIK (atas gelap, bawah terang). Cek dot product
normal face vs arah luar geometris: **bola -1,00 semua face, frustum
-1,00/-0,98, wedge -0,71 & -0,95, box +1,00, cyl +1,00, disc benar**.
`drawMesh` me-cull face DEPAN dan menggambar face BELAKANG dengan normal
ke dalam — semua bola/frustum ter-render inside-out dengan shading
terbalik. Perbaikan: urutan vertex dibalik — bola quad `[a,b,c,d]` →
`[a,d,c,b]`, segitiga atas `[a,c,d]` → `[a,d,c]`, bawah `[a,b,c]` →
`[a,c,b]`; frustum ke-6 face dibalik; wedge 2 lereng + 2 segitiga ujung
dibalik (alas sudah benar). Verifikasi ulang: bola 1,00, frustum
0,98–1,00, wedge 0,71–1,00. Setelah ini pixel row puncak bola 251
(paling terang, benar) → bawah 158 (paling gelap), ramp monoton halus.

### 3. shadeK tanpa plateau — `fallback/r3d.mjs` baris 34–47
`View.shadeK` lama dua smoothstep punya PLATEAU DATAR (k = 0,88 untuk
0,25<d<0,45; k = 1,08 untuk d>0,7) — tepi plateau memotong pita diagonal
di permukaan lengkung, mengikuti batas quad seperti tangga. Sekarang satu
kurva tanh: `0.88 + 0.20 * Math.tanh(d * 2.0)`, rentang sama 0,68–1,08,
tanpa daerah datar. Pita diagonal hilang; row test-sphere monoton halus
(247→…→176, langkah 1 level).
**Tessellation lebih tinggi DITOLAK**: `[32,24]` dan `[48,32]` menimbulkan
lesung gelap dekat siluet (247→229→248) dan tidak menghilangkan grid —
k field curam dekat siluet + normal yang lebih tajam. `[24,16]` tidak
berlesung. Jangan naikkan di atas `[24,16]` untuk kepala.

### 4. Seam stroke: celah antialiasing antar face — `engine/mesh3d.js`
Pixel sampling kubah rambut: garis terang 1 px (~25% langit di atas
coklat gelap, mis. (75,75,73) vs dasar (45,28,19)) — canvas
meng-antialias tiap tepi poligon sendiri-sendiri, sehingga sehelai
background tampak di antara face yang berdampingan. Perbaikan: setiap
face di-stroke dengan warna fill-nya sendiri (1 px, di tengah tepi)
lewat helper `solid(col, seam)` dan di dalam fill gradien. Terverifikasi
di kubah rambut: spike abu-abu terang di kolom pixel HILANG, kubah jadi
lengkung gelap padat.
**Dimatikan untuk face translusen (alpha < 1)**: stroke yang tumpang
tindih menggandakan opasitas di tiap tepi dan menggambar grid gelap di
blush (ketemu di close-up f700). Blush juga diset `shade: false`
(`engine/char3d.js` baris 44) — tanda makeup lembut, bukan benda padat;
kini elips pink padat bersih tanpa grid.

### 5. Warna fallback = rata-rata shade smooth-normal
Fallback solid (rentang k < 0,01, rentang u < 2 px, stops < 2) dulu memakai
shade normal-face `v.shade(col, it.n)` — dekat siluet, normal face bisa
menunjuk jauh dari smooth normal dan satu face jadi jauh lebih gelap dari
tetangganya. Sekarang memakai `mulC(col, kAvg)` (rata-rata shadeK dari
smooth normal vertex).

### 6. Celah tan di rambut — sort painter's membalik kubah & kulit (ketemu saat verifikasi demo penuh, 27 Nov ~23:00 WIB)
Setelah render penuh pertama v1.10.2, zoom close-up f700 masih menunjukkan
2 garis vertikal tan tipis (1–7 px, x≈610 & 680) di dalam massa rambut
hitam. Diagnosis bertahap dengan test isolasi `hair_test.mjs` (kepala f700
di background MAGENTA, 3 varian — TIDAK ikut paket, dihapus sebelum
pengemasan):
- Rambut saja (tanpa kulit): TIDAK ada garis magenta di dalam kubah →
  BUKAN celah antar-quad; seam stroke bekerja.
- Urutan paksa (kulit dulu, rambut terakhir): garis tan HILANG SEMUA.
- Penyebab: kubah rambut hanya 0,015 di luar bola kulit; sort painter's
  berdasarkan depth centroid kadang menaruh face kulit DI ATAS face kubah
  di dekat seam (centroid quad lengkung duduk ~0,002 di dalam permukaan),
  sehingga kulit menimpa rambut sepanjang seam.
- Perbaikan: `Mesh.add` kini menyimpan `bias` per-face
  (`engine/mesh3d.js` baris 44); sort drawMesh memakai
  `depth + (f.bias || 0)` (baris ~199). Kubah rambut + afro + kubah topi
  (cap, beanie, hardhat) + hijab — semuanya shell tipis 0,02–0,025 di luar
  kulit — diberi `bias: -0.02` (`engine/char3d.js` baris 85–86, 107–108,
  112, 116). Bias jauh lebih kecil dari jarak nyata ke objek tetangga
  (bibir topi ~0,1 di depan rambut, panel belakang ~0,06 di belakangnya),
  jadi tidak ada urutan lain yang terbalik. Wajah lain (mata, alis, mulut,
  blush) tetap di atas rambut karena centroid-nya memang lebih dekat.
- Verifikasi: render normal (bukan paksa) sesudah perbaikan — garis tan
  HILANG di pixel sampling (y=850/950: 0 run di dalam rambut) dan di cek
  visual; f150/f450/f850 di-render ulang sebagai regresi, tidak ada
  perubahan yang merugikan.

## Sebelum / sesudah per beat (demo `example/3d_demo/3d_demo.mp4`, 31,0 dtk)
- **Sawah (f150)**: gunung piramida dua-nada bersih + topi salju, tanpa
  grid; awan putih mulus; tajuk pohon hijau padat (variasi facet sangat
  samar hanya saat di-zoom); kepala petani mulus, topi jerami mulus;
  kucing sedikit faceted (desain low-poly hewan); padi/bunga/biji halus.
- **Kelas (f450)**: ketiga wajah murid+guru mulus tanpa kotak facet;
  rambut hitam padat tanpa celah; semua murid masuk frame penuh.
- **Orbit close-up (f700)** — shot kunci yang gagal di v1.10.1:
  wajah gradien halus TANPA papan catur & TANPA pita toon diagonal;
  rambut hitam padat tanpa celah tan (sesudah perbaikan butir 6); blush
  elips pink lembut padat; mata/alis/mulut padat; telinga padat.
- **Diorama (f850)**: biji kuning mulus (grid sangat samar); batu
  faceted tidak beraturan (sengaja, `rockify`); blok tanah bersih.

## Keterbatasan yang tersisa (jujur)
- Di sudut orbit 45°, kubah rambut menutupi setengah kanan kepala dengan
  tepi hairline vertikal + horizontal yang keras — benar secara geometri
  (kubah terbuka hanya di depan ph -45°..+45°) dan tadinya tersembunyi
  oleh bug inside-out; kini terbaca sebagai hairline, tapi tepinya
  lurus/kaku dibanding rambut video contoh yang bergerigi lembut.
- Telinga menembus kubah rambut (bola telinga r=0,04 di x=±0,27 →
  tepi luar 0,31 > kubah 0,295) — terlihat sebagai bercak tan kecil di
  sisi rambut saat orbit. Itu telinga sungguhan, bukan cacat shading,
  tapi tampak sedikit mengambang di atas rambut.
- Leher silinder masih menunjukkan banding vertikal samar (tiap quad
  silinder gradiennya sedikit berbeda) — terlihat saat di-zoom, nyaris
  tak terlihat pada ukuran normal.
- Tajuk pohon: variasi kotak samar masih terbaca pada crop zoom;
  tidak terlihat pada ukuran tayang normal.
- Batu diorama tetap faceted (by design); wajah biji di diorama
  setengah tertutup tepi rumput (staging, sudah ada sejak v1.10.1);
  staging kursi di depan meja; demo tanpa audio.
- Render penuh final 10m30 dtk (render pra-bias 8m42 dtk; sebelumnya ~4 menit):
  seam stroke menggandakan kerja gambar per-face + tessellation naik.
  Demo final `example/3d_demo/3d_demo.mp4`: 31,0 dtk, 1080×1920, 30 fps,
  6.070.759 byte. `actioncheck` bersih ("no snapping").

## Cara verifikasi ulang
- Test cepat (BUKAN bagian paket — hapus sebelum mengemas):
  `node fix2_test.mjs` (frame 150/700/850 dari story),
  `node ink_test.mjs` (bola polos ber-ink vs tanpa ink),
  `node hair_test.mjs` (kepala f700 di magenta: utuh / tanpa rambut /
  rambut saja / urutan paksa).
- Render penuh: hapus dulu `out/3d_demo/seg_*.mp4` + `silent.mp4`
  (renderer MELEWATKAN segmen yang outputnya sudah ada!), lalu
  `node fallback/render_segments.mjs example/3d_demo/story.mjs out/3d_demo --blur 2`,
  salin `out/3d_demo/silent.mp4` → `example/3d_demo/3d_demo.mp4`.
- `node tools/actioncheck.mjs example/3d_demo/story.mjs` harus bersih.

## File yang berubah (v1.10.1 → v1.10.2)
- `fallback/r3d.mjs`: `View.shadeK` tanh; `View.shade` memanggilnya.
- `engine/mesh3d.js`: winding bola/frustum/wedge dibalik; smooth
  normals + gradien global-D; seam stroke; fallback kAvg; sort bias.
- `engine/char3d.js`: tessellation naik (kepala, rambut, hijab, leher,
  bahu/tangan, blush, topi); blush `shade: false`; bias -0,02 pada
  shell rambut/topi/hijab.
- `engine/props3d.js`: tessellation naik (awan, tajuk, batu, biji).
- `3D-FIX2-NOTES.md` (file ini). SKILL.md: ditambah bagian aturan
  shading/ink 3D di akhir (tanpa mengubah teks lama).
