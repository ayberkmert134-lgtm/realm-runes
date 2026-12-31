from cekirdek import *
KIR,KAH,YES=renk('#8e2a1e'),renk('#7a5a3a'),renk('#4e5a32')
def cadir(z,x,y,r,h,a,ren,kat='bez'):
    # yurt/konik çadır: dikişli paneller, alt etek, dışarı taşan direkler
    with z.it(x,0,y,a):
        n=14; A=np.linspace(0,TAU,n+1); ks=3; F=[];UU=[];q=z.r.uniform(-.05,.05,(n+1,6)); q[-1]=q[0]; pr=[(r*1.04,-.05),(r*.90,h*.16),(r*.62,h*.45),(r*.33,h*.76),(r*.10,h*1.0)]
        for j in range(4):
            for i in range(n):
                if i==0 and j<2: continue
                f=lambda i_,j_:B(sin(A[i_])*pr[j_][0]*(1+q[i_,j_]-(.05 if i_%2 else 0)),pr[j_][1],cos(A[i_])*pr[j_][0]*(1+q[i_,j_]-(.05 if i_%2 else 0))); p=[f(i,j),f(i+1,j),f(i+1,j+1),f(i,j+1)]; u=[(i*.45,-pr[j][1]),((i+1)*.45,-pr[j][1]),((i+1)*.45,-pr[j+1][1]),(i*.45,-pr[j+1][1])]; F+=[[p[0],p[1],p[2]],[p[0],p[2],p[3]]]; UU+=[[u[0],u[1],u[2]],[u[0],u[2],u[3]]]
        for s in(0,): z.ekle(F,UU,kat,z.ton(ren,.12),sm=.55,kes=2); z.ekle([[f[0],f[2],f[1]] for f in F],[[f[0],f[2],f[1]] for f in UU],kat,B(ren)*.35,sm=.55,kes=2)
        for i in range(0,n,2):
            c,s=cos(A[i]+.1),sin(A[i]+.1); z.tomruk((s*r*1.06,-.1,c*r*1.06),(-s*r*.16,h*1.22+z.r.uniform(-.1,.12),-c*r*.16),.04,None,5,kat='kiris')
        for i in range(n): # germe kazıkları
            if i%2: c,s=cos(A[i]),sin(A[i]); z.kiris((s*r*1.05,.12,c*r*1.05),(s*r*1.32,-.05,c*r*1.32),.03,ren=B(.8,.7,.5)); z.kiris((s*r*1.32,-.12,c*r*1.32),(s*r*1.30,.16,c*r*1.30),.06)
        # kapı bezi
        z.bez([(sin(.1)*r*.98,.0,cos(.1)*r*1.0),(sin(.44)*r*1.12,0,cos(.44)*r*1.12),(sin(.40)*r*.66,h*.45,cos(.40)*r*.66),(sin(.06)*r*.62,h*.45,cos(.06)*r*.62)],B(ren)*.8,lambda u,v:(1-v)*.25,n=(2,3))
        z.doner(0,h*.98,0,[(r*.13,0),(r*.10,.10)],10,'kiris',sm=.5)
def ates(z,x,y,b=1.,kazan=0):
    z.esya('ocak',x,-.02,y,.42*b,z.r.uniform(0,6),hed=420,dik=1)
    for i in range(5): a=i*1.26+z.r.uniform(-.2,.2); z.tomruk((x+sin(a)*.42*b,.12,y+cos(a)*.42*b),(x-sin(a)*.05,.52*b,y-cos(a)*.05),.055*b,B(.35,.3,.28),6)
    z.kaya(x,.10,y,.17*b,renk('#ff5a12')*.8,.4,'duz',1); z.L[-1]['e'][:]=1.
    z.meta['ates'].append([*z.nok(x,.35*b,y),.85*b*z.olc()])
    if kazan:
        for s in(-1,1): z.tomruk((x+s*.75*b,-.1,y+.2),(x+s*.62*b,1.25*b,y),.05,None,6); z.tomruk((x+s*.75*b,-.1,y-.25),(x+s*.60*b,1.32*b,y),.05,None,6)
        z.tomruk((x-.8*b,1.2*b,y),(x+.8*b,1.2*b,y),.045,None,6); z.kiris((x,1.2*b,y),(x,.95*b,y),.02,'metal',B(.4,.4,.4),met=1); z.esya('kazan',x,.55*b,y,.42*b,0,B(.35,.33,.32),260)
