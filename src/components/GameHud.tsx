import React from 'react';
import { ArrowLeft, Home, Volume2, Lightbulb, RotateCcw, ArrowRight, Star, Sparkles } from 'lucide-react';
import { CompanionArt } from '../art/CompanionArt';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { WORLDS } from '../data/worlds';
import { emitEffectFromEvent } from '../engine/effectsBus';
import { useViewportFit } from '../hooks/useViewportFit';
import { CompanionAccessoryId, CompanionId, CompanionMood, WorldId } from '../types/lea';

interface TopBarProps {
  title: string;
  worldId: WorldId;
  /** Goes one step back (submenu/map/home) */
  onBack?: () => void;
  /** Goes directly to Home */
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
  onBack,
  onHome,
  onReplayAudio,
  onHint,
  showHintBtn = false,
  rightSlot,
  compact = false,
}) => {
  const world = WORLDS[worldId] ?? WORLDS.hadas;
  const fit = useViewportFit();
  const isTight = compact || fit.isUltraCompactHeight || fit.isCompactHeight;
  const showSeparateBack = Boolean(onBack);

  return (
    <header
      className={`flex shrink-0 items-center justify-between gap-1.5 sm:gap-2 ${
        isTight ? 'mb-1' : 'mb-2'
      }`}
      data-hud-topbar="true"
    >
      <div className="flex shrink-0 items-center gap-1.5">
        {showSeparateBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Regresar"
            data-testid="hud-back"
            className="lea-btn-tactile flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/95 text-slate-800 border-2 border-white"
          >
            <ArrowLeft className="h-6 w-6" strokeWidth={2.7} />
          </button>
        )}
        <button
          type="button"
          onClick={onHome}
          aria-label="Ir al inicio"
          data-testid={showSeparateBack ? 'hud-home' : 'hud-back'}
          className="lea-btn-tactile flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/95 text-sky-700 border-2 border-white"
        >
          <Home className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.5} />
        </button>
      </div>

      <div className="min-w-0 flex-1 text-center px-1">
        <div
          className="inline-flex max-w-full items-center gap-1.5 rounded-full px-3 py-1"
          style={{
            background: world.palette.isDarkSky
              ? 'rgba(15, 23, 42, 0.36)'
              : 'rgba(255, 255, 255, 0.56)',
            backdropFilter: 'blur(6px)',
          }}
        >
          <h1
            className={`truncate font-black tracking-tight ${
              fit.isUltraCompactHeight
                ? 'text-sm sm:text-base'
                : fit.isNarrowWidth
                  ? 'text-base'
                  : 'text-lg sm:text-xl'
            }`}
            style={{
              color: world.palette.isDarkSky ? '#ffffff' : '#0f172a',
              textShadow: world.palette.isDarkSky
                ? '0 2px 6px rgba(0,0,0,0.45)'
                : '0 1px 0 rgba(255,255,255,0.9)',
            }}
          >
            {title}
          </h1>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        {showHintBtn && onHint && (
          <button
            type="button"
            onClick={(e) => {
              emitEffectFromEvent(e, 'hint', world.particleType, { color: '#fbbf24' });
              onHint();
            }}
            aria-label="Pedir una pista"
            data-testid="hud-hint"
            className="lea-btn-tactile flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400 text-amber-950 border-2 border-amber-200"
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
            className="lea-btn-tactile flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-b from-orange-400 to-orange-500 text-white border-2 border-orange-200"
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
  mechanicBadge?: string;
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
  mechanicBadge,
}) => {
  const fit = useViewportFit();
  const ultra = fit.isUltraCompactHeight;
  const compact = fit.isCompactHeight;

  return (
    <div
      className={`shrink-0 ${ultra ? 'mb-1' : compact ? 'mb-1.5' : 'mb-2.5'}`}
      data-hud-instruction="true"
    >
      <div
        className={`lea-cloud-banner flex items-center gap-2 sm:gap-3 ${
          ultra ? 'px-2.5 py-1' : compact ? 'px-3 py-1.5' : 'px-4 py-2'
        }`}
      >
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
              size={ultra ? 36 : compact ? 44 : 52}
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
            className={`font-extrabold leading-tight text-slate-800 ${
              ultra
                ? 'line-clamp-1 text-xs sm:text-sm'
                : compact
                  ? 'line-clamp-2 text-sm sm:text-base'
                  : 'line-clamp-2 text-base sm:text-lg'
            }`}
          >
            {text}
          </p>

          {typeof round === 'number' && typeof totalRounds === 'number' && totalRounds > 0 && (
            <div
              className={`flex items-center gap-1.5 ${ultra ? 'mt-0.5' : 'mt-1'}`}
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
              <span className="ml-1 text-[11px] font-black text-slate-600">
                {round}/{totalRounds}
              </span>
              {mechanicBadge && !ultra && (
                <span className="ml-1 hidden sm:inline-block rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-black text-sky-700">
                  {mechanicBadge}
                </span>
              )}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onReplay}
          aria-label="Repetir instrucción en voz alta"
          className="lea-btn-tactile flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-b from-amber-300 to-amber-400 text-amber-950 border-2 border-amber-200"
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
  const world = WORLDS[worldId] ?? WORLDS.hadas;
  const fit = useViewportFit();
  const ultra = fit.isUltraCompactHeight;

  return (
    <div
      data-testid="session-result-card"
      className="relative mx-auto flex min-h-0 w-full max-w-2xl flex-1 items-center justify-center py-1"
    >
      {!reducedMotion && (
        <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => (
            <span
              key={i}
              className="lea-confetti-piece absolute rounded-sm"
              style={{
                left: `${(i * 4.2 + 2) % 98}%`,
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
              size={ultra ? 74 : fit.isCompactHeight ? 88 : 112}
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
                  className={`${ultra ? 'h-8 w-8' : 'h-12 w-12 sm:h-14 sm:w-14'} transition-transform ${
                    idx <= stars
                      ? 'fill-amber-400 text-amber-500 drop-shadow-md'
                      : 'fill-slate-200 text-slate-300'
                  }`}
                  strokeWidth={2}
                />
              ))}
            </div>

            <h2 className={`${ultra ? 'text-xl' : 'text-2xl sm:text-3xl'} font-black text-slate-800`}>
              ¡Lo lograste!
            </h2>
            <p className="mt-0.5 text-sm font-bold text-slate-600 sm:text-base">{subtitle}</p>
          </div>
        </div>

        <div className={`flex flex-col items-center ${ultra ? 'gap-2' : 'mt-4 w-full gap-4'}`}>
          <div
            className="flex items-center gap-2.5 rounded-2xl px-4 py-2 border-2 border-white shadow-sm"
            style={{ backgroundColor: world.palette.badgeBg }}
          >
            <WorldObjectArt kind={world.rewardObject} size={ultra ? 34 : 44} />
            <div className="text-left">
              <div className="text-[11px] font-extrabold uppercase tracking-wide text-slate-600">
                Tesoro de {world.shortName}
              </div>
              <div className="text-sm font-black text-slate-800 sm:text-base">+1 {world.rewardName}</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 w-full">
            {onNextLevel && (
              <button
                type="button"
                data-testid="result-continue-btn"
                onClick={onNextLevel}
                className="lea-btn-tactile flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 px-6 py-2.5 text-base font-black text-white shadow-lg sm:text-lg"
              >
                <Sparkles className="h-5 w-5" />
                <span>{nextLevelTitle ? nextLevelTitle : 'Continuar'}</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            )}
            <button
              type="button"
              data-testid="result-repeat-btn"
              onClick={onPlayAgain}
              className="lea-btn-tactile flex min-h-12 items-center gap-1.5 rounded-2xl bg-emerald-500 px-4 py-2 text-sm font-black text-white sm:px-5 sm:text-base"
            >
              <RotateCcw className="h-4 w-4" />
              Repetir
            </button>
            <button
              type="button"
              data-testid="result-home-btn"
              onClick={onHome}
              className="lea-btn-tactile flex min-h-12 items-center gap-1.5 rounded-2xl bg-sky-500 px-4 py-2 text-sm font-black text-white sm:px-5 sm:text-base"
            >
              <Home className="h-4 w-4" />
              Inicio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ExitConfirmModalProps {
  open: boolean;
  companionId: CompanionId;
  onStay: () => void;
  onConfirmExit: () => void;
}

/**
 * Gentle visual + spoken confirmation modal when attempting to exit an active game with progress (§9).
 */
export const ExitConfirmModal: React.FC<ExitConfirmModalProps> = ({
  open,
  companionId,
  onStay,
  onConfirmExit,
}) => {
  if (!open) return null;
  return (
    <div
      data-testid="exit-confirm-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="¿Quieres salir de este juego?"
    >
      <div className="lea-card animate-lea-pop w-full max-w-sm p-5 text-center flex flex-col items-center gap-3">
        <CompanionArt id={companionId} mood="curious" size={88} />
        <h2 className="text-xl font-black text-slate-800">¿Quieres salir del juego?</h2>
        <p className="text-sm font-bold text-slate-600">
          Ya casi terminas esta aventura. ¿Seguimos jugando o salimos?
        </p>
        <div className="flex w-full gap-2.5 mt-1">
          <button
            type="button"
            data-testid="exit-stay-btn"
            onClick={onStay}
            className="lea-btn-tactile flex-1 min-h-12 rounded-2xl bg-emerald-500 text-white font-black text-base"
          >
            Seguir jugando
          </button>
          <button
            type="button"
            data-testid="exit-confirm-btn"
            onClick={onConfirmExit}
            className="lea-btn-tactile flex-1 min-h-12 rounded-2xl bg-slate-200 text-slate-800 font-black text-base"
          >
            Salir
          </button>
        </div>
      </div>
    </div>
  );
};
