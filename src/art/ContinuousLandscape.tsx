import React,{useId} from 'react';
import type {WorldTheme,WorldId,WorldObjectKind} from '../types/lea';
import {WorldObjectArt} from './WorldObjectArt';
import {TropicalIslandScene} from './TropicalIslandScene';
import {OrganicScene, ORGANIC_WORLD_IDS, type OrganicWorldId} from './organic/OrganicScene';

/** Approved raster scenes, composed as single illustrations. No side panels. */
export const ILLUSTRATED_WORLDS = ['sirenas','hielo','guerreraDragon','bosque','baile','biblioteca','luciernagas','suenos','milEstrellas'] as const;
type Scene = 'ocean'|'archer'|'pond'|'island'|'spidercity'|'thunder'|'guardians'|'detective'|'hero'|'racing'|'robot'|'platform'|'champion'|'space'|'toys'|'dinosaur'|'monster'|'submarine'|'construction'|'soccer'|'knight'|'creatures';
type Prop = [WorldObjectKind,number,number,number,('float'|'breathe'|'sway'|'twinkle'|'bob'|'swim'|'flutter')?];
type Design = {scene:Scene;sky:[string,string];far:string;mid:string;ground:string;props:Prop[]};
/** X positions are fractions of the actual landscape; Y/size are world units.
 * Every prop is deliberately placed on a road, shore, branch, shelf or ground. */
export const CONTINUOUS_DESIGNS:Record<Exclude<WorldId,typeof ILLUSTRATED_WORLDS[number]|OrganicWorldId>,Design>={
 oceano:{scene:'ocean',sky:['#b5dcea','#eaf0d8'],far:'#9dbdad',mid:'#83c4ce',ground:'#f0d5af',props:[['barcoVela',.27,410,124,'bob'],['cerditoManchas',.16,605,105,'breathe'],['estrellaMar',.79,620,54],['concha',.89,655,48],['florTropical',.08,655,58]]},
 arquera:{scene:'archer',sky:['#c0e4e9','#f0edcf'],far:'#adc8b4',mid:'#9ebf94',ground:'#c4d8a5',props:[['casitaArquera',.82,351,160],['diana',.17,423,108],['cervatillo',.80,580,99,'breathe'],['arco',.11,621,75],['flecha',.23,648,72],['manzana',.09,650,34]]},
 deseos:{scene:'pond',sky:['#bac6de','#f7d8b7'],far:'#99b5ac',mid:'#a3c5a6',ground:'#c0d4ac',props:[['ranaVerde',.16,596,90,'breathe'],['nenufarRosa',.29,510,79,'bob'],['nenufar',.67,561,82,'bob'],['nenufarRosa',.85,460,64,'bob'],['luciernaga',.12,218,29,'twinkle'],['luciernaga',.86,245,24,'twinkle']]},
 reinoDragones:{scene:'island',sky:['#c8b9e8','#f5d5b8'],far:'#9dbfa6',mid:'#8bd6d7',ground:'#f0cfaa',props:[]},
 heroes:{scene:'spidercity',sky:['#c5bfdc','#f6d5c2'],far:'#b8b9ce',mid:'#a0b0cc',ground:'#c4cbd1',props:[['planeador',.20,151,116,'float'],['arana',.90,270,64,'sway'],['auto',.18,558,114],['telarana',.08,310,74],['escudo',.84,603,69]]},
 trueno:{scene:'thunder',sky:['#9aabc7','#dedfe5'],far:'#b0bbcc',mid:'#92b0a4',ground:'#c2d3b7',props:[['guerreroNordico',.83,543,133,'breathe'],['martillo',.13,587,94],['cascoNordico',.21,637,63],['escudo',.87,632,75]]},
 estrellasGuardianes:{scene:'guardians',sky:['#7478ac','#b7b7dc'],far:'#998fc0',mid:'#a6bbd5',ground:'#9499c0',props:[['cohete',.18,227,106,'float'],['satelite',.82,165,92,'float'],['estrellaHeroe',.13,525,64],['gemaAzul',.86,627,68]]},
 detectives:{scene:'detective',sky:['#66749e','#9fa9c7'],far:'#8997b8',mid:'#6a819f',ground:'#9faab7',props:[['murcielago',.22,131,80,'float'],['murcielago',.86,171,58,'float'],['auto',.16,581,110],['farol',.87,595,79],['cartaPoker',.14,648,51]]},
 legendarios:{scene:'hero',sky:['#b5d9ec','#f4e1d0'],far:'#bfd0dc',mid:'#98b8c9',ground:'#b4d0c4',props:[['heroeVolador',.18,172,127,'float'],['heroeVolador',.85,229,97,'float'],['auto',.16,551,105],['escudo',.84,625,73]]},
 velocidad:{scene:'racing',sky:['#bfdff0','#f5efd2'],far:'#b5cbb6',mid:'#a2c6a0',ground:'#c3d7af',props:[['auto',.20,500,152],['auto',.83,559,140],['banderaMeta',.14,365,97,'sway'],['medalla',.88,640,64]]},
 robots:{scene:'robot',sky:['#c4d8e3','#e8ece3'],far:'#aabfc9',mid:'#9db5c3',ground:'#becdd3',props:[['armaduraRobot',.16,437,176,'breathe'],['armaduraRobot',.83,454,154,'breathe'],['bateria',.19,630,69],['engraje',.88,632,66],['satelite',.80,159,95]]},
 plataformas:{scene:'platform',sky:['#bfdfed','#e7efd2'],far:'#b7d1ae',mid:'#9ec39a',ground:'#c7ac86',props:[['estrellaPlat',.18,210,74,'twinkle'],['moneda',.74,165,45,'float'],['hongoPlat',.20,525,60],['tuberiaVerde',.87,559,100],['tuberiaVerde',.09,608,94],['florPlat',.77,514,55]]},
 campeones:{scene:'champion',sky:['#c7e5ec','#f4eccb'],far:'#a2c6ba',mid:'#91c5c9',ground:'#e7d4a8',props:[['copaCampeon',.20,529,116],['medalla',.83,536,75],['banderin',.12,346,92,'sway'],['auto',.88,627,80],['estrellaPlat',.76,625,46,'twinkle']]},
 espacio:{scene:'space',sky:['#7b83b6','#b5b7db'],far:'#a29dc9',mid:'#a7b7d9',ground:'#b5afce',props:[['cohete',.18,435,167],['satelite',.81,175,100,'float'],['telescopio',.87,599,116],['estrellaFugaz',.20,134,52,'twinkle']]},
 juguetes:{scene:'toys',sky:['#e6d4cd','#fff0d9'],far:'#d1bba9',mid:'#c6b2a0',ground:'#e3c7a7',props:[['ositoJuguete',.15,459,139],['trenJuguete',.78,561,148],['auto',.21,626,99],['cometaJuguete',.85,168,95,'sway'],['bloque',.88,640,59]]},
 dinosaurios:{scene:'dinosaur',sky:['#c5e3df','#f7ebc7'],far:'#a4b3a8',mid:'#99c1a2',ground:'#bad1a1',props:[['pterosaurio',.25,139,105,'float'],['triceratops',.17,535,145,'breathe'],['estegosaurio',.80,547,139,'breathe'],['dinoBebe',.88,621,90,'breathe'],['huevoDino',.15,642,61],['hojaDino',.92,656,64]]},
 monstruos:{scene:'monster',sky:['#cabce1','#e9dce8'],far:'#b8b0d2',mid:'#a8bfce',ground:'#cbd5da',props:[['monstruoAmigo',.16,511,138,'breathe'],['monstruoAmigo',.84,524,122,'breathe'],['puertaMagica',.19,312,118],['puertaMagica',.79,309,115],['bateria',.87,636,70]]},
 submarinos:{scene:'submarine',sky:['#8fcfdf','#c9eee4'],far:'#a7c9c9',mid:'#8abdbd',ground:'#e2d1b6',props:[['submarino',.20,249,188,'float'],['pezRayado',.75,154,72,'float'],['pezGlobo',.86,318,77,'float'],['cangrejoRojo',.14,611,79,'breathe'],['concha',.88,627,69],['estrellaMar',.77,650,52]]},
 construccion:{scene:'construction',sky:['#c5e2e8','#f9e9c9'],far:'#c2ced0',mid:'#b6c8ba',ground:'#d7c4a6',props:[['gruaObra',.82,289,211],['excavadora',.19,528,156],['camion',.83,568,137],['conoObra',.13,641,55],['cascoObra',.89,642,61]]},
 ninja:{scene:'soccer',sky:['#c5e2ec','#f2eed0'],far:'#abc5c3',mid:'#83b99b',ground:'#a9d2a0',props:[['balonCampeon',.18,571,83],['copaCampeon',.86,606,97],['banderin',.11,369,87,'sway'],['medalla',.78,643,52]]},
 caballeros:{scene:'knight',sky:['#c2dce9','#e8ead2'],far:'#a4bba8',mid:'#97bb9b',ground:'#c5d4ab',props:[['dragonAmigo',.20,154,116,'float'],['caballeroAmigo',.16,545,140,'breathe'],['caballo',.83,566,134,'breathe'],['escudo',.89,635,73]]},
 criaturas:{scene:'creatures',sky:['#e1d5ef','#fbe5d8'],far:'#c0d4d6',mid:'#aed0b0',ground:'#cbdca8',props:[['unicornio',.16,537,129,'breathe'],['dragonAmigo',.85,196,104,'float'],['hadaAzul',.17,201,69,'float'],['huevoMagico',.84,608,81],['florMagica',.11,650,66],['mariposa',.77,135,42,'float']]}
};

