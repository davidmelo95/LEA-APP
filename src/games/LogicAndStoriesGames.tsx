import { DEFAULT_AIDS,visualHint,canRequestAid,extraAudio } from '../engine/learningAids';
import type { LearningAids } from '../types/lea';
import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Gauge, Volume2 } from 'lucide-react';
import { ILLUSTRATION_CATALOG } from '../art/illustrationCatalog';
import { EduIllustration } from '../art/EduIllustration';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { WORLDS } from '../data/worlds';
import { INTERACTIVE_STORIES, InteractiveStory } from '../data/stories';
import { pickMotivationalPhrase } from '../data/phrases';
import { audioEngine } from '../audio/audioEngine';
import { emitEffectFromEvent } from '../engine/effectsBus';
import { generateLogicRound, LogicRound, shuffle } from '../engine/exerciseGenerator';
import { getDynamicObjectSize, useViewportFit } from '../hooks/useViewportFit';
import { CompanionMood, ConcreteDifficulty, LogicKind, WorldId } from '../types/lea';
import { RoundOutcome } from './NumbersAndMathGames';

/* ===================== LÓGICA Y COGNICIÓN (ALL 11 MECHANICS, LIVING WORLD) ===================== */

interface LogicProps {
  worldId: WorldId;
  roundNumber: number;
  difficulty: ConcreteDifficulty;
  logicKindOverride?: LogicKind;
  hintSignal?: number;
  learningAids?:LearningAids;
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

const ShapeSvg: React.FC<{
  shape: 'circle' | 'square' | 'triangle' | 'star' | 'diamond' | 'hexagon';
  size?: number;
}> = ({ shape, size = 54 }) => {
  switch (shape) {
    case 'circle':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="32" r="24" fill="#38bdf8" stroke="#0284c7" strokeWidth="4" />
        </svg>
      );
    case 'square':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <rect x="10" y="10" width="44" height="44" rx="6" fill="#f472b6" stroke="#db2777" strokeWidth="4" />
        </svg>
      );
    case 'triangle':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <polygon points="32,8 56,54 8,54" fill="#4ade80" stroke="#16a34a" strokeWidth="4" strokeLinejoin="round" />
        </svg>
      );
    case 'star':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <polygon
            points="32,6 39,23 58,25 44,37 48,56 32,46 16,56 20,37 6,25 25,23"
            fill="#facc15"
            stroke="#ca8a04"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'diamond':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <polygon points="32,6 56,32 32,58 8,32" fill="#a78bfa" stroke="#7c3aed" strokeWidth="4" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <polygon
            points="32,6 54,19 54,45 32,58 10,45 10,19"
            fill="#fb923c"
            stroke="#ea580c"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

