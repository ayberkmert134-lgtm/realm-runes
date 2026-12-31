# gemiler: üç halk × üç boy (Blender). Su çizgisi y=0, baş +z. Çıktı: bl/kitg.bin (yalnız fırın için)
import kit2; from kit2 import *
TS.update(y1=1.6,y2=1.6)
kit2.K.clear(); KG={}
def gemi(N,k):
    p=Parca(); L=[2.5,4.3,6.4][k]; B=[.72,1.15,1.65][k]*[1,1.05,1.12][N]; D=[.5,.85,1.25][k]; n=[14,20,26][k]; m=[4,6,8][k]; u=[.45,.72,1.][k]
    bas=[1.5,1.05,.95][N]; kic=[1.25,1.25,.9][N]; dol=[2.6,2.9,3.4][N]
    def nok(t,a,of=0): # t: -1..1 boy, a: 0 omurga..1 küpeşte
        at=abs(t); w=max(0,1-at**dol)**.62*(1 if t>0 or N!=1 else 1.0); w=max(w,.0); w=w if not(N==1 and t<0) else max(w,.62*(1 if at<1 else 1))*min(1,(1-at**8*.12))
        ey=D*(.42+(bas if t>0 else kic)*at**2.6); om=-D*.6*(1-.75*at**4); x=B*w*math.sin(a*PI/2)**.62; y=om+(ey-om)*(1-math.cos(a*PI/2))**.95; z=t*L*(1+ (.10*a*(at**6) if t>0 else (.06*a*at**6)))
        s=V((x,y,z)); 
        if of: s+=V((math.sin(a*PI/2)+.1,-math.cos(a*PI/2)*.7,0)).normalized()*of
        return s
    T=[(-1+2*i/n) for i in range(n+1)]; kal=.05*u
    for s in(-1,1): # bindirme kaplama tahtaları
        for j in range(m):
            a0,a1=max(.001,j/m-.012),(j+1)/m; bm=bmesh.new(); R=[]
            for t in T: q=[nok(t,a0,kal*1.5),nok(t,a1,kal*.7),nok(t,a1,-kal*.6),nok(t,a0,-kal*.4)]; R.append([bm.verts.new((v.x*s,v.y,v.z)) for v in q])
            for i in range(n):
                for e in range(4):
                    f=(e+1)%4; q=[R[i][e],R[i][f],R[i+1][f],R[i+1][e]]
                    try: bm.faces.new(q if s<0 else q[::-1])
                    except ValueError: pass
            dis=[f for i,f in enumerate(bm.faces) if i%4==0]; bm.normal_update(); yan=sum(f.normal.x*s-f.normal.y*.3 for f in dis if abs(f.calc_center_median().z)<L*.6)
            if yan<0: bmesh.ops.reverse_faces(bm,faces=bm.faces[:])
            bmesh.ops.remove_doubles(bm,verts=bm.verts[:],dist=1e-4); p.ekle(bm,'ahsap' if j<m-1 else 'y3',32,grain=[0,0,1])
        p.ekle(boru([(lambda v:(v.x*s,v.y+.02*u,v.z))(nok(t,1)) for t in T],.055*u,6),'ahsap',50,grain=[0,0,1])
    if N==1: # düz kıç aynası
        q=[nok(-1,a/6) for a in range(7)]; bm=levha([(-v.x,v.y) for v in q[::-1]]+[(v.x,v.y) for v in q[1:]],d=.08*u,bev=.01); p.ekle(don(bm,z=-L*1.0),'ahsap',grain=[1,0,0])
    # güverte tahtaları
    gy=D*.16; g0=.19*u; nb=int(B*2/g0)
    for i in range(nb+1):
        x=-B+i*g0+g0/2; ts=[t for t in T if nok(t,.62).x*.96>abs(x)+g0*.35]
        if len(ts)>1: p.ekle(kutu(x,gy-.05*u,(ts[0]+ts[-1])/2*L,g0-.02*u,.05*u,(ts[-1]-ts[0])*L),'ahsap',grain=[0,0,1],bev=.008*u if k else 0)
    for i in range(2,n-1,2): # iç kaburgalar
        t=T[i]
        if abs(t)>.86: continue
        for s in(-1,1): p.ekle(boru([(lambda v:(v.x*s*.95,v.y,v.z))(nok(t,a)) for a in(.62,.8,.98)],.04*u,4),'ahsap',grain=[0,1,0])
    # omurga, baş ve kıç bodoslaması
    H=[.7,1.25,1.95][k]; b0=nok(1,1); s0=nok(-1,1); om=[V((0,nok(t,0).y-.03*u,t*L*.98)) for t in T[2:-2]]; p.ekle(boru(om,.075*u,6),'ahsap',grain=[0,0,1])
    hz=b0.z; hy=b0.y
    def egri(y0,z0,yon,Q): return [(0,y0+a*H,z0+yon*b*H) for a,b in Q]
    alt=[(0,nok(1,0).y,L*.93),(0,(nok(1,0).y+hy)/2,L*1.0)]
    if N==0:
        bs=alt+egri(hy,hz,1,[(0,.02),(.3,.12),(.6,.16),(.86,.1)]); p.ekle(boru(bs,[.1*u,.11*u,.12*u,.115*u,.105*u,.1*u],8,sec=[(math.cos(a)*.75,math.sin(a)) for a in [i/8*TAU for i in range(8)]],yuk=(1,0,0)),'ahsap',50,grain=[0,1,0]); q=Parca(); q.kat(kit2.EJ); p.kat(q,yer(y=hy+H*.72,z=hz+H*.12,ry=-PI/2,s=1.05*u*1.25))
        ks=[(0,nok(-1,0).y,-L*.93),(0,(nok(-1,0).y+s0.y)/2,-L)]+egri(s0.y,s0.z,-1,[(0,.02),(.35,.12),(.7,.1),(.95,-.05),(1.02,-.24),(.88,-.34),(.76,-.25)]); p.ekle(boru(ks,[.1*u,.11*u,.11*u,.1*u,.09*u,.08*u,.065*u,.05*u,.03*u],8,yuk=(1,0,0)),'ahsap',50,grain=[0,1,0])
    elif N==1:
        bs=alt+egri(hy,hz,1,[(0,.03),(.14,.28),(.26,.62),(.34,1.0)]); p.ekle(boru(bs,[.09*u,.1*u,.1*u,.085*u,.065*u,.04*u],8,yuk=(1,0,0)),'ahsap',50,grain=[0,.4,1]); p.ekle(kure(0,hy+.34*H,hz+1.04*H,.1*u,1,2),'altin'); 
        for i in range(3): p.ekle(don(torna([(.085*u,-.02*u),(.105*u,0),(.085*u,.02*u)],10),rx=1.1,y=hy+(.1+.09*i)*H,z=hz+(.2+.25*i)*H),'altin')
        # kıç köşkü
        if k:
            z=-L*.8; w=B*1.18; yk=s0.y; p.ekle(kutu(0,yk-.3*u,z,w,.1*u,L*.36),'ahsap',grain=[0,0,1],bev=.015*u)
            for s in(-1,1):
                for i in range(5): p.ekle(torna([(.03*u,0),(.045*u,.06*u),(.025*u,.14*u),(.045*u,.24*u),(.03*u,.3*u)],8,x=s*w*.48,y=yk-.2*u,z=z-L*.16+i*L*.08),'ahsap')
                p.ekle(kutu(s*w*.48,yk+.1*u,z,.07*u,.06*u,L*.36),'altin',bev=.012*u)
            for i in range(5): p.ekle(torna([(.03*u,0),(.045*u,.06*u),(.025*u,.14*u),(.045*u,.24*u),(.03*u,.3*u)],8,x=(i-2)*w*.2,y=yk-.2*u,z=z-L*.17),'ahsap')
            p.ekle(kutu(0,yk+.1*u,z-L*.17,w,.06*u,.07*u),'altin',bev=.012*u); p.ekle(kutu(0,yk-.62*u,z-L*.2-.02,w*.7,.26*u,.05*u),'turkuaz',bev=.01*u)
            for s in(-1,1): p.ekle(boru([(s*w*.44,yk+.12*u,z-L*.17),(s*w*.44,yk+.62*u,z-L*.17)],.02*u,5),'altin'); p.ekle(torna([(.0,.0),(.07*u,.03*u),(.085*u,.14*u),(.06*u,.22*u)],8,x=s*w*.44,y=yk+.6*u,z=z-L*.17),'isik'); p.ekle(torna([(.09*u,.2*u),(.05*u,.28*u),(0,.38*u)],8,x=s*w*.44,y=yk+.6*u,z=z-L*.17),'altin')
    else:
        bs=alt+egri(hy,hz,1,[(0,.02),(.32,.08),(.62,.05),(.84,.1)]); p.ekle(boru(bs,[.12*u,.13*u,.14*u,.14*u,.13*u,.12*u],8,yuk=(1,0,0)),'ahsap',50,grain=[0,1,0]); y,z=hy+.86*H,hz+.12*H; e=.95*u # oyma geyik başı
        p.ekle(boru([(0,y-.12*e,z-.1*e),(0,y+.08*e,z+.02*e),(0,y+.06*e,z+.2*e),(0,y-.02*e,z+.42*e)],[.13*e,.15*e,.115*e,.07*e],8,yuk=(1,0,0)),'ahsap',50,grain=[0,0,1]); q=Parca(); q.kat(kit2.BY); p.kat(q,yer(y=y+.17*e,z=z-.02*e,s=.62*e))
        for s in(-1,1): p.ekle(kure(s*.11*e,y+.09*e,z+.14*e,.028*e,1,1),'run')
        ks=[(0,nok(-1,0).y,-L*.93),(0,(nok(-1,0).y+s0.y)/2,-L)]+egri(s0.y,s0.z,-1,[(0,.02),(.3,.12),(.55,.08),(.7,-.1),(.62,-.24)]); p.ekle(boru(ks,[.12*u,.13*u,.13*u,.12*u,.1*u,.08*u,.04*u],8,yuk=(1,0,0)),'ahsap',50,grain=[0,1,0])
    # kalkanlar / kürekler
    if k:
        c=[0,5,8][k]
        for s in(-1,1):
            for i in range(c):
                z=(i-(c-1)/2)*L*1.25/c; v=nok(z/L,.9); r=.21*u+.05
                if N!=1:
                    q=Parca(); q.ekle(torna([(0,-.012),(r,-.01),(r,.01),(r*.9,.03),(r*.3,.05),(0,.055)],14),'y2' if i%2 else 'y1',50); q.ekle(torna([(r*.93,-.012),(r*1.06,-.01),(r*1.05,.035),(r*.9,.034)],14),'demir',50); q.ekle(torna([(r*.32,.045),(r*.28,.08),(r*.12,.11),(0,.115)],10),'demir',60); p.kat(q,yer(s*(v.x+.1*u),v.y+.02*u,z,0,1,0,-s*(PI/2-.18)))
                w=nok(z/L,.78); a=(s*(w.x+.0),w.y,z+.18*u); b=(s*(w.x+1.5*u),-D*.42,z-.42*u); p.ekle(boru([a,b],.026*u,5),'ahsap',grain=[s,-.4,0]); d=V(b)-V(a); d.normalize(); e=V(b)+d*.42*u; p.ekle(boru([b,(V(b)+d*.1*u)[:],e[:]],[.026*u,.085*u,.075*u],4,sec=[(1,.18),(-1,.18),(-1,-.18),(1,-.18)],yuk=(0,1,0)),'ahsap',grain=[s,-.4,0])
    # direk, yelken, donanım
    def direk(z,h,w,ana):
        p.ekle(torna([(.075*u,gy),(.07*u,h*.5),(.05*u,h),(.0,h+.04)],10,z=z),'ahsap',60,grain=G); p.ekle(torna([(.0,0),(.05*u,.03*u),(.06*u,.08*u),(.0,.16*u)],8,y=h+.02,z=z),'altin'); p.ekle(kutu(0,gy,z,.34*u,.14*u,.34*u),'ahsap',bev=.02*u)
        ny,nx=12,14
        def ys(i,j):
            a=i/nx*2-1; t=j/ny
            if N==1: # latin yelken
                A=V((-w*.95,h*.62,z+.12)); C=V((w*1.0,h*1.12,z+.12)); E=V((w*.55,h*.16,z+.35)); q=A.lerp(C,i/nx).lerp(E,t); gb=math.sin(t*PI*.9)*(1-a*a)*w*.42; return q+V((0,0,gb))
            wd=w*(.96+.05*t); gb=(1-abs(a)**2.4)*math.sin(min(1,t*1.04)*PI*.9)**.8*w*.44; dk=.012*w*math.sin(a*PI*6)*t; return V((a*wd,h*.9-t*h*.64+.05*w*(a*a)*t,z+.12+gb+dk))
        P=[[ys(i,j) for i in range(nx+1)] for j in range(ny+1)]
        for ic in(0,1):
            gr={}
            for j in range(ny):
                for i in range(nx):
                    if N==1: c='y2' if j in(5,6) else 'y1'
                    elif N==0: c='y2' if (i*7//nx)%2 else 'y1'
                    else:
                        X,Y=(i+.5)/nx*2-1,(j+.5)/ny*2-1; r=(X*X+Y*Y*.8)**.5; c='y1' if abs(Y)>.86 else 'y2'
                    gr.setdefault(c,[]).append((i,j))
            for c,L_ in gr.items():
                bm=bmesh.new(); vv={}; f=lambda i,j:vv.setdefault((i,j),bm.verts.new(P[j][i]+V((0,0,-.012 if ic else 0))))
                for i,j in L_: q=[f(i,j+1),f(i+1,j+1),f(i+1,j),f(i,j)]; q=[a for a in q]; bm.faces.new(q[::-1] if ic else q)
                p.ekle(bm,c,70,uvs=lambda Q:np.stack([Q[:,:,0]/1.6,Q[:,:,1]/1.6],2))
        if N==2: # arma: halka + ağaç
            def yz(X,Y,o): i,j=(X+1)/2*nx,(Y+1)/2*ny; return ys(i,j)+V((0,0,o))
            def serit(A,Bb,kap):
                for o in(.018,-.03):
                    bm=bmesh.new(); a=[bm.verts.new(yz(*q,o)) for q in A]; b=[bm.verts.new(yz(*q,o)) for q in Bb]; c=len(A)
                    for i in range(c if kap else c-1): q=[a[i],a[(i+1)%c],b[(i+1)%c],b[i]]; bm.faces.new(q)
                    bm.normal_update(); t=sum(f.normal.z for f in bm.faces)
                    if (t<0)==(o>0): bmesh.ops.reverse_faces(bm,faces=bm.faces[:])
                    p.ekle(bm,'y1',70,uvs=lambda Q:np.stack([Q[:,:,0]/1.6,Q[:,:,1]/1.6],2))
            hl=lambda r:[(math.cos(i/28*TAU)*r,math.sin(i/28*TAU)*r*1.0) for i in range(28)]; serit(hl(.58),hl(.47),1)
            def cizgi(Q,w):
                A,Bb=[],[]
                for i,q in enumerate(Q): d=V((*Q[min(len(Q)-1,i+1)],0))-V((*Q[max(0,i-1)],0)); d.normalize(); ww=w*(1-.6*i/(len(Q)-1)); A.append((q[0]-d.y*ww,q[1]+d.x*ww)); Bb.append((q[0]+d.y*ww,q[1]-d.x*ww))
                serit(A,Bb,0)
            cizgi([(0,.47),(0,.2),(0,-.1),(0,-.36)],.06)
            for s in(-1,1): cizgi([(0,.18),(s*.12,.02),(s*.27,-.1)],.05); cizgi([(0,-.04),(s*.1,-.16),(s*.2,-.3)],.045); cizgi([(0,.42),(s*.1,.44),(s*.2,.5)],.05)
        if N==1: p.ekle(boru([ys(0,0)[:],ys(nx//2,0)[:],ys(nx,0)[:]],[.035*u,.055*u,.03*u],6),'ahsap',grain=[1,.3,0]); kose=[ys(0,ny)]
        else: p.ekle(boru([(-w*1.06,h*.915,z+.06),(0,h*.93,z+.06),(w*1.06,h*.915,z+.06)],[.035*u,.06*u,.035*u],6),'ahsap',grain=[1,0,0]); kose=[ys(0,ny),ys(nx,ny)]; [p.ekle(boru([(x*w,h*.93,z+.06),(x*w,h*.885,z+.1)],.012*u+.006,4),'saz') for x in(-.9,-.6,-.3,0,.3,.6,.9)]
        ip=.011+.008*u
        for s in(-1,1):
            for dz in(-.34,-.24,.24): v=nok(max(-.9,min(.9,(z+dz*L)/L)),1); p.ekle(boru([(0,h*.93,z),(v.x*s*.98,v.y,z+dz*L)],ip,4),'saz')
        for q in kose: v=nok(max(-.92,(z-L*.3)/L),1); p.ekle(boru([q[:],((v.x*.9)*(1 if q.x>0 else -1),v.y,z-L*.3)],ip,4),'saz')
        if ana: p.ekle(boru([(0,h*.97,z),(0,hy+H*.3,hz*.99)],ip,4),'saz'); p.ekle(boru([(0,h*.97,z),(0,s0.y+.1*H,-L*.98)],ip,4),'saz')
        b=[(0,0),(-.0,.34*u)]; bm=levha([(0,0),(.0,.36*u),(.5*u,.30*u),(.95*u,.2*u),(.6*u,.13*u),(.4*u,.04*u)],d=.012); p.ekle(don(bm,ry=PI/2,x=0,y=h-.36*u,z=z),'y2')
        if ana and k==2: p.ekle(torna([(.16,h*.76),(.24,h*.79),(.27,h*.84),(.25,h*.84),(.2,h*.8),(.0,h*.79)],12,z=z),'ahsap')
    if k==0: direk(.1,2.6,1.05,1)
    elif k==1: direk(.1,4.4,1.85,1)
    else: direk(.9,6.4,2.55,1); direk(-2.6,4.7,1.7,0)
    # yük ve kıç çadırı
    if k:
        q=Parca(); q.kat(kit2.KS); p.kat(q,yer(-.3*u,gy,-L*.12,.2,.5*u)); p.kat(q,yer(.28*u,gy,-L*.2,-.3,.4*u)); q=Parca(); q.kat(kit2.FC); p.kat(q,yer(.35*u,gy,-L*.06,0,.8*u)); p.kat(q,yer(-.35*u,gy,L*.34,1,.8*u))
        if N!=1:
            z,w,l=-L*.66,B*.55,L*.24; 
            for s in(-1,1):
                bm=bmesh.new(); v=[bm.verts.new(c) for c in((s*w,gy+.02,z-l/2),(s*w,gy+.02,z+l/2),(0,gy+w*1.35,z+l/2),(0,gy+w*1.35,z-l/2))]; bm.faces.new(v if s<0 else v[::-1]); bmesh.ops.solidify(bm,geom=bm.faces[:],thickness=.03); bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]); p.ekle(bm,'y1' if s<0 else 'y2',40)
            for e in(-1,1): [p.ekle(boru([(s*w*1.08,gy,z+e*l/2),(-s*w*.14,gy+w*1.52,z+e*l/2)],.03*u,5),'ahsap',grain=[-s,1,0]) for s in(-1,1)]
        # dümen küreği
    v=nok(-.86,.95); p.ekle(boru([(v.x+.08*u,v.y+.35*u,-L*.86),(v.x+.1*u,-D*.2,-L*.93),(v.x+.1*u,-D*.8,-L*.97)],[.035*u,.05*u,.05*u],6),'ahsap',grain=G); p.ekle(don(levha([(-.11*u,-.62*u),(.11*u,-.62*u),(.09*u,0),(-.09*u,0)],d=.04*u,bev=.01),ry=PI/2,x=v.x+.08*u,y=-D*.1,z=-L*.94),'ahsap',grain=G)
    return p
if __name__=='__main__':
    for N in range(3):
        for k in range(3): KG[f'gm_{N}_{k}']=gemi(N,k)
    paket(KG,'/home/claude/k3/bl/kitg.bin')