def odunluk(z,x,y,n,a,kat=3,L=1.5,r=.13):
    with z.it(x,0,y,a):
        for j in range(kat):
            for i in range(n-j): z.tomruk((-L/2+z.r.uniform(-.06,.06),r+j*r*1.72,(i-(n-j-1)/2)*r*2),(L/2+z.r.uniform(-.06,.06),r+j*r*1.72,(i-(n-j-1)/2)*r*2),r*z.r.uniform(.85,1.06),None,8)
def cit(z,x0,y0,x1,y1,h=.75):
    n=max(1,round(math.hypot(x1-x0,y1-y0)/1.1))
    for i in range(n+1): f=i/n; z.kazik(x0+(x1-x0)*f,y0+(y1-y0)*f,h*z.r.uniform(.9,1.15),.055,kat='kiris')
    for i in range(n):
        for v in(.35,.78): z.kiris((x0+(x1-x0)*i/n,h*v+z.r.uniform(-.05,.05),y0+(y1-y0)*i/n),(x0+(x1-x0)*(i+1)/n,h*v+z.r.uniform(-.05,.05),y0+(y1-y0)*(i+1)/n),.06,'eski',h=.1)
def kulube(z,x,y,w,d,h,a,duvar,cati,ren=None,cren=None,ch=1.,pen=1,baca=0,kap=1,k2=None,isik=1.,sira=.3,alin='tahta',taban=1,ucs=.12):
    # ahşap karkaslı ev: taş temel, köşe direkleri, payandalar, sıralı çatı
    with z.it(x,0,y,a):
        if taban: z.kutu(0,-.3,0,w+.16,.52,d+.16,'tas',ren if duvar=='tas' else None,eg=.02)
        z.kutu(0,.2,0,w,h-.2,d,duvar,ren)
        if duvar in('siva','tahta','eski'):
            for sx in(-1,1):
                for sz in(-1,1): z.kiris((sx*w/2,.15,sz*d/2),(sx*w/2,h+.04,sz*d/2),.15,ren=k2)
            for s in(-1,1): z.kiris((-w/2,h,s*d/2),(w/2,h,s*d/2),.13,ren=k2); z.kiris((s*w/2,h,-d/2),(s*w/2,h,d/2),.13,ren=k2); z.kiris((-w/2,.24,s*d/2),(w/2,.24,s*d/2),.12,ren=k2)
            if duvar=='siva':
                for s in(-1,1):
                    z.kiris((-w/2+.1,.3,s*(d/2+.01)),(-w/4,h-.05,s*(d/2+.01)),.09,ren=k2); z.kiris((w/2-.1,.3,s*(d/2+.01)),(w/4,h-.05,s*(d/2+.01)),.09,ren=k2)
                    z.kiris((s*(w/2+.01),h*.55,-d/2),(s*(w/2+.01),h*.55,d/2),.08,ren=k2)
        z.besik(0,h,0,w,d,ch,cati,cren,sac=.28,sira=sira,alin=(alin,ren if alin==duvar else None),ucs=ucs)
        for s in(-1,1): z.kiris((0,h,s*(d/2+.02)),(0,h+ch*.9,s*(d/2+.02)),.09,ren=k2)
        if kap: z.kapi(0,.2,d/2,.62*min(1,w/2),1.05*min(1.,h/1.35))
        if pen:
            for s in(-1,1): z.pencere(s*w*.33,h*.48,d/2+.01,.3,.36,isik=isik,kanat=pen>1)
            for s in(-1,1): z.pencere(w/2+.01,h*.48,s*d*.25,.3,.36,pi/2,isik); z.pencere(-w/2-.01,h*.48,s*d*.25,.3,.36,-pi/2,isik)
        if baca: bx,bz=w*.27,-d*.2; z.kutu(bx,h*.8,bz,.36,ch+.75,.36,'tas',eg=.02); z.kutu(bx,h*.8+ch+.75,bz,.46,.1,.46,'blok'); z.meta['duman'].append([*z.nok(bx,h*.8+ch+.95,bz),.5*z.olc()])
