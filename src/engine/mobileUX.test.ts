import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {PHONOLOGICAL_EXERCISES,DECODABLE_WORDS} from '../data/curriculum';
import {ORGANIC_ART_KEYS} from '../art/OrganicCardArt';
import {RENDERED_ILLUSTRATION_KEYS} from '../art/EduIllustration';
import {eduMarkup} from '../art/visualAudit';

test('Regresión visual: archivos de escenarios exactamente iguales al commit aprobado anterior al Anexo Q',()=>{
 const snapshots={
  "src/art/RevisedWorldScenes.tsx": "307886d7511fb089411acc168a801199067af77f",
  "src/art/WorldMotifArt.tsx": "7b663c6f26d3df2726c28f68388e5a603b40d568",
  "src/art/WorldObjectArt.tsx": "4aeebcf6c96a3259be9cbbd04c062ff997a8b671",
  "src/data/worldMotifs.ts": "053b2b169ba99de9f071f2cd679dcef2b6229b8e",
  "src/data/worlds.ts": "ab8c82c1b3a8796c62581668ce43b849f51a49db",
  "src/data/rewardsCatalog.ts": "86eb10cdf1d0fafefdbb9acd032fb545a0dd6e2c",
  "src/art/WorldScenes32.tsx": "05a6885ee1ad6b55199cb65a3e998258be6476af"
};
 for(const [file,expected] of Object.entries(snapshots)){
  const buffer=readFileSync(file);
  const actual=createHash('sha1').update('blob '+buffer.length+'\0').update(buffer).digest('hex');
  assert.equal(actual,expected,file);
 }
});
test('Preguntas de conteo silábico naturales, sin separar sílabas ni revelar el resultado',()=>{
 const counts=PHONOLOGICAL_EXERCISES.filter(p=>p.kind==='syllableCount');
 assert.ok(counts.length>600);
 for(const p of counts)assert.equal(p.promptSpoken,'¿Cuántas sílabas tiene la palabra '+p.promptWord.toLowerCase()+'?',p.id);
 assert.equal(DECODABLE_WORDS.length,500);
});
test('Redibujos orgánicos mantienen las claves del banco y producen formas reales',()=>{
 assert.ok(ORGANIC_ART_KEYS.size>=25);
 for(const key of ORGANIC_ART_KEYS){
  assert.ok(RENDERED_ILLUSTRATION_KEYS.has(key),key);
  assert.match(eduMarkup(key),/<(?:path|ellipse)\b/);
 }
});
