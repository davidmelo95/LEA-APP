import { MOTIF_LABELS } from '../data/worldMotifs';
import React from 'react';
import {WORLD_LIST} from '../data/worlds';
import {WorldObjectArt} from './WorldObjectArt';
import {EduIllustration} from './EduIllustration';
import {getIllustrationMeta} from './illustrationCatalog';
import type {WorldObjectKind} from '../types/lea';
const special:Record<string,string>={estrellaPlat:'Estrella de plataformas',estrellaHeroe:'Estrella de héroe',florPlat:'Flor de plataformas',hongoPlat:'Hongo',engraje:'Engranaje',estrellaMar:'Estrella de mar',dinoBebe:'Dinosaurio bebé'};
const worldKeys=new Set<string>(WORLD_LIST.flatMap(w=>w.objects));
function splitKey(raw:string){return raw.replace(/([a-záéíóúñ])([A-Z])/g,'$1 $2').replace(/_/g,' ').trim()}
export function describeLearningItem(id:string):{label:string;world?:WorldObjectKind;art?:string}{
 const world=id.match(/(?:^|:)img_w_([A-Za-z0-9_]+)/)?.[1]??id.match(/^world:(.+)$/)?.[1];
 if(world){const label=MOTIF_LABELS[world as WorldObjectKind]??special[world]??splitKey(world);return {label,world:worldKeys.has(world)||Object.hasOwn(special,world)||Object.hasOwn(MOTIF_LABELS,world)?world as WorldObjectKind:undefined}}
 const art=id.match(/^img_a_(.+)$/)?.[1]??id;
 const meta=getIllustrationMeta(art);if(meta)return {label:meta.word,art};
 const num=id.match(/^(?:num|count|bubble_num)_(\d+)$/);if(num)return {label:num[1]};
 const math=id.match(/^(add|sub)_(\d+)_(\d+)$/);if(math)return {label:math[2]+(math[1]==='add'?' + ':' − ')+math[3]};
 const syl=id.match(/^(?:sil|syllable|mono|letter|abc|word)_(.+)$/);if(syl)return {label:splitKey(syl[1])};
 if(/^\p{L}{1,5}$/u.test(id))return {label:id};
 return {label:'Ejercicio de práctica'};
}
export const LearningItemLabel:React.FC<{id:string;small?:boolean}>=({id,small=false})=>{const item=describeLearningItem(id);const size=small?26:42;return <span className="inline-flex max-w-full items-center gap-1.5 align-middle">{item.world?<WorldObjectArt kind={item.world} size={size}/>:item.art?<EduIllustration artKey={item.art} size={size}/>:null}<span className="min-w-0 break-words">{item.label}</span></span>};
