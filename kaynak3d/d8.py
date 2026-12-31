from dene import *
# sandık: python3 d8.py GxY tür[,tür] an[,an..]  an<0: açılmadan önceki saniye, an>=0: açılma başladıktan sonra
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=ARG); w,h=[int(x) for x in sys.argv[1].split('x')]; p=await mk(b,'A',w,h,1,'/oyun3d.html','/tmp/st.json')
        await p.wait_for_selector('#top:not([hidden])',timeout=40000)
        for i in range(60):
            await W(p,500)
            if await p.evaluate("!!(window.R3&&(R3.K||R3.hata))"): break
        await p.evaluate("""(()=>{const s=document.createElement('style');s.textContent='#gd{display:none!important}';document.head.append(s);window.requestAnimationFrame=()=>0;
        Quest.open=t=>{const r=Quest.C[t].r;return {t,r:[1200,980,1410,760,80],it:[E.hero.gear(.3,.2,Math.max(1,r)),E.hero.gear(.6,.4,Math.max(1,r-1))].slice(0,r?2:1),u:r>1?[0,0,24,14]:null,g:0}}; window._n=1e6;
        window.adim=(s,son)=>{const re=R3.K.re,o=re.render;const n=Math.round(s/.04);re.render=()=>{};for(let i=0;i<n;i++){if(i===n-1)re.render=o;_n+=40;R3.K.kare(_n)}re.render=o;return JSON.stringify([R3.SN.S&&+R3.SN.S.T.toFixed(2),R3.SN.S&&R3.SN.S.e,re.info.render.triangles,re.info.render.calls])}})()""")
        for t in sys.argv[2].split(','):
            await p.evaluate("async t=>{await Quest.show(+t);return 1}",t); acik=0; gec=0
            for k,a in enumerate(sys.argv[3].split(',')):
                a=float(a)
                if a<0: r=await p.evaluate("s=>adim(s)",-a-gec); gec=-a
                else:
                    if not acik: acik=1; gec=0; await p.evaluate("(()=>{document.querySelector('#cho [data-c=open]').click()})()"); await W(p,250)
                    r=await p.evaluate("s=>adim(s)",a-gec); gec=a
                await W(p,900 if a>2 else 80); await p.screenshot(path=f'/tmp/sn_{t}_{k}.png',timeout=90000); print(t,a,r)
        print(errs[:6])
asyncio.run(main())
