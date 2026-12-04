# Look v2 — Laporan Terukur (ITEM 1+2 V2-PLAN.md)

Dikerjakan di scratch `v2-scratch/look/` (salinan work copy v1.20).
Target: REF-MEASURE-NOTES.md (video referensi asli, malam) — Y' p50 ~0,39,
colourfulness ~56, lit C* p90 ~44, vignette ~0,71, black point ~(23,10,18),
ink ~1%. Baseline: mood demo v1.18 (Y' p50 0,731, colourfulness 85,4,
C* p90 69,6, vignette 1,39, black (15,6,12), ink 0,051; 5 frozen span
dtk 24,9–29,5).

## File yang diubah (HANYA tambah/ubah minimal — 0 file dihapus)

### fallback/r3d.mjs
- `INK`: '#171316' → '#2b2226' (Y' ~0,14 — garis tidak lagi dihitung ink).
- `View.poly` default `lw`: 4 → 3.
- `View.shadeK`: rentang 0.68..1.08 → 0.68..1.00 (0.84 + 0.16·tanh) —
  highlight tidak lagi di-boost +8%; catatan: fungsi cahaya ini ternyata
  tinggal di r3d.mjs (View), bukan di mesh3d.js.
- BARU `GRADE` + `grade(g, o)`: grade akhir 4 pass (dipanggil TERAKHIR di
  renderFrame, setelah HUD/subtitle): (1) multiply `mul`; (2) lighten floor
  `lift`/`liftA` — lantai black point hangat; (3) saturation blend `desat`;
  (4) vignette radial multiply `vig`/`vigR`. Default final:
  `{ mul: 1.0, lift: '#170a12', liftA: 1.0, desat: 0, vig: 0.15, vigR: 0.55 }`.

### engine/mesh3d.js
- `Mesh.add` default `lw`: 4 → 3 (garis mesh lebih tipis).

### engine/paint.js
- Tekstur paling gelap diangkat: planks (potongan/sambungan/paku),
  rotten (lubang busuk + guratan) — dari Y' ~0,05 ke ~0,10–0,13.

### BARU example/look_v2_demo/story.mjs
- Demo "Pulang di Bawah Bulan" (cerita + karakter kita: Dito anakLaki,
  Nenek nenek), 930 frame / 31 dtk, senja→malam. 4 shot, kamera camFromKeys
  + creep 0,0022 di semua shot (tidak ada hold beku). Tanpa panel headline
  navy besar; hanya pill judul + subtitle terang (rgba(64,52,66,.85)).
  Bintang berkelip + kunang-kunang + lampu berkedip = piksel selalu bergerak.
- NAPAS IDLE (temuan agen starter item 7, diterapkan atas instruksi parent
  22:50 WIB): `breath(f, seed)` = 0,0055·sin(f·0,12 + seed·1,7) sebagai `dy`
  sprite di `put2d` — kartu naik-turun ~5 px terus-menerus, bayangan tetap
  di tanah. Creep kamera saja TIDAK cukup (sub-piksel tak terdeteksi
  frame_qa di 180x320).
- CUT BERSIH (bug ketemu di sheet sbs): keputusan diskrit (shot, kamera,
  lampu, subtitle, darkness) memakai `fr = Math.round(f)`, gerakan kontinu
  tetap memakai f pecahan — lihat § Bug no. 8.

### BARU stills.mjs (alat bantu tuning, di scratch saja)
- Render still 540x960 dari story; `--grade mul,liftA,desat,vig` untuk
  mencoba parameter grade tanpa render ulang adegan.

## Angka ukur (16 still, tiap ke-60 frame, 540x960)

| Metrik | Target | Ungraded v0 | Ungraded r1 | Ungraded r2 | Grade A* | Grade B (final) |
|---|---|---|---|---|---|---|
| Y' p50 | ~0,39 | 0,228 | 0,271 | 0,306 | 0,335 | 0,303 |
| Y' mean | ~0,40 | 0,270 | 0,309 | 0,343 | 0,370 | 0,340 |
| non-ink Y' p5 | ~0,16 | 0,118 | 0,155 | 0,191 | 0,210 | 0,181 |
| Colourfulness | ~56 | 35,7 | 37,7 | 40,2 | 38,6 | 40,0 |
| lit C* p50/p90 | ~26/~44 | 24,2/48,1 | 18,5/42,2 | 20,0/42,2 | 16,9/35,4 | 20,0/42,2 |
| Vignette | ~0,71 | 0,640 | 0,705 | 0,779 | — | 0,700 |
| Black point | (23,10,18) | (20,8;17,4;26,9) | sama | sama | — | (23,0;17,3;26,8) |
| Ink frac | ~0,01 | 0,017 | 0,014 | 0,014 | 0,000 | 0,014 |

\* Grade A = screen lift (SALAH — lihat bug di bawah); Grade B = lighten floor.
r1 = palet diterangkan (langit/tanah/jalan/awan lavender, bulan masuk frame);
r2 = palet diterangkan lagi + pohon lebih hijau jenuh.

## Bug / kesalahan yang ditemukan (jujur, aturan Ade)

1. **Screen lift salah alat (grade v1).** Versi pertama grade memakai
   screen blend untuk black point — screen mengangkat midtone juga dan
   mendorong ink ke 0,000 (tidak ada hitam sama sekali) + C* p90 jatuh
   ke 35,4. Diperbaiki: ganti ke `lighten` (per-channel max = lantai
   black point, midtone tidak tersentuh). Ink kembali 0,014.
2. **Bulan tidak terlihat di shot B (still f0300 pertama).** Bulan di
   x=3,4 jatuh di luar frame (azimuth ~10° vs setengah fov horizontal
   ~11,6°). Dipindah ke x=1,2; awan penutup ikut (drift 1,2→3,8).
3. **Awan putih siang di malam hari.** `thing3d('cloud')` default putih
   polos — diberi `color: '#8a84a0'` (lavender keabu-abuan).
4. **Lentera melayang (shot D).** Posisi awal [3,0; 0,9; -1,6] tidak
   menempel apa-apa; dipindah ke [3,9; 0,9; -2,0] menempel dinding rumah.
5. **Demo terlalu gelap vs target.** Palet malam awal Y' p50 0,228 —
   jauh di bawah target 0,39. Dua ronde pencerahan palet hanya sampai
   0,306. Penyebab: adegan jalan malam luar ruang (langit gelap besar)
   vs referensi yang penuh dinding batu terang + api. TIDAK dipaksakan
   jadi siang — dilaporkan apa adanya (lihat § "Yang tidak tercapai").
6. **Black point G/B masih dingin** (17,3/26,8 vs 10/18): lantai lighten
   hanya bisa menaikkan channel di bawah warna lift, tidak bisa
   menurunkan B langit malam yang sudah di atas 18. Perlu pewarnaan
   langit yang lebih hangat (pekerjaan lanjutan, bukan di ronde ini).
7. **Colourfulness jauh dari target** (40 vs 56): adegan kita minim area
   jenuh besar; saturasi tertinggi ada di elemen kecil (baju biru, pohon,
   atap). Desat grade = 0 (tidak diturunkan lagi).
8. **GHOST di cut saat --blur 2 (ketemu di sheet sbs, render ke-2).**
   `render_segments.mjs` me-render sub-frame f±0,125; di batas cut
   (240/480/720) satu sub-frame masih shot lama + satu sudah shot baru →
   rata-ratanya dua Dito + dua subtitle menumpuk di frame 480 (dan 240,
   720). `frame_qa.py` TIDAK menangkapnya (dianggap cut, bukan POP).
   Perbaikan di story: keputusan diskrit memakai `fr = Math.round(f)`,
   gerakan kontinu tetap f pecahan. Render ke-3: frame 480 bersih
   (satu Dito, satu subtitle, bulan terlihat). Pelajaran: blur + multi-shot
   = cek frame cut secara visual, jangan hanya andalkan frame_qa.
9. **Render pertama 33 menit vs render ke-2/3 ~9 menit.** Bukan karena
   kode — CPU VM (1,5 core) diperebutkan agen lain saat render pertama
   (starter agent + Studio Naskah jalan bersamaan). Render ulang di
   jendela sepi: ~0,55 dtk/frame.
10. **Black point video vs still beda.** Still PNG lossless: R tepat 23,0
    (lantai lighten bekerja). Video H.264 yuv420p: (18,5;11,8;19,8) —
    konversi YUV + kompresi menggeser darks beberapa level. Yang
    dilaporkan ke Ade: angka video (yang ditonton), dengan catatan ini.

## Yang tidak tercapai (jujur, angka video final)
- Y' p50 0,278 vs target 0,39 (selisih −0,11; stills 0,303, video 0,278 —
  selisih still-vs-video dari kompresi + sampling frame).
