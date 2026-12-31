# gerçekçi kahramanlar: MakeHuman (CC0) gövde/deri/saç/giysi → bizim iskelete oturt, dokulu paket yaz
import sys,json,struct,gzip,os
import numpy as np
from PIL import Image,ImageFilter
from asker import *
import asker as A
TXD='/home/claude/dis/kahr/vrm-avatar-maker/web/assets/textures/'; CKT='/home/claude/k3/out/'
AN2={'hips':'pelvis','sp1':'spine_01','sp2':'spine_02','sp3':'spine_03','nk':'neck_01','hd':'head'}
for s,q in(('L','l'),('R','r')): AN2.update({'ua'+s:'upperarm_'+q,'fa'+s:'lowerarm_'+q,'ha'+s:'hand_'+q,'th'+s:'thigh_'+q,'sh'+s:'calf_'+q,'ft'+s:'foot_'+q})
def km(n):
    s='L' if n.endswith('_l') else 'R'
    return {'Root':'hips','pelvis':'hips','spine_01':'sp1','spine_02':'sp2','spine_03':'sp3','neck_01':'nk','head':'hd'}.get(n) or ('hd' if 'eye' in n else 'sp3' if 'clav' in n else 'ua'+s if 'upperarm' in n else 'fa'+s if 'lowerarm' in n else 'th'+s if 'thigh' in n else 'sh'+s if 'calf' in n else 'ft'+s if 'foot' in n or 'ball' in n else 'ha'+s)
KM=OR+['sil','kal','yay','kir','ok','p1','p2']; IX={k:i for i,k in enumerate(KM)}
class Kisi:
    def __init__(z,ad):
        J=json.load(open(f'/tmp/mh_{ad}.json')); B=open(f'/tmp/mh_{ad}.bin','rb').read(); z.J=J; z.ad=ad; dt={'Float32Array':'f4','Uint32Array':'u4','Uint16Array':'u2'}; g=lambda o,n: np.frombuffer(B,dt[o[2]],o[1],o[0]).reshape(-1,n)
        K=J['kem']; z.nm=sorted(K,key=lambda k:K[k][0]); z.hd={k:np.array(K[k][2])/10 for k in K}; z.par={k:z.nm[K[k][1]] if K[k][1]>=0 else None for k in K}; z.p={}
        # parmak kapama
        CR={}; 
        for k in z.nm:
            M=np.eye(4); s=1 if k.endswith('_l') else -1; f=k.split('_')[0]
            if f in('index','middle','ring','pinky'): a=[1.15,1.35,.8][int(k.split('_')[1])-1]*(1. if f!='index' else .93); M=piv(rz(-s*a),z.hd[k])
            if f=='thumb': i=int(k.split('_')[1])-1; M=piv(ry(s*[.5,.35,.3][i])@rz(-s*[.75,.35,.35][i]),z.hd[k])
            CR[k]=(CR[z.par[k]] if z.par[k] else np.eye(4))@M
        for q in J['parca']:
            P=g(q['P'],3).astype(float)/10; N=g(q['N'],3).astype(float); T=g(q['T'],2).astype(float); I=g(q['I'],3).astype(int); jj=g(q['J'],4).astype(int); w=g(q['W'],4).astype(float); w=w/(w.sum(1,keepdims=True)+1e-9)
            G=np.stack([CR[k] for k in z.nm]); Mv=np.einsum('vk,vkij->vij',w,G[jj]); P=np.einsum('vij,vj->vi',Mv[:,:3,:3],P)+Mv[:,:3,3]; N=np.einsum('vij,vj->vi',Mv[:,:3,:3],N); N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
            W=np.zeros((len(P),len(KM))); D=np.zeros_like(P)
            for c in range(4):
                for j in np.unique(jj[:,c]):
                    r=(jj[:,c]==j)&(w[:,c]>0); 
                    if not r.any(): continue
                    k=km(z.nm[j]); W[r,IX[k]]+=w[r,c]; x=P[r]-z.hd[AN2[k]]; h=lambda a:z.hd[a]
                    if k in('hips','sp1','sp2','sp3','nk','hd'):
                        uy,py=h('upperarm_l')[1],h('pelvis')[1]; y=P[r,1]; t=np.clip((y-py)/(uy-py),0,1); Q=P[r].copy(); Q[:,0]*=1.04; Q[:,1]=np.where(y<uy,BP['hips'][1]+(y-py)*(BP['uaL'][1]-BP['hips'][1])/(uy-py),BP['uaL'][1]+(y-uy)); Q[:,2]+=(BP['hips'][2]-h('pelvis')[2])*(1-t)+(BP['uaL'][2]-h('upperarm_l')[2])*t+.022*np.clip((y-uy)/.12,0,1); D[r]+=Q*w[r,c:c+1]; continue
                    if k[:2]=='ua': x=x*[(BP['faL'][0]-BP['uaL'][0])/(h('lowerarm_l')[0]-h('upperarm_l')[0]),1,1]
                    elif k[:2]=='fa': x=x*[(BP['haL'][0]-BP['faL'][0])/(h('hand_l')[0]-h('lowerarm_l')[0]),1,1]
                    elif k[:2]=='th': x=x*[1,(BP['thL'][1]-BP['shL'][1])/(h('thigh_l')[1]-h('calf_l')[1]),1]
                    elif k[:2]=='sh': x=x*[1,(BP['shL'][1]-BP['ftL'][1])/(h('calf_l')[1]-h('foot_l')[1]),1]
                    D[r]+=(x+BP[k])*w[r,c:c+1]
            z.p[q['id']]=dict(P=D,N=N,T=T,I=I,W=W)
        y0=min(z.p[k]['P'][:,1].min() for k in z.p if 'boots' in k); z.y0=y0
