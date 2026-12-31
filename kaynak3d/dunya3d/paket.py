# ağaç kartları + gövde + kaya → out/orman.bin, /tmp/hd/orman/*.png (renk), /tmp/hd/ormann/*.png (kabartma)
import sys,json,os,glob,shutil,numpy as np
sys.path.insert(0,'/home/claude/k3/bl'); sys.path.insert(0,'.')
from PIL import Image
from ince import oku
from pis import sade
K='/home/claude/dis/ph/'
AG=['cam0','cam1','cam2','mese','cinar','akag','akasya','kiver','cali','cali2']
ISIK=dict(cam0=1.45,cam1=1.45,cam2=1.45,mese=2.1,cinar=1.9,akag=1.55,akasya=2.0,kiver=1.35,cali=1.9,cali2=1.7)
KAYA=[('namaqualand_boulder_03',''),('namaqualand_boulder_04',''),('boulder_01',''),('namaqualand_boulder_06',''),('rock_moss_set_01','rock01'),('rock_moss_set_01','rock02'),('rock_moss_set_01','rock04'),('rock_moss_set_02','rock13'),('rock_moss_set_02','rock11'),('namaqualand_cliff_02',''),('dead_tree_trunk_02',''),('tree_stump_01','')]
for d in ('orman','ormann','ormank'): shutil.rmtree('/tmp/hd/'+d,ignore_errors=True); os.makedirs('/tmp/hd/'+d)
def srgb(x): return x
def kay(P,N,U,I,hed,hata=.02,ku=1.,iz=0):
    if iz: g=np.round(P/iz).astype('i8'); _,x,v=np.unique(g,axis=0,return_index=True,return_inverse=True); v=v.ravel(); n=np.bincount(v); P=np.stack([np.bincount(v,P[:,i])/n for i in range(3)],1); N=np.stack([np.bincount(v,N[:,i])/n for i in range(3)],1); U=U[x]; I=v[I]; I=I[(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2])]; I=np.unique(np.sort(I,1),axis=0,return_index=True)[1]*0+0 if 0 else I
    q=np.round(np.concatenate([P*4000,U*2000],1)).astype('i8'); _,ix,iv=np.unique(q,axis=0,return_index=True,return_inverse=True); iv=iv.ravel(); n=np.zeros((len(ix),3)); np.add.at(n,iv,N); n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9; p,u,i=P[ix],U[ix],iv[I]; i=i[(i[:,0]!=i[:,1])&(i[:,1]!=i[:,2])&(i[:,0]!=i[:,2])]
    ds=np.zeros(i.size,'u4'); r=sade(ds,i.ravel().astype('u4'),p.astype('f4'),np.concatenate([n,u],1).astype('f4'),np.array([.25*ku]*3+[.6*ku]*2,'f4'),hed*3,hata); j=ds[:r].astype(int); k=np.unique(j); m=np.zeros(len(p),int); m[k]=np.arange(len(k)); return p[k],n[k],u[k],m[j].reshape(-1,3)
M=[]; KB=[]  # KB: (renk yolu, kabartma yolu)
def katman(yol):
    if yol not in KB: KB.append(yol)
    return KB.index(yol)
for a,ad in enumerate(AG):
    d=np.load(f'/tmp/ag/{ad}.npz'); im=np.asarray(Image.open(f'/tmp/ag/{ad}.png')).astype('f4')/255; c=im[...,:3]*ISIK[ad]; c=c/(1+np.maximum(c-.75,0)); im=np.dstack([np.clip(c,0,1),im[...,3]]); Image.fromarray((im*255).astype('u1'),'RGBA').save(f'/tmp/hd/orman/{a:02d}.png')
    b=float(d['boy']); P=[];N=[];U=[];W=[];A=[];I=[];L=[]; ort,R=d['ort'],d['R']; e=.5/1024
    KT=d['kart']
    if ad.startswith('cam'): # iğne yapraklı: sık dursun diye ikinci, döndürülmüş kat
        t=np.deg2rad(52); Rm=np.array([[np.cos(t),0,np.sin(t)],[0,1,0],[-np.sin(t),0,np.cos(t)]]); K2=KT.copy()
        for q in (0,3,6,9): K2[:,q:q+3]=K2[:,q:q+3]@Rm.T
        K2[:,1]*=.965; KT=np.concatenate([KT,K2]); KT[:,3:9]*=1.22
    for k in KT:
        o,r,u,nn,h=k[:3],k[3:6],k[6:9],k[9:12],int(k[12]); s=sum(map(len,P)); gx,gy=h%8,h//8
        for x,y in((-1,-1),(1,-1),(1,1),(-1,1)):
            p=o+r*x+u*y; dis=(p-ort)/R; n=dis/(np.linalg.norm(dis)+1e-6)*.75+np.array([0,.45,0])+nn*.25; P.append([p]);N.append([n/np.linalg.norm(n)]);U.append([[(gx+(x*.5+.5))/8+(-x)*e,(gy+(.5-y*.5))/8+y*e]]); W.append([min(1,p[1]/b*.6+np.linalg.norm(p[[0,2]])/b*.8)]);A.append([1.]);L.append([a])
        I+=[[s,s+1,s+2],[s,s+2,s+3]]
    P=np.concatenate(P);N=np.concatenate(N);U=np.concatenate(U);W=np.concatenate(W);L=np.concatenate(L);I=np.array(I); nk=len(I)
    if len(d['gI']):
        ky=str(d['kabuk'])
        from ince import parca
        nc,lb=parca(d['gI'],len(d['gP'])); tl=lb[d['gI'][:,0]]; ar=np.bincount(tl,np.linalg.norm(np.cross(d['gP'][d['gI'][:,1]]-d['gP'][d['gI'][:,0]],d['gP'][d['gI'][:,2]]-d['gP'][d['gI'][:,0]]),axis=1),nc); iyi=np.isin(tl,np.argsort(-ar)[:14 if ad=='cinar' else 60])
        gp,gn,gu,gi=kay(d['gP']/b,d['gN'],d['gU'],d['gI'][iyi],{'kiver':200,'cam0':130,'cam1':110,'cam2':100}.get(ad,210),.3 if ad=='cinar' else .12,.02 if ad=='cinar' else .12,.011 if ad=='cinar' else 0); gp=gp*b; l=katman(ky); print(ad,'gövde',len(gi),'uv',gu.min(0).round(2),gu.max(0).round(2)); gu=gu-np.floor(gu.min(0)); s=len(P); 
        P=np.concatenate([P,gp]);N=np.concatenate([N,gn]);U=np.concatenate([U,gu]);W=np.concatenate([W,np.clip(gp[:,1]/b,0,1)**2*.35]);L=np.concatenate([L,np.full(len(gp),100+l)]);I=np.concatenate([gi+s,I])
    M.append((ad,P/b,N,U,W,L,I,len(I)))
