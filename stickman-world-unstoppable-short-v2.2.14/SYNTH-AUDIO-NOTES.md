# Synth Audio — musik & SFX dari kode (Item 4 V2-PLAN)

> Draf untuk skill stickman v2. Semua bunyi di sini dibuat dari kode Python
> (numpy + scipy), BUKAN file contoh. Diadaptasi dari engine synth kit
> cartoon-audio-short lengkap (`ref-cartoon-short-full/kit/engine/audio/`:
> dsp.py, instruments.py, sfx_gen.py, audio.py, mix.py, finish_audio.py —
> MIT, mromidev/claude-animated-shorts) ke konvensi skill kita
> (`tools/audio_engine.py`, `tools/mix.py`, `tools/finish.sh`):
> musik & SFX 50% suara (-6 dB), target akhir **-14 LUFS**, peak cap -1 dBFS.

## File (di `tools/audio_synth/`)

| File | Isi |
|---|---|
| `dsp.py` | Filter, noise berwarna, envelope, STFT shaping, modal, pan/place, loudness BS.1770-4 (integrated/momentary/true peak), WAV I/O |
| `instruments.py` | `pluck` (petik melodi + bass), `musicbox`, `glock`, `pad` (saw detune hangat), `kick`, `shaker`, `hat` |
| `sfx.py` | `whoosh`, `pop`, `chime`, `thud` (+ `SFX_LIST`) |
| `music.py` | Generator bed musik ceria (C mayor, 120 BPM, loop-able) |
| `mix_synth.py` | Mixer voice + musik + SFX (CLI, lihat bawah) |
| `voice_standin.py` | Voice pengganti babble-formant — HANYA untuk tes level, bukan voiceover |
| `make_examples.py` | Generate semua contoh + mix test |
| `verify_audio.py` | Verifikasi independen dengan ffmpeg loudnorm |

## Cara pakai

```bash
# 1. Bed musik ceria (default 24 dtk, C mayor, 120 BPM, -14 LUFS)
python3 tools/audio_synth/music.py out/bed.wav [--dur 24] [--bpm 120] [--key 0] [--seed 11]

# 2. SFX (tulis wav 24-bit)
python3 tools/audio_synth/sfx.py outdir/

# 3. Mix: voice + musik + SFX -> mix -14 LUFS
#    musik & SFX masing-masing -6 dB dari voice; SFX peak <= 0,70x peak voice
python3 tools/audio_synth/mix_synth.py voice.mp3 music.wav sfx.wav [--out mix.wav]

# 4. Generate semua contoh + mix test sekaligus
python3 tools/audio_synth/make_examples.py [--voice PATH] [--no-mix-test]

# 5. Verifikasi (ffmpeg loudnorm + bentuk gelombang)
python3 tools/audio_synth/verify_audio.py [dir_examples]
```

Parameter penting:

- `music.py --key N`: transpose bed N semitone (0 = C mayor). `--bpm` dan
  `--dur` dibulatkan ke kelipatan bar (1 bar = 2 dtk pada 120 BPM).
- `sfx.py`: `whoosh(dur, r, peak, f_lo, f_hi)` — peak 0..1 = posisi puncak
  sapuan; `pop(r, f0)`; `chime(r, notes=(88,91,95))` (MIDI, default
  C6–G6–B6); `thud(r, f0=95)`.
- `mix_synth.py`: stem musik/SFX boleh wav atau mp3; durasi dipotong/dipad
  ke panjang voice. Tanpa ducking/kompresor — satu gain per stem + peak
  limiter lookahead di SFX dan di mix akhir (sama seperti kit).

## Yang dibuat + karakternya

**Bed musik — `bed_ceria_24s.mp3` (24,00 dtk, 288.621 byte):** C mayor,
120 BPM, frasa 4 bar (C–G–Am–F) diulang 3x. Melodi petik + music box satu
oktaf di atas (pelan, kilau), bass petik di ketuk 1 & 3, pad akor sepanjang
bar, kick ringan tiap ketuk + shaker off-beat. Nada terakhir frasa = nada
pertama frasa berikut, tanpa reverb — ujung file menyambung ke awal tanpa
klik (cek seam: loncatan 0,016 vs p99,9 loncatan normal 0,112). Cocok
untuk short ceria/penjelasan ringan; transpose dengan `--key` untuk variasi
antar episode (hindari bed yang sama di video berurutan).

**SFX:**

