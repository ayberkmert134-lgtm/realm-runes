# python3 cev.py < "tr<TAB>en" satırları; 'S:' ile başlayan sunucu sözlüğüne de girer
import sys
R=[l.rstrip('\n') for l in sys.stdin if l.strip()]; S=[l[2:] for l in R if l.startswith('S:')]; A=[l[2:] if l.startswith('S:') else l for l in R]
for p,L in (('dil/sunucu.txt',S),('dil/ek.txt',A)):
    t=open(p).read().rstrip('\n').split('\n'); v={x.split('\t')[0] for x in t}; open(p,'w').write('\n'.join(t+[x for x in L if x.split('\t')[0] not in v])+'\n')
