# storyboard.json 写法（积木清单）

每个镜头用数据描述，不写绘图代码。`scripts/build.py` 会用 `templates/lib/blocks.js` 把它画成和参考片同一质感的画面（纸纹、光影、平移、前景视差都自动加）。完整例子：`examples/storyboard_demo/storyboard.json`。

## 顶层

```json
{
  "game": "游戏名",            // 右上角标签第一行：游戏名 · 角色名
  "character": "角色名",
  "title": {"big": "片名", "sub": "ENGLISH SUBTITLE"},
  "palette": "cold_blue",      // 默认色调
  "anchors": {"1": 0, "24": 113}, // 可选：第 N 镜开始的秒数（卡 BGM），其余按字数分配
  "end": 210.4,                // 可选：最后一镜结束秒数（= 音乐长度）
  "shots": [ … ]
}
```

## 每个镜头

```json
{
  "caption": ["第一行 6–12 字，", "第二行**关键词**放大"],   // ** ** 包住的是关键词
  "location": "地点 · 具体场所",                           // 右上角第二行
  "dur": 5.0,                                              // 可选，默认按字数
  "scene":  {"preset": "hall", "time": "night", "weather": "rain mist", "palette": "sepia"},
  "camera": {"shot": "medium", "angle": "low", "move": "push_in"},
  "actors": [ … ],
  "props":  [ … ],
  "fx":     ["shake@2.3", "flash@2.3", "lampcone:0.45"],
  "fg":     "pillars",
  "namecard": {"name": "名字", "en": "NAME", "sub": "身份", "pos": "bl", "t": 0.8},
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

`time`: day / dusk / night（决定太阳还是月亮、窗外亮暗）。
`weather`（可多个，空格分开）: rain / snow / mist / embers / petals / dust。
`palette`: cold_blue / sepia / danger_red / warm_dusk / teal / purple / day / neon_night / snow_white。同一章节保持一致。

### camera
- `shot`: wide（人物约 0.55 倍）/ full（0.9）/ medium（1.3，脚出画）/ close（1.75，腰以上）/ ots（过肩：第一个演员变成前景大背影，模糊）/ face（面部特写）/ eyes（双眼特写）/ hand（手握道具特写）。
  - **大部分镜头用 medium / close / ots**，wide 只用于交代环境，面部和手部特写用来点出情绪。
- `angle`: low（仰拍，人物更大）/ high（俯拍）。
- `move`: push_in / pan_left / pan_right / tilt_up / tilt_down / still（不写则自动轮换）。

### actors
```json
{"id": "soldier", "role": "warrior", "x": 0.42, "facing": "right", "scale": 1.4, "dy": 0,
 "holds": "sword", "costume": {"body": "#3a3a40", "cape": "#5a1a1e", "crown": true},
 "eyesClosed": false, "crownOn": 3.2, "ghost": false, "silhouette": false,
 "actions": [{"t": [0, 1.4], "do": "walk_in"}, {"t": [1.8, 2.3], "do": "thrust"}]}
```
- `role`（全部是原创通用造型）: king 国王 · queen 王后 · lady 长裙女子 · general 女将军 · knight 重甲骑士 · warrior 轻甲战士 · soldier 士兵（带矛和头盔） · rider 骑士和战马 · hooded 兜帽长袍人 · peasant 平民 · huntress 斗篷女猎手 · scholar 学者 · elder 老人 · child 孩子 · assassin 刺客。
- `x`: 0–1 横向位置；`facing`: left/right；`scale` 覆盖景别默认大小；`dy` 上下微调。
- `holds`: sword（剑尖自动指向前方）/ sword_down / spear / lamp / crossbow / torch / scroll（hooded）。
- `costume`: 任何 person() 参数，常用 body / sleeve / legs / cape / capeD / skin / hair / crown / helm / plume / plate / beard / tiara / rim。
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
| 骑兵 | ride（走）、gallop（冲锋，加 "cross":true 从一侧冲到另一侧）、rear（扬蹄） |
| 兜帽人 | raise_hand、nod、walk_in |

**每个有人的镜头至少一个 action**，多人镜头最好有互动（一个伸手、一个跪下；一个刺、一个倒下）。

### props（`x`、`y` 为 0–1，`y` 不写就放在地面；`front:true` 画在人物前面）
throne 王座 · bed 床（occupied） · table 长桌 · coffin 棺（open:[t0,t1]） · crown 王冠（fall:[t0,t1] 从天而降） · candles 烛台 · coins 金币倾泻 · scroll 卷轴（t 展开，icon 自定义 SVG，cross 打叉） · map 地图（label，burn:[t0,t1]） · mirror 镜子（cracked） · ship 帆船 · campfire 篝火 · chest 宝箱（open） · door 门（close:[t0,t1]） · chains 锁链 · pool 发光水池 · sword_ground 地上的剑 · letter 信件滑入 · flag 旗杆。

### fx（字符串 `名字@时间:参数`）
shake@t（画面抖动） · flash@t:颜色（闪白） · lightning@t（闪电） · shockwave@t（冲击波） · lampcone:x（吊灯光锥，x 为 0–1） · godrays:x（体积光） · shadows（人物投影到墙上） · ravens（鸦群） · embers（火星） · glow:x（发光体）。

### fg（前景虚化遮挡，视差移动）
pillars · curtain · branches · rocks · bars · candles · spears · sails · petals · mist · frame。**大多数镜头都应该有一个。**

### namecard
角色第一次出场时打名牌：`pos` 可选 bl / br / tl / tr，或者直接给 x、y（0–1）。

## 积木拼不出来时
1. 先试着组合：比如“国王从棺中坐起”= tomb 场景 + coffin（open）+ king 的 rise_from。
2. 还不行，用 `custom` 在积木画面上叠加自定义元素（函数放在 custom*.js）。
3. 最后才用 `draw` 整镜自定义；手写时参考 `examples/viego/` 的写法和 `references/rig.md`，同样要通过 qa.py。
