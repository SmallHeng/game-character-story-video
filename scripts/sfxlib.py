"""程序化音效库：全部用代码合成，不需要下载任何音频素材。
每个函数返回 44.1kHz 单声道 numpy 数组（float，约 -1..1）。
用法见 audio.py 的 "events" / "loops"。"""
import numpy as np
SR = 44100
_rng = np.random.default_rng(7)
try:
    from scipy.signal import butter, sosfilt
    def bp(x, lo, hi, order=2):
        lo = max(20, lo); hi = min(SR / 2 - 100, hi)
        return sosfilt(butter(order, [lo, hi], 'band', fs=SR, output='sos'), x)
    def lpf(x, f, order=2): return sosfilt(butter(order, min(f, SR / 2 - 100), 'low', fs=SR, output='sos'), x)
    def hpf(x, f, order=2): return sosfilt(butter(order, max(20, f), 'high', fs=SR, output='sos'), x)
except ImportError:  # 简易后备：一阶滤波
    def _lp1(x, f):
        a = 1 - np.exp(-2 * np.pi * f / SR); y = np.empty_like(x); acc = 0.0
        for i in range(len(x)): acc += a * (x[i] - acc); y[i] = acc
        return y
    def lpf(x, f, order=2): return _lp1(x, f)
    def hpf(x, f, order=2): return x - _lp1(x, f)
    def bp(x, lo, hi, order=2): return _lp1(x - _lp1(x, lo), hi)

def T(d): return np.arange(int(SR * d)) / SR
def noise(d): return _rng.standard_normal(int(SR * d))
def expd(k, rate): return np.exp(-k * rate)
def fade(sig, fi=.005, fo=.02):
    n = len(sig); a = np.ones(n); i = int(SR * fi); o = int(SR * fo)
    if i: a[:i] = np.linspace(0, 1, i)
    if o: a[-o:] *= np.linspace(1, 0, o)
    return sig * a
def norm(sig, peak=.9):
    m = np.max(np.abs(sig)) or 1
    return sig / m * peak

# ---------- 动作 ----------
def whoosh(d=.45, lo=300, hi=3000, peak=.5):
    k = T(d); sweep = np.sin(np.pi * k / d) ** 2
    x = bp(noise(d), lo, hi) * sweep
    return norm(fade(x), peak)
def swing(): return whoosh(.32, 500, 5000, .55)
def heavy_swing(): return whoosh(.5, 150, 1800, .6)
def hit(peak=.85):
    k = T(.7)
    thump = np.sin(2 * np.pi * (110 - 70 * k / .7) * k) * expd(k, 9)
    crack = hpf(noise(.7), 1500) * expd(k, 45)
    return norm(thump * .9 + crack * .5, peak)
def clash(peak=.8):  # 金属碰撞：多个不和谐泛音 + 噪声瞬态
    k = T(1.6); ring = sum(a * np.sin(2 * np.pi * f * k + p) for f, a, p in [(1870, .5, 0), (2630, .35, 1), (3410, .25, 2), (4990, .15, .5), (6120, .1, 1.3)])
    ring *= expd(k, 4.5); tr = hpf(noise(1.6), 3000) * expd(k, 60)
    return norm(ring * .7 + tr * .6, peak)
def sword_hit(): # 刺中：挥 + 闷击 + 金属擦
    s = np.zeros(int(SR * 1.6)); h = hit(.8); s[:len(h)] += h; c = clash(.25); s[:len(c)] += c[:len(s)]
    return norm(s, .85)
def body_fall():
    k = T(.9); thud = lpf(noise(.9), 180) * expd(k, 8) * 3 + np.sin(2 * np.pi * (70 - 30 * k) * k) * expd(k, 10)
    cloth = bp(noise(.9), 800, 4000) * expd(k, 14) * .4
    return norm(thud + cloth, .75)
def kneel():
    k = T(.5); return norm(lpf(noise(.5), 300) * expd(k, 14) + bp(noise(.5), 1000, 5000) * expd(k, 20) * .3, .4)
def footstep(peak=.3):
    k = T(.18); return norm(lpf(noise(.18), 400) * expd(k, 40) + bp(noise(.18), 2000, 6000) * expd(k, 80) * .3, peak)
def footsteps(d, interval=.42, peak=.28):
    out = np.zeros(int(SR * d) + SR); x = 0.0; i = 0
    while x < d:
        f = footstep(peak * (0.85 + 0.3 * _rng.random())); j = int(x * SR); out[j:j + len(f)] += f; x += interval * (0.92 + 0.16 * _rng.random()); i += 1
    return out[:int(SR * d) + int(SR * .2)]
def hooves(d, fast=True):
    out = np.zeros(int(SR * d) + SR); beat = .38 if fast else .6; x = 0.0
    while x < d:
        for off in (0, .07, .16, .23):
            k = T(.12); s = (lpf(noise(.12), 600) * 2 + np.sin(2 * np.pi * 180 * k)) * expd(k, 45) * .35; j = int((x + off) * SR); out[j:j + len(s)] += s
        x += beat
    return out[:int(SR * d) + int(SR * .2)]
