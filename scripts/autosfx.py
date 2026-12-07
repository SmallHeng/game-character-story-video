"""根据分镜自动生成音效表：动作（挥剑、刺中、格挡、倒地、脚步、马蹄……）、特效（冲击、能量环、闪电、光柱、
法阵、陨石、火海、箭雨）、道具（金币、信件、门、王冠、棺材、宝箱）、天气（雨、风、火）、群像（行军、欢呼），
以及换场转场声和片名重击。时间和画面里的冲击效果是同一份数据，所以声画自动对齐。
用法: python3 autosfx.py <scene.html> <输出.json> [--merge 手写sfx.json] [--bgm]
  --merge : 把手写的 sfx.json 里的条目一并加入（手写的优先保留）
  --bgm   : 有背景音乐时用：关掉低频底噪"""
import asyncio, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _chrome import launch
from playwright.async_api import async_playwright
html, outp = os.path.abspath(sys.argv[1]), sys.argv[2]
merge = sys.argv[sys.argv.index('--merge') + 1] if '--merge' in sys.argv else None
async def main():
    async with async_playwright() as p:
        b = await launch(p); pg = await b.new_page(); await pg.goto('file://' + html); await pg.wait_for_timeout(600)
        data = await pg.evaluate("({total:TOTAL,shots:SCENES.map(s=>({s:s.s,e:s.e,ev:(s.events||[]).filter(e=>e.snd).map(e=>({t:e.t,snd:e.snd,gain:e.gain||1})),sil:s.silences||[],loops:s.loops||[],loc:s.loc||(s.tag?s.tag[1]:''),pal:s.palName||''}))})")
        await b.close()
    cfg = {'total': data['total'], 'drone': '--bgm' not in sys.argv, 'events': [], 'loops': [], 'silences': []}
    prev = None; last_ch = -99
    for i, sh in enumerate(data['shots']):
        s, e = sh['s'], sh['e']
        for ev in sh['ev']: cfg['events'].append({'t': round(s + ev['t'], 3), 'snd': ev['snd'], 'gain': ev.get('gain', 1)})
        for a0, a1 in sh.get('sil', []):   # 音乐留白：这段时间背景音乐压到几乎无声，只留心跳
            cfg['silences'].append([round(s + a0, 3), round(s + a1, 3)])
            cfg['loops'].append({'a': round(s + a0, 3), 'b': round(s + a1, 3), 'snd': 'heartbeat', 'gain': .9})
        for L in sh['loops']:
            a = s + L['a']; bb = e if L['b'] == -1 else s + L['b']
            cfg['loops'].append({'a': round(a, 3), 'b': round(min(bb, e + .3), 3), 'snd': L['snd'], 'gain': L.get('gain', 1)})
        if prev is not None:
            if sh['pal'] and prev['pal'] and sh['pal'] != prev['pal'] and i - last_ch >= 3:
                cfg['events'].append({'t': round(s, 3), 'snd': 'chapter_hit', 'gain': .8}); last_ch = i
            elif sh['loc'] != prev['loc'] or sh['pal'] != prev['pal']: cfg['events'].append({'t': round(s - .25, 3), 'snd': 'transition', 'gain': .6})
        prev = sh
    cfg['title_hit'] = round(data['shots'][-1]['s'] + 3.2, 3)
    # 去重：同一时刻（80ms 内）的打击类只保留最重的一个；完全相同的持续音效只留一份
    HIT = ['explosion', 'sword_hit', 'energy_burst', 'hit', 'clash']
    cfg['events'].sort(key=lambda e: e['t']); kept = []
    for e in cfg['events']:
        if e['snd'] in HIT:
            dup = next((k for k in kept if k['snd'] in HIT and abs(k['t'] - e['t']) < .08), None)
            if dup:
                if HIT.index(e['snd']) < HIT.index(dup['snd']): dup.update(e)
                continue
        if any(k['snd'] == e['snd'] and abs(k['t'] - e['t']) < .05 for k in kept): continue
        kept.append(e)
    cfg['events'] = kept
    seen = set(); L2 = []
    for L in cfg['loops']:
        key = (L['snd'], L['a'], L['b'])
        if key not in seen: seen.add(key); L2.append(L)
    cfg['loops'] = L2
    if merge and os.path.exists(merge):
        m = json.load(open(merge))
        for k, v in m.items():
            if k in ('events', 'loops'): cfg[k] += v
            elif k != 'total': cfg[k] = v
    json.dump(cfg, open(outp, 'w'), ensure_ascii=False, indent=1)
    print(f"autosfx: {len(cfg['events'])} 个单次音效, {len(cfg['loops'])} 段持续音效 -> {outp}")
asyncio.run(main())