- Colourfulness 35,4 vs 56 (selisih −21).
- Black point hangat sebagian: R 18,5 (video) / 23,0 (still); G/B masih dingin.
- Yang TERCAPAI: vignette 0,745 vs 0,71; C* p90 42,8 vs 44; ink 0,015 vs
  0,01; non-ink p5 0,172 vs 0,16; frozen span 0 (dari 5); 0 POP/hitam/putih.

## Verifikasi akhir (render ke-3, FINAL — dengan napas idle + cut bersih)
- Render penuh: `out/look_v2_demo/silent.mp4` — 31,0 dtk, 1080x1920, 30fps,
  H.264, 7.616.465 byte (render ~9 menit; render pertama 33 menit karena
  CPU VM diperebutkan agen lain). Render ke-2 (tanpa napas, sebelum
  perbaikan cut) dibuang — segmen di-render ulang penuh.
- Ukur (62 frame, tiap ke-15, 540x960): `out/measure_v2_final3.json`.
- QA: `tools/frame_qa.py` → PASS: 0 hitam, 0 putih, **0 frozen span**,
  0 POP (`out/qa-look-v2.json` + `out/qa-sheet-look-v2.jpg`).
- Sheet: `out/sbs-look-v2.jpg` (4 pasang, kiri demo baru, kanan mood v1.18).
- Demo final: `~/workspace/your_files/demo-look-v2.mp4` (nama baru,
  dicek belum ada sebelum disalin).

