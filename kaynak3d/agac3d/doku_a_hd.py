# ağaç ve bitki dokuları: Quaternius (CC0) yaprak biçimlerinden sık, gölgeli demetler. Çıktı: out/doga.webp (sol: renk, sağ: örtü)
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
D='/home/claude/dis/tara/'; N=1024; KT=N/512; r=np.random.default_rng(5)
def ac(f,n=None):
    im=Image.open(D+f+'.png').convert('RGBA'); im=im.resize((n,n),Image.LANCZOS) if n else im; return np.asarray(im).astype(float)/255
def bicim(f): # tek tek yapraklar
    a=ac(f)[...,3]; lb,n=nd.label(a>.5); o=[]
    for s in nd.find_objects(lb):
        if (s[0].stop-s[0].start)*(s[1].stop-s[1].start)<1500: continue
        m=a[s]*1; h,w=m.shape; ys,xs=np.nonzero(m>.5); c=np.cov(np.stack([xs,ys])); v=np.linalg.eigh(c)[1][:,1]; ang=np.degrees(np.arctan2(v[1],v[0]))
        k=int(np.hypot(h,w))+4; K=np.zeros((k,k)); K[(k-h)//2:(k-h)//2+h,(k-w)//2:(k-w)//2+w]=m; K=nd.rotate(K,ang,reshape=False,order=1); o.append(np.clip(K,0,1))
    return o
def demet(B,n,boy,R=.47,kat=1.,seed=1):
    r=np.random.default_rng(seed); S=N*2; C=np.zeros((S,S,3)); A=np.zeros((S,S))
    for i in range(n):
        z=i/(n-1); t=np.sqrt(r.random())*(R-boy*.42)*(1-.12*z); a=r.random()*6.283; x=S*(.5+t*np.cos(a)); y=S*(.5+t*np.sin(a)); L=int(S*boy*r.uniform(.8,1.2)); m=np.asarray(Image.fromarray((B[r.integers(len(B))]*255).astype('u1')).resize((L,L),Image.LANCZOS)).astype(float)/255
        gy,gx=np.mgrid[0:L,0:L]/(L-1.)-.5; rib=1-.22*np.exp(-(gy/.018)**2); vein=1-.08*np.clip(np.sin((gx*1.+np.abs(gy)*1.3)*62)*2.2-1.1,0,1)-.05*(np.sin(gy*210+gx*40)*np.sin(gx*190)>.35); el=(.86+.28*(gx+.5))*(1+.28*np.sign(gy)*.35)*rib*vein
        ro=np.degrees(a)+r.uniform(-70,70); m=np.clip(nd.rotate(m,-ro,reshape=False,order=1),0,1); el=nd.rotate(el,-ro,reshape=False,order=1,mode='nearest')
        x0,y0=int(x-L/2),int(y-L/2); xs=slice(max(x0,0),min(x0+L,S)); ys=slice(max(y0,0),min(y0+L,S)); mm=m[ys.start-y0:ys.stop-y0,xs.start-x0:xs.stop-x0]; ee=el[ys.start-y0:ys.stop-y0,xs.start-x0:xs.stop-x0]
        sh=nd.gaussian_filter(mm,L*.05); C[ys,xs]*=(1-.42*sh)[...,None]; ton=(.40+.60*z**.8)*r.uniform(.88,1.12)*kat; hu=np.array([1+.10*(z-.4)+r.uniform(-.05,.05),1,1-.16*(z-.3)])
        C[ys,xs]=C[ys,xs]*(1-mm)[...,None]+(ton*ee)[...,None]*hu*mm[...,None]; A[ys,xs]=mm+A[ys,xs]*(1-mm)
    return C,A
def kucult(C,A): # yarıya indir, saydama renk yay
    n=N; q=lambda x:x.reshape(n,x.shape[0]//n,n,x.shape[1]//n,-1).mean((1,3)); P=q(C*A[...,None]); a=q(A[...,None])[...,0]; C=P/np.maximum(a,.02)[...,None]; return yay(C,a)
def yay(C,a):
    K=a>.6; ix=nd.distance_transform_edt(~K,return_distances=False,return_indices=True); return np.where(K[...,None],C,C[ix[0],ix[1]]),a
def igne():
    S=N*2; m=ac('doga2/Leaf_Pine',S)[...,3]>.5; im=Image.new('RGB',(S,S)); d=ImageDraw.Draw(im); al=Image.new('L',(S,S)); e=ImageDraw.Draw(al); rr=np.random.default_rng(3); dt=nd.distance_transform_edt(m)
    ys,xs=np.nonzero(m); 
    ax=lambda y:S*.5
    for kat in range(4):
        z=kat/3; n=[4200,4200,3800,2600][kat]
        for i in range(n):
            j=rr.integers(len(ys)); y,x=ys[j],xs[j]; dx=(x-S*.5)/(S*.33); yb=y+abs(dx)*S*.13 # yan dal yönü: dışa ve uca
            a=np.arctan2(-1.0,dx*2.4+np.sign(dx+1e-3)*.5)+rr.uniform(-.55,.55); L=S*rr.uniform(.032,.058); x2,y2=x+np.cos(a)*L,y+np.sin(a)*L; ic=min(1,dt[y,x]/(S*.05)); tw=.5+.5*np.sin((y+abs(x-S*.5)*.75)/S*70)
            t=(.30+.42*z+.20*tw*z+.12*(1-ic))*rr.uniform(.85,1.15); c=tuple(int(255*np.clip(v,0,1)) for v in(t*(.96+.12*z),t,t*(1.04-.12*z))); w=int(rr.integers(3,6)*KT*.85); d.line([(x,y),(x2,y2)],fill=c,width=w); e.line([(x,y),(x2,y2)],fill=255,width=w)
    C=np.asarray(im).astype(float)/255; A=np.asarray(al).astype(float)/255; return kucult(C,A)
def hurma(): # muz yaprağını tüylü hurma dalına çevir
    P=ac('uns2/PalmTree_Leaves',N*2); S=N*2; a=P[...,3]; C=np.zeros((S,S,3)); A=np.zeros((S,S)); im=Image.new('RGB',(S,S)); d=ImageDraw.Draw(im); al=Image.new('L',(S,S)); e=ImageDraw.Draw(al); rr=np.random.default_rng(8); lb,n=nd.label(a>.4)
    for s in nd.find_objects(lb):
        y0,y1,x0,x1=s[0].start,s[0].stop,s[1].start,s[1].stop
        if y1-y0<200*KT: continue
        cx=(x0+x1)/2; m=a[s]>.4
        for q in range(2):
            for i in range(230):
                f=i/229; y=y0+(y1-y0)*(.02+.96*f); row=m[min(int(y-y0),m.shape[0]-1)]; w=max(row.sum()/2,3)*1.12
                for sg in(-1,1):
                    t=(.42+.5*q)*rr.uniform(.82,1.15); c=tuple(int(255*np.clip(v,0,1)) for v in(t*1.02,t,t*.72)); X,Y=cx+sg*w*rr.uniform(.85,1.1),y-w*rr.uniform(.45,.75); d.line([(cx,y),(X,Y)],fill=c,width=int((9-3*q)*KT)); e.line([(cx,y),(X,Y)],fill=255,width=int((9-3*q)*KT))
        d.line([(cx,y0+6),(cx,y1)],fill=(205,190,120),width=int(11*KT)); e.line([(cx,y0+6),(cx,y1)],fill=255,width=int(11*KT))
    C=np.asarray(im).astype(float)/255; A=np.asarray(al).astype(float)/255; return kucult(C,A)
def dolu(f,ton=1.,sat=1.):
    C=ac(f,N)[...,:3]; g=C.mean(2,keepdims=True); C=np.clip((g+(C-g)*sat)*ton,0,1); return C,np.ones((N,N))
def duz(f,sat=1.,ton=1.):
    P=ac(f,N); C=P[...,:3]; g=C.mean(2,keepdims=True); return yay(np.clip((g+(C-g)*sat)*ton,0,1),P[...,3])
ov=bicim('uns2/NormalTree_Leaves'); ak=bicim('uns2/MapleTree_Leaves'); tw=bicim('doga2/Leaves_NormalTree')
def kabuk(f,c,k=1.15): # renkten bağımsız kabuk
    C=ac(f,N)[...,:3]; g=C.mean(2); g=(g-g.mean())/g.std()*.10*k+.5; return np.clip(g[...,None]*2*np.array(c),0,1),np.ones((N,N))
def kar():
    import sys; sys.path.insert(0,'.'); import pis as Z; C,_=Z.pis('Snow010A',1.4,1.,.5,.6); C=Z.ton(C,(216,224,234)); return np.asarray(Image.fromarray((C*255).astype('u1')).resize((N,N),Image.LANCZOS)).astype(float)/255,np.ones((N,N))
def gr(f,s,ax=1,ay=1):
    a=np.zeros((N,N)); rr=np.random.default_rng(s); y,x=np.mgrid[0:N,0:N]/N; am=1
    for o in range(4): g=rr.random((max(2,int(f*ay*2**o)),max(2,int(f*ax*2**o)))); a+=am*(nd.map_coordinates(g,[y*g.shape[0],x*g.shape[1]],order=3,mode='grid-wrap')-.5); am*=.55
    return a
def ince(q,k=.3,kes=.8,ax=1,ay=1,s=1): # yakından bakınca çözülen ince ayrıntı + yerel keskinlik
    C,A=q; l=C.mean(2); d=(l-nd.gaussian_filter(l,3,mode='wrap'))*kes; g=gr(40,s,ax,ay)*k; c=np.clip(1-np.abs(gr(9,s+7,ax,ay))*9,0,1)*k*.55; return np.clip(C*(1+g-c)[...,None]+d[...,None],0,1),A
AD=['yap','akca','minik','igne','hurma','bitki','cicek','ot','kahve','koyu','hus','hurmag','kaya','mantar','kar','col']
T={'yap':kucult(*demet(ov,150,.17,seed=1)),'akca':kucult(*demet(ak,120,.19,seed=2)),'minik':kucult(*demet(tw,260,.12,seed=3)),'igne':igne(),'hurma':hurma(),'bitki':duz('doga2/Leaves',.85),'cicek':duz('doga2/Flowers',.9),'ot':dolu('doga2/Grass'),
 'kahve':kabuk('doga2/Bark_NormalTree',(.44,.32,.22)),'koyu':kabuk('doga2/Bark_TwistedTree',(.36,.32,.28)),'hus':dolu('uns2/BirchTree_Bark',1.12),'hurmag':kabuk('uns2/PalmTree_Trunk',(.55,.41,.27)),'kaya':dolu('doga2/Rocks_Diffuse',1.1,.7),'mantar':dolu('doga2/Mushrooms'),'kar':kar(),'col':dolu('doga2/Rocks_Desert_Diffuse',1.,.8)}
for k,a in dict(kahve=(.34,.9,4,.7,11),koyu=(.34,.9,4,.7,12),hus=(.16,.5,1,2,13),hurmag=(.3,.8,1,2.5,14),kaya=(.34,.9,1,1,15),col=(.28,.8,1,1,16),ot=(.18,.5,6,.6,17),cicek=(.08,.4,1,1,18),bitki=(.10,.5,1,1,19),mantar=(.12,.5,1,1,20)).items(): T[k]=ince(T[k],*a[:2],ax=a[2],ay=a[3],s=a[4])
import os; os.makedirs('/tmp/hd/doga',exist_ok=True)
for i,k in enumerate(AD): C,A=T[k]; Image.fromarray((np.clip(np.dstack([C,A]),0,1)*255+.5).astype('u1'),'RGBA').save(f'/tmp/hd/doga/{i:02d}.png',compress_level=1)
v=np.zeros((4*N,4*N,3))+np.array([.45,.55,.8])
for i,k in enumerate(AD): C,A=T[k]; y,x=i//4*N,i%4*N; v[y:y+N,x:x+N]=C*A[...,None]+v[y:y+N,x:x+N]*(1-A[...,None])
Image.fromarray((np.clip(v,0,1)*255).astype('u1')).resize((1600,1600)).save('/tmp/dt.png')
