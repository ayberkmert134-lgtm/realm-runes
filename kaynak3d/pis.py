# Poly Haven / ambientCG dokularını ışığıyla tek resme pişirir
import numpy as np, json, os
from PIL import Image
from scipy import ndimage as nd
D='/home/claude/dis/tara/zem2/'; N=1024
def rd(f,g=0):
    im=Image.open(D+f).convert('L' if g else 'RGB'); im=im if im.width==N else im.resize((N,N),Image.LANCZOS); return np.asarray(im).astype(float)/255
def al(k):
    if k[0].isupper(): p=k+'_1K-JPG_'; return rd(p+'Color.jpg'),rd(p+'NormalGL.jpg'),rd(p+'AmbientOcclusion.jpg',1),rd(p+'Displacement.jpg',1)
    return rd(k+'_diff_1k.jpg'),rd(k+'_nor_gl_1k.jpg'),rd(k+'_ao_1k.jpg',1),rd(k+'_disp_1k.jpg',1)
gs=lambda A,s:nd.gaussian_filter(A,(s,s,0) if A.ndim==3 else s,mode='wrap')
def pis(k,kab=.8,ao=.8,duz=.55,sat=1.): # ışığı dokuya işle: soldan ve arkadan güneş
    C,n,a,h=al(k); n=n*2-1; g=C.mean(2,keepdims=True); C=np.clip(g+(C-g)*sat,0,1); lf=gs(C,90); C=C*(1-duz)+C*(C.mean((0,1))/np.maximum(lf,.03))*duz # büyük lekeleri düzle ki tekrar belli olmasın
    s=n[...,0]*-.55+n[...,1]*.6; s=s-s.mean(); return C*(1+kab*s)[...,None]*(1-ao+ao*a/a.mean())[...,None],h
def nz(f,seed):
    r=np.random.default_rng(seed); F=np.fft.fft2(r.normal(size=(N,N))); q=np.hypot(*np.meshgrid(np.fft.fftfreq(N)*N,np.fft.fftfreq(N)*N)); w=np.real(np.fft.ifft2(F*np.exp(-(q/f)**2))); return (w-w.mean())/w.std()
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def karis(A,B,m,h=None): return A*(1-m[...,None])+B*m[...,None]
def ton(C,hedef,renk=.6): # ortalamayı eski zeminin tonuna getir
    m=C.mean((0,1)); t=np.array(hedef)/255.; l=t.mean()/m.mean(); return np.clip(C*(l*(1-renk)+t/m*renk),0,1)
def keskin(C,k=.5): return np.clip(C+(C-gs(C,1.4))*k,0,1)
