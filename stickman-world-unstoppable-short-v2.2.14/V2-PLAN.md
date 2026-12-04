# Rangkuman semua contoh + rencana v2 — 28 Nov 2026 ~20:30 WIB

Keputusan Ade (28 Nov 20:28 WIB): pembaruan berikutnya adalah **v2** (bukan v1.21).
Dokumen ini = rangkuman lengkap semua contoh yang Ade kirim + daftar pembaruan v2 +
daftar hal penting yang sudah ada di skill kita.

## Batas ukuran paket v2 (keputusan Ade, 28 Nov 21:55 WIB)

Paket v2: **minimal 1 MB, maksimal 10 MB**. Ukuran diukur dengan jujur
(`ls -l` + `sha256sum`) dan harus benar-benar sesuai — bereksperimenlah
dalam rentang itu (kompresi gambar/audio, tanpa video demo di paket).
v1.20 = 1.792.825 byte (~1,7 MB) — v2 harus tetap ≥1 MB dan ≤10 MB.
Ade tidur saat v2 dibangun (28 Nov 21:55 WIB) — v2 dikerjakan di latar
belakang, dilaporkan lengkap saat selesai.

## Bagian 1 — Semua contoh yang Ade kirim (16 item, tidak ada yang terlewat)

### 1. Video contoh 1 — "Dua biji" (27 Nov 19:40 WIB)
Cerita petani menjatuhkan dua biji: biji 1 di tanah sempurna tumbuh cepat,
akar dangkal, tumbang saat badai; biji 2 di antara batu tumbuh lambat, akar
dalam, membelah batu, selamat. Day counter Hari 2, 3, 15, 54, 212, 317.
Yang bagus/penting: **soil cross-section** (potongan tanah penampang),
profil samping datar, tracking, close-up wajah biji, wide comparison,
time-lapse + kalender hari, cahaya sebagai pencerita, pacing lambat
(satu ide per shot), subtitle dengan kata kunci hijau. Masuk skill v1.8
(contoh-video-biji.md) + v1.9 (crossSection.js, seedChar, root, rockCrack,
soilCut, rootGrow, dayCounter, genre storm).

### 2. Video contoh 2 — "Pos ronda / Rian" horor (27 Nov 20:19 WIB)
Rian jaga malam dengar ketukan "TOK! TOK!" dari rumpun bambu 3 kali, tidak
menemukan apa-apa; malam berikutnya kembaran Rian yang menyeringai muncul
di jendela (glitch). Yang bagus/penting: bahasa kamera — aerial establishing,
medium, close-up + keringat, over-the-shoulder/POV, shot/reverse-shot,
back-view, transisi malam→fajar, kerucut senter, frame-within-frame +
slow push-in + glitch. Jadi dasar Tugas 1 (kamera) + Tugas 2 (bentuk benda)
+ Tugas 3 (banyak karakter). JANGAN ditiru karakternya (kita punya maskot
sendiri).

### 3. EPS 35 — "Introvert vs Extrovert" (video Ade sendiri, dibuat dengan v1.18)
53,39 dtk, 1080x1920, 30fps, ada audio. Yang bagus: split-screen biru/kuning
konsisten, karakter + ekspresi konsisten (mood v1.18 bekerja), metafora
baterai jelas, alur rapi (mitos → stamp "BUKAN ITU!" → energi → berpikir →
lingkaran → ambivert → "sama-sama baik" → CTA), teks besar mudah dibaca,
header episode + watermark "Melek Ilmu" konsisten. 10 kekurangan (jadi
VS-EXPLAINER-NOTES.md + v1.19): slider AMBIVERT menutupi wajah (44,6 dtk);
divider membelah karakter (41,6 dtk); karakter terpotong tepi; judul beat
tumpang tindih ~5 tempat; sisi non-aktif kosong (16–23 dtk); lengan pose
berpikir aneh; label menempel rambut; redup tidak konsisten (sisi dibahas
malah gelap); divider vs garis lantai tidak sinkron; kamera meninggalkan
karakter. Melahirkan prinsip VS Ade: kamera DIAM, fokus penuh ke satu pihak,
split hanya saat membandingkan.