export const LogicGame: React.FC<LogicProps> = ({
  worldId,
  roundNumber,
  difficulty,
  logicKindOverride,
  hintSignal = 0,
  learningAids=DEFAULT_AIDS,
  onPromptChange,
  onCompanionMood,
  onRoundComplete,
  onAttemptLog,
}) => {
  const world = WORLDS[worldId];
  const fit = useViewportFit();
  const startTimeRef = useRef(Date.now());
  const roundCacheRef = useRef<Map<number, LogicRound>>(new Map());

  const [errors, setErrors] = useState(0);
  const [assisted, setAssisted] = useState(false);
  const [locked, setLocked] = useState(false);
  const [goodId, setGoodId] = useState<string | null>(null);
  const [badId, setBadId] = useState<string | null>(null);
  // Multi-tap state for `sequence` (ascending order)
  const [pickedSeqIds, setPickedSeqIds] = useState<string[]>([]);

  if (roundNumber === 1 && roundCacheRef.current.size > 1) {
    roundCacheRef.current.clear();
  }

  let round = roundCacheRef.current.get(roundNumber);
  if (!round) {
    round = generateLogicRound(difficulty, world.objects, logicKindOverride, Math.random, roundNumber);
    roundCacheRef.current.set(roundNumber, round);
  }

  useEffect(() => {
    startTimeRef.current = Date.now();
    setErrors(0);
    setAssisted(false);
    setLocked(false);
    setGoodId(null);
    setBadId(null);
    setPickedSeqIds([]);
    onCompanionMood('idle');
    onPromptChange(round!.promptText);
    const items = [{ text: round!.promptText }];
    audioEngine.setLastPrompt(items);
    audioEngine.playSequence(items);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roundNumber, worldId, logicKindOverride]);

  useEffect(() => {
    if (hintSignal > 0 && canRequestAid(learningAids)) {
      setAssisted(true);
      onCompanionMood('encourage');
      if(learningAids.audio!=='independent')audioEngine.playSequence([{ text: learningAids.visual==='minimal'?round!.promptText:'Mira con calma la opción que brilla de color dorado.' }]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hintSignal]);

  const showHint = visualHint(learningAids,errors,assisted);

  const completeRound = (id: string, e: React.MouseEvent<HTMLButtonElement>) => {
    const wasFirstTry = errors === 0;
    const wasAssisted = assisted || showHint;
    setLocked(true);
    setGoodId(id);
    onCompanionMood('celebrate');
    audioEngine.playSfx('ding');
    emitEffectFromEvent(e, 'celebrate', world.particleType);
    onAttemptLog(true, round!.itemId, wasFirstTry && !wasAssisted, undefined, wasAssisted);
    const p = pickMotivationalPhrase('acierto', true);
    audioEngine.playFeedbackSequence([{ clipFile: p.clipFile, text: p.text }]).then(() => {
      window.setTimeout(() => {
        onRoundComplete({
          itemId: round!.itemId,
          firstTry: wasFirstTry && !wasAssisted,
          assisted: wasAssisted,
          responseMs: Date.now() - startTimeRef.current,
        });
      }, 280);
    });
  };

  const failAttempt = (id: string, e: React.MouseEvent<HTMLButtonElement>) => {
    setErrors((prev) => prev + 1);
    setBadId(id);
    onCompanionMood('encourage');
    audioEngine.playSfx('wrong');
    emitEffectFromEvent(e, 'encourage', world.particleType);
    onAttemptLog(false, round!.itemId, false, id, false);
    const p = pickMotivationalPhrase('error', true);
    audioEngine.playSequence([{ clipFile: p.clipFile, text: p.text },...(extraAudio(learningAids,errors+1)?[{text:round!.promptText}]:[])]);
    window.setTimeout(() => setBadId(null), 460);
  };

  const judge = (id: string, isCorrect: boolean, e: React.MouseEvent<HTMLButtonElement>) => {
    if (locked) return;
    if (isCorrect) completeRound(id, e);
    else failAttempt(id, e);
  };

  /* 1. COMPARE */
  if (round.kind === 'compare' && round.leftGroup && round.middleGroup && round.rightGroup) {
    const maxCount = Math.max(round.leftGroup.count,round.middleGroup.count,round.rightGroup.count);
    const objSz = Math.min(fit.isLandscape?58:Math.max(24,(fit.width-66)/9),getDynamicObjectSize(fit,maxCount));
    return (
      <div
        className="lea-open-stage grid min-h-0 flex-1 grid-cols-3 items-center gap-2 overflow-hidden px-1 py-1 sm:gap-4 sm:px-3"
        data-game-stage="logica" data-logic-layout="compare"
        data-logic-kind="compare"
      >
        {[
          { id: 'left', group: round.leftGroup, win: round.correctSide === 'left' },
          { id: 'middle', group: round.middleGroup, win: round.correctSide === 'middle' },
          { id: 'right', group: round.rightGroup, win: round.correctSide === 'right' },
        ].map((g) => (
          <button
            key={g.id}
            type="button"
            data-answer-option={g.id}
            onClick={(e) => judge(g.id, g.win, e)}
            className={`lea-tile-3d flex h-full max-h-64 min-h-0 min-w-0 flex-wrap content-center items-center justify-center gap-1 rounded-3xl p-1.5 sm:p-3 ${
              goodId === g.id
                ? 'bg-emerald-400/95 ring-4 ring-emerald-200'
                : badId === g.id
                  ? 'animate-lea-shake bg-rose-100'
                  : showHint && g.win
                    ? 'animate-lea-hint bg-amber-100 ring-4 ring-amber-400'
                    : 'bg-white/88'
            }`}
          >
            {Array.from({ length: g.group.count }, (_, idx) => (
              <WorldObjectArt key={idx} kind={g.group.kind} size={objSz} />
            ))}
          </button>
        ))}
      </div>
    );
  }

  /* 2. PATTERN */
  if (round.kind === 'pattern' && round.sequence && round.patternOptions) {
    const seqSize = fit.isUltraCompactHeight ? 34 : fit.isCompactHeight ? 42 : 52;
    return (
      <div
        className={`lea-open-stage flex min-h-0 flex-1 overflow-hidden px-1 py-1 sm:px-3 ${
          fit.useTwoColumn
            ? 'flex-row items-center justify-around gap-3'
            : 'flex-col items-center justify-center gap-4'
        }`}
        data-game-stage="logica" data-logic-layout="pattern"
        data-logic-kind="pattern"
      >
        <div className="lea-podium flex flex-wrap items-center justify-center gap-2 rounded-3xl p-3 sm:p-4">
          {round.sequence.map((obj, idx) => (
            <div key={idx} className="rounded-2xl bg-white/95 p-1.5 shadow">
              <WorldObjectArt kind={obj} size={seqSize} />
            </div>
          ))}
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-dashed border-amber-400 bg-white/90 text-2xl font-extrabold text-amber-600 sm:h-16 sm:w-16">
            ?
          </div>
        </div>

        <div className="lea-dock-tray flex flex-wrap items-center justify-center gap-3 rounded-3xl p-2.5 sm:p-3">
          {round.patternOptions.map((obj) => {
            const isWin = obj === round.correctObject;
            return (
              <button
                key={obj}
                type="button"
                data-answer-option={obj}
                onClick={(e) => judge(obj, isWin, e)}
                className={`lea-tile-3d flex h-18 w-18 items-center justify-center rounded-3xl sm:h-24 sm:w-24 ${
                  goodId === obj
                    ? 'bg-emerald-500'
                    : badId === obj
                      ? 'animate-lea-shake bg-rose-100'
                      : showHint && isWin
                        ? 'animate-lea-hint bg-amber-100 ring-4 ring-amber-400'
                        : 'bg-white'
                }`}
              >
                <WorldObjectArt kind={obj} size={fit.isUltraCompactHeight ? 42 : 56} />
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* 3. ODD ONE OUT */
  if (round.kind === 'oddOne' && round.oddItems) {
    return (
      <div
        className="lea-open-stage grid min-h-0 flex-1 grid-cols-2 items-center gap-3 overflow-hidden px-1 py-1 sm:grid-cols-3 sm:px-3"
        data-game-stage="logica" data-logic-layout="oddOne"
        data-logic-kind="oddOne"
      >
        {round.oddItems.map((it) => (
          <button
            key={it.id}
            type="button"
            data-answer-option={it.id}
            onClick={(e) => judge(it.id, it.isOdd, e)}
            className={`lea-tile-3d flex h-full max-h-40 min-h-22 items-center justify-center rounded-3xl p-2 ${
              goodId === it.id
                ? 'bg-emerald-500'
                : badId === it.id
                  ? 'animate-lea-shake bg-rose-100'
                  : showHint && it.isOdd
                    ? 'animate-lea-hint bg-amber-100 ring-4 ring-amber-400'
                    : 'bg-white/90'
            }`}
          >
            <WorldObjectArt kind={it.kind} size={fit.isUltraCompactHeight ? 44 : 62} />
          </button>
        ))}
      </div>
    );
  }

  /* 4. SEQUENCE (SMALLEST TO LARGEST) */
  if (round.kind === 'sequence' && round.orderItems) {
    const nextExpected = [...round.orderItems].sort((a,b)=>a.value-b.value)[pickedSeqIds.length]?.value;
    const objSz = fit.isUltraCompactHeight ? 24 : 32;
    return (
      <div
        className="lea-open-stage flex min-h-0 flex-1 flex-col items-center justify-center gap-3 overflow-hidden px-1"
        data-game-stage="logica" data-logic-layout="sequence"
        data-logic-kind="sequence"
      >
        <div className="lea-podium rounded-full px-4 py-1 text-xs font-extrabold text-slate-800 sm:text-sm">
          Toca en orden: {pickedSeqIds.length} / {round.orderItems.length}
        </div>
        <div className="lea-order-grid grid w-full max-w-2xl grid-cols-2 gap-2.5 sm:grid-cols-4">
          {round.orderItems.map((it) => {
            const done = pickedSeqIds.includes(it.id);
            const isNext = it.value === nextExpected;
            return (
              <button
                key={it.id}
                type="button"
                disabled={done}
                data-answer-option={it.id}
                onClick={(e) => {
                  if (locked || done) return;
                  if (isNext) {
                    const nextPicked = [...pickedSeqIds, it.id];
                    setPickedSeqIds(nextPicked);
                    audioEngine.playSfx('pop');
                    emitEffectFromEvent(e, 'tap', world.particleType, { label: String(it.value) });
                    if (nextPicked.length === round!.orderItems!.length) {
                      completeRound(it.id, e);
                    }
                  } else {
                    failAttempt(it.id, e);
                  }
                }}
                className={`lea-tile-3d flex min-h-26 flex-wrap content-center items-center justify-center gap-1 rounded-3xl p-2.5 ${
                  done
                    ? 'bg-emerald-400/95 ring-2 ring-emerald-200'
                    : badId === it.id
                      ? 'animate-lea-shake bg-rose-100'
                      : showHint && isNext
                        ? 'animate-lea-hint bg-amber-100 ring-4 ring-amber-400'
                        : 'bg-white/92'
                }`}
              >
                {Array.from({ length: it.value }, (_, idx) => (
                  <WorldObjectArt key={idx} kind={it.worldObj ?? world.rewardObject} size={objSz} />
                ))}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* 5. CLASSIFY */
  if (round.kind === 'classify' && round.classifyOptions && round.categoryExamples) {
    return (
      <div
        className={`lea-open-stage flex min-h-0 flex-1 overflow-hidden px-1 ${
          fit.useTwoColumn
            ? 'flex-row items-center justify-around gap-3'
            : 'flex-col items-center justify-center gap-3'
        }`}
        data-game-stage="logica" data-logic-layout="classify"
        data-logic-kind="classify"
      >
        <div className="lea-podium flex flex-col items-center gap-1.5 rounded-3xl px-4 py-3">
          <span className="text-sm font-extrabold text-indigo-900">{round.categoryLabel}</span>
          <div className="flex items-center gap-3">
            {round.categoryExamples.map((art) => (
              <div key={art} className="flex flex-col items-center rounded-2xl bg-white p-1.5 shadow">
                <EduIllustration artKey={art} size={fit.isUltraCompactHeight ? 34 : 46} />
                <span className="lea-picture-label">{ILLUSTRATION_CATALOG[art]?.word}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="lea-dock-tray flex flex-wrap justify-center gap-2.5 rounded-3xl p-2.5">
          {round.classifyOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              data-answer-option={opt.id}
              onClick={(e) => judge(opt.id, opt.belongs, e)}
              className={`lea-tile-3d flex min-h-20 min-w-22 flex-col items-center justify-center gap-1 rounded-2xl p-2 sm:min-h-24 sm:min-w-26 ${
                goodId === opt.id
                  ? 'bg-emerald-500 text-white'
                  : badId === opt.id
                    ? 'animate-lea-shake bg-rose-100'
                    : showHint && opt.belongs
                      ? 'animate-lea-hint bg-amber-100 ring-4 ring-amber-400'
                      : 'bg-white'
              }`}
            >
              <EduIllustration artKey={opt.artKey} size={fit.isUltraCompactHeight ? 40 : 52} />
              <span className="text-xs font-extrabold">{opt.label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  /* 6. DIFFERENCES */
  if (round.kind === 'differences' && round.diffCards) {
    return (
      <div
        className="lea-open-stage grid min-h-0 flex-1 grid-cols-2 items-center gap-3 overflow-hidden px-1 sm:grid-cols-4"
        data-game-stage="logica" data-logic-layout="differences"
        data-logic-kind="differences"
      >
        {round.diffCards.map((c) => (
          <button
            key={c.id}
            type="button"
            data-answer-option={c.id}
            onClick={(e) => judge(c.id, c.isDifferent, e)}
            className={`lea-tile-3d relative flex flex-col h-full max-h-48 min-h-28 items-center justify-center rounded-3xl p-3 ${
              goodId === c.id
                ? 'bg-emerald-500'
                : badId === c.id
                  ? 'animate-lea-shake bg-rose-100'
                  : showHint && c.isDifferent
                    ? 'animate-lea-hint bg-amber-100 ring-4 ring-amber-400'
                    : 'bg-white/92'
            }`}
          >
            <EduIllustration artKey={c.baseArt} size={fit.isUltraCompactHeight ? 44 : 60} /><span className="lea-picture-label">{ILLUSTRATION_CATALOG[c.baseArt]?.word}</span>
            {c.extraArt && (
              <span className="absolute right-2.5 top-2.5 rounded-full bg-amber-100 p-1 shadow">
                <EduIllustration artKey={c.extraArt} size={26} />
              </span>
            )}
          </button>
        ))}
      </div>
    );
  }

  /* 7. HIDDEN OBJECTS */
  if (round.kind === 'hidden' && round.hiddenTarget && round.hiddenField) {
    return (
      <div
        className="lea-open-stage flex min-h-0 flex-1 flex-col items-center justify-center gap-2.5 overflow-hidden px-1"
        data-game-stage="logica" data-logic-layout="hidden"
        data-logic-kind="hidden"
      >
        <div className="lea-podium flex items-center gap-2.5 rounded-full px-4 py-1.5">
          <span className="text-xs font-extrabold text-slate-700 sm:text-sm">Busca:</span>
          <EduIllustration artKey={round.hiddenTarget.artKey} size={34} />
          <span className="text-sm font-extrabold text-indigo-900">{round.hiddenTarget.label}</span>
        </div>
        <div className="grid w-full max-w-2xl flex-1 grid-cols-3 items-center gap-2 sm:grid-cols-4">
          {round.hiddenField.map((cell) => (
            <button
              key={cell.id}
              type="button"
              data-answer-option={cell.id}
              onClick={(e) => judge(cell.id, cell.isTarget, e)}
              className={`lea-tile-3d flex flex-col h-full max-h-32 min-h-18 items-center justify-center rounded-2xl p-2 ${
                goodId === cell.id
                  ? 'bg-emerald-500'
                  : badId === cell.id
                    ? 'animate-lea-shake bg-rose-100'
                    : showHint && cell.isTarget
                      ? 'animate-lea-hint bg-amber-100 ring-4 ring-amber-400'
                      : 'bg-white/85'
              }`}
            >
              <EduIllustration artKey={cell.artKey} size={fit.isUltraCompactHeight ? 30 : 44} /><span className="lea-picture-label">{ILLUSTRATION_CATALOG[cell.artKey]?.word}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  /* 8. SHADOWS */
  if (round.kind === 'shadows' && round.shadowTarget && round.shadowOptions) {
    return (
      <div
        className={`lea-open-stage flex min-h-0 flex-1 overflow-hidden px-1 ${
          fit.useTwoColumn
            ? 'flex-row items-center justify-around gap-3'
            : 'flex-col items-center justify-center gap-3'
        }`}
        data-game-stage="logica" data-logic-layout="shadows"
        data-logic-kind="shadows"
      >
        <div className="lea-podium flex flex-col items-center justify-center rounded-3xl p-4 sm:p-6">
          <div style={{ filter: 'brightness(0) contrast(1.2)', opacity: 0.85 }}>
            <EduIllustration artKey={round.shadowTarget.artKey} size={fit.isUltraCompactHeight ? 64 : 88} />
          </div>
        </div>
        <div className="lea-dock-tray flex flex-wrap justify-center gap-2.5 rounded-3xl p-2.5">
          {round.shadowOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              data-answer-option={opt.id}
              onClick={(e) => judge(opt.id, opt.isCorrect, e)}
              className={`lea-tile-3d flex min-h-20 min-w-22 flex-col items-center justify-center gap-1 rounded-2xl p-2 sm:min-h-24 sm:min-w-24 ${
                goodId === opt.id
                  ? 'bg-emerald-500 text-white'
                  : badId === opt.id
                    ? 'animate-lea-shake bg-rose-100'
                    : showHint && opt.isCorrect
                      ? 'animate-lea-hint bg-amber-100 ring-4 ring-amber-400'
                      : 'bg-white'
              }`}
            >
              <EduIllustration artKey={opt.artKey} size={fit.isUltraCompactHeight ? 42 : 54} />
              <span className="text-xs font-extrabold">{opt.label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  /* 9. SHAPES */
  if (round.kind === 'shapes' && round.shapeTarget && round.shapeOptions) {
    return (
      <div
        className="lea-open-stage flex min-h-0 flex-1 flex-col items-center justify-center gap-4 overflow-hidden px-1"
        data-game-stage="logica" data-logic-layout="shapes"
        data-logic-kind="shapes"
      >
        <div className="lea-podium rounded-full px-5 py-1.5 text-lg font-extrabold capitalize text-indigo-900 sm:text-2xl">
          {round.shapeTarget.label}
        </div>
        <div className="lea-dock-tray flex flex-wrap justify-center gap-3 rounded-3xl p-3">
          {round.shapeOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              data-answer-option={opt.id}
              onClick={(e) => judge(opt.id, opt.isCorrect, e)}
              className={`lea-tile-3d flex h-22 w-22 items-center justify-center rounded-3xl sm:h-26 sm:w-26 ${
                goodId === opt.id
                  ? 'bg-emerald-400'
                  : badId === opt.id
                    ? 'animate-lea-shake bg-rose-100'
                    : showHint && opt.isCorrect
                      ? 'animate-lea-hint bg-amber-100 ring-4 ring-amber-400'
                      : 'bg-white'
              }`}
            >
              <ShapeSvg shape={opt.id} size={fit.isUltraCompactHeight ? 44 : 58} />
            </button>
          ))}
        </div>
      </div>
    );
  }

  /* 10. MAZE (VISUAL PATH TRACING) */
  if (round.kind === 'maze' && round.mazePaths && round.mazeGoalArt) {
    const winIndex = round.mazePaths.findIndex((p) => p.reachesGoal);
    const goalY = 30 + winIndex * 60;
    return (
      <div
        className="lea-open-stage flex min-h-0 flex-1 flex-col items-center justify-center gap-2 overflow-hidden px-1"
        data-game-stage="logica" data-logic-layout="maze"
        data-logic-kind="maze"
      >
        <div className="lea-podium flex w-full max-w-xl items-center justify-between gap-2 rounded-3xl p-3 sm:p-4">
          <div className="flex flex-col gap-2">
            {round.mazePaths.map((p) => (
              <button
                key={p.id}
                type="button"
                data-answer-option={p.id}
                onClick={(e) => judge(p.id, p.reachesGoal, e)}
                className={`lea-tile-3d flex min-h-12 items-center gap-2 rounded-2xl px-3 py-1.5 text-xs font-extrabold sm:text-sm ${
                  goodId === p.id
                    ? 'bg-emerald-500 text-white'
                    : badId === p.id
                      ? 'animate-lea-shake bg-rose-100'
                      : showHint && p.reachesGoal
                        ? 'animate-lea-hint bg-amber-100 ring-4 ring-amber-400'
                        : 'bg-white text-slate-800'
                }`}
              >
                <span className="h-4 w-4 rounded-full" style={{ background: p.color }} />
                <EduIllustration artKey={p.artKey} size={26} />
              </button>
            ))}
          </div>

          <svg viewBox="0 0 220 180" className="h-32 flex-1 sm:h-40" aria-hidden="true">
            {round.mazePaths.map((p, idx) => {
              const startY = 30 + idx * 60;
              const endY = p.reachesGoal ? goalY : idx === 0 ? 155 : 22;
              const midX = 80 + idx * 24;
              const turns=difficulty>=4?3:1;
              const bend=idx===1?20:idx===0?42:138;
              const d=turns===3?`M 8 ${startY} C 42 ${startY}, 48 ${bend}, 78 ${bend} S 112 ${180-bend}, 138 ${180-bend} S 173 ${endY}, ${p.reachesGoal?205:174} ${endY}`:`M 8 ${startY} C ${midX} ${startY}, ${midX-20} ${endY}, ${p.reachesGoal?205:174} ${endY}`;
              return (
                <g key={p.id}>
                  <path d={d} fill="none" stroke={p.color} strokeWidth="7" strokeLinecap="round" />
                  {!p.reachesGoal && (
                    <circle cx="174" cy={endY} r="6" fill="#94a3b8" />
                  )}
                </g>
              );
            })}
          </svg>

          <div className="flex flex-col items-center justify-center rounded-2xl bg-amber-50 p-2 shadow">
            <EduIllustration artKey={round.mazeGoalArt} size={fit.isUltraCompactHeight ? 42 : 56} />
          </div>
        </div>
      </div>
    );
  }

  /* 11. SOUND SEQUENCE */
  return (
    <div
      className="lea-open-stage flex min-h-0 flex-1 flex-col items-center justify-center gap-3 overflow-hidden px-1"
      data-game-stage="logica" data-logic-layout="soundSeq"
      data-logic-kind="soundSeq"
    >
      <button
        type="button"
        onClick={() => audioEngine.playSequence([{ text: round!.promptText }])}
        className="lea-btn-tactile flex min-h-12 items-center gap-2 rounded-full bg-amber-400 px-5 text-sm font-extrabold text-amber-950 shadow-lg"
      >
        <Volume2 className="h-5 w-5" />
        Escuchar el orden otra vez
      </button>

      <div className="lea-sound-sequence-options grid w-full max-w-2xl gap-2">
        {(round.soundSeqOptions ?? []).map((opt) => (
          <button
            key={opt.id}
            type="button"
            data-answer-option={opt.id}
            onClick={(e) => judge(opt.id, opt.isCorrect, e)}
            className={`lea-tile-3d flex min-h-18 items-center justify-center gap-2 rounded-3xl px-3.5 py-2.5 ${
              goodId === opt.id
                ? 'bg-emerald-500'
                : badId === opt.id
                  ? 'animate-lea-shake bg-rose-100'
                  : showHint && opt.isCorrect
                    ? 'animate-lea-hint bg-amber-100 ring-4 ring-amber-400'
                    : 'bg-white/95'
            }`}
          >
            {opt.items.map((it, idx) => (
              <div key={idx} className="flex items-center gap-1">
                <EduIllustration artKey={it.artKey} size={fit.isUltraCompactHeight ? 28 : 44} />
                {idx < opt.items.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                )}
              </div>
            ))}
          </button>
        ))}
      </div>
    </div>
  );
};

export const LogicPatternGame = LogicGame;

/* ===================== CUENTOS INTERACTIVOS (8 STORIES, SPOKEN QUESTIONS & WORD HIGHLIGHT) ===================== */

interface StoryProps {
  storyId?: string;
  learningAids?:LearningAids;
  hintSignal?:number;
  onPromptChange: (text: string) => void;
  onCompanionMood: (mood: CompanionMood) => void;
  onWorldChange?: (worldId: WorldId) => void;
  onStoryComplete: (stars: 1 | 2 | 3, accuracy: number, totalQuestions: number) => void;
  onAttemptLog?: (
    correct: boolean,
    itemId: string,
    firstTry: boolean,
    confusedWith?: string,
    assisted?: boolean,
  ) => void;
}

export const InteractiveStoriesGame: React.FC<StoryProps> = ({
  storyId,
  learningAids=DEFAULT_AIDS,
  hintSignal=0,
  onPromptChange,
  onCompanionMood,
  onWorldChange,
  onStoryComplete,
  onAttemptLog,
}) => {
  const fit = useViewportFit();
  const [selectedStory, setSelectedStory] = useState<InteractiveStory | null>(() =>
    storyId ? INTERACTIVE_STORIES.find((s) => s.id === storyId) ?? null : null,
  );
  const [pageIdx, setPageIdx] = useState(0);
  const [activeWordIdx, setActiveWordIdx] = useState<number | null>(null);
  const [slowMode, setSlowMode] = useState(learningAids.audio==='guided');
  const [questionAid,setQuestionAid]=useState(false);
  const [answeredQuestion, setAnsweredQuestion] = useState(false);
  const [wrongOptionId, setWrongOptionId] = useState<string | null>(null);
  const [questionErrorsOnPage, setQuestionErrorsOnPage] = useState(0);
  const storyStatsRef = useRef({ questionsTotal: 0, firstTryCorrect: 0, totalWrong: 0 });
  const questionOrderRef=useRef(new Map<string,NonNullable<InteractiveStory['pages'][number]['question']>['options']>());
  const highlightTimersRef = useRef<number[]>([]);

  const clearWordTimers = () => {
    highlightTimersRef.current.forEach((id) => window.clearTimeout(id));
    highlightTimersRef.current = [];
  };

  const narratePage = (page: InteractiveStory['pages'][number], isSlow: boolean) => {
    clearWordTimers();
    const rate = isSlow ? 0.78 : 1.0;
    const msPerWord = isSlow ? 520 : 340;
    if(learningAids.visual==='guided'||(learningAids.visual!=='minimal'&&isSlow))page.words.forEach((_, idx) => {
      const t = window.setTimeout(() => setActiveWordIdx(idx), idx * msPerWord);
      highlightTimersRef.current.push(t);
    });
    const clearT = window.setTimeout(() => setActiveWordIdx(null), page.words.length * msPerWord + 260);
    highlightTimersRef.current.push(clearT);

    // Speak BOTH the story text AND any choice or comprehension question prompt aloud!
    const items: { text: string; rateOverride?: number }[] = [{ text: page.fullText, rateOverride: rate }];
    if (page.choice) {
      items.push({ text: page.choice.prompt, rateOverride: rate });
    } else if (page.question) {
      items.push({ text: page.question.prompt, rateOverride: rate });
    }
    audioEngine.setLastPrompt(items);
    audioEngine.playSequence(items);
  };

  useEffect(() => {
    return () => clearWordTimers();
  }, []);

  useEffect(() => {
    if (!selectedStory) {
      onPromptChange('Elige un cuento mágico para escuchar, leer y vivir la aventura.');
      audioEngine.setLastPrompt([{ text: '¡Hola! Elige un juego para aprender y divertirte.',clipFile:'hello.mp3' }]);
    } else {
      const page = selectedStory.pages[pageIdx];
      onWorldChange?.(selectedStory.worldId);
      onPromptChange(`Cuento: ${selectedStory.title}`);
      setAnsweredQuestion(false);
      setWrongOptionId(null);
      setQuestionErrorsOnPage(0);
      setQuestionAid(false);
      narratePage(page, slowMode);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedStory, pageIdx]);

  useEffect(()=>{
    if(hintSignal>0&&selectedStory&&canRequestAid(learningAids)){
      setQuestionAid(true);
      if(learningAids.audio!=='independent')narratePage(selectedStory.pages[pageIdx],true);
    }
  },[hintSignal]);

  if (!selectedStory) {
    return (
      <div
        className="lea-open-stage grid min-h-0 flex-1 grid-cols-1 gap-2.5 overflow-y-auto px-1 py-1 sm:grid-cols-2 lg:grid-cols-4"
        data-game-stage="cuentos-menu"
      >
        {INTERACTIVE_STORIES.map((st) => (
          <button
            key={st.id}
            type="button"
            onClick={(e) => {
              audioEngine.playSfx('pop');
              emitEffectFromEvent(e, 'tap', WORLDS[st.worldId].particleType);
              storyStatsRef.current = { questionsTotal: 0, firstTryCorrect: 0, totalWrong: 0 };
              setSelectedStory(st);
              setPageIdx(0);
            }}
            className="lea-tile-3d flex items-center gap-3 rounded-3xl bg-white/92 p-3 text-left"
          >
            <div className="flex h-15 w-15 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 to-pink-100">
              <EduIllustration artKey={st.coverArt} size={46} />
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-base font-extrabold text-slate-800">{st.title}</h3>
              <p className="text-xs font-semibold text-slate-500">{st.subtitle}</p>
            </div>
          </button>
        ))}
      </div>
    );
  }

  const page = selectedStory.pages[pageIdx];
  const questionKey=selectedStory.id+'_'+page.id;
  if(page.question&&!questionOrderRef.current.has(questionKey))questionOrderRef.current.set(questionKey,shuffle(page.question.options));
  const questionOptions=questionOrderRef.current.get(questionKey)??[];
  const isLast = pageIdx === selectedStory.pages.length - 1;
  const worldParticle = WORLDS[selectedStory.worldId].particleType;

  return (
    <div
      className={`lea-open-stage flex min-h-0 flex-1 overflow-hidden px-1 py-0.5 sm:px-3 ${
        fit.useTwoColumn
          ? 'flex-row items-center justify-between gap-3'
          : 'flex-col items-center justify-between gap-2'
      }`}
      data-game-stage="cuentos"
    >
      {/* Story Illustration & Word-by-Word Interactive Text */}
      <div className="lea-story-page lea-podium flex min-h-0 min-w-0 flex-1 flex-col items-center justify-center gap-2 rounded-3xl p-3 sm:p-4">
        <div className="lea-story-art flex flex-wrap items-center justify-center gap-3">
          {page.artKeys.map((k, idx) => (
            <div key={idx} className="flex flex-col items-center rounded-2xl bg-white/95 p-1.5 shadow">
              <EduIllustration artKey={k} size={fit.isUltraCompactHeight ? 36 : 52} /><span className="lea-picture-label">{ILLUSTRATION_CATALOG[k]?.word}</span>
            </div>
          ))}
        </div>

        <div className="lea-story-words flex min-w-0 flex-wrap items-center justify-center gap-1.5">
          {page.words.map((w, idx) => (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                setActiveWordIdx(idx);
                audioEngine.playSfx('pop');
                emitEffectFromEvent(e, 'tap', worldParticle);
                audioEngine.playImmediateClip({
                  text: w.replace(/[.,]/g, ''),
                  contentType: 'word',
                  rateOverride: slowMode ? 0.78 : 1.0,
                });
                window.setTimeout(() => setActiveWordIdx(null), 500);
              }}
              className={`min-h-10 rounded-xl px-2.5 py-1 font-extrabold transition-all ${
                fit.isUltraCompactHeight ? 'text-base' : 'text-lg sm:text-2xl'
              } ${
                activeWordIdx === idx
                  ? 'scale-105 bg-amber-400 text-amber-950 shadow'
                  : 'bg-white/95 text-slate-800 hover:bg-sky-50'
              }`}
            >
              {w}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => narratePage(page, slowMode)}
            className="lea-btn-tactile flex min-h-11 items-center gap-1.5 rounded-full bg-amber-400 px-4 text-xs font-extrabold text-amber-950 sm:text-sm"
          >
            <Volume2 className="h-4 w-4" />
            Leer página
          </button>
          <button
            type="button"
            onClick={() => {
              const nextSlow = !slowMode;
              setSlowMode(nextSlow);
              narratePage(page, nextSlow);
            }}
            className={`lea-btn-tactile flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-xs font-extrabold sm:text-sm ${
              slowMode ? 'bg-indigo-600 text-white' : 'bg-white/95 text-indigo-800'
            }`}
          >
            <Gauge className="h-4 w-4" />
            {slowMode ? 'Velocidad: Lenta' : 'Velocidad: Normal'}
          </button>
        </div>
      </div>

      {/* Interactive Branching Choice, Spoken Comprehension Question, or Next Page */}
      <div
        className={`lea-story-actions lea-dock-tray flex shrink-0 min-w-0 flex-col items-center justify-center gap-2 rounded-3xl p-3 ${
          fit.useTwoColumn ? 'w-[44%] max-w-[290px]' : 'w-full'
        }`}
      >
        {page.choice ? (
          <>
            <button
              type="button"
              onClick={() => audioEngine.playSequence([{ text: page.choice!.prompt }])}
              className="flex items-center gap-1.5 text-center text-sm font-extrabold text-purple-900"
            >
              <Volume2 className="h-4 w-4 shrink-0 text-purple-600" />
              <span>{page.choice.prompt}</span>
            </button>
            <div className="flex flex-wrap justify-center gap-2">
              {page.choice.options.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  data-answer-option={opt.label}
                  onClick={(e) => {
                    onCompanionMood('celebrate');
                    audioEngine.playSfx('sparkle');
                    emitEffectFromEvent(e, 'success', worldParticle);
                    // Free narrative choice: does NOT inflate or distort comprehension accuracy!
                    audioEngine.playFeedbackSequence([{ text: opt.spokenFeedback }]).then(() => {
                      setPageIdx(opt.nextPageIndex);
                    });
                  }}
                  className="lea-tile-3d flex min-h-12 flex-col items-center gap-1 rounded-2xl bg-white px-3 py-2 text-sm font-extrabold text-purple-900"
                >
                  <EduIllustration artKey={opt.artKey} size={32} />
                  <span className="lea-picture-label">{ILLUSTRATION_CATALOG[opt.artKey]?.word ?? opt.label}</span>{ILLUSTRATION_CATALOG[opt.artKey]?.word?.toLowerCase()!==opt.label.toLowerCase()&&<span className="text-xs leading-tight text-center">{opt.label}</span>}
                </button>
              ))}
            </div>
          </>
        ) : page.question && !answeredQuestion ? (
          <>
            <button
              type="button"
              onClick={() => audioEngine.playSequence([{ text: page.question!.prompt }])}
              className="flex items-center gap-1.5 text-center text-sm font-extrabold text-teal-950"
            >
              <Volume2 className="h-4 w-4 shrink-0 text-teal-600" />
              <span>{page.question.prompt}</span>
            </button>
            <div className="flex flex-wrap justify-center gap-2">
              {questionOptions.map((opt) => {
                const isBad = wrongOptionId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    data-answer-option={opt.id}
                    onClick={(e) => {
                      if (opt.correct) {
                        const wasAssisted=questionAid||visualHint(learningAids,questionErrorsOnPage);
                        const wasFirstTry = questionErrorsOnPage === 0&&!wasAssisted;
                        storyStatsRef.current.questionsTotal += 1;
                        if (wasFirstTry) storyStatsRef.current.firstTryCorrect += 1;
                        onAttemptLog?.(true, page.question!.id, wasFirstTry, undefined, wasAssisted);
                        setAnsweredQuestion(true);
                        onCompanionMood('celebrate');
                        audioEngine.playSfx('ding');
                        emitEffectFromEvent(e, 'celebrate', worldParticle);
                        const p = pickMotivationalPhrase(wasFirstTry ? 'acierto' : 'reintento', true);
                        audioEngine.playSequence([{ clipFile: p.clipFile, text: p.text }]);
                      } else {
                        setQuestionErrorsOnPage((prev) => prev + 1);
                        storyStatsRef.current.totalWrong += 1;
                        setWrongOptionId(opt.id);
                        onAttemptLog?.(false, page.question!.id, false, opt.id, false);
                        onCompanionMood('encourage');
                        audioEngine.playSfx('wrong');
                        emitEffectFromEvent(e, 'encourage', worldParticle);
                        const p = pickMotivationalPhrase('error', true);
                        audioEngine.playSequence([{ clipFile: p.clipFile, text: p.text },...(extraAudio(learningAids,questionErrorsOnPage+1)?[{text:page.question!.prompt}]:[])]);
                        window.setTimeout(() => setWrongOptionId(null), 500);
                      }
                    }}
                    className={`lea-tile-3d flex min-h-12 flex-col items-center gap-1 rounded-2xl px-3 py-2 text-sm font-extrabold ${
                      isBad
                        ? 'animate-lea-shake bg-rose-100 text-rose-800'
                        : opt.correct&&visualHint(learningAids,questionErrorsOnPage,questionAid)?'bg-amber-100 ring-4 ring-amber-400 text-slate-900':'bg-white text-teal-900'
                    }`}
                  >
                    <EduIllustration artKey={opt.artKey} size={32} />
                    <span className="lea-picture-label">{ILLUSTRATION_CATALOG[opt.artKey]?.word ?? opt.label}</span>{ILLUSTRATION_CATALOG[opt.artKey]?.word?.toLowerCase()!==opt.label.toLowerCase()&&<span className="text-xs leading-tight text-center">{opt.label}</span>}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <button
            type="button"
            data-answer-option="story_next"
            onClick={(e) => {
              audioEngine.playSfx('pop');
              emitEffectFromEvent(e, 'tap', worldParticle);
              if (isLast) {
                const { questionsTotal, firstTryCorrect } = storyStatsRef.current;
                const accuracy =
                  questionsTotal > 0 ? Math.round((firstTryCorrect / questionsTotal) * 100) : 0;
                const stars: 1 | 2 | 3 = accuracy >= 80 ? 3 : accuracy >= 50 ? 2 : 1;
                onStoryComplete(stars, accuracy, questionsTotal);
              } else {
                setPageIdx((i) => i + 1);
              }
            }}
            className="lea-btn-tactile flex min-h-13 items-center gap-2 rounded-2xl bg-emerald-500 px-6 text-base font-extrabold text-white shadow-lg"
          >
            {isLast ? 'Terminar cuento' : 'Siguiente página'}
            <ArrowRight className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  );
};

export const InteractiveStoryGame = InteractiveStoriesGame;
