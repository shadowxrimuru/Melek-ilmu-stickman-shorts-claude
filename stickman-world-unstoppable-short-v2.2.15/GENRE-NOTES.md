# Genre pack — notes (v1.6, 27 Nov 2026)

Genre pack selesai: 0% → 100%. Hanya ditambahkan, tidak ada isi lama yang
diubah atau dihapus (SKILL.md hanya di-append di akhir; `engine/genres.js`,
`references/genre-pack.md`, `example/genre_demo/` dan file ini baru).

## Yang ditambahkan

- **`engine/genres.js`** (~20 KB, 297 baris): 7 preset di `GENRES` —
  `cinematic` (film/sinematik), `horror`, `education` (edukasi), `comedy`
  (komedi), `action` (aksi), `drama` (drama/romantis), `fantasy`
  (fantasi/petualangan). Tiap preset: langit + tema ruangan, grade (wash /
  multiply / screen / filter CSS / `grade3d { sat, gain, lift }` untuk
  jalur three.js di `engine/main.js`), suasana (kabut, vignette, grain,
  letterbox, darkness, kilat), gaya kartu judul (`drawText`), palet HUD,
  arah audio (parameter nyata `tools/audio_engine.py`), dan bentuk cerita
  (beats, pacing, twist, panjang). Helper: `genreOf` (melempar error yang
  jelas kalau id salah), `titleOpts`, `hudColors`, `audioFor`, `moodsFor`.
  Lapisan: `fogFrame`, `gradeWash`, `darknessFrame`, `vignetteFrame`,
  `grainFrame`, `applyFilterGrade`, `letterboxFrame`, `lightningFrame`,
  dan satu panggilan `applyGenre(g, f, id, o)` — dipanggil sesudah scene
  (`S.flush()`) dan sebelum `drawHud()`, supaya HUD tetap bersih. Semua
  lapisan deterministik (seed tetap) — render ulang hasilnya sama.
  `genres.js` tidak mengimpor apa pun yang spesifik lingkungan; scratch
  canvas untuk pass filter disediakan story.
- **`references/genre-pack.md`**: daftar genre + kapan memakainya, isi
  tiap preset, cara memakai (satu baris + contoh), aturan penempatan,
  panduan struktur cerita per genre (beat, pacing, penempatan twist,
  panjang episode dalam 30 detik–5 menit), demo, keterbatasan, checklist.
- **SKILL.md**: bagian baru "Genre pack (addition)" + "Story structure
  per genre (addition)" + "Genre checklist" — di-append di akhir (baris
  446–539), tidak satu baris lama pun diubah.
- **`example/genre_demo/`**: story demo (`story.mjs`, TOTAL 930, 31 detik,
  satu kelas dan satu anak yang sama, tiga genre berturut-turut), video
  hasil render `genre_demo.mp4`, `moods.json` + `cues.json` (seluruh demo),
  dan `audio/<genre>/` per blok (voice.mp3 narasi ElevenLabs suara Jessica 10–11 detik sejak v2.1 — dulu bisu, moods.json,
  cues.json, music.mp3, sfx.mp3, audio_choice.json, history.json).

## Demo — hasil cek visual

Video `example/genre_demo/genre_demo.mp4`: 31,0 detik, 1080x1920, 30 fps,
5.359.351 byte (ffprobe, render final). `actioncheck` pada story demo: "no snapping in
any action timeline" (boy smooth, top speed 0,45 m/s). Ruangan, kamera dan
aktor SAMA di ketiga blok — hanya genre yang berubah, jadi perbedaan yang
terlihat murni dari preset.

- **Horor (f 0–299)**: TERLIHAT. Frame tenang (f 150): langit malam biru
  gelap, ruangan redup, anak berdiri di kolam cahaya (lubang cahaya
  bekerja — karakter terang, sekitarnya gelap), band kabut samar di
  dinding, vignette menggelapkan sudut, wajah anak cemas (think). Frame
  kilat (f 90): petir menyambar dari atas + flash layar, kartu judul neon
  merah "KELAS BERHANTU" menyala, anak tetap terang di lubang cahaya.
  Suasana jelas beda dari dua blok lain.
- **Komedi (f 300–599)**: TERLIHAT. Kelas kuning-oranye cerah dan
  jenuh, anak joget tertawa dengan mata tertutup bahagia, sparkles di
  sekitar poster, kartu judul arc kuning "JATUH LUCU" terbaca penuh.
  Beat jatuh (f 450): anak terbaring di lantai dengan wajah kaget —
  punchline visual terbaca. Tidak ada kabut/vignette/letterbox — bersih
  dan cerah, kebalikan horor.
