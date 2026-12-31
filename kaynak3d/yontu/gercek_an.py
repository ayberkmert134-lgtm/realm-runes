# kahraman hareketleri: i kılıç/balta+kalkan, n kalkansız, y yay → out/gan{i,n,y}.bin (yalnız kemik matrisleri)
import sys,json,struct,gzip,os
from gercek import *
def elR(S,s,d): # el: tutuş ekseni (+z) d'ye baksın, bilek önkola uysun
    g=SG[s]; e=at(S,'fa'+s,BP['fa'+s]); h=at(S,'ha'+s,BP['ha'+s]); f=nrm(h-e)*g; d=nrm(np.array(d,float)); x=nrm(f-d*(f@d)); y=np.cross(d,x); R=np.stack([x,y,d],1); M=np.eye(4); M[:3,:3]=R; M[:3,3]=h-R@BP['ha'+s]; S['ha'+s]=M
def poz1(v,cl,t):
    if v=='y': S=kare(0,'arc',cl,t); return S
    S=kare(1,'eli',cl,t); ch=at(S,'sp3',V(0,1.36,0)); dl=ch-V(0,1.36,0); q=lambda *p: V(*p)+dl
    if cl in('dur','haz','vur'): n=.02*sin(TAU*t); kol(S,'R',q(-.36,1.06+n,.2),(-1,-.7,-.5)); elR(S,'R',(-.22,1.,.38) if cl=='dur' else (.05,.8,.75))
    elif cl in('yur','kos'): kol(S,'R',q(-.36,1.0+.03*sin(TAU*t*2),.16+.07*sin(TAU*t)),(-1,-.7,-.5)); elR(S,'R',(-.15,.9,.6))
    if cl=='dur': # dik ve dengeli duruş
        for k in list(S): S[k]=Tr((0,.035,0))@S[k]
        bacak(S,'L',(.15,.104,.03),(.25,.1,1)); bacak(S,'R',(-.15,.104,-.09),(-.35,.1,1)); S['ftL'][:3,:3]=ry(.3); S['ftR'][:3,:3]=ry(-.45)
        for g,s in((1,'L'),(-1,'R')): S['ft'+s][:3,3]=at(S,'sh'+s,BP['ft'+s])-S['ft'+s][:3,:3]@BP['ft'+s]
    if v=='n' and cl!='ol':
        C={'dur':('Idle_Loop',0),'yur':('Walk_Loop',0),'kos':('Jog_Fwd_Loop',0)}.get(cl)
        if cl in('dur','haz','vur'): kol(S,'L',q(.25,.985,.1),(1,-.2,-.55)); elR(S,'L',(-.5,-.35,.8))
        elif C:
            d=ual.dur(C[0]); S0=poz(C[0],min(t*d,d-1e-4)); [S.__setitem__(k,S0[k]) for k in('uaL','faL','haL')]
    if v=='i' and cl in('dur','haz','vur'): kol(S,'L',q(.3,1.08,.27),(.9,-.8,-.2)); m=at(S,'faL',V(.64,1.44,-.07)); n=V(.62,.04,.8); S['kal']=bak(m+nrm(n)*.075+V(0,.0,0),n)
    return S
def yap(v):
    F=[];me={}
    for cl,(dur,loop) in KL.items():
        K=max(2,int(round(dur*20))); me[cl]=[len(F),K if loop else K-1,dur,loop]
        for i in range(K+(1 if loop else 0)):
            t=i/K if loop else i/(K-1); S=poz1(v,cl,t); F.append([S.get(k,np.eye(4))[:3] for k in KM])
    a=np.array(F,'f4'); H={'nb':len(KM),'fr':len(F),'clip':me,'lo':[0,0,0],'s':1,'off':{}}; b=np.concatenate([a.reshape(len(F),-1)],1).astype('<f2').tobytes(); H['off']={k:[0,0] for k in('p','nm','c','bi','bw','ix')}; H['off']['an']=[0,len(b)//2]; h=json.dumps(H,separators=(',',':')).encode(); h+=b' '*((-len(h))%4); open(CKT+f'gan{v}.bin','wb').write(gzip.compress(b'RR3D'+struct.pack('<I',len(h))+h+b,9)); print(v,a.shape,os.path.getsize(CKT+f'gan{v}.bin')//1024,'KB')
[yap(v) for v in (sys.argv[1:] or 'iny')]
