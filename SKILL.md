---
name: game-character-story-video
description: Makes a complete narrated story video (MP4) about a video-game character, plus a vertical cover and post titles. Use when the user asks to make a video about a game character, e.g. "做《某游戏》的某某角色" or "make a story video of a character from a game". Researches the lore, writes captions and a storyboard, renders flat-illustration scenes with paper texture, layered light and animated original characters via headless Chrome + ffmpeg.
---

# 游戏角色故事视频

用户通常只说一句“做《某游戏》的某某角色”，要的是一条完整成片，最好再配封面和发布文案。调研、文案、分镜、画面、动作、音效、渲染都由你完成。用户没要求审稿时，不要停下来等确认：文案和分镜写好后发给用户看一眼，然后直接接着做。

## 第 0 步：先认清自己是哪个 agent，读对应的适配说明

| 判断依据 | 读这个 |
|---|---|
| 有 SendUserFile / SendUserMessage 工具，或者是 Claude Code | `adapters/claude.md` |
| 你是 OpenAI Codex（CLI / IDE / ChatGPT 桌面 App） | `adapters/codex.md` |
| 你是 Google Antigravity 里的 agent | `adapters/antigravity.md` |
| 都不确定 | `adapters/generic.md` |

适配说明里写的是：怎么把东西交给用户、长时间渲染怎么跑、环境怎么准备、skill 装在哪。下面的流程对所有 agent 都一样。

## 质量标杆（必须达到）

先看 `references/reference_frames.jpg`。用户拿来比的是这种水准：**画面满、景别近、人物在动、光影有层次、整片铺纸纹**。“全景小人站在空背景里”的片子会被嫌简陋。`scripts/qa.py` 会自动检查，FAIL 必须修掉才能渲染。

## 角色造型：画出标志特征（必须做到）

- 主角和重要配角要**一眼认得出**：用本 skill 的扁平插画风格，画出角色的标志特征（发色发型、耳朵、肤色、发光眼、角、蒙眼布、兜帽、盔甲配色、胸前徽记、标志性武器）。做法见 **`references/look.md`**：调研时填特征卡，写进 storyboard.json 的 `look` / `cast`。
- **画特征，不描原画**：不拿官方原画、截图、游戏模型描摹或贴图，画面里不放游戏 logo、UI 和官方美术。徽记用通用形状（锚、星、树、眼……）代替官方纹章。
- 名牌（namecard）照常在角色第一次出场时写出名字和身份；路人、士兵等无名角色继续用原创通用造型。

## 流程

### 1. 准备
- 跑 `python3 scripts/check_env.py`，缺什么按提示补齐。
- **先弄清音频是什么**：用户给的 mp3 可能是配音，也可能是纯背景音乐。听不出来就直接问，别猜。
- 用户提到“另一个对话里发过的视频或图片”时，说明你看不到，请他在当前对话重新发。

### 2. 先查角色长相，再动笔（必须做，减少返工）
画任何角色之前（视频里的人物、封面都算），先弄清楚他长什么样（参考图只用来提取特征和颜色，不描摹、不放进画面）：
1. **用户给了原画/截图**：以它为准。
2. **没给图**：用网页搜索查角色外观，至少搜两次（如「角色名 原画」「角色名 外观 / appearance」「角色名 wiki」），读 wiki 的外观描述，能看图就看图。造型随时期变化时，选故事高潮那个时期。
3. 逐项写下：头发（颜色＋造型）、脸（肤色、耳朵、角、胡子、伤疤）、眼（发光？蒙眼？墨镜？）、头饰、服装款式（敞怀/重甲/长袍/兜帽）和主配色、徽记、武器（种类、刃色、护手形状、发光色）、周身特效（魔雾、触须、火焰）。
4. 填成特征卡 `look`（重要配角填 `cast`），见 `references/look.md`；有图就用 `scripts/palette.py` 取色。
5. 先出封面或一张 `bust` 半身像，自己和参考对照：**头发、服装、武器**三项都要一眼对得上，对不上先改特征卡，再做后面的镜头。
把特征卡和这张图跟文案一起发给用户看一眼，然后继续。

### 3. 调研剧情
至少 3 个来源（游戏 wiki、官方资料、可靠的剧情梳理），按事件分别搜。整理角色时间线：出身 → 动机 → 关键事件 → 抉择或结局 → 后续下落。记下能做成画面的细节（地点、道具、数字），以及**每个配角在故事里的身份**。
- 说法冲突时取主流，并在文案消息里提一句；多结局要写明选了哪个。全部用自己的话写。

### 4. 文案与分镜
- 结构：钩子（0–5 秒，最戏剧化的一刻）→ 转折句（拉回过去）→ 主线 → 高潮或抉择 → 余韵（最后一句回扣钩子）→ 片名。
- 一个镜头 = 一句话 = 两行字幕（第 1 行 6–12 字，第 2 行 6–14 字），关键词用 `**…**` 标出。句子短、口语化，多用对仗和反差。
- 镜头数：每分钟约 12–14 个。
- **留人结构**：每 20–30 秒埋一个悬念句（如“可他不知道，这一步会毁掉一切”“真正的背叛，才刚刚开始”），在分镜里标 `"hook": true`；默认**不加章节卡**（“第一章”这类标题卡会打断叙事，用户明确要求时才用 chapter），章节转换靠调色变化和转场（burn/ink/flash）完成；高潮句用 `captionStyle: "center"` 的大字幕，关键词按情绪换色（危险用 red，冰冷用 blue）。
- **情绪要画在脸上**：每个有人物的镜头想清楚角色此刻的表情（expr），情绪句配 dolly_face 推近，最大的反转前用一次 silence 音乐留白。
- **讲设定时用资料画面**：地图路线、时间轴、人物关系图、角色档案卡（map / timeline / relations / dossier），每片 2–4 个。
- 分镜表每行写：字幕 / 场景 / 景别 / 人物和**动作** / 道具和特效。把文案和分镜表发给用户，然后继续。

