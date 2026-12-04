# Family hair (v1.13) — rambut keluarga

Katalog gaya rambut per kelompok (Ade, 28 Nov 2026 05:18 WIB): laki-laki,
perempuan berhijab, anak-anak, orang tua, kakek-nenek. Semua style memakai
`fringe()` v1.12 — dahi atas TERTUTUP garis rambut natural di semua style,
tanpa kecuali. Demo: `example/family_demo/` (31 detik, 4 beat).

## Cara pakai

```js
look = {
  hair: { style: 'sidepart', color: '#2a1e18', gray: true }, // uban tipis
  body: 'adult', // 'adult' | 'fem' | 'slim' | 'heavy' | 'child'
  hat: { type: 'hijab', color: '#e84a9a', style: 'pasmina', pin: true },
}
```

- `look.hair.style` — nama style di bawah. `look.hair.gray: true` menambah
  6 titik uban kecil di pelipis (untuk ayah/ibu; kakek-nenek sudah putih
  default). `look.hair.color` bebas; warna default kakek-nenek putih/abu.
- Hijab: `look.hat = { type: 'hijab', color, style, inner, pin }`.
  `style`: `pasmina` | `syari` | `bergo`. `inner` = warna undercap (default
  `#1e1a24`). `pin: true` = bros emas kecil + mutiara di pelipis kanan.
- Kostum siap pakai (`engine/chars.js`): `ayah` (sidepart + uban, batik),
  `ibu` (lowbun, blouse + sarung), `ibuHijab` (hijab pasmina + pin, dress),
  `anakLaki` (bowl, badan child), `anakPerempuan` (kidbuns, badan child).

## 1. Laki-laki (pria dewasa)

Yang sudah ada (v1.12): `undercut`, `pompadour`, `buzz`, `crop`,
`twoblock`, `comma`, `curtain`, `side`, `spiky`, `mohawk`. Baru di v1.13:

| Style | Ciri | Pakai |
|---|---|---|
| `sidepart` | Belah samping rapi — fringe dua potong + celah belah tipis 6° di ph −28..−22 + bola sapu di samping | Ayah, pria dewasa mapan |
| `quiff` | Jambul pendek — massa lebar & rata menempel di depan-atas dome (bukan bola bulat) | Pria muda/dewasa |

Catatan: celah belah LEBIH LEBAR dari ~6° terbaca sebagai botak, bukan
belah (pelajaran dari `curtain`). `sidepart` + `gray: true` = ayah.

## 2. Perempuan berhijab (variasi hijab)

Bukan satu model — tiga panjang drape, semua dari `hat3D` (`engine/char3d.js`):

| Style | Drape (head-local y) | Pakai |
|---|---|---|
| `pasmina` | Bahu, y 0.08 → −0.42 | Ibu sehari-hari (default) |
| `syari` | Panjang, y 0.08 → −0.60 + **panel depan** menutup dada (y −0.18 → −0.55) | Ibu syar'i, nenek |
| `bergo` | Pendek/instan, y 0.08 → −0.26 | Praktis, anak berhijab |

- Bingkai wajah bersih: crown cap (th 62°) + undercap (th 65°, r 0.285)
  menempel di dahi tanpa kulit kosong di atasnya; wajah tetap terlihat
  jelas. Rambut dalam TIDAK terlihat (tertutup hijab) — itu benar.
- `inner` mengganti warna undercap; `pin: true` menambah bros emas kecil
  (0.21, 0.125, 0.19) + mutiara putih di pelipis kanan.
- Hijab di badan child: drape mengecil mengikuti kepala anak (headR 0.30).

## 3. Anak-anak (badan `child`, kepala lebih besar)

| Style | Ciri |
|---|---|
| `bowl` | Potongan mangkuk — dome th 120 menutup telinga |
| `kidspiky` | 5 kerucut kecil di atas dome |
| `kidcurly` | 9 bola kecil di sekeliling dome (radius 0.26, r 0.07 — menonjol 0.035 dari dome) |
| `kidbuns` | Dua sanggul kecil di kiri-kanan atas |
| `pigtails` | Dua kuncir samping (dari `long`, sudah ada) |

Proporsi anak: kepala headR 0.30 (dewasa 0.28), badan `child` lebih pendek
— di demo baris anak, kamera lebih rendah (look y 0.85) dan lebih dekat.

## 4. Orang tua (ayah/ibu)

| Style | Ciri |
|---|---|
| `sidepart` + `gray: true` | Ayah — belah samping rapi + uban tipis di pelipis |
| `short` + `gray: true` | Ayah — cepak + uban tipis |
| `lowbun` | Ibu — sanggul rendah di tengkuk (0, −0.08, −0.29), r 0.085 |
| `lowbun` + `gray: true` | Ibu — sanggul rendah + uban tipis |

Uban tipis (`H.gray`, helper `grayFlecks()`): 6 bola kecil abu-abu muda
r 0.022 setengah terbenam di pelipis (radial ~0.29). Subtle — titik putih
kecil, bukan blok putih.

## 5. Kakek-nenek (rambut putih/abu — terbaca lansia)

Warna default putih/abu (`GRAY_DEF`: `grandpa`/`balding`/`grandma-bun` →
`#e8ecf0`, `grandma-bob` → `#d8dce4`); tetap bisa di-override lewat
`H.color`.

