# Preset Cahaya dengan Nilai Pasti + Proporsi Karakter Terukur (v2 — DRAFT)

Draf untuk skill stickman v2, 28 Nov 2026. Status: **dokumen saja, belum
diimplementasikan di kode**. Sumber angka cahaya:
`ref-claude-animated-shorts/reports/lighting.md` §9.1
(preset `LIGHTS` day/golden — nilai hasil model + kalibrasi laporan itu)
dan `grade.md` §4 (preset grade day/golden hasil fit). Sumber target
look v2: `ref-measure/REF-MEASURE-NOTES.md` (video referensi asli).
Sumber proporsi: pengukuran frame kita sendiri, §5 dokumen ini.

Peringatan baca dulu: **preset day/golden di §1–§2 adalah preset
KELOMPOK SIANG dari laporan repo — preset itu mereproduksi klaster siang
referensi (Y' p50 ~0,57), BUKAN target v2 dari video referensi asli
(Y' p50 ~0,39, video bernuansa malam).** Jangan pakai preset §1–§2 lalu
berharap angkanya langsung 0,39. Penyesuaian ke target v2 ada di §4 —
dan sebagian penyesuaian itu BELUM tervalidasi render (ditandai jelas).

## 1. Preset SIANG (day) — nilai pasti dari laporan lighting.md §9.1

Matahari relatif terhadap kamera tiap shot, dibekukan per shot.
az = derajat dari sumbu pandang kamera (0 = matahari tepat di depan =
backlight, 90 = samping kanan layar, 180 = di belakang kamera);
el = elevasi.

| Parameter | Nilai | Keterangan |
|---|---|---|
| `az` / `el` | **75° / 48°** | Matahari dari samping kanan, agak tinggi. BUKAN front-lit (29 dari 41 kunci kamera kita yang lama front-lit 116–163° — itu yang bikin pencahayaan datar) |
| `lit` (pengali linear) | **[1.54, 1.47, 1.35]** | Warna terang (two-tone) |
| `shade` (pengali linear) | **[0.80, 0.71, 0.83]** | Warna bayangan — bayangan ≈ 0,5× terang, hue permukaan dipertahankan + sedikit lebih jenuh |
| `lift` | **[0, 0, 0]** | Tidak ada lift siang |
| `lambert` | **0.35** | Sisa pemodelan cosinus |
| `sideK` | **0.82** | Permukaan menghadap atas sedikit lebih terang |
| `term` | **0.2** | Terminator N·L |
| `charTint` | **[1.0, 0.94, 0.92]** | Tint kepala putih (kepala tetap terang, V ≥ 0,86) |
| `charShade` | **0.86** | Lantai terang kepala di bayangan (bukan 0,68 seperti kita yang lama) |
| `charGrad` | **0.07** | Gradien sisi kepala ~14% ke arah jauh dari matahari |
| `bodyGrad` | **0.2** | Gradien torso ~20–25% (lit → 0,55–0,66 di sisi bayangan) |
| `sideTint` | **[0.92, 0.90, 0.96]** | Sisi bayangan kepala keunguan (lavender) |
| `blob` (bayangan kontak) | **[0.62, 0.58, 0.58]** | Blob elips lembut di bawah karakter, Y ≈ 0,59 (referensi 0,52–0,74); ukuran 0,7 × 1,1 m, offset 0,25 m menjauhi matahari; tepi lembut 28% radius luar |
| `actorShadow` | **false** | Siang: kartu TIDAK melempar bayangan — blob saja (matahari hanya 15° dari bidang kartu, bayangannya jadi irisan tipis) |
| Langit atas `top` | **#4284d3** | (langit kita yang lama #8bb5e6 — terlalu pucat, sat 0,34–0,40 vs referensi 0,59–0,96) |
| Horizon `hor` | **#c9cdee** | |
| `skyCurve` | **[0.0, 0.5, 0.6]** | |
| Fog `fog` | **#b0c0e8**, near **25**, far **420** | Fog = warna horizon |
| `sunDisc` | **#000000** | Tidak ada piringan matahari siang |
| `sunCol` / `sunI` | **#fff3e0 / 2.3** | |
| Hemisphere sky / ground | **#dcecff / #b49a78**, `hemiI` **0.9** | |
| Shadow `bias` / `normalBias` | **−0.00025 / 0.015** | |
| Tepi bayangan (in-focus) | **3–12 px @720** (≈ 5–18 px @1080) | Jangan blur besar-besaran; kelembutan datang dari DOF, bukan dari lampu |

Hasil prediksi model (`model.py`) untuk preset ini: kayu deck terang
#db9349 / bayangan #a76832 (rasio Y 0,50; referensi #c08e5d/#936240);
rumput #82c44f / #5d8f37 (rasio 0,50; referensi #6ca937/#518c27);
kepala terang #ecc6a4 (V 0,93), di bayangan #e2bb9c (V 0,89).

## 2. Preset SENJA / GOLDEN — nilai pasti dari laporan lighting.md §9.1

| Parameter | Nilai | Keterangan |
|---|---|---|
| `az` / `el` | **15° / 9°** | **Backlight**: matahari di depan, rendah, tepat di luar tepi kanan frame. Halo masuk frame; kartu 2 m melempar bayangan ~13 m ke arah kamera |
| `lit` | **[1.42, 0.79, 0.48]** | Terang oranye |
| `shade` | **[0.176, 0.206, 0.72]** | Bayangan UNGU-BIRU: biru sampai ~3× biru terang (rasio B 2,82–3,04 diukur referensi). BUKAN cokelat |
| `lift` | **[0.035, 0.03, 0.075]** | Lift ungu di bayangan |
| `lambert` / `sideK` / `term` | **0.35 / 0.82 / 0.07** | |
| `charTint` | **[1.0, 0.78, 0.56]** | Tint oranye senja. CATATAN: untuk kepala kulit peach #f7d6b6 pakai **[1.0, 0.88, 0.76]** supaya saturasi kepala ≤ 0,37 (bukan 0,46) |
| `charShade` | **0.88** | |
| `charGrad` / `bodyGrad` | **0.10 / 0.25** | |
| `sideTint` | **[0.85, 0.80, 0.95]** | |
| `blob` | **[0.75, 0.74, 0.9]** | |
| `actorShadow` | **true** | Senja: kartu MELEMPAR bayangan siluet panjang + blob kontak ringan (seperti s01–s04) |
| Langit atas `top` | **#443876** (ungu) | |
| Horizon `hor` | **#ffd08a** (oranye keemasan) | |
| `skyCurve` | **[0.05, 0.6, 1.0]** | |
| Fog `fog` | **#f4c68c**, near **20**, far **360** | |
| `sunDisc` | **#ffd9a0** | Piringan matahari ADA; glow r50 ≈ 13–26% lebar frame |
| `sunCol` / `sunI` | **#ffab5e / 5.5** | |
| Hemisphere sky / ground | **#b9a4e0 / #7a5a6a**, `hemiI` **0.5** | |
| Shadow `bias` / `normalBias` | **−0.0006 / 0.03** | Matahari 9° = grazing; acne muncul sebagai bintik ungu — cek shot ayunan dulu |
| Jangkauan bayangan | `Rr ≥ 16` di shot golden | Clamp lama 12 tidak cukup untuk bayangan 13 m |

Hasil prediksi model: pasir terang **#dc9244** / bayangan **#565072**
(rasio Y 0,25; referensi #db9044 / #5b5173 — COCOK). Tanah terang
harus V ≥ 0,75, hue 25–35°; bayangan rasio B ≥ 1,3 (target 2–3),
hue 240–260°.

## 3. Preset GRADE (post, setelah tone mapping) — nilai pasti dari laporan grade.md §4

Grade dipasang SETELAH `ToneMappingEffect(NEUTRAL)`, sebelum output.
Kurva = Hermite kubik monoton 7 knot (x = 0, .1, .25, .5, .75, .9, 1).

| Parameter | SIANG | SENJA | Keterangan |
|---|---|---|---|
| Kurva y | **0.0345, 0.1828, 0.3812, 0.6605, 0.8814, 0.9631, 1** | **0.0311, 0.1877, 0.4017, 0.6754, 0.8750, 0.9582, 1** | Angkat hitam (y(0) ≈ 0,034), terangkan mid +0,2 di 0,25–0,5, roll-off atas |
| Saturasi bayangan / mid / highlight | **0.983 / 1.273 / 1.457** | **0.832 / 0.880 / 1.706** | Senja: TURUNKAN saturasi bayangan+mid (oranye kita over-saturasi), naikkan highlight |
| Tint bayangan (Cb, Cr) | **(−0.0291, +0.0411)** — hangat merah, RGB (+16.5, −3.5, −13.8)/255 | **(+0.0528, +0.0004)** — biru-ungu, RGB (+0.2, −2.6, +25.0)/255 | |
| Tint mid (Cb, Cr) | **(+0.0376, −0.0104)** — sejuk, RGB (−4.2, −0.6, +17.8)/255 | **(+0.0583, −0.0003)** — RGB (−0.1, −2.7, +27.6)/255 | |
| Tint highlight (Cb, Cr) | **(+0.0144, −0.0047)** | **0** (fit mau ungu tapi hanya dari 754 piksel — dinolkan) | |
| Vignette k / r0 | **0.10 / 0.45** | **0.16 / 0.40** | Rumus: × (1 − k·smoothstep(r0, 1, r)), r = 1 di sudut |
| `amount` | **1.0** | **0.8** | Senja = fit yang lebih lemah (butuh hue ungu/merah yang adegan kita tidak punya) |

Efek terukur grade siang pada stills lama: median Y' 0,436 → 0,577
(ref 0,571); p99 0,78 → 0,89; colourfulness 66 → 86 (ref 83); lit C*
p90 37 → 53 (ref 55). Grade TIDAK bisa memperbaiki: bayangan cokelat
(harus diperbaiki di material, §1–§2), albedo pucat/gelap, area hitam
besar, hue yang hilang di senja.

### Warna langit siang (koreksi murah, dari grade.md §5D — BELUM dites render)

- `lights.ts` day sky: `hor: "#c4e0f7"` → **`"#8fc0f2"`**.
- `world.ts` sky shader: eksponen `pow(h, 0.55)` → **`pow(h, 0.4)`**
  (puncak frame hanya ~20° di atas horizon, jadi warna horizon yang
  pucat mendominasi — target puncak langit #5997e2, sat 0,61).
- Langit senja: `top: "#5a66b8"` → **`"#6a4f8c"`** (ungu),
  `hor: "#ffc48c"` → **`"#f7a27e"`** (peach).

## 4. Preset INDOOR dan VS SPLIT — ⚠️ TURUNAN, BELUM tervalidasi

Preset day/golden di atas adalah SATU-SATUNYA preset lengkap di
laporan repo (`LIGHTS` hanya punya `"day" | "golden"`). Tidak ada
preset indoor/night/VS di laporan mana pun. Dua preset di bawah ini
adalah **turunan yang dirumuskan dari angka klaster laporan grade.md
+ pengamatan interior lighting.md — titik awal untuk kalibrasi, BUKAN
nilai terukur**. Setiap nilai ditandai sumbernya. WAJIB diukur ulang
dengan `measure_frames.py` pada render pertama dan dikalibrasi
(2 ronde biasanya cukup, lihat lighting.md §9.8).

### 4.1 Preset INDOOR (ruang dalam, cahaya jendela/lampu)

Sumber angka: klaster interior grade.md (835 frame: Y' p50 0,448;
L* p2 6,1; p98 91,6; vivid 0,20; dark hue 330° C 15,4; bright hue
53° C 19,1; black point (23,12,20); vignette 0,671) + lighting.md
§2 (jendela = sumber cahaya di depan, el rendah; pola cahaya jendela
boleh menyeberangi wajah; lampu hangat #fcdfbd/#fbdeb5; bayangan
interior hangat-netral Y 0,51).

| Parameter | Nilai awal (TURUNAN) | Dasar |
|---|---|---|
| `az` / `el` | **10° / 25°** (dari arah jendela; jendela di belakang tokoh = backlight lembut) | lighting.md s11/i08: cahaya jendela dari depan, el rendah |
| `lit` | **[1.30, 1.15, 0.95]** | Turunan: lebih hangat dari day, lebih redup dari golden; HARUS dikalibrasi |
| `shade` | **[0.55, 0.50, 0.55]** | Turunan: bayangan interior hangat-netral (M05 Y 0,51; bukan ungu senja, bukan abu-abu) |
| `lift` | **[0.02, 0.015, 0.02]** | Turunan dari black point interior (23,12,20) |
| `charTint` | **[1.0, 0.90, 0.78]** | Turunan dari warna lampu hangat #fcdfbd |
| `charShade` | **0.86** | Sama seperti day (lantai terang kepala) |
| `charGrad` / `bodyGrad` | **0.07 / 0.20** | Sama seperti day |
| `blob` | **[0.62, 0.58, 0.58]** | Sama seperti day |
| `actorShadow` | **false** | Interior referensi sering TANPA bayangan sama sekali |
| Langit/fog | **tidak ada** (dinding ruangan) | Dinding: warna hangat pucat; lantai kayu; jendela = sumber cahaya |
| `sunCol` / `sunI` | **#ffe9c4 / 1.8** | Turunan: lebih redup dari day 2.3 (interior Y' p50 0,448 < day 0,571) |
| Hemisphere | sky **#e8dcc8** / ground **#8a7a68**, `hemiI` **0.7** | Turunan |
| Grade | Pakai preset **SIANG** dengan `amount` **0.7** | Turunan: grade siang penuh akan over-bright di interior yang memang lebih gelap |
| Vignette | k **0.13** / r0 **0.45** | Turunan dari vignette interior 0,671 (lebih kuat dari day 0,856) |

Yang TIDAK BOLEH dilakukan di indoor: SSAO (referensi tidak punya
darkening AO — kontak = garis ink + bayangan blob saja), lampu yang
membuat kepala abu-abu (kepala V ≥ 0,86 tetap berlaku).

### 4.2 Preset VS SPLIT (biru / kuning, gaya EPS 35)

Sumber: EPS 35 (split biru introvert / kuning extrovert — KONSISTEN
dan bagus, dipertahankan) + aturan Mode B. Tidak ada angka cahaya
untuk ini di laporan mana pun — semua nilai di bawah adalah titik
awal yang dirumuskan dari preset day (§1) dengan hue digeser per sisi.

| Parameter | Sisi BIRU (introvert) | Sisi KUNING (extrovert) | Dasar |
|---|---|---|---|
| `az` / `el` | **75° / 48°** (sama day) | **75° / 48°** (sama day) | Dua sisi HARUS satu arah cahaya yang sama — kalau tidak, split terlihat seperti dua video berbeda |
| `lit` | **[1.30, 1.40, 1.54]** (biru) | **[1.54, 1.47, 1.10]** (kuning) | Turunan: `lit` day dibalik per-kanal sesuai hue sisi |
| `shade` | **[0.65, 0.71, 0.83]** | **[0.80, 0.71, 0.60]** | Turunan, bayangan ≈ 0,5× terang per sisi |
| `charTint` | **[0.94, 0.97, 1.0]** (sejuk) | **[1.0, 0.96, 0.88]** (hangat) | Turunan dari `charTint` day |
| `charShade` | **0.86** | **0.86** | Sama day |
| Latar | Biru (seperti EPS 35) | Kuning (seperti EPS 35) | Warna latar EPS 35 dipertahankan — JANGAN diganti tanpa persetujuan Ade |
| Redup sisi non-aktif | **0,45 + desaturasi** | **0,45 + desaturasi** | VS-EXPLAINER-NOTES.md aturan 7 (angka 0,45 dari sana, bukan dari laporan repo) |
| `actorShadow` | **false** | **false** | VS = studio datar, bukan dunia 3D luar |
| Grade | Preset **SIANG**, `amount` **1.0** | Preset **SIANG**, `amount` **1.0** | Satu grade untuk kedua sisi (jangan grade berbeda per sisi) |

PERINGATAN: preset VS di atas belum pernah dirender. Risiko terbesar:
dua sisi terlihat beda terang (Y' p50 sisi biru vs kuning bisa selisih
> 0,1 karena kuning secara alami lebih terang). Kalibrasi: ukur Y' p50
per sisi dengan `measure_frames.py` pada frame split; selisih antar
sisi harus < 0,05, kalau tidak, turunkan `lit` sisi kuning sampai
seimbang.

## 5. Target look v2 — cara preset di atas dipakai untuk mencapainya

Target v2 (REF-MEASURE-NOTES.md, dari 2 video referensi asli @130
frame, selisih antar-video < 1%): Y' p50 **~0,39**; non-ink Y' p5
**~0,16**; Y' p99 **~0,94**; colourfulness **~56**; lit C* p50/p90
**~26 / ~44**; vignette sudut/tengah **~0,71**; black point hangat
**~(23,10,18)**; ink **~1%**.

| Target v2 | Preset day (§1+§3) memberi | Penyesuaian (HARUS diukur ulang) |
|---|---|---|
| Y' p50 0,39 | ~0,57 (klaster siang) | Turunkan terang keseluruhan: turunkan `sunI` 2.3 → ~1,7 DAN/ATAU `hemiI` 0.9 → ~0,65. Angka 1,7/0,65 adalah PERKIRAAN skala linear (0,39/0,57 ≈ 0,68) — BUKAN hasil fit; ukur dengan `measure_frames.py`, sesuaikan sampai Y' p50 0,39 ± 0,03. JANGAN hanya mengangkat gelap — target ini soal menurunkan terang |
| Colourfulness 56 | ~83–86 | Turunkan saturasi, terutama highlight: grade saturasi highlight 1,457 → ~1,1; atau turunkan saturasi albedo kuning/hijau. Ukur lit C* p90 → target ~44 (dari ~68 kita sekarang) |
| Vignette 0,71 | Grade day k 0,10 → ~0,86 (klaster siang) | Naikkan vignette: k 0,10 → **~0,16–0,20** (grade golden k 0,16 memberi 0,754; target 0,71 butuh sedikit lebih kuat). Ukur rasio sudut/tengah |
| Black point (23,10,18) | Grade day y(0)=0,0345 ≈ RGB (9,9,9) | Angkat + hangatkan: kurva y(0) 0,0345 → ~0,06 dengan tint hangat di bayangan (grade tint bayangan day sudah +16,5 R / −13,8 B — arahnya benar, besarnya harus dinaikkan). Target RGB (23,10,18) = (0,09, 0,04, 0,07) |
| Ink ~1% | Kita 5,1% (mood demo) / 2,0% (EPS 35) | Kurangi garis hitam: tipiskan outline (lihat §6), ganti material hitam pekat dengan dark berwarna L* 16–22 (navy #262c51, aubergine #2e2439, plum #3d2530, oxblood #4d2725) |
| Non-ink p5 0,16 | Kita 0,145 — SUDAH DEKAT | Pertahankan; jangan over-lift |

Catatan penting: **target v2 diukur dari video bernuansa MALAM**.
Video siang dari channel yang sama (bila ada) harus diukur terpisah —
jangan samakan target malam dan siang. Preset day di §1 tetap benar
untuk ADEGAN SIANG; yang harus berubah adalah ekspektasi angkanya:
adegan siang kita harus dibandingkan dengan klaster siang referensi
(Y' p50 ~0,57), bukan dengan 0,39. Satu angka untuk semua adegan =
kesalahan v1.20 yang sama terulang.

## 6. Proporsi karakter TERUKUR — dari frame kita sendiri

### 6.1 Cara ukur (supaya bisa diulang)

- Sumber: `~/workspace/your_files/demo-mood-v1.18.mp4` (1080×1920,
  30 fps, 31 dtk). Frame EPS 35 TIDAK dipakai — filenya tidak ada di
  `~/workspace/your_files/` (hanya demo mood + demo lain), jadi
  proporsi di bawah HANYA dari demo mood.
- Alat: `ffmpeg` ekstrak frame full-res (t = 10 dtk close-up;
  t = 27 dan 28,5 dtk dialog full-body) + Python (PIL + numpy +
  scipy) — TIDAK ada pengukuran manual dengan mata saja.
- Metode: mask kulit = piksel R>170, G 100–215, B 60–190, R>G+15,
  G>B; mask latar = langit (B>R+25) atau rumput (G>R+25); bbox
  karakter = baris/kolom mask non-latar dengan ambang ≥ 8–40 px
  per baris (ambang ditulis di tiap angka — ambang memengaruhi
  hasil ±10 px). Mata = blob gelap (R,G,B < 60) di dalam bbox wajah.
- Keterbatasan (jujur): karakter dialog adalah STICKMAN garis tipis
  (bukan bentuk berisi) — connected-component gagal memisahkan
  karakter utuh (komponen pecah jadi garis-garis), jadi bbox
  dihitung dari profil baris/kolom, bukan dari satu komponen.
  Akibatnya lebar bahu/torso TIDAK bisa diisolasi bersih dari lengan
  terentang — angka bahu di bawah adalah LEBAR TOTAL (torso +
  lengan), ditandai. Ketelitian angka: ±10–15 px (±20 px untuk
  angka visual seperti mulut).

### 6.2 Full-body dialog (Rian & Sari, t = 27 & 28,5 dtk)

| Ukuran | Rian | Sari | Rata-rata |
|---|---|---|---|
| Tinggi total (puncak kepala → telapak kaki) | 532–538 px | 552–562 px | **~535 / ~557 px** |
| Puncak kepala (y) | ~940–950 | ~916–930 | — |
| Telapak kaki / bawah sepatu (y) | ~1477–1481 | ~1477–1481 | — |
| Tinggi kepala (puncak → dagu) | ~198 px (950→1148) | ~224 px (916→1140) | **~200–225 px** |
| Lebar kepala (termasuk rambut, fg maks) | ~194–196 px | ~194–196 px | **~195 px** |
| Lebar wajah kulit saja | ~174 px (x 117–291) | ~163 px (x 789–952) | **~165–175 px** |
| Tinggi wajah kulit (y) | 994–1148 (~155 px) | 972–1139 (~167 px) | **~155–167 px** |
| Lebar total torso + lengan terentang | ~193–196 px | ~194–204 px | **~195–200 px** |
| Dagu → pinggul (perkiraan, dagu ~1140 → kaki mulai ~1338) | ~200 px | ~200 px | **~200 px** |
| Kaki (pinggul → telapak, ~1338 → ~1480) | ~142 px | ~142 px | **~142 px** |

Rasio dari angka di atas (kepala H ≈ 210 px sebagai 1 HH):

- **Tinggi total ≈ 2,5–2,7 HH** (535/210 ≈ 2,55; 557/224 ≈ 2,49).
- **Kepala : badan : kaki ≈ 1 : 0,95 : 0,65 HH**
  (dagu→pinggul ~200 px ≈ 0,95 HH; kaki ~142 px ≈ 0,68 HH).
- **Lebar kepala ≈ lebar total torso+lengan** (~195 px ≈ 0,93 HH) —
  kepala hampir selebar badan; ini ciri chibi/kid.
- **Lebar wajah kulit / tinggi wajah kulit ≈ 0,98–1,12** (wajah
  hampir persegi: 174×155, 163×167).

### 6.3 Close-up kepala (t = 10 dtk, karakter sedih berkacamata)

| Ukuran | Nilai @1080×1920 |
|---|---|
| Wajah kulit: x 249–857, y 913–1443 | lebar **609 px**, tinggi **531 px** → **H/W = 0,87** (lebih lebar dari tinggi) |
| Kepala termasuk rambut: puncak y ~688, dagu ~1443; x 174–937 | lebar **763 px**, tinggi **~755 px** → **H/W ≈ 0,99** (termasuk kuncir/pigtails di samping) |
| Mata (pusat blob gelap) | kiri ~(437, 1120), kanan ~(680, 1127) |
| Jarak antar-mata (pusat ke pusat) | **243 px = 0,40 × lebar wajah** |
| Posisi mata vs tengah wajah (y tengah 1178) | **~58 px di atas tengah = 0,10 × lebar wajah** |
| Mulut (estimasi VISUAL dari frame, ±40 px) | y ~1380, yaitu ~200 px di bawah tengah wajah = **0,33 × lebar wajah** di bawah tengah |

### 6.4 Perbandingan dengan referensi repo (characters.md)

| Ukuran | Referensi repo (dewasa) | Karakter KITA (terukur) | Penilaian |
|---|---|---|---|
| Tinggi total | **3,5 HH** (3,3–3,7) | **~2,6 HH** | Kita 25% lebih pendek — proporsi ANAK, bukan dewasa. Sama seperti temuan repo untuk cast MEREKA yang lama (2,7 HH) |
| Kepala H/W | **0,93** (lebih lebar dari tinggi) | **0,87** (wajah) / **0,99** (termasuk rambut) | Wajah kita LEBIH lebar dari referensi; dengan rambut jadi hampir persegi |
| Dagu → ujung torso | **1,1 HH** | **~0,95 HH** | Dekat — badan kita sedikit lebih pendek |
| Torso → telapak | **1,4 HH** | **~0,68 HH** | Kaki kita SETENGAH dari referensi — kaki stickman sangat pendek |
| Lebar torso / W kepala | **0,80** | ~1,0 (total dgn lengan; torso saja tidak terisolasi) | Tidak sebanding langsung — lihat keterbatasan §6.1 |
| Jarak antar-mata | **0,26 × W** | **0,40 × W** | Mata kita 54% TERLALU JAUH — sama persis dengan temuan repo untuk cast lama mereka (0,38) |
| Mata di garis tengah | **y 0,00** (tepat di tengah) | **0,10 W di atas tengah** | Dekat — mata kita sedikit lebih tinggi |
| Lebar outline / W kepala | **5,0% W** | Belum diukur (butuh perpendicular scan — lihat §7) | — |

Kesimpulan jujur: **proporsi stickman kita adalah proporsi anak
chibi (2,6 HH, kepala besar, kaki pendek)**. Itu BUKAN cacat kalau
memang karakternya anak-anak (Rian & Sari memang anak sekolah) —
tapi JANGAN pakai proporsi ini untuk karakter dewasa (orang tua,
kakek-nenek, Pak Guru) tanpa penyesuaian: dewasa butuh 3,5 HH
dengan kaki 1,4 HH. Skill harus membedakan build anak vs dewasa
(lihat characters.md §2.1: build adult/stout/kid) — dan build dewasa
kita BELUM PERNAH diukur dari frame (tidak ada karakter dewasa
full-body di demo mood).

### 6.5 Aturan pakai (untuk Claude yang menggambar karakter)

- Anak (Rian, Sari, teman sekolah): pakai angka §6.2 — total
  2,6 HH, kepala 1 HH, badan 0,95 HH, kaki 0,68 HH, lebar kepala
  ~0,93 HH, mata 0,40 W (atau perbaiki ke 0,26–0,30 W kalau mau
  lebih dekat referensi — KEPUTUSAN ini belum dibuat Ade; jangan
  ubah diam-diam).
- Dewasa: pakai angka referensi §6.4 (3,5 HH, kaki 1,4 HH) —
  DITANDAI belum tervalidasi pada karakter kita; ukur dari frame
  pertama yang menampilkan dewasa full-body.
- Kepala: wajah H/W 0,87 (lebih lebar dari tinggi) — JANGAN
  menggambar kepala lonjong vertikal (H/W 1,17 seperti cast lama
  repo). Rambut/kuncir/topi menambah lebar sampai H/W ~0,99.
- Mata: jarak antar-mata terukur 0,40 W. Kalau mau mengikuti
  referensi (0,26 W), itu PERUBAHAN DESAIN — catat sebagai
  keputusan, bukan koreksi diam-diam.

## 7. Yang TIDAK ada / TIDAK bisa diverifikasi di dokumen ini

1. **Preset indoor (§4.1) dan VS split (§4.2) adalah turunan, bukan
   angka terukur.** Tidak ada preset indoor/night/VS di laporan repo
   mana pun. Nilai-nilainya dirumuskan dari klaster grade + preset
   day — bisa meleset jauh. WAJIB kalibrasi 2 ronde (lighting.md
   §9.8) sebelum dipakai untuk video tayang.
2. **Penyesuaian target v2 (§5):** angka `sunI` ~1,7, `hemiI` ~0,65,
   vignette k ~0,16–0,20, dan kurva y(0) ~0,06 adalah PERKIRAAN
   skala linear, BUKAN hasil fit. Yang mengikat adalah hasil ukur
   `measure_frames.py` setelah render — bukan angka-angka ini.
3. **Lebar garis ink karakter kita belum diukur.** Estimator
   run-length lama over-read (LOOK-MATCH-NOTES.md §6 butir 2);
   perpendicular scan (EW = luas dip / (background − ink)) BELUM
   diimplementasikan. Target referensi ~3 px @1080 / 5% W kepala —
   jangan klaim outline kita sudah 3 px.
4. **Kecepatan kamera px/frame belum diukur** pada render kita
   (phase correlation belum ada) — batas glide di
   `CAMERA-DECISION.md` belum teruji pada video kita.
5. **Tidak ada karakter dewasa full-body yang terukur.** Semua
   angka §6 adalah anak-anak (Rian & Sari). Build dewasa =
   pinjaman dari referensi repo, belum tervalidasi.
6. **Mulut (§6.3) adalah estimasi visual ±40 px**, bukan hasil
   deteksi piksel (mulut merah gelap tidak terisolasi bersih oleh
   mask yang dipakai).
7. **Preset golden/day repo memakai three.js + shader two-tone
   (`shade.ts`)** — angka-angkanya TIDAK langsung berlaku untuk
   jalur render fallback kita (canvas 2D). Nilai untuk fallback
   harus diterjemahkan (misal `lit`/`shade` → warna fill
   terang/bayangan per material) dan diukur ulang.

## 8. Validasi v2.1 (29 Nov 2026) — proporsi berisi, preset indoor & VS split

Semua angka di seksi ini diukur pagi 29 Nov 2026 dari frame yang
sudah ada (demo v2 + EPS 35) dan stills baru dari story work copy
saat ini. Tidak ada GRADE / story / engine yang diubah untuk
pengukuran ini.

### 8.1 Proporsi TERUKUR v2.1 — karakter berisi (demo v2 + EPS 35)

Metode (hibrida, jujur): lebar wajah + jarak mata dari mask kulit
otomatis (`/tmp/v21/measure_props.py` — skrip ad-hoc, BUKAN tool
skill); puncak kepala / dagu / pinggul / telapak dibaca VISUAL
langsung dari frame (±15 px). Alasan hibrida: detektor otomatis
GAGAL 3× sebelum angka ini bisa dipakai — (1) scan "gelap di atas
wajah" menangkap panel judul (head_top 300–560 padahal rambut di
~760–1010); (2) langit malam yang gelap ikut terhitung karakter
(torso 479 px = lebar crop penuh; kaki menangkap panel subtitle,
feet 1919); (3) blob wajah termasuk leher (dagu +80 px). Perbaikan
(mask rambut netral-gelap, dagu via width-drop, torso via piksel
berisi terang) memperbaiki sebagian, tapi angka akhir di bawah ini
adalah BACAAN VISUAL — lebih bisa dipercaya daripada skripnya.
HH = tinggi kepala (puncak rambut/hijab → dagu) sebagai 1.

| Karakter | Frame | Kepala px | Total px | Total | Badan | Kaki | Wajah H/W | Mata dx/W |
|---|---|---|---|---|---|---|---|---|
| Dito (anak) | look300 | 240 | 820 | **3,42 HH** | 1,25 | 1,17 | 0,67 | 0,73 |
| Pagi (dewasa muda) | vs150 | 300 | 900 | **3,00 HH** | 1,13 | 0,87 | 0,76 | mata '^^' tertutup, tak terukur |
| Malam (dewasa muda) | vs250 | 300 | 800 | **2,67 HH** | 0,80 | 0,87 | 0,88 | 0,75 |
| Nenek (dewasa tua) | look800 | 200 | 620 | **3,10 HH** | rok panjang — pinggul/kaki tak terisolasi | — | 0,59 | kacamata; skrip 0,38 SALAH, visual ~0,45 |
| Ratna (dewasa, hijab) | st700 | ~140 | ~320 | **~2,29 HH** | KASAR — hijab menggembungkan kepala, gaun menutupi pinggul, kecil di frame; jangan jadi patokan | — | — | — |
| EPS35 introvert | eps35_750 | 220 | 670 | **3,05 HH** | 0,91 | 1,14 | 0,84 | kacamata, visual ~0,50 |
| EPS35 extrovert | eps35_750 | ~170 | ~670 | **~3,94 HH** | ~1,59 | ~1,12 | — | — |
| EPS35 anak-anak (3) | eps35_750 | 120–150 | 420–500 | **~3,3–3,6 HH** | — | — | — | — |

Kesimpulan jujur:

- **"Dewasa" v2 kita (Pagi/Malam/Nenek) = 2,67–3,10 HH — MASIH
  build chibi yang sama dengan Dito (3,42 HH).** Hipotesis §6.4
  ("build dewasa belum pernah diukur") kini TERKONFIRMASI sebagai
  masalah nyata: tidak ada build dewasa 3,5 HH di demo v2.
  Perbedaan Pagi (3,00) vs Malam (2,67) adalah panjang torso
  (baju), bukan rig berbeda — kepala (300 px) dan kaki (260 px)
  mereka sama persis.
- **EPS35 (skill v1.18) konsisten 3,05–3,94 HH** — lebih dekat ke
  referensi 3,5 HH (§6.4) daripada demo v2. Jadi soal proporsi
  dewasa, v2 MUNDUR dari v1.18. Keputusan Ade yang ditunggu:
  apakah v2 sengaja chibi (dan §6.5 diubah), atau kembalikan
  dewasa ke ~3,5 HH.
- **Mata 0,73–0,75 W (Dito, Malam)** — jauh di atas referensi
  0,26 W (§6.4) dan di atas 0,40 W stickman §6.2. Ini BUKAN error
  ukur (dua blob mata bulat besar, terisolasi bersih); mata kita
  memang digambar sangat lebar.
- **Wajah H/W 0,59–0,88** (lebih lebar dari tinggi) — konsisten
  dengan §6.2/§6.3. Kepala termasuk rambut ~0,87–0,99 H/W.
- Dito st700 TIDAK dipakai (kaki tertutup subtitle; total
  terbaca 2,38 HH — artefak, bukan proporsi).

### 8.2 Preset INDOOR — hasil ukur stills v2.1: BELUM SIAP TAYANG

Sumber: `node look_stills.mjs example/starter_short/story.mjs 150
450 700` (dapur, 3 beat; 540×960, GRADE aktif, tanpa `--blur 2`
yang dipakai video) → ukur `tools/measure_frames.py` per frame.

| Still | Y' p50 | Y' mean | Colourfulness | lit C* p50 | Vignette | Black point |
|---|---|---|---|---|---|---|
| f150 (mekanisme) | 0,597 | 0,612 | 85,2 | 47,0 | 0,966 | (23, 16, 28) |
| f450 (analogi) | 0,601 | 0,649 | 86,5 | 47,2 | 0,881 | (23, 17, 27) |
| f700 (angka/twist) | 0,601 | 0,642 | 85,7 | 47,2 | 0,875 | (23, 16, 27) |

Bandingkan: klaster interior §4.1 Y' p50 **0,448** → dapur kita
**+0,15 lebih terang**; target v2 §5 Y' p50 0,39 / colourfulness
56 / vignette 0,71 → dapur **+0,21 terang, +30 jenuh, vignette
lebih lemah (0,88–0,97)**. Yang cocok: lit C* p50 47 vs target
~44, black point hangat (23,16,27) vs target (23,10,18).
Konsistensi antar-beat sangat baik (Y' p50 0,597–0,601) — masalahnya
bukan goyang, tapi levelnya: dapur ini terlalu terang & jenuh untuk
klaster interior referensi. **Verdict: BELUM SIAP TAYANG.**
Kalibrasi ronde 1: turunkan `sunI`/`hemiI` indoor + saturasi
(angka §5: 1,7/0,65 masih perkiraan, bukan fit — ukur ulang
setelah ubah). Catatan: stills ≠ video (tanpa blur, setengah
resolusi) — tapi selisih +0,15 bukan efek blur.

### 8.3 Preset VS SPLIT — hasil ukur stills v2.1 + video v2: BELUM SIAP TAYANG

Sumber: `node look_stills.mjs example/vs_demo/story.mjs 350 650
850` + frame video v2 `vs350.png`; ukur per paruh (crop
kiri/kanan) dengan `tools/measure_frames.py`.

| Frame | Kiri Y' p50 | Kanan Y' p50 | ΔY' p50 |
|---|---|---|---|
| still f0350 (split dua baterai) | 0,689 (Pagi/siang) | 0,133 (Malam) | **0,555** |
| still f0650 (split slider) | 0,689 | 0,151 | 0,538 |
| still f0850 (split penutup) | 0,689 | 0,151 | 0,538 |
| video v2 vs350 (split) | 0,685 | 0,129 | 0,555 |
| video v2 vs150 (fokus Pagi) | 0,690 | 0,697 | 0,008 |
| video v2 vs250 (fokus Malam) | 0,151 | 0,147 | 0,004 |

- Kriteria §4.2 "selisih < 0,05" **TIDAK terpenuhi (11× lipat)** —
  dan nilainya SAMA di stills v2.1 maupun video v2, jadi ini bukan
  artefak versi.
- **KOREKSI KRITERIA (penting): §4.2 salah kaprah untuk split
  siang-vs-malam.** Dua sisi SENGAJA beda waktu, jadi ΔY' besar
  adalah DESAIN, bukan cacat. Kriteria <0,05 hanya berlaku untuk
  split satu-waktu (mis. dua baterai di siang yang sama). Yang
  mengikat untuk split siang/malam adalah **KETERBACAAN wajah per
  sisi**, bukan ΔY'.
- Keterbacaan (kotak wajah di still f0350): wajah Pagi Y' p50
  **0,83** (terbaca jelas); wajah Malam Y' p50 **0,098** — hampir
  menyentuh lantai hitam, kontras ke latarnya ~2:1; di still,
  Malam nyaris siluet abu-abu. **Verdict: BELUM SIAP TAYANG —
  bukan karena ΔY', tapi karena sisi Malam tidak terbaca.**
  Perbaikan (keputusan Ade, jangan ubah diam-diam): naikkan faktor
  redup sisi non-aktif dari 0,45, atau tambah light hole di sisi
  Malam saat split.
- Fokus tunggal sehat: vs150 Δ 0,008; vs250 Δ 0,004 — tidak ada
  masalah keseimbangan saat satu sisi saja yang tampil.

### 8.4 Ringkasan ink & kecepatan kamera + status §7

- **Ink** (`tools/measure_ink.py`, perpendicular scan, EW = luas
  dip / (background − ink)): median per frame 4,4–7,9 px @1080;
  zona karakter — Dito 6,94; Pagi fokus 7,98; Pagi split 4,74;
  Nenek 4,79; EPS35 introvert 5,76 px. Target repo "~3 px @1080"
  TIDAK dipenuhi siapa pun termasuk EPS35 (~5,2–6,0 px); rasio
  EW/lebar kepala ~2–3% lebih stabil daripada px absolut. §6.4
  sendiri kontradiktif: "5,0% W kepala" sekaligus "~3 px @1080"
  (5% dari kepala 200–300 px = 10–15 px, bukan 3 px) — target
  ini perlu diputuskan ulang. **§7 butir 3 SELESAI (terukur).**
- **Kecepatan kamera** (`tools/measure_motion.py`, phase
  correlation): translasi demo kamera v2 median 0,02 px/f @1080
  (maks reliabel 0,76 px/f) — jauh di bawah batas glide
  CAMERA-DECISION §2.1; zoom push-in reverseA/B +0,35–0,43 %/f
  median. **§7 butir 4 SELESAI (terukur)** — lihat
  CAMERA-DECISION.md §7 butir 2 + catatan windowPush di §4.4.
- **Status §7 setelah validasi ini:** butir 1 (indoor/VS) →
  TERUKUR di §8.2–8.3 (hasil: belum siap tayang); butir 3 (ink) →
  TERUKUR; butir 4 (kamera) → TERUKUR; butir 5 (dewasa
  full-body) → TERUKUR di §8.1 (hasil: dewasa kita 2,67–3,10 HH,
  belum 3,5 HH). **Sisa:** butir 2 (angka `sunI`/`hemiI`/vignette
  §5 masih perkiraan, belum fit), butir 6 (mulut masih estimasi
  visual), butir 7 (three.js vs fallback).
