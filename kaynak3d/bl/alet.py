# Blender yardımcıları (Y yukarı, ön yüz +Z). Her parça: katman adı + örgü
import bpy, bmesh, math, numpy as np
from mathutils import Vector as V, Matrix as M, noise
PI=math.pi; TAU=2*PI
TS=dict(duz=3,ahsap=1.5,kalas=1.8,arduvaz=2.2,padavra=2.4,saz=2.4,yosun=2.4,tas=2.5,kumtasi=3.2,siva=3,turkuaz=.34,toprakis=.34,altin=3.6,demir=1.5,kumas=1.6,kabuk=1.5,yaprak=1.7,kaya=4,kahsap=2.4,kkiremit=2.2,kmoloz=2.2,ksiva=2.6,ktugla=2,kpervaz=1.6,cam=1)
def temiz(): bpy.ops.wm.read_factory_settings(use_empty=True)
class Parca:
    """üçgen torbası: (katman, köşe[n,3,3], normal, uv)"""
    def __init__(s): s.L=[]
    def ekle(s,bm,ly,ang=38,grain=None,cyl=None,sc=1.,bev=0,seg=1,bang=30,uvs=None,koru=False):
        if bev:
            E=[e for e in bm.edges if e.is_manifold and e.calc_face_angle(0)>math.radians(bang)]
            if E: bmesh.ops.bevel(bm,geom=E,offset=bev,segments=seg,profile=.6,affect='EDGES',clamp_overlap=True)
        bmesh.ops.triangulate(bm,faces=bm.faces[:]); bm.normal_update()
        P=[];N=[]; ca=math.cos(math.radians(ang))
        for f in bm.faces:
            for l in f.loops:
                n=V((0,0,0))
                for g in l.vert.link_faces:
                    if g.normal.dot(f.normal)>ca: n+=g.normal*g.calc_area()*max(.05,1)
                P.append(l.vert.co[:]); N.append((n.normalized() if n.length>1e-9 else f.normal)[:])
        P=np.array(P,float).reshape(-1,3,3); N=np.array(N,float).reshape(-1,3,3); bm.free()
        s.L.append([ly,P,N,uvla(P,ly,grain,cyl) if uvs is None else uvs(P)]); return s
    def kat(s,o,m=None):
        for ly,P,N,U in o.L:
            if m is not None:
                A=np.array(m); P=P@A[:3,:3].T+A[:3,3]; I=np.linalg.inv(A[:3,:3]).T; N=N@I.T; N/=np.linalg.norm(N,axis=2,keepdims=True)+1e-12
                if np.linalg.det(A[:3,:3])<0: P=P[:,::-1]; N=N[:,::-1]; U=U[:,::-1]
            s.L.append([ly,P,N,U])
        return s
    def n(s): return sum(len(p[1]) for p in s.L)
def uvla(P,ly,grain=None,cyl=None):
    S=TS.get(ly,1.5); fn=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]); fn/=np.linalg.norm(fn,axis=1,keepdims=True)+1e-12
    if cyl:
        cx,cz,R=cyl; A=np.arctan2(P[:,:,0]-cx,P[:,:,2]-cz); am=A[:,:1]; d=A-am; d=np.arctan2(np.sin(d),np.cos(d)); n=max(1,round(TAU*R/S)); U=np.stack([(am+d)/TAU*n,P[:,:,1]/S],2); up=np.abs(fn[:,1])>.9; U[up]=np.stack([P[up][:,:,0],P[up][:,:,2]],2)/S; return U
    if grain is not None:
        g=np.array(grain,float); b=g-fn*(fn@g)[:,None]; l=np.linalg.norm(b,axis=1); al=np.where(np.abs(fn[:,:1])>.7,np.array([[0,0,1.]]),np.array([[1.,0,0]])); b=np.where(l[:,None]>.25,b,al-fn*(al*fn).sum(1,keepdims=True)); b/=np.linalg.norm(b,axis=1,keepdims=True)+1e-9; t=np.cross(b,fn)
    else:
        up=np.abs(fn[:,1])>.9; t=np.stack([fn[:,2],0*fn[:,0],-fn[:,0]],1); t[up]=[1,0,0]; t/=np.linalg.norm(t,axis=1,keepdims=True)+1e-9; b=np.cross(fn,t); b[up]=[0,0,-1]
    o=np.random.default_rng(int(abs(P[0,0]@[13.1,71.7,37.3])*1000)%99991).random(2) if grain is not None else 0
    return np.stack([(P*t[:,None]).sum(2),(P*b[:,None]).sum(2)],2)/S+o
# ---- örgü kurucular ----
def kutu(x,y,z,w,h,d,tx=1.,tz=1.,alt=False):
    bm=bmesh.new(); a,b=w/2,d/2; vs=[bm.verts.new(p) for p in [(x-a,y,z-b),(x+a,y,z-b),(x+a,y,z+b),(x-a,y,z+b),(x-a*tx,y+h,z-b*tz),(x+a*tx,y+h,z-b*tz),(x+a*tx,y+h,z+b*tz),(x-a*tx,y+h,z+b*tz)]]
    for f in [(3,2,6,7),(1,0,4,5),(2,1,5,6),(0,3,7,4),(7,6,5,4),(0,1,2,3)]: bm.faces.new([vs[i] for i in f])
    return bm
