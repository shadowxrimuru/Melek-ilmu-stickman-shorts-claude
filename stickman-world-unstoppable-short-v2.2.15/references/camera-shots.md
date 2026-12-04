# Camera shots: bahasa film untuk skill karakter 2D di dunia 3D (v2)

Panduan framing — DI MANA kamera berdiri terhadap subjek — di atas
`engine/camera.js` (gerakan) dan `engine/shots.js` (preset framing, v1.10).
Satu shot = FRAMING (posisi kamera vs subjek) + MOVE (cara kamera bergerak).
Framing menjawab "seberapa dekat dan dari mana", move menjawab "kamera
bergerak bagaimana". Keduanya harus dipilih per shot, tidak boleh asal.

**Scope v2 (yang berubah dari v1.11):** skill ini adalah skill **karakter
2D di dunia 3D** — tokohnya kartu 2D (`person3d`, wajah + ekspresi 2D)
yang berdiri di terrain/mesh 3D yang sama dengan rumah, pohon, dan properti.
Semua shot di bawah memakai tokoh itu: framing diukur dari **kaki subjek**
`[x, 0, z]`, dan yang difoto adalah kartu 2D — jadi close-up yang terlalu
dekat memperbesar kartu (bukan geometri 3D), dan garis wireframe paling
kentara di close-up. Dan skill ini sekarang punya **TIGA mode kamera**
(lihat §2), bukan dua: tiap shot di bawah punya kolom mode.

Acuan: video contoh 1 (dua biji — `references/contoh-video-biji.md`),
video contoh 2 (pos ronda / Rian — 92,1 detik, 360×640), dan video Ade
sendiri EPS 35 "Introvert vs Extrovert" (53,39 dtk, dibuat dengan v1.18).
Ketiganya vertikal 9:16. Semua shot di bawah terbukti dipakai di salah
satu video itu, dan semuanya bisa dibuat dengan engine skill ini — demo
pembuktian: `example/camera_shots_demo/story.mjs` (31 detik, 9 shot,
Mode A — lihat `CAMERA-NOTES.md`).

## Cara memakai (3D)

```js
import { SHOTS, shotCam, shotKeys, shotAt } from '../../engine/shots.js';
import { povCam } from '../../engine/camera.js';

// Satu shot penuh: hold 8 frame, lalu move, lalu hold sampai f1.
const K = shotKeys('closeUp', [1.2, 0, -1], 240, 329);
const CAM = (f) => ({ ...shotAt(K, f), shift: 190 });

// Framing statis (untuk shot yang digerakkan manual / digabung):
const c = shotCam('medium', [0, 0, -1.5], { yaw: 180 });

// Over-the-shoulder / back-view / POV butuh STATE karakter, bukan titik:
const st = { pos: [0, 0, -1.5], yaw: 0, height: 1.7, moving: 1, phase: 0.5 };
const ots = shotCam('overShoulder', st);            // = tppCam
const eyes = shotCam('pov', st);                    // = fppCam
const follow = povCam(f, 'tpp', stateAt, { dist: 2.8 }); // mengikuti per frame
```

Target untuk shot 3D biasa adalah **kaki subjek** `[x, 0, z]`.
`o.yaw` = arah hadap subjek (derajat; 180 = menghadap kamera di +z).
`o.dist` / `o.fov` / `o.height` / `o.lookY` menimpa default preset.
`shotCam('windowFrame', ...)` mengembalikan `null` — itu komposisi layar,
bukan kamera 3D (lihat bawah). Angka dist/fov di tabel §4 adalah angka
**engine** (`engine/shots.js`, `SHOTS`) — bukan perkiraan.

## 2. Tiga mode kamera (pilih per shot, jangan campur aturannya)

### Mode A — story short: kamera SELALU bergerak

- Glide smootherstep 18–45 frame; tidak ada hold statis ≥ 4 frame.
- Setiap hold creep / push-in pelan (target ~0,14 %/frame; 0,6 %/frame
  pada kata penekan).
- Roll drama 3–5°; flip-shake 7 frame pada impact (tanda berbalik tiap
  frame, meluruh).
- Cut hanya pada lompatan besar; sisanya glide. Tidak ada handheld float.
- Walk bob 3–7%, lean 1–7°, langkah 9–12 frame; blink tiap 0,5–2,3 dtk,
  4 frame.
- Reaksi visual mendarat 0–3 frame SEBELUM kata yang bersangkutan.
- Cek dengan `camcheck.mjs` + `motioncheck.mjs` (tidak ada SNAP) dan
  `frame_qa.py` (tidak ada frozen span ≥ 12 frame di TENGAH shot — ekor
  ease smootherstep + `hold(8)` standar `shotKeys` di batas shot boleh
  memicu threshold 12 frame; cek visual dulu sebelum "memperbaiki",
  lihat `CAMERA-NOTES.md`).
