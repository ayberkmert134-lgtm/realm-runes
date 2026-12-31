# Poly Haven "Treasure Chest" (CC0, Rico Cilliers) → oyun sandığı + süs parçaları + hazine. çıktı out/sandik.bin
import sys,json,struct,gzip; sys.path.insert(0,'/home/claude/k3/bl')
import numpy as np; from pis import sade,nrm
K='/home/claude/dis/sandik/'; J=json.load(open(K+'c.gltf')); B=open(K+'treasure_chest.bin','rb').read()
def acc(i): a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; k={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]; return np.frombuffer(B,{5126:'<f4',5123:'<u2',5125:'<u4'}[a['componentType']],a['count']*k,v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,k)
G={}; TAU=2*np.pi; V=lambda *a:np.array(a,float)
for n,ad,hed in zip(J['nodes'],['govde','kapak','kulpl','kulpr','kilit'],[8200,6800,420,420,900]):
    p=J['meshes'][n['mesh']]['primitives'][0]; P,N,U=[acc(p['attributes'][k]).astype(float) for k in('POSITION','NORMAL','TEXCOORD_0')]; F=acc(p['indices']).reshape(-1,3).astype('u4'); t0=len(F)
    if t0>hed: d=np.zeros(F.size,'u4'); r=sade(d,F.ravel().copy(),P,np.c_[N,U],np.r_[[.25]*3,[1.2]*2],hed*3,.02); F=d[:r].reshape(-1,3)
    q=np.unique(F); m=np.zeros(len(P),int); m[q]=np.arange(len(q)); G[ad]=dict(p=P[q],n=N[q],u=U[q],i=m[F]); print(ad,t0,'→',len(F),P.min(0).round(3),P.max(0).round(3),n['translation'])
# ---- süsler: renkli köşe, c=renk, mr=(metal,pürüz,ışık)
class S:
    def __init__(s): s.P=[];s.N=[];s.C=[];s.M=[];s.I=[];s.n=0
    def ek(s,P,F,c,me,ro,em=0,N=None,duz=False):
        P=np.array(P,float); F=np.array(F,int)
        if duz: P=P[F].reshape(-1,3); F=np.arange(len(P)).reshape(-1,3); N=np.repeat(nrm(np.cross(P[1::3]-P[::3],P[2::3]-P[::3])),3,0)
        elif N is None: f=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]); N=np.zeros_like(P); [np.add.at(N,F[:,j],f) for j in range(3)]; N=nrm(N)
        c=np.array([int(c[i:i+2],16) for i in(1,3,5)])/255.; s.P.append(P); s.N.append(N); s.C.append(np.tile(c,(len(P),1))); s.M.append(np.tile([me,ro,em],(len(P),1))); s.I.append(F+s.n); s.n+=len(P)
    def boru(s,yol,r,c,me,ro,em=0,n=8,yas=1.,up=None):
        yol=np.array(yol,float); m=len(yol); t=nrm(np.gradient(yol,axis=0)); u=np.array(up if up is not None else ([0,0,1.] if abs(t[0][2])<.8 else [0,1.,0])); P=[];
        for i in range(m): a=nrm(np.cross(t[i],u)); b=np.cross(a,t[i]); u=b; k=np.arange(n)/n*TAU; P.append(yol[i]+r[i]*(np.cos(k)[:,None]*a+np.sin(k)[:,None]*b*yas))
        P=np.concatenate(P+[yol[:1],yol[-1:]]); F=[]
        for i in range(m-1):
            for k in range(n): a,b=i*n+k,i*n+(k+1)%n; F+=[(a,b,a+n),(b,b+n,a+n)]
        F+=[(m*n,(k+1)%n,k) for k in range(n)]+[(m*n+1,(m-1)*n+k,(m-1)*n+(k+1)%n) for k in range(n)]; f=np.array(F); v=P[f]; hac=(v[:,0]*np.cross(v[:,1],v[:,2])).sum(); s.ek(P,f if hac>0 else f[:,::-1],c,me,ro,em)
    def torna(s,pr,o,eks,c,me,ro,em=0,n=20,duz=False,yas=1.): # pr:(r,h) eksen boyunca
        eks=nrm(np.array(eks,float)); a=nrm(np.cross(eks,[0,0,1.] if abs(eks[2])<.8 else [1.,0,0])); b=np.cross(eks,a); k=np.arange(n)/n*TAU; P=[o+eks*h+r*(np.cos(k)[:,None]*a+np.sin(k)[:,None]*b*yas) for r,h in pr]; F=[]
        for i in range(len(pr)-1):
            for j in range(n): x,y=i*n+j,i*n+(j+1)%n; F+=[(x,y,x+n),(y,y+n,x+n)]
        P=np.concatenate(P); f=np.array(F); v=P[f]; fn=np.cross(v[:,1]-v[:,0],v[:,2]-v[:,0]); ok=(fn**2).sum(1)>1e-14; f=f[ok]; s.ek(P,f,c,me,ro,em,duz=duz)
    def kristal(s,o,yon,L,r,c,em=.5,n=6): s.torna([(0,-.02),(r*.72,0),(r,L*.32),(r*.72,L*.74),(0,L)],np.array(o,float),yon,c,.05,.12,em,n=n,duz=True)
    def son(s): 
        d=dict(p=np.concatenate(s.P),n=np.concatenate(s.N),c=np.concatenate(s.C),m=np.concatenate(s.M),i=np.concatenate(s.I)); return d
