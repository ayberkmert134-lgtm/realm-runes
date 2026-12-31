# askerler: UAL iskeleti (CC0, Quaternius) + kendi yontumuz. T duruşu, +z ön, sol el +x
import sys
from cek import *
import ual
from bos import kf,sm,O,TAU
from math import sin,cos,pi
SD=('L','R'); SG={'L':1,'R':-1}
HB={'hips':'DEF-hips','sp1':'DEF-spine.001','sp2':'DEF-spine.002','sp3':'DEF-spine.003','nk':'DEF-neck','hd':'DEF-head'}
for s in SD: HB.update({'ua'+s:f'DEF-upper_arm.{s}','fa'+s:f'DEF-forearm.{s}','ha'+s:f'DEF-hand.{s}','th'+s:f'DEF-thigh.{s}','sh'+s:f'DEF-shin.{s}','ft'+s:f'DEF-foot.{s}'})
OR=['hips','sp1','sp2','sp3','nk','hd']+[a+s for s in SD for a in('ua','fa','ha','th','sh','ft')]
BP={k:ual.BIND[v][:3,3] for k,v in HB.items()}; BI={k:np.linalg.inv(ual.BIND[v]) for k,v in HB.items()}
def Tr(v): M=np.eye(4); M[:3,3]=v; return M
def piv(R,p): M=np.eye(4); M[:3,:3]=R; M[:3,3]=p-R@p; return M
def poz(c,t): G=ual.pose(c,t); return {k:G[v]@BI[k] for k,v in HB.items()}
def at(S,k,p): return (S[k]@np.append(p,1))[:3]
def nrm(v): return v/(np.linalg.norm(v)+1e-9)
def bas(d,n): d=nrm(d); n=nrm(n-d*(n@d)); return np.stack([d,n,np.cross(d,n)],1)
def ik(S,a,b,c,par,tg,pole,d0,n0): # iki kemik: a üst, b alt, c uç
    p=at(S,par,BP[a]); L1=np.linalg.norm(BP[b]-BP[a]); L2=np.linalg.norm(BP[c]-BP[b]); v=tg-p; D=min(np.linalg.norm(v),(L1+L2)*.995); v=nrm(v); x=(L1*L1-L2*L2+D*D)/(2*D); y=np.sqrt(max(L1*L1-x*x,0)); po=pole-v*(pole@v); e=p+v*x+nrm(po)*y; h=p+v*D; u,l=nrm(e-p),nrm(h-e); n=np.cross(u,l); n=nrm(n) if np.linalg.norm(n)>1e-3 else nrm(np.cross(u,-nrm(po))); B0=bas(d0,n0); 
    for k,q,d in((a,p,u),(b,e,l)): R=bas(d,n)@B0.T; M=np.eye(4); M[:3,:3]=R; M[:3,3]=q-R@BP[k]; S[k]=M
    return e,h,S[b][:3,:3]
def kol(S,s,tg,pole=(0,-1,-.3),el=None):
    g=SG[s]; e,h,R=ik(S,'ua'+s,'fa'+s,'ha'+s,'sp3',np.array(tg,float),np.array(pole,float),V(g,0,0),np.cross(V(g,0,0),V(0,0,1))); M=np.eye(4); R=R if el is None else el; M[:3,:3]=R; M[:3,3]=h-R@BP['ha'+s]; S['ha'+s]=M; return h
def bacak(S,s,tg,pole=(0,.3,1),par='hips'):
    e,h,R=ik(S,'th'+s,'sh'+s,'ft'+s,par,np.array(tg,float),np.array(pole,float),V(0,-1,0),V(1,0,0)); M=np.eye(4); M[:3,3]=h-BP['ft'+s]; S['ft'+s]=M
def bak(p,d,up=(0,1,0)): # +z yönü d'ye bakan serbest silah kemiği
    z=nrm(np.array(d,float)); x=nrm(np.cross(np.array(up,float),z)); y=np.cross(z,x); M=np.eye(4); M[:3,:3]=np.stack([x,y,z],1); M[:3,3]=p; return M
class Ask(Yontu):
    def plaka(s,b,o,ux,uy,pts,th,m,col,em=0,edge=None):
        o,ux,uy=V(*o),V(*ux),V(*uy); n=np.cross(ux,uy); P=[o+ux*x+uy*y for x,y in pts]; k=len(P); v=[];N=[];f=[];c=sum(P)/k
        for sg in(1,-1):
            q=len(v); v+=[c+n*th*sg]+[p+n*th*sg*.15 for p in P]; N+=[n*sg]+[nrm(n*sg+nrm(p-c)*.5) for p in P]
            for i in range(k): a,b2=q+1+i,q+1+(i+1)%k; f.append([q,a,b2] if sg>0 else [q,b2,a])
        s.rigid(b,np.array(v),np.array(f),np.array(N),hx(col),m,em)
    def kutu(s,b,c,r,m,col,em=0,R=np.eye(3),tp=1):
        v=[];N=[];f=[]
        for a in range(3):
            for g in(-1,1):
                u,w=(a+1)%3,(a+2)%3; q=len(v); n=np.zeros(3); n[a]=g
                for i,j in((-1,-1),(1,-1),(1,1),(-1,1)): p=np.zeros(3); p[a]=g; p[u]=i; p[w]=j; z=tp if p[2]>0 else 1; p[:2]*=z; v.append(V(*c)+R@(p*V(*r))); N.append(R@n)
                f+=[[q,q+1,q+2],[q,q+2,q+3]] if g>0 else [[q,q+2,q+1],[q,q+3,q+2]]
        s.rigid(b,np.array(v),np.array(f),np.array(N),hx(col),m,em)
    def disk(s,b,R,rings,sy=1.,n=14): # +z'ye bakan kalkan; rings: (yarıçap oranı, z, renk, malzeme, boya)
        for (r0,z0,c0,m,e),(r1,z1,*_) in zip(rings,rings[1:]):
            v=[];N=[];f=[]
            for i in range(n):
                a=i/n*TAU
                for r,z in((r0,z0),(r1,z1)): v.append(V(cos(a)*r*R,sin(a)*r*R*sy,z)); sl=(z0-z1)/max(1e-3,(r1-r0)*R); N.append(nrm(V(cos(a)*sl,sin(a)*sl,1)))
            for i in range(n): j=(i+1)%n; f+=[[2*i,2*i+1,2*j+1],[2*i,2*j+1,2*j]]
            s.rigid(b,np.array(v),np.array(f),np.array(N),hx(c0),m,e)
        v=[V(0,0,rings[-1][1]-.03)]+[V(cos(i/n*TAU)*R,sin(i/n*TAU)*R*sy,rings[-1][1]) for i in range(n)]; s.rigid(b,np.array(v),np.array([[0,1+(i+1)%n,1+i] for i in range(n)]),np.tile(V(0,0,-1),(n+1,1)),hx('#5a4028'),6)
