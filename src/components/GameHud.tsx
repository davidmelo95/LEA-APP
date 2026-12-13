import React from 'react';
import { Home, Volume2, Lightbulb, RotateCcw, ArrowRight, Star } from 'lucide-react';
import { CompanionArt } from '../art/CompanionArt';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { WORLDS } from '../data/worlds';
import { CompanionAccessoryId, CompanionId, WorldId } from '../types/lea';

interface TopBarProps {
  title: string;
  worldId: WorldId;
  onHome: () => void;
  onReplayAudio?: () => void;
  onHint?: () => void;
  showHintBtn?: boolean;
  rightSlot?: React.ReactNode;
}

export const ChildTopBar: React.FC<TopBarProps> = ({
  title,
  worldId,
  onHome,
  onReplayAudio,
  onHint,
  showHintBtn = false,
  rightSlot,
}) => {
  const world = WORLDS[worldId];

  return (
    <header className="mb-3 flex items-center justify-between gap-3">
      <button
        type="button"
        onClick={onHome}
        aria-label="Volver al menú principal"
        className="lea-btn-tactile flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-slate-800"
      >
        <Home className="h-7 w-7" strokeWidth={2.5} />
      </button>

      <div className="min-w-0 flex-1 text-center">
        <h1
          className="truncate text-xl font-bold tracking-tight sm:text-3xl"
          style={{
            color: world.palette.textOnSky,
            textShadow: world.palette.isDarkSky
              ? '0 2px 10px rgba(0,0,0,0.4)'
              : '0 2px 8px rgba(255,255,255,0.85)',
          }}
        >
          {title}
        </h1>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {showHintBtn && onHint && (
          <button
            type="button"
            onClick={onHint}
            aria-label="Pedir una pista"
            className="lea-btn-tactile flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400 text-amber-950"
          >
            <Lightbulb className="h-7 w-7" strokeWidth={2.5} />
          </button>
        )}
        {onReplayAudio && (
          <button
            type="button"
            onClick={onReplayAudio}
            aria-label="Escuchar la instrucción otra vez"
            className="lea-btn-tactile flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 text-white"
          >
            <Volume2 className="h-7 w-7" strokeWidth={2.5} />
          </button>
        )}
        {rightSlot}
      </div>
    </header>
  );
};

interface PromptBannerProps {
  text: string;
  companionId: CompanionId;
  accessoryId: CompanionAccessoryId;
  showCompanion: boolean;
  mood: 'idle' | 'happy' | 'thinking' | 'encourage';
  onReplay: () => void;
  round?: number;
  totalRounds?: number;
}

