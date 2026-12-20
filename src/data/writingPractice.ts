import {ACTIVE_DECODABLE_WORDS,ACTIVE_DECODABLE_PHRASES,GUIDED_SENTENCE_SYLLABLES} from './curriculum';
import {stripAcuteAccentOnly,validateWrittenAnswer,type WritingValidationMode} from '../engine/linguisticsEsMx';
import type {ConcreteDifficulty,ItemMastery} from '../types/lea';

export type WritingMode='word'|'blank'|'sentence';
export interface WritingExercise {id:string;mode:WritingMode;difficulty:ConcreteDifficulty;words:string[];missing:number[];spoken:string;families:string[];art?:string}
export const normalizeWritten=(s:string)=>s.normalize('NFC').toLocaleUpperCase('es').replace(/[.,!?¿¡;:]/g,'').trim();
export const normalizeWritingAnswer=(s:string)=>stripAcuteAccentOnly(normalizeWritten(s));
const split=(s:string)=>s.split(/\s+/).map(normalizeWritten).filter(Boolean);
const clean=(s:string)=>/^[A-ZÁÉÍÓÚÜÑ]+$/.test(s);
const wordExercises:WritingExercise[]=ACTIVE_DECODABLE_WORDS.filter(w=>w.word.length>=2&&w.word.length<=7&&clean(normalizeWritten(w.word))).map(w=>({id:'write_word_'+w.id,mode:'word',difficulty:w.tier,words:[normalizeWritten(w.word)],missing:[0],spoken:w.word,families:w.requiredFamilies,art:w.artKey}));
const phrases=ACTIVE_DECODABLE_PHRASES.filter(p=>{const words=split(p.phrase);return words.length>=2&&words.length<=8&&words.every(w=>w.length<=9&&clean(w));});
const phraseExercises:WritingExercise[]=phrases.flatMap(p=>{
 const words=split(p.phrase),long=words.map((w,i)=>({w,i})).filter(x=>x.w.length>=2).sort((a,b)=>b.w.length-a.w.length);
 const missing=long.slice(0,p.tier<=2?1:2).map(x=>x.i).sort((a,b)=>a-b);
 if(!missing.length)return [];
 const d=Math.max(2,p.tier) as ConcreteDifficulty;
 return [{id:'write_blank_'+p.id,mode:'blank',difficulty:d,words,missing,spoken:p.phrase,families:p.requiredFamilies},{id:'write_sentence_'+p.id,mode:'sentence',difficulty:Math.max(3,p.tier) as ConcreteDifficulty,words,missing:words.map((_,i)=>i),spoken:p.phrase,families:p.requiredFamilies}] as WritingExercise[];
});
const example:WritingExercise={id:'write_blank_mi_mama_me_ama',mode:'blank',difficulty:2,words:['MI','MAMÁ','ME','AMA'],missing:[1,3],spoken:'Mi mamá me ama.',families:['M']};
const short:WritingExercise[]=['MI MAMÁ','MI PAPÁ','EL SOL','LA LUNA','MI OSO','MI MAMÁ ME AMA','PAPÁ ME MIMA','MAMÁ ME AMA','LA LUNA SALE'].map((s,i)=>({id:'write_short_'+i,mode:'sentence',difficulty:(i<5?2:3) as ConcreteDifficulty,words:s.split(' '),missing:s.split(' ').map((_,j)=>j),spoken:s.toLocaleLowerCase('es'),families:i===0||i===5||i===7?['M']:i===1||i===6?['M','P']:i===2?['L','S']:i===3||i===8?['L','N','S']:['M','S']}));
export const WRITING_EXERCISES:WritingExercise[]=[...new Map([...wordExercises,example,...short,...phraseExercises].map(x=>[x.id,x])).values()];
export function writingPool(mode:WritingMode,difficulty:ConcreteDifficulty,mastery:Record<string,ItemMastery>={},ids?:string[],families?:string[]){
 const all=WRITING_EXERCISES.filter(x=>x.mode===mode&&(!ids?.length||ids.includes(x.id))&&(!families?.length||x.families.every(f=>families.includes(f))));
 const atLevel=all.filter(x=>x.difficulty<=difficulty);
 const min=Math.min(...all.map(x=>x.difficulty));
 const pool=atLevel.length?atLevel:all.filter(x=>x.difficulty===min);
 const familiar=pool.filter(x=>{const id=x.id.replace(/^write_(blank|sentence)_/,'');const syllables=GUIDED_SENTENCE_SYLLABLES[id];return syllables?.every(s=>(mastery[s]?.recentMastery??0)>=70);});
 return [...pool].sort((a,b)=>(mastery[a.id]?.mastery??45)-(mastery[b.id]?.mastery??45)||Number(familiar.includes(b))-Number(familiar.includes(a))||Math.abs(a.difficulty-difficulty)-Math.abs(b.difficulty-difficulty)||(mastery[a.id]?.lastPracticedAt??0)-(mastery[b.id]?.lastPracticedAt??0));
}
export function writingAnswersMatch(ex:WritingExercise,answers:Record<number,string>,mode:WritingValidationMode='initial_tolerant'){return ex.missing.every(i=>validateWrittenAnswer(answers[i]??'',ex.words[i],mode).accepted);}

/** The next form of writing opens after several distinct autonomous successes. */
export function nextWritingMode(mode:WritingMode,mastery:Record<string,ItemMastery>={}):WritingMode{
 if(mode==='sentence')return mode;
 const mastered=WRITING_EXERCISES.filter(e=>e.mode===mode&&(mastery[e.id]?.firstTryCorrect??0)>=2&&(mastery[e.id]?.recentMastery??0)>=70).length;
 return mastered>=4?(mode==='word'?'blank':'sentence'):mode;
}
