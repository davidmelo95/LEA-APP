import test from 'node:test';
import assert from 'node:assert/strict';
import {WARDROBE,SLOTS,FURNITURE,ROOM_SLOTS,TROPHIES,MISSIONS,STICKER_COLLECTIONS,isEarned,equipWearable,normalizeRewardProgress,finishRewardProgress,grantSessionReward,buildRewardFocusTarget,hasMetRequirement,areaProgress,nextWearable,chapterUnlocked,missionProgress,learningCredit,relockWearables,progressForPrize,setRewardPace,rewardEconomy,SHOP_WEARABLES,buyPrize,starBalance,newlyEarnedPrizes} from './motivation';
import {ALL_REWARDS,getWorldRewards} from './rewardsCatalog';
import {getOutfitReward} from './pets';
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

const runDispenserSession = (
  p: ReturnType<typeof createDefaultProfile>,
  idx: number,
  opts: { area?: 'abc' | 'numeros' | 'memorama' | 'rompecabezas' | 'logica'; totalItems?: number; worldId?: 'hadas' | 'sirenas'; sessionId?: string } = {},
) => {
  const area = opts.area ?? 'abc';
  const totalItems = opts.totalItems ?? 6;
  const worldId = opts.worldId ?? 'hadas';
  const now = 1710000000000 + idx * 86400000;
  const sessionId = opts.sessionId ?? `sess_disp_${idx}_${area}_${totalItems}`;
  const isLearning = area !== 'memorama' && area !== 'rompecabezas' && area !== 'logica';
  const credit = learningCredit(p, {
    area,
    totalItems,
    autonomousAccuracy: 95,
    timestamp: now,
    gameType: 'test',
    studyTopicId: `topic_disp_${idx}`,
  });
  const afterStars = {
    ...p,
    totalStarsEarned: (p.totalStarsEarned ?? 0) + (isLearning && totalItems > 0 ? Math.floor((3 * credit.units) / 4) : 0),
    sessions: [
      ...p.sessions,
      {
        id: sessionId,
        timestamp: now,
        area,
        gameType: 'test',
        worldId,
        stars: 3 as const,
        autonomousAccuracy: 95,
        totalItems,
        durationSec: 60,
      },
    ],
  };
  afterStars.rewardProgress = finishRewardProgress(
    p,
    afterStars,
    area,
    undefined,
    isLearning && totalItems > 0 ? worldId : undefined,
    credit,
  );
  return grantSessionReward(p, afterStars, { sessionId, area, worldId, totalItems, now });
};

test('dispenser [1,4]: 10 sesiones educativas de 6 actividades otorgan exactamente 1 premio nuevo por sesión con variedad real entre categorías', () => {
  let p = normalizeProfile(createDefaultProfile());
  const grantedIds: string[] = [];
  const categories: string[] = [];
  for (let i = 1; i <= 10; i++) {
    const res = runDispenserSession(p, i, { area: i % 2 === 0 ? 'numeros' : 'abc', totalItems: 6, worldId: 'hadas' });
    p = res.profile;
    assert.ok(res.granted, `Sesión ${i} debe otorgar un premio`);
    assert.ok(!grantedIds.includes(res.granted.id), `Premio duplicado en sesión ${i}: ${res.granted.id}`);
    grantedIds.push(res.granted.id);
    categories.push(res.granted.category);
    if (i > 1) {
      assert.notEqual(categories[i - 1], categories[i - 2], 'No debe repetir categoría consecutivamente');
    }
  }
  assert.equal(grantedIds.length, 10);
  assert.equal(new Set(categories).size, 5, `Deben aparecer las 5 categorías en 10 sesiones: ${categories.join(',')}`);
  // Stars remain independent and accumulated normally across all 10 sessions.
  assert.equal(starBalance(p), 30);
});

test('dispenser [2]: 10 sesiones educativas de 4 actividades entregan exactamente 5 premios (1 cada 2 sesiones)', () => {
  let p = normalizeProfile(createDefaultProfile());
  const grants: number[] = [];
  const progressTrail: number[] = [];
  for (let i = 1; i <= 10; i++) {
    const res = runDispenserSession(p, i, { totalItems: 4 });
    p = res.profile;
    progressTrail.push(res.shortSessionProgress);
    if (res.granted) grants.push(i);
  }
  assert.deepEqual(grants, [2, 4, 6, 8, 10]);
  assert.deepEqual(progressTrail, [1, 0, 1, 0, 1, 0, 1, 0, 1, 0]);
});

test('dispenser [3]: alternancia de sesiones de 4 y 6 actividades conserva el progreso corto', () => {
  let p = normalizeProfile(createDefaultProfile());
  const seq = [4, 6, 4, 6, 4, 4] as const;
  const grantedAt: number[] = [];
  for (let i = 0; i < seq.length; i++) {
    const res = runDispenserSession(p, i + 1, { totalItems: seq[i] });
    p = res.profile;
    if (res.granted) grantedAt.push(i + 1);
    if (i === 0) assert.equal(res.shortSessionProgress, 1);
    if (i === 1) assert.equal(res.shortSessionProgress, 1, 'Una sesión de 6 no debe borrar el avance de sesiones cortas');
    if (i === 2) assert.equal(res.shortSessionProgress, 0, 'La segunda sesión de 4 completa el par y entrega premio');
  }
  assert.deepEqual(grantedAt, [2, 3, 4, 6]);
});

