# canavarlar: yüzey bölme (Loop) → oyma ayrıntı (kas/kaya/pul kabartısı) → sadeleştir → ışın izlemeli gölge + oyuk/kabarık boyama
import sys; sys.path.insert(0,'/home/claude/k3/bl')
import numpy as np,gzip,struct,json,os,scipy.sparse as sp

from pis import ortu,sahne,nrm,sade
from mathutils import noise,Vector
AY={0:dict(k=.050,f=1.5,hucre=.030,hf=5.5,hed=34000),1:dict(k=.055,f=2.1,hucre=0,hf=0,hed=27000),2:dict(k=.050,f=1.8,hucre=0,hf=0,hed=29000),3:dict(k=.030,f=2.2,hucre=.012,hf=7,hed=29000),4:dict(k=.035,f=2.0,hucre=.016,hf=6,hed=34000)}
def oku(y):
    b=open(y,'rb').read(); gz=b[:2]==b'\x1f\x8b'; b=gzip.decompress(b) if gz else b; hl=struct.unpack('<I',b[4:8])[0]; H=json.loads(b[8:8+hl]); o=8+hl; T=dict(p='<u2',nm='i1',c='u1',bi='u1',bw='u1',ix='<u4' if H['i32'] else '<u2',an='<u2',uv='<u2'); return b[:4],H,{k:np.frombuffer(b,T[k],n,o+f).copy() for k,(f,n) in H['off'].items()},gz
def yaz(y,bas,H,D,gz):
    B=b''; off={}
    for k,a in D.items(): B+=b'\0'*((-len(B))%4); off[k]=[len(B),len(a)]; B+=a.tobytes()
    H['off']=off; h=json.dumps(H,separators=(',',':')).encode(); h+=b' '*((-(len(h)))%4); r=bas+struct.pack('<I',len(h))+h+B; open(y,'wb').write(gzip.compress(r,9,mtime=0) if gz else r)
