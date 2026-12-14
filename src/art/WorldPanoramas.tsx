import React, {useId} from 'react';
import type {WorldId,WorldObjectKind,WorldTheme} from '../types/lea';
import {WorldObjectArt} from './WorldObjectArt';

/** Panoramas are new compositions, not stretched portrait images. The approved
 * 390×690 scene is placed at uniform scale; the two flanks are drawn in world
 * coordinates with a matching horizon, themed scenery and living props. */
type SceneKind='wood'|'sea'|'underwater'|'ice'|'ballroom'|'library'|'city'|'space'|'workshop'|'stadium'|'desert'|'mountain'|'pond'|'platform';
type Plan={kind:SceneKind; sky?:string; far?:string; mid?:string; near?:string; props:[WorldObjectKind,WorldObjectKind,WorldObjectKind,WorldObjectKind]};
export const PANORAMA_PLANS:Record<WorldId,Plan>={
 hadas:{kind:'wood',props:['hadaAzul','hongoBosque','hadaVerde','florMagica']},
 sirenas:{kind:'underwater',sky:'#a4d4db',far:'#91bfb9',mid:'#86b1b0',near:'#d9ccb3',props:['pezRayado','coral','pezGlobo','caballitoMar']},
 hielo:{kind:'ice',sky:'#dcebf7',far:'#b8cce3',mid:'#c4deef',near:'#e9f5fc',props:['copo','cristal','munecoNieve','gemaAzul']},
 guerreraDragon:{kind:'mountain',props:['farolChino','abanico','farolChino','florMagica']},
 bosque:{kind:'wood',props:['conejitoBosque','manzana','cervatillo','hongoBosque']},
 baile:{kind:'ballroom',sky:'#f4e6ee',far:'#d9c4e1',near:'#ead9ce',props:['coronaHielo','florMagica','espejoHielo','perla']},
 biblioteca:{kind:'library',sky:'#e3d0b7',near:'#c6ac92',props:['velaViva','libroMagico','teteraViva','rosaRoja']},
 luciernagas:{kind:'wood',sky:'#c9bbd9',far:'#a4bdab',mid:'#89ad9b',near:'#8ba68b',props:['lamparaFlotante','camaleonVerde','luciernaga','florSolar']},
 suenos:{kind:'wood',props:['rosaRoja','nubeSuave','mariposa','florMagica']},
 milEstrellas:{kind:'desert',sky:'#6c719c',far:'#bc9e94',mid:'#bba08d',near:'#d9c3a6',props:['alfombra','lamparaDeseos','estrellaDeseo','farol']},
 oceano:{kind:'sea',sky:'#c3e1e8',far:'#a9c6b6',mid:'#87c6d0',near:'#ead4b0',props:['florTropical','barcoVela','olaMar','concha']},
 arquera:{kind:'wood',props:['arco','cervatillo','diana','manzana']},
 deseos:{kind:'pond',sky:'#d3dcc9',far:'#9fc2b3',mid:'#92c5c5',near:'#a0be8d',props:['luciernaga','nenufarRosa','ranaVerde','nenufar']},
 reinoDragones:{kind:'sea',sky:'#c8b9e8',far:'#9dbfa6',mid:'#8bd6d7',near:'#f0cfaa',props:['tablaSurf','ramoIsla','ukelele','florTropical']},
 heroes:{kind:'city',sky:'#d9a8b5',far:'#c5b5c8',mid:'#a0a9c4',near:'#8b9dbb',props:['planeador','auto','arana','telarana']},
 trueno:{kind:'mountain',sky:'#8599b4',far:'#a8b5c2',mid:'#7f9a9e',near:'#8da29a',props:['rayo','martillo','cascoNordico','escudo']},
 estrellasGuardianes:{kind:'space',sky:'#777fae',far:'#a69cca',mid:'#96b5ce',near:'#777fae',props:['planeta','satelite','cohete','estrellaFugaz']},
 detectives:{kind:'city',sky:'#596b99',far:'#7183a5',mid:'#596b8f',near:'#465a7c',props:['murcielago','cartaPoker','murcielago','farol']},
 legendarios:{kind:'city',sky:'#b4d8e9',far:'#c5b5c8',mid:'#a0a9c4',near:'#8b9dbb',props:['heroeVolador','auto','capa','escudo']},
 velocidad:{kind:'stadium',props:['banderaMeta','auto','medalla','engraje']},
 robots:{kind:'workshop',sky:'#b7ccd7',near:'#98aeb7',props:['armaduraRobot','bateria','engraje','satelite']},
 plataformas:{kind:'platform',sky:'#c2e0ec',far:'#b2cf9c',mid:'#95bb8d',near:'#c1a17a',props:['estrellaPlat','tuberiaVerde','moneda','hongoPlat']},
 campeones:{kind:'stadium',sky:'#d7eee5',far:'#dfd2bc',mid:'#8ebc9e',near:'#a8c99c',props:['banderin','medalla','copaCampeon','florPlat']},
 espacio:{kind:'space',sky:'#777fae',far:'#a5a1cd',props:['planeta','cohete','satelite','estrellaFugaz']},
 juguetes:{kind:'workshop',sky:'#efe1ca',near:'#d7bb9b',props:['cometaJuguete','trenJuguete','ositoJuguete','bloque']},
 dinosaurios:{kind:'mountain',sky:'#c9dedb',far:'#9d9b90',mid:'#a0bd97',near:'#83a887',props:['pterosaurio','triceratops','estegosaurio','huevoDino']},
 monstruos:{kind:'workshop',sky:'#c9bedc',near:'#98aeb7',props:['monstruoAmigo','puertaMagica','bateria','engraje']},
 submarinos:{kind:'underwater',props:['pez','coral','caballitoMar','concha']},
 construccion:{kind:'workshop',sky:'#d7e1df',near:'#c7b49c',props:['gruaObra','camion','excavadora','conoObra']},
 ninja:{kind:'stadium',sky:'#c9e3ee',far:'#b1c5c0',mid:'#8fb999',near:'#9bc5a4',props:['banderin','balonCampeon','copaCampeon','medalla']},
 caballeros:{kind:'mountain',sky:'#b6c9cf',far:'#99b29c',mid:'#80a58f',near:'#80a58f',props:['dragonAmigo','caballo','caballeroAmigo','escudo']},
 criaturas:{kind:'wood',props:['hadaAzul','unicornio','dragonAmigo','florMagica']}
};

