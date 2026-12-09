# 🎬 game-character-story-video

**一句话出片的游戏角色故事视频 Agent Skill**

对你的 AI agent 说一句「做《某游戏》的某某角色」，它会自动完成：查资料 → 写解说文案和分镜 → 用代码画出带纸纹质感、多层光影、人物会动的扁平插画画面 → 配音效或背景音乐 → 渲染出完整 MP4。另外还能做竖版封面，写发布标题和文案。

支持 **Claude（Claude Code / claude.ai）**、**OpenAI Codex**、**Google Antigravity**，以及其他兼容 [Agent Skills 开放标准](https://agentskills.io/) 的 agent。

![参考画面](references/reference_frames.jpg)

> 上图是参考片的抽帧。

---

## ✨ 特点

- **全流程自动**：调研、文案、分镜、画面、动作、音效、渲染、压缩，一条命令跑完
- **人物会动**：带关节的骨骼人物，会走、跪、坐、伸手、刺击、倒下、拥抱、骑马冲锋，自带呼吸、眨眼，披风和头发随风飘
- **画面丰富**：纸纹质感、单主色调色、装饰线条层、多层视差背景、场景自动摆满陈设、群像、舞台式布景、光柱/斩击/能量环/法阵/旋涡等大特效、侧脸特写、贯穿意象、镜头推拉摇移
- **用积木写分镜**：agent 只需要写一份 `storyboard.json`，从 28 种场景、10 种景别、15 种角色、近 50 种动作、19 种道具、30 多种特效里组合，不用写绘图代码，不同模型做出来的质感也接近
- **自动质量检查**：人头压字幕、画面太空、人物不动、人物太小，查出问题会拦下来，修好才渲染
- **自动音效 + 冲击画面**：挥剑、碰撞、倒地、脚步、马蹄、魔法、雷电、火焰、雨、欢呼、转场……按分镜自动合成并和画面对齐；打击时刻自动加屏幕抖动、镜头猛推、反色冲击帧、火花和尘土。全部程序合成，不需要任何音频素材
- **卡背景音乐**：分析音乐的安静段、高潮段和重拍点，把关键镜头卡上去
- **多 agent 适配**：同一份 skill，agent 先判断自己是谁，再读对应的适配说明（怎么交付文件、长时间渲染怎么跑）
- **会演戏**：12 种表情（悲伤、哭泣、愤怒、怒吼、震惊、恐惧、微笑、痛苦、坚定、冷漠……）随动作自动切换；镜头内推近到脸、倾斜、虚化、手持晃动、猛推
- **转场与字幕**：水墨、燃烧、甩镜、推进、闪白、圆形展开、黑场等转场；高潮大字幕、关键词按情绪换色、打击时字幕跟着震、章节标题卡
- **设定资料画面**：地图路线动画、时间轴、人物关系图、角色档案卡
- **声音设计**：配音时音乐自动压低（侧链），大反转前的音乐留白，留人悬念句检查
- **配套封面和文案**：1080×1440 竖版封面，以及「他本是……却……」式的标题和文案

## 🎨 关于角色形象

角色会画出**标志特征**，让观众一眼认出是谁：发色发型、精灵耳、角、獠牙、发光眼、蒙眼布、兜帽、墨镜、机械臂、盔甲配色、胸前徽记、标志性武器（巨剑、法杖、弯刃、手枪……）。调研时给角色填特征卡，写进 storyboard.json 的 `look` / `cast`，视频和封面保持一致，详见 `references/look.md`。

全部用本 skill 自己的扁平插画风格绘制：不描摹官方原画、截图或游戏模型，画面里不放游戏 logo、UI 和官方美术，徽记用通用形状代替官方纹章。

本项目与任何游戏公司无关。`examples/viego/` 是一期以《英雄联盟》佛耶戈背景故事为题材的解说示范，画面全部由本 skill 绘制；佛耶戈的特征卡见 `examples/viego/look.json`。

---

## 📦 安装

### 方式一：一键安装（推荐）

```bash
git clone https://github.com/SmallHeng/game-character-story-video.git
cd game-character-story-video
python3 install.py                 # 自动装到本机已安装的 agent
# python3 install.py --all         # 所有支持的目录都装一份
# python3 install.py --project 路径 # 只装到某个项目里
```

### 方式二：手动复制

把整个文件夹放到对应目录：

| Agent | 用户级（所有项目可用） | 项目级 |
|---|---|---|
| Claude Code | `~/.claude/skills/` | `.claude/skills/` |
| Claude（claude.ai / 桌面 App） | 把文件夹打包成 zip，改后缀为 `.skill` 上传 | — |
| OpenAI Codex | `~/.agents/skills/`（装好后重启 Codex） | `.agents/skills/` |
| Google Antigravity | `~/.gemini/antigravity/skills/` | `.agents/skills/`（旧版 `.agent/skills/` 也可） |

> Antigravity 有用户反馈全局技能不一定被自动发现。没触发时请装到项目级，或者在对话里输入 `/game-character-story-video` 手动调用。

### 运行环境

| 依赖 | 安装 |
|---|---|
| Python 3.9+ | — |
| Python 包 | `pip install playwright numpy pillow scipy` |
| 浏览器 | 本机 Chrome，或 `python -m playwright install chromium`；不在常见位置时设置环境变量 `CHROME_PATH` |
| ffmpeg | macOS `brew install ffmpeg` · Ubuntu `apt install ffmpeg` · Windows `winget install ffmpeg` |
| 中文字体 | Noto Serif CJK SC、Noto Sans CJK SC（字幕和片名用） |

装好后检查一下：

```bash
python3 scripts/check_env.py
```

---

## 🚀 使用

装好后，直接对 agent 说：

```
做《某游戏》的某某角色，大概 3 分钟
```

可以附加要求，比如「这是背景音乐（附 mp3），按音乐长度做」「重点讲某段剧情」「再做一张封面和发布文案」。

### 自己先跑个示范

```bash
mkdir -p video_work/demo && cp examples/storyboard_demo/* video_work/demo/
python3 scripts/make.py video_work/demo --check-only   # 构建 + 报错扫描 + 质量检查
python3 scripts/make.py video_work/demo --name 守桥人   # 出片（17 个镜头约 12 分钟）
```

### 常用命令

| 命令 | 作用 |
|---|---|
| `python3 scripts/make.py <目录> --check-only` | 构建、报错扫描、质量检查（每写一批镜头跑一次） |
| `python3 scripts/make.py <目录> --bgm 音乐.mp3 --name 片名` | 一键出片（配背景音乐） |
| `python3 scripts/make.py <目录> --voice 配音.mp3 --name 片名` | 一键出片（配音，音效自动压低） |
| `python3 scripts/make.py <目录> ... --range 1-8` | 分批渲染（单条命令有超时限制时用），最后不带 `--range` 再跑一次完成拼接 |
| `python3 scripts/bgm.py 音乐.mp3` | 分析背景音乐的段落和重拍点 |
| `python3 scripts/qa.py <目录>/scene.html` | 单独跑质量检查 |
| `python3 scripts/pose_test.py scene.html "king({x:300,y:1000,s:.8,walk:1})"` | 单独预览人物和姿势 |
| `python3 scripts/cover.py <工作目录>` | 按 storyboard.json 的 look + cover 出带角色特征的竖版封面 |

---

## 🧱 分镜怎么写（积木示例）

```json
{
  "caption": ["那一夜的桥上，", "他把剑**转向了队长**。"],
  "location": "灰河 · 石桥",
  "scene":  {"preset": "bridge", "time": "night", "weather": "rain", "palette": "cold_blue"},
  "camera": {"shot": "medium", "angle": "low", "move": "push_in"},
  "actors": [
    {"role": "warrior", "x": 0.42, "holds": "sword",
     "actions": [{"t": [0, 1.4], "do": "walk_in"}, {"t": [1.8, 2.3], "do": "thrust"}]},
    {"role": "knight", "x": 0.68, "facing": "left",
     "actions": [{"t": [2.3, 3.4], "do": "fall_back"}]}
  ],
  "fx": ["lightning@2.3", "shake@2.3", "flash@2.3"],
  "fg": "spears"
}
```

完整的积木清单见 [`references/storyboard.md`](references/storyboard.md)。

---

## 📁 目录结构

```
├── SKILL.md              # agent 读的主流程（所有 agent 共用）
├── adapters/             # 各 agent 的适配说明：claude / codex / antigravity / generic
├── templates/
│   ├── engine.html       # 字幕、标签、叠化、片尾引擎
│   └── lib/              # 绘图库、骨骼人物（rig.js）、积木（blocks.js）
├── scripts/              # check_env / build / errcheck / qa / make / render / shots / bgm / audio / cover / pose_test
├── references/           # 积木清单、画面质量清单、手写镜头说明、封面、文案、参考截图
├── examples/
│   ├── viego/            # 参考片：43 个镜头的手写代码，卡背景音乐；look.json 特征卡 + cover.png 封面
│   └── storyboard_demo/  # 积木写法示范：原创小故事，17 个镜头，含 look/cast 特征卡、bust 半身像、cover 封面
└── install.py            # 一键安装到本机各 agent
```

## ❓ 常见问题

**渲染要多久？** 大约 1 分钟一个镜头，3 分钟的片子（40 多个镜头）约 45 分钟。

**能自动配音吗？** 不内置 AI 配音。可以用剪映等工具生成配音或准备背景音乐，再交给 agent 按音频对齐重渲。

**能让角色长得像游戏里那样吗？** 能认出来。调研时给角色填特征卡（发色发型、耳朵、发光眼、角、盔甲配色、徽记、标志性武器），视频和封面都按特征卡画，见 `references/look.md`。画法是本 skill 自己的扁平插画风格，不描摹官方原画。

**不同 agent 做出来一样吗？** 画面质感由积木库和质量检查保证，基本一致；分镜构思和积木没覆盖到的自定义镜头，会受模型能力影响。
