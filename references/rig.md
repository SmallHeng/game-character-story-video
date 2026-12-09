# 手写镜头与骨骼人物（高级）

数据分镜（storyboard.md）够用时不需要读这份。只有用 `draw`/`custom` 自定义镜头，或者改 `examples/viego/` 那种手写代码时才需要。

## 手写镜头的结构
```js
RAW.push({tag:[TG,'— 地点'], cap:[[['第一行']],[['第二行'],['关键词',1],['。']]], dur:5,
  pan:[-60,0], fg:['pillars','#120804'],
  mid:lt=>bricks(...)+stained(...),       // 插在底色之后、主体之前
  fx:lt=>godrays(...),                    // 画在主体之前、前景之后
  draw(lt){ return `${XD}<rect width="1920" height="1080" fill="url(#skyTeal)"/>…`; }});
```
- `draw(lt)` 用镜头局部时间 `lt` 返回 SVG 字符串；随机数一律用 `rng(seed)`；开头放 `${XD}`（共享渐变）。
- 构建器自动加：1.06 倍放大和平移、前景视差、上下压暗、纸纹。

## 骨骼人物 API（templates/lib/rig.js）
- 通用：`person({x,y,s,flip, pose|walk, 配色…, rim, cape, crown, sword, swordRot, spear, lamp, crossbow, handR, handL, eyesClosed, wind, hairSway})`
- 原创模板：`king()` `lady()` `general()` `huntress()` `peasant()`（helm/spear 变士兵） `hood()`（walk/nod/armA/lamp/scroll） `rider()`（gait 0/1/2、point、rear） `horse()`
- 姿势：`poseIdle(t,seed)` `poseWalk(t,速度)`（或直接 `walk:1`） `poseKneel(k)` `poseSit()` `mixPose(a,b,k)`；也可以直接给 `pose:{rs,re,ls,le,rt,rk,lt,lk,lean,head,bob}`
  - 人物朝右时：手臂 rs/ls 为负是向前抬（-90 平举，-150 高举）；re/le 为负是肘向前弯；腿 rt/lt 为负是向前迈，rk/lk 为正是膝向后弯
  - 剑尖指向正前方：`sword:true, swordRot: 90-(rs+re)`
- 动作插值：`lerp(a,b,eo(prog(lt,t0,t1)))`。例：0–2.2 秒走进来停下 → `x:lerp(220,540,eo(prog(lt,0,2.2))), walk: lt<2.2?1:0`
- 辅助：`castShadow(svg,x,y,sx,sy,skew,op)` 墙上投影 · `ghostly(svg,op)` 亡魂 · `nameCard(lt,x,y,名,EN,身份,t0)` 名牌 · `lampCone` `godrays` `bricks` `stained` `banner` `chandelier` `torch` `ridges` `clouds` `stars` `water` `mist` `embers` `petals` `motes` `rain` `ravens` `castle` `ship` `candle` `sword` `shake` `flash`
- 新造型先单独预览：`python3 scripts/pose_test.py scene.html "king({x:300,y:1000,s:.8,walk:1})" 1.2`

## 角色特征
手写镜头也用特征字段画出角色标志（见 references/look.md）。推荐像 `examples/viego/custom_look.js` 那样把特征卡写成一个函数（`viego({x,y,s,pose…})`），所有镜头调用它，造型就不会走样。例如 `person({x:600,y:1000,s:1, hair:'#eef0f4', ears:'elf', eyeGlow:'#7aff5a', weapon:'glaive', weaponGlow:'#7aff5a'})`。用自己的扁平风格画，不描摹官方原画。
