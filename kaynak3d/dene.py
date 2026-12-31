import asyncio,sys,json
from playwright.async_api import async_playwright
async def m():
    out,w,h,L=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); p=await b.new_page(viewport={'width':w,'height':h}); p.on('console',lambda m:print('C',m.text[:1500]) if m.type in('error','warning') and 'ReadPix' not in m.text else None); p.on('pageerror',lambda e:print('HATA',e))
        await p.route('**/bos.html',lambda r:r.fulfill(content_type='text/html',body='<style>*{margin:0}canvas{width:100vw;height:100vh;display:block}</style><canvas id=c></canvas><script src=dene.js></script>')); await p.goto('http://127.0.0.1:8140/bos.html'); print(await p.evaluate('L=>D.dene(document.getElementById("c"),L)',json.loads(L))); await p.screenshot(path=out,timeout=100000)
asyncio.run(m())
