# Item 9 v2 — Kode VS Explainer (meter/stamp/slider + layout + pose berpikir)

Status: SELESAI (kode + demo dirender + QA). Detail lengkap di laporan agen
pembangun. Ringkasnya:

## File baru (di work copy v2, BUKAN di paket v1.20)
- `engine/vs.js` — komponen reusable (screen-space 1080x1920, dipanggil
  setelah `Stage.flush()`):
  - `drawVsMeter(g, {x,y,w,h,level,label,color?})` — baterai, warna
    hijau ≥60 / kuning 30–59 / merah <30, angka % di tengah, label kecil
    di bawah. Posisi SELALU di atas kepala / di bawah karakter.
  - `drawVsStamp(g, {text,x,y,size,rot,f,f0})` — stempel miring, pop-in
    back-ease ~9 frame + goyang meluruh, lalu menetap. Digambar SETELAH
    `drawHud` supaya menimpa panel judul (bukan tertutup panel).
  - `drawVsSlider(g, {x,x1,y,pos,left,right,center,avoid?})` — dua ujung +
    penanda tengah; kalau `avoid {top,bottom}` (zona wajah) terlanggar,
    slider otomatis didorong ke bawah zona wajah. Default y 1620
    (di bawah kaki karakter split ~1472).
  - `VS_SAFE` — area aman Arifin: x 100..980, y 220..1500, pita teks
    1250..1420, dagu ≤1235.
- `example/vs_demo/story.mjs` — demo "Pagi vs Malam" (30 dtk, 900 frame,
  9 beat × 100 frame, 1 segmen per beat). Topik orisinal (bukan EPS 35,
  bukan trik Tambah Pinter). Mode B: kamera diam per beat, cut antar-beat.
- `think_test.mjs`, `vs_stills.mjs` — alat cek still (scratch, JANGAN masuk paket).

## File diubah (MINIMAL, hanya penambahan / satu baris)
- `engine/chars.js` — SATU baris: `CH_POSES.think` tangan dari (338,452)
  ke (328,410) — siku 147° → 119°, kait J hilang, tangan menopang dagu,
  mulut tetap terbaca. Pose lain TIDAK disentuh.
- `fallback/kit.mjs` — HANYA append di akhir file: `VS_SAFE`, `VS_DIM`
  (0.45), `VS_CAM` (focus/split), `vsSplit({active})` (sky/ground/divider/
  dim/idle), `vsFocus({side})`. Fungsi lama TIDAK diubah.
- TIDAK disentuh: `fallback/r3d.mjs`, `engine/mesh3d.js`, `engine/paint.js`,
  paket v1.20 + 21 paket lama, file `.skill` asli.

## Cara kerja vsSplit (aturan 1–7 VS-EXPLAINER-NOTES.md)
- `activeSide` per beat → `dim(g)` setelah flush: overlay gelap
  rgba(12,12,28,0.55) + composite 'saturation' (abu-abu) → sisi non-aktif
  terang ~0.45 + desaturasi; strip 16 px di sekitar divider dibiarkan.
- Divider = strip screen-space setinggi layar di dividerX, digambar
  SEBELUM flush (di belakang karakter); lantai dibelah di dunia x = 0
  yang terproyeksi tepat di dividerX — satu sistem geometri.
- `idle(g, f, side)`: hiasan pudar sisi non-aktif (burung + matahari pagi /
  bintang malam berkelip).
- Split default: karakter x ±0.8, skala 0.9 (di dalam margin aman, divider
  bersih). Focus: kamera VS_CAM.focus, karakter tengah penuh.
- Meter adalah HUD (digambar setelah dim) — datanya tetap terbaca terang
  sementara adegan sisi non-aktif redup; sama seperti panel judul.

## Demo (BUKAN bagian paket — video demo tidak masuk paket)
- `out/vs_demo/silent.mp4` (30 dtk, 1080x1920, 30fps, blur 2)
- Salinan final: `~/workspace/your_files/demo-vs-v2.mp4`
  (4.859.713 byte, sha256 1552bd80…, identik dengan silent.mp4)
- QA: `tools/frame_qa.py` (Mode B: hold diam = kehendak; yang dicek 0 hitam/
  putih tak disengaja + 0 POP) + cek visual 9 frame (satu per beat) +
  5 frame batas beat & animasi stempel dari video final.
- Hasil frame_qa.py (28 Nov 22:29 WIB): 900 frame, 0 hitam, 0 putih,
  0 POP, verdict CHECK — semata karena 6 frozen span (79/81/81/44/81/81
  frame di f15-93, f213-293, f313-393, f550-593, f613-693, f713-793).
  Itu KEHENDAK Mode B (kamera diam per beat; LOOK-MATCH-NOTES.md §5:
  frame_qa TIDAK dipakai menuntut creep di Mode B). Semua span berada
  di DALAM beat (tidak ada yang menyeberang batas beat → cut bersih).
  Beat 2/5/9 tidak ter-flag (MAD di atas ambang karena latar terang /
  gelembung / cheer). Laporan: `~/workspace/your_files/qa-vs-demo-v2.json`
  + `qa-sheet-vs-demo-v2.jpg`.
- Cek visual video final (frame n): judul n50 ✓, transisi judul n98→n100
  ✓ (judul lama memudar habis sebelum judul baru pop-in kecil — tidak ada
  dua judul bersamaan; residu blur ~2% di n99, tak terlihat), meter n150
  (90% hijau) ✓, n250 (35% kuning) ✓, n350 dua meter + redup kanan ✓,
  think n450 ✓ (tangan di dagu, tanpa kait), stempel n525 (overshoot
  pop-in) → n550 (menetap) ✓, slider n600/n650 ✓ (di bawah kaki, label
  SEIMBANG), meter n750 (80% hijau) ✓, penutup n850 cheer ✓.
  Divider tidak membelah karakter di semua frame split; karakter utuh di
  dalam frame; judul tidak bertumpuk; label tidak menempel rambut.

## Bug yang ketemu saat membangun (jujur)
1. Stamp pertama kali digambar SEBELUM drawHud → tertutup panel judul,
   hanya sudutnya mengintip. Pindah ke SETELAH drawHud.
2. Subtitle panjang meluber keluar bar (lebar bar di-cap 960 px sementara
   teks ~1000 px). Font kini mengecil otomatis sampai muat (min 28 px).
3. Awan + pohon di beat fokus terpotong tepi (gumpalan putih/hijau di
   sudut) → dihapus dari beat fokus; pohon tetap di beat split (membingkai).
4. Matahari/bulan split setengah tertutup panel judul (y 4.4) → turun ke
   y 3.2, kini utuh.
5. Render pertama crash di frame -0.25: blur memanggil renderFrame dengan
   f pecahan negatif → BEATS[-1] undefined. renderFrame kini clamp f ke
   0..TOTAL-1 di baris pertama.
6. Karakter split awal (x ±1.15, skala 0.8) terlalu kecil + jauh dari
   divider → diubah ke ±0.8 / 0.9, masih di dalam margin aman.
