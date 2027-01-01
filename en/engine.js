/* Realm & Runes — oyun kuralları (saf mantık, ekrandan ve ağdan bağımsız) */
(function (root) {
const RES = ["Wood", "Brick", "Iron", "Grain", "Gold"];
const H = 3600e3;
const TRIBES = [
  { k: 'kuzgun', n: "Northern Raven Clan", s: "Raider", d: "Cheap attackers that train fast. For rulers who want to apply pressure early.",
    p: ["Troops train 15% faster", "Carries 20% more when raiding", "A third of enemy hideouts are useless"], wall: "Log Wall", wallK: .024 },
  { k: 'kumtasi', n: "Sandstone Caliphate", s: "Economy and trade", d: "Strong economy, fast caravans and costly but versatile troops.",
    p: ["Builds a resource field and a building at once", "Caravans are twice as fast and carry double", "Production is 8% higher"], wall: "Mudbrick Wall", wallK: .034 },
  { k: 'yayla', n: "Highland Druids", s: "Defense", d: "Traps, solid hideouts and the best defensive troops. For patient builders.",
    p: ["The Trap Pit takes down incoming troops", "The hideout stores twice as much", "Defense is 8% stronger"], wall: "Stone Rampart", wallK: .03 }
];
/* birlik: [ad, tip, saldırı, piyadeye sav., süvariye sav., hız, taşıma, tahıl, maliyet, eğitim sn, araştırma şartı] */
const U = [
  [["Light Raider", 'i', 42, 20, 12, 7, 60, 1, [95, 70, 45, 35], 18, null],
   ["Raven Archer", 'i', 30, 38, 46, 6, 35, 1, [130, 60, 90, 50], 24, { acad: 1 }],
   ["Heavy Cavalry", 'c', 105, 42, 32, 13, 90, 2, [340, 300, 380, 110], 44, { acad: 4, stab: 1 }],
   ["Elite Guard", 'i', 118, 62, 58, 6, 70, 2, [320, 260, 520, 140], 58, { acad: 7, smith: 4 }],
   ["Raven Scout", 's', 0, 12, 6, 20, 0, 1, [90, 60, 30, 60], 20, { acad: 1 }],
   ["Ram", 'r', 62, 28, 60, 4, 0, 3, [820, 340, 480, 90], 85, { acad: 6, work: 1 }],
   ["Catapult", 'k', 70, 45, 12, 3, 0, 5, [900, 1150, 620, 110], 140, { acad: 9, work: 5 }],
   ["Raven Chief", 'l', 45, 50, 42, 5, 0, 5, [9500, 8200, 11000, 9800], 900, { acad: 10, palace: 5 }],
   ["Settlers", 'g', 5, 60, 60, 5, 400, 1, [3900, 3500, 3800, 3600], 420, { palace: 5 }]],
  [["Light Spearman", 'i', 36, 34, 48, 7, 50, 1, [110, 95, 105, 35], 24, null],
   ["Desert Archer", 'i', 48, 46, 30, 6, 45, 1, [140, 110, 120, 50], 28, { acad: 1 }],
   ["Camel Rider", 'c', 98, 58, 74, 15, 110, 3, [420, 330, 390, 120], 50, { acad: 4, stab: 1 }],
   ["Immortal Guard", 'i', 104, 92, 78, 6, 60, 2, [360, 330, 560, 160], 66, { acad: 7, smith: 4 }],
   ["Falcon Scout", 's', 0, 14, 8, 22, 0, 1, [90, 70, 30, 60], 20, { acad: 1 }],
   ["Ram", 'r', 58, 32, 66, 4, 0, 3, [840, 360, 500, 90], 90, { acad: 6, work: 1 }],
   ["Catapult", 'k', 76, 55, 14, 3, 0, 5, [930, 1200, 640, 110], 145, { acad: 9, work: 5 }],
   ["Emir", 'l', 50, 45, 45, 5, 0, 5, [10400, 9400, 12200, 11600], 900, { acad: 10, palace: 5 }],
   ["Settlers", 'g', 5, 70, 70, 6, 400, 1, [4100, 3700, 4000, 3700], 420, { palace: 5 }]],
  [["Shield Warrior", 'i', 20, 44, 58, 6, 40, 1, [105, 110, 55, 30], 22, null],
   ["Ranged Hunter", 'i', 44, 48, 26, 8, 45, 1, [120, 90, 95, 45], 26, { acad: 1 }],
   ["Highland Rider", 'c', 96, 36, 58, 18, 80, 2, [360, 380, 290, 110], 46, { acad: 4, stab: 1 }],
   ["Nature Guardian", 'i', 86, 112, 104, 5, 55, 2, [340, 380, 500, 150], 64, { acad: 7, smith: 4 }],
   ["Raven Scout", 's', 0, 16, 10, 21, 0, 1, [85, 70, 30, 60], 20, { acad: 1 }],
   ["Ram", 'r', 54, 36, 70, 4, 0, 3, [830, 380, 470, 90], 88, { acad: 6, work: 1 }],
   ["Catapult", 'k', 68, 60, 15, 3, 0, 5, [910, 1240, 610, 110], 145, { acad: 9, work: 5 }],
   ["Druid Sage", 'l', 40, 60, 60, 5, 0, 5, [9900, 9600, 10800, 10600], 900, { acad: 10, palace: 5 }],
   ["Settlers", 'g', 5, 65, 65, 6, 400, 1, [3900, 3800, 3700, 3600], 420, { palace: 5 }]],
  /* 3: vahşi hayvanlar (vahalar) */
  [["Wild Boar", 'i', 20, 26, 20, 6, 0, 1, [0, 0, 0, 0], 0, null], ["Wolf", 'i', 40, 34, 40, 8, 0, 1, [0, 0, 0, 0], 0, null],
   ["Bear", 'i', 90, 90, 70, 5, 0, 2, [0, 0, 0, 0], 0, null], ["Rock Giant", 'i', 160, 150, 160, 4, 0, 3, [0, 0, 0, 0], 0, null],
   ['', 'i', 0, 0, 0, 1, 0, 0, [0, 0, 0, 0], 0, null], ['', 'i', 0, 0, 0, 1, 0, 0, [0, 0, 0, 0], 0, null], ['', 'i', 0, 0, 0, 1, 0, 0, [0, 0, 0, 0], 0, null],
   ['', 'i', 0, 0, 0, 1, 0, 0, [0, 0, 0, 0], 0, null], ['', 'i', 0, 0, 0, 1, 0, 0, [0, 0, 0, 0], 0, null]]
].map(t => t.map(a => ({ n: a[0], t: a[1], a: a[2], di: a[3], dc: a[4], sp: a[5], ca: a[6], up: a[7], c: a[8], s: a[9], q: a[10] })));
const UK = ['inf', 'arc', 'cav', 'eli', 'sco', 'ram', 'cat', 'lord', 'set'];
const WHERE = { i: 'barr', c: 'stab', s: 'barr', r: 'work', k: 'work', l: 'palace', g: 'palace' };
/* bina: ad, açıklama, maliyet, süre, şart, en üst seviye */
const B = {
  main:   { n: "Town Hall", d: "The heart of the village. Higher levels speed up all construction.", c: [80, 60, 70, 30], t: 22, m: 20, pop: 2 },
  ware:   { n: "Warehouse", d: "Stores wood, brick and iron.", c: [120, 80, 50, 20], t: 18, m: 20, pop: 1, q: { main: 1 } },
  gran:   { n: "Granary", d: "Stores grain.", c: [80, 100, 60, 20], t: 18, m: 20, pop: 1, q: { main: 1 } },
  barr:   { n: "Barracks", d: "Trains infantry, archers and scouts.", c: [190, 120, 230, 100], t: 28, m: 20, pop: 4, q: { main: 2 } },
  smith:  { n: "Smithy", d: "Raises the level of troop types. Each level adds attack and defense.", c: [160, 200, 240, 110], t: 32, m: 20, pop: 3, q: { main: 3, barr: 1 } },
  acad:   { n: "Academy", d: "Researches new troop types.", c: [210, 170, 110, 70], t: 32, m: 20, pop: 4, q: { main: 3, barr: 1 } },
  stab:   { n: "Stable", d: "Trains cavalry.", c: [250, 140, 230, 120], t: 38, m: 20, pop: 4, q: { acad: 3, smith: 2 } },
  work:   { n: "Workshop", d: "Builds rams and catapults.", c: [420, 480, 560, 300], t: 50, m: 20, pop: 4, q: { acad: 5, main: 5 } },
  market: { n: "Market", d: "Sends caravans between villages and trades with players.", c: [90, 80, 130, 70], t: 28, m: 20, pop: 3, q: { main: 3, ware: 1, gran: 1 } },
  cranny: { n: "Hideout", d: "Hides part of your resources from raids.", c: [50, 60, 40, 15], t: 14, m: 10, pop: 0 },
  tower:  { n: "Watchtower", d: "Warns you of the size of an incoming attack and strengthens defense.", c: [160, 190, 120, 60], t: 28, m: 10, pop: 2, q: { main: 3 } },
  treas:  { n: "Treasury", d: "Produces gold every hour and stores it.", c: [240, 260, 220, 120], t: 38, m: 20, pop: 2, q: { main: 4 } },
  embassy:{ n: "Embassy", d: "Join a clan at level 1, found your own at level 3.", c: [170, 130, 150, 80], t: 28, m: 20, pop: 2, q: { main: 1 } },
  palace: { n: "Palace", d: "Trains settlers and leaders. Every 5 levels grants one more village and one oasis.", c: [520, 480, 700, 280], t: 60, m: 20, pop: 3, q: { main: 5, embassy: 1 } },
  trap:   { n: "Trap Pit", d: "Takes down some attackers before the battle.", c: [110, 130, 60, 40], t: 20, m: 20, pop: 1, q: { main: 2 }, tr: 2 },
  rally:  { n: "Rally Point", d: "Expeditions set out from here.", c: [110, 160, 90, 70], t: 20, m: 20, pop: 1 },
  wall:   { n: "Wall", d: "Strengthens every defender in the village by a percentage.", c: [80, 130, 40, 70], t: 26, m: 20, pop: 0, q: { main: 2 } }
};
const FIELDS = { f0: 0, f1: 0, f2: 1, f3: 1, f4: 2, f5: 2, f6: 3, f7: 3, f8: 3 };
const FN = [["Sawmill", "Log Pier"], ["Brick Kiln", "Clay Pit"], ["Iron Cave", "Quarry"], ["Great Field", "Wheat Field", "Upper Field"]];
const FD = [{ c: [45, 95, 60, 40], t: 14 }, { c: [85, 45, 85, 40], t: 14 }, { c: [100, 85, 40, 50], t: 15 }, { c: [75, 90, 80, 25], t: 13 }];
const isF = s => s[0] === 'f' && s in FIELDS;
const fname = s => { const r = FIELDS[s]; return FN[r][Object.keys(FIELDS).filter(k => FIELDS[k] === r).indexOf(s)]; };
const slotName = (s, tr) => isF(s) ? fname(s) : s === 'wall' && tr != null && TRIBES[tr] ? TRIBES[tr].wall : B[s].n;
const maxLv = s => isF(s) ? 20 : B[s].m;
const R10 = x => x < 200 ? Math.round(x / 5) * 5 : x < 5000 ? Math.round(x / 10) * 10 : Math.round(x / 100) * 100;
const cost = (s, l) => (isF(s) ? FD[FIELDS[s]].c : B[s].c).map(c => R10(c * Math.pow(isF(s) ? 1.5 : 1.32, l - 1)));
const lv = (v, s) => (v.l && v.l[s]) || 0;
/* araştırma ağacının köye yansıyan yüzdeleri: v.tx */
const tx = (v, k) => 1 + ((v && v.tx && v.tx[k]) || 0) / 100, tm = (v, k) => 1 - ((v && v.tx && v.tx[k]) || 0) / 100;
const btime = (v, s, l) => tm(v, 'bt') * Math.max(4, (isF(s) ? FD[FIELDS[s]].t * Math.pow(1.5, l - 1) : B[s].t * Math.pow(1.4, l - 1)) * Math.pow(.96, Math.max(0, lv(v, 'main') - 1))) * 1e3;
const prod1 = l => l ? Math.round(1100 * Math.pow(1.3, l - 1)) : 0;
const cap = l => Math.round((2400 * Math.pow(1.34, l)) / 100) * 100;
const goldCap = v => Math.round((150 + lv(v, 'treas') * 120) * tx(v, 'cp'));
const caps = v => { const w = Math.round(cap(lv(v, 'ware')) * tx(v, 'cp')); return [w, w, w, Math.round(cap(lv(v, 'gran')) * tx(v, 'cp')), goldCap(v)]; };
const hide = (v, by) => Math.round(400 * Math.pow(1.45, Math.max(0, lv(v, 'cranny') - 1)) * (lv(v, 'cranny') ? 1 : 0) * (v.tr === 2 ? 2 : 1) * (by === 0 ? .67 : 1) * tx(v, 'hd'));
const zero = () => [0, 0, 0, 0, 0, 0, 0, 0, 0];
const sum = a => a.reduce((x, y) => x + y, 0);
const upkeep = v => { let s = 0; (v.u || []).forEach((n, i) => s += n * U[v.tr][i].up); Object.values(v.sup || {}).forEach(g => g.u.forEach((n, i) => s += n * U[g.tr][i].up)); return Math.round(s * 6 * tm(v, 'up')); };
const OAS = [{ n: "Timber Oasis", r: 0, art: 'm_logs' }, { n: "Clay Hills", r: 1, art: 'm_hl0' }, { n: "Iron Cliffs", r: 2, art: 'm_rock' }, { n: "Fertile Oasis", r: 3, art: 'm_wheat' }, { n: "Sacred Stones", r: 4, art: 'm_mega' }];
/* klan kulesinin seviyesine göre toprağındaki köylere üretim ve savunma yüzdesi */
const KUR = [0, 5, 8, 12], KSA = [0, 5, 10, 15];
function rates(v) {
  const r = [0, 0, 0, 0];
  for (const s in FIELDS) r[FIELDS[s]] += prod1(lv(v, s));
  const o = [0, 0, 0, 0]; for (const k in v.oz || {}) { const t = v.oz[k]; if (t === 4) o.forEach((_, i) => o[i] += .12); else o[t] += .25; }
  const m = 1 + (v.tr === 1 ? .08 : 0) + (v.ab || 0) * .02 + KUR[v.kt || 0] / 100 + (v.hb || 0) / 100;
  const g = r.map((x, i) => Math.round(x * (m + o[i] + ((v.tx && v.tx['p' + i]) || 0) / 100)));
  g[3] -= upkeep(v); g.push(Math.round((2 + lv(v, 'treas') * 4) * tx(v, 'gd'))); return g;
}
const pop = v => { if (v.pm) return v.pp || 0; let p = 0; for (const s in v.l) p += (isF(s) ? 1 : (B[s] ? B[s].pop : 0)) * v.l[s] + (v.l[s] > 10 ? v.l[s] - 10 : 0); return p; };
function accrue(v, ms) {
  if (ms <= 0) return; const r = rates(v), c = caps(v), f = ms / H;
  for (let i = 0; i < 5; i++) { const x = v.r[i] + r[i] * f; v.r[i] = r[i] > 0 && v.r[i] > c[i] ? v.r[i] : Math.max(0, Math.min(Math.max(c[i], 0), x)); }
  if (v.loy < 100) v.loy = Math.min(100, v.loy + f * (4 + lv(v, 'palace') * .6));
}
/* köyü belirli bir ana kadar ilerletir */
function advance(v, now) {
  if (v.o === 'npc') return npcAdvance(v, now);
  if (!v.t) v.t = now;
  if (v.tn && v.tn[0] <= now) { const n = v.tn; v.tn = null; if (n[0] > v.t) advance(v, n[0]); v.tx = n[1]; }
  if (now <= v.t) return v;
  let guard = 0;
  while (guard++ < 400) {
    let next = now, ev = null;
    for (const q of v.q || []) if (q.e <= next) { next = q.e; ev = { b: q }; }
    for (const k in v.tq || {}) { const L = v.tq[k]; if (L.length) { const g = L[0], e = g.x + g.d * (g.n - 1); if (e < next || (e <= next && !ev)) { next = e; ev = { k }; } } }
    const at = Math.max(v.t, next);
    for (const k in v.tq || {}) { const g = v.tq[k][0]; if (g) while (g.n > 0 && g.x <= at) { v.u[g.i]++; g.n--; g.x += g.d; } }
    accrue(v, at - v.t); v.t = at;
    if (!ev) break;
    if (ev.b) { v.l[ev.b.s] = ev.b.l; v.q = v.q.filter(q => q !== ev.b); }
    else { const L = v.tq[ev.k]; if (L[0] && L[0].n <= 0) { L.shift(); if (L[0] && L[0].x < at + 1) L[0].x = at + L[0].d; } }
    if (v.t >= now) { if (!ev) break; }
  }
  if (lv(v, 'smith') && v.sq && v.sq.e <= now) { v.up[v.sq.i] = v.sq.l; v.sq = null; }
  if (v.aq && v.aq.e <= now) { v.rs[v.aq.i] = 1; v.aq = null; }
  return v;
}
const lane = (v, s) => v.tr === 1 ? (isF(s) ? 1 : 0) : 0;
const QMAX = 3, qmax = v => QMAX + ((v.tx && v.tx.q1) || 0);
const target = (v, s) => lv(v, s) + (v.q || []).filter(q => q.s === s).length + 1;
const reqs = (v, q) => Object.entries(q || {}).filter(([k, l]) => lv(v, k) < l).map(([k, l]) => B[k].n + ' ' + l);
const can = (v, c) => c.every((x, i) => v.r[i] >= x);
const pay = (v, c) => c.forEach((x, i) => v.r[i] -= x);
function build(v, s, now) {
  const l = target(v, s); if (l > maxLv(s)) return "Already at top level";
  if (!isF(s)) { if (B[s].tr != null && B[s].tr !== v.tr) return "This tribe cannot build this"; const m = reqs(v, B[s].q); if (m.length) return "First: " + m.join(', '); }
  const L = lane(v, s), my = v.q.filter(q => lane(v, q.s) === L); if (my.length >= qmax(v)) return "Build queue is full";
  const c = cost(s, l), cp = caps(v); if (c.some((x, i) => x > cp[i])) return c[3] > cp[3] ? "Upgrade the Granary first" : "Upgrade the Warehouse first";
  if (!can(v, c)) return "Not enough resources"; pay(v, c);
  const st = my.length ? Math.max(...my.map(q => q.e)) : now, d = btime(v, s, l); v.q.push({ s, l, b: st, e: st + d });
}
function cancel(v, i, now) {
  const q = v.q[i]; if (!q) return "Not in the queue"; if (v.q.some((x, j) => j > i && x.s === q.s)) return "Cancel the next level first";
  v.q.splice(i, 1); const c = cost(q.s, q.l); c.forEach((x, k) => v.r[k] += Math.round(x * .8));
  let st = now; const L = lane(v, q.s); v.q.filter(x => lane(v, x.s) === L).forEach(x => { const d = x.e - x.b; if (x.b > now) { x.b = Math.max(st, now); x.e = x.b + d; } st = x.e; });
}
const goldFor = ms => Math.max(1, Math.ceil(ms / 45e3));
function rush(v, i, now) {
  const q = v.q[i]; if (!q) return "Not in the queue"; if (q.b > now + 500) return "Not started yet"; const g = goldFor(q.e - now); if (v.r[4] < g) return "Not enough gold";
  v.r[4] -= g; const sh = q.e - now, L = lane(v, q.s); v.l[q.s] = q.l; v.q.splice(i, 1); v.q.forEach(x => { if (lane(v, x.s) === L) { x.b -= sh; x.e -= sh; } });
}
const ttime = (v, i) => { const u = U[v.tr][i], b = WHERE[u.t]; return Math.max(1.5, u.s * Math.pow(.92, Math.max(0, lv(v, b) - 1)) * (v.tr === 0 ? .85 : 1)) * 1e3 * tm(v, 'tt'); };
const known = (v, i) => i === 0 || i === 8 || !!(v.rs && v.rs[i]);
const slotsUsed = (n) => n;
function train(v, i, n, now) {
  n = Math.floor(n); if (!(n > 0)) return "Enter a number"; const u = U[v.tr][i], b = WHERE[u.t];
  if (!lv(v, b)) return 'Build the ' + B[b].n + ' first'; if (!known(v, i)) return "Research it in the Academy first"; if (i === 8 && lv(v, 'palace') < 5) return "Palace 5 required";
  const c = u.c.map(x => x * n); if (!can(v, c)) return "Not enough resources"; pay(v, c);
  v.tq = v.tq || {}; const L = v.tq[b] = v.tq[b] || [], d = ttime(v, i); const end = L.length ? L.reduce((t, g) => Math.max(t, g.x + g.d * (g.n - 1)), now) : now;
  if (L.length >= 5) return "Training queue is full"; L.push({ i, n, d, x: end + d });
}
const upCost = (v, i, l) => U[v.tr][i].c.map(c => R10(Math.max(c, 60) * 3.2 * Math.pow(1.42, l - 1)));
const upTime = (v, l) => 40e3 * Math.pow(1.38, l - 1) * Math.pow(.95, lv(v, 'smith') - 1) * tm(v, 'sm');
function upgrade(v, i, now) {
  if (!lv(v, 'smith')) return "Build a Smithy first"; if (!known(v, i)) return "Research it in the Academy first"; if (v.sq) return "The Smithy is busy";
  const l = (v.up[i] || 0) + 1; if (l > 20) return "Already at top level"; if (l > lv(v, 'smith')) return 'Requires Smithy ' + l; const c = upCost(v, i, l); if (!can(v, c)) return "Not enough resources";
  pay(v, c); v.sq = { i, l, b: now, e: now + upTime(v, l) };
}
const rsCost = (v, i) => U[v.tr][i].c.map(c => i === 7 ? c : R10(c * 4 + 160));
const rsTime = (v, i) => (i === 7 ? 1200e3 : 30e3 * (1 + i)) * Math.pow(.95, lv(v, 'acad') - 1);
function research(v, i, now) {
  if (!lv(v, 'acad')) return "Build an Academy first"; if (v.aq) return "The Academy is busy"; const m = reqs(v, U[v.tr][i].q); if (m.length) return "First: " + m.join(', ');
  const c = rsCost(v, i), cp = caps(v); if (c.some((x, k) => x > cp[k])) return "Your storage is too small"; if (!can(v, c)) return "Not enough resources"; pay(v, c); v.aq = { i, b: now, e: now + rsTime(v, i) };
}
/* ---- dünya ---- */
const RAD = 25;
const id = (x, y) => x + '_' + y, xy = k => k.split('_').map(Number);
function hash(x, y, s) { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; h = Math.imul(h, 2246822519); h ^= h >>> 13; return (h >>> 0) / 4294967296; }
function smooth(x, y, s, f) { x /= f; y /= f; const a = Math.floor(x), b = Math.floor(y), u = x - a, w = y - b, k = t => t * t * (3 - 2 * t); const l = (p, q, t) => p + (q - p) * k(t); return l(l(hash(a, b, s), hash(a + 1, b, s), u), l(hash(a, b + 1, s), hash(a + 1, b + 1, s), u), w); }
const cube = (x, y) => { const q = x - (y - (y & 1)) / 2; return [q, y]; };
/* yer: 'x_y' altıgeni ya da yoldaki ordunun ara noktası [q, r] */
const kub = k => Array.isArray(k) ? k : cube(...xy(k));
const dist = (a, b) => { const [q, r] = kub(a), [s, t] = kub(b); return (Math.abs(q - s) + Math.abs(r - t) + Math.abs(q + r - s - t)) / 2; };
const inW = (x, y) => Math.abs(x) <= RAD && Math.abs(y) <= RAD;
const tcache = {};
function tile(x, y, seed) {
  const k = seed + ':' + x + ':' + y; if (tcache[k]) return tcache[k];
  let t = { k: 'plain' }; const w = smooth(x + 90, y + 40, seed + 1, 6.5), m = smooth(x + 10, y + 70, seed + 2, 5), f = smooth(x + 50, y + 20, seed + 3, 4), h = hash(x, y, seed), d = Math.max(Math.abs(x), Math.abs(y));
  if (w > .76) t = { k: 'lake' }; else if (m > .74 && h > .25) t = { k: 'mount' }; else if (f > .72 && h > .3) t = { k: 'wood' }; else if (m < .22 && h > .6) t = { k: 'hill' };
  if (t.k !== 'lake') { const g = hash(x, y, seed + 9);
    if (g < .062) { const L = Math.max(1, Math.min(10, Math.round(1 + hash(x, y, seed + 5) * 5 + (RAD - d) / RAD * 6 - 1.6))); t = { k: 'npc', L }; }
    else if (g > .938) t = { k: 'oasis', o: Math.floor(hash(x, y, seed + 6) * 5) }; }
  return tcache[k] = t;
}
const NN = ["Wolfden", "Stonebreaker", "Blackthorn", "Irongate", "Misty Pass", "Greyhill", "Bonecreek", "Vulture Rock", "Ashfield", "Cleft Keep", "Forkrock", "Greatspring", "Bloodlake", "Windreach", "Oldcastle", "Standing Stone"];
function npcGarrison(L, days) { const g = 1 + Math.min(days, 20) * .06, u = zero(); u[0] = Math.round((2 + L * L * 2.2) * g); if (L > 2) u[1] = Math.round((L - 2) * (L - 2) * 2.4 * g); if (L > 4) u[2] = Math.round((L - 4) * 7 * g); if (L > 6) u[3] = Math.round((L - 6) * 12 * g); return u; }
function beasts(x, y, seed, days) { const u = zero(), d = Math.max(Math.abs(x), Math.abs(y)), p = 1 + (RAD - d) / RAD * 2 + hash(x, y, seed + 7) + Math.min(days, 20) * .05; u[0] = Math.round(4 * p + hash(x, y, 1) * 6); u[1] = Math.round(Math.max(0, p - 1.2) * 6); u[2] = Math.round(Math.max(0, p - 2) * 7); u[3] = Math.round(Math.max(0, p - 3) * 5); return u; }
/* dokunulmamış yabani köy ve vahalar haritadan hesaplanır, saklanmaz */
function wild(k, W, now) {
  const [x, y] = xy(k), t = tile(x, y, W.seed), days = Math.max(0, (now - W.epoch) / (24 * H)); if (t.k !== 'npc' && t.k !== 'oasis') return null;
  if (t.k === 'oasis') return { o: 'npc', kind: 'oasis', ot: t.o, x, y, tr: 3, u: beasts(x, y, W.seed, days), u0: beasts(x, y, W.seed, days), r: [300, 300, 300, 300, 4], l: {}, L: 3, t: now, sup: {}, loy: 100, n: OAS[t.o].n };
  const L = t.L, l = { main: L, ware: L + 1, gran: L + 1, barr: Math.ceil(L / 2), wall: Math.max(0, L - 2), rally: 1, cranny: 0 }; for (const s in FIELDS) l[s] = Math.max(1, L - (hash(x, y, s.charCodeAt(1)) > .5 ? 1 : 0));
  const base = 220 * L + 120; return { o: 'npc', kind: 'npc', L, x, y, tr: 0, n: NN[Math.floor(hash(x, y, W.seed + 8) * NN.length)], u: npcGarrison(L, days), u0: npcGarrison(L, days), r: [0, 1, 2, 3].map(i => Math.round(base * (.7 + hash(x, y, i) * .8))).concat(L * 2), l, t: now, sup: {}, loy: 100, up: zero() };
}
function npcAdvance(v, now) {
  const f = Math.max(0, now - v.t) / H; if (!f) return v; const g = v.L || 3, mx = 900 * g + 600;
  for (let i = 0; i < 4; i++) v.r[i] = Math.max(v.r[i], Math.min(mx, v.r[i] + f * (500 + 420 * g))); v.r[4] = Math.min(g * 3, v.r[4] + f * g * .6);
  const reg = Math.min(1, f / 8); (v.u0 || []).forEach((n, i) => { if (v.u[i] < n) { const add = (n) * reg + (v['c' + i] || 0), w = Math.floor(add); v.u[i] = Math.min(n, v.u[i] + w); v['c' + i] = add - w; } });
  v.loy = Math.min(100, v.loy + f * 3); v.t = now; return v;
}
function newVillage(o, tr, k, n, now, first) {
  const [x, y] = xy(k), l = { main: 1, rally: 1 }; for (const s in FIELDS) l[s] = 1;
  return { o, kind: 'v', tr, n, x, y, cap: !!first, r: first ? [1500, 1500, 1500, 1500, 40] : [900, 900, 900, 900, 10], l, q: [], tq: {}, u: zero(), up: zero(), rs: zero(), sup: {}, oz: {}, loy: 100, t: now, born: now };
}
/* ---- sefer ---- */
const speed = (tr, u, x) => { let s = 99; u.forEach((n, i) => { if (n > 0) s = Math.min(s, U[tr][i].sp); }); return s * tx({ tx: x }, 'sp'); };
const travel = (a, b, sp) => Math.max(8, dist(a, b) * 210 / sp) * 1e3;
/* yoldaki ordunun t anındaki yeri */
const where = (m, t) => { const [q, r] = kub(m.a || m.from), [s, u] = kub(m.to), f = Math.max(0, Math.min(1, (t - m.dep) / Math.max(1, m.arr - m.dep))), y = x => Math.round(x * 1000) / 1000; return [y(q + (s - q) * f), y(r + (u - r) * f)]; };
const carry = (tr, u, x) => Math.round(u.reduce((s, n, i) => s + n * U[tr][i].ca, 0) * (tr === 0 ? 1.2 : 1) * tx({ tx: x }, 'ca'));
const merchants = v => lv(v, 'market'), mcap = v => 750 * (v.tr === 1 ? 2 : 1), mspeed = tr => tr === 1 ? 24 : 13;
const upm = (up, i) => 1 + ((up && up[i]) || 0) * .025;
const expSlots = vs => 1 + vs.reduce((s, v) => s + Math.floor(lv(v, 'palace') / 5), 0);
const ozSlots = v => 1 + Math.floor(lv(v, 'palace') / 5);
function power(m) { let i = 0, c = 0; m.u.forEach((n, k) => { const u = U[m.tr][k]; if (u.t === 's') return; const p = n * u.a * upm(m.up, k) * tx(m, u.t === 'c' ? 'ac' : 'ai'); u.t === 'c' ? c += p : i += p; }); return { i, c, t: i + c }; }
function defense(v, share) {
  let d = 0; const one = (tr, u, up) => u.forEach((n, k) => { const z = U[tr][k]; d += n * (z.di * share * tx(v, 'di') + z.dc * (1 - share) * tx(v, 'dc')) * upm(up, k); });
  one(v.tr, v.u, v.up); Object.values(v.sup || {}).forEach(g => one(g.tr, g.u, g.up));
  const oas = v.kind === 'oasis', wl = lv(v, 'wall'), tr = TRIBES[v.tr] || TRIBES[0];
  const mul = (oas ? 1 : (1 + wl * tr.wallK + lv(v, 'tower') * .01) * (v.tr === 2 ? 1.08 : 1) * tx(v, 'wl') * (1 + KSA[v.kt || 0] / 100)); return (d + (oas ? 5 : 15 + wl * 6)) * mul;
}
/* savaş: v (savunan) yerinde değişir */
/* toplu saldırı gücü: katılan her arkadaş %3, en çok %15 */
const birlik = n => Math.min(.15, n * .03);
function battle(m, v, cx) {
  const R = { k: m.k, a: { tr: m.tr, u: m.u.slice(), l: zero(), up: (m.up || []).slice() }, d: { tr: v.tr, u: v.u.slice(), l: zero(), up: (v.up || []).slice() }, s: [], loot: [0, 0, 0, 0, 0], ev: [], wall: [lv(v, 'wall'), lv(v, 'wall')] };
  let u = m.u.slice(); /* toplu saldırıda ötekilerin birlikleri */ const bl = (m.bl || []).map(p => ({ p, u: p.u.slice(), R: { o: p.o, v: p.v, tr: p.tr, u: p.u.slice(), l: zero(), up: (p.up || []).slice() } })), inf = x => sum(x.slice(0, 4)), all = bl.reduce((s, b) => s + inf(b.u), inf(u));
  if (v.kind !== 'oasis' && lv(v, 'trap')) { let c = Math.min(lv(v, 'trap') * 5, Math.floor(all * .35)); R.trap = c; const tut = (u, l, c) => { for (let i = 0; i < 4 && c > 0; i++) { const t = Math.min(u[i], c, Math.ceil(c * u[i] / Math.max(1, inf(u)))); u[i] -= t; l[i] += t; c -= t; } }, pay = bl.map(b => Math.floor(c * inf(b.u) / Math.max(1, all))); tut(u, R.a.l, c - sum(pay)); bl.forEach((b, j) => tut(b.u, b.R.l, pay[j])); if (!R.trap) delete R.trap; }
  const A = power({ ...m, u }); for (const b of bl) { const z = power({ ...b.p, u: b.u }); A.t += z.t; A.i += z.i; } const sh = A.t ? A.i / A.t : 1, luck = 1 + (cx.rnd() - .5) * .16; let D = defense(v, sh); const ah = m.h, dh = cx.dh; if (dh) D = D * (1 + dh.db / 100) + dh.pw;
  /* kahraman becerileri: öfke çekişmeyle dolar, dolan beceri patlar */ const BC = root.E.beceri, x0 = BC ? Math.min(A.t, D) / Math.max(A.t, D, 1) : 0, aS = BC ? BC.patla(ah, x0) : [], dS = BC ? BC.patla(dh, x0) : [], ae = BC ? BC.top2(aS) : {}, de = BC ? BC.top2(dS) : {}, yz = (o, k) => (o[k] || 0) / 100; if (dS.length) D = D * (1 + yz(de, 'ka')) + (de.vur || 0); D *= 1 - Math.min(.3, yz(ae, 'ze'));
  let a = (A.t * (1 + (ah ? ah.ob : 0) / 100 + yz(ae, 'co')) + (ah ? ah.pw : 0) + (ae.vur || 0)) * (1 - Math.min(.3, yz(de, 'ze'))) * luck * (1 + birlik(bl.length)); if (cx.morale) a *= cx.morale; R.p = [Math.round(a), Math.round(D)]; R.luck = Math.round((luck - 1) * 100);
  const win = a > D; R.win = win; const x = Math.pow(Math.min(a, D) / Math.max(a, D, 1), 1.5); let la, ld;
  if (m.k === 'raid') { const lo = 1 / (1 + x), wi = x / (1 + x); la = win ? wi : lo; ld = win ? lo : wi; } else { la = win ? x : 1; ld = win ? 1 : x; }
  const la0 = la; if (win || m.k === 'raid') la *= tm(m, 'hl'); ld *= tm(v, 'hl'); /* şifacılar */ const la0b = 1 - Math.min(.4, yz(ae, 'si')); if (win || m.k === 'raid') la *= la0b; ld *= 1 - Math.min(.4, yz(de, 'si'));
  const L = (n, f) => Math.min(n, Math.round(n * f));
  u = u.map((n, i) => { const k = L(n, la); R.a.l[i] += k; return n - k; });
  for (const b of bl) { const f = win || m.k === 'raid' ? la0 * tm(b.p, 'hl') * la0b : la0; b.u = b.u.map((n, i) => { const k = L(n, f); b.R.l[i] += k; return n - k; }); b.R.left = b.u.slice(); }
  v.u = v.u.map((n, i) => { const k = L(n, ld); R.d.l[i] = k; return n - k; });
  for (const k in v.sup) { const g = v.sup[k], l = g.u.map(n => L(n, ld)); R.s.push({ o: g.o, k, tr: g.tr, u: g.u.slice(), l, up: (g.up || []).slice() }); g.u = g.u.map((n, i) => n - l[i]); if (!sum(g.u)) delete v.sup[k]; }
  if (ah || dh) { const kd = root.E.hero.kills(v.tr, R.d.l) + R.s.reduce((s, g) => s + root.E.hero.kills(g.tr, g.l), 0), ka = root.E.hero.kills(m.tr, R.a.l), mk = (h, l, xp) => { const dmg = root.E.hero.hurt(h, l), dead = dmg >= h.hp; return { g: h.g, n: h.n, lv: h.lv, hp: h.hp, dmg, dead, xp: dead ? 0 : xp, ...(h === ah && aS.length ? { sk: aS } : h === dh && dS.length ? { sk: dS } : {}) }; }; if (ah) R.a.h = mk(ah, sum(m.u) ? la : win ? 0 : 1, kd); if (dh) R.d.h = mk(dh, sum(R.d.u) || R.s.length ? ld : win ? 1 : .05, ka); }
  const alive = bl.reduce((s, b) => s + sum(b.u), sum(u)), kus = j => bl.reduce((s, b) => s + b.p.u[j] * upm(b.p.up || [], j) * tx(b.p, 'si'), m.u[j] * upm(m.up, j) * tx(m, 'si')) * (1 + yz(ae, 'ku'));
  if (m.k === 'atk' && v.kind !== 'oasis') {
    const f = win ? 1 : Math.min(1, a / D) * .4; let rp = f * kus(5), w = lv(v, 'wall'); while (w > 0 && rp >= 1 + w * .7) { rp -= 1 + w * .7; w--; } if (w < lv(v, 'wall')) { R.wall[1] = w; v.l.wall = w; R.ev.push('The Wall dropped from level ' + R.wall[0] + ' to level ' + w + '.'); }
    let kp = f * kus(6); const tg = m.tg && lv(v, m.tg) ? m.tg : 'ware'; let b = lv(v, tg), b0 = b; while (b > (tg === 'main' || isF(tg) ? 1 : 0) && kp >= 1.5 + b * .9) { kp -= 1.5 + b * .9; b--; } if (b < b0) { v.l[tg] = b; v.q = (v.q || []).filter(q => q.s !== tg); R.ev.push(slotName(tg, v.tr) + ' was knocked down from level ' + b0 + ' to level ' + b + '.'); }
    if (win && u[7] > 0) {
      if (v.cap && v.o !== 'npc') R.ev.push("This is a capital, its loyalty cannot be lowered.");
      else if (!cx.slot) R.ev.push("You have no new village slot. Raise the Palace to level 5, 10, 15 or 20.");
      else { const o = Math.round(v.loy); for (let i = 0; i < u[7]; i++) v.loy -= 22 + cx.rnd() * 12; R.loy = [o, Math.max(0, Math.round(v.loy))]; if (v.loy <= 0) { R.conq = true; u[7]--; } else R.ev.push("Loyalty dropped: " + o + ' → ' + R.loy[1]); }
    }
  }
  if (win && alive && !R.conq) {
    const c0 = Math.round(carry(m.tr, u, m.tx) * (1 + yz(ae, 'ga'))), cb = bl.map(b => carry(b.p.tr, b.u, b.p.tx)); let c = c0 + sum(cb); const hid = v.kind === 'v' ? hide(v, m.tr) : 0, av = v.r.slice(0, 4).map(r => Math.max(0, Math.floor(r - hid))), T = sum(av); const f = T ? Math.min(1, c / T) : 0;
    R.loot = av.map(r => Math.floor(r * f)); R.loot.push(v.o === 'npc' ? Math.floor(v.r[4]) : 0); R.loot.forEach((n, i) => v.r[i] -= n); R.cap = c0; if (bl.length) { const tum = R.loot.slice(); bl.forEach((b, j) => { b.R.cap = cb[j]; b.R.loot = tum.map(n => c ? Math.floor(n * cb[j] / c) : 0); b.R.loot.forEach((n, i) => R.loot[i] -= n); }); }
  }
  if (win && v.kind === 'oasis' && m.k === 'atk' && alive) { if (cx.oz) R.annex = true; else R.ev.push("You have no free oasis slot, or it is too far away (5 hexes at most)."); }
  R.left = u; if (bl.length) R.bl = bl.map(b => b.R); return R;
}
function scout(m, v, cx) {
  const a = m.u[4] * (1 + (m.up[4] || 0) * .03) * tx(m, 'sc'), d0 = v.u[4] || 0; let d = v.kind === 'oasis' ? 0 : d0 * (1 + ((v.up || [])[4] || 0) * .03) * (1 + lv(v, 'tower') * .05) * tx(v, 'sc'); Object.values(v.sup || {}).forEach(g => d += g.u[4]);
  const f = d ? Math.min(1, Math.pow(d / Math.max(a, .1), 1.5)) : 0, lost = Math.min(m.u[4], Math.round(m.u[4] * f)), left = zero(); left[4] = m.u[4] - lost; const R = { k: 'sco', win: left[4] > 0, a: { tr: m.tr, u: m.u, l: zero(), up: (m.up || []).slice() }, left, ev: [], s: [], seen: d > 0 }; R.a.l[4] = lost;
  if (R.win) { R.d = { tr: v.tr, u: v.u.slice(), l: zero(), up: (v.up || []).slice() }; R.s = Object.entries(v.sup || {}).map(([k, g]) => ({ o: g.o, k, tr: g.tr, u: g.u, l: zero(), up: (g.up || []).slice() })); R.res = v.r.map(Math.floor); R.def = { wall: lv(v, 'wall'), cranny: lv(v, 'cranny'), main: lv(v, 'main'), palace: lv(v, 'palace') }; R.hid = v.kind === 'v' ? hide(v, m.tr) : 0; }
  return R;
}
/* haydut akını: köyün büyüklüğüne göre */
function raidParty(p, n) { const u = zero(); const s = Math.min(1.6, .5 + n * .12); u[0] = Math.round((4 + p * .16) * s); if (p > 90) u[1] = Math.round(p * .06 * s); if (p > 160) u[2] = Math.round(p * .035 * s); return u; }
const QUESTS = [
  { n: "First harvest", d: "Raise the Great Field to level 2.", c: v => lv(v, 'f6') >= 2, r: [250, 250, 250, 250, 5], g: 'f6' },
  { n: "Timber time", d: "Raise the Sawmill to level 2.", c: v => lv(v, 'f0') >= 2, r: [300, 300, 300, 200, 5], g: 'f0' },
  { n: "Full stores", d: "Build a Warehouse and a Granary.", c: v => lv(v, 'ware') && lv(v, 'gran'), r: [400, 400, 400, 300, 5], g: 'ware' },
  { n: "Rising center", d: "Raise the Town Hall to level 3.", c: v => lv(v, 'main') >= 3, r: [500, 500, 500, 400, 8], g: 'main' },
  { n: "Preparing for war", d: "Build a Barracks.", c: v => lv(v, 'barr') >= 1, r: [500, 400, 600, 400, 8], g: 'barr' },
  { n: "First company", d: "Gather 10 troops.", c: v => sum(v.u) >= 10, r: [600, 500, 500, 500, 10], g: 'barr' },
  { n: "Keep a stash", d: "Raise the Hideout to level 2.", c: v => lv(v, 'cranny') >= 2, r: [500, 500, 400, 300, 8], g: 'cranny' },
  { n: "First raid", d: "Raid a nearby bandit camp on the map.", c: (v, x) => x.raids > 0, r: [800, 800, 800, 600, 12], g: 'map' },
  { n: "Behind the walls", d: "Raise the Wall to level 3.", c: v => lv(v, 'wall') >= 3, r: [800, 900, 600, 600, 10], g: 'wall' },
  { n: "Knowledge is power", d: "Build an Academy and research the archer.", c: v => v.rs[1], r: [900, 800, 900, 700, 12], g: 'acad' },
  { n: "Sharp steel", d: "Raise a troop type to level 1 in the Smithy.", c: v => v.up.some(x => x > 0), r: [900, 900, 1200, 800, 15], g: 'smith' },
  { n: "Diplomacy", d: "Join a clan or found your own.", c: (v, x) => !!x.ally, r: [1500, 1500, 1500, 1200, 20], g: 'clan' },
  { n: "Master of the oasis", d: "Capture an oasis.", c: v => Object.keys(v.oz || {}).length > 0, r: [2000, 2000, 2000, 1500, 25], g: 'map' },
  { n: "Horses are ready", d: "Build a Stable and research cavalry.", c: v => lv(v, 'stab') && v.rs[2], r: [2500, 2200, 2500, 2000, 25], g: 'stab' },
  { n: "Key to the Palace", d: "Raise the Palace to level 5.", c: v => lv(v, 'palace') >= 5, r: [5000, 5000, 5000, 4000, 40], g: 'palace' },
  { n: "Second banner", d: "Found or capture your second village.", c: (v, x) => x.villages >= 2, r: [8000, 8000, 8000, 6000, 80], g: 'map' },
  { n: "A hero for your army", d: "Choose your people's hero and send them on a first adventure.", g: 'hero', r: [800, 800, 800, 800, 15], c: () => { const h = root.G && root.G.hero && root.G.hero(); return !!(h && h.ad.length); } },
  { n: "Path of wisdom", d: "Complete your first discovery in the research tree.", g: 'tech', r: [900, 900, 900, 900, 15], c: () => !!(root.G && root.G.techs && root.E.tech.sum(root.G.techs()) > 0) },
  { n: "A new age", d: "Unlock the Age of Plenty, War or Castles.", g: 'tech', r: [9000, 9000, 9000, 7000, 100], c: () => { const l = root.G && root.G.techs && root.G.techs(); return !!l && root.E.tech.T.some((t, i) => t.age && l[i] > 0); } }
];
const allyLv = xp => Math.min(10, Math.floor(Math.sqrt((xp || 0) / 6000)));
const E = { KUR, KSA, RES, H, TRIBES, U, UK, WHERE, B, FIELDS, OAS, RAD, QUESTS, QMAX, qmax, isF, fname, slotName, maxLv, cost, lv, btime, prod1, cap, caps, goldCap, hide, zero, sum, upkeep, rates, pop, advance, target, lane, reqs, can, pay, build, cancel, rush, goldFor, ttime, known, train, upCost, upTime, upgrade, rsCost, rsTime, research, id, xy, hash, smooth, dist, inW, tile, wild, newVillage, speed, travel, carry, merchants, mcap, mspeed, where, expSlots, ozSlots, power, defense, battle, birlik, scout, raidParty, allyLv };
root.E = E; if (typeof module !== 'undefined') module.exports = E;
})(typeof window !== 'undefined' ? window : globalThis);
