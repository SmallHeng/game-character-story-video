"""单独预览人物/姿势，不用渲染整片。
用法: python3 pose_test.py <scene.html> "<JS表达式，返回SVG字符串>" [时间t] [输出.jpg]
例: python3 pose_test.py scene.html "king({x:300,y:1000,s:.8,walk:1})+general({x:700,y:1000,s:.8,pose:poseKneel(1)})" 1.2"""
import asyncio, sys, os
from playwright.async_api import async_playwright
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from _chrome import launch
html=open(sys.argv[1]).read();js=sys.argv[2];t=float(sys.argv[3]) if len(sys.argv)>3 else 1;out=sys.argv[4] if len(sys.argv)>4 else 'pose_test.jpg'
html=html.replace('window.render=render;','window.render=render;window.TEST=function(t){__T=t;document.getElementById("scene").innerHTML=XD+XD2+DEFS+`<rect width="1920" height="1080" fill="#556"/>`+('+js+')};',1)
tmp=os.path.join(os.path.dirname(os.path.abspath(sys.argv[1])),'_pose_test.html');open(tmp,'w').write(html)
async def m():
  async with async_playwright() as p:
    b=await launch(p);pg=await b.new_page(viewport={'width':1920,'height':1080})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file://'+tmp);await pg.wait_for_timeout(400)
    await pg.evaluate('document.getElementById("cap").innerHTML="";document.getElementById("tag").innerHTML=""')
    await pg.evaluate(f'TEST({t})');await pg.screenshot(path=out,type='jpeg',quality=85);print('errors:',errs,'->',out)
    await b.close()
asyncio.run(m())
