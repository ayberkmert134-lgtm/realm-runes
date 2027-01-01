/* Realm & Runes — haritadan kaynak toplama: damarlar, toplayan birlikler, rakip baskını (kurallar ve kayıt)
   Yerler dünyanın tohumundan çıkar. damar/<altıgen> kaydı: k kalan, w dönem; doluysa o sahip, m sefer, dep, arr, n toplanacak, u9 asker sayısı.
   Birlik üç seferdir: 'dmg' gider, 'dmt' damarda toplar (arr bitiş), 'ret' eve taşır. */
(function () {
const E = window.E, G = window.G, now = () => Date.now(), rid = () => now().toString(36) + Math.random().toString(36).slice(2, 7), no = t => (G.note(t, 'bad'), false), GUN = 864e5;
const D = E.topla = { N: ["Great Logs", "Clay Pool", "Iron Vein", "Wild Grain", "Gold Vein"], KAP: [0, 2e4, 6e4, 15e4], HIZ: [0, 8e3, 18e3, 36e3], AKAP: [0, 30, 60, 120], AHIZ: [0, 12, 22, 40], AG: 400, DON: 3 * GUN };
const mc = {}; D.damar = k => { const s = G.W.seed, q = k + '|' + s; if (q in mc) return mc[q]; const [x, y] = E.xy(k), h = E.hash(x, y, s + 61); if (E.tile(x, y, s).k !== 'plain' || h >= .05 || E.sezon && k === E.sezon.yer() || E.kesif.magara(k) || E.dist(k, '0_0') <= 3) return mc[q] = null; const a = E.hash(x, y, s + 62), d = E.dist(k, '0_0') / E.RAD, b = E.hash(x, y, s + 63); return mc[q] = { t: a < .1 ? 4 : Math.floor((a - .1) / .9 * 4), L: 1 + (b > .35 + d * .3 ? 1 : 0) + (b > .6 + d * .35 ? 1 : 0) }; };
D.var = k => G.V[k] || G.KL[k] ? null : D.damar(k); D.kap = z => z.t === 4 ? D.AKAP[z.L] : D.KAP[z.L]; D.hiz = (z, o, k) => { const h = (G.P[o] || {}).h; return (z.t === 4 ? D.AHIZ : D.HIZ)[z.L] * (1 + ((h ? E.beceri.tal(h, 'tk') : 0) + (k && E.kule && G.kuleSev(k, o) ? E.kule.TOP : 0)) / 100); };
D.donem = (t = now()) => Math.floor(t / D.DON); D.yeni = () => (D.donem() + 1) * D.DON;
/* damarda kalan; her üç günde bir yeniden dolar */
D.kalan = (k, d = G.DR[k], t = now()) => { const z = D.damar(k); return z ? d && d.w === D.donem(t) ? Math.max(0, d.k) : D.kap(z) : 0; };
D.dolu = (k, t = now()) => { const d = G.DR[k]; return d && d.o && d.arr > t ? d : null; };
D.top = (m, t = now()) => Math.floor((m.n || 0) * Math.max(0, Math.min(1, (t - m.dep) / Math.max(1, m.arr - m.dep)))) + (m.h0 || 0);
/* taşıma yeri; bir altın dört yüz birim yer tutar */
D.yer = (z, tr, u, tx) => Math.floor(E.carry(tr, u, tx) / (z.t === 4 ? D.AG : 1));
D.hepsi = () => { const s = G.W.seed; if (D.Ls === s) return D.Lk; const L = [], R = E.RAD; for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) { const k = E.id(x, y); if (D.damar(k)) L.push(k); } D.Ls = s; return D.Lk = L; };
D.acik = () => D.hepsi().filter(k => D.var(k) && E.kesif.acik(k) && !(G.bossAt && G.bossAt(k)));
/* aynı anda iki birlik; 10. seviye Toplanma Alanı üçüncüyü getirir */
D.say = () => 2 + (G.mine().some(k => E.lv(G.V[k], 'rally') >= 10) ? 1 : 0); D.benim = () => G.moves().filter(m => m.o === G.uid && (m.k === 'dmg' || m.k === 'dmt'));
const S = () => G.S, kutu = (t, n) => { const r = [0, 0, 0, 0, 0]; r[t] = n; return r; }, sira = m => ({ o: m.o, up: m.up, tr: m.tr, ...(m.tx ? { tx: m.tx } : {}) });
const eve = (i, m, u, r, at) => E.sum(u) ? S().set('moves/' + i, { k: 'ret', ...sira(m), from: m.to, to: m.from, u, r, dep: at, arr: at + E.travel(m.from, m.to, E.speed(m.tr, u, m.tx)) }) : null;
const bosalt = (k, kal, at) => S().set('damar/' + k, { k: Math.max(0, Math.round(kal)), w: D.donem(at) });
/* damara yerleş: el, yanında getirdiği */
const yerles = async (i, m, u, el, kal, at) => { const k = m.to, z = D.damar(k), n = Math.min(kal, D.yer(z, m.tr, u, m.tx) - el); if (n < 1) { await bosalt(k, kal, at); return eve(i + 'r', m, u, kutu(z.t, el), at); } const arr = at + n / D.hiz(z, m.o, k) * 36e5, id = rid(); await S().set('moves/' + id, { k: 'dmt', ...sira(m), from: m.from, to: k, a: E.where({ from: k, to: k, dep: 0, arr: 1 }, 1), u, n: Math.round(n), h0: el, dep: at, arr }); await S().set('damar/' + k, { k: Math.round(kal), w: D.donem(at), o: m.o, m: id, dep: at, arr, tr: m.tr, n: E.sum(u) }); };
G.dmr = {
  yolla(from, to, u) { const v = G.V[from], z = D.var(to), t = now(); if (!z || G.bossAt(to)) return no("There is nothing to gather there"); if (!E.kesif.acik(to)) return no("Explore that area first"); if (!E.sum(u)) return no("Choose troops"); if (u[4] || u[7] || u[8]) return no("Scouts, chiefs and settlers cannot gather"); if (D.benim().some(m => m.to === to)) return no("You already have a party there"); if (D.benim().length >= D.say()) return no("All your gathering parties are busy"); const d = D.dolu(to); if (!d && D.kalan(to) < 1) return no("This deposit is exhausted"); if (d) { if (G.rel(d.o) === 'ally') return no("A clanmate is gathering here"); const p = G.P[d.o]; if (p && p.prot > t) return no(G.pname(d.o) + " is still under beginner protection"); }
    return G.act(from, x => { for (let i = 0; i < 9; i++) if ((x.u[i] || 0) < u[i]) return "You do not have that many troops"; u.forEach((n, i) => x.u[i] -= n); }, async () => { const tx = G.techFx(); await S().set('moves/' + rid(), { k: 'dmg', o: G.uid, from, to, u: u.slice(), up: v.up.slice(), tr: v.tr, tx, dep: t, arr: t + E.travel(from, to, E.speed(v.tr, u, tx)) }); if (d && G.P[G.uid].prot > t) await S().update('players/' + G.uid, { prot: 0 }); }); },
  /* toplamayı bitir, topladığınla dön */
  async don(i) { const m = G.M[i]; if (!m || m.k !== 'dmt' || m.o !== G.uid) return no("This party is no longer at the deposit"); await G.dmr.bit(i, m, Math.min(now(), m.arr)); return true; },
  async bit(i, m, at) { const z = D.damar(m.to), g = D.top(m, at), yeni = g - (m.h0 || 0), d = await S().get('damar/' + m.to); await S().del('moves/' + i); delete G.M[i]; if (d && d.m === i) await bosalt(m.to, D.kalan(m.to, d, at) - (d.w === D.donem(at) ? yeni : 0), at); const r = kutu(z ? z.t : 0, g); await eve(i + 'r', m, m.u, r, at); await G.noteTo(m.o, { k: 'dmr', at: m.to, r, dt: z ? z.t : 0 }); },
  /* birlik damara vardı: boşsa yerleşir, rakip varsa savaşır */
  async var(i, m) { const at = m.arr, k = m.to, z = D.var(k); await S().del('moves/' + i); delete G.M[i]; const S0 = [0, 0, 0, 0, 0]; if (!z) return eve(i + 'r', m, m.u, S0, at); const d = await S().get('damar/' + k), q = d && d.o && await S().get('moves/' + d.m), kal = D.kalan(k, d, at); if (!q || q.k !== 'dmt' || q.arr <= at) return yerles(i, m, m.u, 0, kal, at);
    const P = G.P[q.o] || {}, a = G.allyOf(m.o); if (q.o === m.o || a && a === G.allyOf(q.o) || P.prot > at) { await eve(i + 'r', m, m.u, S0, at); return G.noteTo(m.o, { k: 'dmx', at: k, who: q.o, dt: z.t }); }
    const g = D.top(q, at), v = { tr: q.tr, u: q.u.slice(), up: q.up, tx: q.tx, l: {}, r: kutu(z.t, g), sup: {}, o: 'npc', kind: 'oasis', loy: 100 }, cx = { rnd: Math.random, morale: Math.max(.6, Math.min(1, Math.pow((G.popOf(q.o) + 20) / (G.popOf(m.o) + 20), .22))) }, R = E.battle({ ...m, k: 'raid' }, v, cx), yer = D.yer(z, m.tr, R.left, m.tx), al = Math.min(R.loot[z.t], yer); v.r[z.t] += R.loot[z.t] - al; R.loot = kutu(z.t, al); const kal2 = Math.max(0, kal - (d.w === D.donem(at) ? g - (q.h0 || 0) : 0)); await S().del('moves/' + d.m); delete G.M[d.m];
    const q2 = { ...q, to: k }; if (R.win) { await eve(d.m + 'r', q2, v.u, kutu(z.t, Math.min(v.r[z.t], D.yer(z, q.tr, v.u, q.tx))), at); if (E.sum(R.left)) await yerles(i, m, R.left, al, kal2, at); else await bosalt(k, kal2, at); } else { await eve(i + 'r', m, R.left, S0, at); if (E.sum(v.u)) await yerles(d.m, q2, v.u, Math.min(g, D.yer(z, q.tr, v.u, q.tx)), kal2, at); else await bosalt(k, kal2, at); }
    const b = { k: 'raid', dm: z.t, from: m.from, at: k, an: G.pname(m.o), dn: G.pname(q.o), vn: D.N[z.t], fn: G.vname(m.from), a: m.o, d: q.o, R }; await G.noteTo(m.o, b); await G.noteTo(q.o, JSON.parse(JSON.stringify(b))); }
};
})();
