# storyboard.json 写法（积木清单）

每个镜头用数据描述，不写绘图代码。`scripts/build.py` 会用 `templates/lib/blocks.js` 把它画成和参考片同一质感的画面（纸纹、光影、平移、前景视差都自动加）。完整例子：`examples/storyboard_demo/storyboard.json`。

## 顶层

```json
{
  "game": "游戏名",            // 右上角标签第一行：游戏名 · 角色名
  "character": "角色名",
  "title": {"big": "片名", "sub": "ENGLISH SUBTITLE"},
  "palette": "cold_blue",      // 默认色调
  "motif": {"name": "lantern", "mode": "float", "color": "#e04a2a"}, // 贯穿全片的意象（镜头里写 "motif": true 就出现）
  "anchors": {"1": 0, "24": 113}, // 可选：第 N 镜开始的秒数（卡 BGM），其余按字数分配
  "end": 210.4,                // 可选：最后一镜结束秒数（= 音乐长度）
  "look": {"hair": "#eef0f4", "ears": "elf", "weapon": "staff", …},   // 主角特征卡，见 references/look.md
  "cast": {"father": {…}},     // 可选：重要配角特征卡
  "cover": {"tag": "游戏名", "title": "角色名", "lines": ["前半生", "反转结局"], "bg": "sea"}, // 封面，见 references/cover.md
  "shots": [ … ]
}
```

## 每个镜头

```json
{
  "caption": ["第一行 6–12 字，", "第二行**关键词**放大"],   // ** ** 包住的是关键词；**关键词|red** 换颜色（red/blue/green/purple/white）
  "captionStyle": "center",    // 可选：center = 画面下方居中的超大字幕（高潮句用）；none = 不显示字幕
  "transition": "ink",         // 可选：进入这个镜头的转场（见下方）
  "hook": true,                // 可选：这句是留人悬念句（每 20–30 秒至少一个）
  "chapter": {"no": "第二章", "title": "一封信", "sub": "THE LETTER"},   // 可选：整镜变成章节标题卡。默认不用，用户要求才加
  "location": "地点 · 具体场所",                           // 右上角第二行
  "dur": 5.0,                                              // 可选，默认按字数
  "scene":  {"preset": "hall", "time": "night", "weather": "rain mist", "palette": "sepia"},
  "camera": {"shot": "medium", "angle": "low", "move": "push_in"},
  "actors": [ … ],
  "props":  [ … ],
  "fx":     ["shake@2.3", "flash@2.3", "lampcone:0.45"],
  "fg":     "pillars",
  "namecard": {"name": "名字", "en": "NAME", "sub": "身份", "pos": "bl", "t": 0.8},
  "crowd":  {"kind": "army", "rows": 3, "per": 16, "march": 1, "s": 0.26, "flag": "#8a1e1e"},  // 群像
  "motif":  true,              // 或 {"name":"flower","mode":"field|float|hero","color":"#f0c040"}
  "mono":   true,              // 单主色调色，默认开；false 关闭，或填颜色
  "hud":    true,              // 装饰线条层，默认开；"strong" 加强，false 关闭
  "dress":  true,              // 场景自动摆放陈设道具，默认开
  "custom": "函数名",          // 可选：在积木画面上再叠一层自定义 SVG（custom*.js 里定义 function 名(lt,c){return '...'}）
  "draw":   "函数名"           // 可选：整镜完全自定义（积木拼不出时才用），函数签名 function 名(lt){return '<svg内容>'}
}
```

### scene.preset（场景）
| preset | 场景 | 地面高度 |
|---|---|---|
| hall | 大厅/王座厅：砖墙、柱子、彩窗、旗帜、吊灯、地毯 | 900 |
| chamber | 卧室/小房间：窗、帷幔、蜡烛 | 880 |
| dungeon | 地牢：火把、铁栏 | 990 |
| study | 书房/军营：书架、书桌、蜡烛、窗 | 900 |
| market | 集市：房屋、彩布、天空 | 930 |
| street | 夜街/城市小巷：楼宇窗灯、路灯、湿地面 | 940 |
| castle_view | 远景城堡：山脊、城堡、云 | 1000 |
| field | 原野：树、草、山 | 960 |
| forest | 森林：多层树干、光束 | 970 |
| snow | 雪地：雪山、松树、落雪（固定雪白色调） | 960 |
| sea | 海上：多层海浪、天空（配 prop ship） | 780 |
| harbor | 港口：城堡剪影、水面、木栈道 | 990 |
| bridge | 石桥：河面、桥拱、栏杆 | 900 |
| battlefield | 战场：燃烧的塔、烟、红天（固定血红色调） | 990 |
| ruins | 废墟：断柱、雾 | 980 |
| sanctum | 圣所/神泉：发光水池、石柱（固定墨绿色调） | 860 |
| cliff | 悬崖海边 | 1000 |
| balcony | 露台：日落/月亮、栏杆 | 980 |
| void | 抽象光晕背景（揭示、回忆、特写用） | 980 |
| tomb | 墓地/荒野夜：山脊、雾 | 980 |
| temple | 舞台式神殿：对称柱子、方尖碑、火盆、悬浮岩石、大行星、地面法阵 | 900 |
| arena | 比武场/竞技场：看台、欢呼人群、圆形法阵 | 930 |
| throne_stage | 王座台阶：台阶、王座、旗帜、柱子、火盆 | 900 |
| forge | 铸剑坊：熔炉火海、兵器架、铁砧（固定血红） | 930 |
| underwater | 海底遗迹：光束、石柱、海草、气泡 | 960 |
| demon_tower | 妖塔/魔窟：暗处的红眼、灯火、地面法阵（固定紫色） | 960 |
| garden | 庭院花园：回廊、盆栽、满地花 | 960 |
| pawnshop | 当铺/店铺：整面柜格陈设、招牌、灯笼串、柜台 | 960 |

