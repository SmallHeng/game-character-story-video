TG='英雄联盟 · 佛耶戈';

// 1 hook: fountain stab
RAW.push({tag:[TG,'— 福光岛 · 生命之泉'],cap:[[['清泉旁，王后把剑']],[['刺进了'],['国王的心口',1],['。']]],
draw(lt){
 const hit=2.3, sh=shake(lt,hit,14);
 const thrust=eo(prog(lt,1.6,hit));
 let rays='';for(let i=0;i<14;i++){const a=i/14*6.28+lt*.1;rays+=`<polygon points="1180,620 ${1180+Math.cos(a-.05)*1400},${620+Math.sin(a-.05)*1400} ${1180+Math.cos(a+.05)*1400},${620+Math.sin(a+.05)*1400}" fill="#bff8de" opacity="${(.06+.1*eo(prog(lt,hit,hit+.6))).toFixed(3)}"/>`}
 return `${XD}<g transform="translate(${sh},${sh*.5})"><rect x="-40" y="-40" width="2000" height="1160" fill="url(#skyTeal)"/>
  ${rays}
  <rect x="-40" y="-40" width="2000" height="1160" fill="#000" opacity=".25"/>
  ${[0,1,2,3].map(i=>`<rect x="${560+i*240}" y="200" width="60" height="560" fill="#0b1c18"/><rect x="${545+i*240}" y="190" width="90" height="26" fill="#0b1c18"/>`).join('')}
  <ellipse cx="1180" cy="820" rx="560" ry="110" fill="url(#pool)" opacity=".85"/>
  <ellipse cx="1180" cy="820" rx="${300+((lt*120)%260)}" ry="${60+((lt*24)%52)}" fill="none" stroke="#d9fff0" stroke-width="3" opacity="${(1-((lt*120)%260)/260)*.6}"/>
  <circle cx="1180" cy="700" r="420" fill="url(#gGlow)" opacity=".35"/>
  ${(()=>{const hp=eo(prog(lt,hit,hit+.5)),st=eo(prog(lt,hit+.4,hit+2.2));const pre=eo(prog(lt,0,1.5));
    const kingF=king({x:1420+hp*40,y:950,s:1.2,flip:true,body:'#14201c',bodyD:'#0a120f',cape:'#0d1a16',capeD:'#081210',skin:'#3a4a44',hair:'#081210',rim:'#7af0c4',wind:1+hp*2,
      pose:{lean:-hp*16+st*10,head:-hp*22+st*18,rs:lerp(-10,-150,hp)+st*60,re:-20-hp*30,ls:lerp(0,-70,hp)+st*30,le:-30,rt:-4-hp*14,rk:4+hp*20,lt:4+hp*16,lk:4+st*30,bob:st*30}});
    const rs=lerp(-30,-62,pre)-thrust*30, re=lerp(-40,-24,pre)+thrust*20;
    const ladyF=lady({x:1090+thrust*30,y:950,s:1.15,dress:'#2a3a34',dressD:'#1a2622',skin:'#4a5a54',hair:'#0d1614',rim:'#7af0c4',wind:1.5,hairSway:Math.sin(lt*3)*4,
      pose:{lean:thrust*12,head:-4+thrust*6,rs,re,ls:rs+6,le:re-6,mouth:-2},sword:true,swordRot:90-(rs+re),swordGlow:eo(prog(lt,hit-.1,hit+.3))*(1-prog(lt,hit+.4,hit+1.5))});
    return kingF+ladyF;})()}
  ${mist(lt,4,10,780,300,'mG',.6,40)}
  ${embers(lt,9,40,'#9ff8dc',.7,600,1200)}
  ${flash(lt,hit,'#e8fff6',5)}</g>`;
}});
// 2 shockwave over isles
RAW.push({tag:[TG,'— 福光岛 · 群岛上空'],cap:[[['一道冲击波，']],[['整座岛'],['沦为死地',1],['。']]],
draw(lt){
 const p=lt;const R=80+p*520;
 const r=rng(12);let trees='';
 for(let i=0;i<70;i++){const x=r()*1920,y=620+r()*400,d=Math.hypot(x-1150,(y-760)*2.2);const dead=d<R?1:0;const h=60+r()*60;
   trees+=`<g transform="translate(${x.toFixed(0)},${y.toFixed(0)})"><rect x="-3" y="${-h*.4}" width="6" height="${h*.4}" fill="${dead?'#141a18':'#3a2a1c'}"/>${dead?`<path d="M0,${-h*.4} L-14,${-h} M0,${-h*.5} L12,${-h*1.1} M0,${-h*.7} L4,${-h*1.2}" stroke="#141a18" stroke-width="3"/>`:`<circle cy="${-h*.75}" r="${h*.45}" fill="#3f7a4a"/><circle cx="-6" cy="${-h*.85}" r="${h*.25}" fill="#5a9a5a"/>`}</g>`}
 return `${XD}<rect width="1920" height="1080" fill="#7fa8a8"/>
  <rect width="1920" height="1080" fill="#0f2a24" opacity="${clamp(p/4)*.7}"/>
  <rect y="560" width="1920" height="520" fill="#2a4a5a"/>
  <path d="M-50,1080 L-50,700 Q300,600 700,640 Q1150,560 1600,650 Q1850,680 1980,640 L1980,1080Z" fill="#5a7a4a"/>
  <path d="M-50,1080 L-50,700 Q300,600 700,640 Q1150,560 1600,650 Q1850,680 1980,640 L1980,1080Z" fill="#1a2420" opacity="${clamp(R/1400)*.55}"/>
  ${trees}
  <ellipse cx="1150" cy="760" rx="${R}" ry="${R/2.2}" fill="none" stroke="#bff8de" stroke-width="${10*Math.exp(-p*.3)+2}" opacity="${clamp(1.2-p/4)}"/>
  <ellipse cx="1150" cy="760" rx="${R*.8}" ry="${R/2.8}" fill="url(#mK)" opacity=".7"/>
  <circle cx="1150" cy="740" r="${120+40*Math.sin(lt*8)}" fill="url(#gGlow)"/>
  ${mist(lt,7,14,520,500,'mK',.7,50,380,140)}
  ${flash(lt,0,'#e8fff6',3)}`;
}});
// 3 mist over city
RAW.push({tag:[TG,'— 福光岛 · 赫利亚城'],cap:[[['后人管这叫']],[['破败之咒',1],['。']]],
draw(lt){
 const r=rng(31);let city='';
 for(let i=0;i<24;i++){const w=50+r()*80,h=120+r()*300,x=i*82-30;city+=`<rect x="${x}" y="${760-h}" width="${w}" height="${h}" fill="#c8d4cc"/><rect x="${x}" y="${760-h}" width="${w*.35}" height="${h}" fill="#9aaaa2"/><polygon points="${x},${760-h} ${x+w/2},${760-h-w*.5} ${x+w},${760-h}" fill="#b4c2ba"/>`}
 const cover=eo(prog(lt,0,4));
 return `${XD}<rect width="1920" height="1080" fill="url(#skyTeal)"/>
  <circle cx="1500" cy="260" r="90" fill="#d9fff0" opacity=".25"/>
  <g opacity="${1-cover*.6}">${city}</g>
  <rect y="760" width="1920" height="320" fill="#0a1a16"/>
  ${mist(lt,13,18,760-cover*480,500,'mK',1,60,420,170)}
  ${mist(lt,17,10,700-cover*300,400,'mG',.5,80,360,120)}
  ${embers(lt,22,50,'#9ff8dc',.6)}`;
}});
// 4 Camavor capital
RAW.push({tag:[TG,'— 卡马维亚 · 王都'],cap:[[['可这一剑，']],[['早在'],['卡马维亚',1],['就埋下了。']]],
draw(lt){
 const r=rng(44);let flags='';
 [[-170,-370],[-60,-470],[60,-390],[170,-330]].forEach(([fx,fy],i)=>{const w=Math.sin(lt*4+i)*8;flags+=`<line x1="${fx}" y1="${fy}" x2="${fx}" y2="${fy-60}" stroke="#1e140c" stroke-width="4"/><path d="M${fx},${fy-60} Q${fx+20},${fy-66+w} ${fx+44},${fy-58} L${fx+44},${fy-34} Q${fx+20},${fy-42+w} ${fx},${fy-36}Z" fill="#8a1e1e"/>`});
 let birds='';for(let i=0;i<7;i++){const x=200+((lt*60+i*140)%1600),y=260+Math.sin(i*2+lt)*30+i*12;birds+=`<path d="M${x-12},${y} Q${x-6},${y-8} ${x},${y} Q${x+6},${y-8} ${x+12},${y}" stroke="#2a1c12" stroke-width="3" fill="none"/>`}
 return `${XD}<rect width="1920" height="1080" fill="url(#skySep)"/>
  <circle cx="1450" cy="380" r="120" fill="#ffd896" opacity=".5"/>
  <path d="M-40,1080 L-40,820 Q400,700 800,760 Q1200,640 1500,740 Q1800,760 1980,720 L1980,1080Z" fill="#3a2614"/>
  <path d="M820,800 Q1150,600 1480,800Z" fill="#2a1a0e"/>
  <g transform="translate(1150,700)">${castle(0,0,.9,'#1e140c','#f2c27a')}<g transform="scale(.9)">${flags}</g></g>
  <path d="M-40,1080 L-40,900 Q600,840 1100,900 Q1500,940 1980,880 L1980,1080Z" fill="#24170c"/>
  ${birds}
  ${motes(lt,8,40,0,200,1920,800,'#ffe1a8',.45)}`;
}});
// 5 throne: second prince
RAW.push({tag:[TG,'— 卡马维亚 · 王座大厅'],cap:[[['佛耶戈本是二王子，']],[['王位'],['轮不到他',1],['。']]],
draw(lt){
 let cols='';for(let i=0;i<6;i++){const x=200+i*300;cols+=`<rect x="${x}" y="80" width="70" height="820" fill="#3a2614"/><rect x="${x}" y="80" width="22" height="820" fill="#4a3220"/>`}
 const glint=(lt*.5)%2;
 return `${XD}<rect width="1920" height="1080" fill="#2a1c12"/>
  ${cols}
  <polygon points="760,0 1160,0 1300,900 620,900" fill="url(#shaft)" opacity=".6"/>
  <polygon points="1240,900 1560,900 1500,980 1300,980" fill="#4a3220"/>
  <rect x="1320" y="460" width="160" height="440" fill="#5a1a1e"/><polygon points="1300,460 1500,460 1460,380 1340,380" fill="#7a5a24"/><rect x="1300" y="680" width="200" height="40" fill="#7a5a24"/>
  ${king({x:1400,y:900,s:1.0,flip:true,crown:true,body:'#4a3a2a',cape:'#7a1e22',capeD:'#5a1418',hair:'#3a2a1a',beard:true,rim:'#ffd59a',pose:{...poseSit(),head:Math.sin(lt*.8)*6-4,rs:-40+Math.sin(lt*1.6)*18,re:-60,ls:-20,le:-40}})}
  ${floorLine(900,'#1e140c','#4a3220')}
  ${castShadow(king({x:0,y:0,s:1,crown:false,arm:20}),300,900,1.5,1.25,-18,.8)}
  ${(()=>{const wk=prog(lt,0,2.2);return king({x:lerp(220,540,eo(wk)),y:1230,s:1.55,crown:false,body:'#3a3028',bodyD:'#2a221c',cape:'#3a2a20',capeD:'#2a1c14',rim:'#ffd59a',walk:wk<1?1:0,head:wk<1?0:-8+Math.sin(lt)*3})})()}
  ${nameCard(lt,120,860,'佛耶戈','VIEGO','卡马维亚二王子',1.4)}
  ${motes(lt,5,40,600,100,900,800)}`;
}});
// 6 brother dies, crown falls
RAW.push({tag:[TG,'— 卡马维亚 · 王室墓堂'],cap:[[['直到兄长'],['意外身亡',1],['，']],[['王冠落在他头上。']]],
draw(lt){
 const drop=eo(prog(lt,.8,3));
 let cs='';[[300,180],[420,240],[540,200],[1380,220],[1500,170],[1620,250]].forEach(([x,h],i)=>cs+=candle(x,900,h,lt,i));
 return `${XD}<rect width="1920" height="1080" fill="#1e140c"/>
  <polygon points="760,1080 1160,1080 1100,760 820,760" fill="#3a2614"/>
  <rect x="740" y="740" width="440" height="40" fill="#4a3220"/><rect x="720" y="700" width="480" height="50" rx="10" fill="#2a1c12"/>
  <path d="M760,700 Q960,640 1160,700Z" fill="#5a1a1e"/>
  ${cs}
  ${floorLine(900,'#160e08','#3a2614')}
  ${king({x:930,y:1000,s:1.05,crown:drop>=1,body:'#2a221c',cape:'#2a1c14',capeD:'#1a120c',rim:'#ffd59a',pose:{...poseKneel(1),head:lerp(18,-6,eo(prog(lt,2.8,3.6))),rs:-30,re:-40}})}
  <g opacity="${drop>=1?0:1}" transform="translate(${948},${lerp(80,500,drop)}) rotate(${(1-drop)*25}) scale(.95)"><polygon points="-80,0 80,0 86,-56 56,-30 36,-80 12,-36 0,-90 -12,-36 -36,-80 -56,-30 -86,-56" fill="#e0b84e"/><rect x="-80" y="-6" width="160" height="16" fill="#9a7426"/><circle cx="0" cy="-12" r="9" fill="#8a1e1e"/></g>
  <circle cx="960" cy="${lerp(120,560,drop)-40}" r="${140}" fill="url(#lampGlow)" opacity=".35"/>
  ${motes(lt,15,30,600,300,700,600)}`;
}});
// 7 does not govern
RAW.push({tag:[TG,'— 卡马维亚 · 议事厅'],cap:[[['他不想治国，']],[['也'],['不会治国',1],['。']]],
draw(lt){
 const r=rng(71);let sc='';
 const n=Math.floor(4+lt*7);
 for(let i=0;i<Math.min(n,34);i++){const x=1000+r()*560,y=900-(i%12)*22-Math.floor(i/12)*4,rot=(r()-.5)*30;sc+=`<g transform="translate(${x},${y}) rotate(${rot})"><rect x="-60" y="-10" width="120" height="20" rx="8" fill="#e8d8b4"/><rect x="-66" y="-12" width="12" height="24" rx="5" fill="#b8a07a"/><rect x="54" y="-12" width="12" height="24" rx="5" fill="#b8a07a"/><rect x="-10" y="-11" width="10" height="22" fill="#8a1e1e"/></g>`}
 const fall=lt>2?eo(prog(lt,2,2.8)):0;
 return `${XD}<rect width="1920" height="1080" fill="#3f2b1d"/>
  <rect x="120" y="100" width="300" height="520" rx="150" fill="#5a3b22"/><rect x="140" y="120" width="260" height="480" rx="130" fill="#d8a868" opacity=".35"/>
  <rect x="900" y="900" width="760" height="40" fill="#2a1c12"/><rect x="940" y="940" width="30" height="140" fill="#2a1c12"/><rect x="1590" y="940" width="30" height="140" fill="#2a1c12"/>
  ${sc}
  <g transform="translate(${1320+fall*120},${700+fall*230}) rotate(${fall*80})"><rect x="-60" y="-10" width="120" height="20" rx="8" fill="#e8d8b4"/><rect x="-10" y="-11" width="10" height="22" fill="#8a1e1e"/></g>
  ${floorLine(1000,'#24170c','#4a3220')}
  ${castShadow(king({x:0,y:0,s:1,flip:true,arm:-30}),780,1000,1.4,1.2,20,.7)}
  ${hood({x:lerp(2000,1760,eo(prog(lt,0,2.4))),y:1060,s:.95,flip:true,lamp:false,scroll:true,col:'#4a4038',colD:'#3a3028',walk:lt<2.4?1:0,nod:lt>2.4,armA:-60})}
  ${king({x:600,y:1270,s:1.55,flip:true,rim:'#ffd59a',pose:{rs:lt>2?lerp(-20,-110,eo(prog(lt,2,2.4)))+ (lt>2.4?lerp(0,80,eo(prog(lt,2.4,2.9))):0):-10,re:-30,head:lt>2.2?20:-4,lean:lt>2.2?-6:0},body:'#4a1a1e',bodyD:'#3a1216',cape:'#7a2a24',capeD:'#5a1a18'})}
  ${motes(lt,6,30,700,200,1000,700)}`;
}});
// 8 market seamstress
RAW.push({tag:[TG,'— 卡马维亚 · 集市'],cap:[[['某天在集市，']],[['他看见一个'],['裁缝姑娘',1],['。']]],
draw(lt){
 let cloth='';const cols=['#c84a3a','#e8b04a','#4a7ab0','#7aa84a','#b05a8a','#e8dcc4'];
 for(let i=0;i<6;i++){const x=180+i*280,w=Math.sin(lt*2.4+i)*24;cloth+=`<line x1="${x-20}" y1="160" x2="${x+260}" y2="160" stroke="#5a3a22" stroke-width="6"/><path d="M${x},160 L${x+120},160 Q${x+130+w},360 ${x+110+w*1.6},${460} L${x+10+w*1.6},${470} Q${x+10+w},300 ${x},160Z" fill="${cols[i]}" opacity=".9"/>`}
 return `${XD}<rect width="1920" height="1080" fill="url(#skyDusk)"/>
  <circle cx="1650" cy="340" r="120" fill="#fff0c0" opacity=".7"/>
  <rect y="520" width="1920" height="560" fill="#7a4a2a"/>
  ${cloth}
  <rect x="1060" y="700" width="420" height="30" fill="#4a2c18"/><rect x="1080" y="730" width="20" height="200" fill="#4a2c18"/><rect x="1440" y="730" width="20" height="200" fill="#4a2c18"/>
  ${[0,1,2].map(i=>`<rect x="${1100+i*110}" y="${650-i*6}" width="90" height="${50+i*6}" rx="6" fill="${cols[i+2]}"/>`).join('')}
  ${floorLine(930,'#5a3420','#8a5a34')}
  ${[0,1,2,3].map(i=>{const dir=i%2?-1:1,x=((i*520+lt*90*dir)%2400+2400)%2400-240;return peasant({x,y:900,s:.48,flip:dir<0,walk:1,body:['#7a5a3a','#5a6a7a','#8a4a3a','#6a7a4a'][i],sleeve:['#6a4a2a','#4a5a6a','#7a3a2a','#5a6a3a'][i],seed:i})}).join('')}
  ${lady({x:1300,y:960,s:.95,flip:true,dress:'#d8c8a4',dressD:'#b4a07a',pose:{rs:-60+Math.sin(lt*3)*18,re:-50+Math.sin(lt*3+1)*25,ls:-40,le:-50,head:10+Math.sin(lt*.7)*3,lean:6}})}
  ${nameCard(lt,1540,700,'伊苏尔德','ISOLDE','王都裁缝',1.2)}
  ${king({x:lerp(180,330,eo(prog(lt,0,1.8))),y:1330,s:1.75,crown:false,rim:'#ffc080',body:'#3a2a20',bodyD:'#2a1c14',cape:'#5a1a1e',capeD:'#3a0e12',walk:lt<1.8?.8:0,head:lt>1.8?lerp(0,10,eo(prog(lt,1.8,2.6))):0})}
  ${petals(lt,3,30,'#f6d0a8',.7)}
  <rect width="1920" height="1080" fill="#ff9a50" opacity=".08"/>`;
}});
// 9 needle closeup
RAW.push({tag:[TG,'— 卡马维亚 · 裁缝铺'],cap:[[['她叫伊苏尔德，']],[['国王'],['一眼沦陷',1],['。']]],
draw(lt){
 const st=Math.sin(lt*2.2);const nx=1180+st*120,ny=620-Math.abs(st)*80;
 let stitches='';for(let i=0;i<12;i++)stitches+=`<rect x="${700+i*48}" y="700" width="28" height="6" rx="3" fill="#b03a3a" opacity="${clamp(lt*1.5-i*.2)}"/>`;
 return `${XD}<rect width="1920" height="1080" fill="#5a3826"/>
  <path d="M-40,560 Q600,520 1100,600 Q1600,680 1980,600 L1980,1120 L-40,1120Z" fill="#e8dcc4"/>
  <path d="M-40,760 Q700,700 1300,800 Q1700,860 1980,780 L1980,1120 L-40,1120Z" fill="#d4c4a4"/>
  ${stitches}
  <path d="M1276,704 Q${(1276+nx)/2},${ny-120} ${nx},${ny}" stroke="#b03a3a" stroke-width="4" fill="none"/>
  <g transform="translate(${nx},${ny}) rotate(${-30+st*15})"><rect x="-4" y="-120" width="8" height="200" rx="4" fill="#d8dde0"/><ellipse cx="0" cy="-104" rx="2.5" ry="9" fill="#5a3826"/></g>
  <g transform="translate(${nx+20},${ny+70})"><ellipse rx="70" ry="50" fill="#e0b496"/><ellipse cx="-30" cy="-36" rx="22" ry="16" fill="#e0b496"/></g>
  <g transform="translate(1600,360)"><circle r="70" fill="#c8a04a"/><circle r="56" fill="#e8c06a"/>${Array.from({length:8},(_,i)=>`<rect x="-3" y="-50" width="6" height="22" fill="#8a6a2a" transform="rotate(${i*45+lt*20})"/>`).join('')}</g>
  ${petals(lt,9,40,'#f3c2c8',.8)}
  <circle cx="1100" cy="500" r="600" fill="url(#lampGlow)" opacity=".25"/>`;
}});
// 10 wedding
RAW.push({tag:[TG,'— 卡马维亚 · 王室礼拜堂'],cap:[[['平民女子，']],[['转眼成了'],['王后',1],['。']]],
draw(lt){
 const c=eo(prog(lt,.8,2.4));
 return `${XD}<rect width="1920" height="1080" fill="#4a2c1c"/>
  <path d="M560,1080 L560,360 Q960,40 1360,360 L1360,1080Z" fill="#f4d8a0" opacity=".35"/>
  <path d="M620,1080 L620,380 Q960,110 1300,380 L1300,1080Z" fill="url(#skyDusk)" opacity=".75"/>
  ${[0,1,2,3,4].map(i=>`<circle cx="${700+i*130}" cy="${300-Math.sin(i/4*3.14)*120}" r="22" fill="#f6d0a8" opacity=".8"/>`).join('')}
  ${floorLine(900,'#3a2214','#6a4128')}
  <rect x="860" y="900" width="200" height="180" fill="#8a1e1e" opacity=".7"/>
  ${king({x:850,y:1080,s:1.2,crown:true,body:'#3a1a1e',bodyD:'#2a1216',cape:'#7a1e22',capeD:'#5a1418',pose:{rs:lerp(-20,-150,eo(prog(lt,.3,1.2)))+lerp(0,90,eo(prog(lt,2.4,3.2))),re:lerp(-20,-10,c),ls:lerp(0,-140,eo(prog(lt,.3,1.2)))+lerp(0,90,eo(prog(lt,2.4,3.2))),le:-10,lean:4}})}
  ${lady({x:1090,y:1080,s:1.15,flip:true,veil:true,dress:'#f4ecdc',dressD:'#d8ccb4',pose:{head:lerp(0,14,eo(prog(lt,.8,1.8)))-lerp(0,14,eo(prog(lt,2.6,3.4))),bob:lerp(0,14,eo(prog(lt,.8,1.8)))*(1-prog(lt,2.6,3.4)),rs:-30,re:-50,ls:-25,le:-50}})}
  ${[[140,1],[330,0],[1640,1],[1810,0]].map(([x,f],i)=>peasant({x,y:1180,s:1.0,flip:x>960,body:'#2a1410',sleeve:'#241010',skin:'#3a2018',hair:'#140806',pose:{rs:-80+Math.abs(Math.sin(lt*7+i))*-30,re:-60,ls:-70-Math.abs(Math.sin(lt*7+i))*30,le:-60,head:Math.sin(lt+i)*5}})).join('')}
  <g transform="translate(1100,${lerp(120,452,c)}) scale(.7)"><polygon points="-60,0 60,0 66,-40 40,-22 26,-60 10,-26 0,-66 -10,-26 -26,-60 -40,-22 -66,-40" fill="#e0b84e"/><rect x="-60" y="-4" width="120" height="12" fill="#9a7426"/></g>
  <circle cx="1080" cy="${lerp(120,388,c)}" r="90" fill="url(#lampGlow)" opacity=".5"/>
  ${petals(lt,10,50,'#fbe0d8',.85)}`;
}});
// 11 sunset balcony
RAW.push({tag:[TG,'— 卡马维亚 · 王宫露台'],cap:[[['从此他眼里']],[['只剩她一人',1],['。']]],
draw(lt){
 const sun=lerp(560,600,lt/5);
 return `${XD}<rect width="1920" height="1080" fill="url(#skyDusk)"/>
  <circle cx="1350" cy="${sun}" r="130" fill="#fff0c0" opacity=".9"/><circle cx="1350" cy="${sun}" r="320" fill="url(#lampGlow)" opacity=".6"/>
  <path d="M-40,700 Q500,640 1000,690 Q1500,740 1980,670 L1980,1080 L-40,1080Z" fill="#8a4a4a"/>
  <path d="M-40,760 Q600,720 1200,770 Q1600,800 1980,750 L1980,1080 L-40,1080Z" fill="#5a2c3a"/>
  <rect y="820" width="1920" height="40" fill="#2a1414"/>
  ${Array.from({length:24},(_,i)=>`<rect x="${i*84}" y="860" width="26" height="120" fill="#2a1414"/>`).join('')}
  <rect y="970" width="1920" height="110" fill="#2a1414"/>
  ${king({x:840,y:1160,s:1.4,flip:false,crown:true,body:'#1e0e10',bodyD:'#140a0a',cape:'#2a1012',capeD:'#1a0a0a',skin:'#3a1e1a',hair:'#140a0a',rim:'#ffc080',wind:1.8,pose:{rs:-30+Math.sin(lt*.6)*4,re:-40,lean:2,head:8*eo(prog(lt,1,2.5))}})}
  ${lady({x:1030,y:1160,s:1.3,flip:true,dress:'#2a1418',dressD:'#1e0e10',skin:'#3a1e1a',hair:'#140a0a',rim:'#ffc080',wind:1.8,hairSway:Math.sin(lt*1.5)*8,pose:{lean:7*eo(prog(lt,.6,2)),head:12*eo(prog(lt,.6,2)),rs:-20,re:-30}})}
  ${petals(lt,11,24,'#ffd0a0',.6)}`;
}});
