// ===== richness layer =====
const XD2=`<defs>
<filter id="fgBlur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="7"/></filter>
<filter id="softBlur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="glowF" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<linearGradient id="gradeV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset=".75" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>
<linearGradient id="rayG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="shadowF" x="-20%" y="-20%" width="140%" height="140%"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .5 0"/><feGaussianBlur stdDeviation="5"/></filter>
<pattern id="carpetP" width="80" height="40" patternUnits="userSpaceOnUse"><rect width="80" height="40" fill="#6a1a1e"/><path d="M0,20 L20,0 L40,20 L20,40Z M40,20 L60,0 L80,20 L60,40Z" fill="#7a2a24"/><circle cx="20" cy="20" r="4" fill="#b8913a"/><circle cx="60" cy="20" r="4" fill="#b8913a"/></pattern>
</defs>`;

// layered mountain ridges with atmospheric perspective
function ridges(seed,yBase,layers,cols,amp=120,lt=0,drift=0){
  let s='';
  for(let k=0;k<layers;k++){const r=rng(seed+k*13);const y=yBase+k*55;let d=`M-60,1120 L-60,${y}`;
    const off=(lt*drift*(k+1))%400;
    for(let x=-60;x<=2000;x+=40){const n=Math.sin((x+off)*.004*(1+k*.3)+seed+k)*amp*(1-k*.18)+Math.sin((x+off)*.013+k*2)*amp*.25+ (r()-.5)*10;d+=` L${x},${(y-Math.abs(n)).toFixed(0)}`}
    s+=`<path d="${d} L2000,1120Z" fill="${cols[k%cols.length]}"/>`;}
  return s;
}
function clouds(lt,seed,n,y0,h,col='#fff',op=.12,sp=12){
  const r=rng(seed);let s='';
  for(let i=0;i<n;i++){const x0=r()*2400-240,y=y0+r()*h,w=200+r()*360,v=sp*(.5+r());const x=((x0+lt*v)%2600+2600)%2600-340;
    s+=`<g opacity="${op}" fill="${col}"><ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w*.14}"/><ellipse cx="${x-w*.3}" cy="${y-w*.06}" rx="${w*.45}" ry="${w*.16}"/><ellipse cx="${x+w*.25}" cy="${y-w*.08}" rx="${w*.35}" ry="${w*.14}"/></g>`;}
  return s;
}
function stars(seed,n,h=600,lt=0){const r=rng(seed);let s='';for(let i=0;i<n;i++){const x=r()*1920,y=r()*h,a=.3+.7*Math.abs(Math.sin(lt*1.5+i));s+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(r()*1.8+.6).toFixed(1)}" fill="#fff" opacity="${(a*.7).toFixed(2)}"/>`}return s}
function bricks(x,y,w,h,c1,c2,bw=120,bh=54){let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c1}"/>`;const r=rng(x+y);
  for(let j=0;j*bh<h;j++)for(let i=-1;i*bw<w;i++){const xx=x+i*bw+(j%2)*bw/2;s+=`<rect x="${xx+3}" y="${y+j*bh+3}" width="${bw-6}" height="${bh-6}" fill="${c2}" opacity="${(.35+r()*.45).toFixed(2)}"/>`}return s}
function banner(x,y,w,h,col,lt,ph=0,emb='#d8b04a'){const sw=Math.sin(lt*1.6+ph)*10;
  return `<g><rect x="${x-8}" y="${y-10}" width="${w+16}" height="12" rx="4" fill="#6a4a1a"/>
   <path d="M${x},${y} L${x+w},${y} L${x+w+sw*.4},${y+h} L${x+w/2+sw},${y+h-w*.4} L${x+sw*.4},${y+h}Z" fill="${col}"/>
   <path d="M${x},${y} L${x+w*.3},${y} L${x+w*.3+sw*.3},${y+h-w*.2} L${x+sw*.4},${y+h}Z" fill="#000" opacity=".22"/>
   <path d="M${x+w/2},${y+h*.25} l${w*.18},${w*.22} l${-w*.18},${w*.22} l${-w*.18},${-w*.22}Z" fill="${emb}" opacity=".85"/>
   <rect x="${x}" y="${y+8}" width="${w}" height="6" fill="${emb}" opacity=".6"/></g>`}
