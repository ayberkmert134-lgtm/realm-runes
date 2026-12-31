import os
# takılan eşyalar: her kahramanın gövdesine göre sarılan zırh, miğfer, çizme, tılsım + silah ve kalkanlar
import sys
from gercek import *
from scipy.ndimage import gaussian_filter as gf, distance_transform_edt as edt
from scipy.spatial import cKDTree
SSS=lambda a,b,x: (lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
CEL,KCEL,ALT,KALT,DERI,KDERI,BRZ=[hx(c) for c in('#b9c0c7','#5b6470','#d9ab4c','#a87c2c','#5a3a24','#33231a','#9a7440')]
def bulut(z,sec,ek=('rehmanpolanski_viking_tunic',)): # gövde + gömlek noktaları (sıklaştırılmış)
    Ps=[];Ws=[]
    for k in('tamgovde',)+tuple(ek):
        if k not in z.p: continue
        p=z.p[k]; I=p['I']; P=np.concatenate([p['P'],p['P'][I].mean(1),p['P'][I[:,:2]].mean(1)]); W=np.concatenate([p['W'],p['W'][I].mean(1),p['W'][I[:,:2]].mean(1)]); m=sec(P,W); Ps.append(P[m]); Ws.append(W[m])
    return np.concatenate(Ps),np.concatenate(Ws)
def agirlik(z,P,sec=None): # en yakın gövde noktasından kemik ağırlığı
    P0,W0=bulut(z,sec or (lambda P,W:np.ones(len(P),bool))); d,i=cKDTree(P0).query(P,k=5); w=1/(d+.004); w/=w.sum(1,keepdims=True); return (W0[i]*w[...,None]).sum(1)
def izgara(P,ek_,c,t0,t1,nt,nth,dt=.02,q=96): # eksen boyunca yarıçap haritası; ek_: 0 x,1 y ekseni, c(t) merkez
    a=P[:,ek_]; C=np.array([c(v) for v in np.linspace(t0,t1,nt)]); T=np.linspace(t0,t1,nt); R=np.full((nt,nth),np.nan); o=[1,2] if ek_==0 else [0,2]
    for i,v in enumerate(T):
        m=np.abs(a-v)<dt; q0=P[m][:,o]-C[i][o]; th=np.arctan2(q0[:,0],q0[:,1])%TAU; r=np.hypot(*q0.T); b=(th/TAU*nth).astype(int)%nth
        for j in np.unique(b): R[i,j]=np.percentile(r[b==j],q)
    for i in range(nt):
        g=np.isfinite(R[i]); 
        if g.sum()>3: x=np.flatnonzero(g); R[i]=np.interp(np.arange(nth),np.r_[x-nth,x,x+nth],np.tile(R[i][g],3))
    for j in range(nth): g=np.isfinite(R[:,j]); R[:,j]=np.interp(np.arange(nt),np.flatnonzero(g),R[:,j][g]) if g.any() else .1
    return T,C,gf(R,(1.2,1.2),mode=('nearest','wrap'))
class Parca(Pak):
    def yuzey(s,G,mask,W,C,M,E=0.,kal=.006,kap=0,uc=1): # G (a,b,3) dış yüz, mask (a-1,b-1) hücre, W köşe ağırlığı
        a,b=G.shape[:2]; bb=b if kap else b-1; idx=lambda i,j:i*b+j%b; F=[]
        for i in range(a-1):
            for j in range(bb):
                if mask is None or mask[i,j]: q=[idx(i,j),idx(i+1,j),idx(i+1,j+1),idx(i,j+1)]; F+=[[q[0],q[1],q[2]],[q[0],q[2],q[3]]]
        F=np.array(F); V_=G.reshape(-1,3); fn=np.cross(V_[F[:,1]]-V_[F[:,0]],V_[F[:,2]]-V_[F[:,0]]); m=V_.mean(0)
        if s.yon is not None: 
            if np.einsum('ij,ij->i',fn,s.yon(V_[F].mean(1))).sum()<0: F=F[:,::-1]; fn=-fn
        N=np.zeros_like(V_); [np.add.at(N,F[:,k],fn) for k in range(3)]; N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
        exp=lambda x,d: np.broadcast_to(np.asarray(x,float),(a,b,d) if d else (a,b)).reshape((-1,d) if d else -1).copy(); C=exp(C,3); M=exp(M,0); E=exp(E,0); W=W.reshape(-1,W.shape[-1])
        # kenar halkası + iç yüz
        from collections import Counter
        ed=Counter(); [ed.update([(min(t[k],t[(k+1)%3]),max(t[k],t[(k+1)%3]))]) for t in F for k in range(3)]; us=np.unique(F); mp=np.full(len(V_),-1); mp[us]=np.arange(len(us)); n=len(us); Vo=V_[us]; No=N[us]; Vi=Vo-No*kal; F1=mp[F]; Fi=F1[:,::-1]+n; V2=[Vo,Vi]; N2=[No,-No]; F2=[F1,Fi]; C2=[C[us],C[us]*.55]; M2=[M[us],M[us]]; E2=[E[us],E[us]*0]; W2=[W[us],W[us]]; k0=2*n
        be=[(t[k],t[(k+1)%3]) for t in F for k in range(3) if ed[(min(t[k],t[(k+1)%3]),max(t[k],t[(k+1)%3]))]==1]
        if be:
            be=np.array(be); A0,B0=mp[be[:,0]],mp[be[:,1]]; vv=np.concatenate([Vo[A0]+No[A0]*.0015,Vo[B0]+No[B0]*.0015,Vi[B0],Vi[A0]]); q=len(A0); nn=np.cross(Vo[B0]-Vo[A0],No[A0]); nn/=np.linalg.norm(nn,axis=1,keepdims=True)+1e-9; o=np.arange(q)+k0; V2.append(vv); N2.append(np.tile(nn,(4,1))); F2+= [np.stack([o,o+q*3,o+q],1),np.stack([o+q,o+q*3,o+q*2],1)]; ii=np.concatenate([A0,B0,B0,A0]); C2.append(C[us][ii]); M2.append(M[us][ii]); E2.append(E[us][ii]*0); W2.append(W[us][ii])
        V3=np.concatenate(V2); s.ekle('p',V3,np.concatenate(N2),np.zeros((len(V3),2)),np.concatenate(F2),kemik3(np.concatenate(W2)),C=np.concatenate(C2),M=np.round(np.concatenate(M2)),E=np.concatenate(E2))
    yon=None
    def sert(s,b,v,f,N=None,C=CEL,M=9,E=0.):
        v=np.asarray(v,float); f=np.asarray(f)
        if N is None: fn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); N=np.zeros_like(v); [np.add.at(N,f[:,k],fn) for k in range(3)]; N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
        W=np.zeros((len(v),len(KM))); W[:,IX[b]]=1; s.ekle('p',v,N,np.zeros((len(v),2)),f,kemik3(W),C=C,M=M,E=E)
    def boru(s,b,P,r,C=CEL,M=9,E=0.,n=12,kes=None,uc=1): # eğri boyunca boru; r sayı/dizi; kes(a)->(x,y) kesit
        P=np.asarray(P,float); L=len(P); r=np.broadcast_to(np.asarray(r,float),(L,)); D=np.gradient(P,axis=0); D/=np.linalg.norm(D,axis=1,keepdims=True)+1e-9; u=V(.13,.95,.28) if abs(D[0]@V(0,1,0))<.9 else V(1,0,.1); X=np.cross(u,D[0]); X/=np.linalg.norm(X); v=[]; 
        for i in range(L):
            X=X-D[i]*(X@D[i]); X/=np.linalg.norm(X)+1e-9; Y=np.cross(D[i],X)
            for j in range(n): a=j/n*TAU; x,y=kes(a) if kes else (cos(a),sin(a)); v.append(P[i]+(X*x+Y*y)*r[i])
        f=[]; 
        for i in range(L-1):
            for j in range(n): a,c=i*n+j,i*n+(j+1)%n; f+=[[a,c,c+n],[a,c+n,a+n]]
        if uc: v+=[P[0],P[-1]]; k=L*n; f+=[[k,(j+1)%n,j] for j in range(n)]+[[k+1,(L-1)*n+j,(L-1)*n+(j+1)%n] for j in range(n)]
        v=np.array(v); f=np.array(f); C=np.asarray(C,float); C=np.concatenate([np.repeat(C,n,0)]+([C[:1],C[-1:]] if uc else [])) if C.ndim==2 else C; E=np.asarray(E,float); E=np.concatenate([np.repeat(E,n)]+([E[:1],E[-1:]] if uc else [])) if E.ndim else E; s.sert(b,v,f,None,C,M,E)
    def torna(s,b,o,ek,prof,C=CEL,M=9,E=0.,n=28,x=None): # profil [(r,h)] döndür
        ek=nrm(np.array(ek,float)); x=nrm(np.cross(ek,V(.3,.5,.81) if x is None else x)); y=np.cross(ek,x); v=[]; prof=np.array(prof,float); L=len(prof)
        for r,h in prof: v+=[np.array(o)+ek*h+(x*cos(j/n*TAU)+y*sin(j/n*TAU))*r for j in range(n)]
        f=[]
        for i in range(L-1):
            for j in range(n): a,c=i*n+j,i*n+(j+1)%n; f+=[[a,c,c+n],[a,c+n,a+n]]
        v=np.array(v); f=np.array(f); fn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); cc=np.array(o)+ek*prof[:,1].mean(); 
        if (fn*(v[f].mean(1)-cc)).sum()<0: f=f[:,::-1]
        s.sert(b,v,f,None,C,M,E)
    def kutu3(s,b,c,r,R=np.eye(3),C=CEL,M=9,E=0.,pah=.18): # pahlı kutu
        r=np.array(r,float); g=[]; 
        A_=np.array([[x,y,z_] for x in(-1,1) for y in(-1,1) for z_ in(-1,1)],float); v=[];f=[];N=[]
        for a in range(3):
            for sg in(-1,1):
                u,w=(a+1)%3,(a+2)%3; q=len(v); n=np.zeros(3); n[a]=sg
                for i,j in((-1,-1),(1,-1),(1,1),(-1,1)): p=np.zeros(3); p[a]=sg; p[u]=i*(1-pah); p[w]=j*(1-pah); v.append(np.array(c)+R@(p*r)); N.append(R@nrm(n+V(*[0,0,0]))) 
                f+=[[q,q+1,q+2],[q,q+2,q+3]] if sg>0 else [[q,q+2,q+1],[q,q+3,q+2]]
        P=np.array(v); from scipy.spatial import ConvexHull; h=ConvexHull(P); f=h.simplices.copy(); m=P.mean(0); fn=np.cross(P[f[:,1]]-P[f[:,0]],P[f[:,2]]-P[f[:,0]]); t=(fn*(P[f].mean(1)-m)).sum(1)<0; f[t]=f[t][:,::-1]; fn[t]*=-1; fn/=np.linalg.norm(fn,axis=1,keepdims=True)+1e-12; s.sert(b,P[f].reshape(-1,3),np.arange(len(f)*3).reshape(-1,3),np.repeat(fn,3,0),C,M,E)
    def askla(s,Z): # eski yontucudan parçalar
        for v,f,N,C,A_,M,bi,bw,E in Z.R:
            W=np.zeros((len(v),len(KM))); nm=[b[0] for b in Z.B]; [np.add.at(W,(np.arange(len(v)),np.array([IX[nm[q]] for q in bi[:,k]])),bw[:,k]) for k in range(3)]; s.ekle('p',v,N,np.zeros((len(v),2)),f,kemik3(W),C=C,M=M,E=E,A_=A_)