- **Sinematik (f 600–929)**: TERLIHAT. Grade emas senja yang hangat,
  bar letterbox hitam atas-bawah, kartu judul emas "PULANG SENJA" gaya
  title, anak melambai lalu tersenyum di tengah frame. HUD tetap terbaca
  di atas bar letterbox. Jelas beda dari horor (gelap) maupun komedi
  (cerah-jenuh).

## Perbaikan dari cek visual (minimal, hanya demo story)

1. Kartu judul komedi (gaya `arc`) huruf pertamanya ("J" dari "JATUH
   LUCU") tertutup panel headline HUD — ujung busur naik sampai ke panel.
   Perbaikan: `example/genre_demo/story.mjs`, baris kartu komedi, pusat
   `pop` y 900 → 980. Alasan: huruf ujung arc naik ~80 px di atas pusat
   sprite; pusat harus lebih rendah supaya busur bersih dari panel.
   Render ulang, cek f 350: "JATUH LUCU" terbaca penuh.
2. Setelah perbaikan 1, huruf "J" yang sama menyentuh tepi kanan chip
   HUD "JOGET" (chip di x 110, y 540). Perbaikan: baris yang sama, y
   980 → 1020. Render ulang, cek f 350: kartu judul bersih dari panel
   headline maupun chip; kedua teks terbaca penuh. Aturan ini dicatat di
   `references/genre-pack.md` (kartu `arc` butuh jarak ekstra dari HUD).

Kartu judul sinematik "PULANG SENJA" menutupi sebagian poster dan papan
tulis di belakangnya — itu disengaja (kartu judul memang menutupi adegan
sebentar, seperti kartu judul film); wajah anak dan panel headline HUD
tidak tertutup, jadi bukan cacat.

## Audio — bukti

`tools/audio_engine.py` dijalankan 3 kali, satu per blok genre, dengan
`--style` dan `--sfx` dari preset + `moods.json`/`cues.json` per blok
(frame relatif terhadap awal blok). Semua run sukses; stem dicek isinya
(ffprobe volumedetect — bukan bisu):

- Horor: `music_box` / `retro`, key 6, 96 bpm, 10,0 detik; music.mp3
  mean -17,0 dB, sfx.mp3 mean -23,2 dB (sting di f 90 dan 210).
- Komedi: `pizz_playful` / `bubble`, key 8, 112 bpm, 10,0 detik; music
  mean -21,7 dB, sfx mean -24,5 dB (boing f 110, pop f 180).
- Sinematik: `synth_pop` / `classic`, key 0, 124 bpm, 11,0 detik; music
  mean -15,9 dB, sfx mean -23,7 dB (chime f 10, whoosh f 124).

Semua `audio_choice.json` tersimpan di `example/genre_demo/audio/<genre>/out/`.
Satu kesalahan format di awal: cues per-genre pertama saya tulis dengan
field `sfx` — engine minta `type` (lihat `references/audio-variety.md`:
`{"f":154,"type":"thunk","g":0.9}`); diperbaiki, lalu ketiga run sukses.
`_audio_history.json` di root skill TIDAK tersentuh — tiap run memakai
`--history` lokal di folder genre-nya sendiri.

## Keterbatasan

- Grade jalur fallback dibangun dari primitif canvas (wash, filter lewat
  scratch canvas, fog, vignette, grain) — bukan shader. Hasilnya
  deterministik (render ulang sama), tapi tidak sehalus grade shader
  three.js; `grade3d` di preset adalah angka yang sama untuk jalur itu.
- `ctx.filter` di `@napi-rs/canvas` teruji untuk `saturate` / `brightness`
  / `contrast` — filter lain (mis. `sepia`, `hue-rotate`) belum diuji,
  jangan dipakai sebelum diuji.
- Kabut adalah band elips yang melayang, bukan kabut volumetrik; di adegan
  sangat gelap (horor) band kabut hanya terlihat samar.
- Kilat digambar dari primitif garis + flash; bentuk petir sama setiap
  render ulang (seed tetap) — sambaran yang sama di dua tempat akan
  terlihat identik.
- Grain adalah bintik 2,5 px per frame (seeded per frame) — di video yang
  dikompresi berat, grain halus bisa hilang.
- Genre baru berarti preset baru di `GENRES` (tambah, jangan ubah preset
  yang ada) — ikuti pola field yang sama.
- Demo hanya mempertunjukkan 3 dari 7 genre (horor, komedi, sinematik).
  Edukasi, aksi, drama, dan fantasi memakai lapisan yang sama (grade,
  fog, vignette, grain, title, HUD, audio) dan presetnya lengkap, tapi
  belum ada video demo per genre itu — calon demo lanjutan.