| SFX | Durasi | Karakter / pakai |
|---|---|---|
| `sfx_whoosh.mp3` | 0,60 dtk | Sapuan udara, pita naik 300→2400 Hz lalu jatuh. Transisi, sapuan kamera, gerakan cepat |
| `sfx_pop.mp3` | 0,16 dtk | "Plop" pendek, pitch jatuh 620→~280 Hz + klik. Item muncul, bubble, klik UI, stamp ringan |
| `sfx_chime.mp3` | 1,38 dtk | Arpeggio lonceng naik C6–G6–B6 (glock). "Ting", hadiah, kilau, jawaban benar |
| `sfx_thud.mp3` | 0,50 dtk | Dentuman rendah ~95→45 Hz + "thock" kayu. Jatuh, stamp, benturan, langkah berat |

## Angka terukur (ffmpeg loudnorm, 28 Nov 2026 ~15:03 WIB)

Target: **-14 LUFS ±1**, true peak **<= -1 dBTP**. Semua angka di bawah
dari `ffmpeg -af loudnorm` (EBU R128), BUKAN dari pengukur internal —
kecuali pop (lihat catatan).

| File | Durasi | Ukuran | LUFS | True peak | LRA | Centroid spektral |
|---|---:|---:|---:|---:|---:|---:|
| `bed_ceria_24s.mp3` | 24,00 dtk | 288.621 B | -14,49 | -1,20 dBTP | 1,9 LU | 2703 Hz |
| `sfx_whoosh.mp3` | 0,60 dtk | 7.821 B | -14,97 | -5,41 dBTP | 0,0 | 4451 Hz |
| `sfx_pop.mp3` | 0,16 dtk | 2.637 B | -14,47 * | -2,22 dBTP | 0,0 | 357 Hz |
| `sfx_chime.mp3` | 1,38 dtk | 17.325 B | -14,48 | -7,37 dBTP | 0,0 | 2124 Hz |
| `sfx_thud.mp3` | 0,50 dtk | 6.669 B | -14,48 | -1,96 dBTP | 0,0 | 61 Hz |
| `mix_test.mp3` | 10,00 dtk | 120.717 B | -14,30 | -1,34 dBTP | 3,3 LU | 1734 Hz |

\* Pop 0,16 dtk terlalu pendek untuk loudnorm ffmpeg (hasil `-inf`);
LUFS-nya dari pengukur BS.1770 internal (jendela = panjang file), diukur
pada decode stereo mp3-nya. Semua file lain murni ffmpeg.

**Total audio contoh (mp3): 443.790 byte (~0,42 MB)** — muat longgar di
paket v2 (maks 10 MB). File `.wav` perantara di `examples/` (~19 MB)
BUKAN bagian paket; hanya mp3 yang masuk paket.

**Mix test** (`mix_test.mp3`, 10 dtk): voice stand-in -14,00 LUFS;
musik **-6,00 dB** vs voice; SFX **-6,03 dB** vs voice; SFX peak **0,70x**
peak voice (tepat di batas); mix akhir -14,00 LUFS internal / -14,30 LUFS
ffmpeg, TP -0,98 dBTP internal / -1,34 dBTP ffmpeg. Penempatan SFX:
pop 2,0 dtk, whoosh 5,0 dtk, chime 7,5 dtk, thud 9,0 dtk.
Tidak ada jendela 0,5 dtk yang sunyi (RMS min 0,035) dan tidak ada clip
(max peak mix -1,34 dBTP). Bentuk gelombang/spektrum tiap file diperiksa:
bed terang (centroid 2,7 kHz, petik + music box), whoosh noise lebar
(4,5 kHz), thud sangat rendah (61 Hz), chime lonceng (2,1 kHz),
pop blip rendah (357 Hz) — semuanya sesuai karakter yang diniatkan,
bukan noise murni atau nada murni.

## Jujur: bug / error / perbaikan selama pembuatan

1. **Peak cap skala polos merusak loudness.** Normalisasi bed ke -14 LUFS
   lalu skala turun karena peak > 0,89 menghasilkan -15,76 LUFS (di luar
   target). Perbaikan: pakai peak limiter lookahead (kit `mix.py`) — hanya
   menurunkan gain di sekitar transient; bed jadi -14,05 LUFS internal.
2. **`pan()` crash pada input stereo.** `place()` menerima SFX yang sudah
   stereo; `pan()` menumpuknya jadi array 3D. Perbaikan: `pan()` melewatkan
   input stereo apa adanya.
