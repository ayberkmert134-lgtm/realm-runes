# Blender fırını: ham örgü → gizli yüzleri at, kenar pahı, bölme, ışın izlemeli köşe gölgesi, kir/aşınma → out/y/<id>.y
import sys,os,json,struct,gzip,time,math,numpy as np, bpy, bmesh
from embreex import rtcore_scene as RS
from embreex.mesh_construction import TriangleMesh
HAM='/tmp/bl/ham/'; CIK='/home/claude/k3/out/y/'; os.makedirs(CIK,exist_ok=True)
SN=json.loads(open('/home/claude/k3/dokular.js').read().split('SN=')[1].split(',SM')[0]); LI={n:i for i,n in enumerate(SN)}
SERT=np.zeros(64); 
for n in('ahsap','kalas','tas','kumtasi','siva','kaya','kahsap','kmoloz','ktugla','kpervaz','demir','duz'): SERT[LI[n]]=1
def isin(n,seed=1): # kosinüs dağılımlı yarım küre
    i=np.arange(n)+.5; r=np.sqrt(i/n); a=i*2.399963; return np.stack([r*np.cos(a),r*np.sin(a),np.sqrt(1-r*r)],1)
def ortu(sc,P,N,n,uz,ofs=.006,rng=np.random.default_rng(1)):
    """her nokta için açık kalma oranı; uz: menzil"""
    D=isin(n); O=np.zeros(len(P)); K=max(1,1500000//n)
    for a in range(0,len(P),K):
        p,nn=P[a:a+K],N[a:a+K]; m=len(p); up=np.where(np.abs(nn[:,1:2])>.9,[[1.,0,0]],[[0,1.,0]]); t=np.cross(up,nn); t/=np.linalg.norm(t,axis=1,keepdims=True)+1e-9; b=np.cross(nn,t); f=rng.random(m)*6.283; c,s=np.cos(f)[:,None],np.sin(f)[:,None]; t,b=t*c+b*s,b*c-t*s
        d=(t[:,None]*D[None,:,:1]+b[:,None]*D[None,:,1:2]+nn[:,None]*D[None,:,2:]).reshape(-1,3).astype('f4'); o=np.repeat(p+nn*ofs,n,0).astype('f4')
        h=sc.run(np.ascontiguousarray(o),np.ascontiguousarray(d),query='OCCLUDED',dists=np.full(len(o),uz,'f4')); O[a:a+K]=(h.reshape(m,n)<0).mean(1)
    return O
def sahne(P,zemin=None):
    sc=RS.EmbreeScene(); T=P
    if zemin is not None: k=60; T=np.concatenate([P,np.array([[[-k,zemin,-k],[-k,zemin,k],[k,zemin,k]],[[-k,zemin,-k],[k,zemin,k],[k,zemin,-k]]],P.dtype)])
    TriangleMesh(sc,T.astype('f4')); return sc
import ctypes as ct,glob
_L=ct.CDLL(glob.glob('/home/claude/blender/v/lib/python3*/site-packages/meshoptimizer/*.so')[0]); _f=_L.meshopt_simplifyWithAttributes; _f.restype=ct.c_size_t; _v,_z=ct.c_void_p,ct.c_size_t; _f.argtypes=[_v,_v,_z,_v,_z,_z,_v,_z,_v,_z,_v,_z,ct.c_float,ct.c_uint,_v]
def sade(d,i,p,a,w,hed,hata): # 4: mutlak hata, 8: kopuk küçükleri at
    p,a,w=[np.ascontiguousarray(q,'f4') for q in(p,a,w)]; return _f(d.ctypes.data,i.ctypes.data,len(i),p.ctypes.data,len(p),12,a.ctypes.data,a.shape[1]*4,w.ctypes.data,len(w),None,hed,hata,4,None)
nrm=lambda v:v/(np.linalg.norm(v,axis=-1,keepdims=True)+1e-12)
def bol(A,L):
    """uzun kenarları ortadan böl; A: [n,3,k] ilk 3 = konum"""
    for _ in range(5):
        e=np.linalg.norm(A[:,[1,2,0],:3]-A[:,:,:3],axis=2)>L; k=e.sum(1)
        if not k.any(): break
        o=[A[k==0]]; M=(A+A[:,[1,2,0]])/2
        q=k==3; a,m=A[q],M[q]
        if len(a): o+= [np.stack([a[:,0],m[:,0],m[:,2]],1),np.stack([m[:,0],a[:,1],m[:,1]],1),np.stack([m[:,2],m[:,1],a[:,2]],1),m]
        for i in range(3):
            r=[i,(i+1)%3,(i+2)%3]
            q=(k==1)&e[:,i]; a,m=A[q][:,r],M[q][:,i]
            if len(a): o+=[np.stack([a[:,0],m,a[:,2]],1),np.stack([m,a[:,1],a[:,2]],1)]
            q=(k==2)&~e[:,i]; a,m=A[q][:,r],M[q][:,r] # bölünmeyen kenar r0-r1
            if len(a): o+=[np.stack([a[:,0],a[:,1],m[:,1]],1),np.stack([a[:,0],m[:,1],m[:,2]],1),np.stack([m[:,2],m[:,1],a[:,2]],1)]
        A=np.concatenate(o)
    return A
def pah(P,C,F,U,Y,pid,kov,BV):
    """kutu ve silindir parçalarına kenar pahı (Blender bmesh); dönen: aynı alanlar + yeni şerit işareti"""
    n=len(P); key=np.concatenate([np.repeat(pid,3)[:,None],np.round(P.reshape(-1,3)*2000).astype(np.int64)],1); _,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); inv=inv.reshape(-1,3); iyi=(inv[:,0]!=inv[:,1])&(inv[:,1]!=inv[:,2])&(inv[:,0]!=inv[:,2])
    P,C,F,U,Y,pid,kov,inv=[q[iyi] for q in(P,C,F,U,Y,pid,kov,inv)]; n=len(P); vs=None
    key=np.sort(inv,1); _,u=np.unique(key,axis=0,return_index=True); u=np.sort(u); P,C,F,U,Y,pid,kov,inv=[q[u] for q in(P,C,F,U,Y,pid,kov,inv)]; n=len(P)
    V=np.zeros((inv.max()+1,3)); V[inv.ravel()]=P.reshape(-1,3)
    me=bpy.data.meshes.new('m'); me.vertices.add(len(V)); me.vertices.foreach_set('co',V.ravel()); me.loops.add(n*3); me.loops.foreach_set('vertex_index',inv.ravel().astype('i4')); me.polygons.add(n); me.polygons.foreach_set('loop_start',np.arange(n,dtype='i4')*3); me.update(calc_edges=True)
    for ad,d in(('c',C),('f',F)): a=me.attributes.new(ad,'FLOAT_VECTOR','CORNER'); a.data.foreach_set('vector',d.ravel())
    ul=me.uv_layers.new(name='u'); ul.data.foreach_set('uv',U.ravel()); 
    for ad,d in(('y',Y),('k',kov),('p',pid)): a=me.attributes.new(ad,'INT','FACE'); a.data.foreach_set('value',d.astype('i4').ravel())
    bm=bmesh.new(); bm.from_mesh(me); bm.normal_update(); kl=bm.faces.layers.int['k']; bmesh.ops.dissolve_limit
    bmesh.ops.join_triangles(bm,faces=bm.faces[:],cmp_seam=False,cmp_sharp=False,cmp_uvs=True,cmp_vcols=False,cmp_materials=False,angle_face_threshold=.02,angle_shape_threshold=.6)
    yl=bm.faces.layers.int.new('b')
    for q,(w,ang) in enumerate(BV):
        E=[]
        for e in bm.edges:
            if len(e.link_faces)!=2: continue
            a,b=e.link_faces
            if a[kl]!=q or a[yl] or b[yl]: continue
            if e.calc_face_angle_signed(0)>ang and e.calc_length()>w*2.2: E.append(e)
        if E and w: r=bmesh.ops.bevel(bm,geom=E,offset=w,segments=1,profile=.5,affect='EDGES',clamp_overlap=True,loop_slide=False); [f.__setitem__(yl,1) for f in r['faces']]
    bmesh.ops.triangulate(bm,faces=bm.faces[:]); bm.to_mesh(me); bm.free(); n=len(me.polygons); m=n*3; g=lambda ad,al,k,t='f4':(lambda z:(me.attributes[ad].data.foreach_get(al,z),z)[1])(np.zeros(k,t))
    vi=np.zeros(m,'i4'); me.loops.foreach_get('vertex_index',vi); co=np.zeros(len(me.vertices)*3,'f4'); me.vertices.foreach_get('co',co); P=co.reshape(-1,3)[vi].reshape(-1,3,3); C=g('c','vector',m*3).reshape(-1,3,3); F=g('f','vector',m*3).reshape(-1,3,3); uv=np.zeros(m*2,'f4'); me.uv_layers['u'].data.foreach_get('uv',uv); o=[P,C,F,uv.reshape(-1,3,2),g('y','value',n,'i4'),g('p','value',n,'i4'),g('k','value',n,'i4'),g('b','value',n,'i4')]; bpy.data.meshes.remove(me); return o
