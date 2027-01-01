/* Realm & Runes — klan toplu saldırısı: lider çağrı açar, klan arkadaşları asker yollar, süre dolunca hepsi birlikte yürür.
   Çağrı bir sefer kaydıdır (k: 'kur'): from/to liderin köyü, hd hedef, hk sefer türü, kl klan, arr yürüyüş anı, bl katılanlar. Yalnız sunucuda yazılır. */
(function () {
const E = window.E, G = window.G, now = () => Date.now(), rid = () => now().toString(36) + Math.random().toString(36).slice(2, 7), no = t => (G.note(t, 'bad'), false);
const T = E.toplu = { SURE: [5, 15, 30, 60], KISI: 10, ACIK: 4, kap: v => 200 + E.lv(v, 'rally') * 150 };
const koy = m => ({ v: m.from, o: m.o, tr: m.tr, u: m.u, up: m.up, ...(m.tx ? { tx: m.tx } : {}) }), S = () => G.S;
const don = (i, p, from, at) => E.sum(p.u) || p.h ? S().set('moves/' + i, { k: 'ret', o: p.o, from, to: p.v, u: p.u, up: p.up, tr: p.tr, ...(p.tx ? { tx: p.tx } : {}), r: [0, 0, 0, 0, 0], dep: at, arr: at + E.travel(from, p.v, E.sum(p.u) ? E.speed(p.tr, p.u, p.tx) : 14), ...(p.h ? { h: p.h } : {}) }) : null;
/* klanın açık çağrıları */
T.acik = k => { k = k || G.myAlly(); return k ? G.moves().filter(m => m.k === 'kur' && m.kl === k && m.arr > now() - 6e4) : []; };
T.yolda = i => G.moves().filter(m => m.k === 'kat' && m.tp === i && m.arr > now());
T.say = m => E.sum(m.u || []) + (m.bl || []).reduce((s, p) => s + E.sum(p.u), 0);
T.bos = m => Math.max(0, (m.cap || 0) - T.say(m) - T.yolda(m.id).reduce((s, q) => s + E.sum(q.u || []), 0));
T.icinde = (m, o) => m.o === o || (m.bl || []).some(p => p.o === o) || T.yolda(m.id).some(q => q.o === o);
/* hedef uygun mu: haydut kampı, rakip köy ya da dünya canavarı */
T.hedef = (to, k) => { if (k === 'boss') return G.bossAt(to) ? '' : "The monster is no longer there"; const v = G.at(to); if (!v || v.kind === 'oasis') return "A rally can target a village, a bandit camp or the world monster"; if (v.o === 'npc') return ''; if (v.o === G.uid || G.rel(v.o) === 'ally') return "You cannot attack a clanmate"; const p = G.P[v.o]; return p && p.prot > now() ? G.pname(v.o) + " is still under beginner protection" : ''; };
const sav = (u, sef) => !E.sum(u) ? "Choose troops" : u[4] || u[8] || !sef && u[7] ? "Scouts, chiefs and settlers can't join a rally" : '';
/* askeri köyden ayır, sonra kaydı yaz */
const ayir = (k, u, son) => G.act(k, x => { for (let i = 0; i < 9; i++) if ((x.u[i] || 0) < u[i]) return "You do not have that many troops"; u.forEach((n, i) => x.u[i] -= n); }, son);
G.tp = {
  ac(from, to, k, u, dk, o) { o = o || {}; const kl = G.myAlly(), v = G.V[from], t = now(); if (!kl) return no("Join a clan first to start a rally"); if (!E.lv(v, 'rally')) return no("Build a Rally Point first"); const e = T.hedef(to, k) || sav(u, k === 'atk'); if (e) return no(e);
    const L = T.acik(kl); if (L.some(m => m.o === G.uid)) return no("You already have an open call"); if (L.length >= T.ACIK) return no("A clan can have at most 4 open calls"); const cap = T.kap(v); if (E.sum(u) > cap) return no("Your Rally Point holds at most " + cap + " troops");
    const m = { k: 'kur', o: G.uid, from, to: from, hd: to, hk: k, kl, cap, u: u.slice(), up: v.up.slice(), tr: v.tr, tx: G.techFx(), dep: t, arr: t + T.SURE[dk] * 6e4, bl: [] }; if (o.tg && k === 'atk') m.tg = o.tg;
    if (o.h) { if (G.heroSt() !== 'home' || G.heroHome() !== from) return no("The hero is not in this village right now"); if (E.hero.hp(G.hero()) < 10) return no("The hero is badly wounded, let them rest"); m.h = E.hero.snap(G.hero()); G.heroSend(); }
    return ayir(from, u, async () => { await S().set('moves/' + rid(), m); G.clanTx(kl, x => { G.clanLog(x, 'tc', G.uid, G.vname(to)); }); }); },
  kat(i, from, u) { const m = { id: i, ...G.M[i] }, t = now(), v = G.V[from]; if (m.k !== 'kur' || m.arr <= t) return no("This call is closed"); if (m.kl !== G.myAlly()) return no("This call belongs to another clan"); if (m.o === G.uid) return no("This is your own call"); const e = sav(u); if (e) return no(e); if (T.icinde(m, G.uid)) return no("You have already joined this call"); if ((m.bl || []).length + T.yolda(i).length >= T.KISI) return no("This call is full"); if (E.sum(u) > T.bos(m)) return no("Not enough room, at most " + T.bos(m) + " more troops fit");
    const tv = G.at(m.hd); if (m.hk !== 'boss' && tv && tv.o === G.uid) return no("You can't attack your own village"); const ms = from === m.from ? 0 : E.travel(from, m.from, E.speed(v.tr, u, G.techFx())); if (t + ms > m.arr) return no("These troops can't arrive in time"); const q = { k: 'kat', tp: i, o: G.uid, from, to: m.from, u: u.slice(), up: v.up.slice(), tr: v.tr, tx: G.techFx(), dep: t, arr: t + ms };
    return ayir(from, u, () => S().set('moves/' + rid(), q)); },
  /* lider dağıtır, katılan kendi askerini çeker */
  async boz(i) { const m = G.M[i], t = now(); if (!m || m.k !== 'kur') return no("This call is closed"); if (m.o !== G.uid && !(m.kl === G.myAlly() && G.rank(m.kl, G.uid) === 3)) return no("You do not have permission"); await T.dagit(i, m, t); return true; },
  async cek(i) { const m = G.M[i], t = now(), p = m && (m.bl || []).find(q => q.o === G.uid); if (!p || m.k !== 'kur') return no("You have no troops in this call"); await S().set('moves/' + i, { ...m, bl: m.bl.filter(q => q !== p) }); await don(rid(), p, m.from, t); return true; },
  async git(i) { const m = G.M[i], t = now(); if (!m || m.k !== 'kur' || m.o !== G.uid) return no("This call is closed"); if (T.yolda(i).length) return no("Wait for your friends on the road"); if (m.arr > t) await S().set('moves/' + i, { ...m, arr: t }); return true; },
  /* gelen arkadaş birliğe eklenir */
  async var(q, at) { const m = await S().get('moves/' + q.tp); if (!m || m.k !== 'kur' || m.arr < at || m.from !== q.to || (m.bl || []).some(p => p.o === q.o)) return false; await S().set('moves/' + q.tp, { ...m, bl: (m.bl || []).concat(koy(q)) }); return true; },
  /* süre doldu: birlikte yola çık */
  async cik(i, m) { const at = m.arr, ev = G.V[m.from], A = G.A[m.kl], uy = A && A.m[m.o] && ev && ev.o === m.o && G.P[m.o], eski = G.uid; let e = 'x'; if (uy) { G.uid = m.o; try { e = T.hedef(m.hd, m.hk); } finally { G.uid = eski; } } if (e) return T.dagit(i, m, at, 1);
    const tv = G.at(m.hd), bl = []; for (const p of m.bl || []) if (A.m[p.o] && G.P[p.o] && !(m.hk !== 'boss' && tv && tv.o === p.o)) bl.push(p); else await don(i + 'd' + p.o.slice(-6), p, m.from, at);
    const sp = Math.min(...[m, ...bl].map(p => E.speed(p.tr, p.u, p.tx))), foe = m.hk !== 'boss' && tv.o !== 'npc', { k, hd, hk, kl, cap, ...r } = m; await S().set('moves/' + i + 'y', { ...r, k: hk, from: m.from, to: hd, bl, dep: at, arr: at + Math.max(E.travel(m.from, hd, sp) / (1 + (m.h ? m.h.sp : 0) / 100), foe ? 6e4 : 0) }); await S().del('moves/' + i);
    if (foe) for (const o of [m.o, ...bl.map(p => p.o)]) if ((G.P[o] || {}).prot > at) await S().update('players/' + o, { prot: 0 }); G.clanTx(m.kl, x => { G.clanLog(x, 'ty', m.o, [G.vname(hd), bl.length + 1]); }); }
};
T.dagit = async (i, m, t, kendi) => { await S().del('moves/' + i); for (const p of [{ ...koy(m), ...(m.h ? { h: m.h } : {}) }, ...(m.bl || [])]) await don(i + 'd' + p.o.slice(-6), p, m.from, t); G.clanTx(m.kl, x => { G.clanLog(x, 'tb', m.o, G.vname(m.hd)); }); };
/* klandan ayrılan: kendi çağrısı dağılır, başka çağrıdaki askeri döner */
G.tp.ayril = async o => { const t = now(); for (const m of G.moves()) { if (m.k !== 'kur') continue; const { id, ...d } = m; if (m.o === o) await T.dagit(id, d, t); else { const p = (m.bl || []).find(q => q.o === o); if (p) { await S().set('moves/' + id, { ...d, bl: m.bl.filter(q => q !== p) }); await don(rid(), p, m.from, t); } } } };
})();
