/* Realm & Runes — çevrimiçi sunucu girişi: üyelik, komutlar, hesap silme */
import pg from "npm:pg@8.13.1";
import GAME from "./game.js";
import { due, erase, norm, okName, play, tick } from "./core.js";
import { photo } from "./foto.js";
import { codeAt, errs, giveCode, recover, trace } from "./hesap.js";
import { ship } from "./disyedek.js";
import { admin, isOwner, report, ticket } from "./yonet.js";
import { newKeys, okEp, okKeys, send } from "./push.js";

const URL_ = Deno.env.get("SUPABASE_URL")!, SRV = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, ANON = Deno.env.get("SUPABASE_ANON_KEY")!;
const pool = new pg.Pool({ connectionString: Deno.env.get("SUPABASE_DB_URL")!, max: 1, idleTimeoutMillis: 20000 });
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info", "Access-Control-Allow-Methods": "POST, OPTIONS", "Content-Type": "application/json", "Cache-Control": "no-store" };
const json = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: CORS });
const hex = async (s: string) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, "0")).join("");
const mail = async (nm: string) => "p" + (await hex("rr:" + nm)).slice(0, 40) + "@oyuncu.invalid";

type Q = (sql: string, p?: unknown[]) => Promise<any[]>;
async function tx<T>(f: (q: Q) => Promise<T>): Promise<T> {
  const c = await pool.connect();
  try {
    await c.query("begin"); await c.query("set local statement_timeout = '15s'");
    const r = await f(async (s, p = []) => (await c.query(s, p)).rows);
    await c.query("commit"); return r;
  } catch (e) { try { await c.query("rollback"); } catch (_) { /* bağlantı kopmuş olabilir */ } throw e; } finally { c.release(); }
}
/* belli bir sürede en çok kaç istek */
const gate = (k: string, max: number, sec: number) => tx(async (q) => {
  const r = await q("insert into rr.gate as g (k, n, t) values ($1, 1, now()) on conflict (k) do update set n = case when g.t < now() - make_interval(secs => $2) then 1 else g.n + 1 end, t = case when g.t < now() - make_interval(secs => $2) then now() else g.t end returning n", [k, sec]);
  if (Math.random() < 0.02) await q("delete from rr.gate where t < now() - interval '1 day'"); return r[0].n <= max;
});
const seen = new Map<string, { uid: string; till: number; name: string }>(), hits = new Map<string, number[]>();
async function who(req: Request) {
  const t = (req.headers.get("authorization") || "").replace(/^Bearer /i, ""); if (!t || t === ANON) return null;
  const c = seen.get(t); if (c && c.till > Date.now()) return c;
  const r = await fetch(URL_ + "/auth/v1/user", { headers: { apikey: ANON, authorization: "Bearer " + t } }); if (!r.ok) return null;
  const u = await r.json(); if (!u?.id) return null;
  const a = await tx((q) => q("select name from rr.acct where uid = $1", [u.id])); if (!a.length) return null;
  const o = { uid: u.id as string, name: a[0].name as string, till: Date.now() + 120e3 }; if (seen.size > 500) seen.clear(); seen.set(t, o); return o;
}
/* bildirim anahtarları ilk kullanımda sunucuda üretilir, dışarı yalnız açık anahtar çıkar */
let conf: any = null; const SITE = "https://realm-runes.pages.dev";
async function cfg() {
  if (conf) return conf;
  let r = await tx((q) => q("select k, v from rr.conf")); if (!r.some((x) => x.k === "vapid")) { const v = await newKeys(); await tx((q) => q("insert into rr.conf (k, v) values ('vapid', $1) on conflict (k) do nothing", [v])); r = await tx((q) => q("select k, v from rr.conf")); }
  const m = Object.fromEntries(r.map((x) => [x.k, x.v])); return conf = { tick: m.tick || "", vapid: JSON.parse(m.vapid) };
}
async function post(jobs: any[]) {
  if (!jobs.length) return 0; const c = await cfg(), dead: string[] = []; let n = 0;
  for (let i = 0; i < jobs.length; i += 20) await Promise.all(jobs.slice(i, i + 20).map(async (j) => { const r = await send(j, c.vapid, SITE); if (r < 0) dead.push(j.ep); else n += r; }));
  if (dead.length) await tx((q) => q("delete from rr.push where ep = any($1::text[])", [dead])); return n;
}
const later = (p: Promise<unknown>) => { const E = (globalThis as any).EdgeRuntime; p = p.catch((e) => console.error("bildirim", e?.message)); if (E?.waitUntil) E.waitUntil(p); };
/* oyunun sahibine haber: saatte en çok bir */
async function tell(t: string, b: string, k = "haber") { console.error(k, t, b); if (!(await gate(k, 1, 3600))) return; const r = await tx((q) => q("select ep, p, a from rr.push where uid::text = (select v from rr.conf where k = 'yonet')")); await post(r.map((s) => ({ ...s, hot: 0, ttl: 86400, m: { t, b: b.slice(0, 160), k: "h", i: "", x: 1, g: "yon" } }))); }
const give = (p: any) => tx((q) => q("select ep, p, a from rr.push where $1 = '*' or uid::text = $1", [p.o])).then((L) => post(L.map((s) => ({ ...s, hot: 1, ttl: 86400, m: p.m }))));
const ipKey = async (req: Request) => (await hex(SRV.slice(-16) + (req.headers.get("x-forwarded-for") || "?").split(",")[0].trim())).slice(0, 24);
/* şifre unutulunca: ad + kurtarma kodu → yeni şifre, bütün eski oturumlar kapanır, yeni kod verilir */
async function rescue(req: Request, b: any) {
  if (!(await gate("k:" + (await ipKey(req)), 10, 3600))) return json({ e: "many" }, 429);
  const r: any = await recover(tx, async (uid: string, password: string) => { const x = await fetch(URL_ + "/auth/v1/admin/users/" + uid, { method: "PUT", headers: { ...SH, "content-type": "application/json" }, body: JSON.stringify({ password }) }); if (x.ok) return "ok"; const j = await x.json().catch(() => ({})); console.error("kurtarma", x.status, j?.error_code); return j?.error_code === "weak_password" ? "pass" : "auth"; }, norm(String(b.name || "").normalize("NFC").trim().replace(/\s+/g, " ")), b);
  if (r.e) return json(r, 400); seen.clear();
  later(tx((q) => q("select ep, p, a from rr.push where uid = $1::uuid", [r.uid])).then((L) => post(L.map((s) => ({ ...s, hot: 1, ttl: 86400, m: { t: "Şifren değişti", b: "Kurtarma kodunla yeni bir şifre belirlendi.", k: "g", i: "", x: 1 } })))));
  return json({ ok: 1, k: r.k });
}
/* anlık haber: oyuncunun kendi hattına içeriksiz "yenile" işareti; hatları yalnız sunucu kullanabilir */
async function ring(w: any) {
  if (!w || (!w.d && !(w.u || []).length)) return; const payload = w.v ? { v: w.v } : {}, m = (w.d ? ["dunya"] : []).concat((w.u || []).map((u: string) => "u:" + u)).map((topic) => ({ topic, event: "w", payload, private: true }));
  const r = await fetch(URL_ + "/realtime/v1/api/broadcast", { method: "POST", headers: { ...SH, "content-type": "application/json" }, body: JSON.stringify({ messages: m }) }); if (!r.ok) console.error("anlık", r.status, (await r.text()).slice(0, 160));
}
const izAt = new Map<string, number>();
async function mark(req: Request, uid: string, z: unknown) { const k = uid + String(z).slice(0, 8), t = Date.now(); if ((izAt.get(k) || 0) > t - 6 * 36e5) return; if (izAt.size > 2000) izAt.clear(); izAt.set(k, t); const c = /^[0-9a-f]{32}$/.test(String(z || "")) ? (await hex("cz:" + SRV.slice(-16) + z)).slice(0, 24) : ""; await trace(tx, uid, [["c", c], ["i", await ipKey(req)]]); }
async function pushOp(me: { uid: string }, b: any) {
  if (b.op === "vapid") return json({ k: (await cfg()).vapid.pub });
  const ep = String(b.ep || ""); if (!okEp(ep)) return json({ e: "arg" }, 400);
  if (b.op === "pushoff") { await tx((q) => q("delete from rr.push where ep = $1 and uid = $2::uuid", [ep, me.uid])); return json({ ok: 1 }); }
  if (b.op === "push") { const p = String(b.p || ""), a = String(b.a || ""); if (!okKeys(p, a)) return json({ e: "arg" }, 400); const cats = [..."aidom"].filter((c) => String(b.cats ?? "aidom").includes(c)).join("");
    await tx(async (q) => { await q("insert into rr.push (ep, uid, p, a, cats) values ($1, $2::uuid, $3, $4, $5) on conflict (ep) do update set uid = excluded.uid, p = excluded.p, a = excluded.a, cats = excluded.cats, at = now()", [ep, me.uid, p, a, cats]); await q("delete from rr.push where uid = $1::uuid and ep not in (select ep from rr.push where uid = $1::uuid order by at desc limit 5)", [me.uid]); }); return json({ ok: 1 }); }
  if (!(await gate("t:" + me.uid, 5, 300))) return json({ e: "slow" }, 429);
  const s = await tx((q) => q("select ep, p, a from rr.push where ep = $1 and uid = $2::uuid", [ep, me.uid])); if (!s.length) return json({ e: "yok" }, 404);
  return json({ ok: await post([{ ...s[0], hot: 1, ttl: 120, m: { t: "Kuzgunlar hazır!", b: "Köyüne bir şey olursa haberin buradan gelecek.", k: "t", i: "b-savas", x: 1 } }]) });
}
/* profil fotoğrafları: herkese açık depoda, yalnız sunucu yazar */
const SH = { apikey: SRV, authorization: "Bearer " + SRV }, store = {
  put: async (p: string, d: Uint8Array, type: string) => { const r = await fetch(URL_ + "/storage/v1/object/foto/" + p, { method: "POST", headers: { ...SH, "content-type": type, "cache-control": "max-age=31536000" }, body: d }); if (!r.ok) console.error("foto", r.status, (await r.text()).slice(0, 160)); return r.ok; },
  del: async (p: string) => { const r = await fetch(URL_ + "/storage/v1/object/foto/" + p, { method: "DELETE", headers: SH }); if (!r.ok) console.error("foto sil", r.status); },
};
async function signup(req: Request, b: any) {
  const name = String(b.name || "").normalize("NFC").trim().replace(/\s+/g, " "), pass = String(b.pass || ""), nm = norm(name);
  if (!okName(name) || nm.length < 2) return json({ e: "name" }, 400);
  if (pass.length < 8 || pass.length > 72) return json({ e: "pass" }, 400);
  const ip = (req.headers.get("x-forwarded-for") || "?").split(",")[0].trim();
  if (!(await gate("u:" + (await hex(SRV.slice(-16) + ip)).slice(0, 24), 6, 3600))) return json({ e: "many" }, 429);
  if (!(await gate("all", 200, 3600))) return json({ e: "many" }, 429);
  if ((await tx((q) => q("select 1 from rr.acct where nm = $1", [nm]))).length) return json({ e: "taken" }, 409);
  const H = { apikey: SRV, authorization: "Bearer " + SRV, "content-type": "application/json" };
  const r = await fetch(URL_ + "/auth/v1/admin/users", { method: "POST", headers: H, body: JSON.stringify({ email: await mail(nm), password: pass, email_confirm: true }) });
  const u = await r.json().catch(() => ({})); if (!r.ok || !u.id) { console.error("üyelik", r.status, u?.error_code || u?.code || u?.msg); return json({ e: r.status === 422 && /exist/.test(JSON.stringify(u)) ? "taken" : u?.error_code === "weak_password" ? "pass" : "auth" }, 400); }
  try { await tx((q) => q("insert into rr.acct (uid, nm, name) values ($1, $2, $3)", [u.id, nm, name])); }
  catch (e) { await fetch(URL_ + "/auth/v1/admin/users/" + u.id, { method: "DELETE", headers: H }); console.error("üyelik kaydı", (e as Error).message); return json({ e: "taken" }, 409); }
  return json({ ok: 1, k: await giveCode(tx, u.id) });
}
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ ok: 1, oyun: "Realm & Runes" });
  try {
    const raw = await req.text(); if (raw.length > 90000) return json({ e: "big" }, 413);
    const b = JSON.parse(raw || "{}"); if (b.op === "signup") return await signup(req, b); if (b.op === "kurtar") return await rescue(req, b);
    if (b.op === "hata") { if (!(await gate("e:" + (await ipKey(req)), 30, 3600)) || !(await gate("eall", 500, 3600))) return json({ ok: 0 }); const y = await errs(tx, b, req.headers.get("user-agent")); if (y.length) later(tell("Oyunda yeni bir hata var", y[0])); return json({ ok: 1 }); }
    if (b.op === "yedek") { const c = await cfg(); if (!c.tick || req.headers.get("x-tick") !== c.tick) return json({ e: "login" }, 401); try { return json({ ok: 1, ...(await ship((s: string, p: unknown[]) => tx((q) => q(s, p)), c.vapid.jwk, SITE + "/yedek")) }); } catch (e) { later(tell("Dış yedek alınamadı", (e as Error).message)); return json({ e: "yedek" }, 500); } }
    if (b.op === "tick") { const c = await cfg(); if (!c.tick || req.headers.get("x-tick") !== c.tick) return json({ e: "login" }, 401); const J: any = await tx((q) => tick(GAME, q)); later(ring(J.wake)); return json({ ok: 1, n: J.length, g: await post(J) }); }
    const me = await who(req); if (!me) return json({ e: "login" }, 401);
    const n = Date.now(), h = (hits.get(me.uid) || []).filter((t) => n - t < 10e3); if (h.length > 45) return json({ e: "slow" }, 429); h.push(n); hits.set(me.uid, h); if (hits.size > 1000) hits.clear();
    if (["foto", "fotosil", "fotobildir"].includes(b.op)) { if (!(await gate("f:" + me.uid, 12, 3600))) return json({ e: "slow" }, 429); return json(await photo(tx, store, me.uid, b)); }
    if (raw.length > 40000) return json({ e: "big" }, 413);
    if (["vapid", "push", "pushoff", "pushtest"].includes(b.op)) return await pushOp(me, b);
    if (b.op === "kodvar") return json({ t: await codeAt(tx, me.uid), y: (await isOwner(tx, me.uid)) ? 1 : 0 });
    if (b.op === "mbildir") { if (!(await gate("m:" + me.uid, 10, 3600))) return json({ e: "slow" }, 429); const r: any = await report(tx, me.uid, b); if (r.yeni) later(tell("Yeni bir şikâyet var", "Bir oyuncu mesaj bildirdi.", "sikayet")); return json(r, r.e ? 400 : 200); }
    if (b.op === "rapor") { if (!(await gate("r:" + me.uid, 5, 3600))) return json({ e: "slow" }, 429); const r: any = await ticket(tx, me.uid, b, req.headers.get("user-agent")); if (r.ok) later(tell(me.name + " sorun bildirdi", r.x, "rapor")); return json(r.ok ? { ok: 1 } : r, r.ok ? 200 : 400); }
    if (b.op === "yonet") { const r: any = await admin(tx, store, me.uid, b); if (r.push) later(give(r.push)); if (r.wake) later(ring(r.wake)); delete r.push; delete r.wake; return json(r, r.e === "yetki" ? 403 : 200); }
    if (b.op === "kod") { if (!(await gate("y:" + me.uid, 5, 3600))) return json({ e: "slow" }, 429); return json({ k: await giveCode(tx, me.uid) }); }
    if (b.op === "bye") {
      await photo(tx, store, me.uid, { op: "fotosil" });
      await tx((q) => erase(GAME, q, me.uid, me.name)); seen.clear();
      const r = await fetch(URL_ + "/auth/v1/admin/users/" + me.uid, { method: "DELETE", headers: { apikey: SRV, authorization: "Bearer " + SRV } }); return json({ ok: r.ok ? 1 : 0 }, r.ok ? 200 : 500);
    }
    const r: any = await tx((q) => play(GAME, q, me.uid, me.name, b)); if (r.hot) later(tx((q) => due(q)).then(post)); if (r.wake) later(ring(r.wake)); later(mark(req, me.uid, b.z)); delete r.hot; delete r.wake; return json(r);
  } catch (e) { console.error("sunucu", (e as Error)?.stack || e); later(errs(tx, { v: "sunucu", l: [{ m: "Sunucu: " + ((e as Error)?.message || e), s: (e as Error)?.stack, w: "sunucu" }] }, "").then((y) => y.length ? tell("Sunucuda yeni bir hata var", y[0]) : 0)); return json({ e: "hata" }, 500); }
});
