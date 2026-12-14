import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {WORDS,DECODABLE_WORDS,ALPHABET,SYLLABLE_FAMILIES,DECODABLE_PHRASES,PHONOLOGICAL_EXERCISES} from '../data/curriculum';
import {PRACTICE_WORDS} from '../data/practiceVocabulary';
import {INTERACTIVE_STORIES} from '../data/stories';
import {ALL_AREAS} from '../data/levels';
import {WORLD_LIST} from '../data/worlds';
import {getWorldRewards} from '../data/rewardsCatalog';
import {ILLUSTRATION_CATALOG} from './illustrationCatalog';
import {EduIllustration} from './EduIllustration';
import {WorldObjectArt,hasWorldObjectArt} from './WorldObjectArt';
import { WorldScenes32 } from './WorldScenes32';
import {ACTORS,RevisedWorldTerrain} from './RevisedWorldScenes';

export const vocabulary=[...new Map([...WORDS,...PRACTICE_WORDS].map(w=>[w.word.toLowerCase(),w])).values()];
export const educationalKeys=new Set([
 ...WORDS.map(w=>w.artKey),...PRACTICE_WORDS.map(w=>w.artKey),...DECODABLE_WORDS.map(w=>w.artKey),...ALPHABET.map(a=>a.artKey),
 ...Object.values(SYLLABLE_FAMILIES).flat().map(s=>s.artKey),
 ...DECODABLE_PHRASES.flatMap(p=>[p.correctArt,...p.distractors.map(d=>d.artKey)]),
 ...PHONOLOGICAL_EXERCISES.flatMap(p=>[p.promptArt,...p.options.flatMap(o=>o.artKey?[o.artKey]:[])]),
 ...INTERACTIVE_STORIES.flatMap(s=>[s.coverArt,...s.pages.flatMap(p=>[...p.artKeys,...(p.question?.options.map(o=>o.artKey)??[]),...(p.choice?.options.map(o=>o.artKey)??[])])]),
 ...ALL_AREAS.map(a=>a.artKey)
].filter(Boolean));
export const eduMarkup=(artKey:string)=>renderToStaticMarkup(React.createElement(EduIllustration,{artKey,size:64}));
export const worldMarkup=(kind:Parameters<typeof WorldObjectArt>[0]['kind'])=>renderToStaticMarkup(React.createElement(WorldObjectArt,{kind,size:64}));
export const terrainMarkup=(world:typeof WORLD_LIST[number])=>ACTORS[world.id]?renderToStaticMarkup(React.createElement('svg',{viewBox:'0 0 390 690',width:195,height:345},React.createElement(RevisedWorldTerrain,{world}))):renderToStaticMarkup(React.createElement('div',{style:{position:'relative',width:195,height:345,overflow:'hidden'}},React.createElement(WorldScenes32,{world,reducedMotion:true})));
const hasShape=(markup:string)=>/<(?:path|circle|ellipse|rect|polygon|polyline|line|text|image)\b/.test(markup);
export function auditIllustrations(){
 const groups=new Map<string,string[]>();
 const educational=[...educationalKeys].map(key=>{const markup=eduMarkup(key);const shape=markup.slice(markup.indexOf('>')+1);const group=groups.get(shape)??[];group.push(key);groups.set(shape,group);return {key,word:ILLUSTRATION_CATALOG[key]?.word,registered:!!ILLUSTRATION_CATALOG[key]?.available,drawn:hasShape(markup)&&!markup.includes('data-missing-illustration')&&markup.includes('data-art-valid="true"')};});
 const identicalArtGroups=[...groups.values()].filter(keys=>keys.length>1);
 const worlds=WORLD_LIST.map(world=>{
  const actors=ACTORS[world.id]??[];
  const rewards=getWorldRewards(world.id);
  const all=[...new Set([...world.objects,...actors.map(a=>a[0]),...rewards.map(r=>r.objectKind),world.rewardObject])];
  const missingArt=all.filter(k=>!hasWorldObjectArt(k)||!hasShape(worldMarkup(k))||worldMarkup(k).includes('data-missing-world-art'));
  return {id:world.id,name:world.name,activities:world.objects,actors:actors.map(([kind,x,y,size,motion])=>({kind,x,y,size,motion})),rewards:rewards.map(r=>({id:r.id,kind:r.objectKind,name:r.name})),missingArt,actorsMissingFromActivities:[...new Set(actors.map(a=>a[0]).filter(k=>!world.objects.includes(k)))],rewardOnly:rewards.filter(r=>!world.objects.includes(r.objectKind)).map(r=>r.objectKind),terrainDrawn:hasShape(terrainMarkup(world))};
 });
 return {vocabularyCount:vocabulary.length,decodableCount:DECODABLE_WORDS.length,educational,worlds,identicalArtGroups};
}
