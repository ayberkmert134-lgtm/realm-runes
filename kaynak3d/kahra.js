/* Realm & Runes — gerçekçi kahraman: gövde + takılı eşyalar (silah, miğfer, zırh, kalkan, çizme, tılsım, at) aynı iskelette */
import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Kalabalik, yukleModel } from './canli.js';
import { OTS } from './harita.js';
const C = {}, al = (id, v) => C[id] ||= yukleModel(id + '.bin?v=' + v).catch(e => { delete C[id]; throw e; }), DK = {}, doku = (id, v) => DK[id] ||= new Promise((a, b) => { const i = new Image(); i.onload = () => { const t = new T.Texture(i); t.colorSpace = T.NoColorSpace; t.flipY = false; t.anisotropy = 4; t.premultiplyAlpha = false; t.needsUpdate = true; a(t); }; i.onerror = () => { delete DK[id]; b(new Error('doku ' + id)); }; i.src = id + '.webp?v=' + v; });
let env = null; export const ortam = re => env ||= new T.PMREMGenerator(re).fromScene(new RoomEnvironment(), .03).texture;
/* takım renkleri: Kuzgun, Hilal, Orman, Volkan, Buzul, Aslan, Akıncı, Fırtına, Engerek, Gece */
export const TKR3 = ['#33456f', '#1f8f88', '#3f7f34', '#b5371a', '#4f9cc4', '#b8892a', '#8c2a20', '#5c49b8', '#6a9f22', '#5c2a86'].map(h => new T.Color(h)), PRL = ['#7fb4ff', '#58ffe6', '#8dff6a', '#ff7a2a', '#9fe6ff', '#ffd257', '#ff5a3a', '#b79cff', '#c8ff4a', '#d07aff'];
/* eq: h.eq dizisi [silah, miğfer, zırh, kalkan, çizme, tılsım, at, yadigâr] */
export class Kahra { constructor(sc, v, ad) { this.sc = sc; this.v = v; this.ad = ad; this.P = {}; this.hazir = 0; this.kl = 'dur'; this.t = 0; this.b = 0; this.key = null; this.R = new T.Group(); sc.add(this.R); this.cag = 0; }
  parca(M, an, o) { const m = { ...M, tb: an.tb, nb: an.H.nb, fr: an.H.fr, H: { ...M.H, clip: an.H.clip } }, k = new Kalabalik(m, { max: 1, g: 1, ...o }); this.R.add(k.mesh); return k; }
  async giy(eq) { const e = eq || [], key = e.slice(0, 7).join(); if (key === this.key) return; this.key = key; const cg = ++this.cag, v = this.v, ad = this.ad, t = i => e[i] ? +e[i][1] - 1 : -1, st = i => e[i] && e[i][2] != null ? +e[i][2] : -1, yay = e[0] && e[0][0] === 'y', kal = t(3) >= 0 && !yay, AN = 'gan' + (yay ? 'y' : kal ? 'i' : 'n');
    const L = [['g' + ad, 'g']]; if (e[0]) L.push(['g' + e[0][0] + t(0), 0]); if (t(1) >= 0) L.push(['gh' + ad + t(1), 1]); if (t(2) >= 0) L.push(['ga' + ad + t(2), 2]); if (kal) L.push(['gs' + t(3), 3]); if (t(4) >= 0) L.push(['gt' + ad + t(4), 4]); if (t(5) >= 0) L.push(['gm' + ad + t(5), 5]);
    const at = t(6) >= 0 ? al('ec' + [2, 0, 0, 0][t(6)], v) : null; const [an, tU, ...ms] = await Promise.all([al(AN, v), doku('g' + ad, v), ...L.map(([id]) => al(id, v).catch(x => { console.warn(id, x); return null; }))]); const am = at && await at.catch(() => null); const ek = {}; await Promise.all(ms.map(async (M, i) => { if (M && M.H.tx) ek[i] = await doku(M.H.tx, v); })); if (cg !== this.cag) return;
    const N = []; ms.forEach((M, i) => { if (!M) return; const [id, s] = L[i]; if (s === 'g') { const G = M.H.gr, mg = t(1) >= 0; for (const g in G) { if (g === 'sac' && mg || g === 'sacm' && !mg || g === 'ciz' && t(4) >= 0) continue; const k = this.parca(M, an, { tU, ar: G[g] }); k.set = Math.max(st(2), -1); N.push(k); } } else { const k = this.parca(M, an, { tU: ek[i] || (s === 4 ? tU : null), gl: st(s) < 0 ? '#ffb347' : PRL[st(s)] }); k.set = st(s); N.push(k); } });
    for (const k of this.L || []) { this.R.remove(k.mesh); k.mesh.geometry.dispose(); k.mesh.material.dispose(); } this.L = N; if (this.at) { this.R.remove(this.at.mesh); this.at = null; } if (am) { this.at = new Kalabalik(am, { max: 1, boya: 1, kb: .012, ts: OTS, kad: 0 }); this.at.set = st(6); this.R.add(this.at.mesh); } this.H = an.H; this.hazir = 1; }
  oyna(k) { if (!this.H || !this.H.clip[k]) return; this.k0 = this.kl; this.t0 = this.t; this.kl = k; this.t = 0; this.b = 1; }
  sure(k) { return this.H.clip[k][2]; }
  /* dt ilerlet, (x,y,z) konumunda çiz; renk: kumaş rengi (takımı olmayan parçalarda) */
  ciz(dt, x, y, z, a, s, renk, f = 0) { if (!this.hazir) return false; this.t += dt; if (this.kl !== 'dur' && !this.H.clip[this.kl][3] && this.kl !== 'ol' && this.t > this.sure(this.kl)) this.oyna('dur'); this.b = Math.max(0, this.b - dt / .22); for (const k of this.L) { const c = k.set >= 0 ? TKR3[k.set] : renk; k.bas(); k.ekle(x, y, z, a, s, this.kl, this.t, this.k0 || 'dur', this.t0 || 0, this.b, [c.r, c.g, c.b], f); k.son(); }
    if (this.at) { const c = this.at.set >= 0 ? TKR3[this.at.set] : renk; this.at.bas(); this.at.ekle(x + this.ax * s, y, z + this.az * s, a + (this.aa || 0), s * .86, 'dur', this.t + 1, 'dur', 0, 0, [c.r, c.g, c.b], 0); this.at.son(); } return true; }
  /* dışarıdan yönetilen hareket (savaş) */
  cizA(x, y, z, a, s, kl, t, k0, t0, b, renk) { if (!this.hazir) return false; const c0 = this.H.clip; if (!c0[kl]) kl = 'dur'; if (!c0[k0]) k0 = kl; for (const k of this.L) { const c = k.set >= 0 ? TKR3[k.set] : renk; k.bas(); k.ekle(x, y, z, a, s, kl, t, k0, t0, b, [c.r, c.g, c.b], 0); k.son(); } if (this.at) this.at.mesh.visible = false; return true; }
  sakla() { for (const k of this.L || []) k.mesh.visible = false; if (this.at) this.at.mesh.visible = false; }
  ax = .72; az = -.95; aa = .5; goster(o) { this.R.visible = o; } }
/* eşyası bilinmeyen kahramanların hazır kuşamı */
export const ONAYAR = { '0m': ['b20', 'h20', 'a30', 's20', 't20', 'm10'], '0f': ['k20', null, 'a20', 's30', 't30', 'm20'], '1m': ['k35', null, 'a35', null, 't35', 'm15'], '1f': ['y31', null, 'a21', null, 't21', 'm31'], '2m': ['b22', null, 'a12', 's22', 't12', 'm22'], '2f': ['y22', null, 'a32', null, 't22', 'm32'] };
export const kusam = ad => { const G = window.G, h = G && G.hero && G.hero(), p = h && G.P && G.P[G.uid]; return h && p && ad === p.tr + 'mf'[h.g] ? h.eq || [] : ONAYAR[ad]; };
