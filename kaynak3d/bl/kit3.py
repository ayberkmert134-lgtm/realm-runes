# ek parçalar: kaya, cevher, taş blok, ekin, silahlık, mancınık, koçbaşı → kit3 (yalnız fırın)
import kit2; from kit2 import *
kit2.K.clear(); K=kit2.K
def kaya(sd,d=3,gur=.34,kes=.0):
    bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=d,radius=1); R=random.Random(sd); DZ=[(V((R.gauss(0,1),R.gauss(0,1)*.7,R.gauss(0,1))).normalized(),R.uniform(.5,.86)) for _ in range(13)]
    for v in bm.verts:
        c=v.co.copy()
        for n,h in DZ: # düzlemlerle yontma: köşeli kaya
            q=c.dot(n)-h
            if q>0: c-=n*q*.98
        f=noise.fractal(c*1.7+V((sd*3.1,0,sd)),1.,2.1,4)*.07+noise.ridged_multi_fractal(c*2.6+V((sd,1,2)),1.,2.,3,1.,2.)*.035-.03; v.co=c+c.normalized()*f
    return bm
for i in range(4): p=yeni(f'kaya{i}'); p.ekle(kaya(i+3),'kaya',28)
p=yeni('cevher')
for i in range(5):
    r=random.Random(i); n=5; h=r.uniform(.5,1.1); w=r.uniform(.14,.24); b=torna([(w*.8,0),(w,h*.55),(w*.75,h*.8),(0,h)],n,rot=r.random()*6); p.ekle(don(b,rx=r.uniform(-.7,.7),rz=r.uniform(-.7,.7),x=r.uniform(-.35,.35),z=r.uniform(-.35,.35),y=-.1),'boya',20)
p.ekle(kaya(9,2),'kaya',42)
for i in range(3): # yontulmuş blok 1×1×1
    p=yeni(f'blok{i}'); b=kutu(0,0,0,1,1,1); bmesh.ops.bevel(b,geom=b.edges[:],offset=.045,segments=1,affect='EDGES'); bmesh.ops.triangulate(b,faces=b.faces[:]); bmesh.ops.subdivide_edges(b,edges=[e for e in b.edges if e.calc_length()>.4],cuts=2,use_grid_fill=True); oyna(b,lambda c:c+noise.noise_vector(c*2.1+V((i*7,0,0)))*.05+noise.noise_vector(c*6+V((i*3,0,0)))*.015); p.ekle(b,'kaya',38)
def sap(p,x,z,h,eg,yo,ly,w=.022):
    a=math.sin(yo)*eg,math.cos(yo)*eg; P=[V((x+a[0]*t*t,h*t*(1-.08*t*eg),z+a[1]*t*t)) for t in(0,.5,1)]; bm=bmesh.new(); d=V((math.cos(yo),0,-math.sin(yo)))*w; v=[bm.verts.new(q) for q in(P[0]-d,P[0]+d,P[1]+d*.8,P[1]-d*.8,P[2])]; bm.faces.new([v[0],v[1],v[2],v[3]]); bm.faces.new([v[3],v[2],v[4]]); p.ekle(bm,ly,70); L=p.L[-1]; L[2][...]=[0,.97,.25]; p.L.append([ly,L[1][:,::-1].copy(),L[2].copy(),L[3].copy()]); return P[2],V((a[0]*2,h,a[1]*2)).normalized()
def basak(p,q,d,s,ly):
    m=d.to_track_quat('Y','X').to_matrix().to_4x4(); b=torna([(.015*s,0),(.062*s,.13*s),(0,.36*s)],3); b.transform(M.Translation(q-d*.05*s)@m); p.ekle(b,ly,70)
