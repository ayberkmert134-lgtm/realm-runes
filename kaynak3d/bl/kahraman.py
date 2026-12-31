# kahraman gövdeleri ve eşyalar: ışın gölgesi (AO) + kenar aşınması; geometri aynı kalır
import sys,glob,os; sys.path.insert(0,'/home/claude/k3/bl')
from canavar import *
def pis(y,cik):
    bas,H,D,gz=oku(y); s=H['s']; P=D['p'].reshape(-1,4)[:,:3]/65535*s+np.array(H['lo']); NM=D['nm'].reshape(-1,4); N=nrm(NM[:,:3]/127.); M=NM[:,3]; C=D['c'].reshape(-1,4).astype(float); F=D['ix'].reshape(-1,3).astype(int); ad=os.path.basename(y)[:-4]; gov='gr' in H; S=np.ascontiguousarray
    # kapalı görünen parçalar gölge atmaz: miğferli saç ayrı hesaplanır
    if gov:
        t=np.arange(len(F))*3; al=np.ones(len(F),bool); a=H['gr'].get('sacm'); 
        if a: al=~((t>=a[0])&(t<a[0]+a[1]))
        # göz yuvası gölgesi yumuşak kalsın: kirpik/kaş ışın kesmez
        ince=(M[F[:,0]]==14); G=F[al]
    else: G=F
    sc=sahne(S(P[G])); k=.55 if not gov else .45; ao=ortu(sc,P,N,72,.05 if gov else .07*min(s,1.4),.003)*.45+ortu(sc,P,N,72,k,.004)*.55
    kom=sp.csr_matrix((np.ones(6*len(F)),(np.r_[F[:,0],F[:,1],F[:,2],F[:,1],F[:,2],F[:,0]],np.r_[F[:,1],F[:,2],F[:,0],F[:,0],F[:,1],F[:,2]])),(len(P),)*2); kom.data[:]=1; der=np.maximum(np.asarray(kom.sum(1)).ravel(),1); ao=np.clip(ao*1.25,.05,1); ao=ao*.6+(kom@ao/der)*.4
    if gov: ao=np.where(M==12,.45+.55*ao,np.where(M==15,.8+.2*ao,np.where(M==14,.35+.65*ao,ao)))
    else:
        # kenar aşınması: dış bükey kenar parlar, oyuk kararır (aynı yerdeki köşeler birlikte)
        pg=np.unique(np.round(P*9000/s).astype(int),axis=0,return_inverse=True)[1].ravel(); m=pg.max()+1; o=np.zeros((m,3)); np.add.at(o,pg,N); c=np.bincount(pg); o=nrm(o/c[:,None]); Q=np.zeros((m,3)); np.add.at(Q,pg,P); Q/=c[:,None]; f=pg[F]; k2=sp.csr_matrix((np.ones(6*len(f)),(np.r_[f[:,0],f[:,1],f[:,2],f[:,1],f[:,2],f[:,0]],np.r_[f[:,1],f[:,2],f[:,0],f[:,0],f[:,1],f[:,2]])),(m,m)); k2.data[:]=1; d2=np.maximum(np.asarray(k2.sum(1)).ravel(),1); L=np.linalg.norm(Q[f[:,1]]-Q[f[:,0]],axis=1).mean(); cv=((Q-(k2@Q)/d2[:,None])*o).sum(1)/L; cv=cv[pg]
        kv=np.where(np.isin(M,(8,9)),1.5,.9); C[:,:3]=np.clip(C[:,:3]*np.clip(1+cv*kv,.68,1.4)[:,None]**.5,0,255)
    C[:,3]=np.clip(ao,0,1)*255; D['c']=np.round(C).astype('u1').ravel(); yaz(cik,bas,H,D,gz); print(ad,len(F),'ao',round(float(ao.mean()),2),os.path.getsize(cik)//1024,'KB',flush=True)
if __name__=='__main__':
    for y in sys.argv[1:]: pis(y,'/home/claude/k3/out/'+os.path.basename(y))
