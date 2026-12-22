import React from 'react';
import {EduIllustration} from '../art/EduIllustration';
import {ListenSpeakerIcon} from '../art/CategoryIcons';
import {audioEngine, type SpeechItem} from '../audio/audioEngine';
import {RECORDED_CLIP_FILES, supplementalClipFile} from '../audio/audioCatalog';

const ACTIVITY_CARD_SPEECH_MAP: Record<string, SpeechItem> = {
  // Categorías principales
  'reading:vocales': { clipFile: 'inst_phonological.mp3', text: 'Escucha con atención los sonidos de las palabras y elige el dibujo.' },
  abc: { clipFile: 'extra_dc7a0e3b.mp3', text: 'Abecedario. Explora y encuentra todas las letras y sonidos.' },
  mono: { clipFile: supplementalClipFile('Familias silábicas. Elige una familia de sílabas para practicar.'), text: 'Familias silábicas. Elige una familia de sílabas para practicar.' },
  silabas: { clipFile: supplementalClipFile('Palabras y frases. Arma palabras y lee oraciones cortas.'), text: 'Palabras y frases. Arma palabras y lee oraciones cortas.' },
  frases: { clipFile: 'inst_phrase_read.mp3', text: 'Lee o toca cada palabra para escucharla y elige el dibujo correcto.' },
  cuentos: { clipFile: 'extra_888e24f9.mp3', text: 'Cuentos interactivos. Escucha, toca las palabras y decide la historia.' },
  'writing:trazos': { clipFile: 'extra_51794338.mp3', text: 'Escritura. Sigue el camino brillante con tu dedo.' },
  'writing:figuras': { clipFile: 'inst_writing.mp3', text: 'Sigue el camino azul con tu dedo empezando en el número uno.' },
  'writing:vocales': { clipFile: 'extra_7d289a98.mp3', text: 'Escritura. Elige qué quieres trazar hoy.' },
  'writing:numeros': { clipFile: 'inst_writing.mp3', text: 'Sigue el camino azul con tu dedo empezando en el número uno.' },
  'writing:dosCifras': { clipFile: 'extra_7d289a98.mp3', text: 'Escritura. Elige qué quieres trazar hoy.' },
  'writing:numerosDos': { clipFile: 'extra_7d289a98.mp3', text: 'Escritura. Elige qué quieres trazar hoy.' },
  'writing:writeWord': { clipFile: supplementalClipFile('Escucha y escribe la palabra.'), text: 'Escucha y escribe la palabra.' },
  'writing:writeBlank': { clipFile: supplementalClipFile('Completa los espacios de la oración.'), text: 'Completa los espacios de la oración.' },
  'writing:writeSentence': { clipFile: supplementalClipFile('Escucha y escribe toda la oración.'), text: 'Escucha y escribe toda la oración.' },
  'writing:silabas': { clipFile: 'extra_7d289a98.mp3', text: 'Escritura. Elige qué quieres trazar hoy.' },
  conteo: { clipFile: 'inst_count.mp3', text: 'Toca cada dibujo uno por uno y cuenta en voz alta conmigo.' },
  sumas: { clipFile: 'extra_b03f1ce4.mp3', text: 'Sumas. Vamos a juntar objetos y descubrir el total.' },
  restas: { clipFile: 'extra_777e5677.mp3', text: 'Restas. Vamos a quitar objetos y ver cuántos quedan.' },
  burbujas: { clipFile: 'extra_7264ef8e.mp3', text: 'Números. Vamos a contar y encontrar números.' },
  memorama: { clipFile: 'extra_1c3c9aa9.mp3', text: 'Memorama. Voltea las tarjetas y encuentra cada pareja.' },
  rompecabezas: { clipFile: 'extra_6c32ce60.mp3', text: 'Rompecabezas. Coloca cada pieza en su lugar.' },
  logica: { clipFile: 'extra_391d3a09.mp3', text: 'Lógica. Descubre patrones y dónde hay más.' },
  repaso: { clipFile: 'extra_affbac61.mp3', text: 'Mi aventura. Elige tu siguiente nivel.' },
  // Palabras y frases
  buildWord: { clipFile: 'inst_word_build.mp3', text: 'Escucha la palabra y toca sus sílabas en orden.' },
  phraseRead: { clipFile: 'inst_phrase_read.mp3', text: 'Lee o toca cada palabra para escucharla y elige el dibujo correcto.' },
  // Números, sumas y restas
  count: { clipFile: 'inst_count.mp3', text: 'Toca cada dibujo uno por uno y cuenta en voz alta conmigo.' },
  findNum: { clipFile: 'inst_find_num.mp3', text: 'Busca el número que vas a escuchar.' },
  bubblesNum: { clipFile: 'inst_catch.mp3', text: 'Toca solamente el que te pido.' },
  stars: { clipFile: 'inst_catch.mp3', text: 'Toca solamente el que te pido.' },
  sumVisual: { clipFile: 'extra_b03f1ce4.mp3', text: 'Sumas. Vamos a juntar objetos y descubrir el total.' },
  sumStars: { clipFile: 'extra_b03f1ce4.mp3', text: 'Sumas. Vamos a juntar objetos y descubrir el total.' },
  subVisual: { clipFile: 'extra_777e5677.mp3', text: 'Restas. Vamos a quitar objetos y ver cuántos quedan.' },
  subStars: { clipFile: 'extra_777e5677.mp3', text: 'Restas. Vamos a quitar objetos y ver cuántos quedan.' },
  // Abecedario
  phonological: { clipFile: 'inst_phonological.mp3', text: 'Escucha con atención los sonidos de las palabras y elige el dibujo.' },
  abcFind: { clipFile: 'inst_abc_picture.mp3', text: 'Escucha la letra y toca el dibujo que va con ella.' },
  abcPicture: { clipFile: 'inst_abc_picture.mp3', text: 'Escucha la letra y toca el dibujo que va con ella.' },
  abcBubbles: { clipFile: 'inst_catch.mp3', text: 'Toca solamente el que te pido.' },
  abcCase: { clipFile: 'inst_abc_explore.mp3', text: 'Toca cualquier letra para escuchar su nombre y su palabra.' },
  abcExplore: { clipFile: 'inst_abc_explore.mp3', text: 'Toca cualquier letra para escuchar su nombre y su palabra.' },
  // Escritura
  trazos: { clipFile: 'extra_51794338.mp3', text: 'Escritura. Sigue el camino brillante con tu dedo.' },
  figuras: { clipFile: 'inst_writing.mp3', text: 'Sigue el camino azul con tu dedo empezando en el número uno.' },
  vocales: { clipFile: 'inst_writing.mp3', text: 'Sigue el camino azul con tu dedo empezando en el número uno.' },
  numeros: { clipFile: 'inst_writing.mp3', text: 'Sigue el camino azul con tu dedo empezando en el número uno.' },
  letras: { clipFile: 'inst_writing.mp3', text: 'Sigue el camino azul con tu dedo empezando en el número uno.' },
  palabras: { clipFile: 'inst_writing.mp3', text: 'Sigue el camino azul con tu dedo empezando en el número uno.' },
  // Memorama (12 variantes)
  imagen_imagen: { clipFile: 'extra_f14e2434.mp3', text: 'Voltea dos tarjetas y encuentra los dibujos iguales.' },
  letra_letra: { clipFile: 'extra_8c6acd88.mp3', text: 'Encuentra las parejas de letras iguales.' },
  mayus_minus: { clipFile: 'extra_d36f6947.mp3', text: 'Une cada letra MAYÚSCULA con su minúscula.' },
  letra_dibujo: { clipFile: 'extra_b5a333c0.mp3', text: 'Une cada letra con el dibujo que empieza con ella.' },
  silaba_silaba: { clipFile: 'extra_9a04ffec.mp3', text: 'Encuentra las parejas de sílabas iguales.' },
  silaba_imagen: { clipFile: 'extra_81ad50cb.mp3', text: 'Une cada sílaba con su dibujo.' },
  palabra_imagen: { clipFile: 'extra_dc36e9a1.mp3', text: 'Lee la palabra y únela con su dibujo.' },
  numero_cantidad: { clipFile: 'extra_ce668bad.mp3', text: 'Une cada número con la cantidad exacta de dibujos.' },
  suma_resultado: { clipFile: 'extra_15cdd4fa.mp3', text: 'Une cada suma con su resultado correcto.' },
  resta_resultado: { clipFile: 'extra_83cc3b05.mp3', text: 'Une cada resta con su resultado correcto.' },
  sonido_imagen: { clipFile: 'extra_b2f7a534.mp3', text: 'Escucha el sonido y únelo con su dibujo.' },
  sonido_letra: { clipFile: 'extra_cbc363d0.mp3', text: 'Escucha la letra y únela con su tarjeta.' },
  // Lógica (11 variantes)
  compare: { clipFile: 'extra_cf4d4466.mp3', text: '¿En qué caja hay MÁS dibujos? Toca la que tiene más.' },
  pattern: { clipFile: 'extra_f8d949e3.mp3', text: 'Observa el orden. ¿Qué dibujo sigue en el patrón?' },
  oddOne: { clipFile: 'extra_13f46867.mp3', text: 'Mira bien todos los dibujos y toca el que es DIFERENTE.' },
  sequence: { clipFile: 'extra_b23e6975.mp3', text: 'Toca los grupos del más pequeño al más grande.' },
  classify: { clipFile: 'extra_dce8548e.mp3', text: '¿Cuál de estos pertenece al grupo de Frutas y comida?' },
  differences: { clipFile: 'extra_e079764f.mp3', text: 'Mira con atención: una tarjeta tiene un detalle diferente. ¡Tócala!' },
  hidden: { clipFile: 'inst_catch.mp3', text: 'Toca solamente el que te pido.' },
  shadows: { clipFile: 'extra_9dcff8a7.mp3', text: '¿De qué dibujo es esta sombra mágica? Tócalo.' },
  shapes: { clipFile: 'inst_catch.mp3', text: 'Toca solamente el que te pido.' },
  maze: { clipFile: supplementalClipFile('Recorre el laberinto hasta llegar al tesoro.'), text: 'Recorre el laberinto hasta llegar al tesoro.' },
  soundSeq: { clipFile: 'extra_1d0abf2a.mp3', text: 'Escucha el orden.' },
};

