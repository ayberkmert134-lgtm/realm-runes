/* Realm & Runes — hesap kurtarma kodu ve oyuncu telefonlarından gelen hata kayıtları */
const AB = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
const hex = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');
/* 16 karakter, 79 bit: tahmin edilemez. I, L, O, 0 ve 1 karışmasın diye yok */
export function newCode() { let o = ''; while (o.length < 16) for (const b of crypto.getRandomValues(new Uint8Array(24))) if (b < 248 && o.length < 16) o += AB[b % 31]; return o.match(/.{4}/g).join('-'); }
export const okCode = c => { const s = String(c || '').toUpperCase().replace(/[^0-9A-Z]/g, ''); return s.length === 16 && [...s].every(x => AB.includes(x)) ? s : ''; };
const sum = (uid, c) => hex('kk:' + uid + ':' + okCode(c));
/* yeni kod verir; sunucuda yalnız özeti kalır, eski kod geçersiz olur */
export async function giveCode(tx, uid) { const k = newCode(), h = await sum(uid, k), r = await tx(q => q('update rr.acct set kk = $2, kt = now() where uid = $1::uuid returning uid', [uid, h])); return r.length ? k : null; }
export const codeAt = async (tx, uid) => { const r = await tx(q => q('select extract(epoch from kt) * 1000 t from rr.acct where uid = $1::uuid and kk is not null', [uid])); return r.length ? Math.floor(+r[0].t) : 0; };
/* ad + kod + yeni şifre. setPass(uid, şifre) → 'ok' | 'pass' | 'auth'. Ad yoksa da kod yanlışsa da yanıt aynıdır */
export async function recover(tx, setPass, nm, b) {
  const p = String(b.pass || ''); if (p.length < 8 || p.length > 72) return { e: 'pass' }; const c = okCode(b.kod); if (!c) return { e: 'kod' };
  const a = (await tx(q => q('select uid::text uid, kk from rr.acct where nm = $1', [nm])))[0], h = await sum(a ? a.uid : 'yok', c); if (!a || !a.kk || a.kk !== h) return { e: 'kod' };
  const s = await setPass(a.uid, p); if (s !== 'ok') return { e: s };
  await tx(q => q('delete from auth.sessions where user_id = $1::uuid', [a.uid])); return { ok: 1, uid: a.uid, k: await giveCode(tx, a.uid) };
}
/* hesabın açıldığı telefon ve bağlantı: yalnız tek yönlü özet, 14 gün */
export const trace = (tx, uid, L) => tx(async q => { for (const [k, h] of L) if (h) await q('insert into rr.iz (uid, k, h) values ($1::uuid, $2, $3) on conflict (uid, k, h) do update set son = now()', [uid, k, h]); if (Math.random() < .03) { await q("delete from rr.iz where son < now() - interval '14 days'", []); await q("delete from rr.akis where at < now() - interval '14 days'", []); } });
/* ---- hata kayıtları: aynı hata tek satırda sayılır, oyuncu kimliği yazılmaz ---- */
const cut = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, ' ').replace(/([?#])[^\s:)]*/g, '$1').replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f-]{20,}/gi, '#').replace(/eyJ[\w.-]{20,}/g, '#').slice(0, n);
export async function errs(tx, b, ua) {
  const L = Array.isArray(b.l) ? b.l.slice(0, 6) : [], out = [], v = cut(b.v, 16), u = cut(cut(ua, 170) + ' ' + cut(b.ek, 40), 220);
  for (const x of L) { const m = cut(x && x.m, 300), s = cut(x && x.s, 1500), w = cut(x && x.w, 40); if (!m.trim()) continue; const k = (await hex(w + '|' + m.replace(/\d+/g, '#') + '|' + (s.split('\n').find(l => /\.js/.test(l)) || '').replace(/^.*\//, '').replace(/[)\s]/g, ''))).slice(0, 16);
    const r = await tx(async q => { const z = (await q('update rr.hata h set n = h.n + 1, son = now(), v = $2, ua = $3, bitti = case when h.v <> $2 then false else h.bitti end from (select k, bitti e from rr.hata where k = $1 for update) o where h.k = o.k returning o.e and not h.bitti yeni', [k, v, u]))[0]; if (z) return z.yeni; if ((await q('select count(*)::int n from rr.hata', []))[0].n >= 400) return false; await q('insert into rr.hata (k, m, s, w, v, ua) values ($1, $2, $3, $4, $5, $6) on conflict (k) do nothing', [k, m, s, w, v, u]); return true; }); if (r) out.push(m); }
  if (Math.random() < .05) await tx(q => q("delete from rr.hata where son < now() - interval '30 days'", [])); return out;
}