- **Kapan:** cerita / aksi / perjalanan. **Contoh:** video dua biji,
  video pos ronda, demo `camera_shots_demo` (seluruhnya Mode A).

### Mode B — VS explainer: kamera DIAM (prinsip Ade)

- Kamera diam per beat; pindah antar-beat lewat CUT, bukan gerakan.
  (Potong framing statis medium → close-up antar-beat BOLEH — itu cut,
  bukan gerakan.)
- Saat membahas SATU pihak: FOKUS PENUH ke pihak itu (layar penuh,
  karakter di tengah frame, detail topik terlihat). TIDAK di-split.
- Split-screen HANYA saat membandingkan: judul, kontras berdampingan,
  ambivert, penutup.
- Di mode split: divider di belakang karakter; satu state `activeSide`
  per beat mengatur terang/redup (sisi dibahas terang penuh, sisi lain
  redup ~0,45 + desaturasi), diganti tepat di batas beat.
- Karena mode fokus tidak punya sisi lain di layar, aturan redup dan
  sisi-kosong tidak berlaku di mode itu (masalahnya hilang, bukan
  diperbaiki).
- `frame_qa.py` TIDAK dipakai untuk menuntut creep di mode B — hold diam
  di sini adalah KEHENDAK, bukan cacat. Yang dicek di mode B adalah
  daftar jebakan VS (`VS-EXPLAINER-NOTES.md` §7: judul bertumpuk, HUD
  menutupi wajah, karakter terpotong tepi, divider membelah karakter).
- **Kapan:** perbandingan dua pihak / penjelasan VS.
  **Contoh:** EPS 35 Ade — kamera diam, fokus penuh ke Introvert lalu ke
  Extrovert, split hanya saat membandingkan (judul, ambivert, penutup).

### Mode C — explainer satu maskot: zoom SAJA (dari referensi Arifin)

- Posisi kamera TETAP di satu titik; yang berubah hanya **focal length**
  (`zoomIn` / `zoomOut` bergantian tiap beat). Tanpa pan, truck, dolly,
  crane, atau orbit.
- Satu maskot di tengah frame, bergerak penuh mengikuti narasi + emosi
  (12 mood skill ini); kamera tidak pernah meninggalkannya.
- Pita teks y 1250–1420, dagu karakter ≤ 1235, area aman Shorts
  (x 100–980, y 220–1500) — aturan ini langsung memperbaiki cacat EPS 35
  (slider menutupi wajah, label menempel rambut, karakter terpotong tepi).
- Tanpa musik (SFX 60% suara); CTA subscribe/love/komentar di akhir.
- **Kapan:** explainer satu pembicara (fakta, trik hitung, "kok bisa?").
  **Contoh:** pola referensi Arifin (skill-animationytArifin) — BUKAN
  videonya Ade; di skill ini belum ada demo Mode C.
- **Jebakan Mode C:** zoom yang monoton (in-in-in) terasa menekan —
  selingi in/out; zoomOut terlalu jauh membuat maskot kecil dan teks
  pita kehilangan jangkar.

**Kapan pakai yang mana:** cerita / aksi / perjalanan → Mode A.
Perbandingan dua pihak / penjelasan VS → Mode B. Satu maskot menjelaskan
sesuatu → Mode C. Kalau satu video punya dua mode (misal cerita lalu
bandingkan), tulis modenya di tiap baris shot plan.

## 3. Mode per shot (tabel keputusan)

| id | Mode A story | Mode B VS diam | Mode C zoom-saja |
|---|---|---|---|
| `establishing` | Ya — craneDown pembuka | Ya — judul split pembuka | Ya — zoomOut pelan dari wide |
| `aerial` | Ya — turun/naik drone | Tidak | Tidak |
| `wide` | Ya — kontras, perjalanan | Ya — split perbandingan | Ya — zoomOut ke konteks |
| `medium` | Ya — shot kerja | Ya — fokus penuh satu pihak | Ya — framing utama |
| `closeUp` | Ya — emosi | Ya — detail topik | Ya — zoomIn ke wajah/detail |
| `extremeCloseUp` | Ya — 1–2 dtk | Ya — detail (mis. meter) | Ya — zoomIn ke satu detail |
| `overShoulder` | Ya — mengintip | Tidak | Tidak |
| `pov` | Ya — 2–5 dtk | Tidak | Tidak |
| `backView` | Ya — merenung | Tidak | Tidak |
| `shotReverse` | Ya — dialog | Tidak — diganti split-screen | Tidak |
| `tracking` | Ya — mengikuti gerak | Tidak | Tidak |
| `pushIn` | Ya — 2–4 dtk | Tidak — kamera harus diam | Ya — zoomIn (gerakan lensanya) |
| `slowPushIn` | Ya — 4–7 dtk, klimaks | Tidak | Ya — zoomIn lambat |
| `windowFrame` | Ya — klimaks mengintip | Tidak | Tidak |