BOY=.5
TM=['#3f6f9e','#1f8f8c','#4f8a3a']; SKN=['#d9a27c','#a9714a','#d8a07c']; HAIR=['#b98f4e','#2a211c','#a4532a']; STL='#aab2ba'; GLD='#c9a04a'; WD='#7a5536'
def govde(Z,tr,tp,y=V(0,0,0)):
    P=lambda *p: V(*p)+y; L10,FUR,CL,ST_,SK,CH=10,5,11,9,0,8; sk=SKN[tr]; cl=['#6d7480','#cfbf9c','#66794f'][tr]; pn=['#4c433a','#8f7d60','#4d4a38'][tr]; le=['#5c463a','#73533c','#5a4234'][tr]; bt=['#43352c','#6b5140','#4c392e'][tr]; el=tp=='eli'; ca=tp=='cav'; ar=tp=='arc'; kv=tp in('koy','kad','isc'); kd=tp=='kad'; cl='#b9b4ab' if kv else cl; ek=BOY if kv else 0
    arm=(CH,'#8f979e') if (el or ca) and tr==0 else (ST_,'#c39a48') if el and tr==1 else (CH,'#9aa08c') if el else (CL,'#b9b4ab') if kv else (L10,le)
    g1=.88 if kd else .94 if kv else 1; Z.ell('hips',P(0,.98,0),(.2,.13,.16),CL,cl,k=.08,em=ek); Z.ell('sp1',P(0,1.1,.0),(.185*g1,.13,.145),*arm,k=.08,em=ek); Z.ell('sp2',P(0,1.23,.005),(.2*g1,.13,.155),*arm,k=.08,em=ek); Z.ell('sp3',P(0,1.36,0),(.235*g1,.14,.165),*arm,k=.08,em=ek); Z.cone('nk',P(0,1.45,-.01),P(0,1.6,.01),.075,.065,SK,sk,k=.04); None
    Z.ell('hd',P(0,1.72,.03),(.112,.14,.128),SK,sk,k=.04); Z.ell('hd',P(0,1.69,.155),(.022,.032,.025),SK,sk,k=.02)
    for s in SD:
        g=SG[s]; sl=CL if not el else arm[0]; slc=cl if not el else arm[1]
        Z.cone('ua'+s,P(g*.2,1.43,-.055),P(g*.44,1.44,-.068),.098 if not kv else .088,.07,sl,slc,k=.06,em=ek); Z.cone('fa'+s,P(g*.46,1.44,-.07),P(g*.6,1.44,-.068),.066,.056,SK if tr!=1 else CL,sk if tr!=1 else cl,k=.03); Z.cone('fa'+s,P(g*.58,1.44,-.068),P(g*.72,1.44,-.066),.064,.052,ST_ if el else L10,GLD if el and tr==1 else STL if el else '#5d412c',k=.02); Z.ell('ha'+s,P(g*.81,1.435,-.055),(.075,.045,.06),SK,sk,k=.03)
        Z.cone('th'+s,P(g*.095,.93,0),P(g*.092,.55,.0),.115,.08,CL,pn,k=.05); Z.cone('sh'+s,P(g*.09,.53,0),P(g*.09,.13,-.035),.08,.058,ST_ if el else L10,STL if el else bt,k=.03); Z.cone('ft'+s,P(g*.092,.06,-.05),P(g*.1,.045,.13),.062,.05,L10,bt,k=.04)
        if tr!=1 and not el: Z.ell('sh'+s,P(g*.09,.43,-.005),(.1,.045,.1),FUR,'#8d7a5e' if tr==0 else '#7a6a48',k=.02)
        # etek
        Lg=.2 if kd else .62 if tr==1 else .72; Z.cone('hips',P(g*.05,1.0,0),P(g*.075,.86,0),.14,.145,CL,cl,k=.06,sw=.05,em=ek); Z.cone('th'+s,P(g*.08,.88,0),P(g*.105,Lg,.0),.135,.2 if kd else .142 if tr!=1 else .15,CL,cl,k=.09 if kd else .06,sw=.12 if kd else .05,em=BOY if (el or tr==2 or kv) else 0)
        # omuz
        if kv: pass
        elif tr==0: Z.ell('ua'+s,P(g*.22,1.49,-.05),(.13,.075,.13),FUR,'#8a765a' if not ar else '#3c4048',k=.04)
        elif el or ca: Z.ell('ua'+s,P(g*.25,1.49,-.055),(.12,.07,.125),ST_ if tr==1 else L10,GLD if tr==1 else '#8a5e3a',k=.02)
        elif tr==2: Z.ell('ua'+s,P(g*.21,1.48,-.05),(.12,.07,.13),CL,'#6b8a4a',k=.04,em=BOY)
    # yaka / pelerin üstü
    if kv: Z.ell('sp3',P(0,1.49,.0),(.14,.045,.13),CL,'#8d8578',k=.03)
    elif tr==0: Z.ell('sp3',P(0,1.5,-.03),(.2,.07,.16),FUR,'#8a765a' if not ar else '#3c4048',k=.05)
    elif tr==1: Z.ell('sp3',P(0,1.5,.01),(.15,.07,.15),CL,'#efe2c2' if not (el or ca) else '#2f9a96',k=.04,em=BOY if (el or ca) else 0)
    else: Z.ell('sp3',P(0,1.49,-.01),(.2,.065,.17),CL,'#5f8a45',k=.05,em=BOY)
    # sakal, saç, başlık
    if kd: Z.ell('hd',P(0,1.79,-.02),(.128,.115,.142),FUR if tr==0 else CL,HAIR[0] if tr==0 else '#e6dcc4',k=.02); Z.ell('hd',P(0,1.62,-.1),(.105,.16,.07),FUR if tr==0 else CL,HAIR[0] if tr==0 else '#e6dcc4',k=.05)
    elif tr!=1 and not ar: Z.ell('hd',P(0,1.6,.12),(.075,.09,.05),FUR,HAIR[tr],k=.03)
    if tr==1 and not ar: Z.ell('hd',P(0,1.62,.115),(.07,.055,.045),FUR,HAIR[1],k=.02)
    if ar and tr!=2 or (ar and tr==2):
        if tr==1: Z.ell('hd',P(0,1.65,.085),(.105,.065,.09),CL,'#efe2c2',k=.02)
        else: Z.ell('hd',P(0,1.74,-.03),(.15,.165,.14),CL,'#4a5058' if tr==0 else '#5f7a3c',k=.03,em=BOY if tr==2 else 0); Z.ell('hd',P(0,1.57,-.05),(.16,.1,.14),CL,'#4a5058' if tr==0 else '#5f7a3c',k=.05,em=BOY if tr==2 else 0)
    elif not (el or ca or kd):
        if tr!=1: Z.ell('hd',P(0,1.78,-.015),(.125,.115,.14),FUR,HAIR[tr],k=.02); Z.ell('hd',P(0,1.62,-.09),(.1,.12,.06),FUR,HAIR[tr],k=.05)
    if tr==1 and not (el or ca or kd): Z.ell('hd',P(0,1.81,.01),(.155,.075,.165),CL,'#f0e4c6',k=.02); Z.ell('hd',P(0,1.86,-.02),(.13,.075,.14),CL,'#e6d6b0',k=.03)
def halka(Z,b,c,rx_,rz_,h,m,col,em=0,th=.02,n=14,fl=0):
    v=[];N=[];f=[]
    for i in range(n):
        a=i/n*TAU; d=V(cos(a)*rx_,0,sin(a)*rz_); u=nrm(V(cos(a)/rx_,0,sin(a)/rz_))
        for y_,o in((-h,0),(-h*.7,th),(h*.7,th),(h,0)): v.append(V(*c)+d*(1+fl*(-y_/h))+u*o+V(0,y_,0)); N.append(nrm(u+V(0,y_/h*.6,0)))
    for i in range(n):
        for k in range(3): a,b2=i*4+k,((i+1)%n)*4+k; f+=[[a,a+1,b2+1],[a,b2+1,b2]]
    Z.rigid(b,np.array(v),np.array(f),np.array(N),hx(col),m,em)
