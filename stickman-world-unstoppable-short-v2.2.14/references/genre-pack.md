# Genre pack (v1.6)

Satu cerita, tujuh rasa. Genre adalah paket suasana: grade warna + kabut +
vignette + grain + letterbox + kilat, gaya kartu judul, palet HUD, arah
musik/SFX, dan bentuk cerita. Semua preset tinggal di `engine/genres.js`;
satu panggilan `applyGenre` di story sudah cukup.

## Daftar genre

| Genre | Rasa | Pakai saat | Kartu judul | Musik (audio_engine.py) |
|---|---|---|---|---|
| `cinematic` | Film / sinematik — hangat, luas, tenang | Perjalanan, kenangan, momen besar | `title`, emas #ffd23a | `synth_pop` + `classic` |
| `horror` | Horor — dingin, gelap, sepi, lalu kilat | Menakutkan, misteri, malam yang tidak beres | `neon`, merah #ff3a3a | `music_box` + `retro` |
| `education` | Edukasi — terang, jelas, mudah dibaca | Menjelaskan kenapa / bagaimana / berapa | `sign`, krem #f6ecd0 | `ukulele_folk` + `classic` |
| `comedy` | Komedi — cerah, ramai, konyol | Lelucon, salah paham, hari yang sial | `arc`, kuning #ffd23a | `pizz_playful` + `bubble` |
| `action` | Aksi — kontras tinggi, cepat, keras | Kejaran, lomba, pertarungan | `stamp`, merah #c0302a | `chiptune` + `retro` |
| `drama` | Drama / romantis — hangat, lembut, pelan | Rindu, pertemuan, pilihan sulit, perpisahan | `hand`, pink #ff9a9a | `lofi_chill` + `soft` |
| `fantasy` | Fantasi / petualangan — ungu, berkilau, ajaib | Sihir muncul, dunia lain, pencarian | `neon`, ungu #c8a0ff | `music_box` + `classic` |
| `storm` (v1.9) | Badai — langit gelap, hujan deras, lalu kilat | Adegan badai, ujian, atau momen sesuatu tumbang | `stamp`, merah #c0302a | `chiptune` + `retro` |

Id yang tidak dikenal membuat `genreOf` melempar error yang jelas — jangan
menebak nama genre, cek tabel di atas.

## Isi tiap preset

Setiap preset di `GENRES` membawa:

- **Langit + tema ruangan**: `sky: [atas, bawah]` untuk `skyGrad`, dan
  `theme` (kunci `TH` di `fallback/kit.mjs`: `dusk`, `night`, `bright`).
- **Grade**: `wash` (lapisan warna, `source-over`), `multiply` (bayangan),
  `screen` (kilau), `filter` (string CSS untuk pass grade lewat scratch
  canvas: saturasi / kecerahan / kontras), dan `grade3d: { sat, gain, lift }`
  untuk jalur three.js di `engine/main.js` (uniform `inkU`) supaya cerita
  yang sama tetap terasa sama di kedua renderer.
- **Suasana**: `fog` (warna, alpha, jumlah band, kecepatan, rentang y —
  band melayang deterministik, render ulang hasilnya sama), `vignette`
  (kekuatan 0..1, warna), `grain` (jumlah 0..1, bintik deterministik per
  frame), `letterbox` (tinggi bar hitam atas/bawah, px; hanya cinematic),
  `darkness` (redup global dengan lubang cahaya — hanya horor), `lightning`
  (warna kilat; sambaran datang dari story).
- **Kartu judul**: `title: { style, color }` — gaya `drawText` dari
  `engine/illustrate.js` + warna.
- **HUD**: `hud: { navy, gold, yellow }` — override `cfg.colors` untuk
  `drawHud`.
- **Audio**: `audio: { style, sfx, moods, cues }` — parameter nyata
  `tools/audio_engine.py` (`--style`, `--sfx`; mood adalah nama mood di
  `moods.json`; cue adalah jenis SFX + kapan dibunyikan).
- **Cerita**: `story: { beats, pacing, twist, length }` — bentuk episode
  (lihat "Struktur cerita per genre" di bawah).

## Cara memakai

Satu baris di story, sesudah scene digambar (`S.flush()`) dan sebelum
`drawHud()` — supaya HUD tetap bersih dari grade:

