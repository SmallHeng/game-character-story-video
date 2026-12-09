// ===================== vertical cover (1080×1440) with the character's signature look =====================
// renderCover(cfg, look) → HTML for the cover page. cfg comes from storyboard.json "cover", look from "look".
// Layout follows the reference covers: small red game tag, big cream serif title, two hook lines (2nd in gold),
// then a large half-body portrait of the character showing their signature traits + weapon, glowing backdrop.
function coverBackdrop(cfg,pal,acc,lt){const r=rng(cfg.seed||7);const bg=cfg.bg||'castle';let s='';
 s+=`<defs><linearGradient id="cvSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${pal.dark}"/><stop offset=".45" stop-color="${pal.sky[0]}"/><stop offset=".8" stop-color="${pal.sky[1]}"/><stop offset="1" stop-color="${pal.sky[2]}"/></linearGradient>
  <radialGradient id="cvHalo"><stop offset="0" stop-color="${cfg.haloCol||pal.light}" stop-opacity=".55"/><stop offset=".5" stop-color="${cfg.haloCol||acc}" stop-opacity=".18"/><stop offset="1" stop-color="${acc}" stop-opacity="0"/></radialGradient>
  <radialGradient id="cvDisc" cx=".42" cy=".38"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="${cfg.haloCol||pal.light}"/><stop offset="1" stop-color="${shade(cfg.haloCol||pal.light,.8)}"/></radialGradient>
  <linearGradient id="cvFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".85"/><stop offset=".3" stop-color="#000" stop-opacity=".25"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset=".85" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></linearGradient>
  <filter id="cvShadow" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="0" stdDeviation="7" flood-color="#000" flood-opacity=".7"/></filter><filter id="cvGrain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .4  0 0 0 .5 0"/></filter></defs>
  <rect width="1080" height="1440" fill="url(#cvSky)"/>`;
 for(let i=0;i<140;i++)s+=`<circle cx="${(r()*1080).toFixed(0)}" cy="${(r()*900).toFixed(0)}" r="${(r()*1.8+.4).toFixed(1)}" fill="${pal.light}" opacity="${(r()*.6+.2).toFixed(2)}"/>`;
 const hx=cfg.haloX||(cfg.facing==='right'?470:610),hy=cfg.haloY||690;
 s+=`<circle cx="${hx}" cy="${hy}" r="560" fill="url(#cvHalo)"/>`;
 if(cfg.disc!==false)s+=`<circle cx="${hx}" cy="${hy}" r="${cfg.discR||250}" fill="url(#cvDisc)" opacity="${cfg.discOp||.9}"/>`;
 // light rays from the disc
 for(let i=0;i<9;i++){const a=(-90+(i-4)*16)*Math.PI/180;s+=`<polygon points="${hx},${hy} ${hx+Math.cos(a-.03)*1400},${hy+Math.sin(a-.03)*1400} ${hx+Math.cos(a+.03)*1400},${hy+Math.sin(a+.03)*1400}" fill="${pal.light}" opacity=".05"/>`}
 const dk=shade(pal.dark,1),mid=shade(pal.sky[0],.7);
 if(bg==='city'){for(let i=0;i<26;i++){const w=40+r()*70,h=180+r()*520,x=-40+i*46+r()*20;s+=`<rect x="${x.toFixed(0)}" y="${(1240-h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${i%2?dk:mid}"/>`;
   for(let k=0;k<10;k++)if(r()<.45)s+=`<rect x="${(x+6+r()*(w-14)).toFixed(0)}" y="${(1240-h+10+r()*(h-30)).toFixed(0)}" width="6" height="10" fill="${r()<.5?acc:pal.light}" opacity=".7"/>`}}
 else if(bg==='sea'){s+=ridges(cfg.seed||3,1060,2,[mid,dk],60);s+=`<rect x="0" y="1150" width="1080" height="300" fill="${dk}"/>`;for(let i=0;i<8;i++)s+=`<path d="M0,${1170+i*30} Q270,${1160+i*30} 540,${1170+i*30} T1080,${1170+i*30}" stroke="${pal.light}" stroke-opacity="${.18-i*.015}" stroke-width="3" fill="none"/>`;s+=ship(820,1150,.55,dk,shade(pal.light,.7))}
 else if(bg==='forest'){for(let k=0;k<3;k++)for(let i=0;i<14;i++){const x=r()*1100,w=24+r()*40;s+=`<rect x="${x.toFixed(0)}" y="0" width="${w.toFixed(0)}" height="1440" fill="${shade(pal.dark,1+k*.5)}" opacity="${.5+k*.2}"/>`}}
 else if(bg==='fire'){s+=ridges(cfg.seed||5,1080,3,[mid,shade(mid,.7),dk],140);s+=embers(lt,11,70,acc,.9,0,1080)}
 else if(bg!=='void'){s+=ridges(cfg.seed||5,1060,3,[mid,shade(mid,.75),dk],130);s+=castle(150,1140,.75,dk,acc,.6)+castle(930,1160,.55,dk,acc,.5)}
 s+=mist(lt,9,5,1050,260,pal.mist,.8,0);
 return s}
