import { hasMotif, WorldMotifShape } from './WorldMotifArt';
import React from 'react';
import { WorldObjectKind } from '../types/lea';

interface Props {
  kind: WorldObjectKind;
  size?: number;
  className?: string;
}

/**
 * Fantasía contemporánea vector object library (75 objects across 32 worlds).
 * Preserves the exact approved storybook illustrations for flower, shell, and crystal
 * from LEA_diseno_aprobado.html, and harmonizes every other object in soft pastel fills
 * with gentle warm outlines (zero harsh neon or black strokes).
 */
export const WorldObjectArt: React.FC<Props> = ({ kind, size = 56, className = '' }) => {
  const renderShape = () => {
    if(hasMotif(kind))return <WorldMotifShape kind={kind}/>;
    switch (kind) {
      /* === EXACT APPROVED PROTOTYPE HERO OBJECTS === */
      case 'florMagica':
        return (
          <g transform="translate(8.8, 1.5) scale(0.58)">
            <path d="M40 40Q35 75 40 100" fill="none" stroke="#639676" strokeWidth="6" strokeLinecap="round" />
            <path d="M40 83Q12 85 13 62Q36 62 40 83M40 74Q66 70 67 53Q44 54 40 74" fill="#85b58b" />
            <g fill="#e8a0bc" stroke="#ca84a5" strokeWidth="1.2">
              <ellipse cx="40" cy="17" rx="14" ry="17" />
              <ellipse cx="62" cy="32" rx="16" ry="14" />
              <ellipse cx="54" cy="54" rx="15" ry="17" />
              <ellipse cx="26" cy="54" rx="15" ry="17" />
              <ellipse cx="18" cy="32" rx="16" ry="14" />
            </g>
            <circle cx="40" cy="35" r="15" fill="#f7d687" />
            <circle cx="35" cy="34" r="2.2" fill="#987451" />
            <circle cx="45" cy="34" r="2.2" fill="#987451" />
            <path d="M35 40Q40 46 45 40" stroke="#987451" fill="none" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        );
      case 'concha':
        return (
          <g transform="translate(8.8, 1.5) scale(0.58)">
            <path
              d="M8 66C-2 45 6 27 24 29C26 10 45 9 53 25C72 17 84 33 74 49C91 68 68 89 40 92C20 88 12 79 8 66Z"
              fill="#eab5c9"
              stroke="#b87b9a"
              strokeWidth="2.2"
            />
            <path
              d="M40 89Q4 43 22 34M40 89Q22 30 34 24M40 89Q64 28 52 24M40 89Q80 50 70 37"
              stroke="#f9dce4"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
            />
            <ellipse cx="40" cy="77" rx="18" ry="14" fill="#fff0de" />
            <ellipse cx="35" cy="72" rx="6" ry="4" fill="#fff" />
          </g>
        );
      case 'cristal':
        return (
          <g transform="translate(8.8, 1.5) scale(0.58)">
            <path d="M40 6L70 36 63 86 40 101 13 80 10 39Z" fill="#a3d8ec" stroke="#76abc9" strokeWidth="2.2" />
            <path d="M40 6L31 43 10 39Z" fill="#edfaff" />
            <path d="M40 6L70 36 51 43Z" fill="#cceafb" />
            <path d="M31 43L51 43 40 101 13 80Z" fill="#a7b8e8" />
            <path d="M51 43L70 36 63 86 40 101Z" fill="#7bbad9" />
            <path d="M21 22L25 34 37 38 25 42 21 54 17 42 5 38 17 34Z" fill="#fff" opacity="0.9" />
          </g>
        );

      /* === OCEAN & WATER OBJECTS === */
      case 'perla':
        return (
          <g>
            <circle cx="32" cy="34" r="21" fill="#f3f8fc" stroke="#9ecdd4" strokeWidth="2.4" />
            <circle cx="34" cy="36" r="16" fill="#e0f0f7" opacity="0.65" />
            <ellipse cx="25" cy="25" rx="7" ry="4.5" transform="rotate(-25 25 25)" fill="#ffffff" opacity="0.92" />
            <circle cx="40" cy="42" r="3.5" fill="#eab5c9" opacity="0.55" />
          </g>
        );
      case 'estrellaMar':
        return (
          <g>
            <path
              d="M32 9 L38.5 23.5 L54 25 L42.5 35.5 L45.5 51 L32 43.2 L18.5 51 L21.5 35.5 L10 25 L25.5 23.5 Z"
              fill="#e99a95"
              stroke="#c97b77"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="32" cy="31" r="4" fill="#fff1ec" opacity="0.85" />
            <circle cx="32" cy="19" r="2" fill="#fff1ec" />
            <circle cx="21" cy="28" r="2" fill="#fff1ec" />
            <circle cx="43" cy="28" r="2" fill="#fff1ec" />
          </g>
        );
      case 'coral':
        return (
          <g>
            <path
              d="M26 54 C26 40 20 36 16 28 C14 23 19 20 22 24 C24 27 26 32 28 32 L28 16 C28 11 35 11 35 16 L35 28 C38 26 42 20 46 21 C50 22 49 28 45 31 C40 35 37 42 37 54 Z"
              fill="#e3a688"
              stroke="#c78a6c"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="31.5" cy="18" r="2.2" fill="#fff6ef" opacity="0.85" />
            <circle cx="44" cy="25" r="2" fill="#fff6ef" opacity="0.85" />
          </g>
        );
      case 'pez':
        return (
          <g>
            <path d="M46 32 L57 22 L55 42 Z" fill="#dc9c92" />
            <ellipse cx="30" cy="32" rx="19" ry="13" fill="#edba8b" stroke="#ce9a6d" strokeWidth="1.8" />
            <path d="M27 19 C32 25 32 39 27 45" stroke="#fff3d9" strokeWidth="3.8" fill="none" />
            <circle cx="20" cy="29" r="2.8" fill="#456a77" />
            <circle cx="19" cy="28" r="1" fill="#ffffff" />
            <path d="M16 35 Q20 38 24 35" stroke="#456a77" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'caracol':
        return (
          <g>
            <path d="M12 48 Q32 54 52 46 Q46 36 32 38 Q18 36 12 48 Z" fill="#f3dfc1" stroke="#c8ae89" strokeWidth="2" />
            <circle cx="33" cy="31" r="17" fill="#d7a8c4" stroke="#b383a1" strokeWidth="2" />
            <path d="M33 31 m-11 0 a11 11 0 1 1 20 6 a7 7 0 1 1 -13 -3 a3.5 3.5 0 1 1 6 1" fill="none" stroke="#fae7f2" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="19" cy="43" r="1.8" fill="#5d4c5f" />
          </g>
        );
      case 'caballitoMar':
        return (
          <g>
            <path
              d="M36 12 C26 12 22 20 26 27 C30 33 22 39 24 46 C26 53 36 55 40 49 C42 46 38 43 35 45 C32 47 30 43 33 38 C37 32 44 26 42 18 C41 14 39 12 36 12 Z"
              fill="#e8c382"
              stroke="#c49f5e"
              strokeWidth="2"
            />
            <path d="M23 19 L15 21 L23 24" fill="#e8c382" stroke="#c49f5e" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M41 24 Q49 27 42 32" fill="#f5deb3" stroke="#c49f5e" strokeWidth="1.6" />
            <circle cx="30" cy="18" r="2" fill="#46384d" />
          </g>
        );

      /* === ICE & SNOW OBJECTS === */
      case 'copo':
        return (
          <g stroke="#7da8d6" strokeWidth="3.2" strokeLinecap="round">
            <line x1="32" y1="10" x2="32" y2="54" />
            <line x1="12" y1="21" x2="52" y2="43" />
            <line x1="52" y1="21" x2="12" y2="43" />
            <circle cx="32" cy="32" r="7" fill="#edf7ff" stroke="#9ec4e8" strokeWidth="2.2" />
            <circle cx="32" cy="14" r="3" fill="#cfe6fb" stroke="none" />
            <circle cx="32" cy="50" r="3" fill="#cfe6fb" stroke="none" />
          </g>
        );
      case 'coronaHielo':
        return (
          <g>
            <path d="M12 45 L10 21 L23 31 L32 14 L41 31 L54 21 L52 45 Z" fill="#b4c8ec" stroke="#85a1cf" strokeWidth="2.2" strokeLinejoin="round" />
            <rect x="12" y="43" width="40" height="7" rx="3.5" fill="#92addb" />
            <circle cx="32" cy="27" r="4" fill="#f6dc8d" />
            <circle cx="20" cy="37" r="2.5" fill="#edf7ff" />
            <circle cx="44" cy="37" r="2.5" fill="#edf7ff" />
          </g>
        );
      case 'pinguino':
        return (
          <g>
            <ellipse cx="32" cy="35" rx="17" ry="20" fill="#5e7491" />
            <ellipse cx="32" cy="39" rx="11.5" ry="14" fill="#f8fbff" />
            <circle cx="26" cy="26" r="2.5" fill="#30466a" />
            <circle cx="38" cy="26" r="2.5" fill="#30466a" />
            <circle cx="25.2" cy="25.2" r="0.9" fill="#ffffff" />
            <circle cx="37.2" cy="25.2" r="0.9" fill="#ffffff" />
            <polygon points="28,31 36,31 32,36" fill="#e5a670" />
            <ellipse cx="24" cy="54" rx="5" ry="2.5" fill="#e5a670" />
            <ellipse cx="40" cy="54" rx="5" ry="2.5" fill="#e5a670" />
          </g>
        );
      case 'gemaAzul':
        return (
          <g>
            <polygon points="20,14 44,14 54,28 32,54 10,28" fill="#89c4e6" stroke="#68a3c9" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="20,14 44,14 38,28 26,28" fill="#e9f6ff" opacity="0.9" />
            <polygon points="26,28 38,28 32,54" fill="#63a2cc" opacity="0.55" />
          </g>
        );
      case 'espejoHielo':
        return (
          <g>
            <rect x="28" y="42" width="8" height="16" rx="4" fill="#9bb8de" stroke="#7596c2" strokeWidth="1.8" />
            <ellipse cx="32" cy="26" rx="16" ry="18" fill="#b7d5f0" stroke="#7ea2cc" strokeWidth="2.4" />
            <ellipse cx="32" cy="26" rx="11" ry="13" fill="#ecf8ff" />
            <path d="M25 22 L33 15 M27 29 L38 20" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        );
      case 'bufanda':
        return (
          <g>
            <rect x="12" y="20" width="40" height="14" rx="7" fill="#9ab9df" stroke="#7394c0" strokeWidth="2" />
            <path d="M36 28 L46 28 L49 52 L39 52 Z" fill="#83a6d4" stroke="#6b8db8" strokeWidth="1.8" strokeLinejoin="round" />
            <line x1="18" y1="27" x2="46" y2="27" stroke="#edf6ff" strokeWidth="2.5" strokeDasharray="5 4" strokeLinecap="round" />
            <line x1="40" y1="52" x2="40" y2="57" stroke="#edf6ff" strokeWidth="2" strokeLinecap="round" />
            <line x1="44" y1="52" x2="44" y2="57" stroke="#edf6ff" strokeWidth="2" strokeLinecap="round" />
            <line x1="48" y1="52" x2="48" y2="57" stroke="#edf6ff" strokeWidth="2" strokeLinecap="round" />
          </g>
        );

      /* === FOREST, FAIRY & GARDEN OBJECTS === */
      case 'manzana':
        return (
          <g>
            <path d="M32 18 C24 12 12 18 12 32 C12 46 21 54 29 53 C31 52.8 33 52.8 35 53 C43 54 52 46 52 32 C52 18 40 12 32 18 Z" fill="#e17e76" stroke="#c3625b" strokeWidth="2" />
            <path d="M32 18 C32 11 36 8 40 8" stroke="#8b6953" strokeWidth="3.2" fill="none" strokeLinecap="round" />
            <ellipse cx="40" cy="13" rx="7" ry="4" transform="rotate(-25 40 13)" fill="#85b58b" />
            <ellipse cx="22" cy="27" rx="4" ry="7" transform="rotate(-15 22 27)" fill="#ffffff" opacity="0.45" />
          </g>
        );
      case 'florSolar':
      case 'florPlat': {
        const petalColor = kind === 'florSolar' ? '#f1c76e' : '#e89cb1';
        const centerColor = kind === 'florSolar' ? '#fff3c4' : '#f7d687';
        return (
          <g>
            <circle cx="32" cy="16" r="10" fill={petalColor} />
            <circle cx="47" cy="27" r="10" fill={petalColor} />
            <circle cx="41" cy="45" r="10" fill={petalColor} />
            <circle cx="23" cy="45" r="10" fill={petalColor} />
            <circle cx="17" cy="27" r="10" fill={petalColor} />
            <circle cx="32" cy="32" r="11" fill={centerColor} stroke="#ffffff" strokeWidth="2.2" />
            <circle cx="29" cy="29" r="2.2" fill="#ffffff" opacity="0.85" />
          </g>
        );
      }
      case 'hongoBosque':
      case 'hongoPlat': {
        const capColor = kind === 'hongoPlat' ? '#aa7957' : '#cc9abd';
        return (
          <g>
            <rect x="22" y="34" width="20" height="19" rx="8" fill="#f3dfc1" stroke="#d8be98" strokeWidth="2" />
            <path d="M10 36 C10 17 20 11 32 11 C44 11 54 17 54 36 Z" fill={capColor} stroke="#ffffff" strokeWidth="1.8" />
            <circle cx="23" cy="24" r="4.2" fill="#fff6f8" opacity="0.92" />
            <circle cx="39" cy="21" r="3.6" fill="#fff6f8" opacity="0.92" />
            <circle cx="43" cy="31" r="2.8" fill="#fff6f8" opacity="0.92" />
          </g>
        );
      }
      case 'mariposa':
        return (
          <g>
            <ellipse cx="20" cy="26" rx="12" ry="10" fill="#c69ed9" />
            <ellipse cx="44" cy="26" rx="12" ry="10" fill="#c69ed9" />
            <ellipse cx="22" cy="41" rx="9" ry="8" fill="#e8a0bc" />
            <ellipse cx="42" cy="41" rx="9" ry="8" fill="#e8a0bc" />
            <rect x="29" y="18" width="6" height="28" rx="3" fill="#7c6391" />
            <circle cx="20" cy="26" r="3.5" fill="#f7e3a1" />
            <circle cx="44" cy="26" r="3.5" fill="#f7e3a1" />
          </g>
        );
      case 'bellota':
        return (
          <g>
            <path d="M16 28 C16 44 24 54 32 54 C40 54 48 44 48 28 Z" fill="#cfa072" />
            <path d="M12 29 C12 18 22 14 32 14 C42 14 52 18 52 29 Z" fill="#9c7356" />
            <line x1="32" y1="8" x2="32" y2="15" stroke="#825f47" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="24" cy="37" rx="3" ry="6" fill="#faebd2" opacity="0.55" />
          </g>
        );
      case 'hojaMagica':
        return (
          <g>
            <path d="M14 50 C14 26 28 12 52 12 C52 36 38 50 14 50 Z" fill="#88bc93" stroke="#669a74" strokeWidth="2" />
            <path d="M14 50 L44 20" stroke="#edf9ef" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="40" cy="24" r="3" fill="#f7dc89" />
          </g>
        );
      case 'campanilla':
        return (
          <g>
            <path d="M36 12 Q24 14 24 24" fill="none" stroke="#6c9f7a" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M16 42 C16 26 24 20 32 20 C40 20 48 26 48 42 Q40 38 32 42 Q24 38 16 42 Z" fill="#c7b0e4" stroke="#9e85bf" strokeWidth="2" />
            <circle cx="32" cy="45" r="4.5" fill="#f3d280" />
          </g>
        );
      case 'farol':
        return (
          <g>
            <rect x="18" y="16" width="28" height="34" rx="10" fill="#fbe8a4" stroke="#d8ab55" strokeWidth="2.6" />
            <rect x="22" y="10" width="20" height="7" rx="3.5" fill="#a88363" />
            <rect x="22" y="49" width="20" height="6" rx="3" fill="#a88363" />
            <ellipse cx="32" cy="33" rx="7" ry="11" fill="#ffffff" opacity="0.72" />
          </g>
        );
      case 'luciernaga':
        return (
          <g>
            <circle cx="32" cy="38" r="14" fill="#fbe8a4" opacity="0.55" />
            <ellipse cx="22" cy="26" rx="9" ry="5" transform="rotate(-20 22 26)" fill="#e7ecfb" />
            <ellipse cx="42" cy="26" rx="9" ry="5" transform="rotate(20 42 26)" fill="#e7ecfb" />
            <ellipse cx="32" cy="37" rx="9" ry="11" fill="#f3cd67" />
            <circle cx="32" cy="24" r="7" fill="#5b547a" />
            <circle cx="29.5" cy="23" r="1.5" fill="#ffffff" />
            <circle cx="34.5" cy="23" r="1.5" fill="#ffffff" />
          </g>
        );
      case 'pincel':
        return (
          <g transform="rotate(-28 32 32)">
            <rect x="28" y="24" width="8" height="30" rx="4" fill="#b292d4" />
            <rect x="27" y="19" width="10" height="7" rx="2" fill="#e6e1ec" />
            <path d="M27 19 C26 10 32 6 32 6 C32 6 38 10 37 19 Z" fill="#f0c86d" />
          </g>
        );
      case 'coronaFloral':
        return (
          <g>
            <circle cx="32" cy="32" r="18" fill="none" stroke="#85b98e" strokeWidth="5.5" />
            <circle cx="32" cy="14" r="6" fill="#e8a0bc" />
            <circle cx="48" cy="26" r="5.5" fill="#f5d17b" />
            <circle cx="16" cy="26" r="5.5" fill="#c7a5de" />
            <circle cx="22" cy="46" r="5.5" fill="#e59994" />
            <circle cx="42" cy="46" r="5.5" fill="#92c5df" />
          </g>
        );

      /* === NEW UNIVERSAL STORYBOOK OBJECTS === */
      case 'libroMagico':
        return (
          <g>
            <path d="M12 18 Q22 14 32 20 Q42 14 52 18 V48 Q42 44 32 50 Q22 44 12 48 Z" fill="#b79bd5" stroke="#8f72b0" strokeWidth="2" />
            <path d="M16 20 Q24 17 32 22 Q40 17 48 20 V45 Q40 42 32 47 Q24 42 16 45 Z" fill="#fff7e6" />
            <line x1="32" y1="22" x2="32" y2="47" stroke="#d5c0e8" strokeWidth="2" />
            <path d="M32 10 L34 15 L39 16 L35 19 L36 24 L32 21 L28 24 L29 19 L25 16 L30 15 Z" fill="#f4cb72" />
          </g>
        );
      case 'llaveDorada':
        return (
          <g transform="rotate(-35 32 32)">
            <circle cx="20" cy="32" r="10" fill="none" stroke="#e4b75c" strokeWidth="5" />
            <line x1="30" y1="32" x2="54" y2="32" stroke="#e4b75c" strokeWidth="5" strokeLinecap="round" />
            <line x1="44" y1="32" x2="44" y2="41" stroke="#e4b75c" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="51" y1="32" x2="51" y2="39" stroke="#e4b75c" strokeWidth="4.5" strokeLinecap="round" />
          </g>
        );
      case 'estrellaDeseo':
        return (
          <g>
            <path d="M12 48 Q22 36 30 34" stroke="#f7e3a1" strokeWidth="5" strokeLinecap="round" fill="none" />
            <path d="M38 12 L43 23 L55 24 L46 32 L48 44 L38 38 L28 44 L30 32 L21 24 L33 23 Z" fill="#f4cd72" stroke="#d7a84a" strokeWidth="2" strokeLinejoin="round" />
          </g>
        );
      case 'brujula':
        return (
          <g>
            <circle cx="32" cy="34" r="20" fill="#e4be74" stroke="#b9924b" strokeWidth="2.2" />
            <circle cx="32" cy="34" r="15" fill="#fffaf0" />
            <polygon points="32,21 36,34 32,37 28,34" fill="#d97a74" />
            <polygon points="32,47 36,34 32,31 28,34" fill="#6f97b5" />
            <circle cx="32" cy="34" r="2.5" fill="#463b4f" />
          </g>
        );
      case 'engraje':
        return (
          <g>
            <circle cx="32" cy="32" r="17" fill="#9fb9cc" stroke="#7695ad" strokeWidth="2.2" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
              <rect
                key={a}
                x="28.5"
                y="8"
                width="7"
                height="9"
                rx="2.5"
                fill="#9fb9cc"
                stroke="#7695ad"
                strokeWidth="1.5"
                transform={`rotate(${a} 32 32)`}
              />
            ))}
            <circle cx="32" cy="32" r="7" fill="#fffdf7" stroke="#7695ad" strokeWidth="2" />
          </g>
        );
      case 'telescopio':
        return (
          <g transform="rotate(-24 32 32)">
            <rect x="12" y="25" width="38" height="12" rx="5" fill="#89a8d6" stroke="#6280b0" strokeWidth="2" />
            <rect x="44" y="23" width="10" height="16" rx="3" fill="#e8c373" stroke="#be9849" strokeWidth="1.8" />
            <rect x="10" y="27" width="6" height="8" rx="2" fill="#e8c373" />
            <line x1="28" y1="37" x2="22" y2="52" stroke="#7f6c5d" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="34" y1="37" x2="40" y2="52" stroke="#7f6c5d" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        );
      case 'cascoObra':
        return (
          <g>
            <path d="M14 40 C14 22 22 14 32 14 C42 14 50 22 50 40 Z" fill="#f1c766" stroke="#c89d41" strokeWidth="2.2" />
            <rect x="10" y="38" width="44" height="8" rx="4" fill="#e3b450" stroke="#c89d41" strokeWidth="1.8" />
            <rect x="29" y="14" width="6" height="24" rx="3" fill="#fae29f" />
          </g>
        );
      case 'banderin':
        return (
          <g>
            <line x1="16" y1="12" x2="16" y2="54" stroke="#8d735c" strokeWidth="4" strokeLinecap="round" />
            <path d="M18 14 L52 24 L18 36 Z" fill="#e48a84" stroke="#c46d67" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="29" cy="24" r="4" fill="#fae29c" />
          </g>
        );
      case 'cristalRosa':
        return (
          <g>
            <polygon points="32,8 50,24 44,54 20,54 14,24" fill="#eab3cb" stroke="#c485a3" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="32,8 50,24 32,33 14,24" fill="#fce9f2" opacity="0.88" />
            <circle cx="26" cy="21" r="2.4" fill="#ffffff" />
          </g>
        );
      case 'nubeSuave':
        return (
          <g>
            <path d="M18 46 H47 C53 46 56 41 55 36 C54 31 49 28 44 29 C43 21 36 16 28 18 C22 19 18 24 18 30 C13 30 9 34 9 39 C9 43 13 46 18 46 Z" fill="#fffdf8" stroke="#c8d8e8" strokeWidth="2.2" />
            <circle cx="27" cy="35" r="2" fill="#6b7a8c" />
            <circle cx="38" cy="35" r="2" fill="#6b7a8c" />
            <path d="M30 39 Q32.5 42 35 39" fill="none" stroke="#6b7a8c" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        );

      /* === HEROES, SPACE, DINO, VEHICLES & PALACE OBJECTS === */
      case 'escudo':
        return (
          <g>
            <path d="M32 9 L51 16 L49 34 C48 45 40 52 32 55 C24 52 16 45 15 34 L13 16 Z" fill="#779fd0" stroke="#577dad" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M32 15 L45 20 L43.5 33 C42.8 41 37 46 32 49 C27 46 21.2 41 20.5 33 L19 20 Z" fill="#df8888" />
            <path d="M32 22 L34.8 28.5 L42 29.2 L36.5 33.8 L38.2 40.8 L32 37 L25.8 40.8 L27.5 33.8 L22 29.2 L29.2 28.5 Z" fill="#fae199" />
          </g>
        );
      case 'rayo':
        return (
          <polygon points="36,7 16,35 30,35 26,57 48,28 34,28" fill="#f2cd6d" stroke="#d1a646" strokeWidth="2.2" strokeLinejoin="round" />
        );
      case 'estrellaHeroe':
      case 'estrellaPlat':
      case 'estrellaFugaz':
        return (
          <g>
            <path d="M32 8 L39 23 L55 25 L43 36 L46 52 L32 44 L18 52 L21 36 L9 25 L25 23 Z" fill="#f1c86b" stroke="#d2a547" strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="28" cy="29" r="2.2" fill="#755a3b" />
            <circle cx="36" cy="29" r="2.2" fill="#755a3b" />
            <path d="M29 35 Q32 38 35 35" stroke="#755a3b" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'capa':
        return (
          <g>
            <path d="M22 14 L42 14 L52 52 C42 47 22 47 12 52 Z" fill="#dd8186" stroke="#b96066" strokeWidth="2" />
            <circle cx="32" cy="16" r="5" fill="#f3cd70" />
          </g>
        );
      case 'medalla':
        return (
          <g>
            <path d="M22 10 L30 28 L20 28 L14 10 Z" fill="#7ea4d4" />
            <path d="M42 10 L34 28 L44 28 L50 10 Z" fill="#e18c8c" />
            <circle cx="32" cy="39" r="16" fill="#f0c76a" stroke="#d2a547" strokeWidth="2.4" />
            <path d="M32 29 L34.8 35 L41 35.8 L36.5 40 L37.8 46 L32 43 L26.2 46 L27.5 40 L23 35.8 L29.2 35 Z" fill="#fffdf6" />
          </g>
        );
      case 'moneda':
        return (
          <g>
            <circle cx="32" cy="32" r="21" fill="#e6b75c" stroke="#f7e2a8" strokeWidth="2.8" />
            <circle cx="32" cy="32" r="15" fill="#f2cc76" />
            <rect x="29" y="21" width="6" height="22" rx="3" fill="#fff9df" />
          </g>
        );
      case 'bloque':
        return (
          <g>
            <rect x="12" y="12" width="40" height="40" rx="10" fill="#f0c86d" stroke="#c89a42" strokeWidth="2.6" />
            <circle cx="19" cy="19" r="2.2" fill="#9a7230" />
            <circle cx="45" cy="19" r="2.2" fill="#9a7230" />
            <circle cx="19" cy="45" r="2.2" fill="#9a7230" />
            <circle cx="45" cy="45" r="2.2" fill="#9a7230" />
            <path d="M32 21 L35 28 L42 29 L37 34 L38.5 41 L32 37.5 L25.5 41 L27 34 L22 29 L29 28 Z" fill="#fffdf7" />
          </g>
        );
      case 'planeta':
        return (
          <g>
            <ellipse cx="32" cy="34" rx="26" ry="9" transform="rotate(-18 32 34)" fill="none" stroke="#f3d892" strokeWidth="4.2" />
            <circle cx="32" cy="32" r="16" fill="#b49ad9" stroke="#967abc" strokeWidth="2" />
            <path d="M18 28 Q32 24 46 30" stroke="#e9a9c2" strokeWidth="3.8" fill="none" opacity="0.75" />
            <path d="M9 40 Q32 44 55 28" fill="none" stroke="#f3d892" strokeWidth="3.8" strokeLinecap="round" />
          </g>
        );
      case 'cohete':
        return (
          <g>
            <path d="M32 8 C42 16 44 30 42 44 L22 44 C20 30 22 16 32 8 Z" fill="#fffdf7" stroke="#b9c6d8" strokeWidth="2" />
            <path d="M22 36 L12 46 L22 45 Z" fill="#e18786" />
            <path d="M42 36 L52 46 L42 45 Z" fill="#e18786" />
            <circle cx="32" cy="26" r="6" fill="#8dc4e6" stroke="#c8e5f7" strokeWidth="2" />
            <path d="M27 45 L32 56 L37 45 Z" fill="#edb173" />
          </g>
        );
      case 'luna':
        return (
          <path d="M40 12 C25 14 16 26 18 39 C20 50 32 56 44 52 C34 50 28 42 28 32 C28 22 33 15 40 12 Z" fill="#f7de8d" stroke="#d8b75a" strokeWidth="2.2" strokeLinejoin="round" />
        );
      case 'satelite':
        return (
          <g>
            <rect x="8" y="25" width="14" height="14" rx="3" fill="#89bedd" stroke="#6a9ec0" strokeWidth="2" />
            <rect x="42" y="25" width="14" height="14" rx="3" fill="#89bedd" stroke="#6a9ec0" strokeWidth="2" />
            <rect x="24" y="22" width="16" height="20" rx="5" fill="#e9eef5" stroke="#a5b4c8" strokeWidth="2" />
            <circle cx="32" cy="32" r="4" fill="#f2cc70" />
          </g>
        );
      case 'huevoDino':
        return (
          <g>
            <path d="M32 10 C45 10 50 28 48 40 C46 50 40 55 32 55 C24 55 18 50 16 40 C14 28 19 10 32 10 Z" fill="#faf0d7" stroke="#d9c6a0" strokeWidth="2.2" />
            <circle cx="25" cy="29" r="4.5" fill="#82bd93" />
            <circle cx="39" cy="38" r="5" fill="#82bd93" />
            <circle cx="36" cy="22" r="3" fill="#a5d2b1" />
          </g>
        );
      case 'huella':
        return (
          <g fill="#74aa84">
            <ellipse cx="32" cy="40" rx="13" ry="11" />
            <ellipse cx="19" cy="22" rx="4.5" ry="7" transform="rotate(-18 19 22)" />
            <ellipse cx="32" cy="17" rx="4.5" ry="7.5" />
            <ellipse cx="45" cy="22" rx="4.5" ry="7" transform="rotate(18 45 22)" />
          </g>
        );
      case 'hojaDino':
        return (
          <g>
            <path d="M14 50 C14 26 28 12 52 12 C52 36 38 50 14 50 Z" fill="#7cb789" stroke="#5f976d" strokeWidth="2" />
            <path d="M14 50 L44 20" stroke="#e5f7e8" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        );
      case 'dinoBebe':
        return (
          <g>
            <ellipse cx="34" cy="40" rx="14" ry="12" fill="#80be93" />
            <circle cx="26" cy="24" r="11" fill="#80be93" />
            <circle cx="23" cy="22" r="2.2" fill="#325740" />
            <path d="M20 28 Q24 31 28 28" stroke="#325740" strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="35" cy="17" r="3" fill="#f0c76f" />
            <circle cx="42" cy="25" r="3" fill="#f0c76f" />
            <circle cx="47" cy="34" r="3" fill="#f0c76f" />
          </g>
        );
      case 'varita':
        return (
          <g>
            <line x1="14" y1="52" x2="36" y2="30" stroke="#d594b7" strokeWidth="5.2" strokeLinecap="round" />
            <path d="M40 10 L44 20 L55 21 L46.5 28 L49 38 L40 32.5 L31 38 L33.5 28 L25 21 L36 20 Z" fill="#f5d57c" stroke="#d1aa4d" strokeWidth="1.8" strokeLinejoin="round" />
            <circle cx="24" cy="18" r="2.5" fill="#e9b2ce" />
            <circle cx="52" cy="40" r="2.2" fill="#c3a4db" />
          </g>
        );
      case 'alaHada':
        return (
          <g>
            <ellipse cx="22" cy="26" rx="14" ry="11" transform="rotate(-18 22 26)" fill="#e7d2f5" stroke="#c3a2dc" strokeWidth="2" />
            <ellipse cx="42" cy="26" rx="14" ry="11" transform="rotate(18 42 26)" fill="#e7d2f5" stroke="#c3a2dc" strokeWidth="2" />
            <ellipse cx="24" cy="43" rx="9" ry="8" fill="#d2ecf8" stroke="#9ecae2" strokeWidth="1.8" />
            <ellipse cx="40" cy="43" rx="9" ry="8" fill="#d2ecf8" stroke="#9ecae2" strokeWidth="1.8" />
            <circle cx="32" cy="34" r="4" fill="#f5d57c" />
          </g>
        );
      case 'pocion':
        return (
          <g>
            <rect x="26" y="10" width="12" height="7" rx="3" fill="#b38c6e" />
            <rect x="24" y="16" width="16" height="6" rx="3" fill="#dfe6ef" />
            <circle cx="32" cy="39" r="16" fill="#be9fd9" stroke="#9f7ec0" strokeWidth="2.2" />
            <path d="M18 40 C22 49 42 49 46 40 Z" fill="#88c5ab" />
            <circle cx="27" cy="34" r="3" fill="#ffffff" opacity="0.7" />
          </g>
        );
      case 'semilla':
        return (
          <g>
            <path d="M32 14 C44 22 46 38 32 52 C18 38 20 22 32 14 Z" fill="#83bd90" stroke="#629a70" strokeWidth="2.2" />
            <path d="M32 20 Q36 34 32 48" stroke="#f9e6a5" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'gemaMagica':
        return (
          <g>
            <polygon points="32,8 52,24 44,54 20,54 12,24" fill="#c7a5e0" stroke="#9f7cbd" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="32,8 52,24 32,32 12,24" fill="#f3e6fb" opacity="0.86" />
            <circle cx="26" cy="22" r="2.5" fill="#ffffff" />
          </g>
        );
      case 'farolChino':
        return (
          <g>
            <rect x="24" y="10" width="16" height="5" rx="2" fill="#e9c46a" />
            <ellipse cx="32" cy="31" rx="18" ry="16" fill="#df827c" stroke="#bf645f" strokeWidth="2" />
            <path d="M24 16 Q21 31 24 46 M40 16 Q43 31 40 46" stroke="#f5d581" strokeWidth="2" fill="none" />
            <rect x="24" y="46" width="16" height="4" rx="2" fill="#e9c46a" />
            <line x1="32" y1="50" x2="32" y2="57" stroke="#d6a552" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'abanico':
        return (
          <g>
            <path d="M10 42 C10 20 22 14 32 14 C42 14 54 20 54 42 L32 50 Z" fill="#e28e9b" stroke="#c3707d" strokeWidth="2" />
            <path d="M32 50 L18 22 M32 50 L32 14 M32 50 L46 22" stroke="#fae4a5" strokeWidth="2" />
            <circle cx="32" cy="49" r="3.5" fill="#e9c46a" />
          </g>
        );
      case 'zapatoCristal':
        return (
          <g>
            <path d="M9 24Q11 17 19 19L27 28Q31 36 40 37L51 38Q60 39 59 45Q58 50 47 50H31Q24 50 21 45L17 38V53H10Z" fill="#cce6f6" stroke="#709fc2" strokeWidth="2" strokeLinejoin="round"/>
            <path d="M11 25Q16 23 21 30L28 40Q32 44 45 44H54" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round"/>
            <path d="M10 53H18M32 50H53" stroke="#709fc2" strokeWidth="2" strokeLinecap="round"/>
            <path d="M48 13L50 19 56 21 50 23 48 29 46 23 40 21 46 19Z" fill="#e6c06b"/>
          </g>
        );
      case 'alfombra':
        return (
          <g>
            <polygon points="10,40 24,20 54,24 40,46" fill="#a887c7" stroke="#ecc76e" strokeWidth="2.4" strokeLinejoin="round" />
            <polygon points="18,38 27,25 46,28 37,41" fill="#df8e9f" stroke="#fae4a5" strokeWidth="1.5" />
          </g>
        );
      case 'arco':
        return (
          <g>
            <path d="M18 14 C44 16 44 48 18 50" fill="none" stroke="#9d7458" strokeWidth="4.2" strokeLinecap="round" />
            <line x1="18" y1="14" x2="18" y2="50" stroke="#e4e9ef" strokeWidth="2" />
            <line x1="14" y1="32" x2="52" y2="32" stroke="#6aa079" strokeWidth="3" strokeLinecap="round" />
            <polygon points="54,32 45,27 45,37" fill="#ecc76e" />
          </g>
        );
      case 'nenufar':
        return (
          <g>
            <path d="M10 42 C10 30 22 24 34 26 L30 36 L44 28 C52 32 54 44 44 49 C32 54 12 52 10 42 Z" fill="#7cb98b" stroke="#5f986d" strokeWidth="2" />
            <circle cx="32" cy="28" r="8" fill="#eab0c6" />
            <circle cx="32" cy="28" r="4" fill="#f6d884" />
          </g>
        );
      case 'telarana':
        return (
          <g stroke="#d2e4f7" strokeWidth="2" fill="none">
            <circle cx="32" cy="32" r="22" fill="#7694bf" fillOpacity="0.26" stroke="#88a6d0" />
            <circle cx="32" cy="32" r="14" />
            <circle cx="32" cy="32" r="7" />
            <line x1="10" y1="32" x2="54" y2="32" />
            <line x1="32" y1="10" x2="32" y2="54" />
            <line x1="16" y1="16" x2="48" y2="48" />
            <line x1="48" y1="16" x2="16" y2="48" />
          </g>
        );
      case 'martillo':
        return (
          <g>
            <rect x="28" y="28" width="8" height="26" rx="3" fill="#a27d60" />
            <rect x="14" y="12" width="36" height="18" rx="5" fill="#9fb0c2" stroke="#7d90a5" strokeWidth="2.2" />
            <polygon points="34,14 28,22 33,22 31,28 38,20 33,20" fill="#f6d884" />
          </g>
        );
      case 'bateria':
        return (
          <g>
            <rect x="24" y="10" width="16" height="6" rx="2" fill="#a5b4c6" />
            <rect x="16" y="16" width="32" height="38" rx="7" fill="#7db7d8" stroke="#5f97b8" strokeWidth="2.2" />
            <polygon points="35,22 25,36 32,36 30,48 40,33 33,33" fill="#f6d884" />
          </g>
        );
      case 'auto':
        return (
          <g>
            <path d="M10 38 L16 24 H44 L54 36 V44 H10 Z" fill="#e18782" stroke="#c06a65" strokeWidth="2" strokeLinejoin="round" />
            <rect x="20" y="27" width="12" height="8" rx="2" fill="#d5ecfa" />
            <rect x="35" y="27" width="10" height="8" rx="2" fill="#d5ecfa" />
            <circle cx="20" cy="45" r="6" fill="#4f5666" />
            <circle cx="44" cy="45" r="6" fill="#4f5666" />
            <circle cx="20" cy="45" r="2.5" fill="#f6d884" />
            <circle cx="44" cy="45" r="2.5" fill="#f6d884" />
          </g>
        );
      case 'trenJuguete':
        return (
          <g>
            <rect x="12" y="24" width="38" height="20" rx="5" fill="#7ea8d6" stroke="#6089b8" strokeWidth="2" />
            <rect x="34" y="14" width="14" height="12" rx="3" fill="#f1cc71" />
            <rect x="16" y="16" width="7" height="9" rx="2" fill="#e18782" />
            <circle cx="20" cy="46" r="5" fill="#4f5666" />
            <circle cx="40" cy="46" r="5" fill="#4f5666" />
          </g>
        );
      case 'submarino':
        return (
          <g>
            <rect x="28" y="14" width="8" height="12" rx="3" fill="#dfa858" />
            <ellipse cx="32" cy="36" rx="22" ry="13" fill="#f1cd72" stroke="#cca54d" strokeWidth="2.2" />
            <circle cx="23" cy="36" r="5" fill="#89c3e2" stroke="#ffffff" strokeWidth="2" />
            <circle cx="37" cy="36" r="5" fill="#89c3e2" stroke="#ffffff" strokeWidth="2" />
          </g>
        );
      case 'camion':
        return (
          <g>
            <rect x="10" y="20" width="28" height="24" rx="4" fill="#f1cd72" stroke="#cba44c" strokeWidth="2" />
            <path d="M38 26 H50 L54 34 V44 H38 Z" fill="#e59e6d" stroke="#c07e50" strokeWidth="2" strokeLinejoin="round" />
            <rect x="41" y="29" width="8" height="6" rx="1.5" fill="#d5ecfa" />
            <circle cx="20" cy="46" r="5.5" fill="#4f5666" />
            <circle cx="44" cy="46" r="5.5" fill="#4f5666" />
          </g>
        );
      case 'pergamino':
        return (
          <g>
            <rect x="16" y="14" width="32" height="36" rx="4" fill="#faf0d7" stroke="#c8a872" strokeWidth="2.2" />
            <rect x="12" y="10" width="40" height="6" rx="3" fill="#b88f60" />
            <rect x="12" y="48" width="40" height="6" rx="3" fill="#b88f60" />
            <line x1="22" y1="25" x2="42" y2="25" stroke="#997a54" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="22" y1="34" x2="38" y2="34" stroke="#997a54" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        );
      case 'huevoMagico':
        return (
          <g>
            <path d="M32 10 C45 10 50 28 48 40 C46 50 40 55 32 55 C24 55 18 50 16 40 C14 28 19 10 32 10 Z" fill="#c7a5df" stroke="#a27fbe" strokeWidth="2.2" />
            <path d="M18 32 L26 26 L32 34 L40 26 L46 32" fill="none" stroke="#f5d57c" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="32" cy="43" r="4" fill="#8dc4e6" />
          </g>
        );
      case 'gemaAmbar':
        return <g><path d="M32 7L52 19 57 41 43 58H21L7 41 12 19Z" fill="#e9b866" stroke="#c49446" strokeWidth="2.2" strokeLinejoin="round"/><path d="M32 7L20 24 32 34 44 24Z" fill="#fff0c2"/><path d="M12 19L20 24 32 34 21 58 7 41Z" fill="#dd9e53"/><path d="M44 24L52 19 57 41 43 58 32 34Z" fill="#dca661"/><path d="M20 24L32 34 44 24M32 34V56" stroke="#f4d694" strokeWidth="2" fill="none"/><circle cx="25" cy="19" r="3" fill="#fff6dc"/></g>;
      default:
        return (
          <g data-missing-world-art={kind}>
            <polygon points="32,8 50,24 44,52 20,52 14,24" fill="#e9b866" stroke="#c49446" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="32,8 50,24 32,32 14,24" fill="#fae5a8" opacity="0.82" />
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
      data-world-art={kind}
    >
      {renderShape()}
    </svg>
  );
};

/** Actual supported legacy illustration identifiers; new motifs are registered separately. */
export const RENDERED_WORLD_OBJECT_KEYS=new Set<string>(["florMagica","concha","cristal","perla","estrellaMar","coral","pez","caracol","caballitoMar","copo","coronaHielo","pinguino","gemaAzul","espejoHielo","bufanda","manzana","florSolar","florPlat","hongoBosque","hongoPlat","mariposa","bellota","hojaMagica","campanilla","farol","luciernaga","pincel","coronaFloral","libroMagico","llaveDorada","estrellaDeseo","brujula","engraje","telescopio","cascoObra","banderin","cristalRosa","nubeSuave","escudo","rayo","estrellaHeroe","estrellaPlat","estrellaFugaz","capa","medalla","moneda","bloque","planeta","cohete","luna","satelite","huevoDino","huella","hojaDino","dinoBebe","varita","alaHada","pocion","semilla","gemaMagica","farolChino","abanico","zapatoCristal","alfombra","arco","nenufar","telarana","martillo","bateria","auto","trenJuguete","submarino","camion","pergamino","huevoMagico","gemaAmbar"]);
export const hasWorldObjectArt=(kind:string)=>RENDERED_WORLD_OBJECT_KEYS.has(kind)||hasMotif(kind as WorldObjectKind);
