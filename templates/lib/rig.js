// ===================== articulated character rig (original designs) =====================
var __T=0;
const R2D=180/Math.PI;
// ---------- poses ----------
function poseIdle(t,seed=0){return {lean:Math.sin(t*.7+seed)*1.2,head:Math.sin(t*.55+seed*2)*3,rs:5+Math.sin(t*1.1+seed)*3,re:-10+Math.sin(t*1.3+seed)*4,ls:-3+Math.sin(t*1.0+seed+1)*3,le:-8,rt:-2,rk:3,lt:3,lk:2,bob:0,breath:Math.sin(t*2.1+seed)}}
function poseWalk(t,sp=1,seed=0,amp=1){const f=t*sp*5.4+seed;const s=Math.sin(f),c=Math.cos(f);
  return {lean:3*amp,head:Math.sin(f*2)*1.5,rt:-26*s*amp,rk:(8+22*Math.max(0,Math.sin(f+1.4)))*amp,lt:26*s*amp,lk:(8+22*Math.max(0,Math.sin(f+1.4+Math.PI)))*amp,
    rs:-20*s*amp,re:-14-6*Math.max(0,-s),ls:20*s*amp,le:-14-6*Math.max(0,s),bob:-Math.abs(c)*7*amp,breath:0,walk:f}}
function poseKneel(k=1){return {lean:8*k,head:10*k,rt:-85*k,rk:85*k,lt:28*k,lk:75*k,rs:-20*k,re:-30*k,ls:10*k,le:-20*k,bob:118*k,breath:0}}
function poseSit(){return {lean:-2,head:0,rt:-88,rk:88,lt:-82,lk:84,rs:-30,re:-50,ls:-25,le:-40,bob:110,breath:0}}
function mixPose(a,b,k){const o={};for(const key in a)o[key]=(typeof a[key]==='number'&&typeof b[key]==='number')?lerp(a[key],b[key],k):a[key];for(const key in b)if(!(key in o))o[key]=b[key];return o}
function blinkAmt(t,seed){const p=(t+seed*1.37)%3.6;return p<.12?Math.sin(p/.12*Math.PI):0}

// ---------- limb drawing ----------
function legG(x,y,a1,a2,c){ // hip at (x,y)
  return `<g transform="translate(${x},${y}) rotate(${a1.toFixed(1)})"><polygon points="-18,0 18,0 15,124 -15,124" fill="${c.thigh}"/>${c.thighD?`<polygon points="-18,0 -4,0 -6,124 -15,124" fill="#000" opacity=".22"/>`:''}
   <g transform="translate(0,120) rotate(${a2.toFixed(1)})"><polygon points="-15,0 15,0 13,112 -12,112" fill="${c.shin}"/><polygon points="-15,0 -2,0 -3,112 -12,112" fill="#000" opacity=".2"/>${c.greave?`<polygon points="-16,10 16,10 14,90 -13,90" fill="${c.greave}"/><rect x="-16" y="10" width="32" height="6" fill="#000" opacity=".25"/>`:''}
   <polygon points="-15,104 17,104 38,124 -15,124" fill="${c.boot}"/><rect x="-15" y="118" width="54" height="6" fill="#000" opacity=".35"/></g></g>`}
function armG(x,y,a1,a2,c,hand=''){
  return `<g transform="translate(${x},${y}) rotate(${a1.toFixed(1)})"><polygon points="-15,0 15,0 13,126 -12,126" fill="${c.arm}"/><polygon points="-15,0 -1,0 -3,126 -12,126" fill="#000" opacity=".2"/><polygon points="4,8 13,8 11,70" fill="#fff" opacity=".08"/>${c.armRim?`<polygon points="8,0 15,0 13,126 7,126" fill="${c.armRim}" opacity=".5"/>`:''}
   ${c.metal?metalArmDeco():''}${c.tattoo?`<path d="M-4,16 Q6,50 -4,80 Q-10,100 2,120" stroke="${c.tattoo}" stroke-width="4" fill="none" opacity=".85"/>`:''}
   ${c.cuff?`<rect x="-14" y="112" width="28" height="12" fill="${c.cuff}"/>`:''}
   <g transform="translate(0,122) rotate(${a2.toFixed(1)})"><polygon points="-12,0 12,0 10,112 -10,112" fill="${c.fore||c.arm}"/>${c.metal?`<polygon points="3,4 10,4 8,108 2,108" fill="#fff" opacity=".35"/><line x1="-11" y1="56" x2="11" y2="56" stroke="#4a525a" stroke-width="2.5"/>`:''}${c.bracer?`<polygon points="-13,40 13,40 11,104 -11,104" fill="${c.bracer}"/>`:''}
    <g transform="translate(0,122)"><ellipse cx="0" cy="0" rx="12" ry="14" fill="${c.glove||c.skin}"/><ellipse cx="9" cy="-4" rx="5" ry="8" fill="${c.glove||c.skin}" transform="rotate(-30 9 -4)"/>${hand}</g></g></g>`}
function capePath(t,w,top,bot,len,seed,amp=1){ // cape hanging from shoulders, waving
  const k1=Math.sin(t*2.1+seed)*14*amp,k2=Math.sin(t*1.7+seed+1)*22*amp,k3=Math.sin(t*2.6+seed+2)*10*amp;
  return `M${top[0]},${top[1]} L${top[2]},${top[1]} Q${top[2]+20+k1},${top[1]+len*.5} ${bot[1]+k2},${top[1]+len} Q${(bot[0]+bot[1])/2+k3},${top[1]+len-18+k3} ${bot[0]-w+k2*1.2},${top[1]+len+8} Q${top[0]-30+k1},${top[1]+len*.5} ${top[0]},${top[1]}Z`}


