/* Realm & Runes — günlük yedeğin ayrı yerdeki kopyası. Paket sıkıştırılır, sunucunun imza anahtarıyla imzalanır, functions/yedek.js imzayı denetleyip saklar */
const S = crypto.subtle, te = new TextEncoder(), hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''), b64 = b => btoa(String.fromCharCode(...new Uint8Array(b)));
const zip = async s => new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
/* dünya + hesaplar. Sohbet ve özel mesajlar yedeğe girmez */
export async function pack(q) {
  let y = (await q("select gun::text gun, n, d from rr.yedek where gun = (now() at time zone 'Europe/Istanbul')::date", []))[0]; if (!y) { await q('select rr.yedekle()', []); y = (await q('select gun::text gun, n, d from rr.yedek order by gun desc limit 1', []))[0]; }
  const acct = await q('select uid::text uid, nm, name, born, kk, kt from rr.acct order by born', []), users = await q('select id::text id, email, encrypted_password, email_confirmed_at, created_at from auth.users where id in (select uid from rr.acct)', []);
  return { surum: 1, gun: y.gun, n: y.n, docs: typeof y.d === 'string' ? JSON.parse(y.d) : y.d, acct, users };
}
export async function ship(q, jwk, url, f = fetch) {
  const p = await pack(q), z = await zip(JSON.stringify(p)), t = String(Date.now()), o = hex(await S.digest('SHA-256', z)), k = await S.importKey('jwk', jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']), i = b64(await S.sign({ name: 'ECDSA', hash: 'SHA-256' }, k, te.encode(`yedek.${p.gun}.${t}.${o}`)));
  const r = await f(url, { method: 'POST', headers: { 'content-type': 'application/gzip', 'x-gun': p.gun, 'x-zaman': t, 'x-ozet': o, 'x-imza': i }, body: z }), j = await r.json().catch(() => ({})); if (!r.ok || j.ozet !== o) throw new Error('dış yedek ' + r.status + ' ' + JSON.stringify(j).slice(0, 120));
  const s = { gun: p.gun, n: p.n, hesap: p.acct.length, bayt: z.length, ozet: o, at: +t }; await q("insert into rr.conf (k, v) values ('disyedek', $1) on conflict (k) do update set v = excluded.v", [JSON.stringify(s)]); return s;
}
