"""逐帧渲染 scene.html → 每个镜头一个 mp4 → 拼接 → 混入音频。
用法: python3 render.py <scene.html> <输出目录> [音频.wav] [成片文件名.mp4] [--range 1-10]
场景边界从页面里的 window.SCENES 读取。
--range a-b : 只渲染第 a 到 b 个镜头（从 1 数），不拼接。用于有单条命令超时限制的 agent：分批调用，
              最后不带 --range 再运行一次，已渲染的镜头会跳过，只做拼接和混音。
CHROME_PATH 环境变量可指定浏览器路径。"""
import asyncio, subprocess, os, sys
from playwright.async_api import async_playwright

FPS = 30
RANGE = None
if '--range' in sys.argv:
    k = sys.argv.index('--range'); lo, hi = sys.argv[k + 1].split('-'); RANGE = (int(lo), int(hi)); del sys.argv[k:k + 2]
html, outdir = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2])
audio = sys.argv[3] if len(sys.argv) > 3 and sys.argv[3] != '-' else None
final = sys.argv[4] if len(sys.argv) > 4 else 'final.mp4'
os.makedirs(outdir, exist_ok=True)

def chrome():
    for c in [os.environ.get('CHROME_PATH', ''), '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
              '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', r'C:\Program Files\Google\Chrome\Application\chrome.exe']:
        if not c: continue
        if os.path.exists(c): return c
    return None

async def main():
    async with async_playwright() as p:
        exe = chrome()
        b = await (p.chromium.launch(executable_path=exe) if exe else p.chromium.launch())
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080})
        await pg.goto('file://' + html); await pg.wait_for_timeout(800)
        bounds = await pg.evaluate('SCENES.map(s=>s.s).concat([TOTAL])')
        parts = []
        for i in range(len(bounds) - 1):
            out = os.path.join(outdir, f'part{i:02d}.mp4')
            parts.append(out)
            if os.path.exists(out):      # 已渲染过的镜头跳过（只改某个镜头时删掉对应文件即可）
                continue
            if RANGE and not (RANGE[0] <= i + 1 <= RANGE[1]):
                continue
            f0, f1 = round(bounds[i] * FPS), round(bounds[i + 1] * FPS)
            tmp = out[:-4] + '.tmp.mp4'
            ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', str(FPS),
                                   '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18',
                                   '-pix_fmt', 'yuv420p', '-r', str(FPS), tmp], stdin=subprocess.PIPE)
            for f in range(f0, f1):
                await pg.evaluate(f'render({f / FPS})')
                ff.stdin.write(await pg.screenshot(type='jpeg', quality=92))
            ff.stdin.close()
            assert ff.wait() == 0, f'ffmpeg failed on scene {i}'
            os.rename(tmp, out)
            print(f'scene {i + 1}/{len(bounds) - 1} done', flush=True)
        await b.close()
    if RANGE:
        left = [x for x in parts if not os.path.exists(x)]
        print(f'range {RANGE[0]}-{RANGE[1]} done; {len(left)} scenes left'); return
    lst = os.path.join(outdir, 'list.txt')
    open(lst, 'w').write(''.join(f"file '{x}'\n" for x in parts))
    vo = os.path.join(outdir, 'video_only.mp4')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', vo], check=True)
    dst = os.path.join(outdir, final)
    if audio:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', vo, '-i', audio, '-map', '0:v', '-map', '1:a',
                        '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', dst], check=True)
    else:
        os.replace(vo, dst)
    print('final:', dst)

asyncio.run(main())
