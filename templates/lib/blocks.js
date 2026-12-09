// ===================== BLOCKS: storyboard.json → shots =====================
// Agents describe each shot as data (scene / camera / actors+actions / props / fx / fg / namecard);
// this file turns it into a draw(lt) with the same look as the hand-written reference episode.
// Roles are generic body archetypes (king, knight, hooded keeper…). Named characters get their signature
// traits from storyboard "look"/"cast" (traits.js), drawn in this flat style — never traced from official art.

// ---------- palettes ----------
const PAL={
 cold_blue:{sky:['#0b1220','#16233a','#2c4060'],ground:'#121a2a',hi:'#2a3a5a',wall:['#16233a','#1c2c48'],accent:'#9fb4d6',rim:'#cfe0ff',glow:'coolGlow',light:'#dfeaff',mist:'mW',dark:'#05080e'},
 sepia:{sky:['#2a1c12','#5a3b22','#8a5e34'],ground:'#24170c',hi:'#4a3220',wall:['#3a281a','#46301e'],accent:'#ffd59a',rim:'#ffd59a',glow:'lampGlow',light:'#ffe6b0',mist:'mW',dark:'#120a04'},
 danger_red:{sky:['#1a0606','#5a1410','#b0361e'],ground:'#1a0606',hi:'#3a1010',wall:['#2a0e10','#341418'],accent:'#ff9a60',rim:'#ff9a60',glow:'rGlow',light:'#ffb08a',mist:'mK',dark:'#080202'},
 warm_dusk:{sky:['#4a2c5c','#d8705a','#ffd896'],ground:'#4a2430',hi:'#8a4a4a',wall:['#4a2c1c','#58361f'],accent:'#ffc080',rim:'#ffc080',glow:'lampGlow',light:'#ffd59a',mist:'mW',dark:'#2a0e10'},
 teal:{sky:['#06120f','#0f2a24','#1d4a3e'],ground:'#06100c',hi:'#0f2a24',wall:['#08140f','#0e1e17'],accent:'#7af0c4',rim:'#7af0c4',glow:'gGlow',light:'#bff8de',mist:'mG',dark:'#010504'},
 purple:{sky:['#0e0816','#2a1a3a','#5a3060'],ground:'#0e0816',hi:'#2a1a3a',wall:['#1a1226','#22182e'],accent:'#c8a0ff',rim:'#c8a0ff',glow:'pGlow',light:'#e0b8ff',mist:'mK',dark:'#04020a'},
 day:{sky:['#7fb6c8','#cfe6d8','#f4ecd0'],ground:'#7aa86a',hi:'#9ac48a',wall:['#c8b898','#d8c8a8'],accent:'#fff4d0',rim:null,glow:'wGlow',light:'#fff4d0',mist:'mW',dark:'#1a3a24'},
 neon_night:{sky:['#0a0618','#24104a','#5a1a6a'],ground:'#0e0a1a',hi:'#2a1a4a',wall:['#1a1030','#24163e'],accent:'#ff5ac8',rim:'#5ae0ff',glow:'pGlow',light:'#9ae8ff',mist:'mK',dark:'#04020a'},
 snow_white:{sky:['#5a6a80','#a8b8c8','#e8eef4'],ground:'#e8eef4',hi:'#ffffff',wall:['#6a7a8a','#7a8a9a'],accent:'#ffffff',rim:'#ffffff',glow:'wGlow',light:'#ffffff',mist:'mW',dark:'#2a3440'}
};
function palOf(name){return PAL[name]||PAL.cold_blue}

// ---------- caption parse: "他把刀**转向了队长**。" ----------
function parseCap(lines){return lines.map(l=>{const out=[];l.split(/(\*\*[^*]+\*\*)/).forEach(seg=>{if(!seg)return;if(seg.startsWith('**')){const [w,col]=seg.slice(2,-2).split('|');out.push(col?[w,1,col]:[w,1])}else out.push([seg])});return out})}