const Shade=({x,y,r=40}:{x:number;y:number;r?:number})=><ellipse cx={x} cy={y} rx={r} ry={r*.18} fill="#516c71" opacity=".14"/>;
const Bush=({x,y,s=1,color='#86b398'}:{x:number;y:number;s?:number;color?:string})=><g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-57 4Q-71-28-44-34Q-34-63-10-44Q12-76 34-44Q66-47 66-15Q79 5 56 14H-48Z" fill={color}/><path d="M-39-19Q-27-31-12-20M8-34Q21-44 37-31" stroke="#e8f2c7" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".27"/></g>;
const Blossom=({x,y,s=1,c='#e9a9bc'}:{x:number;y:number;s?:number;c?:string})=><g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 26Q-3 10 1 0M-1 18Q-22 0-22 18Q-8 26 0 20M0 18Q18 0 20 13Q11 24 0 20" stroke="#86ac83" strokeWidth="3" fill="#9dc19b" strokeLinecap="round"/>{Array.from({length:5},(_,i)=><ellipse key={i} cy="-9" rx="9" ry="13" transform={`rotate(${i*72})`} fill={c}/>)}<circle r="6" fill="#f6d78d"/><circle cx="-2" cy="-2" r="2" fill="#fff0bc"/></g>;
const Tree=({x,y,s=1,c='#92bda0',palm=false,apple=false}:{x:number;y:number;s?:number;c?:string;palm?:boolean;apple?:boolean})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 {palm?<><path d="M-16 0Q-7-76 27-170L43-165Q15-79 6 0Z" fill="#b18c72"/><path d="M-5-23Q8-82 30-151" stroke="#d0ae89" strokeWidth="6" fill="none"/><g transform="translate(34 -165)"><path d="M0 0Q-63-83-113-25Q-60-39-8 14Q-63-13-99 29Q-46 16 2 20Z" fill="#7da990"/><path d="M0 0Q25-86 98-45Q52-39 15 12Q71-24 113 18Q54 4 15 23Q62 25 80 59Q31 37 0 24Z" fill={c}/><path d="M0 0Q-33-68 13-91Q35-43 10 4Z" fill="#b1cd9b"/><circle cx="2" cy="15" r="12" fill="#c79b72"/><circle cx="17" cy="17" r="10" fill="#b38b63"/></g></>:<><path d="M-16 0Q-8-83-10-157L10-154Q5-67 17 0Z" fill="#b29278"/><path d="M0-72L-42-110M6-88L44-138" stroke="#b29278" strokeWidth="12" strokeLinecap="round"/><path d="M-82-113Q-112-148-72-176Q-77-218-37-222Q-12-258 24-230Q64-250 79-214Q123-206 108-169Q136-133 87-117Q44-91 4-119Q-40-88-82-113Z" fill={c}/><path d="M-66-170Q-65-206-28-195Q0-224 32-207" stroke="#d8e6b6" strokeWidth="16" strokeLinecap="round" fill="none" opacity=".32"/>{apple&&[-54,10,65].map((p,i)=><g key={p} transform={`translate(${p} ${-150-i%2*38})`}><path d="M0-7Q-4-13 3-18" stroke="#91775b" strokeWidth="2"/><ellipse cx="5" cy="-13" rx="7" ry="3" fill="#7ba784"/><path d="M0-7C-17-21-22 2-9 12Q0 21 9 12C22 2 17-21 0-7Z" fill="#df8d8c"/></g>)}</>}
 </g>;