| Metrik (video final, 62 fr) | Target | Final | Baseline v1.18 | Penilaian |
|---|---|---|---|---|
| Y' p50 | ~0,39 | **0,278** | 0,731 | masih −0,11 |
| Y' mean / p75 | ~0,40 / ~0,49 | 0,307 / 0,353 | 0,652 / — | masih gelap |
| non-ink Y' p5 | ~0,16 | 0,172 | 0,145 | DEKAT ✓ |
| Colourfulness | ~56 | **35,4** | 85,4 | masih −21 |
| lit C* p50 / p90 | ~26 / ~44 | 18,3 / 42,8 | 31,4 / 69,6 | p90 DEKAT ✓ |
| Vignette | ~0,71 | 0,745 | 1,390 | DEKAT ✓ |
| Black point (video H.264) | (23,10,18) | (18,5;11,8;19,8) | (15,6,12) | G/B dekat, R −4,5 |
| Black point (still PNG lossless) | (23,10,18) | (23,0;17,3;26,8) | — | R TEPAT ✓ |
| Ink frac | ~0,01 | 0,015 | 0,051 | DEKAT ✓ |
| Frozen span ≥12f | 0 | **0** | 5 span | TERCAPAI ✓ |
| POP / hitam / putih | 0 | 0 / 0 / 0 | 0 | ✓ |

## Integrasi v2 (packager, 28 Nov 2026 — sesudah laporan di atas)