def kusak(Z,b,a,c,w,m,col,em=0): # göğüs kayışı: a->c arası, gövdeyi saran şerit
    n=8; G=np.zeros((n,2,3))
    for i in range(n): t=i/(n-1); p=V(*a)*(1-t)+V(*c)*t; sg=1 if a[2]>0 else -1; p[2]+=sg*.03*sin(pi*t); G[i]=[p+V(w*.7,w*.7,0),p-V(w*.7,w*.7,0)]
    Z.sheet(G,[[[(b,1)]]*2]*n,m,lambda a,b_:hx(col),lambda a,b_:em)
def ayrinti(Z,tr,tp,y=V(0,0,0)):
    P=lambda *p: V(*p)+y; el=tp=='eli'
    halka(Z,'hips',P(0,1.04,0),.192,.158,.034,10,'#33261e'); Z.kutu('hips',P(0,1.04,.19),(.035,.035,.012),9,GLD if tr else STL)
    for g in(-1,1):
        s='L' if g>0 else 'R'
        Z.kutu('hd',P(g*.042,1.735,.15),(.017,.011,.006),0,'#f2ece0'); Z.kutu('hd',P(g*.042,1.735,.157),(.008,.011,.004),0,'#1c1512'); Z.kutu('hd',P(g*.044,1.76,.152),(.028,.008,.01),5,HAIR[tr] if tr!=1 else HAIR[1])
        if tp!='kad': halka(Z,'th'+s,P(g*.105,(.62 if tr==1 else .72)-.02,0),.142,.142,.016,11 if not el else 9,['#3d4654','#1f8f8c','#3f5a30'][tr] if not el else GLD if tr else STL,BOY if tr==1 and not el else 0,.008,12)
        if tr!=1: halka(Z,'sh'+s,P(g*.09,.3,-.02),.074,.076,.012,10,'#2c211a',0,.006,8); halka(Z,'sh'+s,P(g*.09,.2,-.028),.068,.07,.012,10,'#2c211a',0,.006,8)
        if el: Z.disk # diz
    if tr==1 and tp not in('koy','kad','isc'): # turkuaz kuşak ve ön parça
        halka(Z,'hips',P(0,1.09,0),.197,.165,.028,11,'#2f9a96',BOY,.016); G=np.zeros((4,2,3)); 
        for i in range(4): t=i/3; G[i]=[P(-.06-.02*t,1.06-.42*t,.175+.03*t),P(.06+.02*t,1.06-.42*t,.175+.03*t)]
        Z.sheet(G,[[[('hips',1-t*.8+.01),('thL',t*.4+.001),('thR',t*.4+.001)]]*2 for t in(0,.33,.67,1)],11,lambda a,b:hx('#2f9a96'),lambda a,b:BOY)
    if tp in('koy','kad','isc'):
        if tp!='koy': # önlük
            G=np.zeros((5,3,3)); 
            for i in range(5): t=i/4; G[i]=[P(x*(.09+.05*t),1.3-(.68 if tp=='isc' else .9)*t,.178+.045*np.sin(t*2.6)-abs(x)*.02) for x in(-1,0,1)]
            Z.sheet(G,[[[('sp2',max(0,1-t*3)+.001),('hips',max(0,1-abs(t-.4)*2.4)+.001),('thL' if x>0 else 'thR',max(0,t-.4)+.001)] for x in(-1,1,1)] for t in(0,.25,.5,.75,1)],10 if tp=='isc' else 11,lambda a,b:hx('#5d4430' if tp=='isc' else '#ddd3bd'))
    elif not el: kusak(Z,'sp3',P(-.17,1.46,.13),P(.13,1.18,.165),.022,10,'#33261e'); kusak(Z,'sp3',P(.17,1.46,-.14),P(-.13,1.18,-.155),.022,10,'#33261e')
    if el:
        for g in(-1,1): s='L' if g>0 else 'R'; q=g*.3; Z.horn('ua'+s,[P(g*.17,1.5,-.055),P(g*.24,1.53,-.057),P(g*.33,1.5,-.06)],.12,.1,9,GLD if tr==1 else '#8d959c' if tr==0 else '#b08a48',n=9); Z.kutu('sh'+s,P(g*.09,.53,.075),(.05,.06,.02),9,GLD if tr else STL)
        Z.plaka('sp3',P(0,1.34,.165),(1,0,0),(0,1,0),[(0,.06),(.05,.02),(.035,-.05),(-.035,-.05),(-.05,.02)],.02,9,GLD)
def basl(Z,tr,tp,y=V(0,0,0)): # miğfer, tuğ, boynuz
    P=lambda *p: V(*p)+y
    def tas(c,h,m=9,r=.15): 
        pr=[(1.0,0),(1.0,.05),(.9,.1),(.62,.155+h*.3),(.3,.2+h*.7),(.05,.2+h)]; n=10; v=[];N=[];f=[]
        for q,(a,b) in enumerate(pr):
            for i in range(n): t=i/n*TAU; v.append(P(cos(t)*a*r,1.745+b,.02+sin(t)*a*r*1.08)); N.append(nrm(V(cos(t),.15+.9*q/5,sin(t))))
        for q in range(5):
            for i in range(n): j=(i+1)%n; a,b,c2,d=q*n+i,q*n+j,(q+1)*n+j,(q+1)*n+i; f+=[[a,c2,b],[a,d,c2]]
        Z.rigid('hd',np.array(v),np.array(f),np.array(N),hx(c),m)
    if tp not in('eli','cav'): return
    c=[STL,'#d8b25a' if tp=='eli' else '#b99a5a','#b08a48' if tp=='cav' else '#c0a052'][tr]; tas(c,[.02,.12,.05][tr])
    Z.kutu('hd',P(0,1.7,.165),(.014,.07,.012),9,GLD if tr!=1 else c)
    if tr==0: Z.horn('hd',[P(0,1.75,.178),P(0,1.95,.1),P(0,1.99,-.02),P(0,1.88,-.13)],.016,.016,9,GLD,n=4)
    if tp=='eli' and tr==0:
        for g in(-1,1): Z.horn('hd',[P(g*.13,1.82,.02),P(g*.24,1.86,.03),P(g*.3,1.97,.04),P(g*.27,2.1,.05)],.045,.006,6,'#d8c8a0',col2='#4a3a2a',n=6)
    if tp=='eli' and tr==2:
        for g in(-1,1):
            Z.horn('hd',[P(g*.09,1.86,.03),P(g*.2,2.0,.0),P(g*.3,2.16,.03),P(g*.27,2.34,.06)],.026,.007,6,'#8f6c44',col2='#d8bd8c',n=5)
            for a,b in(((.2,2.0,0),(.33,2.02,.08)),((.28,2.11,.02),(.4,2.2,.08)),((.29,2.2,.04),(.18,2.28,.1))): Z.horn('hd',[P(g*a[0],a[1],a[2]),P(g*(a[0]+b[0])/2,(a[1]+b[1])/2+.01,(a[2]+b[2])/2),P(g*b[0],b[1],b[2])],.018,.005,6,'#a5814f',col2='#e0c898',n=4)
    if tr==1: # tuğ
        G=np.zeros((5,2,3)); 
        for i in range(5): t=i/4; G[i]=[P(-.035*(1.3-t*.6),2.04+.1*sin(t*2.4)-.32*t*t,-.02-.3*t),P(.035*(1.3-t*.6),2.04+.1*sin(t*2.4)-.32*t*t,-.02-.3*t)]
        Z.sheet(G,[[[('hd',1)]]*2]*5,11,lambda a,b:hx('#2fa8a0'),lambda a,b:BOY)
