import asyncio,sys
from playwright.async_api import async_playwright
from PIL import Image
async def m():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); p=await b.new_page(viewport={'width':390,'height':780},device_scale_factor=1,has_touch=True,is_mobile=True); p.on('console',lambda m:print('C',m.text[:600]) if m.type=='error' else None); p.on('pageerror',lambda e:print('HATA',e,(e.stack or '')[:600])); I=[]
        async def cek(): await p.screenshot(path='_p.png',timeout=60000); I.append(Image.open('_p.png').convert('RGB'))
        await p.goto('http://127.0.0.1:8140/3d.html'); await p.wait_for_function('window.RR3',timeout=60000); await p.wait_for_timeout(9000); await cek()
        for a in sys.argv[2:]:
            if a.startswith('js:'): print(await p.evaluate(a[3:]))
            elif a.startswith('w:'): await p.wait_for_timeout(int(a[2:]))
            elif a=='cek': await cek()
            else: await p.click(a,timeout=30000)
        o=Image.new('RGB',(390*len(I),780)); [o.paste(i,(390*k,0)) for k,i in enumerate(I)]; o.save(sys.argv[1])
asyncio.run(m())
