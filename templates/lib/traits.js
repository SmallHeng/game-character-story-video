// ===================== character signature traits ("look") =====================
// A look is the character's visual fingerprint, researched per character (see references/look.md):
// hair colour + style, ears, skin, eye glow, horns, tusks, blindfold, hood, armour colours, emblem, signature weapon.
// Everything here is drawn in this skill's own flat style; it never traces official art.
var LOOKS={look:null,cast:{}};
function lookFor(A){if(!A)return null;if(A.as&&LOOKS.cast[A.as])return LOOKS.cast[A.as];if(A.hero&&LOOKS.look)return LOOKS.look;return null}
// merge a look into an actor: look < actor.costume < actor fields; fills role/holds from the look
function withLook(A){const L=lookFor(A);if(!L)return A;const o=Object.assign({},A);
 o.costume=Object.assign({},L,A.costume||{});if(!A.role&&L.role)o.role=L.role;if(!A.holds&&L.weapon)o.holds='weapon';
 ['female','skin','hair','eyes'].forEach(k=>{if(o[k]==null&&L[k]!=null)o[k]=L[k]});return o}
const WEAPONS=['greatsword','runeblade','glaive','katana','bow','staff','hammer','axe','dagger','pistol','scythe','claws','orb'];

// ---------- small-head traits (rig.js headMale/headFemale, face to the right) ----------
// geometry: eye male (36,-44) female (31,-42); ear ~(-4,-34); crown of head ~(8,-96)
function traitBack(c,t,fem){const H=c.hair,st=c.hairStyle,sw=Math.sin(t*1.6+(c.seed||0))*6;let s='';
 if(!fem&&st==='long')s+=`<path d="M-30,-80 Q-62,-30 -54,${60+sw} L-34,${74+sw} Q-20,10 -8,-30Z" fill="${H}"/><path d="M-40,-40 Q-52,10 -46,${56+sw}" stroke="#000" stroke-opacity=".18" stroke-width="5" fill="none"/>`;
 if(!fem&&st==='ponytail')s+=`<path d="M-26,-70 Q${-72+sw},-46 ${-62+sw*1.5},${26+sw} Q${-48+sw},-24 -20,-52Z" fill="${H}"/>`;
 if(st==='bun'||st==='topknot')s+=`<circle cx="${fem?-24:-22}" cy="${fem?-90:-96}" r="18" fill="${H}"/><rect x="${fem?-34:-32}" y="${fem?-78:-84}" width="20" height="6" fill="${c.hairTie||'#c8a040'}"/>`;
 if(st==='braid')s+=[0,1,2,3,4].map(i=>`<ellipse cx="${-40-i*3+sw*i*.2}" cy="${-20+i*22}" rx="11" ry="14" fill="${i%2?shade(H,.8):H}"/>`).join('');
 if(c.hood)s+=`<path d="M-50,8 Q-62,-110 6,-112 Q62,-108 62,-48 L58,10Z" fill="${shade(c.hood,.75)}"/>`;
 return s}