def pel(Z,tr,tp,L=.95,w=.24,y=V(0,0,0)): # pelerin
    G=np.zeros((7,6,3)); W=[]
    for i in range(7):
        t=i/6; row=[]
        for j in range(6): a=(j/5-.5)*2; ww=w*(1+.55*t); G[i,j]=V(a*ww,1.5-L*t,-.13-.05*t+.05*(a*a)*(1-t)*1.6-.02*cos(a*9)*t)+y; row.append([('sp3',max(0,1-t*2.5)+1e-3),('p1',max(0,1-abs(t-.45)*2.2)+1e-3),('p2',max(0,(t-.4)*1.7)+1e-3)])
        W.append(row)
    Z.sheet(G,W,11,lambda a,b:hx(['#4a78a8','#2f9a96','#5f8a45'][tr])*(1-.35*a),lambda a,b:BOY)
def silah(Z,tr,tp):
    H=V(-.82,1.425,-.05) # sağ el; ekseni +z
    def bal(b,o,z0,z1,hz,sc=1,two=0):
        Z.horn(b,[o+V(0,0,z0),o+V(0,0,(z0+z1)/2),o+V(0,0,z1)],.02,.02,6,WD,n=5)
        for g in((1,-1) if two else (1,)): Z.plaka(b,o+V(0,0,hz),(0,g*sc,0),(0,0,sc),[(0,.06),(.1,.08),(.22,.17),(.26,0),(.2,-.2),(.1,-.07),(0,-.06)],.024,9,STL)
    def mzr(b,o,z0,z1):
        Z.horn(b,[o+V(0,0,z0),o+V(0,0,(z0+z1)/2),o+V(0,0,z1)],.019,.019,6,WD,n=5); Z.plaka(b,o+V(0,0,z1),(1,0,0),(0,0,1),[(-.025,0),(-.06,.1),(0,.36),(.06,.1),(.025,0)],.02,9,GLD if tr else STL); Z.horn(b,[o+V(0,0,z1-.14),o+V(0,0,z1-.02)],.032,.026,10,'#4a3322',n=5)
    def kil(b,o,L,w,eg=0):
        Z.horn(b,[o-V(0,0,.09),o+V(0,0,.08)],.02,.02,10,'#4a3322',n=5); Z.kutu(b,o+V(0,0,.09),(.018,.09,.018),9,GLD); pts=[(-w,0),(-w*1.0+eg*.05,L*.5),(-w*.9+eg*.2,L*.86),(eg*.3,L),(w*.9+eg*.17,L*.84),(w+eg*.03,L*.5),(w,0)]; Z.plaka(b,o+V(0,0,.1),(0,1,0),(0,0,1),pts,.012,9,'#c8d0d8')
    if tp=='inf':
        if tr==0: bal('haR',H,-.25,.5,.42)
        else: mzr('sil',V(0,0,0),-.95,1.05)
    if tp=='isc': Z.horn('haR',[H+V(0,0,-.12),H+V(0,0,.12),H+V(0,0,.36)],.018,.018,6,WD,n=5); Z.kutu('haR',H+V(0,.0,.36),(.045,.09,.045),9,'#7d838a')
    if tp=='eli':
        if tr==0: bal('sil',V(0,0,0),-.75,.85,.72,1.35,1)
        elif tr==1: kil('haR',H,.95,.035,1)
        else: kil('sil',V(0,0,0),1.25,.055)
    if tp=='cav':
        if tr==0: bal('haR',H,-.25,.65,.56,1.1)
        elif tr==1: mzr('sil',V(0,0,0),-1.1,1.5)
        else: kil('haR',H,.95,.035)
    if tp=='arc': # yay: y ekseninde, +z ileri
        pts=[(0,sin(a)*.72,cos(a)*.3-.27+.05*(abs(a)>1.1)) for a in np.linspace(-1.35,1.35,9)]; Z.horn('yay',pts,.02,.02,6,'#7a4f2c',n=5); Z.horn('yay',[(0,-.1,.02),(0,0,.035),(0,.1,.02)],.028,.028,10,'#4a3322',n=5)
        for g in(-1,1):
            tip=V(0,g*.70,-.155); v=np.array([tip+V(.006,0,0),tip-V(.006,0,0),V(.006,0,0),V(-.006,0,0)]); n=len(v); bi=np.zeros((n,3),int); bw=np.zeros((n,3)); bw[:,0]=1; bi[:2,0]=Z.ix['yay']; bi[2:,0]=Z.ix['kir']; Z.add(v,np.array([[0,1,3],[0,3,2],[0,3,1],[0,2,3]]),np.tile(V(1,0,0),(4,1)),np.tile(hx('#efe6cf'),(4,1)),np.ones(4),np.full(4,11),bi,bw,np.zeros(4))
        Z.horn('ok',[(0,0,0),(0,0,.4),(0,0,.78)],.011,.011,6,'#c9a878',n=4); Z.plaka('ok',(0,0,.76),(1,0,0),(0,0,1),[(-.03,0),(0,.1),(.03,0)],.01,9,STL); Z.plaka('ok',(0,0,.04),(1,0,0),(0,0,1),[(-.035,0),(-.03,.12),(.03,.12),(.035,0)],.004,11,'#f0ead8')
        R=rz(.35)@rx(-.12); c=V(-.09,1.33,-.23); Z.horn('sp3',[c+R@V(0,-.26,0),c+R@V(0,0,0),c+R@V(0,.24,0)],.055,.07,10,'#6a4529',n=7)
        for i in range(5): a=c+R@V(-.035+.018*i,.24,.02*(i%2)); Z.horn('sp3',[a,a+R@V(0,.16,0)],.013,.022,11,'#f0ead8',n=4)
    if tp in('inf','cav') or (tp=='eli' and tr==1):
        ov=1.3 if (tr==2 and tp=='inf') else 1.; R={'inf':[.36,.31,.36],'cav':[.33,.3,.33],'eli':[0,.38,0]}[tp][tr]; M=6 if tr!=1 else 9; c=['#6f94b8','#b88a4a','#6f9a55'][tr]; Z.disk('kal',R,[(0.0,.1,STL if tr!=1 else GLD,9,0),(.2,.085,STL if tr!=1 else GLD,9,0),(.27,.05,'#8a6238' if tr!=1 else '#c9b07a',M,0),(.5,.042,c,M,BOY if tr!=1 or tp!='inf' else 0),(.86,.02,GLD if tr!=0 else '#8d9298',9,0),(1,0,'#6a4a2c',9,0),(1.0,-.025)],ov)
        if tr!=1:
            for i in range(4): a=i*TAU/4+.4; Z.plaka('kal',(cos(a)*R*.62,sin(a)*R*.62*ov,.05),(cos(a),sin(a),0),(-sin(a),cos(a),0),[(-R*.17,-.02),(-R*.1,.07),(R*.12,.05),(R*.19,-.04),(0,-.06)],.006,6,'#d8c79a' if tr==2 else '#3a2f2a')
