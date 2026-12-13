import test from 'node:test';
import assert from 'node:assert/strict';
import { ADVENTURE_LEVELS, ALL_AREAS, getLevelsForArea, isCompletionBasedArea } from '../data/levels';
import { TRACE_GUIDES } from '../data/strokes';
import { INTERACTIVE_STORIES } from '../data/stories';
import { generateAdaptiveSyllableRound, generateAlphabetRound, generateCountRound, generateMathOpRound, generatePhonologicalRound, generateWordRound, generatePhraseRound, generateMemoryDeck, generatePuzzlePieces, generateLogicRound } from './exerciseGenerator';
import { buildPhraseSpokenSequence } from '../games/LiteracyGames';
import { createInitialItemMastery, masteryEvidenceId } from './adaptive';
import { getPostSessionContinuation } from './sessionPlanner';
import { createDefaultProfile } from '../storage/storage';
import type { WorldObjectKind } from '../types/lea';

const objects:WorldObjectKind[]=['perla'];
const rng=()=>.5;

test('Auditoría estructural: los 165 niveles conservan sus objetivos, IDs y ruta previa',()=>{
 assert.equal(ADVENTURE_LEVELS.length,165);
 assert.equal(new Set(ADVENTURE_LEVELS.map(l=>l.id)).size,165);
 for(const area of ALL_AREAS){
  const levels=getLevelsForArea(area.id);
  assert.equal(levels.length,15,area.id);
  levels.forEach((l,i)=>{
   assert.equal(l.stageNumber,i+1);
   assert.ok(l.params.targetItemIds.length>0,l.id);
   assert.equal(new Set(l.params.targetItemIds).size,l.params.targetItemIds.length,l.id);
   assert.deepEqual(l.prerequisites,i?[levels[i-1].id]:[],l.id);
   if(l.mechanic==='trace')for(const id of l.params.targetItemIds)assert.ok(TRACE_GUIDES.some(t=>t.id===id),l.id+' '+id);
   if(l.mechanic==='story')assert.ok(INTERACTIVE_STORIES.some(t=>t.id===l.params.storyId),l.id);
  });
 }
});

test('Auditoría de objetivos alcanzables: cada objetivo de los 90 niveles de lectura y cálculo tiene una ronda real',()=>{
 const levels=ADVENTURE_LEVELS.filter(l=>['mono','abc','silabas','numeros','sumas','restas'].includes(l.area));
 assert.equal(levels.length,90);
 for(const l of levels)for(const target of l.params.targetItemIds){
  const ctx={levelParams:{...l.params,targetItemIds:[target]},itemMastery:{}};
  let actual:string;
  if(l.area==='numeros'){
   const r=generateCountRound(l.difficulty,objects,rng,{...ctx,numberItemKind:l.mechanic==='count'?'count':'num'});
   actual=r.itemId;assert.ok(r.options.includes(r.target),l.id);
  }else if(l.area==='sumas'||l.area==='restas'){
   const op=l.area==='sumas'?'add':'sub';
   const r=generateMathOpRound(op,l.difficulty,objects,rng,ctx);
   actual=r.itemId;assert.ok(r.options.includes(r.answer),l.id);
   assert.equal(r.answer,op==='add'?r.a+r.b:r.a-r.b);
  }else if(l.area==='mono'){
   const r=generateAdaptiveSyllableRound(l.difficulty,{type:'random'},rng,ctx);actual=r.target.syllable;
   assert.ok(r.options.some(o=>o.syllable===actual),l.id);
  }else if(l.mechanic==='phonological'){
   const r=generatePhonologicalRound(l.difficulty,rng,ctx);actual=r.id;assert.ok(r.options.some(o=>o.id===r.correctId),l.id);
  }else if(l.area==='abc'){
   const r=generateAlphabetRound(l.difficulty,4,rng,ctx);actual=r.target.key;
   assert.ok(r.options.some(o=>o.key===actual),l.id);
   if(l.params.allowedLetters)assert.ok(r.options.every(o=>l.params.allowedLetters!.includes(o.key)),l.id);
  }else if(l.mechanic==='phraseRead'){
   const r=generatePhraseRound(l.difficulty,rng,ctx);actual=r.entry.id;
   assert.equal(r.options.filter(o=>o.correct).length,1,l.id);
   const spoken=buildPhraseSpokenSequence(r.entry,'read_comprehend');
   assert.deepEqual(spoken.map(s=>s.text),[r.entry.questionPrompt]);
  }else{actual=generateWordRound(l.difficulty,rng,ctx).word.id;}
  assert.equal(actual,target,l.id+' '+target);
 }
});