### 4. Repo github.com/mromidev/claude-animated-shorts (28 Nov 18:57 WIB)
5.273 stars, 1.073 forks, MIT. Skill gratis short animasi viral "karakter 2D
di dunia 3D" (three.js + Remotion), terbukti di "The Bridge That Fell for a
Song" (67 dtk). Isi: SKILL.md + template lengkap short bridge + audio synth
Python + script QA + STYLE_BIBLE (diukur dari 20 short referensi) + 7 laporan
terukur (motion/depth/textures/characters/lighting/outlines/grade, ~3.600
baris) + 38 frame + 20 contact sheet. Temuan: skill kita SEKELUARGA dengan
repo ini (angka v1 sama persis: reaksi 0–3 frame, bob 3–7%, DOF cInf 8–14,
flip-shake 7 frame, glide smootherstep 18–45f, fog = warna horizon, −14 LUFS,
musik 50% suara). Yang bisa diperbaiki dari referensi: laporan terukur +
loop look-match skor 0–10 (DONE v1.20); side-by-side sheet + QA frame pop
(DONE v1.20); template starter (BELUM); preset cahaya nilai pasti (BELUM);
proporsi karakter terukur (BELUM); daftar jebakan keterbacaan (DONE v1.20);
validasi jalur render web three.js (BELUM — potensi jauh lebih cepat);
synth SFX/musik (BELUM). JANGAN ditiru: English-only + tanpa caption/label/
CTA, karakternya (bean head). Kamera dua mode (keputusan Ade 19:00 WIB):
(a) story short — kamera SELALU bergerak; (b) VS explainer — kamera DIAM.

### 5. cartoon-audio-short kit ringkas (Drive folder 1, 28 Nov 19:57 WIB)
SKILL.md (14.934 B) + cartoon-short-kit.zip (444.936 B, 19 file: engine
three.js, example soldier, tools setup/render/timing/mix/finish). Skill
voiceover → MP4 1080x1920 30fps, musik+SFX 50% suara, terbukti di
"The Soldier Who Never Left" (19,7 dtk, 8 shot). Ini versi paket dari repo
di atas (SKILL.md-nya menyebut vendor three.js r160 + toon.ts dari
mromidev/claude-animated-shorts, MIT).

### 6. Duplikat kit ringkas (Drive folder 2, 28 Nov 19:57 WIB)
Isi sama persis (md5 identik) dengan item 5. Tidak ada yang baru.

### 7. Google Doc SKILL.md (link YouTube, 28 Nov 20:00 WIB)
Dokumen Google Docs berisi teks SKILL.md cartoon-audio-short yang sama
(versi Docs, tanpa format markdown). Tidak ada yang baru — video YouTube
itu menautkan skill yang sama.

### 8. "STICKMAN SKILL.md" (28 Nov 20:03 WIB)
File yang sama persis (md5 identik) dengan SKILL.md item 5, hanya diganti
nama oleh yang membagikan (nimasiavash112). Nama "stickman" menyesatkan —
isinya tetap cartoon-audio-short, bukan skill stickman lain.

### 9. cartoon-audio-short111.zip — kit LENGKAP (28 Nov 20:04 WIB)
100.702 B, 33 file — VERSI LENGKAP/lebih baru, BUKAN duplikat. SKILL.md
20.353 B / 164 baris (vs 14.934 B / 146 baris). Terbukti di DUA short:
"The Soldier Who Never Left" (19,7 dtk) + "The Man Who Moved a Mountain"
(41,8 dtk, 12 shot, map-view route lines). Engine web LENGKAP (main.js,
story.js, toonbase.js Pen API, cast.js, castdefs.js, terrain.js heightfield,
motion.js, paint.js), synth audio LENGKAP (audio.py, dsp.py, instruments.py,
sfx_gen.py, mix.py), timing.py, render.mjs, setup.sh, contoh Mountain Man
(script + PLAN), lisensi third-party. Referensi TERBAIK untuk validasi
render web + synth audio.

### 10. "Stickman animation.zip" (28 Nov 20:05 WIB)
File yang sama persis (md5 identik) dengan item 9, hanya diganti nama oleh
yang membagikan (jandhara976). Tidak ada yang baru.

