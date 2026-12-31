import asyncio,sys,json,shutil
from playwright.async_api import async_playwright
# python3 hbak.py çıktı g y '[["vkurt","dur",0.3,açı,ölçek],...]' sütun aralık
async def m():
    o,w,h,L,n=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),json.loads(sys.argv[4]),int(sys.argv[5]); yk=1;ar=float(sys.argv[6]) if len(sys.argv)>6 else 2.4; R=[]; kc=int(sys.argv[7]) if len(sys.argv)>7 else 0
    for i,e in enumerate(L): R.append(dict(f=e[0],k=e[1],t=e[2],x=(i%n-(n-1)/2)*ar,z=-(i//n)*ar*1.1,a=e[3] if len(e)>3 else .9,s=e[4] if len(e)>4 else 1,h=int(e[0][0]=='v'),w=int(e[0][0]=='w'),b=(int(e[0][3]) if e[0][:3]=='bos' else None),kd=e[5] if len(e)>5 else 0,c=[[.13,.3,.62],[.04,.45,.42],[.22,.5,.09]][int(e[0][1])] if e[0][0]=='w' else [1,1,1]))
    r=(len(L)-1)//n; d=max(n*ar/2/(w/h),r*ar*.7+1)*4.4
    shutil.copy('out/dene.js','yayin/')
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); g=await b.new_page(viewport={'width':w,'height':h}); g.on('console',lambda m:print(m.text[:700]) if 'GL Driver' not in m.text else None); g.on('pageerror',lambda e:print('HATA',e))
        open('yayin/3dbos.html','w').write('<body style="margin:0"><canvas id=c style="width:100vw;height:100vh"></canvas><script type=module>import {dene} from "./dene.js";window.D={dene}</script>'); await g.goto('http://127.0.0.1:8150/3dbos.html'); await g.wait_for_function('window.D'); print(await g.evaluate('a=>D.dene(document.getElementById("c"),a)',dict(h=1,m=R,c=[0,d*.38+1,d*.92-r*ar*.55,0,.8,-r*ar*.55]))); await g.screenshot(path=o)
asyncio.run(m())
