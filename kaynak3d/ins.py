import asyncio
from playwright.async_api import async_playwright
async def m():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        x=await b.new_context(viewport={'width':320,'height':600},has_touch=True); await x.route('**/*google*/**',lambda r:r.abort()); await x.route('**/*gstatic*/**',lambda r:r.abort()); p=await x.new_page(); p.on('pageerror',lambda e:print('HATA',e))
        await p.add_init_script("const f=window.setTimeout;window.setTimeout=(a,t,...r)=>f(a,t===2600?9000:t,...r)")
        await p.goto('http://127.0.0.1:8140/3d.html'); await p.wait_for_selector('#yk',state='detached',timeout=60000); await p.wait_for_timeout(4000); await p.touchscreen.tap(160,250); await p.wait_for_timeout(3000)
        await p.evaluate("document.querySelector('#ad button[data-d=\"1\"]').click()"); await p.wait_for_timeout(5000); print(await p.inner_text('#ad .k')); await p.screenshot(path='a.png',timeout=60000); await p.wait_for_timeout(9000); print(await p.inner_text('#ad .k'))
asyncio.run(m())
