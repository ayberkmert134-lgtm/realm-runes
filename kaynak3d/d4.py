from dene import *
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=ARG); p=await mk(b,'A',390,780,1,'/oyun3d.html','/tmp/st.json'); await p.wait_for_selector('#top:not([hidden])',timeout=40000)
        for i in range(60):
            await W(p,500)
            if await p.evaluate("!!(window.R3&&(R3.K||R3.hata))"): break
        k=await p.evaluate('G.cur'); u=await p.evaluate('G.uid'); v=doc('villages',k); v['l'].update(dict(cranny=4,main=12,ware=10,gran=10,barr=8,smith=6,acad=6,stab=6,market=6,embassy=3,tower=5,rally=5,wall=7,palace=6,treas=5,port=4)); v['r']=[9000]*4+[5000]; v['u']=[234,160,120,40,25,12,6,1,3]; v['rs']=[1]*9; put('villages',k,v); q=doc('players',u); q['prot']=0; put('players',u,q); await W(p,5000)
        await p.evaluate("(()=>{const s=document.createElement('style');s.textContent='#gd{display:none!important}';document.head.append(s)})()"); await p.evaluate("Promise.resolve(G.build('smith')).catch(e=>0)"); await W(p,3500); await p.screenshot(path='/tmp/_k0.png')
        n=await p.evaluate("(()=>{const [a,b]=E.xy(G.cur);let r=[];for(let y=-9;y<=9;y++)for(let x=-9;x<=9;x++){if(!E.inW(a+x,b+y))continue;const t=E.tile(a+x,b+y,G.W.seed);if(t.k==='npc')r.push([Math.hypot(x,y),E.id(a+x,b+y),t.L])}return r.sort((p,q)=>p[0]-q[0]).slice(0,3)})()"); print(n)
        print(await p.evaluate("k=>Promise.resolve().then(()=>G.send(G.cur,k,'raid',[60,40,20,10,0,2,2,0,0],{})).then(()=>'gitti',e=>'!'+(e.m||e.message||JSON.stringify(e)))",n[0][1])); print(await p.evaluate("k=>Promise.resolve().then(()=>G.send(G.cur,k,'sco',[0,0,0,0,5,0,0,0,0],{})).then(()=>'gitti',e=>'!'+(e.m||e.message||JSON.stringify(e)))",n[1][1]))
        await p.click('[data-a="nav:map"]'); await W(p,12000); await p.screenshot(path='/tmp/_k1.png')
        m=sql("select id,d from rr.docs where col='moves' and not del"); t=int(time.time()*1000)
        for x in m: x['d']['dep']=t-30000; x['d']['arr']=t+25000; put('moves',x['id'],x['d'])
        await W(p,5000); await p.evaluate("(()=>{const o=[...R3.D.MV.values()][0];if(o){R3.D.C.tx=o.px;R3.D.C.tz=o.pz;R3.D.C.td=42}})()"); await W(p,3500); await p.screenshot(path='/tmp/_k2.png')
        s=await p.evaluate("k=>{R3.D.git(k,70);return new Promise(r=>setTimeout(()=>r(MV_(k)),1500));function MV_(k){return MapView.screen(k)}}",n[0][1]); await p.mouse.click(s[0],s[1]); await W(p,2500); await p.screenshot(path='/tmp/_k3.png'); print('sheet',await p.evaluate("[!document.getElementById('sh').hidden,MapView.sel]"),n[0][1]); await p.context.storage_state(path='/tmp/st.json'); print(errs[:6])
asyncio.run(main())
