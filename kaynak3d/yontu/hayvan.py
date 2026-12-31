# vaha hayvanları: yaban domuzu, kurt, ayı (kendi yontumuz)
import sys,os
from asker import *
DT=os.environ.get('DETAY')
def top(Z,b,c,r,m,col): # pürüzsüz küre (göz)
    v=[V(np.cos(j/12*TAU)*np.sin(i/8*np.pi),np.cos(i/8*np.pi),np.sin(j/12*TAU)*np.sin(i/8*np.pi)) for i in range(9) for j in range(12)]; N=np.array(v); f=[]
    for i in range(8):
        for j in range(12): a,b1=i*12+j,i*12+(j+1)%12; f+=[(a,b1,a+12),(b1,b1+12,a+12)]
    k=[q[0] for q in Z.B].index(b); n=len(N); bi=np.zeros((n,3),int); bi[:,0]=k; bw=np.zeros((n,3)); bw[:,0]=1; f=np.array(f); P=N*r+c; q=np.cross(P[f[:,1]]-P[f[:,0]],P[f[:,2]]-P[f[:,0]]); f=f if (q*N[f].mean(1)).sum()>0 else f[:,::-1]; Z.add(P,f,N,np.tile(hx(col),(n,1)),np.ones(n),np.full(n,float(m)),bi,bw,np.zeros(n))
H={ # y: omuz yüksekliği, L: gövde yarı boy, r: kalınlık, c: post, c2: yele/koyu, k: kafa boyu
 'yaban':dict(y=.74,L=.5,r=.3,c='#5e4a3a',c2='#2e241e',kh=.0,kz=.42,bs=.2,bu=.34,bac=.07,ky=.22),
 'kurt':dict(y=.82,L=.56,r=.21,c='#7d7f86',c2='#3f4248',kh=.2,kz=.42,bs=.15,bu=.26,bac=.06,ky=.5),
 'ayi':dict(y=1.02,L=.66,r=.42,c='#5a3d28',c2='#33221a',kh=.1,kz=.5,bs=.24,bu=.24,bac=.14,ky=.1)}
