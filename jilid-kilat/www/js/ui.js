/* Tampilan dan masukan. Aturan main ada di sim.js. */
{
  const $ = i => document.getElementById(i), rp = n => (n < 0 ? '-' : '') + 'Rp' + Math.abs(Math.round(n)).toLocaleString('id-ID');
  const { FIN, NAIK, STOK, UANG, PAGI, PAGI_ACAK, SIANG_ACAK, HIASAN } = Data;
  const OPR = { rambut: 'topi', kulit: 2, baju: '#ffd84d' }, hemat = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WARNA = { 500: '#d9d4dc', 1000: '#e6c78a', 2000: '#5f6a78', 5000: '#8f5f22', 10000: '#7a4fb5', 20000: '#217548', 50000: '#1f6fd1' };
  let S = null, u = { suara: true, laju: 1 }, pilih = 0, set = null, mini = null, uang = [], layar = null, kunciPanel = '', kunciAlat = '', kunciHias = '', akhir = 0, sisaLangkah = 0, detakSimpan = 0, detakLembar = 0, jedaAuto = 0, tGanti = 0, kasLalu = null, yToko = 0, tKetuk = 0;

  const simpan = () => { if (S) Platform.simpan({ S, u }); };
  const kabar = (t, k) => { const p = document.createElement('p'); p.textContent = t; if (k) p.className = k; $('kabar').append(p); while ($('kabar').children.length > 2) $('kabar').firstChild.remove(); setTimeout(() => p.remove(), 2400); };
  const cust = () => S.cust.find(c => c.id === pilih);
  const PERLU = { macet: 0, bayar: 1, periksa: 1, finishing: 2, salah: 2, baru: 3 };
  const urusanOperator = c => S.opr.on && (S.opr.tugas === 'mesin' ? c.st === 'baru' : c.st === 'finishing' && !c.sendiri);
  const menunggu = () => S.cust.filter(c => c.st in PERLU && !urusanOperator(c));
  const sentuh = (c, lebih) => { c.pegang = Math.max(c.pegang || 0, (S.t || .01) + 6 * (u.laju - 1) + (lebih || 0) * u.laju); }; // operator menyingkir selama pemain mengerjakannya sendiri

  function pilihOrang(id) {
    if (id === pilih && set) return;
    pilih = id; const c = cust(); mini = null; kunciPanel = '';
    // Setelan dan uang kembalian disimpan di pelanggan, jadi tidak hilang saat pemain berpindah.
    set = c ? c.set || (c.set = { kertas: 'A4', sisi: 1, warna: 0, rang: 1 }) : {}; uang = c ? c.uang || (c.uang = []) : []; gambar();
  }
  function pilihBerikut() { // pindah ke pelanggan yang paling mendesak
    const c = menunggu().sort((a, b) => PERLU[a.st] - PERLU[b.st] || a.sabar - b.sabar)[0];
    pilihOrang(c ? c.id : 0);
  }

  /* ---------- adegan ---------- */
  function hias() {
    const k = JSON.stringify(S.up); if (k === kunciHias) return; kunciHias = k;
    const r = document.documentElement.style; r.setProperty('--rangka', S.up.cat ? '#e5533d' : '#b98d78'); r.setProperty('--rangka2', S.up.cat ? '#b93a28' : '#96705e');
    let h = '';
    if (S.up.kursi) h += '<svg class="kursi" viewBox="0 0 64 56"><g fill="#1f6fd1"><path d="M4 0h24v24H4zM36 0h24v24H36z"/></g><path d="M0 24h64v8H0z" fill="#174f96"/><path d="M5 32h5v24H5zM54 32h5v24h-5z" fill="#174f96"/></svg>';
    if (S.up.plang) h += '<svg class="plang" viewBox="0 0 62 110"><path d="M28 44h7v66h-7z" fill="#5c5566"/><path d="M0 0h62v50H0z" fill="#ffd84d"/><path d="M4 4h54v42H4z" fill="none" stroke="#d2352b" stroke-width="3"/><text x="31" y="23" font-size="14" text-anchor="middle" fill="#1f4fa8" font-family="Lilita One">JILID</text><text x="31" y="39" font-size="14" text-anchor="middle" fill="#1f4fa8" font-family="Lilita One">KILAT</text></svg>';
    h += '<div class="tirai"></div>';
    if (S.up.cat) h += '<svg class="lampu" viewBox="0 0 400 34" preserveAspectRatio="none"><path d="M0 4q50 34 100 0t100 0t100 0t100 0" fill="none" stroke="#2a1f3d" stroke-width="2"/><g fill="#fff3a8">' + [18, 50, 82, 118, 150, 182, 218, 250, 282, 318, 350, 382].map((x, i) => `<ellipse cx="${x}" cy="${i % 3 === 1 ? 23 : 17}" rx="4" ry="5"/>`).join('') + '</g></svg>';
    if (S.up.kipas) h += '<svg class="kipas" viewBox="0 0 124 36"><path d="M60 0h4v20h-4z" fill="#2a1f3d"/><g class="bil"><path d="M62 24Q30 12 4 22q26 14 58 5zM62 24q32-12 58-2q-26 14-58 5z" fill="#f4f1ea"/></g><circle cx="62" cy="25" r="6" fill="#2a1f3d"/></svg>';
    $('hias').innerHTML = h;
    $('meja').innerHTML = (S.up.etalase ? '<svg class="etalase" viewBox="0 0 80 44"><path d="M0 0h80v44H0z" fill="#dff6f8" opacity=".92"/><path d="M0 21h80v3H0zM0 0h80v3H0z" fill="#8fb9c0"/><g stroke-width="4" stroke-linecap="round"><path d="M9 18V8M17 18V8" stroke="#1f6fd1"/><path d="M25 18V8M33 18V8" stroke="#d2352b"/></g><path d="M44 8h14v12H44zM8 29h16v11H8zM30 29h16v11H30z" fill="#ffd84d"/><path d="M62 9h12v11H62zM54 29h18v11H54z" fill="#f06d9b"/></svg>' : '') +
      (S.up.qr ? '<svg class="qr" viewBox="0 0 30 38"><path d="M0 0h30v34H0z" fill="#fff" stroke="#2a1f3d" stroke-width="2"/><path d="M5 5h8v8H5zM17 5h8v8h-8zM5 17h8v8H5zM17 18h4v4h-4zM22 22h4v4h-4z" fill="#2a1f3d"/><path d="M8 34h14v4H8z" fill="#2a1f3d"/></svg>' : '');
  }

  const elOrang = new Map();
  function antri() {
    for (const [id, e] of elOrang) if (!S.cust.some(c => c.id === id)) { e.b.classList.add('pergi'); e.b.disabled = true; setTimeout(() => e.b.remove(), 420); elOrang.delete(id); }
    for (const c of S.cust) {
      let e = elOrang.get(c.id);
      if (!e) {
        const b = document.createElement('button'); b.className = 'org'; b.style.left = c.slot * 25 + '%'; b.dataset.id = c.id;
        b.innerHTML = '<span class="g"></span>' + (c.buru ? '<span class="pita">Buru-buru</span>' : '') + '<span class="lencana"></span><span class="sabar"><i></i></span>';
        b.addEventListener('click', () => { Bunyi.main('tekan'); jedaAuto = 2.5; if (urusanOperator(c)) sentuh(c, 6); pilihOrang(c.id); }); $('antri').append(b);
        e = { b, bar: b.querySelector('i'), len: b.querySelector('.lencana'), g: b.querySelector('.g'), m: -1, st: '' }; elOrang.set(c.id, e);
      }
      const q = c.sabar / c.max, m = q > .55 ? 0 : q > .27 ? 1 : 2;
      if (e.m !== m) { e.m = m; const t = document.createElement('template'); t.innerHTML = Art.orang(c.rupa, m, c.buru); (e.svg || e.g).replaceWith(t.content.firstChild); e.svg = e.b.querySelector('svg'); e.bar.style.background = ['#59c36a', '#ffb03a', '#ff6a55'][m]; }
      if (e.st !== c.st) { e.st = c.st; e.len.innerHTML = Art.ikon(c.st); e.b.classList.toggle('aksi', c.st in PERLU); e.b.setAttribute('aria-label', c.nama + ', ' + { baru: 'menunggu dilayani', antre: 'antre mesin', cetak: 'sedang dicetak', macet: 'kertas macet', salah: 'cetakan salah', periksa: 'hasil operator perlu diperiksa', finishing: 'siap dijilid', bayar: 'siap membayar' }[c.st]); }
      e.b.classList.toggle('pilih', c.id === pilih); e.bar.style.transform = `scaleX(${Math.max(0, q).toFixed(3)})`;
    }
    let l = $('adegan').querySelector('.sisa'); if (S.luar && !l) { l = document.createElement('span'); l.className = 'sisa'; $('adegan').append(l); } if (l) { if (S.luar) l.textContent = '+' + S.luar + ' di luar'; else l.remove(); }
    const w = Sim.padam(S) ? 'padam' : Sim.pagiIni(S, 'hujan') && S.t < 68 ? 'hujan' : S.t > 135 ? 'sore' : ''; if ($('adegan').dataset.w !== w) $('adegan').dataset.w = w;
    const c = cust(), k = c && c.st === 'baru' ? c.id + c.kata : ''; if ($('kata').dataset.k !== k) { $('kata').dataset.k = k; $('kata').innerHTML = k ? `<p><b>${c.nama}:</b> ${c.kata}</p>` : ''; }
  }

  const adaKucing = i => i === 0 && S.kucing && S.kucing.sisa > 0;
  function isiMesinnya(m, i) { // keterangan satu mesin: [teks, jalan, perlu disentuh]
    const c = m.cid > 0 && Sim.cari(S, m.cid), b = S.borong;
    if (adaKucing(i)) return ['Ketuk ' + S.kucing.sisa + ' kali', 0, 1];
    if (Sim.padam(S)) return ['Listrik padam', 0, 0];
    if (m.cid === -1) return ['Borongan ' + m.n + ' lbr', 1, 0];
    if (c) return [c.st === 'macet' ? 'Kertas macet!' : c.nama, c.st === 'cetak', c.st === 'macet'];
    if (b && b.sisa > 0 && S.t < Data.LAMA) return ['Cetak borongan', 0, 1];
    return ['Siap dipakai', 0, 0];
  }
  function tekanMesin(i) {
    const m = S.mesin[i]; if (!m) return;
    if (adaKucing(i)) { Sim.usir(S); Bunyi.main(S.kucing.sisa ? 'tekan' : 'meong'); Platform.getar(); if (!S.kucing.sisa) kabar(S.kucing.lagi ? 'Kucingnya turun. Nanti juga naik lagi.' : 'Kucingnya pergi mencari tempat lain.', 'baik'); return gambar(); }
    if (m.cid > 0) { jedaAuto = 2.5; return pilihOrang(m.cid); }
    if (m.cid === 0 && S.borong && S.borong.sisa > 0) {
      const x = Sim.cetakBorong(S, i);
      if (x.ok) { Bunyi.main('lembar'); Platform.getar(); kabar(S.borong.sisa ? 'Sisa borongan ' + S.borong.sisa + ' lembar' : 'Ini cetakan borongan terakhir'); return gambar(); }
      if (x.err === 'kertas' || x.err === 'toner') { Bunyi.main('gagal'); return buka('stok'); }
    }
  }
  function alat() {
    const st = S.mesin.map((m, i) => m.cid + isiMesinnya(m, i).join()).join() + !!S.up.cepat + '|' + S.day; const el = $('alat');
    if (st !== kunciAlat) {
      kunciAlat = st; el.className = S.mesin.length > 1 ? 'dua' : '';
      el.innerHTML = S.mesin.map((m, i) => { const [t, jalan, perlu] = isiMesinnya(m, i); return `<button class="mesin ${jalan ? 'jalan' : ''} ${perlu ? 'perlu' : ''} ${m.cid ? '' : 'sepi'}" id="mesin${i}" data-c="${m.cid}"><span class="gbr">${Art.mesin(S.up.cepat)}${adaKucing(i) ? Art.kucing : ''}</span><span>${t}<span class="bar"><i></i></span></span></button>`; }).join('') +
        `<button class="kotak" id="stok"><div id="sA4"><span>A4</span><b></b></div>${S.day >= 2 ? '<div id="sF4"><span>F4</span><b></b></div>' : ''}${S.day >= 4 ? '<div id="sT"><span>Toner</span><b></b></div>' : ''}</button>`;
      S.mesin.forEach((m, i) => $('mesin' + i).addEventListener('click', () => tekanMesin(i)));
      $('stok').addEventListener('click', () => buka('stok'));
    }
    S.mesin.forEach((m, i) => { const c = m.cid > 0 && Sim.cari(S, m.cid); $('mesin' + i).querySelector('i').style.transform = `scaleX(${m.cid === -1 ? Math.min(1, m.prog).toFixed(3) : c ? Math.min(1, c.prog).toFixed(3) : 0})`; });
    const t = (id, n, b) => { const e = $(id); if (!e) return; const x = e.querySelector('b'); if (x.textContent !== n) x.textContent = n; e.classList.toggle('kurang', b); };
    t('sA4', S.stok.A4 + ' lbr', S.stok.A4 < 40); t('sF4', S.stok.F4 + ' lbr', S.stok.F4 < 25); t('sT', Math.round(S.toner) + '%', S.toner < 15);
  }

  /* ---------- panel kerja ---------- */
  const kepala = (c, t) => `<div class="kepala"><h2>${t}</h2><span>${c.nama}</span></div>`;
  const petunjuk = t => S.stat.layan < 2 && S.day === 1 ? `<p class="petunjuk">${t}</p>` : '';
  const tempel = h => { tGanti = performance.now(); $('panel').innerHTML = h; $('panel').scrollTop = 0; };
  const klik = (id, f) => { const e = $(id); if (e) e.addEventListener('click', f); };

  function panel() {
    const c = cust(), tunggu = !c || c.st === 'antre' || c.st === 'cetak', padam = Sim.padam(S), g = Sim.target(S);
    const k = (c ? [c.id, c.st, c.rang, c.kertas, c.tawar, c.cek].join() : 'kosong' + (S.cust.length ? 1 : 0) + (S.t > Data.LAMA) + menunggu().length + S.cust.some(urusanOperator)) + (tunggu ? padam + '' + !!(S.kucing && S.kucing.sisa) + S.opr.on + (S.borong ? S.borong.sisa : '') : '');
    if (k === kunciPanel) return; kunciPanel = k; mini = null;
    if (!c && menunggu().length) return tempel('<div class="kosong"><h2>Berikutnya</h2></div>');
    if (!tunggu) return ({ baru: pBaru, macet: pMacet, salah: pSalah, periksa: pPeriksa, finishing: pFinishing, bayar: pBayar })[c.st](c);
    if (padam) return pKerja('Listrik padam', 'Sambil menunggu, jilid dan terima bayaran dulu.');
    if (c) return pKerja(c.st === 'antre' ? c.nama + ' antre mesin' : 'Pesanan ' + c.nama, `${c.dok}, ${c.tambah ? 'menambah ' + c.tambah + ' rangkap yang kurang' : c.opt.rang + ' rangkap'}. ${c.oleh ? 'Setelah ini mungkin perlu kamu periksa.' : c.fin ? 'Setelah ini: ' + FIN[c.fin].n.toLowerCase() + '.' : 'Setelah ini langsung bayar.'}`, petunjuk('Mesin jalan sendiri. Sambil menunggu, layani pelanggan lain.'));
    if (S.borong && S.borong.sisa > 0 && S.t < Data.LAMA) return pKerja('Borongan', `Sisa ${S.borong.sisa} lembar. Ketuk mesin yang kosong untuk mencetak ${S.borong.b || 40} lembar.${S.opr.on && S.opr.tugas === 'mesin' && S.mesin.length < 2 ? ' Operator menunggu, dan baru melayani lagi kalau mesinnya dibiarkan kosong.' : ''}`);
    if (S.cust.some(urusanOperator)) return pKerja('Operator bekerja', 'Yang ia ragukan akan kamu periksa. Ketuk pelanggan kalau mau mengerjakannya sendiri.');
    pKerja(S.cust.length ? 'Semua sedang dikerjakan' : S.t > Data.LAMA ? 'Kios sudah tutup' : 'Menunggu pelanggan', S.cust.length ? 'Ketuk pelanggan untuk melihat pesanannya.' : `${g.t}: sudah ${Math.min(S.hari[g.k], g.n)} dari ${g.n}.`);
  }
  function pKerja(judul, ket, atas) { tempel((atas || '') + `<div class="kerjaan"><h2>${judul}</h2><div class="panggung ${adaKucing(0) ? 'berkucing' : ''}">${S.opr.on ? `<div class="opr">${Art.orang(OPR, 0)}</div>` : ''}<div class="besar" id="besar">${Art.mesin(S.up.cepat)}${adaKucing(0) ? Art.kucing : ''}</div></div><b class="hit" id="hit"></b><p>${adaKucing(0) ? 'Kucing menghalangi mesin pertama. Ketuk kucingnya.' : ket}</p></div>`);
    klik('besar', () => { if (adaKucing(0) && !$('besar').classList.contains('jalan')) tekanMesin(0); }); besarkan(); }
  function besarkan() { // hitungan lembar di mesin besar, diperbarui tiap bingkai
    const h = $('hit'); if (!h) return; const c = cust(), pd = Sim.padam(S), a = S.mesin.map((m, i) => ({ m, i, c: m.cid > 0 && Sim.cari(S, m.cid) })).filter(x => (x.m.cid === -1 || (x.c && x.c.st === 'cetak')) && !Sim.terhalang(S, x.m));
    const x = a.find(x => c && x.c === c) || (c ? null : a[0]); let t = '';
    if (pd) t = 'Nyala lagi dalam ' + Math.ceil(Sim.siang(S).sampai - S.t) + ' detik';
    else if (x) { const n = x.c ? Sim.lembar(x.c.tambah ? Object.assign({}, x.c.opt, { rang: x.c.tambah }) : x.c.opt) : x.m.n; t = `Lembar ${Math.min(n, Math.floor(((x.c ? x.c.prog : x.m.prog) || 0) * n) + 1)} dari ${n}`; }
    if (h.textContent !== t) h.textContent = t; $('besar').classList.toggle('jalan', !!x);
  }

  const nota = (c, cek) => `<div class="nota ${cek === 2 ? 'hasil' : ''}"><h3>${cek ? (cek === 2 ? 'Hasil cetak' : 'Pesanan') : c.dok}</h3><dl>${cek ? '' : `<dt>Asli</dt><dd>${c.hal} hal</dd>`}<dt>Rangkap</dt><dd class="${c.lama ? 'ganti' : ''}">${c.rang}</dd><dt>Kertas</dt><dd>${c.kertas}</dd>${S.day >= 3 ? `<dt>Sisi</dt><dd>${c.sisi === 2 ? 'Bolak-balik' : '1 sisi'}</dd>` : ''}${S.day >= 5 ? `<dt>Tinta</dt><dd>${c.warna ? 'Warna' : 'Hitam'}</dd>` : ''}${c.fin && !cek ? `<dt>Jilid</dt><dd>${FIN[c.fin].n}</dd>` : ''}</dl></div>`;

  function pBaru(c) {
    const seg = (k, a) => `<div class="seg" role="group">${a.map(([v, n]) => `<button data-k="${k}" data-v="${v}" aria-pressed="${String(set[k]) === String(v)}">${n}</button>`).join('')}</div>`;
    tempel(petunjuk('Samakan setelan mesin dengan nota merah muda, lalu cetak.') + `<div class="setel">${nota(c)}<div class="pilihan">${S.day >= 2 ? seg('kertas', [['A4', 'A4'], ['F4', 'F4']]) : '<p>Mesin sudah berisi kertas A4. Atur jumlah rangkapnya saja.</p>'}${S.day >= 3 ? seg('sisi', [[1, '1 sisi'], [2, 'Bolak-balik']]) : ''}${S.day >= 5 ? seg('warna', [[0, 'Hitam'], [1, 'Warna']]) : ''}</div></div>
      <div class="rang"><span>Rangkap</span><output id="nr">${set.rang}</output><button data-n="-1" aria-label="Kurangi satu">-1</button><button data-n="1" aria-label="Tambah satu">+1</button><button data-n="5" aria-label="Tambah lima">+5</button><button data-n="10" aria-label="Tambah sepuluh">+10</button></div>
      <div id="galat"></div><button class="utama tekan" id="cetak"></button>`);
    const label = () => { const n = Sim.lembar({ hal: c.hal, rang: set.rang, sisi: set.sisi }); $('nr').textContent = set.rang; $('cetak').textContent = `Cetak ${n} lembar`; $('cetak').hidden = false; $('galat').innerHTML = ''; }; label();
    $('panel').querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => { sentuh(c); const k = b.dataset.k; set[k] = k === 'kertas' ? b.dataset.v : +b.dataset.v; b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); Bunyi.main('tekan'); label(); }));
    $('panel').querySelectorAll('[data-n]').forEach(b => b.addEventListener('click', () => { sentuh(c); set.rang = Math.max(1, Math.min(60, set.rang + +b.dataset.n)); Bunyi.main('tekan'); label(); }));
    klik('cetak', () => {
      const r = Sim.cetak(S, c.id, set);
      if (r.err === 'kertas' || r.err === 'toner') {
        if (r.err === 'toner' && Sim.pakaiToner({ hal: c.hal, rang: set.rang, warna: set.warna }) > 200) { $('galat').innerHTML = '<p class="petunjuk">Terlalu banyak untuk satu kali cetak. Periksa lagi jumlah rangkapnya.</p>'; Bunyi.main('gagal'); return; }
        sentuh(c); const j = r.err === 'toner' ? 'toner' : r.jenis, x = STOK[j], n = Math.max(1, Math.ceil(r.kurang / x.isi));
        $('galat').innerHTML = `<p class="petunjuk">${x.n} kurang ${Math.ceil(r.kurang)}${j === 'toner' ? '%' : ' lembar'}. <button class="kecil" id="darurat">Beli di toko sebelah ${rp(x.h * n * 1.3)}</button></p>`; $('cetak').hidden = true;
        klik('darurat', () => { Sim.beli(S, j, n, true); Bunyi.main('koin'); label(); }); Bunyi.main('gagal'); return;
      }
      if (r.ok) { Bunyi.main('lembar'); Platform.getar(); jedaAuto = .5; gambar(); }
    });
  }
  /* Hasil kerja operator: bandingkan, lalu serahkan atau ulangi. */
  function pPeriksa(c) {
    const j = c.cek === 'jilid';
    tempel(kepala(c, 'Periksa hasil operator') + (j ? `<div class="banding"><figure><figcaption>Seharusnya</figcaption>${JADI[c.fin](0)}</figure><figure><figcaption>Hasil operator</figcaption>${JADI[c.fin](c.cacat)}</figure></div>` : `<div class="banding">${nota(c, 1)}${nota(Object.assign({}, c, c.opt, { lama: 0 }), 2)}</div>`) +
      `<p>${j ? 'Kalau beda, jilid ulang tanpa biaya bahan. Salah menilai membuat nama baik turun.' : 'Kalau beda, minta dibetulkan. Salah menilai membuat nama baik turun.'}</p><div class="dua-tombol tekan"><button class="utama" id="serah">Serahkan</button><button class="kedua" id="tolak">${j ? 'Jilid ulang' : 'Betulkan'}</button></div>`);
    const f = t => () => { Sim.periksa(S, c.id, t); jedaAuto = .35; if (urusanOperator(c)) pilihOrang(0); peristiwa(); gambar(); }; klik('serah', f(1)); klik('tolak', f(0));
  }
  function pSalah(c) {
    const b = []; if (c.opt.rang !== c.rang) b.push(`rangkapnya ${c.opt.rang}, seharusnya ${c.rang}`); if (c.opt.kertas !== c.kertas) b.push(`kertasnya ${c.opt.kertas}, seharusnya ${c.kertas}`); if (c.opt.sisi !== c.sisi) b.push(c.sisi === 2 ? 'seharusnya bolak-balik' : 'seharusnya satu sisi'); if (c.opt.warna !== c.warna) b.push(c.warna ? 'seharusnya warna' : 'seharusnya hitam');
    tempel(kepala(c, 'Cetakannya salah') + `<p>${b.join(', ').replace(/^./, x => x.toUpperCase())}.</p><p>Cetak ulang memakai kertas lagi. Setengah harga lebih cepat, tapi nama baik turun sedikit. Keduanya tanpa tip.</p><div class="dua-tombol tekan"><button class="utama" id="ulang">Cetak ulang</button><button class="kedua" id="diskon">Beri setengah harga</button></div>`);
    klik('ulang', () => { c.set = set = { kertas: c.opt.kertas, sisi: c.opt.sisi, warna: c.opt.warna, rang: c.opt.rang }; Sim.ulang(S, c.id); gambar(); }); klik('diskon', () => { Sim.diskon(S, c.id); gambar(); });
  }

  /* kertas macet: tarik pelan */
  function pMacet(c) {
    mini = { k: 'macet', id: c.id, p: 0, sobek: 0, kali: 0 };
    tempel(kepala(c, 'Kertas macet') + `<p>Tarik kertasnya ke bawah, pelan-pelan. Terlalu cepat, sobek.</p><div class="lorong" id="lorong"><div class="lbr" id="lbr"><span id="lt">Tarik ke bawah</span></div></div><button class="kedua" id="sedikit">Tarik sedikit</button>`);
    const L = $('lbr'), H = () => Math.max(70, $('lorong').clientHeight - 30); let y0 = 0, p0 = 0, yl = 0, tl = 0, pegang = false, cepat = 0;
    const lihat = () => { L.style.transform = `translateY(${(mini.p * H()).toFixed(1)}px)`; };
    const sobek = () => { pegang = mini.tekan = false; mini.p = 0; mini.sobek++; c.sabar = Math.min(c.sabar, Math.max(2, c.sabar - 2)); $('lt').textContent = 'Sobek! Lebih pelan'; L.classList.remove('goyang'); void L.offsetWidth; L.classList.add('goyang'); Bunyi.main('sobek'); Platform.getar(1); lihat(); };
    const cek = () => { if (mini && mini.p >= 1) { Bunyi.main('lepas'); Platform.getar(); mini = null; Sim.lepasMacet(S, c.id); jedaAuto = .4; gambar(); } };
    L.addEventListener('pointerdown', e => { pegang = mini.tekan = true; cepat = 0; y0 = yl = e.clientY; tl = e.timeStamp; p0 = mini.p; try { L.setPointerCapture(e.pointerId); } catch (x) { /* pointer sudah lepas */ } });
    L.addEventListener('pointermove', e => { if (!pegang || !mini) return; const dt = Math.max(1, e.timeStamp - tl); if (dt >= 12) { const v = (e.clientY - yl) / dt; cepat = cepat * .6 + v * .4; yl = e.clientY; tl = e.timeStamp; if (cepat > .55) return sobek(); } mini.p = Math.max(0, p0 + (e.clientY - y0) / H()); lihat(); cek(); });
    for (const n of ['pointerup', 'pointercancel']) L.addEventListener(n, () => { pegang = false; if (mini) mini.tekan = false; });
    klik('sedikit', e => { if (!mini) return; const t = e.timeStamp; if (mini.kali && t - mini.kali < 260) { mini.kali = t; return sobek(); } mini.kali = t; mini.p += .26; Bunyi.main('lembar'); lihat(); cek(); });
  }

  /* finishing: hentikan jarum di zona hijau, atau tahan untuk laminating */
  const kertasnya = (w, r) => Array.from({ length: Math.min(r || 1, 5) - 1 }, (_, i, a) => `<path d="M${20 + (Math.min(r, 5) - 1 - i) * 4} ${10 + (Math.min(r, 5) - 1 - i) * 3}h76v104h-76z" fill="${i % 2 ? '#e8e2d6' : '#d8d1c4'}"/>`).join('') + `<path d="M20 10h72q4 0 4 4v96q0 4-4 4H20z" fill="${w}"/><path d="M86 10h6q4 0 4 4v96q0 4-4 4h-6z" fill="#2a1f3d" opacity=".13"/>`;
  const garis = '<path d="M34 40h46M34 54h46M34 68h46M34 82h30" stroke="#c4bccd" stroke-width="4" stroke-linecap="round"/>', emas = '<path d="M42 28h40v6H42zM46 40h32v6H46zM54 62l8-10 8 10-8 14zM44 94h36v5H44z" fill="#ffd84d"/>';
  const kotakG = x => `<svg viewBox="0 0 126 132" aria-hidden="true">${x}</svg>`;
  const BENDA = {
    staples: (n, r) => kotakG(kertasnya('#fff', r) + garis + (n ? '<path d="M27 24l14-7" stroke="#4a5363" stroke-width="6" stroke-linecap="round"/>' : '<path d="M27 24l14-7" stroke="#e5533d" stroke-width="3" stroke-dasharray="4 4" stroke-linecap="round"/>')),
    lakban: (n, r) => kotakG(kertasnya('#bfe3f5', r) + '<path d="M48 34h36v16H48z" fill="#fff"/><path d="M20 10h16v104H20z" fill="#2a1f3d" opacity=".14"/>' + `<path d="M20 10h16v${n * 52}H20z" fill="#2a1f3d"/>`),
    hard: (n, r) => kotakG(kertasnya('#7d1f2b', r) + `<path d="M20 10h10v104H20z" fill="#5a141d"/><g opacity="${Math.min(1, .15 + n * .28)}">${emas}</g>`),
    laminating: n => `<svg viewBox="0 0 150 100" aria-hidden="true"><path d="M12 40h126q6 0 6 6v30q0 6-6 6H12q-6 0-6-6V46q0-6 6-6z" fill="#f4f1ea"/><path d="M6 66h138v10q0 6-6 6H12q-6 0-6-6z" fill="#d3cdc4"/><path d="M26 36h98v9H26z" fill="#2a1f3d"/><path d="M46 ${n ? 48 : 6}h58v${n ? 46 : 36}H46z" fill="#ffeec2"/>${n ? '<path d="M42 46h66v52H42z" fill="#bfeef2" opacity=".55"/><path d="M50 90l20-38h9L59 90z" fill="#fff" opacity=".7"/>' : ''}<circle cx="68" cy="${n ? 64 : 20}" r="7" fill="#dba274"/></svg>`
  };
  // Hasil jadi untuk diperiksa. x = 1 berarti cacat.
  const JADI = {
    staples: x => kotakG(kertasnya('#fff', 3) + garis + (x ? '<path d="M74 100l14 6" stroke="#4a5363" stroke-width="6" stroke-linecap="round"/>' : '<path d="M27 24l14-7" stroke="#4a5363" stroke-width="6" stroke-linecap="round"/>')),
    lakban: x => kotakG(kertasnya('#bfe3f5', 3) + '<path d="M48 34h36v16H48z" fill="#fff"/>' + (x ? '<path d="M18 8l16-2 12 74-16 3z" fill="#2a1f3d"/>' : '<path d="M20 10h16v104H20z" fill="#2a1f3d"/>')),
    hard: x => kotakG(kertasnya('#7d1f2b', 3) + `<path d="M20 10h10v104H20z" fill="#5a141d"/>` + (x ? `<g transform="rotate(180 60 62)">${emas}</g>` : emas)),
    laminating: x => kotakG(`<path d="M12 26h102q6 0 6 6v68q0 6-6 6H12q-6 0-6-6V32q0-6 6-6z" fill="#bfeef2"/><path d="M18 36h90v60H18z" fill="#ffeec2"/><circle cx="42" cy="60" r="12" fill="#dba274"/><path d="M64 52h34M64 64h34M64 76h22" stroke="#c4a86a" stroke-width="5" stroke-linecap="round"/>` + (x ? '<g fill="#fff" opacity=".92"><ellipse cx="78" cy="46" rx="13" ry="9"/><ellipse cx="34" cy="82" rx="11" ry="8"/><ellipse cx="90" cy="84" rx="8" ry="6"/></g><path d="M100 28q-10 20 6 34" stroke="#7fb6bd" stroke-width="4" fill="none"/>' : '<path d="M26 92l24-54h8L34 92z" fill="#fff" opacity=".45"/>'))
  };
  function pFinishing(c) {
    const f = FIN[c.fin], tahan = c.fin === 'laminating', hit = Math.min(c.hit || 0, f.hit - 1);
    const lebar = (S.santai ? 34 : 24) - (c.fin === 'hard' ? 3 : 0), z = 30 + (c.id * 37 % (62 - lebar));
    mini = { k: tahan ? 'tahan' : 'jarum', id: c.id, hit, x: 0, arah: 1, z, lebar, v: (S.santai ? 60 : 88) + (c.fin === 'hard' ? 14 : 0), tekan: false };
    tempel(kepala(c, f.n) + `<p>${f.kerja}${c.rang > 1 ? ` Cukup untuk ${c.rang} rangkap.` : ''}</p><div class="benda" id="benda">${BENDA[c.fin](hit, c.rang)}</div><div class="ukur" id="ukur"><div class="zona"></div><div class="pas"></div><div class="jarum" id="jarum"></div></div><button class="utama" id="aksi">${tahan ? 'Tahan' : 'Tekan'}</button>`);
    const zona = () => { const a = $('ukur').children; a[0].style.cssText = `left:${mini.z}%;width:${lebar}%`; a[1].style.cssText = `left:${mini.z + lebar * .26}%;width:${lebar * .48}%`; }; zona();
    const nilai = () => {
      if (!mini || mini.hit >= f.hit) return; sentuh(c);
      if (mini.x >= mini.z && mini.x <= mini.z + lebar) {
        const pas = mini.x >= mini.z + lebar * .26 && mini.x <= mini.z + lebar * .74; c.pas = (c.pas || 0) + (pas ? 1 : 0); const habis = mini.hit + 1 >= f.hit; if (habis && c.pas >= f.hit && !c.meleset) c.sempurna = 1;
        c.hit = ++mini.hit; $('aksi').textContent = pas ? 'Pas di tengah!' : habis ? 'Jadi!' : teks; $('aksi').classList.toggle('pas', pas); $('benda').innerHTML = BENDA[c.fin](mini.hit, c.rang); Bunyi.main(pas ? 'pas' : 'cap'); Platform.getar(1); const bd = $('benda').firstChild; if (bd && !hemat) bd.classList.add('pantul');
        if (mini.hit >= f.hit) { $('aksi').disabled = true; $('aksi').classList.add('jadi'); mini.beku = true; setTimeout(() => { if (mini && mini.id === c.id) mini = null; if (Sim.cari(S, c.id) === c && c.st === 'finishing') { Sim.selesaiJilid(S, c.id, 0); if (pilih === c.id && !layar) gambar(); } }, 360); }
        else { mini.z = 12 + (mini.z + 31) % (76 - lebar); zona(); }
      } else { hilangRapi(c); $('aksi').classList.remove('pas'); $('aksi').textContent = 'Meleset, coba lagi'; c.sabar = Math.min(c.sabar, Math.max(2, c.sabar - 1.5)); const g = $('ukur'); g.classList.remove('goyang'); void g.offsetWidth; g.classList.add('goyang'); Bunyi.main('gagal'); }
    };
    const a = $('aksi'), teks = a.textContent;
    if (!tahan) a.addEventListener('pointerdown', e => { e.preventDefault(); if (performance.now() - tGanti >= 300) nilai(); }), a.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); nilai(); } });
    else {
      const on = () => { if (mini && !mini.beku) { sentuh(c); mini.tekan = true; a.textContent = 'Lepas saat hijau'; } }, off = () => { if (mini && mini.tekan) { mini.tekan = false; a.textContent = 'Tahan'; nilai(); } };
      a.addEventListener('pointerdown', e => { e.preventDefault(); if (performance.now() - tGanti < 300) return; try { a.setPointerCapture(e.pointerId); } catch (x) { /* abaikan */ } on(); }); a.addEventListener('pointerup', off); a.addEventListener('pointercancel', () => { if (mini) mini.tekan = false; a.textContent = teks; });
      a.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); on(); } }); a.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') off(); });
    }
    a.addEventListener('contextmenu', e => e.preventDefault());
  }
  function gerakMini(dt) {
    if (!mini || mini.beku || !(mini.k === 'jarum' || mini.k === 'tahan')) return; const j = $('jarum'); if (!j) return;
    if (mini.k === 'jarum') { mini.x += mini.arah * mini.v * dt; if (mini.x >= 100) { mini.x = 100; mini.arah = -1; } if (mini.x <= 0) { mini.x = 0; mini.arah = 1; } }
    else mini.x = mini.tekan ? Math.min(100, mini.x + (S.santai ? 38 : 52) * dt) : Math.max(0, mini.x - 130 * dt);
    j.style.transform = `translateX(${mini.x}%)`;
  }

  const hilangRapi = c => { if (!c.meleset && !c.diskon) kabar('Tidak lagi rapi', 'buruk'); c.meleset++; };

  /* pembayaran */
  function pBayar(c) {
    const harus = c.bayar - c.total, bantu = S.santai || (S.day === 1 && S.stat.layan < 2);
    const rinci = S.santai && harus ? '' : c.atk && c.diskon ? 'Setengah harga, plus alat tulis ' + rp(c.atk) + '.' : c.atk ? 'Termasuk alat tulis ' + rp(c.atk) + '.' : c.diskon ? 'Setengah harga karena hasilnya salah.' : '';
    if (c.tawar) {
      tempel(kepala(c, 'Menawar harga') + `<div class="tagih"><div>Harga<b>${rp(c.total)}</b></div><div>Ditawar<b>${rp(c.tawar)}</b></div></div><p>"${rp(c.tawar)} saja ya, Kak?" Kalau masih tersenyum, ${c.nama} mau bayar penuh. Kalau tidak, ia pergi saat ditolak.</p><div class="dua-tombol tekan"><button class="utama" id="tolak">Harga pas</button><button class="kedua" id="boleh">Boleh</button></div>`);
      klik('boleh', () => { Sim.tawar(S, c.id, 1); Bunyi.main('koin'); gambar(); }); klik('tolak', () => { const r = Sim.tawar(S, c.id, 0); if (r && r.penuh) kabar(c.nama + ' setuju bayar penuh', 'baik'); jedaAuto = .35; peristiwa(); gambar(); }); return;
    }
    const atas = kepala(c, 'Pembayaran') + `<div class="tagih"><div>Total<b>${rp(c.total)}</b></div><div>${c.qr ? 'Lewat kode QR' : 'Uang pelanggan'}<b>${rp(c.bayar)}</b></div></div>` + (rinci ? `<p>${rinci}</p>` : '');
    if (!harus) { tempel(atas + `<div class="kosong"><p>${c.qr ? 'Pembayaran sudah masuk.' : 'Uangnya pas, tidak perlu kembalian.'}</p></div><button class="utama tekan" id="terima">Terima ${rp(c.bayar)}</button>`); klik('terima', () => kasih(c)); return; }
    tempel(atas + (bantu ? `<p class="petunjuk">${S.santai ? `Kembaliannya ${rp(harus)}.` : `Ketuk uang sampai pas ${rp(harus)}.`}</p>` : '') + `<div class="dompet">${UANG.slice().reverse().map(n => `<button data-u="${n}" class="${n <= 1000 ? 'koin' : ''}" style="background:${WARNA[n]}">${n.toLocaleString('id-ID')}</button>`).join('')}<button id="hapus" aria-label="Ambil lagi uang terakhir">Hapus 1</button></div><div class="baki" id="baki" aria-hidden="true"></div>
      <div class="jumlah tekan"><span>Kembalian<br><b id="jml" aria-live="polite"></b></span><button class="utama" id="terima">Berikan</button></div>`);
    const baki = $('baki'); if (baki.clientHeight < 34) baki.hidden = true;
    const t = baru => { const j = uang.reduce((a, b) => a + b, 0); $('jml').textContent = rp(j); $('terima').disabled = !j; const g = {}; for (const x of uang) g[x] = (g[x] || 0) + 1; baki.innerHTML = UANG.filter(n => g[n]).reverse().map(n => `<span class="${n <= 1000 ? 'koin' : ''} ${n === baru ? 'baru' : ''}" style="background:${WARNA[n]}">${n.toLocaleString('id-ID')}${g[n] > 1 ? `<i>x${g[n]}</i>` : ''}</span>`).join('') || '<em>Uang kembalian ditaruh di sini</em>'; }; t();
    $('panel').querySelectorAll('[data-u]').forEach(b => b.addEventListener('click', () => { if (uang.length < 30) uang.push(+b.dataset.u); Bunyi.main('koin', uang.length); t(+b.dataset.u); }));
    klik('hapus', () => { uang.pop(); Bunyi.main('tekan'); t(); }); klik('terima', () => kasih(c));
  }
  function kasih(c) {
    const bersih = !c.meleset && !c.diskon, r = Sim.bayar(S, c.id, uang.reduce((a, b) => a + b, 0));
    if (r.err === 'kurang') { kabar('Kembaliannya kurang ' + rp(r.n) + (bersih ? ', tidak lagi rapi' : ''), 'buruk'); Bunyi.main('gagal'); Platform.getar(1); return; }
    jedaAuto = .35; if (r.ok && r.lebih) kabar('Kembalian kelebihan ' + rp(r.lebih) + (bersih ? ', tidak lagi rapi' : ''), 'buruk'); peristiwa(); gambar();
  }

  /* ---------- peristiwa dari simulasi ---------- */
  function peristiwa() {
    for (const e of S.ev.splice(0)) {
      if (e.k === 'datang') Bunyi.main('datang');
      else if (e.k === 'jadi') Bunyi.main('jadi');
      else if (e.k === 'macet') { Bunyi.main('macet'); Platform.getar(1); }
      else if (e.k === 'salah') { const c = Sim.cari(S, e.id); Bunyi.main('gagal'); Platform.getar(1); kabar('Cetakan ' + (c ? c.nama : '') + ' salah setelan', 'buruk'); }
      else if (e.k === 'lunas') { Bunyi.main(e.lebih ? 'gagal' : 'lunas'); if (!e.lebih) kabar('+' + rp(e.n) + (e.tip ? ', tip ' + rp(e.tip) : e.rapi ? ', rapi' : ''), 'baik'); }
      else if (e.k === 'pergi') { if (e.id === pilih) jedaAuto = .8; Bunyi.main('pergi'); kabar(e.nama + (e.tolak ? ' batal, harganya tidak cocok' : ' tidak sabar dan pergi'), 'buruk'); }
      else if (e.k === 'urung') { Bunyi.main('pergi'); kabar('Antrean penuh, ada yang urung. Nama baik turun', 'buruk'); }
      else if (e.k === 'kucing') { Bunyi.main('meong'); kabar('Kucingnya naik lagi ke mesin'); }
      else if (e.k === 'borong') { Bunyi.main('target'); Platform.getar(1); kabar('Borongan selesai, +' + rp(e.n), 'baik'); }
      else if (e.k === 'dicek') { const b = e.cacat !== e.terima; Bunyi.main(b ? (e.cacat ? 'pas' : 'jadi') : 'gagal'); if (e.cacat) kabar(e.terima ? e.nama + ' protes hasilnya salah, bayar setengah' : e.teliti ? 'Jeli! Operator jadi lebih teliti' : 'Jeli! Kesalahannya ketahuan', e.terima ? 'buruk' : 'baik'); else if (!e.terima) kabar('Padahal sudah benar, pelanggan jadi kesal', 'buruk'); }
      else if (e.k === 'opr') { if (e.id === pilih) jedaAuto = .8; }
      else if (e.k === 'target') { Bunyi.main('target'); kabar('Target tercapai, bonus ' + rp(e.n), 'baik'); }
      else if (e.k === 'stok') kabar((e.darurat ? 'Beli darurat: ' : 'Stok otomatis: ') + STOK[e.jenis].n);
      else if (e.k === 'ralat') { kabar('Ada yang meralat pesanan'); if (e.id === pilih) kunciPanel = ''; }
      else if (e.k === 'tutup') { mini = null; pilih = 0; simpan(); buka('kas'); }
    }
  }

  function hud() {
    const g = Sim.target(S), sdh = Math.min(S.hari[g.k], g.n), tk = g.k + sdh + '/' + g.n, T = $('target');
    if (T.dataset.k !== tk) { const naik = T.dataset.k && T.dataset.k.startsWith(g.k) && sdh > 0; T.dataset.k = tk; T.innerHTML = Art.ikon(g.k === 'rapi' ? 'bintang' : 'tanda') + (sdh >= g.n ? 'Tercapai' : sdh + '/' + g.n); T.className = sdh >= g.n ? 'capai' : ''; T.setAttribute('aria-label', `${g.t}, sudah ${sdh}`); if (naik && !hemat) { void T.offsetWidth; T.classList.add('denyut'); } }
    if (kasLalu !== null && S.kas > kasLalu) { const x = belumPunya().find(x => x.h > kasLalu && x.h <= S.kas); if (x) kabar('Uang cukup untuk ' + kecil(x.n), 'baik'); } kasLalu = S.kas;
    const m = Math.min(540, S.t / Data.LAMA * 540), j = 8 + Math.floor(m / 60), mn = Math.floor(m % 60 / 5) * 5, t = (i, x) => { if ($(i).textContent !== x) $(i).textContent = x; };
    t('hari', 'Hari ' + S.day); t('jam', S.t >= Data.LAMA ? 'Tutup' : String(j).padStart(2, '0') + '.' + String(mn).padStart(2, '0')); t('kas', rp(S.kas));
    const r = Math.round(S.rep); if ($('rep').dataset.r !== String(r)) { $('rep').dataset.r = r; $('rep').innerHTML = [1, 2, 3, 4, 5].map(i => Art.ikon('bintang').replace('<svg', `<svg class="${i <= r ? 'on' : ''}"`)).join(''); $('rep').setAttribute('aria-label', `Nama baik ${r} dari 5`); }
  }
  function gambar() { hias(); antri(); alat(); panel(); besarkan(); hud(); }

  /* ---------- tabungan ---------- */
  const kecil = n => n[0].toLowerCase() + n.slice(1), hiasanBerikut = () => S.cabang && HIASAN[S.hias || 0];
  const belumPunya = () => { const hari = S.day + 1, a = NAIK.filter(x => !S.up[x.k] && (x.dari || 1) <= hari).map(x => ({ n: x.n, h: x.h })); if (!S.cabang) a.push({ n: 'Kios sebelah', h: Data.CABANG }); if (hiasanBerikut()) a.push(hiasanBerikut()); return a.sort((a, b) => a.h - b.h); };
  function kartuTabungan() {
    const a = belumPunya(); if (!a.length) return ''; const x = a.find(x => x.h > S.kas), kas = Math.max(0, S.kas);
    if (!x) return `<div class="lembar tabungan"><h3>Tabungan</h3><p>Uangmu cukup untuk ${kecil(a[a.length - 1].n)}.</p></div>`;
    return `<div class="lembar tabungan"><h3>Tabungan: ${kecil(x.n)}</h3><div class="batang"><i style="width:${Math.round(kas / x.h * 100)}%"></i></div><p>Harga ${rp(x.h)}, kurang ${rp(x.h - S.kas)}${S.kas < 0 ? ' termasuk kas minus' : ''}.</p></div>`;
  }
  const kabarRamai = () => S.arah > 0 ? 'Kemarin hampir semua terlayani. Kabarnya menyebar, jadi hari ini lebih ramai.' : S.arah < 0 ? 'Kemarin banyak yang tidak kebagian. Hari ini agak lebih sepi.' : '';
  const isiKejadian = (g, t) => t.replace('$b', g.b || 40).replace('$n', g.n).replace('$u', rp(g.u || 0));
  const kartuPagi = kj => { const x = PAGI_ACAK[kj.k]; return `<div class="lembar kejadian"><div class="kj">${Art.kejadian(kj.k)}<div><h3>${x.j}</h3><p>${x.i}</p></div></div>${x.b ? `<p><b>${x.b}</b></p>` : ''}${x.pilih ? `<div class="opsi">${x.pilih.map((n, i) => `<button data-p="${i}" aria-pressed="${kj.pilih === i}" ${i && S.kas < x.h ? 'disabled' : ''}><b>${n}</b><small>${x.d[i]}</small></button>`).join('')}</div>` : ''}</div>`; };

  /* ---------- layar penuh ---------- */
  function buka(k, x) { layar = k; if (mini) mini.tekan = false; const L = $('layar'); L.hidden = false; L.className = 'l-' + k; $('game').classList.add('henti'); $('game').inert = true; Platform.bilah(false); const sama = L.dataset.k === k, y = sama ? L.scrollTop : 0, fok = sama && L.contains(document.activeElement) ? document.activeElement : null, pil = fok && (fok.id ? '#' + fok.id : ['s', 'n', 'o', 'p'].filter(q => fok.dataset[q]).map(q => `[data-${q}="${fok.dataset[q]}"]`)[0]); if (!sama) tGanti = performance.now(); L.dataset.k = k; L.innerHTML = `<div class="isi">${LAYAR[k](x)}</div>`; const jd = L.querySelector('h1,h2'); L.setAttribute('aria-label', jd ? jd.textContent : 'Jilid Kilat'); if (!sama) L.focus({ preventScroll: true }); L.scrollTop = y; (PASANG[k] || (() => {}))(x); if (pil) { const e = L.querySelector(pil); if (e) e.focus({ preventScroll: true }); } }
  function tutupLayar() { layar = null; $('layar').hidden = true; $('layar').innerHTML = ''; $('layar').dataset.k = ''; $('game').classList.remove('henti'); $('game').inert = false; Platform.bilah(true); akhir = 0; kunciPanel = kunciAlat = kunciHias = ''; mini = null; gambar(); }
  const saklar = (id, on, n, d) => `<button class="saklar" id="${id}" aria-pressed="${!!on}"><span>${n}<small>${d}</small></span><i></i></button>`;
  const baris = (n, v, k) => v ? `<div><dt>${n}</dt><dd class="${k || ''}">${rp(v)}</dd></div>` : '';

  const rata = () => { const a = S.riwayat.slice(-3); return a.length ? a.reduce((x, y) => x + y.layan, 0) / a.length : 12; };
  const modal = uu => uu.k === 'etalase' ? Math.ceil(uu.h / (rata() * .45 * 3375)) : 0; // perkiraan balik modal hanya untuk yang bisa dihitung jujur
  const hasilUji = () => `Jilid Kilat, hasil uji\nHari dicapai: ${S.day}${S.fase === 'tutup' ? ' (selesai)' : ''}\nWaktu main: ${Math.round(S.stat.main / 60)} menit permainan\nDilayani: ${S.stat.layan}, rapi: ${S.stat.rapi}, pergi: ${S.stat.pergi}\nMode santai: ${S.santai ? 'ya' : 'tidak'}\nPeningkatan: ${Object.keys(S.up).join(', ') || 'belum ada'}\nKios kedua: ${S.cabang ? 'hari ' + S.cabang : 'belum'}\nKeramaian: ${S.ramai.toFixed(2)}, urung masuk: ${S.stat.urung}\nVersi: 2\nKejadian yang paling diingat:\nBagian paling seru:\nBagian paling membosankan:\nMau main lagi besok? (ya/tidak):`;

  const tugasOpr = () => `<div class="seg" role="group" aria-label="Tugas operator"><button data-o="mesin" aria-pressed="${S.opr.tugas === 'mesin'}">Operator jaga mesin</button><button data-o="jilid" aria-pressed="${S.opr.tugas === 'jilid'}">Operator menjilid</button></div>`;
  const penuh = k => k === 'toner' && S.toner > 150;
  const LAYAR = {
    judul: x => `<div class="pos">${Art.kios(x ? S.up : { cat: 1, plang: 1, kursi: 1, etalase: 1 }, x && S.cabang, 1)}</div><div class="bawah"><h1 class="baca">Jilid Kilat</h1><p>Kios fotokopi di seberang kampus. Mesin tua, antrean panjang, dan semua orang butuhnya sekarang.</p>${x ? `<button class="utama" id="terus">Lanjutkan hari ${S.day}</button><button class="kedua" id="mulai">Mulai dari awal</button>` : '<button class="utama" id="mulai">Mulai main</button>'}<p class="catatan">Prototipe. Progres tersimpan di perangkat ini.</p></div>`,
    pagi: () => {
      const kj = Sim.rencana(S), g = Sim.target(S), p = PAGI[S.day], r = kabarRamai();
      const cerita = p ? `<div class="lembar"><p>Hari ${S.day}</p><h2>${p.j}</h2><p>${p.i}</p><p><b>${p.b}</b></p></div>` : `<div class="lembar"><h2>Hari ${S.day}</h2><p>${r || ['Kampus ramai, mesin sudah panas.', 'Ada pengumuman tugas baru di grup kelas.', 'Pintu baru dibuka, sudah ada yang mengintip.'][S.day % 3]}</p></div>`;
      return `<div class="kiosk ${kj.pagi ? 'boleh-hilang' : ''}">${Art.kios(S.up, S.cabang, 0, S.hias)}</div>${cerita}${kj.pagi ? kartuPagi(kj.pagi) : ''}<div class="lembar"><h3>Target hari ini</h3><p>${g.t}. Bonus ${rp(g.h)}.${g.k === 'rapi' ? ' Rapi berarti tidak ada yang salah dan pelanggan tidak menunggu terlalu lama.' : ''}</p></div><button class="utama tekan lekat" id="buka">Buka kios</button>`; },
    kejadian: () => { const g = Sim.siang(S), x = SIANG_ACAK[g.k]; return `<div class="tengah"><div class="lembar kejadian besar-kj">${Art.kejadian(g.k)}<h2>${x.j}</h2><p>${isiKejadian(g, x.i)}</p><div class="opsi">${x.pilih.map((n, i) => `<button data-p="${i}" ${i && S.kas < x.h ? 'disabled' : ''}><b>${n}</b><small>${isiKejadian(g, x.d[i])}</small></button>`).join('')}</div></div></div>`; },
    pasang: k => { const x = k === 'hiasan' ? HIASAN[S.hias - 1] : NAIK.find(u => u.k === k); return `<div class="tengah"><div class="kiosk utuh p-${k}">${Art.kios(S.up, S.cabang, 0, S.hias)}</div><h2>${x.n} terpasang</h2><p>${x.d}</p></div>`; },
    kas: () => {
      const h = S.hari, l = Sim.laba(S), g = Sim.target(S), n = h.layan + h.pergi + h.urung, lulus = S.day === 6 && S.flag.ratri, lalu = S.riwayat.filter(x => x.d < S.day), rekor = l > 0 && lalu.length > 1 && lalu.every(x => x.laba < l), rapi = h.layan > 2 && h.rapi === h.layan && !h.pergi && !h.urung;
      const hilang = h.pergi - (h.tolak || 0) + h.urung, kewalahan = !S.santai && hilang >= 3 && hilang / n >= .2;
      const kj = Sim.rencana(S), b = PAGI[S.day + 1], besok = kj.pagi ? PAGI_ACAK[kj.pagi.k].j : b ? b.j : 'Belum ada kabar apa-apa';
      return `<div class="lembar hasil-hari"><h2>Tutup kas hari ${S.day}</h2><div class="angka ${l < 0 ? 'min' : 'plus'}"><span>${l < 0 ? 'Rugi' : 'Laba'}</span><b id="laba">${rp(l)}</b></div>${rapi || rekor ? `<div class="cap">${rapi ? 'Semua rapi' : 'Rekor baru'}</div>` : ''}<p>${h.layan} pelanggan dilayani, ${h.rapi} di antaranya rapi.${h.pergi ? ` ${h.pergi} pergi sebelum membayar.` : ''}${h.urung ? ` ${h.urung} urung masuk karena penuh.` : ''}${h.buang ? ` ${h.buang} lembar kertas terbuang.` : ''}${h.upah ? ` Operator menyelesaikan ${h.sendiri || 0} pekerjaan tanpa perlu diperiksa.${h.tangkap || h.lolos ? ` Kesalahannya: ${h.tangkap} kamu tangkap, ${h.lolos} lolos.` : ''}` : ''}${h.gagalBorong ? ' Borongan tidak selesai, nama baik turun.' : ''}</p><p><b>${h.selesai ? 'Target tercapai: ' : 'Target belum tercapai: '}${g.t.toLowerCase()}${h.selesai ? '' : ', baru ' + h[g.k]}.</b></p></div>
      ${kewalahan ? `<div class="lembar"><h3>Hari ini padat sekali</h3><div>${saklar('ssantai', S.santai, 'Mode santai', 'Pelanggan lebih sabar dan jumlah kembalian ditampilkan. Bisa dimatikan lagi di Jeda.')}</div></div>` : ''}<div class="lembar"><dl class="buku">${baris('Cetak', h.cetak)}${baris('Jilid dan laminating', h.jilid)}${baris('Alat tulis', h.atk)}${baris('Tip', h.tip)}${baris('Bonus target', h.hadiah)}${baris('Kertas dan toner', -h.stok, 'min')}${baris('Bahan jilid', -h.bahan, 'min')}${baris('Kembalian kelebihan', -h.lebih, 'min')}${baris('Biaya kejadian', -h.lain, 'min')}${baris('Upah operator', -h.upah, 'min')}${baris('Sewa dan listrik', -h.sewa, 'min')}</dl>${S.kas < 0 ? '<p><b>Kas minus tidak apa-apa. Kios tetap buka dan utangnya tidak berbunga.</b></p>' : ''}${S.day === 1 && l < 0 ? '<p>Hari pertama memang jarang untung.</p>' : ''}</div>${lulus ? `<div class="lembar tokoh">${Art.orang(Data.TOKOH.ratri.rupa, S.flag.ratri === 'lulus' ? 0 : 1)}<p>${S.flag.ratri === 'lulus' ? 'Skripsi Ratri sampai di ruang sidang tepat waktu.' : 'Skripsi Ratri tidak sempat dijilid. Sidangnya diundur seminggu.'}</p></div>` : ''}
      <div class="lembar kejadian"><div class="kj">${kj.pagi ? Art.kejadian(kj.pagi.k) : ''}<div><h3>Kabar untuk besok</h3><p>${besok}.${kj.siang ? ' Siangnya, belum ada yang tahu.' : ''}${S.day >= 7 && n > 4 && S.arah ? (S.arah > 0 ? ' Namamu makin dikenal, jadi lebih ramai.' : ' Agak lebih sepi, kamu bisa mengatur napas.') : ''}</p></div></div></div><button class="utama tekan lekat" id="ketoko">Belanja dan perbaiki kios</button>`; },
    toko: () => {
      const besok = S.day + 1, tk = Sim.tingkat(S), salah = Math.round(Sim.salahRate(S) * 10), stok = k => { const x = STOK[k], n = k === 'toner' ? Math.round(S.toner) + '%' : S.stok[k] + ' lbr', tipis = k === 'toner' ? S.toner < 25 : S.stok[k] < (k === 'A4' ? 150 : 50); return `<button class="stk ${tipis ? 'tipis' : ''}" data-s="${k}" aria-label="Beli ${x.n} ${x.isi}${k === 'toner' ? ' persen' : ' lembar'}, ${rp(x.h)}. Sisa ${n}" ${S.kas < x.h || penuh(k) ? 'disabled' : ''}><b>${k === 'toner' ? 'Toner' : k} +${x.isi}${k === 'toner' ? '%' : ''}</b><small>Sisa ${n}</small><span>${penuh(k) ? 'Penuh' : rp(x.h)}</span></button>`; };
      const barang = x => { const m = modal(x), kunci = (x.dari || 1) > besok; return `<div class="barang"><div><b>${x.n}</b><p>${x.d}${!S.up[x.k] && m && !kunci ? ` Balik modal sekitar ${m} hari.` : ''}</p></div>${S.up[x.k] ? '<span class="punya">Terpasang</span>' : `<button class="harga" data-n="${x.k}" aria-label="Beli ${x.n}, ${rp(x.h)}" ${S.kas < x.h || kunci ? 'disabled' : ''}>${kunci ? 'Buka hari ' + x.dari : rp(x.h)}${!kunci && S.kas < x.h ? `<small>Kurang ${rp(x.h - S.kas)}</small>` : ''}</button>`}</div>`; };
      const cabang = `<div class="barang"><div><b>Kios sebelah</b><p>${S.cabang ? 'Milikmu sejak hari ' + S.cabang + '.' : 'Tujuan akhir prototipe ini. Tidak ada tenggat.'}</p></div>${S.cabang ? '<span class="punya">Milikmu</span>' : `<button class="harga" id="cabang" aria-label="Beli kios sebelah, ${rp(Data.CABANG)}" ${S.kas < Data.CABANG ? 'disabled' : ''}>${rp(Data.CABANG)}${S.kas < Data.CABANG ? `<small>Kurang ${rp(Data.CABANG - S.kas)}</small>` : ''}</button>`}</div>`, bisa = !S.cabang && S.kas >= Data.CABANG, hb = hiasanBerikut();
      const hiasan = !S.cabang ? '' : `<div class="lembar"><h3>Percantik kios</h3><div>${hb ? `<div class="barang"><div><b>${hb.n}</b><p>${hb.d}</p></div><button class="harga" id="hiasi" aria-label="Beli ${hb.n}, ${rp(hb.h)}" ${S.kas < hb.h ? 'disabled' : ''}>${rp(hb.h)}${S.kas < hb.h ? `<small>Kurang ${rp(hb.h - S.kas)}</small>` : ''}</button></div>` : ''}${S.hias ? `<p>Terpasang: ${HIASAN.slice(0, S.hias).map(x => kecil(x.n)).join(', ')}.</p>` : ''}</div></div>`;
      return `<div class="kas-atas"><h2>Belanja malam</h2><b>${rp(S.kas)}</b></div><div class="lembar"><h3>Stok untuk besok</h3><div class="stok3">${stok('A4')}${stok('F4')}${besok >= 4 ? stok('toner') : ''}</div>${saklar('auto', S.auto, 'Beli kertas otomatis', 'Saat stok di bawah 60 lembar, dengan harga biasa.')}</div>${kartuTabungan()}
      <div class="lembar"><h3>Perbaiki kios</h3><div>${bisa ? cabang : ''}${NAIK.filter(x => !S.up[x.k]).sort((a, b) => a.h - b.h).map(barang).join('')}${bisa || S.cabang ? '' : cabang}${NAIK.filter(x => S.up[x.k]).map(barang).join('')}${S.cabang ? cabang : ''}</div></div>${hiasan}
      ${besok >= 4 ? `<div class="lembar"><h3>Operator</h3><div>${saklar('opr', S.opr.on, 'Pekerjakan operator', `${['Masih belajar', 'Sudah cekatan', 'Bisa dipercaya'][tk]}. Upah ${rp(Sim.upah(S))} per hari, salah di sekitar ${salah} dari 10 pesanan. ${tk < 2 ? `Tangkap ${[3, 9][tk] - S.opr.ahli} kesalahan lagi supaya ia naik tingkat dan makin jarang perlu diperiksa.` : `Ia menyelesaikan sekitar ${S.opr.tugas === 'jilid' ? 8 : 4} dari 10 pekerjaan tanpa diperiksa.`}`)}</div>${S.opr.on ? tugasOpr() : ''}</div>` : ''}
      ${S.day >= 3 ? '<button class="kedua" id="uji">Isi hasil uji</button>' : ''}<button class="utama tekan lekat" id="besok">Lanjut ke hari ${besok}</button>`; },
    stok: () => `<div class="kas-atas"><h2>Beli darurat</h2><b>${rp(S.kas)}</b></div><div class="lembar"><p>30% lebih mahal dari belanja malam.</p><div>${['A4', 'F4', 'toner'].filter(k => k === 'A4' || (k === 'F4' ? S.day >= 2 : S.day >= 4)).map(k => `<div class="barang"><div><b>${STOK[k].n}</b><p>Sisa ${k === 'toner' ? Math.round(S.toner) + '%' : S.stok[k] + ' lembar'}. Beli ${STOK[k].isi}${k === 'toner' ? '%' : ' lembar'}.</p></div><button class="harga" data-s="${k}" aria-label="Beli ${STOK[k].n}, ${rp(STOK[k].h * 1.3)}" ${penuh(k) ? 'disabled' : ''}>${penuh(k) ? 'Penuh' : rp(STOK[k].h * 1.3)}</button></div>`).join('')}</div></div><button class="utama tekan" id="balik">Kembali ke meja</button>`,
    jeda: () => `<h2>Jeda</h2><div class="lembar"><p>${Sim.target(S).t}: sudah ${Math.min(S.hari[Sim.target(S).k], Sim.target(S).n)}.${S.borong ? ` Borongan sisa ${S.borong.sisa} lembar.` : ''}</p></div><div class="lembar"><div>${saklar('ssantai', S.santai, 'Mode santai', 'Pelanggan lebih sabar, jumlah kembalian ditampilkan. Berlaku untuk pelanggan berikutnya.')}${saklar('ssuara', u.suara, 'Suara', 'Efek suara mesin dan kasir.')}${saklar('auto', S.auto, 'Beli kertas otomatis', 'Saat stok di bawah 60 lembar, dengan harga biasa.')}</div>${S.opr.on ? tugasOpr() + (S.hari.penuh > S.hari.upah ? `<p>Kalau hari ini dipindah ke mesin, upahnya bertambah ${rp(S.hari.penuh - S.hari.upah)}.</p>` : '') : ''}</div><button class="kedua" id="tutupawal">Tutup kios sekarang</button><button class="kedua" id="uji">Isi hasil uji</button><button class="kedua" id="kejudul">Ke layar judul</button><button class="utama tekan lekat" id="balik">Lanjut main</button>`,
    tamat: () => `<div class="kiosk">${Art.kios(S.up, S.cabang, 0, S.hias)}</div><div class="lembar"><h2>${S.cabang ? 'Kios sebelah jadi milikmu' : 'Seminggu di kios Bude'}</h2><p>${S.stat.layan} pelanggan dilayani dalam ${S.day} hari, ${S.stat.rapi} pesanan rapi.</p><p>${S.cabang ? 'Papan DIJUAL sudah turun, papan namamu sudah naik.' : 'Minggu pertama selesai. Kios sebelah masih dijual, dan kamu boleh main terus tanpa batas hari.'}</p></div><div class="lembar tokoh">${Art.orang(Data.TOKOH.lastri.rupa, 0)}<p>Kalau Budemu lihat, pasti dia pura-pura tidak menangis.</p></div><button class="kedua" id="uji">Isi hasil uji</button><button class="utama tekan lekat" id="ketoko2">Lanjut main</button>`,
    uji: () => `<h2>Hasil uji</h2><div class="lembar"><p>Lengkapi empat baris terakhir, salin, lalu kirim ke pembuat game. Tidak ada data yang terkirim otomatis.</p><textarea id="teksuji" aria-label="Teks hasil uji" rows="15"></textarea><p id="hasilsalin" aria-live="polite"></p></div><div class="dua-tombol tekan"><button class="utama" id="salin">Salin</button><button class="kedua" id="mundur">Kembali</button></div>`,
    yakin: () => '<h2>Mulai dari awal?</h2><div class="lembar"><p>Progres kios yang sekarang akan dihapus dan tidak bisa dikembalikan.</p></div><div class="dua-tombol tekan"><button class="utama" id="hapusya">Hapus dan mulai</button><button class="kedua" id="mundur">Batal</button></div>'
  };
  let asal = null;
  const umum = k => {
    document.querySelectorAll('#layar [data-s]').forEach(b => b.addEventListener('click', () => { if (Sim.beli(S, b.dataset.s, 1, k === 'stok')) { Bunyi.main('koin'); simpan(); buka(k); } }));
    document.querySelectorAll('#layar [data-o]').forEach(b => b.addEventListener('click', () => { S.opr.tugas = b.dataset.o; simpan(); buka(k); }));
    klik('auto', () => { S.auto = !S.auto; simpan(); buka(k); }); klik('uji', () => { asal = k; buka('uji'); }); klik('balik', tutupLayar);
  };
  const mulaiHari = () => { Sim.mulai(S); pilih = 0; kasLalu = null; $('target').dataset.k = ''; elOrang.forEach(e => e.b.remove()); elOrang.clear(); simpan(); tutupLayar(); };
  function hitungNaik() { // laba menghitung naik, hanya sekali saat layar tutup kas pertama dibuka
    const e = $('laba'), l = Sim.laba(S); if (hemat || S.flag.hitung === S.day) return; S.flag.hitung = S.day; const t0 = performance.now();
    (function f(t) { if (!e.isConnected) return; const p = Math.min(1, Math.max(0, (t - t0) / 900)); e.textContent = rp(l * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(f); else if (l > 0) Bunyi.main('lunas'); })(t0);
  }
  const PASANG = {
    judul: x => { klik('terus', () => S.fase === 'buka' ? tutupLayar() : buka(S.fase === 'tutup' ? (S.flag.kas === S.day ? 'toko' : 'kas') : 'pagi')); klik('mulai', () => { if (x) { asal = 'judul'; return buka('yakin'); } S = Sim.baru((Date.now() & 0x7fffffff) || 7); simpan(); buka('pagi'); }); },
    pagi: () => { const L = $('layar'), g = L.querySelector('.boleh-hilang'); if (g && L.firstChild.offsetHeight > L.clientHeight) g.hidden = true; // pilihan pagi lebih penting daripada gambar kios
      document.querySelectorAll('#layar [data-p]').forEach(b => b.addEventListener('click', () => { S.kj.pagi.pilih = +b.dataset.p; Bunyi.main('tekan'); simpan(); buka('pagi'); })); klik('buka', mulaiHari); },
    kejadian: () => document.querySelectorAll('#layar [data-p]').forEach(b => b.addEventListener('click', () => { if (!Sim.jawab(S, +b.dataset.p)) return; Bunyi.main(Sim.padam(S) ? 'padam' : 'tekan'); simpan(); tutupLayar(); })),
    pasang: () => { const t = setTimeout(() => layar === 'pasang' && buka('toko'), hemat ? 1800 : 1500); $('layar').firstChild.addEventListener('click', () => { clearTimeout(t); buka('toko'); }); },
    kas: () => { hitungNaik(); klik('ssantai', e => { S.santai = !S.santai; e.currentTarget.setAttribute('aria-pressed', S.santai); Bunyi.main('tekan'); simpan(); }); klik('ketoko', () => { const t = S.day >= 7 && !S.flag.tamat; S.flag.kas = S.day; if (t) S.flag.tamat = 1; simpan(); yToko = 0; buka(t ? 'tamat' : 'toko'); }); },
    tamat: () => { umum('tamat'); klik('ketoko2', () => buka('toko')); },
    toko: () => { umum('toko'); if (yToko) { $('layar').scrollTop = yToko; yToko = 0; } document.querySelectorAll('#layar [data-n]').forEach(b => b.addEventListener('click', () => { if (Sim.naik(S, b.dataset.n)) { Bunyi.main('target'); Platform.getar(1); simpan(); yToko = $('layar').scrollTop; buka('pasang', b.dataset.n); } }));
      klik('cabang', () => { if (Sim.beliCabang(S)) { Bunyi.main('target'); S.flag.tamat = 1; simpan(); buka('tamat'); } }); klik('hiasi', () => { if (Sim.hiasi(S)) { Bunyi.main('target'); Platform.getar(1); simpan(); yToko = $('layar').scrollTop; buka('pasang', 'hiasan'); } }); klik('opr', () => { S.opr.on = !S.opr.on; simpan(); buka('toko'); }); klik('besok', () => { Sim.besok(S); simpan(); buka('pagi'); }); },
    stok: () => umum('stok'),
    jeda: () => { umum('jeda'); klik('ssantai', () => { S.santai = !S.santai; simpan(); buka('jeda'); }); klik('ssuara', () => { u.suara = !u.suara; Bunyi.set(u.suara); simpan(); buka('jeda'); }); klik('tutupawal', e => { const b = e.currentTarget; if (!b.dataset.ya) { b.dataset.ya = 1; b.textContent = 'Ketuk lagi untuk menutup. Pelanggan di dalam akan pulang.'; tGanti = performance.now(); return; } Sim.tutup(S); peristiwa(); }); klik('kejudul', () => { simpan(); buka('judul', 1); }); },
    uji: () => { $('teksuji').value = hasilUji(); klik('salin', async () => { const ok = await Platform.salin($('teksuji').value); $('hasilsalin').textContent = ok ? 'Tersalin.' : 'Belum bisa menyalin otomatis. Tekan lama teksnya, lalu salin.'; if (!ok) { $('teksuji').focus(); $('teksuji').select(); } }); klik('mundur', () => buka(asal || 'jeda', asal === 'judul' ? 1 : undefined)); },
    yakin: () => { klik('hapusya', () => { S = Sim.baru((Date.now() & 0x7fffffff) || 7); simpan(); buka('pagi'); }); klik('mundur', () => buka('judul', 1)); }
  };

  /* ---------- putaran utama ---------- */
  function bingkai(t) {
    requestAnimationFrame(bingkai); if (!S || layar) { akhir = 0; return; }
    const dt = akhir ? Math.min(.1, (t - akhir) / 1000) : 0; akhir = t;
    sisaLangkah += dt * u.laju; while (sisaLangkah >= .05 && S.fase === 'buka') { Sim.tick(S, .05); sisaLangkah -= .05; }
    gerakMini(dt); peristiwa(); if (layar) return;
    const kj = Sim.siang(S); if (kj && kj.st === 'tanya' && S.fase === 'buka' && !(mini && (mini.tekan || mini.beku)) && performance.now() - tKetuk > 700) { // tunggu jari diam, supaya pilihannya tidak terambil tanpa dibaca
      Bunyi.main('datang'); return buka('kejadian'); }
    if (S.mesin.some(m => !Sim.terhalang(S, m) && (m.cid === -1 || (m.cid && (Sim.cari(S, m.cid) || {}).st === 'cetak')))) { detakLembar += dt; if (detakLembar > .24) { detakLembar = 0; Bunyi.main('lembar'); } }
    jedaAuto -= dt; const c = cust(); if ((!c || !(c.st in PERLU)) && jedaAuto <= 0 && menunggu().length) pilihBerikut(); else if (pilih && !c) pilihOrang(0);
    detakSimpan += dt; if (detakSimpan > 5) { detakSimpan = 0; simpan(); }
    gambar();
  }
  const jeda = () => { if (S && !layar && S.fase === 'buka') { simpan(); buka('jeda'); } else if (S) simpan(); Bunyi.diam(); };
  function kembali() { // tombol Back Android
    if (!layar) { jeda(); return true; }
    if (layar === 'jeda' || layar === 'stok') { tutupLayar(); return true; }
    if (layar === 'kejadian') return true; if (layar === 'pasang') { $('layar').firstChild.click(); return true; }
    if (layar === 'uji' || layar === 'yakin') { $('mundur').click(); return true; }
    return false;
  }

  async function mulai() {
    $('luar').innerHTML = Art.jendela + Art.mobil; $('jeda').innerHTML = Art.ikon('jeda');
    klik('jeda', jeda); klik('laju', () => { u.laju = u.laju === 1 ? 2 : 1; $('laju').textContent = u.laju + 'x'; $('laju').setAttribute('aria-label', 'Kecepatan waktu ' + u.laju + 'x'); $('laju').classList.toggle('on', u.laju === 2); });
    addEventListener('keydown', e => { if (e.key === 'Escape') kembali(); });
    Platform.siklus(jeda, kembali);
    // Ketukan kedua yang mendarat di tombol baru tepat setelah tampilan berganti bukan keinginan pemain.
    for (const i of ['panel', 'layar']) $(i).addEventListener('click', e => { if (e.detail && performance.now() - tGanti < (layar === 'kejadian' ? 600 : 300)) { e.stopPropagation(); e.preventDefault(); } }, true);
    $('game').addEventListener('pointerdown', () => { tKetuk = performance.now(); }, true);
    const hot = window.claude && window.claude.hot; if (hot && hot.snapshot) hot.snapshot(() => S ? { S, u } : {});
    const d = (hot && hot.data && hot.data.S ? hot.data : null) || await Platform.muat();
    try {
      if (d) { // simpanan dari versi lama dilengkapi dengan nilai bawaan
        const b = Sim.baru(1), x = d.S; S = Object.assign({}, b, x); for (const k of ['stok', 'opr', 'stat', 'hari']) S[k] = Object.assign(b[k], x[k]);
        // Target yang sudah dijanjikan versi lama di hari yang sedang berjalan tidak diubah.
        if (!x.tg && S.fase !== 'pagi' && S.day > Data.TARGET.length) { const r = S.riwayat.filter(q => q.d < S.day).slice(-3), n = Math.max(8, Math.min(40, Math.round(r.reduce((j, q) => j + q.layan, 0) / Math.max(1, r.length)) + 1)); S.tg = { d: S.day, g: { t: 'Layani ' + n + ' pelanggan', k: 'layan', n, h: 30000 } }; }
        u = Object.assign(u, d.u, { laju: 1 }); Bunyi.set(u.suara);
      }
      buka('judul', d ? 1 : 0);
    } catch (e) { S = null; buka('judul', 0); }
    requestAnimationFrame(bingkai);
  }
  // Dipakai uji otomatis di test/, tidak memengaruhi permainan.
  window.__jk = { get S() { return S; }, get pilih() { return pilih; }, get mini() { return mini; }, get layar() { return layar; }, get siap() { return performance.now() - tGanti > (layar === 'kejadian' ? 620 : 310); }, set laju(x) { u.laju = x; } };
  mulai();
}