# ---- hareketler ----
def pelerin(S,t,v,k=1,base='sp3'):
    M=S[base]; a=.06+v*.42+.05*sin(TAU*t*k); a2=.05+v*.22+.09*sin(TAU*t*k-1.2); p=V(0,1.45,-.1); S['p1']=M@piv(rx(a),p) if False else M@piv(rx(-a*-1),p); S['p2']=S['p1']@piv(rx(a2),V(0,1.05,-.15))
def kare(tr,tp,cl,t,at_=None):
    C={'dur':('Idle_Loop',0),'yur':('Walk_Loop',.35),'kos':('Jog_Fwd_Loop',1.),'haz':('Sword_Idle',0),'sal':('Sword_Attack',.2),'vur':('Hit_Chest',0),'ol':('Death01',0)}[cl]; d=ual.dur(C[0]); 
    T0=t*d; S=poz(C[0],min(T0,d-1e-4)); ch=at(S,'sp3',V(0,1.36,0)); dl=ch-V(0,1.36,0); up=nrm(S['sp3'][:3,:3]@V(0,1,0)); ol=cl=='ol'; o=1-kf(t,(0,0),(.35,1)) if ol else 1.; two=tp=='eli' and tr!=1
    kos=cl=='kos'; yur=cl=='yur'; sal=cl=='sal'; q=lambda *p: V(*p)+dl
    if tp=='arc':
        S0=poz('Sword_Idle',0) if sal else S
        if sal:
            S=S0; ch=at(S,'sp3',V(0,1.36,0)); dl=ch-V(0,1.36,0); dr=float(kf(t,(0,0),(.12,0),(.5,1),(.62,1),(.66,0),(1,0))); ka=float(kf(t,(0,.3),(.14,1),(.8,1),(1,.3))); R=ry(-.95*ka)
            for k in('sp1','sp2','sp3','nk'): S[k]=piv(ry(-.24*ka*{'sp1':1,'sp2':2,'sp3':3.6,'nk':2}[k]),ch*V(1,0,1))@S[k]
            hl=V(.05,1.42,.62)*ka+V(.3,1.05,.3)*(1-ka); hr=(V(.02,1.44,.42)*(1-dr)+V(-.1,1.5,.02)*dr)*ka+V(-.25,1.0,.2)*(1-ka); hl=kol(S,'L',hl,(.6,-1,0)); hr=kol(S,'R',hr,(-1,.1,-.5)); S['yay']=bak(hl,V(.0,.04+.2*(1-ka),1)); rel=t>.64; ks=hr if (dr>.01 and not rel) else hl+V(0,0,-.155); S['kir']=Tr(ks if .14<t<.64 else hl+V(0,0,-.155)); A=bak(ks,hl-ks+V(0,1e-4,0)); 
            if not(.14<t<.655): A[:3,:3]*=0
            S['ok']=A
        else:
            hl=at(S,'haL',V(.81,1.43,-.05)); S['yay']=bak(hl,V(.15,-.55 if not ol else -1,1),(0,1,0)) if not ol else bak(hl*V(1,1,1),V(0,-.4-1.2*(1-o),1)); 
            if kos or yur or cl in('dur','haz'): hl=kol(S,'L',q(.3,1.0-.03*sin(TAU*t*2),.2),(.5,-1,-.4)); S['yay']=bak(hl,V(-.25,-.5,1))
            S['kir']=S['yay']@Tr((0,0,-.155)); A=np.eye(4); A[:3,:3]*=0; S['ok']=A
    if tp in('inf','eli') and not(two):
        # kalkan kolu
        if ol: hl=at(S,'faL',V(.64,1.44,-.07)); n=nrm(V(.5,1.2*(1-o),.8*o+.1)); S['kal']=bak(hl+n*.06*o,n,(0,1,0) if o>.4 else (0,0,1))
        else:
            tg=q(.2,1.12,.34) if cl in('haz','sal','vur') else q(.3,1.02,.26); hl=kol(S,'L',tg,(.9,-.8,-.2)); m=at(S,'faL',V(.66,1.44,-.07)); n=V(.42,.02,1) if cl in('haz','sal','vur') else V(.95,.0,.6); S['kal']=bak(m+nrm(n)*.07+V(0,.05,0),n)
    if (tp=='inf' and tr!=0):
        if ol: hr=at(S,'haR',V(-.81,1.43,-.05)); S['sil']=bak(hr,V(.3,.95*o+.0,.35+.6*(1-o)),(0,0,1))
        elif sal:
            g=float(kf(t,(0,0),(.3,1),(.42,0))); b=float(kf(t,(.3,0),(.44,1),(.58,1),(1,0))); hr=kol(S,'R',q(-.22,1.18,-.02-.22*g+.5*b),(-.8,-.6,-.6)) if 0 else None; S=poz('Sword_Idle',0); ch=at(S,'sp3',V(0,1.36,0)); dl=ch-V(0,1.36,0)
            for k in('sp1','sp2','sp3','nk'): S[k]=piv(ry((-.35*g+.45*b)*{'sp1':.4,'sp2':.7,'sp3':1,'nk':.5}[k])@rx(.22*b*{'sp1':.4,'sp2':.7,'sp3':1,'nk':.6}[k]),at(S,'hips',V(0,1.0,0)))@S[k]
            S['hd']=piv(np.eye(3),V(0,0,0))@S['hd']; S['hd'][:3,3]+=at(S,'nk',BP['hd'])-at(S,'hd',BP['hd']); hl=kol(S,'L',q(.2,1.15,.32),(.9,-.8,-.2)); m=at(S,'faL',V(.66,1.44,-.07)); S['kal']=bak(m+V(.03,.05,.07),V(.4,.02,1)); hr=kol(S,'R',q(-.24+.12*b,1.2+.08*b,.05-.25*g+.55*b),(-.8,-.6,-.6)); S['sil']=bak(hr,V(.14,.02+.1*(1-b),1))
        else:
            hz=cl in('haz','vur'); hr=kol(S,'R',q(-.3,1.2 if not kos else 1.12,.2+.05*sin(TAU*t)*(yur or kos)),(-.8,-.9,-.3)); S['sil']=bak(hr,V(.05,.35,1) if hz else V(0,1,.55 if kos else .05),(0,0,1) if not hz else (0,1,0))
    if two: # çift elli balta / büyük kılıç
        if ol: hr=at(S,'haR',V(-.81,1.43,-.05)); S['sil']=bak(hr,V(.4,.8*o,.5+.5*(1-o)),(0,0,1))
        else:
            if sal: a=float(kf(t,(0,.55),(.3,2.35),(.46,-.35),(.62,-.35),(1,.55))); lean=float(kf(t,(0,0),(.3,-.2),(.46,.35),(.62,.35),(1,0))); S=poz('Sword_Idle',0)
            else: a=.55+.04*sin(TAU*t) if cl in('haz','vur') else (.95 if kos else 1.15); lean=0
            if sal:
                for k in('sp1','sp2','sp3','nk','hd'): S[k]=piv(rx(lean*{'sp1':.4,'sp2':.7,'sp3':1,'nk':1,'hd':.7}[k]),at(S,'hips',V(0,1.0,0)))@S[k]
            ch=at(S,'sp3',V(0,1.36,0)); d=nrm(V(-.25 if a<1.5 else -.05,sin(a),cos(a))); p=ch+V(-.05,-.22,.1)+nrm(V(0,sin(a*.75-.25),cos(a*.75-.25)))*.36; hr=kol(S,'R',p+d*.12,(-1,-.7,-.2)); hl=kol(S,'L',p-d*.2,(1,-.7,-.2)); S['sil']=bak(hr,d,(1,0,0))
    if tp=='isc' and sal: S=poz('Idle_Loop',0); u=float(kf(t,(0,0),(.45,1),(.62,0),(1,0))); R=rx(.3-.22*u); [S.update({k:piv(R,at(S,'hips',V(0,1,0)))@S[k]}) for k in('sp1','sp2','sp3','nk')]; S['hd']=piv(rx(.25),at(S,'nk',BP['hd']))@S['hd']; S['hd'][:3,3]+=at(S,'nk',BP['hd'])-at(S,'hd',BP['hd']); kol(S,'L',V(.2,.98,.42),(.9,-.8,-.2)); a_=1.9*u-.1; hz_=bak((0,0,0),V(.05,sin(a_),cos(a_)))[:3,:3]; kol(S,'R',V(-.24,1.0+.62*u,.42-.2*u),(-1,-.5,-.4),el=hz_)
    pelerin(S,t,C[1],1 if not yur else 2); return S
