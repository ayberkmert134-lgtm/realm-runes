import sys; sys.path.insert(0,'/home/claude/k3/bl')
from alet import *
import json,struct,gzip,random
temiz(); K={}
def yeni(ad): K[ad]=Parca(); return K[ad]
G=[0,1,0]
# ---------- Kumtaşı ----------
def kubbe(p,n,m,lob,fin=True):
    pr=[]
    for i in range(m+1):
        t=i/m; a=t*PI/2; r=math.cos(a)*(1+.13*math.sin(min(1,t*1.5)*PI)); y=1.12*math.sin(a)+max(0,t-.72)**1.6*1.5; pr.append((0 if i==m else r,y))
    p.ekle(torna(pr,n,y=.16,rib=(lambda a,t:1+.045*abs(math.cos(a*lob/2))**.6*(1-t)) if lob else None),'altin',50,cyl=(0,0,1))
    p.ekle(torna([(1.1,-.04),(1.12,0),(1.12,.07),(1.07,.1),(1.07,.15),(1.02,.19)],n,rot=PI/n),'siva',35,cyl=(0,0,1))
    if fin: y=pr[-1][1]+.12; p.ekle(torna([(.09,0),(.11,.03),(.05,.07),(.05,.1),(.12,.17),(.13,.22),(.1,.28),(.035,.32),(.035,.36),(.07,.41),(.06,.46),(.02,.5),(0,.72)],10,y=y),'altin',50,cyl=(0,0,.3))
p=yeni('sKubbe'); kubbe(p,48,14,16)
for i in range(16): # kaide yaprakları
    b=levha([(-.17,0),(.17,0),(.15,.12),(0,.26),(-.15,.12)],d=.05,bev=.012); p.ekle(don(b,rx=-.12,x=math.sin(i*TAU/16)*1.045,z=math.cos(i*TAU/16)*1.045,y=.14,ry=i*TAU/16),'altin')
p=yeni('sKubbeK'); kubbe(p,24,8,12)
def pencere(p,w,h,kafes=1,nal=.0,cerc='siva'):
    o=kemer(w,h,1.18,10,nal); d2=[(-w/2-.13,-.06),(w/2+.13,-.06),(w/2+.13,h+.17),(-w/2-.13,h+.17)]
    p.ekle(levha(d2,[o],d=.13,bev=.02),cerc); p.ekle(levha(kemer(w+.03,h+.02,1.18,10,nal),[kemer(w-.12,h-.07,1.18,10,nal,y=.05)],d=.09,bev=.015),cerc)
    p.ekle(kutu(0,-.16,.08,w+.4,.1,.2),'siva',bev=.02); p.ekle(kutu(0,h+.17,.06,w+.36,.07,.17),'siva',bev=.015)
    L=kemer(w-.1,h-.05,1.18,10,nal,y=.03); b=levha(L,d=.012,bev=0); p.ekle(b,'cam')
    if kafes:
        r=w/2; H=h-r*1.18
        for i in range(1,5):
            x=-w/2+i*w/5; top=H+max(0,1-(x/r)**2)**.5*r*1.12; p.ekle(kutu(x,.03,.035,.035,top-.05,.03),'ahsap',grain=G)
        for i in range(1,6):
            y=i*h/6; hw=w/2*(1 if y<H else max(.1,1-((y-H)/(r*1.18))**2)**.5)-.02; p.ekle(kutu(0,y,.045,hw*2,.035,.028),'ahsap',grain=[1,0,0])
