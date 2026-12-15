import { normalizeRewardProgress, starBalance } from '../data/motivation';
import { NextGift,WardrobePanel,PetRoom,Achievements,Stickers } from './MotivationCollection';
import type { RewardProgress } from '../types/lea';
import React,{useEffect,useState} from 'react';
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
interface Props{section?:AlbumSection;onOpenSection:(section:AlbumSection)=>void;profile:Profile;totalStars:number;activeWorldId:WorldId;onSelectCompanion:(id:CompanionId)=>void;onSelectAccessory:(id:CompanionAccessoryId)=>void;onSelectOutfit:(id:'auto'|WorldId)=>void;onRewardProgress:(fn:(p:Profile)=>RewardProgress)=>void;onPreviewWorld:(id:WorldId)=>void}
export const RewardsAlbum:React.FC<Props>=({section:tab,onOpenSection:setTab,profile,activeWorldId,onSelectCompanion,onSelectOutfit,onPreviewWorld,onRewardProgress})=>{
 const [filter,setFilter]=useState<'todos'|'nina'|'nino'>('todos');
 const [worldId,setWorldId]=useState<WorldId>(activeWorldId);
 const [rewardId,setRewardId]=useState<string|null>(null);
 const [onlyOwned,setOnlyOwned]=useState(false);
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
 return <div className="lea-collection lea-collection-spacious" data-testid="treasures-redesign" data-album-section={tab??'menu'}>
  {!tab&&<><section className="lea-collection-hero lea-collection-welcome"><CollectionDoorArt section="tesoros"/>
   <div className="flex-1"><h2 className="text-xl font-black">Mi colección</h2><p className="text-sm font-bold">{owned.size}/{TOTAL_CATALOG_REWARDS} tesoros</p></div><div className="flex items-center gap-1 font-black"><StarGlyphIcon size={24}/>{starBalance(profile)} estrellas</div>
  </section><div className="lea-collection-doors" data-testid="collection-menu">{(Object.keys(ALBUM_LABELS) as AlbumSection[]).map(id=><button key={id} type="button" data-album-tab={id} className="lea-collection-door" style={{background:DOOR_COLORS[id]}} onClick={()=>{audioEngine.playSfx('pop');setTab(id)}}><CollectionDoorArt section={id}/><strong>{ALBUM_LABELS[id]}</strong><span className="lea-door-enter" aria-hidden="true">›</span></button>)}</div></>}
  {tab==='tesoros'&&<div className="lea-treasure-workspace"><aside className="lea-treasure-sidebar"><NextGift profile={profile} worldId={activeWorldId} onOpen={()=>setTab('vestidor')} onVisitWorld={onPreviewWorld}/><section className="lea-collection-panel lea-treasure-controls">
   <div className="lea-collection-tabs">{(['todos','nina','nino'] as const).map(g=><button key={g} type="button" aria-pressed={filter===g} onClick={()=>{setFilter(g);const first=WORLD_LIST.find(w=>g==='todos'||w.group===g);if(first&&g!=='todos'&&world.group!==g)chooseWorld(first.id)}}>{g==='todos'?'Todos':g==='nina'?'Fantasía':'Aventuras'}</button>)}</div>
   <div className="lea-world-vitrine" style={{background:world.palette.soft,color:world.palette.ink}}><button type="button" className="lea-collection-small" aria-label="Mundo anterior" onClick={()=>chooseWorld(worlds[(Math.max(0,currentIndex)+worlds.length-1)%worlds.length].id)}><ChevronLeft/></button><div className="flex-1 text-center"><div className="mx-auto w-fit"><WorldObjectArt kind={world.rewardObject} size={72}/></div><h3 className="text-lg font-black leading-tight">{world.name}</h3><span className="text-sm font-bold">{count}/10 conseguidos</span></div><button type="button" className="lea-collection-small" aria-label="Mundo siguiente" onClick={()=>chooseWorld(worlds[(Math.max(0,currentIndex)+1)%worlds.length].id)}><ChevronRight/></button></div>
   <select className="lea-collection-select" aria-label="Elegir colección de mundo" value={worldId} onChange={e=>chooseWorld(e.target.value as WorldId)}>{worlds.map(w=><option key={w.id} value={w.id}>{w.name} ({getWorldRewards(w.id).filter(r=>owned.has(r.id)).length}/10)</option>)}</select></section></aside><section className="lea-collection-panel lea-treasure-display"><h3 className="font-black text-lg">Mi colección · {count}/10</h3>
   <div className="lea-collection-item-grid lea-treasures-grid">{rewards.map(r=><button key={r.id} data-reward-card={r.id} data-earned={owned.has(r.id)} type="button" aria-pressed={rewardId===r.id} onClick={()=>setRewardId(r.id)} className="lea-treasure-tile" style={{background:owned.has(r.id)?world.palette.soft:'#f2eef4'}}><div className={owned.has(r.id)?'':'opacity-50'}><WorldObjectArt kind={r.objectKind} size={60}/></div><strong className="text-xs leading-tight">{r.name}</strong><span className="flex gap-1 items-center text-[10px] font-bold">{owned.has(r.id)?<><Check size={12}/> Ganado</>:<><Lock size={12}/> Por descubrir</>}</span></button>)}</div>
   {chosenReward&&<div className="rounded-2xl bg-[#f6ebd3] p-3 text-sm"><strong>{chosenReward.name}</strong><p className="text-xs mt-1">{owned.has(chosenReward.id)?'¡Ya es parte de tu colección!':chosenReward.unlockHint}</p>{owned.has(chosenReward.id)&&getOutfitReward(worldId)?.id===chosenReward.id&&<button className="lea-collection-secondary mt-2 w-full" type="button" onClick={()=>{onSelectOutfit(worldId);setTab('vestidor')}}>Probar el conjunto ganado</button>}</div>}
  </section></div>}
  {tab==='mascotas'&&<PetPicker selected={profile.companionId} group={profile.genderPref} onSelect={choosePet}/>}
  {tab==='casita'&&<PetRoom profile={profile} worldId={activeWorldId} update={onRewardProgress}/>}
  {tab==='logros'&&<Achievements profile={profile}/>}
  {tab==='estampitas'&&<Stickers profile={profile}/>}
  {tab==='vestidor'&&<>
   <WardrobePanel profile={profile} worldId={activeWorldId} update={onRewardProgress} onVisitWorld={onPreviewWorld} preview={<><ThematicCompanion worldId={activeWorldId} companionId={pet.id} accessory={profile.accessoryId} outfitId={profile.outfitId} wardrobe={profile.rewardProgress?.wardrobe} personalized={profile.rewardProgress?.customWardrobe} mood="happy" reducedMotion={profile.accessibility.reducedMotion} decorative/><strong className="lea-dressing-name">{pet.name}</strong></>} modeControls={<div className="lea-dressing-mode"><button type="button" className="lea-collection-secondary" aria-pressed={Boolean(profile.rewardProgress?.customWardrobe)} onClick={()=>onRewardProgress(p=>({...normalizeRewardProgress(p),customWardrobe:true}))}>Mi ropa</button><button type="button" data-outfit-option="auto" aria-pressed={!profile.rewardProgress?.customWardrobe&&(!profile.outfitId||profile.outfitId==='auto')} className="lea-collection-secondary" onClick={()=>onSelectOutfit('auto')}>Ropa del mundo</button></div>}>
   <section className="lea-collection-panel lea-outfit-gallery"><h3 className="font-black text-lg">Mis conjuntos temáticos · {getOutfitCount(profile)}/32</h3><p className="text-xs">Gana el tesoro indicado para vestirlo en cualquier mundo.</p><div className="lea-collection-tabs"><button type="button" aria-pressed={!onlyOwned} onClick={()=>{setOnlyOwned(false)}}>Todos</button><button type="button" aria-pressed={onlyOwned} onClick={()=>{setOnlyOwned(true)}}>Ganados</button></div>
   {outfitWorlds.length===0&&<p className="rounded-xl bg-[#f3e8f8] p-3 text-sm">Tus conjuntos ganados aparecerán aquí.</p>}
   <div className="lea-collection-item-grid lea-outfit-grid">{outfitWorlds.map(w=>{const unlocked=canEquipOutfit(profile,w.id);return <button key={w.id} data-outfit-option={w.id} data-earned={unlocked} aria-pressed={profile.outfitId===w.id} type="button" disabled={!unlocked} onClick={()=>onSelectOutfit(w.id)} className="lea-pet-choice" style={{background:w.palette.soft}}><ThematicCompanion worldId={w.id} companionId={pet.id} outfitId={w.id} decorative reducedMotion/><strong className="text-xs">{w.shortName}</strong><span className="text-[10px] leading-tight">{profile.outfitId===w.id?'✓ Puesto':unlocked?'✓ Ganado': '🔒 Gana: '+getOutfitReward(w.id)?.name}</span></button>})}</div>
   </section>
   </WardrobePanel>
  </>}
 </div>;
};
