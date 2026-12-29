# Jilid Kilat

Prototipe game simulator kios fotokopi. Web dan Android memakai satu folder yang sama, `www/`. Tidak ada iklan, pembelian, atau data yang dikirim ke luar.

## Aturan utama

- **Satu pesanan**: setel mesin, cetak, jilid bila diminta, lalu beri kembalian. Kerja tanpa salah dan tanpa menunggu lama dihitung rapi dan diberi tip.
- **Kesabaran** habis lebih lambat selama pesanan dicetak dan saat tinggal bayar. Pesanan tebal dan hard cover mendapat waktu tambahan.
- **Kejadian pagi** (hari 4, lalu mulai hari 6): hujan, kios pesaing, tanggal tua, atau mesin rewel. **Kejutan siang** (hari 3, lalu mulai hari 5): listrik padam, borongan, satu kelas datang, atau kucing di mesin. Hampir semuanya meminta satu pilihan.
- **Operator** bekerja cepat tetapi salah di sekitar 3 dari 10 cetakan atau 2 dari 10 jilid. Pesanan yang ia yakini benar langsung diteruskan (cetak 30%, jilid 70%, masing-masing naik 10% per tingkat), sisanya diperiksa pemain. Tiap kesalahan yang tertangkap membuatnya lebih teliti, sampai 1 dari 10. Setelah 3 dan 9 kesalahan tertangkap ia naik tingkat, dan upahnya (awalnya Rp10.000 per hari) naik Rp5.000. Upah menjilid separuhnya. Jilid cacat diulang tanpa biaya bahan. Menolak hasil yang sudah benar membuang bahan, membuat pelanggan kesal, dan menurunkan nama baik. Salah jumlah cukup ditambah atau disisihkan, tidak dicetak ulang semua.
- **Keramaian** naik kalau hampir semua pelanggan terlayani dan turun kalau banyak yang pergi. Antrean yang sampai ke luar pintu menahan pengunjung baru, kecuali kios sudah ramai karena pemainnya cepat. Hal yang sama berlaku selama satu kelas masih berdatangan. Mode santai mematikan tekanan waktu, dan ditawarkan di tutup kas kalau minimal 3 pelanggan dan 20% pengunjung hilang.

## Main di komputer

Buka `www/index.html` di browser, atau `npm run web` lalu buka `http://localhost:8080`.

## Membuat APK

Perlu Node 24, JDK 21, dan Android Studio dengan Android SDK 37.

```
npm install
npx cap sync android
npx cap open android      # lalu Run, atau:
npm run android:apk       # hasil: android/app/build/outputs/apk/debug/app-debug.apk
```

APK debug dan rilis sudah pernah dibangun dari proyek ini (target API 37, minimum Android 8). Isi `www/` sudah dicoba di Chromium desktop 87, 93, dan 113, tetapi APK-nya belum pernah dijalankan di HP sungguhan.

Setiap kali isi `www/` berubah, jalankan lagi `npx cap sync android`.

## Susunan

| Berkas | Isi |
|---|---|
| `www/js/data.js` | Harga, pesanan, tokoh, cerita, target, peningkatan |
| `www/js/sim.js` | Aturan main, tanpa tampilan |
| `www/js/ui.js` | Tampilan dan masukan |
| `www/js/art.js`, `bunyi.js` | Gambar SVG dan suara, semuanya dibuat dari kode |
| `www/js/platform.js` | Satu-satunya tempat yang membedakan web dan Android |
| `test/` | `uji.js` aturan, `regresi-browser.js` tampilan, `takar.js` ekonomi, `main-browser.js` main otomatis |

## Sebelum terbit di Play Store

- Pastikan nama "Jilid Kilat" dan ID `id.jilidkilat.game` bebas dipakai. ID tidak bisa diganti setelah terbit.
- Coba di beberapa HP Android sungguhan, terutama yang RAM-nya kecil.
- Buat kunci tanda tangan sendiri dan simpan di luar repo.
- Isi kebijakan privasi, formulir Data safety, dan rating konten.
- Iklan dan pembelian dalam aplikasi belum ada.

Font Lilita One dan Baloo 2 berlisensi OFL, teks lisensinya ada di `www/fonts/`.
