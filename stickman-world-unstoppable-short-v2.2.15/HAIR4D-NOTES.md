# Rambut 4D (v1.14)

Paket v1.14 — rambut seperti rambut ASLI (helai-helai halus) + rambut
BERGERAK (bergoyang saat karakter bergerak). Pesanan Ade 28 Nov 2026
06:20–06:21 WIB: "bukan 2D atau 3D lagi tapi 4D" = KEDUANYA (helai halus
+ bergerak), dan rambut ayah/anak laki/kakek harus tegas laki-laki,
tanpa hijab.

## Masalah v1.13 yang diperbaiki

Semua gaya rambut v1.13 memakai dome halus yang SAMA + fringe lurus
yang sama, jadi: kakek & nenek hampir identik (cangkang putih yang
sama), sidepart ayah dan bowl anak laki terbaca seperti bob perempuan,
pompadour dari depan terbaca seperti sanggul/topknot. Dome depan
halus = "bongkahan padat", bukan rambut.

## Sistem helai (engine/char3d.js)

Semua helai dibangun dari primitif mesh yang sudah ada (tidak ada
physics engine, tidak ada library luar). Helai = `ribbon` (pita
V-fold, 2 quad bertemu di punggung yang sedikit terangkat, `dbl:true`,
bias −0.03) atau `limb` (tabung, untuk kunci rambut panjang).

- `hrnd(i, s)` (baris 152): hash deterministik per helai — `Math.random`
  akan berkedip tiap frame, jadi variasi arah/panjang/warna HARUS
  hash, bukan random.
- `sphPt(th, ph, r)` (155): titik di bola kepala (ph 0 = wajah +Z,
  th = dari atas). Semua helai di-root di bola ini.
- Palet helai `cols = [c, shade(c,0.78), shade(c,1.15)]` — helai
  bergantian gelap / dasar / terang, supaya dome tidak satu warna datar.
- `flowStrands` (198): helai mengikuti bola (set depan ph −50..50
  60% + set belakang ph 100..260 40%). Putaran 1 hanya sisi/belakang,
  jadi dome depan tetap cangkang halus — diperbaiki putaran 2.
- `fringeStrands` (229): helai poni di tepi dahi; radius MENGECIL ke
  bawah (0.2965→0.290→0.2855) supaya menempel dahi yang melengkung
  ke belakang. Putaran 1 radius tetap → helai melayang 0.024 di depan
  dahi, terbaca seperti tongkat.
- `drapeStrands` (248): kunci rambut panjang = TABUNG 3 segmen
  (r 0.006/0.005). Putaran 1 pita datar → dari depan terlihat seperti
  kawat hitam tipis melayang.
- `sweepStrands` (291): helai sapuan (sidepart/quiff/pompadour)
  mengikuti bola r 0.302 (mode bola mengikuti ellipsoid untuk
  pompadour). Putaran 1 titik tengah melayang di atas dome → helai
  berdiri seperti mahkota duri.
- `curlArcs` (305): busur pendek di atas tiap bola keriting (afro,
  curly, kidcurly, sanggul).
- `fringeMasc(thEdge, th1, partPh, phOut)` (355): garis rambut
  laki-laki — pelipis KOTAK (mundur ~10°), tambalan tengah ph ±28,
  tambalan samping sampai ±55/±60, belahan opsional.
- `drapeLathe` (270): lathe drape (hijab & rambut panjang) dengan
  shear hem — lathe-nya sendiri TIDAK diubah (perbaikan winding v1.13
  utuh), hanya vertex di-shear setelah dibangun.

## Sistem gerakan (engine/char3d.js)

- `char3DFromTimeline` (baris ~1050) sekarang meneruskan
  `hairT: f, hairPhase: s.phase`; `char3D` membangun state gerak
  `S = { t, phase, moving, wind }` dan meneruskannya ke
  `hair3D(head, look.hair, skin, S)` dan `hat3D(head, look.hat, S)`.
  `wind` dibaca dari `look.hair.wind` ATAU `look.hat.wind`
  (hijab tidak punya `look.hair`), default 0.15.
- `swayVec(S, i, k)` (160): goyangan = hentakan langkah
  `sin(4π·phase)` + angin `sin(t·0.09)` + idle `sin(t·0.05)`;
  amplitudo ≤ ~0.02 m. Semua memakai sinus murni dari `t`/`phase`
  (tidak ada state antar-frame) → tidak ada snapping, gerakan
  konsisten dengan langkah.
- Ujung helai digoyang penuh, pangkal digoyang 0.4× (helai membengkok,
  bukan berputar kaku). Drape panjang: ujung 1×, tengah 0.5×.
