# V2-NOTES — laporan lengkap skill v2 (28 Nov 2026)

Paket: `stickman-world-unstoppable-short-v2.skill` — ukuran + sha256
final dicatat di laporan penyerahan (di luar paket).

Dibangun semalam (28 Nov 21:55 WIB – selesai pagi) saat Ade tidur, atas
perintah Ade "sekarang kita akan mulai skill v2 nya" (membatalkan
penundaan 21:01 WIB). Koordinator: Oyen; 7 agen anak (docs, audio, VS,
web, starter, look, kamera) + verifikasi mandiri koordinator atas
setiap bagian (tool dijalankan sendiri, frame dicek sendiri, render
dijalankan sendiri, angka diukur sendiri).

Aturan: HANYA MENAMBAH. 0 file lama diubah isinya kecuali 6 file engine
yang memang bagian dari item v2 (r3d.mjs, mesh3d.js, paint.js, chars.js
1 baris, kit.mjs append, shots.js 1 angka) + `references/camera-shots.md`
+ `example/camera_shots_demo/story.mjs` (tugas kamera yang memang belum
selesai) + SKILL.md (append seksi v2). 0 file dihapus. File asli
`stickman-world-unstoppable-short-v1.skill` utuh; semua paket lama
v1–v1.20 diverifikasi utuh dengan sha256 setelah pengemasan (lihat §8).

## 1. Yang baru di v2 (31 file baru + 10 file berubah)

| File | Asal | Isi |
|---|---|---|
| `fallback/r3d.mjs` | look (item 1+2) | INK '#2b2226', lw 3, shadeK 0,68..1,00, `GRADE` + `grade()` |
| `engine/mesh3d.js` | look | Mesh.add lw default 4 → 3 (1 baris) |
| `engine/paint.js` | look | warna tekstur paling gelap diangkat (4 titik) |
| `fallback/render_segments.mjs` | packager | grade SENTRAL per frame; `GRADE` override / `false` |
| `fallback/kit.mjs` | VS (item 9) | append 86 baris: VS_SAFE, VS_DIM, VS_CAM, vsSplit, vsFocus |
| `engine/chars.js` | VS | pose berpikir: tangan (338,452) → (328,410) (1 baris + komentar) |
| `engine/shots.js` | kamera (item 10) | closeUp.dist 1,8 → 2,2 m (1 angka) |
| `engine/vs.js` | VS | drawVsMeter, drawVsStamp, drawVsSlider, VS_SAFE |
| `look_stills.mjs` | packager | alat tuning grade (stills 540×960 + `--grade`) |
| `example/look_v2_demo/story.mjs` | look | demo "Pulang di Bawah Bulan" (930f, 31 dtk) |
| `example/vs_demo/story.mjs` | VS | demo "Pagi vs Malam" (900f, 30 dtk) |
| `example/camera_shots_demo/story.mjs` | kamera | demo "Ronda Malam" (930f, 31 dtk, 9 shot) |
| `example/starter_short/story.mjs` + README | starter | template "Pintu kulkas lengket" (1080f, 36 dtk) |
| `frame_test.mjs`, `shots_test.mjs` | kamera | kini MASUK paket (dulu di-exclude, tugas belum selesai) |
| `tools/audio_synth/` (8 .py + 6 .mp3) | audio (item 4) | synth musik/SFX + mix −14 LUFS |
| `CAMERA-DECISION.md` | docs (item 5) | 3 mode kamera + contoh video Ade |
| `LAYOUT-ARIFIN-NOTES.md` | docs (item 6) | aturan layout Arifin + peta cacat EPS 35 |
| `LIGHT-PRESETS.md` | docs (item 8) | preset cahaya + proporsi karakter terukur |
| `RICKS-PATTERNS.md` | docs (item 11) | pola cerita Ricks (panduan, bukan salinan) |
| `LOOK-V2-NOTES.md` | look | laporan ukur look + loop 0–10 |
| `VS-ITEM9-NOTES.md` | VS | laporan item 9 |
| `CAMERA-NOTES.md` | kamera | laporan item 10 + cek visual per shot |
| `SYNTH-AUDIO-NOTES.md` | audio | laporan synth audio |
| `WEB-RENDER-NOTES.md` | web | laporan validasi jalur web |
| `V2-PLAN.md` | rencana | rencana 11 item + status penyelesaian |
| `V2-NOTES.md` | packager | dokumen ini |
| `ref-measure/` (notes + 2 JSON) | ukur | target look dari video referensi asli |
| `references/camera-shots.md` | kamera | 13 shot lengkap (dulu parsial) |
| SKILL.md | packager | append seksi v2 |

## 2. Look v2 — angka terukur vs target (item 1+2)

Target (video referensi asli, Ref-1 + jar, 130 frame tiap video,
selisih < 1%): Y' p50 ~0,39, non-ink Y' p5 ~0,16, Y' p99 ~0,94,
colourfulness ~56, lit C* p50/p90 ~26/~44, vignette ~0,71, black point
hangat ~(23,10,18), ink ~1%.

