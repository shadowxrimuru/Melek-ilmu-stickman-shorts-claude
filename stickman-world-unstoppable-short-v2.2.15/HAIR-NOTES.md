# Hair & Hairline (v1.12) — Rambut & Motif Baju

Paket v1.12. Perintah Ade 28 Nov 2026 04:12 WIB: "rambut nya lebih bagus
jangan sampai bagian atas dahi kosong". Perluasan Ade 04:23 WIB: rambut
dibuat BANYAK gaya zaman sekarang; motif baju jangan polos satu warna —
kasih warna lain, garis, atau nama/tulisan seperti baju pada umumnya; setelah
ini lanjut ke kamera.

## 1. Masalah awal (dicek dari kode + render baseline)

- `hair3D` memakai `dome()` = sphere parsial th 0..~100°, ph 45°..315° —
  bagian DEPAN kepala (celah ph 315°..45°) terbuka tanpa rambut. Hanya
  `bangs` (kotak poni) dan `side` (bola depan) yang menutup depan. Untuk
  style lain, dahi atas terlihat kulit kosong dari atas kepala sampai alis.
- `hair-afro` (bug sejak v1.10): afro adalah sphere PENUH (r 0.36, tanpa
  th/ph) yang menelan seluruh kepala — wajah tertutup bola gelap.
- `hair-bangs` (bug): "poni" adalah KOTAK datar yang melayang di dahi seperti
  visor; dahi di bawahnya tetap kosong.
- `hair-mohawk` (bug): jambul adalah KOTAK hitam besar yang melayang di atas
  kepala; dahi kosong.
- `hat-beanie` (bug): dome beanie (y 0.08, th 111.6°) menutupi wajah sampai
  mulut — hanya mulut + dagu terlihat (seperti balaclava).
- `hat-cap` / `hat-hardhat`: dome (y 0.10, th 99°) menutupi alis; brim
  melayang sebagai trapesium datar.
- `hat-peci`: dahi kosong antara tepi peci (y 0.16) dan alis.
- `hat-hijab`: BAGUS — tidak perlu diperbaiki (crown cap menutup sampai di
  atas alis, undercap terlihat sebagai strip gelap, tidak ada celah kulit).

## 2. Perbaikan garis rambut — `fringe()` (engine/char3d.js, hair3D)

Patch sphere depan dengan radius & pusat SAMA dengan dome (r 0.295),
langkah th disamakan dengan grid lat dome (th1/12) — tepi samping patch
bertepatan persis dengan tepi depan dome, `keyOf` menggabungkan mereka
(tidak ada garis celah di pelipis). Hanya tepi BAWAH patch yang di-ink:
tepi itu ADALAH garis rambut.

Tinggi garis rambut (kepala r 0.27, y garis = 0.295·cos(thEdge)):
- thEdge 58° → y 0.156 — poni natural, tepat di atas alis (alis y 0.12).
- thEdge 67° → y 0.117 — poni rendah (dip tengah `bangs`, di antara alis).
- thEdge 48° → y 0.197 — garis rambut tinggi (elder, botak menipis tapi
  tetap tertutup; belahan tengah `curtain`).

Per style: `bangs` = fringe(58) + dip tengah fringe(67, th1, -18, 18,
0.298) — dip selebar x ±0.085 di garis rambut, alis (x ±0.105) TIDAK
tertutup. `elder` = fringe(48). Semua style lain = fringe(58). `side`
tetap memakai bola sapuan di atas fringe yang sama.

## 3. Perbaikan style lama

- `afro`: dibangun ulang sebagai patchwork sphere, pusat (0, 0.06, -0.04)
  dan radius 0.365 SAMA di semua patch — tepi bersama menyatu. Puff utama
  th [0,125°] ph [55,305] + band depan th [0, 7×(125/12)=72.9°] ph [-55,55]
  (garis rambut y ≈ 0.17), wajah terbuka.
- `mohawk`: kotak diganti fin prisma segitiga dari 4 `m.add()` (dua segitiga
  ±X, dua slope quad; winding dicek manual) + dome dipersempit ph [70,290]
  (sisi kepala botak, strip berdiri sendiri) + fringe sempit (±18°).
  Ronde 1-2 gagal: wedge baca sebagai topi pesta / sirip hiu.
