import sys
from cek import *
from math import sin,cos,pi
TAU=2*pi
def sm(x): x=min(1,max(0,x)); return x*x*(3-2*x)
def kf(t,*K): # ((zaman,değer)...) yumuşak geçiş; değer sayı ya da demet
    if t<=K[0][0]: return np.array(K[0][1],float)
    for (a,va),(b,vb) in zip(K,K[1:]):
        if t<=b: u=sm((t-a)/(b-a)); return np.array(va,float)*(1-u)+np.array(vb,float)*u
    return np.array(K[-1][1],float)
def add(P,n,*r): P[n]=np.array(P.get(n,(0,0,0)),float)+np.array(r,float)
O=lambda t,k=1,f=0: sin(TAU*(t*k+f))
def mir(f):
    for s,q in((-1,'L'),(1,'R')): f(s,q)

# ------------------------------------------------ 0 Fafnir: lav ejderi
def fafnir():
    Z=Yontu(None); D='#4d484c'; D2='#6b6163'; BL='#8a5238'; HR='#b9a48c'
    Z.bone('kok',None,(0,2.3,-.5)); Z.bone('gog','kok',(0,2.6,.6))
    nk=[(0,3.0,1.35),(0,3.75,1.85),(0,4.5,2.05),(0,5.15,2.2)]; p='gog'
    for i,h in enumerate(nk): p=Z.bone(f'b{i}',p,h)
    Z.bone('kafa',p,(0,5.55,2.45)); Z.bone('cene','kafa',(0,5.42,2.75))
    tl=[(0,2.15,-1.3),(0,1.75,-2.2),(0,1.25,-3.1),(.1,.8,-4.0),(.35,.6,-4.9),(.75,.7,-5.7)]; p='kok'
    for i,h in enumerate(tl): p=Z.bone(f'k{i}',p,h)
    W={}
    def lim(s,q):
        Z.bone('u'+q,'gog',(s*.8,2.45,.75)); Z.bone('f'+q,'u'+q,(s*1.15,1.35,.55)); Z.bone('a'+q,'f'+q,(s*1.15,.32,1.0))
        Z.bone('U'+q,'kok',(s*.75,2.1,-.8)); Z.bone('F'+q,'U'+q,(s*1.15,1.35,-.2)); Z.bone('H'+q,'F'+q,(s*1.15,.75,-1.05)); Z.bone('A'+q,'H'+q,(s*1.15,.2,-.6))
        w=dict(om=(s*.75,3.35,.45),di=(s*2.0,4.75,-.35),bi=(s*3.0,6.1,.25)); Z.bone('w0'+q,'gog',w['om']); Z.bone('w1'+q,'w0'+q,w['di']); Z.bone('w2'+q,'w1'+q,w['bi'])
        tip=[(s*6.3,6.9,-.5),(s*6.5,4.9,-1.5),(s*5.5,3.2,-2.1),(s*3.9,2.3,-2.2)]
        for j,T in enumerate(tip): m=tuple(np.array(w['bi'])*.55+np.array(T)*.45+V(0,.25-.05*j,0)); Z.bone(f'p{j}'+q,'w2'+q,m)
        W[q]=(w,tip)
    mir(lim)
    # gövde
    Z.ell('kok',(0,2.25,-.6),(.82,.78,1.05),1,D,k=.5); Z.ell('gog',(0,2.55,.45),(.98,1.02,1.05),1,D,k=.55); Z.ell('gog',(0,2.2,.75),(.66,.8,.8),2,BL,k=.3,em=.6); Z.ell('kok',(0,1.85,-.3),(.55,.5,.9),2,BL,k=.3,em=.4)
    r=[.66,.52,.44,.4,.38]; H=nk+[(0,5.55,2.45)]
    for i in range(4): Z.cone(f'b{i}',H[i],H[i+1],r[i],r[i+1],1,D,k=.35); a=np.array(H[i]);b=np.array(H[i+1]); f=V(0,-.12,.2+.03*(3-i)); Z.cone(f'b{i}',a+f,b+f,r[i]*.72,r[i+1]*.7,2,BL,k=.16,em=.55)
    # kafa
    Z.ell('kafa',(0,5.68,2.62),(.42,.36,.5),1,D,k=.2); Z.cone('kafa',(0,5.66,2.9),(0,5.5,3.75),.3,.17,1,D,k=.18); Z.ell('kafa',(0,5.63,3.72),(.17,.12,.14),1,D2,k=.12)
    for s in(-1,1): Z.cone('kafa',(s*.2,5.92,2.62),(s*.17,5.76,3.3),.12,.07,1,D2,k=.08); Z.ell('kafa',(s*.36,5.62,2.6),(.14,.2,.26),1,D,k=.12)
    Z.cone('cene',(0,5.33,2.75),(0,5.2,3.6),.2,.1,1,D,g=1,k=.1)
    for s in(-1,1): Z.cone('cene',(s*.2,5.38,2.7),(s*.08,5.22,3.55),.1,.07,1,D2,g=1,k=.1)
    r=[.62,.5,.4,.31,.23,.15,.07]; T=[(0,2.2,-.9)]+tl+[(1.2,1.05,-6.3)]
    for i in range(7): Z.cone('kok' if i==0 else f'k{i-1}',T[i],T[i+1],r[i],r[min(i+1,6)],1,D,k=.3)
    def leg(s,q):
        Z.cone('u'+q,(s*.78,2.5,.7),(s*1.15,1.4,.55),.5,.27,1,D,k=.25); Z.cone('f'+q,(s*1.15,1.35,.55),(s*1.15,.4,.95),.27,.17,1,D,k=.12); Z.ell('a'+q,(s*1.15,.2,1.15),(.3,.18,.36),1,D2,k=.1)
        Z.cone('U'+q,(s*.72,2.15,-.75),(s*1.12,1.4,-.25),.62,.34,1,D,k=.3); Z.cone('F'+q,(s*1.15,1.35,-.2),(s*1.15,.8,-1.0),.33,.19,1,D,k=.12); Z.cone('H'+q,(s*1.15,.76,-1.05),(s*1.15,.25,-.65),.19,.15,1,D,k=.1); Z.ell('A'+q,(s*1.15,.18,-.4),(.3,.17,.4),1,D2,k=.1)
        w,tip=W[q]; Z.cone('w0'+q,w['om'],w['di'],.34,.2,1,D,k=.2); Z.cone('w1'+q,w['di'],w['bi'],.2,.13,1,D,k=.08); Z.ell('w1'+q,w['di'],(.24,.24,.24),1,D2,k=.1)
    mir(leg); v,f=Z.mesh(.052,15000); Z.skin(v,f)
    # kanat zarı + parmaklar
    def wing(s,q):
        w,tip=W[q]; bi=V(*w['bi']); fl=V(s*.75,2.35,-1.0); B=6; nr=8; rays=[V(*t) for t in tip]; mids=[Z.h(f'p{j}'+q) for j in range(4)]
        def ray(j,u): a=bi; m=mids[j]; c=rays[j]; return a*(1-u)**2+2*u*(1-u)*(2*m-.5*(a+c))+c*u*u
        for j in range(4): Z.horn(f'p{j}'+q,[ray(j,u) for u in(.45,.7,1)],.055,.012,6,'#2c2a2e',n=5); Z.horn('w2'+q,[ray(j,u) for u in(0,.25,.5)],.085,.055,6,'#2c2a2e',n=5)
        Z.horn('w2'+q,[bi,bi+V(s*.05,.35,.12),bi+V(s*-.05,.75,.05)],.12,.01,6,HR)
        cf=lambda a,b: hx('#7a3a26')*(1.15-.5*b)+hx('#c8541e')*(.28*(1-b)); em=lambda a,b:.55*(1-b*.7)
        nA=3*B+1; G=np.zeros((nA,nr,3)); WW=[]
        for i in range(nA):
            t=i/B; j=min(2,int(t)); u=t-j; row=[]
            for k in range(nr):
                R=k/(nr-1); sc=1-.2*sin(pi*u)*R; g=ray(j,R*sc)*(1-u)+ray(j+1,R*sc)*u; g=g+V(0,0,-.22*sin(pi*u)*R); G[i,k]=g; o=sm((R*sc-.3)/.35); row.append([('w2'+q,1-o+1e-3),(f'p{j}'+q,o*(1-u)+1e-4),(f'p{j+1}'+q,o*u+1e-4)])
            WW.append(row)
        Z.sheet(G,WW,7,cf,em)
        nv=12;nu=8; G=np.zeros((nv,nu,3)); WW=[]; di=V(*w['di']); om=V(*w['om'])
        for i in range(nv):
            t=i/(nv-1); top=bi+(di-bi)*(t/.5) if t<.5 else di+(om-di)*((t-.5)/.5); bot=ray(3,1)*(1-t)+fl*t; bot=bot+V(0,.55*sin(pi*t),.0); wt=[('w1'+q,1-sm((t-.4)/.2)+1e-3),('w0'+q,sm((t-.4)/.2)+1e-3)]; wb=[(f'p3'+q,(1-t)+1e-3),('kok',t+1e-3)]; row=[]
            for k in range(nu):
                u=k/(nu-1); g=top*(1-u)+bot*u
                if t<.12: e=ray(3,u); g=g*(t/.12)+e*(1-t/.12)
                G[i,k]=g+V(0,0,-.3*sin(pi*u)*sin(pi*t)); 
                if t<.02: o=sm((u-.3)/.35); row.append([('w2'+q,1-o+1e-3),('p3'+q,o+1e-3)])
                else: row.append([(wt[0][0],wt[0][1]*(1-u)),(wt[1][0],wt[1][1]*(1-u)),(wb[0][0],wb[0][1]*u),(wb[1][0],wb[1][1]*u)])
            WW.append(row)
        Z.sheet(G,WW,7,cf,lambda a,b:.45*(1-b*.7))
        for tx in(-.17,0,.17):
            Z.horn('a'+q,[(s*1.15+tx,.2,1.38),(s*1.15+tx*1.5,.2,1.6),(s*1.15+tx*1.7,.02,1.78)],.075,.015,6,HR,n=5); Z.horn('A'+q,[(s*1.15+tx,.18,-.1),(s*1.15+tx*1.4,.18,.12),(s*1.15+tx*1.6,.02,.3)],.08,.015,6,HR,n=5)
        # boynuzlar, dişler, gözler
        Z.horn('kafa',[(s*.26,5.95,2.45),(s*.42,6.2,2.05),(s*.5,6.3,1.6),(s*.42,6.55,1.2)],.13,.015,6,'#2e2a2c',col2='#d9b48a',n=7)
        Z.horn('kafa',[(s*.42,5.6,2.4),(s*.68,5.6,2.1),(s*.8,5.7,1.75)],.09,.01,6,'#2e2a2c',col2='#c9a078',n=5); Z.horn('kafa',[(s*.38,5.4,2.5),(s*.56,5.3,2.25),(s*.64,5.3,1.98)],.07,.01,6,'#2e2a2c',col2='#c9a078',n=5)
        for i,z in enumerate((3.0,3.18,3.36,3.54,3.7)): Z.horn('kafa',[(s*(.24-.03*i),5.5-.02*i,z),(s*(.235-.03*i),5.33-.02*i-.04*(i==3),z+.03)],.042,.008,6,'#f0e2c4',n=4); Z.horn('cene',[(s*(.17-.025*i),5.28,z-.08),(s*(.17-.025*i),5.43,z-.06)],.036,.008,6,'#f0e2c4',n=4)
        Z.horn('kafa',[(s*.29,5.78,2.86),(s*.335,5.77,2.9)],.06,.045,6,'#ffb030',em=1,n=6)
    mir(wing)
    Z.horn('cene',[(0,5.34,2.75),(0,5.36,3.1),(0,5.33,3.4)],.12,.05,0,'#ff8a2a',em=1,n=6,tw=1.3)
    sp=[('b3',(0,5.35,2.0),.34),('b3',(0,4.95,1.78),.36),('b2',(0,4.5,1.62),.38),('b1',(0,4.05,1.42),.42),('b1',(0,3.65,1.2),.44),('b0',(0,3.35,.9),.46),('gog',(0,3.45,.4),.5),('gog',(0,3.4,-.05),.48),('kok',(0,3.12,-.5),.46),('kok',(0,2.85,-.95),.42),('k0',(0,2.5,-1.5),.38),('k1',(0,2.1,-2.1),.34),('k1',(0,1.8,-2.65),.3),('k2',(0,1.45,-3.2),.28),('k3',(.05,1.05,-3.85),.24),('k4',(.2,.82,-4.5),.2),('k4',(.45,.78,-5.1),.17)]
    for b,p,h in sp: p=V(*p); Z.horn(b,[p-V(0,.1,0),p+V(0,h*.55,-h*.25),p+V(0,h*.9,-h*.75)],h*.27,.01,6,'#2b282c',col2='#8a5a3a',n=5,tw=.45)
    # hareketler
    def wingp(P,up,fold=0,tw=0):
        for s,q in((-1,'L'),(1,'R')): add(P,'w0'+q,tw,s*fold*.6,s*up*.55); add(P,'w1'+q,0,s*fold*.5,s*(up*.3-fold*.35)); add(P,'w2'+q,0,s*fold*.9,s*(up*.25-fold*.2)); [add(P,f'p{j}'+q,0,s*(-fold*.12*j),s*up*.12) for j in range(4)]
    def base(t,k=1):
        P={}; b=O(t)*k
        add(P,'gog',.02*b,0,0)
        for i in range(4): add(P,f'b{i}',.035*sin(TAU*t-.7*i)*k,.03*O(t,1,.2)*k,0)
        for i in range(6): add(P,f'k{i}',.02*O(t,1,.1*i)*k,.13*sin(TAU*t-.6*i)*k,0)
        add(P,'cene',.12+.05*O(t,1,.3)*k,0,0); add(P,'kafa',-.04*b,.06*O(t,1,.35),0); wingp(P,.09*O(t,1,.1)*k,.22+.05*O(t,1,.3)); return P,{'kok':V(0,.035*b,0)}
    def ulu(t):
        P,m=base(t,.4); a=kf(t,(0,0),(.22,1),(.75,1),(1,0)); s=O(t,9)*.05*a
        for i in range(4): add(P,f'b{i}',(.12,-.2,-.22,-.15)[i]*a,s,0)
        add(P,'kafa',-.25*a+s,s,0); add(P,'cene',.62*a,0,0); wingp(P,.75*a+.12*O(t,3)*a,-.25*a); add(P,'gog',-.14*a,0,0); m['kok']+=V(0,.1*a,-.1*a); return P,m
    def sal(t): # alev nefesi: geri çek, öne püskürt
        P,m=base(t,.3); g=kf(t,(0,0),(.25,1),(.38,0)); b=kf(t,(.25,0),(.4,1),(.82,1),(1,0))
        for i in range(4): add(P,f'b{i}',(-.28*g+.3*b)*(1-.12*i),.22*sin(TAU*(t-.4)*1.1)*b*.6,0)
        add(P,'kafa',.18*g-.28*b,0,0); add(P,'cene',.1*g+.75*b+.04*O(t,12)*b,0,0); wingp(P,.45*g-.12*b,.1*b); add(P,'gog',-.1*g+.1*b,0,0); m['kok']+=V(0,-.12*b,-.35*g+.35*b); return P,m
    def vur(t):
        P,m=base(t,.3); a=kf(t,(0,0),(.25,1),(1,0)); [add(P,f'b{i}',-.14*a,.12*a,0) for i in range(4)]; add(P,'kafa',0,.3*a,.25*a); add(P,'cene',.4*a,0,0); wingp(P,.35*a,.2*a); m['kok']+=V(0,0,-.3*a); return P,m
    def ol(t):
        P,m=base(t*.0,.2); a=kf(t,(0,0),(.18,1),(.35,.2)); b=kf(t,(.25,0),(.75,1)); 
        for i in range(4): add(P,f'b{i}',-.25*a+(.62,.45,.2,-.1)[i]*b,.12*b,.1*b)
        add(P,'kafa',-.2*a-.75*b,.2*b,.25*b); add(P,'cene',.5*a+.25*b,0,0); wingp(P,.7*a-1.25*b,-.2*a+.35*b)
        for s,q in((-1,'L'),(1,'R')): add(P,'u'+q,-.95*b,0,s*.55*b); add(P,'f'+q,1.5*b,0,0); add(P,'a'+q,-.55*b,0,0); add(P,'U'+q,.5*b,0,s*.75*b); add(P,'F'+q,-.9*b,0,0); add(P,'H'+q,.9*b,0,0); add(P,'A'+q,-.5*b,0,0)
        for i in range(6): add(P,f'k{i}',.14*b*(i<3)-.05*b*(i>3),0,0)
        m['kok']+=V(0,.15*a-1.32*b,0); return P,m
    return Z,{'dur':(4,base,1),'ulu':(2.6,ulu,0),'sal':(2.6,sal,0),'vur':(.6,vur,0),'ol':(2.4,ol,0)}