// big half-body portrait, drawn facing right; mirrored when cfg.facing==='left'
function coverBust(cfg,a,pal,acc,lt){const c={lt,pal:Object.assign({},pal,{accent:acc})};
 const body=a.body||'#2a2a34',plate=a.plate||null,trim=a.trim||'#d8b04a',cape=a.cape||null,pau=a.pauldron||plate||shade(body,1.3);
 const hx=cfg.headX||600,hy=cfg.headY||905,hs=cfg.headS||1.38;let s='';
 if(cape)s+=`<path d="M330,1080 C190,1160 70,1290 10,1440 L420,1440 C390,1300 370,1180 330,1080Z" fill="${a.capeD||shade(cape,.75)}"/><path d="M760,1080 C880,1150 960,1280 1000,1440 L700,1440Z" fill="${shade(cape,.6)}"/>`;
 const crop=cfg.crop==='waist';
 if(crop)s+=coverWaist(a,lt,0);
 // shoulders / torso
 s+=`<path d="M140,1440 C160,1260 250,1110 440,1078 L720,1078 C900,1100 990,1250 1010,1440Z" fill="${body}"/>
  <path d="M580,1078 L720,1078 C900,1100 990,1250 1010,1440 L640,1440Z" fill="#fff" opacity=".07"/><path d="M140,1440 C160,1260 250,1110 440,1078 L470,1440Z" fill="#000" opacity=".22"/>`;
 if(a.chest==='bare'){const sk=a.skin||'#d4a07c',skD=shade(sk,.8),skDD=shade(sk,.66);
  s+=`<path d="M455,1076 L725,1076 L668,1440 L512,1440Z" fill="${sk}"/><path d="M455,1076 L560,1076 L560,1440 L512,1440Z" fill="${skD}" opacity=".7"/>
   <path d="M480,1170 Q530,1215 588,1190 Q640,1215 700,1166" stroke="${skDD}" stroke-width="7" fill="none"/><path d="M588,1130 L588,1440" stroke="${skDD}" stroke-width="5" opacity=".6"/>
   ${[0,1,2].map(i=>`<path d="M548,${1240+i*62} Q568,${1262+i*62} 584,${1244+i*62} M594,${1244+i*62} Q610,${1262+i*62} 630,${1240+i*62}" stroke="${skDD}" stroke-width="5" fill="none" opacity=".75"/>`).join('')}
   <path d="M640,1100 Q690,1150 700,1166" stroke="#fff" stroke-opacity=".25" stroke-width="6" fill="none"/>`;
  // coat lapels over the edges of the opening
  const coat=a.coat||body,tr=a.trim||'#5af0c8';
  s+=`<path d="M380,1076 L470,1076 L540,1440 L400,1440Z" fill="${coat}"/><path d="M800,1076 L712,1076 L650,1440 L790,1440Z" fill="${shade(coat,1.25)}"/><path d="M470,1076 L540,1440 M712,1076 L650,1440" stroke="${tr}" stroke-width="6" opacity=".7"/>`}
 else if(a.chest==='wrap'){const sk=a.skin||'#d4a07c',tr=a.trim||'#c8a24a',bd=shade(body,.78);
  s+=`<path d="M470,1076 L712,1076 L600,${crop?1330:1300}Z" fill="${sk}"/><path d="M470,1076 L560,1076 L600,1300Z" fill="${shade(sk,.8)}" opacity=".7"/><path d="M560,1150 Q600,1175 650,1150" stroke="${shade(sk,.66)}" stroke-width="5" fill="none"/>
   <path d="M400,1076 L470,1076 L640,${crop?1700:1440} L560,${crop?1700:1440}Z" fill="${bd}"/><path d="M790,1076 L712,1076 L530,${crop?1700:1440} L620,${crop?1700:1440}Z" fill="${body}"/>
   <path d="M470,1076 L640,${crop?1700:1440} M712,1076 L530,${crop?1700:1440}" stroke="${tr}" stroke-width="8" opacity=".85"/>`}
 else if(plate)s+=`<path d="M420,1110 Q590,1190 760,1110 L790,1440 L390,1440Z" fill="${plate}"/><path d="M420,1110 Q590,1190 760,1110" stroke="${trim}" stroke-width="10" fill="none"/><path d="M450,1150 Q590,1220 730,1150" stroke="#fff" stroke-opacity=".3" stroke-width="6" fill="none"/><path d="M590,1190 L590,1440" stroke="#000" stroke-opacity=".2" stroke-width="6"/>`;
 else s+=`<path d="M470,1090 L590,1250 L710,1090" stroke="${trim}" stroke-width="8" fill="none"/>`;
 if(a.tattoo)s+=`<g stroke="${a.tattoo}" stroke-width="7" fill="none" opacity=".85"><path d="M480,1140 Q520,1220 480,1300 Q460,1360 500,1440"/><path d="M700,1140 Q660,1220 700,1300 Q720,1360 680,1440"/><path d="M590,1200 L590,1320 M540,1260 L640,1260"/></g>`;
 if(a.emblem){const e=typeof a.emblem==='string'?{shape:a.emblem}:a.emblem;s+=emblemSVG(e.shape,e.color||trim,590,1300,2.2)}
 // pauldrons
 const wing=a.pauldronStyle==='wing',one=a.pauldronSide==='one'||wing&&a.pauldronSide!=='both';
 const pd=(x,y,sc,col,dk)=>wing?`<g transform="translate(${x},${y})">${wingPauldron(dk?shade(col,.75):col,trim,sc)}</g>`:`<g transform="translate(${x},${y}) scale(${sc})"><path d="M-120,30 Q-110,-80 0,-90 Q110,-80 120,30 Q60,70 0,60 Q-60,70 -120,30Z" fill="${dk?shade(col,.7):col}"/><path d="M-110,20 Q0,-40 110,20" stroke="${trim}" stroke-width="9" fill="none"/><path d="M-90,-40 Q0,-80 90,-40" stroke="#fff" stroke-opacity=".25" stroke-width="7" fill="none"/>${a.spikes?`<polygon points="-70,-60 -50,-170 -20,-70" fill="${a.spikeCol||trim}"/><polygon points="-10,-84 10,-210 34,-84" fill="${a.spikeCol||trim}"/><polygon points="50,-64 84,-160 90,-40" fill="${a.spikeCol||trim}"/>`:''}</g>`;
 if((a.pauldron||plate||a.spikes)&&!one)s+=pd(300,1150,1.1,pau,1);
 if(a.collarSpikes){const cc=a.coat||body,tr=a.trim||'#5af0c8';s+=`<path d="M360,1110 L300,930 L380,1010 L360,880 L440,990 L450,1080Z" fill="${shade(cc,.85)}"/><path d="M820,1110 L880,930 L800,1010 L830,880 L740,990 L730,1080Z" fill="${shade(cc,1.15)}"/><path d="M300,930 L380,1010 L360,880 L440,990 M880,930 L800,1010 L830,880 L740,990" stroke="${tr}" stroke-width="4" fill="none" opacity=".6"/>`}
 if(a.fur)for(let i=0;i<11;i++)s+=`<ellipse cx="${400+i*38}" cy="${1080+Math.abs(i-5)*4}" rx="34" ry="26" fill="${i%2?shade(a.fur,.85):a.fur}"/>`;
 const view=cfg.view||'34';
 const T34=`translate(${cfg.headX||560},${cfg.headY||838}) scale(${cfg.headS||1.06})`;if(view==='34')s=`<g transform="${T34}">${head34Back(a,c,lt)}</g>`+s;
 let head=view==='34'?`<g transform="${T34}">${head34(Object.assign({},a,{_noBack:1}),c,lt)}</g>`:profileHead(hx,hy,hs,c,Object.assign({collar:a.collar||body},a));
 if(view!=='34')head+=`<g transform="translate(${hx},${hy}) scale(${hs})" fill="none" stroke-linecap="round"><path d="M-80,-210 C-20,-250 50,-240 90,-200" stroke="#fff" stroke-opacity=".22" stroke-width="6"/><path d="M-60,-230 C-90,-150 -96,-60 -80,40" stroke="#fff" stroke-opacity=".12" stroke-width="5"/>${a.female?`<path d="M98,6 Q106,10 114,6" stroke="#c06a62" stroke-width="6"/><path d="M82,-94 L94,-102 M78,-98 L86,-108" stroke="#1a120c" stroke-width="3.5"/>`:''}</g>`;
 const W=a.weapon,wo=Object.assign({},a,{weaponGlow:a.weaponGlow});
 // weapon placement: long weapons rise behind the head on the back side; small ones are held in front
 let weapon='';const waistCarry=(cfg.weaponPose||a.weaponPose)==='waist'&&W&&WEAPONS.includes(W);
 if(waistCarry)weapon=coverWaistBlade(cfg,a,lt);
 else if(W&&WEAPONS.includes(W)){
  const small=['pistol','dagger','claws','orb'].includes(W);
  const P=cfg.weapon||(small?{x:860,y:1170,rot:-4,s:2.1}:W==='staff'?{x:210,y:1230,rot:-6,s:1.55}:W==='bow'?{x:190,y:1080,rot:-8,s:1.5}:W==='glaive'?{x:230,y:1120,rot:-18,s:2.1}:{x:250,y:1330,rot:-14,s:1.62});
  // forearm from the bottom edge up to the grip, so the hand never floats
  const metal=a.cyberArm&&(small||a.cyberArm==='back'),armCol=metal?(a.metalCol||'#b8c2cc'):(a.sleeve||body);const bx=P.armX!=null?P.armX:(crop?P.x-60:small?1010:P.x+90),by=crop?1540:1460;
  const dx=P.x-bx,dy=P.y-by,L=Math.hypot(dx,dy),nx=-dy/L*38,ny=dx/L*38;
  const arm=`<polygon points="${bx+nx},${by+ny} ${P.x+nx*.8},${P.y+ny*.8} ${P.x-nx*.8},${P.y-ny*.8} ${bx-nx},${by-ny}" fill="${armCol}"/><polygon points="${bx+nx},${by+ny} ${P.x+nx*.8},${P.y+ny*.8} ${P.x+nx*.3},${P.y+ny*.3} ${bx+nx*.3},${by+ny*.3}" fill="#fff" opacity="${metal?.35:.1}"/>${metal?[.3,.55,.8].map(k=>`<line x1="${bx+dx*k+nx}" y1="${by+dy*k+ny}" x2="${bx+dx*k-nx}" y2="${by+dy*k-ny}" stroke="#4a525a" stroke-width="4"/>`).join(''):''}${a.bracer&&!metal?`<polygon points="${bx+dx*.45+nx*1.05},${by+dy*.45+ny*1.05} ${bx+dx*.85+nx*.9},${by+dy*.85+ny*.9} ${bx+dx*.85-nx*.9},${by+dy*.85-ny*.9} ${bx+dx*.45-nx*1.05},${by+dy*.45-ny*1.05}" fill="${a.bracer}"/>`:''}`;
  const hand=metal?shade(a.metalCol||'#b8c2cc',1.1):(a.glove||shade(a.skin||'#d4a07c',.92));
  weapon=`${arm}<g transform="translate(${P.x},${P.y}) rotate(${P.rot}) scale(${P.s})">${weaponSVG(W,wo,lt)}<ellipse cx="0" cy="0" rx="26" ry="30" fill="${hand}"/><path d="M-22,-10 L22,-10 M-22,4 L22,4" stroke="#000" stroke-opacity=".25" stroke-width="3"/></g>`;
  if(crop)weapon=`<polygon points="250,1110 340,1120 ${bx+40},${by} ${bx-40},${by}" fill="${a.sleeve||body}"/><polygon points="250,1110 290,1114 ${bx},${by} ${bx-40},${by}" fill="#000" opacity=".18"/>`+weapon;
  if(small)return s+head+weapon;
 }
 const nearArm=crop?`<polygon points="790,1110 900,1140 930,1650 840,1650" fill="${a.sleeve||body}"/><path d="M790,1110 L840,1650" stroke="#000" stroke-opacity=".35" stroke-width="8"/><polygon points="880,1140 900,1140 930,1650 900,1650" fill="#fff" opacity=".08"/>${a.bracer?`<polygon points="838,1500 932,1500 940,1640 846,1640" fill="${a.bracer}"/><path d="M838,1530 L934,1530 M840,1570 L936,1570 M842,1610 L938,1610" stroke="#000" stroke-opacity=".3" stroke-width="5"/>`:''}`:'';
 return s+(crop?coverWaist(a,lt,1):'')+nearArm+(waistCarry?'':weapon)+head+(a.pauldron||plate||a.spikes?pd(820,1150,1.25,pau,0):'')+(waistCarry?weapon:'');
}
function coverAura(col,lt,seed=4){const r=rng(seed);let s='';for(let i=0;i<14;i++){const x0=120+r()*840,y0=1440-r()*120,h=380+r()*620,w=(r()-.5)*260,ph=lt*1.2+i;
  s+=`<path d="M${x0},${y0} C${x0+w*.6+Math.sin(ph)*30},${y0-h*.35} ${x0-w*.4},${y0-h*.7} ${x0+w+Math.sin(ph*1.3)*40},${y0-h}" stroke="${col}" stroke-width="${10+r()*26}" stroke-linecap="round" fill="none" opacity="${(.08+r()*.16).toFixed(2)}"/>`}
 return `<g filter="url(#softBlur)">${s}</g>`}
