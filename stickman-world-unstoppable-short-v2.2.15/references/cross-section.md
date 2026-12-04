# Cross-section & gaya contoh video

Shot andalan video contoh (dua biji): **potongan tanah** — satu frame
memperlihatkan langit DAN isi tanah sekaligus, dipisah garis permukaan.
Penonton melihat sebab (akar) dan akibat (tumbuh) dalam satu gambar.
Paket ini (v1.9) menambahkan enam alat untuk meniru gaya itu.

## 1. Shot potongan tanah — `engine/crossSection.js`

Shot ini digambar di **ruang layar** (1080x1920), bukan di View 3D — sama
seperti motion graphics. Dua fungsi:

```js
import { cutaway, drawCard } from '../../engine/crossSection.js';
import { thing } from '../../fallback/kit.mjs';
const cut = cutaway(g, f, { surfaceY: 800, scratch });
```

`cutaway(g, f, o)` menggambar latar penuh: langit gradien + bukit jauh,
lapisan tanah (topsoil, subsoil, pita batu, dasar berpasir), bintik + batu
(dari seed tetap — tidak merayap antar frame), kantong air di dalam pita
batu (yang dicari akar), garis tanah + rumput. Mengembalikan
`{ surfaceY, a: {x, y}, b: {x, y} }` — dua titik biji di garis tanah
(a = tanah bagus, kiri; b = bebatuan, kanan). Opsi:

- `surfaceY` (default 800) — garis tanah; lapisan di bawahnya mengisi
  sisa frame apa pun nilainya.
- `sky: [atas, bawah]` — warna langit (default biru terang).
- `ax` / `bx` — posisi x kedua titik biji (default 300 / 780).
- `dark` 0..1 + `hole: {x, y, r}` + `scratch` — meredupkan tanah dengan
  lubang cahaya di sekitar titik (beat perjuangan: tanah gelap, biji
  tetap terang). Tanpa `scratch`, lubang dilewati.

`drawCard(g, img, o)` menggambar kartu ILL/person (600x1000, dari
`thing()`/`person()`) di ruang layar: `{ cx, yBottom }` (anchor `'bottom'`,
default) atau `{ anchor: 'top', yTop }`, `w` (lebar item dalam px layar),
`defW`/`defH` (ukuran desain item, dari entri ILL-nya), `rot` (derajat,
**mengitari titik anchor** — pohon tumbang dengan `rot` di anchor bawah
berputar di pangkalnya), `alpha`. Matematika kartu sama dengan `drawThing`
(fitW 520, fitH 620, bagian bawah item di y kartu 960, tengah di x 300),
jadi anchor mendarat tepat di tepi item.

**Aturan penempatan:** langit di atas `surfaceY` (matahari, awan, pohon),
tanah di bawahnya (akar, batu, air). Jangan letakkan elemen HUD di tengah
frame — panel headline menutupi y 146–436, jadi taruh teks waktu di bawah
(lihat `dayCounter` di bawah). Latar statis `soilCut` (ILL) ada untuk
dipakai sebagai dinding cutaway di View 3D; untuk shot penuh satu frame,
pakai `cutaway()`.

## 2. Biji berkarakter — `seedChar` (ILL)

Varian dari biji v1.7, dengan wajah, tangan kecil, dan opsi ikat kepala.
Wajah digambar langsung (bukan sistem karakter baru) — mata, alis, mulut
beda per mood:

| Opsi | Nilai |
|---|---|
| `mood` | `happy` (senyum, alis naik), `sad` (cemberut, alis turun, air mata), `tired` (mata setengah tertutup, mulut kecil terbuka, keringat), `determined` (alis miring, mulut tegas) |
| `arms` | `false` menyembunyikan tangan kecil |
| `armWave` | 0..1 — mengangkat lengan kanan (melambai / mendorong) |
| `headband` | `true` — ikat kepala merah dengan simpul + ekor di kanan (momen berjuang) |
| `color` | warna biji (default `#e8b92c`) |

```js
thing('seedChar', { mood: 'determined', arms: true, headband: true })
```

**Aturan:** satu emosi per shot, ganti mood di batas shot yang jelas.
Jangan pakai `seedChar` dan `seed` biasa di shot yang sama untuk biji yang
sama — penonton membaca mereka sebagai dua karakter berbeda.

## 3. Akar tumbuh ke bawah — `root` (ILL) + `rootGrow()` (anim.js)

```js
import { rootGrow } from '../../engine/anim.js';
const r = rootGrow(f, 200, 560); // { t, landed }
thing('root', { t: r.t, glow: r.t > 0.85 ? (r.t - 0.85) / 0.15 : 0 })
```

`rootGrow(f, f0, f1)` mengikuti pola `growStage`: t naik 0→1 dengan
`EASE.out` (glide, never snap), `landed` true setelah f1. `root` menggambar
akar tunggang + anak akar **hanya sampai t** dari total panjangnya
(helper `ilTrace` — polyline parsial), jadi akar tumbuh mulus, bukan
muncul. `glow` 0..1 menyalakan ujung yang tumbuh dengan warna emas —
pakai saat akar menemukan air. Gambar akar dengan `drawCard` anchor
`'top'` dari tepat di bawah garis tanah (`yTop: surfaceY + 10`).
Akar dangkal = t kecil (mis. `t * 0.35`); akar dalam = t penuh sampai
kantong air (lebar kartu ~420 px agar ujungnya mencapai air).

## 4. Batu retak perlahan — `rockCrack` (ILL)

