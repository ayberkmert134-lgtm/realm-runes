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
const COLS = "('world','players','villages','moves','allies','boss','wars','offers')";
/* q(sql, değerler) → satırlar; tek bir işlem (transaction) içinde çağrılır */
export async function play(GAME, q, uid, acct, body) {
  await q('select pg_advisory_xact_lock(7411)', []); const cmds = Array.isArray(body.cmds) ? body.cmds.slice(0, 12) : [], chat = cmds.some(c => c && ['say', 'react', 'unsay'].includes(c.c));
  const rows = await q(`select col, id, d from rr.docs where not del and (col in ${COLS} or (col = 'reports' and d->>'to' = $1) ${chat ? "or col in ('chat','achat')" : ''})`, [uid]);
  const X = world(GAME, uid, rows.map(r => [r.col, r.id, typeof r.d === 'string' ? JSON.parse(r.d) : r.d])), { G, D, J, notes } = X, t0 = Date.now();
  if (!G.W || !G.W.epoch) await X.S.set('world/main', { seed: 1 + Math.floor(Math.random() * 9e5), epoch: t0 }); if (!G.W) G.W = D.get('world/main');
  G.cur = G.mine()[0] || null; const base = new Map(rows.map(r => [r.col + '/' + r.id, 1])), out = [];
  try { await X.attempt(() => pulse(X)); } catch (e) { console.error('nabız', e && (e.stack || e.code)); }
  for (const c of cmds) {
    const n0 = notes.length, j0 = J.length; let r = null, err = null;
    try { r = await X.attempt(async () => {
      if (c.c === 'spawn') { if (G.P[uid] && G.mine().length) throw { code: 'own' }; const tr = +(c.a || [])[1]; if (![0, 1, 2].includes(tr)) throw { code: 'arg' }; return await G.spawn(acct, tr); }
      if (!G.P[uid]) throw { code: 'own' }; if (c.c === 'say') { const L = Object.values(c.a && c.a[1] ? G.AC : G.C).filter(m => m.u === uid && t0 - m.t < 1200); if (L.length) throw { code: 'slow' }; }
      return await X.w.Cmd.run(c.c, c.a, c.k); }); X.w.Quest.flush(); await X.settle(); }
    catch (e) { err = (e && e.code) || 'hata'; if (!e || !e.code) console.error('komut', c && c.c, e && e.stack); undoTo(j0); }
    let val = null; try { val = r === undefined ? null : JSON.parse(JSON.stringify(r)); } catch (e) {} out.push({ r: val, e: err, n: notes.slice(n0) });
  }
  function undoTo(n) { X.undo(n); }
  if (cmds.length) try { await X.attempt(() => pulse(X)); } catch (e) { console.error('nabız', e && (e.stack || e.code)); }
  if (G.P[uid]) { const p = D.get('players/' + uid); if (p && t0 - (p.seen || 0) > 100e3) await X.S.update('players/' + uid, { seen: t0 }); }
  const L = Object.entries(G.R).sort((a, b) => b[1].t - a[1].t); for (const [i] of L.slice(60)) await X.S.del('reports/' + i);
  if (chat) for (const c of ['C', 'AC']) for (const [i] of Object.entries(G[c]).sort((a, b) => b[1].t - a[1].t).slice(300)) await X.S.del((c === 'C' ? 'chat/' : 'achat/') + i);
  const ch = [...new Set(J.map(j => j[0]))]; if (ch.length) {
    const W = ch.map(p => { const i = p.indexOf('/'), d = D.get(p) || null; return { col: p.slice(0, i), id: p.slice(i + 1), d, del: !d }; }).filter(x => x.d || base.has(x.col + '/' + x.id));
    if (W.length) { const v = (await q("select nextval('rr.ver')::text v", []))[0].v; await q("insert into rr.docs (col, id, d, v, del, at) select x.col, x.id, case when x.del then null else x.d end, $2::text::bigint, x.del, now() from jsonb_to_recordset($1::text::jsonb) x(col text, id text, d jsonb, del boolean) on conflict (col, id) do update set d = excluded.d, v = excluded.v, del = excluded.del, at = now()", [JSON.stringify(W), String(v)]); }
  }
  if (Math.random() < .01) await q("delete from rr.docs where del and at < now() - interval '2 days'", []);
  const s = (await q('select rr.view($1, $2::text::bigint) s', [uid, String(Math.max(0, Math.floor(+body.since || 0)))]))[0].s; return { out, all: notes.slice(0, out.length ? 0 : 20), sync: typeof s === 'string' ? JSON.parse(s) : s };
}
/* hesabı ve ona ait her şeyi siler */
export async function erase(GAME, q, uid, acct) {
  const a = (await q("select id from rr.docs where col = 'allies' and not del and d->'m' ? $1", [uid]))[0]; if (a) await play(GAME, q, uid, acct, { cmds: [{ c: 'clan.leave', a: [a.id] }], since: 9e15 });
  await q('select pg_advisory_xact_lock(7411)', []); const v = (await q("select nextval('rr.ver')::text v", []))[0].v;
  await q("update rr.docs set d = null, del = true, v = $2::text::bigint, at = now() where not del and ((col = 'players' and id = $1) or (col in ('villages','moves','offers') and d->>'o' = $1) or (col = 'reports' and d->>'to' = $1) or (col in ('chat','achat') and d->>'u' = $1))", [uid, String(v)]);
}
