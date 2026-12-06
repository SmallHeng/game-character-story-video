"""合成环境声 + 音效，可选混入配音（配音时背景自动压低）。
用法: python3 audio.py <sfx.json> <输出.wav> [配音.wav/mp3]
sfx.json 示例（时间单位：秒）:
{
  "total": 133.0,
  "rain":  [[0, 18], [100, 133]],     # 雨声区间
  "pad":   [[18, 27]],                # 暖色和弦区间（回忆、温情段落）
  "hits":  [4.7, 9.3, 13.7],          # 低频转场重击（一般放在关键镜头开头）
  "gunshots": [14.45],                # 枪声 + 弹壳落地
  "ticks": [[18, 23]],                # 钟表滴答
  "bells": [23.9],                    # 门铃/铃声
  "swish": [23.9],                    # 纸张/布料滑动
  "title_hit": 130.3,                 # 片尾标题重击
  "drone": true,                      # 低频氛围底噪（配背景音乐时设 false）
  "events": [{"t": 2.3, "snd": "sword_hit", "gain": 1.0}],     # 单次音效，snd 见 sfxlib.ONESHOT
  "loops":  [{"a": 0, "b": 4, "snd": "rain", "gain": 1.0}]      # 持续音效，snd 见 sfxlib.LOOPS
}
数据分镜会由 autosfx.py 自动生成 events/loops（动作、道具、特效、天气一一对应），make.py 会自动调用。
"""
import numpy as np, wave, json, sys, subprocess, os

cfg = json.load(open(sys.argv[1])); out_path = sys.argv[2]
voice = sys.argv[3] if len(sys.argv) > 3 else None
SR = 44100; T = float(cfg['total']); n = int(SR * T); t = np.arange(n) / SR
rng = np.random.default_rng(1)

def lp(x, a):
    # 一阶低通，用累计滤波的向量化近似
    from scipy.signal import lfilter  # noqa
    return lfilter([a], [1, a - 1], x)
try:
    import scipy  # noqa
except ImportError:
    def lp(x, a):
        y = np.empty_like(x); acc = 0.0
        for i in range(len(x)): acc += a * (x[i] - acc); y[i] = acc
        return y

def env(a, b, fi=.5, fo=.5):
    return np.clip((t - a) / fi, 0, 1) * np.clip((b - t) / fo, 0, 1)

out = np.zeros(n)
def add(at, sig):
    i = int(at * SR); j = min(n, i + len(sig))
    if i < n: out[i:j] += sig[:j - i]

noise = rng.standard_normal(n)
rainv = lp(noise, .25) - lp(noise, .02)
rain_env = sum((env(a, b, .4, .8) for a, b in cfg.get('rain', [])), np.zeros(n))
out += rainv * np.clip(rain_env, 0, 1) * 0.32
drone = (np.sin(2*np.pi*55*t) + .6*np.sin(2*np.pi*65.4*t) + .4*np.sin(2*np.pi*82.4*t) + .25*np.sin(2*np.pi*110*t + np.sin(t*.5)))
if cfg.get('drone', True):
    out += drone * 0.13 * (0.6 + 0.4*np.sin(t*.4)) * env(0, T, 2, 2.5)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sfxlib
for e in cfg.get('events', []):
    f = sfxlib.ONESHOT.get(e.get('snd'))
    if f: add(max(0, float(e['t']) - e.get('pre', 0)), f() * float(e.get('gain', 1)) * 0.7)
for L in cfg.get('loops', []):
    f = sfxlib.LOOPS.get(L.get('snd'))
    if f and L['b'] > L['a']: add(float(L['a']), f(float(L['b']) - float(L['a'])) * float(L.get('gain', 1)) * 0.7)
for a, b in cfg.get('pad', []):
    out += (np.sin(2*np.pi*220*t) + np.sin(2*np.pi*277.2*t) + np.sin(2*np.pi*329.6*t)) * 0.035 * env(a, b, 1, 1)
for s in cfg.get('hits', []):
    k = np.arange(int(SR*.6))/SR; add(s - .05, 0.5*np.sin(2*np.pi*(60-30*k)*k)*np.exp(-k*7))
for g in cfg.get('gunshots', []):
    k = np.arange(int(SR*1.5))/SR
    add(g, rng.standard_normal(len(k))*np.exp(-k*18)*0.9 + np.sin(2*np.pi*(90-50*k)*k)*np.exp(-k*5)*0.8)
    for d, f in [(.55, 4200), (.75, 3900), (.88, 4400)]:
        kk = np.arange(int(SR*.25))/SR; add(g + d, 0.12*np.sin(2*np.pi*f*kk)*np.exp(-kk*30))
for a, b in cfg.get('ticks', []):
    x = a
    while x < b:
        kk = np.arange(int(SR*.03))/SR; add(x, 0.18*rng.standard_normal(len(kk))*np.exp(-kk*200)); x += .5
for bt in cfg.get('bells', []):
    kk = np.arange(int(SR*2))/SR
    bell = sum(a*np.sin(2*np.pi*f*kk) for f, a in [(1320, .5), (1980, .3), (2640, .15)])*np.exp(-kk*2.2)*0.18
    add(bt, bell); add(bt + .25, bell*.6)
for sw in cfg.get('swish', []):
    kk = np.arange(int(SR*1.2))/SR
    add(sw, (lp(rng.standard_normal(len(kk)), .5) - lp(rng.standard_normal(len(kk)), .05))*np.sin(np.pi*kk/1.2)*0.12)
if 'title_hit' in cfg:
    kk = np.arange(int(SR*1.2))/SR
    add(cfg['title_hit'], 0.6*np.sin(2*np.pi*(55-20*kk)*kk)*np.exp(-kk*2.5) + 0.15*rng.standard_normal(len(kk))*np.exp(-kk*10))

if voice:  # 有配音：背景压到 45%，配音在上
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', voice, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'],
                         capture_output=True, check=True).stdout
    v = np.frombuffer(raw, np.int16).astype(np.float64) / 32768
    v = np.pad(v, (0, max(0, n - len(v))))[:n]
    out = out * 0.45 + v * 1.1
out = np.tanh(out * 1.4) * 0.8
st = np.stack([out, np.roll(out, 40)], 1)
w = wave.open(out_path, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((st * 32767).astype(np.int16).tobytes()); w.close()
print('audio ok:', out_path)
