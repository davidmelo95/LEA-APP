import type {AreaId,Profile,RewardProgress,RoomSlot,WardrobeSlot,WardrobeSelection,WorldId,WorldObjectKind} from '../types/lea';
import {ALL_AREAS,getLevelsForArea} from './levels';
import {WORLD_LIST,WORLDS} from './worlds';
import {getWorldRewards} from './rewardsCatalog';
import {INTERACTIVE_STORIES} from './stories';
import {THEMED_WEARABLES} from './themedWardrobe';
import {originalDesign} from './originalWardrobeDesigns';

/** Games retain their own performance record but cannot mint reward currency or treasures. */
export const isLearningRewardArea=(area:AreaId)=>area!=='memorama'&&area!=='rompecabezas'&&area!=='logica';

export const SLOTS: {id:WardrobeSlot;name:string}[]=[{id:'head',name:'Cabeza'},{id:'face',name:'Lentes'},{id:'clothes',name:'Ropa'},{id:'back',name:'Espalda'},{id:'neck',name:'Cuello'},{id:'hand',name:'Mano'}];
export const ROOM_SLOTS: {id:RoomSlot;name:string}[]=[{id:'bed',name:'Cama'},{id:'rug',name:'Tapete'},{id:'window',name:'Ventana'},{id:'plant',name:'Planta'},{id:'shelf',name:'Estante'},{id:'lamp',name:'Lámpara'},{id:'toy',name:'Juguete'},{id:'wall',name:'Cuadro'}];
export type Rule = {kind:'free'}|{kind:'stars';n:number}|{kind:'world';world:WorldId;n:number}|{kind:'studyWorld';world:WorldId;n:number}|{kind:'mastered';area?:AreaId;n:number}|{kind:'sessions';area?:AreaId;n:number}|{kind:'mission';mission:string}|{kind:'variety';n:number}|{kind:'collections';n:number}|{kind:'stories';n:number};
export interface Prize {id:string;name:string;rule:Rule;price?:number}
export interface Wearable extends Prize {slot:WardrobeSlot;shape:string;color:string;world?:WorldId;legacy?:string;motif?:WorldObjectKind}
export interface Furniture extends Prize {slot:RoomSlot;color:string;world:WorldId;motif?:WorldObjectKind}
export const MISSIONS=[
 {id:'letters_math',name:'Letras y números',areas:['abc','numeros'],n:1},
 {id:'write_read',name:'Escribo y leo',areas:['escritura','mono'],n:1},
 {id:'story_puzzle',name:'Historias y palabras',areas:['cuentos','silabas'],n:1},
 {id:'add_sub',name:'Sumo y resto',areas:['sumas','restas'],n:1},
 {id:'memory_logic',name:'Mente matemática',areas:['numeros','restas'],n:2},
 {id:'syllable_story',name:'De sílabas a cuentos',areas:['silabas','cuentos'],n:2},
 {id:'numbers_write',name:'Números que dibujo',areas:['numeros','escritura'],n:3},
 {id:'words_memory',name:'Palabras y letras',areas:['mono','abc'],n:3},
] as const satisfies ReadonlyArray<{id:string;name:string;areas:readonly AreaId[];n:number}>;
const free=(slot:WardrobeSlot,shape:string,name:string,color:string,id:string):Wearable=>({id,slot,shape,name,color,rule:{kind:'free'}});
const initial:Wearable[]=[
 free('head','bow','Moño de bienvenida','#dba1be','start_bow'),free('head','cap','Gorra de paseo','#8caec8','start_cap'),
 free('face','round','Lentes redondos','#9279bb','start_round'),free('face','mask','Antifaz de juego','#8bb5a3','start_mask'),
 free('clothes','dress','Vestidito de flores','#d9a0ba','start_dress'),free('clothes','vest','Chaleco de paseo','#9fb9a1','start_vest'),
 free('back','butterfly','Alitas suaves','#c1a9dc','start_wings'),free('back','cape','Capa de algodón','#90afce','start_cape'),
 free('neck','bowtie','Corbatín','#b49bd0','start_bowtie'),free('neck','scarf','Bufanda suave','#dfb581','start_scarf'),
 free('hand','balloon','Globo de paseo','#e7abbb','start_balloon'),free('hand','book','Libro de aventuras','#8cba9e','start_book')
];
const legacyMeta = [
 ['flor','head','flower','Flor mágica','#dfa1bc',1],['medalla','neck','medal','Medalla estrella','#e6c268',3],['lentes','face','square','Lentes geniales','#879ebd',5],
 ['sombrero','head','wizard','Sombrero mago','#a58bc7',8],['capa','back','cape','Capa de héroe','#cf8993',12],['corona','head','crown','Corona real','#e7c16c',16],
 ['alas','back','butterfly','Alas brillantes','#baa3da',20],['varita','hand','wand','Varita mágica','#e2b3cb',25],['mochila','back','pack','Mochila aventura','#9cb99a',32],['casco','head','helmet','Casco estelar','#9ec6dc',40]
] as const;
const legacy:Wearable[]=legacyMeta.map(([id,slot,shape,name,color,n])=>({id:'legacy_'+id,legacy:id,slot,shape,name,color,rule:{kind:'stars',n}}));
const learning:Wearable[]=[
 {id:'learn_read',slot:'face',shape:'heart',name:'Lentes de lectora y lector',color:'#d79eb9',rule:{kind:'mastered',area:'abc',n:1}},
 {id:'learn_math',slot:'clothes',shape:'jacket',name:'Chaqueta de los números',color:'#8cb7a2',rule:{kind:'mastered',area:'numeros',n:1}},
 ...MISSIONS.map((m,i):Wearable=>({id:'mission_'+m.id,slot:(['face','clothes','hand','neck','clothes','hand','neck','hand'] as const)[i],shape:['star','overalls','book','medal','sweater','lantern','scarf','telescope'][i],name:['Antifaz de las letras','Peto de artista','Libro de cuentos','Medalla de las sumas','Suéter de las matemáticas','Farol de las palabras','Bufanda de exploración','Catalejo de las palabras'][i],color:['#b2a2d5','#99bcad','#c9a1c7','#ecc77b','#9eb8dc','#e6be87','#dba1b5','#92b6c6'][i],rule:{kind:'mission',mission:m.id}}))
];
const shapes:Record<WardrobeSlot,readonly [string,string][]>={
 head:[['crown','Corona'],['flower','Diadema de flores'],['wizard','Sombrero mágico'],['cap','Gorra'],['bow','Moño'],['helmet','Casco'],['sunhat','Sombrero de paseo'],['tiara','Tiara']],
 face:[['round','Lentes redondos'],['square','Lentes cuadrados'],['heart','Lentes corazón'],['star','Antifaz estrella'],['mask','Antifaz'],['goggles','Gafas de exploración']],
 clothes:[['dress','Vestido'],['vest','Chaleco'],['jacket','Chaqueta'],['sweater','Suéter'],['overalls','Peto'],['tunic','Túnica']],
 back:[['butterfly','Alas de mariposa'],['dragon','Alas de dragón'],['cape','Capa'],['pack','Mochila'],['fairy','Alas de hada'],['shell','Mochila de concha']],
 neck:[['scarf','Bufanda'],['bowtie','Corbatín'],['medal','Medalla'],['beads','Collar de cuentas'],['ribbon','Lazo'],['bandana','Pañuelo']],
 hand:[['wand','Varita'],['book','Libro'],['balloon','Globo'],['lantern','Farol'],['telescope','Catalejo'],['flower','Ramo'],['shield','Escudo'],['bag','Bolso']]
};
const used=[...initial,...legacy,...learning];
const remaining=Object.fromEntries(SLOTS.map(s=>[s.id,16-used.filter(a=>a.slot===s.id).length])) as Record<WardrobeSlot,number>;
const worldWearables:Wearable[]=[];
WORLD_LIST.forEach((w,index)=>{
 const taken=new Set<WardrobeSlot>();
 for(let j=0;j<2;j++){
  const slots=SLOTS.map(s=>s.id).filter(s=>remaining[s]>0&&!taken.has(s));
  const slot=(slots.length?slots:SLOTS.map(s=>s.id).filter(s=>remaining[s]>0)).sort((a,b)=>remaining[b]-remaining[a])[0];
  taken.add(slot);remaining[slot]--;
  const list=shapes[slot];const [shape,label]=list[(index+j*3)%list.length];
  worldWearables.push({id:'wear_'+w.id+'_'+j,slot,shape,name:label+' · '+w.shortName,color:j===0?w.palette.cloth:w.palette.secondary,world:w.id,motif:w.objects[j],rule:{kind:'world',world:w.id,n:j===0?2:4}});
 }
});
const refreshOriginal=(item:Wearable):Wearable=>{const design=originalDesign(item.id);return design?{...item,slot:design[0],name:design[1],shape:'original_'+item.id}:item;};
export const WARDROBE: Wearable[]=[...initial,...worldWearables,...legacy,...learning].map(refreshOriginal).concat(THEMED_WEARABLES);
export const FURNITURE:Furniture[]=WORLD_LIST.flatMap((w,i)=>[0,1].map(j=>{
 const slot=ROOM_SLOTS[(i*2+j)%8];return {id:'room_'+w.id+'_'+j,slot:slot.id,name:slot.name+' · '+w.shortName,color:j?w.palette.secondary:w.palette.cloth,world:w.id,motif:w.objects[j+2],rule:{kind:'world',world:w.id,n:j===0?1:5}};
}));
export const TROPHIES:Prize[]=[
 ...ALL_AREAS.flatMap(a=>[1,5,10].map(n=>({id:'trophy_'+a.id+'_'+n,name:a.title+' · '+n+(n===1?' nivel dominado':' niveles dominados'),rule:{kind:'mastered' as const,area:a.id,n}}))),
 {id:'trophy_first',name:'Mi primera aventura',rule:{kind:'sessions',n:1}},
 {id:'trophy_ten',name:'Diez aventuras',rule:{kind:'sessions',n:10}},
 {id:'trophy_variety',name:'Exploro cinco áreas',rule:{kind:'variety',n:5}},
 {id:'trophy_all',name:'Exploro todas las áreas',rule:{kind:'variety',n:11}},
 {id:'trophy_collection',name:'Mi primera colección completa',rule:{kind:'collections',n:1}},
 {id:'trophy_stories',name:'Cuatro cuentos terminados',rule:{kind:'stories',n:4}},
 {id:'trophy_twenty',name:'Veinte niveles dominados',rule:{kind:'mastered',n:20}}
];
export const STICKER_COLLECTIONS=Array.from({length:16},(_,i)=>{const pair=WORLD_LIST.slice(i*2,i*2+2);return {id:'stickers_'+i,name:pair.map(w=>w.shortName).join(' y '),stickers:pair.flatMap(w=>[0,1].map(j=>({id:'sticker_'+w.id+'_'+j,name:getWorldRewards(w.id)[j?3:0].name,world:w.id,art:getWorldRewards(w.id)[j?3:0].objectKind,rule:{kind:'world' as const,world:w.id,n:j?4:1}})))}});
export const SHOP_WEARABLES:Wearable[]= ([
 {id:'shop_rose',name:'Corona de rosas',slot:'head',shape:'flower',color:'#d98da4',rule:{kind:'free'},price:2},
 {id:'shop_glasses',name:'Gafas de colores',slot:'face',shape:'heart',color:'#9fc9df',rule:{kind:'free'},price:2},
 {id:'shop_coat',name:'Chaqueta de paseo',slot:'clothes',shape:'jacket',color:'#e5b975',rule:{kind:'free'},price:3},
 {id:'shop_dragon',name:'Alas de dragón celestes',slot:'back',shape:'dragon',color:'#8db4d0',rule:{kind:'free'},price:4},
 {id:'shop_ribbon',name:'Pañuelo de estrellas',slot:'neck',shape:'bandana',color:'#c3a1de',rule:{kind:'free'},price:2},
 {id:'shop_lamp',name:'Farol de paseo',slot:'hand',shape:'lantern',color:'#e6c17c',rule:{kind:'free'},price:3}
] satisfies Wearable[]).map(refreshOriginal);
export const SHOP_FURNITURE:Furniture[]=ROOM_SLOTS.map((s,i)=>({id:'shop_room_'+s.id,name:s.name+' de colores',slot:s.id,color:['#a2c9d7','#d9a7c3','#aed1ad','#e4bd80'][i%4],world:'hadas',rule:{kind:'free'},price:2+i%3}));
export const ALL_WEARABLES=[...WARDROBE,...SHOP_WEARABLES];
export const ALL_FURNITURE=[...FURNITURE,...SHOP_FURNITURE];
const PRIZES:Prize[]=[...ALL_WEARABLES,...ALL_FURNITURE,...TROPHIES,...STICKER_COLLECTIONS.flatMap(c=>c.stickers)];
const nonnegative=(x:unknown)=>typeof x==='number'&&Number.isFinite(x)?Math.max(0,Math.floor(x)):0;
export function worldProgress(p:Profile,id:WorldId){return Math.max(nonnegative(p.collectibles?.[id]),getWorldRewards(id).filter(r=>(p.unlockedRewardIds??[]).includes(r.id)).length)}
export function learningWorldProgress(p:Profile,id:WorldId){
 const saved=p.rewardProgress?.learningByWorld;
 return saved?nonnegative(saved[id]):(p.sessions??[]).filter(s=>s.worldId===id&&isLearningRewardArea(s.area)&&s.totalItems>0).length;
}
export function areaProgress(p:Profile,area:AreaId){
 const skills=Object.values(p.skills??{}).filter(s=>s.area===area).reduce((n,s)=>n+nonnegative(s.sessionsCompleted),0);
 return Math.max(nonnegative(p.rewardProgress?.sessionsByArea?.[area]),skills,(p.sessions??[]).filter(s=>s.area===area).length);
}
export function sessionProgress(p:Profile){return Math.max(WORLD_LIST.reduce((n,w)=>n+worldProgress(p,w.id),0),ALL_AREAS.reduce((n,a)=>n+areaProgress(p,a.id),0),(p.sessions??[]).length)}
export function missionProgress(p:Profile,id:string){const m=MISSIONS.find(m=>m.id===id);return m?{value:m.areas.reduce((n,a)=>n+Math.min(m.n,areaProgress(p,a)),0),target:m.n*m.areas.length}:{value:0,target:1}}
export function progressFor(p:Profile,r:Rule):{value:number;target:number;label:string}{
 switch(r.kind){
 case 'free':return {value:1,target:1,label:'Disponible desde el inicio'};
 case 'stars':return {value:nonnegative(p.totalStarsEarned),target:r.n,label:r.n+' estrellas acumuladas'};
 case 'world':return {value:worldProgress(p,r.world),target:r.n,label:r.n+' aventuras en '+WORLDS[r.world].shortName};
 case 'studyWorld':return {value:learningWorldProgress(p,r.world),target:r.n,label:r.n+' sesiones de aprendizaje en '+WORLDS[r.world].shortName};
 case 'sessions':return {value:r.area?areaProgress(p,r.area):sessionProgress(p),target:r.n,label:r.n+' aventuras terminadas'};
 case 'mastered':{const ids=new Set(p.completedLevels??[]);return {value:r.area?getLevelsForArea(r.area).filter(l=>ids.has(l.id)).length:ids.size,target:r.n,label:r.n+' niveles dominados'+(r.area?' de '+ALL_AREAS.find(a=>a.id===r.area)?.title:'')}}
 case 'mission':return {...missionProgress(p,r.mission),label:MISSIONS.find(m=>m.id===r.mission)?.name??'Misión'};
 case 'variety':return {value:ALL_AREAS.filter(a=>areaProgress(p,a.id)>0).length,target:r.n,label:'Practica '+r.n+' áreas'};
 case 'collections':return {value:WORLD_LIST.filter(w=>worldProgress(p,w.id)>=10).length,target:r.n,label:'Completa '+r.n+' colección'};
 case 'stories':return {value:new Set(p.rewardProgress?.storyIds??[]).size,target:r.n,label:'Termina '+r.n+' cuentos distintos'};
 }
}
export function isEarned(p:Profile,item:Prize){if(p.rewardProgress?.earnedIds?.includes(item.id))return true;if(item.price!==undefined)return false;const legacyItem=WARDROBE.find(a=>a.id===item.id)?.legacy;if(legacyItem&&((p.unlockedAccessories??[]) as string[]).includes(legacyItem))return true;const v=progressFor(p,item.rule);return v.value>=v.target}
export function normalizeRewardProgress(p:Profile):RewardProgress {
 const raw=p.rewardProgress;const allowed=new Set(PRIZES.map(p=>p.id));
 const rp:RewardProgress={learningByWorld:Object.fromEntries(WORLD_LIST.map(w=>[w.id,learningWorldProgress(p,w.id)])),sessionsByArea:Object.fromEntries(ALL_AREAS.map(a=>[a.id,areaProgress(p,a.id)])),storyIds:[...new Set((Array.isArray(raw?.storyIds)?raw.storyIds:[]).filter(id=>INTERACTIVE_STORIES.some(s=>s.id===id)))],earnedIds:(Array.isArray(raw?.earnedIds)?raw.earnedIds:[]).filter(id=>allowed.has(id)),wardrobe:{},room:{},customWardrobe:raw?.customWardrobe??Boolean(Object.keys(raw?.wardrobe??{}).length),spentStars:Math.min(nonnegative(raw?.spentStars),nonnegative(p.totalStarsEarned))};
 const merged={...p,rewardProgress:rp};
 rp.earnedIds=[...new Set([...rp.earnedIds,...PRIZES.filter(a=>isEarned(merged,a)).map(a=>a.id)])];
 const w=raw?.wardrobe??{};for(const slot of SLOTS){const selected=w[slot.id];const item=ALL_WEARABLES.find(a=>a.id===selected?.id&&a.slot===slot.id);if(selected&&item&&isEarned(merged,item))rp.wardrobe[slot.id]={id:item.id,color:selected.color===1||selected.color===2?selected.color:0}}
 if(!raw){const item=legacy.find(a=>a.legacy===p.accessoryId||(p.accessoryId==='estrella'&&a.legacy==='medalla'));if(item){rp.earnedIds=[...new Set([...rp.earnedIds,item.id])];rp.wardrobe[item.slot]={id:item.id,color:0};rp.customWardrobe=true}}
 for(const slot of ROOM_SLOTS){const item=ALL_FURNITURE.find(a=>a.id===raw?.room?.[slot.id]&&a.slot===slot.id);if(item&&isEarned(merged,item))rp.room[slot.id]=item.id}
 rp.roomPositions={};for(const slot of ROOM_SLOTS){const pos=raw?.roomPositions?.[slot.id];if(pos&&Number.isFinite(pos.x)&&Number.isFinite(pos.y))rp.roomPositions[slot.id]={x:Math.min(360,Math.max(0,pos.x)),y:Math.min(300,Math.max(0,pos.y))};}
 if(WARDROBE.some(a=>a.id===raw?.goalId&&!isEarned(merged,a)))rp.goalId=raw?.goalId;
 return rp;
}
export function finishRewardProgress(before:Profile,after:Profile,area:AreaId,storyId?:string,studyWorld?:WorldId):RewardProgress {
 const old=normalizeRewardProgress(before);
 const next={...old,learningByWorld:studyWorld&&isLearningRewardArea(area)?{...old.learningByWorld,[studyWorld]:learningWorldProgress(before,studyWorld)+1}:old.learningByWorld,sessionsByArea:{...old.sessionsByArea,[area]:areaProgress(before,area)+1},storyIds:[...new Set([...old.storyIds,...(storyId?[storyId]:[])])]};
 return normalizeRewardProgress({...after,rewardProgress:next});
}
export function nextWearable(p:Profile,world?:WorldId){const locked=WARDROBE.filter(a=>!isEarned(p,a));const selected=locked.find(a=>a.id===p.rewardProgress?.goalId);if(selected)return selected;const local=locked.filter(a=>a.world===world);const general=locked.filter(a=>a.rule.kind==='stars'||a.rule.kind==='mission'||a.rule.kind==='mastered');const candidates=[...new Set([...local,...general,...locked])];return candidates.sort((a,b)=>{const x=progressFor(p,a.rule),y=progressFor(p,b.rule);return y.value/y.target-x.value/x.target})[0]}
export function equipWearable(p:Profile,id:string,color:0|1|2=0):RewardProgress {
 const rp=normalizeRewardProgress(p);const item=ALL_WEARABLES.find(a=>a.id===id);if(item&&isEarned({...p,rewardProgress:rp},item)){rp.wardrobe={...rp.wardrobe,[item.slot]:{id,color}};rp.customWardrobe=true;}return rp;
}
export function wearableColor(item:Wearable,color:0|1|2){return color===1?'#b4a1d5':color===2?'#8db9ac':item.color}
export function chapterUnlocked(p:Profile,index:number){return index===0||(p.rewardProgress?.storyIds??[]).includes(INTERACTIVE_STORIES[index-1]?.id)||['abc','mono','silabas','cuentos'].reduce((n,a)=>n+areaProgress(p,a as AreaId),0)>=index*2}

export function starBalance(p:Profile){return Math.max(0,nonnegative(p.totalStarsEarned)-nonnegative(p.rewardProgress?.spentStars))}
export function buyPrize(p:Profile,id:string):RewardProgress{const rp=normalizeRewardProgress(p);const item=PRIZES.find(x=>x.id===id);if(!item||item.price===undefined||isEarned({...p,rewardProgress:rp},item)||starBalance({...p,rewardProgress:rp})<item.price)return rp;rp.spentStars=(rp.spentStars??0)+item.price;rp.earnedIds=[...new Set([...rp.earnedIds,id])];return rp;}
