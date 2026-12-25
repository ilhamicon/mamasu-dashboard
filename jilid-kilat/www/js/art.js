/* Semua gambar digambar dengan kode (SVG). Arah cahaya: kiri atas. Tidak ada aset pihak lain. */
(function (root) {
  'use strict';
  const KULIT = { 1: ['#f3c9a0', '#dfa878'], 2: ['#dba274', '#bd8153'], 3: ['#a86f45', '#8a5631'] };
  const RB = '#2a1f2d', RBT = '#d8d3cf';

  /* Pelanggan, viewBox 0 0 100 132, dilihat dari balik meja. mood: 0 senang, 1 biasa, 2 kesal */
  function orang(r, mood, buru) {
    const [k, kt] = KULIT[r.kulit] || KULIT[2], b = r.baju, rb = r.rambut === 'uban' ? RBT : RB;
    const hij = r.rambut === 'hijab', kain = r.kain || '#8fd3e8';
    let s = '';
    if (r.rambut === 'panjang') s += `<path d="M24 46Q20 14 50 13T76 46L80 92Q50 100 20 92Z" fill="${rb}"/>`;
    if (r.rambut === 'kuncir') s += `<path d="M70 30q22 4 17 34q-3 10-11 6q5-20-9-26z" fill="${rb}"/>`;
    if (r.rambut === 'sanggul') s += `<circle cx="50" cy="12" r="11" fill="${rb}"/>`;
    // badan
    s += `<path d="M8 134Q8 92 34 87L66 87Q92 92 92 134Z" fill="${b}"/><path d="M66 87Q92 92 92 134H74Q78 104 60 87Z" fill="#000" opacity=".13"/>`;
    if (r.batik) s += `<g fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2"><path d="M18 108q6-7 12 0t12 0t12 0t12 0t12 0M14 122q6-7 12 0t12 0t12 0t12 0t12 0t12 0"/></g>`;
    if (r.jaket) s += `<path d="M8 134Q8 92 34 87L45 134ZM92 134Q92 92 66 87L55 134Z" fill="#0d3f73"/><path d="M20 104h9v6h-9z" fill="#ffd84d"/>`;
    if (r.tas) s += `<path d="M25 90l8-3 4 47h-9zM75 90l-8-3-4 47h9z" fill="#3b2f4a"/>`;
    s += `<path d="M40 72h20v16q-10 9-20 0z" fill="${kt}"/>`;
    if (r.dasi) s += `<path d="M38 88l12 8 12-8 2 5-14 10-14-10z" fill="#d2352b"/><path d="M47 98h6l3 24-6 6-6-6z" fill="#d2352b"/>`;
    // kepala
    s += `<path d="M26 44Q26 18 50 18T74 44Q74 78 50 80T26 44Z" fill="${k}"/><path d="M62 21Q74 28 74 44Q74 76 54 80Q68 62 62 21Z" fill="${kt}" opacity=".55"/>`;
    if (!hij) s += `<circle cx="26" cy="50" r="5.5" fill="${k}"/><circle cx="74" cy="50" r="5.5" fill="${kt}"/>`;
    // rambut depan
    s += ({
      pendek: `<path d="M24 46Q20 12 50 11T76 46Q72 32 62 30Q44 34 34 28Q28 36 24 46Z" fill="${rb}"/>`,
      uban: `<path d="M24 48Q22 16 50 14T76 48Q75 34 68 28Q50 22 32 28Q25 34 24 48Z" fill="${rb}"/>`,
      panjang: `<path d="M23 50Q20 12 50 11T77 50Q72 30 50 26Q30 30 23 50Z" fill="${rb}"/>`,
      kuncir: `<path d="M23 46Q20 12 50 11T77 46Q66 34 58 24Q44 38 23 46Z" fill="${rb}"/>`,
      sanggul: `<path d="M23 48Q20 14 50 14T77 48Q70 26 50 26T23 48Z" fill="${rb}"/>`,
      ikal: `<g fill="${rb}"><circle cx="30" cy="30" r="10"/><circle cx="41" cy="20" r="11"/><circle cx="55" cy="18" r="11"/><circle cx="67" cy="26" r="11"/><circle cx="74" cy="38" r="7"/><circle cx="26" cy="41" r="7"/></g>`,
      topi: `<path d="M24 38Q24 10 50 10T76 38Z" fill="#e5533d"/><path d="M22 36q28-7 60 3q3 5-4 5q-28-7-56-2z" fill="#a93526"/>`,
      hijab: `<path fill-rule="evenodd" d="M50 8Q16 8 19 52Q20 84 14 100Q50 118 86 100Q80 84 81 52Q84 8 50 8ZM50 23Q69 23 69 47Q69 74 50 76Q31 74 31 47Q31 23 50 23Z" fill="${kain}"/><path d="M69 47Q69 74 50 76Q56 92 82 101Q80 84 81 52Q82 24 66 13Q71 28 69 47Z" fill="#000" opacity=".12"/>`
    })[r.rambut] || '';
    // wajah
    const al = mood === 2 ? 'M35 42l10 4M65 42l-10 4' : mood === 1 ? 'M35 43h10M55 43h10' : 'M35 42q5-4 10 0M55 42q5-4 10 0';
    s += `<path d="${al}" stroke="${RB}" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;
    s += mood === 0 && !buru ? `<g fill="${RB}"><ellipse cx="40" cy="51" rx="3" ry="3.8"/><ellipse cx="60" cy="51" rx="3" ry="3.8"/></g>` : `<g fill="${RB}"><circle cx="40" cy="51" r="3"/><circle cx="60" cy="51" r="3"/></g>`;
    if (r.kaca) s += `<g fill="#fff" fill-opacity=".25" stroke="${RB}" stroke-width="2"><rect x="31" y="44" width="17" height="14" rx="6"/><rect x="52" y="44" width="17" height="14" rx="6"/><path d="M48 50h4"/></g>`;
    if (r.kumis) s += `<path d="M39 64q6-6 11-2q5-4 11 2q-11 4-22 0z" fill="${rb}"/>`;
    s += mood === 0 ? `<path d="M42 65q8 8 16 0z" fill="#8c2f2a"/>` : mood === 1 ? `<path d="M43 67h13" stroke="#8c2f2a" stroke-width="2.6" stroke-linecap="round"/>` : `<path d="M42 70q8-7 16 0" stroke="#8c2f2a" stroke-width="2.6" stroke-linecap="round" fill="none"/>`;
    s += `<g fill="#e5533d" opacity=".28"><circle cx="33" cy="60" r="4.5"/><circle cx="67" cy="60" r="4.5"/></g>`;
    if (buru) s += `<path d="M76 20q7 9 0 13q-7-4 0-13z" fill="#66c6ee"/>`;
    return `<svg viewBox="0 0 100 132" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${r.kecil ? `<g transform="translate(9 26) scale(.82)">${s}</g>` : s}</svg>`;
  }

  /* Pemandangan dari dalam kios: jalan dan kampus di seberang */
  const jendela = `<svg viewBox="0 0 600 330" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fc9d6"/><stop offset="1" stop-color="#ffe7b8"/></linearGradient></defs>
  <rect width="600" height="330" fill="url(#lg)"/><circle cx="470" cy="70" r="34" fill="#fff6d6"/>
  <g fill="#fff" opacity=".85" class="awan"><path d="M60 78q4-22 28-18q12-22 36-8q26-4 24 26z"/><path d="M330 52q4-16 22-13q10-16 28-6q18-2 17 19z"/></g>
  <path d="M0 190Q70 150 150 178T320 160T480 176T600 158V260H0Z" fill="#a9d9c0"/>
  <g><path d="M170 118l130-52 130 52v96H170z" fill="#f7e3c0"/><path d="M160 122l140-58 140 58v10l-140-56-140 56z" fill="#c4573c"/><path d="M300 76v138h130v-90z" fill="#d8b98c" opacity=".5"/>
  <g fill="#6d8fa8"><path d="M190 142h22v28h-22zM224 142h22v28h-22zM354 142h22v28h-22zM388 142h22v28h-22z"/></g><path d="M276 150h48v64h-48z" fill="#7a4a32"/><path d="M296 150h8v64h-8z" fill="#5c3422"/><g fill="#fff8e6"><path d="M262 138h8v76h-8zM330 138h8v76h-8z"/></g><circle cx="300" cy="106" r="13" fill="#fff8e6"/><path d="M300 98v8l6 4" stroke="#7a4a32" stroke-width="2.5" fill="none"/></g>
  <g><path d="M84 214v-52h9v52z" fill="#7a4a32"/><circle cx="88" cy="142" r="34" fill="#4fa36c"/><circle cx="104" cy="152" r="24" fill="#3a8a58"/><path d="M506 214v-52h9v52z" fill="#7a4a32"/><circle cx="510" cy="140" r="36" fill="#4fa36c"/><circle cx="526" cy="152" r="26" fill="#3a8a58"/></g>
  <path d="M0 210h600v26H0z" fill="#e9d3ad"/><path d="M0 234h600v96H0z" fill="#8c8794"/><path d="M0 234h600v7H0z" fill="#6f6a78"/><g fill="#fff3cf"><path d="M20 276h50v7H20zM130 276h50v7h-50zM240 276h50v7h-50zM350 276h50v7h-50zM460 276h50v7h-50zM570 276h50v7h-50z"/></g></svg>`;
  const mobil = `<svg class="mobil" viewBox="-152 210 134 66" aria-hidden="true"><path d="M-150 262v-38q0-12 12-12h74l22 24h14q8 0 8 10v16z" fill="#1f6fd1"/><path d="M-138 220h28v18h-28zM-104 220h28v18h-28zM-70 220h6l14 18h-20z" fill="#dff3f7"/><path d="M-150 248h130v6h-130z" fill="#ffd84d"/><g fill="#2a1f2d"><circle cx="-122" cy="264" r="11"/><circle cx="-46" cy="264" r="11"/></g><g fill="#c9c4cf"><circle cx="-122" cy="264" r="4"/><circle cx="-46" cy="264" r="4"/></g></svg>`;

  /* Mesin fotokopi, viewBox 0 0 150 96 */
  const mesin = (cepat) => `<svg viewBox="0 0 150 96" aria-hidden="true"><path d="M10 90h128v4H10z" fill="#2a1f3d" opacity=".25"/>
  <path d="M20 36h96v54H20z" fill="#f4f1ea"/><path d="M92 36h24v54H92z" fill="#d3cdc4"/><path d="M14 22h108l4 15H12z" fill="#fff"/><path d="M12 37h114v5H12z" fill="#b9b2ab"/>
  <path d="M20 14h72l4 9H16z" fill="${cepat ? '#1f6fd1' : '#8d8791'}"/><path d="M24 24h64v9H22z" fill="#bfeef2"/><path class="cahaya" d="M24 24h9v9h-9z" fill="#fff"/>
  <path d="M96 25h20l2 8H96z" fill="#2a1f3d"/><g fill="#6fe08a"><path d="M99 27h7v4h-7z"/></g><circle cx="112" cy="29" r="2" fill="${cepat ? '#6fe08a' : '#ffb03a'}"/>
  <path d="M28 52h56v13H28zM28 69h56v13H28z" fill="#e2dcd2"/><path d="M48 57h16v3H48zM48 74h16v3H48z" fill="#8d8791"/>
  <path d="M116 58h26l4 7h-30z" fill="#b9b2ab"/><g class="keluar"><path d="M112 50h26v9h-26z" fill="#fff" stroke="#c9c4cf"/></g></svg>`;

  /* Kios tampak depan. Berubah sesuai peningkatan yang dimiliki. viewBox 0 0 400 250 */
  function kios(up, cabang, judul, hias) {
    const c1 = up.cat ? '#e5533d' : '#b98d78', c2 = up.cat ? '#b93a28' : '#96705e', dd = up.cat ? '#ffeec2' : '#ddceb4';
    let s = `<rect x="-700" y="-900" width="1800" height="1150" fill="#7fd3dc"/><path d="M-700 110Q-500 70 -330 104T0 120Q60 92 130 112T280 100T400 112Q560 84 720 108T1100 100V250H-700Z" fill="#a9d9c0"/><circle cx="346" cy="40" r="20" fill="#fff6d6"/><g fill="#fff" opacity=".9"><path d="M24 46q3-14 18-12q8-14 24-5q16-2 15 17z"/></g>
    <path d="M-700 206h1800v44H-700z" fill="#8c8794"/><path d="M-700 200h1800v10H-700z" fill="#e9d3ad"/>`;
    // kios sebelah
    s += `<g transform="translate(286 0)"><path d="M0 104h100v98H0z" fill="${cabang ? '#ffeec2' : '#cfc7bd'}"/><path d="M-6 92h112v14H-6z" fill="${cabang ? '#1f6fd1' : '#9b938c'}"/>${cabang ? `<path d="M12 122h76v52H12z" fill="#5b3a4a"/><path d="M12 160h76v14H12z" fill="#ffd84d"/><path d="M16 66h68v24H16z" fill="#ffd84d"/><text x="50" y="83" font-size="13" text-anchor="middle" fill="#2a1f3d" font-family="Lilita One,sans-serif">KIOS DUA</text>` : `<g fill="#a89f97"><path d="M12 122h76v8H12zM12 133h76v8H12zM12 144h76v8H12zM12 155h76v8H12zM12 166h76v8H12zM12 177h76v8H12zM12 188h76v14H12z"/></g><g transform="rotate(-6 50 150)"><path d="M22 140h56v20H22z" fill="#fff"/><text x="50" y="154" font-size="11" text-anchor="middle" fill="#d2352b" font-family="Lilita One,sans-serif">DIJUAL</text></g>`}</g>`;
    // badan kios
    s += `<path d="M40 74h226v128H40z" fill="${dd}"/><path d="M214 74h52v128h-52z" fill="#000" opacity=".08"/><path d="M56 96h194v70H56z" fill="#5b3a4a"/>`;
    s += up.cat ? `<path d="M56 96h194v70H56z" fill="#ffcf70" opacity=".5"/>` : '';
    s += `<g fill="#8a6472"><path d="M62 112h70v3H62zM62 132h70v3H62z"/></g><g><path d="M66 100h7v12h-7z" fill="#ffd84d"/><path d="M75 102h7v10h-7z" fill="#5fc9d6"/><path d="M84 100h7v12h-7z" fill="#f06d9b"/><path d="M66 121h18v11H66zM88 119h16v13H88z" fill="#fff"/><path d="M108 121h16v11h-16z" fill="#f2a516"/></g>`;
    // mesin
    const ms = (x) => `<g transform="translate(${x} 128)"><path d="M0 8h40v30H0z" fill="#f4f1ea"/><path d="M28 8h12v30H28z" fill="#d3cdc4"/><path d="M-3 0h46v9H-3z" fill="${up.cepat ? '#1f6fd1' : '#8d8791'}"/></g>`;
    s += `<g class="n-cepat">${ms(146)}</g>` + (up.mesin2 ? `<g class="n-mesin2">${ms(200)}</g>` : '');
    s += `<path d="M48 164h210v12H48z" fill="${c1}"/><path d="M52 176h202v26H52z" fill="${c2}"/>`;
    if (up.etalase) s += `<g class="n-etalase"><path d="M62 140h64v25H62z" fill="#dff6f8" opacity=".9"/><path d="M62 151h64v2H62z" fill="#8fb9c0"/><g stroke-width="3" stroke-linecap="round"><path d="M68 149v-5M74 149v-5" stroke="#1f6fd1"/><path d="M80 149v-5M86 149v-5" stroke="#d2352b"/></g><path d="M94 143h12v7H94zM68 155h14v7H68zM88 155h14v7H88z" fill="#ffd84d"/></g>`;
    if (up.qr) s += `<g class="n-qr"><path d="M134 142h20v22h-20z" fill="#fff" stroke="#2a1f3d" stroke-width="1.5"/><path d="M137 145h6v6h-6zM145 145h6v6h-6zM137 153h6v6h-6zM146 154h4v4h-4z" fill="#2a1f3d"/></g>`;
    if (up.kipas) s += `<g class="n-kipas"><path d="M178 96v9" stroke="#2a1f3d" stroke-width="3"/><path d="M150 106q14-6 27 0q14-6 28 0q-14 6-28 1q-14 5-27-1z" fill="#dff3f7"/></g>`;
    // atap dan tirai
    s += `<path d="M34 74l12-22h214l12 22z" fill="${c1}"/><path d="M34 74h238v8H34z" fill="${c2}"/>`;
    let t = ''; for (let i = 0; i < 9; i++) t += `<path d="M${40 + i * 25.2} 82h25.2v7a12.6 9 0 0 1-25.2 0z" fill="${i % 2 ? '#fff8e6' : c1}"/>`; s += t;
    // papan nama
    s += `<path d="M62 14h180v42H62z" fill="#2a1f3d" opacity=".2" transform="translate(4 4)"/><path d="M62 14h180v42H62z" fill="${up.plang ? '#ffd84d' : '#efe3b4'}"/><path d="M66 18h172v34H66z" fill="none" stroke="#d2352b" stroke-width="2.5"/><text x="152" y="44" font-size="${judul ? 25 : 23}" text-anchor="middle" fill="#1f4fa8" font-family="Lilita One,sans-serif">JILID KILAT</text>`;
    if (up.plang) s += `<g class="n-plang" fill="#fff">${[62, 86, 110, 134, 158, 182, 206, 230].map(x => `<circle cx="${x + 6}" cy="14" r="3.4"/><circle cx="${x + 6}" cy="56" r="3.4"/>`).join('')}</g>`;
    if (up.cat) s += `<g class="n-cat"><path d="M36 92q29 16 58 0t58 0t58 0t58 0" fill="none" stroke="#2a1f3d" stroke-width="1.4"/><g fill="#fff3a8">${[50, 65, 80, 108, 123, 138, 166, 181, 196, 224, 239, 254].map(x => `<circle cx="${x}" cy="${x % 58 > 40 || x % 58 < 12 ? 98 : 100}" r="3"/>`).join('')}</g></g>`;
    if (up.kursi) s += [8, 266].map(x => `<g class="n-kursi"><g transform="translate(${x} 176)"><path d="M2 0h20v14H2z" fill="#1f6fd1"/><path d="M0 14h24v5H0z" fill="#174f96"/><path d="M2 19h3v13H2zM19 19h3v13h-3z" fill="#174f96"/></g></g>`).join('');
    const H = [
      [294, 370].map(x => `<g transform="translate(${x} 176)"><path d="M2 14h18l-3 16H5z" fill="#b5532d"/><path d="M0 12h22v5H0z" fill="#d2703f"/><path d="M11 12Q2 8 3 0q8 1 8 9q0-9 9-10q1 9-9 13z" fill="#3f9a5b"/><circle cx="6" cy="-1" r="4" fill="#f06d9b"/><circle cx="17" cy="-2" r="4" fill="#ffd84d"/></g>`).join(''),
      '<path d="M324 176h26l4 30h-34z" fill="#2a1f3d"/><path d="M328 180h18l3 21h-24z" fill="#fff8e6"/><path d="M330 185h13M330 190h15M329 195h11" stroke="#d2352b" stroke-width="2"/>',
      [[279, '#d2352b'], [391, '#1f6fd1']].map(([x, w], i) => `<g${i ? ' transform="translate(785 0) scale(-1 1)"' : ''}><path d="M${x} 36h3v168h-3z" fill="#5b4a3a"/><path d="M${x + 3} 40q14 6 5 24q-7 18 4 36l-9 14z" fill="${w}"/><path d="M${x + 3} 60q6 2 7 8l-7 14z" fill="#ffd84d"/></g>`).join(''),
      '<path d="M312 128h48v20h-48z" rx="4" fill="#2a1f3d"/><path d="M314 130h44v16h-44z" fill="none" stroke="#ff8fb3" stroke-width="2"/><text x="336" y="143" font-size="13" text-anchor="middle" fill="#ffd3e0" font-family="Lilita One,sans-serif">BUKA</text>',
      '<path d="M242 0l5.500 11.500 12.500 1.500-9.300 8.600 2.500 12.400-11.200-6.200-11.200 6.200 2.500-12.400-9.300-8.600 12.500-1.500z" fill="#ffd84d" stroke="#2a1f3d" stroke-width="2" stroke-linejoin="round"/>'
    ];
    for (let i = 0; i < Math.min(hias || 0, H.length); i++) s += `<g class="${i === hias - 1 ? 'n-hiasan' : ''}">${H[i]}</g>`;
    if (judul) s += '<g fill="#fff" opacity=".9"><path d="M176 -62q4-20 26-16q12-20 34-7q24-3 21 23z"/><path d="M30 -112q3-14 18-12q8-14 24-5q16-2 15 17z"/></g>' +
      [[30, 'ratri', 0], [116, 'dimas', 0], [200, 'wignyo', 1]].map(([x, k, m]) => orang(root.Data.TOKOH[k].rupa, m).replace('<svg', `<svg x="${x}" y="152" width="76" height="100"`)).join('');
    return `<svg viewBox="${judul ? '14 -150 276 400' : '0 0 400 250'}" preserveAspectRatio="${judul ? 'xMidYMax meet' : 'xMidYMin slice'}" role="img" aria-label="Kios Jilid Kilat tampak depan">${s}</svg>`;
  }

  const IK = {
    baru: '<path d="M6 3h9l4 4v14H6z" fill="#fff" stroke="#2a1f3d" stroke-width="2"/><path d="M9 11h7M9 15h7" stroke="#2a1f3d" stroke-width="2"/>',
    antre: '<path d="M7 3h10v4l-4 5 4 5v4H7v-4l4-5-4-5z" fill="#ffd84d" stroke="#2a1f3d" stroke-width="2"/>',
    cetak: '<path d="M3 9h18v10H3z" fill="#fff" stroke="#2a1f3d" stroke-width="2"/><path d="M7 3h10v6H7zM7 15h10v6H7z" fill="#5fc9d6" stroke="#2a1f3d" stroke-width="2"/>',
    macet: '<path d="M12 2l11 19H1z" fill="#e5533d" stroke="#2a1f3d" stroke-width="2"/><path d="M12 9v6M12 17.5v1" stroke="#fff" stroke-width="2.6"/>',
    salah: '<circle cx="12" cy="12" r="10" fill="#e5533d" stroke="#2a1f3d" stroke-width="2"/><path d="M8 8l8 8M16 8l-8 8" stroke="#fff" stroke-width="2.6"/>',
    finishing: '<path d="M4 4h13v17H4z" fill="#fff" stroke="#2a1f3d" stroke-width="2"/><path d="M4 4h5v17H4z" fill="#e5533d" stroke="#2a1f3d" stroke-width="2"/>',
    bayar: '<path d="M2 6h20v12H2z" fill="#8fd9a0" stroke="#2a1f3d" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="#fff" stroke="#2a1f3d" stroke-width="2"/>',
    periksa: '<circle cx="10" cy="10" r="7" fill="#fff" stroke="#2a1f3d" stroke-width="2.6"/><path d="M15.500 15.500L22 22" stroke="#2a1f3d" stroke-width="3.6" stroke-linecap="round"/>',
    tanda: '<path d="M5 2h2.500v20H5zM7.500 3.500H20l-3.500 4.500 3.500 4.500H7.500z" fill="currentColor"/>',
    jeda: '<path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/>',
    bintang: '<path d="M12 2l3 7 7 .6-5.400 4.700 1.700 7.200L12 17.600 5.700 21.500l1.700-7.200L2 9.600 9 9z" fill="currentColor"/>'
  };
  const ikon = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${IK[k]}</svg>`;
  const kucing = `<svg class="kucing" viewBox="0 0 90 46" aria-hidden="true"><path d="M74 34q14-2 11-15q-1-6-6-4q3 9-8 11z" fill="#d9771c"/><ellipse cx="50" cy="31" rx="29" ry="14" fill="#f2953a"/><path d="M50 18q3 6 1 11M60 19q3 6 1 11M70 23q2 5 0 9" stroke="#c9660f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M8 18l3-13 9 7h8l9-7 2 13q2 17-15 17T8 18z" fill="#f2953a"/><path d="M12 10l5 4-5 3zM35 10l-5 4 5 3z" fill="#f7c9a0"/><path d="M14 22q3 3 6 0M27 22q3 3 6 0" stroke="#2a1f3d" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M22 26h4l-2 2.500z" fill="#c2473a"/><path d="M30 41q8 4 15 1" stroke="#f7c9a0" stroke-width="5" stroke-linecap="round" fill="none"/></svg>`;
  /* Gambar kecil untuk kejadian harian, viewBox 0 0 160 90 */
  const lbr = (x, y, n) => Array.from({ length: n }, (_, i) => `<rect x="${x + [0, 3, -2, 1][i % 4]}" y="${y - i * 6}" width="54" height="5" rx="1.500" fill="${i % 2 ? '#e6d9bd' : '#cfd9e6'}"/>`).join('') + `<rect x="${x + 21}" y="${y - n * 6 + 5}" width="11" height="${n * 6 + 1}" fill="#e5533d"/>`;
  const KJ = {
    hujan: '<path d="M38 50q-20-2-16-19q4-13 19-10q8-18 28-13q14 3 16 15q17-3 20 11q2 15-16 16z" fill="#8a94a6"/><path d="M38 50q-20-2-16-19q30 14 83 3q2 15-16 16z" fill="#6f798c"/><g stroke="#4aa3e0" stroke-width="4" stroke-linecap="round"><path d="M42 60l-5 14M60 60l-5 14M78 60l-5 14M96 60l-5 14M51 74l-3 9M87 74l-3 9"/></g>',
    pesaing: '<path d="M30 12v70M130 12v70" stroke="#7a4a32" stroke-width="5"/><path d="M26 18q54 14 108 0v40q-54 14-108 0z" fill="#1d7a41"/><path d="M26 50q54 14 108 0v8q-54 14-108 0z" fill="#14582e"/><text x="80" y="42" font-size="13" text-anchor="middle" fill="#fff" font-family="Lilita One,sans-serif">FOTOKOPI</text><text x="80" y="56" font-size="13" text-anchor="middle" fill="#ffd84d" font-family="Lilita One,sans-serif">TERMURAH</text>',
    tawar: '<path d="M38 26h84q8 0 8 8v38q0 8-8 8H38q-8 0-8-8V34q0-8 8-8z" fill="#8a5a2b"/><path d="M30 40h100v32q0 8-8 8H38q-8 0-8-8z" fill="#a86f38"/><path d="M104 50h30v18h-30q-8 0-8-9t8-9z" fill="#6e4520"/><circle cx="108" cy="59" r="4" fill="#ffd84d"/><path d="M56 22q8-14 16-6q4-10 14-3" stroke="#b9b2c4" stroke-width="3" fill="none" stroke-linecap="round"/>',
    rewel: '<path d="M40 34h80v48H40z" fill="#f4f1ea"/><path d="M96 34h24v48H96z" fill="#d3cdc4"/><path d="M34 24h92v12H34z" fill="#8d8791"/><path d="M50 48h38v10H50zM50 63h38v10H50z" fill="#e2dcd2"/><path d="M100 40h14v8h-14z" fill="#e5533d"/><g fill="#a7a1b0"><circle cx="58" cy="15" r="8"/><circle cx="70" cy="8" r="7"/><circle cx="82" cy="14" r="6"/></g><path d="M120 60h16l-6 9 8 2-14 13 3-10-8-2z" fill="#ffd84d"/>',
    lampu: '<path d="M80 6v14" stroke="#2a1f3d" stroke-width="4"/><path d="M80 18q24 0 24 24q0 12-10 20v6H66v-6q-10-8-10-20q0-24 24-24z" fill="#8a94a6"/><path d="M80 18q24 0 24 24q0 12-10 20v6H84q14-24-4-50z" fill="#6f798c"/><path d="M68 68h24v5H68zM70 75h20v5H70z" fill="#2a1f3d"/><path d="M72 50l5-10 6 10 5-10" stroke="#d8dde6" stroke-width="3" fill="none"/>',
    borongan: lbr(26, 78, 7) + lbr(84, 78, 11),
    rombongan: '', kucing: `<g transform="translate(30 14) scale(1.15)">${kucing.replace(/<\/?svg[^>]*>/g, '')}</g>`
  };
  const kejadian = k => k === 'rombongan' ? `<svg viewBox="0 0 160 90" aria-hidden="true">${[['ikal', 3, '#f2a516'], ['hijab', 1, '#7a4fb5'], ['pendek', 2, '#1f6fd1'], ['panjang', 1, '#2f9c95'], ['topi', 2, '#e5533d']].map(([r, l, b], i) => orang({ rambut: r, kulit: l, baju: b, kain: '#8fd3e8' }, 0).replace('<svg', `<svg x="${i * 27 - 2}" y="${i % 2 ? 6 : 18}" width="56" height="74"`)).join('')}</svg>` : `<svg viewBox="20 0 120 90" aria-hidden="true">${KJ[k] || ''}</svg>`;
  root.Art = { kucing, kejadian, orang, jendela, mobil, mesin, kios, ikon };
})(window);
