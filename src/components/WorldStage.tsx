import React, { useState } from 'react';
import { WORLDS } from '../data/worlds';
import { WORLD_BACKDROPS } from '../art/worldBackdrops';
import { WorldId } from '../types/lea';

interface Props {
  worldId: WorldId;
  reducedMotion?: boolean;
  quietAmbient?: boolean;
  children: React.ReactNode;
}

const PARTICLE_SEEDS = [
  { left: '7%', top: '18%', delay: '0s', size: 14 },
  { left: '16%', top: '68%', delay: '1.1s', size: 10 },
  { left: '84%', top: '22%', delay: '0.6s', size: 16 },
  { left: '90%', top: '62%', delay: '1.8s', size: 12 },
  { left: '28%', top: '12%', delay: '2.2s', size: 11 },
  { left: '72%', top: '14%', delay: '1.4s', size: 13 },
];

/**
 * Multi-layered living world stage (§29.3):
 * Layer 1: Unified 2.5D illustrated key-art backdrop (or bespoke SVG landscape for fireflies/dinosaurs)
 * Layer 2: Soft ambient parallax particles (calmed during focus tasks or disabled under reducedMotion)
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

  const showParticles = !reducedMotion && !quietAmbient;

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
          {/* Subtle contrast veil ensuring game typography and options stay crisp */}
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
        /* Layered bespoke SVG scenery for Torre de las Luciérnagas & Mundo de Dinosaurios (or image fallback) */
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
          <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
            <defs>
              <linearGradient id={`sky_${worldId}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={world.palette.skyTop} />
                <stop offset="100%" stopColor={world.palette.skyBottom} />
              </linearGradient>
            </defs>
            <rect width="1440" height="900" fill={`url(#sky_${worldId})`} />
            {worldId === 'luciernagas' ? (
              <g>
                <circle cx="1220" cy="140" r="68" fill="#fef08a" opacity="0.9" />
                <path d="M0 720 Q360 610 720 710 T1440 680 L1440 900 L0 900 Z" fill="#3b0764" opacity="0.65" />
                <path d="M0 780 Q440 700 900 790 T1440 760 L1440 900 L0 900 Z" fill="#2e1065" opacity="0.85" />
                {/* Glowing lantern silhouettes */}
                <rect x="130" y="210" width="38" height="48" rx="14" fill="#fde047" opacity="0.82" />
                <rect x="1260" y="290" width="34" height="44" rx="12" fill="#fde047" opacity="0.78" />
                <rect x="210" y="420" width="28" height="36" rx="10" fill="#fbbf24" opacity="0.68" />
              </g>
            ) : (
              <g>
                {/* Mundo de Dinosaurios soft prehistoric valley */}
                <circle cx="190" cy="130" r="64" fill="#fef08a" opacity="0.85" />
                <path d="M980 650 L1140 370 L1320 650 Z" fill="#92400e" opacity="0.45" />
                <path d="M1115 415 L1140 370 L1165 415 Z" fill="#fb923c" opacity="0.55" />
                <path d="M0 710 Q380 590 760 690 T1440 660 L1440 900 L0 900 Z" fill="#34d399" opacity="0.58" />
                <path d="M0 780 Q500 700 1000 790 T1440 750 L1440 900 L0 900 Z" fill="#10b981" opacity="0.78" />
              </g>
            )}
          </svg>
        </div>
      )}

      {/* Layer 2: Soft Ambient Particles (edges only, never obstructing central gameplay) */}
      {showParticles && (
        <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
          {PARTICLE_SEEDS.map((p, idx) => (
            <div
              key={idx}
              className={
                world.particleType === 'bubbles' || world.particleType === 'fireflies'
                  ? 'absolute rounded-full animate-lea-rise'
                  : 'absolute rounded-full animate-lea-twinkle'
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

      {/* Layer 3: Foreground Interactive Content */}
      <div className="relative z-20 mx-auto flex min-h-dvh w-full max-w-[1120px] flex-col px-3 pb-8 pt-3 sm:px-6">
        {children}
      </div>
    </div>
  );
};
