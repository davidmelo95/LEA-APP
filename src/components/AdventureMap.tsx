import { MagicMissions, StoryShelf } from './MotivationCollection';
import React,{useState} from 'react';
import {Lock,Play,Volume2,ChevronLeft,ChevronRight,RefreshCw,Check} from 'lucide-react';
import {CategoryArtIcon,HOME_CATEGORIES,StarGlyphIcon,CategoryArtKind} from '../art/CategoryIcons';
import {ADVENTURE_LEVELS,ALL_AREAS,AdventureLevel,getLevelsForArea,getLevelStatus, isCompletionBasedArea,getNextRecommendedLevel,isLevelUnlocked} from '../data/levels';
import {getAdaptiveReviewItems} from '../engine/adaptive';
import {audioEngine} from '../audio/audioEngine';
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
 return <div className="lea-collection space-y-3 pb-6" data-testid="adventure-redesign">
  <section className="lea-collection-hero lea-adventure-hero" style={{background:'#eee2f7'}}>
   <div className="lea-hero-art"><CategoryArtIcon kind={ART[recommended.area]}/><span className="lea-hero-sparkle">✦</span></div>
   <div className="min-w-0 flex-1"><span className="text-xs font-black text-[#685080]">Tu siguiente aventura</span><h2 className="text-xl font-black leading-tight">{nextInfo.title}</h2><p className="text-sm font-bold">Nivel {recommended.stageNumber} · {recommended.title}</p><p className="mt-1 text-xs">{recommended.objective}</p></div>
   <div className="lea-adventure-hero-actions flex w-full gap-2"><button type="button" aria-label="Escuchar objetivo del siguiente nivel" className="lea-collection-small" onClick={()=>audioEngine.playSequence([{text:`Siguiente aventura: ${nextInfo.title}, nivel ${recommended.stageNumber}. ${recommended.title}. ${recommended.objective}`}])}><Volume2 size={22}/></button><button type="button" className="lea-collection-primary flex-1" data-testid="play-recommended-level" onClick={()=>play(recommended)}><Play size={20} fill="currentColor"/> ¡A jugar!</button></div>
  </section>
  <section className="lea-collection-panel"><div className="flex justify-between items-center gap-2"><h2 className="font-black">Mis caminos</h2><span className="text-xs font-bold">{done.size}/{ADVENTURE_LEVELS.length} dominados</span></div><div className="lea-progress-track"><i style={{width:Math.min(100,done.size/ADVENTURE_LEVELS.length*100)+'%'}}/></div>
   <div className="lea-adventure-groups grid grid-cols-2 gap-2 sm:grid-cols-4">{HOME_CATEGORIES.map(c=><button key={c.id} type="button" data-adventure-group={c.id} aria-pressed={group===c.id} className="lea-path-category" style={{background:c.tileBg}} onClick={()=>{setGroup(c.id);choose(GROUPS[c.id][0]);audioEngine.playSfx('pop')}}><CategoryArtIcon kind={c.art}/><span>{c.label}</span><small>{GROUPS[c.id].reduce((n,a)=>n+getLevelsForArea(a).filter(l=>done.has(l.id)).length,0)}/{GROUPS[c.id].length*15}</small></button>)}</div>
   <div className="lea-collection-tabs" role="tablist" aria-label="Áreas de aprendizaje">{GROUPS[group].map(id=><button key={id} role="tab" type="button" data-map-area={id} aria-selected={area===id} onClick={()=>choose(id)}>{ALL_AREAS.find(a=>a.id===id)?.title}</button>)}</div>
  </section>
  <section className="lea-collection-panel" style={{background:cat.tileBg}}>
   <div className="flex items-center gap-2"><CategoryArtIcon kind={ART[area]} className="!w-12 !h-12"/><div className="flex-1"><h2 className="text-lg font-black">{areaInfo.title}</h2><p className="text-xs font-bold">{areaLevels.filter(l=>done.has(l.id)).length}/{areaLevels.length} {isCompletionBasedArea(area)?'completados':'dominados'}</p></div></div>
   <div className="flex items-center justify-between gap-2"><button type="button" className="lea-collection-small" disabled={chapter===0} onClick={()=>setChapter(c=>c-1)} aria-label="Etapa anterior"><ChevronLeft/></button><strong className="text-sm">Etapa {chapter+1} de 5</strong><button type="button" className="lea-collection-small" disabled={chapter>=4} onClick={()=>setChapter(c=>c+1)} aria-label="Siguiente etapa"><ChevronRight/></button></div>
   <div className="lea-level-path">{areaLevels.slice(chapter*3,chapter*3+3).map(l=>{const status=getLevelStatus(l,profile),unlocked=isLevelUnlocked(l,profile.completedLevels??[],profile);return <div key={l.id} data-level-card={l.id} data-level-status={status} className="lea-level-stop">
    <span className="lea-level-number" style={{background:status==='mastered'?'#b3d6b8':unlocked?'#e1d0f0':'#e5e2e8'}}>{status==='mastered'?<Check size={23}/>:l.stageNumber}</span>
    <div className="min-w-0 flex-1"><strong className="block text-sm">{l.title}</strong><span className="block text-xs text-[#62596c]">{isCompletionBasedArea(area)&&status==='mastered'?'Completado':STATUS[status]}</span><Stars count={profile.levelStars?.[l.id]??0}/></div>
    <button type="button" className="lea-collection-small" aria-label={'Escuchar nivel '+l.stageNumber} onClick={()=>audioEngine.playSequence([{text:unlocked?`Nivel ${l.stageNumber}: ${l.title}. ${l.objective}`:`Nivel ${l.stageNumber} bloqueado. ${isCompletionBasedArea(area)?'Completa':'Domina'} primero el nivel ${l.stageNumber-1}.`}])}><Volume2 size={18}/></button>
    <button type="button" disabled={!unlocked} aria-label={'Jugar nivel '+l.stageNumber} onClick={()=>play(l)} className="lea-collection-small" style={{background:unlocked?'#d9c7ed':'#efedf0'}}>{unlocked?<Play size={20} fill="currentColor"/>:<Lock size={18}/>}</button></div>})}</div>
   <button type="button" className="lea-collection-secondary w-full" onClick={()=>onOpenFreePractice(area)}>Practicar libremente</button>
  </section>
  <section className="lea-collection-panel flex items-center gap-3 !bg-[#fff0d6]"><CategoryArtIcon kind="sounds" className="!w-14 !h-14"/><div className="flex-1"><h3 className="font-black">Repaso mágico</h3><p className="text-xs">{review.length?'Practica lo que más te ayuda hoy.':'Una aventura rápida para seguir aprendiendo.'}</p></div><button type="button" data-testid="adaptive-review-btn" className="lea-collection-small" aria-label="Practicar repaso" onClick={onStartAdaptiveReview}><RefreshCw size={22}/></button></section>
  <MagicMissions profile={profile} onPractice={onOpenFreePractice}/>
  <StoryShelf profile={profile} onStory={onStory}/>
 </div>;
};