def yeniZ():
    Z=Ask(None,.008); [Z.bone(k,None,BP.get(k,(0,0,0))) for k in KM]; return Z
def bas_sar(z):
    if hasattr(z,'_bs'): return z._bs
    p=z.p['tamgovde']; m=p['W'][:,IX['hd']]>.5; P=p['P'][m]; ey=z.p['low-poly']['P'].mean(0); c=V(0,ey[1]+.035,P[:,2].min()*.5+P[:,2].max()*.5-.012); d=P-c; r=np.linalg.norm(d,axis=1); th=np.arctan2(d[:,0],d[:,2]); el=np.arcsin(np.clip(d[:,1]/r,-1,1)); t=cKDTree(d/r[:,None])
    def rf(TH,EL): D=np.stack([np.sin(TH)*np.cos(EL),np.sin(EL),np.cos(TH)*np.cos(EL)],-1); sh=D.shape[:-1]; _,i=t.query(D.reshape(-1,3),k=24); return np.percentile(r[i],80,axis=1).reshape(sh)
    kn=lambda th: np.where(np.cos(th)>0,.06,-.35*np.minimum(1,-np.cos(th)*1.6)+.06-.0)-.12*np.abs(np.sin(th)); z._bs=(c,rf,kn); z._goz=ey; return z._bs
