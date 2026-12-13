import React from 'react';
import type {Furniture} from '../data/motivation';
import {WorldObjectArt} from './WorldObjectArt';
import {WORLDS} from '../data/worlds';
const FurnitureBase:React.FC<{item:Furniture}>=({item})=>{
 const c=item.color||'#bca6d3',d='#796982',a='#fff1d7',w=WORLDS[item.world];
 switch(item.slot){
 case 'bed':return <g stroke={d} strokeWidth="1.5"><rect x="7" y="14" width="17" height="57" rx="6" fill={c}/><rect x="12" y="35" width="80" height="35" rx="10" fill="#f5e9da"/><rect x="25" y="39" width="60" height="29" rx="7" fill={c}/><rect x="15" y="39" width="22" height="21" rx="5" fill={a}/><path d="M43 40V68M64 40V68" stroke="#fff8e9" opacity=".65"/><path d="M12 70V80M86 70V80" strokeWidth="5" strokeLinecap="round"/></g>;
 case 'rug':return <g><ellipse cx="50" cy="52" rx="46" ry="27" fill={c} stroke={d} strokeWidth="1.5"/><ellipse cx="50" cy="52" rx="36" ry="19" fill="none" stroke={a} strokeWidth="3"/><path d="M50 36L65 52 50 68 35 52Z" fill={a}/></g>;
 case 'window':return <g stroke={d} strokeWidth="2"><rect x="16" y="8" width="68" height="75" rx="15" fill="#fff8e8"/><rect x="23" y="15" width="54" height="61" rx="10" fill={w.palette.sky}/><circle cx="62" cy="31" r="9" fill="#f7d897" stroke="none"/><path d="M23 60Q42 37 56 60T77 56V76H23Z" fill={w.palette.hills[1]} stroke="none"/><path d="M50 16V76M23 47H77" stroke="#fff8e8" strokeWidth="4"/><path d="M16 13Q40 25 25 79H13V13ZM84 13Q60 25 75 79H87V13Z" fill={c}/></g>;
 case 'plant':return <g><path d="M50 65V18M50 49Q23 45 23 22Q45 21 50 42M50 37Q77 35 77 12Q53 10 50 37M50 59Q78 56 83 38Q58 32 50 59" fill="#92b8a0" stroke="#6e9b86" strokeWidth="2"/><path d="M28 62H72L65 88H35Z" fill={c} stroke={d} strokeWidth="1.5"/><rect x="25" y="58" width="50" height="8" rx="3" fill={c}/></g>;
 case 'shelf':return <g stroke={d} strokeWidth="1.5"><rect x="9" y="12" width="82" height="73" rx="6" fill={c}/><rect x="17" y="20" width="66" height="56" rx="3" fill="#fff3e2"/><path d="M17 49H83" stroke={c} strokeWidth="6"/>{[0,1,2,3].map(i=><rect key={i} x={23+i*12} y={25+i%2*5} width="9" height={20-i%2*5} rx="2" fill={['#9cbdb0','#dfabbf','#e4c284','#b4a2d4'][i]}/>)}<rect x="26" y="55" width="46" height="18" rx="4" fill={c}/></g>;
 case 'lamp':return <g stroke={d} strokeWidth="1.7"><path d="M50 43V80" strokeWidth="5"/><ellipse cx="50" cy="83" rx="20" ry="5" fill={c}/><path d="M34 13H66L81 47H19Z" fill={c}/><path d="M23 42H77" stroke="#fff5df" strokeWidth="4"/><ellipse cx="50" cy="49" rx="18" ry="4" fill="#ffe5a4" stroke="none"/></g>;
 case 'toy':return <g><rect x="12" y="48" width="76" height="34" rx="9" fill={c} stroke={d} strokeWidth="1.5"/><path d="M12 52H88" stroke="#fff2d8" strokeWidth="5"/><g transform="translate(23 2)"><WorldObjectArt kind={item.motif??w.rewardObject} size={54}/></g><circle cx="50" cy="62" r="5" fill="#e5bd6d"/></g>;
 default:return <g><rect x="12" y="8" width="76" height="78" rx="8" fill={c} stroke={d} strokeWidth="2"/><rect x="20" y="16" width="60" height="62" rx="4" fill="#fff8e8"/><g transform="translate(24 19)"><WorldObjectArt kind={item.motif??w.rewardObject} size={52}/></g></g>;
 }
};
export const FurnitureArt:React.FC<{item:Furniture}>=({item})=><g><FurnitureBase item={item}/>{item.motif&&item.slot!=='toy'&&item.slot!=='wall'&&<g transform='translate(39 47)'><WorldObjectArt kind={item.motif} size={23}/></g>}</g>;
export const FurnitureIcon:React.FC<{item:Furniture}>=({item})=><svg viewBox="0 0 100 100" width="76" height="76" aria-hidden="true"><FurnitureArt item={item}/></svg>;