pencere(yeni('sPen'),.8,1.35)
p=yeni('sKol'); n=20 # sütun: boy 2, yarıçap ~.16
p.ekle(kutu(0,0,0,.46,.1,.46),'siva',bev=.02); p.ekle(torna([(.2,.1),(.225,.13),(.225,.17),(.18,.2),(.175,.23),(.2,.25),(.2,.28),(.16,.31)],n),'siva',50,cyl=(0,0,.2))
p.ekle(torna([(.155,.31),(.15,.9),(.135,1.62)],n,rib=lambda a,t:1-.07*abs(math.sin(a*5))),'siva',60,cyl=(0,0,.15)); p.ekle(torna([(.135,1.6),(.17,1.63),(.17,1.67),(.14,1.69),(.15,1.75),(.2,1.84),(.25,1.88)],n,rib=lambda a,t:1+.08*t*abs(math.cos(a*4))),'siva',50,cyl=(0,0,.2)); p.ekle(kutu(0,1.88,0,.5,.12,.5),'siva',bev=.025)
p=yeni('sKapi'); w,h=1.2,2.1 # taç kapı: iç açıklık 1.2×2.1, dış 2.3×3
p.ekle(levha([(-1.15,0),(1.15,0),(1.15,2.95),(-1.15,2.95)],[kemer(1.75,2.62,1.2,14)],d=.3,bev=.03),'siva')
p.ekle(levha(kemer(1.8,2.66,1.2,14),[kemer(1.5,2.4,1.2,14)],d=.2,bev=.025),'kumtasi'); p.ekle(levha(kemer(1.54,2.43,1.2,14),[kemer(1.24,2.14,1.2,14)],d=.12,bev=.02),'siva')
p.ekle(levha([(-1.05,2.66),(1.05,2.66),(1.05,2.84),(-1.05,2.84)],d=.34,bev=.01),'turkuaz'); p.ekle(kutu(0,2.95,.13,2.5,.12,.46),'siva',bev=.03); p.ekle(kutu(0,3.07,.12,2.34,.08,.4),'siva',bev=.02)
for s in(-1,1):
    b=levha([(q[0]*.98,q[1]) for q in kemer(1.24,2.14,1.2,12)],d=.05); [bm for bm in [0]]
    if s<0: p.ekle(b,'ahsap',grain=G)
    else: b.free()
    for i in range(4): p.ekle(kutu(s*(.09+i*.145),.02,.06,.13,[1.98,1.94,1.78,1.5][i],.04),'ahsap',grain=G,bev=.012)
    for y in(.35,1.0,1.55): p.ekle(kutu(s*.3,y,.09,.54 if y<1.5 else .46,.07,.03),'demir',bev=.01); [p.ekle(kure(s*(.1+i*.15),y+.035,.125,.028,1,1),'altin') for i in range(4) if y<1.5 or i<3]
    p.ekle(boru([(s*.1+math.sin(a)*.07,1.0-.06+math.cos(a)*.07-.02,.15) for a in [i/8*TAU for i in range(9)]],.015,5),'altin')
    p.ekle(kutu(s*.98,.0,.2,.22,2.5,.16),'siva',bev=.03); p.ekle(torna([(.09,0),(.1,.05),(.07,.1),(.065,1.9),(.1,2.0),(.11,2.06)],12,x=s*.68,z=.26),'siva',50,cyl=(s*.68,.26,.1))
