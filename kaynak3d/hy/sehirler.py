from yapilar import *
import yapilar as Y
BAN=[renk('#1f56a8'),renk('#0f8a86'),renk('#3f8a2a')]; KOT=renk('#8c1712')
MAVI=B(.62,.74,1.0)
def salon0(z,x,y,s,isik=1.,ban=None):
    # kuzey beyi salonu: taş kaide, oymalı ahşap, çift kademeli çatı, ejder başlı alınlıklar
    with z.it(x,0,y,0,s):
        z.kutu(0,-.3,0,4.6,.95,6.0,'tas',eg=.02); z.kutu(0,.62,0,4.75,.1,6.15,'blok')
        for i in range(4): z.kutu(0,.62-.16*(i+1),3.2+i*.24,2.0+i*.15,.18,.3,'blok',eg=.01)
        z.kutu(0,.7,0,3.7,1.75,5.1,'tahta',B(1.1,1.0,.9)); 
        for i in range(6):
            for sx in(-1,1): z.tomruk((sx*2.05,.7,-2.45+i*.98),(sx*2.05,2.05,-2.45+i*.98),.12,None,8,kat='kiris'); z.kiris((sx*2.05,1.7,-2.45+i*.98),(sx*1.85,2.4,-2.45+i*.98),.09)
        for i in range(5):
            for sx in(-1,1): z.pencere(sx*1.86,1.25,-1.96+i*.98,.3,.5,sx*pi/2,isik)
        # alt sundurma + ana çatı
        for sx in(-1,1):
            a,b=((sx*2.55,1.95,3.0*sx),(sx*2.55,1.95,-3.0*sx)); z.yuzey(a,b,(sx*1.75,2.62,-2.85*sx),(sx*1.75,2.62,2.85*sx),'ardu',MAVI,.24,.05,ucs=.1)
        z.besik(0,2.42,0,3.3,5.2,2.35,'ardu',MAVI,sac=.38,sira=.27,alin=('tahta',B(1.15,1.05,.95)),ucs=.1,sag=.05)
        for q in(-1,1):
            for s_ in(-1,1): z.kiris((s_*.05,4.75,q*3.0),(-s_*.5,5.45,q*3.12),.13); z.kiris((-s_*.5,5.45,q*3.12),(-s_*.72,5.35,q*3.16),.1); z.kiris((-s_*.55,5.42,q*3.12),(-s_*.62,5.72,q*3.12),.06)
            z.kiris((-1.35,2.95,q*2.66),(1.35,2.95,q*2.66),.12); z.kiris((0,2.4,q*2.66),(0,4.5,q*2.66),.13); [z.kiris((s_*1.1,2.45,q*2.66),(s_*.1,4.1,q*2.66),.1) for s_ in(-1,1)]
        # giriş kapısı ve revak
        with z.it(0,.68,2.55): z.besik(0,1.75,.55,1.9,1.2,1.05,'ardu',MAVI,sac=.22,sira=.25,alin=('eski',None)); [z.tomruk((s_*.92,0,1.05),(s_*.92,1.8,1.05),.12,None,8,kat='kiris') for s_ in(-1,1)]; z.kapi(0,0,.03,1.15,1.5); z.kiris((-1.05,1.78,1.05),(1.05,1.78,1.05),.13)
        for s_ in(-1,1): z.bez([(s_*1.42-.28,.95,2.62),(s_*1.42+.28,.95,2.62),(s_*1.42+.28,2.25,2.6),(s_*1.42-.28,2.25,2.6)],ban,lambda u,v:(1-v)*.18,n=(3,5)); z.kiris((s_*1.42-.36,2.25,2.62),(s_*1.42+.36,2.25,2.62),.05)
        z.kutu(-.75,3.6,-1.2,.5,1.9,.5,'tas',eg=.02); z.kutu(-.75,5.5,-1.2,.62,.12,.62,'blok'); z.meta['duman'].append([*z.nok(-.75,5.75,-1.2),.7*s])
