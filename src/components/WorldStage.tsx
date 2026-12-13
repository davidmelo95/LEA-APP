import React, { useEffect, useState } from 'react';
import { WORLDS } from '../data/worlds';
import { WORLD_BACKDROPS } from '../art/worldBackdrops';
import { WorldInteractiveProps } from './WorldInteractiveProps';
import { WorldId } from '../types/lea';

interface Props {
  worldId: WorldId;
  reducedMotion?: boolean;
  quietAmbient?: boolean;
  children: React.ReactNode;
}

const PARTICLE_SEEDS = [
  { left: '6%', top: '16%', delay: '0s', size: 15 },
  { left: '14%', top: '66%', delay: '1.1s', size: 11 },
  { left: '85%', top: '20%', delay: '0.6s', size: 16 },
  { left: '91%', top: '58%', delay: '1.8s', size: 13 },
  { left: '26%', top: '10%', delay: '2.2s', size: 12 },
  { left: '74%', top: '12%', delay: '1.4s', size: 14 },
  { left: '4%', top: '42%', delay: '2.6s', size: 10 },
  { left: '94%', top: '38%', delay: '0.9s', size: 11 },
];

/**
 * Multi-layered living world stage (§29.3):
 * Layer 1: Unified 2.5D illustrated key-art backdrop OR bespoke multi-layered SVG landscape for all 12 worlds
 * Layer 2: Soft ambient parallax particles + clickable interactive scenic props (calmed under reducedMotion/quietAmbient)
 * Layer 3: High-contrast pedagogical content foreground
 */
