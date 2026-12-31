import bpy,sys
for f in sys.argv[1:]:
    bpy.ops.wm.open_mainfile(filepath=f,use_scripts=False); print('###',f.split('/')[-1])
    for o in bpy.data.objects:
        if o.type=='MESH' and len(o.data.polygons)>10: print('  M',o.name,len(o.data.polygons),'uv',[u.name for u in o.data.uv_layers],'mod',[(m.type,m.show_viewport) for m in o.modifiers],'ata',o.parent.name if o.parent else None,o.parent_type,o.parent_bone,'mat',[(m.name,[n.image.name for n in m.node_tree.nodes if n.type=='TEX_IMAGE' and n.image] if m and m.use_nodes and m.node_tree else None) for m in o.data.materials if m],'gizli',o.hide_render,'dim',[round(x,1) for x in o.dimensions],'grup',len(o.vertex_groups))
        if o.type=='ARMATURE': print('  A',o.name,len(o.data.bones),sum(b.use_deform for b in o.data.bones),[round(x,2) for x in o.scale])
    print('  R',[(i.name,i.size[0],bool(i.packed_file),i.filepath[-40:]) for i in bpy.data.images if i.size[0]>0 or i.packed_file])
    print('  H',[(a.name,[round(x) for x in a.frame_range]) for a in bpy.data.actions][:24])
