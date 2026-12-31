# yeni askerler ve köylüler: gerçek insan gövdesi (Quaternius, CC0) + kendi silah, miğfer, zırh ve hareketlerimiz
import sys
from asker import *
import asker as A, insan as I
from insan import lin
CLR=lambda h: np.array([int(h.lstrip('#')[i:i+2],16)/255 for i in(0,2,4)])
KZ=(0,1.55,-.011); SAC=['#c79a52','#241b16','#a24e22']; SAKAL=['#b98540','#241b16','#9a4a22']
# ırk kumaşları (sRGB): gömlek, pantolon, deri, çizme
KUM=[dict(g='#5f7f9c',p='#4a4440',d='#5b4433',c='#3e3129'),dict(g='#e4d3ac',p='#b79c6c',d='#8a5a34',c='#6e4a30'),dict(g='#6f8f4e',p='#5a4d38',d='#6a4a30',c='#4c382a')]
def gri(c): return (c@np.array([.3,.55,.15]))[:,None]
def boyacı(tr,tp,met=None):
    k=KUM[tr]; ten=[1.12,.82,1.05][tr]
    def fn(nm,mt,c,v):
        G=gri(c); n=len(c); M=np.full(n,11); E=np.zeros(n); mx=c.max(1); mn=c.min(1)
        if 'Regular' in mt or 'Superhero' in mt: M[:]=0; return lin(np.clip(c*np.array([1.5,1.42,1.36])*ten,0,1)),M,E
        if 'Hair' in mt: M[:]=5; return lin(np.clip(CLR(SAC[tr])*(.45+1.1*G/ max(.05,G.mean())*.6),0,1)),M,E
        yes=(c[:,1]>c[:,0]*1.02)&(c[:,1]>c[:,2]) # yeşil kumaş
        if 'Ranger' in nm:
            yes=yes&('Feet' not in nm)&('Bracer' not in nm); deri=~yes; koyu=yes&(G[:,0]<.2); acik=yes&~koyu; o=c.copy(); L=np.clip(G/.32,.35,1.7)
            if 'Legs' in nm: o=CLR(k['p'])*np.clip(G/max(.02,G.mean()),.5,1.5); return lin(np.clip(o,0,1)),M,E
            o[acik]=(CLR(k['g'])*L)[acik]; E[acik]=BOY; o[koyu]=(CLR(k['p'])*np.clip(G/.16,.5,1.6))[koyu]; d=np.clip(G/max(.05,G[deri].mean() if deri.any() else 1),.45,1.7); o[deri]=(CLR(k['c' if 'Feet' in nm else 'd'])*d*1.15)[deri]; M[deri]=10
            if 'Pauldron' in nm: M[:]=9; o=np.array([.68,.71,.75])*np.clip(G/max(.05,G.mean()),.6,1.4); E[:]=0
            if met and ('Body' in nm and 'Belt' not in nm or 'Arms' in nm and 'Bracer' not in nm): z=v[:,1]>1.02; o[z]=(CLR(met)*np.clip(G/max(.05,G.mean()),.72,1.35))[z]; M[z]=8 if 'Arms' in nm else 9; E[z]=0; o[~z]=(CLR(k['g'])*L)[~z]; E[~z]=BOY
            return lin(np.clip(o,0,1)),M,E
        # köylü
        L=np.clip(G/max(.05,G.mean()),.5,1.5)
        if 'Body' in nm or 'Arms' in nm:
            a=G[:,0]>.42; o=CLR(k['d'])*L*.9; o[a]=(CLR('#cdbf9f' if tp in('koy','kad','isc') else k['g'])*np.clip(G/.62,.6,1.35))[a]; E[a]=BOY if tp not in('isc',) else 0; M[~a]=10
            if 'Female' in nm: b=(c[:,0]>c[:,2]*1.6)&(G[:,0]>.25); o[b]=(CLR(['#7d93ad','#c9693a','#93a65a'][tr])*np.clip(G/.42,.6,1.4))[b]; E[b]=BOY; M[b]=11
            return lin(np.clip(o,0,1)),M,E
        o=CLR(k['c'] if 'Feet' in nm else k['p'])*L*1.1; M[:]=10 if 'Feet' in nm else 11; return lin(np.clip(o,0,1)),M,E
    return fn
