import { normalizeRewardProgress, starBalance } from '../data/motivation';
import { NextGift,WardrobePanel,PetRoom,Achievements,Stickers } from './MotivationCollection';
import type { RewardFocusTarget, RewardProgress } from '../types/lea';
import React,{useEffect,useRef,useState} from 'react';
import {Lock,Check,ChevronLeft,ChevronRight} from 'lucide-react';
import {CollectionDoorArt} from '../art/CollectionRoomArt';
import type {AlbumSection} from '../hooks/useLeaRouter';
import {ThematicCompanion} from '../art/ThematicCompanion';
import {StarGlyphIcon} from '../art/CategoryIcons';
import {WorldObjectArt} from '../art/WorldObjectArt';
import {getWorldRewards,TOTAL_CATALOG_REWARDS} from '../data/rewardsCatalog';
import {WORLD_LIST,WORLDS} from '../data/worlds';
import {getPet,canEquipOutfit,getOutfitCount,getOutfitReward} from '../data/pets';
import {PetPicker} from './PetPicker';
import {audioEngine} from '../audio/audioEngine';
import {CompanionAccessoryId,CompanionId,Profile,WorldId} from '../types/lea';

export const ALBUM_LABELS:Record<AlbumSection,string>={tesoros:'Tesoros',vestidor:'Vestidor',mascotas:'Mascotas',casita:'Casita',logros:'Trofeos',estampitas:'Estampitas'};
const DOOR_COLORS:Record<AlbumSection,string>={tesoros:'#f5e4c2',vestidor:'#eddaeb',mascotas:'#dce9d1',casita:'#f2ddcd',logros:'#f5e7bf',estampitas:'#dce4f0'};
interface Props{section?:AlbumSection;focus?:RewardFocusTarget;onOpenSection:(section:AlbumSection)=>void;profile:Profile;totalStars:number;activeWorldId:WorldId;onSelectCompanion:(id:CompanionId)=>void;onSelectAccessory:(id:CompanionAccessoryId)=>void;onSelectOutfit:(id:'auto'|WorldId)=>void;onRewardProgress:(fn:(p:Profile)=>RewardProgress)=>void;onPreviewWorld:(id:WorldId)=>void}
export const RewardsAlbum:React.FC<Props>=({section:tab,focus,onOpenSection:setTab,profile,activeWorldId,onSelectCompanion,onSelectOutfit,onPreviewWorld,onRewardProgress})=>{
 const [filter,setFilter]=useState<'todos'|'nina'|'nino'>('todos');
 const [worldId,setWorldId]=useState<WorldId>(activeWorldId);
 const [rewardId,setRewardId]=useState<string|null>(null);
 const [onlyOwned,setOnlyOwned]=useState(false);
 const [wardrobeView,setWardrobeView]=useState<'items'|'outfits'>('items');
 const [highlightedId,setHighlightedId]=useState<string|null>(null);
 const highlightTimerRef=useRef<number|null>(null);
 const owned=new Set(profile.unlockedRewardIds??[]);
 const pet=getPet(profile.companionId);
 const world=WORLDS[worldId];
 const rewards=getWorldRewards(worldId);
 const worlds=WORLD_LIST.filter(w=>filter==='todos'||w.group===filter);
 const currentIndex=worlds.findIndex(w=>w.id===worldId);
 const chosenReward=rewards.find(r=>r.id===rewardId);
 const outfitWorlds=WORLD_LIST.filter(w=>!onlyOwned||canEquipOutfit(profile,w.id));
 const count=rewards.filter(r=>owned.has(r.id)).length;
 const chooseWorld=(id:WorldId)=>{setWorldId(id);setRewardId(null)};
 const choosePet=(id:CompanionId)=>{onSelectCompanion(id);audioEngine.playSfx('sparkle')};
 useEffect(()=>{window.scrollTo(0,0)},[tab]);
 useEffect(()=>{
  if(!focus)return;
  if(focus.section==='tesoros'){
   setFilter('todos');
   if(focus.worldId)setWorldId(focus.worldId);
   setRewardId(focus.itemId);
  }else if(focus.section==='vestidor'){
   setWardrobeView(focus.subView==='outfits'?'outfits':'items');
   if(focus.subView==='outfits')setOnlyOwned(false);
  }
  setHighlightedId(focus.itemId);
  if(highlightTimerRef.current!==null)window.clearTimeout(highlightTimerRef.current);
  highlightTimerRef.current=window.setTimeout(()=>setHighlightedId(null),3500);
  let frame2:number|null=null;
  let scrollTimer:number|null=null;
  const scrollToHighlight=()=>{
   const el=document.querySelector('[data-reward-highlight="true"]');
   if(el&&'scrollIntoView' in el){
    el.scrollIntoView({behavior:profile.accessibility.reducedMotion?'auto':'smooth',block:'center',inline:'nearest'});
   }
  };
  const frame=window.requestAnimationFrame(()=>{
   frame2=window.requestAnimationFrame(()=>{
    scrollToHighlight();
    scrollTimer=window.setTimeout(scrollToHighlight,90);
   });
  });
  return ()=>{
   window.cancelAnimationFrame(frame);
   if(frame2!==null)window.cancelAnimationFrame(frame2);
   if(scrollTimer!==null)window.clearTimeout(scrollTimer);
  };
 },[focus,profile.accessibility.reducedMotion]);
 useEffect(()=>()=>{if(highlightTimerRef.current!==null)window.clearTimeout(highlightTimerRef.current)},[]);
 const outfitsSection=<section className="lea-collection-panel lea-outfit-gallery">
  <div className="flex items-center justify-between gap-2"><h3 className="font-black text-base">Mis conjuntos temáticos</h3><strong className="text-xs font-black">{getOutfitCount(profile)}/32</strong></div>
  <p className="text-xs">Gana el tesoro indicado para vestirlo en cualquier mundo.</p>
  <div className="lea-collection-tabs"><button type="button" aria-pressed={!onlyOwned} onClick={()=>{setOnlyOwned(false)}}>Todos</button><button type="button" aria-pressed={onlyOwned} onClick={()=>{setOnlyOwned(true)}}>Ganados</button></div>
  {outfitWorlds.length===0&&<p className="rounded-xl bg-[#f3e8f8] p-3 text-sm">Tus conjuntos ganados aparecerán aquí.</p>}
  <div className="lea-collection-item-grid lea-outfit-grid">{outfitWorlds.map(w=>{const unlocked=canEquipOutfit(profile,w.id),equipped=profile.outfitId===w.id,state=equipped?'equipped':unlocked?'earned':'locked',reqName=getOutfitReward(w.id)?.name??'tesoro del mundo',isHL=highlightedId===w.id&&focus?.subView==='outfits';return <button key={w.id} data-outfit-option={w.id} data-earned={unlocked} data-state={state} data-reward-highlight={isHL?'true':undefined} aria-pressed={equipped} aria-label={`${w.shortName}, ${equipped?'puesto':unlocked?'ganado':'por ganar: '+reqName}`} title={unlocked?w.name:`Gana: ${reqName}`} type="button" disabled={!unlocked} onClick={()=>onSelectOutfit(w.id)} className="lea-pet-choice lea-square-tile" style={{background:unlocked?w.palette.soft:'#f1edf4'}}><span className="lea-tile-badge" data-state={state} aria-hidden="true">{equipped?<Check size={11} strokeWidth={3}/>:unlocked?<Check size={10} strokeWidth={2.6}/>:<Lock size={10} strokeWidth={2.6}/>}</span><div className="lea-tile-art" style={{opacity:unlocked?1:.52}}><ThematicCompanion worldId={w.id} companionId={pet.id} outfitId={w.id} decorative reducedMotion/></div><strong className="lea-tile-name">{w.shortName}</strong></button>})}</div>
 </section>;
 return <div className="lea-collection lea-collection-spacious" data-testid="treasures-redesign" data-album-section={tab??'menu'}>
  {!tab&&<><section className="lea-collection-hero lea-collection-welcome"><CollectionDoorArt section="tesoros"/>
   <div className="flex-1"><h2 className="text-xl font-black">Mi colección</h2><p className="text-sm font-bold">{owned.size}/{TOTAL_CATALOG_REWARDS} tesoros</p></div><div className="flex items-center gap-1 font-black"><StarGlyphIcon size={24}/>{starBalance(profile)} estrellas</div>
  </section><div className="lea-collection-doors" data-testid="collection-menu">{(Object.keys(ALBUM_LABELS) as AlbumSection[]).map(id=><button key={id} type="button" data-album-tab={id} className="lea-collection-door" style={{background:DOOR_COLORS[id]}} onClick={()=>{audioEngine.playSfx('pop');if(id==='vestidor')setWardrobeView('items');setTab(id)}}><CollectionDoorArt section={id}/><strong>{ALBUM_LABELS[id]}</strong><span className="lea-door-enter" aria-hidden="true">›</span></button>)}</div></>}
  {tab==='tesoros'&&<div className="lea-treasure-workspace"><aside className="lea-treasure-sidebar"><NextGift profile={profile} worldId={activeWorldId} onOpen={()=>{setWardrobeView('items');setTab('vestidor')}} onVisitWorld={onPreviewWorld}/><section className="lea-collection-panel lea-treasure-controls">
   <div className="lea-collection-tabs">{(['todos','nina','nino'] as const).map(g=><button key={g} type="button" aria-pressed={filter===g} onClick={()=>{setFilter(g);const first=WORLD_LIST.find(w=>g==='todos'||w.group===g);if(first&&g!=='todos'&&world.group!==g)chooseWorld(first.id)}}>{g==='todos'?'Todos':g==='nina'?'Fantasía':'Aventuras'}</button>)}</div>
   <div className="lea-world-vitrine" style={{background:world.palette.soft,color:world.palette.ink}}><button type="button" className="lea-collection-small" aria-label="Mundo anterior" onClick={()=>chooseWorld(worlds[(Math.max(0,currentIndex)+worlds.length-1)%worlds.length].id)}><ChevronLeft/></button><div className="flex-1 text-center"><div className="mx-auto w-fit"><WorldObjectArt kind={world.rewardObject} size={72}/></div><h3 className="text-lg font-black leading-tight">{world.name}</h3><span className="text-sm font-bold">{count}/10 conseguidos</span></div><button type="button" className="lea-collection-small" aria-label="Mundo siguiente" onClick={()=>chooseWorld(worlds[(Math.max(0,currentIndex)+1)%worlds.length].id)}><ChevronRight/></button></div>
   <select className="lea-collection-select" aria-label="Elegir colección de mundo" value={worldId} onChange={e=>chooseWorld(e.target.value as WorldId)}>{worlds.map(w=><option key={w.id} value={w.id}>{w.name} ({getWorldRewards(w.id).filter(r=>owned.has(r.id)).length}/10)</option>)}</select></section></aside><section className="lea-collection-panel lea-treasure-display"><h3 className="font-black text-lg">Mi colección · {count}/10</h3>
   <div className="lea-collection-item-grid lea-treasures-grid">{rewards.map(r=><button key={r.id} data-reward-card={r.id} data-earned={owned.has(r.id)} data-reward-highlight={highlightedId===r.id&&focus?.section==='tesoros'?'true':undefined} type="button" aria-pressed={rewardId===r.id} onClick={()=>setRewardId(r.id)} className="lea-treasure-tile lea-world-treasure-tile" style={{background:owned.has(r.id)?world.palette.soft:'#f2eef4'}}><div className={owned.has(r.id)?'lea-world-treasure-art':'lea-world-treasure-art opacity-50'}><WorldObjectArt kind={r.objectKind} size={52}/></div><strong className="lea-world-treasure-name">{r.name}</strong><span className="lea-world-treasure-status">{owned.has(r.id)?<><Check size={11}/> Ganado</>:<><Lock size={11}/> Por descubrir</>}</span></button>)}</div>
   {chosenReward&&<div className="rounded-2xl bg-[#f6ebd3] p-3 text-sm"><strong>{chosenReward.name}</strong><p className="text-xs mt-1">{owned.has(chosenReward.id)?'¡Ya es parte de tu colección!':chosenReward.unlockHint}</p>{owned.has(chosenReward.id)&&getOutfitReward(worldId)?.id===chosenReward.id&&<button className="lea-collection-secondary mt-2 w-full" type="button" onClick={()=>{onSelectOutfit(worldId);setWardrobeView('outfits');setTab('vestidor')}}>Probar el conjunto ganado</button>}</div>}
  </section></div>}
  {tab==='mascotas'&&<PetPicker selected={profile.companionId} group={profile.genderPref} onSelect={choosePet}/>}
  {tab==='casita'&&<PetRoom profile={profile} worldId={activeWorldId} update={onRewardProgress} focusItem={focus?.section==='casita'?focus:undefined} highlightId={highlightedId}/>}
  {tab==='logros'&&<Achievements profile={profile} focusItem={focus?.section==='logros'?focus:undefined} highlightId={highlightedId}/>}
  {tab==='estampitas'&&<Stickers profile={profile} focusItem={focus?.section==='estampitas'?focus:undefined} highlightId={highlightedId}/>}
  {tab==='vestidor'&&<>
   <WardrobePanel profile={profile} worldId={activeWorldId} update={onRewardProgress} onVisitWorld={onPreviewWorld} initialView={wardrobeView} onViewChange={setWardrobeView} focusItem={focus?.section==='vestidor'&&focus.subView!=='outfits'?focus:undefined} highlightId={highlightedId} outfitsContent={outfitsSection} preview={<><ThematicCompanion worldId={activeWorldId} companionId={pet.id} accessory={profile.accessoryId} outfitId={profile.outfitId} wardrobe={profile.rewardProgress?.wardrobe} personalized={profile.rewardProgress?.customWardrobe} mood="happy" reducedMotion={profile.accessibility.reducedMotion} decorative/><strong className="lea-dressing-name">{pet.name}</strong></>} modeControls={<div className="lea-dressing-mode"><button type="button" className="lea-collection-secondary" aria-pressed={Boolean(profile.rewardProgress?.customWardrobe)} onClick={()=>onRewardProgress(p=>({...normalizeRewardProgress(p),customWardrobe:true}))}>Mi ropa</button><button type="button" data-outfit-option="auto" aria-pressed={!profile.rewardProgress?.customWardrobe&&(!profile.outfitId||profile.outfitId==='auto')} className="lea-collection-secondary" onClick={()=>onSelectOutfit('auto')}>Ropa del mundo</button></div>}/>
  </>}
 </div>;
};