Demo baru "Pulang di Bawah Bulan" (Dito + Nenek, senja→malam, 4 shot,
930 frame, diukur 62 frame tiap ke-15, 540×960):

| Metrik | Target | Demo v2 | Baseline v1.18 | Penilaian |
|---|---|---|---|---|
| Y' p50 | ~0,39 | 0,278 | 0,731 | MASIH −0,11 |
| Y' mean / p75 | ~0,40 / ~0,49 | 0,307 / 0,353 | 0,652 / — | masih gelap |
| non-ink Y' p5 | ~0,16 | 0,172 | 0,145 | DEKAT ✓ |
| Colourfulness | ~56 | 35,4 | 85,4 | MASIH −21 |
| lit C* p50 / p90 | ~26 / ~44 | 18,3 / 42,8 | 31,4 / 69,6 | p90 DEKAT ✓ |
| Vignette | ~0,71 | 0,745 | 1,390 | DEKAT ✓ |
| Black point (video H.264) | (23,10,18) | (18,5; 11,8; 19,8) | (15,6,12) | G/B dekat, R −4,5 |
| Black point (still PNG) | (23,10,18) | (23,0; 17,3; 26,8) | — | R TEPAT ✓ |
| Ink frac | ~0,01 | 0,015 | 0,051 | DEKAT ✓ |
| Frozen span ≥12f | 0 | 0 | 5 span | TERCAPAI ✓ |
| POP / hitam / putih | 0 | 0 / 0 / 0 | 0 | ✓ |

Verifikasi mandiri koordinator (4 frame, `look_stills.mjs` + grade
sentral): Y' p50 0,295, colourfulness 38,6, C* p90 42,2, vignette
0,715, ink 0,012, black point [23,0; 17,4; 26,9] — cocok dengan ukur
agen (black point PNG identik sampai 0,1). Grade sentral di
`render_segments.mjs` mereproduksi look demo persis.

**Ronde tuning packager (28 Nov, setelah merge):** varian vig 0,05
(vignette dikurangi) → Y' p50 TETAP 0,295, colourfulness 38,7,
vignette 0,767 (malah menjauh dari target 0,71). Kesimpulan: vignette
bukan penyebab gelap; adegan malam luar ruang secara struktural lebih
gelap/kurang jenuh dari video referensi (dinding batu terang + api).
Satu-satunya tuas tersisa adalah adegan itu sendiri (lebih banyak
cahaya) atau warna lift (black point R sudah TEPAT 23,0 — menaikkan
lift akan melewati target). Default grade dipertahankan; meleset
didokumentasikan, bukan ditutup-tutupi.

## 3. Demo-demo v2 (semua render ulang dari work copy hasil merge)

Render ulang 28 Nov 16:32–16:57 UTC (25 menit total untuk 4 demo;
jauh lebih cepat dari waktu agen karena VM sepi — waktu agen
melambat oleh render paralel lain). Semua memakai grade sentral
(`render_segments.mjs`) — demo look yang tadinya memanggil grade()
sendiri sudah dihapus panggilannya supaya tidak double-grade.

| Demo | Render | Durasi | Ukuran | sha256 | frame_qa |
|---|---|---|---|---|---|
| look "Pulang di Bawah Bulan" (31 dtk) | 403 dtk | 31,0 dtk | 7.617.614 B | 31c62bab… | PASS 0/0/0/0 |
| VS "Pagi vs Malam" (30 dtk) | 211 dtk | 30,0 dtk | 4.970.811 B | 2635fa79… | 0/0/0; 7 frozen di dalam beat (Mode B) |
| kamera "Ronda Malam" (31 dtk) | 613 dtk | 31,0 dtk | 9.589.710 B | 11a8021c… | 0/0/0; 7 frozen di batas shot |
| starter "Pintu kulkas lengket" (36 dtk) | 266 dtk | 36,0 dtk | 8.588.416 B | 340531e3… | PASS 0/0/0/0 |

File demo (nama BARU, di `~/workspace/your_files/`):
`demo-look-v2-final.mp4`, `demo-vs-v2-final.mp4`,
`demo-camera-v2-final.mp4`, `demo-starter-v2-final.mp4`. Versi
scratch (`demo-*-v2.mp4`) disimpan sebagai cadangan, belum pernah
diserahkan ke Ade.

**Bukti grade sentral benar:** demo look hasil render ulang diukur
ulang (62 frame): Y' p50 0,278, colourfulness 35,4, C* 18,3/42,8,
vignette 0,745, ink 0,015, black point (18,5; 11,7; 19,7) — IDENTIK
dengan ukur versi scratch (selisih 0,0–0,1). Grade sentral
mereproduksi look demo persis.

