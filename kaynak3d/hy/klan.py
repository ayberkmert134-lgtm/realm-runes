from vahalar import *
from sehirler import *
from scipy import ndimage as nd
from skimage.measure import marching_cubes
KD=renk('#7a1f18'); AL=renk('#d9a640')*1.3; KR=B(1.5,1.35,1.1)
def silahlik(z,x,y,a,n=5,kalkan=1):
    with z.it(x,0,y,a):
        for s in(-1,1): z.kiris((s*.8,-.1,.25),(s*.8,1.15,0),.09); z.kiris((s*.8,-.1,-.25),(s*.8,1.15,0),.09)
        z.kiris((-.95,1.05,0),(.95,1.05,0),.08)
        for i in range(n): q=-.65+i*1.3/max(1,n-1); z.tomruk((q,.02,.32),(q+.02,1.75,-.05),.025,None,5,kat='kiris'); z.doner(q+.02,1.72,-.055,[(.06,0),(.075,.06),(.0,.34)],4,'metal',B(.8,.8,.85),met=1,sm=.9)
        if kalkan:
            for s in(-.4,.4):
                with z.it(s,.42,.42,R=rx(-1.15)): z.doner(0,0,0,[(.34,0),(.33,.05),(.1,.1),(.0,.13)],14,'tahta',KD*1.6,sm=.5); z.doner(0,-.01,0,[(.36,0),(.37,.05),(.33,.07)],14,'metal',B(.6,.6,.62),met=1); z.kaya(0,.13,0,.08,AL,.7,'metal',1,0.); z.L[-1]['m'][:]=1.
def mesale(z,x,y,h,b=.34,taban='kiris'):
    z.kazik(x,y,h,.085) if taban=='kiris' else z.kutu(x,-.2,y,.34,h+.2,.34,'blok',tp=.8); z.doner(x,h,y,[(.07,0),(.20,.16),(.17,.18),(.12,.1)],9,'metal',B(.35,.33,.32),met=1); z.kaya(x,h+.20,y,.11,renk('#ff7a1e')*1.1,1.2,'duz',1); z.L[-1]['e'][:]=1.; z.meta['ates'].append([*z.nok(x,h+.26,y),b*z.olc()])
def sancakdirek(z,x,y,h,w,b,ren,a=0):
    # büyük savaş sancağı: taş kaide, yan kol, aşağı sarkan kumaş
    z.kutu(x,-.2,y,.62,.55,.62,'blok',eg=.01,tp=.8); z.bayrak(x,.2,y,h,w,b,ren,a,tur='asma')
