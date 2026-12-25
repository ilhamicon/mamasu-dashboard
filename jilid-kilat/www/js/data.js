/* Isi permainan: dokumen, tokoh, harga, peningkatan. Semua teks orisinal. */
(function (root, f) { const m = f(); if (typeof module === 'object' && module.exports) module.exports = m; else root.Data = m; })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const HARGA = { sisiA4: 300, sisiF4: 350, bolakA4: 500, bolakF4: 600, warna: 1500, staples: 500, lakban: 5000, laminating: 4000, hard: 25000 };
  const BAHAN = { staples: 0, lakban: 1000, laminating: 1000, hard: 7000 };
  const FIN = {
    staples: { n: 'Staples', kerja: 'Tekan saat jarum di zona hijau.', hit: 1 },
    lakban: { n: 'Jilid lakban', kerja: 'Tekan dua kali, tiap jarum di zona hijau.', hit: 2 },
    laminating: { n: 'Laminating', kerja: 'Tahan tombolnya, lepas saat jarum di zona hijau.', hit: 1 },
    hard: { n: 'Hard cover', kerja: 'Tekan tiga kali, tiap jarum di zona hijau.', hit: 3 }
  };
  // hal = kisaran halaman, rang = kisaran rangkap
  const DOK = [
    { k: 'ktp', n: 'KTP', hal: [1, 1], rang: [2, 8], dari: 1, alasan: ['buat daftar kos', 'buat urus rekening', 'buat syarat lomba', 'buat jaga-jaga, sering diminta'] },
    { k: 'catatan', n: 'Catatan kuliah', hal: [6, 14], rang: [1, 3], dari: 1, alasan: ['catatan temanku lebih rapi', 'kemarin aku ketiduran di kelas', 'besok kuis'] },
    { k: 'makalah', n: 'Makalah', hal: [8, 16], rang: [2, 3], dari: 1, fin: ['staples'], alasan: ['kelompokku baru bangun semua', 'dikumpul siang ini', 'satu buat dosen, sisanya arsip'] },
    { k: 'surat', n: 'Surat keterangan', hal: [1, 2], rang: [3, 9], dari: 2, kertas: 'F4', alasan: ['kata petugasnya harus F4', 'tadi ditolak karena A4', 'buat kelurahan'] },
    { k: 'undangan', n: 'Undangan rapat', hal: [1, 1], rang: [12, 30], dari: 2, alasan: ['rapatnya nanti malam', 'sekalian buat satu gang', 'kemarin kurang tiga'] },
    { k: 'laporan', n: 'Laporan praktikum', hal: [10, 20], rang: [1, 3], dari: 3, bolak: .7, fin: ['staples', 'lakban'], alasan: ['asistennya galak', 'ini percobaan ketiga', 'jangan sampai kebalik ya'] },
    { k: 'proposal', n: 'Proposal kegiatan', hal: [12, 24], rang: [2, 4], dari: 3, bolak: .3, fin: ['lakban'], alasan: ['mau cari sponsor', 'biar kelihatan niat', 'bendaharanya minta rapi'] },
    { k: 'kartu', n: 'Kartu peserta', hal: [1, 1], rang: [1, 4], dari: 4, fin: ['laminating'], alasan: ['biar nggak lecek', 'yang lama kehujanan', 'dipakai seminggu penuh'] },
    { k: 'brosur', n: 'Brosur acara', hal: [1, 2], rang: [6, 14], dari: 5, warna: 1, alasan: ['warnanya jangan pucat ya', 'mau dibagi di gerbang', 'desainnya begadang tiga malam'] },
    { k: 'skripsi', n: 'Skripsi', hal: [40, 64], rang: [1, 2], dari: 6, bolak: .4, fin: ['hard'], alasan: ['akhirnya sampai bab lima', 'tanda tangannya sudah lengkap', 'jangan dibaca halaman persembahannya'] }
  ];
  const SAPA = ['Kak, ', 'Permisi, ', 'Halo, ', 'Kak, tolong ', 'Misi Kak, ', 'Selamat siang, '];
  const NAMA = { p: ['Sari', 'Nadia', 'Putri', 'Laras', 'Wulan', 'Intan', 'Citra', 'Maya', 'Ayu', 'Tika'], l: ['Yoga', 'Rendra', 'Fajar', 'Bagas', 'Tegar', 'Rizal', 'Galih', 'Danu', 'Hendra', 'Joko'] };
  const TOKOH = {
    ratri: { n: 'Ratri', rupa: { rambut: 'hijab', kulit: 1, baju: '#7a4fb5', kain: '#ffb3c4', kaca: 1, tas: 1 } },
    wignyo: { n: 'Pak Wignyo', rupa: { rambut: 'uban', kulit: 2, baju: '#8a5a2b', batik: 1, kaca: 1, kumis: 1 } },
    lastri: { n: 'Bu Lastri', rupa: { rambut: 'sanggul', kulit: 2, baju: '#d9466b', batik: 1 } },
    bimo: { n: 'Bimo', rupa: { rambut: 'pendek', kulit: 2, baju: '#ffffff', dasi: 1, kecil: 1 } },
    dimas: { n: 'Dimas', rupa: { rambut: 'ikal', kulit: 3, baju: '#1f6fd1', jaket: 1 } }
  };
  // Kunjungan tokoh. t = detik sejak buka. Isi yang tidak ditulis memakai nilai bawaan pesanan.
  const CERITA = {
    1: [{ t: 48, siapa: 'ratri', dok: 'Bab 1 skripsi', hal: 12, rang: 1, kata: 'Kak, bab satu dulu ya. Doakan nggak dicoret.' },
        { t: 100, siapa: 'lastri', dok: 'KTP', hal: 1, rang: 6, kata: 'Enam lembar ya. Kios ini lama tutup, syukurlah buka lagi.' }],
    2: [{ t: 40, siapa: 'ratri', dok: 'Bab 1 revisi', hal: 14, rang: 2, fin: 'staples', kata: 'Dicoret. Semua. Dua rangkap, distaples ya Kak.' },
        { t: 95, siapa: 'wignyo', dok: 'Surat dinas', hal: 2, rang: 5, kertas: 'F4', kata: 'F4, lima rangkap. Saya tunggu sambil baca koran.' }],
    3: [{ t: 45, siapa: 'dimas', dok: 'Proposal pentas', hal: 18, rang: 3, fin: 'lakban', kata: 'Tiga, dijilid lakban. Sponsor suka yang rapi, katanya.' },
        { t: 105, siapa: 'lastri', dok: 'Undangan kerja bakti', hal: 1, rang: 25, kata: 'Dua puluh lima. Yang nggak datang nanti kelihatan.' }],
    4: [{ t: 38, siapa: 'bimo', dok: 'Gambar dinosaurus', hal: 1, rang: 1, fin: 'laminating', kata: 'Dilaminating, Kak. Biar nggak punah lagi.' },
        { t: 90, siapa: 'wignyo', dok: 'Soal kuis', hal: 2, rang: 30, sisi: 2, kata: 'Tiga puluh, bolak-balik. Mahasiswa di belakang saya tolong mundur.' }],
    5: [{ t: 42, siapa: 'dimas', dok: 'Poster pentas', hal: 1, rang: 12, warna: 1, kata: 'Dua belas, warna! Proposal kemarin tembus, Kak.' },
        { t: 98, siapa: 'ratri', dok: 'Bab 1 sampai 4', hal: 48, rang: 1, sisi: 2, fin: 'lakban', kata: 'Empat bab, bolak-balik. Tinggal satu bab lagi.' }],
    6: [{ t: 45, siapa: 'ratri', dok: 'Skripsi Ratri', hal: 60, rang: 2, fin: 'hard', buru: 1, sidang: 1, kata: 'Sidangku sebentar lagi, Kak. Hard cover, dua. Tolong.' },
        { t: 110, siapa: 'bimo', dok: 'Komik buatan sendiri', hal: 8, rang: 3, sisi: 2, fin: 'staples', kata: 'Ini komikku. Tiga dulu, kalau laku nanti nambah.' }],
    7: [{ t: 40, siapa: 'wignyo', dok: 'Jurnal sendiri', hal: 16, rang: 4, sisi: 2, fin: 'lakban', kata: 'Empat jilid. Jilidanmu rapi, saya cerita ke dosen lain.' },
        { t: 95, siapa: 'ratri', dok: 'Foto keluarga', hal: 1, rang: 4, warna: 1, fin: 'laminating', kata: '' }]
  };
  const PAGI = {
    1: { j: 'Hari pertama', i: 'Kios fotokopi peninggalan Bude ini sudah lama tutup. Mesinnya masih hidup, kampus di seberang masih ramai. Baca nota, atur mesin, lalu beri kembalian yang pas.', b: 'Pelanggan pertama akan dipandu.' },
    2: { j: 'Kertas F4 dan staples', i: 'Hari ini ada pesanan surat ukuran F4 dan makalah yang harus distaples. Mesin tua ini juga mulai suka menelan kertas.', b: 'Kertas macet: tarik pelan. Terlalu cepat, sobek.' },
    3: { j: 'Bolak-balik dan jilid lakban', i: 'Cetak bolak-balik menghemat kertas, tapi salah setel berarti cetak ulang. Jilid lakban sudah bisa dikerjakan.', b: 'Pelanggan berpita merah sedang buru-buru dan memberi tip.' },
    4: { j: 'Laminating', i: 'Alat laminating Bude ketemu di lemari. Tahan tombolnya, lepas saat panasnya pas.', b: 'Kewalahan? Operator bisa dipekerjakan di halaman toko setelah tutup kas.' },
    5: { j: 'Cetak warna', i: 'Brosur dan poster sekarang bisa warna. Bayarannya bagus, tonernya boros.', b: 'Beberapa pelanggan suka meralat pesanan sebelum dicetak. Lihat notanya lagi.' },
    6: { j: 'Pekan sidang', i: 'Skripsi masuk hari ini: tebal, hard cover, dan semuanya mepet jam sidang.', b: 'Pilih siapa yang dilayani dulu. Mesin bisa jalan sambil kamu menjilid.' },
    7: { j: 'Kabar menyebar', i: 'Nama kios mulai disebut di grup kelas. Kios sebelah juga sedang dijual.', b: 'Setelah hari ini kamu tetap bisa lanjut main tanpa batas.' }
  };
  const TARGET = [
    { t: 'Layani 6 pelanggan', k: 'layan', n: 6, h: 10000 }, { t: 'Layani 8 pelanggan', k: 'layan', n: 8, h: 12000 },
    { t: 'Kerjakan 4 pesanan dengan rapi', k: 'rapi', n: 4, h: 15000 }, { t: 'Layani 10 pelanggan', k: 'layan', n: 10, h: 18000 },
    { t: 'Kerjakan 6 pesanan dengan rapi', k: 'rapi', n: 6, h: 20000 }, { t: 'Layani 11 pelanggan', k: 'layan', n: 11, h: 25000 },
    { t: 'Kerjakan 7 pesanan dengan rapi', k: 'rapi', n: 7, h: 30000 }
  ];
  const NAIK = [
    { k: 'kursi', n: 'Kursi tunggu', h: 60000, d: 'Pelanggan 15% lebih sabar.' },
    { k: 'qr', n: 'Bayar pakai kode QR', h: 50000, d: 'Lebih dari separuh pelanggan bayar pas, tanpa kembalian.' },
    { k: 'plang', n: 'Plang lampu', h: 75000, d: 'Pelanggan datang 18% lebih sering. Pasang kalau antreanmu sering kosong.' },
    { k: 'kipas', n: 'Kipas angin', h: 90000, d: 'Pelanggan 20% lebih sabar.' },
    { k: 'cat', n: 'Cat baru dan lampu hias', h: 120000, d: 'Tip untuk kerja rapi naik dua kali lipat.' },
    { k: 'etalase', n: 'Etalase alat tulis', h: 150000, d: 'Hampir separuh pelanggan sekalian beli pulpen atau map.' },
    { k: 'cepat', n: 'Servis besar mesin', h: 220000, d: 'Mesin 60% lebih cepat dan jarang macet.' },
    { k: 'mesin2', n: 'Mesin kedua', h: 260000, d: 'Dua pesanan dicetak bersamaan.', dari: 3 }
  ];
  const CABANG = 1200000;
  const STOK = { A4: { n: 'Kertas A4', isi: 100, h: 9000 }, F4: { n: 'Kertas F4', isi: 100, h: 11000 }, toner: { n: 'Toner', isi: 50, h: 30000 } };
  const UANG = [500, 1000, 2000, 5000, 10000, 20000, 50000];
  const SEWA = 30000, UPAH = 45000, LAMA = 180;
  return { HARGA, BAHAN, FIN, DOK, SAPA, NAMA, TOKOH, CERITA, PAGI, TARGET, NAIK, CABANG, STOK, UANG, SEWA, UPAH, LAMA };
});
