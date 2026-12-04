# Motion graphics — layar tidak boleh diam (v2.2.2, 29 Nov 2026)

Dokumen ini lahir dari feedback Ade atas video Silva Eps 36 (dibuat di Claude
dengan skill v2.2.1): videonya bagus, TAPI beberapa bagian hanya narasi saja
— kamera diam, karakter diam, gambar KOSONG, penonton bingung. Aturan di sini
menutup lubang itu: **tidak boleh ada lagi adegan statis**. Ini murni aturan +
grammar (dokumen + seksi SKILL.md); tidak ada file engine yang diubah di
versi ini.

## 1. Masalah: apa yang terjadi di video Silva Eps 36

Video 107,8 dtk. Diukur dengan alat skill sendiri
(`tools/measure_motion.py`, translasi px/frame @1080, 2 zona):

| Zona | Median | p90 | Maks | Frame statis |
|---|---|---|---|---|
| Jalan malam 6–33 dtk (f180–990) | 0,07 px/f | 0,19 | 0,45 | **100%** |
| Lapangan 58–82 dtk (f1740–2460) | 0,02 px/f | 0,04 | 0,21 | **100%** |
| Seluruh video | 0,03 px/f | 0,11 | 0,45 | **100%** |

MAD antar-frame 1 detik (luma 160×284, skala 0–255) mengonfirmasi: jalan
malam 12→13 dtk 5,88; 22→23 dtk 3,13; lapangan 64→65 dtk 2,36; 76→77 dtk
2,07 — nyaris beku. Angka-angka ini SUDAH termasuk perubahan kartu judul;
gerakan kamera/karakter sendiri praktis nol.

Zoom (mode `--zoom`, %/frame): jalan malam median -0,04 (p90 |.| 0,059);
lapangan median +0,04 (p90 |.| 0,054). Push-in lapangan yang terlihat sangat
pelan itu hanya 0,04 %/frame — di bawah lantai 0,05 %/frame di §5.

Yang terlihat di frame:

- **Jalan malam (f15 vs f25):** framing nyaris identik — rumah, lampu jalan,
  pagar yang sama. Yang berubah hanya kartu judul ("SILVA, 17 TAHUN…" →
  "PERTEMUAN YANG DIRENCANAKAN") dan posisi karakter. Tiap shot diam di
  dalamnya; penonton melihat gambar yang sama selama belasan detik.
- **Lapangan (f70 vs f80):** satu-satunya gerak adalah push-in sangat pelan.
  Dua karakter menempel di tepi kanan frame sampai **terpotong setengah** —
  pelanggaran area aman x 100–980 (`LAYOUT-ARIFIN-NOTES.md` L3).

Akar masalah: shot plan tidak mewajibkan kanal gerak. Modul motiongfx yang
sudah ada (SKILL.md §4.6c, `engine/motiongfx.js`) hanya dipakai saat narasi
menyebut angka, perbandingan, atau langkah — beat narasi-murni (kronologi,
penjelasan, analogi) tidak mendapat apa-apa. Kartu judul besar (headline
panel) menutupi kekosongan, tapi penonton tetap melihat gambar diam di
baliknya.

## 2. Aturan emas

1. **Kamera TIDAK PERNAH diam lebih dari 3 detik.** Kalau kamera berhenti,
   harus ada kanal gerak lain yang aktif (karakter, benda, atau teks).
2. **Setiap shot punya minimal SATU kanal gerak aktif** — kamera, karakter,
   benda, atau teks kinetik. Shot yang keempat-empatnya nol = GAGAL, perbaiki
   sebelum render panjang.
3. **Beat yang hanya narasi (tanpa dialog) WAJIB diberi motion graphics:**
   teks kinetik sinkron kata kunci, gerakan kamera, parallax latar, atau
   perubahan cahaya. Layar tidak boleh diam hanya karena yang berbicara
   adalah narator.
4. **Kartu judul bukan pengganti gerak.** Judul boleh muncul, tapi tidak
   boleh menjadi satu-satunya yang berubah dalam sebuah shot.
5. **Kamera diam ≠ layar diam.** Pengecualian kamera-diam hanya untuk format
   VS-explainer (lihat §7) — dan di sana pun karakter + teks tetap harus
   bergerak.