Alasan singkat: Mode B melarang SEMUA gerakan kamera (termasuk zoom),
jadi hanya framing statis yang lolos; Mode C melarang SEMUA gerakan
posisi, jadi hanya framing yang bisa dicapai dengan zoom yang lolos;
Mode A membolehkan semuanya.

## 4. Daftar shot (13 nama di `SHOTS` + push-in)

| id | Nama | Kapan dipakai | Emosi | Framing (default engine) |
|---|---|---|---|---|
| `establishing` | Establishing | Shot pertama sebuah tempat: penonton harus tahu DI MANA cerita terjadi sebelum tahu SIAPA yang ada di sana | Orientasi, tenang, luas | Seluruh tempat masuk frame; subjek kecil (< 15% tinggi frame). dist 12 m, fov 48, kamera 3,5 m, move `craneDown` |
| `aerial` | Aerial / drone | Menurun dari langit ke tempat cerita (opening), atau naik meninggalkan tempat (penutup) | Megah, lalu intim saat mendarat | Kamera tinggi (9 m), menatap ke bawah ~35°; jalan dan atap membentuk garis pandu ke subjek. dist 10 m, fov 50, move `craneDown` |
| `wide` | Wide shot | Menunjukkan subjek BESERTA dunianya: berjalan di jalan, berdiri di depan rumah | Konteks, jarak, kesepian atau kebersamaan | Subjek penuh kepala–kaki, ruang kosong di sekelilingnya ikut bercerita. dist 5 m, fov 42, move `truckRight` |
| `medium` | Medium shot | Shot kerja sehari-hari: bicara, duduk, bekerja. Sebagian besar video memakai ini | Netral, jelas, aman | Subjek kepala–lutut (karakter skill ini berkepala besar — "pinggang ke atas" butuh dist ~1,4 m, bukan default). dist 2,7 m, fov 38, move `pushIn` |
| `closeUp` | Close-up | Emosi harus terbaca: takut, sedih, sadar, bertekad. Reaksi terhadap suara atau kabar | Intim, tegang, jujur | Kepala dan bahu memenuhi frame; latar blur oleh kedekatan, bukan oleh lensa. dist 2,2 m, fov 32, move `pushIn` |
| `extremeCloseUp` | Extreme close-up | Satu detail yang tidak boleh terlewat: mata, keringat, tangan gemetar, benda kecil | Sesak, fokus total, klimaks kecil | Hanya wajah (atau hanya benda) — sisanya keluar frame. Tahan 1–2 detik saja. dist 1,3 m, fov 28, move `pushIn` |
| `overShoulder` | Over-the-shoulder | Tokoh menatap sesuatu: kebun gelap, pintu, orang lain. Penonton melihat APA yang ia lihat, DARI sisinya | Ikut mengintip, ikut takut, ikut penasaran | Punggung + bahu tokoh di tepi bawah frame (sepertiga), yang ditatapnya di dua pertiga sisanya. dist 2,8 m (TPP), fov 42 |
| `pov` | POV (first-person) | Ketakutan, penemuan, kejutan: "apa yang dilihat tokoh". Pendek saja (2–5 detik) | "Aku di sana" — paling menakutkan, paling langsung | Tidak ada tubuh tokoh; hanya pandangannya + tangan bila perlu. fov 56 |
| `backView` | Back view (tampak belakang) | Tokoh menatap sesuatu yang jauh/besar; penonton berdiri DI BELAKANGNYA, bukan di depannya | Merenung, sendirian, menghadap sesuatu yang lebih besar darinya | Tokoh utuh dari belakang di tengah bawah frame; yang ditatapnya mengisi latar. dist 4,5 m (TPP), fov 40 |
| `shotReverse` | Shot / reverse-shot | Dialog dua orang: kamera A di belakang bahu B, kamera B di belakang bahu A, bergantian tiap giliran bicara | Percakapan hidup; penonton ikut "duduk" di antara mereka | Dua medium shot berlawanan arah; JAGA garis 180° (lihat bawah). dist 2,7 m, fov 38, move `cut` |
| `tracking` | Tracking / follow | Mengikuti tokoh yang bergerak: berjalan, berlari, dikejar. Kamera bergerak BERSAMA subjek | Perjalanan, urgensi, kebersamaan | Subjek tetap di titik yang sama dalam frame sementara dunia bergerak di belakangnya. dist 3,5 m, fov 40, move `follow` |
| `pushIn` | Push-in | Mendekatkan penonton ke subjek dalam 2–4 detik: hook, kesadaran, reaksi | Makin dekat, makin penting | Dari medium ke close-up; `zoomIn` (lensa) atau `dollyIn` (kamera maju — ada parallax). Bukan id `SHOTS` — ini keluarga move; lihat §5 |
| `slowPushIn` | Slow push-in | Ketegangan yang dibangun pelan: sesuatu akan terjadi, kamera mendekat tanpa henti | Mencekam, tidak bisa kabur, klimaks yang merayap | Mulai medium, berakhir close-up; gerakan lambat (seluruh shot), tanpa goyangan. dist 3,5 m, fov 34 → ~20, move `zoomIn` |
| `windowFrame` | Frame-dalam-frame (jendela) | Klimaks yang harus terasa "mengintip": wajah di balik kaca, orang di dalam vs di luar | Terjebak, diawasi, rahasia yang ketahuan | KOMPOSISI layar, bukan kamera 3D: bingkai jendela membingkai wajah; kaca memisahkan dua dunia |

