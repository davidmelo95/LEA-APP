import test from 'node:test';
import assert from 'node:assert/strict';
import {createDefaultProfile,normalizeProfile} from '../storage/storage';
import {AID_AREAS,DEFAULT_AIDS,getLearningAids,normalizeLearningAids,extraAudio,visualHint,continuousVisual,canRequestAid} from './learningAids';
test('Ayudas: configuración permanente independiente para las 11 materias',()=>{
 const p=createDefaultProfile({id:'a'});
 assert.equal(Object.keys(p.learningAids??{}).length,11);
 const configured={...p,learningAids:{...p.learningAids,numeros:{audio:'independent' as const,visual:'minimal' as const},mono:{audio:'guided' as const,visual:'guided' as const}}};
 const restored=normalizeProfile(JSON.parse(JSON.stringify(configured)));
 assert.deepEqual(getLearningAids(restored,'numeros'),{audio:'independent',visual:'minimal'});
 assert.deepEqual(getLearningAids(restored,'mono'),{audio:'guided',visual:'guided'});
 assert.deepEqual(getLearningAids(restored,'sumas'),DEFAULT_AIDS);
 assert.equal(restored.sessionLength,p.sessionLength);
 assert.deepEqual(restored.completedLevels,p.completedLevels);
 assert.deepEqual(getLearningAids(createDefaultProfile({id:'b'}),'mono'),DEFAULT_AIDS);
});
test('Perfil antiguo o configuración inválida se normaliza sin perder avances',()=>{
 const p=createDefaultProfile();delete p.learningAids;
 p.completedLevels=['numeros_lv_1'];p.totalStarsEarned=12;
 const normalized=normalizeProfile(p);
 assert.deepEqual(normalized.completedLevels,p.completedLevels);
 assert.equal(normalized.totalStarsEarned,12);
 for(const a of AID_AREAS)assert.deepEqual(getLearningAids(normalized,a),DEFAULT_AIDS);
 assert.deepEqual(normalizeLearningAids({numeros:{audio:'bad',visual:'bad'}} as never).numeros,DEFAULT_AIDS);
});
test('Contar sin ayuda extra nunca activa voz acumulativa; cada canal se controla por separado',()=>{
 const independent={audio:'independent' as const,visual:'minimal' as const};
 assert.equal(canRequestAid(independent),false);
 for(let i=0;i<6;i++){
  assert.equal(extraAudio(independent,i),false);
  assert.equal(continuousVisual(independent,i,true),false);
 }
 const guide={audio:'guided' as const,visual:'minimal' as const};
 assert.equal(extraAudio(guide),true);
 assert.equal(visualHint(guide,4,true),false);
 const adaptive={audio:'adaptive' as const,visual:'adaptive' as const};
 assert.equal(extraAudio(adaptive,1),false);assert.equal(extraAudio(adaptive,2),true);
 assert.equal(visualHint(adaptive,1),false);assert.equal(visualHint(adaptive,2),true);
 const request={audio:'independent' as const,visual:'onDemand' as const};
 assert.equal(visualHint(request,10),false);
 assert.equal(visualHint(request,0,true),true);
 assert.equal(extraAudio(request,10),false);
 const visual={audio:'independent' as const,visual:'guided' as const};
 assert.equal(continuousVisual(visual),true);assert.equal(extraAudio(visual),false);
});
