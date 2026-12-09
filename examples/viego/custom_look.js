// 佛耶戈的特征卡（look）。手写镜头里，破败之后的佛耶戈都用 viego({...}) 画，造型统一来自这里。
// 同一张卡也在 look.json 里，用来出封面：python3 scripts/cover.py examples/viego
// 写法见 references/look.md：先搜角色长相（或用用户给的参考图），挑 3–5 个最有辨识度的特征。
const VIEGO_LOOK={skin:'#e4d8ce',hair:'#e6eeee',hairStyle:'wild',eyeGlow:'#5af0c8',crown:false,crownStyle:'shards',crownCol:'#7af6d8',crownGlow:'#5af0c8',
 body:'#141c22',sleeve:'#141c22',legs:'#10161a',cape:'#0a1214',capeD:'#060c0e',pauldron:'#1c262c',spikes:true,spikeCol:'#26343a',trim:'#4ad8b8',
 rim:'#7af0c4',beard:false};
const VIEGO_BLADE={weapon:'greatsword',weaponGuard:'spiked',weaponTranslucent:true,weaponColor:'#4ae8c0',weaponHilt:'#2a8a78',weaponGlow:'#8afce0'};
// o: position / pose / walk / scale ... ; traits always come from the look card. Pass blade:true to hold the sword.
function viego(o){const t=Object.assign({},o,VIEGO_LOOK,o.blade?VIEGO_BLADE:{});if(o.crownStyle===false)t.crownStyle=null;return king(t)}
