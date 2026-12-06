"""把 1080×1440 的封面 HTML 渲染成 PNG。
用法: python3 cover.py <cover.html> <输出.png>"""
import asyncio, sys, os
from playwright.async_api import async_playwright
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from _chrome import launch
async def m():
  async with async_playwright() as p:
    b=await launch(p);pg=await b.new_page(viewport={'width':1080,'height':1440})
    await pg.goto('file://'+os.path.abspath(sys.argv[1]));await pg.wait_for_timeout(600)
    await pg.screenshot(path=sys.argv[2]);await b.close();print('->',sys.argv[2])
asyncio.run(m())
