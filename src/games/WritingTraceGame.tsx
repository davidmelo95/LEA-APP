import { DEFAULT_AIDS,canRequestVisual,canRequestAid } from '../engine/learningAids';
import type { LearningAids } from '../types/lea';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Eraser, Eye, Pencil, ArrowRight } from 'lucide-react';
import { TRACE_GUIDES, TraceCategory, TraceGuide, sampleTraceStroke, advancePracticeSegment, tracePracticePages, TracePoint } from '../data/strokes';
import { LevelParams } from '../data/levels';
import { WORLDS } from '../data/worlds';
import { pickMotivationalPhrase } from '../data/phrases';
import { audioEngine } from '../audio/audioEngine';
import { emitEffect } from '../engine/effectsBus';
import { useViewportFit } from '../hooks/useViewportFit';
import { CompanionMood, ConcreteDifficulty, ItemMastery, WorldId } from '../types/lea';
import { RoundOutcome } from './NumbersAndMathGames';
import { EduIllustration } from '../art/EduIllustration';
import { ILLUSTRATION_CATALOG } from '../art/illustrationCatalog';

interface Props {
  category?: TraceCategory;
  worldId?: WorldId;
  roundNumber: number;
  difficulty: ConcreteDifficulty;
  hintSignal?: number;
  learningAids?:LearningAids;
  itemMastery?: Record<string, ItemMastery>;
  levelParams?: LevelParams;
  onPromptChange: (text: string) => void;
  onCompanionMood: (mood: CompanionMood) => void;
  onRoundComplete: (outcome: RoundOutcome) => void;
  onAttemptLog: (
    correct: boolean,
    itemId: string,
    firstTry: boolean,
    confusedWith?: string,
    assisted?: boolean,
  ) => void;
}

const INK_COLORS = ['rainbow', '#0284c7', '#e11d48', '#16a34a', '#9333ea', '#ea580c'];
const RAINBOW_COLORS=['#d99bb3','#e3ad99','#dbba83','#bfc68a','#a0c49e','#8fc4b6','#8fbdcc','#9cafd7','#b0a5d5','#c4a4d2','#d99bb3'];
const rainbowAt=(distance:number)=>`hsl(${(distance*2.6+335)%360} 43% 68%)`;

interface DrawnSegment {
  color: string;
  page: number;
  points: { nx: number; ny: number }[];
}