**Cek visual frame dari render ulang (koordinator):** VS f450 — pose
berpikir SUDAH benar (tangan di dagu, bukan kait) + bubble "Kerja
beres!"; kamera f770 — kembaran hanya lewat lubang jendela (perbaikan
depth-sort utuh); starter f400/f800 — diagram karet hisap + panah
tekanan terbaca, wajah/dagu aman (pil subtitle menutupi kaki — sudah
diterima sebagai overlay). Grade tidak merusak demo siang (VS f450
tetap terang dan terbaca).

**Perubahan jumlah frozen span vs versi scratch (jujur):** VS 6 → 7
span (span beat 8 terbelah jadi dua oleh perubahan 2 frame — beat
yang sama, maksud yang sama); kamera 6 → 7 span (span ujung
windowPush saat fade to black ikut terdeteksi). Grade mengubah nilai
piksel sedikit sehingga ambang deteksi frame_qa bergeser — BUKAN
perubahan gerakan. Semua span tetap di tempat yang dijelaskan
(di dalam beat untuk VS, di batas shot untuk kamera).

## 4. Jalur render web three.js — verdict: JALAN tapi TERLALU LAMBAT (item 3)

Validasi nyata (bukan klaim): 10 frame dalam 372,1 dtk — rata-rata
**37,21 dtk/frame** (29,0–59,3 dtk) vs klaim kit 3–10 dtk/frame.
Video 31 dtk ≈ 9,6 jam. Fallback: 8–14 menit untuk video yang sama.
Bahkan klaim kit sendiri (3,5 dtk/frame) = 930 × 3,5 ≈ 54 menit —
lebih lambat dari fallback; perbandingan di rencana mencampur satuan.
**JANGAN integrasikan jalur web untuk alasan kecepatan.** Yang
didokumentasikan: cara menjalankannya (Playwright + Chrome headless
shell 158 via `executablePath`), WebGL 2.0 SwiftShader, dan bahwa
frame-nya benar/kualitas bagus. `tools/render.mjs` skill kita belum
punya `executablePath` (gagal di `chromium.launch` di VM ini) — tidak
diperbaiki (di luar scope v2). Download Playwright Chromium resmi
gagal (persetujuan kedaluwarsa) — jangan diulang tanpa Ade minta.
Detail: `WEB-RENDER-NOTES.md`.

## 5. Synth audio (item 4)

`tools/audio_synth/`: 8 file Python (dsp, instruments, sfx, music,
mix_synth, voice_standin, make_examples, verify_audio) + 6 mp3 contoh
(bed_ceria_24s, sfx_whoosh/pop/chime/thud, mix_test) — total 443.790
byte. Semua dalam target −14 LUFS ±1, true peak ≤ −1 dBTP
(terverifikasi koordinator dengan `verify_audio.py` di paket hasil
merge; whoosh −14,59/−4,53 vs angka agen −14,97/−5,41 — masih dalam
target). Musik & SFX −6 dB dari voice, SFX peak cap 0,70× voice, tanpa
ducking. Batasan: synth sederhana (satu pola 4 bar diulang — cocok
15–30 dtk); tanpa reverb (sengaja demi loop); mix test memakai voice
stand-in formant-babble, BUKAN narasi asli — harus dites ulang di
bawah voice ElevenLabs sungguhan.

**TEMUAN (baru, ditemukan saat v2):** ketiga `voice.mp3` contoh
genre_demo (comedy/horror/cinematic) ternyata SUNYI TOTAL (−91,0 dB)
— placeholder digital sejak v1.6, baru ketahuan sekarang. Jangan
pakai sebagai bed voice. File-file itu TIDAK diganti (aturan hanya
menambah) — dicatat di sini + `SYNTH-AUDIO-NOTES.md`.

Perbaikan packager: jalur contoh di `make_examples.py` +
`verify_audio.py` diperbaiki dari layout scratch (`../../examples`)
ke layout paket (`tools/audio_synth/examples/`) — tanpa perbaikan ini
`verify_audio.py` gagal di paket (`FileNotFoundError`).

## 6. Kamera, layout, cahaya, pola cerita (item 5, 6, 8, 11)

- **Kamera 3 mode** (`CAMERA-DECISION.md`): A story-bergerak, B
  VS-statis, C zoom-saja; tiap shot punya mode; contoh dari video Ade
  (dua biji = A, pos ronda = A, EPS 35 = B). Proporsi karakter
  terukur dari demo-mood-v1.18.mp4 (±10–15 px): anak total ~2,6
  kepala (kepala 1 : badan 0,95 : kaki 0,68), wajah H/W 0,87, mata
  0,40 lebar wajah (referensi 0,26 — mata kita 54% terlalu jauh;
  mengubahnya adalah keputusan desain, bukan koreksi diam-diam).
  Dewasa full-body TIDAK terukur (tidak ada di frame yang bisa
  diukur). Koreksi packager: kutipan `references/reports/` →
  `reports/` (jalur sebenarnya di `ref-claude-animated-shorts/`).