Catatan framing untuk karakter skill ini: kepala tokoh 2D kita besar
(~50% tinggi tubuh), jadi jarak "teksbook" film (medium 4,5 m, close-up
1,8 m) TIDAK menghasilkan framing teksbook di sini — angka di tabel
adalah angka engine yang terverifikasi di demo, dan §5 menjelaskan
framing yang benar-benar terlihat di tiap shot.

## 5. Detail per shot

### Establishing & aerial (video 2, shot pembuka)
Video 2 dibuka dengan aerial menurun perlahan ke kampung malam: deret
rumah atap merah, jalan, sawah, pepohonan, awan — penonton tahu ini kampung
sebelum tahu siapa Rian. Di skill ini: `shotKeys('aerial', target, f0, f1)`
(craneDown 3 m, dari 9 m ke 6 m). `establishing` sama, tapi mulai lebih
rendah (3,5 m) dan craneDown-nya berakhir di 0,5 m — hampir setinggi mata
orang berdiri. **Mode:** A (craneDown), B (judul split pembuka — EPS 35
membuka dengan split biru/kuning sebagai "tempat" dua pihak), C (zoomOut
pelan dari wide). **Contoh EPS 35:** beat judul split-screen adalah
establishing Mode B — penonton tahu DUA pihak sebelum tahu isinya.
**Jebakan:** pastikan titik pendaratan kamera bersih dari properti (rumah,
pagar, pohon) — kamera yang mendarat di dalam atap merusak shot pertama
video.

### Wide shot (video 1: dua pohon berdampingan saat badai)
Dipakai saat kontras harus kelihatan dalam satu frame: satu pohon tumbang,
satu tegak. `shotKeys('wide', ...)` memakai `truckRight` — kamera bergeser
menyamping sambil subjek tetap terbingkai. **Mode:** A, B (split
perbandingan — EPS 35 beat ambivert: dua pihak berdampingan dalam satu
frame lebar), C (zoomOut ke konteks). **Contoh EPS 35:** beat penutup
"sama-sama baik" — kedua pihak dalam satu frame lebar, kontrasnya
kelihatan tanpa penjelasan. **Jebakan:** di frame 9:16, subjek yang jauh
mudah hilang — jaga subjek tetap di sepertiga tengah dan cek dengan stills
sheet (lihat `references/camera-moves.md` 4.6).

### Medium shot (shot kerja — video 2: pos ronda, warung)
Shot default untuk bicara dan bekerja. Di video 2, Rian di pos ronda dan
dialog di warung semuanya medium. `shotKeys('medium', ...)` memberi pushIn
pelan (zoom 38 → ~27) supaya shot tidak terasa beku. **Mode:** A, B
(fokus penuh satu pihak — EPS 35 beat "introvert di kamar": satu pihak
layar penuh, medium), C (framing utama maskot). **Contoh EPS 35:** tiap
beat fokus (satu pihak bicara) adalah medium Mode B — karakter di tengah
frame, detail topik terlihat. **Jebakan:** panel judul HUD di atas bisa
menutupi kepala — pakai `shift: 190` (lens shift) pada kamera, seperti
semua demo 3D. Dan ingat kepala besar: default 2,7 m memberi framing
kepala–lutut; kalau mau benar-benar pinggang ke atas, majukan kamera
(dist ~1,4 m) atau kecilkan fov — jangan klaim "medium" untuk framing
yang sebenarnya full shot.

### Close-up & extreme close-up (video 2: wajah + keringat; video 1: wajah biji)
Emosi terbaca dari wajah: di video 2, close-up Rian dengan keringat saat
mendengar ketukan; di video 1, close-up wajah biji adalah jangkar emosi
seluruh video. `shotKeys('closeUp', ...)` (dist 2,2 m) dan
`shotKeys('extremeCloseUp', ...)` (dist 1,3 m — hanya mata/keringat/tangan).
**Mode:** A, B (detail topik — EPS 35 close-up meter baterai saat
menjelaskan energi), C (zoomIn ke wajah/detail). **Contoh EPS 35:** wajah
karakter saat stamp "BUKAN ITU!" — close-up Mode B, ekspresi terbaca
karena kamera diam dan wajah di tengah. **Jebakan 3D:** garis wireframe
sangat kelihatan di permukaan lengkung (kepala seperti globe, awan seperti
bola kawat — lihat `3D-NOTES.md`); di close-up cacat ini paling kentara.
Periksa frame close-up lebih teliti dari shot lain. Extreme close-up tahan
1–2 detik saja — lebih lama terasa sesak. **Koreksi v2:** default
`closeUp` di engine dulu dist 1,8 m — terlalu dekat untuk kepala besar
skill ini (dagu terpotong, bahu hilang, framing jadi extreme close-up);
diperbaiki ke 2,2 m sesuai spek doc ini (lihat `CAMERA-NOTES.md`).