// ---------- expressions ----------
// neutral sad cry rage shout shock fear smile pain determined cold dead
const EXPR={
 neutral:{bf:0,bb:0,eye:1,mouth:'flat'}, sad:{bf:-8,bb:3,eye:.6,mouth:'down'}, cry:{bf:-10,bb:4,eye:.15,mouth:'down',tears:1},
 rage:{bf:8,bb:-4,eye:.45,mouth:'grit',shadow:.25}, shout:{bf:9,bb:-4,eye:.55,mouth:'open'}, shock:{bf:-9,bb:-8,eye:1.5,mouth:'o'},
 fear:{bf:-9,bb:-2,eye:1.35,mouth:'o',sweat:1,shadow:.15}, smile:{bf:-2,bb:-2,eye:.7,mouth:'up'}, pain:{bf:-6,bb:5,eye:.2,mouth:'grit',sweat:1},
 determined:{bf:5,bb:-1,eye:.65,mouth:'flat'}, cold:{bf:3,bb:0,eye:.4,mouth:'flat',shadow:.3}, dead:{bf:0,bb:0,eye:0,mouth:'flat'}
};
function exprOf(c){return EXPR[c.expr]||EXPR.neutral}
// mouth at (x,y) facing right in profile; w = width
function mouthSVG(type,x,y,w,col='#4a2018'){
 if(type==='down')return `<path d="M${x-w},${y+2} Q${x},${y-4} ${x+w*.6},${y+3}" stroke="${col}" stroke-width="3" fill="none"/>`;
 if(type==='up')return `<path d="M${x-w},${y-2} Q${x},${y+5} ${x+w*.6},${y-3}" stroke="${col}" stroke-width="3" fill="none"/>`;
 if(type==='open')return `<path d="M${x-w},${y-3} Q${x},${y-6} ${x+w*.7},${y-4} L${x+w*.6},${y+9} Q${x},${y+12} ${x-w},${y+5}Z" fill="#2a0a08"/><path d="M${x-w+2},${y-2} L${x+w*.6},${y-3}" stroke="#f0e8e0" stroke-width="2.5"/>`;
 if(type==='o')return `<ellipse cx="${x}" cy="${y+2}" rx="${w*.35}" ry="${w*.45}" fill="#2a0a08"/>`;
 if(type==='grit')return `<rect x="${x-w}" y="${y-3}" width="${w*1.6}" height="6" rx="2" fill="#f0e8e0"/><path d="M${x-w},${y-3} L${x+w*.6},${y-3} M${x-w},${y+3} L${x+w*.6},${y+3}" stroke="${col}" stroke-width="2"/>`;
 return `<path d="M${x-w},${y} Q${x},${y+1} ${x+w*.6},${y-1}" stroke="${col}" stroke-width="2.5" fill="none" opacity=".7"/>`;
}
function tearsSVG(x,y,t,amt=1){if(!amt)return '';const k=(t*.6)%1;return `<path d="M${x},${y} q2,${18*amt} 0,${34*amt}" stroke="#cfeaff" stroke-width="3.5" stroke-linecap="round" fill="none" opacity=".9"/><circle cx="${x+1}" cy="${y+10+k*30}" r="3" fill="#e8f6ff" opacity="${1-k}"/>`}
function sweatSVG(x,y,t){return `<path d="M${x},${y} q-6,10 0,14 q6,-4 0,-14Z" fill="#dff2ff" opacity="${.6+.3*Math.sin(t*3)}"/>`}

// ---------- heads ----------
function headMale(c,t,bl){const E=exprOf(c);const eyeR=(c.expr==='dead'?0:3.2*(1-bl))+.4;
  return `${traitBack(c,t,0)}<rect x="-12" y="-6" width="26" height="22" fill="${c.skinD||c.skin}"/>
   <path d="M-26,-22 Q-28,-82 6,-86 Q44,-86 46,-46 L50,-24 L58,-18 L48,-12 L50,0 Q44,12 26,12 Q-14,12 -26,-22Z" fill="${c.skin}" ${c.rimA||''}/>
   <path d="M-26,-22 Q-14,12 10,12 L4,-22Z" fill="#000" opacity=".2"/>
   <ellipse cx="-4" cy="-32" rx="8" ry="12" fill="#000" opacity=".18"/>
   ${c.beard?`<path d="M-8,-10 Q10,18 46,2 L48,-6 Q30,4 12,-4Z" fill="${c.hair}" opacity=".85"/>`:''}
   ${(c.hairStyle==='bald'||c.hood)?'':`<path d="M-32,-24 Q-38,-92 8,-96 Q50,-94 50,-58 L30,-60 Q4,-56 0,-36 L-10,-12 L-34,-4Z" fill="${c.hair}"/>`}
   ${c.hairLong?`<path d="M-34,-30 Q-56,10 -40,${40+Math.sin(t*2)*4} L-20,0Z" fill="${c.hair}"/>`:''}
   <path d="M24,${-52+E.bb} L46,${-56+E.bf} L46,${-50+E.bf} L26,${-47+E.bb}Z" fill="${c.hair}"/>
   <ellipse cx="36" cy="-44" rx="6.5" ry="${(eyeR*E.eye).toFixed(2)}" fill="#f4ece0"/><circle cx="38" cy="-44" r="${Math.min(E.eye>1.2?1.8:2.6,eyeR*E.eye)}" fill="${c.eye||'#1a120c'}"/>${traitFront(c,t,0)}
   ${E.eye<.3?`<path d="M29,-44 Q36,-41 43,-44" stroke="#1a120c" stroke-width="2.5" fill="none"/>`:''}
   ${E.shadow?`<rect x="10" y="-62" width="44" height="26" fill="#000" opacity="${E.shadow}"/>`:''}
   ${E.tears||c.tear?tearsSVG(40,-40,t):''}${E.sweat?sweatSVG(-6,-60,t):''}
   <path d="M50,-38 L58,-18 L50,-14" stroke="#000" stroke-opacity=".25" stroke-width="2.5" fill="none"/>
   ${mouthSVG(c.expr?E.mouth:'flat',40,-2,8)}
   ${c.crown?`<g transform="translate(8,-86)"><polygon points="-38,4 38,4 40,-18 28,-8 18,-28 6,-10 -4,-30 -14,-12 -26,-26 -32,-6 -40,-18" fill="#d8b04a"/><rect x="-38" y="0" width="76" height="7" fill="#9a7426"/><circle cx="-4" cy="-4" r="4" fill="#2a8a6a"/></g>`:''}
   ${c.helm?`<path d="M-34,-30 Q-40,-100 8,-104 Q56,-100 56,-40 L58,-6 L28,-6 L28,-36 L56,-36" fill="${c.helm}"/><path d="M-34,-30 Q-40,-100 8,-104 Q56,-100 56,-40 L58,-6 L-30,-6Z" fill="${c.helm}"/><rect x="24" y="-44" width="34" height="6" fill="#111"/><path d="M-10,-100 Q-60,${-140+Math.sin(t*3)*6} -90,${-90+Math.sin(t*2.4)*8}" stroke="${c.plume||'#8a1e1e'}" stroke-width="16" stroke-linecap="round" fill="none"/>`:''}`}