def kamp(ad,col):
    z=Yapi(11+col); z.zemin(6.1,'camur',B(1.5,1.2,.9) if col else B(1.15,1.05,.95),n=36)
    R=[renk('#9c3a26'),renk('#8a6a44'),renk('#6d3323'),renk('#a07c50')] if not col else [renk('#b0532e'),renk('#c09a5c'),renk('#7d4a30'),renk('#d0a868')]
    for i,(x,y,r,h) in enumerate([(-3.1,-2.6,1.5,2.5),(2.6,-3.2,1.75,2.9),(3.6,1.4,1.35,2.2),(-3.7,1.6,1.3,2.2)]): cadir(z,x,y,r,h,math.atan2(-x,-y)-.25,R[i])
    ates(z,.1,.2,1.15,1)
    # oturma kütükleri, erzak, ganimet
    for a in(.9,2.4,4.2): z.tomruk((.1+sin(a)*1.55-cos(a)*.6,.17,.2+cos(a)*1.55+sin(a)*.6),(.1+sin(a)*1.55+cos(a)*.6,.17,.2+cos(a)*1.55-sin(a)*.6),.17,None,8)
    z.esya('sandik1',1.0,0,-3.9,.62,.4,hed=260); z.esya('sandik2',.35,0,-3.6,.5,1.1,hed=260); z.esya('sandik2',.95,.62,-3.85,.42,.2,hed=200); z.esya('fici',-1.0,0,-3.7,.78,.3,hed=420); z.esya('fici',-1.6,0,-4.1,.74,2.,hed=420); z.esya('sepet1',4.7,0,-.5,.42,.5,hed=300); z.esya('hazine',1.9,0,-1.25,.42,-.6,hed=500)
    odunluk(z,-1.9,3.9,5,.35)
    # silahlık
    with z.it(2.0,0,3.6,-.5):
        for s in(-1,1): z.kiris((s*.8,-.1,.25),(s*.8,1.15,0),.09); z.kiris((s*.8,-.1,-.25),(s*.8,1.15,0),.09)
        z.kiris((-.95,1.05,0),(.95,1.05,0),.08)
        for i in range(5): x=-.65+i*.32; z.tomruk((x,.02,.32),(x+.02,1.75,-.05),.025,None,5,kat='kiris'); z.doner(x+.02,1.72,-.055,[(.06,0),(.075,.06),(.0,.34)],4,'metal',B(.8,.8,.85),met=1,sm=.9)
    # sivri kazıklı çit parçaları
    for a0,a1 in((.5,1.25),(1.9,2.75),(3.5,4.3),(4.9,5.6)):
        n=int((a1-a0)*5.4/.36)
        for i in range(n): a=a0+(a1-a0)*i/n; r=5.45+z.r.uniform(-.08,.08); z.kazik(sin(a)*r,cos(a)*r,1.25+z.r.uniform(-.2,.35),.115,eg=.07)
        for v in(.45,.95): p=[(sin(a0+(a1-a0)*i/5)*5.36,v,cos(a0+(a1-a0)*i/5)*5.36) for i in range(6)]; [z.kiris(p[i],p[i+1],.09) for i in range(5)]
    for i,a in enumerate((.42,3.42,1.82,4.82)): r=5.5; z.kazik(sin(a)*r,cos(a)*r,2.0,.13); z.esya('fener',sin(a)*r*.985,1.35,cos(a)*r*.985,.34,a,hed=220,em=1); z.meta['isik'].append([*z.nok(sin(a)*r*.985,1.5,cos(a)*r*.985),.5])
    z.bayrak(-1.2,0,-1.9,3.9,1.35,.8,renk('#8c1a14'),.5); z.bayrak(4.55,0,3.3,2.7,.9,.55,renk('#7a1712'),1.)
    # kurutulan et/deri askısı
    with z.it(-3.0,0,4.1-.2,-.6): 
        for s in(-1,1): z.tomruk((s*.7,-.1,0),(s*.7,1.3,0),.045,None,6)
        z.tomruk((-.85,1.25,0),(.85,1.25,0),.04,None,6); z.bez([(-.45,.35,.02),(.4,.3,.02),(.45,1.22,0),(-.5,1.22,0)],renk('#9b6a40'),lambda u,v:(1-v)*.25,n=(4,4))
    z.meta['is_']+= [['otur',.1+sin(.9)*1.35,.2+cos(.9)*1.35,.9+pi],['otur',.1+sin(4.2)*1.35,.2+cos(4.2)*1.35,4.2+pi]]; z.meta['nobet']+=[[sin(0.05)*5.3,cos(.05)*5.3,0.05],[sin(3.1)*5.2,cos(3.1)*5.2,3.1]]; z.meta['yol'].append([[1.5,2.2],[-1.6,2.4],[-2.2,-.6],[0,-2.2],[2.2,-.6]])
    yazdir(z,ad)

