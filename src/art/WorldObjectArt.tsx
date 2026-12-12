import React from 'react';
import { WorldObjectKind } from '../types/lea';

interface Props {
  kind: WorldObjectKind;
  size?: number;
  className?: string;
}

/**
 * Unified 2.5D storybook vector library for all 8 worlds' countable & collectible objects.
 * Soft rounded geometry, warm inner highlights, no harsh black outlines.
 */
export const WorldObjectArt: React.FC<Props> = ({ kind, size = 56, className = '' }) => {
  const renderShape = () => {
    switch (kind) {
      case 'perla':
        return (
          <g>
            <circle cx="32" cy="34" r="21" fill="url(#pearlGrad)" stroke="#99f6e4" strokeWidth="2.5" />
            <ellipse cx="25" cy="25" rx="7" ry="4.5" transform="rotate(-25 25 25)" fill="#ffffff" opacity="0.88" />
            <circle cx="40" cy="42" r="3" fill="#f9a8d4" opacity="0.45" />
            <defs>
              <radialGradient id="pearlGrad" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="55%" stopColor="#e0f2fe" />
                <stop offset="100%" stopColor="#c4b5fd" />
              </radialGradient>
            </defs>
          </g>
        );
      case 'concha':
        return (
          <g>
            <path d="M10 38 C10 18 22 12 32 12 C42 12 54 18 54 38 C54 46 44 50 32 50 C20 50 10 46 10 38 Z" fill="#fbcfe8" stroke="#f472b6" strokeWidth="2.5" />
            <path d="M32 13 L32 49 M22 15 L26 48 M42 15 L38 48 M14 24 L21 47 M50 24 L43 47" stroke="#f472b6" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
            <ellipse cx="32" cy="49" rx="10" ry="4" fill="#f9a8d4" />
            <circle cx="24" cy="24" r="3" fill="#ffffff" opacity="0.7" />
          </g>
        );
      case 'estrellaMar':
        return (
          <g>
            <path d="M32 9 L38.5 23.5 L54 25 L42.5 35.5 L45.5 51 L32 43.2 L18.5 51 L21.5 35.5 L10 25 L25.5 23.5 Z" fill="#fb7185" stroke="#fda4af" strokeWidth="2.5" strokeLinejoin="round" />
            <circle cx="32" cy="31" r="4" fill="#ffe4e6" opacity="0.8" />
            <circle cx="32" cy="19" r="2" fill="#ffe4e6" />
            <circle cx="21" cy="28" r="2" fill="#ffe4e6" />
            <circle cx="43" cy="28" r="2" fill="#ffe4e6" />
          </g>
        );
      case 'coral':
        return (
          <g>
            <path d="M26 54 C26 40 20 36 16 28 C14 23 19 20 22 24 C24 27 26 32 28 32 L28 16 C28 11 35 11 35 16 L35 28 C38 26 42 20 46 21 C50 22 49 28 45 31 C40 35 37 42 37 54 Z" fill="#fb923c" stroke="#fdba74" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="31.5" cy="18" r="2.2" fill="#fff7ed" opacity="0.8" />
            <circle cx="44" cy="25" r="2" fill="#fff7ed" opacity="0.8" />
          </g>
        );
      case 'pez':
        return (
          <g>
            <path d="M46 32 L57 22 L55 42 Z" fill="#fbbf24" />
            <ellipse cx="30" cy="32" rx="19" ry="13" fill="#38bdf8" stroke="#7dd3fc" strokeWidth="2" />
            <path d="M27 19 C32 25 32 39 27 45" stroke="#fef08a" strokeWidth="4" fill="none" />
            <circle cx="20" cy="29" r="3.2" fill="#1e293b" />
            <circle cx="19" cy="28" r="1.1" fill="#ffffff" />
            <path d="M16 35 Q20 38 24 35" stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'cristal':
        return (
          <g>
            <polygon points="32,7 48,25 42,54 22,54 16,25" fill="#93c5fd" stroke="#e0f2fe" strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="32,7 48,25 32,33 16,25" fill="#dbeafe" opacity="0.85" />
            <polygon points="32,33 48,25 42,54 32,54" fill="#60a5fa" opacity="0.65" />
            <circle cx="26" cy="20" r="2.5" fill="#ffffff" />
          </g>
        );
      case 'copo':
        return (
          <g stroke="#60a5fa" strokeWidth="3.5" strokeLinecap="round">
            <line x1="32" y1="10" x2="32" y2="54" />
            <line x1="12" y1="21" x2="52" y2="43" />
            <line x1="52" y1="21" x2="12" y2="43" />
            <circle cx="32" cy="32" r="7" fill="#e0f2fe" stroke="#93c5fd" strokeWidth="2.5" />
            <circle cx="32" cy="14" r="3" fill="#bfdbfe" stroke="none" />
            <circle cx="32" cy="50" r="3" fill="#bfdbfe" stroke="none" />
          </g>
        );
      case 'coronaHielo':
        return (
          <g>
            <path d="M12 45 L10 21 L23 31 L32 14 L41 31 L54 21 L52 45 Z" fill="#a5b4fc" stroke="#e0e7ff" strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="12" y="43" width="40" height="7" rx="3.5" fill="#818cf8" />
            <circle cx="32" cy="27" r="4" fill="#fef08a" />
            <circle cx="20" cy="37" r="2.5" fill="#e0f2fe" />
            <circle cx="44" cy="37" r="2.5" fill="#e0f2fe" />
          </g>
        );
      case 'pinguino':
        return (
          <g>
            <ellipse cx="32" cy="35" rx="17" ry="20" fill="#475569" />
            <ellipse cx="32" cy="39" rx="11.5" ry="14" fill="#f8fafc" />
            <circle cx="26" cy="26" r="2.6" fill="#0f172a" />
            <circle cx="38" cy="26" r="2.6" fill="#0f172a" />
            <circle cx="25.2" cy="25.2" r="0.9" fill="#ffffff" />
            <circle cx="37.2" cy="25.2" r="0.9" fill="#ffffff" />
            <polygon points="28,31 36,31 32,36" fill="#fb923c" />
            <ellipse cx="24" cy="54" rx="5" ry="2.5" fill="#fb923c" />
            <ellipse cx="40" cy="54" rx="5" ry="2.5" fill="#fb923c" />
          </g>
        );
      case 'gemaAzul':
        return (
          <g>
            <polygon points="20,14 44,14 54,28 32,54 10,28" fill="#38bdf8" stroke="#bae6fd" strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="20,14 44,14 38,28 26,28" fill="#e0f2fe" opacity="0.85" />
            <polygon points="26,28 38,28 32,54" fill="#0284c7" opacity="0.55" />
          </g>
        );
      case 'manzana':
        return (
          <g>
            <path d="M32 18 C24 12 12 18 12 32 C12 46 21 54 29 53 C31 52.8 33 52.8 35 53 C43 54 52 46 52 32 C52 18 40 12 32 18 Z" fill="#f43f5e" stroke="#fda4af" strokeWidth="2" />
            <path d="M32 18 C32 11 36 8 40 8" stroke="#78350f" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <ellipse cx="40" cy="13" rx="7" ry="4" transform="rotate(-25 40 13)" fill="#4ade80" />
            <ellipse cx="22" cy="27" rx="4" ry="7" transform="rotate(-15 22 27)" fill="#ffffff" opacity="0.45" />
          </g>
        );
      case 'florMagica':
      case 'florSolar':
      case 'florPlat': {
        const petalColor = kind === 'florSolar' ? '#fbbf24' : kind === 'florPlat' ? '#fb7185' : '#c084fc';
        const centerColor = kind === 'florSolar' ? '#fef08a' : '#fde047';
        return (
          <g>
            <circle cx="32" cy="16" r="10" fill={petalColor} />
            <circle cx="47" cy="27" r="10" fill={petalColor} />
            <circle cx="41" cy="45" r="10" fill={petalColor} />
            <circle cx="23" cy="45" r="10" fill={petalColor} />
            <circle cx="17" cy="27" r="10" fill={petalColor} />
            <circle cx="32" cy="32" r="11" fill={centerColor} stroke="#ffffff" strokeWidth="2.5" />
            <circle cx="29" cy="29" r="2.2" fill="#ffffff" opacity="0.8" />
          </g>
        );
      }
      case 'hongoBosque':
      case 'hongoPlat': {
        const capColor = kind === 'hongoPlat' ? '#ef4444' : '#f472b6';
        return (
          <g>
            <rect x="22" y="34" width="20" height="19" rx="8" fill="#fef3c7" stroke="#fde68a" strokeWidth="2" />
            <path d="M10 36 C10 17 20 11 32 11 C44 11 54 17 54 36 Z" fill={capColor} stroke="#ffffff" strokeWidth="2" />
            <circle cx="23" cy="24" r="4.2" fill="#ffffff" opacity="0.92" />
            <circle cx="39" cy="21" r="3.6" fill="#ffffff" opacity="0.92" />
            <circle cx="43" cy="31" r="2.8" fill="#ffffff" opacity="0.92" />
          </g>
        );
      }
      case 'mariposa':
        return (
          <g>
            <ellipse cx="20" cy="26" rx="12" ry="10" fill="#fbbf24" />
            <ellipse cx="44" cy="26" rx="12" ry="10" fill="#fbbf24" />
            <ellipse cx="22" cy="41" rx="9" ry="8" fill="#f472b6" />
            <ellipse cx="42" cy="41" rx="9" ry="8" fill="#f472b6" />
            <rect x="29" y="18" width="6" height="28" rx="3" fill="#4c1d95" />
            <circle cx="20" cy="26" r="3.5" fill="#fef08a" />
            <circle cx="44" cy="26" r="3.5" fill="#fef08a" />
          </g>
        );
      case 'bellota':
        return (
          <g>
            <path d="M16 28 C16 44 24 54 32 54 C40 54 48 44 48 28 Z" fill="#d97706" />
            <path d="M12 29 C12 18 22 14 32 14 C42 14 52 18 52 29 Z" fill="#92400e" />
            <line x1="32" y1="8" x2="32" y2="15" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="24" cy="37" rx="3" ry="6" fill="#fde68a" opacity="0.5" />
          </g>
        );
      case 'farol':
        return (
          <g>
            <rect x="18" y="16" width="28" height="34" rx="10" fill="#fef08a" stroke="#f59e0b" strokeWidth="3" />
            <rect x="22" y="10" width="20" height="7" rx="3.5" fill="#b45309" />
            <rect x="22" y="49" width="20" height="6" rx="3" fill="#b45309" />
            <ellipse cx="32" cy="33" rx="7" ry="11" fill="#ffffff" opacity="0.7" />
          </g>
        );
      case 'luciernaga':
        return (
          <g>
            <circle cx="32" cy="38" r="14" fill="#fef08a" opacity="0.45" />
            <ellipse cx="22" cy="26" rx="9" ry="5" transform="rotate(-20 22 26)" fill="#e0e7ff" />
            <ellipse cx="42" cy="26" rx="9" ry="5" transform="rotate(20 42 26)" fill="#e0e7ff" />
            <ellipse cx="32" cy="37" rx="9" ry="11" fill="#facc15" />
            <circle cx="32" cy="24" r="7" fill="#312e81" />
            <circle cx="29.5" cy="23" r="1.5" fill="#ffffff" />
            <circle cx="34.5" cy="23" r="1.5" fill="#ffffff" />
          </g>
        );
      case 'pincel':
        return (
          <g transform="rotate(-28 32 32)">
            <rect x="28" y="24" width="8" height="30" rx="4" fill="#a855f7" />
            <rect x="27" y="19" width="10" height="7" rx="2" fill="#e2e8f0" />
            <path d="M27 19 C26 10 32 6 32 6 C32 6 38 10 37 19 Z" fill="#fbbf24" />
          </g>
        );
      case 'coronaFloral':
        return (
          <g>
            <circle cx="32" cy="32" r="18" fill="none" stroke="#4ade80" strokeWidth="6" />
            <circle cx="32" cy="14" r="6" fill="#f472b6" />
            <circle cx="48" cy="26" r="5.5" fill="#fbbf24" />
            <circle cx="16" cy="26" r="5.5" fill="#c084fc" />
            <circle cx="22" cy="46" r="5.5" fill="#fb7185" />
            <circle cx="42" cy="46" r="5.5" fill="#38bdf8" />
          </g>
        );
      case 'escudo':
        return (
          <g>
            <path d="M32 9 L51 16 L49 34 C48 45 40 52 32 55 C24 52 16 45 15 34 L13 16 Z" fill="#2563eb" stroke="#bfdbfe" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M32 15 L45 20 L43.5 33 C42.8 41 37 46 32 49 C27 46 21.2 41 20.5 33 L19 20 Z" fill="#f43f5e" />
            <path d="M32 22 L34.8 28.5 L42 29.2 L36.5 33.8 L38.2 40.8 L32 37 L25.8 40.8 L27.5 33.8 L22 29.2 L29.2 28.5 Z" fill="#fef08a" />
          </g>
        );
      case 'rayo':
        return (
          <polygon points="36,7 16,35 30,35 26,57 48,28 34,28" fill="#facc15" stroke="#fef08a" strokeWidth="2.5" strokeLinejoin="round" />
        );
      case 'estrellaHeroe':
      case 'estrellaPlat':
      case 'estrellaFugaz':
        return (
          <g>
            <path d="M32 8 L39 23 L55 25 L43 36 L46 52 L32 44 L18 52 L21 36 L9 25 L25 23 Z" fill="#fbbf24" stroke="#fef08a" strokeWidth="2.5" strokeLinejoin="round" />
            <circle cx="28" cy="29" r="2.2" fill="#78350f" />
            <circle cx="36" cy="29" r="2.2" fill="#78350f" />
            <path d="M29 35 Q32 38 35 35" stroke="#78350f" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'capa':
        return (
          <g>
            <path d="M22 14 L42 14 L52 52 C42 47 22 47 12 52 Z" fill="#e11d48" stroke="#fda4af" strokeWidth="2" />
            <circle cx="32" cy="16" r="5" fill="#facc15" />
          </g>
        );
      case 'medalla':
        return (
          <g>
            <path d="M22 10 L30 28 L20 28 L14 10 Z" fill="#3b82f6" />
            <path d="M42 10 L34 28 L44 28 L50 10 Z" fill="#ef4444" />
            <circle cx="32" cy="39" r="16" fill="#fbbf24" stroke="#fef08a" strokeWidth="3" />
            <path d="M32 29 L34.8 35 L41 35.8 L36.5 40 L37.8 46 L32 43 L26.2 46 L27.5 40 L23 35.8 L29.2 35 Z" fill="#ffffff" />
          </g>
        );
      case 'moneda':
        return (
          <g>
            <circle cx="32" cy="32" r="21" fill="#f59e0b" stroke="#fef08a" strokeWidth="3" />
            <circle cx="32" cy="32" r="15" fill="#fbbf24" />
            <rect x="29" y="21" width="6" height="22" rx="3" fill="#fef9c3" />
          </g>
        );
      case 'bloque':
        return (
          <g>
            <rect x="12" y="12" width="40" height="40" rx="10" fill="#fbbf24" stroke="#d97706" strokeWidth="3" />
            <circle cx="19" cy="19" r="2.2" fill="#92400e" />
            <circle cx="45" cy="19" r="2.2" fill="#92400e" />
            <circle cx="19" cy="45" r="2.2" fill="#92400e" />
            <circle cx="45" cy="45" r="2.2" fill="#92400e" />
            <path d="M32 21 L35 28 L42 29 L37 34 L38.5 41 L32 37.5 L25.5 41 L27 34 L22 29 L29 28 Z" fill="#ffffff" />
          </g>
        );
      case 'planeta':
        return (
          <g>
            <ellipse cx="32" cy="34" rx="26" ry="9" transform="rotate(-18 32 34)" fill="none" stroke="#fde68a" strokeWidth="4.5" />
            <circle cx="32" cy="32" r="16" fill="#a78bfa" stroke="#ddd6fe" strokeWidth="2" />
            <path d="M18 28 Q32 24 46 30" stroke="#f9a8d4" strokeWidth="4" fill="none" opacity="0.7" />
            <path d="M9 40 Q32 44 55 28" fill="none" stroke="#fde68a" strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      case 'cohete':
        return (
          <g>
            <path d="M32 8 C42 16 44 30 42 44 L22 44 C20 30 22 16 32 8 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
            <path d="M22 36 L12 46 L22 45 Z" fill="#f43f5e" />
            <path d="M42 36 L52 46 L42 45 Z" fill="#f43f5e" />
            <circle cx="32" cy="26" r="6" fill="#38bdf8" stroke="#bae6fd" strokeWidth="2" />
            <path d="M27 45 L32 56 L37 45 Z" fill="#fb923c" />
          </g>
        );
      case 'luna':
        return (
          <path d="M40 12 C25 14 16 26 18 39 C20 50 32 56 44 52 C34 50 28 42 28 32 C28 22 33 15 40 12 Z" fill="#fef08a" stroke="#facc15" strokeWidth="2.5" strokeLinejoin="round" />
        );
      case 'satelite':
        return (
          <g>
            <rect x="8" y="25" width="14" height="14" rx="3" fill="#38bdf8" stroke="#bae6fd" strokeWidth="2" />
            <rect x="42" y="25" width="14" height="14" rx="3" fill="#38bdf8" stroke="#bae6fd" strokeWidth="2" />
            <rect x="24" y="22" width="16" height="20" rx="5" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="32" cy="32" r="4" fill="#facc15" />
          </g>
        );
      case 'huevoDino':
        return (
          <g>
            <path d="M32 10 C45 10 50 28 48 40 C46 50 40 55 32 55 C24 55 18 50 16 40 C14 28 19 10 32 10 Z" fill="#fef3c7" stroke="#fde68a" strokeWidth="2.5" />
            <circle cx="25" cy="29" r="4.5" fill="#34d399" />
            <circle cx="39" cy="38" r="5" fill="#34d399" />
            <circle cx="36" cy="22" r="3" fill="#6ee7b7" />
          </g>
        );
      case 'huella':
        return (
          <g fill="#059669">
            <ellipse cx="32" cy="40" rx="13" ry="11" />
            <ellipse cx="19" cy="22" rx="4.5" ry="7" transform="rotate(-18 19 22)" />
            <ellipse cx="32" cy="17" rx="4.5" ry="7.5" />
            <ellipse cx="45" cy="22" rx="4.5" ry="7" transform="rotate(18 45 22)" />
          </g>
        );
      case 'hojaDino':
        return (
          <g>
            <path d="M14 50 C14 26 28 12 52 12 C52 36 38 50 14 50 Z" fill="#22c55e" stroke="#86efac" strokeWidth="2" />
            <path d="M14 50 L44 20" stroke="#dcfce7" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );
      case 'dinoBebe':
        return (
          <g>
            <ellipse cx="34" cy="40" rx="14" ry="12" fill="#34d399" />
            <circle cx="26" cy="24" r="11" fill="#34d399" />
            <circle cx="23" cy="22" r="2.2" fill="#064e3b" />
            <path d="M20 28 Q24 31 28 28" stroke="#064e3b" strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="35" cy="17" r="3" fill="#fbbf24" />
            <circle cx="42" cy="25" r="3" fill="#fbbf24" />
            <circle cx="47" cy="34" r="3" fill="#fbbf24" />
          </g>
        );
      case 'gemaAmbar':
      default:
        return (
          <g>
            <polygon points="32,8 50,24 44,52 20,52 14,24" fill="#f59e0b" stroke="#fde68a" strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="32,8 50,24 32,32 14,24" fill="#fef08a" opacity="0.7" />
          </g>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
    >
      {renderShape()}
    </svg>
  );
};
