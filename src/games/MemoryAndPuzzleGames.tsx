import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Eye, EyeOff, RotateCcw } from 'lucide-react';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { EduIllustration } from '../art/EduIllustration';
import { WORLD_BACKDROPS } from '../art/worldBackdrops';
import { WORLDS } from '../data/worlds';
import { pickMotivationalPhrase } from '../data/phrases';
import { audioEngine } from '../audio/audioEngine';
import {
  generateMemoryDeck,
  MemoryCardData,
  MemoryVariant,
  shuffle,
} from '../engine/exerciseGenerator';
import { ConcreteDifficulty, WorldId } from '../types/lea';

/* ==================== MEMORAMA EDUCATIVO ==================== */

interface MemoryProps {
  variant: MemoryVariant;
  difficulty: ConcreteDifficulty;
  worldId: WorldId;
  memoryPairsOverride?: number;
  onPromptChange: (text: string) => void;
  onCompanionMood: (mood: 'idle' | 'happy' | 'thinking' | 'encourage') => void;
  onAttemptLog?: (
    correct: boolean,
    itemId: string,
    firstTry: boolean,
    confusedWith?: string,
    assisted?: boolean,
  ) => void;
  onGameComplete: (stars: 1 | 2 | 3, accuracy: number, totalItems: number) => void;
}

