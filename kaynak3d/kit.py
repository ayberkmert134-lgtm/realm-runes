# Quaternius Medieval Village MegaKit (CC0) → küçük ikili paket: yalnız kullandığımız parçalar, içe bakan yüzler atılmış
import sys,json,struct,gzip,numpy as np; sys.path.insert(0,'/home/claude/dis'); import kitoku as K
LY=dict(WoodTrim='kahsap',WoodTrim_Wear='kahsap',RoundTiles='kkiremit',UnevenBrick='kmoloz',Plaster='ksiva',Brick='ktugla',RockTrim='kpervaz',WindowGlass='cam',RedBrick='ktugla')
W=['Wall_%s_%s'%(a,b) for a in('UnevenBrick','Plaster') for b in('Straight','Window_Wide_Flat','Window_Wide_Round','Door_Flat','Door_Round')]+['Wall_Plaster_WoodGrid','Wall_Plaster_Straight_L','Wall_Plaster_Straight_R']
N=W+['Corner_ExteriorWide_Wood','Window_Wide_Flat1','Window_Wide_Round1','WindowShutters_Wide_Flat_Open','Door_1_Flat','DoorFrame_Flat_WoodDark','Door_1_Round','DoorFrame_Round_WoodDark','Prop_Chimney2','Balcony_Cross_Straight','Balcony_Cross_Corner','Roof_Tower_RoundTiles','Roof_Front_Brick4','Roof_Front_Brick6','Roof_Front_Brick8','Roof_2x4_RoundTile','Roof_Dormer_RoundTile','Stairs_Exterior_Straight','Prop_Crate','Prop_Support','Prop_WoodenFence_Extension1','Roof_Log','Overhang_Plaster_Short']+['Roof_RoundTiles_%dx%d'%q for q in((4,4),(4,6),(4,8),(6,6),(6,8),(6,10),(8,8),(8,10),(8,12))]
H={};B=b''; tot=0
for n in N:
    o={}
    for m,v,nn,uv,f,c in K.oku(n):
        m=m.replace('MI_','')
        if m not in LY: continue
        a=v[f]; g=np.cross(a[:,1]-a[:,0],a[:,2]-a[:,0]); L=np.linalg.norm(g,axis=1); g=g/(L[:,None]+1e-12); ce=a.mean(1); k=L>1e-7
        if n.startswith(('Wall_','Window','Corner','Roof_Front','Door')): k&=~(g[:,2]<-.35); k&=~((ce[:,2]<-.2)&(g[:,2]<.4))
        if n.startswith('Roof_') and 'Front' not in n: k&=~(g[:,1]<-.2)
        f=f[k]
        if len(f): o.setdefault(LY[m],[]).append((v[f].reshape(-1,3),nn[f].reshape(-1,3),(uv*[1,-1]+[0,1])[f].reshape(-1,2)))
    P=[]
    for ly,q in o.items():
        v,nn,uv=(np.concatenate([x[i] for x in q]) for i in range(3)); s=np.abs(v).max(); us=max(1e-6,np.abs(uv).max()); 
        P.append([ly,len(v),round(float(s),5),round(float(us),5),len(B)]); B+=np.round(v/s*32767).astype('<i2').tobytes()+np.round(uv/us*32767).astype('<i2').tobytes()+np.round(np.clip(nn,-1,1)*127).astype('i1').tobytes()
        while len(B)%4: B+=b'\0'
    H[n]=P; t=sum(p[1] for p in P)//3; tot+=t; print(n,t,end=' | ')
h=json.dumps(H,separators=(',',':')).encode(); h+=b' '*((-len(h))%4); open('out/kit.bin','wb').write(gzip.compress(struct.pack('<I',len(h))+h+B,9,mtime=0)); import os; print('\n',tot,os.path.getsize('out/kit.bin')//1024,'KB')
