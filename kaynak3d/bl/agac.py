# ağaç, kaya, kütük: gövde/kaya yontması + ışın gölgesi. giriş yontu/ham/doga.bin → out/doga.bin
import sys; sys.path.insert(0,'/home/claude/k3/bl')
from canavar import *
b=gzip.decompress(open('/home/claude/k3/yontu/ham/doga.bin','rb').read()); hl=struct.unpack('<I',b[:4])[0]; H=json.loads(b[4:4+hl]); o=4+hl; dt=np.dtype([('p','<i2',3),('k','<i2'),('n','i1',3),('a','u1'),('u','<i2',2)]); O={}; par=[]; T0=T1=0
def bolu(V,U,A,T,tur):
    for _ in range(tur):
        e0=np.sort(np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]),1); e,ie=np.unique(e0,axis=0,return_inverse=True); ie=ie.ravel(); m=len(T); n=len(V); V,U,A=[np.concatenate([q,(q[e[:,0]]+q[e[:,1]])/2]) for q in(V,U,A)]; a,b_,c=n+ie[:m],n+ie[m:2*m],n+ie[2*m:]; T=np.concatenate([np.c_[T[:,0],a,c],np.c_[a,T[:,1],b_],np.c_[c,b_,T[:,2]],np.c_[a,b_,c]])
    return V,U,A,T
def yon(V,T,R=None):
    pg=np.unique(np.round(V*6000).astype(int),axis=0,return_inverse=True)[1].ravel(); f=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); N=np.zeros((pg.max()+1,3)); [np.add.at(N,pg[T[:,j]],f) for j in range(3)]; return nrm(N)[pg],pg
for k,(n,m) in H.items():
    D=np.frombuffer(b,dt,n,o).copy(); o+=n*16; I=np.frombuffer(b,'<u2',m,o).reshape(-1,3).astype(int); o+=m*2; o+=o*0+(2 if m*2%4 else 0); V=D['p']/16000.; U=D['u']/2700.; K=D['k'].astype(int); N=D['n']/127.; A=D['a']/255.; T0+=len(I)
    cik=[]; lt=K[I[:,0]]
    for l in np.unique(lt):
        t=I[lt==l]; q=np.unique(t); mp=np.zeros(n,int); mp[q]=np.arange(len(q)); t=mp[t]; v,u,a,nn=V[q],U[q],A[q],N[q]; kaya=l in(12,15) and k[:4] in('kaya','sivr'); gov=l in(8,9,10,11)
        if kaya or gov:
            h0=len(t); sg=np.sign((np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]])*nn[t].mean(1)).sum(1)); t=np.where((sg<0)[:,None],t[:,::-1],t); v,u,a,t=bolu(v,u,a[:,None],t,3 if kaya else (2 if h0<260 else 1)); a=a[:,0]; NN,pg=yon(v,t); d=np.zeros(len(v)); boy=v[:,1].max()-v[:,1].min(); r0=np.random.default_rng(len(O)).random(3)*9
            if kaya:
                for j,p in enumerate(v):
                    s=Vector(p)+Vector(r0); vo=noise.voronoi(s*4.2)[0]; d[j]=.055*min(1,(vo[1]-vo[0])*2.6)-.03+.035*(noise.ridged_multi_fractal(s*3.,1.,2.1,4,1.,2.)-1.1)+.010*noise.fractal(s*22,1.,2.,3)
                d*=np.clip((v[:,1]-v[:,1].min())/(.06*boy+1e-6),.2,1)
            else:
                ra=.02 if 'kutuk' not in k else .008
                for j,p in enumerate(v):
                    y=p[1]; s=Vector((p[0]*34,y*6,p[2]*34)); kok=max(0,1-y/.10)**2 if 'kutuk' not in k else 0; aa=np.arctan2(p[2],p[0]); d[j]=.0030*(noise.ridged_multi_fractal(s,1.,2.1,3,1.,2.)-1.1)+kok*ra*(.45+.55*np.cos(aa*5+r0[0])+.4*noise.noise(Vector((aa*2,r0[1],y*20))))
            g=np.zeros((pg.max()+1,3)); np.add.at(g,pg,NN*d[:,None]); v=v+(g/np.bincount(pg)[:,None])[pg]; NN,_=yon(v,t); hed=int(max(h0*1.6,190) if kaya else h0*1.02); at=np.c_[NN,u*.5]; ds=np.zeros(t.size,'u4'); r=sade(ds,t.ravel().astype('u4'),v.astype('f4'),at,np.r_[[.35]*3,[.6]*2] if kaya else np.r_[[.12]*3,[.25]*2],hed*3,.25 if kaya else .02); t=ds[:r].astype(int).reshape(-1,3); q=np.unique(t); mp=np.zeros(len(v),int); mp[q]=np.arange(len(q)); t=mp[t]; v,u,a,nn=v[q],u[q],a[q],NN[q]
        cik.append((l,v,u,a,nn,t))
    tv=np.concatenate([c[1] for c in cik]); of=np.cumsum([0]+[len(c[1]) for c in cik]); tt=np.concatenate([c[5]+of[i] for i,c in enumerate(cik)]); tn=np.concatenate([c[4] for c in cik]); ta=np.concatenate([c[3] for c in cik]); tk=np.concatenate([np.full(len(c[1]),c[0]) for c in cik]); tu=np.concatenate([c[2] for c in cik])
    sc=sahne(tv[tt]); yer=tv[:,1].min(); ao=ortu(sc,tv,tn,64,.12,.004)*.45+ortu(sc,tv,tn,64,.45,.006)*.55; yp=tk<5; yv=np.where(yp,.62+.38*np.clip(ao*1.35,0,1),np.clip(ao*1.2,.12,1)); zm=np.clip((tv[:,1]-yer)/.12,0,1); yv*=np.where(yp,1,.72+.28*zm); ta=np.clip(ta*yv*(1.10 if yp.any() else 1.06),0,1)
    n2=len(tv); assert n2<65536; E=np.zeros(n2,dt); E['p']=np.clip(np.round(tv*16000),-32767,32767); E['k']=tk; E['n']=np.round(nrm(tn)*127); E['a']=np.round(ta*255); E['u']=np.clip(np.round(tu*2700),-32767,32767); ib=tt.astype('<u2').tobytes(); O[k]=[n2,tt.size]; par+=[E.tobytes(),ib,b'\0'*((-len(ib))%4)]; T1+=len(tt); print(k,len(I),'→',len(tt),end='  ')
h=json.dumps(O,separators=(',',':')).encode(); h+=b' '*((-len(h))%4); z=gzip.compress(struct.pack('<I',len(h))+h+b''.join(par),9,mtime=0); open('/home/claude/k3/out/doga.bin','wb').write(z); print('\nüçgen',T0,'→',T1,len(z)//1024,'KB')
