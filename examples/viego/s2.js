// 12 kingdom rots
RAW.push({tag:[TG,'— 卡马维亚 · 王宫高窗'],cap:[[['朝政荒废，']],[['王国'],['开始腐烂',1],['。']]],
draw(lt){
 let fires='';[[300,700],[620,740],[900,690],[1150,720]].forEach(([x,y],i)=>{const f=1+Math.sin(lt*9+i)*.15;fires+=`<circle cx="${x}" cy="${y}" r="${90*f}" fill="url(#rGlow)"/><path d="M${x-30},${y+20} Q${x-20},${y-60*f} ${x},${y-90*f} Q${x+20},${y-50*f} ${x+30},${y+20}Z" fill="#ffb060" opacity=".85"/>`});
 return `${XD}<rect width="1920" height="1080" fill="url(#skyRed)"/>
  <path d="M-40,760 Q500,680 1000,730 Q1500,780 1980,700 L1980,1080 L-40,1080Z" fill="#2a0e0a"/>
  ${fires}
  ${mist(lt,21,8,420,260,'mK',.8,40,300,90)}
  ${embers(lt,12,60,'#ffb060',.8,0,1400)}
  <rect x="0" y="0" width="1920" height="80" fill="#1a0a08"/><rect x="0" y="0" width="120" height="1080" fill="#1a0a08"/><rect x="1300" y="0" width="620" height="1080" fill="#1a0a08"/>
  <rect x="680" y="80" width="40" height="1000" fill="#1a0a08"/><rect x="120" y="520" width="1180" height="34" fill="#1a0a08"/>
  ${(()=>{let r='';for(let i=0;i<9;i++){const x=((i*170+lt*60)%1300)+60;r+=peasant({x,y:760,s:.14,walk:1.6,seed:i,body:'#120404',sleeve:'#100404',skin:'#1a0808',hair:'#0a0202',arm:-150,handR:`<circle cy="-10" r="60" fill="url(#lampGlow)"/><path d="M0,-50 Q10,-20 0,0 Q-10,-20 0,-50Z" fill="#ffb050"/>`})}return r})()}
  ${king({walk:.7,x:lerp(1760,1500,eo(prog(lt,0,4))),y:1320,s:1.6,flip:true,body:'#120606',bodyD:'#0a0404',cape:'#1a0808',capeD:'#100404',skin:'#2a1410',hair:'#0a0404',rim:'#ff8050',arm:5})}`;
}});
// 13 conspirators
RAW.push({tag:[TG,'— 卡马维亚 · 密室'],cap:[[['有人决定，']],[['换掉这个'],['无能的国王',1],['。']]],
draw(lt){
 const drip=(lt*.8)%1;
 let men='';[[560,0],[840,1],[1380,0],[1660,1]].forEach(([x,f],i)=>{men+=hood({x,y:1000,s:.9,flip:x>1100,lamp:false,col:'#1a0e0c',colD:'#0e0605',nod:true,armA:-50+Math.sin(lt*2+i*1.7)*25,eyes:'#ffb060'})});
 return `${XD}<rect width="1920" height="1080" fill="#1a0808"/>
  <circle cx="1110" cy="620" r="520" fill="url(#lampGlow)" opacity=".45"/>
  ${lampCone(1110,120,640,46,lt,'#ffe0a0',.18,13)}
  ${castShadow(hood({x:0,y:0,s:1,lamp:false}),560,860,1.6,1.3,-14,.6)}${castShadow(hood({x:0,y:0,s:1,lamp:false,flip:true}),1680,860,1.6,1.3,14,.6)}
  ${men}
  <polygon points="620,800 1600,800 1720,1080 500,1080" fill="#3a1a12"/><polygon points="620,800 1600,800 1610,820 610,820" fill="#5a2a1a"/>
  ${candle(1110,820,120,lt,3)}
  <g transform="translate(900,880) rotate(-15)"><polygon points="0,-10 260,-4 290,0 260,4 0,10" fill="url(#blade)"/><rect x="-80" y="-12" width="80" height="24" rx="4" fill="#2a1a12"/><rect x="-10" y="-34" width="14" height="68" fill="#6a4a1a"/>
   <path d="M150,6 Q160,30 170,6" fill="#6af07a" opacity=".9"/><circle cx="200" cy="${8+drip*90}" r="${7*(1-drip*.3)}" fill="#6af07a" opacity="${1-drip}"/></g>
  <circle cx="1080" cy="900" r="160" fill="#6af07a" opacity=".08"/>`;
}});
// 14 dagger thrown
RAW.push({tag:[TG,'— 卡马维亚 · 王座大厅'],cap:[[['一把'],['淬毒的刀',1],['，']],[['刺向王座。']]],
draw(lt){
 const p=eio(prog(lt,.6,1.6));const x=lerp(-200,1500,p),y=lerp(900,560,p);
 const sh=shake(lt,1.6,18);
 let trail='';for(let i=1;i<10;i++){const pp=clamp(p-i*.03);trail+=`<line x1="${lerp(-200,1500,pp)}" y1="${lerp(900,560,pp)}" x2="${lerp(-200,1500,clamp(pp-.03))}" y2="${lerp(900,560,clamp(pp-.03))}" stroke="#ffe0c0" stroke-width="${10-i}" opacity="${(.5-i*.05)*(p<1?1:clamp(1-(lt-1.6)*2))}"/>`}
 return `${XD}<g transform="translate(${sh},${sh*.4})"><rect x="-40" y="-40" width="2000" height="1160" fill="#3a1418"/>
  <circle cx="1500" cy="560" r="600" fill="url(#rGlow)" opacity=".5"/>
  ${[0,1,2,3,4,5].map(i=>`<line x1="1500" y1="560" x2="${1500+Math.cos(i*1.05+.3)*1600}" y2="${560+Math.sin(i*1.05+.3)*1600}" stroke="#5a2024" stroke-width="3"/>`).join('')}
  <rect x="1440" y="500" width="160" height="480" fill="#5a1a1e"/><polygon points="1420,500 1620,500 1580,420 1460,420" fill="#7a5a24"/>
  ${trail}
  ${(()=>{const sw=eo(prog(lt,.2,.6));return person({x:180,y:1160,s:1.35,body:'#140608',sleeve:'#100406',legs:'#0a0304',skin:'#1a0a0a',hair:'#0a0202',cape:'#0a0204',capeD:'#060102',rim:'#ff9a80',pose:{lean:lerp(-10,14,sw),head:4,rs:lerp(140,-110,sw),re:lerp(-60,-10,sw),ls:lerp(-40,30,sw),le:-30,rt:-24,rk:10,lt:20,lk:14}})})()}
  <g transform="translate(${x},${y}) rotate(-11)"><polygon points="0,-12 200,-4 240,0 200,4 0,12" fill="url(#blade)"/><rect x="-70" y="-13" width="70" height="26" rx="4" fill="#2a1a12"/><rect x="-6" y="-36" width="14" height="72" fill="#8a6a2a"/><path d="M120,6 Q130,26 140,6" fill="#6af07a"/></g>
  ${flash(lt,1.6,'#ffd0c0',7)}</g>`;
}});
// 15 grazes queen
RAW.push({tag:[TG,'— 卡马维亚 · 王座大厅'],cap:[[['刀偏了，']],[['只'],['划伤了王后',1],['。']]],
draw(lt){
 const cut=eo(prog(lt,.4,1.2));const drip=eo(prog(lt,1.2,3));
 const rf=prog(lt,.8,4.2);
 return `${XD}<rect width="1920" height="1080" fill="#2a0e10"/>
  <circle cx="1100" cy="600" r="700" fill="url(#rGlow)" opacity=".25"/>
  <path d="M500,1120 Q700,640 1120,560 Q1520,520 1700,700 L1800,1120Z" fill="#e8dcc4"/>
  <path d="M500,1120 Q700,640 1120,560 L1000,1120Z" fill="#c4b498"/>
  <g transform="translate(${1120+shake(lt,.5,14)},${700+shake(lt,.55,8)}) rotate(${-12+eo(prog(lt,.5,.9))*-6})"><ellipse rx="300" ry="120" fill="#e0b496"/><ellipse cx="-80" cy="-30" rx="180" ry="60" fill="#c99a7c" opacity=".5"/>
   <line x1="-140" y1="0" x2="${-140+280*cut}" y2="${-20*cut}" stroke="#8a1010" stroke-width="7" stroke-linecap="round"/>
   <path d="M20,-8 q6,${40*drip} 0,${70*drip}" stroke="#a01414" stroke-width="9" stroke-linecap="round"/>
   <circle cx="20" cy="${-8+70*drip}" r="${9*drip}" fill="#a01414"/>
   <line x1="-140" y1="0" x2="${-140+280*cut}" y2="${-20*cut}" stroke="#6af07a" stroke-width="3" opacity="${drip*.6}"/></g>
  <g transform="translate(${lerp(1300,1500,rf)},${lerp(300,960,rf)}) rotate(${rf*200})"><path d="M0,0 Q60,-30 120,0 Q60,40 0,0Z" fill="#c84a5a"/><path d="M0,0 Q-30,60 -10,120" stroke="#c84a5a" stroke-width="10" fill="none"/></g>`;
}});
// 16 weakening, candles burning
RAW.push({tag:[TG,'— 卡马维亚 · 王后寝宫'],cap:[[['毒发很快，']],[['她'],['一天天衰弱',1],['。']]],
draw(lt){
 const burn=prog(lt,0,4.2);
 let cs='';[[420,1],[560,2],[1500,3],[1640,4]].forEach(([x,s])=>cs+=candle(x,860,lerp(220,40,burn)+s*6,lt,s));
 const day=Math.floor(lt*1.4);
 return `${XD}<rect width="1920" height="1080" fill="#2a1418"/>
  <rect x="1340" y="140" width="280" height="380" rx="140" fill="${day%2?'#2a3a5a':'#c88a5a'}" opacity=".6"/><rect x="1474" y="140" width="12" height="380" fill="#1a0a0c"/><rect x="1340" y="320" width="280" height="12" fill="#1a0a0c"/>
  <rect x="640" y="560" width="640" height="300" rx="20" fill="#4a1a1e"/><rect x="620" y="420" width="40" height="440" fill="#3a1214"/><rect x="1260" y="420" width="40" height="440" fill="#3a1214"/>
  <rect x="660" y="620" width="600" height="160" rx="30" fill="#e8dcc4"/><ellipse cx="740" cy="630" rx="70" ry="40" fill="#f4ecdc"/>
  <ellipse cx="760" cy="610" rx="40" ry="34" fill="#c4b4a0"/><path d="M720,600 Q760,560 820,590 L860,650 L700,650Z" fill="#3a2418"/>
  <path d="M800,660 Q1000,620 1240,680 L1240,760 L800,760Z" fill="#d4c4a4"/>
  ${cs}
  ${king({x:1400,y:900,s:.95,flip:true,body:'#2a1418',cape:'#4a1418',capeD:'#3a0e12',rim:'#ffb070',pose:{...poseSit(),rs:-75,re:-10,ls:-40,le:-50,head:16+Math.sin(lt*2.2)*3,lean:12+Math.sin(lt*2.2)*2}})}
  ${floorLine(860,'#1a0a0c','#3a1a1e')}
  <rect width="1920" height="1080" fill="#000" opacity="${burn*.35}"/>`;
}});
// 17 treasury emptied
RAW.push({tag:[TG,'— 卡马维亚 · 王室国库'],cap:[[['国王掏空'],['国库',1],['，']],[['求遍名医。']]],
draw(lt){
 const r=rng(17);let coins='';
 for(let i=0;i<60;i++){const x0=1150+r()*300,del=r()*3.5,sp=500+r()*300;const tt=lt-del;if(tt<0)continue;const y=420+tt*sp*.5+tt*tt*300;if(y>1000)continue;
   coins+=`<ellipse cx="${x0+(r()-.5)*200*tt}" cy="${y}" rx="${16*Math.abs(Math.cos(tt*6+i))+3}" ry="16" fill="#e8c04a" stroke="#9a7426" stroke-width="3"/>`}
 let vials='';for(let i=0;i<9;i++){const x=260+i*80,c=['#6aa8e0','#e06a8a','#8ae06a','#e0c06a'][i%4];const tip=lt>1+i*.3?eo(prog(lt,1+i*.3,1.4+i*.3)):0;
   vials+=`<g transform="translate(${x},860) rotate(${tip*80})"><rect x="-16" y="-90" width="32" height="90" rx="10" fill="${c}" opacity=".75"/><rect x="-10" y="-112" width="20" height="24" fill="#8a7a6a"/></g>`}
 const pile=clamp(lt/4);
 return `${XD}<rect width="1920" height="1080" fill="#3f2b1d"/>
  <circle cx="1300" cy="600" r="500" fill="url(#lampGlow)" opacity=".4"/>
  <g transform="translate(1300,420) rotate(${-60*eo(prog(lt,0,1))})"><rect x="-180" y="-120" width="360" height="200" rx="16" fill="#5a3418"/><rect x="-180" y="-60" width="360" height="20" fill="#b8913a"/><rect x="-24" y="-80" width="48" height="56" fill="#b8913a"/></g>
  ${coins}
  <path d="M1080,1000 Q1300,${1000-200*pile} 1520,1000Z" fill="#e8c04a"/>
  ${[0,1].map(i=>hood({x:lerp(980-i*140,380-i*140,eo(prog(lt,.4,4.4))),y:1000,s:.78,flip:true,lamp:false,col:'#5a4632',colD:'#3f3022',walk:.8,nod:true,armA:-20})).join('')}
  <rect x="200" y="860" width="760" height="20" fill="#2a1a10"/>${vials}
  ${king({x:1720,y:1120,s:1.25,flip:true,body:'#3a1a1e',cape:'#7a1e22',capeD:'#5a1418',rim:'#ffd090',pose:{rs:-100+Math.sin(lt*3)*20,re:-30,ls:-30+Math.sin(lt*3+1)*20,le:-40,lean:6,head:-6}})}
  ${floorLine(1000,'#24170c','#4a3220')}`;
}});
// 18 Kalista ship storm
RAW.push({tag:[TG,'— 西方大洋 · 远航途中'],cap:[[['侄女卡莉斯塔']],[['远航'],['寻找解药',1],['。']]],
draw(lt){
 const r=rng(18);let waves='';
 for(let k=0;k<5;k++){let d=`M-40,1100 L-40,${720+k*70}`;for(let x=-40;x<=1980;x+=60){d+=` L${x},${720+k*70+Math.sin(x*.006+lt*(1.4+k*.3)+k)*(30-k*3)}`}d+=' L1980,1100Z';waves+=`<path d="${d}" fill="${['#1e2c44','#1a2740','#16223a','#121c32','#0e172a'][k]}"/>`}
 const lightning=(lt%2.6)<.12;
 return `${XD}<rect width="1920" height="1080" fill="url(#skyBlue)"/>
  ${mist(lt,18,10,60,300,'mW',.12,60,400,120)}
  ${lightning?`<polyline points="1500,0 1460,180 1520,200 1440,420" stroke="#eaf3ff" stroke-width="6" fill="none"/><rect width="1920" height="1080" fill="#cfe0ff" opacity=".25"/>`:''}
  ${waves.split('</path>').slice(0,2).join('</path>')}</path>
  <g transform="translate(1000,${770+Math.sin(lt*1.6)*18}) rotate(${Math.sin(lt*1.6+1)*6})">${ship(0,0,1.1,'#0a0f18','#a8a090')}${general({x:150,y:0,s:.34,wind:3.5,rim:'#cfe0ff',pose:{lean:6,head:-4,rs:-10,re:-10,ls:-60,le:-30}})}</g>
  ${nameCard(lt,130,830,'卡莉斯塔','KALISTA','卡马维亚将军 · 国王的侄女',.8)}
  ${waves.split('</path>').slice(2).join('</path>')}
  ${rain(lt,5,280,.35)}`;
}});
// 19 returns too late: black flag
RAW.push({tag:[TG,'— 卡马维亚 · 王都港口'],cap:[[['她找到了福光岛，']],[['可回来时'],['已经晚了',1],['。']]],
draw(lt){
 const flag=eo(prog(lt,1.4,3.2));const sx=lerp(1700,1250,eo(prog(lt,0,3.5)));
 const w=Math.sin(lt*4)*8;
 return `${XD}<rect width="1920" height="1080" fill="url(#skyBlue)"/>
  <rect width="1920" height="1080" fill="#d8a080" opacity=".18"/>
  <g transform="translate(560,700)">${castle(0,0,.8,'#0e1420','#d8c08a',.4)}
   <line x1="-48" y1="-470" x2="-48" y2="-620" stroke="#0e1420" stroke-width="6"/>
   <path d="M-48,${-470-140*flag} Q-10,${-476-140*flag+w} 40,${-466-140*flag} L40,${-420-140*flag} Q-10,${-428-140*flag+w} -48,${-424-140*flag}Z" fill="#050608"/></g>
  <rect y="700" width="1920" height="380" fill="#1a2438"/>
  ${Array.from({length:30},(_,i)=>`<rect x="${(i*137+lt*20)%1920}" y="${720+(i*53)%340}" width="${40+(i*31)%80}" height="3" fill="#9fb4d6" opacity=".15"/>`).join('')}
  ${ship(sx,700,.8,'#0a0f18','#7a7468',Math.sin(lt*1.4)*5)}${general({x:sx+90,y:700+Math.sin(lt*1.4)*5,s:.2,flip:true,wind:2,pose:{head:lt>1.6?-14:0}})}
  ${motes(lt,19,20,0,300,1920,600,'#d8e4f4',.3)}`;
}});
// 20 she died
RAW.push({tag:[TG,'— 卡马维亚 · 王后寝宫'],cap:[[['伊苏尔德，']],[['死了',1],['。']]],
draw(lt){
 let smoke='';for(let i=0;i<8;i++){const tt=(lt*.6+i*.15)%1.2;smoke+=`<circle cx="${1400+Math.sin(tt*6+i)*20}" cy="${700-tt*300}" r="${8+tt*26}" fill="#bfb8b0" opacity="${.35*(1-tt/1.2)}"/>`}
 const droop=eo(prog(lt,.5,3));
 return `${XD}<rect width="1920" height="1080" fill="#14141a"/>
  <rect x="820" y="140" width="280" height="380" rx="140" fill="#2a3a5a" opacity=".35"/><rect x="954" y="140" width="12" height="380" fill="#0a0a0e"/>
  <polygon points="820,200 1100,200 1300,1080 600,1080" fill="#9fb4d6" opacity=".06"/>
  <rect x="640" y="560" width="640" height="300" rx="20" fill="#2a1a20"/><rect x="660" y="620" width="600" height="160" rx="30" fill="#8a8478"/><path d="M660,640 Q960,600 1260,640 L1260,780 L660,780Z" fill="#9a9488"/>
  <rect x="1380" y="740" width="40" height="120" fill="#a09888"/><rect x="1374" y="726" width="52" height="16" fill="#5a5048"/>
  ${smoke}
  ${king({x:470,y:900,s:.92,body:'#1a1a22',cape:'#2a1a24',capeD:'#1a1018',skin:'#8a7a70',rim:'#9fb4d6',pose:{...poseKneel(eo(prog(lt,0,1.2))),head:22,lean:14+Math.sin(lt*7)*2*prog(lt,1,1.4),rs:-80,re:-30,ls:-70,le:-40}})}
  <g transform="translate(300,860)"><path d="M-30,0 L-20,-90 L20,-90 L30,0Z" fill="#4a4048"/>
   <path d="M0,-90 Q${-10-droop*40},${-180+droop*40} ${-30-droop*70},${-200+droop*110}" stroke="#4a5a3a" stroke-width="5" fill="none"/>
   <circle cx="${-30-droop*70}" cy="${-200+droop*110}" r="20" fill="#6a4a5a"/></g>
  ${floorLine(860,'#0e0e12','#22222a')}
  ${motes(lt,20,30,600,200,800,600,'#cfd8e4',.3)}`;
}});
// 21 locks himself with the body
RAW.push({tag:[TG,'— 卡马维亚 · 紧闭的寝宫'],cap:[[['国王抱着尸身']],[['闭门不出',1],['。']]],
draw(lt){
 const door=1-eo(prog(lt,0,1.6));
 return `${XD}<rect width="1920" height="1080" fill="#0e0c10"/>
  <polygon points="${1700-door*0},120 1700,980 ${1700+0},980" fill="#000"/>
  <rect x="1560" y="140" width="${20+door*240}" height="840" fill="#e0b880" opacity="${.15+door*.4}"/>
  <polygon points="1580,980 ${1580+door*260},980 ${1300+door*600},1080 1200,1080" fill="#e0b880" opacity="${door*.25}"/>
  <rect x="1540" y="120" width="20" height="860" fill="#2a1a14"/>
  <rect x="560" y="740" width="640" height="80" rx="10" fill="#2a1a20"/><rect x="600" y="820" width="40" height="160" fill="#1a1014"/><rect x="1120" y="820" width="40" height="160" fill="#1a1014"/>
  <path d="M600,740 Q880,700 1160,740Z" fill="#8a8478"/><ellipse cx="640" cy="726" rx="40" ry="28" fill="#8a8478"/>
  ${castShadow(king({x:0,y:0,s:1,arm:-60}),640,960,1.6,1.3,-22,.7)}
  ${king({x:840,y:1120,s:1.15,crown:true,body:'#1a1216',bodyD:'#100a0c',cape:'#2a1014',capeD:'#1a080a',skin:'#5a4a44',hair:'#0a0608',rim:'#c8a070',pose:{rs:-70,re:-50,ls:-60,le:-50,head:18,lean:10+Math.sin(lt*1.6)*6}})}
  ${floorLine(980,'#08080a','#1a1418')}
  ${motes(lt,21,40,500,300,1200,700,'#e0d0b0',.35)}`;
}});
// 22 message: waters can't raise the dead
RAW.push({tag:[TG,'— 卡马维亚 · 王后寝宫外'],cap:[[['她带回一句话：']],[['泉水'],['救不了死人',1],['。']]],
draw(lt){
 const op=eo(prog(lt,.3,1.8));
 return `${XD}<rect width="1920" height="1080" fill="#16233a"/>
  <circle cx="1200" cy="640" r="560" fill="url(#coolGlow)" opacity=".18"/>
  ${lampCone(1200,60,420,60,lt,'#dfeaff',.14,22)}
  ${general({x:360,y:1040,s:.95,spear:false,rim:'#9fb4d6',pose:{...poseKneel(1),head:14,rs:-80,re:-20,ls:-70,le:-30}})}
  <g transform="translate(1200,660)">
   <rect x="${-360*op}" y="-200" width="${720*op}" height="400" fill="#e8dcc0"/>
   <rect x="${-360*op-30}" y="-220" width="40" height="440" rx="18" fill="#b8a07a"/><rect x="${360*op-10}" y="-220" width="40" height="440" rx="18" fill="#b8a07a"/>
   <g opacity="${clamp(op*1.4-.4)}">
    <path d="M-200,40 Q-120,-60 -40,40 Q40,140 120,40 Q180,-30 220,20" stroke="#4a8ab0" stroke-width="10" fill="none"/>
    <circle cx="0" cy="-90" r="40" fill="none" stroke="#4a8ab0" stroke-width="8"/>
    <line x1="-240" y1="-150" x2="240" y2="150" stroke="#a01414" stroke-width="12"/>
    <path d="M-60,120 l20,-40 l20,40 l20,-40 l20,40" stroke="#6a5a4a" stroke-width="5" fill="none"/>
   </g></g>
  ${motes(lt,22,30,500,200,1200,800,'#cfe0f6',.3)}`;
}});
// 23 dungeon
RAW.push({tag:[TG,'— 卡马维亚 · 王宫地牢'],cap:[[['他把卡莉斯塔']],[['当成'],['叛徒',1],['关进地牢。']]],
draw(lt){
 const f=1+Math.sin(lt*11)*.1+Math.sin(lt*5)*.06;
 let bars='';for(let i=0;i<9;i++)bars+=`<rect x="${660+i*80}" y="160" width="16" height="840" fill="#1a1a1e"/><rect x="${664+i*80}" y="160" width="4" height="840" fill="#4a4a50"/>`;
 return `${XD}<rect width="1920" height="1080" fill="#14100e"/>
  ${Array.from({length:40},(_,i)=>`<rect x="${(i%8)*250-((i/8|0)%2)*120}" y="${(i/8|0)*200}" width="240" height="190" fill="#1e1814" stroke="#100c0a" stroke-width="6"/>`).join('')}
  <circle cx="1680" cy="400" r="${300*f}" fill="url(#lampGlow)" opacity=".55"/>
  <rect x="1670" y="420" width="20" height="100" fill="#3a2a1a"/><path d="M1680,${420-70*f} Q1700,390 1680,420 Q1660,390 1680,${420-70*f}Z" fill="#ffc060"/>
  ${(()=>{const pull=Math.max(0,Math.sin(lt*2.3))*20;return general({x:1000,y:1000,s:.85,spear:false,cape:null,rim:'#ffb060',pose:{...poseSit(),rs:-150-pull,re:-20,ls:-140-pull,le:-30,head:lerp(24,-10,eo(prog(lt,1.4,2.4))),lean:-pull*.3}})})()}
  <path d="M1000,640 Q960,500 920,330" stroke="#6a6a70" stroke-width="6" stroke-dasharray="14 6" fill="none"/><path d="M1000,640 Q1050,500 1080,330" stroke="#6a6a70" stroke-width="6" stroke-dasharray="14 6" fill="none"/>
  ${bars}
  <rect x="620" y="140" width="740" height="30" fill="#1a1a1e"/>
  ${floorLine(990,'#0e0c0a','#2a221c')}
  ${motes(lt,23,30,600,200,900,800,'#ffd090',.3)}`;
}});
// 24 fleet sails
RAW.push({tag:[TG,'— 卡马维亚 · 出征之海'],cap:[[['赫卡里姆逼出了航线，']],[['舰队起航',1],['。']]],
draw(lt){
 let fleet='';for(let k=0;k<3;k++)for(let i=0;i<6;i++){const s=.35+k*.22,x=((i*360+k*170+lt*(20+k*15))%2400)-240,y=640+k*110;fleet+=ship(x,y,s,'#0e0a0a','#8a2a24',Math.sin(lt*1.4+i)*4*s)}
 return `${XD}<rect width="1920" height="1080" fill="url(#skyRed)"/>
  <circle cx="1460" cy="560" r="160" fill="#ffc080" opacity=".6"/>
  <rect y="620" width="1920" height="460" fill="#2a0e0e"/>
  ${Array.from({length:30},(_,i)=>`<rect x="${(i*157+lt*30)%1920}" y="${630+(i*47)%420}" width="${60+(i*31)%90}" height="3" fill="#ffb080" opacity=".15"/>`).join('')}
  ${fleet}
  <path d="M-40,1120 L-40,900 Q200,860 520,900 Q760,940 860,1120Z" fill="#1a0606"/>
  ${rider({x:380,y:1000,s:.78,gait:0,point:lt>1.2,plume:'#c8a040'})}
  ${nameCard(lt,1360,820,'赫卡里姆','HECARIM','卡马维亚铁骑统帅',.8)}
  ${embers(lt,24,30,'#ffb080',.5)}`;
}});