def migfer(z,t):
    s=Parca(); c,rf,kn=bas_sar(z); nth,nv=72,26; TH=np.linspace(0,TAU,nth,endpoint=False); sg=np.where(TH>pi,TH-TAU,TH); ab=np.abs(sg)
    al=kn(sg)+.03; 
    if t>=1: al=al-.62*np.exp(-((ab-.98)/.27)**4) # yanak koruyucu
    if t>=2: al=al-.12*SSS(1.4,2.2,ab)
    T,VV=np.meshgrid(TH,np.linspace(0,1,nv)); EL=pi/2*(1-VV)+al[None]*VV; R=gf(rf(np.where(T>pi,T-TAU,T),EL),(1.6,1.6),mode=('nearest','wrap'))+.02; R[0]=R[0].mean(); S=np.where(T>pi,T-TAU,T)
    tep=np.clip(EL/(pi/2),0,1)**5*([.03,.05,.025,.03][t]); R=R+tep; ort=np.exp(-(np.sin(S)*np.cos(EL)*R/.012)**2)*(EL>al[None]); ken=VV>.93; bant=(np.abs(EL-(.30+.0*S))<.05)&(np.abs(S)<9)
    R=R+.004*ort+.003*ken; 
    if t in(1,3): R=R+.003*bant
    if t==2: R=R+.0035*np.abs(np.sin(S*6))*SSS(1.35,.5,EL)*SSS(.3,.6,EL)
    if t==3: R=R+.004*(np.cos(S*10)>.72)*SSS(1.4,.8,EL)
    G=c+np.stack([np.sin(S)*np.cos(EL),np.sin(EL),np.cos(S)*np.cos(EL)],-1)*R[...,None]; ana=[CEL*.8,CEL,KCEL*.9,ALT][t]; kn2=[KCEL,ALT,ALT,CEL][t]; C=np.where((ken|(ort>.35)|(bant if t in(1,3) else False))[...,None],kn2,ana); W=np.zeros(G.shape[:2]+(len(KM),)); W[...,IX['hd']]=1; s.yon=lambda m:m-c; s.yuzey(G,None,W,C,9,kap=1,kal=.006)
    # burunluk ve kaşlık
    bz=lambda x,y,o=.012:(lambda th,el:c+V(sin(th)*cos(el),sin(el),cos(th)*cos(el))*(float(rf(np.array([th]),np.array([el]))[0])+o))(x,y); ey=z._goz
    if t<3:
        L=.055 if t==0 else .07; pts=[c+V(0,.0,0)+V(0,y,0)+V(0,0,1)*0 for y in(0,)]; y0=G[-1,0]; q=[y0+V(0,-L*u,.012*sin(u*pi*.6)+.006) for u in np.linspace(-.25,1,7)]; s.boru('hd',q,[.013,.013,.0125,.012,.0115,.012,.008],kn2 if t else CEL*.85,9,n=10,kes=lambda a:(cos(a),sin(a)*.42) if 0 else (cos(a)*1.0,sin(a)*.45))
    if t>=1: # kaş yayları
        for g in(-1,1): q=[bz(g*u,.13+.09*sin(u*2.6)-.05*u,.03) for u in np.linspace(.03,.95,9)]; s.boru('hd',q,np.linspace(.0085,.004,9),ALT if t!=3 else CEL,9,n=8)
    if t==2: # sorguç
        Z=yeniZ(); G2=np.zeros((9,3,3)); tp_=c+V(0,R[0].mean(),0)
        for i in range(9): u=i/8; b=c+V(0,cos(-.55+2.5*u),-sin(-.55+2.5*u)*1.)*(float(rf(np.array([pi if u>.22 else 0]),np.array([pi/2-abs(-.55+2.5*u)]))[0])+.03); o=nrm(b-c); h=.075*(.55+.9*sin(pi*min(1,u*1.05+.08))); [G2.__setitem__((i,j),b+o*h*j/2+V(0,0,-.02*j*u)) for j in range(3)]
        for dx in(-.007,0,.007): Z.sheet(G2+V(dx,0,0),[[[('hd',1)]]*3]*9,5,lambda a,b_:hx('#8d8d8d')*(1-.25*b_),lambda a,b_:BOY)
        s.askla(Z)
    if t==3: # boynuzlar ve taç dikenleri
        for g in(-1,1):
            b=bz(g*1.25,.42,.0); q=[b+V(g*.0,0,0),b+V(g*.055,.03,.0),b+V(g*.10,.10,.015),b+V(g*.115,.19,.04),b+V(g*.095,.27,.05)]; q=np.array(q); u=np.linspace(0,4,17); q=np.stack([np.interp(u,range(5),q[:,k]) for k in range(3)],1); q=gf(q,(1.6,0),mode='nearest'); s.boru('hd',q,np.linspace(.028,.004,17)*(1+.07*np.sin(np.arange(17)*2.6)),np.outer(np.linspace(1,1.9,17),hx('#5a4630')),10,n=12)
        for i in range(-3,4): b=bz(i*.3,.33,.012); o=nrm(b-c); s.boru('hd',[b-V(0,.012,0),b+V(0,.03,0)+o*.004,b+V(0,.062-.007*abs(i),0)+o*.006],[.009,.008,.001],ALT,9,n=8)
        s.torna('hd',bz(0,.36,.022),nrm(bz(0,.36)-c),[(0,.012),(.009,.009),(.013,.0),(.0135,-.006)],hx('#dfe8ff'),9,1.,n=14)
    if t==1: s.torna('hd',c+V(0,R[0].mean()-.004,0),(0,1,0),[(.026,0),(.018,.01),(.009,.022),(.011,.034),(.005,.045),(0,.05)],ALT,9,n=16)
    return s