# ------------------------------------------------ insan biçimli dev iskeleti (titan, buz devi)
def dev(Z,h):
    Z.bone('kok',None,h['kok']); Z.bone('bel','kok',h['bel']); Z.bone('gog','bel',h['gog']); Z.bone('kafa','gog',h['kafa']); Z.bone('cene','kafa',h['cene'])
    def l(s,q):
        m=lambda p:(p[0]*s,p[1],p[2]); [Z.bone(n+q,p+q if p in'ukUK' else p,m(h[n])) for n,p in(('u','gog'),('k','u'),('e','k'),('U','kok'),('K','U'),('A','K'))]
    mir(l)
def dev_klip(cn=1,ag=1.):
    def base(t,k=1):
        P={}; b=O(t)*k; add(P,'bel',.03*b,.03*O(t,1,.25)*k,0); add(P,'gog',.035*b,0,.015*O(t,1,.25)); add(P,'kafa',-.05*b,.1*O(t,1,.4)*k,0); add(P,'cene',.04+.04*O(t,1,.1),0,0)
        for s,q in((-1,'L'),(1,'R')): add(P,'u'+q,.06*O(t,1,.1),0,s*(.05+.035*b)); add(P,'k'+q,-.12-.05*O(t,1,.2),0,0); add(P,'e'+q,-.05*b,0,0)
        return P,{'kok':V(0,.03*b,0)}
    def ulu(t):
        P,m=base(t,.3); a=kf(t,(0,0),(.25,1),(.78,1),(1,0)); s=.04*O(t,10)*a; add(P,'bel',-.12*a,0,0); add(P,'gog',-.25*a,s,0); add(P,'kafa',-.3*a+s,s,0); add(P,'cene',.55*a*cn,0,0)
        for d,q in((-1,'L'),(1,'R')): add(P,'u'+q,-.35*a,0,d*.75*a); add(P,'k'+q,-.9*a,0,0); add(P,'U'+q,-.1*a,0,d*.12*a)
        return P,m
    def sal(t): # iki yumruk yukarı, yere vur
        P,m=base(t,.2); a=kf(t,(0,0),(.36,1),(.5,0)); b=kf(t,(.38,0),(.5,1),(.72,1),(1,0)); add(P,'bel',-.2*a+.48*b,0,0); add(P,'gog',-.3*a+.5*b,0,0); add(P,'kafa',.1*a-.45*b,0,0); add(P,'cene',(.25*a+.5*b)*cn,0,0)
        for d,q in((-1,'L'),(1,'R')): add(P,'u'+q,-2.55*a-1.2*b,-d*.2*b,-d*.1*(a+b)); add(P,'k'+q,-.75*a-.05*b,0,0); add(P,'U'+q,.05*a-1.0*b,0,d*.12); add(P,'K'+q,1.45*b,0,0); add(P,'A'+q,-.5*b,0,0)
        m['kok']+=V(0,.08*a-.78*b*ag,-.1*a+.12*b); return P,m
    def vur(t):
        P,m=base(t,.2); a=kf(t,(0,0),(.25,1),(1,0)); add(P,'gog',-.2*a,.3*a,0); add(P,'kafa',.1*a,-.35*a,.12*a); add(P,'bel',-.08*a,.1*a,0); add(P,'uR',-.6*a,0,.2*a); add(P,'kR',-.6*a,0,0); add(P,'uL',.2*a,0,-.25*a); m['kok']+=V(0,0,-.18*a); return P,m
    def ol(t): # diz çök, öne yığıl
        P,m=base(0,.2); a=kf(t,(0,0),(.14,1),(.3,0)); b=kf(t,(.12,0),(.42,1)); c=kf(t,(.45,0),(.85,1),(.92,.96),(1,1)); add(P,'gog',-.3*a+.25*b,.2*a,0); add(P,'kafa',-.2*a+.35*b-.25*c,.3*a+.3*c,0)
        P['kok']=(1.38*c,0,.12*c)
        for d,q in((-1,'L'),(1,'R')): add(P,'U'+q,-.75*b+.72*c,0,d*.12*b); add(P,'K'+q,1.95*b-1.7*c,0,0); add(P,'A'+q,.35*b+.6*c,0,0); add(P,'u'+q,-.15*b-1.9*c,0,d*(.25*b+.25*c)); add(P,'k'+q,-.3*b-.35*c,0,0)
        m['kok']+=V(0,(-.95*b-1.02*c)*ag,.25*b+.3*c); return P,m
    return {'dur':(4,base,1),'ulu':(2.6,ulu,0),'sal':(2.2,sal,0),'vur':(.6,vur,0),'ol':(2.6,ol,0)}