- **Layout Arifin** (`LAYOUT-ARIFIN-NOTES.md`): pita teks y 1250–1420,
  dagu ≤ 1235, area aman Shorts, tiap cacat EPS 35 dipetakan ke
  aturan yang memperbaikinya.
- **Preset cahaya** (`LIGHT-PRESETS.md`): preset siang + senja dengan
  nilai pasti (dari laporan lighting/grade repo); preset indoor + VS
  split adalah TURUNAN — belum tervalidasi render, kalibrasi 2 ronde
  sebelum dipakai tayang.
- **Pola Ricks** (`RICKS-PATTERNS.md`): panduan ide/naskah; naskah
  tidak disalin; bedakan legenda vs fakta; jangan mengarang angka.

## 7. VS explainer + tugas kamera (item 9+10)

- **VS** (`engine/vs.js`, `VS-ITEM9-NOTES.md`): meter/stamp/slider +
  VS_SAFE + VS_DIM 0,45 + VS_CAM + vsSplit/vsFocus; pose berpikir
  diperbaiki (1 baris chars.js). Demo "Pagi vs Malam" 30 dtk Mode B:
  frame_qa 0 hitam/putih/POP; 6 frozen span DI DALAM beat = kehendak
  Mode B. Cacat kecil: stamp menutupi sebagian pill header ~5 frame;
  langit kosong di beat split; sisi malam yang diredup sangat gelap
  (0,45 di atas langit yang memang gelap); demo bisu; render ~22 mnt.
- **Kamera** (`references/camera-shots.md`, `CAMERA-NOTES.md`): 13
  shot lengkap; demo "Ronda Malam" 31 dtk, 9 shot, Mode A; actioncheck
  bersih (no snapping); shots_test bersih (13/13). frame_qa: 0 hitam/
  putih/POP, verdict CHECK dengan 6 frozen span DI BATAS SHOT (ekor
  ease smootherstep + hold(8) standar shotKeys — kamera bergerak di
  tiap shot, hanya pelan di ekor ease). Bug yang diperbaiki saat
  menyelesaikan demo: (1) kepala lawan bicara masuk frame di
  shot/reverse (jarak aktor 1,8 → 3 m); (2) tokoh luar menembus
  dinding jendela (dinding pakai `S.box` supaya ikut depth-sort);
  (3) close-up dagu terpotong + bahu hilang (closeUp.dist 1,8 → 2,2
  m); (4) angka dist di doc dikoreksi ke angka engine. Belum
  diperbaiki: alis nervous terbelah (artefak mesh wajah, di luar
  scope kamera); topi polisi tampak mengambang; beat "senja" terbaca
  terang (warna properti tidak ikut genre); efek glitch RGB tidak bisa
  dibuat renderer fallback (diganti slow push-in + fade to black);
  Mode B/C belum punya demo di paket ini (doc saja).

## 8. Verifikasi paket

- `unzip -t`: no errors detected in compressed data.
- Isi: 247 entri (file + direktori), 4.349.926 byte uncompressed.
- 0 mp4, 0 wav, 0 `__pycache__` di dalam paket.
- Semua paket lama v1–v1.20 (23 file) diverifikasi utuh dengan
  `sha256sum -c /tmp/v2-old-hashes.txt` — semua OK. File asli
  `stickman-world-unstoppable-short-v1.skill` (sha256 e7c1d370…)
  tidak disentuh.
- Semua file baru di §1 terkonfirmasi ada di dalam paket (dicek
  lewat `unzip -l`, termasuk `engine/vs.js`, `tools/audio_synth/`
  lengkap, 4 story demo, `frame_test.mjs` + `shots_test.mjs`,
  `V2-PLAN.md`, `V2-NOTES.md`, `look_stills.mjs`).
- Ukuran paket + sha256 final dicatat di laporan penyerahan (di luar
  paket — angka itu tidak bisa ditulis di dalam paket itu sendiri,
  karena mengubah isi paket mengubah sha256-nya).

## 9. Batasan jujur v2 (ringkas — detail di SKILL.md seksi v2)

1. Y' p50 0,278 vs 0,39 dan colourfulness 35,4 vs 56 — MASIH meleset.
2. Preset indoor + VS split belum tervalidasi render.
3. Laju zoom Mode C belum diukur dari video Arifin.
4. Lebar garis ink belum diukur (perpendicular scan belum ada).
5. Kecepatan kamera px/frame belum diukur (phase correlation belum ada).
6. Tidak ada karakter dewasa full-body yang terukur.
7. Preset cahaya repo memakai three.js + shader — tidak langsung
   berlaku untuk fallback canvas 2D; harus diterjemahkan + diukur ulang.
8. `voice.mp3` contoh genre_demo sunyi; mix test synth memakai voice
   stand-in.
9. Jalur render web JALAN tapi ~37 dtk/frame — bukan pengganti fallback.
10. Demo kamera: 6 frozen span di batas shot (ekor ease, bukan freeze
    tengah shot).
