import asyncio,sys,json
import shutil,os; shutil.copy('/home/claude/k3/out/dene.js','/home/claude/k3/yayin/'); open('/home/claude/k3/yayin/3dbos.html','w').write('<body>'); [shutil.copy('/home/claude/k3/out/'+f,'/home/claude/k3/yayin/') for f in os.listdir('/home/claude/k3/out') if f.endswith('.bin')]
from playwright.async_api import async_playwright
# python3 asbak.py çıktı g y '[["u0inf","haz",0.3],...]' sütun
async def m():
    o,w,h,L,n=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),json.loads(sys.argv[4]),int(sys.argv[5]); R=[]
    for i,e in enumerate(L): R.append(dict(f=e[0],k=e[1],t=e[2],x=(i%n-(n-1)/2)*1.75,z=-(i//n)*2.6,a=e[3] if len(e)>3 else .35,c={'0':[.13,.3,.62],'1':[.04,.45,.42],'2':[.22,.5,.09]}.get(e[0][1],[1,1,1]),ts=[2.6,2.6,2.6,2.6,2.6,3.2,3,2,7,3,4,6]))
    r=(len(L)-1)//n; s=n*1.75/2/(w/h if w<h*1.8 else 1.9); d=max(s,r*1.1+1.6)*4.6
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); g=await b.new_page(viewport={'width':w,'height':h}); g.on('console',lambda m:print(m.text[:300]) if 'GL Driver' not in m.text else None); g.on('pageerror',lambda e:print(e))
        await g.goto('http://127.0.0.1:8150/3dbos.html'); await g.set_content('<body style="margin:0"><canvas id=c style="width:100vw;height:100vh"></canvas><script src="http://127.0.0.1:8150/dene.js"></script>'); print(await g.evaluate('a=>Dene.dene(document.getElementById("c"),a)',dict(m=R,c=[0,d*.42+1,d*.92-r*1.3,0,.9,-r*1.3]))); await g.screenshot(path=o)
asyncio.run(m())
