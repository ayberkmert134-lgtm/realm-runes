import json,numpy as np,os
D='/home/claude/dis/ual/glTF/'; J=json.load(open(D+'AnimationLibrary_Godot_Standard.gltf')); B=open(D+J['buffers'][0]['uri'],'rb').read(); CT={5126:'f4',5123:'u2',5121:'u1',5125:'u4'}; NC=dict(SCALAR=1,VEC3=3,VEC4=4,MAT4=16)
def acc(i): a=J['accessors'][i]; v=J['bufferViews'][a['bufferView']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); n=NC[a['type']]; return np.frombuffer(B,CT[a['componentType']],a['count']*n,o).reshape(a['count'],n).astype(float)
sk=J['skins'][0]; JN=sk['joints']; IB=acc(sk['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1); NM=[J['nodes'][j]['name'] for j in JN]; PA={c:i for i,n in enumerate(J['nodes']) for c in n.get('children',[])}
def q2m(q): x,y,z,w=q/np.linalg.norm(q); return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
AN={a['name']:a for a in J['animations']}
def dur(n): return max(J['accessors'][s['input']]['max'][0] for s in AN[n]['samplers'])
_c={}
def tracks(n):
    if n not in _c: a=AN[n]; _c[n]={(c['target']['node'],c['target']['path']):(acc(a['samplers'][c['sampler']]['input'])[:,0],acc(a['samplers'][c['sampler']]['output'])) for c in a['channels']}
    return _c[n]
def pose(n,t): # -> {eklem adı: 4x4 dünya}
    T=tracks(n) if n else {}; L={}
    for i,nd in enumerate(J['nodes']):
        tr=np.array(nd.get('translation',(0,0,0)),float); ro=np.array(nd.get('rotation',(0,0,0,1)),float); sc=np.array(nd.get('scale',(1,1,1)),float)
        for p in('translation','rotation'):
            k=T.get((i,p))
            if k:
                x,y=k; j=np.clip(np.searchsorted(x,t),1,len(x)-1) if len(x)>1 else 0
                if len(x)==1: v=y[0]
                else:
                    u=np.clip((t-x[j-1])/(x[j]-x[j-1]+1e-9),0,1); a,b=y[j-1],y[j]; b=-b if p=='rotation' and a@b<0 else b; v=a*(1-u)+b*u
                if p=='translation': tr=v
                else: ro=v
        M=np.eye(4); M[:3,:3]=q2m(ro)*sc; M[:3,3]=tr; L[i]=M
    G={}
    def g(i):
        if i not in G: G[i]=(g(PA[i])@L[i]) if i in PA else L[i]
        return G[i]
    return {NM[k]:g(j) for k,j in enumerate(JN)}
BIND={n:np.linalg.inv(IB[i]) for i,n in enumerate(NM)}
if __name__=='__main__':
    for n in NM: print(n,BIND[n][:3,3].round(3),NM[JN.index(PA[JN[NM.index(n)]])] if PA.get(JN[NM.index(n)]) in JN else None)
    for a in('Idle_Loop','Walk_Loop','Jog_Fwd_Loop','Sprint_Loop','Sword_Idle','Sword_Attack','Hit_Chest','Death01','Spell_Simple_Shoot','Pistol_Aim_Neutral'):
        d=dur(a); P=[pose(a,t) for t in np.linspace(0,d,7)]; print(a,round(d,2),'el',[p['hand_r'][:3,3].round(2).tolist() for p in P] if 'hand_r' in NM else '')
