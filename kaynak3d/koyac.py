# deneme sunucusunda köyü geliştirir: python3 koyac.py [seviye]
from dene import *
S=int(sys.argv[1]) if len(sys.argv)>1 else 10
i=sql("select id from rr.docs where col='villages' order by v limit 1")[0]['id']; d=doc('villages',i)
for k in 'main palace acad treas embassy market smith barr stab work ware gran tower cranny rally wall harbor'.split(): d['l'][k]=S
for k in range(9): d['l'][f'f{k}']=S
d['r']=[12000,12000,12000,7000,5000]; d['u']=[60,40,30,20,2,2,0,0,0]; put('villages',i,d); print(i)
