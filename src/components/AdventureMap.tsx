import { MagicMissions, StoryShelf } from './MotivationCollection';
import React,{useState} from 'react';
import {Lock,Play,Volume2,ChevronLeft,ChevronRight,RefreshCw,Check} from 'lucide-react';
import {CategoryArtIcon,HOME_CATEGORIES,StarGlyphIcon,CategoryArtKind} from '../art/CategoryIcons';
import {ADVENTURE_LEVELS,ALL_AREAS,AdventureLevel,getLevelsForArea,getLevelStatus, isCompletionBasedArea,getNextRecommendedLevel,isLevelUnlocked} from '../data/levels';
import {getAdaptiveReviewItems} from '../engine/adaptive';
import {audioEngine} from '../audio/audioEngine';
import {numberToSpanish} from '../data/curriculum';
import {AreaId,HomeCategoryId,Profile,LevelStatus} from '../types/lea';

interface Props{profile:Profile;initialArea?:AreaId;onPlayLevel:(level:AdventureLevel)=>void;onStartAdaptiveReview:()=>void;onOpenFreePractice:(area:AreaId)=>void;onStory:(id:string)=>void}
const GROUPS:Record<HomeCategoryId,AreaId[]>={reading:['abc','mono','silabas','cuentos'],writing:['escritura'],math:['numeros','sumas','restas'],games:['memorama','rompecabezas','logica']};
const ART:Record<AreaId,CategoryArtKind>={abc:'alphabet',mono:'syllables',silabas:'words',cuentos:'story',escritura:'pencil',numeros:'math',sumas:'math',restas:'math',memorama:'puzzle',rompecabezas:'puzzle',logica:'sounds'};
const STATUS:Record<LevelStatus,string>={mastered:'Dominado',needs_review:'Repasar',practiced:'Practicado',in_progress:'En progreso',available:'¡A jugar!',locked:'Por descubrir'};
const groupOf=(area:AreaId)=>HOME_CATEGORIES.find(c=>GROUPS[c.id].includes(area))??HOME_CATEGORIES[0];
const Stars=({count}:{count:number})=><span className="inline-flex gap-0.5" aria-label={count+' estrellas'}>{[1,2,3].map(i=><span key={i} style={{opacity:i<=count?1:.23}}><StarGlyphIcon size={17}/></span>)}</span>;
export const AdventureMap:React.FC<Props>=({profile,initialArea,onPlayLevel,onStartAdaptiveReview,onOpenFreePractice,onStory})=>{
 const recommended=getNextRecommendedLevel(profile);
 const [area,setArea]=useState(initialArea??recommended.area);
 const [group,setGroup]=useState<HomeCategoryId>(groupOf(initialArea??recommended.area).id);
 const [chapter,setChapter]=useState(initialArea&&initialArea!==recommended.area?0:Math.floor((recommended.stageNumber-1)/3));
 const done=new Set(profile.completedLevels??[]);
 const areaLevels=getLevelsForArea(area);
 const areaInfo=ALL_AREAS.find(a=>a.id===area)!;
 const nextInfo=ALL_AREAS.find(a=>a.id===recommended.area)!;
 const cat=groupOf(area);
 const review=getAdaptiveReviewItems(profile);
 const choose=(id:AreaId)=>{setArea(id);const levels=getLevelsForArea(id);const next=levels.find(l=>!done.has(l.id)&&isLevelUnlocked(l,profile.completedLevels??[],profile));setChapter(Math.floor(((next?.stageNumber??1)-1)/3));};
 const play=(l:AdventureLevel)=>{audioEngine.playSfx('sparkle');onPlayLevel(l)};
 return <div className="lea-collection lea-adventure-redesign" data-testid="adventure-redesign">
  <section className="lea-collection-hero lea-adventure-hero" style={{background:'#eee2f7'}}>
   <div className="lea-hero-art"><CategoryArtIcon kind={ART[recommended.area]}/><span className="lea-hero-sparkle">✦</span></div>
   <div className="min-w-0 flex-1">
    <span className="lea-adventure-eyebrow">Tu siguiente aventura</span>
    <h2 className="lea-adventure-hero-title">{nextInfo.title} · Nivel {recommended.stageNumber}</h2>
    <p className="lea-adventure-hero-sub"><strong>{recommended.title}</strong> — {recommended.objective}</p>
   </div>
   <div className="lea-adventure-hero-actions flex gap-2"><button type="button" aria-label="Escuchar objetivo del siguiente nivel" className="lea-collection-small" onClick={()=>audioEngine.playSequence([{clipFile:nextInfo.clipFile,text:nextInfo.spokenIntro},{text:'Mi aventura. Elige tu siguiente nivel.'}])}><Volume2 size={20}/></button><button type="button" className="lea-collection-primary" data-testid="play-recommended-level" onClick={()=>play(recommended)}><Play size={18} fill="currentColor"/> ¡A jugar!</button></div>
  </section>

  <div className="lea-adventure-workspace">
   <div className="lea-adventure-left">
    <section className="lea-collection-panel lea-adventure-paths">
     <div className="flex justify-between items-center gap-2"><h2 className="font-black text-sm">Mis caminos</h2><span className="lea-adventure-pill">{done.size}/{ADVENTURE_LEVELS.length} dominados</span></div>
     <div className="lea-progress-track"><i style={{width:Math.min(100,done.size/ADVENTURE_LEVELS.length*100)+'%'}}/></div>
     <div className="lea-adventure-groups">{HOME_CATEGORIES.map(c=><button key={c.id} type="button" data-adventure-group={c.id} aria-pressed={group===c.id} className="lea-path-category" style={{background:c.tileBg}} onClick={()=>{setGroup(c.id);choose(GROUPS[c.id][0]);audioEngine.playSfx('pop')}}><CategoryArtIcon kind={c.art}/><span>{c.label}</span><small>{GROUPS[c.id].reduce((n,a)=>n+getLevelsForArea(a).filter(l=>done.has(l.id)).length,0)}/{GROUPS[c.id].length*15}</small></button>)}</div>
     <div className="lea-collection-tabs lea-adventure-area-tabs" role="tablist" aria-label="Áreas de aprendizaje">{GROUPS[group].map(id=><button key={id} role="tab" type="button" data-map-area={id} aria-selected={area===id} onClick={()=>choose(id)}>{ALL_AREAS.find(a=>a.id===id)?.title}</button>)}</div>
    </section>

    <section className="lea-collection-panel lea-adventure-review" style={{background:'#fff0d6'}}>
     <CategoryArtIcon kind="sounds" className="lea-adventure-review-art"/>
     <div className="min-w-0 flex-1"><h3 className="font-black text-sm">Repaso mágico</h3><p className="text-[11px] leading-tight text-[#5e5140]">{review.length?'Practica lo que más te ayuda hoy.':'Aventura rápida para seguir aprendiendo.'}</p></div>
     <button type="button" data-testid="adaptive-review-btn" className="lea-collection-small" aria-label="Practicar repaso" onClick={onStartAdaptiveReview}><RefreshCw size={18}/></button>
    </section>
   </div>

   <section className="lea-collection-panel lea-adventure-stage-card" style={{background:cat.tileBg}}>
    <div className="lea-adventure-stage-head">
     <CategoryArtIcon kind={ART[area]} className="lea-adventure-stage-art"/>
     <div className="min-w-0 flex-1"><h2 className="font-black leading-tight lea-adventure-stage-title">{areaInfo.title}</h2><p className="text-[11px] font-bold text-[#4e4260]">{areaLevels.filter(l=>done.has(l.id)).length}/{areaLevels.length} {isCompletionBasedArea(area)?'completados':'dominados'}</p></div>
     <div className="lea-adventure-chapter-nav">
      <button type="button" className="lea-collection-small" disabled={chapter===0} onClick={()=>setChapter(c=>c-1)} aria-label="Etapa anterior"><ChevronLeft size={18}/></button>
      <strong className="text-xs whitespace-nowrap">Etapa {chapter+1}/5</strong>
      <button type="button" className="lea-collection-small" disabled={chapter>=4} onClick={()=>setChapter(c=>c+1)} aria-label="Siguiente etapa"><ChevronRight size={18}/></button>
     </div>
    </div>
    <div className="lea-adventure-stage-dots" aria-hidden="true">{[0,1,2,3,4].map(i=><span key={i} data-active={chapter===i} data-done={areaLevels.slice(i*3,i*3+3).every(l=>done.has(l.id))}/>)}</div>
    <div className="lea-level-path lea-adventure-stepping-path">{areaLevels.slice(chapter*3,chapter*3+3).map((l,idx)=>{const status=getLevelStatus(l,profile),unlocked=isLevelUnlocked(l,profile.completedLevels??[],profile);return <div key={l.id} data-level-card={l.id} data-level-status={status} data-step-index={idx} className="lea-level-stop lea-stepping-stop">
     <span className="lea-level-number" style={{background:status==='mastered'?'#b3d6b8':unlocked?'#e1d0f0':'#e5e2e8'}}>{status==='mastered'?<Check size={20}/>:l.stageNumber}</span>
     <div className="min-w-0 flex-1">
      <strong className="block lea-stepping-title">{l.title}</strong>
      <div className="flex items-center flex-wrap gap-1.5 mt-0.5"><span className="lea-stepping-status" data-status={status}>{isCompletionBasedArea(area)&&status==='mastered'?'Completado':STATUS[status]}</span><Stars count={profile.levelStars?.[l.id]??0}/></div>
     </div>
     <div className="flex items-center gap-1 shrink-0">
      <button type="button" className="lea-collection-small lea-stepping-btn" aria-label={'Escuchar nivel '+l.stageNumber} onClick={()=>audioEngine.playSequence(unlocked?[{clipFile:areaInfo.clipFile,text:areaInfo.spokenIntro},{text:numberToSpanish(l.stageNumber),contentType:'number'}]:[{text:'Mi aventura. Elige tu siguiente nivel.'}])}><Volume2 size={16}/></button>
      <button type="button" disabled={!unlocked} aria-label={'Jugar nivel '+l.stageNumber} onClick={()=>play(l)} className="lea-collection-small lea-stepping-btn" style={{background:unlocked?'#d9c7ed':'#efedf0'}}>{unlocked?<Play size={17} fill="currentColor"/>:<Lock size={16}/>}</button>
     </div>
    </div>})}</div>
    <button type="button" className="lea-collection-secondary lea-adventure-free-btn w-full" onClick={()=>onOpenFreePractice(area)}>Practicar libremente</button>
   </section>
  </div>

  <div className="lea-adventure-extras">
   <MagicMissions profile={profile} onPractice={onOpenFreePractice}/>
   <StoryShelf profile={profile} onStory={onStory}/>
  </div>
 </div>;
};