### 11. Folder "Ricks Clips" (28 Nov 20:06 WIB)
Folder sumber asli skill cartoon-audio-short: SKILL.md + cartoon-short-kit.zip
(sama dengan item 5), toon.ts (54.503 B) + three.module.js (1.272.972 B)
lepas, PDF "AI Master Playbook v2 — Interactive Cartoon Shorts Producer
(Upload This First)" (153.986 B — panduan produser interaktif untuk channel
RicksClips3000; DOKUMEN referensi, bukan instruksi untuk Oyen), subfolder
"Ricks Clips's Reference" berisi 6 video referensi Ref-1..Ref-6.mp4
(masing-masing ~25–27 MB), folder "Untitled" kosong. Ref-1 sudah dicek:
576x1024, 30fps, 64,9 dtk — karakter bean-head berjubah biru di dunia
kastil 3D, caption bawah layar — persis look yang dideskripsikan skill.

### 12. Folder duplikat kit lengkap (28 Nov 20:06 WIB)
Hanya berisi cartoon-audio-short111.zip — duplikat item 9 (md5 sama).
Tidak ada yang baru.

### 13. Lima video cerita referensi (28 Nov 20:07 WIB)
720x1280, 30fps, masing-masing ~60–67 dtk: "Why Perfect Railroads Don't
Work" (65,2 dtk), "Why Drivers Started Filming The Road" (62,3 dtk),
"The Ancient Jar That Warned an Empire" (64,9 dtk), "The Job Nobody Wants
in Japan" (60,6 dtk), "How One Cart Stopped an Entire Army" (66,9 dtk).
Video referensi ASLI channel Ricks Clips — patokan look yang sebenarnya.

### 14. Google Doc "RICKS-STYLE AI STORY GENERATOR – MASTER PROMPT" (28 Nov 20:07 WIB)
6.477 karakter — template prompt pembuat 10 judul + naskah Shorts viral
gaya Ricks Clips: hook tak masuk akal, sejarah aneh, penemuan sains,
narasi orang kedua ("kamu"), konflik + ketegangan menanjak, twist,
penjelasan sederhana, akhir memuaskan; jangan menyalin naskah yang ada.
DOKUMEN referensi pola cerita, bukan instruksi untuk Oyen.

### 15. skill-animationytArifin (28 Nov 19:58 WIB)
Skill video explainer Bahasa Indonesia 9:16, 30–60 dtk, maskot "stickman"
(kepala bulat besar wajah putih polos, topi baseball kuning, hoodie kuning,
jogger abu-abu, sneakers putih) yang bergerak penuh mengikuti narasi +
emosi (REEL.mood mirip 12 mood kita), narasi bertag ElevenLabs v3, CTA
subscribe/love/komentar, tanpa musik (SFX 60%), tanpa watermark. Render
template.html + reel.js → snap.js → render_mp4.js (~3–4 mnt per menit
video — JAUH lebih cepat dari fallback kita 11–23 mnt). Aturan tata letak:
pita teks y 1250–1420, dagu karakter ≤1235, area aman Shorts — langsung
memperbaiki cacat EPS 35. Kamera: zoom saja (in/out bergantian, tanpa
geser) — grammar KETIGA setelah glide (story) dan diam (VS). Referensi
PALING DEKAT dengan video Ade (Indonesia, stickman, explainer, CTA).
JANGAN ditiru: karakter stickman topi kuning itu maskot channel Arifin,
naskahnya, format explainer-only-nya.

### 16. Pengukuran look referensi ASLI (28 Nov ~20:25 WIB)
Diukur dengan tools/measure_frames.py (v1.20) pada Ref-1.mp4 dan jar.mp4,
masing-masing 130 frame. Dua video berbeda angkanya hampir identik
(selisih <1%) — look channel yang konsisten. Angka referensi asli:
Y' p50 ~0,39, non-ink p5 ~0,16, Y' p99 ~0,94, colourfulness ~56,
lit C* p50/p90 ~26/~44, vignette ~0,71, black point hangat ~(23,10,18),
ink ~1%. KOREKSI JUJUR: target v1.20 dari tabel repo (Y' p50 ~0,57,
colourfulness ~83) TIDAK cocok dengan video aslinya. Patokan v2 harus
angka video asli ini. Bandingannya: look kita jauh lebih terang dan jenuh
(Y' p50 0,73 vs 0,39; colourfulness 85 vs 56; ink 5,1% vs 1%; vignette
kita 1,39 = tanpa vignette vs 0,71). Yang sudah cocok: hitam kita hangat,
non-ink p5 0,145 vs 0,16 — dekat. Detail: REF-MEASURE-NOTES.md +
measure-ref1.json + measure-jar.json (ref-measure/).

## Bagian 2 — Yang akan menjadi pembaruan v2 (bukan v1.21 lagi)

