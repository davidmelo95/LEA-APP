import {test} from 'node:test';
import assert from 'node:assert/strict';
import {planSync,progressHash} from './syncPolicy';
import type {LeaDatabase} from '../types/lea';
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
 const db={updatedAt:1,profiles:[{totalStarsEarned:10,rewardProgress:{spentStars:2}}]} as unknown as LeaDatabase;
 assert.equal(await progressHash(db),await progressHash({...db,updatedAt:2}));
 assert.notEqual(await progressHash(db),await progressHash({...db,profiles:[{...db.profiles[0],totalStarsEarned:11}]}));
});