const Cloud=({x,y,s=1,c='#fff6e9'}:{x:number;y:number;s?:number;c?:string})=><g transform={`translate(${x} ${y}) scale(${s})`} fill={c} opacity=".68"><path d="M-73 11Q-96-10-64-22Q-62-55-25-49Q-1-82 34-53Q64-55 69-27Q113-20 89 11Q10 27-73 11Z"/></g>;
const StarField=({w,n=54}:{w:number;n?:number})=><g>{Array.from({length:n},(_,i)=>{const x=(i*137+23)%w,y=25+(i*73)%310;return i%8===0?<path key={i} d={`M${x} ${y-8}Q${x+2} ${y-2} ${x+8} ${y}Q${x+2} ${y+2} ${x} ${y+8}Q${x-2} ${y+2} ${x-8} ${y}Q${x-2} ${y-2} ${x} ${y-8}`} fill="#fff0b8" opacity=".86"/>:<circle key={i} cx={x} cy={y} r={1.3+i%3*.7} fill="#fff0c8" opacity={.45+i%4*.13}/>})}</g>;
const Wave=({w,y,c='#eaf8ee',a=13,opacity=.7}:{w:number;y:number;c?:string;a?:number;opacity?:number})=><path d={`M0 ${y}Q${w*.12} ${y-a} ${w*.25} ${y}T${w*.5} ${y}T${w*.75} ${y}T${w} ${y}`} stroke={c} strokeWidth="3" opacity={opacity} fill="none" strokeLinecap="round"/>;
const Castle=({x,y,s=1,stone=false}:{x:number;y:number;s?:number;stone?:boolean})=><g transform={`translate(${x} ${y}) scale(${s})`}>
 <path d="M-125 0V-110H125V0Z" fill={stone?'#aab9c4':'#e9c7c2'} stroke="#9a9ba9" strokeWidth="2"/>
 <path d="M-62 0V-164H62V0Z" fill={stone?'#bac6ce':'#f3dcc8'}/>{[-112,-54,54,112].map((v,i)=><g key={v}><rect x={v-23} y={-152-i%2*34} width="46" height={152+i%2*34} rx="4" fill={stone?'#b8c7ce':'#f6d9d6'} stroke="#9eacb4" strokeWidth="2"/>{stone?<path d={`M${v-25} ${-152-i%2*34}v-21h15v10h20v-10h15v21Z`} fill="#91a6b5"/>:<path d={`M${v-29} ${-152-i%2*34}Q${v} ${-236-i%2*34} ${v+29} ${-152-i%2*34}Z`} fill="#bba2d1"/>}<path d={`M${v-7} -89V-113Q${v} -130 ${v+7} -113V-89Z`} fill="#f4dfa3"/></g>)}<path d="M-74-164L0-228 74-164Z" fill={stone?'#91a6b5':'#b8a1d0'}/><path d="M-23 0V-52Q0-91 23-52V0Z" fill="#8794a8"/><path d="M0-228V-260" stroke="#a18c81" strokeWidth="4"/><path d="M3-260Q30-264 42-249Q21-248 3-242Z" fill="#e5a9b8"/><path d="M-132 0H132L147 16H-147Z" fill="#d3cbb1"/>
 </g>;