function traitFront(c,t,fem){const H=c.hair;const ex=fem?31:36,ey=fem?-42:-44;let s='';
 const g=c.eyeGlow||(c.eyes==='glow'?(c.glowCol||'#7af0ff'):null);
 if(c.hairHi)s+=`<path d="${fem?'M-16,-82 Q16,-92 40,-62':'M-14,-90 Q18,-98 46,-62'}" stroke="${c.hairHi}" stroke-width="9" stroke-linecap="round" fill="none"/>`;
 if(c.hairStyle==='mohawk')s+=`<path d="M-30,-60 L-34,-104 L-18,-90 L-14,-120 L0,-98 L8,-128 L18,-98 L34,-112 L36,-80Z" fill="${H}"/>`;
 if(c.hairStyle==='spiky')s+=`<path d="M-36,-40 L-62,-70 L-34,-74 L-48,-110 L-14,-96 L-6,-132 L14,-100 L40,-120 L36,-88 L60,-80 L46,-60Z" fill="${H}"/>`;
 // ears (drawn over the hair so long ears poke through)
 if(c.ears==='elf'||c.ears==='long')s+=`<path d="M0,-24 L-4,-50 L${c.ears==='long'?-96:-66},${c.ears==='long'?-104:-92} Q-30,-50 0,-24Z" fill="${c.skin}"/><path d="M-6,-32 L-8,-46 L${c.ears==='long'?-80:-54},-88 Q-28,-50 -6,-32Z" fill="#000" opacity=".2"/>`;
 else if(c.ears==='pointed')s+=`<path d="M0,-24 L-4,-48 L-34,-70 Q-20,-40 0,-24Z" fill="${c.skin}"/><path d="M-4,-30 L-6,-44 L-26,-62 Q-16,-40 -4,-30Z" fill="#000" opacity=".2"/>`;
 if(c.horns)s+=`<path d="M-6,-86 Q-30,-150 -84,-150 Q-46,-134 -26,-80Z" fill="${shade(c.horns,.7)}"/><path d="M10,-92 Q4,-160 -54,-176 Q-16,-150 -8,-86Z" fill="${c.horns}"/><path d="M4,-100 Q-4,-150 -44,-166" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none"/>`;
 if(c.tusks)s+=`<polygon points="${fem?'34,0 40,0 44,-14':'40,6 48,6 54,-16'}" fill="#f0e8d4"/>`;
 if(c.scar)s+=`<path d="M${ex-8},${ey-16} L${ex+6},${ey+14}" stroke="${shade(c.skin,.6)}" stroke-width="3.5"/>`;
 if(c.paint)s+=`<path d="M${ex-14},${ey+6} L${ex+16},${ey+4} L${ex+14},${ey+10} L${ex-12},${ey+14}Z" fill="${c.paint}" opacity=".85"/>`;
 if(g){const w=Math.sin(t*3)*4;s+=`<circle cx="${ex+1}" cy="${ey}" r="18" fill="${g}" opacity=".35"/><circle cx="${ex+1}" cy="${ey}" r="5" fill="${g}"/><path d="M${ex-2},${ey} Q${ex-26},${ey-10+w} ${ex-60},${ey-26+w*2}" stroke="${g}" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/>`}
 if(c.blindfold)s+=`<path d="M-30,${ey-10} L${ex+18},${ey-8} L${ex+18},${ey+8} L-30,${ey+6}Z" fill="${c.blindfold}"/><path d="M-30,${ey-4} Q-56,${ey+4+Math.sin(t*2)*6} -66,${ey+30}" stroke="${c.blindfold}" stroke-width="8" fill="none"/>`;
 if(c.shades)s+=`<polygon points="${ex-12},${ey-7} ${ex+16},${ey-7} ${ex+14},${ey+6} ${ex-10},${ey+6}" fill="${c.shades}"/><line x1="${ex-12}" y1="${ey-4}" x2="-6" y2="${ey}" stroke="#222" stroke-width="3"/><path d="M${ex-6},${ey-4} L${ex+6},${ey-4}" stroke="#fff" stroke-opacity=".4" stroke-width="2"/>`;
 if(c.mask)s+=`<path d="M6,-26 L${fem?44:52},-26 L${fem?44:52},2 Q30,14 4,10Z" fill="${c.mask}"/>`;
 if(c.hood)s+=`<path d="M-50,12 Q-62,-114 8,-116 Q62,-112 ${c.hoodTip?72:60},${c.hoodTip?-52:-56} L${fem?42:48},-54 Q${fem?38:44},-80 10,-82 Q-14,-78 -20,-40 L-30,14Z" fill="${c.hood}"/><path d="M-50,10 Q-60,-112 8,-114 L4,-90 Q-24,-84 -28,-40 L-34,12Z" fill="#000" opacity=".2"/><rect x="${ex-26}" y="${ey-22}" width="48" height="16" fill="#000" opacity=".3"/>`;
 return s}