## 3. Empat kanal gerak (pakai alat yang sudah ada)

| Kanal | Alat yang sudah ada | Contoh isi |
|---|---|---|
| **Kamera** | `references/camera-moves.md`, `CAMERA-NOTES.md` Mode A, `camera.js` | glide, creep, push-in / pull-back, pan, track, dolly, orbit kecil, handheld lembut, zoom Mode C |
| **Karakter** | `engine/actions.js` (§4.4e), `engine/anim.js` `idleLife` | napas, kedip, weight shift, head drift, eye dart, look, nod, lip flap (`tools/envelope.py`), berjalan / bergeser |
| **Benda** | `references/motion-smoothness.md` (`floaty`, `illSway`, `bounce`, `spring`, `popIn`, `lag`) | lampu berkedip, daun / asap / debu beterbangan, motor lewat, air mengalir, bayangan bergerak, prop jatuh / menggelinding |
| **Teks kinetik** | `engine/motiongfx.js` (§4.6c) | keyword muncul kata per kata, count-up, timeline, callout / spotlight, perbandingan, transisi |

Satu kanal cukup, tapi dua kanal lebih baik. Kanal yang dipilih harus
TERLIHAT oleh mata penonton dalam 3 detik pertama shot — bukan hanya ada di
timeline.

## 4. Grammar per jenis beat

| Beat | Kamera | Karakter | Benda | Teks kinetik |
|---|---|---|---|---|
| **Hook** (0–3 dtk) | Push-in cepat tapi halus ke wajah / obyek | Menatap kamera, terkejut, menunjuk | Satu prop bergerak (pintu, lampu, benda jatuh) | Keyword hook muncul besar, kata per kata |
| **Kronologi** | Tracking / pan mengikuti perpindahan tokoh | Tokoh berjalan / bergerak antar titik, bukan teleport | Penanda waktu bergerak (jam, matahari / bulan, kalender) | Timeline / tanggal count-up, sinkron dengan kata yang diucapkan |
| **Penjelasan** | Creep pelan mendekati / mengelilingi | Idle hidup: napas, kedip, tatap, gestur tangan | Callout / spotlight menunjuk bagian yang dijelaskan | Keyword + list reveal per langkah |
| **Analogi** | Dolly / pan ke prop analogi | Tokoh menunjuk / memegang prop analogi | Prop analogi bergerak (retakan merambat, dinding runtuh pelan) | Compare (mitos vs fakta) + keyword analogi |
| **Penutup** | Pull-back pelan | Tokoh menunduk / menatap jauh | Cahaya meredup / melembut | Teks penutup muncul kata per kata, lalu diam 1,5 dtk |

## 5. Motion floor — angka + cara ukur

Lantai gerak: dalam 3 detik pertama tiap shot, minimal satu kanal gerak
harus terlihat. Diukur dengan alat skill sendiri:

```
python3 tools/measure_motion.py video.mp4 --shots shots.json
python3 tools/measure_motion.py video.mp4 --zoom --shots shots.json
```

- **Translasi:** median |shift| ≥ 0,5 px/f @1080, ATAU
- **Zoom:** ≥ 0,05 %/frame (mode `--zoom`) — salah satu saja cukup, karena
  push-in / creep murni adalah perubahan skala, bukan translasi.
- Pembanding: `CAMERA-DECISION.md` §2.1 median sehat 14–16 px/f @720 untuk
  pan / glide cepat — itu gerak kamera cepat. Creep / push-in pelan BOLEH
  jauh di bawah itu, tapi TIDAK BOLEH nol. Median 0,02–0,07 px/f seperti di
  video Silva = gagal.
- Patokan 0,05 %/frame: dalam 3 detik (90 frame) itu ≈ 4,5% perubahan ukuran
  — cukup untuk dirasakan mata. Di bawah itu gerak tidak terasa, sama saja
  dengan diam. Terukur di video Silva: zoom median jalan malam -0,04 %/frame
  dan lapangan +0,04 %/frame — keduanya di bawah lantai, sesuai dengan
  penilaian mata bahwa kedua zona itu terasa diam.
