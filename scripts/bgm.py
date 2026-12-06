"""分析背景音乐：每 2 秒响度 + 强起音点，用来决定关键镜头卡在哪。
用法: python3 bgm.py <音乐.mp3>
输出: 时长、每2秒响度(dB)、安静段/响亮段、强起音时间点"""
import sys, subprocess, numpy as np
src=sys.argv[1];SR=16000
raw=subprocess.run(['ffmpeg','-v','error','-i',src,'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True).stdout
m=np.frombuffer(raw,np.int16).astype(float)/32768
print('duration %.1fs'%(len(m)/SR))
w=SR*2;r=[20*np.log10(np.sqrt((m[i:i+w]**2).mean())+1e-9) for i in range(0,len(m)-w,w)]
print('loudness/2s:',' '.join(f"{i*2}:{v:.0f}" for i,v in enumerate(r)))
med=np.median(r);print('quiet (<median-3dB):',[i*2 for i,v in enumerate(r) if v<med-3]);print('loud (>median+2dB):',[i*2 for i,v in enumerate(r) if v>med+2])
from scipy.signal import stft
f,t,Z=stft(m,SR,nperseg=1024,noverlap=512);S=np.abs(Z);fl=np.maximum(0,np.diff(S,axis=1)).sum(0);fl=(fl-fl.mean())/fl.std()
pk=[round(float(t[i]),1) for i in range(1,len(fl)-1) if fl[i]>3.5 and fl[i]>=fl[i-1] and fl[i]>=fl[i+1]]
print('strong onsets:',pk)
