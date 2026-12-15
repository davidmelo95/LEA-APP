import test from 'node:test';
import assert from 'node:assert/strict';
import {STUDY_TOPICS,STUDY_GROUPS,getStudyTopic,nextStudyStep,recordTopicSession,getTopicStatus} from './topicStudy';
import {generateAdaptiveSyllableRound,generateAlphabetRound,generateCountRound,generateMathOpRound,generateWordRound} from './exerciseGenerator';
import {TRACE_GUIDES} from '../data/strokes';
import {WORLDS} from '../data/worlds';
import {createDefaultProfile} from '../storage/storage';

test('Estudio: catálogo sin IDs duplicados, todas las áreas y objetivos disponibles',()=>{
 assert.equal(new Set(STUDY_TOPICS.map(t=>t.id)).size,STUDY_TOPICS.length);
 for(const g of STUDY_GROUPS)assert.ok(STUDY_TOPICS.some(t=>t.group===g.id),g.id);
 for(const t of STUDY_TOPICS){
  assert.ok(t.steps.length>0,t.id);
  assert.equal(new Set(t.steps.map(s=>s.id)).size,t.steps.length,t.id);
  for(const s of t.steps)if(s.level.mechanic==='trace')for(const id of s.level.params.targetItemIds)assert.ok(TRACE_GUIDES.some(g=>g.id===id&&g.category===s.level.params.writingCategory),t.id+' '+id);
 }
});
test('Estudio: cada sesión cambia de actividad conservando familia, sin completar niveles ficticios',()=>{
 const p=createDefaultProfile();const t=getStudyTopic('family:M')!;
 assert.ok(t.steps.some(s=>s.level.mechanic==='trace'));
 assert.ok(t.steps.some(s=>s.level.mechanic==='buildWord'));
 for(const s of t.steps){
  const n=nextStudyStep(t,p);assert.equal(n.id,s.id);
  p.topicStudy={...p.topicStudy,[t.id]:recordTopicSession(p.topicStudy?.[t.id],n.id,100,Date.now())};
 }
 assert.equal(p.completedLevels.length,0);assert.equal(getTopicStatus(t,p).ready,false,'aciertos de sesión no bastan sin evidencia de los contenidos');
 assert.equal(p.topicStudy![t.id].sessions,t.steps.length);
 const copy=JSON.parse(JSON.stringify(p));assert.equal(nextStudyStep(t,copy).id,nextStudyStep(t,p).id);
});
test('Estudio: generadores no salen del alcance individual ni grupal',()=>{
 const cases=STUDY_TOPICS.flatMap(t=>t.steps.map(s=>({t,s}))).filter(({s})=>s.level.params.strictStudyTargets&&s.level.mechanic!=='trace'&&s.level.mechanic!=='phonological');
 for(const {t,s} of cases){
  const l=s.level,ctx={levelParams:l.params},ids=l.params.targetItemIds;
  for(const value of [.05,.49,.89]){
   const rng=()=>value;
   let id:string|undefined;
   if(l.mechanic.startsWith('mono'))id=generateAdaptiveSyllableRound(l.difficulty,undefined,rng,ctx).target.syllable;
   else if(l.mechanic.startsWith('abc'))id=generateAlphabetRound(l.difficulty,3,rng,ctx).target.key;
   else if(l.mechanic==='buildWord')id=generateWordRound(l.difficulty,rng,ctx).word.id;
   else if(l.mechanic==='count'||l.mechanic==='findNum'||l.mechanic==='bubblesNum')id=generateCountRound(l.difficulty,WORLDS.hadas.objects,rng,{...ctx,numberItemKind:l.mechanic==='count'?'count':'num'}).itemId;
   else if(l.mechanic.startsWith('sum')||l.mechanic.startsWith('sub'))id=generateMathOpRound(l.mechanic.startsWith('sum')?'add':'sub',l.difficulty,WORLDS.hadas.objects,rng,ctx).itemId;
   if(id!==undefined)assert.ok(ids.includes(id),t.id+' '+s.id+' '+id);
  }
 }
});