大部分场景会**自动摆满陈设道具**（兵器架、花瓶、火盆、地毯、屏风、灯笼串、木箱、木桶、招牌、蘑菇、萤火虫……），不需要逐个写。

`time`: day / dusk / night（决定太阳还是月亮、窗外亮暗）。
`weather`（可多个，空格分开）: rain / snow / mist / embers / petals / dust / wind（风线 + 落叶，带风声）。
`palette`: cold_blue / sepia / danger_red / warm_dusk / teal / purple / day / neon_night / snow_white。同一章节保持一致。

### camera
- `shot`: **bust（3/4 侧脸半身像，和封面同一画法：标志特征 + 武器 + 明暗轮廓光，人物在右、朝向字幕；`camera.side: "left"` 放左边。角色介绍、立誓、高光时刻用，每片 2–3 个）** / wide（人物约 0.55 倍）/ full（0.9）/ medium（1.3，脚出画）/ close（1.75，腰以上）/ ots（过肩：第一个演员变成前景大背影，模糊）/ face（正面特写）/ eyes（双眼特写）/ hand（手握道具特写）/ **profile（侧脸大特写）** / **two_profiles（两张侧脸对峙）**。
  - profile / two_profiles 会用 scene 的背景；actor 字段：skin、hair、female、crown、helm、collar、eyes（open/closed/glow）、tear。
  - **大部分镜头用 medium / close / ots**，wide 只用于交代环境，面部和手部特写用来点出情绪。
- `angle`: low（仰拍，人物更大）/ high（俯拍）。
- `move`: push_in / pan_left / pan_right / tilt_up / tilt_down / still，以及镜头内运镜：
  - **dolly_face**：缓慢推近到第一个角色的脸上（情绪句用；中近景里角色有悲伤、哭、震惊、恐惧、愤怒、痛苦的表情或动作时会自动使用）
  - **dutch**：画面倾斜（紧张、失衡、阴谋）
  - **rack**：背景逐渐虚化，焦点落到人物身上
  - **handheld**：轻微手持晃动（慌乱、追逐）
  - **crash_zoom**：开头猛地推近（震惊、揭示）
- `shot` 还可以是设定资料类画面（见下方「设定资料画面」）：map / timeline / relations / dossier。

