import type { AreaId,AudioAidMode,VisualAidMode,LearningAids,Profile } from '../types/lea';
export const AID_AREAS:AreaId[]=['numeros','sumas','restas','mono','silabas','abc','escritura','memorama','rompecabezas','logica','cuentos'];
export const AUDIO_AID_LABELS:Record<AudioAidMode,string>={independent:'Sin ayuda extra',adaptive:'Si se atasca',guided:'Acompañamiento continuo'};
export const VISUAL_AID_LABELS:Record<VisualAidMode,string>={minimal:'Mínimas',onDemand:'Solo al pedir ayuda',adaptive:'Si se equivoca',guided:'Guía reforzada'};
export const DEFAULT_AIDS:LearningAids={audio:'independent',visual:'adaptive'};
export function getLearningAids(profile:Pick<Profile,'learningAids'>|undefined,area:AreaId):LearningAids{
 const a=profile?.learningAids?.[area];
 return {audio:a&&Object.hasOwn(AUDIO_AID_LABELS,a.audio)?a.audio:DEFAULT_AIDS.audio,visual:a&&Object.hasOwn(VISUAL_AID_LABELS,a.visual)?a.visual:DEFAULT_AIDS.visual};
}
export function normalizeLearningAids(raw:Profile['learningAids']):NonNullable<Profile['learningAids']>{
 return Object.fromEntries(AID_AREAS.map(area=>[area,getLearningAids({learningAids:raw},area)]));
}
export const canRequestVisual=(a:LearningAids)=>a.visual!=='minimal';
export const visualHint=(a:LearningAids,errors:number,requested=false)=>canRequestVisual(a)&&(requested||(a.visual==='adaptive'&&errors>=2)||(a.visual==='guided'&&errors>=1));
export const continuousVisual=(a:LearningAids,errors=0,requested=false)=>a.visual==='guided'||visualHint(a,errors,requested);
export const extraAudio=(a:LearningAids,errors=0)=>a.audio==='guided'||(a.audio==='adaptive'&&errors>=2);
export const canRequestAid=(a:LearningAids)=>canRequestVisual(a)||a.audio!=='independent';
