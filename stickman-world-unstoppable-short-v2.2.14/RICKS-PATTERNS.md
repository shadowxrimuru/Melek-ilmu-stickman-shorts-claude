# Pola Cerita Ricks (v2 — DRAFT)

Draf untuk skill stickman v2, 28 Nov 2026. Status: **dokumen saja, belum
diimplementasikan di kode**. Sumber pola:
`ref-ricks-clips/RICKS-STYLE-MASTER-PROMPT.txt` (template prompt
pembuat judul + naskah gaya Ricks Clips) +
`REKOMENDASI-KONTEN-JUDUL.md` §2.2 (struktur 4 langkah dari 43 video
Wait Really!? + yellow peanut).

**PENTING — baca dulu:** dokumen ini berisi POLA (struktur, teknik,
aturan main). Dokumen ini BUKAN kumpulan naskah. **Tidak ada satu pun
kalimat naskah referensi yang disalin ke sini** — tidak dari Ricks
Clips, tidak dari Wait Really!?, tidak dari yellow peanut, tidak dari
video Ade. Semua contoh di §5 adalah KERANGKA (daftar beat + label
fungsional), bukan naskah jadi: kerangka memberi tahu Claude APA yang
terjadi di tiap beat, bukan KATA-KATA yang diucapkan. Claude menulis
naskahnya sendiri dari kerangka itu, dengan kata-katanya sendiri, dalam
Bahasa Indonesia.

Kalau Claude tergoda menyalin kalimat dari video referensi yang pernah
ia tonton — JANGAN. Tulis ulang dari kerangka. Naskah yang bagus
menurut pola ini terdengar seperti cerita yang diceritakan teman,
bukan seperti bacaan buku pelajaran.

## 1. Ciri-ciri pola (daftar periksa)

| # | Ciri | Artinya dalam praktik |
|---|---|---|
| P1 | **Hook tak masuk akal** | Buka dengan pernyataan / situasi / pertanyaan yang terdengar mustahil atau berlawanan dengan dugaan penonton. Penonton harus berpikir "kok bisa!?" dalam 0–3 detik. Tanpa salam pembuka, tanpa perkenalan panjang. |
| P2 | **Narasi orang kedua ("kamu")** | Cerita menyapa penonton langsung: "kamu", "bayangin kamu...", "pernah nggak kamu...". Bukan "para ilmuwan menemukan..." sebagai pembuka. |
| P3 | **Tokoh + situasi konkret** | Ada seseorang (tokoh) dalam situasi spesifik (tempat, benda, angka) — bukan konsep abstrak. Tokoh boleh orang biasa, penemu, pekerja, atau "kamu" sendiri. |
| P4 | **Konflik / masalah** | Ada yang tidak beres: bahaya, misteri, kegagalan, pilihan sulit, atau sesuatu yang tidak masuk akal dan harus dijelaskan. |
| P5 | **Ketegangan menanjak** | Tiap kalimat berikutnya mengungkap sesuatu yang menarik. Jangan ada kalimat yang tidak menggerakkan cerita. Informasi dibuka selapis demi selapis — jawaban besar disimpan untuk akhir. |
| P6 | **Twist / pengungkapan tak terduga** | Ada momen "ternyata bukan itu" — dugaan penonton (atau dugaan umum) ternyata salah, dan penjelasan sebenarnya lebih menarik. Twist tidak boleh dipaksakan: kalau topiknya tidak punya twist alami, jangan mengarang. |
| P7 | **Penjelasan sederhana** | Penjelasan memakai SATU analogi sehari-hari + SATU angka yang mudah diingat. Bukan definisi textbook, bukan 3 mekanisme sekaligus. |
| P8 | **Akhir memuaskan** | Penutup terhubung kembali ke hook pembuka (lingkaran tertutup): pertanyaan awal terjawab, dan penonton pulang dengan satu kalimat yang gampang diingat/diucapkan ulang. |
| P9 | **Kalimat pendek, percakapan** | Kalimat pendek (sebaiknya ≤ 15 kata), satu ide per kalimat, enak diucapkan. Tanpa bullet point di dalam naskah. |
| P10 | **Fakta terverifikasi** | Setiap klaim dicek (pencarian web kalau ada). Legenda/mitos/rumor DIBEDAKAN JELAS dari fakta ("katanya...", "menurut legenda..."). Jangan mengarang angka, peristiwa sejarah, atau penjelasan sains demi membuat judul viral. |