def puruz(P,pid,lim):
    """alan ağırlıklı yumuşak normal: aynı parçada açısı lim'den küçük yüzler"""
    f=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]).astype('f8'); al=np.linalg.norm(f,axis=1); fn=f/(al[:,None]+1e-12); k=np.concatenate([np.repeat(pid,3)[:,None],np.round(P.reshape(-1,3)*2000).astype(np.int64)],1); _,inv=np.unique(k,axis=0,return_inverse=True); inv=inv.ravel(); fi=np.repeat(np.arange(len(P)),3); s=np.argsort(inv,kind='stable'); a=inv[s]; st=np.flatnonzero(np.r_[True,a[1:]!=a[:-1]]); cn=np.diff(np.r_[st,len(a)]); N=np.repeat(fn,3,0)*0; wa=al+1e-6
    for c in np.unique(cn):
        if c>40: c0=40
        q=st[cn==c]; I=s[q[:,None]+np.arange(c)]; ff=fi[I]; n=fn[ff]; w=wa[ff]; d=np.einsum('aik,ajk->aij',n,n)>lim[ff][:,:,None]; N[I]=np.einsum('aij,ajk->aik',d*w[:,None,:],n)
    return nrm(N).reshape(-1,3,3)
def gurultu(P,f,s):
    q=P*f+s; i=np.floor(q).astype(np.int64); w=q-i; w=w*w*(3-2*w); h=lambda a,b,c:((np.sin((i[...,0]+a)*127.1+(i[...,1]+b)*311.7+(i[...,2]+c)*74.7)*43758.5453)%1); L=lambda a,b,t:a+(b-a)*t; x,y,z=w[...,0],w[...,1],w[...,2]
    return L(L(L(h(0,0,0),h(1,0,0),x),L(h(0,1,0),h(1,1,0),x),y),L(L(h(0,0,1),h(1,0,1),x),L(h(0,1,1),h(1,1,1),x),y),z)
