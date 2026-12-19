import {test} from 'node:test';
import assert from 'node:assert/strict';
import {splitSnapshot,joinSnapshot,PART_CODE_UNITS,MAX_PARTS,snapshotDigest} from './snapshotParts';
test('multipart copy exceeds old size limit, preserving emoji across boundaries',async()=>{
 const payload='a'.repeat(PART_CODE_UNITS-1)+'🦄'+'ñ'.repeat(900_000);
 const parts=splitSnapshot(payload);
 assert.ok(parts.length>1);
 assert.equal(joinSnapshot(parts,parts.length),payload);
 assert.equal(await snapshotDigest(joinSnapshot(parts,parts.length)),await snapshotDigest(payload));
});
test('incomplete and oversized copies fail rather than truncate',()=>{
 assert.throws(()=>joinSnapshot(['abc'],2),/incompleto/);
 assert.throws(()=>splitSnapshot('a'.repeat(PART_CODE_UNITS*MAX_PARTS+1)),/grande/);
});
