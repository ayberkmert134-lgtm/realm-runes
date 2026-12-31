from dene import *
# açık hesapla sayfayı aç, adımları sırayla yap: 'js:…' 'cek:ad' 'w:ms' 'tik:seçici' 'dok:x,y'
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=ARG); w,h=[int(x) for x in sys.argv[1].split('x')]; p=await mk(b,'A',w,h,1,'/oyun3d.html','/tmp/st.json')
        await p.wait_for_selector('#top:not([hidden])',timeout=40000)
        for i in range(60):
            await W(p,500)
            if await p.evaluate("!!(window.R3&&(R3.K||R3.hata))"): break
        await p.evaluate("(()=>{const s=document.createElement('style');s.textContent='#gd{display:none!important}';document.head.append(s)})()")
        for a in sys.argv[2:]:
            k,_,v=a.partition(':')
            if k=='js':
                try: print('js',json.dumps(await p.evaluate(v),ensure_ascii=False)[:700])
                except Exception as e: print('js!',str(e)[:400])
            elif k=='w': await W(p,int(v))
            elif k=='cek': await p.screenshot(path=f'/tmp/{v}.png',timeout=90000)
            elif k=='tik': await p.evaluate('s=>document.querySelector(s).click()',v)
            elif k=='dok': x,y=v.split(','); await p.mouse.click(float(x),float(y))
        print(errs[:8])
asyncio.run(main())
