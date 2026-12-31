# harita yapılarının kaplama ve eşya dokuları: /tmp/hd/hy/*.png (renk), /tmp/hd/hyn/*.png (RG kabartma, B pürüz, A çukur gölgesi)
import numpy as np, json, os, sys; from PIL import Image
K='/home/claude/dis/phy/kap/'; PH='/home/claude/dis/phy/'
KAT=[('tas','castle_wall_slates'),('blok','japanese_stone_wall'),('kum','sandstone_blocks_05'),('kumb','white_sandstone_blocks_02'),('ardu','roof_slates_02'),('kire','clay_roof_tiles_02'),('pada','roof_tiles_14'),('saz',None),('kiris','dark_wooden_planks'),('tahta','weathered_brown_planks'),('eski','old_planks_02'),('kabuk','bark_brown_02'),('bez','hessian_230'),('siva','@modular_fort_01_plaster'),('parke','cobblestone_floor_08'),('tugla','red_bricks_04'),('camur','brown_mud_rocks_01'),('kaya','rock_boulder_dry'),('metal','rusty_metal_02'),('duz',None),('toprak','brown_mud_leaves_01'),('avlu','monastery_stone_floor'),('A0',None),('A1',None)]
IX={n:i for i,(n,_) in enumerate(KAT)}
# eşya: ad → (depo, model, atlas hücresi [katman, x, y, boy] /1024)
D='polyhaven-models-'
ESYA={'kapi':(D+'architecture','large_castle_door',[0,0,0,512]),'ocak':(D+'architecture','stone_fire_pit',[0,512,0,512]),'heykel':(D+'decor-and-art','gothic_statue',[0,0,512,512]),'at':(D+'decor-and-art','horse_statue_01',[0,512,512,256]),'aslan':(D+'decor-and-art','lion_head',[0,768,512,256]),'fici':(D+'containers-and-storage','wine_barrel_01',[0,512,768,256]),'ficilar':(D+'containers-and-storage','wooden_barrels_01',[0,768,768,256]),
 'kova':(D+'containers-and-storage','wooden_bucket_01',[1,0,0,256]),'sandik1':(D+'containers-and-storage','wooden_crate_01',[1,256,0,256]),'sandik2':(D+'containers-and-storage','wooden_crate_02',[1,512,0,256]),'sepet1':(D+'containers-and-storage','wicker_basket_01',[1,768,0,256]),'sepet2':(D+'containers-and-storage','wicker_basket_02',[1,0,256,256]),'hazine':(D+'containers-and-storage','treasure_chest',[1,256,256,256]),'fener':(D+'lighting','wooden_lantern_01',[1,512,256,256]),'kandil':(D+'lighting','brass_diya_lantern',[1,768,256,256]),
 'kazma':(D+'tools-and-equipment','picke_dirty_01',[1,0,512,256]),'kurek':(D+'tools-and-equipment','rusted_spade_01',[1,256,512,256]),'balta':(D+'tools-and-equipment','wooden_axe',[1,512,512,256]),'merdiven':(D+'tools-and-equipment','wooden_ladder',[1,768,512,256]),'balyoz':(D+'tools-and-equipment','sledgehammer_01',[1,0,768,256]),'kazan':(D+'food-and-kitchen','brass_pot_01',[1,256,768,256]),'testi':(D+'food-and-kitchen','jug_01',[1,512,768,256]),'vazo':(D+'decor-and-art','antique_ceramic_vase_01',[1,768,768,256])}
if __name__=='__main__':
    for d in('hy','hyn'): os.makedirs('/tmp/hd/'+d,exist_ok=True)
    o=lambda p,n:np.asarray(Image.open(p).convert('RGB').resize((n,n),Image.LANCZOS)).astype(float)/255
    def yaz(i,C,NM,ARM): Image.fromarray((np.clip(C,0,1)*255+.5).astype('u1')).save(f'/tmp/hd/hy/{i:02d}.png'); q=np.dstack([NM[...,0],NM[...,1],ARM[...,1],ARM[...,0]]); Image.fromarray((np.clip(q,0,1)*255+.5).astype('u1'),'RGBA').resize((512,512),Image.LANCZOS).save(f'/tmp/hd/hyn/{i:02d}.png')
    AT=[[np.full((1024,1024,3),.3),np.zeros((1024,1024,3))+[.5,.5,1],np.zeros((1024,1024,3))+[1,.8,0]] for _ in range(2)]
    for ad,(r,m,(k,x,y,b)) in ESYA.items():
        d=f'{PH}{r}/{m}/1k/textures/'; F=os.listdir(d); s=lambda q:next(d+f for f in sorted(F) if q in f); dif=next((d+f for f in sorted(F) if '_diff' in f or '_col' in f),None)
        AT[k][0][y:y+b,x:x+b]=o(dif,b); AT[k][1][y:y+b,x:x+b]=o(s('nor_gl'),b)
        a=next((d+f for f in F if '_arm' in f),None); AT[k][2][y:y+b,x:x+b]=o(a,b) if a else [1,.8,0]
    for i,(n,m) in enumerate(KAT):
        if n[0]=='A': yaz(i,*AT[int(n[1])]); continue
        if n=='saz':
            C=o('/tmp/hd/doku/05.png',1024); q=(C@np.array([.3,.59,.11]))[...,None]; C=(q+(C-q)*.62)*.82; L=C.mean(2); gx=np.roll(L,-1,1)-np.roll(L,1,1); gy=np.roll(L,-1,0)-np.roll(L,1,0); NM=np.dstack([.5-gx*2.2,.5+gy*2.2,L*0+1]); ARM=np.dstack([np.clip(.55+L,0,1),L*0+.95,L*0]); yaz(i,C,NM,ARM); continue
        if n=='duz':
            r=np.random.default_rng(3); from scipy import ndimage as nd; g=nd.gaussian_filter(r.standard_normal((1024,1024)),2,mode='wrap'); g/=g.std(); g2=nd.gaussian_filter(r.standard_normal((1024,1024)),24,mode='wrap'); g2/=g2.std(); L=.8+g*.02+g2*.035; yaz(i,np.dstack([L]*3),np.dstack([.5+g*.02,.5+np.roll(g,99)*.02,L*0+1]),np.dstack([L*0+1,.5+g2*.06,L*0])); continue
        q=PH+'polyhaven-models-architecture/modular_fort_01/1k/textures/'+m[1:]+'_{}_1k.jpg' if m[0]=='@' else K+m+'.{}.jpg'; C=o(q.format('diff'),1024)
        if n in('kabuk',): C=C*1.15
        if n=='metal': g=C.mean(2,keepdims=True); C=np.where(g>.5,g*.55,C*.8)
        yaz(i,C,o(q.format('nor_gl'),1024),o(q.format('arm'),1024))
    print('tamam')