test('El trazado de una cifra no acredita su reconocimiento ni amplía el rango numérico',()=>{
 const mastery=Object.fromEntries(Array.from({length:10},(_,i)=>{
  const id='num_'+(i+1);
  return [id,{...createInitialItemMastery(id,'writing','escritura','write_trace'),attempts:2,firstTryCorrect:2,recentMastery:100,mastery:100}];
 }));
 for(const seed of [.1,.5,.9]){
  const r=generateCountRound(5,objects,()=>seed,{numberItemKind:'num',itemMastery:mastery,levelParams:{numberRange:[1,100],targetItemIds:[]}});
  assert.ok(r.target<=5);
 }
});

test('Los tableros de los 30 niveles de memoria y rompecabezas tienen el tamaño anunciado',()=>{
 for(const l of ADVENTURE_LEVELS){
  if(l.area==='memorama'){
   const cards=generateMemoryDeck(l.params.memoryVariant!,l.params.memoryPairs!,objects,rng,l.difficulty);
   assert.equal(cards.length,l.params.memoryPairs!*2,l.id);
   const pairs=new Map<string,number>();
   for(const card of cards)pairs.set(card.pairId,(pairs.get(card.pairId)??0)+1);
   assert.ok([...pairs.values()].every(n=>n===2),l.id);
   assert.equal(new Set(cards.map(c=>c.uid)).size,cards.length,l.id);
  }
  if(l.area==='rompecabezas'){
   const puzzle=generatePuzzlePieces(l.params.puzzlePieces!,rng);
   assert.equal(puzzle.total,l.params.puzzlePieces,l.id);
   assert.equal(new Set(puzzle.shuffledIndices).size,puzzle.total,l.id);
  }
  if(l.area==='logica'){
   const round=generateLogicRound(l.difficulty,objects,l.params.logicKind,rng);
   assert.equal(round.kind,l.params.logicKind,l.id);
   assert.ok(round.promptText.length>0,l.id);
  }
 }
});
test('Cada ruta narrativa termina y ofrece al menos una pregunta con respuesta inequívoca',()=>{
 for(const story of INTERACTIVE_STORIES){
  const visit=(i:number,seen:Set<number>,questions:number):void=>{
   assert.ok(i>=0&&i<story.pages.length&&!seen.has(i),story.id+' '+i);
   const p=story.pages[i];const nextSeen=new Set([...seen,i]);
   if(p.question){
    assert.equal(p.question.options.filter(o=>o.correct).length,1,story.id);
    assert.equal(new Set(p.question.options.map(o=>o.id)).size,p.question.options.length,story.id);
    questions++;
   }
   if(p.choice){for(const o of p.choice.options)visit(o.nextPageIndex,nextSeen,questions);}
   else if(i+1<story.pages.length)visit(i+1,nextSeen,questions);
   else assert.ok(questions>0,story.id);
  };
  visit(0,new Set(),0);
 }
});
test('Terminar un tablero habilita su continuación sin exigir aciertos de azar y sin acreditar matemáticas',()=>{
 for(const area of ['memorama','rompecabezas'] as const){
  assert.ok(isCompletionBasedArea(area));
  const p=createDefaultProfile(),[first,second]=getLevelsForArea(area);
  p.completedLevels=[first.id];
  const a=getPostSessionContinuation({area,mechanic:first.mechanic,levelId:first.id,difficulty:1},p,{autonomousAccuracy:0,stars:1});
  assert.equal(a.levelId,second.id);
 }
 assert.equal(isCompletionBasedArea('numeros'),false);
 assert.equal(masteryEvidenceId('memorama','num_2'),'memory_num_2');
 assert.equal(masteryEvidenceId('numeros','num_2'),'num_2');
 assert.equal(masteryEvidenceId('escritura','num_2'),'trace_num_2');
 assert.equal(masteryEvidenceId('cuentos','phrase_mi_mama'),'story_phrase_mi_mama');
});