export const WorldStage: React.FC<Props> = ({
  worldId,
  reducedMotion = false,
  quietAmbient = false,
  children,
}) => {
  const world = WORLDS[worldId];
  const backdropUrl = WORLD_BACKDROPS[worldId];
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [worldId]);

  const showLivingEffects = !reducedMotion && !quietAmbient;

  const renderBespokeLandscape = () => {
    switch (worldId) {
      case 'luciernagas':
        return (
          <g>
            <circle cx="1220" cy="145" r="72" fill="#fef08a" opacity="0.92" />
            <circle cx="1220" cy="145" r="105" fill="#fef08a" opacity="0.2" />
            <path d="M0 700 Q360 590 720 695 T1440 660 L1440 900 L0 900 Z" fill="#3b0764" opacity="0.65" />
            <path d="M0 780 Q440 700 900 790 T1440 755 L1440 900 L0 900 Z" fill="#2e1065" opacity="0.88" />
            <rect x="120" y="210" width="42" height="54" rx="16" fill="#fde047" opacity="0.85" />
            <rect x="1250" y="280" width="38" height="48" rx="14" fill="#fde047" opacity="0.8" />
            <rect x="210" y="420" width="30" height="38" rx="11" fill="#fbbf24" opacity="0.72" />
            <rect x="1140" y="430" width="28" height="36" rx="10" fill="#fbbf24" opacity="0.7" />
          </g>
        );
      case 'baile':
        return (
          <g>
            {/* Grand arched palace windows & golden drapes */}
            <path d="M120 900 V240 Q260 120 400 240 V900 Z" fill="#ffffff" opacity="0.35" />
            <path d="M1040 900 V240 Q1180 120 1320 240 V900 Z" fill="#ffffff" opacity="0.35" />
            <path d="M0 0 Q360 120 720 45 Q1080 120 1440 0 L1440 160 Q1080 230 720 140 Q360 230 0 160 Z" fill="#f472b6" opacity="0.32" />
            <path d="M0 760 Q720 700 1440 760 L1440 900 L0 900 Z" fill="#fde68a" opacity="0.6" />
          </g>
        );
      case 'biblioteca':
        return (
          <g>
            {/* Warm cozy storybook arches & sunlit shelves */}
            <rect x="40" y="140" width="220" height="760" rx="24" fill="#d97706" opacity="0.22" />
            <rect x="1180" y="140" width="220" height="760" rx="24" fill="#d97706" opacity="0.22" />
            <circle cx="720" cy="180" r="140" fill="#fffbeb" opacity="0.45" />
            <path d="M0 770 Q420 720 720 760 T1440 740 L1440 900 L0 900 Z" fill="#b45309" opacity="0.28" />
          </g>
        );
      case 'oceano':
        return (
          <g>
            {/* Sunbeams underwater + coral reef hills */}
            <polygon points="280,0 440,0 600,900 140,900" fill="#e0f2fe" opacity="0.16" />
            <polygon points="880,0 1060,0 1240,900 720,900" fill="#e0f2fe" opacity="0.14" />
            <path d="M0 700 Q340 600 680 710 T1440 670 L1440 900 L0 900 Z" fill="#0369a1" opacity="0.55" />
            <path d="M0 785 Q480 720 960 800 T1440 770 L1440 900 L0 900 Z" fill="#0c4a6e" opacity="0.72" />
            <circle cx="150" cy="760" r="56" fill="#fb7185" opacity="0.45" />
            <circle cx="1290" cy="750" r="64" fill="#f59e0b" opacity="0.42" />
          </g>
        );
      case 'robots':
        return (
          <g>
            {/* Friendly bright blueprint hills & playful gears */}
            <circle cx="170" cy="210" r="78" fill="none" stroke="#3b82f6" strokeWidth="16" strokeDasharray="24 14" opacity="0.25" />
            <circle cx="1260" cy="260" r="64" fill="none" stroke="#f97316" strokeWidth="14" strokeDasharray="20 12" opacity="0.25" />
            <path d="M0 730 Q360 660 720 720 T1440 700 L1440 900 L0 900 Z" fill="#93c5fd" opacity="0.45" />
            <path d="M0 800 Q480 745 960 810 T1440 780 L1440 900 L0 900 Z" fill="#60a5fa" opacity="0.5" />
          </g>
        );
      default:
        return (
          <g>
            {/* Mundo de Dinosaurios soft prehistoric valley */}
            <circle cx="190" cy="130" r="68" fill="#fef08a" opacity="0.88" />
            <path d="M980 650 L1140 360 L1320 650 Z" fill="#92400e" opacity="0.42" />
            <path d="M1115 415 L1140 360 L1165 415 Z" fill="#fb923c" opacity="0.58" />
            <path d="M0 710 Q380 590 760 690 T1440 660 L1440 900 L0 900 Z" fill="#34d399" opacity="0.58" />
            <path d="M0 780 Q500 700 1000 790 T1440 750 L1440 900 L0 900 Z" fill="#10b981" opacity="0.78" />
          </g>
        );
    }
  };

  return (
    <div
      className="relative min-h-dvh w-full overflow-x-hidden transition-colors duration-500"
      style={{
        background: `linear-gradient(180deg, ${world.palette.skyTop} 0%, ${world.palette.skyBottom} 100%)`,
      }}
      data-world-stage={worldId}
    >
      {/* Layer 1: Illustrated World Backdrop */}
      {backdropUrl && !imgFailed ? (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <img
            src={backdropUrl}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover opacity-90 transition-opacity duration-500"
          />
          <div
            className="absolute inset-0"
            style={{
              background: world.palette.isDarkSky
                ? 'radial-gradient(circle at 50% 42%, rgba(30, 27, 75, 0.25), rgba(15, 23, 42, 0.45))'
                : 'radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0.04))',
            }}
          />
        </div>
      ) : (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
          <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
            <defs>
              <linearGradient id={`sky_${worldId}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={world.palette.skyTop} />
                <stop offset="100%" stopColor={world.palette.skyBottom} />
              </linearGradient>
            </defs>
            <rect width="1440" height="900" fill={`url(#sky_${worldId})`} />
            {renderBespokeLandscape()}
          </svg>
        </div>
      )}

      {/* Layer 2A: Soft Ambient Particles (edges only) */}
      {showLivingEffects && (
        <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
          {PARTICLE_SEEDS.map((p, idx) => (
            <div
              key={idx}
              className={
                world.particleType === 'bubbles' || world.particleType === 'fireflies'
                  ? 'animate-lea-rise absolute rounded-full'
                  : 'animate-lea-twinkle absolute rounded-full'
              }
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
                animationDelay: p.delay,
                background:
                  world.particleType === 'fireflies' || world.particleType === 'stars'
                    ? 'radial-gradient(circle, #fef08a 0%, rgba(254,240,138,0) 75%)'
                    : world.particleType === 'bubbles'
                      ? 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9), rgba(186,230,253,0.35))'
                      : 'rgba(255, 255, 255, 0.72)',
                border:
                  world.particleType === 'bubbles' ? '1.5px solid rgba(255,255,255,0.8)' : 'none',
              }}
            />
          ))}
        </div>
      )}

      {/* Layer 2B: Living Clickable Interactive Props on Scenic Corners */}
      {showLivingEffects && <WorldInteractiveProps worldId={worldId} />}

      {/* Layer 3: Foreground Interactive Content */}
      <div className="relative z-20 mx-auto flex min-h-dvh w-full max-w-[1120px] flex-col px-3 pb-8 pt-3 sm:px-6">
        {children}
      </div>
    </div>
  );
};
