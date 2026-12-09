# 角色特征卡（look）

观众看封面和画面时，靠**标志性特征**一眼认出是谁：发色和发型、耳朵、肤色、发光的眼睛、角、獠牙、蒙眼布、兜帽、盔甲配色、胸前徽记、标志性武器。参考封面（`吉安娜` 白发金发缕 + 法杖、`伊利丹` 蒙眼绿光 + 双刃、`强尼·银手` 墨镜 + 机械臂）都是这样做的。

本 skill 用自己的扁平插画风格把这些特征画出来：**画特征，不描原画**。不拿官方原画、截图、游戏模型去描摹或贴图，不放游戏 logo 和 UI。

## 1. 调研时填一张特征卡

调研角色故事的同时，专门搜一次外观（游戏 wiki 的外观/Appearance 段落、角色介绍页、多张不同时期的形象），记下：

| 项 | 要回答的问题 | 例 |
|---|---|---|
| 发 | 什么颜色？长短？马尾/发髻/辫子/莫西干/光头？有没有一缕异色？ | 白发 + 一缕金发，长发 |
| 脸 | 肤色（绿皮、蓝皮、灰紫）？耳朵（精灵长耳/尖耳）？角？獠牙？胡子？伤疤？面纹？ | 灰紫皮肤、长耳、一对大角 |
| 眼 | 发光吗？什么颜色？蒙眼布、墨镜、面罩？ | 绿色魔眼 + 蒙眼布 |
| 装束 | 主色 / 盔甲色 / 镶边色 / 披风色，肩甲有没有尖刺，有没有毛领、兜帽 | 蓝白法袍、金边 |
| 徽记 | 胸前或旗帜上的符号（锚、星、太阳、树、眼、十字……），用通用形状代替官方纹章 | 锚 |
| 武器 | 标志性武器的类型、颜色、发光色 | 法杖，冰蓝光球 |
| 背景 | 最能代表这个角色的场景 | 海港 / 黑暗森林 / 霓虹城市 |

**选 3–5 个最有辨识度的特征**画准就够了，不必面面俱到。时期不同造型不同时，选故事高潮那个时期的造型。

### 用户给了参考图
以参考图为准，逐项对照上表写特征，特别注意三样最容易画错的：**头发**（颜色 + 蓬松度/造型）、**服装款式**（敞怀、重甲、长袍、兜帽）、**武器形状**（刃的材质和颜色、护手样式）。颜色用脚本取：

```bash
python3 scripts/palette.py ref.png 0.65,0,0.95,0.3   # 头发/头冠区域（x0,y0,x1,y1 为 0–1 比例）
python3 scripts/palette.py ref.png 0.05,0.2,0.55,0.55 # 武器区域
```

参考图只用来提取特征和颜色，不描摹，也不放进画面。画完把封面和参考图并排看一遍，哪项不像就改哪项。

## 2. 写进 storyboard.json

```json
"look": {
  "role": "lady", "female": true,
  "skin": "#f0cdb4", "hair": "#eef0f4", "hairHi": "#e8c25a", "hairStyle": "long",
  "body": "#1e3c7a", "plate": "#e8ecf2", "trim": "#d8b04a", "pauldron": "#e8ecf2", "cape": "#16306a",
  "emblem": {"shape": "anchor", "color": "#d8b04a"},
  "weapon": "staff", "weaponColor": "#e8ecf2", "weaponGlow": "#8ad8ff"
},
"cast": {                       // 可选：其他有名有姓的重要角色，同样写特征卡
  "father": {"role": "king", "hair": "#6a5a4a", "beard": true, "body": "#1e3c7a", "weapon": "greatsword"}
}
```

- 主角的镜头里给演员写 `"hero": true`，配角写 `"as": "father"`，就会自动套上特征卡（`costume` 里写的字段仍然优先，可以按剧情临时换装）。
- 特征卡里的 `weapon` 只在镜头需要时出现：演员写 `"holds": "weapon"` 才拿在手上（战斗、亮相、立誓）；读信、拥抱、伸手这类镜头不写，免得武器戳到别人。封面和 `bust` 半身像总是带武器。
- `bust` 半身像镜头（3/4 侧脸）、profile / two_profiles / face / eyes 特写同样读特征卡（耳朵、角、发光眼、蒙眼布、墨镜、兜帽都会画出来）。
- 封面（`python3 scripts/cover.py <工作目录>`）也读同一张特征卡，视频和封面里的角色保持一致。

