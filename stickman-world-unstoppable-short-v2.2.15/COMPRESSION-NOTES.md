# Kompresi Gambar + Audio (v1.18)

Target Ade (28 Nov 09:45 WIB): total gambar + audio ~1–2 MB, tapi harus
tetap terbaca oleh Claude (gambar: bentuk/label/pose dikenali; audio:
tetap bisa di-mix/diputar). **Tercapai: 1.799.457 byte (1,72 MiB).**

## Yang diubah — dan yang TIDAK

SEBELUM mengubah format apa pun, tiap nama file di-grep di seluruh kode:
**tidak ada** file gambar/audio ini yang dibaca kode sebagai input.
Semuanya murni referensi/contoh (lembar test sheet + stem audio contoh).
Satu-satunya referensi kode adalah komentar di `engine/genres.js:190`
(contoh baris perintah `mix.py`) — bukan pembacaan file.

## Gambar: 23 PNG → WebP lossy q80, skala 50%

Metode: `tools/compress_media.mjs` membuat 5 kandidat per file (WebP q80
@100%/75%/50%, WebP q85 @75%, PNG-8 palet @100%), lalu tiap kandidat
dibaca sendiri dan dipilih yang terkecil yang MASIH TERBACA. Semua 23
file lolos di q80 @50% — tidak ada satu pun yang harus dipertahankan
aslinya. Alasan 50% cukup: semua sheet adalah seni vektor warna-datar
dengan bentuk besar; label terkecil (nama kostum/prop, ~26 px di ukuran
penuh) masih terbaca di ~13 px — dicek langsung lewat montage
perbandingan s100/s75/s50 untuk 8 sheet berlabel (face, front, back,
pose, check-rows34/78, backview-sheet, prop-sheet) + 2 single
(book, soil-block).

| file | sebelum (byte) | sesudah (byte) | hemat |
|---|---|---|---|
| backview_demo/backview-book.webp | 71.035 | 2.986 | 96% |
| backview_demo/backview-car.webp | 53.830 | 3.906 | 93% |
| backview_demo/backview-chair.webp | 43.423 | 3.202 | 93% |
| backview_demo/backview-laptop.webp | 39.043 | 2.830 | 93% |
| backview_demo/backview-phone.webp | 44.630 | 3.426 | 92% |
| backview_demo/backview-sheet.webp | 459.787 | 27.218 | 94% |
| backview_demo/backview-signboard.webp | 47.222 | 3.246 | 93% |
| backview_demo/backview-sofa.webp | 42.674 | 2.446 | 94% |
| backview_demo/backview-tablet.webp | 44.156 | 2.842 | 94% |
| backview_demo/backview-tv.webp | 69.303 | 2.364 | 97% |
| char3d_demo/back-sheet.webp | 597.275 | 61.282 | 90% |
| char3d_demo/face-sheet.webp | 300.130 | 52.660 | 82% |
| char3d_demo/front-sheet.webp | 690.477 | 72.072 | 90% |
| char3d_demo/pose-sheet.webp | 168.356 | 17.158 | 90% |
| prop3d_demo/check-rows1011.webp | 296.262 | 28.808 | 90% |
| prop3d_demo/check-rows34.webp | 600.790 | 51.232 | 91% |
| prop3d_demo/check-rows78.webp | 765.732 | 57.496 | 92% |
| prop3d_demo/prop-sheet.webp | 2.516.695 | 204.852 | 92% |
| prop3d_demo/prop-strip-0.webp | 870.696 | 79.420 | 91% |
| prop3d_demo/prop-strip-1.webp | 835.366 | 75.976 | 91% |
| prop3d_demo/prop-strip-2.webp | 1.086.968 | 84.778 | 92% |
| prop3d_demo/prop-strip-3.webp | 334.867 | 35.018 | 90% |
| prop3d_demo/soil-block.webp | 101.851 | 7.922 | 92% |
| **TOTAL gambar** | **10.080.568** | **883.140** | **91,2%** |