function renderCover(cfg,look){cfg=cfg||{};const a=Object.assign({},look||{});const pal=palOf(cfg.palette||'cold_blue');const acc=cfg.accent||a.weaponGlow||a.eyeGlow||pal.accent;const lt=cfg.t||1.2;__T=lt;
 const left=(cfg.facing||'left')==='left';
 const lines=cfg.lines||[];
 const svg=`<svg width="1080" height="1440" viewBox="0 0 1080 1440" xmlns="http://www.w3.org/2000/svg" style="position:absolute;inset:0">${XD}${XD2}
  ${coverBackdrop(cfg,pal,acc,lt)}
  ${cfg.aura?coverAura(cfg.aura,lt):''}
  ${cfg.wind?`<g ${left?'transform="translate(1080,0) scale(-1,1)"':''}>${coverWind(cfg,cfg.wind,lt,false)}</g>`:''}
  ${cfg.tendrils?`<g ${left?'transform="translate(1080,0) scale(-1,1)"':''}>${coverTendrils(cfg.tendrils,acc,lt,false)}</g>`:''}
  <g ${left?'transform="translate(1080,0) scale(-1,1)"':''} filter="url(#cvShadow)">${cfg.crop==='waist'?`<g transform="translate(${540*(1-(cfg.cropS||.76))},${cfg.cropY||123}) scale(${cfg.cropS||.76})">${coverBust(cfg,a,pal,acc,lt)}</g>`:coverBust(cfg,a,pal,acc,lt)}</g>
  ${cfg.tendrils?`<g ${left?'transform="translate(1080,0) scale(-1,1)"':''}>${coverTendrils(cfg.tendrils,acc,lt,true)}</g>`:''}
  ${cfg.wind?`<g ${left?'transform="translate(1080,0) scale(-1,1)"':''}>${coverWind(cfg,cfg.wind,lt,true)}</g>`:''}
  ${coverMotes(lt,21,40,acc)}
  <rect width="1080" height="1440" fill="url(#cvFade)"/>
  <rect width="1080" height="1440" filter="url(#cvGrain)" opacity=".35" style="mix-blend-mode:overlay"/></svg>`;
 const tag=cfg.tag?`<div style="display:inline-block;background:#c8202a;color:#fff;font:700 30px 'Noto Sans CJK SC','Noto Sans SC',sans-serif;padding:4px 16px;border-radius:4px;letter-spacing:2px">${cfg.tag}</div>`:'';
 const title=`<div style="margin-top:10px;font:900 ${cfg.titleSize||(String(cfg.title||'').length>5?104:124)}px 'Noto Serif CJK SC','Noto Serif SC','Songti SC',serif;color:#f4ead2;letter-spacing:6px;text-shadow:0 6px 0 #1a0e08,0 0 30px rgba(0,0,0,.8)">${cfg.title||''}</div>`;
 const ln=lines.map((l,i)=>`<div style="font:800 ${cfg.lineSize||38}px 'Noto Sans CJK SC','Noto Sans SC',sans-serif;color:${i===lines.length-1&&lines.length>1?'#f6c84a':'#ffffff'};margin-top:${i?6:14}px;text-shadow:0 3px 6px #000,0 0 2px #000">${l}</div>`).join('');
 return `<div style="position:relative;width:1080px;height:1440px;overflow:hidden;background:#000">${svg}<div style="position:absolute;left:0;right:0;top:${cfg.textTop||70}px;text-align:center">${tag}${title}${ln}</div></div>`}
