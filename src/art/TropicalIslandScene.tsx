import React,{useId} from 'react';
import {WorldObjectArt} from './WorldObjectArt';
import type {WorldObjectKind} from '../types/lea';

/** Original tropical storybook island; same landmarks and palette in both
 * orientations. Width expands the shoreline and foliage, never scales actors. */
const Palm=({x,y,s=1,flip=false}:{x:number;y:number;s?:number;flip?:boolean})=><g transform={`translate(${x} ${y}) scale(${flip?-s:s} ${s})`}>
 <path d="M-12 0Q-3-61 20-146L34-143Q9-61 8 0Z" fill="#ab8167" stroke="#98755f" strokeWidth="1.4"/>
 {[0,1,2,3,4].map(i=><path key={i} d={`M${-8+i*5} ${-15-i*24}Q${i*5} ${-6-i*24} ${11+i*4} ${-18-i*24}`} fill="none" stroke="#c7a184" strokeWidth="2.8"/>)}
 <g transform="translate(25 -144)">
 <path d="M0 0Q-48-70-100-24Q-55-33-18 11Q-53-14-85 22Q-40 13-8 19Q-14-18 0 0Z" fill="#719d81"/>
 <path d="M0 0Q26-77 78-47Q33-37 9 14Q49-22 90 14Q42 0 16 20Q40 23 59 54Q21 31 4 22Z" fill="#7fac81"/>
 <path d="M0 0Q-27-60 12-77Q31-35 9 1Z" fill="#a8c78c"/>
 <path d="M0 1Q-49-44-89-22M8 1Q43-42 76-45M12 18Q53 1 84 13" stroke="#c4d397" strokeWidth="2" fill="none" opacity=".7"/>
 <g fill="#c39a68" stroke="#9e7956" strokeWidth="1"><circle cx="3" cy="13" r="10"/><circle cx="15" cy="15" r="9"/><circle cx="9" cy="24" r="8"/></g></g></g>;
const Hut=({x,y,s=1}:{x:number;y:number;s?:number})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 <ellipse cx="0" cy="8" rx="77" ry="14" fill="#8a9881" opacity=".26"/>
 <path d="M-52-14V14M52-14V14" stroke="#9d795c" strokeWidth="9" strokeLinecap="round"/>
 <rect x="-60" y="-110" width="120" height="103" rx="8" fill="#c79970" stroke="#9d795c" strokeWidth="2"/>
 <path d="M-62-87H62M-62-61H62M-62-35H62" stroke="#b58761" strokeWidth="2"/>
 <path d="M-76-106Q-56-166 0-176Q56-166 76-106Q65-91 53-102Q41-91 30-102Q15-92 0-101Q-15-91-30-102Q-45-91-57-102Q-68-93-76-106Z" fill="#e6b86d" stroke="#c69a63" strokeWidth="2"/>
 {[-45,-20,0,20,45].map((x,i)=><path key={i} d={`M0 -172Q${x*.55} -144 ${x} -104`} stroke="#f8d99b" strokeWidth="2.5" fill="none" opacity=".75"/>)}
 <path d="M-17-8V-56Q0-79 17-56V-8Z" fill="#8d6755"/>
 {[-40,40].map(a=><g key={a}><rect x={a-11} y="-76" width="22" height="29" rx="4" fill="#f6de9a" stroke="#997659" strokeWidth="3"/><path d={`M${a} -76V-47M${a-11} -61H${a+11}`} stroke="#997659" strokeWidth="2"/><path d={`M${a} -104V-93`} stroke="#9d795c" strokeWidth="2"/><circle cx={a} cy="-86" r="8" fill="#fff1bd" stroke="#bf9e67" strokeWidth="1.5"/></g>)}
 <path d="M-65-12H65M-64-35V-12M-26-35V-12M26-35V-12M64-35V-12" stroke="#9d795c" strokeWidth="5" strokeLinecap="round"/>
 <path d="M-27-10L-42 18H42L27-10Z" fill="#b48a66"/><path d="M-32 1H32M-38 12H38" stroke="#e2bc92" strokeWidth="3"/>
 {[-44,-22,0,22,44].map((x,i)=><g key={i} transform={`translate(${x} -108)`}><circle r="7" fill={i%2?'#f3ca85':'#e8a0a7'}/><circle r="3" fill="#ffecb6"/></g>)}
 </g>;