def sefer(ad,col):
    # birlik karargâhı: komuta çadırı, asker çadırları, silahlıklar, savaş ateşi, sancaklar
    z=Yapi(401); z.zemin(5.2,'camur',B(1.2,1.08,.95),n=38,yam=.14); R=[renk('#8c2a1e'),renk('#b59a6a'),renk('#a07c50'),renk('#7a5a3a')]
    with z.it(0,0,-2.0): # komuta çadırı: dikdörtgen, iki direkli, çizgili
        for s in(-1,1):
            z.tomruk((0,-.1,s*1.3),(0,2.95,s*1.3),.075,None,7,kat='kiris'); z.kaya(0,3.02,s*1.3,.1,AL,1.,'duz',1,0.)
            for j in range(5): a0,a1=-1.75+j*.7,-1.05+j*.7; z.bez([(s*1.75,1.15,s*-a0),(s*1.75,1.15,s*-a1),(0,2.75,s*-a1*.78),(0,2.75,s*-a0*.78)],[KD,KR][j%2],lambda u,v:.0,n=(2,5),dal=-.12); z.bez([(s*1.78,0,s*-a0),(s*1.78,0,s*-a1),(s*1.75,1.15,s*-a1),(s*1.75,1.15,s*-a0)],[KD,KR][j%2]*.92,lambda u,v:(1-v)*.06,n=(2,3))
            z.bez([(-1.75,0,-1.75),(1.75,0,-1.75),(1.75,1.15,-1.75),(-1.75,1.15,-1.75)][::1] if s<0 else [(-1.78,0,1.75),(-.55,0,1.75),(-.35,1.6,1.68),(-1.75,1.15,1.75)],KR,lambda u,v:(1-v)*.08,n=(4,3))
            for q in(-1,1): z.tomruk((s*1.75,-.1,q*1.75),(s*1.75,1.2,q*1.75),.05,None,6,kat='kiris'); z.kiris((s*1.75,1.15,q*1.75),(s*2.5,-.05,q*2.1),.025); z.kazik(s*2.5,q*2.1,.2,.04,y=-.15)
        z.ekle([[[-1.75,1.15,-1.37],[0,2.75,-1.36],[1.75,1.15,-1.37]]],[[[0,0],[1.9,-1.8],[3.8,0]]],'bez',KD*.8); z.bez([(1.78,0,1.75),(.55,0,1.75),(.35,1.6,1.68),(1.75,1.15,1.75)][::-1][2:]+[(1.78,0,1.75),(.55,0,1.75),(.35,1.6,1.68),(1.75,1.15,1.75)][::-1][:2],KR,lambda u,v:.05,n=(4,3))
        z.kutu(0,.05,.1,1.3,.62,.75,'tahta'); z.dort((-.5,.69,.4),(.5,.69,.4),(.5,.69,-.2),(-.5,.69,-.2),[0,0],[1,0],[1,1],[0,1],'bez',B(1.5,1.3,.95)) # harita masası
    for i,(x,y,r,h) in enumerate([(-3.35,.1,1.05,1.75),(3.35,.1,1.05,1.75),(-2.55,2.75,.92,1.55),(2.6,2.75,.92,1.55)]): cadir(z,x,y,r,h,math.atan2(-x,-y+.4)-.25,R[i%4 if i else 1])
    ates(z,0,1.55,1.15,0); z.kaya(0,.2,1.55,.3,renk('#ff6a1a'),.5,'duz',1); z.L[-1]['e'][:]=1.
    silahlik(z,-1.55,3.85,.25); silahlik(z,1.55,3.85,-.25); sancakdirek(z,-1.25,.35,3.9,1.9,1.0,KD*1.25); sancakdirek(z,1.25,.35,3.9,1.9,1.0,KD*1.25)
    for s in(-1,1): mesale(z,s*.95,4.35,1.35,.36); z.bayrak(s*4.3,0,-1.9,2.9,1.0,.6,[AL*.8,KR][s>0],.4)
    z.esya('sandik1',-1.05,0,-4.15,.55,.4,hed=220); z.esya('fici',-3.6,0,-1.9,.72,.3,hed=320); z.esya('fici',-3.0,0,-2.3,.7,2.,hed=320); z.esya('sepet1',3.1,0,-1.75,.42,.5,hed=240); z.esya('sandik2',3.5,0,-2.1,.5,1.1,hed=220); odunluk(z,1.55,-4.3,4,.1)
    for a0,a1 in((.55,1.05),(5.25,5.75),(2.2,2.8),(3.5,4.1)): palisat(z,4.75,a0,a1,1.05,.1,.28)
    z.meta['nobet']+=[[-.55,4.5,0],[.55,4.5,0],[-1.0,-.1,0],[1.0,-.1,0]]; z.meta['is_']+=[['otur',-.9,2.2,2.2],['dur',.95,2.1,-2.3]]; z.meta['yol'].append([[1.9,1.2],[1.7,3.0],[-1.7,3.0],[-1.9,1.2]])
    yazdir(z,ad,(30000,10500,3000))
