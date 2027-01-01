/* Realm & Runes — dünya canavarı: her hafta haritaya inen, bütün oyuncuların ortak canını tükettiği dev (kurallar ve kayıt) */
(function () {
const E = window.E, G = window.G, now = () => Date.now(), DAY = 864e5;
const N = [
  { n: 'Fafnir', s: "Runic Dragon", d: "An ancient dragon with lava seeping between its scales. When it spreads its wings, embers rain on villages and its breath melts stone.", c: '#ff742c', hit: "fire breath" },
  { n: 'Gorgoroth', s: "Rock Titan", d: "When the rune on its chest burns, mountains walk with it. The ground splits where its fist lands.", c: '#60ff96', hit: "rock fist" },
  { n: 'Jormung', s: "Ice Giant", d: "A giant that broke its chains in the northern glacier. Its roar freezes lakes, its claw tears down walls.", c: '#82d8ff', hit: "frost breath" },
  { n: 'Azazel', s: "Desert Terror", d: "A giant scorpion that swallows caravans. The burning sting on its tail can pierce a wall.", c: '#ffbe46', hit: "burning sting" },
  { n: 'Kelpie', s: "Sea Monster", d: "A beast from the bottomless deep. Its tentacles drag ships ashore and soldiers into the water.", c: '#46e8c4', hit: "tentacles" } ];
const B = E.boss = { N, wk: t => Math.floor(((t || now()) / DAY + 3) / 7), end: w => ((w + 1) * 7 - 3) * DAY };
/* bir vuruşun gücü ve bedeli */
B.hit = (m, mx, rnd = .5) => { const P = E.power({ tr: m.tr, u: m.u, up: m.up, tx: m.tx }), U = E.U[m.tr]; let s = 0; for (const i of [5, 6]) s += (m.u[i] || 0) * (U[i].a || 20) * (1 + ((m.up || [])[i] || 0) * .025); const h = m.h, a = ((P.t + s) * (1 + (h ? h.ob : 0) / 100) + (h ? h.pw : 0)) * (1 + (m.bp || 0)), q = (m.qt || a) / (mx * .05); return { a, d: Math.max(1, Math.round(a * (.92 + rnd * .16))), l: Math.min(.42, .30 / (1 + q) + .08) * (1 - ((m.tx && m.tx.hl) || 0) / 100) }; };
B.key = w => 'w' + w; const docs = () => G.BS || {};
G.boss = () => { const b = docs()[B.key(B.wk())]; return b && b.mx ? b : null; };
G.bossAt = k => { const b = G.boss(); return b && !b.dead && b.k === k ? b : null; };
B.rank = b => Object.entries(b.by || {}).sort((p, q) => q[1][0] - p[1][0]);
B.clans = b => { const o = {}; for (const [u, x] of Object.entries(b.by || {})) { const a = G.allyOf(u); if (a) o[a] = (o[a] || 0) + x[0]; } return Object.entries(o).sort((p, q) => q[1] - p[1]); };
/* ödül: verdiğin hasara göre. Canavar devrilirse eşya da düşer */
B.prize = (b, u) => { const x = (b.by || {})[u]; if (!x) return null; const L = B.rank(b), r = L.findIndex(q => q[0] === u), sh = Math.min(1, x[0] / b.mx), dn = !!b.dead, n = Math.round(Math.min(x[0], b.mx) * (dn ? .5 : .2) / 10) * 10 + (dn ? 500 : 100), HR = E.hero, TS = [[3, 5], [2, 6], [4, 0], [1, 8], [7, 9]][b.ty], s = [...u].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, b.w); return { r: [n, n, n, n, dn ? 25 + Math.round(90 * sh) : 5 + Math.round(20 * sh)], it: dn ? [HR.KN[Math.floor(E.hash(s, b.w, 5) * 9)] + (r === 0 ? (E.hash(s, b.w, 6) < .4 ? 4 : 3) : r < 3 ? 2 : 1) + TS[E.hash(s, b.w, 7) < .5 ? 0 : 1], ...(r === 0 || E.hash(s, b.w, 8) < (r < 3 ? .5 : .15) ? [HR.relic(b.ty, E.hash(s, b.w, 9))] : []), HR.pot(E.hash(s, b.w, 10))] : [HR.pot(E.hash(s, b.w, 10))], rank: r + 1, d: x[0], n: x[1], sh }; };
B.open = b => b && (b.dead || now() >= B.end(b.w)) && (b.by || {})[G.uid] && !(b.cl || {})[G.uid];
G.bossDue = () => Object.values(docs()).filter(B.open).sort((p, q) => q.w - p.w)[0] || null;
/* güç: son bir haftada görünen oyunculara göre */
G.bossHp = () => { let s = 0; for (const u in G.P) if (now() - (G.P[u].seen || 0) < 7 * DAY) { let a = 0; for (const k in G.V) { const v = G.V[k]; if (v.o === u && v.kind === 'v' && E.U[v.tr]) a += E.power({ tr: v.tr, u: v.u, up: v.up, tx: v.tx }).t; } s += 4000 + G.popOf(u) * 60 + a * 5; } return Math.max(9000, Math.round(s / 500) * 500); };
const spot = w => { const L = [], vs = Object.keys(G.V).filter(k => G.V[k].kind === 'v'), mine = vs.filter(k => G.V[k].o !== 'npc'); let cx = 0, cy = 0; mine.forEach(k => { const [x, y] = E.xy(k); cx += x / mine.length; cy += y / mine.length; }); for (let x = -16; x <= 16; x++) for (let y = -16; y <= 16; y++) { const k = E.id(x, y); if (E.tile(x, y, G.W.seed).k !== 'plain' || G.V[k] || vs.some(q => E.dist(q, k) < 3)) continue; const o = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(p => E.tile(x + p[0], y + p[1], G.W.seed).k === 'plain').length; L.push([Math.hypot(x - cx, y - cy) + E.hash(x, y, w) * 7 - o - ((w + 1) % 5 === 4 ? [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(p => E.tile(x + p[0], y + p[1], G.W.seed).k === 'lake').length * 6 : 0), k]); } L.sort((a, b) => a[0] - b[0]); return L.length ? L[0][1] : '0_0'; };
let busy = 0; G.bossTick = async () => {
  if (busy || !G.ready || !G.BS || !G.P[G.uid] || G.boss()) return; busy = 1; const w = B.wk(), p = 'boss/' + B.key(w), S = G.S;
  try { if (!await S.lock(p, 5000)) return; const x = await S.get(p); if (x && x.mx) return; const mx = G.bossHp(); await S.set(p, { w, ty: (w + 1) % 5, k: spot(w), hp: mx, mx, t: now(), by: {}, lg: [], cl: {}, dead: 0, dn: [] }); for (const k in docs()) if (docs()[k].w < w - 1) await S.del('boss/' + k); }
  catch (e) { console.warn('canavar', e && (e.code || e.message)); } finally { setTimeout(() => busy = 0, 8000); } };
/* kilit altında canı düşür */
G.bossHit = async (i, m, at) => { const w = B.wk(at), p = 'boss/' + B.key(w), S = G.S; let ok; for (let j = 0; j < 12 && !(ok = await S.lock(p, 4000)); j++) await new Promise(r => setTimeout(r, 400 + Math.random() * 400)); if (!ok) throw { code: 'busy' }; const b = await S.get(p); if (!b || !b.mx || b.dead || b.k !== m.to) return null; if ((b.dn || []).includes(i)) return null;
  const L = [m, ...(m.bl || [])], bp = E.birlik(L.length - 1), qt = L.length > 1 ? L.reduce((s, p) => s + B.hit({ ...p, bp }, b.mx).a, 0) : 0, h0 = b.hp; let d = 0; b.by = b.by || {}; /* toplu saldırıda hasar herkesin kendi hanesine yazılır */
  const P = L.map(p => { const z = B.hit({ ...p, bp, qt }, b.mx, Math.random()), n = Math.min(z.d, b.hp); b.hp -= n; d += n; if (n) { const y = b.by[p.o] || [0, 0]; b.by[p.o] = [y[0] + n, y[1] + 1]; b.lg = (b.lg || []).concat({ o: p.o, d: n, t: at }).slice(-12); } return { d: n, l: z.l }; }); b.dn = (b.dn || []).concat(i).slice(-20); if (b.hp <= 0) { b.dead = at; b.last = m.o; } await S.set(p, b); if (G.BS) G.BS[B.key(w)] = b; return { b, d, h0, l: P[0].l, P }; };
G.bossClaim = async w => { const p = 'boss/' + B.key(w), S = G.S; let ok; for (let j = 0; j < 8 && !(ok = await S.lock(p, 3000)); j++) await new Promise(r => setTimeout(r, 400)); if (!ok) return null; const b = await S.get(p); if (!b || !B.open(b)) return null; b.cl = b.cl || {}; b.cl[G.uid] = 1; await S.set(p, b); G.BS[B.key(w)] = b; const z = B.prize(b, G.uid), h = G.hero(); let g = 0; if (h) G.setMe({ h: { ...h, bag: h.bag.concat(z.it).slice(0, 30) } }); else g = z.it.reduce((s, q) => s + E.hero.item(q).g, 0); z.r[4] += g; G.act(G.cur, v => { z.r.forEach((n, j) => v.r[j] += n); }); return { ...z, hero: !!h, b }; };
setInterval(() => { if (G.rm) return; G.bossTick().catch(() => {}); }, 3000);
})();
