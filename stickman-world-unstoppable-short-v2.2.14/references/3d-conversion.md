# Konversi 2D → 3D (v1.10) — audit + rencana

Perintah Ade, 27 Nov 2026 20:22–20:25 WIB: fokus 3D dulu semuanya — karakter,
barang, dunia — 2D benar-benar diganti jadi 3D, baru setelah itu kamera dan
tugas lainnya. Oyen yang mengerjakan konversinya. Aturan lama "hanya menambah,
jangan mengubah" DICABUT khusus untuk tugas ini: bagian 2D boleh dan harus
diganti dengan padanan 3D-nya. Paket-paket lama (v1–v1.9) tetap utuh sebagai
riwayat; hasil konversi dikemas sebagai paket baru v1.10.

## 1. Audit — apa yang 2D, apa yang sudah 3D

### Yang sudah 3D (dipertahankan, dipakai sebagai fondasi)
- `fallback/r3d.mjs` — `View`: kamera perspektif (pos/look/fov/roll/shift),
  proyeksi, near-plane clipping, `poly`/`quad`/`box`/`line` dengan toon
  shading (`shade`) + ink, `sprite` (billboard), `glow`, `darkness`.
- `fallback/kit.mjs` — `Stage` (sortir kedalaman), `roomShell` (ruangan 3D:
  lantai/dinding/langit-langit/jendela), `table` (meja dari box 3D), tema
  `TH` (dusk/night/bright). Tanah sawah di story sudah berupa quad 3D.
- `engine/camera.js` — `Cam`/`camMove`/`tppCam`/`fppCam`/`povCam`: semua
  gerakan kamera sudah 3D dan tidak berubah.
- `engine/anim.js`, `engine/actions.js`, `engine/actor.js` — sistem pose
  (timeline, keyframe, walk cycle, idle) adalah ANGKA murni, tidak terikat
  2D: `tl.at(f)` mengembalikan `{pos, yaw, facing, pose, rot, ...}` dan
  `actorOpts` mengembalikan `{look, pose, face, ...}`. Sistem ini dipakai
  apa adanya oleh karakter 3D.
- `engine/genres.js`, `engine/hud.js`, `engine/motiongfx.js` — grade,
  HUD, dan motion graphics adalah OVERLAY ruang-layar (UI), bukan geometri
  dunia. Tetap 2D secara desain (seperti subtitle/teks pada video contoh);
  tidak dikonversi, tidak diubah.

### Yang 2D dan harus diganti
- `engine/chars.js` (`charFront`/`robotFront`) — karakter digambar sebagai
  kartu kanvas 2D 600×1000 (kepala bundar, torso, lengan/kaki garis) lalu
  ditempel sebagai billboard (`S.sprite(person(...))`). Diganti oleh
  `engine/char3d.js`: karakter yang SAMA (identitas, 24 kostum
  `CH_COSTUMES`, pose `CH_POSES`, wajah `CH_FACES`) dibangun sebagai mesh
  3D dari primitif (bola, kapsul, silinder, torus).
- `engine/illustrate.js` (`drawThing`, 74 kind) — semua prop digambar
  sebagai kartu 2D. Diganti oleh `engine/props3d.js`: `prop3D(kind, o)`
  membangun tiap kind sebagai rakitan mesh 3D. Termasuk 9 kind back-view
  (phone, tablet, laptop, tv, chair, sofa, signboard, car, book),
  furniture scene-dressing (desk, blackboard, poster, bookshelf, lamp,
  bench, fence, bed, plant), siklus biji (seed, sprout, riceYoung,
  riceGrown, riceRipe, sapling, paddyField), cross-section (seedChar,
  root, rockCrack, soilCut), dan sisanya (buah, hewan, benda kecil).
- `engine/bird.js` (`birdFront`) — burung kartu 2D. Diganti rakitan 3D
  sederhana di `props3d.js` (`bird`).
