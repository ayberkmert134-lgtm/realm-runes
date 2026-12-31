from dene import *
# python3 d5.py 'rapor js' t1,t2,... çıktı : savaşı oynat, belirli anlarda görüntü al
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=ARG); p=await mk(b,'A',300,560,1,'/oyun3d.html','/tmp/st.json'); await p.wait_for_selector('#top:not([hidden])',timeout=40000)
        for i in range(60):
            await W(p,500)
            if await p.evaluate("!!(window.R3&&(R3.K||R3.hata))"): break
        await p.evaluate("window.__r="+sys.argv[1]); await p.evaluate("Battle.play(__r,{uid:G.uid})")
        for i in range(40):
            await W(p,500)
            if await p.evaluate("!document.querySelector('.bek3')"): break
        await p.evaluate("(()=>{window._f=Battle.frame;Battle.frame=()=>{};})()"); T=[float(x) for x in sys.argv[2].split(',')]; ts=1000; cur=0
        # kare kare ilerlet (yazılımla çizim yavaş)
        for i,t in enumerate(T):
            n=max(1,int((t-cur)/.055)); cur=t
            await p.evaluate("([n,t])=>{const B=Battle.state(),re=R3.K.re,o=re.render;for(let i=0;i<n;i++){re.render=i>=n-1?o:()=>{};window._ts=(window._ts||performance.now())+55;_f(_ts)}re.render=o;return B.T}",[n,t]); await p.screenshot(path=f'/tmp/_b{i}.png',timeout=90000)
        print('T',await p.evaluate("[Battle.state().T,R3.K.re.info.render.triangles,R3.K.re.info.render.calls]")); print(errs[:5])
        from PIL import Image
        I=[Image.open(f'/tmp/_b{i}.png').convert('RGB') for i in range(len(T))]; w,h=I[0].size; o=Image.new('RGB',(w*len(I),h)); [o.paste(x,(w*i,0)) for i,x in enumerate(I)]; o.save(sys.argv[3])
asyncio.run(main())
