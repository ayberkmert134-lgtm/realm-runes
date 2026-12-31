# 3D ağaçlardan uzak görünüş levhaları: out/agac.webp + agaclar.js
import asyncio,json,io,sys
from playwright.async_api import async_playwright
from PIL import Image
import numpy as np
from scipy import ndimage as nd
C=5; N=320; K=2; Y=['#5f8a3e','#4d7a45','#a9b64a','#5a8044','#ffffff']
H=[('cam0',Y[0],.4,0),('ikiz0',Y[1],0,0),('hus0',Y[2],.5,0),('egri0',Y[3],0,0),('kuru1',Y[4],0,0)]; k=lambda L:[(a,b,c,1) for a,b,c,_ in L]
S=[('hurma0','#9db040',.3,0),('palm0','#8fb43c',.2,0),('akasya0','#9aa24c',0,0),('ilgin0','#d9b0a4',0,0),('yuka0','#94a552',.5,0)]
YA=[('mese0','#7d9f3c',0,0),('kiraz0','#f3b3cb',.3,0),('sogut1','#a2bd55',0,0),('uvez1','#d98a3a',0,0),('akhus0','#9fba4c',0,0)]
E2=[('cam2','#55813f',1.,0),('cam1','#6b9144',2.,0),('hus1','#c2b44a',0,0),('mese1','#6f9238',.8,0),('uvez0','#c9602f',.2,0)]
E3=[('hurma1','#aeb044',1.,0),('akasya1','#86984a',.6,0),('kuru0','#ffffff',1.,0),('ulu0','#7ea046',.4,0),('akhus1','#b9bd4e',.4,0)]
L=H+k(H)+S+YA+k(YA); X=E2+k(E2)+E3
async def m():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); p=await b.new_page(viewport={'width':800,'height':600}); p.on('console',lambda m:print(m.text[:300]) if m.type=='error' else None); p.on('pageerror',lambda e:print('HATA',e))
        await p.route('**/l.html',lambda r:r.fulfill(content_type='text/html',body='<style>*{margin:0}</style><body><script src=/levha.js></script>')); await p.goto('http://127.0.0.1:8140/l.html'); G=L+X
        o=await p.evaluate('([L,n,c,y])=>go(L,n,c,y)',[G,N*K,C,json.loads(sys.argv[1])]); u=await p.evaluate("document.querySelector('canvas').toDataURL('image/png')"); import base64; return o,Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA')
o,im=asyncio.run(m()); R=8; A=np.zeros((R*N,C*N,4)); src=np.asarray(im).astype(float)/255;
info=[None]*(R*C)
def koy(i,c):
    a=c[...,3]; q=a>.75; ix=nd.distance_transform_edt(~q,return_distances=False,return_indices=True) if q.any() else None; rgb=np.where(q[...,None],c[...,:3],c[ix[0],ix[1],:3]); y,x=divmod(i,C); A[y*N:(y+1)*N,x*N:(x+1)*N]=np.dstack([rgb,a])
def hucre(j):
    y,x=divmod(j,C); c=src[y*N*K:(y+1)*N*K,x*N*K:(x+1)*N*K]; P=c.copy(); P[...,:3]*=P[...,3:]; P=P.reshape(N,K,N,K,4).mean((1,3)); a=P[...,3]; return np.dstack([P[...,:3]/np.maximum(a,.02)[...,None],a])
for j in range(25): koy(j,hucre(j)); info[j]=o[j]
for j in range(15): koy(25+j,hucre(25+j)); info[25+j]=o[25+j]
f=Image.fromarray((np.clip(A,0,1)*255+.5).astype('u1'),'RGBA'); f.save('out/agac.webp',quality=78,method=6,exact=True); open('agaclar.js','w').write('/* agac3d/levha.py üretir: [en, boy çarpanı, gövde yeri, alt boşluk] */\nexport const AS=%d;\nexport const AG=%s;\n'%(R,json.dumps(info)))
v=Image.new('RGBA',f.size,(120,150,80,255)); v.alpha_composite(f); v.convert('RGB').resize((800,1280)).save('/tmp/a.png'); import os; print(os.path.getsize('out/agac.webp'))
