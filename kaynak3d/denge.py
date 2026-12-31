import asyncio
from playwright.async_api import async_playwright
async def m():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); p=await b.new_page(viewport={'width':300,'height':300}); p.on('pageerror',lambda e:print('HATA',e,(e.stack or '')[:600]))
        await p.route('**/bos.html',lambda r:r.fulfill(content_type='text/html',body='<style>*{margin:0}canvas{width:100vw;height:100vh;display:block}</style><canvas id=c></canvas><script src=koy3d.js></script>')); await p.goto('http://127.0.0.1:8140/bos.html')
        print(await p.evaluate("""async()=>{await Koy3D.yukle('',0);const K=Koy3D.mount(document.getElementById('c'),{tr:0,lv:()=>1,q:0});K.live(false);const LOG=[];let T=1;const H=await Koy3D.harita(K,{v:'0',tr:0,q:0,olay:(o,A)=>LOG.push([o,A.h.id,A.U.filter(u=>u.hp>0).length,Math.round(A.st)])});H.goster(1);K.re.render=()=>{};for(const id of ['b0','b1','b2','b3','b4','c0','c2','n4','k4','b0','b1','b2','b3','b4']){const A=H.gonder(id);if(!A||A==='dolu'){LOG.push(['?',id]);continue}const P=H.YER.find(p=>p.id===id);let k=0;await new Promise(r=>setTimeout(r,400));while(H.ORD.includes(A)&&k++<9000){H.C.iz=null;H.C.tx=P.x;H.C.tz=P.z;T+=.05;H.kare(.05,T*1000,T);if(k==60)await new Promise(r=>setTimeout(r,700))}LOG.push(['sure',Math.round(k*.05)]);for(let i=0;i<600;i++){T+=.05;H.kare(.05,T*1000,T)}}return JSON.stringify(LOG)}"""))
asyncio.run(m())
