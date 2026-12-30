/* Realm & Runes — günlük ve haftalık görevler, başarımlar, sandıklar ve sandık açma sahnesi */
(function () {
const E = window.E, G = window.G, now = () => Date.now(), cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), TAU = 6.2832;
const dayOf = t => new Date(t).toLocaleDateString('sv', { timeZone: 'Europe/Istanbul' }), wkOf = t => Math.floor((t / 864e5 + 3) / 7);
const f = n => Math.floor(n).toLocaleString('en-US');
/* ---- görev havuzu: anahtar, ad, sembol, hedefler (köy büyüklüğüne göre), şart, nereye götürür ---- */
const has = s => G.mine().some(k => E.lv(G.V[k], s) > 0), war = () => has('barr');
const T = [
  ['login', n => "Take the daily loot", 'r4', [1, 1, 1, 1], () => 1, 'login'],
  ['build', n => `Upgrade buildings or fields ${n} times`, 'x_insa', [2, 3, 3, 4], () => 1, 'ins'],
  ['train', n => `Train ${f(n)} troops`, 'x_birlik', [8, 25, 60, 150], war, 'troops'],
  ['win', n => n > 1 ? `Win ${n} expeditions` : "Win an expedition", 'x_sefer', [1, 2, 3, 4], war, 'map'],
  ['loot', n => `Bring back ${f(n)} resources from raids`, 'r0', [600, 4000, 15000, 50000], war, 'map'],
  ['kill', n => `Defeat ${f(n)} enemy troops`, 'x_birlik', [8, 40, 150, 400], war, 'map'],
  ['oasis', n => n > 1 ? `Defeat the guards of ${n} oases` : "Defeat the guards of an oasis", 'x_harita', [1, 1, 2, 2], war, 'map'],
  ['adv', n => n > 1 ? `Send the hero on ${n} adventures` : "Send the hero on an adventure", 'x_kahraman', [1, 1, 2, 2], () => 1, 'hero'],
  ['learn', n => "Start a research or a troop upgrade", 'x_arastir', [1, 1, 1, 1], () => has('acad') || has('smith'), 'tech'],
  ['sco', n => "Scout a village", 'x_rapor', [1, 1, 2, 2], () => G.mine().some(k => (G.V[k].rs || [])[4]), 'map'],
  ['give', n => `Donate ${f(n)} resources to the clan treasury`, 'x_klan', [500, 2000, 6000, 20000], () => !!G.myAlly(), 'klan'],
  ['chat', n => "Write a message in chat", 'x_sohbet', [1, 1, 1, 1], () => 1, 'chat'],
  ['trade', n => "Do one thing at the market", 'cart', [1, 1, 2, 2], () => has('market'), 'market'],
  ['boss', n => "Send an expedition to the world monster", 'cnf0', [1, 1, 1, 1], () => { const b = G.boss && G.boss(); return war() && b && !b.dead; }, 'boss'],
  ['rush', n => "Speed up a construction with gold", 'r4', [1, 1, 1, 2], () => 1, 'ins'],
  ['ship', n => n > 1 ? `Start ${n} ship voyages` : "Start a ship voyage", 'x_sefer', [1, 1, 2, 2], () => has('port'), 'port'] ];
const TI = Object.fromEntries(T.map((t, i) => [t[0], i]));
/* ömür boyu sayaçlar */
const LK = ['win', 'loot', 'kill', 'def', 'build', 'train', 'learn', 'bdmg', 'adv', 'take', 'give', 'days', 'ship', 'isle'], LI = Object.fromEntries(LK.map((k, i) => [k, i]));
/* başarımlar: ad, açıklama, sayaç, basamaklar, altın basamak sandığı, unvan, sembol */
const AC = [
  ["Conqueror", n => `Win ${f(n)} battles`, 'win', [5, 50, 250], 19, "Warlord", 'x_birlik'],
  ["Raider", n => `Bring back ${f(n)} loot in total`, 'loot', [2e4, 5e5, 1e7], 14, "Caravan Breaker", 'r0'],
  ["Swordmaster", n => `Defeat ${f(n)} enemy troops`, 'kill', [100, 2000, 25000], 19, "Steel Heart", 'x_sefer'],
  ["Castle guard", n => `Defend your village ${f(n)} times`, 'def', [1, 15, 80], 13, "Unbreakable", 'x_koy'],
  ["Architect", n => `Upgrade buildings or fields ${f(n)} times`, 'build', [20, 150, 600], 17, "Stone Master", 'x_insa'],
  ["Commander", n => `Train ${f(n)} troops`, 'train', [100, 2000, 25000], 14, "Army Builder", 'x_birlik'],
  ["Sage", n => `Complete ${f(n)} researches or troop upgrades`, 'learn', [3, 25, 90], 16, "Rune Reader", 'x_arastir'],
  ["Monster hunter", n => `Deal ${f(n)} total damage to world monsters`, 'bdmg', [1e4, 2.5e5, 3e6], 14, "Giant Slayer", 'cnf0'],
  ["Adventurer", n => `Complete ${f(n)} adventures with your hero`, 'adv', [3, 40, 200], 13, "Lord of the Roads", 'x_kahraman'],
  ["Banner bearer", n => `Capture ${f(n)} oases or villages`, 'take', [1, 4, 12], 17, "Sovereign", 'x_harita'],
  ["Pillar of the clan", n => `Donate ${f(n)} in total to your clan`, 'give', [5e3, 2e5, 3e6], 15, "Generous", 'x_klan'],
  ["Loyal", n => `Play on ${f(n)} different days`, 'days', [3, 21, 90], 15, "Ancient", 'x_gorev'],
  ["Captain", n => `Set out on ${f(n)} ship voyages`, 'ship', [3, 40, 200], 9, "Wave Rider", 'x_sefer'], ["Explorer", n => `Discover ${n} islands`, 'isle', [2, 6, 10], 8, "Horizon Chaser", 'ship'] ];
const TIER = ["Bronze", "Silver", "Gold"];
/* ---- sandıklar: ad, nadirlik 0-4, nereden çıkar, ışık rengi, kapak biçimi ---- */
const RN = ["Plain", "Masterwork", "Rare", "Epic", "Legendary"], RC = ['#a58a66', '#6fa052', '#4a97d8', '#a868e0', '#f0a030'];
const C = [
  ["Raven Chest", 2, "Weekly star reward (Raven Clan)", '120,190,255'], ["Caliphate Chest", 2, "Weekly star reward (Caliphate)", '90,235,215'], ["Druid Chest", 2, "Weekly star reward (Druids)", '110,255,130', 0, 1],
  ["Wooden Expedition Chest", 0, "Bronze achievements and coastal voyages", '255,214,140'], ["Bronze Quest Chest", 0, "Finish 3 quests in one day", '255,190,120'],
  ["Ice Giant Chest", 2, "First attack of the week on Jormung", '150,225,255', 0, 1], ["Volcanic Ember Chest", 2, "First attack of the week on Fafnir", '255,130,50'], ["Sandstone Desert Chest", 2, "First attack of the week on Azazel", '255,200,90'], ["Deep Abyss Chest", 2, "Attacks on Kelpie and sea voyages", '90,240,200'], ["Wind and Storm Chest", 2, "Distant sea voyages", '130,205,255'],
  ["Daily Quest Chest", 1, "Finish all 5 quests in one day", '255,225,130'], ["Weekly Grand Chest", 3, "Collect 28 stars in one week", '255,215,100', 0, 1], ["Rare Rune Chest", 2, "8 stars in a week and silver achievements", '195,120,255'], ["Epic Expedition Chest", 3, "Gold tier of Castle guard and Adventurer", '120,175,255'], ["Legendary Raid Chest", 4, "Gold achievements for loot, army and monsters", '255,110,60', 0, 1],
  ["Celestial Moon and Sun Chest", 4, "Gold tier of Loyal and Pillar of the clan", '205,180,255'], ["Ancient Knowledge Chest", 3, "Gold tier of the Sage achievement", '120,230,240', 1], ["Royal Treasure Chest", 3, "Gold tier of Architect and Banner bearer", '255,205,100'], ["Mystic Rune Talisman", 2, "First attack of the week on Gorgoroth", '90,240,255', 2, 1], ["Enchanted War Chest", 3, "Gold tier of Conqueror and Swordmaster", '90,245,245'] ].map((c, i) => ({ i, n: c[0], r: c[1], from: c[2], c: c[3], sh: c[4] || 0, ex: c[5] || 0 }));
const BC = [6, 18, 5, 7, 8], WS = [[8, 12], [18, -1], [28, 11]];
/* ---- kayıt ---- */
const Z = n => Array(n).fill(0), me = () => G.P[G.uid] || {};
const blank = () => ({ d: '', q: [], n: Z(T.length), c: [], b: [0, 0], w: 0, ws: 0, wc: [], L: Z(LK.length), ac: Z(AC.length), ch: Z(20), op: Z(20), ti: -1, rd: [], bw: [] });
const fill = q => { const b = blank(); for (const k in b) if (q[k] == null) q[k] = b[k]; for (const [k, n] of [['n', T.length], ['L', LK.length], ['ac', AC.length], ['ch', 20], ['op', 20]]) while (q[k].length < n) q[k].push(0); if (q.q.length && !Array.isArray(q.q[0])) { const o = []; for (let i = 0; i < q.q.length; i += 2) o.push([q.q[i], q.q[i + 1]]); q.q = o; } return q; };
/* veritabanında iç içe liste olmasın diye görevler düz saklanır */
const save = q => G.setMe({ gq: { ...q, q: q.q.flat() } });
const get = () => fill(me().gq ? JSON.parse(JSON.stringify(me().gq)) : blank());
let buf = [], bt = 0; const flush = () => { if (!buf.length || !G.ready || !me().n) return; const q = get(); const l = buf; buf = []; l.forEach(([k, n, d]) => add(q, k, n, d)); save(q); };
function add(q, k, n, day) { if ((day || q.d) === q.d && TI[k] != null) q.n[TI[k]] = Math.max(0, q.n[TI[k]] + n); if (LI[k] != null) q.L[LI[k]] = Math.max(0, q.L[LI[k]] + n); }
G.tr = (k, n = 1) => { if (G.rm) return; buf.push([k, n]); if (!bt) bt = setTimeout(() => { bt = 0; flush(); }, 700); };
const size = () => { const p = G.popOf(G.uid); return p < 60 ? 0 : p < 160 ? 1 : p < 420 ? 2 : 3; };
/* gün değişince beş görev: ilki hep giriş, kalanı köyüne uygun olanlardan */
function roll(q, d) { const s = size(), h = i => E.hash(i * 7 + 3, +d.replace(/-/g, '') % 99991, (me().born || 7) % 99991); const L = T.map((t, i) => i).filter(i => i && T[i][4]()).sort((a, b) => h(a) - h(b)); q.d = d; q.n = Z(T.length); q.c = []; q.b = [0, 0]; const pick = [0, ...L.slice(0, 4)]; q.q = pick.map(i => [i, T[i][3][s]]); if (me().dg === d) q.n[0] = 1; q.L[LI.days]++; }
function tick() {
  if (!G.ready || !G.cur || !me().n || !G.mine().length) return; let q = null; const ed = () => q || (q = get()), t = now(), d = dayOf(t), w = wkOf(t), o = me().gq;
  if (!o) { ed(); q.L[LI.build] = G.mine().reduce((s, k) => s + Object.values(G.V[k].l).reduce((a, b) => a + b, 0) - 11, 0); q.L[LI.take] = Math.max(0, G.mine().length - 1) + G.mine().reduce((s, k) => s + Object.keys(G.V[k].oz || {}).length, 0); }
  if (!o || o.w !== w) { ed(); q.w = w; q.ws = 0; q.wc = []; } if (!o || o.d !== d) { ed(); roll(q, d); }
  const rd = new Set((q || o).rd || []); for (const [i, r] of Object.entries(G.R)) { if (rd.has(i)) continue; ed(); q.rd.push(i); const day = dayOf(r.t), A = (k, n = 1) => add(q, k, n, day), R = r.R, my = r.a === G.uid;
    if (r.k === 'adv') { if (!r.dead) A('adv'); } else if (r.k === 'boss') { A('boss'); A('bdmg', R.bs.d); const key = wkOf(r.t) * 10 + R.bs.ty; if (wkOf(r.t) === w && !q.bw.includes(key)) { q.bw = q.bw.concat(key).slice(-6); q.ch[BC[R.bs.ty]]++; G.note(C[BC[R.bs.ty]].n + " earned", 'ok'); } }
    else if (r.k === 'sco' && my) { if (R.win) A('sco'); } else if ((r.k === 'atk' || r.k === 'raid') && R) { if (my) { if (R.win) A('win'); if (R.loot) A('loot', E.sum(R.loot.slice(0, 4))); if (R.d) A('kill', E.sum(R.d.l)); if (R.win && R.d && R.d.tr === 3) A('oasis'); if (R.conq || R.annex) A('take'); } else if (r.d === G.uid) { if (!R.win) A('def'); A('kill', E.sum(R.a.l)); } } }
  if (q) { if (q.rd.length > 100) q.rd = q.rd.slice(-80); save(q); }
}
setInterval(() => { if (G.rm) return; try { tick(); } catch (e) { console.warn("quests", e); } }, 1500);
/* ---- ödüller ---- */
const base = () => cl(G.popOf(G.uid) * 22, 400, 16000), isle = () => G.V[G.cur];
const done = (q, j) => q.n[q.q[j][0]] >= q.q[j][1];
const qPrize = j => { const b = Math.round(base() * (.45 + j * .08) / 10) * 10; return [b, b, b, Math.round(b * .7 / 10) * 10, 3 + j]; };
const giveRes = r => G.act(G.cur, v => { r.forEach((x, i) => v.r[i] += x); });
const Q = window.Quest = { save, C, RN, RC, AC, T, get, dot };
Q.flush = flush; Q.tit = i => { const q = get(); if (!((q.ac || [])[i] > 2)) return; q.ti = i; save(q); };
Q.add = (t, n = 1) => { flush(); const q = get(); q.ch[t] += n; save(q); };
Q.take = j => { flush(); const q = get(); if (q.c.includes(j) || !done(q, j)) return; q.c.push(j); q.ws++; save(q); giveRes(qPrize(j)); return 1; };
Q.day = i => { const q = get(); if (q.b[i] || q.c.length < [3, 5][i]) return; q.b[i] = 1; const t = [4, 10][i]; q.ch[t]++; save(q); return t; };
Q.week = i => { const q = get(), [n, c] = WS[i]; if (q.wc.includes(i) || q.ws < n) return; q.wc.push(i); const t = c < 0 ? me().tr : c; q.ch[t]++; save(q); return t; };
const aLv = (q, i) => AC[i][3].filter(n => q.L[LI[AC[i][2]]] >= n).length;
Q.ach = i => { flush(); const q = get(); if (q.ac[i] >= aLv(q, i)) return; const k = q.ac[i]++, t = [3, 12, AC[i][4]][k]; q.ch[t]++; if (k === 2 && q.ti < 0) q.ti = i; save(q); return t; };
Q.title = o => { const q = (G.P[o] || {}).gq; return q && q.ti >= 0 && AC[q.ti] && (q.ac || [])[q.ti] > 2 ? AC[q.ti][5] : ''; };
function dot() { if (!me().gq) return 0; const q = get(); let n = q.q.filter((_, j) => !q.c.includes(j) && done(q, j)).length + [3, 5].filter((k, i) => !q.b[i] && q.c.length >= k).length + WS.filter((w, i) => q.ws >= w[0] && !q.wc.includes(i)).length + E.sum(q.ch); AC.forEach((_, i) => { if (q.ac[i] < aLv(q, i)) n++; }); return n; }
/* sandığın içinden çıkanlar; açıldığı an köye ve çantaya yazılır */
/* sandığın takımı: eşyaların çoğu bu takımdan çıkar */
const CS = [0, 1, 2, 6, -1, 4, 3, 8, 9, 7, -1, 5, 0, 1, 3, 9, 9, 5, 9, 7], MUL = [.8, 1.6, 3, 5.5, 10], GO = [8, 18, 40, 95, 200];
Q.open = t => {
  flush(); const q = get(); if (q.ch[t] < 1) return null; q.ch[t]--; q.op[t]++; const r = C[t].r, R = Math.random, b = base(), o = { t, r: Z(5), it: [], u: null, g: 0 };
  for (let i = 0; i < 4; i++) o.r[i] = Math.round(b * MUL[r] * (.75 + R() * .5) / 10) * 10; o.r[4] = Math.round(GO[r] * (.8 + R() * .5) * (t === 17 ? 2 : 1));
  const tier = () => { const x = R(); return r >= 4 ? (x < .15 ? 4 : 3) : r === 3 ? (x < .03 ? 4 : x < .3 ? 3 : 2) : r === 2 ? (x < .08 ? 3 : x < .62 ? 2 : 1) : r === 1 ? (x < .25 ? 2 : 1) : 1; }, h = G.hero(), nI = r >= 4 ? 2 : r === 3 ? 1 + (R() < .5) : r === 2 ? 1 : R() < [.2, .5][r] ? 1 : 0;
  for (let i = 0; i < nI; i++) o.it.push(E.hero.gear(R(), CS[t] >= 0 && R() < .7 ? CS[t] / 10 + .05 : R(), tier())); if (r > 0 && R() < .6) o.it.push(E.hero.pot(R()));
  const v = isle(); if (v && (t < 3 || t === 14 || t === 19) && E.lv(v, 'barr')) { const n = Math.round((8 + G.popOf(G.uid) * .06) * (t < 3 ? 1 : 2)); o.u = [v.tr, 0, n, (v.rs || [])[1] ? Math.round(n * .6) : 0]; }
  save(q); if (o.it.length) { const cap = E.hero.CAP; if (h) { const x = JSON.parse(JSON.stringify(h)); o.it = o.it.filter(id => { if (x.bag.length < cap) { x.bag.push(id); return true; } o.r[4] += E.hero.item(id).g; o.g = 1; return false; }); G.setMe({ h: x }); } else { o.it.forEach(id => o.r[4] += E.hero.item(id).g); o.it = []; o.g = 2; } }
  G.act(G.cur, w => { o.r.forEach((x, i) => w.r[i] += x); if (o.u && w.tr === o.u[0]) { w.u[0] += o.u[2]; w.u[1] += o.u[3]; } }); return o;
};
/* ================= sandık çizimi: kapağı menteşesinden dönen 3B kutu ================= */
const CW = 390, CH = 240, sheet = new Image(); sheet.src = 'art/chest.webp';
const SHP = [ { o: [55, 117], r: [225, -16], f: [60, 19], U: 128, p: [[1, 0], [1, .2], [.96, .36], [.84, .48], [.66, .57], [.5, .6], [.32, .56], [.12, .42], [0, .2]] }, { o: [48, 91], r: [226, -24], f: [72, 31], U: 128, p: [[1, 0], [1, .13], [.66, .13], [.33, .13], [0, .13]] }, { o: [58, 121], r: [224, -18], f: [60, 18], U: 128, p: [[1, 0], [1, .15], [.86, .34], [.7, .4], [.45, .4], [.2, .38], [0, .15]] } ];
const seam = S => { const [x, y] = S.o, [a, b] = S.f, [c, d] = S.r; return [[0, y - 14], [x, y], [x + a, y + b], [x + a + c, y + b + d], [CW, y + b + d - 4]]; };
function tri(g, sx, sy, p, q) { /* kaplamalı üçgen: p kaynak, q hedef */
  const [a, b, c] = p, [A, B, D] = q, det = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]); if (Math.abs(det) < .01) return; const mx = (A[0] + B[0] + D[0]) / 3, my = (A[1] + B[1] + D[1]) / 3, ex = z => { const u = z[0] - mx, w = z[1] - my, l = Math.hypot(u, w) || 1, k = 1 + .9 / l; return [mx + u * k, my + w * k]; };
  const m11 = ((B[0] - A[0]) * (c[1] - a[1]) - (D[0] - A[0]) * (b[1] - a[1])) / det, m21 = ((D[0] - A[0]) * (b[0] - a[0]) - (B[0] - A[0]) * (c[0] - a[0])) / det, m12 = ((B[1] - A[1]) * (c[1] - a[1]) - (D[1] - A[1]) * (b[1] - a[1])) / det, m22 = ((D[1] - A[1]) * (b[0] - a[0]) - (B[1] - A[1]) * (c[0] - a[0])) / det;
  g.save(); g.beginPath(); [A, B, D].forEach((z, i) => { const e = ex(z); i ? g.lineTo(e[0], e[1]) : g.moveTo(e[0], e[1]); }); g.closePath(); g.clip(); g.transform(m11, m12, m21, m22, A[0] - m11 * a[0] - m21 * a[1], A[1] - m12 * a[0] - m22 * a[1]); g.drawImage(sheet, sx, sy, CW, CH, 0, 0, CW, CH); g.restore();
}
const path = (g, P) => { g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); };
/* th: kapak açısı (0 kapalı), lit: içeriden gelen ışık */
Q.draw = (g, t, x, y, w, th = 0, lit = 0, T0 = 0) => {
  if (!sheet.naturalWidth) return; const c = C[t], S = SHP[c.sh], sx = (t % 5) * CW, sy = Math.floor(t / 5) * CH, k = w / 300; g.save(); g.translate(x - 197 * k, y - 226 * k); g.scale(k, k);
  if (th < .004) { g.drawImage(sheet, sx, sy, CW, CH, 0, 0, CW, CH); g.restore(); return; }
  const co = Math.cos(th), si = Math.sin(th), P = (u, a, b, r) => { if (r) { const A = a * co - b * si, B = a * si + b * co; a = A; b = B; } return [S.o[0] + S.r[0] * u + S.f[0] * a, S.o[1] + S.r[1] * u + S.f[1] * a - S.U * b]; };
  const quad = (a, b, d, e) => { const s = [a, b, d, e].map(z => P(z[0], z[1], z[2])), q = [a, b, d, e].map(z => P(z[0], z[1], z[2], 1)); const ar = (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[2][0] - q[0][0]) * (q[1][1] - q[0][1]); if (ar <= .5) return; tri(g, sx, sy, [s[0], s[1], s[2]], [q[0], q[1], q[2]]); tri(g, sx, sy, [s[0], s[2], s[3]], [q[0], q[2], q[3]]); };
  /* kapaktan taşan boynuz, kanat ve kristaller */
  if (c.ex) { const N = 6; for (let i = 0; i < N; i++) { const u0 = -.18 + 1.36 * i / N, u1 = -.18 + 1.36 * (i + 1) / N; for (const [b0, b1] of [[.1, .45], [.45, .85]]) quad([u0, .55, b1], [u1, .55, b1], [u1, .55, b0], [u0, .55, b0]); } }
  /* kapağın dışı */
  const pr = S.p, NU = 7; for (let j = pr.length - 2; j >= 0; j--) for (let i = 0; i < NU; i++) quad([i / NU, pr[j + 1][0], pr[j + 1][1]], [(i + 1) / NU, pr[j + 1][0], pr[j + 1][1]], [(i + 1) / NU, pr[j][0], pr[j][1]], [i / NU, pr[j][0], pr[j][1]]);
  /* yan yüz */
  { const h = a => { for (let j = 0; j < pr.length - 1; j++) if (a <= pr[j][0] && a >= pr[j + 1][0] && pr[j][0] !== pr[j + 1][0]) return pr[j][1] + (pr[j + 1][1] - pr[j][1]) * (pr[j][0] - a) / (pr[j][0] - pr[j + 1][0]); return pr[1][1]; }; for (let i = 0; i < 6; i++) { const a0 = i / 6, a1 = (i + 1) / 6; quad([0, a0, h(a0)], [0, a1, h(a1)], [0, a1, 0], [0, a0, 0]); } }
  /* kapağın içi */
  const L = [P(0, 0, 0, 1), P(1, 0, 0, 1), P(1, 1, 0, 1), P(0, 1, 0, 1)], inn = [P(.035, .06, 0, 1), P(.965, .06, 0, 1), P(.965, .9, 0, 1), P(.035, .9, 0, 1)], ar = (L[1][0] - L[0][0]) * (L[2][1] - L[0][1]) - (L[2][0] - L[0][0]) * (L[1][1] - L[0][1]);
  if (ar < 0) { const m = P(.5, .5, 0, 1); path(g, L); const rim = g.createLinearGradient(0, L[2][1], 0, L[0][1]); rim.addColorStop(0, '#b99a62'); rim.addColorStop(.12, '#6b5232'); rim.addColorStop(1, '#3a2a1a'); g.fillStyle = rim; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(20,12,6,.8)'; g.stroke(); path(g, inn); const q = g.createRadialGradient(m[0], L[0][1] + 6, 4, m[0], L[0][1], 170); q.addColorStop(0, `rgba(${c.c},${.35 + .6 * lit})`); q.addColorStop(.5, '#5a3a20'); q.addColorStop(1, '#22140b'); g.fillStyle = '#2a190e'; g.fill(); g.fillStyle = q; g.fill(); g.save(); path(g, inn); g.clip(); g.strokeStyle = 'rgba(20,10,4,.45)'; g.lineWidth = 2; for (let i = 1; i < 7; i++) { const a = P(i / 7, 0, 0, 1), b = P(i / 7, 1, 0, 1); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } g.restore(); }
  /* gövdenin içi ve hazine */
  const O = [P(0, 0, 0), P(1, 0, 0), P(1, 1, 0), P(0, 1, 0)]; path(g, O); g.fillStyle = '#140b06'; g.fill(); if (lit) { g.fillStyle = `rgba(${c.c},${.85 * lit * cl(1.3 - th * 1.5)})`; g.fill(); } g.save(); const up = 150 * cl((th - .1) / .5); path(g, [O[0], [O[0][0] - 6, O[0][1] - up], [O[1][0] + 60, O[1][1] - up], O[2], O[3]]); g.clip();
  /* gerçek hazine yığını: sade sandıkta alçak, destansı ve efsanevide taşan tepe */
  if (th > .12) { const big = c.r > 2, m = P(.5, 1, 0), hw = S.r[0] + S.f[0] + 8, hh = big ? 122 : c.r > 1 ? 82 : 66, up = cl((th - .12) / .6); g.save(); g.translate(m[0] - S.f[0] * .5, m[1] + 5 + (1 - up) * hh); g.rotate(Math.atan2(S.r[1], S.r[0])); big ? g.drawImage(sheet, 1012, 966, 620, 262, -hw / 2, -hh, hw, hh) : g.drawImage(sheet, 4, 964, 1000, 245, -hw / 2, -hh, hw, hh);
    for (let i = 0; i < 9; i++) { const k = Math.max(0, Math.sin(T0 * 2.1 + i * 2.3)) ** 6, x = (E.hash(i, 1, 9) - .5) * hw * .62, y = -hh * (.2 + .55 * E.hash(i, 2, 9)), z = 3 + 8 * k; if (k < .05) continue; g.globalAlpha = k; g.fillStyle = '#fffbe0'; g.beginPath(); g.moveTo(x - z, y); g.quadraticCurveTo(x, y, x, y - z); g.quadraticCurveTo(x, y, x + z, y); g.quadraticCurveTo(x, y, x, y + z); g.quadraticCurveTo(x, y, x - z, y); g.fill(); } g.restore(); }
  g.restore(); if (lit > 0) { g.save(); g.globalCompositeOperation = 'lighter'; const m = P(.5, .5, 0), q = g.createRadialGradient(m[0], m[1], 4, m[0], m[1], 170); q.addColorStop(0, `rgba(${c.c},${.34 * lit})`); q.addColorStop(1, `rgba(${c.c},0)`); g.fillStyle = q; path(g, [O[0], [O[0][0] - 50, O[0][1] - 190], [O[1][0] + 50, O[1][1] - 190], O[1], O[2], O[3]]); g.fill(); g.restore(); }
  /* gövde */
  g.save(); path(g, [...seam(S), [CW, CH], [0, CH]]); g.clip(); g.drawImage(sheet, sx, sy, CW, CH, 0, 0, CW, CH); g.restore(); g.restore();
};
/* ================= açılış sahnesi ================= */
let U, O = null, box; const eB = x => { x = cl(x); const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }, eO = x => 1 - Math.pow(1 - cl(x), 3);
const card = o => { const L = []; const H = E.hero; o.it.forEach(id => { const x = H.item(id); L.push([window.HeroUI.ic(id), x.n, x.use ? 1 : Math.min(4, x.t + 1)]); }); if (o.u) { L.push([U.im(U.uimg(o.u[0], 0, 0)), `${o.u[2]} ${E.U[o.u[0]][0].n}`, 1]); if (o.u[3]) L.push([U.im(U.uimg(o.u[0], 1, 0)), `${o.u[3]} ${E.U[o.u[0]][1].n}`, 1]); } if (o.r[4]) L.push([U.im('r4'), `${f(o.r[4])} gold`, 1]); const s = o.r[0] + o.r[1] + o.r[2] + o.r[3]; for (let i = 0; i < 4; i++) if (o.r[i]) L.push([U.im('r' + i), f(o.r[i]), 0]); return L; };
const art = n => window.art(n);
Q.show = t => { if (!box) { box = document.createElement('div'); box.id = 'cho'; box.innerHTML = '<canvas></canvas><div class="chn"><b></b><span></span></div><div class="pz"></div><div class="fo"></div>'; document.getElementById('app').append(box); box.onclick = e => { const b = e.target.closest('[data-c]'); if (b) return ({ open: go, close: hide, next: () => Q.show(O.t) })[b.dataset.c](); if (O && O.s === 0 && O.T > .5) go(); else if (O && O.s === 1) O.fast = 1; }; }
  box.hidden = false; const c = C[t]; O = { t, s: 0, T: 0, t0: performance.now(), P: [], sh: 0, live: !matchMedia('(prefers-reduced-motion:reduce)').matches }; box.style.setProperty('--c', c.c); box.querySelector('.chn b').textContent = c.n; const s = box.querySelector('.chn span'); s.textContent = RN[c.r]; s.style.color = RC[c.r]; box.querySelector('.pz').innerHTML = ''; box.querySelector('.fo').innerHTML = "<button class=\"bt gold\" data-c=\"open\">Open the chest</button><button class=\"bt alt\" data-c=\"close\">Later</button>"; box.classList.remove('done', 'many'); U.snd('impact'); cancelAnimationFrame(O.raf); frame(); };
function hide() { box.hidden = true; O = null; U.draw(); }
function go() { if (!O || O.s) return; if (O.w) return; let z = Q.open(O.t); if (z && z.then) { const o = O; o.w = 1; return z.then(q => { o.w = 0; if (O === o) pop1(q); }, () => { if (O === o) hide(); }); } pop1(z); }
function pop1(z) { if (!z) return hide(); O.z = z; O.s = 1; O.t1 = performance.now(); box.querySelector('.fo').innerHTML = ''; U.snd('ram'); }
function prizes() { const z = O.z, L = card(z), q = me().gq; box.classList.add('done'); box.classList.toggle('many', L.length > 6); O.up = n0(); box.querySelector('.pz').innerHTML = L.map(([i, n, r], j) => `<div style="--q:${RC[r]};animation-delay:${O.live ? j * .13 : 0}s">${i}<span>${U.esc(n)}</span></div>`).join('') + (z.g ? `<p>${z.g === 1 ? "Your bag was full, so an item was turned into gold." : "You have no hero, so the items were turned into gold."}</p>` : ''); L.forEach((_, j) => setTimeout(() => O && U.snd(j < z.it.length ? 'done' : 'ok'), j * 130)); const n = q.ch[O.t]; box.querySelector('.fo').innerHTML = (n ? `<button class="bt gold" data-c="next">One more (${n})</button>` : '') + `<button class="bt ${n ? 'alt' : ''}" data-c="close">OK</button>`; }
const n0 = () => performance.now();
function frame() {
  if (!O || box.hidden) return; O.raf = requestAnimationFrame(frame); const n = performance.now(), cv = box.firstChild, d = window.Anim.dpr(2), W = box.clientWidth, H = box.clientHeight; if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); } const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H);
  const dt = Math.min(.05, (n - (O.ln || n)) / 1e3); O.ln = n; O.T = (n - O.t0) / 1e3; const c = C[O.t], w = Math.min(W * .74, H * .42, 340), cx = W / 2, by = H * (.56 - .09 * (O.up ? (O.live ? eO((n - O.up) / 500) : 1) : 0)); let th = 0, lit = 0, dx = 0, dy = 0, rot = 0; const live = O.live;
  /* düşüş */
  if (O.s === 0) { const p = live ? cl(O.T / .42) : 1; dy = -(1 - p * p) * H * .5; if (p >= 1 && live) { const b = O.T - .42; dy = -Math.abs(Math.sin(b * 9)) * 26 * Math.exp(-b * 5.5); if (!O.dn) { O.dn = 1; for (let i = 0; i < 14; i++) O.P.push({ k: 1, x: cx + (Math.random() - .5) * w, y: by, vx: (Math.random() - .5) * 220, vy: -20 - Math.random() * 40, r: 14 + Math.random() * 16, t: 0, l: .8 }); } const m = (O.T % 2.6) - 2; if (O.T > 2 && m > 0) { rot = Math.sin(m * 40) * .018 * (1 - m / .6); lit = .15; } } }
  else { let e = (n - O.t1) / 1e3; if (!live || O.fast) e = Math.max(e, 9); const pre = c.r > 2 ? 1.25 : .85; if (e < pre) { const p = e / pre; rot = Math.sin(e * (34 + p * 30)) * .035 * p; dx = Math.sin(e * 71) * 5 * p; dy = -Math.abs(Math.sin(e * 16)) * 7 * p; lit = p * .6; th = .015 + p * p * .10; if (Math.random() < p * .7) sp(1); } else { const q = e - pre; if (!O.op) { O.op = 1; O.sh = c.r > 2 ? 13 : 7; U.snd(c.r > 2 ? 'victory' : 'horn'); U.snd('impact'); for (let i = 0; i < (live ? 26 + c.r * 14 : 0); i++) sp(0); O.fl = 1; } th = .11 + 1.02 * eB(q / .55); lit = 1; if (live && q < 1.6 && Math.random() < .5) sp(0); if (live && Math.random() < .35) sp(1); if (q > (live && !O.fast ? .75 : 0) && !O.pz) { O.pz = 1; prizes(); } } }
  function sp(k) { const a = -1.57 + (Math.random() - .5) * 1.5, v = 240 + Math.random() * 330; O.P.push(k ? { k: 2, x: cx + (Math.random() - .5) * w * .7, y: by - w * .42, vx: (Math.random() - .5) * 40, vy: -40 - Math.random() * 90, r: 1 + Math.random() * 2, t: 0, l: 1.4 } : { k: 0, x: cx + (Math.random() - .5) * w * .4, y: by - w * .42, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 7 + Math.random() * 5, s: Math.random() * 9, t: 0, l: 2.6, j: Math.random() < .80 ? [0, 1, 3, 4, 5][Math.floor(Math.random() * 5)] : [6, 7, 8, 10, 11, 9][Math.floor(Math.random() * (c.r > 1 ? 6 : 3))], a: Math.random() * 6.3, w: 7 + Math.random() * 8, gy: by + w * (.055 + Math.random() * .085) }); }
  if (O.sh > .3) { dx += (Math.random() - .5) * O.sh; dy += (Math.random() - .5) * O.sh; O.sh *= .9; }
  /* ışınlar */
  const ry = O.op ? 1 : lit * .35 + (O.s ? 0 : .12); if (ry > 0) { g.save(); g.translate(cx, by - w * .36); g.globalCompositeOperation = 'lighter'; const R = Math.max(W, H) * .8; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + O.T * .12 * (i % 2 ? 1 : -.7), s = .07 + .05 * Math.sin(i * 7 + O.T); const q = g.createRadialGradient(0, 0, 10, 0, 0, R); q.addColorStop(0, `rgba(${c.c},${.26 * ry})`); q.addColorStop(1, `rgba(${c.c},0)`); g.fillStyle = q; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a - s) * R, Math.sin(a - s) * R); g.lineTo(Math.cos(a + s) * R, Math.sin(a + s) * R); g.fill(); } const q = g.createRadialGradient(0, 0, 6, 0, 0, w * .95); q.addColorStop(0, `rgba(${c.c},${.42 * ry})`); q.addColorStop(1, `rgba(${c.c},0)`); g.fillStyle = q; g.fillRect(-w, -w, 2 * w, 2 * w); g.restore(); }
  /* kaide */
  g.save(); g.translate(cx, by + w * .02); for (const [y, r, a, b] of [[w * .075, .74, '#2b3036', '#15181c'], [w * .03, .74, '#59616a', '#3a4149'], [w * .03, .62, '#343b43', '#1e2328'], [-w * .012, .62, '#6a737d', '#434b54']]) { const q = g.createLinearGradient(-w * r, 0, w * r, 0); q.addColorStop(0, b); q.addColorStop(.5, a); q.addColorStop(1, b); g.fillStyle = q; g.beginPath(); g.ellipse(0, y, w * r, w * r * .24, 0, 0, TAU); g.fill(); } g.strokeStyle = `rgba(${c.c},${.35 + .5 * lit})`; g.lineWidth = 2; g.beginPath(); g.ellipse(0, -w * .012, w * .55, w * .55 * .24, 0, 0, TAU); g.stroke(); const sd = cl(1 + dy / 260); g.fillStyle = `rgba(0,0,0,${.55 * sd})`; g.beginPath(); g.ellipse(0, -w * .02, w * .46 * (.6 + .4 * sd), w * .1, 0, 0, TAU); g.fill(); g.restore();
  const PP = b => O.P.forEach(p => { const u = p.t / p.l; if (p.k === 1) { if (b) return; g.fillStyle = `rgba(190,180,165,${.3 * (1 - u)})`; g.beginPath(); g.arc(p.x, p.y, p.r * (1 + u), 0, TAU); g.fill(); return; } if (!b) return; if (p.k === 2) { g.fillStyle = `rgba(${c.c},${(1 - u) * .95})`; g.beginPath(); g.arc(p.x, p.y, p.r, 0, TAU); g.fill(); return; } const coin = p.j < 6, z = p.r * (p.j === 9 ? 1.5 : 1), sp = coin && !p.rest ? Math.cos(p.s + p.t * p.w) : 1; g.save(); g.globalAlpha = p.rest ? cl(p.t * 9) : cl((1 - u) * 4); g.translate(p.x, p.y); if (p.rest) { g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.ellipse(1, z * .3, z * 1.05, z * .42, 0, 0, TAU); g.fill(); g.scale(1, coin ? .46 : .9); } g.rotate(p.a + (p.rest ? 0 : p.t * (coin ? 1.2 : 5))); if (coin && Math.abs(sp) < .97) { g.fillStyle = '#8a5a14'; g.beginPath(); g.ellipse(z * .16, 0, z * Math.max(.16, Math.abs(sp)), z, 0, 0, TAU); g.fill(); } g.scale(Math.max(.08, Math.abs(sp)), 1); g.drawImage(sheet, 4 + (p.j % 10) * 98, 1236 + Math.floor(p.j / 10) * 98, 92, 92, -z, -z, z * 2, z * 2); if (coin && !p.rest && Math.abs(sp) > .93) { g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,226,140,.13)'; g.beginPath(); g.arc(0, 0, z * .95, 0, TAU); g.fill(); } g.restore(); g.globalAlpha = 1; });
  PP(0); g.save(); g.translate(cx + dx, by + dy); g.rotate(rot); Q.draw(g, O.t, 0, 0, w, th, lit, O.T); g.restore(); PP(1);
  /* kürsü yukarı kayınca sikkeler de onunla gelsin */ { const d = O.by === undefined ? 0 : by - O.by; O.by = by; if (d) O.P.forEach(p => { p.y += d; if (p.gy) p.gy += d; }); }
  O.P.forEach(p => { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.rest) { p.vx = p.vy = 0; return; } if (p.k === 0) { p.vy += 720 * dt; if (p.vy > 0 && p.y > p.gy && Math.abs(p.x - cx) < w * .62 * Math.sqrt(1 - Math.pow((p.gy - by) / (w * .2), 2))) { if (p.vy > 190) { p.y = p.gy; p.vy *= -.28; p.vx *= .45; } else { p.y = p.gy; p.rest = 1; p.t = 0; p.l = 1e9; } } } }); { let n = 0; O.P = O.P.filter(p => p.t < p.l && !(p.rest && ++n > 34)); }
  if (O.fl > .02) { g.fillStyle = `rgba(255,250,225,${O.fl * .8})`; g.fillRect(0, 0, W, H); O.fl *= .86; }
}
/* ================= görev ekranı ================= */
const chi = (t, z = 76, cls = '') => `<i class="chi ${cls}" style="--z:${z}px;background-position:${(t % 5) * 25}% ${Math.floor(t / 5) * 20}%"></i>`;
Q.chi = chi; const bar = (a, b) => `<span class="bar"><i style="width:${cl(a / b) * 100}%"></i></span>`;
const left = () => { const e = new Date(); e.setHours(24, 0, 0, 0); return e.getTime(); }, wleft = () => ((wkOf(now()) + 1) * 7 - 3) * 864e5;
function daily() {
  const q = get(); if (!q.q.length) return "<p class=\"m\">Preparing quests…</p>"; const n = q.c.length;
  const track = `<div class="qt"><div class="qh"><h3>Today's quests</h3><span>Refreshes in ${U.left(left())}</span></div><div class="ql"><i style="width:${n / 5 * 100}%"></i>${[[3, 4], [5, 10]].map(([k, t], i) => { const ok = n >= k, got = q.b[i]; return `<button style="left:${k / 5 * 100}%" class="${got ? 'got' : ok ? 'ok' : ''}" data-a="qday:${i}" aria-label="${C[t].n}, ${k} quests">${chi(t, 66)}<b>${got ? "Taken" : ok ? "Take" : k + " quests"}</b></button>`; }).join('')}</div></div>`;
  const rows = q.q.map(([i, m], j) => { const t = T[i], v = Math.min(m, q.n[i]), got = q.c.includes(j), ok = v >= m; return `<div class="qr ${got ? 'got' : ok ? 'ok' : ''}"><img src="${art(t[2] === 'cnf0' && G.boss() ? 'cnf' + G.boss().ty : t[2])}" alt=""><div class="g"><b>${t[1](m)}</b>${got ? "<span class=\"m\">Reward taken</span>" : `${bar(v, m)}<span class="m">${f(v)} / ${f(m)}</span>`}</div>${got ? '<u>✓</u>' : ok ? `<button class="bt gold s" data-a="qtake:${j}">Take</button>` : `<button class="bt alt s" data-a="qgo2:${t[5]}">Go</button>`}</div>`; }).join('');
  const wk = `<div class="qt wk"><div class="qh"><h3>Weekly stars</h3><span><b>${q.ws}</b> ★ · ${Math.max(1, Math.ceil((wleft() - now()) / 864e5))} days left</span></div><div class="ql"><i style="width:${cl(q.ws / 28) * 100}%"></i>${WS.map(([k, c], i) => { const t = c < 0 ? me().tr : c, ok = q.ws >= k, got = q.wc.includes(i); return `<button style="left:${k / 28 * 100}%" class="${got ? 'got' : ok ? 'ok' : ''}" data-a="qweek:${i}" aria-label="${C[t].n}, ${k} stars">${chi(t, 66)}<b>${got ? "Taken" : ok ? "Take" : k + ' ★'}</b></button>`; }).join('')}</div><p>Every daily quest earns one star.</p></div>`;
  const all = E.sum(q.ch); return (all ? `<button class="qb" data-a="tab:s">${chi(q.ch.findIndex(x => x > 0), 58)}<span class="g"><b>${all} chests are waiting to be opened</b></span><span class="bt gold s">Open</span></button>` : '') + track + rows + wk;
}
const medal = (i, k, z = 64) => `<i class="mdl t${k}" style="--z:${z}px"><img src="${art('ac' + i)}" alt="" loading="lazy"><s>${[1, 2, 3].map(j => `<u class="${k >= j ? 'v' : ''}"></u>`).join('')}</s></i>`;
/* unvan simgesi ve profildeki madalya rafı */
Q.tic = (o, z = 22) => { const q = (G.P[o] || {}).gq; return Q.title(o) ? `<img class="tic" src="${art('ac' + q.ti)}" alt="${Q.title(o)}" title="${Q.title(o)}" style="width:${z}px;height:${z}px">` : ''; };
Q.shelf = o => { const a = ((G.P[o] || {}).gq || {}).ac || []; return AC.map((_, i) => i).filter(i => a[i] > 0).sort((x, y) => a[y] - a[x]).map(i => { const k = Math.min(3, a[i]); return `<div>${medal(i, k, 58)}<b>${AC[i][0]}</b><span>${TIER[k - 1]}</span></div>`; }).join(''); };
Q.medal = medal; function achs() {
  const q = get(), won = q.ac.reduce((a, b) => a + b, 0), ts = AC.map((a, i) => i).filter(i => q.ac[i] > 2), ord = AC.map((a, i) => i).sort((a, b) => (q.ac[b] < aLv(q, b)) - (q.ac[a] < aLv(q, a)));
  return `<div class="qsum"><b>${won} / ${AC.length * 3}</b><span>medal tiers</span></div>${ts.length ? `<h3>Your title</h3><div class="sg" style="flex-wrap:wrap">${ts.map(i => `<button data-a="qtitle:${i}" aria-pressed="${q.ti === i}" style="flex:1 0 40%"><img class="tic" src="${art('ac' + i)}" alt="" style="width:30px;height:30px">${AC[i][5]}</button>`).join('')}</div>` : ''}` + ord.map(i => { const a = AC[i], v = q.L[LI[a[2]]], g = q.ac[i], l = aLv(q, i), k = Math.min(2, g), nx = a[3][k], ok = g < l, full = g > 2; return `<div class="qr ac ${ok ? 'ok' : ''}">${medal(i, g)}<div class="g"><b>${a[0]}</b> <span class="tr t${g}">${g ? TIER[g - 1] : "New"}</span><span class="m">${full ? "All tiers complete. Title: " + a[5] : a[1](nx)}</span>${full ? '' : bar(v, nx) + `<span class="m">${f(Math.min(v, nx))} / ${f(nx)}${k === 2 ? ' · unvan: ' + a[5] : ''}</span>`}</div>${full ? '<u>✓</u>' : `<button class="cb" ${ok ? '' : 'disabled'} data-a="qach:${i}" aria-label="Reward: ${C[[3, 12, a[4]][k]].n}">${chi([3, 12, a[4]][k], 54)}<b>${ok ? "Take" : TIER[k]}</b></button>`}</div>`; }).join('');
}
function chests() {
  const q = get(), L = C.map(c => c.i).filter(i => q.ch[i] > 0), seen = C.filter(c => q.op[c.i] || q.ch[c.i]).length;
  return `<h3>Unopened chests</h3>${L.length ? `<div class="chg">${L.map(i => `<button data-a="qopen:${i}" style="--q:${RC[C[i].r]};--c:${C[i].c}">${chi(i, 118, 'wob')}<b>${C[i].n}</b><span>${RN[C[i].r]}</span>${q.ch[i] > 1 ? `<u class="dot">${q.ch[i]}</u>` : ''}</button>`).join('')}</div>` : "<p class=\"m\">You have no chests right now. Daily quests, achievements and the world monster give chests.</p>"}<h3>Collection <span class="m" style="font-size:16px">${seen} / 20</span></h3><div class="chg sm">${C.map(c => { const k = q.op[c.i] || q.ch[c.i]; return `<button data-a="qinfo:${c.i}" class="${k ? '' : 'no'}" style="--q:${RC[c.r]};--c:${c.c}">${chi(c.i, 74)}<b>${c.n.replace(" Chest", '').replace(" Chest", '')}</b></button>`; }).join('')}</div>`;
}
Q.bind = api => {
  U = api; const { S, A, toast, open, close, snd } = api, old = S.gor.html; S.gor.tabs = () => ({ g: "Daily", h: "Story", b: "Achievements", s: "Chests" });
  S.gor.html = (a, t) => t === 'h' ? old(a, t) : t === 'b' ? achs() : t === 's' ? chests() : daily();
  S.qi = { title: i => C[i].n, html(i) { const c = C[i], q = get(); return `<div class="qi" style="--c:${c.c}">${chi(i, 220)}</div><p style="text-align:center"><span class="tag" style="background:${RC[c.r]}">${RN[c.r]}</span></p><p style="margin-top:10px"><b>Where it comes from:</b> ${c.from}</p><p><b>Inside:</b> resources, gold${c.r > 0 ? ", potion" : ''}${c.r > 1 ? " and " + ['', '', "masterwork", "masterwork or legendary", "legendary"][c.r] + " hero item" : " and sometimes an item"}${c.i < 3 || c.i === 14 || c.i === 19 ? ", also troops" : ''}</p><p class="m">You opened it ${q.op[i]} times${q.ch[i] ? `, ${q.ch[i]} more waiting` : ''}.</p><div class="rw" style="margin-top:12px">${q.ch[i] ? `<button class="bt gold" data-a="qopen:${i}">Open the chest</button>` : ''}<button class="bt alt" data-a="open:gor::s">Back to the collection</button></div>`; } };
  const won = t => { if (t == null) return; api.draw(); Q.show(t); };
  Object.assign(A, { qtake(j) { if (Q.take(+j)) { snd('done'); toast("The reward is in your village, +1 star", 'ok'); api.draw(); } }, qday(i) { const t = Q.day(+i); t == null ? open('qi', [4, 10][i]) : won(t); }, qweek(i) { const t = Q.week(+i), c = WS[i][1]; t == null ? open('qi', c < 0 ? me().tr : c) : won(t); }, qach(i) { won(Q.ach(+i)); }, qopen(t) { Q.show(+t); }, qinfo(t) { open('qi', +t); }, qtitle(i) { Q.tit(+i); snd('ok'); api.draw(); },
    qgo2(g) { if (g === 'login') { api.sheet().tab = 'h'; return api.draw(true); } if (g === 'map') return A.maptab(); if (g === 'troops') return open('troops', null, 'egit'); if (g === 'market') return open('b', 'market'); if (g === 'port') return A.port ? A.port() : close(); if (g === 'chat') return A.chat(); open(g); } });
  const nv = A.nav; A.nav = t => { if (t !== 'gor') return nv(t); const p = me(), x = { raids: p.raids, ally: G.myAlly(), villages: G.mine().length }, v = api.live(), rdy = E.QUESTS.some((q, i) => !(p.q || []).includes(i) && q.c(v, x)); open('gor', null, rdy || (p.q || []).length < 3 ? 'h' : 'g'); };
};
})();
