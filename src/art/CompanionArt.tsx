import React from 'react';
import { CompanionAccessoryId, CompanionId, CompanionMood } from '../types/lea';

export type CompanionCategory = 'fantasia' | 'animales' | 'heroes' | 'exploradores';

export interface CompanionMeta {
  id: CompanionId;
  name: string;
  role: string;
  category: CompanionCategory;
  accent: string;
  bgTint: string;
}

export interface CompanionAccessoryMeta {
  id: CompanionAccessoryId;
  name: string;
  unlockStars: number;
}

/**
 * 30 original animated companions across 4 rich categories (Spec §12).
 * Preserves the 6 legacy IDs ('coral', 'chispa', 'bit', 'brisa', 'astro', 'dino').
 */
export const COMPANIONS: CompanionMeta[] = [
  // Fantasía (9)
  { id: 'coral', name: 'Coral', role: 'Sirena exploradora', category: 'fantasia', accent: '#06b6d4', bgTint: '#ecfeff' },
  { id: 'hadaLila', name: 'Lila', role: 'Hada del jardín', category: 'fantasia', accent: '#c026d3', bgTint: '#fdf4ff' },
  { id: 'sirenaNube', name: 'Nube', role: 'Sirena de perlas', category: 'fantasia', accent: '#38bdf8', bgTint: '#f0f9ff' },
  { id: 'princesaSol', name: 'Sol', role: 'Princesa solar', category: 'fantasia', accent: '#f59e0b', bgTint: '#fffbeb' },
  { id: 'unicornioEstrella', name: 'Estela', role: 'Unicornio mágico', category: 'fantasia', accent: '#ec4899', bgTint: '#fdf2f8' },
  { id: 'mariposaLuz', name: 'Luz', role: 'Mariposa arcoíris', category: 'fantasia', accent: '#a855f7', bgTint: '#faf5ff' },
  { id: 'dragoncitoRosa', name: 'Rubí', role: 'Dragoncito tierno', category: 'fantasia', accent: '#f43f5e', bgTint: '#fff1f2' },
  { id: 'cisneCristal', name: 'Cristal', role: 'Cisne real', category: 'fantasia', accent: '#0ea5e9', bgTint: '#f0f9ff' },
  { id: 'brisa', name: 'Brisa', role: 'Hada del bosque', category: 'fantasia', accent: '#10b981', bgTint: '#ecfdf5' },

  // Animales Tiernos (8)
  { id: 'chispa', name: 'Chispa', role: 'Zorrito curioso', category: 'animales', accent: '#f97316', bgTint: '#fff7ed' },
  { id: 'dino', name: 'Dino', role: 'Dinosaurio amigo', category: 'animales', accent: '#22c55e', bgTint: '#f0fdf4' },
  { id: 'gatitoMiel', name: 'Miel', role: 'Gatito juguetón', category: 'animales', accent: '#eab308', bgTint: '#fefce8' },
  { id: 'conejitaLuna', name: 'Luna', role: 'Conejita saltarína', category: 'animales', accent: '#f472b6', bgTint: '#fdf2f8' },
  { id: 'zorritaBosque', name: 'Canela', role: 'Zorrita del bosque', category: 'animales', accent: '#ea580c', bgTint: '#fff7ed' },
  { id: 'panditaBambu', name: 'Bambú', role: 'Pandita dulce', category: 'animales', accent: '#16a34a', bgTint: '#f0fdf4' },
  { id: 'ositoNieve', name: 'Copito', role: 'Osito polar', category: 'animales', accent: '#38bdf8', bgTint: '#f0f9ff' },
  { id: 'buhoSabio', name: 'Sabio', role: 'Búho lector', category: 'animales', accent: '#8b5cf6', bgTint: '#f5f3ff' },

  // Héroes y Aventuras (7)
  { id: 'superRayo', name: 'Rayo', role: 'Súper velocista', category: 'heroes', accent: '#ef4444', bgTint: '#fef2f2' },
  { id: 'capitanEscudo', name: 'Escudo', role: 'Capitán valiente', category: 'heroes', accent: '#2563eb', bgTint: '#eff6ff' },
  { id: 'heroinaEstrella', name: 'Nova', role: 'Heroína estelar', category: 'heroes', accent: '#db2777', bgTint: '#fdf2f8' },
  { id: 'guardianTrueno', name: 'Trueno', role: 'Guardián del cielo', category: 'heroes', accent: '#eab308', bgTint: '#fefce8' },
  { id: 'ninjaSombra', name: 'Kaze', role: 'Ninja ágil', category: 'heroes', accent: '#4f46e5', bgTint: '#eef2ff' },
  { id: 'pirataOlas', name: 'Olas', role: 'Pirata amigable', category: 'heroes', accent: '#0d9488', bgTint: '#f0fdfa' },
  { id: 'caballeroValor', name: 'Valor', role: 'Caballero noble', category: 'heroes', accent: '#6366f1', bgTint: '#eef2ff' },

  // Sci-Fi y Exploradores (6)
  { id: 'bit', name: 'Bit', role: 'Robot simpático', category: 'exploradores', accent: '#6366f1', bgTint: '#eef2ff' },
  { id: 'astro', name: 'Astro', role: 'Viajero espacial', category: 'exploradores', accent: '#8b5cf6', bgTint: '#f5f3ff' },
  { id: 'robotChispita', name: 'Chispita', role: 'Robot arcoíris', category: 'exploradores', accent: '#ec4899', bgTint: '#fdf2f8' },
  { id: 'astronautaLeo', name: 'Leo', role: 'Astronauta curioso', category: 'exploradores', accent: '#0284c7', bgTint: '#f0f9ff' },
  { id: 'pilotoTurbo', name: 'Turbo', role: 'Piloto veloz', category: 'exploradores', accent: '#ef4444', bgTint: '#fef2f2' },
  { id: 'zorroExplorador', name: 'Brújula', role: 'Zorro explorador', category: 'exploradores', accent: '#d97706', bgTint: '#fffbeb' },
];

