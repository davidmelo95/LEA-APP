import {TRACE_GUIDES,sampleTraceStroke,type TracePoint} from '../data/strokes';
type Ink=TracePoint[][];
const variants=TRACE_GUIDES.filter(g=>g.category==='letras'&&g.label.length===1).flatMap(g=>{
 const plain={letter:g.label,strokes:g.strokes};
 if('AEIOU'.includes(g.label))return [plain,{letter:g.label.normalize('NFC')+'\u0301',strokes:[...g.strokes,[{x:50,y:12},{x:62,y:3}]]}];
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
const templates=variants.map(v=>({letter:v.letter.normalize('NFC'),points:shape(v.strokes)!}));
function distance(a:TracePoint[],b:TracePoint[]){return a.reduce((n,p)=>n+Math.min(...b.map(q=>Math.hypot(p.x-q.x,p.y-q.y))),0)/a.length;}
/** Conservative local recognizer for separated uppercase manuscript letters.
 *  It reports uncertainty instead of declaring a child's handwriting incorrect. */
export function recognizeHandwrittenLetter(ink:Ink):string|null{
 const p=shape(ink);if(!p||ink.flat().length<2)return null;
 const scores=new Map<string,number>();
 for(const t of templates){const d=(distance(p,t.points)+distance(t.points,p))/2;scores.set(t.letter,Math.min(scores.get(t.letter)??Infinity,d));}
 const rank=[...scores].sort((a,b)=>a[1]-b[1]);const best=rank[0],next=rank[1];
 return best&&best[1]<=12&&(!next||next[1]-best[1]>=1.3||best[1]<1.2)?best[0]:null;
}
