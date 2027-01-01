/* Realm & Runes — kahraman: seviye, yetenek, eşya, macera (kurallar + kayıt) */
(function () {
const E = window.E, G = window.G, now = () => Date.now(), cl = (x, a, b) => Math.max(a, Math.min(b, x)), S = () => G.S;
const NM = [["Eirik Ironclaw", "Sigrid Ravendaughter"], ["Malik Sandstrider", "Soraya Falconheart"], ["Cernan Oakheart", "Rhiannon Wildvoice"]], BIO = [["Rune axe on the shoulder, always first into battle.", "Strikes in a single move from behind a raven shield."], ["The fastest blade of the desert, with two scimitars.", "Her falcon spots, her bow finishes."], ["His tree of life shield has never bowed.", "Speaks with the voice of the forest through an emerald staff."]];
const SLOT = [['w', "Weapon"], ['h', "Helmet"], ['a', "Armor"], ['s', "Shield"], ['t', "Boots"], ['m', "Talisman"], ['c', "Horse"], ['r', "Relic"]];
const TN = ['', "Plain", "Masterwork", "Legendary", "Ancient"], GP = [0, 12, 45, 160, 400];
/* eşya: ad(1..3), yuva, etkiler(1..3) — pw güç, ob ordu saldırısı, db ordu savunması, xp, ar yara azaltma, sp ordu hızı, rg iyileşme, pr üretim, ad macera süresi */
const IT = {
  k: { s: 0, n: ["Iron Sword", "Rune Sword", "Raven's Fang"], fx: [{ pw: 60, ob: 2 }, { pw: 150, ob: 4 }, { pw: 350, ob: 7 }, { pw: 480, ob: 9 }], k: "Sword", d: "A balanced sword. Gives the army confidence." },
  b: { s: 0, n: ["Woodcutter's Axe", "Battle Axe", "Mountain Cleaver"], fx: [{ pw: 95 }, { pw: 220 }, { pw: 500 }, { pw: 700 }], k: "Axe", d: "Raw power. Increases the hero's own strike." },
  y: { s: 0, n: ["Hunting Bow", "Horn Bow", "Falcon's Eye"], fx: [{ pw: 45, db: 3 }, { pw: 110, db: 6 }, { pw: 250, db: 10 }, { pw: 350, db: 13 }], k: "Bow", d: "Your best friend behind the walls." },
  h: { s: 1, n: ["Iron Helmet", "Gold-Browed Helmet", "Sage's Helmet"], fx: [{ xp: 10 }, { xp: 20 }, { xp: 35 }, { xp: 50 }], k: "Helmet", d: "You learn more from every battle." },
  a: { s: 2, n: ["Leather-Strapped Armor", "Plate Armor", "Dragon Scale"], fx: [{ ar: 15 }, { ar: 25 }, { ar: 40 }, { ar: 50 }], k: "Armor", d: "Reduces the wounds your hero takes." },
  s: { s: 3, n: ["Oak Shield", "Iron-Rimmed Shield", "Clan Shield"], fx: [{ db: 4, ar: 5 }, { db: 7, ar: 8 }, { db: 12, ar: 12 }, { db: 15, ar: 16 }], k: "Shield", d: "Covers your army when defending the village." },
  t: { s: 4, n: ["Traveler's Boots", "Buckled Boots", "Wind Boots"], fx: [{ sp: 10 }, { sp: 20 }, { sp: 35 }, { sp: 45 }], k: "Boots", d: "The army led by your hero marches faster." },
  m: { s: 5, n: ["Jade Talisman", "Druid Talisman", "Stone of Life"], fx: [{ rg: 50, pr: 2 }, { rg: 100, pr: 4 }, { rg: 200, pr: 7 }, { rg: 270, pr: 9 }], k: "Talisman", d: "Closes wounds and makes the land fertile." },
  c: { s: 6, n: ["Pack Horse", "War Horse", "Storm"], fx: [{ pw: 40, ad: 20 }, { pw: 90, ad: 35 }, { pw: 200, ad: 50 }, { pw: 280, ad: 60 }], k: "Horse", d: "You return from adventures much sooner." } };
/* takımlar: kimlikteki üçüncü harf (k30 = 3. kalite Kuzgun Kılıcı). x: her parçanın kaliteye göre ek gücü, b: 3, 5 ve 7 parçada açılanlar */
const SET = [
  { n: "Raven", d: "For attacking armies.", x: [{ pw: 12 }, { pw: 25 }, { pw: 45 }, { pw: 70 }], b: [{ ob: 3 }, { pw: 150 }, { ob: 5 }] },
  { n: "Crescent", d: "For production and adventure.", x: [{ ad: 2 }, { ad: 4 }, { ad: 5 }, { ad: 6 }], b: [{ pr: 4 }, { ad: 10 }, { pr: 6 }] },
  { n: "Forest", d: "For villages that hold out.", x: [{ rg: 10 }, { rg: 20 }, { rg: 35 }, { rg: 50 }], b: [{ rg: 100 }, { db: 4 }, { db: 3, pr: 4 }] },
  { n: "Volcano", d: "For those who want raw power.", x: [{ pw: 15 }, { pw: 30 }, { pw: 55 }, { pw: 85 }], b: [{ pw: 150 }, { ob: 4 }, { pw: 250, ob: 3 }] },
  { n: "Glacier", d: "For an unbreakable defense.", x: [{ ar: 1 }, { ar: 2 }, { ar: 3 }, { ar: 4 }], b: [{ db: 3 }, { ar: 10 }, { db: 6 }] },
  { n: "Lion", d: "Both attack and defense.", x: [{ xp: 3 }, { xp: 6 }, { xp: 9 }, { xp: 12 }], b: [{ xp: 15 }, { ob: 2, db: 2 }, { ob: 3, db: 3 }] },
  { n: "Marauder", d: "For close combat.", x: [{ pw: 8, ar: 1 }, { pw: 16, ar: 1 }, { pw: 28, ar: 2 }, { pw: 42, ar: 3 }], b: [{ ar: 8 }, { pw: 180 }, { ob: 2, db: 4 }] },
  { n: "Storm", d: "For quick strikes.", x: [{ sp: 1 }, { sp: 2 }, { sp: 3 }, { sp: 4 }], b: [{ sp: 10 }, { ob: 3 }, { sp: 10, ob: 3 }] },
  { n: "Viper", d: "For those always on an adventure.", x: [{ pw: 10, ad: 1 }, { pw: 20, ad: 1 }, { pw: 35, ad: 2 }, { pw: 55, ad: 3 }], b: [{ ad: 10 }, { ob: 3 }, { pw: 250, ob: 2 }] },
  { n: "Night", d: "For a hero who grows fast.", x: [{ xp: 2, rg: 5 }, { xp: 4, rg: 10 }, { xp: 6, rg: 18 }, { xp: 8, rg: 25 }], b: [{ xp: 10 }, { rg: 100 }, { pr: 4, ob: 3 }] } ], SB = [3, 5, 7];
/* yadigârlar yalnız dünya canavarlarından düşer: her canavarın altı tane, sıra canavar türüyle aynı */
const RL = [
  ["Ember Anvil", { pw: 250, ar: 10 }, "Steel forged on it never cools again."], ["Dragon Claw", { pw: 150, ob: 5 }, "A gauntlet woven from Fafnir's scales."], ["Infernal Helmet", { pw: 450 }, "The embers in its eyes make enemies buckle."], ["Book of the Dragon Eye", { pw: 120, xp: 35 }, "Whoever undoes its chains reads the dragons' secret."], ["Fireheart Lantern", { pw: 150, rg: 200 }, "The heart inside is still beating."], ["Twin Dragon Necklace", { ob: 7 }, "When both heads roar, the army surges."],
  ["Heart of the Earth", { pr: 7 }, "Even stones sprout in the field where it is buried."], ["Root Shield", { db: 8 }, "It takes root again each time it breaks."], ["Orb of Life", { rg: 300, pr: 2 }, "It keeps the seed of the first tree."], ["Wildwood Bow", { pw: 200, db: 5 }, "Its string is the forest's own light."], ["War Horn", { ob: 5, sp: 10 }, "Its call carries across the mountains."], ["Rune Horn", { ob: 3, db: 5 }, "It names the old tribes one by one."],
  ["Ice Blade", { pw: 400, db: 2 }, "Your breath freezes when it leaves the sheath."], ["Ice Crown", { db: 7 }, "Taken from the empty throne of the north."], ["Frost Ring", { ar: 18, db: 3 }, "No sword bites the skin of its wearer."], ["Winged Shield", { ar: 12, db: 5 }, "No soldier beneath it ever stepped back."], ["Winged Chalice", { rg: 250, xp: 15 }, "One sip closes a thousand wounds."], ["Lightning Gauntlet", { pw: 200, sp: 15 }, "A storm sleeps between its fingers."],
  ["Hourglass", { ad: 20, xp: 15 }, "Turn it and the roads grow shorter."], ["Staff of Time", { ad: 15, sp: 15 }, "One of your steps counts as two."], ["Eclipse Staff", { pr: 4, ob: 3 }, "When the sun goes dark, only it shines."], ["Venom Dagger", { pw: 350, ob: 2 }, "Tempered in what dripped from Azazel's sting."], ["Phoenix Feather", { rg: 200, xp: 25 }, "It is renewed each time it burns."], ["Shadow Daggers", { ob: 6 }, "You see one, the other has already struck."],
  ["Sea Trident", { pw: 200, ob: 5 }, "The tide obeys its word."], ["Harpoon of the Deep", { pw: 420 }, "Once it strikes, it never lets go."], ["Scaled Gauntlet", { pw: 200, ar: 12 }, "Armor of the bottomless waters."], ["Eye of the Abyss", { xp: 30, ob: 2 }, "While you look at it, it looks at you."], ["Star Ring", { pr: 6 }, "It reads harvest day from the stars."], ["Celestial Sphere", { pr: 3, db: 4 }, "The map of the sky turns in your palm."] ];
/* iksirler: p can verir (eski kimlik), q1..q9 ötekiler. bf: süreli güç [etki, değer, saat] */
const PO = { p: { n: "Healing Potion", d: "Restores 30 HP to the hero.", e: "Health +30", g: 10, w: 30 },
  q1: { n: "Rune Potion", d: "Old writings suddenly make sense.", e: "Experience +150", g: 25, w: 9, xp: 150 }, q2: { n: "Forest Essence", d: "Closes every wound.", e: "Restores all health", g: 25, w: 9, hp: 100 }, q3: { n: "Ember Potion", d: "The army you lead attacks like fire.", e: "Army attack +6%, 6 hours", g: 30, w: 8, bf: ['ob', 6, 6] }, q4: { n: "Frost Potion", d: "The army in your village stands firm as ice.", e: "Army defense +6%, 6 hours", g: 30, w: 8, bf: ['db', 6, 6] },
  q5: { n: "Potion of Plenty", d: "Brings two hours of production to the hero's village at once.", e: "2 hours of production", g: 30, w: 8, ur: 2 }, q6: { n: "Revival Potion", d: "Raises a fallen hero at no cost.", e: "Revives the hero", g: 40, w: 5, rv: 50 }, q7: { n: "Lightning Potion", d: "The army led by the hero marches like lightning.", e: "Army speed +25%, 6 hours", g: 30, w: 8, bf: ['sp', 25, 6] }, q8: { n: "Wind Potion", d: "Adventure roads grow shorter.", e: "Adventure time −30%, 12 hours", g: 25, w: 8, bf: ['ad', 30, 12] }, q9: { n: "Night Potion", d: "Raises the hero's own power.", e: "Power +300, 6 hours", g: 30, w: 7, bf: ['pw', 300, 6] } };
const PK = Object.keys(PO), KN = 'kbyhastmc', isP = id => id[0] === 'p' || id[0] === 'q', isR = id => id[0] === 'r', slotOf = id => isR(id) ? 7 : IT[id[0]].s, tierOf = id => isP(id) ? 0 : isR(id) ? 4 : +id[1], plus = (a, b) => { const o = { ...a }; for (const k in b || {}) o[k] = (o[k] || 0) + b[k]; return o; };
const FX = { pw: x => `Power +${x}`, ob: x => `Army attack +${x}%`, db: x => `Army defense +${x}%`, xp: x => `Experience +${x}%`, ar: x => `Wounds −${x}%`, sp: x => `Army speed +${x}%`, rg: x => `Healing +${x}%`, pr: x => `Production +${x}%`, ad: x => `Adventure time −${x}%` };
const PT = [["Power", "The hero's own striking power (+40)"], ["Attack", "Attack of the army they lead (+0.5%)"], ["Defense", "Defense of the army at home (+0.5%)"], ["Production", "Production of the home village (+0.5%)"]];
const H = E.hero = { NM, BIO, SLOT, TN, IT, FX, PT, MAX: 40, PMAX: 60 };
Object.assign(H, { SET, SB, RL, PO, PK, KN, isP, isR, slotOf, tierOf });
H.ok = id => typeof id === 'string' && (isP(id) ? !!PO[id] : isR(id) ? /^r\d\d$/.test(id) && +id.slice(1) < RL.length : /^[kbyhastmc][1-4]\d?$/.test(id));
const IC = {}; H.item = id => IC[id] || (IC[id] = isP(id) ? (p => ({ id, n: p.n, t: 1, use: 1, d: p.d, e: p.e, g: p.g, img: id === 'p' ? 'eq0' : 'e' + id }))(PO[id] || PO.p) : isR(id) ? (r => ({ id, k: 'r', t: 4, s: 7, n: r[0], fx: r[1], d: r[2], g: 500, bs: Math.floor(+id.slice(1) / 6), img: 'e' + id }))(RL[+id.slice(1)] || RL[0]) : (x => { const q = +id[1], z = id[2] ? +id[2] : -1; return { id, k: id[0], t: q, s: x.s, set: z, n: z < 0 ? x.n[Math.min(q, 3) - 1] : SET[z].n + ' ' + x.k, fx: z < 0 ? x.fx[q - 1] : plus(x.fx[q - 1], SET[z].x[q - 1]), d: x.d, g: GP[q], img: z < 0 ? 'it' + id[0] : 'e' + id[0] + z }; })(IT[id[0]]));
H.tot = l => 25 * l * (l + 1); H.lv = xp => { let l = 0; while (l < H.MAX && xp >= H.tot(l + 1)) l++; return l; };
H.sum = (h, k) => h.eq.reduce((s, id) => s + (id ? H.item(id).fx[k] || 0 : 0), 0);
H.pts = h => H.lv(h.xp) * 4 + 4 - E.sum(h.p);
/* takım bonusu: kuşanılan parça sayısı arttıkça açılır */
H.KIT = [[3, "Power +50", { pw: 50 }], [5, "Attack and defense +2%", { ob: 2, db: 2 }], [7, "Production +3%", { pr: 3 }]]; H.CAP = 24; H.FG = [0, 30, 120];
H.worn = h => h.eq.slice(0, 7).filter(Boolean).length;
H.sets = h => { const o = {}; h.eq.slice(0, 7).forEach(id => { if (id && id[2]) o[id[2]] = (o[id[2]] || 0) + 1; }); return Object.entries(o).map(([z, n]) => [+z, n]).sort((a, b) => b[1] - a[1]); };
H.buff = (h, t = now()) => Object.entries(h.bf || {}).filter(([, b]) => b[1] > t); const tk = (h, k, t) => { let s = 0; for (const [z, n] of H.sets(h)) SB.forEach((q, i) => { if (n >= q) s += SET[z].b[i][k] || 0; }); const b = (h.bf || {})[k]; return s + (b && b[1] > (t || now()) ? b[0] : 0); }; const kit = (h, k) => { const n = H.worn(h); return H.KIT.reduce((s, q) => s + (n >= q[0] ? q[2][k] || 0 : 0), 0); };
H.better = h => [...Array(8)].map((_, s) => { const id = h.eq[s]; let b = -1, q = id ? tierOf(id) : 0; h.bag.forEach((x, i) => { if (!isP(x) && slotOf(x) === s && tierOf(x) > q) { q = tierOf(x); b = i; } }); return b; });
const al = (h, k, t) => H.sum(h, k) + kit(h, k) + tk(h, k, t) + E.beceri.tal(h, k);
H.fx = (h, t) => { const l = H.lv(h.xp); return { pw: 80 + l * 12 + h.p[0] * 40 + al(h, 'pw', t), ob: h.p[1] * .5 + al(h, 'ob', t), db: h.p[2] * .5 + al(h, 'db', t), pr: h.p[3] * .5 + al(h, 'pr', t), ar: Math.min(70, al(h, 'ar', t)), sp: Math.min(100, al(h, 'sp', t)), xp: al(h, 'xp', t), rg: 6 * (1 + al(h, 'rg', t) / 100), ad: Math.min(80, al(h, 'ad', t)), rh: E.beceri.tal(h, 'rh') }; };
H.hp = (h, t) => h.hp <= 0 ? 0 : Math.min(100, h.hp + Math.max(0, (t || now()) - h.t) / E.H * H.fx(h).rg);
/* savaşa giden özet */
H.snap = (h, t, tr) => { const f = H.fx(h, t); return { g: h.g, n: h.n, lv: H.lv(h.xp), pw: f.pw, ob: f.ob, db: f.db, ar: f.ar, sp: f.sp, hp: Math.round(H.hp(h)), ...(h.sk ? { sk: E.beceri.ozet(h, tr == null ? (G.P[G.uid] || {}).tr || 0 : tr), rh: f.rh } : {}) }; };
H.hurt = (s, loss) => loss >= .995 ? s.hp : Math.min(s.hp, Math.round(loss * 90 * (1 - s.ar / 100)) + (loss > 0 ? 1 : 0));
H.kills = (tr, l) => l.reduce((s, n, i) => s + n * (E.U[tr][i].up || 1), 0);
H.rvCost = h => { const c = 200 + H.lv(h.xp) * 150; return [c, c, c, c, 0]; }; H.rvTime = h => Math.min(60, 5 + H.lv(h.xp) * 2) * 6e4;
/* ---- macera ---- */
const PER = 2 * E.H, AD = [
  ["Sunken Bridge", "You swam against the current to pull a chest from under the water."], ["Wolf Valley", "The pack surrounded you. You set your back to a rock and drove them all off.", [0, 7, 0, 0]], ["Abandoned Tower", "You reached the top floor before the stairs gave way."], ["Boar's Den", "You came face to face with a huge herd rooting through the soil.", [6, 0, 0, 0]], ["Misty Graveyard", "You kept watch until the fog lifted, and at dawn found what you came for."], ["Bear Cave", "The owner of the cave was awake. It was a hard fight.", [0, 2, 3, 0]], ["Rune Stones", "You solved the ancient writing on the stones."], ["Bandit Camp Road", "The wolves blocking the road turned out to be the camp's guards.", [2, 6, 0, 0]], ["Lost Caravan", "You searched every wagon sunk in sand and mud."], ["Giant's Pass", "What you took for a boulder stood up.", [0, 0, 0, 3]]];
H.adv = (h, i, seed) => { const r = k => E.hash(i * 7 + k, (h.born % 99991) + k * 13, seed), hard = i > 1 && i % 3 === 2, a = AD[i < 3 ? [2, 1, 6][i] : Math.floor(r(1) * AD.length)], f = H.fx(h); return { i, n: a[0], tx: a[1], foe: a[2] ? a[2].map(n => n ? Math.max(1, Math.round(n * (hard ? 1.5 : 1))) : 0) : null, hard, ms: (i < 3 ? [60, 120, 180][i] : (4 + r(2) * 8) * (hard ? 90 : 60)) * 1e3 * (1 - f.ad / 100), dmg: Math.max(1, Math.round((hard ? 16 + r(3) * 18 : 5 + r(3) * 9) * (1 - f.ar / 100) * Math.max(.35, 1 - f.pw / (900 + i * 60)))), r }; };
H.advs = h => { const t = Math.floor((now() - h.born) / PER) + 3, o = []; for (let i = Math.max(0, t - 3); i < t; i++) if (!h.ad.includes(i)) o.push(i); return o; };
H.next = h => h.born + (Math.floor((now() - h.born) / PER) + 1) * PER;
/* z: 0-1 arası sayı → iksir (ağırlıklı); x, y: çeşit ve takım */
H.pot = z => { let s = z * E.sum(PK.map(k => PO[k].w)); for (const k of PK) { s -= PO[k].w; if (s < 0) return k; } return 'p'; };
H.gear = (x, y, q) => KN[Math.min(8, Math.floor(x * 9))] + q + (y < 0 ? '' : Math.min(9, Math.floor(y * 10)));
H.relic = (ty, z) => 'r' + String(ty * 6 + Math.min(5, Math.floor(z * 6))).padStart(2, '0');
H.reward = (a, h) => { const r = a.r, out = { xp: Math.round((a.hard ? 45 : 22) + H.lv(h.xp) * 4 + r(4) * 20), it: [], r: [0, 0, 0, 0, 0] }, z = r(5), tier = a.hard ? (r(6) < .45 ? 1 : r(6) < .85 ? 2 : 3) : (r(6) < .72 ? 1 : r(6) < .96 ? 2 : 3); if (a.i === 0) out.it.push(['b1', 'k1', 'y1'][Math.floor(r(7) * 3)] + Math.floor(r(9) * 10)); else if (a.i === 1) { out.it.push('p', 'p'); out.r = [600, 600, 600, 600, 5]; } else if (a.i === 2 || z < .5) out.it.push(H.gear(r(7), r(9), a.i === 2 ? 1 : tier)); else if (z < .7) { const n = Math.round((400 + H.lv(h.xp) * 160 + r(8) * 600) * (a.hard ? 2 : 1)); out.r = [n, n, n, n, 0]; } else if (z < .82) out.r[4] = Math.round((8 + r(8) * 14) * (a.hard ? 2.2 : 1)); else out.it.push(H.pot(r(10)), ...(a.hard ? [H.pot(r(11))] : [])); return out; };
/* ---- durum ---- */
let hb = 0; G.hero = () => (G.P[G.uid] || {}).h || null;
const mv = o => Object.values(G.M).find(m => m.h && m.o === o);
G.heroHome = (o = G.uid) => { const h = (G.P[o] || {}).h; if (!h) return null; const v = G.V[h.home]; return v && v.o === o && v.kind === 'v' ? h.home : Object.keys(G.V).filter(k => G.V[k].o === o && G.V[k].kind === 'v').sort((a, b) => G.V[a].born - G.V[b].born)[0]; };
G.heroSt = () => { const h = G.hero(), t = now(); if (!h) return null; if (h.rv && h.rv > t) return 'rv'; if (h.hp <= 0) return 'dead'; if (h.av) return 'av'; if (hb > t || mv(G.uid)) return 'mv'; return 'home'; };
/* köyü savunan kahraman (herhangi bir oyuncunun) */
G.heroAt = (k, o, t) => { const h = (G.P[o] || {}).h; if (!h || h.hp <= 0 || (h.rv && h.rv > t) || (h.av && h.av.e > t) || G.heroHome(o) !== k || mv(o)) return null; return H.snap(h, t, (G.P[o] || {}).tr || 0); };
G.heroPr = k => { const h = G.hero(); return h && h.hp > 0 && G.heroHome() === k ? H.fx(h).pr : 0; };
const put = h => G.setMe({ h }), cp = () => { const h = JSON.parse(JSON.stringify(G.hero())); while (h.eq.length < 8) h.eq.push(''); for (const k in h.bf || {}) if (h.bf[k][1] <= now()) delete h.bf[k]; return h; }, bad = s => (G.note(s, 'bad'), false);
const settle = h => { h.hp = H.hp(h); h.t = now(); return h; };
const gain = (h, xp) => { const a = H.lv(h.xp); h.xp += Math.round(xp * (1 + H.fx(h).xp / 100)); const b = H.lv(h.xp); if (b > a) { if (h.hp > 0) h.hp = Math.min(100, h.hp + 25); G.note(`${h.n} reached level ${b}!`, 'ok'); } };
G.heroNew = (g, n) => { const t = now(); if (G.hero()) return; n = (n || '').trim().slice(0, 22) || NM[G.P[G.uid].tr][g]; put({ g, n, xp: 0, hp: 100, t, p: [0, 0, 0, 0], eq: ['', '', '', '', '', '', '', ''], bag: ['p'], av: null, ad: [], dn: [], sh: '', rv: 0, home: G.cur, born: t }); };
G.heroPt = (i, n = 1) => { const h = cp(); settle(h); n = Math.min(n, H.pts(h), H.PMAX - h.p[i]); if (n < 1) return; h.p[i] += n; put(h); };
G.heroReset = () => { const h = cp(); if (!E.sum(h.p)) return; if (!G.act(G.cur, v => { if (v.r[4] < 20) return "Not enough gold"; v.r[4] -= 20; })) return; settle(h); h.p = [0, 0, 0, 0]; put(h); };
const drink = (h, i, id) => { const p = PO[id], st = G.heroSt(), t = now(), D = "The hero must be revived first";
  if (!p) return; if (p.rv) { if (st !== 'dead' && st !== 'rv') return bad("Your hero is already standing"); h.rv = 0; h.hp = p.rv; }
  else if (id === 'p' || p.hp) { if (h.hp <= 0) return bad(D); if (h.hp >= 100) return bad("The hero is at full health"); h.hp = Math.min(100, h.hp + (p.hp || 30)); }
  else if (p.xp) { if (h.hp <= 0) return bad(D); gain(h, p.xp); }
  else if (p.ur) { const k = G.heroHome(); if (!k || !G.act(k, v => { const pr = E.rates(v), c = E.caps(v); for (let j = 0; j < 4; j++) v.r[j] = Math.max(v.r[j], Math.min(c[j], v.r[j] + Math.max(0, pr[j]) * p.ur)); })) return bad("Your village is busy right now, try again"); }
  else if (p.bf) { if (h.hp <= 0) return bad(D); const [k, n, s] = p.bf; h.bf = { ...(h.bf || {}), [k]: [n, t + s * 36e5] }; }
  h.bag.splice(i, 1); put(h); return true; };
G.heroEq = i => { const h = cp(), id = h.bag[i]; if (!id) return; settle(h); if (isP(id)) return drink(h, i, id); if (['mv', 'av'].includes(G.heroSt())) return bad("You can equip once the hero returns"); const s = slotOf(id), old = h.eq[s]; h.eq[s] = id; h.bag.splice(i, 1); if (old) h.bag.push(old); put(h); return true; };
G.heroUn = s => { const h = cp(); if (!h.eq[s]) return; if (['mv', 'av'].includes(G.heroSt())) return bad("You can unequip once the hero returns"); settle(h); h.bag.push(h.eq[s]); h.eq[s] = ''; put(h); return true; };
G.heroBest = () => { if (['mv', 'av'].includes(G.heroSt())) return bad("You can equip once the hero returns"); const h = cp(); settle(h); let n = 0; for (let s = 0; s < 8; s++) { const i = H.better(h)[s]; if (i < 0) continue; const old = h.eq[s]; h.eq[s] = h.bag[i]; h.bag.splice(i, 1); if (old) h.bag.push(old); n++; } if (!n) return bad("You are already wearing the best"); put(h); return n; };
/* örs: aynı kalitede iki eşya eritilir, seçilen eşya bir üst kaliteye çıkar */
G.heroForge = (i, w) => { const h = cp(), id = h.bag[i], t = id ? tierOf(id) : 0; w = [...new Set(w)].filter(j => j !== i && h.bag[j] && tierOf(h.bag[j]) === t); if (!t || t > 2 || w.length !== 2) return bad("Choose two items of the same quality to melt"); const g = H.FG[t]; if (!G.act(G.cur, v => { if (v.r[4] < g) return "Not enough gold"; v.r[4] -= g; })) return; h.bag = h.bag.filter((_, j) => j !== i && !w.includes(j)); h.bag.push(id[0] + (t + 1) + (id[2] || '')); put(h); return h.bag.length - 1; };
G.heroSell = i => { const h = cp(), id = h.bag[i]; if (!id) return; const g = H.item(id).g; h.bag.splice(i, 1); put(h); G.act(G.cur, v => { v.r[4] += g; }); G.note('Sold for ' + g + ' gold', 'ok'); };
const day = () => new Date().toLocaleDateString('sv', { timeZone: 'Europe/Istanbul' });
/* tüccar: şifa iksiri, dört eşya, bir özel iksir */
H.shop = h => { const d = day(), n = +d.replace(/-/g, ''), r = k => E.hash(n % 9973, k, h.born % 9973), o = [['p', 15]]; for (let i = 0; i < 4; i++) { const t = r(i + 20) < .7 ? 1 : 2; o.push([H.gear(r(i), r(i + 40), t), t === 1 ? 40 : 140]); } const q = PK[1 + Math.floor(r(60) * 9)]; o.push([q, PO[q].g * 2]); return o.map((x, i) => [...x, i > 0 && h.sh.startsWith(d) && h.sh.slice(10).includes(i)]); };
G.heroBuy = i => { const h = cp(), x = H.shop(h)[i]; if (!x || x[2]) return; if (h.bag.length >= H.CAP) return bad("Your bag is full"); if (!G.act(G.cur, v => { if (v.r[4] < x[1]) return "Not enough gold"; v.r[4] -= x[1]; })) return; const d = day(); if (i) h.sh = (h.sh.startsWith(d) ? h.sh : d) + i; h.bag.push(x[0]); put(h); return true; };
G.heroMove = () => { if (G.heroSt() !== 'home') return bad("The hero is not in your village right now"); const h = cp(); h.home = G.cur; put(h); };
G.heroRevive = () => { const h = cp(), c = H.rvCost(h); if (G.heroSt() !== 'dead') return; if (!G.act(G.cur, v => { if (!E.can(v, c)) return "Not enough resources"; E.pay(v, c); })) return; h.rv = now() + H.rvTime(h); put(h); return true; };
G.heroGo = i => { if (G.heroSt() !== 'home') return bad("The hero is not in your village right now"); const h = cp(); if (H.hp(h) < 15) return bad("The hero is badly wounded, let them rest"); if (!H.advs(h).includes(i)) return; const a = H.adv(h, i, G.W.seed), t = now(); settle(h); h.av = { i, b: t, e: t + a.ms }; h.ad = h.ad.concat(i).slice(-8); put(h); return true; };
G.heroSend = () => { hb = now() + 15e3; };
/* saniyelik iş: savaş olaylarını işle, macerayı bitir, dirilt, üretim bonusunu eşitle */
let sy = 0; G.heroTick = () => {
  const h0 = G.hero(); if (!h0 || !G.ready) return; const t = now(); if (hb && mv(G.uid)) hb = 0; let h = null; const ed = () => h || (h = settle(cp()));
  for (const k of G.mine()) { const q = (G.V[k].hq || []); if (!q.length || G.busy(k)) continue; const ids = q.map(e => e.i); for (const e of q) { if (h0.dn.includes(e.i)) continue; ed(); h.dn = h.dn.concat(e.i).slice(-20); if (e.dead) { h.hp = 0; G.note(`${h.n} fell in battle`, 'bad'); } else h.hp = Math.max(1, h.hp - e.dmg); if (e.xp) gain(h, e.xp); } G.act(k, v => { v.hq = (v.hq || []).filter(e => !ids.includes(e.i)); }); }
  if (h0.rv && h0.rv <= t) { ed(); h.rv = 0; h.hp = 60; G.note(`${h.n} is back on their feet`, 'ok'); }
  if (h0.av && h0.av.e <= t) { ed(); const a = H.adv(h, h.av.i, G.W.seed), w = H.reward(a, h), dead = a.dmg >= h.hp; const hs = H.snap(h); h.av = null; h.hp = Math.max(0, h.hp - a.dmg); if (!dead) { gain(h, w.xp); w.it.forEach(x => { if (h.bag.length < 30) h.bag.push(x); }); if (E.sum(w.r)) G.act(G.heroHome(), v => { w.r.forEach((x, i) => { v.r[i] = Math.max(v.r[i], Math.min(E.caps(v)[i], v.r[i] + x)); }); }); }
    const z = E.zero(), foe = a.foe && a.foe.concat([0, 0, 0, 0, 0]); S().set('reports/' + t.toString(36) + 'av', { to: G.uid, t, k: 'adv', a: G.uid, an: h.n, dn: "Wild beasts", vn: a.n, tx: a.tx, dmg: a.dmg, dead, w: dead ? null : w, ...(foe ? { R: { k: 'adv', win: !dead, a: { tr: G.P[G.uid].tr, u: z, l: z, h: { ...hs, dmg: a.dmg, dead, xp: w.xp } }, d: { tr: 3, u: foe, l: dead ? z : foe }, s: [], ev: [], left: z, p: [1, 1] } } : {}) }).catch(() => {}); }
  if (h) put(h);
  if (t - sy > 4000) { sy = t; for (const k of G.mine()) if (!G.busy(k) && Math.abs((G.V[k].hb || 0) - G.heroPr(k)) > .01) { G.act(k, () => {}); break; } }
};
setInterval(() => { if (G.rm) return; try { G.heroTick(); } catch (e) { console.warn('hero', e); } }, 1000);
})();