function headFemale(c,t,bl,sway=0){const E=exprOf(c);const eyeR=(c.expr==='dead'?0:3*(1-bl))+.4;const hw=Math.sin(t*1.6+(c.seed||0))*6+sway;
  return `${traitBack(c,t,1)}${(c.ponytail||c.hairStyle==='ponytail')?`<path d="M-30,-70 Q${-80+hw},-50 ${-70+hw*1.6},${30+hw} Q${-56+hw},-20 -24,-50Z" fill="${c.hair}"/>`:(c.hairStyle==='short'||c.hairStyle==='highponytail'||c.hairStyle==='bun'||c.hairStyle==='topknot'||c.hairStyle==='braid')?`<path d="M-46,-8 Q-54,-90 2,-96 Q50,-92 50,-36 L40,6 L-36,6Z" fill="${c.hair}"/>`:`<path d="M-56,-8 Q-62,-92 2,-98 Q54,-94 54,-32 L${46+hw*.5},88 L26,68 L26,8 L-34,8 L${-40+hw},${78} L${-62+hw*1.4},${98}Z" fill="${c.hair}"/>`}
   <rect x="-10" y="-4" width="20" height="20" fill="${c.skinD||c.skin}"/>
   <path d="M-22,-20 Q-24,-76 4,-78 Q36,-78 38,-42 L42,-22 L48,-16 L40,-10 L40,0 Q34,10 20,10 Q-12,8 -22,-20Z" fill="${c.skin}" ${c.rimA||''}/>
   <path d="M-26,-32 Q-30,-86 4,-88 Q40,-88 42,-52 Q20,-62 -2,-50 L-14,-22Z" fill="${c.hair}"/>
   <path d="M-10,-82 Q20,-92 40,-64" stroke="#fff" stroke-opacity=".18" stroke-width="5" fill="none"/>
   <ellipse cx="31" cy="-42" rx="6" ry="${(eyeR*E.eye).toFixed(2)}" fill="#f8f0e8"/><circle cx="32" cy="-42" r="${Math.min(E.eye>1.2?1.7:2.4,eyeR*E.eye)}" fill="${c.eye||'#2a1a12'}"/>${traitFront(c,t,1)}
   ${E.eye<.3?`<path d="M25,-42 Q31,-39 37,-42" stroke="#2a1a12" stroke-width="2.5" fill="none"/>`:''}
   <path d="M22,${-50+E.bb} Q30,${-54+(E.bb+E.bf)/2} 38,${-50+E.bf}" stroke="${c.hair}" stroke-width="2.5" fill="none"/>
   ${E.shadow?`<rect x="8" y="-58" width="40" height="24" fill="#000" opacity="${E.shadow}"/>`:''}
   ${E.tears||c.tear?tearsSVG(34,-38,t):''}${E.sweat?sweatSVG(-4,-58,t):''}
   ${mouthSVG(c.expr?E.mouth:'flat',35,-4,6,'#a05a50')}<circle cx="26" cy="-22" r="7" fill="#e07a7a" opacity=".18"/>
   ${c.tiara?`<path d="M-24,-80 Q8,-96 40,-74" stroke="#e0c060" stroke-width="5" fill="none"/><circle cx="10" cy="-90" r="5" fill="#e0c060"/>`:''}
   ${c.veil?`<path d="M-50,-72 Q0,-112 50,-72 L80,240 L-90,240Z" fill="#fff" opacity=".25"/>`:''}`}

