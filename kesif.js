/* Realm & Runes — keşif: haritanın sisi, kâşifler, mağaralar ve keşif ödülleri (kurallar ve kayıt)
   Açılan altıgenler oyuncu kaydında saklanır (ks, 6 bitlik harfler); köylerin ve klanın çevresi kendiliğinden açıktır. */
(function () {
const E = window.E, G = window.G, now = () => Date.now(), rid = () => now().toString(36) + Math.random().toString(36).slice(2, 7), no = t => (G.note(t, 'bad'), false), R = E.RAD, W = 2 * R + 1, N = W * W, AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const K = E.kesif = { N, HIZ: 20, KOY: 7, KLAN: 4, KULE: 6, ESKI: 1798800000000, OD: [[10, 30], [25, 75], [50, 150], [75, 300], [100, 750]] };
K.no = (x, y) => (y + R) * W + x + R; K.oku = s => { const b = new Uint8Array(N); if (typeof s === 'string') for (let i = 0; i < s.length; i++) { const v = AB.indexOf(s[i]); for (let j = 0; j < 6; j++) if (v >> j & 1 && i * 6 + j < N) b[i * 6 + j] = 1; } return b; };
K.yaz = b => { let s = ''; for (let i = 0; i < N; i += 6) { let v = 0; for (let j = 0; j < 6; j++) if (b[i + j]) v |= 1 << j; s += AB[v]; } return s.replace(/A+$/, ''); };
/* daire aç; yeni açılanların sayısı */
K.daire = (b, x, y, r, f) => { let n = 0; for (let j = Math.max(-R, y - r); j <= Math.min(R, y + r); j++) for (let i = Math.max(-R, x - r); i <= Math.min(R, x + r); i++) { const z = K.no(i, j); if (!b[z] && E.dist([i - (j - (j & 1)) / 2, j], E.id(x, y)) <= r) { b[z] = 1; n++; f && f(i, j); } } return n; };
/* kendiliğinden açık yerler: kendi köyleri, klan arkadaşlarının köyleri, klan kuleleri */
K.cevre = (b, o) => { const p = G.P[o] || {}, a = G.allyOf(o), m = a ? G.A[a].m : {}, r0 = K.KOY + ((p.born || 0) < K.ESKI ? 5 : 0); for (const k in G.V) { const v = G.V[k]; if (v.o === o) K.daire(b, ...E.xy(k), v.kind === 'v' ? r0 : 3); else if (v.kind === 'v' && m[v.o]) K.daire(b, ...E.xy(k), K.KLAN); } if (a && G.kuleler) for (const q of G.kuleler(a)) K.daire(b, ...E.xy(q.k), K.KULE); return b; };
let ob = null, oT = 0, oS = ''; /* oyuncunun gördüğü harita */
K.harita = () => { const p = G.P[G.uid]; if (!p) return new Uint8Array(N).fill(1); const s = (p.ks || '').length + (p.ks || '').slice(-8) + p.kn; if (ob && now() - oT < 1500 && oS === s) return ob; oT = now(); oS = s; return ob = K.cevre(K.oku(p.ks), G.uid); };
K.acik = k => { const [x, y] = E.xy(k); return !E.inW(x, y) || !!K.harita()[K.no(x, y)]; };
K.yuzde = () => K.harita().reduce((a, c) => a + c, 0) / N * 100;
/* ---- mağaralar: dünyanın tohumundan çıkar, her pazartesi yeniden dolar ---- */
const mc = {}; K.magara = k => { if (k in mc) return mc[k]; const [x, y] = E.xy(k), s = G.W.seed; return mc[k] = E.tile(x, y, s).k === 'plain' && E.hash(x, y, s + 31) < .024 && E.dist(k, '0_0') > 3 ? 1 + Math.floor(E.hash(x, y, s + 32) * 3) : 0; };
K.MN = ['Fısıltı Mağarası', 'Kristal Kovuk', 'Unutulmuş Mahzen']; K.hepsi = () => { const s = G.W.seed; if (K.L && K.Ls === s) return K.L; const L = []; for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) { const k = E.id(x, y); if (K.magara(k)) L.push(k); } K.Ls = s; return K.L = L; };
const hf = () => E.boss.wk(); K.girdi = (k, p = G.P[G.uid]) => { const m = (p || {}).mg; return !!(m && m.w === hf() && m.l.includes(k)); }; K.var = k => K.magara(k) && !G.V[k];
/* açık, daha girilmemiş mağaralar; yakın olan önce */
K.acikM = () => K.hepsi().filter(k => K.var(k) && K.acik(k) && !K.girdi(k)).sort((a, b) => E.dist(G.cur, a) - E.dist(G.cur, b));
K.odul = (k, o) => { const H = E.hero, h = s => E.hash(...E.xy(k).map((q, i) => q + (i ? hf() : 0)), s + [...o].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7)), d = E.dist(k, '0_0'), t = K.magara(k), b = Math.round((700 + G.popOf(o) * 9 + (R - Math.min(R, d)) * 45) * (.8 + h(1) * .5) / 10) * 10, r = [b, b, b, Math.round(b * .7), 6 + Math.round(h(2) * 14)], it = []; const z = h(3); if (z < .22) it.push(H.gear(h(4), h(5), z < .03 ? 3 : z < .10 ? 2 : 1)); else if (z < .62) it.push(H.pot(h(6))); if (t === 2) r[4] += 12; if (t === 3) for (let i = 0; i < 4; i++) r[i] = Math.round(r[i] * 1.35); return { r, it }; };
/* ---- kâşifler: iki kâşif, 8. seviye Gözcü Kulesi üçüncüyü getirir ---- */
K.say = () => 2 + (G.mine().some(k => E.lv(G.V[k], 'tower') >= 8) ? 1 : 0); K.yolda = () => G.moves().filter(m => m.o === G.uid && ['kes', 'mag', 'ked'].includes(m.k)); K.bos = () => Math.max(0, K.say() - K.yolda().length); K.sure = (a, b) => E.travel(a, b, K.HIZ);
/* kapalı yerlerin en yakın, en çok açacak noktası */
K.oner = from => { const b = K.harita().slice(); for (const m of K.yolda()) if (m.k === 'kes') K.daire(b, ...E.xy(m.to), 4); let best = null, bp = -1; for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) { if (b[K.no(x, y)]) continue; const k = E.id(x, y), d = E.dist(from, k); let n = 0; for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (E.inW(x + i, y + j) && !b[K.no(x + i, y + j)]) n++; const s = n / (d + 7); if (s > bp) { bp = s; best = k; } } return best; };
const git = (k, from, to) => { const t = now(); return G.S.set('moves/' + rid(), { k, o: G.uid, from, to, u: E.zero(), up: E.zero(), tr: G.V[from].tr, dep: t, arr: t + K.sure(from, to) }).then(() => true); };
G.kes = {
  yolla(from, to) { if (from === to) return false; if (!K.bos()) return no('Kâşiflerin hepsi yolda'); if (K.yolda().some(m => m.to === to && m.k === 'kes')) return no('Oraya zaten bir kâşif gidiyor'); return git('kes', from, to); },
  magara(from, k) { if (!K.var(k)) return no('Orada mağara yok'); if (!K.acik(k)) return no('Önce o bölgeyi keşfet'); if (K.girdi(k)) return no('Bu mağaraya bu hafta girdin'); if (K.yolda().some(m => m.to === k && m.k === 'mag')) return no('Oraya zaten bir kâşif gidiyor'); if (!K.bos()) return no('Kâşiflerin hepsi yolda'); return git('mag', from, k); },
  /* harita açma ödülleri */
  odul(i) { const p = G.P[G.uid], q = K.OD[i]; if (!q || (p.ko || []).includes(i)) return false; if (K.yuzde() < q[0]) return no('Haritanın daha fazlasını açmalısın'); G.setMe({ ko: (p.ko || []).concat(i) }); const z = i > 1 ? E.hero.gear(Math.random(), Math.random(), i) : null, h = G.hero(); let g = q[1]; if (z) { if (h && h.bag.length < 30) G.setMe({ h: { ...h, bag: h.bag.concat(z) } }); else g += E.hero.item(z).g; } G.act(G.cur, v => { v.r[4] += g; for (let j = 0; j < 4; j++) v.r[j] += q[1] * 40; }); return { g, r: q[1] * 40, it: z && h && h.bag.length < 30 ? [z] : [] }; },
  /* kâşif vardı: yol boyu açar, mağaradaysa hazineyi getirir */
  async var(i, m) { const S = G.S, at = m.arr, p = G.P[m.o]; await S.del('moves/' + i); if (m.k === 'ked' || !p) return; const b = K.cevre(K.oku(p.ks), m.o), mg = [], f = (x, y) => { const k = E.id(x, y); if (K.var(k)) mg.push(k); }; let n = 0; const [x1, y1] = E.xy(m.to), L = E.dist(m.from, m.to);
    for (let s = 0; s <= L; s++) { const [q, r] = E.where({ ...m, dep: 0, arr: Math.max(1, L) }, s), y = Math.round(r), x = Math.round(q + (y - (y & 1)) / 2); if (E.inW(x, y)) n += K.daire(b, x, y, 1, f); } n += K.daire(b, x1, y1, m.k === 'kes' ? 4 : 2, f); const ek = { ks: K.yaz(b), kn: (p.kn || 0) + n };
    if (m.k === 'mag' && K.var(m.to) && !K.girdi(m.to, p)) { const z = K.odul(m.to, m.o); ek.mg = { w: hf(), l: (p.mg && p.mg.w === hf() ? p.mg.l : []).concat(m.to) }; let g = 0, it = z.it; if (it.length) { if (p.h && p.h.bag.length < 30) ek.h = { ...p.h, bag: p.h.bag.concat(it) }; else { g = it.reduce((s, q) => s + E.hero.item(q).g, 0); it = []; } } z.r[4] += g; const ev = G.V[m.from] && G.V[m.from].o === m.o ? m.from : Object.keys(G.V).find(q => G.V[q].o === m.o && G.V[q].kind === 'v'); if (ev) await G.kilit(ev, v => { z.r.forEach((q, j) => v.r[j] += q); }, at); await G.noteTo(m.o, { k: 'mag', at: m.to, r: z.r, it, mt: K.magara(m.to) }); }
    else if (n || mg.length) await G.noteTo(m.o, { k: 'kes', at: m.to, n, mg: mg.slice(0, 12) });
    await S.update('players/' + m.o, ek); await S.set('moves/' + i + 'd', { k: 'ked', o: m.o, from: m.to, to: m.from, u: E.zero(), up: E.zero(), tr: m.tr, dep: at, arr: at + K.sure(m.to, m.from) }); }
};
})();