def palisat(z,R,a0,a1,h=1.7,r=.13,ara=.27,ku=1,sek=None):
    n=int((a1-a0)*R/ara); f=sek or (lambda a:1)
    for i in range(n+1): a=a0+(a1-a0)*i/n; q=R*f(a)+z.r.uniform(-.04,.04); z.kazik(sin(a)*q,cos(a)*q,h*z.r.uniform(.93,1.1),r*z.r.uniform(.9,1.12),eg=.02)
    if ku:
        m=max(2,int((a1-a0)*R/1.2))
        for v in(.35,.75): p=[(sin(a0+(a1-a0)*i/m)*(R*f(a0+(a1-a0)*i/m)-r),h*v,cos(a0+(a1-a0)*i/m)*(R*f(a0+(a1-a0)*i/m)-r)) for i in range(m+1)]; [z.kiris(p[i],p[i+1],.09) for i in range(m)]
def gozcu(z,x,y,h,a,cati='pada',cren=None,w=1.35,merd=1,kor='tahta'):
    # ahşap gözcü kulesi: çapraz destekler, korkuluk, çatı, merdiven
    with z.it(x,0,y,a):
        W=w/2
        for sx in(-1,1):
            for sy in(-1,1): z.tomruk((sx*(W+.16),-.3,sy*(W+.16)),(sx*(W-.04),h+1.25,sy*(W-.04)),.085,None,7,kat='kiris')
        for k in range(2):
            y0,y1=h*(.08+.45*k),h*(.5+.45*k)
            for s in(-1,1):
                q=lambda v:W+.16-.2*v/(h+1.25); z.kiris((-q(y0),y0,s*q(y0)),(q(y1),y1,s*q(y1)),.07); z.kiris((q(y0),y0,s*q(y0)),(-q(y1),y1,s*q(y1)),.07); z.kiris((s*q(y0),y0,-q(y0)),(s*q(y1),y1,q(y1)),.07)
        z.kutu(0,h-.08,0,w+.34,.1,w+.34,'tahta')
        for s in(-1,1): z.kutu(0,h,s*(W+.12),w+.3,.48,.06,kor); z.kutu(s*(W+.12),h,0,.06,.48,w+.3,kor)
        z.besik(0,h+1.25,0,w,w,.75,cati,cren,sac=.26,sira=.26)
        if merd: z.esya('merdiven',0,-.05,W+.62,h+.35,0,hed=260,R=rx(-.24))
        z.meta['nobet'].append([*z.nok(0,h+.02,0),z.yon(0),1])