def kule(ad,k):
    # klan kulesi: taş gövde, ahşap savunma katı, işaret ateşi, sancaklar. k: 1..3
    z=Yapi(420+k); R=1.25+.14*k; H=3.0+1.05*k; z.zemin(4.6,'toprak',B(.95,.95,.88),n=36,yam=.12); z.doner(0,-.2,0,[(R+1.15,0),(R+1.1,.34),(R+.95,.38)],20,'blok',sm=.8,kap=0); z.doner(0,.17,0,[(R+1.0,0)],20,'avlu',kap=1)
    z.doner(0,-.3,0,[(R*1.32,0),(R*1.14,1.0),(R*1.0,H*.55),(R*.94,H+.3)],20,'tas',sm=.6,yam=.008); z.doner(0,.62,0,[(R*1.24,0),(R*1.24,.16),(R*1.1,.2)],20,'blok',sm=.8)
    for i in range(6): a=i/6*TAU+.3; z.kiris((sin(a)*R*1.45,-.1,cos(a)*R*1.45),(sin(a)*R*1.0,H*.42,cos(a)*R*1.0),.34,'blok',h=.42)
    z.kapi(0,.15,R*1.2,.72,1.25); z.doner(0,1.45,R*1.16,[(.42,0),(.42,.08)],10,'blok',a0=-pi/2,a1=pi/2)
    for j in range(k+1):
        for i in range(4): a=i/4*TAU+.5+j*.6; z.pencere(sin(a)*R*(1.1-.06*j),1.7+j*.95,cos(a)*R*(1.1-.06*j),.2,.5,a,1.)
    # taşma mazgal katı
    for i in range(16): a=i/16*TAU; z.kiris((sin(a)*R*.92,H-.45,cos(a)*R*.92),(sin(a)*R*1.32,H-.02,cos(a)*R*1.32),.14,'blok')
    z.doner(0,H-.05,0,[(R*.9,0),(R*1.42,.02),(R*1.42,.22),(R*1.30,.24)],20,'blok',sm=.8,kap=1)
    if k<2:
        for i in range(12): a=i/12*TAU; z.kutu(sin(a)*R*1.33,H+.16,cos(a)*R*1.33,.38,.42,.2,'tas',a=a,eg=.012)
    else: # ahşap hisar katı
        n=8
        for i in range(n):
            a=(i+.5)/n*TAU; 
            with z.it(sin(a)*R*1.42,H+.16,cos(a)*R*1.42,a): w=2*R*1.42*math.tan(pi/n); z.kutu(0,0,0,w,.95,.1,'tahta',B(1.05,.95,.85)); z.kutu(0,.95,0,w,.1,.16,'kiris'); z.pencere(0,.52,.06,.34,.26,0,.9); [z.kiris((s*w/2,-.05,.02),(s*w/2,1.75,.02),.13) for s in(-1,1)]; z.kiris((-w/2,0,.05),(w/2,0,.05),.13)
        konik(z,0,H+1.85,0,R*1.95,R*1.15,'ardu',MAVI,18,.28,0); z.doner(0,H+1.8+R*.80,0,[(R*.66,0),(R*.64,.5),(R*.76,.55),(R*.76,.66)],12,'tahta',sm=.7,kap=1)
    # tepedeki işaret ateşi
    T=H+.3 if k<2 else H+2.35+R*.80; b=.95+.25*k; z.doner(0,T,0,[(.2,0),(.26,.22),(.62*b,.52),(.58*b,.56),(.4,.34)],12,'metal',B(.38,.35,.33),met=1); [z.kiris((sin(i/4*TAU)*.5*b,T-.05,cos(i/4*TAU)*.5*b),(sin(i/4*TAU)*.5*b,T+.5,cos(i/4*TAU)*.5*b),.05,'metal',B(.3,.28,.27),met=1) for i in range(4)]
    for i in range(5): a=i*1.26; z.tomruk((sin(a)*.4*b,T+.4,cos(a)*.4*b),(-sin(a)*.06,T+.82,-cos(a)*.06),.06,B(.3,.25,.22),6)
    z.kaya(0,T+.52,0,.26*b,renk('#ff5a12')*.9,.6,'duz',1); z.L[-1]['e'][:]=1.; z.meta['ates'].append([0,T+.8,0,1.15*b]); z.meta['duman'].append([0,T+1.6,0,.6])
    for i in range(4 if k>1 else 2): a=(i*pi/2+pi/4) if k>1 else (i*pi+pi/2); z.kiris((sin(a)*R*.95,H*.78,cos(a)*R*.95),(sin(a)*R*1.45,H*.84,cos(a)*R*1.45),.06); 
    for a in(-.62,.62): z.bez([(sin(a)*R*1.18-cos(a)*.34,H*.34,cos(a)*R*1.18+sin(a)*.34),(sin(a)*R*1.18+cos(a)*.34,H*.34,cos(a)*R*1.18-sin(a)*.34),(sin(a)*R*1.06+cos(a)*.34,H*.34+1.55,cos(a)*R*1.06-sin(a)*.34),(sin(a)*R*1.06-cos(a)*.34,H*.34+1.55,cos(a)*R*1.06+sin(a)*.34)],KD*1.3,lambda u,v:(1-v)*.28,n=(3,6))
    for s in(-1,1): mesale(z,s*1.05,R+1.35,1.15,.32,'tas')
    if k>1: palisat(z,R+2.1,.42,TAU-.42,1.0+.15*k,.11,.27)
    if k>2: [gozcu(z,s*2.5,R+1.3,1.6,0,'ardu',MAVI,.9,0) for s in(-1,1)]; silahlik(z,-2.5,-1.6,2.1); cadir(z,2.55,-1.7,.85,1.4,-1.0,renk('#b59a6a'))
    z.esya('fici',-R-.75,.1,-.9,.55,.3,hed=260); z.esya('sandik1',R+.6,.1,-.8,.45,.5,hed=200); z.meta['nobet']+=[[-.55,R+1.75,0],[.55,R+1.75,0],[0,H+.2,R*1.05,0,1]]; z.meta['yol'].append([[R+1.3,.8],[R+.9,-1.6],[-R-.9,-1.6],[-R-1.3,.8]])
    yazdir(z,ad,{1:(24000,8500,2500),2:(30000,10500,3000),3:(36000,12000,3300)}[k])