# ------------------------------------------------ 1 Gorgoroth: kaya titanı
def gorgoroth():
    Z=Yontu(None); R='#8d8c80'; R2='#a3a294'; RD='#6f6f66'; MO='#6f7f3c'; q=np.random.default_rng(4)
    dev(Z,dict(kok=(0,2.55,0),bel=(0,2.95,0),gog=(0,3.7,.05),kafa=(0,5.0,.45),cene=(0,5.05,.75),u=(1.45,4.75,.1),k=(2.05,3.3,.1),e=(2.2,1.85,.45),U=(.62,2.35,0),K=(.82,1.35,.1),A=(.85,.42,0)))
    def bl(b,p,r,c=R,rot=None,g=0,k=.05,em=.0,m=2): Z.box(b,p,r,m,c,g=g,k=k,rot=rot if rot is not None else q.uniform(-.14,.14,3),rd=min(r)*.42,em=em)
    bl('kok',(0,2.45,0),(.72,.42,.5)); bl('bel',(0,3.05,.05),(.62,.4,.46),RD,em=.5); bl('gog',(-.52,3.95,.2),(.62,.72,.66),R2,(0,.12,.08)); bl('gog',(.52,3.95,.2),(.62,.72,.66),R2,(0,-.12,-.08)); bl('gog',(0,3.9,.5),(.35,.6,.35),R,(.1,0,.78),em=1); bl('gog',(0,4.6,-.1),(1.1,.45,.6),R,(.12,0,0)); bl('gog',(0,4.1,-.45),(.95,.8,.42),RD); bl('gog',(-.35,5.15,-.5),(.4,.6,.34),R,(-.25,.3,.25)); bl('gog',(.4,5.0,-.55),(.36,.45,.32),RD,(-.2,-.3,-.3))
    # kafa
    bl('kafa',(0,5.42,.55),(.4,.46,.42),R2,(.05,0,0)); bl('kafa',(0,5.62,.93),(.4,.12,.14),R,(.28,0,0)); bl('kafa',(0,5.4,1.0),(.09,.18,.12),R2,(-.2,0,0)); bl('kafa',(-.25,5.33,.9),(.13,.13,.12),R); bl('kafa',(.25,5.33,.9),(.13,.13,.12),R); bl('kafa',(0,5.85,.5),(.3,.14,.34),MO,k=.1); bl('cene',(0,5.05,.82),(.3,.14,.25),R,(.1,0,0),g=1)
    def l(s,n):
        bl('u'+n,(s*1.6,4.78,.08),(.58,.52,.56),R2,(0,0,-s*.3)); bl('u'+n,(s*1.78,5.2,0),(.36,.3,.36),MO,(0,.3,-s*.4),k=.12); bl('u'+n,(s*1.85,4.0,.1),(.36,.5,.38),R,(0,.2,s*.12),em=.7); bl('k'+n,(s*2.08,3.28,.1),(.36,.3,.37),RD); bl('k'+n,(s*2.2,2.62,.25),(.5,.66,.5),R2,(-.2,.2,s*.05),em=.75); bl('e'+n,(s*2.24,1.72,.5),(.44,.34,.42),R)
        for i in range(4): bl('e'+n,(s*2.24+(-.3+.2*i),1.42,.78),(.11,.22,.17),R2,(.5,0,0))
        bl('e'+n,(s*1.84,1.62,.72),(.14,.2,.15),RD,(.3,0,s*.4))
        bl('U'+n,(s*.72,1.95,.05),(.42,.52,.44),R2,(0,.1,s*.1)); bl('K'+n,(s*.84,1.35,.2),(.32,.26,.32),R,em=.6); bl('K'+n,(s*.86,.85,.08),(.38,.42,.4),R2,em=.3); bl('A'+n,(s*.88,.25,.2),(.42,.24,.5),R)
        for i in range(3): bl('A'+n,(s*.88-.26+.26*i,.17,.72),(.12,.15,.16),R2)
    mir(l); iri(Z,u=(1.18,1.1),k=(1.22,1.08),e=(1.2,1.1),gog=(1.12,1.05),bel=(1.15,1.05),kok=(1.12,1.),U=(1.18,1.),K=(1.18,1.),kafa=(1.12,1.1)); v,f=Z.mesh(.05,14000); Z.skin(v,f)
    for s in(-1,1): Z.horn('kafa',[(s*.2,5.47,.98),(s*.2,5.465,1.08)],.085,.06,0,'#7dffa8',em=1,n=6)
    # göğüsteki run ve kol mühürü
    def rune(b,C,ux,uy,n,S,L):
        C,ux,uy,n=map(lambda a:V(*a),(C,ux,uy,n))
        for a,c in L: Z.horn(b,[C+ux*a[0]*S+uy*a[1]*S,C+ux*c[0]*S+uy*c[1]*S],.045,.045,0,'#6dffa0',em=1,n=4)
    rune('gog',(0,3.95,1.1),(1,0,0),(0,1,-.12),(0,0,1),.34,[((0,1),(.7,0)),((.7,0),(0,-1)),((0,-1),(-.7,0)),((-.7,0),(0,1)),((0,.45),(0,-.45)),((-.7,0),(-1.5,.7)),((.7,0),(1.5,.7)),((0,-1),(0,-1.7))])
    rune('kR',(2.84,2.7,.3),(0,0,1),(0,1,0),(1,0,0),.26,[((-1,1),(1,1)),((1,1),(1,-1)),((1,-1),(-1,-1)),((-1,-1),(-1,1)),((-.4,.4),(.4,-.4)),((-.4,-.4),(.4,.4))])
    for i,(p,d) in enumerate((((-1.0,5.05,-.35),(-.3,1,-.2)),((1.05,5.05,-.3),(.35,1,-.3)),((-1.9,5.35,0),(-.6,1,.1)),((1.95,5.35,.1),(.6,1,0)),((.1,5.5,-.7),(0,1,-.35)),((-2.45,3.2,-.1),(-1,.4,-.2)),((2.5,3.2,-.1),(1,.4,-.2)))): Z.shard('gog' if i in(0,1,4) else ('u' if i<5 else 'k')+('L' if p[0]<0 else 'R'),p,d,(.75,.7,.6,.65,.95,.5,.5)[i],.2,2,R,R2,n=5)
    # sarmaşık
    for pts,b in(([(-.95,4.95,.55),(-.6,4.55,.93),(-.1,4.42,1.02),(.5,4.6,.95),(1.0,5.0,.5)],'gog'),([(.3,3.4,.72),(.55,3.0,.62),(.5,2.5,.6),(.25,2.1,.55)],'bel')): Z.horn(b,pts,.055,.045,5,'#5b4527',col2='#6f7f3c',n=5)
    return Z,dev_klip(0,1.0)

