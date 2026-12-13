import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Eraser, Check, Sparkles } from 'lucide-react';
import { evaluateTraceCoverage, TRACE_GUIDES, TraceGuide, TracePoint } from '../data/strokes';
import { LevelParams } from '../data/levels';
import { pickMotivationalPhrase } from '../data/phrases';
import { audioEngine } from '../audio/audioEngine';
import { ConcreteDifficulty } from '../types/lea';
import { RoundOutcome } from './NumbersAndMathGames';

interface Props {
  category: 'trazos' | 'vocales' | 'numeros' | 'letras';
  roundNumber: number;
  difficulty: ConcreteDifficulty;
  levelParams?: LevelParams;
  onPromptChange: (text: string) => void;
  onCompanionMood: (mood: 'idle' | 'happy' | 'thinking' | 'encourage') => void;
  onRoundComplete: (outcome: RoundOutcome) => void;
  onAttemptLog: (
    correct: boolean,
    itemId: string,
    firstTry: boolean,
    confusedWith?: string,
    assisted?: boolean,
  ) => void;
}

const INK_COLORS = [
  { name: 'Turquesa', hex: '#0ea5e9' },
  { name: 'Rosa', hex: '#ec4899' },
  { name: 'Morado', hex: '#8b5cf6' },
  { name: 'Verde', hex: '#10b981' },
  { name: 'Naranja', hex: '#f97316' },
];