function stained(x,y,w,h,lt,pal=['#c84a3a','#e8b04a','#4a7ab0','#7aa84a']){const r=rng(x);let s=`<path d="M${x},${y+h} L${x},${y+w/2} Q${x+w/2},${y-w*.2} ${x+w},${y+w/2} L${x+w},${y+h}Z" fill="#1a120c"/>`;
  const cols=4,rows=Math.floor(h/60);for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const cx=x+10+i*(w-20)/cols,cy=y+w/2+j*((h-w/2-10)/rows);s+=`<rect x="${cx+2}" y="${cy+2}" width="${(w-20)/cols-4}" height="${(h-w/2-10)/rows-4}" fill="${pal[(i+j+((r()*3)|0))%pal.length]}" opacity="${(.55+.25*Math.sin(lt*.8+i+j)).toFixed(2)}"/>`}
  s+=`<circle cx="${x+w/2}" cy="${y+w*.42}" r="${w*.28}" fill="${pal[1]}" opacity=".7"/><circle cx="${x+w/2}" cy="${y+w*.42}" r="${w*.12}" fill="${pal[2]}" opacity=".8"/>`;return s}
function godrays(x,y,ang,spread,len,n,col,op,lt){let s='';const r=rng(x|0);for(let i=0;i<n;i++){const a=(ang+(i/(n-1)-.5)*spread)*Math.PI/180,w=(.012+r()*.02);const o=op*(.5+.5*Math.sin(lt*.7+i*1.7));
  s+=`<polygon points="${x},${y} ${x+Math.cos(a-w)*len},${y+Math.sin(a-w)*len} ${x+Math.cos(a+w)*len},${y+Math.sin(a+w)*len}" fill="${col}" opacity="${o.toFixed(3)}"/>`}return `<g style="mix-blend-mode:screen">${s}</g>`}
function chandelier(x,y,lt,s=1){const sw=Math.sin(lt*.9)*2;let c='';for(let i=0;i<5;i++){const cx=-80+i*40;c+=`<rect x="${cx-4}" y="-8" width="8" height="18" fill="#efe2c4"/><circle cx="${cx}" cy="-16" r="${5+Math.sin(lt*12+i)}" fill="#ffe3a0"/>`}
  return `<g transform="translate(${x},${y}) rotate(${sw}) scale(${s})"><line x1="0" y1="-400" x2="0" y2="-40" stroke="#2a1c10" stroke-width="4"/><ellipse cx="0" cy="10" rx="100" ry="14" fill="#8a6a2a"/><path d="M-100,10 Q0,70 100,10" stroke="#8a6a2a" stroke-width="6" fill="none"/>${c}<circle cy="-10" r="170" fill="url(#lampGlow)" opacity=".45"/></g>`}
function torch(x,y,lt,s=1,seed=0){const f=1+Math.sin(lt*11+seed)*.12+Math.sin(lt*6.3+seed)*.07;
  return `<g transform="translate(${x},${y}) scale(${s})"><circle cy="-60" r="${170*f}" fill="url(#lampGlow)" opacity=".55"/><rect x="-8" y="-40" width="16" height="80" fill="#3a2a1a"/><polygon points="-20,-40 20,-40 14,-52 -14,-52" fill="#5a4a2a"/><path d="M0,${-52-70*f} Q22,-70 10,-52 L-10,-52 Q-22,-70 0,${-52-70*f}Z" fill="#ffb050"/><path d="M0,${-52-40*f} Q10,-62 4,-52 L-4,-52 Q-10,-62 0,${-52-40*f}Z" fill="#fff0b0"/></g>`}