p=yeni('sPan') # kör kemer gözü: genişlik 1.2, boy 2
p.ekle(levha([(-.6,0),(.6,0),(.6,1.98),(-.6,1.98)],[kemer(.82,1.62,1.2,12,y=.06)],d=.16,bev=.02),'siva'); p.ekle(levha(kemer(.86,1.66,1.2,12,y=.06),[kemer(.68,1.5,1.2,12,y=.12)],d=.1,bev=.015),'kumtasi')
p.ekle(levha(kemer(.72,1.52,1.2,12,y=.1),d=.012),'cam'); p.ekle(kutu(0,.06,.06,.8,.42,.05),'siva',bev=.015)
for i in range(1,5): x=-.34+i*.136; p.ekle(kutu(x,.45,.03,.03,.72+.24*(1-(x/.34)**2)**.5,.03),'ahsap',grain=G)
for y in(.62,.8,.98,1.16): p.ekle(kutu(0,y,.04,.66,.03,.03),'ahsap',grain=[1,0,0])
for s in(-1,1): p.ekle(torna([(.075,0),(.08,.05),(.055,.09),(.05,1.05),(.08,1.13),(.09,1.18)],10,x=s*.5,z=.17),'siva',50,cyl=(s*.5,.17,.1)); p.ekle(kutu(s*.5,1.18,.17,.2,.07,.18),'siva',bev=.015)
p=yeni('sKren'); p.ekle(levha([(-.2,0),(.2,0),(.2,.16),(.13,.16),(.13,.29),(.065,.29),(.065,.4),(-.065,.4),(-.065,.29),(-.13,.29),(-.13,.16),(-.2,.16)],d=.2,bev=.02,z=-.1),'siva')
p=yeni('sKorn') # saçak: uzunluk 1, z dışa
b=levha([(0,0),(.05,0),(.05,.05),(.09,.07),(.09,.13),(.16,.2),(.2,.2),(.2,.28),(0,.28)],d=1.); p.ekle(don(b,ry=-PI/2,x=.5),'siva')
for i in range(5): p.ekle(kutu(-.4+i*.2,.045,.11,.1,.12,.12,tz=1),'siva',bev=.012)
p=yeni('sBalk') # kafesli cumba: 1.3 geniş, 1.6 boy
p.ekle(kutu(0,0,.32,1.3,.12,.72),'ahsap',grain=[1,0,0],bev=.02); p.ekle(kutu(0,1.36,.33,1.4,.1,.8),'ahsap',grain=[1,0,0],bev=.02); p.ekle(kutu(0,.12,.3,1.12,1.24,.58),'cam')
for x in(-.6,-.2,.2,.6): p.ekle(kutu(x,.12,.62,.08,1.24,.08),'ahsap',grain=G,bev=.012)
for s in(-1,1):
    p.ekle(kutu(s*.6,.12,.05,.08,1.24,.08),'ahsap',grain=G,bev=.012)
    for i in range(5): p.ekle(kutu(s*.61,.12,.14+i*.1,.03,1.24,.03),'ahsap',grain=G)
    for y in(.3,.5,.95,1.15): p.ekle(kutu(s*.61,y,.33,.03,.03,.56),'ahsap',grain=[0,0,1])
    p.ekle(don(levha([(0,0),(.5,.42),(.5,.5),(0,.5)],d=.1,bev=.015),ry=-PI/2,x=s*.45+.05,y=-.5),'ahsap',grain=[0,.6,.7])
for i in range(12): p.ekle(kutu(-.55+i*.1,.12,.62,.025,1.24,.03),'ahsap',grain=G)
for y in(.3,.42,.95,1.1,1.22): p.ekle(kutu(0,y,.63,1.2,.03,.03),'ahsap',grain=[1,0,0])
p.ekle(kutu(0,.7,.64,1.24,.14,.07),'ahsap',grain=[1,0,0],bev=.015)
p.ekle(don(levha([(0,0),(.92,0),(.1,.34),(0,.34)],d=1.5,bev=.02),ry=-PI/2,x=.75,y=1.46),'turkuaz'); p.ekle(kutu(0,1.8,.04,1.52,.05,.12),'siva',bev=.012)
p=yeni('sRuz') # rüzgâr bacası: 1×1, boy 2.6
p.ekle(kutu(0,0,0,1,1.35,1,.95),'siva',bev=.03); p.ekle(kutu(0,1.35,0,1.08,.12,1.08),'siva',bev=.025); p.ekle(kutu(0,1.47,0,.6,.85,.6),'cam')
for i in range(4):
    for x in(-.44,-.22,0,.22): b=kutu(x,1.47,.44,.1,.85,.12); p.ekle(don(b,ry=i*PI/2),'siva',bev=.015)
    p.ekle(don(kutu(0,1.85,.42,.9,.05,.05),ry=i*PI/2),'ahsap',grain=None)
