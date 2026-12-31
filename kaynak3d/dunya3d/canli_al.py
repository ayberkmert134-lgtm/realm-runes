# iskeletli modelleri (OpenGameArt CC0) oyunun canlı biçimine çevirir: python canli_al.py [ad...] → out/v<ad>.bin, /tmp/hd/hayvan/*.png, /tmp/hd/hayvann/*.png
import bpy,sys,os,json,gzip,math,numpy as np
from mathutils import Matrix,Vector
from PIL import Image
import ctypes as ct,glob
_L=ct.CDLL(glob.glob('/home/claude/blender/v/lib/python3*/site-packages/meshoptimizer/*.so')[0]); _f=_L.meshopt_simplifyWithAttributes; _f.restype=ct.c_size_t; _v,_z=ct.c_void_p,ct.c_size_t; _f.argtypes=[_v,_v,_z,_v,_z,_z,_v,_z,_v,_z,_v,_z,ct.c_float,ct.c_uint,_v]
def sade(d,i,p,a,w,hed,hata): # 4: mutlak hata, 8: kopuk küçükleri at
    p,a,w=[np.ascontiguousarray(q,'f4') for q in(p,a,w)]; return _f(d.ctypes.data,i.ctypes.data,len(i),p.ctypes.data,len(p),12,a.ctypes.data,a.shape[1]*4,w.ctypes.data,len(w),None,hed,hata,4,None)