function grass(seed,y,n,col,lt,h=30){const r=rng(seed);let d='';for(let i=0;i<n;i++){const x=r()*1960-20,hh=h*(.5+r()),b=Math.sin(lt*1.5+x*.01)*6;d+=`M${x.toFixed(0)},${y} q${(b/2).toFixed(1)},${(-hh/2).toFixed(0)} ${b.toFixed(1)},${(-hh).toFixed(0)} `}return `<path d="${d}" stroke="${col}" stroke-width="3" fill="none"/>`}
function water(lt,y,h,c1,c2,hl,op=.25){let s=`<rect x="-60" y="${y}" width="2040" height="${h}" fill="${c1}"/><rect x="-60" y="${y+h*.5}" width="2040" height="${h*.5}" fill="${c2}" opacity=".6"/>`;const r=rng(y|0);
  for(let i=0;i<50;i++){const yy=y+Math.pow(r(),1.6)*h,x=((r()*2200+lt*(10+r()*30))%2300)-160,w=20+r()*120*(1+(yy-y)/h);s+=`<rect x="${x.toFixed(0)}" y="${yy.toFixed(0)}" width="${w.toFixed(0)}" height="${(2+(yy-y)/h*3).toFixed(1)}" fill="${hl}" opacity="${(op*(.4+r()*.6)).toFixed(2)}"/>`}return s}
function ravens(lt,seed,n,y0,col='#0a0606'){const r=rng(seed);let s='';for(let i=0;i<n;i++){const sp=80+r()*90,x=((r()*2200+lt*sp)%2400)-240,y=y0+r()*260+Math.sin(lt*1.2+i)*20,f=Math.sin(lt*9+i*2)*10,k=.6+r()*.8;
  s+=`<path transform="translate(${x.toFixed(0)},${y.toFixed(0)}) scale(${k.toFixed(2)})" d="M-22,${f} Q-10,-6 0,2 Q10,-6 22,${f} Q10,4 0,6 Q-10,4 -22,${f}Z" fill="${col}"/>`}return s}

// foreground layer types (drawn in front, blurred, parallax)
function fgLayer(type,lt,seed,col,px){
  const r=rng(seed);let s='';
  if(type==='pillars'){s=`<rect x="${-80+px}" y="-60" width="170" height="1200" fill="${col}"/><rect x="${1800+px}" y="-60" width="200" height="1200" fill="${col}"/><path d="M${-100+px},-60 L${260+px},-60 Q${80+px},60 ${-100+px},120Z" fill="${col}"/>`}
  else if(type==='curtain'){s=`<path d="M${-60+px},-60 L${300+px},-60 Q${180+px},400 ${260+px},1140 L${-60+px},1140Z" fill="${col}"/><path d="M${2000+px},-60 L${1680+px},-60 Q${1780+px},420 ${1700+px},1140 L${2000+px},1140Z" fill="${col}"/>${[0,1,2].map(i=>`<path d="M${40+i*70+px},-60 Q${20+i*70+px},500 ${60+i*70+px},1140" stroke="#000" stroke-opacity=".3" stroke-width="10" fill="none"/>`).join('')}`}
  else if(type==='branches'){s=`<path d="M${-80+px},${-40} Q${300+px},60 ${560+px},20 Q${420+px},120 ${200+px},160 Q${60+px},200 ${-80+px},300Z" fill="${col}"/>${Array.from({length:14},(_,i)=>`<ellipse cx="${60+i*38+px+Math.sin(lt+i)*4}" cy="${60+Math.sin(i*1.7)*50}" rx="22" ry="9" fill="${col}" transform="rotate(${i*25} ${60+i*38+px} ${60+Math.sin(i*1.7)*50})"/>`).join('')}<path d="M${2000+px},${700} Q${1760+px},780 ${1640+px},1120 L${2000+px},1120Z" fill="${col}"/>`}
  else if(type==='rocks'){s=`<path d="M-80,1140 L-80,${900} Q${120+px},${820} ${340+px},${960} Q${460+px},${1020} ${520+px},1140Z" fill="${col}"/><path d="M2000,1140 L2000,${880} Q${1800+px},${860} ${1660+px},${990} L${1580+px},1140Z" fill="${col}"/>`}
  else if(type==='bars'){for(let i=0;i<3;i++)s+=`<rect x="${-40+i*90+px}" y="-60" width="34" height="1200" fill="${col}"/>`;s+=`<rect x="${1800+px}" y="-60" width="40" height="1200" fill="${col}"/>`}
  else if(type==='candles'){for(let i=0;i<3;i++){const x=i<2?60+i*140+px:1780+px,h=260+i*60;s+=`<rect x="${x-26}" y="${1140-h}" width="52" height="${h}" fill="${col}"/><circle cx="${x}" cy="${1140-h-30}" r="${70+Math.sin(lt*12+i)*6}" fill="#ffb060" opacity=".35"/>`}}
  else if(type==='mist'){s=mist(lt*1.5,seed,8,860,300,'mK',.9,60,420,140)}
  else if(type==='spears'){for(let i=0;i<6;i++){const x=(i<3?-20+i*110:1640+(i-3)*120)+px,a=(i<3?8:-8);s+=`<g transform="translate(${x},1140) rotate(${a})"><rect x="-9" y="-1100" width="18" height="1100" fill="${col}"/><polygon points="-18,-1100 0,-1200 18,-1100" fill="${col}"/></g>`}}
  else if(type==='sails'){s=`<path d="M${-80+px},-60 Q${380+px},300 ${-80+px},900Z" fill="${col}"/><rect x="${1820+px}" y="-60" width="26" height="1200" fill="${col}"/><path d="M${1846+px},120 Q${1640+px},380 ${1846+px},700Z" fill="${col}"/>`}
  else if(type==='petals'){s=petals(lt*1.3,seed,14,col,.9).replace(/rx="([\d.]+)"/g,(m,a)=>`rx="${(+a*3).toFixed(1)}"`).replace(/ry="([\d.]+)"/g,(m,a)=>`ry="${(+a*3).toFixed(1)}"`)}
  else if(type==='frame'){s=`<path d="M-60,-60 L1980,-60 L1980,1140 L-60,1140Z M60,60 Q960,-40 1860,60 L1860,1020 Q960,1120 60,1020Z" fill="${col}" fill-rule="evenodd"/>`}
  return `<g filter="url(#fgBlur)">${s}</g>`;
}