// ---------- scene presets: return {back, floorY, front} ----------
function skyDef(id,p){return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky[0]}"/><stop offset=".62" stop-color="${p.sky[1]}"/><stop offset="1" stop-color="${p.sky[2]}"/></linearGradient></defs>`}
function celestial(c,x,y,r){const p=c.pal;return c.time==='night'?`<circle cx="${x}" cy="${y}" r="${r*2.4}" fill="url(#${p.glow})" opacity=".35"/><circle cx="${x}" cy="${y}" r="${r}" fill="${p.light}" opacity=".85"/>`:`<circle cx="${x}" cy="${y}" r="${r*2.8}" fill="url(#lampGlow)" opacity="${c.time==='dusk'?.7:.4}"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff0c0" opacity=".9"/>`}
function windowArch(x,y,w,h,c){const p=c.pal;return `<path d="M${x},${y+h} L${x},${y+w/2} Q${x+w/2},${y-w*.15} ${x+w},${y+w/2} L${x+w},${y+h}Z" fill="${c.time==='night'?p.sky[1]:p.light}" opacity="${c.time==='night'?.7:.55}"/>${c.time==='night'?`<circle cx="${x+w*.62}" cy="${y+w*.5}" r="${w*.16}" fill="${p.light}" opacity=".7"/>`:''}<rect x="${x+w/2-5}" y="${y}" width="10" height="${h}" fill="${p.dark}"/><rect x="${x}" y="${y+h*.45}" width="${w}" height="10" fill="${p.dark}"/>`}
const SCENES_LIB={
 hall(c){const p=c.pal,lt=c.lt;let cols='';for(let i=0;i<6;i++){const x=120+i*340;cols+=`<rect x="${x}" y="60" width="74" height="860" fill="${shade(p.wall[0],.75)}"/><rect x="${x}" y="60" width="22" height="860" fill="${p.wall[1]}"/>`}
  return {floorY:900,back:bricks(-40,0,2000,900,p.wall[0],p.wall[1])+stained(800,60,320,540,lt)+cols+banner(330,120,110,420,'#7a1a1e',lt)+banner(1480,120,110,420,'#7a1a1e',lt,1)+chandelier(960,240,lt,.9)+floorLine(900,shade(p.ground,.9),p.hi)+`<polygon points="760,900 1160,900 1300,1080 620,1080" fill="url(#carpetP)" opacity=".85"/>`,
   rays:godrays(960,60,80,26,1800,7,p.light,.12,lt)}},
 chamber(c){const p=c.pal,lt=c.lt;return {floorY:880,back:bricks(-40,0,2000,880,p.wall[0],p.wall[1])+windowArch(1340,120,280,400,c)+`<rect x="1300" y="90" width="60" height="560" fill="#5a1a1e" opacity=".8"/><rect x="1600" y="90" width="60" height="560" fill="#5a1a1e" opacity=".8"/>`+candle(260,880,180,lt,1)+candle(1760,880,140,lt,2)+floorLine(880,shade(p.ground,.9),p.hi),rays:godrays(1480,140,110,30,1400,6,p.light,.09,lt)}},
 dungeon(c){const p=c.pal,lt=c.lt;let bars='';for(let i=0;i<7;i++)bars+=`<rect x="${1200+i*80}" y="160" width="14" height="830" fill="#1a1a1e"/>`;
  return {floorY:990,back:bricks(-40,0,2000,990,'#1a1410','#241c16')+torch(300,420,lt,1,1)+torch(1700,420,lt,1,2)+bars+`<rect x="1170" y="140" width="580" height="26" fill="#1a1a1e"/>`+floorLine(990,'#0e0c0a','#2a221c')}},
 study(c){const p=c.pal,lt=c.lt;let sh='';for(let j=0;j<4;j++){sh+=`<rect x="1320" y="${180+j*170}" width="520" height="16" fill="#2a1a10"/>`;for(let i=0;i<11;i++)sh+=`<rect x="${1330+i*46}" y="${100+j*170+(i%3)*6}" width="38" height="${80-(i%3)*6}" fill="${['#7a2a24','#2a4a6a','#6a5a2a','#3a5a3a'][(i+j)%4]}"/>`}
  return {floorY:900,back:bricks(-40,0,2000,900,p.wall[0],p.wall[1])+sh+windowArch(160,140,240,380,c)+`<rect x="560" y="760" width="620" height="24" fill="#3a2414"/><rect x="590" y="784" width="22" height="116" fill="#2a1a10"/><rect x="1130" y="784" width="22" height="116" fill="#2a1a10"/>`+candle(640,760,90,lt,3)+`<rect x="760" y="738" width="160" height="22" fill="#e8d8b4"/>`+floorLine(900,shade(p.ground,.9),p.hi)}},
 market(c){const p=c.pal,lt=c.lt,r=rng(8);let h='';for(let i=0;i<14;i++){const x=i*150-40,hh=140+r()*140;h+=`<rect x="${x}" y="${560-hh}" width="130" height="${hh}" fill="${shade(p.sky[2],.55)}"/><polygon points="${x-10},${560-hh} ${x+65},${560-hh-60} ${x+140},${560-hh}" fill="${shade(p.sky[2],.4)}"/><rect x="${x+50}" y="${600-hh}" width="24" height="30" fill="#ffd890" opacity=".6"/>`}
  let cloth='';const cols=['#c84a3a','#e8b04a','#4a7ab0','#7aa84a','#b05a8a','#e8dcc4'];for(let i=0;i<6;i++){const x=150+i*290,w=Math.sin(lt*2.4+i)*20;cloth+=`<line x1="${x-20}" y1="200" x2="${x+260}" y2="200" stroke="#5a3a22" stroke-width="6"/><path d="M${x},200 L${x+120},200 Q${x+130+w},360 ${x+110+w*1.5},440 L${x+10+w*1.5},450 Q${x+10+w},300 ${x},200Z" fill="${cols[i]}" opacity=".85"/>`}
  return {floorY:930,back:`<rect width="1920" height="1080" fill="url(#${c.skyId})"/>`+celestial(c,1650,330,110)+clouds(lt,8,7,60,240,'#fff',.2)+h+`<rect y="560" width="1920" height="520" fill="${shade(p.ground,1.2)}"/>`+cloth+floorLine(930,shade(p.ground,.9),p.hi)}},
 street(c){const p=c.pal,lt=c.lt,r=rng(21);let b='';for(let i=0;i<9;i++){const x=i*230-60,h=420+r()*360;b+=`<rect x="${x}" y="${900-h}" width="210" height="${h}" fill="${shade(p.wall[0],.8+r()*.3)}"/>`;for(let k=0;k<10;k++)if(r()>.45)b+=`<rect x="${x+20+(k%3)*60}" y="${900-h+40+((k/3)|0)*90}" width="34" height="46" fill="${r()>.5?'#ffd890':p.accent}" opacity="${.35+r()*.5}"/>`}
  let lamps='';[300,960,1620].forEach((x,i)=>lamps+=`<rect x="${x-5}" y="560" width="10" height="340" fill="#14141a"/><circle cx="${x}" cy="556" r="16" fill="#ffe0a0"/><circle cx="${x}" cy="556" r="150" fill="url(#lampGlow)" opacity=".5"/>`);
  return {floorY:940,back:`<rect width="1920" height="1080" fill="url(#${c.skyId})"/>`+stars(21,60,400,lt)+b+lamps+floorLine(940,p.ground,p.hi)+water(lt,950,130,p.ground,shade(p.ground,.8),p.accent,.12)}},
 castle_view(c){const p=c.pal,lt=c.lt;return {floorY:1000,back:`<rect width="1920" height="1080" fill="url(#${c.skyId})"/>`+(c.time==='night'?stars(4,90,600,lt):'')+celestial(c,1450,360,120)+clouds(lt,4,8,100,300,'#fff',.15)+ridges(4,700,3,[shade(p.sky[2],.6),shade(p.sky[2],.5),shade(p.sky[2],.4)],140,lt,2)+`<path d="M820,800 Q1150,600 1480,800Z" fill="${shade(p.sky[2],.35)}"/>`+castle(1150,700,.9,p.dark,'#f2c27a')+`<path d="M-40,1080 L-40,900 Q600,840 1100,900 Q1500,940 1980,880 L1980,1080Z" fill="${p.ground}"/>`}},
 field(c){const p=c.pal,lt=c.lt;let trees='';const r=rng(30);for(let i=0;i<9;i++){const x=r()*1920,s=.6+r()*.8;trees+=`<g transform="translate(${x},${760+r()*60}) scale(${s})"><rect x="-8" y="-120" width="16" height="120" fill="${shade(p.ground,.5)}"/><circle cy="-150" r="70" fill="${shade(p.ground,.75)}"/><circle cx="-30" cy="-120" r="50" fill="${shade(p.ground,.65)}"/></g>`}
  return {floorY:960,back:`<rect width="1920" height="1080" fill="url(#${c.skyId})"/>`+celestial(c,1500,280,100)+clouds(lt,30,8,60,300,'#fff',.25)+ridges(30,640,2,[shade(p.ground,.7),shade(p.ground,.85)],70)+trees+`<rect y="800" width="1920" height="280" fill="${p.ground}"/>`+grass(30,960,220,shade(p.ground,.7),lt,34)}},
 forest(c){const p=c.pal,lt=c.lt;let t='';for(let k=0;k<3;k++){const r=rng(40+k);for(let i=0;i<14;i++){const x=r()*2000-40,w=30+k*18,col=shade(p.dark,1+(2-k)*.9);t+=`<rect x="${x}" y="0" width="${w}" height="${980}" fill="${col}"/><path d="M${x+w/2},${200+r()*300} l-90,60 M${x+w/2},${400+r()*200} l80,50" stroke="${col}" stroke-width="10"/>`}}
  return {floorY:970,back:`<rect width="1920" height="1080" fill="url(#${c.skyId})"/>`+t+floorLine(970,shade(p.ground,.8),p.hi)+grass(40,975,160,shade(p.ground,.6),lt,26),rays:godrays(1300,-40,105,40,1500,9,p.light,.1,lt)}},
 snow(c){const p=PAL.snow_white,lt=c.lt;let pines='';const r=rng(50);for(let i=0;i<16;i++){const x=r()*1960,s=.5+r()*.9,y=820+r()*80;pines+=`<g transform="translate(${x},${y}) scale(${s})"><polygon points="0,-260 -80,0 80,0" fill="#2a3a40"/><polygon points="0,-260 -50,-120 50,-120" fill="#e8eef4"/></g>`}
  return {floorY:960,back:`<rect width="1920" height="1080" fill="url(#${c.skyId})"/>`+ridges(50,620,3,['#9aa8b8','#b8c4d0','#d8e0e8'],120)+pines+`<rect y="900" width="1920" height="180" fill="#eef2f6"/>`+rain(lt,51,160,.6,6,'#ffffff')}},
 sea(c){const p=c.pal,lt=c.lt;let waves='';for(let k=0;k<4;k++){let d=`M-40,1100 L-40,${700+k*80}`;for(let x=-40;x<=1980;x+=60)d+=` L${x},${(700+k*80+Math.sin(x*.006+lt*(1.4+k*.3)+k)*(28-k*4)).toFixed(0)}`;waves+=`<path d="${d} L1980,1100Z" fill="${shade(p.sky[1],.9-k*.12)}"/>`}
  return {floorY:780,back:`<rect width="1920" height="1080" fill="url(#${c.skyId})"/>`+celestial(c,1500,260,90)+clouds(lt,60,9,40,320,shade(p.sky[0],.8),.6,40)+waves}},
 harbor(c){const p=c.pal,lt=c.lt;let planks='';for(let i=0;i<16;i++)planks+=`<rect x="${i*124-20}" y="980" width="118" height="100" fill="${i%2?'#3a2618':'#4a3020'}"/>`;
  return {floorY:990,back:`<rect width="1920" height="1080" fill="url(#${c.skyId})"/>`+celestial(c,1500,300,100)+clouds(lt,70,8,60,300,'#fff',.15)+castle(500,700,.7,p.dark,'#d8c08a',.5)+water(lt,700,290,shade(p.sky[1],.8),shade(p.sky[1],.6),p.light,.2)+planks}},
 bridge(c){const p=c.pal,lt=c.lt;let arches='';for(let i=0;i<5;i++)arches+=`<path d="M${i*420-60},1080 L${i*420-60},960 Q${i*420+150},860 ${i*420+360},960 L${i*420+360},1080Z" fill="${shade(p.ground,.6)}"/>`;
  return {floorY:900,back:`<rect width="1920" height="1080" fill="url(#${c.skyId})"/>`+(c.time==='night'?stars(80,80,500,lt):'')+celestial(c,1450,280,90)+ridges(80,640,2,[shade(p.sky[2],.5),shade(p.sky[2],.4)],60)+water(lt,700,380,shade(p.sky[1],.7),shade(p.sky[1],.5),p.light,.18)+`<rect x="-40" y="880" width="2000" height="40" fill="${shade(p.ground,1.3)}"/><rect x="-40" y="920" width="2000" height="50" fill="${p.ground}"/>`+arches+[0,1,2,3,4,5,6].map(i=>`<rect x="${i*300}" y="760" width="24" height="130" fill="${shade(p.ground,1.2)}"/>`).join('')+`<rect x="-40" y="756" width="2000" height="14" fill="${shade(p.ground,1.2)}"/>`}},
 battlefield(c){const p=PAL.danger_red,lt=c.lt;let towers='';[[1150,420],[1300,520],[1460,460],[1620,380]].forEach(([x,h],i)=>{const f=1+Math.sin(lt*8+i)*.15;towers+=`<rect x="${x-30}" y="${720-h}" width="60" height="${h}" fill="#2a0e0a"/><circle cx="${x}" cy="${720-h}" r="${90*f}" fill="url(#rGlow)"/><path d="M${x-26},${740-h} Q${x-14},${720-h-60*f} ${x},${720-h-100*f} Q${x+14},${720-h-60*f} ${x+26},${740-h}Z" fill="#ffa050"/>`});
  return {floorY:990,back:`<rect width="1920" height="1080" fill="url(#${c.skyId})"/>`+clouds(lt,90,10,60,300,'#1a0404',.6,30)+towers+`<path d="M-40,760 Q500,680 1000,720 Q1500,760 1980,690 L1980,1080 L-40,1080Z" fill="#2a0c08"/>`+mist(lt,91,8,520,260,'mK',.6,40)+floorLine(990,'#0e0404','#3a1010')}},
 ruins(c){const p=c.pal,lt=c.lt;let col='';const r=rng(100);for(let i=0;i<7;i++){const x=120+i*280,h=200+r()*420;col+=`<rect x="${x}" y="${960-h}" width="70" height="${h}" fill="${shade(p.wall[0],1.3)}"/><polygon points="${x-6},${960-h} ${x+30},${940-h-r()*40} ${x+76},${960-h}" fill="${shade(p.wall[0],1.3)}"/>`}
  return {floorY:980,back:`<rect width="1920" height="1080" fill="url(#${c.skyId})"/>`+stars(100,90,600,lt)+celestial(c,560,280,80)+col+mist(lt,101,10,760,260,p.mist,.6,25)+floorLine(980,p.ground,p.hi)}},
 sanctum(c){const p=PAL.teal,lt=c.lt;let r='';for(let i=0;i<5;i++){const tt=((lt*.5+i*.25)%1);r+=`<ellipse cx="960" cy="820" rx="${80+tt*520}" ry="${20+tt*110}" fill="none" stroke="#e8fff6" stroke-width="3" opacity="${.6*(1-tt)}"/>`}
  return {floorY:860,back:`<rect width="1920" height="1080" fill="url(#${c.skyId})"/>`+[0,1,2,3,4,5].map(i=>`<rect x="${160+i*320}" y="160" width="70" height="600" fill="#0a1c16"/><rect x="${145+i*320}" y="150" width="100" height="26" fill="#0a1c16"/>`).join('')+`<circle cx="960" cy="700" r="700" fill="url(#gGlow)" opacity=".28"/><ellipse cx="960" cy="830" rx="680" ry="150" fill="#0a1a14"/><ellipse cx="960" cy="820" rx="620" ry="130" fill="url(#pool)"/>`+r,rays:godrays(960,0,90,50,1200,8,'#bff8de',.08,lt)}},
 cliff(c){const p=c.pal,lt=c.lt;return {floorY:1000,back:`<rect width="1920" height="1080" fill="url(#${c.skyId})"/>`+celestial(c,1460,420,140)+clouds(lt,110,8,60,300,shade(p.sky[0],.8),.5)+water(lt,640,440,shade(p.sky[1],.8),shade(p.sky[1],.6),p.light,.15)+`<path d="M-40,1120 L-40,900 Q300,860 700,900 Q900,930 980,1120Z" fill="${p.dark}"/>`}},
 balcony(c){const p=c.pal,lt=c.lt;return {floorY:980,back:`<rect width="1920" height="1080" fill="url(#${c.skyId})"/>`+celestial(c,1350,560,130)+clouds(lt,120,8,100,320,'#fff',.2)+ridges(120,700,2,[shade(p.sky[2],.55),shade(p.sky[2],.42)],60)+`<rect y="820" width="1920" height="40" fill="${p.dark}"/>`+Array.from({length:24},(_,i)=>`<rect x="${i*84}" y="860" width="26" height="120" fill="${p.dark}"/>`).join('')+`<rect y="970" width="1920" height="110" fill="${p.dark}"/>`}},
 void(c){const p=c.pal,lt=c.lt;return {floorY:980,back:`<rect width="1920" height="1080" fill="${p.sky[0]}"/><circle cx="960" cy="560" r="760" fill="url(#${p.glow})" opacity=".35"/>`+stars(130,140,1080,lt)+mist(lt,131,10,600,480,p.mist,.4,20)}},
 tomb(c){const p=c.pal,lt=c.lt;return {floorY:980,back:`<rect width="1920" height="1080" fill="url(#${c.skyId})"/>`+stars(140,90,600,lt)+ridges(140,720,2,[shade(p.sky[1],.7),shade(p.sky[1],.55)],70)+mist(lt,141,10,700,300,'mK',.6,20)+floorLine(980,p.ground,p.hi)}},
};

