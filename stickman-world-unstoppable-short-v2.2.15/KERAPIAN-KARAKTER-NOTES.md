# Kerapian Karakter (v2.2.14) — Semua Karakter Harus Rapih

Perintah Ade 4 Des 2026 ~10:25 WIB (dari evaluasi demo narasi motivasi agama v1 —
rambut Dito terlihat berantakan/kusut) + penegasan Ade 4 Des 2026 ~10:31 WIB:
**aturannya dibuat TEGAS — yang tidak rapih DIHAPUS.**

## 1. Aturan tegas — yang tidak rapih DIHAPUS, bukan dibiarkan

- **Segala elemen karakter yang tidak rapih TIDAK DIPAKAI — DIHAPUS dari video.**
  Rambut acak-acakan, pakaian kusut, tampilan berantakan: hapus elemennya atau
  ganti dengan versi yang rapih. Bukan dibiarkan, bukan "diperbaiki nanti",
  bukan ditutup-tutupi dengan kamera — elemen yang gagal cek kerapian tidak
  masuk frame final.
- **Berlaku untuk SEMUA usia, dari anak kecil sampai orang tua — tanpa kecuali.**
  Tidak ada pengecualian "karakter ini memang berantakan" (anak nakal, pekerja
  lelah, kakek pikun, gelandangan). Kalau naskah butuh tokoh yang lelah, miskin,
  atau sibuk, tunjukkan lewat EKSPRESI, SITUASI, atau PROPERTI — bukan lewat
  rambut acak-acakan atau baju kusut. Rapi adalah sifat visual semua karakter
  di semua video, seperti outline hitam tebal dan kepala bundar besar.
- **Cek kerapian adalah cek FAIL/PASS, bukan selera.** Sekali satu elemen
  gagal cek di bawah, video belum boleh render penuh.

## 2. Rambut rapih — definisi konkret (bukan "kelihatan rapih")

Rambut rapih berarti SEMUA ini terpenuhi di tiap frame:

1. **Tersisir:** helai rambut mengikuti satu arah sisir yang jelas (ke
   samping, ke belakang, atau belah tengah/samping) — tidak ada helai yang
   berdiri atau menyilang arah.
2. **Poni tertata:** poni menutup dahi atas dengan rapi (lihat `HAIR-NOTES.md`
   — `fringe()` menutup dahi atas; dahi atas TIDAK BOLEH kosong dan TIDAK
   BOLEH tertutup poni yang miring/acak). Poni tidak menutupi mata.
3. **Tidak ada helai liar:** tidak ada satu pun helai rambut yang mencuat
   acak-acakan keluar dari siluet rambut — di crop 2x area kepala, siluet
   rambut harus bersih dan tertata.
4. **Belahan rambut jelas:** kalau gaya rambut memakai belahan, garis
   belahannya terbaca; kalau tanpa belahan, rambut tersisir rata ke satu arah.
5. **Garis rambut menutup dahi atas:** tidak ada celah kulit kosong antara
   rambut dan alis (bug lama v1.12 — lihat `HAIR-NOTES.md`).

Berlaku untuk SEMUA gaya rambut yang dipakai skill ini (lurus, keriting,
ikal, cepak, panjang) dan SEMUA karakter — Dito, Budi, anak-anak, orang tua,
lelaki, perempuan.

## 3. Karakter perempuan

- **Berhijab:** hijab rapih menutup sempurna — tidak ada satu pun helai rambut
  yang keluar dari balik hijab; lipatan hijab tertata, tidak kusut, tidak
  miring; warna hijab sesuai palet video (maks 5 warna, lihat bagian Palet).
  (Catatan dari `HAIR-NOTES.md`: `hat-hijab` sudah BAGUS — crown cap menutup
  sampai di atas alis, undercap terlihat sebagai strip gelap, tidak ada celah
  kulit.)
- **Tidak berhijab:** rambut tertata rapih seperti lelaki — tersisir, poni
  tertata; rambut panjang DIIKAT atau DIKEPANG dengan rapi, tidak tergerai
  acak-acakan menutupi wajah atau bahu secara berantakan.
- **Pakaian:** sama seperti lelaki di bawah — rapih dan sopan.

## 4. Pakaian rapih dan sopan

- Tidak kusut, tidak robek, tidak bernoda; kerah dan lipatan tertata.
- Ukuran pas: tidak kebesaran sampai menutupi tangan/kaki secara berantakan,
  tidak kekecilan sampai tertarik.
