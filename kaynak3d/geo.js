/* Realm & Runes 3B köy — geometri ustası: parçaları tek örgüde biriktirir */
import * as T from 'three';
export const rnd = s => { let a = (s * 2654435761) >>> 0 || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const CC = new Map(), tc = new T.Color();
export const col = h => { if (Array.isArray(h)) return h; let c = CC.get(h); if (!c) { tc.set(h); CC.set(h, c = [tc.r, tc.g, tc.b]); } return c; };
export const mix = (a, b, t) => { a = col(a); b = col(b); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
const V = (x, y, z) => new T.Vector3(x, y, z), sm = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const ICO = {}; const ico = d => ICO[d] || (ICO[d] = (() => { const g = new T.IcosahedronGeometry(1, d).attributes.position, o = []; for (let i = 0; i < g.count; i++) o.push([g.getX(i), g.getY(i), g.getZ(i)]); return o; })());
export class Geo {
  constructor(seed = 1) { this.p = []; this.n = []; this.c = []; this.a = []; this.r = rnd(seed); this.m = new T.Matrix4(); this.st = []; this.fires = []; this.smokes = []; this.lamps = []; this.ao = 1; this.kind = 0; this.em = 0; this.top = 0; }
  push(x = 0, y = 0, z = 0, ry = 0, s = 1, rx = 0, rz = 0) { this.st.push(this.m.clone()); const q = new T.Matrix4().compose(V(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), Array.isArray(s) ? V(...s) : V(s, s, s)); this.m.multiply(q); return this; }
  pop() { this.m = this.st.pop(); return this; }
  at(x, y, z) { return V(x, y, z).applyMatrix4(this.m); }
  j(c, k) { c = col(c); if (!k) return c; const f = 1 + (this.r() - .5) * 2 * k, w = (this.r() - .5) * k * .35; return [c[0] * f * (1 + w), c[1] * f, c[2] * f * (1 - w)]; }
  /* üçgen: noktalar yerel, isteğe bağlı normal */
  tri(a, b, d, c, na, nb, nd, fx) {
    const P = [a, b, d].map(q => V(q[0], q[1], q[2]).applyMatrix4(this.m)); let N;
    if (na) { const m3 = new T.Matrix3().getNormalMatrix(this.m); N = [na, nb, nd].map(q => V(q[0], q[1], q[2]).applyMatrix3(m3).normalize()); }
    else { const f = P[1].clone().sub(P[0]).cross(P[2].clone().sub(P[0])); if (f.lengthSq() < 1e-12) return; f.normalize(); N = [f, f, f]; }
    for (let i = 0; i < 3; i++) { const q = P[i], y = q.y, k = this.ao && N[i].y < .75 ? .6 + .4 * sm(-.1, 1.5, y) : 1, cc = Array.isArray(c[0]) ? c[i] : c; this.p.push(q.x, q.y, q.z); this.n.push(N[i].x, N[i].y, N[i].z); this.c.push(cc[0] * k, cc[1] * k, cc[2] * k); this.a.push(this.em, fx ? fx[i] : 0, this.kind); if (y > this.top) this.top = y; }
  }
  quad(a, b, c, d, k, fx) { k = col(k); this.tri(a, b, c, k, 0, 0, 0, fx && [fx[0], fx[1], fx[2]]); this.tri(a, c, d, k, 0, 0, 0, fx && [fx[0], fx[2], fx[3]]); }
  /* kutu: taban ortası; tp üst daralma */
  box(x, y, z, w, h, d, c, o = {}) {
    const k = this.j(c, o.j ?? .05); if (o.ry || o.rx || o.rz) { this.push(x, y, z, o.ry || 0, 1, o.rx || 0, o.rz || 0); x = y = z = 0; }
    const tx = o.tp ?? 1, tz = o.tz ?? tx, a = w / 2, b = d / 2, A = [[x - a, y, z - b], [x + a, y, z - b], [x + a, y, z + b], [x - a, y, z + b], [x - a * tx, y + h, z - b * tz], [x + a * tx, y + h, z - b * tz], [x + a * tx, y + h, z + b * tz], [x - a * tx, y + h, z + b * tz]];
    this.quad(A[3], A[2], A[6], A[7], k); this.quad(A[1], A[0], A[4], A[5], k); this.quad(A[2], A[1], A[5], A[6], k); this.quad(A[0], A[3], A[7], A[4], k); this.quad(A[7], A[6], A[5], A[4], o.top ? col(o.top) : k); if (o.bot) this.quad(A[0], A[1], A[2], A[3], k);
    if (o.ry || o.rx || o.rz) this.pop();
  }
  beam(p, q, t, c, o = {}) { const d = V(q[0] - p[0], q[1] - p[1], q[2] - p[2]), L = d.length(), e = o.e || 0, m = new T.Matrix4().compose(V(...p), new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1)); this.st.push(this.m.clone()); this.m.multiply(m); if (o.n) this.cyl(0, -e, 0, t / 2, t / 2 * (o.tp || 1), L + 2 * e, o.n, c, { cap: 1 }); else this.box(0, -e, 0, t, L + 2 * e, o.d || t, c, { bot: 1, tp: o.tp }); this.pop(); }
  cyl(x, y, z, r0, r1, h, n, c, o = {}) {
    c = col(c); const s = o.smooth, R = o.rot || 0, dy = (r0 - r1) / (h || 1), P = (i, r, yy) => { const a = i / n * 6.2832 + R; return [x + Math.sin(a) * r, yy, z + Math.cos(a) * r]; };
    for (let i = 0; i < n; i++) { const k = o.j ? this.j(c, o.j) : c, a = P(i, r0, y), b = P(i + 1, r0, y), d = P(i + 1, r1, y + h), e = P(i, r1, y + h); if (s) { const A = i / n * 6.2832 + R, B = (i + 1) / n * 6.2832 + R, na = [Math.sin(A), dy, Math.cos(A)], nb = [Math.sin(B), dy, Math.cos(B)]; this.tri(a, b, d, k, na, nb, nb); if (r1) this.tri(a, d, e, k, na, nb, na); } else { this.tri(a, b, d, k); if (r1) this.tri(a, d, e, k); } if (o.cap && r1) this.tri(P(i, r1, y + h), P(i + 1, r1, y + h), [x, y + h, z], o.top ? col(o.top) : c); if (o.bot) this.tri(P(i + 1, r0, y), P(i, r0, y), [x, y, z], c); }
  }
  /* top: kaya, çalı, yaprak */
  ball(x, y, z, r, c, o = {}) { const q = ico(o.d ?? 1), rg = o.rough ?? 0, sy = o.sy ?? 1, sd = this.r() * 99, f = p => 1 + rg * (Math.sin(p[0] * 3.1 + sd) * Math.cos(p[1] * 2.7 + sd * 1.3) + Math.sin(p[2] * 3.7 - sd)); c = col(c); const c2 = o.c2 ? col(o.c2) : null; for (let i = 0; i < q.length; i += 3) { const v = [0, 1, 2].map(k => { const p = q[i + k], s = r * f(p); return [x + p[0] * s, y + p[1] * s * sy, z + p[2] * s]; }), k = c2 ? [0, 1, 2].map(k => mix(c, c2, (q[i + k][1] + 1) / 2)) : this.j(c, o.j ?? .06); if (o.smooth) this.tri(v[0], v[1], v[2], k, q[i], q[i + 1], q[i + 2], o.fx ? [o.fx, o.fx, o.fx] : 0); else this.tri(v[0], v[1], v[2], k, 0, 0, 0, o.fx ? [o.fx, o.fx, o.fx] : 0); } }
  /* döner yüzey (kubbe, çömlek): prof [[r,y],...] */
  lathe(x, y, z, prof, n, c, o = {}) { c = col(c); for (let q = 0; q < prof.length - 1; q++) { const [r0, y0] = prof[q], [r1, y1] = prof[q + 1], N = k => { const a = prof[Math.max(0, k - 1)], b = prof[Math.min(prof.length - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; }, n0 = N(q), n1 = N(q + 1); for (let i = 0; i < n; i++) { const A = i / n * 6.2832, B = (i + 1) / n * 6.2832, P = (a, r, yy) => [x + Math.sin(a) * r, y + yy, z + Math.cos(a) * r], M = (a, k) => [Math.sin(a) * k[0], k[1], Math.cos(a) * k[0]], kk = o.rib && i % 2 ? c.map(v => v * .86) : c; if (r0) this.tri(P(A, r0, y0), P(B, r0, y0), P(B, r1, y1), kk, M(A, n0), M(B, n0), M(B, n1)); if (r1) this.tri(P(A, r0, y0), P(B, r1, y1), P(A, r1, y1), kk, M(A, n0), M(B, n1), M(A, n1)); } } }
  /* kiremitli yamaç: alt kenar a-b, üst kenar d-c (dışa bakan yüz) */
  slope(a, b, c, d, rows, tw, k, o = {}) {
    const L = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t], sag = o.sag || 0, u = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]).cross(V(d[0] - a[0], d[1] - a[1], d[2] - a[2])).normalize(), up = (p, h) => [p[0] + u.x * h, p[1] + u.y * h, p[2] + u.z * h], th = o.th || .09;
    const at = (s, t) => { const p = L(L(a, b, s), L(d, c, s), t); return up(p, -sag * Math.sin(t * Math.PI)); };
    const kk = this.kind; this.kind = o.kind ?? 1;
    for (let r = 0; r < rows; r++) { const t0 = r / rows, t1 = Math.min(1, (r + 1.12) / rows), l0 = at(0, t0), l1 = at(1, t0), w = Math.hypot(l1[0] - l0[0], l1[1] - l0[1], l1[2] - l0[2]), n = Math.max(1, Math.round(w / tw)), off = r % 2 ? .5 : 0; for (let i = 0; i < n + (off ? 1 : 0); i++) { const s0 = Math.max(0, (i - off) / n), s1 = Math.min(1, (i + 1 - off) / n); if (s1 - s0 < .01) continue; const dr = (this.r() - .5) * .16 / rows, g = .015 / Math.max(1, w), p0 = up(at(s0 + g, Math.max(0, t0 + dr)), th * (1 + this.r() * .5)), p1 = up(at(s1 - g, Math.max(0, t0 + dr)), th * (1 + this.r() * .5)), p2 = up(at(s1 - g, t1), .01), p3 = up(at(s0 + g, t1), .01), cc = this.j(k, o.j ?? .13); this.quad(p0, p1, p2, p3, cc); const q0 = up(at(s0 + g, Math.max(0, t0 + dr)), -.03), q1 = up(at(s1 - g, Math.max(0, t0 + dr)), -.03); this.quad(q0, q1, p1, p0, cc.map(v => v * .62)); } }
    /* alt yüz */ this.quad(up(d, -.04), up(c, -.04), up(b, -.04), up(a, -.04), mix(k, '#1c120a', .55)); this.kind = kk;
  }
  /* beşik çatı: w boy (x), d en (z), h yükseklik; taşma e */
  gable(x, y, z, w, d, h, k, o = {}) { const e = o.e ?? .35, W = w / 2 + (o.ex ?? e), D = d / 2 + e, y0 = y - h * e / (d / 2), rows = o.rows || Math.max(4, Math.round(Math.hypot(D, h) / .42)), Y = y + h, tw = o.tw || .42, g = o.lift || 0; this.push(x, 0, z); this.slope([-W, y0, D], [W, y0, D], [W, Y, 0], [-W, Y, 0], rows, tw, k, o); this.slope([W, y0, -D], [-W, y0, -D], [-W, Y, 0], [W, Y, 0], rows, tw, k, o);
    const t = col(o.trim || '#5b3a1e'); for (const s of [-1, 1]) { for (const q of [-1, 1]) this.beam([s * (W + .03), y0 - .06, q * (D + .03)], [s * (W + .03), Y + .08, 0], .16, t, { d: .2 }); } this.beam([-W - .08, Y + .1, 0], [W + .08, Y + .1, 0], .2, t); this.pop(); }
  /* alınlık üçgeni */
  gfill(x, y, z, d, h, c, side) { const a = [x, y, z - d / 2], b = [x, y, z + d / 2], t = [x, y + h, z]; side > 0 ? this.tri(b, a, t, col(c)) : this.tri(a, b, t, col(c)); }
  /* kiremitli külah */
  croof(x, y, z, r, h, n, k, o = {}) { h *= o.kind === 3 ? 1.05 : 1.55; const r1 = o.r1 || 0, rows = o.rows || Math.max(3, Math.round(Math.hypot(r - r1, h) / .42)), kk = this.kind; this.kind = o.kind ?? 1; const pr = t => r1 + (r - r1) * (o.bell ? Math.pow(1 - t, o.kind === 3 ? 1.3 : 1.12) : 1 - t); for (let q = 0; q < rows; q++) { const t0 = q / rows, t1 = Math.min(1, (q + 1.1) / rows), ra = pr(t0) + .13, rb = pr(t1), m = Math.max(5, Math.round(n * (.35 + .65 * pr(t0) / r))), off = q % 2 ? .5 : 0; for (let i = 0; i < m; i++) { const A = (i + off) / m * 6.2832, B = (i + 1 + off) / m * 6.2832, P = (a, rr, yy) => [x + Math.sin(a) * rr, yy, z + Math.cos(a) * rr], dj = (this.r() - .5) * .05, c = this.j(k, o.j ?? .2), a0 = P(A, ra + dj, y + h * t0), b0 = P(B, ra + dj, y + h * t0); this.quad(a0, b0, P(B, rb, y + h * t1 + .02), P(A, rb, y + h * t1 + .02), c); this.quad(P(A, ra - .12, y + h * t0 - .08), P(B, ra - .12, y + h * t0 - .08), b0, a0, c.map(v => v * .5)); } } this.kind = kk; }
  done() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.setAttribute('fx', new T.Float32BufferAttribute(this.a, 3)); g.computeBoundingSphere(); return g; }
}
