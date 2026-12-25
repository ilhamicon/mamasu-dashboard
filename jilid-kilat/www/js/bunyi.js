/* Efek suara disintesis langsung, tanpa berkas audio. */
(function (root) {
  'use strict';
  let ac = null, nyala = true;
  function siap() { if (!nyala) return null; try { ac = ac || new (root.AudioContext || root.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume().catch(() => {}); return ac; } catch (e) { return null; } }
  function nada(f, t, d, tipe, v) { const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t; o.type = tipe || 'triangle'; o.frequency.setValueAtTime(f, s); g.gain.setValueAtTime(v || .12, s); g.gain.exponentialRampToValueAtTime(.0008, s + d); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + d); }
  function desis(t, d, f, v) { const n = Math.floor(ac.sampleRate * d), b = ac.createBuffer(1, n, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / n); const s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; q.type = 'bandpass'; q.frequency.value = f; g.gain.value = v; s.connect(q).connect(g).connect(ac.destination); s.start(ac.currentTime + t); }
  const S = {
    tekan: () => nada(520, 0, .06, 'square', .035), datang: () => { nada(660, 0, .12); nada(880, .09, .16); }, lembar: () => desis(0, .09, 1900, .07),
    jadi: () => { nada(980, 0, .1); nada(980, .13, .12); }, macet: () => { nada(170, 0, .22, 'sawtooth', .09); nada(130, .2, .3, 'sawtooth', .09); }, lepas: () => desis(0, .28, 900, .3),
    cap: () => { desis(0, .06, 320, .5); nada(140, 0, .09, 'sine', .25); }, gagal: () => nada(190, 0, .2, 'square', .06), koin: () => nada(1500, 0, .07, 'triangle', .08),
    lunas: () => { nada(1180, 0, .1); nada(1570, .08, .25); }, pergi: () => { nada(330, 0, .18); nada(247, .16, .3); }, target: () => [523, 659, 784, 1047].forEach((f, i) => nada(f, i * .1, .25)), sobek: () => desis(0, .2, 3200, .4)
  };
  root.Bunyi = { main(k) { if (siap() && S[k]) S[k](); }, set(v) { nyala = !!v; if (!nyala && ac) ac.suspend().catch(() => {}); }, diam() { if (ac) ac.suspend().catch(() => {}); } };
})(window);
