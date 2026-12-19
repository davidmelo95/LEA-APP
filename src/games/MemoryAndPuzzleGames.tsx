import { DEFAULT_AIDS,canRequestVisual,continuousVisual,extraAudio,visualHint } from '../engine/learningAids';
import type { LearningAids } from '../types/lea';
import { REVISED_MOTIFS } from '../data/worldMotifs';
import { RevisedWorldTerrain } from '../art/RevisedWorldScenes';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, EyeOff, Volume2 } from 'lucide-react';
import { ILLUSTRATION_CATALOG } from '../art/illustrationCatalog';
import { motifLabel } from '../data/worldMotifs';
import { EduIllustration } from '../art/EduIllustration';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { getWorldBackdrop } from '../art/worldBackdrops';
import { WORLDS } from '../data/worlds';
import { pickMotivationalPhrase } from '../data/phrases';
import { audioEngine } from '../audio/audioEngine';
import { emitEffectFromEvent } from '../engine/effectsBus';
import {
  generateMemoryDeck,
  generatePuzzlePieces,
  LegacyMemoryVariant,
  MemoryCardData,
  normalizeMemoryVariant,
} from '../engine/exerciseGenerator';
import { useViewportFit } from '../hooks/useViewportFit';
import { computeMemoryGrid } from '../engine/boardLayout';
import { CompanionMood, ConcreteDifficulty, MemoryVariant, WorldId } from '../types/lea';

export type { MemoryVariant };
export { computeMemoryGrid };

/* ===================== MEMORAMA EDUCATIVO (12 REAL VARIANTS, ZERO-SCROLL) ===================== */

const VARIANT_PROMPT: Record<MemoryVariant, string> = {
  imagen_imagen: 'Voltea dos tarjetas y encuentra los dibujos iguales.',
  letra_letra: 'Encuentra las parejas de letras iguales.',
  mayus_minus: 'Une cada letra MAYÚSCULA con su minúscula.',
  letra_dibujo: 'Une cada letra con el dibujo que empieza con ella.',
  silaba_silaba: 'Encuentra las parejas de sílabas iguales.',
  silaba_imagen: 'Une cada sílaba con su dibujo.',
  numero_cantidad: 'Une cada número con la cantidad exacta de dibujos.',
  palabra_imagen: 'Lee la palabra y únela con su dibujo.',
  suma_resultado: 'Une cada suma con su resultado correcto.',
  resta_resultado: 'Une cada resta con su resultado correcto.',
  sonido_imagen: 'Escucha el sonido y únelo con su dibujo.',
  sonido_letra: 'Escucha la letra y únela con su tarjeta.',
};