### 5. 写 storyboard.json（用积木，不写绘图代码）
- 在工作目录写 `storyboard.json`，完整写法见 **`references/storyboard.md`**，例子见 `examples/storyboard_demo/`。
- 顶层写 `look`（主角特征卡）和 `cast`（重要配角特征卡），主角演员写 `"hero": true`，配角写 `"as": "id"`，造型和武器自动套上，全片保持一致。
- 场景、景别、人物、动作、道具、特效、前景都从积木清单里选。每个有人的镜头至少一个动作，大部分镜头用 medium / close / ots / profile 景别，并且都要有前景（fg）或特效（fx / weather）。
- 主角第一次正式亮相、立誓、高光时刻用 `bust` 半身像镜头（3/4 侧脸，标志特征最清楚），每片 2–3 个。
- 每一两个镜头用一个大特效（光柱、斩击、能量环、法阵、旋涡……），群戏用 crowd，情绪最重的句子用侧脸或双眼特写。
- 选一个和故事相关的**贯穿意象**（顶层 motif），在开头、中段回忆和结尾的镜头里出现。
- 积木拼不出来的少数镜头：先试组合，再用 `custom` 叠加，最后才用 `draw` 整镜自定义（见 `references/rig.md`）。
- **分批写**：每写 8–10 个镜头就跑 `python3 scripts/make.py <工作目录> --check-only`（构建 + 报错扫描 + 质量检查），打开 `qa/shotNN.jpg` 和参考图对比，FAIL 全部修掉再写下一批。

### 6. 声音
- **纯背景音乐**：`python3 scripts/bgm.py music.mp3` 找出安静段、响亮段和强起音点。在 storyboard.json 里用 `anchors`（第 N 镜开始的秒数）把开场钩子、高潮、片名卡上去，`end` 设成音乐长度减 0.5 秒左右。高潮放在响亮段，沉寂章节放在安静段。
- **配音**：用 `ffmpeg -af silencedetect=n=-35dB:d=0.25` 找句间停顿，把每句起止用 `anchors` 或每镜 `dur` 对齐。配音和背景音乐可以同时给（`--voice` + `--bgm`），说话时音乐和音效会自动压低，停顿时恢复。
- **配音质量**：建议用户选有情绪的音色，语速有快慢，关键词前停半拍。
- **音效和冲击画面是自动的**：make.py 会按分镜里的动作、道具、特效、天气自动生成音效（挥剑、碰撞、倒地、脚步、马蹄、魔法、雷电、火焰、雨、欢呼、转场、片名重击……），并在打击时刻自动加屏幕抖动、镜头猛推、反色冲击帧、火花和尘土。你要做的是把动作的时间点设计好（见 references/storyboard.md「冲击效果与音效」）。需要额外音效时写 `sfx.json` 补充，会自动合并。
- 不承诺 AI 配音；可以建议用户用剪映等工具生成后发回来。

### 7. 渲染与交付
- `python3 scripts/make.py <工作目录> [--bgm 音乐.mp3 | --voice 配音.mp3] --name 片名`：一条命令完成构建、检查、合成音频、渲染、压缩。
- 渲染约 1 分钟一个镜头。单条命令有超时限制时，用 `--range 1-8`、`--range 9-16`……分批渲染，最后不带 `--range` 再跑一次完成拼接。
- 只改某几个镜头时，删掉 `out/partNN.mp4`（NN 从 00 开始）再跑，其他镜头会跳过。
- 交付方式按适配说明。回复里一两句话说明内容、选的结局、音频情况，再给一个下一步建议。

### 8. 封面（默认一起做）
竖版 1080×1440：红底小标签（游戏名）、米白粗衬线大标题、两行引语（第二行金黄色），下面是带标志特征的 3/4 侧脸大半身像 + 标志性武器 + 发光圆月背景。在 storyboard.json 写 `cover`，跑 `python3 scripts/cover.py <工作目录>` 出 `cover.png`，自己看一遍像不像，不像就补特征卡。详见 `references/cover.md`。

### 9. 发布标题与文案（用户要时）
见 `references/copy.md`：主推“他本是……却……”句式，给标题备选、三种长度的文案和话题标签。

## 文件一览
- `templates/engine.html`：字幕、标签、叠化、片尾引擎；`templates/lib/`：绘图库（helpers*.js）、骨骼人物（rig.js）、角色特征和武器（traits.js）、积木（blocks.js）、封面（cover.js）
- `scripts/`：check_env · build · errcheck · qa · make · render · shots · pose_test · bgm · audio · cover
- `references/`：storyboard（积木清单）· look（角色特征卡）· richness（画面清单）· rig（手写镜头）· cover · copy · reference_frames.jpg
- `examples/viego/`：手写代码的完整参考片（43 镜头、卡 BGM）。佛耶戈的特征卡在 `look.json`（封面）和 `custom_look.js`（镜头里用 `viego({...})` 画），`cover.png` 是按特征卡出的封面
- `examples/yasuo/`：亚索完整 storyboard（42 镜头）+ 特征卡 + 封面：高马尾、翼形单肩甲、腰带飘带、刀收腰间（weaponPose:waist）、`tornado` 特效和 `wind` 天气
- `examples/storyboard_demo/`：积木写法示范（原创小故事，17 镜头），演示 `look` / `cast` / `hero` / `as` / `holds:"weapon"` / `bust` 半身像和 `cover` 封面
- `adapters/`：各 agent 的适配说明