/**
 * 10 unlockable accessories + 'none' (Spec §12).
 * Legacy 'estrella' is rendered cleanly as a golden star medal without duplicating the list.
 */
export const ACCESSORIES: CompanionAccessoryMeta[] = [
  { id: 'none', name: 'Sin accesorio', unlockStars: 0 },
  { id: 'flor', name: 'Flor mágica', unlockStars: 1 },
  { id: 'medalla', name: 'Medalla estrella', unlockStars: 3 },
  { id: 'lentes', name: 'Lentes geniales', unlockStars: 5 },
  { id: 'sombrero', name: 'Sombrero mago', unlockStars: 8 },
  { id: 'capa', name: 'Capa de héroe', unlockStars: 12 },
  { id: 'corona', name: 'Corona real', unlockStars: 16 },
  { id: 'alas', name: 'Alas brillantes', unlockStars: 20 },
  { id: 'varita', name: 'Varita mágica', unlockStars: 25 },
  { id: 'mochila', name: 'Mochila aventura', unlockStars: 32 },
  { id: 'casco', name: 'Casco estelar', unlockStars: 40 },
];

export const COMPANION_ACCESSORIES = ACCESSORIES;

interface Props {
  id: CompanionId;
  accessory?: CompanionAccessoryId;
  mood?: CompanionMood;
  size?: number;
  className?: string;
}

