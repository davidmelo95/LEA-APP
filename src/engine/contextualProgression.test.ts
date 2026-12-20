import test from 'node:test';
import assert from 'node:assert/strict';
import { createDefaultProfile } from '../storage/storage';
import { getLevelsForArea, ALL_AREAS, getNextRecommendedLevel, getReadingPrerequisite, getGuidedRecommendation } from '../data/levels';
import { getPostSessionContinuation, planSessionRoundMechanics } from './sessionPlanner';
import { createInitialItemMastery, recordAttemptOnItem, selectAdaptiveItem } from './adaptive';
import { getGuidedSentences, WORDS, ACTIVE_DECODABLE_WORDS, DECODABLE_PHRASES, GUIDED_SENTENCE_SYLLABLES, SYLLABLE_FAMILIES, getControlledPhrasePool, getWordsForFamilies } from '../data/curriculum';
import { generateAdaptiveSyllableRound, generatePhraseRound, generateMathOpRound } from './exerciseGenerator';
import { RENDERED_ILLUSTRATION_KEYS } from '../art/EduIllustration';
import { ACTORS } from '../art/RevisedWorldScenes';
import type { ItemMastery } from '../types/lea';

test('Continuar no abandona el área ni adelanta niveles que no están dominados',()=>{
  const profile=createDefaultProfile();
  for(const area of ALL_AREAS){
    const first=getLevelsForArea(area.id)[0];
    const a=getPostSessionContinuation({area:area.id,mechanic:first.mechanic,difficulty:1},profile,{autonomousAccuracy:95,stars:3});
    assert.equal(a.area,area.id);
  }
  const [first,second]=getLevelsForArea('mono');
  const context={area:first.area,mechanic:first.mechanic,levelId:first.id,difficulty:first.difficulty};
  assert.equal(getPostSessionContinuation(context,profile,{autonomousAccuracy:95,stars:3}).levelId,first.id);
  const next=getPostSessionContinuation(context,{...profile,completedLevels:[first.id]},{autonomousAccuracy:95,stars:3});
  assert.equal(next.levelId,second.id);
});
test('Una sílaba concreta no ofrece distractores de otras familias',()=>{
  const r=generateAdaptiveSyllableRound(2,{type:'single',value:'ma'},()=>.5);
  assert.equal(r.target.syllable,'ma');
  assert.ok(r.options.every(s=>s.family==='M'));
});
test('Las oraciones guiadas requieren dos aciertos autónomos y dominio reciente de cada sílaba',()=>{
  const mastered: Record<string,ItemMastery>={};
  assert.equal(getGuidedSentences(mastered).length,0);
  for(const id of ['ma','me','mi']){
    let item=createInitialItemMastery(id,'syllable','mono','read_syllables');
    for(let i=0;i<2;i++)item=recordAttemptOnItem(item,{correct:true,firstTry:true,assisted:false,timestamp:Date.now()+i});
    mastered[id]=item;
  }
  const phrases=getGuidedSentences(mastered);
  assert.ok(phrases.some(p=>p.id==='phrase_mi_mama'));
  assert.ok(!phrases.some(p=>p.id==='phrase_new_papa_me_mima'));
  const round=generatePhraseRound(1,()=>.5,{levelParams:{targetItemIds:[],allowedPhraseIds:phrases.map(p=>p.id),phraseOrderOnly:true}});
  assert.ok(phrases.some(p=>p.id===round.entry.id));
});
test('Palabras guiadas no insertan frases no solicitadas en una sesión',()=>{
  const rounds=planSessionRoundMechanics('silabas','buildWord',6,{difficulty:3,hasAllowedFamilies:true});
  assert.ok(rounds.every(r=>r.mechanic==='buildWord'));
});
test('El nuevo vocabulario y las frases tienen recursos ilustrados y IDs únicos',()=>{
  assert.equal(new Set(WORDS.map(w=>w.id)).size,WORDS.length);
  assert.equal(new Set(DECODABLE_PHRASES.map(p=>p.id)).size,DECODABLE_PHRASES.length);
  assert.ok(WORDS.every(w=>RENDERED_ILLUSTRATION_KEYS.has(w.artKey)));
  assert.ok(DECODABLE_PHRASES.every(p=>RENDERED_ILLUSTRATION_KEYS.has(p.correctArt)));
});
test('La geometría base coloca actores terrestres en terreno y barcos en agua',()=>{
  for(const world of ['bosque','oceano','arquera','deseos'] as const){
    const actors=ACTORS[world]??[];
    for(const [kind,,y] of actors){
      if(['cervatillo','conejitoBosque','cerditoManchas','ranaVerde'].includes(kind))assert.ok(y>=65,world+' '+kind);
      if(kind==='barcoVela')assert.ok(y>=43&&y<=60);
    }
  }
});
test('Las operaciones de una ronda no repiten una combinación ya usada si hay alternativas',()=>{
  const r=generateMathOpRound('add',1,['perla'],()=>.1,{excludeItemIds:['add_1_1']});
  assert.notEqual(r.itemId,'add_1_1');
});