// ---------- props ----------
// a person lying in bed, seen from the side: hair spread on the pillow, closed eyes, optional crown, hands folded on the blanket
// a person lying in bed: head on the pillow turned slightly to the viewer, long hair spread out, closed eyes,
// optional crown and flower, dress sleeve and hand resting on the blanket. Prop fields: skin hair dress blanket crown flower dead
function bedSleeper(o){const sk=o.skin||'#ecc8aa',skD='#d4a888',hr=o.hair||'#4a2a1a',hrL='#6a3e26',dr=o.dress||'#a8c8e8',bl=o.blanket||'#d8c8a8',t=__T;
 const br=Math.sin(t*1.6)*(o.dead?0:3), pale=o.dead?.28:0;
 return `<g>
  <path d="M-196,-300 Q-250,-318 -290,-292 Q-330,-262 -336,-214 Q-340,-180 -318,-150 Q-300,-180 -290,-206 Q-282,-170 -260,-150 Q-262,-196 -246,-226 Z" fill="${hr}"/>
  <path d="M-300,-270 Q-322,-230 -318,-186 M-276,-262 Q-290,-222 -276,-180" stroke="${hrL}" stroke-width="4" fill="none" opacity=".7"/>
  <path d="M-250,-256 Q-252,-298 -214,-306 Q-172,-310 -160,-274 Q-156,-238 -184,-222 Q-214,-212 -236,-226 Q-250,-236 -250,-256Z" fill="${sk}"/>
  <path d="M-250,-256 Q-252,-236 -236,-226 Q-226,-238 -232,-252Z" fill="${skD}"/>
  <path d="M-254,-252 Q-262,-300 -220,-312 Q-176,-322 -158,-288 Q-170,-298 -190,-296 Q-200,-286 -214,-288 Q-234,-284 -240,-262 Q-246,-246 -254,-252Z" fill="${hr}"/>
  <path d="M-232,-300 Q-210,-312 -184,-306" stroke="${hrL}" stroke-width="4" fill="none" opacity=".8"/>
  <path d="M-216,-266 Q-206,-260 -196,-266 M-184,-264 Q-176,-259 -168,-264" stroke="#3a2418" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M-212,-264 l-3,6 M-205,-262 l-1,6 M-181,-262 l-1,6 M-174,-262 l1,6" stroke="#3a2418" stroke-width="1.6"/>
  <path d="M-218,-276 Q-206,-282 -194,-278 M-186,-277 Q-176,-281 -166,-276" stroke="${hr}" stroke-width="2.4" fill="none"/>
  <path d="M-182,-258 Q-178,-248 -184,-244" stroke="${skD}" stroke-width="2.4" fill="none"/>
  <path d="M-190,-234 Q-182,-231 -174,-234" stroke="${o.dead?'#a08080':'#b86a60'}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <ellipse cx="-210" cy="-248" rx="9" ry="5" fill="#e09080" opacity="${o.dead?0:.3}"/>
  <rect x="-260" y="-320" width="120" height="110" fill="#b8c8d8" opacity="${pale}" style="mix-blend-mode:color"/>
  ${o.crown!==false?`<g transform="translate(-236 -306) rotate(-28)"><path d="M-28,8 L-24,-14 L-12,0 L0,-20 L12,0 L24,-14 L28,8Z" fill="#e0c060"/><path d="M-28,8 L28,8 L27,2 L-27,2Z" fill="#b8913a"/><circle cx="0" cy="-2" r="4" fill="#5ab0e0"/></g>`:''}
  <path d="M-196,-224 Q-176,-210 -146,-208 L-146,-192 Q-180,-194 -204,-212Z" fill="${dr}"/>
  <path d="M-164,${-212+br} Q-60,${-262+br} 60,${-238+br} Q180,${-222+br} 290,-200 L290,-96 L-164,-96Z" fill="${bl}"/>
  <path d="M-164,${-212+br} Q-60,${-262+br} 60,${-238+br}" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none"/>
  <path d="M-60,${-246+br} Q-20,-180 -40,-110 M120,${-226+br} Q140,-170 130,-110" stroke="#000" stroke-opacity=".12" stroke-width="5" fill="none"/>
  <path d="M-164,${-212+br} L-120,${-234+br} L-120,-96 L-164,-96Z" fill="${dr}" opacity=".9"/>
  <path d="M-146,${-226+br} Q-100,${-262+br} -44,${-250+br}" stroke="${dr}" stroke-width="22" fill="none" stroke-linecap="round"/>
  <path d="M-150,${-218+br} Q-104,${-250+br} -50,${-240+br}" stroke="#000" stroke-opacity=".12" stroke-width="6" fill="none"/>
  <ellipse cx="-36" cy="${-250+br}" rx="16" ry="11" fill="${sk}"/>
  ${o.flower!==false?`<g transform="translate(-64 ${-264+br})"><circle r="8" fill="#e8e0f0"/><circle cx="10" cy="-4" r="7" fill="#d8c8e8"/><circle cx="4" cy="-10" r="6" fill="#f0e8f8"/><path d="M4,6 Q20,20 40,18" stroke="#5a7a4a" stroke-width="3" fill="none"/></g>`:''}
 </g>`}
