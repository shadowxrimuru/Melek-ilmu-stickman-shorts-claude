# STARTER SHORT — Template Short Lengkap (v2)

Satu short yang tinggal **disalin dan diganti ceritanya**. Sudah jalan
dengan renderer skill ini (fallback, tanpa GPU) — buktinya
`demo-starter-v2.mp4` (36 detik, 1080 frame @ 30 fps, 1080x1920).

Contoh yang dipakai template ini: **"Kok bisa pintu kulkas lengket
habis ditutup!?"** (bank ide `REKOMENDASI-KONTEN-JUDUL.md` §5 no. 10).
Karakter: **Dito** (anak laki, kaos hijau) + **Ratna** (ibu, hijab
pasmina teal) — karakter kita sendiri, bukan karakter referensi.

## Cara pakai (3 langkah)

```bash
# 1. Salin folder ini ke nama short barumu
cp -r example/starter_short example/namaku_short

# 2. Ganti cerita di story.mjs — HANYA 5 bagian bertanda "GANTI DI SINI":
#    (1/5) STORY: judul, headline + subtitle tiap beat
#    (2/5) SHOT_PLAN: kamera + mood tiap beat
#    (3/5) DITO_LOOK / RATNA_LOOK: nama + warna karakter
#    (4/5) TITLE_CARDS: kartu judul besar + CTA
#    (5/5) dunia (opsional — set dapur di bawah, ganti kalau topikmu di luar ruangan)

# 3. Render + cek
node fallback/render_segments.mjs example/namaku_short/story.mjs out/namaku_short --blur 2
python3 tools/frame_qa.py out/namaku_short/silent.mp4 --out qa-namaku.json --sheet qa-sheet-namaku.jpg
```

> Video demo TIDAK masuk paket skill. Jangan taruh `.mp4` di folder
> `example/` — demo disimpan di `~/workspace/your_files/`.

## Shot plan (contoh ini)

| # | Beat | Frame | Detik | Mode kamera | Mood Dito | Teks layar (headline HUD) |
|---|------|-------|-------|-------------|-----------|---------------------------|
| 1 | Hook | 0–89 | 0–3,0 | A — creep push-in pelan | terkejut | KOK BISA PINTU / KULKAS LENGKET!? |
| 2 | Mekanisme | 90–329 | 3,0–11,0 | A — creep push-in, lebih dekat | berpikir | UDARA DINGIN / MENYUSUT DI DALAM |
| 3 | Analogi | 330–569 | 11,0–19,0 | A — creep push-in | senang | SEPERTI KARET HISAP / RAKSASA DI PINTU |
| 4 | Angka wow + twist | 570–839 | 19,0–28,0 | A — creep, fov 50 (two-shot) | terkejut → bahagia | BUKAN MAGNETNYA! / TEKANAN UDARA YANG MENAHAN |
| 5 | Penutup + CTA | 840–1079 | 28,0–36,0 | A — creep, wide | bahagia → tertawa | TUNGGU 5 DETIK / COBA LAGI — KEBUKA! |

Mode kamera (V2-PLAN item 5): **A** = story, kamera SELALU bergerak
(glide/creep, tidak statis). **B** = VS explainer, kamera DIAM — pakai
ini kalau videomu VS (satu pihak fokus, split hanya saat membandingkan).
**C** = explainer satu maskot, zoom saja (in/out bergantian, tanpa
geser). Template ini Mode A di semua beat.

Naskah tiap beat (subtitle di pita teks, maks. 2 baris):

1. "Dito habis nutup kulkas… / ditarik lagi, kok nggak kebuka!?"
2. "Udara dingin di dalam menyusut, / tekanan di dalam jadi lebih rendah."
3. "Pintu seperti ditempel / karet hisap raksasa."
4. "Tekanan luar menahan pintu — / setara puluhan kilo!"
5. "Tunggu 5 detik, tekanannya seimbang, / pintunya kebuka lagi."

Struktur naskahnya mengikuti pola 4 langkah
(`REKOMENDASI-KONTEN-JUDUL.md` §2.2): hook → mekanisme + 1 analogi →
angka wow → twist → penutup satu kalimat + CTA.

## Yang dipakai template ini (fitur skill)

- **12 mood v1.18**: netral, senang, bahagia, tertawa, marah, sedih,
  menangis, terkejut, takut, malu, lelah, berpikir — dipakai di
  `SHOT_PLAN.mood` + face layer (`{ layer: 'face', face: '…' }`).
- **Karakter 2D di dunia 3D**: Dito + Ratna (kartu 2D) berdiri di
  lantai 3D (`personGround` + `roomShell`); kulkas 3D dari box +
  pintu berengsel (`Mesh.place({ yaw })` — tidak ada prop kulkas di
  skill, jadi kulkas dibangun di `story.mjs`).
- **Kartu judul besar + CTA**: `pop()` + `text()` (gaya `sign` genre
  education) — "DITO vs KULKAS", "PULUHAN KILO!", "SUKA? LIKE &
  FOLLOW MELEK ILMU".
- **Genre education**: `titleOpts` + `hudColors` + `applyGenre`
  (fog/vignette/grain ringan).

## Aturan layout (wajib — V2-PLAN item 6)

- Pita teks (subtitle): **y 1250–1420**, maks. 2 baris.
- Dagu karakter: **≤ 1235** (kamera + `shift: 190` menjaga ini).
- Area aman Shorts: **x 100–980, y 220–1500**.
- Judul beat lama hilang SEBELUM judul baru masuk (rentang headline
  tidak tumpang tindih).

## Checklist keterbacaan sebelum render penuh (LOOK-MATCH-NOTES.md §7)