| Style | Ciri |
|---|---|
| `grandpa` | Belah samping putih, garis rambut TINGGI/mundur (fringe 48, y 0.197) + bola sapu bulat |
| `balding` | Botak — ubun-ubun KULIT kosong; hanya pita tipis di garis dahi (th 40..52) + cincin rambut samping/belakang (th 50..120) |
| `grandma-bun` | Sanggul rendah putih (r 0.095) |
| `grandma-bob` | Bob putih pendek — drape sampai y −0.28 |
| hijab putih | `hat: { type: 'hijab', color: '#f4f0e6', style: 'syari' }` untuk nenek berhijab |
| `elder` | Sudah ada (v1.12) — rambut putih pendek, garis tinggi |

## Bug yang ketemu & diperbaiki (jujur)

1. **Drape hijab & rambut panjang dari belakang = dua flap (BUG SEJAK
   v1.11).** Dari belakang, drape hijab hanya terlihat dua flap di sisi
   dengan baju kelihatan di tengah; rambut `long`/`bob`/`wavy` sama.
   Penyebab: `lathe()` di `engine/mesh3d.js` kontraknya profil
   **bawah → atas** (seperti `cyl` dan torso), tapi keempat drape ditulis
   **atas → bawah** — face-nya ter-winding ke dalam, jadi pusat belakang
   ter-cull oleh backface-culling dan yang terlihat dari belakang hanyalah
   bagian DALAM dari drape depan. Perbaikan: balik urutan profil keempat
   drape (wavy, grandma-bob, long/bob, hijab) jadi bawah → atas.
   Geometri sama persis (titik yang sama), hanya winding yang benar.
   Diverifikasi: hijab pasmina/syari/bergo + long/bob/wavy dari belakang
   kini lembaran penuh; dari depan TIDAK berubah. Pohon (`props3d.js`)
   dan torso sudah benar dari awal (bawah → atas).
2. **`quiff` ronde 1 terbaca sebagai sanggul** — bola bulat di atas dome.
   Perbaikan: massa lebih lebar/rata/maju (pusat (0, 0.27, 0.13),
   r [0.10, 0.05, 0.08]) menempel di permukaan dome.
3. **`grandpa` ronde 1 terbaca sebagai piring/tutup putih** — bola sapu
   terlalu pipih (r-y 0.045). Perbaikan: bola lebih bulat (r [0.11, 0.07,
   0.09]).
4. **`kidcurly` ronde 1 tidak kelihatan dari depan** — 9 bola (radius
   0.24, r 0.06, luar 0.30) hampir seluruhnya terbenam di dome (r 0.295).
   Perbaikan: radius 0.26, r 0.07 (luar 0.33, menonjol 0.035).
5. **`balding` ronde 1 terbaca sebagai rambut penuh putih** — fringe
   menutupi th 0..50 di depan. Perbaikan: hanya pita tipis di garis dahi
   (th 40..52, ph −50..50) + cincin samping/belakang (th 50..120,
   ph 60..300); ubun-ubun depan kini kulit kosong.
6. **`syari` ronde 1 dada terbuka di tengah** — drape terbuka di depan
   (ph −40..40), baju kelihatan di antara dua flap. Perbaikan: panel
   depan (lathe ph −42..42, y −0.18 → −0.55) yang menutup dada dari
   bawah dagu; tepinya menyelip di luar tepi bukaan drape (±40°).
7. **`sidepart` ronde 1 bola sapu agak pipih** — dibulatkan sedikit
   (pusat y 0.24, r [0.11, 0.06, 0.07]).

## Verifikasi visual (ronde 2, setelah perbaikan)

- Sheet depan + close-up + profil 16 look (`family_test.mjs`, sementara —
  dihapus sebelum pengemasan): semua dahi tertutup; quiff kini jambul
  rata, grandpa sapuan bulat, kidcurly kelihatan dari depan, balding
  ubun-ubun kosong + pita dahi, lowbun/grandma-bun terbaca dari profil &
  belakang, uban tipis kelihatan sebagai titik putih di pelipis.
- Sheet hijab depan/belakang/close-up: pasmina/syari/bergo beda panjang
  jelas; panel syar'i menutup dada; bingkai wajah bersih; pin kelihatan
  sebagai titik emas kecil; dari belakang drape kini lembaran penuh.
- Cek drape long/bob/wavy depan+belakang: dari belakang kini lembaran
  penuh; dari depan tidak berubah.
- Demo `example/family_demo/family_demo.mp4` — 31,0 detik, 1080×1920,
  30 fps, 10.536.575 byte, md5 3508cf4e115f2674264736015cbfaa06.
  Cek frame f150/f390/f620/f850: semua karakter masuk frame penuh
  (ronde 1: baris 6 orang di x ±1.5 terpotong di tepi — diperbaiki:
  kamera z 8.0 + jarak 0.55; baris anak dipersempit ke ±1.0; baris
  hijab z 7.5; pohon dipindah menjauh dari baris).

## Sisa cacat (jujur)

- Pita dahi `balding` terbaca sedikit seperti headband putih (dua garis
  tinta 12° berdekatan) — tapi dalam konteks (ubun-ubun kosong + rambut
  putih di sisi) tetap terbaca sebagai sisa rambut botak.
- Drape hijab dari belakang berbentuk lonceng/trapezoid lurus — terbaca
  sebagai hijab, tapi belum berlipat/bergelombang seperti kain asli.
- Panel depan syar'i berbentuk agak seperti "celemek" lebar — menutup
  dada sesuai syar'i, tapi tepinya lurus.
- Saat melambai, tangan karakter kadang menyentuh wajah karakter di
  sebelahnya (baris rapat) — hanya satu frame saat gelombang lewat.
- Demo tanpa audio (seperti semua demo 3D sejauh ini).
