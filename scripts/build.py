"""把引擎 + 绘图库 + 本片镜头拼成可渲染的 scene.html。
用法: python3 build.py <工作目录>
工作目录里可以有（两种写法可混用）:
  storyboard.json  数据分镜（推荐）：每个镜头用积木描述，见 references/storyboard.md
  custom*.js       数据分镜里 "draw"/"custom" 引用的自定义函数（积木拼不出的少数镜头）
  s1.js s2.js …    手写镜头代码，每个文件里 RAW.push({...})（高级用法，见 examples/viego）
  enrich.js        （可选）给手写镜头加 mid/fx/fg/pan
  config.js        TITLE；可选 ANCH/TEND。用 storyboard.json 时可省略（从 json 里读）
输出: <工作目录>/scene.html
"""
import glob, os, sys
SK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
eng = open(os.path.join(SK, 'templates/engine.html')).read()
a = eng.index('const TITLE='); b = eng.index('// ---------- captions')
lib = [open(os.path.join(SK, 'templates/lib', f)).read() for f in ('helpers.js', 'helpers2.js', 'traits.js', 'rig.js', 'blocks.js', 'fx2.js', 'lore.js', 'cover.js')]
shots = [f for f in sorted(glob.glob(os.path.join(W, 's[0-9]*.js')))]
import json
parts = lib + ['const RAW=[];var TG="";']
for f in sorted(glob.glob(os.path.join(W, 'custom*.js'))): parts.append(open(f).read())
SBp = os.path.join(W, 'storyboard.json'); SB = None
if os.path.exists(SBp):
    SB = json.load(open(SBp, encoding='utf-8'))
    parts.append('const STORYBOARD=' + json.dumps(SB, ensure_ascii=False) + ';fromStoryboard(STORYBOARD);')
parts += [open(f).read() for f in shots]
if os.path.exists(os.path.join(W, 'enrich.js')): parts.append(open(os.path.join(W, 'enrich.js')).read())
if os.path.exists(os.path.join(W, 'config.js')): parts.append(open(os.path.join(W, 'config.js')).read())
elif SB:
    t = SB.get('title', {'big': SB.get('character', ''), 'sub': ''})
    cfg = 'const TITLE=' + json.dumps(t, ensure_ascii=False) + ';'
    if SB.get('anchors'): cfg += 'const ANCH=' + json.dumps({int(k): v for k, v in SB['anchors'].items()}) + ';'
    if SB.get('end'): cfg += 'const TEND=' + str(SB['end']) + ';'
    parts.append(cfg)