export function panoramaWidth(aspect:number){return Math.max(690,690*(Number.isFinite(aspect)&&aspect>0?aspect:16/9));}
const Tree=({x,y,s=1,c='#8db497',palm=false}:{x:number;y:number;s?:number;c?:string;palm?:boolean})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 {palm?<><path d="M-10 0Q-4-63 24-134L38-130Q13-58 7 0Z" fill="#a3876e"/>{[-62,-36,-8,23,53].map((a,i)=><path key={i} transform={`translate(30 -132) rotate(${a})`} d="M0 0Q-66-38-92 15Q-41-7 0 0Z" fill={i%2?c:'#7cae8d'}/>)}</>:<><path d="M-7 0Q-6-62-5-111H8Q2-55 8 0Z" fill="#a28a75"/><path d="M0-42L-32-76M3-62L29-91" stroke="#a28a75" strokeWidth="7" strokeLinecap="round"/><g fill={c}><ellipse cy="-104" rx="49" ry="42"/><ellipse cx="-32" cy="-84" rx="29" ry="31"/><ellipse cx="32" cy="-89" rx="33" ry="31"/><ellipse cx="5" cy="-135" rx="31" ry="24"/></g><ellipse cx="-15" cy="-115" rx="21" ry="14" fill="#e4edbd" opacity=".24"/></>}
 </g>;