// ---------- body traits ----------
function emblemSVG(shape,col,x,y,s=1){const P={
 star:'M0,-22 L6,-7 L22,-7 L9,3 L14,20 L0,10 L-14,20 L-9,3 L-22,-7 L-6,-7Z',
 sun:'M0,-24 L5,-9 L20,-14 L10,-2 L24,6 L8,8 L10,24 L0,12 L-10,24 L-8,8 L-24,6 L-10,-2 L-20,-14 L-5,-9Z',
 moon:'M6,-22 A22,22 0 1 0 6,22 A16,16 0 1 1 6,-22Z',
 cross:'M-5,-24 L5,-24 L5,-6 L20,-6 L20,4 L5,4 L5,24 L-5,24 L-5,4 L-20,4 L-20,-6 L-5,-6Z',
 eye:'M-24,0 Q0,-18 24,0 Q0,18 -24,0Z',
 diamond:'M0,-24 L16,0 L0,24 L-16,0Z',
 tree:'M0,-24 Q18,-14 12,0 Q22,8 6,10 L4,24 L-4,24 L-6,10 Q-22,8 -12,0 Q-18,-14 0,-24Z',
 skull:'M-16,-6 Q-16,-24 0,-24 Q16,-24 16,-6 L12,6 L12,16 L-12,16 L-12,6Z',
 anchor:'M-3,-24 L3,-24 L3,10 Q14,8 18,-2 L22,2 Q16,22 0,22 Q-16,22 -22,2 L-18,-2 Q-14,8 -3,10Z',
 wing:'M-22,8 Q-10,-20 22,-22 Q8,-12 14,-6 Q2,-4 6,2 Q-6,2 -2,8Z',
 hand:'M-10,24 L-10,0 L-16,-14 L-10,-16 L-4,-4 L-4,-24 L2,-24 L2,-6 L6,-22 L12,-20 L8,-2 L16,-12 L20,-8 L10,10 L10,24Z'}[shape]||'M0,-20 A20,20 0 1 0 0.1,-20Z';
 return `<g transform="translate(${x},${y}) scale(${s})"><circle r="30" fill="#000" opacity=".25"/><path d="${P}" fill="${col}"/>${shape==='eye'?`<circle r="6" fill="#111"/>`:''}</g>`}
function tattooLines(col,t,op=.85){const p=.6+.4*Math.sin(t*2.4);return `<g stroke="${col}" stroke-width="4" fill="none" opacity="${(op*p).toFixed(2)}" stroke-linecap="round"><path d="M-30,-400 Q-10,-370 -26,-340 Q-40,-310 -16,-280"/><path d="M20,-404 Q36,-376 18,-344 Q6,-316 30,-290"/><path d="M-6,-380 L-6,-330 M-20,-356 L8,-356"/></g>`}
function metalArmDeco(){return `<g stroke="#4a525a" stroke-width="2.5"><line x1="-13" y1="40" x2="13" y2="40"/><line x1="-13" y1="84" x2="13" y2="84"/></g><polygon points="4,6 12,6 10,120 3,120" fill="#fff" opacity=".35"/>`}
function spikesSVG(col){return `<polygon points="-22,-6 -14,-46 -4,-10" fill="${col}"/><polygon points="-2,-14 6,-58 14,-14" fill="${col}"/><polygon points="16,-8 28,-40 30,-2" fill="${col}"/>`}
function furCollar(col){return [0,1,2,3,4,5,6].map(i=>`<ellipse cx="${-50+i*16}" cy="${-430+Math.abs(i-3)*2}" rx="14" ry="11" fill="${i%2?shade(col,.85):col}"/>`).join('')}

