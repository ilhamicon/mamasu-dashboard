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
      up: {}, opr: { on: false, tugas: 'mesin', cd: 0 }, mesin: [{ cid: 0 }], cust: [], luar: 0, next: 1.5, nid: 1,
      cerita: [], hari: hariBaru(), flag: {}, riwayat: [], santai: false, auto: false, cabang: false, ev: [],
      stat: { layan: 0, pergi: 0, rapi: 0, main: 0 }
    };
  }
  function hariBaru() { return { cetak: 0, jilid: 0, tip: 0, atk: 0, hadiah: 0, stok: 0, bahan: 0, sewa: 0, upah: 0, layan: 0, rapi: 0, pergi: 0, buang: 0, lebih: 0, selesai: false }; }

  // Setelah pekan pertama, target mengikuti kecepatan pemain sendiri: sedikit di atas rata-rata tiga hari terakhir.
  function target(S) {
    if (S.day <= D.TARGET.length) return D.TARGET[S.day - 1];
    const a = S.riwayat.filter(x => x.d < S.day).slice(-3), n = clamp(Math.round(a.reduce((x, y) => x + y.layan, 0) / Math.max(1, a.length)) + 1, 8, 40);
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

  function mulai(S) {
    S.fase = 'buka'; S.t = 0; S.cust = []; S.luar = 0; S.next = 1.5; S.hari = hariBaru(); S.ev = [];
    S.hari.stok = S.belanja || 0; S.belanja = 0; // belanja malam dibebankan ke hari pemakaiannya
    S.mesin = [{ cid: 0 }]; if (S.up.mesin2) S.mesin.push({ cid: 0 });
    S.cerita = (D.CERITA[S.day] || []).map((c, i) => ({ d: S.day, i, t: c.t }));
    S.opr.cd = 2;
    if (S.opr.on) { S.kas -= D.UPAH; S.hari.upah = D.UPAH; }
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

  function sabarDasar(S, buru) {
    let p = 78 * (1 + (S.up.kursi ? .15 : 0) + (S.up.kipas ? .2 : 0)) * (1 + (S.rep - 3) * .04);
    if (S.day <= 4) p *= [1.15, 1.2, 1.25, 1.1][S.day - 1]; // hari-hari yang mengenalkan mekanik baru
    if (buru) p *= .72;
    if (S.santai) p *= 1.6;
    return p;
  }

  function slotKosong(S) { for (let i of [1, 2, 0, 3]) if (!S.cust.some(c => c.slot === i)) return i; return -1; }

  function pesananAcak(S) {
    let pool = D.DOK.filter(d => d.dari <= S.day);
    const terbaru = pool.filter(d => d.dari === S.day);
    const d = terbaru.length && S.day > 1 && rnd(S) < .4 ? pilih(S, terbaru) : pilih(S, pool);
    const o = { dok: d.n, hal: int(S, d.hal[0], d.hal[1]), rang: int(S, d.rang[0], d.rang[1]), kertas: d.kertas || 'A4', sisi: 1, warna: d.warna ? 1 : 0, fin: null };
    if (S.day >= 3 && d.bolak && rnd(S) < d.bolak) o.sisi = 2;
    if (d.fin) { const f = d.fin.filter(x => S.day >= { staples: 2, lakban: 3, laminating: 4, hard: 6 }[x]); if (f.length) o.fin = pilih(S, f); }
    return [o, pilih(S, d.alasan)];
  }

  function datang(S, cerita) {
    const slot = slotKosong(S); if (slot < 0) return false;
    let c;
    if (cerita) {
      const x = D.CERITA[cerita.d][cerita.i], tk = D.TOKOH[x.siapa];
      c = { nama: tk.n, siapa: x.siapa, rupa: tk.rupa, dok: x.dok, hal: x.hal, rang: x.rang, kertas: x.kertas || 'A4', sisi: x.sisi || 1, warna: x.warna || 0, fin: x.fin || null, buru: x.buru || 0, sidang: x.sidang || 0, kata: x.kata };
      if (x.siapa === 'ratri' && S.day === 7) c.kata = S.flag.ratri === 'lulus' ? 'LULUS, Kak! Foto keluarganya empat, warna, dilaminating. Ini juga ada kue.' : 'Sidangku diundur minggu depan. Sementara cetak foto keluarga dulu, biar semangat.';
    } else {
      const [o, a] = pesananAcak(S);
      const rupa = rupaAcak(S), nm = D.NAMA[['hijab', 'panjang', 'kuncir'].includes(rupa.rambut) ? 'p' : 'l'];
      c = Object.assign(o, { nama: pilih(S, nm.filter(n => !S.cust.some(q => q.nama === n))), rupa, buru: S.day >= 3 && rnd(S) < .2 ? 1 : 0 });
      c.kata = kalimat(S, c, c.buru ? pilih(S, ['Bisa cepat? Kelasnya sudah mulai', 'Ojeknya sudah nunggu', 'Lima menit lagi dikumpul']) : a);
      if (S.day >= 5 && rnd(S) < .16 && c.rang < 20) c.ralat = 4 + rnd(S) * 5;
    }
    c.id = S.nid++; c.slot = slot; c.st = 'baru'; c.max = c.sabar = sabarDasar(S, c.buru); c.umur = 0; c.salah = 0; c.meleset = 0; c.tua = 0;
    S.cust.push(c); catat(S, 'datang', { id: c.id });
    return true;
  }

  const cari = (S, id) => S.cust.find(c => c.id === id);
  const bukaToner = S => S.day >= 4;
  const pakaiToner = (o) => muka(o) * (o.warna ? .2 : .066);

  /* Kirim pesanan ke mesin dengan setelan pemain. */
  function cetak(S, id, opt) {
    const c = cari(S, id); if (!c || c.st !== 'baru') return { err: 'st' };
    const o = { hal: c.hal, rang: clamp(opt.rang | 0, 1, 99), kertas: opt.kertas === 'F4' ? 'F4' : 'A4', sisi: opt.sisi === 2 ? 2 : 1, warna: opt.warna ? 1 : 0 };
    const n = lembar(o);
    if (S.stok[o.kertas] < n) return { err: 'kertas', jenis: o.kertas, kurang: n - S.stok[o.kertas] };
    if (bukaToner(S) && S.toner < pakaiToner(o)) return { err: 'toner', kurang: pakaiToner(o) - S.toner };
    S.stok[o.kertas] -= n; if (bukaToner(S)) S.toner = Math.max(0, S.toner - pakaiToner(o));
    c.opt = o; c.muka = muka(o); c.prog = 0; c.st = 'antre'; c.ralat = 0; c.pegang = 0; c.tua = S.nid++;
    c.salah = (o.rang !== c.rang || o.kertas !== c.kertas || o.sisi !== c.sisi || o.warna !== c.warna) ? 1 : 0;
    let p = S.day >= 2 && c.muka >= 8 ? (S.up.cepat ? .06 : .17) : 0;
    if (S.day >= 2 && !S.flag.macet && c.muka >= 8) { p = 1; S.flag.macet = 1; }
    c.macetDi = rnd(S) < p ? .25 + rnd(S) * .5 : 0;
    isiMesin(S); return { ok: 1 };
  }
  function isiMesin(S) {
    for (const m of S.mesin) if (!m.cid) {
      const c = S.cust.filter(c => c.st === 'antre').sort((a, b) => a.tua - b.tua)[0];
      if (!c) return; m.cid = c.id; c.st = 'cetak'; catat(S, 'mesin', { id: c.id });
    }
  }
  const mesinnya = (S, id) => S.mesin.find(m => m.cid === id);

  function lepasMacet(S, id) { const c = cari(S, id); if (!c || c.st !== 'macet') return false; c.st = 'cetak'; c.macetDi = 0; catat(S, 'lepas', { id }); return true; }

  function lanjut(S, c) {
    if (c.salah) { c.st = 'salah'; catat(S, 'salah', { id: c.id }); }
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
  function selesaiJilid(S, id, meleset) {
    const c = cari(S, id); if (!c || c.st !== 'finishing') return false;
    c.meleset += meleset | 0; const b = D.BAHAN[c.fin] * c.rang; S.kas -= b; S.hari.bahan += b; keBayar(S, c); return true;
  }
  function keBayar(S, c) {
    const h = harga(c); c.total = c.diskon ? Math.ceil(h.total / 2 / 500) * 500 : h.total;
    c.atk = 0; if (S.up.etalase && rnd(S) < .45) { c.atk = pilih(S, [2000, 3000, 3500, 5000]); c.total += c.atk; }
    c.st = 'bayar';
    c.qr = S.up.qr && rnd(S) < .6 ? 1 : 0;
    if (c.qr) { c.bayar = c.total; return; }
    const op = [5000, 10000, 20000, 50000, 100000].map(x => Math.ceil(c.total / x) * x).filter((x, i, a) => a.indexOf(x) === i && x - c.total < 60000);
    c.bayar = rnd(S) < .12 ? c.total : pilih(S, op.slice(0, 3));
  }
  /* kembali = jumlah uang yang diberikan pemain. */
  function bayar(S, id, kembali) {
    const c = cari(S, id); if (!c || c.st !== 'bayar') return { err: 'st' };
    const harus = c.bayar - c.total;
    if (kembali < harus) { c.sabar = Math.min(c.sabar, Math.max(1, c.sabar - 5)); c.meleset++; catat(S, 'kurang', { id, n: harus - kembali }); return { err: 'kurang', n: harus - kembali }; }
    const lebih = kembali - harus, sisa = c.sabar / c.max, rapi = !c.meleset && !c.diskon && sisa > .3;
    const h = harga(c), jual = c.total - c.atk;
    const porsiFin = h.total ? Math.round(jual * h.fin / h.total) : 0;
    let tip = 0;
    if (rapi) tip = (c.buru ? Math.round(jual * .3 / 500) * 500 : sisa > .6 ? 1000 : 0) * (S.up.cat ? 2 : 1);
    S.kas += c.total - lebih + tip;
    S.hari.cetak += jual - porsiFin; S.hari.jilid += porsiFin; S.hari.atk += c.atk; S.hari.tip += tip; S.hari.lebih += lebih;
    S.hari.layan++; S.stat.layan++; if (rapi) { S.hari.rapi++; S.stat.rapi++; }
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

  function pergi(S, c) {
    if (c.opt) S.hari.buang += lembar(c.opt);
    if (c.sidang) S.flag.ratri = 'undur';
    S.hari.pergi++; S.stat.pergi++; S.rep = clamp(S.rep - .22, 1, 5); catat(S, 'pergi', { id: c.id, nama: c.nama, slot: c.slot }); buang(S, c.id);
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

  const dipegang = (S, c) => c.pegang && S.t - c.pegang < 6; // pemain baru saja menyentuh pesanan ini
  function operator(S, dt) {
    if (!S.opr.on) return; S.opr.cd -= dt; if (S.opr.cd > 0) return;
    if (S.opr.tugas === 'mesin') {
      const m = S.cust.find(c => c.st === 'macet'); if (m) { lepasMacet(S, m.id); S.opr.cd = 3; catat(S, 'opr', { id: m.id }); return; }
      const c = S.cust.filter(c => c.st === 'baru' && c.umur > 3 && !dipegang(S, c)).sort((a, b) => a.sabar - b.sabar)[0];
      if (c) {
        let r = cetak(S, c.id, c), n = 0;
        // Operator tidak boleh diam karena stok habis: ia membeli di toko sebelah.
        while (r.err && r.err !== 'st' && n++ < 20) { const jenis = r.err === 'toner' ? 'toner' : r.jenis; beli(S, jenis, 1, true); catat(S, 'stok', { jenis, darurat: 1 }); r = cetak(S, c.id, c); }
        if (r.ok) catat(S, 'opr', { id: c.id }); S.opr.cd = r.ok ? 5 : 2; }
    } else {
      const c = S.cust.filter(c => c.st === 'finishing' && !dipegang(S, c)).sort((a, b) => a.sabar - b.sabar)[0];
      if (c) { selesaiJilid(S, c.id, 0); catat(S, 'opr', { id: c.id }); S.opr.cd = 5; }
    }
  }

  /* dt dalam detik permainan. Dipanggil dengan langkah kecil. */
  function tick(S, dt) {
    if (S.fase !== 'buka') return;
    S.t += dt; S.stat.main += dt;
    const buka = S.t < D.LAMA;
    if (buka) {
      const x = S.cerita[0]; if (x && S.t >= x.t && datang(S, x)) S.cerita.shift();
      S.next -= dt; if (!S.cust.length) S.next = Math.min(S.next, 3); // kios tidak dibiarkan kosong lama
      if (S.next <= 0) {
        if (!datang(S)) S.luar = Math.min(3, S.luar + 1);
        const f = 1 + (S.rep - 3) * .13 + (S.up.plang ? .18 : 0) + Math.min(S.day - 1, 11) * .075 + clamp(S.day - 4, 0, 10) * .15;
        S.next = (S.day === 1 ? 18 : 17) / f * (.7 + rnd(S) * .6);
      }
      if (S.luar && slotKosong(S) >= 0 && datang(S)) S.luar--;
    } else S.luar = 0;
    for (const m of S.mesin) {
      const c = m.cid && cari(S, m.cid); if (!c || c.st !== 'cetak') continue;
      c.prog += dt * LAJU * (S.up.cepat ? 1.6 : 1) * (c.opt.warna ? .45 : 1) / c.muka;
      if (c.macetDi && c.prog >= c.macetDi) { c.st = 'macet'; catat(S, 'macet', { id: c.id }); }
      else if (c.prog >= 1) { m.cid = 0; catat(S, 'jadi', { id: c.id }); lanjut(S, c); }
    }
    isiMesin(S);
    for (const c of S.cust.slice()) {
      c.umur += dt;
      if (c.ralat && c.st === 'baru') { c.ralat -= dt; if (c.ralat <= 0) { c.ralat = 0; c.lama = c.rang; c.rang += int(S, 1, 3); c.kata = 'Eh, maaf Kak. Jadinya ' + c.rang + ' rangkap, bukan ' + c.lama + '.'; catat(S, 'ralat', { id: c.id }); } }
      c.sabar -= dt * (c.st === 'cetak' || c.st === 'antre' ? .45 : 1);
      if (c.sabar <= 0) pergi(S, c);
    }
    operator(S, dt);
    if (S.auto) for (const k of ['A4', 'F4']) if ((k === 'A4' || S.day >= 2) && S.stok[k] < 60 && S.kas >= D.STOK[k].h) { beli(S, k, 1); catat(S, 'stok', { jenis: k }); }
    if (!buka && !S.cust.length) tutup(S);
  }

  function tutup(S) {
    if (S.fase !== 'buka') return false;
    // Tutup lebih awal boleh. Pelanggan yang masih di dalam pulang tanpa menurunkan nama baik.
    for (const c of S.cust) { if (c.opt) S.hari.buang += lembar(c.opt); if (c.sidang) S.flag.ratri = 'undur'; }
    if (S.cerita.some(x => D.CERITA[x.d][x.i].sidang)) S.flag.ratri = 'undur';
    S.cust = []; S.mesin.forEach(m => m.cid = 0); S.luar = 0;
    S.kas -= D.SEWA; S.hari.sewa = D.SEWA; S.fase = 'tutup';
    S.riwayat.push({ d: S.day, laba: laba(S), layan: S.hari.layan, pergi: S.hari.pergi }); if (S.riwayat.length > 30) S.riwayat.shift();
    catat(S, 'tutup'); return true;
  }
  const masuk = h => h.cetak + h.jilid + h.tip + h.atk + h.hadiah;
  const keluar = h => h.stok + h.bahan + h.sewa + h.upah + h.lebih;
  const laba = S => masuk(S.hari) - keluar(S.hari);
  function besok(S) { if (S.fase !== 'tutup') return false; S.day++; S.fase = 'pagi'; S.t = 0; return true; }

  return { baru, mulai, tick, cetak, lepasMacet, ulang, diskon, selesaiJilid, bayar, beli, naik, beliCabang, tutup, besok, harga, lembar, muka, target, masuk, keluar, laba, cari, bukaToner, pakaiToner, SLOT };
});
