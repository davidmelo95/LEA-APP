import type {AreaId,CollectibleCategory,CompanionAccessoryId,GrantedCollectibleRecord,Profile,RewardDispenserState,RewardFocusTarget,RewardProgress,RoomSlot,WardrobeSlot,WorldId,WorldObjectKind,WorldRewardItem,RewardEconomy,RewardPace,SessionRecord} from '../types/lea';
import {ALL_AREAS,getLevelsForArea} from './levels';
import {WORLD_LIST,WORLDS} from './worlds';
import {ALL_REWARDS,getRewardById,getWorldRewards} from './rewardsCatalog';
import {getOutfitReward} from './pets';
import {getEligibleWorlds} from '../engine/worldRotation';
import {INTERACTIVE_STORIES} from './stories';
import {THEMED_WEARABLES} from './themedWardrobe';
import {STUDY_TOPICS,getStudyTopic,getTopicStatus} from '../engine/topicStudy';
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
// Original IDs and slots are preserved; each world now has two hand-authored silhouettes.
const worldWearables:Wearable[]=WORLD_LIST.flatMap(w=>[0,1].map(j=>{
 const id='wear_'+w.id+'_'+j;const design=originalDesign(id)!;
 return {id,slot:design[0],shape:'original_'+id,name:design[1],color:j===0?w.palette.cloth:w.palette.secondary,world:w.id,motif:w.objects[j],rule:{kind:'world',world:w.id,n:j===0?2:4}};
}));
const refreshOriginal=(item:Wearable):Wearable=>{const design=originalDesign(item.id);return design?{...item,slot:design[0],name:design[1],shape:'original_'+item.id}:item;};
export const WARDROBE: Wearable[]=[...initial,...worldWearables,...legacy,...learning,...THEMED_WEARABLES].map(refreshOriginal);
export const FURNITURE:Furniture[]=WORLD_LIST.flatMap((w,i)=>[0,1].map(j=>{
 const slot=ROOM_SLOTS[(i*2+j)%8];return {id:'room_'+w.id+'_'+j,slot:slot.id,name:slot.name+' · '+w.shortName,color:j?w.palette.secondary:w.palette.cloth,world:w.id,motif:w.objects[j+2],rule:{kind:'world',world:w.id,n:j===0?1:5}};
}));
export const TROPHIES:Prize[]=[
 ...ALL_AREAS.flatMap(a=>[1,5,10].map(n=>({id:'trophy_'+a.id+'_'+n,name:a.title+' · '+n+(n===1?' nivel dominado':' niveles dominados'),rule:{kind:'mastered' as const,area:a.id,n}}))),
 {id:'trophy_first',name:'Mi primera aventura',rule:{kind:'sessions',n:1}},
 {id:'trophy_ten',name:'Diez aventuras',rule:{kind:'sessions',n:10}},
 {id:'trophy_variety',name:'Exploro cinco áreas',rule:{kind:'variety',n:5}},
 {id:'trophy_all',name:'Exploro todas las materias educativas',rule:{kind:'variety',n:11}},
 {id:'trophy_collection',name:'Mi primera colección completa',rule:{kind:'collections',n:1}},
 {id:'trophy_stories',name:'Cuatro cuentos terminados',rule:{kind:'stories',n:4}},
 {id:'trophy_twenty',name:'Veinte niveles dominados',rule:{kind:'mastered',n:20}}
];
export const STICKER_COLLECTIONS=Array.from({length:16},(_,i)=>{const pair=WORLD_LIST.slice(i*2,i*2+2);return {id:'stickers_'+i,name:pair.map(w=>w.shortName).join(' y '),stickers:pair.flatMap(w=>[0,1].map(j=>({id:'sticker_'+w.id+'_'+j,name:getWorldRewards(w.id)[j?3:0].name,world:w.id,art:getWorldRewards(w.id)[j?3:0].objectKind,rule:{kind:'world' as const,world:w.id,n:j?4:1}})))}});
export const SHOP_WEARABLES:Wearable[]= ([
 {id:'shop_rose',name:'Corona de rosas',slot:'head',shape:'flower',color:'#d98da4',rule:{kind:'free'},price:15},
 {id:'shop_glasses',name:'Gafas de colores',slot:'face',shape:'heart',color:'#9fc9df',rule:{kind:'free'},price:25},
 {id:'shop_coat',name:'Chaqueta de paseo',slot:'clothes',shape:'jacket',color:'#e5b975',rule:{kind:'free'},price:40},
 {id:'shop_dragon',name:'Alas de dragón celestes',slot:'back',shape:'dragon',color:'#8db4d0',rule:{kind:'free'},price:100},
 {id:'shop_ribbon',name:'Pañuelo de estrellas',slot:'neck',shape:'bandana',color:'#c3a1de',rule:{kind:'free'},price:25},
 {id:'shop_lamp',name:'Farol de paseo',slot:'hand',shape:'lantern',color:'#e6c17c',rule:{kind:'free'},price:65}
] satisfies Wearable[]).map(refreshOriginal);
export const SHOP_FURNITURE:Furniture[]=ROOM_SLOTS.map((s,i)=>({id:'shop_room_'+s.id,name:s.name+' de colores',slot:s.id,color:['#a2c9d7','#d9a7c3','#aed1ad','#e4bd80'][i%4],world:'hadas',rule:{kind:'free'},price:[15,25,40,65][i%4]}));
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
function legacyEarned(p:Profile,item:Prize){if(p.rewardProgress?.earnedIds?.includes(item.id))return true;if(item.price!==undefined)return false;const legacyItem=WARDROBE.find(a=>a.id===item.id)?.legacy;if(legacyItem&&((p.unlockedAccessories??[]) as string[]).includes(legacyItem))return true;const v=progressFor(p,item.rule);return v.value>=v.target}

