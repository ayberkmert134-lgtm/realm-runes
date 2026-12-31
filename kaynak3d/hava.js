/* Realm & Runes 3B — hava ve ışık: yağmur, kar, sis, fırtına, gün doğumu ve batımı. Hava gerçek saate göre belirlenir, herkeste aynıdır. */
import * as T from 'three';
import { Ses } from './ses.js';
const lerp = (a, b, f) => a + (b - a) * f, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), sm = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
/* yağ: yağış 0-1 · sis · bul: bulut · alt: altın saat · sim: şimşek · is: ıslaklık */
export const HV = { yag: 0, sis: 0, bul: 0, alt: 0, sim: 0, is: 0, gun: new T.Vector3(-46, 88, 62).normalize(), surum: 0, zor: null };
export const HU = { uIs: { value: 0 }, uYg: { value: 0 }, uBl: { value: 0 }, uAl: { value: 0 }, uGok: { value: new T.Color('#c5dfeb') } };
const DILIM = 24 * 6e4, kar = n => { let x = Math.imul(n ^ 0x5bd1e995, 0x27d4eb2d); x ^= x >>> 15; x = Math.imul(x, 0x85ebca6b); x ^= x >>> 13; return (x >>> 0) / 4294967296; };
export function havaNe(z, h) { if (HV.zor) return HV.zor; const u = kar(Math.floor(z / DILIM)); if (h > 4.5 && h < 8.5 && u > .7 && u < .86) return 'sis'; return u < .55 ? 'acik' : u < .7 ? 'bulut' : u < .87 ? 'yagmur' : u < .92 ? 'firtina' : 'sis'; }
const HD = { acik: [0, 0, 0], bulut: [0, .08, .55], yagmur: [.65, .3, .8], firtina: [1, .4, 1], sis: [0, 1, .5] };
/* güneş yolu: saat → [yön, yükseklik] derece; gece ay tepede */
const YOL = [[0, 0, 47], [5, 0, 47], [6.4, -38, 24], [9, -20, 38], [12.5, 0, 49], [16, 16, 40], [18.7, 34, 22], [20.5, 0, 47], [24, 0, 47]];
const yon = h => { let i = 1; while (YOL[i][0] < h) i++; const a = YOL[i - 1], b = YOL[i], f = sm(0, 1, (h - a[0]) / (b[0] - a[0])); return [lerp(a[1], b[1], f), lerp(a[2], b[2], f)]; };
let ilk = 1, simS = 9, patS = -1, sonA = [0, 0], sesS = 0; const hv = new T.Vector3();
/* k: kar 0-1, col: çöl 0-1 (bakılan yerin iklimi) */
export function havaAdim(dt, h, k = 0, col = 0) {
  const ad = havaNe(Date.now(), h), D = HD[ad] || HD.acik, f = ilk ? 1 : 1 - Math.exp(-dt / (HV.zor ? .6 : 9)); ilk = 0;
  HV.ad = ad; const yh = D[0] * (1 - col); HV.yag += (yh - HV.yag) * f; HV.sis += (D[1] * (1 - col * .45) - HV.sis) * f; HV.bul += (D[2] * (1 - col * .4) - HV.bul) * f; HV.is += (Math.max(HV.yag * (1 - k), 0) - HV.is) * (HV.zor ? f : 1 - Math.exp(-dt / (HV.yag > HV.is ? 5 : 40)));
  HV.alt = Math.max(sm(5.3, 6.5, h) * (1 - sm(7.2, 9, h)), sm(16.6, 18.2, h) * (1 - sm(19.4, 20.4, h))) * (1 - HV.bul * .65);
  HU.uIs.value = HV.is; HU.uBl.value = HV.bul; HU.uAl.value = HV.alt; HU.uYg.value = HV.yag * (1 - k);
  const [az, el] = yon(h); if (Math.abs(az - sonA[0]) + Math.abs(el - sonA[1]) > .7) { sonA = [az, el]; const a = Math.atan2(62, -46) - az * Math.PI / 180, e = el * Math.PI / 180; HV.gun.set(Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)); HV.surum++; }
  /* şimşek: iki kısa parlama, gök gürültüsü biraz sonra */
  if (ad === 'firtina' && HV.yag > .5 && k < .5) { simS -= dt; if (simS < 0) { simS = 7 + Math.random() * 16; HV.simT = 0; patS = .5 + Math.random() * 1.8; } } if (HV.simT != null) { HV.simT += dt; const t = HV.simT; HV.sim = Math.max(0, 1 - t / .09) + .8 * Math.max(0, 1 - Math.abs(t - .17) / .09); if (t > .3) { HV.simT = null; HV.sim = 0; } } if (patS > 0 && (patS -= dt) <= 0) Ses.cal('gok', .55, Math.random() * 1.2 - .6);
  if ((sesS -= dt) < 0) { sesS = .5; Ses.dongu('d_yagmur', HV.yag * (1 - k) * .5); }
}
/* sahnenin gündüz/gece ışığının üstüne hava ve altın saat rengi */
const A = new T.Color('#ff9a4c'), A2 = new T.Color('#efbd98'), A3 = new T.Color('#8d86c4'), G1 = new T.Color('#8e9aa4'), G2 = new T.Color('#1a2434'), COL = new T.Color('#d8b98c'), t1 = new T.Color();
export function havaIsik(o, n, col = 0) {
  const { sun, hemi, fill, sc } = o, a = HV.alt, b = HV.bul;
  sun.color.lerp(A, a * .85 * (1 - .4 * col)); sun.intensity *= (1 - .62 * b) * (1 + 1.15 * a) * (1 - .25 * HV.sis); hemi.color.lerp(A3, a * .35).lerp(t1.copy(G1).lerp(G2, n), b * .5); hemi.intensity *= (1 - .12 * a) * (1 + .12 * b * (1 - n)); fill.intensity *= 1 - .7 * b;
  const f = sc.fog.color; f.lerp(A2, a * .75 * (1 - n * .6)).lerp(t1.copy(G1).lerp(G2, n), b * .75); if (col > 0) f.lerp(t1.copy(COL).multiplyScalar(1 - n * .8), col * HV.sis * .8); sc.background.lerp(f, Math.max(a * .7, b * .9, HV.sis)); HU.uGok.value.copy(f);
}
export function simsekIsik(hemi, taban) { hemi.intensity = taban + HV.sim * 3.2; }
/* yağmur çizgileri ve yere vuran damlalar: iki çizim */
export function yagmurKur(sc, q, sicrama = 1) {
  const U = { uT: { value: 0 }, uC: { value: new T.Vector3() }, uK: { value: 1 }, uYg: HU.uYg, uN: { value: 0 }, uKam: { value: new T.Vector3() } }, R = (() => { let s = 11; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const kur = (n, pl, vs, fs) => { const g = new T.InstancedBufferGeometry(); g.index = pl.index; g.setAttribute('position', pl.attributes.position); g.setAttribute('uv', pl.attributes.uv); const a = new Float32Array(n * 4); for (let i = 0; i < a.length; i++) a[i] = R(); g.setAttribute('ip', new T.InstancedBufferAttribute(a, 4)); g.instanceCount = n; const m = new T.Mesh(g, new T.ShaderMaterial({ uniforms: U, vertexShader: vs, fragmentShader: fs, transparent: true, depthWrite: false, side: T.DoubleSide })); m.frustumCulled = false; m.renderOrder = 6; m.visible = false; sc.add(m); return m; };
  const N = q ? 1500 : 800, P = new T.PlaneGeometry(1, 1);
  const y = kur(N, P, `attribute vec4 ip; uniform float uT,uK,uYg; uniform vec3 uC,uKam; varying vec2 vU; varying float vA; void main(){ vec3 B=vec3(92.,46.,92.)*uK; vec3 d=normalize(vec3(.20,-1.,.09)); vec3 c=ip.xyz*B+d*mod(uT*(44.+ip.w*16.)*uK,B.y*40.); vec3 o=uC-vec3(B.x*.5,0.,B.z*.5); c=o+mod(c-o,B); vec3 k=uKam-c; float u=length(k); vec3 s=normalize(cross(d,k)); c+=d*position.y*(2.2+ip.w*2.)*uK+s*position.x*max(.035,u*.0013); vU=uv; vA=step(ip.w,uYg*.9+.1)*smoothstep(0.,2.*uK,c.y-uC.y+uK)*uYg; gl_Position=projectionMatrix*viewMatrix*vec4(c,1.); }`,
    `varying vec2 vU; varying float vA; uniform float uN; void main(){ float a=(1.-abs(vU.x*2.-1.))*smoothstep(0.,.25,vU.y)*smoothstep(1.,.5,vU.y); gl_FragColor=vec4(mix(vec3(.80,.87,.95),vec3(.42,.50,.66),uN),a*vA*.72); }`);
  let s = null; if (sicrama) s = kur(q ? 420 : 220, new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), `attribute vec4 ip; uniform float uT,uYg; uniform vec3 uC; varying vec2 vU; varying float vA,vF; void main(){ float t=uT*(1.5+ip.w)+ip.x*7.,n=floor(t); vF=fract(t); vec2 r=fract(sin(vec2(n*12.9898+ip.y*78.2,n*39.35+ip.z*11.1))*43758.55); vec3 c=vec3(uC.x+(r.x-.5)*70.,.07,uC.z+(r.y-.5)*70.); c.xz+=position.xz*(.25+vF*1.1); vU=uv; vA=uYg*(1.-vF); gl_Position=projectionMatrix*viewMatrix*vec4(c,1.); }`,
    `varying vec2 vU; varying float vA,vF; uniform float uN; void main(){ float d=length(vU*2.-1.); float a=smoothstep(.62,.82,d)*smoothstep(1.,.86,d)+smoothstep(.3,0.,d)*step(vF,.25)*1.5; gl_FragColor=vec4(mix(vec3(.86,.92,.97),vec3(.4,.48,.62),uN),a*vA*.8); }`);
  return { kare(t, x, y0, z, d, cam, n) { const v = HU.uYg.value > .02; y.visible = v; if (s) s.visible = v; if (!v) return; U.uT.value = t % 3600; U.uC.value.set(x, y0, z); U.uK.value = clamp(d / 100, .35, 2.2); U.uKam.value.copy(cam.position); U.uN.value = n; } };
}
