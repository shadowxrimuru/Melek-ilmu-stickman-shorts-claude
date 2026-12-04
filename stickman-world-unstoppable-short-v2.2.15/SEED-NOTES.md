# Seed cycle — notes (v1.7 addition)

Paket siklus biji: skill sekarang bisa membuat video edukasi siklus biji —
petani berjalan melewati sawah sambil menabur biji, lalu biji tumbuh tahap
demi tahap menjadi padi (atau pohon). Lihat `references/seed-cycle.md` untuk
panduan lengkap dan `example/seed_demo/seed_demo.mp4` (31 detik) untuk contoh.

## Yang ditambahkan

- `engine/illustrate.js` — 7 item baru di bagian `// seed cycle (v1.7)`
  (sebelum wrapper kartu generik): `seed`, `sprout`, `riceYoung`,
  `riceGrown`, `riceRipe`, `sapling`, `paddyField`, plus helper bersama
  `ilRiceClump`. Tidak ada baris lama yang diubah.
- `engine/anim.js` — 2 helper baru: `growStage(f, f0, f1, n)` (tahap tumbuh
  + ease di dalam tahap) dan `seedFall(f, f0, dur)` (biji jatuh dengan
  percepatan, mendarat di `t = 1`). Keduanya diverifikasi dengan node
  sebelum dipakai.
- `references/seed-cycle.md` — baru: tahap siklus padi dan pohon, cara
  memakai tiap item + helper, cara menyusun adegan, contoh shot plan.
- `references/illustration-library.md` — baris katalog "Seed cycle (v1.7)".
- `references/scene-dressing.md` — preset lokasi baru **Sawah** + tabel
  "Seed cycle kinds (v1.7)".
- `SKILL.md` — bagian baru di akhir: "Seed cycle / Siklus biji (addition)"
  + contoh pemakaian + "Seed cycle checklist". Tidak ada baris lama yang
  diubah (baris 1–539 identik dengan v1.6).
- `example/seed_demo/story.mjs` + `example/seed_demo/seed_demo.mp4` —
  demo baru, 31,0 detik, 1080×1920, 30 fps, genre edukasi.

## Hasil cek visual per tahap (demo, dari frame render engine)

- **Biji (seed)** — butir gabah emas kecil dengan garis sekam; terlihat di
  tangan petani saat menabur dan sebagai titik emas di tanah setelah jatuh.
  Di tahap tumbuh awal biji memang kecil — sengaja, karena biji memang
  kecil; bedanya dengan kecambah terlihat saat daun muncul.
- **Kecambah (sprout)** — dua daun hijau muda + batang + gundukan tanah;
  jelas berbeda dari biji (f400 demo).
- **Padi muda (riceYoung)** — kipas daun hijau terang, lebih besar dan
  lebih lebar dari kecambah (f470).
- **Padi dewasa (riceGrown)** — rumpun lebih tinggi dan lebih gelap, lebih
  banyak anakan (f540).
- **Padi menguning (riceRipe)** — batang emas dengan malai bulir yang
  terkulai; sangat berbeda dari semua tahap hijau (f600).
- **Anakan pohon (sapling)** — batang tipis + tajuk bundar kecil; jelas
  berbeda dari `tree` dewasa (f800).
- **Pohon dewasa (tree)** — tajuk besar penuh di akhir blok pohon (f880).
- **Sawah (paddyField)** — petak air + pematang + baris rumpun; di demo
  petak-petaknya dibangun dari quad air/pematang (lihat catatan di bawah)
  karena sprite kartu `paddyField` terlalu besar untuk foreground dekat
  kamera; sprite-nya sendiri terverifikasi di lembar uji ilustrasi
  (`tools/illsheet.mjs`).
- **Petani menabur** — jalan 3 segmen (0,5 m / 1,1 m / 0,8 m) dengan
  `walkAlong`, berhenti di 3 titik tabur, lengan `wave` + biji jatuh
  berurutan (3 biji per titik, jeda 5 frame). `actioncheck`: "no snapping
  in any action timeline", kecepatan puncak 0,86 m/s.
- **Timeline + counter** — timeline 5 tahap (BIJI Hari 0 → MENGUNING
  Hari 120) terbaca semua; counter 100 → 120 muncul di akhir blok padi
  saat menguning.

## Perbaikan dari cek visual (hanya demo, `example/seed_demo/story.mjs`)

1. Kartu judul "SIKLUS BIJI" sempat menutupi wajah petani → dipindah ke
   kanan-atas (700, 760, wpx 520).
2. Kupu-kupu sempat menutupi mata petani → dipindah ke langit kanan-atas
   (1.3, 2.2, 0.3); kini hanya menyentuh tepi matahari.
3. Label timeline sempat tertutup pagar dan rumpun padi belakang → pagar
   dihapus dari demo, rumpun belakang hanya di sisi kanan, timeline
   digeser ke atas (y 780, h 540).
4. Counter hari sempat mencapai 120 padahal tanaman masih kecambah
   (durasi default 36 frame) → counter hanya jalan di akhir (100 → 120,
   dur 56).
5. Lahan depan sempat berupa lumpur kosong yang luas → air diperpanjang
   sampai z = 8 dengan pematang di z 2,5 dan 5,0; sprite `paddyField` di
   foreground dihapus karena menutupi kaki petani dan mengambang di
   horizon saat dipindah ke belakang.
6. Tidak ada perubahan pada engine ilustrasi dari cek visual — semua item
   terbaca baik sejak lembar uji pertama.

## Keterbatasan

- Tahap biji di time-lapse memang kecil (skala 0,12) — kalau butuh biji
  yang lebih menonjol, pakai `seed` sebagai sprite terpisah dengan skala
  lebih besar, bukan lewat `growStage`.
- `paddyField` sebagai sprite kartu paling cocok di midground (z −2…
  −3,5) atau sebagai petak latar; untuk foreground dekat kamera pakai
  quad air + pematang seperti di demo (lihat `references/seed-cycle.md`,
  "membangun sawah dari quad").
- Demo ini tanpa stem audio (render senyap, sesuai desain); musik genre
  edukasi (ukulele_folk, 96 bpm) tinggal ditambahkan lewat
  `tools/audio_engine.py` seperti demo genre.
- Tahap padi memakai hari generik (0/7/30/60/120) — varietas padi tertentu
  bisa berbeda; sesuaikan sub-label timeline bila perlu.
