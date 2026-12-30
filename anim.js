/* Realm & Runes — çizimleri canlandıran motor: derinlik, iskelet hareketi, dalga, dönen tekerlek (WebGL2) */
(function () {
const E = window.E, art = n => 'art/' + n + '.webp', AN = window.Anim = { on: true, ok: false };
try { AN.on = localStorage.getItem('rr-anim') !== '0'; } catch (e) {}
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches; 
/* grafik ayarı: oto telefonu izler ve gerekirse düşürür; y yüksek, o orta, d düşük sabittir */
const GR = 'rr-grafik', GO = 'rr-grafik-oto'; AN.gs = 'oto'; try { const s = localStorage.getItem(GR); if ('yod'.includes(s) && s) AN.gs = s; } catch (e) {}
AN.base = () => { if (AN.gs === 'y') return 0; if (AN.gs !== 'oto') return 1; try { const [q, t] = (localStorage.getItem(GO) || '').split(','); return +q === 1 && Date.now() - t < 7 * 864e5 ? 1 : 0; } catch (e) { return 0; } };
AN.set = s => { AN.gs = 'yod'.includes(s) && s ? s : 'oto'; try { AN.gs === 'oto' ? localStorage.removeItem(GR) : localStorage.setItem(GR, AN.gs); localStorage.removeItem(GO); } catch (e) {} AN.q = AN.base(); document.body.classList.toggle('az', AN.gs === 'd'); };
AN.dpr = m => Math.min(m, AN.gs === 'd' ? 1.1 : AN.gs === 'o' ? 1.5 : AN.gs === 'y' ? 9 : AN.q ? 1.6 : 9, window.devicePixelRatio || 1); AN.gap = () => AN.gs === 'd' ? 46 : 30;
AN.q = AN.base(); AN.live = () => AN.on && !calm && AN.q < 2;
/* telefon zorlanırsa kaliteyi kendiliğinden düşür: önce çözünürlük, sonra hareket */
let ema = 33, cnt = 0, lt = 0; AN.pace = (ts, cb) => { const dt = ts - lt; lt = ts; if (dt > 400 || dt <= 0 || !AN.on || AN.q > 1 || AN.lock || AN.gs !== 'oto') return; ema += (dt - ema) * .05; if (++cnt > 90 && ema > 62) { AN.q++; cnt = 0; ema = 33; try { localStorage.setItem(GO, '1,' + Date.now()); } catch (e) {} cb && cb(AN.q); } };
const GS = 640, NX = 22, NY = 28, PAD = .22; let gl, cv, pr, U = {}, vb, ib, fb, T = {}, NI;
/* resim: blob üzerinden, tuvale güvenle aktarılsın diye */
/* yürüyen kolun komutanları ve arabaları tek resimde durur, yüklenince ayrılır */
const KR = {"kom0":[2,2,241,300],"kom1":[249,2,225,300],"kom2":[480,2,237,300],"yuk1":[723,2,268,180],"yuk2":[997,2,146,180],"at0":[1149,2,254,230],"muh0":[1409,2,211,230],"okc0":[1626,2,177,230],"kzk":[2,308,368,230],"kat0":[376,308,337,230],"at1":[719,308,255,230],"muh1":[980,308,151,230],"okc1":[1137,308,160,230],"dev":[1303,308,250,230],"bal":[1559,308,346,230],"at2":[2,544,243,230],"muh2":[251,544,152,230],"okc2":[409,544,172,230],"ara":[587,544,318,230],"tri":[911,544,248,230]}, KB = {}; let KP; AN.kol = n => { const r = KR[n]; if (!r) return null; if (KB[n]) return KB[n]; const o = KB[n] = new Image(); (KP = KP || fetch(art('kol')).then(q => q.blob()).then(b => new Promise((s, f) => { const i = new Image(); i.onload = () => s(i); i.onerror = f; i.src = URL.createObjectURL(b); }))).then(i => { const c = document.createElement('canvas'); c.width = r[2]; c.height = r[3]; c.getContext('2d').drawImage(i, -r[0], -r[1]); c.toBlob(b => { o.src = URL.createObjectURL(b); }); }).catch(() => { KP = null; delete KB[n]; }); return o; };
AN.img = (n, cb) => { if (!KR[n]) return img0(n, cb); const i = AN.kol(n); if (i.complete && i.naturalWidth) cb(i); else i.addEventListener('load', () => cb(i), { once: true }); };
/* bina kaplamaları tek pakette gelir */
let PK; const blob0 = n => !/^k_/.test(n) ? fetch(art(n)).then(r => r.blob()) : (PK = PK || fetch('art/kpak.json').then(r => r.json()).catch(e => { PK = null; throw e; })).then(p => { const b = atob(p[n]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new Blob([u], { type: 'image/webp' }); });
const img0 = (n, cb) => blob0(n).then(b => { const i = new Image(); i.onload = () => cb(i); i.src = URL.createObjectURL(b); }).catch(() => {});
const sh = (g, t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(x)); return x; };
AN.prog = (g, v, f) => { const p = g.createProgram(); g.attachShader(p, sh(g, g.VERTEX_SHADER, v)); g.attachShader(p, sh(g, g.FRAGMENT_SHADER, f)); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(p)); return p; };
function init() {
  cv = document.createElement('canvas'); cv.width = cv.height = GS; gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true, preserveDrawingBuffer: false }); if (!gl) return;
  pr = AN.prog(gl, `#version 300 es
in vec4 a;in vec2 b;uniform vec4 s;out vec2 u;out vec2 l;void main(){u=a.zw;l=b;gl_Position=vec4(a.xy*s.xy+s.zw,0.,1.);}`, `#version 300 es
precision mediump float;in vec2 u;in vec2 l;uniform sampler2D t;uniform vec3 L;out vec4 o;void main(){vec4 c=texture(t,u);if(L.z!=0.){float g=dot(texture(t,u+L.xy).rgb-texture(t,u-L.xy).rgb,vec3(.4))*L.z;c.rgb*=1.+clamp(g,-.4,.55);}c*=smoothstep(0.,.006,u.x)*smoothstep(1.,.994,u.x)*smoothstep(0.,.004,u.y)*smoothstep(1.,.997,u.y);o=vec4(min(c.rgb*l.x,vec3(c.a)),c.a)*l.y;}`);
  gl.useProgram(pr); U.s = gl.getUniformLocation(pr, 's'); U.L = gl.getUniformLocation(pr, 'L'); vb = gl.createBuffer(); ib = gl.createBuffer(); fb = gl.createBuffer(); const ix = []; for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { const a = y * (NX + 1) + x, b = a + NX + 1; ix.push(a, b, a + 1, a + 1, b, b + 1); } NI = ix.length; gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); cv.addEventListener('webglcontextlost', e => { e.preventDefault(); AN.ok = false; T = {}; }); cv.addEventListener('webglcontextrestored', () => { try { T = {}; init2(); } catch (e) {} }); AN.ok = true; AN.gen = (AN.gen || 0) + 1;
}
AN.gl = () => gl; AN.cv = () => cv; AN.back = () => gl.useProgram(pr);
const init2 = () => { const o = cv; init(); if (!gl) cv = o; };
try { init(); } catch (e) { console.warn('anim', e.message); }
/* derinlik: silüetin içine doğru şişen yüzey + alttan üste eğim */
function depth(i, bld) {
  const w = NX + 1, h = NY + 1, c = document.createElement('canvas'); c.width = w * 2; c.height = h * 2; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0, w * 2, h * 2); const d = g.getImageData(0, 0, w * 2, h * 2).data; let a = new Float32Array(w * h), lu = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let s = 0, l = 0; for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) { const o = ((y * 2 + j) * w * 2 + x * 2 + k) * 4; s += d[o + 3]; l += d[o] + d[o + 1] + d[o + 2]; } a[y * w + x] = s / 1020; lu[y * w + x] = l / 3060; }
  const blur = (q, r) => { const o = new Float32Array(q.length); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let s = 0, n = 0; for (let j = -r; j <= r; j++) for (let k = -r; k <= r; k++) { const X = x + k, Y = y + j; n++; if (X >= 0 && Y >= 0 && X < w && Y < h) s += q[Y * w + X]; } o[y * w + x] = s / n; } return o; };
  const b1 = blur(a, 2), b2 = blur(b1, 3), z = new Float32Array(w * h), nx = new Float32Array(w * h), ny = new Float32Array(w * h); for (let k = 0; k < z.length; k++) z[k] = (b1[k] * .45 + b2[k] * .55) * (bld ? .55 : .9) + lu[k] * .12 + (bld ? (Math.floor(k / w) / h) * .55 : 0);
  const zz = blur(z, 1); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = y * w + x; nx[k] = (zz[y * w + Math.max(0, x - 1)] - zz[y * w + Math.min(w - 1, x + 1)]) * 3; ny[k] = (zz[Math.max(0, y - 1) * w + x] - zz[Math.min(h - 1, y + 1) * w + x]) * 3; } return { z: zz, nx, ny };
}
const tex = n => { const t = T[n]; if (t) return t.t ? t : null; T[n] = {}; AN.img(n, i => { if (!AN.ok) return; try { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); T[n] = { t, w: i.naturalWidth, h: i.naturalHeight, ...(n[1] === '_' ? {} : depth(i, n[0] === 'b')) }; } catch (e) { AN.ok = false; } }); return null; };
AN.load = l => { if (AN.ok) l.forEach(tex); }; AN.has = n => !!(T[n] && T[n].t);
/* ---- iskeletler. b: [u0,v0,u1,v1, eksen u, eksen v, bekleme açısı, hız, vuruş açısı]  w: dalga [u0,v0,u1,v1, yan(1)/aşağı(0), güç]  t: ittirme */
const hum = (l, r, hip, head, o) => ({ k: 'h', l, r, hip, head, ...o });
const R = {
  u0inf: hum(.33, .72, .62, [.5, .2], { b: [[-.05, .3, .31, .95, .3, .28, .05, 1.3, .7]], t: [[.6, .24, 1.05, .7, -.06]] }),
  u0arc: hum(.26, .66, .76, [.42, .19], { b: [[.6, .24, 1.05, .68, .6, .44, .025, 1.1, -.12]], w: [[.6, .5, .85, .86, 0, .5], [.05, .6, .3, .84, 0, .4]] }),
  u0cav: { k: 'q', legs: [.15, .4, .65, .84], hip: .66, body: .5, head: [.66, .12, 1.05, .52, .7, .5], b: [[.15, .3, .52, .64, .32, .34, .03, 1.5, .55]], w: [[-.05, .4, .17, .85, 0, 1]] },
  u0eli: hum(.5, .77, .72, [.57, .33], { b: [[-.05, .29, .36, .72, .42, .5, .02, 1, .5]], w: [[.72, .12, 1.05, .42, 0, .8], [.26, .66, .42, .92, 0, .5], [.8, .66, .95, .92, 0, .5]] }),
  u0lord: hum(.34, .72, .69, [.48, .22], { b: [[-.05, .33, .25, .9, .23, .28, .05, 1.1, .7]], t: [[.52, .26, 1.05, .7, -.06]] }),
  u0sco: { k: 'h', l: .24, r: .47, hip: .7, head: [.38, .27], bird: [.66, .22, .46, 1.02, .37], w: [[-.05, .55, .28, .86, 0, 1]] },
  u1inf: hum(.36, .68, .7, [.49, .22], { b: [[-.05, -.05, .24, 1.05, .22, .42, .015, 1, -.06]], t: [[.58, .3, 1.05, .69, -.05], [-.05, -.05, .24, 1.05, 0, -.1]] }),
  u1arc: hum(.24, .62, .76, [.4, .2], { b: [[.6, .24, 1.05, .66, .6, .46, .025, 1.1, -.12]], w: [[.3, .52, .5, .8, 0, .5]] }),
  u1cav: { k: 'q', legs: [.14, .36, .53, .69], hip: .67, body: .5, head: [.72, .2, 1.05, .58, .76, .56], w: [[.05, .45, .19, .7, 0, .7]], t: [[-.05, -.05, .98, .5, .05, -.02]] },
  u1eli: hum(.5, .79, .8, [.62, .2], { b: [[-.05, .48, .46, 1.05, .46, .48, .04, 1, .7]], t: [[.7, .34, 1.05, .74, -.05]], w: [[.62, -.02, .8, .13, 1, .7], [.42, .66, .84, .9, 0, .35]] }),
  u1lord: hum(.26, .75, .76, [.46, .21], { b: [[.64, .2, .96, .44, .68, .38, .05, 1.2, .3], [-.05, .5, .3, .62, .2, .5, .02, 1, .3]], w: [[.34, -.03, .6, .11, 1, .8]] }),
  kus: { k: 'b', bird: [.45, .5, .02, 1.02, .75] },
  u2inf: hum(.36, .68, .74, [.46, .2], { b: [[-.05, -.05, .2, 1.05, .2, .42, .015, 1, -.06]], t: [[.58, .2, 1.05, .88, -.05], [-.05, -.05, .2, 1.05, 0, -.1]], w: [[.18, .5, .32, .82, 0, .5]] }),
  u2arc: hum(.32, .84, .66, [.51, .2], { b: [[-.05, .42, .27, 1, .16, .46, .13, 1.7, .85], [.68, .4, 1.05, .66, .84, .42, .04, 1.2, -.4]] }),
  u2cav: { k: 'q', legs: [.15, .4, .66, .82], hip: .71, body: .56, head: [.66, .24, 1.05, .54, .7, .56], b: [[.02, -.05, .86, .24, .33, .24, .03, 1.3, .22]], w: [[.04, .26, .33, .48, 1, .8], [-.05, .46, .15, .84, 0, 1]] },
  u2eli: hum(.57, .82, .74, [.67, .2], { b: [[-.05, .54, .47, 1.05, .47, .56, .03, 1, .6]], w: [[.86, .5, 1.05, .94, 0, .7], [.45, .62, .56, .88, 0, .5]] }),
  u2lord: hum(.38, .72, .8, [.5, .2], { b: [[-.05, -.05, .2, 1.05, .2, .4, .02, .9, .1]], w: [[.74, .3, 1.05, .92, 0, .8], [.17, .55, .34, .88, 0, .6], [.35, .55, .5, .8, 0, .35]] }),
  ram: { k: 'm', sp: [[.525, .853, .083, .125], [.868, .7, .087, .135]], t: [[-.05, .55, .3, .9, -.055, .012, 1]] },
  cat: { k: 'c', sp: [[.512, .853, .08, .118], [.885, .652, .07, .113]] , gear: [.632, .706, .068, .098] },
  cart: { k: 'm', sp: [[.86, .62, .11, .19]] },
  kom0: { k: 'q', legs: [.23, .33, .64, .83], hip: .76, body: .5, head: [-.05, .35, .28, .66, .3, .56], b: [[.18, -.05, .42, .33, .42, .3, .07, 3, .5]], w: [[.78, .46, 1.05, .72, 0, 1]] },
  kom1: { k: 'q', legs: [.18, .33, .62, .82], hip: .74, body: .5, head: [-.05, .35, .3, .68, .32, .58], b: [[.15, -.05, .42, .34, .42, .32, .07, 3, .5]], w: [[.8, .46, 1.05, .7, 0, 1]] },
  kom2: { k: 'q', legs: [.27, .37, .68, .83], hip: .76, body: .5, head: [-.05, .2, .28, .66, .32, .58], b: [[.17, -.05, .4, .25, .42, .28, .04, 3, .3]], w: [[.84, .46, 1.05, .7, 0, 1], [.66, .4, .84, .62, 0, .5]] },
  yuk1: { k: 'm', sp: [[.487, .84, .084, .14], [.886, .625, .095, .19]] }, yuk2: { k: 'q', legs: [.27, .4, .62, .82], hip: .68, body: .4, head: [-.05, .2, .32, .75, .36, .5] },
  at0: { k: 'q', legs: [.16, .31, .61, .73], hip: .7, body: .3, head: [.62, -.05, 1.05, .45, .68, .42], w: [[-.05, .35, .12, .72, 0, 1]] },
  at1: { k: 'q', legs: [.14, .37, .7, .79], hip: .8, body: .3, head: [.68, .15, 1.05, .55, .72, .5], w: [[-.05, .4, .12, .7, 0, 1]] },
  at2: { k: 'q', legs: [.14, .3, .57, .68], hip: .78, body: .5, head: [.55, -.05, 1.05, .5, .62, .5], w: [[-.05, .45, .14, .75, 0, 1], [.1, .15, .3, .5, 0, .4]] },
  dev: { k: 'q', legs: [.42, .55, .78, .92], hip: .66, body: .4, head: [-.05, -.05, .28, .45, .34, .5] },
  muh0: hum(.35, .67, .68, [.5, .16], { b: [[-.05, .5, .28, .9, .28, .5, .05, 1.3, .7]], t: [[.6, .25, 1.05, .78, -.05]] }),
  muh1: hum(.36, .68, .75, [.48, .2], { b: [[-.05, -.05, .2, 1.05, .2, .45, .02, 1, -.06]], t: [[.58, .35, 1.05, .78, -.05]] }),
  muh2: hum(.37, .65, .72, [.46, .18], { b: [[-.05, -.05, .2, 1.05, .2, .45, .02, 1, -.06]], t: [[.58, .33, 1.05, .75, -.05]] }),
  okc0: hum(.24, .61, .68, [.4, .12], { w: [[.3, .56, .7, .7, 0, .3]] }), okc1: hum(.25, .55, .74, [.33, .2], { b: [[.6, -.05, 1.05, .7, .6, .3, .02, 1.1, -.12]] }),
  okc2: hum(.3, .57, .76, [.4, .2], { b: [[.6, -.05, 1.05, .7, .6, .3, .02, 1.1, -.12]], w: [[-.05, .5, .24, .85, 0, .7], [.6, .5, .8, .85, 0, .5]] }),
  kat0: { k: 'm', b: [[.62, -.05, 1.05, .5, .6, .55, 0, 1, .5]], sp: [[.48, .85, .09, .146], [.9, .714, .078, .135]] }, bal: { k: 'm', sp: [[.557, .829, .09, .16], [.19, .736, .078, .15], [.9, .73, .065, .12]] }, ara: { k: 'm', sp: [[.592, .814, .094, .164], [.9, .714, .1, .18]] }, kzk: { k: 'm' }, tri: { k: 'm', b: [[-.05, -.05, 1.05, .5, .46, .3, 0, 1, .3]] },
  b0main: { k: 'f', w: [[-.02, .49, .07, .78, 0, .8], [.905, .4, 1.02, .66, 0, .8]], fire: [[.575, .815, .05], [.845, .675, .05]] },
  b0palace: { k: 'f', w: [[.02, .4, .1, .68, 0, .8], [.93, .53, 1.02, .8, 0, .8]], fire: [[.425, .83, .05], [.15, .69, .05]] },
  b1main: { k: 'f', w: [[-.03, .5, .08, .66, 1, .8], [.92, .5, 1.03, .66, 1, .8]] }, b1palace: { k: 'f', w: [[-.03, .5, .08, .66, 1, .8], [.92, .5, 1.03, .66, 1, .8]] },
  b2main: { k: 'f', w: [[.09, .3, .22, .56, 0, .8], [.81, .3, .93, .56, 0, .8]], fire: [[.69, .33, .04], [.72, .74, .05]] }, b2palace: { k: 'f', w: [[.09, .3, .21, .56, 0, .8], [.81, .3, .92, .56, 0, .8]], fire: [[.31, .34, .04], [.28, .74, .05]] },
  b0tower: { k: 'f', w: [[.125, .42, .27, .57, 1, 1], [.87, .42, 1.02, .57, 1, 1]] }, b1tower: { k: 'f', w: [[.08, .55, .33, .72, 1, .5], [.6, .68, 1.02, .82, 0, .5]] }, b2tower: { k: 'f', w: [[.44, -.03, .64, .15, 2, 1]], fire: [[.55, .1, .1]] },
  b0embassy: { k: 'f', w: [[.05, .27, .24, .62, 0, .45], [.77, .25, .97, .6, 0, .45]] }, b1embassy: { k: 'f', w: [[.05, .22, .28, .6, 0, .45], [.72, .22, .95, .6, 0, .45]] }, b2embassy: { k: 'f', w: [[.03, .22, .24, .58, 0, .45], [.78, .2, .98, .57, 0, .45]] },
  b2barr: { k: 'f', fire: [[.63, .67, .06], [.835, .59, .03]] }, b0smith: { k: 'f', fire: [[.81, .48, .08]] }, b1smith: { k: 'f', fire: [[.81, .48, .08]] }, b2smith: { k: 'f', fire: [[.81, .48, .08]] }, b0barr: { k: 'f' }
};
['b1acad'].forEach(n => R[n] = { k: 'f', w: [[.8, .3, 1.02, .66, 0, 1]] });
AN.stage0 = n => { const q = /^(b\d(main|tower))_(\d)$/.exec(n), r = q && R[q[1]]; if (!r || R[n]) return; const B = window.Stage.BM[n] || [1, 0, 1, 0], x = v => B[1] + v * B[0], y = v => B[3] + v * B[2], few = +q[3] < 3; R[n] = { k: r.k, w: (few ? [] : r.w || []).map(w => [x(w[0]), y(w[1]), x(w[2]), y(w[3]), w[4], w[5]]), fire: (r.fire || []).filter((_, i) => !(n === 'b2main_1' && i === 0)).map(f => [x(f[0]), y(f[1]), f[2] * B[0]]) }; if (!R[n].w.length) delete R[n].w; };
[0, 1, 2].forEach(t => ['main', 'tower'].forEach(k => [1, 2, 4, 5].forEach(s => AN.stage0('b' + t + k + '_' + s))));
AN.rig = n => R[n]; AN.fires = n => (R[n] && R[n].fire) || [];
const ss = (a, b, x) => { x = (x - a) / (b - a); return x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x); };
const box = (q, u, v, s) => (q[0] < 0 ? 1 : ss(q[0] - s * .2, q[0] + s, u)) * (q[2] > 1 ? 1 : ss(q[2] + s * .2, q[2] - s, u)) * (q[1] < 0 ? 1 : ss(q[1] - s * .2, q[1] + s, v)) * (q[3] > 1 ? 1 : ss(q[3] + s * .2, q[3] - s, v));
const buf = new Float32Array((NX + 1) * (NY + 1) * 6);
/* vuruş eğrisi: gerilme, darbe, dönüş */
const strike = p => p < 0 || p > 1 ? 0 : p < .45 ? ss(0, .45, p) : p < .6 ? 1 - 1.25 * ss(.45, .6, p) : -.25 * (1 - ss(.6, 1, p));
function mesh(n, t, tx, o) {
  const rg = R[n] || {}, asp = tx.w / tx.h, yaw = o.yaw || 0, pit = o.pit || 0, mv = o.mode === 'walk' ? 1 : 0, act = strike(o.act == null ? -1 : o.act), ph = (o.ph || 0) + t, sy = Math.sin(yaw), cy = Math.cos(yaw), k = rg.k, w = NX + 1, br = Math.sin(ph * 1.9), wk = ph * (k === 'q' ? 7.5 : 6.2), lx = Math.sin(yaw * 1.6) * .8 - .35, ly = -.45; let i = 0;
  for (let y = 0; y <= NY; y++) for (let x = 0; x <= NX; x++) {
    const u = x / NX, v = y / NY, q = y * w + x; let X = (u - .5) * asp, Y = v - 1, d;
    const rot = (pu, pv, an, m) => { const px = (pu - .5) * asp, py = pv - 1, c = Math.cos(an * m), s = Math.sin(an * m), a = X - px, b = Y - py; X = px + a * c - b * s; Y = py + a * s + b * c; };
    if (k === 'h') {
      const up = ss(rg.hip + .04, rg.hip - .25, v);
      if (mv) { const dn = ss(rg.hip - .03, rg.hip + .1, v), mid = (rg.l + rg.r) / 2, L = ss(mid + .05, mid - .05, u) * dn, Rr = ss(mid - .05, mid + .05, u) * dn, s = Math.sin(wk), c = Math.cos(wk); rot(rg.l, rg.hip, .2 * s, L); Y -= Math.max(0, c) * .055 * L; rot(rg.r, rg.hip, -.2 * s, Rr); Y -= Math.max(0, -c) * .055 * Rr; Y -= Math.abs(s) * .014 * (1 - dn); X += Math.sin(wk) * .012 * up; }
      Y -= up * (.008 + .008 * br); X += (u - .5) * up * .012 * br; X += up * Math.sin(ph * .8) * .01; if (act) { X += up * act * .03 * (n === 'u0arc' || n === 'u1arc' ? -1 : 1); }
      const h = ss(rg.head[1] + .05, rg.head[1] - .06, v) * ss(.24, .12, Math.abs(u - rg.head[0])); rot(rg.head[0], rg.head[1], .045 * Math.sin(ph * .7 + 1) + act * .06, h);
    } else if (k === 'q') {
      const ld = ss(rg.hip - .04, rg.hip + .1, v); if (mv) { rg.legs.forEach((c, j) => { const l = rg.legs[j - 1], r = rg.legs[j + 1], a = l == null ? 1 : ss((l + c) / 2 - .03, (l + c) / 2 + .03, u), b = r == null ? 1 : ss((c + r) / 2 + .03, (c + r) / 2 - .03, u), m = a * b * ld, p = wk + [0, 2.4, 3.3, 5.6][j]; if (m) { rot(c, rg.hip, .26 * Math.sin(p), m); Y -= Math.max(0, Math.cos(p)) * .06 * m; } }); Y -= (1 - ld) * Math.abs(Math.sin(wk)) * .025; rot(.5, .7, .025 * Math.sin(wk + 1), 1 - ld); }
      const hd = rg.head; rot(hd[4], hd[5], .05 * Math.sin(mv ? wk : ph * 1.1), box(hd, u, v, .1)); const rd = ss(rg.body, rg.body - .2, v) * ss(.7, .55, u); Y -= rd * (.008 * br + (mv ? .012 * Math.sin(wk * 2) : 0)); X += rd * act * .05;
    } else if (k === 'm' || k === 'c') { const sh = o.mode === 'walk' ? 1 : .25; Y -= (1 - v) * .006 * sh * Math.sin(ph * 11); X += (1 - v) * .006 * sh * Math.sin(ph * 5.3); if (k === 'c') X += (1 - v) * (o.kick || 0) * .03; }
    if (rg.b) for (const b of rg.b) { const m = box(b, u, v, .09); if (m > .002) rot(b[4], b[5], b[6] * Math.sin(ph * b[7] + b[0] * 5) + b[8] * act, m); }
    if (rg.t) for (const b of rg.t) { const m = box(b, u, v, .08); if (m > .002) { const g = b[6] ? .5 - .5 * Math.cos(ph * 3) : -act; X += b[4] * g * m * (b[6] ? 1 : -1); Y += (b[5] || 0) * g * m; } }
    if (rg.bird) { const b = rg.bird, tk = n === 'kus', m = tk ? 1 : ss(b[2] - .02, b[2] + .05, u) * ss(b[4] + .03, b[4] - .02, v), fl = Math.sin(ph * 5.2) * (.55 + .45 * Math.sin(ph * .9)); if (m) { const du = u - b[0], a = Math.abs(du), span = tk ? .46 : .3, g = ss(.05, span, a) * ss(b[1] + .16, b[1] - .02, v); Y += m * g * fl * (tk ? .2 : .085); X -= m * Math.sign(du) * g * Math.max(0, fl) * (tk ? .09 : .035); Y -= m * fl * (tk ? .035 : .008) * (1 - g); if (!tk) Y -= m * .004 * br; } }
    if (rg.w) for (const b of rg.w) { const m = box(b, u, v, .035) * b[5]; if (m > .002) { if (b[4] === 0) { const g = (v - b[1]) / (b[3] - b[1]); X += m * g * .03 * Math.sin(ph * 3.4 - g * 5 + b[0] * 9) * (mv ? 1.7 : 1); Y += m * g * .01 * Math.cos(ph * 3.4 - g * 5 + u * 9); } else if (b[4] === 1) { const g = Math.abs(u - (b[0] < .5 ? b[0] : b[2])) / (b[2] - b[0]), h = b[0] < .1 ? 1 - Math.min(1, g) : Math.min(1, g); Y += m * h * .026 * Math.sin(ph * 5 - u * 40); } else { const g = 1 - (v - b[1]) / (b[3] - b[1]); X += m * g * .035 * Math.sin(ph * 9 + v * 22); Y -= m * g * .03 * (.5 + .5 * Math.sin(ph * 13)); } } }
    /* dönüş ve derinlik */
    d = tx.z[q]; const z = (d - .42) * .3; const X2 = X * cy + z * sy; Y -= z * pit + X * sy * pit * .4; X = X2;
    buf[i++] = X; buf[i++] = Y; buf[i++] = u; buf[i++] = v; buf[i++] = Math.max(.6, Math.min(1.5, 1.03 + (tx.nx[q] * lx + tx.ny[q] * ly) * (k === 'f' ? .1 : .3) * (o.flat ? .4 : 1))); buf[i++] = 1;
  }
}
const at = (st, a) => { gl.vertexAttribPointer(0, 4, gl.FLOAT, false, st, 0); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, st, 16); };
let la, lb; function put(tx, n, t, o) { mesh(n, t, tx, o); gl.bindTexture(gl.TEXTURE_2D, tx.t); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, buf, gl.DYNAMIC_DRAW); gl.vertexAttribPointer(la, 4, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(lb, 2, gl.FLOAT, false, 24, 16); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.drawElements(gl.TRIANGLES, NI, gl.UNSIGNED_SHORT, 0); }
/* dönen disk (tekerlek, dişli) */
const fan = new Float32Array(26 * 3 * 2 * 6); function spin(tx, s, an) { const asp = tx.w / tx.h, N = 24; let i = 0; const v = (r, a, al) => { const c = Math.cos(a), q = Math.sin(a), c2 = Math.cos(a + an), q2 = Math.sin(a + an); fan[i++] = (s[0] - .5 + s[2] * r * c2) * asp; fan[i++] = s[1] - 1 + s[3] * r * q2; fan[i++] = s[0] + s[2] * r * c; fan[i++] = s[1] + s[3] * r * q; fan[i++] = 1; fan[i++] = al; }; for (let k = 0; k <= N; k++) { const a = k / N * 6.2832; v(0, a, 1); v(.88, a, 1); } const n1 = i / 6; for (let k = 0; k <= N; k++) { const a = k / N * 6.2832; v(.88, a, 1); v(1, a, 0); } gl.bindTexture(gl.TEXTURE_2D, tx.t); gl.bindBuffer(gl.ARRAY_BUFFER, fb); gl.bufferData(gl.ARRAY_BUFFER, fan, gl.DYNAMIC_DRAW); gl.vertexAttribPointer(la, 4, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(lb, 2, gl.FLOAT, false, 24, 16); gl.drawArrays(gl.TRIANGLE_STRIP, 0, n1); gl.drawArrays(gl.TRIANGLE_STRIP, n1, i / 6 - n1); }
/* serbest dönen parça (mancınık kolu, taş) */
const quad = new Float32Array(24); function part(tx, asp, r, pv, an, dx = 0, dy = 0) { const c = Math.cos(an), s = Math.sin(an), px = (pv[0] - .5) * asp, py = pv[1] - 1; let i = 0; for (const [a, b] of [[0, 0], [0, 1], [1, 0], [1, 1]]) { const X = (r[0] + a * r[2] - .5) * asp - px, Y = r[1] + b * r[3] - 1 - py; quad[i++] = px + X * c - Y * s + dx; quad[i++] = py + X * s + Y * c + dy; quad[i++] = a; quad[i++] = b; quad[i++] = 1; quad[i++] = 1; } gl.bindTexture(gl.TEXTURE_2D, tx.t); gl.bindBuffer(gl.ARRAY_BUFFER, fb); gl.bufferData(gl.ARRAY_BUFFER, quad, gl.DYNAMIC_DRAW); gl.vertexAttribPointer(la, 4, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(lb, 2, gl.FLOAT, false, 24, 16); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
/* ---- katmanlı 3B askerler: gövde, silah, kalkan, sancak, kuş ayrı derinlikte döner ---- */
const UN = window.UN3D || {}; AN.face = n => (UN[n] && UN[n].face) || 1; AN.scale = n => UN[n] ? UN[n].s : 1; AN.foot = n => UN[n] ? UN[n].ax : .5;
function prep(M) { M.P.forEach(p => { const s = atob(p.g), w = NX + 1, h = NY + 1, z = p.zg = new Float32Array(w * h), nx = p.nx = new Float32Array(w * h), rw = (p.r[2] - p.r[0]) * M.a / NX; for (let i = 0; i < z.length; i++) z[i] = s.charCodeAt(i) / 255 * p.i; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = y * w + x, a = x ? z[k - 1] : z[k], b = x < NX ? z[k + 1] : z[k]; nx[k] = Math.max(-1, Math.min(1, (a - b) / (2 * rw))); } }); const B = M.P[0]; M.P.forEach(p => { if (!p.j) return; const x = Math.round((p.p[0] - B.r[0]) / (B.r[2] - B.r[0]) * NX), y = Math.round((p.p[1] - B.r[1]) / (B.r[3] - B.r[1]) * NY); p.zb = B.zg[Math.max(0, Math.min(NY, y)) * (NX + 1) + Math.max(0, Math.min(NX, x))]; }); M.o = M.P.map((p, i) => i).sort((a, b) => M.P[a].z - M.P[b].z); }
const bs = [0, 0];
function base(M, u, v, S) { let X = (u - .5) * M.a, Y = v - 1; const rot = (pu, pv, an, m) => { const px = (pu - .5) * M.a, py = pv - 1, c = Math.cos(an * m), s = Math.sin(an * m), a = X - px, b = Y - py; X = px + a * c - b * s; Y = py + a * s + b * c; }, br = S.br, wk = S.wk;
  if (M.k === 'h') { const up = ss(M.hip + .04, M.hip - .25, v); if (S.mv) { const dn = ss(M.hip - .05, M.hip + .1, v), mid = (M.l + M.r) / 2, L = ss(mid + .06, mid - .06, u) * dn, q = ss(mid - .06, mid + .06, u) * dn, s = Math.sin(wk), c = Math.cos(wk); rot(M.l, M.hip, .15 * s - .05, L); Y -= Math.max(0, c) * .05 * L; rot(M.r, M.hip, -.15 * s + .05, q); Y -= Math.max(0, -c) * .05 * q; Y -= Math.abs(s) * .014 * (1 - dn); X += Math.sin(wk) * .012 * up; }
    Y -= up * (.006 + .006 * br); X += (u - M.ax) * up * .012 * br + up * Math.sin(S.ph * .8) * .008 + up * S.act * .025; rot(M.head[0], M.head[1] + .06, .035 * Math.sin(S.ph * .7 + 1) + S.act * .05, ss(M.head[1] + .07, M.head[1], v) * ss(.24, .1, Math.abs(u - M.head[0]) * M.a)); }
  else if (M.k === 'q') { const ld = ss(M.hip - .04, M.hip + .1, v), H = M.head; if (S.mv) { M.legs.forEach((c, j) => { const l = M.legs[j - 1], r = M.legs[j + 1], a = l == null ? 1 : ss((l + c) / 2 - .03, (l + c) / 2 + .03, u), b = r == null ? 1 : ss((c + r) / 2 + .03, (c + r) / 2 - .03, u), m = a * b * ld, p = wk + [0, 2.6, 3.4, 5.8][j]; if (m) { rot(c, M.hip, -.24 * Math.sin(p), m); Y -= Math.max(0, Math.cos(p)) * .055 * m; } }); Y -= (1 - ld) * Math.abs(Math.sin(wk)) * .02; rot(.5, .7, .022 * Math.sin(wk + 1), 1 - ld); }
    rot(H[4], H[5], .045 * Math.sin(S.mv ? wk : S.ph * 1.1), box(H, u, v, .07)); const rd = ss(M.body + .02, M.body - .14, v) * ss(M.rx - .05, M.rx + .05, u); Y -= rd * (.007 * br + (S.mv ? .012 * Math.sin(wk * 2) : 0)); X -= rd * S.act * .03; }
  else { const up = 1 - v; Y -= S.mv ? Math.abs(Math.sin(wk)) * .012 : up * .006 * br; X += up * .008 * Math.sin(S.mv ? wk : S.ph * .8); }
  bs[0] = X; bs[1] = Y; }
function unit(M, tx, t, o) {
  if (!M.o) prep(M); const yaw = o.yaw || 0, pit = o.pit || 0, ph = (o.ph || 0) + t, sy = Math.sin(yaw), cy = Math.cos(yaw), S = { ph, mv: o.mode === 'walk', act: strike(o.act == null ? -1 : o.act), br: Math.sin(ph * 1.9), wk: ph * (M.k === 'q' ? 7.2 : 6) }, w = NX + 1, xa = (M.ax - .5) * M.a; gl.uniform3f(U.L, 1.6 / tx.w, -.8 / tx.h, sy * 2.6);
  for (const pi of M.o) {
    const p = M.P[pi], r = p.r, T0 = p.t; let i = 0, dx = 0, dy = 0, c = 1, s = 0, px = 0, py = 0; if (pi) { base(M, p.p[0], p.p[1], S); px = (p.p[0] - .5) * M.a; py = p.p[1] - 1; dx = bs[0] - px; dy = bs[1] - py; const an = p.a[0] * Math.sin(ph * p.a[1] + pi * 2) + p.a[2] * S.act + (S.mv && !p.b ? .035 * Math.sin(S.wk + pi) : 0); c = Math.cos(an); s = Math.sin(an); }
    for (let y = 0; y <= NY; y++) for (let x = 0; x <= NX; x++) {
      const fu = x / NX, fv = y / NY, u = r[0] + (r[2] - r[0]) * fu, v = r[1] + (r[3] - r[1]) * fv, k = y * w + x; let X, Y;
      if (!pi) { base(M, u, v, S); X = bs[0]; Y = bs[1]; if (M.w) for (const b of M.w) { const m = box(b, u, v, .03) * b[5]; if (m > .002) { if (b[4]) { const g = (u - b[0]) / (b[2] - b[0]); Y += m * g * .03 * Math.sin(ph * 5 - u * 40); } else { const g = (v - b[1]) / (b[3] - b[1]); X += m * g * .026 * Math.sin(ph * 3 - g * 5 + b[0] * 9) * (S.mv ? 1.6 : 1); Y += m * g * .009 * Math.cos(ph * 3 - g * 5 + u * 9); } } } }
      else { const a = (u - .5) * M.a - px, b = v - 1 - py; X = px + a * c - b * s + dx; Y = py + a * s + b * c + dy; if (p.f) { const g = ss(.22, 1, fv); X += g * .022 * Math.sin(ph * 2.6 - fv * 5); Y += g * .008 * Math.sin(ph * 3.4 + fu * 8); }
        if (p.b) { const du = (u - p.b[0]) * M.a, g = ss(.04, .3, Math.abs(du)) * p.b[1], fl = Math.sin(ph * 4.6) * (.6 + .4 * Math.sin(ph * .8)); Y += g * fl * .13; X -= Math.sign(du) * g * Math.max(0, fl) * .05; Y -= (1 - g) * .008 * fl; } }
      const z = p.zg[k] + (p.j ? p.zb + (p.z - p.zb) * ss(0, .3, Math.hypot((u - p.p[0]) * M.a, v - p.p[1])) : p.z), X2 = xa + (X - xa) * cy + z * sy; Y -= z * pit * .6; buf[i++] = X2; buf[i++] = Y; buf[i++] = T0[0] + fu * T0[2]; buf[i++] = T0[1] + fv * T0[3]; buf[i++] = Math.max(.62, Math.min(1.4, 1 + p.nx[k] * sy * .5)); buf[i++] = 1;
    }
    gl.bindTexture(gl.TEXTURE_2D, tx.t); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, buf, gl.DYNAMIC_DRAW); gl.vertexAttribPointer(la, 4, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(lb, 2, gl.FLOAT, false, 24, 16); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.drawElements(gl.TRIANGLES, NI, gl.UNSIGNED_SHORT, 0);
  }
}
/* asker kaidede: taş zemin, isim levhası, gölge */
const PD = n => { const q = +n[1]; return isNaN(q) ? (E.TR || 0) : Math.min(2, q); };
AN.stage = function (g, n, w, h, t, o) {
  const M = UN[n], q = M.pd, tr = PD(n), pk = q[2] / 396, bot = q[1] + 94 * pk, half = Math.max(q[0] * M.a, (1 - q[0]) * M.a, q[2] / 2) + .02, H = Math.min(h * .95 / (bot + .02), w * .97 / (2 * half)), X = w / 2, top = h * .985 - bot * H, cy = top + q[1] * H, pw = 400 * pk * H, im = pic('ped' + tr);
  if (im) g.drawImage(im, X - pw / 2, cy - 50 * pk * H, pw, pw * .36); g.save(); g.translate(X, cy + 2 * pk * H); g.scale(1, .3); const sg = g.createRadialGradient(0, 0, 0, 0, 0, pw * .4); sg.addColorStop(0, 'rgba(12,8,4,.5)'); sg.addColorStop(1, 'rgba(12,8,4,0)'); g.fillStyle = sg; g.fillRect(-pw / 2, -pw / 2, pw, pw); g.restore();
  if (M.it) { const R = pw * .37; g.save(); g.translate(X, cy + pk * H); g.scale(1, .27); const c = g.createRadialGradient(-R * .3, -R * .5, 0, 0, 0, R); c.addColorStop(0, '#9c3a2c'); c.addColorStop(.9, '#571a14'); c.addColorStop(1, '#3d100c'); g.fillStyle = c; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill(); g.lineWidth = R * .035; g.strokeStyle = '#c99a45'; g.beginPath(); g.arc(0, 0, R * .93, 0, 7); g.stroke(); const s2 = g.createRadialGradient(0, 0, 0, 0, 0, R * .8); s2.addColorStop(0, 'rgba(10,4,2,.6)'); s2.addColorStop(1, 'rgba(10,4,2,0)'); g.fillStyle = s2; g.fillRect(-R, -R, 2 * R, 2 * R); g.restore(); }
  const fx = X + (.5 - q[0]) * M.a * H, ok = o.live && AN.draw(g, n, fx, top + H, H, H, t, o); if (!ok) { const f = pic(n); if (f) g.drawImage(f, fx - M.a * H / 2, top, M.a * H, H); }
  if (o.name) { let fs = 15 * pk * H; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${fs}px "Roboto Condensed",sans-serif`; const mw = g.measureText(o.name).width, lim = pw * .54; if (mw > lim) g.font = `700 ${fs * lim / mw}px "Roboto Condensed",sans-serif`; g.fillStyle = 'rgba(255,244,214,.55)'; g.fillText(o.name, X, cy + 64.6 * pk * H); g.fillStyle = '#2c1c0c'; g.fillText(o.name, X, cy + 64 * pk * H); } return ok;
};
const pic = n => { const i = window.IMG[n] || (window.IMG[n] = Object.assign(new Image(), { src: art(n) })); return i.complete && i.naturalWidth ? i : null; };
/* çiz: hedef 2B bağlama, taban ortası (x,y), yükseklik h (hedefin kendi birimi), px: ekrandaki piksel yüksekliği. false dönerse durağan resim çizilir */
AN.draw = function (g, n, x, y, h, px, t, o = {}) {
  if (!AN.ok || !AN.live()) return false; const M = UN[n]; if (M && o.foot) { h *= M.s; px *= M.s; x -= (M.ax - .5) * M.a * h; } if (M) n = 'p_' + n; const tx = tex(n); if (!tx) return false; const asp = M ? M.a : tx.w / tx.h, H = Math.min(GS / (1 + 2 * PAD), Math.max(24, px)), pw = Math.ceil(H * (asp + 2 * PAD)), ph = Math.ceil(H * (1 + 2 * PAD)); let sc = 1; if (pw > GS) sc = GS / pw; const W1 = Math.floor(pw * sc), H1 = Math.floor(ph * sc), HH = H * sc;
  if (la == null) { la = gl.getAttribLocation(pr, 'a'); lb = gl.getAttribLocation(pr, 'b'); gl.enableVertexAttribArray(la); gl.enableVertexAttribArray(lb); }
  gl.viewport(0, GS - H1, W1, H1); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, Math.max(0, GS - H1 - 3), Math.min(GS, W1 + 3), Math.min(GS, H1 + 3)); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform4f(U.s, 2 * HH / W1, -2 * HH / H1, 0, -(1 - 2 * PAD * HH / H1));
  const rg = R[n] || {}; gl.uniform3f(U.L, 0, 0, 0);
  if (M) unit(M, tx, t, o); else if (rg.k === 'c') { const B = tex('cat_b'), A = tex('cat_a'), K = tex('rock'); if (!B || !A || !K) return false; const c = o.mode === 'walk' ? 0 : ((t + (o.ph || 0)) % 5.2) / 5.2; /* gerilme → atış */
    const an = o.mode === 'walk' ? .02 * Math.sin(t * 9) : c < .55 ? .16 * ss(0, .5, c) : c < .6 ? .16 - 1.0 * ss(.55, .6, c) : -.84 + .84 * ss(.68, .98, c), kick = c > .58 && c < .8 ? Math.sin((c - .58) * 60) * (1 - (c - .58) / .22) : 0, pv = [.568, .428]; part(A, asp, [0, 0, 1, 1], pv, an);
    if (c < .575 || c > .93) { const rs = .13, al = c > .93 ? ss(.93, .98, c) : 1; part(K, asp, [.82 - rs * al / 2, .085 - rs * al * asp / 2, rs * al, rs * al * asp], pv, an); } else if (c < .8) { const f = (c - .575) / .225, rs = .13; part(K, asp, [.82 - rs / 2, .085 - rs * asp / 2, rs, rs * asp], [.82, .085], f * 9, -(.35 + f * 2.2), -.1 - Math.sin(f * 2.2) * .5 + f * f * .35); }
    put(B, 'cat', t, { ...o, kick }); }
  else put(tx, n, t, o);
  if (rg.sp && o.mode === 'walk') rg.sp.forEach(s => spin(rg.k === 'c' ? T.cat_b : tx, s, (o.dir || -1) * t * 2.4)); if (rg.gear && o.mode !== 'walk') { const c = (t % 5.2) / 5.2; spin(T.cat_b, rg.gear, c < .5 ? c * 9 : 0); }
  const u = h / HH; g.drawImage(cv, 0, 0, W1, H1, x - W1 * u / 2, y - (H1 - PAD * HH) * u, W1 * u, H1 * u); return true;
};
AN.asp = n => UN[n] ? UN[n].a : T[n] && T[n].w ? T[n].w / T[n].h : 1;
/* ---- sayfadaki canlı portreler ---- */
const st = new WeakMap(); AN.poke = c => { const s = st.get(c); if (s) s.a = performance.now(); };
const glow = (g, x, y, r, t, k) => { const f = .75 + .25 * Math.sin(t * 11 + x) * Math.sin(t * 7.3), q = g.createRadialGradient(x, y, 0, x, y, r * (1 + .1 * f)); q.addColorStop(0, `rgba(255,190,90,${.5 * f * k})`); q.addColorStop(.4, `rgba(255,140,50,${.2 * f * k})`); q.addColorStop(1, 'rgba(255,120,30,0)'); g.fillStyle = q; g.fillRect(x - r * 1.1, y - r * 1.1, r * 2.2, r * 2.2); }; AN.glow = glow;
AN.dom = function (ts) {
  const L = document.querySelectorAll('canvas.an'); if (!L.length) return; const t = ts / 1000, vh = innerHeight;
  L.forEach((c, i) => { const r = c.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > vh) return; let s = st.get(c); if (!s) { s = { a: -1e9, ph: i * 1.37, yaw: 0, ty: null }; st.set(c, s); bind(c, s); } const live = AN.live(); if (!live && s.done) return;
    const d = AN.dpr(2.5), w = Math.round(r.width * d), h = Math.round(r.height * d); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } const g = c.getContext('2d'), n = c.dataset.an, big = c.dataset.big, m = c.dataset.m || 'idle'; const as = AN.asp(n) || 1, H = Math.min(h * (big ? .93 : .95), w * (big ? .86 : .97) / as), X = w / 2, Y = h * (big ? .97 : .985);
    if (s.ty == null) s.yaw += ((big ? .3 : .16) * Math.sin(t * .8 + s.ph) - s.yaw) * .06; else s.yaw += (s.ty - s.yaw) * .3;
    g.clearRect(0, 0, w, h); const S3 = window.Scene3, k3 = S3 && n.startsWith('d_') && S3.key(n); if (k3) { const rr = Math.min(w / 2.12, h / (S3.top(n, +c.dataset.st || 3) + .68)), cy = h - .64 * rr; if (s.ty == null) { s.yaw += ((big ? .42 : .2) * Math.sin(t * .55 + s.ph) - s.yaw) * .05; s.k = (s.k || .4) + (.4 - (s.k || .4)) * .05; } else s.k = (s.k || .4) + ((s.tk || .4) - (s.k || .4)) * .3; if (big) { g.fillStyle = 'rgba(50,32,14,.2)'; g.beginPath(); g.ellipse(X, cy + rr * .12, rr * 1.03, rr * (s.k || .4) * 1.03, 0, 0, 7); g.fill(); } if (live && S3.draw(g, n, X, cy, rr, rr, t, { yaw: s.yaw, k: s.k, st: +c.dataset.st || 3, tr: +c.dataset.tr || 0 })) s.done = 0; else if (S3.still(g, n, X, cy, rr, 0, +c.dataset.st || 3, +c.dataset.tr || 0)) s.done = 1; return; }
    if (big && UN[n]) { const pa = (ts - s.a) / 900, au = (t + s.ph) % 7 < .95 ? ((t + s.ph) % 7) / .95 : -1; s.k = (s.k || .4) + ((s.ty == null ? .4 : s.tk || .4) - (s.k || .4)) * .15; s.done = AN.stage(g, n, w, h, t, { live, mode: m, ph: s.ph, yaw: s.yaw, pit: (s.k - .4) * 1.6 + .12, act: pa < 1 ? pa : au, name: c.dataset.name }) ? 0 : pic('ped' + PD(n)) && pic(n) ? 1 : 0; return; }
    if (big || c.dataset.sh) { g.fillStyle = 'rgba(60,40,20,.18)'; g.beginPath(); g.ellipse(X, Y - H * .02, H * as * .42, H * (big ? .1 : .035), 0, 0, 7); g.fill(); }
    const pa = (ts - s.a) / 900; const auto = m === 'idle' && (t + s.ph * 2.1) % 9 < .9 ? ((t + s.ph * 2.1) % 9) / .9 : -1; const ok = live && AN.draw(g, n, X, Y, H, H, t, { mode: m, ph: s.ph, yaw: s.yaw, pit: big ? .25 : 0, act: pa < 1 ? pa : auto });
    if (ok) { s.done = 0; AN.fires(n).forEach(q => glow(g, X + (q[0] - .5) * H * as, Y + (q[1] - 1) * H, q[2] * H * as * 2.2, t, 1)); }
    else { const im = window.IMG[n] || (window.IMG[n] = Object.assign(new Image(), { src: art(n) })); if (im.complete && im.naturalWidth) { const a2 = im.naturalWidth / im.naturalHeight, h2 = Math.min(h * .95, w * .96 / a2); g.drawImage(im, X - h2 * a2 / 2, Y - h2, h2 * a2, h2); s.done = 1; } } });
};
function bind(c, s) { let x0 = null, y0 = 0; const lim = c.dataset.an.startsWith('d_') ? .55 : .62; c.addEventListener('pointerdown', e => { s.a = performance.now(); if (c.dataset.big) { x0 = e.clientX - s.yaw * 190; y0 = e.clientY - ((s.k || .4) - .4) * 420; s.ty = s.yaw; try { c.setPointerCapture(e.pointerId); } catch (x) {} } }); c.addEventListener('pointermove', e => { if (x0 != null) { s.ty = Math.max(-lim, Math.min(lim, (e.clientX - x0) / 190)); s.tk = Math.max(.27, Math.min(.66, .4 + (e.clientY - y0) / 420)); } }); const up = () => { x0 = null; s.ty = null; }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); }
/* ---- parçacıklar: kar, kum, polen ---- */
AN.dust = function (g, w, h, t, tr, k = 1, a = 1) { const n = Math.round(26 * k); for (let i = 0; i < n; i++) { const p = E.hash(i, 3, 5), q = E.hash(i, 9, 2), s = E.hash(i, 1, 7); let x, y, r; if (tr === 0) { y = ((q + t * (.05 + s * .05)) % 1) * h; x = (((p + Math.sin(t * .6 + i) * .02 - t * .015) % 1 + 1) % 1) * w; r = 1 + s * 1.7; g.fillStyle = `rgba(255,255,255,${(.5 + s * .4) * a})`; } else if (tr === 1) { x = ((p + t * (.06 + s * .08)) % 1) * w; y = ((q + Math.sin(t * .8 + i) * .02 + 1) % 1) * h; r = .7 + s * 1.2; g.fillStyle = `rgba(255,226,170,${(.35 + s * .35) * a})`; } else { x = ((p + Math.sin(t * .3 + i * 2) * .04 + 1) % 1) * w; y = ((q - t * (.012 + s * .02)) % 1 + 1) % 1 * h; r = .9 + s * 1.3; g.fillStyle = `rgba(228,255,150,${(.25 + .5 * Math.abs(Math.sin(t * 1.3 + i))) * a})`; } g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } };
/* ---- köy zemini: akan su, rüzgârda bitki, bulut gölgesi ---- */
AN.ground = function (c) {
  let g; try { g = c.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!g) return null; const p = AN.prog(g, `#version 300 es
in vec2 a;uniform vec4 r;uniform vec2 v;out vec2 u;void main(){vec2 w=r.xy+(a*.5+.5)*vec2(1.,1.)*r.zw;u=w;gl_Position=vec4(a.x,-a.y,0.,1.);}`, `#version 300 es
precision highp float;in vec2 u;uniform sampler2D t,f,s;uniform float T;uniform float m;out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
void main(){if(u.x<0.||u.x>1.||u.y<0.||u.y>1.){o=vec4(0.);return;}vec3 b=texture(t,u).rgb;
if(m>.5){float sw=texture(s,u).r;vec2 d=vec2(sin(T*1.7+u.x*60.+u.y*25.)+.5*sin(T*2.9+u.x*130.),0.)*.0016*sw;vec3 c=texture(t,u+d).rgb;c*=1.+sw*.09*sin(T*1.7+u.x*60.+u.y*25.);
vec3 fl=texture(f,u).rgb;float k=smoothstep(.12,.6,fl.r);if(k>0.){vec2 e=(fl.gb*255.-128.)/120.*vec2(1.,.602);float L=length(e);vec2 q=e*.05;float a=fract(T*.42),z=fract(a+.5);vec2 u1=u-q*a,u2=u-q*z;vec3 c1=texture(f,u1).r>.35?texture(t,u1).rgb:b,c2=texture(f,u2).r>.35?texture(t,u2).rgb:b;vec3 w=mix(c1,c2,abs(a*2.-1.));
vec2 dr=normalize(e+1e-4),pr=vec2(-dr.y,dr.x);vec2 st=vec2(dot(u*vec2(1.,1.66),pr)*150.,dot(u*vec2(1.,1.66),dr)*34.-T*(1.+2.6*L));float g1=n(st)*n(st*1.9+7.);w+=vec3(.75,.88,.95)*smoothstep(.42,.72,g1)*(.2+.5*L);w*=1.+.07*sin(T*2.+n(u*40.)*6.);c=mix(c,w,k);}
float cl=n(u*vec2(3.,4.)+vec2(T*.045,T*.02))*.65+n(u*vec2(7.,9.)+vec2(T*.06,0.))*.35;c*=1.-.2*smoothstep(.52,.78,cl);b=c;}
o=vec4(b,1.);}`);
    g.useProgram(p); const q = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, q); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW); const A = g.getAttribLocation(p, 'a'); g.enableVertexAttribArray(A); g.vertexAttribPointer(A, 2, g.FLOAT, false, 0, 0); const u = k => g.getUniformLocation(p, k), ur = u('r'), uT = u('T'), um = u('m'); g.uniform1i(u('t'), 0); g.uniform1i(u('f'), 1); g.uniform1i(u('s'), 2);
    const S = { ready: false, tr: -1, n: 0 }, up = (i, unit, mip) => { const x = g.createTexture(); g.activeTexture(g.TEXTURE0 + unit); g.bindTexture(g.TEXTURE_2D, x); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, i); if (mip) g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, mip ? g.LINEAR_MIPMAP_LINEAR : g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); };
    AN.img('flow', i => { up(i, 1); S.n++; }); c.addEventListener('webglcontextlost', () => S.dead = true);
    S.set = tr => { if (S.tr === tr) return; S.tr = tr; S.ready = false; let m = 0; AN.img('v' + tr, i => { if (S.tr !== tr) return; up(i, 0, true); S.ready = ++m > 1; }); AN.img('sway' + tr, i => { if (S.tr !== tr) return; up(i, 2); S.ready = ++m > 1; }); };
    S.draw = (x, y, w, h, t) => { if (S.dead || !S.ready || S.n < 1) return false; if (c.width !== S.w || c.height !== S.h) { S.w = c.width; S.h = c.height; } g.viewport(0, 0, c.width, c.height); g.uniform4f(ur, x, y, w, h); g.uniform1f(uT, t % 1000); g.uniform1f(um, AN.live() ? 1 : 0); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); return true; }; return S;
  } catch (e) { console.warn('ground', e.message || e); return null; }
};
})();
