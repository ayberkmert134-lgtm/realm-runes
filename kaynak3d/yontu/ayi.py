# boz ayı: Mesh2Motion gövdesi ve hareketleri (CC0), burun/omuz yeniden biçimlenir, kürk dokusu burada pişirilir → out/vayi.bin, /tmp/hd/hayvan/13.png
import sys; sys.path.insert(0,'/home/claude/k3/yontu'); AR=sys.argv[1:]; sys.argv=['x']; from binek import *; import json,gzip
sys.path.insert(0,'/home/claude/k3/bl'); import pis; sade=pis.sade
KA={'dur':('idle',20),'ye':('sneak',16),'yur':('walk',18),'kos':('run',14),'sal':('bite',16),'ulu':('howl',30),'ol':('death',20)}; SU={'dur':3.2,'ye':2.2,'yur':1.35,'kos':.62,'sal':.95,'ulu':2.9,'ol':1.3}
def ayi():
    M=yukle('fox/v_panda.glb','fox',KA); V=M['V']; M['V0']=V.copy(); W=M['W']; ix=M['bn'].index
    for a,b,t in(('ear_1_l','head',1-sm(.15,.21,np.abs(V[:,0]))*sm(1.26,1.33,V[:,1])),('ear_1_r','head',1-sm(.15,.21,np.abs(V[:,0]))*sm(1.26,1.33,V[:,1])),('front_leg_shoulder_l','spine_3',sm(.24,.06,np.abs(V[:,0]))*sm(.8,1.1,V[:,1])),('front_leg_shoulder_r','spine_3',sm(.24,.06,np.abs(V[:,0]))*sm(.8,1.1,V[:,1]))): q=W[:,ix(a)]*t; W[:,ix(a)]-=q; W[:,ix(b)]+=q
    V=V.copy(); z_=V[:,2]; k=sm(1.0,1.30,z_)*(np.abs(V[:,0])<.3); V[:,2]+=k*.17; V[:,0]*=1-.16*k; V[:,1]-=k*.035*sm(.95,1.1,V[:,1]); k=M['W'][:,M['bn'].index('head')]; 
    V[:,1]+=.055*np.exp(-((z_-.22)/.26)**2)*sm(.8,1.25,V[:,1]); V+=vnor(V,M['T'])*(fbm(V*7,3)-.5)[:,None]*.035*sm(.25,.5,V[:,1])[:,None]*sm(.85,.65,z_)[:,None]; M['V']=V; z=Bin(M); g,ko,ac=srgb('#6e4a2e'),srgb('#2b1a10'),srgb('#a37a4e')
    def renk(P,n,pal,W):
        y=P[:,1]; zz=P[:,2]; ak=np.tile(B(0,-.55,-.9),(len(P),1)); ak=np.where((y<.7)[:,None],B(0,-1,-.15),ak); t=tuy(P,n,ak,125,9); f=fbm(P*6,3); C=g*(.74+.52*t)[:,None]*(.78+.44*f)[:,None]; k=np.clip(sm(.55,.15,y)*.9,0,1)[:,None]; C=C*(1-k)+ko*(.7+.8*t)[:,None]*k; k=(sm(.95,1.25,y)*sm(-.2,.3,zz)*sm(.75,.45,zz)*.55+sm(1.08,1.18,zz)*.6*(y>.95))[:,None]; C=C*(1-k)+ac*(.6+.75*t)[:,None]*k; H=t*3.2+f*1.5
        kir=(pal[:,0]>.6)&(pal[:,1]<.55); C[kir]=B(.42,.13,.13)*(.8+.4*f[kir])[:,None]
        for s in(-1,1): d=np.linalg.norm(P-B(s*.098,1.148,1.165),axis=1); q=sm(.040,.028,d)[:,None]; C=C*(1-q*.7)+B(.05,.03,.02)*q*.7; q=sm(.019,.015,d)[:,None]; C=C*(1-q)+B(.03,.015,.01)*q
        d=np.linalg.norm((P-B(0,1.055,1.285))*B(1,1.25,1),axis=1); q=sm(.062,.050,d)[:,None]; C=C*(1-q)+B(.035,.028,.028)*q; return C,H
    U=doku(z,renk,13,hh_=1024,x0h=.97,yol=('hayvan','hayvann'),duz=B(.20,.16,.12),nk=2); gov2(z,U)
    J=M['J']; bi=M['bn'].index
    for a in('front_leg_tip_','back_leg_tip_'):
        for s in 'lr':
            c=J[bi(a+s)]
            for i in range(5):
                x=(i-2)*.042; h=z.bv.ray_cast(Vector((c[0]+x,.05,c[2]+.5)),Vector((0,0,-1)),1.); 
                if h[0] is None: continue
                p=np.array(h[0])-[0,0,.02]; z.boru([p,p+B(0,.012,.05),p+B(0,-.035,.095)],[.016,.012,.002],13,B(1,1,1)); q=z.L[-1]; q['uv'][:]=[.985,.5]
    return z