const FaceExpression: React.FC<{
  mood: CompanionMood;
  cy?: number;
  eyeColor?: string;
  cheekColor?: string;
  isVisor?: boolean;
}> = ({ mood, cy = 53, eyeColor = '#1e293b', cheekColor = '#fda4af', isVisor = false }) => {
  const eyeY = cy;
  const mouthY = cy + 12;

  return (
    <g>
      {/* Cheeks */}
      {!isVisor && (
        <>
          <ellipse cx="36" cy={eyeY + 8} rx="5" ry="3.2" fill={cheekColor} opacity={mood === 'happy' || mood === 'celebrate' ? 0.85 : 0.6} />
          <ellipse cx="64" cy={eyeY + 8} rx="5" ry="3.2" fill={cheekColor} opacity={mood === 'happy' || mood === 'celebrate' ? 0.85 : 0.6} />
        </>
      )}

      {/* Eyes by mood */}
      {mood === 'happy' && (
        <>
          <path d={`M38 ${eyeY + 2} Q43 ${eyeY - 5} 48 ${eyeY + 2}`} fill="none" stroke={eyeColor} strokeWidth="3.2" strokeLinecap="round" />
          <path d={`M52 ${eyeY + 2} Q57 ${eyeY - 5} 62 ${eyeY + 2}`} fill="none" stroke={eyeColor} strokeWidth="3.2" strokeLinecap="round" />
        </>
      )}

      {mood === 'celebrate' && (
        <>
          <path d={`M42 ${eyeY - 5} L44 ${eyeY - 1} L48 ${eyeY} L44 ${eyeY + 2} L42 ${eyeY + 6} L40 ${eyeY + 2} L36 ${eyeY} L40 ${eyeY - 1} Z`} fill={isVisor ? '#fde047' : '#f59e0b'} />
          <path d={`M58 ${eyeY - 5} L60 ${eyeY - 1} L64 ${eyeY} L60 ${eyeY + 2} L58 ${eyeY + 6} L56 ${eyeY + 2} L52 ${eyeY} L56 ${eyeY - 1} Z`} fill={isVisor ? '#fde047' : '#f59e0b'} />
          <circle cx="24" cy="34" r="3" fill="#fde047" />
          <circle cx="77" cy="31" r="2.6" fill="#f472b6" />
        </>
      )}

      {mood === 'rest' && (
        <>
          <path d={`M38 ${eyeY} Q43 ${eyeY + 5} 48 ${eyeY}`} fill="none" stroke={eyeColor} strokeWidth="2.8" strokeLinecap="round" />
          <path d={`M52 ${eyeY} Q57 ${eyeY + 5} 62 ${eyeY}`} fill="none" stroke={eyeColor} strokeWidth="2.8" strokeLinecap="round" />
          <text x="73" y="34" fontSize="11" fontWeight="700" fill="#818cf8">z</text>
          <text x="80" y="25" fontSize="9" fontWeight="700" fill="#a5b4fc">z</text>
        </>
      )}

      {mood === 'surprised' && (
        <>
          <circle cx="42" cy={eyeY} r="5.2" fill="#ffffff" stroke={eyeColor} strokeWidth="1.6" />
          <circle cx="42" cy={eyeY} r="3" fill={eyeColor} />
          <circle cx="40.8" cy={eyeY - 1.5} r="1.3" fill="#ffffff" />
          <circle cx="58" cy={eyeY} r="5.2" fill="#ffffff" stroke={eyeColor} strokeWidth="1.6" />
          <circle cx="58" cy={eyeY} r="3" fill={eyeColor} />
          <circle cx="56.8" cy={eyeY - 1.5} r="1.3" fill="#ffffff" />
          <path d={`M37 ${eyeY - 8} Q42 ${eyeY - 11} 47 ${eyeY - 8}`} fill="none" stroke={eyeColor} strokeWidth="2" strokeLinecap="round" />
          <path d={`M53 ${eyeY - 8} Q58 ${eyeY - 11} 63 ${eyeY - 8}`} fill="none" stroke={eyeColor} strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {mood === 'thinking' && (
        <>
          <circle cx="42" cy={eyeY - 1} r="4.3" fill={eyeColor} />
          <circle cx="43.5" cy={eyeY - 2.5} r="1.6" fill="#ffffff" />
          <circle cx="58" cy={eyeY - 1} r="4.3" fill={eyeColor} />
          <circle cx="59.5" cy={eyeY - 2.5} r="1.6" fill="#ffffff" />
          <circle cx="77" cy="36" r="2.4" fill="#94a3b8" opacity="0.7" />
          <circle cx="83" cy="29" r="3.4" fill="#cbd5e1" opacity="0.85" />
        </>
      )}

      {mood === 'curious' && (
        <>
          <circle cx="42" cy={eyeY} r="4.5" fill={eyeColor} />
          <circle cx="40.8" cy={eyeY - 1.5} r="1.7" fill="#ffffff" />
          <circle cx="58" cy={eyeY - 0.5} r="4.8" fill={eyeColor} />
          <circle cx="56.8" cy={eyeY - 2} r="1.8" fill="#ffffff" />
          <path d={`M53 ${eyeY - 8} Q58 ${eyeY - 11} 63 ${eyeY - 7}`} fill="none" stroke={eyeColor} strokeWidth="2.1" strokeLinecap="round" />
        </>
      )}

      {(mood === 'idle' || mood === 'encourage') && (
        <>
          <circle cx="42" cy={eyeY} r="4.3" fill={eyeColor} />
          <circle cx="40.6" cy={eyeY - 1.5} r="1.6" fill="#ffffff" />
          <circle cx="58" cy={eyeY} r="4.3" fill={eyeColor} />
          <circle cx="56.6" cy={eyeY - 1.5} r="1.6" fill="#ffffff" />
          {mood === 'encourage' && (
            <path d="M76 34 C76 31 80 30 81 33 C82 30 86 31 86 34 C86 38 81 41 81 41 C81 41 76 38 76 34 Z" fill="#fb7185" />
          )}
        </>
      )}

      {/* Mouth by mood */}
      {mood === 'surprised' ? (
        <ellipse cx="50" cy={mouthY} rx="4" ry="4.8" fill={isVisor ? '#38bdf8' : '#e11d48'} stroke={eyeColor} strokeWidth="2" />
      ) : mood === 'thinking' ? (
        <path d={`M45 ${mouthY} Q50 ${mouthY - 2} 55 ${mouthY + 1}`} fill="none" stroke={eyeColor} strokeWidth="2.6" strokeLinecap="round" />
      ) : mood === 'celebrate' || mood === 'happy' ? (
        <path
          d={`M42 ${mouthY - 2} Q50 ${mouthY + 9} 58 ${mouthY - 2} Z`}
          fill={isVisor ? '#38bdf8' : '#fb7185'}
          stroke={eyeColor}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
      ) : mood === 'curious' ? (
        <path d={`M45 ${mouthY} Q51 ${mouthY + 4} 56 ${mouthY - 1}`} fill="none" stroke={eyeColor} strokeWidth="2.6" strokeLinecap="round" />
      ) : mood === 'rest' ? (
        <path d={`M46 ${mouthY} Q50 ${mouthY + 3} 54 ${mouthY}`} fill="none" stroke={eyeColor} strokeWidth="2.4" strokeLinecap="round" />
      ) : (
        <path d={`M44 ${mouthY - 1} Q50 ${mouthY + 5} 56 ${mouthY - 1}`} fill="none" stroke={eyeColor} strokeWidth="2.7" strokeLinecap="round" />
      )}
    </g>
  );
};

const AccessoryBackLayer: React.FC<{ accessory: CompanionAccessoryId }> = ({ accessory }) => {
  if (accessory === 'capa') {
    return (
      <path
        d="M24 64 L10 92 Q50 86 90 92 L76 64 Z"
        fill="#ef4444"
        stroke="#b91c1c"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    );
  }
  if (accessory === 'alas') {
    return (
      <g opacity="0.92">
        <path d="M26 56 C4 36 4 68 24 72 Z" fill="#f9a8d4" stroke="#ec4899" strokeWidth="2" />
        <path d="M74 56 C96 36 96 68 76 72 Z" fill="#f9a8d4" stroke="#ec4899" strokeWidth="2" />
        <path d="M26 66 C12 72 16 86 28 78 Z" fill="#c4b5fd" stroke="#8b5cf6" strokeWidth="1.6" />
        <path d="M74 66 C88 72 84 86 72 78 Z" fill="#c4b5fd" stroke="#8b5cf6" strokeWidth="1.6" />
      </g>
    );
  }
  if (accessory === 'mochila') {
    return (
      <g>
        <rect x="14" y="60" width="16" height="24" rx="7" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
        <rect x="70" y="60" width="16" height="24" rx="7" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
      </g>
    );
  }
  return null;
};

const AccessoryFrontLayer: React.FC<{ accessory: CompanionAccessoryId }> = ({ accessory }) => {
  switch (accessory) {
    case 'corona':
      return (
        <g transform="translate(0,-3)">
          <path d="M33 24 L37 10 L50 18 L63 10 L67 24 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="50" cy="18" r="2.6" fill="#ec4899" />
          <circle cx="38" cy="19" r="2" fill="#38bdf8" />
          <circle cx="62" cy="19" r="2" fill="#38bdf8" />
        </g>
      );
    case 'sombrero':
      return (
        <g transform="translate(0,-4)">
          <ellipse cx="50" cy="24" rx="26" ry="6" fill="#6366f1" stroke="#312e81" strokeWidth="2" />
          <path d="M35 23 L50 2 L65 23 Z" fill="#4f46e5" stroke="#312e81" strokeWidth="2" strokeLinejoin="round" />
          <path d="M38 20 Q50 23 62 20" fill="none" stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
          <circle cx="50" cy="13" r="2.2" fill="#fde047" />
        </g>
      );
    case 'lentes':
      return (
        <g>
          <rect x="33" y="45" width="15" height="11" rx="4" fill="rgba(56,189,248,0.28)" stroke="#0f172a" strokeWidth="2.4" />
          <rect x="52" y="45" width="15" height="11" rx="4" fill="rgba(56,189,248,0.28)" stroke="#0f172a" strokeWidth="2.4" />
          <line x1="48" y1="50" x2="52" y2="50" stroke="#0f172a" strokeWidth="2.4" />
        </g>
      );
    case 'flor':
      return (
        <g transform="translate(69,24)">
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse key={deg} cx="0" cy="-7" rx="4.2" ry="6" fill="#f472b6" transform={`rotate(${deg})`} />
          ))}
          <circle cx="0" cy="0" r="4" fill="#fde047" />
        </g>
      );
    case 'medalla':
    case 'estrella':
      return (
        <g transform="translate(50,82)">
          <path d="M-8 -10 L0 0 L8 -10" fill="none" stroke="#3b82f6" strokeWidth="3.5" strokeLinecap="round" />
          <path
            d="M0 -8 L2.6 -2.5 L8.5 -1.8 L4.1 2.2 L5.3 8 L0 5 L-5.3 8 L-4.1 2.2 L-8.5 -1.8 L-2.6 -2.5 Z"
            fill="#fbbf24"
            stroke="#b45309"
            strokeWidth="1.5"
          />
        </g>
      );
    case 'varita':
      return (
        <g transform="translate(78,56) rotate(18)">
          <line x1="0" y1="24" x2="0" y2="0" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
          <path
            d="M0 -11 L3 -3 L11 -2 L5 3 L7 11 L0 7 L-7 11 L-5 3 L-11 -2 L-3 -3 Z"
            fill="#fef08a"
            stroke="#eab308"
            strokeWidth="1.6"
          />
        </g>
      );
    case 'casco':
      return (
        <g>
          <path d="M22 46 A28 28 0 0 1 78 46" fill="rgba(186,230,253,0.22)" stroke="#38bdf8" strokeWidth="3.2" />
          <circle cx="50" cy="18" r="4" fill="#fde047" stroke="#0284c7" strokeWidth="1.8" />
        </g>
      );
    case 'mochila':
      return (
        <g>
          <path d="M35 72 L37 88" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
          <path d="M65 72 L63 88" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    default:
      return null;
  }
};

