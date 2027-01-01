# canlı oyunun 3D sayfası: oyun3d.html + oyun3d.js (canlı index.html'den türetilir)
V=$(cat *.js out/*.ktx2 out/y/*.y out/*.webp out/*.bin out/*.mp3 /home/claude/on/out/index.html | md5sum | cut -c1-7)
npx esbuild oyun.js --bundle --minify --format=iife --global-name=Oyun3D --loader:.webp=dataurl --define:import.meta.url=location.href --define:SURUM="\"$V\"" --outfile=out/oyun3d.js --log-level=error || exit 1
python3 - "$V" <<'P'
import sys,os
os.makedirs('out/en',exist_ok=True)
v=sys.argv[1]; t=open('/home/claude/on/out/index.html').read(); a='"view","sound"'; assert t.count(a)==1
b='"battle","setui"'; assert t.count(b)==1; c='"battle":1'; assert t.count(c)==1
t=t.replace(b,'"savas3","setui"').replace(c,'"battle":1,"savas3":1')
for d in ('','en/'):
    q=open('/home/claude/on/out/'+d+'battle.js').read()
    def r(x,y):
        global q
        assert q.count(x)==1,(d,q.count(x),x); q=q.replace(x,y)
    r("function paint() {","let s3 = 0, bek = 0; function paint() { if (s3) return window.R3.SV.ciz({ B, W, H, d, g });")
    r("box.hidden = false; BT.on = true; start(r); };","box.hidden = false; BT.on = true; const R3 = window.R3, bf = box.querySelector('.bf'); if (!s3 && R3 && R3.K && !R3.hata) { bek = 1; start(r); bf.classList.add('bek3'); const b0 = B; R3.savasAc(B, bf, cv).then(k => { bf.classList.remove('bek3'); bek = 0; if (!BT.on || B !== b0) return; if (k) { R3.savasGir(bf, cv); s3 = 1; } }); } else start(r); };")
    r("BT.close = function () { BT.on = false;","BT.close = function () { BT.on = false; if (s3) { s3 = 0; window.R3.savasCik(); }")
    r("BT.frame = function (ts) { if (!BT.on || !B) return;","BT.frame = function (ts) { if (!BT.on || !B || bek) return;")
    open('out/'+d+'savas3.js','w').write(q)
assert t.count('manifest.webmanifest')==1; t=t.replace('manifest.webmanifest','manifest3d.webmanifest'); import json; m=json.load(open('/home/claude/on/out/manifest.webmanifest')); m.update(name='Realm & Runes 3D',short_name='Realm 3D',start_url='oyun3d.html',id='oyun3d.html'); json.dump(m,open('out/manifest3d.webmanifest','w'),ensure_ascii=False)
t=t.replace(a,'"view","oyun3d","sound"').replace('<title>','<meta name="robots" content="noindex"><title>3D · ',1)
open('out/oyun3d.html','w').write(t)
P
echo "oyun3d $V"

Y=/home/claude/k3/yayin; mkdir -p $Y; rsync -a --delete /home/claude/on/out/ $Y/ 2>/dev/null || { rm -rf $Y; cp -r /home/claude/on/out $Y; }
cp out/en/savas3.js $Y/en/ 2>/dev/null; cp out/manifest3d.webmanifest out/savas3.js out/oyun3d.* out/*.ktx2 out/*.webp out/*.bin out/*.mp3 $Y/; cp -r out/efk out/jolt out/y out/basis $Y/; ls $Y | wc -l