R=random.Random(4)
p=yeni('ekin0') # buğday kümesi: 1×1, boy ~1
for i in range(17): x,z=R.uniform(-.5,.5),R.uniform(-.5,.5); q,d=sap(p,x,z,R.uniform(.72,1.),R.uniform(.05,.22),R.uniform(.2,1.8),'e1',.05); basak(p,q,d,R.uniform(.8,1.1),'e2')
p=yeni('ekin1')
for i in range(12): x,z=R.uniform(-.5,.5),R.uniform(-.5,.5); q,d=sap(p,x,z,R.uniform(.6,.95),R.uniform(.1,.35),R.uniform(0,6.28),'e1',.045)
for i in range(5): x,z=R.uniform(-.42,.42),R.uniform(-.42,.42); p.ekle(boru([(x,0,z),(x+.02,1.05,z)],.02,3),'e1'); p.ekle(torna([(0,.72),(.055,.8),(.05,.95),(0,1.02)],5,x=x+.05,z=z+.03),'e2',60)
p=yeni('silahlik') # raf: 1.6 geniş
for s in(-1,1): p.ekle(kutu(s*.75,0,0,.1,1.2,.1),'ahsap',grain=G,bev=.015); p.ekle(kutu(s*.75,0,.06,.12,.09,.5),'ahsap',grain=[0,0,1],bev=.015); p.ekle(kure(s*.75,1.23,0,.065,1,1),'ahsap')
for y in(.32,.96): p.ekle(kutu(0,y,.03,1.62,.09,.08),'ahsap',grain=[1,0,0],bev=.012)
for i in range(6):
    x=-.58+i*.232; p.ekle(boru([(x,.03,.2),(x,1.42+(i%3)*.1,.05)],.02,6),'ahsap',grain=G); y=1.42+(i%3)*.1
    if i%3==0: p.ekle(torna([(.022,-.05),(.05,.05),(.03,.16),(0,.32)],4,x=x,y=y,z=.045),'demir',20)
    elif i%3==1:
        p.ekle(don(levha([(0,-.05),(.16,-.13),(.2,0),(.16,.13),(0,.05)],d=.035,bev=.008),x=x,y=y-.1,z=.045),'demir'); p.ekle(don(levha([(0,-.04),(-.1,0),(0,.04)],d=.03),x=x,y=y-.1,z=.045),'demir')
    else: p.ekle(don(levha([(-.02,0),(.02,0),(.03,.3),(0,.42),(-.03,.3)],d=.022,bev=.005),x=x,y=y-.06,z=.04),'demir'); p.ekle(kutu(x,y-.1,.05,.2,.035,.05),'altin',bev=.006)
def tekerlek(p,x,y,z,r): q=Parca(); q.kat(kit2.TK); p.kat(q,yer(x,y,z,s=(.62,r,r)))
p=yeni('mancinik') # +z arkası; kol -z'ye uzanır, boy ~3 (eski ölçüyle aynı)
for s in(-1,1):
    for z in(-.85,.85): tekerlek(p,s*.82,.44,z,.44)
    p.ekle(kutu(s*.55,.4,0,.18,.2,2.65),'ahsap',grain=[0,0,1],bev=.025); p.ekle(boru([(s*.55,.58,.62),(s*.5,1.78,.02)],.085,4,sec=[(1,.9),(-1,.9),(-1,-.9),(1,-.9)]),'ahsap',grain=[0,1,-.5]); p.ekle(boru([(s*.55,.58,-.72),(s*.5,1.78,-.02)],.075,4,sec=[(1,.9),(-1,.9),(-1,-.9),(1,-.9)]),'ahsap',grain=[0,1,.6]); p.ekle(boru([(s*.55,.62,.1),(s*.52,1.7,.0)],.05,6),'ahsap',grain=G)
    p.ekle(kutu(s*.55,1.62,0,.2,.26,.28),'demir',bev=.02); p.ekle(kutu(s*.55,.38,1.2,.21,.24,.09),'demir',bev=.012); p.ekle(kutu(s*.55,.38,-1.2,.21,.24,.09),'demir',bev=.012); [p.ekle(kure(s*.655,.5,z,.03,1,1),'demir') for z in(-1.2,-.5,.4,1.2)]