import { EXPANDED_WORDS } from '../data/vocabularyExpansion';
import { EXPANDED_SENTENCES } from '../data/sentenceExpansion';
import { EXPANSION_ILLUSTRATIONS } from '../art/VocabularyExpansionArt';
import { ILLUSTRATION_CATALOG } from '../art/illustrationCatalog';

test('Inicio conserva el área y el nivel reciente en vez de saltar a otra materia',()=>{
  const profile=createDefaultProfile();
  const first=getLevelsForArea('mono')[0];
  profile.sessions=[{id:'a',timestamp:1,area:'mono',levelId:first.id,gameType:first.mechanic,worldId:'hadas',stars:2,autonomousAccuracy:50,totalItems:6,durationSec:60}];
  assert.equal(getNextRecommendedLevel(profile).id,first.id);
  profile.completedLevels=[first.id];
  assert.equal(getNextRecommendedLevel(profile).id,getLevelsForArea('mono')[1].id);
});
test('Lectura guiada recomienda reforzar las familias necesarias sin eliminar premios ni niveles ganados',()=>{
  const p=createDefaultProfile(), level=getLevelsForArea('silabas')[0];
  assert.equal(getReadingPrerequisite(level,p)?.area,'mono');
  for(const {syllable} of SYLLABLE_FAMILIES.M){
    p.itemMastery[syllable]={...createInitialItemMastery(syllable,'syllable','mono','read_syllables'),attempts:2,firstTryCorrect:2,correct:2,recentMastery:100,mastery:100};
  }
  assert.equal(getReadingPrerequisite(level,p),undefined);
  assert.equal(getReadingPrerequisite(level,{...createDefaultProfile(),parentUnlockAllLevels:true}),undefined);
});
test('Selección de contenido alterna lo dominado y prioriza evidencia faltante',()=>{
  const now=1000;
  const mastery={ma:{...createInitialItemMastery('ma','syllable','mono','read_syllables'),firstTryCorrect:3,attempts:3,recentMastery:100,nextReviewAt:now+10000,lastPracticedAt:now}};
  assert.equal(selectAdaptiveItem(['ma','me'],s=>s,mastery,{now,rng:()=>0}).chosen,'me');
  assert.equal(selectAdaptiveItem(['ma','me'],s=>s,mastery,{now,rng:()=>0,preferredIds:['me']}).chosen,'me');
  assert.equal(selectAdaptiveItem(['ma'],s=>s,mastery,{now,rng:()=>0}).chosen,'ma');
});
test('El catálogo ampliado contiene 150 palabras, al menos 300 oraciones y arte original registrado',()=>{
  assert.ok(WORDS.length>=150);
  assert.ok(DECODABLE_PHRASES.length>=300);
  assert.equal(EXPANDED_WORDS.length,69);
  assert.equal(Object.keys(EXPANSION_ILLUSTRATIONS).length,59);
  const normalize=(s:string)=>s.toLowerCase().replace(/[áéíóú]/g,c=>c.normalize('NFD')[0]);
  const known=new Set(Object.values(SYLLABLE_FAMILIES).flat().map(s=>s.syllable));
  const families=new Map(Object.values(SYLLABLE_FAMILIES).flat().map(s=>[s.syllable,s.family]));
  const texts=new Set<string>();
  for(const p of DECODABLE_PHRASES){
    assert.ok(!texts.has(p.phrase.toLowerCase()),p.phrase);
    texts.add(p.phrase.toLowerCase());
  }
  for(const w of EXPANDED_WORDS){
    assert.equal(w.syllables.join('').toLowerCase(),w.word.toLowerCase(),w.word);
    for(const syllable of w.syllables.map(normalize)){
      if(/^[aeiou]$/.test(syllable))continue;
      assert.ok(known.has(syllable),w.id+' '+syllable);
      assert.ok(w.requiredFamilies.includes(families.get(syllable)!),w.id+' '+syllable);
    }
    assert.ok(ILLUSTRATION_CATALOG[w.artKey]&&RENDERED_ILLUSTRATION_KEYS.has(w.artKey));
  }
  for(const p of EXPANDED_SENTENCES){
    assert.deepEqual(p.words,p.phrase.split(' '));
    assert.ok(GUIDED_SENTENCE_SYLLABLES[p.id].every(s=>known.has(s)&&p.requiredFamilies.includes(families.get(s)!)),p.id);
    assert.equal(new Set([p.correctArt,...p.distractors.map(d=>d.artKey)]).size,3);
  }
});
test('Los niveles de lectura tienen objetivos alcanzables y no mezclan familias prohibidas',()=>{
  for(const l of getLevelsForArea('silabas')){
    const scope=l.params.allowedFamilies??[];
    const pool=l.mechanic==='phraseRead'?getControlledPhrasePool(scope,l.difficulty):getWordsForFamilies(scope).filter(w=>w.tier<=(l.params.wordMaxTier??l.difficulty));
    assert.ok(pool.length>0,l.id);
    for(const target of l.params.targetItemIds)assert.ok(pool.some(p=>p.id===target),l.id+' '+target);
    assert.ok(pool.every(p=>p.requiredFamilies.every(f=>scope.includes(f))));
  }
});