## 2. Struktur 4 langkah (dari REKOMENDASI-KONTEN-JUDUL.md §2.2)

Struktur ini adalah versi padat dari pola Ricks untuk video 45–75
detik (boleh sampai ~2 menit kalau ceritanya kuat). Satu video = SATU
mekanisme / SATU cerita. Jangan dua topik dalam satu video.

```
Langkah 1 — HOOK (0–3 detik)
  Pertanyaan yang penonton kira sudah tahu jawabannya, ATAU adegan
  sehari-hari yang aneh. Fungsi: menghentikan scroll.
  Cek: kalau hook-nya dibaca tanpa konteks, apakah orang penasaran?

Langkah 2 — MEKANISME + 1 ANALOGI
  Satu penjelasan, satu analogi visual yang mudah diingat.
  Analogi yang bagus: benda sehari-hari yang penonton pegang
  (ketapel, jungkat-jungkit, tali jemuran, mangkuk di bak air).
  Fungsi: penonton paham CARA KERJANYA, bukan cuma tahu faktanya.
  Cek: bisakah mekanisme ini digambar dalam 1 adegan?

Langkah 3 — ANGKA WOW
  Satu angka yang bikin penonton berhenti scroll: jumlah, ukuran,
  berat, kecepatan, waktu, suhu. Satu angka saja — angka kedua
  hanya kalau memperkuat angka pertama.
  Fungsi: memberi bukti bahwa ini nyata dan besar.
  Cek: angkanya terverifikasi? Tulis sumbernya di catatan produksi
  (tidak perlu diucapkan di video kalau mengganggu alur).

Langkah 4 — TWIST + PENUTUP
  Twist/salah kaprah kalau ada ("bukan karena X, tapi karena Y").
  Lalu SATU kalimat penutup yang gampang diingat (kadang motivasi
  ringan). Penutup terhubung ke hook.
  Cek: apakah penonton bisa menceritakan ulang video ini dalam
  2 kalimat ke temannya? Kalau tidak, penutupnya belum cukup tajam.
```

Untuk video cerita (bukan explainer "cara kerja"), langkah 2–3
dibaca sebagai: konflik menanjak → twist → penjelasan. Kerangka
lengkap 7 beat untuk cerita (dari master prompt, dipadatkan):

```
hook → setup (tokoh + situasi) → konflik → ketegangan menanjak
→ twist → penjelasan sederhana → akhir memuaskan
```

## 3. Pola judul (dipakai BERSAMA struktur di atas)

Judul memakai pola dari REKOMENDASI-KONTEN-JUDUL.md §2.1 — pertanyaan
penasaran + "!?", sebut bendanya, bukan penjelasannya:

- "Kok bisa [hal sehari-hari]!?" — benda yang penonton temui tiap hari.
- "Ternyata gini [cara kerja X]..." — cara kerja yang tak disangka.
- "Loh, baru tau [fakta X]!?" — fakta tentang tempat/benda yang
  semua orang kenal.
- "[Benda] + pertanyaan mengejutkan" — "Gimana cara X...!?",
  "Kenapa X...!?".
- "SALAH KAPRAH! [mitos] bukan karena [yang dikira]!?" — format
  salah kaprah (terbukti menarik; twist-nya sudah ada di judul).
- "GILA! / BERBAHAYA BANGET! / Jenius! / Misterius!" — pembuka emosi
  kuat, hanya untuk topik yang memang berisiko / jenius.