def zirh(z,t):
    s=Parca(); kd=z.ad[1]=='f'; gv=lambda P,W:(W[:,[IX[k] for k in('hips','sp1','sp2','sp3','nk')]].sum(1)>.62)&(np.abs(P[:,0])<.24)
    P,_=bulut(z,gv); y0,y1=1.03,1.50; ny,nth=44,88; cz=lambda y:V(0,y,-.045); T,C0,R=izgara(P,1,cz,y0,y1,ny,nth,.016,97); TH=np.arange(nth)/nth*TAU; S=np.where(TH>pi,TH-TAU,TH); Y,SS=np.meshgrid(T,S,indexing='ij'); ab=np.abs(SS); u=(Y-y0)/(y1-y0); R=gf(R,(2.,2.),mode=('nearest','wrap')); hi=np.maximum(np.maximum(R,np.roll(R,3,1)),np.roll(R,-3,1)); R=R*.4+hi*.6; on=SSS(1.25,.35,ab)
    off=[.010,.016,.016,.018][t]; X=R*np.sin(SS); Rl=np.zeros_like(R)
    if t==0: Rl+=.002*np.sin(Y*140)*0
    if t==1: Rl+=.014*np.exp(-(X/.05)**2)*on*SSS(.05,.5,u)+.005*SSS(.012,.0,np.abs(u-.28-.05*np.cos(SS)))
    if t==2: 
        sx=np.round(X/.045+.5*(np.floor(Y/.034)%2)); f=(Y/.034)%1; Rl+=.007*(1-f)*1.
    if t==3: Rl+=.010*np.exp(-((np.abs(X)-.075)/.05)**2)*np.exp(-((u-.68)/.17)**2)*on+.012*np.exp(-(X/.02)**2)*on*SSS(.9,.5,u)*.6+.004*SSS(.013,.004,np.abs(np.abs(X)-.10-.06*np.sin(u*5)))*(ab<1.3)
    yaka=1.462-.035*on+.012*SSS(1.9,3.,ab); kol_=(Y>1.30-.0)&(np.abs(np.sin(SS))>.80-.28*SSS(1.36,1.47,Y)); mask=(Y<yaka)&~kol_; d=edt(mask.astype(float)); ke=(d<=1.6)&mask|(u<.035); R2=R+off+Rl+.004*ke
    G=np.stack([np.sin(SS)*R2,Y,np.cos(SS)*R2-.045],-1); W=agirlik(z,G.reshape(-1,3),gv).reshape(ny,nth,-1); s.yon=lambda m:(m-V(0,0,-.045))*V(1,0,1)
    ana=[DERI,CEL,hx('#8c8c8c'),ALT*.92][t]; ken=[KDERI,ALT*.95,ALT,CEL][t]; C=np.where(ke[...,None],ken,ana); M=np.where(ke,[10,9,9,9][t],[10,9,1,9][t]); E=np.zeros_like(R)
    if t==0: st=(np.abs(np.abs(X)-.085)<.013); C=np.where(st[...,None],KDERI*.8,C); G=G+np.stack([np.sin(SS),0*SS,np.cos(SS)],-1)*(.005*st)[...,None]
    if t==2: E=np.where(~ke,BOY,0); C=np.where((~ke)[...,None],hx('#8c8c8c')*(.65+.6*((Y/.034)%1))[...,None],C)
    if t==3: pass
    mk=mask[:-1]; mk=(mk&mask[1:]&np.roll(mask,-1,1)[:-1]&np.roll(mask,-1,1)[1:]); s.yuzey(G,mk,W,C,M,E,kap=1,kal=.007)
    rad=lambda y,th: float(np.interp((th%TAU)/TAU*nth,np.arange(nth+1),np.r_[R2[np.clip(int(round((y-y0)/(y1-y0)*(ny-1))),0,ny-1)],R2[np.clip(int(round((y-y0)/(y1-y0)*(ny-1))),0,ny-1),0]])); yz=lambda y,th,o=0:V(sin(th)*(rad(y,th)+o),y,cos(th)*(rad(y,th)+o)-.045)
    # kemer
    q=np.array([yz(1.045,a,.004) for a in np.linspace(0,TAU,49)]); q[:,1]=1.035; kw=agirlik(z,q,gv); 
    GK=np.stack([q+V(0,h,0)+nrm(V(1,0,1))*0+(q-V(0,1.035,-.045))*V(1,0,1)*o for h,o in((-.028,.0),(-.022,.05),(.022,.05),(.028,.0))]); s.yuzey(GK,None,np.repeat(kw[None],4,0),KDERI if t<3 else KCEL*.6,10 if t<3 else 9,kal=.004); m=yz(1.045,0,.016); m[1]=1.035
    s.torna('hips',m,(0,0,1),[(.036,-.006),(.036,.004),(.026,.010),(.024,.006),(.010,.012),(0,.016)],[CEL*.8,ALT,ALT,CEL][t],9,n=20)
    # etek plakaları
    if t>=1:
        ps,_=bulut(z,lambda P,W:(P[:,1]>.70)&(P[:,1]<1.08)&(W[:,[IX[k] for k in('haL','haR','faL','faR')]].sum(1)<.1)&(np.abs(P[:,0])<.32)); ye=[0,.86,.80,.80][t]; n2=22; T2,_,Rk=izgara(ps,1,cz,1.03,ye,n2,nth,.018,97); Rk=gf(Rk,(3,3),mode=('nearest','wrap')); Rk=np.maximum.accumulate(Rk,0); Y2,S2=np.meshgrid(T2,S,indexing='ij'); v=(1.03-Y2)/(1.03-ye); say=3+(t>1); lam=(v*say)%1; lam[-1]=1
        Rk=Rk+.014+.012*v+.007*lam; dil=[None,.5,.42,.40][t]; bol=np.abs(((S2+ (0 if t!=2 else .0))/dil+.5)%1-.5)>.46-.0*v; G=np.stack([np.sin(S2)*Rk,Y2-.010*np.cos(S2*6)*v*(t>1),np.cos(S2)*Rk-.045],-1); on_=np.abs(S2)<.30-.05*v; mk=~(on_&(v>.12)); ke2=(lam>.80)&(v>.05); C=np.where(ke2[...,None],[0,ALT,ALT,CEL][t],[0,CEL,hx('#6b6b6b'),ALT*.92][t]); W=agirlik(z,G.reshape(-1,3),lambda P,W:(P[:,1]<1.15)&(P[:,1]>.5)&(np.abs(P[:,0])<.4)).reshape(n2,nth,-1); ha=[IX['th'+q] for q in SD]; W[...,IX['hips']]+=(1.1-v)*.8; W/=W.sum(-1,keepdims=True); mm=mk[:-1]&mk[1:]&np.roll(mk,-1,1)[:-1]&np.roll(mk,-1,1)[1:]; s.yuzey(G,mm,W,C,np.where(ke2,9,1 if t==2 else 9),np.where((~ke2)&(t==2),BOY,0.),kap=1,kal=.005)
        # ön kumaş
        Z=yeniZ(); GG=np.zeros((9,5,3)); 
        for i in range(9):
            a=i/8; 
            for j in range(5): x=(j/4-.5)*2; GG[i,j]=V(x*(.055+.022*a),1.02-(.40+.05*t)*a+.03*abs(x)*(a>.95),float(yz(1.05,0)[2])+.004+.03*sin(a*2.2)+.006*sin(x*5+a*3))
        Z.sheet(GG,[[[('hips',1.02-a),('thL',a*.4+.001),('thR',a*.4+.001)]]*5 for a in np.linspace(0,1,9)],11,lambda a,b_:hx('#a8a8a8') if not(b_<.13 or b_>.87 or a>.93) else ALT,lambda a,b_:BOY if not(b_<.13 or b_>.87 or a>.93) else 0); s.askla(Z)
    # omuzluk
    for g,sd in((1,'L'),(-1,'R')):
        ua=IX['ua'+sd]; Pa,_=bulut(z,lambda P,W:(W[:,[ua,IX['sp3']]].sum(1)>.7)&(P[:,0]*g>.10)&(P[:,0]*g<.40)&(P[:,1]>1.28)); ca=lambda x:V(x,1.425,-.062); x0,x1=(.150,.31) if t==0 else (.135,.345) if t<2 else (.125,.36); na,nb=20,30; Ta,_,Ra=izgara(Pa,0,ca,g*x0,g*x1,na,40,.02,90); Ra=gf(Ra,(3,2),mode=('nearest','wrap')); rm=np.clip(np.median(Ra,1),.05,.085); w=np.linspace(0,1,na); la=(w*3)%1; la[-1]=1; th=np.linspace(-1.75,1.75,nb); A2,B2=np.meshgrid(w,th,indexing='ij'); r=rm[:,None]+[.014,.020,.024,.026][t]+(.006*la[:,None] if t else 0)+[.004,.010,.024,.026][t]*np.sin(A2*pi*.8)*np.cos(B2*.7); 
        if t>=2: r=r+.012*np.exp(-(B2/.16)**2)*A2
        bas=.045*SSS(.35,0,A2)*np.cos(B2*.8) ; X3=g*(x0+(x1-x0)*A2-(.02*np.cos(B2) if 0 else 0)); G=np.stack([X3,1.425+np.cos(B2)*(r-bas*.4),-.062+np.sin(B2)*r*1.08],-1); ke=(A2>.94)|(np.abs(B2)>1.62)|((la[:,None]>.85)&(t>0)); ana2=[DERI,CEL,KCEL*.9,ALT*.92][t]; ken2=[KDERI,ALT*.95,ALT,CEL][t]; W=np.zeros(G.shape[:2]+(len(KM),)); W[...,ua]=.35+.65*SSS(0,.45,A2); W[...,IX['sp3']]=1-W[...,ua]; s.yon=lambda m,g=g:(m-V(g*.2,1.40,-.062)); s.yuzey(G,None,W,np.where(ke[...,None],ken2,ana2),10 if t==0 else 9,kal=.006)
        if t==3: q=V(g*.30,1.425+r[-6].max()+.0,-.062); s.boru('ua'+sd,[q,q+V(g*.03,.05,0),q+V(g*.035,.10,-.01)],[.018,.012,.002],ALT,9,n=10)
        if t==2: s.torna('ua'+sd,V(g*.27,1.425+r[14].max()+.002,-.062),(g*.25,1,0),[(.022,0),(.016,.008),(0,.012)],ALT,9,n=14)
        # kolluk
        if t>=1 or 1:
            fa=IX['fa'+sd]; Pb,_=bulut(z,lambda P,W:(W[:,fa]>.4)&(P[:,0]*g>.45)&(P[:,0]*g<.76)); cb=lambda x:V(x,1.437,-.068); a0,a1=(.565,.715) if t else (.60,.715); nx=14; _,_,Rb=izgara(Pb,0,cb,g*a0,g*a1,nx,32,.014,96); Rb=gf(np.clip(Rb,.025,.07),(1.5,2),mode=('nearest','wrap')); hi=np.maximum(np.roll(Rb,2,1),np.roll(Rb,-2,1)); Rb=np.maximum(Rb,hi)+.008; w=np.linspace(0,1,nx); ke=((w<.09)|(w>.91))[:,None]|((np.abs(w-.5)<.06)[:,None]&(t in(0,1))); th=np.arange(32)/32*TAU; A2,B2=np.meshgrid(np.linspace(a0,a1,nx),th,indexing='ij'); Rb=Rb+.004*ke+(.014*SSS(.45,0,np.linspace(0,1,nx))[:,None] if t>=2 else 0); G=np.stack([g*A2,1.437+np.sin(B2)*Rb,-.068+np.cos(B2)*Rb],-1); W=np.zeros(G.shape[:2]+(len(KM),)); W[...,fa]=1; s.yon=lambda m,g=g:(m-V(0,1.437,-.068))*V(0,1,1); s.yuzey(G,None,W,np.where(ke[...,None],[KDERI,ALT*.95,ALT,CEL][t],[DERI,CEL,KCEL*.9,ALT*.92][t]),10 if t==0 else 9,kap=1,kal=.004)
    # yakalık
    if t>=1:
        Pn,_=bulut(z,lambda P,W:(W[:,IX['nk']]+W[:,IX['sp3']]>.6)&(np.abs(P[:,0])<.13)&(P[:,1]>1.42)); cn=lambda y:V(0,y,-.05); n3=8; _,_,Rn=izgara(Pn,1,cn,1.475,1.535,n3,40,.012,80); Rn=np.minimum(gf(Rn,(2,3),mode=('nearest','wrap')),.115)+.014; th=np.arange(40)/40*TAU; Y3,B3=np.meshgrid(np.linspace(1.468,1.528,n3),th,indexing='ij'); Rn=Rn+.02*np.linspace(1,0,n3)[:,None]**2; Y3=Y3-.022*np.cos(B3)*1.; ke=np.zeros((n3,40),bool); ke[-2:]=1; ke[0]=1; G=np.stack([np.sin(B3)*Rn,Y3,np.cos(B3)*Rn-.05],-1); W=np.zeros(G.shape[:2]+(len(KM),)); W[...,IX['sp3']]=1; s.yon=lambda m:(m-V(0,0,-.05))*V(1,0,1); s.yuzey(G,None,W,np.where(ke[...,None],[0,ALT,ALT,CEL][t],[0,CEL,KCEL*.9,ALT*.92][t]),9,kap=1,kal=.004)
    # pelerin (Efsanevi ve Kadim)
    if t>=2:
        Z=yeniZ(); a_,b_=15,13; G=np.zeros((a_,b_,3)); W=[]; bz=-.045-rad(1.40,pi)-.012
        for i in range(a_):
            u=i/(a_-1); row=[]
            for j in range(b_):
                x=(j/(b_-1)-.5)*2; w=.175+.17*u; kiv=.02*np.cos(x*13)*SSS(0,.5,u); G[i,j]=V(x*w,1.47-(1.12+.08*(t==3))*u-.02*abs(x)*(1-u)+.02*np.cos(x*13)*(u>.99),bz-.10*u*(1-.25*u)+.075*x*x*(1-u*.6)-kiv); row.append([('sp3',max(0,1-u*2.5)+1e-3),('p1',max(0,1-abs(u-.45)*2.2)+1e-3),('p2',max(0,(u-.4)*1.7)+1e-3)])
            W.append(row)
        ks=lambda a,b2:(b2<.05)|(b2>.95)|(a>.94); Z.sheet(G,W,11,lambda a,b2:ALT*.9 if ks(a,b2) else hx('#9a9a9a')*(1-.2*a),lambda a,b2:0 if ks(a,b2) else BOY); s.askla(Z)
        for g in(-1,1): s.torna('sp3',yz(1.44,g*.62,.012)*V(1,1,1),(g*.4,.2,1),[(.026,-.004),(.026,.006),(.016,.012),(0,.015)],ALT,9,n=18)
    return s