- [ ] Judul beat lama hilang sepenuhnya sebelum judul baru masuk.
- [ ] Label/HUD tidak menutupi wajah; label tidak menempel rambut.
- [ ] Teks tidak terpotong tepi; kartu judul tidak tumpang tindih karakter.
- [ ] Karakter utuh di dalam frame — tidak terpotong tepi kiri/kanan.
- [ ] Karakter yang dibahas ada di tengah frame / fokus kamera.
- [ ] Lengan/pose tidak menekuk aneh.
- [ ] Tidak ada hold beku ≥ 12 frame (`frame_qa.py` bersih — template
      ini mengandalkan creep kamera di tiap beat, BUKAN idle karakter).
      AWAS: creep pelan saja TIDAK cukup (terbukti di render pertama:
      8 frozen span, terpanjang 99 frame di beat 4). Yang berhasil:
      elemen yang bergerak tiap frame — panah diagram yang slide
      (beat 3-4), uap yang turun + bergoyang (beat 2), dan gestur
      lengan yang berulang (wave/cheer, bukan pose statis seperti
      present/think/shrug yang hanya bergerak saat fade in/out).
- [ ] Tidak ada frame POP, tidak ada frame hitam/putih tak disengaja.

## Contoh penggantian (topik lain dari bank ide)

Misalnya topik §5 no. 9, **"Kok bisa es batu di restoran bening,
di rumah keruh!?"** — yang diganti:

```js
// (1/5) STORY — ganti judul + headline + subtitle tiap beat:
title: 'Es Batu Bening',
beats: [
  { id: 'hook', a: 0, b: 89,
    headline: ['KOK BISA ES BATU', 'RESTORAN BENING!?'],
    sub: ['Es batu di rumah keruh…', 'di restoran kok bening!?'] },
  { id: 'mekanisme', a: 90, b: 329,
    headline: ['UDARA TERJEBAK', 'SAAT AIR MEMBEKU'],
    sub: ['Es keruh karena udara terjebak', 'saat air membeku dari semua arah.'] },
  // ... dst, sesuaikan a/b dengan durasi beat barumu
],
// (2/5) SHOT_PLAN — ganti mood per beat, kamera boleh tetap:
//     hook: terkejut, mekanisme: berpikir, analogi: senang, ...
// (3/5) KARAKTER — boleh pakai Dito + Ratna apa adanya, atau ganti warna:
//     DITO_LOOK.outfit.color = '#3a8ae0'  (kaos biru)
// (4/5) TITLE_CARDS — ganti teks + frame munculnya:
//     { a: 8, b: 58, lines: 'ES BATU\nBENING!?', ... }
// (5/5) DUNIA — ganti set dapur: hapus kulkas, taruh meja + 2 mug
//     (thing3d('mug')) + es batu dari S.box kecil warna '#bfe0ff'.
```

Satu topik = satu video. Jangan dua topik dalam satu short. Cek
dulu topikmu belum ada di daftar 43 video (`REKOMENDASI-KONTEN-JUDUL.md`
§1) dan bukan topik Tambah Pinter (§7).

## Perangkap yang sudah ketemu saat template ini dibuat

1. **Jalan menjauh dari kamera = kartu BELAKANG.** Segmen `walk`
   yang bergerak menjauhi kamera (dz negatif besar) menampilkan
   punggung karakter. Jalan harus menyamping (dz kecil) supaya kartu
   DEPAN yang dipakai dan wajah tetap terlihat.
2. **Arah `point` mengikuti `facing` aktor, bukan layar.** Karakter
   yang habis jalan ke kanan (`facing` 1): `dir: 'right'` = sisi
   kanan layar. Karakter yang habis jalan ke kiri (`facing` -1):
   `dir: 'right'` = sisi kiri layar. Selalu cek di frame uji.
3. **Kamera beat 2 yang terlalu ke kanan memotong karakter kiri.**
   Kalau karakter di tepi kiri terpotong, geser `camA/camB.x` dan
   `look.x` ke kiri (atau naikkan `fov` — beat 4 template ini pakai
   fov 50 supaya two-shot muat).
4. **`thing3d('table')` tidak ada** — meja dibuat dengan helper
   `table(S, x, z, TH.bright)` dari `fallback/kit.mjs`, bukan prop.
5. **Awan/uap di dalam kulkas terbaca sebagai benda di rak.**
   Uap dingin ditaruh DI DEPAN bukaan pintu (z -2.02, di depan
   pintu) dan dibuat TURUN selama beat (udara dingin memang turun) —
   baru terbaca sebagai udara, bukan benda.
6. **Termometer bisa keluar area aman.** Panel overlay yang
   dijangkar `v.to2()` harus di-cap (template ini: `x ≤ 840`,
   tepi kanan panel ≤ 976, bawah ≤ 1230) supaya tidak menabrak
   pita subtitle.
7. **Creep kamera pelan TIDAK mencegah frozen span.** `frame_qa.py`
   pada render pertama template ini: 8 frozen span (terpanjang
   99 frame, beat 4) padahal kamera creep di semua beat. Per frame,
   geseran kamera sub-piksel di skala 180x320. Yang benar-benar
   menggerakkan MAD: napas idle (kartu karakter naik-turun ~5 px
   terus-menerus via `dy` di `put2d` — bayangan tetap di tanah),
   panah diagram yang slide, uap yang turun + bergoyang, dan
   gestur lengan berulang (wave/cheer/clap). Pose statis
   (present/think/shrug/hold) hanya bergerak saat fade in/out
   8 frame — jangan andalkan untuk mengisi beat.
