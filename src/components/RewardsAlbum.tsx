import { normalizeRewardProgress, starBalance } from '../data/motivation';
import { NextGift,WardrobePanel,PetRoom,Achievements,Stickers } from './MotivationCollection';
import type { RewardProgress } from '../types/lea';
import React,{useState} from 'react';
import {Lock,Check,ChevronLeft,ChevronRight,Gift,Shirt,PawPrint,House,Trophy,BookOpen} from 'lucide-react';
import {ACCESSORIES} from '../art/CompanionArt';
import {ThematicCompanion} from '../art/ThematicCompanion';
import {StarGlyphIcon,CategoryArtIcon} from '../art/CategoryIcons';
import {WorldObjectArt} from '../art/WorldObjectArt';
import {getWorldRewards,TOTAL_CATALOG_REWARDS} from '../data/rewardsCatalog';
import {WORLD_LIST,WORLDS} from '../data/worlds';
import {getPet,canEquipOutfit,getOutfitCount,getOutfitReward} from '../data/pets';
import {PetPicker} from './PetPicker';
import {audioEngine} from '../audio/audioEngine';
import {CompanionAccessoryId,CompanionId,Profile,WorldId} from '../types/lea';

interface Props{profile:Profile;totalStars:number;activeWorldId:WorldId;onSelectCompanion:(id:CompanionId)=>void;onSelectAccessory:(id:CompanionAccessoryId)=>void;onSelectOutfit:(id:'auto'|WorldId)=>void;onRewardProgress:(fn:(p:Profile)=>RewardProgress)=>void;onPreviewWorld:(id:WorldId)=>void}
export const RewardsAlbum:React.FC<Props>=({profile,totalStars,activeWorldId,onSelectCompanion,onSelectAccessory,onSelectOutfit,onPreviewWorld,onRewardProgress})=>{
 const [tab,setTab]=useState<'tesoros'|'vestidor'|'mascotas'|'casita'|'logros'|'estampitas'>('tesoros');
 const [filter,setFilter]=useState<'todos'|'nina'|'nino'>('todos');
 const [worldId,setWorldId]=useState<WorldId>(activeWorldId);
 const [rewardId,setRewardId]=useState<string|null>(null);
 const [outfitPage,setOutfitPage]=useState(0);
 const [onlyOwned,setOnlyOwned]=useState(false);
 const owned=new Set(profile.unlockedRewardIds??[]);
 const pet=getPet(profile.companionId);
 const world=WORLDS[worldId];
 const rewards=getWorldRewards(worldId);
 const worlds=WORLD_LIST.filter(w=>filter==='todos'||w.group===filter);
 const currentIndex=worlds.findIndex(w=>w.id===worldId);
 const chosenReward=rewards.find(r=>r.id===rewardId);
 const outfitWorlds=WORLD_LIST.filter(w=>!onlyOwned||canEquipOutfit(profile,w.id));
 const pageCount=Math.max(1,Math.ceil(outfitWorlds.length/6));
 const page=Math.min(outfitPage,pageCount-1);
 const count=rewards.filter(r=>owned.has(r.id)).length;
 const chooseWorld=(id:WorldId)=>{setWorldId(id);setRewardId(null)};
 const choosePet=(id:CompanionId)=>{onSelectCompanion(id);audioEngine.playSfx('sparkle')};
 return <div className="lea-collection space-y-3 pb-6" data-testid="treasures-redesign">
  <section className="lea-collection-hero" style={{background:'#f7e7c7'}}>
   <div className="lea-hero-art"><CategoryArtIcon kind="gift"/><span className="lea-hero-sparkle">✦</span></div>
   <div className="flex-1"><h2 className="text-xl font-black">Mi colección</h2><p className="text-sm font-bold">{owned.size}/{TOTAL_CATALOG_REWARDS} tesoros</p><div className="flex items-center gap-1 text-sm font-black"><StarGlyphIcon size={20}/>{starBalance(profile)} estrellas disponibles</div></div>
   <div className="w-full lea-progress-track"><i style={{width:Math.min(100,owned.size/TOTAL_CATALOG_REWARDS*100)+'%'}}/></div>
  </section>
  <div className="lea-collection-tabs lea-album-tabs" aria-label="Mi colección">{([{id:'tesoros',label:'Tesoros',Icon:Gift},{id:'vestidor',label:'Vestidor',Icon:Shirt},{id:'mascotas',label:'Mascotas',Icon:PawPrint},{id:'casita',label:'Casita',Icon:House},{id:'logros',label:'Trofeos',Icon:Trophy},{id:'estampitas',label:'Estampitas',Icon:BookOpen}] as const).map(t=><button key={t.id} data-album-tab={t.id} type="button" aria-pressed={tab===t.id} onClick={()=>setTab(t.id)}><t.Icon size={23}/>{t.label}</button>)}</div>
  {tab==='tesoros'&&<NextGift profile={profile} worldId={activeWorldId} onOpen={()=>setTab('vestidor')} onVisitWorld={onPreviewWorld}/>}
  {tab==='tesoros'&&<section className="lea-collection-panel">
   <div className="lea-collection-tabs">{(['todos','nina','nino'] as const).map(g=><button key={g} type="button" aria-pressed={filter===g} onClick={()=>{setFilter(g);const first=WORLD_LIST.find(w=>g==='todos'||w.group===g);if(first&&g!=='todos'&&world.group!==g)chooseWorld(first.id)}}>{g==='todos'?'Todos':g==='nina'?'Fantasía':'Aventuras'}</button>)}</div>
   <div className="lea-world-vitrine" style={{background:world.palette.soft,color:world.palette.ink}}><button type="button" className="lea-collection-small" aria-label="Mundo anterior" onClick={()=>chooseWorld(worlds[(Math.max(0,currentIndex)+worlds.length-1)%worlds.length].id)}><ChevronLeft/></button><div className="flex-1 text-center"><div className="mx-auto w-fit"><WorldObjectArt kind={world.rewardObject} size={72}/></div><h3 className="text-lg font-black leading-tight">{world.name}</h3><span className="text-sm font-bold">{count}/10 conseguidos</span></div><button type="button" className="lea-collection-small" aria-label="Mundo siguiente" onClick={()=>chooseWorld(worlds[(Math.max(0,currentIndex)+1)%worlds.length].id)}><ChevronRight/></button></div>
   <select className="lea-collection-select" aria-label="Elegir colección de mundo" value={worldId} onChange={e=>chooseWorld(e.target.value as WorldId)}>{worlds.map(w=><option key={w.id} value={w.id}>{w.name} ({getWorldRewards(w.id).filter(r=>owned.has(r.id)).length}/10)</option>)}</select>
   <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">{rewards.map(r=><button key={r.id} data-reward-card={r.id} data-earned={owned.has(r.id)} type="button" aria-pressed={rewardId===r.id} onClick={()=>setRewardId(r.id)} className="lea-treasure-tile" style={{background:owned.has(r.id)?world.palette.soft:'#f2eef4'}}><div className={owned.has(r.id)?'':'opacity-50'}><WorldObjectArt kind={r.objectKind} size={60}/></div><strong className="text-xs leading-tight">{r.name}</strong><span className="flex gap-1 items-center text-[10px] font-bold">{owned.has(r.id)?<><Check size={12}/> Ganado</>:<><Lock size={12}/> Por descubrir</>}</span></button>)}</div>
   {chosenReward&&<div className="rounded-2xl bg-[#f6ebd3] p-3 text-sm"><strong>{chosenReward.name}</strong><p className="text-xs mt-1">{owned.has(chosenReward.id)?'¡Ya es parte de tu colección!':chosenReward.unlockHint}</p>{owned.has(chosenReward.id)&&getOutfitReward(worldId)?.id===chosenReward.id&&<button className="lea-collection-secondary mt-2 w-full" type="button" onClick={()=>{onSelectOutfit(worldId);setTab('vestidor')}}>Probar el conjunto ganado</button>}</div>}
  </section>}
  {tab==='mascotas'&&<PetPicker selected={profile.companionId} group={profile.genderPref} onSelect={choosePet}/>}
  {tab==='casita'&&<PetRoom profile={profile} worldId={activeWorldId} update={onRewardProgress}/>}
  {tab==='logros'&&<Achievements profile={profile}/>}
  {tab==='estampitas'&&<Stickers profile={profile}/>}
  {tab==='vestidor'&&<>
   <section className="lea-collection-panel lea-live-dressing" style={{background:pet.bg}}>
    <div className="lea-dressing-preview"><div className="lea-dressing-mirror"><ThematicCompanion worldId={activeWorldId} companionId={pet.id} accessory={profile.accessoryId} outfitId={profile.outfitId} wardrobe={profile.rewardProgress?.wardrobe} personalized={profile.rewardProgress?.customWardrobe} mood="happy" reducedMotion={profile.accessibility.reducedMotion}/></div><div><h3 className="text-lg font-black">{pet.name}</h3><p className="text-xs font-bold">{profile.rewardProgress?.customWardrobe?'Mi ropa personalizada':profile.outfitId&&profile.outfitId!=='auto'?WORLDS[profile.outfitId].shortName:'Ropa del mundo actual'}</p><span className="text-xs">{getOutfitCount(profile)}/32 conjuntos ganados</span></div></div>
    <div className="grid grid-cols-2 gap-2"><button type="button" className="lea-collection-secondary" aria-pressed={Boolean(profile.rewardProgress?.customWardrobe)} onClick={()=>onRewardProgress(p=>({...normalizeRewardProgress(p),customWardrobe:true}))}>Mi ropa</button><button type="button" data-outfit-option="auto" aria-pressed={!profile.outfitId||profile.outfitId==='auto'} className="lea-collection-secondary w-full" onClick={()=>onSelectOutfit('auto')}>Ropa del mundo {(!profile.rewardProgress?.customWardrobe&&(!profile.outfitId||profile.outfitId==='auto'))?'✓':''}</button></div>
   </section>
   <WardrobePanel profile={profile} worldId={activeWorldId} update={onRewardProgress} onVisitWorld={onPreviewWorld}/>
   <details className="lea-collection-panel"><summary className="font-black text-lg cursor-pointer">Mis conjuntos temáticos</summary><p className="text-xs">Gana el tesoro indicado para vestirlo en cualquier mundo.</p><div className="lea-collection-tabs"><button type="button" aria-pressed={!onlyOwned} onClick={()=>{setOnlyOwned(false);setOutfitPage(0)}}>Todos</button><button type="button" aria-pressed={onlyOwned} onClick={()=>{setOnlyOwned(true);setOutfitPage(0)}}>Ganados</button></div>
   {outfitWorlds.length===0&&<p className="rounded-xl bg-[#f3e8f8] p-3 text-sm">Tus conjuntos ganados aparecerán aquí.</p>}
   <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{outfitWorlds.slice(page*6,page*6+6).map(w=>{const unlocked=canEquipOutfit(profile,w.id);return <button key={w.id} data-outfit-option={w.id} data-earned={unlocked} aria-pressed={profile.outfitId===w.id} type="button" disabled={!unlocked} onClick={()=>onSelectOutfit(w.id)} className="lea-pet-choice" style={{background:w.palette.soft}}><ThematicCompanion worldId={w.id} companionId={pet.id} outfitId={w.id} decorative reducedMotion/><strong className="text-xs">{w.shortName}</strong><span className="text-[10px] leading-tight">{profile.outfitId===w.id?'✓ Puesto':unlocked?'✓ Ganado': '🔒 Gana: '+getOutfitReward(w.id)?.name}</span></button>})}</div>
   <div className="flex items-center justify-between"><button className="lea-collection-small" type="button" disabled={page===0} onClick={()=>setOutfitPage(page-1)} aria-label="Conjuntos anteriores"><ChevronLeft/></button><span className="text-xs font-bold">{page+1}/{pageCount}</span><button className="lea-collection-small" type="button" disabled={page>=pageCount-1} onClick={()=>setOutfitPage(page+1)} aria-label="Más conjuntos"><ChevronRight/></button></div></details>
  </>}
 </div>;
};
