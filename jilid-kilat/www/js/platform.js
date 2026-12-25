/* Satu-satunya berkas yang tahu bedanya web dan Android (Capacitor). */
(function (root) {
  'use strict';
  const KUNCI = 'jilid-kilat-v1';
  const cap = root.Capacitor && root.Capacitor.isNativePlatform && root.Capacitor.isNativePlatform() ? root.Capacitor : null;
  const P = n => (cap && cap.Plugins && cap.Plugins[n]) || null;
  const Platform = {
    android: !!cap,
    simpan(o) {
      const s = JSON.stringify(o);
      try { localStorage.setItem(KUNCI, s); } catch (e) { /* mode privat: permainan tetap jalan tanpa simpanan */ }
      const p = P('Preferences'); if (p) p.set({ key: KUNCI, value: s }).catch(() => {});
    },
    async muat() {
      // Tiap sumber dicoba sendiri, supaya simpanan yang rusak tidak menutupi yang masih sehat.
      const p = P('Preferences');
      for (const ambil of [async () => p && (await p.get({ key: KUNCI })).value, async () => localStorage.getItem(KUNCI)])
        try { const o = JSON.parse(await ambil()); if (o && o.S && o.S.v === 1 && Number.isFinite(o.S.kas) && Array.isArray(o.S.cust)) return o; } catch (e) { /* coba sumber berikutnya */ }
      return null;
    },
    getar(kuat) {
      const h = P('Haptics');
      if (h) h.impact({ style: kuat ? 'HEAVY' : 'LIGHT' }).catch(() => {});
      else if (navigator.vibrate) try { navigator.vibrate(kuat ? 40 : 12); } catch (e) { /* tidak didukung */ }
    },
    /* Warna ikon jam dan baterai. gelap = latar di belakangnya gelap. */
    bilah(gelap) { const b = P('SystemBars'); if (b) b.setStyle({ style: gelap ? 'DARK' : 'LIGHT' }).catch(() => {}); },
    /* onJeda: aplikasi ke latar belakang. onKembali: tombol Back Android, balikan true bila sudah ditangani. */
    siklus(onJeda, onKembali) {
      document.addEventListener('visibilitychange', () => { if (document.hidden) onJeda(); });
      root.addEventListener('pagehide', onJeda);
      const a = P('App'); if (!a) return;
      a.addListener('pause', onJeda);
      a.addListener('backButton', () => { if (!onKembali()) a.minimizeApp ? a.minimizeApp() : a.exitApp(); });
    },
    async salin(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { return false; } }
  };
  root.Platform = Platform;
})(window);
