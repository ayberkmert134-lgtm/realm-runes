# birlik bakıcısı: bash brm.sh çıktı.png WxH klasör 'u0inf,u0arc' [uzaklık kademe]
cd /home/claude/k3; npx esbuild bl/brm.js --bundle --minify --format=iife --global-name=Brm --define:import.meta.url=location.href --outfile=/tmp/brm.js --log-level=error && timeout 90 python3 - "$@" <<'P'
import sys,asyncio
from playwright.async_api import async_playwright
async def m():
    o,wh,kl,ids=sys.argv[1:5]; w,h=map(int,wh.split('x')); a=','.join(sys.argv[5:])
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); p=await b.new_page(viewport={'width':w,'height':h}); p.on('pageerror',lambda e:print('HATA',str(e)[:300])); p.on('console',lambda m:print(m.text[:200]) if m.type=='error' else None)
        async def f(r):
            u=r.request.url.split('/')[-1].split('?')[0]
            if u=='bos.html': await r.fulfill(content_type='text/html',body='<style>*{margin:0}</style><script src=brm.js></script>')
            elif u=='brm.js': await r.fulfill(path='/tmp/brm.js')
            else:
                import os; q=kl+'/'+u; await r.fulfill(path=q if os.path.exists(q) else '/home/claude/k3/out/'+('basis/' if 'basis_' in u else '')+u)
        await p.route('**/*',f); await p.goto('http://127.0.0.1:8140/bos.html'); await p.evaluate(f"Brm.ac('{ids}'.split(','){','+a if a else ''})"); await p.screenshot(path=o,timeout=60000)
asyncio.run(m())
P
