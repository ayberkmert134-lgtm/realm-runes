# gerçekçi askerler ve halk: kahraman gövdesi (MakeHuman, CC0) + zırh/miğfer/çizme/silah tek örgüde birleşir, görünmeyen yüzler atılır, üç kademeye sadeleşir
# python yontu/asker3.py 0inf 0eli ... → out/w<id>.bin ;  dokular: /tmp/hd/asker/*.png (6 gövde, 1024x512), /tmp/hd/askern
import sys,os,json,gzip,numpy as np
sys.argv=[sys.argv[0]]+sys.argv[1:]
sys.path.insert(0,'/home/claude/k3/bl'); import pis
from pis import ortu,sahne,sade,_L; import ctypes as ct
OUT='/home/claude/k3/out/'
KM=['hips','sp1','sp2','sp3','nk','hd']+[a+s for s in 'LR' for a in('ua','fa','ha','th','sh','ft')]+['sil','kal','yay','kir','ok','p1','p2']; IX={k:i for i,k in enumerate(KM)}; GV=['0m','0f','1m','1f','2m','2f']
def oku(f):
    b=open(OUT+f+'.bin','rb').read(); b=gzip.decompress(b) if b[:2]==b'\x1f\x8b' else b; n=int(np.frombuffer(b[4:8],'<u4')[0]); H=json.loads(b[8:8+n]); B=b[8+n:]; dt={'p':'<u2','nm':'i1','c':'u1','bi':'u1','bw':'u1','uv':'<u2','an':'<f2','ix':'<u4' if H.get('i32') else '<u2'}; D={k:np.frombuffer(B,dt[k],H['off'][k][1],H['off'][k][0]) for k in H['off']}; return H,D
class Parca: pass
def al(f,gr=None,ly=0,kem=None,sec=None):
    H,D=oku(f); r=Parca(); n=H['n']; ix=D['ix'].astype(int)
    if gr: ix=np.concatenate([ix[a:a+c] for a,c in(H['gr'][g] for g in gr)])
    elif 'lod' in H: ix=ix[:H['lod'][0][1]]
    P=D['p'].reshape(-1,4)[:,:3]/65535*H['s']+np.array(H['lo']); NM=D['nm'].reshape(-1,4); BI=D['bi'].reshape(-1,4).copy(); BW=D['bw'].reshape(-1,4)
    if sec: T=ix.reshape(-1,3); T=T[sec(P,NM[:,3],BI,BW)[T].all(1)]; ix=T.ravel()
    u,iv=np.unique(ix,return_inverse=True); r.P=P[u]; r.N=NM[u,:3]/127.; r.m=NM[u,3].astype(int); r.C=D['c'].reshape(-1,4)[u]/255.; r.bi=BI[u,:3].astype(int); r.e=BI[u,3]; r.bw=BW[u,:3]/255.; r.uv=D['uv'].reshape(-1,2)[u]/65535. if 'uv' in D else np.zeros((len(u),2)); r.I=iv.reshape(-1,3); r.ly=np.full(len(u),ly)
    if kem is not None: r.bi=kem[r.bi]
    return r
def an(f): H,D=oku(f); return H['clip'],H['nb'],D['an'].reshape(H['fr'],H['nb'],3,4)
def pel(ad): # eski asker dosyasında pelerin kemiklerinin yeri
    r=al(ad); b=r.bi[np.arange(len(r.bi)),r.bw.argmax(1)]; k=[q for q in range(18,b.max()+1) if (b==q).any() and set(np.unique(r.m[b==q]))=={11}]; return k[:2] if len(k)>1 else [99,99]
def silah(p1):
    def f(P,m,BI,BW): b=BI[np.arange(len(BI)),BW[:,:3].argmax(1)]; return (np.isin(m,(6,9,8))&(b==14))|((b>=18)&(b<p1))
    return f