// cast shadow of any figure markup onto wall/floor
function castShadow(markup,tx,ty,sx=1.6,sy=1.6,skew=0,op=1){return `<g filter="url(#shadowF)" opacity="${op}" transform="translate(${tx},${ty}) skewX(${skew}) scale(${sx},${sy})">${markup}</g>`}
// hanging lamp with light cone and dust inside
function lampCone(x,y,len,spread,lt,col='#ffe6b0',op=.22,seed=1){const sw=Math.sin(lt*.8+seed)*1.5;const a=spread/2*Math.PI/180;const w=Math.tan(a)*len;
  const r=rng(seed);let dust='';for(let i=0;i<40;i++){const yy=r()*len,xx=(r()-.5)*2*w*(yy/len),ph=r()*6.28;dust+=`<circle cx="${(xx+Math.sin(lt*.5+ph)*12).toFixed(1)}" cy="${((yy+lt*8*(.5+r()))%len).toFixed(1)}" r="${(1+r()*2.2).toFixed(1)}" fill="#fff6dc" opacity="${(.25+.5*Math.abs(Math.sin(lt+ph))).toFixed(2)}"/>`}
  return `<g transform="translate(${x},${y}) rotate(${sw})"><line x1="0" y1="-${y+20}" x2="0" y2="-12" stroke="#1a1410" stroke-width="3"/>
   <polygon points="0,0 ${-w},${len} ${w},${len}" fill="${col}" opacity="${op}" style="mix-blend-mode:screen"/><polygon points="0,0 ${-w*.55},${len} ${w*.55},${len}" fill="${col}" opacity="${op*.7}" style="mix-blend-mode:screen"/>
   <ellipse cx="0" cy="${len}" rx="${w}" ry="${w*.12}" fill="${col}" opacity="${op*.8}"/>${dust}
   <path d="M-46,4 Q0,-36 46,4Z" fill="#2a3a3a"/><path d="M-46,4 Q0,-36 46,4" stroke="#4a5a5a" stroke-width="3" fill="none"/><circle cy="6" r="10" fill="#fff4d0"/><circle cy="6" r="60" fill="url(#lampGlow)" opacity=".8"/></g>`}