11. Angka penyesuaian target v2 (sunI ~1,7, hemiI ~0,65, vignette k
    ~0,16–0,20, kurva y(0) ~0,06) adalah perkiraan skala linear, bukan
    hasil fit — yang mengikat adalah hasil ukur `measure_frames.py`.

## 10. v2.1 — fix release (29 Nov 2026 pagi; perintah Ade 04:47 WIB)

Ade melihat demo v2 ("udah okeh banget, dah keren") + 2 perintah:
(1) demo kamera "Ronda Malam" harus FULL MALAM, jangan ada adegan
siang; (2) lanjutkan perbaikan sisanya. Target selesai sebelum siang
— Ade coba buat video di Claude siang itu. Koordinator: Oyen;
4 agen anak (kamera, look, audio, validasi) + verifikasi mandiri
koordinator atas setiap bagian.

### 10.1 Demo kamera full malam (item A)
- `example/camera_shots_demo/story.mjs` ditulis ulang: `genreAt()`
  selalu 'horror', `street()` selalu night, HUD malam disatukan
  (HUD_DAY + HUD_DUSK dihapus), judul beat baru "DI WARUNG MALAM"
  dan "MENATAP KEBUN GELAP", light holes baru untuk warung + back
  view, warna properti warung digelapkan manual (desk #b27a44→
  #6a4526, signboard #c8954a→#7a5a30). Framing/kamera/durasi/timeline
  tidak berubah. Detail: `CAMERA-NOTES.md` seksi v2.1.
- Demo baru `~/workspace/your_files/demo-camera-v2.1-final.mp4`
  (31 dtk, 8.947.867 B, sha256 `845760ca…`); demo v2 tidak ditimpa
  (masih `11a8021c…`). Render 15 mnt 44 dtk.
- Verifikasi koordinator: sha256 + durasi cocok; `frame_qa`
  dijalankan sendiri — 0 hitam / 0 putih / 0 POP, 8 frozen span
  (daftar identik dengan laporan agen); cek visual sendiri 7 frame
  (f0, f240, f490, f560, f660, f770, f905) — semua terbaca malam
  (langit gelap + bintang, tanpa langit biru/pink, tanpa matahari,
  tanpa rumput hijau terang). 2 span baru back view (615–710)
  dibuktikan artefak ambang: MAD f615→f710 = 7,48 (adegan bergerak).
- Jujur (temuan agen kamera): angka QA v2 tidak bisa dibandingkan
  butir-per-butir — file v2 yang diserahkan ke Ade (9.589.710 B)
  bukan file yang di-QA di catatan v2 (10.245.800 B); silent.mp4 v2
  di-encode ulang sesudah QA tanpa QA ulang. Cacat lama yang tersisa:
  pil HUD "EPS 111 · RONDA MALAM" terlihat di atas fade to black
  (f929), alis nervous terbelah, topi polisi "mengambang".

### 10.2 Tuning look — TIDAK KONVERGEN (item B.1)
- Satu ronde terarah, 4 varian pada 16 still yang sama. Varian
  terbaik (V4, overlay + saturasi ringan): colourfulness 57,0 ≈
  target 56, C* p50 25,5 ≈ 26 — TAPI Y' p50 hanya 0,323 (baru
  menutup 31% jarak ke 0,39) dan merusak 3 metrik lolos (vignette,
  non-ink p5, black point R 23,0→25,4). Tidak ada adopsi.
- GRADE default TIDAK berubah (terverifikasi koordinator via grep);
  demo lain TIDAK perlu di-render ulang. Temuan: saturasi BISA
  diperbaiki grade, kecerahan TIDAK BISA (setiap tuas cerah ikut
  mengangkat bayangan); akar masalah adegan, bukan grade. Kuirk:
  `mul > 1` diam-diam tidak berpengaruh (`grey()` clamp ke 255).
  Detail: `LOOK-V2-NOTES.md` seksi v2.1.

### 10.3 Voice genre_demo kini bersuara (item B.2)
- 3 `voice.mp3` (horror/comedy/cinematic) diganti narasi ElevenLabs
  suara Jessica premade (`cgSgspJ2msm6clMCkdW9`, model v3): horror
  10,80 dtk / 124 karakter, comedy 11,76 dtk / 160 karakter,
  cinematic 10,16 dtk / 145 karakter; mean −16,6/−16,6/−15,5 dB
  (dulu −91 dB); LUFS −15,0..−16,1 (toleransi −14 ±3); total
  1.760 karakter dalam 12 panggilan TTS (uji + final). Backup file
  sunyi lama di `/tmp/voice-sunyi-v2.1-backup/`.
- Verifikasi koordinator: durasi (ffprobe) + mean volume (ffmpeg
  volumedetect, `-v info` — `-v error` menyembunyikan barisnya)
  cocok dengan laporan agen. Mix test ulang dengan voice asli
  lolos (−14,00 LUFS). Connector doc + helper
  `custom.elevenlabs/bin/elevenlabs_tts.py` dilengkapi; kunci tidak
  pernah ditulis di mana pun. `GENRE-NOTES.md` baris 36 diperbaiki
  koordinator ("voice.mp3 bisu" → narasi Jessica sejak v2.1).
