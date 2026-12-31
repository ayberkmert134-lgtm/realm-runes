# menü sahneleri için yakından bakılan modeller: 6 kahraman (sık örgülü), aynı iskelet ve hareketler
import sys
from asker2 import *
import asker2 as Q
def kah(tr,kd):
    Z=Ask(None,.008); tp='eli'
    for k in OR: Z.bone(k,None,BP[k])
    for k in('sil','kal','yay','kir','ok','p1','p2'): Z.bone(k,None,(0,0,0))
    c='Female' if kd else 'Male'; B='kiyafet/'+c+'_Ranger'; met=['#a3adb8','#d8aa4a',None][tr]; f0=boyacı(tr,tp,met if not kd or tr==1 else None)
    def fn(nm,mt,cc,v):
        C,M,E=f0(nm,mt,cc,v)
        return C,M,E
    k0=len(Z.R); s=1.
    ucg={'Body':3000,'Arms':3400,'Legs':1100,'Feet':1900}; N=lambda n: 'Pauldron' not in n and 'Bracer' not in n and 'Belt' not in n and 'Hood' not in n
    I.parca(Z,BP,B,N,lambda n:next(v for k,v in ucg.items() if k in n),fn); I.parca(Z,BP,B,lambda n:'Bracer' in n,1300,fn); I.parca(Z,BP,B,lambda n:'Belt' in n,500,fn); I.parca(Z,BP,B,lambda n:'Pauldron' in n,900,fn)
    hd=lambda W,ix: (W[:,ix['hd']]+W[:,ix['nk']])>.5
    def yuz(nm,mt,cc,v):
        if 'Eye' in mt or 'Eyes' in nm: return lin(np.clip(cc*1.25,0,1)),np.full(len(v),0),np.zeros(len(v))
        return fn(nm,mt,cc,v)
    sf=f'Superhero_{c}_FullBody'; ey=('Eyes','Face.001')
    I.parca(Z,BP,sf,lambda n:n not in ey and n not in('Face','Eyebrows'),3600,fn,sec=hd); I.parca(Z,BP,sf,lambda n:n in ey,760,yuz)
    hood=kd and tr==2
    if hood: I.parca(Z,BP,B,lambda n:'Hood' in n,1500,fn)
    if not (tr==1 and not kd): I.parca(Z,BP,'sac/'+('Hair_Buns' if kd and tr==0 else 'Hair_Long' if kd or tr==2 else 'Hair_SimpleParted'),lambda n:1,2600,fn,kf=KZ if (kd or tr==2) else None,olc=1.0 if hood else 1.03)
    if not kd: I.parca(Z,BP,'sac/Hair_Beard',lambda n:1,1030,fn)
    I.parca(Z,BP,'sac/Eyebrows_'+('Female' if kd else 'Regular'),lambda n:1,700,fn,kf=KZ if kd else None)
    sikma(Z,k0); P=lambda *p: V(*p); Z.P=[]
    if tr==0: [Z.ell('ua'+s,P(SG[s]*.2,1.49,-.05),(.118,.06,.125),5,'#8a765a',k=.04) for s in SD]; Z.ell('sp3',P(0,1.505,-.05),(.17,.05,.13),5,'#8a765a',k=.05)
    if tr==1 and not kd: Z.ell('hd',P(0,1.755,.0),(.122,.055,.14),11,'#efe3c6',k=.02); Z.ell('hd',P(0,1.8,-.02),(.1,.06,.115),11,'#e2d1aa',k=.03)
    if Z.P: v,f=Z.mesh(.011,1800); Z.skin(v,f); Z.P=[]
    if tr==1 and not kd: Z.kutu('hd',P(0,1.775,.135),(.016,.02,.008),9,GLD)
    if tr==1 and kd: halka(Z,'hd',P(0,1.745,-.0),.1,.115,.008,9,GLD,0,.006,20)
    ek2(Z,tr,tp); silah(Z,tr,tp); pel(Z,tr,tp,.98); return bit(Z,KL,lambda cl,t:kare(tr,tp,cl,t),20)
if __name__=='__main__':
    for a in sys.argv[1:]: tr=int(a[0]); Z,an,me=kah(tr,a[1]=='f'); write(f'../out/k{a}.bin',Z.merge(),an,me)