// ---------- universal humanoid ----------
// o: {x,y,s,flip,type,pose(obj|'walk'|'idle'), colours..., rim, crown, sword, spear, prop}
function person(o){
  o=Object.assign({skin:'#c99a78',hair:'#2a1a12',body:'#3a3a40',legs:'#1d222c'},o);const t=__T, seed=(o.seed!=null?o.seed:(o.x||0)*.013);
  let P=typeof o.pose==='object'?Object.assign(poseIdle(t,seed),o.pose):(o.walk?poseWalk(t,o.walk,seed,o.walkAmp||1):poseIdle(t,seed));
  if(o.arm!=null&&!(o.pose&&o.pose.rs!=null))P.rs=o.arm, P.re=o.elbow!=null?o.elbow:P.re;
  if(o.armB!=null)P.ls=o.armB; if(o.lean!=null)P.lean=o.lean; if(o.head!=null)P.head=o.head;
  const bl=o.eyesClosed?1:blinkAmt(t,seed);
  const c=o;const rimS=c.rim?`stroke="${c.rim}" stroke-width="3" stroke-opacity=".75"`:'';c.rimA=rimS;
  const br=1+(P.breath||0)*.012;
  const hipY=-240;
  const capeAmp=(o.wind!=null?o.wind:1)*(o.walk?1.6:1);
  const isF=o.female;
  const legC={thigh:c.legs||'#1d222c',thighD:1,shin:c.legs2||c.legs||'#1d222c',boot:c.boot||'#120f0d',greave:c.greave};
  const armC={arm:c.sleeve||c.body,fore:c.sleeve2||c.sleeve||c.body,skin:c.skin,glove:c.glove,cuff:c.cuff,bracer:c.bracer,armRim:c.rim,tattoo:c.tattoo};
  const armCb=Object.assign({},armC,{arm:c.sleeveB||shade(c.sleeve||c.body),fore:c.sleeveB||shade(c.sleeve2||c.sleeve||c.body),armRim:null});
  const MET={arm:c.metalCol||'#b8c2cc',fore:c.metalCol||'#b8c2cc',glove:shade(c.metalCol||'#b8c2cc',1.12)||'#d0d8e0',metal:1,bracer:null,cuff:null,tattoo:null};
  if(c.cyberArm===true||c.cyberArm==='front')Object.assign(armC,MET); if(c.cyberArm==='back')Object.assign(armCb,MET,{arm:shade(MET.arm,.8),fore:shade(MET.fore,.8)});
  let handR=o.handR||'',handL=o.handL||'';
  if(o.weapon&&WEAPONS.includes(o.weapon)){const a=(P.lean||0)+(P.rs||0)+(P.re||0);handR+=`<g transform="rotate(${(o.weaponRot!=null?o.weaponRot:weaponRot(o.weapon,a)).toFixed(1)})">${weaponSVG(o.weapon,o,t)}</g>`}
  else if(o.sword)handR+=`<g transform="rotate(${o.swordRot!=null?o.swordRot:80})">${sword(0,0,0,.95,o.swordGlow||0)}</g>`;
  if(o.spear){ // spear angle is solved in WORLD space so the tip always points forward/up, never back at the holder
    const a=(P.lean||0)+(P.rs||0)+(P.re||0);const cl=v=>Math.max(0,Math.min(1,v));
    let w=8; if(a<-25)w=lerp(8,92,cl((-a-25)/50)); else if(a>85)w=lerp(8,84,cl((a-85)/45));
    if(o.spearWorld!=null)w=o.spearWorld;
    const loc=o.spearRot!=null?o.spearRot:(w-a);
    handR+=`<g transform="rotate(${loc.toFixed(1)})"><rect x="-5" y="-420" width="10" height="620" fill="#4a3220"/><polygon points="-14,-420 0,-500 14,-420" fill="#c8c0b0"/><polygon points="-14,-420 0,-500 0,-420" fill="#fff" opacity=".3"/><rect x="-10" y="-424" width="20" height="10" fill="#b8913a"/>${o.pennant?`<path d="M5,-400 Q${40+Math.sin(t*5)*8},-390 ${80+Math.sin(t*4)*10},-380 L5,-360Z" fill="${o.pennant}"/>`:''}</g>`;}
  if(o.lamp)handL+=`<g transform="rotate(${-(P.ls+P.le)})"><line x1="0" y1="0" x2="0" y2="40" stroke="#3a3a30" stroke-width="3"/><g transform="rotate(${Math.sin(t*2.4)*8} 0 0)"><rect x="-16" y="40" width="32" height="44" rx="6" fill="#3a2a1a"/><rect x="-10" y="46" width="20" height="32" fill="#ffe0a0"/><circle cy="62" r="80" fill="url(#lampGlow)" opacity=".7"/></g></g>`;
  if(o.crossbow)handR+=`<g transform="rotate(-80)"><rect x="-6" y="-10" width="12" height="90" fill="#3a2a20"/><path d="M-50,60 Q0,40 50,60" stroke="#5a4a3a" stroke-width="8" fill="none"/></g>`;
  // body parts
  const capeTop=[-50,-424,42];
  let cape=c.cape?`<path d="${capePath(t,o.capeW||70,capeTop,[-100,70],o.capeLen||(isF?380:410),seed,capeAmp)}" fill="${c.capeD||c.cape}" ${rimS}/><path d="${capePath(t+.3,(o.capeW||70)*.6,[-40,-424,0],[-70,20],(o.capeLen||410)-20,seed+1,capeAmp)}" fill="#000" opacity=".22"/>`:'';
  if(c.sash)cape=`<g transform="rotate(${(P.lean*.6).toFixed(1)} 0 ${hipY})">${ribbon([-30,-214,-110,-230,-170,-180,-250+Math.sin(t*1.7+seed)*20,-150],12,shade(c.sash,.8),t,seed)}${ribbon([-30,-206,-100,-196,-150,-140,-210,-100+Math.sin(t*2+seed)*16],10,shade(c.sash,.65),t,seed+1.7)}</g>`+cape;
  let skirt='';
  if(isF&&!o.armored){const sw=(o.walk?Math.sin(P.walk||0)*14:0)+Math.sin(t*1.3+seed)*4*(o.wind||1)+(o.sway||0);
    skirt=`<path d="M-38,-320 L36,-320 Q${70+sw},-150 ${98+sw},0 L${-102+sw},0 Q-66,-150 -38,-320Z" fill="${c.dress}" ${rimS}/>
     <path d="M-38,-320 L-6,-320 L${-20+sw},0 L${-102+sw},0 Q-66,-150 -38,-320Z" fill="${c.dressD||shade(c.dress)}"/>
     <path d="M-20,-300 Q${-30+sw*.5},-150 ${-50+sw},-4 M10,-300 Q${20+sw*.6},-150 ${30+sw},-4 M30,-310 Q${60+sw*.7},-150 ${80+sw},-4" stroke="#000" stroke-opacity=".14" stroke-width="5" fill="none"/>
     <path d="M${-102+sw},0 L${98+sw},0 L${96+sw},-16 L${-99+sw},-16Z" fill="${c.trim||'#b8913a'}" opacity=".75"/>`;}
  const legs=(isF&&!o.armored)?'':[legG(-10,hipY,P.lt,P.lk,Object.assign({},legC,{thigh:shade(legC.thigh),shin:shade(legC.shin)})),legG(10,hipY,P.rt,P.rk,legC)];
  // torso
  let torso='';
  if(isF&&!o.armored){torso=`<polygon points="-34,-424 34,-424 40,-316 -40,-316" fill="${c.dress}" ${rimS}/><polygon points="-34,-424 -4,-424 -8,-316 -40,-316" fill="${c.dressD||shade(c.dress)}"/><polygon points="-40,-330 40,-330 42,-316 -42,-316" fill="${c.trim||'#b8913a'}"/><path d="M-26,-424 Q0,-396 26,-424" stroke="${c.trim||'#b8913a'}" stroke-width="4" fill="none"/>`}
  else if(o.armored){ // female general armour
    torso=`<polygon points="-46,-424 42,-424 48,-236 -52,-236" fill="${c.body}" ${rimS}/><path d="M-40,-410 Q0,-380 40,-410 L44,-300 Q0,-270 -46,-300Z" fill="${c.plate||'#a8783a'}"/><path d="M-30,-400 Q0,-376 32,-400" stroke="#fff" stroke-opacity=".3" stroke-width="4" fill="none"/>
     ${[0,1,2,3,4,5].map(i=>`<rect x="${-54+i*18}" y="-246" width="16" height="${74+Math.sin(t*2+i)*2}" fill="${i%2?c.plate||'#a8783a':c.body}"/>`).join('')}
     <rect x="-52" y="-256" width="104" height="14" fill="${c.trim||'#5a3a1a'}"/>`}
  else {torso=`<polygon points="-50,-424 46,-424 58,-200 -62,-200" fill="${c.body}" ${rimS}/><polygon points="-50,-424 -4,-424 -10,-200 -62,-200" fill="#000" opacity=".25"/>
     ${c.plate?`<path d="M-40,-410 Q4,-388 44,-410 L48,-290 Q4,-268 -46,-290Z" fill="${c.plate}"/><path d="M-30,-400 Q4,-382 36,-400" stroke="#fff" stroke-opacity=".35" stroke-width="4" fill="none"/>`:`<path d="M-40,-380 L40,-380 M-44,-330 L44,-330 M-48,-280 L48,-280" stroke="#000" stroke-opacity=".18" stroke-width="3"/><polygon points="14,-410 40,-414 50,-240 22,-250" fill="#fff" opacity=".07"/>`}
     <polygon points="-62,-222 58,-222 60,-206 -64,-206" fill="${c.belt||'#b8913a'}"/><rect x="-10" y="-226" width="20" height="24" rx="3" fill="#e0c060"/>
     ${c.cloakCol?`<polygon points="-58,-428 54,-428 30,-396 -36,-396" fill="${c.cloakCol}"/>`:''}`}
  if(o.facets!==false){torso+=`<polygon points="4,-424 44,-424 26,-300" fill="#fff" opacity=".1"/><polygon points="44,-424 56,-212 24,-280" fill="#fff" opacity=".05"/><polygon points="-48,-424 -18,-330 -60,-214" fill="#000" opacity=".2"/><polygon points="-18,-330 26,-300 -6,-214" fill="#000" opacity=".07"/>`;
   if(isF&&!o.armored){const sw2=(o.walk?Math.sin(P.walk||0)*14:0)+(o.sway||0);skirt+=`<polygon points="-4,-316 ${44+sw2},-4 ${4+sw2},-4" fill="#fff" opacity=".08"/><polygon points="20,-316 ${96+sw2},-4 ${60+sw2},-4" fill="#000" opacity=".1"/>`}
   if(cape){cape+=`<polygon points="-44,-420 ${-96+Math.sin(t*2.1+seed)*14},-20 ${-50+Math.sin(t*1.7+seed)*10},-20" fill="#000" opacity=".22"/><polygon points="-10,-420 ${-30+Math.sin(t*1.9+seed)*12},-24 ${10+Math.sin(t*2.3+seed)*10},-24" fill="#fff" opacity=".06"/>`}}
  if(c.chest==='wrap'&&!isF)torso+=`<path d="M-30,-424 L30,-424 L4,-350Z" fill="${c.skin}"/><path d="M-36,-424 L20,-214 M30,-424 L-30,-300" stroke="${c.trim||'#c8a24a'}" stroke-width="4" fill="none"/>`;
  if((c.sash||c.tassets)&&!isF){if(c.tassets)torso+=[0,1,2,3].map(i=>`<path d="M${-60+i*30},-210 L${-28+i*30},-210 L${-26+i*30+Math.sin(t*2+i)*2},-150 L${-58+i*30+Math.sin(t*2+i)*2},-150Z" fill="${i%2?c.tassets:shade(c.tassets,.82)}"/><path d="M${-60+i*30},-210 L${-28+i*30},-210" stroke="${c.trim||'#c8a24a'}" stroke-width="3"/>`).join('');
   if(c.sash)torso+=`<path d="M-64,-232 L60,-232 L62,-200 L-66,-200Z" fill="${c.sash}"/><path d="M-64,-224 L60,-224" stroke="#fff" stroke-opacity=".2" stroke-width="2"/><path d="M20,-232 L36,-232 L38,-200 L22,-200Z" fill="${shade(c.sash,1.15)}"/>`}
  if(c.tattoo&&!isF)torso+=tattooLines(c.tattoo,t);
  if(c.emblem){const e=typeof c.emblem==='string'?{shape:c.emblem}:c.emblem;torso+=emblemSVG(e.shape,e.color||c.trim||'#e0c060',4,-360,e.s||.9)}
  if(c.fur)torso+=furCollar(c.fur);
  const pauldron=c.pauldron&&c.pauldronStyle==='wing'?`<g transform="translate(-4,2) rotate(-70) scale(.26)">${wingPauldron(c.pauldron,c.trim||'#c8a24a')}</g>`:c.pauldron?`<path d="M-30,-6 Q0,-34 30,-6 L26,30 Q0,16 -24,30Z" fill="${c.pauldron}" ${rimS}/><path d="M-24,24 Q0,12 26,24" stroke="${c.trim||'#b8913a'}" stroke-width="3" fill="none"/>${c.spikes?spikesSVG(c.spikeCol||c.trim||'#c8c0b0'):''}`:`<path d="M-24,-4 Q0,-26 26,-4 L22,24 Q0,14 -20,24Z" fill="${c.sleeve||c.body}" ${rimS}/>`;
  const head=isF?headFemale(c,t,bl,o.hairSway||0):headMale(c,t,bl);
  return `<g transform="translate(${o.x},${(o.y+P.bob*(o.s||1)).toFixed(1)}) scale(${o.flip?-(o.s||1):(o.s||1)},${o.s||1})">
   <ellipse cx="0" cy="${(-P.bob+4).toFixed(1)}" rx="${90-Math.min(40,P.bob*.2)}" ry="12" fill="#000" opacity=".35"/>
   <g transform="rotate(${(P.lean*.6).toFixed(1)} 0 ${hipY})">${cape}</g>
   ${legs?legs[0]:''}
   <g transform="rotate(${P.lean.toFixed(1)} 0 ${hipY}) translate(0 ${hipY}) scale(1 ${br.toFixed(4)}) translate(0 ${-hipY})">
     ${armG(-8,-410,P.ls,P.le,armCb,handL)}
   </g>
   ${legs?legs[1]:''}${skirt}
   <g transform="rotate(${P.lean.toFixed(1)} 0 ${hipY}) translate(0 ${hipY}) scale(1 ${br.toFixed(4)}) translate(0 ${-hipY})">
     ${torso}
     <g transform="translate(2,-448) rotate(${P.head.toFixed(1)})">${head}</g>
     <g transform="translate(6,-410)">${pauldron}</g>
     ${armG(6,-410,P.rs,P.re,armC,handR)}
   </g>
  </g>`;
}
function shade(col,k=.72){if(!col||col[0]!=='#'||col.length<7)return col;const n=parseInt(col.slice(1,7),16);const r=((n>>16)&255)*k|0,g=((n>>8)&255)*k|0,b=(n&255)*k|0;return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}

