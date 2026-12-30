import asyncio
from playwright.async_api import async_playwright
from PIL import Image
async def m():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); I=[]
        for w,h in((360,740),):
            x=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=1.5,has_touch=True); await x.route('**/*google*/**',lambda r:r.abort()); await x.route('**/*gstatic*/**',lambda r:r.abort()); p=await x.new_page(); p.on('pageerror',lambda e:print('HATA',e)); p.on('console',lambda m:print('C',m.text[:300]) if m.type=='error' and 'ERR_FAILED' not in m.text else None)
            await p.goto('http://127.0.0.1:8140/3d.html'); await p.wait_for_selector('#yk',state='detached',timeout=60000); await p.wait_for_timeout(9000); await p.screenshot(path='_s.png',timeout=90000); I.append(Image.open('_s.png').convert('RGB').resize((w*3//2,h*3//2)))
            await p.touchscreen.tap(w/2,h*.42); await p.wait_for_timeout(9000); await p.screenshot(path='_s.png',timeout=90000); I.append(Image.open('_s.png').convert('RGB').resize((w*3//2,h*3//2))); print(await p.evaluate("[document.querySelector('#ad .k').textContent,document.querySelector('#ad').className]"))
            await p.click('#ad button[data-d="1"]',timeout=60000); await p.wait_for_timeout(500); await p.wait_for_timeout(1200); await p.screenshot(path='_s.png',timeout=90000); I.append(Image.open('_s.png').convert('RGB').resize((w*3//2,h*3//2))); await p.wait_for_timeout(4000); await p.click('#tr button:nth-child(2)'); await p.click('#gn button:nth-child(2)'); await p.wait_for_timeout(9000); await p.screenshot(path='_s.png',timeout=90000); I.append(Image.open('_s.png').convert('RGB').resize((w*3//2,h*3//2)))
        W=sum(i.width for i in I); o=Image.new('RGB',(W,max(i.height for i in I))); X=0
        for i in I: o.paste(i,(X,0)); X+=i.width
        o.save('a.png')
asyncio.run(m())
