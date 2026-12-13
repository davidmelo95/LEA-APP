import test from 'node:test';
import assert from 'node:assert/strict';
import {auditIllustrations} from './visualAudit';
import {WORLD_LIST} from '../data/worlds';
import {deriveInitialUnlockedRewards} from '../data/rewardsCatalog';

test('Cada vocabulario, estímulo, opción y cuento tiene un SVG real y no un fallback',()=>{
 const report=auditIllustrations();
 assert.equal(report.vocabularyCount,617);
 assert.equal(report.decodableCount,500);
 assert.deepEqual(report.educational.filter(a=>!a.registered||!a.drawn),[]);
});
test('32 escenarios, motivos reales de actividades y tesoros, 320 IDs conservados',()=>{
 const report=auditIllustrations();
 assert.equal(report.worlds.length,32);
 for(const w of report.worlds){
  assert.ok(w.terrainDrawn,w.id);
  assert.ok(w.actors.length>=5,w.id);
  assert.ok(w.activities.length>=10,w.id);
  assert.deepEqual(w.missingArt,[],w.id);
  assert.deepEqual(w.actorsMissingFromActivities,[],w.id);
  assert.equal(w.rewards.length,10,w.id);
  assert.deepEqual(w.rewards.map(r=>r.id),Array.from({length:10},(_,i)=>w.id+'_r'+(i+1)));
  assert.equal(new Set(w.rewards.map(r=>r.kind)).size,10,w.id);
  for(const a of w.actors){assert.ok(a.x>0&&a.x<100&&a.y>0&&a.y<100&&a.size>0,w.id+':'+a.kind);}
 }
 const owned=deriveInitialUnlockedRewards(Object.fromEntries(WORLD_LIST.map(w=>[w.id,10])));
 assert.equal(new Set(owned).size,320);
});