// ---------- cast (original designs) ----------
// legacy wrappers so older scene code keeps working, now animated
function king(o){const c=Object.assign({body:'#2a2420',cape:'#5a1a1e',capeD:'#3a0e12',skin:'#c99a78',hair:'#1a1410',crown:true,legs:'#1d1a1c',boot:'#120c0a',sleeve:null,cloakCol:null,pauldron:null},o);
  c.sleeve=o.sleeve||o.bodyD||shade(c.body,.85);c.cape=c.cape;c.capeD=o.capeD||c.cape;c.pauldron=o.pauldron||shade(c.body,1.15);c.cloakCol=o.cape||c.cape;c.glove=o.glove||'#2a1e18';
  return person(c)}
function lady(o){const c=Object.assign({female:true,dress:'#e8dcc4',skin:'#e0b496',hair:'#3a2418'},o);c.sleeve=o.sleeve||o.dressD||shade(c.dress,.85);if(o.arm!=null){c.arm=o.arm}return person(c)}
// Kalista-role: original Camavoran general (crimson + bronze, spear, high ponytail)
function general(o){return person(Object.assign({female:true,armored:true,ponytail:true,body:'#6a1a1a',plate:'#a8783a',trim:'#5a3a1a',skin:'#d8a88a',hair:'#2a1810',legs:'#3a1414',greave:'#a8783a',boot:'#2a1a10',sleeve:'#5a1616',bracer:'#a8783a',pauldron:'#a8783a',cape:'#8a1e1e',capeD:'#6a1414',capeLen:330,spear:true,pennant:null},o))}
// original hooded keeper with oil lamp
function hood(o){const t=__T;const c=Object.assign({x:0,y:0,s:1,col:'#1c2420',colD:'#101614',lamp:true,flip:false},o);
  const sw=c.walk?Math.sin(t*c.walk*5.4)*10:Math.sin(t*1.2+c.x*.01)*3;const bob=c.walk?-Math.abs(Math.cos(t*c.walk*5.4))*6:0;const nod=c.nod?Math.sin(t*3+c.x)*6:0;
  const armA=c.armA!=null?c.armA:(-30+Math.sin(t*1.4+c.x)*5);
  return `<g transform="translate(${c.x},${c.y+bob}) scale(${c.flip?-c.s:c.s},${c.s})">
   <ellipse cx="0" cy="${4-bob}" rx="90" ry="12" fill="#000" opacity=".35"/>
   <path d="M-40,-430 Q0,-470 40,-430 L${80+sw},0 L${-84+sw},0Z" fill="${c.col}"/>
   <path d="M-40,-430 Q-10,-460 0,-450 L${-10+sw},0 L${-84+sw},0Z" fill="${c.colD}"/>
   <path d="M-20,-380 Q${-10+sw*.5},-200 ${-30+sw},-4 M20,-380 Q${30+sw*.6},-200 ${40+sw},-4" stroke="#000" stroke-opacity=".2" stroke-width="5" fill="none"/>
   <g transform="rotate(${nod} 0 -430)"><path d="M-34,-440 Q0,-520 40,-440 L30,-400 L-30,-400Z" fill="${c.colD}"/><ellipse cx="8" cy="-430" rx="18" ry="20" fill="#050807"/>${c.eyes?`<circle cx="12" cy="-434" r="3" fill="${c.eyes}"/><circle cx="22" cy="-434" r="3" fill="${c.eyes}"/>`:''}</g>
   <g transform="translate(30,-370) rotate(${armA})"><polygon points="-14,0 14,0 18,150 -10,152" fill="${c.colD}"/><ellipse cx="4" cy="160" rx="12" ry="13" fill="#c8a080"/>
   ${c.lamp?`<g transform="translate(4,166) rotate(${-armA+Math.sin(t*2.2)*8})"><line x1="0" y1="0" x2="0" y2="40" stroke="#3a3a30" stroke-width="3"/><rect x="-16" y="40" width="32" height="44" rx="6" fill="#3a2a1a"/><rect x="-10" y="46" width="20" height="32" fill="${c.lampCol||'#ffe0a0'}"/><circle cy="62" r="80" fill="url(#lampGlow)" opacity=".7"/></g>`:''}${c.scroll?`<g transform="translate(4,170) rotate(${-armA})"><rect x="-50" y="-10" width="100" height="20" rx="8" fill="#e8d8b4"/><rect x="-6" y="-11" width="10" height="22" fill="#8a1e1e"/></g>`:''}</g>
  </g>`}