def burc0(z,x,y,r,h,s=1.,ban=None,isik=1.):
    # iç kale kulesi
    with z.it(x,0,y,0,s):
        z.kutu(0,-.3,0,r*2.3,1.0,r*2.3,'blok',tp=.94); z.kutu(0,.5,0,r*2,h-.5,r*2,'tas',tp=.95); 
        for a in range(4):
            with z.it(0,0,0,a*pi/2): z.kiris((r*.96,.6,r*.96),(r*.93,h,r*.93),.24,'blok'); [z.pencere(q*r*.45,h*v,r*(1-.05*v)+.005,.22,.5,0,isik) for v in(.38,.66) for q in(-1,1)]; z.kutu(0,h-.1,r*1.02,r*2.2,.18,.22,'blok'); [z.kutu(q*r*.5,h+.05,r*1.05,r*.3,.36,.18,'tas') for q in(-2,-1,0,1,2)]
        for sx in(-1,1):
            for sy in(-1,1): z.tomruk((sx*r*.8,h,sy*r*.8),(sx*r*.8,h+.75,sy*r*.8),.07,None,6,kat='kiris')
        z.besik(0,h+.75,0,r*1.9,r*1.9,r*1.5,'ardu',MAVI,sac=.25,sira=.26); z.bayrak(0,h+.7+r*1.45,0,1.5,1.0,.55,ban,.5)
def saray1(z,x,y,s,kat,isik=1.,ban=None):
    with z.it(x,0,y,0,s):
        z.kutu(0,-.3,0,5.4,.8,5.0,'kum',eg=.01); [z.kutu(0,.5-.13*(i+1),2.55+i*.25,2.2,.15,.3,'kumb') for i in range(4)]
        z.kutu(0,.5,0,4.4,2.3,4.0,'kumb',tp=.98); z.kutu(0,2.75,0,4.6,.16,4.2,'kum')
        for a in range(4):
            with z.it(0,0,0,a*pi/2):
                w=2.2 if a%2==0 else 2.0; d=2.0 if a%2==0 else 2.2
                for i in range(7): z.kutu((i-3)*w*.31,2.9,d,.28,.36,.16,'kumb',tp=.7)
                for q in(-1,1): 
                    z.pencere(q*w*.55,1.15,d*.985,.42,.85,0,isik); z.doner(q*w*.55,2.0,d*.985,[(.24,0),(.24,.05)],10,'kum',a0=-pi/2,a1=pi/2)
        # taç kapı
        z.kutu(0,.5,2.05,1.7,2.65,.5,'kum'); z.kutu(0,3.1,2.05,1.9,.14,.62,'kumb'); z.kapi(0,.5,2.31,.95,1.55); [z.bez([(q*1.45-.25,1.0,2.12),(q*1.45+.25,1.0,2.12),(q*1.45+.25,2.5,2.1),(q*1.45-.25,2.5,2.1)],ban,lambda u,v:(1-v)*.18,n=(3,5)) for q in(-1,1)]
        z.kutu(0,2.85,-.2,2.9,.95,2.7,'kumb',tp=.98); z.kutu(0,3.75,-.2,3.05,.12,2.85,'kum'); [z.pencere(q*.8,3.1,1.16,.3,.5,0,isik) for q in(-1,0,1)]
        kubbe(z,0,3.85,-.2,1.25)
        for q in(-1,1): kubbe(z,q*1.75,2.95,1.45,.42); 
        if kat>1:
            for q in(-1,1):
                for w in((-1,) if kat<3 else (-1,1)):
                    X,Z_=q*2.45,w*2.15; h=5.2 if w<0 else 4.3; z.kutu(X,-.3,Z_,.95,1.2,.95,'kum',tp=.9); z.doner(X,.8,Z_,[(.38,0),(.33,h-1.2)],12,'kumb',sm=.6); z.doner(X,h-.45,Z_,[(.33,0),(.56,.2),(.56,.36),(.5,.36)],12,'kum',kap=1); [z.kutu(X+sin(j/8*TAU)*.5,h-.1,Z_+cos(j/8*TAU)*.5,.1,.22,.06,'kumb',a=j/8*TAU) for j in range(8)]; z.doner(X,h-.1,Z_,[(.24,0),(.23,.85)],10,'kumb'); konikk(z,X,h+.72,Z_,.34,.85)