interface MemoryProps {
  variant: LegacyMemoryVariant;
  worldId: WorldId;
  difficulty: ConcreteDifficulty;
  memoryPairsOverride?: number;
  hintSignal?: number;
  learningAids?:LearningAids;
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
  learningAids=DEFAULT_AIDS,
  onPromptChange,
  onCompanionMood,
  onSessionDone,
  onGameComplete,
  onAttemptLog,
}) => {
  const world = WORLDS[worldId];
  const fit = useViewportFit();
  const canonicalVariant = normalizeMemoryVariant(variant);
  const requestedPairs =
    memoryPairsOverride ?? (difficulty <= 1 ? 3 : difficulty === 2 ? 4 : difficulty === 3 ? 6 : 8);

  const cards = useMemo<MemoryCardData[]>(
    () => generateMemoryDeck(canonicalVariant, requestedPairs, world.objects,Math.random,difficulty),
    [canonicalVariant, requestedPairs, world.objects,difficulty],
  );
  const actualPairCount = Math.floor(cards.length / 2);

  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [wrongFlips, setWrongFlips] = useState(0);
  const [usedHint, setUsedHint] = useState(false);
  const [locked, setLocked] = useState(false);
  const [hintPairId, setHintPairId] = useState<string | null>(null);
  const missedPairsRef = useRef<Set<string>>(new Set());
  const aidedPairsRef=useRef(new Set<string>());
  const autonomousPairsRef=useRef(0);
  const boardWrapRef = useRef<HTMLDivElement>(null);
  const [boardSize, setBoardSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });

  useEffect(() => {
    const el = boardWrapRef.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        setBoardSize((prev) =>
          Math.abs(prev.w - Math.round(r.width)) > 1 || Math.abs(prev.h - Math.round(r.height)) > 1
            ? { w: Math.round(r.width), h: Math.round(r.height) }
            : prev,
        );
      }
    };
    measure();
    const obs = new ResizeObserver(measure);
    obs.observe(el);
    return () => obs.disconnect();
  }, [canonicalVariant, cards.length]);

  useEffect(() => {
    setFlipped([]);
    setMatched([]);
    setAttempts(0);
    setWrongFlips(0);
    setUsedHint(false);
    setLocked(false);
    setHintPairId(null);
    missedPairsRef.current = new Set();
    aidedPairsRef.current=new Set();autonomousPairsRef.current=0;
    const prompt = VARIANT_PROMPT[canonicalVariant];
    onPromptChange(prompt);
    const items =
      canonicalVariant === 'imagen_imagen'
        ? [{ clipFile: 'inst_memory.mp3', text: prompt }]
        : [{ text: prompt }];
    audioEngine.setLastPrompt(items);
    audioEngine.playSequence(items);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cards]);

  useEffect(() => {
    if (hintSignal > 0 && canRequestVisual(learningAids)) {
      setUsedHint(true);
      const remaining = cards.find((c) => !matched.includes(c.pairId));
      if (remaining) {
        aidedPairsRef.current.add(remaining.pairId);
        setHintPairId(remaining.pairId);
        onCompanionMood('encourage');
        window.setTimeout(() => setHintPairId(null), 2000);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hintSignal]);

  useEffect(()=>{
    if(wrongFlips>0&&visualHint(learningAids,wrongFlips)){
      const remaining=cards.find(c=>!matched.includes(c.pairId));
      if(remaining){aidedPairsRef.current.add(remaining.pairId);setUsedHint(true);setHintPairId(remaining.pairId);const timer=window.setTimeout(()=>setHintPairId(null),2000);return ()=>window.clearTimeout(timer);}
    }
  },[wrongFlips]);

  const speakCard = (card: MemoryCardData) => {
    if (card.clipFile) {
      audioEngine.playImmediateClip({ clipFile: card.clipFile, text: card.spokenText });
    } else if (card.kind === 'audio' || card.kind === 'text' || card.kind==='letterArt') {
      audioEngine.playImmediateClip({ text: card.spokenText, contentType: /^(upper:|lower:|letter:)/.test(card.visualKey)?'letter':card.kind==='letterArt'?'word':undefined });
    }
  };

  const handleCardClick = (card: MemoryCardData, e: React.MouseEvent<HTMLButtonElement>) => {
    if (locked || flipped.includes(card.uid) || matched.includes(card.pairId)) return;
    audioEngine.playSfx('flip');
    emitEffectFromEvent(e, 'tap', world.particleType);
    if (card.kind === 'audio') {
      speakCard(card);
    }else if(extraAudio(learningAids,wrongFlips)&&card.kind!=='object'){
      aidedPairsRef.current.add(card.pairId);setUsedHint(true);speakCard(card);
    }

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
        audioEngine.playSfx('reward');
        emitEffectFromEvent(e, 'celebrate', world.particleType, {
          label: `${nextMatched.length}/${actualPairCount}`,
        });
        const wasAssisted=aidedPairsRef.current.has(first.pairId);
        const wasFirstTry = !missedPairsRef.current.has(first.pairId) && !wasAssisted;
        if(wasFirstTry)autonomousPairsRef.current++;
        onAttemptLog?.(true, first.pairId, wasFirstTry, undefined, wasAssisted);
        if (card.kind !== 'audio') {
          speakCard(card);
        }

        window.setTimeout(() => {
          setFlipped([]);
          setLocked(false);
          if (nextMatched.length === actualPairCount) {
            const p = pickMotivationalPhrase('finNivel', true);
            audioEngine.playSfx('fanfare');
            void audioEngine.playFeedbackSequence([{ clipFile: p.clipFile, text: p.text }]).then(()=>{
            onSessionDone?.({ pairs: actualPairCount, attempts: nextAttempts, wrongFlips, usedHint });
            const acc = Math.max(
              25,
              Math.min(100, Math.round((actualPairCount / Math.max(actualPairCount, nextAttempts)) * 100)),
            );
            const autonomous=Math.round(100*autonomousPairsRef.current/Math.max(1,actualPairCount));
            const stars: 1 | 2 | 3 = autonomous >= 80 ? 3 : acc >= 55 ? 2 : 1;
            onGameComplete?.(stars, autonomous, actualPairCount);
            });
          }
        }, 440);
      } else {
        const nextWrong = wrongFlips + 1;
        setWrongFlips(nextWrong);
        missedPairsRef.current.add(first.pairId);
        missedPairsRef.current.add(second.pairId);
        onCompanionMood('encourage');
        audioEngine.playSfx('wrong');
        onAttemptLog?.(false, first.pairId, false, second.pairId, false);
        window.setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 760);
      }
    }
  };

  // Responsive grid calculation supporting 4, 6, 8, 10, 12, 16, 20, 24 cards with ZERO scroll
  const totalCards = cards.length;
  const fallbackW = Math.min(fit.width - 36, fit.isLandscape ? 1000 : 660);
  const fallbackH = Math.max(120, fit.height - (fit.isUltraCompactHeight ? 116 : fit.isCompactHeight ? 140 : 180));
  const { cols, rows, cardW, cardH, gap } = computeMemoryGrid(
    totalCards,
    boardSize.w > 0 ? boardSize.w : fallbackW,
    boardSize.h > 0 ? boardSize.h : fallbackH,
  );
  const dense = totalCards >= 16 || rows >= 5;
  const cardMinDim = Math.min(cardW, cardH);
  const iconSize = Math.max(20, Math.min(54, Math.round(cardMinDim * 0.52)));

  const renderCountVisual = (count: number, kind: MemoryCardData['objectKind']) => {
    const dotSize = Math.max(10, Math.min(count <= 4 ? 22 : count <= 6 ? 18 : 14, Math.round(cardMinDim * (count <= 4 ? 0.24 : 0.19))));
    return (
      <div className="flex flex-wrap items-center justify-center gap-0.5 px-1">
        {Array.from({ length: count }, (_, idx) => (
          <WorldObjectArt key={idx} kind={kind ?? world.rewardObject} size={dotSize} />
        ))}
      </div>
    );
  };

  return (
    <div
      className="lea-open-stage flex min-h-0 flex-1 flex-col gap-1 overflow-hidden px-1 py-0.5 sm:px-2"
      data-game-stage="memorama"
      data-memory-variant={canonicalVariant}
    >
      <div className="flex shrink-0 items-center justify-between px-1">
        <span className="lea-podium rounded-full px-3 py-0.5 text-xs font-extrabold text-slate-800 sm:text-sm">
          Parejas: {matched.length} / {actualPairCount}
        </span>
        <span className="lea-podium rounded-full px-3 py-0.5 text-xs font-extrabold text-slate-700 sm:text-sm">
          Intentos: {attempts}
        </span>
      </div>

      <div ref={boardWrapRef} className="lea-memory-board-wrap flex min-h-0 flex-1 items-center justify-center overflow-hidden">
        <div
          className="lea-memory-board grid"
          style={{
            gridTemplateColumns: `repeat(${cols}, ${cardW}px)`,
            gridTemplateRows: `repeat(${rows}, ${cardH}px)`,
            gap: `${gap}px`,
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
                data-card-open={isOpen ? 'true' : 'false'}
                onClick={(e) => handleCardClick(card, e)}
                aria-label={isOpen ? `Tarjeta abierta ${card.spokenText}` : 'Tarjeta volteada'}
                className={`lea-flip-scene h-full w-full min-h-0 min-w-0 rounded-2xl focus:outline-none ${
                  isHint ? 'animate-lea-hint rounded-2xl ring-4 ring-amber-400' : ''
                }`}
              >
                <div className={`lea-flip-card relative h-full w-full ${isOpen ? 'is-flipped' : ''}`}>
                {/* Card Back */}
                <div
                  className="lea-flip-face absolute inset-0 flex items-center justify-center rounded-2xl border-2 border-white/95 shadow-lg"
                  style={{
                    background: `linear-gradient(145deg, ${world.palette.accent}, ${world.palette.secondary})`,
                  }}
                >
                  <WorldObjectArt kind={world.rewardObject} size={Math.max(22, iconSize - 6)} />
                </div>

                {/* Card Front */}
                <div
                  className={`lea-flip-face lea-flip-back absolute inset-0 flex flex-col items-center justify-center gap-0.5 rounded-2xl border-2 p-1 text-center shadow-lg ${
                    isMatched
                      ? 'border-emerald-400 bg-emerald-50/95 text-emerald-900 ring-2 ring-emerald-300'
                      : card.kind === 'audio'
                        ? 'border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50 text-amber-900'
                        : 'border-white bg-white/95 text-slate-800'
                  }`}
                >
                  {card.kind === 'object' && card.objectKind && (
                    <><WorldObjectArt kind={card.objectKind} size={Math.max(20,iconSize-8)} /><span className="max-w-full break-words text-[10px] leading-tight font-bold">{motifLabel(card.objectKind)}</span></>
                  )}
                  {card.kind === 'letterArt' && card.artKey && (
                    <>
                      <EduIllustration artKey={card.artKey} size={Math.max(20,iconSize-8)} />
                      <span className="max-w-full break-words text-[10px] font-bold leading-tight">{card.label || ILLUSTRATION_CATALOG[card.artKey]?.word || card.spokenText}</span>
                    </>
                  )}
                  {card.kind === 'count' && typeof card.count === 'number' && (
                    renderCountVisual(card.count, card.objectKind)
                  )}
                  {card.kind === 'audio' && (
                    <div className="flex flex-col items-center justify-center gap-0.5">
                      <span className="lea-audio-pill">
                        <Volume2 className="h-5 w-5" />
                      </span>
                    </div>
                  )}
                  {card.kind === 'text' && card.label && (
                    <span
                      className={`font-extrabold leading-none ${
                        card.label.length >= 5
                          ? dense
                            ? 'text-xs sm:text-sm'
                            : 'text-sm sm:text-lg'
                          : dense
                            ? 'text-lg sm:text-xl'
                            : 'text-2xl sm:text-3xl'
                      }`}
                    >
                      {card.label}
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
        </div>
      </div>
    </div>
  );
};

export const MemoryMatchGame = MemoryGame;

/* ===================== TRUE SPLIT-IMAGE ROMPECABEZAS (2..36 PIECES) ===================== */

/**
 * Unified 600x400 illustrated storybook artwork sliced into exact (row, col) pieces via SVG viewBox.
 * Combines the world's painted 2.5D backdrop + bold landmark vector motifs positioned across all quadrants
 * so EVERY single tile (even in 5x5 and 6x6 grids) carries unmistakable visual color & edge continuity!
 */
const PuzzleMasterIllustration: React.FC<{
  worldId: WorldId;
  viewBox: string;
  className?: string;
  faded?: boolean;
  composition?:number;
}> = ({ worldId, viewBox, className = 'h-full w-full', faded = false, composition=0 }) => {
  const world = WORLDS[worldId];
  const backdropUrl = getWorldBackdrop(worldId, false);
  if(REVISED_MOTIFS[worldId])return <svg viewBox={viewBox} preserveAspectRatio="none" className={className} style={{opacity:faded?0.24:1}} aria-hidden="true"><g transform="scale(1.53846 .57971)"><RevisedWorldTerrain world={world}/></g>{world.objects.map((_,i)=>world.objects[(i+composition*3)%world.objects.length]).slice(0,6).map((kind,i)=><g key={kind} transform={'translate('+([24,124,224,324,424,524][i])+' '+([300,280,308,281,305,278][i])+')'}><WorldObjectArt kind={kind} size={70}/></g>)}</svg>;
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="none"
      className={className}
      style={{ opacity: faded ? 0.24 : 1 }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`pzl-sky-${worldId}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={world.palette.skyTop} />
          <stop offset="100%" stopColor={world.palette.skyBottom} />
        </linearGradient>
        <linearGradient id={`pzl-hill-${worldId}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={world.palette.accent} />
          <stop offset="100%" stopColor={world.palette.secondary} />
        </linearGradient>
        <radialGradient id={`pzl-sun-${worldId}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="70%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Base sky + full painted 2.5D world backdrop */}
      <rect x="0" y="0" width="600" height="400" fill={`url(#pzl-sky-${worldId})`} />
      <image href={backdropUrl} x="0" y="0" width="600" height="400" preserveAspectRatio="xMidYMid slice" />

      {/* Distinct directional storybook landmarks across all 4 quadrants & center for clear puzzle assembly */}
      {/* Top-left radiant sun / moon orb */}
      <circle cx="95" cy="78" r="56" fill={`url(#pzl-sun-${worldId})`} opacity="0.92" />
      <circle cx="95" cy="78" r="30" fill="#fef9c3" />

      {/* Top-right rainbow ribbon arch */}
      <path d="M350 140 Q475 18 595 140" fill="none" stroke="#f472b6" strokeWidth="14" strokeLinecap="round" opacity="0.88" />
      <path d="M366 140 Q475 34 584 140" fill="none" stroke="#fbbf24" strokeWidth="12" strokeLinecap="round" opacity="0.9" />
      <path d="M382 140 Q475 50 570 140" fill="none" stroke="#38bdf8" strokeWidth="12" strokeLinecap="round" opacity="0.9" />

      {/* Mid-left fluffy cloud & floating stars */}
      <g transform="translate(55, 165)" opacity="0.95">
        <ellipse cx="45" cy="24" rx="44" ry="20" fill="#ffffff" />
        <circle cx="28" cy="14" r="18" fill="#ffffff" />
        <circle cx="56" cy="12" r="21" fill="#ffffff" />
      </g>

      {/* Center storybook castle / lighthouse / enchanted tree silhouette */}
      <g transform="translate(240, 125)">
        <rect x="26" y="65" width="68" height="92" rx="10" fill="#fffbeb" stroke={world.palette.accent} strokeWidth="4" />
        <polygon points="18,68 60,18 102,68" fill={world.palette.accent} />
        <rect x="46" y="106" width="28" height="51" rx="14" fill={world.palette.secondary} />
        <circle cx="60" cy="82" r="11" fill="#fde047" stroke="#f59e0b" strokeWidth="3" />
        {/* Side turrets */}
        <rect x="0" y="92" width="26" height="65" rx="6" fill="#fef3c7" stroke={world.palette.accent} strokeWidth="3" />
        <polygon points="-4,94 13,66 30,94" fill="#ec4899" />
        <rect x="94" y="92" width="26" height="65" rx="6" fill="#fef3c7" stroke={world.palette.accent} strokeWidth="3" />
        <polygon points="90,94 107,66 124,94" fill="#38bdf8" />
      </g>

      {/* Bottom sweeping hills & winding golden path */}
      <path d="M0 300 Q160 245 315 298 T600 282 L600 400 L0 400 Z" fill={`url(#pzl-hill-${worldId})`} opacity="0.88" />
      <path d="M265 400 Q295 340 300 282 L322 282 Q336 340 375 400 Z" fill="#fef08a" opacity="0.92" />

      {/* Bottom-left blooming magic flowers */}
      <g transform="translate(75, 315)">
        <line x1="0" y1="20" x2="0" y2="62" stroke="#15803d" strokeWidth="6" strokeLinecap="round" />
        <circle cx="-13" cy="14" r="11" fill="#f43f5e" />
        <circle cx="13" cy="14" r="11" fill="#f43f5e" />
        <circle cx="0" cy="2" r="11" fill="#fb7185" />
        <circle cx="0" cy="24" r="11" fill="#fb7185" />
        <circle cx="0" cy="14" r="9" fill="#fde047" />
      </g>
      <g transform="translate(152, 336)">
        <line x1="0" y1="16" x2="0" y2="52" stroke="#15803d" strokeWidth="5" strokeLinecap="round" />
        <circle cx="-10" cy="10" r="9" fill="#a855f7" />
        <circle cx="10" cy="10" r="9" fill="#a855f7" />
        <circle cx="0" cy="0" r="9" fill="#c084fc" />
        <circle cx="0" cy="18" r="9" fill="#c084fc" />
        <circle cx="0" cy="10" r="7" fill="#fef08a" />
      </g>

      {/* Bottom-right treasure chest & sparkling gem */}
      <g transform="translate(455, 305)">
        <rect x="0" y="20" width="84" height="50" rx="10" fill="#b45309" stroke="#fde68a" strokeWidth="4" />
        <path d="M0 24 Q42 -8 84 24 Z" fill="#d97706" stroke="#fde68a" strokeWidth="4" />
        <rect x="34" y="28" width="16" height="20" rx="4" fill="#fde047" />
        <polygon points="98,28 112,12 126,28 112,50" fill="#38bdf8" stroke="#ffffff" strokeWidth="2.5" />
      </g>

      {/* Foreground motifs vary per game, but all pieces share this exact composition. */}
      {world.objects.map((_,i)=>world.objects[(i+composition*3)%world.objects.length]).slice(0,3).map((kind,i)=><g key={kind} transform={'translate('+[210,290,370][i]+' '+[300,325,295][i]+')'}><WorldObjectArt kind={kind} size={60}/></g>)}
      {/* Upper-center bright star accents */}
      <polygon points="210,55 216,70 232,72 220,82 223,98 210,90 197,98 200,82 188,72 204,70" fill="#fde047" />
      <polygon points="435,212 440,224 453,225 443,234 446,247 435,240 424,247 427,234 417,225 430,224" fill="#fef08a" />
    </svg>
  );
};

interface PuzzleProps {
  worldId: WorldId;
  difficulty: ConcreteDifficulty;
  puzzlePiecesOverride?: 2 | 4 | 6 | 9 | 12 | 16 | 25 | 36;
  hintSignal?: number;
  learningAids?:LearningAids;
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
  puzzlePiecesOverride,
  hintSignal = 0,
  learningAids=DEFAULT_AIDS,
  onPromptChange,
  onCompanionMood,
  onSessionDone,
  onGameComplete,
  onAttemptLog,
}) => {
  const world = WORLDS[worldId];
  const fit = useViewportFit();
  const targetPieces =
    puzzlePiecesOverride ??
    (difficulty <= 1 ? 4 : difficulty === 2 ? 6 : difficulty === 3 ? 9 : difficulty === 4 ? 12 : 16);

  const composition=useMemo(()=>Math.floor(Math.random()*4),[worldId,targetPieces]);
  const puzzleSpec = useMemo(() => generatePuzzlePieces(targetPieces), [targetPieces]);
  const { cols, rows, total, ordered } = puzzleSpec;

  const [trayPieces, setTrayPieces] = useState<number[]>(() => puzzleSpec.shuffledIndices);
  const [placed, setPlaced] = useState<(number | null)[]>(() => Array(total).fill(null));
  const [selectedPiece, setSelectedPiece] = useState<number | null>(() => puzzleSpec.shuffledIndices[0] ?? null);
  const [trayPage, setTrayPage] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [zoomBoard,setZoomBoard]=useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [usedHint, setUsedHint] = useState(false);
  const [wrongSlot, setWrongSlot] = useState<number | null>(null);
  const [hintSlot, setHintSlot] = useState<number | null>(null);
  const [justSnappedSlot, setJustSnappedSlot] = useState<number | null>(null);
  const missedPiecesRef = useRef<Set<number>>(new Set());
  const aidedPiecesRef=useRef(new Set<number>());
  const autonomousPiecesRef=useRef(0);

  useEffect(() => {
    const fresh = generatePuzzlePieces(targetPieces);
    setTrayPieces(fresh.shuffledIndices);
    setPlaced(Array(fresh.total).fill(null));
    setSelectedPiece(fresh.shuffledIndices[0] ?? null);
    setTrayPage(0);
    setShowPreview(false);
    setZoomBoard(false);
    setMistakes(0);
    setUsedHint(false);
    setHintSlot(null);
    missedPiecesRef.current = new Set();
    aidedPiecesRef.current=new Set();autonomousPiecesRef.current=0;
    onPromptChange(`Arma la imagen: ${world.puzzleTitle} (${fresh.total} piezas).`);
    const items = [
      {
        clipFile: 'inst_puzzle.mp3',
        text: 'Toca una pieza y luego toca su lugar en el tablero para armar la imagen.',
      },
    ];
    audioEngine.setLastPrompt(items);
    audioEngine.playSequence(items);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [worldId, targetPieces]);

  useEffect(() => {
    if (hintSignal > 0 && selectedPiece !== null && canRequestVisual(learningAids)) {
      setUsedHint(true);
      aidedPiecesRef.current.add(selectedPiece);
      setHintSlot(selectedPiece);
      onCompanionMood('encourage');
      window.setTimeout(() => setHintSlot(null), 2200);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hintSignal]);

  // Paginate piece tray on larger puzzles (12, 16, 25, 36) so it NEVER overflows any screen
  const perPage = fit.useTwoColumn
    ? fit.isUltraCompactHeight
      ? (fit.height<=360?4:6)
      : 8
    : fit.isNarrowWidth
      ? 4
      : 6;
  const totalPages = Math.max(1, Math.ceil(trayPieces.length / perPage));
  const safePage = Math.min(trayPage, totalPages - 1);
  const visibleTray = trayPieces.slice(safePage * perPage, (safePage + 1) * perPage);

  useEffect(() => {
    if (selectedPiece !== null && !trayPieces.includes(selectedPiece)) {
      setSelectedPiece(trayPieces[0] ?? null);
    }
    if (trayPage >= totalPages) {
      setTrayPage(Math.max(0, totalPages - 1));
    }
  }, [trayPieces, selectedPiece, trayPage, totalPages]);

  const placePieceAt = (pieceToPlace: number | null, slotIdx: number, e?: React.MouseEvent<HTMLElement>) => {
    if (pieceToPlace === null || placed[slotIdx] !== null) return;
    if (pieceToPlace === slotIdx) {
      const nextPlaced = [...placed];
      nextPlaced[slotIdx] = pieceToPlace;
      const nextTray = trayPieces.filter((p) => p !== pieceToPlace);
      setPlaced(nextPlaced);
      setTrayPieces(nextTray);
      setSelectedPiece(nextTray[0] ?? null);
      setJustSnappedSlot(slotIdx);
      window.setTimeout(() => setJustSnappedSlot(null), 380);

      audioEngine.playSfx('snap');
      if (e) emitEffectFromEvent(e, 'snap', world.particleType);
      onCompanionMood('celebrate');
      const wasAssisted=showGhostGuide||aidedPiecesRef.current.has(slotIdx);
      if(wasAssisted)aidedPiecesRef.current.add(slotIdx);
      const wasFirstTry = !missedPiecesRef.current.has(slotIdx) && !wasAssisted;
      if(wasFirstTry)autonomousPiecesRef.current++;
      onAttemptLog?.(true, `puzzle_${worldId}_${total}_${slotIdx + 1}`, wasFirstTry, undefined, wasAssisted);

      if (nextTray.length === 0) {
        const p = pickMotivationalPhrase('finNivel', true);
        audioEngine.playSfx('fanfare');
        if (e) emitEffectFromEvent(e, 'celebrate', world.particleType);
        void audioEngine.playFeedbackSequence([{ clipFile: p.clipFile, text: p.text }]).then(()=>{
        window.setTimeout(() => {
          onSessionDone?.({ pieces: total, mistakes, usedHint });
          const acc = Math.max(25, Math.min(100, Math.round((total / Math.max(total, total + mistakes)) * 100)));
          const autonomous=Math.round(100*autonomousPiecesRef.current/Math.max(1,total));
          const stars: 1 | 2 | 3 = autonomous >= 80 ? 3 : acc >= 55 ? 2 : 1;
          onGameComplete?.(stars, autonomous, total);
        }, 250);
        });
      }
    } else {
      setMistakes((m) => m + 1);
      if(extraAudio(learningAids,mistakes+1))void audioEngine.playSequence([{text:'Observa los bordes y los colores de la pieza.'}]);
      missedPiecesRef.current.add(pieceToPlace);
      setWrongSlot(slotIdx);
      onCompanionMood('encourage');
      audioEngine.playSfx('wrong');
      if (e) emitEffectFromEvent(e, 'encourage', world.particleType);
      onAttemptLog?.(false, `puzzle_${worldId}_${total}_${pieceToPlace + 1}`, false, `slot_${slotIdx + 1}`, false);
      window.setTimeout(() => setWrongSlot(null), 420);
    }
  };

  // Faint ghost guide only on difficulty 1 (or when preview toggle is active); NO numbers on pieces!
  const showGhostGuide = continuousVisual(learningAids,mistakes,showPreview);
  const placedCount = total - trayPieces.length;

  return (
    <div
      className={`lea-open-stage flex min-h-0 flex-1 overflow-hidden px-1 py-0.5 sm:px-2 ${
        fit.useTwoColumn ? 'flex-row items-stretch gap-3' : 'flex-col items-stretch justify-between gap-2'
      }`}
      data-game-stage="rompecabezas"
      data-puzzle-pieces={total}
    >
      {/* Unified Split-Image Board */}
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-1.5">
        <div className="lea-puzzle-toolbar flex w-full max-w-[680px] shrink-0 items-center justify-between gap-2 px-1">
          <span className="lea-podium rounded-full px-3 py-0.5 text-xs font-extrabold text-slate-800">
            Piezas: {placedCount} / {total}
          </span>
          {total>=16&&<button type="button" className="lea-puzzle-zoom-toggle" aria-pressed={zoomBoard} onClick={()=>setZoomBoard(v=>!v)} aria-label={zoomBoard?"Ver tablero completo":"Ampliar tablero"}>{zoomBoard?"Ver completo":"Ampliar"} <span aria-hidden="true">{zoomBoard?"−":"+"}</span></button>}
          <button
            type="button"
            disabled={!canRequestVisual(learningAids)}
            onClick={() => {
              audioEngine.playSfx('pop');
              if(!canRequestVisual(learningAids))return;
              setUsedHint(true);
              if(!showPreview)for(const piece of trayPieces)aidedPiecesRef.current.add(piece);
              setShowPreview((v) => !v);
            }}
            className="lea-btn-tactile flex min-h-9 items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-indigo-700 shadow"
          >
            {showPreview ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {showPreview ? 'Ocultar guía' : 'Ver imagen'}
          </button>
        </div>

        <div className="lea-puzzle-board-slot relative flex min-h-0 w-full flex-1 items-center justify-center" data-puzzle-zoom={zoomBoard?"true":"false"} style={{"--lea-puzzle-zoom-width":Math.ceil(Math.max(cols,rows*1.5)*46+12)+"px"} as React.CSSProperties}>
          <div
            className="lea-puzzle-board relative grid aspect-[3/2] max-h-full w-full max-w-[540px] overflow-hidden rounded-2xl border-4 border-white/95 bg-slate-900/15 shadow-2xl"
            style={{
              gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
              gap: placedCount === total ? '0px' : '2px',
            }}
          >
            {placed.map((pieceIdx, slotIdx) => {
              const desc = ordered[slotIdx];
              const vb = `${desc.vx} ${desc.vy} ${desc.vw} ${desc.vh}`;
              const isHint = hintSlot === slotIdx;
              const isBad = wrongSlot === slotIdx;
              const isSnapped = justSnappedSlot === slotIdx;
              return (
                <button
                  key={slotIdx}
                  type="button"
                  data-answer-option={`slot_${slotIdx + 1}`}
                  onClick={(e) => placePieceAt(selectedPiece, slotIdx, e)}
                  onDragOver={(ev) => ev.preventDefault()}
                  onDrop={(ev) => {
                    ev.preventDefault();
                    const raw = ev.dataTransfer.getData('text/plain');
                    const parsed = Number(raw);
                    if (!Number.isNaN(parsed)) placePieceAt(parsed, slotIdx);
                  }}
                  aria-label={`Espacio fila ${desc.row + 1} columna ${desc.col + 1}`}
                  className={`relative h-full w-full overflow-hidden transition-all focus:outline-none ${
                    pieceIdx !== null
                      ? `${isSnapped ? 'animate-lea-snap z-10 ring-2 ring-emerald-300' : ''}`
                      : isBad
                        ? 'animate-lea-shake bg-rose-200/80 ring-2 ring-rose-400'
                        : isHint
                          ? 'animate-lea-hint bg-amber-100/85 ring-4 ring-amber-400'
                          : 'bg-white/60 hover:bg-sky-100/80'
                  }`}
                >
                  {pieceIdx !== null ? (
                    <PuzzleMasterIllustration worldId={worldId} composition={composition} viewBox={vb} />
                  ) : (
                    <>
                      {showGhostGuide && <PuzzleMasterIllustration worldId={worldId} composition={composition} viewBox={vb} faded />}
                      <span
                        className="pointer-events-none absolute inset-0 border border-dashed border-white/80"
                        aria-hidden="true"
                      />
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Piece Tray (Paginated for 12..36 pieces so zero scroll is ever needed) */}
      <div
        className={`lea-puzzle-tray lea-dock-tray flex shrink-0 flex-col justify-center gap-1.5 rounded-3xl p-2 sm:p-3 ${
          fit.useTwoColumn ? 'w-[38%] max-w-[270px]' : 'w-full'
        }`}
      >
        <div className="flex items-center justify-between gap-1 px-1">
          <p className="text-[11px] font-extrabold uppercase tracking-wide text-slate-700">
            {trayPieces.length > 0 ? 'Elige una pieza' : '¡Imagen completa!'}
          </p>
          {totalPages > 1 && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setTrayPage((p) => Math.max(0, p - 1))}
                disabled={safePage === 0}
                aria-label="Piezas anteriores"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-700 shadow disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-[11px] font-extrabold text-slate-700">
                {safePage + 1}/{totalPages}
              </span>
              <button
                type="button"
                onClick={() => setTrayPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={safePage >= totalPages - 1}
                aria-label="Siguientes piezas"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-700 shadow disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        <div className="lea-puzzle-pieces flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          {visibleTray.map((pIdx) => {
            const desc = ordered[pIdx];
            const vb = `${desc.vx} ${desc.vy} ${desc.vw} ${desc.vh}`;
            const selected = selectedPiece === pIdx;
            return (
              <button
                key={pIdx}
                type="button"
                draggable
                onDragStart={(ev) => {
                  setSelectedPiece(pIdx);
                  ev.dataTransfer.setData('text/plain', String(pIdx));
                }}
                onClick={(e) => {
                  audioEngine.playSfx('pop');
                  emitEffectFromEvent(e, 'tap', world.particleType);
                  setSelectedPiece(pIdx);
                }}
                aria-label={`Pieza del rompecabezas ${pIdx + 1}`}
                className={`lea-btn-tactile overflow-hidden rounded-xl border-2 transition-all ${
                  fit.isUltraCompactHeight
                    ? 'h-12 w-16'
                    : fit.isCompactHeight
                      ? 'h-14 w-20'
                      : 'h-16 w-22 sm:h-18 sm:w-24'
                } ${
                  selected
                    ? 'scale-105 border-amber-400 ring-4 ring-amber-300 shadow-lg'
                    : 'border-white bg-white shadow'
                }`}
              >
                <PuzzleMasterIllustration worldId={worldId} composition={composition} viewBox={vb} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
