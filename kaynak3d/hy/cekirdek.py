# harita yapısı kurucu: ilkel parçalar + taranmış eşyalar → gizli yüz temizliği, köşe gölgesi, üç kademe → out/h_<ad>.bin
import sys,os,json,gzip,math,numpy as np
sys.path[:0]=['/home/claude/k3/bl','/home/claude/k3/dunya3d','/home/claude/k3/hy']
from doku import IX,ESYA,PH
import pis; from pis import ortu,sahne,sade
from ince import oku as gltf
from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
OUT='/home/claude/k3/out/'; TAU=math.tau; sin,cos,pi=math.sin,math.cos,math.pi
TS=dict(tas=2.6,blok=2.9,kum=2.6,kumb=2.2,ardu=2.6,kire=2.2,pada=2.4,saz=1.9,kiris=1.7,tahta=1.7,eski=1.7,kabuk=1.5,bez=.9,siva=3.,parke=2.6,tugla=2.4,camur=4.2,kaya=4.6,metal=1.3,duz=2.,toprak=5.,avlu=3.2)
def renk(h,k=1.): h=h.lstrip('#'); return np.array([(int(h[i:i+2],16)/255)**2.2*k for i in(0,2,4)])
B=lambda *a:np.array(a,float); nrm=lambda v:v/(np.linalg.norm(v,axis=-1,keepdims=True)+1e-12)
def ry(a): c,s=cos(a),sin(a); return np.array([[c,0,s],[0,1,0],[-s,0,c]])
def rx(a): c,s=cos(a),sin(a); return np.array([[1,0,0],[0,c,-s],[0,s,c]])
def rz(a): c,s=cos(a),sin(a); return np.array([[c,-s,0],[s,c,0],[0,0,1]])
class Yapi:
    def __init__(z,seed=1): z.L=[]; z.M=[(np.eye(3),np.zeros(3))]; z.r=np.random.default_rng(seed); z.meta=dict(duman=[],ates=[],is_=[],yol=[],nobet=[],isik=[],rün=[],sub=[]); z.pid=0; z.alt=[]
    # --- dönüşüm yığını
    def it(z,x=0,y=0,zz=0,a=0,s=1.,R=None): M,T=z.M[-1]; R=ry(a) if R is None else R; z.M.append((M@R*s,T+M@B(x,y,zz))); return z
    def cek(z): z.M.pop()
    def __enter__(z): return z
    def __exit__(z,*a): z.cek()
    def nok(z,x,y=0,zz=0): M,T=z.M[-1]; return (T+M@B(x,y,zz))
    def yon(z,a=0): M,_=z.M[-1]; d=M@B(sin(a),0,cos(a)); return math.atan2(d[0],d[2])
    def olc(z): return float(np.linalg.norm(z.M[-1][0][:,0]))
    # --- ham üçgen: P [n,3,3], N yok ise yüz normali; sm: yumuşatma açısı (kosinüs)
    def ekle(z,P,U,kat,ren=None,sm=.75,em=0.,ru=0.,met=0.,N=None,bol=0,kes=0):
        P=np.asarray(P,float).reshape(-1,3,3); U=np.asarray(U,float).reshape(-1,3,2); M,T=z.M[-1]; P=P@M.T+T; z.pid+=1; C=np.ones(3) if ren is None else np.asarray(ren,float); C=np.broadcast_to(C,(len(P),3,3)) if C.ndim<3 else C; n=len(P)
        if N is not None: N=nrm(np.asarray(N,float).reshape(-1,3,3)@np.linalg.inv(M))
        else:
            f=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]); al=np.linalg.norm(f,axis=1); ok=al>1e-9; P,U,C,f,al=P[ok],U[ok],C[ok],f[ok],al[ok]; n=len(P)
            if n==0: return
            fn=f/al[:,None]; k=np.round(P.reshape(-1,3)*3000).astype(np.int64); _,iv=np.unique(k,axis=0,return_inverse=True); iv=iv.ravel(); N=np.zeros((n*3,3)); fi=np.repeat(np.arange(n),3); od=np.argsort(iv,kind='stable'); st=np.flatnonzero(np.r_[True,np.diff(iv[od])>0,True])
            for a,b in zip(st[:-1],st[1:]):
                q=od[a:b]; F=fn[fi[q]]; w=al[fi[q]]; N[q]=((F@F.T>sm)*w)@F
            N=nrm(N).reshape(-1,3,3)
        ruz=np.broadcast_to(np.asarray(ru,float),(n,3)) if np.ndim(ru)<2 else np.asarray(ru,float)
        z.L.append(dict(P=P,N=N,U=U,C=C.copy(),k=np.full(n,IX[kat] if isinstance(kat,str) else kat),e=np.full(n,em),ru=ruz.copy(),m=np.full(n,met),pid=np.full(n,z.pid),kes=np.full(n,kes)))
    def dort(z,a,b,c,d,ua,ub,uc,ud,*r,**k): z.ekle([[a,b,c],[a,c,d]],[[ua,ub,uc],[ua,uc,ud]],*r,**k)
    def ton(z,ren,s=.10): c=np.ones(3) if ren is None else (renk(ren) if isinstance(ren,str) else np.asarray(ren,float)); return c*(1+z.r.uniform(-s,s))*(1+z.r.uniform(-s*.25,s*.25,3))
    # --- kutu: taban merkezi (x,y,z); tp: üst daralma; eğ: köşe oynaması
    def kutu(z,x,y,zz,w,h,d,kat,ren=None,a=0,tp=1.,eg=0.,ts=None,don=0,**k):
        t=(ts or TS[kat])*1.; W,D=w/2,d/2; V=np.array([[-W,0,-D],[W,0,-D],[W,0,D],[-W,0,D],[-W*tp,h,-D*tp],[W*tp,h,-D*tp],[W*tp,h,D*tp],[-W*tp,h,D*tp]],float)
        if eg: V+=z.r.uniform(-eg,eg,V.shape)
        o=z.r.random(2); F=[]; UU=[]
        for q,(i,j) in(((3,2,6,7),(0,1)),((1,0,4,5),(0,1)),((2,1,5,6),(2,1)),((0,3,7,4),(2,1)),((7,6,5,4),(0,2)),((0,1,2,3),(0,2))):
            p=V[list(q)]; u=np.stack([p[:,i],-p[:,j] if j==1 else p[:,j]],1)/t+o
            if don: u=u[:,::-1]
            F+=[p[[0,1,2]],p[[0,2,3]]]; UU+=[u[[0,1,2]],u[[0,2,3]]]
        with z.it(x,y,zz,a): z.ekle(F,UU,kat,ren,sm=.95,**k)
    def kiris(z,a,b,w,kat='kiris',ren=None,h=None,ts=None,rol=0.,**k):
        # a→b arası dikdörtgen kiriş, damar boyuna
        a,b=B(*a),B(*b); d=b-a; L=np.linalg.norm(d); d/=L; u=nrm(np.cross(d,B(0,1,0) if abs(d[1])<.95 else B(0,0,1))); v=np.cross(u,d); c,s=cos(rol),sin(rol); u,v=u*c+v*s,v*c-u*s; h=h or w; t=ts or TS[kat]; o=z.r.random(2); F=[];UU=[]; K=[(-1,-1),(1,-1),(1,1),(-1,1)]; q=[u*(i*w/2)+v*(j*h/2) for i,j in K]
        for i in range(4):
            j=(i+1)%4; e=w if i%2==0 else h; p=[a+q[i],a+q[j],b+q[j],b+q[i]]; uu=[B(0,0)+o,B(0,e/t)+o,B(L/t,e/t)+o,B(L/t,0)+o]; o=o+B(0,e/t+.07); F+=[[p[1],p[0],p[3]],[p[1],p[3],p[2]]]; UU+=[[uu[1],uu[0],uu[3]],[uu[1],uu[3],uu[2]]]
        for p0,sg in((a,-1),(b,1)):
            p=[p0+x for x in q]; uu=[B(i*w/t/2,j*h/t/2)+o for i,j in K]; f=[(0,1,2),(0,2,3)] if sg<0 else [(0,2,1),(0,3,2)]; F+=[[p[i] for i in g] for g in f]; UU+=[[uu[i] for i in g] for g in f]
        P=np.array(F); n=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]); m=P.mean(1)-(a+b)/2; m-=0; ter=np.einsum('ij,ij->i',n,m-0*m)<0; P[ter]=P[ter][:,::-1]; UU=np.array(UU); UU[ter]=UU[ter][:,::-1]; z.ekle(P,UU,kat,ren,sm=.95,**k)
    # --- döner gövde: profil [(r,y),...]
    def doner(z,x,y,zz,pr,n,kat,ren=None,ts=None,kap=0,yam=0.,sm=.6,a0=0.,a1=TAU,ub=None,**k):
        pr=np.array(pr,float); t=ts or TS[kat]; A=np.linspace(a0,a1,n+1); rm=max(pr[:,0].max(),.01); cv=max(1,round((a1-a0)*rm/t*1.)) if ub is None else ub; s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(pr,axis=0),axis=1))]; o=z.r.random(2); F=[];UU=[]; G=np.ones((n+1,len(pr)))
        if yam: G=1+z.r.uniform(-yam,yam,G.shape); G[-1]=G[0] if abs(a1-a0-TAU)<1e-6 else G[-1]
        pt=lambda i,j:B(sin(A[i])*pr[j,0]*G[i,j],pr[j,1],cos(A[i])*pr[j,0]*G[i,j]); uv=lambda i,j:B(i/n*cv+o[0],-s[j]/t+o[1])
        for j in range(len(pr)-1):
            for i in range(n):
                p=[pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)]; u=[uv(i,j),uv(i+1,j),uv(i+1,j+1),uv(i,j+1)]; F+=[[p[0],p[1],p[2]],[p[0],p[2],p[3]]]; UU+=[[u[0],u[1],u[2]],[u[0],u[2],u[3]]]
        if kap:
            j=len(pr)-1; c=B(0,pr[j,1],0)
            for i in range(n): p,q=pt(i,j),pt(i+1,j); F.append([c,p,q]); UU.append([[0,0],p[[0,2]]/t,q[[0,2]]/t])
        with z.it(x,y,zz): z.ekle(F,UU,kat,ren,sm=sm,**k)
    def tomruk(z,a,b,r,ren=None,n=8,uc='kiris',kat='kabuk',r2=None,**k):
        a,b=B(*a),B(*b); d=b-a; L=np.linalg.norm(d); d/=L; u=nrm(np.cross(d,B(0,1,0) if abs(d[1])<.95 else B(0,0,1))); v=np.cross(d,u); r2=r2 or r*.93; o=z.r.random(2); F=[];UU=[]; A=np.linspace(0,TAU,n+1); t=TS[kat]; g=1+z.r.uniform(-.06,.06,n+1); g[-1]=g[0]; pt=lambda c,q,i:c+(u*cos(A[i])+v*sin(A[i]))*q*g[i]
        for i in range(n):
            p=[pt(a,r,i),pt(a,r,i+1),pt(b,r2,i+1),pt(b,r2,i)]; uu=[B(i/n*max(.5,TAU*r/t),0)+o,B((i+1)/n*max(.5,TAU*r/t),0)+o,B((i+1)/n*max(.5,TAU*r/t),-L/t)+o,B(i/n*max(.5,TAU*r/t),-L/t)+o]; F+=[[p[0],p[1],p[2]],[p[0],p[2],p[3]]]; UU+=[[uu[0],uu[1],uu[2]],[uu[0],uu[2],uu[3]]]
        z.ekle(F,UU,kat,ren,sm=.3,**k); F=[];UU=[]
        for c,q,s in((a,r,-1),(b,r2,1)):
            for i in range(n): p=[c,pt(c,q,i),pt(c,q,i+1)]; p=p if s>0 else [p[0],p[2],p[1]]; F.append(p); UU.append([[.5,.5],[.5+cos(A[i])*.12,.5+sin(A[i])*.12],[.5+cos(A[i+1])*.12,.5+sin(A[i+1])*.12]])
        z.ekle(F,UU,uc,renk('#c9a274')*1.6 if uc=='kiris' else ren,sm=.95)
    def kazik(z,x,zz,h,r,ren=None,eg=.05,kat='kabuk',y=-.3):
        # ucu sivri kazık
        dx,dz=z.r.uniform(-eg,eg,2)*h; n=7; a,b=B(x,y,zz),B(x+dx,h,zz+dz); z.tomruk(a,b,r,ren,n,kat=kat,uc='eski'); z.doner(b[0],b[1],b[2],[(r*.94,0),(r*.42,r*1.7),(0.01,r*2.5)],n,'kiris',renk('#d9b88a')*1.5,sm=.4)
    def kaya(z,x,y,zz,r,ren=None,sy=.8,kat='kaya',d=2,pur=.22,ts=None,sed=None,sm=.55):
        # pürüzlü kaya: bölünmüş yirmiyüzlü + kırık düzlemler
        q=np.random.default_rng(sed if sed is not None else int(z.r.integers(1<<30))); V,F=ikos(d); V=V.copy(); 
        for _ in range(9): nn=nrm(q.standard_normal(3)); h=q.uniform(.62,.95); e=V@nn-h; V-=np.where(e>0,e,0)[:,None]*nn*.92
        V*=1+pur*(gur(V*1.7+q.uniform(0,99,3))-.5)[:,None]+pur*.5*(gur(V*4.3+q.uniform(0,99,3))-.5)[:,None]; V*=B(q.uniform(.85,1.2),sy,q.uniform(.85,1.2)); V=V@ry(q.uniform(0,TAU)).T*r; P=V[F]; t=ts or TS[kat]; n=np.abs(np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0])); ax=n.argmax(1); o=q.random(2); U=np.where((ax==0)[:,None,None],P[:,:,[2,1]],np.where((ax==1)[:,None,None],P[:,:,[0,2]],P[:,:,[0,1]]))/t+o
        with z.it(x,y,zz): z.ekle(P,U,kat,ren,sm=sm)
    def zemin(z,r,kat='camur',ren=None,y=.10,n=30,yam=.16,hal=5,ts=None,sek=None,orta=None):
        # çevreye karışan zemin yaması: kenarda toprağa batar
        q=z.r; g=1+yam*(np.convolve(np.tile(q.uniform(-1,1,n),3),[.25,.5,.25],'same')[n:2*n]); g=np.r_[g,g[0]]; A=np.linspace(0,TAU,n+1); H=np.linspace(0,1,hal+1); t=ts or TS[kat]; F=[];UU=[]; hh=lambda s:y*(1-s**5)-.32*max(0,s-.86)/.14
        yk=q.uniform(-.03,.03,(n+1,hal+1)); yk[-1]=yk[0]; pt=lambda i,j:B(sin(A[i])*r*H[j]*(1 if sek is None else sek(A[i]))*g[i],hh(H[j])+(yk[i,j] if 0<j<hal else 0),cos(A[i])*r*H[j]*(1 if sek is None else sek(A[i]))*g[i])
        for j in range(hal):
            for i in range(n):
                p=[pt(i,j),pt(i,j+1),pt(i+1,j+1),pt(i+1,j)]; f=[[0,1,2],[0,2,3]]; F+=[[p[k] for k in e] for e in f]; UU+=[[p[k][[0,2]]/t for k in e] for e in f]
        z.ekle(F,UU,kat,ren,sm=.2,kes=1); F=z.L[-1]['P']; R=np.linalg.norm(F[:,:,[0,2]],axis=2); GG=np.array([max(np.interp(math.atan2(p[0],p[2])%TAU,A,g*[1 if sek is None else sek(q) for q in A]),.1)*r for f in F for p in f]).reshape(-1,3); z.L[-1]['mk']=np.clip((R/GG-.66)/.34,0,1)
    # --- kiremit/saz sıralı eğimli çatı yüzü: dört köşe (alt sol, alt sağ, üst sağ, üst sol)
    def yuzey(z,as_,ag,us,ug,kat,ren=None,sira=.34,kal=.07,ts=None,sag=0.,ucs=.0):
        a,b,c,d=[B(*q) for q in(as_,ag,us,ug)]; L=(np.linalg.norm(d-a)+np.linalg.norm(c-b))/2; n=max(2,round(L/sira)); no=nrm(np.cross(b-a,d-a)); t=ts or TS[kat]; w=np.linalg.norm(b-a); m=max(1,int(w/1.1)) if sag or ucs else 1; o=z.r.random(2)
        def q(u,v,h): p=(a*(1-u)+b*u)*(1-v)+(d*(1-u)+c*u)*v; return p+no*h-B(0,sag*4*v*(1-v)+sag*.6*4*u*(1-u)*v,0)
        F=[];UU=[]
        for i in range(n):
            v0,v1=i/n-(.32/n if i else 0),(i+1)/n; jt=z.r.uniform(-ucs,ucs,m+1)/n
            for j in range(m):
                u0,u1=j/m,(j+1)/m; k0,k1=jt[j],jt[j+1]; p=[q(u0,v0+k0,kal),q(u1,v0+k1,kal),q(u1,v1,kal*.15),q(u0,v1,kal*.15)]; al=[q(u0,v0+k0,-.01),q(u1,v0+k1,-.01)]; wu=lambda u,v:B(u*w/t,-v*L/t)+o
                F+=[[p[0],p[1],p[2]],[p[0],p[2],p[3]],[al[0],al[1],p[1]],[al[0],p[1],p[0]]]; UU+=[[wu(u0,v0),wu(u1,v0),wu(u1,v1)],[wu(u0,v0),wu(u1,v1),wu(u0,v1)],[wu(u0,v0-.03),wu(u1,v0-.03),wu(u1,v0)],[wu(u0,v0-.03),wu(u1,v0),wu(u0,v0)]]
        z.ekle(F,UU,kat,ren,sm=.93)
        # alt yüz
        p=[a,b,c,d]; e=[x-no*.05 for x in p]; z.dort(e[1],e[0],e[3],e[2],[0,0],[w/1.7,0],[w/1.7,L/1.7],[0,L/1.7],'kiris',B(.6,.6,.6))
    def besik(z,x,y,zz,w,d,h,kat,ren=None,sac=.32,sira=.34,kal=.07,a=0,kir='kiris',mahya=1,sag=0.,ucs=.0,alin=None,ts=None):
        # beşik çatı: mahya z ekseninde; w: genişlik (x), d: derinlik (z)
        W=w/2+sac; D=d/2+sac; e=h*sac/(w/2)
        with z.it(x,y,zz,a):
            z.yuzey((W,-e,D),(W,-e,-D),(0,h,-D),(0,h,D),kat,ren,sira,kal,ts,sag,ucs); z.yuzey((-W,-e,-D),(-W,-e,D),(0,h,D),(0,h,-D),kat,ren,sira,kal,ts,sag,ucs)
            for s in(-1,1):
                for q in(-1,1): z.kiris((q*W,-e-.03,s*D),(q*.02,h+.02,s*D),.1,kir,h=.16)
                if alin: z.ekle([[[-w/2,0,s*d/2],[w/2,0,s*d/2],[0,h,s*d/2]]] if s>0 else [[[w/2,0,s*d/2],[-w/2,0,s*d/2],[0,h,s*d/2]]],[[[-w/2/TS[alin[0]],0],[w/2/TS[alin[0]],0],[0,-h/TS[alin[0]]]]],alin[0],alin[1])
            if mahya: z.kiris((0,h+.05,D+.03),(0,h+.05,-D-.03),.16,'kiris' if kat in('saz','ardu','pada') else kat,h=.12)
    def bez(z,P,ren,ru=None,kat='bez',n=(6,4),iki=1,dal=0.,ts=None):
        # dört köşeli kumaş (alt sol, alt sağ, üst sağ, üst sol) → ızgara; ru: rüzgâr ağırlığı işlevi (u,v)
        a,b,c,d=[B(*q) for q in P]; nx,ny=n; no=nrm(np.cross(b-a,d-a)); t=ts or TS[kat]; w,h=np.linalg.norm(b-a),np.linalg.norm(d-a); q=lambda u,v:(a*(1-u)+b*u)*(1-v)+(d*(1-u)+c*u)*v+no*dal*sin(u*pi)*sin(v*pi); F=[];UU=[];R=[]; f=ru or (lambda u,v:0)
        for i in range(nx):
            for j in range(ny):
                k=[(i/nx,j/ny),((i+1)/nx,j/ny),((i+1)/nx,(j+1)/ny),(i/nx,(j+1)/ny)]
                for e in((0,1,2),(0,2,3)): F.append([q(*k[g]) for g in e]); UU.append([[k[g][0]*w/t,-k[g][1]*h/t] for g in e]); R.append([f(*k[g]) for g in e])
        z.ekle(F,UU,kat,ren,sm=.2,ru=np.array(R),kes=2)
        if iki: z.ekle([[f1[0],f1[2],f1[1]] for f1 in F],[[u[0],u[2],u[1]] for u in UU],kat,ren,sm=.2,ru=np.array([[r[0],r[2],r[1]] for r in R]),kes=2)
    def bayrak(z,x,y,zz,h,w,b,ren,a=0,uc=1,dir='kiris',tur='yan'):
        z.tomruk((x,y,zz),(x,y+h,zz),.045,None,6,kat=dir); z.kaya(x,y+h+.04,zz,.055,renk('#e2b24a')*1.2,1.,'duz',1,0.)
        with z.it(x,y,zz,a):
            if tur=='yan': z.bez([(.04,h-b,0),(w,h-b*(.8 if uc else 1),0),(w,h-b*(.2 if uc else 0),0),(.04,h-.04,0)],ren,lambda u,v:u,n=(7,3))
            else: z.kiris((-b*.55,h-.12,.06),(b*.55,h-.12,.06),.05); z.bez([(-b*.5,h-.14-w,.08),(b*.5,h-.14-w,.08),(b*.5,h-.14,.08),(-b*.5,h-.14,.08)],ren,lambda u,v:(1-v)*.55,n=(3,6))
    def esya(z,ad,x,y,zz,boy,a=0,ren=None,hed=700,R=None,sec=None,em=None,dik=1):
        # taranmış eşya: en uzun kenarı değil, yüksekliği (dik=1) ya da en büyük boyutu boy olur
        P,N,U,I=esyaOku(ad,hed); s=boy/((P[:,1].max()-P[:,1].min()) if dik else np.ptp(P,axis=0).max())
        with z.it(x,y,zz,a,s,None if R is None else ry(a)@R): z.ekle(P[I],U[I],ESYA[ad][2][0]+IX['A0'],ren,N=N[I])
    # --- pencere: karanlık/aydınlık cam + çerçeve; yüzey z+ yönünde
    def pencere(z,x,y,zz,w,h,a=0,isik=1.,kanat=0,ren=None):
        with z.it(x,y,zz,a):
            z.dort((-w/2,0,.012),(w/2,0,.012),(w/2,h,.012),(-w/2,h,.012),[0,.1],[.1,.1],[.1,0],[0,0],'duz',renk('#ffb04a')*.9 if isik else renk('#1a120c'),em=isik*.85,sm=.9)
            for p,q in(((-w/2-.03,0,.03),(-w/2-.03,h,.03)),((w/2+.03,0,.03),(w/2+.03,h,.03)),((-w/2-.09,h+.03,.04),(w/2+.09,h+.03,.04)),((-w/2-.09,-.03,.05),(w/2+.09,-.03,.05)),((0,0,.025),(0,h,.025)),((-w/2,h*.5,.025),(w/2,h*.5,.025))): z.kiris(p,q,.07 if p[0] and q[0] else .035,'kiris',ren)
            if kanat:
                for s in(-1,1): z.kutu(s*(w*.5+.05+w*.24),-.01,.05,w*.46,h+.02,.05,'tahta',ren,a=s*.18,don=1)
    def kapi(z,x,y,zz,w,h,a=0,ren=None,kem=0):
        with z.it(x,y,zz,a):
            z.kutu(0,0,.02,w,h,.07,'eski',ren); z.kiris((-w/2-.06,0,.06),(-w/2-.06,h+.08,.06),.13); z.kiris((w/2+.06,0,.06),(w/2+.06,h+.08,.06),.13); z.kiris((-w/2-.16,h+.08,.07),(w/2+.16,h+.08,.07),.15)
            for v in(.25,.75): z.kutu(0,h*v,.06,w*.96,.05,.03,'metal',B(.45,.45,.48),met=1)
            z.kutu(w*.32,h*.48,.07,.05,.05,.05,'metal',renk('#d0a050'),met=1)
    # ---- hareketli parça: ayrı örgü
    def altbas(z,pv): z.alt.append((z.L,z.M,pv)); z.L=[]; z.M=[(np.eye(3),np.zeros(3))]; return z
    def altson(z,ad,ek=None): L=z.L; z.L,M,pv=z.alt.pop(); z.M=M; z.meta['sub'].append(dict(ad=ad,p=[round(float(q),4) for q in pv],**(ek or {}))); z.subL=getattr(z,'subL',[])+[L]
