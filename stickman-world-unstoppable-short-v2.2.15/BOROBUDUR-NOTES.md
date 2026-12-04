# Prop `candi` — Candi Borobudur (v1.21)

Prop 3D baru untuk skill video stickman: Candi Borobudur (Magelang, Jawa
Tengah, abad ke-9) — dibangun dari primitif skill sendiri (`box` / `cyl` /
`lathe` / `cone` / `sphere`), bukan menyalin model orang lain. Miniatur yang
terbaca, bukan model skala: candi asli 123 m × 123 m × 35 m; prop ini 8 m ×
8 m × ~7,0 m pada `scale` 1.

## Cara pakai

```js
import { thing3d } from '../fallback/kit.mjs';
// di dalam renderFrame, setelah Stage dibuat:
S.mesh(thing3d('candi', {}, [0, 0, -6], 1));          // di atas terrain datar
S.mesh(thing3d('candi', { detail: 'low' }, [0, 0, -6], 1.5)); // lebih besar, stupa lebih sedikit
```

Atau langsung tanpa cache: `prop3D('candi', o)` dari `engine/props3d.js`
(lalu `.place({ p, s })` sendiri). `thing3d` memakai cache mesh (v1.17):
panggilan kedua dengan kind + opsi + posisi + skala yang sama mengembalikan
mesh yang sama — sudah diverifikasi (cache hit, objek identik).

Catatan penempatan: prop berdiri dari `y = 0` (alas teras terbawah di tanah).
Bukit/hutan di bawah candi BUKAN bagian prop — demo yang menaruh candi di
atas terrain (mis. `valleyH` + `thing3d('valley')`, atau alas tanah datar).
Tangga menghadap +Z (depan); putar dengan `yaw` di `place()`/`thing3d`
kalau mau menghadap arah lain. `o.scale` mengalikan ukuran prop; skala
`thing3d` (`s`) mengalikan lagi — pakai salah satu saja.

## Parameter (`o`)

| Param | Default | Arti |
|---|---|---|
| `scale` | `1` | Pengali ukuran; tinggi total ~7,0 m pada scale 1 |
| `stone` | `'#8a7f72'` | Warna batu andesit (abu-abu kecokelatan); tiap tingkat divariasi sedikit lebih terang/gelap lewat `shade()` |
| `moss` | `true` | Bercak lumut hijau pipih di bibir teras + pangkal 4 stupa ring terbawah (`false` = tanpa lumut) |
| `detail` | `'high'` | `'high'` = 30 stupa kecil (12+10+8); `'low'` = 19 stupa (8+6+5) |
| `seed` | `7` | Variasi deterministik (nuansa batu + posisi lumut) |
| `color` | — | Tidak dipakai (pakai `stone`); `o.color` tidak mengubah apa pun |

## Struktur (yang terbaca di render)

1. **Teras persegi, 5 tingkat** (lebar 8,0 → 6,9 → 5,8 → 4,7 → 3,6 m;
   tiap tingkat 0,75 m): badan `box` + lis bibir sedikit lebih lebar dan
   lebih gelap sebagai garis relief sederhana. Tangga depan (+Z): 3 anak
   tangga per teras, mengikuti kemunduran muka teras di atasnya.
2. **Teras melingkar, 3 tingkat** (r 1,72 → 1,22 → 0,78 m; tiap 0,55 m):
   `cyl` sedikit miring + lis bibir. Jarak antar-tingkat (0,50 / 0,44 m)
   lebih besar dari diameter stupa kecil (0,30 m), jadi stupa berdiri
   bebas — tidak terkubur di dinding teras di atasnya.
3. **Stupa lonceng kecil, 30 buah** (12+10+8; `low`: 8+6+5): alas + lonceng
   (`lathe`: membulat lalu meruncing, tinggi ~0,54 m) + puncak runcing kecil
   (cone + bola, total ~0,79 m — puncak menjulang ~0,2 m di atas dinding
   teras di atasnya, jadi terbaca dari sudut rendah sekalipun). Ring
   di-offset 0,35 rad antar-tingkat supaya tidak sejajar kolom.
4. **Stupa besar di puncak**: alas ramping (r 0,38–0,42) + lonceng besar
   (`lathe`, r maks 0,34, tinggi 0,92 m) + puncak runcing (cone + bola +
   ujung, total stupa ~1,57 m di atas teras melingkar teratas).
5. **Warna**: andesit `#8a7f72` dengan variasi shade per tingkat; lumut
   `#5a7a3a` secukupnya (10–14 bercak kecil di bibir teras + 4 di pangkal
   stupa).