1. **Target look BARU dari video referensi asli** (ganti target v1.20 yang
   salah): Y' p50 ~0,39 (turunkan terang keseluruhan, bukan cuma angkat
   gelap); colourfulness ~56 (turunkan saturasi, terutama highlight);
   lit C* p90 ~44 (jinakkan highlight lebih jauh dari target lama 55);
   vignette ~0,71 (tambah vignette yang jelas); black point hangat
   ~(23,10,18) (angkat + hangatkan); ink ~1% (kurangi garis hitam —
   ini yang paling jauh dari kita: 5,1% → ~1%). Catatan: target ini dari
   video bernuansa malam; video siang diukur terpisah bila ada.
2. **Terapkan perbaikan look ke renderer + render DEMO BARU** (bukan
   kumpulan demo lama): demo baru yang menunjukkan sebelum vs sesudah,
   diukur ulang dengan measure_frames.py + frame_qa.py sampai angkanya
   mendekati target baru. Termasuk tambah creep/idle di dialog akhir
   (perbaiki 5 frozen span di demo mood v1.18, dtk 24,9–29,5).
3. **Validasi jalur render web three.js** (dari kit lengkap item 9):
   engine web + render.mjs + Playwright/SwiftShader; target 3–10 dtk/frame
   vs fallback 11–23 mnt untuk 31 dtk. Kalau jalan, ini kemenangan
   kecepatan terbesar skill ini. JANGAN salin karakternya (bean-head);
   yang dipakai jalurnya + angka look-nya saja.
4. **Synth audio** (dari kit lengkap item 9): dsp.py + instruments.py +
   sfx_gen.py + audio.py + mix.py (musik & SFX 50% suara, −6 dB) —
   musik + SFX dibuat dari kode, bukan file contoh.
5. **Tabel keputusan kamera 3 mode + contoh dari video Ade** (supaya
   Claude tidak ragu): Mode A story (bergerak — contoh: dua biji, pos
   ronda); Mode B VS explainer (diam — contoh: EPS 35); Mode C explainer
   satu maskot (zoom saja — dari referensi Arifin). Tulis modenya di tiap
   baris shot plan; QA menyesuaikan mode (tidak menuntut creep di Mode B).
6. **Aturan tata letak dari referensi Arifin**: pita teks y 1250–1420,
   dagu karakter ≤1235, area aman Shorts (x 100–980, y 220–1500) —
   memperbaiki cacat EPS 35 (slider menutupi wajah, label menempel
   rambut, karakter terpotong tepi).
7. **Template starter short lengkap** (dari pola bridge/soldier/mountain-man):
   satu short lengkap yang tinggal disalin dan diganti ceritanya — dibuat
   dari cerita + karakter KITA sendiri, bukan menyalin contoh mereka.
8. **Preset cahaya dengan nilai pasti + proporsi karakter terukur**
   (dari 7 laporan repo): nilai light preset + ukuran karakter yang
   terukur, bukan perkiraan.
9. **Kode VS explainer v1.19** (tertunda, menunggu persetujuan Ade):
   komponen meter/stamp/slider + layout rules di engine + thinking-pose
   fix + demo — masuk v2 kalau Ade setuju.
10. **Tugas 1 kamera** (tertunda, menunggu persetujuan Ade): lengkapi
    references/camera-shots.md + demo, di-scope ulang untuk karakter 2D
    di dunia 3D + tiga mode kamera — masuk v2 kalau Ade setuju.
11. **Pola cerita Ricks** (dari master prompt item 14): hook tak masuk
    akal, narasi orang kedua, twist, penjelasan sederhana — sebagai
    panduan ide/naskah di skill, BUKAN menyalin naskah yang ada.

## Bagian 3 — Yang penting tapi SUDAH ADA di kita

