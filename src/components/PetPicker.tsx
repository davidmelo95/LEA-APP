import React,{useState} from 'react';
import { PETS, getPet } from '../data/pets';
import { CompanionId, Profile } from '../types/lea';
import { ThematicCompanion } from '../art/ThematicCompanion';
export const PetPicker:React.FC<{selected:CompanionId;onSelect:(id:CompanionId)=>void;group?:Profile['genderPref']}>=({selected,onSelect,group})=>{
 const [filter,setFilter]=useState<'nina'|'nino'>(group==='nino'?'nino':group==='nina'?'nina':getPet(selected).group);
 return <section className="lea-collection-panel" data-testid="pet-picker">
 <h3 className="text-lg font-black">Elige tu mascota</h3>
 <div className="lea-collection-tabs">{(['nina','nino'] as const).map(g=><button key={g} type="button" aria-pressed={filter===g} onClick={()=>setFilter(g)}>{g==='nina'?'Niña':'Niño'}</button>)}</div>
 <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{PETS.filter(p=>p.group===filter).map(p=><button type="button" key={p.id} data-avatar-option={p.id} aria-pressed={selected===p.id} onClick={()=>onSelect(p.id)} className="lea-pet-choice" style={{background:p.bg}}><ThematicCompanion worldId="hadas" companionId={p.id} decorative reducedMotion mood={selected===p.id?'happy':'idle'}/><strong>{p.name}</strong><span className="text-xs">{p.animal}</span>{selected===p.id&&<span className="text-xs font-bold">✓ Elegido</span>}</button>)}</div>
 </section>;
};