p.ekle(kutu(0,2.3,0,1.1,.12,1.1),'siva',bev=.03); p.ekle(kutu(0,2.42,0,.86,.1,.86),'turkuaz',bev=.02)
for a in(-1,1):
    for b in(-1,1): p.ekle(don(levha([(-.09,0),(.09,0),(.05,.16),(0,.24),(-.05,.16)],d=.1,bev=.015,z=-.05),x=a*.47,z=b*.47,y=2.42),'siva')
p=yeni('sFen') # fener kulesi: r~.55, boy ~1 + küçük kubbe
p.ekle(torna([(.56,0),(.58,.03),(.58,.1),(.5,.14)],16,rot=PI/16),'siva',35,cyl=(0,0,.5)); p.ekle(torna([(.34,.14),(.34,.8)],12),'cam')
for i in range(8): a=(i+.5)*TAU/8; p.ekle(torna([(.075,.14),(.08,.18),(.052,.22),(.046,.68),(.07,.74),(.08,.78)],8,x=math.sin(a)*.44,z=math.cos(a)*.44),'siva',50,cyl=(0,0,.1))
for i in range(8): a=i*TAU/8; b=levha([(-.19,.0),(-.19,.2),(.19,.2),(.19,0),(.12,0),(.1,.07),(0,.13),(-.1,.07),(-.12,0)],d=.1,bev=.01); p.ekle(don(b,ry=a,x=math.sin(a)*.36,z=math.cos(a)*.36,y=.7),'siva')
p.ekle(torna([(.5,.86),(.62,.92),(.64,.97),(.6,1.02),(.3,1.03)],16),'siva',40,cyl=(0,0,.5))
q=Parca(); kubbe(q,24,8,12); p.kat(q,yer(y=1.0,s=.5))
# ---------- Kuzey ----------
p=yeni('kEjder') # oyma ejder başı: +x yönüne bakar
C=[(-.12,-.1,0),(.06,.16,0),(.2,.42,0),(.26,.7,0),(.36,.93,0),(.56,1.04,0)]; p.ekle(boru(C,[.15,.14,.125,.115,.12,.13],10,sec=[(math.cos(a)*(.75),math.sin(a)) for a in [i/10*TAU for i in range(10)]],yuk=(0,0,1)),'ahsap',45,grain=[.4,1,0])
p.ekle(boru([(.5,1.04,0),(.68,1.06,0),(.86,1.0,0),(.98,.95,0)],[.13,.115,.08,.05],8,yuk=(0,0,1)),'ahsap',45,grain=[1,0,0]); p.ekle(boru([(.56,.94,0),(.72,.88,0),(.88,.8,0)],[.07,.055,.03],6,yuk=(0,0,1)),'ahsap',45,grain=[1,0,0])
for s in(-1,1):
    p.ekle(kure(.66,1.12,s*.085,.035,1,1),'altin'); p.ekle(boru([(.5,1.12,s*.07),(.38,1.26,s*.1),(.22,1.34,s*.12)],[.05,.035,.008],6),'ahsap',45,grain=[-1,.6,0]); p.ekle(boru([(.95,.94,s*.03),(.97,.86,s*.03)],[.018,.003],5),'kpervaz')
for i in range(6): t=i/5; q=V(C[1+min(3,int(t*4))]).lerp(V(C[2+min(3,int(t*4))]),t*4-min(3,int(t*4))); b=levha([(-.07,0),(.07,0),(-.12,.17)],d=.045,bev=.01,z=-.022); p.ekle(don(b,x=q.x-.12,y=q.y+.02,rz=1.0-.5*t),'ahsap')
# ---------- Yayla ----------
p=yeni('yBoynuz')
for e in(-1,1):
    A=[(.03,0,0),(.24,.16,0),(.45,.46,.03),(.52,.8,.07),(.46,1.12,.1),(.32,1.4,.08)]; p.ekle(boru([(a*e,b,c) for a,b,c in A],[.085,.08,.068,.055,.04,.01],8),'siva',60,cyl=None)
    for (a,b,c),(dx,dy),r in [((.24,.16,0),(.32,.3),.05),((.45,.46,.03),(.33,.32),.045),((.52,.8,.07),(.27,.3),.036),((.46,.6,.03),(-.14,.36),.034)]: p.ekle(boru([(a*e,b,c),((a+dx*.6)*e,b+dy*.35,c+.03),((a+dx)*e,b+dy,c+.05)],[r,r*.8,.006],6),'siva',60)
