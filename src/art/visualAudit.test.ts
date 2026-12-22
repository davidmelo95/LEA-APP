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

import {ES_MX_VISUAL_ART_KEYS} from './EsMxVisualArt';
import {RENDERED_ILLUSTRATION_KEYS} from './EduIllustration';
import {PENDING_ES_MX_NEW_ART_KEYS,PENDING_ES_MX_REPLACEMENTS,isArtKeyActiveForChild} from '../data/vocabularyPolicy';
import {EXPANDED_CLASSIFY_GROUPS,UNIQUE_IMAGE_GALLERY} from '../engine/exerciseGenerator';

const shapeOf=(key:string)=>{const markup=eduMarkup(key);return markup.slice(markup.indexOf('>')+1);};

test('Fase 6: 34 SVGs nuevos/rediseñados producen formas únicas con <path>, sin fallback y con pares separados',()=>{
 assert.equal(ES_MX_VISUAL_ART_KEYS.size,34);
 const keys=[...ES_MX_VISUAL_ART_KEYS];
 const shapes=keys.map(key=>{
  assert.ok(ILLUSTRATION_CATALOG[key]?.available,`Falta en catálogo: ${key}`);
  assert.ok(RENDERED_ILLUSTRATION_KEYS.has(key),`Falta en renderizador: ${key}`);
  const markup=eduMarkup(key);
  assert.match(markup,/<path\b/,`Sin <path>: ${key}`);
  assert.ok(markup.includes('data-art-valid="true"'),`Sin data-art-valid: ${key}`);
  assert.ok(!markup.includes('data-missing-illustration'),`Fallback detectado: ${key}`);
  return markup.slice(markup.indexOf('>')+1);
 });
 assert.equal(new Set(shapes).size,34);

 // Pares semánticos obligatorios y duplicados detectados en hojas vocabulario-01..08
 const distinctPairs:[string,string][]=[
  ['cometa','papalote'],
  ['copa','trofeo_vocab'],
  ['lima','limon'],
  ['dulce','caramelo'],
  ['elfo','duende'],
  ['ninita_vocab','nina_vocab'],
  ['mesita','mesa'],
 ];
 for(const [a,b] of distinctPairs){
  assert.notEqual(shapeOf(a),shapeOf(b),`Par idéntico: ${a} vs ${b}`);
 }

 // Metadatos semánticos actualizados
 assert.equal(ILLUSTRATION_CATALOG.cometa.category,'naturaleza');
 assert.match(ILLUSTRATION_CATALOG.cometa.meaning,/celeste/i);
 assert.match(ILLUSTRATION_CATALOG.copa.meaning,/cristal/i);
 assert.match(ILLUSTRATION_CATALOG.lima.meaning,/dulce/i);
 assert.match(ILLUSTRATION_CATALOG.limon.meaning,/verde/i);
});

test('Fase 11: las 10 claves nuevas de PROMOTED_ES_MX_REPLACEMENTS tienen arte válido y están activas tras Lote 3 de Muse',()=>{
 const specNewKeys=PENDING_ES_MX_REPLACEMENTS
  .filter(entry=>entry.artStrategy.kind==='new_art_fase6')
  .map(entry=>entry.artStrategy.artKey);
 assert.equal(specNewKeys.length,10);
 assert.deepEqual([...PENDING_ES_MX_NEW_ART_KEYS].sort(),[...specNewKeys].sort());

 // Las 34 entradas de PENDING_ES_MX_REPLACEMENTS (10 nuevas + 3 refinadas + 21 reutilizadas) tienen arte válido
 assert.equal(PENDING_ES_MX_REPLACEMENTS.length,34);
 for(const entry of PENDING_ES_MX_REPLACEMENTS){
  const key=entry.artStrategy.artKey;
  assert.ok(ILLUSTRATION_CATALOG[key]?.available,`Sin catálogo para ${entry.id}:${key}`);
  assert.ok(RENDERED_ILLUSTRATION_KEYS.has(key),`Sin renderizador para ${entry.id}:${key}`);
  const markup=eduMarkup(key);
  assert.ok(markup.includes('data-art-valid="true"'),`Arte inválido para ${entry.id}:${key}`);
  assert.ok(!markup.includes('data-missing-illustration'),`Fallback para ${entry.id}:${key}`);
 }

 // Todas activas tras Lote 3; ocho_vocab y feliz se excluyen de UNIQUE_IMAGE_GALLERY por no ser objetos concretos.
 const galleryKeys=new Set(UNIQUE_IMAGE_GALLERY.map(g=>g.artKey));
 const classifyKeys=new Set(EXPANDED_CLASSIFY_GROUPS.flatMap(g=>[...g.examples,...g.matches.map(m=>m.artKey),...g.nonMatches.map(n=>n.artKey)]));
 const nonConcreteNew=new Set(['ocho_vocab','feliz']);
 for(const key of PENDING_ES_MX_NEW_ART_KEYS){
  assert.equal(isArtKeyActiveForChild(key),true,`Debe estar activa tras Lote 3: ${key}`);
  if(nonConcreteNew.has(key)){
   assert.equal(galleryKeys.has(key),false,`No concreto fuera de UNIQUE_IMAGE_GALLERY: ${key}`);
   assert.equal(classifyKeys.has(key),false,`No concreto fuera de EXPANDED_CLASSIFY_GROUPS: ${key}`);
  }else{
   assert.equal(galleryKeys.has(key),true,`Concreto promovido debe estar en UNIQUE_IMAGE_GALLERY: ${key}`);
  }
 }
});

