# HD kabartma: gerçek normal haritası olan katmanlar kaynaktan, ötekiler dokudan kestirim → X=RGB, Y=A (KTX2 normal kipi)
import json,os,numpy as np; from PIL import Image; from scipy import ndimage as nd
SN=json.loads(open('dokular.js').read().split('SN=')[1].split(',SM')[0]); G=lambda a,s:nd.gaussian_filter(a,s,mode='wrap'); os.makedirs('/tmp/hd/kab',exist_ok=True)
K=dict(kkiremit=1.5,arduvaz=1.3,padavra=1.3,saz=1.2,tas=1.4,kumtasi=1.0,siva=.45,ahsap=1.,kalas=1.1,kaya=1.3,kabuk=1.4,altin=.12,demir=.5,kumas=.5,yaprak=.6,igne=.5,yosun=1.,turkuaz=.6,toprakis=.6,duz=0)
KT={'kahsap':'WoodTrim','kkiremit':'RoundTiles','kmoloz':'UnevenBrick','ksiva':'Plaster','ktugla':'Brick','kpervaz':'RockTrim'}
for i,n in enumerate(SN):
    if n in KT:
        a=np.asarray(Image.open(f'/home/claude/dis/koykit/glTF/T_{KT[n]}_Normal.png').convert('RGB').resize((1024,1024),Image.LANCZOS)).astype(float)/127.5-1; nx,ny=a[::-1,:,0]*1.15,a[::-1,:,1]*1.15
    else:
        A=np.asarray(Image.open(f'/tmp/hd/doku/{i:02d}.png')).astype(float)/255; L=A@[.35,.5,.15]; L=(L-G(L,100))/(L.std()+.03); H=1.1*G(L,1.2)+2.*G(L,3.5)+3.4*G(L,9); k=K.get(n,1.1)*1.25; gx=(np.roll(H,-1,1)-np.roll(H,1,1))*k*.8; gy=(np.roll(H,-1,0)-np.roll(H,1,0))*k*.8; z=1/np.sqrt(gx*gx+gy*gy+1); nx,ny=-gx*z,-gy*z
    o=np.stack([nx]*3+[ny],2)*.5+.5; Image.fromarray((np.clip(o,0,1)*255+.5).astype('u1'),'RGBA').resize((512,512),Image.BOX).save(f'/tmp/hd/kab/{i:02d}.png')
