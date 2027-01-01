/* Realm & Runes — oyuncu komutları: ekran bunları çağırır; çevrimiçi sürümde aynı komut sunucuda yeniden çalışır */
(function () {
const E = window.E, G = window.G, now = () => Date.now(), Q = window.Quest;
const at = (v, s, l) => v.q.findIndex(x => x.s === s && x.l === l), tr = (r, k, n) => r ? (G.tr(k, n), true) : false;
G.build = s => tr(G.act(G.cur, (v, n) => E.build(v, s, n)), 'build');
G.cancel = (s, l) => tr(G.act(G.cur, (v, n) => { const j = at(v, s, l); return j < 0 ? "Not in the queue" : E.cancel(v, j, n); }), 'build', -1);
G.rush = (s, l) => tr(G.act(G.cur, (v, n) => { const j = at(v, s, l); return j < 0 ? "Not in the queue" : E.rush(v, j, n); }), 'rush');
G.train = (i, n) => tr(G.act(G.cur, (v, t) => E.train(v, i, n, t)), 'train', n);
G.smith = i => tr(G.act(G.cur, (v, t) => E.upgrade(v, i, t)), 'learn');
G.research = i => tr(G.act(G.cur, (v, t) => E.research(v, i, t)), 'learn');
G.exch = w => { const W = E.sum(w); if (!(W > 0)) return false; return tr(G.act(G.cur, v => { if (v.r[4] < 5) return "Not enough gold"; v.r[4] -= 5; const T = E.sum(v.r.slice(0, 4)), cp = E.caps(v); let o = 0; const n = w.map((x, i) => { const y = T * x / W, z = Math.min(y, cp[i]); o += y - z; return z; }); for (let i = 0; i < 4 && o > 0; i++) { const a = Math.min(o, Math.max(0, cp[i] - n[i])); n[i] += a; o -= a; } n[0] += o; n.forEach((x, i) => v.r[i] = x); }), 'trade'); };
G.mkTrade = (to, r) => tr(G.trade(G.cur, to, r), 'trade'); G.mkOffer = (a, an, b, bn) => tr(G.offer(G.cur, a, an, b, bn), 'trade'); G.mkTake = i => { G.takeOffer(i, G.cur); G.tr('trade'); };
/* başlangıç rehberi: hediyeler yalnız bir kez verilir */
const tu = () => (G.P[G.uid] || {}).tu || {}, put = o => G.setMe({ tu: { ...tu(), ...o } });
G.gdPut = o => put(o);
G.gdGift = () => { const t = tu(); if (t.g || t.r) return; G.act(G.cur, v => { v.u[0] += 30; }); put({ g: 1 }); };
G.gdRush = s => { const t = tu(); if (t.r || t.s >= 99 || (t.n || 0) >= 5) return; if (G.act(G.cur, (v, n) => { const j = v.q.findIndex(z => z.s === s); if (j < 0) return; const g = v.r[4]; v.r[4] = g + 500; const e = E.rush(v, j, n); v.r[4] = g; return typeof e === 'string' ? e : undefined; })) put({ n: (t.n || 0) + 1 }); };
G.gdEnd = () => { const t = tu(), r = t.r || t.f; put({ s: 99, f: 1 }); if (r) return false; G.act(G.cur, v => { for (let i = 0; i < 4; i++) v.r[i] += 1000; v.r[4] += 30; }); return true; };
G.gdStart = () => G.setMe({ tu: { s: 0, r: 1, f: 1, g: 1 } });
/* ---- komut listesi: ad → bağımsız değişken türleri. '!' ile başlayanın sonucunu sunucu verir ---- */
const L = { build: 'slot', cancel: 'slot i', rush: 'slot i', train: 'u n', smith: 'u', research: 'u', exch: 'r4', send: 'mine key kind u9 so', recall: 'key key', '!march': 'id mkey mkind mslot', '!bc.art': 'i9', '!bc.tak': 'i8', '!bc.agac': 'i15', '!bc.sil': '', '!kes.yolla': 'mine key', '!kes.magara': 'mine key', '!kes.odul': 'i5', '!ku.kur': 'mine key', '!ku.yuk': 'mine key', '!ku.yik': 'key', '!ku.vur': 'mine key u9', '!ku.kat': 'mine key u9', '!ku.cek': 'key', '!sz.vur': 'mine u9', '!sz.kat': 'mine u9', '!sz.cek': '', '!sz.odul': 'i4', '!sz.bitOdul': '', '!dmr.yolla': 'mine key u9', '!dmr.don': 'id', '!tp.ac': 'mine key tpk u9 i4 so', '!tp.kat': 'id mine u9', '!tp.boz': 'id', '!tp.cek': 'id', '!tp.git': 'id', leaveOasis: 'mine key', mkTrade: 'key r4', mkOffer: 'ri n ri n', unoffer: 'id', mkTake: 'id',
  'clan.found': 't24 t5 em', 'clan.join': 'id', 'clan.accept': 'id id', 'clan.refuse': 'id id', 'clan.kick': 'id id', 'clan.role': 'id id role', 'clan.leave': 'id', 'clan.info': 'id t280 b', 'clan.ann': 'id t200', 'clan.emblem': 'id em', 'clan.donate': 'id r4', 'clan.ask': 'id ri n', 'clan.unask': 'id', 'clan.give': 'id id n', 'clan.claim': 'id i3',
  say: 't240 b sx', react: 'id b i', unsay: 'id b', 'fr.ask': 'id', 'fr.ok': 'id', 'fr.no': 'id', 'fr.blk': 'id b', dm: 'id t240 sx', dmDel: 'id', cer: 'i11', avt: 'i13', hdAl: 'id', delReport: 'id', rename: 'mine t20', claim: 'i', daily: '', '!spawn': 't16 i3',
  heroNew: 'i2 t22', heroPt: 'i4 n', heroReset: '', heroEq: 'i', heroUn: 'i8', heroBest: '', heroForge: 'i li', heroSell: 'i', heroBuy: 'i6', heroMove: '', heroRevive: '', heroGo: 'i',
  techStart: 'i', techRush: '', '!bossClaim': 'i', '!warAsk': 'id', '!warAns': 'id b', '!warCancel': 'id', '!warClaim': 'id',
  'Q.take': 'i5', 'Q.day': 'i2', 'Q.week': 'i3', 'Q.ach': 'i', '!Q.open': 'i20', 'Q.tit': 'i', shipBuild: 'i3', seaGo: 'i10 s3', gdPut: 'tu', gdGift: '', gdRush: 'slot', gdEnd: '', gdStart: '' };
const own = n => { const p = n.replace('!', '').split('.'); return p.length < 2 ? [G, p[0]] : [p[0] === 'Q' ? Q : p[0] === 'fr' ? G.fr : p[0] === 'tp' ? G.tp : p[0] === 'kes' ? G.kes : p[0] === 'bc' ? G.bc : p[0] === 'dmr' ? G.dmr : p[0] === 'ku' ? G.ku : p[0] === 'sz' ? G.sz : G.clan, p[1]]; };
/* gelen değerleri türüne göre denetler; uymayan komut hiç çalışmaz */
const int = (x, a, b) => { x = Number(x); if (!Number.isInteger(x) || x < a || x > b) throw { code: 'arg' }; return x; };
const arr = (x, n) => { if (!Array.isArray(x) || x.length !== n) throw { code: 'arg' }; return x.map(q => int(q || 0, 0, 1e9)); }, str = (x, n) => { if (typeof x !== 'string') throw { code: 'arg' }; return [...x.replace(/[\u0000-\u001f\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, ' ')].slice(0, n).join(''); };
const sid = x => { if (typeof x !== 'string' || !/^[\w-]{1,80}$/.test(x)) throw { code: 'arg' }; return x; };
const key = x => { if (typeof x !== 'string' || !/^-?\d{1,2}_-?\d{1,2}$/.test(x) || !E.inW(...E.xy(x)) || E.id(...E.xy(x)) !== x) throw { code: 'arg' }; return x; };
const flat = (x, n) => { if (x == null) return null; const o = {}; if (typeof x !== 'object' || Array.isArray(x)) throw { code: 'arg' }; for (const k of Object.keys(x).slice(0, n)) { const v = x[k]; if (!/^\w{1,8}$/.test(k) || k === '__proto__') continue; if (typeof v === 'number' && isFinite(v)) o[k] = v; else if (typeof v === 'boolean') o[k] = v; else if (typeof v === 'string') o[k] = str(v, 120); } return o; };
const T = { i: x => int(x, 0, 1e6), n: x => int(x, 1, 1e7), u: x => int(x, 0, 8), ri: x => int(x, 0, 3), role: x => int(x, 1, 3), b: x => !!x, id: sid, key, r4: x => arr(x, 4), u9: x => arr(x, 9), s3: x => arr(x, 3), em: x => x == null ? null : arr(x, 5),
  mine: x => { key(x); const v = G.V[x]; if (!v || v.o !== G.uid || v.kind !== 'v') throw { code: 'own' }; return x; }, slot: x => { if (typeof x !== 'string' || !(Object.hasOwn(E.B, x) || Object.hasOwn(E.FIELDS, x))) throw { code: 'arg' }; return x; }, kind: x => { if (!['atk', 'raid', 'sco', 'sup', 'set', 'boss'].includes(x)) throw { code: 'arg' }; return x; },
  mkey: x => x == null ? null : key(x), mkind: x => { if (!['ret', 'atk', 'raid', 'sco', 'sup', 'boss'].includes(x)) throw { code: 'arg' }; return x; }, tpk: x => { if (!['atk', 'raid', 'boss'].includes(x)) throw { code: 'arg' }; return x; }, mslot: x => x == null ? null : T.slot(x),
  so: x => { x = x || {}; return { tg: x.tg ? T.slot(x.tg) : null, h: !!x.h, fast: !!x.fast }; }, sx: x => { if (!x) return null; const o = {}; if (x.s) { const s = flat(x.s, 8); if (Object.keys(s).length) o.s = s; } if (x.q && typeof x.q === 'object') o.q = { n: str(String(x.q.n), 24), x: str(String(x.q.x), 90) }; return Object.keys(o).length ? o : null; }, li: x => { if (!Array.isArray(x) || x.length > 30) throw { code: 'arg' }; return x.map(q => int(q, 0, 100)); }, tu: x => { const o = {}; if (x && x.s != null) o.s = int(x.s, 0, 99); if (x && x.t != null) o.t = int(Math.round(x.t), 0, 1e14); if (x && Array.isArray(x.b)) o.b = [int(x.b[0], 0, 99), int(Math.round(x.b[1] || 0), 0, 1e9)]; return o; } };
const check = (t, x) => T[t] ? T[t](x) : t[0] === 't' ? str(x == null ? '' : x, +t.slice(1)) : int(x, 0, +t.slice(1) - 1);
window.Cmd = { L, own, check,
  /* sunucu: adı ve değerleri denetleyip çalıştırır */
  run(n, a, k) { const q = Object.hasOwn(L, n) ? n : Object.hasOwn(L, '!' + n) ? '!' + n : null; if (!q) throw { code: 'cmd' }; if (n !== 'spawn') { const m = G.mine(); if (!m.length) throw { code: 'own' }; G.cur = m.includes(k) ? k : m[0]; } const s = L[q] ? L[q].split(' ') : [], v = s.map((t, i) => check(t, (a || [])[i])), [o, f] = own(q);
    if (n === 'send') { if (v[2] === 'sco' && v[3].some((x, i) => x && i !== 4)) throw { code: 'arg' }; if (v[2] === 'boss' && v[3].some((x, i) => x && (i === 4 || i > 6))) throw { code: 'arg' }; const t = tu(); if (v[4].fast && (t.r || t.fs || t.s >= 99)) v[4].fast = false; const r = o[f](...v); if (r && v[4].fast) put({ fs: 1 }); if (r && (v[2] === 'atk' || v[2] === 'raid')) G.raided(); return r; }
    return o[f](...v); },
  /* telefon: her komutu sarar; önce ekranda uygular, sonra kuyruğa koyar */
  hook(go) { let deep = 0; for (const q in L) { const [o, f] = own(q), n = q.replace('!', ''), was = o[f]; if (q[0] === '!') { o[f] = (...a) => go(n, a, null, 1); continue; } o[f] = (...a) => { if (deep) return was(...a); const op = G.op(); deep++; let r; try { r = was(...a); } finally { deep--; G.op(null); } if (r === false) { G.release(op); return r; } go(n, a, op); return r; }; } } };
})();