const Bridge=({x,y,s=1}:{x:number;y:number;s?:number})=><g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-112 15Q0-103 112 15L92 27Q0-55-92 27Z" fill="#bd9c86"/><path d="M-118-1Q0-112 118-1" stroke="#e7c5a5" strokeWidth="11" fill="none" strokeLinecap="round"/>{[-98,-65,-32,0,32,65,98].map(x=><path key={x} d={`M${x} ${-12-(1-Math.abs(x)/100)*55}v-25`} stroke="#c49e83" strokeWidth="6" strokeLinecap="round"/>)}<path d="M-101-40Q0-136 101-40" stroke="#c49e83" strokeWidth="6" fill="none" strokeLinecap="round"/></g>;
const Building=({x,y,w,h,c,night=false}:{x:number;y:number;w:number;h:number;c:string;night?:boolean})=><g transform={`translate(${x} ${y-h})`}><rect width={w} height={h} rx="8" fill={c}/><rect x="7" y="6" width={w-14} height="5" rx="3" fill="#fff" opacity=".32"/>{Array.from({length:Math.floor(h/36)},(_,r)=><g key={r}>{Array.from({length:Math.floor(w/25)},(_,j)=><rect key={j} x={8+j*25} y={20+r*36} width="13" height="19" rx="4" fill={night?(r+j)%3?'#c7d6e2':'#f7dfaa':'#f0eee5'} opacity=".68"/>)}</g>)}</g>;
const Shelf=({x,y,c='#b49a85',s=1}:{x:number;y:number;c?:string;s?:number})=><g transform={`translate(${x} ${y}) scale(${s})`}><rect width="166" height="345" rx="13" fill={c}/>{[0,1,2].map(i=><g key={i}><rect x="10" y={12+i*110} width="146" height="96" rx="7" fill="#f1e3cd"/>{Array.from({length:6},(_,j)=><rect key={j} x={19+j*21} y={24+i*110+(j%3)*7} width="15" height={75-(j%3)*7} rx="4" fill={['#c8aed9','#8eb8c8','#d9adab','#e1c381','#a4c0a4'][(i+j)%5]}/>)}<rect x="6" y={103+i*110} width="154" height="8" rx="4" fill={c}/></g>)}</g>;
const PropArt=({p,w}:{p:Prop;w:number})=>{const [kind,f,y,size,motion]=p;const x=f*w,sky=y<380;return <g data-landscape-prop={kind} transform={`translate(${x-size/2} ${y-size})`}>{!sky&&<Shade x={size/2} y={size*.92} r={size*.36}/>}<g className={motion?`lea-scenery-${motion==='bob'?'breathe':motion}`:undefined}><WorldObjectArt kind={kind} size={size}/></g></g>};
const GroundFlowers=({w,water=false}:{w:number;water?:boolean})=><g>{[.04,.095,.21,.76,.89,.96].map((f,i)=><g key={i}><Blossom x={w*f} y={615+(i*23)%60} s={.55+i%3*.15} c={i%2?'#f6dca7':'#e9a8b9'}/><Blossom x={w*f+28} y={648+i%2*22} s={.43} c={water?'#c4b2da':'#f3cfac'}/></g>)}</g>;