const PROPS_LIB={
 throne(o,c){return `<g transform="translate(${o.X},${o.Y}) scale(${o.s||1})"><polygon points="-120,0 120,0 100,80 -100,80" fill="#4a3220"/><rect x="-80" y="-440" width="160" height="440" fill="#5a1a1e"/><polygon points="-100,-440 100,-440 70,-520 -70,-520" fill="#7a5a24"/><rect x="-100" y="-220" width="200" height="40" fill="#7a5a24"/></g>`},
 bed(o,c){return `<g transform="translate(${o.X},${o.Y}) scale(${o.s||1})"><rect x="-320" y="-300" width="640" height="300" rx="20" fill="#4a1a1e"/><rect x="-340" y="-440" width="40" height="440" fill="#3a1214"/><rect x="300" y="-440" width="40" height="440" fill="#3a1214"/><rect x="-300" y="-240" width="600" height="160" rx="30" fill="#e8dcc4"/><ellipse cx="-220" cy="-230" rx="70" ry="40" fill="#f4ecdc"/>${o.occupied?bedSleeper(o):''}</g>`},
 table(o,c){return `<g transform="translate(${o.X},${o.Y}) scale(${o.s||1})"><polygon points="-460,-120 460,-120 560,0 -560,0" fill="#3a1a12"/><rect x="-460" y="-130" width="920" height="16" fill="#5a2a1a"/><rect x="-520" y="0" width="30" height="120" fill="#2a120c"/><rect x="490" y="0" width="30" height="120" fill="#2a120c"/></g>`},
 coffin(o,c){const op=o.open?eo(prog(c.lt,o.open[0],o.open[1])):0;return `<g transform="translate(${o.X},${o.Y}) scale(${o.s||1})"><rect x="-380" y="-220" width="760" height="220" fill="#1a1222"/><rect x="-380" y="-220" width="760" height="20" fill="#2a1e36"/><rect x="-350" y="-250" width="700" height="40" fill="${c.pal.light}" opacity="${op*.8}"/><g transform="translate(${op*260},${-240-op*30}) rotate(${op*14})"><rect x="-380" y="-30" width="760" height="40" fill="#2e2240"/></g><circle cy="-250" r="${200+op*200}" fill="url(#${c.pal.glow})" opacity="${op*.6}"/></g>`},
 crown(o,c){let y=o.Y;if(o.fall){const p=eo(prog(c.lt,o.fall[0],o.fall[1]));y=lerp(-80,o.Y,p);if(p>=1&&o.hideOnLand)return ''}return `<g transform="translate(${o.X},${y}) rotate(${o.rot||0}) scale(${o.s||1})"><polygon points="-80,0 80,0 86,-56 56,-30 36,-80 12,-36 0,-90 -12,-36 -36,-80 -56,-30 -86,-56" fill="#e0b84e"/><rect x="-80" y="-6" width="160" height="16" fill="#9a7426"/><circle cx="0" cy="-12" r="9" fill="#8a1e1e"/></g>`},
 candles(o,c){let s='';[-160,-60,60,160].forEach((dx,i)=>s+=candle(o.X+dx,o.Y,120+((i*37)%80),c.lt,i));return s},
 coins(o,c){const r=rng(17);let s='';for(let i=0;i<50;i++){const del=r()*3,x0=o.X+r()*200-100,tt=c.lt-del;if(tt<0)continue;const y=o.Y-300+tt*260+tt*tt*300;if(y>o.Y+200)continue;s+=`<ellipse cx="${x0+(r()-.5)*200*tt}" cy="${y}" rx="${14*Math.abs(Math.cos(tt*6+i))+3}" ry="14" fill="#e8c04a" stroke="#9a7426" stroke-width="3"/>`}return s+`<path d="M${o.X-240},${o.Y+200} Q${o.X},${o.Y+200-180*clamp(c.lt/4)} ${o.X+240},${o.Y+200}Z" fill="#e8c04a"/>`},
 scroll(o,c){const op=eo(prog(c.lt,o.t||.3,(o.t||.3)+1.4));return `<g transform="translate(${o.X},${o.Y}) scale(${o.s||1})"><rect x="${-340*op}" y="-200" width="${680*op}" height="400" fill="#e8dcc0"/><rect x="${-340*op-30}" y="-220" width="40" height="440" rx="18" fill="#b8a07a"/><rect x="${340*op-10}" y="-220" width="40" height="440" rx="18" fill="#b8a07a"/><g opacity="${clamp(op*1.4-.4)}">${o.icon||'<path d="M-200,40 Q-120,-60 -40,40 Q40,140 120,40" stroke="#4a8ab0" stroke-width="10" fill="none"/><circle cx="0" cy="-90" r="40" fill="none" stroke="#4a8ab0" stroke-width="8"/>'}${o.cross?'<line x1="-240" y1="-150" x2="240" y2="150" stroke="#a01414" stroke-width="12"/>':''}</g></g>`},
 map(o,c){const b=o.burn?prog(c.lt,o.burn[0],o.burn[1]):0;return `<g transform="translate(${o.X},${o.Y}) scale(${o.s||1})" opacity="${1-b}"><rect x="-400" y="-280" width="800" height="560" fill="#d8c49c"/><path d="M-320,-160 Q-200,-220 -80,-140 Q40,-80 160,-160 Q280,-200 320,-80 L300,180 Q100,240 -80,160 Q-260,220 -340,120Z" fill="#c4a878" stroke="#7a5a34" stroke-width="4"/><circle cx="0" cy="-20" r="16" fill="#8a1e1e"/>${o.label?`<text x="0" y="60" text-anchor="middle" font-family="Noto Serif CJK SC" font-weight="700" font-size="44" fill="#5a3a20">${o.label}</text>`:''}</g>${b>0&&b<1?embers(c.lt,7,30,'#ffb060',.7,o.X-400,800):''}`},
 mirror(o,c){return `<g transform="translate(${o.X},${o.Y}) rotate(${Math.sin(c.lt)*6}) scale(${o.s||1})"><ellipse rx="90" ry="120" fill="#c8a04a"/><ellipse rx="72" ry="100" fill="#d8e0ff"/><ellipse cx="-20" cy="-30" rx="20" ry="40" fill="#fff" opacity=".6"/><rect x="-16" y="118" width="32" height="140" rx="10" fill="#c8a04a"/>${o.cracked?'<path d="M-60,-40 L10,0 L-30,60 M10,0 L60,-20" stroke="#5a3a7a" stroke-width="5" fill="none"/>':''}</g><circle cx="${o.X}" cy="${o.Y}" r="300" fill="url(#${c.pal.glow})" opacity=".3"/>`},
 ship(o,c){return `<g transform="translate(${o.X},${o.Y+Math.sin(c.lt*1.6)*14}) rotate(${Math.sin(c.lt*1.6+1)*5})">${ship(0,0,o.s||1,'#0a0f18',o.sail||'#a8a090')}</g>`},
 campfire(o,c){const f=1+Math.sin(c.lt*11)*.12;return `<g transform="translate(${o.X},${o.Y}) scale(${o.s||1})"><circle cy="-60" r="${240*f}" fill="url(#lampGlow)" opacity=".6"/><path d="M-60,0 L60,-10 M-50,-10 L50,0" stroke="#3a2414" stroke-width="16"/><path d="M-40,-6 Q-30,${-90*f} 0,${-150*f} Q30,${-90*f} 40,-6Z" fill="#ffb050"/><path d="M-18,-6 Q-10,${-60*f} 0,${-90*f} Q10,${-60*f} 18,-6Z" fill="#fff0b0"/></g>${embers(c.lt,9,30,'#ffb060',.8,o.X-150,300)}`},
 chest(o,c){const op=o.open?eo(prog(c.lt,o.open[0],o.open[1])):0;return `<g transform="translate(${o.X},${o.Y}) scale(${o.s||1})"><rect x="-160" y="-140" width="320" height="140" rx="10" fill="#5a3418"/><rect x="-160" y="-90" width="320" height="16" fill="#b8913a"/><g transform="translate(-160,-140) rotate(${-op*70})"><rect x="0" y="-60" width="320" height="60" rx="14" fill="#6a3e1e"/></g>${op>.2?`<circle cy="-160" r="200" fill="url(#lampGlow)" opacity="${op*.6}"/>`:''}</g>`},
 door(o,c){const cl=o.close?1-eo(prog(c.lt,o.close[0],o.close[1])):1;return `<g transform="translate(${o.X},${o.Y}) scale(${o.s||1})"><rect x="-10" y="-840" width="${20+cl*240}" height="840" fill="${c.pal.light}" opacity="${.15+cl*.4}"/><rect x="-30" y="-860" width="20" height="860" fill="#2a1a14"/><rect x="${10+cl*240}" y="-840" width="${240*(1-cl)+10}" height="840" fill="#3a2418"/></g>`},
 chains(o,c){const pull=Math.max(0,Math.sin(c.lt*2.3))*20;return `<path d="M${o.X-60},${o.Y} Q${o.X-80},${o.Y-200} ${o.X-110-pull},${o.Y-380}" stroke="#6a6a70" stroke-width="6" stroke-dasharray="14 6" fill="none"/><path d="M${o.X+60},${o.Y} Q${o.X+80},${o.Y-200} ${o.X+110+pull},${o.Y-380}" stroke="#6a6a70" stroke-width="6" stroke-dasharray="14 6" fill="none"/>`},
 pool(o,c){return `<ellipse cx="${o.X}" cy="${o.Y}" rx="${560*(o.s||1)}" ry="${110*(o.s||1)}" fill="url(#pool)" opacity=".85"/><circle cx="${o.X}" cy="${o.Y-120}" r="${400*(o.s||1)}" fill="url(#gGlow)" opacity=".35"/>`},
 sword_ground(o,c){return sword(o.X,o.Y,o.rot!=null?o.rot:72,o.s||.8)},
 letter(o,c){const p=eo(prog(c.lt,o.t||.3,(o.t||.3)+1));return `<g transform="translate(${lerp(o.X+300,o.X,p)},${o.Y}) rotate(${lerp(30,-6,p)}) scale(${o.s||1})"><rect x="-140" y="-90" width="280" height="180" fill="#e8dcc0"/><path d="M-140,-90 L0,10 L140,-90" stroke="#b8a07a" stroke-width="4" fill="none"/><circle cy="10" r="18" fill="#8a1e1e"/></g>`},
 flag(o,c){const w=Math.sin(c.lt*4)*8;return `<line x1="${o.X}" y1="${o.Y}" x2="${o.X}" y2="${o.Y-300}" stroke="#2a1a10" stroke-width="8"/><path d="M${o.X},${o.Y-300} Q${o.X+60},${o.Y-310+w} ${o.X+130},${o.Y-296} L${o.X+130},${o.Y-220} Q${o.X+60},${o.Y-234+w} ${o.X},${o.Y-224}Z" fill="${o.color||'#8a1e1e'}"/>`},
};