def cloth(): return whoosh(.3, 1500, 7000, .25)
def clap_crowd(d): return crowd(d, cheer=True)
def heartbeat(d=2.0):
    out = np.zeros(int(SR * d)); x = 0.0
    while x < d - .3:
        for off, a in ((0, 1), (.18, .7)):
            k = T(.2); s = np.sin(2 * np.pi * 50 * k) * expd(k, 18) * a; j = int((x + off) * SR); out[j:j + len(s)] += s[:max(0, len(out) - j)]
        x += .85
    return norm(out, .7)
def roar(d=1.4):
    k = T(d); f0 = 90 + 30 * np.sin(2 * np.pi * 3 * k)
    growl = np.sin(2 * np.pi * np.cumsum(f0) / SR) * (1 + .6 * lpf(noise(d), 40) * 4)
    x = lpf(growl + bp(noise(d), 200, 1500) * .6, 2000) * np.sin(np.pi * k / d) ** .5
    return norm(x, .75)

# ---------- 魔法 / 特效 ----------
def chime(peak=.4):
    k = T(2.2); x = sum(a * np.sin(2 * np.pi * f * k) * expd(k, r) for f, a, r in [(1568, .5, 2.5), (2093, .4, 3), (2637, .3, 3.5), (3136, .2, 4)])
    return norm(x, peak)
def sparkle(d=1.2, peak=.3):
    out = np.zeros(int(SR * d));
    for i in range(14):
        f = 2500 + _rng.random() * 3500; k = T(.25); s = np.sin(2 * np.pi * f * k) * expd(k, 22); j = int(_rng.random() * (d - .25) * SR); out[j:j + len(s)] += s
    return norm(out, peak)
def riser(d=1.6, peak=.5):
    k = T(d); f = 200 + 1400 * (k / d) ** 2
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * .4 + bp(noise(d), 800, 6000) * .6
    return norm(x * (k / d) ** 1.5, peak)
def energy_burst(peak=.85):
    k = T(1.8); boom = np.sin(2 * np.pi * (80 - 40 * k / 1.8) * k) * expd(k, 3)
    zap = np.sin(2 * np.pi * (1800 * expd(k, 6) + 200) * k) * expd(k, 5) * .4
    air = bp(noise(1.8), 300, 4000) * expd(k, 3) * .5
    return norm(boom + zap + air, peak)
def beam_hum(d, peak=.3):
    k = T(d); x = (np.sin(2 * np.pi * 110 * k) + .5 * np.sin(2 * np.pi * 220.7 * k) + .3 * np.sin(2 * np.pi * 331 * k)) * (1 + .3 * np.sin(2 * np.pi * 6 * k))
    x += bp(noise(d), 2000, 8000) * .25
    return norm(fade(x, .3, .5), peak)
def thunder(peak=.9):
    k = T(3.5); crack = hpf(noise(3.5), 1200) * expd(k, 18) * 1.2
    rumble = lpf(noise(3.5), 150) * (expd(k, 1.2)) * 6
    return norm(crack + rumble, peak)
def explosion(peak=.95):
    k = T(3.0); body = lpf(noise(3.0), 250) * expd(k, 1.8) * 6 + np.sin(2 * np.pi * (60 - 25 * k / 3) * k) * expd(k, 2.5) * 1.2
    debris = bp(noise(3.0), 1500, 6000) * expd(k, 4) * .6
    return norm(body + debris, peak)
def fire_loop(d, peak=.28):
    base = bp(noise(d), 200, 2000) * .5
    cr = np.zeros(int(SR * d))
    for i in range(int(d * 18)):
        k = T(.03); s = hpf(noise(.03), 2000) * expd(k, 150); j = int(_rng.random() * (d - .03) * SR); cr[j:j + len(s)] += s * (.5 + _rng.random())
    return norm(fade(base + cr, .4, .6), peak)
def rain_loop(d, peak=.3): return norm(fade(bp(noise(d), 400, 9000), .6, .8), peak)
def wind_loop(d, peak=.22):
    k = T(d); x = bp(noise(d), 150, 900) * (1 + .7 * np.sin(2 * np.pi * .23 * k) * np.sin(2 * np.pi * .07 * k))
    return norm(fade(x, .8, 1), peak)
def portal_loop(d, peak=.3):
    k = T(d); x = np.sin(2 * np.pi * (140 + 20 * np.sin(2 * np.pi * .5 * k)) * k) + bp(noise(d), 300, 3000) * (1 + np.sin(2 * np.pi * 1.5 * k)) * .4
    return norm(fade(x, .4, .6), peak)