function renderCharacterBody(id: CompanionId, mood: CompanionMood) {
  switch (id) {
    /* ==================== FANTASÍA (9) ==================== */
    case 'coral':
      return (
        <g>
          {/* Mermaid tail */}
          <path d="M34 74 C32 88 54 94 74 88 C66 80 62 76 58 72 Z" fill="#06b6d4" stroke="#0e7490" strokeWidth="2.2" />
          <path d="M72 88 C82 82 88 84 86 92 C78 96 72 93 70 89 Z" fill="#22d3ee" />
          {/* Flowing ocean hair */}
          <path d="M22 52 C18 24 44 16 50 18 C72 16 82 32 78 58 C74 72 26 72 22 52 Z" fill="#0284c7" />
          {/* Face */}
          <circle cx="50" cy="52" r="23" fill="#ffe4d6" />
          {/* Shell hair clip */}
          <path d="M63 32 C68 25 76 28 73 36 Z" fill="#f472b6" stroke="#ffffff" strokeWidth="1.5" />
          <FaceExpression mood={mood} cy={51} />
        </g>
      );

    case 'hadaLila':
      return (
        <g>
          {/* Iridescent fairy wings */}
          <path d="M28 54 C6 34 8 64 26 68 Z" fill="#e879f9" opacity="0.82" stroke="#a21caf" strokeWidth="1.8" />
          <path d="M72 54 C94 34 92 64 74 68 Z" fill="#e879f9" opacity="0.82" stroke="#a21caf" strokeWidth="1.8" />
          <path d="M30 66 C14 70 18 84 32 78 Z" fill="#a7f3d0" stroke="#059669" strokeWidth="1.5" />
          <path d="M70 66 C86 70 82 84 68 78 Z" fill="#a7f3d0" stroke="#059669" strokeWidth="1.5" />
          {/* Petal dress */}
          <path d="M36 72 L50 92 L64 72 Z" fill="#c084fc" />
          {/* Lavender twin buns */}
          <circle cx="28" cy="34" r="10" fill="#a855f7" />
          <circle cx="72" cy="34" r="10" fill="#a855f7" />
          <path d="M26 48 C26 24 74 24 74 48 Z" fill="#9333ea" />
          <circle cx="50" cy="52" r="22" fill="#ffedd5" />
          {/* Bangs */}
          <path d="M30 44 Q42 32 50 40 Q58 32 70 44 Q64 30 50 30 Q36 30 30 44 Z" fill="#a855f7" />
          <FaceExpression mood={mood} cy={52} cheekColor="#f472b6" />
        </g>
      );

    case 'sirenaNube':
      return (
        <g>
          <path d="M30 74 Q50 96 72 82 Q64 76 58 72 Z" fill="#818cf8" />
          <path d="M20 56 C18 24 44 18 50 18 C72 18 84 34 80 60 Z" fill="#bae6fd" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="50" cy="52" r="22" fill="#fef3c7" />
          {/* Pearl tiara */}
          <circle cx="40" cy="30" r="3.4" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.3" />
          <circle cx="50" cy="27" r="4.2" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.3" />
          <circle cx="60" cy="30" r="3.4" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.3" />
          <FaceExpression mood={mood} cy={52} />
        </g>
      );

    case 'princesaSol':
      return (
        <g>
          {/* Sun rays aura */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <polygon key={deg} points="50,12 54,22 46,22" fill="#fde047" transform={`rotate(${deg} 50 52)`} />
          ))}
          <path d="M34 72 L28 92 L72 92 L66 72 Z" fill="#f59e0b" />
          <path d="M24 54 C24 22 76 22 76 54 L76 68 L24 68 Z" fill="#b45309" />
          <circle cx="50" cy="52" r="22" fill="#fed7aa" />
          <path d="M30 45 Q50 32 70 45 Q64 30 50 30 Q36 30 30 45 Z" fill="#b45309" />
          <FaceExpression mood={mood} cy={52} />
        </g>
      );

    case 'unicornioEstrella':
      return (
        <g>
          {/* Rainbow mane */}
          <path d="M22 46 C18 28 32 22 42 26" fill="none" stroke="#f472b6" strokeWidth="8" strokeLinecap="round" />
          <path d="M20 56 C16 42 26 32 34 36" fill="none" stroke="#38bdf8" strokeWidth="7" strokeLinecap="round" />
          <path d="M22 66 C18 56 26 48 32 50" fill="none" stroke="#fde047" strokeWidth="6" strokeLinecap="round" />
          {/* Ears */}
          <polygon points="30,36 24,18 40,28" fill="#ffffff" stroke="#f472b6" strokeWidth="2.2" />
          <polygon points="70,36 76,18 60,28" fill="#ffffff" stroke="#f472b6" strokeWidth="2.2" />
          {/* Golden spiral horn */}
          <polygon points="44,30 50,8 56,30" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
          {/* White body & head */}
          <ellipse cx="50" cy="78" rx="20" ry="14" fill="#ffffff" stroke="#f9a8d4" strokeWidth="2" />
          <circle cx="50" cy="53" r="24" fill="#ffffff" stroke="#f9a8d4" strokeWidth="2.2" />
          <FaceExpression mood={mood} cy={52} cheekColor="#f9a8d4" />
        </g>
      );

    case 'mariposaLuz':
      return (
        <g>
          {/* Large butterfly wings */}
          <ellipse cx="24" cy="46" rx="18" ry="20" fill="#c084fc" stroke="#7e22ce" strokeWidth="2.2" />
          <ellipse cx="76" cy="46" rx="18" ry="20" fill="#c084fc" stroke="#7e22ce" strokeWidth="2.2" />
          <ellipse cx="28" cy="70" rx="13" ry="14" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
          <ellipse cx="72" cy="70" rx="13" ry="14" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
          <circle cx="22" cy="44" r="6" fill="#fde047" />
          <circle cx="78" cy="44" r="6" fill="#fde047" />
          {/* Antennae */}
          <path d="M44 30 Q36 16 32 18" fill="none" stroke="#4c1d95" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M56 30 Q64 16 68 18" fill="none" stroke="#4c1d95" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="32" cy="18" r="3" fill="#f472b6" />
          <circle cx="68" cy="18" r="3" fill="#f472b6" />
          {/* Cute body */}
          <ellipse cx="50" cy="76" rx="13" ry="14" fill="#fef08a" />
          <circle cx="50" cy="52" r="21" fill="#fdf2f8" stroke="#a855f7" strokeWidth="2" />
          <FaceExpression mood={mood} cy={51} />
        </g>
      );

    case 'dragoncitoRosa':
      return (
        <g>
          {/* Mini dragon wings */}
          <path d="M24 62 L6 46 L14 68 L26 74 Z" fill="#fda4af" stroke="#e11d48" strokeWidth="2" />
          <path d="M76 62 L94 46 L86 68 L74 74 Z" fill="#fda4af" stroke="#e11d48" strokeWidth="2" />
          {/* Horns & crest */}
          <polygon points="34,34 26,16 42,26" fill="#fde047" stroke="#ca8a04" strokeWidth="1.8" />
          <polygon points="66,34 74,16 58,26" fill="#fde047" stroke="#ca8a04" strokeWidth="1.8" />
          <ellipse cx="50" cy="78" rx="20" ry="14" fill="#fb7185" />
          <ellipse cx="50" cy="80" rx="11" ry="9" fill="#fef08a" />
          <circle cx="50" cy="53" r="24" fill="#fb7185" stroke="#e11d48" strokeWidth="2" />
          <FaceExpression mood={mood} cy={52} cheekColor="#fecdd3" />
        </g>
      );

    case 'cisneCristal':
      return (
        <g>
          {/* Feathered crystal wings */}
          <path d="M20 68 C12 46 28 42 36 58 Z" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2" />
          <path d="M80 68 C88 46 72 42 64 58 Z" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2" />
          <ellipse cx="50" cy="78" rx="22" ry="14" fill="#ffffff" stroke="#bae6fd" strokeWidth="2" />
          <circle cx="50" cy="52" r="22" fill="#ffffff" stroke="#bae6fd" strokeWidth="2.2" />
          {/* Crystal crest */}
          <polygon points="50,16 56,30 44,30" fill="#7dd3fc" stroke="#0284c7" strokeWidth="1.8" />
          {/* Cute orange beak */}
          <polygon points="45,58 55,58 50,65" fill="#fb923c" />
          <FaceExpression mood={mood} cy={49} />
        </g>
      );

    case 'brisa':
      return (
        <g>
          {/* Leaf wings */}
          <path d="M26 56 C4 40 8 72 28 72 Z" fill="#6ee7b7" stroke="#059669" strokeWidth="2" />
          <path d="M74 56 C96 40 92 72 72 72 Z" fill="#6ee7b7" stroke="#059669" strokeWidth="2" />
          <path d="M36 72 L50 92 L64 72 Z" fill="#10b981" />
          <circle cx="50" cy="52" r="22" fill="#fef3c7" />
          {/* Leaf crown hair */}
          <path d="M27 46 C27 22 73 22 73 46 Q62 34 50 40 Q38 34 27 46 Z" fill="#059669" />
          <ellipse cx="50" cy="24" rx="7" ry="4" fill="#34d399" />
          <FaceExpression mood={mood} cy={52} />
        </g>
      );

    /* ==================== ANIMALES TIERNOS (8) ==================== */
    case 'chispa':
      return (
        <g>
          {/* Fluffy fox tail */}
          <path d="M68 78 C88 76 92 60 80 56 C74 62 66 68 64 76 Z" fill="#f97316" />
          <path d="M84 60 C90 58 92 64 86 68 Z" fill="#ffffff" />
          {/* Pointy fox ears */}
          <polygon points="28,40 22,14 44,30" fill="#f97316" />
          <polygon points="30,36 26,20 40,30" fill="#fed7aa" />
          <polygon points="72,40 78,14 56,30" fill="#f97316" />
          <polygon points="70,36 74,20 60,30" fill="#fed7aa" />
          <ellipse cx="50" cy="78" rx="19" ry="14" fill="#f97316" />
          <ellipse cx="50" cy="80" rx="10" ry="9" fill="#fff7ed" />
          <ellipse cx="50" cy="54" rx="25" ry="22" fill="#f97316" />
          <path d="M27 58 Q50 48 73 58 Q66 76 50 76 Q34 76 27 58 Z" fill="#fff7ed" />
          <circle cx="50" cy="58" r="3" fill="#1e293b" />
          <FaceExpression mood={mood} cy={50} />
        </g>
      );

    case 'dino':
      return (
        <g>
          {/* Dorsal plates */}
          <polygon points="26,38 18,30 30,28" fill="#fbbf24" />
          <polygon points="34,28 30,16 42,22" fill="#fbbf24" />
          <polygon points="50,24 50,12 58,22" fill="#fbbf24" />
          <ellipse cx="50" cy="78" rx="21" ry="15" fill="#22c55e" />
          <ellipse cx="50" cy="80" rx="12" ry="10" fill="#dcfce7" />
          <circle cx="50" cy="52" r="24" fill="#22c55e" stroke="#15803d" strokeWidth="2" />
          <circle cx="32" cy="40" r="3.5" fill="#16a34a" />
          <circle cx="67" cy="42" r="3" fill="#16a34a" />
          <FaceExpression mood={mood} cy={52} cheekColor="#86efac" />
        </g>
      );

    case 'gatitoMiel':
      return (
        <g>
          <polygon points="28,40 24,18 44,32" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
          <polygon points="72,40 76,18 56,32" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
          <polygon points="30,36 28,23 40,32" fill="#fda4af" />
          <polygon points="70,36 72,23 60,32" fill="#fda4af" />
          <ellipse cx="50" cy="78" rx="18" ry="13" fill="#fbbf24" />
          <circle cx="50" cy="54" r="24" fill="#fcd34d" stroke="#d97706" strokeWidth="2" />
          {/* Forehead stripes */}
          <path d="M44 31 L46 38 M50 30 L50 38 M56 31 L54 38" stroke="#d97706" strokeWidth="2.4" strokeLinecap="round" />
          {/* Whiskers */}
          <path d="M22 54 L32 56 M22 60 L32 59 M78 54 L68 56 M78 60 L68 59" stroke="#78350f" strokeWidth="1.8" strokeLinecap="round" />
          <polygon points="47,57 53,57 50,60" fill="#fb7185" />
          <FaceExpression mood={mood} cy={50} />
        </g>
      );

    case 'conejitaLuna':
      return (
        <g>
          {/* Tall bunny ears */}
          <ellipse cx="38" cy="21" rx="7.5" ry="19" fill="#ffffff" stroke="#f472b6" strokeWidth="2.2" transform="rotate(-10 38 21)" />
          <ellipse cx="38" cy="22" rx="3.8" ry="13" fill="#fbcfe8" transform="rotate(-10 38 22)" />
          <ellipse cx="62" cy="21" rx="7.5" ry="19" fill="#ffffff" stroke="#f472b6" strokeWidth="2.2" transform="rotate(10 62 21)" />
          <ellipse cx="62" cy="22" rx="3.8" ry="13" fill="#fbcfe8" transform="rotate(10 62 22)" />
          <ellipse cx="50" cy="79" rx="19" ry="13" fill="#ffffff" stroke="#f9a8d4" strokeWidth="2" />
          <circle cx="50" cy="55" r="23" fill="#ffffff" stroke="#f9a8d4" strokeWidth="2.2" />
          <circle cx="50" cy="58" r="2.8" fill="#f472b6" />
          <FaceExpression mood={mood} cy={52} />
        </g>
      );

    case 'zorritaBosque':
      return (
        <g>
          <polygon points="27,40 20,16 44,30" fill="#ea580c" />
          <polygon points="73,40 80,16 56,30" fill="#ea580c" />
          <ellipse cx="50" cy="78" rx="19" ry="14" fill="#ea580c" />
          <ellipse cx="50" cy="54" rx="24" ry="22" fill="#ea580c" />
          <path d="M28 58 Q50 48 72 58 Q66 76 50 76 Q34 76 28 58 Z" fill="#fef3c7" />
          {/* Flower bow */}
          <circle cx="33" cy="31" r="4.5" fill="#34d399" />
          <circle cx="33" cy="31" r="2" fill="#fde047" />
          <FaceExpression mood={mood} cy={51} />
        </g>
      );

    case 'panditaBambu':
      return (
        <g>
          <circle cx="30" cy="32" r="9.5" fill="#1e293b" />
          <circle cx="70" cy="32" r="9.5" fill="#1e293b" />
          <ellipse cx="50" cy="79" rx="20" ry="14" fill="#1e293b" />
          <ellipse cx="50" cy="80" rx="12" ry="10" fill="#ffffff" />
          <circle cx="50" cy="54" r="24" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          {/* Panda eye patches */}
          <ellipse cx="41" cy="52" rx="7.5" ry="6.2" fill="#1e293b" transform="rotate(-14 41 52)" />
          <ellipse cx="59" cy="52" rx="7.5" ry="6.2" fill="#1e293b" transform="rotate(14 59 52)" />
          <FaceExpression mood={mood} cy={52} eyeColor="#ffffff" isVisor />
        </g>
      );

    case 'ositoNieve':
      return (
        <g>
          <circle cx="30" cy="33" r="9" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2" />
          <circle cx="70" cy="33" r="9" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2" />
          <ellipse cx="50" cy="79" rx="20" ry="14" fill="#f0f9ff" stroke="#bae6fd" strokeWidth="2" />
          {/* Cozy scarf */}
          <rect x="31" y="70" width="38" height="9" rx="4.5" fill="#38bdf8" />
          <rect x="57" y="74" width="8" height="14" rx="4" fill="#0284c7" />
          <circle cx="50" cy="53" r="24" fill="#ffffff" stroke="#bae6fd" strokeWidth="2.2" />
          <ellipse cx="50" cy="59" rx="8" ry="6" fill="#e0f2fe" />
          <circle cx="50" cy="56" r="2.8" fill="#0f172a" />
          <FaceExpression mood={mood} cy={50} />
        </g>
      );

    case 'buhoSabio':
      return (
        <g>
          {/* Owl ear tufts */}
          <polygon points="28,36 22,18 40,28" fill="#7c3aed" />
          <polygon points="72,36 78,18 60,28" fill="#7c3aed" />
          {/* Wings */}
          <ellipse cx="26" cy="72" rx="9" ry="15" fill="#6d28d9" />
          <ellipse cx="74" cy="72" rx="9" ry="15" fill="#6d28d9" />
          <ellipse cx="50" cy="64" rx="24" ry="28" fill="#8b5cf6" />
          <ellipse cx="50" cy="76" rx="15" ry="13" fill="#ede9fe" />
          {/* Owl eye circles */}
          <circle cx="41" cy="50" r="10" fill="#ffffff" />
          <circle cx="59" cy="50" r="10" fill="#ffffff" />
          <polygon points="46,57 54,57 50,64" fill="#f59e0b" />
          <FaceExpression mood={mood} cy={50} />
        </g>
      );

    /* ==================== HÉROES Y AVENTURAS (7) ==================== */
    case 'superRayo':
      return (
        <g>
          <path d="M32 72 L24 92 L76 92 L68 72 Z" fill="#ef4444" />
          <polygon points="52,74 44,84 50,84 47,91 57,81 51,81" fill="#fde047" />
          <circle cx="50" cy="52" r="23" fill="#ffedd5" />
          {/* Red hero mask */}
          <path d="M27 50 C27 26 73 26 73 50 L73 58 L27 58 Z" fill="#ef4444" />
          <rect x="33" y="45" width="34" height="12" rx="6" fill="#ffedd5" />
          {/* Wing bolts */}
          <polygon points="24,44 14,36 22,50" fill="#fde047" />
          <polygon points="76,44 86,36 78,50" fill="#fde047" />
          <FaceExpression mood={mood} cy={51} />
        </g>
      );

    case 'capitanEscudo':
      return (
        <g>
          <path d="M32 72 L26 92 L74 92 L68 72 Z" fill="#2563eb" />
          {/* Star emblem */}
          <circle cx="50" cy="82" r="6" fill="#ffffff" />
          <circle cx="50" cy="82" r="3" fill="#ef4444" />
          <circle cx="50" cy="52" r="23" fill="#fed7aa" />
          {/* Blue helmet */}
          <path d="M26 50 A24 24 0 0 1 74 50 Z" fill="#1d4ed8" />
          <path d="M48 30 L50 25 L52 30 L56 30 L53 33 L54 37 L50 35 L46 37 L47 33 L44 30 Z" fill="#ffffff" />
          <FaceExpression mood={mood} cy={53} />
        </g>
      );

    case 'heroinaEstrella':
      return (
        <g>
          <path d="M22 58 C18 28 42 20 50 20 C72 20 84 34 78 60 Z" fill="#9d174d" />
          <path d="M34 72 L28 92 L72 92 L66 72 Z" fill="#ec4899" />
          <circle cx="50" cy="52" r="22" fill="#ffe4d6" />
          {/* Star mask */}
          <path d="M29 46 L71 46 L68 56 Q50 51 32 56 Z" fill="#fde047" opacity="0.9" />
          <FaceExpression mood={mood} cy={51} />
        </g>
      );

    case 'guardianTrueno':
      return (
        <g>
          <path d="M30 72 L24 92 L76 92 L70 72 Z" fill="#334155" />
          <circle cx="50" cy="52" r="23" fill="#fed7aa" />
          {/* Winged Viking/Hero helmet */}
          <path d="M26 48 A24 24 0 0 1 74 48 Z" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
          <path d="M24 44 L10 26 L26 34 Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.6" />
          <path d="M76 44 L90 26 L74 34 Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.6" />
          <FaceExpression mood={mood} cy={53} />
        </g>
      );

    case 'ninjaSombra':
      return (
        <g>
          <path d="M32 72 L26 92 L74 92 L68 72 Z" fill="#312e81" />
          {/* Headband tails */}
          <path d="M72 40 L90 34 L86 44 Z" fill="#ef4444" />
          <circle cx="50" cy="52" r="24" fill="#1e1b4b" />
          {/* Headband */}
          <rect x="27" y="37" width="46" height="7" rx="3" fill="#ef4444" />
          {/* Open eye band */}
          <rect x="31" y="45" width="38" height="14" rx="7" fill="#ffedd5" />
          <FaceExpression mood={mood} cy={52} />
        </g>
      );

    case 'pirataOlas':
      return (
        <g>
          <path d="M32 72 L26 92 L74 92 L68 72 Z" fill="#0d9488" />
          <circle cx="50" cy="54" r="22" fill="#fed7aa" />
          {/* Pirate bandana & hat */}
          <path d="M24 44 Q50 22 76 44 L84 36 Q50 12 16 36 Z" fill="#1e293b" />
          <rect x="28" y="38" width="44" height="7" rx="3.5" fill="#ef4444" />
          <circle cx="50" cy="29" r="4" fill="#fde047" />
          <FaceExpression mood={mood} cy={54} />
        </g>
      );

    case 'caballeroValor':
      return (
        <g>
          {/* Red plume */}
          <path d="M46 24 C42 8 62 6 60 22 Z" fill="#ef4444" />
          <path d="M32 72 L26 92 L74 92 L68 72 Z" fill="#64748b" />
          <circle cx="50" cy="52" r="23" fill="#e2e8f0" stroke="#64748b" strokeWidth="2.2" />
          {/* Open visor */}
          <rect x="32" y="42" width="36" height="22" rx="10" fill="#ffedd5" />
          <FaceExpression mood={mood} cy={53} />
        </g>
      );

    /* ==================== SCI-FI Y EXPLORADORES (6) ==================== */
    case 'bit':
      return (
        <g>
          {/* Antenna */}
          <line x1="50" y1="26" x2="50" y2="12" stroke="#6366f1" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="50" cy="11" r="5" fill="#fde047" stroke="#6366f1" strokeWidth="2" />
          {/* Ear bolts */}
          <rect x="19" y="44" width="7" height="16" rx="3.5" fill="#818cf8" />
          <rect x="74" y="44" width="7" height="16" rx="3.5" fill="#818cf8" />
          <rect x="34" y="74" width="32" height="18" rx="8" fill="#6366f1" />
          <rect x="26" y="28" width="48" height="44" rx="16" fill="#e0e7ff" stroke="#6366f1" strokeWidth="2.8" />
          <rect x="33" y="38" width="34" height="26" rx="10" fill="#1e1b4b" />
          <FaceExpression mood={mood} cy={50} eyeColor="#38bdf8" isVisor />
        </g>
      );

    case 'astro':
      return (
        <g>
          <rect x="30" y="72" width="40" height="20" rx="10" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
          <circle cx="50" cy="50" r="26" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2.4" />
          <ellipse cx="50" cy="51" rx="19" ry="16" fill="#312e81" />
          <path d="M36 42 Q43 38 48 41" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" strokeLinecap="round" />
          <FaceExpression mood={mood} cy={51} eyeColor="#fde047" isVisor />
        </g>
      );

    case 'robotChispita':
      return (
        <g>
          <line x1="40" y1="26" x2="34" y2="14" stroke="#ec4899" strokeWidth="3" strokeLinecap="round" />
          <line x1="60" y1="26" x2="66" y2="14" stroke="#ec4899" strokeWidth="3" strokeLinecap="round" />
          <circle cx="34" cy="14" r="4" fill="#38bdf8" />
          <circle cx="66" cy="14" r="4" fill="#fde047" />
          <rect x="34" y="74" width="32" height="18" rx="9" fill="#ec4899" />
          <rect x="25" y="28" width="50" height="44" rx="20" fill="#fce7f3" stroke="#ec4899" strokeWidth="2.6" />
          <rect x="32" y="39" width="36" height="24" rx="11" fill="#3b0764" />
          <FaceExpression mood={mood} cy={51} eyeColor="#f472b6" isVisor />
        </g>
      );

    case 'astronautaLeo':
      return (
        <g>
          <rect x="30" y="72" width="40" height="20" rx="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
          <circle cx="50" cy="82" r="4.5" fill="#fb923c" />
          <circle cx="50" cy="50" r="26" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.4" />
          <circle cx="50" cy="51" r="19" fill="#ffedd5" />
          {/* Curly hair tuft */}
          <path d="M34 40 Q42 31 50 37 Q58 31 66 40" fill="none" stroke="#92400e" strokeWidth="5" strokeLinecap="round" />
          <FaceExpression mood={mood} cy={52} />
        </g>
      );

    case 'pilotoTurbo':
      return (
        <g>
          <path d="M32 72 L26 92 L74 92 L68 72 Z" fill="#ef4444" />
          <circle cx="50" cy="52" r="24" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
          {/* White racing stripe */}
          <rect x="46" y="28" width="8" height="14" fill="#ffffff" />
          {/* Visor opening */}
          <rect x="31" y="42" width="38" height="22" rx="10" fill="#ffedd5" />
          <FaceExpression mood={mood} cy={53} />
        </g>
      );

    case 'zorroExplorador':
      return (
        <g>
          {/* Safari explorer hat */}
          <ellipse cx="50" cy="31" rx="28" ry="6" fill="#d97706" stroke="#92400e" strokeWidth="2" />
          <path d="M34 30 Q50 14 66 30 Z" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
          <ellipse cx="50" cy="79" rx="19" ry="13" fill="#0d9488" />
          <ellipse cx="50" cy="55" rx="23" ry="20" fill="#ea580c" />
          <path d="M29 59 Q50 50 71 59 Q65 75 50 75 Q35 75 29 59 Z" fill="#fffbeb" />
          <circle cx="50" cy="59" r="2.6" fill="#1e293b" />
          <FaceExpression mood={mood} cy={52} />
        </g>
      );
  }
}

export const CompanionArt: React.FC<Props> = ({
  id,
  accessory = 'none',
  mood = 'idle',
  size = 64,
  className = '',
}) => {
  const moodAnim =
    mood === 'celebrate'
      ? 'animate-lea-bounce'
      : mood === 'happy'
        ? 'animate-lea-pop'
        : mood === 'rest'
          ? ''
          : '';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={`shrink-0 overflow-visible select-none ${moodAnim} ${className}`}
      role="img"
      aria-label={`Acompañante ${COMPANIONS.find((c) => c.id === id)?.name ?? id}`}
      data-companion-id={id}
      data-companion-mood={mood}
    >
      <AccessoryBackLayer accessory={accessory} />
      {renderCharacterBody(id, mood)}
      <AccessoryFrontLayer accessory={accessory} />
    </svg>
  );
};
