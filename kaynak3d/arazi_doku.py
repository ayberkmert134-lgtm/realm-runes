# harita arazi dokuları: Poly Haven / ambientCG (CC0), kaynak paket ZyFou/ProceduralTerrains → out/arazi.webp (renk) + out/arazih.webp (yükseklik) + arazid.js
import zlib,numpy as np,json,os
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, map_coordinates as mc
P='/home/claude/dis/har/ProceduralTerrains/public/textures/terrain/pbr/'; N=1024
def pbr(n,k=1.):
    b=zlib.decompress(open(P+n+'/1024.pbr','rb').read()); a=np.frombuffer(b,'u1',N*N*4).reshape(N,N,4)/255.; return a[...,:3].copy(),a[...,3].copy()
def tek(a,s=48): # büyük lekeleri düzle: tekrar göze batmasın
    m=np.stack([gf(a[...,i],s,mode='wrap') for i in range(3)],-1); return np.clip(a/(m+1e-4)*(m*.35+m.mean((0,1))*.65),0,1)
def ton(a,rgb,k=1.,kon=1.):
    t=np.array(rgb)/255.; m=a.mean((0,1)); g=a@np.array([.3,.55,.15]); r=a*(t/m); d=(g/g.mean())[...,None]; tekrenk=t*d; o=r*(1-k)+(tekrenk*.55+r*.45)*k; return np.clip(o.mean((0,1))+(o-o.mean((0,1)))*kon,0,1)
def nz(f,s): 
    r=np.random.default_rng(s); g=r.standard_normal((f,f)); Y,X=np.mgrid[0:N,0:N]/N*f; return mc(g,[Y,X],order=3,mode='grid-wrap')
def sm(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def kar(A,B,m): # yükseklikle karıştır
    (a,ha),(b,hb)=A,B; w=sm(-.3,.3,m-.5+(hb-ha)*.8); return a*(1-w[...,None])+b*w[...,None],ha*(1-w)+hb*w
L={}
def t(n,rgb=None,k=1.,kon=1.,s=48): a,h=pbr(n); a=tek(a,s); return (ton(a,rgb,k,kon) if rgb else a),h
L['cim']=kar(kar(t('Ground037',(98,112,52),.8,1.05),t('aerial_grass_rock',(94,106,48),.9,1.),sm(-1.,1.4,nz(9,1)+.6*nz(23,11))),t('Grass004',(88,108,46),.8,1.),sm(-.6,1.8,nz(11,2)+.6*nz(27,12))*.9)
L['orman']=kar(t('rocky_terrain_02',(64,74,36),.8,1.1),t('forest_leaves_02',(80,72,40),.85,.9),sm(-1.2,1.4,nz(10,3)+.8*nz(26,13)))
L['yamac']=t('aerial_rocks_02',(118,114,86),.75,1.05)
L['kaya']=t('rock_boulder_dry',(134,130,122),.8,1.35)
L['kum']=t('sand_03',(206,172,122),.95,1.4)
L['kumtas']=kar(t('sandstone_cracks',(182,128,80),.5,1.3),t('rock_face',(150,98,62),.6,1.4),sm(-1.2,1.2,nz(8,6)+.7*nz(21,16)))
L['kar']=kar(t('snow_02',(216,224,234),.9,.7),t('snow_01',(210,219,231),.9,.65),sm(-.6,1.6,nz(8,7)))
L['cakil']=kar(t('river_small_rocks',(132,120,100),.6,1.3),t('brown_mud_dry',(126,98,68),.6,1.15),sm(-1.2,1.2,nz(9,8)+.7*nz(24,18)))
Q=list(L); lin=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4); W=np.zeros((4*N,2*N,3)); Hh=np.zeros((4*512,2*512))
for i,q in enumerate(Q):
    a,h=L[q]; W[i//2*N:(i//2+1)*N,i%2*N:(i%2+1)*N]=np.clip(a,0,1); lo,hi=np.percentile(h,[2,98]); h=np.clip((h-lo)/(hi-lo),0,1); Hh[i//2*512:(i//2+1)*512,i%2*512:(i%2+1)*512]=h.reshape(512,2,512,2).mean((1,3))
im=Image.fromarray((W*255+.5).astype('u1')); im.save('out/arazi.webp',quality=62,method=6); Image.fromarray((Hh*255+.5).astype('u1')).convert('RGB').save('out/arazih.webp',quality=60,method=6); im.resize((800,1600)).save('/tmp/ard.png')
open('arazid.js','w').write('/* arazi_doku.py üretir */\nexport const AM=%s;\n'%json.dumps([[round(float(v),4) for v in lin(np.clip(L[q][0],0,1)).mean((0,1))] for q in Q])); print(Q,os.path.getsize('out/arazi.webp')//1024,os.path.getsize('out/arazih.webp')//1024,'KB')
