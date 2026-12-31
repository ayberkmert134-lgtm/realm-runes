# gerçek insan gövdeleri (Quaternius, CC0): glTF oku, bizim iskelete oturt, sadeleştir, dokudan renk al
import json,numpy as np,os
from PIL import Image
K='/home/claude/dis/kar/hat/assets/govde/'; CT={5126:'f4',5123:'u2',5121:'u1',5125:'u4'}; NC=dict(SCALAR=1,VEC2=2,VEC3=3,VEC4=4,MAT4=16); _g={}
yon=lambda n: n/(np.linalg.norm(n,axis=1,keepdims=True)+1e-9)
def oku(f):
    if f in _g: return _g[f]
    J=json.load(open(K+f+'.gltf')); d=os.path.dirname(K+f)+'/'; B=open(d+J['buffers'][0]['uri'],'rb').read()
    def acc(i): a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); n=NC[a['type']]; dt=np.dtype(CT[a['componentType']]); st=v.get('byteStride',0); q=np.frombuffer(B,dt,a['count']*n,o).reshape(-1,n) if not st or st==n*dt.itemsize else np.stack([np.frombuffer(B,dt,n,o+st*k) for k in range(a['count'])]); return q
    jn=[J['nodes'][j]['name'] for j in J['skins'][0]['joints']] if J.get('skins') else []; ib=acc(J['skins'][0]['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1).astype(float) if jn else None
    L={}
    for nd in J['nodes']:
        if 'mesh' not in nd: continue
        TM=np.eye(4)
        if not jn:
            x,y,z,w=nd.get('rotation',(0,0,0,1)); R=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]]); TM[:3,:3]=R*np.array(nd.get('scale',(1,1,1))); TM[:3,3]=nd.get('translation',(0,0,0))
        for p in J['meshes'][nd['mesh']]['primitives']:
            a=p['attributes']; m=J['materials'][p['material']]; t=m.get('pbrMetallicRoughness',{}).get('baseColorTexture'); im=d+J['images'][J['textures'][t['index']]['source']]['uri'] if t else None
            L.setdefault(J['meshes'][nd['mesh']]['name'],[]).append(dict(P=acc(a['POSITION']).astype(float)@TM[:3,:3].T+TM[:3,3],N=yon(acc(a['NORMAL']).astype(float)@np.linalg.inv(TM[:3,:3])),T=acc(a['TEXCOORD_0']).astype(float),I=acc(p['indices'])[:,0].astype(int).reshape(-1,3),J=acc(a['JOINTS_0']).astype(int) if 'JOINTS_0' in a else None,W=acc(a['WEIGHTS_0']).astype(float) if 'WEIGHTS_0' in a else None,im=im,mat=m['name']))
    _g[f]=(L,jn,{n:np.linalg.inv(ib[i])[:3,3] for i,n in enumerate(jn)} if jn else {}); return _g[f]

import fast_simplification as fs
from scipy.spatial import cKDTree
_im={}
def renk(im,T): # küçültülmüş dokudan köşe rengi (sRGB 0-1)
    if im not in _im: q=Image.open(im).convert('RGB'); q=q.resize((256,256),Image.BOX); _im[im]=np.asarray(q)/255.
    a=_im[im]; u=(T%1)*256; return a[np.clip(u[:,1].astype(int),0,255),np.clip(u[:,0].astype(int),0,255)]
def esle(jn):
    m={}
    for n in jn:
        s='L' if n.endswith('_l') else 'R'; k=None
        if n in('root','pelvis'): k='hips'
        elif n=='spine_01': k='sp1'
        elif n=='spine_02': k='sp2'
        elif n=='spine_03' or 'clavicle' in n: k='sp3'
        elif n=='neck_01': k='nk'
        elif n=='Head': k='hd'
        elif 'upperarm' in n: k='ua'+s
        elif 'lowerarm' in n: k='fa'+s
        elif 'thigh' in n: k='th'+s
        elif 'calf' in n: k='sh'+s
        elif 'foot' in n or 'ball' in n: k='ft'+s
        else: k='ha'+s
        m[n]=k
    return m
def yakin(P,N,W,C,v,k=4):
    d,i=cKDTree(P).query(v,k=k); w=1/(d+1e-4)**2; w/=w.sum(1,keepdims=True); n=(N[i]*w[...,None]).sum(1); n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9; return n,(W[i]*w[...,None]).sum(1),(C[i]*w[...,None]).sum(1)