def sikma(Z,k0): # parmakları silah sapına kapat
    for q in range(k0,len(Z.R)):
        v=Z.R[q][0]; x=np.abs(v[:,0]); r=(x>.795)&(v[:,1]>1.3)&(v[:,1]<1.6); 
        if not r.any(): continue
        s=np.sign(v[r,0]); a=np.minimum((x[r]-.795)/.034,4.4); h=v[r,1]-1.41; R_=.03+np.clip(h,-.02,.035); v[r,0]=s*(.795+R_*np.sin(a)); v[r,1]=1.41-.0+R_*np.cos(a)
def govde2(Z,tr,tp):
    kd=tp=='kad'; hlk=tp in('koy','kad','isc'); dis=kd or (tp=='arc' and tr==2); c='Female' if dis else 'Male'; el=tp=='eli'; ca=tp=='cav'; ar=tp=='arc'
    met={0:'#98a2ab',1:'#d2a548',2:'#a9a07c'}[tr] if el else {0:'#7f8890',1:'#c08a42'}.get(tr) if ca else None
    fn=boyacı(tr,tp,met); k0=len(Z.R); kit='Peasant' if hlk or (tp=='inf' and tr!=2) else 'Ranger'; B='kiyafet/'+c+'_'+kit
    N=lambda n: 'Pauldron' not in n and 'Bracer' not in n and 'Belt' not in n and 'Hood' not in n
    ucg={'Body':400,'Arms':330,'Legs':190,'Feet':190}; I.parca(Z,BP,B,N,lambda n:next(v for k,v in ucg.items() if k in n),fn)
    if kit=='Ranger': I.parca(Z,BP,B,lambda n:'Bracer' in n,130,fn); I.parca(Z,BP,B,lambda n:n.endswith('Belt_1'),50,fn)
    if ar: I.parca(Z,BP,B,lambda n:'Hood' in n,230,fn)
    if tp in('inf','eli','cav') and not hlk: I.parca(Z,BP,'kiyafet/Male_Ranger',lambda n:'Pauldron' in n,90,fn)
    hd=lambda W,ix: (W[:,ix['hd']]+W[:,ix['nk']])>.5
    I.parca(Z,BP,f'Superhero_{c}_FullBody',lambda n:'Face' not in n and 'Eye' not in n,260,fn,sec=hd)
    if not ar and not (tr==1 and not kd) and not el and not ca: I.parca(Z,BP,'sac/'+('Hair_Buns' if kd and tr!=2 else 'Hair_Long' if kd or tr==2 or tp=='inf' else 'Hair_SimpleParted'),lambda n:1,190 if kd else 150,fn,kf=KZ if (kd or tr==2 or tp=='inf') else None,olc=1.03)
    if ar and dis: I.parca(Z,BP,'sac/Hair_Long',lambda n:1,90,fn,kf=KZ)
    if not dis: I.parca(Z,BP,'sac/Hair_Beard',lambda n:1,90,fn)
    I.parca(Z,BP,'sac/Eyebrows_'+('Female' if dis else 'Regular'),lambda n:1,24,fn,kf=KZ if dis else None)
    if tp not in('koy','kad','isc'): sikma(Z,k0)
    elif tp=='isc': sikma(Z,k0)
    P=lambda *p: V(*p)
    for g in(-1,1): Z.kutu('hd',P(g*.032,1.672,.103),(.011,.008,.006),0,'#1c1512')
    # heykel ekleri: kürk, sarık
    Z.P=[]
    if tr==0 and tp in('inf','eli','cav'): [Z.ell('ua'+s,P(SG[s]*.2,1.485,-.05),(.115,.06,.12),5,'#8a765a',k=.04) for s in SD]; Z.ell('sp3',P(0,1.5,-.05),(.17,.05,.12),5,'#8a765a',k=.05)
    if tr==1 and tp in('inf','koy','isc'): Z.ell('hd',P(0,1.755,.0),(.122,.055,.14),11,'#efe3c6',k=.02); Z.ell('hd',P(0,1.8,-.02),(.1,.06,.115),11,'#e2d1aa',k=.03)
    if Z.P: v,f=Z.mesh(.02,260 if tr==0 else 170); Z.skin(v,f); Z.P=[]
