import json,sys,subprocess
ks=sys.argv[3].split(','); cl=[c.split(':') for c in sys.argv[4].split(',')]; dy=float(sys.argv[5]) if len(sys.argv)>5 else 2.6; m=[]; n=len(cl)*len(ks)
TS=[.8,1,1.6,1,2,1.6,2,1,3,1.5,1.6,2.6]
i=0
for r in range(int(sys.argv[2])): pass
W=int(sys.argv[2])
for k in ks:
    for c in cl:
        m.append(dict(f='u'+k,x=(i%W-(W-1)/2)*dy*.8,z=(i//W)*dy,a=.55,k=c[0],t=float(c[1]),ts=TS,c=[[.25,.43,.62],[.12,.56,.55],[.31,.54,.23]][int(k[0])])); i+=1
R=(n-1)//W+1; cz=(R-1)*dy/2; d=max(W*dy*.8/.95,R*dy*1.15)*1.12
print(subprocess.run(['python3','dene.py',sys.argv[1],'1500',str(int(1500*min(1,.42*R/W*2.1+.12))),json.dumps(dict(m=m,c=[0,1+d*.38,cz+d*.92,0,.9,cz]))],capture_output=True,text=True).stdout[-900:])