def kemik3(W):
    o=np.argsort(-W,1)[:,:3]; b=np.take_along_axis(W,o,1); return o,b/(b.sum(1,keepdims=True)+1e-9)
class Pak: # dokulu paket: parçalar ayrı üçgen aralıkları
    def __init__(s): s.R=[]; s.g={}
    def ekle(s,ad,P,N,T,I,W3,C=None,M=12,E=0.,A_=1.):
        n=len(P); o,b=W3; C=np.ones((n,3)) if C is None else np.broadcast_to(np.asarray(C,float),(n,3)); s.R.append((ad,P,N,T,I,o,b,C,np.broadcast_to(np.asarray(M),(n,)),np.broadcast_to(np.asarray(E,float),(n,)),np.broadcast_to(np.asarray(A_,float),(n,))))
    def yaz(s,yol,extra={}):
        s.R.sort(key=lambda r:r[0]); k=0; ix=[]; cat=lambda i: np.concatenate([r[i] for r in s.R]); gr={}; t=0
        for r in s.R: ix.append(r[4]+k); k+=len(r[1]); a=gr.setdefault(r[0],[t*3,0]); a[1]+=len(r[4])*3; t+=len(r[4])
        P,N,T,o,b,C,M,E,A_=cat(1),cat(2),cat(3),cat(5),cat(6),cat(7),cat(8),cat(9),cat(10); lo,hi=P.min(0),P.max(0); S=(hi-lo).max(); f=np.concatenate(ix); n=len(P)
        q=np.round((P-lo)/S*65535).clip(0,65535).astype('<u2'); H={'n':n,'t':len(f),'lo':lo.round(4).tolist(),'s':round(float(S),4),'nb':len(KM),'fr':0,'clip':{},'i32':int(n>=65536),'uv':1,'gr':gr,**extra}; blob=b''; off={}
        def put(kk,a):
            nonlocal blob
            while len(blob)%4: blob+=b'\0'
            off[kk]=[len(blob),a.size]; blob+=a.tobytes()
        u=lambda a:np.round(np.clip(a,0,1)*255).astype('u1'); put('p',np.hstack([q,np.zeros((n,1),'<u2')])); put('nm',np.hstack([np.round(N*127).clip(-127,127).astype('i1'),np.asarray(M)[:,None].astype('i1')])); put('c',np.hstack([u(np.sqrt(np.clip(C,0,1))),u(A_)[:,None]])); put('bi',np.hstack([o.astype('u1'),u(E)[:,None]])); put('bw',np.hstack([np.round(b*255).astype('u1'),np.zeros((n,1),'u1')])); put('uv',np.round(np.clip(T,0,1)*65535).astype('<u2')); put('ix',f.astype('<u4' if n>=65536 else '<u2')); H['off']=off; h=json.dumps(H,separators=(',',':')).encode(); h+=b' '*((-len(h))%4); d=b'RR3D'+struct.pack('<I',len(h))+h+blob; open(yol,'wb').write(gzip.compress(d,9)); print(yol,n,'köşe',len(f),'üçgen',os.path.getsize(yol)//1024,'KB')
# ---- dokular ----
RNK={'0m':dict(sac=(150,108,58),kum=(52,72,98),pan=(78,66,56),ciz=(1,1,1)),'0f':dict(sac=(182,140,82),kum=(46,72,104),pan=(82,72,64),ciz=(1,1,1)),'1m':dict(sac=(38,30,26),kum=(150,112,60),pan=(150,126,90),ciz=(1.15,.95,.8)),'1f':dict(sac=(44,32,28),kum=(24,98,94),pan=(160,138,104),ciz=(1.15,.95,.8)),'2m':dict(sac=(122,54,26),kum=(56,80,40),pan=(96,80,54),ciz=(.95,.9,.8)),'2f':dict(sac=(138,56,30),kum=(50,86,48),pan=(104,88,62),ciz=(.95,.9,.8))}
def ac(f,n):
    im=Image.open(f); a=im.mode in('RGBA','LA','P'); im=im.convert('RGBA'); return np.asarray(im.resize((n,n),Image.LANCZOS),float)/255.
def boya(a,rgb,g=1.,kon=1.):
    l=a[...,:3]@np.array([.3,.55,.15]); k=a[...,3]>.3; m=l[k].mean() if k.any() else l.mean(); t=np.array(rgb)/255.; d=(l/m)[...,None]; o=t*np.clip(1+(d-1)*kon,0,3)*g; return np.dstack([np.clip(o,0,1),a[...,3]])
def dt(n):
    for e in('.jpg','.webp','.png'):
        if os.path.exists(TXD+n+e): return TXD+n+e
def sayfa(z):
    ad=z.ad; R=RNK[ad]; ks,cs=z.J['deri'].split('|'); it=z.J['R']['items']; X=np.zeros((1024,2048,4)); X[...,3]=1; Y={}
    def koy(id_,a,x,y,n): X[y:y+n,x:x+n]=a; Y[id_]=(x/2048,y/1024,n/2048,n/1024)
    # deri
    Kf=['caucasian','caucasian'] if ad[0]!='1' else ['caucasian','african']; s=ac(dt(f'skin_{ks}_{Kf[0]}_{cs}'),1024)
    if ad[0]=='1': s=s*.72+ac(dt(f'skin_{ks}_{Kf[1]}_{cs}'),1024)*.28; s[...,:3]*=[1.,.93,.86]
    s[...,:3]=np.clip(s[...,:3]*(1.0 if ad[0]!='0' else .97),0,1); koy('govde',s,0,0,1024)
    g=ac(dt('rehmanpolanski_viking_tunic'),512); l=g[...,:3]@np.array([.3,.55,.15]); w=(l>.93); c=np.array(R['kum'])/255.; H,_=np.mgrid[0:512,0:512]; alt=(H>232)|(H<62); ku=np.clip(l/.19,.35,2.2)[...,None]*c; zc=g[...,:3]*np.array([1.55,1.5,1.48]); g[...,:3]=np.where((alt&~w)[...,None],np.clip(ku,0,1),np.clip(zc*.8+zc*c*.7,0,1)); kem=(H>400); g[...,:3]=np.where((kem&~w)[...,None],np.clip(zc*.95,0,1),g[...,:3]); g[...,:3][w]=c*.7; koy('rehmanpolanski_viking_tunic',g,1024,0,512)
    pn=[i for i in it if 'pants' in i][0]; koy(pn,boya(ac(dt(pn),512),R['pan'],1.,1.1),1536,0,512)
    sc=[i for i in it if i in('long01','braid01','short04','ponytail01','cortu_shaggy_green_hair','short01','bob01','faydaen_hair_1','cortu_strawberry_cloud_hair')][0]; h=ac(dt(sc),512); koy(sc,boya(h,R['sac'],1.,.95),1024,512,512); z.sac=sc
    bt=[i for i in it if 'boots' in i][0]; b=ac(dt(bt),256); b[...,:3]=np.clip(b[...,:3]*R['ciz'],0,1); koy(bt,b,1536,512,256)
    for i,k in enumerate([k for k in it if 'beard' in k or 'moustache' in k][:2]): koy(k,boya(ac(dt(k),256),np.array(R['sac'])*.7,1.,.55),1792,512+256*i,256)
    kas=[k for k in it if 'eyebrow' in k][0]; e=ac(dt(kas),128); koy(kas,boya(e,np.array(R['sac'])*.62,1.,.6),1536,768,128); koy('eyelashes01',ac(dt('eyelashes01'),128),1664,768,128); go=ac(dt('eye_'+{'0m':'blue','0f':'lightblue','1m':'brown','1f':'brownlight','2m':'green','2f':'green'}[ad]),128); koy('low-poly',go,1536,896,128)
    if 'culturalibre_faun_horns' in it: koy('culturalibre_faun_horns',ac(dt('culturalibre_faun_horns'),128),1664,896,128)
    # saydam yerlerin rengini yay (kenar beyazlaması olmasın)
    a=X[...,3:4]; c=X[...,:3].copy(); m=np.dstack([c*a,a]); im=[Image.fromarray(m[...,i].astype('f4')) for i in range(4)]; yb=np.stack([np.asarray(q.filter(ImageFilter.GaussianBlur(6))) if 0 else np.asarray(q) for q in im],-1)
    from scipy.ndimage import gaussian_filter as gf
    yb=np.stack([gf(m[...,i],5) for i in range(4)],-1); dol=yb[...,:3]/(yb[...,3:]+1e-3); X[...,:3]=np.where(a>.02,c,np.clip(dol,0,1)); Image.fromarray((np.clip(X,0,1)*255+.5).astype('u1'),'RGBA').save(CKT+f'g{ad}.webp',quality=82,method=6); print(ad,'doku',os.path.getsize(CKT+f'g{ad}.webp')//1024,'KB'); z.Y=Y; return Y
def uv(z,id_,T): x,y,w,h=z.Y[id_]; T=np.where((T<-.001)|(T>1.001),T%1.,T); T=np.clip(T,.002,.998); return np.stack([x+T[:,0]*w,y+T[:,1]*h],1)
def duz(z,P,I,w=None): # kaynaşık, dışa bakan yumuşak normal
    from scipy.spatial import cKDTree
    if not hasattr(z,'_a'): q=z.p['tamgovde']; z._a=(cKDTree(q['P']),q['P'],q['N'])
    fn=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]); m=P[I].mean(1); d,i=z._a[0].query(m,k=6); r=z._a[2][i].mean(1)+(m-z._a[1][i].mean(1))*4; s=np.sign((fn*r).sum(1)); s[s==0]=1; fn=fn*s[:,None]; _,ix=np.unique(np.round(P,4),axis=0,return_inverse=True); ix=ix.ravel(); A_=np.zeros((ix.max()+1,3)); [np.add.at(A_,ix[I[:,k]],fn) for k in range(3)]; n=A_[ix]; return n/(np.linalg.norm(n,axis=1,keepdims=True)+1e-9)
