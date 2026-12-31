from dene import *
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=ARG); p=await mk(b,'A'); n='Dene'+str(int(time.time())%10000)
        await ac(p,n,0); t=time.time()
        for i in range(60):
            await W(p,1000)
            if await p.evaluate("!!(window.R3&&(R3.K||R3.hata))"): break
        print('köy',round(time.time()-t),await p.evaluate("String(R3.hata)")); await W(p,6000); await p.screenshot(path='/tmp/d1a.png'); await p.context.storage_state(path='/tmp/st.json')
        print(errs[:6])
asyncio.run(main())