// original warhorse rig, origin at hooves ground center, faces right, ~1.0 = 560 long
function horse(o){const t=__T;const c=Object.assign({x:0,y:0,s:1,flip:false,col:'#3a2e28',colD:'#2a201c',mane:'#120c0a',gait:0,rear:0,barding:'#5a1a1e',armor:'#7a828a'},o);
  const g=c.gait;const f=t*(g>1.5?9:5.5)+(c.x*.01);
  const legA=(i)=>{const ph=f+[0,Math.PI,Math.PI*.5,Math.PI*1.5][i];return g?{a:Math.sin(ph)*(g>1.5?38:22),k:Math.max(0,Math.sin(ph+1.2))*(g>1.5?60:40)}:{a:Math.sin(t+i)*2,k:4}};
  const bob=g?-Math.abs(Math.sin(f))*(g>1.5?16:6):Math.sin(t*1.5)*2;
  const rear=c.rear;const headNod=g?Math.sin(f*2)*6:Math.sin(t*.9)*4;
  const leg=(x,i,front)=>{const L=legA(i);const a=L.a+(front?-rear*60:rear*10),k=front?L.k+rear*70:L.k;
    return `<g transform="translate(${x},-250) rotate(${a.toFixed(1)})"><polygon points="-20,0 20,0 14,120 -12,120" fill="${i%2?c.colD:c.col}"/><g transform="translate(0,116) rotate(${(front?-k:k).toFixed(1)})"><polygon points="-11,0 11,0 9,118 -9,118" fill="${i%2?c.colD:c.col}"/><polygon points="-14,112 14,112 16,134 -14,134" fill="#151010"/></g></g>`};
  const tail=`<path d="M-250,-330 Q${-320+Math.sin(t*3)*14},-260 ${-300+Math.sin(t*2.4)*24},${-150+Math.sin(t*3.1)*10}" stroke="${c.mane}" stroke-width="26" stroke-linecap="round" fill="none"/>`;
  return `<g transform="translate(${c.x},${c.y+bob}) scale(${c.flip?-c.s:c.s},${c.s})">
   <ellipse cx="0" cy="${8-bob}" rx="260" ry="20" fill="#000" opacity=".35"/>
   <g transform="rotate(${(-rear*28).toFixed(1)} -180 -240)">
   ${leg(-180,1,false)}${leg(170,3,true)}
   ${tail}
   <path d="M-260,-330 Q-250,-410 -120,-410 L140,-420 Q230,-420 240,-330 Q240,-250 160,-240 L-200,-236 Q-270,-250 -260,-330Z" fill="${c.col}"/>
   <path d="M-260,-330 Q-250,-260 -200,-236 L160,-240 Q200,-244 220,-270 Q40,-260 -260,-330Z" fill="#000" opacity=".2"/>
   ${c.barding?`<path d="M-200,-410 L120,-416 L130,-300 Q-40,-280 -210,-300Z" fill="${c.barding}"/><path d="M-210,-300 Q-40,-280 130,-300" stroke="#b8913a" stroke-width="6" fill="none"/>${[0,1,2,3,4,5,6].map(i=>`<polygon points="${-200+i*48},-298 ${-176+i*48},-298 ${-188+i*48},-270" fill="${c.barding}"/>`).join('')}`:''}
   <g transform="translate(170,-390) rotate(${(18+headNod-rear*20).toFixed(1)})">
     <path d="M-50,40 L-10,-160 Q10,-200 50,-190 L180,-150 Q210,-136 196,-104 L80,-90 L60,30Z" fill="${c.col}"/>
     <path d="M-40,20 L0,-150 L20,-150 L-10,30Z" fill="${c.mane}"/>${[0,1,2,3,4].map(i=>`<path d="M${-30+i*8},${10-i*36} q${-30+Math.sin(t*4+i)*8},10 ${-40+Math.sin(t*3+i)*10},40" stroke="${c.mane}" stroke-width="12" stroke-linecap="round" fill="none"/>`).join('')}
     ${c.armor?`<path d="M40,-190 L180,-150 L176,-122 L40,-150Z" fill="${c.armor}"/><polygon points="40,-200 54,-230 64,-196" fill="${c.armor}"/>`:''}
     <circle cx="120" cy="-150" r="7" fill="#0a0606"/><circle cx="122" cy="-152" r="2" fill="#fff"/><ellipse cx="186" cy="-112" rx="7" ry="5" fill="#0a0606"/>
     <polygon points="30,-196 44,-236 56,-194" fill="${c.colD}"/>
     <path d="M150,-110 L60,-60" stroke="#3a2a1a" stroke-width="5"/>
   </g>
   ${leg(-140,0,false)}${leg(210,2,true)}
   </g></g>`}
