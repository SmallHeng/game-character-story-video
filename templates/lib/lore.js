// ===================== LORE inserts: chapter cards · maps · timelines · relationship charts · dossier cards =====================
// Original UI designs. Data comes from the storyboard ("chapter" or camera.shot = map|timeline|relations|dossier + "lore").

function chapterCard(c,ch){const t=c.lt,p=c.pal;const a=eo(prog(t,.2,1.2)),b=eo(prog(t,.6,1.6));const r=rng(5);let ink='';
 for(let k=0;k<9;k++){const x=960+(r()-.5)*900,y=540+(r()-.5)*300,R=(120+r()*220)*eo(prog(t,k*.06,.9+k*.06));ink+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${R.toFixed(0)}" fill="${shade(p.sky[1],.55)}" opacity=".85"/>`}
 return `<rect x="-60" y="-60" width="2040" height="1200" fill="${p.sky[0]}"/><g filter="url(#inkF)">${ink}</g>
 ${hudLayer(t,77,p.accent,.35,960,540,1.4)}
 <line x1="${960-420*a}" y1="470" x2="${960+420*a}" y2="470" stroke="${p.accent}" stroke-width="2"/><line x1="${960-420*a}" y1="640" x2="${960+420*a}" y2="640" stroke="${p.accent}" stroke-width="2"/>
 <text x="960" y="440" text-anchor="middle" font-family="Noto Serif CJK SC" font-weight="700" font-size="40" letter-spacing="${lerp(40,18,a)}" fill="${p.accent}" opacity="${a}">${ch.no||''}</text>
 <text x="960" y="590" text-anchor="middle" font-family="Noto Serif CJK SC" font-weight="900" font-size="${lerp(150,120,b)}" letter-spacing="${lerp(60,24,b)}" fill="#f3e6c8" opacity="${b}" style="filter:drop-shadow(0 6px 12px rgba(0,0,0,.8))">${ch.title||''}</text>
 ${ch.sub?`<text x="960" y="700" text-anchor="middle" font-family="Noto Sans CJK SC" font-size="26" letter-spacing="12" fill="#e8dcc0" opacity="${eo(prog(t,1.2,2))*.8}">${ch.sub}</text>`:''}
 ${embers(t,9,30,p.accent,.5)}`}

const LORE={
 // lore: {title, points:[{x,y,label}], route:[0,1,2], color}
 map(c,L){const t=c.lt,p=c.pal;const pts=(L.points||[{x:.3,y:.6,label:'起点'},{x:.6,y:.4,label:'终点'}]).map(q=>({X:q.x*1920,Y:q.y*1080,label:q.label}));const route=L.route||pts.map((_,i)=>i);
  const prg=clamp(prog(t,.6,(L.drawTime||3)));let path='',len=0;const segs=[];for(let i=1;i<route.length;i++){const A=pts[route[i-1]],B=pts[route[i]];const l=Math.hypot(B.X-A.X,B.Y-A.Y);segs.push([A,B,l]);len+=l}
  let drawn=prg*len,d='';segs.forEach(([A,B,l],k)=>{const mx=(A.X+B.X)/2+(B.Y-A.Y)*.15,my=(A.Y+B.Y)/2-(B.X-A.X)*.15;if(k===0)d+=`M${A.X},${A.Y}`;d+=` Q${mx.toFixed(0)},${my.toFixed(0)} ${B.X},${B.Y}`});
  const r=rng(31);let land='';for(let k=0;k<4;k++){const cx=200+r()*1520,cy=250+r()*600,w=260+r()*360;let d='';const N=22;for(let j=0;j<N;j++){const a=j/N*Math.PI*2,rr=w*(.55+.3*Math.sin(a*3+k)+.15*r());d+=(j?'L':'M')+`${(cx+Math.cos(a)*rr*1.3).toFixed(0)},${(cy+Math.sin(a)*rr*.75).toFixed(0)} `}land+=`<path d="${d}Z" fill="#c8b088" stroke="#7a5a34" stroke-width="3" stroke-linejoin="round"/><path d="${d}Z" fill="none" stroke="#7a5a34" stroke-width="1" opacity=".4" transform="translate(${cx*.04},${cy*.04}) scale(.96)"/>`}
  for(let k=0;k<10;k++){const x=r()*1920,y=r()*1080;land+=`<path d="M${x-18},${y+12} L${x},${y-14} L${x+18},${y+12}Z" fill="#8a6a44" opacity=".5"/>`}
  let marks='';pts.forEach((q,k)=>{const on=eo(prog(t,.4+k*.4,.8+k*.4));marks+=`<g opacity="${on}" transform="translate(${q.X},${q.Y})"><circle r="${14+Math.sin(t*3+k)*2}" fill="${L.color||'#a01e1e'}"/><circle r="${30*on}" fill="none" stroke="${L.color||'#a01e1e'}" stroke-width="3"/><text y="-30" text-anchor="middle" font-family="Noto Serif CJK SC" font-weight="700" font-size="34" fill="#3a2410">${q.label||''}</text></g>`});
  return `<rect x="-60" y="-60" width="2040" height="1200" fill="#d8c49c"/><rect x="-60" y="-60" width="2040" height="1200" fill="#8ab0c0" opacity=".35"/>${land}
  ${[...Array(12)].map((_,k)=>`<line x1="${k*170}" y1="0" x2="${k*170}" y2="1080" stroke="#7a5a34" stroke-width="1" opacity=".25"/>`).join('')}${[...Array(7)].map((_,k)=>`<line x1="0" y1="${k*170}" x2="1920" y2="${k*170}" stroke="#7a5a34" stroke-width="1" opacity=".25"/>`).join('')}
  <path d="${d}" stroke="${L.color||'#a01e1e'}" stroke-width="7" fill="none" stroke-dasharray="${len.toFixed(0)}" stroke-dashoffset="${(len-drawn).toFixed(0)}" stroke-linecap="round"/>
  <path d="${d}" stroke="#3a2410" stroke-width="2" fill="none" stroke-dasharray="6 10" opacity=".5"/>${marks}
  <g transform="translate(1760,880)"><circle r="70" fill="none" stroke="#5a3a20" stroke-width="3"/><path d="M0,-60 L12,0 L0,60 L-12,0Z" fill="#8a1e1e"/><text y="-78" text-anchor="middle" font-family="Noto Serif CJK SC" font-size="28" fill="#5a3a20">北</text></g>
  ${L.title?`<text x="960" y="1010" text-anchor="middle" font-family="Noto Serif CJK SC" font-weight="700" font-size="40" fill="#3a2410" letter-spacing="10">${L.title}</text>`:''}`},
 // lore: {items:[{year:'千年前',label:'王后之死'},…], active:2}
 timeline(c,L){const t=c.lt,p=c.pal;const it=L.items||[];const n=Math.max(1,it.length);const y=640,x0=220,x1=1700;const act=L.active!=null?L.active:n-1;const prg=eo(prog(t,.3,2.2));
  let s=`<rect x="-60" y="-60" width="2040" height="1200" fill="${p.sky[0]}"/>${hudLayer(t,55,p.accent,.25,960,560,1)}<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${shade(p.accent,.6)}" stroke-width="4"/><line x1="${x0}" y1="${y}" x2="${lerp(x0,x1,prg)}" y2="${y}" stroke="${p.accent}" stroke-width="6"/>`;
  it.forEach((q,k)=>{const x=x0+(x1-x0)*(n===1?.5:k/(n-1));const on=eo(prog(t,.3+k*.35,.7+k*.35));const isA=k===act;const up=k%2===0;
   s+=`<g opacity="${on}"><circle cx="${x}" cy="${y}" r="${isA?22+Math.sin(t*4)*3:12}" fill="${isA?p.accent:'#e8dcc0'}"/>${isA?`<circle cx="${x}" cy="${y}" r="${50}" fill="${p.accent}" opacity=".2"/>`:''}
   <line x1="${x}" y1="${y}" x2="${x}" y2="${up?y-110:y+110}" stroke="#e8dcc0" stroke-width="2" opacity=".6"/>
   <text x="${x}" y="${up?y-170:y+170}" text-anchor="middle" font-family="Noto Sans CJK SC" font-size="26" letter-spacing="4" fill="${p.accent}">${q.year||''}</text>
   <text x="${x}" y="${up?y-125:y+215}" text-anchor="middle" font-family="Noto Serif CJK SC" font-weight="700" font-size="${isA?42:34}" fill="#f3e6c8">${q.label||''}</text></g>`});
  return s+(L.title?`<text x="960" y="940" text-anchor="middle" font-family="Noto Serif CJK SC" font-weight="700" font-size="36" letter-spacing="12" fill="#e8dcc0" opacity=".8">${L.title}</text>`:'')},
 // lore: {center:{name,sub}, nodes:[{name,sub,rel:'背叛',color:'#c0281e'}]}
 relations(c,L){const t=c.lt,p=c.pal;const C=L.center||{name:'主角'};const nodes=L.nodes||[];const cx=1180,cy=660,R=280;
  let s=`<rect x="-60" y="-60" width="2040" height="1200" fill="${p.sky[0]}"/>${hudLayer(t,66,p.accent,.22,cx,cy,1)}`;
  nodes.forEach((q,k)=>{const a=-Math.PI/2+k/nodes.length*Math.PI*2;const x=cx+Math.cos(a)*R*1.25,y=cy+Math.sin(a)*R*.85;const on=eo(prog(t,.5+k*.3,1+k*.3));const col=q.color||p.accent;
   s+=`<g opacity="${on}"><line x1="${cx}" y1="${cy}" x2="${lerp(cx,x,on)}" y2="${lerp(cy,y,on)}" stroke="${col}" stroke-width="4" ${q.dashed?'stroke-dasharray="14 10"':''}/>
   <rect x="${(cx+x)/2-60}" y="${(cy+y)/2-22}" width="120" height="44" rx="22" fill="${p.sky[0]}" stroke="${col}" stroke-width="2"/><text x="${(cx+x)/2}" y="${(cy+y)/2+11}" text-anchor="middle" font-family="Noto Sans CJK SC" font-size="26" fill="${col}">${q.rel||''}</text>
   <circle cx="${x}" cy="${y}" r="74" fill="${shade(p.sky[1],.9)}" stroke="${col}" stroke-width="4"/><text x="${x}" y="${y+12}" text-anchor="middle" font-family="Noto Serif CJK SC" font-weight="700" font-size="36" fill="#f3e6c8">${q.name||''}</text>
   ${q.sub?`<text x="${x}" y="${y+112}" text-anchor="middle" font-family="Noto Sans CJK SC" font-size="22" fill="#e8dcc0" opacity=".75">${q.sub}</text>`:''}</g>`});
  s+=`<circle cx="${cx}" cy="${cy}" r="${104+Math.sin(t*2)*4}" fill="${p.accent}" opacity=".18"/><circle cx="${cx}" cy="${cy}" r="96" fill="${shade(p.sky[1],1.1)}" stroke="${p.accent}" stroke-width="6"/><text x="${cx}" y="${cy+16}" text-anchor="middle" font-family="Noto Serif CJK SC" font-weight="900" font-size="46" fill="#f3e6c8">${C.name}</text>${C.sub?`<text x="${cx}" y="${cy+140}" text-anchor="middle" font-family="Noto Sans CJK SC" font-size="24" fill="${p.accent}">${C.sub}</text>`:''}`;
  return s},
 // lore: {name, en, fields:[['身份','国王'],['所属','卡马维亚'],['结局','被封印']], stamp:'已故', actor:{role, costume, expr}}
 dossier(c,L){const t=c.lt,p=c.pal;const a=eo(prog(t,.2,1));const f=L.fields||[];
  let rows='';f.forEach(([k,v],i)=>{const on=eo(prog(t,.8+i*.3,1.2+i*.3));rows+=`<g opacity="${on}"><text x="1000" y="${470+i*86}" font-family="Noto Sans CJK SC" font-size="28" letter-spacing="6" fill="${shade(p.accent,.9)}">${k}</text><text x="1180" y="${470+i*86}" font-family="Noto Serif CJK SC" font-weight="700" font-size="40" fill="#f3e6c8">${v}</text><line x1="1000" y1="${492+i*86}" x2="1700" y2="${492+i*86}" stroke="${p.accent}" stroke-width="1" opacity=".4"/></g>`});
  const A=withLook(L.actor||{role:'king'});const fig=(ROLES[A.role]||ROLES.peasant)(Object.assign({},A.costume||{},{x:560,y:1180,s:1.3,expr:A.expr,rim:p.rim}));
  const st=L.stamp?eo(prog(t,2.2,2.5)):0;
  return `<rect x="-60" y="-60" width="2040" height="1200" fill="${p.sky[0]}"/>${hudLayer(t,88,p.accent,.22,560,520,1)}
  <g transform="translate(0,${(1-a)*40})" opacity="${a}"><rect x="200" y="160" width="1560" height="800" rx="8" fill="${shade(p.sky[1],.7)}" stroke="${p.accent}" stroke-width="3"/><rect x="200" y="160" width="1560" height="70" fill="${p.accent}" opacity=".18"/>
  <text x="240" y="208" font-family="Noto Sans CJK SC" font-size="24" letter-spacing="10" fill="${p.accent}">CHARACTER FILE · 角色档案</text>
  <rect x="260" y="270" width="600" height="640" fill="${shade(p.sky[0],1.2)}"/><g clip-path="url(#dosClip)">${fig}</g>
  <text x="1000" y="350" font-family="Noto Serif CJK SC" font-weight="900" font-size="84" fill="#f3e6c8">${L.name||''}</text><text x="1000" y="400" font-family="Noto Sans CJK SC" font-size="26" letter-spacing="8" fill="${p.accent}">${L.en||''}</text>${rows}</g>
  <defs><clipPath id="dosClip"><rect x="260" y="270" width="600" height="640"/></clipPath></defs>
  ${L.stamp?`<g transform="translate(1540,820) rotate(-14) scale(${lerp(2,1,st)})" opacity="${st}"><rect x="-150" y="-56" width="300" height="112" fill="none" stroke="#c0281e" stroke-width="8"/><text y="26" text-anchor="middle" font-family="Noto Serif CJK SC" font-weight="900" font-size="70" fill="#c0281e">${L.stamp}</text></g>`:''}`},
};