def sur(z,R,n,h,kat='tas',ren=None,t=.55,dis=1.,kapA=0.,kapW=1.5,kule=2,kh=1.5,kr=.8,cati='ardu',cren=None,tur='yuv',bay=None):
    # çokgen taş sur: örülü duvar, mazgal, yürüme yolu, kuleler; kapı kapA yönünde açık
    A=[kapA+(i+.5)*TAU/n for i in range(n)]
    for i in range(n):
        a,b=A[i-1],A[i]; p,q=B(sin(a)*R,0,cos(a)*R),B(sin(b)*R,0,cos(b)*R); m=(p+q)/2; L=np.linalg.norm(q-p); yn=math.atan2(m[0],m[2]); kap=i==0
        with z.it(m[0],0,m[2],yn):
            if kap:
                for s in(-1,1): w=(L-kapW)/2; z.kutu(s*(kapW/2+w/2),-.3,0,w,h+.3,t,kat,ren,tp=.985)
                z.kutu(0,h*.82,0,kapW+.1,h*.32,t*1.05,kat,ren); continue
            z.kutu(0,-.3,0,L+.05,h+.3,t,kat,ren,tp=.99); z.kutu(0,-.3,.03,L+.08,.62,t+.16,'blok',ren,tp=.97); z.kutu(0,h,0,L,.07,t+.1,'blok',ren)
            k=max(3,int(L/.42)); 
            for j in range(k): z.kutu((j+.5)/k*L-L/2,h+.05,t*.38,L/k*.58,.30*z.r.uniform(.94,1.05),.17,kat,ren,eg=.012)
            z.kutu(0,h-.42,-t*.75,L,.08,.55,'tahta'); [z.kiris((x,h-.42,-t*.95),(x,h-1.0,-t*.5),.07) for x in np.linspace(-L*.4,L*.4,3)]
    for i in range(n):
        if kule>1 and i%kule and i not in(0,n-1): continue
        g=i in(0,n-1); a=A[i]; hh=kh*(1.12 if g else 1.)*h; r=kr*(1.05 if g else 1.); X,Y=sin(a)*R,cos(a)*R
        with z.it(X,0,Y,a):
            if tur=='yuv':
                z.doner(0,-.3,0,[(r*1.14,0),(r*1.04,.55),(r*.97,hh+.3)],14,kat,ren,sm=.7); z.doner(0,hh,0,[(r*.97,0),(r*1.16,.18),(r*1.16,.34)],14,'blok',ren,sm=.8,kap=1)
                for j in range(9): c,s=cos(j/9*TAU),sin(j/9*TAU); z.kutu(s*r*1.06,hh+.32,c*r*1.06,.34*r,.30,.17,kat,ren,a=j/9*TAU,eg=.01)
                if cati: 
                    for j in range(6): c,s=cos(j/6*TAU),sin(j/6*TAU); z.tomruk((s*r*.82,hh+.3,c*r*.82),(s*r*.82,hh+1.0,c*r*.82),.05,None,5,kat='kiris')
                    konik(z,0,hh+.95,0,r*1.32,r*1.75,cati,cren,16)
            else:
                z.kutu(0,-.3,0,r*2.1,.75,r*2.1,'blok',ren,tp=.95); z.kutu(0,.3,0,r*1.9,hh-.3,r*1.9,kat,ren,tp=.93); z.kutu(0,hh,0,r*2.05,.16,r*2.05,'blok',ren)
                for sx in(-1,0,1):
                    for sy in(-1,0,1):
                        if sx or sy: z.kutu(sx*r*.82,hh+.14,sy*r*.82,.36*r,.34,.36*r,kat,ren,tp=.8 if tr1 else 1.)
            for s in(-.5,.5): z.pencere(sin(s)*r*(.99 if tur=='yuv' else .97),hh*.55,cos(s)*r*(.99 if tur=='yuv' else .97),.13,.42,s if tur=='yuv' else 0,.7)
            z.meta['nobet'].append([*z.nok(0,hh+.34,0),z.yon(0),1]) if (g or i%4==0) and not cati else None
            if bay is not None and g: z.bayrak(0,hh+(.9+r*1.7 if cati else .3),0,1.35,.8,.46,bay,.6)
    # kapı kanatları
    with z.it(sin(kapA)*R*cos(pi/n),0,cos(kapA)*R*cos(pi/n),kapA):
        z.esya('kapi',0,-.05,.02,h*.92,0,hed=1500); z.meta['isik']+= [[*z.nok(s*(kapW/2+.25),h*.72,t*.7),.45] for s in(-1,1)]
        for s in(-1,1): z.kiris((s*(kapW/2+.25),h*.6,t*.5),(s*(kapW/2+.25),h*.74,t*.85),.05); z.kaya(s*(kapW/2+.25),h*.78,t*.88,.09,renk('#ff8a2a')*1.2,1.3,'duz',1); z.L[-1]['e'][:]=1.; z.meta['ates'].append([*z.nok(s*(kapW/2+.25),h*.8,t*.88),.3])
