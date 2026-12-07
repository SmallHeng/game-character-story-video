"""自动质量检查：不合格的镜头列出来，改到全部通过再渲染。
用法: python3 qa.py <scene.html> [--out qa_dir] [--only 3-10]
检查项（每个镜头）:
  FAIL 人头压字幕     : 人物头部和字幕框重叠（数据分镜镜头）
  FAIL 画面太空       : 数据分镜里既没有人物也没有道具（特写除外）
  WARN 层次不够       : 数据分镜里没有前景、特效或天气中的任何一项
  WARN 画面偏空       : 图像边缘密度和明暗层次都很低（手写镜头也会检查）
  FAIL 几乎不动       : 关掉镜头平移后，前后两帧差异太小（人物和环境都没动）
  WARN 人物太小       : 非远景镜头里，最大的人物不到画面高度 42%
  WARN 没有人物动作   : 数据分镜里有人物却没有任何 action
  WARN 留人悬念间隔太长 : 连续超过 35 秒没有标记 "hook": true 的悬念句（整片检查）
输出: 终端报告 + qa_dir/report.txt + qa_dir/shotNN.jpg（中间帧，方便查看）
退出码: 有 FAIL 时为 1
阈值按参考片（examples/viego，v3 成片）校准：参考片没有 FAIL。"""
import asyncio, os, sys, io, json
import numpy as np
from PIL import Image
from playwright.async_api import async_playwright

html = os.path.abspath(sys.argv[1])
out = 'qa'; only = None
args = sys.argv[2:]
for i, a in enumerate(args):
    if a == '--out': out = args[i + 1]
    if a == '--only': lo, hi = args[i + 1].split('-'); only = (int(lo), int(hi))
os.makedirs(out, exist_ok=True)
EDGE_MIN, STD_MIN, MOTION_MIN, SIZE_MIN = 1.3, 15.0, 1.2, 0.42

def chrome():
    for c in [os.environ.get('CHROME_PATH', ''), '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
              '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
              r'C:\Program Files\Google\Chrome\Application\chrome.exe']:
        if c and os.path.exists(c): return c
    return None

def stats(png, mask_cap=True):
    im = Image.open(io.BytesIO(png)).convert('L').resize((480, 270))
    a = np.asarray(im, dtype=np.float32)
    if mask_cap: a = a.copy(); a[30:95, 35:300] = a.mean()     # 遮掉字幕区域
    gx = np.abs(np.diff(a, axis=1)).mean(); gy = np.abs(np.diff(a, axis=0)).mean()
    return a, (gx + gy) / 2, a.std()

async def main():
    async with async_playwright() as p:
        exe = chrome()
        b = await (p.chromium.launch(executable_path=exe) if exe else p.chromium.launch())
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080})
        await pg.goto('file://' + html); await pg.wait_for_timeout(800)
        await pg.evaluate('window.__NOPAN=true')
        scenes = await pg.evaluate('SCENES.map(s=>[s.s,s.e,!!s.custom])')
        hooks = await pg.evaluate('SCENES.map(s=>[s.s,!!s.hook])')
        rows = []; nfail = 0
        for i, (s, e, custom) in enumerate(scenes):
            n = i + 1
            if only and not (only[0] <= n <= only[1]): continue
            d = e - s; tm = s + min(3.2, d * .75); ta = s + .5; tb = e - .5
            probs = []
            await pg.evaluate(f'render({tm})')
            cap = await pg.evaluate("(()=>{const r=document.getElementById('cap').getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]})()")
            q = await pg.evaluate(f'(window.__QA||{{}})[{i}]||null')
            png = await pg.screenshot(type='jpeg', quality=80)
            open(os.path.join(out, f'shot{n:02d}.jpg'), 'wb').write(png)
            _, edge, std = stats(png)
            if q:
                L, T, R, B = cap
                for a in q['actors']:
                    if a.get('special'): continue
                    hr = a['h'] * .09; hx, hy = a['x'], a['y'] + hr
                    if hx + hr > L and hx - hr < R + 20 and hy + hr > T and hy - hr < B + 10:
                        probs.append(('FAIL', f"人头压字幕（{a['id']} 头部约在 x={hx:.0f}, y={hy:.0f}；字幕框 {L:.0f}-{R:.0f} × {T:.0f}-{B:.0f}）"))
                special = q['cam'] in ('face', 'eyes', 'hand')
                if not special and not q['actors'] and not q.get('nprops'): probs.append(('FAIL', '画面太空（没有人物也没有道具；加角色或道具，或改用特写）'))
                if not special and not q.get('layers'): probs.append(('WARN', '层次不够（加 fg 前景、fx 特效或 weather 天气至少一项）'))
                if q['actors'] and not special and not q.get('acting'): probs.append(('WARN', '没有人物动作（给至少一个角色加 actions）'))
                if q['cam'] not in ('wide', 'face', 'eyes', 'hand') and q['actors']:
                    big = max(a['h'] for a in q['actors']) / 1080
                    if big < SIZE_MIN: probs.append(('WARN', f'人物太小（最大约占画面高度 {big:.0%}，建议 medium/close 景别或 scale≥1.2）'))
            if edge < EDGE_MIN and std < STD_MIN: probs.append(('WARN', f'画面偏空（边缘密度 {edge:.1f}、明暗层次 {std:.1f} 都偏低；对照参考图看是否需要加东西）'))
            await pg.evaluate(f'render({ta})'); a1, _, _ = stats(await pg.screenshot(type='jpeg', quality=70))
            await pg.evaluate(f'render({tb})'); a2, _, _ = stats(await pg.screenshot(type='jpeg', quality=70))
            motion = float(np.abs(a1 - a2).mean())
            if motion < MOTION_MIN: probs.append(('FAIL', f'几乎不动（前后帧差 {motion:.2f} < {MOTION_MIN}；给人物加动作或加环境运动）'))
            rows.append((n, s, e, edge, std, motion, probs))
            nfail += sum(1 for p_ in probs if p_[0] == 'FAIL')
        await b.close()
    lines = []
    hk = [t for t, h in hooks if h]
    if any(h for _, h in hooks) or len(hooks) > 12:
        marks = [0.0] + hk + [scenes[-1][1]]
        gaps = [(marks[k], marks[k + 1]) for k in range(len(marks) - 1) if marks[k + 1] - marks[k] > 35]
        for g0, g1 in gaps: lines.append(f'[WARN] 整片：{g0:.0f}s–{g1:.0f}s 之间 {g1 - g0:.0f} 秒没有悬念句（给中间某个镜头加 "hook": true 并写成悬念句）')
    for n, s, e, edge, std, motion, probs in rows:
        status = 'FAIL' if any(p_[0] == 'FAIL' for p_ in probs) else ('WARN' if probs else ' OK ')
        lines.append(f'[{status}] 镜头{n:02d} {s:6.1f}-{e:6.1f}s  edge={edge:4.1f} std={std:4.1f} motion={motion:4.2f}')
        for lvl, msg in probs: lines.append(f'        {lvl}: {msg}')
    lines.append(f'\n共 {len(rows)} 个镜头，FAIL {nfail} 项。' + ('全部通过，可以渲染。' if nfail == 0 else '先修 FAIL 再渲染。'))
    rep = '\n'.join(lines); print(rep); open(os.path.join(out, 'report.txt'), 'w').write(rep)
    sys.exit(1 if nfail else 0)

asyncio.run(main())
