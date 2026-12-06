"""环境检查：开工前先跑一次。缺什么就打印怎么装。
用法: python3 check_env.py"""
import shutil, subprocess, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
ok = True
def row(name, good, fix=''):
    global ok
    print(('[OK]  ' if good else '[缺]  ') + name + ('' if good else '  →  ' + fix)); ok &= good
row('Python ≥ 3.9', sys.version_info >= (3, 9), '安装新版 Python')
for mod, pipn in [('playwright', 'playwright'), ('numpy', 'numpy'), ('PIL', 'pillow'), ('scipy', 'scipy')]:
    try: __import__(mod); row(f'python 包 {pipn}', True)
    except ImportError: row(f'python 包 {pipn}', mod == 'scipy', f'pip install {pipn}' + ('（可选：音乐分析/音效滤波用）' if mod == 'scipy' else ''))
row('ffmpeg', bool(shutil.which('ffmpeg')), 'macOS: brew install ffmpeg；Ubuntu: apt install ffmpeg；Windows: winget install ffmpeg')
from _chrome import chrome
c = chrome()
if c: row(f'浏览器 {c}', True)
else:
    try:
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p: p.chromium.launch().close()
        row('浏览器（playwright 自带 chromium）', True)
    except Exception:
        row('浏览器', False, 'python -m playwright install chromium，或设置 CHROME_PATH 指向 Chrome')
try:
    out = subprocess.run(['fc-list', ':lang=zh'], capture_output=True, text=True).stdout
    row('中文字体（Noto Serif/Sans CJK 推荐）', 'Noto' in out or 'CJK' in out or bool(out.strip()), '安装 Noto Serif CJK SC / Noto Sans CJK SC（字幕和片名用）')
except FileNotFoundError:
    print('[?]   中文字体：无法检测（非 Linux），请确认已安装 Noto Serif CJK SC / Noto Sans CJK SC')
print('\n环境齐全，可以开工。' if ok else '\n先补齐上面标「缺」的项目。')
sys.exit(0 if ok else 1)
