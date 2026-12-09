# 竖版封面（1080×1440）

版式（参考用户的系列封面，从上到下）：
1. 红底小标签：游戏名
2. 米白粗衬线大标题：角色名或「称号·名字」
3. 两行引语：第一行白字讲前半生，第二行金黄字讲反转结局（主推“他本是……却……”的反差句，每行 12–16 字）
4. 下面是角色的 **3/4 侧脸**大半身像（双眼、鼻梁、近侧耳朵都看得见）：**画出特征卡里的标志特征**（发色发型、耳朵、角、发光眼、盔甲配色、徽记），标志性武器斜立在身侧，身后一轮发光圆月或光源，配代表性背景

## 一条命令出图

在 storyboard.json 里写好 `look`（见 `references/look.md`）和 `cover`：

```json
"cover": {
  "tag": "魔兽世界",
  "title": "吉安娜",
  "lines": ["轻信和平，害死父亲，家园被炸平", "最后举起亡父的船锚，扛起海国旗"],
  "bg": "sea",              // castle（默认）/ sea / city / forest / fire / void
  "palette": "cold_blue",   // 同视频调色板
  "facing": "left",         // 角色朝向，默认朝左、武器在右
  "view": "34"              // 默认 3/4 侧脸；"profile" 改回纯侧脸剪影式
}
```

```bash
python3 scripts/cover.py <工作目录>        # 输出 <工作目录>/cover.png，同时留下 cover.html
```

可选微调：`crop:"waist"`（人物缩小一点，露出腰带、腰甲和飘带；配 `cropS` 缩放、`cropY` 上下位置）、`wind`（周身旋风颜色：背景龙卷风 + 腰间风环 + 落叶，`leaves` 落叶色、`tornadoX` 龙卷风位置）、`tendrils`（身边缠绕的带刺触须颜色，如破败黑雾 `#0a1214`，边缘自动用发光色）、`aura`（角色身后升起的雾气/魔气颜色，适合亡灵、恶魔、腐化类角色）、`accent`（光点和光晕色，默认取武器/眼睛发光色）、`haloCol`、`discR`、`disc:false`、`headX/headY/headS`（头像位置和大小）、`weapon:{x,y,rot,s}`（武器位置）、`weaponPose:"waist"`（刀收在腰间、手按刀柄，配 `elbow:[x,y]` 调手肘）、`titleSize`、`lineSize`、`textTop`。

## 要求
- 用本 skill 的扁平插画风格画特征，不描摹官方原画、截图或模型，不放游戏 logo。
- 出图后自己看一遍：标题和引语不压脸，武器清楚，3 个以上标志特征一眼可见。不够像就回到特征卡补特征（发色、耳朵、武器发光色这些最有效）。
- 例子：`examples/viego/look.json`（佛耶戈：狂野银发、碎晶冠、敞怀外套、半透明巨剑、触须）→ `python3 scripts/cover.py examples/viego`；`examples/yasuo/look.json`（亚索：高马尾、鼻梁疤、交领、翼形单肩甲、红腰带飘带、缠风太刀、旋风，`crop:"waist"`）；`examples/storyboard_demo/`（原创角色）。
- 特殊需求时可以改生成的 `cover.html` 再用 `python3 scripts/cover.py cover.html 封面.png` 截图。
