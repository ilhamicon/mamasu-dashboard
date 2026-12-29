/* Aturan permainan, tanpa tampilan. State S selalu JSON polos supaya bisa disimpan kapan saja. */
(function (root, f) {
  if (typeof module === 'object' && module.exports) module.exports = f(require('./data.js')); else root.Sim = f(root.Data);
})(typeof self !== 'undefined' ? self : this, function (D) {
  'use strict';
  const SLOT = 4, LAJU = 4;

  function rnd(S) { // mulberry32, benih disimpan di S.r
    let t = (S.r = (S.r + 0x6D2B79F5) | 0);
    t = Math.imul(t ^ (t >>> 15), 1 | t); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  const int = (S, a, b) => a + Math.floor(rnd(S) * (b - a + 1));
  const pilih = (S, a) => a[int(S, 0, a.length - 1)];
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const catat = (S, k, x) => { S.ev.push(Object.assign({ k }, x)); if (S.ev.length > 60) S.ev.shift(); };

  function baru(seed) {
    return {
      v: 1, r: seed | 0, day: 1, fase: 'pagi', t: 0, kas: 150000, rep: 3, stok: { A4: 250, F4: 0 }, toner: 100,
      up: {}, opr: { on: false, tugas: 'mesin', cd: 0, ahli: 0 }, mesin: [{ cid: 0 }], cust: [], luar: 0, luarT: [], next: 1.5, nid: 1,
      cerita: [], hari: hariBaru(), kj: null, kjLalu: [], ramai: 1, arah: 0, borong: null, kucing: null, grup: null, tg: null, hias: 0, flag: {}, riwayat: [], santai: false, auto: false, cabang: false, ev: [],
      stat: { layan: 0, pergi: 0, urung: 0, rapi: 0, main: 0 }
    };
  }
  function hariBaru() { return { cetak: 0, jilid: 0, tip: 0, atk: 0, hadiah: 0, stok: 0, bahan: 0, sewa: 0, upah: 0, lain: 0, tangkap: 0, lolos: 0, sendiri: 0, jaga: 0, penuh: 0, tolak: 0, sisa: 0, layan: 0, rapi: 0, pergi: 0, urung: 0, buang: 0, lebih: 0, selesai: false }; }

  // Setelah pekan pertama, target mengikuti rata-rata tiga hari terakhir, dan lebih ringan bila kejadian paginya memangkas pengunjung.
  // Dikunci saat kios buka (S.tg), karena rencana besok sudah dibuat ketika layar tutup kas tampil.
  function target(S) {
    if (S.tg && S.tg.d === S.day) return S.tg.g;
    if (S.day <= D.TARGET.length) return D.TARGET[S.day - 1];
    const a = S.riwayat.filter(x => x.d < S.day).slice(-3), f = pagiIni(S, 'pesaing') && !pagiPilih(S) ? .75 : pagiIni(S, 'hujan') ? .88 : .97;
    const n = clamp(Math.round(a.reduce((x, y) => x + y.layan, 0) / Math.max(1, a.length) * f), 6, 40);
    return { t: 'Layani ' + n + ' pelanggan', k: 'layan', n, h: 30000 };
  }
  const lembar = (o) => (o.sisi === 2 ? Math.ceil(o.hal / 2) : o.hal) * o.rang;
  const muka = (o) => o.hal * o.rang;
  function harga(o) {
    let c;
    if (o.warna) c = muka(o) * D.HARGA.warna;
    else if (o.sisi === 2) c = lembar(o) * D.HARGA['bolak' + o.kertas];
    else c = muka(o) * D.HARGA['sisi' + o.kertas];
    const f = o.fin ? D.HARGA[o.fin] * o.rang : 0;
    const bulat = Math.ceil((c + f) / 500) * 500;
    return { cetak: bulat - f, fin: f, total: bulat };
  }

  /* ---------- kejadian harian ---------- */
  function undi(S, kumpulan) { // tidak mengulang dua kejadian terakhir dari kelompok yang sama
    const k = Object.keys(kumpulan), lalu = S.kjLalu.filter(x => k.includes(x)).slice(-2), x = pilih(S, k.filter(x => !lalu.includes(x)));
    S.kjLalu.push(x); if (S.kjLalu.length > 12) S.kjLalu.shift(); return x;
  }
  function rencana(S) { // rencana hari ini, atau hari berikutnya kalau kios sudah tutup. Aman dipanggil berulang.
    const day = S.day + (S.fase === 'tutup' ? 1 : 0); if (S.kj && S.kj.day === day) return S.kj;
    const kj = S.kj = { day, pagi: null, siang: null };
    if (day === 4 || day >= 6) kj.pagi = { k: undi(S, D.PAGI_ACAK), pilih: 0 };
    if (day === 3 || day >= 5) {
      const n = 160 + 40 * int(S, 0, 2); kj.siang = { k: undi(S, D.SIANG_ACAK), st: 'nanti', t: 50 + rnd(S) * 35, pilih: 0 };
      if (kj.siang.k === 'borongan') Object.assign(kj.siang, { n, u: n * 450 });
    }
    return kj;
  }
  const pagiIni = (S, k) => !!(S.kj && S.kj.day === S.day && S.kj.pagi && S.kj.pagi.k === k);
  const pagiPilih = S => S.kj.pagi.pilih;
  const siang = S => (S.kj && S.kj.day === S.day ? S.kj.siang : null);
  const padam = S => { const g = siang(S); return !!(g && g.sampai && S.t < g.sampai); };
  const terhalang = (S, m) => padam(S) || !!(S.kucing && S.kucing.sisa > 0 && m === S.mesin[0]);
  function jawab(S, p) { // jawaban pemain untuk kejutan siang
    const g = siang(S); if (!g || g.st !== 'tanya') return false;
    const x = D.SIANG_ACAK[g.k]; p = p ? 1 : 0; if (p && S.kas < x.h) return false;
    g.st = 'jalan'; g.pilih = p; if (p) { S.kas -= x.h; S.hari.lain += x.h; }
    if (g.k === 'lampu' && !p) g.sampai = S.t + 25;
    if (g.k === 'borongan' && p) S.borong = { sisa: g.n, total: g.n, u: g.u, b: g.b };
    if (g.k === 'kucing' && !p) S.kucing = { sisa: 6, lagi: 2, t: 0 };
    if (g.k === 'rombongan') { const [o, a] = pesananAcak(S, D.DOK.filter(d => d.dari <= Math.min(S.day, 3) && d.k !== 'undangan')); S.grup = { n: 5, t: S.t, jeda: p ? .7 : 18, tip: p, o, a }; }
    return true;
  }
  function usir(S) { if (!S.kucing || S.kucing.sisa <= 0) return false; if (--S.kucing.sisa === 0) S.kucing.t = S.t + 28; return true; }
  function cetakBorong(S, i) {
    const m = S.mesin[i]; if (!S.borong || S.borong.sisa <= 0 || !m || m.cid || terhalang(S, m) || S.t >= D.LAMA) return { err: 'st' };
    const n = Math.min(S.borong.b || 40, S.borong.sisa), o = { hal: n, rang: 1, sisi: 1, warna: 0 };
    if (S.stok.A4 < n) return { err: 'kertas', jenis: 'A4', kurang: n - S.stok.A4 };
    if (bukaToner(S) && S.toner < pakaiToner(o)) return { err: 'toner', kurang: pakaiToner(o) - S.toner };
    S.stok.A4 -= n; if (bukaToner(S)) S.toner = Math.max(0, S.toner - pakaiToner(o));
    m.cid = -1; m.n = n; m.prog = 0; S.borong.sisa -= n; return { ok: 1 };
  }

  /* Keramaian besok mengikuti hasil hari ini: naik kalau semua terlayani, turun kalau banyak yang pergi. */
  function sesuaikan(S) {
    const h = S.hari, hilang = h.pergi - h.tolak + h.urung * .5, n = h.layan + hilang, lama = S.ramai; if (S.t < D.LAMA || n < 5) { S.arah = 0; return; }
    const r = hilang / n, longgar = h.sisa / Math.max(1, h.layan);
    const d = r > .16 ? -.35 : r > .08 ? -.22 : r > .04 ? -.08 : r > .02 ? 0 : longgar > .65 ? .2 : longgar > .5 ? .12 : .05;
    S.ramai = clamp(S.ramai + d, .5, S.santai ? 1 : 3.2); S.arah = Math.sign(+(S.ramai - lama).toFixed(3));
  }

  function mulai(S) {
    S.fase = 'buka'; S.t = 0; S.cust = []; S.luar = 0; S.luarT = []; S.next = 1.5; S.hari = hariBaru(); S.ev = [];
    S.hari.stok = S.belanja || 0; S.belanja = 0; // belanja malam dibebankan ke hari pemakaiannya
    S.mesin = [{ cid: 0 }]; if (S.up.mesin2) S.mesin.push({ cid: 0 });
    S.cerita = (D.CERITA[S.day] || []).map((c, i) => ({ d: S.day, i, t: c.t }));
    S.opr.cd = 2; S.borong = S.kucing = S.grup = S.tg = null; rencana(S); S.tg = { d: S.day, g: target(S) };
    const g = S.kj.siang; // kios yang sudah besar mendapat borongan yang juga besar, dengan harga grosir
    if (g && g.k === 'borongan' && !g.b) { g.b = 40; if (S.up.mesin2 && S.up.cepat) { g.b = 80; g.n = Math.round(g.n * 2.4 / 80) * 80; g.u = g.n * 220; } }
    if (S.kj.pagi && S.kj.pagi.pilih) { const h = D.PAGI_ACAK[S.kj.pagi.k].h || 0; S.kas -= h; S.hari.lain += h; }
    if (S.opr.on) { S.hari.penuh = upahMesin(S); S.hari.upah = upah(S); S.kas -= S.hari.upah; }
  }

  function kalimat(S, c, alasan) {
    const b = [c.rang + ' rangkap'];
    if (c.kertas === 'F4') b.push('F4');
    if (c.sisi === 2) b.push('bolak-balik');
    if (c.warna) b.push('warna');
    if (c.fin) b.push({ staples: 'distaples', lakban: 'jilid lakban', laminating: 'dilaminating', hard: 'hard cover' }[c.fin]);
    const s = pilih(S, D.SAPA), d = c.dok.toLowerCase().replace('ktp', 'KTP');
    const inti = d + ' ' + b.join(', ');
    return (s + inti).replace(/^./, x => x.toUpperCase()) + '. ' + alasan.replace(/^./, x => x.toUpperCase()) + '.';
  }

  function rupaAcak(S) {
    return {
      rambut: pilih(S, ['pendek', 'panjang', 'hijab', 'ikal', 'kuncir', 'topi', 'hijab', 'pendek']), kulit: int(S, 1, 3),
      baju: pilih(S, ['#e5533d', '#1f6fd1', '#f2a516', '#2f9c95', '#7a4fb5', '#f06d9b', '#3d4a5c', '#fff4dc']),
      kain: pilih(S, ['#8fd3e8', '#f7c4d4', '#d8c7f0', '#f4e0a8', '#5b6fb0']), kaca: rnd(S) < .28 ? 1 : 0, tas: rnd(S) < .5 ? 1 : 0, jaket: rnd(S) < .25 ? 1 : 0
    };
  }

  const lengang = S => clamp((1.6 - S.ramai) / .6, 0, 1); // 1 di kios yang belum ramai, 0 di kios yang ramai karena pemainnya cepat
  function sabarDasar(S, buru) {
    let p = 78 * (1 + (S.up.kursi ? .15 : 0) + (S.up.kipas ? .2 : 0)) * (1 + (S.rep - 3) * .04);
    if (S.day <= 4) p *= [1.15, 1.2, 1.25, 1.1][S.day - 1]; // hari-hari yang mengenalkan mekanik baru
    if (pagiIni(S, 'hujan') && pagiPilih(S)) p *= 1.15;
    if (buru) p *= .72;
    if (!S.santai && S.ramai > 1) p /= 1 + (S.ramai - 1) * .35; // makin terkenal kiosnya, makin tinggi harapannya
    if (S.santai) p *= 1.6;
    return p;
  }

  function slotKosong(S) { for (let i of [1, 2, 0, 3]) if (!S.cust.some(c => c.slot === i)) return i; return -1; }

  function pesananAcak(S, dari) {
    let pool = dari || D.DOK.filter(d => d.dari <= S.day);
    const terbaru = pool.filter(d => d.dari === S.day);
    const d = terbaru.length && S.day > 1 && rnd(S) < .4 ? pilih(S, terbaru) : pilih(S, pool);
    const o = { dok: d.n, hal: int(S, d.hal[0], d.hal[1]), rang: int(S, d.rang[0], d.rang[1]), kertas: d.kertas || 'A4', sisi: 1, warna: d.warna ? 1 : 0, fin: null };
    if (S.day >= 3 && d.bolak && rnd(S) < d.bolak) o.sisi = 2;
    if (S.up.plang && rnd(S) < .35) o.rang += o.rang > 5 ? int(S, 2, 5) : 1; // plang menarik pesanan yang lebih besar
    if (d.fin) { const f = d.fin.filter(x => S.day >= { staples: 2, lakban: 3, laminating: 4, hard: 6 }[x]); if (f.length) o.fin = pilih(S, f); }
    return [o, pilih(S, d.alasan)];
  }

  function datang(S, cerita, grup) {
    const slot = slotKosong(S); if (slot < 0) return false;
    let c;
    if (cerita) {
      const x = D.CERITA[cerita.d][cerita.i], tk = D.TOKOH[x.siapa];
      c = { nama: tk.n, siapa: x.siapa, rupa: tk.rupa, dok: x.dok, hal: x.hal, rang: x.rang, kertas: x.kertas || 'A4', sisi: x.sisi || 1, warna: x.warna || 0, fin: x.fin || null, buru: x.buru || 0, sidang: x.sidang || 0, kata: x.kata };
      if (x.siapa === 'ratri' && S.day === 7) c.kata = S.flag.ratri === 'lulus' ? 'LULUS, Kak! Foto keluarganya empat, warna, dilaminating. Ini juga ada kue.' : 'Sidangku diundur minggu depan. Sementara cetak foto keluarga dulu, biar semangat.';
    } else {
      const [o, a] = grup ? [Object.assign({}, grup.o), grup.a] : pesananAcak(S);
      const rupa = rupaAcak(S), nm = D.NAMA[['hijab', 'panjang', 'kuncir'].includes(rupa.rambut) ? 'p' : 'l'];
      c = Object.assign(o, { nama: pilih(S, nm.filter(n => !S.cust.some(q => q.nama === n))), rupa, buru: !grup && S.day >= 3 && rnd(S) < .2 ? 1 : 0 }); if (grup) c.grup = grup.tip ? 1 : 0;
      c.kata = kalimat(S, c, c.buru ? pilih(S, ['Bisa cepat? Kelasnya sudah mulai', 'Ojeknya sudah nunggu', 'Lima menit lagi dikumpul']) : a);
      if (!grup && S.day >= 5 && rnd(S) < .16 && c.rang < 20) c.ralat = 4 + rnd(S) * 5;
    }
    c.id = S.nid++; c.slot = slot; c.st = 'baru'; c.max = c.sabar = sabarDasar(S, c.buru) + Math.max(0, c.hal * c.rang - 20) * .3 + (c.fin === 'hard' ? 10 : 0); // yang pesanannya tebal tahu harus menunggu lebih lama
    c.umur = 0; c.salah = 0; c.meleset = 0; c.tua = 0;
    S.cust.push(c); catat(S, 'datang', { id: c.id });
    return true;
  }

  const cari = (S, id) => S.cust.find(c => c.id === id);
  const bukaToner = S => S.day >= 4;
  const pakaiToner = (o) => muka(o) * (o.warna ? .2 : .066);

  /* Kirim pesanan ke mesin dengan setelan pemain. */
  function cetak(S, id, opt, oleh) {
    const c = cari(S, id); if (!c || c.st !== 'baru') return { err: 'st' };
    const o = { hal: c.hal, rang: clamp(opt.rang | 0, 1, 99), kertas: opt.kertas === 'F4' ? 'F4' : 'A4', sisi: opt.sisi === 2 ? 2 : 1, warna: opt.warna ? 1 : 0 };
    const n = lembar(o);
    if (S.stok[o.kertas] < n) return { err: 'kertas', jenis: o.kertas, kurang: n - S.stok[o.kertas] };
    if (bukaToner(S) && S.toner < pakaiToner(o)) return { err: 'toner', kurang: pakaiToner(o) - S.toner };
    S.stok[o.kertas] -= n; if (bukaToner(S)) S.toner = Math.max(0, S.toner - pakaiToner(o));
    c.opt = o; c.muka = muka(o); c.prog = 0; c.st = 'antre'; c.ralat = 0; c.pegang = 0; c.oleh = oleh || 0; c.tambah = 0; c.tua = S.nid++;
    c.salah = (o.rang !== c.rang || o.kertas !== c.kertas || o.sisi !== c.sisi || o.warna !== c.warna) ? 1 : 0;
    let p = S.day >= 2 && c.muka >= 8 ? (S.up.cepat ? .06 : .17) + (pagiIni(S, 'hujan') && !pagiPilih(S) ? .13 : 0) + (pagiIni(S, 'rewel') && !pagiPilih(S) ? .35 : 0) : 0;
    if (S.day >= 2 && !S.flag.macet && c.muka >= 8) { p = 1; S.flag.macet = 1; }
    c.macetDi = rnd(S) < p ? .25 + rnd(S) * .5 : 0;
    isiMesin(S); return { ok: 1 };
  }
  function isiMesin(S) {
    for (const m of S.mesin) if (!m.cid && !terhalang(S, m)) {
      const c = S.cust.filter(c => c.st === 'antre').sort((a, b) => a.tua - b.tua)[0];
      if (!c) return; m.cid = c.id; c.st = 'cetak'; catat(S, 'mesin', { id: c.id });
    }
  }
  const mesinnya = (S, id) => S.mesin.find(m => m.cid === id);

  function lepasMacet(S, id) { const c = cari(S, id); if (!c || c.st !== 'macet') return false; c.st = 'cetak'; c.macetDi = 0; catat(S, 'lepas', { id }); return true; }

  function lanjut(S, c) {
    if (c.oleh && !c.salah && yakin(S, 0)) { c.oleh = 0; S.hari.sendiri++; }
    if (c.oleh) { c.st = 'periksa'; c.cek = 'cetak'; catat(S, 'periksa', { id: c.id }); }
    else if (c.salah) { c.st = 'salah'; catat(S, 'salah', { id: c.id }); }
    else if (c.fin) c.st = 'finishing';
    else keBayar(S, c);
  }
  function ulang(S, id) { // cetak ulang karena salah setel
    const c = cari(S, id); if (!c || c.st !== 'salah') return false;
    S.hari.buang += lembar(c.opt); c.st = 'baru'; c.salah = 0; c.opt = null; c.meleset++; return true;
  }
  function diskon(S, id) {
    const c = cari(S, id); if (!c || c.st !== 'salah') return false;
    c.diskon = 1; c.salah = 0; if (c.fin) c.st = 'finishing'; else keBayar(S, c); return true;
  }
  /* Hasil kerja operator diperiksa pemain. terima = diserahkan apa adanya. */
  function periksa(S, id, terima) {
    const c = cari(S, id); if (!c || c.st !== 'periksa') return null;
    const jilid = c.cek === 'jilid', cacat = !!(jilid ? c.cacat : c.salah);
    if (terima && cacat) { c.diskon = 1; S.hari.lolos++; S.rep = clamp(S.rep - .25, 1, 5); }
    const lama = salahRate(S), tk = tingkat(S); if (!terima && cacat) { S.hari.tangkap++; S.opr.ahli++; }
    if (!terima && !cacat) { c.meleset++; c.sabar = Math.min(c.sabar, Math.max(1, c.sabar - c.max * .3)); S.rep = clamp(S.rep - .1, 1, 5); } // menolak yang sudah benar membuat pelanggan kesal
    c.cek = 0; c.oleh = 0;
    if (jilid) { c.cacat = 0; if (terima) keBayar(S, c); else {
      const b = D.BAHAN[c.fin] * c.rang; c.lunas = 1; // jilid cacat dibongkar dan bahannya dipakai lagi
      if (!cacat) { S.kas -= b; S.hari.bahan += b; }
      c.st = 'finishing'; c.hit = 0; if (S.opr.on && S.opr.tugas === 'jilid') c.ulang = 1; else c.sendiri = 1; } } // operator membetulkan jilidnya sendiri
    else if (terima) { c.salah = 0; if (c.fin) c.st = 'finishing'; else keBayar(S, c); }
    else { // jumlah yang kurang cukup ditambah, yang lebih cukup disisihkan. Selain itu dicetak ulang semua.
      const o = c.opt, perlu = c.rang, sama = o.kertas === c.kertas && o.sisi === c.sisi && o.warna === c.warna, kurang = sama ? perlu - o.rang : 0; c.salah = 0;
      if (kurang < 0) { S.hari.buang += lembar({ ...o, rang: -kurang }); c.opt = { ...o, rang: perlu }; if (c.fin) c.st = 'finishing'; else keBayar(S, c); }
      else { if (!kurang) S.hari.buang += lembar(o); c.st = 'baru'; c.rang = kurang || perlu; cetakPasti(S, c, c, 0); c.rang = perlu; c.opt.rang = perlu; c.tambah = kurang; }
    }
    catat(S, 'dicek', { cacat: cacat ? 1 : 0, terima: terima ? 1 : 0, nama: c.nama, teliti: salahRate(S) < lama || tingkat(S) > tk ? 1 : 0 }); return { cacat, terima: !!terima };
  }
  const salahRate = S => Math.max(.1, (S.opr.tugas === 'jilid' ? .2 : .3) - S.opr.ahli * .02); // operator belajar dari kesalahan yang kamu tangkap
  /* Makin banyak kesalahan yang tertangkap, makin banyak pesanan benar yang ia teruskan sendiri tanpa diperiksa. Upahnya ikut naik. */
  const tingkat = S => S.opr.ahli >= 9 ? 2 : S.opr.ahli >= 3 ? 1 : 0;
  const yakin = (S, jilid) => rnd(S) < (jilid ? .7 : .3) + tingkat(S) * .1; // jilid lebih mudah dinilai sendiri daripada setelan mesin
  const upahMesin = S => D.UPAH + tingkat(S) * 5000, upah = S => upahMesin(S) / (S.opr.tugas === 'jilid' ? 2 : 1); // menjilid lebih ringan. Sekali menjaga mesin di hari itu, upahnya penuh
  function setelanOperator(S, c) {
    const o = { hal: c.hal, rang: c.rang, kertas: c.kertas, sisi: c.sisi, warna: c.warna }; if (rnd(S) >= salahRate(S)) return o;
    const b = ['rang', 'rang', 'kertas']; if (c.hal > 1) b.push('sisi'); if (S.day >= 5 && !c.warna && c.hal * c.rang <= 40) b.push('warna'); if (c.warna) b.push('warna');
    const k = pilih(S, b);
    if (k === 'rang') o.rang = c.rang > 1 && rnd(S) < .5 ? c.rang - 1 : c.rang + 1;
    if (k === 'kertas') o.kertas = c.kertas === 'A4' ? 'F4' : 'A4';
    if (k === 'sisi') o.sisi = c.sisi === 2 ? 1 : 2;
    if (k === 'warna') o.warna = c.warna ? 0 : 1;
    return o;
  }
  // Tidak boleh mandek karena stok habis: kekurangannya dibeli di toko sebelah.
  function cetakPasti(S, c, o, oleh) {
    let r = cetak(S, c.id, o, oleh), n = 0;
    while (r.err && r.err !== 'st' && n++ < 20) { const jenis = r.err === 'toner' ? 'toner' : r.jenis; beli(S, jenis, 1, true); catat(S, 'stok', { jenis, darurat: 1 }); r = cetak(S, c.id, o, oleh); }
    return r;
  }

  function selesaiJilid(S, id, meleset) {
    const c = cari(S, id); if (!c || c.st !== 'finishing') return false;
    c.meleset += meleset | 0; const b = c.lunas ? 0 : D.BAHAN[c.fin] * c.rang; S.kas -= b; S.hari.bahan += b; keBayar(S, c); return true;
  }
  function keBayar(S, c) {
    const h = harga(c); c.total = c.diskon ? Math.ceil(h.total / 2 / 500) * 500 : h.total;
    if (pagiIni(S, 'pesaing') && pagiPilih(S)) c.total = Math.ceil(c.total * .85 / 500) * 500;
    c.tawar = pagiIni(S, 'tawar') && !c.diskon && c.total >= 4000 && rnd(S) < .45 ? Math.ceil(c.total * .7 / 500) * 500 : 0;
    c.atk = 0; if (S.up.etalase && rnd(S) < .45) { c.atk = pilih(S, [2000, 3000, 3500, 5000]); c.total += c.atk; if (c.tawar) c.tawar += c.atk; }
    c.st = 'bayar'; c.qr = S.up.qr && rnd(S) < .4 ? 1 : 0; uangnya(S, c);
  }
  function uangnya(S, c) {
    if (c.qr) { c.bayar = c.total; return; }
    const op = [5000, 10000, 20000, 50000, 100000].map(x => Math.ceil(c.total / x) * x).filter((x, i, a) => a.indexOf(x) === i && x - c.total < 60000);
    c.bayar = rnd(S) < .12 ? c.total : pilih(S, op.slice(0, 3));
  }
  /* Menjawab tawaran. Yang masih tenang tetap bayar penuh saat ditolak, yang gelisah pergi. */
  function tawar(S, id, ya) {
    const c = cari(S, id); if (!c || c.st !== 'bayar' || !c.tawar) return null;
    if (ya) { c.total = c.tawar; c.tawar = 0; uangnya(S, c); S.rep = clamp(S.rep + .04, 1, 5); return { ok: 1 }; }
    c.tawar = 0; if (tenang(c)) return { ok: 1, penuh: 1 };
    pergi(S, c, 1); return { pergi: 1 };
  }
  const tenang = c => c.sabar / c.max > .55; // sama dengan batas wajah tersenyum di tampilan
  /* kembali = jumlah uang yang diberikan pemain. */
  function bayar(S, id, kembali) {
    const c = cari(S, id); if (!c || c.st !== 'bayar' || c.tawar) return { err: 'st' };
    const harus = c.bayar - c.total;
    if (kembali < harus) { c.sabar = Math.min(c.sabar, Math.max(1, c.sabar - 5)); c.meleset++; catat(S, 'kurang', { id, n: harus - kembali }); return { err: 'kurang', n: harus - kembali }; }
    const lebih = kembali - harus, sisa = c.sabar / c.max, rapi = !c.meleset && !c.diskon && !lebih && sisa > .3;
    const h = harga(c), jual = c.total - c.atk;
    const porsiFin = h.total ? Math.round(jual * h.fin / h.total) : 0;
    let tip = 0;
    if (rapi) tip = (c.buru ? Math.round(jual * .3 / 500) * 500 : sisa > .6 ? 1000 : 0) * (S.up.cat ? 2 : 1) + (c.grup ? 3000 : 0) + (c.sempurna ? 500 : 0);
    S.kas += c.total - lebih + tip;
    S.hari.cetak += jual - porsiFin; S.hari.jilid += porsiFin; S.hari.atk += c.atk; S.hari.tip += tip; S.hari.lebih += lebih;
    S.hari.sisa += Math.max(0, sisa); S.hari.layan++; S.stat.layan++; if (rapi) { S.hari.rapi++; S.stat.rapi++; }
    S.rep = clamp(S.rep + (rapi ? .06 : c.diskon ? -.08 : .02), 1, 5);
    if (c.sidang) S.flag.ratri = 'lulus';
    cekTarget(S);
    catat(S, 'lunas', { id, n: c.total - lebih, tip, rapi, lebih, slot: c.slot }); buang(S, id); return { ok: 1, rapi, tip, lebih };
  }
  function cekTarget(S) {
    const g = target(S); if (S.hari.selesai || S.hari[g.k] < g.n) return;
    S.hari.selesai = true; S.kas += g.h; S.hari.hadiah += g.h; catat(S, 'target', { n: g.h });
  }
  function buang(S, id) { S.cust = S.cust.filter(c => c.id !== id); const m = mesinnya(S, id); if (m) m.cid = 0; isiMesin(S); }

  function pergi(S, c, tolak) { // tolak = batal karena tawarannya ditolak, bukan karena kehabisan sabar
    if (c.opt) S.hari.buang += lembar(c.opt);
    if (c.sidang) S.flag.ratri = 'undur';
    S.hari.pergi++; S.hari.tolak += tolak ? 1 : 0; S.stat.pergi++; S.rep = clamp(S.rep - .22, 1, 5); catat(S, 'pergi', { id: c.id, nama: c.nama, slot: c.slot, tolak: tolak ? 1 : 0 }); buang(S, c.id);
  }

  function beli(S, k, n, darurat) {
    const x = D.STOK[k]; if (!x) return false;
    if (k === 'toner' && S.toner >= 200) return false;
    const h = Math.round(x.h * n * (darurat ? 1.3 : 1));
    if (!darurat && S.kas < h) return false; // saat darurat boleh minus supaya permainan tidak pernah buntu
    S.kas -= h; if (S.fase === 'buka') S.hari.stok += h; else S.belanja = (S.belanja || 0) + h;
    if (k === 'toner') S.toner = Math.min(200, S.toner + x.isi * n); else S.stok[k] += x.isi * n;
    return true;
  }
  function naik(S, k) {
    const u = D.NAIK.find(u => u.k === k); if (!u || S.up[k] || S.kas < u.h || (u.dari || 1) > S.day + (S.fase === 'tutup' ? 1 : 0)) return false;
    S.kas -= u.h; S.up[k] = S.day; return true;
  }
  function beliCabang(S) { if (S.cabang || S.kas < D.CABANG) return false; S.kas -= D.CABANG; S.cabang = S.day; return true; }
  /* Tujuan menabung setelah kios sebelah terbeli. Hanya hiasan, tidak mengubah aturan. */
  function hiasi(S) { const x = S.cabang && D.HIASAN[S.hias || 0]; if (!x || S.kas < x.h) return false; S.kas -= x.h; S.hias = (S.hias || 0) + 1; return true; }

  const dipegang = (S, c) => c.pegang && S.t - c.pegang < 6; // pemain baru saja menyentuh pesanan ini
  function operator(S, dt) {
    if (!S.opr.on) return; S.opr.cd -= dt; if (S.opr.cd > 0) return;
    if (S.opr.tugas === 'mesin') {
      if (!S.hari.jaga) { S.hari.jaga = 1; const k = Math.max(0, S.hari.penuh - S.hari.upah); S.kas -= k; S.hari.upah += k; } // dipindah dari menjilid: upahnya digenapkan
      if (S.borong && S.borong.sisa > 0 && S.mesin.length < 2 && S.t < D.LAMA && (S.borong.diam = S.mesin[0].cid ? 0 : (S.borong.diam || 0) + dt) < 8) return; // satu-satunya mesin disisakan untuk borongan, kecuali dibiarkan kosong 8 detik
      const c = S.cust.filter(c => c.st === 'baru' && c.umur > 3 && !dipegang(S, c)).sort((a, b) => a.sabar - b.sabar)[0];
      if (c) {
        const r = cetakPasti(S, c, setelanOperator(S, c), 'opr');
        if (r.ok) catat(S, 'opr', { id: c.id }); S.opr.cd = r.ok ? 5 : 2; }
    } else {
      const c = S.cust.filter(c => c.st === 'finishing' && !c.sendiri && !dipegang(S, c)).sort((a, b) => a.sabar - b.sabar)[0];
      if (c) { const b = c.lunas ? 0 : D.BAHAN[c.fin] * c.rang; S.kas -= b; S.hari.bahan += b; c.cacat = !c.ulang && rnd(S) < salahRate(S) ? 1 : 0; catat(S, 'opr', { id: c.id }); if (c.ulang || (!c.cacat && yakin(S, 1))) { S.hari.sendiri += c.ulang ? 0 : 1; keBayar(S, c); } else { c.st = 'periksa'; c.cek = 'jilid'; catat(S, 'periksa', { id: c.id }); } S.opr.cd = 3; }
    }
  }

  /* dt dalam detik permainan. Dipanggil dengan langkah kecil. */
  function tick(S, dt) {
    if (S.fase !== 'buka') return;
    const g = siang(S); if (g && g.st === 'tanya') return; // menunggu keputusan pemain
    S.t += dt; S.stat.main += dt;
    if (g && g.st === 'nanti' && S.t >= g.t) { g.st = 'tanya'; catat(S, 'kejadian'); return; }
    const buka = S.t < D.LAMA;
    if (S.kucing && !S.kucing.sisa && S.kucing.lagi && buka && S.t >= S.kucing.t) { S.kucing.sisa = 6; S.kucing.lagi--; catat(S, 'kucing'); }
    if (buka) {
      const x = S.cerita[0]; if (x && S.t >= x.t && datang(S, x)) S.cerita.shift();
      S.next -= dt * (S.grup && S.grup.n ? 1 - .6 * lengang(S) : 1); // satu kelas memenuhi kios, pengunjung lain menunggu dulu
      if (!S.cust.length) S.next = Math.min(S.next, 3); // kios tidak dibiarkan kosong lama
      if (S.next <= 0) {
        if (!datang(S)) { // tempat penuh: menunggu di luar, dan kalau di luar juga penuh, urung masuk
          if (S.luar < 3 || S.santai) { if (S.luar >= 3) S.luarT.shift(), S.luar--; S.luar++; S.luarT.push(S.t); } else { S.hari.urung++; S.stat.urung++; S.rep = clamp(S.rep - .05, 1, 5); catat(S, 'urung'); }
        }
        const f = 1 + (S.rep - 3) * .13 + (S.up.plang ? .18 : 0) + Math.min(S.day - 1, 4) * .06;
        const cuaca = pagiIni(S, 'hujan') ? (S.t < 68 ? .6 : S.t < 130 ? 1.4 : 1) : pagiIni(S, 'pesaing') ? (pagiPilih(S) ? 1.15 : .75) : 1;
        S.next = (S.day === 1 ? 18 : 17) / f / S.ramai / cuaca / ({ 2: .85, 3: .65, 4: .75, 5: .85, 6: .7, 7: .85 }[S.day] || 1) * (.7 + rnd(S) * .6) * (1 + S.luar * 2 / 3 * lengang(S)); // antrean sampai ke luar menahan pengunjung baru, kecuali kios sudah ramai karena pemainnya cepat
      }
      if (S.grup && S.grup.n && S.t >= S.grup.t && datang(S, null, S.grup)) { S.grup.n--; S.grup.t = S.t + S.grup.jeda; }
      if (S.luar && slotKosong(S) >= 0 && datang(S)) { // yang sudah lama menunggu di luar masuk dengan kesabaran yang sudah berkurang
        S.luar--; const c = S.cust[S.cust.length - 1], w = S.t - (S.luarT.length ? S.luarT.shift() : S.t); if (!S.santai) c.sabar = Math.max(c.max * .55, c.max - w * .5);
      }
    } else { S.luar = 0; S.luarT = []; }
    const laju = LAJU * (S.up.cepat ? 1.6 : 1) * (pagiIni(S, 'rewel') && !pagiPilih(S) ? .8 : 1);
    for (const m of S.mesin) {
      if (terhalang(S, m)) continue;
      if (m.cid === -1) {
        m.prog += dt * laju * 1.5 / m.n; if (m.prog < 1) continue; m.cid = 0;
        if (S.borong && !S.borong.sisa && !S.mesin.some(x => x.cid === -1)) { S.kas += S.borong.u; S.hari.cetak += S.borong.u; S.rep = clamp(S.rep + .2, 1, 5); catat(S, 'borong', { n: S.borong.u }); S.borong = null; } else catat(S, 'jadi', {});
        continue;
      }
      const c = m.cid && cari(S, m.cid); if (!c || c.st !== 'cetak') continue;
      c.prog += dt * laju * (c.opt.warna ? .45 : 1) / c.muka;
      if (c.macetDi && c.prog >= c.macetDi) { c.st = 'macet'; catat(S, 'macet', { id: c.id }); }
      else if (c.prog >= 1) { m.cid = 0; if (!c.salah || c.oleh) catat(S, 'jadi', { id: c.id }); lanjut(S, c); }
    }
    isiMesin(S);
    for (const c of S.cust.slice()) {
      c.umur += dt;
      if (c.ralat && c.st === 'baru') { c.ralat -= dt; if (c.ralat <= 0) { c.ralat = 0; c.lama = c.rang; c.rang += int(S, 1, 3); c.kata = 'Eh, maaf Kak. Jadinya ' + c.rang + ' rangkap, bukan ' + c.lama + '.'; catat(S, 'ralat', { id: c.id }); } }
      c.sabar -= dt * (c.st === 'cetak' || c.st === 'antre' ? .45 : c.st === 'bayar' ? .5 : 1) * (padam(S) ? .6 : 1);
      if (c.sabar <= 0) pergi(S, c);
    }
    operator(S, dt);
    if (S.auto) for (const k of ['A4', 'F4']) if ((k === 'A4' || S.day >= 2) && S.stok[k] < (k === 'A4' && S.borong && S.borong.b > 60 ? S.borong.b : 60) && S.kas >= D.STOK[k].h) { beli(S, k, 1); catat(S, 'stok', { jenis: k }); }
    if (!buka && !S.cust.length && !S.mesin.some(m => m.cid === -1)) tutup(S);
  }

  function tutup(S) {
    if (S.fase !== 'buka') return false;
    // Tutup lebih awal boleh. Pelanggan yang masih di dalam pulang tanpa menurunkan nama baik.
    for (const c of S.cust) { if (c.opt) S.hari.buang += lembar(c.opt); if (c.sidang) S.flag.ratri = 'undur'; }
    if (S.cerita.some(x => D.CERITA[x.d][x.i].sidang)) S.flag.ratri = 'undur';
    if (S.borong) { S.rep = clamp(S.rep - .3, 1, 5); S.hari.gagalBorong = 1; S.hari.buang += S.borong.total - S.borong.sisa; }
    S.cust = []; S.mesin.forEach(m => m.cid = 0); S.luar = 0; S.borong = S.kucing = S.grup = null; sesuaikan(S);
    S.kas -= D.SEWA; S.hari.sewa = D.SEWA; S.fase = 'tutup';
    S.riwayat.push({ d: S.day, laba: laba(S), layan: S.hari.layan, pergi: S.hari.pergi }); if (S.riwayat.length > 30) S.riwayat.shift();
    catat(S, 'tutup'); return true;
  }
  const masuk = h => h.cetak + h.jilid + h.tip + h.atk + h.hadiah;
  const keluar = h => h.stok + h.bahan + h.sewa + h.upah + h.lebih + (h.lain || 0);
  const laba = S => masuk(S.hari) - keluar(S.hari);
  function besok(S) { if (S.fase !== 'tutup') return false; S.day++; S.fase = 'pagi'; S.t = 0; return true; }

  return { baru, mulai, tick, cetak, lepasMacet, ulang, diskon, selesaiJilid, bayar, beli, naik, beliCabang, hiasi, tutup, besok, harga, lembar, muka, target, masuk, keluar, laba, cari, bukaToner, pakaiToner, SLOT, rencana, siang, padam, terhalang, pagiIni, jawab, usir, cetakBorong, periksa, tawar, tenang, salahRate, tingkat, upah };
});