### Push-in (keluarga move — hook, kesadaran, reaksi)
Bukan id di `SHOTS`, melainkan pasangan move `zoomIn` (lensa — perspektif
tetap) vs `dollyIn` (kamera maju — ada parallax, dunia bergeser di
belakang subjek). Dipakai 2–4 detik untuk mendekatkan penonton: hook di
awal video, momen sadar, reaksi terhadap kabar. Di demo, medium dan
close-up memakai pushIn sebagai move bawaan; slow push-in adalah
versi lambatnya (lihat bawah). **Mode:** A (zoomIn/dollyIn), C (zoomIn
saja — satu-satunya "gerakan" yang diizinkan Mode C), B TIDAK (kamera
harus diam). **Contoh video 1:** kamera mendorong masuk ke wajah biji
saat ia bertekad menembus batu — push-in mengubah close-up biasa menjadi
momen keputusan. **Contoh EPS 35:** TIDAK ada push-in — Mode B melarangnya;
emosi di sana dibangun lewat cut ke close-up statis, bukan zoom.
**Jebakan:** push-in yang berakhir terlalu dekat mengubah close-up
menjadi extreme close-up tanpa disadari (dagu terpotong) — cek frame
AKHIR shot, bukan hanya awalnya; demo v2 memakai `moveOpts: { by: 0.85 }`
(supaya fov akhir ~27, bukan ~22) dan `lookY: 1.35` (supaya dagu masuk
frame). Bedakan dari `slowPushIn`: push-in 2–4 dtk untuk reaksi,
slow push-in 4–7 dtk untuk ketegangan.

### Over-the-shoulder (video 2: Rian menatap kebun bambu)
Punggung + bahu di sepertiga bawah frame, yang ditatap di dua pertiga
sisanya. Di skill 3D ini OTS = kamera TPP (`tppCam`): karakter yang sama
dilihat dari belakang — tidak ada kartu "back view" lagi, punggungnya mesh
3D yang sama (lihat `references/characters-3d.md`). Pakai
`shotCam('overShoulder', state)` untuk satu frame, atau
`povCam(f, 'tpp', stateAt, ...)` bila tokohnya bergerak (kamera mengikuti
dengan lag alami — `smoothState`). **Mode:** A saja (butuh posisi kamera
di belakang tokoh + mengikuti gerak; Mode B/C tidak punya posisi itu).
**Contoh video 1:** tidak ada OTS murni — video 1 memakai side profile
datar; OTS adalah bahasa video 2. **Jebakan:** jangan campur TPP dan FPP
dalam shot berurutan tanpa glide `blendCam` atau cut on action
(`references/pov-cameras.md`). Di demo, OTS (dist TPP 2,8 m) memberi
kepala+bahu ~setengah frame bawah — lebih dekat dari spek "sepertiga";
kalau mau longgar, naikkan `dist` ke 3,2 m.

### POV (video 2: kebun bambu gelap + "TOK! TOK!")
Apa yang dilihat tokoh, dari matanya. Di video 2, shot kebun gelap (f006)
adalah POV Rian: dedaunan pisang, pagar, kegelapan — lalu teks "TOK! TOK!".
`shotCam('pov', state)` = `fppCam` (fov 56, bob jalan). **Aturan:** shot
POV 2–5 detik saja; bila tangan penting (memegang senter, menunjuk),
tambahkan tangan layar — di 3D, tangan adalah bagian dari mesh karakter,
jadi FPP di sini berarti kamera di mata dan tubuh tidak digambar
(`person3d` tidak dipanggil untuk tokoh itu pada shot tersebut).
**Mode:** A saja. **Contoh video 1:** tidak ada POV — video 1 bercerita
dari luar (side profile + cross-section); POV adalah bahasa ketakutan
video 2. **Jebakan:** POV yang terlalu lama membuat penonton mabuk /
kehilangan tokoh — potong kembali ke medium begitu ketakutannya
tersampaikan. Demo `pov_demo` (9 dtk: TPP → glide ke mata → FPP + tangan)
adalah contoh kerja POV; demo camera_shots TIDAK memakainya (sudah 9 shot).

