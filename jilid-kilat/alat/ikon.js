// Membuat ikon dan layar pembuka Android dari SVG. Jalankan: node alat/ikon.js
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const RES = path.join(__dirname, '../android/app/src/main/res');
// Kotak 108: isi penting berada di lingkaran aman 66 di tengah
const isi = `<g transform="rotate(-8 54 54)"><path d="M36 30h40v52H36z" fill="#2a1f3d" opacity=".22" transform="translate(3 3)"/><path d="M36 30h40v52H36z" fill="#fff"/><path d="M33 27h40v52H33z" fill="#d2352b"/><path d="M33 27h8v52h-8z" fill="#9d221b"/><path d="M60 33L46 55h9l-4 18 16-24h-9l5-16z" fill="#ffd84d"/></g>`;
const svg = (v, bg, bentuk) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v}" width="100%" height="100%">${bg ? (bentuk === 'bulat' ? '<circle cx="54" cy="54" r="36" fill="#5fc9d6"/>' : bentuk === 'kotak' ? '<rect x="18" y="18" width="72" height="72" rx="15" fill="#5fc9d6"/>' : '<rect width="108" height="108" fill="#5fc9d6"/>') : ''}${isi}</svg>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  const tulis = async (f, w, h, s) => { await p.setViewportSize({ width: w, height: h }); await p.setContent(`<body style="margin:0;height:100vh;display:grid;place-items:center;overflow:hidden">${s}</body>`); await p.screenshot({ path: path.join(RES, f), omitBackground: true }); };
  for (const [d, k] of Object.entries({ mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 })) {
    await tulis(`mipmap-${d}/ic_launcher_foreground.png`, 108 * k, 108 * k, svg('0 0 108 108', 0));
    await tulis(`mipmap-${d}/ic_launcher.png`, 48 * k, 48 * k, svg('18 18 72 72', 1, 'kotak'));
    await tulis(`mipmap-${d}/ic_launcher_round.png`, 48 * k, 48 * k, svg('18 18 72 72', 1, 'bulat'));
  }
  for (const d of fs.readdirSync(RES)) { const f = path.join(RES, d, 'splash.png'); if (!fs.existsSync(f)) continue; const x = fs.readFileSync(f), w = x.readUInt32BE(16), h = x.readUInt32BE(20), s = Math.round(Math.min(w, h) * .5); await tulis(path.join(d, 'splash.png'), w, h, `<div style="position:fixed;inset:0;background:#5fc9d6"></div><div style="position:relative;width:${s}px;height:${s}px">${svg('0 0 108 108', 0)}</div>`); }
  await p.setViewportSize({ width: 512, height: 512 }); await p.setContent(`<body style="margin:0">${svg('10 10 88 88', 1)}</body>`); await p.screenshot({ path: path.join(__dirname, 'ikon-play-512.png') });
  await b.close();
})();