def isle(i):
    bas,H,D,gz=oku(f'/home/claude/k3/yontu/ham/bos{i}.bin'); A=AY[i]; s=H['s']; lo=np.array(H['lo']); n=H['n']; P=D['p'].reshape(-1,4)[:,:3]/65535*s+lo; NM=D['nm'].reshape(-1,4); C=D['c'].reshape(-1,4)/255; BI=D['bi'].reshape(-1,4); BW=D['bw'].reshape(-1,4)/255; F=D['ix'].reshape(-1,3).astype(int)
    kk=np.round(P*4000/s).astype(int); _,ix,w=np.unique(kk,axis=0,return_index=True,return_inverse=True); w=w.ravel(); n0=NM[:,:3]/127.; yan=((n0*n0[ix[w]]).sum(1)<-.2).astype(int); _,ix,w=np.unique(np.c_[kk,yan],axis=0,return_index=True,return_inverse=True); w=w.ravel(); # iki yüzlü ince zar: her yüz ayrı
    W=np.zeros((len(ix),H['nb'])); q=ix
    for k in range(3): np.add.at(W,(np.arange(len(q)),BI[q,k]),BW[q,k])
    W/=W.sum(1,keepdims=True)+1e-9; V=P[ix]; T=w[F]; ok=(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2]); T,F=T[ok],F[ok]
    ky=np.concatenate([C,BI[:,3:4]/255,NM[:,3:4]],1)[F] # köşe verisi: renk4, ışıma, malzeme
    for tur in range(1):
        E=np.sort(np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]),1); e,ie=np.unique(E,axis=0,return_inverse=True); ie=ie.ravel(); m=len(T); nv=len(V); op=np.concatenate([T[:,2],T[:,0],T[:,1]]); sy=np.bincount(ie,minlength=len(e))
        fn=nrm(np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]])); fe=np.tile(np.arange(m),3); a1=np.full(len(e),-1);a2=np.full(len(e),-1); a1[ie[::-1]]=fe[::-1]; a2[ie]=fe; ker=(sy!=2)|((fn[a1]*fn[a2]).sum(1)<.45)
        r=np.arange(len(e)); so=np.zeros((len(e),2),int); so[:,0]=op[np.r_[np.zeros(0,int),np.arange(3*m)]][np.searchsorted(np.sort(ie),r)] if 0 else 0
        M1=sp.csr_matrix((np.ones(2*len(e))*.5,(np.r_[r,r],e.T.ravel())),(len(e),nv)); op_=sp.csr_matrix((np.ones(3*m),(ie,op)),(len(e),nv)); ME=sp.diags(np.where(ker,1,.75))@M1+sp.diags(np.where(ker,0,.125))@op_
        kom=sp.csr_matrix((np.ones(2*len(e)),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(nv,nv)); der=np.asarray(kom.sum(1)).ravel(); be=np.where(der==3,.1875,.375/np.maximum(der,1)); kr=np.bincount(e[ker].ravel(),minlength=nv)
        duz=sp.diags(1-be*der)+sp.diags(be)@kom; kk=sp.csr_matrix((np.ones(2*ker.sum()),(np.r_[e[ker,0],e[ker,1]],np.r_[e[ker,1],e[ker,0]])),(nv,nv)); krm=sp.eye(nv)*.75+sp.diags(np.full(nv,.125))@kk; t0=(kr==0).astype(float); t2=(kr==2).astype(float); t3=((kr==1)|(kr>2)).astype(float); MV=sp.diags(t0)@duz+sp.diags(t2)@krm+sp.diags(t3)
        ML=sp.vstack([MV,ME]).tocsr(); V=ML@V; W=np.concatenate([W,(M1@W)]); a,b,c=nv+ie[:m],nv+ie[m:2*m],nv+ie[2*m:]; k0,k1,k2=ky[:,0],ky[:,1],ky[:,2]; ma=ky[:,:1,5:]; o=lambda x,y:np.concatenate([(x[:,:5]+y[:,:5])/2,x[:,5:]],1); kab,kbc,kca=o(k0,k1),o(k1,k2),o(k2,k0)
        T=np.concatenate([np.c_[T[:,0],a,c],np.c_[a,T[:,1],b],np.c_[c,b,T[:,2]],np.c_[a,b,c]]); ky=np.concatenate([np.stack(z,1) for z in((k0,kab,kca),(kab,k1,kbc),(kca,kbc,k2),(kab,kbc,kca))])
    def vn(V): f=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); N=np.zeros_like(V); [np.add.at(N,T[:,j],f) for j in range(3)]; return nrm(N)
    N=vn(V); L=np.linalg.norm(V[T[:,1]]-V[T[:,0]],axis=1).mean(); em=np.zeros(len(V)); np.maximum.at(em,T.ravel(),ky[...,4].ravel()); mt=np.zeros(len(V)); mt[T.ravel()]=ky[...,5].ravel()
    # ince uzuvlarda oymayı azalt: yerel kalınlık (içe doğru ışın)
    sc=sahne(V[T]); kal=sc.run((V-N*.02).astype('f4'),(-N).astype('f4'),distance=True)['tfar'] if 0 else np.minimum(1,ortu(sc,V,-N,12,.35,.03)*1.6)
    d=np.zeros(len(V))
    for j,p in enumerate(V):
        q=Vector(p); r=noise.ridged_multi_fractal(q*A['f']+Vector((3.1*i,1.7,0)),1.,2.1,3,1.,2.)-1.1; x=A['k']*r
        if A['hucre']: g=noise.voronoi(q*A['hf'])[0]; x+=A['hucre']*(min(1,(g[1]-g[0])*2.2)-.6)
        d[j]=x
    zor=np.where((mt>2.5)&(mt<3.5)|(mt>7.5)&(mt<9.5)|(em>.6),.15,1.); V=V+N*(d*zor*(.25+.75*kal))[:,None]; N=vn(V)
    kom=sp.csr_matrix((np.ones(6*len(T)),(np.r_[T[:,0],T[:,1],T[:,2],T[:,1],T[:,2],T[:,0]],np.r_[T[:,1],T[:,2],T[:,0],T[:,0],T[:,1],T[:,2]])),(len(V),)*2); kom.data[:]=1; der=np.asarray(kom.sum(1)).ravel(); cv=((V-(kom@V)/np.maximum(der,1)[:,None])*N).sum(1)/L; cv=(kom@cv/np.maximum(der,1))*.5+cv*.5
    sc=sahne(V[T]); ao=ortu(sc,V,N,64,.12*s,.004*s)*.6+ortu(sc,V,N,64,.5*s,.004*s)*.4
    # köşeleri malzemeye göre ayır
    k=np.concatenate([T.reshape(-1,1),np.round(ky.reshape(-1,6)[:,[5]]).astype(int)],1); u,ix,iv=np.unique(k,axis=0,return_index=True,return_inverse=True); iv=iv.ravel(); vv=u[:,0]; K=np.zeros((len(u),6)); np.add.at(K,iv,ky.reshape(-1,6)); K/=np.bincount(iv)[:,None]; K[:,5]=u[:,1]
    sh=np.clip(1+cv[vv]*2.6,.62,1.45); K[:,:3]*=np.sqrt(sh)[:,None]; K[:,3]=np.clip(ao[vv]*1.15,.12,1)
    pos,no,we=V[vv],N[vv],W[vv]; at=np.concatenate([no,K[:,:5],we],1); wt=np.r_[[.6]*3,[.5]*3,.4,.8,[.6]*we.shape[1]]
    # sadeleştirici en çok 32 öznitelik alır: en baskın kemikler
    if at.shape[1]>30: d2=np.argsort(-we.sum(0))[:22]; at=at[:,np.r_[np.arange(8),8+d2]]; wt=wt[:30]
    ds=np.zeros(len(iv),'u4'); r=sade(ds,iv.astype('u4'),(pos/s).astype('f4'),at,wt,A['hed']*3,.004); I=ds[:r].astype(int); kul=np.unique(I); mp=np.zeros(len(pos),int); mp[kul]=np.arange(len(kul)); I=mp[I]; pos,no,we,K=pos[kul],no[kul],we[kul],K[kul]
    fst=np.full(len(kul),1<<40); np.minimum.at(fst,I,np.arange(len(I))); od=np.argsort(fst); rk=np.empty_like(od); rk[od]=np.arange(len(od)); I=rk[I]; pos,no,we,K=pos[od],no[od],we[od],K[od]
    lo2=pos.min(0); s2=float((pos-lo2).max()); t3=np.argsort(-we,1)[:,:3]; tw=np.take_along_axis(we,t3,1); tw/=tw.sum(1,keepdims=True); n2=len(pos); z=np.zeros((n2,1)); H2=dict(H,n=n2,t=len(I)//3,lo=[round(float(x),5) for x in lo2],s=round(s2,5),i32=int(n2>65535))
    H2['s']=s2; H2['lo']=[float(x) for x in lo2]
    O=dict(p=np.c_[np.round((pos-lo2)/s2*65535),z].astype('<u2').ravel(),nm=np.c_[np.round(no*127),K[:,5]].astype('i1').ravel(),c=np.round(np.clip(K[:,:4],0,1)*255).astype('u1').ravel(),bi=np.c_[t3,np.round(np.clip(K[:,4],0,1)*255)].astype('u1').ravel(),bw=np.c_[np.round(tw*255),z].astype('u1').ravel(),ix=I.astype('<u4' if n2>65535 else '<u2'),an=D['an'])
    yaz(f'/home/claude/k3/out/bos{i}.bin',bas,H2,O,gz); print(i,H['t'],'→',len(I)//3,n2,os.path.getsize(f'/home/claude/k3/out/bos{i}.bin')//1024,'KB','malz',np.unique(K[:,5]))
if __name__=="__main__":
    for a in sys.argv[1:]: isle(int(a))