def cizme(z,t):
    s=Parca(); p=z.p['rehmanpolanski_viking_boots']; P=p['P'].copy(); P[:,1]-=z.y0*np.clip((.25-P[:,1])/.2,0,1); T=p['T'].copy(); T[:,1]=1-T[:,1]; N=duz(z,P,p['I']); s.ekle('p',P,N,uv(z,'rehmanpolanski_viking_boots',T),p['I'],kemik3(p['W']),C=np.array([[1.,1.,1.],[.75,.75,.75],[1.7,1.95,2.3],[2.6,1.9,.85]][t]),M=13 if t<2 else 16)
    ust=P[:,1].max()
    for g,sd in((1,'L'),(-1,'R')):
        sh=IX['sh'+sd]; q=(P[:,0]*g>0); Ps=np.concatenate([P[q],P[p['I']][q[p['I']].all(1)].mean(1)]); cx=np.median(Ps[(Ps[:,1]>.2)&(Ps[:,1]<.4)][:,0]); cz_=np.median(Ps[(Ps[:,1]>.2)&(Ps[:,1]<.4)][:,2]); c=lambda y:V(cx,y,cz_); y0,y1=(.30,ust+.0) if t==0 else (.15,ust+.03); n1,n2=20,36; T1,_,R=izgara(Ps,1,c,max(y0,.14),min(y1,ust),n1,n2,.014,97); R=gf(np.clip(R,.03,.10),(1.5,2),mode=('nearest','wrap')); R=np.maximum(R,np.maximum(np.roll(R,2,1),np.roll(R,-2,1)))+[.006,.007,.010,.012][t]; th=np.arange(n2)/n2*TAU; S=np.where(th>pi,th-TAU,th); Y,B=np.meshgrid(np.linspace(y0,y1,n1),S,indexing='ij'); v=(Y-y0)/(y1-y0); X=np.sin(B)*R
        if t>=2: R=R+.012*np.exp(-(X/.012)**2)*(np.cos(B)>0)
        Y=Y+(.045*np.exp(-(B/.55)**2)*SSS(.6,1,v) if t>=2 else 0); mk=np.ones_like(R,bool) if t<2 else np.abs(B)<2.2
        if t==0: C,M=np.where((np.abs((v*3)%1-.5)<.1)[...,None],KDERI,DERI*1.1),10
        elif t==1: ke=(np.abs((v*3.2)%1-.5)<.13); C,M=np.where(ke[...,None],KDERI*.9,DERI*1.25),10; R=R+.004*ke
        else: ke=(edt(np.pad(mk,((1,1),(0,0))))[1:-1]<=1.3); C,M=np.where(ke[...,None],[0,0,ALT,CEL][t],[0,0,CEL,ALT*.92][t]),9; R=R+.003*ke
        G=np.stack([cx+np.sin(B)*R,Y,cz_+np.cos(B)*R],-1); W=np.zeros(G.shape[:2]+(len(KM),)); W[...,sh]=1; s.yon=lambda m,cx=cx:(m-V(cx,0,cz_))*V(1,0,1); mm=mk[:-1]&mk[1:]&np.roll(mk,-1,1)[:-1]&np.roll(mk,-1,1)[1:]; s.yuzey(G,mm,W,C,M,kap=1,kal=.005)
        if t==1: [s.torna('sh'+sd,V(cx+g*(R[int(k*n1/3.2)].max()*.0+float(R[int(k*n1/3.2),n2//4 if g>0 else 3*n2//4])),y0+(y1-y0)*(k)/3.2+.0,cz_),(g,0,0),[(.015,0),(.015,.006),(.009,.009),(.008,.005),(0,.005)],ALT,9,n=12) for k in(.5,1.5,2.5)]
        if 0:
            Pf=Ps[Ps[:,1]<.16]
            for k in range(4):
                zz=cz_+.03+.032*k; l=Pf[np.abs(Pf[:,2]-zz)<.018]; 
                if len(l)<4: continue
                h=l[:,1].max(); xm=(l[:,0].max()+l[:,0].min())/2; w=(l[:,0].max()-l[:,0].min())/2+.004; a=np.linspace(-1.5,1.5,13); G=np.stack([np.stack([xm+np.sin(a)*w,np.maximum(.012,h+.006+.003*o-(1-np.cos(a))*h*.72),np.full(13,zz+dz)],-1) for dz,o in((-.022,0),(.0,1),(.020,1.6))]); W=np.zeros((3,13,len(KM))); W[...,IX['ft'+sd]]=1; s.yon=lambda m,xm=xm:m-V(xm,-.02,m[:,2].mean()); s.yuzey(G,None,W,np.where((np.arange(3)==2)[:,None,None],[0,0,ALT,CEL][t],[0,0,CEL,ALT*.92][t]),9,kal=.004)
        if t==3: # rüzgâr kanatları
            for k in range(4): b=V(cx+g*.06,.26+.035*k,cz_-.02); s.boru('sh'+sd,[b,b+V(g*.03,.03,-.05),b+V(g*.045,.07+.01*k,-.10-.012*k)],[.012,.014,.002],hx('#f2ead2'),9,n=8,kes=lambda a:(cos(a),sin(a)*.3))
    s.herotu=1; return s
def tilsim(z,t):
    s=Parca(); gv=lambda P,W:(W[:,[IX[k] for k in('sp1','sp2','sp3','nk')]].sum(1)>.6)&(np.abs(P[:,0])<.2); P,_=bulut(z,gv); cz=lambda y:V(0,y,-.045); T,_,R=izgara(P,1,cz,1.2,1.5,24,60,.016,97); of=.030; q=[]
    for a in np.linspace(-1,1,41): y=1.47-.17*(1-a*a)**.8; th=a*1.05; r=R[np.clip(int((y-1.2)/.3*23),0,23),int((th%TAU)/TAU*60)%60]+of-.006*a*a; q.append(V(sin(th)*r,y,cos(th)*r-.045))
    q=np.array(q); 
    for i in range(0,40): d=nrm(q[i+1]-q[i]); s.boru('sp3',[q[i],q[i+1]],.0042 if i%2 else .0030,[hx('#6a4a2e'),KALT,CEL,ALT][t],10 if t==0 else 9,n=6)
    m=q[20]+V(0,-.03,.006); s.torna('sp3',m,(0,0,1),[(.030,-.004),(.031,.003),(.026,.008),(.022,.005),(0,.005)],[hx('#6a4a2e'),KALT,CEL,ALT][t],9 if t else 6,n=24); s.torna('sp3',m+V(0,0,.004),(0,0,1),[(.020,0),(.017,.008),(.009,.014),(0,.016)],hx(['#2f8f63','#3fae72','#5fe0c8','#ffe08a'][t]),9 if t<2 else 9,1. if t>=2 else .0,n=18)
    if t>=1: [s.boru('sp3',[m+V(cos(a)*.03,sin(a)*.03,0),m+V(cos(a)*.044,sin(a)*.044,0)],[.005,.001],[0,KALT,CEL,ALT][t],9,n=6) for a in np.arange(8)/8*TAU]
    return s
H=V(-.826,1.405,-.055)
def kilic(t):
    s=Parca(); L,w,kol=[(.74,.024,.10),(.82,.027,.115),(.92,.034,.13),(.98,.037,.14)][t]; n=22; o=H+V(0,0,.105); v=[];C=[]
    for i in range(n+1):
        u=i/n; ww=w*(1-.32*u)*(1 if u<.86 else max(.02,((1-u)/.14)**.75))*(1+(.10*np.cos(u*30)*(t==3))); th=.0058*(1-.45*u); fu=.55 if u<.72 else .55+.45*(u-.72)/.28; z0=L*u
        for x,y in((-1,0),(-.55,.75),(-.22,.9*fu+.1),(0,fu*.8),(.22,.9*fu+.1),(.55,.75),(1,0),(.55,-.75),(.22,-.9*fu-.1),(0,-fu*.8),(-.22,-.9*fu-.1),(-.55,-.75)): v.append(o+V(y*th,x*ww,z0)); C.append([CEL*1.12,CEL*1.18,hx('#4a5164'),hx('#e6c67e')][t]*(1.25 if abs(x)>.9 else 1))
    f=[]
    for i in range(n):
        for j in range(12): a,c=i*12+j,i*12+(j+1)%12; f+=[[a,c,c+12],[a,c+12,a+12]]
    v=np.array(v); f=np.array(f); fn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); 
    if (fn*(v[f].mean(1)-o)*V(1,1,0)).sum()<0: f=f[:,::-1]; fn=-fn
    fn/=np.linalg.norm(fn,axis=1,keepdims=True)+1e-12; s.sert('haR',v[f].reshape(-1,3),np.arange(len(f)*3).reshape(-1,3),np.repeat(fn,3,0),np.array(C)[f].reshape(-1,3),9)
    gc=[KCEL,ALT,KCEL*.7,ALT][t]; eg=[0,.012,.05,.045][t]; s.boru('haR',[o+V(0,a*kol,eg*a*a-.004) for a in np.linspace(-1,1,17)],[.0085*(1+.55*abs(a)**3) for a in np.linspace(-1,1,17)],gc,9,n=10); s.kutu3('haR',o+V(0,0,-.002),(.014,.022,.013),C=gc); [s.torna('haR',o+V(0,g*kol,eg),(0,g,.2),[(.010,-.004),(.012,.004),(.007,.011),(0,.013)],gc,9,n=12) for g in(-1,1)]
    zz=np.linspace(-.095,.10,27); s.boru('haR',[H+V(0,0,a) for a in zz],[.0145+.0022*(k%2)-.002*abs(a)*6 for k,a in enumerate(zz)],KDERI*1.4,10,n=12); pm=H+V(0,0,-.112); s.torna('haR',pm,(0,0,-1),[(.012,-.012),(.022,-.004),(.026,.006),(.021,.018),(.009,.024),(0,.026)],gc,9,n=18)
    if t>=1: # rünler
        for k in range(5+t*2):
            zc=o+V(0,0,.10+.065*k); 
            for g in(-1,1): 
                x=g*.0056*(1-.45*(.1+.065*k)/L); [s.kutu3('haR',zc+V(x,dy,dz),(.0008,a_,b_),R=rx(r_),C=hx('#eaf4ff'),M=11,E=1.) for dy,dz,a_,b_,r_ in[((0,0,.0016,.017,0),(.004,.006,.0014,.009,.8*(-1)**k),(-.004,-.004,.0014,.007,-.7*(-1)**k)) ][0]]
    if t>=2: s.torna('haR',o+V(.016,0,-.002),(1,0,0),[(.010,0),(.007,.006),(0,.009)],hx('#ffffff'),9,1.,n=12); s.torna('haR',o+V(-.016,0,-.002),(-1,0,0),[(.010,0),(.007,.006),(0,.009)],hx('#ffffff'),9,1.,n=12)
    if t==2: [s.boru('haR',[o+V(0,g*.02,.01),o+V(0,g*(.05+.02*k),.03-.016*k),o+V(0,g*(.10+.012*k),.05-.03*k)],[.007,.006,.001],KCEL*.6,9,n=8,kes=lambda a:(cos(a)*.6,sin(a))) for g in(-1,1) for k in range(3)]
    return s
def balta(t):
    s=Parca(); 
    if t==0: return ph(s,'wooden_axe',.62*1.15,'b')
    L0,L1=-.30,[0,.52,.66,.70][t]; zz=np.linspace(L0,L1,30); s.boru('haR',[H+V(0,.006*sin(a*6),a) for a in zz],[.0155+.002*(abs(a-L0)<.04)+.0012*sin(a*40) for a in zz],hx('#6a4527'),6,n=12); s.boru('haR',[H+V(0,0,a) for a in np.linspace(-.08,.09,19)],[.0185+.0016*(k%2) for k in range(19)],KDERI*1.2,10,n=12); [s.torna('haR',H+V(0,0,a),(0,0,g),[(.018,-.012),(.022,-.006),(.022,.008),(.012,.018),(0,.020)],[0,KCEL,ALT,ALT][t],9,n=14) for a,g in((L0,-1),(L1,1))]
    hz=L1-.085; yn=(1,) if t==1 else (1,-1); C1=[0,CEL,KCEL*.75,ALT][t]; bo=[0,.17,.19,.21][t]; 
    for g in yn:
        a_,b_=16,17
        for yz in(1,-1):
            G=np.zeros((a_,b_,3)); C=np.zeros((a_,b_,3)); 
            for i in range(a_):
                u=i/(a_-1)
                for j in range(b_):
                    v=(j/(b_-1)-.5)*2; h0=.032; h1=.125 if v>0 else (.19 if t==1 else .135); hh=h0+(h1-h0)*u**1.9; th=.0165*(1-u)**.75+.0012; th*=1-.35*abs(v)**3; bs=0; 
                    if t>=2: bs=.0025*(abs(u-.55)<.05)
                    G[i,j]=H+V(yz*(th+bs),g*(.008+bo*(u-.10*u*v*v*u)),hz+v*hh); C[i,j]=C1*(1.35 if u>.86 else 1.) if not(t>=2 and abs(u-.55)<.05) else ALT if t==2 else CEL
            W=np.zeros((a_,b_,len(KM))); W[...,IX['haR']]=1; s.yon=lambda m,yz=yz:np.tile(V(yz,0,0),(len(m),1)); s.yuzey(G,None,W,C,9,kal=.0004)
        if t>=2: 
            for k in range(4):
                for yz in(1,-1): s.kutu3('haR',H+V(yz*.0125,g*(.05+.022*k),hz+.02*(-1)**k),(.0012,.003,.017),R=rx(.5*(-1)**k),C=hx('#eaf4ff'),M=11,E=1.)
    s.kutu3('haR',H+V(0,0,hz),(.024,.026,.045),C=C1*.9); 
    if t==1: s.kutu3('haR',H+V(0,-.045,hz),(.013,.025,.018),C=C1*.85)
    if t>=2: s.boru('haR',[H+V(0,0,L1),H+V(0,0,L1+.05),H+V(0,0,L1+.13)],[.014,.013,.001],C1,9,n=8)
    return s
def yay(t):
    s=Parca(); Z=yeniZ(); A.silah(Z,0,'arc'); Z.R=Z.R[2:]; s.askla(Z); R0=[.70,.70,.76,.80][t]; col=[hx('#7a4f2c'),hx('#4a3626'),hx('#c9a058'),ALT][t]; u=np.linspace(-1,1,41); rc=[0,.06,.09,.11][t]; tip=V(0,.70,-.155)
    y=np.sin(u*1.35)/np.sin(1.35)*.70; zz=-.155*(np.abs(u)**1.7)-(0 if t==0 else 0)+[.0,.05,.07,.08][t]*np.sin(np.abs(u)*pi)*1.; q=np.stack([0*u,y,zz],1); r=(.0165-.0095*np.abs(u)**1.2); Cc=np.array([col*(1.3 if (t>=1 and .44<abs(a)<.52) or abs(a)>.93 else 1.) if not(t>=1 and abs(a)>.93) else hx('#e6d9b8') for a in u]); s.boru('yay',q,r,Cc,6 if t<3 else 9,n=12,kes=lambda a:(cos(a)*.72,sin(a)*1.15))
    s.boru('yay',q[17:24],.0195,KDERI*1.3,10,n=12)
    if t>=1:
        for g in(-1,1): b=V(0,g*.70,-.155); s.boru('yay',[b,b+V(0,g*.035,.035),b+V(0,g*.03,.075)],[.009,.007,.002],hx('#e6d9b8') if t==1 else ALT,10 if t==1 else 9,n=8)
    if t>=2:
        for g in(-1,1): [s.boru('yay',[V(0,g*.10,.01),V(0,g*(.13+.03*k),.05+.012*k),V(0,g*(.20+.035*k),.075+.004*k)],[.008,.007,.001],ALT,9,n=8,kes=lambda a:(cos(a)*.45,sin(a))) for k in range(3)]; s.torna('yay',V(.012,g*.14,.028),(1,0,0),[(.010,0),(.007,.006),(0,.009)],hx('#ffffff'),9,1.,n=12); s.torna('yay',V(-.012,g*.14,.028),(-1,0,0),[(.010,0),(.007,.006),(0,.009)],hx('#ffffff'),9,1.,n=12)
    return s
def ph(s,n,boy,k): # Poly Haven modeli (CC0)
    D='/home/claude/dis/kahr/r/renethack/client/godot/art/cc0/polyhaven/models/'+n+'/'; J=json.load(open(D+n+'.gltf')); B=open(D+J['buffers'][0]['uri'],'rb').read(); CT={5126:'f4',5123:'u2',5125:'u4'}; NC=dict(SCALAR=1,VEC2=2,VEC3=3); ac_=lambda i:(lambda a,v:np.frombuffer(B,CT[a['componentType']],a['count']*NC[a['type']],v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,NC[a['type']]))(J['accessors'][i],J['bufferViews'][J['accessors'][i]['bufferView']]); ms=J['materials']; m=len(ms); pg=np.zeros((512,512*m,3)); 
    for i,q in enumerate(ms): im=J['images'][J['textures'][q['pbrMetallicRoughness']['baseColorTexture']['index']]['source']]['uri']; pg[:,512*i:512*i+512]=np.asarray(Image.open(D+im).convert('RGB').resize((512,512),Image.LANCZOS))/255.
    Image.fromarray((pg*255).astype('u1')).save(CKT+f'gx{n[:4]}.webp',quality=82,method=6); s.tx=f'gx{n[:4]}'; import fast_simplification as fs; V0=[]
    for nd in J['nodes']:
        for p in J['meshes'][nd['mesh']]['primitives']: a=p['attributes']; V0.append((ac_(a['POSITION']).astype(float)+np.array(nd.get('translation',(0,0,0))),ac_(a['NORMAL']).astype(float),ac_(a['TEXCOORD_0']).astype(float),ac_(p['indices']).reshape(-1,3).astype(int),p['material']))
    lo=np.min([v[0].min(0) for v in V0],0); hi=np.max([v[0].max(0) for v in V0],0)
    for P,N,T,I,mi in V0:
        T=T%1. if (T.max()>1.001 or T.min()<-.001) else T; T=np.stack([(mi+np.clip(T[:,0],.002,.998))/m,T[:,1]],1); sc=boy/(hi-lo)[1]
        if k=='b': y=P[:,1]; P=np.stack([P[:,0],P[:,2],y],1)*sc; P=P+H+V(0,0,-.03); N=np.stack([N[:,0],N[:,2],N[:,1]],1); I=I[:,::-1]; b='haR'
        else: P=(P-(lo+hi)/2)*sc; P[:,2]+=.03; b='kal'
        W=np.zeros((len(P),len(KM))); W[:,IX[b]]=1; s.ekle('p',P,N,T,I,kemik3(W),M=16 if (mi or k=='b') else 13)
    return s
def kalkan(t):
    s=Parca()
    if t==2: return ph(s,'kite_shield',.95,'s')
    R=[.34,.37,0,.40][t]; n,m=64,15; rr=np.linspace(.0,1,m); th=np.arange(n)/n*TAU; A2,B2=np.meshgrid(rr,th,indexing='ij'); X=np.sin(B2)*A2*R; Y=np.cos(B2)*A2*R; Zz=.055*(1-A2**2)
    if t<2: tah=(X/.075)%1; ar=np.minimum(tah,1-tah)<.045; tn=hash_=np.modf(np.abs(np.sin(np.floor(X/.075)*12.9)*437.5))[0]; C=hx('#8a6238')*(.75+.45*tn)[...,None]; C=np.where(ar[...,None],hx('#1d140d'),C); Zz=Zz-.003*ar; M=np.full(A2.shape,6.); E=np.zeros(A2.shape)
    if t==1: q=((np.floor(B2/(TAU/8))%2)==0); E=np.where(q&~ar,BOY,0); C=np.where((q&~ar)[...,None],hx('#8a8a8a')*(.75+.4*tn)[...,None],C)
    if t==3: q=np.cos(B2*8)*.06+.62; C=np.where((A2<q)[...,None],hx('#8f8f8f'),ALT); E=np.where(A2<q,BOY,0); M=np.where(A2<q,11,9).astype(float); Zz=Zz+.006*(A2>q)
    if t<2: # tahta tahta: her kalas ayrı, pahlı kenar, damar tonu
        rg=np.random.default_rng(5+t); s.yon=lambda q_:np.tile(V(0,0,1),(len(q_),1)); g_=.0745
        for kk in range(-5,6):
            x0,x1=kk*g_-g_/2+.0014,kk*g_+g_/2-.0014; x0,x1=max(x0,-R*.997),min(x1,R*.997)
            if x1-x0<.012: continue
            u=np.linspace(0,1,10); xs=x0+(x1-x0)*u; vv=np.linspace(-1,1,34); UU,VV=np.meshgrid(u,vv); XX=x0+(x1-x0)*UU; YY=VV*np.sqrt(np.maximum(R*R-XX*XX,1e-6)); r2=np.minimum((XX*XX+YY*YY)/R/R,1); da=np.sin(XX*310+np.sin(YY*9+kk)*1.6+kk*2.1)*.5+np.sin(XX*760+YY*7+kk)*.3; ZZ=.055*(1-r2)-.0045*np.abs(2*UU-1)**7+.0012*da+(rg.random()-.5)*.004+(UU-.5)*(rg.random()-.5)*.006
            tn=.78+.34*rg.random(); C1=hx('#8a6238')*(tn*(1+.13*da)*(1-.55*np.abs(2*UU-1)**9)*(1-.28*np.clip((r2-.75)/.25,0,1)))[...,None]; E1=np.zeros(XX.shape)
            if t==1: an=(np.arctan2(XX,YY)%TAU)/(TAU/8); q=(np.floor(an)%2)==0; E1=np.where(q,BOY,0); C1=np.where(q[...,None],hx('#8a8a8a')*((.80+.3*tn-.2)*(1+.10*da)*(1-.55*np.abs(2*UU-1)**9))[...,None],C1)
            W1=np.zeros(XX.shape+(len(KM),)); W1[...,IX['kal']]=1; s.yuzey(np.stack([XX,YY,ZZ],-1),None,W1,C1,6.,E1,kal=.012)
    else: G=np.stack([X,Y,Zz],-1); W=np.zeros(G.shape[:2]+(len(KM),)); W[...,IX['kal']]=1; s.yon=lambda q_:np.tile(V(0,0,1),(len(q_),1)); s.yuzey(G,None,W,C,M,E,kap=1,kal=.012)
    mt=[KCEL,CEL,0,ALT][t]
    s.boru('kal',[V(sin(a)*R,cos(a)*R,-.004) for a in np.linspace(0,TAU,65)],.0125 if t else .010,mt if t else KDERI*1.2,9 if t else 10,n=8,uc=0); s.torna('kal',V(0,0,.045),(0,0,1),[(.105,.0),(.103,.008),(.078,.010),(.072,.030),(.052,.052),(.026,.064),(0,.068)],mt,9,n=32); [s.torna('kal',V(sin(a)*.091,cos(a)*.091,.053),(0,0,1),[(.007,0),(.005,.005),(0,.007)],[CEL,ALT,0,CEL][t],9,n=8) for a in np.arange(8)/8*TAU]
    if t==1: [s.boru('kal',[V(sin(a)*r*R,cos(a)*r*R,.055*(1-r*r)+.004) for r in np.linspace(.27,1,9)],.011,KCEL,9,n=8,kes=lambda q_:(cos(q_),sin(q_)*.4)) for a in np.arange(4)/4*TAU+.0]; [s.torna('kal',V(sin(a)*R*.985,cos(a)*R*.985,.006),(0,0,1),[(.009,0),(.006,.006),(0,.008)],ALT,9,n=8) for a in np.arange(16)/16*TAU]
    if t==3: s.torna('kal',V(0,0,.108),(0,0,1),[(.034,0),(.028,.010),(.014,.020),(0,.023)],hx('#ffffff'),9,1.,n=20); [s.boru('kal',[V(sin(a)*r*R,cos(a)*r*R,.055*(1-r*r)+.007) for r in np.linspace(.28,.93,9)],np.linspace(.013,.005,9),CEL,9,n=8) for a in np.arange(8)/8*TAU]
    return s
def kaydet(s,ad): s.yaz(os.environ.get('CIKTI',CKT[:-1])+'/'+ad+'.bin',{'tx':s.tx} if hasattr(s,'tx') else {})
if __name__=='__main__':
    a=sys.argv[1:]
    if a==['kalkan']: [kaydet(kalkan(t),f'gs{t}') for t in(0,1)]; a=['-']
    if not a or 'ortak' in a:
        for t in range(4): kaydet(kilic(t),f'gk{t}'); kaydet(balta(t),f'gb{t}'); kaydet(yay(t),f'gy{t}'); kaydet(kalkan(t),f'gs{t}')
    for ad in [x for x in (a or RNK) if x in RNK]:
        z=Kisi(ad); sayfa(z)
        for t in range(4): kaydet(migfer(z,t),f'gh{ad}{t}'); kaydet(zirh(z,t),f'ga{ad}{t}'); kaydet(cizme(z,t),f'gt{ad}{t}'); kaydet(tilsim(z,t),f'gm{ad}{t}')