function coverMotes(lt,seed,n,col){const r=rng(seed);let s='';for(let i=0;i<n;i++){const x=r()*1080,y=(r()*1440-lt*20*(.5+r()))%1440;s+=`<circle cx="${x.toFixed(0)}" cy="${(y<0?y+1440:y).toFixed(0)}" r="${(r()*3+1).toFixed(1)}" fill="${col}" opacity="${(r()*.6+.2).toFixed(2)}"/>`}return s}

// waist (cfg.crop:'waist'): lower torso, sash with knot + streaming tails (sash), hanging tasset plates (tassets). layer 0 = behind, 1 = front
function coverWaist(a,lt,layer){const body=a.body||'#2a2a34',sash=a.sash,tas=a.tassets,tr=a.trim||'#c8a24a';let s='';
 if(!layer){s+=`<path d="M150,1420 C200,1520 270,1580 300,1640 L880,1640 C910,1580 960,1500 1010,1420Z" fill="${shade(body,.85)}"/>`;
  if(sash)s+=ribbon([620,1610,420,1640,250,1560,40,1500+Math.sin(lt)*20],34,shade(sash,.75),lt,0)+ribbon([640,1620,460,1680,300,1680,80,1660],28,shade(sash,.65),lt,1.7);
  return s}
 if(tas)for(let i=0;i<6;i++){const x=300+i*96,sw=Math.sin(lt*2+i)*4;s+=`<path d="M${x},1650 L${x+110},1650 L${x+104+sw},1800 L${x+6+sw},1800Z" fill="${i%2?tas:shade(tas,.82)}"/><path d="M${x},1650 L${x+110},1650 L${x+108},1666 L${x+2},1666Z" fill="${tr}"/><path d="M${x+14},1700 L${x+96},1700 M${x+16},1748 L${x+98},1748" stroke="#000" stroke-opacity=".25" stroke-width="5"/>`}
 if(sash){s+=`<path d="M280,1580 Q590,1620 900,1580 L906,1660 Q590,1700 274,1660Z" fill="${sash}"/><path d="M280,1600 Q590,1640 900,1600" stroke="#fff" stroke-opacity=".2" stroke-width="5" fill="none"/><path d="M284,1640 Q590,1680 902,1640" stroke="#000" stroke-opacity=".2" stroke-width="5" fill="none"/>`;
  s+=`<path d="M600,1590 L660,1600 L670,1660 L610,1664Z" fill="${shade(sash,1.15)}"/>`+ribbon([650,1650,700,1760,620,1840,560,1960],24,sash,lt,.8)}
 return s}