export function resolveActivityCardSpeech(activity: string, title: string, sub: string): SpeechItem {
  const direct = ACTIVITY_CARD_SPEECH_MAP[activity];
  if (direct) return direct;
  if (activity.startsWith('puzzle:')) {
    return { clipFile: 'extra_6c32ce60.mp3', text: 'Rompecabezas. Coloca cada pieza en su lugar.' };
  }
  const storyClip = `story_${activity}_p1.mp3`;
  if (RECORDED_CLIP_FILES.has(storyClip)) {
    return { clipFile: storyClip, text: `${title}. ${sub}`, contentType: 'story' };
  }
  return { clipFile: 'hello.mp3', text: '¡Hola! Elige un juego para aprender y divertirte.' };
}

type Part={art:string}|{label:string;kind?:'bubble'|'star'|'tile'|'plain'};
const A=(art:string):Part=>({art});
const L=(label:string,kind: 'bubble'|'star'|'tile'|'plain'='tile'):Part=>({label,kind});
const MiniScene:React.FC<{activity:string}>=({activity})=>{
 if(activity==='maze')return <svg viewBox="0 0 160 96" className="lea-activity-scene"><rect x="5" y="5" width="150" height="86" rx="13" fill="#e2eedb"/><path d="M24 6V65H62V25H102V76H137V35M43 5V46M82 47V90M122 5V22M6 80H46" fill="none" stroke="#a0b99e" strokeWidth="6" strokeLinecap="round"/><path d="M12 19H14V72H70V15H113V84H145" fill="none" stroke="#c39576" strokeWidth="4" strokeDasharray="5 5" strokeLinecap="round"/><circle cx="13" cy="19" r="6" fill="#d8a8be"/><path d="M139 81l6-11 6 11-6 10Z" fill="#e8ca89"/></svg>;
 if(activity==='shadows')return <div className="lea-scene-pair"><EduIllustration artKey="gato" size={100}/><span>→</span><EduIllustration artKey="gato" size={100} className="lea-shadow-example"/></div>;
 if(activity==='differences')return <div className="lea-scene-pair"><div className="lea-scene-frame"><EduIllustration artKey="gato" size={100}/></div><div className="lea-scene-frame"><EduIllustration artKey="gato" size={100}/><span className="lea-scene-difference">✿</span></div></div>;
 if(activity==='hidden')return <div className="lea-scene-pair"><div className="lea-hidden-example"><EduIllustration artKey="flor" size={70}/><EduIllustration artKey="gato" size={90}/><EduIllustration artKey="flor" size={70}/></div><svg viewBox="0 0 64 64"><circle cx="26" cy="26" r="17" fill="#d3e7e9" fillOpacity=".35" stroke="#b5a1b5" strokeWidth="6"/><path d="M39 39L56 56" stroke="#b49a80" strokeWidth="9" strokeLinecap="round"/></svg></div>;
 if(activity==='subVisual'||activity==='restas')return <div className="lea-scene-pair">{[0,1,2].map(i=><div key={i} className={'lea-scene-frame '+(i===2?'lea-crossed-example':'')}><EduIllustration artKey="flor" size={88}/></div>)}</div>;
 if(activity==='classify')return <div className="lea-scene-pair"><div className="lea-scene-frame"><EduIllustration artKey="gato" size={66}/><EduIllustration artKey="perro" size={66}/></div><div className="lea-scene-frame"><EduIllustration artKey="flor" size={66}/><EduIllustration artKey="flor" size={66}/></div></div>;
 return null;
};
const examples:Record<string,Part[]>={
 'reading:vocales':[L('A'),A('abeja'),A('gato')],abc:[L('A'),A('abeja'),L('B')],mono:[L('ma'),L('pa'),A('mama')],silabas:[L('ca'),L('sa'),A('casa')],frases:[A('gato'),L('El gato','plain')],cuentos:[A('cuentos'),A('luna')],
 'writing:trazos':[L('∿','plain'),A('escritura')],'writing:figuras':[L('○ △','plain'),A('estrella')],'writing:vocales':[L('A a'),A('escritura')],'writing:numeros':[L('123'),A('escritura')],'writing:silabas':[L('ma'),A('escritura')],
 conteo:[A('flor'),A('flor'),A('flor'),L('3')],sumas:[A('flor'),L('+','plain'),A('flor'),L('= 2','plain')],restas:[L('3 − 1','plain'),A('restas')],burbujas:[L('2','bubble'),L('5','bubble'),L('8','bubble')],
 memorama:[A('gato'),A('gato')],rompecabezas:[A('rompecabezas')],logica:[L('○'),L('△'),L('?')],repaso:[A('cuentos'),A('estrella')],
 count:[A('flor'),A('flor'),A('flor'),L('3')],findNum:[L('2'),L('5'),L('8')],bubblesNum:[L('2','bubble'),L('5','bubble'),L('8','bubble')],stars:[L('2','star'),L('5','star'),L('8','star')],
 sumVisual:[A('flor'),L('+','plain'),A('flor'),L('= 2','plain')],sumStars:[L('1 + 2','plain'),L('3','star'),L('4','star')],subVisual:[A('restas'),L('3 − 1','plain'),L('2')],subStars:[L('4 − 1','plain'),L('3','star'),L('2','star')],
 phonological:[A('gato'),A('pato')],abcFind:[L('D'),A('delfin')],abcPicture:[L('A'),A('abeja'),A('gato')],abcBubbles:[L('A','bubble'),L('B','bubble'),L('C','bubble')],abcCase:[L('A'),L('a')],abcExplore:[L('A'),A('abeja'),L('B'),A('ballena')],buildWord:[L('ca'),L('sa'),A('casa')],phraseRead:[A('gato'),L('El gato','plain')],
 trazos:[L('∿','plain'),A('escritura')],figuras:[L('○ △','plain'),A('estrella')],vocales:[L('A E I'),A('escritura')],numeros:[L('123'),A('escritura')],letras:[L('A B C'),A('escritura')],palabras:[L('sol'),A('escritura')],
 imagen_imagen:[A('gato'),A('gato')],letra_letra:[L('M'),L('M')],mayus_minus:[L('A'),L('a')],letra_dibujo:[L('G'),A('gato')],silaba_silaba:[L('ma'),L('ma')],silaba_imagen:[L('pa'),A('pato')],palabra_imagen:[L('sol'),A('sol')],numero_cantidad:[L('3'),A('flor'),A('flor'),A('flor')],suma_resultado:[L('1+2'),L('3')],resta_resultado:[L('4−1'),L('3')],sonido_imagen:[L('♫','plain'),A('gato')],sonido_letra:[L('♫','plain'),L('A')],
 compare:[L('● ●','plain'),L('>','plain'),L('●','plain')],pattern:[L('○'),L('△'),L('○'),L('?')],oddOne:[A('gato'),A('gato'),A('pato')],sequence:[L('1'),L('2'),L('3')],classify:[A('gato'),A('perro'),A('flor')],differences:[A('gato'),A('pato')],hidden:[A('flor'),L('?','plain')],shadows:[A('gato'),L('●','plain')],shapes:[L('○'),L('△'),L('◇')],maze:[A('logica'),A('estrella')],soundSeq:[L('♫'),L('♪'),L('♫')]
};

