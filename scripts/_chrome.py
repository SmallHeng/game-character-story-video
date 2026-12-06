"""共用：找浏览器。优先 CHROME_PATH 环境变量，其次常见安装位置，都没有就用 playwright 自带的 chromium。"""
import os
def chrome():
    for c in [os.environ.get('CHROME_PATH', ''), '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium',
              '/usr/bin/chromium-browser', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
              r'C:\Program Files\Google\Chrome\Application\chrome.exe', r'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe']:
        if c and os.path.exists(c): return c
    return None
async def launch(p):
    exe = chrome()
    return await (p.chromium.launch(executable_path=exe) if exe else p.chromium.launch())