KL={'dur':(2.5,1),'yur':(1.2,1),'kos':(.8,1),'haz':(1.67,1),'sal':(1.35,0),'vur':(.35,0),'ol':(1.7,0)}
def yurur(tr,tp):
    Z=Ask(None,.008)
    for k in OR: Z.bone(k,None,BP[k])
    for k in('sil','kal','yay','kir','ok','p1','p2'): Z.bone(k,None,(0,0,0))
    govde(Z,tr,tp); v,f=Z.mesh(.024,3000 if tp=='eli' else 2000 if tp in('koy','kad','isc') else 2700); Z.skin(v,f); basl(Z,tr,tp); ayrinti(Z,tr,tp); silah(Z,tr,tp)
    if tp=='eli' or (tr==2 and tp not in('koy','kad','isc')) or (tr==0 and tp=='arc'): pel(Z,tr,tp,.95 if tp=='eli' else .75)
    if tp in('koy','kad','isc'): return bit(Z,{'dur':(2.5,1),'yur':(1.2,1),**({'sal':(1.1,1)} if tp=='isc' else {})},lambda cl,t:kare(tr,tp,cl,t))
    return bit(Z,KL,lambda cl,t:kare(tr,tp,cl,t))
def bit(Z,K,fn,fps=15):
    us=set(); [us.update(np.unique(r[6][r[7]>1e-3])) for r in Z.R]; us=sorted(us); mp={b:i for i,b in enumerate(us)}; R=[]
    for r in Z.R: r=list(r); r[6]=np.vectorize(lambda b:mp.get(b,0))(r[6]); R.append(r)
    Z.R=R; nm=[Z.B[b][0] for b in us]; out=[];me={}
    for k,(d,lp) in K.items():
        n=max(2,round(d*fps)); me[k]=[len(out),n if lp else n-1,d,lp]
        for i in range(n+(1 if lp else 0)): S=fn(k,(i/n) if lp else i/(n-1)); out.append([S.get(b,np.eye(4))[:3] for b in nm])
    return Z,np.array(out,'f4'),me
# ---- atlılar ----
def atgovde(Z,tr,c,c2,y,HB2): # anatomik at: kürek, sağrı, diz, topuk, çene, burun
    F=5; e=Z.ell; q=Z.cone; hy=HB2['bs'][1]; hz=HB2['bs'][2]; koyu='#241a16'; tn='#1b1512' if tr!=2 else '#6b5138'
    e('gv',(0,y+.03,-.1),(.265,.315,.58),F,c,k=.16); e('gv',(0,y-.1,-.02),(.225,.23,.46),F,c,k=.16); e('gv',(0,y+.25,.27),(.085,.13,.3),F,c,k=.16); e('gv',(0,y+.2,-.5),(.15,.16,.32),F,c,k=.16)
    for s in SD:
        g=SG[s]; e('gv',(g*.14,y+.02,.42),(.135,.33,.21),F,c,k=.09); e('gv',(g*.075,y-.04,.63),(.1,.17,.13),F,c,k=.06); e('gv',(g*.125,y+.08,-.58),(.16,.27,.31),F,c,k=.1)
        # ön bacak
        a,b,d=Z.h('o1'+s),Z.h('o2'+s),Z.h('o3'+s); q('o1'+s,a+V(-g*.02,.04,-.02),b+V(0,.06,0),.118,.056,F,c,k=.09); e('o1'+s,a+V(0,-.14,.03),(.075,.17,.085),F,c,k=.06); e('o2'+s,b+V(0,.0,.006),(.055,.068,.06),F,c,k=.035); q('o2'+s,b+V(0,-.05,0),d+V(0,.03,0),.043,.036,F,c2,k=.03); q('o2'+s,b+V(0,-.08,-.03),d+V(0,.04,-.025),.018,.018,F,c2,k=.03)
        e('o3'+s,d+V(0,.005,-.006),(.047,.05,.052),F,c2,k=.03); q('o3'+s,d,d+V(0,-.07,.035),.037,.042,F,c2,k=.025); q('o3'+s,d+V(0,-.085,.045),d+V(0,-.15,.062),.05,.068,10,tn,k=.008)
        # arka bacak
        a,b,d=Z.h('a1'+s),Z.h('a2'+s),Z.h('a3'+s); e('a1'+s,a+V(-g*.01,-.03,.0),(.125,.27,.215),F,c,k=.1); q('a1'+s,a+V(0,-.2,.07),b+V(0,.07,-.01),.105,.05,F,c,k=.08); e('a1'+s,a+V(0,-.3,-.03),(.06,.14,.08),F,c,k=.06); e('a2'+s,b+V(0,.015,-.02),(.05,.08,.066),F,c,k=.03); q('a2'+s,b+V(0,.07,-.075),b+V(0,-.02,-.045),.018,.03,F,c,k=.03); q('a2'+s,b+V(0,-.04,-.01),d+V(0,.03,0),.046,.038,F,c2,k=.03); q('a2'+s,b+V(0,-.06,-.045),d+V(0,.04,-.028),.018,.018,F,c2,k=.03)
        e('a3'+s,d+V(0,.005,-.008),(.048,.05,.054),F,c2,k=.03); q('a3'+s,d,d+V(0,-.07,.035),.038,.043,F,c2,k=.025); q('a3'+s,d+V(0,-.085,.042),d+V(0,-.15,.06),.05,.067,10,tn,k=.008)
        # baş yanları
        e('bs',(g*.045,hy-.045,hz+.07),(.052,.115,.115),F,c,k=.05); e('bs',(g*.066,hy+.055,hz+.15),(.03,.03,.045),F,c,k=.03); q('bs',(g*.052,hy+.1,hz-.005),(g*.075,hy+.225,hz+.0),.034,.008,F,c,k=.02); e('bs',(g*.058,hy+.16,hz+.022),(.014,.05,.01),F,koyu,k=.008); e('bs',(g*.036,hy-.21,hz+.462),(.026,.03,.03),F,c2 if tr else '#33241d',k=.02); e('bs',(g*.042,hy-.212,hz+.492),(.011,.016,.012),0,'#0d0908',k=.004)
    q('by',(0,y+.08,.5),(0,y+.46,.82),.225,.155,F,c,k=.14); q('by',(0,y+.46,.82),(0,y+.74,1.0),.155,.112,F,c,k=.1); q('by',(0,y+.3,.36),(0,y+.86,.9),.085,.06,F,c,k=.1)
    e('bs',(0,hy+.035,hz+.02),(.088,.105,.135),F,c,k=.06); q('bs',(0,hy+.02,hz+.1),(0,hy-.17,hz+.4),.08,.055,F,c,k=.05); q('bs',(0,hy+.075,hz+.12),(0,hy-.1,hz+.4),.04,.032,F,c,k=.04); e('bs',(0,hy-.225,hz+.44),(.056,.056,.066),F,c2 if tr else '#3a2a22',k=.04); e('bs',(0,hy-.275,hz+.41),(.042,.032,.055),F,c2 if tr else '#33241d',k=.02)
    yl=c2 if tr==0 else '#a06c40'
    for i in range(13): # yele: boynun sağına dökülen tutamlar
        t=i/12; p=V(0,y+.40+.50*t,.36+.56*t); sg=1; Z.horn('by' if t<.86 else 'bs',[p+V(0,.03,0),p+V(sg*.085,.0,.0),p+V(sg*.15,-.1-.05*(i%2),-.01),p+V(sg*.165,-.24-.05*((i*7)%3),-.02+.02*((i*5)%3-1))],.036,.008,5,yl,n=5)
    for i in range(4): Z.horn('bs',[(0,hy+.12,hz-.03),((i-1.5)*.018,hy+.13,hz+.07),((i-1.5)*.034,hy+.07,hz+.16+.02*(i%2)),((i-1.5)*.04,hy-.01,hz+.2+.015*(i%2))],.024,.006,5,yl,n=5)