def konikk(z,x,y,zz,r,h): z.doner(x,y,zz,[(r,0),(r*.96,.06),(r*.55,h*.5),(.02,h)],14,'siva',renk('#3fa9a2')*2.2,sm=.5); z.kiris((x,y+h-.05,zz),(x,y+h+.35,zz),.035,'metal',renk('#e0b050')*1.6,met=1)
def konak2(z,x,y,s,kat,isik=1.,ban=None):
    # orman halkı büyük salonu: iki katlı yuvarlak saz çatı, oyma direkler, halka sundurma
    with z.it(x,0,y,0,s):
        z.doner(0,-.3,0,[(3.35,0),(3.2,.75)],24,'tas',kap=0,sm=.8); z.doner(0,.44,0,[(3.25,0)],24,'avlu',kap=1); [z.kutu(0,.44-.14*(i+1),3.15+i*.24,1.7,.16,.3,'blok',eg=.01) for i in range(3)]
        z.doner(0,.44,0,[(2.25,0),(2.2,1.75)],20,'tas',sm=.6); z.kapi(0,.45,2.2,1.05,1.45)
        for i in range(12):
            a=(i+.5)/12*TAU; z.tomruk((sin(a)*2.95,.44,cos(a)*2.95),(sin(a)*2.95,1.95,cos(a)*2.95),.12,None,8,kat='kiris'); z.kiris((sin(a)*2.95,1.62,cos(a)*2.95),(sin(a)*2.35,2.15,cos(a)*2.35),.08)
            if i not in(0,11): z.pencere(sin(a)*2.24,1.15,cos(a)*2.24,.34,.44,a,isik)
        konik(z,0,1.9,0,3.65,1.75,'saz',B(.84,.84,.78),26,.42,0); z.doner(0,2.95,0,[(1.55,0),(1.5,1.0)],18,'siva',B(1.05,1,.9),sm=.6)
        for i in range(8): a=i/8*TAU; z.kiris((sin(a)*1.55,2.9,cos(a)*1.55),(sin(a)*1.52,4.0,cos(a)*1.52),.1); z.pencere(sin(a+.39)*1.53,3.35,cos(a+.39)*1.53,.32,.34,a+.39,isik)
        konik(z,0,3.92,0,2.15,2.3,'saz',B(.88,.88,.82),22,.42,0); z.doner(0,6.0,0,[(.34,0),(.28,.14),(.1,.4),(.02,.6)],10,'saz',B(.62,.60,.52)); [z.kiris((sin(q)*.3,5.95,cos(q)*.3),(-sin(q)*.34,6.75,-cos(q)*.34),.07) for q in(.4,2.5,4.4)]; z.meta['duman'].append([*z.nok(0,6.7,0),.7*s])
        for q in(-1,1): z.bez([(q*1.25-.25,.9,2.98),(q*1.25+.25,.9,2.98),(q*1.25+.25,2.0,2.98),(q*1.25-.25,2.0,2.98)],ban,lambda u,v:(1-v)*.2,n=(3,5)); totem(z,q*2.0,4.0,1.7,0)
def totem(z,x,y,h,a,ren=None):
    with z.it(x,0,y,a):
        z.tomruk((0,-.2,0),(0,h,0),.16,None,9,kat='kiris'); 
        for i in range(3): v=h*(.35+.25*i); z.kaya(0,v,.06,.2,renk('#a5774a')*1.2,.8,'kiris',1,.1); [z.kaya(s*.08,v+.05,.23,.035,renk('#1a0f08'),1.,'duz',1,0.) for s in(-1,1)]
        [z.kiris((0,h-.05,0),(s*.5,h+.3,0),.09) for s in(-1,1)]