Aturan judul: satu judul = satu topik; judul TIDAK BOLEH sama persis
dengan judul video yang sudah ada (cek daftar 43 video +
§7 Tambah Pinter sebelum memakai); tetap Bahasa Indonesia (satu-
satunya video Inggris di channel referensi adalah yang paling sepi:
40 rb views).

## 4. Aturan main (yang BOLEH dan yang JANGAN)

**BOLEH diambil (pola + teknik):**
- Struktur hook → mekanisme → angka wow → twist → penutup.
- Narasi orang kedua ("kamu").
- Cara memberi NAMA pada trik/mekanisme (nama yang gampang diingat,
  gaya yellow peanut: "belah dan jumlah", "kali kakaknya" — beri nama
  BARU untuk trik baru, jangan pakai nama mereka).
- Cara memilih analogi (1 analogi visual per video) dan topik
  (benda yang SEMUA orang temui tiap hari / tempat yang SEMUA orang
  kenal).
- Durasi sweet spot 45–75 detik; teks besar di layar; subtitle
  Bahasa Indonesia; narasi santai.
- Soal latihan di akhir + jawab di komentar (pola Tambah Pinter)
  untuk video trik hitung — engagement, bukan isi.

**JANGAN ditiru:**
- Naskah mereka (jangan salin kalimat/transkrip video mana pun —
  termasuk video Ricks Clips berbahasa Inggris).
- Karakter mereka (bean-head Ricks; James & Yellow Peanut; maskot
  channel lain).
- Video yang sama persis (topik + sudut yang sama dengan salah satu
  dari 43 video yang dicermati).
- Judul yang sama persis dengan judul mereka.
- Bahasa Inggris untuk channel Indonesia (terbukti sepi).
- Mengarang fakta: klaim sejarah/sains yang tidak terverifikasi,
  angka yang ditebak, "penelitian membuktikan" tanpa sumber.
  Teori ditulis hati-hati ("ilmuwan menduga...", "menurut legenda...").

**Pelajaran dari yang TIDAK laku (REKOMENDASI §3):**
- Video cerita survival PALING sepi di channel "cara kerja benda"
  (45–61 rb) — untuk channel gaya ini, "cara kerja benda" adalah
  pemenang yang terbukti, bukan cerita survival. Cerita Ricks
  dipakai sebagai POLA NARASI untuk menjelaskan cara kerja, bukan
  sebagai alasan membuat video survival.
- Topik terlalu niche sepi (bor 63 rb, mie keriting 70 rb, toilet
  bau 100 rb) — topik harus benda yang semua orang temui tiap hari
  atau tempat yang semua orang kenal.
- Lanjutan/part 2 jauh lebih sepi dari yang pertama (104 rb → 4,8
  rb) — lebih baik ide/trik BARU daripada part 2.

## 5. Tiga contoh KERANGKA (bukan naskah jadi)

Tiga kerangka di bawah memakai topik dari bank ide
REKOMENDASI-KONTEN-JUDUL.md §5 yang BELUM dipakai channel mana pun
yang dicermati. Tiap kerangka = daftar beat + fungsi tiap beat +
analogi + angka yang harus diverifikasi. Claude menulis naskah
lengkapnya sendiri dari kerangka ini (durasi target 45–75 dtk,
~120–190 kata Bahasa Indonesia, kalimat ≤ 15 kata).

### Kerangka 1 — "Kok bisa kabel listrik di jalan kendur melengkung!?"
Topik: bank ide §5A no. 3 (kabel listrik memuai). Topik ini BELUM ada
di 43 video Wait Really!? / yellow peanut / Tambah Pinter.

