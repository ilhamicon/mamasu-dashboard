// Memainkan game lewat klik sungguhan. node test/main-browser.js [lebar] [tinggi] [sampai hari] [folder gambar] [mulai hari] [laju] [operator: mesin|jilid|-] [kejutan siang: lampu|borongan|rombongan|kucing]
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const [W, H, HARI, OUT] = [+process.argv[2] || 390, +process.argv[3] || 844, +process.argv[4] || 2, process.argv[5]];
const AWAL = +process.argv[6] || 1, LAJU = +process.argv[7] || 3, OPR = process.argv[8], SIANG = process.argv[9];
const WWW = path.join(__dirname, '../www'), T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(WWW, q.url === '/' ? 'index.html' : q.url.split('?')[0]); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); }).listen(0);
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: W, height: H }, hasTouch: true }); const galat = [];
  p.on('pageerror', e => galat.push(e.stack)); p.on('console', m => m.type() === 'error' && !/favicon/.test(m.text() + m.location().url) && galat.push(m.text()));
  if (AWAL > 1) { // lompat ke hari tertentu memakai hasil bot
    const { S } = require('./bot.js').main(5, 'biasa', AWAL - 1); S.ev = []; if (OPR && OPR !== '-') { S.opr.on = true; S.opr.tugas = OPR; }
    await p.addInitScript(s => { if (!localStorage.getItem('jilid-kilat-v1')) localStorage.setItem('jilid-kilat-v1', s); }, JSON.stringify({ S, u: {} }));
  }
  await p.goto('http://localhost:' + srv.address().port); await p.waitForTimeout(500);
  const foto = async n => { if (OUT) { fs.mkdirSync(OUT, { recursive: true }); await p.screenshot({ path: `${OUT}/${W}-${n}.png` }); } };
  const luber = async n => { const r = await p.evaluate(() => { const x = []; if (document.documentElement.scrollWidth > innerWidth) x.push('halaman melebar'); const q = document.getElementById('panel'); if (q.scrollHeight > q.clientHeight + 2 && document.getElementById('layar').hidden) x.push('panel perlu digulir ' + q.scrollHeight + '>' + q.clientHeight); return x; }); if (r.length) lub.add(n + ': ' + r.join(', ')); }; const lub = new Set();
  await foto('0judul' + AWAL); await p.click(AWAL > 1 ? '#terus' : '#mulai');
  const lihat = new Set(); let tungguMini = 0; const t0 = Date.now(), ringkas = [];
  const st = () => p.evaluate(() => { const j = __jk, S = j.S, c = S.cust.find(c => c.id === j.pilih); return { layar: j.layar, day: S.day, t: S.t, kas: S.kas, c: c && { id: c.id, st: c.st, rang: c.rang, kertas: c.kertas, sisi: c.sisi, warna: c.warna, fin: c.fin, h: c.bayar - c.total, tawar: c.tawar, senyum: c.sabar / c.max > .55, cacat: c.cek === 'jilid' ? c.cacat : c.salah }, kucing: S.kucing ? S.kucing.sisa : 0, borong: S.borong && S.borong.sisa > 0 && S.t < 178 ? S.mesin.findIndex(m => !m.cid) : -1, mini: j.mini && { k: j.mini.k, x: j.mini.x, z: j.mini.z, l: j.mini.lebar, a: j.mini.arah, b: j.mini.beku } }; });
  while (Date.now() - t0 < 1000 * 60 * 9) {
    await p.waitForFunction(() => __jk.siap); const s = await st();
    if (s.layar) {
      if (s.layar === 'pagi') { await foto('pagi' + s.day); if (s.day % 2 === 0) { const q = p.locator('[data-p="1"]'); if (await q.count() && await q.isEnabled()) await q.click(); } await p.click('#buka'); await p.evaluate(([x, k]) => { __jk.laju = x; if (k) __jk.S.kj.siang = { k, st: 'nanti', t: 50, pilih: 0, n: 160, u: 72000 }; }, [LAJU, SIANG]); continue; }
      if (s.layar === 'kas') { await foto('kas' + s.day); ringkas.push([s.day, await p.evaluate(() => ({ ...__jk.S.hari, kas: __jk.S.kas, rep: __jk.S.rep }))]); await p.click('#ketoko'); continue; }
      if (s.layar === 'pasang') { await p.waitForTimeout(80); await p.click('#layar .isi').catch(() => {}); continue; }
      if (s.layar === 'kejadian') { const k = await p.evaluate(() => __jk.S.kj.siang.k); if (!lihat.has('kj-' + k)) { lihat.add('kj-' + k); await foto('kj-' + k); } const q = p.locator(`[data-p="${s.day % 2}"]`); await (await q.isEnabled() ? q : p.locator('[data-p="0"]')).click(); continue; }
      if (s.layar === 'stok') { await p.click('[data-s=A4]'); await p.click('#balik'); continue; }
      if (s.layar === 'tamat') { await foto('tamat'); await p.click('#ketoko2'); continue; }
      if (s.layar === 'toko') {
        for (const [k, min] of [['A4', 300], ['F4', 120], ['toner', 70]]) for (let i = 0; i < 6; i++) { const q = p.locator(`[data-s=${k}]`); if (await q.count() && await q.isEnabled() && await p.evaluate(([k, m]) => (k === 'toner' ? __jk.S.toner : __jk.S.stok[k]) < m, [k, min])) await q.click(); }
        for (const k of ['qr', 'plang', 'cepat', 'etalase', 'cat', 'mesin2', 'kipas', 'kursi']) { const q = p.locator(`[data-n=${k}]`); if (await q.count() && await q.isEnabled()) { await q.click(); await p.waitForFunction(() => __jk.layar === 'toko'); await p.waitForFunction(() => __jk.siap); } }
        if (OPR && OPR !== '-' && s.day >= 3 && await p.getAttribute('#opr', 'aria-pressed') === 'false') { await p.click('#opr'); if (OPR === 'jilid') await p.click('[data-o=jilid]'); }
        await foto('toko' + s.day); if (s.day >= HARI) break; await p.click('#besok'); continue;
      }
      throw Error('layar tak terduga ' + s.layar);
    }
    const c = s.c; if (s.t > 95 && !lihat.has('ramai' + s.day)) { lihat.add('ramai' + s.day); await foto('d' + s.day + '-ramai'); }
    if (s.kucing) { await p.click('#mesin0', { timeout: 700 }).catch(() => {}); continue; }
    if (s.borong >= 0) { await p.click('#mesin' + s.borong, { timeout: 700 }).catch(() => {}); if (!lihat.has('borong')) { lihat.add('borong'); await foto('borong'); } continue; }
    if (!c) { await p.waitForTimeout(60); continue; }
    const kunci = c.st + (c.st === 'finishing' ? c.fin : '') + (c.st === 'baru' ? s.day : '');
    if (!lihat.has(kunci)) { lihat.add(kunci); await p.waitForTimeout(250); await foto('d' + s.day + '-' + kunci); await luber('hari ' + s.day + ' ' + kunci); }
    try {
      const o = { timeout: 700 };
      if (c.st === 'baru') {
        for (const k of ['kertas', 'sisi', 'warna']) { const q = p.locator(`[data-k=${k}][data-v="${c[k]}"]`); if (await q.count()) await q.click(o); }
        let n = +(await p.textContent('#nr', o)); while (n !== c.rang) { const d = c.rang - n, x = d >= 10 ? 10 : d >= 5 ? 5 : d > 0 ? 1 : -1; await p.click(`[data-n="${x}"]`, o); n += x; }
        await p.click('#cetak', o); const dr = p.locator('#darurat'); if (await dr.count()) await dr.click(o);
      } else if (c.st === 'macet') {
        if (s.day % 2) { for (let i = 0; i < 4; i++) { await p.click('#sedikit', o).catch(() => {}); await p.waitForTimeout(330); } }
        else { const q = await p.locator('#lbr').boundingBox(); if (q) { const x = q.x + q.width / 2; let y = q.y + q.height - 12; await p.mouse.move(x, y); await p.mouse.down(); for (let i = 0; i < 40; i++) { y += 5; await p.mouse.move(x, y); await p.waitForTimeout(16); } await p.mouse.up(); } }
      } else if (c.st === 'finishing' && s.mini && !s.mini.b) {
        await p.evaluate((k) => new Promise(r => { const a = document.getElementById('aksi'), ev = n => a.dispatchEvent(new PointerEvent(n, { bubbles: true, cancelable: true })), t0 = performance.now(); if (k === 'tahan') ev('pointerdown'); (function f() { const m = __jk.mini; if (!m || m.beku || performance.now() - t0 > 4000) return r(); if (m.x > m.z + m.lebar * .35 && m.x < m.z + m.lebar * .7) { ev(k === 'tahan' ? 'pointerup' : 'pointerdown'); return r(); } requestAnimationFrame(f); })(); }), s.mini.k); await p.waitForTimeout(60);
      } else if (c.st === 'periksa') await p.click(c.cacat ? '#tolak' : '#serah', o);
      else if (c.st === 'bayar' && c.tawar) await p.click(c.senyum ? '#tolak' : '#boleh', o);
      else if (c.st === 'bayar') {
        let h = c.h; for (const u of [50000, 20000, 10000, 5000, 2000, 1000, 500]) while (h >= u) { await p.click(`[data-u="${u}"]`, o); h -= u; } await p.click('#terima', o);
      } else if (c.st === 'salah') await p.click('#ulang', o); else await p.waitForTimeout(80);
    } catch (e) { if (!/Timeout|detached|intercepts/i.test(e.message)) throw e; }
    if (galat.length) break;
  }
  for (const [d, h] of ringkas) console.log('hari', d, JSON.stringify(h));
  console.log('layar terlihat', [...lihat].join(' ')); console.log('luber', [...lub]); console.log('galat', galat); await b.close(); srv.close(); process.exit(galat.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