// Hecarim-role: original armoured cavalry commander on horseback
function rider(o){const t=__T;const c=Object.assign({x:0,y:0,s:1,flip:false,gait:0,rear:0,lance:true,armor:'#8a929a',armorD:'#5a626a',plume:'#8a1e1e'},o);
  const g=c.gait;const f=t*(g>1.5?9:5.5)+(c.x*.01);const bob=g?-Math.abs(Math.sin(f))*(g>1.5?16:6):0;
  const knight=person({x:-10,y:-150,s:.95,pose:{lean:g?10:2,head:0,rt:-70,rk:70,lt:-60,lk:60,rs:c.point?-100:-40,re:c.point?-10:-30,ls:-30,le:-40,bob:0,breath:Math.sin(t*2)},body:c.armorD,plate:c.armor,sleeve:c.armorD,pauldron:c.armor,bracer:c.armor,legs:c.armorD,greave:c.armor,boot:'#2a2a2e',skin:'#c99a78',hair:'#1a1410',helm:c.armor,plume:c.plume,cape:'#5a1a1e',capeD:'#3a0e12',capeLen:300,wind:g?2.4:1.2,glove:c.armorD,
    handR:c.lance?`<g transform="rotate(${(c.point?190:(g>1.5?168:110))})"><rect x="-6" y="-560" width="12" height="760" fill="#4a3220"/><polygon points="-16,-560 0,-660 16,-560" fill="#d8d0c8"/><path d="M6,-540 Q${46+Math.sin(t*6)*10},-530 ${90+Math.sin(t*5)*14},-520 L6,-500Z" fill="${c.plume}"/></g>`:'',seed:3});
  return `<g transform="translate(${c.x},${c.y}) scale(${c.flip?-c.s:c.s},${c.s})">${horse({x:0,y:0,s:1,gait:g,rear:c.rear,barding:c.barding||'#5a1a1e'})}<g transform="translate(0,${bob}) rotate(${(-c.rear*28).toFixed(1)} -180 -240)">${knight}</g></g>`}