function VectorLandscape({world,width}:{world:WorldTheme;width:number}){
 const w=width,c=w/2, d=CONTINUOUS_DESIGNS[world.id as keyof typeof CONTINUOUS_DESIGNS],id=useId().replace(/:/g,'');
 if(!d)throw Error('Missing landscape: '+world.id);
 const kind=d.scene,night=['detective','guardians','space','thunder','pond'].includes(kind);
 const hill=(y:number,a:number,color:string)=><path d={`M0 ${y}Q${w*.12} ${y-a} ${w*.26} ${y-10}T${w*.52} ${y-18}T${w*.78} ${y-4}T${w} ${y-12}V690H0Z`} fill={color}/>;
 const ocean=['ocean','champion'].includes(kind),woods=['archer','pond','creatures','knight','dinosaur','thunder'].includes(kind),city=['spidercity','detective','hero'].includes(kind),indoor=['robot','toys','monster'].includes(kind),cosmos=['guardians','space'].includes(kind);
 return <g data-landscape-composition={kind}>
  <defs><linearGradient id={id+'sky'} x2="0" y2="1"><stop stopColor={d.sky[0]}/><stop offset="1" stopColor={d.sky[1]}/></linearGradient><linearGradient id={id+'land'} x2="0" y2="1"><stop stopColor={d.ground}/><stop offset="1" stopColor={d.mid}/></linearGradient><linearGradient id={id+'water'} x2="0" y2="1"><stop stopColor="#80becd"/><stop offset="1" stopColor="#c7e6dd"/></linearGradient></defs>
  <rect width={w} height="690" fill={`url(#${id}sky)`}/>
  {night?<StarField w={w}/>:<><circle cx={w*.73} cy="105" r="49" fill="#fff0bc" opacity=".9"/><Cloud x={w*.19} y={100} s={.7}/><Cloud x={w*.53} y={55} s={.53}/><Cloud x={w*.91} y={154} s={.8}/></>}
  {woods&&<>
    {hill(303,115,d.far)}{hill(410,90,d.mid)}{hill(523,62,d.ground)}
    {kind==='dinosaur'&&<><path d={`M${w*.27} 353L${w*.43} 109Q${w*.48} 95 ${w*.53} 109L${w*.69} 353Z`} fill="#a69f9c"/><path d={`M${w*.43} 109Q${w*.48} 95 ${w*.53} 109L${w*.55} 153L${w*.49} 142L${w*.46} 163L${w*.41} 145Z`} fill="#d6a08e"/><Cloud x={w*.48} y={69} s={.55} c="#ded3cc"/><path d={`M0 371Q${w*.3} 305 ${w*.6} 368T${w} 339V690H0Z`} fill={d.mid}/></>}
    {kind==='thunder'&&<><path d={`M0 300L${w*.12} 160L${w*.23} 282L${w*.36} 105L${w*.54} 301L${w*.68} 124L${w*.84} 290L${w} 165V425H0Z`} fill="#9eacbf"/><path d={`M${w*.36} 105L${w*.40} 164L${w*.36} 151L${w*.33} 175Z M${w*.68} 124L${w*.73} 187L${w*.68} 165L${w*.65} 177Z`} fill="#dfe8ec"/><path d={`M${w*.12} 85l-25 47 29-9-22 52M${w*.89} 54l-32 49 24-4-19 43`} stroke="#f5e5a7" strokeWidth="6" fill="none" strokeLinecap="round" opacity=".8"/><g transform={`translate(${c} 410)`}><path d="M-160 0H160L130 25H-130Z" fill="#c4c1b6"/>{[-117,-58,58,117].map(x=><g key={x}><rect x={x-16} y="-142" width="32" height="142" rx="6" fill="#e0d9c5"/><path d={`M${x-22} -145H${x+22}V-134H${x-22}Z`} fill="#afb8b6"/></g>)}<path d="M-170-146L0-215 170-146Z" fill="#bcc5c4" stroke="#9eacb1" strokeWidth="3"/></g></>}
    {kind==='knight'&&<><Castle x={w*.68} y={372} s={1.02} stone/><path d={`M${w*.68-24} 379Q${w*.59} 497 ${w*.38} 690H${w*.69}Q${w*.68} 497 ${w*.68+24} 379Z`} fill="#eadcc2" opacity=".8"/></>}
    {kind==='creatures'&&<><g fill="none" opacity=".58" strokeWidth="13">{['#e2a8bd','#f4d1a4','#a7cdb2','#b0c5e3'].map((col,i)=><path key={i} d={`M${c-170+i*14} 295A${170-i*14} ${156-i*14} 0 0 1 ${c+170-i*14} 295`} stroke={col}/>)}</g><Castle x={w*.64} y={382} s={.68}/></>}
    {kind==='archer'&&<path d={`M${w*.78} 370Q${w*.56} 495 ${w*.22} 690H${w*.55}Q${w*.72} 520 ${w*.83} 376Z`} fill="#eadbb8" opacity=".86"/>}
    {kind==='pond'&&<><ellipse cx={c} cy="475" rx={w*.37} ry="163" fill={`url(#${id}water)`}/><ellipse cx={c} cy="492" rx={w*.28} ry="113" fill="none" stroke="#d9f0e1" strokeWidth="4" opacity=".75"/><Bridge x={w*.72} y={411} s={.77}/><path d={`M0 581Q${w*.3} 537 ${w*.58} 601T${w} 568V690H0Z`} fill={d.ground}/><circle cx={w*.77} cy="85" r="37" fill="#f6e5b6"/></>}
    {kind!=='pond'&&kind!=='thunder'&&kind!=='dinosaur'&&<path d={`M0 515Q${w*.34} 459 ${w*.57} 520T${w} 493V690H0Z`} fill={d.ground} opacity=".83"/>}
    <Tree x={w*.06} y={520} s={1.9} c={kind==='creatures'?'#a7c6b0':'#8db79b'} apple={kind==='archer'}/><Tree x={w*.95} y={550} s={1.8} c="#91bba1" apple={kind==='archer'}/><Tree x={w*.30} y={397} s={.64} c="#a7c7b0"/><Tree x={w*.70} y={395} s={.56} c="#9fbea4"/>
    <Bush x={w*.05} y={589} s={1.15}/><Bush x={w*.96} y={605} s={1.15}/><Bush x={w*.28} y={437} s={.62} color="#a6c4a3"/><GroundFlowers w={w}/>
  </>}
  {ocean&&<>
    {hill(260,77,d.far)}<path d={`M0 310Q${w*.28} 287 ${w*.50} 319T${w} 300V690H0Z`} fill={d.mid}/>
    {[331,372,414,452,499].map((y,i)=><Wave key={y} w={w} y={y} a={9+i*2}/>)}
    <path d={`M0 504Q${w*.22} 456 ${w*.45} 510T${w} 482V690H0Z`} fill={d.ground} stroke="#f9ebcf" strokeWidth="7"/>
    <Tree x={w*.045} y={574} s={1.65} palm/><Tree x={w*.94} y={539} s={1.6} palm/><Tree x={w*.79} y={298} s={.57} palm/>
    {kind==='champion'&&<g transform={`translate(${w*.22} 546)`}><path d="M-115 10H115L86 40H-86Z" fill="#bea17d"/><rect x="-94" y="-26" width="188" height="37" rx="9" fill="#f8e5b6"/><path d="M-55-26V-50H55V-26Z" fill="#d2b286"/><path d="M-70 10H70" stroke="#e7cb96" strokeWidth="4"/></g>}
    {kind==='ocean'&&<><path d={`M${w*.86} 432q25 -35 44 0q-22-13-44 0`} fill="#fff6e5" opacity=".8"/>{[.07,.31,.73,.92].map((f,i)=><g key={i} transform={`translate(${w*f} ${75+i%2*54})`}><g className="lea-scenery-breathe"><Blossom x={0} y={0} s={.45} c="#eec0ce"/></g></g>)}</>}
    <GroundFlowers w={w} water/>
  </>}
  {city&&<>
    {kind==='detective'&&<circle cx={w*.76} cy="92" r="52" fill="#f6e6be"/>}
    {[0,1,2].map(layer=><g key={layer} opacity={layer===0?.64:1}>{Array.from({length:Math.ceil(w/118)+2},(_,i)=>{const bw=90+(i%3)*12;return <Building key={i} x={i*118-35+layer*39} y={365+layer*53} w={bw} h={130+(i*63+layer*59)%175} c={[d.far,d.mid,kind==='detective'?'#8294b0':'#a8bdcc'][layer]} night={kind==='detective'}/>})}</g>)}
    <path d={`M0 486H${w}V690H0Z`} fill={d.ground}/><path d={`M0 530Q${w*.49} 486 ${w} 529V642Q${w*.51} 580 0 650Z`} fill={kind==='detective'?'#73849d':'#9caeb8'}/><path d={`M0 584Q${w*.5} 530 ${w} 583`} stroke="#f5e4b2" strokeDasharray="33 23" strokeWidth="5" fill="none"/>
    {[.08,.91].map((x,i)=><g key={x} transform={`translate(${w*x} 521)`}><path d="M0 0V-112Q0-128 18-128H40" stroke="#849ba5" strokeWidth="8" fill="none" strokeLinecap="round"/><ellipse cx="40" cy="-122" rx="19" ry="9" fill="#e5dbbd"/><ellipse cx="40" cy="-119" rx="15" ry="5" fill="#fff0bf"/>{kind==='detective'&&<path d="M28-118L-1-27H83L52-118Z" fill="#fff1bc" opacity=".13"/>}</g>)}
    {kind==='spidercity'&&<g stroke="#f4eaf0" strokeWidth="2" fill="none" opacity=".7"><path d={`M${w*.9} 0V270M${w*.9} 72L${w} 0M${w*.9} 72L${w} 170M${w*.9} 72L${w*.81} 0M${w*.9} 72L${w*.81} 180`}/><path d={`M${w*.86} 32Q${w*.9} 61 ${w*.95} 37M${w*.84} 94Q${w*.9} 127 ${w*.96} 97`}/></g>}
  </>}
  {cosmos&&<>
    <path d={`M0 190Q${w*.32} 63 ${w*.61} 165T${w} 131V266Q${w*.52} 215 0 314Z`} fill="#bfb4dd" opacity=".35"/>
    <g transform={`translate(${w*.72} 231) rotate(-17)`}><ellipse rx="151" ry="41" fill="none" stroke="#f0d7ae" strokeWidth="13"/><circle r="97" fill={kind==='guardians'?'#a6cad9':'#c0b2de'}/><path d="M-80-52Q-15-10 83-52M-91 16Q4 52 91 9M-65 70Q0 83 65 62" stroke="#e4dce7" strokeWidth="12" fill="none" opacity=".48"/><path d="M-150 0Q0 83 150 0" fill="none" stroke="#f0d7ae" strokeWidth="13"/></g>
    <g transform={`translate(${w*.15} 92)`}><circle r="53" fill="#e8d7be"/><ellipse cx="-11" cy="-12" rx="12" ry="9" fill="#cfb8bf"/><circle cx="22" cy="16" r="7" fill="#cfb8bf"/></g>
    <path d={`M0 560Q${w*.27} 443 ${w*.50} 527T${w} 500V690H0Z`} fill={d.ground}/>{[.11,.3,.71,.91].map((f,i)=><g key={f}><ellipse cx={w*f} cy={590+i%2*65} rx={45+i%2*19} ry="15" fill="#8c8db7" opacity=".43"/><path d={`M${w*f-45} ${590+i%2*65}q45-18 90 0`} stroke="#d9d4e8" strokeWidth="3" fill="none"/></g>)}
    {kind==='space'&&<g transform={`translate(${w*.18} 461)`}><ellipse cy="6" rx="110" ry="22" fill="#8f97bd"/><ellipse rx="100" ry="17" fill="#e4e4eb"/><ellipse rx="79" ry="12" fill="#b3c6d8"/><path d="M-67 0H67" stroke="#fbf0cf" strokeWidth="4" strokeDasharray="12 9"/></g>}
  </>}
  {indoor&&<>
    <path d={`M0 85Q${c} 5 ${w} 85V428H0Z`} fill={d.far} opacity=".36"/>
    <path d={`M0 423H${w}V690H0Z`} fill={d.ground}/>
    {[.10,.32,.68,.90].map(f=><path key={f} d={`M${c+(w*f-c)*.65} 423L${w*f} 690`} stroke="#f7f1e7" strokeWidth="2.8" opacity=".55"/>)}
    {[491,570,653].map(y=><path key={y} d={`M0 ${y}H${w}`} stroke="#f7f1e7" strokeWidth="3" opacity=".6"/>)}
    {kind==='toys'?<><Shelf x={w*.035} y={60} s={.97}/><Shelf x={w*.96-166} y={60} s={.97}/><g transform={`translate(${c} 235)`}><path d="M-124 118V-10Q0-170 124-10V118Z" fill="#c9e0e8" stroke="#e1ba9b" strokeWidth="10"/><path d="M0-90V118M-122 20H122" stroke="#fff1d7" strokeWidth="7"/></g><ellipse cx={c} cy="575" rx={w*.24} ry="81" fill="#e6aebc" opacity=".57"/><ellipse cx={c} cy="575" rx={w*.21} ry="66" fill="none" stroke="#f5dfbf" strokeWidth="5"/></>:kind==='monster'?<><path d={`M0 91Q${w*.5} 135 ${w} 91`} fill="none" stroke="#94a9bd" strokeWidth="20"/>{[.12,.33,.67,.88].map((f,i)=><g key={f} transform={`translate(${w*f} 198)`}><path d="M0-80V0" stroke="#a1b5c4" strokeWidth="12"/><rect x="-58" width="116" height="168" rx="12" fill={['#cdb2dc','#aed1bb','#e5b4bd','#e6ce98'][i]} stroke="#a6a8c1" strokeWidth="6"/><rect x="-38" y="16" width="76" height="43" rx="10" fill="#f7e9dc" opacity=".8"/><circle cx="35" cy="104" r="7" fill="#f4d483"/></g>)}</>:<><g transform={`translate(${c} 158)`}><rect x="-172" width="344" height="183" rx="24" fill="#8faebb" stroke="#7699ab" strokeWidth="5"/><rect x="-151" y="21" width="302" height="119" rx="15" fill="#d3e9e4"/><path d="M-135 82H-79L-54 49-18 115 16 64 51 96 84 53 135 83" stroke="#7eada9" strokeWidth="5" fill="none" strokeLinecap="round"/>{[-55,0,55].map(x=><circle key={x} cx={x} cy="159" r="8" fill="#f5d99b"/>)}</g>{[.14,.85].map(x=><g key={x} transform={`translate(${w*x} 203)`}><rect x="-92" y="-105" width="184" height="308" rx="26" fill="#adc4cd" stroke="#8caab7" strokeWidth="5"/><rect x="-78" y="-90" width="156" height="242" rx="17" fill="#dcece9" opacity=".8"/><path d="M-67 167H67" stroke="#91b2ba" strokeWidth="7" strokeLinecap="round"/></g>)}</>}
    {kind==='toys'&&[.08,.91].map((f,i)=><g key={f} transform={`translate(${w*f} 631)`}><rect x="-38" y="-36" width="76" height="58" rx="10" fill={i?'#b9c9d7':'#e0b4ba'}/><rect x="-29" y="-43" width="58" height="15" rx="5" fill="#f2d99c"/></g>)}
  </>}
  {kind==='platform'&&<>
    {hill(289,97,d.far)}{hill(452,68,d.mid)}<path d={`M0 573H${w}V690H0Z`} fill={d.ground}/><path d={`M0 570H${w}`} stroke="#91ba90" strokeWidth="24"/><path d={`M0 584H${w}`} stroke="#e1c4a0" strokeWidth="4"/>
    {[[.07,260,150],[.24,340,115],[.43,247,128],[.68,222,160],[.86,330,112]].map(([f,y,bw],i)=><g key={i} transform={`translate(${w*f-bw/2} ${y})`}><rect width={bw} height="33" rx="8" fill="#e4c68e" stroke="#c5aa79" strokeWidth="2.5"/>{[1,2].map(j=><path key={j} d={`M${bw*j/3} 4V29`} stroke="#c5aa79" strokeWidth="2"/>)}<path d={`M8 7H${bw-8}`} stroke="#f5e1ae" strokeWidth="3" strokeLinecap="round"/></g>)}
    <Bush x={w*.23} y={552} s={.7}/><Bush x={w*.80} y={552} s={.65}/><GroundFlowers w={w}/>
  </>}
  {(kind==='soccer'||kind==='racing')&&<>
    {hill(253,58,d.far)}<path d={`M0 278Q${c} 232 ${w} 278V412H0Z`} fill="#c3d1cd"/>{[292,326,360].map(y=><Wave key={y} w={w} y={y} c="#eef0e8" a={22} opacity={.85}/>)}{Array.from({length:Math.ceil(w/26)},(_,i)=><circle key={i} cx={i*26+12} cy={320+(i%3)*14} r="4" fill={['#e8baa7','#a0b9cb','#efe0ab'][i%3]} opacity=".75"/>)}
    <path d={`M0 391Q${c} 351 ${w} 391V690H0Z`} fill={d.mid}/>
    {kind==='soccer'?<><path d={`M0 455H${w}V508H0ZM0 560H${w}V614H0Z`} fill={d.ground}/><g stroke="#f9f6de" strokeWidth="4" fill="none"><path d={`M${w*.14} 415H${w*.86}L${w*.98} 658H${w*.02}Z M${c} 415V658`}/><ellipse cx={c} cy="541" rx="76" ry="42"/><path d={`M${w*.12} 464H${w*.25}L${w*.22} 594H${w*.06}M${w*.88} 464H${w*.75}L${w*.78} 594H${w*.94}`}/></g>{[.11,.89].map(f=><g key={f} transform={`translate(${w*f} 437)`} stroke="#fdf9e8" fill="none"><path d="M-70 0V-72H70V0" strokeWidth="7"/>{[-60,-40,-20,0,20,40,60].map(x=><path key={x} d={`M${x} -69V0`} strokeWidth="1.5"/>)}<path d="M-65-48H65M-65-24H65" strokeWidth="1.5"/></g>)}</>:<><path d={`M0 476Q${w*.49} 374 ${w} 474V632Q${w*.48} 530 0 650Z`} fill="#a3acb6" stroke="#e6d3bc" strokeWidth="10"/><path d={`M0 564Q${w*.5} 463 ${w} 554`} stroke="#fff1c7" strokeWidth="5" strokeDasharray="37 25" fill="none"/>{[.10,.9].map(f=><g key={f} transform={`translate(${w*f} 432)`}><rect x="-17" y="-105" width="34" height="105" rx="6" fill="#bdc8cb"/><rect x="-24" y="-106" width="48" height="71" rx="8" fill="#899da5"/>{['#d98f96','#eed49d','#9ac9ac'].map((v,i)=><circle key={v} cy={-91+i*20} r="7" fill={v}/>)}</g>)}</>}
  </>}
  {kind==='submarine'&&<>
    <path d={`M${w*.16} 0L${w*.28} 0L${w*.48} 518H${w*.40}Z M${w*.56} 0H${w*.66}L${w*.87} 493H${w*.78}Z`} fill="#f2fae8" opacity=".25"/>
    {hill(434,78,d.far)}{hill(523,48,d.mid)}{hill(593,25,d.ground)}
    {[.055,.18,.82,.95].map((f,i)=><g key={f} transform={`translate(${w*f} 623)`} strokeLinecap="round" fill="none"><path d="M0 0Q-32-53-7-148M4-12Q35-67 22-128M-3-11Q-42-45-33-86" stroke={i%2?'#d6a4bd':'#79b6aa'} strokeWidth="12"/><path d="M14 0Q54-32 57-72M22-20Q57-28 69-43" stroke="#cbb1d9" strokeWidth="9"/></g>)}
    {Array.from({length:28},(_,i)=><circle key={i} cx={(i*137+22)%w} cy={28+(i*67)%498} r={3+i%5*2} fill="#eaf9f6" fillOpacity=".17" stroke="#f2ffff" strokeOpacity=".65" strokeWidth="1.5"/>)}
    <path d={`M0 641Q${c} 608 ${w} 642`} stroke="#c8b7a3" strokeWidth="3" opacity=".45" fill="none"/>
  </>}
  {kind==='construction'&&<>
    {hill(313,67,d.far)}{hill(419,48,d.mid)}<path d={`M0 432H${w}V690H0Z`} fill={d.ground}/>
    {[.16,.46,.68,.91].map((f,i)=><g key={f} transform={`translate(${w*f} 428)`}><path d="M-80 0V-231H80V0Z" fill="#c5c9bd" stroke="#a9b3af" strokeWidth="5"/>{[0,1,2,3].map(j=><path key={j} d={`M-69 ${-15-j*55}H69M-69 ${-15-j*55}L69 ${-65-j*55}`} stroke="#a5afad" strokeWidth="4" opacity=".7"/>)}<path d="M-91-234H91" stroke="#e1c285" strokeWidth="10" strokeLinecap="round"/></g>)}
    <path d={`M0 580H${w}V642H0Z`} fill="#c0b3a2"/><path d={`M0 613H${w}`} stroke="#f1dfac" strokeWidth="4" strokeDasharray="30 22"/>
    {[.06,.89].map((f,i)=><g key={f} transform={`translate(${w*f} 510)`}><rect x="-30" y="-42" width="60" height="37" rx="6" fill="#c2a78d"/><rect x="-37" y="-9" width="74" height="33" rx="6" fill="#d0b49c"/><path d="M-23-32H23M-28 1H28" stroke="#e6ccb4" strokeWidth="3"/></g>)}
  </>}
  {d.props.map((p,i)=><PropArt key={i} p={p} w={w}/>)}
 </g>
}