const Shelf=({x,y,s=1}:{x:number;y:number;s?:number})=><g transform={`translate(${x} ${y}) scale(${s})`}><rect width="116" height="370" rx="8" fill="#a88b73"/>{Array.from({length:5},(_,r)=><g key={r} transform={`translate(8 ${10+r*70})`}><rect width="100" height="60" rx="3" fill="#d3bba0"/>{Array.from({length:7},(_,j)=><rect key={j} x={6+j*13} y={10+(j%3)*5} width="10" height={47-(j%3)*5} rx="2" fill={['#c79ebc','#8bb6cf','#e0ba80','#9cb99b'][((j+r)%4)]}/>)}</g>)}</g>;
const Window=({x,y}:{x:number;y:number})=><g transform={`translate(${x} ${y})`}><path d="M0 245V50Q42-40 84 50V245Z" fill="#c9deed" stroke="#c4a7ca" strokeWidth="6"/><path d="M42 4V245M0 119H84" stroke="#f8f3f9" strokeWidth="3"/><path d="M4 148Q43 114 80 148V242H4Z" fill="#b7cbbb"/><path d="M-6 4Q29 37 5 169L-12 192V4ZM90 4Q55 37 79 169L96 192V4Z" fill="#d5a8be"/></g>;
const CityBuilding=({x,y,w,h,c}:{x:number;y:number;w:number;h:number;c:string})=><g transform={`translate(${x} ${y-h})`}><rect width={w} height={h} rx="3" fill={c}/><rect x={4} y={4} width={w-8} height={4} rx="2" fill="#fff" opacity=".3"/>{Array.from({length:Math.max(1,Math.floor(h/25)-1)},(_,r)=><g key={r}>{Array.from({length:Math.floor(w/17)},(_,j)=><rect key={j} x={7+j*17} y={14+r*24} width="8" height="12" rx="2" fill={(r+j)%3===0?'#f4d79e':'#e7edf5'} opacity=".67"/>)}</g>)}</g>;
const SideProp=({kind,x,y,size,delay,animated=false}:{kind:WorldObjectKind;x:number;y:number;size:number;delay:number;animated?:boolean})=><g transform={`translate(${x-size/2} ${y-size/2})`}><g className={animated?'lea-scenery-breathe':undefined} style={{animationDelay:`-${delay}s`}}><WorldObjectArt kind={kind} size={size}/></g></g>;
function SideTerrain({world,width}:{world:WorldTheme;width:number}){
 const p=PANORAMA_PLANS[world.id],h=world.palette.hills;
 const sky=p.sky??world.palette.sky,far=p.far??h[0],mid=p.mid??h[1],near=p.near??h[2];
 const flank=(width-390)/2;
 const sides=[{origin:0,sign:1},{origin:width,sign:-1}];
 const pts=(spacing:number)=>Array.from({length:Math.max(2,Math.ceil(flank/spacing))},(_,i)=>(i+.5)*flank/Math.max(2,Math.ceil(flank/spacing)));
 const horizon=(y:number,amp:number)=>`M0 ${y}Q${width*.125} ${y-amp} ${width*.25} ${y}T${width*.5} ${y}T${width*.75} ${y}T${width} ${y}V690H0Z`;
 return <g data-panorama-extensions={world.id}>
 <rect width={width} height="690" fill={sky}/>
 {p.kind==='ballroom'?<>
   <path d={`M0 0H${width}V78Q${width/2} 44 0 78Z`} fill={far}/><rect y="410" width={width} height="280" fill={near}/><path d={`M0 410H${width}M0 510H${width}M0 595H${width}`} stroke="#cbb3bf" strokeWidth="1.5"/>
   {sides.map(({origin,sign})=><g key={sign}>{pts(122).map((v,i)=><g key={i}><Window x={origin+sign*v-42} y={126}/><rect x={origin+sign*(v+54)-9} y="88" width="18" height="330" rx="4" fill="#fff8f1"/><path d={`M${origin+sign*v} 410L${origin+sign*(v-35)} 690`} stroke="#cbb3bf" strokeWidth="1.5"/></g>)}</g>)}
 </>:p.kind==='library'?<>
  <rect y="390" width={width} height="300" fill={near}/>{sides.map(({origin,sign})=><g key={sign}>{pts(125).map((v,i)=><Shelf key={i} x={origin+sign*v-58} y={28}/>)}</g>)}<path d={`M0 490H${width}M0 590H${width}`} stroke="#b49b83" strokeWidth="2"/>
 </>:p.kind==='city'?<>
  {sides.map(({origin,sign})=><g key={sign}>{[0,1,2].map((layer)=><g key={layer} opacity={layer===0?.68:1}>{pts(63).map((v,i)=><CityBuilding key={i} x={origin+sign*v-27} y={330+layer*59} w={49} h={95+(i*61+layer*34)%150} c={[far,mid,near][layer]}/>)}</g>)}</g>)}<rect y="448" width={width} height="242" fill="#a6a9bb"/><path d={`M0 479H${width}M0 620H${width}`} stroke="#e6e2e2" strokeWidth="6"/><path d={`M0 550H${width}`} stroke="#f1dfad" strokeWidth="4" strokeDasharray="25 25"/>
 </>:p.kind==='space'?<>
  <path d={`M0 110Q${width*.5} 30 ${width} 190V370Q${width*.5} 180 0 390Z`} fill={far} opacity=".65"/>
  {Array.from({length:Math.ceil(width/15)},(_,i)=><circle key={i} cx={(i*79+11)%width} cy={24+(i*43)%645} r={i%4===0?2.4:1.3} fill="#fff2c5" opacity={.55+i%3*.16}/>)}
 </>:p.kind==='workshop'?<>
  <rect y="400" width={width} height="290" fill={near}/>{[420,498,576,654].map(y=><path key={y} d={`M0 ${y}H${width}`} stroke="#f8eed9" opacity=".65" strokeWidth="2"/>)}
  {sides.map(({origin,sign})=><g key={sign}>{pts(145).map((v,i)=><g key={i} transform={`translate(${origin+sign*v-55} 94)`}><rect width="110" height="263" rx="8" fill={world.id==='monstruos'?'#9d91bc':'#a2b4b6'}/>{[0,1,2].map(r=><g key={r}><rect x="6" y={10+r*83} width="98" height="72" rx="5" fill="#f0dfc7"/><rect x="16" y={25+r*83} width="25" height="38" rx="4" fill={world.palette.accent} opacity=".55"/><circle cx="68" cy={43+r*83} r="16" fill={world.palette.secondary}/></g>)}</g>)}</g>)}
 </>:p.kind==='underwater'?<>
  <path d={horizon(420,55)} fill={far}/><path d={horizon(520,43)} fill={mid}/><path d={horizon(590,36)} fill={near}/>
  {sides.map(({origin,sign})=><g key={sign}>{pts(120).map((v,i)=><g key={i} transform={`translate(${origin+sign*v} 635)`}><path d="M0 0Q-35-73-8-148M5-12Q42-58 27-113M-5-18Q-50-59-36-90" fill="none" stroke={i%2?'#d8a0b4':'#78b8ac'} strokeWidth="11" strokeLinecap="round"/>{[0,1,2].map(k=><circle key={k} cx={k*16-16} cy={-180-k*55} r={6+k*2} fill="#efffff" fillOpacity=".15" stroke="#efffff" opacity=".7"/>)}</g>)}</g>)}
 </>:p.kind==='sea'?<>
  <path d={horizon(295,75)} fill={far}/><rect y="345" width={width} height="345" fill={mid}/><path d={horizon(532,30)} fill={near}/>{[389,428,470,510].map((y,i)=><path key={i} d={`M0 ${y}Q${width*.22} ${y-22} ${width*.5} ${y}T${width} ${y}`} fill="none" stroke="#eaf6ef" strokeWidth={3+i} opacity=".72"/>)}
  {sides.map(({origin,sign})=><g key={sign}>{pts(155).map((v,i)=><Tree key={i} x={origin+sign*v} y={410+i%2*160} palm s={1.45-i%2*.24} c="#8fbf91"/>)}</g>)}
 </>:p.kind==='ice'||p.kind==='mountain'?<>
  {sides.map(({origin,sign})=><g key={sign}>{pts(125).map((v,i)=><g key={i} transform={`translate(${origin+sign*v} 360)`}><path d={`M-100 0L0 ${-150-i%3*45} 100 0Z`} fill={far}/>{p.kind==='ice'&&<path d={`M-36 ${-94-i%3*38}L0 ${-150-i%3*45} 38 ${-94-i%3*38} 15 ${-105-i%3*38} 0 ${-92-i%3*38} -15 ${-105-i%3*38}Z`} fill="#f5faff"/>}</g>)}</g>)}
  <path d={horizon(p.kind==='ice'?333:420,55)} fill={mid}/><path d={horizon(p.kind==='ice'?420:565,60)} fill={near}/>
  {p.kind==='mountain'&&sides.map(({origin,sign})=><g key={sign}><Tree x={origin+sign*flank*.35} y={510} s={1.25} c={world.palette.hills[1]}/><Tree x={origin+sign*flank*.12} y={680} s={1.5} c={world.palette.hills[2]}/></g>)}
 </>:p.kind==='stadium'||p.kind==='platform'?<>
  <path d={horizon(p.kind==='stadium'?240:310,70)} fill={far}/>{p.kind==='stadium'&&[260,289,318].map(y=><path key={y} d={`M0 ${y}H${width}`} stroke="#e7eeeb" strokeWidth="13"/>)}<path d={horizon(p.kind==='stadium'?365:480,40)} fill={mid}/><rect y={p.kind==='stadium'?580:586} width={width} height="110" fill={near}/>
  {p.kind==='stadium'?<g fill="none" stroke="#f5f5df" strokeWidth="3" opacity=".85"><path d={`M0 395H${width}M0 660H${width}`}/>{sides.map(({origin,sign})=><path key={sign} d={`M${origin+sign*35} 395V660M${origin+sign*35} 480H${origin+sign*135}V575H${origin+sign*35}`}/>)}</g>:sides.map(({origin,sign})=><g key={sign}>{pts(150).map((v,i)=><g key={i} transform={`translate(${origin+sign*v-52} ${190+i%3*112})`}><rect width="105" height="22" rx="5" fill="#d5b780" stroke="#b69b6d" strokeWidth="2"/><path d="M35 0V22M70 0V22" stroke="#b69b6d" strokeWidth="2"/></g>)}</g>)}
 </>:p.kind==='desert'?<>
  {Array.from({length:Math.ceil(width/22)},(_,i)=><circle key={i} cx={(i*79+11)%width} cy={24+(i*43)%320} r={i%4===0?2.4:1.3} fill="#fff2c5" opacity=".7"/>)}<path d={horizon(330,60)} fill={far}/><path d={horizon(470,50)} fill={mid}/><path d={horizon(600,35)} fill={near}/>
 </>:<>
  <path d={horizon(p.kind==='pond'?320:300,75)} fill={far}/><path d={horizon(p.kind==='pond'?405:416,60)} fill={mid}/><path d={horizon(p.kind==='pond'?590:550,45)} fill={near}/>
  {sides.map(({origin,sign})=><g key={sign}>{pts(140).map((v,i)=><Tree key={i} x={origin+sign*v} y={340+i%2*67} s={1.18+i%2*.38} c={world.palette.hills[1]}/>)}
   <Tree x={origin+sign*flank*.15} y={690} s={1.55} c={world.palette.hills[2]}/>
  </g>)}
 </>}
 </g>
}