- Jujur: comedy 11,76 dtk (0,76 dtk di atas target 10–11 dtk) —
  diterima karena putaran keempat justru lebih panjang (tempo v3
  tidak linear/deterministik); horror punya jeda sunyi dramatis
  ~1,1 dtk di ekor setelah kata "Hening."; loudness mentah
  ElevenLabs ~−20,7 LUFS sehingga normalisasi hanya mencapai
  −15..−16 LUFS (mixer menormalisasi ulang ke −14 saat mix).

### 10.4 Validasi tertunda — semua feasible selesai (item B.3–B.4)
- `tools/measure_ink.py` (baru, self-test lolos): perpendicular
  scan, EW median 4,4–7,9 px @1080 (Dito 6,94; Pagi fokus 7,98;
  Pagi split 4,74; Nenek 4,79; EPS35 introvert 5,76). Target repo
  "~3 px" TIDAK dipenuhi siapa pun termasuk EPS35 (~5,2–6,0 px).
  §6.4 LIGHT-PRESETS kontradiktif ("5,0% W kepala" sekaligus
  "~3 px" — 5% dari kepala 200–300 px = 10–15 px). Estimator
  run-length lama terbukti over-read (13,5–43,7 px) — benar diganti.
- `tools/measure_motion.py` (baru, self-test lolos): phase
  correlation + zoom scale search. Translasi demo kamera v2 median
  0,02 px/f @1080 (maks reliabel 0,76); zoom push-in reverseA/B
  +0,35–0,43 %/f. Koordinator mengukur ulang pada render v2.1
  full-malam: median 0,02 px/f, p90 0,1, maks 0,71 — konsisten
  dengan v2. Puzzle windowPush TERPECAHKAN: zoom global terbaca
  0,0 karena latar screen-space statis + kusen keluar layar —
  wajah tumbuh 379→583 px (f815→f900, +0,54 %/f), fov 34°→20°;
  angka 0,0 benar untuk skala global, salah untuk kamera.
- Laju zoom Mode C dari template Arifin (analisis statis, §4.4
  CAMERA-DECISION): hook rata-rata 0,202 %/f (puncak 0,302 %/f);
  adegan normal 0,06–0,09 %/f; punch-in +12%/0,9 dtk (puncak
  8,0 %/f). Titik awal lama 0,14 %/f ternyata mendekati puncak
  adegan panjang, bukan rata-rata.
- Proporsi dewasa full-body TERUKUR (mengejutkan): Dito 3,42 HH;
  Pagi 3,00 HH; Malam 2,67 HH; Nenek 3,10 HH; EPS35 introvert
  3,05 HH; EPS35 extrovert ~3,94 HH. "Dewasa" v2 (2,67–3,10 HH)
  memakai build chibi yang SAMA dengan Dito — tidak ada build
  dewasa 3,5 HH di demo v2. EPS35 (v1.18) konsisten 3,05–3,94 HH
  — jadi v2 MUNDUR dari v1.18 soal proporsi dewasa. Perlu keputusan
  Ade (lihat §10.6).
- Preset indoor + VS split TERUKUR, KEDUANYA BELUM SIAP TAYANG:
  indoor (starter f150/f450/f700) Y' p50 0,597–0,601 (vs klaster
  interior 0,448 → +0,15 terlalu terang), colourfulness 85–87.
  VS split: kiri 0,689, kanan 0,133–0,151 (Δ 0,54–0,56 — DESAIN,
  bukan cacat; kriteria lama "selisih <0,05" salah kaprah untuk
  split siang-vs-malam); sisi Malam 0,098 nyaris siluet, kontras
  ~2:1 — tidak terbaca. Fokus tunggal sehat (Δ 0,004–0,008).
- File: `tools/measure_ink.py` + `tools/measure_motion.py` (baru);
  `LIGHT-PRESETS.md` §8 (baru) + `CAMERA-DECISION.md` (§4.4 baru +
  koreksi §7 butir 2). Self-test kedua tool dijalankan ulang
  koordinator dengan flag benar (`--selftest`) — lolos.

### 10.5 Jalur web — tidak dikejar (item B.5)
Sesuai perintah: ~37 dtk/frame tetap didokumentasikan sebagai
batasan, tidak diintegrasikan.

### 10.6 Yang tetap tertunda + keputusan Ade yang ditunggu
1. Proporsi dewasa v2: chibi (ubah §6.5 LIGHT-PRESETS) atau
   kembalikan dewasa ke ~3,5 HH?
2. Target ink: 3 px vs 5% lebar kepala (kontradiktif di §6.4)?
3. Perbaikan sisi Malam split: naikkan faktor redup 0,45 atau
   tambah light hole di sisi Malam?
