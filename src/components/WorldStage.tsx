import React from 'react';
import { getWorldBackdrop } from '../art/worldBackdrops';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { WORLDS } from '../data/worlds';
import { useViewportFit } from '../hooks/useViewportFit';
import { WorldId, WorldTheme } from '../types/lea';
import { EffectsLayer } from './EffectsLayer';
import { WorldInteractiveProps } from './WorldInteractiveProps';

interface Props {
  worldId: WorldId;
  reducedMotion?: boolean;
  quietAmbient?: boolean;
  /** Locks the stage to exact 100dvh zero-scroll during active game sessions (§1) */
  gameplayMode?: boolean;
  children: React.ReactNode;
}

const AMBIENT_SLOTS = [
  { left: '5%', top: '16%', delay: '0s', size: 22 },
  { left: '16%', top: '62%', delay: '1.1s', size: 18 },
  { left: '84%', top: '18%', delay: '0.6s', size: 24 },
  { left: '91%', top: '58%', delay: '1.8s', size: 20 },
  { left: '49%', top: '10%', delay: '2.2s', size: 17 },
  { left: '30%', top: '80%', delay: '1.5s', size: 19 },
  { left: '72%', top: '76%', delay: '0.9s', size: 21 },
];

/**
 * Layer 2: Multi-trajectory animated midground scenery tailored to each world's sceneFamily (§5).
 */
