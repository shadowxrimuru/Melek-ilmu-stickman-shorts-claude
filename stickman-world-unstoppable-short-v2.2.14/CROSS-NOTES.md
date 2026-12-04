# CROSS-NOTES — v1.9 "gaya contoh video"

Paket ini menambahkan enam alat dari analisis video contoh dua biji
(`references/contoh-video-biji.md`): shot potongan tanah, biji
berkarakter, akar tumbuh ke bawah, batu retak, hujan/badai, kalender hari.

## Yang ditambahkan

- `engine/crossSection.js` (baru) — `cutaway(g, f, o)` (latar potongan
  tanah penuh: langit, lapisan, kantong air, garis tanah; opsi `surfaceY`,
  `sky`, `ax`/`bx`, `dark` + `hole` + `scratch`) dan `drawCard(g, img, o)`
  (kartu ILL/person di ruang layar, anchor bawah/atas, rot mengitari
  anchor).
- `engine/illustrate.js` — 4 item baru + 2 helper: `seedChar` (wajah 4
  mood + tangan kecil + ikat kepala merah), `root` (akar tunggang + anak
  akar, digambar sampai t, glow di ujung), `rockCrack` (`crack`/`split`),
  `soilCut` (lapisan tanah statis); helper `ilTrace`/`ilTraceParts`
  (polyline parsial — akar & retak tumbuh, bukan muncul).
- `engine/anim.js` — `rootGrow(f, f0, f1)` (t 0→1 easing `out`,
  `landed` setelah f1; pola `growStage`).
- `engine/genres.js` — preset `storm` (kedelapan: langit gelap, kabut
  cepat, kilat, hujan `rain`); `rainFrame(g, f, preset, o)` (garis hujan
  primitif, deterministik dari seed); `applyGenre` kini menerima
  `o.rain === false` untuk mematikan hujan preset (story menggambar
  sendiri dengan clip). Satu baris komentar di header preset.
- `engine/motiongfx.js` — `dayCounter(g, f, c)` ("HARI N" mengikuti
  milestone `days`, menghitung naik di tiap irisan sama panjang) +
  terdaftar di `drawMotion`.
- `references/cross-section.md` (baru) — cara memakai keenam alat,
  aturan penempatan, contoh shot plan kisah dua biji, checklist.
- `references/illustration-library.md` — baris katalog Cross-section (v1.9).
- `references/motion-graphics.md` — baris katalog dayCounter.
- `references/genre-pack.md` — baris tabel `storm`; aturan kilat
  diperluas (horor + badai) + aturan hujan hanya badai.
- `SKILL.md` — bagian baru di akhir, "Cross-section & gaya contoh video
  (addition)" (601 → 657 baris; tidak satu pun baris lama diubah).
- `example/cross_section_demo/story.mjs` + `cross_section_demo.mp4`
  (31,0 detik, 930 frame, 1080x1920, 30 fps, 4.635.093 byte) — demo kisah
  dua biji dengan alat-alat baru.

## Cek visual per beat (demo, render kedua setelah perbaikan)

- **A — lapangan (f60):** petani bertopi menabur di sawah; tanah hijau
  kiri vs bebatuan kanan terbaca; gunung, pohon, batu, bunga lengkap.
  Matahari terpotong setengah di tepi kanan (posisi lama dari demo seed,
  dibiarkan).
- **B — potongan tanah (f300):** langit + lapisan tanah + kantong air
  dalam satu frame, garis tanah jelas; tunas A + akar dangkal kiri;
  biji B sedih (air mata) di atas batu kanan, akar dalam turun sampai
  air; chip "CEPAT TUMBUH" utuh; kalender "HARI 12" di lapisan pasir
  bawah, tidak menutupi apa pun.
- **B — beat perjuangan (f400):** tanah meredup, lubang cahaya di
  sekitar biji B; wajah lelah (mata setengah tertutup, keringat) terbaca;
  akar dalam dengan ujung emas menyala; chip "AKAR DALAM" utuh;
  kalender "HARI 54" di bawah.
- **C — batu retak (f540):** garis retak terlihat di batu; biji B
  bertekad dengan ikat kepala merah terbaca penuh; sparkle saat tunas
  menembus; chip "BATU RETAK" utuh; kalender "HARI 315" di bawah.
- **D — badai (f650):** langit gelap, garis hujan miring di mana-mana di
  ATAS tanah, tanah bersih dari hujan; kedua pohon masih berdiri
  (tumbang mulai f640, selesai f700); batu terbelah dengan celah gelap;
  chip "BADAI" utuh (sedikit menyentuh kanopi pohon B — kosmetik).
- **E — sesudah badai (f880):** pohon A tumbang (batang horizontal,
  kanopi keluar frame kiri — terbaca sebagai pohon tumbang); pohon B
  berdiri tegak; petani melambai dengan wajah tertawa; lowerThird
  "AKAR KUAT — Bukan yang tercepat, yang akarnya terkuat".
- `actioncheck`: "no snapping in any action timeline", top speed
  1,25 m/s. `ffprobe`: 31,000 detik.

## Perbaikan dari cek visual (hanya demo + 1 baris engine)

1. `example/cross_section_demo/story.mjs` — chips x 830 → 640
   (alasan: chip digambar dari x ke kanan; "CEPAT TUMBUH" terpotong di
   tepi kanan frame).
2. `example/cross_section_demo/story.mjs` — `dayCounter` (540, 640) →
   (540, 1780), size 130 → 120 (alasan: menutupi wajah biji B dan batu;
   kini di lapisan pasir bawah yang kosong).
3. `example/cross_section_demo/story.mjs` + `engine/genres.js` —
   `applyGenre(..., { rain: false })` lalu `rainFrame` dengan clip
   `g.rect(0, 0, 1080, surfaceY)` (alasan: hujan preset jatuh menembus
   tanah; kini hujan hanya di atas garis tanah). Perubahan engine:
   kondisi `if (o.rain !== false && (P.rain || o.rain))` di `applyGenre`
   + impor `rainFrame` di story.
4. Render ulang setelah perbaikan (segmen lama dihapus dulu sesuai
   gotcha cache renderer).

## Keterbatasan

- `soilCut` sebagai sprite 3D hanya latar statis; shot potongan tanah
  penuh tetap memakai `cutaway()` di ruang layar (bukan View 3D).
- Hujan hanya garis primitif (tanpa percikan di tanah atau genangan);
  kilat hanya flash + garis petir dari genre horor (tanpa suara petir —
  audio demo tidak dirender, seperti demo seed v1.7).
- `dayCounter` menghitung naik di tiap irisan sama panjang — lompatan
  54 → 212 memakan waktu sama dengan 2 → 3 (sengaja, sesuai contoh).
- Pohon tumbang di demo lapangan (blok E) kanopinya keluar frame kiri;
  di shot potongan tanah (blok D) kedua pohon masih muat penuh.
- Wajah biji digambar langsung (bukan `CH_FACES`) — emosi terbatas pada
  4 mood; ekspresi lain perlu item baru.