4. Kalibrasi indoor (turunkan sunI/hemiI + saturasi) + validasi
   piksel laju zoom Mode C dari video Arifin asli (tidak ada video
   lokal — hanya analisis kode template).
5. Ambang MAD `frame_qa` belum adaptif terhadap adegan gelap
   (span back view v2.1 adalah artefak ambang).
6. Angka §5 LIGHT-PRESETS masih perkiraan; mulut (butir 6) +
   three.js vs fallback (butir 7) belum tervalidasi.

### 10.7 Verifikasi paket v2.1
- `unzip -t`: no errors detected in compressed data.
- Isi: 249 entri (file + direktori), 0 mp4, 0 wav, 0 `__pycache__`.
- Semua paket lama v1–v2 (24 file) diverifikasi utuh dengan
  `sha256sum -c` — semua OK. File asli
  `stickman-world-unstoppable-short-v1.skill` (sha256 e7c1d370…)
  tidak disentuh.
- Diff work copy vs paket v2: hanya file v2.1 yang berubah
  (6 doc + story kamera + 3 voice.mp3 + 2 tool baru); 0 file
  lain tersentuh; GRADE tidak berubah; demo mp4 + `__pycache__`
  ter-exclude dengan benar.
- Ukuran paket + sha256 final dicatat di laporan penyerahan (di luar
  paket — angka itu tidak bisa ditulis di dalam paket itu sendiri,
  karena mengubah isi paket mengubah sha256-nya).

## 11. v2.2 — Borobudur + topi menempel + contact sheet (29 Nov 2026 pagi; perintah Ade 07:16, 07:18, 07:31 WIB)

### 11.1 Prop candi Borobudur (baru)
- `P.candi` di `engine/props3d.js` (setelah `P.mosque`; tidak ada fungsi
  lain yang diubah): 5 teras persegi (8,0 → 3,6 m, tiap 0,75 m) + lis
  bibir + tangga depan (+Z) + 3 teras melingkar (r 1,72 → 1,22 → 0,78 m)
  + 30 stupa lonceng kecil (12+10+8; `low`: 19) + stupa besar di puncak.
  Batu andesit `#8a7f72`, lumut tipis opsional. `prop3D('candi')` =
  4.172 face, bounds x ±4,07 m, y 0–6,97 m. `thing3d('candi')` cache
  jalan. Lihat `BOROBUDUR-NOTES.md`.
- Cek visual (3 still jauh/dekat/close-up): siluet langsung terbaca
  Borobudur; ring stupa berdiri bebas; lonceng + alas + puncak terbaca.
- Bug yang diperbaiki saat build: stupa ring bawah kehilangan puncak
  (ditinggikan ~0,79 m); dinding teras atas lebih besar dari radius ring
  (teras melingkar dikecilkan, stupa diperkecil); cone puncak stupa besar
  melayang (diturunkan 0,14 m).
- Batasan: relief hanya lis bibir; stupa 30 bukan 72; tanpa arca Buddha;
  lonceng agak "telur" dari dekat; hanya satu tangga; proporsi agak
  gemuk (sengaja, supaya terbaca di 9:16).

### 11.2 Demo "Candi Borobudur" (baru, 31 dtk, Mode A, siang)
- `example/borobudur_demo/story.mjs` (5 shot, EPS 202, Dito tanpa topi):
  jalan menuju candi → menengadah + menunjuk puncak → tracking kaki
  teras → menunjuk ring stupa → wide shot candi utuh. Demo
  `demo-borobudur-v2.2-final.mp4` (31,0 dtk, 1080×1920, bisu).
- `frame_qa`: **PASS 0 hitam / 0 putih / 0 frozen / 0 POP** (930 frame).
  Napas dua-sinus (0,007 @0,12 + 0,004 @0,31 rad/f) menghilangkan
  frozen span 6 → 0. Cek visual 11 frame: candi terbaca di semua beat;
  wajah tidak pernah tertutup subtitle; kaki + bayangan utuh.
- Ukur (62 frame): Y' p50 0,643, colourfulness 72,6, ink 0,4% (lebar
  ~4,0 px — estimator over-read), C* p50/p90 25,6/47,5, black point
  (23,7,17,6,17,4), vignette 1,127. Target v2 adalah target MALAM —
  angka siang dilaporkan apa adanya; siang TIDAK digelapkan demi angka.
- Bug saat build: kaki Dito terpotong tepi bawah + subtitle menutupi
  leher (lupa `shift: 190` — kamera ditarik mundur); tangan menunjuk
  terpotong tepi kanan; bukit "gundul" abu-abu (puncak ridge 4–5 m
  memicu blend batu — diturunkan ≤2,8 m); `const breath` terduplikasi
  (SyntaxError, diperbaiki); 2 service restart di tengah render
  (resume; file final dari satu versi story yang sama).
