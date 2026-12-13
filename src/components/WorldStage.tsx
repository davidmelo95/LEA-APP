import React from 'react';
import { getWorldBackdrop } from '../art/worldBackdrops';
import { WORLDS } from '../data/worlds';
import { useViewportFit } from '../hooks/useViewportFit';
import { WorldId } from '../types/lea';
import { EffectsLayer } from './EffectsLayer';
import { WorldInteractiveProps } from './WorldInteractiveProps';
import { WorldSceneryLayers } from './WorldSceneryLayers';

interface Props {
  worldId: WorldId;
  reducedMotion?: boolean;
  quietAmbient?: boolean;
  /** Locks the stage to exact 100dvh zero-scroll during active game sessions */
  gameplayMode?: boolean;
  children: React.ReactNode;
}

const AMBIENT_SLOTS = [
  { left: '6%', top: '16%', delay: '0s', size: 22 },
  { left: '17%', top: '62%', delay: '1.1s', size: 18 },
  { left: '84%', top: '18%', delay: '0.6s', size: 24 },
  { left: '91%', top: '58%', delay: '1.8s', size: 20 },
  { left: '49%', top: '10%', delay: '2.2s', size: 17 },
  { left: '30%', top: '80%', delay: '1.5s', size: 19 },
  { left: '72%', top: '76%', delay: '0.9s', size: 21 },
];

export const WorldStage: React.FC<Props> = ({
  worldId,
  reducedMotion = false,
  quietAmbient = false,
  gameplayMode = false,
  children,
}) => {
  const world = WORLDS[worldId] ?? WORLDS.hadas;
  const fit = useViewportFit();
  const backdropUrl = getWorldBackdrop(world.id, fit.isPortrait);

  const renderParticle = (idx: number, size: number) => {
    switch (world.particleType) {
      case 'bubbles':
        return (
          <span
            className="block rounded-full border-2 border-white/80 bg-white/30"
            style={{ width: size, height: size }}
          />
        );
      case 'snow':
      case 'crystals':
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" className="opacity-85">
            <polygon points="12,2 20,12 12,22 4,12" fill="#e0f2fe" stroke="#ffffff" strokeWidth="1.5" />
          </svg>
        );
      case 'fairyDust':
      case 'stars':
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" className="opacity-95">
            <path
              d="M12 2 L14.8 8.8 L22 9.4 L16.5 14 L18.2 21 L12 17.3 L5.8 21 L7.5 14 L2 9.4 L9.2 8.8 Z"
              fill={idx % 2 === 0 ? '#fef08a' : '#f9a8d4'}
            />
          </svg>
        );
      case 'fireflies':
        return (
          <span
            className="block rounded-full bg-amber-200 shadow-[0_0_16px_rgba(254,240,138,0.95)]"
            style={{ width: size * 0.65, height: size * 0.65 }}
          />
        );
      case 'coins':
        return (
          <span
            className="block rounded-full border-2 border-amber-200 bg-amber-400 shadow-sm"
            style={{ width: size * 0.78, height: size * 0.78 }}
          />
        );
      case 'lightning':
      case 'sparks':
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" className="opacity-85">
            <polygon points="14,2 5,13 11,13 10,22 19,11 13,11" fill="#fde047" />
          </svg>
        );
      case 'flowers':
      case 'petals':
      case 'leaves':
      default:
        return (
          <span
            className="block rounded-tl-full rounded-br-full opacity-85"
            style={{
              width: size * 0.85,
              height: size * 0.56,
              backgroundColor: idx % 2 === 0 ? world.palette.secondary : '#86efac',
            }}
          />
        );
    }
  };

  const particleAnimClass =
    world.particleType === 'bubbles' || world.particleType === 'fireflies'
      ? 'animate-lea-rise'
      : world.particleType === 'snow' || world.particleType === 'leaves' || world.particleType === 'petals'
        ? 'animate-lea-fall'
        : 'animate-lea-twinkle';

  return (
    <div
      className={`relative w-full transition-colors duration-500 ${
        gameplayMode ? 'lea-gameplay-lock flex flex-col' : 'min-h-dvh overflow-x-hidden'
      } ${reducedMotion ? 'lea-reduced-motion' : ''}`}
      data-world-id={world.id}
      data-gameplay-mode={gameplayMode ? 'true' : 'false'}
      style={{
        background: `linear-gradient(180deg, ${world.palette.skyTop} 0%, ${world.palette.skyBottom} 100%)`,
      }}
    >
      {/* Layer 1: Orientation-Aware 2.5D Painted Backdrop (rich visibility even during gameplay) */}
      {backdropUrl && (
        <div
          className="pointer-events-none fixed inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-700"
          style={{
            backgroundImage: `url(${backdropUrl})`,
            opacity: gameplayMode ? 0.72 : 0.84,
          }}
          aria-hidden="true"
        />
      )}

      {/* Layer 2: Multi-Layer Cartoon Architecture & Animated Actors for all 32 worlds */}
      {!quietAmbient && (
        <WorldSceneryLayers
          world={world}
          isPortrait={fit.isPortrait}
          reducedMotion={reducedMotion}
        />
      )}

      {/* Layer 3: Gentle Edge Vignette for Text & HUD Contrast without washing out the world */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background: world.palette.isDarkSky
            ? 'linear-gradient(180deg, rgba(15,23,42,0.34) 0%, rgba(15,23,42,0.06) 50%, rgba(15,23,42,0.28) 100%)'
            : 'linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0.14) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Layer 4: Ambient World Particles */}
      {!quietAmbient && (
        <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
          {AMBIENT_SLOTS.map((slot, idx) => (
            <div
              key={idx}
              className={`absolute ${particleAnimClass}`}
              style={{
                left: slot.left,
                top: slot.top,
                animationDelay: slot.delay,
              }}
            >
              {renderParticle(idx, slot.size)}
            </div>
          ))}
        </div>
      )}

      {/* Layer 5: Interactive Tappable World Props (kept on hub/menu screens so they never collide with gameplay controls) */}
      {!gameplayMode && (
        <WorldInteractiveProps
          worldId={world.id}
          quietAmbient={quietAmbient}
          gameplayMode={gameplayMode}
        />
      )}

      {/* Layer 6: Foreground Game / Navigation Content */}
      <div
        className={`relative z-10 mx-auto flex w-full max-w-5xl flex-col ${
          gameplayMode
            ? 'min-h-0 flex-1 overflow-hidden px-1.5 sm:px-3'
            : 'min-h-dvh px-3 pb-10 pt-3 sm:px-6 sm:pt-5'
        }`}
      >
        {children}
      </div>

      {/* Global GPU Micro-Interaction & Celebration Effects Layer */}
      <EffectsLayer reducedMotion={reducedMotion} />
    </div>
  );
};