def ek2(Z,tr,tp):
    P=lambda *p: V(*p)
    if tp in('koy','kad','isc'):
        if tp=='isc': A.ayrinti.__wrapped__ if 0 else None
        return
    halka(Z,'hips',P(0,1.02,-.02),.165,.135,.026,10,'#33261e'); Z.kutu('hips',P(0,1.02,.13),(.028,.028,.01),9,GLD if tr else STL)
    if tr==1 or tp in('eli',): 
        c=['#4a78a8','#2f9a96','#5f8a45'][tr]; G=np.zeros((4,2,3))
        for i in range(4): t=i/3; G[i]=[P(-.055-.02*t,1.0-.42*t,.135+.03*t),P(.055+.02*t,1.0-.42*t,.135+.03*t)]
        Z.sheet(G,[[[('hips',1-t*.8+.01),('thL',t*.4+.001),('thR',t*.4+.001)]]*2 for t in(0,.33,.67,1)],11,lambda a,b:hx(c),lambda a,b:BOY)
    if tp=='eli':
        for g in(-1,1): s='L' if g>0 else 'R'; Z.horn('ua'+s,[P(g*.15,1.5,-.055),P(g*.22,1.525,-.057),P(g*.31,1.49,-.06)],.105,.085,9,GLD if tr==1 else '#8d959c' if tr==0 else '#b08a48',n=8)
def miğfer(Z,tr,tp): # eski miğferler gerçek kafaya göre biraz küçük ve aşağı
    k=len(Z.R); basl(Z,tr,tp)
    for q in range(k,len(Z.R)): v=Z.R[q][0]; c=V(0,1.74,0); v[:]=(v-c)*V(.86,.9,.84)+V(0,1.692,-.008)
def yurur2(tr,tp):
    Z=Ask(None,.008)
    for k in OR: Z.bone(k,None,BP[k])
    for k in('sil','kal','yay','kir','ok','p1','p2'): Z.bone(k,None,(0,0,0))
    govde2(Z,tr,tp); miğfer(Z,tr,tp); ek2(Z,tr,tp); silah(Z,tr,tp)
    if tp=='eli' or (tr==2 and tp not in('koy','kad','isc')) or (tr==0 and tp=='arc'): pel(Z,tr,tp,.95 if tp=='eli' else .75)
    if tp in('koy','kad','isc'): return bit(Z,{'dur':(2.5,1),'yur':(1.2,1),**({'sal':(1.1,1)} if tp=='isc' else {})},lambda cl,t:kare(tr,tp,cl,t))
    return bit(Z,KL,lambda cl,t:kare(tr,tp,cl,t))
def atli2(tr):
    import cek
    g0,b0,a0=A.govde,A.basl,A.ayrinti; m0=Ask.mesh; say=[0]
    def bosg(Z,tr_,tp,y=None): Z.P=[]
    A.govde=lambda Z,t,tp,y=None: govde2(Z,t,tp)
    def mesh(s,vox,tris,disp=None):
        if not s.P: return None,None
        return m0(s,vox,tris if tris==7000 else 1500 if vox>.03 else tris,disp)
    sk0=Ask.skin; Ask.mesh=mesh; Ask.skin=lambda s,v,f: None if v is None else sk0(s,v,f); A.basl=miğfer; A.ayrinti=lambda Z,t,tp:ek2(Z,t,tp)
    try: return A.atli(tr)
    finally: A.govde,A.basl,A.ayrinti=g0,b0,a0; Ask.mesh=m0; Ask.skin=sk0
if __name__=='__main__':
    for a in sys.argv[1:]:
        tr=int(a[0]); tp=a[1:]; Z,an,me=atli2(tr) if tp=='cav' else yurur2(tr,tp); write(f'{__import__("os").environ.get("CIKTI","../out")}/u{a}.bin',Z.merge(),an,me)
