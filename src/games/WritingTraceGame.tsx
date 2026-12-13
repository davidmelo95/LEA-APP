import React, { useEffect, useRef, useState } from 'react';
import { Eraser, Sparkles } from 'lucide-react';
import { TRACE_GUIDES, TraceGuide } from '../data/strokes';
import { LevelParams } from '../data/levels';
import { WORLDS } from '../data/worlds';
import { pickMotivationalPhrase } from '../data/phrases';
import { audioEngine } from '../audio/audioEngine';
import { emitEffect } from '../engine/effectsBus';
import { useViewportFit } from '../hooks/useViewportFit';
import { CompanionMood, ConcreteDifficulty, ItemMastery, WorldId } from '../types/lea';
import { RoundOutcome } from './NumbersAndMathGames';

interface Props {
  category?: 'trazos' | 'vocales' | 'numeros' | 'letras';
  worldId?: WorldId;
  roundNumber: number;
  difficulty: ConcreteDifficulty;
  hintSignal?: number;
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

export const WritingTraceGame: React.FC<Props> = ({
  category,
  worldId = 'sirenas',
  roundNumber,
  difficulty,
  hintSignal = 0,
  itemMastery,
  levelParams,
  onPromptChange,
  onCompanionMood,
  onRoundComplete,
  onAttemptLog,
}) => {
  const world = WORLDS[worldId];
  const fit = useViewportFit();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const startTimeRef = useRef(Date.now());
  const isDrawingRef = useRef(false);
  const hitCheckpointsRef = useRef<Set<string>>(new Set());
  const roundTraceRef = useRef<Map<number, TraceGuide>>(new Map());
  const lastSparkleAtRef = useRef(0);

  const [inkColor, setInkColor] = useState(INK_COLORS[0]);
  const [progressPct, setProgressPct] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [assisted, setAssisted] = useState(false);
  const [guideGlow, setGuideGlow] = useState(false);

  if (roundNumber === 1 && roundTraceRef.current.size > 1) {
    roundTraceRef.current.clear();
  }

  let trace = roundTraceRef.current.get(roundNumber);
  if (!trace) {
    const activeCat = levelParams?.writingCategory ?? category;
    let pool = TRACE_GUIDES.filter((t) => (!activeCat || t.category === activeCat) && t.difficulty <= Math.max(difficulty, 2));
    if (levelParams?.targetItemIds && levelParams.targetItemIds.length > 0) {
      const allowed = new Set(levelParams.targetItemIds);
      const exact = TRACE_GUIDES.filter((t) => allowed.has(t.id));
      if (exact.length > 0) pool = exact;
    }
    const activePool = pool.length > 0 ? pool : TRACE_GUIDES;
    const usedIds = new Set(Array.from(roundTraceRef.current.values()).map((t) => t.id));
    const unused = activePool.filter((t) => !usedIds.has(t.id));
    const candidates = unused.length > 0 ? unused : activePool;
    const sorted = [...candidates].sort((a, b) => {
      const mA = itemMastery?.[a.id]?.mastery ?? 45;
      const mB = itemMastery?.[b.id]?.mastery ?? 45;
      return mA - mB;
    });
    trace = sorted[0];
    roundTraceRef.current.set(roundNumber, trace);
  }

  const allPoints = trace.strokes.flatMap((s, si) =>
    s.map((pt, pi) => ({ key: `${si}-${pi}`, x: pt.x / 100, y: pt.y / 100 })),
  );

  const redrawGuide = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Notebook lines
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

    // Dashed tracing guide paths with directional arrows
    trace!.strokes.forEach((stroke, sIdx) => {
      ctx.save();
      ctx.strokeStyle = guideGlow ? '#f59e0b' : '#93c5fd';
      ctx.lineWidth = guideGlow ? 20 : 16;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.setLineDash([12, 12]);
      ctx.beginPath();
      stroke.forEach((pt, i) => {
        const px = (pt.x / 100) * canvas.width;
        const py = (pt.y / 100) * canvas.height;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.restore();

      // Orientation arrow between first two points
      if (stroke.length >= 2) {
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

      // Start numbered glowing circle
      const sx = stroke[0].x / 100;
      const sy = stroke[0].y / 100;
      ctx.save();
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(sx * canvas.width, sy * canvas.height, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 14px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(sIdx + 1), sx * canvas.width, sy * canvas.height + 1);
      ctx.restore();
    });
  };

  useEffect(() => {
    startTimeRef.current = Date.now();
    hitCheckpointsRef.current = new Set();
    setProgressPct(0);
    setCompleted(false);
    setAssisted(false);
    setGuideGlow(false);
    onCompanionMood('idle');
    onPromptChange(`Traza ${trace!.label} siguiendo el camino azul desde el número 1.`);
    const items = [
      { clipFile: 'inst_writing.mp3', text: 'Sigue el camino azul con tu dedo empezando en el número uno.' },
      { clipFile: trace!.clipFile, text: trace!.spokenText },
    ];
    audioEngine.setLastPrompt(items);
    audioEngine.playSequence(items);
    redrawGuide();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trace.id, roundNumber]);

  useEffect(() => {
    redrawGuide();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [guideGlow]);

  useEffect(() => {
    if (hintSignal > 0) {
      setAssisted(true);
      setGuideGlow(true);
      onCompanionMood('encourage');
      audioEngine.playSequence([{ text: `Empieza en el círculo amarillo número uno para trazar ${trace!.label}.` }]);
      window.setTimeout(() => setGuideGlow(false), 2600);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hintSignal]);

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
      nx: (e.clientX - rect.left) / rect.width,
      ny: (e.clientY - rect.top) / rect.height,
      clientX: e.clientX,
      clientY: e.clientY,
    };
  };

  const checkProgress = (nx: number, ny: number, clientX: number, clientY: number) => {
    const threshold = 0.13;
    let newlyHit = false;
    allPoints.forEach((pt) => {
      const dist = Math.hypot(pt.x - nx, pt.y - ny);
      if (dist <= threshold && !hitCheckpointsRef.current.has(pt.key)) {
        hitCheckpointsRef.current.add(pt.key);
        newlyHit = true;
      }
    });

    if (newlyHit && Date.now() - lastSparkleAtRef.current > 180) {
      lastSparkleAtRef.current = Date.now();
      emitEffect({ x: clientX, y: clientY, style: 'trail', worldParticle: world.particleType, color: inkColor });
    }

    const pct = Math.min(100, Math.round((hitCheckpointsRef.current.size / Math.max(1, allPoints.length)) * 100));
    setProgressPct(pct);

    if (pct >= 72 && !completed) {
      setCompleted(true);
      onCompanionMood('celebrate');
      audioEngine.playSfx('ding');
      emitEffect({ x: clientX, y: clientY, style: 'celebrate', worldParticle: world.particleType });
      onAttemptLog(true, trace!.id, !assisted, undefined, assisted);
      const praise = pickMotivationalPhrase('acierto', true);
      audioEngine.playSequence([{ clipFile: praise.clipFile, text: praise.text }]).then(() => {
        window.setTimeout(() => {
          onRoundComplete({
            itemId: trace!.id,
            firstTry: !assisted,
            assisted,
            responseMs: Date.now() - startTimeRef.current,
          });
        }, 420);
      });
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (completed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const { x, y, nx, ny, clientX, clientY } = getPointerPos(e);
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.strokeStyle = inkColor;
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 0.5, y + 0.5);
      ctx.stroke();
    }
    checkProgress(nx, ny, clientX, clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || completed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { x, y, nx, ny, clientX, clientY } = getPointerPos(e);
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.strokeStyle = inkColor;
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineTo(x, y);
      ctx.stroke();
    }
    checkProgress(nx, ny, clientX, clientY);
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  const handleClear = () => {
    hitCheckpointsRef.current = new Set();
    setProgressPct(0);
    setCompleted(false);
    audioEngine.playSfx('pop');
    redrawGuide();
  };

  const handleFinishManually = () => {
    if (completed) return;
    setCompleted(true);
    setProgressPct(100);
    onCompanionMood('celebrate');
    audioEngine.playSfx('ding');
    onAttemptLog(true, trace!.id, !assisted && progressPct >= 40, undefined, true);
    const praise = pickMotivationalPhrase('acierto', true);
    audioEngine.playSequence([{ clipFile: praise.clipFile, text: praise.text }]).then(() => {
      window.setTimeout(() => {
        onRoundComplete({
          itemId: trace!.id,
          firstTry: !assisted && progressPct >= 40,
          assisted: true,
          responseMs: Date.now() - startTimeRef.current,
        });
      }, 360);
    });
  };

  return (
    <div
      className={`lea-glass-stage flex min-h-0 flex-1 overflow-hidden rounded-3xl p-2.5 sm:p-4 ${
        fit.useTwoColumn
          ? 'flex-row items-stretch justify-between gap-3'
          : 'flex-col items-center justify-between gap-2'
      }`}
      data-game-stage="escritura"
    >
      {/* Dynamic Canvas Area */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center">
        <canvas
          ref={canvasRef}
          width={360}
          height={300}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="max-h-full max-w-full aspect-[6/5] touch-none rounded-2xl border-4 border-sky-200 bg-white shadow-inner"
          aria-label={`Área de dibujo para trazar ${trace.label}`}
        />
      </div>

      {/* Controls & Progress */}
      <div
        className={`flex shrink-0 flex-col justify-between gap-2 ${
          fit.useTwoColumn
            ? 'w-[40%] max-w-[230px] border-l-2 border-white/70 pl-3'
            : 'w-full'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-xl bg-sky-100 px-3 py-1 text-base font-extrabold text-sky-900">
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
          <span className="text-xs font-extrabold text-slate-600">{progressPct}%</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={handleClear}
            className="lea-btn-tactile flex min-h-12 items-center gap-1.5 rounded-2xl bg-slate-100 px-3.5 text-sm font-bold text-slate-700"
          >
            <Eraser className="h-4 w-4" />
            Borrar
          </button>
          <button
            type="button"
            data-answer-option="trace_done"
            onClick={handleFinishManually}
            className="lea-btn-tactile flex min-h-12 items-center gap-1.5 rounded-2xl bg-emerald-500 px-4 text-sm font-bold text-white"
          >
            <Sparkles className="h-4 w-4" />
            ¡Listo!
          </button>
        </div>
      </div>
    </div>
  );
};