ALT='#d9a43a'; DEM='#8b929a'
# kapak yüzeyi (menteşe yereli): th 0 ön dudak → pi arka; x boyunca
LY,LZ=.196,.519
def kap(x,th,h=0): o=V(x,LY*np.sin(th)**.9 if np.sin(th)>0 else 0,LZ/2+LZ/2*np.cos(th)); n=nrm(V(0,np.sin(th)*LZ/2,np.cos(th)*LY)); return o+n*h,n
def tac_yap(): # sandık parçaları kapağa bağlı → 'k_', gövdeye bağlı → 'g_'
    def mad(col=ALT,r=.066,gem=1): # madalyon
        s=S(); o,n=kap(0,.62,.004); s.torna([(0,-.01),(r*1.28,-.01),(r*1.34,.004),(r*1.22,.014),(r*1.06,.016),(r*.98,.008),(r*.9,.006),(0,.006)],o,n,col,1,.32,n=32)
        for i in range(12): a=i/12*TAU; e1=V(1,0,0); e2=np.cross(n,e1); p=o+n*.013+(np.cos(a)*e1+np.sin(a)*e2)*r*1.14; s.torna([(0,.006),(.0045,.004),(.0062,0),(0,-.002)][::-1],p,n,col,1,.25,n=8)
        if gem: s.torna([(r*.86,.004),(r*.80,.016),(r*.55,.030),(r*.28,.036),(0,.037)],o,n,'#ffffff',.0,.06,1,n=12,duz=True)
        return s
    G['k_mad']=mad().son()
    s=S() # kanatlar: kapak yüzeyine yatan, uçları kalkık tüyler
    for g in(-1,1):
        for j in range(9):
            t=j/8; L=.30-.16*t; a=.95-1.25*t; yol=[];r=[]
            for i in range(7): u=i/6; x=g*(.085+L*u*np.cos(a*.75)); th=.62+(L*u*np.sin(a*.75)+.05*u*u*(1-t))*3.1; o,n=kap(np.clip(x,-.52,.52),np.clip(th,.05,2.2),.014+.010*(8-j)/8+.05*u**3); yol.append(o); r.append(.021*np.sin(np.pi*min(1,.18+u*.80))**.8*(1-.25*t)+.002)
            s.boru(yol,r,DEM,1,.34,n=8,yas=.28,up=V(0,.7,.7))
        o,n=kap(g*.10,.70,.02); s.torna([(.034,-.005),(.034,.004),(.022,.018),(0,.022)],o,n,DEM,1,.3,n=16)
    G['k_kan']=s.son()
    s=S() # geyik boynuzu
    for g in(-1,1):
        ana=[V(g*.06,.07,.50),V(g*.15,.13,.52),V(g*.27,.17,.50),V(g*.38,.23,.44),V(g*.45,.33,.40),V(g*.46,.43,.40)]; ip=np.linspace(0,5,16); A=np.array([[np.interp(q,range(6),[p[k] for p in ana]) for k in range(3)] for q in ip]); from scipy.ndimage import gaussian_filter1d as gf; A=gf(A,1.2,axis=0,mode='nearest'); s.boru(A,np.linspace(.021,.006,16),'#7a5c3c',0,.75,n=9)
        for q,d,L in((5,V(g*.1,.8,.5),.12),(8,V(g*-.15,.9,.35),.16),(11,V(g*.7,.6,.2),.13),(13,V(g*-.5,.8,.1),.12)): d=nrm(d); y=[A[q]+d*L*u+V(0,.03,0)*u*u for u in np.linspace(0,1,6)]; s.boru(y,np.linspace(.013,.003,6),'#7a5c3c',0,.7,n=7)
    G['k_boy']=s.son()
    rg=np.random.default_rng(4); s=S(); s2=S() # buz kristalleri
    for x in(-.42,.42):
        for th in(.5,2.5):
            for j in range(5): o,n=kap(x+rg.normal()*.03,th+rg.normal()*.12,-.01); d=nrm(n+V(np.sign(x)*.55,.5,0)+rg.normal(size=3)*.35); s.kristal(o,d,.07+.13*rg.random()*(1.2 if j==0 else .8),.018+.014*rg.random(),'#bfe6ff',.35)
    for i in range(26): a=rg.random()*TAU; x,z=.50*np.cos(a),.29*np.sin(a); m=max(abs(x)/.47,abs(z)/.26); s2.kristal((x/m,0.0,z/m),V(x*.8,.9,z*.9)+rg.normal(size=3)*.25,.04+.08*rg.random(),.014+.012*rg.random(),'#bfe6ff',.3)
    G['k_buz']=s.son(); G['g_buz']=s2.son()
    s=S(); s2=S() # ejder dikenleri ve pençeler
    for x in(-.44,-.16,.16,.44):
        for j,th in enumerate(np.linspace(.35,2.75,8)): o,n=kap(x,th,0); d=nrm(n+V(np.sign(x)*(.5 if abs(x)>.3 else 0),0,-.35)); L=.05+.05*np.sin(np.pi*j/7)+(.05 if abs(x)>.3 else 0); s.boru([o+d*L*u+V(0,0,-.02)*u*u for u in np.linspace(0,1,5)],[.017,.015,.011,.006,.0008],ALT,1,.3,n=6)
    for x in(-.45,.45):
        for z in(-.23,.23):
            for k in(-1,0,1): s2.boru([V(x+k*.03,.05,z+np.sign(z)*.03),V(x+k*.042,.055,z+np.sign(z)*.075),V(x+k*.05,.03,z+np.sign(z)*.11),V(x+k*.052,-.012,z+np.sign(z)*.122)],[.020,.018,.012,.001],ALT,1,.32,n=7)
    G['k_dik']=s.son(); G['g_dik']=s2.son()
    s=S(); o,n=kap(0,.62,.006); e1=V(1,0,0); e2=np.cross(n,e1) # güneş ışınları + hilal
    for i in range(16): a=i/16*TAU; d=np.cos(a)*e1+np.sin(a)*e2; L=.115 if i%2 else .165; w=np.cross(n,d); q=o+n*(.026+.02*max(0,-d[1])); P=[q+d*.075+w*.017,q+d*.075-w*.017,q+d*L+n*.012,q+d*.08+n*.016]; PP=np.array(P); F=[(0,3,1),(0,2,3),(3,2,1)]; F=[f if np.cross(PP[f[1]]-PP[f[0]],PP[f[2]]-PP[f[0]])@n>0 else f[::-1] for f in F]; s.ek(P,F,ALT,1,.28,duz=True)
    G['k_gun']=s.son()
    s=S(); a=np.linspace(-2.3,2.3,22); yol=[o+n*.044+(np.cos(q+2.4)*e1+np.sin(q+2.4)*e2)*.038 for q in a]; s.boru(yol,[.0125*np.cos(q/2.3*np.pi/2)**.7+.0008 for q in a],ALT,1,.22,n=8); G['k_hil']=s.son()
    s=S() # taç
    c0=V(0,LY-.004,LZ/2); s.torna([(.105,0),(.112,.004),(.112,.022),(.104,.026),(.098,.022),(.098,0)],c0,V(0,1,0),ALT,1,.25,n=40)
    for i in range(8): a=i/8*TAU; d=V(np.cos(a),0,np.sin(a)); s.boru([c0+d*.105+V(0,.02,0),c0+d*.112+V(0,.055,0),c0+d*(.124 if i%2 else .118)+V(0,.10 if i%2==0 else .075,0)],[.016,.011,.003],ALT,1,.25,n=7); s.torna([(0,.010),(.008,.005),(.010,0),(.006,-.008),(0,-.01)][::-1],c0+d*(.124 if i%2 else .118)+V(0,.108 if i%2==0 else .083,0),V(0,1,0),'#e8f0ff' if i%2 else ALT,.1 if i%2 else 1,.15,n=10); s.torna([(.009,0),(.007,.006),(0,.008)],c0+d*.111+V(0,.013,0),d,['#e0243a','#2f6be0'][i%2],0,.06,.25,n=8,duz=True)
    G['k_tac']=s.son()
    s=S(); [s.kristal(V(x,LY-.012,LZ/2+z),V(x*1.6,1,z),L,r,'#c8fbff',.9) for x,z,L,r in((0,0,.21,.034),(-.10,.02,.13,.024),(.10,-.02,.14,.025),(-.05,-.05,.10,.018),(.055,.05,.09,.017),(-.33,0,.10,.022),(.33,0,.11,.022))]; G['k_kri']=s.son()
    s=S(); s2=S() # deniz: yıldız, midye, yosun
    o,n=kap(-.24,.95,.004); e2=np.cross(n,e1)
    for i in range(5): a=i/5*TAU+.3; d=np.cos(a)*e1+np.sin(a)*e2; s.boru([o,o+d*.03+n*.008,o+d*.06+n*.006,o+d*.085],[.022,.018,.011,.002],'#e0683a',0,.8,n=7,yas=.6)
    for i in range(26): x=rg.uniform(-.43,.43); o,n=kap(x,rg.uniform(.2,2.7),-.002); q=.009+.012*rg.random(); s.torna([(q,0),(q*.72,q*1.1),(q*.42,q*1.15),(q*.34,q*.5),(0,q*.4)],o,n+rg.normal(size=3)*.2,'#cfc6b2',0,.85,n=8)
    for i in range(22): a=rg.random()*TAU; x,z=.5*np.cos(a),.3*np.sin(a); m=max(abs(x)/.485,abs(z)/.27); h=.10+.16*rg.random(); f=rg.random()*6; s2.boru([V(x/m+.012*np.sin(f+u*5),h*u,z/m+.012*np.cos(f+u*4)) for u in np.linspace(0,1,7)],[.004,.010,.011,.010,.008,.006,.001],'#3f8a55',0,.6,n=5,yas=.3)
    G['k_den']=s.son(); G['g_den']=s2.son()
    s=S() # kral zinciri: kapaktan sarkan zincir ve taşlar
    for x0,x1 in((-.36,-.12),(.12,.36)):
        for i in range(17): u=i/16; x=x0+(x1-x0)*u; y=-.035-.085*4*u*(1-u); a=i%2*np.pi/2; c=V(x,y,LZ+.012); k=np.arange(9)/8*TAU; ex=V(1,0,0); ey=V(0,np.cos(a),np.sin(a)); s.boru([c+ex*.0125*np.cos(q)+ey*.0075*np.sin(q) for q in k],[.0026]*9,ALT,1,.25,n=5)
        c=V((x0+x1)/2,-.150,LZ+.012); s.torna([(0,-.022),(.012,-.006),(.014,0),(.008,.012),(0,.014)],c,V(0,1,0),'#e0243a' if x0<0 else '#2f6be0',0,.05,.3,n=8,duz=True)
    G['k_zin']=s.son()