export const REWARD_PACES:Record<RewardPace,{label:string;thresholds:readonly number[]}>={
 rapido:{label:'Rápido',thresholds:[1,3,5,8,12,20]},
 equilibrado:{label:'Equilibrado',thresholds:[2,4,8,12,20,30]},
 extendido:{label:'Extendido',thresholds:[2,6,12,20,35,50]},
 coleccionista:{label:'Coleccionista',thresholds:[3,10,20,35,60,90]}
};
export const RARITIES=['Común','Poco común','Raro','Épico','Legendario','Mítico'] as const;
const emptyEconomy=():RewardEconomy=>({version:2,pace:'extendido',byWorld:Object.fromEntries(WORLD_LIST.map(w=>[w.id,0])),byArea:Object.fromEntries(ALL_AREAS.filter(a=>isLearningRewardArea(a.id)).map(a=>[a.id,0])),scopes:{},reviews:0,relocked:{}});
const units=(x:unknown)=>nonnegative(x);
export function rewardEconomy(p:Profile):RewardEconomy{
 const e=p.rewardProgress?.economy;if(e?.version!==2)return emptyEconomy();
 return {version:2,pace:Object.prototype.hasOwnProperty.call(REWARD_PACES,e.pace)?e.pace:'extendido',byWorld:Object.fromEntries(WORLD_LIST.map(w=>[w.id,units(e.byWorld?.[w.id])])),byArea:Object.fromEntries(ALL_AREAS.filter(a=>isLearningRewardArea(a.id)).map(a=>[a.id,units(e.byArea?.[a.id])])),scopes:Object.fromEntries(Object.entries(e.scopes??{}).filter(([k,v])=>k.length<=250&&v&&Number.isFinite(v.lastAt)&&Number.isFinite(v.day)&&Number.isFinite(v.count)).sort((a,b)=>b[1].lastAt-a[1].lastAt).slice(0,512)),reviews:units(e.reviews),relocked:Object.fromEntries(Object.entries(e.relocked??{}).filter(([id,n])=>ALL_WEARABLES.some(a=>a.id===id)&&Number.isFinite(n)&&n>=0))};
}
const currentEconomy=(p:Profile)=>p.rewardProgress?.economy??emptyEconomy();
const allUnits=(e:RewardEconomy)=>Object.values(e.byArea??{}).reduce((n,v)=>n+units(v),0);
const worldUnits=(e:RewardEconomy,id:WorldId)=>units(e.byWorld[id]);
const itemWorld=(item:Prize)=>(item as Wearable).world;
const itemUnits=(e:RewardEconomy,item:Prize)=>itemWorld(item)?worldUnits(e,itemWorld(item)!):allUnits(e);
export function wearableRarity(item:Prize):number{
 if(item.id.startsWith('wear_'))return item.id.endsWith('_0')?0:2;
 if(item.id.startsWith('atelier_'))return [1,3,4,5][Number(item.id.split('_').slice(-1)[0])]??0;
 if(item.price!==undefined)return item.price>=100?4:item.price>=65?3:item.price>=40?2:item.price>=25?1:0;
 if(item.rule.kind==='stars')return Math.min(4,Math.floor(item.rule.n/9));
 if(item.rule.kind==='mission'||item.rule.kind==='mastered')return 3;
 return 0;
}
const academicMastered=(p:Profile,area?:AreaId)=>{const ids=new Set(p.completedLevels??[]);return ALL_AREAS.filter(a=>isLearningRewardArea(a.id)&&(!area||area===a.id)).reduce((n,a)=>n+getLevelsForArea(a.id).filter(l=>ids.has(l.id)).length,0)};
const masteredTopics=(p:Profile)=>STUDY_TOPICS.filter(t=>t.steps.some(s=>isLearningRewardArea(s.level.area))&&p.topicStudy?.[t.id]&&getTopicStatus(t,p).ready).length;
const educationalMastery=(p:Profile)=>academicMastered(p)+masteredTopics(p);
const masteredItems=(p:Profile,category:string)=>Object.values(p.itemMastery??{}).filter(i=>i.category===category&&i.mastery>=85&&i.firstTryCorrect>=2).length;
const activeAreas=(e:RewardEconomy)=>Object.values(e.byArea).filter(n=>units(n)>=8).length;
const goal=(value:number,target:number,label:string)=>({value:Math.min(value,target),target,label});
function missionEvidence(p:Profile,id:string):{value:number;target:number;label:string}{
 const e=currentEconomy(p),m=MISSIONS.find(x=>x.id===id);
 if(!m)return goal(0,1,'Misión educativa');
 const pairs=m.areas.map(a=>Math.min(4,units(e.byArea[a])/4));
 const base=goal(pairs.reduce((a,b)=>a+b,0),8,'Practica ambas materias (4 sesiones válidas cada una)');
 if(base.value<base.target)return base;
 switch(id){
 case 'letters_math':return goal(academicMastered(p,'abc'),3,'Domina 3 niveles de letras');
 case 'write_read':return goal(masteredItems(p,'word'),20,'Domina 20 palabras');
 case 'story_puzzle':return goal(new Set(p.rewardProgress?.storyIds??[]).size,Math.min(15,INTERACTIVE_STORIES.length),'Completa cuentos distintos');
 case 'add_sub':return goal(academicMastered(p,'sumas')+academicMastered(p,'restas'),6,'Domina 6 niveles de sumas y restas');
 case 'memory_logic':return goal(e.reviews,5,'Realiza 5 repasos espaciados con éxito');
 case 'syllable_story':return goal(masteredTopics(p),20,'Domina 20 temas de estudio');
 case 'numbers_write':return goal(masteredItems(p,'number'),20,'Domina 20 números');
 case 'words_memory':return goal(masteredItems(p,'word'),100,'Domina 100 palabras');
 default:return base;
 }
}
export function progressForPrize(p:Profile,item:Prize){
 if(!p.rewardProgress?.economy)return progressFor(p,item.rule);
 const e=currentEconomy(p),r=item.rule,thresholds=REWARD_PACES[e.pace].thresholds;
 const reset=e.relocked[item.id],rarity=wearableRarity(item),world=itemWorld(item);
 const v=itemUnits(e,item),fresh=reset===undefined?v:Math.max(0,v-reset);
 const sessions=(n:number,label='sesiones de aprendizaje válidas')=>goal(Math.floor(fresh/4*100)/100,n,n+' '+label);
 if(item.price!==undefined)return reset===undefined?goal(1,1,'Disponible en la tienda'):sessions(4,'sesiones nuevas antes de volver a comprar');
 if(reset!==undefined&&!world){
  const index=WARDROBE.filter(a=>!a.world&&a.rule.kind===r.kind).findIndex(a=>a.id===item.id);
  const gate=sessions(r.kind==='free'?2+Math.max(0,index)*2:Math.max(4,thresholds[rarity])+Math.max(0,index)*2,'sesiones nuevas para recuperar esta prenda');
  if(gate.value<gate.target||r.kind==='free'||r.kind==='stars')return gate;
 }
 if(item.id.startsWith('wear_')||item.id.startsWith('atelier_')){
  const q=sessions(thresholds[rarity],'sesiones válidas en '+WORLDS[world!].shortName);
  if(q.value<q.target)return q;
  if(rarity===3)return goal(educationalMastery(p),3,'Domina 3 niveles o temas educativos');
  if(rarity===4){const a=goal(activeAreas(e),3,'Practica 3 materias diferentes');if(a.value<a.target)return a;return goal(MISSIONS.filter(m=>{const v=missionEvidence(p,m.id);return v.value>=v.target;}).length,1,'Completa una misión educativa');}
  if(rarity===5){const a=goal(educationalMastery(p),10,'Domina 10 niveles o temas educativos');return a.value<a.target?a:goal(e.reviews,5,'Realiza 5 repasos espaciados con éxito');}
  return q;
 }
 if(item.id.startsWith('room_'))return sessions(thresholds[item.id.endsWith('_0')?1:3],'sesiones válidas en '+WORLDS[world!].shortName);
 if(item.id.startsWith('sticker_'))return sessions(thresholds[item.id.endsWith('_0')?0:2],'sesiones válidas en '+WORLDS[world!].shortName);
 if(r.kind==='stars')return goal(nonnegative(p.totalStarsEarned),Math.max(12,r.n*5),'Estrellas acumuladas');
 if(r.kind==='mission')return missionEvidence(p,r.mission);
 // The catalog includes specific trophies for recreational boards. They recognize
 // completed levels, never mint stars, world credit, garments or furniture.
 if(r.kind==='mastered'&&item.id.startsWith('trophy_')&&r.area&&!isLearningRewardArea(r.area))return progressFor(p,r);
 if(r.kind==='mastered')return goal(academicMastered(p,r.area),item.id.startsWith('learn_')?3:r.n,'Niveles educativos dominados');
 if(r.kind==='sessions')return goal(Math.floor((r.area?units(e.byArea[r.area]):allUnits(e))/4),r.n,'Sesiones válidas');
 if(r.kind==='variety')return goal(activeAreas(e),Math.min(r.n,ALL_AREAS.filter(a=>isLearningRewardArea(a.id)).length),'Materias educativas practicadas');
 return progressFor(p,r);
}
export const COLLECTIBLE_CATEGORIES: readonly CollectibleCategory[] = ['wearable', 'furniture', 'sticker', 'treasure', 'trophy'];
const VALID_COLLECTIBLE_CATS = new Set<string>(COLLECTIBLE_CATEGORIES);
const ALL_STICKERS = STICKER_COLLECTIONS.flatMap((c) => c.stickers);
const FREE_STARTER_IDS = new Set(WARDROBE.filter((a) => a.rule.kind === 'free' && a.price === undefined).map((a) => a.id));

