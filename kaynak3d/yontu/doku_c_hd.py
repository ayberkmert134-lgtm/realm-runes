# yaratık/asker dokuları: R=ton (128=1), G=yükseklik, B=çatlak/parlaklık. Hepsi döşenebilir, 512
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, map_coordinates as mc
from scipy.spatial import cKDTree
import os
N=1024; R=np.random.default_rng(5); Y,X=np.mgrid[0:N,0:N]/N
def fb(f,o=4,s=0,ax=1,ay=1):
    a=np.zeros((N,N)); r=np.random.default_rng(s); amp=1
    for i in range(o+1):
        g=r.random((max(2,int(f*ay*2**i)),max(2,int(f*ax*2**i)))); a+=amp*mc(g,[Y*g.shape[0],X*g.shape[1]],order=3,mode='grid-wrap'); amp*=.5
    a-=a.min(); return a/a.max()
def vor(n,s,jx=0,ax=1.,wob=0,grid=None):
    r=np.random.default_rng(s); P=r.random((n,2)) if grid is None else grid; T=np.concatenate([P+[i,j] for i in(-1,0,1) for j in(-1,0,1)])*[1,ax]; id=np.tile(np.arange(len(P)),9); x=X+wob*(fb(5,3,s+1)-.5); y=Y+wob*(fb(5,3,s+2)-.5); d,i=cKDTree(T).query(np.stack([x,y*ax],-1).reshape(-1,2),k=2); return (d[:,0].reshape(N,N),d[:,1].reshape(N,N),id[i[:,0]].reshape(N,N),T[i[:,0]].reshape(N,N,2)-np.stack([x,y*ax],-1))
S=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
L=[]
def cizik(n,s,uz=.18,aci=None,k=.0012):
    r=np.random.default_rng(s); o=np.zeros((N,N))
    for _ in range(n):
        x,y=r.random(2); a=r.random()*np.pi if aci is None else aci+r.normal()*.12; u=uz*(.3+r.random()); m=int(u*N*1.5)+2; t=np.linspace(0,1,m); w=np.sin(np.pi*t)*(.3+.7*r.random()); X1=((x+np.cos(a)*u*t+.01*np.sin(t*3+x*9))*N).astype(int)%N; Y1=((y+np.sin(a)*u*t)*N).astype(int)%N; o[Y1,X1]=np.maximum(o[Y1,X1],w)
    return np.clip(gf(o,k*N,mode='wrap')*2.2,0,1)
def add(t,h,b=0): L.append(np.stack([np.clip(t,0,2)*127.5,np.clip(h,0,1)*255,np.clip(np.broadcast_to(b,(N,N)),0,1)*255],-1).astype('u1'))
def nz(n,s): return np.random.default_rng(s).random(n)
# 0 deri
f=fb(6,5,1); d1,d2,i,_=vor(900,3,wob=.02); e=(d2-d1)*30; add(.86+.2*f+.1*S(0,.5,e)-.05,.4*f+.5*S(0,.6,e))
# 1 pul: kaydırmalı sıralar
def scales(nx,ny,s):
    h=np.zeros((N,N)); idm=np.zeros((N,N),int); w=fb(4,3,s)-.5; x=X+.012*w; y=Y+.012*np.roll(w,99); best=np.full((N,N),-1.)
    for k in range(-1,3):
        row=np.floor(y*ny)-k+1; off=(row%2)*.5; u=(x*nx+off)%1-.5; ix=np.floor(x*nx+off); v=y*ny-row+.0; r=np.hypot(u*1.75,(v-.0)*.92 if 1 else v); t=1-r; ok=(t>0)&(v>=0); z=np.where(ok,1.4-v*.62+ .55*np.sqrt(np.clip(t,0,1))*.6,-1); m=z>best; best=np.where(m,z,best); h=np.where(m,np.clip(np.sqrt(np.clip(t,0,1)),0,1)*(.55+.45*np.clip(v,0,1)),h); idm=np.where(m,((row%ny)*nx+ix%nx).astype(int),idm)
    return h,idm