Grade TIDAK dipanggil per-story: `fallback/render_segments.mjs` kini
menerapkan `grade()` secara sentral sekali per frame hasil komposit
(setelah blur), jadi SEMUA story mendapat look v2 tanpa memanggil
grade() sendiri. Story boleh override lewat `export const GRADE =
{...}` atau melewati grade dengan `export const GRADE = false`.
Akibatnya: pemanggilan `grade(g)` di `example/look_v2_demo/story.mjs`
DIHAPUS saat merge (kalau tidak, demo akan double-grade). Cache
gradien vignette di `r3d.mjs` diubah jadi WeakMap per-context (render
punya dua kanvas: kerja + akumulator blur). Alat stills digeneralisasi
jadi `look_stills.mjs` di root paket (menerapkan grade seperti
render_segments.mjs).

## Ronde tuning v2.1 (29 Nov 2026, ~05:00 WIB) — TIDAK KONVERGEN, GRADE TIDAK BERUBAH

Satu ronde terarah, 4 varian, diukur pada 16 still yang sama (tiap
ke-60 frame demo "Pulang di Bawah Bulan", 540×960, `tools/measure_frames.py`).
Metode: frame ungraded di-render SEKALI, tiap varian diterapkan pada
salinan kanvas (apel-ke-apel), lalu grade default (lift floor +
vignette) di atasnya — urutan sama seperti `grade()` final. Script
tuning sementara di `/tmp/tune-v21.mjs` (bukan bagian skill, sudah
dihapus dari work copy); stills + JSON ukur di `/tmp/tune-v21/`.

**Temuan awal yang membentuk varian:** `mul` TIDAK bisa mencerahkan —
`grey()` di `grade()` meng-clamp ke 255, jadi `mul > 1` = identitas.
Tuas cerah-menengah harus blend baru. Dipilih `overlay` (kurva-S,
paling hemat bayangan dibanding soft-light/screen: di bawah 0,5
per-channel multiply, di atas 0,5 screen) + `saturation` blend
(fill merah S=1, alpha = kekuatan; blend ini menjaga luminansi).
Vignette TIDAK dicoba lagi (v2 sudah membuktikan bukan penyebab).

| Metrik | Target | Base (= GRADE v2) | V1 mid | V2 sat | V3 mid+sat | V4 mild combo |
|---|---|---|---|---|---|---|
| Y' p50 | ~0,39 | 0,293 | 0,355 | 0,283 | 0,344 | 0,323 |
| Y' mean | ~0,40 | 0,341 | 0,402 | 0,335 | 0,395 | 0,373 |
| non-ink Y' p5 | ~0,16 | 0,181 ✓ | 0,217 ✗ | 0,174 ✓ | 0,211 ✗ | 0,200 ✗ |
| Colourfulness | ~56 | 40,0 | 44,9 | 77,0 ✗✗ | 81,6 ✗✗ | 57,0 ✓ |
| lit C* p50 / p90 | ~26 / ~44 | 18,8 / 42,2 ✓ | 18,8 / 32,1 ✗ | 34,5 / 49,4 ✗ | 39,9 / 48,1 ✗ | 25,5 / 42,9 ✓ |
| Vignette | ~0,71 | 0,734 ✓ | 0,767 ✗ | 0,748 ~ | 0,778 ✗ | 0,759 ✗ |
| Black point | (23,10,18) | (23,0;17,3;26,8) R✓ | (25,4;21,3;32,8) ✗ | (25,4;13,3;42,7) ✗ | (28,4;15,9;53,0) ✗ | (25,4;17,8;37,1) ✗ |
| Ink frac | ~0,01 | 0,014 ✓ | 0,011 ✓ | 0,017 ~ | 0,012 ✓ | 0,012 ✓ |

- V1 = overlay grey 0,65 α0,7 saja. V2 = saturation α0,25 saja.
  V3 = keduanya penuh. V4 = overlay grey 0,62 α0,5 + saturation α0,10.
- Base di sini Y' p50 0,293 (bukan 0,303 seperti tabel Grade B di atas)
  — selisih 0,01 dari jalur render still yang sedikit berbeda; semua
  metrik lain reproduksi Grade B persis (colourfulness 40,0; C*
  18,8/42,2; black point identik; ink 0,014). Kesimpulan tidak berubah.

