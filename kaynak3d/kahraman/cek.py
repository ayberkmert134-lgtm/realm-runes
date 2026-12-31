import asyncio,sys
from playwright.async_api import async_playwright
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        for i in range(1,len(sys.argv),3):
            o,wh,q=sys.argv[i:i+3]; w,h=map(int,wh.split('x')); g=await b.new_page(viewport={'width':w,'height':h}); g.on('console',lambda m:print(m.text[:300]) if 'GL Driver' not in m.text else None)
            await g.goto('http://127.0.0.1:8142/sayfa.html?'+q); await g.wait_for_function("document.title==='ok'||document.title==='hata'",timeout=60000); await g.screenshot(path=o)
asyncio.run(m())
