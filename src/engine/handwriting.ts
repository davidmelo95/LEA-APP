import {TRACE_GUIDES,sampleTraceStroke,type TracePoint} from '../data/strokes';
import {stripAcuteAccentOnly} from './linguisticsEsMx';
type Ink=TracePoint[][];
const variants=TRACE_GUIDES.filter(g=>g.category==='letras'&&g.label.length===1).flatMap(g=>{
 const plain={letter:g.label,strokes:g.strokes};
 if('AEIOU'.includes(g.label)){
  const withAcute={letter:g.label.normalize('NFC')+'\u0301',strokes:[...g.strokes,[{x:50,y:12},{x:62,y:3}]]};
  if(g.label==='U'){
   const withDieresis={letter:'Ü',strokes:[...g.strokes,[{x:38,y:8},{x:42,y:8}],[{x:58,y:8},{x:62,y:8}]]};
   return [plain,withAcute,withDieresis];
  }
  return [plain,withAcute];
 }
 return [plain];
});
variants.push({letter:'I',strokes:[[{x:50,y:18},{x:50,y:82}]]});
function shape(strokes:Ink){
 const points=strokes.flatMap(s=>sampleTraceStroke(s,3));
 if(points.length<2)return null;
 const xs=points.map(p=>p.x),ys=points.map(p=>p.y),minX=Math.min(...xs),minY=Math.min(...ys),w=Math.max(...xs)-minX,h=Math.max(...ys)-minY,scale=Math.max(w,h);
 if(scale<12)return null;
 return points.map(p=>({x:(p.x-minX-w/2)*100/scale,y:(p.y-minY-h/2)*100/scale}));
}
// Manuscript lowercase forms, including common single-storey a/g and alternate i/l.
const lowercase:Record<string,string[]> = {
 a:['66,49 57,39 40,39 28,50 27,70 38,81 53,79 66,65 66,42 66,81'],
 b:['30,15 30,81','30,58 42,41 58,41 70,53 70,69 58,81 42,81 30,70'],
 c:['68,45 55,38 40,40 28,52 28,69 40,80 55,81 68,74'],
 d:['70,15 70,81','70,52 58,40 43,40 29,52 29,69 42,81 57,81 70,68'],
 e:['29,60 70,60 66,48 56,40 43,40 29,51 29,69 41,81 57,81 70,74'],
 f:['66,19 54,15 43,23 40,81','27,43 62,43'],
 g:['67,49 55,39 40,40 28,52 29,69 42,80 56,78 67,63 67,40 67,88 55,96 40,95 31,88'],
 h:['30,15 30,81','30,57 43,40 58,41 69,54 69,81'],
 i:['50,42 50,81','49,23 51,23'],
 j:['58,42 58,85 51,95 38,95 30,89','57,23 59,23'],
 k:['30,15 30,81','68,40 30,62 70,81'],
 l:['50,15 50,71 56,81 64,81'],
 m:['18,40 18,81 18,56 30,40 43,41 50,55 50,81 50,56 62,40 75,41 82,55 82,81'],
 n:['30,40 30,81 30,56 43,40 58,41 69,54 69,81'],
 o:['50,39 36,42 28,54 29,68 40,80 55,81 69,70 71,55 62,43 50,39'],
 p:['30,40 30,95','30,56 42,40 57,40 70,52 70,67 58,79 43,79 30,68'],
 q:['70,40 70,95','70,54 58,40 43,40 30,52 30,68 43,80 57,80 70,67'],
 r:['32,40 32,81 32,55 43,42 55,40 66,45'],
 s:['68,45 56,39 42,40 31,49 34,57 62,64 69,72 59,81 43,81 29,75'],
 t:['47,25 47,69 52,79 64,81','30,43 67,43'],
 u:['30,40 30,66 39,80 53,81 68,66 68,40 68,81'],
 v:['28,40 50,81 72,40'],
 w:['16,40 32,81 50,48 68,81 84,40'],
 x:['29,40 71,81','71,40 29,81'],
 y:['28,40 48,77','72,40 42,96'],
 z:['29,40 71,40 29,81 71,81'],
};
const parse=(lines:string[])=>lines.map(line=>line.split(' ').map(pair=>{const [x,y]=pair.split(',').map(Number);return {x,y};}));
for(const [letter,lines] of Object.entries(lowercase)){
 const strokes=parse(lines),upper=letter.toUpperCase();
 variants.push({letter:upper,strokes});
 if('aeiou'.includes(letter))variants.push({letter:(upper+'\u0301').normalize('NFC'),strokes:[...strokes,[{x:48,y:29},{x:62,y:17}]]});
 if(letter==='u')variants.push({letter:'Ü',strokes:[...strokes,[{x:38,y:24},{x:42,y:24}],[{x:58,y:24},{x:62,y:24}]]});
 if(letter==='n')variants.push({letter:'Ñ',strokes:[...strokes,[{x:34,y:28},{x:43,y:22},{x:55,y:28},{x:65,y:22}]]});
}
variants.push({letter:'L',strokes:parse(['50,15 50,81'])});
variants.push({letter:'A',strokes:parse(['68,39 68,81','68,52 55,40 40,40 28,52 28,68 40,80 55,80 68,66'])});
for(const guide of TRACE_GUIDES.filter(g=>g.category==='vocales'&&/^[aeiou]$/.test(g.label)))variants.push({letter:guide.label.toUpperCase(),strokes:guide.strokes});
const templates=variants.map(v=>({letter:v.letter.normalize('NFC'),points:shape(v.strokes)!}));
function distance(a:TracePoint[],b:TracePoint[]){return a.reduce((n,p)=>n+Math.min(...b.map(q=>Math.hypot(p.x-q.x,p.y-q.y))),0)/a.length;}
/** Conservative local recognizer for separated uppercase and lowercase manuscript letters.
 *  It reports uncertainty instead of declaring a child's handwriting incorrect. */
export function recognizeHandwrittenLetter(ink:Ink,expected?:string):string|null{
 const p=shape(ink);if(!p||ink.flat().length<2)return null;
 const fold=(letter:string)=>stripAcuteAccentOnly(letter);
 const scores=new Map<string,number>();
 for(const t of templates){const d=(distance(p,t.points)+distance(t.points,p))/2;const letter=fold(t.letter);scores.set(letter,Math.min(scores.get(letter)??Infinity,d));}
 const rank=[...scores].sort((a,b)=>a[1]-b[1]);const best=rank[0],next=rank[1];
 // Accept an expected letter only when its shape is genuinely close and
 // no substantially better competing shape exists. Never accept an empty cell.
 const target=expected?fold(expected.toLocaleUpperCase('es')):undefined;
 const targetScore=target?scores.get(target):undefined;
 if(target&&targetScore!==undefined&&best&&targetScore<=14&&targetScore-best[1]<=1.8)return target;
 return best&&best[1]<=13.5&&(!next||next[1]-best[1]>=0.8||best[1]<1.2)?best[0]:null;
}