### Back view (video 2: Rian dari belakang menatap kebun, f012)
Tokoh utuh dari belakang, yang ditatapnya mengisi latar. Bedanya dengan
OTS: OTS dekat (bahu di tepi frame), back view jauh (seluruh tubuh di
tengah bawah frame). `shotCam('backView', state)` (TPP, dist 4,5 m).
**Mode:** A saja. **Contoh video 1:** petani dari belakang menatap dua
pohon saat badai — back view untuk "menghadap sesuatu yang lebih besar
darinya" (badai), sama seperti Rian menatap kebun. **Jebakan:** dari
belakang, wajah tidak ada — emosi harus datang dari postur (bahu turun,
kepala menunduk) dan dari APA yang ditatapnya. Jangan pakai back view
untuk momen yang butuh ekspresi wajah. Di demo, dolly-in di akhir shot
(dist 4,5 → 3,6) memotong kaki di frame akhir — itu pilihan gerakan,
bukan spek: kalau mau tokoh UTUH sampai akhir, tahan dist 4,5 m.

### Shot / reverse-shot (video 2: dialog di warung, f018)
Dua medium shot berlawanan arah, bergantian tiap giliran bicara. Di f018,
kamera di belakang bahu Rian (kiri frame, punggungnya terlihat) menghadap
warga yang bicara — lalu sebaliknya. **Aturan garis 180°:** gambar garis
imajiner di antara kedua tokoh; kedua kamera harus di sisi yang SAMA dari
garis itu, kalau tidak tokoh bertukar sisi layar dan penonton bingung.
**Mode:** A saja — di Mode B dialog diganti split-screen (EPS 35 tidak
pernah memakai shot/reverse; dua pihak selalu berdampingan).
**Contoh EPS 35 (negatif):** beat dialog "introvert vs extrovert" TIDAK
memakai shot/reverse — kalau dipakai, penonton kehilangan perbandingan
yang justru inti videonya. **Jarak antar-aktor (jebakan v2, terverifikasi
di demo):** dua aktor harus berjarak **3 m** (x −1,5 / +1,5), BUKAN 1,8 m.
Dengan 1,8 m, kamera shotReverse (2,7 m dari pembicara) berdiri ~0,9 m
dari lawan bicara — kepalanya masuk frame sebagai gumpalan besar tak
terbaca di tepi, meski pusatnya di luar frame. Pada 3 m, lawan jatuh DI
BELAKANG bidang kamera dan medium jadi bersih. Pola di skill ini (dua
`shotCam`, satu hard cut di tengah):

```js
// A di [-1.5, 0, -1] menghadap +X (yaw 90), B di [1.5, 0, -1] menghadap -X (yaw 270).
// Kedua kamera di sisi -Z dari garis A-B: yaw 80 dan 280 (keduanya 10° dari sumbu).
const A = shotCam('shotReverse', [-1.5, 0, -1], { yaw: 80 }); // kamera di sisi A, melihat B
const B = shotCam('shotReverse', [1.5, 0, -1], { yaw: 280 }); // kamera di sisi B, melihat A
```

`shotKeys('shotReverse', ...)` mengembalikan `null` — move-nya `cut`, jadi
shot ini TIDAK punya keys; bangun pergerakan (mis. `zoomIn` pelan) sendiri
dengan `Cam.start(state, f0).zoomIn(n, { by: 0.85 }).keys()` supaya tiap
sisi dialog tetap bergerak (aturan: tiap shot bergerak).
**Jebakan:** jangan geser yaw kedua kamera ke arah yang berlawanan —
satu 80 dan satu 260 menempatkan kamera di sisi garis yang berbeda
(melompati garis 180°).

### Tracking / follow (video 1: petani berjalan, biji jatuh)
Kamera bergerak BERSAMA subjek yang berjalan/berlari. Di video 1, kamera
mengikuti petani berjalan dan biji yang jatuh — subjek tidak pernah keluar
frame. Di skill ini:

```js
const K = shotKeys('tracking', [0, 0, -1.5], f0, f1, { to: [2, 0, -1.5] });
// 'to' = posisi KAKI tujuan subjek; shotKeys menambahkan lookY sendiri.
```

**Mode:** A saja (kamera harus bergerak bersama subjek; Mode B diam,
Mode C tidak bergeser). **Contoh video 2:** Rian berjalan pulang di jalan
kampung — tracking dari belakang (TPP) lebih menakutkan daripada dari
depan, karena penonton tidak tahu apa yang ada di depannya. Di demo
camera_shots, tracking TIDAK jadi shot sendiri: shot OTS (330–449) adalah
OTS + tracking sekaligus — jaga berjalan dan kamera TPP mengikutinya.
**Catatan perbaikan (v1.11):** `shotKeys` dulu meneruskan `to` (kaki)
langsung ke `CamPath.follow`, yang mengira itu titik tatap — kamera jatuh
0,9–1,1 m di tengah shot. Sekarang `shotKeys` mengonversi kaki → titik
tatap (`[x, lookY, z]`) sebelum follow. Terverifikasi: tracking tanpa `to`
menjaga tinggi kamera 1,5 m; tracking ke `[2, 0, -1.5]` berakhir di
pos x = 2, tinggi tetap 1,5 m. Bila subjek berjalan sambil kamera OTS
mengikuti (seperti shot 4 demo), itu OTS + tracking sekaligus — pakai
`povCam(f, 'tpp', stateAt)`, bukan `shotKeys`.