def sehir(ad,tr,k,npc=0):
    Y.tr1=int(tr==1); z=Yapi(100+tr*10+k+npc*50); ban=KOT if npc else BAN[tr]; R=5.55; isik=1.
    z.zemin(6.6,'camur',B(1.7,1.4,1.0) if tr==1 else B(1.1,1.02,.92),n=40,yam=.08); z.doner(0,.125,0,[(4.7,0)],30,'parke' if tr<2 else 'avlu',B(1.35,1.15,.85) if tr==1 else B(.95,.95,.95),kap=1); z.L[-1]['kes'][:]=1; z.kutu(0,-.2,5.6,1.7,.33,2.6,'parke' if tr<2 else 'avlu',B(1.35,1.15,.85) if tr==1 else None)
    cr=dict(cati='ardu',cren=MAVI) if tr==0 else dict(cati=None) if tr==1 else dict(cati='saz',cren=B(.86,.86,.80))
    if k==2 and tr!=1:
        palisat(z,R,.24,TAU-.24,1.55); [gozcu(z,s*1.45,5.35,2.0,0,'ardu' if tr==0 else 'saz',MAVI if tr==0 else B(.86,.86,.80),1.05,0) for s in(-1,1)]; z.kiris((-1.0,2.05,5.4),(1.0,2.05,5.4),.16); z.kiris((-1.0,1.7,5.4),(1.0,1.7,5.4),.11); z.esya('heykel',0,2.1,5.4,.45,0,hed=300) if 0 else None
        for s in(-1,1): z.meta['isik'].append([s*1.45,1.6,6.0,.5])
    else: sur(z,R,12,{2:1.15,3:1.45,4:1.65,5:1.85}[k],'kum' if tr==1 else 'tas',B(1.05,1.0,.95) if tr==1 else None,kule={2:3,3:3,4:2,5:1}[k],kh=1.45 if k<5 else 1.6,kr={2:.5,3:.55,4:.6,5:.62}[k],tur='kare' if tr==1 else 'yuv',bay=ban,**cr)
    n={2:5,3:7,4:8,5:9}[k]; s={2:.62,3:.72,4:.8,5:.86}[k]
    if tr==0: salon0(z,0,-.9,s,isik,ban); [burc0(z,q*1.05*s*2.0,-3.0,.55,3.4+k*.25,1.,ban) for q in((-1,1) if k==5 else (1,) if k==4 else ())]
    elif tr==1: saray1(z,0,-.9,s*.95,{2:1,3:2,4:2,5:3}[k],isik,ban)
    else: konak2(z,0,-.7,s*.92,k,isik,ban)
    ar=np.linspace(.78,TAU-.78,n)
    for i,a in enumerate(ar):
        r=4.05+z.r.uniform(-.1,.12); x,y=sin(a)*r,cos(a)*r; yn=a+pi+z.r.uniform(-.2,.2); u=z.r.uniform(.92,1.12)*(.92 if n>7 else 1.)
        if tr==0: kulube(z,x,y,1.35*u,1.6*u,.98*u,yn,['siva','tahta','siva'][i%3],['ardu','saz','ardu'][i%3],None,[MAVI,B(.86,.86,.80),MAVI*.9][i%3],.95*u,1,i%2,isik=isik,sira=.2,alin=['siva','tahta','tahta'][i%3])
        elif tr==1: kumEv(z,x,y,1.45*u,1.35*u,1.15*u,yn,['siva','kumb','siva'][i%3],[B(1.2,1.05,.85),None,B(1.1,.95,.8)][i%3],i%3==1,i%4==0,isik,ban*.9 if i%2 else None)
        else: yuvarlak(z,x,y,.78*u,.95*u,yn,1.25*u,isik=isik,duvar=['tas','siva','tas'][i%3],baca=i%2,pen=2)
    kuyu(z,1.75,2.55,*(('ardu',MAVI) if tr==0 else ('kire',None) if tr==1 else ('saz',B(.86,.86,.80))),kat='tas' if tr!=1 else 'kum')
    if k>2: tezgah(z,-1.75,2.75,.5,ban); tezgah(z,-2.6,1.9,1.0,renk('#c9a24a')) if k>3 else None
    z.esya('fici',2.55,.1,1.75,.42,.3,hed=260); z.esya('fici',2.8,.1,2.05,.4,1.3,hed=260); z.esya('sandik1',2.35,.1,2.15,.3,.7,hed=160)
    if npc:
        for a in np.linspace(.5,TAU-.5,16): [(z.tomruk((sin(b)*5.95,-.1,cos(b)*5.95),(sin(b)*6.55,.62,cos(b)*6.55),.075,None,6,uc='eski'),z.tomruk((sin(b)*6.54,.61,cos(b)*6.54),(sin(b)*6.72,.83,cos(b)*6.72),.035,renk('#d9b88a')*1.5,5,kat='kiris')) for b in(a-.06,a,a+.06)]
        ates(z,0,3.3,.7)
    for a in(-.45,.45): z.bayrak(sin(a)*3.0,.1,cos(a)*3.0,2.4,1.05,.6,ban,0,tur='asma')
    z.meta['yol']+=[[[0,5.0],[0,3.4],[1.2,3.0],[2.9,.6],[2.7,-1.6]],[[-.6,4.4],[-2.4,2.9],[-3.0,.4],[-2.6,-1.8]]]; z.meta['is_'].append(['dur',1.2,2.3,.6]); z.meta['nobet']+=[[-.8,6.1,0],[.8,6.1,0]]
    yazdir(z,ad,{2:(24000,9000,2600),3:(30000,10000,2800),4:(34000,11000,3000),5:(38000,12000,3200)}[k])
