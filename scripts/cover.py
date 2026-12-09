"""出竖版封面 PNG（1080×1440）。两种用法：
  python3 cover.py <工作目录> [输出.png]
      读工作目录里 storyboard.json（没有就读 look.json）的 "look"（角色特征卡）和 "cover"（标签/标题/两行引语/背景），
      自动画出带角色标志特征的半身像封面，输出 <工作目录>/cover.png（同时留下 cover.html 方便微调）
  python3 cover.py <cover.html> <输出.png>
      改过的封面 HTML 直接截图
写法见 references/cover.md 和 references/look.md。"""
import asyncio, sys, os, json
from playwright.async_api import async_playwright
S = os.path.dirname(os.path.abspath(__file__)); SK = os.path.dirname(S)
sys.path.insert(0, S); from _chrome import launch

def build_html(work):
    f = os.path.join(work, 'storyboard.json')
    if not os.path.exists(f): f = os.path.join(work, 'look.json')  # look card + cover only (e.g. examples/viego)
    sb = json.load(open(f, encoding='utf-8'))
    look = sb.get('look') or {}
    cfg = dict(sb.get('cover') or {})
    cfg.setdefault('tag', sb.get('game', ''))
    cfg.setdefault('title', sb.get('character', ''))
    cfg.setdefault('palette', sb.get('palette', 'cold_blue'))
    eng = open(os.path.join(SK, 'templates/engine.html'), encoding='utf-8').read()
    a = eng.index('// ---------- utils'); b = eng.index('const prog=') ; b = eng.index('\n', b)
    utils = eng[a:b]
    libs = [open(os.path.join(SK, 'templates/lib', f), encoding='utf-8').read() for f in
            ('helpers.js', 'helpers2.js', 'traits.js', 'rig.js', 'blocks.js', 'fx2.js', 'cover.js')]
    js = utils + '\nvar RAW=[],TG="";\n' + '\n'.join(libs) + \
        f'\ndocument.getElementById("c").innerHTML=renderCover({json.dumps(cfg, ensure_ascii=False)},{json.dumps(look, ensure_ascii=False)});'
    return ('<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;background:#000}</style></head>'
            f'<body><div id="c"></div><script>{js}</script></body></html>')

async def shot(html_path, out):
    async with async_playwright() as p:
        b = await launch(p); pg = await b.new_page(viewport={'width': 1080, 'height': 1440})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file://' + os.path.abspath(html_path)); await pg.wait_for_timeout(800)
        await pg.screenshot(path=out); await b.close()
        if errs: sys.exit('封面页面报错：' + '; '.join(errs))
        print('->', out)

src = sys.argv[1]
if os.path.isdir(src):
    html = os.path.join(src, 'cover.html')
    open(html, 'w', encoding='utf-8').write(build_html(src))
    asyncio.run(shot(html, sys.argv[2] if len(sys.argv) > 2 else os.path.join(src, 'cover.png')))
else:
    asyncio.run(shot(src, sys.argv[2]))