export function PanoramicWorldCanvas({world,aspect,children}:{world:WorldTheme;aspect:number;children:React.ReactNode}){
 const width=panoramaWidth(aspect),flank=(width-390)/2;
 const id=useId().replace(/:/g,'');
 const p=PANORAMA_PLANS[world.id];
 return <svg viewBox={`0 0 ${width} 690`} preserveAspectRatio="xMidYMid meet" className="absolute inset-0 block h-full w-full" data-world-panorama={world.id} data-panorama-width={width}>
  <defs><linearGradient id={id+'fade'} x1="0" x2="1"><stop offset="0" stopColor="black"/><stop offset=".07" stopColor="white"/><stop offset=".93" stopColor="white"/><stop offset="1" stopColor="black"/></linearGradient><mask id={id+'mask'} maskUnits="userSpaceOnUse" x="0" y="0" width="390" height="690"><rect width="390" height="690" fill={`url(#${id}fade)`}/></mask></defs>
  <SideTerrain world={world} width={width}/>
  <g transform={`translate(${flank} 0)`} data-panorama-original="true"><g mask={`url(#${id}mask)`}>{children}</g></g>
  {p.props.map((kind,i)=>{const right=i>=2,x=right?width-flank*(i%2?.24:.65):flank*(i%2?.24:.65);const foreground=i%2===1;const interior=p.kind==='ballroom'||p.kind==='library'||p.kind==='workshop';const y=p.kind==='space'?(foreground?505:155):p.kind==='underwater'?(foreground?574:175):interior?(foreground?590:358):(foreground?600:245);return <SideProp key={i} kind={kind} x={x} y={y} size={Math.min(foreground?90:73,flank*.43)} delay={i*1.7} animated={!foreground}/>})}
 </svg>
}
