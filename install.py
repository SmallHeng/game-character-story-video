"""把本 skill 装到本机已有的 agent 目录（复制，不是链接）。
用法: python3 install.py            # 自动检测已安装的 agent
      python3 install.py --all      # 不管有没有，全部目录都装
      python3 install.py --project <项目路径>   # 装到某个项目的 .claude/skills 和 .agents/skills"""
import os, shutil, sys
SRC = os.path.dirname(os.path.abspath(__file__)); NAME = os.path.basename(SRC)
H = os.path.expanduser('~')
targets = {
    'Claude Code': (os.path.join(H, '.claude'), os.path.join(H, '.claude', 'skills')),
    'OpenAI Codex': (os.path.join(H, '.codex'), os.path.join(H, '.agents', 'skills')),
    'Antigravity': (os.path.join(H, '.gemini', 'antigravity'), os.path.join(H, '.gemini', 'antigravity', 'skills')),
    'Antigravity CLI': (os.path.join(H, '.gemini'), os.path.join(H, '.gemini', 'skills')),
}
def copy(dst_dir):
    os.makedirs(dst_dir, exist_ok=True); dst = os.path.join(dst_dir, NAME)
    if os.path.abspath(dst) == SRC: return print('  (源目录本身，跳过)', dst)
    if os.path.exists(dst): shutil.rmtree(dst)
    shutil.copytree(SRC, dst, ignore=shutil.ignore_patterns('__pycache__', '*.pyc', 'video_work'))
    print('  已安装 →', dst)
if '--project' in sys.argv:
    proj = os.path.abspath(sys.argv[sys.argv.index('--project') + 1])
    for sub in ('.claude/skills', '.agents/skills'): copy(os.path.join(proj, sub))
    sys.exit(0)
done = 0
for name, (marker, dst) in targets.items():
    if '--all' in sys.argv or os.path.exists(marker):
        print(name); copy(dst); done += 1
if not done: print('没检测到已安装的 agent。用 --all 强制安装，或 --project 装到项目里。')
else: print('\n装好后：Codex 需要重启；Antigravity 若未自动触发，输入 /' + NAME + ' 手动调用。然后运行 scripts/check_env.py 检查环境。')