def magara(ad,col):
    # yürüyen küplerle oyulmuş kaya: gerçek oyuk, tavan sarkıtları, içeride ışıyan kristaller
    z=Yapi(440); z.zemin(5.4,'toprak',B(.88,.92,.84),n=40,yam=.15); q=.135; X,Y,Z_=np.meshgrid(np.arange(-4.4,4.4,q),np.arange(-.5,4.6,q),np.arange(-4.2,3.4,q),indexing='ij'); S=np.stack([X,Y,Z_],-1); g1=gur(S.reshape(-1,3)*.55+4).reshape(X.shape)-.5; g2=gur(S.reshape(-1,3)*1.5+9).reshape(X.shape)-.5; g3=gur(S.reshape(-1,3)*3.6+2).reshape(X.shape)-.5
    e=lambda c,r:np.sqrt(((X-c[0])/r[0])**2+((Y-c[1])/r[1])**2+((Z_-c[2])/r[2])**2)-1
    sm=lambda a,b,k:-np.log(np.exp(-a*k)+np.exp(-b*k))/k
    D=e((0,.3,-1.0),(3.5,3.2,2.7)); [D:=sm(D,e(c,r),5.) for c,r in(((-2.3,.2,.1),(1.7,2.0,1.9)),((2.4,.1,.0),(1.6,1.8,1.9)),((.7,2.4,-1.7),(1.7,1.6,1.5)),((-1.6,1.9,-1.9),(1.5,1.5,1.4)))]
    vr=np.random.default_rng(5).uniform([-4.2,-.5,-4],[4.2,4.4,3],(70,3)); from_=S.reshape(-1,3)+np.stack([g1.ravel(),g2.ravel(),g1.ravel()],1)*.9
    from scipy.spatial import cKDTree; d2,_=cKDTree(vr*B(1,1.5,1)).query(from_*B(1,1.5,1),k=2); cat=(d2[:,1]-d2[:,0]).reshape(X.shape) # hücreli kırılma: kaya blokları ve çatlaklar
    D=D+g1*.55+g2*.30+g3*.12-np.clip(cat,0,.55)*.50+.16*np.exp(-cat*9); kat_=(Y*1.9+g1*1.6)%1.; D=D+.07*(np.abs(kat_-.5)*2)**3
    ic=e((0,.5,.75),(1.55,2.05,2.3))+g2*.16+g3*.06; ic=sm(ic,e((.05,.7,-.9),(2.0,1.7,1.5))+g2*.2,7.); ic=sm(ic,e((0,.9,2.4),(1.75,2.2,1.5))+g2*.12,7.); D=np.maximum(D,-ic*1.1); D=np.where(Y<-.42,np.maximum(D,.5),D)
    D=nd.gaussian_filter(D,.35); D[0]=D[-1]=1; D[:,-1]=1; D[:,:,0]=D[:,:,-1]=1; v,f,n,_=marching_cubes(D.astype('f4'),0.,spacing=(q,q,q)); v=v+B(-4.4,-.5,-4.2); P=v[f]; nn=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]); c=P.mean(1); i=np.clip(np.round((c-B(-4.4,-.5,-4.2))/q).astype(int),1,np.array(D.shape)-2); gr=np.stack([D[i[:,0]+1,i[:,1],i[:,2]]-D[i[:,0]-1,i[:,1],i[:,2]],D[i[:,0],i[:,1]+1,i[:,2]]-D[i[:,0],i[:,1]-1,i[:,2]],D[i[:,0],i[:,1],i[:,2]+1]-D[i[:,0],i[:,1],i[:,2]-1]],1)
    if (nn*gr).sum(1).mean()<0: P=P[:,::-1]; nn=-nn
    lb,_n=nd.label(D<0); ax=np.abs(nn).argmax(1); U=np.where((ax==0)[:,None,None],P[:,:,[2,1]],np.where((ax==1)[:,None,None],P[:,:,[0,2]],P[:,:,[0,1]]))*B(1,-1)/4.2; yos=np.clip(nn[:,1]/(np.linalg.norm(nn,axis=1)+1e-9),0,1)**2; icr=1/(1+np.exp(-(1.-np.abs(c[:,0])/1.9-(c[:,1]-1.)/3.)*2)); ren=B(.72,.74,.76)*(1-yos[:,None]*.45)+B(.46,.62,.34)*(yos[:,None]*.45); z.ekle(P,U,'kaya',np.repeat(ren[:,None],3,1),sm=.42); z.L[-1]['kes'][:]=1
    KRI=renk('#2ad8ff')*.75; MOR=renk('#9a5cff')*.8
    for i in range(11): # kristal kümeleri
        a=z.r.uniform(-2.2,2.2); x,y=sin(a)*1.35,-.55-cos(a*.5)*1.1; 
        for j in range(4): b=z.r.uniform(-.5,.5,2); h=z.r.uniform(.45,1.25); p=B(x+b[0]*.35,.0,y+b[1]*.35); z.tomruk(tuple(p),tuple(p+B(b[0]*.35,h,b[1]*.35)),.11*z.r.uniform(.8,1.4),[KRI,MOR][i%3==0],5,uc='duz',kat='duz',r2=.02); z.L[-1]['e'][:]=1.; z.L[-2]['e'][:]=1.
    for i in range(3): a=[-.9,.2,1.1][i]; z.meta['rün'].append([a,.9,-.6,.42])
    for s,x in((-1,-1.75),(1,1.8)): dikit(z,x,2.55,1.9,.62,-s*.25,(.05,s*.06),50+s,B(.8,.84,.86),renk('#2ad8ff')*.42)
    for _ in range(18): a=z.r.uniform(-1.4,1.4); r=z.r.uniform(3.0,4.7); z.kaya(sin(a)*r,.05,cos(a)*r,z.r.uniform(.12,.38),B(.74,.76,.78),.7,'kaya',1,.3)
    z.esya('sandik1',.55,.12,.35,.5,-.5,hed=260); z.esya('hazine',-.5,.12,-.1,.42,.4,hed=420); z.esya('fener',-1.05,.95,2.15,.34,0,hed=220); z.meta['isik'].append([-1.05,1.1,2.2,.6])
    yazdir(z,ad,(36000,13000,3600))
