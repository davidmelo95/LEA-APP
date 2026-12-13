import React, { useState } from 'react';
import { WORLDS } from '../data/worlds';
import { CompanionAccessoryId, CompanionId, CompanionMood, WorldId } from '../types/lea';

import { CompanionArt } from './CompanionArt';

interface Props {
  companionId?: CompanionId;
  worldId: WorldId;
  mood?: CompanionMood;
  accessory?: CompanionAccessoryId;
  reducedMotion?: boolean;
  onTap?: () => void;
  className?: string;
}

type CostumeVariant =
  | 'fairy'
  | 'mermaid'
  | 'winter'
  | 'forest'
  | 'royal'
  | 'hero'
  | 'space'
  | 'explorer'
  | 'builder'
  | 'rainbow';

function getWorldCostume(worldId: WorldId): CostumeVariant {
  switch (worldId) {
    case 'hadas':
    case 'deseos':
    case 'luciernagas':
    case 'monstruos':
      return 'fairy';
    case 'sirenas':
    case 'submarinos':
      return 'mermaid';
    case 'hielo':
    case 'ninja':
      return 'winter';
    case 'bosque':
    case 'arquera':
    case 'guerreraDragon':
      return 'forest';
    case 'baile':
    case 'biblioteca':
    case 'suenos':
    case 'milEstrellas':
    case 'reinoDragones':
    case 'caballeros':
      return 'royal';
    case 'heroes':
    case 'detectives':
    case 'trueno':
    case 'legendarios':
    case 'campeones':
      return 'hero';
    case 'espacio':
    case 'estrellasGuardianes':
    case 'robots':
      return 'space';
    case 'dinosaurios':
    case 'oceano':
    case 'plataformas':
      return 'explorer';
    case 'velocidad':
    case 'juguetes':
    case 'construccion':
      return 'builder';
    case 'criaturas':
    default:
      return 'rainbow';
  }
}

/**
 * Exact approved Fantasía contemporánea animated storybook companion from LEA_diseno_aprobado.html,
 * enhanced with natural eye-blinking, gentle tap reaction, equipped accessory support,
 * and thematic costumes for all 32 worlds.
 */
