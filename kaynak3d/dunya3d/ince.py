import json,sys,numpy as np,os,glob
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components as cc
CT={5120:'i1',5121:'u1',5122:'i2',5123:'u2',5125:'u4',5126:'f4'}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def ac(g,B,i):
    a=g['accessors'][i]; v=g['bufferViews'][a['bufferView']]; n=NC[a['type']]; t=np.dtype('<'+CT[a['componentType']]); o=v.get('byteOffset',0)+a.get('byteOffset',0); st=v.get('byteStride',0)
    b=B[v['buffer']]
    if st and st!=n*t.itemsize: return np.stack([np.frombuffer(b,t,n,o+k*st) for k in range(a['count'])])
    return np.frombuffer(b,t,n*a['count'],o).reshape(-1,n)
def oku(f):
    g=json.load(open(f)); d=os.path.dirname(f); B=[open(os.path.join(d,b['uri']),'rb').read() for b in g['buffers']]; L=[]
    def don(ni,M):
        n=g['nodes'][ni]; m=np.eye(4)
        if 'matrix' in n: m=np.array(n['matrix']).reshape(4,4).T
        else:
            if 'scale' in n: m=np.diag(n['scale']+[1])@m
            if 'rotation' in n:
                x,y,z,w=n['rotation']; m=np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w),0],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w),0],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y),0],[0,0,0,1]])@m
            if 'translation' in n: t=np.eye(4); t[:3,3]=n['translation']; m=t@m
        M=M@m
        if 'mesh' in n:
            for p in g['meshes'][n['mesh']]['primitives']:
                A=p['attributes']; P=ac(g,B,A['POSITION']).astype('f8'); P=P@M[:3,:3].T+M[:3,3]; N=ac(g,B,A['NORMAL'])@np.linalg.inv(M[:3,:3]); N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
                L.append(dict(ad=n.get('name',''),mat=g['materials'][p['material']],P=P,N=N,U=ac(g,B,A['TEXCOORD_0']).astype('f8'),I=ac(g,B,p['indices']).reshape(-1,3).astype('i8')))
        for c in n.get('children',[]): don(c,M)
    for r in g['scenes'][0]['nodes']: don(r,np.eye(4))
    return g,L
def parca(I,n):
    e=np.concatenate([I[:,:2],I[:,1:]]); return cc(coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(n,n)),directed=False)
if __name__=='__main__':
    for f in sys.argv[1:]:
        g,L=oku(f); print('##',f.split('/')[-1])
        for m in L:
            k,_=parca(m['I'],len(m['P'])); lo,hi=m['P'].min(0),m['P'].max(0); print('  ',m['ad'],m['mat']['name'],m['mat'].get('alphaMode','-'),'üçgen',len(m['I']),'parça',k,'boy',np.round(hi-lo,1),[g['images'][g['textures'][m['mat']['pbrMetallicRoughness']['baseColorTexture']['index']]['source']]['uri']])