def pisir(id,rapor=False):
    H=json.load(open(HAM+id+'.json')); b=open(HAM+id+'.bin','rb').read(); o=0; R=[]; tip=H['tip']; t0=time.time(); az=tip in('sehir',); ins=[]
    for pi,n in enumerate(H['P']):
        D=[]
        for k,t in((9,'f4'),(9,'f4'),(9,'f4'),(9,'f4'),(9,'f4'),(1,'i4')): D.append(np.frombuffer(b,t,n*k,o).copy()); o+=n*k*4
        P,N,C,F,U=[d.reshape(-1,3,3) for d in D[:5]]; I=D[5]; Y=np.rint(U[:,0,2]).astype(int); U=U[:,:,:2]; pid=I>>2; tp=I&3; fn=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]); al=np.linalg.norm(fn,axis=1); fn=nrm(fn); ok=al>1e-7
        ana=pi==0; dal=F[:,:,1].max(1)>0; fl=(fn*N.mean(1)).sum(1)<0  # ters sarımlı yüz
        if ana:
            ok&=(fn[:,1]>-.55)|dal
            sc=sahne(P,-.35 if tip!='gemi' else None); g=np.zeros(len(P)); buy=al>.35
            for sec,m in((~buy,2),(buy,9)): # büyük üçgende çok nokta: tek açık yer bile yüzü korur
                kk=np.arange(1,m*m+1)[:,None]*[.7548777,.5698403]%1; kk=np.where(kk.sum(1,keepdims=True)>1,1-kk,kk); w=np.c_[kk,1-kk.sum(1)]; q=np.flatnonzero(sec)
                if len(q): Q=np.einsum('kb,nbc->nkc',w,P[q]); nn=np.repeat(np.where(fl[q,None],-fn[q],fn[q])[:,None],len(w),1); g[q]=ortu(sc,Q.reshape(-1,3),nn.reshape(-1,3),20,40.).reshape(-1,len(w)).max(1)
            ok&=(g>.0)|dal
        P,N,C,F,U,Y,pid,tp,fl=[q[ok] for q in(P,N,C,F,U,Y,pid,tp,fl)]
        P[fl]=P[fl][:,::-1];N[fl]=N[fl][:,::-1];C[fl]=C[fl][:,::-1];F[fl]=F[fl][:,::-1];U[fl]=U[fl][:,::-1]
        # pahlanacak parçalar
        kv=np.full(len(P),9); u,iv=np.unique(pid,return_inverse=True); lo=np.full((len(u),3),1e9);hi=-lo; np.minimum.at(lo,iv,P.min(1)); np.maximum.at(hi,iv,P.max(1)); ez=np.zeros(len(u))
        # parça kalınlığı: yüz çiftleri yerine en küçük yüz kenarı
        e=np.linalg.norm(P[:,[1,2,0]]-P,axis=2).min(1); kn=np.full(len(u),1e9); np.minimum.at(kn,iv,e); kn=kn[iv]; se=SERT[Y]>0
        k=(tp==1)&se&~(F[:,:,0].max(1)>.05); kv[k&(kn>=.3)]=0; kv[k&(kn<.3)&(kn>=.12)]=1; k=(tp==2)&se&(kn>=.12); kv[k]=2
        if az or not ana: kv[:]=9
        if tip=='sur': kv[kv>0]=9
        B=np.zeros(len(P),int); q=kv<9
        if q.any(): r=pah(P[q],C[q],F[q],U[q],Y[q],pid[q],kv[q],[(.042,.6),(.022,.6),(.035,.98)]); P2,C2,F2,U2,Y2,p2,k2,b2=r; lim=np.where(k2==2,.62,.64); N2=puruz(P2,p2,lim); P,N,C,F,U,Y,pid,B=[np.concatenate([a[~q],z]) for a,z in zip((P,N,C,F,U,Y,pid,B),(P2,N2,C2,F2,U2,Y2,p2,b2))]
        A=np.concatenate([P,N,C,F,U,np.repeat(Y[:,None,None],3,1),np.repeat(B[:,None,None],3,1)],2).astype('f8')
        if ana: A=bol(A,2.4 if az else 1.5 if tip=='sur' else 1.15)
        P,N,C,F,U,Y,B=A[...,:3],nrm(A[...,3:6]),A[...,6:9],A[...,9:12],A[...,12:14],A[:,0,14].round().astype(int),A[:,0,15]>.5
        if ana:
            v=np.concatenate([P,N],2).reshape(-1,6); uq,ix,iv=np.unique(np.round(v*[500]*1 if 0 else v*np.array([500]*3+[20]*3)).astype(np.int64),axis=0,return_index=True,return_inverse=True); vp,vn=v[ix,:3],nrm(v[ix,3:]); sc=sahne(P,0. if tip not in('gemi',) else None)
            a1=ortu(sc,vp,vn,40,1.1,.012); a2=ortu(sc,vp,vn,40,6.,.012); ao=(a1*.5+a2*.5)[iv.ravel()].reshape(-1,3); ao=np.clip(ao*1.12,0,1)
            em=F[...,0]>.05; k=np.clip(ao,0,1)**.9; tb=np.array([.40,.36,.37]); m=tb+(1-tb)*k[...,None]; m[em]=1; C=C*m*1.06
            y=P[...,1]; g1=gurultu(P,.9,3.); g2=gurultu(P,2.7,11.); s=(SERT[Y]>0)[:,None]&~em; kir=np.clip(1-y/1.3,0,1)**1.6*(.35+.65*g1)*.34; C=np.where(s[...,None],C*(1-kir[...,None]*np.array([.85,.95,1.1])),C); C=C*np.where(em,1,.92+.10*g1+.08*g2)[...,None]
            w=(B[:,None]&s); C=np.where(w[...,None],np.minimum(C*1.22+.012,1.5),C)
        n=len(P); V=np.concatenate([np.round(P*512)*2,np.round(N*63)*2,np.round(np.sqrt(np.clip(C/1.6,0,1))*127)*2,np.round(F*[100,100,1]),np.round(U*2048),np.repeat(Y[:,None,None],3,1)],2).reshape(-1,15).astype(np.int64)
        UM=16*2048; 
        vq,inv=np.unique(V,axis=0,return_inverse=True); inv=inv.ravel(); 
        if ana: # sadeleştir: düz ve tek renk bölgelerdeki gereksiz üçgenler gider
            at=np.concatenate([vq[:,3:6]/126,vq[:,6:9]/255,vq[:,12:14]/2048,vq[:,9:12]/100],1).astype('f4'); ps0=(vq[:,:3]/1024).astype('f4'); w=np.array(([.35]*3+[.5]*3+[.12]*2+[.5]*3) if az or tip=='sur' else ([.5]*3+[1.]*3+[.5]*2+[1.]*3),'f4'); ds=np.zeros(len(inv),'u4'); k=sade(ds,inv.astype('u4'),ps0,at,w,int(len(inv)*(.36 if az else .3 if tip=='sur' else .45))//3*3,.09 if az else .04 if tip=='sur' else .012); inv=ds[:k].astype(np.int64); kul=np.unique(inv); mp=np.zeros(len(vq),np.int64); mp[kul]=np.arange(len(kul)); vq=vq[kul]; inv=mp[inv]
        # köşe sırası: ilk kullanıma göre (önbellek + sıkıştırma)
        fst=np.full(len(vq),1<<60); np.minimum.at(fst,inv,np.arange(len(inv))); od=np.argsort(fst); rk=np.empty_like(od); rk[od]=np.arange(len(od)); vq=vq[od]; inv=rk[inv]
        s=max(1e-6,np.abs(vq[:,:3]).max()/1024); us=max(1e-6,np.abs(vq[:,12:14]).max()/2048)
        def fark(a,b16): # sütun sütun fark + bayt ayırma: gzip çok daha iyi sıkıştırır
            o=b''
            for k in range(a.shape[1]):
                d=np.diff(a[:,k],prepend=0); u=(d%(65536 if b16 else 256)).astype('<u2' if b16 else 'u1')
                o+=u.tobytes() if not b16 else (u&255).astype('u1').tobytes()+(u>>8).astype('u1').tobytes()
            return o
        q=np.round(vq[:,:3]/1024/s*32767).astype(np.int64) if s>31 else np.round(vq[:,:3]/2).astype(np.int64); ps=s/32767 if s>31 else 1/512
        u2=np.round(vq[:,12:14]/2048/us*32767).astype(np.int64) if us>31 else np.round(vq[:,12:14]/2).astype(np.int64); u_s=us/32767 if us>31 else 1/1024
        n0=len(inv)
        if ana and n0>1800: # uzaktan bakış: aynı köşelerle seyrek ikinci dizin
            at=np.concatenate([vq[:,3:6]/126,vq[:,6:9]/255,vq[:,12:14]/2048,vq[:,9:12]/100],1).astype('f4'); T3=inv.reshape(-1,3); sl=vq[T3,10].max(1)>0; kx=np.floor(vq[T3,0].mean(1)/1024*9).astype(int)+np.floor(vq[T3,2].mean(1)/1024*9).astype(int); i1=T3[~sl|(kx%5<2)].ravel(); ds=np.zeros(n0,'u4'); k=sade(ds,i1.astype('u4'),(vq[:,:3]/1024).astype('f4'),at,np.array([.18]*3+[.25]*3+[.04]*2+[.3]*3,'f4'),int(n0*.3)//3*3,.30 if az else .11); inv=np.concatenate([inv,ds[:k].astype(np.int64)])
        R.append(dict(v=len(vq),i=len(inv),a=n0,s=ps,us=u_s)); I=inv; yeni=np.maximum.accumulate(np.r_[-1,I[:-1]])+1-I  # yeni köşe → 0
        g=(yeni%(1<<24)).astype('<u4'); ib=b''.join(((g>>(8*k))&255).astype('u1').tobytes() for k in range(3))
        ins.append(fark(q,1)+fark(vq[:,3:6],0)+fark(vq[:,6:9],0)+vq[:,14].astype('u1').tobytes()+fark(np.clip(vq[:,9:12],0,255),0)+fark(u2,1)+ib)
    h=json.dumps(dict(P=R,meta=H['meta']),separators=(',',':')).encode(); h+=b' '*((-len(h))%4); z=gzip.compress(struct.pack('<I',len(h))+h+b''.join(ins),9,mtime=0); open(CIK+id+'.y','wb').write(z)
    print(id,H['P'][0],'→',R[0]['a']//3,'/',(R[0]['i']-R[0]['a'])//3,'üçgen',R[0]['v'],'köşe',len(z)//1024,'KB',round(time.time()-t0,1),'sn',flush=True)
if __name__=='__main__':
    L=sys.argv[1:]
    if L[0]=='hepsi': i,m=int(L[1]),int(L[2]); q=sorted(f[:-5] for f in os.listdir(HAM) if f.endswith('.json')); L=[x for j,x in enumerate(q) if j%m==i]
    for x in L:
        try: pisir(x)
        except Exception as e: import traceback; print('HATA',x,e); traceback.print_exc()
