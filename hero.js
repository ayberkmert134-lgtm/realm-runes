/* Realm & Runes — kahraman: seviye, yetenek, eşya, macera (kurallar + kayıt) */
(function () {
const E = window.E, G = window.G, now = () => Date.now(), cl = (x, a, b) => Math.max(a, Math.min(b, x)), S = () => G.S;
const NM = [['Eirik Demirpençe', 'Sigrid Kuzgunkızı'], ['Malik Kumyürüyen', 'Soraya Şahinli'], ['Cernan Meşeyürek', 'Rhiannon Yabansesi']], BIO = [['Rünlü baltası omzunda, savaşı en önde karşılar.', 'Kuzgun kalkanının ardından tek hamlede vurur.'], ['İki palasıyla çölün en hızlı kılıcı.', 'Şahini görür, yayı bitirir.'], ['Hayat ağacını taşıyan kalkanı hiç eğilmedi.', 'Ormanın sesini zümrüt asasıyla konuşturur.']];
const SLOT = [['w', 'Silah'], ['h', 'Miğfer'], ['a', 'Zırh'], ['s', 'Kalkan'], ['t', 'Çizme'], ['m', 'Tılsım'], ['c', 'At']];
const TN = ['', 'Sade', 'Usta işi', 'Efsanevi'], GP = [0, 12, 45, 160];
/* eşya: ad(1..3), yuva, etkiler(1..3) — pw güç, ob ordu saldırısı, db ordu savunması, xp, ar yara azaltma, sp ordu hızı, rg iyileşme, pr üretim, ad macera süresi */
const IT = {
  k: { s: 0, n: ['Demir Kılıç', 'Rünlü Kılıç', 'Kuzgun Dişi'], fx: [{ pw: 60, ob: 2 }, { pw: 150, ob: 4 }, { pw: 350, ob: 7 }], d: 'Dengeli bir kılıç. Orduya güven verir.' },
  b: { s: 0, n: ['Oduncu Baltası', 'Savaş Baltası', 'Dağyaran'], fx: [{ pw: 95 }, { pw: 220 }, { pw: 500 }], d: 'Ham güç. Kahramanın kendi vuruşunu artırır.' },
  y: { s: 0, n: ['Av Yayı', 'Boynuz Yay', 'Şahin Gözü'], fx: [{ pw: 45, db: 3 }, { pw: 110, db: 6 }, { pw: 250, db: 10 }], d: 'Surların ardında en iyi dost.' },
  h: { s: 1, n: ['Demir Miğfer', 'Altın Kaşlı Miğfer', 'Bilge Miğferi'], fx: [{ xp: 10 }, { xp: 20 }, { xp: 35 }], d: 'Her savaştan daha çok ders çıkarırsın.' },
  a: { s: 2, n: ['Deri Kayışlı Zırh', 'Levha Zırh', 'Ejder Pulu'], fx: [{ ar: 15 }, { ar: 25 }, { ar: 40 }], d: 'Kahramanın aldığı yarayı azaltır.' },
  s: { s: 3, n: ['Meşe Kalkan', 'Demir Çemberli Kalkan', 'Klan Kalkanı'], fx: [{ db: 4, ar: 5 }, { db: 7, ar: 8 }, { db: 12, ar: 12 }], d: 'Köyü savunurken orduna siper olur.' },
  t: { s: 4, n: ['Yol Çizmesi', 'Tokalı Çizme', 'Rüzgâr Çizmesi'], fx: [{ sp: 10 }, { sp: 20 }, { sp: 35 }], d: 'Kahramanın götürdüğü ordu daha hızlı yürür.' },
  m: { s: 5, n: ['Yeşim Tılsım', 'Druid Tılsımı', 'Hayat Taşı'], fx: [{ rg: 50, pr: 2 }, { rg: 100, pr: 4 }, { rg: 200, pr: 7 }], d: 'Yaraları kapatır, toprağı bereketlendirir.' },
  c: { s: 6, n: ['Yük Atı', 'Savaş Atı', 'Fırtına'], fx: [{ pw: 40, ad: 20 }, { pw: 90, ad: 35 }, { pw: 200, ad: 50 }], d: 'Maceralardan çok daha çabuk dönersin.' } };
const FX = { pw: x => `Güç +${x}`, ob: x => `Ordu saldırısı +%${x}`, db: x => `Ordu savunması +%${x}`, xp: x => `Deneyim +%${x}`, ar: x => `Yara −%${x}`, sp: x => `Ordu hızı +%${x}`, rg: x => `İyileşme +%${x}`, pr: x => `Üretim +%${x}`, ad: x => `Macera süresi −%${x}` };
const PT = [['Güç', 'Kahramanın kendi vuruş gücü (+40)'], ['Saldırı', 'Götürdüğü ordunun saldırısı (+%0,5)'], ['Savunma', 'Köyündeki ordunun savunması (+%0,5)'], ['Üretim', 'Yaşadığı köyün üretimi (+%0,5)']];
const H = E.hero = { NM, BIO, SLOT, TN, IT, FX, PT, MAX: 40, PMAX: 60 };
H.item = id => { const x = IT[id[0]], t = +id[1]; return id === 'p' ? { id, n: 'Şifa İksiri', t: 1, use: 1, d: 'Kahramanın 30 canını geri verir.', g: 10 } : { id, k: id[0], t, n: x.n[t - 1], s: x.s, fx: x.fx[t - 1], d: x.d, g: GP[t], img: 'it' + id[0] }; };
H.tot = l => 25 * l * (l + 1); H.lv = xp => { let l = 0; while (l < H.MAX && xp >= H.tot(l + 1)) l++; return l; };
H.sum = (h, k) => h.eq.reduce((s, id) => s + (id ? IT[id[0]].fx[+id[1] - 1][k] || 0 : 0), 0);
H.pts = h => H.lv(h.xp) * 4 + 4 - E.sum(h.p);
/* takım bonusu: kuşanılan parça sayısı arttıkça açılır */
H.KIT = [[3, 'Güç +50', { pw: 50 }], [5, 'Saldırı ve savunma +%2', { ob: 2, db: 2 }], [7, 'Üretim +%3', { pr: 3 }]]; H.CAP = 24; H.FG = [0, 30, 120];
H.worn = h => h.eq.filter(Boolean).length; const kit = (h, k) => { const n = H.worn(h); return H.KIT.reduce((s, q) => s + (n >= q[0] ? q[2][k] || 0 : 0), 0); };
H.better = h => h.eq.map((id, s) => { let b = -1, t = id ? +id[1] : 0; h.bag.forEach((x, i) => { if (x !== 'p' && IT[x[0]].s === s && +x[1] > t) { t = +x[1]; b = i; } }); return b; });
H.fx = h => { const l = H.lv(h.xp); return { pw: 80 + l * 12 + h.p[0] * 40 + H.sum(h, 'pw') + kit(h, 'pw'), ob: h.p[1] * .5 + H.sum(h, 'ob') + kit(h, 'ob'), db: h.p[2] * .5 + H.sum(h, 'db') + kit(h, 'db'), pr: h.p[3] * .5 + H.sum(h, 'pr') + kit(h, 'pr'), ar: Math.min(70, H.sum(h, 'ar')), sp: H.sum(h, 'sp'), xp: H.sum(h, 'xp'), rg: 6 * (1 + H.sum(h, 'rg') / 100), ad: H.sum(h, 'ad') }; };
H.hp = (h, t) => h.hp <= 0 ? 0 : Math.min(100, h.hp + Math.max(0, (t || now()) - h.t) / E.H * H.fx(h).rg);
/* savaşa giden özet */
H.snap = h => { const f = H.fx(h); return { g: h.g, n: h.n, lv: H.lv(h.xp), pw: f.pw, ob: f.ob, db: f.db, ar: f.ar, sp: f.sp, hp: Math.round(H.hp(h)) }; };
H.hurt = (s, loss) => loss >= .995 ? s.hp : Math.min(s.hp, Math.round(loss * 90 * (1 - s.ar / 100)) + (loss > 0 ? 1 : 0));
H.kills = (tr, l) => l.reduce((s, n, i) => s + n * (E.U[tr][i].up || 1), 0);
H.rvCost = h => { const c = 200 + H.lv(h.xp) * 150; return [c, c, c, c, 0]; }; H.rvTime = h => Math.min(60, 5 + H.lv(h.xp) * 2) * 6e4;
/* ---- macera ---- */
const PER = 2 * E.H, AD = [
  ['Batık Köprü', 'Suyun altındaki sandığı çıkarmak için akıntıya karşı yüzdün.'], ['Kurt Vadisi', 'Sürü etrafını sardı. Sırtını kayaya verip hepsini geri püskürttün.', [0, 7, 0, 0]], ['Terk Edilmiş Kule', 'Merdivenler çökmeden en üst kata çıktın.'], ['Yaban Domuzu İni', 'Toprağı eşeleyen iri bir sürüyle burun buruna geldin.', [6, 0, 0, 0]], ['Sisli Mezarlık', 'Sis dağılana kadar nöbet tuttun, sabah olunca aradığını buldun.'], ['Ayı Mağarası', 'Mağaranın sahibi uyanıktı. Zor bir dövüş oldu.', [0, 2, 3, 0]], ['Rün Taşları', 'Taşların üzerindeki eski yazıyı çözdün.'], ['Haydut Kampı Yolu', 'Yol kesen kurtlar kampın bekçisiymiş.', [2, 6, 0, 0]], ['Kayıp Kervan', 'Kum ve çamura batmış arabaları tek tek aradın.'], ['Dev Geçidi', 'Kaya sandığın şey ayağa kalktı.', [0, 0, 0, 3]]];
H.adv = (h, i, seed) => { const r = k => E.hash(i * 7 + k, (h.born % 99991) + k * 13, seed), hard = i > 1 && i % 3 === 2, a = AD[i < 3 ? [2, 1, 6][i] : Math.floor(r(1) * AD.length)], f = H.fx(h); return { i, n: a[0], tx: a[1], foe: a[2] ? a[2].map(n => n ? Math.max(1, Math.round(n * (hard ? 1.5 : 1))) : 0) : null, hard, ms: (i < 3 ? [60, 120, 180][i] : (4 + r(2) * 8) * (hard ? 90 : 60)) * 1e3 * (1 - f.ad / 100), dmg: Math.max(1, Math.round((hard ? 16 + r(3) * 18 : 5 + r(3) * 9) * (1 - f.ar / 100) * Math.max(.35, 1 - f.pw / (900 + i * 60)))), r }; };
H.advs = h => { const t = Math.floor((now() - h.born) / PER) + 3, o = []; for (let i = Math.max(0, t - 3); i < t; i++) if (!h.ad.includes(i)) o.push(i); return o; };
H.next = h => h.born + (Math.floor((now() - h.born) / PER) + 1) * PER;
H.reward = (a, h) => { const r = a.r, out = { xp: Math.round((a.hard ? 45 : 22) + H.lv(h.xp) * 4 + r(4) * 20), it: [], r: [0, 0, 0, 0, 0] }, z = r(5), tier = a.hard ? (r(6) < .45 ? 1 : r(6) < .85 ? 2 : 3) : (r(6) < .72 ? 1 : r(6) < .96 ? 2 : 3), K = 'kbyhastmc'; if (a.i === 0) out.it.push(['b1', 'k1', 'y1'][Math.floor(r(7) * 3)]); else if (a.i === 1) { out.it.push('p', 'p'); out.r = [600, 600, 600, 600, 5]; } else if (a.i === 2 || z < .45) out.it.push(K[Math.floor(r(7) * 9)] + (a.i === 2 ? 1 : tier)); else if (z < .68) { const n = Math.round((400 + H.lv(h.xp) * 160 + r(8) * 600) * (a.hard ? 2 : 1)); out.r = [n, n, n, n, 0]; } else if (z < .84) out.r[4] = Math.round((8 + r(8) * 14) * (a.hard ? 2.2 : 1)); else out.it.push('p', ...(a.hard ? ['p'] : [])); return out; };
/* ---- durum ---- */
let hb = 0; G.hero = () => (G.P[G.uid] || {}).h || null;
const mv = o => Object.values(G.M).find(m => m.h && m.o === o);
G.heroHome = (o = G.uid) => { const h = (G.P[o] || {}).h; if (!h) return null; const v = G.V[h.home]; return v && v.o === o && v.kind === 'v' ? h.home : Object.keys(G.V).filter(k => G.V[k].o === o && G.V[k].kind === 'v').sort((a, b) => G.V[a].born - G.V[b].born)[0]; };
G.heroSt = () => { const h = G.hero(), t = now(); if (!h) return null; if (h.rv && h.rv > t) return 'rv'; if (h.hp <= 0) return 'dead'; if (h.av) return 'av'; if (hb > t || mv(G.uid)) return 'mv'; return 'home'; };
/* köyü savunan kahraman (herhangi bir oyuncunun) */
G.heroAt = (k, o, t) => { const h = (G.P[o] || {}).h; if (!h || h.hp <= 0 || (h.rv && h.rv > t) || (h.av && h.av.e > t) || G.heroHome(o) !== k || mv(o)) return null; return H.snap(h); };
G.heroPr = k => { const h = G.hero(); return h && h.hp > 0 && G.heroHome() === k ? H.fx(h).pr : 0; };
const put = h => G.setMe({ h }), cp = () => JSON.parse(JSON.stringify(G.hero())), bad = s => (G.note(s, 'bad'), false);
const settle = h => { h.hp = H.hp(h); h.t = now(); return h; };
const gain = (h, xp) => { const a = H.lv(h.xp); h.xp += Math.round(xp * (1 + H.fx(h).xp / 100)); const b = H.lv(h.xp); if (b > a) { if (h.hp > 0) h.hp = Math.min(100, h.hp + 25); G.note(`${h.n} ${b}. seviyeye çıktı!`, 'ok'); } };
G.heroNew = (g, n) => { const t = now(); if (G.hero()) return; n = (n || '').trim().slice(0, 22) || NM[G.P[G.uid].tr][g]; put({ g, n, xp: 0, hp: 100, t, p: [0, 0, 0, 0], eq: ['', '', '', '', '', '', ''], bag: ['p'], av: null, ad: [], dn: [], sh: '', rv: 0, home: G.cur, born: t }); };
G.heroPt = (i, n = 1) => { const h = cp(); settle(h); n = Math.min(n, H.pts(h), H.PMAX - h.p[i]); if (n < 1) return; h.p[i] += n; put(h); };
G.heroReset = () => { const h = cp(); if (!E.sum(h.p)) return; if (!G.act(G.cur, v => { if (v.r[4] < 20) return 'Altın yetmiyor'; v.r[4] -= 20; })) return; settle(h); h.p = [0, 0, 0, 0]; put(h); };
G.heroEq = i => { const h = cp(), id = h.bag[i]; if (!id) return; settle(h); if (id === 'p') { if (h.hp <= 0) return bad('Kahraman önce dirilmeli'); if (h.hp >= 100) return bad('Kahramanın canı dolu'); h.hp = Math.min(100, h.hp + 30); h.bag.splice(i, 1); put(h); return true; } if (['mv', 'av'].includes(G.heroSt())) return bad('Kahraman dönünce kuşanabilirsin'); const s = IT[id[0]].s, old = h.eq[s]; h.eq[s] = id; h.bag.splice(i, 1); if (old) h.bag.push(old); put(h); return true; };
G.heroUn = s => { const h = cp(); if (!h.eq[s]) return; if (['mv', 'av'].includes(G.heroSt())) return bad('Kahraman dönünce çıkarabilirsin'); settle(h); h.bag.push(h.eq[s]); h.eq[s] = ''; put(h); return true; };
G.heroBest = () => { if (['mv', 'av'].includes(G.heroSt())) return bad('Kahraman dönünce kuşanabilirsin'); const h = cp(); settle(h); let n = 0; for (let s = 0; s < 7; s++) { const i = H.better(h)[s]; if (i < 0) continue; const old = h.eq[s]; h.eq[s] = h.bag[i]; h.bag.splice(i, 1); if (old) h.bag.push(old); n++; } if (!n) return bad('Zaten en iyileri üzerinde'); put(h); return n; };
/* örs: aynı kalitede iki eşya eritilir, seçilen eşya bir üst kaliteye çıkar */
G.heroForge = (i, w) => { const h = cp(), id = h.bag[i], t = id && id !== 'p' ? +id[1] : 0; w = [...new Set(w)].filter(j => j !== i && h.bag[j] && h.bag[j] !== 'p' && +h.bag[j][1] === t); if (!t || t > 2 || w.length !== 2) return bad('Eritmek için aynı kalitede iki eşya seç'); const g = H.FG[t]; if (!G.act(G.cur, v => { if (v.r[4] < g) return 'Altın yetmiyor'; v.r[4] -= g; })) return; h.bag = h.bag.filter((_, j) => j !== i && !w.includes(j)); h.bag.push(id[0] + (t + 1)); put(h); return h.bag.length - 1; };
G.heroSell = i => { const h = cp(), id = h.bag[i]; if (!id) return; const g = H.item(id).g; h.bag.splice(i, 1); put(h); G.act(G.cur, v => { v.r[4] += g; }); G.note(g + ' altına satıldı', 'ok'); };
const day = () => new Date().toLocaleDateString('sv', { timeZone: 'Europe/Istanbul' });
H.shop = h => { const d = day(), n = +d.replace(/-/g, ''), r = k => E.hash(n % 9973, k, h.born % 9973), K = 'kbyhastmc', o = [['p', 15]]; for (let i = 0; i < 3; i++) { const t = r(i + 20) < .7 ? 1 : 2; o.push([K[Math.floor(r(i) * 9)] + t, t === 1 ? 40 : 140]); } return o.map((x, i) => [...x, i > 0 && h.sh.startsWith(d) && h.sh.slice(10).includes(i)]); };
G.heroBuy = i => { const h = cp(), x = H.shop(h)[i]; if (!x || x[2]) return; if (h.bag.length >= H.CAP) return bad('Çanta dolu'); if (!G.act(G.cur, v => { if (v.r[4] < x[1]) return 'Altın yetmiyor'; v.r[4] -= x[1]; })) return; const d = day(); if (i) h.sh = (h.sh.startsWith(d) ? h.sh : d) + i; h.bag.push(x[0]); put(h); return true; };
G.heroMove = () => { if (G.heroSt() !== 'home') return bad('Kahraman şu an köyünde değil'); const h = cp(); h.home = G.cur; put(h); };
G.heroRevive = () => { const h = cp(), c = H.rvCost(h); if (G.heroSt() !== 'dead') return; if (!G.act(G.cur, v => { if (!E.can(v, c)) return 'Hammadde yetmiyor'; E.pay(v, c); })) return; h.rv = now() + H.rvTime(h); put(h); return true; };
G.heroGo = i => { if (G.heroSt() !== 'home') return bad('Kahraman şu an köyünde değil'); const h = cp(); if (H.hp(h) < 15) return bad('Kahraman çok yaralı, biraz dinlensin'); if (!H.advs(h).includes(i)) return; const a = H.adv(h, i, G.W.seed), t = now(); settle(h); h.av = { i, b: t, e: t + a.ms }; h.ad = h.ad.concat(i).slice(-8); put(h); return true; };
G.heroSend = () => { hb = now() + 15e3; };
/* saniyelik iş: savaş olaylarını işle, macerayı bitir, dirilt, üretim bonusunu eşitle */
let sy = 0; G.heroTick = () => {
  const h0 = G.hero(); if (!h0 || !G.ready) return; const t = now(); if (hb && mv(G.uid)) hb = 0; let h = null; const ed = () => h || (h = settle(cp()));
  for (const k of G.mine()) { const q = (G.V[k].hq || []); if (!q.length || G.busy(k)) continue; const ids = q.map(e => e.i); for (const e of q) { if (h0.dn.includes(e.i)) continue; ed(); h.dn = h.dn.concat(e.i).slice(-20); if (e.dead) { h.hp = 0; G.note(`${h.n} savaşta düştü`, 'bad'); } else h.hp = Math.max(1, h.hp - e.dmg); if (e.xp) gain(h, e.xp); } G.act(k, v => { v.hq = (v.hq || []).filter(e => !ids.includes(e.i)); }); }
  if (h0.rv && h0.rv <= t) { ed(); h.rv = 0; h.hp = 60; G.note(`${h.n} yeniden ayakta`, 'ok'); }
  if (h0.av && h0.av.e <= t) { ed(); const a = H.adv(h, h.av.i, G.W.seed), w = H.reward(a, h), dead = a.dmg >= h.hp; const hs = H.snap(h); h.av = null; h.hp = Math.max(0, h.hp - a.dmg); if (!dead) { gain(h, w.xp); w.it.forEach(x => { if (h.bag.length < 30) h.bag.push(x); }); if (E.sum(w.r)) G.act(G.heroHome(), v => { w.r.forEach((x, i) => { v.r[i] = Math.max(v.r[i], Math.min(E.caps(v)[i], v.r[i] + x)); }); }); }
    const z = E.zero(), foe = a.foe && a.foe.concat([0, 0, 0, 0, 0]); S().set('reports/' + t.toString(36) + 'av', { to: G.uid, t, k: 'adv', a: G.uid, an: h.n, dn: 'Vahşiler', vn: a.n, tx: a.tx, dmg: a.dmg, dead, w: dead ? null : w, ...(foe ? { R: { k: 'adv', win: !dead, a: { tr: G.P[G.uid].tr, u: z, l: z, h: { ...hs, dmg: a.dmg, dead, xp: w.xp } }, d: { tr: 3, u: foe, l: dead ? z : foe }, s: [], ev: [], left: z, p: [1, 1] } } : {}) }).catch(() => {}); }
  if (h) put(h);
  if (t - sy > 4000) { sy = t; for (const k of G.mine()) if (!G.busy(k) && Math.abs((G.V[k].hb || 0) - G.heroPr(k)) > .01) { G.act(k, () => {}); break; } }
};
setInterval(() => { if (G.rm) return; try { G.heroTick(); } catch (e) { console.warn('hero', e); } }, 1000);
})();
