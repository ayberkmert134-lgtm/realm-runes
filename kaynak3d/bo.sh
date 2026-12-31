# canlı oyunun 3D sayfası: oyun3d.html + oyun3d.js (canlı index.html'den türetilir)
V=$(cat *.js out/*.webp out/*.bin out/*.mp3 /home/claude/on/out/index.html | md5sum | cut -c1-7)
npx esbuild oyun.js --bundle --minify --format=iife --global-name=Oyun3D --loader:.webp=dataurl --define:SURUM="\"$V\"" --outfile=out/oyun3d.js --log-level=error || exit 1
python3 - "$V" <<'P'
import sys
v=sys.argv[1]; t=open('/home/claude/on/out/index.html').read(); a='"view","sound"'; assert t.count(a)==1
t=t.replace(a,'"view","oyun3d","sound"').replace('<title>','<meta name="robots" content="noindex"><title>3D · ',1)
open('out/oyun3d.html','w').write(t)
P
echo "oyun3d $V"

Y=/home/claude/k3/yayin; mkdir -p $Y; rsync -a --delete /home/claude/on/out/ $Y/ 2>/dev/null || { rm -rf $Y; cp -r /home/claude/on/out $Y; }
cp out/oyun3d.* out/*.webp out/*.bin out/*.mp3 $Y/; mkdir -p $Y/en; ls $Y | wc -l