def kaleci(ad,col):
    # ahşap hisar
    z=Yapi(31+col); z.zemin(6.5,'camur',B(1.6,1.3,.95) if col else B(1.12,1.04,.94),n=40,yam=.08); palisat(z,5.5,.26,TAU-.26,1.85,.15,.30)
    ct=('saz',B(1.0,.96,.86)) if col else ('pada',None)
    for x,y,h,a in((-1.55,5.35,2.5,0),(1.55,5.35,2.5,0),(-3.9,-3.6,2.9,2.4),(3.9,-3.6,2.9,-2.4)): gozcu(z,x,y,h,a,*ct)
    z.kiris((-1.1,2.35,5.5),(1.1,2.35,5.5),.2); z.kiris((-1.1,1.9,5.5),(1.1,1.9,5.5),.13); z.esya('kapi',0,-.05,5.45,1.85,0,B(.9,.85,.8),hed=1300)
    for s in(-1,1): z.bez([(s*.6-.3,1.35,5.68),(s*.6+.3,1.35,5.68),(s*.6+.3,2.3,5.62),(s*.6-.3,2.3,5.62)],KOT,lambda u,v:(1-v)*.3,n=(3,4))
    kulube(z,0,-1.6,3.0,4.0,1.55,0,'tahta','saz' if col else 'pada',B(1.05,.95,.85),B(1.0,.96,.86) if col else None,1.75,1,1,sira=.27)
    for s in(-1,1): z.kiris((s*.1,3.2,.72),(-s*.75,4.0,.8),.12); z.kiris((s*.1,3.2,-3.92),(-s*.75,4.0,-4.0),.12)
    cadir(z,-3.4,.7,1.25,2.1,1.6,renk('#9c3a26')); cadir(z,3.45,.9,1.2,2.0,-1.7,renk('#8a6a44')); ates(z,-.2,2.9,1.,1)
    z.esya('sandik1',2.4,.05,-1.6,.6,.3,hed=240); z.esya('sandik2',2.45,.05,-2.35,.55,1.,hed=240); z.esya('fici',2.35,.05,-3.0,.75,.3,hed=380); z.esya('fici',-2.3,.05,-3.2,.75,2.,hed=380); z.esya('ficilar',-2.6,.05,-2.0,.8,1.2,hed=700); odunluk(z,-3.8,-1.0,4,1.5); z.esya('hazine',.95,.05,.75,.42,-.4,hed=420)
    for a in list(np.linspace(.62,1.5,6))+list(np.linspace(TAU-1.5,TAU-.62,6)): # dışarı eğik kazıklar
        z.tomruk((sin(a)*5.45,-.05,cos(a)*5.45),(sin(a)*6.15,.95,cos(a)*6.15),.12,None,7,uc='eski'); z.tomruk((sin(a)*6.13,.92,cos(a)*6.13),(sin(a)*6.35,1.24,cos(a)*6.35),.05,renk('#d9b88a')*1.5,6,kat='kiris')
    z.bayrak(-1.7,0,1.2,4.6,1.5,.85,KOT,.4); z.meta['nobet']+=[[-.9,6.2,0],[.9,6.2,0]]; z.meta['is_']+= [['otur',1.2,3.4,-1.8],['otur',-1.5,3.6,2.2]]; z.meta['yol'].append([[0,4.4],[2.3,2.8],[2.0,.8],[-1.7,.9],[-2.0,3.0]])
    yazdir(z,ad,(30000,10000,2600))
if __name__=='__main__':
    for a in sys.argv[1:]:
        if a.startswith('koy'): sehir(a,int(a[3]),int(a[4]))
        elif a.startswith('kale'): sehir(a,int(a[4]),int(a[5]),1)
        elif a.startswith('burc'): kaleci(a,int(a[4]))
