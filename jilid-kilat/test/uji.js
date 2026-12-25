// Uji cepat aturan main: node test/uji.js
const assert = require('assert'), D = require('../www/js/data.js'), Sim = require('../www/js/sim.js'), { main } = require('./bot.js');
let n = 0; const uji = (nama, f) => { f(); n++; console.log('ok  ' + nama); };
const pesan = (S, x) => { Sim.mulai(S); S.cust = [Object.assign({ id: 900, slot: 0, st: 'baru', sabar: 60, max: 60, umur: 0, salah: 0, meleset: 0, hal: 10, rang: 2, kertas: 'A4', sisi: 1, warna: 0, fin: null, nama: 'Uji', dok: 'Uji' }, x)]; S.cerita = []; S.next = 999; return S.cust[0]; };
const jalan = (S, d) => { for (let i = 0; i < d * 20; i++) Sim.tick(S, .05); };
uji('harga satu sisi, bolak-balik, warna, dan jilid', () => {
  assert.equal(Sim.harga({ hal: 10, rang: 2, kertas: 'A4', sisi: 1, warna: 0 }).total, 6000);
  assert.equal(Sim.harga({ hal: 11, rang: 1, kertas: 'A4', sisi: 2, warna: 0 }).total, 3000);
  assert.equal(Sim.harga({ hal: 1, rang: 3, kertas: 'A4', sisi: 1, warna: 1, fin: 'laminating' }).total, 4500 + 12000);
});
uji('kembalian pas, kurang, dan lebih', () => {
  for (const [selisih, ok] of [[0, 1], [-500, 0], [500, 1]]) { const S = Sim.baru(3), c = pesan(S, { sabar: 30 }); Sim.cetak(S, 900, c); jalan(S, 9); assert.equal(c.st, 'bayar'); c.bayar = c.total + 4000; const k = S.kas, r = Sim.bayar(S, 900, 4000 + selisih); assert.equal(!!r.ok, !!ok); if (ok) assert.equal(S.kas, k + c.total - Math.max(0, selisih) + r.tip); else assert.equal(S.kas, k); }
});
uji('salah setel bisa diulang atau didiskon', () => { const S = Sim.baru(4), c = pesan(S, {}); Sim.cetak(S, 900, { ...c, rang: 3 }); jalan(S, 12); assert.equal(c.st, 'salah'); assert(Sim.ulang(S, 900)); assert.equal(c.st, 'baru'); });
uji('stok kurang ditolak tanpa mengubah stok', () => { const S = Sim.baru(5), c = pesan(S, { hal: 60, rang: 9 }); assert.equal(Sim.cetak(S, 900, c).err, 'kertas'); assert.equal(S.stok.A4, 250); });
uji('kas harian cocok dengan laba untuk 40 benih x 12 hari', () => { for (let s = 1; s <= 40; s++) main(s, ['santai', 'biasa', 'cekatan'][s % 3], 12, { opr: s % 2, periksa: 1 }); });
uji('simpan dan muat menghasilkan permainan yang sama', () => { const a = Sim.baru(9); Sim.mulai(a); jalan(a, 40); const b = JSON.parse(JSON.stringify(a)); jalan(a, 60); jalan(b, 60); assert.deepEqual(JSON.parse(JSON.stringify(a)), b); });
uji('belanja malam masuk laporan hari berikutnya', () => { const S = Sim.baru(6); Sim.mulai(S); Sim.tutup(S); const l = Sim.laba(S); assert(Sim.beli(S, 'A4', 3)); assert.equal(Sim.laba(S), l); Sim.besok(S); Sim.mulai(S); assert.equal(S.hari.stok, 27000); });
uji('operator jilid tetap bekerja setelah pemain menyetel pesanannya', () => { const S = Sim.baru(7); S.opr = { on: true, tugas: 'jilid', cd: 0 }; const c = pesan(S, { fin: 'staples', pegang: .01 }); Sim.cetak(S, 900, c); jalan(S, 14); assert.equal(c.st, 'periksa'); Sim.periksa(S, 900, !c.cacat); assert.equal(c.st, c.sendiri ? 'finishing' : 'bayar'); });
uji('toner penuh tidak bisa dibeli', () => { const S = Sim.baru(8); S.toner = 200; const k = S.kas; assert.equal(Sim.beli(S, 'toner', 1), false); assert.equal(S.kas, k); });
uji('kembalian kurang tidak menambah kesabaran', () => { const S = Sim.baru(3), c = pesan(S, {}); Object.assign(c, { st: 'bayar', total: 5000, bayar: 10000, sabar: .4 }); Sim.bayar(S, 900, 0); assert(c.sabar <= .4); });
uji('kembalian kelebihan tidak dihitung rapi', () => { const S = Sim.baru(3), c = pesan(S, { st: 'bayar', total: 5000, bayar: 10000, atk: 0 }), r = Sim.bayar(S, 900, 5500); assert.deepEqual([r.rapi, r.tip, S.hari.rapi], [false, 0, 0]); });
uji('operator memberi jalan untuk borongan di satu mesin, tetapi tidak menelantarkan pelanggan', () => {
  const S = Sim.baru(3); S.day = 8; S.opr.on = true; pesan(S, { umur: 9, sabar: 200, max: 200 }); S.kj.siang = null; S.opr.cd = 0; S.borong = { sisa: 160, total: 160, u: 72000, b: 40 };
  jalan(S, 6); assert.equal(S.cust[0].st, 'baru'); jalan(S, 6); assert.notEqual(S.cust[0].st, 'baru'); });
uji('target terkunci setelah kios buka walau rencana besok sudah dibuat', () => { const S = main(4, 'biasa', 8).S; S.fase = 'pagi'; Sim.mulai(S); const g = Sim.target(S).n; Sim.tutup(S); Sim.rencana(S); assert.equal(Sim.target(S).n, g); });
console.log(n + ' uji lulus');
