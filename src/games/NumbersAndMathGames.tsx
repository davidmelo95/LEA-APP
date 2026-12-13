import React, { useEffect, useRef, useState } from 'react';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { WORLDS } from '../data/worlds';
import { numberClip, numberToSpanish, sumClip } from '../data/curriculum';
import { LevelParams } from '../data/levels';
import { pickMotivationalPhrase } from '../data/phrases';
import { audioEngine } from '../audio/audioEngine';
import { getErrorScaffolding } from '../engine/adaptive';
import { emitEffectFromEvent } from '../engine/effectsBus';
import {
  AdaptiveGenContext,
  generateCountRound,
  generateMathOpRound,
  shuffle,
} from '../engine/exerciseGenerator';
import {
  createSessionHistory,
  recordSessionSignature,
  resetSessionHistory,
} from '../engine/sessionDeduplicator';
import { useViewportFit } from '../hooks/useViewportFit';
import {
  CompanionMood,
  ConcreteDifficulty,
  ItemMastery,
  WorldId,
  WorldObjectKind,
} from '../types/lea';

export type NumbersGameKind =
  | 'count'
  | 'findNumber'
  | 'bubbles'
  | 'stars'
  | 'addition'
  | 'subtraction';

export type MathGameKind =
  | NumbersGameKind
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
  responseMs: number;
}

