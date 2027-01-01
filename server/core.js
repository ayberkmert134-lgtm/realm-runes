/* Realm & Runes — sunucu: komutları tek tek, sırayla ve kurallara göre çalıştırır */
export const norm = s => String(s || '').normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('tr');
export const okName = s => typeof s === 'string' && /^[\p{L}\p{N}][\p{L}\p{N} _.-]{0,14}[\p{L}\p{N}]$/u.test(s.trim());
const clone = o => JSON.parse(JSON.stringify(o)), merge = (a, b) => { for (const k in b) if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object') merge(a[k], b[k]); else a[k] = b[k]; return a; };
const breath = () => new Promise(r => setTimeout(r, 0));
function world(GAME, uid, rows) {
  const w = {}, ticks = []; w.window = w; GAME(w, { addEventListener() {}, visibilityState: 'visible' }, (f, ms) => (ticks.push([f, ms]), 0), () => 0, { now: () => Date.now() });
  const G = w.G, E = w.E, D = new Map(), J = [], notes = [];
  const wr = (p, d) => { J.push([p, D.get(p)]); if (d) D.set(p, d); else D.delete(p); const i = p.indexOf('/'); G.mirror(p.slice(0, i), p.slice(i + 1), d || null); };
  const S = { solo: false, get: async p => D.has(p) ? clone(D.get(p)) : null, del: async p => { if (D.has(p)) wr(p, null); }, lock: async () => true, sub: () => () => {},
    set: async (p, d) => { d = clone(d); if (p.startsWith('villages/')) { if (d.kind === 'v') { delete d.pm; d.pp = E.pop(d); } } wr(p, d); }, update: async (p, d) => { if (!D.has(p)) throw { code: 'invalid_argument' }; wr(p, merge(clone(D.get(p)), clone(d))); } };
  G.serve(S, uid, (t, k) => notes.push([String(t), k || '']));
  for (const [c, i, d] of rows) { D.set(c + '/' + i, d); G.mirror(c, i, d); }
  const undo = n => { while (J.length > n) { const [p, d] = J.pop(); if (d) D.set(p, d); else D.delete(p); const i = p.indexOf('/'); G.mirror(p.slice(0, i), p.slice(i + 1), d || null); } };
  const settle = async () => { let n; do { n = J.length; await G.drain(); await breath(); await G.drain(); } while (n !== J.length); };
  const attempt = async f => { const n = J.length; try { const r = await f(); await settle(); return r; } catch (e) { await settle(); undo(n); throw e; } };
  return { G, E, D, J, w, ticks, notes, undo, settle, attempt, S };
}
/* vadesi gelen işler: önce bütün seferler, sonra oyuncunun kendi işleri */
async function pulse(X) {
  const { G } = X; for (let i = 0; i < 300; i++) { const t = Date.now(), m = G.moves().find(q => q.arr <= t); if (!m) break; const { id, ...d } = m; try { await X.attempt(() => G.landOne(id, d)); if (X.D.has('moves/' + id)) throw { code: 'stuck' }; } catch (e) { console.error('sefer', id, e && (e.stack || e.code)); const q = X.D.get('moves/' + id); if (q) { if ((q.er || 0) >= 2) await X.S.del('moves/' + id); else await X.S.update('moves/' + id, { er: (q.er || 0) + 1, arr: t + 60e3 }); } } }
  if (!G.P[G.uid] || !G.mine().length) return; if (!G.mine().includes(G.cur)) G.cur = G.mine()[0];
  for (let k = 0; k < 2; k++) { for (const [f, ms] of X.ticks) if (ms < 5000) f(); await X.settle(); X.w.Quest.flush(); await X.settle(); }
  G.bandits(); await X.settle();
}
/* ---- bildirim planı: oyuncunun yaklaşan işleri; oyun kapalıyken sunucu zamanı gelince haber verir ---- */
const f = n => Math.floor(n).toLocaleString('tr-TR'), left = ms => { const m = Math.max(1, Math.round(ms / 6e4)); return m < 60 ? m + ' dakika' : Math.floor(m / 60) + ' saat' + (m % 60 ? ' ' + m % 60 + ' dakika' : ''); };
function plan({ G, E }, uid) {
  const L = [], t = Date.now(), p = G.P[uid], add = (k, at, c, h, b, go = '') => { if (at > t + 5e3 && at < t + 7 * 864e5) L.push({ k, at, c, t: h, b, go }); }; let full = null; if (!p) return L;
  for (const k of G.mine()) { const v = E.advance(clone(G.V[k]), t), q = (v.q || []).slice().sort((a, b) => a.e - b.e), z = q[q.length - 1]; if (z) add('b' + k, z.e, 'i', 'İnşaat bitti', `${v.n}: ${E.slotName(z.s, v.tr)} ${z.l}. seviye oldu. Sıra boş, yenisini başlat.`);
    if (v.sq) add('s' + k, v.sq.e, 'i', 'Demirhane hazır', `${v.n}: ${E.U[v.tr][v.sq.i].n} ${v.sq.l}. seviyeye yükseldi.`); if (v.aq) add('a' + k, v.aq.e, 'i', 'Akademi hazır', `${v.n}: ${E.U[v.tr][v.aq.i].n} araştırıldı.`);
    for (const y of v.vy || []) add('y' + y.i, y.e, 'd', 'Gemilerin döndü', `${E.sea.IS[y.d].n} seferi bitti, ambarları boşalt.`, 'port');
    const c = E.caps(v), g = E.rates(v); let at = Infinity; for (let i = 0; i < 4; i++) if (g[i] > 0 && v.r[i] < c[i]) at = Math.min(at, t + (c[i] - v.r[i]) / g[i] * E.H); if (at > t + 30 * 6e4 && at < Infinity && (!full || at < full[0])) full = [at, v.n]; }
  if (full) add('full', full[0], 'i', 'Depon doldu', `${full[1]}: hammadde taşıyor. Harcama zamanı!`);
  const h = p.h; if (h && h.av) add('hav', h.av.e, 'd', `${h.n} maceradan döndü`, 'Bakalım neler buldu?', 'hero'); if (h && h.rv) add('hrv', h.rv, 'd', `${h.n} yeniden ayakta`, 'Kahramanın yeni maceraya hazır.', 'hero');
  if (p.tt && p.tt.q) { const T = E.tech.T[p.tt.q.i]; add('tt', p.tt.q.e, 'i', 'Araştırma tamamlandı', `${T.n} hazır. Sıradaki buluşu seç.`, 'tech'); }
  for (const m of G.moves()) if (m.o === uid && m.k === 'ret') { const n = E.sum(m.u || []), l = E.sum((m.r || []).slice(0, 4)); if (n) add('m' + m.id, m.arr, 'd', 'Ordun döndü', `${G.vname(m.to)}: ${f(n)} asker vardı${l ? `, ${f(l)} hammadde getirdi` : ''}.`); }
  return L;
}
/* bu istekte başkasını ilgilendiren olaylar: yola çıkan saldırı, sonuçlanan savaş */
function alerts({ G, D, J, E: X9 }, me, has) {
  const L = [], t = Date.now(), seen = new Set(); for (const [p, was] of J) { if (seen.has(p)) continue; seen.add(p); const d = D.get(p); if (!d) continue; const id = p.slice(p.indexOf('/') + 1);
    if (p.startsWith('dost/') && !d.no && !d.bl) { const o = d.by === d.a ? d.b : d.a; if (d.ok && !(was && was.ok)) L.push({ uid: d.by, k: 'f' + id, c: 'm', t: 'Yeni arkadaşın var', b: `${G.pname(o)} arkadaşlık isteğini kabul etti.`, go: 'dm-' + o }); else if (!d.ok && (!was || was.no)) L.push({ uid: o, k: 'f' + id, c: 'm', t: 'Arkadaşlık isteği', b: `${G.pname(d.by)} seni arkadaş olarak eklemek istiyor.`, go: 'dost' }); }
    if (has(p)) continue; if (p.startsWith('mesaj/')) L.push({ uid: d.o, k: 'd' + id, c: 'm', t: G.pname(d.u), b: d.x || SK[d.s && d.s.k] || 'Mesaj gönderdi', go: 'dm-' + d.u });
    if (p.startsWith('moves/') && (d.k === 'atk' || d.k === 'raid') && d.arr > t) { const v = G.V[d.to]; if (v && v.o !== 'npc' && v.o !== d.o && v.o !== me) L.push({ uid: v.o, k: 'x' + id, c: 'a', t: d.o === 'npc' ? 'Haydutlar yolda!' : 'Saldırı geliyor!', b: `${d.o === 'npc' ? 'Haydut akını' : G.pname(d.o)}, hedef ${v.n}. Varış ${left(d.arr - t)} sonra.`, go: '' }); else if (v && v.o === me && v.o !== d.o) L.push({ uid: v.o, k: 'x' + id, c: 'a', t: 'Haydutlar yolda!', b: `Hedef ${v.n}. Varış ${left(d.arr - t)} sonra.`, go: '' }); }
    if (p.startsWith('moves/') && d.k === 'ret' && d.o !== 'npc' && d.o !== me && d.arr > t) { const n = E9(d.u) + (d.u || []).slice(4).reduce((a, b) => a + b, 0), l = E9(d.r); if (n) L.push({ uid: d.o, k: 'm' + id, at: d.arr, plan: true, c: 'd', t: 'Ordun döndü', b: `${G.vname(d.to)}: ${f(n)} asker vardı${l ? `, ${f(l)} hammadde getirdi` : ''}.`, go: '' }); }
    if (p.startsWith('moves/') && d.k === 'kur' && !was) for (const o in (G.A[d.kl] || {}).m || {}) if (o !== d.o) L.push({ uid: o, k: 'c' + id, c: 'o', t: 'Klan toplanıyor!', b: `${G.pname(d.o)} toplu saldırı çağrısı açtı, hedef ${G.vname(d.hd)}. ${left(d.arr - t)} içinde katıl.`, go: 'toplu' });
    if (p.startsWith('boss/') && d.mx && !d.dead) { const N = X9.boss.N[d.ty]; L.push({ uid: '*', k: p, c: 'o', t: `${N.n} indi!`, b: `${N.s} haritada (${d.k.replace('_', '|')}). Bütün oyuncular birlikte saldırabilir.`, go: 'boss' + d.ty }); }
    if (p.startsWith('moves/') && d.k === 'kvr' && !was) for (const o in (G.A[d.kl] || {}).m || {}) L.push({ uid: o, k: 'u' + id, c: 'a', t: 'Klan kulesine saldırı!', b: `${G.pname(d.o)} kulenize yürüyor. Varış ${left(d.arr - t)} sonra.`, go: '' });
    if (p.startsWith('moves/') && d.k === 'tvr' && !was && d.kl) for (const o in (G.A[d.kl] || {}).m || {}) L.push({ uid: o, k: 'u' + id, c: 'a', t: 'Rün Tahtına saldırı!', b: `${G.pname(d.o)} tahtınıza yürüyor. Varış ${left(d.arr - t)} sonra.`, go: '' });
    if (p.startsWith('reports/') && d.th && d.d === d.to && d.a !== d.to && d.to !== me) { L.push({ uid: d.to, k: 'r' + id, c: 'a', t: d.th.al ? 'Rün Tahtı düştü!' : 'Rün Tahtı savunuldu', b: `${d.an} ${d.th.al ? 'tahtı aldı' : 'geri püskürtüldü'}.`, go: 'rep' }); continue; }
    if (p.startsWith('reports/') && (d.dm != null || d.kh) && d.d === d.to && d.a !== d.to && d.to !== me) { L.push({ uid: d.to, k: 'r' + id, c: 'a', t: d.kh ? (d.kh.dead ? 'Kuleniz yıkıldı!' : 'Kuleniz saldırıya uğradı') : 'Toplayan birliğine saldırı', b: `${d.an}: ${d.R.win ? 'saldıran kazandı' : 'geri püskürtüldü'}.`, go: 'rep' }); continue; }
    if (p.startsWith('reports/') && (d.k === 'atk' || d.k === 'raid') && d.d === d.to && d.a !== d.to && d.to !== me && d.R) { const R = d.R, l = E9(R.loot); L.push({ uid: d.to, k: 'r' + id, c: 'a', t: R.conq ? 'Köyün düştü!' : R.win ? 'Köyün yağmalandı' : 'Savunma başarılı!', b: R.conq ? `${d.vn} artık ${d.an} yönetiminde.` : R.win ? `${d.vn}: ${d.an} ${l ? f(l) + ' hammadde götürdü' : 'savunmanı kırdı ama eli boş döndü'}.` : `${d.vn}: ${d.an} geri püskürtüldü.`, go: 'rep' }); } }
  return L;
}
const SK = { loc: 'Konum paylaştı', item: 'Eşya paylaştı', hero: 'Kahramanını paylaştı', rep: 'Savaş raporu paylaştı', stk: 'Çıkartma gönderdi' };
const E9 = l => (l || []).slice(0, 4).reduce((a, b) => a + b, 0);
async function queue(q, X, uid, has) {
  const A = alerts(X, uid, has), P = uid ? plan(X, uid) : []; if (uid) await q('delete from rr.due where uid = $1::uuid and plan', [uid]);
  const L = P.map(x => ({ ...x, uid, plan: true })).concat(A.map(x => ({ at: Date.now(), plan: false, ...x }))); if (!L.length) return 0;
  await q("insert into rr.due (uid, k, at, plan, c, t, b, go) select p.uid, x.k, to_timestamp(x.at / 1000), x.plan, x.c, x.t, x.b, x.go from jsonb_to_recordset($1::text::jsonb) x(uid text, k text, at double precision, plan boolean, c text, t text, b text, go text) join (select distinct uid from rr.push) p on x.uid = '*' or p.uid::text = x.uid on conflict (uid, k) do nothing", [JSON.stringify(L)]); return A.filter(x => !x.plan).length;
}
/* zamanı gelenleri kuyruktan alır, gönderilecek paketleri verir. Oyun açıkken yalnız saldırılar gider */
export async function due(q) {
  const R = await q("with x as (delete from rr.due where at <= clock_timestamp() returning *) select x.uid::text uid, x.c, x.t, x.b, x.go, extract(epoch from now() - x.at) age, coalesce((d.d->>'seen')::numeric, 0) seen from x left join rr.docs d on d.col = 'players' and d.id = x.uid::text and not d.del order by x.at", []); if (!R.length) return [];
  const S = await q('select ep, uid::text uid, p, a, cats from rr.push where uid::text = any($1::text[])', [[...new Set(R.map(r => r.uid))]]), out = [];
  for (const s of S) for (const c of 'aidom') { if (!s.cats.includes(c)) continue; const L = R.filter(r => r.uid === s.uid && r.c === c && +r.age < 7200 && (c === 'a' || c === 'm' || Date.now() - +r.seen > 150e3)); if (!L.length) continue; const z = L[L.length - 1], n = L.length;
    out.push({ ep: s.ep, p: s.p, a: s.a, hot: c === 'a' || c === 'm', ttl: c === 'a' ? 1800 : 14400, m: { t: n > 1 && c === 'm' ? n + ' yeni mesaj' : n > 1 && c !== 'a' ? (c === 'd' ? 'Birliklerin döndü' : 'Köyünde işler bitti') : z.t, b: n > 1 ? L.slice(-3).map(x => c === 'a' ? x.b : c === 'm' ? x.t + ': ' + x.b : x.t).join(c === 'a' || c === 'm' ? '\n' : ', ') + (n > 3 ? ` ve ${n - 3} haber daha` : '') : z.b, g: c === 'm' && new Set(L.map(x => x.go)).size > 1 ? 'dost' : z.go.replace(/^boss\d$/, 'boss'), k: c, i: c === 'm' ? '' : c === 'a' ? 'b-savas' : c === 'o' ? 'b-canavar' + ['', 'b', 'c', 'd', 'e'][+z.go.slice(4) || 0] : c === 'd' ? (L.some(x => x.go === 'hero') && n < 2 ? 'b-ganimet' : 'b-liman') : L.some(x => /^Depon/.test(x.t)) ? 'b-ganimet' : '' } }); }
  return out;
}
/* dakikalık iş: kimse çevrimiçi değilken de varan seferleri sonuçlandırır */
/* değişen kayıtlar kimi ilgilendiriyor: yalnız son on dakikada oyunda görünenlere "yenile" işareti gider, içerik gitmez */
function wakes({ G, D, J }, me, v) {
  const u = new Set(), was = new Map(), t = Date.now(); let d = 0; for (const [p, x] of J) if (!was.has(p)) was.set(p, x);
  for (const [p, x] of was) { const c = p.slice(0, p.indexOf('/')), i = p.slice(c.length + 1), L = [D.get(p), x].filter(Boolean), own = k => (G.V[k] || {}).o; if (c === 'chat' || c === 'boss') { d = 1; continue; }
    for (const z of L) { if (c === 'mesaj') u.add(z.u).add(z.o); else if (c === 'dost') u.add(z.a).add(z.b); else if (c === 'reports') u.add(z.to); else if (c === 'villages') u.add(z.o); else if (c === 'players') u.add(i); else if (c === 'moves') { u.add(z.o).add(own(z.to)).add(own(z.from)); (z.bl || []).forEach(q => u.add(q.o)); if (z.kl) Object.keys((G.A[z.kl] || {}).m || {}).forEach(o => u.add(o)); } else if (c === 'achat') Object.keys((G.A[z.a] || {}).m || {}).forEach(o => u.add(o)); else if (c === 'allies') Object.keys(z.m || {}).forEach(o => u.add(o)); else if (c === 'wars') [z.a, z.b].forEach(a => Object.keys((G.A[a] || {}).m || {}).forEach(o => u.add(o))); } }
  return { d, v, u: [...u].filter(o => o && o !== me && o !== 'npc' && G.P[o] && G.P[o].seen > t - 6e5).slice(0, 90) };
}
/* oyuncular arası kaynak akışı: yönetim panelindeki şüpheli listesi için */
function flows({ G, D, J }) {
  const L = [], seen = new Set(); for (const [p, x] of J) { if (seen.has(p)) continue; seen.add(p); if (x) continue; const d = D.get(p); if (!d) continue;
    if (p.startsWith('moves/') && d.k === 'trd') { const o = (G.V[d.to] || {}).o, n = Math.round((d.r || []).reduce((a, b) => a + b, 0)); if (o && o !== d.o && o !== 'npc' && n > 0) L.push({ a: d.o, b: o, n, k: 't' }); }
    if (p.startsWith('reports/') && d.R && d.to === d.a && d.d && d.d !== 'npc' && d.d !== d.a) { const n = Math.round((d.R.loot || []).reduce((a, b) => a + b, 0)); if (n > 0) L.push({ a: d.d, b: d.a, n, k: 'y' }); } } return L.filter(x => /^[0-9a-f-]{36}$/.test(x.a) && /^[0-9a-f-]{36}$/.test(x.b));
}
export async function tick(GAME, q) { const n = (await q("select count(*)::int n from rr.docs where col = 'moves' and not del and (d->>'arr')::numeric <= extract(epoch from now()) * 1000", []))[0].n, r = n ? await play(GAME, q, null, '', {}) : {}, L = await due(q); L.wake = r.wake; return L; }
const COLS = "('world','players','villages','moves','allies','boss','wars','offers','damar','kule','sezon')";
/* q(sql, değerler) → satırlar; tek bir işlem (transaction) içinde çağrılır */
export async function play(GAME, q, uid, acct, body) {
  await q('select pg_advisory_xact_lock(7411)', []); const none = !uid; if (none) uid = '-'; const cmds = Array.isArray(body.cmds) ? body.cmds.slice(0, 12) : [], chat = cmds.some(c => c && ['say', 'react', 'unsay'].includes(c.c)), dms = cmds.some(c => c && ['dm', 'dmDel', 'fr.no', 'fr.blk'].includes(c.c));
  const rows = await q(`select col, id, d from rr.docs where not del and (col in ${COLS} or (col = 'reports' and d->>'to' = $1) or (col = 'dost' and $1 <> '-' and position($1 in id) > 0) ${dms ? "or (col = 'mesaj' and $1 in (d->>'u', d->>'o'))" : ''} ${chat ? "or col in ('chat','achat')" : ''})`, [uid]);
  const X = world(GAME, uid, rows.map(r => [r.col, r.id, typeof r.d === 'string' ? JSON.parse(r.d) : r.d])), { G, D, J, notes } = X, t0 = Date.now();
  if (!G.W || !G.W.epoch) await X.S.set('world/main', { seed: 1 + Math.floor(Math.random() * 9e5), epoch: t0 }); if (!G.W) G.W = D.get('world/main');
  G.cur = G.mine()[0] || null; const base = new Map(rows.map(r => [r.col + '/' + r.id, 1])), out = [];
  try { await X.attempt(() => pulse(X)); } catch (e) { console.error('nabız', e && (e.stack || e.code)); }
  for (const c of cmds) {
    const n0 = notes.length, j0 = J.length; let r = null, err = null;
    try { r = await X.attempt(async () => {
      if (c.c === 'spawn') { if (G.P[uid] && G.mine().length) throw { code: 'own' }; const tr = +(c.a || [])[1]; if (![0, 1, 2].includes(tr)) throw { code: 'arg' }; return await G.spawn(acct, tr); }
      if (!G.P[uid]) throw { code: 'own' }; if (c.c === 'say') { const L = Object.values(c.a && c.a[1] ? G.AC : G.C).filter(m => m.u === uid && t0 - m.t < 1200); if (L.length) throw { code: 'slow' }; } if (c.c === 'dm' && Object.values(G.DM).filter(m => m.u === uid && t0 - m.t < 60e3).length >= 25) throw { code: 'slow' };
      return await X.w.Cmd.run(c.c, c.a, c.k); }); X.w.Quest.flush(); await X.settle(); }
    catch (e) { err = (e && e.code) || 'hata'; if (!e || !e.code) console.error('komut', c && c.c, e && e.stack); undoTo(j0); }
    let val = null; try { val = r === undefined ? null : JSON.parse(JSON.stringify(r)); } catch (e) {} out.push({ r: val, e: err, n: notes.slice(n0) });
  }
  function undoTo(n) { X.undo(n); }
  if (cmds.length) try { await X.attempt(() => pulse(X)); } catch (e) { console.error('nabız', e && (e.stack || e.code)); }
  if (G.P[uid]) { const p = D.get('players/' + uid); if (p && t0 - (p.seen || 0) > 100e3) await X.S.update('players/' + uid, { seen: t0 }); }
  const L = Object.entries(G.R).sort((a, b) => b[1].t - a[1].t); for (const [i] of L.slice(60)) await X.S.del('reports/' + i);
  if (chat) for (const c of ['C', 'AC']) for (const [i] of Object.entries(G[c]).sort((a, b) => b[1].t - a[1].t).slice(300)) await X.S.del((c === 'C' ? 'chat/' : 'achat/') + i);
  const ch = [...new Set(J.map(j => j[0]))]; let wake = null; if (ch.length) {
    const W = ch.map(p => { const i = p.indexOf('/'), d = D.get(p) || null; return { col: p.slice(0, i), id: p.slice(i + 1), d, del: !d }; }).filter(x => x.d || base.has(x.col + '/' + x.id));
    if (W.length) { const v = (await q("select nextval('rr.ver')::text v", []))[0].v; wake = wakes(X, uid, +v); const F = flows(X); if (F.length) await q('insert into rr.akis (a, b, n, k) select x.a, x.b, x.n, x.k from jsonb_to_recordset($1::text::jsonb) x(a uuid, b uuid, n int, k text) where exists (select 1 from rr.acct where uid = x.a) and exists (select 1 from rr.acct where uid = x.b)', [JSON.stringify(F)]); await q("insert into rr.docs (col, id, d, v, del, at) select x.col, x.id, case when x.del then null else x.d end, $2::text::bigint, x.del, now() from jsonb_to_recordset($1::text::jsonb) x(col text, id text, d jsonb, del boolean) on conflict (col, id) do update set d = excluded.d, v = excluded.v, del = excluded.del, at = now()", [JSON.stringify(W), String(v)]); }
  }
  if (Math.random() < .01) await q("delete from rr.docs where del and at < now() - interval '2 days'", []);
  const hot = await queue(q, X, none ? null : uid, p => base.has(p)); if (none) return { hot, wake };
  const s = (await q('select rr.view($1, $2::text::bigint) s', [uid, String(Math.max(0, Math.floor(+body.since || 0)))]))[0].s; return { hot, wake, out, all: notes.slice(0, out.length ? 0 : 20), sync: typeof s === 'string' ? JSON.parse(s) : s };
}
/* hesabı ve ona ait her şeyi siler */
export async function erase(GAME, q, uid, acct) {
  const a = (await q("select id from rr.docs where col = 'allies' and not del and d->'m' ? $1", [uid]))[0]; if (a) await play(GAME, q, uid, acct, { cmds: [{ c: 'clan.leave', a: [a.id] }], since: 9e15 });
  await q('select pg_advisory_xact_lock(7411)', []); const v = (await q("select nextval('rr.ver')::text v", []))[0].v;
  await q("update rr.docs set d = null, del = true, v = $2::text::bigint, at = now() where not del and ((col = 'players' and id = $1) or (col in ('villages','moves','offers','damar') and d->>'o' = $1 and not coalesce(jsonb_array_length(d->'bl') > 0, false)) or (col = 'reports' and d->>'to' = $1) or (col in ('chat','achat') and d->>'u' = $1) or (col = 'dost' and position($1 in id) > 0) or (col = 'mesaj' and $1 in (d->>'u', d->>'o')))", [uid, String(v)]);
}