### Slow push-in (video 2: klimaks jendela)
Mulai medium, berakhir close-up, gerakan lambat sepanjang shot. Di video
2, push-in ke wajah di jendela membangun ketegangan sampai seringai
kembarannya memenuhi frame. `shotKeys('slowPushIn', target, f0, f1)`
(zoomIn fov 34 → ~20, tanpa goyangan — `handheld: 0`). **Mode:** A, dan C
(zoomIn lambat — satu-satunya "gerakan" Mode C yang boleh sepanjang
4–7 dtk). **Contoh video 1:** push-in lambat ke biji di bawah tanah saat
akarnya mulai membelah batu — ketegangan yang merayap, bukan kejutan.
**Contoh EPS 35 (negatif):** klimaks "sama-sama baik" TIDAK memakai slow
push-in — Mode B menutup dengan split statis, bukan zoom. **Jebakan:**
push-in yang terlalu cepat terasa seperti zoom darurat; yang terlalu
lambat terasa macet. Satu shot slow push-in = 4–7 detik.

### Frame-dalam-frame / jendela (video 2: klimaks, f042 & f046)
Bingkai jendela membingkai wajah; kaca memisahkan dua dunia (istri di
dalam, "Rian" di luar). `shotCam('windowFrame', ...)` mengembalikan `null`
karena ini BUKAN kamera 3D — ini komposisi. Di skill 3D, jendela dibangun
sebagai geometri dinding dengan lubang, dan dindingnya HARUS masuk antrean
depth-sort `Stage` (`S.box`), bukan `v.box` — lihat jebakan di bawah:

```js
// Dinding di z = -1, lubang x -0.75..0.75, y 0.85..2.15; kamera di dalam ruangan.
// S.box (bukan v.box!) supaya dinding ikut depth-sort Stage: yang di luar
// (z -1.6) tertutup dinding, yang di dalam (z -0.7) tetap di depan dinding.
S.box(-4, 0, -1.05, -0.75, 4.5, -0.95, '#8a7a68'); // kiri
S.box(0.75, 0, -1.05, 4, 4.5, -0.95, '#8a7a68');   // kanan
S.box(-0.75, 2.15, -1.05, 0.75, 4.5, -0.95, '#8a7a68'); // atas
S.box(-0.75, 0, -1.05, 0.75, 0.85, -0.95, '#8a7a68');   // bawah (ambang)
S.box(-0.05, 0.85, -1.08, 0.05, 2.15, -0.92, '#5a3a22'); // tiang tengah
```

**Mode:** A saja. **Contoh video 1 (negatif):** video 1 tidak punya
frame-dalam-frame — dunianya terbuka (sawah, langit); jendela adalah
bahasa "mengintip" video 2, bukan bahasa video 1. **Jebakan:** (1) frame
9:16 sangat sempit (hfov ~23° pada fov 40) — kamera harus JAUH dari
dinding (di demo: 5 m) supaya lubang jendela dan orang di dalam ruangan
sama-sama masuk frame; kamera yang terlalu dekat membuat lubang memenuhi
frame dan bingkainya hilang. Dinding harus tinggi (4,5 m) supaya kamera
tidak melihat ke atas dinding. (2) **v.box vs S.box (bug v2, terverifikasi
di demo):** `v.box` menggambar langsung ke kanvas SEBELUM `S.flush()`,
jadi semua mesh karakter selalu menimpa dinding — kaki tokoh di LUAR
tampak menembus dinding padat di bawah ambang. Dengan `S.box`, dinding
(z −1) digambar setelah tokoh luar (z −1,6) dan menutupi kakinya, sementara
tokoh dalam (z −0,7) tetap di depan. (3) Efek glitch RGB pada video contoh
TIDAK bisa dibuat renderer fallback — demo memakai slow push-in + fade to
black sebagai gantinya (lihat `CAMERA-NOTES.md`).

## 6. Merangkai shot (aturan urutan)

1. **Buka dengan tempat, bukan orang.** Establishing/aerial dulu (video 2:
   kampung malam), baru medium ke tokoh. Penonton yang tahu DI MANA akan
   peduli pada SIAPA. Mode B: buka dengan judul split (EPS 35). Mode C:
   buka dengan wide + zoomOut pelan ke medium.
2. **Satu ide per shot, tempo lambat.** Tiap shot ditahan sampai terbaca
   (video 1: satu ide per shot, tanpa potongan cepat). 20–30 detik = 6–10
   shot, minimal 5 jenis gerakan berbeda (`references/camera-moves.md`).
   Mode B/C: satu ide per BEAT, pindah lewat cut.