Ukuran terukur (`prop3D('candi', {})`): 4.172 face (`low`: 3.017;
tanpa lumut: 3.660); bounds x ±4,07 m (lis bibir), y 0–6,97 m,
z −4,07…+4,90 m (tangga menjorok ke +Z). `scale: 0.5` → tinggi 3,48 m
(terverifikasi). Sebanding dengan prop besar lain (satu pohon ~2.300 face).

## Contoh story

```js
// Borobudur pagi hari: candi di bukit, karakter menunjuk ke arahnya
export const renderFrame = (g, f) => {
  const v = new View(CAM(f)), S = new Stage(v, g);
  skyGrad(g, '#9ad8f2', '#d8f0fa');
  S.mesh(thing3d('valley', {}, [0, 0, 0], 1));
  S.mesh(thing3d('candi', {}, [0, 0, -6], 1.2)); // di atas bukit
  // karakter di depan candi, menunjuk (pose 'point')
  S.sprite(personGround(f, tl, base, valleyH).img, ...);
  S.flush();
};
```

## Hasil cek visual (render still, 29 Nov 2026)

Tiga still dari skrip test sementara (sudah dihapus; frame di `/tmp`):

- **Jauh** (kamera [0,7,30] → [0,3.2,0]): siluet langsung terbaca sebagai
  Borobudur — piramida berundak + deretan stupa lonceng + stupa besar
  berpuncak di tengah; tangga depan terbaca. Karakter petani di tepi kanan
  (setengah terpotong — framing kamera test, bukan cacat prop).
- **Dekat** (kamera [5.5,6.5,11] → [0,4.6,0]): ketiga ring stupa berdiri
  bebas dengan puncak masing-masing; tangga + lis teras terbaca; lumut
  hijau tipis di bibir teras.
- **Close-up stupa** (kamera [2.4,5.8,5.2] → [0,4.9,0]): lonceng + alas +
  puncak runcing tiap stupa terbaca; puncak stupa besar menempel di
  loncengnya (tidak melayang).

## Bug yang ketemu dan diperbaiki (jujur)

1. **Stupa ring bawah kehilangan puncak** (cek visual pertama): lonceng
   kecil hanya 0,58 m, nyaris sama dengan tinggi dinding teras di atasnya
   (0,55 m) — dari sudut rendah, puncak stupa tertutup lis teras.
   Perbaikan: lonceng ditinggikan (total stupa ~0,79 m).
2. **Puncak stupa tampak melayang** (cek visual kedua): setelah
   ditinggikan, ujung cone hanya menyembul di atas lis — dari dekat, cone
   terlihat seperti segitiga terpisah yang mengambang. Akar masalah:
   dinding teras di atasnya (r 1,45) LEBIH BESAR dari radius ring stupa
   (1,43) — stupa setengah terkubur di dinding teras atas. Perbaikan:
   teras melingkar dibuat makin mengecil (r 1,72 → 1,22 → 0,78), stupa
   diperkecil (r 0,15), alas stupa besar dirampingkan (r 0,38) supaya
   stupa ring 3 tidak terkubur — semua stupa kini berdiri bebas.
3. **Cone puncak stupa besar melayang** (cek visual ketiga): alas cone
   (r 0,12) lebih lebar dari ujung lonceng di titik singgungnya (r ~0),
   jadi dari samping terlihat celah langit di bawah cone. Perbaikan:
   cone diturunkan 0,14 m sampai alasnya tenggelam ke dalam lonceng.

## Yang masih kurang (batasan, bukan bug)

- **Relief dinding**: hanya lis bibir per tingkat; tidak ada panel relief
  ukiran (relief asli Borobudur beratus-ratus panel — tidak masuk akal
  dibuat dari primitif pada skala ini).
- **Jumlah stupa**: 30, bukan 72 seperti aslinya (32+24+16). `detail:
  'low'` = 19. Menambah ke 72 akan menggandakan face (~8.000) dan
  membuat stupa terlalu rapat pada radius ini.
- **Tidak ada arca Buddha** di dalam stupa (stupa asli berlubang dengan
  arca di dalamnya) — stupa di sini lonceng padat.
- **Bentuk lonceng** agak "telur"/tetesan dari dekat — profil lathe 6
  titik; profil lebih halus (8–10 titik) bisa memperbaiki tapi menambah
  face.
- **Hanya satu tangga** (depan, +Z); aslinya ada 4 tangga (satu per sisi).
  Tangga di sisi lain bisa ditambah dengan memutar prop, tapi akan
  menggandakan face tangga.
- Proporsi keseluruhan agak gemuk dibanding aslinya (alas 8 m vs tinggi
  7 m; asli 123 m vs 35 m) — disengaja supaya terbaca di frame 9:16.
