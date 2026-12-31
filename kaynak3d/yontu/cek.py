# Realm & Runes — yontucu: kemiklere bağlı yumuşak hacimlerden örgü çıkarır, ağırlık/renk/doku verir, canlandırmayı pişirir
import numpy as np, json, struct
from skimage import measure
import fast_simplification as fs
def hx(h): h=h.lstrip('#'); c=np.array([int(h[i:i+2],16) for i in(0,2,4)])/255.; return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
V=lambda *a: np.array(a,float)
def rx(a): c,s=np.cos(a),np.sin(a); return np.array([[1,0,0],[0,c,-s],[0,s,c]])
def ry(a): c,s=np.cos(a),np.sin(a); return np.array([[c,0,s],[0,1,0],[-s,0,c]])
def rz(a): c,s=np.cos(a),np.sin(a); return np.array([[c,-s,0],[s,c,0],[0,0,1]])
def eul(r): return ry(r[1])@rx(r[0])@rz(r[2])
class Yontu:
    def __init__(s,mats,cs=.035): s.cs=cs; s.B=[]; s.ix={}; s.P=[]; s.R=[]; s.M=mats
    def bone(s,n,p,head): s.ix[n]=len(s.B); s.B.append((n,s.ix[p] if p else -1,np.array(head,float))); return n
    def h(s,n): return s.B[s.ix[n]][2]
    # hacimler: yuvarlak koni, elipsoit, köşeli kutu
    def cone(s,b,a,c,ra,rc,m,col,g=0,k=.12,**o): s.P.append(dict(t='c',b=s.ix[b],a=V(*a),c=V(*c),ra=ra,rc=rc,m=m,col=hx(col),g=g,k=k,**o)); return s
    def ell(s,b,p,r,m,col,g=0,k=.12,rot=None,**o): s.P.append(dict(t='e',b=s.ix[b],p=V(*p),r=V(*r),R=(eul(rot) if rot is not None else np.eye(3)),m=m,col=hx(col),g=g,k=k,**o)); return s
    def box(s,b,p,r,m,col,g=0,k=.04,rot=None,rd=.06,**o): s.P.append(dict(t='b',b=s.ix[b],p=V(*p),r=V(*r),rd=rd,R=(eul(rot) if rot is not None else np.eye(3)),m=m,col=hx(col),g=g,k=k,**o)); return s
    def d1(s,p,X):
        if p['t']=='c':
            ba=p['c']-p['a']; pa=X-p['a']; h=np.clip((pa@ba)/(ba@ba+1e-9),0,1); return np.linalg.norm(pa-h[...,None]*ba,axis=-1)-(p['ra']+(p['rc']-p['ra'])*h)
        q=(X-p['p'])@p['R']
        if p['t']=='e': k0=np.linalg.norm(q/p['r'],axis=-1); k1=np.linalg.norm(q/p['r']**2,axis=-1); return np.where(k0<1e-6,-p['r'].min(),k0*(k0-1)/np.maximum(k1,1e-9))
        a=np.abs(q)-p['r']+p['rd']; return np.linalg.norm(np.maximum(a,0),axis=-1)+np.minimum(a.max(-1),0)-p['rd']
    def rad(s,p): return (p['a']+p['c'])/2,np.linalg.norm(p['a']-p['c'])/2+max(p['ra'],p['rc']) if p['t']=='c' else 0
    def bb(s,p):
        if p['t']=='c': r=max(p['ra'],p['rc']); return np.minimum(p['a'],p['c'])-r,np.maximum(p['a'],p['c'])+r
        r=np.abs(p['R'])@p['r']; return p['p']-r,p['p']+r
    def field(s,X,full=False):
        G={}
        for i,p in enumerate(s.P):
            d=s.d1(p,X); g=p['g']
            if g in G: a=G[g]; k=p['k']; h=np.maximum(k-np.abs(a-d),0)/k; G[g]=np.minimum(a,d)-h*h*k*.25
            else: G[g]=d
        D=None
        for g in G: D=G[g] if D is None else np.minimum(D,G[g])
        return D
    def mesh(s,vox,tris,disp=None):
        lo=np.min([s.bb(p)[0] for p in s.P],0)-vox*3; hi=np.max([s.bb(p)[1] for p in s.P],0)+vox*3; n=np.ceil((hi-lo)/vox).astype(int)+1
        ax=[lo[i]+np.arange(n[i])*vox for i in range(3)]; Gd={}
        for p in s.P: # yalnız kutusunun içinde hesapla
            a,b=s.bb(p); m=max(p['k'],vox*3)*1.3; i0=np.maximum(((a-m-lo)/vox).astype(int),0); i1=np.minimum(((b+m-lo)/vox).astype(int)+2,n); X=np.stack(np.meshgrid(*[ax[i][i0[i]:i1[i]] for i in range(3)],indexing='ij'),-1); d=s.d1(p,X).astype('f4'); g=p['g']; F=Gd.get(g)
            if F is None: F=Gd[g]=np.full(n,9.,'f4')
            sl=tuple(slice(i0[i],i1[i]) for i in range(3)); o=F[sl]; k=p['k']; h=np.maximum(k-np.abs(o-d),0)/k; F[sl]=np.minimum(o,d)-h*h*k*.25
        F=np.min(list(Gd.values()),0)
        if disp is not None:
            I=np.abs(F)<vox*6; idx=np.argwhere(I); F[I]+=disp(lo+idx*vox)
        v,f,_,_=measure.marching_cubes(F,0,spacing=(vox,)*3); v+=lo; f=f[:,::-1] if s._vol(v,f)<0 else f
        # kopuk ufak parçaları at
        if len(f)>tris: v,f=fs.simplify(v.astype('f4'),f.astype('i4'),1-tris/len(f),agg=4)
        v=np.asarray(v,float); f=np.asarray(f); s.F=(F,lo,vox); return v,f
    def _vol(s,v,f): a,b,c=v[f[:,0]],v[f[:,1]],v[f[:,2]]; return np.einsum('ij,ij->',a,np.cross(b,c))
    def tri3(s,X):
        from scipy.ndimage import map_coordinates
        F,lo,vx=s.F; return map_coordinates(F,((X-lo)/vx).T,order=1,mode='nearest')
    def skin(s,v,f):
        e=s.F[2]*.8; N=np.stack([s.tri3(v+np.eye(3)[i]*e)-s.tri3(v-np.eye(3)[i]*e) for i in range(3)],-1); N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
        D=np.stack([s.d1(p,v) for p in s.P],1); nb=len(s.B); sb=np.array([p.get('sw',max(.03,p['k']*.55)) for p in s.P]); W=np.exp(-np.maximum(D-D.min(1,keepdims=True),0)/sb); BW=np.zeros((len(v),nb))
        for i,p in enumerate(s.P): np.add.at(BW,(slice(None),p['b']),W[:,i])
        o=np.argsort(-BW,1)[:,:3]; w=np.take_along_axis(BW,o,1); w/=w.sum(1,keepdims=True); cw=np.exp(-np.maximum(D-D.min(1,keepdims=True),0)/s.cs); cw/=cw.sum(1,keepdims=True); C=cw@np.stack([p['col'] for p in s.P]); M=np.array([p['m'] for p in s.P])[D.argmin(1)]; E=cw@np.array([p.get('em',0.) for p in s.P])
        ao=np.zeros(len(v)); S=(v.max(0)-v.min(0)).max()
        for h in (.012*S,.03*S,.07*S): ao+=np.clip(1-s.tri3(v+N*h)/h,0,1)/3
        s.add(v,f,N,C,1-.75*np.clip(ao,0,1),M,o,w,E)
    def add(s,v,f,N,C,A,M,bi,bw,E): s.R.append((v,f,N,C,A,M,bi,bw,E))
    # kemiğe sert bağlı parça: boynuz, diken, diş, pençe (kavisli konik boru)
    def horn(s,b,pts,r0,r1,m,col,n=6,col2=None,em=0,flat=0,tw=1.):
        P=[V(*p) for p in pts]; v=[];f=[];N=[];C=[]; c1=hx(col); c2=hx(col2) if col2 else c1; L=len(P); up=V(.31,.9,.29)
        for i,p in enumerate(P):
            d=P[min(i+1,L-1)]-P[max(i-1,0)]; d/=np.linalg.norm(d)+1e-9; x=np.cross(up,d); x/=np.linalg.norm(x)+1e-9; y=np.cross(d,x); t=i/(L-1); r=r0+(r1-r0)*t
            for j in range(n): a=j/n*2*np.pi; q=x*np.cos(a)*tw+y*np.sin(a); v.append(p+q*r); N.append(q/np.linalg.norm(q)); C.append(c1+(c2-c1)*t)
        for i in range(L-1):
            for j in range(n): a=i*n+j; bq=i*n+(j+1)%n; f+=[[a,bq,bq+n],[a,bq+n,a+n]]
        v.append(P[-1]+(P[-1]-P[-2])*.25); N.append((P[-1]-P[-2])/np.linalg.norm(P[-1]-P[-2])); C.append(c2); k=len(v)-1
        for j in range(n): f.append([(L-1)*n+j,(L-1)*n+(j+1)%n,k])
        v=np.array(v); f=np.array(f)
        if s._vol(v-v.mean(0),f)<0: f=f[:,::-1]
        s.rigid(b,v,f,np.array(N),np.array(C),m,em)
    def rigid(s,b,v,f,N,C,m,em=0):
        n=len(v); bi=np.zeros((n,3),int); bw=np.zeros((n,3)); bw[:,0]=1; bi[:,0]=s.ix[b]; C=np.broadcast_to(C,(n,3)); s.add(v,f,N,C,np.ones(n),np.full(n,m),bi,bw,np.full(n,float(em)) if np.isscalar(em) else em)
    # sivri kristal
    def shard(s,b,p,d,l,r,m,col,col2=None,em=0,n=5,seed=0):
        q=np.random.default_rng(seed+int(abs(p[0]*991+p[1]*317+p[2]*73))); d=V(*d)/np.linalg.norm(d); x=np.cross(V(.2,.35,.9),d); x/=np.linalg.norm(x); y=np.cross(d,x); p=V(*p); c1=hx(col); c2=hx(col2 or col); T=p+d*l; ring=[p+(x*np.cos(a)+y*np.sin(a))*r*q.uniform(.75,1.15) for a in np.arange(n)/n*2*np.pi]; mid=[p+d*l*.62+(g-p)*.8 for g in ring]; v=[];N=[];C=[]
        def tri(a,bb,c,ca,cb,cc):
            nn=np.cross(bb-a,c-a); 
            if nn@((a+bb+c)/3-(p+d*l*.4))<0: bb,c,cb,cc=c,bb,cc,cb; nn=-nn
            nn/=np.linalg.norm(nn)+1e-9; v.extend([a,bb,c]); N.extend([nn]*3); C.extend([ca,cb,cc])
        cm=(c1+c2)/2
        for i in range(n): j=(i+1)%n; tri(ring[i],ring[j],mid[j],c1,c1,cm); tri(ring[i],mid[j],mid[i],c1,cm,cm); tri(mid[i],mid[j],T,cm,cm,c2)
        s.rigid(b,np.array(v),np.arange(len(v)).reshape(-1,3),np.array(N),np.array(C),m,em)
    # iki yüzlü zar: ızgara noktaları + ağırlıkları
    def sheet(s,G,W,m,colf,emf=None):
        # G: (a,b,3) W: (a,b) listesi [(kemik,ağırlık)...]
        a,b=G.shape[:2]; du=np.gradient(G,axis=0); dv=np.gradient(G,axis=1); N=np.cross(du,dv); N/=np.linalg.norm(N,axis=-1,keepdims=True)+1e-9; f=[]
        for i in range(a-1):
            for j in range(b-1): q=[i*b+j,(i+1)*b+j,(i+1)*b+j+1,i*b+j+1]; f+=[[q[0],q[1],q[2]],[q[0],q[2],q[3]]]
        f=np.array(f); v=G.reshape(-1,3); n=len(v); bi=np.zeros((n,3),int); bw=np.zeros((n,3)); C=np.zeros((n,3)); E=np.zeros(n)
        for i in range(a):
            for j in range(b):
                k=i*b+j; L=sorted(W[i][j],key=lambda t:-t[1])[:3]; S=sum(t[1] for t in L)
                for q,(bn,ww) in enumerate(L): bi[k,q]=s.ix[bn]; bw[k,q]=ww/S
                C[k]=colf(i/(a-1),j/(b-1)); E[k]=emf(i/(a-1),j/(b-1)) if emf else 0
        N=N.reshape(-1,3); s.add(v,f,N,C,np.ones(n),np.full(n,m),bi,bw,E); s.add(v,f[:,::-1],-N,C*.8,np.ones(n)*.85,np.full(n,m),bi,bw,E)
    # ---- canlandırma ----
    def bake(s,clips,fps=20):
        out=[];meta={};nb=len(s.B)
        for n,(dur,fn,loop) in clips.items():
            K=max(2,int(round(dur*fps))); meta[n]=[len(out),K if loop else K-1,dur,loop]
            for i in range(K+(1 if loop else 0)):
                t=i/K if loop else i/(K-1); pose,mv=fn(t); G=[]; row=[]
                for j,(bn,pa,hd) in enumerate(s.B):
                    r=pose.get(bn); R=np.eye(3) if r is None else (r if isinstance(r,np.ndarray) and r.shape==(3,3) else eul(r)); q=mv.get(bn,np.zeros(3)); L=np.eye(4); L[:3,:3]=R; L[:3,3]=(hd-(s.B[pa][2] if pa>=0 else 0))+q; g=L if pa<0 else G[pa]@L; G.append(g); T=np.eye(4); T[:3,3]=-hd; row.append((g@T)[:3])
                out.append(row)
        return np.array(out,'f4'),meta
    def merge(s):
        o=0;R=[[] for _ in range(9)]
        for r in s.R:
            for i in range(9): R[i].append(r[i]+o if i==1 else r[i])
            o+=len(r[0])
        return [np.concatenate(x) for x in R]
