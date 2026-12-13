import { DEFAULT_AIDS,canRequestVisual,canRequestAid,visualHint,extraAudio } from '../engine/learningAids';
import type { LearningAids } from '../types/lea';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Eraser, Eye, SkipForward } from 'lucide-react';
import { TRACE_GUIDES, TraceCategory, TraceGuide, sampleTraceStroke, advanceTraceCheckpoint } from '../data/strokes';
import { LevelParams } from '../data/levels';
import { WORLDS } from '../data/worlds';
import { pickMotivationalPhrase } from '../data/phrases';
import { audioEngine } from '../audio/audioEngine';
import { emitEffect } from '../engine/effectsBus';
import { useViewportFit } from '../hooks/useViewportFit';
import { CompanionMood, ConcreteDifficulty, ItemMastery, WorldId } from '../types/lea';
import { RoundOutcome } from './NumbersAndMathGames';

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

const INK_COLORS = ['#0284c7', '#e11d48', '#16a34a', '#9333ea', '#ea580c'];

interface DrawnSegment {
  color: string;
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
  const isDrawingRef = useRef(false);
  const traceCursorRef = useRef({ stroke: 0, point: 0 });
  const completionRef = useRef(false);
  const failedGesturesRef=useRef(0);
  const gestureStartRef=useRef('');
  const drawnSegmentsRef = useRef<DrawnSegment[]>([]);
  const roundTraceRef = useRef<Map<number, TraceGuide>>(new Map());
  const lastSparkleAtRef = useRef(0);

  const [inkColor, setInkColor] = useState(INK_COLORS[0]);
  const [progressPct, setProgressPct] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [assisted, setAssisted] = useState(false);
  const [guideGlow, setGuideGlow] = useState(false);
  const writingEvidence=(id:string)=>itemMastery?.[id.startsWith('num_')?'trace_'+id:id]??(itemMastery?.[id]?.area==='escritura'?itemMastery[id]:undefined);
  const [demoDot, setDemoDot] = useState<{ x: number; y: number } | null>(null);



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

  const checkpoints = trace.strokes.map(s => sampleTraceStroke(s));
  const totalCheckpoints = checkpoints.reduce((n,s)=>n+s.length,0);

  // Progressive guide styling by difficulty (wide glowing -> medium dashed -> thin dotted -> faint copy)
  const guideWidth=guideGlow||learningAids.visual==='guided'?20:learningAids.visual==='minimal'?5:difficulty<=2?15:9;
  const guideOpacity=guideGlow||learningAids.visual==='guided'?0.95:learningAids.visual==='minimal'?0.25:0.55;

  const redrawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Friendly notebook lines
    ctx.save();
    ctx.strokeStyle = '#dbeafe';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    [0.24, 0.5, 0.78].forEach((ratio) => {
      ctx.beginPath();
      ctx.moveTo(14, canvas.height * ratio);
      ctx.lineTo(canvas.width - 14, canvas.height * ratio);
      ctx.stroke();
    });
    ctx.restore();