_ik={}
def ikos(d):
    if d in _ik: return _ik[d]
    t=(1+5**.5)/2; V=nrm(np.array([[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]],float)); F=np.array([[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]])
    for _ in range(d):
        P=V[F]; m=nrm((P+P[:,[1,2,0]])/2); A=np.concatenate([np.stack([P[:,0],m[:,0],m[:,2]],1),np.stack([m[:,0],P[:,1],m[:,1]],1),np.stack([m[:,2],m[:,1],P[:,2]],1),m]); V,iv=np.unique(np.round(A.reshape(-1,3),7),axis=0,return_inverse=True); F=iv.reshape(-1,3)
    _ik[d]=(V,F); return V,F
def gur(P): return pis.gurultu(P,1.,0.)
_es={}
def esyaOku(ad,hed):
    k=(ad,hed)
    if k in _es: return _es[k]
    r,m,(kt,x,y,b)=ESYA[ad]; d=f'{PH}{r}/{m}/1k/'; g,L=gltf(d+next(f for f in os.listdir(d) if f.endswith('.gltf'))); 
    if ad=='ficilar': L=[q for q in L]
    P=np.concatenate([q['P'] for q in L]); N=np.concatenate([q['N'] for q in L]); U=np.concatenate([q['U'] for q in L]); of=np.cumsum([0]+[len(q['P']) for q in L]); I=np.concatenate([q['I']+o for q,o in zip(L,of)]); c=(P.min(0)+P.max(0))/2; P=P-B(c[0],P[:,1].min(),c[2]); S=np.ptp(P,axis=0).max(); at=np.hstack([N*.5,U*2]).astype('f4'); i=np.ascontiguousarray(I.ravel(),'u4'); D=np.zeros(len(i),'u4'); n=int(sade(D,i,(P/S),at,np.array([.25]*3+[.5]*2),hed*3,1.)); I=D[:n].reshape(-1,3); U=(U%1.0001)*.985+.0075; U=np.c_[(x+U[:,0]*b)/1024,(y+U[:,1]*b)/1024]; print('  eşya',ad,len(i)//3,'→',len(I)); _es[k]=(P,N,U,I); return _es[k]
# ==================== paketle
def topla(L):
    for q in L:
        q['ot']=np.full(len(q['P']),q.get('ot',0) if not isinstance(q.get('ot',0),np.ndarray) else 1)
        q['mk']=q['mk'] if 'mk' in q and q['mk'].ndim==2 else np.repeat(q['m'][:,None],3,1)
    return {k:np.concatenate([q[k] for q in L]) for k in L[0]}
def isle(D,ana=True,hed=(26000,8000,2200)):
    P,N=D['P'],D['N']; n0=len(P); fn=nrm(np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0])); ar=np.linalg.norm(np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]),axis=1)/2; dis=(D['kes']==0)
    if ana:
        ok=(P[:,:,1].max(1)>-.02)&~((fn[:,1]<-.75)&dis&(P[:,:,1].mean(1)<1.2)); D={k:v[ok] for k,v in D.items()}; P,N,fn,ar,dis=D['P'],D['N'],fn[ok],ar[ok],dis[ok]
        sc=sahne(P,-.4); kk=(np.arange(1,7)[:,None]*[.7548777,.5698403])%1; kk=np.where(kk.sum(1,keepdims=True)>1,1-kk,kk); w=np.r_[np.c_[kk,1-kk.sum(1)],np.eye(3)*.86+.0467]; Q=np.einsum('kb,nbc->nkc',w,P); g=ortu(sc,Q.reshape(-1,3),np.repeat(fn[:,None],len(w),1).reshape(-1,3),18,60.,.008).reshape(-1,len(w)).max(1); ok=(g>0)|~dis; D={k:v[ok] for k,v in D.items()}; P,N=D['P'],D['N']
    # büyük üçgenleri gölge için böl
    A=np.concatenate([P,N,D['U'],D['C'],D['ru'][:,:,None],D['mk'][:,:,None]]+[np.repeat(D[k][:,None,None].astype(float),3,1) for k in('k','e','m','pid','kes','ot')],2)
    A=pis.bol(A,1.15 if ana else 2.); P,N,U,C,ru,mk=A[...,:3],nrm(A[...,3:6]),A[...,6:8],A[...,8:11],A[...,11],A[...,12]; k,e,m,pid,kes,ot=[A[:,0,i] for i in range(13,19)]
    v=np.concatenate([P,N],2).reshape(-1,6); _,ix,iv=np.unique(np.round(v*np.array([400]*3+[12]*3)).astype(np.int64),axis=0,return_index=True,return_inverse=True); vp,vn=v[ix,:3],nrm(v[ix,3:]); sc=sahne(P,0. if ana else None); a1=ortu(sc,vp,vn,48,.7,.012); a2=ortu(sc,vp,vn,48,4.5,.012); ao=(a1*.45+a2*.55)[iv.ravel()].reshape(-1,3); ao=np.clip(ao*1.15,0,1)**.95; ao[e>.05]=1
    # kir ve yosun: dipte koyuluk
    y=P[...,1]; g1=gur(P*.9+3); g2=gur(P*3.1+11); ps=(e<.05)[:,None]&(kes!=2)[:,None]; kir=np.clip(1-y/1.1,0,1)**1.5*(.3+.7*g1)*.42*(kes!=1)[:,None]; C=np.where(ps[...,None],C*(1-kir[...,None]*np.array([.8,.95,1.12]))*(.86+.18*g1+.12*g2)[...,None],C)
    return dict(P=P,N=N,U=U,C=C,ru=ru,k=k,e=e,m=mk,pid=pid,kes=kes,ot=ot,ao=ao)
