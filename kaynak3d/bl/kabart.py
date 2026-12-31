# doku.webp katmanlarından kabartma haritası: çok ölçekli yükseklik kestirimi → normal (RG), parlaklık payı (B)
import json,numpy as np; from PIL import Image; from scipy import ndimage as nd
SN=json.loads(open('dokular.js').read().split('SN=')[1].split(',SM')[0]); im=Image.open('out/doku.webp').convert('RGB'); C=5; S=im.width//C; A=np.asarray(im).astype(float)/255; print(im.size,S)
G=lambda a,s:nd.gaussian_filter(a,s,mode='wrap')
K=dict(kkiremit=1.5,arduvaz=1.3,padavra=1.3,saz=1.2,kmoloz=1.5,tas=1.4,kumtasi=1.0,ktugla=1.3,siva=.45,ksiva=.5,ahsap=1.,kalas=1.1,kahsap=.9,kaya=1.3,kabuk=1.4,altin=.35,demir=.5,kumas=.5,yaprak=.6,igne=.5,yosun=1.,turkuaz=.6,toprakis=.6,kpervaz=1.,duz=0)
P=dict(kkiremit=.34,arduvaz=.32,altin=0,demir=.6,turkuaz=.7,toprakis=.4,z0a=.22,z0b=.2,z0c=.25,z0d=.2,z1a=.3,z1b=.15,z1d=.2,z2a=.15,z2b=.12,z2d=.15,kpervaz=.18,tas=.2,kmoloz=.14,kaya=.14,ahsap=.12,kahsap=.14,kalas=.1,kumtasi=.1,siva=.05,ksiva=.05,padavra=.1)
O=np.zeros((A.shape[0],A.shape[1],3)); O[...]=[.5,.5,0]
for i,n in enumerate(SN):
    y,x=i//C*S,i%C*S; L=A[y:y+S,x:x+S]@[.35,.5,.15]; L=(L-G(L,S/9))/(L.std()+.03); H=.55*G(L,1.)+.9*G(L,2.6)*1.6+1.0*G(L,6)*2.2; k=K.get(n,1.1)*1.15
    gx=(np.roll(H,-1,1)-np.roll(H,1,1))*k*.8; gy=(np.roll(H,-1,0)-np.roll(H,1,0))*k*.8; z=1/np.sqrt(gx*gx+gy*gy+1); nx,ny=-gx*z,gy*z
    gl=P.get(n,.08)*np.clip(1+.35*G(L,1.5),.3,1.6); O[y:y+S,x:x+S]=np.stack([nx*.5+.5,ny*.5+.5,np.clip(gl,0,1)],2)
Image.fromarray((np.clip(O,0,1)*255+.5).astype('u1')).save('out/kabart.webp',quality=72,method=5); import os; print(os.path.getsize('out/kabart.webp')//1024,'KB')