    // Guide paths with progressive scaffolding
    trace!.strokes.forEach((stroke, sIdx) => {
      ctx.save();
      ctx.globalAlpha = guideOpacity;
      ctx.strokeStyle = guideGlow ? '#f59e0b' : '#93c5fd';
      ctx.lineWidth = guideWidth;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.setLineDash(difficulty >= 3 ? [6, 12] : [12, 12]);
      ctx.beginPath();
      stroke.forEach((pt, i) => {
        const px = (pt.x / 100) * canvas.width;
        const py = (pt.y / 100) * canvas.height;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.restore();

      // Orientation arrow
      if (stroke.length >= 2 && (guideGlow||learningAids.visual==='guided')) {
        const x0 = stroke[0].x / 100;
        const y0 = stroke[0].y / 100;
        const x1 = stroke[1].x / 100;
        const y1 = stroke[1].y / 100;
        const mx = ((x0 + x1) / 2) * canvas.width;
        const my = ((y0 + y1) / 2) * canvas.height;
        const angle = Math.atan2((y1 - y0) * canvas.height, (x1 - x0) * canvas.width);
        ctx.save();
        ctx.translate(mx, my);
        ctx.rotate(angle);
        ctx.fillStyle = '#0284c7';
        ctx.beginPath();
        ctx.moveTo(8, 0);
        ctx.lineTo(-5, -6);
        ctx.lineTo(-5, 6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Only show the active stroke's marker; overlapping starts cannot conceal number 1.
      if (sIdx !== traceCursorRef.current.stroke||learningAids.visual==='minimal') return;
      const sx = stroke[0].x / 100;
      const sy = stroke[0].y / 100;
      ctx.save();
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(sx * canvas.width, sy * canvas.height, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#432c14';
      ctx.font = 'bold 18px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(sIdx + 1), sx * canvas.width, sy * canvas.height + 1);
      ctx.restore();
    });

    // Re-render saved user ink strokes so resizing/redraws NEVER erase the child's work (§23)
    for (const seg of drawnSegmentsRef.current) {
      if (seg.points.length === 0) continue;
      ctx.save();
      ctx.strokeStyle = seg.color;
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      seg.points.forEach((pt, idx) => {
        const px = pt.nx * canvas.width;
        const py = pt.ny * canvas.height;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      if (seg.points.length === 1) {
        const pt = seg.points[0];
        ctx.lineTo(pt.nx * canvas.width + 0.5, pt.ny * canvas.height + 0.5);
      }
      ctx.stroke();
      ctx.restore();
    }
  }, [trace, guideGlow, guideOpacity, guideWidth, difficulty,learningAids.visual]);

  useEffect(() => {
    startTimeRef.current = Date.now();
    isDrawingRef.current = false;
    traceCursorRef.current = { stroke: 0, point: 0 };
    failedGesturesRef.current=0;
    completionRef.current = false;
    drawnSegmentsRef.current = [];
    setProgressPct(0);
    setCompleted(false);
    setAssisted(false);
    setGuideGlow(false);
    setDemoDot(null);
    onCompanionMood('idle');
    onPromptChange(learningAids.visual==='minimal'?`Traza ${trace!.label} siguiendo el modelo.`:`Traza ${trace!.label} siguiendo el camino azul desde el número 1.`);
    const items = [
      learningAids.visual==='minimal'?{text:'Traza la figura siguiendo el modelo.'}:{ clipFile: 'inst_writing.mp3', text: 'Sigue el camino azul con tu dedo empezando en el número uno.' },
      { clipFile: trace!.clipFile, text: trace!.spokenText },
    ];
    audioEngine.setLastPrompt(items);
    void audioEngine.playSequence(items);
    redrawCanvas();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trace.id, roundNumber]);

  useEffect(() => {
    redrawCanvas();
  }, [redrawCanvas, fit.width, fit.height]);

  useEffect(() => {
    if (hintSignal > 0 && canRequestAid(learningAids)) {
      setAssisted(true);
      if(canRequestVisual(learningAids))setGuideGlow(true);
      onCompanionMood('encourage');
      if(learningAids.audio!=='independent')void audioEngine.playSequence([{ text: learningAids.visual==='minimal'?'Observa el modelo y sigue el trazo con calma.':`Empieza en el círculo amarillo número uno para trazar ${trace!.label}.` }]);
      window.setTimeout(() => setGuideGlow(false), 2600);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hintSignal]);

  // Animated demonstration dot following the exact stroke path
  const playStrokeDemo = () => {
    if(!canRequestVisual(learningAids))return;
    setAssisted(true);
    audioEngine.playSfx('sparkle');
    const pts = trace!.strokes.flat();
    if (pts.length === 0) return;
    let idx = 0;
    setDemoDot({ x: pts[0].x, y: pts[0].y });
    const interval = window.setInterval(() => {
      idx++;
      if (idx >= pts.length) {
        window.clearInterval(interval);
        setDemoDot(null);
        return;
      }
      setDemoDot({ x: pts[idx].x, y: pts[idx].y });
    }, 240);
  };

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      nx: (e.clientX - rect.left) / rect.width,
      ny: (e.clientY - rect.top) / rect.height,
      clientX: e.clientX,
      clientY: e.clientY,
    };
  };

  const checkProgress = (nx: number, ny: number, clientX: number, clientY: number) => {
    const cursor = traceCursorRef.current;
    const points = checkpoints[cursor.stroke];
    if (!points || cursor.point >= points.length) return;
    const before = cursor.point;
    cursor.point = advanceTraceCheckpoint(points, cursor.point, {x:nx*100,y:ny*100}, difficulty <= 2 ? 16 : 14);
    if(cursor.point !== before && Date.now() - lastSparkleAtRef.current > 180) {
      lastSparkleAtRef.current = Date.now();
      emitEffect({ x: clientX, y: clientY, style: 'trail', worldParticle: world.particleType, color: inkColor });
    }
    const hit = checkpoints.slice(0,cursor.stroke).reduce((n,s)=>n+s.length,0)+cursor.point;
    setProgressPct(Math.min(99,Math.floor(hit/Math.max(1,totalCheckpoints)*100)));
  };

  const finishTrace = (clientX: number, clientY: number) => {
    if (completionRef.current || completed) return;
    completionRef.current = true;
    setProgressPct(100);
      setCompleted(true);
      onCompanionMood('celebrate');
      audioEngine.playSfx('traceDone');
      emitEffect({ x: clientX, y: clientY, style: 'celebrate', worldParticle: world.particleType, label: `★ ${trace!.label}` });
      const wasAssisted=assisted||learningAids.visual==='guided';
      onAttemptLog(true, trace!.id, !wasAssisted, undefined, wasAssisted);
      const praise = pickMotivationalPhrase('acierto', true);
      void audioEngine.playSequence([{ clipFile: praise.clipFile, text: praise.text }]).then(() => {
        window.setTimeout(() => {
          onRoundComplete({
            itemId: trace!.id,
            firstTry: !wasAssisted,
            assisted:wasAssisted,
            responseMs: Date.now() - startTimeRef.current,
          });
        }, 420);
      });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (completed || completionRef.current || isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    gestureStartRef.current=traceCursorRef.current.stroke+':'+traceCursorRef.current.point;
    const { nx, ny, clientX, clientY } = getPointerPos(e);
    drawnSegmentsRef.current.push({ color: inkColor, points: [{ nx, ny }] });
    redrawCanvas();
    checkProgress(nx, ny, clientX, clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || completed) return;
    const { nx, ny, clientX, clientY } = getPointerPos(e);
    const current = drawnSegmentsRef.current[drawnSegmentsRef.current.length - 1];
    if (current) {
      const prev = current.points[current.points.length-1];
      const steps = Math.max(1,Math.ceil(Math.hypot(nx-prev.nx,ny-prev.ny)*100/2));
      for(let i=1;i<=steps;i++) checkProgress(prev.nx+(nx-prev.nx)*i/steps,prev.ny+(ny-prev.ny)*i/steps,clientX,clientY);
      current.points.push({ nx, ny });
    }
    redrawCanvas();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    const cursor = traceCursorRef.current;
    const strokePoints = checkpoints[cursor.stroke];
    const endpoint = strokePoints?.[strokePoints.length-1];
    const {nx,ny} = getPointerPos(e);
    if (endpoint && cursor.point >= strokePoints.length && Math.hypot(nx*100-endpoint.x,ny*100-endpoint.y) <= 14) {
      cursor.stroke++; cursor.point = 0;
      if (cursor.stroke === checkpoints.length) finishTrace(e.clientX,e.clientY);
      else redrawCanvas();
      failedGesturesRef.current=0;
    }else if(cursor.point >= (strokePoints?.length??Infinity) || gestureStartRef.current===cursor.stroke+':'+cursor.point || !strokePoints?.some(p=>Math.hypot(nx*100-p.x,ny*100-p.y)<=16)) {
      // Revert only the rejected gesture, retaining completed strokes and earlier ink.
      drawnSegmentsRef.current.pop();
      const [stroke,point]=gestureStartRef.current.split(':').map(Number);
      traceCursorRef.current={stroke,point};
      const hit=checkpoints.slice(0,stroke).reduce((n,s)=>n+s.length,0)+point;
      setProgressPct(Math.min(99,Math.floor(hit/Math.max(1,totalCheckpoints)*100)));
      redrawCanvas();
      const misses=++failedGesturesRef.current;
      // A rejected gesture is not an autonomous first-attempt success.
      setAssisted(true);
      if(visualHint(learningAids,misses)){setAssisted(true);setGuideGlow(true);window.setTimeout(()=>setGuideGlow(false),2600);}
      if(extraAudio(learningAids,misses)){setAssisted(true);void audioEngine.playSequence([{text:'Observa el inicio del trazo y sigue el modelo despacio.'}]);}
    }
  };

  const handleClear = () => {
    if (completionRef.current) return;
    traceCursorRef.current = { stroke: 0, point: 0 };
    completionRef.current = false;
    drawnSegmentsRef.current = [];
    setProgressPct(0);
    setCompleted(false);
    isDrawingRef.current = false;
    audioEngine.playSfx('pop');
    redrawCanvas();
  };

  /**
   * Honest manual advance (§23): celebrates effort warmly for the child,
   * but NEVER fakes autonomous mastery (always logs `firstTry: false, assisted: true`).
   */
  const handleManualPracticeNext = () => {
    if (completed || completionRef.current) return;
    completionRef.current = true;
    setCompleted(true);
    onCompanionMood('encourage');
    audioEngine.playSfx('sparkle');
    onAttemptLog(false, trace!.id, false, undefined, true);
    void audioEngine
      .playSequence([{ text: '¡Buen intento! Vamos al siguiente trazo para seguir practicando.' }])
      .then(() => {
        window.setTimeout(() => {
          onRoundComplete({
            itemId: trace!.id,
            firstTry: false,
            assisted: true,
            responseMs: Date.now() - startTimeRef.current,
          });
        }, 320);
      });
  };

  return (
    <div
      className={`lea-open-stage flex min-h-0 flex-1 overflow-hidden p-1.5 sm:p-3 ${
        fit.useTwoColumn
          ? 'flex-row items-stretch justify-between gap-3'
          : 'flex-col items-center justify-between gap-2'
      }`}
      data-game-stage="escritura"
      data-trace-id={trace.id}
      data-trace-progress={progressPct}
      data-trace-strokes={JSON.stringify(trace.strokes)}
    >
      {/* Crisp Paper Slate floating directly inside the Living World */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center">
        <div className="relative max-h-full max-w-full aspect-[6/5]" style={{width:Math.min(540,fit.useTwoColumn ? fit.width*.52 : fit.width-48,Math.max(140,(fit.height-(fit.useTwoColumn?125:290))*1.2))}}>
          <canvas
            ref={canvasRef}
            width={360}
            height={300}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => { if(!isDrawingRef.current)return; isDrawingRef.current=false; drawnSegmentsRef.current.pop(); const [stroke,point]=gestureStartRef.current.split(':').map(Number); traceCursorRef.current={stroke,point}; const hit=checkpoints.slice(0,stroke).reduce((n,s)=>n+s.length,0)+point; setProgressPct(Math.min(99,Math.floor(hit/Math.max(1,totalCheckpoints)*100))); redrawCanvas(); }}
            className="h-full w-full touch-none rounded-3xl border-4 border-white bg-[#fffdf7] shadow-[0_14px_30px_rgba(15,23,42,0.18)]"
            aria-label={`Área de dibujo para trazar ${trace.label}`}
          />
          {demoDot && (
            <span
              className="pointer-events-none absolute h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400 ring-4 ring-white shadow-lg transition-all duration-200"
              style={{ left: `${demoDot.x}%`, top: `${demoDot.y}%` }}
              aria-hidden="true"
            />
          )}
        </div>
      </div>

      {/* Floating Controls Dock */}
      <div
        className={`lea-dock-tray flex shrink-0 flex-col justify-between gap-2 rounded-3xl p-2.5 sm:p-3.5 ${
          fit.useTwoColumn ? 'w-[38%] max-w-[240px]' : 'w-full max-w-xl'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-xl bg-sky-100 px-3 py-1 text-base font-black text-sky-900">
            {trace.label}
          </span>
          <div className="flex items-center gap-1.5">
            {INK_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  audioEngine.playSfx('pop');
                  setInkColor(c);
                }}
                aria-label={`Color de trazo ${c}`}
                style={{ backgroundColor: c }}
                className={`h-9 w-9 rounded-full border-3 border-white shadow transition-transform sm:h-10 sm:w-10 ${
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
          <span className="text-xs font-black text-slate-700">{progressPct}%</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            disabled={!canRequestVisual(learningAids)}
            onClick={playStrokeDemo}
            className="lea-btn-tactile flex min-h-12 items-center gap-1.5 rounded-2xl bg-sky-100 px-3 text-xs sm:text-sm font-black text-sky-900"
          >
            <Eye className="h-4 w-4" />
            Ver guía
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
            className="lea-btn-tactile flex min-h-12 items-center gap-1.5 rounded-2xl bg-amber-400 px-3.5 text-xs sm:text-sm font-black text-amber-950"
          >
            <SkipForward className="h-4 w-4" />
            Otro trazo
          </button>
        </div>
      </div>
    </div>
  );
};
