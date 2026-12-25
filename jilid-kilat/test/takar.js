// Ringkasan ekonomi: 60 benih x 16 hari untuk tiap tipe pemain.
const { main } = require('./bot.js');
for (const j of ['santai', 'biasa', 'cekatan']) for (const o of [{}, { opr: 1 }, { santai: 1 }]) {
  let c = [], pd = {}, laba = {}, rm = {};
  for (let s = 1; s <= 60; s++) { const r = main(s, j, 16, o); c.push(r.S.cabang || 99); for (const x of r.log) { (pd[x.d] = pd[x.d] || [0, 0])[0] += x.pergi + x.urung; pd[x.d][1] += x.layan; rm[x.d] = (rm[x.d] || 0) + x.ramai / 60; laba[x.d] = (laba[x.d] || 0) + x.laba / 60; } }
  c.sort((a, b) => a - b); const h = [1, 2, 3, 4, 5, 6, 7, 10, 16];
  console.log(j.padEnd(8), JSON.stringify(o).padEnd(13), 'kios kedua hari', String(c[30]).padStart(2), '| % pergi hari', h.join('/'), '=', h.map(d => (100 * pd[d][0] / (pd[d][0] + pd[d][1])).toFixed(0)).join(' '), '| ramai', h.map(d => rm[d].toFixed(1)).join(' '), '| layan', h.map(d => Math.round(pd[d][1] / 60)).join(' '), '| laba rb', h.map(d => Math.round(laba[d] / 1000)).join(' '));
}