def gov2(z,U): gov(z,U)
def yazv(z,ad,l,boy,hed=(9000,3600,1300)):
    M=z.M; K={k:np.concatenate([q[k] for q in z.L]) for k in('P','N','uv','W')}; of=np.cumsum([0]+[len(q['P']) for q in z.L]); I=np.concatenate([q['I']+o for q,o in zip(z.L,of)]); kul=np.where(K['W'].sum(0)>0)[0]; W=K['W'][:,kul]; o=np.argsort(-W,1)[:,:3]; w=np.take_along_axis(W,o,1); w/=w.sum(1,keepdims=True)
    S=boy/float(np.ptp(K['P'][:,1])); P=K['P']*S; F=[];kl={}
    for k in KA: a=M['F'][k][:,kul].copy(); a[...,3]*=S; kl[k]=[len(F),len(a)-1,SU[k],0 if k in('sal','ol','ulu') else 1]; F+=list(a)
    kl['vur']=[kl['dur'][0],4,.35,0]; F=np.array(F); Pd=np.einsum('vk,vkij,vj->vi',w,F[0][o],np.c_[P,np.ones(len(P))]); F[...,1,3]-=Pd[:,1].min()
    lo=P.min(0); SS=float(np.ptp(P,0).max()); at=np.hstack([K['N']*.5,K['uv']*2,w[:,:1]*.2]).astype('f4'); lod=[];IA=[]; I0=np.ascontiguousarray(I.ravel(),'u4'); 
    for h,ht in zip(hed,(.02,.05,.2)):
        if len(I0)<=h*3: d=I0; k=len(I0)
        else: d=np.zeros(len(I0),'u4'); k=int(sade(d,I0,((P-lo)/SS).astype('f4'),at,np.array([.3,.3,.3,.6,.6,.2],'f4'),h*3,ht))
        lod.append([sum(map(len,IA)),k]); IA.append(d[:k].copy())
    I=np.concatenate(IA); u,iv=np.unique(I,return_inverse=True); ilk=np.full(len(u),1<<30); np.minimum.at(ilk,iv,np.arange(len(iv))); sr=np.argsort(ilk); tr_=np.empty(len(u),int); tr_[sr]=np.arange(len(u)); iv=tr_[iv]; u=u[sr]; n=len(u); assert n<65536; P=P[u];N=K['N'][u];U=K['uv'][u];o=o[u];w=w[u]
    ao=np.clip(.62+.38*np.clip(N[:,1]*.6+.6,0,1),0,1); bw=np.round(w*255); bw[:,0]+=255-bw.sum(1); L={'p':np.hstack([np.round((P-lo)/SS*65535).clip(0,65535).astype('<u2'),np.zeros((n,1),'<u2')]),'nm':np.hstack([np.round(N*127).clip(-127,127).astype('i1'),np.zeros((n,1),'i1')]),'c':np.hstack([np.full((n,3),255,'u1'),np.round(ao*255).astype('u1')[:,None]]),'bi':np.hstack([o,np.zeros((n,1))]).astype('u1'),'bw':np.hstack([bw,np.zeros((n,1))]).astype('u1'),'uv':np.round(np.clip(U,0,1)*65535).astype('<u2'),'ix':iv.astype('<u2'),'an':F.reshape(-1).astype('<f2')}
    H={'n':n,'t':lod[0][1]//3,'lod':lod,'lo':lo.round(5).tolist(),'s':round(SS,5),'nb':len(kul),'fr':len(F),'clip':kl,'i32':0,'uv':1,'l':l,'h':boy}; blob=b'';off={}
    for k,x in L.items(): blob+=b'\0'*((-len(blob))%4); off[k]=[len(blob),int(x.size)]; blob+=x.tobytes()
    H['off']=off; h=json.dumps(H,separators=(',',':')).encode(); h+=b' '*((-(len(h)+8))%4); d=gzip.compress(b'RRC1'+np.uint32(len(h)).tobytes()+h+blob,9); open('/home/claude/k3/out/v'+ad+'.bin','wb').write(d); print(ad,n,[k//3 for _,k in lod],len(kul),len(d)//1024,'KB')
if __name__=='__main__': yazv(ayi(),'ayi',13,1.36)
