/* Realm & Runes — araştırma ağacı: üç dal, 25 buluş. Veriler, etkiler ve başlatma */
(function () {
const E = window.E, G = window.G, now = () => Date.now();
/* b: dal, r: sıra, x: yatay yer (%), p: önceki buluşlar, k: etki anahtarı, v: seviye başına %, d: ne işe yarar */
const T = [
  { b: 0, r: 0, x: 50, n: "Iron Plows", k: ['p3'], v: 3, d: "Grain production", t: "The soil is tilled deeper and the fields yield more." },
  { b: 0, r: 1, x: 18, n: "Sharp Axes", p: [0], k: ['p0'], v: 3, d: "Wood production", t: "Woodcutters fell more trees in the same day." },
  { b: 0, r: 1, x: 50, n: "Closed Kilns", p: [0], k: ['p1'], v: 3, d: "Brick production", t: "Bricks bake faster and without cracks." },
  { b: 0, r: 1, x: 82, n: "Deep Mines", p: [0], k: ['p2'], v: 3, d: "Iron production", t: "Supported tunnels lead to the bottom of the vein." },
  { b: 0, r: 2, x: 30, n: "Stone Storehouses", p: [1, 2], k: ['cp'], v: 5, d: "Warehouse, granary and treasury capacity", t: "Damp and mice are no longer your problem." },
  { b: 0, r: 2, x: 70, n: "Gold Vein", p: [2, 3], k: ['gd'], v: 10, d: "Gold production", t: "The treasury's masters draw more gold from the ore." },
  { b: 0, r: 3, x: 50, n: "Master Builders", p: [4, 5], k: ['bt'], v: 3, d: "Construction time", s: -1, t: "Scaffolds, cranes and a good plan." },
  { b: 0, r: 4, x: 50, n: "Age of Plenty", p: [6], k: ['p0', 'p1', 'p2', 'p3'], v: 3, d: "All resource production", age: 1, t: "The kingdom's richest days begin." },
  { b: 1, r: 0, x: 50, n: "Drill Formation", k: ['tt'], v: 3, d: "Troop training time", s: -1, t: "Recruits take the field without waiting for dawn." },
  { b: 1, r: 1, x: 18, n: "Honed Steel", p: [8], k: ['ai'], v: 2, d: "Attack of foot troops", t: "Every sword meets the whetstone before battle." },
  { b: 1, r: 1, x: 50, n: "Loot Wagons", p: [8], k: ['ca'], v: 5, d: "Troop carrying capacity", t: "Nobody returns empty handed from a raid." },
  { b: 1, r: 1, x: 82, n: "War Horses", p: [8], k: ['ac'], v: 2, d: "Cavalry attack", t: "Horses that carry armor and never shy from noise." },
  { b: 1, r: 2, x: 30, n: "Night Forge", p: [9, 10], k: ['sm'], v: 4, d: "Smithy upgrade time", s: -1, t: "The anvil is not silent even at night." },
  { b: 1, r: 2, x: 70, n: "Siege Mastery", p: [10, 11], k: ['si'], v: 6, d: "Ram and catapult power", t: "The stones now know where to fall." },
  { b: 1, r: 3, x: 50, n: "Steel Soles", p: [12, 13], k: ['sp'], v: 3, d: "March speed", t: "Sturdy boots, short road." },
  { b: 1, r: 4, x: 50, n: "Age of War", p: [14], k: ['ai', 'ac'], v: 3, d: "Attack of all troops", age: 1, t: "Those who see your banner shut their gates first." },
  { b: 2, r: 0, x: 50, n: "Strong Mortar", k: ['wl'], v: 2, d: "Village defense", t: "The stones of the wall hold tighter." },
  { b: 2, r: 1, x: 18, n: "Shield Wall", p: [16], k: ['di'], v: 2, d: "Defense against infantry", t: "Shoulder to shoulder, shield to shield." },
  { b: 2, r: 1, x: 50, n: "Secret Cellars", p: [16], k: ['hd'], v: 8, d: "Amount kept in the hideout", t: "The raider searches and finds nothing." },
  { b: 2, r: 1, x: 82, n: "Spear Line", p: [16], k: ['dc'], v: 2, d: "Defense against cavalry", t: "Horses do not charge at points." },
  { b: 2, r: 2, x: 30, n: "Spy Network", p: [17, 18], k: ['sc'], v: 6, d: "Scout strength", t: "You have an ear in every inn." },
  { b: 2, r: 2, x: 70, n: "Winter Rations", p: [18, 19], k: ['up'], v: 3, d: "Grain eaten by troops", s: -1, t: "Dried meat, salted fish, measured rations." },
  { b: 2, r: 3, x: 50, n: "Healers", p: [20, 21], k: ['hl'], v: 2, d: "Troops lost in battle", s: -1, t: "The wounded are not left on the field." },
  { b: 2, r: 4, x: 50, n: "Age of Castles", p: [22], k: ['wl'], v: 3, d: "All defense", age: 1, t: "An army that sees these walls thinks of turning back." },
  { b: 3, r: 5, x: 50, n: "Crown of the Kingdom", p: [7, 15, 23], k: ['q1'], v: 1, m: 1, d: "1 more slot in the build queue", t: "The crown of a ruler who opened all three ages." }
];
const X = E.tech = { T, B: ["Plenty", "War", "Castle"], N: T.length };
X.max = i => T[i].m || 5; X.sum = l => l.reduce((a, b) => a + b, 0);
/* gereken Akademi: alt sıralar ve üst seviyeler daha büyük Akademi ister */
X.acad = (i, l) => T[i].m ? 18 : [1, 3, 6, 9, 12][T[i].r] + l - 1; X.par = i => T[i].m ? 1 : T[i].r === 4 ? 3 : 2;
const RT = [[1, .9, .7, .5], [.8, 1, .9, .6], [.7, .8, 1.1, .8]], CB = [260, 520, 1150, 2500, 5200], R10 = x => x < 5000 ? Math.round(x / 10) * 10 : Math.round(x / 100) * 100;
X.cost = (i, l) => { const t = T[i]; if (t.m) return [60000, 60000, 60000, 45000, 400]; const b = CB[t.r] * Math.pow(1.72, l - 1); return RT[t.b].map(k => R10(b * k)).concat(t.r > 2 ? (t.r - 2) * 10 * l : 0); };
X.time = (i, l, ac) => Math.round((T[i].m ? 10800 : [60, 150, 360, 900, 1800][T[i].r] * Math.pow(1.65, l - 1)) * Math.pow(.95, Math.max(0, ac - 1)) * 1e3);
X.zero = () => T.map(() => 0);
X.fx = l => { const o = {}; T.forEach((t, i) => { if (l[i]) t.k.forEach(k => o[k] = (o[k] || 0) + t.v * l[i]); }); return o; };
/* etkinin yazısı: +%6 / −%6 */
X.txt = (i, l) => T[i].m ? (l ? "+1 slot" : 'yok') : !l ? '0%' : (T[i].s ? '−' : '+') + T[i].v * l + '%';
/* ---- oyuncunun ağacı ---- */
const raw = (p = G.P[G.uid]) => (p && p.tt) || {}, norm = l => T.map((_, i) => (l && l[i]) || 0);
G.techs = p => { const t = raw(p), l = norm(t.l); if (t.q && t.q.e <= now()) l[t.q.i] = Math.max(l[t.q.i], t.q.l); return l; };
G.techQ = () => { const q = raw().q; return q && q.e > now() ? q : null; };
G.techFx = () => X.fx(G.techs());
G.techNext = () => { const q = G.techQ(); if (!q) return null; const l = G.techs(); l[q.i] = q.l; return [q.e, X.fx(l)]; };
/* neden başlatılamıyor: [] ise hazır */
X.need = (i, l, L, ac) => { const n = []; (T[i].p || []).forEach(p => { if (L[p] < X.par(i)) n.push(`${T[p].n} ${X.par(i)}`); }); if (ac < X.acad(i, l)) n.push("Academy " + X.acad(i, l)); return n; };
G.techStart = i => {
  const L = G.techs(), l = L[i] + 1, v = G.V[G.cur], ac = E.lv(v, 'acad'), bad = s => (G.note(s, 'bad'), false); if (l > X.max(i)) return bad("Already at top level"); if (G.techQ()) return bad("A research is already running"); const n = X.need(i, l, L, ac); if (n.length) return bad("First: " + n.join(', '));
  const c = X.cost(i, l); if (!G.act(G.cur, x => { const cp = E.caps(x); if (c.some((q, k) => q > cp[k])) return "Your storage is too small, upgrade it first"; if (!E.can(x, c)) return c[4] > x.r[4] ? "Not enough gold" : "Not enough resources"; E.pay(x, c); })) return false;
  const t = now(); G.setMe({ tt: { l: L, q: { i, l, b: t, e: t + X.time(i, l, ac), k: G.cur } } }); G.tr('learn'); return true;
};
G.techRush = () => { const q = G.techQ(); if (!q) return false; const g = E.goldFor(q.e - now()); if (!G.act(G.cur, v => { if (v.r[4] < g) return "Not enough gold"; v.r[4] -= g; })) return false; const L = G.techs(); L[q.i] = q.l; G.setMe({ tt: { l: L, q: null } }); G.techDone && G.techDone(q.i, q.l); return true; };
/* şu an başlatılabilecek bir buluş var mı */
G.techReady = v => { if (!G.techs || G.techQ()) return false; const L = G.techs(), ac = E.lv(v, 'acad'); return ac > 0 && T.some((t, i) => L[i] < X.max(i) && !X.need(i, L[i] + 1, L, ac).length && E.can(v, X.cost(i, L[i] + 1))); };
let sy = 0; const same = (a, b) => JSON.stringify(a || {}) === JSON.stringify(b || {});
G.techTick = () => {
  if (!G.ready || !G.P[G.uid]) return; const t = now(), q = raw().q; if (q && q.e <= t) { G.setMe({ tt: { l: G.techs(), q: null } }); G.techDone && G.techDone(q.i, q.l); }
  if (t - sy < 2500) return; sy = t; const nx = G.techNext(), fx = G.techFx(); for (const k of G.mine()) { const v = G.V[k]; if (!G.busy(k) && (!same(v.tx, fx) && !(v.tn && v.tn[0] <= t) || (nx ? !v.tn || Math.abs(v.tn[0] - nx[0]) > 5 : v.tn && v.tn[0] > t))) { G.act(k, () => {}); break; } }
};
setInterval(() => { if (G.rm) return; try { G.techTick(); } catch (e) { console.warn('tech', e); } }, 1000);
})();