interface Props {
  kind: MathGameKind;
  worldId: WorldId;
  roundNumber: number;
  difficulty: ConcreteDifficulty;
  hintSignal: number;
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

const FLOATING_SLOTS = [
  { left: '8%', top: '8%' },
  { left: '38%', top: '5%' },
  { left: '68%', top: '10%' },
  { left: '14%', top: '52%' },
  { left: '46%', top: '48%' },
  { left: '72%', top: '54%' },
];

interface GeneratedMathRound {
  itemId: string;
  target: number;
  a: number;
  b: number;
  choices: number[];
  objKind: WorldObjectKind;
  positions: { left: string; top: string }[];
}

export const NumbersAndMathGames: React.FC<Props> = ({
  kind: rawKind,
  worldId,
  roundNumber,
  difficulty,
  hintSignal,
  itemMastery,
  levelParams,
  onPromptChange,
  onCompanionMood,
  onRoundComplete,
  onAttemptLog,
}) => {
  const kind: NumbersGameKind =
    rawKind === 'findNum'
      ? 'findNumber'
      : rawKind === 'bubblesNum'
        ? 'bubbles'
        : rawKind === 'sumVisual'
          ? 'addition'
          : rawKind === 'sumStars'
            ? 'addition'
            : rawKind === 'subVisual' || rawKind === 'subStars'
              ? 'subtraction'
              : rawKind;

  const world = WORLDS[worldId];
  const fit = useViewportFit();
  const startTimeRef = useRef(Date.now());
  const sessionHistoryRef = useRef(createSessionHistory());
  const roundCacheRef = useRef<Map<string, GeneratedMathRound>>(new Map());

  const [errors, setErrors] = useState(0);
  const [assisted, setAssisted] = useState(false);
  const [locked, setLocked] = useState(false);
  const [countedIndices, setCountedIndices] = useState<number[]>([]);
  const [removedIndices, setRemovedIndices] = useState<number[]>([]);
  const [flyingIdx, setFlyingIdx] = useState<number | null>(null);
  const [justTappedIdx, setJustTappedIdx] = useState<number | null>(null);
  const [mergedVisual, setMergedVisual] = useState(false);
  const [answerChosen, setAnswerChosen] = useState<number | null>(null);
  const [wrongChoice, setWrongChoice] = useState<number | null>(null);

  // Reset full-session history when a fresh session begins
  const rangeTag = levelParams?.numberRange ? `${levelParams.numberRange[0]}_${levelParams.numberRange[1]}` : '';
  const sessionKey = `${rawKind}_${difficulty}_${rangeTag}_${levelParams?.mathMax ?? ''}`;
  const prevSessionKeyRef = useRef(sessionKey);
  if (prevSessionKeyRef.current !== sessionKey || roundNumber === 1) {
    if (prevSessionKeyRef.current !== sessionKey) {
      resetSessionHistory(sessionHistoryRef.current);
      roundCacheRef.current.clear();
      prevSessionKeyRef.current = sessionKey;
    } else if (roundNumber === 1 && !roundCacheRef.current.has(`${sessionKey}_r1`)) {
      resetSessionHistory(sessionHistoryRef.current);
      roundCacheRef.current.clear();
    }
  }

  // Generate & lock each round ONCE so mastery updates mid-round NEVER mutate/repeat the question (§13)
  const cacheKey = `${sessionKey}_r${roundNumber}`;
  let roundData = roundCacheRef.current.get(cacheKey);
  if (!roundData) {
    const excludeAll = Array.from(sessionHistoryRef.current.usedKeys);
    const ctx: AdaptiveGenContext = {
      itemMastery,
      excludeItemIds: excludeAll,
      levelParams,
    };
    const objKind: WorldObjectKind = world.objects[(roundNumber - 1) % world.objects.length];

    if (kind === 'addition') {
      const prob = generateMathOpRound('add', difficulty, world.objects, Math.random, ctx);
      recordSessionSignature(sessionHistoryRef.current, prob.itemId);
      roundData = {
        itemId: prob.itemId,
        target: prob.answer,
        a: prob.a,
        b: prob.b,
        choices: prob.options,
        objKind,
        positions: [],
      };
    } else if (kind === 'subtraction') {
      const prob = generateMathOpRound('sub', difficulty, world.objects, Math.random, ctx);
      recordSessionSignature(sessionHistoryRef.current, prob.itemId);
      roundData = {
        itemId: prob.itemId,
        target: prob.answer,
        a: prob.a,
        b: prob.b,
        choices: prob.options,
        objKind,
        positions: [],
      };
    } else {
      const effectiveCtx: AdaptiveGenContext =
        kind === 'count' && !levelParams?.numberRange
          ? {
              ...ctx,
              levelParams: {
                targetItemIds: levelParams?.targetItemIds ?? [],
                ...levelParams,
                numberRange: [1, difficulty <= 1 ? 5 : difficulty <= 2 ? 8 : 12],
              },
            }
          : ctx;
      const generated = generateCountRound(difficulty, world.objects, Math.random, effectiveCtx);
      recordSessionSignature(sessionHistoryRef.current, generated.itemId);
      const positions = shuffle(FLOATING_SLOTS).slice(0, generated.options.length);
      roundData = {
        itemId: generated.itemId,
        target: generated.target,
        a: generated.target,
        b: 0,
        choices: generated.options,
        objKind,
        positions,
      };
    }
    roundCacheRef.current.set(cacheKey, roundData);
  }

  useEffect(() => {
    startTimeRef.current = Date.now();
    setErrors(0);
    setAssisted(false);
    setLocked(false);
    setCountedIndices([]);
    setRemovedIndices([]);
    setFlyingIdx(null);
    setJustTappedIdx(null);
    setMergedVisual(false);
    setAnswerChosen(null);
    setWrongChoice(null);
    onCompanionMood('idle');

    if (kind === 'count') {
      onPromptChange('Toca cada objeto para contar y elige el total.');
      const items = [{ clipFile: 'inst_count.mp3', text: 'Toca cada objeto uno por uno y cuenta conmigo.' }];
      audioEngine.setLastPrompt(items);
      if (roundNumber === 1) audioEngine.playSequence(items);
    } else if (kind === 'findNumber') {
      onPromptChange(`Escucha con atención y toca el número ${numberToSpanish(roundData.target)}.`);
      const items =
        roundNumber === 1
          ? [
              { clipFile: 'inst_find_num.mp3', text: 'Busca el número que vas a escuchar.' },
              { clipFile: numberClip(roundData.target), text: numberToSpanish(roundData.target), contentType: 'number' as const },
            ]
          : [{ clipFile: numberClip(roundData.target), text: numberToSpanish(roundData.target), contentType: 'number' as const }];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    } else if (kind === 'bubbles') {
      onPromptChange(`Revienta la burbuja con el número ${roundData.target}.`);
      const items =
        roundNumber === 1
          ? [
              { clipFile: 'inst_catch.mp3', text: 'Toca solamente el que te pido.' },
              { clipFile: numberClip(roundData.target), text: numberToSpanish(roundData.target), contentType: 'number' as const },
            ]
          : [{ clipFile: numberClip(roundData.target), text: numberToSpanish(roundData.target), contentType: 'number' as const }];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    } else if (kind === 'stars') {
      onPromptChange(`Atrapa la estrella mágica del número ${roundData.target}.`);
      const items = [{ clipFile: numberClip(roundData.target), text: numberToSpanish(roundData.target), contentType: 'number' as const }];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    } else if (kind === 'addition') {
      onPromptChange(`Junta los dos grupos: ¿cuánto es ${roundData.a} + ${roundData.b}?`);
      const clip = sumClip(roundData.a, roundData.b);
      const items = [
        {
          clipFile: clip,
          text: `¿Cuánto es ${numberToSpanish(roundData.a)} más ${numberToSpanish(roundData.b)}?`,
          contentType: 'math' as const,
        },
      ];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    } else if (kind === 'subtraction') {
      onPromptChange(`Toca ${roundData.b} para quitarlos: ¿cuánto queda en ${roundData.a} − ${roundData.b}?`);
      const items = [
        {
          text: `Tienes ${numberToSpanish(roundData.a)} y quitas ${numberToSpanish(roundData.b)}. Toca ${numberToSpanish(roundData.b)} para ver cuántos quedan.`,
          contentType: 'math' as const,
        },
      ];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cacheKey]);

  useEffect(() => {
    if (hintSignal > 0) {
      setAssisted(true);
      setErrors((prev) => Math.max(prev, 2));
      const hintPhrase = pickMotivationalPhrase('pista', false);
      onCompanionMood('encourage');
      audioEngine.playSequence([{ text: hintPhrase.text }]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hintSignal]);

  const scaffolding = getErrorScaffolding(errors);

  const handleCountTap = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (locked || countedIndices.includes(idx)) return;
    const next = [...countedIndices, idx];
    setCountedIndices(next);
    setJustTappedIdx(idx);
    window.setTimeout(() => setJustTappedIdx(null), 320);

    const n = next.length;
    audioEngine.playSfx('pop');
    emitEffectFromEvent(e, 'pop', world.particleType, { label: String(n) });
    audioEngine.playImmediateClip({
      clipFile: numberClip(n),
      text: numberToSpanish(n),
      contentType: 'number',
    });

    if (n === roundData.target) {
      onCompanionMood('curious');
      window.setTimeout(() => {
        onPromptChange('¡Genial! ¿Cuántos contaste en total?');
        const q = [{ clipFile: 'count_q.mp3', text: '¿Cuántos contaste en total? Toca el número correcto.' }];
        audioEngine.setLastPrompt(q);
        audioEngine.playSequence(q);
      }, 420);
    }
  };

  const handleRemoveTap = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (locked || removedIndices.includes(idx) || removedIndices.length >= roundData.b) return;
    setFlyingIdx(idx);
    audioEngine.playSfx('pop');
    emitEffectFromEvent(e, 'pop', world.particleType, { label: '-1' });

    window.setTimeout(() => {
      setRemovedIndices((prev) => {
        if (prev.includes(idx)) return prev;
        const next = [...prev, idx];
        if (next.length === roundData.b) {
          onCompanionMood('curious');
          audioEngine.playSequence([
            { text: `¡Muy bien! Quitaste ${numberToSpanish(roundData.b)}. ¿Cuántos quedaron?` },
          ]);
        }
        return next;
      });
      setFlyingIdx(null);
    }, 240);
  };

  const handleAnswer = (val: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (locked) return;
    const wasFirstTry = errors === 0;
    const wasAssisted = assisted || scaffolding.showHint;

    if (val === roundData.target) {
      setLocked(true);
      setAnswerChosen(val);
      if (kind === 'addition') setMergedVisual(true);
      onCompanionMood('celebrate');
      audioEngine.playSfx('ding');
      emitEffectFromEvent(e, 'celebrate', world.particleType, { label: String(val) });
      onAttemptLog(true, roundData.itemId, wasFirstTry && !wasAssisted, undefined, wasAssisted);

      const praise = pickMotivationalPhrase(errors > 0 ? 'reintento' : 'acierto', true);
      audioEngine
        .playSequence([
          { clipFile: numberClip(val), text: numberToSpanish(val), contentType: 'number' },
          { clipFile: praise.clipFile, text: praise.text },
        ])
        .then(() => {
          window.setTimeout(() => {
            onRoundComplete({
              itemId: roundData.itemId,
              firstTry: wasFirstTry && !wasAssisted,
              assisted: wasAssisted,
              responseMs: Date.now() - startTimeRef.current,
            });
          }, 340);
        });
    } else {
      const nextErrors = errors + 1;
      setErrors(nextErrors);
      setWrongChoice(val);
      onCompanionMood('encourage');
      audioEngine.playSfx('wrong');
      emitEffectFromEvent(e, 'encourage', world.particleType);
      onAttemptLog(false, roundData.itemId, false, `num_${val}`, false);

      const errPhrase =
        nextErrors >= 2 ? pickMotivationalPhrase('pista', false) : pickMotivationalPhrase('error', true);
      audioEngine.playSequence([
        { clipFile: numberClip(val), text: numberToSpanish(val), contentType: 'number' },
        { clipFile: errPhrase.clipFile, text: errPhrase.text },
      ]);
      window.setTimeout(() => setWrongChoice(null), 480);
    }
  };

  const compact = fit.isUltraCompactHeight || fit.isCompactHeight;

  /* ---- 1. COUNTING WITH TACTILE WORLD OBJECTS ---- */
  if (kind === 'count') {
    const allCounted = countedIndices.length === roundData.target;
    const objSize =
      roundData.target > 8
        ? Math.min(fit.worldObjectSize, compact ? 38 : 48)
        : Math.min(fit.worldObjectSize, compact ? 44 : 56);

    return (
      <div
        className={`lea-glass-stage flex min-h-0 flex-1 overflow-hidden rounded-3xl ${
          fit.useTwoColumn
            ? 'flex-row items-center gap-3 p-3'
            : 'flex-col items-center justify-between gap-2 p-3 sm:p-5'
        }`}
        data-game-stage="count"
      >
        {/* Interactive World Objects Zone */}
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-2">
          <div className="flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold text-slate-700 shadow-sm sm:text-sm">
            <span>Contados:</span>
            <span
              className="inline-flex h-6 min-w-6 items-center justify-center rounded-full px-2 text-white"
              style={{ backgroundColor: world.palette.accent }}
            >
              {countedIndices.length}
            </span>
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5"
            aria-label="Objetos interactivos para contar"
          >
            {Array.from({ length: roundData.target }, (_, idx) => {
              const order = countedIndices.indexOf(idx);
              const isCounted = order !== -1;
              const isJust = justTappedIdx === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => handleCountTap(idx, e)}
                  aria-label={isCounted ? `Objeto contado ${order + 1}` : `Contar objeto ${idx + 1}`}
                  className={`relative flex min-h-12 min-w-12 items-center justify-center rounded-2xl p-1.5 transition-all duration-200 ${
                    isCounted
                      ? 'scale-105 bg-emerald-50/95 ring-3 ring-emerald-400 shadow-md'
                      : 'bg-white/90 shadow hover:scale-105 hover:bg-amber-50 active:scale-95'
                  } ${isJust ? 'animate-lea-snap' : ''}`}
                >
                  <WorldObjectArt
                    kind={roundData.objKind}
                    size={objSize}
                    className={isCounted ? 'drop-shadow-sm' : ''}
                  />
                  {isCounted && (
                    <span className="animate-lea-pop absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-xs font-extrabold text-white shadow">
                      {order + 1}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Always-visible Answer Dock (no scroll needed!) */}
        <div
          className={`flex shrink-0 flex-col items-center justify-center gap-1.5 ${
            fit.useTwoColumn
              ? 'w-[40%] max-w-[240px] border-l-2 border-white/70 pl-3'
              : 'w-full border-t-2 border-white/70 pt-2'
          }`}
        >
          <p className="text-center text-xs font-extrabold uppercase tracking-wide text-slate-600">
            {allCounted ? '¡Elige el total!' : '¿Cuántos hay?'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {roundData.choices.map((n) => {
              const isGood = answerChosen === n;
              const isBad = wrongChoice === n;
              const isHint = (scaffolding.showHint || allCounted) && n === roundData.target && !isGood;
              return (
                <button
                  key={n}
                  type="button"
                  data-answer-option={n}
                  onClick={(e) => handleAnswer(n, e)}
                  className={`lea-btn-tactile flex min-h-13 min-w-14 items-center justify-center rounded-2xl px-4 text-2xl font-extrabold sm:min-h-16 sm:min-w-18 sm:text-3xl ${
                    isGood
                      ? 'bg-emerald-500 text-white'
                      : isBad
                        ? 'animate-lea-shake bg-rose-100 text-rose-800'
                        : isHint && scaffolding.showHint
                          ? 'animate-lea-hint bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                          : 'bg-white text-slate-800 ring-2 ring-sky-100'
                  }`}
                >
                  {n}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  /* ---- 2. FIND NUMBER WITH VISUAL QUANTITY SUPPORT ---- */
  if (kind === 'findNumber') {
    const showVisualDots = difficulty <= 2 && roundData.target <= 10;
    return (
      <div
        className={`lea-glass-stage flex min-h-0 flex-1 overflow-hidden rounded-3xl ${
          fit.useTwoColumn
            ? 'flex-row items-center justify-around gap-4 p-4'
            : 'flex-col items-center justify-center gap-4 p-4 sm:p-6'
        }`}
        data-game-stage="findNumber"
      >
        {showVisualDots && (
          <div className="flex max-w-[260px] flex-wrap items-center justify-center gap-1.5 rounded-2xl bg-white/80 p-3 shadow-inner">
            {Array.from({ length: roundData.target }, (_, idx) => (
              <WorldObjectArt key={idx} kind={roundData.objKind} size={compact ? 30 : 38} />
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {roundData.choices.map((n) => {
            const isGood = answerChosen === n;
            const isBad = wrongChoice === n;
            const isHint = scaffolding.showHint && n === roundData.target;
            return (
              <button
                key={n}
                type="button"
                data-answer-option={n}
                onClick={(e) => handleAnswer(n, e)}
                className={`lea-btn-tactile flex min-h-16 min-w-16 items-center justify-center rounded-3xl px-5 text-4xl font-extrabold sm:min-h-24 sm:min-w-24 sm:text-5xl ${
                  isGood
                    ? 'bg-emerald-500 text-white'
                    : isBad
                      ? 'animate-lea-shake bg-rose-100 text-rose-800'
                      : isHint
                        ? 'animate-lea-hint bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                        : 'bg-white text-slate-800 ring-2 ring-sky-100'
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

  /* ---- 3. BUBBLES & MAGICAL STARS (Fluid Zero-Scroll Stage) ---- */
  if (kind === 'bubbles' || kind === 'stars') {
    const isStar = kind === 'stars';
    const bubbleSizeClass = fit.isUltraCompactHeight
      ? 'h-16 w-16 text-2xl'
      : fit.isNarrowWidth
        ? 'h-18 w-18 text-3xl'
        : 'h-22 w-22 text-4xl sm:h-26 sm:w-26 sm:text-5xl';

    return (
      <div
        className="lea-glass-stage relative min-h-0 w-full flex-1 overflow-hidden rounded-3xl p-3"
        data-game-stage={kind}
      >
        {roundData.choices.map((n, idx) => {
          const pos = roundData.positions[idx] || FLOATING_SLOTS[idx];
          const isGood = answerChosen === n;
          const isBad = wrongChoice === n;
          const isHint = scaffolding.showHint && n === roundData.target;

          return (
            <button
              key={n}
              type="button"
              data-answer-option={n}
              onClick={(e) => handleAnswer(n, e)}
              style={{
                left: pos.left,
                top: pos.top,
                animationDelay: `${idx * 0.35}s`,
                background: isStar
                  ? isGood
                    ? 'linear-gradient(135deg, #34d399, #10b981)'
                    : 'linear-gradient(135deg, #fef08a, #f59e0b)'
                  : isGood
                    ? 'radial-gradient(circle at 30% 30%, #bbf7d0, #34d399)'
                    : 'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.96), rgba(186,230,253,0.9) 55%, rgba(56,189,248,0.88))',
              }}
              className={`animate-lea-float absolute flex items-center justify-center font-extrabold shadow-lg transition-transform active:scale-90 ${bubbleSizeClass} ${
                isStar
                  ? 'rounded-3xl border-4 border-amber-100 text-amber-950'
                  : 'rounded-full border-4 border-white text-slate-800'
              } ${isBad ? 'animate-lea-shake' : ''} ${
                isHint ? 'ring-4 ring-amber-400' : ''
              } ${isGood ? 'scale-115 opacity-95' : ''}`}
            >
              {n}
            </button>
          );
        })}
      </div>
    );
  }

  /* ---- 4. VISUAL ADDITION & INTERACTIVE SUBTRACTION ---- */
  const isSub = kind === 'subtraction';
  const showObjectHelp = roundData.a <= 10 && roundData.b <= 10;
  const miniObjSize = fit.isUltraCompactHeight ? 28 : compact ? 32 : 40;

  return (
    <div
      className={`lea-glass-stage flex min-h-0 flex-1 overflow-hidden rounded-3xl ${
        fit.useTwoColumn
          ? 'flex-row items-center justify-between gap-3 p-3'
          : 'flex-col items-center justify-between gap-2 p-3 sm:p-5'
      }`}
      data-game-stage={kind}
    >
      {/* Left / Top: Equation + Interactive Manipulatives */}
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-2">
        <div
          className={`flex items-center justify-center gap-2 font-extrabold text-slate-800 ${
            fit.isUltraCompactHeight ? 'text-2xl' : 'text-3xl sm:text-5xl'
          }`}
        >
          <span className="rounded-2xl bg-sky-100 px-3 py-1 text-sky-900 shadow-inner">
            {roundData.a}
          </span>
          <span className="text-orange-500">{isSub ? '−' : '+'}</span>
          <span className="rounded-2xl bg-amber-100 px-3 py-1 text-amber-900 shadow-inner">
            {roundData.b}
          </span>
          <span className="text-slate-400">=</span>
          <span
            className={`rounded-2xl px-3 py-1 transition-all ${
              answerChosen !== null
                ? 'animate-lea-snap bg-emerald-500 text-white'
                : 'bg-slate-100 text-slate-500'
            }`}
          >
            {answerChosen !== null ? answerChosen : '?'}
          </span>
        </div>

        {showObjectHelp && !isSub && (
          <div
            className={`flex flex-wrap items-center justify-center transition-all duration-500 ${
              mergedVisual ? 'gap-1' : 'gap-2.5'
            }`}
          >
            <div className="flex max-w-[190px] flex-wrap justify-center gap-1 rounded-2xl bg-sky-50/90 p-2 ring-2 ring-sky-200">
              {Array.from({ length: roundData.a }, (_, i) => (
                <button
                  key={`a-${i}`}
                  type="button"
                  onClick={(e) => {
                    audioEngine.playSfx('pop');
                    emitEffectFromEvent(e, 'tap', world.particleType, { label: String(i + 1) });
                  }}
                  className="rounded-xl p-0.5 transition-transform active:scale-90"
                  aria-label={`Objeto ${i + 1}`}
                >
                  <WorldObjectArt kind={roundData.objKind} size={miniObjSize} />
                </button>
              ))}
            </div>
            {!mergedVisual && <span className="text-2xl font-extrabold text-orange-500">+</span>}
            <div className="flex max-w-[190px] flex-wrap justify-center gap-1 rounded-2xl bg-amber-50/90 p-2 ring-2 ring-amber-200">
              {Array.from({ length: roundData.b }, (_, i) => (
                <button
                  key={`b-${i}`}
                  type="button"
                  onClick={(e) => {
                    audioEngine.playSfx('pop');
                    emitEffectFromEvent(e, 'tap', world.particleType, {
                      label: String(roundData.a + i + 1),
                    });
                  }}
                  className="rounded-xl p-0.5 transition-transform active:scale-90"
                  aria-label={`Objeto ${roundData.a + i + 1}`}
                >
                  <WorldObjectArt kind={roundData.objKind} size={miniObjSize} />
                </button>
              ))}
            </div>
          </div>
        )}

        {showObjectHelp && isSub && (
          <div className="flex flex-col items-center gap-1.5">
            <span className="rounded-full bg-orange-100 px-3 py-0.5 text-xs font-extrabold text-orange-800">
              Quitados: {removedIndices.length} / {roundData.b}
            </span>
            <div className="flex max-w-[300px] flex-wrap justify-center gap-1.5 rounded-2xl bg-orange-50/90 p-2 ring-2 ring-orange-200">
              {Array.from({ length: roundData.a }, (_, idx) => {
                const removed = removedIndices.includes(idx);
                const flying = flyingIdx === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={removed}
                    onClick={(e) => handleRemoveTap(idx, e)}
                    aria-label={removed ? 'Objeto quitado' : `Quitar objeto ${idx + 1}`}
                    className={`relative flex min-h-12 min-w-12 items-center justify-center rounded-xl p-1 transition-all ${
                      flying
                        ? 'animate-lea-fly-away'
                        : removed
                          ? 'scale-75 bg-slate-200/60 opacity-30'
                          : 'bg-white shadow-sm hover:scale-105 active:scale-90'
                    }`}
                  >
                    <WorldObjectArt kind={roundData.objKind} size={miniObjSize} />
                    {removed && (
                      <span className="absolute inset-0 flex items-center justify-center text-xl font-black text-rose-500">
                        ×
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Right / Bottom: Answer Buttons */}
      <div
        className={`flex shrink-0 flex-wrap items-center justify-center gap-2 ${
          fit.useTwoColumn
            ? 'w-[38%] max-w-[230px] border-l-2 border-white/70 pl-3'
            : 'w-full border-t-2 border-white/70 pt-2'
        }`}
      >
        {roundData.choices.map((n) => {
          const isGood = answerChosen === n;
          const isBad = wrongChoice === n;
          const isHint = scaffolding.showHint && n === roundData.target;
          return (
            <button
              key={n}
              type="button"
              data-answer-option={n}
              onClick={(e) => handleAnswer(n, e)}
              className={`lea-btn-tactile flex min-h-13 min-w-14 items-center justify-center rounded-2xl px-4 text-2xl font-extrabold sm:min-h-16 sm:min-w-18 sm:text-3xl ${
                isGood
                  ? 'bg-emerald-500 text-white'
                  : isBad
                    ? 'animate-lea-shake bg-rose-100 text-rose-800'
                    : isHint
                      ? 'animate-lea-hint bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                      : 'bg-white text-slate-800 ring-2 ring-orange-100'
              }`}
            >
              {n}
            </button>
          );
        })}
      </div>
    </div>
  );
};