def write(path,parts,anim,meta,extra={}):
    v,f,N,C,A,M,bi,bw,E=parts; lo,hi=v.min(0),v.max(0); S=(hi-lo).max(); q=np.round((v-lo)/S*65535).clip(0,65535).astype('<u2'); n8=np.round(N*127).clip(-127,127).astype('i1'); c8=np.round(np.sqrt(np.clip(C,0,1))*255).astype('u1'); a8=np.round(np.clip(A,0,1)*255).astype('u1'); e8=np.round(np.clip(E,0,1)*255).astype('u1'); w8=np.round(bw*255).astype('u1'); idx=f.astype('<u2' if len(v)<65536 else '<u4')
    B=[q,np.zeros((len(v),1),'<u2')]; blob=b''; H={'n':len(v),'t':len(f),'lo':lo.round(4).tolist(),'s':round(float(S),4),'nb':anim.shape[1],'fr':anim.shape[0],'clip':meta,'i32':int(len(v)>=65536),**extra}; off={}
    def put(k,a):
        nonlocal blob
        while len(blob)%4: blob+=b'\0'
        off[k]=[len(blob),a.size]; blob+=a.tobytes()
    put('p',np.hstack([q,np.zeros((len(v),1),'<u2')])); put('nm',np.hstack([n8,M[:,None].astype('i1')])); put('c',np.hstack([c8,a8[:,None]])); put('bi',np.hstack([bi.astype('u1'),e8[:,None]])); put('bw',np.hstack([w8,np.zeros((len(v),1),'u1')])); put('ix',idx); put('an',np.concatenate([anim.reshape(anim.shape[0],-1)],1).astype('<f2')); H['off']=off; h=json.dumps(H,separators=(',',':')).encode(); h+=b' '*((-len(h))%4); open(path,'wb').write(b'RR3D'+struct.pack('<I',len(h))+h+blob); print(path,len(v),'köşe',len(f),'üçgen',anim.shape,len(blob)//1024,'KB')