def kahra(ad):
    z=Kisi(ad); sayfa(z); K=Pak()
    for id_,p in z.p.items():
        if id_=='tamgovde': continue
        P=p['P'].copy(); P[:,1]-=z.y0*np.clip((.25-P[:,1])/.2,0,1); T=p['T'].copy(); T[:,1]=1-T[:,1] if T_CEVIR else T[:,1]; g='sac' if id_==z.sac or 'horns' in id_ else 'ciz' if 'boots' in id_ else 'gov'
        mt=14 if id_==z.sac or 'beard' in id_ or 'moust' in id_ or 'eyebrow' in id_ or 'eyelash' in id_ else 12 if id_=='govde' else 15 if id_=='low-poly' else 13
        I=p['I']; N=p['N'] if id_ in('govde','low-poly') else duz(z,P,I)
        if 'pants' in id_: I=I[~(P[I][:,:,1]<.36).all(1)]
        K.ekle(g,P,N,uv(z,id_,T),I,kemik3(p['W']),M=mt)
        if g=='sac' and 'horns' not in id_: # miğfer altında kalacak saç
            from esya3 import bas_sar; c,rf,kn=bas_sar(z); d=P-c; r=np.linalg.norm(d,axis=1); th=np.arctan2(d[:,0],d[:,2]); el=np.arcsin(np.clip(d[:,1]/(r+1e-9),-1,1)); R=rf(th,el)+.007; ic=np.clip((el-kn(th)+.06)/.16,0,1); r2=np.where(r>R,R*ic+r*(1-ic),r); K.ekle('sacm',c+d*(r2/(r+1e-9))[:,None],N,uv(z,id_,T),I,kemik3(p['W']),M=mt)
    K.yaz(CKT+f'g{ad}.bin'); return z,K
T_CEVIR=1
if __name__=='__main__':
    for a in sys.argv[1:] or RNK: kahra(a)