# ------------------------------------------------ 2 Jormung: buz devi
def jormung():
    Z=Yontu(None); S='#5f97b8'; S2='#86bcd6'; F='#c4dbe8'; IC='#a8e4ff'
    dev(Z,dict(kok=(0,2.5,0),bel=(0,2.9,.02),gog=(0,3.6,.05),kafa=(0,4.75,.6),cene=(0,4.72,.85),u=(1.28,4.5,.1),k=(1.85,3.2,0),e=(2.0,1.95,.45),U=(.55,2.35,0),K=(.78,1.35,.18),A=(.8,.4,-.05)))
    Z.ell('kok',(0,2.45,0),(.72,.5,.52),5,F,k=.2); Z.ell('bel',(0,2.95,.08),(.62,.55,.45),0,S,k=.3)
    for s in(-1,1):
        Z.ell('gog',(s*.45,4.05,.45),(.55,.42,.3),0,S2,k=.14); Z.ell('gog',(s*.6,3.7,-.1),(.6,.8,.5),0,S,k=.3)
        for i in range(3): Z.ell('bel',(s*.19,3.4-.27*i,.46-.02*i),(.19,.13,.1),0,S2,k=.06)
    Z.ell('gog',(0,3.95,.0),(.95,.8,.6),0,S,k=.35); Z.ell('gog',(0,4.65,-.15),(1.25,.5,.62),5,F,k=.3); Z.ell('gog',(0,4.35,.42),(.72,.28,.4),5,F,k=.2)
    Z.ell('kafa',(0,5.0,.72),(.42,.46,.42),0,S2,k=.18); Z.box('kafa',(0,5.13,1.08),(.38,.09,.12),0,S,k=.1,rot=(.3,0,0)); Z.ell('kafa',(0,4.98,1.15),(.13,.1,.12),0,S,k=.08); Z.ell('kafa',(0,5.2,.35),(.52,.5,.45),5,F,k=.2); Z.ell('cene',(0,4.65,.98),(.33,.15,.26),0,S,g=1,k=.1); Z.cone('cene',(0,4.6,1.0),(0,4.1,1.05),.26,.08,5,F,g=1,k=.12)
    def l(s,q):
        Z.ell('u'+q,(s*1.42,4.5,.08),(.55,.5,.52),5,F,k=.2); Z.cone('u'+q,(s*1.42,4.3,.08),(s*1.85,3.25,0),.42,.3,0,S,k=.2); Z.ell('u'+q,(s*1.6,3.95,.2),(.3,.4,.26),0,S2,k=.14)
        Z.cone('k'+q,(s*1.85,3.2,0),(s*2.0,2.05,.42),.36,.24,0,S,k=.15); Z.cone('k'+q,(s*1.93,2.75,.12),(s*2.0,2.2,.36),.38,.32,5,F,k=.12); Z.ell('e'+q,(s*2.02,1.78,.52),(.26,.26,.24),0,S,k=.12)
        for i in range(4): x=s*2.02-.2+.135*i; Z.cone('e'+q,(x,1.66,.62),(x*1.01,1.4,.78),.085,.07,0,S2,k=.04); Z.cone('e'+q,(x*1.01,1.4,.78),(x*1.01,1.2,.7),.075,.05,0,S2,k=.03)
        Z.cone('e'+q,(s*1.8,1.78,.62),(s*1.7,1.5,.8),.09,.06,0,S2,k=.05)
        Z.cone('U'+q,(s*.55,2.3,0),(s*.78,1.4,.15),.52,.36,0,S,k=.2); Z.ell('U'+q,(s*.72,1.95,.25),(.33,.45,.28),0,S2,k=.14); Z.cone('K'+q,(s*.78,1.35,.15),(s*.8,.5,-.05),.34,.28,5,F,k=.15); Z.cone('K'+q,(s*.8,.85,.0),(s*.8,.4,0),.42,.38,5,F,k=.15); Z.ell('A'+q,(s*.82,.2,.25),(.32,.2,.5),0,S,k=.12)
    mir(l); iri(Z,u=(1.24,1.12),k=(1.28,1.1),e=(1.2,1.1),gog=(1.14,1.04),bel=(1.1,1.),U=(1.14,1.),K=(1.1,1.)); v,f=Z.mesh(.05,14500); Z.skin(v,f); q=np.random.default_rng(9)
    for s in(-1,1):
        n='L' if s<0 else 'R'; Z.horn('kafa',[(s*.17,5.04,1.1),(s*.17,5.03,1.18)],.075,.05,0,'#d8fbff',em=1,n=6)
        Z.horn('cene',[(s*.24,4.72,1.12),(s*.42,4.55,1.4),(s*.55,4.7,1.65),(s*.55,5.0,1.72)],.11,.02,6,'#cdb98f',col2='#fff3d6',n=7); Z.horn('kafa',[(s*.45,5.2,.6),(s*.85,5.1,.6),(s*1.0,4.8,.85),(s*.85,4.6,1.1)],.15,.02,6,'#4a6f88',col2='#c8f0ff',n=7)
        for i in range(4): Z.horn('cene',[(s*(.04+.07*i),4.76,1.16),(s*(.04+.07*i),4.88,1.18)],.03,.008,6,'#f4fbff',n=4); Z.horn('kafa',[(s*(.04+.07*i),4.86,1.13),(s*(.04+.07*i),4.75,1.15)],.03,.008,6,'#f4fbff',n=4)
        for i in range(3): Z.horn('A'+n,[(s*.82-.2+.2*i,.18,.68),(s*.82-.2+.2*i,.02,.95)],.075,.012,6,'#d9f4ff',n=5)
        for i in range(4): x=s*2.02-.2+.135*i; Z.horn('e'+n,[(x*1.01,1.24,.72),(x*1.01,1.0,.6)],.055,.01,6,'#d9f4ff',n=5)
        for i in range(8): a=q.uniform(-.8,.8); Z.shard('u'+n,(s*(1.35+.4*q.random()),4.82+.1*q.random(),-.1+.45*a),(s*(.35+.6*q.random()),1,.6*a),q.uniform(.55,1.15),q.uniform(.11,.19),3,'#5fb4dc',IC,em=.35,seed=i)
        for i in range(6): t=i/5; Z.shard('k'+n,(s*(2.05+.08*t),2.95-.75*t,-.1+.25*t),(s*.9,.75,-.7),q.uniform(.4,.75),.12,3,'#5fb4dc',IC,em=.3,seed=i)
        Z.shard('K'+n,(s*.8,1.4,.4),(s*.1,.5,1),.42,.15,3,'#5fb4dc',IC,em=.3); Z.shard('K'+n,(s*.95,1.25,.38),(s*.5,.4,1),.32,.11,3,'#5fb4dc',IC,em=.3)
    for i in range(9): a=(i-4)/4; Z.shard('kafa',(a*.34,5.42-.12*a*a,.75-.1*abs(a)),(a*.75,1,.05-.3*abs(a)),.75-.35*abs(a),.12,3,'#6cc0e4',IC,em=.4,seed=i)
    for i in range(7): Z.shard('gog',(q.uniform(-.8,.8),4.85,-.45),(q.uniform(-.5,.5),1,-.7),q.uniform(.8,1.5),.2,3,'#5fb4dc',IC,em=.3,seed=i)
    for x,L in((-.3,.7),(0,1.0),(.3,.75),(-.5,.5),(.5,.5)): Z.horn('kok',[(x,2.35,.48),(x*1.05,2.35-L*.5,.56),(x*1.05,2.35-L,.5)],.2,.03,5,'#9fc4d8',col2='#eaf7ff',n=6)
    for i,x in enumerate((-.28,-.1,.1,.28)): Z.shard('bel',(x,2.62,.5),(0,-1,.2),.34,.12,3,IC,'#5fb4dc',em=.5,seed=i)
    return Z,dev_klip(1,1.0)