def torna(prof,n=16,x=0,y=0,z=0,rib=None,rot=0.):
    """prof [(r,y)…] alttan üste; rib(açı,t)→yarıçap çarpanı"""
    bm=bmesh.new(); R=[]
    for q,(r,h) in enumerate(prof):
        if r<1e-5: R.append([bm.verts.new((x,y+h,z))]*n); continue
        L=[]
        for i in range(n):
            a=i/n*TAU+rot; k=rib(a,q/(len(prof)-1)) if rib else 1; L.append(bm.verts.new((x+math.sin(a)*r*k,y+h,z+math.cos(a)*r*k)))
        R.append(L)
    for q in range(len(prof)-1):
        for i in range(n):
            j=(i+1)%n; v=[R[q][i],R[q][j],R[q+1][j],R[q+1][i]]; u=[]
            for w in v:
                if w not in u: u.append(w)
            if len(u)>2:
                try: bm.faces.new(u)
                except ValueError: pass
    return bm
def boru(P,r,n=8,r2=None,kapak=True,sec=None,yuk=(0,1,0)):
    """yol boyunca boru; r sayı ya da liste; sec: kesit noktaları"""
    P=[V(p) for p in P]; m=len(P); Rr=r if isinstance(r,(list,tuple)) else [r+((r2 if r2 is not None else r)-r)*i/(m-1) for i in range(m)]; bm=bmesh.new(); H=[]; S=sec or [(math.cos(i/n*TAU),math.sin(i/n*TAU)) for i in range(n)]; n=len(S); up=V(yuk)
    for i,p in enumerate(P):
        t=(P[min(m-1,i+1)]-P[max(0,i-1)]).normalized(); a=t.cross(up)
        if a.length<1e-3: a=t.cross(V((1,0,0)))
        a.normalize(); b=a.cross(t)
        H.append([bm.verts.new(p+(a*s[0]+b*s[1])*Rr[i]) for s in S])
    for i in range(m-1):
        for j in range(n): k=(j+1)%n; bm.faces.new([H[i][j],H[i][k],H[i+1][k],H[i+1][j]])
    if kapak: bm.faces.new(H[0][::-1]); bm.faces.new(H[-1])
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]); return bm
def levha(dis,ic=(),d=.1,bev=0.,z=0.,res=1):
    """2B çizgiden (delikli) levha: z..z+d; bev kenar pahı"""
    c=bpy.data.curves.new('c','CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'; c.extrude=max(0,d/2-bev); c.bevel_depth=bev; c.bevel_resolution=0; c.offset=-bev
    for L in [dis,*ic]:
        s=c.splines.new('POLY'); s.points.add(len(L)-1); s.use_cyclic_u=True
        for p,q in zip(s.points,L): p.co=(q[0],q[1],0,1)
    o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o); dg=bpy.context.evaluated_depsgraph_get(); dg.update(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bm=bmesh.new(); bm.from_mesh(me); bpy.data.objects.remove(o); bpy.data.meshes.remove(me); bmesh.ops.remove_doubles(bm,verts=bm.verts[:],dist=1e-5); bmesh.ops.translate(bm,verts=bm.verts[:],vec=(0,0,z+d/2)); return bm
def kure(x,y,z,r,sy=1.,d=2,gur=0.,fr=2.,sd=0.):
    bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=d,radius=1)
    for v in bm.verts:
        k=1+(noise.fractal(v.co*fr+V((sd,sd*2,-sd)),1.,2.,3)*gur if gur else 0); v.co=V((x+v.co.x*r*k,y+v.co.y*r*k*sy,z+v.co.z*r*k))
    return bm
def oyna(bm,f):
    for v in bm.verts: v.co=V(f(v.co))
    return bm
def don(bm,rx=0,ry=0,rz=0,x=0,y=0,z=0,s=1): bm.transform(M.Translation((x,y,z))@M.Rotation(ry,4,'Y')@M.Rotation(rx,4,'X')@M.Rotation(rz,4,'Z')@M.Scale(s,4)); return bm
def yer(x=0,y=0,z=0,ry=0,s=1,rx=0,rz=0):
    S=s if isinstance(s,(list,tuple)) else (s,)*3; return M.Translation((x,y,z))@M.Rotation(ry,4,'Y')@M.Rotation(rx,4,'X')@M.Rotation(rz,4,'Z')@M.Diagonal((*S,1))
def kemer(w,h,pt=1.,n=10,nal=0.,x=0,y=0):
    """kemer dış çizgisi: genişlik w, tepe h; nal>0 at nalı"""
    r=w/2; H=h-r*pt; L=[(x-r*(1-nal),y),(x+r*(1-nal),y)]; a0=-nal*1.1
    for i in range(n+1):
        a=a0+(PI-2*a0)*i/n; c=math.cos(a); s=math.sin(a); L.append((x+c*r,y+H+(s*r*pt if pt==1 else r*pt*(s**.92))))
    return L