tr1=0
def konik(z,x,y,zz,r,h,kat,ren=None,n=16,sira=.3,ucu=1,ic=0.):
    # sıralı konik çatı
    L=math.hypot(r,h); k=max(3,round(L/sira)); 
    with z.it(x,y,zz,z.r.uniform(0,1)):
        for i in range(k):
            v0,v1=i/k-(.25/k if i else 0),(i+1)/k; e=lambda v:ic*sin(v*pi)*r; z.doner(0,0,0,[(max(.02,r*(1-v0)-e(v0))+.02,h*v0-.05),(max(.02,r*(1-v0)-e(v0))+.05,h*v0+.02),(max(.015,r*(1-v1)-e(v1)),h*v1)],n,kat,ren,sm=.75,yam=.02 if kat=='saz' else .008)
        z.doner(0,0,0,[(r,-.04),(r*.3,h*.55)],n,'kiris',B(.45,.45,.45),sm=.5); z.L[-1]['P']=z.L[-1]['P'][:,::-1]; z.L[-1]['N']=-z.L[-1]['N'][:,::-1]; z.L[-1]['U']=z.L[-1]['U'][:,::-1]
        if ucu: z.kiris((0,h-.1,0),(0,h+.38,0),.06); z.kaya(0,h+.42,0,.07,renk('#d9a640')*1.1,1.4,'duz',1,0.)
def yuvarlak(z,x,y,r,h,a,ch,ren=None,isik=1.,duvar='tas',baca=1,kap=1,pen=3):
    # yuvarlak taş ev, kalın saz çatı
    with z.it(x,0,y,a):
        z.doner(0,-.3,0,[(r*1.08,0),(r*1.03,.5),(r,h+.3)],18,duvar,ren,sm=.7); 
        for i in range(8): c,s=cos(i/8*TAU+.2),sin(i/8*TAU+.2); z.tomruk((s*r*1.03,0,c*r*1.03),(s*r*1.03,h+.1,c*r*1.03),.07,None,6,kat='kiris')
        z.doner(0,h-.06,0,[(r*1.09,0),(r*1.09,.14),(r*.9,.14)],18,'kiris',sm=.9)
        konik(z,0,h+.02,0,r*1.42,ch,'saz',B(.86,.86,.80) if ren is None else ren,20,.42,0,-.04)
        z.doner(0,h+ch*.86,0,[(r*.27,0),(r*.24,.10),(r*.10,.34),(.02,.5)],10,'saz',B(.62,.60,.52)); [z.kiris((sin(q)*r*.24,h+ch*.9,cos(q)*r*.24),(-sin(q)*r*.20,h+ch*1.24,-cos(q)*r*.20),.045) for q in(.4,2.5,4.4)]
        if kap:
            z.kapi(0,.0,r*.985,.62,1.02); 
            with z.it(0,0,r): z.besik(0,1.18,.12,.95,.5,.4,'saz',B(.84,.84,.78),sac=.14,sira=.2)
        for i in range(pen): q=.85+i*(TAU-1.7)/max(1,pen-1); z.pencere(sin(q)*r*1.0,h*.5,cos(q)*r*1.0,.3,.32,q,isik)
        if baca: z.meta['duman'].append([*z.nok(0,h+ch*1.2,0),.45*z.olc()])