| Beat | Fungsi | Isi kerangka (bukan kalimat naskah) |
|---|---|---|
| Hook (0–3 dtk) | P1 + P2 | Pertanyaan orang kedua: penonton disuruh memperhatikan kabel di jalan dekat rumahnya — kenapa tidak tegang lurus seperti tali jemuran? |
| Setup | P3 | Situasi konkret: siang panas vs malam dingin, kabel yang sama, bentuk yang berbeda. |
| Konflik | P4 | Dugaan umum yang salah: kabel dipasang kendur karena tukangnya ceroboh / kabelnya sudah tua. |
| Mekanisme + analogi | P7 | Satu mekanisme: logam memuai saat panas, menyusut saat dingin. Satu analogi: benda sehari-hari yang memanjang saat panas (pilih 1 yang paling visual). |
| Angka wow | §2 langkah 3 | Satu angka terverifikasi: berapa cm kabel memanjang (HARUS dicek — jangan tebak; kalau tidak ketemu angka tepercaya, ganti dengan angka lain yang terverifikasi, misal suhu siang vs malam). |
| Twist | P6 | Twist: kendur itu SENGAJA — kalau dipasang tegang lurus, kabel akan putus saat menyusut di malam dingin. Yang terlihat "ceroboh" ternyata perhitungan. |
| Penutup | P8 | Satu kalimat penutup yang terhubung ke hook: lain kali lihat kabel kendur, ingat itu sengaja. |
| Visual | — | Mode A (story) atau Mode C (explainer satu maskot); adegan: kabel siang vs malam, close-up kabel memuai, analogi visual. |

### Kerangka 2 — "Kok bisa es batu di restoran bening, di rumah keruh!?"
Topik: bank ide §5B no. 9 (es bening vs es keruh). Topik ini BELUM ada
di 43 video yang dicermati.

| Beat | Fungsi | Isi kerangka (bukan kalimat naskah) |
|---|---|---|
| Hook (0–3 dtk) | P1 + P2 | Pertanyaan orang kedua: penonton disuruh membandingkan es di gelas restoran dengan es dari freezer rumah — kenapa beda? |
| Setup | P3 | Situasi konkret: dua gelas, dua es, satu bening seperti kaca, satu putih keruh di tengah. |
| Konflik | P4 | Dugaan umum yang salah: restoran pakai air khusus / air mahal. |
| Mekanisme + analogi | P7 | Satu mekanisme: udara terjebak saat air membeku dari semua arah vs terdorong keluar saat membeku dari satu arah. Satu analogi: proses pembekuan yang bisa digambarkan (arah beku). |
| Angka wow | §2 langkah 3 | Satu angka/fakta terverifikasi tentang pembekuan searah (HARUS dicek; misal suhu / waktu / cara restoran membekukannya). |
| Twist | P6 | Twist: bukan airnya yang beda — airnya bisa sama; yang beda ARAH pembekuannya. Trik ini bisa ditiru di rumah (dengan cara yang benar — verifikasi caranya, jangan asal klaim). |
| Penutup | P8 | Satu kalimat penutup yang terhubung ke hook: es bening bukan soal mahal, soal arah. |
| Visual | — | Mode C (explainer satu maskot) paling cocok; adegan: dua gelas berdampingan (split boleh — ini perbandingan BENDA, bukan VS dua pihak; pakai Mode C, bukan Mode B), potongan es membeku. |

### Kerangka 3 — "Loh, baru tau Monas ternyata isinya bukan cuma patung!?"
Topik: bank ide §5D no. 19 (Monas). Topik ini BELUM ada di 43 video
yang dicermati. Kategori tempat/sejarah Indonesia = kategori PALING
meledak di channel referensi (Borobudur 14,7 jt; tiang pancang 8,8 jt).

