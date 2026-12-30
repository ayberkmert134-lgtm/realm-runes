/* Realm & Runes — araştırma ağacı: üç dal, 25 buluş. Veriler, etkiler ve başlatma */
(function () {
const E = window.E, G = window.G, now = () => Date.now();
/* b: dal, r: sıra, x: yatay yer (%), p: önceki buluşlar, k: etki anahtarı, v: seviye başına %, d: ne işe yarar */
const T = [
  { b: 0, r: 0, x: 50, n: 'Demir Sabanlar', k: ['p3'], v: 3, d: 'Tahıl üretimi', t: 'Toprak daha derin sürülür, tarlalar daha çok verir.' },
  { b: 0, r: 1, x: 18, n: 'Keskin Baltalar', p: [0], k: ['p0'], v: 3, d: 'Odun üretimi', t: 'Oduncular aynı günde daha çok ağaç devirir.' },
  { b: 0, r: 1, x: 50, n: 'Kapalı Fırınlar', p: [0], k: ['p1'], v: 3, d: 'Kil üretimi', t: 'Tuğlalar çatlamadan, daha hızlı pişer.' },
  { b: 0, r: 1, x: 82, n: 'Derin Madenler', p: [0], k: ['p2'], v: 3, d: 'Demir üretimi', t: 'Destekli galerilerle damarın dibine inilir.' },
  { b: 0, r: 2, x: 30, n: 'Taş Ambarlar', p: [1, 2], k: ['cp'], v: 5, d: 'Depo, ambar ve hazine kapasitesi', t: 'Rutubet ve fare artık derdin değil.' },
  { b: 0, r: 2, x: 70, n: 'Altın Damarı', p: [2, 3], k: ['gd'], v: 10, d: 'Altın üretimi', t: 'Hazinenin ustaları cevherden daha çok altın süzer.' },
  { b: 0, r: 3, x: 50, n: 'Usta Yapıcılar', p: [4, 5], k: ['bt'], v: 3, d: 'İnşaat süresi', s: -1, t: 'İskeleler, vinçler ve iyi bir plan.' },
  { b: 0, r: 4, x: 50, n: 'Bolluk Çağı', p: [6], k: ['p0', 'p1', 'p2', 'p3'], v: 3, d: 'Bütün hammadde üretimi', age: 1, t: 'Krallığın en bereketli günleri başlar.' },
  { b: 1, r: 0, x: 50, n: 'Talim Düzeni', k: ['tt'], v: 3, d: 'Asker eğitim süresi', s: -1, t: 'Acemiler artık sabahı beklemeden sahaya çıkar.' },
  { b: 1, r: 1, x: 18, n: 'Bilenmiş Çelik', p: [8], k: ['ai'], v: 2, d: 'Yaya askerlerin saldırısı', t: 'Her kılıç savaştan önce taştan geçer.' },
  { b: 1, r: 1, x: 50, n: 'Ganimet Arabaları', p: [8], k: ['ca'], v: 5, d: 'Askerlerin taşıma gücü', t: 'Yağmadan eli boş dönen kalmaz.' },
  { b: 1, r: 1, x: 82, n: 'Savaş Atları', p: [8], k: ['ac'], v: 2, d: 'Süvari saldırısı', t: 'Gürültüden ürkmeyen, zırh taşıyan atlar.' },
  { b: 1, r: 2, x: 30, n: 'Gece Ocağı', p: [9, 10], k: ['sm'], v: 4, d: 'Demirhane yükseltme süresi', s: -1, t: 'Örs geceleri de susmaz.' },
  { b: 1, r: 2, x: 70, n: 'Kuşatma Ustalığı', p: [10, 11], k: ['si'], v: 6, d: 'Koçbaşı ve mancınık gücü', t: 'Taşlar artık nereye düşeceğini biliyor.' },
  { b: 1, r: 3, x: 50, n: 'Çelik Tabanlar', p: [12, 13], k: ['sp'], v: 3, d: 'Sefer hızı', t: 'Sağlam çizme, kısa yol.' },
  { b: 1, r: 4, x: 50, n: 'Savaş Çağı', p: [14], k: ['ai', 'ac'], v: 3, d: 'Bütün birliklerin saldırısı', age: 1, t: 'Sancağını gören, önce kapıları kapatır.' },
  { b: 2, r: 0, x: 50, n: 'Sağlam Harç', k: ['wl'], v: 2, d: 'Köy savunması', t: 'Surun taşları birbirine daha sıkı tutunur.' },
  { b: 2, r: 1, x: 18, n: 'Kalkan Duvarı', p: [16], k: ['di'], v: 2, d: 'Yayaya karşı savunma', t: 'Omuz omuza, kalkan kalkana.' },
  { b: 2, r: 1, x: 50, n: 'Gizli Mahzenler', p: [16], k: ['hd'], v: 8, d: 'Sığınağın sakladığı miktar', t: 'Yağmacı arar, bulamaz.' },
  { b: 2, r: 1, x: 82, n: 'Mızrak Safı', p: [16], k: ['dc'], v: 2, d: 'Süvariye karşı savunma', t: 'Atlar uçlara koşmaz.' },
  { b: 2, r: 2, x: 30, n: 'Casus Ağı', p: [17, 18], k: ['sc'], v: 6, d: 'Gözcülerin gücü', t: 'Her handa bir kulağın var.' },
  { b: 2, r: 2, x: 70, n: 'Kışlık Kumanya', p: [18, 19], k: ['up'], v: 3, d: 'Askerlerin tahıl tüketimi', s: -1, t: 'Kurutulmuş et, tuzlu balık, ölçülü tayın.' },
  { b: 2, r: 3, x: 50, n: 'Şifacılar', p: [20, 21], k: ['hl'], v: 2, d: 'Savaştaki asker kaybı', s: -1, t: 'Yaralılar savaş alanında bırakılmaz.' },
  { b: 2, r: 4, x: 50, n: 'Kale Çağı', p: [22], k: ['wl'], v: 3, d: 'Bütün savunma', age: 1, t: 'Bu surlara bakan ordu, geri dönmeyi düşünür.' },
  { b: 3, r: 5, x: 50, n: 'Krallık Tacı', p: [7, 15, 23], k: ['q1'], v: 1, m: 1, d: 'İnşaat sırasına 1 yer daha', t: 'Üç çağı da açan hükümdarın tacı.' }
];
const X = E.tech = { T, B: ['Bereket', 'Savaş', 'Kale'], N: T.length };
X.max = i => T[i].m || 5; X.sum = l => l.reduce((a, b) => a + b, 0);
/* gereken Akademi: alt sıralar ve üst seviyeler daha büyük Akademi ister */
X.acad = (i, l) => T[i].m ? 18 : [1, 3, 6, 9, 12][T[i].r] + l - 1; X.par = i => T[i].m ? 1 : T[i].r === 4 ? 3 : 2;
const RT = [[1, .9, .7, .5], [.8, 1, .9, .6], [.7, .8, 1.1, .8]], CB = [260, 520, 1150, 2500, 5200], R10 = x => x < 5000 ? Math.round(x / 10) * 10 : Math.round(x / 100) * 100;
X.cost = (i, l) => { const t = T[i]; if (t.m) return [60000, 60000, 60000, 45000, 400]; const b = CB[t.r] * Math.pow(1.72, l - 1); return RT[t.b].map(k => R10(b * k)).concat(t.r > 2 ? (t.r - 2) * 10 * l : 0); };
X.time = (i, l, ac) => Math.round((T[i].m ? 10800 : [60, 150, 360, 900, 1800][T[i].r] * Math.pow(1.65, l - 1)) * Math.pow(.95, Math.max(0, ac - 1)) * 1e3);
X.zero = () => T.map(() => 0);
X.fx = l => { const o = {}; T.forEach((t, i) => { if (l[i]) t.k.forEach(k => o[k] = (o[k] || 0) + t.v * l[i]); }); return o; };
/* etkinin yazısı: +%6 / −%6 */
X.txt = (i, l) => T[i].m ? (l ? '+1 sıra' : 'yok') : !l ? '%0' : (T[i].s ? '−%' : '+%') + T[i].v * l;
/* ---- oyuncunun ağacı ---- */
const raw = (p = G.P[G.uid]) => (p && p.tt) || {}, norm = l => T.map((_, i) => (l && l[i]) || 0);
G.techs = p => { const t = raw(p), l = norm(t.l); if (t.q && t.q.e <= now()) l[t.q.i] = Math.max(l[t.q.i], t.q.l); return l; };
G.techQ = () => { const q = raw().q; return q && q.e > now() ? q : null; };
G.techFx = () => X.fx(G.techs());
G.techNext = () => { const q = G.techQ(); if (!q) return null; const l = G.techs(); l[q.i] = q.l; return [q.e, X.fx(l)]; };
/* neden başlatılamıyor: [] ise hazır */
X.need = (i, l, L, ac) => { const n = []; (T[i].p || []).forEach(p => { if (L[p] < X.par(i)) n.push(`${T[p].n} ${X.par(i)}`); }); if (ac < X.acad(i, l)) n.push('Akademi ' + X.acad(i, l)); return n; };
G.techStart = i => {
  const L = G.techs(), l = L[i] + 1, v = G.V[G.cur], ac = E.lv(v, 'acad'), bad = s => (G.note(s, 'bad'), false); if (l > X.max(i)) return bad('En üst seviyede'); if (G.techQ()) return bad('Bir araştırma zaten sürüyor'); const n = X.need(i, l, L, ac); if (n.length) return bad('Önce: ' + n.join(', '));
  const c = X.cost(i, l); if (!G.act(G.cur, x => { const cp = E.caps(x); if (c.some((q, k) => q > cp[k])) return 'Depon yetmiyor, önce büyüt'; if (!E.can(x, c)) return c[4] > x.r[4] ? 'Altın yetmiyor' : 'Hammadde yetmiyor'; E.pay(x, c); })) return false;
  const t = now(); G.setMe({ tt: { l: L, q: { i, l, b: t, e: t + X.time(i, l, ac), k: G.cur } } }); G.tr('learn'); return true;
};
G.techRush = () => { const q = G.techQ(); if (!q) return false; const g = E.goldFor(q.e - now()); if (!G.act(G.cur, v => { if (v.r[4] < g) return 'Altın yetmiyor'; v.r[4] -= g; })) return false; const L = G.techs(); L[q.i] = q.l; G.setMe({ tt: { l: L, q: null } }); G.techDone && G.techDone(q.i, q.l); return true; };
/* şu an başlatılabilecek bir buluş var mı */
G.techReady = v => { if (!G.techs || G.techQ()) return false; const L = G.techs(), ac = E.lv(v, 'acad'); return ac > 0 && T.some((t, i) => L[i] < X.max(i) && !X.need(i, L[i] + 1, L, ac).length && E.can(v, X.cost(i, L[i] + 1))); };
let sy = 0; const same = (a, b) => JSON.stringify(a || {}) === JSON.stringify(b || {});
G.techTick = () => {
  if (!G.ready || !G.P[G.uid]) return; const t = now(), q = raw().q; if (q && q.e <= t) { G.setMe({ tt: { l: G.techs(), q: null } }); G.techDone && G.techDone(q.i, q.l); }
  if (t - sy < 2500) return; sy = t; const nx = G.techNext(), fx = G.techFx(); for (const k of G.mine()) { const v = G.V[k]; if (!G.busy(k) && (!same(v.tx, fx) && !(v.tn && v.tn[0] <= t) || (nx ? !v.tn || Math.abs(v.tn[0] - nx[0]) > 5 : v.tn && v.tn[0] > t))) { G.act(k, () => {}); break; } }
};
setInterval(() => { if (G.rm) return; try { G.techTick(); } catch (e) { console.warn('tech', e); } }, 1000);
})();