```js
import { genreOf, applyGenre, titleOpts, hudColors } from '../../engine/genres.js';
import { createCanvas } from '@napi-rs/canvas';
const scratch = createCanvas(1080, 1920); // satu per story, dipakai ulang tiap frame

export const renderFrame = (g, f) => {
  const P = genreOf('horror');
  skyGrad(g, P.sky[0], P.sky[1]); roomShell(v, g, TH[P.theme]);
  // ... gambar ruangan + aktor, S.flush() ...
  applyGenre(g, f, 'horror', {
    scratch,
    lightning: [{ f: 90, n: 8 }],          // sambaran kilat di frame 90, pudar 8 frame
    holes: [[540, 1150, 360]],             // lubang cahaya: karakter tetap terang
  });
  drawHud(g, f, HUD);
};
```

Tanpa scratch canvas, pass filter grade dilewati; semua lapisan lain tetap
berjalan. `genres.js` tidak mengimpor apa pun yang spesifik lingkungan,
jadi modul yang sama bisa dipakai di Node maupun di browser.

- **Kartu judul**: `text('JUDUL', titleOpts('horror'))` lalu `pop(...)`
  seperti biasa. Kartu judul digambar SEBELUM `applyGenre` supaya grade
  (kabut, vignette, grain) ikut menimpa kartu — kartu terasa bagian dari
  adegan, bukan tempelan.
- **Warna HUD**: `colors: hudColors('horror')` di objek HUD.
- **Audio**: `audioFor('horror')` mengembalikan `{ style, sfx, moods, cues }`.
  `moodsFor('horror', [{ a: 0, b: 299 }])` membangun `moods.json` dari
  rentang shot. Jalankan `tools/audio_engine.py` satu kali per blok genre
  (lihat contoh di `example/genre_demo/`).

### Aturan penempatan

- **Kilat hanya horor dan badai (v1.9).** Jangan menyambar di genre lain — kilat adalah
  tanda genre horor, dan penonton membacanya begitu. Badai memakai kilat yang
  sama, ditambah hujan (`rainFrame` — garis hujan primitif, deterministik
  dari seed preset; `o.rain` menimpa preset, `o.rain === false` mematikan
  hujan supaya story bisa menggambarnya sendiri dengan clip, mis. hanya di
  atas garis tanah pada shot potongan tanah).
- **Hujan hanya badai.** Hujan adalah tanda genre badai; jangan hujan di
  genre lain kecuali story-nya memang adegan hujan.
- **Lubang cahaya (holes) hanya untuk karakter yang harus tetap terang.**
  Koordinat dalam px layar (1080x1920), `[x, y, r]`. Kalau lubang tidak
  menutupi karakter, karakter ikut gelap — cek keyframe.
- **Letterbox hanya cinematic.** Bar hitam 130 px atas/bawah; HUD digambar
  setelahnya jadi tetap terbaca di atas bar.
- **Kartu judul gaya `arc` (komedi)**: huruf-huruf ujung melengkung naik
  ke arah atas sprite — beri jarak ekstra dari panel headline HUD (di demo,
  pusat kartu komedi di y=980, bukan y=900 seperti kartu lain).
- **Satu genre per blok.** Kalau satu video memakai beberapa genre (seperti
  demo), ganti genre di batas shot yang jelas, bukan di tengah gerakan.
  Penonton harus merasakan ganti "film", bukan ganti filter.

## Struktur cerita per genre

Durasi shorts: minimal 30 detik, maksimal 5 menit (aturan v1.3). Panjang
di bawah adalah panjang episode yang cocok per genre.

### Cinematic (film / sinematik) — 60–180 detik
Pacing lambat; tahan tiap shot 3–6 detik, biarkan gambar bicara.
1. Cold open: satu gambar tenang tanpa penjelasan
2. Kartu judul
3. Perjalanan dimulai
4. Satu kebaikan atau pilihan kecil
5. **Twist di ~70%: yang dicari bukan yang dibutuhkan**
6. Penutup tenang, satu gambar terakhir

### Horor — 30–90 detik
Pacing lambat lalu tiba-tiba; jeda hening yang panjang membuat kejutan
terasa.
1. Ruangan tenang, semua normal
2. Satu detail kecil yang salah
3. Suara / bayangan
4. Kejutan (kilat + sting)
5. **Twist di ~80%, sesudah kejutan: ternyata belum pergi**
6. Hening, satu gambar terakhir

### Edukasi — 60–300 detik
Satu fakta per 20–40 detik; jangan buru-buru melewati grafik.
1. Pertanyaan (kenapa bisa begitu?)
2. Fakta 1 dengan grafik atau demo
3. Fakta 2, sedikit lebih sulit
4. **Kesalahan umum di ~70%**
5. Rangkuman + satu pertanyaan kuis

### Komedi — 30–60 detik
Pacing cepat; satu beat tiap 5–10 detik.
1. Setup (hari biasa)
2. Salah paham
3. Eskalasi (memburuk dua kali)
4. **Punchline di ~80%**
5. Tag (satu lelucon lagi sesudah tawa)

