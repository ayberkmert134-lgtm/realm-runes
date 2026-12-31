# oyun sesleri: CC0 kayıtlar (rubberduck, Kenney, plinkfx) + üretilen boru, rüzgâr, nal, patlama. Tek dosya + dizin
import numpy as np,subprocess,glob,json,os
from scipy.signal import butter,sosfilt,fftconvolve,resample
R=44100; A='/home/claude/dis/ses/'; Z='/home/claude/dis/kz/'; q=np.random.default_rng(3)
def oku(f): 
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,'f4').astype(float); assert len(a)>50,f; return a/np.abs(a).max()
a=lambda n:oku(A+n+'.ogg'); kz=lambda p,n:oku(f'{Z}{p}/Audio/{n}.ogg')
def hiz(x,k): return np.interp(np.arange(0,len(x)-1,k),np.arange(len(x)),x)
def bant(x,lo=None,hi=None,o=2):
    if lo: x=sosfilt(butter(o,lo,'hp',fs=R,output='sos'),x)
    if hi: x=sosfilt(butter(o,hi,'lp',fs=R,output='sos'),x)
    return x
def kat(*L): # (dalga, başlangıç sn, şiddet)
    n=max(int(t*R)+len(x) for x,t,g in L); o=np.zeros(n)
    for x,t,g in L: i=int(t*R); o[i:i+len(x)]+=x*g
    return o
def yanki(x,s=1.1,w=.28): n=int(s*R); ir=q.standard_normal(n)*np.exp(-np.arange(n)/R*5.2/s); ir=bant(ir,150,4200); ir/=np.sqrt((ir**2).sum()); y=fftconvolve(x,ir); y[:len(x)]=y[:len(x)]*w+x; y[len(x):]*=w; return y
def zarf(n,at,de): t=np.arange(n)/R; return np.minimum(1,t/at)*np.exp(-np.maximum(0,t-at)/de)
def gum(f0=78,f1=30,s=.9,g=.5): n=int(s*R); t=np.arange(n)/R; f=f1+(f0-f1)*np.exp(-t*9); return np.sin(2*np.pi*np.cumsum(f)/R)*zarf(n,.004,s*.28)+g*bant(q.standard_normal(n),None,900)*zarf(n,.002,.07)
def nefes(s,lo,hi,at,de): n=int(s*R); return bant(q.standard_normal(n),lo,hi)*zarf(n,at,de)*2.2
def son(x,pk=.9,fo=.08): x=x-x.mean(); n=min(len(x),int(fo*R)); x=x.copy(); x[-n:]*=np.linspace(1,0,n); m=min(len(x),88); x[:m]*=np.linspace(0,1,m); x=np.tanh(x/np.abs(x).max()*1.5); return x/np.abs(x).max()*pk
S={}
S['kuk0']=yanki(kat((hiz(a('creature_roar_03'),.52),0,1),(hiz(a('monster_04'),.7),.1,.8),(nefes(1.6,300,2600,.35,.5),.2,.25)))
S['kuk1']=yanki(kat((hiz(a('creature_roar_01'),.62),0,1),(hiz(a('roar_02'),.62),.12,1),(hiz(a('stones_03'),.6),.25,.45)))
S['kuk2']=yanki(kat((hiz(a('troll_02'),.55),0,1),(hiz(a('howl'),.5),.1,.6),(hiz(a('monster_06'),.6),.15,.7)))
S['kuk3']=yanki(kat((hiz(a('monster_01'),.62),0,.9),(hiz(a('bug_04'),.45),.1,.6),(hiz(a('creature_monster_03'),.8),.05,.8)))
S['kuk4']=yanki(kat((hiz(a('monster_07'),.6),0,1),(hiz(a('burble_01'),.6),.1,.5),(hiz(a('creature_roar_02'),.6),.12,.8)))
S['sal0']=kat((nefes(1.7,120,1500,.18,.75),0,1),(hiz(a('spell_fire_05'),.7),0,.6),(gum(60,34,1.2,.1),.05,.5))
S['sal1']=yanki(kat((gum(),0,1.2),(hiz(a('stones_03'),.75),.03,.8),(hiz(a('stones_02'),.6),.12,.6)),.8,.2)
S['sal2']=yanki(kat((gum(90,38,.7),0,1),(kz('kenney_impact-sounds','impactGlass_heavy_000'),.02,.8),(hiz(kz('kenney_impact-sounds','impactGlass_heavy_002'),.7),.08,.7),(kz('kenney_impact-sounds','impactGlass_medium_001'),.2,.4)),.8,.22)
S['sal3']=kat((nefes(.35,700,5000,.08,.08),0,.6),(gum(110,50,.4),.16,.8),(a('blade_03'),.15,.7),(a('spit_02'),.2,.6))
S['sal4']=kat((gum(70,40,.6,.2),0,.8),(nefes(1.3,250,3800,.05,.38),.02,1),(hiz(a('burble_02'),.7),.15,.5))
S['olum']=yanki(kat((hiz(a('creature_die_01'),.5),0,1),(hiz(a('creature_roar_02'),.42),.05,.8),(gum(60,24,1.4),1.5,1.1)),1.4,.3)
for i in range(3): S[f'kilic{i}']=kat((a(f'blade_0{i+1}'),0,.7),(kz('kenney_impact-sounds',f'impactMetal_{["light","medium","light"][i]}_00{i+1}'),.05,.8))
S['ok']=kat((nefes(.22,900,5200,.02,.05),0,1),(bant(hiz(a('wood_02'),1.3),300,None),0,.5)); S['okvur']=kat((kz('kenney_impact-sounds','impactWood_medium_001'),0,.9),(kz('kenney_impact-sounds','impactPunch_medium_000'),0,.6))
S['ah0']=hiz(a('hurt_05'),.92); S['ah1']=hiz(a('grunt_02'),.95); S['ah2']=hiz(a('hurt_03'),.85)
def boru(notes): # savaş borusu
    o=[]; T=0
    for f,s in notes:
        n=int(s*R); t=np.arange(n)/R; ph=2*np.pi*np.cumsum(f*(1+.006*np.sin(2*np.pi*5*t)*np.minimum(1,t*2)-.05*np.exp(-t*22)))/R; e=np.minimum(1,t/.07)*np.minimum(1,(s-t)/.12); x=sum(np.sin(ph*k)/k**(1.9-.75*e.mean()) *(1 if k<9 else .3) for k in range(1,14)); o.append((bant(x*e,70,1900),T,1)); T+=s*.94
    return yanki(kat(*o),1.3,.35)