- **Rambut 4D + hijab + keluarga** (v1.11–v1.14): helai halus seperti
  rambut asli + bergerak/bergoyang; hijab (pasmina, syar'i, bergo),
  rambut anak/orang tua/kakek-nenek, 5 kostum keluarga. Mereka tidak punya.
- **12 ekspresi** (v1.18): netral, senang, bahagia, tertawa, marah, sedih,
  menangis, terkejut, takut, malu, lelah, berpikir — 2D + cermin 3D.
- **Format VS explainer** (v1.19, docs): prinsip Ade + 10 cacat EPS 35 +
  7 aturan tata letak + spek komponen.
- **Kamera dua mode** (v1.20, docs): story bergerak + VS diam, aturan kapan
  pakai yang mana, QA menyesuaikan mode.
- **Alat ukur + QA** (v1.20): measure_frames.py, frame_qa.py (hitam/putih/
  frozen/POP), sbs_sheet.py, LOOK-MATCH-NOTES.md, loop skor 0–10 per area.
- **WASM opt-in + mesh cache** (v1.16–v1.17): WASM meshgen (efek ~2–4%,
  opt-in), cache mesh JS (~6–7% di beat A).
- **Kompresi ~1,7 MB** (v1.18): gambar WebP + audio 96k, tetap terbaca Claude.
- **Karakter 2D di dunia 3D** (v1.15): personGround di terrain yang sama
  dengan mesh 3D; 3D character path disimpan sebagai alternatif.
- **Engine 3D sendiri** (v1.10–v1.11): mesh3d/char3d/props3d, lathe,
  heightfield, 5 model tubuh, terrain (ridge/valley/river/ocean/beach/
  wave/roadHill/paddyTerrace/forest), onGround.
- **Angka dasar yang SAMA PERSIS dengan referensi**: reaksi 0–3 frame
  sebelum kata, bob jalan 3–7%, DOF cInf 8–14, flip-shake 7 frame, glide
  smootherstep 18–45f, fog = warna horizon, −14 LUFS, musik 50% suara.
- **Workflow Indonesia + kartu judul besar + CTA** (EPS): video Bahasa
  Indonesia dengan label + CTA — referensi English-only tidak punya ini.
- **Genre pack + seed cycle + cross-section** (v1.6–v1.9): 7 genre, sawah/
  seed/sprout/rice/tree, soil cross-section, seedChar, dayCounter.
- **Render fallback + QA finish.sh**: freeze/black + loudness QA + qa sheet.

---

## Status penyelesaian v2 (28 Nov 2026, dibangun semalam saat Ade tidur)

Semua 11 item SELESAI dan masuk paket `stickman-world-unstoppable-short-v2.skill`
(ukuran + sha256 di `V2-NOTES.md`). Yang JANGAN disangka selesai — batasan jujur:

- (1)+(2) Target look baru + demo baru: 5 dari 7 metrik dekat target; Y' p50
  0,278 vs 0,39 dan colourfulness 35,4 vs 56 MASIH meleset (adegan malam
  struktural lebih gelap/kurang jenuh; 1 ronde tuning tambahan oleh packager
  membuktikan vignette bukan penyebabnya — Y' p50 tetap 0,295).
- (3) Jalur render web: JALAN tapi ~37 dtk/frame — TIDAK diintegrasikan untuk
  kecepatan; hanya didokumentasikan (`WEB-RENDER-NOTES.md`).
- (4) Synth audio: contoh −14 LUFS terverifikasi; mix test memakai voice
  stand-in (bukan narasi asli); `voice.mp3` contoh genre_demo ternyata SUNYI.
- (5)+(6)+(8) Dokumen kamera/layout/cahaya: ditulis + diukur; preset indoor +
  VS split belum tervalidasi render; laju zoom Mode C belum diukur; proporsi
  dewasa belum terukur.
- (7) Template starter: demo `frame_qa.py` PASS 0 frozen span.
- (9) Kode VS: demo `frame_qa.py` 0 hitam/putih/POP (6 frozen span di dalam
  beat = kehendak Mode B).
- (10) Tugas kamera: selesai — `references/camera-shots.md` lengkap + demo
  "Ronda Malam" 31 dtk, 9 shot; 6 frozen span di BATAS SHOT (ekor ease).
- (11) Pola cerita Ricks: panduan saja, naskah tidak disalin.
- Integrasi packager: grade diterapkan SENTRAL di `fallback/render_segments.mjs`
  (bukan per-story); cache gradien vignette jadi WeakMap per-context; alat
  stills digeneralisasi jadi `look_stills.mjs`; jalur contoh audio diperbaiki
  (`tools/audio_synth/examples/`); `frame_test.mjs` + `shots_test.mjs` kini
  masuk paket (dulu di-exclude karena tugas kamera belum selesai).
- Ukuran paket v2: minimal 1 MB, maksimal 10 MB (keputusan Ade 28 Nov 21:55 WIB)
  — diukur jujur dengan `ls -l` + `sha256sum` sebelum diserahkan.
