/* Realm & Runes — giriş ekranı: canlı manzara (su, bulut, duman, rün ışıkları), uçan ejder ve kıvılcımlar */
(function () {
const W = 1449, H = 1080, $ = i => document.getElementById(i), art = window.art || (n => 'art/' + n + '.webp'), TAU = Math.PI * 2;
const FS = `precision highp float;varying vec2 v;uniform sampler2D s,m;uniform float t;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.1+7.)*.3+n(p*4.3+3.)*.15;}
vec3 M(vec2 u,float k){return texture2D(m,vec2((clamp(u.x,.004,.996)+k)/3.,u.y)).rgb;}
void main(){vec2 u=v;vec3 a=M(u,0.);vec3 e=M(u,1.);float g=M(u,2.).r;
 /* gemiler yaylanır */ float ph=u.x>.72?0.:1.9;u.y-=(sin(t*.95+ph)*.0052)*g;u.x-=(u.y-.66)*sin(t*.7+ph)*.035*g;
 /* ağaç ve bayrak */ float b=a.b;if(u.y<.14){u.x+=sin(t*6.-u.x*210.)*.0016*b*3.;u.y+=sin(t*6.-u.x*190.)*.002*b*3.;}else u.x+=(sin(t*1.15+u.y*7.)+.5*sin(t*2.3+u.y*19.))*.0055*b;
 /* su */ float w=a.r;u.x+=w*(sin(u.y*150.+t*1.7)*.0016+sin(u.y*71.-t*1.2+u.x*23.)*.0015);u.y+=w*sin(u.x*58.+t*1.4+u.y*40.)*.0016;
 /* bulut, sis, duman kendi yönünde akar */ float q=a.g;vec2 d=vec2(.052,.006);if(u.x>.88&&u.y<.27)d=vec2(.022,-.05);else if(u.y>.38)d=vec2(-.04,.002);
 vec2 wr=vec2(n(u*7.+t*.05),n(u*7.+9.-t*.04))-.5;float f=fract(t*.045),f2=fract(f+.5);
 vec3 c=mix(texture2D(s,u-d*q*(f-.5)+wr*.012*q).rgb,texture2D(s,u-d*q*(f2-.5)+wr*.012*q).rgb,abs(f-.5)*2.);
 /* sudaki pırıltı */ float sp=n(vec2(u.x*95.+t*.9,u.y*330.-t*1.3))*n(vec2(u.x*60.-t*.7,u.y*210.+t));c+=w*smoothstep(.52,.8,sp)*mix(vec3(.35,.42,.45),vec3(.75,.55,.32),smoothstep(.45,.95,u.x))*.85;
 /* yamaçlardan süzülen sis */ float ms=smoothstep(.47,.6,u.y)*smoothstep(.78,.64,u.y)*max(q,w*.45);c=mix(c,vec3(.62,.62,.6),ms*smoothstep(.42,.8,fb(vec2(u.x*5.-t*.06,u.y*13.+t*.015)))*.42);
 /* rünler, taşlar, lav */ float pu=.5+.5*sin(t*1.6+v.x*11.+v.y*5.);c+=vec3(.12,.75,.85)*e.r*(.12+.55*pu*pu);
 float fl=.55+.45*n(vec2(t*3.2,v.x*3.));c+=vec3(1.,.42,.08)*e.g*(.04+.38*fl);
 vec2 vk=(v-vec2(.906,.262))*vec2(1.34,1.);c+=vec3(1.,.42,.12)*exp(-dot(vk,vk)*190.)*(.08+.22*fl);
 /* altın harflerden geçen parıltı */ float z=v.x*1.25+v.y*.55-mod(t*.42,4.4)+.25;c+=vec3(1.,.9,.6)*e.b*(exp(-z*z*210.)*.75+exp(-z*z*24.)*.14);
 gl_FragColor=vec4(c,1.);}`;
let gs, ge, hzr = false, x = null, U = {}, ok = 0, im = {}, run = 0, last = 0, t0 = 0, K = [], F = [], shown = false; const load = n => new Promise(r => { const i = new Image(); i.onload = () => { im[n] = i; r(i); }; i.onerror = () => r(null); i.src = art(n); });
function gl() {
  x = gs.getContext('webgl', { antialias: false, depth: false, alpha: false }); if (!x) return; const P = x.createProgram(); for (const [ty, src] of [[x.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0.,1.);}'], [x.FRAGMENT_SHADER, FS]]) { const o = x.createShader(ty); x.shaderSource(o, src); x.compileShader(o); if (!x.getShaderParameter(o, x.COMPILE_STATUS)) { console.warn('giriş', x.getShaderInfoLog(o)); x = null; return; } x.attachShader(P, o); }
  x.linkProgram(P); x.useProgram(P); x.bindBuffer(x.ARRAY_BUFFER, x.createBuffer()); x.bufferData(x.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), x.STATIC_DRAW); const l = x.getAttribLocation(P, 'p'); x.enableVertexAttribArray(l); x.vertexAttribPointer(l, 2, x.FLOAT, false, 0, 0);
  [im.g_sahne, im.g_maske].forEach((i, k) => { x.activeTexture(x.TEXTURE0 + k); x.bindTexture(x.TEXTURE_2D, x.createTexture()); for (const [a, b] of [[x.TEXTURE_WRAP_S, x.CLAMP_TO_EDGE], [x.TEXTURE_WRAP_T, x.CLAMP_TO_EDGE], [x.TEXTURE_MIN_FILTER, x.LINEAR], [x.TEXTURE_MAG_FILTER, x.LINEAR]]) x.texParameteri(x.TEXTURE_2D, a, b); x.texImage2D(x.TEXTURE_2D, 0, x.RGB, x.RGB, x.UNSIGNED_BYTE, i); });
  x.uniform1i(x.getUniformLocation(P, 's'), 0); x.uniform1i(x.getUniformLocation(P, 'm'), 1); U.t = x.getUniformLocation(P, 't');
}
let spr; const dot = () => { if (spr) return spr; spr = document.createElement('canvas'); spr.width = spr.height = 32; const g = spr.getContext('2d'), r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, '#fff6cf'); r.addColorStop(.18, '#ffc05a'); r.addColorStop(.45, 'rgba(255,112,24,.42)'); r.addColorStop(1, 'rgba(255,80,10,0)'); g.fillStyle = r; g.fillRect(0, 0, 32, 32); return spr; };
/* kıvılcımlar: yanardağdan ve ekranın altından yükselir */
const born = (h, any) => { const v = Math.random() < .22; return v ? { x: 1300 + Math.random() * 40, y: 280, vx: (Math.random() - .3) * 34, vy: -40 - Math.random() * 60, r: 5 + Math.random() * 7, l: 2 + Math.random() * 2, a: 0, g: 16 } : { x: Math.random() * W, y: any ? Math.random() * h : h + 20, vx: (Math.random() - .5) * 26, vy: -46 - Math.random() * 90, r: 6 + Math.random() * 15, l: 5 + Math.random() * 9, a: 0, g: -2 }; };
function embers(g, dt, h) { while (K.length < 46) K.push(born(h, !K.full)); K.full = 1; g.globalCompositeOperation = 'lighter'; const s = dot(); for (let i = 0; i < K.length; i++) { const p = K[i]; p.a += dt; if (p.a > p.l || p.y < -30) { K[i] = born(h); continue; } p.vy += p.g * dt; p.x += (p.vx + Math.sin(p.a * 2.1 + i) * 22) * dt; p.y += p.vy * dt; const z = Math.min(1, p.a * 3, (p.l - p.a) * 1.4), w = p.r * (1 + .25 * Math.sin(p.a * 13 + i)); g.globalAlpha = Math.max(0, z) * .9; g.save(); g.translate(p.x, p.y); g.rotate(Math.atan2(p.vy, p.vx + Math.sin(p.a * 2.1 + i) * 22)); g.drawImage(s, -w * 1.5, -w * .72, w * 3, w * 1.44); g.restore(); } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
/* ejder: iki kanat omuzdan çırpar, gövde yaylanır, arada alev püskürtür */
function dragon(g, t, dt) {
  const i = im.g_ejder; if (!i) return; const cy = t * 3.1, glide = Math.max(0, Math.sin(t * .37)) > .8 ? .25 : 1, fl = (.5 - .5 * Math.cos(cy)) * glide, X = 984 + 22 + Math.sin(t * .31) * 40, Y = 54 + Math.sin(t * .53) * 15 - Math.sin(cy) * 6 * glide, z = 1 + Math.sin(t * .31 + .6) * .05, rot = Math.cos(t * .31) * .05;
  g.save(); g.translate(X + 185, Y + 140); g.rotate(rot); g.scale(z, z); g.translate(-185, -140);
  const wing = (k, hx, hy, s) => { g.save(); g.translate(hx, hy); g.rotate(s * fl * .42); g.scale(1 - fl * .1, 1 - fl * .62); g.translate(-hx, -hy); g.drawImage(i, 0, k * 222, 346, 222, 0, 0, 346, 222); g.restore(); };
  wing(0, 163, 122, -1); g.drawImage(i, 0, 444, 346, 222, 0, 0, 346, 222); wing(1, 206, 124, 1);
  /* ağız: gövdenin içinde (112,150) */ const br = t % 11; if (br > 7.6 && br < 9 && F.length < 70) for (let q = 0; q < 2; q++) F.push({ x: 114, y: 154, vx: -120 - Math.random() * 70, vy: 44 + Math.random() * 40, a: 0, l: .5 + Math.random() * .35 });
  if (F.length) { g.globalCompositeOperation = 'lighter'; const s = dot(); F = F.filter(p => { p.a += dt; if (p.a > p.l) return false; p.x += p.vx * dt; p.y += p.vy * dt; const k = p.a / p.l, r = 7 + k * 30; g.globalAlpha = (1 - k) * .75; g.drawImage(s, p.x - r, p.y - r, r * 2, r * 2); return true; }); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
  g.restore();
}
function size() { const w = ge.clientWidth, d = Math.min(2, devicePixelRatio || 1), h = ge.parentNode.scrollHeight; if (!w) return false; const a = Math.round(w * d), b = Math.round(w * H / W * d), c = Math.round(h * d); if (gs.width !== a || gs.height !== b) { gs.width = a; gs.height = b; if (x) x.viewport(0, 0, a, b); } ge.style.height = h + 'px'; if (ge.width !== a || ge.height !== c) { ge.width = a; ge.height = c; } return a / W; }
const still = () => document.body.classList.contains('no-anim') || matchMedia('(prefers-reduced-motion: reduce)').matches;
function frame(ts) {
  const ob = $('ob'); if (!ob || ob.hidden) { run = 0; return; } requestAnimationFrame(frame); if (document.hidden || ts - last < 31) return; const s0 = still(); if (s0 && run === 2) return; const dt = Math.min(.08, (ts - last) / 1000 || .03); last = ts; t0 += dt; const k = size(); if (!k) return;
  if (x && !x.isContextLost()) { x.uniform1f(U.t, t0 + 3); x.drawArrays(x.TRIANGLE_STRIP, 0, 4); } const g = ge.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, ge.width, ge.height); g.setTransform(k, 0, 0, k, 0, 0); if (ob.scrollTop < ge.clientWidth * H / W) dragon(g, t0, dt); if (!s0) embers(g, dt, ge.height / k); if (!shown) { shown = true; ob.classList.add('hz'); } run = s0 && hzr ? 2 : 1;
}
const G = window.Giris = { start() { if (run) return; run = 1; requestAnimationFrame(frame); }, async mount() { const e = $('ob') && $('ob').querySelector('.in'); if (!e || gs) return; gs = document.createElement('canvas'); gs.id = 'gs'; ge = document.createElement('canvas'); ge.id = 'ge'; for (const c of [gs, ge]) c.setAttribute('aria-hidden', 'true'); e.prepend(gs, ge); await Promise.all(['g_sahne', 'g_maske', 'g_ejder'].map(load)); if (im.g_sahne && im.g_maske) { try { gl(); } catch (q) { x = null; } gs.addEventListener('webglcontextlost', q => { q.preventDefault(); x = null; gs.hidden = true; }); if (!x) gs.hidden = true; } hzr = true; if (run === 2) run = 1; G.start(); addEventListener('resize', () => { if (run === 2) run = 1; }); } };
G.mount();
})();