# ------------------------------------------------ 3 Azazel: dev akrep
def azazel():
    Z=Yontu(None); C='#5f4628'; C2='#84622f'; CD='#3a2a1c'; AM='#ffb84a'
    Z.bone('kok',None,(0,1.7,0)); Z.bone('bas','kok',(0,1.65,.9)); Z.bone('dis','bas',(0,1.45,1.5)); Z.bone('kar','kok',(0,1.75,-.5)); Z.bone('kar2','kar',(0,1.85,-1.35))
    ky=[(0,1.95,-2.1),(0,2.6,-2.85),(0,3.6,-3.2),(0,4.65,-2.95),(0,5.4,-2.2),(0,5.65,-1.2)]; p='kar2'
    for i,h in enumerate(ky): p=Z.bone(f'k{i}',p,h)
    Z.bone('igne',p,(0,5.4,-.3))
    lg=[(.75,.75),(.85,.15),(.85,-.45),(.75,-1.0)]; ft=[(2.7,1.75),(3.1,.45),(3.0,-1.05),(2.6,-2.35)]
    def kol(s,q):
        Z.bone('u'+q,'bas',(s*.75,1.55,1.05)); Z.bone('k'+q,'u'+q,(s*1.75,1.75,1.55)); Z.bone('e'+q,'k'+q,(s*1.95,1.55,2.5)); Z.bone('t'+q,'e'+q,(s*1.72,1.5,3.35))
        for i in range(4): x,z=lg[i]; X,ZZ=ft[i]; Z.bone(f'l{i}'+q,'kok',(s*x,1.55,z)); Z.bone(f'm{i}'+q,f'l{i}'+q,(s*(x+(X-x)*.5),2.45,z+(ZZ-z)*.45)); Z.bone(f'n{i}'+q,f'm{i}'+q,(s*(x+(X-x)*.85),1.2,z+(ZZ-z)*.85))
    mir(kol)
    Z.ell('kok',(0,1.75,.1),(.95,.5,.85),4,C,k=.2); Z.ell('bas',(0,1.7,1.0),(.82,.42,.62),4,C2,k=.15); Z.box('bas',(0,1.98,1.05),(.6,.12,.5),4,C2,k=.12,rot=(.25,0,0),rd=.1)
    for i,(z,w,y) in enumerate(((-.35,.98,1.85),(-.8,.95,1.92),(-1.25,.85,1.95),(-1.7,.7,1.95))): Z.ell('kar' if i<2 else 'kar2',(0,y,z),(w,.48,.36),4,(C2,C)[i%2],k=.04)
    r=[.52,.46,.44,.42,.4,.38]; T=[(0,1.9,-1.9)]+ky
    for i in range(6):
        a,b=V(*T[i]),V(*T[i+1]); m=(a+b)/2; L=np.linalg.norm(b-a); bn='kar2' if i==0 else f'k{i-1}'; d=(b-a)/L; an=np.arctan2(-d[1],d[2]); Z.box(bn,m,(r[i],r[i]*.95,L*.52),4,(C2,C)[i%2],k=.05,rot=(an,0,0),rd=.2); Z.ell(bn,b,(r[i]*.62,)*3,4,CD,k=.04)
    Z.ell('k5',(0,5.55,-.7),(.46,.44,.58),4,C2,k=.08); Z.ell('igne',(0,5.35,-.18),(.36,.4,.42),4,AM,k=.12,em=.8)
    def l(s,q):
        Z.cone('u'+q,(s*.7,1.6,1.05),(s*1.7,1.75,1.5),.27,.3,4,C,k=.08); Z.cone('k'+q,(s*1.75,1.75,1.55),(s*1.95,1.55,2.35),.32,.3,4,C2,k=.06); Z.ell('e'+q,(s*2.0,1.55,2.9),(.52,.42,.62),4,C2,k=.1); Z.cone('e'+q,(s*2.28,1.55,3.1),(s*2.05,1.45,4.35),.28,.05,4,CD,k=.12); Z.cone('t'+q,(s*1.72,1.5,3.3),(s*1.86,1.45,4.25),.2,.04,4,CD,g=1,k=.06)
        for i in range(4): a,b,c=Z.h(f'l{i}'+q),Z.h(f'm{i}'+q),Z.h(f'n{i}'+q); X,ZZ=ft[i]; Z.cone(f'l{i}'+q,a,b,.2,.2,4,C,k=.05); Z.cone(f'm{i}'+q,b,c,.2,.13,4,C2,k=.05); Z.cone(f'n{i}'+q,c,(s*X,.05,ZZ),.13,.03,4,CD,k=.05)
        Z.cone('dis',(s*.2,1.5,1.45),(s*.16,1.2,1.85),.15,.07,4,CD,g=1,k=.05)
    mir(l); v,f=Z.mesh(.05,15000); Z.skin(v,f); q=np.random.default_rng(2)
    Z.horn('igne',[(0,5.2,.05),(0,4.85,.35),(0,4.35,.42),(0,3.95,.28)],.2,.02,6,'#ff9a2a',col2='#fff0b0',em=.9,n=7)
    for s in(-1,1):
        n='L' if s<0 else 'R'
        for i,(x,z) in enumerate(((.16,1.58),(.32,1.5),(.44,1.38))): Z.horn('bas',[(s*x,1.88-.02*i,z),(s*x*1.05,1.9-.02*i,z+.07)],.06-.01*i,.04-.008*i,0,'#ffc040',em=1,n=6)
        for i in range(5): t=i/4; Z.horn('e'+n,[(s*(2.42-.05*t),1.75,2.6+.45*i*.7),(s*(2.62-.05*t),2.0,2.55+.45*i*.7)],.11,.01,6,C2,col2=AM,n=5)
        for i in range(5): Z.horn('e'+n,[(s*(2.14-.03*i),1.5,3.35+.2*i),(s*(2.0-.02*i),1.5,3.38+.2*i)],.06,.01,6,'#e8c890',n=4); Z.horn('t'+n,[(s*(1.82+.01*i),1.48,3.4+.18*i),(s*(1.94+.01*i),1.48,3.43+.18*i)],.05,.01,6,'#e8c890',n=4)
        for i in range(4): Z.horn(f'm{i}'+n,[Z.h(f'm{i}'+n)+V(0,.12,0),Z.h(f'm{i}'+n)+V(s*.1,.45,-.08)],.12,.01,6,C2,col2=AM,n=5)
        for i in range(4): Z.horn('kok' if i<2 else 'kar',[(s*.7,2.05,.35-.42*i),(s*.95,2.4,.2-.42*i)],.13,.01,6,C2,col2=AM,n=5)
    for i in range(7): b=('bas','kok','kok','kar','kar','kar2','kar2')[i]; z=1.25-.45*i; Z.shard(b,(q.uniform(-.12,.12),2.12+.06*min(i,3),z),(0,1,-.45),(.45,.75,1.0,1.05,.9,.7,.5)[i],.2,3,'#d98a20','#ffe08a',em=.55,seed=i)
    for i in range(6): a=V(*T[i]);b=V(*T[i+1]); d=(b-a)/np.linalg.norm(b-a); u=V(0,d[2],-d[1])*1.0; u=u if (u@((a+b)/2-V(0,3.4,-1.4)))>0 else -u; Z.shard('kar2' if i==0 else f'k{i-1}',(a+b)/2+u*r[i]*.75,u+d*.35,.5,.14,3,'#c07a20','#ffd070',em=.4,seed=i)
    def base(t,k=1):
        P={}; b=O(t)*k
        for i in range(6): add(P,f'k{i}',.05*sin(TAU*t-.5*i)*k,0,.05*O(t,1,.1*i)*k)
        add(P,'igne',.08*O(t,2),0,0); add(P,'dis',.12*O(t,3),0,0)
        for s,q in((-1,'L'),(1,'R')):
            add(P,'u'+q,-.05*b,s*.08*O(t,1,.1),0); add(P,'k'+q,-.06*O(t,1,.2),0,0); add(P,'t'+q,0,-s*(.12+.12*O(t,2,.1 if s>0 else .5)),0)
            for i in range(4): w=.05*sin(TAU*t*2+i*1.7+(s>0)*pi)*k; add(P,f'l{i}'+q,0,s*w*.8,s*abs(w)*.7)
        return P,{'kok':V(0,.045*b,0)}
    def ulu(t):
        P,m=base(t,.5); a=kf(t,(0,0),(.25,1),(.78,1),(1,0)); add(P,'kok',-.16*a,0,0); add(P,'dis',.35*a,0,0); [add(P,f'k{i}',-.1*a+.04*O(t,6,.1*i)*a,0,.06*O(t,3,.1*i)*a) for i in range(6)]
        for s,q in((-1,'L'),(1,'R')): add(P,'u'+q,-.75*a,s*.45*a,0); add(P,'k'+q,-.5*a,s*.25*a,0); add(P,'t'+q,0,-s*(.3+.3*O(t,5))*a,0)
        for s,q in((-1,'L'),(1,'R')): add(P,'l0'+q,-.1*a,0,s*.3*a)
        m['kok']+=V(0,.22*a,-.1*a); return P,m
    def sal(t): # kuyruk iğnesi öne saplanır
        P,m=base(t,.3); g=kf(t,(0,0),(.32,1),(.45,0)); b=kf(t,(.34,0),(.47,1),(.62,1),(1,0))
        for i in range(6): add(P,f'k{i}',-.13*g+(.05,.2,.24,.24,.2,.12)[i]*b,0,0)
        add(P,'igne',-.35*g-.55*b,0,0); add(P,'kok',-.08*g+.12*b,0,0)
        for s,q in((-1,'L'),(1,'R')): add(P,'u'+q,-.25*g,s*(.55*g+.15*b),0); add(P,'t'+q,0,-s*.35*(g+b),0)
        m['kok']+=V(0,.1*g-.18*b,-.3*g+.45*b); return P,m
    def vur(t):
        P,m=base(t,.3); a=kf(t,(0,0),(.25,1),(1,0)); add(P,'kok',-.12*a,.1*a,.08*a); [add(P,f'k{i}',-.1*a,0,.08*a) for i in range(6)]; [add(P,'u'+q,-.3*a,s*.3*a,0) for s,q in((-1,'L'),(1,'R'))]; m['kok']+=V(0,-.1*a,-.35*a); return P,m
    def ol(t):
        P,m=base(0,.2); a=kf(t,(0,0),(.2,1),(.4,0)); b=kf(t,(.25,0),(.7,1)); c=kf(t,(.4,0),(.95,1)); add(P,'kok',-.2*a,0,.1*a+.06*b)
        for i in range(6): add(P,f'k{i}',-.14*a+(-.95,-.5,-.1,.05,.1,.1)[i]*c,0,.16*c*(i>1))
        for s,q in((-1,'L'),(1,'R')):
            add(P,'u'+q,-.5*a+.35*b,s*.35*b,0); add(P,'k'+q,.1*b,0,0)
            for i in range(4): add(P,f'l{i}'+q,0,0,s*.62*b); add(P,f'm{i}'+q,0,0,-s*(.95-.05*i)*b); add(P,f'n{i}'+q,0,0,-s*.65*b)
        m['kok']+=V(0,.12*a-1.18*b,0); return P,m
    return Z,{'dur':(3.6,base,1),'ulu':(2.4,ulu,0),'sal':(1.9,sal,0),'vur':(.6,vur,0),'ol':(2.4,ol,0)}

