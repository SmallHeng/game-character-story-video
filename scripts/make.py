"""一条命令出片：构建 → 报错扫描 → 质量检查 → 音频 → 渲染 → 压缩。
用法:
  python3 make.py <工作目录> [--bgm 音乐.mp3 | --voice 配音.mp3] [--sfx sfx.json] [--name 片名]
                  [--range 1-10] [--skip-qa] [--check-only]
  --check-only : 只做构建 + 报错扫描 + 质量检查（每批镜头写完都应该跑一次）
  --range a-b  : 只渲染这些镜头（单条命令有超时限制的 agent 分批用），全部渲染完后不带 --range 再跑一次完成拼接
  --bgm        : 背景音乐（视频长度应已在 storyboard/config 里对齐），音效以 0.6 音量叠加
  --no-auto-sfx: 不自动生成音效，只用手写 sfx.json
  数据分镜会自动生成音效：动作、道具、特效、天气、转场都会配上声音，并和画面冲击效果对齐
  --voice      : 配音（背景音效自动压低）
输出: <工作目录>/out/<片名>.mp4（原始）和 <工作目录>/<片名>.mp4（压缩后，用于交付）"""
import subprocess, sys, os, json, argparse
S = os.path.dirname(os.path.abspath(__file__))
ap = argparse.ArgumentParser(); ap.add_argument('work'); ap.add_argument('--bgm'); ap.add_argument('--voice'); ap.add_argument('--sfx')
ap.add_argument('--name', default=None); ap.add_argument('--range'); ap.add_argument('--skip-qa', action='store_true'); ap.add_argument('--no-auto-sfx', action='store_true'); ap.add_argument('--check-only', action='store_true')
a = ap.parse_args(); W = os.path.abspath(a.work)
def run(*cmd, ok_codes=(0,)):
    print('$', ' '.join(map(str, cmd)), flush=True); r = subprocess.run(list(map(str, cmd)))
    if r.returncode not in ok_codes: sys.exit(f'步骤失败：{cmd[1] if len(cmd) > 1 else cmd[0]}')
    return r.returncode
run(sys.executable, f'{S}/build.py', W)
html = os.path.join(W, 'scene.html')
run(sys.executable, f'{S}/errcheck.py', html)
if not a.skip_qa:
    rc = run(sys.executable, f'{S}/qa.py', html, '--out', os.path.join(W, 'qa'), ok_codes=(0, 1))
    if rc == 1: sys.exit('质量检查有 FAIL：看 qa/report.txt 和 qa/shotNN.jpg，修好再跑。')
if a.check_only: sys.exit(0)
name = a.name or 'video'
# total length
import asyncio
from playwright.async_api import async_playwright
sys.path.insert(0, S); from _chrome import launch
async def total():
    async with async_playwright() as p:
        b = await launch(p); pg = await b.new_page(); await pg.goto('file://' + html); await pg.wait_for_timeout(500)
        t = await pg.evaluate('TOTAL'); await b.close(); return t
T = asyncio.run(total())
audio = None
if not a.range:
    sfx = a.sfx or os.path.join(W, 'sfx.json')
    if os.path.exists(os.path.join(W, 'storyboard.json')) and not a.no_auto_sfx:   # 数据分镜：自动生成音效（手写 sfx.json 一并合入）
        args = [sys.executable, f'{S}/autosfx.py', html, os.path.join(W, '_sfx.json')]
        if os.path.exists(sfx): args += ['--merge', sfx]
        if a.bgm: args += ['--bgm']
        run(*args); sfx = os.path.join(W, '_sfx.json')
    if os.path.exists(sfx):
        cfg = json.load(open(sfx)); cfg['total'] = T
        if a.bgm: cfg['drone'] = False
        json.dump(cfg, open(os.path.join(W, '_sfx.json'), 'w'))
        if a.voice: run(sys.executable, f'{S}/audio.py', os.path.join(W, '_sfx.json'), os.path.join(W, 'mix.wav'), a.voice); audio = os.path.join(W, 'mix.wav')
        else:
            run(sys.executable, f'{S}/audio.py', os.path.join(W, '_sfx.json'), os.path.join(W, 'sfx.wav')); audio = os.path.join(W, 'sfx.wav')
            if a.bgm:
                run('ffmpeg', '-v', 'error', '-y', '-i', a.bgm, '-i', audio, '-filter_complex',
                    '[0:a]volume=1.0[a];[1:a]volume=0.6[b];[a][b]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95', '-ar', '44100', os.path.join(W, 'mix.wav'))
                audio = os.path.join(W, 'mix.wav')
    elif a.bgm or a.voice: audio = a.bgm or a.voice
rargs = [sys.executable, f'{S}/render.py', html, os.path.join(W, 'out'), audio or '-', f'{name}.mp4']
if a.range: rargs += ['--range', a.range]
run(*rargs)
if a.range: sys.exit(0)
src = os.path.join(W, 'out', f'{name}.mp4'); dst = os.path.join(W, f'{name}.mp4')
run('ffmpeg', '-v', 'error', '-y', '-i', src, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '26', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', dst)
print('交付文件:', dst)