def yap(n):
    p=H[n]; Z=Ask(None,.008); y,L,r=p['y'],p['L'],p['r']; F=5; c,c2=p['c'],p['c2']
    HB=dict(gv=(0,y,0),by=(0,y+.05,L*.75),bs=(0,y+.08+p['kh'],L+p['kz']*.45),ky=(0,y+.08,-L)); [Z.bone(k,None if k=='gv' else ('by' if k=='bs' else 'gv'),HB[k]) for k in('gv','by','bs','ky')]
    w=r*.62
    for s in SD:
        g=SG[s]*w
        for e,z in(('o',L*.72),('a',-L*.78)): Z.bone(e+'1'+s,'gv',(g,y-.05,z)); Z.bone(e+'2'+s,e+'1'+s,(g,y*.45,z+(.02 if e=='o' else -.06))); Z.bone(e+'3'+s,e+'2'+s,(g,.09,z+(0 if e=='o' else -.03)))
    Z.ell('gv',(0,y+(.06 if n!='kurt' else .02),L*.55),(r*1.0,r*1.12,L*.5),F,c,k=.15); Z.ell('gv',(0,y,0),(r*.92,r*.95,L*.7),F,c,k=.15); Z.ell('gv',(0,y+(.04 if n=='ayi' else -.02),-L*.62),(r*.95,r*1.0,L*.42),F,c,k=.15)
    bh=V(*HB['bs']); Z.cone('by',(0,y+.05,L*.7),bh-V(0,.02,.05),r*.82,p['bs']*.95,F,c,k=.12); b=p['bs']; Z.ell('bs',bh+V(0,.02,.04),(b*.85,b*.85,b*1.0),F,c,k=.06); u=p['bu']; Z.cone('bs',bh+V(0,-.03,b*.6),bh+V(0,-.07,b*.6+u),b*.58,b*.4 if n!='kurt' else b*.3,F,c if n!='ayi' else '#7a583c',k=.05); Z.ell('bs',bh+V(0,-.06,b*.6+u+.02),(b*.32,b*.26,.045),0,'#1c1513' if n!='yaban' else '#6e4d48',k=.02)
    for s in SD:
        g=SG[s]; Z.cone('bs',bh+V(g*b*.55,b*.55,-.02),bh+V(g*b*.75,b*(1.35 if n!='ayi' else 1.05),-.03),b*.32,.02 if n!='ayi' else b*.22,F,c2 if n!='ayi' else c,k=.03)
        for e in'oa': a,m,d=Z.h(e+'1'+s),Z.h(e+'2'+s),Z.h(e+'3'+s); q=p['bac']; Z.cone(e+'1'+s,a+V(0,.03,0),m,q*(2.0 if e=='o' else 2.4),q*1.15,F,c,k=.08); Z.cone(e+'2'+s,m,d,q*1.1,q*.8,F,c2 if n!='ayi' else c,k=.03); Z.ell(e+'3'+s,d+V(0,-.03,.05),(q*1.1,.055,q*1.5),F if n!='yaban' else 6,c2,k=.03)
    if n=='yaban': Z.cone('gv',(0,y+r*1.05,L*.8),(0,y+r*.85,-L*.5),.07,.04,F,c2,k=.05); Z.cone('by',(0,y+r*.95,L*.8),bh+V(0,b*.75,-.05),.07,.05,F,c2,k=.04)
    if n=='kurt': Z.ell('by',(0,y+.06,L*.85),(r*1.05,r*1.2,.2),F,'#a7a7a8',k=.08); Z.cone('ky',(0,y+.08,-L-.02),(0,y-.28,-L-.42),.075,.05,F,c2,k=.05)
    if n=='ayi': Z.ell('gv',(0,y+r*.8,L*.5),(r*.7,r*.5,.3),F,c,k=.12); Z.ell('ky',(0,y+.12,-L-.18),(.07,.07,.07),F,c,k=.04)
    if DT: # kas, omuz, yanak, kaş, ayak parmağı
        for s in SD:
            g=SG[s]; q=p['bac']; Z.ell('gv',(g*r*.5,y-.02,L*.72),(q*1.5,r*.95,q*2.3),F,c,k=.09); Z.ell('gv',(g*r*.5,y-.02,-L*.74),(q*1.6,r*.98,q*2.7),F,c,k=.1); Z.ell('bs',bh+V(g*b*.52,-b*.18,b*.05),(b*.42,b*.5,b*.5),F,c if n!='kurt' else '#b9b9ba',k=.05); Z.ell('bs',bh+V(g*b*.42,b*.5,b*.55),(b*.24,b*.13,b*.26),F,c2 if n=='kurt' else c,k=.03)
            for e in'oa':
                a,m,d=Z.h(e+'1'+s),Z.h(e+'2'+s),Z.h(e+'3'+s); Z.ell(e+'2'+s,m+V(0,.01,-.01 if e=='a' else .01),(q*1.12,q*1.2,q*1.2),F,c if n=='ayi' else c2,k=.03)
                if e=='a' and n!='ayi': Z.ell(e+'2'+s,m+V(0,-.02,-q*1.1),(q*.55,q*.9,q*.6),F,c2,k=.03)
                if n!='yaban': [Z.ell(e+'3'+s,d+V(j*q*.62,-.045,.05+q*1.15-abs(j)*q*.25),(q*.36,.04,q*.55),F,c2,k=.012) for j in(-1,-.33,.33,1)]
                else: [Z.ell(e+'3'+s,d+V(j*q*.45,-.05,.05+q*.9),(q*.42,.045,q*.8),6,'#1d1714',k=.006) for j in(-1,1)]
        Z.ell('bs',bh+V(0,-b*.42,b*.6+u*.45),(b*.3,b*.16,u*.55),F,c2 if n!='kurt' else '#c4c4c4',k=.02)
        for g in(-1,1): Z.ell('bs',bh+V(g*b*.13,-.055,b*.6+u+.055),(b*.06,b*.07,.02),0,'#050404',k=.004)
    v,f=Z.mesh((.026 if n!='ayi' else .034)*(.55 if DT else 1),1500 if not DT else 5200); Z.skin(v,f)
    if DT:
        R=np.random.default_rng(3); SK={'kurt':[('#5b5e66',.085,95),('#b5b5b6',.07,24)],'yaban':[(c2,.12,46)],'ayi':[('#4c3220',.085,60)]}[n]
        for cc,uz,ad in SK: # sırt ve boyun tutamları
            for i in range(ad):
                t=R.random(); a=(R.random()-.5)*(1.5 if n!='yaban' else .5)+(0 if cc!='#b5b5b6' else np.pi); q0=V(0,y+.02,L*(.95-1.5*t)) ; rr=r*(1.02 if n!='kurt' else .98)*(1.05-.12*t); n_=V(np.sin(a),np.cos(a),0); o=q0+n_*rr*.97; Z.horn('gv' if t>.18 else 'by',[o,o+n_*uz*(.42 if n=='yaban' else .2)+V(0,0,-uz*.5),o+n_*uz*(.5 if n=='yaban' else .16)+V(0,-.01,-uz*1.25)],.026 if n!='kurt' else .02,.004,5,cc,n=4)
    if n=='yaban': Z.horn('ky',[(0,y+.1,-L-.05),(0,y+.12,-L-.18),(0,y+.0,-L-.24)],.015,.01,5,c2,n=4)
    for g in(-1,1):
        if DT:
            ez=bh+V(g*b*(.5 if n=='ayi' else .56 if n=='kurt' else .60),b*(.30 if n!='kurt' else .34),b*(.80 if n=='ayi' else .78 if n=='kurt' else .74)); er=.03 if n=='ayi' else .023; top(Z,'bs',ez,er,0,'#ffb038' if n=='kurt' else '#1a0f0a'); top(Z,'bs',ez+V(g*er*.42,er*.08,er*.62),er*.55,0,'#060404')
        else: Z.kutu('bs',bh+V(g*b*.5,b*.28,b*.72),(.016,.014,.012),0,'#ffb038' if n=='kurt' else '#120c0a')
        if n=='yaban': Z.horn('bs',[bh+V(g*b*.36,-.1,b*.6+u*.8),bh+V(g*b*.62,-.06,b*.6+u*.95),bh+V(g*b*.6,.06,b*.6+u)],.024,.006,6,'#efe4c8',n=5)
        if n=='ayi':
            for s in SD:
                for j in(-1,0,1): d=Z.h('o3'+s); Z.horn('o3'+s,[d+V(j*.06,-.04,.2),d+V(j*.065,-.07,.29)],.016,.004,6,'#d8ccb0',n=4) if g>0 else 0
    pr={k:(q,h) for k,q,h in Z.B}
    def fn(cl,t):
        P={}; mv=V(0,0,0)
        def leg(e,s,ph,A,K): w=sin(TAU*(t+ph)); w2=max(0,sin(TAU*(t+ph)+1.4)); P[e+'1'+s]=rx(-A*w); P[e+'2'+s]=rx(K*w2); P[e+'3'+s]=rx(-.4*K*w2)
        if cl=='yur': [leg(e,s,q,.36,.6) for e,s,q in(('o','L',0),('a','R',.05),('o','R',.5),('a','L',.55))]; mv=V(0,.02*sin(2*TAU*t),0); P['by']=rx(.06*sin(2*TAU*t)); P['ky']=rz(.15*sin(TAU*t))
        elif cl=='kos': [leg(e,s,q,.8,1.1) for e,s,q in(('o','L',0),('o','R',.12),('a','L',.5),('a','R',.6))]; mv=V(0,.07*sin(TAU*t+.6),0); P['gv']=rx(.12*sin(TAU*t+2)); P['by']=rx(.12+.1*sin(TAU*t)); P['bs']=rx(-.1); P['ky']=rx(.6)
        elif cl in('dur','haz'): k=1 if cl=='dur' else 1.6; P['by']=rx((.05 if cl=='dur' else .22)+.04*k*sin(TAU*t)); P['bs']=rx((-.02 if cl=='dur' else -.2)+.05*sin(TAU*t+1))@ry(.14*sin(TAU*t)*(cl=='dur')); P['ky']=rz(.2*sin(TAU*2*t))
        elif cl=='sal':
            r_=float(kf(t,(0,0),(.32,1),(.5,-.6),(.7,-.3),(1,0))); 
            if n=='ayi': P['gv']=rx(-.75*max(0,r_)+.1*min(0,r_)); mv=V(0,.3*max(0,r_),-.1*r_); [P.update({'o1'+s:rx(-1.1*max(0,r_)-.5*max(0,-r_)*(s=='L')),'o2'+s:rx(.5*max(0,r_)),'a1'+s:rx(.7*max(0,r_))}) for s in SD]; P['by']=rx(.2*r_); P['bs']=rx(-.2*r_)
            else: P['gv']=rx(.08*r_); mv=V(0,.05*abs(r_),-.35*r_); P['by']=rx(.35*r_); P['bs']=rx(-.35*r_ if n=='kurt' else .4*r_-.5*max(0,-r_)); [P.update({'o1'+s:rx(-.4*r_),'a1'+s:rx(.4*r_)}) for s in SD]
        elif cl=='vur': r_=float(kf(t,(0,0),(.3,1),(1,0))); P['by']=rx(-.25*r_); P['gv']=rz(.08*r_)
        elif cl=='ol': r_=float(kf(t,(0,0),(.55,1))); P['gv']=rz(1.45*r_); mv=V(-.2*r_,-(y-r*.8)*r_,0); P['by']=rx(.15*r_); [P.update({e+'1'+s:rx((-.4 if e=='o' else .35)*r_),e+'2'+s:rx(.5*r_)}) for e in'oa' for s in SD]
        S={}
        for k,(q,h) in pr.items(): M=piv(P.get(k,np.eye(3)),h); S[k]=Tr(mv)@M if k=='gv' else S[Z.B[q][0]]@M
        return S
    return bit(Z,{**KL,'yur':(1.0,1),'kos':(.5,1),'haz':(1.4,1),'sal':(1.2,0),'ol':(1.3,0)},fn,18)
if __name__=='__main__':
    for a in sys.argv[1:]: Z,an,me=yap(a); write(f'{os.environ.get("CIKTI","../out")}/h{a}.bin',Z.merge(),an,me)