# ------------------------------------------------ 4 Kelpie: deniz canavarı
def kelpie():
    Z=Yontu(None); S='#2f5a78'; S2='#4c86a0'; BL='#79a99a'; FN='#3aa890'
    Z.bone('kok',None,(0,.2,0)); gv=[(0,1.1,-.1),(0,2.0,-.15),(0,2.9,-.05)]; p='kok'
    for i,h in enumerate(gv): p=Z.bone(f'g{i}',p,h)
    Z.bone('gog',p,(0,3.7,.05)); Z.bone('by','gog',(0,4.7,.2)); Z.bone('kafa','by',(0,5.35,.5)); Z.bone('cene','kafa',(0,5.25,.75))
    mir(lambda s,q:(Z.bone('u'+q,'gog',(s*.85,4.4,.05)),Z.bone('k'+q,'u'+q,(s*1.6,3.5,.1)),Z.bone('e'+q,'k'+q,(s*1.85,2.6,.8))))
    TN=[]; q0=np.random.default_rng(3)
    for j,(a,H,L) in enumerate(((.75,3.9,1),(-.75,4.4,1),(2.1,4.6,1),(-2.1,5.0,1),(0.12,1.5,1.05),(3.1,3.2,1))):
        n=7; pts=[]; 
        for i in range(n+1): t=i/n; r=(1.0+1.75*sin(t*pi*.62))*L; y=-.4+H*t**1.25; cu=max(0,t-.62)*3.2; th=a+.45*t+(cu*.5)*(1 if j%2 else -1); r-=cu*.55; y-=cu*cu*.38; pts.append((sin(th)*r,y,cos(th)*r))
        TN.append(pts); p='kok'
        for i in range(n): p=Z.bone(f't{j}{i}',p,pts[i])
    B=[(0,-.4,0)]+gv+[(0,3.7,.05)]; rr=[1.05,.92,.74,.62,.74]
    for i in range(4): bn='kok' if i==0 else f'g{i-1}'; Z.cone(bn,B[i],B[i+1],rr[i],rr[i+1],1,S,k=.4); Z.cone(bn,V(*B[i])+V(0,0,.3),V(*B[i+1])+V(0,0,.24),rr[i]*.78,rr[i+1]*.76,1,BL,k=.15,em=.04)
    Z.ell('gog',(0,4.1,.02),(.95,.75,.6),1,S,k=.35); Z.ell('gog',(0,3.95,.35),(.6,.65,.38),0,BL,k=.16,em=.3); Z.cone('by',(0,4.6,.05),(0,5.4,.45),.5,.4,1,S,k=.3); Z.cone('by',(0,4.55,.32),(0,5.15,.68),.32,.24,0,BL,k=.12,em=.35)
    Z.ell('kafa',(0,5.55,.62),(.44,.38,.52),1,S2,k=.18); Z.cone('kafa',(0,5.52,.95),(0,5.42,1.7),.33,.2,1,S,k=.18); Z.box('kafa',(0,5.75,.95),(.34,.07,.3),1,S,k=.12,rot=(.2,0,0)); Z.cone('cene',(0,5.12,.75),(0,4.92,1.55),.25,.15,1,S2,g=1,k=.1); [Z.cone('cene',(s*.24,5.16,.72),(s*.1,4.95,1.5),.12,.09,1,S,g=1,k=.1) for s in(-1,1)]
    def l(s,q):
        Z.ell('u'+q,(s*.98,4.42,.02),(.42,.4,.4),1,S,k=.2); Z.cone('u'+q,(s*.98,4.3,.03),(s*1.6,3.5,.1),.33,.23,0,S2,k=.15); Z.cone('k'+q,(s*1.6,3.5,.1),(s*1.85,2.65,.75),.26,.17,1,S,k=.1); Z.ell('e'+q,(s*1.88,2.45,.9),(.18,.2,.16),0,S2,k=.08)
        for i in range(4): x=s*1.88-.15+.1*i; Z.cone('e'+q,(x,2.38,.98),(x*1.03,2.02,1.1),.065,.045,0,S2,k=.03)
    mir(l)
    for j,pts in enumerate(TN):
        for i in range(7): t=i/7; r=(.42 if j!=4 else .36)*(1-t)**.8+.05; r2=(.42 if j!=4 else .36)*(1-(i+1)/7)**.8+.05; Z.cone(f't{j}{i}',pts[i],pts[i+1],r,r2,0,S if j%2 else S2,k=.12,g=2+j)
    v,f=Z.mesh(.055,16500); Z.skin(v,f)
    # vantuzlar
    for j,pts in enumerate(TN):
        for i in range(1,7):
            a,b=V(*pts[i]),V(*pts[min(i+1,7)]); d=(b-a)/np.linalg.norm(b-a); r=(.42 if j!=4 else .36)*(1-(i+.5)/7)**.8+.05; c0=V(0,(a[1]+b[1])/2-.2,0); u=((a+b)/2-c0)*V(1,.15,1); u-=d*(u@d); u/=np.linalg.norm(u)+1e-9; w=np.cross(d,u)
            for e in(-1,1):
                for g in(.25,.75): n=u*.8+w*e*.6; n/=np.linalg.norm(n); c=a+(b-a)*g+n*r*.9; Z.horn(f't{j}{i}',[c,c+n*r*.22],r*.3,r*.22,0,'#4fe0b8',col2='#1d6a5a',em=.55,n=6)
    for s in(-1,1):
        n='L' if s<0 else 'R'; Z.horn('kafa',[(s*.31,5.66,.95),(s*.37,5.665,.99)],.075,.05,0,'#7dffd8',em=1,n=6)
        for i in range(6): z=1.0+.13*i; L=(.16,.2,.17,.2,.22,.18)[i]; Z.horn('kafa',[(s*(.28-.022*i),5.38-.01*i,z),(s*(.275-.022*i),5.38-L,z+.03)],.04,.007,6,'#f3efdc',n=4); Z.horn('cene',[(s*(.22-.02*i),5.06-.02*i,z-.1),(s*(.22-.02*i),5.06+L*.9-.02*i,z-.07)],.036,.007,6,'#f3efdc',n=4)
        # yanak yüzgeçleri
        def fin(b,C,dirs,L,col,em=.2):
            G=np.zeros((7,4,3)); 
            for i in range(7):
                t=i/6; d=V(*dirs[0])*(1-t)+V(*dirs[1])*t; d/=np.linalg.norm(d); l=L*(1-.35*abs(t-.4))*(1 if i%2==0 else .8)
                for k in range(4): G[i,k]=V(*C[0])*(1-t)+V(*C[1])*t+d*l*k/3
            Z.sheet(G,[[[(b,1)] for _ in range(4)] for _ in range(7)],7,lambda a,b_:hx(col)*(1.1-.5*b_)+hx('#c06a70')*(.35*b_),lambda a,b_:em*(1-b_)); [Z.horn(b,[G[i,0],G[i,3]],.03,.008,6,'#24485c',n=4) for i in(0,2,4,6)]
        fin('kafa',((s*.38,5.75,.5),(s*.36,5.3,.55)),((s*.8,.7,-.6),(s*.9,-.5,-.6)),.75,'#4a9a9a'); fin('k'+n,((s*1.72,3.4,0),(s*1.95,2.8,.5)),((s*.8,.5,-.7),(s*.9,-.2,-.4)),.5,'#4a9a9a')
        for i in range(3): Z.horn('by',[(s*.42,4.95-.13*i,.35),(s*.47,4.9-.13*i,.12)],.04,.02,0,'#50ffd0',em=1,n=4)
        for i,(x,y,z) in enumerate(((1.1,4.75,-.05),(1.28,4.55,.15),(1.3,4.6,-.2))): Z.horn('u'+n,[(s*x,y,z),(s*(x+.12),y+.12,z)],.12,.08,6,'#c9b68a',col2='#8a7a58',n=6)
    pr=[('kafa',(0,5.95,.85),.5),('kafa',(0,5.98,.5),.75),('kafa',(0,5.8,.18),.8),('by',(0,5.35,-.02),.75),('by',(0,4.95,-.25),.7),('gog',(0,4.5,-.5),.7),('gog',(0,3.9,-.55),.6),('g2',(0,3.2,-.6),.5),('g1',(0,2.5,-.75),.45)]
    for i in range(len(pr)-1):
        (b,p,h),(b2,p2,h2)=pr[i],pr[i+1]; G=np.zeros((4,4,3)); up=lambda j:V(0,(.9,.8,.6,.35,.2,.1,.05,0,-.05)[j],-(.5,.7,.9,1,1,1,1,1,1)[j])
        for a in range(4):
            t=a/3; 
            for k in range(4): G[a,k]=V(*p)*(1-t)+V(*p2)*t+(up(i)*(1-t)+up(i+1)*t)*(h*(1-t)+h2*t)*(1-.35*sin(pi*t))*k/3
        Z.sheet(G,[[[(b,1-a/3+1e-3),(b2,a/3+1e-3)] for _ in range(4)] for a in range(4)],7,lambda a,b_:hx('#3f8a94')*(1.1-.4*b_)+hx('#b0606c')*(.35*b_),lambda a,b_:.2*(1-b_)); Z.horn(b,[p,V(*p)+up(i)*h*1.06],.045,.008,6,'#24485c',n=4)
    def tent(P,t,k,f): 
        for j in range(6):
            for i in range(7): w=f*sin(TAU*t-.75*i+j*1.9); add(P,f't{j}{i}',w*(.05+.022*i),0,w*(.04+.02*i)*cos(j))
    def base(t,k=1):
        P={}; tent(P,t,k,1.); 
        for i in range(3): add(P,f'g{i}',.03*sin(TAU*t-.6*i)*k,.03*O(t,1,.2)*k,.04*sin(TAU*t-.6*i+1)*k)
        add(P,'gog',.03*O(t)*k,0,0); add(P,'by',.04*O(t,1,.2),.05*O(t,1,.3),0); add(P,'kafa',-.04*O(t,1,.2),.07*O(t,1,.4),0); add(P,'cene',.2+.06*O(t,1,.15),0,0)
        for s,q in((-1,'L'),(1,'R')): add(P,'u'+q,.05*O(t,1,.1),0,s*.07*O(t)); add(P,'k'+q,-.1-.06*O(t,1,.2),0,0); add(P,'e'+q,.1*O(t,1,.3),0,0)
        return P,{'kok':V(0,.06*O(t)*k,0)}
    def ulu(t):
        P,m=base(t,.4); a=kf(t,(0,0),(.25,1),(.78,1),(1,0)); s=.04*O(t,9)*a; add(P,'g1',-.12*a,0,0); add(P,'gog',-.18*a,0,0); add(P,'by',-.2*a,s,0); add(P,'kafa',-.15*a+s,s,0); add(P,'cene',.55*a,0,0); [(add(P,'u'+q,-.3*a,0,d*.8*a),add(P,'k'+q,-.6*a,0,0)) for d,q in((-1,'L'),(1,'R'))]; tent(P,t*2,1,.9*a); m['kok']+=V(0,.35*a,0); return P,m
    def sal(t): # öne atılıp dokunaçları indir
        P,m=base(t,.3); g=kf(t,(0,0),(.3,1),(.45,0)); b=kf(t,(.32,0),(.48,1),(.66,1),(1,0)); add(P,'g0',-.08*g+.12*b,0,0); add(P,'g1',-.15*g+.22*b,0,0); add(P,'g2',-.15*g+.25*b,0,0); add(P,'gog',-.12*g+.25*b,0,0); add(P,'by',-.2*g-.2*b,0,0); add(P,'kafa',-.35*b,0,0); add(P,'cene',.4*g+.45*b,0,0)
        for s,q in((-1,'L'),(1,'R')): add(P,'u'+q,-1.9*g-1.1*b,0,s*.2*g); add(P,'k'+q,-.5*g,0,0)
        for j,(cx,cz) in enumerate(((.68,.73),(-.68,.73),(.86,-.5),(-.86,-.5),(.12,1),(0,-1))):
            for i in range(7): w=(-.12*g+.2*b)*(1 if j<2 or j==4 else -.05); add(P,f't{j}{i}',w*cz,0,-w*cx)
        m['kok']+=V(0,.2*g-.1*b,.2*b); return P,m
    def vur(t):
        P,m=base(t,.3); a=kf(t,(0,0),(.25,1),(1,0)); add(P,'g1',-.15*a,.1*a,.1*a); add(P,'gog',-.15*a,.15*a,0); add(P,'kafa',.1*a,.3*a,.2*a); add(P,'cene',.4*a,0,0); m['kok']+=V(0,-.15*a,-.2*a); return P,m
    def ol(t):
        P,m=base(0,.2); a=kf(t,(0,0),(.2,1),(.35,.3)); b=kf(t,(.25,0),(1,1)); add(P,'g1',-.15*a+.25*b,0,.15*b); add(P,'g2',-.1*a+.3*b,0,.2*b); add(P,'gog',-.15*a+.25*b,0,.15*b); add(P,'by',-.3*a+.35*b,0,0); add(P,'kafa',.25*b,.2*b,.2*b); add(P,'cene',.5*a+.2*b,0,0); [(add(P,'u'+q,.2*b,0,-d*.15*b)) for d,q in((-1,'L'),(1,'R'))]; tent(P,t*3,1,1.2*(1-b)); m['kok']+=V(0,.2*a-5.6*b*b,0); return P,m
    return Z,{'dur':(4,base,1),'ulu':(2.4,ulu,0),'sal':(2.0,sal,0),'vur':(.6,vur,0),'ol':(3,ol,0)}
def iri(Z,**k):
    for p in Z.P:
        n=Z.B[p['b']][0]
        for q,(a,b) in k.items():
            if n==q or (len(q)==1 and n in(q+'L',q+'R')):
                if p['t']=='c': p['ra']*=a; p['rc']*=a
                else: p['r']=p['r']*np.array([a,b,a])
if __name__=='__main__':
    A={'0':fafnir,'1':gorgoroth,'2':jormung,'3':azazel,'4':kelpie}
    for k in sys.argv[1:] or A: Z,c=A[k](); an,me=Z.bake(c,16); write(f'../out/bos{k}.bin',Z.merge(),an,me)
