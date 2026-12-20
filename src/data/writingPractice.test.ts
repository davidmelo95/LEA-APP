import test from 'node:test';
import assert from 'node:assert/strict';
import {TRACE_GUIDES,TWO_DIGIT_GUIDES,tracePracticePages} from './strokes';
import {WRITING_EXERCISES,writingPool,writingAnswersMatch,nextWritingMode} from './writingPractice';
import {recognizeHandwrittenLetter} from '../engine/handwriting';
import {createInitialItemMastery} from '../engine/adaptive';
test('90 números de dos cifras, ambos dígitos juntos y todos los trazos disponibles',()=>{
 assert.equal(TWO_DIGIT_GUIDES.length,90);
 for(let i=10;i<=99;i++){const g=TWO_DIGIT_GUIDES[i-10],pages=tracePracticePages(g);assert.equal(g.id,'num_'+i);assert.equal(pages.length,1);assert.equal(pages[0].label,String(i));const firstDigit=TRACE_GUIDES.find(t=>t.id==='num_'+String(i)[0])!;const a=pages[0].strokes.slice(0,firstDigit.strokes.length).flat();const b=pages[0].strokes.slice(firstDigit.strokes.length).flat();const gap=Math.min(...b.map(p=>p.x))-Math.max(...a.map(p=>p.x));assert.ok(gap>=6.9&&gap<=7.1);assert.ok(Math.abs((Math.min(...a.map(p=>p.x))+Math.max(...b.map(p=>p.x)))/2-50)<.01);}
 for(const g of TRACE_GUIDES.filter(g=>g.category==='palabras'||g.category==='silabas')){const pages=tracePracticePages(g);assert.equal(pages.length,1);assert.equal(pages[0].label,g.label);assert.equal(pages[0].strokes.length,g.strokes.length);}
});
test('escritura: IDs únicos, ejemplo con dos espacios, respuesta directa con o sin acentos',()=>{
 assert.equal(new Set(WRITING_EXERCISES.map(e=>e.id)).size,WRITING_EXERCISES.length);
 const ex=WRITING_EXERCISES.find(e=>e.id==='write_blank_mi_mama_me_ama')!;assert.deepEqual(ex.missing,[1,3]);
 assert.equal(writingAnswersMatch(ex,{1:'mamá',3:'ama'}),true);
 assert.equal(writingAnswersMatch(ex,{1:'mama',3:'ama'}),true);
 assert.equal(writingAnswersMatch(ex,{1:'mamá'}),false);
 assert.equal(writingAnswersMatch(ex,{1:'mana',3:'ama'}),false);
 assert.equal(writingAnswersMatch({...ex,words:['NIÑO'],missing:[0]},{0:'nino'}),false);
 assert.ok(writingPool('sentence',1).every(e=>e.words.length===2));
 assert.ok(writingPool('sentence',5).some(e=>e.words.length>=5));
 const word=WRITING_EXERCISES.find(e=>e.mode==='word'&&e.families.length===1&&e.families[0]==='M')!;
 assert.deepEqual(writingPool('word',5,{},[word.id],['M']).map(e=>e.id),[word.id]);
});
test('etapas avanzan por éxitos autónomos en varios ejercicios distintos',()=>{
 const m=Object.fromEntries(WRITING_EXERCISES.filter(e=>e.mode==='word').slice(0,4).map(e=>[e.id,{...createInitialItemMastery(e.id,'writing','escritura','write_text_word',0),firstTryCorrect:2,recentMastery:85}]));
 assert.equal(nextWritingMode('word',{}),'word');assert.equal(nextWritingMode('word',m),'blank');assert.equal(nextWritingMode('blank',m),'blank');
});
test('clasificador local reconoce modelos y rechaza un toque aislado',()=>{
 for(const label of ['A','M','P','S','L','O','N','Ñ']){const g=TRACE_GUIDES.find(g=>g.category==='letras'&&g.label===label)!;assert.equal(recognizeHandwrittenLetter(g.strokes),label);}
 assert.equal(recognizeHandwrittenLetter([[{x:50,y:50}]]),null);
});

test('acepta minúsculas manuscritas y mayúsculas sin aprobar letras claramente distintas',()=>{
 const a=[[{x:66,y:42},{x:50,y:34},{x:32,y:46},{x:32,y:68},{x:50,y:78},{x:66,y:66}],[{x:66,y:38},{x:66,y:60},{x:68,y:78}]];
 const m=[[{x:18,y:40},{x:18,y:81},{x:18,y:56},{x:30,y:40},{x:43,y:41},{x:50,y:55},{x:50,y:81},{x:50,y:56},{x:62,y:40},{x:75,y:41},{x:82,y:55},{x:82,y:81}]];
 const o=TRACE_GUIDES.find(g=>g.id==='vocal_o')!.strokes;
 assert.equal(recognizeHandwrittenLetter(a,'A'),'A');
 assert.equal(recognizeHandwrittenLetter(a,'Á'),'A');
 assert.equal(recognizeHandwrittenLetter(m,'M'),'M');
 assert.equal(recognizeHandwrittenLetter(o,'O'),'O');
 assert.notEqual(recognizeHandwrittenLetter(o,'M'),'M');
 assert.equal(recognizeHandwrittenLetter([], 'A'),null);
 const ex=WRITING_EXERCISES.find(e=>e.id==='write_blank_mi_mama_me_ama')!;
 assert.equal(writingAnswersMatch(ex,{1:'MaMá',3:'aMa'}),true);
 assert.equal(writingAnswersMatch(ex,{1:'mama',3:'ama'},'strict_orthography'),false);
 assert.equal(writingAnswersMatch({...ex,words:['PINGÜINO'],missing:[0]},{0:'pinguino'}),false);
 assert.equal(writingAnswersMatch({...ex,words:['PINGÜINO'],missing:[0]},{0:'pingüino'}),true);
 const uDieresis=[...TRACE_GUIDES.find(g=>g.id==='vocal_U')!.strokes,[{x:38,y:8},{x:42,y:8}],[{x:58,y:8},{x:62,y:8}]];
 assert.equal(recognizeHandwrittenLetter(uDieresis,'Ü'),'Ü');
});
