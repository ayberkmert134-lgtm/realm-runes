# Kenney "Factory Kit" okları (CC0) → dövme metal çerçeveli, emaye yüzlü sefer okları. çıktı: ok3.js
import bpy,bmesh,json,numpy as np
from mathutils import Vector
def yap(f,sx,sz,ker,cev,yon):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f'/home/claude/k3/kaynak_ok/{f}.glb'); o=[q for q in bpy.data.objects if q.type=='MESH'][0]; b=bmesh.new(); b.from_mesh(o.data); b.transform(o.matrix_world); bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-4)
    zt=max(v.co.z for v in b.verts); bmesh.ops.delete(b,geom=[q for q in b.faces if min(v.co.z for v in q.verts)<zt-1e-3],context='FACES'); bmesh.ops.dissolve_faces(b,faces=b.faces[:]); assert len(b.faces)==1
    b.faces.ensure_lookup_table(); P=[v.co.copy() for v in b.faces[0].verts]; b.free(); P=[yon(p) for p in P]; my=(max(p[1] for p in P)+min(p[1] for p in P))/2; P=[(p[0]*sx,(p[1]-my)*sz) for p in P]
    a=sum(P[i][0]*P[(i+1)%len(P)][1]-P[(i+1)%len(P)][0]*P[i][1] for i in range(len(P))); P=P if a>0 else P[::-1]
    b=bmesh.new(); ic=b.faces.layers.int.new('ic'); fc=b.faces.new([b.verts.new((x,y,0)) for x,y in P]); fc.normal_update(); r=bmesh.ops.extrude_face_region(b,geom=[fc]); ust=[q for q in r['geom'] if isinstance(q,bmesh.types.BMFace)][0]; bmesh.ops.translate(b,verts=ust.verts[:],vec=(0,0,ker)); b.normal_update(); ust.normal_update()
    if ust.normal.z<0: bmesh.ops.reverse_faces(b,faces=b.faces[:])
    alt=[q for q in b.faces if q.normal.z<-.9]; bmesh.ops.delete(b,geom=alt,context='FACES_ONLY')
    bmesh.ops.inset_region(b,faces=[ust],thickness=cev,depth=0,use_even_offset=True); bmesh.ops.inset_region(b,faces=[ust],thickness=cev*.3,depth=-ker*.28,use_even_offset=True); ust[ic]=2; r=bmesh.ops.inset_region(b,faces=[ust],thickness=cev*1.3,depth=ker*.34,use_even_offset=True); [q.__setitem__(ic,2) for q in r['faces']]; ust[ic]=2
    bmesh.ops.bevel(b,geom=[e for e in b.edges if e.is_valid and len(e.link_faces)==2 and e.link_faces[0].normal.angle(e.link_faces[1].normal,0)>.5 and not any(q[ic]==2 for q in e.link_faces)],offset=cev*.24,segments=1,affect='EDGES',profile=.6)
    bmesh.ops.triangulate(b,faces=b.faces[:]); b.normal_update(); p=[];n=[];m=[]
    for q in b.faces:
        for v in q.verts: p+=[round(v.co.x,3),round(v.co.z,3),round(-v.co.y,3)]; n+=[round(q.normal.x,2),round(q.normal.z,2),round(-q.normal.y,2)]; m.append(1 if q[ic]==2 else 0)
    A=np.array(p).reshape(-1,3); print(f,len(m)//3,A.min(0),A.max(0)); return dict(p=p,n=n,m=m)
# yapıcıdan çıkan ok +Z'ye (gidiş yönüne) bakar
C=yap('arrow-basic-rounded',2.5,2.6,.16,.075,lambda p:(p.y,p.x)); D=yap('arrow-rounded',2.2,2.6,.30,.062,lambda p:(p.y,p.x))
open('/home/claude/k3/ok3.js','w').write('/* sefer okları: Kenney Factory Kit (CC0) + Blender — bl/ok.py */\nexport const OK_YOL = '+json.dumps(C,separators=(',',':'))+', OK_HEDEF = '+json.dumps(D,separators=(',',':'))+';\n')
