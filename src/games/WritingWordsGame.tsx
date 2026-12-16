import React,{useEffect,useRef,useState} from 'react';
import {Check,Delete,Eye,Hand,Keyboard,Volume2} from 'lucide-react';
import {EduIllustration} from '../art/EduIllustration';
import {audioEngine} from '../audio/audioEngine';
import {canRequestVisual,DEFAULT_AIDS} from '../engine/learningAids';
import {recognizeHandwrittenLetter} from '../engine/handwriting';
import {writingPool,writingAnswersMatch,type WritingExercise,type WritingMode} from '../data/writingPractice';
import type {TracePoint} from '../data/strokes';
import type {LevelParams} from '../data/levels';
import type {LearningAids,ItemMastery,ConcreteDifficulty,CompanionMood} from '../types/lea';
import type {RoundOutcome} from './NumbersAndMathGames';
type Ink=TracePoint[][];
interface Props {mode:WritingMode;roundNumber:number;difficulty:ConcreteDifficulty;learningAids?:LearningAids;hintSignal?:number;itemMastery?:Record<string,ItemMastery>;levelParams?:LevelParams;onPromptChange:(text:string)=>void;onCompanionMood:(mood:CompanionMood)=>void;onRoundComplete:(outcome:RoundOutcome)=>void;onAttemptLog:(ok:boolean,id:string,firstTry:boolean,confused?:string,assisted?:boolean)=>void}
function InkCell({value,onChange,label,disabled}:{value:Ink;onChange:(ink:Ink)=>void;label:string;disabled:boolean}){
 const pointer=useRef<number|null>(null),ink=useRef<Ink>([]);
 const pos=(e:React.PointerEvent<SVGSVGElement>)=>{const b=e.currentTarget.getBoundingClientRect();return {x:Math.max(0,Math.min(100,(e.clientX-b.left)/b.width*100)),y:Math.max(0,Math.min(100,(e.clientY-b.top)/b.height*100))}};
 const end=(e:React.PointerEvent<SVGSVGElement>)=>{if(pointer.current===e.pointerId)pointer.current=null};
 return <svg role="img" aria-label={label} viewBox="0 0 100 100" preserveAspectRatio="none" className="lea-writing-ink shrink-0 touch-none rounded-md border border-indigo-200 bg-white" onPointerDown={e=>{if(disabled||pointer.current!==null||e.button!==0)return;e.preventDefault();pointer.current=e.pointerId;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{};ink.current=[...value,[pos(e)]];onChange(ink.current)}} onPointerMove={e=>{if(pointer.current!==e.pointerId)return;const s=ink.current;ink.current=[...s.slice(0,-1),[...s[s.length-1],pos(e)]];onChange(ink.current)}} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}>
  <path d="M5 80H95" stroke="#dbe5ef" strokeWidth="2" strokeDasharray="6 5"/>
  {value.map((s,i)=><polyline key={i} points={s.map(p=>p.x+','+p.y).join(' ')} fill="none" stroke="#4267a7" strokeWidth="5" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round"/>)}
 </svg>
}
export function WritingWordsGame({mode,roundNumber,difficulty,learningAids=DEFAULT_AIDS,hintSignal=0,itemMastery,levelParams,onPromptChange,onCompanionMood,onRoundComplete,onAttemptLog}:Props){
 const rounds=useRef(new Map<number,WritingExercise>());let ex=rounds.current.get(roundNumber);
 if(!ex){const pool=writingPool(mode,difficulty,itemMastery,levelParams?.targetItemIds,levelParams?.allowedFamilies);const unused=pool.filter(x=>![...rounds.current.values()].some(y=>y.id===x.id));ex=(unused.length?unused:pool)[0];if(ex)rounds.current.set(roundNumber,ex);}
 const [method,setMethod]=useState<'finger'|'keyboard'>('finger'),[ink,setInk]=useState<Record<string,Ink>>({}),[answers,setAnswers]=useState<Record<number,string>>({}),[hint,setHint]=useState(false),[done,setDone]=useState(false),[feedback,setFeedback]=useState('');
 const assisted=useRef(false),failed=useRef(false),finished=useRef(false),start=useRef(Date.now()),timer=useRef<number|null>(null),epoch=useRef(0);
 const prompt=mode==='word'?'Escucha y escribe la palabra.':mode==='blank'?'Completa los espacios de la oración.':'Escucha y escribe toda la oración.';
 const listen=()=>{if(ex){const items=[{text:ex.spoken,contentType:ex.mode==='word'?'word' as const:'phrase' as const}];audioEngine.setLastPrompt(items);void audioEngine.playSequence(items)}};
 useEffect(()=>{epoch.current++;setInk({});setAnswers({});setHint(false);setDone(false);setFeedback('');assisted.current=false;failed.current=false;finished.current=false;start.current=Date.now();onPromptChange(prompt);onCompanionMood('idle');listen();return()=>{epoch.current++;if(timer.current!==null)window.clearTimeout(timer.current)}},[roundNumber,ex?.id]);
 const reveal=()=>{if(!canRequestVisual(learningAids)||finished.current)return;assisted.current=true;setHint(true)};
 useEffect(()=>{if(hintSignal>0)reveal()},[hintSignal]);
 if(!ex)return <div className="lea-card p-4">No hay ejercicios de este tema.</div>;
 const exercise=ex;
 const check=()=>{
  if(finished.current)return;
  const result:Record<number,string>={...answers};
  if(method==='finger'){
   for(const i of exercise.missing){const letters=Array.from(exercise.words[i]).map((_,j)=>recognizeHandwrittenLetter(ink[i+':'+j]??[]));if(letters.some(x=>x===null)){setFeedback('No pude leer una letra. Puedes borrarla, intentarlo de nuevo o usar el teclado.');onCompanionMood('encourage');return;}result[i]=letters.join('');}
  }
  if(exercise.missing.some(i=>!result[i]?.trim())){setFeedback('Completa todos los espacios.');return;}
  if(!writingAnswersMatch(exercise,result)){failed.current=true;setFeedback('Casi. Escucha otra vez y revisa lo que escribiste.');onCompanionMood('encourage');onAttemptLog(false,exercise.id,false,undefined,assisted.current);return;}
  finished.current=true;setDone(true);setFeedback('¡Muy bien escrito!');onCompanionMood('celebrate');audioEngine.playSfx('pop');
  const firstTry=!failed.current&&!assisted.current;onAttemptLog(true,exercise.id,firstTry,undefined,assisted.current);
  const roundEpoch=epoch.current,responseMs=Date.now()-start.current,wasAssisted=assisted.current;
  const advance=()=>{if(roundEpoch!==epoch.current)return;timer.current=window.setTimeout(()=>{if(roundEpoch===epoch.current)onRoundComplete({itemId:exercise.id,firstTry,assisted:wasAssisted,responseMs})},250)};
  void audioEngine.playFeedbackSequence([{text:'¡Muy bien!'}]).then(advance,advance);
 };
 const erase=(i:number)=>{setAnswers(a=>({...a,[i]:''}));setInk(a=>Object.fromEntries(Object.entries(a).filter(([k])=>!k.startsWith(i+':'))));setFeedback('')};
 return <div data-game-stage="writing-text" data-writing-exercise={exercise.id} className="lea-open-stage flex min-h-0 min-w-0 flex-1 flex-col items-center overflow-y-auto p-2">
  <section className="lea-writing-card lea-card w-full max-w-3xl bg-[#fffdf7]">
   <div className="lea-writing-heading flex flex-wrap items-center justify-between gap-2"><strong className="text-base text-slate-800">{prompt}</strong><button type="button" onClick={listen} className="rounded-xl bg-sky-100 p-2 font-bold text-sky-900" aria-label="Escuchar oración o palabra"><Volume2 size={21}/></button></div>
   <div className="lea-writing-method flex flex-wrap gap-2 text-sm"><button type="button" aria-pressed={method==='finger'} className={'rounded-xl px-3 py-2 font-bold '+(method==='finger'?'bg-indigo-200':'bg-slate-100')} onClick={()=>{setMethod('finger');setFeedback('')}}><Hand className="mr-1 inline" size={16}/>Con el dedo</button><button type="button" aria-pressed={method==='keyboard'} className={'rounded-xl px-3 py-2 font-bold '+(method==='keyboard'?'bg-indigo-200':'bg-slate-100')} onClick={()=>{setMethod('keyboard');setFeedback('')}}><Keyboard className="mr-1 inline" size={16}/>Teclado</button></div>
   {exercise.art&&difficulty<=2&&<div className="lea-writing-art flex justify-center"><EduIllustration artKey={exercise.art} size={66}/></div>}
   {method==='finger'&&<p className="lea-writing-tip text-xs text-slate-600">Escribe en mayúsculas, una letra en cada cuadrito. Puedes ver toda la palabra y la oración.</p>}
   <div className="lea-writing-paper flex flex-wrap items-center justify-center rounded-2xl border border-indigo-100 bg-white/80" data-writing-sentence>
    {exercise.words.map((word,i)=>exercise.missing.includes(i)?<div key={i} data-writing-blank={i} className="max-w-full rounded-xl border-b-2 border-indigo-400 bg-indigo-50/60 p-1">
     {hint&&<div className="text-center text-xs font-bold text-indigo-700">{word}</div>}
     <div className="lea-writing-word flex max-w-full flex-wrap items-center gap-1">
      {method==='finger'?Array.from(word).map((_,j)=><InkCell key={j} label={'Espacio '+(i+1)+', letra '+(j+1)} value={ink[i+':'+j]??[]} onChange={v=>setInk(old=>({...old,[i+':'+j]:v}))} disabled={done}/>):<input aria-label={'Escribe palabra '+(i+1)} autoComplete="off" autoCapitalize="characters" spellCheck={false} value={answers[i]??''} disabled={done} maxLength={Math.max(12,word.length+3)} onChange={e=>{setAnswers(a=>({...a,[i]:e.target.value}));setFeedback('')}} className="min-h-12 max-w-full rounded-lg border border-indigo-200 bg-white px-2 text-center text-lg font-bold text-slate-800 uppercase" style={{width:Math.max(80,word.length*22)+'px'}}/>}
      <button type="button" onClick={()=>erase(i)} disabled={done} aria-label={'Borrar palabra '+(i+1)} className="rounded-lg bg-white p-2 text-slate-600"><Delete size={17}/></button>
     </div>
    </div>:<span key={i} className="text-xl font-black text-slate-800">{word}</span>)}
   </div>
   <div role="status" className="min-h-6 text-center text-sm font-bold text-indigo-800">{feedback}</div>
   <div className="lea-writing-actions flex flex-wrap justify-center gap-2"><button type="button" disabled={!canRequestVisual(learningAids)||done} onClick={reveal} className="rounded-xl bg-sky-100 px-3 py-3 font-bold text-sky-900"><Eye className="inline mr-1" size={18}/>Ver ayuda</button><button type="button" disabled={done} onClick={check} className="rounded-xl bg-emerald-600 px-4 py-3 font-black text-white"><Check className="inline mr-1" size={18}/>Revisar</button><button type="button" disabled={done} onClick={()=>{if(finished.current)return;finished.current=true;assisted.current=true;onAttemptLog(false,exercise.id,false,undefined,true);onRoundComplete({itemId:exercise.id,firstTry:false,assisted:true,responseMs:Date.now()-start.current})}} className="rounded-xl bg-slate-100 px-3 py-3 text-sm font-bold">Practicar después</button></div>
  </section>
 </div>
}