def m44(M): r=np.zeros(M.shape[:-2]+(4,4)); r[...,:3,:]=M; r[...,3,3]=1; return r
def binek(tr,A,cl,p2,L):
    # gerçekçi at/deve (yontu/binek.py): binici eski atın gövdesine göre durduğu gibi yeni sırta oturur
    Z=np.load(f'/tmp/binek/{tr}.npz'); nk=int(Z['nk']); F=np.concatenate([Z['F_'+k][:cl[k][1]+1] for k in sorted(cl,key=lambda k:cl[k][0])]); assert len(F)==len(A),(len(F),len(A)); H=m44(F.astype(float)); R=m44(A.astype(float))[:, :p2+1]; Bo=np.linalg.inv(m44(A.astype(float))[:,p2+1]); s0,s1=Z['sirt']; S=(H[:,s0]+H[:,s1])/2; u,_,v=np.linalg.svd(S[:,:3,:3]); S[:,:3,:3]=u@v
    k0=cl['dur'][0]; q=Bo[k0]@R[k0,0]@np.array([0,.95,0,1.]); T=np.eye(4); T[:3,3]=Z['oturak']+np.array(OTUR[tr])-q[:3]; R=np.einsum('fij,jk,fkl,fblm->fbim',S,T,Bo,R)
    hl=IX['haL']; P=np.concatenate([x.P[x.bi[:,0]==hl] for x in L]).mean(0); el=(R[k0,hl]@np.r_[P,1])[:3]; bs=int(Z['bas']); X=[R@np.eye(4),H,(R[:,hl]@np.linalg.inv(R[k0,hl]))[:,None],(H[:,bs]@np.linalg.inv(H[k0,bs]))[:,None]]; A2=np.concatenate(X,1)[:,:,:3]
    r=Parca(); n=len(Z['P']); r.P=Z['P']; r.N=Z['N']; r.m=Z['m'].astype(int); r.C=np.clip(Z['C'],0,1); r.e=Z['e'].astype(int); r.bi=Z['bi']+p2+1; r.bw=Z['bw']; r.uv=Z['uv']; r.I=Z['I']; r.ly=np.full(n,6+tr); E=[r]; b1,b2=p2+1+nk,p2+2+nk
    for g in Z['gem']: # dizgin
        a=(H[k0,bs]@np.r_[g,1])[:3]; k=9; t=np.linspace(0,1,k); yn=np.sign(g[0]); C=a[None]*(1-t[:,None])+el[None]*t[:,None]; C[:,1]-=.13*np.sin(t*np.pi)**1.2; C[:,0]+=yn*.15*np.sin(t*np.pi)**.8; d=np.gradient(C,axis=0); d/=np.linalg.norm(d,axis=1,keepdims=True); y=np.cross(d,[0,1.,0]); y/=np.linalg.norm(y,axis=1,keepdims=True); up=np.cross(y,d); V=np.concatenate([[c+up[i]*.012+y[i]*.004,c+up[i]*.012-y[i]*.004,c-up[i]*.012-y[i]*.004,c-up[i]*.012+y[i]*.004] for i,c in enumerate(C)]); I=[]
        for i in range(k-1):
            for j in range(4): q=(j+1)%4; I+=[[i*4+j,i*4+q,(i+1)*4+q],[i*4+j,(i+1)*4+q,(i+1)*4+j]]
        r=Parca(); r.P=V; r.N=np.concatenate([[up[i],-y[i],-up[i],y[i]] for i in range(k)]); nn=len(V); r.m=np.full(nn,10); r.C=np.tile([.16,.10,.065,1.],(nn,1)); r.e=np.zeros(nn,int); tt=np.repeat(t,4); r.bi=np.tile([b1,b2,0],(nn,1)); r.bw=np.c_[tt,1-tt,tt*0]; r.uv=np.zeros((nn,2)); r.I=np.array(I); r.ly=np.zeros(nn,int); E.append(r)
    return A2,E