def damar(ad,t):
    # haritadaki kaynak damarları: 0 dev ağaç kütükleri, 1 kil havuzu, 2 demir kayası, 3 yaban başağı, 4 altın damarı
    z=Yapi(460+t); z.zemin(4.6,['toprak','camur','camur','toprak','camur'][t],[B(.95,.95,.82),B(1.5,.92,.66),B(.85,.83,.82),B(1.1,1.02,.7),B(1.05,.95,.8)][t],n=36,yam=.16)
    if t==0:
        for i,(x,y,a,L,r) in enumerate([(-.4,-.9,.35,4.6,.52),(.5,.55,-.25,4.2,.44),(-.2,.0,1.0,0,0)][:2]+[(.1,-.15,.08,3.9,.40)]): yy=[r,r,1.05][i]; d=B(cos(a),0,-sin(a))*L/2; z.tomruk((x-d[0],yy,y-d[2]),(x+d[0],yy+.06,y+d[2]),r,None,12)
        for a,r,h in((.9,3.0,.55),(2.5,3.1,.45),(4.4,2.9,.6),(5.5,3.3,.4)): z.doner(sin(a)*r,-.2,cos(a)*r,[(.62,0),(.46,.3),(.42,h+.2)],11,'kabuk',sm=.5,yam=.05); z.doner(sin(a)*r,h,cos(a)*r,[(.42,0)],11,'kiris',renk('#c9a274')*1.7,kap=1)
        odunluk(z,2.5,1.9,4,.9); z.esya('balta',2.1,.45,-1.9,.8,.5,hed=220,R=rx(-.5)) if 0 else None
    if t==1:
        su(z,0,.15,0,1.85); [z.kaya(sin(a)*r,.0,cos(a)*r,s,renk('#b5623a')*1.5,.55,'kaya',2,.3) for a,r,s in((.3,2.3,.75),(1.2,2.5,.95),(2.3,2.35,.8),(3.3,2.6,1.15),(4.2,2.4,.85),(5.3,2.5,.9))]
        for i in range(10): a=z.r.uniform(0,TAU); z.kutu(2.6+(i%3)*.34,.02+.2*(i//3),2.1,.3,.18,.5,'tugla',eg=.02)
    if t in(2,4):
        CV=renk('#7f9fb8') if t==2 else renk('#ffb52e')*1.3; KY=B(.46,.44,.45) if t==2 else B(.78,.70,.60)
        for x,y,r,sy in((0,-.6,1.75,1.0),(-1.5,.3,1.1,.85),(1.5,.0,1.2,.9),(.4,1.1,.8,.7),(-.5,-1.8,1.2,.8)): z.kaya(x,.25,y,r,KY*z.r.uniform(.9,1.1),sy,'kaya',3,.26)
        TP=np.concatenate([q['P'] for q in z.L[1:6]]); nn=np.cross(TP[:,1]-TP[:,0],TP[:,2]-TP[:,0]); al=np.linalg.norm(nn,axis=1); nn/=al[:,None]; c=TP.mean(1); sc=sahne(TP,None); ok=np.flatnonzero((ortu(sc,c,nn,12,3.,.01)>.5)&(c[:,1]>.4)&(nn[:,1]<.85)); w=al[ok]/al[ok].sum()
        for i in z.r.choice(ok,15,p=w):
            for k in range(5): d=z.r.standard_normal(3)*.22; d-=nn[i]*(d@nn[i]); z.kaya(*(c[i]+d-nn[i]*.03),z.r.uniform(.07,.19),CV*z.r.uniform(.7,1.3),z.r.uniform(.9,1.6),'duz',1,.35); z.L[-1]['m'][:]=.9
        for _ in range(12): a=z.r.uniform(0,TAU); r=z.r.uniform(2.6,3.6); z.kaya(sin(a)*r,.05,cos(a)*r,z.r.uniform(.12,.3),KY,.7,'kaya',1,.3)
        if t==4: z.meta['isik']+=[[0,1.9,.8,.9],[-1.5,1.1,1.2,.6]]
    if t==3:
        bugday(z,0,0,4.6,3.6,.75,renk('#e0b04a')*1.5,1.3); [z.kaya(sin(a)*3.2,.05,cos(a)*3.2,.3,B(.8,.8,.76),.7,'kaya',1,.3) for a in(.4,2.,3.3,4.9)]
    yazdir(z,ad,(20000,7000,2000))
def taht(ad,k):
    # Rün Tahtı: haritanın ortasındaki sezon kalesi. Çift sur, sekiz kule, orta hisar, rün huzmesi
    Y.tr1=0; z=Yapi(480); z.zemin(9.0,'parke',B(.9,.9,.95),n=52,yam=.05); TS_=B(.72,.76,.86); TY=renk('#ffb84a')*.5
    sur(z,7.7,16,2.3,'tas',TS_,.7,kule=2,kh=1.5,kr=.85,cati='ardu',cren=B(.34,.36,.46),bay=renk('#c99a2e'),kapW=2.0)
    z.doner(0,-.1,0,[(5.0,0),(4.9,.75),(4.75,.8)],28,'blok',TS_,sm=.8); z.doner(0,.69,0,[(4.8,0)],28,'avlu',B(.95,1,1.1),kap=1); [z.kutu(0,.62-.14*i,4.8+i*.3,2.4,.16,.36,'blok',eg=.01) for i in range(5)]
    with z.it(0,.7,0):
        z.doner(0,-.1,0,[(2.9,0),(2.6,.9),(2.35,3.2),(2.3,4.0)],8,'tas',TS_,sm=.95); z.doner(0,3.9,0,[(2.3,0),(2.75,.25),(2.75,.5),(2.6,.52)],8,'blok',TS_,sm=.95,kap=1)
        for i in range(8):
            a=i/8*TAU; z.kiris((sin(a)*3.5,-.2,cos(a)*3.5),(sin(a)*2.45,2.6,cos(a)*2.45),.42,'blok',TS_,h=.55); z.kutu(sin(a)*2.62,4.3,cos(a)*2.62,.55,.5,.25,'tas',TS_,a=a,eg=.01); z.kutu(sin(a+.39)*2.5,4.3,cos(a+.39)*2.5,.5,.5,.25,'tas',TS_,a=a+.39,eg=.01)
            if i: z.pencere(sin(a+.39)*2.36,2.0,cos(a+.39)*2.36,.42,1.1,a+.39,1.)
        z.doner(0,4.1,0,[(1.55,0),(1.45,2.2),(1.75,2.4),(1.75,2.6)],8,'tas',TS_,sm=.95,kap=1); [z.pencere(sin(i/8*TAU+.39)*1.42,5.1,cos(i/8*TAU+.39)*1.42,.34,.8,i/8*TAU+.39,1.) for i in range(8)]
        for i in range(8): a=i/8*TAU+.39; z.tomruk((sin(a)*1.4,6.6,cos(a)*1.4),(sin(a)*1.35,7.7,cos(a)*1.35),.11,None,7,kat='kiris'); 
        konik(z,0,7.6,0,2.0,2.3,'ardu',B(.34,.36,.46),16,.3); z.kapi(0,0,2.72,1.3,2.0); rün(z,-1.05,.4,2.72,2.0,0,TY*1.6,.07); rün(z,1.05,.4,2.72,2.0,0,TY*1.6,.07)
        [z.bez([(s*1.75-.42,.9,2.55),(s*1.75+.42,.9,2.5-.1),(s*1.75+.38,3.3,2.2),(s*1.75-.38,3.3,2.3)],renk('#c99a2e')*1.2,lambda u,v:(1-v)*.22,n=(3,6)) for s in(-1,1)]
    for i in range(4):
        a=i*pi/2+pi/4; x,y=sin(a)*4.05,cos(a)*4.05
        with z.it(x,.6,y,a): z.doner(0,-.2,0,[(.95,0),(.85,.8),(.75,4.0)],14,'tas',TS_,sm=.7); z.doner(0,3.75,0,[(.75,0),(1.0,.2),(1.0,.4)],14,'blok',TS_,kap=1); [z.kutu(sin(j/8*TAU)*.9,4.1,cos(j/8*TAU)*.9,.3,.34,.16,'tas',TS_,a=j/8*TAU) for j in range(8)]; konik(z,0,4.5,0,.95,1.6,'ardu',B(.34,.36,.46),12,.28); [z.pencere(sin(s)*.8,2.4,cos(s)*.8,.18,.55,s,1.) for s in(-.5,.5)]; z.bayrak(0,5.9,0,1.4,.9,.5,renk('#c99a2e'),.5)
    for r in(6.1,6.35): [z.kiris((sin(i/48*TAU)*r,.16,cos(i/48*TAU)*r),(sin((i+.93)/48*TAU)*r,.16,cos((i+.93)/48*TAU)*r),.06,'duz',TY*1.4,h=.03) for i in range(48)]
    for L in z.L[-96:]: L['e'][:]=1.
    z.altbas((0,11.4,0)); z.kaya(0,0,0,.55,renk('#ffcf6a')*.5,1.7,'duz',1,.05); z.L[-1]['e'][:]=.85; [z.kiris((sin(i/8*TAU)*1.0,0,cos(i/8*TAU)*1.0),(sin((i+1)/8*TAU)*1.0,0,cos((i+1)/8*TAU)*1.0),.1,'metal',AL*1.2,met=1) for i in range(8)]; [z.kaya(sin(i/8*TAU)*1.0,.18,cos(i/8*TAU)*1.0,.14,AL*1.2,1.8,'metal',1,0.) for i in range(8)]; z.altson('yuz',dict(ax=[0,1,0],hiz=.35,gen=.2))
    for a in np.linspace(.5,TAU-.5,6): mesale(z,sin(a)*5.55,cos(a)*5.55,1.3,.4,'tas')
    for s in(-1,1): z.esya('heykel',s*1.9,.7,4.1,1.9,0,B(.9,.92,1.0),hed=1600); mesale(z,s*1.6,8.9,1.7,.5,'tas')
    z.meta['rün']=[[0,11.4,0,1.2]]; z.meta['nobet']+=[[-.9,8.6,0],[.9,8.6,0],[-1.2,5.2,0],[1.2,5.2,0]]; z.meta['yol']+=[[[5.9,1.5],[4.2,4.2],[1.5,5.9],[-1.5,5.9],[-4.2,4.2],[-5.9,1.5],[-5.9,-1.5],[-4.2,-4.2],[0,-6.1],[4.2,-4.2],[5.9,-1.5]]]
    yazdir(z,ad,(46000,15000,4000))
if __name__=='__main__':
    for a in sys.argv[1:]: {'sef':sefer,'kul':kule,'mag':magara,'dam':damar,'tah':taht}[a[:3]](a,int(a[-1]) if a[-1].isdigit() else 0)