export const InstructionBanner: React.FC<PromptBannerProps> = ({
  text,
  companionId,
  accessoryId,
  showCompanion,
  mood,
  onReplay,
  round,
  totalRounds,
}) => {
  return (
    <div className="mb-4">
      <div className="lea-card flex items-center gap-3 px-4 py-3 sm:px-5">
        {showCompanion && (
          <button
            type="button"
            onClick={onReplay}
            aria-label="Tocar al acompañante para escuchar de nuevo"
            className="shrink-0 rounded-2xl p-0.5 transition-transform active:scale-95"
          >
            <CompanionArt
              id={companionId}
              accessory={accessoryId}
              mood={mood}
              size={60}
              className={mood === 'happy' ? 'animate-lea-celebrate' : 'animate-lea-float'}
            />
          </button>
        )}

        <p className="min-w-0 flex-1 text-lg font-bold leading-snug text-slate-800 sm:text-xl">
          {text}
        </p>

        <button
          type="button"
          onClick={onReplay}
          aria-label="Repetir instrucción en voz alta"
          className="lea-btn-tactile flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-400 text-amber-950"
        >
          <Volume2 className="h-7 w-7" strokeWidth={2.6} />
        </button>
      </div>

      {typeof round === 'number' && typeof totalRounds === 'number' && totalRounds > 0 && (
        <div
          className="mt-2.5 flex items-center justify-center gap-2"
          aria-label={`Actividad ${round} de ${totalRounds}`}
        >
          {Array.from({ length: totalRounds }, (_, i) => {
            const done = i < round - 1;
            const active = i === round - 1;
            return (
              <span
                key={i}
                className={`h-3.5 rounded-full transition-all duration-300 ${
                  done
                    ? 'w-3.5 bg-emerald-500 shadow-sm'
                    : active
                      ? 'w-8 bg-amber-400 shadow-sm'
                      : 'w-3.5 bg-white/75'
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

interface ResultProps {
  stars: 1 | 2 | 3;
  worldId: WorldId;
  companionId: CompanionId;
  accessoryId: CompanionAccessoryId;
  showCompanion: boolean;
  subtitle: string;
  reducedMotion: boolean;
  nextLevelTitle?: string;
  onNextLevel?: () => void;
  onPlayAgain: () => void;
  onHome: () => void;
}

const CONFETTI_COLORS = ['#fb7185', '#fbbf24', '#34d399', '#38bdf8', '#a78bfa', '#f97316'];

export const SessionResultCard: React.FC<ResultProps> = ({
  stars,
  worldId,
  companionId,
  accessoryId,
  showCompanion,
  subtitle,
  reducedMotion,
  nextLevelTitle,
  onNextLevel,
  onPlayAgain,
  onHome,
}) => {
  const world = WORLDS[worldId];

  return (
    <div className="relative mx-auto my-auto w-full max-w-xl py-4">
      {!reducedMotion && (
        <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => (
            <span
              key={i}
              className="lea-confetti-piece absolute rounded-sm"
              style={{
                left: `${(i * 4.2 + 2) % 98}%`,
                top: '-24px',
                width: 10 + (i % 3) * 4,
                height: 12 + (i % 2) * 6,
                backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                animation: `lea-confetti-fall ${2.2 + (i % 5) * 0.35}s linear ${(i % 6) * 0.12}s forwards`,
              }}
            />
          ))}
        </div>
      )}

      <div className="lea-card animate-lea-pop flex flex-col items-center px-6 py-8 text-center">
        {showCompanion && (
          <CompanionArt
            id={companionId}
            accessory={accessoryId}
            mood="happy"
            size={112}
            className="mb-2 animate-lea-celebrate"
          />
        )}

        <div className="mb-3 flex items-center justify-center gap-3" aria-label={`Ganaste ${stars} estrellas`}>
          {[1, 2, 3].map((idx) => (
            <Star
              key={idx}
              className={`h-14 w-14 transition-transform ${
                idx <= stars
                  ? 'fill-amber-400 text-amber-500 drop-shadow-md'
                  : 'fill-slate-200 text-slate-300'
              }`}
              strokeWidth={2}
            />
          ))}
        </div>

        <h2 className="text-3xl font-bold text-slate-800">¡Lo lograste!</h2>
        <p className="mt-1 text-base font-semibold text-slate-600">{subtitle}</p>

        {/* World-specific collectible reward */}
        <div
          className="mt-5 flex items-center gap-3 rounded-2xl px-5 py-3"
          style={{ backgroundColor: world.palette.badgeBg }}
        >
          <WorldObjectArt kind={world.rewardObject} size={46} />
          <div className="text-left">
            <div className="text-xs font-bold uppercase tracking-wide text-slate-600">
              Tesoro de {world.shortName}
            </div>
            <div className="text-lg font-bold text-slate-800">+1 {world.rewardName}</div>
          </div>
        </div>

        <div className="mt-7 flex w-full flex-wrap items-center justify-center gap-3">
          {onNextLevel && (
            <button
              type="button"
              onClick={onNextLevel}
              className="lea-btn-tactile flex min-h-14 items-center gap-2 rounded-2xl bg-indigo-600 px-6 py-3 text-lg font-bold text-white"
            >
              {nextLevelTitle ? `Siguiente: ${nextLevelTitle}` : 'Siguiente nivel'}
              <ArrowRight className="h-5 w-5" />
            </button>
          )}
          <button
            type="button"
            onClick={onPlayAgain}
            className="lea-btn-tactile flex min-h-14 items-center gap-2 rounded-2xl bg-emerald-500 px-6 py-3 text-lg font-bold text-white"
          >
            <RotateCcw className="h-5 w-5" />
            Jugar otra vez
          </button>
          <button
            type="button"
            onClick={onHome}
            className="lea-btn-tactile flex min-h-14 items-center gap-2 rounded-2xl bg-sky-500 px-6 py-3 text-lg font-bold text-white"
          >
            Más aventuras
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