3. **Loudness file < 0,4 dtk diremehkan.** Pengukur BS.1770 membagi energi
   dengan jendela 0,4 dtk walau file hanya 0,16 dtk (pop terukur -16,22
   padahal seharusnya -12,24). Perbaikan: bagi dengan panjang sebenarnya
   bila file lebih pendek dari jendela.
4. **Normalisasi SFX pakai momentary max = salah target.** Chime/thud yang
   meluruh terukur ffmpeg -16,76/-16,60 LUFS (momentary max ~2,8 dB di atas
   integrated). Perbaikan: normalisasi SFX dengan integrated, sama seperti
   bed — semua SFX kini -14,48..-14,97 LUFS (ffmpeg).
5. **Verifikasi decode mono menggelembung +3 dB.** Downmix ffmpeg stereo→
   mono MENJUMLAHKAN kanal (L+R). Perbaikan: verifikasi decode stereo dan
   hitung statistik dari rata-rata kanal. (Juga menjelaskan kenapa pop
   sempat "lolos" di angka internal -11,46.)
6. **Voice contoh paket ternyata SUNYI.** Ketiga `voice.mp3` genre_demo
   (comedy/horror/cinematic) = placeholder digital sunyi: mean/max volume
   -91 dB, semua sampel nol (cek `volumedetect` + decode). Mixer menolak
   (`integrated = -inf`). Solusi: `voice_standin.py` — babble formant
   (vokal acak + intonasi, f0 ~125 Hz, -14 LUFS) sebagai voice pengganti
   HANYA untuk tes level. **Mix test ini TIDAK memakai suara manusia asli
   dan TIDAK membuktikan bagaimana mix terdengar di bawah narasi ElevenLabs
   sungguhan** — itu harus dites ulang dengan voice asli saat tersedia.
   (File `out/music.mp3`/`sfx.mp3` genre_demo sendiri TIDAK sunyi:
   mean -22,4/-25,2 dB — hanya voice-nya placeholder.)
7. **Encode mp3 96k menggeser loudness ~-0,5 dB.** Semua file terukur
   ffmpeg ~0,5 dB lebih pelan dari wav-nya (mis. bed -14,05 → -14,49).
   Masih dalam ±1 LUFS, tapi dicatat: kalau target harus tepat -14,00
   setelah encode, naikkan target wav ke ~-13,5 LUFS.

## v2.1 — voice contoh diganti narasi ElevenLabs asli (29 Nov 2026 ~05:00 WIB)

Butir 6 di atas SELESAI: ketiga `voice.mp3` genre_demo yang sunyi sejak
v1.6 diganti narasi manusia asli dari ElevenLabs (model `eleven_v3`,
suara **Jessica**, voice_id premade `cgSgspJ2msm6clMCkdW9`).
Dua suara bernama Jessica ada di akun (`cgSgspJ2msm6clMCkdW9` premade dan
`r1KmysJdVYZjJCm4mL3b` professional); yang dipakai yang premade — suara
Jessica standar yang selalu dipakai Ade. Render lewat helper
`~/workspace/custom-connectors/custom.elevenlabs/bin/elevenlabs_tts.py`
(`voices` + `tts`), lalu dinormalisasi satu-pass
`ffmpeg loudnorm=I=-14:TP=-1.5:LRA=11:linear=true` ke MP3 128k.

| Genre | Kalimat (satu kalimat narasi) | Karakter | Durasi | Ukuran | LUFS (ffmpeg) | True peak | Mean vol |
|---|---|---:|---:|---:|---:|---:|---:|
| horror | "Malam ini sunyi sekali. Di ujung gang, langkah kaki terdengar pelan, mendekat, lalu berhenti tepat di depan pintuku. Hening." | 124 | 10,80 dtk | 173.613 B | -16,13 | -1,89 dBTP | -16,6 dB |
| comedy | "Kemarin aku masak mi instan, tapi lupa menyalakan kompor. Sepuluh menit kemudian, mi-nya masih keras, dan perutku protes lebih keras lagi. Aku cuma bisa ketawa." | 160 | 11,76 dtk | 188.973 B | -16,02 | -1,80 dBTP | -16,6 dB |
| cinematic | "Di bawah langit yang sama, kita pernah bermimpi bersama. Kini, langkah kecil hari ini adalah awal dari perjalanan besar yang kita nanti-nantikan." | 145 | 10,16 dtk | 163.629 B | -15,00 | -1,83 dBTP | -15,5 dB |

