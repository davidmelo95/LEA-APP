import test from 'node:test';
import assert from 'node:assert/strict';
import {WARDROBE,SLOTS,FURNITURE,ROOM_SLOTS,TROPHIES,MISSIONS,STICKER_COLLECTIONS,isEarned,equipWearable,normalizeRewardProgress,finishRewardProgress,areaProgress,nextWearable,chapterUnlocked,missionProgress} from './motivation';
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
test('first session earns flower, world clothing at 2 and 4, furniture at 1 and 5; no perfect score needed',()=>{
 let p=normalizeProfile(createDefaultProfile());assert.equal(WARDROBE.filter(a=>isEarned(p,a)).length,12);assert.equal(nextWearable(p,'hadas')?.rule.kind,'world');
 const legacy=WARDROBE.find(a=>a.id==='legacy_flor')!;
 const worldItems=WARDROBE.filter(a=>a.world==='hadas');
 const furniture=FURNITURE.filter(a=>a.world==='hadas');
 for(let i=1;i<=5;i++){const after={...p,collectibles:{...p.collectibles,hadas:i},totalStarsEarned:i};p={...after,rewardProgress:finishRewardProgress(p,after,'abc')};assert.equal(isEarned(p,legacy),true);assert.equal(isEarned(p,worldItems[0]),i>=2);assert.equal(isEarned(p,worldItems[1]),i>=4);assert.equal(isEarned(p,furniture[0]),true);assert.equal(isEarned(p,furniture[1]),i>=5);}
 assert.equal(areaProgress(p,'abc'),5);
});
test('six simultaneous accessories, color, reject locked and preserve legacy outfit',()=>{
 let p=normalizeProfile({...createDefaultProfile(),accessoryId:'corona',unlockedAccessories:['none','corona']});assert.equal(p.rewardProgress?.wardrobe.head?.id,'legacy_corona');
 for(const slot of SLOTS){const a=WARDROBE.find(a=>a.slot===slot.id&&a.rule.kind==='free')!;p={...p,rewardProgress:equipWearable(p,a.id,2)};}
 assert.equal(Object.keys(p.rewardProgress!.wardrobe).length,6);const before=JSON.stringify(p.rewardProgress!.wardrobe);const locked=WARDROBE.find(a=>a.rule.kind==='world')!;assert.equal(JSON.stringify(equipWearable(p,locked.id).wardrobe),before);
 assert.equal(JSON.stringify(normalizeProfile(p).rewardProgress!.wardrobe),before);
});
test('mission and chapter progress is cumulative beyond the 80-session log; educational medals are not earned merely by playing',()=>{
 let p=normalizeProfile(createDefaultProfile());
 for(let i=0;i<100;i++){const area=i%2?'abc':'numeros';const after={...p,totalStarsEarned:i+1};p={...after,rewardProgress:finishRewardProgress(p,after,area)};}
 assert.equal(areaProgress(p,'abc'),50);assert.equal(areaProgress(p,'numeros'),50);assert.equal(missionProgress(p,'letters_math').value,2);assert.equal(isEarned(p,WARDROBE.find(a=>a.id==='mission_letters_math')!),true);
 const trophy=TROPHIES.find(a=>a.id==='trophy_abc_1')!;assert.equal(isEarned(p,trophy),false);
 const mastered={...p,completedLevels:[getLevelsForArea('abc')[0].id]};assert.equal(isEarned(mastered,trophy),true);
 assert.equal(chapterUnlocked(p,INTERACTIVE_STORIES.length-1),true);assert.equal(normalizeRewardProgress(p).sessionsByArea.abc,50);
});
test('every world has six achievable clothes and two furniture items; earned rewards and room persist after normalization',()=>{
 for(const id of ALL_WORLD_IDS){assert.equal(WARDROBE.filter(a=>a.world===id).length,6);const items=FURNITURE.filter(a=>a.world===id);assert.equal(items.length,2);let p=normalizeProfile(createDefaultProfile());const a=items[0];const after={...p,collectibles:{...p.collectibles,[id]:1}};p={...after,rewardProgress:finishRewardProgress(p,after,'abc')};assert.equal(isEarned(p,a),true);p.rewardProgress!.room[a.slot]=a.id;assert.equal(normalizeProfile(p).rewardProgress!.room[a.slot],a.id);}
});

 test('purchases cost a few available stars, preserve cumulative achievements, and cannot charge twice',async()=>{const {buyPrize,starBalance,SHOP_WEARABLES,isEarned}=await import('./motivation');let p=normalizeProfile({...createDefaultProfile(),totalStarsEarned:5});const item=SHOP_WEARABLES[0];assert.equal(isEarned(p,item),false);p={...p,rewardProgress:buyPrize(p,item.id)};assert.equal(starBalance(p),3);assert.equal(p.totalStarsEarned,5);assert.equal(isEarned(p,item),true);assert.equal(buyPrize(p,item.id).spentStars,2);assert.equal(starBalance(normalizeProfile(p)),3);assert.equal(buyPrize({...p,totalStarsEarned:2},SHOP_WEARABLES[1].id).earnedIds.includes(SHOP_WEARABLES[1].id),false);assert.equal(equipWearable(p,item.id).customWardrobe,true);});

 test('new themed garments require learning, not recreational sessions or historical treasures',async()=>{const {isLearningRewardArea,learningWorldProgress}=await import('./motivation');let p=normalizeProfile({...createDefaultProfile(),collectibles:{...createDefaultProfile().collectibles,hadas:30}});const prize=WARDROBE.find(a=>a.id==='atelier_hadas_0')!;assert.equal(isEarned(p,prize),false);for(const area of ['memorama','rompecabezas','logica'] as const){assert.equal(isLearningRewardArea(area),false);for(let i=0;i<5;i++)p={...p,rewardProgress:finishRewardProgress(p,p,area,undefined,'hadas')};}assert.equal(learningWorldProgress(p,'hadas'),0);assert.equal(isEarned(p,prize),false);for(let i=1;i<=3;i++){p={...p,rewardProgress:finishRewardProgress(p,p,'abc',undefined,'hadas')};assert.equal(isEarned(p,prize),i>=3);}assert.equal(learningWorldProgress(normalizeProfile(p),'hadas'),3);assert.equal(isEarned(normalizeProfile(p),prize),true);});

test('reload cannot convert recreational ratings into spendable stars',()=>{const p=createDefaultProfile();p.totalStarsEarned=0;p.areaStars={memorama:3,rompecabezas:3,logica:3};p.levelStars={[getLevelsForArea('memorama')[0].id]:3};p.sessions=[{id:'test-game',timestamp:1,area:'memorama',gameType:'memory',worldId:'hadas',stars:3,autonomousAccuracy:100,totalItems:6,durationSec:20}];const restored=normalizeProfile(p);assert.equal(restored.totalStarsEarned,0);assert.equal(restored.areaStars.memorama,3);assert.equal(restored.sessions.length,1);});
