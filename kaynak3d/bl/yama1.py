import re
g=open('geo.js').read()
def r(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:90]); return s.replace(a,b)
g=r(g,"cam = q.ly === 'cam', M = cam ? 0 : K[q.ly], c = cam ? col('#54381f') : tn && tn[q.ly] || own(q.ly)","oz = OZ[q.ly], cam = q.ly === 'cam', c0 = tn && tn[q.ly], M = oz ? 0 : c0 && c0.m != null && !KATI.has(q.ly) ? c0.m : K[q.ly], c = oz ? c0 || col(oz[0]) : c0 || own(q.ly)")
g=r(g,"this.a.push(cam ? 1 : 0, 0, kd)","this.a.push(oz ? oz[1] : 0, 0, kd)")
g=r(g,"export const KIT = {};","/* özel boyalar: [renk, ışıma] */ const OZ = { cam: ['#54381f', 1], run: ['#3fae52', 1.5], isik: ['#e8a53a', 1.4], kor: ['#ff6212', 1.6], kesik: ['#d9ae74', 0], halkaa: ['#a5794a', 0], kirmizi: ['#b4342b', 0], beyaz: ['#f0e0bb', 0], boya: ['#8a5a3c', 0] }, KATI = new Set(['kkiremit', 'kmoloz', 'ksiva', 'ktugla', 'kpervaz', 'kahsap']);\nexport const KIT = {};")
open('geo.js','w').write(g)
y=open('yapi.js').read()
def ek(ad,sart,govde):
    global y
    m=re.search(r"\n  "+ad+r"\([^)]*\) \{",y); 
    if not m: m=re.search(r"\n  "+ad+r"\((?:[^()]|\([^)]*\))*\) \{",y)
    assert m,ad; i=m.end(); y=y[:i]+" if ("+sart+") { "+govde+" }"+y[i:]