else: sys.exit('need storyboard.json or config.js')
builder = r'''
const SCENES=[];{
 const w=RAW.map(sc=>{if(sc.dur)return sc.dur;const n=sc.cap.flat().reduce((a,s)=>a+[...s[0]].length,0);return Math.max(4.0,n*0.09+2.6)});
 if(typeof ANCH==='undefined'||!ANCH){let t=0;RAW.forEach((sc,i)=>{let d=w[i];if(i===RAW.length-1)d=Math.max(d,8.5);sc.s=+t.toFixed(2);t+=d;sc.e=+t.toFixed(2)});
   if(typeof TEND!=='undefined'&&TEND){const k=TEND/t;RAW.forEach(sc=>{sc.s=+(sc.s*k).toFixed(2);sc.e=+(sc.e*k).toFixed(2)})}}
 else{const keys=Object.keys(ANCH).map(Number).sort((a,b)=>a-b);const end=(typeof TEND!=='undefined'&&TEND)?TEND:null;
  for(let k=0;k<keys.length;k++){const i0=keys[k]-1,i1=(k+1<keys.length?keys[k+1]-1:RAW.length);const t0=ANCH[keys[k]];
   const t1=(k+1<keys.length?ANCH[keys[k+1]]:(end||t0+w.slice(i0).reduce((a,b)=>a+b,0)));
   const Wt=w.slice(i0,i1).reduce((a,b)=>a+b,0);let t=t0;for(let i=i0;i<i1;i++){RAW[i].s=+t.toFixed(2);t+=w[i]/Wt*(t1-t0);RAW[i].e=+t.toFixed(2);}}}
 const defPan=[[-60,0],[60,0],[0,-40],[-50,20],[50,-20]];
 RAW.forEach((sc,i)=>{const raw=sc.draw;const pan=sc.pan||defPan[i%5];
  sc.draw=function(lt){const d=sc.e-sc.s,p=window.__NOPAN?0:eio(lt/d)-.5;__T=lt;let out=raw.call(sc,lt);
   if(sc.mid){const j=out.indexOf('<rect');if(j>=0){const k=out.indexOf('/>',j)+2;out=out.slice(0,k)+sc.mid(lt)+out.slice(k);}}
   let s=XD2+`<g transform="translate(960 540) scale(1.06) translate(-960 -540) translate(${(pan[0]*p).toFixed(1)} ${(pan[1]*p).toFixed(1)})">${out}</g>`;
   if(sc.fx)s+=sc.fx(lt);
   if(sc.fg)s+=`<g transform="translate(${(pan[0]*p*2.4).toFixed(1)} ${(pan[1]*p*2.4).toFixed(1)})">${fgLayer(sc.fg[0],lt,i+7,sc.fg[1],0)}</g>`;
   s+=`<rect x="-60" y="-60" width="2040" height="1200" fill="url(#gradeV)"/>`;
   if(sc.over)s+=sc.over(lt);
   return s;};
  SCENES.push(sc);});
}
'''
out = eng[:a] + '\n'.join(parts) + builder + '\n' + eng[b:]
out = out.replace('<div id="vig"></div>', '<canvas id="paper" width="960" height="540" style="position:absolute;inset:0;width:1920px;height:1080px;mix-blend-mode:multiply;opacity:.55;pointer-events:none"></canvas><canvas id="paper2" width="960" height="540" style="position:absolute;inset:0;width:1920px;height:1080px;mix-blend-mode:soft-light;opacity:.45;pointer-events:none"></canvas>\n  <div id="vig"></div>')
paperjs = r'''
(function(){const W=960,H=540;
 function vnoise(seed,cell){const r=rng(seed);const gw=Math.ceil(W/cell)+2,gh=Math.ceil(H/cell)+2;const g=new Float32Array(gw*gh).map(()=>r());
  const out=new Float32Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const fx=x/cell,fy=y/cell,ix=fx|0,iy=fy|0,tx=fx-ix,ty=fy-iy,sx=tx*tx*(3-2*tx),sy=ty*ty*(3-2*ty);
   const a=g[iy*gw+ix],b=g[iy*gw+ix+1],c=g[(iy+1)*gw+ix],d=g[(iy+1)*gw+ix+1];out[y*W+x]=a+(b-a)*sx+(c-a)*sy+(a-b-c+d)*sx*sy;}return out}
 const n1=vnoise(901,140),n2=vnoise(902,48),n3=vnoise(903,14),n4=vnoise(904,4);
 const c=document.getElementById('paper'),x=c.getContext('2d'),im=x.createImageData(W,H);
 const c2=document.getElementById('paper2'),x2=c2.getContext('2d'),im2=x2.createImageData(W,H);const r=rng(905);
 for(let i=0;i<W*H;i++){let v=n1[i]*.45+n2[i]*.3+n3[i]*.17+n4[i]*.08;let m=255-Math.pow(clamp((v-.25)/.6),1.6)*95;if(r()<.0015)m-=60;
  im.data[i*4]=m;im.data[i*4+1]=m*.985;im.data[i*4+2]=m*.95;im.data[i*4+3]=255;
  const s=128+(n2[i]-.5)*120+(n3[i]-.5)*90;im2.data[i*4]=im2.data[i*4+1]=im2.data[i*4+2]=s;im2.data[i*4+3]=255;}
 x.putImageData(im,0,0);x2.putImageData(im2,0,0);})();
'''
out = out.replace('window.render=render;', paperjs + 'window.render=render;', 1)
open(os.path.join(W, 'scene.html'), 'w').write(out)
print('built', os.path.join(W, 'scene.html'), len(shots), 'shot files')
