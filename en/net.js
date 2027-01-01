/* Realm & Runes — ortak dünya: veri deposu, seferlerin sonuçlanması, klan ve sohbet */
(function () {
const E = window.E, clone = o => JSON.parse(JSON.stringify(o)), now = () => Date.now(), rid = () => now().toString(36) + Math.random().toString(36).slice(2, 7);
const HOLD = 't' + rid();
/* --- çevrimiçi depo --- */
function online(db) {
  const wrap = p => p.catch(e => { if (e && e.code === 'unavailable') return new Promise(r => setTimeout(r, 500 + Math.random() * 600)).then(() => null).then(() => { throw e; }); throw e; });
  const again = f => f().catch(e => { if (e && (e.code === 'unavailable' || e.code === 'resource_exhausted')) return new Promise(r => setTimeout(r, 900 + Math.random() * 900)).then(f); throw e; });
  return { solo: false,
    get: p => again(() => db.doc(p).get()).then(s => s.exists ? clone(s.data()) : null),
    set: (p, d) => again(() => db.doc(p).set(d)), update: (p, d) => again(() => db.doc(p).update(d)), del: p => again(() => db.doc(p).delete()),
    lock: (p, ms) => again(() => db.doc(p).acquire({ holder: HOLD, ttlMs: ms })).then(r => r.acquired),
    sub(col, o, cb, er) { let q = db.collection(col); (o.where || []).forEach(w => q = q.where(...w)); if (o.order) q = q.orderBy(o.order[0], o.order[1]); if (o.limit) q = q.limit(o.limit); return q.onSnapshot(s => { const m = {}; s.docs.forEach(d => m[d.id] = d.data()); cb(m, s.metadata.fromCache); }, er || (() => {})); } };
}
/* --- tek kişilik depo (bu cihazda) --- */
function local() {
  const K = 'realm-runes-solo-v1'; let D = {}; try { D = JSON.parse(localStorage.getItem(K) || '{}'); } catch (e) {}
  const subs = []; let sv; const save = () => { clearTimeout(sv); sv = setTimeout(() => { try { localStorage.setItem(K, JSON.stringify(D)); } catch (e) {} }, 300); };
  const fire = p => { const c = p.slice(0, p.lastIndexOf('/')); subs.filter(s => s.c === c).forEach(s => queueMicrotask(s.run)); save(); };
  const mg = (a, b) => { for (const k in b) if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object') mg(a[k], b[k]); else a[k] = b[k]; return a; };
  return { solo: true, get: async p => D[p] ? clone(D[p]) : null, set: async (p, d) => { D[p] = clone(d); fire(p); }, update: async (p, d) => { if (!D[p]) throw { code: 'invalid_argument' }; mg(D[p], clone(d)); fire(p); }, del: async p => { delete D[p]; fire(p); }, lock: async () => true,
    wipe() { D = {}; try { localStorage.removeItem(K); } catch (e) {} },
    sub(c, o, cb) { const run = () => { let l = Object.keys(D).filter(p => p.startsWith(c + '/') && p.slice(c.length + 1).indexOf('/') < 0).map(p => [p.slice(c.length + 1), D[p]]); (o.where || []).forEach(([f, , v]) => l = l.filter(x => x[1][f] === v)); if (o.order) { const [f, d] = o.order; l.sort((a, b) => (a[1][f] - b[1][f]) * (d === 'desc' ? -1 : 1)); } if (o.limit) l = l.slice(0, o.limit); cb(clone(Object.fromEntries(l)), false); }; const s = { c, run }; subs.push(s); run(); return () => subs.splice(subs.indexOf(s), 1); } };
}
/* --- durum --- */
const G = window.G = { uid: null, W: null, P: {}, V: {}, M: {}, A: {}, O: {}, DR: {}, KL: {}, SZ: {}, R: {}, C: {}, AC: {}, cur: null, ready: false, owner: false, err: null, seen: {} };
let RM = null, OP = null, S, raw = {}, pend = {}, Q = Promise.resolve(), changed = () => {}, note = () => {}, unA, unAid;
const enq = f => { if (RM) return Promise.resolve({}); const r = Q.then(f); Q = r.catch(e => { console.warn('rr', e && (e.code || e.message || e)); if (e && e.code === 'quota_exceeded') note("The world is full, no new entries can be added.", 'bad'); if (e && e.code === 'invalid_argument' && !S.solo) note("You have no write access in this world.", 'bad'); }); return r; };
G.mine = () => Object.keys(G.V).filter(k => G.V[k].o === G.uid && G.V[k].kind === 'v').sort((a, b) => G.V[a].born - G.V[b].born);
G.pname = o => o === 'npc' ? "Bandits" : (G.P[o] && G.P[o].n) || "Unknown";
G.allyOf = o => Object.keys(G.A).find(a => G.A[a].m && G.A[a].m[o]);
G.myAlly = () => G.allyOf(G.uid);
G.rel = o => o === G.uid ? 'me' : o === 'npc' ? 'npc' : G.myAlly() && G.allyOf(o) === G.myAlly() ? 'ally' : 'foe';
G.at = k => { if (G.V[k]) return G.V[k]; const w = E.wild(k, G.W, now()); return w; };
G.vname = k => { const b = G.bossAt && G.bossAt(k); if (b) return E.boss.N[b.ty].n; const v = G.at(k); if (!v && E.sezon && G.W && k === E.sezon.yer()) return E.sezon.AD; if (!v && G.KL[k] && E.kule) return E.kule.ad(G.KL[k]); const z = !v && E.topla && k && E.topla.damar(k); return v ? v.n : z ? E.topla.N[z.t] : "Empty land"; };
G.popOf = o => Object.values(G.V).reduce((s, v) => s + (v.o === o && v.kind === 'v' ? E.pop(v) : 0), 0);
G.moves = () => Object.entries(G.M).map(([i, m]) => ({ id: i, ...m })).sort((a, b) => a.arr - b.arr);
G.busyMerch = k => G.moves().filter(m => m.k === 'trd' && m.from === k && m.arr > now()).reduce((s, m) => s + (m.mc || 1), 0) + Object.values(G.O).filter(o => o.v === k).reduce((s, o) => s + o.mc, 0);
G.freeSlots = o => { const vs = Object.values(G.V).filter(v => v.o === o && v.kind === 'v'); return E.expSlots(vs) - vs.length; };
/* köy üzerinde kilitli işlem */
async function txn(k, fn, at) {
  const p = 'villages/' + k; let ok = false; for (let i = 0; i < 14 && !ok; i++) { ok = await S.lock(p, 2500); if (!ok) await new Promise(r => setTimeout(r, 450 + Math.random() * 500)); }
  if (!ok) throw { code: 'busy' };
  let v = await S.get(p); if (!v || !v.o) v = E.wild(k, G.W, at || now()); if (v) E.advance(v, at || now());
  const r = await fn(v, at || now()); if (r && r.err) { return r; } const nv = r && r.put !== undefined ? r.put : v; if (nv) { await S.set(p, nv); raw[k] = nv; if (!pend[k]) G.V[k] = clone(nv); } return r || {};
}
/* oyuncu eylemi: hemen ekranda uygulanır, sonra kaydedilir */
G.act = function (k, fn, after) {
  const v = clone(G.V[k]), t = now(); E.advance(v, t); v.hb = G.heroPr(k); v.tx = G.techFx(); v.tn = G.techNext(); const e = fn(v, t); if (typeof e === 'string') { note(e, 'bad'); return false; }
  G.V[k] = v; if (RM) { if (OP) { pend[k] = (pend[k] || 0) + 1; OP.k.push(k); } else setTimeout(() => G.V[k] === v && !pend[k] && raw[k] && (G.V[k] = clone(raw[k]), changed('v')), 1500); changed('v'); return true; } pend[k] = (pend[k] || 0) + 1; changed('v');
  enq(async () => { let r; try { r = await txn(k, (x, n) => { if (x.o !== G.uid) return { err: "This village is no longer yours." }; const ab = G.myAlly(); x.ab = ab ? E.allyLv(G.A[ab].xp) : 0; x.kt = G.kuleSev ? G.kuleSev(k, x.o) : 0; x.hb = G.heroPr(k); x.tx = G.techFx(); x.tn = G.techNext(); const z = fn(x, n); return typeof z === 'string' ? { err: z } : {}; }); if (r.err) note(r.err, 'bad'); else if (after) await after(); }
    finally { pend[k]--; if (!pend[k] && raw[k]) { G.V[k] = clone(raw[k]); changed('v'); } } }).catch(() => {});
  return true;
};
/* birlik gönder */
G.send = function (from, to, k, u, o) {
  o = o || {}; const v = G.V[from]; if (!E.sum(u)) { note("Choose troops", 'bad'); return false; } if (from === to) { note("Cannot send to the same village", 'bad'); return false; }
  const tv = G.at(to); if (k === 'set') { if (E.dist(to, E.sezon.yer()) < 2) { note("You cannot settle right next to the throne", 'bad'); return false; } if (G.KL[to]) { note("There is a clan tower there", 'bad'); return false; } if (u[8] < 3) { note("3 Settlers required", 'bad'); return false; } if (G.freeSlots(G.uid) < 1) { note("You have no new village slot. Upgrade the Palace.", 'bad'); return false; } }
  else if (k === 'boss') { if (!G.bossAt(to)) { note("The monster is no longer there", 'bad'); return false; } }
  else if (!tv) { note("There is no village there", 'bad'); return false; }
  const foe = tv && tv.o !== 'npc' && tv.o !== G.uid; if (foe && k !== 'sup') { const p = G.P[tv.o]; if (p && p.prot > now()) { note(G.pname(tv.o) + " is still under beginner protection", 'bad'); return false; } if (G.rel(tv.o) === 'ally' ) { note("You cannot attack a clanmate", 'bad'); return false; } }
  const t = now(), m = { k, o: G.uid, from, to, u: u.slice(), up: v.up.slice(), tr: v.tr, tx: G.techFx(), dep: t, arr: t + E.travel(from, to, E.speed(v.tr, u, G.techFx())) }; if (o.tg) m.tg = o.tg; if (o.fast && tv && tv.o === 'npc') m.arr = Math.min(m.arr, t + 20e3); if (o.h && 'atk raid boss'.includes(k)) { if (G.heroSt() !== 'home' || G.heroHome() !== from) { note("The hero is not in this village right now", 'bad'); return false; } if (E.hero.hp(G.hero()) < 10) { note("The hero is badly wounded, let them rest", 'bad'); return false; } m.h = E.hero.snap(G.hero()); m.arr = t + (m.arr - t) / (1 + m.h.sp / 100); G.heroSend(); }
  return G.act(from, x => { for (let i = 0; i < 9; i++) if ((x.u[i] || 0) < u[i]) return "You do not have that many troops"; u.forEach((n, i) => x.u[i] -= n); }, async () => { await S.set('moves/' + rid(), m); if (foe && k !== 'sup' && G.P[G.uid].prot > t) await S.update('players/' + G.uid, { prot: 0 }); });
};
/* yoldaki orduya emir: 'ret' geri çağırır, ötekiler yeni hedefe çevirir. Yalnız sunucuda çalışır; ordu bulunduğu yerden devam eder */
G.march = async (i, to, k, tg) => {
  const no = t => { note(t, 'bad'); return false; }, t = now(), m = G.M[i]; if (!m || m.o !== G.uid) return no("This army is no longer on the road"); if (m.arr <= t + 1500) return no("The army has reached its target");
  const ret = m.k === 'ret'; if (['kes', 'mag', 'ked'].includes(m.k)) return no("Explorers can't take orders on the road"); if (m.k === 'dmt') return G.dmr.don(i); if (m.k === 'kgr') return G.ku.cek(m.to); if (m.k === 'tgr') return G.sz.cek(); if ((m.k === 'tvr' || m.k === 'tsp') && k !== 'ret') return no("This party can only be called back"); if (m.k === 'kin') return no("Construction cannot be stopped"); if ((m.k === 'kvr' || m.k === 'ksp') && k !== 'ret') return no("This party can only be called back"); if (m.k === 'dmg' && k !== 'ret') return no("A gathering party can only be called back"); if (m.k === 'kur') return no("You can disband a gathering army on the clan screen"); if (!ret && !['atk', 'raid', 'sco', 'sup', 'set', 'boss', 'kat', 'dmg', 'kvr', 'ksp', 'tvr', 'tsp'].includes(m.k)) return no("Caravans can't be redirected"); if (k !== 'ret' && (m.bl || m.k === 'kat')) return no(m.bl ? "A rally can't change its target, it can only be recalled" : "Troops joining a rally can only be recalled");
  if (t - m.dep < 4000) return no("The army just set out, wait a few seconds"); if ((m.yn || 0) >= 20) return no("This army has been redirected too many times and can't change course again");
  const a = E.where(m, t), sp = E.speed(m.tr, m.u, m.tx), hz = 1 + (m.h ? m.h.sp : 0) / 100, home = ret ? m.to : m.from, git = x => t + E.travel(a, x, sp) / hz, ortak = { o: m.o, u: m.u, up: m.up, tr: m.tr, ...(m.tx ? { tx: m.tx } : {}), a, pi: i, yn: (m.yn || 0) + 1, dep: t }, koy = async d => { await S.set('moves/' + rid(), d); await S.del('moves/' + i); return true; };
  if (k === 'ret') { if (ret) return no("The army is already returning"); for (const [j, p] of (m.bl || []).entries()) await S.set('moves/' + i + 'b' + j, { k: 'ret', o: p.o, from: m.to, to: p.v, u: p.u, up: p.up, tr: p.tr, ...(p.tx ? { tx: p.tx } : {}), a, yn: 20, r: [0, 0, 0, 0, 0], dep: t, arr: t + E.travel(a, p.v, E.speed(p.tr, p.u, p.tx)) }); return koy({ k: 'ret', from: m.to, to: home, ...ortak, r: [0, 0, 0, 0, 0], arr: git(home), ...(m.h ? { h: m.h } : {}) }); }
  if (ret && (E.sum(m.r || []) || m.h && m.h.ev)) return no("An army carrying loot must return home first"); if (m.k === 'set') return no("Settlers can only be recalled"); if (!to || to === home) return no("Use recall to bring it home"); if (to === m.to && k === m.k) return no("The army is already heading there");
  const oth = m.u.some((n, j) => n && j !== 4); if (k === 'sco' && oth) return no("Only scouts can spy"); if (k === 'boss' && m.u.some((n, j) => n && (j === 4 || j > 6))) return no("Scouts, chiefs and settlers can't fight the monster"); if ((k === 'atk' || k === 'raid') && !oth) return no("Scouts cannot fight alone");
  const tv = G.at(to); if (k === 'boss') { if (!G.bossAt(to)) return no("The monster is no longer there"); } else if (!tv) return no("There is no village there"); if (k === 'sup' && (tv.o === 'npc' || tv.kind === 'oasis' && tv.o !== m.o)) return no("You can't send support here"); if (k !== 'sup' && k !== 'boss' && tv.o === m.o) return no("You can't attack your own village");
  const foe = tv && tv.o !== 'npc' && tv.o !== m.o; if (foe && k !== 'sup') { const p = G.P[tv.o]; if (p && p.prot > t) return no(G.pname(tv.o) + " is still under beginner protection"); if (G.rel(tv.o) === 'ally') return no("You cannot attack a clanmate"); }
  /* oyuncu köyüne dönen ordu en az yarım dakika önceden görünür */
  await koy({ k, from: home, to, ...ortak, arr: Math.max(git(to), foe && k !== 'sup' ? t + 30e3 : 0), ...(tg && k === 'atk' ? { tg } : {}), ...(m.h ? { h: m.h } : {}) }); if (foe && k !== 'sup' && G.P[G.uid].prot > t) await S.update('players/' + G.uid, { prot: 0 }); if (k === 'atk' || k === 'raid') G.raided(); return true;
};
/* yönetimin birbirine kapattığı iki hesap takas yapamaz */
const kapali = o => { if (!((G.P[G.uid] || {}).tkx || []).includes(o)) return false; note("Trade with this player is blocked", 'bad'); return true; };
G.trade = function (from, to, r) {
  if (kapali((G.V[to] || {}).o)) return false;
  const v = G.V[from], n = Math.ceil(E.sum(r) / E.mcap(v)); if (!E.sum(r)) { note("Enter an amount", 'bad'); return false; } if (n > E.merchants(v) - G.busyMerch(from)) { note("Not enough caravans", 'bad'); return false; } const tv = G.V[to]; if (!tv || tv.kind !== 'v' || tv.o === 'npc') { note("There is no player village at the target", 'bad'); return false; } if (from === to) { note("Cannot send to the same village", 'bad'); return false; }
  const t = now(); return G.act(from, x => { if (r.some((a, i) => x.r[i] < a)) return "Not enough resources"; r.forEach((a, i) => x.r[i] -= a); }, () => S.set('moves/' + rid(), { k: 'trd', o: G.uid, from, to, r: r.concat(0), mc: n, dep: t, arr: t + E.travel(from, to, E.mspeed(v.tr)) }));
};
G.recall = (host, home) => enq(async () => { let g; await txn(host, v => { g = v.sup && v.sup[home]; if (!g || g.o !== G.uid) return { err: 1 }; delete v.sup[home]; }); if (g) { const t = now(); await S.set('moves/' + rid(), { k: 'ret', o: G.uid, from: host, to: home, u: g.u, up: g.up, tr: g.tr, r: [0, 0, 0, 0, 0], dep: t, arr: t + E.travel(host, home, E.speed(g.tr, g.u)) }); } });
G.leaveOasis = (home, k) => enq(async () => { if (!G.V[k] || G.V[k].o !== G.uid || G.V[k].kind !== 'oasis') return; home = G.V[k].home; await txn(k, v => { if (v.o !== G.uid) return { err: 1 }; const w = E.wild(k, G.W, now()); return { put: { ...w, u: E.zero() } }; }); if (G.V[home] && G.V[home].o === G.uid) await txn(home, v => { if (v.oz) delete v.oz[k]; }); });
/* takas teklifleri */
G.offer = (k, a, an, b, bn) => { const v = G.V[k], mc = Math.ceil(an / E.mcap(v)); if (!(an > 0 && bn > 0) || a === b) { note("Check your offer", 'bad'); return false; } if (bn > an * 3 || an > bn * 3) { note("The ratio can be 1:3 at most", 'bad'); return false; } if (mc > E.merchants(v) - G.busyMerch(k)) { note("Not enough caravans", 'bad'); return false; } return G.act(k, x => { if (x.r[a] < an) return "Not enough resources"; x.r[a] -= an; }, () => S.set('offers/' + rid(), { o: G.uid, v: k, a, an, b, bn, mc, tr: v.tr, t: now() })); };
G.unoffer = i => enq(async () => { const o = await S.get('offers/' + i); if (!o || o.o !== G.uid) return; await S.del('offers/' + i); await txn(o.v, x => { x.r[o.a] += o.an; }); });
G.takeOffer = (i, k) => { const o = G.O[i], v = G.V[k]; if (!o || kapali(o.o)) return; const mc = Math.ceil(o.bn / E.mcap(v)); if (mc > E.merchants(v) - G.busyMerch(k)) { note("Not enough caravans", 'bad'); return; } E.advance(v, now()); if (v.r[o.b] < o.bn) { note("Not enough resources", 'bad'); return; }
  enq(async () => { if (!await S.lock('offers/' + i, 5000)) return note("The offer was just taken", 'bad'); const x = await S.get('offers/' + i); if (!x || !x.o) { await S.del('offers/' + i); return note("The offer was just taken", 'bad'); } const z = await txn(k, w => { if (w.r[x.b] < x.bn) return { err: "Not enough resources" }; w.r[x.b] -= x.bn; }); if (z.err) return note(z.err, 'bad'); await S.del('offers/' + i); const t = now(), r1 = [0, 0, 0, 0, 0], r2 = [0, 0, 0, 0, 0]; r1[x.b] = x.bn; r2[x.a] = x.an; await S.set('moves/' + rid(), { k: 'trd', o: G.uid, from: k, to: x.v, r: r1, mc, dep: t, arr: t + E.travel(k, x.v, E.mspeed(v.tr)) }); await S.set('moves/' + rid(), { k: 'trd', o: x.o, from: x.v, to: k, r: r2, mc: x.mc, dep: t, arr: t + E.travel(k, x.v, E.mspeed(x.tr)) }); note("Trade done, caravans are on the way", 'ok'); }); };
/* --- varan seferler --- */
const report = (to, d) => to && to !== 'npc' ? S.set('reports/' + rid(), { to, t: now(), ...d }) : null;
async function land(i, m) {
  const mp = 'moves/' + i; if (!await S.lock(mp, 12000)) return; const live = await S.get(mp); if (!live || !live.k) { await S.del(mp); delete G.M[i]; return; } m = live; const at = m.arr;
  const back = (u, r, h = m.h) => E.sum(u) || (r && E.sum(r)) || h ? S.set('moves/' + i + 'r', { k: 'ret', o: m.o, from: m.to, to: m.from, u, up: m.up, tr: m.tr, ...(m.tx ? { tx: m.tx } : {}), r: r || [0, 0, 0, 0, 0], dep: at, arr: at + E.travel(m.from, m.to, E.sum(u) ? E.speed(m.tr, u, m.tx) : h ? 14 : 6) / (1 + (h ? h.sp : 0) / 100), ...(h ? { h } : {}) }) : null; const hq = (v, e) => { v.hq = (v.hq || []).concat(e).slice(-12); };
  const seen = v => (v.dn || []).includes(i), mark = v => v.dn = (v.dn || []).concat(i).slice(-14);
  let k = m.k; const tv = G.at(m.to), bl = m.bl || []; if (k === 'kur') return G.tp.cik(i, m); if (k === 'dmg') return G.dmr.var(i, m); if (k === 'dmt') return G.dmr.bit(i, m, at); if (k === 'kin' || k === 'kvr' || k === 'ksp') return G.ku.var(i, m); if (k === 'tvr' || k === 'tsp' || k === 'szb') return G.sz.var(i, m); if (k === 'kes' || k === 'mag' || k === 'ked') return G.kes.var(i, m); if (k === 'kat') { if (!await G.tp.var(m, at)) await back(m.u); await S.del(mp); delete G.M[i]; return; }
  /* toplu saldırıda herkes kendi köyüne döner */ const yay = async f => { for (const [j, p] of bl.entries()) { const [u, r] = f(p, j); if (E.sum(u)) await S.set('moves/' + i + 'b' + j, { k: 'ret', o: p.o, from: m.to, to: p.v, u, up: p.up, tr: p.tr, ...(p.tx ? { tx: p.tx } : {}), r: r || [0, 0, 0, 0, 0], dep: at, arr: at + E.travel(p.v, m.to, E.speed(p.tr, u, p.tx)) }); } };
  if ((k === 'atk' || k === 'raid' || k === 'sco') && tv && tv.o === m.o) k = tv.kind === 'oasis' ? 'none' : 'sup';
  if ((k === 'atk' || k === 'raid' || k === 'sco') && tv && tv.o !== 'npc' && m.o !== 'npc' && G.P[tv.o] && G.P[tv.o].prot > at) k = 'none'; if (bl.length && (k === 'sup' || tv && tv.o !== m.o && bl.some(p => p.o === tv.o))) k = 'none';
  if (k === 'boss') {
    const z = await G.bossHit(i, m, at); if (!z) { await yay(p => [p.u]); await back(m.u, null, m.h); await S.del(mp); delete G.M[i]; return; }
    const L = m.u.map(n => Math.min(n, Math.round(n * z.l))), left = m.u.map((n, j) => n - L[j]), dead = !!z.b.dead, bs = E.boss.N[z.b.ty], H0 = m.h; let ah = null; if (H0) { const dmg = Math.min(H0.hp, E.hero.hurt(H0, z.l * .8)), dd = dmg >= H0.hp; ah = { g: H0.g, n: H0.n, lv: H0.lv, hp: H0.hp, dmg, dead: dd, xp: dd ? 0 : Math.round(20 + 160 * z.d / z.b.mx + Math.sqrt(z.d) * .5), ...(z.P[0].sk.length ? { sk: z.P[0].sk } : {}) }; }
    if (ah && ah.dead) await txn(m.from, v => { if (!v || v.o !== m.o) return { err: 1 }; hq(v, { i, xp: 0, dmg: 100, dead: true }); }); await back(left, null, ah && !ah.dead ? { ...H0, ev: { i, xp: ah.xp, dmg: ah.dmg } } : null);
    const ca = G.allyOf(m.o); if (ca) atx(ca, x => { addXp(x, Math.round(z.d / 10)); LG(x, 'b', m.o, [z.d, z.b.ty, dead ? 1 : 0]); }); const bR = (p, u, l, d, h) => ({ k: 'boss', win: true, a: { tr: p.tr, u: u.slice(), l, up: (p.up || []).slice(), ...(h ? { h } : {}) }, d: { tr: z.b.ty, u: E.zero(), l: E.zero() }, s: [], ev: [], left: u.map((n, j) => n - l[j]), bs: { ty: z.b.ty, h0: z.h0, h1: z.b.hp, mx: z.b.mx, d, dead } }), pl = bl.map((p, j) => p.u.map(n => Math.min(n, Math.round(n * z.P[j + 1].l)))); await yay((p, j) => [p.u.map((n, q) => n - pl[j][q])]);
    for (const [j, p] of bl.entries()) await report(p.o, { k: 'boss', from: p.v, at: m.to, an: G.pname(p.o), dn: bs.n, vn: bs.n, fn: G.vname(p.v), a: p.o, d: 'npc', R: { ...bR(p, p.u, pl[j], z.P[j + 1].d), tp: m.o } });
    await report(m.o, { k: 'boss', from: m.from, at: m.to, an: G.pname(m.o), dn: bs.n, vn: bs.n, fn: G.vname(m.from), a: m.o, d: 'npc', R: { k: 'boss', win: true, a: { tr: m.tr, u: m.u.slice(), l: L, up: (m.up || []).slice(), ...(ah ? { h: ah } : {}) }, d: { tr: z.b.ty, u: E.zero(), l: E.zero() }, s: [], ev: [], left, bs: { ty: z.b.ty, h0: z.h0, h1: z.b.hp, mx: z.b.mx, d: z.P[0].d, dead }, ...(bl.length ? { tp: m.o, td: z.d } : {}) } });
  }
  else if (k === 'none' || (!tv && k !== 'set')) { if (k === 'trd') await txn(m.from, v => { m.r.forEach((x, j) => v.r[j] += x); }); else { await yay(p => [p.u]); await back(m.u, m.r); } }
  else if (k === 'trd') { let own; await txn(m.to, v => { if (seen(v)) return { err: 1 }; mark(v); own = v.o; m.r.forEach((x, j) => v.r[j] += x); }, at); if (own && own !== m.o) await report(own, { k: 'trd', from: m.from, at: m.to, who: m.o, r: m.r }); }
  else if (k === 'ret') { let dest = m.to; if (!G.V[dest] || G.V[dest].o !== m.o) dest = Object.keys(G.V).find(x => G.V[x].o === m.o && G.V[x].kind === 'v'); if (dest) await txn(dest, v => { if (seen(v)) return { err: 1 }; mark(v); if (m.h && m.h.ev) hq(v, m.h.ev); m.u.forEach((n, j) => v.u[j] += n); (m.r || []).forEach((x, j) => { const c = E.caps(v)[j]; v.r[j] = Math.max(v.r[j], Math.min(c, v.r[j] + x)); }); }, at); }
  else if (k === 'sup') { let own, no; await txn(m.to, v => { if (seen(v)) return { err: 1 }; if (v.o === 'npc' || v.kind === 'oasis' && v.o !== m.o) { no = 1; return { err: 1 }; } mark(v); own = v.o; if (v.o === m.o && v.kind === 'v' && v.tr === m.tr) m.u.forEach((n, j) => v.u[j] += n); else { v.sup = v.sup || {}; const g = v.sup[m.from]; if (g && g.o === m.o) { m.u.forEach((n, j) => g.u[j] += n); g.up = m.up; } else v.sup[m.from] = { o: m.o, tr: m.tr, u: m.u, up: m.up }; } }, at); if (no) await back(m.u); else if (m.h) await back(E.zero()); if (!no && own && own !== m.o) await report(own, { k: 'sup', from: m.from, at: m.to, who: m.o, u: m.u, tr: m.tr }); }
  else if (k === 'set') { const t = E.tile(...E.xy(m.to), G.W.seed); let ok; if (!G.V[m.to] && !G.KL[m.to] && E.dist(m.to, E.sezon.yer()) > 1 && t.k === 'plain' && G.freeSlots(m.o) > 0) await txn(m.to, v => { if (v) return { err: 1 }; ok = 1; const n = E.newVillage(m.o, m.tr, m.to, "New Village", at, false); m.u.forEach((x, j) => n.u[j] = j === 8 ? x - 3 : x); mark(n); return { put: n }; }, at); if (ok) await report(m.o, { k: 'set', at: m.to, from: m.from }); else await back(m.u); }
  else {
    const mv = Object.values(G.V).filter(v => v.o === m.o && v.kind === 'v'), hv = G.V[m.from]; let R, was, wasHome, wn;
    const cx = { rnd: Math.random, slot: m.o !== 'npc' && E.expSlots(mv) > mv.length, oz: hv && Object.keys(hv.oz || {}).length < E.ozSlots(hv) && E.dist(m.from, m.to) <= 5 };
    if (m.o !== 'npc' && tv.o !== 'npc') { const a = Math.max(G.popOf(m.o), ...bl.map(p => G.popOf(p.o))), d = G.popOf(tv.o); cx.morale = Math.max(.6, Math.min(1, Math.pow((d + 20) / (a + 20), .22))); }
    if (tv.o !== 'npc' && tv.kind === 'v' && m.k !== 'sco') cx.dh = G.heroAt(m.to, tv.o, at);
    await txn(m.to, v => {
      if (!v || seen(v)) return { err: 1 }; was = v.o; wasHome = v.home; wn = v.n; R = m.k === 'sco' ? E.scout(m, v, cx) : E.battle(m, v, cx); mark(v); if (R.d && R.d.h && !R.conq) hq(v, { i: i + 'd', xp: R.d.h.xp, dmg: R.d.h.dmg, dead: R.d.h.dead });
      if (R.annex) { v.o = m.o; v.home = m.from; v.u = E.zero(); v.sup = {}; delete v.u0; }
      if (R.conq) { v.freed = Object.keys(v.oz || {}); Object.assign(v, { sh: [0, 0, 0], shq: [], vy: [], hq: [], hb: 0, tx: m.tx || {}, tn: null, o: m.o, kind: 'v', tr: m.tr, u: R.left.slice(), up: m.up.slice(), rs: E.zero(), sup: {}, oz: {}, q: [], tq: {}, sq: null, aq: null, loy: 35, cap: false, born: at, nr: 0 }); if (hv) v.rs = hv.rs.slice(); for (const s of ['main', 'rally']) v.l[s] = Math.max(1, v.l[s] || 0); if (v.tr !== 2) delete v.l.trap; delete v.u0; delete v.L; }
    }, at);
    if (R) { if (bl.length) await yay((p, j) => [R.bl[j].left, R.bl[j].loot]);
      const Hh = R.a.h; if (Hh && Hh.dead) { await txn(m.from, v => { if (!v || v.o !== m.o) return { err: 1 }; hq(v, { i, xp: 0, dmg: 100, dead: true }); }).then(r => r.err && mv.length ? txn(Object.keys(G.V).find(q => G.V[q] === mv[0]), v => { hq(v, { i, xp: 0, dmg: 100, dead: true }); }) : 0); }
      const rh = Hh && !Hh.dead ? { ...m.h, ev: { i, xp: Hh.xp, dmg: Hh.dmg } } : null; if (R.conq) { if (rh) await back(E.zero(), null, rh); } else await back(R.left, R.loot, rh);
      if (R.d && R.d.h && R.conq) { const q = Object.keys(G.V).find(q => q !== m.to && G.V[q].o === was && G.V[q].kind === 'v'); if (q) await txn(q, v => { hq(v, { i: i + 'd', xp: R.d.h.xp, dmg: R.d.h.dmg, dead: R.d.h.dead }); }); }
      if (R.annex) { if (wasHome && G.V[wasHome] && was !== 'npc') await txn(wasHome, v => { if (v.oz) delete v.oz[m.to]; }); await txn(m.from, v => { v.oz = v.oz || {}; v.oz[m.to] = tv.ot; }); }
      if (R.conq) for (const z of (tv.oz ? Object.keys(tv.oz) : [])) await txn(z, () => ({ put: E.wild(z, G.W, now()) }));
      const ca = m.o !== 'npc' && m.k !== 'sco' && R.win && G.allyOf(m.o); if (ca) atx(ca, x => { bump(x, 1, m.o, 1); for (const p of bl) if (x.m[p.o]) bump(x, 1, p.o, 1); if (R.conq) LG(x, 'c', m.o, wn); else if (was !== 'npc') LG(x, 'w', m.o, wn); });
      if (m.o !== 'npc' && was !== 'npc' && m.k !== 'sco') G.warHit(i, m.arr, m, was, R, wn).catch(() => {});
      const base = { k: m.k, from: m.from, at: m.to, an: G.pname(m.o), dn: was === 'npc' ? wn : G.pname(was), vn: wn, fn: G.vname(m.from), a: m.o, d: was, R };
      await report(m.o, base); for (const [j, p] of bl.entries()) { const q = R.bl[j], { bl: B0, a: RA, loot, left: lf, cap, ...z } = clone(R); await report(p.o, { ...base, from: p.v, an: G.pname(p.o), fn: G.vname(p.v), a: p.o, R: { ...z, tp: m.o, a: { tr: q.tr, u: q.u, l: q.l, up: q.up }, left: q.left, loot: q.loot || [0, 0, 0, 0, 0], cap: q.cap || 0, bl: [{ o: m.o, v: m.from, tr: RA.tr, u: RA.u, l: RA.l, up: RA.up }, ...B0.filter((x, n) => n !== j).map(({ left, loot, cap, ...x }) => x)] } }); }
      if (was !== 'npc' && was !== m.o && (m.k !== 'sco' || R.seen)) { const b = clone(base); if (m.k === 'sco') { delete b.R.res; delete b.R.d; b.R.s = []; } await report(was, b); }
      const oth = {}; (R.s || []).forEach(g => { if (g.o !== was && g.o !== m.o) oth[g.o] = 1; }); if (m.k !== 'sco') for (const o in oth) await report(o, base);
    }
  }
  await S.del(mp); delete G.M[i];
}
const inJob = {};
function sweep() {
  if (RM) return;
  const t = now(); for (const m of G.moves()) { if (m.arr > t) break; if (inJob[m.id]) continue; const tv = G.V[m.to], part = m.o === G.uid || m.k === 'kur' && m.kl === G.myAlly() || (tv && tv.o === G.uid); if (!part && t - m.arr < 7000) continue; inJob[m.id] = 1; const { id, ...d } = m; enq(() => land(id, d)).catch(() => {}).finally(() => setTimeout(() => delete inJob[id], 1500)); }
}
/* haydut akını: yalnız koruması biten oyuncuya, kendi ekranı açıkken yola çıkar */
function banditTick() {
  if (RM) return;
  const p = G.P[G.uid]; if (!p || p.prot > now()) return;
  for (const k of G.mine()) { const v = G.V[k]; if (pend[k]) continue; if (!v.nr) { const x = now() + (1 + Math.random()) * E.H; G.act(k, w => { w.nr = x; }); continue; } if (now() < v.nr) continue;
    let best, bd = 99; const [cx, cy] = E.xy(k); for (let x = cx - 9; x <= cx + 9; x++) for (let y = cy - 9; y <= cy + 9; y++) if (E.inW(x, y)) { const q = E.id(x, y), w = G.at(q); if (w && w.o === 'npc' && w.kind === 'npc') { const d = E.dist(k, q); if (d < bd) { bd = d; best = q; } } }
    const nx = now() + (3 + Math.random() * 3) * E.H, n = v.rn || 0, u = E.raidParty(E.pop(v), n), t = now(); if (!best) { G.act(k, w => { w.nr = nx; }); continue; }
    G.act(k, w => { w.nr = nx; w.rn = n + 1; }, () => S.set('moves/' + rid(), { k: 'raid', o: 'npc', from: best, to: k, u, up: E.zero(), tr: 0, dep: t, arr: t + Math.max(6 * 60e3, E.travel(best, k, 6)) })); }
}
/* --- klan --- */
let QC = Promise.resolve(); const enqC = f => { const r = QC.then(f); QC = r.catch(e => { console.warn('rr klan', e && (e.code || e.message || e)); note("The clan action could not be saved, try again", 'bad'); }); return QC; }; /* köy işlemlerini bekletmesin diye ayrı sıra */
const atx = (a, fn) => RM ? Promise.resolve() : enqC(async () => { const p = 'allies/' + a; let ok; for (let i = 0; i < 10 && !(ok = await S.lock(p, 4000)); i++) await new Promise(r => setTimeout(r, 500)); if (!ok) return; const x = await S.get(p); if (!x || !x.n) return; const r = fn(x); if (typeof r === 'string') return note(r, 'bad'); if (r === null) await S.del(p); else await S.set(p, x); });
const rank = (a, o) => (G.A[a] && G.A[a].m[o]) || 0; G.rank = rank; /* 1 üye, 2 subay, 3 lider */
/* klan günlüğü, haftalık hedefler, yardım istekleri */
const LG = (x, k, o, v) => { const l = x.lg || []; const z = l[l.length - 1]; if (k === 'd' && z && z.k === 'd' && z.o === o && now() - z.t < E.H) { z.v += v; z.t = now(); } else l.push({ t: now(), k, o, v: v == null ? 0 : v }); x.lg = l.slice(-24); };
const wkId = () => Math.floor((now() / 864e5 + 3) / 7), wkNew = x => { const n = Object.keys(x.m).length, L = E.allyLv(x.xp); return { w: wkId(), n: [0, 0, 0], t: [Math.round((6000 + n * 4000) * (1 + L * .4) / 1000) * 1000, 4 + n * 3, 1 + n], by: {}, cl: {} }; };
const wk = x => x.wk && x.wk.w === wkId() ? x.wk : wkNew(x), addXp = (x, n) => { const a = E.allyLv(x.xp); x.xp = (x.xp || 0) + n; const b = E.allyLv(x.xp); if (b > a) LG(x, 'u', '', b); };
const bump = (x, i, o, n) => { const w = x.wk = wk(x), was = w.n[i] >= w.t[i]; w.n[i] += n; w.by[o] = w.by[o] || [0, 0, 0]; w.by[o][i] += n; if (!was && w.n[i] >= w.t[i]) { LG(x, 'g', o, i); addXp(x, 2000); } };
const AIDT = 12 * E.H, aids = x => Object.entries(x.aid || {}).filter(([o, q]) => q && x.m[o] && now() - q.t < AIDT);
const trimAid = x => { x.aid = Object.fromEntries(aids(x)); };
G.clanTx = (a, fn) => atx(a, fn); G.noteTo = (...a) => report(...a); G.kilit = txn; G.clanLog = LG; G.clanXp = addXp;
const crank = (x, r) => (x.m[G.uid] || 0) < r;
G.clan = {
  week: a => wk(G.A[a]), aids: a => aids(G.A[a]), GOLD: 15, AIDT,
  found(n, tg, em) { const v = G.V[G.cur]; n = n.trim().slice(0, 24); tg = tg.trim().slice(0, 5); if (n.length < 3 || tg.length < 2) return note("Name needs at least 3 letters, tag at least 2", 'bad'); if (Object.values(G.A).some(a => a.tg.toLocaleLowerCase('tr') === tg.toLocaleLowerCase('tr'))) return note("This tag is taken", 'bad'); if (E.lv(v, 'embassy') < 3) return note("Embassy 3 required", 'bad'); if (G.myAlly()) return note("You are already in a clan", 'bad'); enq(() => S.set('allies/' + rid(), { n, tg, d: '', em: em || null, m: { [G.uid]: 3 }, rq: {}, xp: 0, open: true, t: now(), lg: [{ t: now(), k: 'f', o: G.uid, v: 0 }] })); return true; },
  join(a) { if (!G.mine().some(k => E.lv(G.V[k], 'embassy') > 0)) return note("Build an Embassy first", 'bad'); if (G.myAlly()) return note("You are already in a clan", 'bad'); atx(a, x => { if (Object.keys(x.m).length >= 30) return "The clan is full"; if (x.open) { x.m[G.uid] = 1; LG(x, 'j', G.uid); note("You joined the clan", 'ok'); } else { x.rq = x.rq || {}; x.rq[G.uid] = now(); note("Your application was sent", 'ok'); } }); },
  accept: (a, o) => atx(a, x => { if (crank(x, 2)) return "You do not have permission"; if (!x.rq || !x.rq[o]) return "The application is gone"; if (Object.keys(x.m).length >= 30) return "The clan is full"; delete x.rq[o]; if (!G.allyOf(o)) { x.m[o] = 1; LG(x, 'j', o); } }), refuse: (a, o) => atx(a, x => { if (crank(x, 2)) return "You do not have permission"; if (x.rq) delete x.rq[o]; }),
  kick: (a, o) => atx(a, x => { if (!x.m[o] || (x.m[G.uid] || 0) <= (x.m[o] || 0)) return "You do not have permission"; delete x.m[o]; LG(x, 'k', o); if (G.srv) enqC(() => G.tp.ayril(o).then(() => G.ku.ayril(o))); }), role: (a, o, r) => atx(a, x => { if (x.m[G.uid] !== 3 || !x.m[o] || o === G.uid) return "You do not have permission"; if (r === 3) x.m[G.uid] = 2; x.m[o] = r; LG(x, 'r', o, r); }),
  leave: a => atx(a, x => { const r = x.m[G.uid]; if (!r) return "You are not in this clan"; delete x.m[G.uid]; const l = Object.keys(x.m); if (!l.length) { if (G.srv) enqC(() => G.ku.ayril(G.uid)); return null; } if (r === 3) x.m[l.sort((p, q) => x.m[q] - x.m[p])[0]] = 3; LG(x, 'l', G.uid); if (G.srv) enqC(() => G.tp.ayril(G.uid).then(() => G.ku.ayril(G.uid))); }),
  info: (a, d, open) => atx(a, x => { if (crank(x, 2)) return "You do not have permission"; x.d = d.slice(0, 280); x.open = open; }),
  ann: (a, t) => atx(a, x => { if (crank(x, 2)) return "You do not have permission"; t = t.trim().slice(0, 200); x.an = t ? { x: t, t: now(), u: G.uid } : null; if (t) LG(x, 'n', G.uid); }),
  emblem: (a, em) => atx(a, x => { if (crank(x, 2)) return "You do not have permission"; x.em = em; }),
  donate(a, r) { if (G.myAlly() !== a) return; if (!E.sum(r)) return note("Enter an amount", 'bad'); G.act(G.cur, v => { if (r.some((x, i) => v.r[i] < x)) return "Not enough resources"; r.forEach((x, i) => v.r[i] -= x); }, async () => { atx(a, x => { const n = E.sum(r); G.tr('give', n); LG(x, 'd', G.uid, n); addXp(x, n); x.gv = x.gv || {}; x.gv[G.uid] = (x.gv[G.uid] || 0) + n; bump(x, 0, G.uid, n); }); note("Your donation reached the clan", 'ok'); }); },
  ask(a, r, n) { if (G.myAlly() !== a) return; n = Math.max(500, Math.min(50000, Math.round(n || 0))); atx(a, x => { trimAid(x); if (x.aid[G.uid]) return "You already have an open request"; x.aid[G.uid] = { r, n, g: 0, k: G.cur, t: now(), by: {} }; LG(x, 'a', G.uid, [r, n]); note("Your request was announced to the clan", 'ok'); }); },
  unask: a => atx(a, x => { trimAid(x); delete x.aid[G.uid]; }),
  give(a, o, n) { if (G.myAlly() !== a) return false; const q = (G.A[a].aid || {})[o]; if (!q || o === G.uid) return false; const r = [0, 0, 0, 0]; r[q.r] = n = Math.min(Math.floor(n), Math.max(0, q.n - q.g)); if (n < 1) { note("Enter an amount", 'bad'); return false; } if (!G.trade(G.cur, q.k, r)) return false; atx(a, x => { trimAid(x); const z = x.aid[o]; if (!z) return; z.g += n; z.by = z.by || {}; const first = !z.by[G.uid]; z.by[G.uid] = (z.by[G.uid] || 0) + n; if (first && n >= Math.min(500, q.n * .1)) { bump(x, 2, G.uid, 1); LG(x, 'h', G.uid, o); } if (z.g >= z.n) delete x.aid[o]; }); return true; },
  claim(a, i) { let ok; if (RM) return; atx(a, x => { if (!x.m[G.uid]) return "You are not in this clan"; const w = x.wk = wk(x), c = w.cl[G.uid] || []; if (w.n[i] < w.t[i]) return "The goal is not complete yet"; if (c.includes(i)) return "You already took this reward"; w.cl[G.uid] = c.concat(i); ok = 1; }).then(() => { if (ok) { G.act(G.cur, v => { v.r[4] += G.clan.GOLD; }); note(`+${G.clan.GOLD} gold`, 'ok'); } }); }
};
/* kendi oyuncu kaydın: yazılana kadar ekrandaki değer geçerli kalır, ödül iki kez alınamaz */
const ov = {}; const setMe = o => { if (RM && !OP) return; Object.assign(ov, o); if (RM) { OP.p.push(...Object.entries(o)); G.P[G.uid] = { ...G.P[G.uid], ...o }; changed('p'); return; } G.P[G.uid] = { ...G.P[G.uid], ...o }; enq(() => S.update('players/' + G.uid, o)).then(() => { for (const k in o) if (ov[k] === o[k]) delete ov[k]; }).catch(() => {}); changed('p'); };
/* --- sohbet --- */
/* yönetimce susturulan oyuncu yazamaz; süre oyuncu kaydındadır, sunucu da aynı kuralı uygular */
const mute = () => { const t = +(G.P[G.uid] || {}).sus || 0, m = Math.ceil((t - now()) / 6e4); if (m <= 0) return false; note(`You cannot send messages for another ${m < 60 ? m + " minutes" : m < 2880 ? Math.ceil(m / 60) + " hours" : Math.ceil(m / 1440) + " days"}`, 'bad'); return true; };
/* yönetimden gelen hediye bir kez alınır, o anki köye eklenir */
G.hdAl = i => { const L = (G.P[G.uid] || {}).hd || [], h = L.find(x => x.i === i); if (!h || !G.cur) return false; setMe({ hd: L.filter(x => x.i !== i) }); G.act(G.cur, v => { h.r.forEach((x, j) => v.r[j] += Math.max(0, +x || 0)); }); return true; };
let lastMsg = 0; G.say = (txt, clan, ex) => { if (mute()) return false; txt = txt.trim().slice(0, 240); if (!txt && !(ex && ex.s)) return false; if (now() - lastMsg < 1500) { note("Slow down a little", 'bad'); return false; } const a = G.myAlly(); if (clan && !a) return false; lastMsg = now(); G.tr('chat'); S.set((clan ? 'achat/' : 'chat/') + rid(), { t: now(), u: G.uid, x: txt, ...(ex || {}), ...(clan ? { a } : {}) }).then(() => { const C = clan ? G.AC : G.C, mine = Object.entries(C).filter(([, m]) => m.u === G.uid).sort((p, q) => p[1].t - q[1].t); if (mine.length > 25) S.del((clan ? 'achat/' : 'chat/') + mine[0][0]); }).catch(() => note("Message could not be sent", 'bad')); return true; };
/* tepki: kişi başına bir tane, aynı tepki geri alır */
G.react = (i, clan, n) => enq(async () => { const p = (clan ? 'achat/' : 'chat/') + i; let ok; for (let i = 0; i < 9 && !(ok = await S.lock(p, 2000)); i++) await new Promise(r => setTimeout(r, 400)); if (!ok) return; const m = await S.get(p); if (!m || !m.u) return S.del(p); m.r = m.r || {}; if (m.r[G.uid] === n) delete m.r[G.uid]; else m.r[G.uid] = n; await S.set(p, m); }).catch(() => {});
G.unsay = (i, clan) => { const m = (clan ? G.AC : G.C)[i]; if (G.srv && (!m || m.u !== G.uid && !(clan && rank(m.a, G.uid) >= 2 && m.a === G.myAlly()))) return; S.del((clan ? 'achat/' : 'chat/') + i).catch(() => {}); };
/* --- arkadaşlık: iki oyuncuya tek kayıt. by isteyen, ok kabul, no geri çevrilme anı, bl engelleyenler --- */
const pid = (a, b) => a < b ? a + '_' + b : b + '_' + a, DAY = 864e5; G.FR = {}; G.DM = {};
const frd = o => G.FR[pid(G.uid, o)], kes = o => { for (const i in G.DM) { const m = G.DM[i]; if (m.u === o || m.o === o) S.del('mesaj/' + i).catch(() => {}); } };
const yaz = (o, d) => { S.set('dost/' + pid(G.uid, o), d).catch(() => note("Could not be saved, try again", 'bad')); return true; };
G.fr = {
  st(o) { const d = frd(o); if (!d) return ''; if (d.bl && d.bl[G.uid]) return 'blk'; if (d.bl) return 'bli'; return d.no ? '' : d.ok ? 'ok' : d.by === G.uid ? 'out' : 'in'; },
  all(k) { const L = []; for (const i in G.FR) { const d = G.FR[i], o = d.a === G.uid ? d.b : d.a; if (Object.hasOwn(G.P, o) && G.fr.st(o) === k) L.push(o); } return L; },
  ask(o) { if (o === G.uid || !Object.hasOwn(G.P, o)) return false; const s = G.fr.st(o), d = frd(o); if (s === 'in') return G.fr.ok(o); if (s === 'ok') { note("You are already friends"); return false; } if (s === 'out') { note("Your request is already sent"); return false; } if (s === 'blk') { note("Unblock them first", 'bad'); return false; }
    if (G.fr.all('ok').length >= 100) { note("Your friend list is full", 'bad'); return false; } if (G.fr.all('out').length >= 30) { note("You have too many pending requests", 'bad'); return false; } if (d && d.no && d.by === G.uid && now() - d.no < DAY) { note("You can send this player another request tomorrow", 'bad'); return false; }
    note("Friend request sent", 'ok'); if (s === 'bli') return true; const [a, b] = [G.uid, o].sort(); return yaz(o, { a, b, by: G.uid, t: now(), ok: 0 }); },
  ok(o) { if (G.fr.st(o) !== 'in') return false; if (G.fr.all('ok').length >= 100) { note("Your friend list is full", 'bad'); return false; } const d = frd(o); note(G.pname(o) + " is now your friend", 'ok'); return yaz(o, { a: d.a, b: d.b, by: d.by, t: now(), ok: 1 }); },
  /* geri çevirme, vazgeçme ve arkadaşlıktan çıkarma */
  no(o) { const s = G.fr.st(o), d = frd(o); if (!'in out ok'.split(' ').includes(s)) return false; if (s === 'ok') { kes(o); S.del('dost/' + pid(G.uid, o)).catch(() => {}); return true; } return yaz(o, { a: d.a, b: d.b, by: d.by, t: d.t, no: s === 'out' ? now() - DAY + 6e5 : now() }); },
  blk(o, on) { if (o === G.uid || !Object.hasOwn(G.P, o)) return false; const d = frd(o), bl = { ...((d && d.bl) || {}) }; if (on) bl[G.uid] = 1; else delete bl[G.uid]; if (on) kes(o); note(on ? G.pname(o) + " is blocked" : "Unblocked", on ? '' : 'ok'); if (!Object.keys(bl).length) { S.del('dost/' + pid(G.uid, o)).catch(() => {}); return true; } const [a, b] = [G.uid, o].sort(); return yaz(o, { a, b, by: G.uid, t: now(), ok: 0, bl }); }
};
/* özel mesaj: yalnız arkadaşlar yazışır, iki kişi arasında son 60 mesaj kalır */
let lastDm = 0; G.dm = (o, txt, ex) => { if (mute()) return false; txt = txt.trim().slice(0, 240); if (!txt && !(ex && ex.s)) return false; if (G.fr.st(o) !== 'ok') { note("You can only message your friends", 'bad'); return false; } if (now() - lastDm < 700) { note("Slow down a little", 'bad'); return false; } lastDm = now(); S.set('mesaj/' + rid(), { t: now(), u: G.uid, o, x: txt, ...(ex || {}) }).catch(() => note("Message could not be sent", 'bad'));
  if (!RM) { const L = Object.entries(G.DM).filter(([, m]) => m.u === o || m.o === o).sort((p, q) => q[1].t - p[1].t); for (const [i] of L.slice(60)) S.del('mesaj/' + i).catch(() => {}); } return true; };
G.dmDel = i => { const m = G.DM[i]; if (!m || m.u !== G.uid) return false; S.del('mesaj/' + i).catch(() => {}); return true; };
/* profil çerçeveleri: ad, nasıl kazanılır, şart(oyuncu kaydı, seviye) */
const say = (p, k) => ((p.gq || {}).ac || []).filter(x => x >= k).length, acik = i => p => (((p.gq || {}).op || [])[i] || 0) > 0;
G.CER = [["Raven Clan", "Level 3 with the Northern Raven Clan", (p, l) => p.tr === 0 && l >= 3], ["Caliphate Gold", "Level 3 with the Sandstone Caliphate", (p, l) => p.tr === 1 && l >= 3], ["Druid Nature", "Level 3 with the Highland Druids", (p, l) => p.tr === 2 && l >= 3], ["Volcanic Ember", "Open a Volcanic Ember Chest", acik(6)], ["Ice Warrior", "Open an Ice Giant Chest", acik(5)], ["Bronze Expedition", "Open to everyone", () => true], ["Silver Knight", "Earn three silver medals", p => say(p, 2) >= 3], ["Golden Royalty", "Earn one gold medal", p => say(p, 3) >= 1], ["Legendary Raid", "Open a Legendary Raid Chest", acik(14)], ["Mystic Rune", "Open a Mystic Rune Talisman", acik(18)]];
G.lvOf = o => 1 + Math.floor(Math.sqrt(G.popOf(o) / 10)); G.cerOk = i => !!G.CER[i][2](G.P[G.uid] || {}, G.lvOf(G.uid));
G.avt = i => { setMe({ av: i }); return true; };
G.cer = i => { if (i > 0 && !G.cerOk(i - 1)) { note("You have not earned this frame yet", 'bad'); return false; } setMe({ cer: i }); return true; };
G.delReport = i => { if (G.srv && !G.R[i]) return; if (RM) { delete G.R[i]; changed('r'); } S.del('reports/' + i).catch(() => {}); };
G.rename = (k, n) => { n = n.trim().slice(0, 20); if (n) G.act(k, v => { v.n = n; }); };
G.claim = i => { const p = G.P[G.uid], q = E.QUESTS[i]; if (!q || (p.q || []).includes(i)) return; if (!q.c(E.advance(clone(G.V[G.cur]), now()), { raids: p.raids, ally: G.myAlly(), villages: G.mine().length })) return; setMe({ q: (p.q || []).concat(i) }); G.act(G.cur, v => { q.r.forEach((x, j) => v.r[j] += x); }); };
G.daily = () => { const DT = t => new Date(t).toLocaleDateString('sv', { timeZone: 'Europe/Istanbul' }), d = DT(now()), p = G.P[G.uid]; if (p.dg === d) return; const st = p.dg === DT(now() - 864e5) ? Math.min(7, (p.ds || 1) + 1) : 1; setMe({ dg: d, ds: st }); G.tr('login'); const pr = Math.max(500, Math.min(20000, E.pop(G.V[G.cur]) * 25)); G.act(G.cur, v => { for (let i = 0; i < 4; i++) v.r[i] += Math.round(pr * (1 + st * .15)); v.r[4] += 5 + st * 3; }); };
G.setMe = setMe; G.note = (...a) => note(...a); G.busy = k => !!pend[k];
G.raided = () => { const p = G.P[G.uid]; if (p && !p.raids) setMe({ raids: 1 }); };
/* --- başlangıç --- */
G.spawn = async (name, tr) => {
  const t = now(); let ring = 0, done; const seed = G.W.seed; const pv = Object.keys(G.V).filter(k => G.V[k].kind === 'v' && G.V[k].o !== 'npc');
  const c = []; for (let x = -18; x <= 18; x++) for (let y = -18; y <= 18; y++) { const k = E.id(x, y); if (E.tile(x, y, seed).k !== 'plain' || G.V[k] || G.KL[k] || E.sezon && E.dist(k, E.sezon.yer()) < 3) continue; let near = 99; pv.forEach(q => near = Math.min(near, E.dist(q, k))); if (near < 5) continue; let npc = 0; for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { const w = E.tile(x + a, y + b, seed); if (w.k === 'npc' && w.L > 5) npc -= 2; } for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) { const w = E.tile(x + a, y + b, seed); if (w.k === 'npc' && w.L < 4) npc++; if (w.k === 'oasis') npc += .5; } c.push([k, Math.abs(E.dist(k, '0_0') - 13) * .6 + (pv.length ? Math.max(0, near - 7) * 1.2 : 0) - Math.min(npc, 4) * 1.6 + Math.random() * 3]); }
  c.sort((a, b) => a[1] - b[1]);
  for (const [k] of c.slice(0, 6)) { const r = await txn(k, v => v ? { err: 1 } : { put: E.newVillage(G.uid, tr, k, name + " Village", t, true) }); if (!r.err) { done = k; break; } }
  if (!done) throw { code: 'full' }; const p = { n: name, tr, born: t, prot: t + 8 * E.H, seen: t, q: [], raids: 0, tu: { s: 0 } }; await S.set('players/' + G.uid, p); G.P[G.uid] = p; G.cur = done; return done;
};
G.start = async function ({ db, uid, owner, on, toast }) {
  changed = on; note = toast; S = RM ? RM.store : db ? online(db) : local(); G.S = S; G.uid = uid || 'ben'; G.owner = owner || S.solo; G.solo = S.solo;
  let w = await S.get('world/main'); if (!w || !w.epoch) { await S.lock('world/main', 4000); w = await S.get('world/main'); if (!w || !w.epoch) { w = { seed: 1 + Math.floor(Math.random() * 9e5), epoch: now() }; await S.set('world/main', w); } } G.W = w;
  const need = new Set(['players', 'villages', 'moves', 'allies']); await new Promise((res, rej) => {
    const T = setTimeout(() => rej({ code: 'timeout' }), 25000), got = (c, cached) => { if (!cached && need.delete(c) && !need.size) { clearTimeout(T); res(); } }, er = e => { G.err = e.code; changed('err'); rej(e); };
    S.sub('players', {}, (m, c) => { G.P = { ...m }; if (m[G.uid]) G.P[G.uid] = { ...m[G.uid], ...ov }; got('players', c); changed('p'); }, er);
    S.sub('villages', {}, (m, c) => { raw = {}; for (const k in m) if (m[k].o) raw[k] = m[k]; const V = {}; for (const k in raw) V[k] = pend[k] && G.V[k] ? G.V[k] : clone(raw[k]); G.V = V; got('villages', c); changed('v'); }, er);
    S.sub('moves', {}, (m, c) => { const o = {}; for (const k in m) if (m[k].k) o[k] = m[k]; G.M = o; got('moves', c); changed('m'); }, er);
    S.sub('allies', {}, (m, c) => { const o = {}; for (const k in m) if (m[k].n) o[k] = m[k]; G.A = o; got('allies', c); changed('a'); ally(); }, er); });
  S.sub('reports', { where: [['to', '==', G.uid]], order: ['t', 'desc'], limit: 60 }, m => { const old = G.R; G.R = m; changed('r', Object.keys(m).filter(k => !old[k])); });
  for (const [c, q] of [['damar', 'DR'], ['kule', 'KL'], ['sezon', 'SZ']]) S.sub(c, {}, m => { G[q] = m; changed('v'); });
  S.sub('boss', {}, m => { const o = {}; for (const k in m) if (m[k].mx) o[k] = m[k]; G.BS = o; changed('b'); });
  S.sub('wars', {}, m => { const o = {}; for (const k in m) if (m[k].st && m[k].p) o[k] = m[k]; G.WR = o; changed('w'); });
  S.sub('chat', { order: ['t', 'desc'], limit: 70 }, m => { G.C = m; changed('c'); });
  if (RM) { S.sub('dost', {}, m => { G.FR = m; changed('c'); }); S.sub('mesaj', { order: ['t', 'desc'], limit: 400 }, m => { G.DM = m; changed('c'); }); }
  S.sub('offers', {}, m => { const o = {}; for (const k in m) if (m[k].o) o[k] = m[k]; G.O = o; changed('o'); });
  function ally() { const a = G.myAlly(); if (a === unAid) return; if (unA) unA(); unA = null; unAid = a; G.AC = {}; if (a) unA = S.sub('achat', { where: [['a', '==', a]], order: ['t', 'desc'], limit: 70 }, m => { G.AC = m; changed('c'); }); }
  ally(); G.ready = true; const mine = G.mine(); if (mine.length) G.cur = mine[0];
  setInterval(sweep, 1000); setInterval(banditTick, 15000);
  setInterval(() => { if (document.visibilityState === 'visible' && G.P[G.uid]) enq(() => S.update('players/' + G.uid, { seen: now() })).catch(() => {}); }, 240e3);
  if (G.P[G.uid]) { enq(() => S.update('players/' + G.uid, { seen: now() })).catch(() => {}); setTimeout(() => { const l = Object.entries(G.R).sort((a, b) => b[1].t - a[1].t); l.slice(45).forEach(([i]) => G.delReport(i)); }, 8000); }
};
/* ---- çevrimiçi sürüm: telefon yalnız gösterir (remote), kayıt sunucuda tutulur (serve) ---- */
G.remote = o => { RM = o; G.rm = 1; }; G.op = x => OP = x === null ? null : { k: [], p: [] };
G.release = op => { if (!op) return; for (const k of op.k) { if (--pend[k] <= 0) { pend[k] = 0; if (raw[k]) G.V[k] = clone(raw[k]); } } for (const [k, v] of op.p) if (ov[k] === v) { delete ov[k]; if (RM.me && k in RM.me()) G.P[G.uid] = { ...G.P[G.uid], [k]: RM.me()[k] }; } changed('v'); };
G.serve = (store, uid, nt) => { S = store; G.S = S; G.uid = uid; note = nt; G.srv = 1; G.ready = true; G.BS = {}; G.WR = {}; G.DR = {}; G.KL = {}; G.SZ = {}; };
G.mirror = (c, i, d) => { if (c === 'villages') { if (d && d.o) { raw[i] = d; if (!pend[i]) G.V[i] = clone(d); } else { delete raw[i]; delete G.V[i]; } return; } if (c === 'world') { if (d) G.W = d; return; } const m = { players: 'P', moves: 'M', allies: 'A', offers: 'O', damar: 'DR', kule: 'KL', sezon: 'SZ', boss: 'BS', wars: 'WR', chat: 'C', achat: 'AC', reports: 'R', dost: 'FR', mesaj: 'DM' }[c]; if (!m || c === 'reports' && d && d.to !== G.uid) return; if (d) G[m][i] = c === 'players' && i === G.uid ? { ...clone(d), ...ov } : clone(d); else delete G[m][i]; };
G.drain = async () => { let a, b; do { a = Q; b = QC; await a; await b; } while (a !== Q || b !== QC); };
G.landOne = land; G.bandits = banditTick;
G.wipe = async () => { if (S.solo) { S.wipe(); return; } for (const [c, m] of [['moves', G.M], ['offers', G.O], ['chat', G.C], ['villages', G.V], ['allies', G.A], ['players', G.P], ['reports', G.R], ['boss', G.BS || {}], ['wars', G.WR || {}]]) for (const k in m) await S.del(c + '/' + k); await S.del('world/main'); };
})();