// Each miniature has a shared paper-lighting system and its own composition,
// rather than arranging unrelated icons in a horizontal strip.
const Plate=({x,y,w,h,fill='#fff4dd',stroke='#cfbda4'}:{x:number;y:number;w:number;h:number;fill?:string;stroke?:string})=><g transform={`translate(${x} ${y})`}><rect x="0" y="3" width={w} height={h} rx="9" fill="#8c7b83" opacity=".13"/><rect width={w} height={h} rx="9" fill={fill} stroke={stroke} strokeWidth="1.4"/><path d={`M9 5H${w-10}`} stroke="#fffdf3" strokeWidth="2" strokeLinecap="round" opacity=".8"/></g>;
const Art=({art,x,y,size}:{art:string;x:number;y:number;size:number})=><g className="lea-activity-drawing" transform={`translate(${x} ${y})`}><EduIllustration artKey={art} size={size}/></g>;
const Ink=({x,y,children,size=23,color='#69566f'}:{x:number;y:number;children:React.ReactNode;size?:number;color?:string})=><text x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontSize={size} fontWeight="800" fill={color}>{children}</text>;
const GoldStar=({x,y,n,s=1}:{x:number;y:number;n:string;s?:number})=><g className="lea-activity-star" transform={`translate(${x} ${y}) scale(${s})`}><path d="M0-26Q3-28 9-10L25-7Q29-5 14 8L18 25Q17 29 0 18Q-17 29-18 25L-14 8Q-29-5-25-7L-9-10Z" fill="#c4a677" opacity=".24" transform="translate(0 3)"/><path d="M0-26Q3-28 9-10L25-7Q29-5 14 8L18 25Q17 29 0 18Q-17 29-18 25L-14 8Q-29-5-25-7L-9-10Z" fill="#eed29b" stroke="#c9a977" strokeWidth="1.6"/><path d="M-2-20L-6-8L-19-5" fill="none" stroke="#fff0c9" strokeWidth="3" strokeLinecap="round"/><Ink x={0} y={2} size={22} color="#80664f">{n}</Ink></g>;
const PaperTile=({x,y,w=42,h=44,n,fill='#eee2f3',bubble=false}:{x:number;y:number;w?:number;h?:number;n:string;fill?:string;bubble?:boolean})=>bubble?<g><ellipse cx={x+w/2} cy={y+h/2+3} rx={w/2} ry={h/2} fill="#99aabc" opacity=".12"/><ellipse cx={x+w/2} cy={y+h/2} rx={w/2} ry={h/2} fill={fill} stroke="#a4bbca" strokeWidth="1.5"/><ellipse cx={x+w*.32} cy={y+h*.25} rx={w*.12} ry={h*.07} fill="#fff" opacity=".85"/><Ink x={x+w/2} y={y+h/2+1} size={22}>{n}</Ink></g>:<g><Plate x={x} y={y} w={w} h={h} fill={fill} stroke="#c9bbcf"/><Ink x={x+w/2} y={y+h/2} size={n.length>3?15:n.length>1?20:29}>{n}</Ink></g>;
const OpenBook=({art='gato',word=''}:{art?:string;word?:string})=><g><path d="M22 18Q65 9 100 24Q135 9 178 18V107Q137 100 100 115Q63 100 22 107Z" fill="#b7a3ce" stroke="#9f8cb8" strokeWidth="2"/><path d="M28 15Q66 7 100 22Q134 7 172 15V99Q136 93 100 109Q64 93 28 99Z" fill="#fff6df"/><path d="M100 23V107" stroke="#d3bfb0" strokeWidth="3"/><Art art={art} x={39} y={28} size={51}/>{word?<Ink x={135} y={52} size={word.length>6?13:23}>{word}</Ink>:<path d="M114 39H157M114 51H151M114 63H157M114 75H141" stroke="#c4b1ca" strokeWidth="3" strokeLinecap="round"/>}<path d="M142 14V40L150 34L158 40V14" fill="#d4a6bd"/></g>;
const Pencil=({x=151,y=67}:{x?:number;y?:number})=><g transform={`translate(${x} ${y}) rotate(36)`}><path d="M-7-41Q0-47 7-41V29L0 43L-7 29Z" fill="#e3c18c" stroke="#bfa17b" strokeWidth="1.4"/><path d="M-7-41Q0-47 7-41V-30H-7Z" fill="#d7a8be"/><path d="M-3-29V29" stroke="#fff0c7" strokeWidth="3"/><path d="M-7 29L0 43L7 29Z" fill="#f3dec0"/><path d="M-2 39L0 43L2 39Z" fill="#766d7e"/></g>;
const StoryScene=({activity,parts,cover}:{activity:string;parts:Part[];cover?:string})=>{
 const id=React.useId().replace(/:/g,'');
 const palette=activity.startsWith('writing:')||['trazos','figuras','vocales','numeros','letras','palabras'].includes(activity)?['#f8eed8','#eddbbd']:['sumas','sumVisual','count','conteo','restas','subVisual','compare','numero_cantidad'].includes(activity)?['#edf4df','#d4e4c9']:['sumStars','subStars','stars','bubblesNum','abcBubbles','burbujas'].includes(activity)?['#e8e5f4','#d5cee9']:['#eaf1f2','#d5e3e6'];
 const sum=['sumas','sumVisual'].includes(activity),subtract=['restas','subVisual'].includes(activity),count=['count','conteo','numero_cantidad'].includes(activity),star=['sumStars','subStars','stars'].includes(activity),writing=activity.startsWith('writing:')||['trazos','figuras','vocales','numeros','letras','palabras'].includes(activity),book=['cuentos','frases','phraseRead','repaso'].includes(activity),memory=['memorama','imagen_imagen','letra_letra','mayus_minus','letra_dibujo','silaba_silaba','silaba_imagen','palabra_imagen','suma_resultado','resta_resultado','sonido_imagen','sonido_letra'].includes(activity),puzzle=activity==='rompecabezas'||activity.startsWith('puzzle:'),bubble=['burbujas','bubblesNum','abcBubbles'].includes(activity);
 const part=(p:Part,x:number,y:number,w:number)=>'art' in p?<Art art={p.art} x={x} y={y} size={w}/>:p.kind==='star'?<GoldStar x={x+w/2} y={y+w/2} n={p.label} s={w/57}/>:p.kind==='plain'?<Ink x={x+w/2} y={y+w/2} size={p.label.length>4?16:23}>{p.label}</Ink>:<PaperTile x={x+2} y={y+3} w={w-4} h={w-6} n={p.label} bubble={p.kind==='bubble'}/>;
 return <svg className="lea-menu-illustration" viewBox="0 0 200 128" aria-hidden="true"><defs><linearGradient id={id+'sky'} x2="0" y2="1"><stop stopColor={palette[0]}/><stop offset="1" stopColor={palette[1]}/></linearGradient></defs>
 <rect x="1" y="1" width="198" height="126" rx="17" fill={'url(#'+id+'sky)'}/>
 <path d="M2 99Q47 88 100 99T198 99V110Q198 126 181 126H19Q2 126 2 110Z" fill="#fff7e7" opacity=".48"/>
 <ellipse cx="100" cy="109" rx="76" ry="8" fill="#746982" opacity=".08"/>
 {sum||subtract?<g><Plate x={12} y={22} w={66} h={77}/><Plate x={122} y={22} w={66} h={77}/><Art art="flor" x={19} y={31} size={52}/><Art art="flor" x={129} y={31} size={52}/><Ink x={100} y={60} size={30} color="#78876d">{subtract?'−':'+'}</Ink>{subtract&&<path d="M134 85L174 33" stroke="#bb7583" strokeWidth="5" strokeLinecap="round"/>}<Ink x={45} y={88} size={15}>1</Ink><Ink x={155} y={88} size={15}>1</Ink></g>:
 count?<g><Plate x={13} y={24} w={174} h={78}/>{[0,1,2].map(i=><Art key={i} art="flor" x={17+i*41} y={40} size={43}/>)}<PaperTile x={146} y={42} w={34} h={42} n="3" fill="#e4d6ec"/></g>:
 star?<g>{activity!=='stars'&&<Ink x={100} y={21} size={20}>{activity==='sumStars'?'1 + 2':'4 − 1'}</Ink>}{(activity==='stars'?['2','5','8']:activity==='sumStars'?['3','4']:['3','2']).map((n,i,ns)=><GoldStar key={i} x={ns.length===3?40+i*60:62+i*76} y={activity==='stars'?65:77} n={n} s={ns.length===3?.87:1}/>)}</g>:
 writing?<g transform="rotate(-5 98 65)"><Plate x={25} y={15} w={140} h={101} fill="#fff8e8"/><path d="M40 43H149M40 70H149M40 97H149" stroke="#c0d4d5" strokeWidth="2"/><path d="M49 18V113" stroke="#e3b9c8" strokeWidth="1.5"/><Ink x={93} y={57} size={activity.includes('writeBlank')||activity.includes('writeSentence')?17:31} color="#9781b3">{activity.includes('numerosDos')?'24':activity.includes('writeWord')?'mamá':activity.includes('writeBlank')?'Mi ___':activity.includes('writeSentence')?'Mi mamá':activity.includes('trazos')?'∿':activity.includes('figuras')?'○ △':activity.includes('numeros')?'1 2':activity.includes('silabas')?'ma':activity==='palabras'?'sol':activity==='letras'?'A B':'A a'}</Ink><Pencil/></g>:
 cover||book?<OpenBook art={cover||'gato'} word={activity==='frases'||activity==='phraseRead'?'El gato':''}/>:
 puzzle?<g transform="translate(42 17)"><Plate x={0} y={0} w={116} h={94} fill="#f8f0dc"/><Art art="casa" x={21} y={8} size={74}/><path d="M58 2V24C76 12 77 45 58 36V94M2 47H31C20 30 49 30 44 47H78C67 64 95 64 88 47H114" fill="none" stroke="#fffdf0" strokeWidth="3" strokeLinecap="round"/><path d="M84 61H95C92 47 111 47 108 61H118V74C133 71 133 90 118 87V100H84Z" transform="translate(8 -5) rotate(8 101 80)" fill="#b0c9b4" stroke="#8fac9c" strokeWidth="1.5"/></g>:
 bubble?<g>{parts.map((p,i)=> <React.Fragment key={i}>{part(p,17+i*61, i===1?13:45,48)}</React.Fragment>)}</g>:
 memory?<g><g transform="rotate(-8 62 64)"><Plate x={19} y={22} w={78} h={85}/>{part(parts[0],29,33,58)}</g><g transform="rotate(7 138 64)"><Plate x={103} y={22} w={78} h={85} fill="#f0e3ef" stroke="#c7aec8"/>{part(parts[1]??parts[0],113,33,58)}</g></g>:
 <g><Plate x={9} y={23} w={182} h={84} fill="#fff9e9"/>{parts.map((p,i)=>{const w=Math.min(65,172/parts.length);return <React.Fragment key={i}>{part(p,100-parts.length*w/2+i*w,65-w/2,w)}</React.Fragment>})}</g>}
 </svg>;
};