def kademe(D,hed):
    P,N,U,C,ru,k,e,m,ao,pid=[D[x] for x in('P','N','U','C','ru','k','e','m','ao','pid')]; n=len(P)
    Z=np.concatenate([P.reshape(-1,3),N.reshape(-1,3),U.reshape(-1,2),C.reshape(-1,3),ao.reshape(-1,1),ru.reshape(-1,1)]+[np.repeat(x,3)[:,None] for x in(k,e)]+[m.reshape(-1,1)],1); q=np.array([700]*3+[14]*3+[600]*2+[36]*3+[40,30,1,50,14],float); _,ix,iv=np.unique(np.round(Z*q).astype(np.int64),axis=0,return_index=True,return_inverse=True); iv=iv.ravel(); V=Z[ix]; T0=iv.reshape(-1,3); tp=pid
    S=float(np.ptp(V[:,:3],axis=0).max()); IA=[]; KV=[V]; of=len(V); ar=np.linalg.norm(np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]),axis=1)/2; up,ti=np.unique(tp,return_inverse=True); A=np.bincount(ti,ar); lo=np.full((len(up),3),1e9); hi=-lo; np.minimum.at(lo,ti,P.min(1)); np.maximum.at(hi,ti,P.max(1)); cap=np.linalg.norm(hi-lo,axis=1); say=np.bincount(ti); OT=np.zeros(len(up)); np.maximum.at(OT,ti,D['ot']); sr=np.argsort(ti,kind='stable'); bs=np.r_[0,np.cumsum(say)]
    for lv,h in enumerate(hed):
        if lv==0: W,T=V,T0; bas=0
        else:
            kk=np.c_[np.round(V[:,:3]*(120 if lv==1 else 60)),np.round(V[:,3:6]*(3 if lv==1 else 1.6)),np.round(V[:,6:8]*(40 if lv==1 else 12)),V[:,13],V[:,14]>.05].astype(np.int64); _,rp,gi=np.unique(kk,axis=0,return_index=True,return_inverse=True); gi=gi.ravel(); sy=np.bincount(gi); W=np.stack([np.bincount(gi,V[:,c])/sy for c in range(V.shape[1])],1); W[:,:3]=V[rp,:3]; W[:,3:6]=nrm(W[:,3:6]); W[:,6:8]=V[rp,6:8]; W[:,13:]=V[rp,13:]; T=gi[T0]; KV.append(W); bas=of; of+=len(W)
        at=np.hstack([W[:,3:6]*.5,W[:,6:8]*.8,W[:,8:12]*.5]).astype('f4'); wt=np.array([.4]*3+[.35]*2+[.4]*4)*[1,.55,.25][lv]; es=[0,.16,.42][lv]; sec=np.where(cap>=es)[0]; g=A[sec]**[.6,.66,.74][lv]; Gt=g.sum(); L=[]; kal=h; tg=Gt
        for c in sec[np.argsort(say[sec]/g)]:
            t=T[sr[bs[c]:bs[c+1]]]; t=t[(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2])]
            if not len(t): continue
            if OT[c]:
                j=np.arange(len(t))//4; t=t if lv==0 else t[(j*7919%97)<(44 if lv==1 else 20)]; L.append(t.ravel()); continue
            ag=A[c]**[.6,.66,.74][lv]; pay=max(2,int(kal*ag/tg),int(h*ag/Gt*.8)); tg=max(1e-9,tg-ag)
            if len(t)<=pay: L.append(t.ravel()); kal-=len(t); continue
            uu,ii=np.unique(t,return_inverse=True); ii=ii.ravel().astype('u4'); d=np.zeros(len(ii),'u4'); q=int(sade(d,ii,W[uu,:3]/S,at[uu],wt,pay*3,[.0007,.004,.018][lv])); L.append(uu[d[:q]]); kal-=q//3
        IA.append(np.concatenate(L).astype(int)+bas)
    V=np.concatenate(KV); al=np.concatenate(IA); u,iv=np.unique(al,return_inverse=True); ilk=np.full(len(u),1<<40); np.minimum.at(ilk,iv,np.arange(len(iv))); sr=np.argsort(ilk); t=np.empty(len(u),int); t[sr]=np.arange(len(u)); return V[u[sr]],t[iv],[len(q) for q in IA]
