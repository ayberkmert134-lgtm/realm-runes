# gökyüzü ışığı: Poly Haven pure sky HDRI (CC0) → out/gok.bin (4 gök, 256x128 RGBE; güneş ayrı ışık olduğu için kırpılır)
import numpy as np,gzip
D='/home/claude/dis/oga/sky/'; L=['kloofendal_48d_partly_cloudy_puresky','belfast_sunset_puresky','qwantani_night_puresky','kloofendal_overcast_puresky']; W,H=256,128
def oku(f):
    b=open(f,'rb').read(); i=b.index(b'\n\n')+2; j=b.index(b'\n',i); s=b[i:j].split(); h,w=int(s[1]),int(s[3]); p=j+1; o=np.zeros((h,w,4),'u1'); a=np.frombuffer(b,'u1')
    for y in range(h):
        assert a[p]==2 and a[p+1]==2; p+=4
        for c in range(4):
            x=0
            while x<w:
                n=int(a[p]); p+=1
                if n>128: o[y,x:x+n-128,c]=a[p]; p+=1; x+=n-128
                else: o[y,x:x+n,c]=a[p:p+n]; p+=n; x+=n
    return o[...,:3].astype('f4')*np.exp2(o[...,3:4].astype('f4')-136)
B=b''
for n in L:
    a=oku(D+f'{n}/{n}_1k.hdr'); h,w,_=a.shape; lum=a.mean(-1); m=np.percentile(lum[:h//2],97); a=np.minimum(a,m*3); a=a.reshape(H,h//H,W,w//W,3).mean((1,3)); u=a[:H//2]; wt=np.cos(np.linspace(np.pi/2,0,H//2))[:,None,None]*0+np.sin((np.arange(H//2)+.5)/H*np.pi)[:,None,None]; o=(u*wt).sum((0,1))/(wt.sum()*W); k=1/ o.mean(); a=a*k; print(n,o*k,'tepe',a.max())
    e=np.ceil(np.log2(np.maximum(a.max(-1),1e-8))); r=np.zeros((H,W,4),'u1'); r[...,:3]=np.clip(np.round(a*np.exp2(8-e)[...,None]),0,255); r[...,3]=e+128; B+=r.tobytes()
open('/home/claude/k3/out/gok.bin','wb').write(gzip.compress(B,9)); print(len(gzip.compress(B,9)))