test('dispenser [5]: juegos recreativos están excluidos de premios garantizados y no avanzan el contador corto', () => {
  let p = normalizeProfile(createDefaultProfile());
  const short1 = runDispenserSession(p, 1, { area: 'abc', totalItems: 4 });
  p = short1.profile;
  assert.equal(p.rewardProgress?.dispenser?.shortSessionProgress, 1);

  for (const [idx, game] of (['memorama', 'rompecabezas', 'logica'] as const).entries()) {
    const beforeEarned: string[] = [...(p.rewardProgress?.earnedIds ?? [])];
    const beforeTreasures: string[] = [...(p.unlockedRewardIds ?? [])];
    const res = runDispenserSession(p, idx + 10, { area: game, totalItems: 6 });
    p = res.profile;
    assert.equal(res.granted, null);
    assert.equal(res.shortSessionProgress, 1);
    assert.deepEqual(p.rewardProgress?.earnedIds, beforeEarned);
    assert.deepEqual(p.unlockedRewardIds, beforeTreasures);
  }
});

test('dispenser [6]: conserva íntegramente artículos históricos de perfiles heredados al migrar', () => {
  const legacy = normalizeProfile({
    ...createDefaultProfile(),
    collectibles: { ...createDefaultProfile().collectibles, hadas: 4 },
    unlockedRewardIds: getWorldRewards('hadas').slice(0, 4).map((r) => r.id),
    unlockedAccessories: ['none', 'flor', 'corona'],
    totalStarsEarned: 25,
  });
  const beforeEarned = [...(legacy.rewardProgress?.earnedIds ?? [])];
  const beforeTreasures = [...(legacy.unlockedRewardIds ?? [])];
  const res = runDispenserSession(legacy, 1, { totalItems: 6 });
  for (const id of beforeEarned) assert.ok(res.profile.rewardProgress?.earnedIds.includes(id), `Se perdió ${id}`);
  for (const id of beforeTreasures) assert.ok(res.profile.unlockedRewardIds?.includes(id), `Se perdió tesoro ${id}`);
  assert.ok(res.granted);
  assert.ok(!beforeEarned.includes(res.granted.id) && !beforeTreasures.includes(res.granted.id));
});

test('dispenser [7,8]: sesiones abandonadas y recargas con el mismo sessionId no otorgan premios extra', () => {
  let p = normalizeProfile(createDefaultProfile());
  const abandoned = runDispenserSession(p, 1, { totalItems: 0 });
  assert.equal(abandoned.granted, null);
  assert.equal(abandoned.shortSessionProgress, 0);

  const first = runDispenserSession(p, 2, { totalItems: 6, sessionId: 'sess_idem_1' });
  p = first.profile;
  assert.ok(first.granted);
  const countAfterFirst = (p.rewardProgress?.earnedIds.length ?? 0) + (p.unlockedRewardIds?.length ?? 0);

  // Replay exact same sessionId (simulating reload/double-fire of celebration screen).
  const replay = grantSessionReward(p, p, { sessionId: 'sess_idem_1', area: 'abc', worldId: 'hadas', totalItems: 6, now: Date.now() });
  assert.equal(replay.granted, null);
  assert.equal((replay.profile.rewardProgress?.earnedIds.length ?? 0) + (replay.profile.unlockedRewardIds?.length ?? 0), countAfterFirst);
});

test('dispenser [9,16]: méritos simultáneos se encolan en pendingMeritIds y se entregan 1 por sesión sin perder ninguno', () => {
  const before = normalizeProfile(createDefaultProfile());
  const now = 1710000000000;
  const sessionId = 'sess_simul_1';
  const credit = learningCredit(before, {
    area: 'abc',
    totalItems: 6,
    autonomousAccuracy: 100,
    timestamp: now,
    gameType: 'test',
    studyTopicId: 'topic_simul_1',
  });
  const after = {
    ...before,
    totalStarsEarned: 25,
    completedLevels: [getLevelsForArea('abc')[0].id, getLevelsForArea('numeros')[0].id],
    sessions: [
      { id: sessionId, timestamp: now, area: 'abc' as const, gameType: 'test', worldId: 'hadas' as const, stars: 3 as const, autonomousAccuracy: 100, totalItems: 6, durationSec: 60 },
    ],
  };
  after.rewardProgress = finishRewardProgress(before, after, 'abc', undefined, 'hadas', credit);
  const res1 = grantSessionReward(before, after, { sessionId, area: 'abc', worldId: 'hadas', totalItems: 6, now });
  let p = res1.profile;
  assert.ok(res1.granted);
  const pendingAfter1 = [...(p.rewardProgress?.dispenser?.pendingMeritIds ?? [])];
  assert.ok(pendingAfter1.length >= 3, `Deben quedar méritos pendientes tras sesión 1: ${pendingAfter1.join(',')}`);
  // None of the pending merits are unearned; verify every trophy in pendingMeritIds satisfies hasMetRequirement.
  for (const id of pendingAfter1) {
    const t = TROPHIES.find((x) => x.id === id);
    if (t) assert.equal(hasMetRequirement(p, t), true, `Trofeo no ganado colado en pendientes: ${id}`);
  }
  const seenGrants = new Set<string>([res1.granted.id]);
  for (let i = 2; i <= 10; i++) {
    const res = runDispenserSession(p, i, { totalItems: 6 });
    p = res.profile;
    assert.ok(res.granted);
    assert.ok(!seenGrants.has(res.granted.id));
    seenGrants.add(res.granted.id);
  }
  for (const id of pendingAfter1) {
    assert.ok(
      p.rewardProgress?.earnedIds.includes(id) || p.rewardProgress?.dispenser?.pendingMeritIds.includes(id),
      `Mérito pendiente nunca debe perderse: ${id}`,
    );
  }
});

