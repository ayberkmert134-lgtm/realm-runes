# yaratık/asker dokuları: R=ton (128=1), G=yükseklik, B=çatlak/parlaklık. Hepsi döşenebilir, 512
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, map_coordinates as mc
from scipy.spatial import cKDTree
N=512; R=np.random.default_rng(5); Y,X=np.mgrid[0:N,0:N]/N
def fb(f,o=4,s=0,ax=1,ay=1):
    a=np.zeros((N,N)); r=np.random.default_rng(s); amp=1
    for i in range(o):
        g=r.random((max(2,int(f*ay*2**i)),max(2,int(f*ax*2**i)))); a+=amp*mc(g,[Y*g.shape[0],X*g.shape[1]],order=3,mode='grid-wrap'); amp*=.5
    a-=a.min(); return a/a.max()
def vor(n,s,jx=0,ax=1.,wob=0,grid=None):
    r=np.random.default_rng(s); P=r.random((n,2)) if grid is None else grid; T=np.concatenate([P+[i,j] for i in(-1,0,1) for j in(-1,0,1)])*[1,ax]; id=np.tile(np.arange(len(P)),9); x=X+wob*(fb(5,3,s+1)-.5); y=Y+wob*(fb(5,3,s+2)-.5); d,i=cKDTree(T).query(np.stack([x,y*ax],-1).reshape(-1,2),k=2); return (d[:,0].reshape(N,N),d[:,1].reshape(N,N),id[i[:,0]].reshape(N,N),T[i[:,0]].reshape(N,N,2)-np.stack([x,y*ax],-1))
S=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
L=[]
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
for q in range(3): w=fb(3,2,41+q)-.5; st=fb(1,1,44+q,ax=70*(q+1)*.7+30,ay=5+q*2); st=mc(st,[(Y+.0)*N,(X+.05*w)*N],order=1,mode='grid-wrap'); fl+=st*[.5,.3,.2][q]
cl=fb(7,2,48,ay=.6); fl=(fl-fl.min())/np.ptp(fl); add(.42+.75*fl+.4*(cl-.5),.75*fl+.25*cl)
# 6 kemik
f=fb(5,5,51,ay=.25); ln=fb(2,3,52,ax=16,ay=1); add(.8+.2*f+.18*(ln-.5),.3*f+.6*ln)
# 7 zar
d1,d2,i,_=vor(46,61,wob=.12); e=d2-d1; v=1-S(0,.03,e); f=fb(5,5,62); add(.92+.3*(f-.5)-.3*v,.4+.5*v+.1*f,v)
# 8 zincir örgü
n=22; u=(X*n+(np.floor(Y*n*1.0)%2)*.5)%1-.5; vv=(Y*n)%1-.5; r=np.hypot(u,vv*.95); ring=np.exp(-((r-.33)/.1)**2); r2=np.hypot((u+1)%1-.5,vv*.95); ring=np.maximum(ring,.7*np.exp(-((r2-.33)/.1)**2)); add(.35+.9*ring+.1*(fb(6,3,71)-.5),ring,ring)
# 9 dövme çelik
f=fb(7,5,81); d1,d2,i,_=vor(260,82,wob=.03); dent=S(.0,.05,d1); sc=fb(2,2,83,ax=2,ay=90); add(.82+.16*f+.1*dent+.14*(sc-.5),.5*dent+.3*f,.55+.6*(f-.5)+.3*(sc-.5))
# 10 deri kayış
d1,d2,i,_=vor(1100,91,wob=.02); e=(d2-d1); f=fb(6,5,92); add(.74+.18*S(0,.016,e)+.3*(f-.4),.6*S(0,.018,e)+.35*f)
# 11 kumaş
n=56; w1=np.abs(np.sin(X*np.pi*n)); w2=np.abs(np.sin(Y*np.pi*n)); ck=((np.floor(X*n)+np.floor(Y*n))%2); wv=np.where(ck>0,w1,w2); fo=fb(3,4,101,ay=.7); add(.7+.2*wv+.32*(fo-.4),.5*wv+.5*fo)
W=Image.new('RGB',(N*4,N*3)); 
for k,a in enumerate(L):
    m=a[...,0].mean(); a[...,0]=np.clip(a[...,0]*(127.5/m),0,255); W.paste(Image.fromarray(a),((k%4)*N,(k//4)*N))
W.save('../out/canli.webp',quality=86); import os; print(len(L),os.path.getsize('../out/canli.webp')//1024,'KB'); W.resize((1200,900)).save('/tmp/a.png')