// ---------- close-up templates (full frame) ----------
function closeFace(c,a){const t=c.lt,p=c.pal;const fem=a.female;const skin=a.skin||'#e0b496',hair=a.hair||'#2a1a12';const E=EXPR[a.expr]||EXPR.neutral;const open=(a.eyes==='closed'||a.expr==='dead'?0:a.eyes==='opening'?eo(prog(t,.8,1.6)):1)*Math.min(1.3,E.eye);const glow=a.eyes==='glow';const tear=a.tear?eo(prog(t,1.2,3.2)):0;const tilt=Math.sin(t*.8)*2;
 return `<g transform="translate(1220,560) rotate(${tilt})">
  <path d="M-300,-80 Q-320,-380 0,-400 Q320,-380 300,-80 L${fem?280:240},520 L${fem?-280:-240},520Z" fill="${hair}"/>
  <path d="M-190,-110 Q-200,-330 0,-340 Q200,-330 190,-110 Q190,60 120,140 Q60,${fem?190:210} 0,${fem?190:210} Q-60,${fem?190:210} -120,140 Q-190,60 -190,-110Z" fill="${skin}"/>
  <path d="M-190,-110 Q-180,60 -120,140 Q-60,190 0,190 L-20,-100Z" fill="#000" opacity=".12"/>
  <path d="M-200,-160 Q-170,-340 0,-344 Q160,-340 200,-200 Q100,-260 -20,-220 Q-120,-190 -200,-160Z" fill="${hair}"/>
  ${a.crown?`<g transform="translate(0,-330)"><polygon points="-150,0 150,0 160,-70 100,-36 60,-100 20,-40 0,-110 -20,-40 -60,-100 -100,-36 -160,-70" fill="#e0b84e"/><rect x="-150" y="-8" width="300" height="20" fill="#9a7426"/></g>`:''}
  ${[-1,1].map(s=>`<ellipse cx="${s*80}" cy="-50" rx="46" ry="${22*open+1}" fill="#f4ece0"/><circle cx="${s*80+6}" cy="-50" r="${Math.min(16,22*open)}" fill="${glow?p.accent:'#2a1a12'}"/>${glow?`<circle cx="${s*80+6}" cy="-50" r="60" fill="url(#${p.glow})" opacity=".6"/>`:''}<path d="M${s*80-50*s},${-84+(s>0?E.bf:E.bf)*-1.4} L${s*80+50*s},${-84+E.bb*-1.4+ (E.bf-E.bb)*0}" stroke="${hair}" stroke-width="10" fill="none" transform="rotate(${s*(E.bf*1.2)} ${s*80} -84)"/>${E.eye<.3?`<path d="M${s*80-44},-50 Q${s*80},-40 ${s*80+44},-50" stroke="#2a1a12" stroke-width="5" fill="none"/>`:''}`).join('')}
  ${E.shadow?`<rect x="-200" y="-120" width="400" height="110" fill="#000" opacity="${E.shadow}"/>`:''}${E.sweat?`<path d="M150,-140 q-10,18 0,26 q10,-8 0,-26Z" fill="#dff2ff" opacity=".8"/>`:''}
  <path d="M-10,0 Q8,40 -14,60" stroke="#000" stroke-opacity=".25" stroke-width="5" fill="none"/>
  ${a.expr?`<g transform="translate(0,${fem?100:110}) scale(4)">${mouthSVG(E.mouth,0,0,10,fem?'#a05a50':'#5a2e24')}</g>`:`<path d="M-40,${fem?100:110} Q0,${fem?92:104} 40,${fem?100:110}" stroke="${fem?'#a05a50':'#5a2e24'}" stroke-width="7" fill="none"/>`}
  ${E.tears&&!a.tear?`<path d="M86,-30 q4,90 0,150" stroke="#d8f0ff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".9"/><path d="M-74,-30 q-4,90 0,150" stroke="#d8f0ff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".9"/>`:''}
  ${tear?`<path d="M86,-30 q4,${80*tear} 0,${140*tear}" stroke="#d8f0ff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".9"/>`:''}
  ${c.pal.rim?`<path d="M190,-110 Q190,60 120,140" stroke="${c.pal.rim}" stroke-width="5" fill="none" opacity=".6"/>`:''}
 </g>`}
function closeEyes(c,a){const t=c.lt,p=c.pal;const open=a.eyes==='closed'?0:a.eyes==='opening'?eo(prog(t,1,1.6)):1;const glow=a.eyes==='glow'||a.glow||a.eyeGlow;
 return `<g transform="translate(1180,620)"><path d="M-460,-60 Q0,-260 460,-60 Q0,200 -460,-60Z" fill="${a.skin||'#c99a78'}"/>${[-1,1].map(s=>`<ellipse cx="${s*200}" cy="-40" rx="150" ry="${70*open+2}" fill="#f0ece4"/><circle cx="${s*200+10}" cy="-40" r="${Math.min(52,70*open)}" fill="${glow?(a.eyeGlow||p.accent):'#3a2a1a'}"/><circle cx="${s*200+10}" cy="-40" r="${Math.min(18,30*open)}" fill="#04120c"/><path d="M${s*200-160},-${110+open*14} Q${s*200},-${170+open*20} ${s*200+160},-${110+open*14}" stroke="${a.hair||'#2a1a12'}" stroke-width="12" fill="none"/>`).join('')}</g>${glow?`<rect width="1920" height="1080" fill="${p.accent}" opacity="${open*.06}"/>`:''}`}
function closeHand(c,a){const t=c.lt;const g=eo(prog(t,.6,1.6)),lift=eo(prog(t,1.8,3.2));const item=a.holds||'sword';
 return `<g transform="translate(1200,${760-lift*80}) rotate(${-90+lift*60})">${item==='sword'?sword(0,0,0,1.3,lift*.3):`<rect x="-8" y="-500" width="16" height="700" fill="#4a3220"/>`}</g><g transform="translate(${lerp(1600,1220,g)},${lerp(980,770-lift*80,g)}) rotate(${lerp(-30,0,g)})"><path d="M-40,-30 Q-80,0 -60,40 L60,50 Q90,10 60,-30Z" fill="${a.skin||'#c99a78'}"/>${[0,1,2,3].map(i=>`<path d="M${-40+i*28},-30 q-6,-40 4,-56" stroke="${a.skin||'#c99a78'}" stroke-width="18" stroke-linecap="round" fill="none"/>`).join('')}<path d="M60,40 L260,140 L240,190 L40,80Z" fill="${a.sleeve||'#3a2a2e'}"/></g>`}

// ---------- roles (original archetypes) ----------
const ROLES={
 king:o=>king(o), queen:o=>lady(Object.assign({tiara:true},o)), lady:o=>lady(o), general:o=>general(o),
 knight:o=>person(Object.assign({body:'#5a626a',plate:'#8a929a',sleeve:'#5a626a',pauldron:'#8a929a',bracer:'#8a929a',legs:'#5a626a',greave:'#8a929a',boot:'#2a2a2e',helm:'#8a929a',plume:'#8a1e1e',glove:'#5a626a'},o)),
 warrior:o=>person(Object.assign({body:'#4a3a2a',plate:'#7a6a4a',sleeve:'#3a2a1a',pauldron:'#7a6a4a',bracer:'#6a5a3a',legs:'#2a2018',boot:'#1a120c',cape:'#3a2a1a',capeD:'#2a1a10'},o)),
 soldier:o=>peasant(Object.assign({body:'#4a4a52',sleeve:'#3a3a42',helm:'#7a828a',plume:'#5a1a1e',spear:true},o)),
 rider:o=>rider(o), hooded:o=>hood(o), peasant:o=>peasant(o), huntress:o=>huntress(o),
 scholar:o=>person(Object.assign({body:'#3a3a5a',sleeve:'#2a2a4a',legs:'#2a2a3a',cloakCol:'#5a5a7a',beard:true,hair:'#6a6a6a',belt:'#8a7a4a'},o)),
 elder:o=>peasant(Object.assign({beard:true,hair:'#a8a8a8',body:'#5a4a3a'},o)),
 child:o=>peasant(Object.assign({body:'#7a5a3a',hair:'#3a2a1a'},o,{s:(o.s||1)*.62})),
 assassin:o=>person(Object.assign({body:'#140608',sleeve:'#100406',legs:'#0a0304',skin:'#1a0a0a',hair:'#0a0202',cape:'#0a0204',capeD:'#060102'},o)),
};

// ---------- actions ----------
// each: (st, p, lt, act, A, c) ; p = eased progress of this action (persists at 1 after it ends)
const ACTIONS={
 idle(){},
 walk_in(st,p,lt,a,A,c){const from=a.from||(A.facing==='left'?'right':'left');const sx=from==='left'?-260:2180;st.X=lerp(sx,st.X0,p);if(p<1)st.walk=a.speed||1},
 walk_out(st,p,lt,a,A,c){const to=a.to||(st.flip?'left':'right');const ex=to==='left'?-300:2220;st.X=lerp(st.X0,ex,p);if(p<1&&p>0)st.walk=a.speed||1;if(to==='left'&&!A.flipLock)st.flip=true;if(to==='right'&&!A.flipLock)st.flip=false},
 move_to(st,p,lt,a){const tx=a.x*1920;st.X=lerp(st.Xprev??st.X0,tx,p);if(p<1&&p>0)st.walk=a.speed||1;if(p>=1)st.Xprev=tx},
 run(st,p,lt,a,A,c){ACTIONS.walk_in(st,p,lt,Object.assign({speed:2.2},a),A,c);st.walkAmp=1.3},
 turn(st,p){if(p>=.5)st.flip=!st.flip0},
 kneel(st,p){st.pose=mixPose(st.pose,poseKneel(1),p)},
 rise(st,p,lt){st.pose=mixPose(st.pose,poseIdle(lt,st.seed),p)},
 sit(st,p){st.pose=mixPose(st.pose,poseSit(),p)},
 reach(st,p){st.pose=mixPose(st.pose,{rs:-92,re:-6,ls:-30,lean:8,head:-6},p)},
 reach_both(st,p){st.pose=mixPose(st.pose,{rs:-95,re:-8,ls:-85,le:-8,lean:10,head:-8},p)},
 point(st,p){st.pose=mixPose(st.pose,{rs:-96,re:0,head:-4},p)},
 raise_arms(st,p){st.pose=mixPose(st.pose,{rs:-150,re:-10,ls:-140,le:-10,head:-12},p)},
 raise_item(st,p){st.pose=mixPose(st.pose,{rs:-160,re:-8,ls:-150,le:-8,head:-14},p)},
 thrust(st,p){st.pose=mixPose(st.pose,{rs:-88,re:-4,ls:-80,le:-10,lean:14,rt:-24,rk:14,lt:22,lk:10},p);st.dX=(st.dX||0)+40*p},
 slash(st,p){st.pose=mixPose(st.pose,{rs:lerp(150,-50,p),re:lerp(-60,-10,p),lean:lerp(-8,12,p)},Math.min(1,p*3))},
 block(st,p){st.pose=mixPose(st.pose,{rs:-110,re:-85,ls:-60,le:-70,lean:-6},p)},
 throw(st,p){st.pose=mixPose(st.pose,{rs:lerp(140,-110,p),re:lerp(-60,-10,p),lean:lerp(-10,14,p),rt:-24,lt:20},1)},
 fall_back(st,p){st.rot=-80*p;st.pose=mixPose(st.pose,{rs:-140,ls:-120,head:-24,lean:-8},p);st.dY=(st.dY||0)},
 fall_forward(st,p){st.rot=80*p;st.pose=mixPose(st.pose,{rs:-60,ls:-50,head:20},p)},
 collapse(st,p){st.pose=mixPose(st.pose,Object.assign(poseKneel(1),{lean:40,head:30,rs:-20,ls:-10}),p)},
 lean_to(st,p){st.pose=mixPose(st.pose,{lean:8,head:12,rs:-30,re:-30},p)},
 hug(st,p){st.pose=mixPose(st.pose,{lean:10,head:14,rs:-80,re:-60,ls:-70,le:-60},p);st.dX=(st.dX||0)+50*p},
 carry(st,p){st.pose=mixPose(st.pose,{rs:-75,re:-45,ls:-65,le:-50,head:8},p);st.carry=true},
 struggle(st,p,lt){const k=1-.5*p;st.pose=mixPose(st.pose,{rs:-80+Math.sin(lt*9)*40*k,re:-40+Math.sin(lt*7)*30*k,ls:-100+Math.sin(lt*8+1)*40*k,lean:Math.sin(lt*6)*10*k,head:-10+Math.sin(lt*5)*14*k},1)},
 bow(st,p){st.pose=mixPose(st.pose,{lean:24,head:20,rs:-10,ls:-10},p)},
 cry(st,p,lt){st.pose=mixPose(st.pose,{head:22,lean:12+Math.sin(lt*7)*2,rs:-130,re:-110,ls:-120,le:-110},p)},
 tremble(st,p,lt){st.dX=(st.dX||0)+Math.sin(lt*40)*3*p},
 look_up(st,p){st.pose=mixPose(st.pose,{head:-18},p)},
 look_down(st,p){st.pose=mixPose(st.pose,{head:18},p)},
 nod(st,p,lt){st.pose=mixPose(st.pose,{head:Math.sin(lt*4)*10},1);st.nod=true},
 talk(st,p,lt){st.pose=mixPose(st.pose,{rs:-40+Math.sin(lt*3)*20,re:-40,head:Math.sin(lt*2)*4},1)},
 clap(st,p,lt){const k=Math.abs(Math.sin(lt*7));st.pose=mixPose(st.pose,{rs:-80-k*30,re:-60,ls:-70-k*30,le:-60},1)},
 sew(st,p,lt){st.pose=mixPose(st.pose,{rs:-60+Math.sin(lt*3)*18,re:-50+Math.sin(lt*3+1)*25,ls:-40,le:-50,head:10,lean:6},1)},
 rise_from(st,p){st.dY=(st.dY||0)+(1-p)*560;st.clipFloor=true},
 float(st,p,lt){st.dY=(st.dY||0)-30-Math.sin(lt*1.2)*18;st.ghost=true},
 fade_in(st,p){st.op=Math.min(st.op,p)},
 fade_out(st,p){st.op=Math.min(st.op,1-p)},
 dissolve(st,p){st.op=Math.min(st.op,1-p);st.dissolve=p},
 shake_fist(st,p,lt){st.pose=mixPose(st.pose,{rs:-140+Math.sin(lt*10)*12,re:-60},1)},
 heroic(st,p){st.pose=mixPose(st.pose,{rt:-22,rk:6,lt:24,lk:6,lean:-6,head:-12,rs:-20,re:-20,ls:30,le:-30},p)},
 lean_pain(st,p,lt){st.pose=mixPose(st.pose,{lean:26+Math.sin(lt*8)*2,head:24,rs:-100,re:-90,ls:-90,le:-100,rt:-14,rk:24,lt:18,lk:20},p)},
 crouch(st,p){st.pose=mixPose(st.pose,{rt:-50,rk:80,lt:30,lk:70,bob:70,lean:20,head:-6,rs:-40,ls:-20},p)},
 arms_spread(st,p){st.pose=mixPose(st.pose,{rs:-120,re:10,ls:-110,le:10,head:-16,lean:-8},p)},
 look_back(st,p){st.pose=mixPose(st.pose,{head:-26,lean:-4},p)},
 roar(st,p,lt){st.pose=mixPose(st.pose,{head:-26,lean:-10,rs:-140+Math.sin(lt*12)*6,ls:-130,re:-20,le:-20,mouth:6},p)},
 // rider / hooded specific
 ride(st,p){st.gait=1}, gallop(st,p,lt,a,A,c){st.gait=2;if(a.cross){const from=a.from||'left';st.X=from==='left'?lerp(-500,2400,p):lerp(2400,-500,p)}},
 rear(st,p){st.rear=Math.sin(Math.PI*Math.min(1,p))*.9},
 raise_hand(st,p){st.armA=lerp(-30,-150,p)},
};

// ---------- actor drawing ----------
function drawActor(A,c,camS,camDY,qa){
 A=withLook(A);const lt=c.lt;const role=A.role||'peasant';
 const st={X0:(A.x!=null?A.x:.5)*1920,X:(A.x!=null?A.x:.5)*1920,flip:A.facing==='left',flip0:A.facing==='left',pose:poseIdle(lt,A.seed||A.x*13||0),seed:A.seed||0,walk:0,rot:0,op:1,dX:0,dY:0};
 st.expr=A.expr||null;const AUTOEXPR={cry:'cry',roar:'shout',lean_pain:'pain',fall_back:'shock',fall_forward:'shock',thrust:'determined',slash:'determined',struggle:'pain',tremble:'fear',collapse:'pain',heroic:'determined',shake_fist:'rage'};
 (A.actions||[]).slice().sort((a,b)=>(a.t?a.t[0]:0)-(b.t?b.t[0]:0)).forEach(a=>{const t0=a.t?a.t[0]:0,t1=a.t?a.t[1]:t0+1;if(lt<t0)return;const p=eo(prog(lt,t0,t1));
  if(a.do==='expr'){st.expr=a.to;return}
  if(AUTOEXPR[a.do]&&A.autoExpr!==false)st.expr=AUTOEXPR[a.do];
  const f=ACTIONS[a.do];if(f)f(st,p,lt,a,A,c)});
 const s=(A.scale||camS)*(role==='rider'?.7:1);const Y=c.floorY+camDY+(A.dy||0)+st.dY;const X=st.X+st.dX;
 const base=Object.assign({},A.costume||{},{x:X,y:Y,s,flip:st.flip,rim:(A.costume&&A.costume.rim!==undefined)?A.costume.rim:c.pal.rim,seed:A.seed});
 if(A.holds==='sword'){base.sword=true;base.swordRot=90-((st.pose.rs||0)+(st.pose.re||0))}
 if(A.holds==='sword_down'){base.sword=true}
 if(A.holds==='spear')base.spear=true; if(A.holds==='lamp')base.lamp=true; if(A.holds==='crossbow')base.crossbow=true;
 if(A.holds==='weapon'||WEAPONS.includes(A.holds)){base.weapon=A.holds==='weapon'?(base.weapon||'greatsword'):A.holds}
 if(A.holds==='torch')base.handR=`<circle cy="-10" r="60" fill="url(#lampGlow)"/><path d="M0,-50 Q10,-20 0,0 Q-10,-20 0,-50Z" fill="#ffb050"/>`;
 if(A.eyesClosed)base.eyesClosed=true; if(st.expr)base.expr=st.expr; if(A.crownOn&&lt>=A.crownOn)base.crown=true;
 let svg;
 if(role==='rider'){svg=rider(Object.assign(base,{gait:st.gait||0,rear:st.rear||0,point:st.pose.rs<-90}))}
 else if(role==='hooded'){svg=hood(Object.assign(base,{walk:st.walk,nod:st.nod,armA:st.armA,lamp:A.holds==='lamp',scroll:A.holds==='scroll',col:(A.costume||{}).col||'#3a3a40',colD:(A.costume||{}).colD||'#2a2a30'}))}
 else{base.pose=st.walk?Object.assign(poseWalk(lt,st.walk,st.seed,st.walkAmp||1),{}):st.pose;svg=(ROLES[role]||ROLES.peasant)(base)}
 if(st.carry){svg+=`<g transform="translate(${X+(st.flip?-1:1)*95*s},${Y-300*s}) scale(${st.flip?-s:s},${s})"><path d="M-60,0 Q40,24 170,8 L176,40 Q40,62 -60,40Z" fill="#9a9488"/><ellipse cx="-70" cy="10" rx="26" ry="22" fill="#8a847a"/></g>`}
 if(st.rot){const r=st.flip?-st.rot:st.rot;svg=`<g transform="rotate(${r.toFixed(1)} ${X} ${Y})">${svg}</g>`}
 if(st.ghost||A.ghost)svg=ghostly(svg,.5);
 if(A.silhouette)svg=`<g filter="url(#silF)">${svg}</g>`;
 if(st.clipFloor){svg=`<g clip-path="url(#floorClip${c.i})">${svg}</g>`}
 if(st.op<1)svg=`<g opacity="${st.op.toFixed(3)}">${svg}</g>`;
 if(st.dissolve>0&&st.dissolve<1){const r=rng(5);let pts='';for(let i=0;i<120;i++){const x0=X+(r()-.5)*200*s,y0=Y-r()*520*s,a2=r()*6.28,sp=200+r()*500;pts+=`<circle cx="${x0+Math.cos(a2)*sp*st.dissolve+st.dissolve*150}" cy="${y0+Math.sin(a2)*sp*st.dissolve-st.dissolve*200}" r="${2+r()*5}" fill="${c.pal.light}" opacity="${(1-st.dissolve*.8)*(.5+r()*.5)}"/>`}svg+=pts}
 // QA: approximate head box
 const kneelDrop=(st.pose.bob||0)*s;const headY=Y+kneelDrop-500*s;qa.push({id:A.id||role,x:X,y:headY,h:(role==='rider'?720:540)*s,rot:st.rot});
 return {svg,X,Y,s,st};
}

// ---------- fx ----------
function parseFx(list){return (list||[]).map(f=>{if(typeof f==='object')return f;const [nameT,param]=f.split(':');const [name,t]=nameT.split('@');return {name,t:t!=null?parseFloat(t):null,param}})}

// ---------- events: sound + impact visuals derived from the storyboard ----------
// each event: {t, snd, vis:[shake|punch|impactframe|sparks|dust|speedlines|flashsmall], amp, ax (actor), side}
function deriveEvents(sh){
 const ev=[],loops=[];if(sh.autofx===false&&sh.autosfx===false)return {ev,loops};
 const add=(t,snd,vis,extra)=>ev.push(Object.assign({t,snd,vis:vis||[]},extra||{}));
 (sh.actors||[]).forEach((A,ai)=>{(A.actions||[]).forEach(a=>{const t0=a.t?a.t[0]:0,t1=a.t?a.t[1]:t0+1,d=a.do;
  const ex={ax:ai};
  if(['walk_in','walk_out','move_to'].includes(d))loops.push({a:t0,b:t1,snd:A.role==='rider'?'hooves':'footsteps',gain:.7});
  else if(d==='run')loops.push({a:t0,b:t1,snd:'footsteps',gain:.9});
  else if(d==='gallop'||d==='ride')loops.push({a:t0,b:t1,snd:'hooves',gain:d==='gallop'?1:.6});
  else if(d==='thrust'){add(t0,'swing');add(t1,'sword_hit',['shake','punch','sparks','flashsmall'],Object.assign({amp:14},ex))}
  else if(d==='slash'){add(t0+.02,'heavy_swing',['speedlines']);add(t1,'sword_hit',['shake','punch','sparks'],Object.assign({amp:16},ex))}
  else if(d==='block'){add(t0+(t1-t0)*.5,'clash',['sparks','shake','flashsmall'],Object.assign({amp:9},ex))}
  else if(d==='throw')add(t0+(t1-t0)*.5,'whoosh');
  else if(['fall_back','fall_forward','collapse'].includes(d)&&t1-t0>.3)add(t1-.05,'body_fall',['dust','shake'],Object.assign({amp:8},ex));
  else if(d==='kneel')add(t0+(t1-t0)*.7,'kneel',['dust'],ex);
  else if(d==='roar'){add(t0,'roar',['punch','shake','speedlines'],{amp:12});}
  else if(d==='heroic')add(t0,'cloth');
  else if(d==='arms_spread')add(t0,'riser');
  else if(d==='rise_from')add(t0,'stone_grind');
  else if(d==='dissolve')add(t0,'sparkle');
  else if(d==='tremble')add(t0,'heartbeat');
  else if(d==='clap')loops.push({a:t0,b:t1,snd:'cheer',gain:.6});
  else if(d==='hug'||d==='lean_to')add(t0,'cloth');
  else if(d==='rear')add(t0,'hit',['shake'],{amp:6});
 })});
 parseFx(sh.fx).forEach(f=>{const t=f.t||0;
  if(f.name==='impact')add(t,'hit',['shake','punch','impactframe'],{amp:18});
  else if(f.name==='slash')add(t,'heavy_swing');
  else if(f.name==='ring')add(t,'energy_burst',['shake','punch'],{amp:14});
  else if(f.name==='shockwave')add(t,'explosion',['shake','punch','impactframe','speedlines'],{amp:24});
  else if(f.name==='bolt'||f.name==='lightning')add(t,'thunder',['shake'],{amp:10});
  else if(f.name==='flash')add(t,'whoosh');
  else if(f.name==='beam'){add(0,'riser');loops.push({a:0,b:-1,snd:'beam',gain:.8})}
  else if(f.name==='portal'||f.name==='vortex')loops.push({a:0,b:-1,snd:'portal',gain:.8});
  else if(f.name==='tornado')loops.push({a:0,b:-1,snd:'wind',gain:.9});
  else if(f.name==='runes')add(.4,'chime');
  else if(f.name==='meteors'){[.6,1.6,2.6,3.6].forEach(x=>add(x,'fireball'))}
  else if(f.name==='firefloor')loops.push({a:0,b:-1,snd:'fire',gain:1});
  else if(f.name==='arrows')loops.push({a:0,b:-1,snd:'arrows',gain:.8});
  else if(f.name==='punch')add(t,null,['punch'],{amp:f.param?+f.param:1});
  else if(f.name==='impactframe')add(t,null,['impactframe']);
  else if(f.name==='speedlines')add(t,null,['speedlines']);
  else if(f.name==='sparks')add(t,'clash',['sparks'],{x:f.param?+f.param:.5});
  else if(f.name==='dust')add(t,null,['dust'],{x:f.param?+f.param:.5});
 });
 const W=(sh.scene&&sh.scene.weather)||'',P=(sh.scene&&sh.scene.preset)||'';
 if(W.includes('rain'))loops.push({a:0,b:-1,snd:'rain',gain:1});
 if(W.includes('wind'))loops.push({a:0,b:-1,snd:'wind',gain:.8});
 if(W.includes('mist')||W.includes('snow')||['cliff','snow','tomb','ruins'].includes(P))loops.push({a:0,b:-1,snd:'wind',gain:.8});
 if(W.includes('embers')||P==='forge'||P==='battlefield')loops.push({a:0,b:-1,snd:'fire',gain:.7});
 if(P==='arena'||(sh.crowd&&sh.crowd.kind==='cheer'))loops.push({a:0,b:-1,snd:'cheer',gain:.7});
 if(sh.crowd&&sh.crowd.kind==='army')loops.push({a:0,b:-1,snd:'march',gain:.9});
 if(P==='underwater')loops.push({a:0,b:-1,snd:'portal',gain:.4});
 (sh.props||[]).forEach(p=>{
  if(p.type==='coins')add(.2,'coins');else if(p.type==='letter'||p.type==='scroll')add(p.t||.3,'paper');
  else if(p.type==='door'&&p.close)add(p.close[1],'door',['shake'],{amp:5});
  else if(p.type==='crown'&&p.fall)add(p.fall[1],'metal_clink');
  else if(p.type==='coffin'&&p.open)add(p.open[0],'stone_grind');
  else if(p.type==='chest'&&p.open)add(p.open[0],'creak');
 });
 if(sh.namecard)add(sh.namecard.t!=null?sh.namecard.t:.8,'chime',[],{gain:.5});
 if(sh.autofx===false)ev.forEach(e=>e.vis=[]);
 if(sh.autosfx===false)ev.forEach(e=>e.snd=null),loops.length=0;
 return {ev,loops};
}
function impactVisuals(lt,evs,c,actorPos){let zoom=0,shk=0,over='';
 evs.forEach(e=>{const d=lt-e.t;if(d<0||d>1.2)return;const amp=e.amp||10;
  if(e.vis.includes('shake'))shk+=shake(lt,e.t,amp);
  if(e.vis.includes('punch'))zoom+=0.07*(e.amp&&e.amp<5?e.amp:1)*Math.exp(-d*7)*Math.min(1,d*30);
  let px=960,py=560;const ap=actorPos[e.ax];if(e.x!=null)px=e.x*1920;else if(ap){px=ap.X+(ap.flip?-1:1)*230*ap.s;py=ap.Y-330*ap.s}
  if(e.vis.includes('impactframe')&&d<.08)over+=`<rect x="-60" y="-60" width="2040" height="1200" fill="#fff" style="mix-blend-mode:difference"/>`;
  if(e.vis.includes('flashsmall')&&d<.25)over+=`<rect x="-60" y="-60" width="2040" height="1200" fill="#fff" opacity="${(.35*(1-d/.25)).toFixed(2)}"/>`;
  if(e.vis.includes('sparks')&&d<.7){const r=rng(Math.floor(e.t*100));let sp='';for(let k=0;k<26;k++){const a=r()*Math.PI*2,v=300+r()*700,L=20+r()*40;const x=px+Math.cos(a)*v*d,y=py+Math.sin(a)*v*d+400*d*d;sp+=`<line x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${(x-Math.cos(a)*L).toFixed(0)}" y2="${(y-Math.sin(a)*L).toFixed(0)}" stroke="${k%3?'#ffe08a':'#fff'}" stroke-width="4" stroke-linecap="round"/>`}
   over+=`<g style="mix-blend-mode:screen" opacity="${(1-d/.7).toFixed(2)}"><circle cx="${px}" cy="${py}" r="${60+d*200}" fill="#fff2c0" opacity="${(.5*(1-d/.3)>0?.5*(1-d/.3):0).toFixed(2)}"/>${sp}</g>`}
  if(e.vis.includes('dust')&&d<1.1){const fy=ap?ap.Y:c.floorY;const fx=e.x!=null?e.x*1920:(ap?ap.X:960);let du='';for(let k=0;k<9;k++){const dir=k<4.5?-1:1,off=(k%5)*40;du+=`<ellipse cx="${(fx+dir*(40+off+d*260)).toFixed(0)}" cy="${(fy-10-d*60-(k%3)*14).toFixed(0)}" rx="${(40+d*90).toFixed(0)}" ry="${(18+d*30).toFixed(0)}" fill="#c8b8a0" opacity="${(.45*(1-d/1.1)).toFixed(2)}"/>`}over+=du}
  if(e.vis.includes('speedlines')&&d<.45){const r=rng(Math.floor(e.t*77));let sl='';for(let k=0;k<40;k++){const a=r()*Math.PI*2,r0=420+r()*200,r1=r0+300+r()*500;sl+=`<line x1="${(960+Math.cos(a)*r0).toFixed(0)}" y1="${(540+Math.sin(a)*r0).toFixed(0)}" x2="${(960+Math.cos(a)*r1).toFixed(0)}" y2="${(540+Math.sin(a)*r1).toFixed(0)}" stroke="#fff" stroke-width="${(2+r()*4).toFixed(1)}"/>`}over+=`<g opacity="${(.55*(1-d/.45)).toFixed(2)}">${sl}</g>`}
 });
 return {zoom,shk,over};
}