test('dispenser [10,11]: persistencia offline al cerrar y reabrir conserva estado sin duplicados', () => {
  let p = normalizeProfile(createDefaultProfile());
  p = runDispenserSession(p, 1, { totalItems: 4 }).profile;
  const serialized = JSON.stringify(p);
  const reopened = normalizeProfile(JSON.parse(serialized));
  assert.equal(reopened.rewardProgress?.dispenser?.shortSessionProgress, 1);
  const second = runDispenserSession(reopened, 2, { totalItems: 4 });
  assert.ok(second.granted);
  assert.equal(second.shortSessionProgress, 0);
  const reopened2 = normalizeProfile(JSON.parse(JSON.stringify(second.profile)));
  assert.equal(new Set(reopened2.rewardProgress?.earnedIds).size, reopened2.rewardProgress?.earnedIds.length);
  assert.equal(reopened2.rewardProgress?.dispenser?.lastGranted?.id, second.granted.id);
});

test('dispenser [14]: cuando se agotan todos los artículos elegibles devuelve null sin inventar premios ni duplicar', () => {
  const base = normalizeProfile(createDefaultProfile());
  const allNonShopIds = [
    ...WARDROBE.filter((w) => w.price === undefined).map((w) => w.id),
    ...FURNITURE.filter((f) => f.price === undefined).map((f) => f.id),
    ...TROPHIES.map((t) => t.id),
    ...STICKER_COLLECTIONS.flatMap((c) => c.stickers).map((s) => s.id),
  ];
  const exhausted = normalizeProfile({
    ...base,
    unlockedRewardIds: ALL_REWARDS.map((r) => r.id),
    rewardProgress: {
      ...base.rewardProgress!,
      earnedIds: allNonShopIds,
      dispenser: { shortSessionProgress: 0, recentCategories: ['wearable'], pendingMeritIds: [] },
    },
  });
  const res = runDispenserSession(exhausted, 1, { totalItems: 6 });
  assert.equal(res.granted, null);
  assert.equal(res.unlockedWorldReward, null);
  assert.equal(res.profile.unlockedRewardIds?.length, ALL_REWARDS.length);
});

test('dispenser [15]: buildRewardFocusTarget apunta a la colección, vista y ranura exacta en los 6 destinos', () => {
  const wear = WARDROBE.find((w) => w.id === 'wear_hadas_0')!;
  assert.deepEqual(buildRewardFocusTarget('wearable', wear.id), {
    section: 'vestidor',
    itemId: wear.id,
    slot: wear.slot,
    worldId: wear.world,
    subView: 'items',
  });
  const furn = FURNITURE.find((f) => f.id === 'room_hadas_0')!;
  assert.deepEqual(buildRewardFocusTarget('furniture', furn.id), {
    section: 'casita',
    itemId: furn.id,
    slot: furn.slot,
    worldId: furn.world,
  });
  const sticker = STICKER_COLLECTIONS[0].stickers[0];
  assert.deepEqual(buildRewardFocusTarget('sticker', sticker.id), {
    section: 'estampitas',
    itemId: sticker.id,
    worldId: sticker.world,
  });
  assert.deepEqual(buildRewardFocusTarget('trophy', 'trophy_first'), {
    section: 'logros',
    itemId: 'trophy_first',
  });
  const outfitReward = getOutfitReward('hadas')!;
  assert.deepEqual(buildRewardFocusTarget('treasure', outfitReward.id, 'hadas'), {
    section: 'vestidor',
    itemId: 'hadas',
    worldId: 'hadas',
    subView: 'outfits',
  });
  const regularTreasure = getWorldRewards('hadas').find((r) => r.id !== outfitReward.id)!;
  assert.deepEqual(buildRewardFocusTarget('treasure', regularTreasure.id, 'hadas'), {
    section: 'tesoros',
    itemId: regularTreasure.id,
    worldId: 'hadas',
  });
});