def binek(Z,tr):
    cm=tr==1; c=['#4b382e','#b0946c','#7c5038'][tr]; c2=['#201a18','#7d6244','#a87c54'][tr]; y=1.28 if not cm else 1.5
    HB2=dict(gv=(0,y,0),by=(0,y+.18,.62),bs=(0,y+.78,1.0) if not cm else (0,y+.72,1.28),ky=(0,y+.1,-.72)); [Z.bone(k,None if k=='gv' else ('by' if k=='bs' else 'gv'),HB2[k]) for k in('gv','by','bs','ky')]
    for s in SD:
        g=SG[s]*.19
        for e,z in(('o',.5),('a',-.55)): zz=z+(-.0 if e=='o' else -.05); Z.bone(e+'1'+s,'gv',(g,y-.12,z)); Z.bone(e+'2'+s,e+'1'+s,(g,y*.48,zz)); Z.bone(e+'3'+s,e+'2'+s,(g,.16,zz+(0 if e=='o' else -.04)))
    if not cm: atgovde(Z,tr,c,c2,y,HB2)
    else:
        F=5; Z.ell('gv',(0,y,.42),(.29,.36,.38),F,c,k=.2); Z.ell('gv',(0,y+.02,-.05),(.3,.34,.55),F,c,k=.2); Z.ell('gv',(0,y+.05,-.58),(.31,.35,.36),F,c,k=.2)
        if cm: Z.ell('gv',(0,y+.36,-.28),(.2,.26,.3),F,c,k=.2); Z.cone('by',(0,y-.02,.7),(0,y+.12,1.08),.2,.15,F,c,k=.15); Z.cone('by',(0,y+.12,1.08),(0,y+.66,1.24),.15,.11,F,c,k=.12)
        else: Z.cone('by',(0,y+.12,.55),(0,y+.68,.95),.27,.16,F,c,k=.2)
        hy=HB2['bs'][1]; hz=HB2['bs'][2]; Z.ell('bs',(0,hy+.02,hz+.07),(.115,.14,.17),F,c,k=.08); Z.cone('bs',(0,hy-.02,hz+.15),(0,hy-.16 if not cm else hy-.06,hz+.46),.1,.075,F,c,k=.08); Z.ell('bs',(0,hy-.18 if not cm else hy-.08,hz+.48),(.075,.07,.07),F,c2 if tr!=0 else '#3a2a22',k=.05)
        for s in SD:
            g=SG[s]
            for e in'oa': 
                a,b,d=Z.h(e+'1'+s),Z.h(e+'2'+s),Z.h(e+'3'+s); Z.cone(e+'1'+s,a+V(0,.06,0),b,.17 if e=='o' else .2,.085,F,c,k=.12); Z.cone(e+'2'+s,b,d,.078,.055,F,c if cm else c2,k=.04); Z.cone(e+'3'+s,d,d+V(0,-.08,.03),.06,.075,F if tr==2 else 6,c2 if tr!=2 else '#c98a50',k=.03)
            Z.cone('bs',(g*.07,hy+.13,hz+.02),(g*.085,hy+.27,hz+.0),.04,.012,F,c,k=.02)
        if not cm: Z.cone('by',(0,y+.42,.36),(0,y+.9,.78),.085,.075,F,c2 if tr==0 else '#a06c40',k=.03); Z.cone('bs',(0,hy+.12,hz-.1),(0,hy+.16,hz+.12),.07,.045,F,c2 if tr==0 else '#a06c40',k=.02)
    hy=HB2['bs'][1]; hz=HB2['bs'][2]
    # örtü, eyer
    sc=['#3a4656','#a8452c','#5f8a45'][tr]; Z.ell('gv',(0,y+.06,-.1),(.335,.37,.42),11,sc,k=.02,em=BOY); Z.ell('gv',(0,y+.37+(.24 if cm else 0),-.1 if not cm else -.22),(.2,.09,.28),10,'#5a3a24',k=.04)
    if tr==0: Z.ell('gv',(0,y+.1,.47),(.272,.27,.315),8,'#8b9198',k=.03); Z.cone('bs',(0,hy+.07,hz+.12),(0,hy-.08,hz+.42),.108,.08,9,STL,k=.02)
    return y,hy,hz,c2
def atkuyruk(Z,tr,y,hy,hz,c2):
    if tr==1: Z.horn('ky',[(0,y+.12,-.92),(0,y-.1,-1.05),(0,y-.45,-1.08)],.04,.03,5,'#b48c56',n=5); Z.ell
    else:
        for i in range(7): t=i/6-.5; Z.horn('ky',[(0,y+.2,-.84),(t*.06,y+.1,-1.0),(t*.17,y-.3+.05*(i%2),-1.13-.03*(i%3)),(t*.2,y-.72-.09*((i*3)%4),-1.08-.04*(i%2))],.052,.008,5,c2 if tr==0 else '#a06c40',n=7)
    for g in(-1,1): # dizgin
        Z.horn('bs',[(g*.1,hy-.1,hz+.38),(g*.13,hy+.0,hz+.1)] if tr==1 else [(g*.064,hy-.13,hz+.35),(g*.088,hy-.03,hz+.17),(g*.092,hy+.09,hz+.0)],.012,.012,10,'#3a261a',n=4);
        if tr!=1: Z.horn('bs',[(0,hy-.075,hz+.375),(g*.045,hy-.095,hz+.365),(g*.064,hy-.13,hz+.35)],.012,.012,10,'#3a261a',n=4); Z.horn('by',[(g*(.13 if tr==1 else .07),hy-(.05 if tr==1 else .15),hz+(.1 if tr==1 else .33)),(g*.2,y+.55,.62),(g*.1,y+.62,.28)],.012,.012,10,'#3a261a',n=4)