export const MemoryMatchGame: React.FC<MemoryProps> = ({
  variant,
  difficulty,
  worldId,
  memoryPairsOverride,
  onPromptChange,
  onCompanionMood,
  onAttemptLog,
  onGameComplete,
}) => {
  const world = WORLDS[worldId];
  const pairCount =
    memoryPairsOverride ??
    (difficulty === 1 ? 2 : difficulty === 2 ? 3 : difficulty === 3 ? 4 : difficulty === 4 ? 6 : 8);

  const [deck, setDeck] = useState<MemoryCardData[]>(() =>
    generateMemoryDeck(variant, pairCount, world.objects),
  );
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [busy, setBusy] = useState(false);
  const pairErrorsRef = useRef<Record<string, number>>({});

  useEffect(() => {
    setDeck(generateMemoryDeck(variant, pairCount, world.objects));
    setFlippedUids([]);
    setMatchedPairIds([]);
    setMoves(0);
    setBusy(false);
    pairErrorsRef.current = {};
    const intro = 'Voltea dos tarjetas y encuentra todas las parejas.';
    onPromptChange(intro);
    audioEngine.setLastPrompt([{ text: intro }]);
    audioEngine.playSequence([{ text: intro }]);
  }, [variant, pairCount, worldId]);

  const handleCardClick = (card: MemoryCardData) => {
    if (busy || flippedUids.includes(card.uid) || matchedPairIds.includes(card.pairId)) return;

    audioEngine.playSfx('flip');
    if (card.clipFile) {
      audioEngine.playImmediateClip({ clipFile: card.clipFile, text: card.spokenText });
    }

    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      setBusy(true);
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const [firstUid, secondUid] = nextFlipped;
      const first = deck.find((c) => c.uid === firstUid)!;
      const second = deck.find((c) => c.uid === secondUid)!;

      if (first.pairId === second.pairId) {
        const hadErrors = (pairErrorsRef.current[first.pairId] || 0) > 0;
        onAttemptLog?.(true, `mem_${first.pairId}`, !hadErrors, undefined, false);

        const nextMatched = [...matchedPairIds, first.pairId];
        setTimeout(() => {
          setMatchedPairIds(nextMatched);
          setFlippedUids([]);
          setBusy(false);
          onCompanionMood('happy');
          audioEngine.playSfx('ding');

          if (nextMatched.length === pairCount) {
            const idealMoves = pairCount;
            const ratio = Math.min(100, Math.round((idealMoves / Math.max(idealMoves, nextMoves)) * 100));
            const stars: 1 | 2 | 3 = ratio >= 70 ? 3 : ratio >= 45 ? 2 : 1;
            const winP = pickMotivationalPhrase('finNivel', true);
            audioEngine.playSequence([{ clipFile: winP.clipFile, text: winP.text }]).then(() => {
              setTimeout(() => onGameComplete(stars, ratio, pairCount), 450);
            });
          } else {
            const praise = pickMotivationalPhrase('acierto', true);
            audioEngine.playSequence([{ clipFile: praise.clipFile, text: praise.text }]);
          }
        }, 420);
      } else {
        pairErrorsRef.current[first.pairId] = (pairErrorsRef.current[first.pairId] || 0) + 1;
        onAttemptLog?.(false, `mem_${first.pairId}`, false, `mem_${second.pairId}`, false);
        setTimeout(() => {
          setFlippedUids([]);
          setBusy(false);
          onCompanionMood('encourage');
        }, 880);
      }
    }
  };

  const gridCols =
    deck.length <= 4
      ? 'grid-cols-2 max-w-md'
      : deck.length <= 6
        ? 'grid-cols-3 max-w-xl'
        : deck.length <= 8
          ? 'grid-cols-4 max-w-2xl'
          : 'grid-cols-4 max-w-3xl';

  return (
    <div className="lea-card flex flex-col items-center gap-4 p-4 sm:p-6">
      <div className="flex items-center gap-5 text-sm font-bold text-slate-600">
        <span>
          Parejas:{' '}
          <strong className="text-lg text-emerald-600 tabular-nums">
            {matchedPairIds.length}/{pairCount}
          </strong>
        </span>
        <span aria-hidden="true">·</span>
        <span>
          Turnos: <strong className="text-lg text-slate-800 tabular-nums">{moves}</strong>
        </span>
      </div>

      <div className={`grid w-full gap-3 sm:gap-4 ${gridCols}`}>
        {deck.map((card, idx) => {
          const isMatched = matchedPairIds.includes(card.pairId);
          const isFlipped = isMatched || flippedUids.includes(card.uid);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCardClick(card)}
              aria-label={isFlipped ? `Tarjeta ${card.spokenText}` : `Tarjeta cerrada ${idx + 1}`}
              className="lea-flip-scene aspect-[4/5] w-full min-h-28 focus-visible:rounded-3xl"
            >
              <div className={`lea-flip-card relative h-full w-full ${isFlipped ? 'is-flipped' : ''}`}>
                {/* Card Back (World-themed) */}
                <div
                  className="lea-flip-face absolute inset-0 flex flex-col items-center justify-center rounded-3xl border-4 border-white shadow-md"
                  style={{
                    background: `linear-gradient(135deg, ${world.palette.accent}, ${world.palette.secondary})`,
                  }}
                >
                  <WorldObjectArt kind={world.rewardObject} size={46} className="opacity-90" />
                </div>

                {/* Card Front */}
                <div
                  className={`lea-flip-face lea-flip-back absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-3xl border-4 p-2 shadow-md ${
                    isMatched
                      ? 'border-emerald-400 bg-emerald-50'
                      : 'border-sky-200 bg-white'
                  }`}
                >
                  {card.kind === 'object' && card.objectKind && (
                    <WorldObjectArt kind={card.objectKind} size={62} />
                  )}
                  {card.kind === 'letterArt' && card.artKey && (
                    <>
                      <EduIllustration artKey={card.artKey} size={54} />
                      {card.label && <span className="text-xs font-bold text-slate-600">{card.label}</span>}
                    </>
                  )}
                  {card.kind === 'text' && (
                    <span className="text-3xl font-bold text-slate-800 sm:text-4xl">{card.label}</span>
                  )}
                  {card.kind === 'count' && card.objectKind && (
                    <div className="flex flex-wrap items-center justify-center gap-0.5 p-1">
                      {Array.from({ length: card.count || 1 }, (_, i) => (
                        <WorldObjectArt key={i} kind={card.objectKind!} size={22} />
                      ))}
                    </div>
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

/* ==================== ROMPECABEZAS INTERACTIVO ==================== */

interface PuzzleProps {
  difficulty: ConcreteDifficulty;
  worldId: WorldId;
  onPromptChange: (text: string) => void;
  onCompanionMood: (mood: 'idle' | 'happy' | 'thinking' | 'encourage') => void;
  onAttemptLog?: (
    correct: boolean,
    itemId: string,
    firstTry: boolean,
    confusedWith?: string,
    assisted?: boolean,
  ) => void;
  onGameComplete: (stars: 1 | 2 | 3, accuracy: number, totalItems: number) => void;
}

export const PuzzleGame: React.FC<PuzzleProps> = ({
  difficulty,
  worldId,
  onPromptChange,
  onCompanionMood,
  onAttemptLog,
  onGameComplete,
}) => {
  const world = WORLDS[worldId];
  const imageSrc = WORLD_BACKDROPS[worldId] ?? WORLD_BACKDROPS.sirenas!;
  const grid = useMemo(() => {
    if (difficulty === 1) return { cols: 2, rows: 2 }; // 4 pieces
    if (difficulty === 2) return { cols: 3, rows: 2 }; // 6 pieces
    if (difficulty === 3) return { cols: 3, rows: 3 }; // 9 pieces
    if (difficulty === 4) return { cols: 4, rows: 3 }; // 12 pieces
    return { cols: 4, rows: 4 }; // 16 pieces for expert level 5
  }, [difficulty]);

  const totalPieces = grid.cols * grid.rows;
  const [placed, setPlaced] = useState<Record<number, boolean>>({});
  const [trayPieces, setTrayPieces] = useState<number[]>(() =>
    shuffle(Array.from({ length: totalPieces }, (_, i) => i)),
  );
  const [selectedPiece, setSelectedPiece] = useState<number | null>(null);
  const [showGhost, setShowGhost] = useState(true);
  const [wrongSlot, setWrongSlot] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const pieceErrorsRef = useRef<Record<number, number>>({});

  useEffect(() => {
    const pieces = shuffle(Array.from({ length: totalPieces }, (_, i) => i));
    setPlaced({});
    setTrayPieces(pieces);
    setSelectedPiece(pieces[0] ?? null);
    setMistakes(0);
    pieceErrorsRef.current = {};
    const intro = 'Toca una pieza y luego toca su lugar en el tablero para armar el rompecabezas.';
    onPromptChange(intro);
    audioEngine.setLastPrompt([{ text: intro }]);
    audioEngine.playSequence([{ text: intro }]);
  }, [totalPieces, worldId]);

  const placedCount = Object.keys(placed).length;

  const tryPlacePiece = (pieceIndex: number, slotIndex: number) => {
    if (placed[slotIndex]) return;
    const itemId = `puz_${totalPieces}_p${pieceIndex}`;
    if (pieceIndex === slotIndex) {
      const hadError = (pieceErrorsRef.current[pieceIndex] || 0) > 0;
      onAttemptLog?.(true, itemId, !hadError, undefined, showGhost);

      const nextPlaced = { ...placed, [slotIndex]: true };
      const remaining = trayPieces.filter((p) => p !== pieceIndex);
      setPlaced(nextPlaced);
      setTrayPieces(remaining);
      setSelectedPiece(remaining[0] ?? null);
      audioEngine.playSfx('snap');
      onCompanionMood('happy');

      if (Object.keys(nextPlaced).length === totalPieces) {
        const accuracy = Math.max(20, Math.round((totalPieces / (totalPieces + mistakes)) * 100));
        const stars: 1 | 2 | 3 = mistakes <= 1 ? 3 : mistakes <= 4 ? 2 : 1;
        const winP = pickMotivationalPhrase('finNivel', true);
        audioEngine.playSfx('fanfare');
        audioEngine.playSequence([{ clipFile: winP.clipFile, text: winP.text }]).then(() => {
          setTimeout(() => onGameComplete(stars, accuracy, totalPieces), 600);
        });
      }
    } else {
      pieceErrorsRef.current[pieceIndex] = (pieceErrorsRef.current[pieceIndex] || 0) + 1;
      onAttemptLog?.(false, itemId, false, `slot_${slotIndex}`, false);
      setMistakes((m) => m + 1);
      setWrongSlot(slotIndex);
      audioEngine.playSfx('wrong');
      onCompanionMood('encourage');
      setTimeout(() => setWrongSlot(null), 450);
    }
  };

  const pieceBgStyle = (pieceIdx: number): React.CSSProperties => {
    const col = pieceIdx % grid.cols;
    const row = Math.floor(pieceIdx / grid.cols);
    const posX = grid.cols === 1 ? 0 : (col / (grid.cols - 1)) * 100;
    const posY = grid.rows === 1 ? 0 : (row / (grid.rows - 1)) * 100;
    return {
      backgroundImage: `url(${imageSrc})`,
      backgroundSize: `${grid.cols * 100}% ${grid.rows * 100}%`,
      backgroundPosition: `${posX}% ${posY}%`,
    };
  };

  return (
    <div className="lea-card flex flex-col items-center gap-4 p-4 sm:p-6">
      <div className="flex w-full flex-wrap items-center justify-between gap-2">
        <div className="text-base font-bold text-slate-700">
          {world.puzzleTitle} ·{' '}
          <span className="text-emerald-600 tabular-nums">
            {placedCount}/{totalPieces} piezas
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowGhost((g) => !g)}
            className="flex min-h-11 items-center gap-1.5 rounded-xl bg-sky-50 px-3.5 py-2 text-sm font-bold text-sky-800 hover:bg-sky-100"
          >
            {showGhost ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            Guía
          </button>
          <button
            type="button"
            onClick={() => {
              const pieces = shuffle(Array.from({ length: totalPieces }, (_, i) => i));
              setPlaced({});
              setTrayPieces(pieces);
              setSelectedPiece(pieces[0] ?? null);
              setMistakes(0);
              pieceErrorsRef.current = {};
            }}
            aria-label="Reiniciar rompecabezas"
            className="flex min-h-11 items-center gap-1.5 rounded-xl bg-slate-100 px-3.5 py-2 text-sm font-bold text-slate-700 hover:bg-slate-200"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Puzzle Board */}
      <div className="relative w-full max-w-[600px] overflow-hidden rounded-3xl border-4 border-sky-200 bg-slate-100 shadow-inner">
        {showGhost && (
          <img
            src={imageSrc}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
          />
        )}
        <div
          className="relative grid aspect-[16/9] w-full"
          style={{
            gridTemplateColumns: `repeat(${grid.cols}, 1fr)`,
            gridTemplateRows: `repeat(${grid.rows}, 1fr)`,
          }}
        >
          {Array.from({ length: totalPieces }, (_, slotIdx) => {
            const isPlaced = Boolean(placed[slotIdx]);
            const isWrong = wrongSlot === slotIdx;
            return (
              <button
                key={slotIdx}
                type="button"
                onClick={() => {
                  if (selectedPiece !== null) tryPlacePiece(selectedPiece, slotIdx);
                }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const data = Number(e.dataTransfer.getData('text/plain'));
                  if (!Number.isNaN(data)) tryPlacePiece(data, slotIdx);
                }}
                aria-label={isPlaced ? `Pieza ${slotIdx + 1} colocada` : `Espacio ${slotIdx + 1}`}
                style={isPlaced ? pieceBgStyle(slotIdx) : undefined}
                className={`relative border border-white/75 transition-all ${
                  isPlaced
                    ? 'animate-lea-pop'
                    : isWrong
                      ? 'animate-lea-shake bg-rose-200/60'
                      : 'hover:bg-amber-200/30'
                }`}
              >
                {!isPlaced && (
                  <span className="rounded-lg bg-white/75 px-2 py-0.5 text-sm font-bold text-slate-600">
                    {slotIdx + 1}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Piece Tray */}
      {trayPieces.length > 0 && (
        <div className="w-full">
          <p className="mb-2 text-center text-sm font-bold text-slate-600">
            Elige una pieza y toca su lugar arriba (o arrástrala):
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {trayPieces.map((pieceIdx) => {
              const isSelected = selectedPiece === pieceIdx;
              return (
                <button
                  key={pieceIdx}
                  type="button"
                  draggable
                  onDragStart={(e) => {
                    setSelectedPiece(pieceIdx);
                    e.dataTransfer.setData('text/plain', String(pieceIdx));
                  }}
                  onClick={() => {
                    setSelectedPiece(pieceIdx);
                    audioEngine.playSfx('pop');
                  }}
                  aria-label={`Pieza del rompecabezas ${pieceIdx + 1}`}
                  style={pieceBgStyle(pieceIdx)}
                  className={`h-18 w-28 rounded-2xl border-4 shadow-md transition-transform sm:h-20 sm:w-32 ${
                    isSelected
                      ? 'scale-105 border-amber-400 ring-4 ring-amber-300/60'
                      : 'border-white hover:scale-103'
                  }`}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
