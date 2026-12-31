# eşya vitrini: Quaternius Ultimate RPG Items (CC0) + kendi silah ve miğferlerimiz; boya bölgesi takım rengini alır
import sys
from asker2 import *
D='/home/claude/dis/kar/rpg/'
def obj(n):
    M={}; k=None
    for l in open(D+n+'.mtl'):
        p=l.split()
        if p and p[0]=='newmtl': k=l[7:].strip()
        elif p and p[0]=='Kd': M[k]=np.array(list(map(float,p[1:4])))
    v=[];F={};k=None
    for l in open(D+n+'.obj'):
        p=l.split()
        if not p: continue
        if p[0]=='v': v.append(list(map(float,p[1:4])))
        elif p[0]=='usemtl': k=l[7:].strip()
        elif p[0]=='f': q=[int(a.split('/')[0])-1 for a in p[1:]]; [F.setdefault(k,[]).append([q[0],q[i],q[i+1]]) for i in range(1,len(q)-1)]
    return np.array(v),{a:np.array(b) for a,b in F.items()},M
def pur(v,f,ac=42): # açıya göre yumuşak normal
    fn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); fa=fn/(np.linalg.norm(fn,axis=1,keepdims=True)+1e-12); from collections import defaultdict
    ad=defaultdict(list); _,ix=np.unique(np.round(v,5),axis=0,return_inverse=True); ix=ix.ravel()
    for i,t in enumerate(f): [ad[ix[a]].append(i) for a in t]
    V2=[];N=[];G=[]; c=cos(ac*pi/180)
    for i,t in enumerate(f):
        for a in t: j=[q for q in ad[ix[a]] if fa[q]@fa[i]>c]; n=fn[j].sum(0); V2.append(v[a]); N.append(n/(np.linalg.norm(n)+1e-12)); G.append(len(G))
    return np.array(V2),np.array(G).reshape(-1,3),np.array(N)
def koy(Z,n,boy,fn,R=np.eye(3),y0=.08):
    v,F,M=obj(n); v=v@R.T; lo,hi=v.min(0),v.max(0); s=boy/(hi[1]-lo[1]); v=(v-(lo+hi)/2)*s; v[:,1]+=boy/2+y0
    for m,f in F.items():
        a,b,N=pur(v,f); c,l,e=fn(m,M[m]); Z.rigid('kok',a,b,N,np.asarray(c,float),l,e)
def R_dik(n): # en uzun eksen yukarı
    v,_,_=obj(n); s=np.ptp(v,axis=0); a=int(np.argmax(s)); return np.eye(3) if a==1 else rz(pi/2) if a==0 else rx(-pi/2)
GL=[STL,'#c9d2da','#d9b24e','#f0c65a']
def met(t,boya=0):
    def fn(m,kd):
        g=float(kd@[.3,.6,.1]); w=m.lower(); alt=kd[0]>kd[2]*2.2 and g>.12
        if 'wood' in w: return hx('#6b4526'),6,0
        if 'gold' in w or alt: return hx('#d8a942' if t>1 else '#a8823c'),9,0
        if 'leather' in w or 'brown' in w or 'black' in w and boya: return hx('#4a2f20'),10,0
        if 'red' in w or 'blue' in w or 'green' in w or 'gem' in w or 'crystal' in w: return np.array([.6,.6,.6]),0,.5
        return hx(['#a3abb3','#b9c2cb','#ccd5de','#dfe6ee'][t])*(1. if g>.25 else .55),9,.5 if boya and g<=.25 else 0
    return fn
def yeni(): Z=Ask(None,.008); Z.bone('kok',None,(0,0,0)); [Z.bone(k,None,(0,0,0)) for k in('hd','sil','kal','haR')]; return Z
def tas(Z,n,s,y):
    for q in range(n,len(Z.R)): Z.R[q][0][:]=(Z.R[q][0])*s+V(0,y,0)