S['boru']=boru([(146.8,.34),(220,1.0)]); S['zafer']=kat((boru([(196,.2),(261.6,.2),(329.6,.2),(392,.95)]),0,1),(a('item_coins_04'),.75,.5)); S['yenilgi']=boru([(196,.42),(174.6,.42),(130.8,1.1)])
S['tik']=kat((kz('kenney_interface-sounds','click_002'),0,1),(bant(a('wood_02'),200),0,.5)); S['ac']=kat((bant(kz('kenney_interface-sounds','open_001'),None,6000),0,.6),(a('book_01')[int(.3*R):],0,.7)); S['para']=a('item_coins_03'); S['cekic']=kz('kenney_impact-sounds','impactMetal_medium_003')
S['uluma']=yanki(hiz(a('howl'),.8),1.5,.5)
# sandık: düşüş, kulp, kilit, gıcırtı, kapağın açılması, sikkeler
iw=lambda n:kz('kenney_impact-sounds',n)
S['sandikvur']=yanki(kat((hiz(iw('impactWood_heavy_000'),.62),0,1),(hiz(iw('impactPlank_medium_002'),.7),.01,.8),(gum(82,36,.6,.2),0,.9),(a('chain_01'),.05,.35)),.7,.2)
S['kulp']=kat((a('chain_03'),0,.8),(a('metal_02'),.03,.4)); S['kilit']=kat((a('lock_02'),0,1),(a('metal_03'),.10,.7),(hiz(iw('impactPlank_medium_000'),1.2),.12,.4))
def gicir(s=1.0): # tahta-demir menteşe: yapış-kay sürtünmesi
    n=int(s*R); t=np.arange(n)/R; f=38+70*t/s+22*np.sin(t*9)+9*np.sin(t*31); d=np.diff(np.floor(np.cumsum(f)/R),prepend=0)*(.5+.5*q.random(n)); o=np.zeros(n)
    for fr,g,b in((610,1,26),(1130,.8,34),(1840,.55,50),(2900,.3,80)): m=int(.05*R); tt=np.arange(m)/R; o+=g*fftconvolve(d,np.sin(2*np.pi*fr*tt)*np.exp(-tt*b*4))[:n]
    return o*np.sin(np.pi*np.minimum(1,t/s))**.5
