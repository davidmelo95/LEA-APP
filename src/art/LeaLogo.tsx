import React from 'react';

export interface LeaLogoProps {
  variant?: 'main' | 'compact' | 'icon';
  animated?: boolean;
  className?: string;
  showTagline?: boolean;
}

/**
 * Official LEA illustrated brand logo (Spec §11).
 * Features a warm 2.5D glowing magic storybook, smiling golden star,
 * soft rainbow light rays, and sculptural playful LEA lettering.
 */
export const LeaLogo: React.FC<LeaLogoProps> = ({
  variant = 'compact',
  animated = true,
  className = '',
  showTagline = false,
}) => {
  if (variant === 'icon') {
    return (
      <svg
        viewBox="0 0 120 120"
        className={`shrink-0 select-none ${className}`}
        role="img"
        aria-label="LEA"
      >
        <defs>
          <linearGradient id="lea-icon-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="52%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
          <linearGradient id="lea-icon-star" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <linearGradient id="lea-icon-book-l" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e0f2fe" />
          </linearGradient>
          <linearGradient id="lea-icon-book-r" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fffbeb" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
        </defs>
        <rect width="120" height="120" rx="28" fill="url(#lea-icon-bg)" />
        <circle cx="60" cy="48" r="38" fill="rgba(255,255,255,0.18)" />
        {/* Rainbow magic glow */}
        <path
          d="M28 60 Q60 18 92 60"
          fill="none"
          stroke="#fde047"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M35 60 Q60 28 85 60"
          fill="none"
          stroke="#f472b6"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.75"
        />
        {/* Open storybook */}
        <path
          d="M19 67 C32 58 49 60 60 68 C71 60 88 58 101 67 L96 86 C84 79 70 81 60 87 C50 81 36 79 24 86 Z"
          fill="#fb7185"
        />
        <path
          d="M23 64 C35 55 50 58 60 66 L60 84 C50 77 36 75 26 81 Z"
          fill="url(#lea-icon-book-l)"
        />
        <path
          d="M97 64 C85 55 70 58 60 66 L60 84 C70 77 84 75 94 81 Z"
          fill="url(#lea-icon-book-r)"
        />
        {/* Floating smiling star */}
        <g className={animated ? 'animate-lea-float' : ''}>
          <path
            d="M60 15 L67.5 31.5 L85.5 33.8 L72.2 46.2 L75.7 64 L60 55.2 L44.3 64 L47.8 46.2 L34.5 33.8 L52.5 31.5 Z"
            fill="url(#lea-icon-star)"
            stroke="#ffffff"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <circle cx="54.5" cy="40" r="2.2" fill="#451a03" />
          <circle cx="65.5" cy="40" r="2.2" fill="#451a03" />
          <path
            d="M55.5 45.5 Q60 49.5 64.5 45.5"
            fill="none"
            stroke="#451a03"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </g>
        {/* LEA wordmark */}
        <text
          x="60"
          y="108"
          textAnchor="middle"
          fontFamily="Fredoka, Quicksand, system-ui, sans-serif"
          fontWeight="700"
          fontSize="24"
          letterSpacing="2"
          fill="#ffffff"
        >
          LEA
        </text>
      </svg>
    );
  }

  const isMain = variant === 'main';

  return (
    <div
      className={`inline-flex items-center gap-2 select-none ${className}`}
      data-testid="lea-official-logo"
    >
      {/* Magic Storybook + Star Emblem */}
      <svg
        viewBox="0 0 84 74"
        width={isMain ? 56 : 38}
        height={isMain ? 50 : 34}
        className="shrink-0 overflow-visible drop-shadow-xs"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lea-emblem-star" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <linearGradient id="lea-emblem-cover" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#0ea5e9" />
          </linearGradient>
        </defs>
        {/* Soft aura */}
        <ellipse cx="42" cy="44" rx="34" ry="20" fill="#fef08a" opacity="0.35" />
        {/* Sparkles */}
        <g className={animated ? 'animate-lea-sparkle' : ''}>
          <path d="M12 22 L14 17 L16 22 L21 24 L16 26 L14 31 L12 26 L7 24 Z" fill="#38bdf8" />
          <path d="M70 18 L71.5 14 L73 18 L77 19.5 L73 21 L71.5 25 L70 21 L66 19.5 Z" fill="#f472b6" />
        </g>
        {/* Book cover */}
        <path
          d="M8 46 C20 38 33 40 42 48 C51 40 64 38 76 46 L72 64 C61 58 50 60 42 66 C34 60 23 58 12 64 Z"
          fill="url(#lea-emblem-cover)"
          stroke="#ffffff"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Open pages */}
        <path
          d="M12 43 C23 36 34 38 42 46 L42 61 C34 55 24 53 15 59 Z"
          fill="#ffffff"
        />
        <path
          d="M72 43 C61 36 50 38 42 46 L42 61 C50 55 60 53 69 59 Z"
          fill="#fffbeb"
        />
        <line x1="20" y1="47" x2="34" y2="50" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="20" y1="53" x2="32" y2="55" stroke="#c4b5fd" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="64" y1="47" x2="50" y2="50" stroke="#fcd34d" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="64" y1="53" x2="52" y2="55" stroke="#fda4af" strokeWidth="2.2" strokeLinecap="round" />
        {/* Floating smiling star */}
        <g className={animated ? 'animate-lea-float' : ''}>
          <path
            d="M42 6 L47.8 18.6 L61.6 20.4 L51.4 30 L54 43.8 L42 37.1 L30 43.8 L32.6 30 L22.4 20.4 L36.2 18.6 Z"
            fill="url(#lea-emblem-star)"
            stroke="#ffffff"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="38" cy="25" r="1.8" fill="#451a03" />
          <circle cx="46" cy="25" r="1.8" fill="#451a03" />
          <path d="M38.5 29.2 Q42 32.5 45.5 29.2" fill="none" stroke="#451a03" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>

      {/* Sculpted LEA Wordmark */}
      <div className="flex flex-col leading-none">
        <div
          className={`flex items-baseline font-bold tracking-tight ${
            isMain ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl'
          }`}
          style={{
            fontFamily: 'Fredoka, Quicksand, system-ui, sans-serif',
            textShadow: '0 2px 0 rgba(255,255,255,0.95), 0 4px 10px rgba(79,70,229,0.22)',
          }}
        >
          <span className="text-rose-500">L</span>
          <span className="text-amber-500">E</span>
          <span className="text-sky-500">A</span>
        </div>
        {showTagline && (
          <span className="mt-0.5 text-[10px] font-bold tracking-wide text-indigo-700/85 sm:text-xs">
            Lee · Escribe · Aprende
          </span>
        )}
      </div>
    </div>
  );
};