// A small, independent layer of moving atmospheric details, not a second backdrop.
const ILLUSTRATED_MOTION: Partial<Record<WorldId, Prop[]>> = {
 sirenas:[['pezRayado',.13,200,57,'swim'],['pezGlobo',.86,340,48,'swim'],['pez',.78,155,35,'swim']],
 hielo:[['copo',.12,180,34,'twinkle'],['copo',.85,325,28,'twinkle'],['copo',.23,90,21,'twinkle']],
 guerreraDragon:[['luciernaga',.14,180,23,'twinkle'],['luciernaga',.88,350,25,'twinkle'],['mariposa',.80,150,36,'float']],
 bosque:[['mariposa',.13,235,40,'float'],['mariposa',.87,320,32,'float']],
 baile:[['estrellaDeseo',.15,180,24,'twinkle'],['estrellaDeseo',.85,225,22,'twinkle']],
 biblioteca:[['estrellaDeseo',.13,220,23,'twinkle'],['estrellaDeseo',.87,350,18,'twinkle']],
 luciernagas:[['lamparaFlotante',.12,200,46,'float'],['lamparaFlotante',.87,150,40,'float'],['luciernaga',.17,410,24,'twinkle'],['luciernaga',.83,295,25,'twinkle']],
 suenos:[['mariposa',.13,245,32,'float'],['estrellaDeseo',.86,180,23,'twinkle']],
 milEstrellas:[['estrellaDeseo',.12,130,22,'twinkle'],['estrellaDeseo',.86,220,26,'twinkle'],['estrellaDeseo',.79,105,18,'twinkle']]
};

