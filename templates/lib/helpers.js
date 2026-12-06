// ===== Viego video helpers (original generic designs) =====
const XD=`<defs>
<radialGradient id="mG"><stop offset="0" stop-color="#7af0c4" stop-opacity=".55"/><stop offset=".5" stop-color="#3fbf96" stop-opacity=".2"/><stop offset="1" stop-color="#1f7a60" stop-opacity="0"/></radialGradient>
<radialGradient id="mK"><stop offset="0" stop-color="#0a1412" stop-opacity=".85"/><stop offset=".6" stop-color="#0a1412" stop-opacity=".35"/><stop offset="1" stop-color="#0a1412" stop-opacity="0"/></radialGradient>
<radialGradient id="mW"><stop offset="0" stop-color="#f4f1ea" stop-opacity=".7"/><stop offset=".55" stop-color="#e8e2d6" stop-opacity=".22"/><stop offset="1" stop-color="#e8e2d6" stop-opacity="0"/></radialGradient>
<radialGradient id="gGlow"><stop offset="0" stop-color="#d9fff0" stop-opacity="1"/><stop offset=".25" stop-color="#6ff2c0" stop-opacity=".7"/><stop offset="1" stop-color="#18a87a" stop-opacity="0"/></radialGradient>
<radialGradient id="wGlow"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".3" stop-color="#fff2d6" stop-opacity=".6"/><stop offset="1" stop-color="#ffe0a8" stop-opacity="0"/></radialGradient>
<radialGradient id="rGlow"><stop offset="0" stop-color="#ffb08a" stop-opacity=".9"/><stop offset=".4" stop-color="#e0402a" stop-opacity=".35"/><stop offset="1" stop-color="#a0100a" stop-opacity="0"/></radialGradient>
<radialGradient id="pGlow"><stop offset="0" stop-color="#f6d8ff" stop-opacity=".95"/><stop offset=".35" stop-color="#b37ad8" stop-opacity=".4"/><stop offset="1" stop-color="#5a2a8a" stop-opacity="0"/></radialGradient>
<linearGradient id="skyTeal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06120f"/><stop offset=".6" stop-color="#0f2a24"/><stop offset="1" stop-color="#1d4a3e"/></linearGradient>
<linearGradient id="skySep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1c12"/><stop offset=".65" stop-color="#5a3b22"/><stop offset="1" stop-color="#8a5e34"/></linearGradient>
<linearGradient id="skyRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0606"/><stop offset=".6" stop-color="#5a1410"/><stop offset="1" stop-color="#b0361e"/></linearGradient>
<linearGradient id="skyBlue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1220"/><stop offset=".7" stop-color="#16233a"/><stop offset="1" stop-color="#2c4060"/></linearGradient>
<linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb6c8"/><stop offset=".6" stop-color="#cfe6d8"/><stop offset="1" stop-color="#f4ecd0"/></linearGradient>
<linearGradient id="skyPur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e0816"/><stop offset=".6" stop-color="#2a1a3a"/><stop offset="1" stop-color="#5a3060"/></linearGradient>
<linearGradient id="skyDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2c5c"/><stop offset=".45" stop-color="#d8705a"/><stop offset=".8" stop-color="#f4b064"/><stop offset="1" stop-color="#ffd896"/></linearGradient>
<linearGradient id="blade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8eef0"/><stop offset=".5" stop-color="#b8c4c8"/><stop offset=".51" stop-color="#8a969c"/><stop offset="1" stop-color="#6a767c"/></linearGradient>
<linearGradient id="pool" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ff8dc"/><stop offset="1" stop-color="#1e8a6c"/></linearGradient>
</defs>`;

