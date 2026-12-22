import test from 'node:test';
import assert from 'node:assert/strict';
import { WORDS, DECODABLE_WORDS, ACTIVE_DECODABLE_WORDS, getWordsForFamilies, SYLLABLE_FAMILIES, PHONOLOGICAL_EXERCISES } from '../data/curriculum';
import { PRACTICE_WORDS, PRACTICE_DECODABLE_WORDS, PROMOTED_ES_MX_PRACTICE_WORDS, normalizeSyllable } from '../data/practiceVocabulary';
import { PRACTICE_ILLUSTRATIONS } from '../art/PracticeVocabularyArt';
import { RENDERED_ILLUSTRATION_KEYS } from '../art/EduIllustration';
import { getSyllableExamples,getSyllableCoverage,makeSyllablePractice,isDecodableContext,practiceStyleForRound } from './syllablePractice';
import { generateAdaptiveSyllableRound,generateCountRound,generateMathOpRound } from './exerciseGenerator';
import { planSessionRoundMechanics } from './sessionPlanner';
import { createInitialItemMastery } from './adaptive';
import type { ItemMastery } from '../types/lea';

test('Cobertura por sílaba: cada familia inicial tiene ejemplos reales y ningún dibujo faltante',()=>{
  const counts=getSyllableCoverage();
  assert.equal(Object.keys(counts).length,100);
  assert.equal(PRACTICE_WORDS.length,467);
  assert.equal(Object.keys(PRACTICE_ILLUSTRATIONS).length,410);
  assert.equal(PRACTICE_DECODABLE_WORDS.length,351);
  assert.equal(WORDS.length,501);
  assert.equal(DECODABLE_WORDS.length,500);
  assert.equal(ACTIVE_DECODABLE_WORDS.length,431);
  assert.equal(getWordsForFamilies(Object.keys(SYLLABLE_FAMILIES)).length,ACTIVE_DECODABLE_WORDS.length);
  assert.ok(WORDS.some(w=>w.id==='elefante'));
  assert.ok(!DECODABLE_WORDS.some(w=>w.id==='elefante'));
  assert.equal(new Set(DECODABLE_WORDS.map(w=>w.word.toLowerCase())).size,500);
  assert.equal(new Set(WORDS.map(w=>w.id)).size,WORDS.length);
  for(const s of ['ma','me','mi','mo','mu'])assert.ok(counts[s]>=7,s);
  for(const family of ['M','P','S','L','T','N','D'])for(const {syllable} of SYLLABLE_FAMILIES[family])assert.ok(counts[syllable]>=3,syllable);
  for(const [s,n] of Object.entries(counts)){
    assert.ok(n>=1,s);
    for(const w of getSyllableExamples(s)){
      assert.equal(normalizeSyllable(w.syllables[w.position]),s);
      assert.ok(RENDERED_ILLUSTRATION_KEYS.has(w.artKey),w.id);
    }
  }
  assert.ok(!getSyllableExamples('mi').some(e=>e.word==='miel'));
  assert.ok(!getSyllableExamples('el').some(e=>e.word==='elote'));
  assert.ok(!getSyllableExamples('te').some(e=>e.word==='taza'));
  assert.ok(!getSyllableExamples('bre').some(e=>e.word==='brisa'));
  assert.ok(!getSyllableExamples('ñu').some(e=>e.word==='ñandú'));
  for(const entries of Object.values(SYLLABLE_FAMILIES))for(const item of entries)assert.ok(getSyllableExamples(item.syllable).some(e=>e.word===item.word),item.syllable+' '+item.word);
  assert.ok(getSyllableExamples('vu').some(e=>e.word==='válvula'&&e.position===1));
  for(const w of PRACTICE_WORDS.slice(220))assert.equal(w.syllables.join(''),w.word,w.id);
  for(const w of PRACTICE_DECODABLE_WORDS.slice(106))assert.ok(w.syllables.map(normalizeSyllable).every(s=>Object.hasOwn(counts,s)||/^[aeiou]$/.test(s)),w.id);
});
test('Se repasa la misma sílaba con otras palabras, evitando ejemplos ya mostrados si hay alternativas',()=>{
  const target=SYLLABLE_FAMILIES.M[0], choices=SYLLABLE_FAMILIES.M.slice(0,3);
  const first=makeSyllablePractice(target,choices,'wordSound',[],[],{},()=>0);
  const next=makeSyllablePractice(target,choices,'wordSound',first.exampleIds,[],{},()=>0);
  const third=makeSyllablePractice(target,choices,'wordSound',next.exampleIds,first.exampleIds,{},()=>0);
  assert.equal(new Set([...first.exampleIds,...next.exampleIds,...third.exampleIds]).size,3);
  assert.equal(first.example?.syllables[first.example.position]&&normalizeSyllable(first.example.syllables[first.example.position]),'ma');
  const image=makeSyllablePractice(target,choices,'imageChoice',[],[],{},()=>0);
  assert.equal(image.style,'imageChoice');
  assert.equal(new Set(image.imageOptions?.map(x=>x.example.artKey)).size,3);
  for(const option of image.imageOptions??[])assert.equal(normalizeSyllable(option.example.syllables[0]),option.syllable.syllable);
  const rare=makeSyllablePractice(SYLLABLE_FAMILIES.V[4],SYLLABLE_FAMILIES.V,'complete');
  assert.equal(rare.style,'wordSound');
  assert.equal(rare.example?.word,'válvula');
});
test('Solo se muestran por escrito otras sílabas dominadas; un hueco nuevo no filtra vocabulario futuro',()=>{
  const target=SYLLABLE_FAMILIES.M[0], choices=SYLLABLE_FAMILIES.M.slice(0,3);
  const mano=getSyllableExamples('ma').find(w=>w.word==='mano')!;
  assert.equal(isDecodableContext(mano,{}),false);
  const mastery:Record<string,ItemMastery>={no:{...createInitialItemMastery('no','syllable','mono','read_syllables'),firstTryCorrect:2,recentMastery:90}};
  assert.equal(isDecodableContext(mano,mastery),true);
  for(const r of [1,2,3])assert.equal(makeSyllablePractice(target,choices,'complete',[],[],{},()=>r/4).exampleIds.length,1);
  for(const s of ['listen','wordSound','imageChoice'] as const)assert.ok([0,1,2].some(i=>practiceStyleForRound('monoListen',1,i)===s));
  assert.equal(practiceStyleForRound('monoListen',1,2,false),'listen');
});
test('Todas las familias mantienen distractores únicos y sin homófonos B/V',()=>{
  for(const [family,entries] of Object.entries(SYLLABLE_FAMILIES))for(const target of entries){
    const r=generateAdaptiveSyllableRound(3,{type:'single',value:target.syllable},()=>.33);
    assert.equal(r.target.syllable,target.syllable);
    assert.ok(r.options.every(o=>o.family===family));
    for(const style of ['listen','wordSound','complete','imageChoice'] as const){
      const p=makeSyllablePractice(target,r.options,style,[],[],{},()=>.4);
      assert.ok(p.exampleIds.every(id=>id.length>0));
    }
  }
});
test('Conciencia fonológica ofrece cientos de preguntas con respuesta única y arte correcto',()=>{
  const newEntries=PHONOLOGICAL_EXERCISES.filter(p=>p.id.startsWith('practice_'));
  assert.ok(newEntries.length>=500);
  assert.equal(new Set(PHONOLOGICAL_EXERCISES.map(p=>p.id)).size,PHONOLOGICAL_EXERCISES.length);
  for(const p of newEntries){
    assert.ok(RENDERED_ILLUSTRATION_KEYS.has(p.promptArt));
    assert.equal(p.options.filter(o=>o.id===p.correctId).length,1,p.id);
    assert.equal(new Set(p.options.map(o=>o.id)).size,p.options.length,p.id);
    if(p.kind==='syllableCount'){
      const w=[...WORDS,...PRACTICE_WORDS,...PROMOTED_ES_MX_PRACTICE_WORDS].find(w=>w.word.toLowerCase()===p.promptWord);
      assert.equal(p.correctId,String(w?.syllables.length),p.id);
    }
  }
});
test('Rangos de números y operaciones conservan el objetivo, sin distractores mayores y sin contar cien objetos',()=>{
  for(const max of [3,5,10,20,50,100]){
    const p={numberRange:[1,max] as [number,number],targetItemIds:[]};
    const count=generateCountRound(3,['perla'],()=>.7,{levelParams:p,numberItemKind:'count'});
    const number=generateCountRound(3,['perla'],()=>.7,{levelParams:p,numberItemKind:'num'});
    assert.equal(count.itemId,'count_'+count.target);
    assert.equal(number.itemId,'num_'+number.target);
    assert.ok(number.options.every(n=>n>=1&&n<=max));
    for(const op of ['add','sub'] as const){
      const r=generateMathOpRound(op,3,['perla'],()=>.5,{levelParams:{mathMax:max,targetItemIds:[]}});
      assert.ok(r.options.every(n=>n>=0&&n<=max));
    }
    if(max>10)assert.ok(planSessionRoundMechanics('numeros','findNum',6,{numericMax:max}).every(r=>r.mechanic!=='count'));
  }
});

 test('Reconocimiento libre no salta a decenas sin evidencia de los primeros números',()=>{for(const seed of [.01,.2,.5,.9,.99]){const r=generateCountRound(5,['perla'],()=>seed,{levelParams:{numberRange:[1,100],targetItemIds:[]},numberItemKind:'num',itemMastery:{}});assert.ok(r.target>=1&&r.target<=5);assert.ok(r.options.every(n=>n<=5));}});

 test('Aritmética libre de un perfil nuevo inicia con cantidades hasta cinco incluso si la dificultad general es alta',()=>{for(const op of ['add','sub'] as const)for(const seed of [.01,.2,.5,.9,.99]){const r=generateMathOpRound(op,5,['perla'],()=>seed,{itemMastery:{}});assert.ok((op==='add'?r.a+r.b:r.a)<=5);assert.ok(r.options.every(n=>n>=0&&n<=5));}});

 test('Los primeros ejercicios concretos no cambian a cálculo simbólico y construir palabras no cambia a frases',()=>{assert.ok(planSessionRoundMechanics('sumas','sumVisual',6,{concreteMathOnly:true,difficulty:4}).every(r=>r.mechanic==='sumVisual'));assert.ok(planSessionRoundMechanics('silabas','buildWord',6,{difficulty:4}).every(r=>r.mechanic==='buildWord'));});

 test('Conteo libre comienza por cantidades 1 a 3, aun con dificultad alta',()=>{for(const seed of [.01,.2,.5,.9,.99]){const r=generateCountRound(5,['perla'],()=>seed,{numberItemKind:'count',itemMastery:{}});assert.ok(r.target>=1&&r.target<=3);}});