const LivingMidgroundLayer: React.FC<{ world: WorldTheme; reducedMotion: boolean }> = ({
  world,
  reducedMotion,
}) => {
  if (reducedMotion) return null;

  if (world.sceneFamily === 'underwater') {
    return (
      <div className="pointer-events-none fixed inset-0 overflow-hidden opacity-75" aria-hidden="true">
        <div className="animate-lea-swim absolute left-0 top-[26%]">
          <WorldObjectArt kind="pez" size={44} />
        </div>
        <div
          className="animate-lea-swim absolute left-0 top-[68%]"
          style={{ animationDelay: '-7s', animationDuration: '20s' }}
        >
          <WorldObjectArt kind="pez" size={32} />
        </div>
        <div className="animate-lea-sway absolute bottom-0 left-[6%] opacity-70">
          <WorldObjectArt kind="coral" size={64} />
        </div>
        <div
          className="animate-lea-sway absolute bottom-0 right-[8%] opacity-70"
          style={{ animationDelay: '-1.8s' }}
        >
          <WorldObjectArt kind="coral" size={58} />
        </div>
      </div>
    );
  }

  if (world.sceneFamily === 'fairy' || world.sceneFamily === 'forest') {
    return (
      <div className="pointer-events-none fixed inset-0 overflow-hidden opacity-80" aria-hidden="true">
        <div className="animate-lea-fairy absolute left-[8%] top-[22%]">
          <WorldObjectArt kind={world.sceneFamily === 'fairy' ? 'alaHada' : 'mariposa'} size={42} />
        </div>
        <div
          className="animate-lea-fairy absolute right-[12%] top-[34%]"
          style={{ animationDelay: '-3.2s' }}
        >
          <WorldObjectArt kind="mariposa" size={36} />
        </div>
        <div className="animate-lea-sway absolute bottom-0 left-[5%] opacity-75">
          <WorldObjectArt kind="florMagica" size={52} />
        </div>
        <div
          className="animate-lea-sway absolute bottom-0 right-[6%] opacity-75"
          style={{ animationDelay: '-2.1s' }}
        >
          <WorldObjectArt kind="hongoBosque" size={50} />
        </div>
      </div>
    );
  }

  if (world.sceneFamily === 'space') {
    return (
      <div className="pointer-events-none fixed inset-0 overflow-hidden opacity-80" aria-hidden="true">
        <div className="animate-lea-float-slow absolute right-[9%] top-[14%]">
          <WorldObjectArt kind="planeta" size={54} />
        </div>
        <div className="animate-lea-fairy absolute left-[8%] top-[30%]">
          <WorldObjectArt kind="cohete" size={44} />
        </div>
      </div>
    );
  }

  if (world.sceneFamily === 'ice') {
    return (
      <div className="pointer-events-none fixed inset-0 overflow-hidden opacity-75" aria-hidden="true">
        <div className="animate-lea-spin-slow absolute left-[8%] top-[20%]">
          <WorldObjectArt kind="copo" size={44} />
        </div>
        <div
          className="animate-lea-spin-slow absolute right-[10%] top-[28%]"
          style={{ animationDuration: '16s' }}
        >
          <WorldObjectArt kind="cristal" size={42} />
        </div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden opacity-70" aria-hidden="true">
      <div className="animate-lea-float-slow absolute left-[6%] top-[24%]">
        <WorldObjectArt kind={world.objects[2] ?? world.rewardObject} size={42} />
      </div>
      <div
        className="animate-lea-float absolute right-[8%] top-[30%]"
        style={{ animationDelay: '1.2s' }}
      >
        <WorldObjectArt kind={world.objects[3] ?? world.rewardObject} size={38} />
      </div>
    </div>
  );
};

/**
 * Orientation-adaptive vector horizon for worlds without painted .jpg backdrops.
 */
const AdaptiveVectorBackdrop: React.FC<{ world: WorldTheme; isPortrait: boolean }> = ({
  world,
  isPortrait,
}) => {
  return (
    <svg
      className="pointer-events-none fixed inset-0 h-full w-full opacity-45"
      viewBox={isPortrait ? '0 0 600 1000' : '0 0 1200 600'}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      {isPortrait ? (
        <g>
          <circle cx="480" cy="140" r="78" fill="#ffffff" opacity="0.22" />
          <path d="M0 780 Q180 680 360 760 T600 720 V1000 H0 Z" fill="#ffffff" opacity="0.22" />
          <path d="M0 860 Q200 790 420 870 T600 840 V1000 H0 Z" fill={world.palette.accent} opacity="0.28" />
        </g>
      ) : (
        <g>
          <circle cx="980" cy="120" r="74" fill="#ffffff" opacity="0.22" />
          <path d="M0 440 Q260 350 560 430 T1200 390 V600 H0 Z" fill="#ffffff" opacity="0.22" />
          <path d="M0 500 Q340 430 700 500 T1200 470 V600 H0 Z" fill={world.palette.accent} opacity="0.26" />
        </g>
      )}
    </svg>
  );
};

export const WorldStage: React.FC<Props> = ({
  worldId,
  reducedMotion = false,
  quietAmbient = false,
  gameplayMode = false,
  children,
}) => {
  const world = WORLDS[worldId];
  const fit = useViewportFit();
  const backdropUrl = getWorldBackdrop(worldId, fit.isPortrait);

  const renderParticle = (idx: number, size: number) => {
    switch (world.particleType) {
      case 'bubbles':
        return (
          <span
            className="block rounded-full border-2 border-white/75 bg-white/30"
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
          <svg width={size} height={size} viewBox="0 0 24 24" className="opacity-90">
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
            style={{ width: size * 0.62, height: size * 0.62 }}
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
            className="block rounded-tl-full rounded-br-full opacity-80"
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
      {/* Layer 1: Orientation-Aware 2.5D Backdrop */}
      {backdropUrl ? (
        <div
          className="pointer-events-none fixed inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-700"
          style={{
            backgroundImage: `url(${backdropUrl})`,
            opacity: gameplayMode ? 0.55 : 0.72,
          }}
          aria-hidden="true"
        />
      ) : (
        <AdaptiveVectorBackdrop world={world} isPortrait={fit.isPortrait} />
      )}

      {/* Layer 2: Multi-Trajectory Living Midground Scenery */}
      {!quietAmbient && <LivingMidgroundLayer world={world} reducedMotion={reducedMotion} />}

      {/* Layer 3: Soft Atmospheric Depth Vignette for Crisp Contrast */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background: world.palette.isDarkSky
            ? 'linear-gradient(180deg, rgba(15,23,42,0.38) 0%, rgba(15,23,42,0.12) 48%, rgba(15,23,42,0.3) 100%)'
            : 'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.24) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Layer 4: Ambient Animated World Particles */}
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

      {/* Layer 5: Interactive Tappable World Props (Visible on ALL devices!) */}
      <WorldInteractiveProps
        worldId={worldId}
        quietAmbient={quietAmbient}
        gameplayMode={gameplayMode}
      />

      {/* Layer 6: Foreground Game / Navigation Content */}
      <div
        className={`relative z-10 mx-auto flex w-full max-w-5xl flex-col ${
          gameplayMode
            ? 'min-h-0 flex-1 overflow-hidden px-1 sm:px-3'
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