const Flower=({x,y,s=1,c='#e9a0b2'}:{x:number;y:number;s?:number;c?:string})=><g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 20Q-31 5-37-15Q-10-21 0 2Q12-24 37-13Q25 10 0 20Z" fill="#7fae89"/>{Array.from({length:5},(_,i)=><ellipse key={i} cy="-12" rx="12" ry="19" transform={`rotate(${i*72})`} fill={c} stroke="#bd8493" strokeWidth=".7"/>)}<circle r="8" fill="#f5ce83"/><path d="M0 0L12-15" stroke="#eab96c" strokeWidth="3" strokeLinecap="round"/><circle cx="12" cy="-15" r="3" fill="#fff0c0"/></g>;
const Prop=({kind,x,y,size,motion}:{kind:WorldObjectKind;x:number;y:number;size:number;motion?:string})=><g data-island-prop={kind} transform={`translate(${x-size/2} ${y-size/2})`}><g className={motion?'lea-scenery-'+motion:undefined}><WorldObjectArt kind={kind} size={size}/></g></g>;
export function TropicalIslandScene({aspect,portrait,embedded=false}:{aspect:number;portrait:boolean;embedded?:boolean}){
 const width=portrait?Math.max(1,690*aspect):Math.max(690,690*aspect),height=690,c=width/2;
 const id=useId().replace(/:/g,'');
 const shore=`M0 470Q${width*.22} 420 ${c} 482T${width} 458V690H0Z`;
 return <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet" width={embedded?width:undefined} height={embedded?height:undefined} className={embedded?undefined:"absolute inset-0 block h-full w-full"} data-island-scene={portrait?'portrait':'landscape'} data-landscape-medium={portrait?undefined:'vector'} data-world-panorama={portrait?undefined:'reinoDragones'} data-panorama-width={portrait?undefined:width}>
 <defs><linearGradient id={id+'sky'} x2="0" y2="1"><stop stopColor="#bdb4ec"/><stop offset=".58" stopColor="#f5c8d4"/><stop offset="1" stopColor="#f7dfa9"/></linearGradient><linearGradient id={id+'sea'} x2="0" y2="1"><stop stopColor="#65c1cf"/><stop offset="1" stopColor="#a5e1db"/></linearGradient><linearGradient id={id+'sand'} x2="0" y2="1"><stop stopColor="#f8d7b0"/><stop offset="1" stopColor="#f3c5a7"/></linearGradient></defs>
 <rect width={width} height={height} fill={`url(#${id}sky)`}/>
 <circle cx={width*.75} cy="167" r="53" fill="#fff2b5" opacity=".9"/>
 <g fill="none" opacity=".38" strokeWidth="9">{['#efb3bd','#f6d298','#c4dbbf','#a6cbe5'].map((color,i)=><path key={i} d={`M${c-170-i*11} 225A${245+i*11} ${184+i*11} 0 0 1 ${c+320+i*11} 225`} stroke={color}/>)}</g>
 {Array.from({length:portrait?3:Math.min(12,Math.ceil(width/105))},(_,i)=><g key={i} transform={`translate(${(i*137+37)%width} ${36+(i*51)%170})`} opacity=".77"><ellipse rx="28" ry="12" fill="#ffe7e5"/><circle cx="-9" cy="-8" r="14" fill="#ffe7e5"/><circle cx="10" cy="-5" r="17" fill="#ffe7e5"/></g>)}
 <path d={`M0 299Q${width*.12} 230 ${width*.25} 265L${c-68} 232 ${c-14} 118 ${c+22} 121 ${c+88} 248Q${width*.8} 220 ${width} 296V374H0Z`} fill="#91b1a5"/>
 <path d={`M${c-14} 118H${c+22}L${c+32} 147 ${c+12} 140 ${c+3} 151 ${c-18} 139Z`} fill="#d59d91"/>
 <g className="lea-scenery-breathe" fill="#f4c9c9" opacity=".75"><circle cx={c+7} cy="99" r="17"/><circle cx={c+18} cy="78" r="23"/><ellipse cx={c+41} cy="62" rx="28" ry="17"/></g>
 <path d={`M0 329Q${width*.12} 269 ${width*.28} 311T${width*.54} 300T${width*.8} 292T${width} 311V410H0Z`} fill="#7eaf98"/>
 <path d={`M0 373Q${width*.2} 315 ${width*.34} 351T${width*.6} 340T${width} 353V430H0Z`} fill="#9ac2a5"/>
 <g transform={`translate(${c+70} 278)`}><path d="M-30 0Q-12 36-18 91Q0 113 29 98Q13 60 22 0Z" fill="#d0edf1"/><path d="M-19 0Q-5 35-10 95M6 0Q0 44 12 94" stroke="#f3fffc" strokeWidth="5" opacity=".8"/><ellipse cy="101" rx="37" ry="13" fill="#e5f4f0"/></g>
 <rect y="365" width={width} height="325" fill={`url(#${id}sea)`}/>
 {[382,407,438,458,481].map((y,i)=><path key={i} d={`M0 ${y}Q${width*.12} ${y-11} ${width*.25} ${y}T${width*.5} ${y}T${width*.75} ${y}T${width} ${y}`} fill="none" stroke={i%2?'#e6f4ee':'#c1ebe6'} strokeWidth={2+i*.6} opacity=".82"/>)}
 <path d={shore} fill={`url(#${id}sand)`} stroke="#fff1d6" strokeWidth="7"/>
 <path d={`M0 487Q${width*.22} 437 ${c} 499T${width} 475`} stroke="#e9bfa2" strokeWidth="3" opacity=".6" fill="none"/>
 <Hut x={portrait?width*.24:width*.20} y={portrait?390:440} s={portrait?.65:1}/>{!portrait&&<Hut x={width*.31} y={347} s={.5}/>}
 <Palm x={portrait?width*.08:width*.08} y={portrait?450:500} s={portrait?.94:1.55}/>{!portrait&&<Palm x={width*.92} y={550} s={1.65} flip/>}
 {!portrait&&<><Palm x={width*.85} y={347} s={.85} flip/><Hut x={width*.85} y={388} s={.58}/><Palm x={width*.31} y={321} s={.62}/></>}
 <Prop kind="barcoVela" x={width*(portrait?.76:.72)} y={portrait?415:403} size={portrait?74:126} motion="breathe"/>
 <Prop kind="tablaSurf" x={width*(portrait?.10:.145)} y={portrait?478:482} size={portrait?55:105}/>
 <Prop kind="concha" x={width*.84} y={portrait?633:640} size={portrait?41:63}/>
 {!portrait&&<><Prop kind="ukelele" x={width*.88} y={586} size={86}/><Prop kind="cocoIsla" x={width*.17} y={627} size={71}/><Prop kind="estrellaMar" x={width*.72} y={655} size={50}/><Prop kind="ramoIsla" x={width*.075} y={650} size={69}/></>}
 <g opacity=".95">{Array.from({length:portrait?3:8},(_,i)=>{const left=i%2===0;return <Flower key={i} x={left?(i*29)%88:width-(i*31)%88} y={i<4?25+(i*9)%45:645+(i*9)%50} s={.64+(i%3)*.18} c={i%3===0?'#f2c389':'#e7a0b1'}/>})}</g>
 {!portrait&&<><path d={`M${width*.57} 6Q${width*.77} 83 ${width} 12`} stroke="#ae8d79" fill="none" strokeWidth="2.5"/>{Array.from({length:portrait?4:7},(_,i)=>{const x=width*.59+i*(width*.38)/(portrait?4:7),y=16+Math.sin((i+1)*Math.PI/(portrait?5:8))*29;return <g key={i} transform={`translate(${x} ${y}) rotate(${i%2?9:-8})`}><path d="M-10 0H15L3 30Z" fill={['#e9a1ad','#ebc879','#90c9c5'][i%3]}/><circle cx="3" cy="9" r="3" fill="#fff1d4"/></g>})}</>}
 </svg>
}
