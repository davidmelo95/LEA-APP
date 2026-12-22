import React,{useState} from 'react';
import {EduIllustration} from '../art/EduIllustration';
import {ListenSpeakerIcon} from '../art/CategoryIcons';
import {audioEngine} from '../audio/audioEngine';
import {STUDY_GROUPS,STUDY_TOPICS,getTopicStatus,nextStudyStep,type StudyGroup,type StudyTopic} from '../engine/topicStudy';
import type {Profile} from '../types/lea';

export const StudyBookIcon=({size=46}:{size?:number})=><svg width={size} height={size} viewBox="0 0 84 76" aria-hidden="true">
 <ellipse cx="42" cy="66" rx="34" ry="5" fill="#8b7897" opacity=".14"/>
 <path d="M8 19Q26 13 42 25Q58 13 76 19V61Q57 57 42 68Q27 57 8 61Z" fill="#b9a5d3" stroke="#9a86b5" strokeWidth="2"/>
 <path d="M13 14Q29 8 42 20Q55 8 71 14V55Q55 51 42 62Q29 51 13 55Z" fill="#fff3d9" stroke="#d3bdab" strokeWidth="1.6"/>
 <path d="M42 20V61M20 29L34 32M20 39L34 42M50 29L64 26M50 39L64 36" stroke="#c9b6c9" strokeWidth="2.5" strokeLinecap="round"/>
 <path d="M62 3L65 11 74 14 65 17 62 25 59 17 50 14 59 11Z" fill="#ecd09a" stroke="#c9aa76" strokeWidth="1.3"/>
 <path d="M53 53L63 50V65L58 61 53 67Z" fill="#d4a3ba"/>
 </svg>;
const labels={all:'Todos',families:'Familias',single:'Una sílaba'};
export function StudyHub({profile,group,onGroup,onStart}:{profile:Profile;group?:StudyGroup;onGroup:(id:StudyGroup)=>void;onStart:(topic:StudyTopic)=>void}){
 const [filter,setFilter]=useState<'all'|'families'|'single'>('families');
 const [query,setQuery]=useState('');
 const [limit,setLimit]=useState(36);
 const entries=STUDY_TOPICS.filter(t=>t.group===group&&(!['familias','numeros','palabras'].includes(group??'')||filter==='all'||Boolean(query)||(filter==='families'?!/^(syllable|number|word):/.test(t.id):/^(syllable|number|word):/.test(t.id)))&&(!query||[t.title,t.sample].join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(query.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''))));
 const recent=STUDY_TOPICS.filter(t=>profile.topicStudy?.[t.id]?.sessions).sort((a,b)=>(profile.topicStudy?.[b.id]?.updatedAt??0)-(profile.topicStudy?.[a.id]?.updatedAt??0))[0];
 const speakTopic=(t:StudyTopic)=>{
  const sampleType=t.id.startsWith('syllable:')?'syllable':t.id.startsWith('number:')?'number':t.id.startsWith('word:')?'word':undefined;
  if(sampleType==='word'){
   const wordClip=audioEngine.resolveRecordedClip({text:t.title,contentType:'word'});
   if(wordClip){void audioEngine.playSequence([{clipFile:wordClip,text:t.title,contentType:'word'}]);return;}
  }
  const titleClip=audioEngine.resolveRecordedClip({text:t.title,contentType:'instruction'});
  if(titleClip){void audioEngine.playSequence([{clipFile:titleClip,text:t.title,contentType:'instruction'}]);return;}
  if(sampleType&&audioEngine.resolveRecordedClip({text:t.sample,contentType:sampleType})){void audioEngine.playSequence([{text:t.sample,contentType:sampleType}]);return;}
  const grp=STUDY_GROUPS.find(g=>g.id===t.group);
  void audioEngine.playSequence([{text:grp?.title??'Elige un tema para practicar.',contentType:'instruction'}]);
 };
 if(!group)return <section className="lea-study-hub" data-testid="study-hub"><div className="lea-study-intro"><StudyBookIcon/><div><h2>¿Qué quieres practicar?</h2><p>Elige un tema. Jugaremos de diferentes maneras.</p></div></div>{recent&&<button type="button" className="lea-study-resume" data-study-resume={recent.id} onClick={()=>onStart(recent)}><StudyBookIcon size={38}/><span><b>Continuar {recent.title}</b><small>{nextStudyStep(recent,profile).label}</small></span><span>›</span></button>}<div className="lea-study-group-grid">{STUDY_GROUPS.map(g=><article key={g.id} className="lea-study-group"><button type="button" data-study-group={g.id} onClick={()=>{setQuery('');setFilter('families');onGroup(g.id)}}><div className="lea-study-group-art"><EduIllustration artKey={g.art} size={78}/><span>{g.sample}</span></div><strong>{g.title}</strong></button><button className="lea-study-listen" type="button" aria-label={'Escuchar '+g.title} onClick={()=>void audioEngine.playSequence([{text:g.title,contentType:'instruction'}])}><ListenSpeakerIcon size={18}/></button></article>)}</div></section>;
 return <section className="lea-study-hub" data-testid="study-topics" data-study-section={group}><div className="lea-study-toolbar"><div><h2>Elige un tema</h2><p>Escucha el nombre con el altavoz.</p></div><input type="search" aria-label="Buscar tema" placeholder="Buscar tema" value={query} onChange={e=>{setQuery(e.target.value);setLimit(36)}}/></div>{['familias','numeros','palabras'].includes(group)&&<div className="lea-study-filters">{(Object.keys(labels) as (keyof typeof labels)[]).map(k=><button type="button" key={k} aria-pressed={filter===k} onClick={()=>{setFilter(k);setLimit(36)}}>{group==='familias'?labels[k]:k==='all'?'Todos':k==='families'?'Grupos':group==='numeros'?'Un número':'Una palabra'}</button>)}</div>}<div className="lea-study-topic-grid">{entries.slice(0,limit).map(t=>{const s=getTopicStatus(t,profile);return <article key={t.id} className="lea-study-topic"><button type="button" data-study-topic={t.id} onClick={()=>onStart(t)}><div className="lea-study-topic-art"><EduIllustration artKey={t.art} size={66}/><b>{t.sample}</b></div><strong>{t.title}</strong><div className="lea-study-dots" aria-label={s.done+' de '+s.total+' prácticas consolidadas'}>{t.steps.map((step,i)=><i key={step.id} data-done={i<s.done}/>)}</div><small>{s.ready?'¡Consolidado! Repasar':s.sessions?'Continuar practicando':'Empezar'}</small></button><button type="button" className="lea-study-listen" aria-label={'Escuchar '+t.title} onClick={()=>speakTopic(t)}><ListenSpeakerIcon size={18}/></button></article>})}</div>{entries.length>limit&&<button type="button" className="lea-study-more" onClick={()=>setLimit(n=>n+36)}>Ver más temas</button>}{!entries.length&&<p>No encontramos ese tema. Prueba otra palabra.</p>}</section>;
}