O='/home/claude/dis/oga/'; OUT='/home/claude/k3/out/'
# res: ağ adı → (renk, kabartma) ya da düz renk; klip: oyundaki ad → (hareket, adım, döngü, hız)
GY={'Hip':'Bone','Backbone.002':'spine_01','Head':'head',**{f'{a}_{y}{e}':b for y,o,ar in(('L',('Bone.009','Bone.011'),('Bone.013','Bone.015','Bone.017')),('R',('Bone.010','Bone.012'),('Bone.014','Bone.016','Bone.018'))) for a,e,b in(('Frontleg','',o[0]),('Frontleg','.001',o[1]),('Frontleg','.002',o[1]),('Backleg','',ar[1]),('Backleg','.001',ar[2]),('Backleg','.002',ar[2]))}}
T={
 'geyik':dict(f='a-24/old-deer-male/deer1.blend',kay=dict(f='a-7/3d-goat-animation-for-game/goat_0.blend',kok=('Hip','Bone'),kl={'yur':('goat_walk',2,1,1)},es=GY),boy=1.75,ag={'Body':('body','deer-body-normal.png'),'Head':('head','deer-head-normal.png'),'Horns':('deer-antlers.png','deer-antlers-normal.png'),'Eyes':(18,12,8)},kl={'dur':('Idle.000',5,1,1),'ye':('Eat.001',4,1,1),'bak':('LookAround.000',5,1,1),'kos':('Run',1,1,1),'ol':('Die.000',1,0,1)}),
 'doe':dict(f='a-23/deer-female/doe.blend',kay=dict(f='a-7/3d-goat-animation-for-game/goat_0.blend',kok=('Hip','Bone'),kl={'yur':('goat_walk',2,1,1)},es=GY),boy=1.35,ag={'Body':('doe-body',None),'Head':('doe-head',None),'Eyes':(18,12,8)},kl={'dur':('Idle.000',5,1,1),'ye':('Eat.001',4,1,1),'bak':('LookAround.000',5,1,1),'kos':('Run',1,1,1),'ol':('Die.000',1,0,1)}),
 'kurt':dict(f='a-21/3d-wolf/3dwolf_blend/dog2.blend',boy=1.05,ag={'dog2':('Texture1','Normal1')},kay=dict(f='a-7/3d-wolf-animation-for-game/wolf_1.blend',kok=('b_Hip','Bone'),es={'b_Hip':'Bone','b_Spine01':'Bone','b_Neck':'neck_01','b_Head':'head','b_Jaw':'mouth','b_Tail01':'Bone.002','b_Tail02':'Bone.003','b_Tail03':'Bone.004','b_Tail04':'Bone.005',**{f'b_{y}{a}':b for y,L in(('Left',('Bone.008','Bone.010','Bone.012','Bone.014','Bone.016','Bone.018','Bone.020')),('Right',('Bone.009','Bone.011','Bone.013','Bone.015','Bone.017','Bone.019','Bone.021'))) for a,b in(('Shoulder',L[0]),('UpperArm',L[1]),('ForeArm',L[2]),('Hand01',L[3]),('Hand02',L[3]),('Leg01',L[4]),('Leg02',L[5]),('Foot01',L[5]),('Foot02',L[6]))}}),kl={'dur':('wolf_idle',2,1,.7),'yur':('wolf_walk',2,1,1),'kos':('wolf_run',1,1,1.2),'sal':('wolf_attack01',1,0,1),'ulu':('wolf_cry',2,0,.7),'ol':('wolf_die',4,0,1.4)}),
 'domuz':dict(ters=1,f='a-23/boar/boar_0.blend',boy=.95,ag={'boar_mesh.000':('boar',None)},uv='UVMap',kl={'dur':('default',1,1,1),'yur':('walk',2,1,1),'sal':('attack',1,0,1)}),
 'keci':dict(f='a-7/3d-goat-animation-for-game/goat_0.blend',boy=1.0,ag={'goat':('goat.png',None)},kl={'dur':('goat_idle',2,1,.6),'ye':('goat_eat',2,1,.6),'yur':('goat_walk',2,1,1),'kos':('goat_run',1,1,1),'sal':('goat_attack',1,0,1)}),
 'kuzgun':dict(ters=1,f='a-24/raven-0/raven_0.blend',boy=.9,ag={'raven_mesh':('raven',None)},kl={'dur':('stand',1,1,1),'uc':('fly',1,1,1)}),
 'goblin':dict(f='a-24/goblin-1/goblin-FINAL.blend',boy=1.5,ag={'*':('gobli-tex','goblin-norm')},kl={'dur':('Idle.000',4,1,1),'yur':('Walk',2,1,1.2),'kos':('Run',2,1,1.2),'sal':('Attack.000',1,0,1.1),'ol':('Die',3,0,1.3)}),
 'orman':dict(f='a-24/forest-monster/forest-monster_0/forest-monster-final.blend',boy=5,ag={'Monster':('monster-skin','forest-monster-norm.png'),'Tree':('tree','tree-norm.png')},kl={'dur':('Idle',6,1,1),'yur':('Walk',2,1,1),'sal':('Attack',1,0,1),'ol':('Dying',2,0,1)}),
 'kurtadam':dict(f='a-24/warwolf/WarWolf.blend',boy=2.35,ag={'Wolf Man':None},mt={'Wolf':('WereWolf_Diff.png','WereWolf.png'),'Wolf_Legs':('WereWolf_Legs_Diff.psd','untitled.002'),'Material.003':('afadfdf.png','untitled.003'),'Material.005':(40,37,34),'Material.004':(40,37,34),'Material':(255,190,60),'Material.002':(20,8,4)},par=1.75,kay=dict(f='a-24/goblin-1/goblin-FINAL.blend',kok=('hips','spine1'),kl={'dur':('Idle.000',4,1,1),'yur':('Walk',2,1,1)},es={'hips':'spine1','spine':'spine2','ribs':'spine4','neck':'neck','head':'head',**{a+'.'+y:b+'_'+y for y in 'LR' for a,b in(('shoulder','shoulder'),('upper_arm','upperarm'),('forearm','forearm'),('hand','hand'),('thigh','upperleg'),('Upper Shin','lowerleg'),('Lower Shin','lowerleg'),('foot_Heel','foot'))},'Foot.L':'toe_L','toe.R':'toe_R'},hiza=[a+y for y in('.L','.R') for a in('upper_arm','forearm','hand','thigh')]),kl={'kos':('Run',1,1,.8),'sal':('Swipe-Right',1,0,.35),'ulu':('Roar',1,0,.4),'ol':('Die-1',1,0,.35)}),
 'sican':dict(f='a-24/evil-giant-rat/rat_2.blend',boy=.8,ag={'Head':('rat-head','rat-head-Normalmap.png'),'Body':('rat-body','rat-body-Normalmap.png'),'Teeth':(200,185,150),'Eyes':(150,20,10)},kl={'dur':('Idle.001',4,1,1),'kos':('Run',1,1,.8),'sal':('Attack.000',1,0,1),'ol':('Die',2,0,1)}),
 'tavuk':dict(f='a-23/chicken-animated/chicken_0/chickenV2.blend',boy=.42,ag={'Chicken':('UV-Texture.png','Chicken-tex'),'Eyes':(15,10,8)},kl={'dur':('Idle1',4,1,1),'ye':('Eating',3,1,1),'yur':('Walk',1,1,1),'ol':('Dying',2,0,1)}),
 'tavsan':dict(f='a-24/rabbit-0/rabbit.blend',boy=.42,ag={'Rabbit':('rabbot-skinn','rabbit-NORM')},kl={'dur':('Sitting.000',18,1,1),'kos':('Running',1,1,1)}),
 'koylu':dict(f='a-24/mudeater-animated/mudeater.blend',boy=1.75,ag={'Body':('caucasian-male-young.png.001','Normal'),'Cloth1':('shirt','shirt-normal.png'),'Cloth2':('Bags','Bags-normal.png'),'Hair':('hair-color.png.001',None),'Eyes':('caucasian-male-young.png.001','Normal')},alf='hair.png.001',kl={'dur':('Idle.Submissive.000',5,1,1),'yur':('Walk.Male.L',2,1,1),'sal':('Fight.UnarmedR.Attack.000',1,0,1)})}
