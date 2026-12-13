import { CompanionId, Profile, WorldId } from '../types/lea';
import { WORLD_LIST } from './worlds';
import { getWorldRewards } from './rewardsCatalog';

export const PETS = [
 {id:'conejitaLuna',name:'Luna',animal:'Conejita',group:'nina',species:'rabbit',fur:'#edd2bc',detail:'#e5c5ac',accent:'#cb94b5',bg:'#f1e4f7'},
 {id:'gatitaMiel',name:'Miel',animal:'Gatita',group:'nina',species:'cat',fur:'#e9c18b',detail:'#d7a46c',accent:'#cd93b4',bg:'#fff0d6'},
 {id:'ositaNube',name:'Nube',animal:'Osita',group:'nina',species:'bear',fur:'#cda991',detail:'#b58b74',accent:'#b4a0d4',bg:'#f4e4e0'},
 {id:'perritaLola',name:'Lola',animal:'Perrita',group:'nina',species:'dog',fur:'#f1debf',detail:'#d2a98e',accent:'#ce91b0',bg:'#e6efe7'},
 {id:'dino',name:'Dino',animal:'Dinosaurio',group:'nino',species:'dino',fur:'#a9cfad',detail:'#7eac91',accent:'#7a9ebd',bg:'#e0eedf'},
 {id:'leonLeo',name:'Leo',animal:'León',group:'nino',species:'lion',fur:'#f0cb91',detail:'#ce9763',accent:'#8da9c5',bg:'#faebd2'},
 {id:'perritoTito',name:'Tito',animal:'Perrito',group:'nino',species:'dog',fur:'#d5b093',detail:'#a77f68',accent:'#7ca8a4',bg:'#e1edf3'},
 {id:'ositoNieve',name:'Copito',animal:'Osito',group:'nino',species:'bear',fur:'#e7dfd3',detail:'#c5beb4',accent:'#829fcb',bg:'#e3e9f7'}
] as const satisfies ReadonlyArray<{id:CompanionId;name:string;animal:string;group:'nina'|'nino';species:string;fur:string;detail:string;accent:string;bg:string}>;
export type Pet = typeof PETS[number];
export const getPet=(id?:CompanionId)=>PETS.find(p=>p.id===id)??PETS[0];
export function normalizePet(id?:CompanionId,group?:Profile['genderPref']):CompanionId {
 if(id && PETS.some(p=>p.id===id)) return id;
 if(id==='gatitoMiel')return 'gatitaMiel';
 return group==='nino'?'dino':'conejitaLuna';
}
/** A complete outfit is earned by collecting the first wearable treasure of its world.
 * Existing treasure progress is honored; automatic thematic clothes are always free. */
export function getOutfitReward(worldId:WorldId) {
 const rewards=getWorldRewards(worldId);
 return rewards.find(r=>r.category==='vestuario')??rewards.find(r=>r.category==='accesorio')??rewards[0];
}
export function canEquipOutfit(profile:Pick<Profile,'unlockedRewardIds'|'collectibles'>,id:'auto'|WorldId):boolean {
 if(id==='auto')return true;
 const reward=getOutfitReward(id);
 if(!reward)return false;
 return (profile.unlockedRewardIds??[]).includes(reward.id) || (profile.collectibles?.[id]??0)>getWorldRewards(id).findIndex(r=>r.id===reward.id);
}
export const getOutfitCount=(profile:Pick<Profile,'unlockedRewardIds'|'collectibles'>)=>WORLD_LIST.filter(w=>canEquipOutfit(profile,w.id)).length;
