# python3 not.py no ad ad_en  < satırlar "tr<TAB>en"; yeni sürüm notu
import json,sys
p='/home/claude/realm-runes/notlar.json'; L=json.load(open(p)); R=[l.rstrip('\n').split('\t') for l in sys.stdin if l.strip()]; no=int(sys.argv[1]); L=[x for x in L if x['no']!=no]
L.insert(0,{"no":no,"t":"2027-01-01","ad":sys.argv[2],"ad_en":sys.argv[3],"y":[r[0] for r in R if r[0][0]!='!'],"y_en":[r[1] for r in R if r[0][0]!='!'],"d":[r[0][1:] for r in R if r[0][0]=='!'],"d_en":[r[1] for r in R if r[0][0]=='!']})
for q in (p,'/home/claude/on/web/pub/notlar.json','/home/claude/on/out/notlar.json'): json.dump(L,open(q,'w'),ensure_ascii=False,indent=1)