export function hasMetRequirement(p: Profile, item: Prize): boolean {
  if (item.price !== undefined) return false;
  if (item.rule.kind === 'free') return true;
  const v = progressForPrize(p, item);
  return v.value >= v.target;
}

export function isEarned(p: Profile, item: Prize) {
  if (!p.rewardProgress?.economy) return legacyEarned(p, item);
  if (p.rewardProgress.earnedIds.includes(item.id)) return true;
  if (item.price !== undefined) return false;
  if (p.rewardProgress.dispenser) {
    return item.rule.kind === 'free' && !Object.prototype.hasOwnProperty.call(p.rewardProgress.economy.relocked ?? {}, item.id);
  }
  const v = progressForPrize(p, item);
  return v.value >= v.target;
}

export function buildRewardFocusTarget(
  category: CollectibleCategory,
  id: string,
  worldId?: WorldId,
): RewardFocusTarget {
  if (category === 'wearable') {
    const w = ALL_WEARABLES.find((a) => a.id === id);
    return { section: 'vestidor', itemId: id, slot: w?.slot, worldId: w?.world ?? worldId, subView: 'items' };
  }
  if (category === 'furniture') {
    const f = ALL_FURNITURE.find((a) => a.id === id);
    return { section: 'casita', itemId: id, slot: f?.slot, worldId: f?.world ?? worldId };
  }
  if (category === 'sticker') {
    const s = ALL_STICKERS.find((a) => a.id === id);
    return { section: 'estampitas', itemId: id, worldId: s?.world ?? worldId };
  }
  if (category === 'trophy') {
    return { section: 'logros', itemId: id };
  }
  const reward = getRewardById(id);
  const wId = reward?.worldId ?? worldId;
  if (wId && reward && getOutfitReward(wId)?.id === reward.id) {
    return { section: 'vestidor', itemId: wId, worldId: wId, subView: 'outfits' };
  }
  return { section: 'tesoros', itemId: id, worldId: wId };
}
export function newlyEarnedPrizes(before:Profile,after:Profile):Prize[]{
  // Prioritize trophies, then all other categories. Never advertise a locked item.
  return [...TROPHIES,...ALL_WEARABLES,...ALL_FURNITURE,...STICKER_COLLECTIONS.flatMap(c=>c.stickers)]
    .filter(item=>item.rule.kind!=='free'&&!isEarned(before,item)&&isEarned(after,item));
}
export function setRewardPace(p:Profile,pace:RewardPace):RewardProgress{
 const rp=normalizeRewardProgress(p);return normalizeRewardProgress({...p,rewardProgress:{...rp,economy:{...rp.economy!,pace}}});
}
export function relockWearables(p:Profile,ids:string[],restore=false):Profile{
 const rp=normalizeRewardProgress(p),e=rp.economy!;
 const chosen=ALL_WEARABLES.filter(a=>ids.includes(a.id)&&(restore?Object.prototype.hasOwnProperty.call(e.relocked,a.id):isEarned({...p,rewardProgress:rp},a)));
 for(const item of chosen){
  if(restore){delete e.relocked[item.id];rp.earnedIds=[...new Set([...rp.earnedIds,item.id])];continue;}
  e.relocked[item.id]=itemUnits(e,item);rp.earnedIds=rp.earnedIds.filter(id=>id!==item.id);
  if(rp.wardrobe[item.slot]?.id===item.id)delete rp.wardrobe[item.slot];
 }
 const legacyIds=new Set(chosen.filter(x=>x.legacy).map(x=>x.legacy));
 return {...p,rewardProgress:rp,accessoryId:!restore&&legacyIds.has(p.accessoryId)?'none':p.accessoryId,unlockedAccessories:restore?p.unlockedAccessories:p.unlockedAccessories.filter(id=>!legacyIds.has(id)),updatedAt:Date.now()};
}
export interface LearningCredit {units:number;key:string;at:number;day:number;count:number;review:boolean;accuracy:number}
export function learningCredit(p:Profile,s:Pick<SessionRecord,'area'|'totalItems'|'autonomousAccuracy'|'timestamp'|'levelId'|'studyTopicId'|'studyStepId'|'gameType'|'monoMode'|'mathChallenge'|'assessment'>):LearningCredit{
 const e=currentEconomy(p),at=s.timestamp,day=Math.floor(at/86400000);
 const key=JSON.stringify([s.area,s.studyTopicId??'',s.studyStepId??'',s.levelId??'',s.monoMode?.type??'',s.monoMode?.value??'',s.mathChallenge?.max??0,s.area==='escritura'?s.gameType:'']);
 const prev=e.scopes[key],count=prev?.day===day?prev.count+1:1;
 const spaced=Boolean(prev&&at-prev.lastAt>=172800000),weak=s.autonomousAccuracy<85||(prev?.lastAccuracy??100)<85;
 const topic=getStudyTopic(s.studyTopicId);
 const mastered=Boolean((s.levelId&&p.completedLevels?.includes(s.levelId))||(topic&&getTopicStatus(topic,p).ready));
 const credit=!isLearningRewardArea(s.area)||s.totalItems<=0?0:!prev||spaced?4:weak&&count<=3?4:count<=2&&!mastered?4:count<=4?1:0;
 return {units:credit,key,at,day,count,accuracy:s.autonomousAccuracy,review:credit===4&&spaced&&s.autonomousAccuracy>=80&&s.assessment!==false};
}
export function earnsWorldTreasure(p:Profile,world:WorldId,credit:LearningCredit){
 const e=currentEconomy(p),step=REWARD_PACES[e.pace].thresholds[1]*4;
 const before=worldUnits(e,world);return credit.units>0&&Math.floor((before+credit.units)/step)>Math.floor(before/step);
}

