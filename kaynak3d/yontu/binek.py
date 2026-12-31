# gerçekçi binekler: at ve deve. Örgü, iskelet ve hareket Mesh2Motion (CC0); kıl/deri dokusu, yele, koşum ve zırh burada üretilir
# blender python: python yontu/binek.py [0 1 2] → /tmp/binek/<tr>.npz, /tmp/hd/asker/{6,7,8}.png, /tmp/hd/askern/{6,7,8}.png
import bpy,sys,math,numpy as np,os
from mathutils import Matrix,Vector
from mathutils.bvhtree import BVHTree
from PIL import Image
D='/home/claude/dis/m2m/acik/'; B=lambda *a:np.array(a,float); TAU=math.pi*2
nrm=lambda v:v/(np.linalg.norm(v,axis=-1,keepdims=True)+1e-12)
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
Q=Matrix(((1,0,0,0),(0,0,1,0),(0,-1,0,0),(0,0,0,1))); Q3=np.array(Q)[:3,:3]
def gur(p,s=0):
    i=np.floor(p).astype(np.int64); f=p-i; f=f*f*(3-2*f); r=0
    for k in range(8):
        d=np.array([k&1,k>>1&1,k>>2&1]); q=i+d; h=(q[...,0]*374761393+q[...,1]*668265263+q[...,2]*2147483647+s*1274126177)&0xffffffff; h=((h^(h>>13))*1274126177)&0xffffffff; h=((h^(h>>16))&0xffff)/65535.; r=r+h*np.prod(np.where(d,f,1-f),axis=-1)
    return r
fbm=lambda p,n=3,s=0:sum(gur(p*2**k,s+k)*.5**(k+1) for k in range(n))/(1-.5**n)
def yukle(yol,ad,kl):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=D+yol)
    arm=next(o for o in bpy.data.objects if o.type=='ARMATURE'); o=max((o for o in bpy.data.objects if o.type=='MESH'),key=lambda o:len(o.data.vertices)); me=o.data
    im=next(i for i in bpy.data.images if i.size[0]>1); w,h=im.size; px=np.array(im.pixels[:]).reshape(h,w,-1); uv=me.uv_layers[0].data; at=me.attributes.new('pal','FLOAT_VECTOR','FACE')
    for p in me.polygons: u=np.mean([uv[l].uv[:] for l in p.loop_indices],axis=0); at.data[p.index].vector=px[min(h-1,int(u[1]%1*h)),min(w-1,int(u[0]%1*w))][:3]
    arm.data.pose_position='REST'; bpy.context.view_layer.objects.active=o; o.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=.0005); bpy.ops.mesh.tris_convert_to_quads(face_threshold=.9,shape_threshold=.9); bpy.ops.object.mode_set(mode='OBJECT')
    m=o.modifiers.new('s','SUBSURF'); m.levels=1; bpy.ops.object.modifier_move_to_index(modifier='s',index=0); bpy.ops.object.modifier_apply(modifier='s')
    me=o.data; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=1.25,island_margin=.006); bpy.ops.object.mode_set(mode='OBJECT')
    me=o.data; me.calc_loop_triangles(); mw=np.array(o.matrix_world); V=(np.c_[[v.co[:] for v in me.vertices],np.ones(len(me.vertices))]@mw.T)[:,:3]@Q3.T
    bn=[b.name for b in arm.data.bones]; pr=[bn.index(b.parent.name) if b.parent else -1 for b in arm.data.bones]; kes=lambda n:any(k in n for k in('leaf','ear_2','ribcage','_toe','mouth_tip'))
    gn={g.index:bn.index(g.name) for g in o.vertex_groups if g.name in bn}; W=np.zeros((len(V),len(bn)))
    for v in me.vertices:
        for g in v.groups:
            if g.group in gn: W[v.index,gn[g.group]]+=g.weight
    for i in reversed(range(len(bn))): # ince kemikler anaya
        if kes(bn[i]): W[:,pr[i]]+=W[:,i]; W[:,i]=0
    W/=W.sum(1,keepdims=True)+1e-9; J=np.array([np.array(arm.matrix_world@b.head_local)@Q3.T for b in arm.data.bones])
    T=np.array([t.vertices[:] for t in me.loop_triangles]); TL=np.array([t.loops[:] for t in me.loop_triangles]); U=np.array([x.uv[:] for x in me.uv_layers.active.data])[TL]; pal=np.array([x.vector[:] for x in me.attributes['pal'].data])[[t.polygon_index for t in me.loop_triangles]]
    arm.data.pose_position='POSE'; R0=[(arm.matrix_world@b.matrix_local).inverted() for b in arm.data.bones]; s=bpy.context.scene; F={}
    for k,(f,n) in kl.items():
        es=set(bpy.data.actions); eo=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=D+ad+'/'+f+'.glb'); A=next(iter(set(bpy.data.actions)-es)); a2=next(q for q in set(bpy.data.objects)-eo if q.type=='ARMATURE'); f0,f1=A.frame_range; L=[]
        for i in range(n+1):
            t=f0+(f1-f0)*i/n; s.frame_set(int(t),subframe=t%1); bpy.context.view_layer.update(); L.append([np.array(Q@(a2.matrix_world@a2.pose.bones[b].matrix@R0[j])@Q.inverted())[:3] for j,b in enumerate(bn)])
        F[k]=np.array(L)
        for q in set(bpy.data.objects)-eo: bpy.data.objects.remove(q)
    return dict(V=V,W=W,T=T,U=U,pal=pal,bn=bn,pr=pr,J=J,F=F)
