from dene import *
# menü ekranları: python3 d6.py çıktı 'js|bekle' ...
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=ARG); p=await mk(b,'A',390,780,1,'/oyun3d.html','/tmp/st.json'); await p.wait_for_selector('#top:not([hidden])',timeout=40000)
        for i in range(60):
            await W(p,500)
            if await p.evaluate("!!(window.R3&&(R3.K||R3.hata))"): break
        await p.evaluate("window.git=a=>{const b=document.createElement('button');b.dataset.a=a;document.body.append(b);b.click();b.remove();return 1}"); I=[]
        for i,a in enumerate(sys.argv[2:]):
            js,_,ms=a.rpartition('|'); 
            try: r=await p.evaluate(js); 
            except Exception as e: r='! '+str(e)[:300]
            if r not in(1,None): print(js[:60],'→',str(r)[:600])
            await W(p,int(ms))
            if int(ms)>=2000: await p.screenshot(path=f'/tmp/_m{len(I)}.png',timeout=110000); I.append(len(I))
        print(errs[:6]); from PIL import Image
        L=[Image.open(f'/tmp/_m{i}.png').convert('RGB') for i in I]; w,h=L[0].size; o=Image.new('RGB',(w*len(L),h)); [o.paste(x,(w*i,0)) for i,x in enumerate(L)]; o.save(sys.argv[1])
asyncio.run(main())