// ---------- signature weapons (grip at 0,0, pointing up -y; ~person units) ----------
function weaponSVG(kind,o,t){const B=o.weaponColor||'#d8dee4',Gl=o.weaponGlow,H=o.weaponHilt||'#8a6a2a',pulse=.55+.45*Math.sin(t*3);
 const glow=(rx,ry,cy)=>Gl?`<ellipse cx="0" cy="${cy}" rx="${rx}" ry="${ry}" fill="${Gl}" opacity="${(.28*pulse).toFixed(2)}"/>`:'';
 const runes=(y0,y1)=>Gl?Array.from({length:6},(_,i)=>`<rect x="-4" y="${y0+(y1-y0)*i/6}" width="8" height="${(y1-y0)/10}" rx="2" fill="${Gl}" opacity="${(.6+.4*pulse).toFixed(2)}"/>`).join(''):'';
 switch(kind){
 case 'greatsword':case 'runeblade':{const L=kind==='runeblade'?540:520;return `${glow(60,300,-L/2)}<polygon points="-24,-50 24,-50 20,${-L} 0,${-L-50} -20,${-L}" fill="${B}"/><polygon points="0,-50 24,-50 20,${-L} 0,${-L-50}" fill="#000" opacity=".18"/><line x1="0" y1="-60" x2="0" y2="${-L+10}" stroke="#000" stroke-opacity=".25" stroke-width="3"/>${runes(-L+40,-80)}
  ${kind==='runeblade'?`<path d="M-80,-56 Q-40,-80 0,-60 Q40,-80 80,-56 L70,-36 Q40,-50 0,-38 Q-40,-50 -70,-36Z" fill="${H}"/><circle cy="-50" r="12" fill="${Gl||'#6ad0ff'}"/>`:`<rect x="-70" y="-58" width="140" height="16" rx="5" fill="${H}"/>`}<rect x="-10" y="-42" width="20" height="90" fill="#3a2418"/><circle cy="54" r="14" fill="${H}"/>`}
 case 'glaive':return `<g transform="scale(.82)">${glow(70,130,-60)}<path d="M0,-30 Q120,-120 60,-330 Q90,-160 -10,-60Z" fill="${B}"/><path d="M0,30 Q-110,110 -40,300 Q-80,150 10,60Z" fill="${B}"/><path d="M8,-50 Q90,-130 60,-300" stroke="${Gl||'#fff'}" stroke-opacity=".6" stroke-width="5" fill="none"/><rect x="-10" y="-40" width="20" height="80" rx="6" fill="#3a2418"/><rect x="-16" y="-48" width="32" height="12" fill="${H}"/><rect x="-16" y="36" width="32" height="12" fill="${H}"/></g>`;
 case 'katana':return `${glow(30,260,-260)}<path d="M-6,-40 Q-4,-300 34,-520 Q14,-300 8,-40Z" fill="${B}"/><path d="M2,-40 Q4,-300 34,-520" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/><ellipse cy="-40" rx="22" ry="8" fill="${H}"/><rect x="-8" y="-34" width="16" height="110" fill="#1a1a1a"/><path d="M-8,-20 L8,-6 M-8,6 L8,20 M-8,32 L8,46" stroke="${H}" stroke-width="3"/>`;
 case 'dagger':return `${glow(24,90,-110)}<polygon points="-10,-24 10,-24 6,-180 0,-200 -6,-180" fill="${B}"/><rect x="-30" y="-30" width="60" height="10" rx="4" fill="${H}"/><rect x="-7" y="-22" width="14" height="50" fill="#2a1a12"/>`;
 case 'staff':return `${glow(70,70,-330)}<rect x="-7" y="-300" width="14" height="560" rx="5" fill="${o.weaponHilt||'#5a3a22'}"/><path d="M0,-300 Q-50,-330 -30,-380 M0,-300 Q50,-330 30,-380" stroke="${B}" stroke-width="10" fill="none"/><circle cy="-350" r="${26+pulse*3}" fill="${Gl||'#8ad8ff'}"/><circle cx="-8" cy="-358" r="8" fill="#fff" opacity=".7"/><rect x="-11" y="-290" width="22" height="14" fill="${B}"/>`;
 case 'orb':return `${glow(90,90,-40)}<circle cy="-40" r="44" fill="${Gl||'#8ad8ff'}" opacity=".85"/><circle cx="-14" cy="-54" r="12" fill="#fff" opacity=".6"/>`;
 case 'hammer':return `${glow(110,90,-340)}<rect x="-8" y="-330" width="16" height="400" fill="${o.weaponHilt||'#4a3220'}"/><rect x="-90" y="-400" width="180" height="110" rx="10" fill="${B}"/><rect x="-90" y="-400" width="180" height="22" fill="#fff" opacity=".2"/><rect x="-90" y="-312" width="180" height="22" fill="#000" opacity=".25"/>${Gl?`<rect x="-20" y="-380" width="40" height="70" fill="${Gl}" opacity="${pulse.toFixed(2)}"/>`:''}`;
 case 'axe':{const A=o.weaponColor||'#9aa4ac';return `${glow(80,80,-320)}<rect x="-8" y="-400" width="16" height="470" fill="${o.weaponHilt||'#4a3220'}"/><path d="M6,-380 L40,-386 Q110,-400 116,-320 Q110,-240 40,-256 L6,-262Z" fill="${A}"/><path d="M6,-322 L116,-320 Q110,-240 40,-256 L6,-262Z" fill="#000" opacity=".18"/><path d="M-6,-366 Q-56,-370 -60,-322 Q-56,-276 -6,-280Z" fill="${shade(A,.8)}"/><path d="M108,-376 Q122,-320 108,-262" stroke="#fff" stroke-opacity=".5" stroke-width="5" fill="none"/><rect x="-11" y="-406" width="22" height="14" fill="${H}"/>`}
 case 'scythe':return `${glow(120,80,-480)}<rect x="-7" y="-500" width="14" height="620" fill="${o.weaponHilt||'#3a2a1e'}"/><path d="M0,-500 Q-160,-540 -260,-430 Q-150,-480 0,-460Z" fill="${B}"/>`;
 case 'claws':return `${glow(60,60,-60)}${[-14,0,14].map(x=>`<path d="M${x},-10 Q${x+10},-70 ${x+24},-120 Q${x+4},-70 ${x-6},-10Z" fill="${B}"/>`).join('')}`;
 case 'bow':return `${glow(60,280,0)}<path d="M-10,-300 Q90,0 -10,300" stroke="${B}" stroke-width="16" fill="none" stroke-linecap="round"/><line x1="-10" y1="-300" x2="-10" y2="300" stroke="#e8e0d0" stroke-width="2.5"/><rect x="-6" y="-30" width="22" height="60" rx="5" fill="${H}"/>`;
 case 'pistol':return `${glow(40,60,-80)}<rect x="-12" y="-150" width="24" height="150" rx="4" fill="${B}"/><rect x="-12" y="-150" width="24" height="16" fill="#000" opacity=".3"/><path d="M-12,-20 L-12,40 L14,52 L14,-10Z" fill="${H}"/><rect x="-4" y="-150" width="8" height="140" fill="#fff" opacity=".15"/>`;
 }
 return sword(0,0,0,.95,0)}