### actors
```json
{"id": "soldier", "role": "warrior", "x": 0.42, "facing": "right", "scale": 1.4, "dy": 0,
 "holds": "sword", "costume": {"body": "#3a3a40", "cape": "#5a1a1e", "crown": true},
 "eyesClosed": false, "crownOn": 3.2, "ghost": false, "silhouette": false,
 "actions": [{"t": [0, 1.4], "do": "walk_in"}, {"t": [1.8, 2.3], "do": "thrust"}]}
```
- `hero: true` 套用顶层 `look`；`as: "id"` 套用 `cast` 里的特征卡（`costume` 仍可覆盖）。有名有姓的角色都应该这样写，观众才认得出。
- `role`（通用体型模板，配合特征卡使用；无名角色直接用）: king 国王 · queen 王后 · lady 长裙女子 · general 女将军 · knight 重甲骑士 · warrior 轻甲战士 · soldier 士兵（带矛和头盔） · rider 骑士和战马 · hooded 兜帽长袍人 · peasant 平民 · huntress 斗篷女猎手 · scholar 学者 · elder 老人 · child 孩子 · assassin 刺客。
- `x`: 0–1 横向位置；`facing`: left/right；`scale` 覆盖景别默认大小；`dy` 上下微调。
- `expr`: 表情 neutral / sad / cry / rage / shout / shock / fear / smile / pain / determined / cold / dead。动作里也可以随时换：`{"t":[2,2.1],"do":"expr","to":"shock"}`。不写时会按动作自动配（cry→哭，roar→怒吼，lean_pain→痛苦，fall_back→震惊，thrust/slash→坚定，tremble→恐惧……），`"autoExpr": false` 关闭。特写（face/eyes/profile/two_profiles）也支持 expr。
- `holds`: weapon（特征卡里的标志性武器）/ 任一武器名 greatsword runeblade glaive katana dagger staff orb hammer axe scythe claws bow pistol（见 references/look.md）/ sword（剑尖自动指向前方）/ sword_down / spear（矛头按世界方向自动解算：手垂下时朝上，抬臂刺出、过肩投掷时朝前，永远不会戳向自己；要固定角度用 `spearWorld`，单位度，0=竖直向上，90=正前方）/ lamp / crossbow / torch / scroll（hooded）。
- `costume`: 任何 person() 参数，常用 body / sleeve / legs / cape / capeD / skin / hair / crown / helm / plume / plate / beard / tiara / rim，以及 references/look.md 里的全部特征字段。
- 特写（face/eyes/hand）时，第一个 actor 的字段控制特写：`female`、`skin`、`hair`、`crown`、`eyes`（open/closed/opening/glow）、`tear`、`holds`、`sleeve`。

### actions（`t` 为本镜头内的起止秒数，结束后保持最终状态）
| 类别 | do |
|---|---|
| 移动 | walk_in（from:left/right）、walk_out、move_to（x）、run、turn |
| 身体 | kneel、rise、sit、bow、collapse、fall_back、fall_forward、rise_from（从下方升起，如从棺中坐起）、float（漂浮） |
| 手臂 | reach、reach_both、point、raise_arms、raise_item、shake_fist、clap、sew |
| 战斗 | thrust、slash、block、throw |
| 情绪 | cry、tremble、look_up、look_down、nod、talk、lean_to、hug、struggle |
| 搬运 | carry（双手抱着人/物） |
| 显隐 | fade_in、fade_out、dissolve（化作光点散去） |
| 戏剧姿势 | heroic（英雄站姿）、lean_pain（痛苦前倾）、crouch（蹲伏）、arms_spread（张开双臂）、look_back（回头）、roar（仰头怒吼） |
| 骑兵 | ride（走）、gallop（冲锋，加 "cross":true 从一侧冲到另一侧）、rear（扬蹄） |
| 兜帽人 | raise_hand、nod、walk_in |

**每个有人的镜头至少一个 action**，多人镜头最好有互动（一个伸手、一个跪下；一个刺、一个倒下）。

### props（`x`、`y` 为 0–1，`y` 不写就放在地面；`front:true` 画在人物前面）
throne 王座 · bed 床（occupied:true 画出躺着的人：长发铺在枕上、闭眼、手搭被面；可选 hair/skin/dress/blanket 颜色、crown:false 去王冠、flower:false 去花、dead:true 停止呼吸并脸色发白；人物要看清时 s 设 1.3 左右） · table 长桌 · coffin 棺（open:[t0,t1]） · crown 王冠（fall:[t0,t1] 从天而降） · candles 烛台 · coins 金币倾泻 · scroll 卷轴（t 展开，icon 自定义 SVG，cross 打叉） · map 地图（label，burn:[t0,t1]） · mirror 镜子（cracked） · ship 帆船 · campfire 篝火 · chest 宝箱（open） · door 门（close:[t0,t1]） · chains 锁链 · pool 发光水池 · sword_ground 地上的剑 · letter 信件滑入 · flag 旗杆。

### fx（字符串 `名字@时间:参数`）
- 基础：shake@t（画面抖动） · flash@t:颜色（闪白） · lightning@t / bolt@t:x（闪电） · shockwave@t（冲击波） · lampcone:x（吊灯光锥） · godrays:x（体积光） · shadows（人物墙上投影） · glow:x（发光体）
- 大特效：beam:x（光柱） · ring@t:x（地面能量环） · slash@t:x（斩击弧光） · impact@t:x（冲击星芒） · vortex:x（旋涡） · tornado:x（龙卷风/旋风） · portal:x（传送门） · runes:x（地面法阵） · planet:x（大行星） · meteors（陨石火球） · firefloor（地面火海） · arrows[:left]（箭雨）
- 氛围：bokeh（光斑） · fireflies（萤火虫） · ravens（鸦群） · embers（火星）

x 都是 0–1 的横向位置。大特效建议每一两个镜头就用一个，并配合人物动作的时间点（比如刺击在 1.8 秒，就写 slash@1.8、impact@2.1）。