for y,sec in KAYA:
    f=glob.glob(K+f'n*/{y}/1k/*.gltf')[0]; g,Q=oku(f); Q=[m for m in Q if sec in m['ad']]; m=Q[0]; P=m['P']; lo,hi=P.min(0),P.max(0); s=max(hi[0]-lo[0],hi[2]-lo[2]); P=(P-[(lo[0]+hi[0])/2,lo[1],(lo[2]+hi[2])/2])/s; ky=os.path.dirname(f)+'/'+g['images'][g['textures'][m['mat']['pbrMetallicRoughness']['baseColorTexture']['index']]['source']]['uri']; l=katman(ky); V=[]
    for hed in ((1500,300) if 'cliff' in y else (760,170)): p,n,u,i=kay(P,m['N'],m['U'],m['I'],hed,.08); u=u-np.floor(u.min(0)+1e-4); V.append((p,n,u,i))
    s0=len(V[0][0]); P=np.concatenate([v[0] for v in V]);N=np.concatenate([v[1] for v in V]);U=np.concatenate([v[2] for v in V]);I=np.concatenate([V[0][3],V[1][3]+s0]); print(y,sec,len(V[0][3]),len(V[1][3]),'uv',U.min(0).round(2),U.max(0).round(2),'boy',P[:,1].max().round(2)); M.append(('k_'+y+('_'+sec if sec else ''),P,N,U,np.zeros(len(P)),np.full(len(P),100+l),I,len(V[0][3])))
# kabuk ve kaya dokuları: katman başına bir 1024
for i,y in enumerate(KB):
    c=np.asarray(Image.open(y).convert('RGB').resize((512,512),Image.LANCZOS)).astype('f4')/255; c=np.clip(c*1.18,0,1); Image.fromarray((c*255).astype('u1'),'RGB').save(f'/tmp/hd/ormank/{i:02d}.png')
    n=np.asarray(Image.open(y.replace('_diff_','_nor_gl_')).convert('RGB').resize((512,512),Image.LANCZOS)).astype('f4')/255; ar=y.replace('_diff_','_arm_'); rg=os.path.exists(ar); ar=ar if rg else y.replace('_diff_','_rough_'); r=np.asarray(Image.open(ar).convert('RGB').resize((512,512),Image.LANCZOS)).astype('f4')/255
    Image.fromarray((np.dstack([n[...,0],n[...,1],r[...,1]])*255).astype('u1'),'RGB').save(f'/tmp/hd/ormann/{i:02d}.png')
H={'n':len(AG),'m':[]}; B=b''
for ad,P,N,U,W,L,I,n0 in M:
    s=np.abs(P).max(); L=np.where(L>=100,L-100+len(AG),L); v=np.zeros(len(P),dtype=[('p','<i2',4),('n','i1',4),('u','<i2',2)]); v['p'][:,:3]=np.round(P/s*32000); v['p'][:,3]=L; v['n'][:,:3]=np.round(N*127); v['n'][:,3]=np.round(W*127); v['u']=np.round(np.clip(U,-15,15)*2048); i=I.astype('<u2'); assert len(P)<65536
    H['m'].append(dict(ad=ad,s=float(s),v=len(P),i=int(i.size),l=n0*3,o=len(B))); B+=v.tobytes()+i.tobytes(); B+=b'\0'*(-len(B)%4)
h=json.dumps(H).encode(); h+=b' '*(-len(h)%4); import gzip; open('/home/claude/k3/out/orman.bin','wb').write(gzip.compress(np.uint32(len(h)).tobytes()+h+B,9)); print('katman',len(AG)+len(KB),'bayt',os.path.getsize('/home/claude/k3/out/orman.bin'))
