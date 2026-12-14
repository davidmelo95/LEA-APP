import React,{useState} from 'react';
import {Volume2,ChevronLeft,ChevronRight} from 'lucide-react';
import type {DecodablePhraseEntry} from '../data/curriculum';
import {ILLUSTRATION_CATALOG} from '../art/illustrationCatalog';
import {EduIllustration} from '../art/EduIllustration';
import {audioEngine} from '../audio/audioEngine';

export function creativeSentencePool(entries:DecodablePhraseEntry[]):DecodablePhraseEntry[]{
  return entries.filter(p=>p.id.startsWith('phrase_exp_')&&!p.id.startsWith('phrase_exp_dame_')&&p.words.length>=3);
}

/** The child chooses the meaning; all compatible outcomes are accepted.
 * No predetermined target and no false mastery credit for this creative activity. */
export const SentenceComposer:React.FC<{entries:DecodablePhraseEntry[];onComplete:(entry:DecodablePhraseEntry)=>void}>=({entries,onComplete})=>{
  const [subject,setSubject]=useState(''),[verb,setVerb]=useState(''),[objectId,setObjectId]=useState('');
  const [page,setPage]=useState(0),[locked,setLocked]=useState(false);
  const pool=creativeSentencePool(entries);
  const subjects=[...new Set(pool.map(p=>p.words[0]))];
  const forSubject=pool.filter(p=>p.words[0]===subject);
  const verbs=[...new Set(forSubject.map(p=>p.words[1]))];
  const objects=forSubject.filter(p=>p.words[1]===verb);
  const selected=objects.find(p=>p.id===objectId);
  const step=selected?3:verb?2:subject?1:0;
  const options=step===0?subjects.map(w=>({id:w,label:w,art:undefined})):step===1?verbs.map(w=>({id:w,label:w,art:undefined})):objects.map(p=>({id:p.id,label:p.correctLabel,art:p.correctArt}));
  const pageCount=Math.max(1,Math.ceil(options.length/4));
  const actualPage=Math.min(page,pageCount-1);
  const speak=(text:string,contentType:'word'|'instruction'='word')=>void audioEngine.playSequence([{text,contentType}]);
  const select=(id:string,label:string)=>{
    if(locked)return;
    audioEngine.playSfx('pop');speak(label);
    if(step===0)setSubject(id);
    else if(step===1)setVerb(id);
    else if(step===2)setObjectId(id);
    setPage(0);
  };
  const back=()=>{
    if(locked)return;
    if(selected)setObjectId('');
    else if(verb)setVerb('');
    else if(subject)setSubject('');
    setPage(0);
  };
  const finish=()=>{
    if(!selected||locked)return;
    setLocked(true);
    audioEngine.playSfx('reward');
    void audioEngine.playSequence([{text:selected.phrase,contentType:'phrase'}]).then(()=>onComplete(selected));
  };
  return <section data-game-stage="sentenceCompose" className="flex min-h-0 flex-1 flex-col justify-center gap-2 overflow-hidden px-2">
    <div className="lea-dock-tray flex flex-col items-center gap-1 rounded-3xl p-2">
      <span className="text-xs font-black">Mi oración</span>
      <div className="flex flex-wrap justify-center gap-1.5">
        {[subject,verb,selected?.correctLabel??''].map((w,i)=><span key={i} className="min-h-10 min-w-14 rounded-xl border-2 border-dashed border-violet-300 bg-white px-2 py-1 text-center text-base font-black text-slate-800">{w||'___'}</span>)}
      </div>
      {selected&&<div className="flex flex-col items-center"><EduIllustration artKey={selected.correctArt} size={58}/><span className="lea-picture-label">{ILLUSTRATION_CATALOG[selected.correctArt]?.word}</span></div>}
    </div>
    <div className="flex items-center justify-between gap-2">
      <button type="button" className="lea-collection-small" aria-label="Cambiar la selección anterior" disabled={!subject||locked} onClick={back}><ChevronLeft/></button>
      <strong className="text-center text-sm">{step===0?'¿Quién?':step===1?'¿Qué hace?':step===2?'¿Qué objeto?':'¡Tu oración está lista!'}</strong>
      <button type="button" className="lea-audio-pill" aria-label="Escuchar instrucción" onClick={()=>speak(step===0?'Elige quién hace algo.':step===1?'Elige qué hace.':step===2?'Elige el objeto.':selected?.phrase??'',step===3?'word':'instruction')}><Volume2/></button>
    </div>
    {selected?<button type="button" className="lea-menu-item justify-center" disabled={locked} onClick={finish}>Escuchar y terminar mi oración</button>:<>
      <div className="grid grid-cols-2 gap-2">{options.slice(actualPage*4,actualPage*4+4).map(o=><button type="button" key={o.id} className="lea-tile-3d flex min-h-12 flex-col items-center justify-center gap-1 rounded-2xl bg-white p-2 text-base font-black text-slate-800" onClick={()=>select(o.id,o.label)}>{o.art&&<EduIllustration artKey={o.art} size={36}/>}<span>{o.label}</span></button>)}</div>
      {pageCount>1&&<div className="flex items-center justify-between"><button type="button" className="lea-collection-small" aria-label="Opciones anteriores" disabled={actualPage===0} onClick={()=>setPage(actualPage-1)}><ChevronLeft/></button><span className="text-xs">{actualPage+1}/{pageCount}</span><button type="button" className="lea-collection-small" aria-label="Más opciones" disabled={actualPage+1>=pageCount} onClick={()=>setPage(actualPage+1)}><ChevronRight/></button></div>}
    </>}
  </section>;
};
