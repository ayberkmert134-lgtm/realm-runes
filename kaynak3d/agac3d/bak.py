import asyncio,sys,json
from playwright.async_api import async_playwright
async def m():
    out,L,cols,cell,el=sys.argv[1],json.loads(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),float(sys.argv[5])
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); p=await b.new_page(viewport={'width':cols*cell,'height':-(-len(L)//cols)*cell})
        p.on('console',lambda m:print(m.text[:200]) if m.type=='error' else None); await p.route('**/v.html',lambda r:r.fulfill(content_type='text/html',body='<style>*{margin:0}</style><body><script src=/bak.js></script>')); await p.goto('http://127.0.0.1:8141/v.html'); await p.evaluate('([L,c,s,e])=>go(L,c,s,e)',[L,cols,cell,el]); await p.screenshot(path=out,timeout=90000)
asyncio.run(m())