- `engine/crossSection.js` (`cutaway`) — latar potongan tanah ruang-layar.
  Diganti diorama 3D: blok tanah (`soilBlock3d`) dengan strata + kantong
  air + batu, kamera melihat ke dalamnya. `drawCard` (kartu teks di layar)
  tetap untuk kartu judul/UI.
- `engine/stickman.js` (`stickmanFront`) — pemeran lama (legacy, dipakai
  jalur web). Tidak dipakai jalur fallback; ditandai legacy di SKILL.md.
- Aturan SKILL.md baris 8 ("Never turn the main cast into 3D human
  models") DICABUT oleh perintah Ade. Header "2D Stickman × 3D World"
  menjadi "3D Stickman × 3D World".

### Yang TIDAK dikonversi dalam pass ini (jujur, lihat 3D-NOTES.md)
- Jalur web three.js (`engine/main.js`, `web/`, `toon.ts`): tidak bisa
  diuji di sini (tidak ada browser/GPU). Arsitekturnya tetap (kartu di
  dunia 3D); mesh `char3d`/`props3d` memetakan 1:1 ke primitif three.js
  (Box/Sphere/Cylinder/Torus) untuk migrasi nanti.
- Teks pada papan (tulisan di blackboard/poster): papan 3D polos; teks
  diegetik tetap lewat kartu teks ruang-layar (`drawText`).

## 2. Pemetaan 2D → 3D (aturan konversi)

Skala: kartu karakter 600×1000 px = 2,25 m → **1 unit desain = 0,00225 m**.
Kepala: pusat y = 1,435 m, r = 0,28 m. Bahu y = 1,071 m, x = ±0,175 m.
Lengan atas 0,207 m, lengan bawah 0,189 m. Pinggul y = 0,693 m, x = ±0,09 m.
Paha 0,31 m, betis 0,31 m, sepatu di y ≈ 0,07 m.

- **Lengan** (`armL`/`armR` `{sh, el}` derajat): `sh` = sudut dari arah
  bawah di bidang frontal (rotasi sumbu Z lokal, tanda mengikuti sisi),
  `el` = sudut absolut lengan bawah (`sh + el`). Saat karakter bergerak
  (`moving` 0..1 dari timeline), ayunan lengan berpindah ke bidang
  sagital (rotasi sumbu X) — lengan mengayun maju-mundur saat jalan,
  bukan menyamping.
- **Kaki** (`legL`/`legR` `{dx, lift}`): `dx` = ayunan maju-mundur
  (sepanjang arah hadap, sumbu Z lokal), `lift` = kaki terangkat. Lutut
  dihitung dengan two-bone IK di bidang yang memuat pinggul→kaki, lutut
  mengarah ke depan (+Z lokal). Duduk (`sit`): pinggul turun 0,24 m,
  kaki maju 0,25 m. Jongkok (`crouch`): pinggul turun 0,26 m.
- **Kepala**: yaw = `turn`×30° + `lookX`×25° (batas ±45°), pitch =
  `headNod`×1,5° + `lookY`×20° (batas ±25°), roll = `headTilt`. Wajah
  (mata, alis, mulut, blush, keringat, air mata, kacamata, kumis,
  jenggot) adalah mesh kecil anak dari grup kepala — ikut berputar.
- **Mata**: bola gelap pipih; `eyeOpen`/`blink` = skala Y; `happy` =
  busur torus (mata tertawa); `wide` = bola lebih besar. `eyeX`/`eyeY`
  = geser kecil.
- **Mulut**: busur torus (senyum `mouthCurve`>0, cemberut <0) atau elipsoid
  gelap saat `mouthOpen`>0,06 (+ lidah bila >0,4).
- **Rambut/topi**: tambalan bola (dome) dengan rentang sudut, kerucut,
  silinder, torus — per gaya di `chars.js` (short, side, bangs, spiky,
  curly, long, bob, ponytail, pigtails, afro, bun, mohawk, elder) dan
  topi (straw, cap, beanie, peci, hijab, hardhat, chef, top, crown,
  wizard, cowboy, headband, grad, party, helmet).
- **Kostum**: warna + jenis dari `CH_COSTUMES` yang sama. Lengan panjang
  = silinder lengan berwarna kostum; pendek = lengan atas saja; tanpa
  lengan = kulit. Celana panjang/pendek/capri = silinder kaki berwarna
  sebagian; rok/sarong/jubah/labcoat = frustum (kerucut terpancung).
- **Aksesori**: syal, dasi kupu, kalung, stetoskop, lencana, lanyard,
  toolbelt, jubah, ransel — rakitan kecil di posisi yang sama dengan 2D.
- **Robot**: kepala kotak + antena + badan kotak + lengan/kaki silinder.
- **Prop**: ukuran dunia nyata (meja 0,8 m, kursi 0,9 m, mobil 1,8 m
  panjang, pohon 2,5 m, ...). `prop3D(kind, o)` mengembalikan mesh lokal
  (asal di tengah tanah, +Y ke atas, +Z arah hadap bila relevan).
- **Tampak belakang**: otomatis — kamera di belakang melihat punggung
  (rambut belakang, ransel, punggung kursi, pelat mobil). Logika
  `view:'back'`/`heldView`/`thingV` tidak lagi dibutuhkan untuk model 3D.

## 3. Modul baru

- `engine/mesh3d.js` — matematika transform (matriks rotasi, limb
  antar dua titik, IK dua tulang), primitif (box, frustum, sphere/
  ellipsoid dengan rentang sudut, cylinder, cone, capsule, torus,
  wedge), `Mesh` (daftar face + normal + warna), `drawMesh` (culling
  muka-belakang, sortir pelukis, toon shade + ink via `View.poly`).
- `engine/char3d.js` — `char3D(opts)` dari `{look, pose, face}` yang
  sama dengan `charFront`; `char3DFromTimeline(tl, f, base)` memakai
  `tl.at(f)` + `actorOpts` (posisi, yaw, rot jatuh, moving).
- `engine/props3d.js` — `prop3D(kind, o)` untuk 74 kind ILL + `bird`,
  `soilBlock3d(o)` untuk diorama potongan tanah, `tree3d`/`house3d`/
  `mountain3d`/`cloud3d` untuk pemandangan luar.
- `fallback/kit.mjs` — `Stage.mesh(mesh, p, o)` (sortir kedalaman),
  `person3d(f, spec, state)`, `thing3d(kind, o)`. `person`/`thing`
  (2D) dipertahankan sebagai legacy, ditandai deprecated di SKILL.md.
- `tools/prop3dsheet.mjs` — lembar uji semua kind 3D (dua sudut).
- `tools/char3dsheet.mjs` — lembar uji 24 kostum (depan + belakang).

## 4. Demo bukti

`example/3d_demo/story.mjs` (31 detik, 930 frame): tiga beat dalam satu
video — (A) sawah: petani 3D berjalan + menabur, padi 3D tumbuh, pohon 3D;
(B) kelas: guru + dua pelajar 3D, furnitur 3D (meja, papan tulis, rak
buku, tanaman), lambaian + tunjuk; (C) close-up wajah 3D + orbit kamera.
`actioncheck` bersih, cek visual tiap beat.

## 5. Urutan kerja

1. `engine/mesh3d.js` (inti) → uji cepat satu kubus + satu bola.
2. `engine/char3d.js` → lembar kostum, cek visual.
3. `engine/props3d.js` → lembar prop, cek visual.
4. Wiring `fallback/kit.mjs` → demo 3D → render → cek visual →
   `actioncheck`.
5. SKILL.md (header, aturan baris 8, 4.4, bagian baru "3D conversion
   (v1.10)") + `3D-NOTES.md` + referensi `characters-3d.md`,
   `props-3d.md`.
6. Paket v1.10 + verifikasi ZIP + sha256 v1–v1.9.
