import {test} from 'node:test';
import assert from 'node:assert/strict';
import {planSync,progressHash,canJoinSharedAutomatically} from './syncPolicy';
import {createInitialDatabase,normalizeProfile,parseBackupJson} from '../storage/storage';
const base={localHash:'a',remoteDigest:'x',revision:1};
const remote={digest:'x',localRevision:1};
const newer={digest:'y',localRevision:2};
test('only fast-forward a single changed side',()=>{
 assert.equal(planSync('a',remote,base),'idle');
 assert.equal(planSync('b',remote,base),'upload');
 assert.equal(planSync('a',newer,base),'download');
 assert.equal(planSync('b',newer,base),'conflict');
});
test('no baseline and existing remote or deleted shared copy needs adult decision',()=>{
 assert.equal(planSync('a',remote,null),'conflict');
 assert.equal(planSync('a',null,null),'initialize');
 assert.equal(planSync('a',null,base),'conflict');
});
test('storage timestamp is ignored, but changes in stars are not',async()=>{
 const initial=createInitialDatabase();
 const db={...initial,updatedAt:1,profiles:[{...normalizeProfile(initial.profiles[0]),totalStarsEarned:10}]};
 assert.equal(await progressHash(db),await progressHash({...db,updatedAt:2}));
 assert.notEqual(await progressHash(db),await progressHash({...db,profiles:[{...db.profiles[0],totalStarsEarned:11}]}));
});

test('a fresh second installation can join without overwriting learning or purchased items',()=>{
 const fresh=createInitialDatabase();
 assert.equal(canJoinSharedAutomatically(fresh),true);
 const normalized={...fresh,profiles:fresh.profiles.map(normalizeProfile)};
 assert.equal(canJoinSharedAutomatically(normalized),true);
 const p=normalized.profiles[0];
 assert.equal(canJoinSharedAutomatically({...normalized,profiles:[{...p,totalStarsEarned:1}]}),false);
 assert.equal(canJoinSharedAutomatically({...normalized,profiles:[{...p,areaStars:{abc:1}}]}),false);
 assert.equal(canJoinSharedAutomatically({...normalized,profiles:[{...p,rewardProgress:{...p.rewardProgress!,earnedIds:[...p.rewardProgress!.earnedIds,'trophy_first']}}]}),false);
 assert.equal(canJoinSharedAutomatically({...normalized,profiles:[p,{...p,id:'other'}]}),false);
});
test('hydration does not turn an unchanged profile into divergent progress',async()=>{
 const fresh=createInitialDatabase();
 const parsed=parseBackupJson(JSON.stringify(fresh));
 assert.ok(parsed.ok);
 if(parsed.ok)assert.equal(await progressHash(fresh),await progressHash(parsed.data));
});
test('petPosition participates in progressHash and prevents silent shared join',async()=>{
 const fresh=createInitialDatabase();
 const p=normalizeProfile(fresh.profiles[0]);
 const moved={...fresh,profiles:[{...p,rewardProgress:{...p.rewardProgress!,petPosition:{x:90,y:150}}}]};
 assert.notEqual(await progressHash(fresh),await progressHash(moved));
 assert.equal(canJoinSharedAutomatically(moved),false);
});

test('dispenser state participates in progressHash, blocks silent join, detects conflict, and dedups arrays', async () => {
  const fresh = createInitialDatabase();
  const p = normalizeProfile(fresh.profiles[0]);
  const withShort = {
    ...fresh,
    profiles: [
      {
        ...p,
        rewardProgress: {
          ...p.rewardProgress!,
          dispenser: { shortSessionProgress: 1 as const, recentCategories: [], pendingMeritIds: [] },
        },
      },
    ],
  };
  assert.notEqual(await progressHash(fresh), await progressHash(withShort));
  assert.equal(canJoinSharedAutomatically(withShort), false);
  assert.equal(planSync(await progressHash(withShort), { digest: 'remote_diff', localRevision: 2 }, { localHash: await progressHash(fresh), remoteDigest: 'remote_base', revision: 1 }), 'conflict');

  const duplicated = normalizeProfile({
    ...p,
    unlockedRewardIds: ['hadas_r1', 'hadas_r1'],
    rewardProgress: {
      ...p.rewardProgress!,
      earnedIds: [...p.rewardProgress!.earnedIds, 'wear_hadas_0', 'wear_hadas_0'],
      dispenser: {
        shortSessionProgress: 0,
        recentCategories: ['wearable'],
        pendingMeritIds: ['trophy_first', 'trophy_first', 'wear_hadas_0'],
      },
    },
  });
  assert.equal(duplicated.rewardProgress!.earnedIds.filter((id) => id === 'wear_hadas_0').length, 1);
  assert.deepEqual(duplicated.rewardProgress!.dispenser?.pendingMeritIds, ['trophy_first']);
});

import { encodeCloudBackup } from './backupPolicy';
import { joinSnapshot, splitSnapshot } from './snapshotParts';

test('F7.4: evidenceByDimension participa en progressHash, bloquea join silencioso y pasa encode/split/join', async () => {
  const fresh = createInitialDatabase();
  const p = normalizeProfile(fresh.profiles[0]);
  const withDims = {
    ...fresh,
    updatedAt: 1700000001000,
    profiles: [
      {
        ...p,
        evidenceByDimension: {
          oral_comprehension: {
            dimension: 'oral_comprehension' as const,
            attempts: 2,
            autonomousAttempts: 2,
            autonomousCorrect: 2,
            assistedCorrect: 0,
            recentAutonomous: [true, true],
            mastery: 50,
            lastPracticedAt: 1700000001000,
          },
        },
      },
    ],
  };

  assert.notEqual(await progressHash(fresh), await progressHash(withDims));
  assert.equal(canJoinSharedAutomatically(withDims), false);

  const encoded = encodeCloudBackup(withDims);
  const parts = splitSnapshot(encoded.payload);
  const rebuilt = joinSnapshot(parts, parts.length);
  const parsed = parseBackupJson(rebuilt);
  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    assert.equal(parsed.data.profiles[0].evidenceByDimension?.oral_comprehension?.mastery, 50);
    assert.equal(await progressHash(withDims), await progressHash(parsed.data));
  }
});

