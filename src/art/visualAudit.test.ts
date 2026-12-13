import test from 'node:test';
import assert from 'node:assert/strict';
import {auditIllustrations,eduMarkup} from './visualAudit';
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
  // Seven restored worlds use the legacy renderer, which has no ACTORS array.
  assert.ok(w.activities.length>=10,w.id);
  assert.deepEqual(w.missingArt,[],w.id);
  // Keep diagnostic gaps; they must not force alteration of approved scenery.
  assert.equal(w.rewards.length,10,w.id);
  assert.deepEqual(w.rewards.map(r=>r.id),Array.from({length:10},(_,i)=>w.id+'_r'+(i+1)));

  for(const a of w.actors){assert.ok(a.x>0&&a.x<100&&a.y>0&&a.y<100&&a.size>0,w.id+':'+a.kind);}
 }
 const owned=deriveInitialUnlockedRewards(Object.fromEntries(WORLD_LIST.map(w=>[w.id,10])));
 assert.equal(new Set(owned).size,320);
});

import {ORGANIC_ART_KEYS} from './OrganicCardArt';
import {ILLUSTRATION_CATALOG} from './illustrationCatalog';
test('Redibujos de fase 3 mantienen catálogo y formas distinguibles',()=>{
 const keys=['sirena','jengibre','tuna','guitarra','almohada','rompecabezas','cuentos','dino','jirafa','ballena','elefante','vaca','leon','tigre','mono','iguana','abeja','bota','dedo','pelo','chef','mesa','casa','pelota','mama','papa','mano','nene','sopa','pala','melon','foca','lobo','queso'];
 const shapes=keys.map(key=>{
  assert.ok(ORGANIC_ART_KEYS.has(key),key);
  assert.ok(ILLUSTRATION_CATALOG[key]?.available,key);
  const markup=eduMarkup(key);assert.match(markup,/<path\b/);assert.ok(!markup.includes('data-missing-illustration'),key);
  return markup.slice(markup.indexOf('>')+1);
 });
 assert.equal(new Set(shapes).size,keys.length);
 assert.match(ILLUSTRATION_CATALOG.jengibre.meaning,/Raíz/);
});

 test('Acciones de vocabulario conservan su significado registrado y representación propia',()=>{
 const keys=['apaga','aplica','amasa','apila','cose','dibuja','lava','mide','cava','pela','pide','saca','tira','toca','baja','nada'];
 const shapes=keys.map(key=>{assert.ok(ORGANIC_ART_KEYS.has(key),key);assert.ok(ILLUSTRATION_CATALOG[key]?.available,key);const svg=eduMarkup(key);assert.match(svg,/<path /);assert.ok(!svg.includes('data-missing-illustration'),key);return svg.slice(svg.indexOf('>')+1);});
 assert.equal(new Set(shapes).size,keys.length);
 });