S['gicir']=yanki(gicir(1.0),.5,.18); S['sandikac']=yanki(kat((hiz(iw('impactPlank_medium_003'),.75),0,.9),(hiz(iw('impactWood_heavy_002'),.7),.22,.9),(nefes(.9,500,6500,.09,.35),0,.5),(a('spell_01'),.05,.35),(a('chain_02'),.2,.3)),.9,.24)
for i in range(3): S[f'sikke{i}']=bant(hiz(a(f'item_coins_0{i+1}'),1.25)[:int(.22*R)],900)
S['sikkeler']=kat((a('item_coins_04'),0,1),(hiz(a('item_coins_02'),1.1),.12,.8),(hiz(a('item_coins_03'),.95),.28,.7))
S['gok']=yanki(kat((gum(52,24,2.4,1.4),0,1),(bant(q.standard_normal(int(2.2*R)),40,420)*zarf(int(2.2*R),.05,.7),.1,1.6),(bant(q.standard_normal(int(.3*R)),900,5000)*zarf(int(.3*R),.002,.05),0,.7)),2.2,.35)
# döngüler
def dongu(x,f=.5): n=int(f*R); w=np.linspace(0,1,n); y=x[:-n].copy(); y[:n]=y[:n]*np.sqrt(w)+x[-n:]*np.sqrt(1-w); return y
def ruz(s): n=int(s*R); t=np.arange(n)/R; x=bant(q.standard_normal(n),90,520)*(.6+.4*np.sin(2*np.pi*t/s*2))+.35*bant(q.standard_normal(n),500,1300)*(.5+.5*np.sin(2*np.pi*t/s*3+1)); return x/np.abs(x).max()
L={}; L['d_ruzgar']=dongu(ruz(7.5),1)
g=ruz(9)*.25
for i,(t,k,v) in enumerate(((.6,1,.5),(1.0,1.05,.35),(2.9,.86,.4),(4.4,1.15,.3),(4.75,1.2,.3),(6.6,.95,.45))): b=hiz(oku(f'{Z}bird-chirp-{i%4+1}.ogg'),k)*v; j=int(t*R); g[j:j+len(b)]+=b[:len(g)-j]
L['d_kus']=dongu(g,1)
n=int(5*R); t=np.arange(n)/R; c=np.zeros(n)
for f,p,h,v in((4300,.62,34,.5),(3850,.83,29,.35)): c+=np.sin(2*np.pi*f*t)*np.clip(np.sin(2*np.pi*h*t),0,1)*(((t%p)<p*.45)*1.)*v
L['d_gece']=dongu(bant(c,2500,6000)*.5+ruz(5)*.35,.5)
def adim(s): # koşan ordu: nal + ayak
    n=int((s+.4)*R); o=np.zeros(n); F=[kz('kenney_impact-sounds',f'footstep_grass_00{i}') for i in range(5)]; H=[bant(kz('kenney_impact-sounds',f'impactSoft_medium_00{i}'),170,3200) for i in range(4)]
    for b in np.arange(0,s,.4):
        for k,dt in enumerate((0,.09,.2)): j=int((b+dt)*R); x=hiz(H[q.integers(4)],q.uniform(1.1,1.35)); o[j:j+len(x)]+=x[:n-j]*q.uniform(.5,.8)
        for k in range(5): j=int((b+q.uniform(0,.39))*R); x=hiz(F[q.integers(5)],q.uniform(.9,1.2)); o[j:j+len(x)]+=x[:n-j]*q.uniform(.12,.3)
    m=int(s*R); o[:n-m]+=o[m:]; return o[:m]
L['d_ordu']=adim(3.2)
def yagmur(s): # sürekli hışırtı + tek tek damlalar
    n=int(s*R); o=bant(q.standard_normal(n),700,7000)*.22+bant(q.standard_normal(n),200,900)*.10
    for _ in range(int(s*190)): j=q.integers(0,n-400); m=int(q.uniform(60,320)); f=q.uniform(1400,5200); tt=np.arange(m)/R; o[j:j+m]+=np.sin(2*np.pi*f*tt)*np.exp(-tt*q.uniform(300,900))*q.uniform(.05,.4)
    return o
L['d_yagmur']=dongu(yagmur(5.0),.5)
D={}; o=[np.zeros(int(.1*R))]; T=.1
SUR={'kuk0':3,'kuk1':7,'kuk2':4,'kuk4':5,'sal1':6,'sal2':5,'sal4':2,'olum':7,'gok':6,'sandikvur':2} # telefon hoparlörü kalını vermez: üst tınılar üret
for k,x in S.items():
  if k in SUR: x=bant(x,60); x=x/np.abs(x).max(); y=np.tanh(x*SUR[k]); x=.45*x+.75*bant(y,170,5200)
  x=son(x); D[k]=[round(T,4),round(len(x)/R,4)]; o+=[x,np.zeros(int(.12*R))]; T+=(len(x)+int(.12*R))/R
for k,x in L.items(): x=x/np.abs(x).max()*.8; p=int(.15*R); D[k]=[round(T+.15,4),round(len(x)/R,4)]; o+=[x[-p:],x,x[:p],np.zeros(int(.1*R))]; T+=len(x)/R+.4
Y=np.concatenate(o); T=len(Y)/R; subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','1','-i','-','-b:a','80k','-ar','32000','out/ses.mp3'],input=Y.astype('<f4').tobytes(),check=True)
# doğrula: kayma ve seviyeler
W=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','out/ses.mp3','-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,'f4'); c=fftconvolve(W[:R*6],Y[:R*6][::-1]); print('kayma sn',(c.argmax()-R*6+1)/R,'süre',round(T,1),len(W)/R,'KB',os.path.getsize('out/ses.mp3')//1024)
for k,(t0,d) in D.items(): x=Y[int(t0*R):int((t0+d)*R)]; F=np.abs(np.fft.rfft(x))**2; print(k,round(d,2),'rms%.2f'%np.sqrt((x*x).mean()),'hz%d'%((F*np.fft.rfftfreq(len(x),1/R)).sum()/F.sum()),end=' | ')
open('sesler.js','w').write('/* ses.py üretir: ad → [başlangıç, süre] */\nexport const SD='+json.dumps(D,separators=(',',':'))+';\n')