export const ThematicCompanion: React.FC<Props> = ({
  worldId,
  companionId,
  mood = 'idle',
  accessory = 'none',
  reducedMotion = false,
  onTap,
  className = '',
}) => {
  const [tickled, setTickled] = useState(false);
  const world = WORLDS[worldId] ?? WORLDS.hadas;
  const costume = getWorldCostume(world.id);
  const cloth = world.palette.cloth;
  const isHappy = tickled || mood === 'happy' || mood === 'celebrate';

  const handleClick = () => {
    setTickled(true);
    window.setTimeout(() => setTickled(false), 950);
    onTap?.();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Saludar a tu acompañante en ${world.name}`}
      className={`group relative mx-auto block border-0 bg-transparent p-0 focus-visible:rounded-3xl ${className}`}
      data-companion-world={world.id}
      data-companion-costume={costume}
    >
      {companionId && companionId !== 'conejitaLuna' ? (
        <div className="relative mx-auto flex items-center justify-center lea-mascot-svg" style={{minHeight:104}}>
          <CompanionArt id={companionId} accessory={accessory} mood={tickled ? 'happy' : mood} size={120} className="max-h-full max-w-full" />
          <span aria-hidden="true" className="absolute bottom-0 right-0 rounded-full px-2 py-1 text-xs font-black" style={{background:world.palette.soft,color:world.palette.ink}}>{world.shortName}</span>
        </div>
      ) : <svg
        viewBox="0 0 180 150"
        className={`lea-mascot-svg overflow-visible ${
          reducedMotion ? '' : tickled ? 'animate-lea-bounce' : 'animate-lea-bob'
        }`}
        role="img"
        aria-hidden="true"
      >
        {/* Soft ground shadow */}
        <ellipse cx="90" cy="137" rx="50" ry="8" fill="#4f6766" opacity="0.14" />

        {/* BACK COSTUME LAYERS (wings, cape) */}
        {(costume === 'fairy' || accessory === 'alas') && (
          <g>
            <path
              d="M73 114Q11 70 35 43Q65 27 87 87Q109 27 145 43Q165 69 109 114Z"
              fill={world.id === 'luciernagas' ? '#d4eef0' : '#d1bce8'}
              stroke="#b4a0cf"
              strokeWidth="1.5"
            />
            <path
              d="M38 47L86 101M143 47L95 101"
              stroke="#f8ecff"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        )}

        {(costume === 'hero' || accessory === 'capa') && (
          <path
            d="M62 106 L34 132 Q90 124 146 132 L118 106 Z"
            fill="#df8888"
            stroke="#c16c6c"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        )}

        {/* Torso / tunic tinted to active world cloth */}
        <ellipse cx="90" cy="116" rx="31" ry="23" fill={cloth} />

        {/* Ears (exact LEA_diseno_aprobado.html geometry) */}
        <ellipse cx="70" cy="37" rx="12" ry="30" transform="rotate(-15 70 37)" fill="#e5c5ac" />
        <ellipse cx="110" cy="37" rx="12" ry="30" transform="rotate(15 110 37)" fill="#e5c5ac" />
        <ellipse cx="70" cy="36" rx="5" ry="19" transform="rotate(-15 70 36)" fill="#efc4cb" />
        <ellipse cx="110" cy="36" rx="5" ry="19" transform="rotate(15 110 36)" fill="#efc4cb" />

        {/* Head */}
        <rect x="49" y="49" width="82" height="66" rx="32" fill="#edd2bc" />

        {/* Eyes with natural blink or happy arcs */}
        {isHappy ? (
          <g stroke="#524c55" strokeWidth="2.8" fill="none" strokeLinecap="round">
            <path d="M70 79 Q76 72 82 79" />
            <path d="M99 79 Q105 72 111 79" />
          </g>
        ) : (
          <g className={reducedMotion ? '' : 'animate-lea-blink'}>
            <ellipse cx="76" cy="77" rx="3.5" ry="4.5" fill="#524c55" />
            <ellipse cx="105" cy="77" rx="3.5" ry="4.5" fill="#524c55" />
            <circle cx="74.8" cy="75.5" r="1.2" fill="#ffffff" />
            <circle cx="103.8" cy="75.5" r="1.2" fill="#ffffff" />
          </g>
        )}

        {/* Nose, smile, rosy cheeks */}
        <ellipse cx="90" cy="87" rx="4" ry="3" fill="#b38383" />
        {isHappy ? (
          <path d="M82 93 Q90 103 98 93" stroke="#796068" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M84 94 Q90 100 96 94" stroke="#796068" strokeWidth="2" fill="none" strokeLinecap="round" />
        )}
        <ellipse cx="65" cy="88" rx="7" ry="4" fill="#e8a9a4" opacity={isHappy ? 0.95 : 0.85} />
        <ellipse cx="116" cy="88" rx="7" ry="4" fill="#e8a9a4" opacity={isHappy ? 0.95 : 0.85} />

        {/* FRONT WORLD-THEMATIC GEAR */}
        {costume === 'winter' && (
          <g>
            <path
              d="M65 110Q90 122 115 110M104 116L113 136"
              stroke="#9bb4dc"
              strokeWidth="9"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="122" cy="54" r="5" fill="#eaf6ff" stroke="#9bb4dc" strokeWidth="1.5" />
          </g>
        )}

        {costume === 'mermaid' && (
          <g>
            <path
              d="M90 123Q120 101 145 121Q129 141 112 129M143 122Q161 103 167 120Q158 140 143 122"
              fill="#80bfbe"
            />
            <circle cx="122" cy="55" r="5.5" fill="#eab5c9" />
            <circle cx="122" cy="55" r="2.2" fill="#fff0de" />
          </g>
        )}

        {costume === 'fairy' && (
          <path
            d="M119 52L121 42 130 37 131 47 139 52 130 57 126 65 123 57Z"
            fill="#edcf85"
          />
        )}

        {costume === 'forest' && (
          <g transform="translate(120 50)">
            <ellipse cx="-6" cy="2" rx="7" ry="4" transform="rotate(-24 -6 2)" fill="#85b98e" />
            <ellipse cx="6" cy="2" rx="7" ry="4" transform="rotate(24 6 2)" fill="#85b98e" />
            <circle cx="0" cy="0" r="5" fill="#e8a0bc" />
            <circle cx="0" cy="0" r="2.2" fill="#f7d687" />
          </g>
        )}

        {costume === 'royal' && (
          <g transform="translate(90 48)">
            <path
              d="M-16 4 L-12 -10 L0 -2 L12 -10 L16 4 Z"
              fill="#f1ca6f"
              stroke="#cfa145"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="0" cy="-2" r="2.4" fill="#e496b4" />
          </g>
        )}

        {costume === 'hero' && (
          <g>
            <circle cx="90" cy="118" r="9" fill="#fffdf7" />
            <path
              d="M90 111 L92.2 115.6 L97.2 116.2 L93.5 119.5 L94.4 124.2 L90 121.8 L85.6 124.2 L86.5 119.5 L82.8 116.2 L87.8 115.6 Z"
              fill="#e9b858"
            />
          </g>
        )}

        {costume === 'space' && (
          <g>
            <path
              d="M46 82 A44 44 0 0 1 134 82"
              fill="rgba(220, 240, 255, 0.2)"
              stroke="#9ec2e4"
              strokeWidth="3"
            />
            <circle cx="90" cy="118" r="6" fill="#f5d57c" />
          </g>
        )}

        {costume === 'explorer' && (
          <g>
            <path
              d="M66 109 Q90 121 114 109"
              stroke="#d99f6c"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="90" cy="118" r="5" fill="#f2d07c" />
          </g>
        )}

        {costume === 'builder' && (
          <g transform="translate(90 49)">
            <path d="M-20 4 C-20 -12 20 -12 20 4 Z" fill="#f1c766" stroke="#cca041" strokeWidth="1.5" />
            <rect x="-24" y="2" width="48" height="5" rx="2.5" fill="#e3b450" />
          </g>
        )}

        {costume === 'rainbow' && (
          <g transform="translate(122 52)">
            <path d="M-12 6 A12 12 0 0 1 12 6" fill="none" stroke="#e9a4ad" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M-8 6 A8 8 0 0 1 8 6" fill="none" stroke="#f3cf88" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M-4 6 A4 4 0 0 1 4 6" fill="none" stroke="#9ecae4" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        )}

        {/* EQUIPPED PLAYER ACCESSORY (preserves unlockable Tesoros accessories) */}
        {accessory === 'lentes' && (
          <g stroke="#524c55" strokeWidth="2.2" fill="rgba(205,234,251,0.38)">
            <rect x="64" y="70" width="22" height="14" rx="5" />
            <rect x="94" y="70" width="22" height="14" rx="5" />
            <line x1="86" y1="77" x2="94" y2="77" />
          </g>
        )}
        {accessory === 'corona' && costume !== 'royal' && (
          <g transform="translate(90 48)">
            <path d="M-15 4 L-11 -9 L0 -2 L11 -9 L15 4 Z" fill="#f1ca6f" stroke="#cfa145" strokeWidth="1.5" />
          </g>
        )}
        {accessory === 'flor' && costume !== 'forest' && (
          <g transform="translate(122 54)">
            <circle cx="0" cy="0" r="6" fill="#e8a0bc" />
            <circle cx="0" cy="0" r="2.8" fill="#f7d687" />
          </g>
        )}
        {accessory === 'sombrero' && (
          <g transform="translate(90 48)">
            <ellipse cx="0" cy="4" rx="22" ry="5" fill="#9c82c7" />
            <path d="M-12 3 L0 -22 L12 3 Z" fill="#8267b0" />
            <circle cx="0" cy="-8" r="2.5" fill="#f5d57c" />
          </g>
        )}
        {(accessory === 'medalla' || accessory === 'estrella') && (
          <g transform="translate(90 120)">
            <circle r="7" fill="#f1ca6f" stroke="#cfa145" strokeWidth="1.5" />
          </g>
        )}
        {accessory === 'varita' && (
          <g transform="translate(136 96) rotate(22)">
            <line x1="0" y1="22" x2="0" y2="0" stroke="#d594b7" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M0 -10 L3 -3 L10 -2 L4 3 L6 10 L0 6 L-6 10 L-4 3 L-10 -2 L-3 -3 Z" fill="#f5d57c" />
          </g>
        )}
      </svg>}
    </button>
  );
};