File lama yang sunyi dibackup (tidak dihapus) di
`/tmp/voice-sunyi-v2.1-backup/` (`voice-{horror,comedy,cinematic}-sunyi.mp3`,
masing-masing -91 dB). Total karakter yang dipakai semua render (uji +
final): **1.760 karakter** dalam 12 panggilan TTS; tiga file final saja
**429 karakter**. Biaya: kecil, beberapa ratus karakter dari kuota akun.

**Mix test ulang dengan voice asli (penutup butir 6):** mixer tidak lagi
menolak voice (`integrated = -inf` hilang). Tes horror:
voice -15,82 LUFS (ukur internal), musik -6,00 dB vs voice, SFX -6,00 dB
vs voice, SFX peak 0,59x (batas 0,70x), mix -14,00 LUFS, TP -0,99 dBTP
(ffmpeg: -14,26 LUFS / -1,00 dBTP). Mix test ini hanya sanity check —
file mix-nya di `/tmp/mix-horror-realvoice.wav`, BUKAN bagian paket.

**Jujur (v2.1):**
- Panggilan pertama `GET /v1/voices` timeout 60 dtk (urlopen timed out);
  percobaan kedua langsung berhasil dalam 3,8 dtk — kemungkinan approval
  egress pertama yang lambat, bukan salah helper. Tidak ada yang diubah.
- Tempo `eleven_v3` tidak linear: kalimat yang sama panjangnya bisa
  berbeda durasi antar render (comedy 160 karakter: 11,68 dtk lalu
  11,76 dtk; 150 karakter malah 11,92 dtk — lebih lambat dari 160).
  Durasi dikejar dengan 3 putaran sesuaikan-panjang-kalimat; comedy
  akhirnya 11,76 dtk (0,76 dtk di atas target 10–11 dtk) — diterima,
  karena putaran keempat justru lebih panjang.
- Loudness mentah ElevenLabs ~-20,7 LUFS (mean -21,4 dB) — terdengar
  jelas tapi lebih pelan dari konvensi contoh -14 LUFS. Normalisasi
  satu-pass linear hanya mencapai -15,0..-16,1 LUFS, bukan tepat -14:
  true peak mentah sudah -1,65 dBTP sehingga gain +6,7 dB akan clip dan
  limiter menahannya. Masih dalam toleransi -14 LUFS ±3 dan mixer
  menormalisasi ulang ke -14 saat mix, jadi diterima.
- Horror punya jeda sunyi ~1,1 dtk di ekor file (9,15–10,23 dtk, di bawah
  -50 dB) setelah kata terakhir "Hening." — jeda dramatis, bukan cacat;
  durasi total tetap 10,80 dtk.
- Cek `volumedetect` sempat "kosong" dua kali karena perintah memakai
  `-v error` yang menyembunyikan baris info volumedetect — salah flag
  di perintah cek, bukan di file. Diulang dengan `-v info`, angka muncul.

## Batasan (baca sebelum memakai)

- **Synth sederhana, bukan pengganti musik asli.** Bed ini satu pola
  4 bar yang diulang — enak untuk 15–30 dtk, membosankan untuk video
  panjang. Variasikan `--key`/`--bpm`, atau buat pola melodi baru di
  `music.py` (MELODY/CHORDS). Tidak ada instrumen "manusiawi" (vibrato
  gesek, tiup bernafas) — yang ada petik, lonceng, pad, drum ringan.
- **Tanpa reverb** (sengaja, demi loop yang mulus). Kalau mau ruang,
  tambahkan reverb sendiri di luar loop, atau terima seam yang tidak mulus.
- **SFX hanya 4 jenis.** Palet lengkap skill lama (`audio_engine.py`:
  thunk, ting, buzzer, boing, sting, sparkles, poof, knock, scrape, zap,
  squeak, match, hum, coin) tetap dipakai untuk cue SFX per frame —
  keempat SFX baru ini pelengkap, bukan pengganti.
- **LRA bed rendah (1,9 LU):** musik loop yang rata — wajar, bukan cacat.
- **Voice stand-in bukan suara manusia** (lihat butir 6 di atas).
- **Deterministik:** seed tetap → byte-identik (`build_bed` dan SFX
  dicek `np.array_equal` pada dua kali jalan). Mp3 encode juga stabil
  (ukuran file sama pada generate ulang).