### Aksi — 30–120 detik
Pacing cepat; potongan tiap 2–4 detik saat kejar-kejaran.
1. Tenang dulu (satu shot hening)
2. Kejaran dimulai
3. Rintangan 1
4. Rintangan 2, lebih sulit
5. **Pertarungan akhir di ~75%**
6. Menang, tarik napas

### Drama / romantis — 60–240 detik
Pacing pelan; biarkan wajah yang bercerita.
1. Rindu (apa yang diinginkan)
2. Pertemuan
3. Konflik
4. **Pilihan di ~70%**
5. Akhir yang manis-pahit

### Fantasi / petualangan — 60–300 detik
Keajaiban pelan, ujian cepat.
1. Dunia biasa
2. Sihir muncul (sparkles + chime)
3. Pencarian dimulai
4. **Ujian di ~65%**
5. Keajaiban (gambar penutup)

## Demo

`example/genre_demo/story.mjs` — 31 detik, 930 frame, satu kelas yang sama
dan satu anak yang sama, tiga genre berturut-turut: horor (f 0–299, kabut +
kilat di f 90 dan 210, lubang cahaya di karakter), komedi (f 300–599, warna
cerah + sparkles + kartu judul arc), sinematik (f 600–929, langit senja +
letterbox + kartu judul emas). Render:

```bash
node fallback/render_segments.mjs example/genre_demo/story.mjs out/genre --blur 2
```

Video hasil render ada di `example/genre_demo/genre_demo.mp4` (31,0 detik,
1080x1920, 30 fps). Audio per blok di `example/genre_demo/audio/<genre>/`
(`music.mp3`, `sfx.mp3`, `audio_choice.json`, `moods.json`, `cues.json`,
`voice.mp3` bisu 10–11 detik sebagai pengganti narasi) — horor
`music_box`/`retro` 96 bpm, komedi `pizz_playful`/`bubble` 112 bpm,
sinematik `synth_pop`/`classic` 124 bpm.

## Keterbatasan

- Grade jalur fallback dibangun dari primitif canvas (wash, filter lewat
  scratch canvas, fog, vignette, grain) — bukan shader. Hasilnya sama
  setiap render ulang (deterministik), tapi tidak sehalus grade shader
  three.js; `grade3d` di preset adalah angka yang sama untuk jalur itu.
- `ctx.filter` di `@napi-rs/canvas` mendukung `saturate` / `brightness` /
  `contrast` (teruji) — filter lain (mis. `sepia`, `hue-rotate`) belum
  diuji di sini, jangan dipakai sebelum diuji.
- Kabut adalah band elips yang melayang, bukan kabut volumetrik; di
  adegan yang sangat gelap (horor) band kabut hanya terlihat samar.
- Kilat digambar dari primitif garis + flash layar penuh; bentuk petir
  sama setiap render ulang (seed tetap) — sambaran yang sama di dua tempat
  akan terlihat identik.
- Grain adalah bintik 2,5 px acak per frame (seeded per frame) — di video
  yang dikompresi berat, grain halus bisa hilang.
- Tujuh genre di atas adalah preset yang sudah ada; genre baru berarti
  preset baru di `GENRES` (tambah, jangan ubah preset yang ada) — ikuti
  pola field yang sama.

## Checklist genre

1. Genre dipilih dari tabel (id persis, `genreOf` melempar error kalau
   salah ketik).
2. `sky` + `theme` preset dipakai untuk langit dan ruangan — bukan warna
   langit acak.
3. `applyGenre` dipanggil sesudah `S.flush()` dan sebelum `drawHud()`.
4. Scratch canvas dibuat sekali per story dan diteruskan di `o.scratch`.
5. Kilat hanya di horor; sambaran didaftar di `o.lightning` dengan frame
   yang jelas; lubang cahaya menutupi karakter.
6. Kartu judul memakai `titleOpts(genre)` dan tidak menutupi wajah
   karakter atau panel headline HUD (cek keyframe).
7. Warna HUD memakai `hudColors(genre)`.
8. Audio: `audio_engine.py` dijalankan dengan `--style` dan `--sfx` dari
   preset; `moods.json` dan `cues.json` dibuat dari shot plan; stem
   dicek isinya (bukan bisu).
9. Struktur cerita mengikuti beat genre (terutama penempatan twist).
10. Keyframe tiap genre dicek visual: suasana tiap genre harus terlihat
    beda (warna, kabut, vignette, kilat, letterbox) di ruangan yang sama.