SIRA=list(T)
def img(n,N,alf=0):
    i=bpy.data.images.get(n) or next((x for x in bpy.data.images if n in x.name or n in x.filepath),None); assert i,('resim yok',n,[x.name for x in bpy.data.images]); i.pixels[0]; w,h=i.size; a=np.array(i.pixels[:],'f4').reshape(h,w,i.channels)[::-1]; a=(a[...,3:4] if alf else a[...,:3]) if i.channels>=3 else np.repeat(a[...,:1],3,-1); a=np.repeat(a,3,-1) if a.shape[-1]==1 else a; return np.asarray(Image.fromarray((np.clip(a,0,1)*255).astype('u1')).resize((N,N),Image.LANCZOS)).astype('f4')/255
def kaynak(k,kl):
    # başka iskeletten hareket: kemiklerin dünyadaki dönüş farkı + gövde kayması
    bpy.ops.wm.open_mainfile(filepath=O+k['f'],use_scripts=False); s=bpy.context.scene; arm=next(o for o in bpy.data.objects if o.type=='ARMATURE'); fps=s.render.fps/s.render.fps_base; ad0=arm.animation_data or arm.animation_data_create(); mw=arm.matrix_world; R={}
    for t in ad0.nla_tracks: t.is_solo=False; t.mute=True
    ad0.use_nla=False
    rs={b.name:(mw@b.matrix_local).to_quaternion().inverted() for b in arm.data.bones}; k['yon']={b.name:(mw@b.tail_local-mw@b.head_local).normalized() for b in arm.data.bones}; kb=k['kok'][1]; p0=mw@arm.data.bones[kb].head_local; boy=max((mw@b.head_local).z for b in arm.data.bones); kul=set(k['es'].values())
    for ad,(h,ad_,dn,hz) in kl.items():
        A=bpy.data.actions[h]
        for b in arm.pose.bones: b.matrix_basis=Matrix()
        ad0.action=A
        if hasattr(ad0,'action_slot') and A.slots: ad0.action_slot=A.slots[0]
        f0,f1=int(A.frame_range[0]),int(A.frame_range[1]); fr=list(range(f0,f1+1,ad_)); fr=fr+[f1] if fr[-1]!=f1 else fr; K=[]
        for f in fr:
            s.frame_set(f); bpy.context.view_layer.update(); ae=arm.evaluated_get(bpy.context.evaluated_depsgraph_get()); K.append(({n:(mw@ae.pose.bones[n].matrix).to_quaternion()@rs[n] for n in kul},(mw@ae.pose.bones[kb].matrix).translation-p0))
        R[ad]=(K,max(1,f1-f0)/fps/hz,dn)
    return R,boy
def aktar(arm,KA,k,boy):
    mw=arm.matrix_world; B=arm.data.bones; h0={b.name:mw@b.head_local for b in B}; ob=max(v.z for v in h0.values())/boy; out=[]; HZ={b.name:(mw@b.tail_local-mw@b.head_local).normalized().rotation_difference(k['yon'][k['es'][b.name]]) for b in B if b.name in k.get('hiza',())}
    for dq,tr in KA:
        M={}; q=[]
        for b in B:
            pa=M.get(b.parent.name) if b.parent else None; sn=k['es'].get(b.name); rq=dq[sn] if sn else (pa[0] if pa else Matrix().to_quaternion()); hp=h0[b.name]; rq=rq@HZ[b.name] if b.name in HZ else rq
            pp=(pa[1]+pa[0]@hp) if pa else hp.copy()
            if b.name==k['kok'][0]: pp=hp+tr*ob
            M[b.name]=(rq,pp-rq@hp); q.append(Matrix.Translation(M[b.name][1])@rq.to_matrix().to_4x4())
        out.append(q)
    return out
