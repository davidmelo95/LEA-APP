import type { LeaDatabase } from '../types/lea';
import { snapshotDigest } from './snapshotParts';
import { WARDROBE } from '../data/motivation';
import { normalizeProfile } from '../storage/storage';
import { stripDevicePreferencesForHash } from './devicePreferences';
const FREE_JOIN_PRIZES=new Set(WARDROBE.filter(item=>item.rule.kind==='free').map(item=>item.id));
export type SyncBase={localHash:string;remoteDigest:string;revision:number};
export type RemoteHead={digest:string;localRevision:number};
export type SyncDecision='initialize'|'idle'|'upload'|'download'|'conflict';
function ordered(value:unknown):unknown {
  if(Array.isArray(value))return value.map(ordered);
  if(value!==null&&typeof value==='object')return Object.fromEntries(Object.entries(value).sort(([a],[b])=>a<b?-1:a>b?1:0).map(([k,v])=>[k,ordered(v)]));
  return value;
}
// Storage stamps change on hydration; educational data, including profile timestamps,
// remain part of the fingerprint. Never compare a subset of the star economy.
export function progressHash(db:LeaDatabase, options?:{ignoreDevicePreferences?:boolean}) {
  const {updatedAt:_,...progress}=db;
  const source=options?.ignoreDevicePreferences
    ? stripDevicePreferencesForHash({...progress,profiles:progress.profiles.map(normalizeProfile)})
    : {...progress,profiles:progress.profiles.map(normalizeProfile)};
  const {updatedAt:__,...canonical}=source;
  return snapshotDigest(JSON.stringify(ordered(canonical)));
}
export function planSync(localHash:string,remote:RemoteHead|null,base:SyncBase|null):SyncDecision {
  if(!base)return remote?'conflict':'initialize';
  if(!remote)return 'conflict'; // a deleted shared copy must not be silently recreated
  const localChanged=localHash!==base.localHash;
  const remoteChanged=remote.digest!==base.remoteDigest||remote.localRevision!==base.revision;
  if(localChanged&&remoteChanged)return 'conflict';
  if(localChanged)return 'upload';
  if(remoteChanged)return 'download';
  return 'idle';
}

// A fresh installation may join the shared profile without a conflict dialog.
// Be deliberately conservative: even one recorded attempt, purchase, earned item,
// or second profile requires the adult to choose. The caller archives before replacing.
export function canJoinSharedAutomatically(db:LeaDatabase):boolean {
  if(db.legacyMigrated||db.legacyBackup||db.profiles.length!==1)return false;
  const p=db.profiles[0],rp=p.rewardProgress,e=rp?.economy;
  const nonempty=(v:object|undefined)=>Object.keys(v??{}).length>0;
  const positive=(v:object|undefined)=>Object.values(v??{}).some(n=>n!==0);
  return !p.sessions?.length&&!p.recentAttempts?.length&&!p.completedLevels?.length&&!p.practicedLevels?.length
    &&!nonempty(p.skills)&&!nonempty(p.itemMastery)&&!nonempty(p.topicStudy)&&!nonempty(p.evidenceByDimension)
    &&!nonempty(p.areaStars)&&!nonempty(p.levelStars)&&!nonempty(p.levelBestAccuracy)
    &&!nonempty(p.advancedMathSuccesses)&&!(p.totalStarsEarned??0)&&!positive(p.collectibles)
    &&!p.unlockedRewardIds?.length&&!(p.unlockedAccessories??[]).some(id=>id!=='none')
    &&!(rp?.spentStars??0)&&!rp?.storyIds?.length&&!positive(rp?.sessionsByArea)&&!positive(rp?.learningByWorld)
    &&!nonempty(rp?.wardrobe)&&!nonempty(rp?.room)&&!nonempty(rp?.roomPositions)&&!rp?.petPosition
    &&!rp?.dispenser?.shortSessionProgress&&!rp?.dispenser?.pendingMeritIds?.length&&!rp?.dispenser?.lastGranted
    &&!(rp?.earnedIds??[]).some(id=>!FREE_JOIN_PRIZES.has(id))
    &&!positive(e?.byArea)&&!positive(e?.byWorld)&&!nonempty(e?.scopes)&&!nonempty(e?.relocked)&&!(e?.reviews??0);
}