def kumEv(z,x,y,w,d,h,a,kat='siva',ren=None,kat2=0,kub=0,isik=1.,tente=None):
    # çöl evi: kalın sıvalı duvar, korkuluklu düz dam, çıkma kirişler, tente
    with z.it(x,0,y,a):
        z.kutu(0,-.3,0,w+.14,.55,d+.14,'kum',None,eg=.02); z.kutu(0,.1,0,w,h-.1,d,kat,ren,tp=.96); W,D=w*.96,d*.96; z.kutu(0,h-.1,0,W*.94,.08,D*.94,'camur',B(1.9,1.6,1.2))
        for s in(-1,1): z.kutu(0,h-.12,s*(D/2-.06),W,.34,.14,kat,ren); z.kutu(s*(W/2-.06),h-.12,0,.14,.34,D,kat,ren)
        for sx in(-1,1):
            for sy in(-1,1): z.kutu(sx*(W/2-.09),h+.1,sy*(D/2-.09),.24,.30,.24,kat,ren,tp=.6)
        for i in range(int(w/.42)): q=(i+.5)/int(w/.42)*W-W/2; z.tomruk((q,h-.28,-D/2-.2),(q,h-.28,D/2+.2),.045,None,6,kat='kiris')
        z.kapi(0,.12,d/2-.01,.6,1.05); [z.pencere(s*w*.32,h*.5,d/2*.99,.26,.4,0,isik) for s in(-1,1)]; [z.pencere(s*w/2*.985,h*.5,q*d*.26,.24,.4,s*pi/2,isik) for s in(-1,1) for q in(-1,1)]
        if kat2: z.kutu(-w*.16,h,-d*.14,w*.6,h*.72,d*.62,kat,ren,tp=.96); z.kutu(-w*.16,h*1.70,-d*.14,w*.62,.12,d*.64,'kum'); [z.pencere(-w*.16+s*w*.15,h*1.25,d*.165,.2,.32,0,isik) for s in(-1,1)]
        if kub: kubbe(z,-w*.16 if kat2 else 0,h*1.8 if kat2 else h,-d*.14 if kat2 else 0,min(w,d)*(.26 if kat2 else .36))
        if tente is not None: z.bez([(-w*.42,h*.60,d/2+.95),(w*.42,h*.60,d/2+.95),(w*.42,h*.86,d/2),(-w*.42,h*.86,d/2)],tente,lambda u,v:(1-v)*.10,n=(5,4),dal=-.08); [z.kiris((s*w*.42,-.1,d/2+.95),(s*w*.42,h*.60,d/2+.95),.05) for s in(-1,1)]
def kubbe(z,x,y,zz,r,ren=None,kat='siva',alem=1):
    ren=ren if ren is not None else renk('#3fa9a2')*2.2; z.doner(x,y-.05,zz,[(r*1.1,0),(r*1.1,.22),(r*1.0,.24)],18,'kum'); z.doner(x,y+.15,zz,[(r*cos(t)*(1+.05*sin(t*2)),r*1.12*sin(t)) for t in np.linspace(0,pi/2*.985,9)],20,kat,ren,sm=.3)
    if alem: z.kiris((x,y+r*1.1,zz),(x,y+r*1.1+.55,zz),.045,'metal',renk('#e0b050')*1.6,met=1); z.kaya(x,y+r*1.18+.14,zz,.09,renk('#e8bc58')*1.2,1.,'duz',1,0.)