tac_yap()
# ---- hazine
def sikke():
    s=S(); r=.036; h=.0035; s.torna([(0,-h),(r*.80,-h),(r*.82,-h*1.35),(r*.96,-h*1.35),(r,0),(r*.96,h*1.35),(r*.82,h*1.35),(r*.80,h),(0,h)],V(0,0,0),V(0,1,0),'#ffc84a',1,.26,n=15)
    for y in(-1,1):
        for i in range(8): a=i/8*TAU; d=V(np.cos(a),0,np.sin(a)); w=V(-np.sin(a),0,np.cos(a)); L=r*(.62 if i%2==0 else .40); P=[d*r*.10+w*.0022,d*r*.10-w*.0022,d*L,d*r*.2+V(0,.0014,0)]; P=[V(p[0],y*(h+p[1]),p[2]) for p in P]; F=[(0,3,1),(0,2,3),(3,2,1)] if y>0 else [(0,1,3),(0,3,2),(3,1,2)]; s.ek(P,F,'#ffc84a',1,.22,duz=True)
    return s.son()
G['sikke']=sikke()
for i,(pr,n) in enumerate([([(0,-.030),(.026,-.002),(.027,.002),(.018,.012),(0,.0125)],10),([(0,-.024),(.020,-.006),(.022,.004),(.015,.013),(0,.0135)],6),([(0,-.030),(.017,-.014),(.021,0),(.016,.013),(0,.028)],8)]): s=S(); s.torna(pr,V(0,0,0),V(0,1,0),'#ffffff',0,.04,.35,n=n,duz=True); G[f'tas{i}']=s.son()
s=S(); s.torna([(0,-.075),(.034,-.075),(.037,-.070),(.030,-.064),(.010,-.055),(.007,-.035),(.012,-.026),(.007,-.018),(.010,-.006),(.030,.008),(.040,.035),(.041,.062),(.044,.068),(.040,.069),(.036,.060),(.033,.035),(.022,.014),(0,.008)],V(0,0,0),V(0,1,0),'#ffc84a',1,.22,n=22)
for i in range(6): a=i/6*TAU; d=V(np.cos(a),0,np.sin(a)); s.torna([(.0065,0),(.005,.004),(0,.005)],d*.0405+V(0,.045,0),d,['#e0243a','#2f6be0','#2fae5a'][i%3],0,.05,.3,n=8,duz=True)
G['kadeh']=s.son()
s=S(); a,b,h=.055,.026,.020; P=[V(x*a,-h,z*b) for x,z in((-1,-1),(1,-1),(1,1),(-1,1))]+[V(x*a*.86,h,z*b*.72) for x,z in((-1,-1),(1,-1),(1,1),(-1,1))]; s.ek(P,[(0,1,2),(0,2,3),(4,6,5),(4,7,6),(0,5,1),(0,4,5),(1,6,2),(1,5,6),(2,7,3),(2,6,7),(3,4,0),(3,7,4)],'#ffc84a',1,.28,duz=True); G['kulce']=s.son()
# ---- yaz
H={}; par=[]; o=0
for k,d in G.items():
    P=d['p']; n=len(P); assert n<65536,k; Q=[np.round(P*30000).clip(-32767,32767).astype('<i2')]; 
    E=np.zeros(n,np.dtype([('p','<i2',4),('n','i1',4),('e','<u2',2) if 'u' in d else ('e','u1',4),('m','u1',4)])); E['p'][:,:3]=Q[0]; E['n'][:,:3]=np.round(nrm(d['n'])*127)
    if 'u' in d: E['e']=np.round((d['u']%1.0000001)*65535)
    else: E['e'][:,:3]=np.round(np.array(d['c'])**1*255); E['m'][:,:3]=np.round(d['m']*255)
    ib=np.asarray(d['i']).astype('<u2').tobytes(); H[k]=[n,int(np.size(d['i'])),int('u' in d)]; par+=[E.tobytes(),ib,b'\0'*((-len(ib))%4)]; print(k,n,np.size(d['i'])//3,end=' | ')
h=json.dumps(H,separators=(',',':')).encode(); h+=b' '*((-len(h))%4); z=gzip.compress(struct.pack('<I',len(h))+h+b''.join(par),9,mtime=0); open('/home/claude/k3/out/sandik.bin','wb').write(z); print('\n',len(z)//1024,'KB')