export const WritingTraceGame: React.FC<Props> = ({
  category,
  roundNumber,
  difficulty,
  levelParams,
  onPromptChange,
  onCompanionMood,
  onRoundComplete,
  onAttemptLog,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const startTimeRef = useRef(Date.now());
  const [inkColor, setInkColor] = useState(INK_COLORS[0].hex);
  const [drawnPoints, setDrawnPoints] = useState<TracePoint[]>([]);
  const [strokes, setStrokes] = useState<TracePoint[][]>([]);
  const [coveragePct, setCoveragePct] = useState(0);
  const [errors, setErrors] = useState(0);
  const [completed, setCompleted] = useState(false);

  const guide: TraceGuide = useMemo(() => {
    if (levelParams?.targetItemIds && levelParams.targetItemIds.length > 0) {
      const targeted = TRACE_GUIDES.filter((g) => levelParams.targetItemIds!.includes(g.id));
      if (targeted.length > 0) {
        return targeted[(roundNumber - 1) % targeted.length];
      }
    }
    const pool = TRACE_GUIDES.filter((g) => g.category === category);
    const list = pool.length > 0 ? pool : TRACE_GUIDES;
    return list[(roundNumber - 1) % list.length];
  }, [category, roundNumber, levelParams]);

  useEffect(() => {
    startTimeRef.current = Date.now();
    setDrawnPoints([]);
    setStrokes([]);
    setCoveragePct(0);
    setErrors(0);
    setCompleted(false);
    onCompanionMood('idle');
    onPromptChange(guide.spokenText);
    const prompt = [{ clipFile: guide.clipFile, text: guide.spokenText }];
    audioEngine.setLastPrompt(prompt);
    audioEngine.playSequence(prompt);
  }, [guide, roundNumber]);

  // Draw guide + user strokes onto canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Subtle lined paper notebook feel
    ctx.fillStyle = '#fffdf7';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    [0.2, 0.5, 0.8].forEach((ratio) => {
      ctx.beginPath();
      ctx.moveTo(20, h * ratio);
      ctx.lineTo(w - 20, h * ratio);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    const trackWidth = difficulty <= 2 ? 34 : difficulty === 3 ? 24 : 14;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Pass 1: draw all pastel roads and dotted center guides
    guide.strokes.forEach((stroke) => {
      if (stroke.length < 2) return;
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.65)';
      ctx.lineWidth = trackWidth;
      ctx.beginPath();
      stroke.forEach((pt, i) => {
        const px = (pt.x / 100) * w;
        const py = (pt.y / 100) * h;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 4;
      ctx.setLineDash([10, 10]);
      ctx.beginPath();
      stroke.forEach((pt, i) => {
        const px = (pt.x / 100) * w;
        const py = (pt.y / 100) * h;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.setLineDash([]);
    });

    // Pass 2: draw all numbered start badges cleanly on top of every guide stroke
    guide.strokes.forEach((stroke, sIdx) => {
      if (stroke.length < 2) return;
      const start = stroke[0];
      const nextPt = stroke[1];
      let sx = (start.x / 100) * w;
      let sy = (start.y / 100) * h;

      const collidesEarlier = guide.strokes.slice(0, sIdx).some((prev) => {
        if (prev.length === 0) return false;
        const px = (prev[0].x / 100) * w;
        const py = (prev[0].y / 100) * h;
        return Math.hypot(px - sx, py - sy) < 26;
      });
      if (collidesEarlier && nextPt) {
        const dx = (nextPt.x / 100) * w - sx;
        const dy = (nextPt.y / 100) * h - sy;
        const len = Math.hypot(dx, dy) || 1;
        sx += (dx / len) * 28;
        sy += (dy / len) * 28;
      }

      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(sx, sy, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 16px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(sIdx + 1), sx, sy + 1);
    });

    // User's drawn strokes
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    strokes.forEach((st) => {
      if (st.length < 2) return;
      ctx.beginPath();
      st.forEach((pt, i) => {
        const px = (pt.x / 100) * w;
        const py = (pt.y / 100) * h;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
    });
  }, [guide, strokes, inkColor, difficulty]);

  const getNormPoint = (e: React.PointerEvent<HTMLCanvasElement>): TracePoint => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (completed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getNormPoint(e);
    setStrokes((prev) => [...prev, [pt]]);
    setDrawnPoints((prev) => [...prev, pt]);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || completed) return;
    const pt = getNormPoint(e);
    setStrokes((prev) => {
      if (prev.length === 0) return [[pt]];
      const copy = [...prev];
      copy[copy.length - 1] = [...copy[copy.length - 1], pt];
      return copy;
    });
    setDrawnPoints((prev) => {
      const next = [...prev, pt];
      const evalRes = evaluateTraceCoverage(guide, next, difficulty <= 2 ? 16 : 13);
      setCoveragePct(Math.round(evalRes.coverage * 100));
      return next;
    });
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
  };

  const handleClear = () => {
    setStrokes([]);
    setDrawnPoints([]);
    setCoveragePct(0);
    audioEngine.playSfx('pop');
  };

  const handleFinishTrace = () => {
    if (completed) return;
    const result = evaluateTraceCoverage(guide, drawnPoints, difficulty <= 2 ? 16 : 13);
    const wasFirstTry = errors === 0;
    if (result.passed) {
      setCompleted(true);
      onCompanionMood('happy');
      audioEngine.playSfx('ding');
      onAttemptLog(true, guide.id, wasFirstTry, undefined, false);
      const praise = pickMotivationalPhrase(wasFirstTry ? 'acierto' : 'reintento', true);
      audioEngine
        .playSequence([
          { clipFile: guide.clipFile, text: guide.label },
          { clipFile: praise.clipFile, text: praise.text },
        ])
        .then(() => {
          setTimeout(() => {
            onRoundComplete({
              itemId: guide.id,
              firstTry: wasFirstTry,
              assisted: false,
              responseMs: Date.now() - startTimeRef.current,
            });
          }, 380);
        });
    } else {
      setErrors((e) => e + 1);
      onAttemptLog(false, guide.id, false, 'incomplete_trace', false);
      onCompanionMood('encourage');
      audioEngine.playSfx('wrong');
      audioEngine.playSequence([
        { text: '¡Vas muy bien! Sigue trazando un poquito más sobre las líneas azules.' },
      ]);
    }
  };

  return (
    <div className="lea-card flex flex-col items-center gap-4 p-4 sm:p-6">
      <div className="flex w-full flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-2xl font-bold text-sky-900">
            {guide.label}
          </span>
          <div className="text-sm font-bold text-slate-600">
            Avance del trazo:{' '}
            <span className="text-base text-emerald-600 tabular-nums">{coveragePct}%</span>
          </div>
        </div>

        {/* Ink color selector */}
        <div className="flex items-center gap-2" role="group" aria-label="Color del lápiz">
          {INK_COLORS.map((c) => (
            <button
              key={c.hex}
              type="button"
              onClick={() => setInkColor(c.hex)}
              aria-label={`Color ${c.name}`}
              style={{ backgroundColor: c.hex }}
              className={`h-10 w-10 rounded-full border-4 transition-transform ${
                inkColor === c.hex ? 'scale-110 border-slate-800' : 'border-white shadow'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Interactive Pointer-Events Canvas */}
      <div className="relative w-full max-w-[460px] overflow-hidden rounded-3xl border-4 border-sky-200 bg-[#fffdf7] shadow-inner">
        <canvas
          ref={canvasRef}
          width={460}
          height={360}
          data-testid="writing-canvas"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="block h-[300px] w-full touch-none sm:h-[340px]"
        />
        {completed && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-emerald-500/20">
            <div className="animate-lea-celebrate flex items-center gap-2 rounded-3xl bg-white px-6 py-3 text-2xl font-bold text-emerald-700 shadow-lg">
              <Sparkles className="h-7 w-7 text-amber-500" />
              ¡Trazo genial!
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleClear}
          className="lea-btn-tactile flex min-h-13 items-center gap-2 rounded-2xl bg-slate-100 px-5 py-2.5 text-base font-bold text-slate-700"
        >
          <Eraser className="h-5 w-5" />
          Borrar
        </button>

        <button
          type="button"
          onClick={handleFinishTrace}
          className="lea-btn-tactile flex min-h-13 items-center gap-2 rounded-2xl bg-emerald-500 px-7 py-2.5 text-lg font-bold text-white"
        >
          <Check className="h-6 w-6" strokeWidth={3} />
          ¡Listo!
        </button>
      </div>
    </div>
  );
};
