# fotoğraftan taranmış ağaçları (Poly Haven, CC0) oyun için sadeleştirir: yaprak kümeleri kart resimlerine çizilir → /tmp/ag/<ad>.npz + atlas
import sys,os,glob,numpy as np
from numba import njit
from PIL import Image
from ince import oku,parca
Image.MAX_IMAGE_PIXELS=None
K='/home/claude/dis/ph/'; CIK='/tmp/ag/'; os.makedirs(CIK,exist_ok=True); H=128; SS=3; NK=8
@njit(cache=True)
def ciz(P,U,I,tx,sh,W,Z,C,A):
    th,tw=tx.shape[0],tx.shape[1]
    for t in range(len(I)):
        a,b,c=I[t]; x0,y0,z0=P[a]; x1,y1,z1=P[b]; x2,y2,z2=P[c]
        mnx=max(0,int(np.floor(min(x0,x1,x2)))); mxx=min(W-1,int(np.ceil(max(x0,x1,x2)))); mny=max(0,int(np.floor(min(y0,y1,y2)))); mxy=min(W-1,int(np.ceil(max(y0,y1,y2))))
        if mxx<mnx or mxy<mny: continue
        d=(y1-y2)*(x0-x2)+(x2-x1)*(y0-y2)
        if abs(d)<1e-9: continue
        for y in range(mny,mxy+1):
            for x in range(mnx,mxx+1):
                px=x+.5; py=y+.5; u=((y1-y2)*(px-x2)+(x2-x1)*(py-y2))/d; v=((y2-y0)*(px-x2)+(x0-x2)*(py-y2))/d; w=1-u-v
                if u<-.02 or v<-.02 or w<-.02: continue
                z=u*z0+v*z1+w*z2
                if z<=Z[y,x]: continue
                s=u*U[a,0]+v*U[b,0]+w*U[c,0]; r=u*U[a,1]+v*U[b,1]+w*U[c,1]; i=int((r%1.)*th)%th; j=int((s%1.)*tw)%tw
                if tx[i,j,3]<.4: continue
                Z[y,x]=z; A[y,x]=1.; k=sh[a]*u+sh[b]*v+sh[c]*w
                for q in range(3): C[y,x,q]=tx[i,j,q]*k
def doku(f,m,n=1024):
    d=os.path.dirname(f)+'/textures/'; g=None
    import json; g=json.load(open(f)); t=g['images'][g['textures'][m['pbrMetallicRoughness']['baseColorTexture']['index']]['source']]['uri']; a=np.asarray(Image.open(os.path.dirname(f)+'/'+t).convert('RGB').resize((n,n),Image.LANCZOS)).astype('f4')/255; al=np.ones((n,n,1),'f4')
    for x in glob.glob((os.path.dirname(f)+'/'+t).replace('_diff_','_alpha_').rsplit('.',1)[0]+'.*'): al=np.asarray(Image.open(x).convert('L').resize((n,n))).astype('f4')[...,None]/255
    return np.concatenate([a,al],-1)
def kmeans(X,w,k,seed=3):
    r=np.random.default_rng(seed); c=X[r.choice(len(X),1)]; d=((X-c[0])**2).sum(1)
    for _ in range(k-1): i=r.choice(len(X),p=d/d.sum()); c=np.vstack([c,X[i]]); d=np.minimum(d,((X-X[i])**2).sum(1))
    for _ in range(14):
        D=((X[:,None]-c[None])**2).sum(-1); y=D.argmin(1)
        for i in range(k):
            m=y==i
            if m.any(): c[i]=np.average(X[m],axis=0,weights=w[m])
    return y,c
