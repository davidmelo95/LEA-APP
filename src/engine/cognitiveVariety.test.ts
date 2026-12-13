import test from 'node:test';
import assert from 'node:assert/strict';
import { generateMemoryDeck,generateLogicRound,UNIQUE_IMAGE_GALLERY,EXPANDED_CLASSIFY_GROUPS } from './exerciseGenerator';
import { getSyllableExamples } from './syllablePractice';
import { TRACE_GUIDES } from '../data/strokes';
import { INTERACTIVE_STORIES } from '../data/stories';
import { RENDERED_ILLUSTRATION_KEYS } from '../art/EduIllustration';
import { ALL_SYLLABLES } from '../data/curriculum';
import type { ConcreteDifficulty,WorldObjectKind } from '../types/lea';
const objects:WorldObjectKind[]=['perla','concha','estrellaMar','coral','pez','cristal'];
const seeded=(initial:number)=>{let n=initial>>>0;return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};};
test('Memorama: operaciones variables, resultados únicos y dentro del rango de dificultad',()=>{
 for(const d of [1,2,3,4,5] as ConcreteDifficulty[]){
  const max=[5,8,10,15,20][d-1];
  for(const kind of ['suma_resultado','resta_resultado'] as const){
   const signatures=new Set<string>();
   for(let seed=1;seed<=30;seed++){
    const deck=generateMemoryDeck(kind,12,objects,seeded(seed),d);
    const equations=deck.filter(c=>c.visualKey.startsWith('expr:'));
    assert.equal(equations.length,Math.min(12,max-1));
    const answers=new Set<number>();
    for(const c of equations){
      const [a,b]=c.label.split(/\s+[+−]\s+/).map(Number);
      const answer=kind==='suma_resultado'?a+b:a-b;
      assert.ok(a>=1&&b>=1&&answer>=1);
      assert.ok((kind==='suma_resultado'?answer:a)<=max);
      assert.equal(deck.find(x=>x.pairId===c.pairId&&x.visualKey.startsWith('ans:'))?.label,String(answer));
      assert.ok(!answers.has(answer));answers.add(answer);
    }
    signatures.add(equations.map(e=>e.label).sort().join('|'));
   }
   assert.ok(signatures.size>3,kind+' '+d);
  }
 }
});
test('Memorama de sílabas usa palabras con sílaba inicial real y arte único',()=>{
 for(let seed=1;seed<=15;seed++){
  const deck=generateMemoryDeck('silaba_imagen',12,objects,seeded(seed),5);
  assert.equal(deck.length,24);
  const arts=new Set<string>();
  for(const text of deck.filter(c=>c.kind==='text')){
   const art=deck.find(c=>c.pairId===text.pairId&&c.kind==='letterArt');
   assert.ok(art?.artKey);
   assert.ok(getSyllableExamples(text.label).some(w=>w.position===0&&w.artKey===art.artKey&&w.word===art.spokenText));
   assert.ok(!arts.has(art.artKey));arts.add(art.artKey);
  }
 }
});
test('Lógica: nuevos patrones y cantidades, laberinto de respuesta variable, galerías válidas',()=>{
 const patterns=new Set<string>(), sequences=new Set<string>(), winners=new Set<string>();
 for(let seed=1;seed<=24;seed++){
  const p=generateLogicRound(5,objects,'pattern',seeded(seed),seed);
  const seq=p.sequence!;
  const period=[2,3,4].find(k=>seq.every((v,i)=>i<k||v===seq[i-k])&&p.correctObject===seq[seq.length%k]);
  assert.ok(period,p.itemId);
  assert.ok(p.patternOptions?.includes(p.correctObject!));
  patterns.add(seq.map(v=>seq.indexOf(v)).join(''));
  const order=generateLogicRound(4,objects,'sequence',seeded(seed),seed).orderItems!;
  assert.equal(new Set(order.map(o=>o.value)).size,order.length);
  sequences.add(order.map(o=>o.value).sort((a,b)=>a-b).join(','));
  const maze=generateLogicRound(4,objects,'maze',seeded(seed*10000),seed);
  assert.equal(maze.mazePaths?.filter(p=>p.reachesGoal).length,1);
  winners.add(maze.mazePaths!.find(p=>p.reachesGoal)!.id);
 }
 assert.ok(patterns.size>=5);
 assert.ok(sequences.size>3);
 assert.ok(winners.size>1);
 assert.ok(UNIQUE_IMAGE_GALLERY.length>300);
 assert.equal(new Set(UNIQUE_IMAGE_GALLERY.map(g=>g.artKey)).size,UNIQUE_IMAGE_GALLERY.length);
 assert.ok(UNIQUE_IMAGE_GALLERY.every(g=>RENDERED_ILLUSTRATION_KEYS.has(g.artKey)));
 assert.ok(EXPANDED_CLASSIFY_GROUPS.length>=8);
});
test('Escritura: 100 sílabas, palabras cortas con trazos reales y coordenadas válidas',()=>{
 const ids=new Set(TRACE_GUIDES.map(t=>t.id));
 assert.equal(ids.size,TRACE_GUIDES.length);
 for(const s of ALL_SYLLABLES)assert.ok(ids.has('sil_'+s.syllable.toUpperCase()),s.syllable);
 assert.ok(TRACE_GUIDES.filter(t=>t.category==='palabras').length>=50);
 for(const guide of TRACE_GUIDES){
  assert.ok(guide.strokes.length>0);
  assert.ok(guide.strokes.every(s=>s.length>=2&&s.every(p=>p.x>=0&&p.x<=100&&p.y>=0&&p.y<=100)),guide.id);
 }
});
test('Cuentos: conserva ocho originales y añade ocho historias con dos preguntas cada una',()=>{
 assert.equal(INTERACTIVE_STORIES.length,16);
 assert.equal(new Set(INTERACTIVE_STORIES.map(s=>s.id)).size,16);
 const added=INTERACTIVE_STORIES.slice(8);
 assert.equal(added.flatMap(s=>s.pages).filter(p=>p.question).length,16);
 for(const story of added)for(const page of story.pages){
  assert.equal(page.words.join(' '),page.fullText);
  assert.ok(page.artKeys.every(k=>RENDERED_ILLUSTRATION_KEYS.has(k)));
  if(page.question){
   assert.equal(page.question.options.filter(o=>o.correct).length,1);
   assert.ok(page.question.options.every(o=>RENDERED_ILLUSTRATION_KEYS.has(o.artKey)));
  }
 }
});