export const DEFAULT_PET_ROOM_POS={x:153,y:226};
export const PET_ROOM_BOUNDS={maxX:306,maxY:240};
const clampPetCoord=(val:number,max:number)=>Math.min(max,Math.max(0,Math.round(val*10)/10));

function sanitizeDispenser(
  raw: RewardDispenserState,
  allowed: Set<string>,
  earnedSet: Set<string>,
): RewardDispenserState {
  const shortSessionProgress: 0 | 1 = raw.shortSessionProgress === 1 ? 1 : 0;
  const recentCategories = (Array.isArray(raw.recentCategories) ? raw.recentCategories : [])
    .filter((c): c is CollectibleCategory => VALID_COLLECTIBLE_CATS.has(c))
    .slice(-8);
  const pendingMeritIds = [
    ...new Set(
      (Array.isArray(raw.pendingMeritIds) ? raw.pendingMeritIds : []).filter(
        (id) => typeof id === 'string' && allowed.has(id) && !earnedSet.has(id),
      ),
    ),
  ];
  const out: RewardDispenserState = {
    shortSessionProgress,
    recentCategories,
    pendingMeritIds,
  };
  if (typeof raw.lastProcessedSessionId === 'string' && raw.lastProcessedSessionId.length > 0 && raw.lastProcessedSessionId.length <= 160) {
    out.lastProcessedSessionId = raw.lastProcessedSessionId;
  }
  const lg = raw.lastGranted;
  if (
    lg &&
    typeof lg.id === 'string' &&
    VALID_COLLECTIBLE_CATS.has(lg.category) &&
    typeof lg.name === 'string' &&
    Number.isFinite(lg.grantedAt) &&
    typeof lg.sessionId === 'string' &&
    lg.target &&
    typeof lg.target.section === 'string' &&
    typeof lg.target.itemId === 'string'
  ) {
    out.lastGranted = {
      id: lg.id,
      category: lg.category,
      name: lg.name,
      worldId: lg.worldId,
      grantedAt: lg.grantedAt,
      sessionId: lg.sessionId,
      target: lg.target,
    };
  }
  return out;
}

