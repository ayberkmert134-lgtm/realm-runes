# zemin dokuları: Poly Haven ve ambientCG (CC0) → out/zemin.webp + zemind.js
from pis import *
yes=np.array([.36,.42,.19]); L={}
c1,_=pis('leafy_grass',1.0,.9,.6,.55); c2,_=pis('Grass004',1.1,.8,.6,.8); c3,_=pis('forrest_ground_01',1.0,.9,.7,.45); e=lambda C,k=1.:np.clip(C*(yes/C.mean((0,1)))*k,0,1); m=sm(-.6,.6,nz(7,1)); L['cim']=keskin(np.clip(karis(karis(e(c2),e(c1),.35+.5*m),e(c3),sm(.2,1.1,nz(9,2))*.75),0,1),.5)
t1,_=pis('forrest_ground_03',1.3,.9,.6,.8); t2,_=pis('rocky_trail',1.2,1.,.6,.8); L['toprak']=keskin(ton(karis(ton(t1,(130,104,76)),ton(t2,(130,106,80)),sm(-.1,.9,nz(8,3))),(136,107,76)),.4)
d,_=pis('cobblestone_color',1.1,1.,.35,.8); L['doseme']=keskin(ton(d,(172,163,143),.7),.3)
a,_=pis('cobblestone_floor_04',1.2,1.,.4,.85); L['arnavut']=keskin(ton(a,(142,133,109),.7),.3)
k,_=pis('Ground097',1.15,.9,.4,.8); k2,_=pis('Ground080',1.3,.9,.5,.7); L['kum']=ton(karis(ton(k,(214,180,130)),ton(k2,(214,180,130)),sm(.1,1.,nz(6,4))*.7),(212,177,126))
u,_=pis('Rock051',1.3,1.,.5,.35); u2,_=pis('rock_boulder_dry',1.2,1.,.7,.3); L['uzakkaya']=keskin(ton(karis(ton(u,(150,148,140)),ton(u2,(150,148,140)),.35+.3*sm(-.3,.6,nz(6,5))),(150,148,142)),.4)
b,_=pis('Snow010A',1.5,1.,.5,.6); b2,_=pis('Snow008A',1.4,1.,.5,.6); L['kar']=ton(karis(ton(b,(214,222,232)),ton(b2,(214,222,232)),sm(-.2,.8,nz(6,6))*.6),(214,222,232))
o,_=pis('brown_mud_leaves_01',1.2,1.,.6,.75); L['orman']=keskin(ton(o,(92,84,52),.6),.4)
Q=['cim','toprak','doseme','arnavut','kum','uzakkaya','kar','orman']; lin=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
W=np.zeros((4*N,2*N,3))
for i,q in enumerate(Q): W[i//2*N:(i//2+1)*N,i%2*N:(i%2+1)*N]=np.clip(L[q],0,1)[::-1]
im=Image.fromarray((W*255+.5).astype('u1')); im.save('out/zemin.webp',quality=58,method=6); im.resize((900,1800),Image.LANCZOS).save('/tmp/zm.png'); open('zemind.js','w').write('/* zemin3.py üretir */\nexport const GM=%s;\n'%json.dumps([[round(float(v),4) for v in lin(np.clip(L[q],0,1)).mean((0,1))] for q in Q])); print(os.path.getsize('out/zemin.webp'))