// whirlwind around the figure (cfg.wind = colour): funnel on the open side, rings round the body, streaks + leaves
function coverWind(cfg,col,lt,front){let s='';const lf=cfg.leaves||'#d8a040';
 if(!front)s+=tornado(cfg.tornadoX||880,1440,820,380,col,lt)+whirlRings(560,1420,470,2,col,lt,false)+windStreaks(lt,5,10,col,1080,1440);
 else s+=whirlRings(560,1420,470,2,col,lt,true)+windLeaves(lt,9,14,lf,0,1080,700,1440);
 return s}

// weaponPose:'waist' – blade sheathed at the hip, hand resting on the hilt (iaido stance) instead of raised.
// Scabbard runs back and down through the sash; hilt points forward-up; wind curls round the sheath when weaponWind is set.
function coverWaistBlade(cfg,a,lt){const P=Object.assign(cfg.crop==='waist'?{x:500,y:1570,rot:-116,s:1.6}:{x:540,y:1380,rot:-112,s:1.5},cfg.weapon||{});const sc=a.scabbard||'#2a1c1c',H=a.weaponHilt||'#7a2a22',gold=a.trim||'#c8a24a',body=a.body||'#2a2a34';
 const sheath=`<path d="M-15,-36 Q-12,-300 20,-560 L44,-556 Q16,-300 15,-36Z" fill="${sc}"/><path d="M-6,-40 Q-4,-300 28,-556" stroke="#fff" stroke-opacity=".18" stroke-width="5" fill="none"/>${[-120,-330].map(y=>`<rect x="-17" y="${y}" width="36" height="14" rx="3" fill="${gold}"/>`).join('')}<path d="M20,-560 L44,-556 L42,-532 L18,-536Z" fill="${gold}"/>`;
 const hilt=`<ellipse cy="-36" rx="30" ry="10" fill="${gold}"/><rect x="-10" y="-30" width="20" height="130" rx="4" fill="#1a1414"/>${[0,1,2,3,4].map(i=>`<path d="M-10,${-18+i*22} L10,${-6+i*22} M10,${-18+i*22} L-10,${-6+i*22}" stroke="${H}" stroke-width="4"/>`).join('')}<rect x="-12" y="96" width="24" height="12" rx="3" fill="${gold}"/>`;
 const wind=a.weaponWind?`<g opacity=".6">${bladeWind(a.weaponWind,lt,520)}</g>`:'';
 const g=`<g transform="translate(${P.x},${P.y}) rotate(${P.rot}) scale(${P.s})">${wind}${sheath}${hilt}</g>`;
 // hand wraps the hilt just above the guard (local (0,40)); arm: shoulder → elbow out at the side → hand
 const rad=P.rot*Math.PI/180,hl=40*P.s,hand=[P.x-Math.sin(rad)*hl,P.y+Math.cos(rad)*hl];
 const sh=cfg.shoulder||[300,1140],el=cfg.elbow||[210,1460],arm=a.sleeve||body,sk=a.glove||shade(a.skin||'#d4a07c',.92);
 const seg=(p,q,w,col)=>{const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy),nx=-dy/L*w,ny=dx/L*w;return `<polygon points="${p[0]+nx},${p[1]+ny} ${q[0]+nx*.85},${q[1]+ny*.85} ${q[0]-nx*.85},${q[1]-ny*.85} ${p[0]-nx},${p[1]-ny}" fill="${col}" stroke="#000" stroke-opacity=".35" stroke-width="5" stroke-linejoin="round"/>`};
 let armS=seg(sh,el,46,arm)+seg(el,hand,40,arm)+`<circle cx="${el[0]}" cy="${el[1]}" r="44" fill="${arm}"/>`;
 if(a.bracer){const k1=[el[0]+(hand[0]-el[0])*.3,el[1]+(hand[1]-el[1])*.3],k2=[el[0]+(hand[0]-el[0])*.85,el[1]+(hand[1]-el[1])*.85];armS+=seg(k1,k2,44,a.bracer)}
 return g+armS+`<ellipse cx="${hand[0]}" cy="${hand[1]}" rx="40" ry="34" fill="${sk}" stroke="#000" stroke-opacity=".3" stroke-width="4"/><path d="M${hand[0]-24},${hand[1]-8} L${hand[0]+24},${hand[1]-14} M${hand[0]-24},${hand[1]+6} L${hand[0]+24},${hand[1]}" stroke="#000" stroke-opacity=".25" stroke-width="4"/>`}
