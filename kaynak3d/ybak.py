import asyncio,sys,json,shutil
from playwright.async_api import async_playwright
# python3 ybak.py çıktı g y '[["kamp0"],["f0",kademe]]' sütun aralık uzaklık ['{"n":1}']
async def m():
    o,w,h,L,n,ar,d=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),json.loads(sys.argv[4]),int(sys.argv[5]),float(sys.argv[6]),float(sys.argv[7]); E=json.loads(sys.argv[8]) if len(sys.argv)>8 else {}
    R=[dict(f=e[0],k=e[1] if len(e)>1 else 0,x=(i%n-(n-1)/2)*ar,z=(i//n)*ar) for i,e in enumerate(L)]; zc=((len(L)-1)//n)*ar/2; shutil.copy('out/deney.js','yayin/'); [shutil.copy(f'out/h_{e[0]}.bin','yayin/') for e in L]; [shutil.copy('out/'+f,'yayin/') for f in('hy.ktx2','hyn.ktx2')]
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); g=await b.new_page(viewport={'width':w,'height':h}); g.on('console',lambda m:print(m.text[:900]) if 'GL Driver' not in m.text else None); g.on('pageerror',lambda e:print('HATA',e))
        open('yayin/3dyap.html','w').write('<body style="margin:0"><canvas id=c style="width:100vw;height:100vh"></canvas><script type=module>import {dene} from "./deney.js";window.D={dene}</script>'); await g.goto('http://127.0.0.1:8150/3dyap.html'); await g.wait_for_function('window.D'); a=E.get('p',.68); print(await g.evaluate('a=>D.dene(document.getElementById("c"),a)',dict(m=R,c=[0,d*__import__('math').sin(a),zc+d*__import__('math').cos(a),0,1.2,zc],**E))); await g.screenshot(path=o,omit_background=bool(E.get('ik')))
asyncio.run(m())