- Sisa: celah langit tipis ~20 px di tepi kanan wide shot; Dito tidak
  naik tangga harfiah; subtitle menutupi kaki Dito di shot E; tangga
  dari dekat seperti tumpukan anak tangga lebar.

### 11.3 Topi menempel (aturan Ade 07:18 WIB)
- Aturan baru: **item yang dipakai harus kontak dengan kepala — cek
  dari depan DAN samping sebelum rilis.** Audit semua topi: 8 topi 3D
  diperbaiki (`cap`/polisi, `hardhat`, `beanie`, `crown`, `wizard`,
  `top`, `grad`, `headband`) + tombol `cap` 2D (`cy−190` → `cy−160`).
  Topi polisi yang dulu mengambang kini menempel (kubah ketat r 0,315,
  bias −0,04; tepi 0,024 dari rambut). Cek visual 47 still depan+
  samping. Lihat `HAT-FIT-NOTES.md`.
- Demo kamera di-render ulang (`demo-camera-v2.2-final.mp4`, 31 dtk,
  8.865.507 B): `frame_qa` 0 hitam/putih/POP, 10 frozen span (v2.1: 8;
  total frame beku sama 287 vs 285 — span terbelah di ambang MAD).
  Cek visual 9 frame: semua full malam; topi baru menempel.
- Bug saat build: render pertama hanya re-concat v2.1 (segmen lama
  di-skip — hapus `seg_*.mp4` dulu baru render penuh); strand
  bleed-through kubah ketat (bias −0,04 + r 0,315); wizard rambut
  menembus kerucut (pecah jadi frustum+kerucut, `caps:false`); pita top
  terkubur + garis ink (pindah y 0,28 + bias −0,02); `/tmp` dibersihkan
  runtime (bukti pindah ke `~/workspace/stickman-skill-work/hat_audit_*/`).
- Sisa: 1 bintik hitam kecil ~5 px per kubah cap/hardhat (artefak
  painter) — STOP; ujung strand menembus di kombinasi rambut acak
  (straw/cowboy/chef).

### 11.4 Contact sheet referensi visual (17 sheet, baru)
- `references/sheets-v2.2/`: 17 sheet WebP q80 @50%, 1.492.486 byte
  (1,42 MiB), 337 sel: tubuh + kostum (depan+belakang), pose, torso,
  rambut 4D + hijab, ekspresi, 84/84 prop (termasuk candi 6 sudut),
  terrain, 13 shot + 3 mode kamera, genre, komponen VS, preset cahaya,
  topi (depan+samping 3D, depan 2D). Semua dicek visual (label terbaca,
  0 blank). Script generator ikut di paket (regenerasi). Lihat
  `SHEETS-NOTES.md`.
- Sheet 17-hats 248 KB (di atas target <150 KB — dipertahankan lengkap;
  total paket tetap ~4,5 MB).
- Cek visual: karakter sheet 01–05 kecil di frame (kamera dist 7,4 m);
  banyak gaya rambut 3D hanya beda tipis; prop pipih nyaris edge-on
  (wujud aslinya di sheet 12); sel split sheet 15 sisi Malam nyaris
  siluet (kondisi skill, bukan cacat sheet).

### 11.5 Bug engine diperbaiki: hex 3-digit crash render
- Temuan agen sheet: `fallback/r3d.mjs` `hex()` mengasumsikan 6 digit →
  `hex('#222') = [34, 2, NaN]` → `'#2102NaN'` → `drawMesh` melempar
  `addColorStop` dan SELURUH frame gagal. Korban: kostum dokter + koki
  (sepatu `#222`) tidak bisa dirender 3D; dasi polisi salah warna.
- Perbaikan 1 baris (expand 3-digit ke 6-digit), terverifikasi koordinator:
  `mulC('#222',1) = #222222`, render dokter/koki/polisi tanpa expandHex
  lolos + cek visual dokter (jas, stetoskop, sepatu gelap terbaca).

### 11.6 Verifikasi paket v2.2
- `unzip -t`: no errors detected in compressed data.
- Isi: 280 entri (file + direktori), 0 mp4, 0 wav, 0 `__pycache__`.
- Semua paket lama v1–v2.1 (25 file) diverifikasi utuh dengan
  `sha256sum -c` — semua OK. File asli
  `stickman-world-unstoppable-short-v1.skill` (sha256 e7c1d370…)
  tidak disentuh.
- Diff work copy vs paket v2.1: hanya file v2.2 yang berubah
  (prop candi, hex fix, topi, story Borobudur, 17 sheet + 8 script,
  3 doc baru, SKILL.md/V2-NOTES.md); 0 file lain tersentuh; GRADE
  tidak berubah; demo mp4 + `__pycache__` + `out/` ter-exclude
  dengan benar.
- Ukuran paket + sha256 final dicatat di laporan penyerahan (di luar
  paket — angka itu tidak bisa ditulis di dalam paket itu sendiri,
  karena mengubah isi paket mengubah sha256-nya).