h,i=scales(14,16,7); c=nz(4000,2)[i]; f=fb(10,4,9); add(.5+.5*S(.05,.75,h)+.22*(c-.5)+.22*(f-.5)+.12,h*.9+.1*f,1-S(.02,.22,h))
# 2 kaya: büyük bloklar + çatlak
d1,d2,i,dv=vor(26,11,wob=.09); e=(d2-d1); d3,d4,i2,_=vor(170,12,wob=.05); e2=d4-d3; f=fb(8,6,13); c=nz(400,3); cr=1-S(.004,.03,e); add(.62+.34*S(0,.045,e)+.12*S(0,.014,e2)+.24*(c[i]-.5)+.34*(f-.5),.62*S(0,.07,e)+.1*S(0,.02,e2)+.28*f,cr)
# 3 buz: keskin yüzeyler, açık damarlar
d1,d2,i,dv=vor(60,21,wob=.02); e=d2-d1; a=nz(100,4)[i]*6.28; pl=(dv[...,0]*np.cos(a)+dv[...,1]*np.sin(a))*4; f=fb(6,5,22); v=1-S(.0,.012,e); add(.86+.3*(nz(100,6)[i]-.5)+pl*.9+.26*v+.16*(f-.5),.5+pl*1.4-.25*v+.1*f,v)
# 4 kitin: çukurlu plaka
d1,d2,i,_=vor(420,31,wob=.02); pit=S(.012,.024,d1); f=fb(7,5,32); st=fb(3,4,33,ax=1,ay=9); add(.66+.2*pit+.3*(f-.4)+.2*(st-.5)+.08,.6*pit+.3*f,1-pit)
# 5 kürk
fl=np.zeros((N,N))
for q in range(4): w=fb(3,2,41+q)-.5; st=fb(1,1,44+q,ax=[80,130,200,330][q],ay=[5,7,9,12][q]); st=mc(st,[(Y+.0)*N,(X+.05*w)*N],order=1,mode='grid-wrap'); fl+=st*[.36,.28,.2,.16][q]
cl=fb(7,2,48,ay=.6); fl=(fl-fl.min())/np.ptp(fl); add(.42+.75*fl+.4*(cl-.5),.75*fl+.25*cl)
# 6 kemik
f=fb(5,5,51,ay=.25); ln=fb(2,3,52,ax=16,ay=1); add(.8+.2*f+.18*(ln-.5),.3*f+.6*ln)
# 7 zar
d1,d2,i,_=vor(46,61,wob=.12); e=d2-d1; v=1-S(0,.03,e); f=fb(5,5,62); add(.92+.3*(f-.5)-.3*v,.4+.5*v+.1*f,v)
# 8 zincir örgü
n=22; u=(X*n+(np.floor(Y*n*1.0)%2)*.5)%1-.5; vv=(Y*n)%1-.5; r=np.hypot(u,vv*.95); ring=np.exp(-((r-.33)/.1)**2); r2=np.hypot((u+1)%1-.5,vv*.95); ring=np.maximum(ring,.7*np.exp(-((r2-.33)/.1)**2)); add(.35+.9*ring+.1*(fb(6,3,71)-.5),ring,ring)
# 9 dövme çelik: yumuşak çekiç izi, fırça dokusu, çizikler, az leke
f=fb(6,6,81); d1,d2,i,_=vor(190,82,wob=.05); dent=gf(S(.0,.06,d1),N*.006,mode='wrap'); fr=fb(2,3,83,ax=1.5,ay=120); cz=cizik(420,84,.14); ln=fb(4,4,85); add(.86+.1*f+.07*dent+.13*(fr-.5)-.26*cz-.16*S(.62,.85,ln),.34*dent+.12*f+.10*fr-.3*cz+.3,np.clip(.6+.35*(f-.5)+.3*(fr-.5)-.35*cz-.4*S(.6,.85,ln),0,1))
# 10 deri kayış: ince gözenek, kırışık, sürtünme izi
d1,d2,i,_=vor(5200,91,wob=.012); e=(d2-d1); d3,d4,i2,_=vor(260,93,wob=.09); e2=d4-d3; f=fb(5,6,92); cz=cizik(160,94,.12); kr=1-S(0,.018,e2); add(.80+.12*S(0,.009,e)+.34*(f-.45)-.16*kr+.14*cz,.16*S(0,.009,e)+.34*f-.2*kr+.3,.12+.3*f)
# 11 kumaş: iplik iplik dokuma
n=96; u=X*n; v=Y*n; ck=(np.floor(u)+np.floor(v))%2; fu=u%1-.5; fv=v%1-.5; tw=np.where(ck>0,np.cos(fu*np.pi)*(.72+.28*np.cos(fv*np.pi*2)),np.cos(fv*np.pi)*(.72+.28*np.cos(fu*np.pi*2))); ip=np.where(ck>0,nz(n,102)[np.floor(u).astype(int)%n],nz(n,103)[np.floor(v).astype(int)%n]); tl=fb(60,2,104); fo=fb(3,5,101,ay=.7); add(.72+.17*tw+.12*(ip-.5)+.1*(tl-.5)+.3*(fo-.4),.1*tw+.6*fo+.06*tl+.1)
D='/tmp/hd/canli'; os.makedirs(D,exist_ok=True); W=Image.new('RGB',(512*4,512*3))
for k,a in enumerate(L):
    a=a.copy(); m=a[...,0].mean(); a[...,0]=np.clip(a[...,0]*(127.5/m),0,255); im=Image.fromarray(a); im.save(f'{D}/{k:02d}.png'); W.paste(im.resize((512,512),Image.BOX),((k%4)*512,(k//4)*512))
W.save('../out/canli.webp',quality=86); print(len(L),os.path.getsize('../out/canli.webp')//1024,'KB'); W.save('/tmp/a.png')
