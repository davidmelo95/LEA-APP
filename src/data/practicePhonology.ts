import type { PhonologicalEntry, WordEntry } from './curriculum';
import { normalizeSyllable, type PracticeWord } from './practiceVocabulary';

const verifiedGroups=[
  ['gato','pato'],['luna','tuna','cuna'],['mano','gusano'],['sopa','copa','ropa'],
  ['pala','sala'],['lata','bata'],['tela','vela'],['casa','masa','pasa'],['foco','coco'],
  ['paleta','maleta','maceta','raqueta','cometa','veleta','muleta'],['moto','foto','voto'],
  ['pino','molino','pepino'],['rana','lana'],['piña','niña'],['toro','loro'],
  ['taco','saco'],['dado','helado','venado'],['bote','elote'],['pelo','chelo'],
  ['nido','vestido'],['cama','rama'],['pila','mochila'],['capa','tapa'],['bota','gota','pelota','nota'],
  ['mora','mecedora'],['silla','semilla'],['nabo','lavabo'],['goma','loma','paloma'],['lodo','codo'],
  ['tina','mina'],['medusa','blusa']
];
const spokenCounts=['','una sílaba','dos sílabas','tres sílabas','cuatro sílabas','cinco sílabas','seis sílabas'];
const asOption=(w:PracticeWord)=>({id:w.id,label:w.word,artKey:w.artKey,spoken:w.word});
const initSound=(w:PracticeWord)=>normalizeSyllable(w.syllables[0]).replace(/^v/,'b').replace(/^z/,'s').replace(/^c(?=[ei])/,'s').replace(/^g(?=[ei])/,'j').replace(/^c(?=[aou])/,'k').replace(/^qu(?=[ei])/,'k').replace(/^gu(?=[ei])/,'g');
export function buildPracticePhonology(words:WordEntry[],examples:PracticeWord[]):PhonologicalEntry[]{
  const all=[...new Map([...words,...examples].map(w=>[w.word.toLowerCase(),{id:w.id,word:w.word.toLowerCase(),syllables:w.syllables,artKey:w.artKey}])).values()];
  const result:PhonologicalEntry[]=[];
  // A real question without announcing the number in the prompt.
  for(const w of all){
    const n=w.syllables.length;
    if(n<1||n>5)continue;
    const options=n<=2?[1,2,3]:n===3?[2,3,4]:[3,4,5];
    result.push({id:'practice_count_'+w.id,kind:'syllableCount',promptWord:w.word,promptArt:w.artKey,promptSpoken:'¿Cuántas sílabas tiene la palabra '+w.word+'?',correctId:String(n),options:options.map(v=>({id:String(v),label:String(v),spoken:spokenCounts[v]})),tier:n<=2?2:n===3?3:4});
  }
  // Same initial syllable rather than visually matching unlearned spelling.
  const groups=new Map<string,PracticeWord[]>();
  for(const w of all){
    const initial=initSound(w);
    if(!/^(?:[mpsltndfbvrjñk]|ch|qu|gu|c|g)[aeiou]$/.test(initial))continue;
    const a=groups.get(initial)??[];a.push(w);groups.set(initial,a);
  }
  for(const [initial,group] of groups){
    if(group.length<2)continue;
    for(let i=0;i<group.length;i++){
      const w=group[i],correct=group.slice(i+1).concat(group.slice(0,i)).find(v=>v.artKey!==w.artKey);
      if(!correct)continue;
      const others=all.filter(v=>initSound(v)!==initial&&v.artKey!==w.artKey&&v.artKey!==correct.artKey);
      const wrong1=others[(i*7)%others.length],wrong2=others.slice((i*11)%others.length).concat(others).find(v=>v.artKey!==wrong1?.artKey);
      if(!wrong1||!wrong2)continue;
      result.push({id:'practice_initial_'+w.id,kind:'initialSound',promptWord:w.word,promptArt:w.artKey,promptSpoken:'¿Qué dibujo comienza con la misma sílaba que '+w.word+'?',correctId:correct.id,options:[correct,wrong1,wrong2].map(asOption),tier:2});
    }
  }
  const byWord=new Map(all.map(w=>[w.word,w]));
  // Group membership is curated, not a spelling-based rhyme guess.
  const valid=verifiedGroups.map(g=>g.flatMap(w=>byWord.get(w)?[byWord.get(w)!]:[])).filter(g=>g.length>=2);
  const used=new Set<string>();
  for(const group of valid){
    for(let i=0;i<group.length;i++){
      const w=group[i];if(used.has(w.id))continue;
      const correct=group.find(v=>v.id!==w.id&&v.artKey!==w.artKey);
      if(!correct)continue;
      const sameGroups=valid.filter(g=>g.some(v=>group.some(p=>p.id===v.id))).flat();
      const excluded=new Set(sameGroups.map(v=>v.id));
      const other=valid.flat().filter(v=>!excluded.has(v.id)&&v.artKey!==w.artKey&&v.artKey!==correct.artKey);
      const wrong1=other[(i*5)%other.length],wrong2=other.find(v=>v.artKey!==wrong1?.artKey);
      if(!wrong1||!wrong2)continue;
      used.add(w.id);
      result.push({id:'practice_rhyme_'+w.id,kind:'rhyme',promptWord:w.word,promptArt:w.artKey,promptSpoken:'¿Qué dibujo rima con '+w.word+'?',correctId:correct.id,options:[correct,wrong1,wrong2].map(asOption),tier:2});
    }
  }
  return result;
}