def yap(ad,yol,sec,yaprak,dal,k=64,ust=.6,oran=1.,renk=(1,1,1),kon=1.,gb=0):
    f=glob.glob(K+f'n*/{yol}/1k/*.gltf')[0]; g,L=oku(f); L=[m for m in L if sec in m['ad']]; Y=[m for m in L if any(y in m['mat']['name'] for y in yaprak)]; D=[m for m in L if any(m['mat']['name'].endswith(y) for y in dal)]
    if gb: # gövde ile yaprak tek modelde: en büyük parça gövde
        m=Y[0]; n,l=parca(m['I'],len(m['P'])); b=np.argsort(-np.bincount(l[m['I'][:,0]],minlength=n))[:gb]; d=np.isin(l[m['I'][:,0]],b); D=[dict(m,I=m['I'][d])]; Y=[dict(m,I=m['I'][~d])]
    P=[];U=[];I=[];T=[];S=[];o=0;ns=0; tx=[]
    for q,m in enumerate(Y):
        n,l=parca(m['I'],len(m['P'])); P.append(m['P']);U.append(m['U']);I.append(m['I']+o);S.append(l+ns); ns+=n; T.append(np.full(len(m['I']),q)); o+=len(m['P']); tx.append(doku(f,m['mat']))
    P=np.concatenate(P);U=np.concatenate(U);I=np.concatenate(I);S=np.concatenate(S);T=np.concatenate(T); gv=(D or Y)[0]['P']; al=gv[:,1].min(); mrk=np.array([0,0,0.]); alt=gv[gv[:,1]<al+.05*(P[:,1].max()-al)]; mrk[[0,2]]=alt[:,[0,2]].mean(0); mrk[1]=al
    P=P-mrk; boy=P[:,1].max(); n=S.max()+1; cnt=np.maximum(np.bincount(S,minlength=n),1); X=np.stack([np.bincount(S,P[:,i],n)/cnt for i in range(3)],1); ty=S[I[:,0]]; w=np.bincount(ty,minlength=n).astype('f8')
    dl=np.flatnonzero(w>0); sb=np.random.default_rng(1).choice(dl,min(len(dl),9000),replace=False); y0,c=kmeans(X[sb],w[sb]+1,k); y=np.concatenate([((X[i:i+4000,None]-c[None])**2).sum(-1).argmin(1) for i in range(0,n,4000)])
    ort=X.mean(0); ort[1]=np.percentile(X[:,1],35); R=np.abs(X-ort).max(0)+1e-6; kt=y[ty]; atl=np.zeros((NK*H,NK*H,4),'f4'); V=[]
    ds=np.clip(np.sqrt((((P-ort)/R)**2).sum(1)),0,1); isik=.50+.50*ds**1.2; isik*=.80+.20*np.clip(P[:,1]/boy,0,1)
    for i in range(k):
        m=kt==i
        if m.sum()<4: continue
        ii=I[m]; tt=T[m]; vs=np.unique(ii); p=P[vs]; cc=c[i]; dis=(cc-ort)/R; dis[1]*=.6; nn=dis/(np.linalg.norm(dis)+1e-6)*.85+np.array([0,ust,0]); nn/=np.linalg.norm(nn); up=np.array([0,1,0.])-nn*nn[1]; up/=np.linalg.norm(up)+1e-9; rt=np.cross(up,nn)
        q=np.stack([(p-cc)@rt,(p-cc)@up,(p-cc)@nn],1); lo=np.percentile(q,1,axis=0); hi=np.percentile(q,99,axis=0); mx=(lo+hi)/2; r=max(hi[0]-lo[0],hi[1]-lo[1])/2*1.04; W=H*SS
        QQ=np.zeros((len(P),3)); QQ[vs]=np.stack([(q[:,0]-mx[0])/r*.5*W+W/2,W/2-(q[:,1]-mx[1])/r*.5*W,q[:,2]],1); zr=(q[:,2]-lo[2])/(hi[2]-lo[2]+1e-6); sh=np.zeros(len(P)); sh[vs]=isik[vs]*(.62+.38*np.clip(zr,0,1))
        Z=np.full((W,W),-1e9); C=np.zeros((W,W,3)); A=np.zeros((W,W))
        for t in range(len(tx)):
            if (tt==t).any(): ciz(QQ,U,ii[tt==t],tx[t].astype('f8'),sh,W,Z,C,A)
        a=A.reshape(H,SS,H,SS).mean((1,3)); s=C.reshape(H,SS,H,SS,3).sum((1,3))/np.maximum(A.reshape(H,SS,H,SS).sum((1,3)),1)[...,None]
        gx,gy=i%NK,i//NK; atl[gy*H:(gy+1)*H,gx*H:(gx+1)*H,:3]=s; atl[gy*H:(gy+1)*H,gx*H:(gx+1)*H,3]=a; V.append((cc+rt*mx[0]+up*mx[1]+nn*(mx[2]*.6),rt*r,up*r,nn,i))
    # saydam yerlere yakın renk yay
    from scipy.ndimage import distance_transform_edt as edt
    e=edt(atl[...,3]<.12,return_distances=False,return_indices=True); atl[...,:3]=atl[...,:3][e[0],e[1]]; atl[...,:3]=np.clip((atl[...,:3]-atl[...,:3].mean((0,1)))*kon+atl[...,:3].mean((0,1)),0,1)*np.array(renk); atl=np.clip(atl,0,1)
    Image.fromarray((atl*255).astype('u1'),'RGBA').save(CIK+ad+'.png')
    kp=[]; b=0; gP=[];gN=[];gU=[];gI=[]
    for m in D: gP.append(m['P']-mrk);gN.append(m['N']);gU.append(m['U']);gI.append(m['I']+b); b+=len(m['P'])
    np.savez(CIK+ad+'.npz',boy=boy,ort=ort,R=R,kart=np.array([np.concatenate([v[0],v[1],v[2],v[3],[v[4]]]) for v in V]),gP=np.concatenate(gP) if gP else np.zeros((0,3)),gN=np.concatenate(gN) if gP else np.zeros((0,3)),gU=np.concatenate(gU) if gP else np.zeros((0,2)),gI=np.concatenate(gI) if gP else np.zeros((0,3),'i8'),kabuk=(os.path.dirname(f)+'/'+g['images'][g['textures'][D[0]['mat']['pbrMetallicRoughness']['baseColorTexture']['index']]['source']]['uri']) if D else '')
    print(ad,'boy %.1f'%boy,'kart',len(V),'dolu %.2f'%atl[...,3].mean(),flush=True)