// ---------- shot builder ----------
const CAM={wide:{s:.55,dy:0},profile:{s:1,dy:0},two_profiles:{s:1,dy:0},full:{s:.9,dy:0},medium:{s:1.3,dy:170},close:{s:1.75,dy:420},ots:{s:1.0,dy:40}};
function shotFromData(sh,i,G){
 const pal=palOf(sh.scene&&sh.scene.palette||G.palette||'cold_blue');
 const sceneName=(sh.scene&&sh.scene.preset)||'void';
 const camName=(sh.camera&&sh.camera.shot)||'full';const angle=sh.camera&&sh.camera.angle;
 const fxs=parseFx(sh.fx);
 const entry={tag:[G.tag,'— '+(sh.location||'')],cap:parseCap(sh.caption||['','']),dur:sh.dur};
 if(sh.camera&&sh.camera.move){entry.pan={pan_left:[90,0],pan_right:[-90,0],tilt_up:[0,60],tilt_down:[0,-60],push_in:[0,0],still:[0,0]}[sh.camera.move]||null;if(!entry.pan)delete entry.pan}
 if(sh.fg)entry.fg=[sh.fg,pal.dark];
 const DE=deriveEvents(sh);entry.events=DE.ev;entry.loops=DE.loops;
 entry.trans=sh.transition||(sh.chapter?'ink':null);if(sh.transDur)entry.transDur=sh.transDur;
 entry.capStyle=sh.captionStyle||(sh.chapter?'none':null);entry.hook=!!sh.hook;
 entry.silences=parseFx(sh.fx).filter(f=>f.name==='silence').map(f=>[Math.max(0,(f.t||0)-(f.param?+f.param:.8)),f.t||0]);entry.loc=sh.location||'';entry.palName=(sh.scene&&sh.scene.palette)||G.palette;
 entry.draw=function(lt){
  const c={lt,pal,time:(sh.scene&&sh.scene.time)||'night',i,skyId:'sky'+i};
  const S=(SCENES_LIB[sceneName]||SCENES_LIB.void)(c);c.floorY=S.floorY;
  const qa=[];window.__QA=window.__QA||{};
  let camS=CAM[camName]?CAM[camName].s:.9,camDY=CAM[camName]?CAM[camName].dy:0;
  if(angle==='low'){camS*=1.08;camDY+=50}else if(angle==='high'){camS*=.9;camDY-=40}
  let shk=0;fxs.filter(f=>f.name==='shake').forEach(f=>shk+=shake(lt,f.t||0,f.param?+f.param:16));
  const actorPos=[];
  let out=XD+skyDef(c.skyId,pal)+`<defs><clipPath id="floorClip${i}"><rect x="-200" y="-200" width="2400" height="${c.floorY+200+(camDY)}"/></clipPath><filter id="silF"><feColorMatrix type="matrix" values="0 0 0 0 .02  0 0 0 0 .02  0 0 0 0 .03  0 0 0 1 0"/></filter></defs>`;
  out+=`@@WRAP@@`;
  if(sh.chapter){out+=chapterCard(c,sh.chapter);window.__QA[i]={cam:'chapter',actors:[],nprops:1,layers:1,acting:true};out=out.replace('@@WRAP@@','<g>')+'</g>';return out}
  if(['map','timeline','relations','dossier'].includes(camName)){out+=LORE[camName](c,sh.lore||{});qa.push({id:'lore',x:960,y:560,h:900,special:true});window.__QA[i]={cam:camName,actors:qa,nprops:1,layers:1,acting:true};
   const IV0=impactVisuals(lt,entry.events||[],c,[]);out=out.replace('@@WRAP@@',`<g transform="translate(${IV0.shk.toFixed(1)},0)">`)+'</g>'+IV0.over;return out}
  const special=['face','eyes','hand','profile','two_profiles','bust'].includes(camName);
  if(special){const a0=(sh.actors&&sh.actors[0])||{};const a=withLook(camName==='bust'&&!a0.holds?Object.assign({holds:'weapon'},a0):a0);const cs=Object.assign({},a.costume||{},a);const a2=sh.actors&&sh.actors[1]?withLook(sh.actors[1]):null;const b2=a2?Object.assign({},a2.costume||{},a2):null;
   out+=(sh.scene&&sh.scene.preset&&(camName.includes('profile')||camName==='bust'))?S.back:`<rect x="-60" y="-60" width="2040" height="1200" fill="${shade(pal.sky[1],.8)}"/><circle cx="1200" cy="560" r="640" fill="url(#${pal.glow})" opacity=".25"/>`;
   out+=camName==='bust'?bustShot(c,cs,sh):camName==='face'?closeFace(c,cs):camName==='eyes'?closeEyes(c,cs):camName==='hand'?closeHand(c,cs):camName==='profile'?closeProfile(c,cs):closeTwoProfiles(c,cs,b2);qa.push({id:'closeup',x:1220,y:560,h:900,special:true})}
  else{
   out+='@@RACK@@'+S.back;
   if(sh.dress!==false&&DRESSING[sceneName])out+=DRESSING[sceneName](c);
   if(sh.crowd)out+=crowd(lt,Object.assign({y:c.floorY-10},sh.crowd));
   out+='@@RACKEND@@';
   // props behind actors
   (sh.props||[]).filter(p=>!p.front).forEach(p=>{const f=PROPS_LIB[p.type];if(f)out+=f(Object.assign({X:(p.x!=null?p.x:.5)*1920,Y:p.y!=null?p.y*1080:c.floorY},p),c)});
   // actors (+ optional cast shadows)
   const acts=(sh.actors||[]).map((A,k)=>{
    let a=A;
    if(camName==='ots'&&k===0){a=Object.assign({},A,{scale:A.scale||2.2,dy:(A.dy||0)+600,x:A.x!=null?A.x:.12});}
    const r=drawActor(a,c,camS,camDY,qa);actorPos[k]={X:r.X,Y:r.Y,s:r.s,flip:r.st.flip};return r});
   if(fxs.some(f=>f.name==='shadows'))acts.forEach(r=>{out+=castShadow(r.svg.replace(/translate\([^)]*\)/,'translate(0,0)'),r.X-200,r.Y-60,1.4,1.2,-16,.55)});
   acts.forEach((r,k)=>{let svg=r.svg;if(camName==='ots'&&k===0)svg=`<g filter="url(#softBlur)">${svg}</g>`;out+=svg});
   (sh.props||[]).filter(p=>p.front).forEach(p=>{const f=PROPS_LIB[p.type];if(f)out+=f(Object.assign({X:(p.x!=null?p.x:.5)*1920,Y:p.y!=null?p.y*1080:c.floorY},p),c)});
   if(S.rays)out+=S.rays;
  }
  // monochrome grade (everything above becomes one hue; accents below stay vivid)
  const monoCol=sh.mono===false?null:(typeof sh.mono==='string'?sh.mono:MONO[(sh.scene&&sh.scene.palette)||G.palette]);
  if(monoCol)out+=monoGrade(monoCol,sh.monoStrength||.24);
  // decorative line layer
  if(sh.hud!==false&&!['face','eyes','hand'].includes(camName))out+=hudLayer(lt,i*13+5,pal.accent,sh.hud==='strong'?.55:.34);
  // recurring motif
  const MO=sh.motif===true?G.motif:sh.motif;if(MO)out+=motifLayer(lt,MO.name,MO.mode||'float',MO.color,i+3);
  // weather / fx
  const W=(sh.scene&&sh.scene.weather)||'';
  if(W.includes('rain'))out+=rain(lt,i*7+1,260,.35);
  if(W.includes('snow'))out+=rain(lt,i*7+2,180,.7,6,'#ffffff');
  if(W.includes('mist'))out+=mist(lt,i*7+3,10,700,320,pal.mist,.6,30);
  if(W.includes('embers'))out+=embers(lt,i*7+4,60,'#ffb060',.8);
  if(W.includes('petals'))out+=petals(lt,i*7+5,40,'#f3c2c8',.8);
  if(W.includes('wind'))out+=windStreaks(lt,i*7+8,22,pal.light||'#e8f4ff')+windLeaves(lt,i*7+9,22,'#d8a040');
  if(W.includes('dust'))out+=motes(lt,i*7+6,40,300,200,1400,800,pal.light,.4);
  fxs.forEach(f=>{const t0=f.t||0;
   if(f.name==='flash')out+=flash(lt,t0,f.param||'#fff',6);
   else if(f.name==='lightning'){const d=lt-t0;if(d>0&&d<.18)out+=`<polyline points="1500,0 1460,180 1520,200 1440,420" stroke="#eaf3ff" stroke-width="6" fill="none"/><rect width="1920" height="1080" fill="#cfe0ff" opacity=".28"/>`}
   else if(f.name==='shockwave'){const e=eo(prog(lt,t0,t0+2.5));if(lt>t0)out+=`<circle cx="960" cy="600" r="${80+e*1300}" fill="none" stroke="${pal.light}" stroke-width="${16*(1-e)+2}" opacity="${1-e}"/><circle cx="960" cy="600" r="${100+e*900}" fill="url(#${pal.glow})" opacity="${.8-e*.5}"/>`}
   else if(f.name==='lampcone')out+=lampCone(f.param?+f.param*1920:960,120,620,46,lt,pal.light,.18,i);
   else if(f.name==='godrays')out+=godrays(f.param?+f.param*1920:960,0,90,60,1500,10,pal.light,.1,lt);
   else if(f.name==='ravens')out+=ravens(lt,i,9,140,pal.dark);
   else if(f.name==='embers')out+=embers(lt,i+11,70,'#ffb060',.8);
   else if(f.name==='beam')out+=beam(f.param?+f.param*1920:960,lt,pal.light);
   else if(f.name==='ring')out+=energyRing(f.param?+f.param*1920:960,c.floorY,t0,lt,pal.light);
   else if(f.name==='slash')out+=slashArc(f.param?+f.param*1920:1100,560,t0,lt,pal.light);
   else if(f.name==='impact')out+=impactStar(f.param?+f.param*1920:1100,560,t0,lt,'#fff2c0');
   else if(f.name==='bokeh')out+=bokeh(lt,i+21,pal.light);
   else if(f.name==='arrows')out+=arrowVolley(lt,i+22,'#d8d0c0',f.param==='left'?-1:1);
   else if(f.name==='meteors')out+=meteors(lt,i+23);
   else if(f.name==='vortex')out+=vortex(f.param?+f.param*1920:960,480,lt,pal.accent);
   else if(f.name==='tornado')out+=tornado(f.param?+f.param*1920:1500,c.floorY||980,900,520,pal.light||'#e8f4ff',lt);
   else if(f.name==='firefloor')out+=fireFloor(lt,c.floorY+40);
   else if(f.name==='bolt')out+=lightning2(f.param?+f.param*1920:1400,t0,lt);
   else if(f.name==='fireflies')out+=fireflies(lt,i+24,40);
   else if(f.name==='runes')out+=runeCircle(f.param?+f.param*1920:960,c.floorY+40,420,lt,pal.accent,.7);
   else if(f.name==='portal')out+=portal(f.param?+f.param*1920:960,c.floorY,1,lt,pal.accent);
   else if(f.name==='planet')out+=planet(f.param?+f.param*1920:1520,240,110,lt,shade(pal.accent,.7),pal.accent);
   else if(f.name==='glow')out+=`<circle cx="${f.param?+f.param*1920:960}" cy="560" r="${300+Math.sin(lt*3)*30}" fill="url(#${pal.glow})" opacity=".6"/>`;
  });
  const IV=impactVisuals(lt,entry.events||[],c,actorPos);shk+=IV.shk;let z=1+IV.zoom;
  const dd=(entry.e-entry.s)||4,pp=eio(clamp(lt/dd));let mv=(sh.camera&&sh.camera.move)||null;
  if(!mv&&['medium','close'].includes(camName)&&(sh.actors||[]).some(a=>['sad','cry','shock','fear','rage','pain'].includes(a.expr)||(a.actions||[]).some(x=>['cry','tremble','lean_pain','roar'].includes(x.do))))mv='dolly_face';
  let cx=960,cy=540,rot=0,hx=0,hy=0;
  if(mv==='dolly_face'){const ap=actorPos[0];if(ap){cx=ap.X;cy=ap.Y-470*ap.s}z*=1+.22*pp}
  if(mv==='dutch')rot=-6*(.6+.4*pp);
  if(mv==='handheld'){hx=Math.sin(lt*1.7)*6+Math.sin(lt*3.1)*3;hy=Math.cos(lt*1.3)*5+Math.sin(lt*2.7)*2}
  if(mv==='crash_zoom'){z*=1+.35*eo(prog(lt,0,.35))}
  out=out.replace('@@WRAP@@',`<g transform="translate(${(shk+hx).toFixed(1)},${(shk*.5+hy).toFixed(1)}) translate(${cx.toFixed(0)} ${cy.toFixed(0)}) rotate(${rot.toFixed(2)}) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(0)} ${(-cy).toFixed(0)})">`);
  if(mv==='rack'){const bv=lerp(0,7,pp);out=out.replace('@@RACK@@',`<defs><filter id="rk${i}"><feGaussianBlur stdDeviation="${bv.toFixed(2)}"/></filter></defs><g filter="url(#rk${i})">`).replace('@@RACKEND@@','</g>')}else out=out.replace('@@RACK@@','').replace('@@RACKEND@@','');
  out+=`</g>`+IV.over;
  if(sh.custom&&typeof window[sh.custom]==='function')out+=window[sh.custom](lt,c);
  window.__QA[i]={cam:camName,actors:qa,nprops:(sh.props||[]).length,layers:fxs.length+(W?1:0)+(sh.fg?1:0),acting:(sh.actors||[]).some(a=>(a.actions||[]).length>0)};
  return out;
 };
 if(sh.namecard){const n=sh.namecard;const pos=n.pos||'bl';const nx=pos.endsWith('r')?1460:130,ny=pos.startsWith('t')?380:830;entry.over=lt=>nameCard(lt,n.x!=null?n.x*1920:nx,n.y!=null?n.y*1080:ny,n.name,n.en||'',n.sub||'',n.t!=null?n.t:.8)}
 return entry;
}
function fromStoryboard(SB){
 const G={tag:(SB.game||'')+(SB.character?' · '+SB.character:''),palette:SB.palette,motif:SB.motif};
 LOOKS.look=SB.look||null;LOOKS.cast=SB.cast||{};if(SB.look&&!LOOKS.cast.hero)LOOKS.cast.hero=SB.look;
 TG=G.tag;
 (SB.shots||[]).forEach((sh,k)=>{
  if(sh.draw&&typeof window[sh.draw]==='function'){ // fully custom shot (agent-written code)
   RAW.push({tag:[G.tag,'— '+(sh.location||'')],cap:parseCap(sh.caption||['','']),dur:sh.dur,fg:sh.fg?[sh.fg,'#050505']:undefined,draw:window[sh.draw],custom:true,trans:sh.transition,capStyle:sh.captionStyle,hook:!!sh.hook});
  } else RAW.push(shotFromData(sh,RAW.length,G));
 });
}

// 3/4-view half-body portrait (same drawing as the cover). Character on the right by default, facing the captions.
function bustShot(c,a,sh){const t=c.lt;const right=(sh.camera&&sh.camera.side)!=='left';const facingLeft=right?(a.facing!=='right'):(a.facing==='left');
 const push=1+eo(prog(t,0,6))*.04;const x0=right?760:160;
 const inner=coverBust({view:'34'},a,c.pal,a.weaponGlow||a.eyeGlow||c.pal.accent,t);
 return `<g transform="translate(${x0+540},${560}) scale(${push}) translate(${-540},${-560}) translate(0,-330) scale(.95)"><g ${facingLeft?'transform="translate(1080,0) scale(-1,1)"':''}>${inner}</g></g>`}
