"""扫一遍全片：每 0.37 秒渲染一次，报告 JS 报错和 NaN，并打印每个镜头起止时间和抽帧建议时刻。
用法: python3 errcheck.py <scene.html>"""
import asyncio, sys, os
from playwright.async_api import async_playwright
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from _chrome import launch
async def m():
  async with async_playwright() as p:
    b=await launch(p);pg=await b.new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file://'+os.path.abspath(sys.argv[1]));await pg.wait_for_timeout(500)
    if errs: print('LOAD ERRORS:',errs);await b.close();return
    r=await pg.evaluate('''()=>{const bad=[];for(let t=0;t<TOTAL;t+=0.37){try{render(t);if(document.getElementById('scene').innerHTML.includes('NaN'))bad.push('NaN@'+t.toFixed(2))}catch(e){bad.push(t.toFixed(2)+':'+e.message)}}return bad.slice(0,30)}''')
    se=await pg.evaluate('SCENES.map(s=>[s.s,s.e])');tot=await pg.evaluate('TOTAL')
    print('errors:',r);print('total',tot)
    print('check times:',' '.join(str(round(s+min(3,(e-s)*.7),2)) for s,e in se))
    await b.close()
asyncio.run(m())
