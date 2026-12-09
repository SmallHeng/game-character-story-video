// ===================== character signature traits ("look") =====================
// A look is the character's visual fingerprint, researched per character (see references/look.md):
// hair colour + style, ears, skin, eye glow, horns, tusks, blindfold, hood, armour colours, emblem, signature weapon.
// Everything here is drawn in this skill's own flat style; it never traces official art.
var LOOKS={look:null,cast:{}};
function lookFor(A){if(!A)return null;if(A.as&&LOOKS.cast[A.as])return LOOKS.cast[A.as];if(A.hero&&LOOKS.look)return LOOKS.look;return null}
// merge a look into an actor: look < actor.costume < actor fields; fills role/holds from the look
function withLook(A){const L=lookFor(A);if(!L)return A;const o=Object.assign({},A);
 o.costume=Object.assign({},L,A.costume||{});if(!A.role&&L.role)o.role=L.role;if(A.holds!=='weapon'&&!WEAPONS.includes(A.holds))o.costume.weapon=null; // weapon only when the shot asks: holds:'weapon'
 ['female','skin','hair','eyes'].forEach(k=>{if(o[k]==null&&L[k]!=null)o[k]=L[k]});return o}
const WEAPONS=['greatsword','runeblade','glaive','katana','bow','staff','hammer','axe','dagger','pistol','scythe','claws','orb'];

