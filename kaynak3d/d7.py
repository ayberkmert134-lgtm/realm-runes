from dene import *
# canavar yakın çekim: python3 d7.py çıktı  (Canavar menüsündeki 3B vitrin yerine savaş sahnesi kamerası)
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=ARG); p=await mk(b,'A',900,780,1,'/oyun3d.html','/tmp/st.json'); await p.wait_for_selector('#top:not([hidden])',timeout=40000)
        for i in range(60):
            await W(p,500)
            if await p.evaluate("!!(window.R3&&(R3.K||R3.hata))"): break
        await p.add_script_tag(url='/koy3d_canavar.js'); await p.evaluate("Cnv.ac()"); await W(p,6000); await p.screenshot(path=sys.argv[1]); print(errs[:4])
asyncio.run(main())
