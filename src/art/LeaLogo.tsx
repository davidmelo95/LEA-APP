import React from 'react';

export interface LeaLogoProps {
  variant?: 'main' | 'compact' | 'icon';
  animated?: boolean;
  className?: string;
  showTagline?: boolean;
}

/**
 * Official smiling-book mark ONLY (used for PWA/Android icon & compact icon slots, Spec §19-§20).
 * Coral cover (#e17e64), cream pages (#e8d8b9 / #fff6e1), sage bookmark (#67998c), smiling face.
 */
export const LeaBookIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 112 112"
    className={`shrink-0 select-none ${className}`}
    role="img"
    aria-label="lea."
  >
    <path
      d="M3 25Q3 17 13 17H49L56 24 64 17H99Q109 17 109 25V83Q109 91 99 92L69 97Q56 109 43 97L13 92Q3 91 3 83Z"
      fill="#e17e64"
    />
    <path
      d="M10 20Q10 14 19 14Q39 13 56 29Q73 13 93 14Q102 14 102 20V80Q102 86 93 86Q70 87 56 99Q42 87 19 86Q10 86 10 80Z"
      fill="#e8d8b9"
    />
    <path
      d="M16 11Q16 5 24 5Q42 5 56 19Q70 5 88 5Q96 5 96 11V73Q96 80 89 80Q70 80 56 95Q42 80 23 80Q16 80 16 73Z"
      fill="#fff6e1"
    />
    <path d="M73 7Q80 4 86 5V26L80 22 73 27Z" fill="#67998c" />
    <ellipse cx="38" cy="44" rx="4" ry="5.5" fill="#527b6d" />
    <ellipse cx="74" cy="44" rx="4" ry="5.5" fill="#527b6d" />
    <path
      d="M49 51Q56 59 63 51"
      stroke="#67998c"
      strokeWidth="4"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

/**
 * Official LEA brand wordmark matching LEA_diseno_aprobado.html (Spec §19).
 * Smiling open storybook + lowercase rounded "le" (#406d5f) + "a." (#88699c).
 * Permanent brand identity independent of the active world; ~108x40px on mobile.
 */
export const LeaLogo: React.FC<LeaLogoProps> = ({
  variant = 'compact',
  className = '',
  showTagline = false,
}) => {
  if (variant === 'icon') {
    return <LeaBookIcon className={className || 'h-10 w-10'} />;
  }

  const sizeClass =
    variant === 'main'
      ? 'h-11 w-[119px] sm:h-12 sm:w-[130px]'
      : 'h-10 w-[108px] sm:h-[44px] sm:w-[118px]';

  return (
    <div
      className={`inline-flex shrink-0 select-none flex-col items-start ${className}`}
      data-testid="lea-official-logo"
    >
      <svg
        viewBox="0 0 180 66"
        className={`${sizeClass} block`}
        role="img"
        aria-label="lea."
      >
        <g transform="translate(2 7) scale(.51)">
          <path
            d="M3 25Q3 17 13 17H49L56 24 64 17H99Q109 17 109 25V83Q109 91 99 92L69 97Q56 109 43 97L13 92Q3 91 3 83Z"
            fill="#e17e64"
          />
          <path
            d="M10 20Q10 14 19 14Q39 13 56 29Q73 13 93 14Q102 14 102 20V80Q102 86 93 86Q70 87 56 99Q42 87 19 86Q10 86 10 80Z"
            fill="#e8d8b9"
          />
          <path
            d="M16 11Q16 5 24 5Q42 5 56 19Q70 5 88 5Q96 5 96 11V73Q96 80 89 80Q70 80 56 95Q42 80 23 80Q16 80 16 73Z"
            fill="#fff6e1"
          />
          <path d="M73 7Q80 4 86 5V26L80 22 73 27Z" fill="#67998c" />
          <ellipse cx="38" cy="44" rx="4" ry="5.5" fill="#527b6d" />
          <ellipse cx="74" cy="44" rx="4" ry="5.5" fill="#527b6d" />
          <path
            d="M49 51Q56 59 63 51"
            stroke="#67998c"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        </g>
        <text
          x="68"
          y="54"
          fontSize="56"
          letterSpacing="-2.5"
          fontWeight="900"
          fontFamily="ui-rounded, 'Fredoka', 'Nunito', system-ui, sans-serif"
          fill="#406d5f"
        >
          le<tspan fill="#88699c">a.</tspan>
        </text>
      </svg>
      {showTagline && (
        <span className="mt-0.5 text-[11px] font-semibold text-[#454556]">
          Leer, escribir y contar jugando
        </span>
      )}
    </div>
  );
};