- Batas alat: `--zoom` mengukur skala GLOBAL. Kalau latar berupa screen-space
  (langit, bintang, HUD — tidak ikut kamera) dan prop 3D terproyeksi keluar
  layar, skala global bisa terbaca 0,0 padahal kamera benar-benar zoom —
  ukur lebar subyek secara terpisah (sudah dicatat di `measure_motion.py`).
  Contoh push-in yang jelas terukur: demo kamera v2 `windowPush`, fov 34→20
  derajat, lebar wajah subyek +0,54 %/frame.

Shot yang translasi DAN zoom-nya ~nol = perbaiki sebelum render panjang.

## 6. Cara membuat gerakan halus (tanpa patah)

- **Smootherstep di batas shot** (`CAMERA-NOTES.md`); setiap key punya ease
  (`references/motion-smoothness.md`: smooth, inOut, out, in, back, elastic,
  settle, anticip).
- **Cross-blend 8 frame** antar segmen (`engine/actions.js`); overlap aksi —
  kepala bergerak beberapa frame setelah badan, tangan settle setelah lengan.
- **Pose hold tidak pernah diam sempurna** — `idleLife` menambahkan napas,
  weight shift, head drift, eye dart, blink secara otomatis
  (`references/motion-smoothness.md`).
- **Kamera tidak bergerak di frame yang sama dengan hard cut** (aturan 6
  `motion-smoothness.md`).
- **Perubahan arah kamera hanya di batas shot**, bukan di tengah shot.
- Tambah `--blur 3` di driver fallback untuk motion blur sub-frame.

## 7. Pengecualian yang tetap berlaku

- **VS-explainer (v1.19): kamera DIAM saat membahas satu pihak — TETAP
  berlaku.** Tapi "kamera diam" ≠ "layar diam": di shot VS yang kameranya
  diam, karakter WAJIB bergerak (idle hidup, gestur, lip flap, ekspresi
  berubah) dan teks kinetik tetap jalan. Kalau kameranya diam DAN karakternya
  diam DAN tidak ada teks — itu pelanggaran aturan ini.
- **Mode C (Arifin):** kamera hanya zoom in/out bergantian — itu tetap gerak,
  bukan diam.
- **Jeda dramatis** (hening 1–2 dtk, mis. setelah kabar duka): kamera boleh
  berhenti, tapi karakter harus bergerak (menunduk, napas berat, air mata)
  atau cahaya berubah. Hening suara ≠ gambar beku.

## 8. Ruang aman subtitle (terjemahan yang Ade tambahkan saat editing)

Ade menambahkan teks terjemahan sendiri saat editing, di sepertiga bawah
layar. Skill TIDAK membuat subtitle — aturan "No subtitles" di SKILL.md
tetap berlaku. Tugas skill di sini adalah **menjaga zona itu tetap kosong**
untuk subtitle Ade.

- Zona yang harus kosong dari wajah, tangan, prop penting, dan teks kunci:
  **y > 1250** (pita teks y 1250–1420 + zona subtitle y 1420–1500;
  `LAYOUT-ARIFIN-NOTES.md` L1–L3). **Dagu karakter ≤ 1235.**
- Semua karakter harus UTUH di dalam area aman **x 100–980, y 220–1500** —
  jangan parkir karakter di tepi frame sampai terpotong (temuan lapangan
  f70/f80: dua karakter terpotong di tepi kanan).
- Kartu judul (headline panel) tetap di atas (y < 1100), tidak menabrak
  wajah karakter.

## 9. Perbaikan konkret adegan Silva Eps 36

### 9a. Jalan malam 6–33 dtk (kronologi: dijemput → pertemuan direncanakan → ditarik)

Keadaan sekarang: satu framing jalan malam yang sama selama ~27 detik; yang
berubah hanya kartu judul dan posisi karakter. Median gerak kamera 0,07 px/f.

Versi perbaikan — pecah jadi 3 shot @ ~9 dtk, masing-masing dengan kanal
gerak yang jelas:

