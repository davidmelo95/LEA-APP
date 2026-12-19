import test from 'node:test';
import assert from 'node:assert/strict';
import {WARDROBE,SLOTS,FURNITURE,ROOM_SLOTS,TROPHIES,MISSIONS,STICKER_COLLECTIONS,isEarned,equipWearable,normalizeRewardProgress,finishRewardProgress,areaProgress,nextWearable,chapterUnlocked,missionProgress,learningCredit,relockWearables,progressForPrize,setRewardPace,rewardEconomy,SHOP_WEARABLES,buyPrize,starBalance,newlyEarnedPrizes} from './motivation';
import {createDefaultProfile,normalizeProfile} from '../storage/storage';
import {ALL_WORLD_IDS} from './worlds';
import {getLevelsForArea} from './levels';
import {INTERACTIVE_STORIES} from './stories';
test('expanded prize catalog, six categories and no duplicate ids',()=>{
 assert.equal(WARDROBE.length,224);assert.equal(WARDROBE.filter(x=>x.rule.kind==='free').length,12);
 assert.equal(WARDROBE.filter(x=>x.rule.kind==='world').length,64);
 assert.equal(WARDROBE.filter(x=>x.rule.kind==='studyWorld').length,128);
 assert.equal(WARDROBE.filter(x=>x.rule.kind==='stars'||x.rule.kind==='mastered'||x.rule.kind==='mission').length,20);
 for(const s of SLOTS)assert.ok(WARDROBE.filter(a=>a.slot===s.id).length>=16);
 assert.equal(FURNITURE.length,64);for(const s of ROOM_SLOTS)assert.equal(FURNITURE.filter(a=>a.slot===s.id).length,8);
 assert.equal(TROPHIES.length,40);assert.equal(STICKER_COLLECTIONS.length,16);assert.equal(MISSIONS.length,8);
 const ids=[...WARDROBE,...FURNITURE,...TROPHIES,...STICKER_COLLECTIONS.flatMap(c=>c.stickers)].map(a=>a.id);assert.equal(new Set(ids).size,ids.length);
});
const tick=(p:ReturnType<typeof createDefaultProfile>,i:number,area:'abc'|'numeros'|'memorama'='abc')=>{
 const timestamp=1700000000000+i*86400000;
 const s={area,totalItems:6,autonomousAccuracy:90,timestamp,gameType:'test',studyTopicId:'topic_'+i};
 const credit=learningCredit(p,s);
 const after={...p,totalStarsEarned:(p.totalStarsEarned??0)+Math.floor(3*credit.units/4)};
 return {...after,rewardProgress:finishRewardProgress(p,after,area,undefined,'hadas',credit)};
};
test('extended world tiers unlock with fresh learning and keep existing legacy prizes',()=>{
 let p=normalizeProfile(createDefaultProfile());assert.equal(WARDROBE.filter(a=>isEarned(p,a)).length,12);
 const common=WARDROBE.find(a=>a.id==='wear_hadas_0')!,uncommon=WARDROBE.find(a=>a.id==='atelier_hadas_0')!;
 for(let i=1;i<=6;i++){p=tick(p,i);assert.equal(isEarned(p,common),i>=2);assert.equal(isEarned(p,uncommon),i>=6);}
 const old=normalizeProfile({...createDefaultProfile(),collectibles:{...createDefaultProfile().collectibles,hadas:4}});
 assert.equal(isEarned(old,WARDROBE.find(a=>a.id==='wear_hadas_1')!),true);
});
test('six simultaneous accessories, color, reject locked and preserve legacy outfit',()=>{
 let p=normalizeProfile({...createDefaultProfile(),accessoryId:'corona',unlockedAccessories:['none','corona']});assert.equal(p.rewardProgress?.wardrobe.head?.id,'legacy_corona');
 for(const slot of SLOTS){const a=WARDROBE.find(a=>a.slot===slot.id&&a.rule.kind==='free')!;p={...p,rewardProgress:equipWearable(p,a.id,2)};}
 assert.equal(Object.keys(p.rewardProgress!.wardrobe).length,6);const before=JSON.stringify(p.rewardProgress!.wardrobe);const locked=WARDROBE.find(a=>a.rule.kind==='world')!;assert.equal(JSON.stringify(equipWearable(p,locked.id).wardrobe),before);
 assert.equal(JSON.stringify(normalizeProfile(p).rewardProgress!.wardrobe),before);
});
test('area history remains cumulative, but educational missions need mastery',()=>{
 let p=normalizeProfile(createDefaultProfile());
 for(let i=0;i<100;i++)p=tick(p,i,i%2?'abc':'numeros');
 assert.equal(areaProgress(p,'abc'),50);assert.equal(areaProgress(p,'numeros'),50);
 const item=WARDROBE.find(a=>a.id==='mission_letters_math')!;
 assert.equal(isEarned(p,item),false);
 const mastered={...p,completedLevels:getLevelsForArea('abc').slice(0,3).map(l=>l.id)};
 assert.equal(isEarned(mastered,item),true);
 assert.equal(chapterUnlocked(p,INTERACTIVE_STORIES.length-1),true);
});
test('every world retains six garments and two furniture items',()=>{
 for(const id of ALL_WORLD_IDS){assert.equal(WARDROBE.filter(a=>a.world===id).length,6);assert.equal(FURNITURE.filter(a=>a.world===id).length,2);}
});
test('shop costs more and never charges twice',()=>{
 let p=normalizeProfile({...createDefaultProfile(),totalStarsEarned:50});const item=SHOP_WEARABLES[0];
 p={...p,rewardProgress:buyPrize(p,item.id)};assert.equal(starBalance(p),35);assert.equal(isEarned(p,item),true);
 assert.equal(buyPrize(p,item.id).spentStars,15);assert.equal(starBalance(normalizeProfile(p)),35);
});
test('recreation cannot mint credit, repetitive mastered practice diminishes, and spaced review counts',()=>{
 let p=normalizeProfile(createDefaultProfile());const levelId=getLevelsForArea('abc')[0].id;
 p={...p,completedLevels:[levelId]};
 for(let i=0;i<5;i++)p=tick(p,i,'memorama');
 assert.equal(rewardEconomy(p).byWorld.hadas??0,0);
 const session={area:'abc' as const,totalItems:6,autonomousAccuracy:100,timestamp:1700000000000,gameType:'test',levelId};
 for(const [i,expected] of [4,1,1,1,0].entries()){const credit=learningCredit(p,{...session,timestamp:session.timestamp+i*1000});assert.equal(credit.units,expected);p={...p,rewardProgress:finishRewardProgress(p,p,'abc',undefined,'hadas',credit)};}
 const review=learningCredit(p,{...session,timestamp:session.timestamp+3*86400000});assert.equal(review.units,4);assert.equal(review.review,true);
});
test('parent relock persists, removes equipped item, requires fresh credit, and preserves academic progress',()=>{
 let p=normalizeProfile(createDefaultProfile());p=tick(tick(p,1),2);
 const item=WARDROBE.find(a=>a.id==='wear_hadas_0')!;p={...p,rewardProgress:equipWearable(p,item.id)};
 const stars=p.totalStarsEarned,levels=p.completedLevels;
 p=relockWearables(p,[item.id]);assert.equal(isEarned(p,item),false);assert.equal(p.rewardProgress?.wardrobe[item.slot],undefined);
 p=normalizeProfile(p);assert.equal(isEarned(p,item),false);assert.equal(progressForPrize(p,item).value,0);
 assert.equal(p.totalStarsEarned,stars);assert.deepEqual(p.completedLevels,levels);
 p=tick(p,3);assert.equal(isEarned(p,item),false);p=tick(p,4);assert.equal(isEarned(p,item),true);
 p=relockWearables(p,[item.id]);p=relockWearables(p,[item.id],true);assert.equal(isEarned(p,item),true);
 p={...p,rewardProgress:setRewardPace(p,'coleccionista')};assert.equal(isEarned(p,item),true);
});
test('relocked purchased item cannot be immediately bought again, even with stars',()=>{
 let p=normalizeProfile({...createDefaultProfile(),totalStarsEarned:100});const item=SHOP_WEARABLES[0];
 p={...p,rewardProgress:buyPrize(p,item.id)};p=relockWearables(p,[item.id]);
 assert.equal(isEarned(p,item),false);assert.equal(buyPrize(p,item.id).spentStars,15);
 for(let i=1;i<=4;i++)p=tick(p,i);
 p={...p,rewardProgress:buyPrize(p,item.id)};assert.equal(isEarned(p,item),true);assert.equal(p.rewardProgress?.spentStars,30);
});
test('reload cannot convert recreational ratings into spendable stars',()=>{const p=createDefaultProfile();p.totalStarsEarned=0;p.areaStars={memorama:3,rompecabezas:3,logica:3};p.levelStars={[getLevelsForArea('memorama')[0].id]:3};p.sessions=[{id:'test-game',timestamp:1,area:'memorama',gameType:'memory',worldId:'hadas',stars:3,autonomousAccuracy:100,totalItems:6,durationSec:20}];const restored=normalizeProfile(p);assert.equal(restored.totalStarsEarned,0);assert.equal(restored.areaStars.memorama,3);assert.equal(restored.sessions.length,1);});