function LandscapeAtmosphere({world,w}:{world:WorldTheme;w:number}) {
 const underwater=world.id==='sirenas';
 const snowfall=world.id==='hielo';
 const petals=world.id==='oceano'||world.id==='suenos';
 return <g data-landscape-atmosphere={world.id}>
  {(ILLUSTRATED_MOTION[world.id]??[]).map((p,i)=><g key={i} data-landscape-animated={p[0]}><PropArt p={p} w={w}/></g>)}
  {(underwater||snowfall||petals)&&Array.from({length:underwater?10:8},(_,i)=>{
   const x=w*(i%2?.78+(i%4)*.048:.06+(i%4)*.048),y=55+(i*83)%480;
   return <g key={i} transform={`translate(${x} ${y})`}><g data-landscape-animated={underwater?'bubble':snowfall?'snow':'petal'} className={underwater?'lea-landscape-bubble':'lea-landscape-fall'} style={{animationDelay:`-${i*1.37}s`}}>
    {underwater?<circle r={4+i%4*2} fill="#e8fffa" fillOpacity=".14" stroke="#f7ffff" strokeOpacity=".7" strokeWidth="1.5"/>:snowfall?<circle r={2+i%3} fill="#fff" opacity=".84"/>:<ellipse rx="4.5" ry="2.8" transform="rotate(28)" fill="#f0b8c8" opacity=".85"/>}
   </g></g>;
  })}
 </g>;
}

