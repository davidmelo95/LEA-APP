import React from 'react';
import { CompanionAccessoryId, CompanionId } from '../types/lea';

export interface CompanionInfo {
  id: CompanionId;
  name: string;
  role: string;
  color: string;
}

export const COMPANIONS: CompanionInfo[] = [
  { id: 'coral', name: 'Coral', role: 'Sirena exploradora', color: '#14b8a6' },
  { id: 'chispa', name: 'Chispa', role: 'Dragón amigable', color: '#f97316' },
  { id: 'bit', name: 'Bit', role: 'Robot curioso', color: '#3b82f6' },
  { id: 'brisa', name: 'Brisa', role: 'Hada luminosa', color: '#a855f7' },
  { id: 'astro', name: 'Astro', role: 'Astronauta', color: '#6366f1' },
  { id: 'dino', name: 'Dino', role: 'Dinosaurio bebé', color: '#10b981' },
];

export const ACCESSORIES: { id: CompanionAccessoryId; name: string; unlockStars: number }[] = [
  { id: 'none', name: 'Sin accesorio', unlockStars: 0 },
  { id: 'flor', name: 'Flor mágica', unlockStars: 3 },
  { id: 'estrella', name: 'Diadema estrella', unlockStars: 6 },
  { id: 'lentes', name: 'Lentes sabios', unlockStars: 9 },
  { id: 'corona', name: 'Corona dorada', unlockStars: 12 },
  { id: 'capa', name: 'Capa brillante', unlockStars: 15 },
];

interface Props {
  id: CompanionId;
  accessory?: CompanionAccessoryId;
  mood?: 'idle' | 'happy' | 'thinking' | 'encourage';
  size?: number;
  className?: string;
}

