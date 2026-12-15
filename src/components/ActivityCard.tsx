import React from 'react';
import {EduIllustration} from '../art/EduIllustration';
import {ListenSpeakerIcon} from '../art/CategoryIcons';
import {audioEngine} from '../audio/audioEngine';

type Part={art:string}|{label:string;kind?:'bubble'|'star'|'tile'|'plain'};
const A=(art:string):Part=>({art});
const L=(label:string,kind: 'bubble'|'star'|'tile'|'plain'='tile'):Part=>({label,kind});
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
export const ActivityCard:React.FC<{activity:string;title:string;sub:string;onClick:()=>void;cover?:string;bg?:string;'data-category-item'?:string;type?:'button'}>=({activity,title,sub,onClick,cover,bg,'data-category-item':category})=>{
 const parts=cover?[A(cover)]:examples[activity]??(activity.startsWith('puzzle:')?[A('rompecabezas'),L(activity.split(':')[1])]:[A('cuentos')]);
 return <article className="lea-activity-card" data-activity-card={activity} style={{background:bg??'#fff8ee'}}>
  <button type="button" className="lea-activity-launch" data-category-item={category} aria-label={title} onClick={onClick}>
   <div className="lea-activity-picture" aria-hidden="true">{parts.map((part,i)=><div key={i} className={'lea-activity-part '+('art' in part?'lea-activity-drawing':'lea-activity-'+part.kind)}>{'art' in part?<EduIllustration artKey={part.art} size={100}/>:part.kind==='star'?<svg viewBox="0 0 72 72"><path d="M36 3Q39 3 46 23L68 26Q72 28 55 44L59 65Q58 70 36 57Q14 70 13 65L17 44Q0 28 4 26L26 23Z" fill="#f0d29a" stroke="#c5a66e" strokeWidth="2"/><text x="36" y="43" textAnchor="middle" fontSize="26" fontWeight="800" fill="#775c55">{part.label}</text></svg>:part.label}</div>)}</div>
   <strong>{title}</strong>
  </button>
  <button type="button" className="lea-activity-speak" aria-label={'Escuchar: '+title} onClick={()=>{void audioEngine.playSequence([{text:title+'. '+sub}])}}><ListenSpeakerIcon size={20}/></button>
 </article>;
};