```js
const crack = tween(f, 480, 560, 0, 1, 'out');
const split = tween(f, 540, 600, 0, 1, 'out');
thing('rockCrack', { crack, split })
```

- `crack` 0..1 — garis retak bergerigi tumbuh dari atas batu ke bawah.
- `split` 0..1 — kedua belahan bergeser + miring ke samping, celah gelap
  melebar di tengah. Mulai `split` beberapa frame setelah `crack` hampir
  penuh, **timed ke pertumbuhan tunas**: saat `split` naik, gambar tunas
  (`sprout`) muncul dari celah dengan `alpha: split` dan naik
  (`yBottom: surfaceY - split * 120`), sementara biji memudar
  (`alpha: 1 - split`).

## 5. Hujan/badai — preset `storm` (genres.js)

Preset kedelapan, mengikuti bentuk preset genre lain (langit gelap,
wash/multiply gelap, vignette 0.55, grain 0.35, kabut cepat, darkness,
kilat, kartu judul `stamp`, HUD merah). Tambahan: `rain: { color, alpha,
drops, speed, slant }` — garis hujan primitif, deterministik dari seed
preset (posisi tetes dari seed, jatuh fungsi dari nomor frame — render
ulang identik). `slant` negatif = hujan miring ke kiri (angin).

```js
applyGenre(g, f, 'storm', { scratch, lightning: [{ f: 620, n: 10 }, { f: 700, n: 10 }] });
```

`lightning` memakai kilat genre horor yang sama. **Pada shot potongan
tanah, hujan harus berhenti di garis tanah** — hujan yang jatuh menembus
tanah merusak logika cutaway. Caranya: `o.rain === false` di `applyGenre`
(memadamkan hujan preset), lalu gambar sendiri dengan clip:

```js
import { rainFrame } from '../../engine/genres.js';
applyGenre(g, f, 'storm', { scratch, lightning: [...], rain: false });
g.save(); g.beginPath(); g.rect(0, 0, 1080, cut.surfaceY); g.clip();
rainFrame(g, f, P_STORM, {}); g.restore();
```

Pohon tumbang: `drawCard` tree dengan `rot: -tween(f, 640, 700, 0, 82, 'in')`
— easing `in` (jatuh makin cepat), negatif = tumbang ke kiri, menjauh
dari pohon yang berdiri. Pohon yang bertahan bergoyang
`rot: Math.sin(f * 0.22) * 3`.

## 6. Kalender hari — `dayCounter` (motiongfx.js)

```js
import { dayCounter } from '../../engine/motiongfx.js';
dayCounter(g, f, { a: 200, b: 560, x: 540, y: 1780,
  days: [2, 3, 15, 54, 212, 317], label: 'SEJAK DITABUR', size: 120 });
```

Menampilkan "HARI N" yang maju mengikuti milestone `days`. Nilai menghitung
naik dari `days[i]` ke `days[i+1]` di tiap irisan waktu yang sama panjang —
lompatan jauh (54 → 212) memakan waktu layar yang sama dengan lompatan
pendek (2 → 3); lompatannya sendiri yang jadi penanda waktu. Tampilan sama
dengan `counter` (teks besar ber-outline + label). **Penempatan:** taruh di
area kosong — di demo, di lapisan pasir bawah (y 1780), supaya tidak
menutupi wajah biji atau batu. Jangan taruh di tengah frame.

## Contoh shot plan (kisah dua biji, 31 detik)

| Blok | Frame | Shot | Alat |
|---|---|---|---|
| A | 0–179 | Lapangan: petani menabur dua biji (tanah bagus kiri, batu kanan) | View 3D + `seedFall`, genre `education` |
| B | 180–479 | Potongan tanah: biji A tumbuh cepat, akar dangkal; biji B sedih → lelah → bertekad di bawah tanah, akar dalam, kalender hari jalan; tanah meredup dengan lubang cahaya di 330–479 | `cutaway`, `seedChar`, `root` + `rootGrow`, `growStage`, `dayCounter` |
| C | 480–599 | Batu retak, tunas menembus keluar | `rockCrack` (`crack`/`split` + `tween`), `sprout`, sparkles |
| D | 600–779 | Badai: hujan (clip di atas tanah), kilat, pohon A tumbang, pohon B bergoyang | preset `storm`, `rainFrame` + clip, `lightning` |
| E | 780–929 | Tenang sesudah badai: pohon A tumbang, pohon B berdiri, petani melambai, moral | View 3D + `lowerThird`, genre `education` |

Demo lengkap: `example/cross_section_demo/story.mjs` (31 detik, 930 frame)
+ `example/cross_section_demo/cross_section_demo.mp4`.

## Checklist

1. Potongan tanah: langit + tanah dalam satu frame, garis tanah jelas,
   lapisan terbaca (topsoil/subsoil/batu/air).
2. Wajah biji terbaca dari jauh (mata + mulut kontras, emosi beda per shot).
3. Akar tumbuh mulus (t naik dengan easing, tidak muncul tiba-tiba);
   akar dalam mencapai kantong air, akar dangkal berhenti pendek.
4. Retak terlihat sebelum belahan terbuka; tunas muncul timed dengan split.
5. Badai terasa (langit gelap + hujan + kilat) tapi hujan tidak menembus tanah.
6. Kalender hari di area kosong, tidak menutupi wajah/batu; angka maju
   mengikuti milestone, bukan menghitung 1-2-3.
7. `actioncheck` bersih ("no snapping"); render ulang menghapus
   `out/*/seg_*.mp4` dulu (renderer melewatkan segmen yang sudah ada).
