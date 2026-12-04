# Ekspresi Wajah (v1.18)

12 mood siap pakai, nama Indonesia. Semua bekerja di karakter 2D (`engine/chars.js`)
maupun 3D (`engine/char3d.js` — cerminan otomatis, lihat "Batas 3D" di bawah), dengan
semua 24 gaya rambut, hijab, dan topi. Demo: `example/mood_demo/` (31 detik:
close-up tiap mood + adegan dialog Rian & Sari).

## Daftar mood

| mood | arti | ciri visual |
|---|---|---|
| `netral` | tenang | senyum tipis, mata bulat |
| `senang` | senang biasa | senyum lembut terbuka, mata bulat |
| `bahagia` | sangat senang | mata melengkung (arc), senyum lebar terbuka |
| `tertawa` | tawa lepas | mata melengkung, mulut terbuka lebar |
| `marah` | marah | alis miring ke dalam, mulut cemberut, pipi agak merah |
| `sedih` | sedih | alis terangkat di tengah, mulut cemberut, air mata |
| `menangis` | menangis | mulut menganga (wail), air mata, alis sedih |
| `terkejut` | kaget | mata membulat, mulut "o" |
| `takut` | takut | mata membulat, keringat di pelipis, mulut kecil terbuka |
| `malu` | malu | pipi merona kuat, senyum kecil, mata menghindar |
| `lelah` | capek | mata setengah tertutup, keringat, mulut megap |
| `berpikir` | mikir | satu alis terangkat, mata melirik ke samping |

Nama Inggris lama tetap bisa dipakai (`happy`, `laugh`, `angry`, `sad`, `cry`,
`shock`, `nervous`, `think`, `shy`, `sleepy`, `smug`, `stubborn`, `smile`,
`scared`, `tired`) — `CH_MOODS` dan `CH_FACES` sama-sama diterima di semua
jalur di bawah.

## Cara pakai (4 jalur, semuanya sama hasilnya)

```js
import { CH_COSTUMES } from './engine/chars.js';
import { buildActor, actorSpec } from './engine/actions.js';

// 1) Mood tetap sepanjang timeline — buildActor opts.mood
const tl = buildActor([{ type: 'idle', a: 0, b: 60 }],
  { start: [0, 0, 0], yaw: 180, mood: 'marah' });

// 2) Mood tetap di look — look.mood (atau spec.mood di actorSpec)
//    Berguna untuk karakter yang digambar langsung tanpa timeline.
person(f, actorSpec(tl, f, { look: { ...CH_COSTUMES.ayah, mood: 'marah' }, seed: 1 }));
charFront({ g }, { look: CH_COSTUMES.ayah, mood: 'marah' }); // langsung

// 3) Ganti ekspresi di tengah adegan — timeline face layer
const tl2 = buildActor([
  { type: 'idle', a: 0, b: 120 },
  { layer: 'face', face: 'terkejut', a: 60 },   // kaget di frame 60
  { layer: 'face', face: 'bahagia', a: 90 },    // lalu bahagia
], { start: [0, 0, 0], yaw: 180 });

// 4) Override sekali pakai — o.face (angka mentah, bukan nama mood)
//    charFront({ g }, { look, face: { browAngle: 22, mouthCurve: -0.8 } });
```

Aturan prioritas (yang menang kalau bentrok): `o.face` (angka mentah) >
timeline face layer > `buildActor` opts.mood > `look.mood` / `spec.mood` >
default `netral`. Catatan: `look.mood` mengisi kunci face pertama yang
masih `'neutral'` — kalau timeline sudah punya face layer di frame 0,
layer itu yang menang.

Default mood = `netral`. Jalur render default TIDAK berubah: demo
`mixed2d3d_demo` di-render ulang di v1.18 dan md5-nya tetap
`53502bbd590a4e971184529bc8478f24` (sama seperti v1.15–v1.17).

## Parameter di balik tiap mood

Mood hanyalah nama untuk sekumpulan angka wajah (`CH_FACE0`): `happy`,
`wide`, `browAngle`, `browY`, `mouthCurve`, `mouthOpen`, `mouthW`, `blush`,
`eyeOpen`, `eyeX`, `eyeY`, `tear`, `sweat`. Tabel lengkapnya ada di
`engine/chars.js` (`CH_MOODS`, plus `CH_FACES` untuk nama Inggris dan
`scared`/`tired` yang baru di v1.18). Buat ekspresi sendiri dengan
menggabungkan angka-angka itu lewat `o.face` — misalnya
`{ browAngle: -16, mouthCurve: -0.9, tear: 1 }` adalah `sedih`.

## Batas 3D (jujur)

- `wide` (mata membulat) TIDAK dipakai `face3D` — mata 3D memakai
  `eyeOpen` saja. Jadi `takut`/`terkejut` di 3D tetap terbaca lewat
  alis + mulut + keringat, tapi matanya tidak semembulat versi 2D.
- Sisanya (`browAngle`, `browY`, `mouthCurve`, `mouthOpen`, `mouthW`,
  `blush`, `tear`, `sweat`, `eyeOpen`, `eyeX`, `eyeY`, `happy`) dibaca
  `face3D` dengan angka yang sama — 12/12 mood tercermin ke 3D.
- Keringat (`sweat`) dan air mata (`tear`) di 3D adalah bola kecil di
  posisi tetap (pelipis kanan / bawah mata kiri) — tidak mengikuti
  ukuran kepala tiap kostum.

## Bug yang diperbaiki di v1.18

- `CH_FACES.cry` (dipakai `menangis`): mulutnya dulu terbaca sebagai
  SENYUM — mulut terbuka yang lebar + dangkal selalu berbentuk "D"
  tersenyum, apa pun nilai `mouthCurve`-nya. Diperbaiki dengan mulut
  wail yang sempit + tinggi (`mouthW: 0.65`, `mouthOpen: 0.85`,
  `mouthCurve: -0.1`) sehingga terbaca menganga, bukan tersenyum.
  Demo `mixed2d3d_demo` tidak memakai `cry`, jadi md5-nya tetap sama.
- Awalnya story `mood_demo` memakai helper yang tidak ada
  (`cam3d`, `tree3D`, `sun3D`, `cloud3D`, `flatGround` dari `kit.mjs`,
  dan `drawHud` dengan signature khayalan) — diperbaiki mengikuti pola
  `mixed2d3d_demo`: `View` + `Stage` + `put2d` + `thing3d` +
  `drawHud(g, f, cfg)`. Pelajaran: jangan mengarang API — baca story
  yang sudah jalan dulu.
- Render pertama gagal di frame 0: `--blur 2` memanggil `renderFrame`
  dengan frame pecahan (`f = -0.25`), dan `Math.floor(-0.25 / 60)`
  menghasilkan indeks -1. Diperbaiki dengan clamp bawah
  `Math.max(0, ...)`.
- Headline demo sempat menulis "TUJUH EKSPRESI" padahal adegan dialog
  memakai 8 mood berbeda — diperbaiki jadi "DELAPAN EKSPRESI".
- Pohon di adegan dialog pertama terlalu besar dan terpotong di tepi
  frame; dipindah ke `x ±1.9, z -3.0, scale 0.8` sehingga utuh.
