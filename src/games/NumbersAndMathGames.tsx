import React, { useEffect, useMemo, useRef, useState } from 'react';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { WORLDS } from '../data/worlds';
import { numberClip, numberToSpanish } from '../data/curriculum';
import { LevelParams } from '../data/levels';
import { pickMotivationalPhrase } from '../data/phrases';
import { audioEngine } from '../audio/audioEngine';
import { getErrorScaffolding, selectAdaptiveItem } from '../engine/adaptive';
import {
  AdaptiveGenContext,
  generateCountRound,
  generateFindNumberRange,
  generateMathOpRound,
  sampleUnique,
  shuffle,
} from '../engine/exerciseGenerator';
import { ConcreteDifficulty, ItemMastery, WorldId } from '../types/lea';

export type MathGameKind =
  | 'count'
  | 'findNum'
  | 'bubblesNum'
  | 'sumVisual'
  | 'sumStars'
  | 'subVisual'
  | 'subStars';

export interface RoundOutcome {
  itemId: string;
  firstTry: boolean;
  assisted: boolean;
  confusedWith?: string;
  responseMs: number;
}

interface Props {
  kind: MathGameKind;
  roundNumber: number;
  difficulty: ConcreteDifficulty;
  worldId: WorldId;
  hintSignal: number;
  itemMastery?: Record<string, ItemMastery>;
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

const FLOAT_POSITIONS = [
  { left: '6%', top: '8%' },
  { left: '38%', top: '4%' },
  { left: '68%', top: '10%' },
  { left: '12%', top: '50%' },
  { left: '44%', top: '47%' },
  { left: '70%', top: '52%' },
];

export const NumbersAndMathGames: React.FC<Props> = ({
  kind,
  roundNumber,
  difficulty,
  worldId,
  hintSignal,
  itemMastery,
  levelParams,
  onPromptChange,
  onCompanionMood,
  onRoundComplete,
  onAttemptLog,
}) => {
  const world = WORLDS[worldId];
  const worldObj = useMemo(
    () => world.objects[(roundNumber - 1) % world.objects.length],
    [world, roundNumber],
  );
  const startTimeRef = useRef<number>(Date.now());
  const usedItemIdsRef = useRef<string[]>([]);
  const [errorsOnRound, setErrorsOnRound] = useState(0);
  const [assisted, setAssisted] = useState(false);
  const [locked, setLocked] = useState(false);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [goodId, setGoodId] = useState<string | null>(null);

  // Counting state
  const [countedIndices, setCountedIndices] = useState<number[]>([]);
  // Subtraction removal state (tap objects to remove them!)
  const [removedIndices, setRemovedIndices] = useState<number[]>([]);

  // Reset session exclusions when starting a new session
  useEffect(() => {
    if (roundNumber === 1) {
      usedItemIdsRef.current = [];
    }
  }, [roundNumber, kind]);

  // Generate adaptive round once per roundNumber + kind + difficulty
  const roundData = useMemo(() => {
    const ctx: AdaptiveGenContext = {
      itemMastery,
      excludeItemIds: usedItemIdsRef.current.slice(-3),
      levelParams,
    };

    if (kind === 'count') {
      const data = generateCountRound(difficulty, world.objects, Math.random, ctx);
      usedItemIdsRef.current.push(data.itemId);
      return { type: 'count' as const, data };
    }
    if (kind === 'findNum' || kind === 'bubblesNum') {
      const [minN, maxN] = generateFindNumberRange(difficulty, levelParams);
      const pool: number[] = [];
      for (let n = minN; n <= maxN; n++) pool.push(n);
      const prefix = kind === 'bubblesNum' ? 'bubble_num_' : 'num_';
      const selection = selectAdaptiveItem(
        pool,
        (n) => `${prefix}${n}`,
        itemMastery,
        { excludeIds: ctx.excludeItemIds },
      );
      const target = selection.chosen;
      usedItemIdsRef.current.push(`${prefix}${target}`);

      const optCount = kind === 'bubblesNum' ? (difficulty <= 2 ? 4 : 5) : difficulty <= 2 ? 3 : 4;
      const distractors: number[] = [];
      for (const conf of selection.confusedDistractorIds) {
        const parsed = Number(conf.replace(/^(num_|bubble_num_|count_)/, ''));
        if (!Number.isNaN(parsed) && parsed !== target && parsed >= minN && parsed <= maxN && !distractors.includes(parsed)) {
          distractors.push(parsed);
        }
      }
      const rest = sampleUnique(
        pool,
        Math.max(0, optCount - 1 - distractors.length),
        (x) => x === target || distractors.includes(x),
      );
      return {
        type: kind,
        target,
        itemId: `${prefix}${target}`,
        options: shuffle([target, ...distractors, ...rest].slice(0, optCount)),
        positions: shuffle(FLOAT_POSITIONS).slice(0, optCount),
      };
    }
    const op = kind === 'sumVisual' || kind === 'sumStars' ? 'add' : 'sub';
    const math = generateMathOpRound(op, difficulty, world.objects, Math.random, ctx);
    usedItemIdsRef.current.push(math.itemId);
    return {
      type: kind,
      math,
      positions: shuffle(FLOAT_POSITIONS).slice(0, math.options.length),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, roundNumber, difficulty, worldId, levelParams]);

  // Reset per-round local state and announce spoken prompt
  useEffect(() => {
    startTimeRef.current = Date.now();
    setErrorsOnRound(0);
    setAssisted(false);
    setLocked(false);
    setWrongId(null);
    setGoodId(null);
    setCountedIndices([]);
    setRemovedIndices([]);
    onCompanionMood('idle');

    if (roundData.type === 'count') {
      const text = 'Toca cada dibujo uno por uno y cuenta en voz alta conmigo.';
      onPromptChange(text);
      const prompt = [{ clipFile: 'inst_count.mp3', text }];
      audioEngine.setLastPrompt(prompt);
      audioEngine.playSequence(prompt);
    } else if (roundData.type === 'findNum') {
      const target = roundData.target;
      onPromptChange('Escucha con atención y toca el número correcto.');
      const prompt =
        roundNumber === 1
          ? [
              { clipFile: 'inst_find_num.mp3', text: 'Busca el número que vas a escuchar.' },
              { clipFile: numberClip(target), text: numberToSpanish(target) },
            ]
          : [{ clipFile: numberClip(target), text: numberToSpanish(target) }];
      audioEngine.setLastPrompt(prompt);
      audioEngine.playSequence(prompt);
    } else if (roundData.type === 'bubblesNum') {
      const target = roundData.target;
      onPromptChange('Revienta la burbuja que tiene el número que escuchas.');
      const prompt =
        roundNumber === 1
          ? [
              { clipFile: 'inst_catch.mp3', text: 'Toca solamente el que te pido.' },
              { clipFile: numberClip(target), text: numberToSpanish(target) },
            ]
          : [{ clipFile: numberClip(target), text: numberToSpanish(target) }];
      audioEngine.setLastPrompt(prompt);
      audioEngine.playSequence(prompt);
    } else if ('math' in roundData && roundData.math) {
      const { math } = roundData;
      const text =
        math.op === 'add'
          ? `Cuenta los dibujos: ¿cuánto es ${math.a} + ${math.b}?`
          : `Toca ${math.b} para quitarlos: ¿cuánto es ${math.a} − ${math.b}?`;
      onPromptChange(text);
      const prompt = [{ clipFile: math.clipFile, text: math.spokenPrompt }];
      audioEngine.setLastPrompt(prompt);
      audioEngine.playSequence(prompt);
    }
  }, [roundData, roundNumber]);

  // Manual hint button trigger from top bar
  useEffect(() => {
    if (hintSignal > 0) {
      setAssisted(true);
      setErrorsOnRound((e) => Math.max(e, 2));
      const hintPhrase = pickMotivationalPhrase('pista', false);
      onCompanionMood('encourage');
      audioEngine.playSequence([{ text: hintPhrase.text }]);
    }
  }, [hintSignal]);

  const scaffolding = getErrorScaffolding(errorsOnRound);

  const handleAnswerChoice = (chosenValue: number, correctValue: number, itemKey: string) => {
    if (locked) return;
    const isCorrect = chosenValue === correctValue;
    const numClipFile = numberClip(chosenValue);
    const numText = numberToSpanish(chosenValue);
    const wasFirstTry = errorsOnRound === 0;
    const wasAssisted = assisted || scaffolding.showHint;

    if (isCorrect) {
      setLocked(true);
      setGoodId(String(chosenValue));
      onCompanionMood('happy');
      audioEngine.playSfx('ding');
      onAttemptLog(true, itemKey, wasFirstTry && !wasAssisted, undefined, wasAssisted);
      const praise = pickMotivationalPhrase(errorsOnRound > 0 ? 'reintento' : 'acierto', true);
      audioEngine
        .playSequence([
          { clipFile: numClipFile, text: numText },
          { clipFile: praise.clipFile, text: praise.text },
        ])
        .then(() => {
          setTimeout(() => {
            onRoundComplete({
              itemId: itemKey,
              firstTry: wasFirstTry && !wasAssisted,
              assisted: wasAssisted,
              responseMs: Date.now() - startTimeRef.current,
            });
          }, 380);
        });
    } else {
      const nextErrs = errorsOnRound + 1;
      setErrorsOnRound(nextErrs);
      setWrongId(String(chosenValue));
      onCompanionMood('encourage');
      audioEngine.playSfx('wrong');
      onAttemptLog(false, itemKey, false, String(chosenValue), false);
      const errPhrase =
        nextErrs >= 2
          ? pickMotivationalPhrase('pista', false)
          : pickMotivationalPhrase('error', true);
      audioEngine.playSequence([
        { clipFile: numClipFile, text: numText },
        { clipFile: errPhrase.clipFile, text: errPhrase.text },
      ]);
      setTimeout(() => setWrongId(null), 500);
    }
  };

  /* ---- 1. COUNTING GAME ---- */
  if (roundData.type === 'count') {
    const { target, options, itemId } = roundData.data;
    const allCounted = countedIndices.length === target;

    const handleObjectTap = (idx: number) => {
      if (locked || countedIndices.includes(idx)) return;
      const nextList = [...countedIndices, idx];
      const currentNum = nextList.length;
      setCountedIndices(nextList);
      audioEngine.playSfx('pop');
      audioEngine.playImmediateClip({
        clipFile: numberClip(currentNum),
        text: numberToSpanish(currentNum),
      });

      if (currentNum === target) {
        setTimeout(() => {
          const qText = '¿Cuántos contaste en total? Toca el número correcto.';
          onPromptChange(qText);
          const qPrompt = [{ clipFile: 'count_q.mp3', text: qText }];
          audioEngine.setLastPrompt(qPrompt);
          audioEngine.playSequence(qPrompt);
        }, 720);
      }
    };

    return (
      <div className="flex flex-col items-center gap-5">
        <div className="lea-card w-full p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {Array.from({ length: target }, (_, idx) => {
              const order = countedIndices.indexOf(idx);
              const isCounted = order !== -1;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleObjectTap(idx)}
                  aria-label={isCounted ? `Objeto contado ${order + 1}` : `Contar objeto ${idx + 1}`}
                  className={`lea-btn-tactile relative flex h-20 w-20 items-center justify-center rounded-3xl transition-all sm:h-24 sm:w-24 ${
                    isCounted
                      ? 'bg-emerald-50 ring-4 ring-emerald-400'
                      : 'bg-white hover:bg-sky-50'
                  }`}
                >
                  <WorldObjectArt
                    kind={worldObj}
                    size={58}
                    className={isCounted ? 'scale-105 transition-transform' : ''}
                  />
                  {isCounted && (
                    <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-base font-bold text-white shadow">
                      {order + 1}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-4 text-center text-xl font-bold text-slate-700">
            {countedIndices.length === 0 ? (
              <span>Toca cada uno para contarlos juntos</span>
            ) : (
              <span>
                Llevamos <strong className="text-3xl text-rose-500 tabular-nums">{countedIndices.length}</strong>
                {allCounted ? ' — ¡Elige el número abajo!' : ''}
              </span>
            )}
          </div>
        </div>

        {allCounted && (
          <div className="animate-lea-pop flex flex-wrap justify-center gap-4">
            {options.map((n) => {
              const isGood = goodId === String(n);
              const isBad = wrongId === String(n);
              const isHinted = scaffolding.showHint && n === target;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => handleAnswerChoice(n, target, itemId)}
                  className={`lea-btn-tactile flex h-24 min-w-24 items-center justify-center rounded-3xl px-7 text-5xl font-bold tabular-nums ${
                    isGood
                      ? 'bg-emerald-500 text-white'
                      : isBad
                        ? 'animate-lea-shake bg-rose-100 text-rose-800'
                        : isHinted
                          ? 'animate-lea-hint bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                          : 'bg-white text-slate-800'
                  }`}
                >
                  {n}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  /* ---- 2. FIND NUMBER ---- */
  if (roundData.type === 'findNum') {
    const { target, options, itemId } = roundData;
    return (
      <div className="lea-card flex flex-col items-center p-6 sm:p-8">
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {options.map((n) => {
            const isGood = goodId === String(n);
            const isBad = wrongId === String(n);
            const isHinted = scaffolding.showHint && n === target;
            return (
              <button
                key={n}
                type="button"
                onClick={() => handleAnswerChoice(n, target, itemId)}
                className={`lea-btn-tactile flex h-28 min-w-28 items-center justify-center rounded-3xl px-8 text-6xl font-bold tabular-nums ${
                  isGood
                    ? 'bg-emerald-500 text-white'
                    : isBad
                      ? 'animate-lea-shake bg-rose-100 text-rose-800'
                      : isHinted
                        ? 'animate-lea-hint bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                        : 'bg-sky-50 text-slate-800 ring-2 ring-sky-200'
                }`}
              >
                {n}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* ---- 3. FLOATING BUBBLES NUMBER ---- */
  if (roundData.type === 'bubblesNum') {
    const { target, options, positions, itemId } = roundData;
    return (
      <div className="lea-card relative min-h-[340px] w-full overflow-hidden p-4 sm:min-h-[390px]">
        {options.map((n, idx) => {
          const pos = positions[idx] || FLOAT_POSITIONS[idx];
          const isGood = goodId === String(n);
          const isBad = wrongId === String(n);
          const isHinted = scaffolding.showHint && n === target;
          return (
            <button
              key={n}
              type="button"
              onClick={() => handleAnswerChoice(n, target, itemId)}
              style={{
                left: pos.left,
                top: pos.top,
                animationDelay: `${idx * 0.45}s`,
                background: isGood
                  ? 'radial-gradient(circle at 32% 30%, #bbf7d0, #34d399)'
                  : 'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.96), rgba(186,230,253,0.85) 55%, rgba(125,211,252,0.92))',
              }}
              className={`animate-lea-float absolute flex h-24 w-24 items-center justify-center rounded-full border-4 border-white text-4xl font-bold text-slate-800 shadow-lg transition-transform active:scale-90 sm:h-28 sm:w-28 sm:text-5xl ${
                isBad ? 'animate-lea-shake' : ''
              } ${isHinted ? 'ring-4 ring-amber-400' : ''}`}
            >
              {n}
            </button>
          );
        })}
      </div>
    );
  }

  /* ---- 4. ADDITION & SUBTRACTION ---- */
  if (!('math' in roundData) || !roundData.math) {
    return null;
  }
  const { math, positions } = roundData;
  const showVisualObjects = difficulty <= 3 || (math.a <= 10 && math.b <= 10);

  if (roundData.type === 'sumStars' || roundData.type === 'subStars') {
    return (
      <div className="flex flex-col items-center gap-4">
        <div className="lea-card px-8 py-4 text-center text-4xl font-bold text-slate-800 tabular-nums sm:text-5xl">
          <span className="text-rose-500">{math.a}</span>{' '}
          <span className="text-amber-500">{math.op === 'add' ? '+' : '−'}</span>{' '}
          <span className="text-sky-600">{math.b}</span> = ?
        </div>

        <div className="lea-card relative min-h-[310px] w-full overflow-hidden p-4 sm:min-h-[350px]">
          {math.options.map((val, idx) => {
            const pos = positions[idx] || FLOAT_POSITIONS[idx];
            const isGood = goodId === String(val);
            const isBad = wrongId === String(val);
            const isHinted = scaffolding.showHint && val === math.answer;
            return (
              <button
                key={val}
                type="button"
                onClick={() => handleAnswerChoice(val, math.answer, math.itemId)}
                style={{ left: pos.left, top: pos.top, animationDelay: `${idx * 0.4}s` }}
                className={`animate-lea-float absolute flex h-24 w-24 items-center justify-center rounded-3xl border-4 border-amber-200 bg-amber-300 text-4xl font-bold text-amber-950 shadow-lg transition-transform active:scale-90 sm:h-28 sm:w-28 sm:text-5xl ${
                  isGood ? 'border-emerald-200 bg-emerald-500 text-white' : ''
                } ${isBad ? 'animate-lea-shake bg-rose-200' : ''} ${
                  isHinted ? 'ring-4 ring-amber-500' : ''
                }`}
              >
                {val}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Visual Addition OR Interactive Subtraction
  const isSub = math.op === 'sub';
  const toggleRemoveObj = (idx: number) => {
    if (!isSub || locked) return;
    if (removedIndices.includes(idx)) {
      setRemovedIndices((prev) => prev.filter((x) => x !== idx));
      audioEngine.playSfx('pop');
    } else if (removedIndices.length < math.b) {
      const next = [...removedIndices, idx];
      setRemovedIndices(next);
      audioEngine.playSfx('pop');
      const remaining = math.a - next.length;
      audioEngine.playImmediateClip({
        clipFile: numberClip(remaining),
        text: `Quedan ${numberToSpanish(remaining)}`,
      });
    }
  };

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="lea-card w-full p-5 text-center sm:p-6">
        {showVisualObjects && !isSub && (
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
            <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl bg-sky-50/90 p-3">
              {Array.from({ length: math.a }, (_, i) => (
                <button
                  key={`a_${i}`}
                  type="button"
                  onClick={() => {
                    audioEngine.playSfx('pop');
                    audioEngine.playImmediateClip({ clipFile: numberClip(i + 1), text: numberToSpanish(i + 1) });
                  }}
                  aria-label={`Contar objeto ${i + 1}`}
                  className="rounded-xl p-1 transition-transform active:scale-90"
                >
                  <WorldObjectArt kind={worldObj} size={46} />
                </button>
              ))}
            </div>
            <span className="text-4xl font-bold text-amber-500">+</span>
            <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl bg-amber-50/90 p-3">
              {Array.from({ length: math.b }, (_, i) => (
                <button
                  key={`b_${i}`}
                  type="button"
                  onClick={() => {
                    const totalSoFar = math.a + i + 1;
                    audioEngine.playSfx('pop');
                    audioEngine.playImmediateClip({
                      clipFile: numberClip(totalSoFar),
                      text: numberToSpanish(totalSoFar),
                    });
                  }}
                  aria-label={`Contar objeto ${math.a + i + 1}`}
                  className="rounded-xl p-1 transition-transform active:scale-90"
                >
                  <WorldObjectArt kind={worldObj} size={46} />
                </button>
              ))}
            </div>
          </div>
        )}

        {showVisualObjects && isSub && (
          <div>
            <p className="mb-3 text-base font-bold text-slate-600">
              Toca {math.b} para quitarlos ({removedIndices.length} de {math.b} quitados)
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {Array.from({ length: math.a }, (_, idx) => {
                const removed = removedIndices.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleRemoveObj(idx)}
                    aria-label={removed ? `Objeto ${idx + 1} quitado` : `Quitar objeto ${idx + 1}`}
                    className={`relative rounded-2xl p-2 transition-all ${
                      removed
                        ? 'scale-90 bg-slate-100 opacity-35'
                        : 'bg-white shadow-sm ring-2 ring-amber-200 hover:scale-105'
                    }`}
                  >
                    <WorldObjectArt kind={worldObj} size={50} />
                    {removed && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 flex items-center justify-center text-3xl font-black text-rose-500"
                      >
                        ✕
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-4 text-4xl font-bold text-slate-800 tabular-nums sm:text-5xl">
          <span className="text-rose-500">{math.a}</span>{' '}
          <span className="text-amber-500">{isSub ? '−' : '+'}</span>{' '}
          <span className="text-sky-600">{math.b}</span> = ?
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        {math.options.map((val) => {
          const isGood = goodId === String(val);
          const isBad = wrongId === String(val);
          const isHinted = scaffolding.showHint && val === math.answer;
          return (
            <button
              key={val}
              type="button"
              onClick={() => handleAnswerChoice(val, math.answer, math.itemId)}
              className={`lea-btn-tactile flex h-24 min-w-24 items-center justify-center rounded-3xl px-7 text-5xl font-bold tabular-nums ${
                isGood
                  ? 'bg-emerald-500 text-white'
                  : isBad
                    ? 'animate-lea-shake bg-rose-100 text-rose-800'
                    : isHinted
                      ? 'animate-lea-hint bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                      : 'bg-white text-slate-800'
              }`}
            >
              {val}
            </button>
          );
        })}
      </div>
    </div>
  );
};
