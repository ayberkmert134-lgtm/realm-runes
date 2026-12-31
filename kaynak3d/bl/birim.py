# asker, köylü, at ve hayvanlar: kumaş kıvrımı, kürk/saç oyması, ışın gölgesi, üç kademe (yakın/orta/uzak)
import sys,glob,os; sys.path.insert(0,'/home/claude/k3/bl')
from canavar import *
HAM='/home/claude/k3/yontu/ham/'; CIK='/home/claude/k3/out/'
def birim(ad):
    bas,H,D,gz=oku(HAM+ad+'.bin'); s=H['s']; lo=np.array(H['lo']); P=D['p'].reshape(-1,4)[:,:3]/65535*s+lo; NM=D['nm'].reshape(-1,4); C=D['c'].reshape(-1,4)/255.; BI=D['bi'].reshape(-1,4); BW=D['bw'].reshape(-1,4)/255.; F=D['ix'].reshape(-1,3).astype(int); hay=ad[0] in'he'; at=ad.endswith('cav')
    W=np.zeros((len(P),H['nb'])); [np.add.at(W,(np.arange(len(P)),BI[:,k]),BW[:,k]) for k in range(3)]; W/=W.sum(1,keepdims=True)+1e-9
    mt=NM[:,3].astype(float); E=BI[:,3]/255.
    # yalnız yumuşak dokular bölünür: kumaş, deri, saç, kürk, ten; kaynak zaten sık olduğundan tek tur
    kk=np.round(P*16000/s).astype(int); n0=NM[:,:3]/127.; _,ix,w=np.unique(np.c_[kk,mt],axis=0,return_index=True,return_inverse=True); w=w.ravel(); yan=((n0*n0[ix[w]]).sum(1)<-.2).astype(int); nk=np.round(n0*2.4).astype(int)*np.isin(mt,(8,9))[:,None]; _,ix,w=np.unique(np.c_[kk,mt,yan,nk],axis=0,return_index=True,return_inverse=True); w=w.ravel()
    mt0=mt; ort=lambda A:(lambda o:(np.add.at(o,w,A),o/np.bincount(w)[:,None])[1])(np.zeros((len(ix),A.shape[1]))); V,W,C,E,mt=P[ix],ort(W),ort(C),ort(E[:,None])[:,0],mt[ix]; RN=ort(n0); T=w[F]; T=T[(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2])]
    tur=1 if len(T)<9000 else 0
    if hay: tur=2
    for _ in range(tur):
        e0=np.sort(np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]),1); e,ie=np.unique(e0,axis=0,return_inverse=True); ie=ie.ravel(); m=len(T); nv=len(V); op=np.concatenate([T[:,2],T[:,0],T[:,1]]); sy=np.bincount(ie,minlength=len(e)); fn=nrm(np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]])); fe=np.tile(np.arange(m),3); a1=np.zeros(len(e),int);a2=np.zeros(len(e),int); a1[ie[::-1]]=fe[::-1]; a2[ie]=fe; sert=np.isin(mt[T[:,0]],(8,9))
        ker=(sy!=2)|((fn[a1]*fn[a2]).sum(1)<np.where(sert[a1],.80,.35)); r=np.arange(len(e)); M1=sp.csr_matrix((np.ones(2*len(e))*.5,(np.r_[r,r],e.T.ravel())),(len(e),nv)); O=sp.csr_matrix((np.ones(3*m),(ie,op)),(len(e),nv)); ME=sp.diags(np.where(ker,1,.75))@M1+sp.diags(np.where(ker,0,.125))@O
        kom=sp.csr_matrix((np.ones(2*len(e)),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(nv,nv)); der=np.asarray(kom.sum(1)).ravel(); be=.375/np.maximum(der,1)*.6; kr=np.bincount(e[ker].ravel(),minlength=nv); t0=(kr==0).astype(float); MV=sp.diags(t0)@(sp.diags(1-be*der)+sp.diags(be)@kom)+sp.diags(1-t0)
        V=np.concatenate([MV@V,ME@V]); W,C,RN=[np.concatenate([q,M1@q]) for q in(W,C,RN)]; E=np.concatenate([E,M1@E]); mt=np.concatenate([mt,mt[e[:,0]]]); a,b,c=nv+ie[:m],nv+ie[m:2*m],nv+ie[2*m:]; T=np.concatenate([np.c_[T[:,0],a,c],np.c_[a,T[:,1],b],np.c_[c,b,T[:,2]],np.c_[a,b,c]])
    pg=np.unique(np.round(V*16000/s).astype(int),axis=0,return_inverse=True)[1].ravel()
    def vn(V): # aynı yerdeki köşeler 60 dereceye kadar birlikte yumuşar
        f=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); f*=np.where((f*RN[T].sum(1)).sum(1)<0,-1,1)[:,None]; N=np.zeros_like(V); [np.add.at(N,T[:,j],f) for j in range(3)]; return nrm(N)
    N=vn(V); d=np.zeros(len(V)); m=np.round(mt).astype(int); K={11:(.0085,(8,3.2,8)),10:(.0035,(13,13,13)),5:(.006,(34,7,34)),6:(.004,(20,20,20)),8:(.0012,(9,9,9)),9:(.0012,(9,9,9))}
    if hay: K={5:(.010,(26,14,9)),6:(.006,(16,16,16)),0:(.005,(6,6,6)),11:(.007,(7,4,7)),10:(.003,(12,12,12))}
    for j,p in enumerate(V):
        k=K.get(m[j]); 
        if not k: continue
        q=Vector((p[0]*k[1][0],p[1]*k[1][1],p[2]*k[1][2])); d[j]=k[0]*((noise.ridged_multi_fractal(q,1.,2.1,2,1.,2.)-1.05) if m[j] in(11,5) else noise.fractal(q,1.,2.,3))
    dv=N*np.clip(d,-.014,.014)[:,None]; o=np.zeros((pg.max()+1,3)); np.add.at(o,pg,dv); V=V+(o/np.bincount(pg)[:,None])[pg]; N=vn(V); L=np.linalg.norm(V[T[:,1]]-V[T[:,0]],axis=1).mean()
    kom=sp.csr_matrix((np.ones(6*len(T)),(np.r_[T[:,0],T[:,1],T[:,2],T[:,1],T[:,2],T[:,0]],np.r_[T[:,1],T[:,2],T[:,0],T[:,0],T[:,1],T[:,2]])),(len(V),)*2); kom.data[:]=1; der=np.maximum(np.asarray(kom.sum(1)).ravel(),1); cv=((V-(kom@V)/der[:,None])*N).sum(1)/L; cv=(kom@cv/der)*.5+cv*.5
    # gölge duruş pozunda hesaplanır (silahlar dinlenme pozunda üst üste durur)
    f0=int(H['clip']['dur'][0]); K0=np.frombuffer(D['an'].tobytes(),'<f2').astype(float).reshape(H['fr'],-1,4)[f0].reshape(-1,3,4)[:H['nb']]; VH=np.c_[V,np.ones(len(V))]; PZ=np.einsum('vb,bij,vj->vi',W,K0,VH); NP=nrm(np.einsum('vb,bij,vj->vi',W,K0[:,:,:3],N))
    sc=sahne(PZ[T]); ao=ortu(sc,PZ,NP,48,.10,.004)*.5+ortu(sc,PZ,NP,48,.6,.004)*.5; ao=np.clip(ao*1.22,.08,1); ao=ao*.75+(kom@ao/der)*.25
    sh=np.clip(1+cv*2.2,.66,1.4); C[:,:3]=np.clip(C[:,:3]*np.sqrt(sh)[:,None],0,1); C[:,3]=ao
    A=np.concatenate([N,C[:,:3],C[:,3:4],W[:,np.argsort(-W.sum(0))[:22]]],1); wt=np.r_[[.45]*3,[.8]*3,.3,[.4]*(A.shape[1]-7)].astype('f4'); t0=H['t']; HD=[int(t0*(1.75 if not hay and not at else 2.2 if hay else 1.)),0,0]; tb=dict(cav=3900,koy=1500,kad=1500,isc=1600).get(ad[2:],2700) if ad[0]=='u' else (2600 if ad[0]=='e' else 1500); tz=dict(cav=950,koy=330,kad=330,isc=340).get(ad[2:],560) if ad[0]=='u' else 380
    if at: HD[0]=13000
    if ad[0]=='e': HD[0]=8000
    if ad[0]=='h': HD[0]=4200
    I=[]; pi=T.ravel()
    for hed,ht in((max(HD[0],tb+200),.003 if hay else .0018),(tb,.012),(tz,.06)):
        ds=np.zeros(len(pi),'u4'); r=sade(ds,pi.astype('u4'),(V/s).astype('f4'),A,wt*(1. if hed>1000 else .35),hed*3,ht); I.append(ds[:r].astype(int))
        if len(I)==1: pi=I[0]
    X=np.concatenate(I); kul=np.unique(X); mp=np.zeros(len(V),int); mp[kul]=np.arange(len(kul)); X=mp[X]; fst=np.full(len(kul),1<<40); np.minimum.at(fst,X,np.arange(len(X))); od=np.argsort(fst); rk=np.empty_like(od); rk[od]=np.arange(len(od)); X=rk[X]; V,N,W,C,E,mt=[q[kul][od] for q in(V,N,W,C,E,mt)]
    lo2=V.min(0); s2=float((V-lo2).max()); t3=np.argsort(-W,1)[:,:3]; tw=np.take_along_axis(W,t3,1); tw/=tw.sum(1,keepdims=True); n2=len(V); z=np.zeros((n2,1)); o=0; lod=[]
    for i in I: lod.append([o,len(i)]); o+=len(i)
    H2=dict(H,n=n2,t=len(I[0])//3,lo=[float(x) for x in lo2],s=s2,i32=0,lod=lod); assert n2<65536
    O=dict(p=np.c_[np.round((V-lo2)/s2*65535),z].astype('<u2').ravel(),nm=np.c_[np.round(N*127),mt].astype('i1').ravel(),c=np.round(np.clip(C,0,1)*255).astype('u1').ravel(),bi=np.c_[t3,np.round(np.clip(E,0,1)*255)].astype('u1').ravel(),bw=np.c_[np.round(tw*255),z].astype('u1').ravel(),ix=X.astype('<u2'),an=D['an'])
    yaz(CIK+ad+'.bin',bas,H2,O,gz); print(ad,H['t'],'→',[len(i)//3 for i in I],n2,'köşe',os.path.getsize(CIK+ad+'.bin')//1024,'KB',flush=True)
if __name__=='__main__':
    for a in sys.argv[1:]: birim(a)
