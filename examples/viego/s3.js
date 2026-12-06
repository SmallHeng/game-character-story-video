// 25 Blessed Isles refuse
RAW.push({tag:[TG,'— 福光岛 · 赫利亚城门'],cap:[[['福光岛的守护者']],[['拒绝了他',1],['。']]],
draw(lt){
 let towers='';[[1150,420],[1300,520],[1460,460],[1620,380]].forEach(([x,h])=>towers+=`<rect x="${x-30}" y="${700-h}" width="60" height="${h}" fill="#f4f0e4"/><rect x="${x-30}" y="${700-h}" width="20" height="${h}" fill="#d8d4c4"/><ellipse cx="${x}" cy="${700-h}" rx="40" ry="14" fill="#e0dccc"/><circle cx="${x}" cy="${700-h-30}" r="18" fill="#bff0d8"/>`);
 let guards='';[1140,1290,1440,1590].forEach((x,i)=>guards+=hood({x,y:960,s:.72,lamp:false,col:'#7a9aa8',colD:'#5a7a88',flip:true,armA:lerp(-20,-150,eo(prog(lt,.6+i*.15,1.4+i*.15))),nod:false}));
 return `${XD}<rect width="1920" height="1080" fill="url(#skyDay)"/>
  <circle cx="1500" cy="200" r="100" fill="#fffbe8" opacity=".8"/>
  ${towers}
  <path d="M-40,760 Q500,680 1000,720 Q1500,760 1980,690 L1980,1080 L-40,1080Z" fill="#7aa86a"/>
  ${floorLine(960,'#c8c0a8','#e8e0c8')}
  ${guards}
  ${(()=>{const adv=eo(prog(lt,0,3.5))*220;let a='';[0,1,2].forEach(i=>a+=peasant({x:-40+i*110+adv,y:1000+i*10,s:.5,walk:lt<3.5?1:0,body:'#4a4a52',sleeve:'#3a3a42',helm:'#7a828a',plume:'#5a1a1e',spear:true,seed:i}));
    a+=king({x:330+adv,y:1030,s:.58,walk:lt<3.5?1:0,body:'#121a16',bodyD:'#0a100c',cape:'#1a1a14',capeD:'#0e100c',skin:'#4a5a50',hair:'#06100c',rim:'#7af0c4',rim:null,skin:'#c99a78',body:'#2a2420',cape:'#5a1a1e',capeD:'#3a0e12'});
    a+=rider({x:120+adv,y:1060,s:.42,gait:lt<3.5?1:0,plume:'#c8a040'});return a})()}
  ${petals(lt,25,30,'#ffffff',.7)}`;
}});
// 26 massacre
RAW.push({tag:[TG,'— 福光岛 · 赫利亚城'],cap:[[['那就'],['杀光',1],['，']],[['杀到没人拒绝为止。']]],
draw(lt){
 let towers='';[[1150,420],[1300,520],[1460,460],[1620,380]].forEach(([x,h],i)=>{const f=1+Math.sin(lt*8+i)*.15;towers+=`<rect x="${x-30}" y="${700-h}" width="60" height="${h}" fill="#3a1a14"/><circle cx="${x}" cy="${700-h}" r="${90*f}" fill="url(#rGlow)"/><path d="M${x-26},${700-h+20} Q${x-14},${700-h-60*f} ${x},${700-h-100*f} Q${x+14},${700-h-60*f} ${x+26},${700-h+20}Z" fill="#ffa050"/>`});
 let spears='';for(let i=0;i<22;i++){const x=40+i*86,bob=Math.sin(lt*3+i)*8,march=lt*30;spears+=`<g transform="translate(${(x+march)%2000-40},${1000+bob})"><line x1="0" y1="0" x2="${30}" y2="-420" stroke="#120606" stroke-width="7"/><polygon points="26,-420 40,-480 40,-420" fill="#c8c0b8"/></g>`}
 return `${XD}<rect width="1920" height="1080" fill="url(#skyRed)"/>
  ${towers}
  <path d="M-40,760 Q500,680 1000,720 Q1500,760 1980,690 L1980,1080 L-40,1080Z" fill="#2a0c08"/>
  ${mist(lt,26,10,500,300,'mK',.7,40)}
  ${spears}
  ${[0,1,2,3,4].map(i=>peasant({x:((i*300+lt*260)%2300)+100,y:990,s:.4,walk:2.2,walkAmp:1.3,body:'#e8e0d0',sleeve:'#d8d0c0',legs:'#b8b0a0',seed:i,pose:null})).join('')}
  ${rider({x:lerp(-500,2400,prog(lt,.6,4.4)),y:1060,s:.62,gait:2,plume:'#c8a040'})}
  <rect y="980" width="1920" height="100" fill="#0e0404"/>
  ${embers(lt,26,80,'#ffb060',.85)}`;
}});
// 27 Kalista falls under spears
RAW.push({tag:[TG,'— 福光岛 · 赫利亚城'],cap:[[['连卡莉斯塔，']],[['也'],['倒在长矛下',1],['。']]],
draw(lt){
 const fall=eo(prog(lt,.8,2.4));
 let sp='';[[-30,900],[-18,1000],[-8,1120],[12,1260],[24,1380]].forEach(([a,x],i)=>{const k=eo(prog(lt,.3+i*.12,.9+i*.12));sp+=`<g transform="translate(${x},1080) rotate(${a})"><line x1="0" y1="0" x2="0" y2="${-700*k}" stroke="#0a0202" stroke-width="10"/><polygon points="-10,${-700*k} 0,${-770*k} 10,${-700*k}" fill="#d8d0c8"/></g>`});
 return `${XD}<rect width="1920" height="1080" fill="#5a1410"/>
  <circle cx="1140" cy="440" r="320" fill="#ff9a60" opacity=".55"/><circle cx="1140" cy="440" r="600" fill="url(#rGlow)" opacity=".6"/>
  <g transform="translate(1140,980) rotate(${-fall*80})">
   ${general({x:0,y:0,s:1,body:'#1a0606',plate:'#2a0c08',sleeve:'#1a0606',bracer:'#2a0c08',pauldron:'#2a0c08',legs:'#120404',greave:'#2a0c08',skin:'#2a0e0a',hair:'#0a0202',cape:'#3a0808',capeD:'#2a0404',rim:'#ff9a60',spearRot:lerp(-8,60,fall),wind:2,pose:{rs:lerp(-20,-60,fall),re:-20,ls:lerp(-10,-80,fall),le:-20,head:lerp(-6,-30,fall),lean:lerp(0,-10,fall)}})}
   <g opacity="0"><path d="M-40,0 L-30,-240 L30,-240 L40,0Z" fill="#120404"/><polygon points="-50,-420 50,-420 40,-230 -40,-230" fill="#120404"/><ellipse cx="0" cy="-470" rx="34" ry="40" fill="#120404"/><path d="M-30,-490 Q-60,-440 -50,-380" stroke="#120404" stroke-width="16" fill="none"/>
   <line x1="40" y1="-400" x2="${160}" y2="-${520-fall*200}" stroke="#120404" stroke-width="14" stroke-linecap="round"/></g></g>
  ${sp}
  ${rider({x:1700,y:990,s:.55,flip:true,gait:0,body:'#120404',plume:'#c8a040'})}
  <rect y="980" width="1920" height="100" fill="#0e0404"/>
  ${embers(lt,27,50,'#ffc080',.8)}
  ${flash(lt,1.0,'#ffd8c8',6)}`;
}});
// 28 custodian leads to spring
RAW.push({tag:[TG,'— 福光岛 · 地下圣所'],cap:[[['一个看守']],[['为他'],['指出了泉水',1],['。']]],
draw(lt){
 let steps='';for(let i=0;i<12;i++)steps+=`<polygon points="${300+i*80},${560+i*40} ${1900},${560+i*40} ${1900},${600+i*40} ${300+i*80},${600+i*40}" fill="${i%2?'#0e201a':'#12281f'}"/>`;
 const walk=lt*18;
 return `${XD}<rect width="1920" height="1080" fill="#06100c"/>
  <path d="M800,0 Q1200,-60 1700,0 L1700,600 L800,600Z" fill="#0a1a14"/>
  <circle cx="1560" cy="980" r="420" fill="url(#gGlow)" opacity=".45"/>
  ${steps}
  ${hood({x:1080+walk,y:900,s:.8,flip:false,walk:.8,lampCol:'#ffe0a0'})}
  ${king({x:780+walk,y:990,s:1.05,crown:true,body:'#121a16',bodyD:'#0a100c',cape:'#1a1a14',capeD:'#0e100c',skin:'#4a5a50',hair:'#06100c',rim:'#7af0c4',walk:.7,walkAmp:.7,pose:{rs:-75,re:-45,ls:-65,le:-50,head:8}})}
  <g transform="translate(${780+walk+90},${990-300*1.05})"><path d="M-60,0 Q40,24 170,8 L176,40 Q40,62 -60,40Z" fill="#9a9488" opacity=".95"/><ellipse cx="-70" cy="10" rx="26" ry="22" fill="#8a847a"/><path d="M-90,6 Q-110,40 -100,90" stroke="#2a1a12" stroke-width="12" fill="none"/></g>
  ${nameCard(lt,1360,180,'看守','THE KEEPER','福光岛圣所',1.0)}
  ${embers(lt,28,40,'#9ff8dc',.6,900,1000)}`;
}});
// 29 lowered into pool
RAW.push({tag:[TG,'— 福光岛 · 生命之泉'],cap:[[['他把王后']],[['沉入生命之泉',1],['。']]],
draw(lt){
 const sink=eo(prog(lt,.6,3));
 let rip='';for(let i=0;i<4;i++){const tt=((lt-.8)*.5+i*.25)%1;if(lt<.8)continue;rip+=`<ellipse cx="1060" cy="760" rx="${80+tt*520}" ry="${20+tt*110}" fill="none" stroke="#e8fff6" stroke-width="3" opacity="${.7*(1-tt)}"/>`}
 return `${XD}<rect width="1920" height="1080" fill="url(#skyTeal)"/>
  <circle cx="1060" cy="640" r="700" fill="url(#gGlow)" opacity=".3"/>
  <ellipse cx="1060" cy="780" rx="720" ry="170" fill="#0a1a14"/>
  <ellipse cx="1060" cy="770" rx="660" ry="140" fill="url(#pool)"/>
  <g transform="translate(1060,${700+sink*90})" opacity="${1-sink*.6}"><path d="M-200,0 Q0,-30 200,0 L200,24 Q0,40 -200,24Z" fill="#e8dcc4"/><ellipse cx="-210" cy="6" rx="34" ry="26" fill="#c4b4a0"/><path d="M-240,0 Q-280,40 -260,90" stroke="#3a2418" stroke-width="16" fill="none"/></g>
  <rect x="300" y="${770+0}" width="1520" height="160" fill="url(#pool)" opacity="${sink*.6}" clip-path="ellipse(660px 140px at 760px 0px)"/>
  ${rip}
  ${king({x:1700,y:860,s:.85,flip:true,crown:true,body:'#121a16',bodyD:'#0a100c',cape:'#1a1a14',capeD:'#0e100c',skin:'#4a5a50',hair:'#06100c',rim:'#7af0c4',pose:{...poseKneel(1),rs:lerp(-80,-20,sink),re:-20,ls:lerp(-70,-20,sink),le:-20,head:20,lean:lerp(10,24,sink)}})}
  ${embers(lt,29,60,'#bff8de',.7,400,1300)}`;
}});
// 30 eyes open — not her anymore
RAW.push({tag:[TG,'— 福光岛 · 生命之泉'],cap:[[['她睁开了眼，']],[['却'],['不再是她',1],['。']]],
draw(lt){
 const open=eo(prog(lt,1,1.6));const dist=Math.sin(lt*3)*6;
 let wav='';for(let i=0;i<14;i++){const y=420+i*50;wav+=`<path d="M0,${y} Q480,${y+Math.sin(lt*2+i)*14} 960,${y} T1920,${y}" stroke="#bff8de" stroke-width="2" opacity=".18" fill="none"/>`}
 return `${XD}<rect width="1920" height="1080" fill="#0c2a22"/>
  <g transform="translate(1180,620) skewX(${dist*.5})">
   <path d="M-460,-60 Q0,-260 460,-60 Q0,200 -460,-60Z" fill="#7a9a8c"/>
   <ellipse cx="-200" cy="-40" rx="${150}" ry="${70*open+2}" fill="#d8e8e0"/><circle cx="-190" cy="-40" r="${Math.min(52,70*open)}" fill="#3af0b0"/><circle cx="-190" cy="-40" r="${Math.min(18,30*open)}" fill="#04120c"/>
   <ellipse cx="200" cy="-40" rx="150" ry="${70*open+2}" fill="#d8e8e0"/><circle cx="210" cy="-40" r="${Math.min(52,70*open)}" fill="#3af0b0"/><circle cx="210" cy="-40" r="${Math.min(18,30*open)}" fill="#04120c"/>
   <path d="M-360,-${110+open*14} Q-200,-${170+open*20} -60,-${110+open*10}" stroke="#2a3a34" stroke-width="12" fill="none"/>
   <path d="M60,-${110+open*10} Q200,-${170+open*20} 360,-${110+open*14}" stroke="#2a3a34" stroke-width="12" fill="none"/>
   <path d="M-260,40 l10,60 l-6,40 M240,40 l-6,70 l8,30" stroke="#1a3a30" stroke-width="5" fill="none" opacity="${open}"/>
  </g>
  ${wav}
  ${mist(lt,30,8,700,300,'mG',.5,30)}
  <rect width="1920" height="1080" fill="#3af0b0" opacity="${open*.06}"/>`;
}});
// 31 grabs his sword
RAW.push({tag:[TG,'— 福光岛 · 生命之泉'],cap:[[['痛苦，扭曲，']],[['她抓起了'],['他的剑',1],['。']]],
draw(lt){
 const g=eo(prog(lt,.6,1.6));const lift=eo(prog(lt,1.8,3.2));
 return `${XD}<rect width="1920" height="1080" fill="#0a1c16"/>
  <circle cx="1200" cy="560" r="600" fill="url(#gGlow)" opacity=".22"/>
  <g transform="translate(1200,${760-lift*80}) rotate(${-90+lift*60})">${sword(0,0,0,1.3,lift*.4)}</g>
  <g transform="translate(${lerp(1600,1220,g)},${lerp(980,770-lift*80,g)}) rotate(${lerp(-30,0,g)})">
   <path d="M-40,-30 Q-80,0 -60,40 L60,50 Q90,10 60,-30Z" fill="#6a8a7c"/>
   ${[0,1,2,3].map(i=>`<path d="M${-40+i*28},-30 q${-6},-40 ${4},-56" stroke="#6a8a7c" stroke-width="18" stroke-linecap="round" fill="none"/>`).join('')}
   <path d="M60,40 L260,140 L240,190 L40,80Z" fill="#4a6a5c"/>
   <path d="M-30,10 L40,20" stroke="#2a4a3c" stroke-width="4"/></g>
  ${embers(lt,31,40,'#bff8de',.6)}`;
}});
// 32 mist explodes
RAW.push({tag:[TG,'— 福光岛 · 破败之咒'],cap:[[['于是有了开头那一剑，']],[['黑雾'],['吞没一切',1],['。']]],
draw(lt){
 const e=eo(prog(lt,.3,3.2));const sh=shake(lt,.3,22);
 let rays='';for(let i=0;i<20;i++){const a=i/20*6.28+lt*.2;rays+=`<polygon points="1180,600 ${1180+Math.cos(a-.03)*2000},${600+Math.sin(a-.03)*2000} ${1180+Math.cos(a+.03)*2000},${600+Math.sin(a+.03)*2000}" fill="#d9fff0" opacity="${.25*(1-e)}"/>`}
 return `${XD}<g transform="translate(${sh},${sh*.6})"><rect x="-40" y="-40" width="2000" height="1160" fill="#06120f"/>
  ${rays}
  <circle cx="1180" cy="600" r="${100+e*900}" fill="url(#gGlow)" opacity="${.9-e*.5}"/>
  <circle cx="1180" cy="600" r="${80+e*1300}" fill="none" stroke="#d9fff0" stroke-width="${16*(1-e)+2}" opacity="${1-e}"/>
  ${[0,1,2,3,4,5].map(i=>{const a=(i/6)*Math.PI*2+.4,d=e*900;return `<g opacity="${1-e}" transform="translate(${1180+Math.cos(a)*d},${700+Math.sin(a)*d*.5}) rotate(${e*360*(i%2?1:-1)})">${peasant({x:0,y:200,s:.4,body:'#0a1410',sleeve:'#0a1410',legs:'#06100c',skin:'#0a1410',hair:'#06100c',rim:'#9ff8dc',pose:{rs:-150,ls:-130,rt:-30,lt:30}})}</g>`}).join('')}
  ${mist(lt,32,22,600-e*500,e*900+100,'mK',.95,80,460,200)}
  ${embers(lt,32,90,'#9ff8dc',.8)}
  ${flash(lt,.3,'#e8fff6',3)}</g>`;
}});
// 33 Shadow Isles
RAW.push({tag:[TG,'— 暗影岛'],cap:[[['福光岛']],[['从此叫作'],['暗影岛',1],['。']]],
draw(lt){
 let wisps='';const r=rng(33);for(let i=0;i<16;i++){const x=200+r()*1600,y=500+r()*300,ph=r()*6.28;wisps+=`<circle cx="${x+Math.sin(lt+ph)*30}" cy="${y+Math.cos(lt*.8+ph)*20}" r="${6+Math.sin(lt*3+ph)*2}" fill="#9ff8dc" opacity=".8"/><circle cx="${x+Math.sin(lt+ph)*30}" cy="${y+Math.cos(lt*.8+ph)*20}" r="30" fill="url(#gGlow)" opacity=".4"/>`}
 return `${XD}<rect width="1920" height="1080" fill="url(#skyTeal)"/>
  <circle cx="560" cy="300" r="90" fill="#d9fff0" opacity=".3"/>
  ${islands(760,'#06100c',33)}
  ${[0,1,2,3].map(i=>`<path d="M${900+i*200},760 L${910+i*200},${560-i*30} L${930+i*200},760Z" fill="#06100c"/><path d="M${910+i*200},${600-i*30} l-30,-40 M${912+i*200},${640-i*30} l26,-34" stroke="#06100c" stroke-width="5"/>`).join('')}
  <rect y="760" width="1920" height="320" fill="#081a14"/>
  ${mist(lt,34,16,600,400,'mK',.8,30,420,140)}
  ${mist(lt,35,8,640,300,'mG',.35,20)}
  ${wisps}
  ${[0,1,2,3].map(i=>ghostly(peasant({x:((300+i*420+lt*40)%2100)-100,y:860+Math.sin(lt*1.2+i)*20-i*20,s:.42,flip:i%2==1,body:'#7af0c4',sleeve:'#5ad0a4',legs:'#3a9a7a',skin:'#9ff8dc',hair:'#3a9a7a',pose:{rs:-30+Math.sin(lt+i)*20,ls:-20,rt:10,lt:-10,lk:30,rk:30,head:12,lean:6}}),.35+.15*Math.sin(lt*2+i))).join('')}`;
}});
// 34 Camavor forgotten
RAW.push({tag:[TG,'— 卡马维亚 · 千年之后'],cap:[[['卡马维亚，']],[['连名字都'],['被世人遗忘',1],['。']]],
draw(lt){
 const b=prog(lt,1.6,4.6);
 const r=rng(34);let ash='';for(let i=0;i<60;i++){const x=900+r()*800,y0=400+r()*500,tt=lt-r()*2;if(tt<0)continue;ash+=`<rect x="${x+tt*60*r()}" y="${y0-tt*80}" width="6" height="6" fill="#3a2a1c" opacity="${clamp(1-tt/3)}" transform="rotate(${tt*90} ${x} ${y0})"/>`}
 return `${XD}<rect width="1920" height="1080" fill="#2a1c12"/>
  <circle cx="1260" cy="620" r="600" fill="url(#lampGlow)" opacity=".25"/>
  <defs><linearGradient id="burnM" x1="0" x2="1"><stop offset="${clamp(b-.05)}" stop-color="#fff" stop-opacity="0"/><stop offset="${b}" stop-color="#fff" stop-opacity="1"/></linearGradient><mask id="mapM"><rect x="860" y="360" width="800" height="560" fill="url(#burnM)"/></mask></defs>
  <g mask="url(#mapM)"><rect x="860" y="360" width="800" height="560" fill="#d8c49c"/>
   <path d="M940,480 Q1060,420 1180,500 Q1300,560 1420,480 Q1540,440 1580,560 L1560,820 Q1360,880 1180,800 Q1000,860 920,760Z" fill="#c4a878" stroke="#7a5a34" stroke-width="4"/>
   <circle cx="1240" cy="620" r="16" fill="#8a1e1e"/><text x="1240" y="700" text-anchor="middle" font-family="Noto Serif CJK SC" font-weight="700" font-size="44" fill="#5a3a20">卡马维亚</text></g>
  <rect x="${860+800*b-6}" y="360" width="12" height="560" fill="#ff9a40" opacity="${b>0&&b<1?.8:0}"/>
  ${ash}
  ${embers(lt,34,30,'#ffb060',.6,860,800)}`;
}});