B="const b2 = (h, m, f = 1) => { const c = [...col(h)].map(v => v * f); c.m = m == null ? col(h).m : K[m]; return c; };\n/* ---- küçük parçalar ---- */"
y=r(y,"/* ---- küçük parçalar ---- */",B)
ek('win',"N === 1 && KIT.sPen","return g.kit('sPen', x, y + .02, z, ry, [w * .98, h * 1.02, .85], { siva: b2(S.wall, 'siva', 1.12) });")
ek('door',"N === 1 && KIT.sKapi","const s = w / 1.2; return g.kit('sKapi', x, y, z - .06, ry, [s * .92, h * 1.05 / 2.1, .62], { siva: b2(S.wall, 'siva', 1.1), ahsap: b2('#6b4426', 'ahsap') });")
ek('barrel',"KIT.fici","return g.kit('fici', x, y, z, g.r() * 6, s, { ahsap: b2('#8a5a30', 'ahsap') });")
ek('crate',"KIT.kasa","return g.kit('kasa', x, y, z, ry, s, { ahsap: b2(c, 'ahsap'), duz: b2('#3a2413') });")
ek('sack',"KIT.cuval","return g.kit('cuval', x, y, z, g.r() * 6, s * 1.45, { kumas: b2(c, 'kumas', 1.05), ahsap: b2('#6d4c2a') });")
ek('logs',"KIT.tomruk","g.push(x, 0, z, ry); let y = r, m = n, i = 0; while (m > 0) { for (let q = 0; q < m; q++) { const X = (q - (m - 1) / 2) * r * 2.02, dz = (g.r() - .5) * .25; g.push(X, y, dz, 0, 1, 0, g.r() * 6); g.kit('tomruk', 0, 0, 0, 0, [r, r, L], { kabuk: b2(mix(c, '#5a4029', g.r() * .6), 'kabuk', 1.05) }); g.pop(); } y += r * 1.75; m--; if (++i > 5) break; } g.pop(); return;")
ek('brazier',"KIT.mangal","g.kit('mangal', x, y, z, g.r() * 6, [s, h, s], { demir: b2('#4a4340', 'demir'), duz: b2('#241a16') }); g.fires.push([...g.at(x, y + h + .1 * s, z).toArray(), .85 * s]); return;")
ek('lamp',"KIT.fener","g.kit('fener', x, 0, z, ry, [1, h / 2.1, 1], { ahsap: b2(S.post, 'ahsap'), demir: b2('#33302e', 'demir'), kaya: b2(S.stone, 'kaya') }); g.push(x, 0, z, ry); g.lamps.push([...g.at(.5, h - .37, 0).toArray(), 1]); g.pop(); return;")
ek('anvil',"KIT.ors","return g.kit('ors', x, 0, z, 0, 1, { demir: b2('#565b63', 'demir'), kabuk: b2('#6d4727', 'kabuk') });")
ek('target',"KIT.hedef","return g.kit('hedef', x, 0, z, ry, 1, { ahsap: b2('#6d4727', 'ahsap'), saz: b2('#c9a45c', 'saz') });")
ek('pot',"KIT.kup","return g.kit('kup', x, y, z, g.r() * 6, s, { ksiva: b2(c, 'siva') });")
ek('shield',"KIT.kalkan","g.push(x, .42, z, ry, 1, PI / 2 - .28); g.kit('kalkan', 0, 0, 0, 0, .96, { boya: b2(c), demir: b2('#8d949a', 'demir') }); g.pop(); return;")
ek('wheel',"KIT.teker","return g.kit('teker', x, y, z, 0, [.62, r, r], { ahsap: b2('#6f4a2a', 'ahsap'), demir: b2('#46474b', 'demir') });")
ek('rune',"KIT.yRun","return g.kit('yRun', x, 0, z, ry, [1, h / 1.9, 1], { kaya: b2(S.stone, 'kaya') });")
ek('crenel',"KIT.sKren && col(c).m !== K.kaya","for (const [L, D, ax] of [[w, d, 0], [d, w, 1]]) { const n = Math.max(2, Math.round(L / (s + gap * 1.1))); for (let i = 0; i <= n; i++) { if (ax && (i === 0 || i === n)) continue; const u = -L / 2 + i * L / n, k = s / .36; for (const q of [-1, 1]) g.kit('sKren', ax ? q * D / 2 : u, y - .01, ax ? u : q * D / 2, ax ? PI / 2 : 0, [k, k, 1], { siva: b2(c, 'siva', 1.1) }); } } return;")
ek('dome',"KIT.sKubbe && !g.skel","const alt = c === '#d6a748', kb = r > 1.1, cc = alt ? own('altin', 1.12) : c === '#3f9f9d' ? b2('#2f8f95', 'altin', 1.1) : c === '#e0c49c' ? b2('#cf9672', 'siva') : b2(c), k = g.kind; g.kind = 2; g.kit(kb ? 'sKubbe' : 'sKubbeK', x, y - .02, z, 0, [r * .97, r * .97 * (o.h || 1.05) / 1.05, r * .97], { altin: cc, siva: b2(alt ? '#2f8f95' : '#e0c49c', 'siva') }); g.kind = k; return;")
ek('finial',"KIT.kEjder","return g.kit('kEjder', x - .1 * s, y - .1, z, s < 0 ? PI : 0, .92, { ahsap: b2(S.trim, 'ahsap'), altin: own('altin') });")
ek('antler',"KIT.yBoynuz","return g.kit('yBoynuz', x, y, z, ry, s, { siva: b2('#cdb893', 'siva') });")
# Kumtaşı ana saray: kör kemerler, taç kapı, fener kuleleri
y=r(y,"rev = (x, z, ry, n, w) => { for","rev = (x, z, ry, n, w) => { if (KIT.sPan) { for (let i = 0; i < n; i++) { g.push(x, .5, z, ry); g.kit('sPan', (i - (n - 1) / 2) * w, .02, -.06, 0, [w / 1.2, 1.76 / 1.98, 1], { siva: b2(S.wall, 'siva', 1.12) }); g.pop(); } return; } for")
y=r(y,"tur = (x, z, y, s) => { g.push","tur = (x, z, y, s) => { if (KIT.sFen) return g.kit('sFen', x, y, z, 0, s * 1.12, { siva: b2(S.wall, 'siva', 1.12), altin: own('altin', 1.12) }); g.push")
y=r(y,"P.arch(g, 0, .5, D / 2 + .48, 1.75, 2.75, 0, S.trim, { fr: S.wall, fw: .16, pt: 1.2 }); P.arch(g, 0, .5, D / 2 + .52, 1.15, 2.1, 0, '#3b2a1d', { em: .22, fr: S.gold, fw: .08, pt: 1.2 });","if (KIT.sKapi) { g.kit('sKapi', 0, .5, D / 2 + .42, 0, [1.36, 1.3, 1.2], { siva: b2(S.wall, 'siva', 1.12), ahsap: b2('#6b4426', 'ahsap') }); for (const [X, Z, ry, L] of [[0, D / 2 + .02, 0, W], [0, -D / 2 - .02, PI, W], [W / 2 + .02, 0, PI / 2, D], [-W / 2 - .02, 0, -PI / 2, D]]) { const n = Math.round(L); g.push(X, 2.62, Z, ry); for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) * L / n; if (!ry && Math.abs(u) < 1.8) continue; g.kit('sKorn', u, 0, 0, 0, [L / n, 1, 1.1], { siva: b2(S.wall, 'siva', 1.12) }); } g.pop(); } P.crenel(g, W + .1, D + .1, 3.05, S.wall, .34, .2); for (const s of [-1, 1]) g.kit('sRuz', s * (W / 2 - 2.5), 2.8, -D / 2 + .95, 0, [.8, .62, .8], { siva: b2(S.wall, 'siva', 1.1) }); } else { P.arch(g, 0, .5, D / 2 + .48, 1.75, 2.75, 0, S.trim, { fr: S.wall, fw: .16, pt: 1.2 }); P.arch(g, 0, .5, D / 2 + .52, 1.15, 2.1, 0, '#3b2a1d', { em: .22, fr: S.gold, fw: .08, pt: 1.2 }); }")
# saray sütunları
y=r(y,"g.cyl(x, .5, 2.4, .15, .12, 1.9, 8, '#f1dcb4', { smooth: 1 }); g.box(x, 2.35, 2.4, .36, .14, .36, S.trim); g.box(x, .5, 2.4, .34, .12, .34, S.trim);","if (KIT.sKol) g.kit('sKol', x, .5, 2.4, 0, 1, { siva: b2('#f1dcb4', 'siva', 1.05) }); else { g.cyl(x, .5, 2.4, .15, .12, 1.9, 8, '#f1dcb4', { smooth: 1 }); g.box(x, 2.35, 2.4, .36, .14, .36, S.trim); g.box(x, .5, 2.4, .34, .12, .34, S.trim); }")
# Kumtaşı evi: saçak dişleri, cumba, rüzgâr bacası
a="if (t > 1 && !o.nocren) P.crenel(g, w * .96 - .2, d * .96 - .2, y + .3, c); g.pop(); }"
y=r(y,a,"if (t > 1 && !o.nocren) P.crenel(g, w * .96 - .2, d * .96 - .2, y + .3, c); g.pop(); if (KIT.sKorn && !g.skel) { for (const [X, Z, ry, L] of [[0, d * .48, 0, w * .96], [0, -d * .48, PI, w * .96], [w * .48, 0, PI / 2, d * .96], [-w * .48, 0, -PI / 2, d * .96]]) { const n = Math.max(1, Math.round(L)); g.push(X, y - .06, Z, ry); for (let i = 0; i < n; i++) g.kit('sKorn', (i - (n - 1) / 2) * L / n, 0, 0, 0, [L / n, .9, .9], { siva: b2(S.wall, 'siva', 1.1) }); g.pop(); } if (t > 1 && w > 3 && d > 2.6) g.kit('sRuz', -w * .3, y, -d * .26, 0, [.72, .6, .72], { siva: b2(S.wall, 'siva', 1.08) }); if (t > 2 && h > 2.4 && o.cum !== 0) g.kit('sBalk', w * .3, base + h * .44, d / 2 * .98, 0, [.92, Math.min(.92, h * .34), .85], { ahsap: b2('#7a4e2c', 'ahsap') }); } }")
open('yapi.js','w').write(y)
k=open('koy.js').read()
k=r(k,"kitYukle(base + 'kit.bin?v=' + VER),","kitYukle(base + 'kit.bin?v=' + VER), kitYukle(base + 'kit2.bin?v=' + VER),"); open('koy.js','w').write(k)
