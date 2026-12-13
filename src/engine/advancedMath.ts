import type { AreaId, Profile } from '../types/lea';
export const ADVANCED_MATH_RANGES = [{min:21,max:30},{min:31,max:50},{min:51,max:100}] as const;
export type MathRange = typeof ADVANCED_MATH_RANGES[number];
/** Optional practice after the existing 15-stage path, using real mastery and number prerequisites. */
export function advancedMathStatus(profile:Profile,area:AreaId,index:number): {available:boolean;reason:string} {
  const range=ADVANCED_MATH_RANGES[index];
  if(!range||!['sumas','restas'].includes(area))return {available:false,reason:'No disponible'};
  if(profile.parentUnlockAllLevels)return {available:true,reason:'Práctica libre del adulto'};
  const done=new Set(profile.completedLevels??[]);
  if(!done.has(area+'_lv_15'))return {available:false,reason:'Completa primero los niveles hasta 20'};
  if(!done.has('numeros_lv_'+(index===2?15:14)))return {available:false,reason:'Practica primero los números hasta '+(index===2?'100':'50')};
  if(index>0){
    const prev=ADVANCED_MATH_RANGES[index-1];
    const successful=(profile.sessions??[]).filter(s=>s.area===area&&s.mathChallenge?.min===prev.min&&s.mathChallenge?.max===prev.max&&s.autonomousAccuracy>=85);
    const historical=profile.advancedMathSuccesses?.[area+'_'+prev.max]??0;
    if(Math.max(historical,successful.length)<2)return {available:false,reason:'Completa dos sesiones del reto anterior con dominio autónomo'};
  }
  return {available:true,reason:'Listo para jugar'};
}