def yazdir(z,ad,hed=(26000,8000,2200)):
    G=[]; blob=b''
    for i,L in enumerate([z.L]+getattr(z,'subL',[])):
        D=isle(topla(L),i==0); V,I,say=kademe(D,hed if i==0 else (2600,900,300)); n=len(V); lo=V[:,:3].min(0); s=float((V[:,:3]-lo).max()); us=float(np.abs(V[:,6:8]).max())+1e-6; x=lambda a:np.round(np.clip(a,0,1)*255).astype('u1')
        A={'p':np.round((V[:,:3]-lo)/s*8191).astype('<u2'),'u':np.round(V[:,6:8]/us*16383).astype('<i2'),'n':(np.round(V[:,3:6]*42)*3).clip(-126,126).astype('i1'),'c':np.c_[x(np.sqrt(np.clip(V[:,8:11],0,4)/4))//4*4+1,x(V[:,11])//8*8+7],'k':np.c_[V[:,13].astype('u1'),x(V[:,14]),x(V[:,12]),x(V[:,15])//5*5],'i':I.astype('<u4' if n>65535 else '<u2')}
        o=[0]; lod=[]; q=0
        for k in say: lod.append([q,k]); q+=k
        h=dict(n=n,lo=[round(float(a),4) for a in lo],s=s*65535/8191,us=us*32767/16383,lod=lod,i32=int(n>65535),off={})
        for k,a in A.items():
            b=np.ascontiguousarray(a); 
            if k in('p','u'): d=np.diff(b.astype(np.int64),axis=0,prepend=0).astype('<i2').T.copy(); b=np.frombuffer(d.tobytes(),'u1').reshape(-1,2).T.copy()  # sütun farkı + bayt ayırma
            elif k=='i': d=np.diff(b.astype(np.int64),prepend=0).astype('<i4'); b=np.frombuffer(np.where(d<0,-2*d.astype(np.int64)-1,2*d.astype(np.int64)).astype('<u4').tobytes(),'u1').reshape(-1,4)[:,:3].T.copy()
            else: b=np.diff(b.astype(np.int64),axis=0,prepend=0).astype('i1').T.copy()
            blob+=b'\0'*((-len(blob))%4); h['off'][k]=len(blob); blob+=b.tobytes()
        G.append(h); 
        if i==0: print(ad,'köşe',n,'kademe',[k//3 for k in say],end=' ',flush=True)
    m={k:v for k,v in z.meta.items() if v}; h=json.dumps(dict(G=G,meta=m),separators=(',',':'),ensure_ascii=False,default=lambda o:round(float(o),3)).encode(); h+=b' '*((-(len(h)+8))%4); d=gzip.compress(b'RRY1'+np.uint32(len(h)).tobytes()+h+blob,9); open(f'{OUT}h_{ad}.bin','wb').write(d); print(len(d)//1024,'KB',flush=True)
