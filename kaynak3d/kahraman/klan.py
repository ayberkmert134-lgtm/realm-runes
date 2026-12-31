import re,asyncio
from playwright.async_api import async_playwright
D='/home/claude/dis/kar/arm/static/charges/'; L='cavalier centaur ouroboros stork squirrel skull2 compassRose flamberge maces bowWithThreeArrows helmetZischagge armEmbowedHoldingSabre laurelWreath2 sunInSplendour crescent fleurDeLis anchor dragonfly scythe2 flangedMace caduceus mulletFaceted crossTriquetra raft'.split()
C=['#8c2020','#1d4f7c','#2f6a34','#5b2d7a','#7a4a16','#1f6f70','#2b2f3a','#a0591a']; h=''
for i,n in enumerate(L):
    s=open(D+n+'.svg').read(); assert 'publicdomain/zero' in s; vb=re.search(r'viewBox="([^"]+)"',s)[1]; b=re.sub(r'<metadata[^>]*/>','',s[s.index('>',s.index('<svg'))+1:s.rindex('</svg>')]); c=C[i%8]
    h+=f'<div><svg viewBox="0 0 100 116" width="150"><defs><linearGradient id="g{i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{c}"/><stop offset="1" stop-color="#120c0a"/></linearGradient><linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".5" stop-color="#d79a32"/><stop offset="1" stop-color="#8a5414"/></linearGradient></defs><path d="M6 8Q50 -4 94 8V58Q92 96 50 114Q8 96 6 58Z" fill="url(#g{i})" stroke="url(#k)" stroke-width="6"/><svg x="17" y="17" width="66" height="70" viewBox="{vb}" fill="#f0c25a" stroke="#3a1c06" style="filter:drop-shadow(0 3px 2px #000a)">{b}</svg></svg></div>'
open('kl.html','w').write(f'<style>body{{margin:0;background:#2a211a;display:grid;grid-template-columns:repeat(8,1fr);gap:14px;padding:22px;justify-items:center;width:1356px}}.secondary{{fill:#b5461f}}.tertiary{{fill:#ffe9b0}}</style>'+h)
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox']); g=await b.new_page(viewport={'width':1400,'height':620}); await g.goto('file:///tmp/kl.html'); await g.evaluate("document.querySelectorAll('svg svg').forEach(s=>{let a=[1e9,1e9,-1e9,-1e9];for(const e of s.children){if(!e.getBBox)continue;const r=e.getBoundingClientRect(),M=s.getScreenCTM(),b={x:(r.left-M.e)/M.a,y:(r.top-M.f)/M.d,width:r.width/M.a,height:r.height/M.d};a=[Math.min(a[0],b.x),Math.min(a[1],b.y),Math.max(a[2],b.x+b.width),Math.max(a[3],b.y+b.height)]}s.setAttribute('viewBox',[a[0]-4,a[1]-4,a[2]-a[0]+8,a[3]-a[1]+8].join(' '))})"); await g.screenshot(path='/tmp/klan.png')
asyncio.run(m())