import os
DETAY=float(os.environ.get('DETAY','1'))
def parca(Z,BP,f,ad,tris,fn,sec=None,kafa=0,sis=0,olc=1.,kf=None):
    """f dosyasından adı 'ad' ile seçilen parçaları Z'ye ekler; fn(ad,malzeme,renk sRGB,konum)->(doğrusal renk,katman,boya)"""
    tris=(lambda t0:(lambda n:t0(n)*DETAY) if callable(t0) else t0*DETAY)(tris)
    L,jn,B=oku(f); nb=len(Z.B); mp=esle(jn) if jn else {}; tb=cKDTree
    for nm,prs in L.items():
        if not ad(nm): continue
        for p in prs:
            if p['im'] is None: continue
            P,N,I=p['P'].copy(),p['N'],p['I']; W=np.zeros((len(P),nb))
            if p['J'] is None: W[:,Z.ix['hd']]=1; P=(P-(kf if kf is not None else KAFA))*olc+BP['hd']
            else:
                ws=p['W']/(p['W'].sum(1,keepdims=True)+1e-9); D=np.zeros_like(P)
                for q in range(4):
                    for j in np.unique(p['J'][:,q]):
                        r=p['J'][:,q]==j; n=jn[j]; k=mp[n]; W[r,Z.ix[k]]+=ws[r,q]
                        a=ANA[k]; o=B[a]; x=P[r]-o
                        if k[:2]=='ua': x=x*[ (BP['faL'][0]-BP['uaL'][0])/(B['lowerarm_l'][0]-B['upperarm_l'][0]),1,1]
                        elif k[:2]=='fa': x=x*[ (BP['haL'][0]-BP['faL'][0])/(B['hand_l'][0]-B['lowerarm_l'][0]),1,1]
                        elif k[:2]=='th': x=x*[1,(BP['thL'][1]-BP['shL'][1])/(B['thigh_l'][1]-B['calf_l'][1]),1]
                        elif k[:2]=='sh': x=x*[1,(BP['shL'][1]-BP['ftL'][1])/(B['calf_l'][1]-B['foot_l'][1]),1]
                        D[r]+=(x+BP[k])*ws[r,q:q+1]
                P=D
            if sec is not None:
                ok=sec(W,Z.ix)[I].all(1); I=I[ok]
            if not len(I): continue
            C=renk(p['im'],p['T']); u,iv=np.unique(np.round(P*4000).astype(int),axis=0,return_inverse=True); iv=iv.ravel(); V0=np.zeros((len(u),3)); np.add.at(V0,iv,P); V0/=np.bincount(iv)[:,None]; F=iv[I]; F=F[(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,0]!=F[:,2])]
            t=tris(nm) if callable(tris) else tris; t=max(24,int(t*len(I)/sum(len(z['I']) for z in prs if z['im'])))
            v,g=fs.simplify(V0.astype('f4'),F.astype('i4'),1-t/len(F),agg=5) if len(F)>t else (V0,F); v=np.asarray(v,float); g=np.asarray(g)
            us,iv2=np.unique(g,return_inverse=True); v=v[us]; g=iv2.reshape(-1,3)
            uz=np.unique(I); n,w,c=yakin(P[uz],N[uz],W[uz],C[uz],v); fnm=np.cross(v[g[:,1]]-v[g[:,0]],v[g[:,2]]-v[g[:,0]]); ters=(fnm*n[g].mean(1)).sum(1).mean()<0
            if ters: g=g[:,::-1]
            if sis: v=v+n*sis
            o=np.argsort(-w,1)[:,:3]; bw=np.take_along_axis(w,o,1); bw/=bw.sum(1,keepdims=True)+1e-9; cl,M,E=fn(nm,p['mat'],c,v); M=np.broadcast_to(M,(len(v),)).copy(); E=np.broadcast_to(np.asarray(E,float),(len(v),)).copy(); Z.add(v,g,n,cl,np.ones(len(v))*.95,M,o,bw,E)
ANA={'hips':'pelvis','sp1':'spine_01','sp2':'spine_02','sp3':'spine_03','nk':'neck_01','hd':'Head'}
for s,q in(('L','l'),('R','r')): ANA.update({'ua'+s:'upperarm_'+q,'fa'+s:'lowerarm_'+q,'ha'+s:'hand_'+q,'th'+s:'thigh_'+q,'sh'+s:'calf_'+q,'ft'+s:'foot_'+q})
KAFA=(0.,1.6,-.017)
lin=lambda c: np.where(c<=.04045,c/12.92,((np.clip(c,0,1)+.055)/1.055)**2.4)
if __name__=='__main__':
    import asker as A
    L,jn,b=oku('kiyafet/Male_Ranger'); print(jn)
    for n in jn: print(n,b[n].round(3)) if not any(z in n for z in('index','middle','ring','pinky','thumb')) else 0
    print({k:v.round(3).tolist() for k,v in A.BP.items()})
