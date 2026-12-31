# ağaç çizimlerini koyu zeminden ayırır, 5x5 atlasa dizer: yaz kuzey, kış kuzey, kumtaşı, yayla, yayla kış
import numpy as np, json
from PIL import Image
from scipy import ndimage as nd
def mat(p, lo=.05, hi=.15, dolu=0):
    A=np.asarray(Image.open(p).convert('RGB')).astype(float)/255; h,w=A.shape[:2]; Y,X=np.mgrid[0:h,0:w]; x=X/w*2-1; y=Y/h*2-1; T=np.stack([np.ones_like(x),x,y,x*x,y*y,x*y,x**4,y**4,x*x*y*y,x**3,y**3,x**2*y,x*y**2],-1)
    m=np.ones((h,w),bool); s=(slice(None,None,6),)*2
    for k in range(6):
        B=np.stack([T@np.linalg.lstsq(T[s][m[s]],A[s][m[s]][:,c],rcond=None)[0] for c in range(3)],-1); d=np.abs(A-B).max(-1); m=nd.minimum_filter(d<[.2,.1,.06,.04,.03,.025][k],5)
    d=nd.gaussian_filter(np.sqrt(((A-B)**2).sum(-1)),.5); a=np.clip((d-lo)/(hi-lo),0,1)
    # koyu gölgeli iç delikleri doldur, tek tük noktaları at
    core=a>.5; lab,n=nd.label(~core); sz=nd.sum(~core,lab,range(n+1)); small=(sz<70)[lab]&~core; a=np.where(nd.binary_dilation(small)&~core,np.maximum(a,.92),a)
    lab,n=nd.label(a>.12,np.ones((3,3))); sz=nd.sum(a>.12,lab,range(n+1)); a=a*(sz>60)[lab]
    if dolu: # som cisim: koyu yerleri de gövdeden say
        s0=d>(.055 if hi>.2 else .04); lab,n=nd.label(nd.binary_opening(s0,iterations=2)); sz=nd.sum(np.ones_like(lab),lab,range(n+1)); s1=(sz>2500)[lab]&(lab>0); s1=nd.binary_fill_holes(nd.binary_closing(s1,iterations=9)); inn=nd.binary_erosion(s1,iterations=4 if hi>.2 else 6); near=nd.binary_dilation(a>.6,iterations=14); f=nd.gaussian_filter((inn&near|nd.binary_erosion(s1,iterations=26)).astype(float),1.1); a=np.maximum(a,f); C=np.where((f>.5)[...,None],A,np.clip((A-(1-a[...,None])*B)/np.maximum(a[...,None],.08),0,1)); return C,a
    C=np.clip((A-(1-a[...,None])*B)/np.maximum(a[...,None],.08),0,1); return C,a
def ust(l): # altta gövde, üstte yaprak
    C,a=l[0]
    for D,b in l[1:]: o=b+a*(1-b); C=(D*b[...,None]+C*(a*(1-b))[...,None])/np.maximum(o,1e-4)[...,None]; a=o
    return C,a
F,B,L=[mat('kaynak/agac_%s.jpg'%n) for n in('tam','dal','yaprak')]; S=ust([B,L]); k=F[1].shape[1]/2576
cx=[(20,562),(575,1006),(1010,1560),(1562,2022),(2040,2500)]; ry=[(30,500),(522,950),(975,1405)]
SRC=[(S,0),(F,0),(F,1),(F,2),(B,2)]; N=384; M=6
# kar katmanları: yaz taşı/kütüğü ve karlı hâlleri, buz, kar yığını, kar tanesi
G=mat('kaynak/kar_govde.jpg',.055,.15,1); T=mat('kaynak/kar_tam.jpg',.10,.42,1); W=mat('kaynak/kar_tam.jpg',.30,.62); r1=(565,905); sat=lambda c:(80+490*c-(20 if c==4 else 0),540+490*c)
PR=[(G,sat(0),r1),(G,sat(3),r1),(G,sat(2),r1),(G,sat(1),r1),(G,sat(4),r1), (T,sat(0),r1),(T,sat(3),r1),(T,sat(2),r1),(T,sat(1),r1),(W,sat(4),r1), (W,sat(1),(140,450)),(W,sat(2),(220,455)),(W,sat(0),(125,455)),(W,sat(4),(140,450)),(W,(228,392),(1078,1266))]
HUC=[(I,cx[c],ry[q]) for I,q in SRC for c in range(5)]+PR; RW=8; A=np.zeros((RW*N,5*N,4)); info=[]
for ii,(I,xr,yr) in enumerate(HUC):
    r,c=divmod(ii,5)
    if 1:
        y0,y1=[int(v*k) for v in yr]; x0,x1=[int(v*k) for v in xr]; C=I[0][y0:y1,x0:x1]; a=I[1][y0:y1,x0:x1]; 
        if ii==39: lb,nn=nd.label(a>.25,np.ones((3,3))); a=a*(lb==np.argmax(nd.sum(a,lb,range(1,nn+1)))+1)
        ys=np.where((a>.3).sum(1)>1)[0]; xs=np.where((a>.3).sum(0)>1)[0]; C=C[ys[0]:ys[-1]+1,xs[0]:xs[-1]+1]; a=a[ys[0]:ys[-1]+1,xs[0]:xs[-1]+1]
        h,w=a.shape; z=min((N-2*M)/h,(N-2*M)/w); hh,ww=int(h*z),int(w*z); P=np.dstack([C*a[...,None],a]); P=np.stack([np.asarray(Image.fromarray(P[...,i].astype('f4')).resize((ww,hh),Image.LANCZOS)) for i in range(4)],-1); a2=np.clip(P[...,3],0,1); C2=np.clip(P[...,:3]/np.maximum(a2,.03)[...,None],0,1)
        cell=np.zeros((N,N,4)); ox=(N-ww)//2; oy=N-M-hh; cell[oy:oy+hh,ox:ox+ww,:3]=C2*(a2>.05)[...,None]; cell[oy:oy+hh,ox:ox+ww,3]=a2
        # saydam yerlere komşu rengi yay (uzakta koyu kenar olmasın)
        K=cell[...,3]>.8; ix=nd.distance_transform_edt(~K,return_distances=False,return_indices=True); cell[...,:3]=np.where(K[...,None],cell[...,:3],cell[ix[0],ix[1],:3])
        A[r*N:(r+1)*N,c*N:(c+1)*N]=cell; b=a2[int(hh*.9):].sum(0); bx=(b*np.arange(ww)).sum()/b.sum(); info.append([round(float(ww)/N,3),round(hh/N,3),round(float(bx+ox)/N,3) if ii<25 else .5,M/N])
im=Image.fromarray((np.clip(A,0,1)*255+.5).astype('u1'),'RGBA'); im.save('out/agac.webp',quality=82,method=6,exact=True); open('agaclar.js','w').write('/* agac.py üretir: [en, boy, gövde yeri, alt boşluk] hücre oranı */\nexport const AG=%s;\n'%json.dumps(info))
v=Image.new('RGBA',im.size,(120,150,80,255)); v.alpha_composite(im); v.convert('RGB').crop((0,1920,1920,3072)).resize((1500,900)).save('/tmp/a.png'); print(info[:3])
