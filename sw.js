/* Realm & Runes — bildirimleri gösterir; oyun ekrandayken sessiz kalır */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => { let m = {}; try { m = e.data.json(); } catch (x) {} e.waitUntil((async () => {
  const L = await self.clients.matchAll({ type: 'window', includeUncontrolled: true }); if (!m.x && L.some(c => c.visibilityState === 'visible')) return;
  const o = { body: m.b || '', icon: 'ikon-192.png', badge: 'rozet.png', tag: 'rr-' + (m.k || 'x'), renotify: true, lang: 'tr', data: { g: m.g || '' }, vibrate: m.k === 'a' ? [220, 90, 220, 90, 340] : [160] }; if (/^b-[a-z]+$/.test(m.i || '')) o.image = m.i + '.jpg';
  await self.registration.showNotification(m.t || 'Realm & Runes', o); })()); });
self.addEventListener('notificationclick', e => { e.notification.close(); const g = (e.notification.data || {}).g || ''; e.waitUntil((async () => { const L = await self.clients.matchAll({ type: 'window', includeUncontrolled: true }); for (const c of L) if ('focus' in c) { await c.focus(); c.postMessage({ rr: g }); return; } await self.clients.openWindow('./' + (g ? '#' + g : '')); })()); });