for z in(-1.12,1.12,.42): p.ekle(kutu(0,.42,z,1.25,.17,.17),'ahsap',grain=[1,0,0],bev=.022)
p.ekle(kutu(0,1.68,0,1.3,.19,.24),'ahsap',grain=[1,0,0],bev=.028); p.ekle(don(torna([(.1,-.66),(.1,.66)],10),rz=PI/2,y=.78,z=.5),'saz',60)
for i in range(9): p.ekle(don(torna([(.115,-.03),(.13,0),(.115,.03)],10),rz=PI/2,x=-.44+i*.11,y=.78,z=.5),'saz',60)
p.ekle(boru([(0,.78,.5),(0,1.3,-.35),(0,2.02,-1.2)],[.1,.095,.07],8),'ahsap',grain=[0,.7,-.7]); [p.ekle(don(torna([(.1-.01*i,-.03),(.12-.01*i,0),(.1-.01*i,.03)],10),rx=-.82,y=1.0+.32*i,z=.12-.4*i),'saz') for i in range(3)]
p.ekle(don(torna([(0,0),(.17,.02),(.27,.1),(.3,.2),(.27,.2),(.2,.09),(0,.06)],14),rx=-.35,y=1.98,z=-1.27),'demir',50); p.kat(K['kaya1'],yer(0,2.22,-1.32,s=.2))
p.ekle(boru([(.75,.86,1.0),(-.75,.86,1.0)],.06,8),'ahsap',grain=[1,0,0])
for s in(-1,1): p.ekle(kutu(s*.58,.55,1.0,.1,.42,.16),'ahsap',grain=G,bev=.012); [p.ekle(boru([(s*.76,.86,1.0),(s*.76,.86+math.cos(a)*.26,1.0+math.sin(a)*.26)],.018,5),'ahsap') for a in(0,PI/2,PI,PI*1.5)]
p.ekle(boru([(0,.9,1.0),(0,1.25,.1),(0,1.9,-1.05)],.018,4),'saz')
p=yeni('kocbasi') # çatılı koçbaşı; +z öne
for s in(-1,1):
    for z in(-.9,0,.9): tekerlek(p,s*.86,.38,z,.38)
    p.ekle(kutu(s*.58,.34,0,.16,.18,2.7),'ahsap',grain=[0,0,1],bev=.022)
    for z in(-1.1,0,1.1): p.ekle(kutu(s*.55,.5,z,.13,1.15,.13),'ahsap',grain=G,bev=.018); p.ekle(boru([(s*.55,1.1,z),(s*.1,1.95,z)],.05,6),'ahsap',grain=[-s,1,0])
    p.ekle(kutu(s*.56,1.56,0,.13,.13,2.6),'ahsap',grain=[0,0,1],bev=.018)
    for j in range(5): # deri/tahta çatı
        a=j/5; bm=kutu(0,0,0,.25,.05,2.95); p.ekle(don(bm,rz=-s*.86,x=s*(.93-.17*j),y=1.40+.195*j),'ahsap',grain=[0,0,1],bev=.012)
    for z in(-1.3,-.43,.43,1.3): p.ekle(don(kutu(0,0,0,1.18,.035,.09),rz=-s*.86,x=s*.52,y=1.86,z=z),'demir',bev=.008)
for z in(-1.1,0,1.1): p.ekle(kutu(0,.36,z,1.2,.14,.14),'ahsap',grain=[1,0,0],bev=.018)
p.ekle(kutu(0,2.2,0,.16,.12,3.0),'ahsap',grain=[0,0,1],bev=.02); p.kat(K['kaya0'],yer(0,-9,0,s=.001))
p.ekle(don(torna([(.17,-1.5),(.19,-.6),(.18,1.3),(.17,1.5)],12,rib=lambda a,t:1+.03*math.sin(a*5)),rx=PI/2,y=1.0,z=.45),'kabuk',60,grain=[0,0,1])
for z in(-.7,.2,1.1): p.ekle(don(torna([(.19,-.05),(.215,-.04),(.215,.04),(.19,.05)],14),rx=PI/2,y=1.0,z=z),'demir')
for z in(-.7,.7):
    for s in(-1,1): p.ekle(boru([(s*.17,1.05,z),(s*.12,2.1,z)],.022,5),'demir')
p.ekle(don(torna([(.19,0),(.26,.03),(.27,.2),(.2,.3),(.17,.42),(.09,.5),(0,.52)],14),rx=PI/2,y=1.0,z=1.9),'demir',45)
for s in(-1,1): p.ekle(boru([(s*.16,1.12,2.05),(s*.36,1.2,2.0),(s*.42,1.02,2.12),(s*.34,.88,2.28)],[.075,.07,.05,.015],7),'demir',60) # koç boynuzları
if __name__=='__main__': kit2.paket(K,'/home/claude/k3/bl/kit3.bin')
