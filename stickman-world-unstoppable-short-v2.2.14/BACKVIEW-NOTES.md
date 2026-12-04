# Benda dilihat dari belakang — catatan (v1.4, 27 Nov 2026)

Bagian ini menyelesaikan sistem tampak belakang dari 80% ke 100%. Sembilan
benda sudah punya tampak belakang asli sejak v3.3; yang ditambahkan di sini
adalah dokumentasi, bukti visual yang rapi (test sheet), dan pengemasan.

## Yang ditambahkan

- Bagian baru di `SKILL.md` ("Props seen from behind (addition)", di akhir
  file; tidak satu baris lama pun diubah): daftar 9 benda dan isi tiap tampak
  belakang, `drawThingView` + `ILL_HAS_BACK`, aturan sisi mana yang terlihat
  kamera, cara memakai `holdProp` / `heldView` / `thingV`, fallback cermin
  untuk kind tanpa tampak belakang asli (termasuk 9 properti v1.3), dan
  checklist tampak belakang.
- Tool baru `tools/backviewsheet.mjs` (`node tools/backviewsheet.mjs
  [outdir] [painted|toon]`): merender tiap benda dua kali — depan dan
  belakang berdampingan — dan menulis `backview-sheet.webp` (9 pasang) plus
  satu `backview-<kind>.webp` per benda ke `example/backview_demo/`.
- Gambar test sheet di `example/backview_demo/` (10 file WebP) ikut terkirim
  dalam paket sebagai bukti.

## Hasil cek visual per benda (test sheet, 27 Nov 2026)

Semua 9 pasang dilihat satu per satu (gambar per benda + lembar ringkasan).
Tidak ada teks yang terbalik di mana pun.

1. **phone** — depan: layar biru, jam "12:30", ikon aplikasi; belakang: panel
   gelap, modul 3 kamera + lampu flash, logo. Bagus. (Satu perbaikan: lihat
   bawah.)
2. **tablet** — depan: layar + ikon; belakang: panel abu-abu, kamera belakang
   (titik hitam kiri atas), logo. Bagus.
3. **laptop** — depan: layar + keyboard; belakang: tutup polos berlogo, alas
   tanpa tombol. Bagus.
4. **tv** — depan: layar gradasi senja + kaki; belakang: panel gelap, kotak
   port (titik merah, kuning, biru). Bagus.
5. **chair** — depan: kursi berslat dua bilah + kaki; belakang: sandaran panel
   penuh bergaris jahitan. Bagus.
6. **sofa** — depan: sofa merah muda, sandaran tangan, bantal duduk; belakang:
   panel belakang polos bergaris jahitan + kaki. Bagus.
7. **signboard** — depan: label "AWAS" terbaca benar (tidak terbalik) + 4
   baut; belakang: kayu polos bergaris papan + baut, tanpa label. Bagus.
8. **car** — depan: lampu depan menyala, gril, plat depan kosong; belakang:
   lampu rem, kaca belakang, plat "B 1234 XY" terbaca benar (tidak
   terbalik). Bagus.
9. **book** — depan: sampul merah, label judul emas, pita penanda, halaman di
   bawah; belakang: sampul belakang polos, stiker barcode (6 garis) di kiri
   bawah, punggung buku di kanan. Bagus.

## Perbaikan (1)

- **Jam HP depan meluber** (`engine/illustrate.js`, baris 499): jam "12:30"
  digambar dengan font bold 40px, padahal layarnya hanya selebar 92 unit —
  teks meluber ke kiri dan kanan layar (angka "1" terpotong di tepi kiri).
  Diperbaiki dengan mengecilkan font jam menjadi bold 30px; jam sekarang
  muat penuh di dalam layar dengan jarak di kedua sisi. Diverifikasi ulang
  dengan render HP depan ukuran penuh dan test sheet yang dibuat ulang.
  Perbaikan ini hanya menyentuh satu angka font; tidak ada gambar lain yang
  berubah. Video demo `actions_demo.mp4` (31 detik) dirender sebelum
  perbaikan ini, tetapi jam di dalam adegan hanya selebar ~8 px sehingga
  perbedaannya tidak terlihat di video; render ulang berikutnya akan
  mengambil perbaikan ini secara otomatis.

## Bukti adegan (demo)

Frame 600 dari `example/actions_demo/actions_demo.mp4` (31 detik) diperiksa
ulang: anak kiri (menghadap kamera) memegang HP yang tampak BELAKANG-nya
(panel gelap + kamera), anak kanan berhijab (membelakangi kamera) memegang HP
yang tampak LAYAR-nya ("12:30" + ikon), chip "LAYAR TERLIHAT" benar, hijab
tetap proporsional (perbaikan v1.2 utuh), dan kelas sudah didandani (papan
tulis, poster, jam dinding, rak buku — v1.3 utuh).

## Yang tidak disentuh

- 9 properti baru v1.3 (desk, blackboard, poster, bookshelf, lamp, bench,
  fence, bed, plant) TIDAK digambari tampak belakang asli — mereka memakai
  fallback cermin, dan SKILL.md memperingatkan agar kind berteks (misalnya
  papan tulis) tidak ditampilkan dari belakang. Itu di luar tugas ini.
- Tidak ada file engine lain yang diubah; tidak ada baris SKILL.md lama yang
  diubah.