- `hat-cap`: dome th [0, 0.44π] tepi y ≈ 0.196 (di atas alis), brim frustum
  di y 0.16, kancing bola di puncak. `hat-beanie`: dome th [0,82°] tepi y
  ≈ 0.212 + cuff cyl y 0.135..0.205 + pom-pom. `hat-hardhat`: dome th
  [0,0.44π] tepi y ≈ 0.192 + brim cyl dinaikkan ke y 0.17 (menyelip di
  bawah tepi dome — ronde 1 ada strip rambut gelap 0.02 di antara dome
  dan brim) + ridge box lebih rendah.

## 4. 10 style rambut modern baru (hair3D, semua pakai fringe)

| Style | Cara | Catatan visual |
|---|---|---|
| `undercut` | dome ph [60,300] + fringe ph [-60,60] + bola sapuan (0.10,0.24,0.14) | Massa atas tersapu ke kanan; celah 2-3px di pelipis (minor) |
| `pompadour` | dome + fringe + bola quiff (0,0.31,0.04) r [0.14,0.085,0.11] | Quiff besar; masih sedikit seperti beret (minor) |
| `twoblock` | dome + fringe + bola tutup (0,0.25,0.0) r [0.14,0.065,0.12] | Lapisan atas panjang, menyatu baik |
| `comma` | dome + fringe + bola keriting menempel permukaan fringe (0.11,0.19,0.20) r [0.042,0.03,0.015] + ekor (0.17,0.15,0.19) r [0.03,0.022,0.012] | Sapuan koma terbaca; ekor masih sedikit seperti bola (minor) |
| `wolfcut` | dome + fringe + 5 tuft di BAWAH tepi dome (±0.28,-0.12,-0.05) r 0.075 + belakang | Lapisan shaggy terlihat dari 3/4 & depan (sisi rahang) |
| `curtain` | dome + fringe kiri [-55,-3] + fringe kanan [3,55] + fringe tengah (48°, ph [-3,3]) | Belahan tengah tipis; garis rambut lebih tinggi di tengah |
| `buzz` | dome tipis r 0.292 th1 75 + fringe r 0.292 | Telinga terlihat di sisi; beda jelas dari 'short' |
| `crop` | dome + fringe + 5 bola pipih r [0.045,0.032,0.045] di atas | Tekstur crop terbaca (sedikit berbenjol, sesuai gaya) |
| `wavy` | drape lathe panjang + bola gelombang di sisi bawah | Gelombang terlihat dari samping/belakang |
| `topknot` | dome + fringe + bola sanggul (0,0.37,0.02) r 0.08 + ikat torus (0,0.32,0.02) r 0.055 tube 0.012 | Ikat merah menempel di pangkal sanggul |

Picker acak (`engine/chars.js` baris 349) ditambah 10 style baru + `bangs`
dan `elder` (style lama yang belum ada di picker).

Pelajaran iterasi (jujur): bola terpisah di depan dahi SELALU terbaca
sebagai bola menempel (comma ronde 1-3, crop ronde 1, wolfcut ronde 1-2
"bear ears", curtain ronde 1-3 "dua sanggul") — solusinya: tempelkan bola
PADA permukaan fringe/dome (rata, setengah terbenam) atau hapus bola dan
pakai fringe saja (curtain ronde 4, wolfcut ronde 3).

## 5. Motif baju (engine/char3d.js, torso3D)

Torso lathe v1.11 ADALAH pakaian — motif digambar di permukaan depannya.
Helper baru `surfZ(x, y)`: interpolasi profil lathe (rx, rz) di tinggi y,
kembalikan rz·sqrt(max(0,1-(x/rx)²)) + 0.006 — detail kecil menempel
lengkung torso, tidak melayang ~0.03 di tepi (kotak datar di fz() melayang
di x ±0.11).

`O.pattern` (baru, selain 'stripes' yang sudah ada):
- `vstripes` — 3 garis vertikal di x ±0.10/0, lebar 0.045, tinggi 0.36,
  di surfZ. (Sisi atas sedikit berlekuk di awal bahu — minor.)
