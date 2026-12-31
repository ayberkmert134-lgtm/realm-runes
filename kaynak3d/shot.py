import asyncio,sys,json
from playwright.async_api import async_playwright
from PIL import Image
# python3 shot.py out.png w h 'json opts' ...
async def m():
    out,w,h=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); L=[json.loads(x) for x in sys.argv[4:]]
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        p=await b.new_page(viewport={'width':w,'height':h},device_scale_factor=1.5 if w<700 else 1); seen=set(); p.on('console',lambda m:(m.text[:60] in seen or 'ReadPixels' in m.text) or (seen.add(m.text[:60]),print('C',m.text[:900])) if m.type in('error','warning') else None); p.on('pageerror',lambda e:print('HATA',e,(e.stack or '')[:500]))
        await p.route('**/bos.html',lambda r:r.fulfill(content_type='text/html',body='<script>ANI=1</script><style>*{margin:0}canvas{width:100vw;height:100vh;display:block}</style><canvas id=c></canvas><script src=koy3d.js></script>')); await p.goto('http://127.0.0.1:8140/bos.html'); await p.evaluate('Koy3D.yukle()')
        await p.evaluate("async L=>{for(const o of L)if(o.l)await Koy3D.onYukle(o.tr||0,()=>o.l)}",L)
        await p.evaluate("o=>{window.LV=o.l??10;window.K=Koy3D.mount(document.getElementById('c'),{tr:o.tr||0,lv:()=>LV,shot:1,elle:1,saat:()=>window.SAAT??12})}",L[0]); I=[]
        for o in L:
            await p.evaluate("""o=>{window.SAAT=o.h??12;Koy3D.HV.zor=o.hv||"acik";if(o.l!=null)LV=o.l;K.set({tr:o.tr||0,lv:()=>LV,night:o.n||0,snow:o.s||0});if(o.i)for(const k in K.SLOT)K.insa(k,o.i>0,o.i);if(o.f)K.focus(o.f,o.d);else Object.assign(K.C,{tx:o.x??1,tz:o.z??7,td:o.d||130});if(o.a!=null)K.C.ta=o.a;if(o.p)K.C.tp=o.p;K.lim();for(const q of ['x','z','d','a','p'])K.C[q]=K.C['t'+q];}""",o)
            await p.evaluate("async n=>{window._t=window._t||performance.now();for(let i=0;i<n;i++){_t+=90;K.kare(_t);if(i%3==2)await new Promise(r=>setTimeout(r,30));}for(let i=0;i<40&&performance.now();i++)await new Promise(r=>setTimeout(r,60));for(let i=0;i<2;i++){_t+=60;K.kare(_t)}K.re.getContext().finish()}",24 if o.get('n') or o.get('s') or False else (6 if o.get("hv") or o.get("h") else 2))
            await p.screenshot(path='_s.png',timeout=120000); I.append(Image.open('_s.png').convert('RGB'))
        print(await p.evaluate("K.info()")); W=sum(i.width for i in I); o=Image.new('RGB',(W,I[0].height)); x=0
        for i in I: o.paste(i,(x,0)); x+=i.width
        o.save(out)
asyncio.run(m())