p.ekle(kure(0,.02,0,.12,.8,2,.1),'siva'); 
p=yeni('yRun') # rünlü taş: boy 1.9
b=kutu(0,0,0,.66,1.9,.32,.62,.7); bmesh.ops.subdivide_edges(b,edges=b.edges[:],cuts=5,use_grid_fill=True); oyna(b,lambda c:(c+noise.noise_vector(c*2.3)*.05+noise.noise_vector(c*6)*.02)*1.0); p.ekle(b,'kaya',50)
def cz(*S):
    for a,b in S: p.ekle(boru([(a[0],a[1],.2-.035*a[1]),(b[0],b[1],.2-.035*b[1])],.022,4),'run')
cz(((0,.35),(0,.72)),((0,.72),(.12,.6)),((0,.6),(.12,.48)),((-.1,.85),(-.1,1.15)),((-.1,1.15),(.1,.85)),((.1,.85),(.1,1.15)),((0,1.27),(0,1.6)),((0,1.6),(-.1,1.48)),((0,1.6),(.1,1.48)))
# ---------- ortak ----------
p=yeni('fici') # r .33, boy .68
for i in range(12):
    a=i*TAU/12; L=[]; n=6; bm=bmesh.new(); R=[]
    for q in range(n+1):
        t=q/n; r=.265+.075*math.sin(t*PI); y=t*.68; hw=math.tan(PI/12)*r*.965; R.append([bm.verts.new((sx*hw,y,rr)) for sx,rr in((-1,r),(1,r),(1,r-.05),(-1,r-.05))])
    for q in range(n):
        for j in range(4): k=(j+1)%4; bm.faces.new([R[q][j],R[q][k],R[q+1][k],R[q+1][j]])
    bm.faces.new(R[-1]); p.ekle(don(bm,ry=a),'ahsap',grain=G,bev=.008)
p.ekle(torna([(.25,.63),(0,.64)],12),'ahsap',grain=[1,0,0])
for y,r in((.1,.312),(.2,.333),(.45,.336),(.58,.315)): p.ekle(torna([(r,y),(r+.013,y+.005),(r+.013,y+.045),(r,y+.05)],16),'demir',35,cyl=(0,0,.3))
p=yeni('kasa') # 1×1×1
p.ekle(kutu(0,.03,0,.9,.93,.9),'duz')
for i in range(4):
    for q in range(4): p.ekle(don(kutu(-.36+q*.24,.05,.45,.225,.9,.05),ry=i*PI/2),'ahsap',grain=G,bev=.012)
    p.ekle(don(kutu(0,.02,.485,1,.12,.06),ry=i*PI/2),'ahsap',grain=[1,0,0] if i%2==0 else [0,0,1],bev=.015); p.ekle(don(kutu(0,.88,.485,1,.12,.06),ry=i*PI/2),'ahsap',grain=[1,0,0] if i%2==0 else [0,0,1],bev=.015); p.ekle(don(kutu(-.46,.02,.49,.12,.98,.07),ry=i*PI/2),'ahsap',grain=G,bev=.015)
    b=kutu(0,-.53,0,.09,1.06,.04); p.ekle(don(don(b,rz=.72,y=.5,z=.49),ry=i*PI/2),'ahsap',grain=[-.65,.75,0],bev=.01)