Catatan: `prop-sheet.webp` (2.516.695 → 204.852) adalah file terbesar
dan tetap terbaca penuh di 1620×6240 — semua 74 prop + labelnya
dikenali. `soil-block.webp` dulu dipertahankan aslinya di v1.16 karena
versi lossless-optimalnya 1,4% LEBIH besar; versi lossy q80 @50% ini
92% lebih kecil dan tetap terbaca (akar + biji + batu + tunas jelas).

Generator sheet (`tools/char3dsheet.mjs`, `tools/prop3dsheet.mjs`,
`tools/backviewsheet.mjs`) tetap menulis `.png` — setelah regenerasi,
jalankan lagi `node tools/compress_media.mjs`, baca kandidatnya, dan
ganti `.png` dengan `.webp` terpilih. Dokumen yang merujuk path lama
sudah diperbarui: `SKILL.md`, `BACKVIEW-NOTES.md`,
`references/characters-3d.md`, `references/props-3d.md`,
`WASM-NOTES.md` (catatan v1.16 diberi kualifikasi v1.18).

## Audio: 6 mp3 192k → 96k (nama + path sama)

| file | sebelum (byte) | sesudah (byte) | durasi |
|---|---|---|---|
| genre_demo/audio/cinematic/out/music.mp3 | 279.981 | 140.013 | 11,6 dtk (identik) |
| genre_demo/audio/cinematic/out/sfx.mp3 | 279.981 | 140.013 | 11,6 dtk (identik) |
| genre_demo/audio/comedy/out/music.mp3 | 255.789 | 127.917 | 10,6 dtk (identik) |
| genre_demo/audio/comedy/out/sfx.mp3 | 255.789 | 127.917 | 10,6 dtk (identik) |
| genre_demo/audio/horror/out/music.mp3 | 255.789 | 127.917 | 10,6 dtk (identik) |
| genre_demo/audio/horror/out/sfx.mp3 | 255.789 | 127.917 | 10,6 dtk (identik) |
| **TOTAL 6 mp3** | **1.591.512** | **791.694** | — |

3 voice mp3 (`audio/*/voice.mp3`, ~32k, total 124.623 byte)
**dipertahankan apa adanya** — sudah kecil, tidak ada yang bisa dihemat
berarti. Opus tidak dipakai: `tools/mix.py` mendekode via ffmpeg dan
alur yang ada memakai mp3 — mengganti format berarti mengganti path di
dokumen + risiko kompatibilitas tanpa manfaat.

## Verifikasi mix (end-to-end, `tools/mix.py`)

- `mix.py` dengan stem 96k: selesai tanpa error, output 10,00 dtk
  (horor) dan 11,00 dtk (cinematic) — sama dengan durasi voice.
- Mix dengan voice bisu (placeholder asli) menghasilkan output nyaris
  senyap (mean −91,0 dB) — **ini perilaku lama, bukan akibat kompresi**:
  `mix.py` menaikkan musik relatif ke RMS voice, dan voice-nya memang
  bisu. Dibuktikan dengan meng-mix file ASLI 192k dari paket v1.17:
  hasil identik (−91,0 dB, angka RMS yang sama persis).
- Mix dengan voice bernada (sine 440 Hz, 10 dtk) sebagai pengganti:
  musik tepat −6,02 dB vs voice (targetnya), SFX −17,24 dB, output
  mean −23,6 dB / max −12,9 dB — alur mix berfungsi penuh dengan
  stem 96k.
- File 96k sendiri berisi audio asli: `volumedetect` pada
  horror `music.mp3` (96k) menunjukkan max −1,6 dB.

## Total akhir

| | sebelum (byte) | sesudah (byte) |
|---|---|---|
| 23 gambar | 10.080.568 | 883.140 |
| 6 mp3 out | 1.591.512 | 791.694 |
| 3 voice mp3 | 124.623 | 124.623 (tidak diubah) |
| **TOTAL** | **11.796.703** | **1.799.457 (1,72 MiB)** |

**Target 1–2 MB: tercapai.** Tidak ada file yang dipertahankan aslinya
karena rusak — semua 23 gambar lolos di q80 @50% dan semua audio lolos
di 96k.