3. **Ganti keluarga gerakan tiap shot.** Jangan dua push-in berurutan;
   selingi: crane → medium → close-up → OTS → dialog → back view → push-in.
   `pickMove(i, prev, mood)` di `engine/camera.js` merotasikan untukmu.
   Mode C: ganti ARAH zoom (in/out) tiap beat; Mode B: tidak ada gerakan
   yang perlu dirotasi — variasinya adalah framing (medium ↔ close-up ↔
   split).
4. **Dekatkan kamera saat emosi naik, jauhkan saat kontras penting.**
   Ketukan → close-up; badai/perbandingan → wide; klimaks → slow push-in.
5. **Transisi waktu lewat cahaya, bukan teks.** Malam → subuh pada shot
   jalan yang sama (video 2): ganti genre/sky per shot
   (`genreOf('horror').sky` → `genreOf('education').sky`), bukan potongan
   acak.
6. **Tulis mode di tiap baris shot plan.** Satu video boleh punya dua mode
   (cerita Mode A lalu bandingkan Mode B), tapi tiap shot hanya satu mode —
   dan QA menyesuaikan mode (tidak menuntut creep di Mode B, tidak menuntut
   gerakan posisi di Mode C).
7. **Cek framing dengan stills sheet sebelum render panjang** — subjek
   keluar frame dan kartu judul menutupi wajah adalah dua cacat paling
   sering (keduanya terjadi di demo v1.10 dan diperbaiki di sana).

## 7. Checklist shot per video

1. Shot plan punya kolom kamera + isi layar + pemeran + MODE (A/B/C);
   tidak ada keluarga gerakan yang berulang dua kali berurutan (Mode A),
   tidak ada dua zoom searah berurutan (Mode C).
2. Setiap shot Mode A bergerak (close-up yang ditahan pun dapat `zoomIn`
   pelan); setiap shot Mode B diam (cut antar-beat); setiap shot Mode C
   hanya zoom (posisi kamera tetap).
3. `camcheck.mjs` bersih atau peringatannya dijelaskan.
4. `actioncheck.mjs` bersih ("no snapping").
5. Stills per shot dicek visual: subjek tidak keluar frame, wajah tidak
   tertutup kartu HUD, garis 180° dialog tidak dilompati, jendela terbaca
   sebagai bingkai (tokoh luar HANYA terlihat lewat lubang).
6. Shot POV 2–5 detik; extreme close-up 1–2 detik; slow push-in 4–7 detik;
   push-in 2–4 detik.
7. Render ulang menghapus `out/*/seg_*.mp4` dulu (renderer melewatkan
   segmen yang sudah ada).
8. Jarak dialog 3 m (bukan 1,8 m) — lihat §5 shot/reverse-shot.

## 8. Koreksi v2 (jujur: yang berubah dari v1.11 dan kenapa)

- **Angka dist di tabel §4 kini angka engine** (`SHOTS` di
  `engine/shots.js`): medium 2,7 m (doc lama 4,5 m), wide 5 m (doc lama
  8 m), tracking 3,5 m (doc lama 4,5 m), shotReverse 2,7 m (doc lama
  4,5 m). Angka lama tidak cocok dengan framing yang benar-benar
  dihasilkan — diverifikasi dari frame demo (lihat `CAMERA-NOTES.md`).
- **`closeUp` engine 1,8 m → 2,2 m** (`engine/shots.js`, satu angka):
  1,8 m memotong dagu dan menghilangkan bahu — framing yang dihasilkan
  adalah extreme close-up, bukan close-up seperti spek doc. 2,2 m adalah
  angka yang selama ini tertulis di doc.
- **Shot/reverse-shot: jarak aktor 1,8 m → 3 m** (demo + contoh kode §5):
  1,8 m membuat kepala lawan bicara masuk frame sebagai gumpalan besar
  di tepi. Terverifikasi sebelum/sesudah di frame f490/f560.
- **Dinding jendela `v.box` → `S.box`** (demo + contoh kode §5): `v.box`
  tidak ikut depth-sort sehingga tokoh luar tampak menembus dinding.
  Terverifikasi di frame f770.
- **Tiga mode (A/B/C)** dan tabel mode per shot (§2–§3) adalah baru di v2:
  Mode C (zoom-saja) dari referensi Arifin; Mode B dirumuskan dari
  prinsip Ade di EPS 35. Dokumen `LOOK-MATCH-NOTES.md` §5 (dua mode)
  tetap berlaku untuk A/B; Mode C melengkapinya.
- **Shot `pushIn` ditambahkan** sebagai entri sendiri (§4–§5): selama ini
  push-in hanya muncul sebagai move bawaan medium/close-up, padahal
  Claude perlu membedakannya dari slow push-in (durasi + fungsi beda).
