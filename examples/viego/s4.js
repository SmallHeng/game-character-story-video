// 35 awakened after 1000 years
RAW.push({tag:[TG,'— 暗影岛 · 千年之后'],cap:[[['一千年后，']],[['有人'],['唤醒了他',1],['。']]],
draw(lt){
 const op=eo(prog(lt,1,3));
 return `${XD}<rect width="1920" height="1080" fill="url(#skyPur)"/>
  ${mist(lt,35,10,700,300,'mK',.7,20)}
  ${king({x:1140,y:lerp(1300,770,eo(prog(lt,1.6,3.6))),s:.95,crown:true,body:'#121a16',bodyD:'#0a100c',cape:'#1a1a14',capeD:'#0e100c',skin:'#4a5a50',hair:'#06100c',rim:'#7af0c4',pose:{rs:lerp(0,-60,eo(prog(lt,2.6,3.8))),re:-20,ls:lerp(0,-50,eo(prog(lt,2.6,3.8))),le:-20,head:lerp(20,-8,eo(prog(lt,2.4,3.6)))},eyesClosed:lt<3})}
  <rect x="760" y="760" width="760" height="220" fill="#1a1222"/><rect x="760" y="760" width="760" height="20" fill="#2a1e36"/>
  <g transform="translate(${1140+op*260},${740-op*30}) rotate(${op*14})"><rect x="-380" y="-30" width="760" height="40" fill="#2e2240"/><rect x="-380" y="-30" width="760" height="10" fill="#4a3a5a"/></g>
  <rect x="790" y="730" width="700" height="40" fill="#bff8de" opacity="${op*.8}"/>
  <polygon points="790,730 1490,730 1700,0 600,0" fill="#9ff8dc" opacity="${op*.18}"/>
  <circle cx="1140" cy="730" r="${200+op*200}" fill="url(#gGlow)" opacity="${op*.7}"/>
  ${hood({x:560,y:1000,s:.85,flip:false,nod:true,lampCol:'#ffe0a0'})}
  ${floorLine(980,'#0e0816','#2a1a3a')}
  ${embers(lt,35,50,'#bff8de',.7,700,900)}`;
}});
// 36 soul fragments
RAW.push({tag:[TG,'— 符文之地 · 各地'],cap:[[['他重返大陆，']],[['收集'],['王后的魂魄碎片',1],['。']]],
draw(lt){
 let frags='';const r=rng(36);for(let i=0;i<7;i++){const a=i/7*6.28+lt*.4,R=260+Math.sin(lt+i)*30,x=1240+Math.cos(a)*R,y=620+Math.sin(a)*R*.6;const s=.7+r()*.6;
   frags+=`<g transform="translate(${x},${y}) rotate(${lt*40+i*50}) scale(${s})"><circle r="50" fill="url(#pGlow)"/><polygon points="0,-34 22,-6 10,30 -18,22 -24,-10" fill="#f0e0ff" opacity=".9"/><polygon points="0,-34 22,-6 0,0" fill="#fff"/></g>`}
 return `${XD}<rect width="1920" height="1080" fill="url(#skyPur)"/>
  ${islands(1000,'#160c20',36)}
  <g transform="translate(1240,620) rotate(${Math.sin(lt)*6})"><ellipse rx="90" ry="120" fill="#c8a04a"/><ellipse rx="72" ry="100" fill="#d8e0ff"/><ellipse cx="-20" cy="-30" rx="20" ry="40" fill="#fff" opacity=".6"/><rect x="-16" y="118" width="32" height="140" rx="10" fill="#c8a04a"/>
   <path d="M-60,-40 L10,0 L-30,60 M10,0 L60,-20" stroke="#5a3a7a" stroke-width="5" fill="none"/></g>
  <circle cx="1240" cy="620" r="360" fill="url(#pGlow)" opacity=".3"/>
  ${frags}
  ${king({x:1800,y:1200,s:1.3,flip:true,crown:true,body:'#121a16',bodyD:'#0a100c',cape:'#1a1a14',capeD:'#0e100c',skin:'#4a5a50',hair:'#06100c',rim:'#7af0c4',pose:{rs:lerp(-40,-95,eo(prog(lt,.6,2.4))),re:-10+Math.sin(lt*2)*4,ls:-20,le:-30,head:-6,lean:8}})}
  ${motes(lt,36,40,400,200,1500,800,'#f0d8ff',.5)}`;
}});
// 37 mist turns living to puppets
RAW.push({tag:[TG,'— 符文之地 · 某座城市'],cap:[[['黑雾所过之处，']],[['生灵尽成傀儡',1],['。']]],
draw(lt){
 const r=rng(37);let city='';for(let i=0;i<22;i++){const w=60+r()*80,h=160+r()*300,x=i*90-20;city+=`<rect x="${x}" y="${820-h}" width="${w}" height="${h}" fill="#1a1226"/><polygon points="${x-6},${820-h} ${x+w/2},${820-h-50} ${x+w+6},${820-h}" fill="#1a1226"/>`;for(let k=0;k<4;k++)if(r()>.5)city+=`<rect x="${x+10+r()*(w-24)}" y="${820-h+30+r()*(h-60)}" width="10" height="16" fill="#f2c27a" opacity="${clamp(1-(lt*.3)-(x/1920)*.4+.3)}"/>`}
 const front=lt*260-200;
 let ppl='';for(let i=0;i<7;i++){const x=900+i*140,turned=x<front+600;const jerk=turned?Math.sin(lt*6+i)*8:0;
   ppl+=peasant({x:x+(turned?lt*12:-lt*30),y:1040,s:.5,flip:!turned,walk:turned?.6:1.6,walkAmp:turned?.6:1.2,seed:i,body:turned?'#2a4a40':'#4a3a50',sleeve:turned?'#1a3a30':'#3a2a40',skin:turned?'#7af0c4':'#c99a78',hair:'#1a1020',rim:turned?'#9ff8dc':null,eyesClosed:turned,head:jerk})}
  ppl+=king({x:lerp(500,760,prog(lt,0,4.2)),y:1100,s:.95,crown:true,body:'#121a16',bodyD:'#0a100c',cape:'#1a1a14',capeD:'#0e100c',skin:'#4a5a50',hair:'#06100c',rim:'#7af0c4',walk:.6,wind:2});
 return `${XD}<rect width="1920" height="1080" fill="url(#skyPur)"/>
  ${city}
  <rect y="820" width="1920" height="260" fill="#120a1a"/>
  ${ppl}
  ${mist(lt,37,14,500,500,'mK',.9,50,400,180).replace(/cx="(-?\d+)"/g,(m,a)=>`cx="${Math.min(+a,front+300)}"`)}
  ${mist(lt,38,8,700,300,'mG',.4,50)}`;
}});
// 38 last fragment inside a huntress
RAW.push({tag:[TG,'— 符文之地 · 光明哨兵'],cap:[[['最后一片碎片，']],[['藏在'],['一位女猎手体内',1],['。']]],
draw(lt){
 const pulse=.6+.4*Math.sin(lt*3);
 return `${XD}<rect width="1920" height="1080" fill="#100a18"/>
  <circle cx="1240" cy="540" r="700" fill="url(#pGlow)" opacity=".18"/>
  ${huntress({x:1240,y:1060,s:1.12,rim:'#c8a0ff',wind:1.8,pose:{head:16,rs:-60+Math.sin(lt)*5,re:-60,ls:-50,le:-60,lean:4}})}
  <g transform="translate(1240,1000)" opacity="0">
   <path d="M-120,0 L-70,-360 L70,-360 L120,0Z" fill="#3a2a4c"/><polygon points="-90,-560 90,-560 80,-340 -80,-340" fill="#3a2a4c"/>
   <path d="M-60,-640 Q-70,-740 0,-746 Q70,-740 64,-640 L56,-560 L-56,-560Z" fill="#3a2a4c"/><path d="M-60,-650 Q-120,-560 -100,-420" stroke="#3a2a4c" stroke-width="40" fill="none"/>
   <path d="M90,-540 L180,-380 L160,-360 L80,-500Z" fill="#3a2a4c"/><path d="M-90,-540 L-170,-380 L-150,-360 L-80,-500Z" fill="#3a2a4c"/>
   </g><g transform="translate(1250,1060) scale(1.12)"><circle cx="0" cy="-360" r="${120*pulse+40}" fill="url(#pGlow)"/>
   <polygon points="0,-390 18,-362 8,-330 -14,-336 -18,-366" fill="#fff" opacity="${pulse}"/>
  </g>
  ${motes(lt,38,40,800,200,900,800,'#f0d8ff',.5)}`;
}});
// 39 she walks to him; queen revived
RAW.push({tag:[TG,'— 暗影岛 · 王座废墟'],cap:[[['她自愿走向他，']],[['王后'],['终于复生',1],['。']]],
draw(lt){
 const b=eo(prog(lt,1.4,3));const walk=eo(prog(lt,0,1.6));
 let rays='';for(let i=0;i<16;i++){const a=i/16*6.28+lt*.15;rays+=`<polygon points="1200,600 ${1200+Math.cos(a-.04)*1800},${600+Math.sin(a-.04)*1800} ${1200+Math.cos(a+.04)*1800},${600+Math.sin(a+.04)*1800}" fill="#fff4e0" opacity="${b*.18}"/>`}
 return `${XD}<rect width="1920" height="1080" fill="url(#skyPur)"/>
  ${rays}
  <circle cx="1200" cy="600" r="${80+b*500}" fill="url(#wGlow)" opacity="${b*.9}"/>
  ${lady({x:1200,y:880-b*90,s:.85,dress:'#fff8f0',dressD:'#e8dcd0',skin:'#f4e8e0',hair:'#d8c8c0',rim:'#fff',arm:-30})}
  ${huntress({x:lerp(640,960,walk),y:1000,s:.85,walk:walk<1?.8:0,rim:'#c8a0ff',pose:walk<1?undefined:{...poseKneel(eo(prog(lt,1.6,2.6))),head:24,lean:18*eo(prog(lt,1.6,2.6)),rs:-20,ls:-10}})}
  ${king({x:1600,y:1120,s:1.25,flip:true,body:'#121a16',bodyD:'#0a100c',cape:'#1a1a14',capeD:'#0e100c',skin:'#4a5a50',hair:'#06100c',rim:'#7af0c4',pose:{rs:lerp(-30,-95,b),re:-10,ls:lerp(-20,-85,b),le:-10,lean:lerp(0,10,b),head:-10}})}
  ${floorLine(990,'#0e0816','#2a1a3a')}
  ${petals(lt,39,40,'#fff',.6)}`;
}});
// 40 Isolde asks to be killed again
RAW.push({tag:[TG,'— 暗影岛 · 王座废墟'],cap:[[['可伊苏尔德醒来，']],[['求人'],['再杀她一次',1],['。']]],
draw(lt){
 const tear=eo(prog(lt,1.4,3.4));
 return `${XD}<rect width="1920" height="1080" fill="#1a1226"/>
  <circle cx="1220" cy="520" r="520" fill="url(#wGlow)" opacity=".3"/>
  <g transform="translate(1220,560)">
   <path d="M-300,-80 Q-320,-380 0,-400 Q320,-380 300,-80 L280,520 L-280,520Z" fill="#d8c8c0"/>
   <path d="M-190,-110 Q-200,-330 0,-340 Q200,-330 190,-110 Q190,60 120,140 Q60,190 0,190 Q-60,190 -120,140 Q-190,60 -190,-110Z" fill="#f4e8e0"/>
   <path d="M-190,-110 Q-180,60 -120,140 Q-60,190 0,190 L-20,-100Z" fill="#e0d0c8"/>
   <path d="M-200,-160 Q-170,-340 0,-344 Q160,-340 200,-200 Q100,-260 -20,-220 Q-120,-190 -200,-160Z" fill="#d8c8c0"/>
   <path d="M-120,-60 Q-80,-40 -40,-60" stroke="#6a5a6a" stroke-width="7" fill="none"/>
   <path d="M40,-60 Q80,-40 120,-60" stroke="#6a5a6a" stroke-width="7" fill="none"/>
   <path d="M-30,90 Q0,80 30,90" stroke="#b08a8a" stroke-width="6" fill="none"/>
   <path d="M86,-44 q4,${80*tear} 0,${140*tear}" stroke="#d8f0ff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".9"/>
   <circle cx="86" cy="${-44+140*tear}" r="${8*tear}" fill="#e8f8ff"/>
  </g>
  ${motes(lt,40,40,700,100,1100,900,'#fff',.45)}`;
}});
// 41 never wanted to come back
RAW.push({tag:[TG,'— 暗影岛 · 王座废墟'],cap:[[['她不想回来，']],[['从来都不想',1],['。']]],
draw(lt){
 const d=eo(prog(lt,.4,4.4));
 const r=rng(41);let pts='';for(let i=0;i<160;i++){const x0=1100+(r()-.5)*240,y0=480+r()*500,a=r()*6.28,sp=200+r()*600;
   pts+=`<circle cx="${x0+Math.cos(a)*sp*d+d*200}" cy="${y0+Math.sin(a)*sp*d-d*260}" r="${3+r()*6}" fill="#fff4e0" opacity="${(1-d*.85)*(.5+r()*.5)}"/>`}
 return `${XD}<rect width="1920" height="1080" fill="url(#skyPur)"/>
  <circle cx="1100" cy="640" r="${400}" fill="url(#wGlow)" opacity="${.5*(1-d)}"/>
  <g opacity="${1-d}">${lady({x:1100,y:980,s:.95,dress:'#fff8f0',dressD:'#e8dcd0',skin:'#f4e8e0',hair:'#d8c8c0',rim:'#fff',flip:true,arm:-20})}</g>
  ${pts}
  ${king({x:lerp(300,520,eo(prog(lt,0,3))),y:1040,s:1.0,crown:true,body:'#121a16',bodyD:'#0a100c',cape:'#1a1a14',capeD:'#0e100c',skin:'#4a5a50',hair:'#06100c',rim:'#7af0c4',walk:lt<3?.5:0,pose:lt<3?undefined:{rs:-95,re:-5,ls:-40,le:-30,lean:10,head:-8}})}
  ${floorLine(980,'#0e0816','#2a1a3a')}`;
}});
// 42 sealed with white threads
RAW.push({tag:[TG,'— 暗影岛 · 王座废墟'],cap:[[['魂魄散去，']],[['国王'],['被封印',1],['。']]],
draw(lt){
 const w=eo(prog(lt,.5,3.6));
 let th='';for(let i=0;i<12;i++){const y=520+i*40,len=w;th+=`<path d="M${1100-260},${y} Q1100,${y-60+i*8} ${1100+260},${y+20}" stroke="#f8f4ec" stroke-width="5" fill="none" stroke-dasharray="700" stroke-dashoffset="${700*(1-clamp(len*1.6-i*.06))}" opacity=".9"/>`}
 return `${XD}<rect width="1920" height="1080" fill="#100c16"/>
  ${mist(lt,42,14,300,700,'mW',.35*w+.05,40,400,160)}
  ${king({x:1100,y:1200,s:1.45,flip:true,body:'#121a16',bodyD:'#0a100c',cape:'#1a1a14',capeD:'#0e100c',skin:'#4a5a50',hair:'#06100c',rim:'#7af0c4',pose:{rs:-80+Math.sin(lt*9)*40*(1-w),re:-40+Math.sin(lt*7)*30*(1-w),ls:-100+Math.sin(lt*8+1)*40*(1-w),le:-30,lean:Math.sin(lt*6)*10*(1-w),head:-10+Math.sin(lt*5)*14*(1-w),rt:-10,rk:10,lt:10,lk:10}})}
  ${th}
  <circle cx="1100" cy="720" r="${300+w*200}" fill="url(#wGlow)" opacity="${w*.5}"/>
  ${floorLine(980,'#0a0810','#2a223a')}
  ${motes(lt,42,40,500,200,1200,800,'#fff',.5)}`;
}});
// 43 ending: crown in mist
RAW.push({tag:[TG,'— 暗影岛'],cap:[[['他说这是爱，']],[['可他'],['从没问过她',1],['。']]],
draw(lt){
 return `${XD}<rect width="1920" height="1080" fill="url(#skyTeal)"/>
  <rect width="1920" height="1080" fill="#000" opacity=".3"/>
  ${floorLine(860,'#06100c','#0f2a24')}
  <g transform="translate(1180,850) rotate(-14)"><polygon points="-110,0 110,0 118,-76 76,-42 50,-110 16,-50 0,-124 -16,-50 -50,-110 -76,-42 -118,-76" fill="#8a7430"/><rect x="-110" y="-10" width="220" height="22" fill="#5a4a1e"/><circle cx="0" cy="-18" r="12" fill="#2a6a50"/></g>
  <ellipse cx="1180" cy="870" rx="200" ry="20" fill="#000" opacity=".4"/>
  ${sword(1500,820,72,.8)}
  ${mist(lt,43,12,760,300,'mK',.5,25,420,120)}
  ${mist(lt,44,8,700,300,'mG',.3,20)}
  ${rain(lt,43,200,.22,38,'#bfe8da')}
  ${embers(lt,43,30,'#9ff8dc',.5)}`;
}});