export function ContinuousLandscape({world,aspect,reducedMotion=false}:{world:WorldTheme;aspect:number;reducedMotion?:boolean}){
 const w=Math.max(690,690*(Number.isFinite(aspect)&&aspect>0?aspect:16/9)),illustrated=(ILLUSTRATED_WORLDS as readonly string[]).includes(world.id),organic=(ORGANIC_WORLD_IDS as readonly string[]).includes(world.id);
 return <div data-scene-world={world.id} data-continuous-world={world.id} className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${reducedMotion?'lea-reduced-motion':''}`} aria-hidden="true">
  {illustrated&&<img key={world.id} src={`./world-landscape/${world.id}.webp`} alt="" draggable={false} data-landscape-image={world.id} className="absolute inset-0 block h-full w-full object-cover" style={{imageRendering:'auto',objectPosition:'center',filter:'none',opacity:1}}/>}
  {world.id==='reinoDragones'?<TropicalIslandScene aspect={aspect} portrait={false}/>:<svg viewBox={`0 0 ${w} 690`} preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full block" data-world-panorama={world.id} data-landscape-medium={organic?'organic-svg':illustrated?'illustration':'vector'} data-panorama-width={w}>
   {organic?<OrganicScene worldId={world.id as OrganicWorldId} width={w} height={690}/>:<>
     {!illustrated&&<VectorLandscape world={world} width={w}/>}
     <LandscapeAtmosphere world={world} w={w}/>
   </>}
  </svg>}
 </div>
}