for q in range(4): p.ekle(kutu(-.36+q*.24,.95,0,.225,.05,.95),'ahsap',grain=[0,0,1],bev=.012)
p=yeni('cuval') # boy ~1 (s=.. ile)
b=torna([(.3,0),(.42,.06),(.47,.25),(.46,.45),(.38,.64),(.22,.76),(.1,.82),(.13,.9),(.19,.97),(.1,.95),(0,.93)],14,rib=lambda a,t:1+.05*math.sin(a*3+1)+(.12*math.sin(a*7) if t>.45 else .02*math.sin(a*7))); p.ekle(oyna(b,lambda c:c+noise.noise_vector(c*2.5)*.04),'kumas',60,cyl=(0,0,.45)); p.ekle(torna([(.11,.79),(.135,.81),(.11,.84)],10),'ahsap')
p=yeni('fener') # direk + demir fener, kol +x, boy 2.1
p.ekle(kutu(0,0,0,.26,.14,.26),'kaya',bev=.03); p.ekle(kutu(0,.1,0,.12,2.0,.12,.8),'ahsap',grain=G,bev=.02); p.ekle(boru([(0,1.95,0),(.3,2.02,0),(.56,1.98,0)],[.045,.04,.03],6),'ahsap',grain=[1,0,0]); p.ekle(boru([(0,1.5,0),(.14,1.75,0),(.34,1.97,0)],.03,6),'ahsap',grain=[.6,.8,0]); p.ekle(torna([(.09,2.1),(.1,2.13),(0,2.24)],8),'demir')
p.ekle(boru([(.5,1.98,0),(.5,1.86,0)],.012,4),'demir'); p.ekle(torna([(.02,1.88),(.06,1.85),(.17,1.76),(.165,1.735),(.02,1.735)],6,x=.5),'demir',30); p.ekle(torna([(.1,1.48),(.12,1.735)],6,x=.5),'isik'); p.ekle(torna([(.02,1.4),(.13,1.44),(.14,1.48),(.02,1.485)],6,x=.5),'demir',30)
for i in range(6): a=i*TAU/6; p.ekle(boru([(.5+math.sin(a)*.12,1.47,math.cos(a)*.12),(.5+math.sin(a)*.145,1.74,math.cos(a)*.145)],.012,4),'demir')
p=yeni('mangal') # demir ateşlik: boy 1
for i in range(3): a=i*TAU/3; p.ekle(boru([(math.sin(a)*.34,0,math.cos(a)*.34),(math.sin(a)*.2,.3,math.cos(a)*.2),(math.sin(a)*.12,.62,math.cos(a)*.12),(math.sin(a)*.3,.95,math.cos(a)*.3)],[.035,.03,.03,.026],6),'demir')
p.ekle(torna([(.06,.68),(.2,.74),(.32,.88),(.35,.99),(.37,1.0),(.37,1.05),(.33,1.05),(.3,.95)],16),'demir',40,cyl=(0,0,.3)); p.ekle(torna([(.2,.28),(.225,.3),(.2,.32),(.18,.3),(.2,.28)],12),'demir')
random.seed(3)
for i in range(9): a=random.random()*TAU; r=random.random()**.5*.22; p.ekle(kure(math.sin(a)*r,.98+random.random()*.04,math.cos(a)*r,.085,.8,1,.3,2,i),'kor' if i%3 else 'duz')
p=yeni('teker') # ekseni x, yarıçap 1, kalınlık .2
n=20
for i in range(5): a0,a1=i*TAU/5+.01,(i+1)*TAU/5-.01; p.ekle(boru([(0,math.sin(a0+(a1-a0)*q/5)*.9,math.cos(a0+(a1-a0)*q/5)*.9) for q in range(6)],1,sec=[(-.09,-.085),(.09,-.085),(.09,.085),(-.09,.085)],yuk=(1,0,0)),'ahsap',50,bev=.012)
b=torna([(.99,-.1),(1.02,-.1),(1.02,.1),(.99,.1)],24); p.ekle(don(b,rz=PI/2),'demir',45)
for i in range(10): a=i*TAU/10; p.ekle(boru([(0,math.sin(a)*.12,math.cos(a)*.12),(0,math.sin(a)*.85,math.cos(a)*.85)],[.06,.042],6),'ahsap',50,grain=[0,math.sin(a),math.cos(a)])
b=torna([(.0,-.22),(.1,-.22),(.13,-.17),(.18,-.1),(.18,.1),(.13,.17),(.1,.22),(0,.22)],12); p.ekle(don(b,rz=PI/2),'ahsap',40); 
for s in(-1,1): p.ekle(don(torna([(.15,s*.13-.02),(.165,s*.13-.02),(.165,s*.13+.02),(.15,s*.13+.02)],12),rz=PI/2),'demir')
p=yeni('ors')
b=torna([(.26,0),(.25,.2),(.24,.42),(0,.42)],12,rib=lambda a,t:1+.03*math.sin(a*5)); p.ekle(b,'kabuk',50,cyl=(0,0,.25)); p.ekle(kutu(0,.42,0,.3,.05,.22),'demir',bev=.012); p.ekle(kutu(0,.47,0,.17,.1,.13,1.3),'demir',bev=.01); p.ekle(kutu(-.03,.56,0,.44,.13,.2),'demir',bev=.015); p.ekle(boru([(.18,.635,0),(.3,.645,0),(.44,.665,0)],[.075,.055,.012],8),'demir',50)
p=yeni('kup') # boy .75
p.ekle(torna([(.0,0),(.16,0),(.2,.04),(.31,.2),(.36,.36),(.33,.5),(.24,.6),(.2,.64),(.2,.68),(.26,.72),(.27,.75),(.23,.76),(.18,.7),(.17,.62)],18),'ksiva',50,cyl=(0,0,.3))
for s in(-1,1): p.ekle(boru([(s*.21,.67,0),(s*.36,.66,0),(s*.4,.55,0),(s*.33,.44,0)],.03,6),'ksiva')
for y in(.28,.46): p.ekle(torna([(.345 if y<.4 else .345,y),(.365,y+.015),(.345,y+.03)],18),'ksiva')
p=yeni('tomruk') # ekseni z, r=1 (x,y), boy 1 — kabuklu
n=14; bm=bmesh.new(); R=[]
for q in range(5):
    z=-.5+q/4; R.append([bm.verts.new((math.cos(i/n*TAU)*(.94+.07*math.sin(i*2.7+q)+.05*noise.noise(V((i,q*2,1)))),math.sin(i/n*TAU)*(.94+.06*math.sin(i*2.7+q)),z)) for i in range(n)])