// ---------- small-head traits (rig.js headMale/headFemale, face to the right) ----------
// geometry: eye male (36,-44) female (31,-42); ear ~(-4,-34); crown of head ~(8,-96)
function traitBack(c,t,fem){const H=c.hair,st=c.hairStyle,sw=Math.sin(t*1.6+(c.seed||0))*6;let s='';
 if(!fem&&st==='long')s+=`<path d="M-30,-80 Q-62,-30 -54,${60+sw} L-34,${74+sw} Q-20,10 -8,-30Z" fill="${H}"/><path d="M-40,-40 Q-52,10 -46,${56+sw}" stroke="#000" stroke-opacity=".18" stroke-width="5" fill="none"/>`;
 if(!fem&&st==='ponytail')s+=`<path d="M-26,-70 Q${-72+sw},-46 ${-62+sw*1.5},${26+sw} Q${-48+sw},-24 -20,-52Z" fill="${H}"/>`;
 if(st==='bun'||st==='topknot')s+=`<circle cx="${fem?-24:-22}" cy="${fem?-90:-96}" r="18" fill="${H}"/><rect x="${fem?-34:-32}" y="${fem?-78:-84}" width="20" height="6" fill="${c.hairTie||'#c8a040'}"/>`;
 if(st==='highponytail')s+=highPonySmall(c,t);
 if(st==='braid')s+=[0,1,2,3,4].map(i=>`<ellipse cx="${-40-i*3+sw*i*.2}" cy="${-20+i*22}" rx="11" ry="14" fill="${i%2?shade(H,.8):H}"/>`).join('');
 if(st==='wild')s+=`<path d="M-40,-90 Q-86,-40 -70,${70+sw} L-50,${50+sw} L-40,${90+sw} L-20,30 L-10,-60Z" fill="${H}"/><path d="M20,-96 Q60,-90 56,-50 L60,20 L44,-10Z" fill="${H}"/>`;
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
 if(c.crownStyle==='shards'){const cc=c.crownCol||'#6af0d0';s+=`<g fill="${cc}" opacity=".9"><polygon points="-16,-92 -22,-150 -6,-96"/><polygon points="0,-98 4,-176 12,-98"/><polygon points="18,-94 34,-140 28,-90"/></g><ellipse cx="6" cy="-130" rx="40" ry="30" fill="${cc}" opacity=".15"/>`}
 if(c.horns)s+=`<path d="M-6,-86 Q-30,-150 -84,-150 Q-46,-134 -26,-80Z" fill="${shade(c.horns,.7)}"/><path d="M10,-92 Q4,-160 -54,-176 Q-16,-150 -8,-86Z" fill="${c.horns}"/><path d="M4,-100 Q-4,-150 -44,-166" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none"/>`;
 if(c.tusks)s+=`<polygon points="${fem?'34,0 40,0 44,-14':'40,6 48,6 54,-16'}" fill="#f0e8d4"/>`;
 if(c.scar==='nose')s+=`<path d="M${ex-12},${ey+10} L${ex+18},${ey+6}" stroke="${shade(c.skin,.6)}" stroke-width="3.5"/>`;else if(c.scar)s+=`<path d="M${ex-8},${ey-16} L${ex+6},${ey+14}" stroke="${shade(c.skin,.6)}" stroke-width="3.5"/>`;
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
function weaponSVG(kind,o,t){return weaponSVG0(kind,o,t)+(o.weaponWind?bladeWind(o.weaponWind,t,kind==='katana'?500:kind==='dagger'?180:460):'')}
function weaponSVG0(kind,o,t){const B=o.weaponColor||'#d8dee4',Gl=o.weaponGlow,H=o.weaponHilt||'#8a6a2a',pulse=.55+.45*Math.sin(t*3);
 const glow=(rx,ry,cy)=>Gl?`<ellipse cx="0" cy="${cy}" rx="${rx}" ry="${ry}" fill="${Gl}" opacity="${(.28*pulse).toFixed(2)}"/>`:'';
 const runes=(y0,y1)=>Gl?Array.from({length:6},(_,i)=>`<rect x="-4" y="${y0+(y1-y0)*i/6}" width="8" height="${(y1-y0)/10}" rx="2" fill="${Gl}" opacity="${(.6+.4*pulse).toFixed(2)}"/>`).join(''):'';
 switch(kind){
 case 'greatsword':case 'runeblade':{const L=kind==='runeblade'?540:520;const tr=o.weaponTranslucent;const guard=o.weaponGuard;
  if(guard==='spiked'||guard==='winged')return `${glow(90,340,-L/2)}<polygon points="-30,-60 30,-60 26,${-L} 0,${-L-70} -26,${-L}" fill="${B}" opacity="${tr?.72:1}"/><polygon points="0,-60 30,-60 26,${-L} 0,${-L-70}" fill="#000" opacity=".15"/><polyline points="-30,-60 -26,${-L} 0,${-L-70} 26,${-L} 30,-60" stroke="${Gl||'#fff'}" stroke-width="5" fill="none" opacity=".8"/><line x1="0" y1="-80" x2="0" y2="${-L}" stroke="#fff" stroke-opacity=".55" stroke-width="5"/>${runes(-L+40,-120)}
   ${guard==='spiked'?`<path d="M-34,-70 C-80,-60 -120,-90 -150,-150 C-120,-120 -100,-110 -84,-116 C-110,-150 -112,-190 -96,-220 C-84,-170 -60,-130 -30,-110Z M34,-70 C80,-60 120,-90 150,-150 C120,-120 100,-110 84,-116 C110,-150 112,-190 96,-220 C84,-170 60,-130 30,-110Z M-40,-40 C-90,-30 -130,0 -150,40 C-110,10 -80,0 -40,-10Z M40,-40 C90,-30 130,0 150,40 C110,10 80,0 40,-10Z" fill="${o.weaponHilt||B}"/><path d="M-26,-120 L0,-170 L26,-120 L0,-90Z" fill="${Gl||H}"/>`:`<path d="M-30,-60 C-90,-70 -150,-110 -180,-170 C-120,-130 -70,-110 -30,-100Z M30,-60 C90,-70 150,-110 180,-170 C120,-130 70,-110 30,-100Z" fill="${o.weaponHilt||H}"/>`}
   <rect x="-44" y="-66" width="88" height="30" rx="10" fill="${o.weaponHilt||H}"/><rect x="-11" y="-40" width="22" height="110" fill="#1e2422"/><path d="M-11,-20 L11,-6 M-11,6 L11,20 M-11,32 L11,46" stroke="${o.weaponHilt||H}" stroke-width="4"/><path d="M0,66 L18,86 L0,110 L-18,86Z" fill="${o.weaponHilt||H}"/>`;
  return `${glow(60,300,-L/2)}<polygon points="-24,-50 24,-50 20,${-L} 0,${-L-50} -20,${-L}" fill="${B}" opacity="${tr?.72:1}"/><polygon points="0,-50 24,-50 20,${-L} 0,${-L-50}" fill="#000" opacity=".18"/><line x1="0" y1="-60" x2="0" y2="${-L+10}" stroke="#000" stroke-opacity=".25" stroke-width="3"/>${runes(-L+40,-80)}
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
 if(st==='highponytail')s+=highPonyProfile(a,t);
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
 if(a.scar==='nose')s+=`<path d="M60,-60 L118,-70" stroke="${shade(skin,.6)}" stroke-width="7"/>`;else if(a.scar)s+=`<path d="M50,-140 L86,-50" stroke="${shade(skin,.6)}" stroke-width="7"/>`;
 if(a.paint)s+=`<path d="M34,-74 L104,-80 L100,-64 L36,-56Z" fill="${a.paint}" opacity=".85"/>`;
 if(g){const w=Math.sin(t*3)*8;s+=`<circle cx="70" cy="-91" r="46" fill="${g}" opacity=".35"/><circle cx="70" cy="-91" r="10" fill="${g}"/><path d="M60,-92 Q0,${-120+w} -110,${-160+w*2}" stroke="${g}" stroke-width="12" stroke-linecap="round" fill="none" opacity=".65"/>`}
 if(a.blindfold)s+=`<path d="M-100,-118 L112,-110 L110,-74 L-100,-80Z" fill="${a.blindfold}"/><path d="M-100,-100 Q-170,${-80+Math.sin(t*2)*14} -200,${-10+Math.sin(t*2.4)*10}" stroke="${a.blindfold}" stroke-width="22" fill="none"/>`;
 if(a.shades)s+=`<polygon points="40,-104 104,-104 100,-76 46,-76" fill="${a.shades}"/><line x1="40" y1="-100" x2="-40" y2="-90" stroke="#222" stroke-width="6"/><path d="M52,-98 L92,-98" stroke="#fff" stroke-opacity=".4" stroke-width="4"/>`;
 if(a.mask)s+=`<path d="M10,-50 L134,-46 L120,40 Q60,90 0,70Z" fill="${a.mask}"/>`;
 if(a.hood)s+=`<path d="M-130,250 Q-170,-220 10,-290 Q150,-296 ${a.hoodTip?190:150},${a.hoodTip?-150:-130} L120,-140 Q90,-230 0,-226 Q-90,-210 -100,-80 L-110,250Z" fill="${a.hood}"/><rect x="20" y="-140" width="110" height="50" fill="#000" opacity=".3"/>`;
 if(a.beard&&a.beard!==true)s+=`<path d="M70,30 Q100,90 120,40 L112,20 Q96,44 78,22Z" fill="${H}"/>`; // goatee etc.
 return s}

function head34Back(a,c,t){const H=a.hair||'#2a1a12',HD=shade(H,.72),fem=!!a.female,st=a.hairStyle||(fem?'long':'short'),sw=Math.sin(t*1.3)*8;let s='';
 if(a.hood)s+=`<path d="M-230,340 C-260,-120 -130,-320 40,-320 C190,-320 250,-180 230,-40 L210,340Z" fill="${shade(a.hood,.62)}"/>`;
if(st==='wild')s+=wildBack34(a,t);
 if(st==='highponytail')s+=highPony34(a,t);
 if(st==='long')s+=`<path d="M-175,-120 C-215,40 -205,200 ${-170+sw},340 L${150+sw},340 C175,200 175,40 145,-120Z" fill="${HD}"/>`;
 if(st==='ponytail')s+=`<path d="M-110,-170 C${-230+sw},-150 ${-260+sw},80 ${-210+sw*1.5},300 C${-200+sw},120 -170,-20 -90,-110Z" fill="${HD}"/>`;
 if(st==='bun'||st==='topknot')s+=`<circle cx="-70" cy="-235" r="58" fill="${HD}"/><circle cx="-80" cy="-250" r="20" fill="#fff" opacity=".12"/>`;
 if(st==='braid')s+=[0,1,2,3,4,5,6].map(i=>`<ellipse cx="${-150-i*5+sw*i*.15}" cy="${-10+i*48}" rx="30" ry="34" fill="${i%2?shade(H,.85):H}"/>`).join('');
 return s}
// ---------- 3/4-view portrait head (covers + "bust" shots) ----------
// local coords, facing right: near eye (-15,-30), far eye (95,-32), nose tip (112,48), mouth (58,112), chin (50,180),
// near ear (-140,0), neck bottom y≈270. Head top ≈ -240.
function head34(a,c,t){const skin=a.skin||'#e0b496',sD=shade(skin,.82),sDD=shade(skin,.66),H=a.hair||'#2a1a12',HD=shade(H,.72),HL=a.hairHi;
 const rim=c.pal.rim||'#fff',fem=!!a.female,E=EXPR[a.expr]||EXPR.neutral;const g=a.eyeGlow||(a.eyes==='glow'?(a.glowCol||c.pal.accent):null);
 const st=a.hairStyle||(fem?'long':'short');const sw=Math.sin(t*1.3)*8;let s='';
 // back layer (head34Back draws it separately so long hair can sit behind the shoulders)
 if(!a._noBack){s+=head34Back(a,c,t)}
 // neck (narrow, with the jaw's cast shadow)
 s+=`<g transform="scale(${fem?.86:1},1)"><path d="M-60,80 C-58,150 -62,200 -72,236 L80,236 C68,200 64,150 68,96Z" fill="${sD}"/><path d="M-64,100 C-20,170 30,180 70,132 L70,176 C30,214 -24,206 -62,160Z" fill="${sDD}" opacity=".75"/><path d="M-40,190 Q-16,214 -8,236 M44,186 Q34,214 32,236" stroke="${sDD}" stroke-width="4" fill="none" opacity=".45"/></g>`;
 // near ear (normal)
 if(!a.ears||a.ears==='human')s+=`<path d="M-102,-50 Q-136,-58 -136,-12 Q-134,30 -98,40Z" fill="${skin}"/><path d="M-110,-36 Q-124,-16 -112,20" stroke="${sDD}" stroke-width="5" fill="none"/><path d="M-102,-50 Q-136,-58 -136,-12" stroke="${rim}" stroke-width="3" fill="none" opacity=".4"/>`;
 // face: skull + angular jaw; far side shows temple, brow bump, cheekbone, hollow, jaw
 const FACE=`M-110,-110 C-120,-50 -118,0 -110,40 L-94,96 C-66,134 -16,166 30,172 C38,173 46,172 52,170 C74,166 92,150 100,128 C106,108 110,84 114,62 C120,40 126,14 126,-6 C124,-22 128,-38 132,-50 C134,-70 126,-96 120,-122 C100,-196 40,-230 -20,-226 C-76,-222 -104,-176 -110,-110Z`;
 s+=`<path d="${FACE}" fill="${skin}"/>`;
 // far-side shadow plane: temple → under the cheekbone → jaw
 s+=`<path d="M120,-122 C126,-96 134,-70 132,-50 C128,-38 124,-22 126,-6 C126,14 120,40 114,62 C110,84 106,108 100,128 C92,150 74,166 52,170 C72,140 84,104 88,70 C92,44 104,24 104,0 C102,-30 108,-70 120,-122Z" fill="${sD}"/>`;
 s+=`<path d="M104,4 C90,30 76,40 60,46 C80,52 94,60 100,72Z" fill="${sDD}" opacity=".35"/>`; // cheekbone hollow
 s+=`<path d="M-110,40 L-94,96 C-66,134 -30,158 6,170 C-40,140 -70,100 -84,40Z" fill="${sD}" opacity=".55"/>`; // soft near-jaw shade
 s+=`<ellipse cx="-4" cy="-30" rx="40" ry="20" fill="${sD}" opacity=".45"/><ellipse cx="88" cy="-32" rx="20" ry="17" fill="${sD}" opacity=".5"/>`; // sockets
 if(fem)s+=`<ellipse cx="-24" cy="34" rx="30" ry="15" fill="#e06a6a" opacity=".14"/>`;
 s+=`<path d="M120,-122 C126,-96 134,-70 132,-50 C128,-38 124,-22 126,-6 C126,14 120,40 114,62 C110,84 106,108 100,128 C92,150 74,166 52,170" stroke="${rim}" stroke-width="4" fill="none" opacity=".7"/>`;
 s+=`<path d="M-110,-110 C-120,-50 -118,0 -110,40 L-94,96 C-66,134 -16,166 30,172 C38,173 46,172 52,170" stroke="${shade(skin,.55)}" stroke-width="2.5" fill="none" opacity=".35"/>`;
 // nose: bridge from between the eyes, tip, nostril wing, small cast shadow
 s+=`<path d="M60,-40 C66,-8 80,22 98,40 C92,50 80,52 70,48 C70,20 64,-10 54,-36Z" fill="${sD}" opacity=".8"/><path d="M98,40 C94,52 80,56 66,50" stroke="${sDD}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M64,50 C56,52 48,48 46,42" stroke="${sDD}" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".7"/><path d="M52,60 C66,66 82,64 94,58" stroke="${sD}" stroke-width="6" fill="none" opacity=".6"/><path d="M50,-30 C56,0 66,22 80,34" stroke="#fff" stroke-opacity=".22" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 // eyes
 const op=(a.eyes==='closed'||a.expr==='dead')?0:Math.min(1.25,E.eye);
 const eye=(cx,cy,w,h,k,far)=>{const hh=h*Math.max(.12,op);const ir=Math.min(h*.6,hh*.85+2);const ix=cx+w*(far?.12:.1);
  let e=`<path d="M${cx-w/2},${cy+2} Q${cx-w*.1},${cy-hh} ${cx+w/2},${cy-3} Q${cx+w*.05},${cy+hh*.75} ${cx-w/2},${cy+2}Z" fill="#f4eee6"/>`;
  if(op>0)e+=`<circle cx="${ix}" cy="${cy-1}" r="${ir}" fill="${g||a.eye||'#4a3424'}"/><circle cx="${ix}" cy="${cy-1}" r="${ir*.45}" fill="${g?shade(g,.45):'#100a08'}"/><circle cx="${ix+ir*.35}" cy="${cy-ir*.4}" r="${ir*.26}" fill="#fff" opacity=".9"/>`;
  e+=`<path d="M${cx-w/2-3},${cy+3} Q${cx-w*.1},${cy-hh-4} ${cx+w/2+3},${cy-4}" stroke="#1a100c" stroke-width="${k}" fill="none" stroke-linecap="round"/><path d="M${cx-w*.35},${cy+hh*.6} Q${cx},${cy+hh*.95} ${cx+w*.4},${cy+hh*.3}" stroke="${sDD}" stroke-width="2" fill="none" opacity=".6"/>`;
  if(fem)e+=`<path d="M${cx+w/2},${cy-4} l9,-7" stroke="#1a100c" stroke-width="${k*.8}" stroke-linecap="round"/>`;
  if(g)e+=`<circle cx="${ix}" cy="${cy-1}" r="${ir*2.2}" fill="${g}" opacity=".22"/>`;return e};
 if(!a.blindfold&&!a.shades)s+=eye(-2,-30,62,23,5,0)+eye(90,-32,34,19,4,1);
 if(g&&!a.shades&&a.glowTrail!==false){const w=Math.sin(t*3)*6;s+=`<path d="M-32,-30 Q-90,${-44+w} -150,${-70+w*2}" stroke="${g}" stroke-width="5" stroke-linecap="round" fill="none" opacity=".35"/>`}
 // brows (angular, follow the brow ridge)
 const bb=E.bb*1.6,bf=E.bf*1.6;const hn=parseInt((H[0]==='#'?H.slice(1,7):'808080'),16),hl=.299*(hn>>16&255)+.587*(hn>>8&255)+.114*(hn&255);const BR=a.brow||(hl>170?shade(H,.55):H);
 s+=`<path d="M-38,${-54+bb} L-8,${-64+bb} L${24},${-58+bf}" stroke="${BR}" stroke-width="${fem?6:10}" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M72,${-60+bf} L92,${-66+bf} L110,${-58+bb}" stroke="${BR}" stroke-width="${fem?5:8}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
 // mouth (shorter on the far side), lower-lip shade, chin
 if(fem)s+=`<path d="M30,95 Q48,89 72,94 Q52,109 30,95Z" fill="${a.lip||'#c0605a'}"/>`;
 s+=`<path d="M28,96 Q50,${E.mouth==='down'?91:E.mouth==='up'?105:100} 74,94" stroke="#6a2e26" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M36,110 Q52,116 68,108" stroke="${sD}" stroke-width="5" fill="none" opacity=".7"/>`;
 if(!fem)s+=`<path d="M30,150 Q50,160 74,150" stroke="${sDD}" stroke-width="3" fill="none" opacity=".35"/>`;
 // beard
 if(a.beard===true)s+=`<path d="M-108,100 C-90,150 -30,200 50,198 C92,194 116,150 122,96 C110,120 96,130 84,124 Q60,140 36,124 C10,130 -20,118 -40,96 C-60,110 -90,110 -108,100Z" fill="${H}"/><path d="M36,118 Q58,128 82,116" stroke="${HD}" stroke-width="10" fill="none"/>`;
 else if(a.beard)s+=`<path d="M30,128 Q58,140 88,126 L82,190 Q56,206 36,186Z" fill="${H}"/><path d="M28,104 Q58,96 90,104 L88,112 Q58,104 30,112Z" fill="${H}"/>`;
 // front hair
 if(st!=='bald'&&!a.hood)s+=`<path d="M-104,-120 C-60,-170 40,-176 118,-120 L120,-96 C40,-140 -50,-136 -106,-86Z" fill="${sDD}" opacity=".35"/>`;
 if(st==='wild')s+=wildFront34(a,t);
 else if(st==='bald')s+=`<path d="M-80,-200 C-20,-226 60,-216 100,-180" stroke="#fff" stroke-opacity=".25" stroke-width="10" fill="none"/>`;
 else if(st==='mohawk')s+=`<path d="M-132,-92 C-140,-150 -100,-200 -40,-214 L-60,-200 C-100,-170 -120,-130 -124,-90Z" fill="${sDD}" opacity=".5"/><path d="M-120,-170 L-180,-290 L-110,-250 L-90,-340 L-40,-262 L0,-360 L40,-262 L96,-320 L100,-200 C60,-230 -60,-220 -120,-170Z" fill="${H}"/>`;
 else if(st==='spiky')s+=`<path d="M-150,-40 L-220,-110 L-160,-140 L-220,-230 L-110,-220 L-90,-330 L-20,-250 L60,-320 L80,-230 L170,-250 L140,-150 L190,-110 L140,-90 C120,-140 60,-160 10,-150 C-40,-130 -90,-100 -110,-50Z" fill="${H}"/>`;
 else if(fem&&(st==='long'))s+=`<path d="M-165,-40 C-185,-215 -20,-275 82,-238 C152,-212 162,-130 142,-80 C122,-130 82,-152 40,-150 C2,-122 -50,-122 -90,-82 C-110,-42 -120,40 -142,150 C-162,60 -168,0 -165,-40Z" fill="${H}"/><path d="M122,-124 C152,-62 162,40 ${152+sw*.5},170 L136,158 C142,40 134,-40 112,-104Z" fill="${H}"/>`;
 else if(st==='long')s+=`<path d="M-160,-30 C-182,-210 -30,-262 70,-236 C140,-216 156,-150 138,-100 C110,-140 60,-160 20,-148 C-30,-130 -80,-100 -110,-40 C-124,20 -130,80 -146,150 C-160,80 -164,20 -160,-30Z" fill="${H}"/>`;
 else s+=`<path d="M-150,-56 C-172,-202 -40,-262 60,-238 C132,-218 152,-150 134,-100 C110,-142 60,-162 20,-150 C-22,-140 -62,-110 -92,-62 C-112,-32 -126,-20 -138,-6Z" fill="${H}"/>${st==='ponytail'||st==='highponytail'||st==='bun'||st==='topknot'?`<path d="M-120,-150 C-90,-200 0,-232 60,-230" stroke="${HD}" stroke-width="8" fill="none"/>`:''}`;
 if(st==='highponytail')s+=highPonyFront34(a,t);
 if(st!=='bald'&&st!=='wild')s+=`<path d="M-90,-200 C-30,-232 40,-228 96,-196" stroke="#fff" stroke-opacity=".2" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-120,-150 C-60,-190 0,-196 40,-186" stroke="#fff" stroke-opacity=".1" stroke-width="6" fill="none"/>`;
 if(HL)s+=`<path d="M40,-236 C-20,-206 -86,-150 -118,-60 C-130,-10 -134,${fem?60:0} -138,${fem?140:20}" stroke="${HL}" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M30,-228 C-24,-200 -76,-150 -100,-90" stroke="#fff" stroke-opacity=".35" stroke-width="6" fill="none" stroke-linecap="round"/>`;
 // face marks / coverings
 if(a.stubble)s+=stubble34(a);
 if(a.scar==='nose')s+=noseScar34(a);else if(a.scar)s+=`<path d="M-34,-84 L-2,12" stroke="${sDD}" stroke-width="7" stroke-linecap="round"/><path d="M-28,-60 L-18,-56 M-20,-30 L-10,-26" stroke="${sDD}" stroke-width="4"/>`;
 if(a.paint)s+=`<path d="M-62,-42 L132,-46 L130,-22 L-58,-12Z" fill="${a.paint}" opacity=".85"/>`;
 if(a.tusks)s+=`<path d="M22,128 L34,126 L20,64Z" fill="#f2ead6"/><path d="M84,120 L94,118 L94,78Z" fill="#e2dac6"/>`;
 if(a.mask)s+=`<path d="M-112,36 C-60,24 60,14 132,24 L118,102 C110,140 86,175 50,180 C0,186 -62,162 -102,110Z" fill="${a.mask}"/><path d="M-112,36 C-60,24 60,14 132,24" stroke="#fff" stroke-opacity=".3" stroke-width="4" fill="none"/>`;
 if(a.blindfold)s+=`<path d="M-150,-62 L138,-68 L134,-6 L-150,-2Z" fill="${a.blindfold}"/><path d="M-150,-62 L138,-68" stroke="#fff" stroke-opacity=".2" stroke-width="4"/><path d="M-148,-30 Q${-220+sw},0 ${-250+sw},90" stroke="${a.blindfold}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-148,-20 Q${-200+sw},30 ${-210+sw},120" stroke="${shade(a.blindfold,.8)}" stroke-width="16" fill="none" stroke-linecap="round"/>`;
 if(a.shades)s+=`<path d="M-54,-48 L22,-48 L16,-12 L-48,-12Z" fill="${a.shades}"/><path d="M74,-50 L120,-50 L116,-18 L78,-18Z" fill="${a.shades}"/><path d="M22,-42 L74,-44 M-54,-44 L-136,-24" stroke="#222" stroke-width="5"/><path d="M-40,-42 L6,-42 M84,-44 L108,-44" stroke="#fff" stroke-opacity=".5" stroke-width="4"/>${g?`<circle cx="-16" cy="-30" r="70" fill="${g}" opacity=".18"/>`:''}`;
 if(a.hood)s+=`<path d="M-210,340 C-240,-100 -130,-310 40,-310 C176,-310 230,-190 ${a.hoodTip?236:210},${a.hoodTip?-40:-60} L170,-70 C160,-170 110,-212 30,-212 C-62,-212 -132,-160 -152,-56 C-164,60 -152,200 -132,340Z" fill="${a.hood}"/><path d="M-210,340 C-240,-100 -130,-310 40,-310 L30,-212 C-62,-212 -132,-160 -152,-56 C-164,60 -152,200 -132,340Z" fill="#000" opacity=".2"/><path d="M-150,-70 C-120,-180 40,-210 160,-90 L150,-30 C60,-120 -60,-110 -150,-30Z" fill="#000" opacity=".28"/>`;
 // ears that stick out (after hair/hood)
 if(a.ears==='elf'||a.ears==='long'||a.ears==='pointed'){const tip=a.ears==='long'?[-400,-250]:a.ears==='elf'?[-310,-180]:[-210,-110];
  s+=`<path d="M-104,-44 L${tip[0]},${tip[1]} Q-164,20 -102,54Z" fill="${skin}"/><path d="M-132,-24 L${tip[0]+50},${tip[1]+34} Q-170,16 -128,34Z" fill="${sDD}" opacity=".55"/><path d="M-122,-44 L${tip[0]},${tip[1]}" stroke="${rim}" stroke-width="4" opacity=".7"/>`}
 if(a.horns)s+=`<path d="M-84,-176 C-150,-270 -240,-306 -330,-286 C-246,-262 -176,-210 -132,-140Z" fill="${shade(a.horns,.72)}"/><path d="M36,-206 C26,-310 -44,-390 -160,-410 C-66,-358 -14,-296 -12,-196Z" fill="${a.horns}"/><path d="M30,-220 C18,-320 -50,-386 -150,-404" stroke="${rim}" stroke-opacity=".6" stroke-width="6" fill="none"/>${[0,1,2,3].map(i=>`<path d="M${20-i*28},${-250-i*36} l18,10" stroke="#000" stroke-opacity=".25" stroke-width="5"/>`).join('')}`;
 if(a.crownStyle==='shards')s+=shardCrown34(a,t);
 else if(a.crown)s+=`<path d="M-120,-200 L100,-226 L106,-280 L70,-246 L44,-300 L14,-244 L-20,-310 L-44,-240 L-80,-286 L-96,-226 L-130,-256Z" fill="${a.crownCol||'#e0b84e'}"/><path d="M-120,-200 L100,-226 L102,-206 L-118,-180Z" fill="${shade(a.crownCol||'#e0b84e',.65)}"/>${a.crownGlow?`<path d="M-130,-256 L-96,-226 L-80,-286 L-44,-240 L-20,-310 L14,-244 L44,-300 L70,-246 L106,-280" stroke="${a.crownGlow}" stroke-width="5" fill="none" opacity=".8"/>`:''}`;
 if(a.tiara)s+=`<path d="M-130,-150 C-60,-220 60,-230 130,-170" stroke="#e0c060" stroke-width="9" fill="none"/><path d="M0,-222 l14,-30 l14,30Z" fill="#e0c060"/><circle cx="14" cy="-212" r="9" fill="${a.gem||'#4ab0e0'}"/>`;
 if(a.helm)s+=`<path d="M-170,-40 C-190,-230 -40,-300 60,-280 C170,-260 180,-120 150,-70 L120,-70 L120,-100 C60,-100 -40,-100 -110,-80 L-120,40 L-170,40Z" fill="${a.helm}"/><path d="M-110,-80 C-40,-100 60,-100 120,-100" stroke="#111" stroke-width="12"/>`;
 return s}

// ---------- extra signature pieces: wild hair, shard crown, tendrils ----------
// wild = big, wind-blown long hair made of tapered locks (3/4 portrait coords)
function lockPath(x0,y0,x1,y1,bend,w){const mx=(x0+x1)/2+bend,my=(y0+y1)/2;const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L*w,ny=dx/L*w;
 return `M${x0+nx},${y0+ny} Q${mx+nx*.6},${my+ny*.6} ${x1},${y1} Q${mx-nx*.6},${my-ny*.6} ${x0-nx},${y0-ny}Z`}
function wildBack34(a,t){const H=a.hair||'#e8eef0',HD=shade(H,.7),r=rng(17);let s='';const sw=Math.sin(t*1.2)*10;
 s+=`<path d="M-150,-200 C-260,-120 -280,60 -250,240 C-230,300 -170,330 -120,320 L150,320 C200,300 230,200 220,60 C215,-60 190,-170 120,-230Z" fill="${HD}"/>`;
 for(let i=0;i<16;i++){const ang=-170+i*12+r()*8,a0=ang*Math.PI/180;const x0=Math.cos(a0)*120,y0=-60+Math.sin(a0)*150;const len=160+r()*160;
  const x1=x0+Math.cos(a0)*len*.7+sw*(i%3-1),y1=y0+Math.abs(Math.sin(a0))*len*.3+len*.55;s+=`<path d="${lockPath(x0,y0,x1,y1,(r()-.5)*80,22+r()*16)}" fill="${i%3?HD:shade(H,.82)}"/>`}
 return s}
function wildFront34(a,t){const H=a.hair||'#e8eef0',HL=shade(H,1.08)||'#fff',HD=shade(H,.78),sw=Math.sin(t*1.4)*6;let s='';
 // crown mass
 s+=`<path d="M-160,-40 C-190,-200 -60,-275 50,-252 C150,-232 175,-150 150,-90 C130,-130 96,-150 60,-150 C30,-150 -10,-140 -50,-110 C-90,-80 -120,-30 -140,40Z" fill="${H}"/>`;
 // locks falling over the forehead + framing the face on both sides
 const L=[[-30,-200,-70,-96,-18,26],[20,-206,30,-104,20,22],[70,-190,108,-100,14,18],[110,-170,150,-80,-4,14],[-140,-130,-170,170,-30,28],[-128,-150,-152,80,6,20],[136,-130,158,150+sw,24,20],[150,-110,168,50,8,12],[-160,-90,-205,230,-20,24]];
 L.forEach((p,i)=>{const d=lockPath(p[0],p[1],p[2],p[3]+(i%2?sw:0),p[4],p[5]);s+=`<path d="${d}" fill="${i<4?H:shade(H,.9)}"/><path d="M${p[0]},${p[1]} Q${(p[0]+p[2])/2+p[4]},${(p[1]+p[3])/2} ${p[2]},${p[3]+(i%2?sw:0)}" stroke="${HD}" stroke-width="3" fill="none" opacity=".55"/>`});
 s+=`<g fill="none" stroke-linecap="round"><path d="M-110,-210 C-40,-245 40,-240 100,-200" stroke="#fff" stroke-opacity=".45" stroke-width="9"/><path d="M-130,-150 C-150,-60 -150,40 -160,140" stroke="#fff" stroke-opacity=".25" stroke-width="6"/><path d="M-20,-190 C-30,-140 -50,-100 -66,-50" stroke="#fff" stroke-opacity=".3" stroke-width="5"/><path d="M120,-150 C140,-80 146,0 150,100" stroke="#fff" stroke-opacity=".25" stroke-width="5"/></g>`;
 return s}
// tall glowing crystal shards rising from the head (crownStyle:'shards')
function shardCrown34(a,t){const col=a.crownCol||'#6af0d0',gl=a.crownGlow||col,p=.6+.4*Math.sin(t*2.6);
 const sh=[[-70,-215,-110,-330,16],[-10,-238,-10,-440,20],[55,-232,90,-370,16],[110,-205,160,-300,12]];
 return `<ellipse cx="0" cy="-330" rx="200" ry="150" fill="${gl}" opacity="${(.12*p).toFixed(2)}"/>`+sh.map(([x0,y0,x1,y1,w])=>`<polygon points="${x0-w},${y0} ${x0+(x1-x0)*.45-w*.6},${y0+(y1-y0)*.55} ${x1},${y1} ${x0+(x1-x0)*.45+w*.6},${y0+(y1-y0)*.55} ${x0+w},${y0}" fill="${col}" opacity=".9"/><polyline points="${x0},${y0} ${x1},${y1}" stroke="#fff" stroke-opacity=".7" stroke-width="3"/><circle cx="${x1}" cy="${y1}" r="10" fill="#fff" opacity="${(.5*p).toFixed(2)}"/>`).join('')+
 `<path d="M-120,-196 C-50,-232 60,-236 140,-200" stroke="${col}" stroke-width="10" fill="none"/>`}
// thorny tendrils (dark ribbons with a glowing edge) – cover space 1080×1440
function tendril(pts,w,col,edge){// pts: [x0,y0,c1x,c1y,c2x,c2y,x1,y1]
 const P=(k)=>{const u=1-k;return [u*u*u*pts[0]+3*u*u*k*pts[2]+3*u*k*k*pts[4]+k*k*k*pts[6],u*u*u*pts[1]+3*u*u*k*pts[3]+3*u*k*k*pts[5]+k*k*k*pts[7]]};
 const A=[],B=[];let thorns='';for(let i=0;i<=24;i++){const k=i/24,[x,y]=P(k),[x2,y2]=P(Math.min(1,k+.01)),dx=x2-x||.001,dy=y2-y,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,ww=w*(1-k*.92);
  A.push(`${(x+nx*ww).toFixed(1)},${(y+ny*ww).toFixed(1)}`);B.unshift(`${(x-nx*ww).toFixed(1)},${(y-ny*ww).toFixed(1)}`);
  if(i%5===3)thorns+=`<polygon points="${x+nx*ww},${y+ny*ww} ${x+nx*(ww+w*.9)+dx/L*w*.6},${y+ny*(ww+w*.9)+dy/L*w*.6} ${x+nx*ww+dx/L*w*.7},${y+ny*ww+dy/L*w*.7}" fill="${col}"/>`}
 return `<polygon points="${A.join(' ')} ${B.join(' ')}" fill="${col}"/>${thorns}<polyline points="${A.join(' ')}" stroke="${edge}" stroke-width="3" fill="none" opacity=".55"/>`}
function coverTendrils(col,edge,lt,front){const r=rng(front?31:13);let s='';const n=front?3:7;
 for(let i=0;i<n;i++){const side=i%2?1:-1,x0=540+side*(120+r()*200),y0=front?1440:1100+r()*300,wob=Math.sin(lt*.8+i)*30;
  const x1=540+side*(380+r()*260),y1=front?1000+r()*200:300+r()*500;
  s+=tendril([x0,y0,x0+side*60+wob,y0-200,x1-side*200,y1+260+wob,x1+wob,y1],front?26:18+r()*20,col,edge)}
 return s}

// ---------- high ponytail · wing pauldron · sash + tassets + ribbons · stubble · wind (e.g. a wandering swordsman) ----------
// hairStyle:'highponytail' = hair swept back and tied high on the crown; a big spiky tail streams back in the wind
function highPony34(a,t){const H=a.hair||'#5a3a26',HD=shade(H,.7),HM=shade(H,.85),sw=Math.sin(t*1.5)*12;const tx=-70,ty=-222;let s='';
 // full tail mass: rises from the tie, arcs back, streams out in the wind
 s+=`<path d="M${tx-20},${ty+20} C-120,-360 -260,-390 ${-400+sw},${-310+sw*.5} L${-470+sw},${-250+sw*.6} L${-410+sw},${-226+sw*.5} L${-480+sw},${-150+sw*.7} L${-400+sw},${-140+sw*.6} L${-440+sw},${-60+sw} L${-350+sw},${-90+sw*.8} L${-340+sw},${-10+sw} C-280,-120 -190,-150 ${tx+30},${ty+60}Z" fill="${HD}"/>`;
 const L=[[-200,-390,-40,46],[-330,-372,-24,42],[-450,-280,4,38],[-460,-170,26,36],[-410,-70,36,30]];
 L.forEach(([x,y,b,w],i)=>{const k=i/(L.length-1);s+=`<path d="${lockPath(tx,ty,x+sw*k,y+sw*.6*k,b,w)}" fill="${i%2?HM:H}"/>`});
 s+=`<g fill="none" stroke-linecap="round"><path d="M${tx},${ty} C-150,-330 -260,-360 -380,-300" stroke="#fff" stroke-opacity=".2" stroke-width="8"/><path d="M${tx},${ty-6} C-180,-290 -300,-260 -420,-200" stroke="#fff" stroke-opacity=".12" stroke-width="5"/><path d="M${tx},${ty} C-170,-250 -280,-200 -380,-110" stroke="#000" stroke-opacity=".2" stroke-width="5"/></g>`;
 return s}
function highPonyFront34(a,t){const H=a.hair||'#5a3a26',HD=shade(H,.72),sw=Math.sin(t*1.7)*5;const tie=a.hairTie||'#8a2a22';
 // swept-back strands on the skull, the tie, two loose locks framing the face
 return `<g fill="none" stroke-linecap="round"><path d="M80,-226 C20,-246 -40,-236 -70,-222" stroke="${HD}" stroke-width="6"/><path d="M110,-160 C40,-206 -20,-222 -66,-214" stroke="${HD}" stroke-width="5" opacity=".7"/><path d="M-120,-120 C-110,-170 -90,-200 -70,-214" stroke="${HD}" stroke-width="5" opacity=".7"/></g>
  <g transform="translate(-72,-220) rotate(-30)"><rect x="-26" y="-14" width="52" height="28" rx="8" fill="${tie}"/><path d="M-26,-4 L26,-4 M-26,6 L26,6" stroke="#000" stroke-opacity=".3" stroke-width="3"/></g>
  <path d="${lockPath(-70,-196,-118+sw,40,-34,16)}" fill="${H}"/><path d="${lockPath(60,-214,128+sw,-30,30,13)}" fill="${H}"/><path d="${lockPath(20,-216,40+sw,-110,10,10)}" fill="${HD}"/>`}
function highPonySmall(c,t){const H=c.hair,HD=shade(H,.75),sw=Math.sin(t*1.8+(c.seed||0))*7;
 return `<path d="M-18,-96 C-50,-128 -90,-124 ${-118+sw},${-92+sw*.4} C-96,-90 -86,-74 ${-104+sw},${-44+sw} C-70,-70 -44,-74 -14,-82Z" fill="${HD}"/><path d="${lockPath(-18,-94,-116+sw,-70,-10,8)}" fill="${H}"/><rect x="-28" y="-104" width="16" height="10" rx="3" transform="rotate(-30 -20 -99)" fill="${c.hairTie||'#8a2a22'}"/>`}
function highPonyProfile(a,t){const H=a.hair||'#5a3a26',HD=shade(H,.72),sw=Math.sin(t*1.4)*12;
 return `<path d="M-40,-262 C-150,-360 -300,-360 ${-420+sw},${-250+sw*.5} C-350,-230 -300,-190 ${-380+sw},${-80+sw} C-280,-150 -160,-180 -30,-230Z" fill="${HD}"/>${[[-260,-360,-30,26],[-400,-280,0,24],[-420,-150,30,22],[-330,-40,30,18]].map(([x,y,b,w],i)=>`<path d="${lockPath(-40,-250,x+sw*i/3,y,b,w)}" fill="${i%2?HD:H}"/>`).join('')}<rect x="-62" y="-272" width="44" height="26" rx="7" transform="rotate(-35 -40 -259)" fill="${a.hairTie||'#8a2a22'}"/>`}
// light stubble on the jaw + a scar across the nose bridge (scar:'nose'), 3/4 head coords
function stubble34(a){const H=a.hair||'#3a2a1e';return `<path d="M-104,70 L-94,96 C-66,134 -16,166 30,172 C52,172 80,162 98,134 C104,116 108,96 110,80 C96,104 86,118 70,124 Q50,130 30,124 C0,128 -40,116 -70,92 C-84,84 -96,78 -104,70Z" fill="${shade(H,.8)}" opacity=".32"/><path d="M28,108 Q52,100 78,104" stroke="${shade(H,.8)}" stroke-opacity=".3" stroke-width="7" fill="none"/>`}
function noseScar34(a){const sk=a.skin||'#e0b496';return `<path d="M14,-6 L122,-20" stroke="${shade(sk,.55)}" stroke-width="9" stroke-linecap="round"/><path d="M14,-2 L122,-16" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>`}
// pauldronStyle:'wing' – stacked curved blade plates fanning out from one shoulder (pd local coords, outward = +x)
function wingPauldron(col,trim,s=1){let o='';const P=[[-62,.6],[-40,.7],[-18,.8],[4,.9],[26,1]];
 // overlapping steel lames fanning out and down from the shoulder like a folded wing, gold edges, rivets
 P.forEach(([r,k],i)=>{const c=shade(col,k);o+=`<g transform="rotate(${r})"><path d="M-60,20 C-40,-60 40,-96 190,-86 L214,-60 C150,-30 70,0 -40,50Z" fill="${c}"/><path d="M190,-86 L214,-60 C150,-30 70,0 -40,50" stroke="${trim}" stroke-width="8" fill="none" stroke-linejoin="round"/><path d="M-30,-14 C20,-60 90,-80 170,-78" stroke="#fff" stroke-opacity=".3" stroke-width="5" fill="none"/><circle cx="20" cy="-20" r="6" fill="${trim}"/></g>`});
 o+=`<path d="M-120,46 Q-110,-76 0,-90 Q100,-78 120,20 Q56,56 0,52 Q-64,62 -120,46Z" fill="${col}"/><path d="M-110,36 Q0,-30 112,14" stroke="${trim}" stroke-width="10" fill="none"/><path d="M-84,-44 Q0,-80 74,-52" stroke="#fff" stroke-opacity=".4" stroke-width="8" fill="none"/><path d="M-120,46 Q-64,62 0,52 Q56,56 120,20" stroke="#000" stroke-opacity=".3" stroke-width="6" fill="none"/>`;
 return `<g transform="scale(${s})">${o}</g>`}
// flowing cloth ribbon (sash tails, scarves) along a cubic bezier, forked tail end
function ribbon(pts,w,col,t,ph=0){const P=(k)=>{const u=1-k;return [u*u*u*pts[0]+3*u*u*k*pts[2]+3*u*k*k*pts[4]+k*k*k*pts[6],u*u*u*pts[1]+3*u*u*k*pts[3]+3*u*k*k*pts[5]+k*k*k*pts[7]]};
 const A=[],B=[];for(let i=0;i<=20;i++){const k=i/20;let [x,y]=P(k);const [x2,y2]=P(Math.min(1,k+.02));const dx=x2-x||.001,dy=y2-y,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L;const wv=Math.sin(t*3+ph+k*6)*w*.9*k;x+=nx*wv;y+=ny*wv;const ww=w*(1-k*.25);
  A.push(`${(x+nx*ww).toFixed(1)},${(y+ny*ww).toFixed(1)}`);B.unshift(`${(x-nx*ww).toFixed(1)},${(y-ny*ww).toFixed(1)}`)}
 const end=P(1),pre=P(.93);const tip=`${(end[0]+(end[0]-pre[0])*.3).toFixed(1)},${(end[1]+(end[1]-pre[1])*.3).toFixed(1)}`;
 return `<polygon points="${A.join(' ')} ${tip} ${B.join(' ')}" fill="${col}"/><polyline points="${A.join(' ')}" stroke="#fff" stroke-opacity=".18" stroke-width="3" fill="none"/>`}
// wind spiral wrapped around a blade (weaponWind), weapon-local coords: grip (0,0), tip ≈ (0,-520)
function bladeWind(col,t,L=520){let s='';for(let k=0;k<3;k++){const ph=t*4+k*2.1;let d='';for(let i=0;i<=26;i++){const u=i/26,y=-40-u*L*1.05,x=Math.sin(ph+u*12)*(26+u*30);d+=(i?'L':'M')+x.toFixed(1)+','+y.toFixed(1)}
  s+=`<path d="${d}" stroke="${col}" stroke-width="${5-k}" fill="none" stroke-linecap="round" opacity="${.55-k*.12}" stroke-dasharray="70 40" stroke-dashoffset="${(-t*260-k*60).toFixed(0)}"/>`}
 return s}
// whirlwind rings around a figure: back half (behind) or front half (in front). cx,cy centre, R radius, n rings stacked upward
function whirlRings(cx,cy,R,n,col,t,front){let s='';for(let i=0;i<n;i++){const y=cy-i*R*.42,rx=R*(1-i*.08)+Math.sin(t*2+i)*14,ry=rx*.22,ph=(t*1.6+i*.7)%(Math.PI*2);
  const a0=front?0:Math.PI,a1=front?Math.PI:Math.PI*2;let d='';for(let k=0;k<=24;k++){const a=a0+(a1-a0)*k/24;d+=(k?'L':'M')+(cx+Math.cos(a)*rx).toFixed(1)+','+(y+Math.sin(a)*ry).toFixed(1)}
  s+=`<path d="${d}" stroke="${col}" stroke-width="${front?7:5}" fill="none" stroke-linecap="round" opacity="${front?.6:.35}" stroke-dasharray="${120+i*20} ${50+i*10}" stroke-dashoffset="${(-t*400*(front?1:-1)+i*90).toFixed(0)}"/>`}
 return s}
// a tornado funnel (cover + fx 'tornado'): spiralling streaks narrowing to the ground
function tornado(x,yb,h,w,col,t){let s='';for(let i=0;i<14;i++){const u=i/13,y=yb-u*h,rx=w*(.12+u*.88)/2,ry=rx*.28,sh=Math.sin(t*2.4+u*5)*w*.08;
  s+=`<ellipse cx="${(x+sh).toFixed(1)}" cy="${y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="none" stroke="${col}" stroke-width="${3+u*4}" stroke-dasharray="${(rx*1.4).toFixed(0)} ${(rx*.6).toFixed(0)}" stroke-dashoffset="${(-t*500+i*40).toFixed(0)}" opacity="${(.25+u*.35).toFixed(2)}"/>`}
 return `<g>${s}<path d="M${x-w*.06},${yb} C${x-w*.2},${yb-h*.5} ${x-w*.45},${yb-h*.8} ${x-w*.5},${yb-h} L${x+w*.5},${yb-h} C${x+w*.45},${yb-h*.8} ${x+w*.2},${yb-h*.5} ${x+w*.06},${yb}Z" fill="${col}" opacity=".1"/></g>`}
// drifting leaves carried by the wind
function windLeaves(lt,seed,n,col,x0=0,x1=1920,y0=0,y1=1080){const r=rng(seed);let s='';for(let i=0;i<n;i++){const sp=180+r()*260,x=x0+((r()*(x1-x0)+lt*sp)%(x1-x0)),y=y0+r()*(y1-y0)+Math.sin(lt*2+i)*30,rot=(lt*200+i*47)%360,sz=6+r()*9;
  s+=`<path d="M0,-${sz} Q${sz*.7},0 0,${sz} Q-${sz*.7},0 0,-${sz}Z" fill="${i%3?col:shade(col,.75)}" transform="translate(${x.toFixed(0)},${y.toFixed(0)}) rotate(${rot.toFixed(0)})" opacity=".85"/>`}
 return s}
function windStreaks(lt,seed,n,col,W=1920,H=1080){const r=rng(seed);let s='';for(let i=0;i<n;i++){const len=160+r()*340,x=((r()*W*1.4+lt*(900+r()*600))%(W*1.4))-W*.2,y=r()*H,bend=(r()-.5)*60;
  s+=`<path d="M${x.toFixed(0)},${y.toFixed(0)} q${(len/2).toFixed(0)},${bend.toFixed(0)} ${len.toFixed(0)},${(bend*.4).toFixed(0)}" stroke="${col}" stroke-width="${(1.5+r()*3).toFixed(1)}" stroke-linecap="round" fill="none" opacity="${(.15+r()*.3).toFixed(2)}"/>`}
 return s}
