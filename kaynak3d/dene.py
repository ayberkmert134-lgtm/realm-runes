import asyncio,json,sys,time,urllib.request
from playwright.async_api import async_playwright
errs=[]; P='http://127.0.0.1:8150'
def sql(q,p=[]): return json.load(urllib.request.build_opener(urllib.request.ProxyHandler({})).open(urllib.request.Request(P+'/sql',json.dumps({'q':q,'p':p}).encode(),method='POST')))
def doc(c,i): return sql("select d from rr.docs where col=$1 and id=$2 and not del",[c,i])[0]['d']
def put(c,i,d): sql("update rr.docs set d=$3::text::jsonb, v=nextval('rr.ver') where col=$1 and id=$2 returning id",[c,i,json.dumps(d)])
W=lambda p,ms:p.wait_for_timeout(ms)
ARG=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
async def mk(b,n,w=390,h=780,sc=1,yol='/oyun3d.html',st=None):
    c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=sc,has_touch=True,locale='tr-TR',timezone_id='Europe/Istanbul',storage_state=st)
    await c.route('**/fonts.g*/**',lambda r:r.abort()); p=await c.new_page()
    p.on('pageerror',lambda e:errs.append(n+' '+str(e)+' @ '+' '.join((e.stack or '').split('\n')[1:4])[:400])); p.on('console',lambda m:errs.append(n+' '+m.text[:500]) if m.type in('error','warning') and 'GL Driver' not in m.text and 'ERR_FAILED' not in m.text else None)
    await c.add_init_script("window.ANI=1;window.RR_CFG={url:location.origin,key:'x'}"); await p.goto(P+yol); return p
async def ac(p,n,tr):
    await p.wait_for_selector('#lgn'); await p.fill('#lgn',n); await p.fill('#lgp','deneme-sifre-1'); await p.fill('#lgr','deneme-sifre-1'); await p.click('#lgb')
    k=p.locator('[data-k=tam]')
    try: await k.click(timeout=20000)
    except Exception as e: print('kod ekranı yok',str(e)[:80])
    await p.wait_for_selector('#obg',timeout=30000); await p.click(f'[data-p="{tr}"]'); await p.click('#obg'); await p.wait_for_selector('#top:not([hidden])',timeout=30000)
