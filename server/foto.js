/* Realm & Runes — profil fotoğrafı: küçük kare görsel, sunucuda denetlenir. store: { put(yol, veri, tür), del(yol) } */
const MAX = 60000, SIDE = 512, rnd = () => [...crypto.getRandomValues(new Uint8Array(8))].map(b => b.toString(16).padStart(2, '0')).join('');
/* türü ve boyutu dosyanın kendi başlığından okur; uymayan her şey reddedilir */
export function look(u) {
  const s = (i, n) => String.fromCharCode(...u.slice(i, i + n)); if (u.length < 64 || u.length > MAX) return null;
  if (s(0, 4) === 'RIFF' && s(8, 4) === 'WEBP') { const k = s(12, 4); let w, h; if (k === 'VP8 ') { if (u[23] !== 0x9d || u[24] !== 1 || u[25] !== 0x2a) return null; w = (u[26] | u[27] << 8) & 0x3fff; h = (u[28] | u[29] << 8) & 0x3fff; } else if (k === 'VP8L') { if (u[20] !== 0x2f) return null; const b = u[21] | u[22] << 8 | u[23] << 16 | u[24] << 24; w = (b & 0x3fff) + 1; h = (b >>> 14 & 0x3fff) + 1; } else if (k === 'VP8X') { if (u[20] & 2) return null; w = (u[24] | u[25] << 8 | u[26] << 16) + 1; h = (u[27] | u[28] << 8 | u[29] << 16) + 1; } else return null; return { w, h, ext: 'webp', type: 'image/webp' }; }
  if (u[0] === 0xff && u[1] === 0xd8 && u[2] === 0xff) { let i = 2; while (i + 9 < u.length) { if (u[i] !== 0xff) return null; const m = u[i + 1]; if (m === 0xff) { i++; continue; } if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { h: u[i + 5] << 8 | u[i + 6], w: u[i + 7] << 8 | u[i + 8], ext: 'jpg', type: 'image/jpeg' }; if (m === 0xda) return null; i += 2 + (u[i + 2] << 8 | u[i + 3]); } }
  return null;
}
const okId = s => /^[0-9a-f-]{36}$/.test(String(s || '')), okFt = s => /^[0-9a-f]{16}\.(webp|jpg)$/.test(String(s || ''));
/* oyuncu kaydındaki ft alanını değiştirir, eskisini döndürür */
export const setFt = (tx, uid, ft, ban) => tx(async q => { await q('select pg_advisory_xact_lock(7411)', []); const r = (await q("select d->>'ft' ft, coalesce((d->>'fb')::numeric, 0) fb from rr.docs where col = 'players' and id = $1 and not del", [uid]))[0]; if (!r) return null; if (ft && +r.fb > Date.now()) return { ban: 1 }; const o = {}; if (ban) o.fb = ban;
  await q("update rr.docs set d = (d - 'ft'" + (ft ? " - 'av'" : '') + ") || $2::text::jsonb, v = nextval('rr.ver'), at = now() where col = 'players' and id = $1", [uid, JSON.stringify(ft ? { ...o, ft } : o)]); return { old: r.ft }; });
export async function photo(tx, store, uid, b) {
  if (b.op === 'foto') { let u; try { u = Uint8Array.from(atob(String(b.d || '')), c => c.charCodeAt(0)); } catch (e) { return { e: 'arg' }; } const f = look(u); if (!f || f.w > SIDE || f.h > SIDE || f.w < 64 || f.h < 64) return { e: 'arg' };
    const ft = rnd() + '.' + f.ext; if (!(await store.put(uid + '/' + ft, u, f.type))) return { e: 'hata' }; const r = await setFt(tx, uid, ft); if (!r || r.ban) { await store.del(uid + '/' + ft); return { e: r ? 'ban' : 'own' }; } if (okFt(r.old)) await store.del(uid + '/' + r.old); return { ok: 1, ft }; }
  if (b.op === 'fotosil') { const r = await setFt(tx, uid, null); if (r && okFt(r.old)) await store.del(uid + '/' + r.old); return { ok: 1 }; }
  /* bildirme: bir günlükten eski iki ayrı hesap bildirince fotoğraf kalkar, sahibi üç gün yenisini koyamaz */
  const o = String(b.o || ''); if (!okId(o) || o === uid) return { e: 'arg' }; const n = await tx(async q => { const r = (await q("select d->>'ft' ft from rr.docs where col = 'players' and id = $1 and not del", [o]))[0]; if (!r || !r.ft) return 0; await q('insert into rr.sikayet (o, uid, ft) values ($1::uuid, $2::uuid, $3) on conflict do nothing', [o, uid, r.ft]); return (await q("select count(*)::int n from rr.sikayet s join rr.acct a on a.uid = s.uid where s.o = $1::uuid and s.ft = $2 and a.born < now() - interval '1 day'", [o, r.ft]))[0].n; });
  if (n >= 2) { const r = await setFt(tx, o, null, Date.now() + 3 * 864e5); if (r && okFt(r.old)) await store.del(o + '/' + r.old); } return { ok: 1 };
}
