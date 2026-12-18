import type { LeaDatabase } from '../types/lea';
import { snapshotDigest } from './snapshotParts';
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
export function progressHash(db:LeaDatabase) {
  const {updatedAt:_,...progress}=db;
  return snapshotDigest(JSON.stringify(ordered(progress)));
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
