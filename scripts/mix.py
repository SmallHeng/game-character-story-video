"""最终混音：背景音乐 + 音效 + 配音。
- 侧链压缩：配音说话时，背景音乐和音效自动压低（约 -10dB），停顿时平滑恢复
- 音乐留白：sfx.json 里的 silences 区间，背景音乐压到几乎无声（大冲击前的一口气）
用法: python3 mix.py <输出.wav> --sfx sfx.wav [--bgm 音乐.mp3] [--voice 配音.mp3] [--silences sfx.json] [--total 秒]"""
import argparse, subprocess, json, wave, numpy as np
SR = 44100
ap = argparse.ArgumentParser(); ap.add_argument('out'); ap.add_argument('--sfx'); ap.add_argument('--bgm'); ap.add_argument('--voice')
ap.add_argument('--silences'); ap.add_argument('--total', type=float); ap.add_argument('--bgm-gain', type=float, default=1.0); ap.add_argument('--sfx-gain', type=float, default=.6)
a = ap.parse_args()
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float64).reshape(-1, 2) / 32768
n = int(SR * a.total) if a.total else None
tracks = {}
for k in ('bgm', 'sfx', 'voice'):
    p = getattr(a, k)
    if p: tracks[k] = load(p)
if n is None: n = max(len(v) for v in tracks.values())
for k in tracks: v = tracks[k]; tracks[k] = np.pad(v, ((0, max(0, n - len(v))), (0, 0)))[:n]
def smooth(x, att, rel):  # 包络跟随
    y = np.empty_like(x); acc = 0.0; ka = np.exp(-1 / (att * SR)); kr = np.exp(-1 / (rel * SR))
    for i in range(0, len(x)):
        v = x[i]; k = ka if v > acc else kr; acc = k * acc + (1 - k) * v; y[i] = acc
    return y
bed_gain = np.ones(n)
if 'voice' in tracks:  # 侧链：下采样算包络再插值，速度快
    v = np.abs(tracks['voice']).mean(1); hop = 441
    env = np.array([v[i:i + hop].mean() for i in range(0, n, hop)])
    # 简化包络：门限 + 平滑
    act = (env > max(.01, np.percentile(env, 60) * .5)).astype(float)
    k = np.ones(25) / 25; act = np.convolve(act, k, 'same'); act = np.clip(act * 1.5, 0, 1)
    duck = 1 - act * (1 - 10 ** (-10 / 20))
    bed_gain *= np.interp(np.arange(n), np.arange(len(duck)) * hop, duck)
sil_gain = np.ones(n)
if a.silences:
    for s0, s1 in json.load(open(a.silences)).get('silences', []):
        i0, i1 = int(s0 * SR), int(s1 * SR); f = int(.12 * SR)
        g = np.ones(n); g[i0:i1] = .06
        if i0 - f > 0: g[i0 - f:i0] = np.linspace(1, .06, f)
        if i1 + f // 3 < n: g[i1:i1 + f // 3] = np.linspace(.06, 1, f // 3)
        sil_gain = np.minimum(sil_gain, g)
out = np.zeros((n, 2))
if 'bgm' in tracks: out += tracks['bgm'] * a.bgm_gain * (bed_gain * sil_gain)[:, None]
if 'sfx' in tracks: out += tracks['sfx'] * a.sfx_gain * (bed_gain * .5 + .5)[:, None]
if 'voice' in tracks: out += tracks['voice'] * 1.15
peak = np.max(np.abs(out)) or 1
out = np.tanh(out / max(1, peak) * 1.2) * .92
w = wave.open(a.out, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close()
print('mix ok:', a.out)
