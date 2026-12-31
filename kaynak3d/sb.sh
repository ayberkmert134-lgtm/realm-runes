# bash sb.sh çıktı 'sorgu'
cd /home/claude/k3; bash sunucu.sh >/dev/null; npx esbuild sb.js --bundle --format=iife --define:import.meta.url=location.href --outfile=out/sb.js --log-level=error || exit 1; echo '<!doctype html><meta charset=utf-8><body><script src=sb.js></script>' > out/sb.html
timeout 112 python3 - "$1" "$2" <<'P'
import sys,asyncio
sys.path.insert(0,'/home/claude/k3'); from dene import *
async def m():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=ARG); p=await b.new_page(viewport={'width':1600,'height':1000}); L=[]; p.on('console',lambda m:L.append(m.text)); p.on('pageerror',lambda e:L.append(str(e))); await p.goto('http://127.0.0.1:8140/sb.html?'+sys.argv[2])
        for i in range(200):
            await asyncio.sleep(.5); t=await p.title()
            if t[:4] in('bitt','hata'): break
        print(t[:600],L[:9]); await (await p.query_selector('canvas')).screenshot(path=sys.argv[1])
asyncio.run(m())
P
rm -f out/sb.js out/sb.html