**Bacaan per varian (jujur):**
- V1: Y' p50 naik 0,293→0,355 (tutup 64% jarak ke target) dan Y' mean
  tepat 0,402 — TAPI overlay menghabisi chroma: C* p90 42,2→32,1
  (metrik lolos jadi rusak), non-ink p5 menjauh 0,181→0,217, black
  point B 26,8→32,8, vignette menjauh 0,734→0,767.
- V2: saturation α0,25 TERLALU KUAT — colourfulness 40→77 (overshoot
  +21, lebih besar dari miss awal −16), C* p50 18,8→34,5 dan C* p90
  42,2→49,4 (keduanya lewat target), black point B meledak 26,8→42,7
  (saturation blend menaikkan sebaran channel piksel gelap kebiruan),
  Y' p50 malah turun sedikit (0,283).
- V3: kombinasi penuh = kedua kegagalan sekaligus (colourfulness 81,6;
  black point B 53,0; vignette 0,778).
- V4 (mild combo, varian terbaik): colourfulness 57,0 ≈ target 56 ✓,
  C* p50 25,5 ≈ 26 ✓, C* p90 42,9 bertahan ✓, ink 0,012 ✓ — TAPI
  Y' p50 hanya 0,323 (tutup 31% jarak; masih −0,067 dari target),
  DAN merusak 3 metrik lolos: vignette 0,734→0,759 (menjauh dari
  0,71), non-ink p5 0,181→0,200 (menjauh dari 0,16), black point R
  23,0→25,4 (ketepatan R yang dicapai v2 hilang) + B 26,8→37,1.

**KEPUTUSAN: TIDAK ADOPSI. GRADE default TIDAK BERUBAH** —
tetap `{ mul: 1.0, lift: '#170a12', liftA: 1.0, desat: 0, vig: 0.15,
vigR: 0.55 }` di `fallback/r3d.mjs` (file tidak disentuh ronde ini).
Kriteria adopsi menuntut Y' p50 DAN colourfulness mendekati target
TANPA merusak 5 metrik lolos; tidak satu pun varian memenuhi — V4
yang terbaik pun hanya menutup sepertiga jarak Y' p50 sambil
merusak vignette, non-ink p5, dan black point R. Demo lain TIDAK
perlu di-render ulang (grade sentral tidak berubah).

**Pelajaran / hipotesis berikutnya:**
1. Dua target ternyata TERPISAH: saturasi BISA diperbaiki grade
   (saturation α~0,10 mendaratkan colourfulness 57 + C* p50 25,5
   dengan C* p90 tetap), tapi kecerahan TIDAK BISA — setiap tuas
   cerah-menengah (overlay/soft-light/screen/gamma) mengangkat
   bayangan bersama midtone, jadi non-ink p5, black point, dan
   vignette ikut rusak. Kurva global yang hemat bayangan di bawah
   Y'~0,10 tidak ada di blend canvas standar.
2. Penyebab berikutnya yang paling masuk akal tetap ADEGAN, bukan
   grade — sesuai temuan v2: adegan malam luar ruang butuh lebih
   banyak sumber cahaya terang DI DALAM frame (dinding terang,
   api/lentera besar, langit lebih terang) atau palet yang lebih
   terang, seperti dua ronde pencerahan palet v2 (0,228→0,306).
3. Kalau suatu saat grade saturasi tetap diinginkan: angka kalibrasi
   dari ronde ini adalah saturation α≈0,10 (colourfulness +17,
   C* p50 +6,7, C* p90 +0,7) — TAPI jangan adopsi sendirian tanpa
   ronde uji baru, karena di V4 ia ikut menaikkan black point B
   (+10) dan belum diuji pada demo siang (VS/starter) yang chroma-nya
   sudah tinggi.
4. Bug/kuirk yang ketemu ronde ini: `mul > 1` diam-diam tidak
   berpengaruh (clamp `grey()` ke 255) — siapa pun yang mau
   mencerahkan lewat `mul` akan mengira grade-nya jalan padahal
   tidak; perlu dicatat di `grade()` kalau suatu saat ada pass baru.
