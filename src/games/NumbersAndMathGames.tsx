import React, { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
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
} from '../engine/exerciseGenerator';
import {
  createSessionHistory,
  recordSessionSignature,
  resetSessionHistory,
} from '../engine/sessionDeduplicator';
import { MagicalBubbleStage } from '../components/MagicalBubbleStage';
import { getDynamicObjectSize, useViewportFit } from '../hooks/useViewportFit';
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
  reducedMotion?: boolean;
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

interface GeneratedMathRound {
  itemId: string;
  target: number;
  a: number;
  b: number;
  choices: number[];
  objKind: WorldObjectKind;
  useStarChoices: boolean;
}

export const NumbersAndMathGames: React.FC<Props> = ({
  kind: rawKind,
  worldId,
  roundNumber,
  difficulty,
  hintSignal,
  reducedMotion = false,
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
        : rawKind === 'sumVisual' || rawKind === 'sumStars'
          ? 'addition'
          : rawKind === 'subVisual' || rawKind === 'subStars'
            ? 'subtraction'
            : rawKind;

  const isStarMath = rawKind === 'sumStars' || rawKind === 'subStars';

  const world = WORLDS[worldId] ?? WORLDS.hadas;
  const fit = useViewportFit();
  const startTimeRef = useRef(Date.now());
  const sessionHistoryRef = useRef(createSessionHistory());
  const roundCacheRef = useRef<Map<string, GeneratedMathRound>>(new Map());

  const [errors, setErrors] = useState(0);
  const [assisted, setAssisted] = useState(false);
  const [locked, setLocked] = useState(false);
  const [countedIndices, setCountedIndices] = useState<number[]>([]);
  const [gatheredIndices, setGatheredIndices] = useState<number[]>([]);
  const [removedIndices, setRemovedIndices] = useState<number[]>([]);
  const [flyingIdx, setFlyingIdx] = useState<number | null>(null);
  const [justTappedIdx, setJustTappedIdx] = useState<number | null>(null);
  const [mergedVisual, setMergedVisual] = useState(false);
  const [answerChosen, setAnswerChosen] = useState<number | null>(null);
  const [wrongChoice, setWrongChoice] = useState<number | null>(null);

  // Scope session history per curriculum slice (NOT per alternating mechanic!) so full-session dedup works across mechanics
  const rangeTag = levelParams?.numberRange ? `${levelParams.numberRange[0]}_${levelParams.numberRange[1]}` : '';
  const dedupScopeKey = `${kind === 'addition' ? 'add' : kind === 'subtraction' ? 'sub' : 'num'}_${difficulty}_${rangeTag}_${levelParams?.mathMax ?? ''}`;
  const prevScopeRef = useRef(dedupScopeKey);
  if (prevScopeRef.current !== dedupScopeKey) {
    resetSessionHistory(sessionHistoryRef.current);
    roundCacheRef.current.clear();
    prevScopeRef.current = dedupScopeKey;
  } else if (roundNumber === 1 && !roundCacheRef.current.has(`${rawKind}_r1`)) {
    resetSessionHistory(sessionHistoryRef.current);
    roundCacheRef.current.clear();
  }

  const cacheKey = `${rawKind}_r${roundNumber}`;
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
        useStarChoices: isStarMath,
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
        useStarChoices: isStarMath,
      };
    } else {
      const effectiveCtx: AdaptiveGenContext =
        kind === 'count' && !levelParams?.numberRange
          ? {
              ...ctx,
              levelParams: {
                targetItemIds: levelParams?.targetItemIds ?? [],
                ...levelParams,
                numberRange: [1, difficulty <= 1 ? 5 : difficulty <= 2 ? 8 : 10],
              },
            }
          : ctx;
      const generated = generateCountRound(difficulty, world.objects, Math.random, effectiveCtx);
      recordSessionSignature(sessionHistoryRef.current, generated.itemId);
      roundData = {
        itemId: generated.itemId,
        target: generated.target,
        a: generated.target,
        b: 0,
        choices: generated.options,
        objKind,
        useStarChoices: kind === 'stars',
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
    setGatheredIndices([]);
    setRemovedIndices([]);
    setFlyingIdx(null);
    setJustTappedIdx(null);
    setMergedVisual(false);
    setAnswerChosen(null);
    setWrongChoice(null);
    onCompanionMood('idle');

    if (kind === 'count') {
      onPromptChange('Toca cada dibujo para contar y elige el total.');
      const items = [{ clipFile: 'inst_count.mp3', text: 'Toca cada objeto uno por uno y cuenta conmigo.' }];
      audioEngine.setLastPrompt(items);
      if (roundNumber === 1) void audioEngine.playSequence(items);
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
      void audioEngine.playSequence(items);
    } else if (kind === 'bubbles') {
      onPromptChange(`Revienta la burbuja mágica con el número ${roundData.target}.`);
      const items =
        roundNumber === 1
          ? [
              { clipFile: 'inst_catch.mp3', text: 'Toca solamente el que te pido.' },
              { clipFile: numberClip(roundData.target), text: numberToSpanish(roundData.target), contentType: 'number' as const },
            ]
          : [{ clipFile: numberClip(roundData.target), text: numberToSpanish(roundData.target), contentType: 'number' as const }];
      audioEngine.setLastPrompt(items);
      void audioEngine.playSequence(items);
    } else if (kind === 'stars') {
      onPromptChange(`Atrapa la estrella brillante del número ${roundData.target}.`);
      const items = [{ clipFile: numberClip(roundData.target), text: numberToSpanish(roundData.target), contentType: 'number' as const }];
      audioEngine.setLastPrompt(items);
      void audioEngine.playSequence(items);
    } else if (kind === 'addition') {
      onPromptChange(
        isStarMath
          ? `Atrapa la estrella correcta: ¿cuánto es ${roundData.a} + ${roundData.b}?`
          : `Junta los grupos: ¿cuánto es ${roundData.a} + ${roundData.b}?`,
      );
      const clip = sumClip(roundData.a, roundData.b);
      const items = [
        {
          clipFile: clip,
          text: `¿Cuánto es ${numberToSpanish(roundData.a)} más ${numberToSpanish(roundData.b)}?`,
          contentType: 'math' as const,
        },
      ];
      audioEngine.setLastPrompt(items);
      void audioEngine.playSequence(items);
    } else if (kind === 'subtraction') {
      onPromptChange(
        isStarMath
          ? `Atrapa la estrella correcta: ¿cuánto es ${roundData.a} − ${roundData.b}?`
          : `Toca ${roundData.b} para quitarlos: ¿cuánto queda en ${roundData.a} − ${roundData.b}?`,
      );
      const items = [
        {
          text: isStarMath
            ? `¿Cuánto es ${numberToSpanish(roundData.a)} menos ${numberToSpanish(roundData.b)}?`
            : `Tienes ${numberToSpanish(roundData.a)} y quitas ${numberToSpanish(roundData.b)}. Toca ${numberToSpanish(roundData.b)} para ver cuántos quedan.`,
          contentType: 'math' as const,
        },
      ];
      audioEngine.setLastPrompt(items);
      void audioEngine.playSequence(items);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cacheKey]);

  useEffect(() => {
    if (hintSignal > 0) {
      setAssisted(true);
      setErrors((prev) => Math.max(prev, 2));
      const hintPhrase = pickMotivationalPhrase('pista', false);
      onCompanionMood('encourage');
      void audioEngine.playSequence([{ text: hintPhrase.text }]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hintSignal]);

  const scaffolding = getErrorScaffolding(errors);

  /**
   * Queued sequential counting (§3 & §19): tapping objects quickly queues "uno", "dos", "tres"
   * cleanly without cutting off previous numbers mid-word!
   */
  const handleCountTap = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (locked || countedIndices.includes(idx)) return;
    const next = [...countedIndices, idx];
    setCountedIndices(next);
    setJustTappedIdx(idx);
    window.setTimeout(() => setJustTappedIdx(null), 300);

    const n = next.length;
    audioEngine.playSfx('count');
    emitEffectFromEvent(e, 'pop', world.particleType, { label: String(n) });
    void audioEngine.enqueueClip({
      clipFile: numberClip(n),
      text: numberToSpanish(n),
      contentType: 'number',
    });

    if (n === roundData.target) {
      onCompanionMood('curious');
      onPromptChange('¡Genial! ¿Cuántos contaste en total?');
      const q = [{ clipFile: 'count_q.mp3', text: '¿Cuántos contaste en total? Toca el número correcto.' }];
      audioEngine.setLastPrompt(q);
      void audioEngine.enqueueClip(q[0]);
    }
  };

  /**
   * Interactive Addition gathering (§19): tapping objects counts them sequentially into one combined basket.
   */
  const handleGatherTap = (globalIdx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (locked) return;
    if (gatheredIndices.includes(globalIdx)) return;
    const next = [...gatheredIndices, globalIdx];
    setGatheredIndices(next);
    const n = next.length;
    audioEngine.playSfx('count');
    emitEffectFromEvent(e, 'pop', world.particleType, { label: String(n) });
    void audioEngine.enqueueClip({
      clipFile: numberClip(n),
      text: numberToSpanish(n),
      contentType: 'number',
    });
    if (n === roundData.a + roundData.b) {
      setMergedVisual(true);
      onCompanionMood('curious');
      onPromptChange(`¡Los juntaste todos! ¿Cuánto es ${roundData.a} + ${roundData.b}?`);
    }
  };

  const handleMergeGroups = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (locked || mergedVisual) return;
    setMergedVisual(true);
    audioEngine.playSfx('sparkle');
    emitEffectFromEvent(e, 'snap', world.particleType, { label: '¡Juntos!' });
    onCompanionMood('curious');
  };

  /**
   * Interactive Subtraction fly-away (§19): tapping objects removes them with fly-away animation & audio.
   */
  const handleRemoveTap = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (locked || removedIndices.includes(idx) || removedIndices.length >= roundData.b) return;
    setFlyingIdx(idx);
    audioEngine.playSfx('bubblePop');
    emitEffectFromEvent(e, 'pop', world.particleType, { label: '-1' });

    window.setTimeout(() => {
      setRemovedIndices((prev) => {
        if (prev.includes(idx)) return prev;
        const next = [...prev, idx];
        if (next.length === roundData.b) {
          onCompanionMood('curious');
          onPromptChange(`¡Muy bien! Quitaste ${roundData.b}. ¿Cuántos quedaron?`);
          void audioEngine.playSequence([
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
      audioEngine.playSfx(kind === 'bubbles' ? 'bubblePop' : 'reward');
      emitEffectFromEvent(e, 'celebrate', world.particleType, { label: `★ ${val}` });
      onAttemptLog(true, roundData.itemId, wasFirstTry && !wasAssisted, undefined, wasAssisted);

      const praise = pickMotivationalPhrase(errors > 0 ? 'reintento' : 'acierto', true);
      void audioEngine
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
          }, 320);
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
      void audioEngine.playSequence([
        { clipFile: numberClip(val), text: numberToSpanish(val), contentType: 'number' },
        { clipFile: errPhrase.clipFile, text: errPhrase.text },
      ]);
      window.setTimeout(() => setWrongChoice(null), 480);
    }
  };

  const compact = fit.isUltraCompactHeight || fit.isCompactHeight;

  /* ---- 1. COUNTING DIRECTLY INSIDE THE LIVING WORLD ---- */
  if (kind === 'count') {
    const allCounted = countedIndices.length === roundData.target;
    const objSize = getDynamicObjectSize(fit, roundData.target);

    return (
      <div
        className={`lea-open-stage flex min-h-0 flex-1 overflow-hidden ${
          fit.useTwoColumn
            ? 'flex-row items-center gap-3 px-1'
            : 'flex-col items-center justify-between gap-2 px-1 pb-1'
        }`}
        data-game-stage="count"
      >
        {/* Interactive World Objects floating directly on a soft podium in the world */}
        <div className="lea-podium flex min-h-0 flex-1 w-full flex-col items-center justify-center gap-2.5 p-2 sm:p-4">
          <div className="flex items-center gap-2 rounded-full bg-white/92 px-3.5 py-1 text-xs font-black text-slate-700 shadow-md border-2 border-white sm:text-sm">
            <span>Contados:</span>
            <span
              className="inline-flex h-6 min-w-6 items-center justify-center rounded-full px-2 text-white font-black"
              style={{ backgroundColor: world.palette.accent }}
            >
              {countedIndices.length}
            </span>
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 max-w-2xl"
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
                  className={`relative flex min-h-13 min-w-13 items-center justify-center rounded-3xl p-2 transition-all duration-200 ${
                    isCounted
                      ? 'scale-108 bg-emerald-100/90 ring-4 ring-emerald-400 shadow-lg'
                      : 'bg-white/75 border-2 border-white/90 shadow-lg hover:scale-108 active:scale-95'
                  } ${isJust ? 'animate-lea-snap' : ''}`}
                >
                  <WorldObjectArt
                    kind={roundData.objKind}
                    size={objSize}
                    className="drop-shadow-[0_6px_8px_rgba(15,23,42,0.18)]"
                  />
                  {isCounted && (
                    <span className="animate-lea-pop absolute -right-1.5 -top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-sm font-black text-white shadow-md border-2 border-white">
                      {order + 1}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Floating Sculpted Answer Dock */}
        <div
          className={`lea-dock-tray flex shrink-0 flex-col items-center justify-center gap-1.5 rounded-3xl p-2.5 sm:p-3.5 ${
            fit.useTwoColumn ? 'w-[38%] max-w-[250px]' : 'w-full max-w-xl'
          }`}
        >
          <p className="text-center text-xs font-black uppercase tracking-wide text-slate-700">
            {allCounted ? '¡Elige el total!' : '¿Cuántos hay?'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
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
                  className={`lea-tile-3d flex min-h-14 min-w-16 items-center justify-center rounded-2xl px-4 text-2xl font-black sm:min-h-18 sm:min-w-20 sm:text-4xl ${
                    isGood
                      ? '!bg-emerald-500 !text-white !border-emerald-300'
                      : isBad
                        ? 'animate-lea-shake !bg-rose-100 text-rose-800'
                        : isHint && scaffolding.showHint
                          ? 'animate-lea-hint !bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                          : 'text-slate-800'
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

  /* ---- 2. FIND NUMBER IN LIVING WORLD ---- */
  if (kind === 'findNumber') {
    const showVisualDots = difficulty <= 2 && roundData.target <= 10;
    const visualObjSize = getDynamicObjectSize(fit, Math.max(roundData.target, 3)) * 0.78;
    return (
      <div
        className={`lea-open-stage flex min-h-0 flex-1 overflow-hidden ${
          fit.useTwoColumn
            ? 'flex-row items-center justify-around gap-4 px-2'
            : 'flex-col items-center justify-center gap-4 px-2'
        }`}
        data-game-stage="findNumber"
      >
        {showVisualDots && (
          <div className="lea-dock-tray flex max-w-md flex-wrap items-center justify-center gap-2 rounded-3xl p-3.5 sm:p-5">
            {Array.from({ length: roundData.target }, (_, idx) => (
              <WorldObjectArt
                key={idx}
                kind={roundData.objKind}
                size={Math.round(visualObjSize)}
                className="drop-shadow-md"
              />
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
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
                className={`lea-tile-3d flex min-h-18 min-w-18 items-center justify-center rounded-3xl px-5 text-4xl font-black sm:min-h-26 sm:min-w-26 sm:text-6xl ${
                  isGood
                    ? '!bg-emerald-500 !text-white !border-emerald-300'
                    : isBad
                      ? 'animate-lea-shake !bg-rose-100 text-rose-800'
                      : isHint
                        ? 'animate-lea-hint !bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                        : 'text-slate-800'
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

  /* ---- 3. IRIDESCENT MAGICAL BUBBLES & ILLUSTRATED 5-POINT STARS ---- */
  if (kind === 'bubbles' || kind === 'stars') {
    return (
      <div
        className="lea-open-stage relative flex min-h-0 w-full flex-1 flex-col overflow-hidden"
        data-game-stage={kind}
      >
        <MagicalBubbleStage
          variant={kind === 'stars' ? 'star' : 'bubble'}
          reducedMotion={reducedMotion}
          disabled={locked}
          items={roundData.choices.map((n) => ({
            id: String(n),
            label: String(n),
            isCorrect: answerChosen === n,
            isWrong: wrongChoice === n,
            isHinted: scaffolding.showHint && n === roundData.target,
          }))}
          onSelect={(item, e) => handleAnswer(Number(item.id), e)}
        />
      </div>
    );
  }

  /* ---- 4. INTERACTIVE GATHERING ADDITION & FLY-AWAY SUBTRACTION ---- */
  const isSub = kind === 'subtraction';
  const showObjectHelp = !isStarMath && roundData.a <= 10 && roundData.b <= 10;
  const totalShown = isSub ? roundData.a : roundData.a + roundData.b;
  const miniObjSize = Math.round(getDynamicObjectSize(fit, Math.max(totalShown, 4)) * (compact ? 0.72 : 0.8));

  return (
    <div
      className={`lea-open-stage flex min-h-0 flex-1 overflow-hidden ${
        fit.useTwoColumn && !isStarMath
          ? 'flex-row items-center justify-between gap-3 px-1'
          : 'flex-col items-center justify-between gap-2 px-1 pb-1'
      }`}
      data-game-stage={kind}
    >
      {/* Equation Pill + Manipulatives floating directly in the world */}
      <div className="flex min-h-0 flex-1 w-full flex-col items-center justify-center gap-2.5">
        <div
          className={`lea-cloud-banner flex items-center justify-center gap-2 px-4 py-1.5 font-black text-slate-800 ${
            fit.isUltraCompactHeight ? 'text-2xl' : 'text-3xl sm:text-5xl'
          }`}
        >
          <span className="rounded-2xl bg-sky-100 px-3 py-0.5 text-sky-900">
            {roundData.a}
          </span>
          <span className="text-orange-500">{isSub ? '−' : '+'}</span>
          <span className="rounded-2xl bg-amber-100 px-3 py-0.5 text-amber-900">
            {roundData.b}
          </span>
          <span className="text-slate-400">=</span>
          <span
            className={`rounded-2xl px-3 py-0.5 transition-all ${
              answerChosen !== null
                ? 'animate-lea-snap bg-emerald-500 text-white'
                : 'bg-slate-100 text-slate-500'
            }`}
          >
            {answerChosen !== null ? answerChosen : '?'}
          </span>
        </div>

        {/* Interactive Gathering Addition */}
        {showObjectHelp && !isSub && (
          <div className="flex flex-col items-center gap-2">
            {mergedVisual ? (
              <div className="lea-dock-tray animate-lea-snap flex max-w-lg flex-wrap items-center justify-center gap-1.5 rounded-3xl p-2.5 sm:p-3.5 ring-3 ring-emerald-300">
                {Array.from({ length: roundData.a + roundData.b }, (_, i) => {
                  const isGathered = gatheredIndices.includes(i);
                  return (
                    <button
                      key={`m-${i}`}
                      type="button"
                      onClick={(e) => handleGatherTap(i, e)}
                      className={`relative rounded-2xl p-1 transition-all active:scale-90 ${
                        isGathered ? 'bg-emerald-100 ring-2 ring-emerald-400' : 'bg-white/80'
                      }`}
                      aria-label={`Objeto ${i + 1}`}
                    >
                      <WorldObjectArt kind={roundData.objKind} size={miniObjSize} />
                      {isGathered && (
                        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-black text-white">
                          {gatheredIndices.indexOf(i) + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                <div className="lea-dock-tray flex max-w-[210px] flex-wrap justify-center gap-1.5 rounded-3xl p-2 sm:p-2.5 ring-2 ring-sky-300">
                  {Array.from({ length: roundData.a }, (_, i) => {
                    const isGathered = gatheredIndices.includes(i);
                    return (
                      <button
                        key={`a-${i}`}
                        type="button"
                        onClick={(e) => handleGatherTap(i, e)}
                        className={`relative rounded-2xl p-0.5 transition-transform active:scale-90 ${
                          isGathered ? 'scale-105 bg-emerald-100 ring-2 ring-emerald-400' : ''
                        }`}
                        aria-label={`Objeto ${i + 1}`}
                      >
                        <WorldObjectArt kind={roundData.objKind} size={miniObjSize} />
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleMergeGroups}
                  className="lea-btn-tactile flex h-12 items-center gap-1 rounded-full bg-gradient-to-b from-amber-300 to-orange-400 px-3.5 text-sm font-black text-amber-950 border-2 border-white"
                  aria-label="Juntar ambos grupos"
                >
                  <Sparkles className="h-4 w-4" />
                  Juntar
                </button>

                <div className="lea-dock-tray flex max-w-[210px] flex-wrap justify-center gap-1.5 rounded-3xl p-2 sm:p-2.5 ring-2 ring-amber-300">
                  {Array.from({ length: roundData.b }, (_, i) => {
                    const globalIdx = roundData.a + i;
                    const isGathered = gatheredIndices.includes(globalIdx);
                    return (
                      <button
                        key={`b-${i}`}
                        type="button"
                        onClick={(e) => handleGatherTap(globalIdx, e)}
                        className={`relative rounded-2xl p-0.5 transition-transform active:scale-90 ${
                          isGathered ? 'scale-105 bg-emerald-100 ring-2 ring-emerald-400' : ''
                        }`}
                        aria-label={`Objeto ${globalIdx + 1}`}
                      >
                        <WorldObjectArt kind={roundData.objKind} size={miniObjSize} />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Interactive Fly-Away Subtraction */}
        {showObjectHelp && isSub && (
          <div className="flex flex-col items-center gap-1.5">
            <span className="rounded-full bg-white/92 px-3.5 py-0.5 text-xs font-black text-orange-800 shadow border-2 border-orange-200">
              Quitados: {removedIndices.length} / {roundData.b}
            </span>
            <div className="lea-dock-tray flex max-w-md flex-wrap justify-center gap-2 rounded-3xl p-2.5 sm:p-3.5 ring-2 ring-orange-200">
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
                    className={`relative flex min-h-12 min-w-12 items-center justify-center rounded-2xl p-1 transition-all ${
                      flying
                        ? 'animate-lea-fly-away'
                        : removed
                          ? 'scale-75 bg-slate-200/50 opacity-30'
                          : 'bg-white/90 shadow-md hover:scale-108 active:scale-90'
                    }`}
                  >
                    <WorldObjectArt kind={roundData.objKind} size={miniObjSize} />
                    {removed && (
                      <span className="absolute inset-0 flex items-center justify-center text-2xl font-black text-rose-500">
                        ×
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Star-catching mode for sumStars & subStars */}
        {isStarMath && (
          <MagicalBubbleStage
            variant="star"
            reducedMotion={reducedMotion}
            disabled={locked}
            items={roundData.choices.map((n) => ({
              id: String(n),
              label: String(n),
              isCorrect: answerChosen === n,
              isWrong: wrongChoice === n,
              isHinted: scaffolding.showHint && n === roundData.target,
            }))}
            onSelect={(item, e) => handleAnswer(Number(item.id), e)}
          />
        )}
      </div>

      {/* Answer Buttons Dock (for visual addition/subtraction) */}
      {!isStarMath && (
        <div
          className={`lea-dock-tray flex shrink-0 flex-wrap items-center justify-center gap-2.5 rounded-3xl p-2.5 sm:p-3.5 ${
            fit.useTwoColumn ? 'w-[36%] max-w-[240px]' : 'w-full max-w-xl'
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
                className={`lea-tile-3d flex min-h-14 min-w-16 items-center justify-center rounded-2xl px-4 text-2xl font-black sm:min-h-18 sm:min-w-20 sm:text-4xl ${
                  isGood
                    ? '!bg-emerald-500 !text-white !border-emerald-300'
                    : isBad
                      ? 'animate-lea-shake !bg-rose-100 text-rose-800'
                      : isHint
                        ? 'animate-lea-hint !bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                        : 'text-slate-800'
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
};