export const WritingTraceGame: React.FC<Props> = ({
  category,
  worldId = 'hadas',
  roundNumber,
  difficulty,
  hintSignal = 0,
  learningAids=DEFAULT_AIDS,
  itemMastery,
  levelParams,
  onPromptChange,
  onCompanionMood,
  onRoundComplete,
  onAttemptLog,
}) => {
  const world = WORLDS[worldId] ?? WORLDS.hadas;
  const fit = useViewportFit();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const startTimeRef = useRef(Date.now());
  const pointerRef=useRef<number|null>(null);
  const traceCursorRef=useRef({page:0,stroke:0,point:0});
  const completionRef=useRef(false);
  const drawnSegmentsRef=useRef<DrawnSegment[]>([]);
  const roundTraceRef=useRef<Map<number,TraceGuide>>(new Map());
  const lastPoint=useRef<TracePoint|null>(null);
  const lastSparkle=useRef(0);
  const sparkleColor=useRef(0);
  const advanceTimer=useRef<number|null>(null);
  const feedbackEpoch=useRef(0);
  const demoTimer=useRef<number|null>(null);
  const assistedRef=useRef(false);
  const [inkColor,setInkColor]=useState(INK_COLORS[0]);
  const [progressPct,setProgressPct]=useState(0);
  const [,setCursorRevision]=useState(0);
  const [completed,setCompleted]=useState(false);
  const [pageIndex,setPageIndex]=useState(0);
  const [demoDot,setDemoDot]=useState<TracePoint|null>(null);
  const [feedback,setFeedback]=useState('');
  const writingEvidence=(id:string)=>itemMastery?.[id.startsWith('num_')?'trace_'+id:id]??(itemMastery?.[id]?.area==='escritura'?itemMastery[id]:undefined);

  let trace = roundTraceRef.current.get(roundNumber);
  if (!trace) {
    const activeCat = levelParams?.writingCategory ?? category;
    let pool = TRACE_GUIDES.filter(
      (t) => (!activeCat || t.category === activeCat) && t.difficulty <= Math.max(difficulty, 2),
    );
    if (levelParams?.targetItemIds && levelParams.targetItemIds.length > 0) {
      const allowed = new Set(levelParams.targetItemIds);
      const exact = TRACE_GUIDES.filter((t) => allowed.has(t.id));
      if (exact.length > 0) pool = exact;
    }
    // A category stays fixed even if the current difficulty has no entries.
    const sameCategory=TRACE_GUIDES.filter(t=>!activeCat||t.category===activeCat);
    const activePool = pool.length > 0 ? pool : sameCategory.length?sameCategory:TRACE_GUIDES;
    const usedIds = new Set(Array.from(roundTraceRef.current.values()).map((t) => t.id));
    const unused = activePool.filter((t) => !usedIds.has(t.id));
    const candidates = unused.length > 0 ? unused : activePool;
    const sorted = [...candidates].sort((a, b) => {
      const mA = writingEvidence(a.id)?.mastery ?? 45;
      const mB = writingEvidence(b.id)?.mastery ?? 45;
      return mA - mB || (writingEvidence(a.id)?.lastPracticedAt??0)-(writingEvidence(b.id)?.lastPracticedAt??0);
    });
    const weakest=sorted.filter(t=>(writingEvidence(t.id)?.mastery??45)===(writingEvidence(sorted[0].id)?.mastery??45));
    trace = weakest[Math.floor(Math.random()*weakest.length)]??sorted[0];
    roundTraceRef.current.set(roundNumber, trace);
  }

  const pages=useMemo(()=>tracePracticePages(trace!),[trace]);
  const checkpoints=useMemo(()=>pages.map(p=>p.strokes.map(s=>sampleTraceStroke(s,3))),[pages]);
  const multi=['palabras','silabas','numeros'].includes(trace.category)?trace.label.length:1;
  const total=checkpoints.flat().reduce((n,s)=>n+s.length,0);
  const currentPage=pages[Math.min(pageIndex,pages.length-1)];
  const stopDemo=()=>{if(demoTimer.current!==null)window.clearInterval(demoTimer.current);demoTimer.current=null;setDemoDot(null)};
  const redrawCanvas=useCallback(()=>{
    const canvas=canvasRef.current,ctx=canvas?.getContext('2d');if(!canvas||!ctx)return;
    // Render in the original logical coordinate space, but allocate physical
    // pixels from the actual display size. Never stretch a 360 × 300 bitmap.
    const bounds=canvas.getBoundingClientRect();
    if(bounds.width<=0||bounds.height<=0)return;
    const dpr=Math.max(1,window.devicePixelRatio||1);
    const pixelWidth=Math.max(1,Math.round(bounds.width*dpr));
    const pixelHeight=Math.max(1,Math.round(bounds.height*dpr));
    if(canvas.width!==pixelWidth)canvas.width=pixelWidth;
    if(canvas.height!==pixelHeight)canvas.height=pixelHeight;
    const W=360,H=300,cursor=traceCursorRef.current,page=pages[cursor.page]??pages[pages.length-1];
    ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
    ctx.clearRect(0,0,W,H);
    const path=(points:TracePoint[])=>{ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p.x*W/100,p.y*H/100):ctx.moveTo(p.x*W/100,p.y*H/100));};
    ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
    if(!['trazos','figuras'].includes(trace!.category)){
      ctx.strokeStyle='#e1e6ec';ctx.lineWidth=1.8;ctx.setLineDash([5,7]);
      for(const y of [.18,.5,.84]){ctx.beginPath();ctx.moveTo(15,H*y);ctx.lineTo(W-15,H*y);ctx.stroke()}
      ctx.setLineDash([]);
    }
    page.strokes.forEach((s,i)=>{
      path(s);ctx.lineWidth=(i===cursor.stroke?25:17)*Math.min(1,3/multi);
      ctx.strokeStyle=i===cursor.stroke?'#d4e8f3':i<cursor.stroke?'#c6e3d1':'#e5e1e7';ctx.stroke();
      if(i===cursor.stroke){path(s);ctx.lineWidth=2;ctx.setLineDash([2,8]);ctx.strokeStyle='#6d9fb8';ctx.stroke();ctx.setLineDash([])}
    });
    let rainbowDistance=0;
    for(const seg of drawnSegmentsRef.current){
      if(seg.page!==cursor.page||!seg.points.length)continue;
      ctx.lineWidth=11*Math.min(1,3/multi);
      if(seg.color==='rainbow'){
        const first=seg.points[0];
        ctx.fillStyle=rainbowAt(rainbowDistance);ctx.beginPath();ctx.arc(first.nx*W,first.ny*H,ctx.lineWidth/2,0,Math.PI*2);ctx.fill();
        for(let i=1;i<seg.points.length;i++){
          const a=seg.points[i-1],b=seg.points[i],ax=a.nx*W,ay=a.ny*H,bx=b.nx*W,by=b.ny*H;
          const length=Math.hypot(bx-ax,by-ay);if(length<.01)continue;
          const steps=Math.max(1,Math.ceil(length/4));
          for(let j=0;j<steps;j++){
            const x=ax+(bx-ax)*j/steps,y=ay+(by-ay)*j/steps,xx=ax+(bx-ax)*(j+1)/steps,yy=ay+(by-ay)*(j+1)/steps;
            const gradient=ctx.createLinearGradient(x,y,xx,yy);
            gradient.addColorStop(0,rainbowAt(rainbowDistance+length*j/steps));
            gradient.addColorStop(1,rainbowAt(rainbowDistance+length*(j+1)/steps));
            ctx.strokeStyle=gradient;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(xx,yy);ctx.stroke();
          }
          rainbowDistance+=length;
        }
      }else{
        ctx.strokeStyle=seg.color;ctx.beginPath();
        seg.points.forEach((p,i)=>i?ctx.lineTo(p.nx*W,p.ny*H):ctx.moveTo(p.nx*W,p.ny*H));
        if(seg.points.length===1){const p=seg.points[0];ctx.lineTo(p.nx*W+.4,p.ny*H+.4)}
        ctx.stroke();
      }
    }
    const pts=checkpoints[cursor.page]?.[cursor.stroke];
    if(pts&&cursor.point<pts.length){
      // Only the next location is marked. It moves with the child's progress.
      const p=pts[cursor.point],next=pts[Math.min(pts.length-1,cursor.point+4)],x=p.x*W/100,y=p.y*H/100,dotScale=Math.min(1,3/multi);
      if(cursor.point===0&&pts.length>4){
        const dx=(next.x-p.x)*W/100,dy=(next.y-p.y)*H/100,angle=Math.atan2(dy,dx);
        ctx.save();ctx.translate(x+Math.cos(angle)*27,y+Math.sin(angle)*27);ctx.rotate(angle);
        ctx.fillStyle='#477e9b';ctx.beginPath();ctx.moveTo(7,0);ctx.lineTo(-4,-5);ctx.lineTo(-4,5);ctx.closePath();ctx.fill();ctx.restore();
      }
      ctx.beginPath();ctx.arc(x,y,11*dotScale,0,Math.PI*2);ctx.fillStyle='#fffdf4';ctx.fill();
      ctx.beginPath();ctx.arc(x,y,8*dotScale,0,Math.PI*2);ctx.fillStyle='#77b79a';ctx.fill();
      ctx.beginPath();ctx.arc(x-2*dotScale,y-2*dotScale,2.7*dotScale,0,Math.PI*2);ctx.fillStyle='#eaf8e8';ctx.fill();
    }
    ctx.restore();
  },[pages,checkpoints,trace,multi]);

  useEffect(()=>{
    feedbackEpoch.current++;
    startTimeRef.current=Date.now();pointerRef.current=null;lastPoint.current=null;traceCursorRef.current={page:0,stroke:0,point:0};
    completionRef.current=false;assistedRef.current=false;drawnSegmentsRef.current=[];
    setPageIndex(0);setProgressPct(0);setCompleted(false);setFeedback('');stopDemo();
    onCompanionMood('idle');
    onPromptChange(multi>1?`Traza ${trace!.label} completo. Sigue el punto verde.`:'Sigue el camino desde el punto verde.');
    const items=trace!.category==='numeros'&&trace!.label.length===2?[{text:trace!.spokenText,clipFile:trace!.clipFile,contentType:'number' as const}]:[{text:trace!.spokenText}];
    audioEngine.setLastPrompt(items);void audioEngine.playSequence(items);redrawCanvas();
    return ()=>{feedbackEpoch.current++;if(advanceTimer.current!==null)window.clearTimeout(advanceTimer.current);advanceTimer.current=null;if(demoTimer.current!==null)window.clearInterval(demoTimer.current);demoTimer.current=null};
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[trace.id,roundNumber]);
  useEffect(()=>{
    const canvas=canvasRef.current;if(!canvas)return;
    redrawCanvas();
    const observer=new ResizeObserver(()=>redrawCanvas());
    observer.observe(canvas);
    window.addEventListener('resize',redrawCanvas);
    // Browser zoom or moving between screens can change DPR without layout changes.
    let resolution:MediaQueryList|null=null;
    const onResolutionChange=()=>{redrawCanvas();watchResolution()};
    const watchResolution=()=>{
      resolution?.removeEventListener('change',onResolutionChange);
      resolution=window.matchMedia('(resolution: '+window.devicePixelRatio+'dppx)');
      resolution.addEventListener('change',onResolutionChange);
    };
    watchResolution();
    return ()=>{observer.disconnect();window.removeEventListener('resize',redrawCanvas);resolution?.removeEventListener('change',onResolutionChange)};
  },[redrawCanvas]);

  const playStrokeDemo=()=>{
    if(completionRef.current||pointerRef.current!==null||!canRequestVisual(learningAids))return;
    stopDemo();assistedRef.current=true;
    const cursor=traceCursorRef.current,pts=checkpoints[cursor.page]?.[cursor.stroke];if(!pts?.length)return;
    let idx=Math.min(cursor.point,pts.length-1);setDemoDot(pts[idx]);
    demoTimer.current=window.setInterval(()=>{idx++;if(idx>=pts.length){stopDemo();return}setDemoDot(pts[idx])},65);
  };
  useEffect(()=>{if(hintSignal>0&&canRequestAid(learningAids)){assistedRef.current=true;playStrokeDemo();if(learningAids.audio!=='independent')void audioEngine.playSequence([{text:'Toca el punto verde y sigue el camino.'}])}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[hintSignal]);

  const updateProgress=()=>{
    const c=traceCursorRef.current;
    const hit=checkpoints.slice(0,c.page).flat().reduce((n,s)=>n+s.length,0)+(checkpoints[c.page]?.slice(0,c.stroke).reduce((n,s)=>n+s.length,0)??0)+c.point;
    setProgressPct(Math.min(99,Math.floor(hit/Math.max(1,total)*100)));
  };
  const finishTrace=(manual:boolean,x=0,y=0)=>{
    if(completionRef.current)return;
    completionRef.current=true;setCompleted(true);stopDemo();
    if(!manual){setProgressPct(100);setFeedback('¡Muy bien!');onCompanionMood('celebrate');audioEngine.playSfx('traceDone');emitEffect({x,y,style:'celebrate',worldParticle:world.particleType,label:'★'});}
    else{onCompanionMood('encourage');audioEngine.playSfx('sparkle')}
    const helped=manual||assistedRef.current||learningAids.visual==='guided';
    onAttemptLog(!manual,trace!.id,!helped,undefined,helped);
    const praise=pickMotivationalPhrase('acierto',true);
    // Keep the instruction and praise intact; the central audio watchdog
    // releases missing or stalled clips. Ignore completion after leaving this round.
    const epoch=feedbackEpoch.current,responseMs=Date.now()-startTimeRef.current;
    const advance=()=>{if(epoch!==feedbackEpoch.current)return;advanceTimer.current=window.setTimeout(()=>{advanceTimer.current=null;if(epoch===feedbackEpoch.current)onRoundComplete({itemId:trace!.id,firstTry:!helped,assisted:helped,responseMs})},250)};
    void audioEngine.playFeedbackSequence(manual?[{text:'¡Buen intento! Vamos al siguiente trazo para seguir practicando.'}]:[{clipFile:praise.clipFile,text:praise.text}]).then(advance,advance);
  };
  const position=(e:{clientX:number;clientY:number},element:HTMLCanvasElement):TracePoint=>{
    const b=element.getBoundingClientRect();return {x:(e.clientX-b.left)*100/b.width,y:(e.clientY-b.top)*100/b.height};
  };
  const accept=(p:TracePoint)=>{
    const c=traceCursorRef.current,pts=checkpoints[c.page]?.[c.stroke];if(!pts||c.point>=pts.length)return;
    const prev=lastPoint.current??p;
    c.point=advancePracticeSegment(pts,c.point,prev,p,multi>1?Math.max(4.5,Math.min(9,22/multi)):difficulty<=2?12:10);
    lastPoint.current=p;updateProgress();
  };
  const handlePointerDown=(e:React.PointerEvent<HTMLCanvasElement>)=>{
    if(completionRef.current||pointerRef.current!==null||(e.pointerType==='mouse'&&e.button!==0))return;
    const p=position(e,e.currentTarget),c=traceCursorRef.current,pts=checkpoints[c.page]?.[c.stroke];if(!pts?.length)return;
    const goal=pts[Math.min(c.point,pts.length-1)];
    // Allow picking up the pen anywhere on the last few visited checkpoints.
    // Progress never rewinds, and a new stroke still starts at its own green point.
    const nearby=pts.slice(Math.max(0,c.point-6),Math.min(pts.length,c.point+1));
    const resumeDistance=Math.min(Math.hypot(p.x-goal.x,p.y-goal.y),...nearby.map(q=>Math.hypot(p.x-q.x,p.y-q.y)));
    // Resume from the next green point or slightly behind it, not from the beginning.
    if(resumeDistance>(multi>1?Math.max(9,22/multi):16)){setFeedback('Toca el punto verde');return;}
    e.preventDefault();stopDemo();setFeedback('');pointerRef.current=e.pointerId;
    try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}
    lastSparkle.current=0;lastPoint.current=p;drawnSegmentsRef.current.push({color:inkColor,page:c.page,points:[{nx:p.x/100,ny:p.y/100}]});
    accept(p);redrawCanvas();
  };
  const handlePointerMove=(e:React.PointerEvent<HTMLCanvasElement>)=>{
    if(pointerRef.current!==e.pointerId||completionRef.current)return;
    const seg=drawnSegmentsRef.current[drawnSegmentsRef.current.length-1],native=e.nativeEvent,samples=native.getCoalescedEvents?.()??[];
    for(const sample of samples.length?samples:[native]){const p=position(sample,e.currentTarget);accept(p);seg?.points.push({nx:p.x/100,ny:p.y/100});}
    redrawCanvas();
    if(performance.now()-lastSparkle.current>65){lastSparkle.current=performance.now();const color=RAINBOW_COLORS[sparkleColor.current++%RAINBOW_COLORS.length];emitEffect({x:e.clientX,y:e.clientY,style:'trail',color,count:4,label:'✦'});}
  };
  const endGesture=(e:React.PointerEvent<HTMLCanvasElement>,cancel=false)=>{
    if(pointerRef.current!==e.pointerId)return;
    if(!cancel)accept(position(e,e.currentTarget));pointerRef.current=null;lastPoint.current=null;
    const c=traceCursorRef.current,strokes=checkpoints[c.page];
    if(c.point>=strokes[c.stroke].length){
      c.stroke++;c.point=0;audioEngine.playSfx('pop');
      if(c.stroke>=strokes.length){
        if(c.page+1>=pages.length){redrawCanvas();finishTrace(false,e.clientX,e.clientY);return;}
        c.page++;c.stroke=0;setPageIndex(c.page);setFeedback('¡Sigue trazando!');
      }
    }
    // Lifting a stylus, leaving the path, or a cancelled touch keeps earned progress.
    updateProgress();setCursorRevision(v=>v+1);redrawCanvas();
  };
  const handleClear=()=>{
    if(completionRef.current)return;stopDemo();pointerRef.current=null;lastPoint.current=null;
    const c=traceCursorRef.current;c.stroke=0;c.point=0;
    drawnSegmentsRef.current=drawnSegmentsRef.current.filter(s=>s.page!==c.page);
    assistedRef.current=true;setFeedback('');updateProgress();audioEngine.playSfx('pop');redrawCanvas();
  };
  const handleManualPracticeNext=()=>finishTrace(true);

  return (
    <div
      className={`lea-open-stage lea-trace-layout min-h-0 min-w-0 flex-1 ${fit.useTwoColumn?'lea-trace-wide':'lea-trace-portrait'}`}
      data-game-stage="escritura"
      data-trace-id={trace.id}
      data-trace-multi={multi>1?"true":"false"}
      data-trace-progress={progressPct}
      data-trace-strokes={JSON.stringify(currentPage.strokes)}
      data-trace-page={pageIndex}
      data-trace-cursor={JSON.stringify(traceCursorRef.current)}
      data-trace-checkpoints={JSON.stringify(checkpoints[pageIndex])}
      data-trace-pages={pages.length}
    >
      {/* Crisp Paper Slate floating directly inside the Living World */}
      <div className="lea-trace-slot" data-trace-canvas-slot="true">
        <div className="lea-trace-paper">
          <canvas
            ref={canvasRef}
            width={360}
            height={300}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={e=>endGesture(e)}
            onPointerCancel={e=>endGesture(e,true)}
            onLostPointerCapture={e=>endGesture(e,true)}
            className="h-full w-full touch-none rounded-3xl bg-[#fffdf7] shadow-[0_8px_24px_rgba(80,60,90,0.14)]"
            aria-label={`Área de dibujo para trazar ${trace.label}`}
          />
          {demoDot && (
            <span
              className="pointer-events-none absolute h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#78afcb] ring-4 ring-white shadow-md transition-all duration-75"
              style={{ left: `${demoDot.x}%`, top: `${demoDot.y}%` }}
              aria-hidden="true"
            />
          )}
        </div>
      </div>

      {/* Floating Controls Dock */}
      <div
        className="lea-dock-tray lea-trace-dock" data-trace-dock="true"
      >
        <div className="lea-trace-model-wrap">
          {(() => {
            const target = trace.label.trim().toLocaleLowerCase('es');
            const artKey = Object.entries(ILLUSTRATION_CATALOG).find(([, v]) => v.word.toLocaleLowerCase('es') === target)?.[0];
            return artKey ? <span className="lea-trace-art-badge" aria-hidden="true"><EduIllustration artKey={artKey} size={28} /></span> : null;
          })()}
          <div className="lea-trace-model" aria-label={trace.label}>{pages.map((p,i)=><span key={i} data-state={i<pageIndex?"done":i===pageIndex?"active":"next"}>{p.label}</span>)}</div>
        </div>
        <div className="lea-trace-instruction"><span className="lea-trace-start-dot"/><strong>{feedback||"Sigue el camino"}</strong></div>
        <div className="lea-trace-ink-row">
          <div className="lea-trace-ink-colors">
            {INK_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  audioEngine.playSfx('pop');
                  setInkColor(c);
                }}
                aria-label={c==='rainbow'?'Color arcoíris':`Color de trazo ${c}`}
                aria-pressed={inkColor===c}
                style={c==='rainbow'?{background:'conic-gradient('+RAINBOW_COLORS.join(',')+')'}:{backgroundColor:c}}
                className={`lea-trace-ink rounded-full border-3 border-white shadow transition-transform ${
                  inkColor === c ? 'scale-115 ring-3 ring-amber-400' : ''
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-500 transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-xs font-black text-slate-700">{pages.length>1?`${pageIndex+1}/${pages.length}`:`${progressPct}%`}</span>
        </div>

        <div className="lea-trace-actions">
          <button
            type="button"
            disabled={!canRequestVisual(learningAids)}
            onClick={playStrokeDemo}
            className="lea-btn-tactile flex min-h-12 items-center gap-1.5 rounded-2xl bg-sky-100 px-3 text-xs sm:text-sm font-black text-sky-900"
          >
            <Eye className="h-4 w-4" />
            Mira cómo
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="lea-btn-tactile flex min-h-12 items-center gap-1.5 rounded-2xl bg-slate-100 px-3 text-xs sm:text-sm font-black text-slate-700"
          >
            <Eraser className="h-4 w-4" />
            Borrar
          </button>
          <button
            type="button"
            data-answer-option="trace_done"
            onClick={handleManualPracticeNext}
            className="lea-btn-tactile flex min-h-12 items-center gap-1.5 rounded-2xl bg-[#e6d8ee] px-3.5 text-xs sm:text-sm font-black text-[#63516f]"
          >
            <Pencil className="h-5 w-5 shrink-0" /><span>Otro trazo</span><ArrowRight className="h-4 w-4 shrink-0"/>
          </button>
        </div>
      </div>
    </div>
  );
};
