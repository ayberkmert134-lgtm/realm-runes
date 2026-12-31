# 3B sayfayı yalnız bu depodan derler: bash kaynak3d/otomatik/derle.sh   (çıktı: oyun3d.js, oyun3d.html, savas3.js, en/savas3.js)
set -e; D=$(cd "$(dirname "$0")/../.." && pwd); W=${W:-/tmp/k3derle}; mkdir -p "$W"; rm -f "$W"/*.js; cp "$D"/kaynak3d/*.js "$W"/; cd "$W"
[ -f package.json ] || echo '{"private":true}' > package.json; [ -d node_modules/three ] && [ -d node_modules/esbuild ] || npm i --silent three@0.188.0 esbuild@0.28.2
V=$(cat *.js "$D"/index.html "$D"/*.ktx2 "$D"/*.bin "$D"/*.webp "$D"/ses.mp3 | md5sum | cut -c1-7)
npx esbuild oyun.js --bundle --minify --format=iife --global-name=Oyun3D --loader:.webp=dataurl --define:import.meta.url=location.href --define:SURUM="\"$V\"" --outfile="$D/oyun3d.js" --log-level=error
awk "/^python3 - .*<<'P'/{f=1;next} /^P\$/{f=0} f" "$D/kaynak3d/bo.sh" | sed "s#/home/claude/on/out#$D#g; s#'out/#'$D/#g" > "$W/sayfa.py"; python3 -I "$W/sayfa.py" "$V"; node --check "$D/oyun3d.js"; echo "derlendi $V"
