import asyncio
from playwright.async_api import async_playwright
async def m():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); p=await b.new_page(viewport={'width':300,'height':560}); p.on('console',lambda m:print('C',m.text[:400]) if m.type=='error' else None); p.on('pageerror',lambda e:print('HATA',e,(e.stack or '')[:500]))
        await p.goto('http://127.0.0.1:8140/3d.html'); await p.wait_for_function('window.RR3',timeout=60000); await p.click('#bs button:nth-child(2)',timeout=40000); await p.wait_for_timeout(3000)
        print(await p.evaluate("""async()=>{const {H,K}=RR3,S=Koy3D.Ses,c=S.cal,N={};S.cal=(k,v,...a)=>{N[k]=(N[k]||0)+1;N['v_'+k]=Math.max(N['v_'+k]||0,+(v??1).toFixed(2));return c(k,v,...a)};K.re.render=()=>{};let T=50;H.gonder('b1');const run=async s=>{for(let i=0;i<s*20;i++){T+=.05;H.kare(.05,T*1000,T)}await new Promise(r=>setTimeout(r,30))};for(let i=0;i<70;i++)await run(1);await new Promise(r=>setTimeout(r,500));return JSON.stringify([S.durum(),N])}"""))
asyncio.run(m())