import { ADVANCED_MATH_RANGES, advancedMathStatus } from './advancedMath';
import { creativeSentencePool } from '../components/SentenceComposer';
test('El refuerzo silábico conserva el objetivo de lectura original y vuelve a él al dominar la familia',()=>{
  const profile=createDefaultProfile();
  const goal=getLevelsForArea('silabas')[0];
  const prerequisite=getLevelsForArea('mono')[0];
  profile.priorityAreas=['silabas'];
  const recommendation=getGuidedRecommendation(profile);
  assert.equal(recommendation.level.id,prerequisite.id);
  assert.equal(recommendation.returnToLevelId,goal.id);
  profile.sessions=[{id:'x',timestamp:1,area:'mono',levelId:prerequisite.id,gameType:prerequisite.mechanic,worldId:'hadas',stars:2,autonomousAccuracy:60,totalItems:6,durationSec:60,returnToLevelId:goal.id}];
  assert.equal(getGuidedRecommendation(profile).returnToLevelId,goal.id);
  for(const {syllable} of SYLLABLE_FAMILIES.M)profile.itemMastery[syllable]={...createInitialItemMastery(syllable,'syllable','mono','read_syllables'),attempts:2,firstTryCorrect:2,correct:2,recentMastery:100,mastery:100};
  const action=getPostSessionContinuation({area:'mono',mechanic:prerequisite.mechanic,levelId:prerequisite.id,returnToLevelId:goal.id,difficulty:1},profile,{autonomousAccuracy:90,stars:3});
  assert.equal(action.levelId,goal.id);
  assert.equal(getGuidedRecommendation(profile).level.id,goal.id);
});
test('Los retos extra exigen dominio previo y no vuelven a bloquearse al truncar el historial',()=>{
  const p=createDefaultProfile();
  assert.equal(advancedMathStatus(p,'sumas',0).available,false);
  p.completedLevels=['sumas_lv_15','numeros_lv_14','numeros_lv_15'];
  assert.equal(advancedMathStatus(p,'sumas',0).available,true);
  assert.equal(advancedMathStatus(p,'sumas',1).available,false);
  p.advancedMathSuccesses={sumas_30:2,sumas_50:2};
  assert.equal(advancedMathStatus(p,'sumas',1).available,true);
  assert.equal(advancedMathStatus(p,'sumas',2).available,true);
  for(const range of ADVANCED_MATH_RANGES)for(const op of ['add','sub'] as const){
    for(const seed of [.001,.1,.5,.9,.999]){
      const r=generateMathOpRound(op,5,['perla'],()=>seed,{levelParams:{mathMin:range.min,mathMax:range.max,targetItemIds:[]}});
      const total=op==='add'?r.a+r.b:r.a;
      assert.ok(total>=range.min&&total<=range.max);
      assert.equal(r.answer,op==='add'?r.a+r.b:r.a-r.b);
      assert.ok(r.options.every(v=>v>=0&&v<=100));
    }
  }
  const action=getPostSessionContinuation({area:'sumas',mechanic:'sumStars',difficulty:5,fixedMechanic:true},p,{autonomousAccuracy:90,stars:3});
  assert.equal(action.mechanic,'sumStars');
});
test('La composición libre guiada permite múltiples resultados compatibles, no mandatos ni frases con sílabas desconocidas',()=>{
  const p=createDefaultProfile();
  for(const family of ['M','P','S','L','T','N','D']){
    for(const {syllable} of SYLLABLE_FAMILIES[family])p.itemMastery[syllable]={...createInitialItemMastery(syllable,'syllable','mono','read_syllables'),attempts:2,firstTryCorrect:2,recentMastery:100,mastery:100};
  }
  const pool=creativeSentencePool(getGuidedSentences(p.itemMastery));
  assert.ok(pool.length>20);
  assert.ok(pool.every(s=>!s.id.startsWith('phrase_exp_dame')&&s.requiredFamilies.every(f=>['M','P','S','L','T','N','D'].includes(f))));
  assert.ok(new Set(pool.map(p=>p.words[0])).size>1);
  assert.ok(new Set(pool.map(p=>p.words[1])).size>1);
});


test('El nivel avanzado permite las palabras decodificables activas (420) y el repaso de prerrequisitos se enfoca en la sílaba que falta',()=>{
  const p=createDefaultProfile();
  p.completedLevels=getLevelsForArea('mono').map(l=>l.id);
  const advanced=getLevelsForArea('silabas').find(l=>l.title==='Palabras de 4 sílabas y trabadas')!;
  assert.ok(advanced);
  assert.equal(getWordsForFamilies(advanced.params.allowedFamilies??[]).length,ACTIVE_DECODABLE_WORDS.length);
  for(const entries of Object.values(SYLLABLE_FAMILIES))for(const {syllable} of entries){
    if(syllable==='vu')continue;
    p.itemMastery[syllable]={...createInitialItemMastery(syllable,'syllable','mono','read_syllables'),attempts:2,firstTryCorrect:2,correct:2,recentMastery:100,mastery:100};
  }
  const detour=getReadingPrerequisite(advanced,p);
  assert.deepEqual(detour?.params.targetItemIds,['vu']);
  const round=generateAdaptiveSyllableRound(3,undefined,()=>0.2,{levelParams:detour!.params,itemMastery:p.itemMastery});
  assert.equal(round.target.syllable,'vu');
});
