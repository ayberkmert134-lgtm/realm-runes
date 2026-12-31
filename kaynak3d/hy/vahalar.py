from yapilar import *
import yapilar as Y
MAVI=B(.62,.74,1.0); SAZ=B(.86,.86,.80)
def cati_(col): return ('kire',B(.95,.85,.75)) if col else ('pada',None)
def el_arabasi(z,x,y,a,dolu=None):
    with z.it(x,0,y,a):
        z.kutu(0,.32,0,.62,.30,.95,'eski',tp=1.18); z.doner(0,.22,.72,[(.0,0)],3,'kiris') if 0 else None
        with z.it(0,.22,.72,R=rz(pi/2)): z.doner(0,-.05,0,[(.24,0),(.24,.1)],14,'kiris',kap=1); z.doner(0,-.05,0,[(.0,0),(.24,0)],14,'kiris')
        for s in(-1,1): z.kiris((s*.22,.34,.75),(s*.34,.52,-1.15),.055); z.kiris((s*.3,.35,-.42),(s*.33,-.02,-.5),.06)
        if dolu is not None: [z.kaya(z.r.uniform(-.2,.2),.62,z.r.uniform(-.3,.3),.18,dolu,.8,'kaya',1) for _ in range(9)]
def araba(z,x,y,a,yuk=None):
    with z.it(x,0,y,a):
        z.kutu(0,.55,0,1.0,.08,1.9,'tahta'); [z.kutu(s*.5,.6,0,.06,.32,1.9,'eski') for s in(-1,1)]; z.kutu(0,.6,-.92,1.0,.32,.06,'eski'); [z.kiris((s*.3,.55,.9),(s*.3,.18,2.0),.07) for s in(-1,1)]
        for sx in(-1,1):
            for zz in(-.55,.55): teker(z,sx*.6,.42,zz,.42)
        if yuk=='saman': z.kaya(0,.95,0,.72,B(1.0,.93,.74),.62,'saz',2,.12,ts=1.2)
        if yuk=='kutuk': [z.tomruk((-.32+(i%4)*.21,.74+(i//4)*.19,-1.1),(-.32+(i%4)*.21,.74+(i//4)*.19,1.1),.10,None,7) for i in range(7)]
def teker(z,x,y,zz,r):
    with z.it(x,y,zz,R=rz(pi/2)):
        n=14
        for i in range(n): a,b=i/n*TAU,(i+1)/n*TAU; z.kiris((sin(a)*r,0,cos(a)*r),(sin(b)*r,0,cos(b)*r),.07,h=.07)
        for i in range(6): a=i/6*TAU; z.kiris((0,0,0),(sin(a)*r,0,cos(a)*r),.04)
        z.doner(0,-.08,0,[(.08,0),(.08,.16)],8,'metal',B(.4,.4,.42),kap=1,met=1)
def istif(z,x,y,a,n=6,L=1.7):
    with z.it(x,0,y,a):
        for i in range(n):
            for j in range(4): z.kutu(z.r.uniform(-.04,.04),.08+i*.105,(j-1.5)*.23,L*z.r.uniform(.94,1.03),.07,.2,'eski',B(1.5,1.25,.95)*z.r.uniform(.85,1.1))
            if i%2: [z.kutu(s*L*.32,.08+i*.105-.035,0,.07,.04,.95,'eski') for s in(-1,1)]
def carkli(z,x,y,zz,r,w=.7,eks='z',hiz=-.7):
    # su çarkı: kendi ekseninde döner (yerel x ekseni)
    z.altbas(z.nok(x,y,zz) if 0 else (x,y,zz))
    with z.it(0,0,0,R=rz(pi/2)):
        n=16
        for s in(-1,1):
            for i in range(n): a,b=i/n*TAU,(i+1)/n*TAU; z.kiris((sin(a)*r,s*w/2,cos(a)*r),(sin(b)*r,s*w/2,cos(b)*r),.10,h=.14); z.kiris((sin(a)*r*.72,s*w/2,cos(a)*r*.72),(sin(b)*r*.72,s*w/2,cos(b)*r*.72),.07)
            for i in range(8): a=i/8*TAU; z.kiris((0,s*w/2,0),(sin(a)*r,s*w/2,cos(a)*r),.08)
        for i in range(n): a=i/n*TAU; p=lambda q,v:B(sin(a)*q,v,cos(a)*q); z.dort(p(r*.70,-w/2),p(r*.70,w/2),p(r*1.05,w/2),p(r*1.05,-w/2),[0,0],[.4,0],[.4,.3],[0,.3],'eski'); z.dort(p(r*.70,w/2),p(r*.70,-w/2),p(r*1.05,-w/2),p(r*1.05,w/2),[0,0],[.4,0],[.4,.3],[0,.3],'eski')
        z.doner(0,-w*.75,0,[(.12,0),(.12,w*1.5)],10,'kiris',kap=1)
    z.altson('don',dict(ax=[1,0,0],hiz=hiz))
def dere(z,P,w,y=.13,ren=None):
    # kıvrılan su yolu: taş kıyı + su şeridi
    P=[B(p[0],0,p[1]) for p in P]; Q=[]; 
    for i in range(len(P)-1):
        p0,p1,p2,p3=P[max(0,i-1)],P[i],P[i+1],P[min(len(P)-1,i+2)]
        for t in np.linspace(0,1,6,endpoint=False): Q.append(.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t**3))
    Q.append(P[-1]); F=[];UU=[]; s=0
    for i in range(len(Q)-1):
        d=nrm(Q[i+1]-Q[i]); d0=nrm(Q[i]-Q[i-1]) if i else d; n0,n1=B(d0[2],0,-d0[0]),B(d[2],0,-d[0]); L=np.linalg.norm(Q[i+1]-Q[i]); a,b,c,e=Q[i]-n0*w/2,Q[i]+n0*w/2,Q[i+1]+n1*w/2,Q[i+1]-n1*w/2; [q.__setitem__(1,y) for q in(a,b,c,e)]; F+=[[a,b,c],[a,c,e]]; UU+=[[[0,s],[1,s],[1,s+L/w]],[[0,s],[1,s+L/w],[0,s+L/w]]]; s+=L/w
        for sg in(-1,1): q=Q[i]+n1*sg*(w/2+.1)*z.r.uniform(.95,1.08); z.kaya(q[0],y-.02,q[2],z.r.uniform(.15,.30),B(.75,.75,.72),.6,'kaya',1,.2)
    z.ekle(F,UU,'duz',renk('#1d4a52')*.6,sm=.2,met=.5); z.L[-1]['kes'][:]=2
def palmiye(z,x,y,h,a):
    P=[B(x+sin(a)*.18*h*t*t,h*t,y+cos(a)*.18*h*t*t) for t in np.linspace(0,1,6)]; [z.tomruk(P[i],P[i+1],.17-.018*i,B(1.1,.9,.7),7) for i in range(5)]; c=P[-1]; ren=renk('#4c6a28')*1.05
    for k in range(13):
        q=k/13*TAU*1.0+z.r.uniform(-.2,.2); L=1.55*z.r.uniform(.85,1.1); up=.5 if k%2 else .15; pr=c; 
        for i in range(4):
            t=(i+1)/4; nx=c+B(sin(q)*L*t,up*L*sin(t*2.0)*.75-L*t*t*.62,cos(q)*L*t); w0,w1=.30*(1-i/4*.55),.30*(1-t*.75); s_=B(cos(q),0,-sin(q)); dr=B(0,-.10,0)
            for sg in(-1,1): z.ekle([[pr,pr+s_*sg*w0+dr,nx+s_*sg*w1+dr],[pr,nx+s_*sg*w1+dr,nx]] if sg<0 else [[pr,nx+s_*sg*w1+dr,pr+s_*sg*w0+dr],[pr,nx,nx+s_*sg*w1+dr]],[[[0,0],[.2,0],[.2,.4]],[[0,0],[.2,.4],[0,.4]]],'duz',ren*z.r.uniform(.8,1.15),sm=.2,ru=.25*t); z.L[-1]['kes'][:]=2; q_=z.L[-1]; z.L.append({k_:(v.copy() if k_ not in('P','U','N') else v[:,::-1].copy()*(1 if k_!='N' else -1)) for k_,v in q_.items()})
            pr=nx
    [z.kaya(c[0]+sin(k)*.14,c[1]-.16,c[2]+cos(k)*.14,.09,renk('#a8662a'),1.,'duz',1) for k in(0,2,4)]
def oduncu(ad,col):
    z=Yapi(201+col); z.zemin(5.7,'toprak' if not col else 'camur',B(.9,.9,.8) if not col else B(1.6,1.3,.95),n=40,yam=.13); ct,cr=cati_(col)
    dere(z,[(-5.6,-3.6),(-3.6,-2.2),(-3.15,.2),(-3.5,2.4),(-4.6,4.8)],1.15)
    # hızar binası: çift sundurma, taş temel, çarkla bağlı mil
    kulube(z,-.7,-1.5,2.9,3.4,1.75,pi/2,'tahta',ct,B(1.1,1,.88),cr,1.35,1,1,sira=.26); carkli(z,-3.05,.95,-1.5,1.45); z.tomruk((-3.4,.95,-1.5),(-2.1,.95,-1.5),.09,None,8,kat='kiris'); [z.kiris((-3.62,-.2,-1.5+s*.35),(-3.62,1.05,-1.5),.13) for s in(-1,1)]
    with z.it(1.5,0,1.35): # açık hızar tezgâhı
        for sx in(-1,1):
            for sy in(-1,1): z.tomruk((sx*1.35,-.2,sy*1.05),(sx*1.35,1.85,sy*1.05),.10,None,7,kat='kiris'); z.kiris((sx*1.35,1.3,sy*1.05),(sx*.85,1.85,sy*1.05),.08)
        z.besik(0,1.88,0,2.7,2.1,.85,ct,cr,sac=.32,sira=.25,a=0); z.kutu(0,.55,0,.95,.10,2.3,'tahta'); [z.kutu(0,0,s*.8,.7,.55,.14,'eski') for s in(-1,1)]; z.tomruk((0,.80,-1.6),(0,.80,.9),.19,None,10)
    z.altbas((1.5,1.0,1.55)); z.kutu(0,-.42,0,.03,.84,.34,'metal',B(.75,.75,.78),met=1); [z.kiris((-.04,s*.45,-.24),(-.04,s*.45,.24),.07) for s in(-1,1)]; [z.kiris((-.04,-.45,s*.24),(-.04,.45,s*.24),.05) for s in(-1,1)]; z.altson('testere',dict(gen=.22,hiz=5.))
    odunluk(z,3.7,-2.7,6,.5,4,2.1,.17); odunluk(z,-1.1,3.9,5,-.3,3,1.9,.16); istif(z,3.95,.4,1.45,6); istif(z,3.6,3.0,1.1,4,1.5); istif(z,1.4,-4.2,.15,5)
    for x,y in((-1.7,2.4),(.1,3.0),(4.9,-1.0)): z.tomruk((x,-.2,y),(x+.02,.42,y),.24,None,9); z.esya('balta',x+.05,.42,y,.62,z.r.uniform(0,6),hed=220) if x!=.1 else None
    araba(z,.9,4.6,1.9,'kutuk'); z.esya('fici',.95,.05,-3.1,.7,1,hed=300); z.esya('fener',1.5,1.45,2.35,.32,0,hed=220,em=1); z.meta['isik']+=[[1.5,1.55,2.5,.5]]
    # yük vinci
    z.tomruk((2.9,-.2,-1.35),(2.9,2.7,-1.35),.13,None,8,kat='kiris'); z.altbas((2.9,2.45,-1.35)); z.tomruk((0,0,-.7),(0,.42,1.9),.09,None,7,kat='kiris'); z.kiris((0,.40,1.85),(0,-.75,1.85),.025); z.tomruk((-.7,-.92,1.85),(.7,-.92,1.85),.15,None,8); z.kiris((-.4,-.75,1.85),(0,-.45,1.85),.02); z.kiris((.4,-.75,1.85),(0,-.45,1.85),.02); z.altson('vinc',dict(ax=[0,1,0],gen=.75,hiz=.35))
    if col: palmiye(z,4.6,-4.0,3.0,1.); palmiye(z,-4.9,-1.0,2.6,4.)
    z.meta['is_']+=[['balta',-1.7,2.95,pi],['balta',4.35,-1.05,pi/2],['testere',1.5,2.75,pi]]; z.meta['yol']+=[[[1.6,3.6],[3.0,2.2],[2.9,-.6],[1.2,-3.2]]]; z.meta['talas']=[[1.5,.95,1.4]]
    yazdir(z,ad,(30000,10000,2600))
def firin(z,x,y,r,h,kat='tugla',ren=None):
    z.doner(x,-.2,y,[(r*1.08,0),(r*1.06,.35),(r,.6),(r*.93,h*.45),(r*.72,h*.75),(r*.42,h*.95),(r*.34,h*1.05),(r*.34,h*1.32),(r*.42,h*1.34),(r*.42,h*1.42),(r*.27,h*1.42),(r*.25,h*1.1)],22,kat,ren,sm=.5); z.meta['duman'].append([x,h*1.45,y,.95])
    pr=[(1.0,.6/h),(.93,.45),(.72,.75),(.42,.95)]; 
    for v in(.36,.62): q=r*float(np.interp(v,[b for _,b in pr],[a for a,_ in pr])); z.doner(x,h*v-.05,y,[(q*1.0,0),(q*1.02+.02,.02),(q*1.0+.01,.11),(q*.96,.12)],22,'metal',B(.45,.42,.4),met=1)
def ocak(z,x,y,r,a,w=.8,h=.85):
    with z.it(x,0,y,a):
        for i in range(9): t=pi*(i+.5)/9; z.kutu(cos(t)*w*.62,h*.45+sin(t)*w*.55-.09,r*.98,.24,.24,.42,'blok',B(.9,.75,.65),eg=.015)
        for s in(-1,1): z.kutu(s*w*.62,-.1,r*.98,.24,h*.62,.44,'blok',B(.9,.75,.65))
        z.dort((-w*.5,0,r*1.08),(w*.5,0,r*1.08),(w*.42,h*.86,r*1.04),(-w*.42,h*.86,r*1.04),[0,.1],[.1,.1],[.1,0],[0,0],'duz',renk('#ff6a18')*1.1,em=1.); z.meta['ates'].append([*z.nok(0,.22,r*1.2),.55]); z.meta['isik'].append([*z.nok(0,.4,r*1.6),1.1])
def kilci(ad,col):
    z=Yapi(221+col); z.zemin(5.7,'camur',B(1.25,.95,.75),n=40,yam=.13); ct,cr=cati_(col); KIL=renk('#9a6a4c')*1.9
    firin(z,-1.7,-1.6,1.45,2.35); ocak(z,-1.7,-1.6,1.38,.12); firin(z,-4.0,-.2,.85,1.35,ren=B(.9,.85,.8)); ocak(z,-4.0,-.2,.8,.5,.5,.6)
    # kademeli kil çukuru
    with z.it(2.6,0,-1.9):
        for i,(r,y) in enumerate(((2.35,.50),(1.75,.34),(1.15,.16))): z.doner(0,-.3,0,[(r*1.18,0),(r*1.12,y+.12),(r*1.0,y+.30),(r*.80,y+.26),(r*.74,y-.05)],22,'kaya',KIL*z.r.uniform(.85,1.05),yam=.06,sm=.4,a0=.55,a1=TAU-.35)
        su(z,0,.13,0,.95); [z.kaya(sin(a)*2.5,.1,cos(a)*2.5,z.r.uniform(.25,.5),KIL,.7,'kaya',1) for a in(.9,2.1,3.3,4.4,5.4)]; z.esya('kurek',.9,.35,.9,1.05,.5,hed=220,R=rx(.35)); z.kutu(.2,.05,2.3,.55,.07,2.2,'tahta',a=.1)
    # kurutma rafları, tuğla istifi
    for x,y,a in((3.55,2.2,1.3),(1.5,3.9,.2)):
        with z.it(x,0,y,a):
            for sx in(-1,0,1):
                for sy in(-1,1): z.kiris((sx*1.0,-.1,sy*.36),(sx*1.0,1.55+(.2 if sy<0 else 0),sy*.36),.08)
            for k in range(3): z.kutu(0,.28+k*.4,0,2.1,.05,.8,'tahta'); [z.kutu(-.85+i*.24,.33+k*.4,s*.18,.17,.10,.27,'duz',renk('#a3664a')*z.r.uniform(.8,1.15),eg=.006) for i in range(8) for s in(-1,1)]
            z.besik(0,1.55,0,.9,2.1,.42,ct,cr,sac=.2,sira=.2,a=pi/2)
    for x,y,a,n in((-.1,1.5,.2,5),(.95,1.15,1.2,4),(-1.05,1.05,.5,4)):
        with z.it(x,0,y,a): [z.kutu((i-1.5)*.25,.08+k*.135,(j-.5)*.36,.235,.125,.34,'duz',renk('#9c5f45')*z.r.uniform(.75,1.15),eg=.006) for k in range(n) for i in range(4) for j in range(2)]
    # çark ve çömlekler
    with z.it(-3.2,0,2.6,.4): z.kutu(0,0,0,.7,.45,.7,'eski'); 
    z.altbas((-3.2,.5,2.6)); z.doner(0,0,0,[(.36,0),(.36,.07)],18,'kiris',kap=1); z.doner(0,.07,0,[(.12,0),(.20,.14),(.17,.30),(.10,.38),(.14,.45)],16,'duz',renk('#b4683f')*1.1,sm=.4); z.altson('don',dict(ax=[0,1,0],hiz=4.))
    for i,(x,y) in enumerate(((-4.1,2.2),(-4.3,2.75),(-3.9,3.3),(-3.3,3.6),(-2.5,3.75))): s=z.r.uniform(.75,1.15); z.doner(x,.04,y,[(.14*s,0),(.27*s,.20*s),(.24*s,.42*s),(.12*s,.55*s),(.17*s,.64*s)],16,'duz',renk(['#b4683f','#8f4a2b','#c98a5c'][i%3]),sm=.4)
    el_arabasi(z,.9,-.1,2.2,KIL); z.esya('kova',-.4,.05,.2,.38,0,hed=240); odunluk(z,-3.9,-3.0,5,.8,3,1.3,.12); z.esya('fener',-.35,.05,-.35,.36,0,hed=220)
    if col: palmiye(z,4.9,.4,2.9,1.2); palmiye(z,-2.4,-4.5,2.5,3.6)
    z.meta['is_']+=[['kazma',2.2,.0,pi],['kazma',3.6,-.4,2.6],['otur',-3.1,3.3,pi]]; z.meta['yol']+=[[[2.2,.9],[.4,2.4],[-1.6,2.4],[-1.8,.7]]]
    yazdir(z,ad,(28000,9500,2500))
def maden(ad,col):
    z=Yapi(241+col); z.zemin(5.7,'camur',B(1.45,1.2,.95) if col else B(.95,.93,.92),n=40,yam=.13); K=B(.95,.70,.50) if col else B(.42,.43,.45); ct,cr=cati_(col)
    # kaya kütlesi: büyük taranmış dokulu kütleler, damar damar cevher
    for i,(x,y,zz,r,sy) in enumerate(((0,.2,-3.0,2.75,1.02),(-2.6,.1,-2.6,2.0,.85),(2.6,.1,-2.7,2.05,.9),(1.1,1.7,-3.5,1.75,.95),(-1.4,1.3,-3.6,1.7,.9),(-3.9,0,-1.3,1.15,.75),(3.9,0,-1.3,1.2,.8),(-4.3,0,-3.0,1.2,.7),(4.4,0,-3.1,1.1,.7))): z.kaya(x,y,zz,r,K*z.r.uniform(.88,1.08),sy,'kaya',4,.30,ts=3.4,sed=900+i,sm=.35)
    CV=renk('#6f8ea6') if not col else renk('#c9853a')
    TP=np.concatenate([q['P'] for q in z.L[1:10]]); nn=np.cross(TP[:,1]-TP[:,0],TP[:,2]-TP[:,0]); al=np.linalg.norm(nn,axis=1); nn/=al[:,None]; c=TP.mean(1); sc=sahne(TP,None); ac=ortu(sc,c,nn,12,3.,.01); ok=(ac>.45)&(c[:,1]>.5)&(c[:,1]<3.6)&(nn[:,2]>.05)&(np.abs(c[:,0])>1.35); id_=np.flatnonzero(ok); w=al[id_]/al[id_].sum()
    for i in z.r.choice(id_,9,p=w): # damar: kümeler
        for k in range(5): d=z.r.standard_normal(3)*.22; d-=nn[i]*(d@nn[i]); z.kaya(*(c[i]+d-nn[i]*.03),z.r.uniform(.07,.17),CV*z.r.uniform(.7,1.3),z.r.uniform(.9,1.6),'duz',1,.35); z.L[-1]['m'][:]=.9
    # tahkimli giriş
    with z.it(0,0,-.35):
        z.dort((-.85,0,-.55),(.85,0,-.55),(.85,2.0,-.55),(-.85,2.0,-.55),[0,0],[.1,0],[.1,.1],[0,.1],'duz',renk('#0a0705')); z.kutu(0,0,-.95,1.9,2.1,.7,'duz',renk('#0a0705'))
        for zz in(0,.75,1.4):
            h=2.05-.05*zz
            for s in(-1,1): z.tomruk((s*1.05,-.2,zz),(s*.92,h,zz),.15,None,8,kat='kiris')
            z.tomruk((-1.35,h+.12,zz),(1.35,h+.12,zz),.17,None,8,kat='kiris'); [z.kiris((s*.95,h-.5,zz),(s*.45,h,zz),.1) for s in(-1,1)]
        for i in range(9): z.kutu(-1.2+i*.3,2.32,.7,.27,.07,1.9,'eski',eg=.02)
        for s in(-1,1): [z.kutu(s*1.12,.1+i*.36,.7,.07,.32,1.75,'eski',eg=.015) for i in range(5)]
        z.esya('kazma',0,2.45,1.52,.62,0,hed=300,R=rz(.9)); z.esya('fener',.72,1.45,1.62,.34,0,hed=240); z.esya('fener',-.72,1.45,1.62,.34,0,hed=240); z.meta['isik']+=[[s*.72,1.6,1.4,.8] for s in(-1,1)]
    # raylar ve vagon
    for s in(-1,1): z.kiris((s*.33,.14,-.6),(s*.33,.14,4.7),.06,'metal',B(.6,.55,.5),h=.09,met=1)
    for i in range(12): z.kutu(0,.03,-.4+i*.46,1.05,.08,.16,'eski',eg=.02)
    z.kutu(0,.0,4.95,1.2,.5,.22,'kiris')
    z.altbas((0,.16,2.2)); z.kutu(0,.22,0,.78,.52,1.15,'metal',B(.42,.40,.38),tp=1.16,met=1); [z.kutu(0,y,0,w,.06,d,'metal',B(.3,.28,.27),met=1) for y,w,d in((.24,.84,1.2),(.70,.95,1.36))]; [z.kaya(z.r.uniform(-.25,.25),.80,z.r.uniform(-.42,.42),.17,CV*z.r.uniform(.6,1.1) if i%3 else K,.8,'duz' if i%3 else 'kaya',1,.3) for i in range(12)]
    for sx in(-1,1):
        for sy in(-1,1):
            with z.it(sx*.36,.12,sy*.36,R=rz(pi/2)): z.doner(0,-.04,0,[(.0,0),(.16,0),(.16,.08),(.0,.08)],12,'metal',B(.35,.33,.32),met=1)
    z.altson('vagon',dict(yol=[[0,.16,-1.1],[0,.16,4.1]],hiz=.75))
    # çıkrık kulesi
    with z.it(-2.9,0,1.5,.35):
        z.doner(0,-.2,0,[(.85,0),(.82,.5),(.62,.52),(.6,.1)],14,'tas',sm=.8); z.doner(0,.12,0,[(.62,0)],14,'duz',renk('#0a0705'),kap=1)
        for sx in(-1,1):
            for sy in(-1,1): z.tomruk((sx*.95,-.2,sy*.75),(sx*.28,2.75,sy*.22),.09,None,7,kat='kiris')
        [z.kiris((s*.62,1.3,-.5),(s*.62,1.3,.5),.07) for s in(-1,1)]; [z.kiris((-.62,1.3,s*.5),(.62,1.3,s*.5),.07) for s in(-1,1)]; z.kiris((0,2.4,0),(0,.75,0),.025); z.esya('kova',0,.5,0,.36,0,hed=200); p=z.nok(0,2.55,0)
    z.altbas(tuple(p)); 
    with z.it(0,0,0,R=rz(pi/2)):
        for i in range(14): a,b=i/14*TAU,(i+1)/14*TAU; z.kiris((sin(a)*.5,0,cos(a)*.5),(sin(b)*.5,0,cos(b)*.5),.07,h=.12)
        [z.kiris((0,0,0),(sin(i/6*TAU)*.5,0,cos(i/6*TAU)*.5),.045) for i in range(6)]; z.doner(0,-.35,0,[(.05,0),(.05,.7)],8,'metal',B(.5,.5,.5),met=1)
    z.altson('don',dict(ax=[1,0,0],hiz=1.1))
    # ergitme ocağı, sundurma, cevher yığını
    firin(z,3.2,1.6,.95,1.75,'tas',B(.8,.75,.72)); ocak(z,3.2,1.6,.9,-.6,.6,.7); kulube(z,4.1,3.6,1.5,1.7,1.15,-1.9,'tahta',ct,None,cr,.8,1,0,sira=.22)
    for i in range(16): z.kaya(1.7+z.r.normal()*.38,.12+z.r.uniform(0,.35),3.3+z.r.normal()*.38,z.r.uniform(.14,.27),CV*z.r.uniform(.5,1.1) if i%2 else K,.85,'duz' if i%2 else 'kaya',1,.3)
    el_arabasi(z,-1.5,3.6,2.6,K); z.esya('kazma',-1.15,.05,2.4,.95,.4,hed=300,R=rx(-.3)); z.esya('balyoz',-3.9,.05,2.9,.9,1.4,B(.6,.55,.5),hed=200,R=rx(-.3)); z.esya('fici',-4.2,.05,2.2,.75,.4,hed=320); z.esya('sandik1',-3.7,.05,3.6,.6,.2,hed=220)
    z.meta['is_']+=[['kazma',-1.9,-.05,pi+.3],['kazma',2.2,-.25,pi-.35],['kazma',.95,3.1,1.3],['dur',3.0,3.0,.4+pi]]; z.meta['yol']+=[[[1.1,1.6],[2.0,2.6],[.9,4.5],[-1.5,4.4],[-2.0,2.8]]]
    yazdir(z,ad,(34000,12000,3200))
def bugday(z,x,y,w,d,sa,ren,yog=1.):
    # başaklı ekin: ince yapraklar rüzgârda salınır
    with z.it(x,0,y):
        z.kutu(0,-.2,0,w,.32,d,'camur',B(.95,.72,.5),tp=.97); m=int(d/.27)
        for i in range(m):
            zz=(i+.5)/m*d-d/2; z.kutu(0,.10,zz,w*.97,.07,.16,'camur',B(1.1,.85,.6),tp=.8,eg=.02); n=int(w/.085*yog); X=(np.arange(n)+.5)/n*w-w/2+z.r.uniform(-.05,.05,n); H=z.r.uniform(.62,.92,n); F=[];UU=[];R=[];C=[]
            for q,h in zip(X,H):
                for _ in range(2):
                    a=z.r.uniform(0,pi); dx,dz=cos(a),sin(a); ex,ez=z.r.uniform(-.13,.13,2); p=B(q+z.r.uniform(-.05,.05),.12,zz+z.r.uniform(-.09,.09)); hh=h*z.r.uniform(.85,1.1); k=ren*z.r.uniform(.7,1.2); W1,W2=.022,.040
                    for sg in(1,-1): v=B(dx*sg,0,dz*sg); t0=p+B(ex*.7,hh*.70,ez*.7); F+=[[p-v*W1,p+v*W1,t0],[t0-v*W2+B(0,-.03,0),t0+v*W2,p+B(ex*1.35,hh*1.06,ez*1.35)]]; UU+=[[[0,0],[.1,0],[.05,.4]],[[0,0],[.1,0],[.05,.2]]]; R+=[[0,0,.4],[.4,.4,.7]]; C+=[[k*B(.35,.42,.22),k*B(.35,.42,.22),k*B(.7,.75,.5)],[k*.95,k*.95,k*1.2]]
            z.ekle(F,UU,'duz',np.array(C),sm=-2,ru=np.array(R)); z.L[-1]['kes'][:]=2; z.L[-1]['N'][:]=nrm(z.L[-1]['N']*.35+B(0,1,0)); z.L[-1]['ot']=1
def ciftlik(ad,col):
    z=Yapi(261+col); z.zemin(5.8,'toprak' if not col else 'camur',B(.95,.95,.8) if not col else B(1.6,1.3,.95),n=40,yam=.11); ct,cr=('saz',SAZ) if not col else ('kire',B(.95,.85,.75)); ALT=renk('#d8a83c')*1.35
    bugday(z,1.9,1.55,3.7,2.6,0,ALT); bugday(z,1.9,-1.75,3.7,2.3,0,ALT*B(.75,.95,.6) if not col else ALT); bugday(z,-3.5,3.0,2.3,2.2,0,renk('#6f9a36')*1.5)
    cit(z,-.35,3.35,4.3,3.35); cit(z,4.3,3.35,4.3,-3.4); cit(z,4.3,-3.4,-.35,-3.4)
    # yel değirmeni
    X,Y_=-3.0,-2.4
    if not col: z.doner(X,-.3,Y_,[(1.35,0),(1.28,.8),(1.05,2.6),(.92,3.5)],18,'siva',B(1.05,1.02,.95),sm=.5); z.doner(X,-.3,Y_,[(1.42,0),(1.36,.75),(1.25,.80)],18,'tas',sm=.6)
    else: z.doner(X,-.3,Y_,[(1.35,0),(1.28,.8),(1.05,2.6),(.92,3.5)],18,'kumb',sm=.5)
    z.doner(X,1.45,Y_,[(1.62,0),(1.62,.08)],18,'tahta',kap=1); [z.kiris((X+sin(i/12*TAU)*1.55,1.5,Y_+cos(i/12*TAU)*1.55),(X+sin(i/12*TAU)*1.55,1.95,Y_+cos(i/12*TAU)*1.55),.05) for i in range(12)]; [z.kiris((X+sin(i/12*TAU)*1.55,1.93,Y_+cos(i/12*TAU)*1.55),(X+sin((i+1)/12*TAU)*1.55,1.93,Y_+cos((i+1)/12*TAU)*1.55),.05) for i in range(12)]; [z.kiris((X+sin(i/8*TAU)*1.1,.95,Y_+cos(i/8*TAU)*1.1),(X+sin(i/8*TAU)*1.55,1.45,Y_+cos(i/8*TAU)*1.55),.07) for i in range(8)]
    konik(z,X,3.18,Y_,1.18,1.25,ct,cr,18,.28); z.kapi(X+sin(.5)*1.2,.05,Y_+cos(.5)*1.2,.65,1.15,.5); [z.pencere(X+sin(a)*r,y,Y_+cos(a)*r,.28,.36,a) for a,y,r in((.6,2.35,.98),(-.7,2.3,1.0),(1.9,.7,1.21))]
    ya=.62; hx,hz=X+sin(ya)*1.02,Y_+cos(ya)*1.02; z.tomruk((X,3.35,Y_),(X+sin(ya)*1.5,3.35,Y_+cos(ya)*1.5),.10,None,8,kat='kiris')
    z.altbas((X+sin(ya)*1.48,3.35,Y_+cos(ya)*1.48))
    with z.it(0,0,0,ya):
        for i in range(4):
            with z.it(0,0,0,R=rz(i*pi/2+.3)):
                z.kiris((0,0,.02),(0,2.75,.02),.09); [z.kiris((.0,.6+k*.3,.02),(.62,.6+k*.3,-.06),.035) for k in range(8)]; z.kiris((.62,.6,-.06),(.62,2.7,-.06),.035); z.bez([(.05,.62,.05),(.60,.62,-.03),(.60,2.66,-.03),(.05,2.66,.05)],B(.62,.55,.44),n=(2,5),dal=.03)
        z.kaya(0,0,.1,.17,None,1.,'kiris',1,0.)
    z.altson('don',dict(ax=[round(sin(ya),4),0,round(cos(ya),4)],hiz=.55))
    kulube(z,-2.2,.35,1.7,2.1,1.2,pi/2-.15,'siva' if not col else 'kumb',ct,None,cr,1.1,1,1,sira=.25)
    for x,y,s in((-4.7,.6,.55),(-4.45,1.5,.42),(-.7,4.5,.5)): z.kaya(x,s*.55,y,s,B(.95,.88,.70),.95,'saz',2,.10,ts=.9); z.kaya(x,s*1.15,y,s*.55,B(1.0,.93,.74),1.0,'saz',2,.1,ts=.9)
    araba(z,-1.0,4.75-.4,1.75,'saman'); z.esya('sepet1',-1.15,.05,1.65,.36,.4,hed=260); z.esya('sepet2',-1.5,.05,1.9,.32,.4,hed=260); z.esya('kova',-1.0,.05,.95,.36,0,hed=200)
    # korkuluk
    z.kiris((1.9,0,.05),(1.9,1.75,.05),.07); z.kiris((1.3,1.28,.05),(2.5,1.28,.05),.055); z.bez([(1.45,.55,.09),(2.35,.55,.09),(2.45,1.36,.07),(1.35,1.36,.07)],renk('#8a3a2a'),lambda u,v:(1-v)*.5+abs(u-.5)*.4,n=(5,4)); z.kaya(1.9,1.66,.05,.17,renk('#d6b878')*1.4,1.05,'saz',1,.05,ts=.6); z.doner(1.9,1.76,.05,[(.34,0),(.17,.05),(.12,.24),(.02,.30)],12,'saz',B(.9,.8,.55))
    if col: palmiye(z,-4.9,-.3,3.1,3.); palmiye(z,.4,-4.7,2.7,5.); dere(z,[(-.55,-3.1),(-.45,-1.2),(-.4,.2),(-.55,2.9)],.45)
    z.meta['is_']+=[['bic',.2,3.0,pi/2],['bic',3.4,.05,pi],['dur',-1.3,1.3,.6]]; z.meta['yol']+=[[[-.9,3.6],[-1.0,2.2],[-.7,-.6],[-1.3,-3.4]]]
    yazdir(z,ad,(38000,13000,3600))
def dikit(z,x,y,h,w,a,eg,sed,ren,ty=None):
    # yontulmuş dikilitaş: aşınmış, yosunlu, rün oymalı
    with z.it(x,0,y,R=ry(a)@rx(eg[0])@rz(eg[1])):
        n=7; q=np.random.default_rng(sed); W=[w*(1.12-.32*(i/n)**1.3)*q.uniform(.95,1.05) for i in range(n+1)]; D=[w*.46*(1.1-.25*(i/n))*q.uniform(.95,1.05) for i in range(n+1)]; K=[(-1,-.75),(-.75,-1),(.75,-1),(1,-.75),(1,.75),(.75,1),(-.75,1),(-1,.75)]; pt=lambda i,j:B(K[j%8][0]*W[i]/2,-.4+(h+.4)*i/n+(q.uniform(-.02,.02)),K[j%8][1]*D[i]/2)
        V=[[pt(i,j) for j in range(8)] for i in range(n+1)]; V[n]=[B(p[0]*.78,h+(p[0]*.35),p[2]*.7) for p in V[n]]; F=[];UU=[]
        for i in range(n):
            for j in range(8): p=[V[i][j],V[i+1][j],V[i+1][(j+1)%8],V[i][(j+1)%8]]; u=[[(j/8*3+(1 if k in(2,3) else 0)*3/8)*w*.55,-(p[k][1])/2.4] for k in range(4)]; F+=[[p[0],p[1],p[2]],[p[0],p[2],p[3]]]; UU+=[[u[0],u[1],u[2]],[u[0],u[2],u[3]]]
        c=np.mean(V[n],axis=0); F+=[[c,V[n][(j+1)%8],V[n][j]] for j in range(8)]; UU+=[[[0,0],[.2,0],[.2,.2]]]*8; P=np.array(F); nn=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]); m=P.mean(1)-B(0,h/2,0)*0-np.c_[np.zeros(len(P)),P.mean(1)[:,1],np.zeros(len(P))]; ters=(nn*m).sum(1)<0; ters[-8:]=nn[-8:,1]<0; P[ters]=P[ters][:,::-1]; UU=np.array(UU); UU[ters]=UU[ters][:,::-1]; z.ekle(P,UU,'kaya',ren,sm=.6,)
        rün(z,0,h*.20,w*.46*.5*1.03,h*.62,0,ty,.05); rün(z,0,h*.30,-w*.46*.5*1.03,h*.4,pi,ty,.05)
        z.kaya(-.1,h*.02,.1,w*.55,ren*.9,.35,'kaya',2,.2)
def kutsal(ad,col):
    z=Yapi(281); TY=renk('#1fe0a0')*.42; TS_=B(.80,.84,.86); z.zemin(5.9,'toprak',B(.85,.9,.8),n=44,yam=.10); z.doner(0,-.15,0,[(4.55,0),(4.5,.30),(4.35,.34)],32,'blok',B(.9,.95,.95),sm=.8); z.doner(0,.19,0,[(4.38,0)],32,'avlu',B(1.1,1.15,1.15),kap=1)
    for i in range(3): z.doner(0,.18+.16*i,0,[(2.5-.42*i,0),(2.48-.42*i,.13),(2.42-.42*i,.17)],28,'blok',B(.95,1.0,1.0)*(1-.05*i),kap=1,sm=.8)
    # yerde ışıyan halka ve ışınlar
    for r in(3.05,3.35): [z.kiris((sin(i/40*TAU)*r,.205,cos(i/40*TAU)*r),(sin((i+.93)/40*TAU)*r,.205,cos((i+.93)/40*TAU)*r),.05,'duz',TY,h=.03) for i in range(40)]; 
    for L in z.L[-80:]: L['e'][:]=1.
    for i in range(16): 
        a=(i+.5)/16*TAU
        with z.it(sin(a)*3.2,.20,cos(a)*3.2,R=ry(a)@rx(-pi/2)): rün(z,0,-.12,0,.5,0,TY,.035)
    for i in range(9):
        a=i/9*TAU+.35; h=[3.1,2.7,3.3,2.5,3.0,2.8,3.2,2.6,2.9][i]
        if i==4: # devrik taş
            with z.it(sin(a)*4.6,.35,cos(a)*4.6,R=ry(a+.5)@rx(pi/2-.12)): dikit(z,0,0,2.4,.95,0,(0,0),70,TS_,TY*.5)
            continue
        dikit(z,sin(a)*4.3,cos(a)*4.3,h,1.05,a+pi,(z.r.uniform(-.06,.06),z.r.uniform(-.07,.07)),60+i,TS_*z.r.uniform(.88,1.06),TY)
    for i0,i1 in((0,1),(6,7)): # üstte lento
        a,b=i0/9*TAU+.35,i1/9*TAU+.35; p,q=B(sin(a)*4.3,2.95,cos(a)*4.3),B(sin(b)*4.3,2.95,cos(b)*4.3); m=(p+q)/2; L=np.linalg.norm(q-p)+1.1; z.kaya(m[0],m[1]+.12,m[2],.5,TS_,.5,'kaya',2,.1) if 0 else None
        with z.it(m[0],m[1]-.02,m[2],math.atan2(m[0],m[2])): z.kutu(0,0,0,L,.42,.62,'kaya',TS_,eg=.05,tp=.95,ts=2.4)
    # sunak: su dolu taş çanak + yüzen kristal taş
    z.doner(0,.62,0,[(1.0,0),(.62,.12),(.48,.45),(.62,.72),(1.02,.92),(1.06,1.02),(.92,1.03),(.85,.90)],24,'blok',B(.95,1,1),sm=.5); su(z,0,1.54,0,.90); [z.kutu(sin(a)*1.72,.5,cos(a)*1.72,.34,.62,.34,'blok',a=a,tp=.8) for a in(.785,2.356,3.927,5.498)]
    for a in(.785,2.356,3.927,5.498): z.kaya(sin(a)*1.72,1.18,cos(a)*1.72,.13,TY*1.1,1.5,'duz',1,.2); z.L[-1]['e'][:]=1.
    z.altbas((0,3.1,0)); P,F=ikos(1); z.kaya(0,0,0,.52,B(.45,.55,.6),1.9,'kaya',2,.18,ts=2.); 
    for i in range(7): a=i/7*TAU; z.kiris((sin(a)*.36,-.55,cos(a)*.36),(sin(a+.5)*.40,.55,cos(a+.5)*.40),.07,'duz',TY*1.2); z.L[-1]['e'][:]=1.
    z.altson('yuz',dict(ax=[0,1,0],hiz=.45,gen=.16))
    z.altbas((0,3.0,0)); [z.kaya(sin(i/6*TAU)*1.55,[.25,-.2,.1,-.3,.3,-.05][i],cos(i/6*TAU)*1.55,[.20,.27,.17,.24,.21,.28][i],TS_,1.,'kaya',2,.25,ts=2.) for i in range(6)]; z.altson('yuz',dict(ax=[0,1,0],hiz=-.22,gen=.10))
    for a,s in((2.62+.1,1.),(3.66-.1,1.)): z.kutu(sin(a)*5.2,-.2,cos(a)*5.2,.9,.62,.9,'blok',a=a+pi,tp=.94); z.esya('heykel',sin(a)*5.2,.42,cos(a)*5.2,1.75,a+pi,B(.9,.95,.95),hed=1500)
    for i in range(3): z.kutu(0,.16-.10*i,4.5+i*.3,1.7,.12,.34,'blok',eg=.015)
    for _ in range(14): a=z.r.uniform(0,TAU); r=z.r.uniform(4.8,5.6); z.kaya(sin(a)*r,.05,cos(a)*r,z.r.uniform(.12,.32),TS_*.9,.7,'kaya',1,.25)
    z.meta['rün']=[[0,3.1,0,1.]]+[[sin(a)*1.72,1.3,cos(a)*1.72,.3] for a in(.785,2.356,3.927,5.498)]; z.meta['is_']+=[['dua',0,2.75,pi],['dua',-2.6,-.9,1.24],['dua',2.6,-.9,-1.24]]
    yazdir(z,ad,(34000,12000,3200))
if __name__=='__main__':
    for a in sys.argv[1:]:
        {'f0':oduncu,'f2':kilci,'f4':maden,'f6':ciftlik,'ha':kutsal}[a[:2]](a,int(a[-1]) if a[-1].isdigit() else 0)