export const CompanionArt: React.FC<Props> = ({
  id,
  accessory = 'none',
  mood = 'idle',
  size = 88,
  className = '',
}) => {
  const renderAccessory = () => {
    if (accessory === 'corona') {
      return (
        <path
          d="M36 22 L39 10 L46 17 L50 8 L54 17 L61 10 L64 22 Z"
          fill="#fbbf24"
          stroke="#fef08a"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      );
    }
    if (accessory === 'estrella') {
      return (
        <g>
          <path d="M50 6 L53 13 L61 14 L55 19 L57 26 L50 22 L43 26 L45 19 L39 14 L47 13 Z" fill="#fde047" stroke="#f59e0b" strokeWidth="1.5" />
        </g>
      );
    }
    if (accessory === 'flor') {
      return (
        <g transform="translate(60, 14)">
          <circle cx="0" cy="-6" r="5" fill="#f472b6" />
          <circle cx="6" cy="0" r="5" fill="#f472b6" />
          <circle cx="0" cy="6" r="5" fill="#f472b6" />
          <circle cx="-6" cy="0" r="5" fill="#f472b6" />
          <circle cx="0" cy="0" r="4" fill="#fde047" />
        </g>
      );
    }
    if (accessory === 'lentes') {
      return (
        <g stroke="#334155" strokeWidth="2.8" fill="rgba(255,255,255,0.35)">
          <circle cx="40" cy="46" r="7.5" />
          <circle cx="60" cy="46" r="7.5" />
          <line x1="47.5" y1="46" x2="52.5" y2="46" />
        </g>
      );
    }
    return null;
  };

  const mouth =
    mood === 'happy' ? (
      <path d="M42 54 Q50 64 58 54 Z" fill="#be123c" />
    ) : mood === 'thinking' ? (
      <circle cx="50" cy="56" r="3" fill="#334155" />
    ) : (
      <path d="M43 54 Q50 60 57 54" stroke="#334155" strokeWidth="2.8" fill="none" strokeLinecap="round" />
    );

  const renderBody = () => {
    switch (id) {
      case 'coral':
        return (
          <g>
            {/* Flowing mermaid hair */}
            <path d="M24 44 C20 22 36 16 50 16 C64 16 80 22 76 44 C78 60 72 72 64 74 L36 74 C28 72 22 60 24 44 Z" fill="#f472b6" />
            {/* Tail */}
            <path d="M36 72 C36 86 48 92 64 90 C56 84 62 76 62 72 Z" fill="#2dd4bf" />
            {/* Face */}
            <circle cx="50" cy="46" r="22" fill="#fed7aa" />
            {/* Bangs */}
            <path d="M28 42 C32 24 68 24 72 42 C64 33 36 33 28 42 Z" fill="#ec4899" />
            {/* Eyes */}
            <circle cx="41" cy="46" r="3.5" fill="#1e293b" />
            <circle cx="59" cy="46" r="3.5" fill="#1e293b" />
            <circle cx="40" cy="44.8" r="1.2" fill="#ffffff" />
            <circle cx="58" cy="44.8" r="1.2" fill="#ffffff" />
            <circle cx="34" cy="51" r="3.5" fill="#fb7185" opacity="0.55" />
            <circle cx="66" cy="51" r="3.5" fill="#fb7185" opacity="0.55" />
            {mouth}
          </g>
        );
      case 'chispa':
        return (
          <g>
            {/* Little wings */}
            <ellipse cx="22" cy="64" rx="12" ry="8" transform="rotate(-20 22 64)" fill="#fdba74" />
            <ellipse cx="78" cy="64" rx="12" ry="8" transform="rotate(20 78 64)" fill="#fdba74" />
            {/* Horns */}
            <path d="M34 26 L28 14 L40 22 Z" fill="#fde047" />
            <path d="M66 26 L72 14 L60 22 Z" fill="#fde047" />
            {/* Body & Head */}
            <ellipse cx="50" cy="74" rx="20" ry="18" fill="#fb923c" />
            <ellipse cx="50" cy="76" rx="12" ry="12" fill="#fef3c7" />
            <circle cx="50" cy="46" r="23" fill="#fb923c" />
            <circle cx="41" cy="45" r="3.6" fill="#1e293b" />
            <circle cx="59" cy="45" r="3.6" fill="#1e293b" />
            <circle cx="40" cy="43.8" r="1.3" fill="#ffffff" />
            <circle cx="58" cy="43.8" r="1.3" fill="#ffffff" />
            <circle cx="34" cy="51" r="3.5" fill="#f43f5e" opacity="0.45" />
            <circle cx="66" cy="51" r="3.5" fill="#f43f5e" opacity="0.45" />
            {mouth}
          </g>
        );
      case 'bit':
        return (
          <g>
            <line x1="50" y1="12" x2="50" y2="24" stroke="#60a5fa" strokeWidth="4" strokeLinecap="round" />
            <circle cx="50" cy="11" r="5" fill="#facc15" />
            <rect x="30" y="68" width="40" height="22" rx="10" fill="#60a5fa" />
            <rect x="24" y="24" width="52" height="44" rx="16" fill="#93c5fd" stroke="#e0f2fe" strokeWidth="2.5" />
            <rect x="31" y="33" width="38" height="26" rx="10" fill="#1e293b" />
            <circle cx="41" cy="45" r="4" fill="#38bdf8" />
            <circle cx="59" cy="45" r="4" fill="#38bdf8" />
            <path d="M44 53 Q50 58 56 53" stroke="#38bdf8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'brisa':
        return (
          <g>
            <ellipse cx="22" cy="52" rx="14" ry="18" transform="rotate(-18 22 52)" fill="#e9d5ff" opacity="0.9" />
            <ellipse cx="78" cy="52" rx="14" ry="18" transform="rotate(18 78 52)" fill="#e9d5ff" opacity="0.9" />
            <path d="M36 68 L64 68 L70 90 L30 90 Z" fill="#c084fc" />
            <circle cx="50" cy="44" r="22" fill="#fed7aa" />
            <path d="M28 40 C32 18 68 18 72 40 C64 30 36 30 28 40 Z" fill="#a855f7" />
            <circle cx="41" cy="45" r="3.4" fill="#1e293b" />
            <circle cx="59" cy="45" r="3.4" fill="#1e293b" />
            <circle cx="40" cy="44" r="1.2" fill="#ffffff" />
            <circle cx="58" cy="44" r="1.2" fill="#ffffff" />
            {mouth}
          </g>
        );
      case 'astro':
        return (
          <g>
            <rect x="30" y="66" width="40" height="24" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
            <circle cx="50" cy="78" r="5" fill="#6366f1" />
            <circle cx="50" cy="44" r="26" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2.5" />
            <ellipse cx="50" cy="45" rx="19" ry="16" fill="#312e81" />
            <circle cx="42" cy="44" r="3.5" fill="#fef08a" />
            <circle cx="58" cy="44" r="3.5" fill="#fef08a" />
            <path d="M44 52 Q50 56 56 52" stroke="#fef08a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'dino':
      default:
        return (
          <g>
            <circle cx="34" cy="22" r="5" fill="#fbbf24" />
            <circle cx="50" cy="18" r="5.5" fill="#fbbf24" />
            <circle cx="66" cy="22" r="5" fill="#fbbf24" />
            <ellipse cx="50" cy="74" rx="22" ry="18" fill="#34d399" />
            <ellipse cx="50" cy="77" rx="13" ry="11" fill="#d1fae5" />
            <circle cx="50" cy="46" r="23" fill="#34d399" />
            <circle cx="41" cy="45" r="3.6" fill="#064e3b" />
            <circle cx="59" cy="45" r="3.6" fill="#064e3b" />
            <circle cx="40" cy="43.8" r="1.2" fill="#ffffff" />
            <circle cx="58" cy="43.8" r="1.2" fill="#ffffff" />
            <circle cx="34" cy="51" r="3.5" fill="#fb7185" opacity="0.45" />
            <circle cx="66" cy="51" r="3.5" fill="#fb7185" opacity="0.45" />
            {mouth}
          </g>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      {accessory === 'capa' && (
        <path d="M26 62 L74 62 L84 94 C64 88 36 88 16 94 Z" fill="#f43f5e" opacity="0.92" />
      )}
      {renderBody()}
      {renderAccessory()}
    </svg>
  );
};
