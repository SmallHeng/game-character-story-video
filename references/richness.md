# 让画面“满”起来（质量标杆）

参考图：`references/reference_frames.jpg`（参考片 v3 的抽帧）。每批镜头抽帧后，拿自己的结果和它对比：景别、密度、光影要在同一水平。

## 每个镜头至少满足 4 项
1. **近景大人物**：medium / close / ots 为主，人物占画面高度一半以上，脚可以出画。
2. **多层背景**：场景预设本身已有 3–5 层；手写时用 ridges / clouds / stars / bricks / stained / banner / chandelier。
3. **光**：lampcone 光锥、godrays 体积光、shadows 墙上投影、人物轮廓光（rim 自动按色调给）。
4. **前景虚化遮挡**：fg 选一个（pillars / curtain / branches / rocks / bars / candles / spears / sails / petals / mist）。
5. **粒子与环境运动**：weather（rain / snow / mist / embers / petals / dust）、ravens 鸦群、背景路人。
6. **道具讲故事**：卷轴、信、地图、王冠、金币、镜子、锁链、棺材、篝火……
7. **人物动作 + 互动**：每镜至少一个 action；多人时要有因果（伸手↔跪下、刺击↔倒下）。

## 景别节奏
远景只用来交代环境（一章最多一个）。相邻镜头的景别要变化：medium → close → ots → face → wide → medium … 情绪最重的那一句给面部或双眼特写。

## 色调
按章节换 palette，同一章节内保持一致：回忆和温情用 sepia / warm_dusk，冲突用 danger_red，夜和悲伤用 cold_blue，超自然用 teal / purple。

## 版式
字幕在左上（x 175–~1000，y 150–~360），人物头部别放进去；需要在左边放人物时，用 medium/close 让头部低于 y≈380，或者把人物放到画面右侧。qa.py 会检查。