- `drapeLathe` hem shear: `kx = wind·0.05 + (moving·0.02 +
  wind·0.02)·sin(4π·phase+1.2)`, `kz = -(moving·0.025 +
  wind·0.015) - moving·0.01·sin(4π·phase)` — drape tertinggal ke
  belakang saat berjalan, miring ke samping saat angin.
- Biaya: ~100–130 face tambahan per karakter (~9% lebih banyak face).
  Render demo penuh 31 detik tetap selesai dalam waktu wajar (lihat
  catatan render di bawah).

## Rambut laki-laki tegas

- `sidepart`: dome 100→92, `fringeMasc(58,92,-25)`, bola sapuan
  dipipihkan r [0.10,0.045,0.06]. `quiff`: dome 92, fringeMasc, bola
  r [0.10,0.04,0.07]. `bowl`: dome 120→108 + fringeMasc.
- `grandpa`: dome 95→80 (r 0.292), fringeMasc(48,80), bola sapuan
  r [0.08,0.025,0.05] — lapisan putih tipis, telinga kelihatan,
  jelas beda dari bob nenek.
- `balding`: wisps hanya berakar di dalam band/ring rambut (bukan
  di atas kepala botak).
- Gaya baru: `cepak` (dome 80 + fringeMasc + helai pendek) dan
  `flattop` (dome 95 + fringeMasc + silinder r 0.14 di y 0.30,
  h 0.08 — radius sama dengan penampang dome di y 0.26 jadi tidak ada
  rak menjorok — + 7 bristle tabung 0.015 di atasnya).
  Keduanya ditambahkan ke hair picker di `engine/chars.js` (baris 356).
- Kostum keluarga (`engine/chars.js` ~324–330) tidak diubah: ayah
  tetap sidepart, anakLaki tetap bowl, kakek tetap 'elder' (dengan
  peci); gaya 'grandpa' dipakai di demo beat D tanpa peci supaya
  rambutnya kelihatan.

## Demo `example/hair4d_demo/` (31 detik, 930 frame)

- Beat A (0–259): close-up 3 karakter (cepak, pompadour, long),
  kamera z 4.6 fov 35, shift 100 — shift 190 memotong kaki di lutut.
- Beat B (260–519): 3 pejalan (ayah sidepart, anak laki bowl, ibu
  long) jalan bolak-balik, start di-stagger 50 frame — putaran 1
  ketiganya jalan serempak di jalur 0.4 m dan menumpuk jadi satu
  gumpalan di tepi frame.
- Beat C (520–719): angin — long (wind 0.85), wavy (0.7), hijab
  pasmina (0.6).
- Beat D (720–929): 5 laki-laki — ayah, anak laki, kakek (grandpa),
  cepak, flattop.
- HUD: `drawHud(g, f, HUD)` — putaran 1 lupa dipanggil, jadi
  headline/chip tidak muncul.

## Bug yang ketemu & diperbaiki (jujur)

1. `norm3` tidak terdefinisi (helper vektor mesh3d.js tidak di-export)
   → helper lokal `vsub`/`vcross`/`vnorm` (149–151).
2. Helai sapuan berdiri seperti duri (titik tengah melayang di atas
   dome) → ikuti bola/ellipsoid.
3. Helai poni melayang di depan dahi → radius mengecil ke bawah.
4. Helai aliran hanya sisi/belakang → tambah set depan.
5. Pita drape datar terlihat seperti kawat dari depan → ganti tabung.
6. Helai sapuan pompadour masih menusuk (chord lurus ke puncak bola)
   → helai mengikuti ellipsoid bola.
7. Panggilan balding memakai param ph0/ph1 yang sudah dihapus dari
   flowStrands → ditulis ulang inline.
8. Demo putaran 1: lupa `drawHud`; pejalan menumpuk; shift Beat A
   memotong kaki → ketiganya diperbaiki, frame dicek ulang.

## Sisa cacat (jujur, belum diperbaiki)

- Helai poni masih terbaca seperti "centang"/"cakar" hitam pendek
  yang menggantung di garis rambut saat close-up (pendek, menekuk
  di titik tengah).
- Tepi garis rambut lurus masih sangat kelihatan (desain v1.12).
- Bola pompadour dari depan masih sedikit seperti sanggul.
- Bristle flattop sudah ditambahkan tapi belum dicek visual
  close-up (hanya terlihat sebagai permukaan datar di demo).
- Tepi bawah dome di profil adalah garis lurus keras setinggi telinga.
- Drape panjang dari samping terbaca seperti panel datar besar
  dengan tepi bawah lurus.
- Rambut pendek hampir tidak bergoyang (benar secara fisik, tapi
  gerakan hanya kelihatan jelas di rambut panjang & hijab).
- Garis ring lathe hijab (garis putus-putus horizontal di drape)
  masih kelihatan — bawaan v1.13, bukan regresi v1.14.
- Demo tanpa audio (seperti semua demo 3D sebelumnya).
