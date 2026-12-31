# bash kg.sh çıktı GxY 'sorgu' ... → deneme görüntüsü
cd /home/claude/k3; npx esbuild kg.js --bundle --format=iife --define:import.meta.url=location.href --outfile=out/kg.js --log-level=error || exit 1; echo '<!doctype html><meta charset=utf-8><body><script src=kg.js></script>' > out/kg.html
python3 - "$@" <<'P'
import sys
s=open('/home/claude/k3/kahraman/cek.py').read().replace('http://127.0.0.1:8142/sayfa.html?','http://127.0.0.1:8140/kg.html?'); open('/tmp/kgc.py','w').write(s)
P
timeout 110 python3 /tmp/kgc.py "$@"
