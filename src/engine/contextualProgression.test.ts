import test from 'node:test';
import assert from 'node:assert/strict';
import { createDefaultProfile } from '../storage/storage';
import { getLevelsForArea, ALL_AREAS } from '../data/levels';
import { getPostSessionContinuation, planSessionRoundMechanics } from './sessionPlanner';
import { createInitialItemMastery, recordAttemptOnItem } from './adaptive';
import { getGuidedSentences, WORDS, DECODABLE_PHRASES } from '../data/curriculum';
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