| Beat | Fungsi | Isi kerangka (bukan kalimat naskah) |
|---|---|---|
| Hook (0–3 dtk) | P1 + P2 | Pertanyaan orang kedua: penonton yang pernah ke Monas / lihat Monas dari jauh — disuruh menebak apa yang ada di dalamnya. |
| Setup | P3 | Situasi konkret: Monas sebagai patung tinggi yang dilihat dari luar; hampir semua orang hanya melihat bagian luarnya. |
| Konflik | P4 | Dugaan umum: di dalam Monas kosong / cuma tangga. |
| Mekanisme + analogi | P7 | Satu penjelasan: isi di dalam — museum diorama sejarah + ruang kemerdekaan (fakta, HARUS diverifikasi: apa saja yang ada di dalam, di lantai mana). Analogi: bangunan yang "menyimpan" sesuatu di dalamnya. |
| Angka wow | §2 langkah 3 | Angka terverifikasi dari bank ide: tinggi 132 m, lidah api berlapis emas 50 kg (HARUS dicek ulang sebelum dipakai — angka dari bank ide, bukan dari sumber primer). Pakai SATU angka yang paling kuat, bukan semuanya. |
| Twist | P6 | Twist: Monas bukan cuma monumen untuk difoto — di dalamnya ada museum yang menceritakan sejarah Indonesia; yang terlihat dari luar hanya "sampulnya". |
| Penutup | P8 | Satu kalimat penutup yang terhubung ke hook: lain kali ke Monas, masuk ke dalam. |
| Visual | — | Mode A (story): perjalanan masuk ke dalam Monas; atau Mode C dengan peta/diagram potongan bangunan. Angka 132 m / 50 kg tampil sebagai teks besar. |

## 6. Cara pakai dokumen ini (untuk Claude)

1. Pilih SATU ide dari bank ide REKOMENDASI-KONTEN-JUDUL.md §5
   (atau kerangka §5 di atas) — jangan dua topik dalam satu video.
2. Cek topik belum ada di daftar 43 video (§1 dokumen itu) dan
   judul belum sama dengan judul mereka (§2.1) dan belum dipakai
   Tambah Pinter (§7).
3. Susun kerangka dulu (seperti §5: beat + fungsi + analogi +
   angka), BARU tulis naskah dari kerangka itu.
4. Tulis judul dengan pola §3 — pertanyaan penasaran + "!?",
   pakai "kamu", sebut bendanya, bukan penjelasannya.
5. Verifikasi SETIAP klaim dan angka (pencarian web). Tulis sumber
   angka wow di catatan produksi. Bedakan legenda vs fakta.
6. Durasi target 45–75 detik (~120–190 kata); boleh sampai ~2 menit
   kalau ceritanya kuat.
7. Visual: karakter 2D di dunia 3D (boleh 2D penuh untuk adegan
   tertentu — terbukti laku), teks besar di layar, subtitle Bahasa
   Indonesia, narasi santai menyapa "kamu".
8. Pilih mode kamera dari `CAMERA-DECISION.md` dan tulis di tiap
   baris shot plan; cek layout dari `LAYOUT-ARIFIN-NOTES.md`.

## 7. Yang TIDAK ada di dokumen ini (batas jujur)

- Dokumen ini TIDAK berisi satu pun naskah jadi — sengaja. Kalau
  Ade/Claude butuh naskah, naskah ditulis dari kerangka §5 pada
  saat pembuatan video, bukan dari dokumen ini.
- Angka-angka di kerangka §5 (contoh: kabel memanjang "puluhan cm",
  Monas 132 m / emas 50 kg) berasal dari bank ide — bank ide itu
  sendiri mencatatnya sebagai "satu kalimat mekanisme", BUKAN
  sebagai fakta terverifikasi. **Setiap angka HARUS dicek ulang
  sebelum masuk naskah.** Kalau angka tidak terverifikasi, ganti
  angkanya atau hapus beat angka wow-nya — jangan mengarang.
- Pola ini dioptimalkan untuk video "cara kerja benda / tempat /
  trik". Untuk video cerita murni (survival, horor), pola hook →
  twist tetap berlaku, tapi pelajaran §4 ("cerita survival paling
  sepi di channel cara-kerja") harus diingat: jangan pakai pola ini
  untuk membenarkan video survival di channel explainer.
- Master prompt Ricks asli berbahasa Inggris dan menargetkan video
  1–1,5 menit (150–190 kata Inggris). Dokumen ini mengadaptasinya
  ke Bahasa Indonesia + durasi 45–75 dtk (target channel Ade) —
  adaptasi ini adalah keputusan kita, bukan dari master prompt.