test('reload preserves actual earned stars even when repeated session ratings are higher',()=>{let p=normalizeProfile(createDefaultProfile());p.totalStarsEarned=1;p.areaStars={abc:3};assert.equal(normalizeProfile(p).totalStarsEarned,1);});

test('first academic trophy and successive wardrobe, stamp and furniture rewards are persisted',()=>{
 let p=normalizeProfile(createDefaultProfile());
 const first=TROPHIES.find(t=>t.id==='trophy_first')!;
 const sticker=STICKER_COLLECTIONS.flatMap(c=>c.stickers).find(s=>s.id==='sticker_hadas_0')!;
 const garment=WARDROBE.find(w=>w.id==='wear_hadas_0')!;
 const furniture=FURNITURE.find(w=>w.id==='room_hadas_0')!;
 const before=p;
 p=tick(p,1);
 assert.equal(isEarned(p,first),true);
 assert.ok(p.rewardProgress?.earnedIds.includes(first.id));
 assert.ok(newlyEarnedPrizes(before,p).some(t=>t.id===first.id));
 assert.equal(isEarned(p,sticker),false);
 assert.equal(isEarned(p,furniture),false);
 p=tick(p,2);
 assert.equal(isEarned(p,sticker),true);
 assert.equal(isEarned(p,garment),true);
 for(let i=3;i<=6;i++)p=tick(p,i);
 assert.equal(isEarned(p,furniture),true);
 const restored=normalizeProfile(JSON.parse(JSON.stringify(p)));
 for(const item of [first,sticker,garment,furniture]){
  assert.ok(restored.rewardProgress?.earnedIds.includes(item.id),item.id);
  assert.equal(isEarned(restored,item),true);
 }
 assert.equal(starBalance(restored),starBalance(p));
 assert.deepEqual(newlyEarnedPrizes(p,restored),[]);
});
test('recreational level trophies recognize completed boards without minting educational credit',()=>{
 const p=normalizeProfile(createDefaultProfile());
 const first=TROPHIES.find(t=>t.id==='trophy_memorama_1')!;
 const after={...p,completedLevels:[getLevelsForArea('memorama')[0].id]};
 const next={...after,rewardProgress:finishRewardProgress(p,after,'memorama')};
 assert.equal(isEarned(next,first),true);
 assert.ok(next.rewardProgress.earnedIds.includes(first.id));
 assert.equal(starBalance(next),0);
 assert.equal(isEarned(next,TROPHIES.find(t=>t.id==='trophy_first')!),false);
 assert.equal(rewardEconomy(next).byWorld.hadas,0);
});
test('simultaneous trophy, sticker, garment and star credit persist cleanly across reload',()=>{
 let p=normalizeProfile(createDefaultProfile());
 // Session 1 earns credit + trophy_first
 p=tick(p,1);
 const before=p;
 // Session 2 in hadas earns sticker_hadas_0, wear_hadas_0 AND stars
 p=tick(p,2);
 const unlocked=newlyEarnedPrizes(before,p).map(x=>x.id);
 assert.ok(unlocked.includes('sticker_hadas_0'));
 assert.ok(unlocked.includes('wear_hadas_0'));
 assert.ok(starBalance(p)>starBalance(before));
 const reloaded=normalizeProfile(JSON.parse(JSON.stringify(p)));
 for(const id of unlocked)assert.ok(reloaded.rewardProgress?.earnedIds.includes(id),id);
 assert.equal(starBalance(reloaded),starBalance(p));
 assert.deepEqual(newlyEarnedPrizes(p,reloaded),[]);
});
test('petPosition stays omitted on legacy profiles and clamps valid coordinates inside room bounds',()=>{
 const base=normalizeProfile(createDefaultProfile());
 assert.equal(base.rewardProgress?.petPosition,undefined);
 const clamped=normalizeProfile({...base,rewardProgress:{...base.rewardProgress!,petPosition:{x:-40,y:999}}});
 assert.deepEqual(clamped.rewardProgress?.petPosition,{x:0,y:240});
 const saved=normalizeProfile({...base,rewardProgress:{...base.rewardProgress!,petPosition:{x:120.36,y:88.74}}});
 assert.deepEqual(saved.rewardProgress?.petPosition,{x:120.4,y:88.7});
 const invalid=normalizeProfile({...base,rewardProgress:{...base.rewardProgress!,petPosition:{x:Number.NaN,y:40}}});
 assert.equal(invalid.rewardProgress?.petPosition,undefined);
});