OTUR=[[0,.07,0],[0,.10,0],[0,.07,0]]
def yap(ad):
    tr=int(ad[0]); tp=ad[1:]; f=tp=='kad' or tp=='arc' and tr==2; g=f'{tr}'+('f' if f else 'm'); ly=GV.index(g); L=[]
    zirh={'inf':[1,1,1],'eli':[3,3,3],'cav':[2,2,2],'arc':[0,0,0]}.get(tp); mig={'inf':1,'eli':3,'cav':2,'arc':0}.get(tp); ciz={'inf':0,'eli':2,'cav':1,'arc':0}.get(tp)
    if tp=='arc' and f: mig=None
    var=lambda n: os.path.exists(OUT+n+'.bin')
    if zirh: zirh=f'ga{g}{zirh[tr]}'
    gr=['gov']+(['ciz'] if ciz is None else [])+(['sac'] if mig is None else ['sacm']); L.append(al('g'+g,gr,ly))
    if zirh: L.append(al(zirh,ly=ly))
    if mig is not None: L.append(al(f'gh{g}{mig}',ly=ly))
    if ciz is not None: L.append(al(f'gt{g}{ciz}',ly=ly))
    if tp=='inf': cl,nb,A=an('gani'); L.append(al(['gb1','gk0','gk1'][tr],ly=ly)); L.append(al(['gs0','gs1','gs0'][tr],ly=ly))
    elif tp=='arc': cl,nb,A=an('gany'); L.append(al(['gy0','gy1','gy0'][tr],ly=ly))
    else:
        cl,nb,A=an('u'+ad); p1,p2=pel('u'+ad)
        for q in L: q.bi=np.where(q.bi==23,p1,np.where(q.bi==24,p2,q.bi))
        if tp in('eli','isc'): L.append(al('u'+ad,ly=ly,sec=silah(p1)))
        if tp=='cav':
            L.append(al('u'+ad,ly=ly,sec=silah(p1))); A,ekl=binek(tr,A,cl,p2,L); nb=A.shape[1]; L+=ekl
    q=L[0]; q.e=np.where((q.m==13)&(q.P[:,1]>.80)&(q.e<90),128,q.e) # gömlek/tunik: kişiye ya da orduya göre boyanır
    of=np.cumsum([0]+[len(q.P) for q in L]); J=lambda k:np.concatenate([getattr(q,k) for q in L]); P,N,m,C,bi,e,bw,uv,lay=[J(k) for k in('P','N','m','C','bi','e','bw','uv','ly')]; I=np.concatenate([q.I+o for q,o in zip(L,of)])
    # görünmeyen yüzler: birkaç duruşta dışarıdan ışın
    fr=[cl['dur'][0],cl['yur'][0],cl['yur'][0]+cl['yur'][1]//2]+([cl['sal'][0]+cl['sal'][1]//3,cl['sal'][0]+cl['sal'][1]*2//3] if 'sal' in cl else []); K0=A.astype(float); W=np.zeros((len(P),nb)); np.add.at(W,(np.arange(len(P))[:,None].repeat(3,1),bi),bw); W/=W.sum(1,keepdims=True)+1e-9; VH=np.c_[P,np.ones(len(P))]; gor=np.zeros(len(P)); ao=np.zeros(len(P)); c0=(m==14)
    for q in fr:
        M=np.einsum('vb,bij->vij',W,K0[q]); X=np.einsum('vij,vj->vi',M,VH); Y=np.einsum('vij,vj->vi',M[:,:,:3],N); Y/=np.linalg.norm(Y,axis=1,keepdims=True)+1e-9; TT=I[~c0[I[:,0]]]; sc=sahne(X[TT],float(X[:,1].min())-.01); o=ortu(sc,X,Y,40,.6,.004); gor=np.maximum(gor,o)
        if q==fr[0]: ao=o
    kal=(gor[I].max(1)>.06)|c0[I[:,0]]; print(ad,'yüz',len(I),'→',kal.sum(),end=' ',flush=True); I=I[kal]
    ao=.25+.75*np.clip(ao*1.25,0,1)**.8; ao[c0]=1
    u,iv=np.unique(I,return_inverse=True); I=iv.reshape(-1,3); P,N,m,C,bi,e,bw,uv,lay,ao,W,gor,c0=[x[u] for x in(P,N,m,C,bi,e,bw,uv,lay,ao,W,gor,c0)]
    # sadeleştirme: bas ve eller daha ayrıntılı kalır
    S=float((P.max(0)-P.min(0)).max()); lum=C[:,:3]; at=np.hstack([N*.5,uv*3.2,lum*.6,W[:,W.sum(0).argsort()[::-1][:14]]*.35]).astype('f4'); wt=np.r_[[.35]*3,[.9]*2,[.5]*3,[.35]*(at.shape[1]-8)].astype('f4'); I0=I.astype('u4').ravel(); HDF=[7500,2600,700] if tp!='cav' else [16000,5200,1800]; IA=[]
    # bağlı parçalar: her parça kendi payını alır, küçük perçin/toka uzak kademede düşer
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    _,wd=np.unique(np.round(P*4000).astype(int),axis=0,return_inverse=True); wd=wd.ravel(); T=I0.reshape(-1,3); a0,b0,c1=wd[T].T; nv=wd.max()+1; _,lb=connected_components(coo_matrix((np.ones(len(T)*2),(np.r_[a0,b0],np.r_[b0,c1])),(nv,nv)),directed=False); tl=lb[a0]
    X=P[T]; ar=np.linalg.norm(np.cross(X[:,1]-X[:,0],X[:,2]-X[:,0]),axis=1)/2; KS=[]
    for c in np.unique(tl):
        q=np.where(tl==c)[0]; w=P[T[q]].reshape(-1,3); KS.append((q,ar[q].sum(),float(np.linalg.norm(np.ptp(w,axis=0))),w.mean(0)))
    g3=gor[T].max(1)
    # uzak kademeler için kaynaşmış köşeler: sert kenar ve renk dikişi sadeleştirmeyi kilitlemesin
    alan3=dict(P=P,N=N,m=m,C=C,bi=bi,e=e,bw=bw,uv=uv,lay=lay,ao=ao); KT=[(T,at,0)]; EK=[alan3]; of2=len(P)
    _,ilk0=np.unique(wd,return_index=True); arka=(np.einsum('ij,ij->i',N,N[ilk0][wd])<-.2)
    for tv,rk in((6,4),(None,0)):
        kk=np.c_[wd,m,lay,np.where((m>11)[:,None],np.round(uv*(400 if rk else 60)),0),np.round(C[:,:3]*rk) if rk else np.zeros((len(P),3)),(e>90),arka].astype(int); _,rp,gi=np.unique(kk,axis=0,return_index=True,return_inverse=True); gi=gi.ravel(); sy=np.bincount(gi)[:,None]
        ort=lambda x:np.stack([np.bincount(gi,x[:,c]) for c in range(x.shape[1])],1)/sy
        N2=ort(N); N2/=np.linalg.norm(N2,axis=1,keepdims=True)+1e-9; q=dict(P=P[rp],N=N2,m=m[rp],C=ort(C),bi=bi[rp],e=e[rp],bw=bw[rp],uv=uv[rp],lay=lay[rp],ao=ort(ao[:,None])[:,0]); EK.append(q); at2=at[rp].copy(); at2[:,:3]=N2*.5; KT.append((gi[T],at2,of2)); of2+=len(rp)
    for lv,h in enumerate(HDF):
        T,at,of3=KT[lv]; PL=EK[lv]['P']; esik=[.012,.05,.14][lv]; gk=[0,.10,.16][lv]; sec=[]
        for q,al2,cap,mr in KS:
            if cap<esik: continue
            q2=q[g3[q]>gk] if gk and EK[lv]['m'][T[q[0],0]]!=14 else q
            if len(q2)<max(4,.12*len(q)): continue
            yz=1.7 if mr[1]>1.52 and abs(mr[0])<.25 else 1.; sec.append((q2,al2**[.72,.75,.88][lv]*yz))
        tp_=tp0=sum(x[1] for x in sec); D2=[]; kal_=h; bk=sorted(sec,key=lambda x:len(x[0])/x[1])
        for q2,ag in bk: # azı olan parçadan artan pay ötekilere kalır
            pay=max(8,int(kal_*ag/tp_),int(h*ag/tp0)); tp_-=ag; src=np.ascontiguousarray(T[q2].ravel(),'u4')
            if len(q2)<=pay: D2.append(src); kal_-=len(q2); continue
            uu,ii=np.unique(src,return_inverse=True); ii=ii.astype('u4'); d=np.zeros(len(ii),'u4'); k=int(sade(d,ii,(PL/S)[uu],at[uu],wt*[1,.4,.12][lv],pay*3,1.)); D2.append(uu[d[:k]].astype('u4')); kal_-=k//3
        IA.append(np.concatenate(D2)+of3)
    P,N,m,C,bi,e,bw,uv,lay,ao=[np.concatenate([q[k] for q in EK]) for k in('P','N','m','C','bi','e','bw','uv','lay','ao')]
    al_=np.concatenate(IA); u,iv=np.unique(al_,return_inverse=True); n=len(u); assert n<65536
    # köşe sırası: ilk kullanım sırası
    ilk=np.full(n,1<<30); np.minimum.at(ilk,iv,np.arange(len(iv))); sr=np.argsort(ilk); ters=np.empty(n,int); ters[sr]=np.arange(n); iv=ters[iv]; u=u[sr]
    lod=[];o=0
    for q in IA: lod.append([o,len(q)]); o+=len(q)
    P,N,m,C,bi,e,bw,uv,lay,ao=[x[u] for x in(P,N,m,C,bi,e,bw,uv,lay,ao)]; lo=P.min(0); s=float((P-lo).max()); H={'n':n,'t':lod[0][1]//3,'lod':lod,'lo':[round(float(x),5) for x in lo],'s':round(s,5),'nb':nb,'fr':len(A),'clip':cl,'i32':0,'uv':1}; blob=b'';off={}; w=np.round(bw*255); w[:,0]+=255-w.sum(1); C=C.copy(); C[:,3]=C[:,3]*ao
    D={'p':np.hstack([np.round((P-lo)/s*65535).clip(0,65535).astype('<u2'),np.zeros((n,1),'<u2')]),'nm':np.hstack([np.round(N*127).clip(-127,127).astype('i1'),m[:,None].astype('i1')]),'c':np.round(C*255).clip(0,255).astype('u1'),'bi':np.hstack([bi.astype('u1'),e[:,None].astype('u1')]),'bw':np.hstack([w.astype('u1'),lay[:,None].astype('u1')]),'uv':np.round(uv.clip(0,1)*65535).astype('<u2'),'ix':iv.astype('<u2'),'an':A.reshape(-1).astype('<f2')}
    for k,x in D.items(): blob+=b'\0'*((-len(blob))%4); off[k]=[len(blob),int(x.size)]; blob+=x.tobytes()
    H['off']=off; h=json.dumps(H,separators=(',',':')).encode(); h+=b' '*((-(len(h)+8))%4); open(OUT+'w'+ad+'.bin','wb').write(gzip.compress(b'RRC1'+np.uint32(len(h)).tobytes()+h+blob,9)); print('tepe',n,'kademe',[k//3 for _,k in lod],os.path.getsize(OUT+'w'+ad+'.bin')//1024,'KB',flush=True)
SLK=0
if __name__=='__main__':
    if len(sys.argv)<2 or sys.argv[1]=='doku':
        from PIL import Image
        for d in('asker','askern'): os.makedirs('/tmp/hd/'+d,exist_ok=True)
        for i,g in enumerate(GV): Image.open(f'/tmp/hd/kahr/g{g}.png').resize((1024,512),Image.LANCZOS).save(f'/tmp/hd/asker/{i}.png'); Image.open(f'/tmp/hd/kahr/g{g}n.png').convert('RGB').resize((1024,512),Image.LANCZOS).save(f'/tmp/hd/askern/{i}.png')
    for a in sys.argv[1:]:
        if a!='doku': yap(a)