export function normalizeRewardProgress(p:Profile):RewardProgress {
 const raw=p.rewardProgress;const allowed=new Set(PRIZES.map(p=>p.id));
 const rp:RewardProgress={learningByWorld:Object.fromEntries(WORLD_LIST.map(w=>[w.id,learningWorldProgress(p,w.id)])),sessionsByArea:Object.fromEntries(ALL_AREAS.map(a=>[a.id,areaProgress(p,a.id)])),storyIds:[...new Set((Array.isArray(raw?.storyIds)?raw.storyIds:[]).filter(id=>INTERACTIVE_STORIES.some(s=>s.id===id)))],earnedIds:[...new Set((Array.isArray(raw?.earnedIds)?raw.earnedIds:[]).filter(id=>allowed.has(id)))],wardrobe:{},room:{},customWardrobe:raw?.customWardrobe??Boolean(Object.keys(raw?.wardrobe??{}).length),spentStars:Math.min(nonnegative(raw?.spentStars),nonnegative(p.totalStarsEarned))};
 if(!raw?.economy){const legacyProfile={...p,rewardProgress:rp};rp.earnedIds=[...new Set([...rp.earnedIds,...PRIZES.filter(a=>legacyEarned(legacyProfile,a)).map(a=>a.id)])];}
 rp.economy=rewardEconomy(p);
 if(raw?.dispenser){
  const relocked=rp.economy.relocked;
  for(const starterId of FREE_STARTER_IDS){
   if(!Object.prototype.hasOwnProperty.call(relocked,starterId)&&!rp.earnedIds.includes(starterId))rp.earnedIds.push(starterId);
  }
  const earnedSet=new Set(rp.earnedIds);
  rp.dispenser=sanitizeDispenser(raw.dispenser,allowed,earnedSet);
 }else{
  const mergedPre={...p,rewardProgress:rp};
  rp.earnedIds=[...new Set([...rp.earnedIds,...PRIZES.filter(a=>isEarned(mergedPre,a)).map(a=>a.id)])];
 }
 const merged={...p,rewardProgress:rp};
 for(const id of rp.earnedIds)delete rp.economy.relocked[id];
 const w=raw?.wardrobe??{};for(const slot of SLOTS){const selected=w[slot.id];const item=ALL_WEARABLES.find(a=>a.id===selected?.id&&a.slot===slot.id);if(selected&&item&&isEarned(merged,item))rp.wardrobe[slot.id]={id:item.id,color:selected.color===1||selected.color===2?selected.color:0}}
 if(!raw){const item=legacy.find(a=>a.legacy===p.accessoryId||(p.accessoryId==='estrella'&&a.legacy==='medalla'));if(item){rp.earnedIds=[...new Set([...rp.earnedIds,item.id])];rp.wardrobe[item.slot]={id:item.id,color:0};rp.customWardrobe=true}}
 for(const slot of ROOM_SLOTS){const item=ALL_FURNITURE.find(a=>a.id===raw?.room?.[slot.id]&&a.slot===slot.id);if(item&&isEarned(merged,item))rp.room[slot.id]=item.id}
 rp.roomPositions={};for(const slot of ROOM_SLOTS){const pos=raw?.roomPositions?.[slot.id];if(pos&&Number.isFinite(pos.x)&&Number.isFinite(pos.y))rp.roomPositions[slot.id]={x:Math.min(360,Math.max(0,pos.x)),y:Math.min(300,Math.max(0,pos.y))};}
 if(raw?.petPosition&&Number.isFinite(raw.petPosition.x)&&Number.isFinite(raw.petPosition.y))rp.petPosition={x:clampPetCoord(raw.petPosition.x,PET_ROOM_BOUNDS.maxX),y:clampPetCoord(raw.petPosition.y,PET_ROOM_BOUNDS.maxY)};
 if(WARDROBE.some(a=>a.id===raw?.goalId&&!isEarned(merged,a)))rp.goalId=raw?.goalId;
 return rp;
}
export function finishRewardProgress(before:Profile,after:Profile,area:AreaId,storyId?:string,studyWorld?:WorldId,credit?:LearningCredit):RewardProgress {
 const old=normalizeRewardProgress(before);
 const next={...old,learningByWorld:studyWorld&&isLearningRewardArea(area)?{...old.learningByWorld,[studyWorld]:learningWorldProgress(before,studyWorld)+1}:old.learningByWorld,sessionsByArea:{...old.sessionsByArea,[area]:areaProgress(before,area)+1},storyIds:[...new Set([...old.storyIds,...(storyId?[storyId]:[])])]};
 if(studyWorld&&credit&&credit.units>0&&isLearningRewardArea(area)){
  const e=old.economy!;e.byArea[area]=units(e.byArea[area])+credit.units;e.byWorld[studyWorld]=worldUnits(e,studyWorld)+credit.units;
  e.scopes[credit.key]={lastAt:credit.at,day:credit.day,count:credit.count,lastAccuracy:credit.accuracy};if(credit.review)e.reviews++;
 }else if(credit&&studyWorld&&isLearningRewardArea(area)&&old.economy!.scopes[credit.key]){const prev=old.economy!.scopes[credit.key];old.economy!.scopes[credit.key]={...prev,lastAt:credit.at,day:credit.day,count:credit.count,lastAccuracy:credit.accuracy};}
 return normalizeRewardProgress({...after,rewardProgress:next});
}