def tezgah(z,x,y,a,ren):
    with z.it(x,0,y,a):
        for sx in(-1,1):
            for sy in(-1,1): z.kiris((sx*.7,-.1,sy*.42),(sx*.7,1.25 if sy>0 else 1.5,sy*.42),.06)
        z.bez([(-.85,1.2,.62),(.85,1.2,.62),(.85,1.55,-.5),(-.85,1.55,-.5)],ren,lambda u,v:(1-v)*.12,n=(5,3),dal=-.05); z.kutu(0,.5,.1,1.35,.06,.7,'tahta'); z.kutu(0,0,.1,1.25,.5,.6,'eski'); z.esya('sepet1',-.38,.55,.1,.22,.3,hed=180); z.esya('sepet2',.05,.55,.14,.2,1.,hed=180); z.esya('testi',.45,.55,.1,.26,0,B(.9,.75,.6),160)
def kuyu(z,x,y,cati='ardu',cren=None,kat='tas'):
    with z.it(x,0,y,.5):
        z.doner(0,-.2,0,[(.62,0),(.60,.72),(.46,.74),(.44,.3)],14,kat,sm=.8); su(z,0,.36,0,.45); [z.kiris((s*.56,.5,0),(s*.56,1.45,0),.09) for s in(-1,1)]; z.tomruk((-.66,1.25,0),(.66,1.25,0),.05,None,6,kat='kiris'); z.besik(0,1.42,0,1.0,.8,.42,cati,cren,sac=.12,sira=.22,a=pi/2); z.kiris((0,1.25,0),(0,.95,0),.02); z.esya('kova',0,.72,0,.28,0,hed=160)
def su(z,x,y,zz,r,w=None,d=None):
    # su yüzeyi: ayrı malzeme için işaret (katman 'duz', metal=.5, ışıma=.02)
    if w: z.dort((x-w/2,y,zz+d/2),(x+w/2,y,zz+d/2),(x+w/2,y,zz-d/2),(x-w/2,y,zz-d/2),[0,0],[1,0],[1,1],[0,1],'duz',renk('#1d4a52')*.6,met=.5,sm=.9)
    else: z.doner(x,y,zz,[(r,0)],18,'duz',renk('#1d4a52')*.6,kap=1,met=.5)
    z.L[-1]['kes'][:]=2
def rün(z,x,y,zz,h,a,ren,s=.045):
    # taş yüzüne ışıyan rün çizgileri
    K=[[(0,0,0,1),(0,1,.6,.7),(0,.6,.6,.3)],[(0,0,0,1),(0,.9,.55,.6),(.55,.6,0,.45)],[(0,0,0,1),(-.45,.75,0,.5),(.45,.75,0,.5)],[(0,0,0,1),(-.4,1,0,.7),(.4,1,0,.7)],[(-.3,0,-.3,1),(.3,0,.3,1),(-.3,.7,.3,.4)],[(0,.1,.45,.5),(.45,.5,0,.9),(0,.9,-.45,.5),(-.45,.5,0,.1)]]
    with z.it(x,y,zz,a):
        n=max(1,int(h/.5))
        for i in range(n):
            for (a0,b0,a1,b1) in K[int(z.r.integers(len(K)))]: z.kiris((a0*.24,(i+b0*.78)*.5,0),(a1*.24,(i+b1*.78)*.5,0),s,'duz',ren,h=.05); z.L[-1]['e'][:]=1.
if __name__=='__main__':
    for a in sys.argv[1:]:
        if a=='kamp0': kamp(a,0)
        if a=='kamp1': kamp(a,1)
