"""整片渲染前抽查关键帧。用法: python3 shots.py <scene.html> <输出目录> t1 t2 t3 ...
输出每个时间点的全尺寸 JPEG，外加一张拼图 contact.jpg。"""
import asyncio, sys, os, subprocess
from playwright.async_api import async_playwright
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from _chrome import launch

html, outdir, ts = os.path.abspath(sys.argv[1]), sys.argv[2], [float(x) for x in sys.argv[3:]]
os.makedirs(outdir, exist_ok=True)

async def main():
    async with async_playwright() as p:
        b = await launch(p)
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080})
        await pg.goto('file://' + html); await pg.wait_for_timeout(800)
        files = []
        for t in ts:
            f = os.path.join(outdir, f'check_{t:06.2f}.jpg')
            await pg.evaluate(f'render({t})')
            await pg.screenshot(path=f, type='jpeg', quality=85)
            files.append(f)
        await b.close()
    if len(files) > 1:
        cols = 2
        args = sum([['-i', f] for f in files], [])
        n = len(files)
        if n % 2: args += ['-i', files[-1]]; n += 1
        layout = '|'.join(f'{(i % cols) * 1920}_{(i // cols) * 1080}' for i in range(n))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', *args, '-filter_complex',
                        f'xstack=inputs={n}:layout={layout},scale=1920:-1', os.path.join(outdir, 'contact.jpg')], check=True)
    print('\n'.join(files))

asyncio.run(main())
