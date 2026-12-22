import {ALPHABET,DECODABLE_PHRASES,SYLLABLE_FAMILIES,SYLLABLE_FAMILY_METADATA,ACTIVE_DECODABLE_WORDS,getWordsForFamilies,PHONOLOGICAL_EXERCISES} from '../data/curriculum';
import {ALL_AREAS,ADVENTURE_LEVELS,type AdventureLevel,type LevelParams} from '../data/levels';
import {TRACE_GUIDES} from '../data/strokes';
import {WRITING_EXERCISES,type WritingMode} from '../data/writingPractice';
import {evaluateLevelContentEvidence,masteryEvidenceId} from './adaptive';
import type {AreaId,ConcreteDifficulty,Profile,TopicStudyProgress} from '../types/lea';

export type StudyGroup='familias'|'letras'|'palabras'|'numeros'|'sumas'|'restas'|'escritura'|'sonidos'|'memorama'|'rompecabezas'|'logica'|'cuentos';
export const STUDY_GROUPS: {id:StudyGroup;title:string;art:string;sample:string}[]=[
 {id:'familias',title:'Familias silábicas',art:'mono_sil',sample:'ma · me · mi'},
 {id:'letras',title:'Letras y vocales',art:'abeja',sample:'A · B · C'},
 {id:'palabras',title:'Palabras y frases',art:'casa',sample:'ma + má'},
 {id:'numeros',title:'Números',art:'numeros',sample:'1 · 2 · 3'},
 {id:'sumas',title:'Sumas',art:'sumas',sample:'1 + 2'},
 {id:'restas',title:'Restas',art:'restas',sample:'4 − 1'},
 {id:'escritura',title:'Escritura',art:'escritura',sample:'A a'},
 {id:'sonidos',title:'Rimas y sonidos',art:'gato',sample:'♫'},
 {id:'memorama',title:'Memorama',art:'memorama',sample:'Parejas'},
 {id:'rompecabezas',title:'Rompecabezas',art:'rompecabezas',sample:'Piezas'},
 {id:'logica',title:'Lógica',art:'logica',sample:'Patrones'},
 {id:'cuentos',title:'Cuentos',art:'cuentos',sample:'Historias'},
];
export interface StudyStep {id:string;label:string;level:AdventureLevel; evidence:boolean}
export interface StudyTopic {id:string;group:StudyGroup;title:string;sample:string;art:string;steps:StudyStep[]}
const topics:StudyTopic[]=[];
const step=(id:string,label:string,area:AreaId,mechanic:string,difficulty:ConcreteDifficulty,params:LevelParams,evidence=true):StudyStep=>({id,label,evidence,level:{id:'study_'+id,area,stageNumber:0,title:label,description:label,objective:label,difficulty,mechanic,skillId:ALL_AREAS.find(a=>a.id===area)!.skillId,prerequisites:[],params}});
const textStep=(mode:WritingMode,ids:string[],difficulty:ConcreteDifficulty)=>step('write_'+mode,mode==='word'?'Escribe palabras':mode==='blank'?'Completa la oración':'Escribe la oración','escritura','writeText',difficulty,{writingMode:mode,targetItemIds:ids,strictStudyTargets:true});
const traceStep=(ids:string[],category:NonNullable<LevelParams['writingCategory']>,difficulty:ConcreteDifficulty=3)=>step('trace','Escribe con tu dedo','escritura','trace',difficulty,{writingCategory:category,targetItemIds:ids,strictStudyTargets:true});
for(const [family,entries] of Object.entries(SYLLABLE_FAMILIES)){
 const ids=entries.map(s=>s.syllable),difficulty=Math.max(...entries.map(s=>s.tier)) as ConcreteDifficulty;
 const params={allowedFamilies:[family],targetItemIds:ids,strictStudyTargets:true};
 const steps=[step('listen','Escucha y elige','mono','monoListen',difficulty,params),step('bubbles','Atrapa la sílaba','mono','monoBubbles',difficulty,params),step('complete','Completa la sílaba','mono','monoComplete',difficulty,params)];
 const traces=TRACE_GUIDES.filter(g=>g.category==='silabas'&&ids.includes(g.label.toLowerCase())).map(g=>g.id);
 if(traces.length)steps.push(traceStep(traces,'silabas',difficulty));
 const written=WRITING_EXERCISES.filter(x=>x.mode==='word'&&x.families.length===1&&x.families[0]===family&&x.difficulty<=Math.max(2,difficulty)).map(x=>x.id);if(written.length)steps.push(textStep('word',written,difficulty));
 const words=getWordsForFamilies([family]);
 if(words.length)steps.push(step('words','Construye palabras','silabas','buildWord',difficulty,{allowedFamilies:[family],targetItemIds:words.map(w=>w.id),strictStudyTargets:true}));
 topics.push({id:'family:'+family,group:'familias',title:SYLLABLE_FAMILY_METADATA[family]?.displayTitle??('Familia '+family),sample:ids.join(' · '),art:entries[0].artKey,steps});
 for(const s of entries){
  const target={allowedFamilies:[family],targetItemIds:[s.syllable],strictStudyTargets:true};
  const single=[step('listen','Escucha y elige','mono','monoListen',s.tier,target),step('bubbles','Atrapa la sílaba','mono','monoBubbles',s.tier,target),step('complete','Completa la sílaba','mono','monoComplete',s.tier,target)];
  const g=TRACE_GUIDES.find(g=>g.category==='silabas'&&g.label.toLowerCase()===s.syllable);
  if(g)single.push(traceStep([g.id],'silabas',s.tier));
  topics.push({id:'syllable:'+s.syllable,group:'familias',title:s.syllable,sample:s.word,art:s.artKey,steps:single});
 }
}
const letters=(id:string,title:string,keys:string[])=>{
 const entries=ALPHABET.filter(a=>keys.includes(a.key));const d=Math.max(...entries.map(a=>a.tier)) as ConcreteDifficulty;
 const params={allowedLetters:keys,targetItemIds:keys,strictStudyTargets:true};
 const steps=[step('picture','Letra y dibujo','abc','abcPicture',d,params),step('case','Mayúscula y minúscula','abc','abcCase',d,params),step('bubbles','Atrapa la letra','abc','abcBubbles',d,params)];
 const traces=TRACE_GUIDES.filter(g=>g.category==='letras'&&entries.some(a=>a.letter===g.label)).map(g=>g.id);
 if(traces.length)steps.push(traceStep(traces,'letras',d));
 topics.push({id,group:'letras',title,sample:entries.map(a=>a.letter+' '+a.lower).join(' · '),art:entries[0].artKey,steps});
};
letters('letters:vowels','Vocales',['a','e','i','o','u']);
for(const a of ALPHABET)letters('letter:'+a.key,'Letra '+a.letter,[a.key]);
for(const [min,max] of [[1,3],[1,5],[1,10],[11,20],[21,50],[51,100]]){
 const ns=Array.from({length:max-min+1},(_,i)=>min+i),d=(max<=5?1:max<=10?2:max<=20?3:max<=50?4:5) as ConcreteDifficulty;
 const range:[number,number]=[min,max],steps:StudyStep[]=[];
 if(max<=10)steps.push(step('count','Cuenta los objetos','numeros','count',d,{numberRange:range,targetItemIds:ns.map(n=>'count_'+n),strictStudyTargets:true}));
 steps.push(step('find','Encuentra el número','numeros','findNum',d,{numberRange:range,targetItemIds:ns.map(n=>'num_'+n),strictStudyTargets:true}),step('bubbles','Atrapa los números','numeros','bubblesNum',d,{numberRange:range,targetItemIds:ns.map(n=>'num_'+n),strictStudyTargets:true}));
 const traces=TRACE_GUIDES.filter(g=>g.category==='numeros'&&ns.includes(Number(g.label))).map(g=>g.id);
 if(traces.length)steps.push(traceStep(traces,'numeros',d));
 topics.push({id:'numbers:'+min+'-'+max,group:'numeros',title:'Del '+min+' al '+max,sample:ns.slice(0,4).join(' · ')+(ns.length>4?' … '+max:''),art:'numeros',steps});
}
for(let n=1;n<=100;n++){
 const d=(n<=5?1:n<=10?2:n<=20?3:n<=50?4:5) as ConcreteDifficulty;
 const range:[number,number]=[Math.max(1,n-2),Math.min(100,Math.max(3,n+2))];
 const steps:StudyStep[]=[];
 if(n<=10)steps.push(step('count','Cuenta los objetos','numeros','count',d,{numberRange:[Math.max(1,n-2),Math.min(10,Math.max(3,n+2))],targetItemIds:['count_'+n],strictStudyTargets:true}));
 steps.push(step('find','Encuentra el número','numeros','findNum',d,{numberRange:range,targetItemIds:['num_'+n],strictStudyTargets:true}),step('bubbles','Atrapa el número','numeros','bubblesNum',d,{numberRange:range,targetItemIds:['num_'+n],strictStudyTargets:true}));
 const guide=TRACE_GUIDES.find(g=>g.category==='numeros'&&g.label===String(n));
 if(guide)steps.push(traceStep([guide.id],'numeros',d));
 topics.push({id:'number:'+n,group:'numeros',title:'Número '+n,sample:String(n),art:'numeros',steps});
}
for(const area of ['sumas','restas'] as const)for(const max of [3,5,10,15,20]){
 const add=area==='sumas',d=(max<=5?1:max<=10?2:max<=15?3:4) as ConcreteDifficulty;
 const ids=Array.from({length:add?max-1:max},(_,i)=>add?'add_'+(i+1)+'_'+(max-i-1):'sub_'+max+'_'+(i+1));
 const params={mathMax:max,mathMin:max,targetItemIds:ids,strictStudyTargets:true};
 const steps=[step('visual',add?'Junta los objetos':'Quita los objetos',area,add?'sumVisual':'subVisual',d,params),step('stars','Calcula y elige',area,add?'sumStars':'subStars',d,params)];
 topics.push({id:area+':'+max,group:area,title:(add?'Sumas que dan ':'Restas desde ')+max,sample:add?'1 + '+(max-1):max+' − 1',art:area,steps});
}
for(const w of ACTIVE_DECODABLE_WORDS.filter(w=>!w.requiredFamilies.length||getWordsForFamilies(w.requiredFamilies).some(candidate=>candidate.id===w.id))){
 const params={allowedFamilies:w.requiredFamilies,targetItemIds:[w.id],strictStudyTargets:true,wordMaxTier:w.tier};
 const steps=[step('word','Construye la palabra','silabas','buildWord',w.tier,params)];
 const label=w.word.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();
 const guide=TRACE_GUIDES.find(g=>g.category==='palabras'&&g.label===label);
 if(guide)steps.push(traceStep([guide.id],'palabras',w.tier));
 const written=WRITING_EXERCISES.find(x=>x.id==='write_word_'+w.id);if(written)steps.push(textStep('word',[written.id],w.tier));
 topics.push({id:'word:'+w.id,group:'palabras',title:w.word,sample:w.syllables.join(' · '),art:w.artKey,steps});
}
const writingTitles:Record<string,string>={trazos:'Trazos suaves',figuras:'Figuras',vocales:'Vocales',numeros:'Números escritos',letras:'Letras escritas',silabas:'Sílabas escritas',palabras:'Palabras escritas'};
for(const [category,title] of Object.entries(writingTitles)){
 const all=TRACE_GUIDES.filter(g=>g.category===category);
 for(const d of [...new Set(all.map(g=>g.difficulty))].sort()){
  const guides=all.filter(g=>g.difficulty===d),ids=guides.map(g=>g.id);
  if(ids.length)topics.push({id:'writing:'+category+':'+d,group:'escritura',title:title+' · '+d,sample:guides.slice(0,5).map(g=>g.label).join(' · '),art:'escritura',steps:[traceStep(ids,category as NonNullable<LevelParams['writingCategory']>,d)]});
 }
}
for(const mode of ['word','blank','sentence'] as const){for(const difficulty of [1,2,3,4,5] as const){const exercises=WRITING_EXERCISES.filter(x=>x.mode===mode&&x.difficulty===difficulty);if(exercises.length)topics.push({id:'writing:text:'+mode+':'+difficulty,group:'escritura',title:(mode==='word'?'Escribe palabras':mode==='blank'?'Completa oraciones':'Escribe oraciones')+' · '+difficulty,sample:mode==='word'?'ma · me · mi':mode==='blank'?'Mi ___ me ___':'Escucha y escribe',art:'escritura',steps:[textStep(mode,exercises.map(x=>x.id),difficulty)]});}}
for(const [kind,title] of [['rhyme','Rimas'],['initialSound','Sonido inicial'],['syllableCount','Contar sílabas']] as const){
 const ids=PHONOLOGICAL_EXERCISES.filter(e=>e.kind===kind).map(e=>e.id);
 if(ids.length)topics.push({id:'sound:'+kind,group:'sonidos',title,sample:'Escucha y encuentra',art:'gato',steps:[step('sound',title,'abc','phonological',3,{phonologicalKind:kind,targetItemIds:ids,strictStudyTargets:true})]});
}
// Reuse the original curriculum for topics whose mechanics need their own dedicated parameters.
for(const l of ADVENTURE_LEVELS.filter(l=>['silabas','cuentos','memorama','rompecabezas','logica'].includes(l.area))){
 const group:StudyGroup=l.area==='silabas'?'palabras':l.area as StudyGroup;
 const scope={...l.params};
 // Only opt into exact target filtering when the target pool is known and nonempty.
 if(l.mechanic==='buildWord'){
  const allowed=scope.allowedFamilies?.length?getWordsForFamilies(scope.allowedFamilies):ACTIVE_DECODABLE_WORDS;
  const ids=scope.targetItemIds.filter(id=>allowed.some(w=>w.id===id));
  if(ids.length){scope.targetItemIds=ids;scope.strictStudyTargets=true}
 }
 if(l.mechanic==='phraseRead'){const ids=scope.targetItemIds.filter(id=>DECODABLE_PHRASES.some(p=>p.id===id));if(ids.length)scope.allowedPhraseIds=ids;}
 const first:StudyStep={id:'practice',label:l.title,level:{...l,params:scope},evidence:l.area==='silabas'&&l.mechanic==='buildWord'&&!!scope.strictStudyTargets};
 const steps=[first];
 if(l.mechanic==='buildWord'&&scope.strictStudyTargets){
  const traces=TRACE_GUIDES.filter(g=>g.category==='palabras'&&ACTIVE_DECODABLE_WORDS.some(w=>scope.targetItemIds.includes(w.id)&&w.word.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase()===g.label)).map(g=>g.id);
  if(traces.length)steps.push(traceStep(traces,'palabras',l.difficulty));
 }
 if(l.mechanic==='phraseRead'&&scope.targetItemIds.some(id=>DECODABLE_PHRASES.some(p=>p.id===id))){const ids=scope.targetItemIds.filter(id=>DECODABLE_PHRASES.some(p=>p.id===id));steps.push({...first,id:'order',label:'Ordena la frase',level:{...l,params:{...scope,allowedPhraseIds:ids,phraseOrderOnly:true}},evidence:false})}
 topics.push({id:'curriculum:'+l.id,group,title:l.title,sample:l.description,art:ALL_AREAS.find(a=>a.id===l.area)!.artKey,steps});
}
export const STUDY_TOPICS=[...new Map(topics.map(t=>[t.id,t])).values()];
export const getStudyTopic=(id:string|undefined)=>STUDY_TOPICS.find(t=>t.id===id);
export function stepEvidence(s:StudyStep,p:Profile){
 return !s.evidence||evaluateLevelContentEvidence(s.level.params.targetItemIds.map(id=>masteryEvidenceId(s.level.area,id)),p.itemMastery??{},s.level.area).ready;
}
export function getTopicStatus(topic:StudyTopic,p:Profile){
 const progress=p.topicStudy?.[topic.id],done=topic.steps.filter(s=>{const record=progress?.steps?.[s.id];return !!record&&record.accuracy>=85&&(s.evidence||record.sessions>=2)&&stepEvidence(s,p)}).length;
 return {sessions:progress?.sessions??0,done,total:topic.steps.length,ready:done===topic.steps.length};
}
export function nextStudyStep(topic:StudyTopic,p:Profile):StudyStep{
 const progress=p.topicStudy?.[topic.id];const unvisited=topic.steps.find(s=>!progress?.steps?.[s.id]);if(unvisited)return unvisited;
 // Rotate through weak steps rather than trapping the child in the same failed exercise.
 const start=(topic.steps.findIndex(s=>s.id===progress?.lastStep)+1)%topic.steps.length;
 const ordered=topic.steps.map((_,i)=>topic.steps[(start+i)%topic.steps.length]);
 return ordered.find(s=>(progress?.steps?.[s.id]?.accuracy??0)<85||(!s.evidence&&(progress?.steps?.[s.id]?.sessions??0)<2)||!stepEvidence(s,p))??ordered[0];
}
export function recordTopicSession(previous:TopicStudyProgress|undefined,stepId:string,accuracy:number,now:number):TopicStudyProgress{
 return {sessions:(previous?.sessions??0)+1,lastStep:stepId,updatedAt:now,steps:{...previous?.steps,[stepId]:{sessions:(previous?.steps?.[stepId]?.sessions??0)+1,accuracy,updatedAt:now}}};
}
