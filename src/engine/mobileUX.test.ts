import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {PHONOLOGICAL_EXERCISES,DECODABLE_WORDS} from '../data/curriculum';
import {ORGANIC_ART_KEYS} from '../art/OrganicCardArt';
import {RENDERED_ILLUSTRATION_KEYS} from '../art/EduIllustration';
import {eduMarkup} from '../art/visualAudit';

test('Regresión visual: fija la revisión panorámica solicitada y conserva la referencia de arte no modificado',()=>{
 const snapshots={
  "src/art/RevisedWorldScenes.tsx": "2f6d63568cd2e32cfe6e92ed28f0b23945516603",
  "src/art/WorldMotifArt.tsx": "a6f8bbc9a30b14cc53e781494c82eabd742dce7d",
  "src/art/WorldObjectArt.tsx": "4aeebcf6c96a3259be9cbbd04c062ff997a8b671",
  "src/data/worldMotifs.ts": "8e4d67a50aeab38a2ec80c6e6aa90dd6abccf136",
  "src/data/worlds.ts": "c6f798e6d3d40c8597cf62552bed761b032565a5",
  "src/data/rewardsCatalog.ts": "203eb91f781d0ff4ac36abf191eb0c72bd68c434",
  "src/art/WorldScenes32.tsx": "e17fbd8469df420fc15d528f6f7c69c2385b01ed"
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

import { WORLDS } from '../data/worlds';
import { ACTORS } from '../art/RevisedWorldScenes';
 test('Fútbol conserva ID histórico y los actores solicitados están presentes',()=>{assert.equal(WORLDS.ninja.name,'Estadio de Fútbol');assert.equal(WORLDS.ninja.id,'ninja');assert.ok(WORLDS.ninja.objects.includes('balonCampeon'));assert.ok(ACTORS.oceano?.some(a=>a[0]==='cerditoManchas'));assert.ok(ACTORS.oceano?.some(a=>a[0]==='florTropical'&&a[4]==='fall'));assert.ok(ACTORS.sirenas?.some(a=>a[0]==='sirenaPelirroja'));});
