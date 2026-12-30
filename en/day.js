/* Realm & Runes — gün döngüsü: şafak, gündüz, gün batımı, gece. Sahnenin üstünde çarpımlı bir ışık katmanı */
(function () {
const D = window.Day = {}, MODES = ['oto', 'gun', 'aksam', 'gece', 'hizli'], K = 1 / 3; let m = 'oto', c, g, W = 0, H = 0; const h0 = Date.now(), t0 = performance.now();
try { const v = localStorage.getItem('rr-day'); if (MODES.includes(v)) m = v; } catch (e) {}
/* saat: [kırmızı, yeşil, mavi, ışıkların gücü] */
const F = [[0, .40, .47, .76, 1], [5, .42, .49, .77, 1], [5.9, .60, .56, .74, .7], [6.6, .98, .77, .70, .25], [7.6, 1, .92, .83, 0], [9, 1, 1, 1, 0], [16, 1, 1, 1, 0], [17.4, 1, .93, .80, 0], [18.5, 1, .82, .60, .2], [19.3, 1, .70, .58, .55], [20.1, .72, .58, .72, .9], [21, .46, .50, .77, 1], [22, .40, .47, .76, 1], [24, .40, .47, .76, 1]];
D.mode = v => { if (v && MODES.includes(v)) { m = v; try { localStorage.setItem('rr-day', v); } catch (e) {} } return m; };
D.hour = () => { if (m === 'gun') return 12; if (m === 'aksam') return 19; if (m === 'gece') return 23; const d = new Date(), h = d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600; return m === 'hizli' ? (16 + (performance.now() - t0) / 5000) % 24 : h; };
D.now = () => D.at(D.hour()); D.spr = k => spr(k);
D.at = h => { let i = 1; while (F[i][0] < h) i++; const a = F[i - 1], b = F[i], f = (h - a[0]) / (b[0] - a[0] || 1), q = j => a[j] + (b[j] - a[j]) * f; return { h, r: q(1), g: q(2), b: q(3), n: q(4) }; };
D.night = () => D.now().n > .55;
/* ışık topları */
const S = {}, COL = { warm: [255, 186, 104], fire: [255, 140, 58], white: [255, 255, 255], green: [96, 255, 128], cyan: [110, 255, 226], moon: [150, 180, 235] };
const spr = k => { if (S[k]) return S[k]; const q = document.createElement('canvas'); q.width = q.height = 64; const x = q.getContext('2d'), r = x.createRadialGradient(32, 32, 0, 32, 32, 32), o = COL[k].join(); (k === 'white' ? [[0, 1], [.62, 1], [1, 0]] : [[0, 1], [.22, .8], [.5, .36], [.78, .09], [1, 0]]).forEach(([p, a]) => r.addColorStop(p, `rgba(${o},${a})`)); x.fillStyle = r; x.fillRect(0, 0, 64, 64); return S[k] = q; };
D.begin = (w, h) => { c = c || document.getElementById('lt'); if (!c) return null; const s = D.now(), off = Math.min(s.r, s.g, s.b) > .985; if (c.hidden !== off) c.hidden = off; if (off) return null; W = Math.ceil(w * K); H = Math.ceil(h * K); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; g = null; } g = g || c.getContext('2d'); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = `rgb(${s.r * 255 | 0},${s.g * 255 | 0},${s.b * 255 | 0})`; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'lighter'; return s; };
D.glow = (k, x, y, r, a, sq = 1) => { x *= K; y *= K; r *= K; if (a <= .01 || x + r < 0 || y + r < 0 || x - r > W || y - r > H) return; g.globalAlpha = Math.min(1, a); g.drawImage(spr(k), x - r, y - r * sq, r * 2, r * 2 * sq); };
})();
