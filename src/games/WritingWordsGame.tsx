import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {fitWritingPaper} from '../engine/compactWritingLayout';
import {useViewportFit} from '../hooks/useViewportFit';
import {Check,Eraser,Trash2,Eye,Hand,Keyboard,Volume2} from 'lucide-react';
import {EduIllustration} from '../art/EduIllustration';
import {audioEngine} from '../audio/audioEngine';
import {canRequestVisual,DEFAULT_AIDS} from '../engine/learningAids';
import {recognizeHandwrittenLetter} from '../engine/handwriting';
import {writingPool,writingAnswersMatch,normalizeWritingAnswer,type WritingExercise,type WritingMode} from '../data/writingPractice';
import type {TracePoint} from '../data/strokes';
import type {LevelParams} from '../data/levels';
import type {LearningAids,ItemMastery,ConcreteDifficulty,CompanionMood} from '../types/lea';
import type {RoundOutcome} from './NumbersAndMathGames';
type Ink=TracePoint[][];
interface Props {mode:WritingMode;roundNumber:number;difficulty:ConcreteDifficulty;learningAids?:LearningAids;hintSignal?:number;itemMastery?:Record<string,ItemMastery>;levelParams?:LevelParams;onPromptChange:(text:string)=>void;onCompanionMood:(mood:CompanionMood)=>void;onRoundComplete:(outcome:RoundOutcome)=>void;onAttemptLog:(ok:boolean,id:string,firstTry:boolean,confused?:string,assisted?:boolean)=>void}
function InkCell({value,onChange,label,disabled,onDrawing}:{value:Ink;onChange:(ink:Ink)=>void;label:string;disabled:boolean;onDrawing:(active:boolean)=>void}){
 const pointer=useRef<number|null>(null),ink=useRef<Ink>([]);
 const pos=(e:{clientX:number;clientY:number},element:SVGSVGElement)=>{const b=element.getBoundingClientRect();return {x:Math.max(0,Math.min(100,(e.clientX-b.left)/b.width*100)),y:Math.max(0,Math.min(100,(e.clientY-b.top)/b.height*100))}};
 const append=(e:React.PointerEvent<SVGSVGElement>)=>{
  if(pointer.current!==e.pointerId)return;
  const native=e.nativeEvent,samples=native.getCoalescedEvents?.()??[];
  const s=ink.current,last=s[s.length-1];if(!last)return;
  const points=(samples.length?samples:[native]).map(p=>pos(p,e.currentTarget));
  const next=[...last];for(const p of points){const q=next[next.length-1];if(!q||Math.hypot(p.x-q.x,p.y-q.y)>.12)next.push(p);}
  ink.current=[...s.slice(0,-1),next];onChange(ink.current);
 };
 const end=(e:React.PointerEvent<SVGSVGElement>,cancel=false)=>{if(pointer.current===e.pointerId){if(!cancel)append(e);pointer.current=null;onDrawing(false)}};
 return <svg role="img" aria-label={label} viewBox="0 0 100 100" preserveAspectRatio="none" className="lea-writing-ink shrink-0 touch-none rounded-md border border-indigo-200 bg-white" onPointerDown={e=>{if(disabled||pointer.current!==null||(e.pointerType==='mouse'&&e.button!==0))return;e.preventDefault();onDrawing(true);pointer.current=e.pointerId;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{};ink.current=[...value,[pos(e,e.currentTarget)]];onChange(ink.current)}} onPointerMove={append} onPointerUp={e=>end(e)} onPointerCancel={e=>end(e,true)} onLostPointerCapture={e=>end(e,true)}>
  <path d="M5 80H95" stroke="#dbe5ef" strokeWidth="2" strokeDasharray="6 5"/>
  {value.map((s,i)=><polyline key={i} points={s.map(p=>p.x+','+p.y).join(' ')} fill="none" stroke="#4267a7" strokeWidth="5" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round"/>)}
 </svg>
}
export function WritingWordsGame({mode,roundNumber,difficulty,learningAids=DEFAULT_AIDS,hintSignal=0,itemMastery,levelParams,onPromptChange,onCompanionMood,onRoundComplete,onAttemptLog}:Props){
 const rounds=useRef(new Map<number,WritingExercise>());let ex=rounds.current.get(roundNumber);
 if(!ex){const pool=writingPool(mode,difficulty,itemMastery,levelParams?.targetItemIds,levelParams?.allowedFamilies);const unused=pool.filter(x=>![...rounds.current.values()].some(y=>y.id===x.id));ex=(unused.length?unused:pool)[0];if(ex)rounds.current.set(roundNumber,ex);}
 const [method,setMethod]=useState<'finger'|'keyboard'>('finger'),[ink,setInk]=useState<Record<string,Ink>>({}),[answers,setAnswers]=useState<Record<number,string>>({}),[hint,setHint]=useState(false),[done,setDone]=useState(false),[feedback,setFeedback]=useState(''),[corrections,setCorrections]=useState<Record<string,string>>({}),[uncertain,setUncertain]=useState<string[]>([]);
 const [drawing,setDrawing]=useState(false),[verified,setVerified]=useState<string[]>([]);
 const viewport=useViewportFit();
 const compact=viewport.isLandscape&&(viewport.height<600||(viewport.height<=640&&viewport.width/viewport.height>=2&&window.matchMedia('(pointer: coarse)').matches));
 const paperRef=useRef<HTMLDivElement>(null);
 const [paperSize,setPaperSize]=useState({width:0,height:0});
 const [writingPage,setWritingPage]=useState(0);
 useLayoutEffect(()=>{if(!compact||!paperRef.current)return;const el=paperRef.current;const measure=()=>{const width=el.clientWidth,height=el.clientHeight;setPaperSize(p=>p.width===width&&p.height===height?p:{width,height})};measure();const ro=new ResizeObserver(measure);ro.observe(el);return()=>ro.disconnect()},[compact,ex?.id]);
 useEffect(()=>{setWritingPage(0)},[roundNumber,ex?.id,method]);
 const layout=compact&&method==='finger'&&ex&&paperSize.width>0&&paperSize.height>0?fitWritingPaper(ex.words,ex.missing,paperSize.width,paperSize.height,hint):{cell:64,pages:[ex?.words.map((_,i)=>i)??[]]};
 const currentPage=Math.min(writingPage,layout.pages.length-1);
 const visibleWords=new Set(layout.pages[currentPage]);
 const assisted=useRef(false),failed=useRef(false),finished=useRef(false),start=useRef(Date.now()),timer=useRef<number|null>(null),epoch=useRef(0);
 const prompt=mode==='word'?'Escucha y escribe la palabra.':mode==='blank'?'Completa los espacios de la oración.':'Escucha y escribe toda la oración.';
 const listen=()=>{if(ex){const items=[{text:ex.spoken,contentType:ex.mode==='word'?'word' as const:'phrase' as const}];audioEngine.setLastPrompt(items);void audioEngine.playSequence(items)}};
 useEffect(()=>{epoch.current++;setInk({});setDrawing(false);setVerified([]);setAnswers({});setCorrections({});setUncertain([]);setHint(false);setDone(false);setFeedback('');assisted.current=false;failed.current=false;finished.current=false;start.current=Date.now();onPromptChange(prompt);onCompanionMood('idle');listen();return()=>{epoch.current++;if(timer.current!==null)window.clearTimeout(timer.current)}},[roundNumber,ex?.id]);
 const reveal=()=>{if(!canRequestVisual(learningAids)||finished.current)return;assisted.current=true;setHint(true)};
 useEffect(()=>{if(hintSignal>0)reveal()},[hintSignal]);
 const exercise=ex;
 const check=(automatic=false)=>{
  if(finished.current||!exercise)return;
  const result:Record<number,string>={...answers};
  if(method==='finger'){
   const unknown:string[]=[];
   for(const i of exercise.missing){const letters=Array.from(exercise.words[i]).map((expected,j)=>{const key=i+':'+j;const typed=corrections[key]?.trim();const letter=corrections[key]!==undefined?(typed||null):recognizeHandwrittenLetter(ink[key]??[],expected);if(!letter)unknown.push(key);return letter;});result[i]=letters.join('');}
   if(unknown.length){const first=Number(unknown[0].split(':')[0]);const targetPage=layout.pages.findIndex(p=>p.includes(first));if(targetPage>=0)setWritingPage(targetPage);setUncertain(unknown);setFeedback('Revisa los cuadritos marcados. Puedes volver a dibujar o escribir solo esa letra.');onCompanionMood('encourage');return;}setUncertain([]);
  }
  if(exercise.missing.some(i=>!result[i]?.trim())){setFeedback('Completa todos los espacios.');return;}
  if(!writingAnswersMatch(exercise,result)){if(method==='finger'){const mismatches=exercise.missing.flatMap(i=>Array.from(exercise.words[i]).flatMap((expected,j)=>normalizeWritingAnswer(Array.from(result[i]??'')[j]??'')===normalizeWritingAnswer(expected)?[]:[i+':'+j]));setUncertain(mismatches);const first=Number(mismatches[0]?.split(':')[0]);const targetPage=layout.pages.findIndex(p=>p.includes(first));if(targetPage>=0)setWritingPage(targetPage);}if(!automatic){failed.current=true;onAttemptLog(false,exercise.id,false,undefined,assisted.current);}setFeedback('Casi. Escucha otra vez y revisa lo que escribiste.');onCompanionMood('encourage');return;}
  finished.current=true;setDone(true);setFeedback('¡Muy bien escrito!');onCompanionMood('celebrate');audioEngine.playSfx('reward');
  const firstTry=!failed.current&&!assisted.current;onAttemptLog(true,exercise.id,firstTry,undefined,assisted.current);
  const roundEpoch=epoch.current,responseMs=Date.now()-start.current,wasAssisted=assisted.current,celebratedAt=Date.now();
  const advance=()=>{if(roundEpoch!==epoch.current)return;timer.current=window.setTimeout(()=>{if(roundEpoch===epoch.current)onRoundComplete({itemId:exercise.id,firstTry,assisted:wasAssisted,responseMs})},Math.max(350,2100-(Date.now()-celebratedAt)))};
  void audioEngine.playFeedbackSequence([{text:'¡Muy bien!'}]).then(advance,advance);
 };
 useEffect(()=>{
  if(!exercise||method!=='finger'||drawing||done||finished.current)return;
  const id=window.setTimeout(()=>{const good:string[]=[],unclear:string[]=[];let allFilled=true;for(const i of exercise.missing)for(const [j,expected] of Array.from(exercise.words[i]).entries()){const key=i+':'+j,typed=corrections[key];if(!typed&&!ink[key]?.some(stroke=>stroke.length>1)){allFilled=false;continue;}const letter=typed!==undefined?typed:recognizeHandwrittenLetter(ink[key]??[],expected);if(letter&&normalizeWritingAnswer(letter)===normalizeWritingAnswer(expected))good.push(key);else unclear.push(key);}setVerified(good);setUncertain(unclear);if(allFilled&&good.length===exercise.missing.reduce((n,i)=>n+Array.from(exercise.words[i]).length,0))check(true);},850);
  return()=>window.clearTimeout(id);
 },[ink,corrections,drawing,method,done,roundNumber,exercise?.id]);
 if(!exercise)return <div className="lea-card p-4">No hay ejercicios de este tema.</div>;
 const erase=(i:number)=>{setAnswers(a=>({...a,[i]:''}));setInk(a=>Object.fromEntries(Object.entries(a).filter(([k])=>!k.startsWith(i+':'))));setCorrections(a=>Object.fromEntries(Object.entries(a).filter(([k])=>!k.startsWith(i+':'))));setUncertain(a=>a.filter(k=>!k.startsWith(i+':')));setFeedback('')};
 return <div data-game-stage="writing-text" data-writing-exercise={exercise.id} className="lea-open-stage flex min-h-0 min-w-0 flex-1 flex-col items-center overflow-y-auto p-2">
  <section className="lea-writing-card lea-card w-full max-w-3xl bg-[#fffdf7]" data-compact-writing={compact} style={compact&&method==='finger'?({'--lea-ink-size':layout.cell+'px'} as React.CSSProperties):undefined}>
   <div className="lea-writing-heading flex flex-wrap items-center justify-between gap-2"><strong className="text-base text-slate-800">{prompt}</strong><button type="button" onClick={listen} className="rounded-xl bg-sky-100 p-2 font-bold text-sky-900" aria-label="Escuchar oración o palabra"><Volume2 size={21}/></button></div>
   <div className="lea-writing-method flex flex-wrap gap-2 text-sm"><button type="button" aria-pressed={method==='finger'} className={'rounded-xl px-3 py-2 font-bold '+(method==='finger'?'bg-indigo-200':'bg-slate-100')} onClick={()=>{setMethod('finger');setFeedback('')}}><Hand className="mr-1 inline" size={16}/>Con el dedo</button><button type="button" aria-pressed={method==='keyboard'} className={'rounded-xl px-3 py-2 font-bold '+(method==='keyboard'?'bg-indigo-200':'bg-slate-100')} onClick={()=>{setMethod('keyboard');setFeedback('')}}><Keyboard className="mr-1 inline" size={16}/>Teclado</button></div>
   {exercise.art&&difficulty<=2&&<div className="lea-writing-art flex justify-center"><EduIllustration artKey={exercise.art} size={66}/></div>}
   <div className="lea-writing-guidance">{method==='finger'&&<p className="lea-writing-tip text-xs text-slate-600">Escribe una letra en cada cuadro. Se revisa automáticamente al terminar. No necesitas poner acentos.</p>}{layout.pages.length>1&&<nav className="lea-writing-pager" aria-label="Páginas de escritura"><button type="button" disabled={currentPage===0||done} onClick={()=>setWritingPage(currentPage-1)} aria-label="Palabras anteriores">‹</button><span>{currentPage+1}/{layout.pages.length}</span><button type="button" disabled={currentPage===layout.pages.length-1||done} onClick={()=>setWritingPage(currentPage+1)} aria-label="Palabras siguientes">›</button></nav>}</div>
   <div ref={paperRef} className="lea-writing-paper flex flex-wrap items-center justify-center rounded-2xl border border-indigo-100 bg-white/80" data-writing-sentence data-writing-success={done} data-writing-pages={layout.pages.length}>
    {exercise.words.map((word,i)=>!visibleWords.has(i)?null:exercise.missing.includes(i)?<div key={i} data-writing-blank={i} className="max-w-full rounded-xl border-b-2 border-indigo-400 bg-indigo-50/60 p-1">
     {hint&&<div className="text-center text-xs font-bold text-indigo-700">{word}</div>}
     <div className="lea-writing-word flex max-w-full flex-wrap items-center gap-1">
      {method==='finger'?Array.from(word).map((_,j)=>{const k=i+':'+j;const needs=uncertain.includes(k);return <div key={j} className="lea-writing-cell" data-uncertain={needs} data-verified={verified.includes(k)&&!needs}>
       {corrections[k]!==undefined?<input aria-label={'Corregir letra '+(j+1)+' de palabra '+(i+1)} maxLength={1} autoCapitalize="off" autoComplete="off" value={corrections[k]} disabled={done} onChange={e=>{setCorrections(a=>({...a,[k]:e.target.value}));setFeedback('')}} className="lea-writing-ink lea-writing-letter-input"/>:<InkCell label={'Espacio '+(i+1)+', letra '+(j+1)} value={ink[k]??[]} onDrawing={setDrawing} onChange={v=>{setInk(old=>({...old,[k]:v}));setUncertain(a=>a.filter(x=>x!==k));setFeedback('')}} disabled={done}/>}
       <div className="lea-writing-cell-tools"><button type="button" aria-label={'Borrar letra '+(j+1)+' de palabra '+(i+1)} disabled={done} onClick={()=>{setInk(a=>({...a,[k]:[]}));setCorrections(a=>{const b={...a};delete b[k];return b});setUncertain(a=>a.filter(x=>x!==k));setFeedback('')}}><Eraser size={16}/></button>{needs&&<button type="button" aria-label={'Usar teclado para letra '+(j+1)} disabled={done} onClick={()=>setCorrections(a=>({...a,[k]:''}))}><Keyboard size={17}/></button>}</div>
      </div>}):<input aria-label={'Escribe palabra '+(i+1)} autoComplete="off" autoCapitalize="off" spellCheck={false} value={answers[i]??''} disabled={done} maxLength={Math.max(12,word.length+3)} onChange={e=>{setAnswers(a=>({...a,[i]:e.target.value}));setFeedback('')}} className="min-h-12 max-w-full rounded-lg border border-indigo-200 bg-white px-2 text-center text-lg font-bold text-slate-800" style={{width:Math.max(80,word.length*22)+'px'}}/>}
      <button type="button" onClick={()=>erase(i)} disabled={done} aria-label={'Borrar palabra '+(i+1)} className="rounded-lg bg-white p-2 text-slate-600"><Trash2 size={17}/></button>
     </div>
    </div>:<span key={i} className="lea-writing-fixed-word font-black text-slate-800">{word}</span>)}
   </div>
   <div role="status" className={"min-h-6 text-center font-bold "+(done?"lea-writing-success-message text-lg text-emerald-800":"text-sm text-indigo-800")}>{done&&<Check className="inline mr-1" size={22}/>} {feedback}</div>
   <div className="lea-writing-actions flex flex-wrap justify-center gap-2"><button type="button" disabled={!canRequestVisual(learningAids)||done} onClick={reveal} className="rounded-xl bg-sky-100 px-3 py-3 font-bold text-sky-900"><Eye className="inline mr-1" size={18}/>Ver ayuda</button><button type="button" disabled={done} onClick={()=>check()} className="rounded-xl bg-emerald-600 px-4 py-3 font-black text-white"><Check className="inline mr-1" size={18}/>Revisar</button><button type="button" disabled={done} onClick={()=>{if(finished.current)return;finished.current=true;assisted.current=true;onAttemptLog(false,exercise.id,false,undefined,true);onRoundComplete({itemId:exercise.id,firstTry:false,assisted:true,responseMs:Date.now()-start.current})}} className="rounded-xl bg-slate-100 px-3 py-3 text-sm font-bold">Practicar después</button></div>
  </section>
 </div>
}