export interface SessionRewardParams {
  sessionId: string;
  area: AreaId;
  worldId: WorldId;
  totalItems: number;
  now: number;
}

export interface SessionRewardResult {
  profile: Profile;
  granted: GrantedCollectibleRecord | null;
  unlockedWorldReward: WorldRewardItem | null;
  shortSessionProgress: 0 | 1;
}

const isMeritGatedWearable = (item: Wearable) =>
  item.rule.kind === 'mastered' || item.rule.kind === 'mission' || item.rule.kind === 'stars';

/**
 * Balanced collectible dispenser (Iteration 3 · Spec Anexo AE):
 * - At most 1 new collectible per eligible completed session (independent of stars).
 * - Educational sessions with 6+ items: 1 collectible every completed session.
 * - Educational sessions with 1..5 items (including 4-activity sessions & short stories): 1 collectible per 2 completed sessions.
 * - Recreational games (memorama, rompecabezas, logica): excluded from guaranteed collectibles.
 * - Abandoned sessions (totalItems <= 0) and duplicate sessionIds are strictly ignored.
 * - Genuinely earned trophies and merit-gated wearables enter pendingMeritIds and are never lost.
 */
export function grantSessionReward(
  before: Profile,
  after: Profile,
  params: SessionRewardParams,
): SessionRewardResult {
  const beforeNorm = normalizeRewardProgress(before);
  const existingDispenser: RewardDispenserState = beforeNorm.dispenser
    ? {
        ...beforeNorm.dispenser,
        recentCategories: [...beforeNorm.dispenser.recentCategories],
        pendingMeritIds: [...beforeNorm.dispenser.pendingMeritIds],
      }
    : {
        shortSessionProgress: 0,
        recentCategories: [],
        pendingMeritIds: [],
      };

  // Idempotency: re-processing the same completed session never grants again.
  if (existingDispenser.lastProcessedSessionId === params.sessionId) {
    const stableRp: RewardProgress = {
      ...(after.rewardProgress ?? beforeNorm),
      earnedIds: [...beforeNorm.earnedIds],
      dispenser: existingDispenser,
    };
    const stableProfile: Profile = {
      ...after,
      rewardProgress: normalizeRewardProgress({ ...after, rewardProgress: stableRp }),
    };
    return {
      profile: stableProfile,
      granted: null,
      unlockedWorldReward: null,
      shortSessionProgress: existingDispenser.shortSessionProgress,
    };
  }

  // Abandoned session: do not alter dispenser or grant rewards.
  if (!Number.isFinite(params.totalItems) || params.totalItems <= 0) {
    return {
      profile: after,
      granted: null,
      unlockedWorldReward: null,
      shortSessionProgress: existingDispenser.shortSessionProgress,
    };
  }

  // Build normalized base preserving ALL historically earned IDs before enabling dispenser.
  const baseSource = after.rewardProgress ?? beforeNorm;
  const rpBase: RewardProgress = {
    ...baseSource,
    economy: baseSource.economy ?? beforeNorm.economy,
    earnedIds: [...new Set(beforeNorm.earnedIds)],
    dispenser: existingDispenser,
  };
  const nextProfile: Profile = {
    ...after,
    unlockedRewardIds: [...new Set(after.unlockedRewardIds ?? before.unlockedRewardIds ?? [])],
    unlockedAccessories: [...new Set(after.unlockedAccessories ?? before.unlockedAccessories ?? [])],
    collectibles: { ...(after.collectibles ?? before.collectibles) },
    rewardProgress: normalizeRewardProgress({ ...after, rewardProgress: rpBase }),
  };

  const rp = nextProfile.rewardProgress!;
  const dispenser = rp.dispenser!;
  const relocked = rp.economy?.relocked ?? {};
  const earnedSet = new Set(rp.earnedIds);
  const ownedTreasures = new Set(nextProfile.unlockedRewardIds ?? []);

  // Harvest genuinely earned merits (trophies & merit-gated wearables) without leaking them straight into earnedIds.
  const pendingSet = new Set(dispenser.pendingMeritIds.filter((id) => !earnedSet.has(id)));
  for (const trophy of TROPHIES) {
    if (!earnedSet.has(trophy.id) && !pendingSet.has(trophy.id) && hasMetRequirement(nextProfile, trophy)) {
      pendingSet.add(trophy.id);
    }
  }
  for (const w of WARDROBE) {
    if (
      isMeritGatedWearable(w) &&
      !earnedSet.has(w.id) &&
      !pendingSet.has(w.id) &&
      !Object.prototype.hasOwnProperty.call(relocked, w.id) &&
      hasMetRequirement(nextProfile, w)
    ) {
      pendingSet.add(w.id);
    }
  }
  dispenser.pendingMeritIds = [...pendingSet];
  dispenser.lastProcessedSessionId = params.sessionId;

  // Games are excluded from guaranteed collectibles, preserving any earned merits in pendingMeritIds.
  if (!isLearningRewardArea(params.area)) {
    return {
      profile: { ...nextProfile, rewardProgress: normalizeRewardProgress(nextProfile) },
      granted: null,
      unlockedWorldReward: null,
      shortSessionProgress: dispenser.shortSessionProgress,
    };
  }

  // Cadence check: 6+ grants every session; 1..5 (incl. 4-activity & short stories) grants 1 per 2 completed sessions.
  let shouldGrant = false;
  if (params.totalItems >= 6) {
    shouldGrant = true;
  } else if (dispenser.shortSessionProgress === 0) {
    dispenser.shortSessionProgress = 1;
    shouldGrant = false;
  } else {
    dispenser.shortSessionProgress = 0;
    shouldGrant = true;
  }

  if (!shouldGrant) {
    return {
      profile: { ...nextProfile, rewardProgress: normalizeRewardProgress(nextProfile) },
      granted: null,
      unlockedWorldReward: null,
      shortSessionProgress: dispenser.shortSessionProgress,
    };
  }

  const eligibleWorlds = new Set(getEligibleWorlds(nextProfile.worldRotation));
  const worldOrder = (wId?: WorldId) => {
    if (wId === params.worldId) return 0;
    if (wId && eligibleWorlds.has(wId)) return 1;
    return 2;
  };
  const isAvailableRelockSafe = (item: Prize) =>
    !Object.prototype.hasOwnProperty.call(relocked, item.id) || hasMetRequirement(nextProfile, item);

  // Build at most 1 eligible candidate per category.
  const candidates = new Map<CollectibleCategory, { id: string; name: string; worldId?: WorldId; reward?: WorldRewardItem; legacy?: CompanionAccessoryId }>();

  // 1. Trophy: strictly genuinely earned merits only.
  const trophyCandidate = dispenser.pendingMeritIds
    .map((id) => TROPHIES.find((t) => t.id === id))
    .find((t): t is Prize => Boolean(t && !earnedSet.has(t.id)));
  if (trophyCandidate) {
    candidates.set('trophy', { id: trophyCandidate.id, name: trophyCandidate.name });
  }

  // 2. Wearable: pending merit wearables first, else parent goalId (non-merit-gated), else active world/other world garments.
  const meritWearable = dispenser.pendingMeritIds
    .map((id) => WARDROBE.find((w) => w.id === id))
    .find((w): w is Wearable => Boolean(w && !earnedSet.has(w.id) && isAvailableRelockSafe(w)));
  const wearablePool = WARDROBE.filter(
    (w) =>
      w.price === undefined &&
      w.rule.kind !== 'free' &&
      !isMeritGatedWearable(w) &&
      !earnedSet.has(w.id) &&
      isAvailableRelockSafe(w),
  ).sort((a, b) => worldOrder(a.world) - worldOrder(b.world) || wearableRarity(a) - wearableRarity(b));
  const goalWearable = rp.goalId ? wearablePool.find((w) => w.id === rp.goalId) : undefined;
  const pickedWearable = meritWearable ?? goalWearable ?? wearablePool[0];
  if (pickedWearable) {
    candidates.set('wearable', {
      id: pickedWearable.id,
      name: pickedWearable.name,
      worldId: pickedWearable.world,
      legacy: pickedWearable.legacy as CompanionAccessoryId | undefined,
    });
  }

  // 3. Furniture: non-shop unowned room items (active world first).
  const furnitureCandidate = FURNITURE.filter(
    (f) => f.price === undefined && !earnedSet.has(f.id) && isAvailableRelockSafe(f),
  ).sort((a, b) => worldOrder(a.world) - worldOrder(b.world))[0];
  if (furnitureCandidate) {
    candidates.set('furniture', {
      id: furnitureCandidate.id,
      name: furnitureCandidate.name,
      worldId: furnitureCandidate.world,
    });
  }

  // 4. Sticker: unowned stickers (active world first).
  const stickerCandidate = ALL_STICKERS.filter(
    (s) => !earnedSet.has(s.id) && isAvailableRelockSafe(s),
  ).sort((a, b) => worldOrder(a.world) - worldOrder(b.world))[0];
  if (stickerCandidate) {
    candidates.set('sticker', {
      id: stickerCandidate.id,
      name: stickerCandidate.name,
      worldId: stickerCandidate.world,
    });
  }

  // 5. Treasure: unowned world treasures (active world first, 320 total).
  const treasureCandidate = [
    ...getWorldRewards(params.worldId),
    ...ALL_REWARDS.filter((r) => r.worldId !== params.worldId).sort(
      (a, b) => worldOrder(a.worldId) - worldOrder(b.worldId),
    ),
  ].find((r) => !ownedTreasures.has(r.id));
  if (treasureCandidate) {
    candidates.set('treasure', {
      id: treasureCandidate.id,
      name: treasureCandidate.name,
      worldId: treasureCandidate.worldId,
      reward: treasureCandidate,
    });
  }

  const availableCats = COLLECTIBLE_CATEGORIES.filter((cat) => candidates.has(cat));
  if (availableCats.length === 0) {
    // All collectibles exhausted: never invent rewards or hand out duplicates.
    return {
      profile: { ...nextProfile, rewardProgress: normalizeRewardProgress(nextProfile) },
      granted: null,
      unlockedWorldReward: null,
      shortSessionProgress: dispenser.shortSessionProgress,
    };
  }

  const recent = dispenser.recentCategories;
  const lastCat = recent.at(-1);
  const nonRepeating = availableCats.length > 1 ? availableCats.filter((c) => c !== lastCat) : availableCats;
  const window5 = recent.slice(-5);
  const lastTrophyIdx = recent.lastIndexOf('trophy');
  const distSinceTrophy = lastTrophyIdx === -1 ? recent.length : recent.length - 1 - lastTrophyIdx;

  let chosenCat: CollectibleCategory;
  if (nonRepeating.includes('trophy') && distSinceTrophy >= 2) {
    chosenCat = 'trophy';
  } else {
    chosenCat = [...nonRepeating].sort((a, b) => {
      const freqA = window5.filter((c) => c === a).length;
      const freqB = window5.filter((c) => c === b).length;
      if (freqA !== freqB) return freqA - freqB;
      const idxA = recent.lastIndexOf(a);
      const idxB = recent.lastIndexOf(b);
      const distA = idxA === -1 ? Infinity : recent.length - 1 - idxA;
      const distB = idxB === -1 ? Infinity : recent.length - 1 - idxB;
      if (distA !== distB) return distB - distA;
      return COLLECTIBLE_CATEGORIES.indexOf(a) - COLLECTIBLE_CATEGORIES.indexOf(b);
    })[0];
  }

  const chosen = candidates.get(chosenCat)!;
  let unlockedWorldReward: WorldRewardItem | null = null;

  if (chosenCat === 'treasure' && chosen.reward) {
    unlockedWorldReward = chosen.reward;
    const nextUnlocked = [...new Set([...(nextProfile.unlockedRewardIds ?? []), chosen.reward.id])];
    nextProfile.unlockedRewardIds = nextUnlocked;
    const worldOwnedCount = getWorldRewards(chosen.reward.worldId).filter((r) => nextUnlocked.includes(r.id)).length;
    nextProfile.collectibles = {
      ...nextProfile.collectibles,
      [chosen.reward.worldId]: Math.max(nonnegative(nextProfile.collectibles[chosen.reward.worldId]), worldOwnedCount),
    };
  } else {
    rp.earnedIds = [...new Set([...rp.earnedIds, chosen.id])];
    if (rp.economy) delete rp.economy.relocked[chosen.id];
    dispenser.pendingMeritIds = dispenser.pendingMeritIds.filter((id) => id !== chosen.id);
    if (chosen.legacy) {
      nextProfile.unlockedAccessories = [...new Set([...(nextProfile.unlockedAccessories ?? []), chosen.legacy])];
    }
  }

  const target = buildRewardFocusTarget(chosenCat, chosen.id, chosen.worldId);
  const record: GrantedCollectibleRecord = {
    id: chosen.id,
    category: chosenCat,
    name: chosen.name,
    worldId: chosen.worldId,
    grantedAt: params.now,
    sessionId: params.sessionId,
    target,
  };
  dispenser.recentCategories = [...recent, chosenCat].slice(-8);
  dispenser.lastGranted = record;
  nextProfile.rewardProgress = normalizeRewardProgress(nextProfile);

  return {
    profile: nextProfile,
    granted: record,
    unlockedWorldReward,
    shortSessionProgress: dispenser.shortSessionProgress,
  };
}
export function nextWearable(p:Profile,world?:WorldId){const locked=WARDROBE.filter(a=>!isEarned(p,a));const selected=locked.find(a=>a.id===p.rewardProgress?.goalId);if(selected)return selected;const local=locked.filter(a=>a.world===world);const general=locked.filter(a=>a.rule.kind==='stars'||a.rule.kind==='mission'||a.rule.kind==='mastered');const candidates=[...new Set([...local,...general,...locked])];return candidates.sort((a,b)=>{const x=progressForPrize(p,a),y=progressForPrize(p,b);return y.value/y.target-x.value/x.target})[0]}
export function equipWearable(p:Profile,id:string,color:0|1|2=0):RewardProgress {
 const rp=normalizeRewardProgress(p);const item=ALL_WEARABLES.find(a=>a.id===id);if(item&&isEarned({...p,rewardProgress:rp},item)){rp.wardrobe={...rp.wardrobe,[item.slot]:{id,color}};rp.customWardrobe=true;}return rp;
}
export function wearableColor(item:Wearable,color:0|1|2){return color===1?'#b4a1d5':color===2?'#8db9ac':item.color}
export function chapterUnlocked(p:Profile,index:number){return index===0||(p.rewardProgress?.storyIds??[]).includes(INTERACTIVE_STORIES[index-1]?.id)||['abc','mono','silabas','cuentos'].reduce((n,a)=>n+areaProgress(p,a as AreaId),0)>=index*2}

export function starBalance(p:Profile){return Math.max(0,nonnegative(p.totalStarsEarned)-nonnegative(p.rewardProgress?.spentStars))}
export function buyPrize(p:Profile,id:string):RewardProgress{const rp=normalizeRewardProgress(p);const item=PRIZES.find(x=>x.id===id);if(!item||item.price===undefined||isEarned({...p,rewardProgress:rp},item)||starBalance({...p,rewardProgress:rp})<item.price||progressForPrize({...p,rewardProgress:rp},item).value<progressForPrize({...p,rewardProgress:rp},item).target)return rp;rp.spentStars=(rp.spentStars??0)+item.price;rp.earnedIds=[...new Set([...rp.earnedIds,id])];delete rp.economy!.relocked[id];return rp;}
