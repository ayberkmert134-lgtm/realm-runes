# aday model önizleme: python onizle.py dosya çıktı.png
import bpy,sys,math,mathutils as M
f,o=sys.argv[1:3]
if f.endswith('.blend'): bpy.ops.wm.open_mainfile(filepath=f,use_scripts=False)
else:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    {'fbx':lambda:bpy.ops.import_scene.fbx(filepath=f),'glb':lambda:bpy.ops.import_scene.gltf(filepath=f),'obj':lambda:bpy.ops.wm.obj_import(filepath=f)}[f.split('.')[-1].lower()]()
s=bpy.context.scene; dg=bpy.context.evaluated_depsgraph_get(); lo=M.Vector((1e9,)*3); hi=-lo; tri=0; ad=[]
gor=[]
for ob in list(s.objects):
    if ob.type=='MESH' and not ob.hide_render and len(ob.data.polygons)>20:
        e=ob.evaluated_get(dg); me=e.to_mesh(); t=sum(len(p.vertices)-2 for p in me.polygons)
        co=[ob.matrix_world@v.co for v in me.vertices][::max(1,len(me.vertices)//400)]; gor.append((ob,co,t)); 
import statistics
for ob,co,t in gor:
    sz=max((max(c[i] for c in co)-min(c[i] for c in co)) for i in range(3)); ad.append(f'{ob.name}:{t}:{sz:.1f}')
buy=[g for g in gor]
if len(gor)>1: # zemini at
    b=max(gor,key=lambda g:g[2]); buy=[g for g in gor if g[2]>b[2]*.02 and 'lane' not in g[0].name and 'round' not in g[0].name]
for ob,co,t in buy:
    tri+=t
    for c in co: lo=M.Vector(map(min,lo,c)); hi=M.Vector(map(max,hi,c))
print(o.split('/')[-1],'üçgen',tri,'|',' '.join(ad)[:200],'| hareket',[ (a.name,int(a.frame_range[1]-a.frame_range[0])) for a in bpy.data.actions][:12],'| resim',[ (i.name,tuple(i.size)) for i in bpy.data.images if i.size[0]>0][:6])
for ob in list(s.objects):
    if ob.type in('LIGHT','CAMERA') or ob.type=='MESH' and ob not in [b[0] for b in buy]: ob.hide_render=True
c=(lo+hi)/2; r=(hi-lo).length/2
cd=bpy.data.cameras.new('k'); k=bpy.data.objects.new('k',cd); s.collection.objects.link(k); d=M.Vector((.75,-1,.35)).normalized(); k.location=c+d*r*3.1; k.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler(); cd.lens=50; cd.clip_end=r*20; cd.clip_start=r*.01; s.camera=k
l=bpy.data.lights.new('g','SUN'); l.energy=3; lo2=bpy.data.objects.new('g',l); lo2.rotation_euler=(.7,.3,.5); s.collection.objects.link(lo2)
w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.75,.8,.9,1); w.node_tree.nodes['Background'].inputs[1].default_value=.8
s.render.engine='CYCLES'; s.cycles.samples=12; s.cycles.use_denoising=False; s.render.resolution_x=s.render.resolution_y=300; s.render.resolution_percentage=100; s.render.film_transparent=False; s.use_nodes=False if hasattr(s,'use_nodes') else None; s.render.use_compositing=False; s.render.use_sequencer=False; s.view_settings.view_transform='Standard'; s.render.image_settings.file_format='PNG'; s.render.filepath=o; bpy.ops.render.render(write_still=True)