### 转场（transition，写在被进入的镜头上）
fade（默认叠化）· **ink**（水墨晕开）· **burn**（纸张燃烧边缘扫过）· **whip**（快速横扫甩镜）· **zoom**（推进穿越）· **flash**（闪白）· **iris**（圆形展开）· **black**（黑场过渡）· slide（平移）。`transDur` 可改时长。
用法建议：章节切换用 ink / burn / black；同一场景内用默认叠化；节奏快的动作段用 whip；揭示真相用 flash 或 zoom。

### 设定资料画面
```json
{"camera": {"shot": "map"},       "lore": {"title": "王城 → 灰河", "points": [{"x":0.22,"y":0.62,"label":"王城"}, …], "route": [0,1,2]}}
{"camera": {"shot": "timeline"},  "lore": {"title": "十年", "items": [{"year":"十年前","label":"村庄被毁"}, …], "active": 3}}
{"camera": {"shot": "relations"}, "lore": {"center": {"name":"阿岩","sub":"守桥人"}, "nodes": [{"name":"老鹰","sub":"队长","rel":"养育","color":"#e8c06a","dashed":false}, …]}}
{"camera": {"shot": "dossier"},   "lore": {"name":"老鹰","en":"THE CAPTAIN","fields":[["身份","队长"],["结局","战死"]],"stamp":"已故","actor":{"role":"knight","expr":"cold"}}}
```
地图会动画画出路线，时间轴逐个点亮，关系图逐条连线，档案卡逐行出现并盖章。讲背景设定、交代人物、跨越时间时用，信息密度高、显得专业。

### 冲击效果与音效（自动）
- **音效全自动**：每个动作、道具、特效、天气都会自动配声音，时间和画面完全对齐。例如 thrust → 挥剑声 + 刺中声；block → 金属碰撞；fall_back → 倒地闷响；walk_in → 脚步；gallop → 马蹄；impact → 重击；ring → 能量爆发；bolt → 雷声；beam → 光柱嗡鸣；firefloor / forge → 火焰噼啪；rain → 雨声；arena → 欢呼；army 群像 → 行军；coins → 金币；letter / scroll → 纸张；door → 关门；换地点 → 转场呼啸；换章节色调 → 鼓点重击；片名 → 重击。
- **冲击画面全自动**：打击、碰撞、爆炸这些时刻会自动加屏幕抖动（shake）、镜头猛推（punch）、反色冲击帧（impactframe，2–3 帧）、火花（sparks）、尘土（dust）、速度线（speedlines）、白闪。
- 也可以手动加：`punch@t`、`impactframe@t`、`speedlines@t`、`sparks@t:x`、`dust@t:x`。
- **音乐留白**：`silence@t:时长`，在 t 之前的这段时间背景音乐压到几乎无声，只留心跳，到 t 再让冲击和音乐一起回来。配合同一时刻的 impact / flash 效果最好。整片用 1–2 次，放在最大的反转或高潮前。
- 单个镜头关掉：`"autofx": false`（关画面冲击）、`"autosfx": false`（关音效）。
- 想补充特定音效，在工作目录写 `sfx.json` 的 `events` / `loops`（音效名见 `scripts/sfxlib.py` 里的 ONESHOT / LOOPS），会和自动音效合并。

**用好它的关键是把动作时间对准**：刺击的 `t` 结束点就是刺中的那一帧，倒地动作的结束点就是落地的那一帧。把大动作放在字幕关键词出现的时刻，声画和字幕一起砸下去最有冲击力。

### motif（贯穿意象）
lantern 灯笼 · flower 花 · feather 羽毛 · leaf 落叶 · ribbon 丝带 · coin 铜钱 · ring 戒指。mode：float（飘在空中）/ field（铺满地面）/ hero（画面右侧一个大的，用在开头或结尾点题）。**每片选一个和故事有关的意象，在开头、中段回忆、结尾都出现。**

### fg（前景虚化遮挡，视差移动）
pillars · curtain · branches · rocks · bars · candles · spears · sails · petals · mist · frame。**大多数镜头都应该有一个。**

### namecard
角色第一次出场时打名牌：`pos` 可选 bl / br / tl / tr，或者直接给 x、y（0–1）。

## 积木拼不出来时
1. 先试着组合：比如“国王从棺中坐起”= tomb 场景 + coffin（open）+ king 的 rise_from。
2. 还不行，用 `custom` 在积木画面上叠加自定义元素（函数放在 custom*.js）。
3. 最后才用 `draw` 整镜自定义；手写时参考 `examples/viego/` 的写法和 `references/rig.md`，同样要通过 qa.py。