for q in range(4):
    for i in range(n): k=(i+1)%n; bm.faces.new([R[q][i],R[q][k],R[q+1][k],R[q+1][i]])
bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:])
if sum((f.normal.dot(V((f.calc_center_median().x,f.calc_center_median().y,0))) for f in bm.faces))<0: bmesh.ops.reverse_faces(bm,faces=bm.faces[:])
bm.normal_update(); p.ekle(bm,'kabuk',60,uvs=lambda P:np.stack([np.arctan2(P[:,:,1],P[:,:,0])/TAU*1.,P[:,:,2]*1.2],2))
U=p.L[-1][3]; u=U[:,:,0]; d=u-u[:,:1]; U[:,:,0]=u[:,:1]+d-np.round(d)
for s in(-1,1):
    for r0,r1,z,c in((.0,.42,.012,'kesik'),(.42,.45,.0,'halkaa'),(.45,.78,.006,'kesik'),(.78,.82,.0,'halkaa'),(.82,.95,.0,'kesik')):
        b=torna([(r1,-z if s<0 else z),(r0,(-z if s<0 else z))] if s>0 else [(r1,z),(r0,z)],n); p.ekle(don(b,rx=PI/2*s,z=s*.5),c)
p=yeni('hedef') # nişan: boy ~1.45
for s in(-1,1): p.ekle(boru([(s*.42,0,-.1),(s*.12,1.35,.0)],.04,6),'ahsap',grain=G)
p.ekle(boru([(0,0,-.62),(0,1.25,-.03)],.04,6),'ahsap',grain=G); b=torna([(0,-.09),(.5,-.09),(.56,-.05),(.56,.03),(.52,.06),(0,.06)],20); p.ekle(don(b,rx=PI/2-.12,y=.86,z=.06),'saz',50)
for r0,r1,c in((0,.1,'kirmizi'),(.1,.23,'beyaz'),(.23,.37,'kirmizi'),(.37,.49,'beyaz')): p.ekle(don(torna([(r1,.068),(r0,.068)],20),rx=PI/2-.12,y=.86,z=.06),c)
p=yeni('kalkan') # yatay disk (y ekseni), r .46
for i in range(6): x0,x1=-.42+i*.14,-.42+(i+1)*.14-.01; z=lambda x:(.4400001**2-min(.43,abs(x))**2)**.5; p.ekle(don(levha([(x0,-z(x0)),(x1,-z(x1)),(x1,z(x1)),(x0,z(x0))],d=.05,bev=.008),rx=-PI/2),'boya',grain=[0,0,1])
p.ekle(torna([(.42,-.01),(.475,-.01),(.48,.03),(.475,.065),(.42,.07)],24),'demir',50); p.ekle(torna([(.17,.05),(.165,.065),(.12,.1),(.06,.14),(0,.15)],14),'demir',60); [p.ekle(kure(math.sin(i*TAU/8)*.45,.07,math.cos(i*TAU/8)*.45,.018,1,1),'altin') for i in range(8)]
p=yeni('kiremitU') # saçak kiremit sırası: uzunluk 1 (x), dışa +z
for i in range(4): b=torna([(.0,0)],3) if 0 else boru([(-.375+i*.25,.02,-.12),(-.375+i*.25,.0,.1)],.11,8,sec=[(math.cos(a),math.sin(a)*.8) for a in [j/7*PI for j in range(8)]]+[(math.cos(a)*.8,math.sin(a)*.6) for a in [PI-j/7*PI for j in range(8)]]); p.ekle(b,'padavra',60)
p=yeni('sazU') # saz saçak püskülü: uzunluk 1 (x), aşağı/dışa sarkar
random.seed(5)
for i in range(26):
    x=-.5+(i+.5)/26; L=.16+random.random()*.13; w=.05; dz=random.random()*.05; b=levha([(-w/2,0),(w/2,0),(w*.3,-L*.7),(0,-L),(-w*.3,-L*.7)],d=.03); p.ekle(don(b,rx=-.5+random.random()*.3,x=x,z=dz,rz=(random.random()-.5)*.3),'saz',grain=[0,1,.3])