def atli(tr):
    Z=Ask(None,.008); y,hy,hz,c2=None,None,None,None
    for k in OR: Z.bone(k,None,BP[k])
    for k in('sil','kal','p1','p2'): Z.bone(k,None,(0,0,0))
    y,hy,hz,c2=binek(Z,tr); v,f=Z.mesh(.034 if not __import__('os').environ.get('DETAY') else .017,2600 if not __import__('os').environ.get('DETAY') else 7000); Z.skin(v,f); at0=Z.P; Z.P=[]; govde(Z,tr,'cav'); v,f=Z.mesh(.026,2200); Z.skin(v,f); atkuyruk(Z,tr,y,hy,hz,c2); basl(Z,tr,'cav'); ayrinti(Z,tr,'cav'); [Z.kutu('bs',(g*.1,hy+.05,hz+.17),(.012,.02,.024),0,'#120d0b') for g in(-1,1)]; silah(Z,tr,'cav'); pel(Z,tr,'cav',.7)
    sad=y+.5+(.22 if tr==1 else 0); hb={b[0]:(b[1],b[2]) for b in Z.B}
    def fn(cl,t):
        P={}; mv=V(0,0,0); ol=cl=='ol'
        def leg(e,s,ph,A,K,off=0): w=sin(TAU*(t+ph)); w2=max(0,sin(TAU*(t+ph)+1.4)); P[e+'1'+s]=rx(-A*w+off); P[e+'2'+s]=rx((K*w2) if e=='o' else (-K*.0+K*w2)); P[e+'3'+s]=rx(.5*K*w2)
        if cl=='yur': [leg(e,s,p,.38,.75) for e,s,p in(('o','L',0),('a','R',.25*0+.05),('o','R',.5),('a','L',.55))]; mv=V(0,.025*sin(2*TAU*t),0); P['by']=rx(.07*sin(2*TAU*t+1)); P['bs']=rx(-.05*sin(2*TAU*t)); P['gv']=rx(.012*sin(2*TAU*t))@rz(.02*sin(TAU*t))
        elif cl=='kos': [leg(e,s,p,.85,1.35) for e,s,p in(('o','L',0),('o','R',.12),('a','L',.5),('a','R',.6))]; mv=V(0,.1*sin(TAU*t+.6),0); P['gv']=rx(.09*sin(TAU*t+2)); P['by']=rx(.22+.14*sin(TAU*t)); P['bs']=rx(-.12-.08*sin(TAU*t)); P['ky']=rx(.75+.15*sin(TAU*t))
        elif cl in('dur','haz'): P['by']=rx(.04*sin(TAU*t)); P['bs']=rx(.06*sin(TAU*t+1))@ry(.1*sin(TAU*t)); P['ky']=rz(.15*sin(TAU*2*t)); P['o1L']=rx(-.12); P['o2L']=rx(.22)
        elif cl=='sal': r=float(kf(t,(0,0),(.32,1),(.5,.15),(1,0))); P['gv']=rx(-.3*r); P['by']=rx(-.12*r); mv=V(0,.12*r,-.05*r); [P.update({'o1'+s:rx(-.95*r*(1 if s=='L' else .8)),'o2'+s:rx(1.5*r),'a1'+s:rx(.3*r)}) for s in SD]
        elif cl=='vur': r=float(kf(t,(0,0),(.3,1),(1,0))); P['by']=rx(-.2*r); P['gv']=rx(-.05*r)
        elif ol:
            r=float(kf(t,(0,0),(.7,1))); P['gv']=rz(1.42*r); mv=V(-.35*r,-(y-.33)*r,0); P['by']=rx(-.25*r)@ry(0); [P.update({e+'1'+s:rx((-.55 if e=='o' else .45)*r),e+'2'+s:rx(.9*r)}) for e in'oa' for s in SD]
        S={}
        for n,(pa,h) in hb.items():
            if n in('gv','by','bs','ky') or n[1:2] in('1','2','3') and n[0] in'oa' and len(n)==3:
                M=piv(P.get(n,np.eye(3)),h); 
                if n=='gv': M=Tr(mv)@M; S[n]=M
                else: S[n]=S[Z.B[pa][0]]@M
        cc={'dur':'Idle_Loop','haz':'Sword_Idle','yur':'Idle_Loop','kos':'Idle_Loop','sal':'Sword_Attack','vur':'Hit_Chest','ol':'Idle_Loop'}[cl]; d=ual.dur(cc); U=poz(cc,min(t*d,d-1e-4)); hp=at(U,'hips',V(0,.92,0)); B=S['gv']@Tr(V(0,sad-.92,-.1 if tr!=1 else -.22)); 
        lean=.22 if cl=='kos' else 0; Hi=np.eye(4)
        for k in('hips','sp1','sp2','sp3','nk','hd','uaL','faL','haL','uaR','faR','haR'): 
            rel=U[k].copy(); rel[:3,3]-=hp-V(0,.92,0); q0=np.linalg.inv(np.block([[ry(0),np.zeros((3,1))],[np.zeros((1,3)),np.eye(1)]])); fl=piv(rx(lean*{'hips':0,'sp1':.4,'sp2':.7}.get(k,1)),V(0,.95,0)); S[k]=B@fl@rel
        S['hips']=B.copy(); G3=B[:3,:3]
        if ol: r=float(kf(t,(.1,0),(.75,1))); ex=Tr(V(-.5*r,.05*r,.25*r))@piv(rz(.12*r),V(0,1,0)); [S.update({k:ex@S[k]}) for k in('hips','sp1','sp2','sp3','nk','hd','uaL','faL','haL','uaR','faR','haR')]
        for s in SD: g=SG[s]; bacak(S,s,(S['gv']@np.append(V(g*.38,y-.38+(.2 if tr==1 else 0),.18 if tr!=1 else .06),1))[:3],G3@V(g*.55,.1,1)); S['ft'+s][:3,:3]=G3; S['ft'+s][:3,3]=at(S,'sh'+s,BP['ft'+s])-G3@BP['ft'+s]
        c3=S['sp3']; w=lambda *p:(c3@np.append(V(*p),1))[:3]; hl=kol(S,'L',w(.26,1.08,.3),G3@V(.9,-.8,-.2)); m=at(S,'faL',V(.66,1.44,-.07)); S['kal']=bak(m+G3@V(.07,.05,.05),G3@V(.95,.0,.55),G3@V(0,1,0))
        if tr==1:
            if cl=='sal': g=float(kf(t,(0,0),(.32,1),(.46,0))); b=float(kf(t,(.32,0),(.48,1),(.62,1),(1,0))); hr=kol(S,'R',w(-.28,1.2,.05-.2*g+.45*b),G3@V(-.8,-.6,-.6)); S['sil']=bak(hr,V(.08,-.28,1))
            else: k2=cl=='kos'; hr=kol(S,'R',w(-.3,1.12,.22),G3@V(-.8,-.8,-.4)); S['sil']=bak(hr,G3@(V(.04,.15,1) if k2 else V(-.12,1,.3)),G3@(V(0,1,0) if k2 else V(0,0,1)))
        elif cl!='sal' and not ol: hr=kol(S,'R',w(-.36,1.1+.04*sin(TAU*t),.24),G3@V(-.8,-.8,-.4))
        pelerin(S,t,{'kos':1.1,'yur':.4}.get(cl,.05),1); return S
    return bit(Z,{**KL,'yur':(1.1,1),'kos':(.55,1),'ol':(1.6,0),'sal':(1.4,0)},fn,18)
if __name__=='__main__':
    for a in sys.argv[1:]:
        tr=int(a[0]); tp=a[1:]; Z,an,me=atli(tr) if tp=='cav' else yurur(tr,tp); write(f'../out/u{a}.bin',Z.merge(),an,me)