def yap(a):
    k,t=a[0],int(a[1]); Z=yeni()
    if k=='k': n=['Sword','Sword','Sword_big','Sword_big_Golden'][t]; koy(Z,n,1.95,met(t,1),R_dik(n))
    if k=='b': n=['Axe_small','Axe_Double','Axe_Double','Axe_Double_Golden'][t]; koy(Z,n,1.8,met(t,1),R_dik(n))
    if k=='y': n=['Bow_Wooden','Bow_Wooden','Bow_Golden','Bow_Golden'][t]; koy(Z,n,1.95,met(t,1),R_dik(n))
    if k=='a': n=['Armor_Leather','Armor_Metal','Armor_Metal2','Armor_Golden'][t]; koy(Z,n,1.55,met(t,1))
    if k=='m': n=['Necklace1','Necklace2','Necklace3','Necklace1'][t]; koy(Z,n,1.8,met(t,1),np.eye(3))
    if k=='s':
        c=['#8a6238','#b8bfc6','#d0a648','#e8bd58'][t]; Z.disk('kok',.82,[(0,.22,c if t else STL,9,0),(.2,.2,c if t else STL,9,0),(.26,.12,'#7a5430',6,0),(.55,.1,'#8a8a8a',6 if t<2 else 9,BOY),(.86,.05,c if t else '#8d9298',9,0),(1,0,'#6a4a2c' if t<2 else '#8a6420',9,0),(1,-.05)],1.08 if t%2 else 1.,36)
        for i in range(8): an=i*TAU/8; Z.kutu('kok',(cos(an)*.76,sin(an)*.8,.05),(.03,.03,.03),9,GLD)
        if t>1: [Z.plaka('kok',(cos(i*TAU/4+.78)*.4,sin(i*TAU/4+.78)*.43,.11),(cos(i*TAU/4+.78),sin(i*TAU/4+.78),0),(-sin(i*TAU/4+.78),cos(i*TAU/4+.78),0),[(-.16,0),(0,.07),(.2,0),(0,-.07)],.03,9,GLD) for i in range(4)]
        tas(Z,0,V(1,1,1),.95)
    if k=='h':
        tr=[1,2,0,0][t]; basl(Z,tr,'eli'); 
        for q in range(len(Z.R)):
            r=list(Z.R[q]); 
            if t==3: C=r[3].copy(); s_=r[5]==9; C[s_]=hx('#d8a942'); r[3]=C
            Z.R[q]=tuple(r)
        for g in(-1,1): Z.plaka('hd',(g*.118,1.66,.045),(0,0,g*1.),(0,1,0),[(-.07,.08),(.09,.08),(.075,-.09),(.02,-.15),(-.05,-.1)],.02,9,[STL,'#c0a052',STL,'#d8a942'][t])
        halka(Z,'hd',(0,1.752,.02),.152,.164,.022,9,GLD if t!=1 else '#8a6a3a',BOY if t<2 else 0,.012,24); v=np.concatenate([r[0] for r in Z.R]); lo,hi=v.min(0),v.max(0); s=1.35/(hi[1]-lo[1]); s=min(s,3.1)
        for r in Z.R: r[0][:]=(r[0]-V(0,lo[1],0))*s+V(0,.1,0)
    if k=='t':
        for k2 in OR: Z.bone(k2,None,BP[k2]) if k2 not in Z.ix else 0
        def fn(nm,mt,c,v): g=np.clip((c@np.array([.3,.55,.15]))[:,None]/.25,.4,1.8); o=CLR(['#6b4a30','#5a3a26','#3f3a44','#6a3a24'][t])*g; y=(c[:,1]>c[:,0]*1.02); E=np.where(y,.5,0.); o[y]=(np.array([.6]*3)*g)[y]; mtl=c.min(1)>.35; o[mtl]=CLR('#d8a942' if t>1 else '#b8c0c8')*g[mtl]; return lin(np.clip(o,0,1)),np.where(mtl,9,10),E
        I.parca(Z,BP,'kiyafet/Male_Ranger',lambda n:'Feet' in n,5200,fn); R=[]
        for r in Z.R:
            r=list(r); v=r[0]; sg=np.sign(v[:,0]); v[:,0]=(v[:,0]-sg*.089)*1+sg*.17; v[:]=v*2.55+V(0,.1,-.02); r[6]=np.zeros_like(r[6]); r[7]=np.zeros_like(r[7]); r[7][:,0]=1; R.append(tuple(r))
        Z.R=R
    for i,r in enumerate(Z.R): r=list(r); r[6]=np.zeros((len(r[0]),3),int); r[7]=np.zeros((len(r[0]),3)); r[7][:,0]=1; Z.R[i]=tuple(r)
    P=np.concatenate([r[0] for r in Z.R]); return Z,bit(Z,{'dur':(1,0)},lambda c,t:{},2),float(P[:,1].max())
if __name__=='__main__':
    import asker
    for a in sys.argv[1:]:
        if a[0]=='c':
            tr=int(a[1]); no=lambda *q,**k:None; S0=(asker.govde,asker.basl,asker.ayrinti,asker.silah,asker.pel); m0=Ask.mesh; s0=Ask.skin; asker.govde=lambda Z,*q,**k:setattr(Z,'P',[]); asker.basl=asker.ayrinti=asker.silah=asker.pel=no; Ask.mesh=lambda s,v,t,d=None: m0(s,.017,9000,d) if s.P else (None,None); Ask.skin=lambda s,v,f: s0(s,v,f) if v is not None else None; Z,an,me=asker.atli(tr); asker.govde,asker.basl,asker.ayrinti,asker.silah,asker.pel=S0; Ask.mesh=m0; Ask.skin=s0; write(f'{__import__("os").environ.get("CIKTI","../out")}/ec{tr}.bin',Z.merge(),an,me); continue
        Z,(Z2,an,me),h=yap(a); write(f'../out/e{a}.bin',Z.merge(),an,me,{'h':round(h,3)})