## 3. 字段清单

**头部**
| 字段 | 取值 |
|---|---|
| `hair` / `skin` / `eye` | 颜色 |
| `hairStyle` | `wild` 蓬松狂野长发（一绺绺飘起） · `long` 长发 · `short` 短发 · `ponytail` 马尾 · `highponytail` 头顶高马尾（发绳束在头顶，尾巴随风向后飘，配 `hairTie` 发绳颜色） · `bun` 发髻 · `braid` 辫子 · `mohawk` 莫西干 · `spiky` 刺头 · `bald` 光头 |
| `hairHi` | 一缕异色头发的颜色 |
| `ears` | `elf` 精灵耳 · `long` 超长精灵耳 · `pointed` 短尖耳 |
| `horns` | 角的颜色 |
| `tusks` | `true` 下獠牙 |
| `beard` | `true` 络腮胡 · `"goatee"` 山羊胡（特写） |
| `scar` | `true` 眼部伤疤 · `"nose"` 鼻梁横疤 |
| `stubble` | `true` 胡茬 |
| `paint` | 面纹颜色 |
| `eyeGlow` | 发光眼颜色（带光晕和拖尾） |
| `blindfold` | 蒙眼布颜色 |
| `shades` | 墨镜镜片颜色 |
| `mask` | 下半脸面罩颜色 |
| `hood` / `hoodTip` | 兜帽颜色 / `true` 兜帽前端带尖 |
| `crownStyle` | `shards` 发光碎晶冠（几根高耸的晶刺，配 crownCol / crownGlow） |
| `crown` / `tiara` / `helm` | 王冠 / 头冠 / 头盔颜色；`crownCol` 王冠颜色（如黑冠）、`crownGlow` 王冠描边发光色 |

**身体**
| 字段 | 取值 |
|---|---|
| `body` `sleeve` `legs` `boot` | 衣服各部分颜色 |
| `plate` `pauldron` `bracer` `greave` `trim` | 胸甲 / 肩甲 / 护腕 / 护腿 / 镶边颜色 |
| `cape` `capeD` | 披风颜色 |
| `spikes` / `spikeCol` | 肩甲尖刺 |
| `pauldronStyle` / `pauldronSide` | `"wing"` 翼形叠片钢肩甲（默认只在一边）；`pauldronSide`: `"one"` 只画一边 · `"both"` 两边 |
| `chest` | `"bare"` 敞怀 · `"wrap"` 交领上衣露出胸口 V 字 |
| `sash` / `tassets` | 腰带颜色（带打结和随风飘带）/ 腰间下垂护甲片颜色；封面要露出来时写 `cover.crop: "waist"` |
| `fur` | 毛领颜色 |
| `chest` / `coat` | `"bare"` 敞开外套露出胸腹（封面半身像），`coat` 外套颜色 |
| `collarSpikes` | `true` 外套高领带尖刺（封面半身像） |
| `emblem` | `{"shape": "anchor", "color": "#d8b04a"}`；shape：star sun moon cross eye diamond tree skull anchor wing hand |
| `tattoo` | 发光纹身颜色（身体和手臂） |
| `cyberArm` / `metalCol` | `true` 前手是金属义肢（`"back"` 后手），金属颜色 |

**武器**（`weapon`，配 `weaponColor` 刃色、`weaponGlow` 发光色、`weaponHilt` 柄色/护手色；巨剑/符文剑另有 `weaponGuard`: `spiked` 带刺弯钩护手 · `winged` 翼形护手，`weaponTranslucent: true` 半透明晶体刃；`weaponWind` 刃上缠绕的风的颜色；`weaponPose: "waist"` 封面里刀收在腰间鞘中、手按刀柄（不举起），`scabbard` 刀鞘颜色）
`greatsword` 巨剑 · `runeblade` 符文剑 · `glaive` 弯刃 · `katana` 太刀 · `dagger` 匕首 · `staff` 法杖 · `orb` 法球 · `hammer` 战锤 · `axe` 战斧 · `scythe` 镰刀 · `claws` 爪刃 · `bow` 弓 · `pistol` 手枪

先预览造型：`python3 scripts/pose_test.py scene.html "person({x:500,y:1000,s:1,hair:'#eef0f4',ears:'elf',weapon:'staff',weaponGlow:'#8ad8ff'})" 1.2`