// rotation (in hand space) so the weapon reads well in WORLD space; a = total arm angle (lean+rs+re)
function weaponRot(kind,a){const raised=Math.max(0,Math.min(1,(-a-30)/50));
 if(kind==='staff'||kind==='bow'||kind==='scythe'||kind==='orb')return -a+ (kind==='scythe'?10:0); // world-vertical
 if(kind==='pistol'||kind==='claws')return 90-a;
 return lerp(38,90,raised)-a} // diagonal-up when resting, straight forward when the arm is raised

// ---------- profile close-up traits (fx2.js profileHead; eye (70,-91), ear (-48,-58), crown ~(0,-270)) ----------
function profileTraitsBack(a,t){const H=a.hair||'#241610',st=a.hairStyle,sw=Math.sin(t*1.4)*10;let s='';
 if(!a.female&&st==='long')s+=`<path d="M-90,-200 Q-170,-60 -150,${170+sw} L-90,${200+sw} Q-70,40 -40,-80Z" fill="${H}"/>`;
 if(st==='ponytail')s+=`<path d="M-90,-200 Q${-220+sw},-160 ${-200+sw*1.5},${60+sw} Q${-150+sw},-80 -70,-150Z" fill="${H}"/>`;
 if(st==='bun'||st==='topknot')s+=`<circle cx="-70" cy="-250" r="46" fill="${H}"/>`;
 if(st==='braid')s+=[0,1,2,3,4,5].map(i=>`<ellipse cx="${-110-i*6}" cy="${-60+i*52}" rx="26" ry="32" fill="${i%2?shade(H,.8):H}"/>`).join('');
 if(a.hood)s+=`<path d="M-150,250 Q-190,-200 10,-300 Q150,-300 160,-150 L150,250Z" fill="${shade(a.hood,.7)}"/>`;
 return s}
