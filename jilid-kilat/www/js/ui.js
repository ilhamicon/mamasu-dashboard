/* Tampilan dan masukan. Aturan main ada di sim.js. */
{
  const $ = i => document.getElementById(i), rp = n => (n < 0 ? '-' : '') + 'Rp' + Math.abs(Math.round(n)).toLocaleString('id-ID');
  const { FIN, NAIK, STOK, UANG, PAGI } = Data;
  const WARNA = { 500: '#d9d4dc', 1000: '#e6c78a', 2000: '#7c8794', 5000: '#b07a34', 10000: '#7a4fb5', 20000: '#2b8a57', 50000: '#1f6fd1' };
  let S = null, u = { suara: true, laju: 1 }, pilih = 0, set = null, mini = null, uang = [], layar = null, kunciPanel = '', kunciAlat = '', kunciHias = '', akhir = 0, sisaLangkah = 0, detakSimpan = 0, detakLembar = 0, jedaAuto = 0, tGanti = 0;

  const simpan = () => { if (S) Platform.simpan({ S, u }); };
  const kabar = (t, k) => { const p = document.createElement('p'); p.textContent = t; if (k) p.className = k; $('kabar').append(p); while ($('kabar').children.length > 2) $('kabar').firstChild.remove(); setTimeout(() => p.remove(), 2400); };
  const cust = () => S.cust.find(c => c.id === pilih);
  const PERLU = { macet: 0, bayar: 1, finishing: 2, salah: 2, baru: 3 };
  const urusanOperator = c => S.opr.on && (S.opr.tugas === 'mesin' ? c.st === 'baru' || c.st === 'macet' : c.st === 'finishing');
  const menunggu = () => S.cust.filter(c => c.st in PERLU && !urusanOperator(c));
  const sentuh = c => { c.pegang = S.t || .01; }; // operator menyingkir selama pemain mengerjakannya sendiri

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
        b.addEventListener('click', () => { Bunyi.main('tekan'); jedaAuto = 2.5; pilihOrang(c.id); }); $('antri').append(b);
        e = { b, bar: b.querySelector('i'), len: b.querySelector('.lencana'), g: b.querySelector('.g'), m: -1, st: '' }; elOrang.set(c.id, e);
      }
      const q = c.sabar / c.max, m = q > .55 ? 0 : q > .27 ? 1 : 2;
      if (e.m !== m) { e.m = m; const t = document.createElement('template'); t.innerHTML = Art.orang(c.rupa, m, c.buru); (e.svg || e.g).replaceWith(t.content.firstChild); e.svg = e.b.querySelector('svg'); e.bar.style.background = ['#59c36a', '#ffb03a', '#ff6a55'][m]; }
      if (e.st !== c.st) { e.st = c.st; e.len.innerHTML = Art.ikon(c.st); e.b.classList.toggle('aksi', c.st in PERLU); e.b.setAttribute('aria-label', c.nama + ', ' + { baru: 'menunggu dilayani', antre: 'antre mesin', cetak: 'sedang dicetak', macet: 'kertas macet', salah: 'cetakan salah', finishing: 'siap dijilid', bayar: 'siap membayar' }[c.st]); }
      e.b.classList.toggle('pilih', c.id === pilih); e.bar.style.transform = `scaleX(${Math.max(0, q).toFixed(3)})`;
    }
    let l = $('adegan').querySelector('.sisa'); if (S.luar && !l) { l = document.createElement('span'); l.className = 'sisa'; $('adegan').append(l); } if (l) { if (S.luar) l.textContent = '+' + S.luar + ' di luar'; else l.remove(); }
    const c = cust(), k = c && c.st === 'baru' ? c.id + c.kata : ''; if ($('kata').dataset.k !== k) { $('kata').dataset.k = k; $('kata').innerHTML = k ? `<p><b>${c.nama}:</b> ${c.kata}</p>` : ''; }
  }

  function alat() {
    const st = S.mesin.map(m => { const c = m.cid && Sim.cari(S, m.cid); return c ? c.id + c.st : '-'; }).join() + !!S.up.cepat + '|' + S.day; const el = $('alat');
    if (st !== kunciAlat) {
      kunciAlat = st; el.className = S.mesin.length > 1 ? 'dua' : '';
      el.innerHTML = S.mesin.map((m, i) => { const c = m.cid && Sim.cari(S, m.cid); return `<button class="mesin ${c && c.st === 'cetak' ? 'jalan' : ''}" id="mesin${i}" data-c="${c ? c.id : 0}">${Art.mesin(S.up.cepat)}<span>${c ? (c.st === 'macet' ? 'Kertas macet!' : c.nama) : 'Mesin kosong'}<span class="bar"><i></i></span></span></button>`; }).join('') +
        `<button class="kotak" id="stok" aria-label="Isi stok"><div id="sA4"><span>A4</span><b></b></div>${S.day >= 2 ? '<div id="sF4"><span>F4</span><b></b></div>' : ''}${S.day >= 4 ? '<div id="sT"><span>Toner</span><b></b></div>' : ''}</button>`;
      S.mesin.forEach((m, i) => $('mesin' + i).addEventListener('click', () => { if (m.cid) { jedaAuto = 2.5; pilihOrang(m.cid); } }));
      $('stok').addEventListener('click', () => buka('stok'));
    }
    S.mesin.forEach((m, i) => { const c = m.cid && Sim.cari(S, m.cid); $('mesin' + i).querySelector('i').style.transform = `scaleX(${c ? Math.min(1, c.prog).toFixed(3) : 0})`; });
    const t = (id, n, b) => { const e = $(id); if (!e) return; const x = e.querySelector('b'); if (x.textContent !== n) x.textContent = n; e.classList.toggle('kurang', b); };
    t('sA4', S.stok.A4 + ' lbr', S.stok.A4 < 40); t('sF4', S.stok.F4 + ' lbr', S.stok.F4 < 25); t('sT', Math.round(S.toner) + '%', S.toner < 15);
  }

  /* ---------- panel kerja ---------- */
  const kepala = (c, t) => `<div class="kepala"><h2>${t}</h2><span>${c.nama}</span></div>`;
  const petunjuk = t => S.stat.layan < 2 && S.day === 1 ? `<p class="petunjuk">${t}</p>` : '';
  const tempel = h => { tGanti = performance.now(); $('panel').innerHTML = h; $('panel').scrollTop = 0; };
  const klik = (id, f) => { const e = $(id); if (e) e.addEventListener('click', f); };

  function panel() {
    const c = cust(), k = c ? [c.id, c.st, c.rang, c.kertas].join() : 'kosong' + (S.cust.length ? 1 : 0) + (S.t > Data.LAMA) + menunggu().length + S.cust.some(urusanOperator); if (k === kunciPanel) return; kunciPanel = k; mini = null;
    if (!c && menunggu().length) return tempel('<div class="kosong"><h2>Berikutnya</h2></div>');
    if (!c && S.cust.some(urusanOperator)) return tempel('<div class="kosong"><h2>Operator yang mengurus</h2><p>Ketuk pelanggan kalau mau mengerjakannya sendiri.</p></div>');
    if (!c) return tempel(`<div class="kosong"><h2>${S.cust.length ? 'Semua sedang dikerjakan' : S.t > Data.LAMA ? 'Kios sudah tutup' : 'Menunggu pelanggan'}</h2><p>${S.cust.length ? 'Ketuk pelanggan untuk melihat pesanannya.' : 'Cek stok kertas selagi sepi.'}</p></div>`);
    ({ baru: pBaru, antre: pTunggu, cetak: pTunggu, macet: pMacet, salah: pSalah, finishing: pFinishing, bayar: pBayar })[c.st](c);
  }

  const nota = (c) => `<div class="nota"><h3>${c.dok}</h3><dl><dt>Asli</dt><dd>${c.hal} hal</dd><dt>Rangkap</dt><dd class="${c.lama ? 'ganti' : ''}">${c.rang}</dd><dt>Kertas</dt><dd>${c.kertas}</dd>${S.day >= 3 ? `<dt>Sisi</dt><dd>${c.sisi === 2 ? 'Bolak-balik' : 'Satu'}</dd>` : ''}${S.day >= 5 ? `<dt>Tinta</dt><dd>${c.warna ? 'Warna' : 'Hitam'}</dd>` : ''}${c.fin ? `<dt>Jilid</dt><dd>${FIN[c.fin].n}</dd>` : ''}</dl></div>`;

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
  function pTunggu(c) { tempel(kepala(c, c.st === 'antre' ? 'Antre mesin' : 'Sedang dicetak') + petunjuk('Mesin jalan sendiri. Sambil menunggu, layani pelanggan lain.') + `<div class="kosong"><p>${c.dok}, ${c.opt.rang} rangkap. ${c.fin ? 'Setelah ini: ' + FIN[c.fin].n.toLowerCase() + '.' : 'Setelah ini langsung bayar.'}</p></div>`); }
  function pSalah(c) {
    const b = []; if (c.opt.rang !== c.rang) b.push(`rangkapnya ${c.opt.rang}, seharusnya ${c.rang}`); if (c.opt.kertas !== c.kertas) b.push(`kertasnya ${c.opt.kertas}, seharusnya ${c.kertas}`); if (c.opt.sisi !== c.sisi) b.push(c.sisi === 2 ? 'seharusnya bolak-balik' : 'seharusnya satu sisi'); if (c.opt.warna !== c.warna) b.push(c.warna ? 'seharusnya warna' : 'seharusnya hitam');
    tempel(kepala(c, 'Cetakannya salah') + `<p>${b.join(', ').replace(/^./, x => x.toUpperCase())}.</p><p>Cetak ulang memakai kertas lagi. Setengah harga lebih cepat, tapi nama baik turun sedikit.</p><div class="dua-tombol tekan"><button class="utama" id="ulang">Cetak ulang</button><button class="kedua" id="diskon">Beri setengah harga</button></div>`);
    klik('ulang', () => { c.set = set = { kertas: c.opt.kertas, sisi: c.opt.sisi, warna: c.opt.warna, rang: c.opt.rang }; Sim.ulang(S, c.id); gambar(); }); klik('diskon', () => { Sim.diskon(S, c.id); gambar(); });
  }

  /* kertas macet: tarik pelan */
  function pMacet(c) {
    mini = { k: 'macet', id: c.id, p: 0, sobek: 0, kali: 0 };
    tempel(kepala(c, 'Kertas macet') + `<p>Tarik kertasnya ke bawah, pelan-pelan. Terlalu cepat, sobek.</p><div class="lorong" id="lorong"><div class="lbr" id="lbr"><span id="lt">Tarik ke bawah</span></div></div><button class="kedua" id="sedikit">Tarik sedikit</button>`);
    const L = $('lbr'), H = () => Math.max(70, $('lorong').clientHeight - 30); let y0 = 0, p0 = 0, yl = 0, tl = 0, pegang = false, cepat = 0;
    const lihat = () => { L.style.transform = `translateY(${(mini.p * H()).toFixed(1)}px)`; };
    const sobek = () => { pegang = false; mini.p = 0; mini.sobek++; c.sabar = Math.min(c.sabar, Math.max(2, c.sabar - 2)); $('lt').textContent = 'Sobek! Lebih pelan'; L.classList.remove('goyang'); void L.offsetWidth; L.classList.add('goyang'); Bunyi.main('sobek'); Platform.getar(1); lihat(); };
    const cek = () => { if (mini && mini.p >= 1) { Bunyi.main('lepas'); Platform.getar(); mini = null; Sim.lepasMacet(S, c.id); jedaAuto = .4; gambar(); } };
    L.addEventListener('pointerdown', e => { pegang = true; cepat = 0; y0 = yl = e.clientY; tl = e.timeStamp; p0 = mini.p; try { L.setPointerCapture(e.pointerId); } catch (x) { /* pointer sudah lepas */ } });
    L.addEventListener('pointermove', e => { if (!pegang || !mini) return; const dt = Math.max(1, e.timeStamp - tl); if (dt >= 12) { const v = (e.clientY - yl) / dt; cepat = cepat * .6 + v * .4; yl = e.clientY; tl = e.timeStamp; if (cepat > .55) return sobek(); } mini.p = Math.max(0, p0 + (e.clientY - y0) / H()); lihat(); cek(); });
    for (const n of ['pointerup', 'pointercancel']) L.addEventListener(n, () => pegang = false);
    klik('sedikit', e => { if (!mini) return; const t = e.timeStamp; if (mini.kali && t - mini.kali < 260) { mini.kali = t; return sobek(); } mini.kali = t; mini.p += .26; Bunyi.main('lembar'); lihat(); cek(); });
  }

  /* finishing: hentikan jarum di zona hijau, atau tahan untuk laminating */
  const BENDA = {
    staples: n => `<svg viewBox="0 0 120 130"><path d="M20 10h84v114H20z" fill="#fff" stroke="#2a1f3d" stroke-width="3"/><path d="M34 40h56M34 54h56M34 68h56M34 82h40" stroke="#b9b2c4" stroke-width="4"/><path d="M28 24l14-7" stroke="${n ? '#6b7280' : '#e5533d'}" stroke-width="${n ? 6 : 3}" stroke-dasharray="${n ? 0 : '4 4'}" stroke-linecap="round"/></svg>`,
    lakban: n => `<svg viewBox="0 0 120 130"><path d="M20 10h84v114H20z" fill="#bfe3f5" stroke="#2a1f3d" stroke-width="3"/><path d="M50 36h40v16H50z" fill="#fff"/><path d="M20 10h18v${n * 57}H20z" fill="#2a1f3d"/><path d="M20 10h18v114H20z" fill="none" stroke="#2a1f3d" stroke-width="3" stroke-dasharray="6 5"/></svg>`,
    hard: n => `<svg viewBox="0 0 120 130"><path d="M14 6h92v120H14z" fill="#7d1f2b" stroke="#2a1f3d" stroke-width="3"/><path d="M14 6h12v120H14z" fill="#5a141d"/><g fill="#ffd84d" opacity="${.15 + n * .28}"><path d="M42 26h48v6H42zM48 38h36v6H48zM58 60l8-10 8 10-8 14zM46 96h40v5H46z"/></g></svg>`,
    laminating: n => `<svg viewBox="0 0 150 100"><path d="M8 40h134v42H8z" fill="#f4f1ea" stroke="#2a1f3d" stroke-width="3"/><path d="M8 66h134v16H8z" fill="#d3cdc4"/><path d="M26 36h98v9H26z" fill="#2a1f3d"/><path d="M46 ${n ? 48 : 6}h58v${n ? 46 : 36}H46z" fill="#ffeec2" stroke="#2a1f3d" stroke-width="3"/><circle cx="68" cy="${n ? 64 : 20}" r="7" fill="#dba274"/></svg>`
  };
  function pFinishing(c) {
    const f = FIN[c.fin], tahan = c.fin === 'laminating', hit = Math.min(c.hit || 0, f.hit - 1);
    const lebar = (S.santai ? 34 : 24) - (c.fin === 'hard' ? 3 : 0), z = 30 + (c.id * 37 % (62 - lebar));
    mini = { k: tahan ? 'tahan' : 'jarum', id: c.id, hit, x: 0, arah: 1, z, lebar, v: (S.santai ? 60 : 88) + (c.fin === 'hard' ? 14 : 0), tekan: false };
    tempel(kepala(c, f.n) + `<p>${f.kerja}${c.rang > 1 ? ` Cukup untuk ${c.rang} rangkap.` : ''}</p><div class="benda" id="benda">${BENDA[c.fin](hit)}</div><div class="ukur" id="ukur"><div class="zona"></div><div class="pas"></div><div class="jarum" id="jarum"></div></div><button class="utama" id="aksi">${tahan ? 'Tahan' : 'Tekan'}</button>`);
    const zona = () => { const a = $('ukur').children; a[0].style.cssText = `left:${mini.z}%;width:${lebar}%`; a[1].style.cssText = `left:${mini.z + lebar * .35}%;width:${lebar * .3}%`; }; zona();
    const nilai = () => {
      if (!mini || mini.hit >= f.hit) return; sentuh(c);
      if (mini.x >= mini.z && mini.x <= mini.z + lebar) {
        c.hit = ++mini.hit; $('aksi').textContent = teks; $('benda').innerHTML = BENDA[c.fin](mini.hit); Bunyi.main('cap'); Platform.getar(1);
        if (mini.hit >= f.hit) { $('aksi').disabled = true; mini.beku = true; setTimeout(() => { if (mini && mini.id === c.id) mini = null; if (Sim.cari(S, c.id) === c && c.st === 'finishing') { Sim.selesaiJilid(S, c.id, 0); if (pilih === c.id && !layar) gambar(); } }, 260); }
        else { mini.z = 12 + (mini.z + 31) % (76 - lebar); zona(); }
      } else { c.meleset++; $('aksi').textContent = 'Meleset, coba lagi'; c.sabar = Math.min(c.sabar, Math.max(2, c.sabar - 1.5)); const g = $('ukur'); g.classList.remove('goyang'); void g.offsetWidth; g.classList.add('goyang'); Bunyi.main('gagal'); }
    };
    const a = $('aksi'), teks = a.textContent;
    if (!tahan) a.addEventListener('pointerdown', e => { e.preventDefault(); nilai(); }), a.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); nilai(); } });
    else {
      const on = () => { if (mini && !mini.beku) { sentuh(c); mini.tekan = true; a.textContent = 'Lepas saat hijau'; } }, off = () => { if (mini && mini.tekan) { mini.tekan = false; a.textContent = 'Tahan'; nilai(); } };
      a.addEventListener('pointerdown', e => { e.preventDefault(); try { a.setPointerCapture(e.pointerId); } catch (x) { /* abaikan */ } on(); }); a.addEventListener('pointerup', off); a.addEventListener('pointercancel', () => { if (mini) mini.tekan = false; a.textContent = teks; });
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

  /* pembayaran */
  function pBayar(c) {
    const harus = c.bayar - c.total, bantu = S.santai || (S.day === 1 && S.stat.layan < 2);
    const rinci = (c.atk ? 'Termasuk alat tulis ' + rp(c.atk) + '. ' : '') + (c.diskon ? 'Setengah harga karena salah cetak.' : '');
    const atas = kepala(c, 'Pembayaran') + `<div class="tagih"><div>Total<b>${rp(c.total)}</b></div><div>${c.qr ? 'Lewat kode QR' : 'Uang pelanggan'}<b>${rp(c.bayar)}</b></div></div>` + (rinci ? `<p>${rinci}</p>` : '');
    if (!harus) { tempel(atas + `<div class="kosong"><p>${c.qr ? 'Pembayaran sudah masuk.' : 'Uangnya pas, tidak perlu kembalian.'}</p></div><button class="utama tekan" id="terima">Terima ${rp(c.bayar)}</button>`); klik('terima', () => kasih(c)); return; }
    tempel(atas + (bantu ? `<p class="petunjuk">Kembaliannya ${rp(harus)}. Ketuk uang sampai jumlahnya pas.</p>` : '') + `<div class="dompet">${UANG.slice().reverse().map(n => `<button data-u="${n}" class="${n <= 1000 ? 'koin' : ''}" style="background:${WARNA[n]}">${n.toLocaleString('id-ID')}</button>`).join('')}<button id="hapus" style="background:#fff;color:var(--ink)">Hapus</button></div>
      <div class="jumlah tekan"><span>Kembalian<br><b id="jml"></b></span><button class="utama" id="terima">Berikan</button></div>`);
    const t = () => { $('jml').textContent = rp(uang.reduce((a, b) => a + b, 0)); }; t();
    $('panel').querySelectorAll('[data-u]').forEach(b => b.addEventListener('click', () => { if (uang.length < 30) uang.push(+b.dataset.u); Bunyi.main('koin'); t(); }));
    klik('hapus', () => { uang.pop(); Bunyi.main('tekan'); t(); }); klik('terima', () => kasih(c));
  }
  function kasih(c) {
    const r = Sim.bayar(S, c.id, uang.reduce((a, b) => a + b, 0));
    if (r.err === 'kurang') { kabar('Kembaliannya kurang ' + rp(r.n), 'buruk'); Bunyi.main('gagal'); Platform.getar(1); return; }
    jedaAuto = .35; if (r.ok && r.lebih) kabar('Kembalian kelebihan ' + rp(r.lebih), 'buruk'); peristiwa(); gambar();
  }

  /* ---------- peristiwa dari simulasi ---------- */
  function peristiwa() {
    for (const e of S.ev.splice(0)) {
      if (e.k === 'datang') Bunyi.main('datang');
      else if (e.k === 'jadi') Bunyi.main('jadi');
      else if (e.k === 'macet') { Bunyi.main('macet'); Platform.getar(1); }
      else if (e.k === 'lunas') { Bunyi.main('lunas'); if (!e.lebih) kabar('+' + rp(e.n) + (e.tip ? ', tip ' + rp(e.tip) : e.rapi ? ', rapi' : ''), 'baik'); }
      else if (e.k === 'pergi') { if (e.id === pilih) jedaAuto = .8; Bunyi.main('pergi'); kabar(e.nama + ' tidak sabar dan pergi', 'buruk'); }
      else if (e.k === 'opr') { if (e.id === pilih) jedaAuto = .8; }
      else if (e.k === 'target') { Bunyi.main('target'); kabar('Target tercapai, bonus ' + rp(e.n), 'baik'); }
      else if (e.k === 'stok') kabar((e.darurat ? 'Operator membeli ' : 'Stok otomatis: ') + STOK[e.jenis].n + (e.darurat ? ' di toko sebelah' : ''));
      else if (e.k === 'ralat') { kabar('Ada yang meralat pesanan'); if (e.id === pilih) kunciPanel = ''; }
      else if (e.k === 'tutup') { mini = null; pilih = 0; simpan(); buka('kas'); }
    }
  }

  function hud() {
    const m = Math.min(540, S.t / Data.LAMA * 540), j = 8 + Math.floor(m / 60), mn = Math.floor(m % 60 / 5) * 5, t = (i, x) => { if ($(i).textContent !== x) $(i).textContent = x; };
    t('hari', 'Hari ' + S.day); t('jam', S.t >= Data.LAMA ? 'Tutup' : String(j).padStart(2, '0') + '.' + String(mn).padStart(2, '0')); t('kas', rp(S.kas));
    const r = Math.round(S.rep); if ($('rep').dataset.r !== String(r)) { $('rep').dataset.r = r; $('rep').innerHTML = [1, 2, 3, 4, 5].map(i => Art.ikon('bintang').replace('<svg', `<svg class="${i <= r ? 'on' : ''}"`)).join(''); $('rep').setAttribute('aria-label', `Nama baik ${r} dari 5`); }
  }
  function gambar() { hias(); antri(); alat(); panel(); hud(); }

  /* ---------- layar penuh ---------- */
  function buka(k, x) { layar = k; const L = $('layar'); L.hidden = false; L.className = 'l-' + k; $('game').classList.add('henti'); Platform.bilah(false); const sama = L.dataset.k === k, y = sama ? L.scrollTop : 0; if (!sama) tGanti = performance.now(); L.dataset.k = k; L.innerHTML = `<div class="isi">${LAYAR[k](x)}</div>`; L.scrollTop = y; (PASANG[k] || (() => {}))(x); }
  function tutupLayar() { layar = null; $('layar').hidden = true; $('layar').innerHTML = ''; $('layar').dataset.k = ''; $('game').classList.remove('henti'); Platform.bilah(true); akhir = 0; kunciPanel = kunciAlat = kunciHias = ''; mini = null; gambar(); }
  const saklar = (id, on, n, d) => `<button class="saklar" id="${id}" aria-pressed="${!!on}"><span>${n}<small>${d}</small></span><i></i></button>`;
  const baris = (n, v, k) => v ? `<div><dt>${n}</dt><dd class="${k || ''}">${rp(v)}</dd></div>` : '';

  const rata = () => { const a = S.riwayat.slice(-3); return a.length ? a.reduce((x, y) => x + y.layan, 0) / a.length : 12; };
  function modal(uu) { // perkiraan balik modal hanya untuk yang bisa dihitung jujur
    if (uu.k === 'etalase') return Math.ceil(uu.h / (rata() * .45 * 3375));
    if (uu.k === 'plang') { const a = S.riwayat.slice(-3); if (a.reduce((x, y) => x + y.pergi, 0) >= a.length) return 0; const l = a.reduce((x, y) => x + Math.max(0, y.laba), 0) / Math.max(1, a.length); return l > 5000 ? Math.ceil(uu.h / ((l + Data.SEWA) * .15)) : 0; }
    return 0;
  }
  const hasilUji = () => `Jilid Kilat, hasil uji\nHari dicapai: ${S.day}${S.fase === 'tutup' ? ' (selesai)' : ''}\nWaktu main: ${Math.round(S.stat.main / 60)} menit permainan\nDilayani: ${S.stat.layan}, rapi: ${S.stat.rapi}, pergi: ${S.stat.pergi}\nMode santai: ${S.santai ? 'ya' : 'tidak'}\nPeningkatan: ${Object.keys(S.up).join(', ') || 'belum ada'}\nKios kedua: ${S.cabang ? 'hari ' + S.cabang : 'belum'}\nBagian paling seru:\nBagian paling membosankan:\nMau main lagi besok? (ya/tidak):`;

  const penuh = k => k === 'toner' && S.toner > 150;
  const LAYAR = {
    judul: x => `<div class="pos">${Art.kios(x ? S.up : { cat: 1, plang: 1, kursi: 1, etalase: 1 }, x && S.cabang, 1)}</div><div class="bawah"><h1 class="baca">Jilid Kilat</h1><p>Kios fotokopi di seberang kampus. Mesin tua, antrean panjang, dan semua orang butuhnya sekarang.</p>${x ? `<button class="utama" id="terus">Lanjutkan hari ${S.day}</button><button class="kedua" id="mulai">Mulai dari awal</button>` : '<button class="utama" id="mulai">Buka kios</button>'}<p class="catatan">Prototipe. Progres tersimpan di perangkat ini.</p></div>`,
    pagi: () => { const p = PAGI[S.day] || { j: 'Hari ' + S.day, i: ['Kampus ramai, mesin sudah panas.', 'Ada pengumuman tugas baru di grup kelas.', 'Langit cerah. Kertas tidak akan lembap hari ini.', 'Pintu baru dibuka, sudah ada yang mengintip.'][S.day % 4], b: S.cabang ? 'Kios kedua sudah jadi milikmu. Sekarang tinggal main sesukamu.' : 'Kios sebelah masih dijual seharga ' + rp(Data.CABANG) + '.' }, g = Sim.target(S); return `<div class="kiosk">${Art.kios(S.up, S.cabang)}</div><div class="lembar">${PAGI[S.day] ? `<p>Hari ${S.day}</p>` : ''}<h2>${p.j}</h2><p>${p.i}</p><p><b>${p.b}</b></p></div><div class="lembar"><h3>Target hari ini</h3><p>${g.t}. Bonus ${rp(g.h)}.</p></div><button class="utama tekan" id="buka">Buka kios</button>`; },
    kas: () => { const h = S.hari, l = Sim.laba(S), lulus = S.day === 6 && S.flag.ratri; return `<h2>Tutup kas hari ${S.day}</h2><div class="lembar"><dl class="buku">${baris('Cetak', h.cetak)}${baris('Jilid dan laminating', h.jilid)}${baris('Alat tulis', h.atk)}${baris('Tip', h.tip)}${baris('Bonus target', h.hadiah)}${baris('Kertas dan toner', -h.stok, 'min')}${baris('Bahan jilid', -h.bahan, 'min')}${baris('Kembalian kelebihan', -h.lebih, 'min')}${baris('Upah operator', -h.upah, 'min')}${baris('Sewa dan listrik', -h.sewa, 'min')}<div class="laba"><dt>${l < 0 ? 'Rugi' : 'Laba'}</dt><dd class="${l < 0 ? 'min' : 'plus'}">${rp(l)}</dd></div></dl></div>
      <div class="lembar"><p>${h.layan} pelanggan dilayani, ${h.rapi} di antaranya rapi.${h.pergi ? ` ${h.pergi} pergi karena terlalu lama menunggu.` : ''}${h.buang ? ` ${h.buang} lembar kertas terbuang.` : ''}</p>${S.kas < 0 ? '<p><b>Kas minus tidak apa-apa. Kios tetap buka dan utangnya tidak berbunga.</b></p>' : ''}${S.day === 1 && l < 0 ? '<p>Hari pertama memang jarang untung.</p>' : ''}</div>${lulus ? `<div class="lembar tokoh">${Art.orang(Data.TOKOH.ratri.rupa, S.flag.ratri === 'lulus' ? 0 : 1)}<p>${S.flag.ratri === 'lulus' ? 'Skripsi Ratri sampai di ruang sidang tepat waktu.' : 'Skripsi Ratri tidak sempat dijilid. Sidangnya diundur seminggu.'}</p></div>` : ''}<button class="utama tekan" id="ketoko">Belanja dan perbaiki kios</button>`; },
    toko: () => {
      const besok = S.day + 1, stok = k => { const x = STOK[k], n = k === 'toner' ? Math.round(S.toner) + '%' : S.stok[k] + ' lembar'; return `<div class="barang"><div><b>${x.n}</b><p>Sisa ${n}. Beli ${x.isi}${k === 'toner' ? '%' : ' lembar'}.</p></div><button class="harga" data-s="${k}" ${S.kas < x.h || penuh(k) ? 'disabled' : ''}>${penuh(k) ? 'Penuh' : rp(x.h)}</button></div>`; };
      return `<div class="kas-atas"><h2>Toko</h2><b>${rp(S.kas)}</b></div><div class="kiosk">${Art.kios(S.up, S.cabang)}</div><div class="lembar"><h3>Stok untuk besok</h3><div>${stok('A4')}${besok >= 2 ? stok('F4') : ''}${besok >= 4 ? stok('toner') : ''}</div>${saklar('auto', S.auto, 'Beli kertas otomatis', 'Saat stok di bawah 60 lembar, dengan harga biasa.')}</div>
      ${besok >= 4 ? `<div class="lembar"><h3>Operator</h3><div>${saklar('opr', S.opr.on, 'Pekerjakan operator', 'Upah ' + rp(Data.UPAH) + ' per hari. Bisa berhenti kapan saja.')}</div>${S.opr.on ? `<div class="seg" role="group" aria-label="Tugas operator"><button data-o="mesin" aria-pressed="${S.opr.tugas === 'mesin'}">Jaga mesin</button><button data-o="jilid" aria-pressed="${S.opr.tugas === 'jilid'}">Jilid</button></div>` : ''}</div>` : ''}
      <div class="lembar"><h3>Perbaiki kios</h3><div>${NAIK.map(x => { const m = modal(x), kunci = (x.dari || 1) > besok; return `<div class="barang"><div><b>${x.n}</b><p>${x.d}${!S.up[x.k] && m && !kunci ? ` Balik modal sekitar ${m} hari.` : ''}</p></div>${S.up[x.k] ? '<span class="punya">Terpasang</span>' : `<button class="harga" data-n="${x.k}" ${S.kas < x.h || kunci ? 'disabled' : ''}>${kunci ? 'Hari ' + x.dari : rp(x.h)}</button>`}</div>`; }).join('')}<div class="barang"><div><b>Kios sebelah</b><p>${S.cabang ? 'Milikmu sejak hari ' + S.cabang + '.' : 'Tujuan akhir prototipe ini. Tidak ada tenggat.'}</p></div>${S.cabang ? '<span class="punya">Milikmu</span>' : `<button class="harga" id="cabang" ${S.kas < Data.CABANG ? 'disabled' : ''}>${rp(Data.CABANG)}</button>`}</div></div></div>
      ${S.day >= 3 ? '<button class="kedua" id="uji">Isi hasil uji</button>' : ''}<button class="utama tekan" id="besok">Lanjut ke hari ${besok}</button>`; },
    stok: () => `<div class="kas-atas"><h2>Toko sebelah</h2><b>${rp(S.kas)}</b></div><div class="lembar"><p>Harga darurat, 30% lebih mahal dari belanja malam.</p><div>${['A4', 'F4', 'toner'].filter(k => k === 'A4' || (k === 'F4' ? S.day >= 2 : S.day >= 4)).map(k => `<div class="barang"><div><b>${STOK[k].n}</b><p>Sisa ${k === 'toner' ? Math.round(S.toner) + '%' : S.stok[k] + ' lembar'}. Beli ${STOK[k].isi}${k === 'toner' ? '%' : ' lembar'}.</p></div><button class="harga" data-s="${k}" ${penuh(k) ? 'disabled' : ''}>${penuh(k) ? 'Penuh' : rp(STOK[k].h * 1.3)}</button></div>`).join('')}</div></div><button class="utama tekan" id="balik">Kembali ke meja</button>`,
    jeda: () => `<h2>Jeda</h2><div class="lembar"><div>${saklar('ssantai', S.santai, 'Mode santai', 'Pelanggan lebih sabar, jumlah kembalian ditampilkan. Berlaku untuk pelanggan berikutnya.')}${saklar('ssuara', u.suara, 'Suara', 'Efek suara mesin dan kasir.')}${saklar('auto', S.auto, 'Beli kertas otomatis', 'Saat stok di bawah 60 lembar, dengan harga biasa.')}</div>${S.opr.on ? `<div class="seg" role="group" aria-label="Tugas operator"><button data-o="mesin" aria-pressed="${S.opr.tugas === 'mesin'}">Operator: mesin</button><button data-o="jilid" aria-pressed="${S.opr.tugas === 'jilid'}">Operator: jilid</button></div>` : ''}</div><button class="kedua" id="tutupawal">Tutup kios sekarang</button><button class="kedua" id="uji">Isi hasil uji</button><button class="kedua" id="kejudul">Ke layar judul</button><button class="utama tekan" id="balik">Lanjut main</button>`,
    tamat: () => `<div class="kiosk">${Art.kios(S.up, S.cabang)}</div><div class="lembar"><h2>${S.cabang ? 'Kios sebelah jadi milikmu' : 'Seminggu di kios Bude'}</h2><p>${S.stat.layan} pelanggan dilayani dalam ${S.day} hari, ${S.stat.rapi} pesanan rapi.</p><p>${S.cabang ? 'Papan DIJUAL sudah turun, papan namamu sudah naik.' : 'Minggu pertama selesai. Kios sebelah masih dijual, dan kamu boleh main terus tanpa batas hari.'}</p></div><div class="lembar tokoh">${Art.orang(Data.TOKOH.lastri.rupa, 0)}<p>Kalau Budemu lihat, pasti dia pura-pura tidak menangis.</p></div><button class="kedua" id="uji">Isi hasil uji</button><button class="utama tekan" id="ketoko2">Lanjut main</button>`,
    uji: () => `<h2>Hasil uji</h2><div class="lembar"><p>Lengkapi tiga baris terakhir, salin, lalu kirim ke pembuat game. Tidak ada data yang terkirim otomatis.</p><textarea id="teksuji" rows="12"></textarea><p id="hasilsalin" aria-live="polite"></p></div><div class="dua-tombol tekan"><button class="utama" id="salin">Salin</button><button class="kedua" id="mundur">Kembali</button></div>`,
    yakin: () => '<h2>Mulai dari awal?</h2><div class="lembar"><p>Progres kios yang sekarang akan dihapus dan tidak bisa dikembalikan.</p></div><div class="dua-tombol tekan"><button class="utama" id="hapusya">Hapus dan mulai</button><button class="kedua" id="mundur">Batal</button></div>'
  };
  let asal = null;
  const umum = k => {
    document.querySelectorAll('#layar [data-s]').forEach(b => b.addEventListener('click', () => { if (Sim.beli(S, b.dataset.s, 1, k === 'stok')) { Bunyi.main('koin'); simpan(); buka(k); } }));
    document.querySelectorAll('#layar [data-o]').forEach(b => b.addEventListener('click', () => { S.opr.tugas = b.dataset.o; simpan(); buka(k); }));
    klik('auto', () => { S.auto = !S.auto; simpan(); buka(k); }); klik('uji', () => { asal = k; buka('uji'); }); klik('balik', tutupLayar);
  };
  const mulaiHari = () => { Sim.mulai(S); pilih = 0; elOrang.forEach(e => e.b.remove()); elOrang.clear(); simpan(); tutupLayar(); };
  const PASANG = {
    judul: x => { klik('terus', () => S.fase === 'buka' ? tutupLayar() : buka(S.fase === 'tutup' ? (S.flag.kas === S.day ? 'toko' : 'kas') : 'pagi')); klik('mulai', () => { if (x) { asal = 'judul'; return buka('yakin'); } S = Sim.baru((Date.now() & 0x7fffffff) || 7); simpan(); buka('pagi'); }); },
    pagi: () => klik('buka', mulaiHari),
    kas: () => klik('ketoko', () => { const t = S.day >= 7 && !S.flag.tamat; S.flag.kas = S.day; if (t) S.flag.tamat = 1; simpan(); buka(t ? 'tamat' : 'toko'); }),
    tamat: () => { umum('tamat'); klik('ketoko2', () => buka('toko')); },
    toko: () => { umum('toko'); document.querySelectorAll('#layar [data-n]').forEach(b => b.addEventListener('click', () => { if (Sim.naik(S, b.dataset.n)) { Bunyi.main('target'); Platform.getar(1); simpan(); buka('toko'); } }));
      klik('cabang', () => { if (Sim.beliCabang(S)) { Bunyi.main('target'); S.flag.tamat = 1; simpan(); buka('tamat'); } }); klik('opr', () => { S.opr.on = !S.opr.on; simpan(); buka('toko'); }); klik('besok', () => { Sim.besok(S); simpan(); buka('pagi'); }); },
    stok: () => umum('stok'),
    jeda: () => { umum('jeda'); klik('ssantai', () => { S.santai = !S.santai; simpan(); buka('jeda'); }); klik('ssuara', () => { u.suara = !u.suara; Bunyi.set(u.suara); simpan(); buka('jeda'); }); klik('tutupawal', e => { const b = e.currentTarget; if (!b.dataset.ya) { b.dataset.ya = 1; b.textContent = 'Ketuk lagi untuk menutup. Pelanggan di dalam akan pulang.'; return; } Sim.tutup(S); peristiwa(); }); klik('kejudul', () => { simpan(); buka('judul', 1); }); },
    uji: () => { $('teksuji').value = hasilUji(); klik('salin', async () => { const ok = await Platform.salin($('teksuji').value); $('hasilsalin').textContent = ok ? 'Tersalin.' : 'Belum bisa menyalin otomatis. Tekan lama teksnya, lalu salin.'; if (!ok) { $('teksuji').focus(); $('teksuji').select(); } }); klik('mundur', () => buka(asal || 'jeda', asal === 'judul' ? 1 : undefined)); },
    yakin: () => { klik('hapusya', () => { S = Sim.baru((Date.now() & 0x7fffffff) || 7); simpan(); buka('pagi'); }); klik('mundur', () => buka('judul', 1)); }
  };

  /* ---------- putaran utama ---------- */
  function bingkai(t) {
    requestAnimationFrame(bingkai); if (!S || layar) { akhir = 0; return; }
    const dt = akhir ? Math.min(.1, (t - akhir) / 1000) : 0; akhir = t;
    sisaLangkah += dt * u.laju; while (sisaLangkah >= .05 && S.fase === 'buka') { Sim.tick(S, .05); sisaLangkah -= .05; }
    gerakMini(dt); peristiwa(); if (layar) return;
    if (S.mesin.some(m => m.cid && (Sim.cari(S, m.cid) || {}).st === 'cetak')) { detakLembar += dt; if (detakLembar > .24) { detakLembar = 0; Bunyi.main('lembar'); } }
    jedaAuto -= dt; const c = cust(); if ((!c || !(c.st in PERLU)) && jedaAuto <= 0 && menunggu().length) pilihBerikut(); else if (pilih && !c) pilihOrang(0);
    detakSimpan += dt; if (detakSimpan > 5) { detakSimpan = 0; simpan(); }
    gambar();
  }
  const jeda = () => { if (S && !layar && S.fase === 'buka') { simpan(); buka('jeda'); } else if (S) simpan(); Bunyi.diam(); };
  function kembali() { // tombol Back Android
    if (!layar) { jeda(); return true; }
    if (layar === 'jeda' || layar === 'stok') { tutupLayar(); return true; }
    if (layar === 'uji' || layar === 'yakin') { $('mundur').click(); return true; }
    return false;
  }

  async function mulai() {
    $('luar').innerHTML = Art.jendela + Art.mobil; $('jeda').innerHTML = Art.ikon('jeda');
    klik('jeda', jeda); klik('laju', () => { u.laju = u.laju === 1 ? 2 : 1; $('laju').textContent = u.laju + 'x'; $('laju').classList.toggle('on', u.laju === 2); });
    addEventListener('keydown', e => { if (e.key === 'Escape') kembali(); });
    Platform.siklus(jeda, kembali);
    // Ketukan kedua yang mendarat di tombol baru tepat setelah tampilan berganti bukan keinginan pemain.
    for (const i of ['panel', 'layar']) $(i).addEventListener('click', e => { if (e.detail && performance.now() - tGanti < 300) { e.stopPropagation(); e.preventDefault(); } }, true);
    const hot = window.claude && window.claude.hot; if (hot && hot.snapshot) hot.snapshot(() => S ? { S, u } : {});
    const d = (hot && hot.data && hot.data.S ? hot.data : null) || await Platform.muat();
    try {
      if (d) { // simpanan dari versi lama dilengkapi dengan nilai bawaan
        const b = Sim.baru(1), x = d.S; S = Object.assign({}, b, x); for (const k of ['stok', 'opr', 'stat', 'hari']) S[k] = Object.assign(b[k], x[k]);
        u = Object.assign(u, d.u, { laju: 1 }); Bunyi.set(u.suara);
      }
      buka('judul', d ? 1 : 0);
    } catch (e) { S = null; buka('judul', 0); }
    requestAnimationFrame(bingkai);
  }
  // Dipakai uji otomatis di test/, tidak memengaruhi permainan.
  window.__jk = { get S() { return S; }, get pilih() { return pilih; }, get mini() { return mini; }, get layar() { return layar; }, get siap() { return performance.now() - tGanti > 310; }, set laju(x) { u.laju = x; } };
  mulai();
}