def vnor(V,T): N=np.zeros_like(V); f=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); [np.add.at(N,T[:,k],f) for k in range(3)]; return nrm(N)
class Bin:
    def __init__(z,M): z.M=M; z.V=M['V']; z.T=M['T']; z.N=vnor(z.V,z.T); z.L=[]; z.bv=BVHTree.FromPolygons([tuple(v) for v in z.V],[tuple(t) for t in z.T]); from scipy.spatial import cKDTree; z.kd=cKDTree(z.V)
    def W(z,P,k=4): d,i=z.kd.query(P,k=k); w=1/(d+.004)**2; w/=w.sum(1,keepdims=True); return np.einsum('vk,vkb->vb',w,z.M['W'][i])
    def ekle(z,P,T,m,C,e=0,uv=None,W=None,N=None):
        P=np.asarray(P,float); T=np.asarray(T,int); C=np.broadcast_to(np.asarray(C,float),(len(P),3)).copy(); z.L.append(dict(P=P,I=T,N=vnor(P,T) if N is None else N,m=np.full(len(P),m),C=np.c_[C,np.ones(len(P))],e=np.full(len(P),e),uv=np.zeros((len(P),2)) if uv is None else uv,W=z.W(P) if W is None else W))
    def isin(z,o,d,R=1.2): # dışarıdan eksene doğru ilk yüzey
        d=nrm(np.asarray(d,float)); h=z.bv.ray_cast(Vector(o+d*R),Vector(-d),R); return (np.array(h[0]),d) if h[0] is not None else (np.asarray(o)+d*.02,d)
    def kabuk(z,eks,aci,kal,m,C,e=0,fn=None,yum=2,tek=None):
        # eks: [(merkez,yan,üst)], aci: radyan (0 üst). Yüzeye oturan kumaş/zırh levhası
        G=np.array([[(lambda q:q[0]+q[1]*kal)(z.isin(c,math.sin(a)*np.asarray(y)+math.cos(a)*np.asarray(u))) for a in aci] for c,y,u in eks]); O=np.array([c for c,_,_ in eks])[:,None]
        for _ in range(yum): H=G.copy(); H[1:-1]=(G[:-2]+G[2:]+2*G[1:-1])/4; G=H.copy(); G[:,1:-1]=(H[:,:-2]+H[:,2:]+2*H[:,1:-1])/4; r=np.linalg.norm(G-O,axis=2,keepdims=True); G=np.where(np.linalg.norm(H-O,axis=2,keepdims=True)>r,O+(G-O)*(np.linalg.norm(H-O,axis=2,keepdims=True)/np.maximum(r,1e-6)),G)
        n,k=G.shape[:2]; ic=lambda q:O[:]*0+q-(nrm(q-O)*kal*1.6); E=np.zeros((n+2,k+2,3)); E[1:-1,1:-1]=G; Gi=ic(G); E[0,1:-1]=Gi[0]; E[-1,1:-1]=Gi[-1]; E[1:-1,0]=Gi[:,0]; E[1:-1,-1]=Gi[:,-1]; E[0,0]=Gi[0,0]; E[0,-1]=Gi[0,-1]; E[-1,0]=Gi[-1,0]; E[-1,-1]=Gi[-1,-1]; n+=2;k+=2
        s,t=np.meshgrid(np.linspace(0,1,n),np.linspace(0,1,k),indexing='ij'); Cc=np.broadcast_to(np.asarray(C,float),(n,k,3)).copy(); ee=np.full((n,k),e)
        if fn: Cc,ee=fn(s,t,Cc,ee)
        P=E.reshape(-1,3); I=[]; ix=lambda i,j:i*k+j
        for i in range(n-1):
            for j in range(k-1): I+=[[ix(i,j),ix(i+1,j),ix(i+1,j+1)],[ix(i,j),ix(i+1,j+1),ix(i,j+1)]]
        I=np.array(I); f=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]); dis=(f*nrm((E-np.pad(O,((1,1),(0,0),(0,0)),'edge')).reshape(-1,3))[I[:,0]]).sum()
        if dis<0: I=I[:,::-1]
        z.ekle(P,I,m,Cc.reshape(-1,3),0); z.L[-1]['e']=ee.ravel()
    def serit(z,P,Nn,w,kal,m,C,e=0,kap=0,W=None):
        # yüzey boyunca kayış
        P=np.asarray(P,float); Nn=nrm(np.asarray(Nn,float)); d=np.gradient(P,axis=0) if not kap else np.roll(P,-1,0)-np.roll(P,1,0); y=nrm(np.cross(nrm(d),Nn)); K=[(-.5,-.3),(-.42,1),(.42,1),(.5,-.3)]; R=np.array([P+y*w*a+Nn*kal*b for a,b in K]); n=len(P); V=R.transpose(1,0,2).reshape(-1,3); I=[]
        for i in range(n if kap else n-1):
            j=(i+1)%n
            for k in range(3): I+=[[i*4+k,j*4+k+1,j*4+k],[i*4+k,i*4+k+1,j*4+k+1]]
        I=np.array(I); f=np.cross(V[I[:,1]]-V[I[:,0]],V[I[:,2]]-V[I[:,0]]); 
        if (f*Nn[I[:,0]//4]).sum()<0: I=I[:,::-1]
        z.ekle(V,I,m,C,e,W=None if W is None else np.repeat(W,4,0))
    def halka(z,c,y,u,w,kal,m,C,e=0,n=26,a0=0,a1=TAU,of=.004): # gövdeyi saran kayış
        kap=a1-a0>TAU-.01; A=np.linspace(a0,a1,n,endpoint=not kap); q=[z.isin(c,math.sin(a)*np.asarray(y)+math.cos(a)*np.asarray(u)) for a in A]; P=np.array([p+d*of for p,d in q]); 
        for _ in range(2): P=(np.roll(P,1,0)+np.roll(P,-1,0)+2*P)/4 if kap else np.r_[P[:1],(P[:-2]+P[2:]+2*P[1:-1])/4,P[-1:]]
        z.serit(P,[d for _,d in q],w,kal,m,C,e,kap); return P
    def boru(z,P,r,m,C,e=0,n=5,W=None):
        P=np.asarray(P,float); d=nrm(np.gradient(P,axis=0)); a=nrm(np.cross(d,B(0.13,1,.07))); b=np.cross(d,a); r=np.broadcast_to(r,len(P)); V=np.array([P[i]+(a[i]*math.cos(t)+b[i]*math.sin(t))*r[i] for i in range(len(P)) for t in np.arange(n)/n*TAU]); I=[]
        for i in range(len(P)-1):
            for k in range(n): q=(k+1)%n; I+=[[i*n+k,(i+1)*n+k,(i+1)*n+q],[i*n+k,(i+1)*n+q,i*n+q]]
        I=np.array(I)[:,::-1]; z.ekle(V,I,m,C,e,W=None if W is None else np.repeat(W,n,0))
    def disk(z,p,n_,r,kal,m,C,e=0,k=10):
        n_=nrm(np.asarray(n_,float)); a=nrm(np.cross(n_,B(.1,1,.2))); b=np.cross(n_,a); V=[p-n_*.004+(a*math.cos(t)+b*math.sin(t))*r for t in np.arange(k)/k*TAU]+[p+n_*kal+(a*math.cos(t)+b*math.sin(t))*r*.72 for t in np.arange(k)/k*TAU]+[p+n_*kal*1.7]; I=[]
        for i in range(k): j=(i+1)%k; I+=[[i,j,k+j],[i,k+j,k+i],[k+i,k+j,2*k]]
        z.ekle(V,I,m,C,e)
    def kil(z,p,yon,L,w,nr,C,sw=0,seg=4,kiv=.5,W=None,yer=0): # saç kartı
        yon=nrm(np.asarray(yon,float)); nr=nrm(nr); y=nrm(np.cross(yon,nr)); P=[];q=np.asarray(p,float); d=yon; V=[];U=[]; x0=X0H+yer*(1-X0H)/3; xw=(1-X0H)/3
        for i in range(seg+1):
            t=i/seg; ww=w*(1-.35*t); V+=[q-y*ww/2,q+y*ww/2]; U+=[[x0+.004,.01+.97*t],[x0+xw-.004,.01+.97*t]]; d=nrm(d+B(0,-kiv/seg,0)+y*sw/seg); q=q+d*L/seg
        I=[]; 
        for i in range(seg): a=i*2; I+=[[a,a+1,a+3],[a,a+3,a+2]]
        N=np.repeat(nrm(nr+B(0,.4,0))[None],len(V),0); z.ekle(V,I,14,C,0,np.array(U),W=np.repeat(z.W(np.array([p])),len(V),0) if W is None else W,N=N)
X0H=.80 # dokunun sağ şeridi saç telleri
def doku(z,renk,ad,ss=2,hh_=512,x0h=None,yol=('asker','askern'),duz=None,nk=1):
    X0H=x0h or globals()['X0H']
    # üç boyutlu konumdan doku pişirme
    w,h=1024*ss,hh_*ss; V,N,T,U=z.V,z.N,z.T,z.M['U'].copy(); U[...,0]*=X0H-.01; U[...,1]=1-U[...,1]; PX=np.zeros((h,w,3)); NX=np.zeros((h,w,3)); K=np.full((h,w),-1)
    S=U*[w,h]
    for i in range(len(T)):
        s=S[i]; x0,y0=np.floor(s.min(0)).astype(int); x1,y1=np.ceil(s.max(0)).astype(int); xs,ys=np.meshgrid(np.arange(max(0,x0-1),min(w,x1+2))+.5,np.arange(max(0,y0-1),min(h,y1+2))+.5); a,b,c=s; d=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
        if abs(d)<1e-9: continue
        l0=((b[1]-c[1])*(xs-c[0])+(c[0]-b[0])*(ys-c[1]))/d; l1=((c[1]-a[1])*(xs-c[0])+(a[0]-c[0])*(ys-c[1]))/d; l2=1-l0-l1; k=(l0>-.02)&(l1>-.02)&(l2>-.02)
        if not k.any(): continue
        yi,xi=ys[k].astype(int),xs[k].astype(int); L=np.stack([l0[k],l1[k],l2[k]],1); PX[yi,xi]=L@z.M.get('V0',V)[T[i]]; NX[yi,xi]=L@N[T[i]]; K[yi,xi]=i
    d=K>=0; P=PX[d]; n=nrm(NX[d]); C,H=renk(P,n,z.M['pal'][K[d]],z.M['W'][T[K[d],0]]); im=np.zeros((h,w,3)); hh=np.zeros((h,w)); im[d]=C; hh[d]=H
    from scipy import ndimage as nd; ix=nd.distance_transform_edt(~d,return_distances=False,return_indices=True); im=im[ix[0],ix[1]]; hh=hh[ix[0],ix[1]]; gy,gx=np.gradient(hh); al=np.ones((h,w)); nm=np.dstack([.5-gx*.5,.5-gy*.5,np.full((h,w),.9)])
    # saç telleri: 3 sütun
    x0=int(X0H*w); q=w-x0; r=np.random.default_rng(5); yy,xx=np.mgrid[0:h,0:q]; t=yy/h; col=xx*3//q; fx=(xx*3/q)%1; tel=np.zeros((h,q)); L=np.zeros((h,q))
    for c in range(3):
        for i in range(46):
            c0=r.uniform(.06,.94); am=r.uniform(-.06,.06); fz=r.uniform(0,6); uz=r.uniform(.62,1.0); g=r.uniform(.010,.020)*(1-.0*c); cx=.5+(c0-.5)*(1-.25*t)+am*np.sin(t*4+fz); dd=np.abs(fx-cx); a_=np.clip((g*(1-t/uz*.75)-dd)/.006+.5,0,1)*(t<uz)*(col==c); b_=r.uniform(.55,1.25); L=np.where(a_>tel*.9,b_*(1-.4*dd/g.__float__()),L); tel=np.maximum(tel,a_)
    if duz is not None: L=L*0+1; tel=tel*0+1
    im[:,x0:]=np.clip(L,0.25,1.3)[...,None]*(.62 if duz is None else duz); al[:,x0:]=tel; gg=np.gradient(L,axis=1); nm[:,x0:]=np.dstack([.5-gg*.5,np.full((h,q),.5),np.full((h,q),.9)])
    kc=lambda a:np.asarray(a).reshape(h//ss,ss,w//ss,ss,-1).mean((1,3)); im,al,nm=kc(im),kc(al),kc(nm)
    nm=nm[::nk,::nk]
    for d_ in yol: os.makedirs('/tmp/hd/'+d_,exist_ok=True)
    Image.fromarray((np.clip(np.dstack([im,al]),0,1)*255+.5).astype('u1')).save(f'/tmp/hd/{yol[0]}/{ad}.png'); Image.fromarray((np.clip(nm,0,1)*255+.5).astype('u1')).save(f'/tmp/hd/{yol[1]}/{ad}.png'); return U
srgb=lambda h:np.array([int(h[i:i+2],16)/255 for i in(1,3,5)])
def tuy(P,n,akis,s=150,u=9): # akış yönünde uzayan ince kıllar: parlaklık ve yükseklik
    a=nrm(akis-(akis*n).sum(1,keepdims=True)*n); b=np.cross(n,a); q=np.stack([(P*b).sum(1)*s,(P*a).sum(1)*u,(P*n).sum(1)*s*.5],1); w=gur(P*9,3)[:,None]; q[:,0]+=w[:,0]*9; return gur(q,1)*.6+gur(q*2.1,2)*.4
KL={'dur':('idle',45),'yur':('walk',20),'kos':('run',10),'haz':('idle',30),'sal':('headbut',24),'vur':('idle',5),'ol':('death',28)}
def at(tr):
    M=yukle('horse/model.glb','horse',KL); M['F']['vur']=M['F']['dur'][:6].copy(); z=Bin(M); V=z.V; bi=M['bn'].index; r=np.random.default_rng(7+tr)
    lum=lambda p:p.mean(1)
    DON=[('#5b3a26','#2a1a12','#15100d',.35),None,('#84532f','#4a2b18','#20130d',.12)][tr]; g,ko,ye,alaca=[srgb(q)**1.0 if isinstance(q,str) else q for q in DON]
    def renk(P,n,pal,W):
        y=P[:,1]; zz=P[:,2]; ak=np.zeros_like(P); bas=sm(1.0,1.15,zz)*sm(1.15,1.35,y); bac=sm(.95,.75,y); ak[:]=[0,-.45,-1]; ak=ak*(1-bac[:,None])+bac[:,None]*B(0,-1,-.1); ak=ak*(1-bas[:,None])+bas[:,None]*B(0,.75,-.7)
        t=tuy(P,n,ak); f=fbm(P*7,3); C=g*(.80+.42*t)[:,None]*(.86+.28*f)[:,None]; k1=np.clip(sm(.62,.34,y)+sm(1.36,1.50,zz)*.9,0,1); C=C*(1-k1[:,None]*.85)+ko*(.75+.5*t)[:,None]*k1[:,None]*.85
        C*=(1+.22*sm(1.0,.85,y)*sm(.7,.85,y)*(np.abs(P[:,0])<.2))[:,None]; b=gur(P*13+3,4); C*=(1+alaca*(sm(.5,.72,b)-.4)*sm(.8,1.1,y)*(1-bas))[:,None]
        if tr==0: s=np.exp(-((P[:,0]/.030)**2))*sm(1.20,1.28,zz)*sm(1.52,1.60,y)*(n[:,1]>.1); C=C*(1-s[:,None])+B(.86,.83,.78)*(.8+.3*t)[:,None]*s[:,None]; s=sm(.30,.24,y+.05*f)*(zz<0); C=C*(1-s[:,None])+B(.80,.77,.71)*(.75+.4*t)[:,None]*s[:,None]
        h=y<.085; C[h]=(B(.20,.17,.14)*(.8+.5*gur(P[h]*B(20,160,20),9))[:,None]); H=t*2.2+fbm(P*22,2)*1.6; L=lum(pal)
        # göz ve burun deliği
        for s in(-1,1):
            d=np.linalg.norm((P-B(s*.092,1.655,1.225))*B(1,1.25,1),axis=1); k=sm(.040,.030,d)[:,None]; C=C*(1-k*.75)+B(.05,.035,.03)*k*.75; k=sm(.021,.017,d)[:,None]; C=C*(1-k)+B(.045,.022,.012)*k; H=np.where(d<.03,1.5+np.cos(d*60)*2,H)
            d=np.linalg.norm((P-B(s*.052,1.50,1.462))*B(1,1,1),axis=1); k=sm(.024,.012,d)[:,None]; C=C*(1-k)+B(.04,.025,.02)*k
        kr=(lum(pal)<.12)&(y>.9); C[kr]=ye*(.55+.9*t[kr])[:,None]; return C,H
    U=doku(z,renk,6 if tr==0 else 8); gov(z,U)
    yel=(ye*1.7).clip(0,1)
    # yele ve kuyruk
    neck=[B(0,1.62,.62),B(0,1.80,.80),B(0,1.93,.97),B(0,1.99,1.10)]
    def tepe(zz): h=z.bv.ray_cast(Vector((0,2.6,zz)),Vector((0,-1,0)),2.); return np.array(h[0])
    for k in range(46):
        t=k/45; p=tepe(.50+.63*t)+B(0,-.02,0); s=1 if k%5 else -1; z.kil(p+B(s*.006,0,0),B(s*.55,.42,-.25+r.uniform(-.1,.1)),r.uniform(.26,.40)*(.75+.5*math.sin(t*3)),.085,B(s,.35,0),yel*r.uniform(.75,1.2),r.uniform(-.2,.2),4,2.6,yer=k%3)
    for k in range(6): p=tepe(1.14+k*.008); z.kil(p,B(r.uniform(-.3,.3),.05,1),.20,.06,B(0,1,.4),yel*r.uniform(.8,1.2),0,3,1.3,yer=k%3)
    kuyruk(z,yel,r,.80,26)
    kosum(z,tr); return z
def gov(z,U):
    # gövde: doku dikişinde köşeler ayrılır
    T=z.T; ky=np.c_[T.ravel(),np.round(U.reshape(-1,2)*4096).astype(int)]; _,rp,ii=np.unique(ky,axis=0,return_index=True,return_inverse=True); v=T.ravel()[rp]; z.ekle(z.V[v],ii.reshape(-1,3),13,B(1,1,1),0,U.reshape(-1,2)[rp],W=z.M['W'][v],N=z.N[v])
def kuyruk(z,ren,r,L,n):
    M=z.M; bi=M['bn'].index; J=M['J']; ch=[J[bi(f'tail_{k}')] for k in(1,2,3,4)]+[J[bi('tail_leaf')]]; ch=np.array(ch); 
    for k in range(n):
        a=k/n*TAU*3.1; of=B(math.cos(a),math.sin(a),0); s0=r.uniform(.12,.75); seg=5; V=[];U=[];W=[]; w=.10; y=nrm(np.cross(of,B(0,0,1))); x0=X0H+(k%3)*(1-X0H)/3; xw=(1-X0H)/3
        for i in range(seg+1):
            t=min(1,s0*.6+(i/seg)*(1.12-s0*.35)); q=t*4; j=min(3,int(q)); f=q-j; c=ch[j]*(1-f)+ch[j+1]*f; rr=.018+.055*math.sin(min(1,i/seg*1.2)*2.2)*(.6+.4*r.random()); p=c+of*rr; V+=[p-y*w*(.5-.2*i/seg),p+y*w*(.5-.2*i/seg)]; U+=[[x0+.004,.01+.97*i/seg],[x0+xw-.004,.01+.97*i/seg]]; ww=np.zeros(len(M['bn'])); b0,b1=bi(f'tail_{j+1}'),bi(f'tail_{min(4,j+2)}'); g=max(0,f-.5); ww[b0]+=1-g; ww[b1]+=g; W+=[ww,ww]
        I=[]
        for i in range(seg): a_=i*2; I+=[[a_,a_+1,a_+3],[a_,a_+3,a_+2]]
        z.ekle(V,I,14,ren*r.uniform(.75,1.2),0,np.array(U),W=np.array(W),N=np.repeat(nrm(of+B(0,.3,0))[None],len(V),0))
def deve(tr=1):
    # at iskeleti deveye uyarlanır: kemik kemik ölçek/dönüş, sonra hörgüç ve karın
    M=yukle('horse/model.glb','horse',KL); M['F']['vur']=M['F']['dur'][:6].copy(); bn,pr,J=M['bn'],M['pr'],M['J']; bi=bn.index; V=M['V']; nb=len(bn); rx=lambda a:np.array([[1,0,0],[0,math.cos(a),-math.sin(a)],[0,math.sin(a),math.cos(a)]]); I3=np.eye(3)
    A=[I3.copy() for _ in bn]; SG=[I3.copy() for _ in bn] # A: köşeler, SG: çocuk eklem kayması
    def yon(b,c,hed,L,kal): # b→c parçası hedef yöne döner
        d=J[bi(c)]-J[bi(b)]; l=np.linalg.norm(d); a0=math.atan2(d[1],d[2]); a1=math.radians(hed); R=rx(-(a1-a0)); u=d/l; S=I3*kal+np.outer(u,u)*(L/l-kal); A[bi(b)]=R@S; SG[bi(b)]=R*(L/l)
    for i,n in enumerate(bn):
        if 'leg' in n or 'humerus' in n:
            k=1.12; al=1.30 if ('foot' in n or 'toe' in n) else 1.10 if ('lower' in n or 'ankle' in n) else .92 if 'upper' in n else .95; A[i]=np.diag([al,k,al]); SG[i]=np.diag([1,k,1])
        elif n in('hips','spine_1','spine_2','spine_3','spine_4') or 'scapula' in n or 'rib' in n: A[i]=np.diag([.92,1.,.90]); SG[i]=np.diag([.92,1.,.90])
        elif 'tail' in n: A[i]=I3*.62; SG[i]=I3*.62
    A[bi('hips')]=np.diag([.86,.92,.90])
    yon('spine_4','spine_5',-4,.40,.86); A[bi('spine_4')]=.5*A[bi('spine_4')]+.5*np.diag([.9,.95,.95]); yon('spine_5','spine_6',44,.50,.80); yon('spine_6','head',80,.56,.70)
    d=J[bi('nose')]-J[bi('head')]; a0=math.degrees(math.atan2(d[1],d[2])); R=rx(-math.radians(-14-a0)); hs=R@np.diag([.82,.80,.80]); 
    for n in('head','nose','mouth'): A[bi(n)]=hs@np.diag([1,1,1.0]); SG[bi(n)]=hs
    for n in bn:
        if n.startswith('ear'): A[bi(n)]=R*.55; SG[bi(n)]=R*.55
    J2=J.copy(); kay=.13
    for i in range(nb): J2[i]=J[i]+[0,kay,0] if pr[i]<0 else J2[pr[i]]+(SG[pr[i]] if bn[pr[i]]!='root' else np.diag([1,1.12,1.]))@(J[i]-J[pr[i]])
    # ayaklar yere: kök kayması
    X=np.stack([(V-J[i])@A[i].T+J2[i] for i in range(nb)]); V2=np.einsum('vb,bvi->vi',M['W'],X); yb=V2[:,1].min(); V2[:,1]-=yb; J2[:,1]-=yb
    zb=J2[bi('spine_2')][2]; ust=sm(1.05,1.40,V2[:,1]); hz=zb-.16; g=np.exp(-((V2[:,2]-hz)/.27)**2)*np.exp(-(V2[:,0]/.20)**2)*ust; V2[:,1]+=.54*g; alt=sm(1.15,.80,V2[:,1])*(M['W'][:,[bi(q) for q in('hips','spine_1','spine_2','spine_3')]].sum(1)); V2[:,1]+=alt*.20*sm(.25,-.55,V2[:,2]-zb)
    V2+=vnor(V2,M['T'])*(fbm(V2*9,3)-.5)[:,None]*.018*sm(.7,1.0,V2[:,1])[:,None]
    # hareket: aynı dönüşler, yeni eklemler
    for k,F in M['F'].items():
        F2=np.zeros_like(F)
        for f in range(len(F)):
            ps={}
            for i in range(nb):
                Rb=F[f,i,:,:3]; o=F[f,i,:,:3]@J[i]+F[f,i,:,3]
                if pr[i]<0 or bn[pr[i]]=='root': ps[i]=J2[i]+(o-J[i])*1.1
                else: a=pr[i]; ps[i]=ps[a]+F[f,a,:,:3]@(J2[i]-J2[a])
                F2[f,i,:,:3]=Rb; F2[f,i,:,3]=ps[i]-Rb@J2[i]
        M['F'][k]=F2
    M['V0']=V; M['V']=V2; M['J']=J2; z=Bin(M); r=np.random.default_rng(3); g,ko=srgb('#c29a68'),srgb('#7d5a38'); hor=z.isin
    def renk(P,n,pal,W):
        y=P[:,1]; zz=P[:,2]; ak=np.tile(B(0,-.8,-.5),(len(P),1)); t=tuy(P,n,ak,110,8); f=fbm(P*8,3); C=g*(.72+.50*t)[:,None]*(.80+.40*f)[:,None]; k=np.clip(sm(1.36,1.52,y)*(zz<.75)*.75+sm(.55,.25,y)*.35+sm(1.44,1.52,zz)*.35,0,1)[:,None]; C=C*(1-k)+ko*(.65+.7*t)[:,None]*k; H=t*2.6+fbm(P*30,2)*2.6
        for s in(-1,1):
            d=np.linalg.norm((P-B(s*.092,1.655,1.225))*B(1,1.25,1),axis=1); q=sm(.046,.034,d)[:,None]; C=C*(1-q*.6)+B(.12,.08,.05)*q*.6; q=sm(.024,.020,d)[:,None]; C=C*(1-q)+B(.04,.02,.012)*q; d=np.linalg.norm(P-B(s*.052,1.50,1.462),axis=1); q=sm(.020,.010,d)[:,None]; C=C*(1-q)+B(.07,.045,.03)*q
        h=y<.085; C[h]=B(.34,.26,.18)*(.8+.5*gur(P[h]*60,9))[:,None]; C[(pal.mean(1)<.12)&(y>.9)]*=.72; return C,H
    U=doku(z,renk,7); gov(z,U); yn=(ko*.95)
    def tepe(zz): h=z.bv.ray_cast(Vector((0,3.4,zz)),Vector((0,-1,0)),3.); return np.array(h[0])
    for k in range(40): # hörgüç ve ense tüyü
        a=r.uniform(0,TAU); q=math.sqrt(r.random()); p=tepe(hz+math.cos(a)*q*.20); p[0]+=math.sin(a)*q*.09; h=z.bv.ray_cast(Vector((p[0],3.4,p[2])),Vector((0,-1,0)),3.); p=np.array(h[0])-[0,.012,0]; z.kil(p,B(math.sin(a)*.8,.5,math.cos(a)*.8),r.uniform(.12,.20),.09,nrm(B(math.sin(a)*.5,.8,math.cos(a)*.5)),yn*r.uniform(1.1,1.9),0,3,2.2,yer=k%3)
    kuyruk(z,yn*1.4,r,.5,10); a,b,d,u=bas_ek(z)
    X=B(1,0,0);Y=B(0,1,0); ALT=srgb('#d8a94c'); D1=srgb('#5a2f22')*.8; yc=J2[bi('spine_2')][1]-.22; z.yc=yc; z0=zb+.20; z.z0=z0; KZ=srgb('#8e2f24'); KR=srgb('#d9c08a')
    def kilim(s,t,C,e):
        C=C.copy();e=e.copy(); q=(np.floor(s*18)%6); C[:]=B(.33,.33,.33); 
        for v,c in((0,KZ),(2,KR),(5,KZ*.6)): i=q==v; C[i]=c; e[i]=0
        i=(np.abs(((t*14)%1)-.5)+np.abs(((s*9)%1)-.5)<.28); C[i]=KR*.9; e[i]=0; i=(s<.07)|(s>.93)|(t<.05)|(t>.95); C[i]=ALT*.72; e[i]=0; return C,e
    ek=lambda a_,b_,n:[(B(0,yc,q),X,Y) for q in np.linspace(a_,b_,n)]
    z.kabuk(ek(z0-.26,z0+.24,13),np.linspace(-1.9,1.9,34),.022,11,B(.33,.33,.33),128,kilim)
    # hörgüç örtüsü
    z.kabuk([(B(0,yc+.15,q),X,Y) for q in np.linspace(hz-.30,hz+.10,9)],np.linspace(-1.35,1.35,19),.014,11,B(.33,.33,.33),128,kilim)
    # püsküller
    for s in(-1,1):
        for q in np.linspace(z0-.22,z0+.20,8): p,_=z.isin(B(0,yc,q),B(math.sin(1.93)*s,math.cos(1.93),0)); p=p+B(s*.022,0,0); z.boru([p,p+B(0,-.05,0),p+B(0,-.12,0)],[.006,.014,.018],11,KZ if int(q*50)%2 else KR,n=5)
    z.halka(B(0,yc,z0+.02),X,Y,.06,.010,10,D1,n=34); eyer(z,yc,z0,srgb('#6b2f22')*.9,ALT*.7,.72)
    n0,n1=J2[bi('spine_5')],J2[bi('spine_6')]; dn=nrm(n1-n0); un=nrm(np.cross(dn,X)); un=un if un[1]>0 else -un
    for q,w in((.15,.05),(.75,.04)):
        P=z.halka(n0+(n1-n0)*q,X,un,w,.010,11,KZ,n=24)
        for p in P[::2]: z.boru([p,p+B(0,-.06,0),p+B(0,-.12,0)],[.005,.012,.015],11,KR if q<.5 else KZ,n=4); z.disk(p+nrm(p-(n0+(n1-n0)*q))*.012,nrm(p-(n0+(n1-n0)*q)),.016,.008,9,ALT,k=7)
    ozengi(z,yc,z0+.02); baslik(z,a,b,d,u,D1,ALT); z.oturak=z.isin(B(0,yc,z0),Y)[0]+B(0,.05,0); return z
def bas_ek(z): J=z.M['J']; bi=z.M['bn'].index; a,b=J[bi('head')],J[bi('head_leaf')]; d=nrm(b-a); u=nrm(np.cross(d,B(1,0,0))); u=u if u[1]>0 else -u; return a,b,d,u
def eyer(z,y0,z0,C1,C2,s=1.):
    # eyer: yüzeye oturan deri kabuk, önü ve arkası kalkık
    X=B(1,0,0); Y=B(0,1,0); n=9; zz=np.linspace(-.26,.24,n)*s+z0; ek=[(B(0,y0,q),X,Y) for q in zz]; A=np.linspace(-1.15,1.15,13); i0=len(z.L); z.kabuk(ek,A,.045,10,C1); q=z.L[-1]; t=(q['P'][:,2]-z0)/.25/s; ust=np.clip(1-np.abs(q['P'][:,0])/.17,0,1)**.7; q['P'][:,1]+=ust*(.115*sm(.55,1.0,t)+.10*sm(-.5,-1.,t)); q['N']=vnor(q['P'],q['I'])
    for zq,h in((.235*s+z0,.13),(-.255*s+z0,.12)): a=np.linspace(-.8,.8,9); z.boru([z.isin(B(0,y0,zq),B(math.sin(x),math.cos(x),0))[0]+B(0,.05+h*math.cos(x*1.2)**2,0) for x in a],.018,10,C2)
def ozengi(z,y0,zq,m=9):
    for s in(-1,1):
        p,_=z.isin(B(0,y0,zq),B(s,.25,0)); q=B(s*.355,y0-.22,zq+.12); z.serit([p+B(s*.05,0,0),(p+q)/2+B(s*.05,0,0),q],[B(s,0,0)]*3,.03,.006,10,srgb('#3a271b')*.6); a=np.linspace(0,TAU,11); z.boru([q+B(0,-.07+math.cos(t)*.07,math.sin(t)*.06) for t in a],.008,9,srgb('#b9bec6'))
def dizgin(z,elm,C,ag): # gem ile el arası
    for s in(-1,1): z.L.append(('dizgin',ag+B(s*.055,0,0),s,C))
def kosum(z,tr):
    X=B(1,0,0); Y=B(0,1,0); D1=srgb('#3b2618')*.75; D2=srgb('#5a3a24')*.8; CEL=srgb('#79828e')*.92; ALT=srgb('#d8a94c'); a,b,d,u=bas_ek(z); yc=1.12
    ek=lambda z0,z1,n:[(B(0,yc,q),X,Y) for q in np.linspace(z0,z1,n)]
    def bezeme(s,t,C,e): # ordu renginde örtü, altın şerit
        k=(s<.10)|(s>.90)|(t<.075)|(t>.925); C=C.copy(); e=e.copy(); C[k]=ALT*.72; e[k]=0; i=(~k)&(np.abs(np.sin(s*22))*np.abs(np.sin(t*30))>.86); C[i]=C[i]*1.35; return C,e
    if tr==0:
        z.kabuk(ek(-.62,.34,17),np.linspace(-1.95,1.95,30),.020,11,B(.33,.33,.33),128,bezeme)
        # göğüs zırhı: üç sıra levha
        for i,(y1,y2) in enumerate(((1.50,1.28),(1.31,1.12),(1.15,.97))): z.kabuk([(B(0,q,.42),X,B(0,0,1)) for q in np.linspace(y1,y2,5)],np.linspace(-1.35,1.35,17),.030-.004*i,8,CEL*(1-.06*i),0,lambda s,t,C,e:(np.where((s>.8)[...,None],ALT,C),e))
        z.disk(z.isin(B(0,1.24,.42),B(0,0,1))[0]+B(0,0,.035),B(0,0,1),.065,.022,9,ALT)
        z.kabuk([(a+d*q,X,u) for q in np.linspace(.07,.50,9)],np.linspace(-.74,.74,9),.014,8,CEL,0,lambda s,t,C,e:(np.where(((np.abs(t-.5)<.06)|(s>.9)|(s<.08))[...,None],ALT,C),e)); p=z.isin(a+d*.16,u)[0]; z.boru([p,p+u*.10+d*.05],[.022,.002],9,ALT)
        J=z.M['J']; bi=z.M['bn'].index; n0,n1=J[bi('spine_4')],J[bi('head')]; dn=nrm(n1-n0); un=nrm(np.cross(dn,X)); un=un if un[1]>0 else -un
        for i in range(5): q=.22+.14*i; z.kabuk([(n0+(n1-n0)*(q+k),X,un) for k in(0,.09,.17)],np.linspace(.55,1.85,8),.020+.003*(i%2),8,CEL*(.95+.02*i),0,lambda s,t,C,e:(np.where((s>.75)[...,None],ALT,C),e)); z.kabuk([(n0+(n1-n0)*(q+k),X,un) for k in(0,.09,.17)],np.linspace(-1.85,-.55,8),.020+.003*(i%2),8,CEL*(.95+.02*i),0,lambda s,t,C,e:(np.where((s>.75)[...,None],ALT,C),e))
    else:
        z.kabuk(ek(-.58,.24,15),np.linspace(-1.75,1.75,26),.018,11,B(.33,.33,.33),128,bezeme); z.kabuk(ek(-.40,.16,11),np.linspace(-1.30,1.30,18),.036,5,srgb('#6e4a2c'))
        # arkada dürülü battaniye ve heybe
        z.boru([z.isin(B(0,yc,-.44),B(math.sin(q),math.cos(q),0))[0]+B(0,.075,0) for q in np.linspace(-1.0,1.0,9)],.075,11,srgb('#8b5a34'),n=8)
        for s in(-1,1): z.kabuk([(B(0,yc,q),X,Y) for q in np.linspace(-.56,-.34,4)],np.linspace(1.15,1.75,5)*s,.07,10,D2)
        z.halka(B(0,1.22,.34),X,nrm(B(0,.75,.62)),.05,.008,10,D1,n=30,a0=.3,a1=TAU-.3)
        for q in np.linspace(-.9,.9,5): p,dd=z.isin(B(0,1.20,.42),B(math.sin(q),-.05,math.cos(q))); z.disk(p+dd*.01,dd,.035,.012,9,ALT)
        z.halka(B(0,1.16,-.30),X,nrm(B(0,.55,-.8)),.035,.007,10,D1,n=26,a0=.4,a1=TAU-.4)
    z.halka(B(0,yc,.10),X,Y,.075,.010,10,D1,n=34); eyer(z,yc,-.10,D2,D1); ozengi(z,yc,-.02)
    baslik(z,a,b,d,u,D1,ALT)
def baslik(z,a,b,d,u,D1,ALT,q=(.40,.13,.02)):
    X=B(1,0,0); L=np.linalg.norm(b-a); P1=z.halka(a+d*L*.70,X,u,.026,.006,10,D1,n=20); P2=z.halka(a+d*L*.24+u*-.02,X,nrm(u+d*.35),.024,.006,10,D1,n=20)
    for s in(-1,1):
        p1=max(P1,key=lambda p:s*p[0]); p2=max(P2,key=lambda p:s*p[0]); n=6; H=[z.isin(a+d*L*(.70-.46*t),X*s)[0]+X*s*.006 for t in np.linspace(0,1,n)]; z.serit(H,[X*s]*n,.022,.006,10,D1); z.disk(H[0],X*s,.024,.008,9,ALT); z.disk(H[-1],X*s,.022,.008,9,ALT)
    z.dz=[max(P1,key=lambda p:s*p[0])+B(s*.01,-.03,0) for s in(-1,1)]
def yaz(z,tr):
    M=z.M; of=0; K={k:[] for k in('P','N','m','C','e','uv','W','I')}
    for q in z.L:
        for k in K: K[k].append(q[k]+of if k=='I' else q[k])
        of+=len(q['P'])
    K={k:np.concatenate(v) for k,v in K.items()}; kul=np.where(K['W'].sum(0)>0)[0]; W=K['W'][:,kul]; o=np.argsort(-W,1)[:,:3]; w=np.take_along_axis(W,o,1); w/=w.sum(1,keepdims=True)
    sp=[list(kul).index(M['bn'].index(k)) for k in('spine_2','spine_3')]; bs=list(kul).index(M['bn'].index('nose'))
    np.savez('/tmp/binek/%d.npz'%tr,P=K['P'],N=K['N'],m=K['m'],C=K['C'],e=K['e'],uv=K['uv'],I=K['I'],bi=o,bw=w,sirt=sp,bas=bs,gem=np.array(z.dz),nk=len(kul),oturak=z.oturak,**{'F_'+k:v[:,kul] for k,v in M['F'].items()}); print(tr,'tepe',of,'yüz',len(K['I']),'kemik',len(kul),K['P'].min(0).round(2),K['P'].max(0).round(2))
if __name__=='__main__':
    for a in sys.argv[1:]:
        t=int(a); z=deve() if t==1 else at(t)
        if t!=1: z.oturak=z.isin(B(0,1.12,-.08),B(0,1,0))[0]+B(0,.05,0)
        yaz(z,t)
