# Melek Ilmu Stickman Shorts — Claude Skill

Skill Claude untuk membuat video short animasi vertikal (9:16) bergaya stickman 3D — karakter berkepala bundar, pipi merona, dan dunia kartun 3D — untuk channel **Melek Ilmu**.

> **English summary:** A Claude skill for producing vertical (9:16) animated stickman shorts with cute 3D characters — idea, script, narration, and a finished MP4 — built from the real production workflow of the Indonesian educational channel Melek Ilmu.

## Isi repo

- `stickman-world-unstoppable-short-v2.2.14/` — skill versi **v2.2.14** (terbaru):
  - `SKILL.md` — panduan utama skill (alur intake → ide → naskah → bangun video → render + finish)
  - `engine/` — mesin render 3D (Node.js, tanpa GPU) beserta kamera, karakter, dan motion graphics
  - `tools/` — perkakas pendukung (audio, render, QA frame, pengukur gerak)
  - `references/` — catatan pola: kamera, karakter, properti 3D, genre, dan pola video
  - `example/` — contoh cerita demo

Nama folder dan nama di dalam skill dipertahankan apa adanya (`stickman-world-unstoppable-short-v2.2.14`).

## Yang bisa dibuat skill ini

- Video edukasi singkat (matematika, adab, motivasi agama, dan lainnya) format 9:16
- Dialog dua karakter (tanya-jawab) dengan suara yang berbeda tiap karakter
- Video perbandingan layar belah dua (VS explainer)
- Adegan sholat dengan gerakan takbir sampai salam (v3.7+ / v2.2.14)
- Karakter 3D dengan kostum, topi, rambut, ekspresi, dan pose yang beragam
- Motion graphics, teks kinetik, dan lip-sync mengikuti narasi
- Render tanpa GPU (fallback renderer Node.js)

## Aturan khas skill ini

- **Kerapian karakter (v2.2.14):** semua karakter — anak kecil sampai orang tua — harus rapih; yang tidak rapih dihapus, bukan dibiarkan. Rambut tersisir rapih; saat sholat, karakter lelaki memakai kopeah + sarung.
- **Perlihatkan barangnya:** saat menjelaskan sesuatu, tampilkan bendanya, bukan cuma dibicarakan.
- **Tidak ada yang melayang:** karakter duduk di kursi, rambut menempel di kepala, pohon yang jadi fokus memperlihatkan akarnya.
- **Tanpa judul di dalam video** dan tanpa penyebutan nomor episode di audio.
- Video ditutup dengan pertanyaan ke penonton + ajakan menulis di kolom komentar.

## Cara memakai

1. Pasang folder `stickman-world-unstoppable-short-v2.2.14` sebagai skill di Claude (atau impor berkas `.skill` dengan nama yang sama).
2. Minta Claude membuat video short: beri topik, dan skill akan memandu dari ide, naskah, narasi, sampai render MP4.
3. Render memakai Node.js; tanpa GPU tetap bisa lewat fallback renderer.

## Catatan

- Aset biner lengkap (33 file: lembar referensi `.webp`, contoh audio `.mp3`, dan modul `.wasm`) disimpan sebagai teks **base64** (file `.b64` di samping file aslinya) karena jalur unggah snapshot hanya menerima file teks. Pulihkan dengan satu perintah dari root repo: `node restore-assets.mjs` (butuh Node.js saja, tanpa dependensi). File `.b64` tidak dihapus. `meshgen.wasm` juga bisa dibuat ulang dari `engine/wasm/meshgen.ts` dengan AssemblyScript — lihat `engine/wasm/build.mjs`.
- Skill ini terus diperbaiki versi demi versi; hanya penambahan yang dilakukan, tidak ada bagian lama yang dihapus.

## Kredit

Dibuat dan dipakai untuk channel **Melek Ilmu** (GitHub: [@shadowxrimuru](https://github.com/shadowxrimuru)).
