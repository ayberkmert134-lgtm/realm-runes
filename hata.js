/* Realm & Runes — oyunda çıkan hataları sunucuya bildirir. Oyuncu adı, mesaj ya da şifre gönderilmez */
(function () {
const V = window.RR_V = '4b4d9bb', C = window.RR_CFG || { url: 'https://lkfifjdlbwicdlhegupb.supabase.co', key: 'sb_publishable_QE7uLy_6vYBsv_lzylhITw_eZwiKrjc' }, S = new Set(); let L = [], t = 0, n = 0;
/* arama ve denetim robotları gerçek oyuncu değildir */ if (/bot\b|Claude-|Read-Aloud|HeadlessChrome|\(compatible;|; compatible;/i.test(navigator.userAgent)) { window.RR_hata = () => {}; return; }
const skip = /süre doldu: |Failed to start the audio device|ResizeObserver loop|^Script error|Failed to fetch|Load failed|NetworkError|network connection|AbortError|aborted|The operation was|NotAllowedError|play\(\) request/i, ext = /(chrome|moz|safari-web)-extension:/;
function send() { const l = L; L = []; if (!l.length) return; try { fetch(C.url + '/functions/v1/oyun', { method: 'POST', keepalive: true, headers: { apikey: C.key, 'content-type': 'application/json' }, body: JSON.stringify({ op: 'hata', v: V, ek: innerWidth + 'x' + innerHeight + '@' + (window.devicePixelRatio || 1), l }) }).catch(() => {}); } catch (e) {} }
const add = window.RR_hata = (m, s, w) => { m = String(m || '').slice(0, 300); s = String(s || '').slice(0, 1500); if (!m || n >= 6 || skip.test(m) || ext.test(s + m)) return; const k = m + s.slice(0, 160); if (S.has(k)) return; S.add(k); n++; L.push({ m, s, w: String(w || '').slice(0, 40) }); clearTimeout(t); t = setTimeout(send, 1200); };
addEventListener('error', e => { if (e.message) add(e.message, (e.error && e.error.stack) || `${e.filename}:${e.lineno}:${e.colno}`, 'hata'); });
addEventListener('unhandledrejection', e => { const r = e.reason; if (r instanceof Error) add(r.name + ': ' + r.message, r.stack, 'söz'); });
/* küçük sahneler kapanınca kendini toparlar; yalnız ana 3D sahne bildirilir */ addEventListener('webglcontextlost', e => !document.hidden && e.target && e.target.id === 'g3' && add('3D çizim kapandı', '', e.target && e.target.id || 'webgl'), true);
for (const f of ['warn', 'error']) { const o = console[f]; console[f] = function (...a) { try { const e = a.find(x => x instanceof Error); if (e) add(e.name + ': ' + e.message, e.stack, String(a[0] === e ? f : a[0])); else if (typeof a[0] === 'string' && typeof a[1] === 'string' && a[1]) add(/* adın yanında sebep de gider */ a.slice(1).filter(x => x !== '' && /^(string|number)$/.test(typeof x)).join(' · '), '', a[0]); } catch (x) {} return o.apply(this, a); }; }
addEventListener('pagehide', send);
})();
