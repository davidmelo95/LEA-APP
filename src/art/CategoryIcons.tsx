import React from 'react';
import { HomeCategoryId } from '../types/lea';

export type CategoryArtKind = 'book' | 'pencil' | 'math' | 'puzzle' | 'gift' | 'sounds' | 'alphabet' | 'syllables' | 'words' | 'phrase' | 'story';

/**
 * Exact approved pastel category vector illustrations from LEA_diseno_aprobado.html.
 */
export const CategoryArtIcon: React.FC<{
  kind: CategoryArtKind;
  className?: string;
}> = ({ kind, className = '' }) => {
  return (
    <svg viewBox="0 0 80 80" width="68" height="68" className={className} aria-hidden="true">
      {kind === 'book' && (
        <>
          <path
            d="M40 21Q23 10 7 18V62Q25 52 40 66Q55 52 73 62V18Q56 10 40 21Z"
            fill="#b79bd5"
            stroke="#987cbb"
            strokeWidth="1.5"
          />
          <path
            d="M40 21V66M14 29Q25 25 33 33M14 39Q25 35 33 43M47 33Q57 25 66 29M47 43Q57 35 66 39"
            stroke="#fff9ff"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <path d="M18 13l4-7 4 7-4 7z" fill="#f6ce76" />
        </>
      )}
      {kind === 'sounds' && <g><circle cx="30" cy="39" r="26" fill="#e7d7f4"/><text x="30" y="51" textAnchor="middle" fontSize="34" fontWeight="750" fill="#715692">a</text><path d="M55 31Q65 39 55 47M62 22Q79 39 62 56" stroke="#789e8d" strokeWidth="4" fill="none" strokeLinecap="round"/></g>}
      {kind === 'alphabet' && <g>{['A','B','C'].map((letter,i)=><g key={letter} transform={`translate(${7+i*18} ${8+i*11})`}><rect width="29" height="34" rx="8" fill={['#b9d9c5','#e5c2d5','#d0c2ea'][i]}/><text x="14.5" y="25" textAnchor="middle" fontSize="22" fontWeight="750" fill="#514363">{letter}</text></g>)}</g>}
      {kind === 'syllables' && <g>{['ma','pa','sa'].map((letter,i)=><g key={letter} transform={`translate(${i%2===0?6:42} ${i===2?44:12})`}><rect width="32" height="28" rx="9" fill={['#dfc3e8','#f4d8a0','#c5e1d1'][i]}/><text x="16" y="19" fontSize="15" fontWeight="750" textAnchor="middle" fill="#524266">{letter}</text></g>)}</g>}
      {kind === 'words' && <g><rect x="5" y="17" width="34" height="36" rx="9" fill="#c6d9ee"/><rect x="41" y="17" width="34" height="36" rx="9" fill="#ecd5aa"/><text x="22" y="40" fontSize="18" fontWeight="750" textAnchor="middle" fill="#365777">ca</text><text x="58" y="40" fontSize="18" fontWeight="750" textAnchor="middle" fill="#76532b">sa</text><path d="M20 63H60" stroke="#86ad9b" strokeWidth="5" strokeLinecap="round"/></g>}
      {kind === 'phrase' && <g><rect x="7" y="12" width="66" height="52" rx="12" fill="#d5e5ef"/><circle cx="20" cy="26" r="6" fill="#e2b66e"/><path d="M32 26H60M17 40H62M17 49H48" stroke="#6387a2" strokeWidth="4" strokeLinecap="round"/></g>}
      {kind === 'story' && <g><path d="M7 18Q25 9 40 23Q55 9 73 18V63Q55 54 40 67Q25 54 7 63Z" fill="#d5c4e7" stroke="#9e86ba" strokeWidth="1.5"/><path d="M40 23V67" stroke="#fff" strokeWidth="2"/><circle cx="24" cy="34" r="8" fill="#f3d486"/><path d="M12 52L24 42 35 52Z" fill="#84af99"/><path d="M48 32H65M48 42H62M48 52H65" stroke="#fff" strokeWidth="3" strokeLinecap="round"/></g>}
      {kind === 'pencil' && (
        <g transform="rotate(33 40 40)">
          <rect x="28" y="9" width="24" height="45" rx="6" fill="#e6b761" />
          <rect x="28" y="6" width="24" height="14" rx="5" fill="#e3a2ad" />
          <path d="M28 54L40 74 52 54Z" fill="#e5c7a2" />
          <path d="M35 66L40 74 45 66Z" fill="#5d566b" />
          <path d="M35 25V50" stroke="#ffe4a2" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}
      {kind === 'math' && (
        <>
          <g transform="rotate(-8 24 29)">
            <rect x="5" y="10" width="38" height="38" rx="11" fill="#7db39b" />
            <text x="24" y="37" fontSize="28" textAnchor="middle" fontWeight="800" fill="#ffffff">
              1
            </text>
          </g>
          <g transform="rotate(8 54 48)">
            <rect x="36" y="30" width="38" height="38" rx="11" fill="#e3ad77" />
            <text x="55" y="57" fontSize="27" textAnchor="middle" fontWeight="800" fill="#ffffff">
              2
            </text>
          </g>
          <path d="M57 7V21M50 14H64" stroke="#8caac8" strokeWidth="5" strokeLinecap="round" />
        </>
      )}
      {kind === 'puzzle' && (
        <>
          <path
            d="M8 12H30C24 31 48 31 41 12H66V34C46 26 46 52 66 44V67H44C51 48 26 48 32 67H8V45C26 52 26 26 8 34Z"
            fill="#91b6d4"
            stroke="#739dbc"
            strokeWidth="1.5"
          />
          <circle cx="59" cy="8" r="5" fill="#f4ca77" />
        </>
      )}
      {kind === 'gift' && (
        <>
          <rect x="11" y="32" width="58" height="38" rx="8" fill="#b5a0d8" />
          <rect x="6" y="23" width="68" height="16" rx="6" fill="#cab6e7" />
          <path d="M40 23V70" stroke="#f1d091" strokeWidth="11" />
          <path
            d="M40 23Q12 22 18 8Q25-3 40 23Q55-3 62 8Q68 22 40 23Z"
            fill="#f2ca7f"
          />
        </>
      )}
    </svg>
  );
};

export const HOME_CATEGORIES: Array<{
  id: HomeCategoryId;
  label: string;
  art: CategoryArtKind;
  tileBg: string;
}> = [
  { id: 'reading', label: 'Lectura', art: 'book', tileBg: '#f0e5fa' },
  { id: 'writing', label: 'Escritura', art: 'pencil', tileBg: '#fff0d6' },
  { id: 'math', label: 'Matemáticas', art: 'math', tileBg: '#e2f0e4' },
  { id: 'games', label: 'Juegos', art: 'puzzle', tileBg: '#e2edf7' },
];

export const StarGlyphIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 19,
  className = '',
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M12 2L15 8.5 22 9.5 17 15 18.5 22 12 18.5 5.5 22 7 15 2 9.5 9 8.5Z"
      fill="#eabb5c"
    />
  </svg>
);

export const PlayTriangleIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 24,
  className = '',
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M8 4Q6 3 6 6V18Q6 21 8 20L20 13Q22 12 20 11Z" fill="currentColor" />
  </svg>
);

export const ListenSpeakerIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 22,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14" />
  </svg>
);

export const BottomNavIcon: React.FC<{
  kind: 'home' | 'map' | 'rewards' | 'settings';
  className?: string;
}> = ({ kind, className = '' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {kind === 'home' && <path d="M3 10L12 3 21 10V21H15V14H9V21H3Z" />}
    {kind === 'map' && <path d="M3 5L9 3 15 5 21 3V19L15 21 9 19 3 21ZM9 3V19M15 5V21" />}
    {kind === 'rewards' && (
      <path d="M3 8H21V13H3ZM5 13V21H19V13M12 8V21M12 8Q3 8 5 3Q9 0 12 8Q15 0 19 3Q21 8 12 8Z" />
    )}
    {kind === 'settings' && (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2V5M12 19V22M2 12H5M19 12H22M5 5L7 7M17 17L19 19M19 5L17 7M7 17L5 19" />
      </>
    )}
  </svg>
);