function mist(lt,seed,n,y0,h,grad='mG',op=1,sp=30,rx=320,ry=110){
  const r=rng(seed);let s='';
  for(let i=0;i<n;i++){const bx=r()*2400-240,by=y0+r()*h,v=(r()*.6+.4)*sp,ph=r()*6.28,k=.7+r()*.8;
    const x=((bx+lt*v)%2400+2400)%2400-240;
    s+=`<ellipse cx="${x.toFixed(0)}" cy="${(by+Math.sin(lt*.6+ph)*12).toFixed(0)}" rx="${(rx*k).toFixed(0)}" ry="${(ry*k).toFixed(0)}" fill="url(#${grad})" opacity="${op}"/>`;}
  return s;
}
function petals(lt,seed,n,col='#f3c2c8',op=.85){
  const r=rng(seed);let s='';
  for(let i=0;i<n;i++){const x0=r()*2100-100,sp=60+r()*90,ph=r()*6.28,y0=r()*1200,sc=.6+r()*.8;
    const y=((y0+lt*sp)%1200)-60,x=x0+Math.sin(lt*.9+ph)*60-lt*25;
    s+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(9*sc).toFixed(1)}" ry="${(4.5*sc*Math.abs(Math.cos(lt*2+ph))+1).toFixed(1)}" transform="rotate(${(ph*57+lt*90).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${col}" opacity="${op}"/>`;}
  return s;
}
function embers(lt,seed,n,col='#ffb060',op=.8,x0=0,w=1920){
  const r=rng(seed);let s='';
  for(let i=0;i<n;i++){const bx=x0+r()*w,sp=80+r()*160,ph=r()*6.28,y0=r()*1200,rad=1.5+r()*3;
    const y=1120-((y0+lt*sp)%1200),x=bx+Math.sin(lt*1.3+ph)*40;
    s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad.toFixed(1)}" fill="${col}" opacity="${(op*(.4+.6*Math.abs(Math.sin(lt*2+ph)))).toFixed(2)}"/>`;}
  return s;
}
// generic king silhouette: origin at feet, ~520 tall, faces right when flip false
function king(o){
  const c=Object.assign({x:0,y:0,s:1,body:'#2a2420',bodyD:'#1a1614',cape:'#5a1a1e',capeD:'#3a0e12',skin:'#c99a78',hair:'#1a1410',crown:true,arm:10,rim:null,flip:false,capeWave:0},o);
  const rim=c.rim?`stroke="${c.rim}" stroke-width="3" stroke-opacity=".8"`:'';
  const w=c.capeWave;
  return `<g transform="translate(${c.x},${c.y}) scale(${c.flip?-c.s:c.s},${c.s})">
   <ellipse cx="0" cy="4" rx="90" ry="12" fill="#000" opacity=".35"/>
   <polygon points="-52,-420 40,-420 ${70+w},-10 ${-110-w*1.4},-6" fill="${c.capeD}" ${rim}/>
   <path d="M-30,-400 L${-70-w},-8 M0,-400 L${-20-w*.5},-8 M24,-400 L${36+w*.6},-10" stroke="#000" stroke-opacity=".28" stroke-width="7" fill="none"/>
   <polygon points="${70+w},-10 ${-110-w*1.4},-6 ${-110-w*1.4},-20 ${68+w},-24" fill="#b8913a" opacity=".8"/>
   <polygon points="-30,-230 -4,-230 -6,-6 -34,-6" fill="${c.bodyD}"/>
   <polygon points="2,-230 28,-230 34,-6 6,-6" fill="${c.body}"/>
   <polygon points="-42,-12 -2,-12 0,4 -46,4" fill="#0e0b0a"/><polygon points="4,-12 46,-12 50,4 4,4" fill="#0e0b0a"/>
   <polygon points="-50,-420 46,-420 58,-210 -60,-210" fill="${c.body}" ${rim}/>
   <polygon points="-50,-420 -4,-420 -10,-210 -60,-210" fill="#000" opacity=".25"/>
   <polygon points="-60,-222 58,-222 60,-206 -62,-206" fill="#b8913a"/><rect x="-10" y="-226" width="20" height="24" rx="3" fill="#e0c060"/>
   <polygon points="14,-410 40,-414 50,-240 22,-250" fill="#fff" opacity=".07"/>
   <path d="M-40,-380 L40,-380 M-44,-330 L44,-330 M-48,-280 L48,-280" stroke="#000" stroke-opacity=".18" stroke-width="3"/>
   <polygon points="-38,-40 -2,-40 0,-8 -40,-8" fill="#000" opacity=".3"/><polygon points="4,-40 40,-40 46,-8 6,-8" fill="#000" opacity=".3"/>
   <polygon points="-58,-424 54,-424 30,-396 -36,-396" fill="${c.cape}"/>
   <rect x="-12" y="-452" width="26" height="32" fill="${c.skin}"/>
   <path d="M-26,-470 Q-28,-530 6,-534 Q44,-534 46,-494 L50,-472 L58,-466 L48,-460 L50,-448 Q44,-436 26,-436 Q-14,-436 -26,-470Z" fill="${c.skin}" ${rim}/>
   <path d="M-26,-470 Q-14,-436 10,-436 L4,-470Z" fill="#000" opacity=".2"/>
   <path d="M-32,-472 Q-38,-540 8,-544 Q50,-542 50,-506 L30,-508 Q4,-504 0,-484 L-10,-460 L-34,-452Z" fill="${c.hair}"/>
   <ellipse cx="-4" cy="-480" rx="8" ry="12" fill="#000" opacity=".18"/>
   <path d="M24,-500 L46,-504 L46,-498 L26,-495Z" fill="${c.hair}"/>
   <path d="M30,-492 Q36,-496 42,-492 Q36,-488 30,-492Z" fill="#f4ece0"/><circle cx="38" cy="-492" r="2.6" fill="#1a120c"/>
   <path d="M50,-486 L58,-466 L50,-462" stroke="#000" stroke-opacity=".25" stroke-width="2.5" fill="none"/>
   <path d="M34,-450 Q42,-447 48,-451" stroke="#000" stroke-opacity=".45" stroke-width="2.5" fill="none"/>
   <path d="M6,-440 Q20,-436 34,-440" stroke="#000" stroke-opacity=".15" stroke-width="5" fill="none"/>
   ${c.crown?`<polygon points="-30,-530 46,-530 48,-552 36,-542 26,-562 14,-544 4,-566 -6,-546 -18,-560 -24,-540 -32,-552" fill="#d8b04a"/><rect x="-30" y="-534" width="76" height="7" fill="#9a7426"/>`:''}
   <g transform="translate(6,-410) rotate(${c.arm})"><polygon points="-16,0 16,0 18,150 -12,152" fill="${c.bodyD}" ${rim}/><path d="M-26,-6 Q0,-30 28,-6 L24,28 Q0,16 -22,28Z" fill="${c.body}" ${rim}/><path d="M-22,22 Q0,10 24,22" stroke="#b8913a" stroke-width="3" fill="none"/><rect x="-14" y="120" width="32" height="12" fill="#b8913a" opacity=".7"/><circle cx="3" cy="166" r="14" fill="${c.skin}"/>${c.sword?`<g transform="translate(3,168) rotate(90)">${sword(0,0,0,1)}</g>`:''}</g>
  </g>`;
}
// generic lady silhouette, long dress, long hair; origin feet ~500
function lady(o){
  const c=Object.assign({x:0,y:0,s:1,dress:'#e8dcc4',dressD:'#c4b498',skin:'#e0b496',hair:'#3a2418',arm:-8,rim:null,flip:false,sway:0,veil:false},o);
  const rim=c.rim?`stroke="${c.rim}" stroke-width="3" stroke-opacity=".8"`:'';
  const sw=c.sway;
  return `<g transform="translate(${c.x},${c.y}) scale(${c.flip?-c.s:c.s},${c.s})">
   <ellipse cx="0" cy="4" rx="100" ry="12" fill="#000" opacity=".3"/>
   <path d="M-36,-330 L34,-330 Q${70+sw},-150 ${96+sw},0 L${-100+sw},0 Q-66,-150 -36,-330Z" fill="${c.dress}" ${rim}/>
   <path d="M-36,-330 L-4,-330 L${-20+sw},0 L${-100+sw},0 Q-66,-150 -36,-330Z" fill="${c.dressD}"/>
   <path d="M-20,-300 Q${-30+sw*.5},-150 ${-50+sw},-4 M10,-300 Q${20+sw*.6},-150 ${30+sw},-4 M30,-310 Q${60+sw*.7},-150 ${80+sw},-4" stroke="#000" stroke-opacity=".14" stroke-width="5" fill="none"/>
   <path d="M${-100+sw},0 L${96+sw},0 L${94+sw},-16 L${-97+sw},-16Z" fill="#b8913a" opacity=".75"/>
   <polygon points="-34,-420 34,-420 40,-320 -40,-320" fill="${c.dress}" ${rim}/>
   <path d="M-26,-420 Q0,-392 26,-420" stroke="#b8913a" stroke-width="4" fill="none"/>
   <polygon points="-34,-420 -4,-420 -8,-320 -40,-320" fill="${c.dressD}"/>
   <polygon points="-40,-334 40,-334 42,-322 -42,-322" fill="#b8913a"/>
   <rect x="-10" y="-448" width="20" height="30" fill="${c.skin}"/>
   <path d="M-56,-456 Q-62,-540 2,-546 Q54,-542 54,-480 L46,-360 L26,-380 L26,-440 L-34,-440 L-40,-370 L-62,-350Z" fill="${c.hair}"/>
   <path d="M-22,-468 Q-24,-524 4,-526 Q36,-526 38,-490 L42,-470 L48,-464 L40,-458 L40,-448 Q34,-438 20,-438 Q-12,-440 -22,-468Z" fill="${c.skin}" ${rim}/>
   <path d="M-26,-480 Q-30,-534 4,-536 Q40,-536 42,-500 Q20,-510 -2,-498 L-14,-470Z" fill="${c.hair}"/>
   <path d="M24,-490 Q30,-494 36,-490 Q30,-486 24,-490Z" fill="#f8f0e8"/><circle cx="32" cy="-490" r="2.4" fill="#2a1a12"/><path d="M22,-498 Q30,-502 38,-498" stroke="${c.hair}" stroke-width="2.5" fill="none"/>
   <path d="M30,-452 Q36,-450 41,-453" stroke="#a05a50" stroke-width="2.5" fill="none"/><circle cx="26" cy="-470" r="7" fill="#e07a7a" opacity=".18"/><path d="M-10,-530 Q20,-540 40,-512" stroke="#fff" stroke-opacity=".18" stroke-width="5" fill="none"/>
   ${c.veil?`<path d="M-50,-520 Q0,-560 50,-520 L80,-200 L-90,-200Z" fill="#fff" opacity=".28"/>`:''}
   <g transform="translate(4,-408) rotate(${c.arm})"><polygon points="-12,0 12,0 14,140 -10,142" fill="${c.dressD}"/><circle cx="2" cy="154" r="11" fill="${c.skin}"/></g>
  </g>`;
}
function hood(o){
  const c=Object.assign({x:0,y:0,s:1,col:'#1c2420',colD:'#101614',lamp:true,flip:false},o);
  return `<g transform="translate(${c.x},${c.y}) scale(${c.flip?-c.s:c.s},${c.s})">
   <ellipse cx="0" cy="4" rx="90" ry="12" fill="#000" opacity=".35"/>
   <path d="M-40,-430 Q0,-470 40,-430 L80,0 L-84,0Z" fill="${c.col}"/>
   <path d="M-40,-430 Q-10,-460 0,-450 L-10,0 L-84,0Z" fill="${c.colD}"/>
   <path d="M-34,-440 Q0,-520 40,-440 L30,-400 L-30,-400Z" fill="${c.colD}"/>
   <ellipse cx="6" cy="-430" rx="18" ry="20" fill="#050807"/>
   <g transform="translate(40,-300) rotate(-30)"><polygon points="-12,0 12,0 16,120 -8,122" fill="${c.colD}"/>
   ${c.lamp?`<g transform="rotate(30) translate(-20,130)"><line x1="0" y1="0" x2="0" y2="40" stroke="#3a3a30" stroke-width="3"/><rect x="-16" y="40" width="32" height="44" rx="6" fill="#2a3a30"/><rect x="-10" y="46" width="20" height="32" fill="#bff8de"/><circle cy="62" r="70" fill="url(#gGlow)" opacity=".6"/></g>`:''}</g>
  </g>`;
}
// generic longsword, origin at grip center, pointing up when rot 0, length ~ 460*s
function sword(x,y,rot,s=1,glow=0){
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">
   ${glow?`<ellipse cx="0" cy="-200" rx="40" ry="260" fill="url(#wGlow)" opacity="${glow}"/>`:''}
   <polygon points="-14,-40 14,-40 10,-380 0,-420 -10,-380" fill="url(#blade)"/>
   <line x1="0" y1="-50" x2="0" y2="-370" stroke="#5a666c" stroke-width="2"/>
   <rect x="-58" y="-48" width="116" height="14" rx="5" fill="#8a6a2a"/>
   <rect x="-9" y="-34" width="18" height="70" fill="#3a2418"/>
   <circle cx="0" cy="44" r="13" fill="#8a6a2a"/>
  </g>`;
}
function castle(x,y,s,col='#1e140c',win='#f2c27a',winOp=.7){
  const r=rng(3);let w='';
  const towers=[[-260,180,70],[-170,260,90],[-60,340,110],[60,280,90],[170,220,80],[260,160,60]];
  let t='';towers.forEach(([tx,h,tw])=>{t+=`<rect x="${tx-tw/2}" y="${-h}" width="${tw}" height="${h}" fill="${col}"/><polygon points="${tx-tw/2-10},${-h} ${tx},${-h-tw*1.1} ${tx+tw/2+10},${-h}" fill="${col}"/>`;
    for(let k=0;k<3;k++)if(r()>.3)w+=`<rect x="${tx-5}" y="${-h+30+k*50}" width="10" height="18" fill="${win}" opacity="${winOp*(.5+r()*.5)}"/>`;});
  return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-320" y="-120" width="640" height="120" fill="${col}"/>${t}${w}</g>`;
}
function ship(x,y,s,col='#151c29',sail='#c8bca0',bob=0){
  return `<g transform="translate(${x},${y+bob}) scale(${s})">
   <polygon points="-180,0 180,0 150,50 -150,50" fill="${col}"/><polygon points="150,0 210,-30 180,0" fill="${col}"/>
   <rect x="-4" y="-260" width="8" height="260" fill="${col}"/><rect x="-104" y="-200" width="6" height="200" fill="${col}"/>
   <path d="M6,-250 Q90,-160 6,-40Z" fill="${sail}"/><path d="M-98,-190 Q-30,-120 -98,-40Z" fill="${sail}" opacity=".85"/>
   <polygon points="0,-260 50,-248 0,-236" fill="#8a2a2a"/>
  </g>`;
}
function islands(y,col,seed=5){
  const r=rng(seed);let s='';
  for(let i=0;i<5;i++){const cx=i*440+r()*120,w=260+r()*200,h=80+r()*120;
    s+=`<path d="M${cx-w},${y} Q${cx-w*.4},${y-h} ${cx},${y-h*1.1} Q${cx+w*.5},${y-h*.9} ${cx+w},${y}Z" fill="${col}"/>`;}
  return s;
}
function candle(x,y,h,lt,seed=1){
  const f=1+Math.sin(lt*13+seed)*.12+Math.sin(lt*7.3+seed*2)*.08;
  return `<g transform="translate(${x},${y})"><rect x="-9" y="${-h}" width="18" height="${h}" fill="#efe2c4"/><rect x="-9" y="${-h}" width="6" height="${h}" fill="#d8c8a4"/>
   <circle cy="${-h-14}" r="${60*f}" fill="url(#lampGlow)" opacity=".7"/><path d="M0,${-h-34*f} Q8,${-h-12} 0,${-h-2} Q-8,${-h-12} 0,${-h-34*f}Z" fill="#ffe3a0"/></g>`;
}
function shake(lt,t0,amp=16){const d=lt-t0;return d>0&&d<.6?Math.sin(d*80)*amp*Math.exp(-d*7):0}
function flash(lt,t0,col='#fff',k=6){const d=lt-t0;return d>0?`<rect x="-50" y="-50" width="2020" height="1180" fill="${col}" opacity="${(Math.exp(-d*k)*.85).toFixed(3)}"/>`:''}
function floorLine(y,col,col2){return `<rect x="-40" y="${y}" width="2000" height="${1120-y}" fill="${col}"/><rect x="-40" y="${y}" width="2000" height="8" fill="${col2}"/>`}