- **Shot 1 (6–15 dtk)** — "Rabu malam, 25 November, ia dijemput dua
  temannya": tracking pelan mengikuti motor (`walkAlong` / dolly), Silva
  duduk di boncengan (pose duduk + pegangan), lampu jalan berkedip halus
  (`floaty`), teks kinetik "RABU MALAM • 25 NOVEMBER" muncul kata per kata.
  Kanal: kamera + karakter + benda + teks.
- **Shot 2 (15–24 dtk)** — "pertemuan itu sudah direncanakan, dua remaja
  lain sudah menunggu": push-in pelan ke wajah Silva (fov 34→28), dua teman
  menoleh bergantian (`look`, mata mendahului kepala), bulan + bintang
  parallax (latar bergerak lebih lambat dari foreground), kartu judul
  "PERTEMUAN YANG DIRENCANAKAN" tetap boleh — tapi kamera tetap bergerak di
  baliknya. Kanal: kamera + karakter + parallax.
- **Shot 3 (24–33 dtk)** — "Silva bahkan belum turun dari motor ketika ia
  langsung ditarik": handheld lembut + whip-pan kecil saat tarikan, Silva
  condong ke depan (`lean`), teman menarik lengan (arm pose), debu / daun
  beterbangan (`bounce` / `floaty`), teks kinetik "DITARIK" membesar. Kanal:
  kamera + karakter + benda + teks.

Prinsip: kartu judul boleh tetap ada, tapi tidak boleh menjadi satu-satunya
yang berubah dalam shot.

### 9b. Lapangan 58–82 dtk (penjelasan bullying: berulang, disengaja, meningkat)

Keadaan sekarang: satu framing lapangan yang sama selama ~24 detik; median
gerak kamera 0,02 px/f; dua karakter terpotong di tepi kanan frame.

Versi perbaikan — 3 shot, satu per tahap eskalasi, @ ~8 dtk:

- **Tahap 1 "EJEKAN":** orbit kecil mengelilingi kelompok, korban menunduk
  sedikit, pelaku menunjuk (`point`), teks kinetik "EJEKAN".
- **Tahap 2 "PENGUCILAN":** pan pelan menjauh, teman-teman bergeser menjauh
  dari korban (walk pelan, jarak membesar — pengucilan divisualkan dengan
  JARAK, bukan dengan diam), teks kinetik "PENGUCILAN".
- **Tahap 3 "KEKERASAN":** push-in + dorongan (`guard` / `punch` pelan),
  korban terhuyung (`lean` + langkah mundur), teks kinetik "KEKERASAN", garis
  timeline eskalasi di bawah (motiongfx `timeline`).
- **Framing:** semua karakter utuh di x 100–980; tidak ada yang terpotong
  tepi. **Cahaya** meredup sedikit tiap tahap — perubahan cahaya juga
  dihitung sebagai kanal gerak.

## 10. Checklist motion (ditambah ke daftar cek sebelum render panjang)

1. Tiap shot di shot plan punya kolom "kanal gerak" yang terisi (kamera /
   karakter / benda / teks) — kosong = tolak, perbaiki dulu.
2. Tidak ada shot yang kameranya diam > 3 dtk tanpa kanal gerak lain yang
   aktif.
3. Beat narasi saja punya teks kinetik atau gerakan kamera — layar tidak
   pernah diam.
4. Ukur dengan `tools/measure_motion.py` (translasi + `--zoom`): tiap shot
   harus menunjukkan gerak; shot yang keduanya ~nol = perbaiki.
5. Zona y > 1250 kosong dari wajah / teks kunci; semua karakter utuh di
   x 100–980.
6. `actioncheck` + `motioncheck` tetap jalan, tidak ada SNAP.

## 11. Yang tidak berubah

- Modul motiongfx §4.6c tetap; aturan "no subtitles" tetap (skill tidak
  membuat subtitle — hanya menjaga zona subtitle Ade tetap kosong);
  VS-explainer tetap kamera diam saat bahas satu pihak (dengan syarat §7);
  Mode A / B / C tetap.
- Tidak ada file engine, tool, referensi, atau contoh yang diubah di versi
  ini — yang ditambah hanya dokumen ini + seksi "Motion graphics — layar
  tidak boleh diam (v2.2.2)" di SKILL.md.