function profileTraitsFront(a,c,t){let s='';const H=a.hair||'#241610';const g=a.eyeGlow||(a.eyes==='glow'?(a.glowCol||c.pal.accent):null);const skin=a.skin||'#d4a07c';
 if(a.hairHi)s+=`<path d="M70,-236 C20,-206 -60,-196 -100,-146 C-118,-90 -118,${a.female?0:-60} -110,${a.female?90:-40}" stroke="${a.hairHi}" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M50,-232 C10,-208 -50,-200 -84,-160" stroke="#fff" stroke-opacity=".35" stroke-width="6" stroke-linecap="round" fill="none"/>`;
 if(a.hairStyle==='mohawk')s+=`<path d="M-90,-150 L-130,-250 L-80,-220 L-70,-310 L-30,-240 L0,-330 L30,-250 L80,-300 L90,-180Z" fill="${H}"/>`;
 if(a.hairStyle==='spiky')s+=`<path d="M-110,-100 L-190,-160 L-120,-190 L-160,-270 L-60,-250 L-40,-340 L20,-262 L100,-300 L96,-210 L150,-190 L110,-140Z" fill="${H}"/>`;
 if(a.ears==='elf'||a.ears==='long'){const L=a.ears==='long';s+=`<path d="M-30,-20 L-36,-100 L${L?-260:-190},${L?-230:-200} Q-110,-80 -30,-20Z" fill="${skin}"/><path d="M-44,-40 L-48,-92 L${L?-220:-160},${L?-200:-180} Q-100,-80 -44,-40Z" fill="#000" opacity=".2"/><path d="M-36,-100 L${L?-260:-190},${L?-230:-200}" stroke="${c.pal.rim||'#fff'}" stroke-width="4" opacity=".7"/>`}
 else if(a.ears==='pointed')s+=`<path d="M-30,-24 L-36,-96 L-120,-150 Q-80,-60 -30,-24Z" fill="${skin}"/>`;
 if(a.horns)s+=`<path d="M-40,-230 Q-120,-380 -280,-360 Q-160,-330 -90,-200Z" fill="${shade(a.horns,.7)}"/><path d="M10,-250 Q-10,-420 -170,-460 Q-50,-390 -40,-230Z" fill="${a.horns}"/><path d="M10,-250 Q-10,-420 -170,-460" stroke="${c.pal.rim||'#fff'}" stroke-opacity=".6" stroke-width="6" fill="none"/><path d="M-40,-230 Q-120,-380 -280,-360" stroke="${c.pal.rim||'#fff'}" stroke-opacity=".35" stroke-width="5" fill="none"/>`;
 if(a.tusks)s+=`<polygon points="96,26 112,26 130,-24" fill="#f0e8d4"/>`;
 if(a.scar)s+=`<path d="M50,-140 L86,-50" stroke="${shade(skin,.6)}" stroke-width="7"/>`;
 if(a.paint)s+=`<path d="M34,-74 L104,-80 L100,-64 L36,-56Z" fill="${a.paint}" opacity=".85"/>`;
 if(g){const w=Math.sin(t*3)*8;s+=`<circle cx="70" cy="-91" r="46" fill="${g}" opacity=".35"/><circle cx="70" cy="-91" r="10" fill="${g}"/><path d="M60,-92 Q0,${-120+w} -110,${-160+w*2}" stroke="${g}" stroke-width="12" stroke-linecap="round" fill="none" opacity=".65"/>`}
 if(a.blindfold)s+=`<path d="M-100,-118 L112,-110 L110,-74 L-100,-80Z" fill="${a.blindfold}"/><path d="M-100,-100 Q-170,${-80+Math.sin(t*2)*14} -200,${-10+Math.sin(t*2.4)*10}" stroke="${a.blindfold}" stroke-width="22" fill="none"/>`;
 if(a.shades)s+=`<polygon points="40,-104 104,-104 100,-76 46,-76" fill="${a.shades}"/><line x1="40" y1="-100" x2="-40" y2="-90" stroke="#222" stroke-width="6"/><path d="M52,-98 L92,-98" stroke="#fff" stroke-opacity=".4" stroke-width="4"/>`;
 if(a.mask)s+=`<path d="M10,-50 L134,-46 L120,40 Q60,90 0,70Z" fill="${a.mask}"/>`;
 if(a.hood)s+=`<path d="M-130,250 Q-170,-220 10,-290 Q150,-296 ${a.hoodTip?190:150},${a.hoodTip?-150:-130} L120,-140 Q90,-230 0,-226 Q-90,-210 -100,-80 L-110,250Z" fill="${a.hood}"/><rect x="20" y="-140" width="110" height="50" fill="#000" opacity=".3"/>`;
 if(a.beard&&a.beard!==true)s+=`<path d="M70,30 Q100,90 120,40 L112,20 Q96,44 78,22Z" fill="${H}"/>`; // goatee etc.
 return s}
