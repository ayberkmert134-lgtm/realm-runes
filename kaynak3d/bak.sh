# yapı bakıcısı: bash bak.sh çıktı.png WxH 'id,id,…' [uzaklık eğim açı]
cd /home/claude/k3; npx esbuild bl/bak.js --bundle --minify --format=iife --global-name=Bak --loader:.webp=dataurl --define:import.meta.url=location.href --define:SURUM='"b"' --outfile=out/bak.js --log-level=error && timeout 90 python3 - "$@" <<'P'
import sys,asyncio
from playwright.async_api import async_playwright
async def m():
    o,wh,ids=sys.argv[1:4]; w,h=map(int,wh.split('x')); a=','.join(sys.argv[4:]) 
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); p=await b.new_page(viewport={'width':w,'height':h}); p.on('pageerror',lambda e:print('HATA',str(e)[:300])); p.on('console',lambda m:print(m.text[:200]) if m.type=='error' else None)
        await p.route('**/bos.html',lambda r:r.fulfill(content_type='text/html',body='<style>*{margin:0}</style><script src=bak.js></script>')); await p.goto('http://127.0.0.1:8140/bos.html'); await p.evaluate(f"Bak.ac('{ids}'.split(','){','+a if a else ''})"); await p.screenshot(path=o,timeout=60000)
asyncio.run(m())
P
rm -f out/bak.js
