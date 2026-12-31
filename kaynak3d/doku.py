# Realm & Runes 3B köy — dokular: yükseklik + renk boyanır, ışık içine pişirilir; hepsi döşenebilir (kenarsız)
import numpy as np, json, sys
from scipy import ndimage as nd
from PIL import Image
R=np.random.default_rng(7)
def nz(n,f0,p=1.6,ax=1.,ay=1.,seed=None):
    # döşenebilir gürültü: f0 = tekrar/kare, ax/ay = yön esnemesi (büyük = o yönde sık)
    r=np.random.default_rng(seed) if seed is not None else R
    F=np.fft.fft2(r.standard_normal((n,n))); fy=np.fft.fftfreq(n)[:,None]*n/ay; fx=np.fft.fftfreq(n)[None]*n/ax; k=np.hypot(fx,fy)
    A=1/(1+(k/f0)**2)**(p); A[0,0]=0; x=np.fft.ifft2(F*A).real; return x/ x.std()
def band(n,f,w=.35,ax=1.,ay=1.):
    F=np.fft.fft2(R.standard_normal((n,n))); fy=np.fft.fftfreq(n)[:,None]*n/ay; fx=np.fft.fftfreq(n)[None]*n/ax; k=np.hypot(fx,fy)+1e-6; x=np.fft.ifft2(F*np.exp(-(np.log(k/f)/w)**2)).real; return x/x.std()
