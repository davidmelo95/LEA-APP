import React from 'react';
import { WorldId, WorldRotationSettings } from '../types/lea';
import { WORLD_LIST, WORLDS } from '../data/worlds';
import { changeWorldPreference, getEligibleWorlds } from '../engine/worldRotation';
import { WorldObjectArt } from '../art/WorldObjectArt';

export const WorldPreferences:React.FC<{settings:WorldRotationSettings;onChange:(s:WorldRotationSettings)=>void}>=({settings,onChange})=>{
 const eligible=getEligibleWorlds(settings);
 const groups=[{id:'nina',label:'Niña · Fantasía'},{id:'nino',label:'Niño · Aventuras'},{id:'todas',label:'Todos'},{id:'personalizado',label:'Elegir mis mundos'}] as const;
 const pick=(id:WorldId)=>{
  const selected=settings.customSelected.includes(id)&&!settings.excluded.includes(id);
  if(selected&&settings.customSelected.length===1)return;
  onChange({...settings,preference:'personalizado',autoRotate:true,fixedWorldId:null,customSelected:selected?settings.customSelected.filter(w=>w!==id):[...new Set([...settings.customSelected,id])],excluded:settings.excluded.filter(w=>w!==id)});
 };
 return <div className="lea-world-prefs space-y-2 text-[#332740]" data-testid="world-preferences">
  <p className="text-sm font-bold">¿Qué mundos quieres visitar?</p>
  <div className="lea-world-pref-grid grid grid-cols-2 gap-2">{groups.map(g=><button key={g.id} type="button" data-world-preference={g.id} aria-pressed={settings.preference===g.id} onClick={()=>onChange(changeWorldPreference(settings,g.id))} className="min-h-10 rounded-xl border-2 px-2 py-1.5 text-xs font-bold leading-tight" style={{background:settings.preference===g.id?'#e9ddf8':'#fff',borderColor:settings.preference===g.id?'#8061a8':'#e4dfea'}}>{g.label}{settings.preference===g.id?' ✓':''}</button>)}</div>
  <p className="text-xs font-semibold">{eligible.length} mundos disponibles. Se cambia de mundo al comenzar otra sesión.</p>
  {settings.preference==='personalizado'&&<><div className="flex gap-2"><button type="button" className="min-h-9 rounded-xl bg-[#e9ddf8] px-3 text-xs font-bold" onClick={()=>onChange({...settings,customSelected:WORLD_LIST.map(w=>w.id),excluded:[],autoRotate:true,fixedWorldId:null})}>Todos</button><button type="button" className="min-h-9 rounded-xl bg-[#eeeaf2] px-3 text-xs font-bold" onClick={()=>onChange({...settings,customSelected:[eligible[0]],excluded:[],autoRotate:true,fixedWorldId:null})}>Dejar uno y elegir</button></div><div className="lea-world-select-grid grid grid-cols-2 gap-2">{WORLD_LIST.map(w=><button key={w.id} type="button" data-world-select={w.id} aria-pressed={settings.customSelected.includes(w.id)&&!settings.excluded.includes(w.id)} onClick={()=>pick(w.id)} className="flex min-h-11 items-center gap-1.5 rounded-xl border-2 bg-white px-2 py-1.5 text-left text-xs font-bold" style={{borderColor:settings.customSelected.includes(w.id)&&!settings.excluded.includes(w.id)?'#7fa58e':'#e5e0e8'}}><WorldObjectArt kind={w.rewardObject} size={28}/><span className="min-w-0 flex-1 truncate">{w.shortName}</span><span>{settings.customSelected.includes(w.id)&&!settings.excluded.includes(w.id)?'✓':'+'}</span></button>)}</div></>}
  <label className="lea-world-rotate-row flex min-h-10 items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold">Rotación automática<input type="checkbox" checked={settings.autoRotate} onChange={e=>onChange({...settings,autoRotate:e.target.checked,fixedWorldId:e.target.checked?null:eligible[0]})} className="h-4 w-4 accent-[#8061a8]"/></label>
  {!settings.autoRotate&&<select aria-label="Mundo fijo" value={settings.fixedWorldId&&eligible.includes(settings.fixedWorldId)?settings.fixedWorldId:eligible[0]} onChange={e=>onChange({...settings,fixedWorldId:e.target.value as WorldId})} className="w-full rounded-xl border bg-white p-2 text-xs font-bold">{eligible.map(id=><option key={id} value={id}>{WORLDS[id].name}</option>)}</select>}
 </div>;
};
