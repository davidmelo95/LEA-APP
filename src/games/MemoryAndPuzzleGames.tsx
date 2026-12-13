import React, { useEffect, useMemo, useRef, useState } from 'react';
import { EduIllustration } from '../art/EduIllustration';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { ALPHABET, CORE_SYLLABLES, numberClip, numberToSpanish } from '../data/curriculum';
import { WORLDS } from '../data/worlds';
import { pickMotivationalPhrase } from '../data/phrases';
import { audioEngine } from '../audio/audioEngine';
import { emitEffectFromEvent } from '../engine/effectsBus';
import { shuffle } from '../engine/exerciseGenerator';
import { useViewportFit } from '../hooks/useViewportFit';
import { CompanionMood, ConcreteDifficulty, WorldId, WorldObjectKind } from '../types/lea';

/* ===================== MEMORAMA EDUCATIVO (ZERO-SCROLL DYNAMIC GRID) ===================== */
import { MemoryVariant as EngineMemoryVariant } from '../engine/exerciseGenerator';

export type MemoryVariant = EngineMemoryVariant | 'visual' | 'numbers' | 'letters' | 'syllables';

interface MemoryCard {
  uid: string;
  pairId: string;
  label: string;
  sublabel?: string;
  artKey?: string;
  worldObj?: WorldObjectKind;
  spoken: string;
  clipFile?: string;
}

interface MemoryProps {
  variant: MemoryVariant;
  worldId: WorldId;
  difficulty: ConcreteDifficulty;
  memoryPairsOverride?: number;
  hintSignal?: number;
  onPromptChange: (text: string) => void;
  onCompanionMood: (mood: CompanionMood) => void;
  onSessionDone?: (stats: { pairs: number; attempts: number; wrongFlips: number; usedHint: boolean }) => void;
  onGameComplete?: (stars: 1 | 2 | 3, accuracy: number, totalItems: number) => void;
  onAttemptLog?: (
    correct: boolean,
    itemId: string,
    firstTry: boolean,
    confusedWith?: string,
    assisted?: boolean,
  ) => void;
}