G=lambda a,s:nd.gaussian_filter(a,s,mode='wrap')
def hx(h): h=h.lstrip('#'); return np.array([int(h[i:i+2],16) for i in(0,2,4)])/255.
def sm(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def ramp(t,cs): # renk geçişi
    t=np.clip(t,0,1)*(len(cs)-1); i=np.minimum(t.astype(int),len(cs)-2); f=(t-i)[...,None]; C=np.array([hx(c) for c in cs]); return C[i]*(1-f)+C[i+1]*f
def light(C,H,k=1.,ao=1.,aor=10,hl=.25):
    gx=(np.roll(H,-1,1)-np.roll(H,1,1))/2*k; gy=(np.roll(H,-1,0)-np.roll(H,1,0))/2*k
    nn=1/np.sqrt(gx*gx+gy*gy+1); L=(-gx*-.45+ -gy*-.62+.75)*nn; L=L/.75
    A=np.clip(1+(H-G(H,aor))*ao,.35,1.25); sh=np.clip(L,.25,1.7)*A; o=C*sh[...,None]; o+=np.clip(L-1.15,0,1)[...,None]*hl; return np.clip(o,0,1)
def out(C,n): # süper örneklemeden küçült
    im=Image.fromarray((np.clip(C,0,1)*255+.5).astype('u1')); return np.asarray(im.resize((n,n),Image.LANCZOS)).astype(float)/255
N=1024
Y,X=np.mgrid[0:N,0:N].astype(float)
def wood(col=('#3f2b1c','#6d4c31','#8f6a47','#ab845c'),seed=1,k=1.):
    w=nz(N,3,2,seed=seed)*10; g=band(N,46,.5,9,.55); g2=band(N,120,.4,8,.5); x=(X+w+nz(N,2,2)*7); rg=np.sin(x/N*2*np.pi*13+nz(N,2,1.6,3,.6)*2.2)
    H=g*.7+g2*.45+rg*.5; cr=sm(1.7,2.5,band(N,34,.4,10,.35)); H=H-cr*3
    C=ramp(.5+H*.13+nz(N,3,1.5)*.07,col); C*=(1-cr*.55)[...,None]; return C,H*k
def planks(n=5):
    C,H=wood(); o=np.zeros_like(C); Ho=np.zeros_like(H); w=N/n
    for i in range(n):
        a,b=int(i*w),int((i+1)*w); C1,H1=np.roll(C,int(R.integers(N)),0),np.roll(H,0,0); s=int(R.integers(N)); o[:,a:b]=np.roll(C1,s,1)[:,a:b]*(R.uniform(.8,1.14)); e=np.minimum(X[:,a:b]-a,b-1-X[:,a:b]); wob=np.roll(nz(N,8,1.5),s,1)[:,a:b]*1.5; Ho[:,a:b]=np.roll(H1,s,1)[:,a:b]+np.clip((e+wob)/9,0,1)*9; o[:,a:b]*=np.clip(.25+(e+wob)/8,.25,1)[...,None]
    return o,Ho
def stamp(C,H,cx,cy,sdf,colf,top): pass
def shingles(rows,cols,cs,rnd,seed,rough=1.,warmc=None):
    rh=N/rows; cw=N/cols; P=int(rh*3); T=N+2*P; C=np.zeros((T,N,3)); H=np.zeros((T,N)); base=nz(N,30,1.2); fine=band(N,90,.6,3,.7); big=nz(N,4,1.6)
    for q in range(-3,rows+3):
        yb=N-q*rh+P; r=np.random.default_rng(seed*1000+q%rows); off=.5*cw*(q%2)
        for c in range(cols):
            x0=c*cw+off+r.normal()*cw*.03; w=cw*r.uniform(.94,1.0); y1=yb+r.normal()*rh*.07; h=rh*1.6; tone=r.uniform(-.17,.17); hue=r.random()
            xs=np.arange(int(x0-4),int(x0+w+5)); ys=np.arange(max(0,int(y1-h)),min(T,int(y1+26)))
            if len(ys)<2: continue
            gx,gy=np.meshgrid(xs,ys); u=(gx-x0)/w; d=np.minimum(gx-x0,x0+w-gx); xi=gx%N; yn=(gy-P)%N; ed=base[yn,xi]*1.5*rough
            bot=y1-(rnd*rh*.40*np.abs(u*2-1)**2.4)+ed; ins=np.minimum(d+ed*.4+1.5,bot-gy); m=np.clip(ins/1.8+.5,0,1); t=(y1-gy)/rh
            hh=14*(1-t*.75)+fine[yn,xi]*1.0*rough+base[yn,xi]*1.2+np.clip(ins/6,0,1)*4
            col=ramp(.5+tone+.06*fine[yn,xi]+.06*big[yn,xi]+.05*base[yn,xi],cs)
            if warmc is not None and hue>.88: col=col*.6+hx(warmc)*.4
            col=col*(1.12-.5*np.clip(t-.35,0,1))[...,None]; sh=np.clip(1-(gy-bot)/20,0,1)*(gy>=bot)*(d>-3)*.6; C[gy,xi]*=(1-sh*(1-m))[...,None]; C[gy,xi]=C[gy,xi]*(1-m[...,None])+col*m[...,None]; H[gy,xi]=H[gy,xi]*(1-m)+hh*m
    return C[P:P+N],H[P:P+N]
def rects(n,rowh,minw,maxw,seed,big=0):
    # sıralı düzensiz bloklar
    r=np.random.default_rng(seed); L=[]; y=0
    while y<n-2:
        h=min(n-y,r.integers(*rowh)); h=n-y if n-y-h<rowh[0]*.7 else h; x=s=int(r.integers(0,n)); e=x+n
        while x<e-2:
            w=int(r.integers(minw,maxw)); w=e-x if e-x-w<minw*.7 else w
            if big and r.random()<.22: L+= [(x,y,w,h//2),(x,y+h//2,w,h-h//2)]
            else: L.append((x,y,w,h))
            x+=w
        y+=h
    return L
def blocks(L,cs,joint,gap=5,rad=14,seed=3,rough=1.,relief=11,tv=.15,wob=5.):
    r=np.random.default_rng(seed); wx,wy=nz(N,7,1.9)*wob,nz(N,7,1.9)*wob; det=nz(N,40,1.); fine=nz(N,120,.8); big=nz(N,3,1.5); chip=sm(1.6,2.4,nz(N,26,1.1)); C=np.ones((N,N,3))*hx(joint)*(1+.12*fine)[...,None]; H=fine*.8; 
    for (x,y,w,h) in L:
        xs=np.arange(x-14,x+w+14); ys=np.arange(y-14,y+h+14); gx,gy=np.meshgrid(xs,ys); xi,yi=gx%N,gy%N; px,py=gx+wx[yi,xi]-x-w/2,gy+wy[yi,xi]-y-h/2; rr=min(rad*r.uniform(.6,1.5),w/2.5,h/2.5); qx,qy=np.abs(px)-w/2+gap+rr,np.abs(py)-h/2+gap+rr; d=-(np.hypot(np.maximum(qx,0),np.maximum(qy,0))+np.minimum(np.maximum(qx,qy),0)-rr)+det[yi,xi]*.55
        m=np.clip(d/1.8+.5,0,1); tone=r.uniform(-tv,tv); tl=r.normal(size=2)*.004; hh=relief*np.clip(d/11,0,1)**.6+det[yi,xi]*1.3*rough+fine[yi,xi]*.6*rough+(px*tl[0]+py*tl[1])*6-chip[yi,xi]*3*rough
        col=ramp(.52+tone+.09*det[yi,xi]*rough+.07*big[yi,xi]+.05*fine[yi,xi],cs)*r.uniform(.98,1.02,3)[None,None]; col=col*(.74+.26*np.clip(d/10,0,1))[...,None]
        C[yi,xi]=C[yi,xi]*(1-m[...,None])+col*m[...,None]; H[yi,xi]=H[yi,xi]*(1-m)+hh*m
    return C,H
def thatch(rows=4,cs=('#4a3618','#8a6a36','#b8935350'[:7],'#d8b878')):
    st=band(N,70,.45,6,.32); s2=band(N,150,.4,5,.3); lo=nz(N,5,1.5); C=np.zeros((N,N,3)); H=np.zeros((N,N)); rh=N/rows; fr=nz(N,60,1.,6,.15)*13+nz(N,8,1.4)*9
    y=(N-Y)+0.; e=y+fr; q=np.floor(e/rh); t=(e/rh)-q # t 0 alt kenar → 1 üst
    H=st*1.8+s2*1.2+(1-t)*22; C=ramp(.52+st*.13+s2*.1+lo*.06-.30*sm(.55,1.,t),cs); C*=(1-.55*sm(.88,1.,t))[...,None]; C*=(1+.18*sm(.16,.02,t))[...,None]; return C,H*.55
def strokes(n,cnt,cs,ln,wd,seed,ang=(0,6.283),curve=.5,bg=None,tone=.16,down=False):
    # üst üste fırça darbeleri: yaprak / çim
    from PIL import ImageDraw
    r=np.random.default_rng(seed); base=nz(n,5,1.5,seed=seed); im=Image.fromarray((np.clip(bg,0,1)*255).astype('u1')); D=ImageDraw.Draw(im)
    for i in range(cnt):
        f=i/cnt; x,y=r.random(2)*n; a=r.uniform(*ang); l=r.uniform(*ln); w=r.uniform(*wd); c=ramp(np.array([f*.72+.14+r.normal()*tone+base[int(y),int(x)]*.09]),cs)[0]*r.uniform(.93,1.07,3); c=tuple(int(v) for v in np.clip(c,0,1)*255); dk=tuple(int(v*.72) for v in c)
        P=[];Q=[]; bend=r.normal()*curve
        for s in range(6):
            t=s/5; b=a+bend*t; px=x+np.cos(b)*l*t; py=y+np.sin(b)*l*t; ww=w*np.sin(np.pi*min(1,t*.86+.14))**.8; P.append((px-np.sin(b)*ww,py+np.cos(b)*ww)); Q.append((px+np.sin(b)*ww,py-np.cos(b)*ww))
        mid=[((p[0]+q[0])/2,(p[1]+q[1])/2) for p,q in zip(P,Q)]
        for ox in(-n,0,n):
            for oy in(-n,0,n):
                if x+ox<-60 or x+ox>n+60 or y+oy<-60 or y+oy>n+60: continue
                T=lambda L:[(p[0]+ox,p[1]+oy) for p in L]; D.polygon(T(P+Q[::-1]),fill=c); D.polygon(T(P+mid[::-1]),fill=dk)
    return np.asarray(im).astype(float)/255
def relief(poly,cs,ground,wrapx=1):
    from PIL import ImageDraw
    m=Image.new('L',(N,N),0); D=ImageDraw.Draw(m); poly(D); M=np.asarray(m).astype(float)/255; M=G(M,1.4); d=nd.distance_transform_edt(M>.5); H=np.clip(d/12,0,1)*14+nz(N,30,1.2)*1.1; C=ramp(.5+.1*nz(N,8,1.4)+.07*nz(N,60,1.),cs); C=C*M[...,None]+hx(ground)*(1+.1*nz(N,30,1.))[...,None]*(1-M[...,None]); return C,H
L={}
def put(name,C,H,k=.09,ao=.018,aor=12,n=512,hl=.22): L[name]=out(light(C,H,k,ao,aor,hl),n); print(name,(L[name].mean((0,1))*255).astype(int),flush=True)
def small():
    put('duz',np.ones((N,N,3))*.6*(1+.05*nz(N,10,1.3)+.03*nz(N,90,.9))[...,None],nz(N,30,1.2)*1.2)
    put('ahsap',*wood(),k=.16); put('kalas',*planks(),k=.14)
    put('arduvaz',*shingles(8,8,('#33445c','#4d6382','#63799a','#7f93ad'),1.,11,1.,'#7b7568'),k=.13)
    put('padavra',*shingles(8,7,('#3b2a1d','#5f4732','#7b6046','#957a5c'),.12,12,1.5,'#6f6a5e'),k=.14)
    put('saz',*thatch(),k=.2)
    bg=ramp(.3+.12*nz(N,8,1.4),('#2b3a16','#3f5420','#55702a')); C=strokes(N,15000,('#33491a','#567427','#7c9636','#a3b14e'),(10,26),(1.6,3.6),5,bg=bg); put('yosun',C,nz(N,14,1.4)*7+C.mean(2)*18,k=.12)
    put('tas',*blocks(rects(N,(120,185),130,330,21,1),('#565d66','#7a828a','#959b9f','#b1b4b2'),'#34363a',gap=5,rad=20,seed=22,wob=6),k=.15)
    C,H=blocks(rects(N,(150,190),220,430,31),('#c29e77','#d6b68e','#e3c8a2','#eed9b8'),'#b28e68',gap=1,rad=6,seed=32,rough=.8,relief=2.6,tv=.07,wob=3); cr=np.abs(nz(N,5,1.3)); cr=sm(.03,.0,cr)*sm(.4,1.4,nz(N,3,1.5)); st=sm(.6,2.,nz(N,6,1.5,2,.5)); C=C*(1-.4*cr)[...,None]*(1-.13*st)[...,None]; put('kumtasi',C,H-cr*4,k=.13)
    C=ramp(.55+.1*nz(N,6,1.4)+.06*nz(N,50,1.),('#b5a88c','#cfc4a8','#dfd6bd','#ece5d0')); cr=sm(.03,0,np.abs(nz(N,5,1.3)))*sm(.5,1.5,nz(N,3,1.5)); put('siva',C*(1-.35*cr)[...,None],nz(N,34,1.2)*1.8+nz(N,8,1.4)*1.5-cr*4,k=.14)
    def tq(D):
        for i in range(4):
            x=i*256; D.polygon([(x+10,1000),(x+128,300),(x+246,1000),(x+128,820)],fill=255); D.polygon([(x-118,40),(x,740),(x+118,40),(x,220)],fill=255); D.ellipse((x+96,60,x+160,190),fill=255); 
        D.polygon([(1034-128,40),(1024,740),(1142,40),(1024,220)],fill=255)
        D.rectangle((0,0,N,26),fill=255); D.rectangle((0,N-26,N,N),fill=255)
    put('turkuaz',*relief(tq,('#1f7f86','#35a3a3','#52bdb6','#7fd6c8'),'#14535c'),k=.16)
    def tr(D):
        for i in range(4):
            x=i*256; D.polygon([(x+14,930),(x+128,160),(x+242,930)],fill=255); D.polygon([(x+88,800),(x+128,520),(x+168,800)],fill=0); D.polygon([(x-84,90),(x,650),(x+84,90)],fill=255)
        D.polygon([(1024-84,90),(1024,650),(1108,90)],fill=255); D.rectangle((0,0,N,40),fill=255); D.rectangle((0,N-40,N,N),fill=255)
    put('toprakis',*relief(tr,('#9a5440','#b96f56','#cd8669','#dd9f80'),'#e0c19a'),k=.14)
    g=np.minimum(np.minimum(X%128,128-X%128),np.minimum(Y%256,256-Y%256)); ln=sm(3.2,.6,g); idx=((X//128)*7+(Y//256)*13).astype(int)%23; ton=np.random.default_rng(3).uniform(-.09,.09,23)[idx]; put('altin',ramp(.52+ton+.1*nz(N,5,1.5)+.06*band(N,60,.5,.5,3)+.05*nz(N,40,1.),('#8f6320','#c08f34','#dcb050','#f2d584'))*(1-.5*ln)[...,None],-ln*4+nz(N,20,1.4)*.9,k=.12)
    put('demir',ramp(.5+.12*nz(N,12,1.3)+.08*nz(N,70,.9),('#4b5158','#6f767d','#8d949a','#b2b8bc')),nz(N,16,1.6)*4,k=.12)
    we=np.sin(X/N*2*np.pi*64)*np.sign(np.sin(Y/N*2*np.pi*32+.1))+np.sin(Y/N*2*np.pi*64); put('kumas',np.ones((N,N,3))*.68*(1+.05*we+.07*nz(N,4,1.5,3,.6)+.04*nz(N,50,1.))[...,None],we*.6+nz(N,4,1.7,4,.5)*9,k=.1)
    b=band(N,12,.45,3,.55); b2=band(N,40,.5,3,.5); put('kabuk',ramp(.5+.13*b+.1*b2+.06*nz(N,60,1.),('#3a2a1c','#5e4731','#7c6146','#9a7e5e')),np.abs(b)*8+b2*2.5,k=.17)
    bg=ramp(.25+.1*nz(N,8,1.4),('#1d3212','#2f4a1b','#446426')); C=strokes(N,5200,('#2c4a1a','#4f7a2a','#79a23b','#a9c559'),(22,44),(5.5,10),9,bg=bg,curve=.35,tone=.13); put('yaprak',C,C.mean(2)*30+nz(N,10,1.5)*7,k=.07,hl=.1)
    r=np.random.default_rng(71); H=np.zeros((N,N)); wx,wy=nz(N,6,1.5)*16,nz(N,6,1.5)*16; T=np.zeros((N,N))
    for cnt,k in((14,1.),(50,.5)):
        P=r.random((cnt,2))*N; D=np.array([np.hypot((X+wx-p[0]+N/2)%N-N/2,(Y+wy-p[1]+N/2)%N-N/2) for p in P]); i=np.argsort(D,0)[:2]; d1=np.take_along_axis(D,i[:1],0)[0]; d2=np.take_along_axis(D,i[1:2],0)[0]; H+=np.clip((d2-d1)/40,0,1)**.7*15*k; T+=r.uniform(-.12,.12,cnt)[i[0]]*k
    H+=nz(N,30,1.2)*1.6; put('kaya',ramp(.5+T+.05*nz(N,5,1.5)+.07*nz(N,36,1.),('#5d6166','#82868a','#9fa2a2','#bdbeb9')),H,k=.16)
    C=strokes(N,9000,('#23422a','#35603a','#4f8048','#7ba45e'),(16,40),(1.4,2.8),12,ang=(1.1,2.05),bg=ramp(.3+.1*nz(N,8,1.4),('#152a1a','#1f3b24','#2c4f2e')),curve=.3); put('igne',C,C.mean(2)*24+nz(N,10,1.5)*4,k=.08,hl=.08)
def groundT():
    M=1024
    bg=ramp(.45+.13*nz(N,5,1.5),('#3e5a22','#56752c','#6d8c37')); C=strokes(N,26000,('#46682a','#638634','#83a046','#a7b960'),(9,24),(1.,2.3),15,bg=bg,ang=(3.6,5.8),curve=.6,tone=.13); put('cim',C,C.mean(2)*14+nz(N,7,1.5)*3,k=.07,n=M,hl=.06)
    peb=nz(N,46,1.4); H=nz(N,9,1.4)*3+nz(N,60,1.)*1.2+sm(1.3,2.,peb)*7; put('toprak',ramp(.5+.13*nz(N,6,1.5)+.07*nz(N,70,.9)+.16*sm(1.3,2.,peb),('#5a432d','#7c6144','#97795a','#b59a78')),H,k=.16,n=M)
    # kesme döşeme
    r=np.random.default_rng(44); LL=[]
    def sp(x,y,w,h):
        if (w>300 or h>300) or ((w>210 or h>210) and r.random()<.55):
            if w>h: c=int(w*r.uniform(.38,.62)); sp(x,y,c,h); sp(x+c,y,w-c,h)
            else: c=int(h*r.uniform(.38,.62)); sp(x,y,w,c); sp(x,y+c,w,h-c)
        else: LL.append((x,y,w,h))
    sp(-60,-40,N,N); C,H=blocks(LL,('#8f8878','#aca592','#c3bca9','#d8d2c0'),'#5b4c36',gap=5,rad=16,seed=45,wob=7,relief=10,tv=.14); gm=sm(.2,1.3,nz(N,10,1.4))*(H<3); C=C*(1-.75*gm)[...,None]+hx('#5f7a34')*(gm*.75)[...,None]; put('doseme',C,H,k=.13,n=M)
    # yuvarlak yassı taşlar: voronoi
    r=np.random.default_rng(51); g=9; P=np.array([((i+.5+r.uniform(-.36,.36))*N/g,(j+.5+r.uniform(-.36,.36))*N/g) for i in range(g) for j in range(g)]); wx,wy=nz(N,9,1.4)*9,nz(N,9,1.4)*9; D=[]
    for px,py in P: dx=np.abs(X+wx-px); dy=np.abs(Y+wy-py); D.append(np.hypot(np.minimum(dx%N,N-dx%N),np.minimum(dy%N,N-dy%N)))
    D=np.array(D); ix=np.argsort(D,0)[:2]; d1=np.take_along_axis(D,ix[:1],0)[0]; d2=np.take_along_axis(D,ix[1:2],0)[0]; e=(d2-d1)/2-6; ton=r.uniform(-.17,.17,len(P))[ix[0]]; keep=(r.random(len(P))>.1)[ix[0]]; m=np.clip(e/2+.5,0,1)*keep; det=nz(N,40,1.); st=ramp(.52+ton+.09*det+.06*nz(N,120,.8),('#77736a','#969184','#b0ab9c','#c9c4b3'))*(.72+.28*np.clip(e/11,0,1))[...,None]; dr=ramp(.45+.13*nz(N,12,1.3)+.07*nz(N,80,.9),('#4f3d29','#6b5438','#857050')); gm=sm(.3,1.2,nz(N,9,1.4)); dr=dr*(1-.8*gm)[...,None]+hx('#5d7932')*(.8*gm)[...,None]
    put('arnavut',st*m[...,None]+dr*(1-m)[...,None],m*(11*np.clip(e/13,0,1)**.6+det*1.3)+nz(N,60,1.)*.9,k=.14,n=M)
    rp=np.sin(Y/N*2*np.pi*14+nz(N,3,1.6)*2.4+nz(N,9,1.4)*.5); put('kum',ramp(.52+.1*nz(N,5,1.5)+.05*nz(N,110,.8)+.05*rp,('#b48a55','#cda56c','#dfbd86','#eed5a5')),rp*3.2+nz(N,50,1.1)*1.3+nz(N,7,1.5)*3,k=.12,n=M)
    put('uzakkaya',L['kaya'].repeat(2,0).repeat(2,1),np.zeros((N,N)),n=M)
def lin(c): return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def save(names,cols,n,f):
    rows=-(-len(names)//cols); A=np.zeros((rows*n,cols*n,3))
    for i,k in enumerate(names): A[(i//cols)*n:(i//cols+1)*n,(i%cols)*n:(i%cols+1)*n]=L[k][::-1] # v yukarı
    im=Image.fromarray((A*255+.5).astype('u1')); im.save(f+'.webp',quality=80,method=6); im.save('/tmp/'+f.split('/')[-1]+'.png'); return [[round(float(v),4) for v in lin(L[k]).mean((0,1))] for k in names]
# binaların zeminleri: kullanıcının görselindeki eşkenar yüzler kareye açılır
def zemin(src):
    im=Image.open(src).convert('RGB'); A=np.asarray(im).astype(float)/255; k=im.width/2576; cx=[297,793,1288,1783,2279]; ty=[128,578,1032]; ad={(0,0):'z0a',(0,1):'z0b',(0,2):'z0c',(0,3):'z0d',(1,0):'z1a',(1,1):'z1b',(1,3):'z1d',(2,0):'z2a',(2,1):'z2b',(2,3):'z2d'}
    n=512; v,u=np.mgrid[0:n,0:n]/(n-1.); i=.018; u=i+u*(1-2*i); v=i+v*(1-2*i); o=[]
    for (r,c),nm in ad.items():
        x=cx[c]+227*(u-v); y=ty[r]+140*(u+v)+(4*u*v); C=np.stack([nd.map_coordinates(A[...,q],[y*k,x*k],order=3) for q in range(3)],-1); C=np.clip(C+(C-nd.gaussian_filter(C,(2.2,2.2,0)))*.7,0,1); L[nm]=np.clip(C**.86*1.12,0,1); o.append(nm)
    return o
small(); S=['duz','ahsap','kalas','arduvaz','padavra','saz','yosun','tas','kumtasi','siva','turkuaz','toprakis','altin','demir','kumas','kabuk','yaprak','kaya','igne','duz']+zemin('kaynak/zeminler.jpg')
KT={'kahsap':'T_WoodTrim_BaseColor','kkiremit':'T_RoundTiles_BaseColor','kmoloz':'T_UnevenBrick_BaseColor','ksiva':'T_Plaster_BaseColor','ktugla':'T_Brick_BaseColor','kpervaz':'T_RockTrim_BaseColor'}
for k,f in KT.items(): # Quaternius MegaKit (CC0); küçültülüp hafif keskinleştirilir
    A=np.asarray(Image.open('/home/claude/dis/koykit/glTF/'+f+'.png').convert('RGB').resize((512,512),Image.LANCZOS)).astype(float)/255; L[k]=np.clip(A+(A-nd.gaussian_filter(A,(1.2,1.2,0),mode='wrap'))*.8,0,1); S.append(k)
    g_=(L[k]@np.array([.45,.4,.15]))[...,None]
    if k=='kkiremit': L[k]=np.clip(np.clip(g_*1.25,0,1)*[1.02,1,.97],0,1)
    if k=='kahsap': L[k]=np.clip((L[k]*.72+g_*.28)*.96,0,1)
groundT(); Q=['cim','toprak','doseme','arnavut','kum','uzakkaya']
a=save(S,5,512,'out/doku'); b=save(Q,2,1024,'out/zemin'); open('dokular.js','w').write('/* doku.py üretir */\nexport const SN=%s,SM=%s,GM=%s;\n'%(json.dumps(S),json.dumps(a),json.dumps(b)))
