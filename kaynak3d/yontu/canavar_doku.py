# dünya canavarlarının yüzeyleri: taranmış (Poly Haven, CC0) kaya/yosun/deri + burada üretilen pul, kitin, boynuz, kürk, buz
# python yontu/canavar_doku.py → /tmp/hd/canavar/*.png (renk, ortalaması 0.5), /tmp/hd/canavarn/*.png (RG kabartma, B pürüz, A yükseklik)
import os,numpy as np
from PIL import Image
from scipy import ndimage as nd
K='/home/claude/dis/phy/kap/'; N=1024; r=np.random.default_rng(11); Y,X=np.mgrid[0:N,0:N]/N
for d in('canavar','canavarn'): os.makedirs('/tmp/hd/'+d,exist_ok=True)
def gr(sx,sy=None,s=0): q=np.random.default_rng(s).standard_normal((N,N)); g=nd.gaussian_filter(q,(sy or sx,sx),mode='wrap'); return g/g.std()
def fb(b,s=0): return sum(gr(b/2**k,None,s+k)*.5**k for k in range(4))/1.4
def yaz(i,C,H,R,g=6.,NR=None):
    H=(H-H.min())/(np.ptp(H)+1e-9); C=C/C.mean((0,1))*.5 if C.ndim==3 else np.repeat((C/C.mean()*.5)[...,None],3,2)
    if NR is None: gx=(np.roll(H,-1,1)-np.roll(H,1,1))*g; gy=(np.roll(H,-1,0)-np.roll(H,1,0))*g; n=np.dstack([-gx,gy,np.ones((N,N))]); n/=np.linalg.norm(n,axis=2,keepdims=True); NR=n[...,:2]*.5+.5
    Image.fromarray((np.clip(C,0,1)*255+.5).astype('u1')).save(f'/tmp/hd/canavar/{i}.png'); Image.fromarray((np.clip(np.dstack([NR,R,H]),0,1)*255+.5).astype('u1')).save(f'/tmp/hd/canavarn/{i}.png'); print(i,end=' ',flush=True)
o=lambda n,k:np.asarray(Image.open(f'{K}{n}.{k}.jpg').convert('RGB').resize((N,N),Image.LANCZOS)).astype(float)/255
def tara(i,n,rk=1.): a=o(n,'arm'); C=o(n,'diff') if os.path.exists(f'{K}{n}.diff.jpg') else .35+.65*a[...,:1].repeat(3,2); L=C.mean(2); H=nd.gaussian_filter(L,2,mode='wrap')*.4+a[...,0]*.6; yaz(i,C,H,a[...,1]*rk,NR=o(n,'nor_gl')[...,:2])
def pul(nx,ny,uz=1.55,siv=1.,s=0,ka=.03): # üst üste binen pullar; H ve hücre kimliği
    H=np.full((N,N),-9.); ID=np.zeros((N,N)); fx=X*nx; fy=Y*ny
    for dj in(2,1,0,-1): # aşağıdaki sıra üstte kalmaz: her pul bir sonrakinin üstüne biner
        j=np.floor(fy)-dj; of=(j%2)*.5
        for di in(-1,0,1):
            i=np.floor(fx-of)+di; cx=i+.5+of; u=(fx-cx)/.5; v=(fy-j)/uz # 0 üst kök, 1 uç
            w=np.clip(1-np.maximum(0,(v-.45)/.55)**(1.6*siv),0,1)**.6*1.06; ic=(np.abs(u)<w)&(v>-.05)&(v<1); t=np.clip(v,0,1); h=t*1.-.42*np.abs(u)**2+.16*np.exp(-(u/.10)**2)*t-np.exp(-((w-np.abs(u))/.09))*.35; h=np.where(ic,h,-9); sec=h>H; hid=((i%nx)*127+(j%ny)*311+s)%997; H=np.where(sec,h,H); ID=np.where(sec,hid,ID)
    q=np.random.default_rng(s).random(997); return np.maximum(H,-.4),q[ID.astype(int)]
tara(0,'rock_face_03'); tara(1,'lichen_rock'); tara(2,'brown_leather',.9)
f=fb(60,3); cat=np.abs(fb(90,8)); ck=np.exp(-(cat/.035)**2); H=.25*f+.02*gr(3,None,5)-ck*.8; yaz(3,.80+.07*f+.05*gr(5,None,6)+ck*.35,H,np.clip(.20+.10*f+.25*(gr(2,None,7)>1.2),.06,.9),5.)
# kürk: tutam tutam teller (v boyunca)
b=gr(26,34,21)*10/N; xx=X+b; tel=np.zeros((N,N))
for q,(n,a) in enumerate(((1.1,.5),(2.2,.35),(5,.4))):
    g=nd.gaussian_filter(np.random.default_rng(30+q).standard_normal((N,N)),(60/(1+q*.2),n),mode='wrap'); g/=g.std(); ix=(np.round(xx*N).astype(int))%N; tel+=a*g[Y.__mul__(N).astype(int),ix]
yaz(4,.60+.16*tel,tel,np.clip(.80-.05*tel,0,1),4.5)
H,q=pul(9,12,1.6,1.,1); c=np.clip(H,-.4,1); yaz(5,(.45+.35*np.clip(c,0,1))*(.75+.5*q)+.02*gr(2,None,41),H+.03*gr(3,None,42),np.clip(.62-.30*np.clip(c,0,1)+.1*q,0,1),3.4)
f=fb(80,51); p=np.maximum(0,gr(5,None,52)-1.1); oy=np.abs(gr(70,9,53)); oy=np.exp(-(oy/.05)**2); H=.35*f-.5*p-.45*oy+.05*gr(2,None,54); yaz(6,.55+.10*f-.16*p-.22*oy+.03*gr(2,None,55),H,np.clip(.30+.10*f+.3*p+.3*oy,0,1),4.)
g=nd.gaussian_filter(np.random.default_rng(61).standard_normal((N,N)),(70,2.2),mode='wrap'); g/=g.std(); hk=np.sin((Y+.02*gr(60,60,62)/1)*2*np.pi*14); H=.30*g+.28*np.maximum(0,hk)**3+.1*fb(40,63); yaz(7,.62+.09*g+.10*hk*.6+.06*fb(60,64),H,np.clip(.48-.07*g,0,1),3.2)
H,q=pul(20,30,1.45,1.,7); yaz(8,(.55+.25*np.clip(H,0,1))*(.86+.28*q)*(1+.10*fb(70,71)),H,np.clip(.42-.20*np.clip(H,0,1),0,1),1.9)
print('tamam')
