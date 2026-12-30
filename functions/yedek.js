/* Realm & Runes — günlük yedeği ayrı depoda (KV) saklar. Yalnız oyun sunucusunun imzaladığı paketi kabul eder, içeriği dışarı vermez.
   Aşağıdaki anahtar imzayı denetleyen açık anahtardır, gizli değildir. */
const PUB = 'BE9OvP9M0etvSeuoVlIFjf4pw_qAfJB0MUWfvxt2xoAQksOhxtBAfZlBUuxkmFws22kLDhjxXUDKJUNXPuNTHq4', MAX = 24e6;
const un = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)), out = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
export async function onRequestPost({ request: r, env }) {
  const h = n => r.headers.get(n) || '', gun = h('x-gun'), t = h('x-zaman'), o = h('x-ozet'); if (!env.YEDEK) return out({ e: 'depo' }, 503);
  if (!/^\d{4}-\d\d-\d\d$/.test(gun) || !/^\d{13}$/.test(t) || !/^[0-9a-f]{64}$/.test(o) || Math.abs(Date.now() - t) > 3e5 || +h('content-length') > MAX) return out({ e: 'arg' }, 400);
  let ok = false; try { const k = await crypto.subtle.importKey('raw', un(env.PUB || PUB), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']); ok = await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, k, un(h('x-imza')), new TextEncoder().encode(`yedek.${gun}.${t}.${o}`)); } catch (e) { ok = false; } if (!ok) return out({ e: 'imza' }, 401);
  const b = await r.arrayBuffer(), s = [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join(''); if (s !== o || b.byteLength > MAX) return out({ e: 'ozet' }, 400);
  const m = { metadata: { gun, ozet: o, bayt: b.byteLength, at: +t } }; await env.YEDEK.put('gun-' + gun, b, { ...m, expirationTtl: 35 * 86400 });
  const a = 'ay-' + gun.slice(0, 7); if (!(await env.YEDEK.getWithMetadata(a, 'stream')).metadata) await env.YEDEK.put(a, b, { ...m, expirationTtl: 400 * 86400 }); return out({ ok: 1, ozet: s, bayt: b.byteLength });
}
export const onRequest = () => out({ e: 'yok' }, 404);
