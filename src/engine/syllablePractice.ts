import { ACTIVE_WORDS, SYLLABLE_FAMILIES, type SyllableEntry } from '../data/curriculum';
import { ACTIVE_PRACTICE_WORDS, normalizeSyllable, type PracticeWord } from '../data/practiceVocabulary';
import type { ItemMastery } from '../types/lea';

export interface SyllableExample extends PracticeWord { position:number; }
export type PracticeStyle='listen'|'wordSound'|'imageChoice'|'complete';
export interface PracticeRound {
  style:PracticeStyle;
  example?:SyllableExample;
  imageOptions?:{syllable:SyllableEntry;example:SyllableExample}[];
  exampleIds:string[];
}
const allWords:PracticeWord[]=Array.from(new Map([...ACTIVE_WORDS,...ACTIVE_PRACTICE_WORDS].map(w=>[w.word.toLowerCase(),{id:w.id,word:w.word.toLowerCase(),syllables:w.syllables,artKey:w.artKey}])).values());
const bank=new Map<string,SyllableExample[]>();
for(const w of allWords){
  w.syllables.forEach((syllable,position)=>{
    const normalized=normalizeSyllable(syllable);
    const list=bank.get(normalized)??[];
    list.push({...w,position});
    bank.set(normalized,list);
  });
}
export function getSyllableExamples(syllable:string):SyllableExample[]{
  return bank.get(normalizeSyllable(syllable))??[];
}
export function getSyllableCoverage():Record<string,number>{
  return Object.fromEntries(Object.values(SYLLABLE_FAMILIES).flat().map(s=>[s.syllable,new Set(getSyllableExamples(s.syllable).map(w=>w.id)).size]));
}
function sample<T>(list:T[],rng:()=>number):T|undefined{
  return list.length?list[Math.min(list.length-1,Math.floor(rng()*list.length))]:undefined;
}
function chooseExample(list:SyllableExample[],used:Set<string>,recent:Set<string>,rng:()=>number):SyllableExample|undefined{
  const fresh=list.filter(w=>!used.has(w.id)&&!recent.has(w.id));
  const unused=list.filter(w=>!used.has(w.id));
  return sample(fresh.length?fresh:unused.length?unused:list,rng);
}
export function isDecodableContext(example:SyllableExample,mastery:Record<string,ItemMastery>={}):boolean{
  // Only the missing syllable is the current teaching target. Other written
  // syllables need actual autonomous evidence; vowels are foundational.
  return example.syllables.every((s,i)=>{
    if(i===example.position)return true;
    const normalized=normalizeSyllable(s);
    if(/^[aeiou]$/.test(normalized))return true;
    const record=mastery[normalized];
    return record?.category==='syllable'&&record.firstTryCorrect>=2&&record.recentMastery>=70;
  });
}
export function describePosition(example:SyllableExample):string{
  if(example.position===0)return 'al principio';
  if(example.position===example.syllables.length-1)return 'al final';
  return 'en la sílaba número '+(example.position+1);
}
export function makeSyllablePractice(
  target:SyllableEntry,
  choices:SyllableEntry[],
  style:PracticeStyle,
  usedIds:string[]=[],
  recentIds:string[]=[],
  mastery:Record<string,ItemMastery>={},
  rng:()=>number=Math.random,
):PracticeRound{
  const used=new Set(usedIds),recent=new Set(recentIds);
  const examples=getSyllableExamples(target.syllable);
  if(style==='listen')return {style,exampleIds:[]};
  if(style==='imageChoice'){
    // Identical question position for every option: initial exact syllable,
    // unique illustration and only one correct answer. Rare syllables fall
    // back to the sound-only exercise rather than fabricated words.
    const picked:{syllable:SyllableEntry;example:SyllableExample}[]=[];
    const art=new Set<string>();
    for(const syllable of choices){
      const candidates=getSyllableExamples(syllable.syllable).filter(e=>e.position===0&&!art.has(e.artKey));
      const example=chooseExample(candidates,used,recent,rng);
      if(!example){picked.length=0;break;}
      picked.push({syllable,example});used.add(example.id);art.add(example.artKey);
    }
    if(picked.length>=3)return {style,imageOptions:picked,exampleIds:picked.map(o=>o.example.id)};
    style='wordSound';
  }
  if(style==='complete'){
    // Do not expose future syllables in written exercises. Prioritize an
    // unshown decodable word; otherwise prefer new oral examples.
    const decodable=examples.filter(e=>isDecodableContext(e,mastery)&&e.syllables.length>1);
    const fresh=decodable.filter(e=>!used.has(e.id)&&!recent.has(e.id));
    const example=sample(fresh,rng);
    if(example)return {style,example,exampleIds:[example.id]};
    style='wordSound';
  }
  const example=chooseExample(examples,used,recent,rng);
  return example?{style:'wordSound',example,exampleIds:[example.id]}:{style:'listen',exampleIds:[]};
}
export function practiceStyleForRound(kind:string,round:number,sessionIndex:number,allowVariants=true):PracticeStyle{
  if(kind==='monoComplete')return 'complete';
  if(kind==='monoBubbles'||!allowVariants)return 'listen';
  const styles:PracticeStyle[]=['listen','wordSound','imageChoice'];
  return styles[(Math.max(0,round-1)+Math.max(0,sessionIndex))%styles.length];
}
