/* Realm & Runes — kahraman becerileri ve yetenek ağacı (kurallar + kayıt)
   h.sk = { u: öz güç seviyesi, l: [8 beceri seviyesi], e: [kuşanılan iki beceri] }, h.tl = 15 yetenek seviyesi. Her kahraman seviyesi 1 beceri puanı verir. */
(function () {
const E = window.E, G = window.G, H = E.hero, bad = s => (G.note(s, 'bad'), false);
/* etki anahtarları: vur tek darbe gücü, co ordu saldırısı %, ka ordu savunması %, ze düşman gücü −%, si asker kaybı −%, ku kuşatma %, ga taşıma % */
const OZ = [[
  { n: "Rune Storm", d: "The runes on his axe erupt and lightning strikes the enemy lines.", i: 'er17', fx: l => ({ vur: 220 * l, co: 2 * l }), ef: 'simsek' }, { n: "Raven Dive", d: "Hundreds of ravens blind the enemy.", i: 'er27', fx: l => ({ ze: 2 * l + 1, vur: 110 * l }), ef: 'golge' }], [
  { n: "Sand Cyclone", d: "He spins with his scimitars and raises the desert.", i: 'er18', fx: l => ({ ze: 2 * l, co: 1.5 * l + 1 }), ef: 'kum' }, { n: "Thousand Arrows", d: "For a moment the sky goes dark with arrows.", i: 'er09', fx: l => ({ vur: 300 * l }), ef: 'ok' }], [
  { n: "Living Wall", d: "Roots burst from the ground and shield the army.", i: 'er07', fx: l => ({ ka: 3 * l, si: 2 * l }), ef: 'kok' }, { n: "Breath of the Forest", d: "Emerald light puts the wounded back on their feet.", i: 'er08', fx: l => ({ si: 4 * l, co: l }), ef: 'sifa' }]];
const SK = [
  { n: "Shieldbreaker", d: "Scatters the enemy front line.", i: 'er01', v: 1, fx: l => ({ ze: 1.5 * l + 1 }), ef: 'darbe' },
  { n: "War Cry", d: "The army roars as one and hits harder.", i: 'er10', v: 1, fx: l => ({ co: 2 * l + 1 }), ef: 'nara' },
  { n: "Iron Wall", d: "Ranks lock together when defending your village.", i: 'er15', v: 3, fx: l => ({ ka: 2.5 * l + 1 }), ef: 'kok' },
  { n: "Healing Circle", d: "Some of the wounded survive the battle.", i: 'er16', v: 5, fx: l => ({ si: 3 * l }), ef: 'sifa' },
  { n: "Ember Strike", d: "The hero's weapon bursts into flame.", i: 'er00', v: 7, fx: l => ({ vur: 160 * l + 60 }), ef: 'alev' },
  { n: "Siege Master", d: "Rams and catapults hit exactly where they should.", i: 'er11', v: 9, fx: l => ({ ku: 10 * l }), ef: 'darbe' },
  { n: "Eye for Loot", d: "Troops carry more.", i: 'er20', v: 12, fx: l => ({ ga: 6 * l }), ef: 'nara' },
  { n: "Ice Chains", d: "The enemy is frozen in place.", i: 'er13', v: 15, fx: l => ({ ze: 2 * l + 1, ka: l }), ef: 'buz' } ];
/* ağaç: üç dal, beşer yetenek. p önceki, k etki, x seviye başına */
const TL = [
  ["Assault", 'er05', [["Keen Eye", { ob: 1 }], ["Heavy Hand", { pw: 60 }, 0], ["Fury", { rh: 6 }, 0], ["Road Lion", { sp: 4 }, 1], ["Warlord", { ob: 2, pw: 80 }, [2, 3]]]],
  ["Bulwark", 'er14', [["Firm Stance", { db: 1 }], ["Thick Skin", { ar: 3 }, 0], ["Second Wind", { rg: 30 }, 0], ["Cold Blood", { rh: 6 }, 1], ["Castle Guard", { db: 2, ar: 3 }, [2, 3]]]],
  ["Plenty", 'er06', [["Friend of the Fields", { pr: 1 }], ["Curious", { xp: 5 }, 0], ["Pathfinder", { ks: 10 }, 0], ["Gatherer", { tk: 6 }, 1], ["Hand of Plenty", { pr: 2, tk: 8 }, [2, 3]]]] ];
const B = E.beceri = { OZ, SK, TL, MX: 5, TM: 3, PAR: 2 };
B.sk = h => ({ u: 0, l: [0, 0, 0, 0, 0, 0, 0, 0], e: [], ...(h.sk || {}) }); B.tl = h => h.tl && h.tl.length === 15 ? h.tl : Array(15).fill(0); B.oz = (h, tr) => OZ[tr % 3][h.g ? 1 : 0];
B.top = h => { const s = B.sk(h); return s.u + E.sum(s.l) + E.sum(B.tl(h)); }; B.puan = h => Math.max(0, H.lv(h.xp) - B.top(h));
B.tal = (h, k) => { const t = B.tl(h); let s = 0; for (let i = 0; i < 15; i++) if (t[i]) s += (TL[i / 5 | 0][2][i % 5][1][k] || 0) * t[i]; return s; };
B.ack = (h, i) => { const t = B.tl(h), q = TL[i / 5 | 0][2][i % 5][2], b = (i / 5 | 0) * 5; return q == null || [].concat(q).every(p => t[b + p] >= B.PAR); };
/* savaşta götürülen beceriler: [ad anahtarı, seviye], öz güç sona kalır */
B.ozet = (h, tr) => { const s = B.sk(h), L = s.e.filter(i => s.l[i] > 0).slice(0, 2).map(i => [i, s.l[i]]); if (s.u) L.push(['u' + tr % 3 + (h.g ? 1 : 0), s.u]); return L; };
B.al = id => typeof id === 'string' ? OZ[+id[1]][+id[2]] : SK[id];
/* öfke: savaş ne kadar çekişmeliyse o kadar dolar. x: 0 kolay, 1 başa baş. Dolan her kademe sıradaki beceriyi patlatır */
B.patla = (hs, x) => { if (!hs || !hs.sk || !hs.sk.length) return []; const o = 34 + x * 70 + (hs.rh || 0); return hs.sk.slice(0, o >= 90 ? 3 : o >= 55 ? 2 : 1); };
B.top2 = L => L.reduce((o, [i, l]) => { const f = B.al(i).fx(l); for (const k in f) o[k] = (o[k] || 0) + f[k]; return o; }, {});
/* ---- komutlar ---- */
const cp = () => JSON.parse(JSON.stringify(G.hero())), koy = h => (G.setMe({ h }), true), yol = () => ['mv', 'av'].includes(G.heroSt());
G.bc = {
  art(i) { const h = G.hero() && cp(); if (!h) return false; const s = B.sk(h); if (B.puan(h) < 1) return bad("You have no skill points"); if (i === 8) { if (s.u >= B.MX) return false; s.u++; } else { if (H.lv(h.xp) < SK[i].v) return bad("Your hero's level is too low"); if (s.l[i] >= B.MX) return false; s.l = s.l.slice(); s.l[i]++; if (!s.e.includes(i) && s.e.length < 2) s.e = s.e.concat(i); } h.sk = s; return koy(h); },
  tak(i) { const h = G.hero() && cp(); if (!h) return false; if (yol()) return bad("You can change this when your hero returns"); const s = B.sk(h); if (!s.l[i]) return bad("Learn this skill first"); s.e = s.e.includes(i) ? s.e.filter(j => j !== i) : s.e.concat(i).slice(-2); h.sk = s; return koy(h); },
  agac(i) { const h = G.hero() && cp(); if (!h) return false; if (B.puan(h) < 1) return bad("You have no skill points"); const t = B.tl(h).slice(); if (t[i] >= B.TM) return false; if (!B.ack(h, i)) return bad("Raise the previous talent to level 2 first"); h.hp = H.hp(h); h.t = Date.now(); t[i]++; h.tl = t; return koy(h); },
  sil() { const h = G.hero() && cp(); if (!h || !B.top(h)) return false; if (yol()) return bad("You can change this when your hero returns"); if (!G.act(G.cur, v => { if (v.r[4] < 50) return "Not enough gold"; v.r[4] -= 50; })) return false; h.hp = H.hp(h); h.t = Date.now(); h.sk = { u: 0, l: Array(8).fill(0), e: [] }; h.tl = Array(15).fill(0); return koy(h); }
};
})();