def fireball():
    k = T(1.0); x = bp(noise(1.0), 200, 2500) * np.sin(np.pi * k) ** 2 + lpf(noise(1.0), 120) * expd(np.maximum(0, k - .7), 6) * (k > .7) * 3
    return norm(x, .6)
def arrows_loop(d, peak=.35):
    out = np.zeros(int(SR * d) + SR)
    for i in range(int(d * 6)):
        w = whoosh(.25, 2500, 8000, .4); j = int(_rng.random() * d * SR); out[j:j + len(w)] += w
    return norm(out[:int(SR * d)], peak)
def crowd(d, cheer=False, peak=.3):
    k = T(d); x = bp(noise(d), 300, 3000) * (1 + .4 * lpf(noise(d), 3) * 20)
    if cheer: x += bp(noise(d), 800, 2500) * (np.abs(np.sin(2 * np.pi * 3.5 * k)) ** 6) * 1.2
    return norm(fade(x, .6, .8), peak)
def march_loop(d, peak=.32):
    out = footsteps(d, .5, .25)[:int(SR * d)]
    x = 0.0
    while x < d:
        k = T(.4); s = np.sin(2 * np.pi * 70 * k) * expd(k, 9) * .6; j = int(x * SR); out[j:j + len(s)] += s[:max(0, len(out) - j)]; x += 1.0
    return norm(out, peak)
def drum_hit(peak=.8):
    k = T(1.2); return norm(np.sin(2 * np.pi * (75 - 25 * k) * k) * expd(k, 4) + lpf(noise(1.2), 300) * expd(k, 12) * 1.5, peak)

# ---------- 道具 ----------
def coins(n=12):
    out = np.zeros(int(SR * 2.5))
    for i in range(n):
        f = 3000 + _rng.random() * 2500; k = T(.3); s = (np.sin(2 * np.pi * f * k) + .5 * np.sin(2 * np.pi * f * 1.5 * k)) * expd(k, 18); j = int(_rng.random() * 2 * SR); out[j:j + len(s)] += s
    return norm(out, .4)
def metal_clink(): k = T(1.0); return norm(sum(a * np.sin(2 * np.pi * f * k) for f, a in [(2200, .6), (3300, .4), (5100, .2)]) * expd(k, 7) + hpf(noise(1.0), 3000) * expd(k, 80) * .5, .5)
def paper(): k = T(.6); return norm(bp(noise(.6), 2000, 8000) * (1 + np.sin(2 * np.pi * 9 * k)) * np.sin(np.pi * k / .6), .3)
def door_thud(): k = T(1.2); return norm(lpf(noise(1.2), 200) * expd(k, 6) * 4 + np.sin(2 * np.pi * 60 * k) * expd(k, 7), .7)
def stone_grind(d=1.5): k = T(d); return norm(fade(lpf(noise(d), 600) * (1 + .5 * np.sin(2 * np.pi * 7 * k)), .2, .4), .5)
def creak(d=.9): k = T(d); f = 300 + 200 * np.sin(np.pi * k / d); return norm(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * bp(noise(d), 200, 2000) * .8 * np.sin(np.pi * k / d), .3)
def bell(): k = T(2.5); return norm(sum(a * np.sin(2 * np.pi * f * k) for f, a in [(660, .5), (1320, .3), (1980, .2), (2970, .1)]) * expd(k, 1.6), .4)

# ---------- 剪辑 ----------
def transition(): return whoosh(.6, 200, 2500, .3)
def chapter_hit(): return drum_hit(.6)
def title_hit():
    k = T(2.4); return norm(np.sin(2 * np.pi * (55 - 20 * k / 2.4) * k) * expd(k, 1.8) + lpf(noise(2.4), 200) * expd(k, 3) * 2, .85)

ONESHOT = {'swing': swing, 'heavy_swing': heavy_swing, 'hit': hit, 'clash': clash, 'sword_hit': sword_hit, 'body_fall': body_fall,
           'kneel': kneel, 'cloth': cloth, 'roar': roar, 'chime': chime, 'sparkle': sparkle, 'riser': riser, 'energy_burst': energy_burst,
           'thunder': thunder, 'explosion': explosion, 'fireball': fireball, 'coins': coins, 'metal_clink': metal_clink, 'paper': paper,
           'door': door_thud, 'stone_grind': stone_grind, 'creak': creak, 'bell': bell, 'transition': transition, 'chapter_hit': chapter_hit,
           'title_hit': title_hit, 'drum': drum_hit, 'heartbeat': heartbeat, 'whoosh': whoosh}
LOOPS = {'rain': rain_loop, 'fire': fire_loop, 'wind': wind_loop, 'beam': beam_hum, 'portal': portal_loop, 'arrows': arrows_loop,
         'crowd': lambda d: crowd(d, False), 'cheer': lambda d: crowd(d, True), 'march': march_loop, 'footsteps': footsteps,
         'hooves': hooves, 'heartbeat': heartbeat}