// original huntress (cloak + small crossbow)
function huntress(o){return person(Object.assign({female:true,armored:true,ponytail:false,body:'#2a2a3a',plate:'#3a3a4c',trim:'#6a5a8a',skin:'#b07858',hair:'#1a1420',legs:'#22222e',boot:'#14141a',sleeve:'#2a2a3a',cape:'#3a3050',capeD:'#2a2240',capeLen:360,crossbow:true},o))}
function peasant(o){return person(Object.assign({body:'#5a4a3a',sleeve:'#4a3a2a',legs:'#3a3028',skin:'#c99a78',hair:'#3a2a1a',belt:'#3a2a1a',crown:false},o))}
function ghostly(markup,op=.6,col='#7af0c4'){return `<g opacity="${op}" style="mix-blend-mode:screen" filter="url(#softBlur)">${markup}</g>`}
// name card
function nameCard(lt,x,y,name,en,sub,t0=.6){const p=eo(prog(lt,t0,t0+.7)),q=1-prog(lt,t0+3.2,t0+3.8);if(p<=0||q<=0)return'';
  return `<g transform="translate(${x},${y})" opacity="${(p*q).toFixed(3)}"><rect x="0" y="0" width="${4}" height="96" fill="#d8b04a"/>
   <text x="${18-(1-p)*20}" y="44" font-family="Noto Serif CJK SC" font-weight="700" font-size="44" fill="#f5e2b0" letter-spacing="6" style="filter:drop-shadow(0 3px 4px rgba(0,0,0,.8))">${name}</text>
   <text x="${20-(1-p)*30}" y="74" font-family="Noto Sans CJK SC" font-size="18" fill="#e8d8b0" opacity=".8" letter-spacing="5">${en}</text>
   <text x="${20-(1-p)*40}" y="98" font-family="Noto Sans CJK SC" font-size="18" fill="#e8d8b0" opacity=".6" letter-spacing="3">${sub}</text></g>`}