- `colorblock` — pita dada lebar 0.40×0.13 warna kedua di fz(0.98).
- `dots` — 5 bola pipih di dada di surfZ (polkadot).
- `stars` — 3 salib plus (sparkle) di surfZ.

`O.print` (gambar dada di atas patch terang): patch putih 0.22×0.17×0.012
di (0, Y(0.94), fz(0.94)), gambar di atasnya di pz2 = fz + 0.012.
Print: `heart` (dua bola + segitiga ke bawah), `bolt` (dua segitiga
bertumpuk — HARUS `lw: 0`, kalau tidak garis tinta di sambungan membuat
keduanya terbaca sebagai dua segitiga terpisah), `smiley` (bola pipih +
dua mata + senyum busur torus), `num7` (batang atas + batang kanan),
`letterA` (dua batang miring rz ±18° + palang — tanda rz sempat terbalik,
terbaca "V"). Warna print `O.printColor` (default '#e84a4a'), patch
`O.printBg` (default '#ffffff').

Kotak datar di torso melengkung melayang ~0.03 di tepi — konsisten dengan
pendekatan skill yang sudah ada (T.vest dsb. sama); terbaca sebagai patch
jahitan.

## 6. Demo `example/hair_demo/` (31 detik, 930 frame)

- Beat A 0-259: baris 5 style modern (undercut, pompadour, twoblock,
  comma, wolfcut), medium shot, pan lambat.
- Beat B 260-519: baris 5 style modern (curtain, buzz, crop, wavy,
  topknot), medium shot, pan lambat.
- Beat C 520-719: orbit close-up pompadour — garis rambut dari depan →
  3/4 → profil → belakang → 3/4 → depan (satu putaran penuh).
- Beat D 720-929: baris 6 motif baju (stripes, colorblock, dots, heart,
  bolt, num7), medium shot, pan lambat.
- Render: `node fallback/render_segments.mjs example/hair_demo/story.mjs
  out/hair_demo --blur 2` → salin `out/hair_demo/silent.mp4` ke
  `example/hair_demo/hair_demo.mp4`.
- Perbaikan demo ronde 1: baris terlalu rapat (x ±1.0, z 5.5) → x ±1.2,
  z 7.0; orbit terlalu dekat (radius 1.8, headline box menutupi puncak
  kepala) → radius 2.2, look y 1.38; push-in beat D memotong karakter
  tepi → diganti pan; ransel pelajar (kotak oranye di punggung) mengganggu
  orbit → outfit tshirt polos tanpa aksesoris.

## 7. Verifikasi visual

- Semua 24 style rambut (14 lama + 10 baru) dicek close-up depan;
  style berisiko (pompadour, curtain, wolfcut, topknot, undercut, wavy)
  dicek juga 3/4 + profil. Dahi atas TERTUTUP di semua style kecuali
  `none` (botak — memang disengaja untuk karakter botak/topi).
- 15 topi dicek depan: cap, beanie, hardhat, hijab, straw, peci, wizard
  (dan mekanisme fringe yang sama untuk headband, chef, crown, cowboy,
  top, party, helmet, grad).
- 11 motif baju dicek tampilan depan full-body: stripes, vstripes,
  colorblock, dots, stars, print heart/bolt/smiley/num7/letterA.
- Frame demo dicek: f100 (baris A), f400 (baris B), f600 (orbit
  belakang), f800 (baris motif).

## 8. Sisa cacat (jujur)

- Pompadour masih sedikit seperti beret/topi dari depan (quiff besar,
  garis rak di tepi bawah bola).
- Comma: ekor keriting masih sedikit seperti bola kecil di pelipis.
- Curtain: belahan tengah masih berupa celah kulit tipis (bukan garis
  rambut) — terbaca sebagai belahan, tapi celahnya lurus dan kaku.
- Undercut: celah langit 2-3px di pelipis di garis rambut.
- Peci: lekuk kecil di tengah tepi bawah depan (sudah ada sejak sebelum
  v1.12 — minor).
- Telinga kadang menembus kubah rambut (bercak kecil saat orbit — sudah
  ada sejak v1.10.2).
- Demo tanpa audio (seperti semua demo sebelumnya).
- Garis rambut 'short' sangat lurus — sedikit seperti mangkuk (bowl-cut)
  dari depan.