def yap(ad,liste=False):
    c=T[ad]; KY=kaynak(c['kay'],c['kay'].get('kl') or c['kl']) if 'kay' in c else None; p=O+c['f']; bpy.ops.wm.open_mainfile(filepath=p,use_scripts=False); s=bpy.context.scene; arm=next(o for o in bpy.data.objects if o.type=='ARMATURE'); fps=s.render.fps/s.render.fps_base
    for o in bpy.data.objects: o.hide_viewport=False; o.hide_set(False) if o.name in bpy.context.view_layer.objects else None
    if '*' in c['ag']: MS=[o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)>10 and any(m.type=='ARMATURE' for m in o.modifiers)]; ag={o.name:c['ag']['*'] for o in MS}
    else: ag=c['ag']; MS=[bpy.data.objects[n] for n in ag]
    mt=c.get('mt'); kr=[]
    for v in (mt or ag).values():
        if v not in kr: kr.append(v)
    kr.sort(key=lambda k:isinstance(k[0],int))
    dk=[k for k in kr if not isinstance(k[0],int)]; g=1 if len(dk)==1 and len(kr)==1 else 2; N=1024//g; atl=np.zeros((1024,1024,3),'f4'); alp=np.ones((1024,1024),'f4'); mas=np.zeros((1024,1024),bool); nrm=np.zeros((512,512,3),'f4')+np.array([.5,.5,.85]); yer={}
    for i,k in enumerate(kr):
        i0=i-len(dk); y,x=(i//g)*N,(i%g)*N; N=1024//g
        if i0>=0 and len(kr)>4: N=1024//g//2; y=(len(dk)//g)*N*2+(i0//2)*N; x=(len(dk)%g)*N*2+(i0%2)*N
        yer[k]=(x/1024,y/1024,N/1024)
        if isinstance(k[0],int): atl[y:y+N,x:x+N]=np.array(k)/255; nrm[y//2:(y+N)//2,x//2:(x+N)//2,2]=.25
        else:
            atl[y:y+N,x:x+N]=img(k[0],N)
            if k[0]=='hair-color.png.001': alp[y:y+N,x:x+N]=img(c['alf'],N,1)[...,0]
            if k[0]=='tree': alp[y:y+N,x:x+N]=img(k[0],N,1)[...,0]
            if k[1]: q=img(k[1],N//2); nrm[y//2:(y+N)//2,x//2:(x+N)//2]=np.dstack([q[...,0],q[...,1],np.full(q.shape[:2],.8)])
    bn=[b.name for b in arm.data.bones]; Q=Matrix(((1,0,0,0),(0,0,1,0),(0,-1,0,0),(0,0,0,1))); Q=(Matrix.Rotation(math.pi,4,'Y')@Q if c.get('ters') else Q); arm.data.pose_position='REST'; bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get()
    P=[];Nn=[];U=[];I=[];BI=[];BW=[]; b0=0
    for o in MS:
        for m in o.modifiers:
            if m.type in('EDGE_SPLIT',): m.show_viewport=False
        e=o.evaluated_get(dg); me=e.to_mesh(); me.calc_loop_triangles(); uv=me.uv_layers.get(c.get('uv','')) or me.uv_layers[0]; mw=Q@o.matrix_world; nm=(Q.to_3x3()@o.matrix_world.to_3x3()).inverted().transposed(); gn={v.index:v.name for v in o.vertex_groups}; ax,ay,az=yer[ag[o.name]] if not mt else (0,0,1); dz={}
        nc=[tuple(x.vector) for x in me.corner_normals]
        for t in me.loop_triangles:
            if mt: ax,ay,az=yer[mt[o.data.materials[t.material_index].name]]
            for l in t.loops:
                v=me.loops[l].vertex_index; u=uv.data[l].uv; ky=(v,ax,ay,round(u.x,4),round(u.y,4),tuple(round(q,1) for q in nc[l]))
                if ky not in dz:
                    dz[ky]=b0+len(dz); P.append(mw@me.vertices[v].co); Nn.append((nm@Vector(nc[l])).normalized()); U.append((ax+(u.x%1.0001)*az,ay+(1-(u.y%1.0001))*az)); w=sorted([(q.weight,bn.index(gn[q.group])) for q in me.vertices[v].groups if gn.get(q.group) in bn and q.weight>.001],reverse=True)[:3]
                    if not w: w=[(1,bn.index(o.parent_bone) if o.parent_bone in bn else 0)]
                    tw=sum(x[0] for x in w); w=[(x/tw,b) for x,b in w]+[(0,0)]*(3-len(w)); BI.append([b for _,b in w]); BW.append([x for x,_ in w])
                I.append(dz[ky])
        b0+=len(dz); e.to_mesh_clear()
    P=np.array(P);Nn=np.array(Nn);U=np.array(U);BI=np.array(BI);BW=np.array(BW); arm.data.pose_position='POSE'; lo,hi=P.min(0),P.max(0); S=c['boy']/(hi[1]-lo[1])
    F=[];kl={}; ad0=arm.animation_data or arm.animation_data_create()
    for t in ad0.nla_tracks: t.is_solo=False; t.mute=True
    ad0.use_nla=False
    R0=[(arm.matrix_world@b.matrix_local).inverted() for b in arm.data.bones]; olc=Matrix.Diagonal((S,S,S,1)); eks=1
    if KY:
        for k,(KA,su,dn) in KY[0].items():
            kl[k]=[len(F),len(KA)-1,round(su,3),dn]
            for q in aktar(arm,KA,c['kay'],KY[1]): F.append([(olc@Q@m@Q.inverted()@olc.inverted())[i][:] for m in q for i in range(3)])
    for k,(h,ad_,dn,hz) in ({} if KY and 'kl' not in c['kay'] else c['kl']).items():
        A=bpy.data.actions.get(h)
        if not A: print('  hareket yok',h); continue
        for b in arm.pose.bones: b.matrix_basis=Matrix()
        ad0.action=A
        if hasattr(ad0,'action_slot') and A.slots: ad0.action_slot=A.slots[0]
        f0,f1=int(A.frame_range[0]),int(A.frame_range[1]); fr=list(range(f0,f1+1,ad_)); fr=fr+[f1] if fr[-1]!=f1 else fr
        if len(fr)<2: fr=[f0,f0]
        kl[k]=[len(F),len(fr)-1,round(max(1,f1-f0)/fps/hz,3),dn]
        for f in fr:
            s.frame_set(f); bpy.context.view_layer.update(); ae=arm.evaluated_get(bpy.context.evaluated_depsgraph_get()); q=[]
            for i,b in enumerate(ae.pose.bones):
                M=olc@Q@(arm.matrix_world@b.matrix@R0[i])@Q.inverted()@olc.inverted(); q+=[M[0][:],M[1][:],M[2][:]]
            F.append(q)
    import scipy.ndimage as nd; from PIL import ImageDraw
    MM=Image.new('L',(1024,1024)); dr=ImageDraw.Draw(MM); UU=np.asarray(U)*1024
    for t in np.asarray(I).reshape(-1,3): dr.polygon([tuple(UU[j]) for j in t],fill=255,outline=255)
    mas=np.asarray(MM)>0; ei=nd.distance_transform_edt(~mas,return_distances=False,return_indices=True); atl=atl[ei[0],ei[1]]; m2=mas[::2,::2]; ei=nd.distance_transform_edt(~m2,return_distances=False,return_indices=True); nrm=nrm[ei[0],ei[1]]
    a=np.array(F,'f4'); Pk=P*S; f0=kl['dur'][0]; Ms=a[f0].reshape(len(bn),3,4); VH=np.c_[Pk,np.ones(len(Pk))]; W=np.zeros((len(Pk),len(bn))); np.add.at(W,(np.arange(len(Pk))[:,None].repeat(3,1),BI),BW); PZ=np.einsum('vb,bij,vj->vi',W,Ms,VH); al=PZ[:,1].min(); ob=(PZ.max(0)+PZ.min(0))/2
    a=a.reshape(len(F),len(bn),3,4)
    if not c.get('yer'): a[:,:,1,3]-=al; a[:,:,0,3]-=ob[0]; a[:,:,2,3]-=ob[2]
    if 'yur' in kl and 'kos' not in kl: k=kl['yur']; kl['kos']=[k[0],k[1],round(k[2]*.55,3),1]
    if 'ol' not in kl and 'yur' in kl:
        # yana devrilme: gövde ekseninde döner, yere oturur
        ta=np.concatenate([a[f0],np.tile([[[0,0,0,1.]]],(len(bn),1,1))],1); kn=PZ.copy(); kn[:,1]-=al; kn[:,0]-=ob[0]; kn[:,2]-=ob[2]; ek=[]
        for q in range(13):
            u=q/12; an=1.53*(u*u*(3-2*u)) if q<12 else 1.53; an=min(1.53,1.53*u**1.6*1.05); co,si=math.cos(an),math.sin(an); D=np.array([[co,-si,0,0],[si,co,0,0],[0,0,1,0],[0,0,0,1.]]); y=(kn[:,0]*si+kn[:,1]*co).min(); D[1,3]=-y; ek.append((D@ta)[:,:3])
        kl['ol']=[len(a),12,.55,0]; a=np.concatenate([a,np.array(ek,'f4')]); F=list(range(len(a)))
    lo,hi=Pk.min(0),Pk.max(0); SS=(hi-lo).max(); n=len(Pk); q=np.round((Pk-lo)/SS*65535).clip(0,65535).astype('<u2'); I=np.array(I).astype('u4'); lod=[[0,len(I)]]; IA=[I]; at=np.hstack([Nn*.5,U*2,BW[:,:1]*.2]).astype('f4')
    for pay in (.42,.16):
        d=np.zeros(len(I),'u4'); k=int(sade(d,I,Pk/SS,at,np.array([.3,.3,.3,.6,.6,.2]),int(len(I)*pay)//3*3,.05 if pay>.3 else .2)); lod.append([sum(map(len,IA)),k]); IA.append(d[:k].copy())
    t0=len(I)//3; I=np.concatenate(IA); H={'n':n,'t':t0,'lod':lod,'lo':lo.round(5).tolist(),'s':round(float(SS),5),'nb':len(bn),'fr':len(F),'clip':kl,'i32':0,'uv':1,'l':SIRA.index(ad),'h':round(float(PZ[:,1].max()-al),3)}; blob=b''; off={}; u8=lambda x:np.round(np.clip(x,0,1)*255).astype('u1')
    # tepe sıkışıklığı: önbellek dostu sıra gerekmez; kapalılık = yükseklik ve aşağı bakış
    ao=np.clip(.62+.38*np.clip(Nn[:,1]*.6+.6,0,1),0,1); bw=np.round(BW*255); bw[:,0]+=255-bw.sum(1); L={'p':np.hstack([q,np.zeros((n,1),'<u2')]),'nm':np.hstack([np.round(Nn*127).clip(-127,127).astype('i1'),np.zeros((n,1),'i1')]),'c':np.hstack([np.full((n,3),255,'u1'),u8(ao)[:,None]]),'bi':np.hstack([BI,np.zeros((n,1))]).astype('u1'),'bw':np.hstack([bw,np.zeros((n,1))]).astype('u1'),'uv':np.round(np.clip(U,0,1)*65535).astype('<u2'),'ix':I.astype('<u2'),'an':a.reshape(-1).astype('<f2')}
    for k,x in L.items(): blob+=b'\0'*((-len(blob))%4); off[k]=[len(blob),int(x.size)]; blob+=x.tobytes()
    H['off']=off; h=json.dumps(H,separators=(',',':')).encode(); h+=b' '*((-(len(h)+8))%4); open(OUT+'v'+ad+'.bin','wb').write(gzip.compress(b'RRC1'+np.uint32(len(h)).tobytes()+h+blob,9))
    i=SIRA.index(ad)
    if 'par' in c: atl=atl*c['par']
    if ad in('geyik','doe'): g=atl@np.array([.4,.45,.15]); atl=atl*.5+g[...,None]*np.array([.62,.5,.36])
    if ad=='kurt': g=atl@np.array([.4,.45,.15]); atl=atl*.28+g[...,None]*np.array([.75,.72,.70])
    Image.fromarray((np.clip(np.dstack([atl,alp]),0,1)*255).astype('u1')).save(f'/tmp/hd/hayvan/{i:02d}.png'); Image.fromarray((np.clip(nrm,0,1)*255).astype('u1')).save(f'/tmp/hd/hayvann/{i:02d}.png'); print(ad,'tepe',n,'üçgen',[k//3 for _,k in lod],'kemik',len(bn),'kare',len(F),'klip',list(kl),'bayt',os.path.getsize(OUT+'v'+ad+'.bin'),flush=True)
if __name__=='__main__':
    for d in('hayvan','hayvann'): os.makedirs('/tmp/hd/'+d,exist_ok=True)
    for a in sys.argv[1:] or SIRA:
        try: yap(a)
        except Exception as e: import traceback; print('HATA',a,e); traceback.print_exc()