TUR={
 'cam0':dict(yol='fir_sapling_medium',sec='_a_',yaprak=['twigs'],dal=['branches'],ust=.35),
 'cam1':dict(yol='fir_sapling_medium',sec='_b_',yaprak=['twigs'],dal=['branches'],ust=.35),
 'cam2':dict(yol='fir_sapling_medium',sec='_c_',yaprak=['twigs'],dal=['branches'],ust=.35),
 'mese':dict(yol='island_tree_01',sec='',yaprak=['leaves','branches'],dal=['island_tree_01']),
 'cinar':dict(yol='jacaranda_tree',sec='',yaprak=['leaves'],dal=['trunk']),
 'akag':dict(yol='tree_small_02',sec='',yaprak=['leaves','branches'],dal=['trunk']),
 'akasya':dict(yol='island_tree_02',sec='',yaprak=['leaves','branches'],dal=['island_tree_02'],ust=.9),
 'kiver':dict(yol='quiver_tree_02',sec='',yaprak=['quiver'],dal=[],gb=1),
 'cali':dict(yol='searsia_burchellii',sec='large',yaprak=['leaves','twigs','burchellii'],dal=[]),
 'cali2':dict(yol='searsia_lucida',sec='_a_',yaprak=['leaves','twigs','lucida'],dal=[])}
if __name__=='__main__':
    for a in sys.argv[1:] or TUR: yap(a,**TUR[a])
