// Bot dengan kecepatan tangan manusia, dipakai untuk menakar ekonomi dan mencari jalan buntu.
const D = require('../www/js/data.js'), S_ = require('../www/js/sim.js');
const JENIS = { santai: { f: 1.7, salah: .12 }, biasa: { f: 1, salah: .06 }, cekatan: { f: .65, salah: .02 } };
const URUT = ['qr', 'cepat', 'plang', 'etalase', 'mesin2', 'kipas', 'cat', 'kursi'];
function main(seed, jenis, hari, opsi = {}) {
  const J = JENIS[jenis]; let q = seed * 7919 + 1; const acak = () => (q = (q * 48271) % 2147483647) / 2147483647;
  const S = S_.baru(seed); S.santai = !!opsi.santai; const log = [];
  while (S.day <= hari) {
    const kasAwal = S.kas + (S.belanja || 0); if (S.fase === 'pagi') { const g = S_.rencana(S).pagi; if (g && D.PAGI_ACAK[g.k].pilih && S.kas > 60000 && acak() < .5) g.pilih = 1; S_.mulai(S); }
    let diam = 0, sibuk = 0, aksi = null, langkah = 0;
    while (S.fase === 'buka') {
      const dt = .1; S_.tick(S, dt); sibuk -= dt; if (++langkah > 9000) throw Error('hari tidak selesai, benih ' + seed);
      for (const k of ['kas', 'rep', 'toner', 't']) if (!Number.isFinite(S[k])) throw Error(k + ' bukan angka');
      if (S.stok.A4 < 0 || S.stok.F4 < 0) throw Error('stok minus');
      const g = S_.siang(S); if (g && g.st === 'tanya') { const p = acak() < .6; if (!S_.jawab(S, g.k in (opsi.jawab || {}) ? opsi.jawab[g.k] : p)) S_.jawab(S, 0); sibuk = Math.max(sibuk, 0); }
      if (sibuk > 0) continue;
      if (aksi) { const a = aksi; aksi = null; if (!a.id || S_.cari(S, a.id)) a.f(); continue; }
      if (S.kucing && S.kucing.sisa > 0) { sibuk = 1.8 * J.f; aksi = { f() { while (S.kucing && S_.usir(S)); } }; continue; }
      const mb = S.borong && S.borong.sisa > 0 ? S.mesin.findIndex(m => !m.cid) : -1;
      if (mb >= 0 && S.t < D.LAMA - 2) { sibuk = .8 * J.f; aksi = { f() { let r = S_.cetakBorong(S, mb), n = 0; while (r.jenis && n++ < 9) { S_.beli(S, 'A4', 1, true); r = S_.cetakBorong(S, mb); } if (r.err === 'toner') S_.beli(S, 'toner', 1, true); } }; continue; }
      const u = { macet: 0, bayar: 1, periksa: 1, finishing: 2, salah: 2, baru: 3 };
      const c = S.cust.filter(c => c.st in u && !(S.opr.on && ((S.opr.tugas === 'mesin' && c.st === 'baru') || (S.opr.tugas === 'jilid' && c.st === 'finishing' && !c.sendiri)))).sort((a, b) => u[a.st] - u[b.st] || a.sabar - b.sabar)[0];
      if (!c) { diam += dt; continue; }
      const id = c.id, st = c.st;
      const asal = opsi.cek && st === 'periksa' && (opsi.cek !== 'kecil' || (c.cek === 'cetak' && c.hal * c.rang <= 10)); // memutuskan tanpa melihat
      const lama = { macet: 3.5, bayar: c.qr ? 1 : 4.5, finishing: { staples: 2, lakban: 3.5, laminating: 3, hard: 5 }[c.fin], salah: 1.5, periksa: 3, baru: 4.5 }[st] * J.f * (asal ? 1 / 3 : 1);
      sibuk = lama; aksi = { id, f() {
        if (c.st !== st) return;
        if (st === 'macet') S_.lepasMacet(S, id);
        else if (asal) S_.periksa(S, id, opsi.cek === 'serah' ? 1 : 0);
        else if (st === 'periksa') S_.periksa(S, id, ((c.cek === 'jilid' ? c.cacat : c.salah) ? 1 : 0) === (acak() < J.salah * 1.5 ? 1 : 0));
        else if (st === 'bayar' && c.tawar) S_.tawar(S, id, !S_.tenang(c));
        else if (st === 'salah') S_.ulang(S, id);
        else if (st === 'finishing') S_.selesaiJilid(S, id, acak() < J.salah * 2 ? 1 : 0);
        else if (st === 'bayar') { const r = S_.bayar(S, id, Math.max(0, c.bayar - c.total + (acak() < J.salah ? 500 : 0))); if (r.err) throw Error(JSON.stringify(r)); }
        else { const o = { rang: c.rang, kertas: c.kertas, sisi: c.sisi, warna: c.warna }; if (acak() < J.salah) o.rang++;
          let r = S_.cetak(S, id, o), n = 0; while (r.err && n++ < 20) { S_.beli(S, r.err === 'toner' ? 'toner' : r.jenis, 1, true); r = S_.cetak(S, id, o); } if (r.err) throw Error('buntu ' + JSON.stringify(r)); }
      } };
    }
    const h = S.hari;
    if (opsi.periksa && Math.abs(S.kas - kasAwal - S_.laba(S)) > .5) throw Error(`kas tidak cocok, benih ${seed} hari ${S.day}: ${S.kas - kasAwal} vs ${S_.laba(S)}`);
    while (S.stok.A4 < 300 && S_.beli(S, 'A4', 1)); if (S.day >= 1) while (S.stok.F4 < 100 && S_.beli(S, 'F4', 1)); if (S.day >= 3) while (S.toner < 60 && S_.beli(S, 'toner', 1));
    const beli = []; for (const k of URUT) if (!S.up[k] && !(opsi.tanpa || []).includes(k) && S.kas > D.NAIK.find(u => u.k === k).h + 25000 && S_.naik(S, k)) beli.push(k);
    if (opsi.opr && S.day >= 3) { S.opr.on = true; S.opr.tugas = opsi.opr === 'jilid' ? 'jilid' : 'mesin'; }
    if (!S.cabang && S_.beliCabang(S)) beli.push('CABANG');
    log.push({ diam, lama: S.t, ...(opsi.rinci ? { h: { ...h } } : {}), target: h.selesai, ramai: +S.ramai.toFixed(2), kj: [S.kj.pagi, S.kj.siang].map(x => x ? x.k + x.pilih : '-').join('/'), tangkap: h.tangkap, lolos: h.lolos, d: S.day, layan: h.layan, pergi: h.pergi, urung: h.urung, rapi: h.rapi, masuk: S_.masuk(h), laba: S_.laba(S), kas: S.kas, rep: +S.rep.toFixed(1), beli: beli.join(',') });
    S_.besok(S);
  }
  return { S, log };
}
module.exports = { main, JENIS };
if (require.main === module) {
  for (const j of Object.keys(JENIS)) { console.log('\n== ' + j); console.table(main(11, j, 12, { opr: j === 'cekatan' }).log); }
  for (const j of Object.keys(JENIS)) { const N = 60; let cb = [], d1 = 0, p = 0, l = 0; for (let s = 1; s <= N; s++) { const r = main(s, j, 16); cb.push(r.S.cabang || 99); d1 += r.log[0].laba; for (const x of r.log) { p += x.pergi; l += x.layan; } } cb.sort((a, b) => a - b); console.log(j, 'cabang median hari', cb[N / 2], 'min', cb[0], 'maks', cb[N - 1], '| laba hari 1 rata2', Math.round(d1 / N), '| pergi', (100 * p / (p + l)).toFixed(1) + '%'); }
}
