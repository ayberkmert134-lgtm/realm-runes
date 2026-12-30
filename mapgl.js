/* Realm & Runes — dünya haritasının zemini: iklim kuşakları, ışık alan arazi, dalgalı su (WebGL2) */
(function () {
const E = window.E, HS = 40, SQ = .8, HW = Math.sqrt(3) * HS, RY = 1.5 * HS * SQ, OUT = 7, TX = 6, MG = window.MapGL = { ok: false };
const cx = (x, y) => HW * (x + .5 * (y & 1)), cy = y => -RY * y, ss = (a, b, v) => { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
/* iklim: kuzey karlı, güney çöl, arada yer yer sonbahar. Yalnız görünüştür, kuralları etkilemez */
const BC = {}; MG.bio = (x, y, s) => { const k = x + '_' + y + '_' + s; if (BC[k]) return BC[k]; const n1 = E.smooth(x + 210, y + 130, s + 21, 8), n2 = E.smooth(x + 170, y + 190, s + 22, 8), n3 = E.smooth(x + 230, y + 90, s + 23, 6), la = y / E.RAD, sn = ss(.4, .56, la + (n1 - .5) * .75), sd = ss(.4, .56, -la + (n2 - .5) * .75); return BC[k] = [sn, sd, ss(.68, .84, n3) * (1 - sn) * (1 - sd)]; };
/* altıgen başına iklim harfi: s kar, d çöl, a sonbahar, g yeşil. Sınırda karışık */
MG.kind = (x, y, s) => { const b = MG.bio(x, y, s), h = .3 + E.hash(x, y, 77) * .4; return b[0] > h ? 's' : b[1] > h ? 'd' : b[2] > h ? 'a' : 'g'; };
function fields(seed) {
  const R = E.RAD + OUT, W = Math.ceil(2 * HW * R / TX), H = Math.ceil(2 * RY * R / TX), f = new Float32Array(W * H * 8), wt = new Float32Array(W * H), rr = Math.ceil(66 / TX), s2 = 27 * 27;
  for (let y = -R; y <= R; y++) for (let x = -R - 1; x <= R; x++) { const inn = E.inW(x, y), T = inn ? E.tile(x, y, seed) : { k: 'lake' }, b = MG.bio(x, y, seed), v = [T.k === 'lake' ? 1 : 0, T.k === 'wood' ? 1 : 0, T.k === 'mount' ? 1 : 0, T.k === 'hill' ? 1 : 0, b[0], b[1], b[2], T.k === 'npc' ? 1 : 0], X = (cx(x, y) + HW * R) / TX, Y = (cy(y) + RY * R) / TX;
    for (let j = Math.max(0, Math.floor(Y - rr)); j <= Math.min(H - 1, Y + rr); j++) for (let i = Math.max(0, Math.floor(X - rr)); i <= Math.min(W - 1, X + rr); i++) { const dx = (i + .5 - X) * TX, dy = (j + .5 - Y) * TX / SQ * .92, w = Math.exp(-(dx * dx + dy * dy) / s2); if (w < .004) continue; const o = j * W + i; wt[o] += w; for (let q = 0; q < 8; q++) if (v[q]) f[o * 8 + q] += v[q] * w; } }
  const a = new Uint8Array(W * H * 4), b = new Uint8Array(W * H * 4); for (let o = 0; o < W * H; o++) { const w = 255 / (wt[o] || 1), z = wt[o] < .01; for (let q = 0; q < 4; q++) { a[o * 4 + q] = z ? (q ? 0 : 255) : f[o * 8 + q] * w; b[o * 4 + q] = z ? 0 : f[o * 8 + 4 + q] * w; } }
  return { W, H, a, b, sx: HW * R, sy: RY * R };
}
function noise() { const N = 256, d = new Uint8Array(N * N * 4), oct = (sd, b, o, rg) => { const s = new Float32Array(N * N); let am = 1, tt = 0; for (let q = 0; q < o; q++) { const k = b << q, g = new Float32Array(k * k); for (let i = 0; i < k * k; i++) g[i] = E.hash(i % k, Math.floor(i / k), sd + q * 7); for (let y = 0; y < N; y++) { const v = y / N * k, y0 = Math.floor(v), fy = v - y0, uy = fy * fy * (3 - 2 * fy), A = y0 % k * k, B = (y0 + 1) % k * k; for (let x = 0; x < N; x++) { const u = x / N * k, x0 = Math.floor(u), fx = u - x0, ux = fx * fx * (3 - 2 * fx), p = x0 % k, r = (x0 + 1) % k; let z = (g[A + p] * (1 - ux) + g[A + r] * ux) * (1 - uy) + (g[B + p] * (1 - ux) + g[B + r] * ux) * uy; if (rg) z = 1 - Math.abs(z * 2 - 1); s[y * N + x] += z * am; } } tt += am; am *= .5; } let mn = 9, mx = -9; for (let i = 0; i < N * N; i++) { mn = Math.min(mn, s[i]); mx = Math.max(mx, s[i]); } return s.map(v => (v - mn) / (mx - mn) * 255); };
  const c = [oct(3, 4, 5), oct(40, 8, 5), oct(80, 5, 4, 1), oct(120, 32, 3)]; for (let i = 0; i < N * N; i++) for (let q = 0; q < 4; q++) d[i * 4 + q] = c[q][i]; return d; }
const VS = `#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const FS = `#version 300 es
precision highp float;uniform vec4 C;uniform vec4 F;uniform vec2 R;uniform float T;uniform float G;uniform sampler2D A;uniform sampler2D B;uniform sampler2D N;out vec4 o;
vec2 uv(vec2 p){return (p+F.xy)/(2.*F.xy);}
float rel(vec2 p,vec4 a){vec4 q=texture(N,p/310.),r=texture(N,p/83.);return q.r*.9+r.g*.16+a.b*1.5+a.a*(.55+.55*r.r)+a.g*.12;}
void main(){
vec2 p=C.xy+(gl_FragCoord.xy-.5*R)*vec2(1.,-1.)/C.z;
vec4 n1=texture(N,p/410.),n2=texture(N,p/97.),n3=texture(N,p/29.);
vec2 wp=(n2.rg-.5)*26.+(n1.gr-.5)*16.+(n3.rg-.5)*5.;
vec4 a=texture(A,uv(p+wp)),b=texture(B,uv(p+wp*1.9));
float s=a.r+(n3.r-.5)*.05;
vec2 L=vec2(-4.6,-3.4);float h0=rel(p,a),h1=rel(p+L,texture(A,uv(p+wp+L)));float li=clamp((h0-h1)*1.25,-.3,.3);
/* kara */
float m=n1.r*.55+n2.g*.45;
vec3 gr=mix(vec3(.42,.61,.23),vec3(.62,.75,.33),smoothstep(.25,.78,m));gr=mix(gr,vec3(.50,.68,.26),n3.a*.3);gr+=vec3(.10,.09,-.02)*smoothstep(.66,.86,n2.b)*.4;
vec3 au=mix(vec3(.72,.62,.29),vec3(.87,.75,.41),smoothstep(.25,.75,m));au=mix(au,vec3(.80,.55,.27),smoothstep(.62,.85,n2.r)*.32);
float rp=sin((p.y*1.25+p.x*.35)*.36+n2.r*13.+n1.g*9.);vec3 sa=mix(vec3(.84,.65,.38),vec3(.97,.84,.57),smoothstep(.2,.8,m));sa*=1.+.055*rp;sa=mix(sa,vec3(.79,.54,.32),smoothstep(.66,.85,n1.g)*.5);
vec3 sw=mix(vec3(.85,.91,.97),vec3(.975,.985,1.),smoothstep(.2,.62,m+n3.g*.08));sw=mix(sw,vec3(.70,.77,.74),smoothstep(.76,.86,n2.b*.65+n3.r*.35)*.4);
float kn=n2.g*.5-.25;float au1=smoothstep(.36,.62,b.b+kn*.8),sd1=smoothstep(.38,.60,b.g+kn*.8),sn1=smoothstep(.40,.58,b.r+kn*.8);
vec3 c=mix(gr,au,au1);c=mix(c,sa,sd1);c=mix(c,sw,sn1);
c*=1.-.26*smoothstep(.25,.9,a.g)*(1.-.45*sn1);
vec3 rk=mix(vec3(.44,.42,.38),vec3(.66,.63,.57),n2.g);rk=mix(rk,vec3(.72,.49,.31),sd1);rk=mix(rk,vec3(.70,.77,.85),sn1);c=mix(c,rk,smoothstep(.30,.75,a.b+kn*.5)*.72);
vec3 dt=mix(vec3(.55,.42,.26),vec3(.70,.56,.36),n3.g);dt=mix(dt,vec3(.62,.60,.58),sn1);c=mix(c,dt,smoothstep(.62,.95,b.a+kn*.6)*.62);
c*=1.+li*vec3(1.04,1.,.88)*(1.-.45*sn1);
c*=.965+.07*n3.a;
/* kumsal */
float be=smoothstep(.28,.42,s);vec3 bc=mix(vec3(.94,.84,.60),vec3(.86,.92,.97),sn1);bc*=.93+.12*n3.a;c=mix(c,bc,be*(1.-smoothstep(.0,.6,a.b)));c*=1.-.16*smoothstep(.44,.50,s);
/* su */
float w=smoothstep(.492,.512,s);
if(w>0.){float dp=smoothstep(.5,1.,s);vec3 wc=mix(vec3(.42,.83,.79),vec3(.16,.64,.74),smoothstep(0.,.42,dp));wc=mix(wc,vec3(.09,.45,.66),smoothstep(.35,1.,dp));wc=mix(wc,wc*vec3(.86,.96,1.10)+vec3(.03,.05,.07),sn1);
vec2 q=p/70.;float k1=texture(N,q+vec2(T*.018,T*.011)).b,k2=texture(N,q*1.37+vec2(-T*.014,T*.017)).b;float ca=smoothstep(.80,.97,max(0.,min(k1,k2)+.22*max(k1,k2)));wc+=vec3(.55,.75,.72)*ca*(.42-.18*dp);
float wv=texture(N,p/150.+vec2(T*.010,-T*.006)).r-texture(N,(p+L)/150.+vec2(T*.010,-T*.006)).r;wc*=1.+clamp(wv*1.1,-.14,.16);
float gl=texture(N,p/19.+vec2(T*.05,T*.03)).a*texture(N,p/23.-vec2(T*.04,-T*.05)).a;wc+=vec3(1.,.97,.85)*smoothstep(.60,.74,gl)*.55;
float sh=s-.5;float fo=0.;for(int i=0;i<2;i++){float f=fract(T*.11+float(i)*.5+n1.g*.6);float e=.012+(1.-f)*.135;fo+=smoothstep(.016,.0,abs(sh-e+(n3.r-.5)*.035))*sin(f*3.1416)*.75;}fo+=smoothstep(.028,.006,sh+(n3.g-.5)*.02);wc=mix(wc,vec3(1.),clamp(fo,0.,.92));c=mix(c,wc,w);}
/* altıgen çizgisi */
if(G>0.){vec2 q=vec2(p.x,p.y/${SQ.toFixed(2)}),r=vec2(${HW.toFixed(5)},${(3 * HS).toFixed(1)}),g1=mod(q+r*.5,r)-r*.5,g2=mod(q,r)-r*.5,g=dot(g1,g1)<dot(g2,g2)?g1:g2;g=abs(g);float e=${(HW / 2).toFixed(5)}-max(g.x,dot(g,vec2(.5,.8660254)));float px=1.1/C.z;float l=1.-smoothstep(.35,.35+px+.7,e);vec3 lc=mix(vec3(.10,.16,.05),vec3(.25,.35,.5),sn1);c=mix(c,mix(lc,vec3(1.),w),l*G*(w>.5?.13:.24));}
/* bulut gölgesi */
float cl=texture(N,p/1150.+vec2(T*.0042,T*.0014)).r*.7+texture(N,p/520.+vec2(T*.0055,.3)).g*.3;c*=1.-.13*smoothstep(.50,.66,cl);c*=1.+.05*smoothstep(.42,.30,cl);
/* dünyanın kenarı */
vec2 ed=abs(p)-vec2(F.z,F.w);float eo=max(ed.x,ed.y);c=mix(c,vec3(.80,.89,.94),smoothstep(60.,300.,eo)*.75);
o=vec4(c,1.);}`;
let gl, pr, U = {}, tA, tB, seed = null, FD, cv;
const tex = (i, f, d, w, h, rep) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, d); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); if (rep) gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, rep ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(k => gl.texParameteri(gl.TEXTURE_2D, k, rep ? gl.REPEAT : gl.CLAMP_TO_EDGE)); return t; };
function setup() { pr = window.Anim.prog(gl, VS, FS); gl.useProgram(pr); 'CFRTGABN'.split('').forEach(k => U[k] = gl.getUniformLocation(pr, k)); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const l = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0); tex(2, 0, MG.nz = MG.nz || noise(), 256, 256, 1); gl.uniform1i(U.A, 0); gl.uniform1i(U.B, 1); gl.uniform1i(U.N, 2); seed = null; MG.ok = true; }
MG.init = c => { cv = c; try { gl = c.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' }); if (!gl) return; setup(); c.addEventListener('webglcontextlost', e => { e.preventDefault(); MG.ok = false; }); c.addEventListener('webglcontextrestored', () => { try { setup(); } catch (e) {} }); } catch (e) { console.warn('harita', e.message); MG.ok = false; } };
let last = ''; MG.draw = (cam, w, h, d, t, sd, live) => {
  if (!MG.ok) return false; if (seed !== sd) { seed = sd; const t0 = performance.now(); FD = fields(sd); MG.ms = performance.now() - t0; tex(0, 0, FD.a, FD.W, FD.H); tex(1, 0, FD.b, FD.W, FD.H); last = ''; }
  const q = window.Anim.q, k = Math.min(d, window.Anim.gs === 'd' ? .75 : [1.6, 1.15, .9][q] || 1), W = Math.round(w * k), H = Math.round(h * k); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; last = ''; }
  const id = live ? '' : [cam.x, cam.y, cam.z].join(); if (id && id === last) return true; last = id;
  gl.viewport(0, 0, W, H); gl.uniform4f(U.C, cam.x, cam.y, cam.z * k, 0); gl.uniform4f(U.F, FD.sx, FD.sy, HW * (E.RAD + .8), RY * (E.RAD + .8)); gl.uniform2f(U.R, W, H); gl.uniform1f(U.T, live ? t % 4000 : 8); gl.uniform1f(U.G, Math.max(0, Math.min(1, (cam.z - .42) / .4))); gl.drawArrays(gl.TRIANGLES, 0, 3); return true;
};
})();
