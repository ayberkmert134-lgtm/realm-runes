import asyncio,sys,json
from playwright.async_api import async_playwright
from PIL import Image
# python3 har.py out w h '{"js":"...", "sim":saniye, "x","z","d","a","p"}' ...
async def m():
    out,w,h=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); L=[json.loads(x) for x in sys.argv[4:]]
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); p=await b.new_page(viewport={'width':w,'height':h},device_scale_factor=1.4 if w<700 else 1); seen=set()
        p.on('console',lambda m:None if (m.text[:60] in seen or 'ReadPixels' in m.text) else (seen.add(m.text[:60]),print('C',m.text[:1400])) if m.type in('error','warning','log') else None); p.on('pageerror',lambda e:print('HATA',e,(e.stack or '')[:600]))
        await p.route('**/bos.html',lambda r:r.fulfill(content_type='text/html',body='<style>*{margin:0}canvas{width:100vw;height:100vh;display:block}</style><canvas id=c></canvas><script src=koy3d.js></script>')); await p.goto('http://127.0.0.1:8140/bos.html')
        print(await p.evaluate("""async()=>{let t=performance.now();await Koy3D.yukle();window.K=Koy3D.mount(document.getElementById('c'),{tr:0,lv:()=>1,shot:1});K.live(false);let a=performance.now()-t;t=performance.now();window.LOG=[];window.H=await Koy3D.harita(K,{v:'0',tr:0,q:1,olay:(o,A)=>LOG.push([o,A.U.filter(u=>u.hp>0).length])});H.goster(1);window.R=K.re.render.bind(K.re);window.TT=1;window.SIM=(s,d=.05)=>{K.re.render=()=>{};for(let i=0;i<s/d;i++){TT+=d;H.kare(d,TT*1000,TT)}K.re.render=R};return [a|0,(performance.now()-t)|0]}""")); I=[]
        for o in L:
            await p.evaluate("""o=>{if(o.js)(0,eval)(o.js);const C=H.C;SIM(.05);}""",o); await p.wait_for_timeout(1500)
            await p.evaluate("""o=>{if(o.sim)SIM(o.sim);const C=H.C;for(const q of ['x','z','d','a','p'])if(o[q]!=null){C['t'+q]=o[q];if(q!='d'&&(o.x!=null))C.iz=null}for(const q of ['x','z','d','a','p'])C[q]=C['t'+q];SIM(.05);for(const q of ['x','z','d','a','p'])C[q]=C['t'+q];TT+=.02;H.kare(.02,TT*1000,TT)}""",o)
            await p.screenshot(path='_s.png',timeout=100000); I.append(Image.open('_s.png').convert('RGB')); print(await p.evaluate("JSON.stringify([K.re.info.render.triangles,K.re.info.render.calls,LOG,H.ORD.length])"))
        W=sum(i.width for i in I); o=Image.new('RGB',(W,I[0].height)); x=0
        for i in I: o.paste(i,(x,0)); x+=i.width
        o.save(out)
asyncio.run(m())