EJ,BY,KS,FC,TK=[(lambda q:q.kat(K[a]))(Parca()) for a in('kEjder','yBoynuz','kasa','fici','teker')]
# ---------- paket ----------
def paket(K,yol):
    H={};B=b''; tot=0
    for ad,p in K.items():
        o={}
        for ly,P,N,U in p.L: o.setdefault(ly,[]).append((P.reshape(-1,3),N.reshape(-1,3),U.reshape(-1,2)))
        Q=[]
        for ly,q in o.items():
            v,nn,uv=(np.concatenate([x[i] for x in q]) for i in range(3)); s=np.abs(v).max(); us=max(1e-6,np.abs(uv).max()); Q.append([ly,len(v),round(float(s),5),round(float(us),5),len(B)]); B+=np.round(v/s*32767).astype('<i2').tobytes()+np.round(uv/us*32767).astype('<i2').tobytes()+np.round(np.clip(nn,-1,1)*127).astype('i1').tobytes()
            while len(B)%4: B+=b'\0'
        H[ad]=Q; print(ad,p.n(),end=' | '); tot+=p.n()
    h=json.dumps(H,separators=(',',':')).encode(); h+=b' '*((-len(h))%4); open(yol,'wb').write(gzip.compress(struct.pack('<I',len(h))+h+B,9,mtime=0)); import os; print('\n',tot,os.path.getsize(yol)//1024,'KB')

if __name__=='__main__': paket(K,'/home/claude/k3/out/kit2.bin')
