import json,numpy as np,base64,os,sys
D='/home/claude/dis/koykit/glTF/'; CT={5126:'f4',5123:'u2',5121:'u1',5125:'u4'}; NC=dict(SCALAR=1,VEC2=2,VEC3=3,VEC4=4,MAT4=16)
def q2m(q): x,y,z,w=q; return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def oku(n):
    J=json.load(open(D+n+'.gltf')); B=[open(D+b['uri'],'rb').read() for b in J['buffers']]
    def acc(i): a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); c=NC[a['type']]; st=v.get('byteStride',0); t=np.dtype(CT[a['componentType']]); b=B[v['buffer']]
    def acc(i):
        a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); c=NC[a['type']]; t=np.dtype(CT[a['componentType']]); st=v.get('byteStride') or t.itemsize*c; b=B[v['buffer']]
        r=np.lib.stride_tricks.as_strided(np.frombuffer(b,'u1',offset=o)[:st*(a['count']-1)+t.itemsize*c],shape=(a['count'],t.itemsize*c),strides=(st,1)).copy(); x=r.view(t).reshape(-1,c).astype(float); return x/np.iinfo(t).max if a.get('normalized') else x
    out=[]
    def walk(i,M):
        nd=J['nodes'][i]; m=np.eye(4)
        if 'matrix' in nd: m=np.array(nd['matrix']).reshape(4,4).T
        else: m[:3,:3]=q2m(nd.get('rotation',(0,0,0,1)))*np.array(nd.get('scale',(1,1,1))); m[:3,3]=nd.get('translation',(0,0,0))
        M=M@m
        if 'mesh' in nd:
            for p in J['meshes'][nd['mesh']]['primitives']:
                A=p['attributes']; v=acc(A['POSITION']); nn=acc(A['NORMAL']); uv=acc(A['TEXCOORD_0']); f=acc(p['indices']).astype(int).reshape(-1,3); v=(M@np.c_[v,np.ones(len(v))].T).T[:,:3]; nn=(np.linalg.inv(M[:3,:3]).T@nn.T).T; nn/=np.linalg.norm(nn,axis=1,keepdims=True)+1e-9; mt=J['materials'][p['material']]['name'] if 'material' in p else '-'; out.append((mt,v,nn,uv,f,acc(A['COLOR_0']) if 'COLOR_0' in A else None))
        for c in nd.get('children',[]): walk(c,M)
    for r in J['scenes'][J.get('scene',0)]['nodes']: walk(r,np.eye(4))
    return out
if __name__=='__main__':
    for n in sorted(x[:-5] for x in os.listdir(D) if x.endswith('.gltf')):
        P=oku(n); v=np.concatenate([p[1] for p in P]); print(n,sum(len(p[4]) for p in P),v.min(0).round(2).tolist(),v.max(0).round(2).tolist(),{p[0].replace('MI_',''):len(p[4]) for p in P})
