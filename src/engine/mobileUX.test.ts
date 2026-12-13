import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {PHONOLOGICAL_EXERCISES,DECODABLE_WORDS} from '../data/curriculum';
import {ORGANIC_ART_KEYS} from '../art/OrganicCardArt';
import {RENDERED_ILLUSTRATION_KEYS} from '../art/EduIllustration';
import {eduMarkup} from '../art/visualAudit';

test('Regresión visual: archivos de escenarios fijados a la revisión solicitada; arte no editado conserva referencia anterior al Anexo Q',()=>{
 const snapshots={
  "src/art/RevisedWorldScenes.tsx": "3091934d0d2741bbd6aedfaab51fed656ac218ed",
  "src/art/WorldMotifArt.tsx": "4727aa53cfb36ed4e4edc02d56d85b8f2f2d4fe1",
  "src/art/WorldObjectArt.tsx": "4aeebcf6c96a3259be9cbbd04c062ff997a8b671",
  "src/data/worldMotifs.ts": "1f9bab1944d2edc040227ba570d341cfcadc8d92",
  "src/data/worlds.ts": "265a5aa8372a56cbef0189ebb5667f12861e4c1f",
  "src/data/rewardsCatalog.ts": "2932046971d58bebc5388c1fa8c8a1d462b3d9f3",
  "src/art/WorldScenes32.tsx": "6e18b968ab5730182b4f3e12675b94afdb3d97b0"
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