- Warna mengikuti palet video (maks 5 warna); pakaian tetap jadi penanda
  karakter (kode warna karakter dipertahankan di tiap scene, lihat Pola Eps 40).
- Aksesori (topi, syal, tas) duduk menempel dengan benar — tidak melayang
  (lihat Prinsip Ade: tidak ada yang melayang).

## 5. Adegan sholat — kopeah + sarung

- **Karakter lelaki di atas sajadah (berdoa/sujud) memakai KOPEAH (peci) +
  SARUNG** — bukan baju biasa saja. Kopeah menutup rambut dengan rapi
  (lihat `HAT-FIT-NOTES.md` — peci menutup dahi, tidak ada celah kulit kosong
  antara tepi peci dan alis).
- Aturan rambut rapih tetap berlaku di adegan TANPA kopeah (rambut Dito harus
  rapih juga di adegan biasa, bukan hanya saat memakai kopeah).
- **Bukti perintah:** demo narasi motivasi agama v1 (4 Des 2026) — rambut Dito
  berantakan dan adegan sajadah tanpa kopeah/sarung; keduanya diperbaiki di
  demo narasi v2 + skill ini.

## 6. Cara cek (wajib sebelum render penuh)

1. **Crop 2x area kepala** di tiap momen penting: rambut harus terbaca
   tersisir, poni tertata, siluet bersih — satu helai liar yang mencuat = FAIL.
2. **Cek pakaian di tiap shot:** kerah, lipatan, dan ujung baju tertata —
   kusut/robek/berantakan = FAIL.
3. **Cek hijab/kopeah:** tidak ada helai rambut keluar, tidak ada celah kulit
   kosong di dahi = FAIL kalau ada.
4. **Elemen yang FAIL = DIHAPUS atau DIGANTI dengan versi rapih** — lalu cek
   ulang. Tidak ada elemen gagal cek yang lolos ke video final.
5. **Semua usia dicek sama:** anak kecil, remaja, dewasa, orang tua — satu
   standar kerapian, tanpa kecuali.

## Kerapian karakter checklist (in addition to the earlier checklists)
1. Rambut semua karakter tersisir, poni tertata, tanpa helai liar — dicek crop 2x area kepala di tiap momen penting.
2. Hijab (bila dipakai) menutup sempurna tanpa helai keluar; rambut panjang tidak berhijab diikat/dikepang rapi.
3. Pakaian rapih, sopan, tidak kusut/robek; aksesori menempel, tidak melayang.
4. Adegan sholat: lelaki di atas sajadah memakai kopeah + sarung.
5. Elemen yang gagal cek kerapian DIHAPUS/diganti — tidak ada yang lolos ke video final; berlaku semua usia tanpa kecuali.

## 7. Lembar gaya rambut Ade — target visual resmi (v2.2.15)

Perintah Ade 4 Des 2026 ~13:22 WIB: gambar lembar gaya rambut di skill
DIGANTI dengan gambar baru dari Ade — "Berbagai Macam Gaya Rambut Rapi"
(`references/sheets-v2.2/06-hair.webp`): 12 gaya laki-laki (Rambut Pendek Rapi, Belah Samping, Crew Cut, Spike, Undercut, Quiff, French Crop, Two Block, Curtain Hair, Sisir Belakang, Messy Rapi, Buzz Cut)
+ 12 gaya perempuan (Rambut Lurus Poni, Rambut Lurus Tanpa Poni, Bob Poni, Bob Tanpa Poni, Rambut Bergelombang, Layer Panjang, Kuncir Kuda, Kuncir Dua, Sanggul Atas, Sanggul Bawah, Half Up, Kepang). Lembar lama (37 gaya render
engine + 3 hijab) diganti; file sumber asli gambar Ade disimpan di
`references/sheets-v2.2/06-hair-sumber-ade.jpg`.

JUJUR SOAL ENGINE — lembar ini TARGET, bukan bukti engine bisa:

- Terverifikasi rapih di engine: `cepak` / `buzz` / `bowl` (anak) / `peci`
  (lelaki); hijab `pasmina` / `syari` / `bergo`, ponytail, sanggul, bob
  (perempuan).
- Quiff TETAP DILARANG (terbukti kusut by design di uji render), walau ada
  di lembar. Belah Samping: gaya `sidepart` di engine TETAP dilarang
  (terbukti kusut); yang di lembar adalah target bentuk rapihnya.
- Kepang/braid TIDAK ADA di engine char3d — belum bisa dirender.
- Semua gaya lain di lembar yang belum diuji render WAJIB diuji still
  close-up (frontal + profil, cara cek §6) sebelum dipakai di video.