export const MemoryGame: React.FC<MemoryProps> = ({
  variant,
  worldId,
  difficulty,
  memoryPairsOverride,
  hintSignal = 0,
  onPromptChange,
  onCompanionMood,
  onSessionDone,
  onGameComplete,
  onAttemptLog,
}) => {
  const world = WORLDS[worldId];
  const fit = useViewportFit();
  const pairCount = memoryPairsOverride ?? (difficulty <= 1 ? 3 : difficulty === 2 ? 4 : difficulty === 3 ? 6 : 8);

  const normalizedVariant: 'visual' | 'numbers' | 'letters' | 'syllables' =
    variant === 'objetos'
      ? 'visual'
      : variant === 'numero_cantidad' || variant === 'sumas'
        ? 'numbers'
        : variant === 'letras' || variant === 'mayus_minus'
          ? 'letters'
          : variant;

  const cards = useMemo<MemoryCard[]>(() => {
    const pairs: MemoryCard[] = [];

    if (normalizedVariant === 'visual') {
      const objs = shuffle([...world.objects, ...world.objects.slice(0, 3)]).slice(0, pairCount);
      objs.forEach((obj, idx) => {
        const pairId = `obj-${idx}-${obj}`;
        pairs.push(
          { uid: `${pairId}-a`, pairId, label: '', worldObj: obj, spoken: 'pareja encontrada' },
          { uid: `${pairId}-b`, pairId, label: '', worldObj: obj, spoken: 'pareja encontrada' },
        );
      });
    } else if (normalizedVariant === 'numbers') {
      const nums = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, pairCount);
      nums.forEach((n) => {
        const pairId = `num-${n}`;
        pairs.push(
          {
            uid: `${pairId}-a`,
            pairId,
            label: String(n),
            spoken: numberToSpanish(n),
            clipFile: numberClip(n),
          },
          {
            uid: `${pairId}-b`,
            pairId,
            label: `${n}`,
            sublabel: '●'.repeat(Math.min(5, n)) + (n > 5 ? '+' : ''),
            spoken: numberToSpanish(n),
            clipFile: numberClip(n),
          },
        );
      });
    } else if (normalizedVariant === 'letters') {
      const picks = shuffle(ALPHABET.slice(0, 14)).slice(0, pairCount);
      picks.forEach((a) => {
        const pairId = `abc-${a.key}`;
        pairs.push(
          { uid: `${pairId}-a`, pairId, label: a.letter, spoken: `${a.letter} de ${a.word}`, clipFile: a.clipAbc },
          { uid: `${pairId}-b`, pairId, label: a.lower, artKey: a.artKey, spoken: a.word, clipFile: a.clipAbc },
        );
      });
    } else {
      const picks = shuffle(CORE_SYLLABLES).slice(0, pairCount);
      picks.forEach((s) => {
        const pairId = `sil-${s.syllable}`;
        pairs.push(
          { uid: `${pairId}-a`, pairId, label: s.syllable, spoken: s.syllable, clipFile: s.clipFile },
          { uid: `${pairId}-b`, pairId, label: s.word, artKey: s.artKey, spoken: s.word, clipFile: s.clipFile },
        );
      });
    }
    return shuffle(pairs);
  }, [variant, worldId, pairCount, world.objects]);

  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [wrongFlips, setWrongFlips] = useState(0);
  const [usedHint, setUsedHint] = useState(false);
  const [locked, setLocked] = useState(false);
  const [hintPairId, setHintPairId] = useState<string | null>(null);
  const missedPairsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    setFlipped([]);
    setMatched([]);
    setAttempts(0);
    setWrongFlips(0);
    setUsedHint(false);
    setLocked(false);
    setHintPairId(null);
    missedPairsRef.current = new Set();
    onPromptChange('Voltea dos tarjetas y encuentra todas las parejas mágicas.');
    const items = [{ clipFile: 'inst_memory.mp3', text: 'Voltea dos tarjetas y encuentra todas las parejas.' }];
    audioEngine.setLastPrompt(items);
    audioEngine.playSequence(items);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cards]);

  useEffect(() => {
    if (hintSignal > 0) {
      setUsedHint(true);
      const remaining = cards.find((c) => !matched.includes(c.pairId));
      if (remaining) {
        setHintPairId(remaining.pairId);
        onCompanionMood('encourage');
        window.setTimeout(() => setHintPairId(null), 1900);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hintSignal]);

  const handleCardClick = (card: MemoryCard, e: React.MouseEvent<HTMLButtonElement>) => {
    if (locked || flipped.includes(card.uid) || matched.includes(card.pairId)) return;
    audioEngine.playSfx('flip');
    emitEffectFromEvent(e, 'tap', world.particleType);
    const nextFlipped = [...flipped, card.uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setLocked(true);
      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);
      const first = cards.find((c) => c.uid === nextFlipped[0])!;
      const second = card;

      if (first.pairId === second.pairId) {
        const nextMatched = [...matched, first.pairId];
        setMatched(nextMatched);
        onCompanionMood('celebrate');
        audioEngine.playSfx('ding');
        emitEffectFromEvent(e, 'celebrate', world.particleType);
        const wasFirstTry = !missedPairsRef.current.has(first.pairId) && hintPairId !== first.pairId;
        onAttemptLog?.(true, first.pairId, wasFirstTry, undefined, hintPairId === first.pairId);
        if (card.clipFile) {
          audioEngine.playImmediateClip({ clipFile: card.clipFile, text: card.spoken });
        }

        window.setTimeout(() => {
          setFlipped([]);
          setLocked(false);
          if (nextMatched.length === pairCount) {
            const p = pickMotivationalPhrase('finNivel', true);
            audioEngine.playSfx('fanfare');
            audioEngine.playSequence([{ clipFile: p.clipFile, text: p.text }]);
            onSessionDone?.({ pairs: pairCount, attempts: nextAttempts, wrongFlips, usedHint });
            const acc = Math.max(25, Math.min(100, Math.round((pairCount / Math.max(pairCount, nextAttempts)) * 100)));
            const stars: 1 | 2 | 3 = acc >= 80 && !usedHint ? 3 : acc >= 55 ? 2 : 1;
            onGameComplete?.(stars, acc, pairCount);
          }
        }, 420);
      } else {
        const nextWrong = wrongFlips + 1;
        setWrongFlips(nextWrong);
        missedPairsRef.current.add(first.pairId);
        missedPairsRef.current.add(second.pairId);
        onCompanionMood('encourage');
        onAttemptLog?.(false, first.pairId, false, second.pairId, false);
        window.setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 720);
      }
    }
  };

  // Optimal grid columns & rows for zero-scroll fit on every viewport!
  const totalCards = cards.length;
  let cols = 4;
  if (fit.isLandscape) {
    cols = totalCards <= 6 ? 3 : totalCards <= 8 ? 4 : totalCards <= 12 ? 4 : 4;
    if (fit.width >= 600 && totalCards >= 12) cols = totalCards === 12 ? 6 : 8;
    if (fit.width >= 600 && totalCards === 6) cols = 6;
  } else {
    cols = totalCards <= 6 ? 3 : totalCards <= 8 ? 4 : totalCards <= 12 ? 3 : 4;
  }
  const rows = Math.ceil(totalCards / cols);
  const iconSize = fit.isUltraCompactHeight ? 30 : rows >= 4 ? 34 : 44;

  return (
    <div
      className="lea-glass-stage flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden rounded-3xl p-2.5 sm:p-4"
      data-game-stage="memorama"
    >
      <div className="flex shrink-0 items-center justify-between text-xs font-extrabold text-slate-600 sm:text-sm">
        <span>
          Parejas: {matched.length} / {pairCount}
        </span>
        <span>Intentos: {attempts}</span>
      </div>

      <div
        className="grid min-h-0 flex-1 gap-1.5 sm:gap-2.5"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
        }}
      >
        {cards.map((card) => {
          const isOpen = flipped.includes(card.uid) || matched.includes(card.pairId);
          const isMatched = matched.includes(card.pairId);
          const isHint = hintPairId === card.pairId && !isOpen;
          return (
            <button
              key={card.uid}
              type="button"
              data-answer-option={card.pairId}
              onClick={(e) => handleCardClick(card, e)}
              aria-label={isOpen ? `Tarjeta abierta ${card.spoken}` : 'Tarjeta volteada'}
              className={`lea-flip-scene min-h-12 w-full rounded-2xl focus:outline-none ${
                isHint ? 'animate-lea-hint rounded-2xl ring-4 ring-amber-400' : ''
              }`}
            >
              <div className={`lea-flip-card relative h-full w-full ${isOpen ? 'is-flipped' : ''}`}>
                {/* Card Back */}
                <div
                  className="lea-flip-face absolute inset-0 flex items-center justify-center rounded-2xl border-2 border-white shadow-md"
                  style={{
                    background: `linear-gradient(135deg, ${world.palette.accent}, ${world.palette.secondary})`,
                  }}
                >
                  <WorldObjectArt kind={world.rewardObject} size={Math.max(26, iconSize - 6)} />
                </div>

                {/* Card Front */}
                <div
                  className={`lea-flip-face lea-flip-back absolute inset-0 flex flex-col items-center justify-center gap-0.5 rounded-2xl border-2 p-1 text-center shadow-md ${
                    isMatched
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-300'
                      : 'border-sky-100 bg-white text-slate-800'
                  }`}
                >
                  {card.worldObj && <WorldObjectArt kind={card.worldObj} size={iconSize} />}
                  {card.artKey && <EduIllustration artKey={card.artKey} size={iconSize} />}
                  {card.label && (
                    <span
                      className={`font-extrabold leading-none ${
                        card.artKey ? 'text-xs sm:text-sm' : 'text-2xl sm:text-3xl'
                      }`}
                    >
                      {card.label}
                    </span>
                  )}
                  {card.sublabel && (
                    <span className="text-[10px] tracking-widest text-amber-500 sm:text-xs">
                      {card.sublabel}
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const MemoryMatchGame = MemoryGame;

/* ===================== ROMPECABEZAS TEMÁTICO (ZERO-SCROLL ADAPTIVE) ===================== */
interface PuzzleProps {
  worldId: WorldId;
  difficulty: ConcreteDifficulty;
  hintSignal?: number;
  onPromptChange: (text: string) => void;
  onCompanionMood: (mood: CompanionMood) => void;
  onSessionDone?: (stats: { pieces: number; mistakes: number; usedHint: boolean }) => void;
  onGameComplete?: (stars: 1 | 2 | 3, accuracy: number, totalItems: number) => void;
  onAttemptLog?: (
    correct: boolean,
    itemId: string,
    firstTry: boolean,
    confusedWith?: string,
    assisted?: boolean,
  ) => void;
}

export const PuzzleGame: React.FC<PuzzleProps> = ({
  worldId,
  difficulty,
  hintSignal = 0,
  onPromptChange,
  onCompanionMood,
  onSessionDone,
  onGameComplete,
  onAttemptLog,
}) => {
  const world = WORLDS[worldId];
  const fit = useViewportFit();
  const cols = difficulty <= 2 ? 2 : 3;
  const rows = difficulty <= 1 ? 2 : difficulty === 2 ? 2 : difficulty === 3 ? 2 : 3;
  const total = cols * rows;

  const pieceObjects = useMemo<WorldObjectKind[]>(
    () => Array.from({ length: total }, (_, idx) => world.objects[idx % world.objects.length]),
    [total, world.objects],
  );

  const [trayPieces, setTrayPieces] = useState<number[]>(() =>
    shuffle(Array.from({ length: total }, (_, i) => i)),
  );
  const [placed, setPlaced] = useState<(number | null)[]>(() => Array(total).fill(null));
  const [selectedPiece, setSelectedPiece] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [usedHint, setUsedHint] = useState(false);
  const [wrongSlot, setWrongSlot] = useState<number | null>(null);
  const [hintSlot, setHintSlot] = useState<number | null>(null);
  const [justSnappedSlot, setJustSnappedSlot] = useState<number | null>(null);
  const missedPiecesRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    const initial = shuffle(Array.from({ length: total }, (_, i) => i));
    setTrayPieces(initial);
    setPlaced(Array(total).fill(null));
    setSelectedPiece(initial[0] ?? null);
    setMistakes(0);
    setUsedHint(false);
    setHintSlot(null);
    missedPiecesRef.current = new Set();
    onPromptChange(`Arma el rompecabezas: ${world.puzzleTitle}.`);
    const items = [
      {
        clipFile: 'inst_puzzle.mp3',
        text: 'Toca una pieza y luego toca su lugar en el tablero para armar el rompecabezas.',
      },
    ];
    audioEngine.setLastPrompt(items);
    audioEngine.playSequence(items);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [worldId, total]);

  useEffect(() => {
    if (hintSignal > 0 && selectedPiece !== null) {
      setUsedHint(true);
      setHintSlot(selectedPiece);
      onCompanionMood('encourage');
      window.setTimeout(() => setHintSlot(null), 2000);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hintSignal, selectedPiece]);

  const placeInSlot = (slotIdx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (selectedPiece === null || placed[slotIdx] !== null) return;
    if (selectedPiece === slotIdx) {
      const nextPlaced = [...placed];
      nextPlaced[slotIdx] = selectedPiece;
      const nextTray = trayPieces.filter((p) => p !== selectedPiece);
      setPlaced(nextPlaced);
      setTrayPieces(nextTray);
      setSelectedPiece(nextTray[0] ?? null);
      setJustSnappedSlot(slotIdx);
      window.setTimeout(() => setJustSnappedSlot(null), 350);

      audioEngine.playSfx('snap');
      emitEffectFromEvent(e, 'snap', world.particleType, { label: `#${slotIdx + 1}` });
      onCompanionMood('celebrate');
      const wasFirstTry = !missedPiecesRef.current.has(slotIdx) && hintSlot !== slotIdx;
      onAttemptLog?.(true, `puzzle_${worldId}_${slotIdx + 1}`, wasFirstTry, undefined, hintSlot === slotIdx);

      if (nextTray.length === 0) {
        const p = pickMotivationalPhrase('finNivel', true);
        audioEngine.playSfx('fanfare');
        emitEffectFromEvent(e, 'celebrate', world.particleType);
        audioEngine.playSequence([{ clipFile: p.clipFile, text: p.text }]);
        window.setTimeout(() => {
          onSessionDone?.({ pieces: total, mistakes, usedHint });
          const acc = Math.max(25, Math.min(100, Math.round((total / Math.max(total, total + mistakes)) * 100)));
          const stars: 1 | 2 | 3 = acc >= 80 && !usedHint ? 3 : acc >= 55 ? 2 : 1;
          onGameComplete?.(stars, acc, total);
        }, 450);
      }
    } else {
      setMistakes((m) => m + 1);
      missedPiecesRef.current.add(selectedPiece);
      setWrongSlot(slotIdx);
      onCompanionMood('encourage');
      audioEngine.playSfx('wrong');
      emitEffectFromEvent(e, 'encourage', world.particleType);
      onAttemptLog?.(false, `puzzle_${worldId}_${selectedPiece + 1}`, false, `slot_${slotIdx + 1}`, false);
      window.setTimeout(() => setWrongSlot(null), 420);
    }
  };

  const renderPieceVisual = (idx: number, compactSize: boolean) => {
    const row = Math.floor(idx / cols);
    const col = idx % cols;
    const hueShift = (idx * 35) % 140;
    const size = compactSize ? (fit.isUltraCompactHeight ? 28 : 34) : fit.isUltraCompactHeight ? 34 : 46;
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center rounded-xl p-1"
        style={{
          background: `linear-gradient(135deg, ${world.palette.skyTop}, ${world.palette.skyBottom})`,
          filter: `hue-rotate(${hueShift * 0.14}deg)`,
        }}
      >
        <WorldObjectArt kind={pieceObjects[idx]} size={size} />
        <span className="mt-0.5 rounded-full bg-white/90 px-2 text-[11px] font-extrabold text-slate-700">
          {row * cols + col + 1}
        </span>
      </div>
    );
  };

  return (
    <div
      className={`lea-glass-stage flex min-h-0 flex-1 overflow-hidden rounded-3xl p-2.5 sm:p-4 ${
        fit.useTwoColumn ? 'flex-row items-stretch gap-3' : 'flex-col items-stretch justify-between gap-2.5'
      }`}
      data-game-stage="rompecabezas"
    >
      {/* Puzzle Board */}
      <div
        className="grid min-h-0 flex-1 gap-1.5 rounded-2xl p-2 shadow-inner sm:gap-2 sm:p-3"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
          background: `linear-gradient(180deg, ${world.palette.badgeBg}, rgba(255,255,255,0.85))`,
        }}
      >
        {placed.map((pieceIdx, slotIdx) => {
          const isHint = hintSlot === slotIdx;
          const isBad = wrongSlot === slotIdx;
          const isSnapped = justSnappedSlot === slotIdx;
          return (
            <button
              key={slotIdx}
              type="button"
              data-answer-option={`slot_${slotIdx + 1}`}
              onClick={(e) => placeInSlot(slotIdx, e)}
              aria-label={`Espacio ${slotIdx + 1} del rompecabezas`}
              className={`flex min-h-12 items-center justify-center rounded-xl border-2 transition-all ${
                pieceIdx !== null
                  ? `border-emerald-400 bg-white p-0.5 shadow ${isSnapped ? 'animate-lea-snap' : ''}`
                  : isBad
                    ? 'animate-lea-shake border-rose-400 bg-rose-50'
                    : isHint
                      ? 'animate-lea-hint border-amber-400 bg-amber-50 ring-4 ring-amber-300'
                      : 'border-dashed border-slate-300 bg-white/75 hover:border-sky-400'
              }`}
            >
              {pieceIdx !== null ? (
                renderPieceVisual(pieceIdx, false)
              ) : (
                <div className="flex flex-col items-center gap-0.5 opacity-45">
                  <WorldObjectArt kind={pieceObjects[slotIdx]} size={fit.isUltraCompactHeight ? 24 : 30} />
                  <span className="text-sm font-extrabold text-slate-600">{slotIdx + 1}</span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Piece Tray */}
      <div
        className={`flex shrink-0 flex-col justify-center gap-1.5 ${
          fit.useTwoColumn
            ? 'w-[42%] max-w-[260px] border-l-2 border-white/70 pl-3'
            : 'border-t-2 border-white/70 pt-2'
        }`}
      >
        <p className="text-center text-xs font-extrabold uppercase tracking-wide text-slate-600">
          {trayPieces.length > 0 ? 'Elige una pieza y ponla en su número' : '¡Rompecabezas completo!'}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          {trayPieces.map((pIdx) => {
            const selected = selectedPiece === pIdx;
            return (
              <button
                key={pIdx}
                type="button"
                onClick={(e) => {
                  audioEngine.playSfx('pop');
                  emitEffectFromEvent(e, 'tap', world.particleType);
                  setSelectedPiece(pIdx);
                }}
                aria-label={`Pieza ${pIdx + 1}`}
                className={`lea-btn-tactile rounded-2xl p-1 transition-all ${
                  fit.isUltraCompactHeight
                    ? 'h-14 w-14'
                    : fit.isCompactHeight
                      ? 'h-16 w-16'
                      : 'h-19 w-19 sm:h-21 sm:w-21'
                } ${selected ? 'scale-105 bg-amber-400 ring-4 ring-amber-200' : 'bg-white'}`}
              >
                {renderPieceVisual(pIdx, true)}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