export const ActivityCard:React.FC<{activity:string;title:string;sub:string;onClick:()=>void;cover?:string;bg?:string;spoken?:SpeechItem;'data-category-item'?:string;type?:'button'}>=({activity,title,sub,onClick,cover,bg,spoken,'data-category-item':category})=>{
 const special=['maze','shadows','differences','hidden','classify'].includes(activity);
 const colors=['#f3e4ed','#e1eee3','#e5ebf7','#faecd1'];
 const color=colors[Array.from(activity).reduce((n,ch)=>n+ch.charCodeAt(0),0)%colors.length];
 const parts=cover?[A(cover)]:examples[activity]??(activity.startsWith('puzzle:')?[A('rompecabezas'),L(activity.split(':')[1])]:[A('cuentos')]);
 return <article className="lea-activity-card" data-activity-card={activity} style={{background:bg??color}}>
  <button type="button" className="lea-activity-launch" data-category-item={category} aria-label={title} onClick={onClick}>
   <div className="lea-activity-picture" aria-hidden="true">{special?<MiniScene activity={activity}/>:<StoryScene activity={activity} parts={parts} cover={cover}/>}</div>
   <strong>{title}</strong>
  </button>
  <button type="button" className="lea-activity-speak" aria-label={'Oír explicación: '+title} onClick={()=>{void audioEngine.playSequence([spoken??resolveActivityCardSpeech(activity,title,sub)])}}><ListenSpeakerIcon size={20}/></button>
 </article>;
};
