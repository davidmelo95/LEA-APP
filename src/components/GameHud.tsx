import React from 'react';
import { Home, Volume2, Lightbulb, RotateCcw, ArrowRight, Star } from 'lucide-react';
import { CompanionArt } from '../art/CompanionArt';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { WORLDS } from '../data/worlds';
import { emitEffectFromEvent } from '../engine/effectsBus';
import { useViewportFit } from '../hooks/useViewportFit';
import { CompanionAccessoryId, CompanionId, CompanionMood, WorldId } from '../types/lea';

interface TopBarProps {
  title: string;
  worldId: WorldId;
  onHome: () => void;
  onReplayAudio?: () => void;
  onHint?: () => void;
  showHintBtn?: boolean;
  rightSlot?: React.ReactNode;
  compact?: boolean;
}

export const ChildTopBar: React.FC<TopBarProps> = ({
  title,
  worldId,
  onHome,
  onReplayAudio,
  onHint,
  showHintBtn = false,
  rightSlot,
  compact = false,
}) => {
  const world = WORLDS[worldId];
  const fit = useViewportFit();
  const isTight = compact || fit.isUltraCompactHeight || fit.isCompactHeight;

  return (
    <header
      className={`flex shrink-0 items-center justify-between gap-2 ${
        isTight ? 'mb-1.5' : 'mb-2.5'
      }`}
      data-hud-topbar="true"
    >
      <button
        type="button"
        onClick={onHome}
        aria-label="Volver al menú principal"
        data-testid="hud-back"
        className="lea-btn-tactile flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-slate-800 sm:h-13 sm:w-13"
      >
        <Home className="h-6 w-6" strokeWidth={2.5} />
      </button>

      <div className="min-w-0 flex-1 text-center">
        <h1
          className={`truncate font-bold tracking-tight ${
            fit.isUltraCompactHeight
              ? 'text-base sm:text-lg'
              : fit.isNarrowWidth
                ? 'text-lg'
                : 'text-xl sm:text-2xl'
          }`}
          style={{
            color: world.palette.textOnSky,
            textShadow: world.palette.isDarkSky
              ? '0 2px 10px rgba(0,0,0,0.45)'
              : '0 2px 8px rgba(255,255,255,0.9)',
          }}
        >
          {title}
        </h1>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        {showHintBtn && onHint && (
          <button
            type="button"
            onClick={(e) => {
              emitEffectFromEvent(e, 'hint', world.particleType, { color: '#fbbf24' });
              onHint();
            }}
            aria-label="Pedir una pista"
            data-testid="hud-hint"
            className="lea-btn-tactile flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400 text-amber-950 sm:h-13 sm:w-13"
          >
            <Lightbulb className="h-6 w-6" strokeWidth={2.5} />
          </button>
        )}
        {onReplayAudio && (
          <button
            type="button"
            onClick={(e) => {
              emitEffectFromEvent(e, 'tap', world.particleType);
              onReplayAudio();
            }}
            aria-label="Escuchar la instrucción otra vez"
            data-testid="hud-audio"
            className="lea-btn-tactile flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-white sm:h-13 sm:w-13"
          >
            <Volume2 className="h-6 w-6" strokeWidth={2.5} />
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
  mood: CompanionMood;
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
  const fit = useViewportFit();
  const ultra = fit.isUltraCompactHeight;
  const compact = fit.isCompactHeight;

  return (
    <div
      className={`shrink-0 ${ultra ? 'mb-1.5' : compact ? 'mb-2' : 'mb-3'}`}
      data-hud-instruction="true"
    >
      <div
        className={`lea-card flex items-center gap-2 sm:gap-3 ${
          ultra ? 'px-2.5 py-1' : compact ? 'px-3 py-1.5' : 'px-4 py-2.5'
        }`}
      >
        {showCompanion && (
          <button
            type="button"
            onClick={onReplay}
            aria-label="Tocar al acompañante para escuchar de nuevo"
            className="shrink-0 rounded-xl p-0.5 transition-transform active:scale-95"
          >
            <CompanionArt
              id={companionId}
              accessory={accessoryId}
              mood={mood}
              size={ultra ? 36 : compact ? 44 : 54}
              className={
                mood === 'happy' || mood === 'celebrate'
                  ? 'animate-lea-celebrate'
                  : 'animate-lea-float'
              }
            />
          </button>
        )}

        <div className="min-w-0 flex-1">
          <p
            className={`font-bold leading-tight text-slate-800 ${
              ultra
                ? 'line-clamp-1 text-xs sm:text-sm'
                : compact
                  ? 'line-clamp-2 text-sm sm:text-base'
                  : 'line-clamp-2 text-base sm:text-lg'
            }`}
          >
            {text}
          </p>

          {/* Compact inline progress indicator on tight screens to save vertical height */}
          {typeof round === 'number' && typeof totalRounds === 'number' && totalRounds > 0 && (
            <div
              className={`flex items-center gap-1.5 ${ultra ? 'mt-0.5' : 'mt-1.5'}`}
              aria-label={`Actividad ${round} de ${totalRounds}`}
              data-hud-progress="true"
            >
              {Array.from({ length: totalRounds }, (_, i) => {
                const done = i < round - 1;
                const active = i === round - 1;
                return (
                  <span
                    key={i}
                    className={`rounded-full transition-all duration-300 ${
                      ultra ? 'h-2' : 'h-2.5'
                    } ${
                      done
                        ? 'w-2.5 bg-emerald-500 shadow-sm'
                        : active
                          ? 'w-6 bg-amber-400 shadow-sm'
                          : 'w-2.5 bg-slate-200'
                    }`}
                  />
                );
              })}
              <span className="ml-1 text-[11px] font-extrabold text-slate-500">
                {round}/{totalRounds}
              </span>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onReplay}
          aria-label="Repetir instrucción en voz alta"
          className="lea-btn-tactile flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-400 text-amber-950"
        >
          <Volume2 className="h-6 w-6" strokeWidth={2.6} />
        </button>
      </div>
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
  const fit = useViewportFit();
  const ultra = fit.isUltraCompactHeight;

  return (
    <div className="relative mx-auto flex min-h-0 w-full max-w-2xl flex-1 items-center justify-center py-1">
      {!reducedMotion && (
        <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
          {Array.from({ length: 22 }, (_, i) => (
            <span
              key={i}
              className="lea-confetti-piece absolute rounded-sm"
              style={{
                left: `${(i * 4.5 + 2) % 98}%`,
                top: '-24px',
                width: 9 + (i % 3) * 3,
                height: 11 + (i % 2) * 5,
                backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                animation: `lea-confetti-fall ${2.1 + (i % 5) * 0.35}s linear ${(i % 6) * 0.12}s forwards`,
              }}
            />
          ))}
        </div>
      )}

      <div
        className={`lea-card animate-lea-pop flex w-full text-center ${
          ultra
            ? 'flex-row items-center justify-between gap-4 px-5 py-3 text-left'
            : 'flex-col items-center px-5 py-5 sm:px-7 sm:py-7'
        }`}
      >
        <div className={`flex ${ultra ? 'items-center gap-3' : 'flex-col items-center'}`}>
          {showCompanion && (
            <CompanionArt
              id={companionId}
              accessory={accessoryId}
              mood="celebrate"
              size={ultra ? 74 : fit.isCompactHeight ? 84 : 104}
              className="animate-lea-celebrate shrink-0"
            />
          )}

          <div>
            <div
              className={`flex items-center gap-2 ${ultra ? 'justify-start' : 'mb-2 justify-center'}`}
              aria-label={`Ganaste ${stars} estrellas`}
            >
              {[1, 2, 3].map((idx) => (
                <Star
                  key={idx}
                  className={`${ultra ? 'h-8 w-8' : 'h-11 w-11 sm:h-13 sm:w-13'} transition-transform ${
                    idx <= stars
                      ? 'fill-amber-400 text-amber-500 drop-shadow-md'
                      : 'fill-slate-200 text-slate-300'
                  }`}
                  strokeWidth={2}
                />
              ))}
            </div>

            <h2 className={`${ultra ? 'text-xl' : 'text-2xl sm:text-3xl'} font-bold text-slate-800`}>
              ¡Lo lograste!
            </h2>
            <p className="mt-0.5 text-sm font-semibold text-slate-600 sm:text-base">{subtitle}</p>
          </div>
        </div>

        <div className={`flex flex-col items-center ${ultra ? 'gap-2' : 'mt-4 w-full gap-4'}`}>
          <div
            className="flex items-center gap-2.5 rounded-2xl px-4 py-2"
            style={{ backgroundColor: world.palette.badgeBg }}
          >
            <WorldObjectArt kind={world.rewardObject} size={ultra ? 34 : 42} />
            <div className="text-left">
              <div className="text-[11px] font-bold uppercase tracking-wide text-slate-600">
                Tesoro de {world.shortName}
              </div>
              <div className="text-sm font-bold text-slate-800 sm:text-base">+1 {world.rewardName}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {onNextLevel && (
              <button
                type="button"
                onClick={onNextLevel}
                className="lea-btn-tactile flex min-h-12 items-center gap-1.5 rounded-2xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white sm:px-5 sm:text-base"
              >
                {nextLevelTitle ? `Siguiente` : 'Siguiente nivel'}
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onPlayAgain}
              className="lea-btn-tactile flex min-h-12 items-center gap-1.5 rounded-2xl bg-emerald-500 px-4 py-2 text-sm font-bold text-white sm:px-5 sm:text-base"
            >
              <RotateCcw className="h-4 w-4" />
              Otra vez
            </button>
            <button
              type="button"
              onClick={onHome}
              className="lea-btn-tactile flex min-h-12 items-center gap-1.5 rounded-2xl bg-sky-500 px-4 py-2 text-sm font-bold text-white sm:px-5 sm:text-base"
            >
              Más juegos
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
