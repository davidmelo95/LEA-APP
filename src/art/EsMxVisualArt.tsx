import React from 'react';
import type { IllustrationCatalogEntry } from './illustrationCatalog';

/**
 * Fase 6 (F6.4/F6.6): Catálogo de las 10 ilustraciones nuevas creadas para
 * PENDING_ES_MX_REPLACEMENTS (`kind: 'new_art_fase6'`).
 * Cumplimiento §40: registradas para validación SVG (`data-art-valid="true"`),
 * pero excluidas de los bancos jugables activos vía PENDING_ES_MX_NEW_ART_KEYS
 * hasta que Fase 8 integre sus MP3 oficiales de Muse.
 */
export const ES_MX_NEW_ART_CATALOG: Record<string, IllustrationCatalogEntry> = {
  ruleta: {
    id: 'ruleta',
    word: 'ruleta',
    meaning: 'Ruleta infantil giratoria de colores pastel con flecha indicadora y base estable',
    category: 'objeto',
    available: true,
  },
  ocho_vocab: {
    id: 'ocho_vocab',
    word: 'ocho',
    meaning: 'Número 8 grande redondeado en estilo pastel con ocho puntitos suaves contables',
    category: 'objeto',
    available: true,
  },
  pavo: {
    id: 'pavo',
    word: 'pavo',
    meaning: 'Pavo (guajolote) amigable de plumaje café y abanico pastel con moco rojo suave',
    category: 'animal',
    available: true,
  },
  guerrero: {
    id: 'guerrero',
    word: 'guerrero',
    meaning: 'Guerrero infantil de cuento con casco redondeado y escudo de estrella, sin violencia',
    category: 'persona',
    available: true,
  },
  menique: {
    id: 'menique',
    word: 'meñique',
    meaning: 'Mano infantil abierta con el dedo meñique destacado suavemente con flecha o brillo pastel',
    category: 'persona',
    available: true,
  },
  lechuga: {
    id: 'lechuga',
    word: 'lechuga',
    meaning: 'Lechuga fresca verde claro con hojas rizadas redondeadas en capas',
    category: 'comida',
    available: true,
  },
  ninera: {
    id: 'ninera',
    word: 'niñera',
    meaning: 'Persona joven sonriente cuidando y leyendo un cuento a una niña o bebé',
    category: 'persona',
    available: true,
  },
  noche: {
    id: 'noche',
    word: 'noche',
    meaning: 'Escena suave de cielo nocturno azul índigo pastel con luna creciente, nubes y estrellitas',
    category: 'naturaleza',
    available: true,
  },
  bicho: {
    id: 'bicho',
    word: 'bicho',
    meaning: 'Insecto pequeño simpático tipo catarina o escarabajo pastel con antenitas sobre una hoja',
    category: 'animal',
    available: true,
  },
  feliz: {
    id: 'feliz',
    word: 'feliz',
    meaning: 'Carita infantil sonriente con mejillas rosadas y ojitos alegres en estilo pastel',
    category: 'persona',
    available: true,
  },
};

/**
 * 34 claves renderizadas por EsMxVisualArt en estilo pastel orgánico (viewBox 0 0 64 64):
 * - 10 nuevas de PENDING_ES_MX_REPLACEMENTS (en cuarentena §40 hasta Fase 8)
 * - 4 correcciones semánticas obligatorias (cometa, copa, lima, limon)
 * - 3 refinamientos planificados (pote→frasco, polo→playera, quema→fogata)
 * - 17 mejoras semánticas/visuales activas detectadas en hojas vocabulario-01..08
 */
export const ES_MX_VISUAL_ART_KEYS: ReadonlySet<string> = new Set([
  // 10 nuevas (new_art_fase6)
  'ruleta',
  'ocho_vocab',
  'pavo',
  'guerrero',
  'menique',
  'lechuga',
  'ninera',
  'noche',
  'bicho',
  'feliz',
  // 4 correcciones semánticas obligatorias (LEXICAL_CORRECTION_NOTES)
  'cometa',
  'copa',
  'lima',
  'limon',
  // 3 refinamientos planificados (refineInFase6)
  'pote',
  'polo',
  'quema',
  // 17 mejoras visuales activas
  'brazo',
  'brocha',
  'codo',
  'dulce',
  'elfo',
  'ninita_vocab',
  'mesita',
  'nudo',
  'puno_vocab',
  'pipa',
  'sueter',
  'tela',
  'traje',
  'trapo',
  'zapato',
  'bano_vocab',
  'miel',
]);

/**
 * Ilustraciones infantiles pastel orgánicas creadas/rediseñadas en Fase 6
 * siguiendo la paleta y trazos suaves de OrganicCardArt.tsx.
 */
export const EsMxVisualArt: React.FC<{ artKey: string }> = ({ artKey }) => {
  const ink = '#796877';
  const cream = '#f9efe1';
  const skin = '#eec4a5';
  const skinLine = '#c2977e';
  const green = '#a3c69d';
  const greenDark = '#769a74';
  const pink = '#dfa8b8';
  const pinkDark = '#b67d90';
  const blue = '#a3c3d8';
  const blueDark = '#769ab2';
  const lav = '#c4b1d9';
  const lavDark = '#947eb0';
  const brown = '#be9e82';
  const brownDark = '#96765c';
  const gold = '#edd089';
  const goldDark = '#c2a05b';
  const peach = '#f0bf9c';
  const coral = '#e29d93';

  const shadow = <ellipse cx="32" cy="57" rx="21" ry="3.4" fill="#e4d8cc" opacity=".55" />;
  const eye = (x: number, y: number, r = 1.65) => <ellipse cx={x} cy={y} rx={r} ry={r * 1.2} fill="#5e5263" />;
  const smile = (d: string) => <path d={d} fill="none" stroke={ink} strokeWidth="1.4" strokeLinecap="round" />;
  const glint = (d: string) => <path d={d} fill="none" stroke="#fff9f0" strokeWidth="2.4" strokeLinecap="round" opacity=".72" />;

  switch (artKey) {
    // ── 10 NUEVAS (PENDING_ES_MX_REPLACEMENTS) ──────────────────────────────────
    case 'ruleta':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          <path d="M24 55L28 45H36L40 55Z" fill={brown} stroke={brownDark} strokeWidth="1.3" />
          <path d="M18 55Q32 52 46 55Q46 58 32 58Q18 58 18 55Z" fill="#d3b497" stroke={brownDark} strokeWidth="1.3" />
          <circle cx="32" cy="29" r="20" fill={cream} stroke={ink} strokeWidth="1.5" />
          <path d="M32 29L32 11A18 18 0 0 1 47.6 20Z" fill={pink} stroke="#fff9f0" strokeWidth="1.1" />
          <path d="M32 29L47.6 20A18 18 0 0 1 47.6 38Z" fill={gold} stroke="#fff9f0" strokeWidth="1.1" />
          <path d="M32 29L47.6 38A18 18 0 0 1 32 47Z" fill={green} stroke="#fff9f0" strokeWidth="1.1" />
          <path d="M32 29L32 47A18 18 0 0 1 16.4 38Z" fill={blue} stroke="#fff9f0" strokeWidth="1.1" />
          <path d="M32 29L16.4 38A18 18 0 0 1 16.4 20Z" fill={lav} stroke="#fff9f0" strokeWidth="1.1" />
          <path d="M32 29L16.4 20A18 18 0 0 1 32 11Z" fill={peach} stroke="#fff9f0" strokeWidth="1.1" />
          <circle cx="32" cy="29" r="18" fill="none" stroke={ink} strokeWidth="1.3" />
          <circle cx="32" cy="29" r="4.5" fill={cream} stroke={ink} strokeWidth="1.4" />
          <circle cx="32" cy="29" r="1.8" fill={coral} />
          <path d="M32 14L27.5 6Q32 4 36.5 6Z" fill={coral} stroke="#b66f66" strokeWidth="1.3" />
          {glint('M21 19Q25 14 31 13')}
        </g>
      );

    case 'ocho_vocab':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          <rect x="10" y="7" width="44" height="49" rx="14" fill="#fff6ea" stroke="#d9c6d2" strokeWidth="1.4" />
          <path
            d="M32 30C23 30 18 25.5 18 20C18 13.5 24 9.5 32 9.5C40 9.5 46 13.5 46 20C46 25.5 41 30 32 30ZM32 51.5C21.5 51.5 16 46.5 16 39.5C16 32.5 22 28.5 32 28.5C42 28.5 48 32.5 48 39.5C48 46.5 42.5 51.5 32 51.5Z"
            fill={lav}
            stroke={lavDark}
            strokeWidth="1.6"
          />
          <ellipse cx="32" cy="19.5" rx="6.2" ry="4.5" fill="#fff6ea" stroke={lavDark} strokeWidth="1.2" />
          <ellipse cx="32" cy="39.5" rx="7.6" ry="5.8" fill="#fff6ea" stroke={lavDark} strokeWidth="1.2" />
          {glint('M23 17Q26 13 31 13M22 37Q24 33 29 33')}
          {[
            [14, 15, pink],
            [50, 15, blue],
            [13, 27, gold],
            [51, 27, green],
            [13, 39, peach],
            [51, 39, pink],
            [14, 50, green],
            [50, 50, blue],
          ].map(([cx, cy, fill], i) => (
            <circle key={i} cx={cx as number} cy={cy as number} r="2.4" fill={fill as string} stroke={ink} strokeWidth="0.9" />
          ))}
        </g>
      );

    case 'pavo':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {[
            ['M32 35Q11 26 9 16Q15 10 25 22Z', '#d6a29a'],
            ['M32 34Q14 14 21 7Q28 6 31 21Z', '#e4c28b'],
            ['M32 34Q32 4 40 7Q45 14 34 24Z', '#9ebfa0'],
            ['M32 34Q48 11 54 18Q54 27 38 30Z', '#a1b9cf'],
            ['M32 36Q54 24 56 35Q53 43 38 39Z', '#c3abd1'],
            ['M32 36Q10 29 8 39Q12 45 26 40Z', '#d6b493'],
          ].map(([d, fill], i) => (
            <path key={i} d={d} fill={fill} stroke={brownDark} strokeWidth="1.2" />
          ))}
          <path d="M27 49L25 56M22 56H28M37 49L39 56M36 56H42" stroke="#c8916d" strokeWidth="2.4" fill="none" />
          <ellipse cx="32" cy="40" rx="12" ry="11" fill={brown} stroke={brownDark} strokeWidth="1.4" />
          <path d="M22 39Q26 32 31 41Q27 47 21 43Z" fill="#a8886e" stroke={brownDark} strokeWidth="1.1" />
          <path d="M42 39Q38 32 33 41Q37 47 43 43Z" fill="#a8886e" stroke={brownDark} strokeWidth="1.1" />
          <path d="M28 31Q26 21 32 19Q38 21 36 31Z" fill={brown} stroke={brownDark} strokeWidth="1.3" />
          <circle cx="32" cy="21" r="6.8" fill={brown} stroke={brownDark} strokeWidth="1.3" />
          <path d="M31 25Q28 31 32 32Q35 31 33 25Z" fill={coral} stroke="#b66f66" strokeWidth="1" />
          <path d="M29 23L32 27L35 23Z" fill={gold} stroke={goldDark} strokeWidth="1" />
          {eye(29.5, 19.8, 1.3)}
          {eye(34.5, 19.8, 1.3)}
          {glint('M29 17Q32 15 35 17')}
        </g>
      );

    case 'guerrero':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          <path d="M21 35Q14 40 12 52L20 55L24 41Z" fill={coral} stroke="#b66f66" strokeWidth="1.2" />
          <path d="M22 36Q32 32 42 36L44 55H20Z" fill={blue} stroke={blueDark} strokeWidth="1.4" />
          <path d="M25 55V48H39V55" fill="#90aec3" opacity=".5" />
          <path d="M26 39L32 43L38 39" fill="none" stroke={cream} strokeWidth="2.2" />
          <path d="M40 38L52 44" stroke={skin} strokeWidth="4.2" fill="none" />
          <path d="M18 39L14 46" stroke={skin} strokeWidth="4.2" fill="none" />
          <circle cx="32" cy="23" r="11" fill={skin} stroke={skinLine} strokeWidth="1.3" />
          <path d="M20 23Q19 9 32 8Q45 9 44 23Q38 16 32 18Q26 16 20 23Z" fill="#b7c6d4" stroke="#7d90a3" strokeWidth="1.4" />
          <path d="M32 9Q36 2 41 6Q37 11 33 11Z" fill={coral} stroke="#b66f66" strokeWidth="1.2" />
          <path d="M29 10H35V17H29Z" fill="#cfdbe5" stroke="#7d90a3" strokeWidth="1" />
          {eye(28, 24.5, 1.4)}
          {eye(36, 24.5, 1.4)}
          {smile('M29 29Q32 31.5 35 29')}
          <ellipse cx="24.5" cy="27.5" rx="2.3" ry="1.4" fill={pink} />
          <ellipse cx="39.5" cy="27.5" rx="2.3" ry="1.4" fill={pink} />
          <path d="M41 33L52 36L51 47Q49 54 41 57Q33 54 31 47L30 36Z" fill={gold} stroke={goldDark} strokeWidth="1.4" />
          <path d="M41 37L42.8 42.2L48 42.5L43.8 45.6L45.2 50.8L41 47.6L36.8 50.8L38.2 45.6L34 42.5L39.2 42.2Z" fill="#fff6de" stroke={goldDark} strokeWidth="0.9" />
          {glint('M25 13Q28 10 31 11')}
        </g>
      );

    case 'menique':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          <circle cx="49" cy="22" r="9.5" fill="#fdecc7" opacity=".85" />
          <path
            d="M21 53Q14 45 8 36Q6 31 10 29Q14 27 19 36L19 16Q19 10 23.5 10Q28 10 28 16V26V10Q28 5 32.5 5Q37 5 37 10V26V13Q37 8 41.5 8Q46 8 46 13V29V21Q46 17 50 17Q54 17 54 22V39Q52 51 41 56H27Z"
            fill={skin}
            stroke={skinLine}
            strokeWidth="1.4"
          />
          <path d="M46 21Q46 17 50 17Q54 17 54 22V32Q50 34 46 31Z" fill={pink} stroke={pinkDark} strokeWidth="1.5" />
          <path d="M23 41Q34 36 44 43" fill="none" stroke="#d3a38a" strokeWidth="1.4" />
          <path d="M56 8L51.5 14M51.5 10V14.5H56" fill="none" stroke={lavDark} strokeWidth="2.1" />
          <path d="M57 25H60M55 15L58 13" stroke={goldDark} strokeWidth="1.6" />
          {glint('M22 16V22M49.5 21V26')}
        </g>
      );

    case 'lechuga':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          <path
            d="M14 39Q5 32 10 23Q11 13 21 15Q28 5 38 11Q49 9 52 19Q61 25 54 35Q56 46 44 49Q36 56 26 51Q13 50 14 39Z"
            fill="#88b87d"
            stroke={greenDark}
            strokeWidth="1.5"
          />
          <path
            d="M19 41Q12 33 17 25Q20 15 29 18Q36 12 43 20Q51 24 47 34Q50 44 40 48Q31 53 23 47Z"
            fill="#a9d495"
            stroke="#7ca673"
            strokeWidth="1.3"
          />
          <path
            d="M23 41Q20 31 27 25Q34 20 40 27Q44 34 39 42Q32 49 23 41Z"
            fill="#cde6b7"
            stroke="#8cb57f"
            strokeWidth="1.2"
          />
          <path d="M32 51V31M32 43Q26 39 22 33M32 40Q38 36 42 29" fill="none" stroke="#e8f3d8" strokeWidth="2.1" />
          <path d="M27 52Q32 56 37 52L35 46H29Z" fill="#e6f0ce" stroke="#8cb57f" strokeWidth="1.1" />
          {glint('M23 23Q27 19 32 20')}
        </g>
      );

    case 'ninera':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Niñera */}
          <path d="M12 31Q9 12 24 10Q38 10 35 32L32 40H14Z" fill="#9c7966" stroke="#7d5e50" strokeWidth="1.2" />
          <path d="M8 56Q10 38 24 38Q37 38 39 56Z" fill={lav} stroke={lavDark} strokeWidth="1.4" />
          <ellipse cx="24" cy="24" rx="10" ry="11" fill={skin} stroke={skinLine} strokeWidth="1.3" />
          <path d="M14 23Q15 11 25 12Q34 12 34 23Q27 18 21 15Q18 20 14 23Z" fill="#9c7966" />
          {eye(20.5, 24.5, 1.3)}
          {eye(27.5, 24.5, 1.3)}
          {smile('M21.5 29.5Q24 32 26.5 29.5')}
          <ellipse cx="17.5" cy="27.5" rx="2.1" ry="1.3" fill={pink} />
          <ellipse cx="30.5" cy="27.5" rx="2.1" ry="1.3" fill={pink} />
          {/* Niña/bebé */}
          <path d="M36 56Q37 44 47 44Q57 44 58 56Z" fill={pink} stroke={pinkDark} strokeWidth="1.3" />
          <circle cx="47" cy="36" r="8.2" fill={skin} stroke={skinLine} strokeWidth="1.3" />
          <path d="M39 34Q41 26 48 27Q54 27 55 34Q49 30 43 32Z" fill="#b48a70" />
          <circle cx="53.5" cy="29.5" r="3" fill={gold} stroke={goldDark} strokeWidth="0.9" />
          {eye(44.5, 36.2, 1.2)}
          {eye(49.5, 36.2, 1.2)}
          {smile('M45 40Q47 41.8 49 40')}
          {/* Libro de cuento abierto entre ambas */}
          <path d="M23 43Q30 40 35 44Q40 40 47 43V53Q40 50 35 54Q30 50 23 53Z" fill="#fff6e6" stroke={blueDark} strokeWidth="1.3" />
          <path d="M35 44V54" stroke={blueDark} strokeWidth="1.2" />
          <path d="M26 46L32 46M38 46L44 46" stroke={blue} strokeWidth="1.3" />
        </g>
      );

    case 'noche':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          <circle cx="32" cy="31" r="24" fill="#6d7aa8" stroke="#535d85" strokeWidth="1.6" />
          <path d="M12 31A20 20 0 0 1 48 19Q34 26 12 31Z" fill="#828fbd" opacity=".45" />
          <path
            d="M36 14A13 13 0 1 0 47 33A10.2 10.2 0 1 1 36 14Z"
            fill="#f7e3a6"
            stroke="#c9ad6a"
            strokeWidth="1.3"
          />
          <path d="M18 19L19 22L22 23L19 24L18 27L17 24L14 23L17 22Z" fill="#fff5cc" />
          <path d="M46 16L46.8 18.2L49 19L46.8 19.8L46 22L45.2 19.8L43 19L45.2 18.2Z" fill="#fff5cc" />
          <circle cx="24" cy="31" r="1.4" fill="#fff5cc" />
          <circle cx="48" cy="27" r="1.2" fill="#fff5cc" />
          <path
            d="M14 44Q14 38 20 38Q22 33 28 34Q34 32 38 37Q44 37 45 43Q48 45 44 48H17Q12 48 14 44Z"
            fill="#d9e2f0"
            stroke="#98a7c2"
            strokeWidth="1.2"
          />
          <path
            d="M34 48Q34 43 39 43Q41 39 46 40Q51 40 52 45Q55 47 52 50H36Q33 50 34 48Z"
            fill="#edf2fa"
            stroke="#98a7c2"
            strokeWidth="1.1"
          />
        </g>
      );

    case 'bicho':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Hoja verde suave */}
          <path d="M7 44Q17 27 40 31Q56 34 59 44Q46 56 24 54Q10 53 7 44Z" fill={green} stroke={greenDark} strokeWidth="1.4" />
          <path d="M9 44Q32 41 56 44M22 43L18 37M35 42L31 35M36 44L33 50" fill="none" stroke="#dbecc9" strokeWidth="1.6" />
          {/* Patitas */}
          <path d="M23 36L17 39M25 41L19 46M39 36L46 39M38 41L45 46" stroke={ink} strokeWidth="2.1" fill="none" />
          {/* Antenitas */}
          <path d="M28 19Q23 11 19 13M36 19Q41 11 45 13" stroke={ink} strokeWidth="1.8" fill="none" />
          <circle cx="19" cy="13" r="1.9" fill={coral} />
          <circle cx="45" cy="13" r="1.9" fill={coral} />
          {/* Cabecita */}
          <ellipse cx="32" cy="21" rx="7.5" ry="6" fill="#6b5d6c" stroke="#514552" strokeWidth="1.2" />
          <circle cx="29.3" cy="20.5" r="1.4" fill="#fff9f0" />
          <circle cx="34.7" cy="20.5" r="1.4" fill="#fff9f0" />
          {/* Caparazón de catarina pastel */}
          <ellipse cx="32" cy="34" rx="12.5" ry="13.5" fill={coral} stroke="#b66f66" strokeWidth="1.5" />
          <path d="M32 21V47" stroke="#5e5263" strokeWidth="1.7" />
          <circle cx="26" cy="29" r="2.6" fill="#5e5263" />
          <circle cx="38" cy="29" r="2.6" fill="#5e5263" />
          <circle cx="25.5" cy="38" r="2.3" fill="#5e5263" />
          <circle cx="38.5" cy="38" r="2.3" fill="#5e5263" />
          {glint('M25 25Q23 30 24 35')}
        </g>
      );

    case 'feliz':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          <circle cx="32" cy="31" r="22" fill={gold} stroke={goldDark} strokeWidth="1.6" />
          <circle cx="32" cy="31" r="19" fill="#f7dfa0" opacity=".45" />
          <path d="M20 26Q24 20 28 26" fill="none" stroke={ink} strokeWidth="2.4" />
          <path d="M36 26Q40 20 44 26" fill="none" stroke={ink} strokeWidth="2.4" />
          <ellipse cx="18" cy="33" rx="4.2" ry="2.6" fill={pink} opacity=".9" />
          <ellipse cx="46" cy="33" rx="4.2" ry="2.6" fill={pink} opacity=".9" />
          <path d="M20 35Q32 48 44 35Z" fill={coral} stroke="#a6625a" strokeWidth="1.4" />
          <path d="M25 40Q32 36 39 40Q32 44.5 25 40Z" fill="#efb2b5" />
          {glint('M18 19Q24 13 33 13')}
        </g>
      );

    // ── 4 CORRECCIONES SEMÁNTICAS OBLIGATORIAS ───────────────────────────────────
    case 'cometa':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Estela luminosa de cometa celeste (NO papalote) */}
          <path d="M22 39Q35 28 57 12Q49 28 31 44Z" fill="#c7e0f2" opacity=".88" />
          <path d="M21 37Q36 25 53 10Q41 25 27 40Z" fill="#dac7eb" opacity=".82" />
          <path d="M20 36Q33 24 46 15Q36 28 25 40Z" fill="#f8d8b0" opacity=".92" />
          {/* Lazo suave de polvo estelar */}
          <path d="M35 21L48 11M40 29L54 19M31 41L46 31" stroke="#fff8e8" strokeWidth="1.6" fill="none" opacity=".9" />
          {/* Estrellitas acompañantes */}
          <path d="M46 10L47.2 13L50 14L47.2 15L46 18L44.8 15L42 14L44.8 13Z" fill={gold} stroke={goldDark} strokeWidth="0.9" />
          <path d="M55 24L55.8 26.2L58 27L55.8 27.8L55 30L54.2 27.8L52 27L54.2 26.2Z" fill="#fff3c4" stroke={goldDark} strokeWidth="0.8" />
          <circle cx="38" cy="12" r="1.8" fill={lav} />
          <circle cx="52" cy="36" r="1.6" fill={blue} />
          {/* Núcleo celeste brillante */}
          <circle cx="21" cy="40" r="12.5" fill="#f5e3a6" opacity=".45" />
          <circle cx="21" cy="40" r="9.5" fill={gold} stroke={goldDark} strokeWidth="1.5" />
          <circle cx="21" cy="40" r="6" fill="#fff6d4" />
          <circle cx="17.5" cy="37" r="1.5" fill="#d9c080" opacity=".6" />
          <circle cx="24" cy="42.5" r="1.2" fill="#d9c080" opacity=".55" />
          {glint('M15 36Q17 33 21 33')}
        </g>
      );

    case 'copa':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Copa de cristal con pie (NO trofeo) */}
          <ellipse cx="32" cy="54" rx="13" ry="3.8" fill="#cde4f0" stroke={blueDark} strokeWidth="1.4" />
          <path d="M29.5 37H34.5V52Q32 54 29.5 52Z" fill="#d9ecf5" stroke={blueDark} strokeWidth="1.3" />
          <path
            d="M17 11H47L45.5 23Q44.5 37 32 37Q19.5 37 18.5 23Z"
            fill="#e6f4fa"
            stroke={blueDark}
            strokeWidth="1.5"
          />
          <path d="M19.5 22Q32 25 44.5 22L44 26Q42 34.5 32 34.5Q22 34.5 20 26Z" fill="#b7dced" opacity=".7" />
          <ellipse cx="32" cy="11" rx="15" ry="3.4" fill="#f7fcff" stroke={blueDark} strokeWidth="1.3" />
          <ellipse cx="32" cy="22" rx="12.5" ry="2.3" fill="#d2edf7" opacity=".75" />
          {glint('M22 16Q21 25 25 31M32 40V49')}
          <path d="M47 16L48 18.2L50.2 19L48 19.8L47 22L46 19.8L43.8 19L46 18.2Z" fill="#fff6d4" stroke={goldDark} strokeWidth="0.8" />
        </g>
      );

    case 'lima':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Hojita */}
          <path d="M31 12Q38 4 46 8Q41 16 31 14Z" fill={green} stroke={greenDark} strokeWidth="1.3" />
          <path d="M27 12Q25 8 28 7" fill="none" stroke={brownDark} strokeWidth="2.2" />
          {/* Lima dulce mexicana amarillo-verdosa con ápice (umbón) */}
          <path
            d="M27 12C22 11 20 15 17 18C9 24 8 38 15 46C22 54 36 55 43 46C49 38 48 24 40 18C37 15 33 11 27 12Z"
            fill="#dde094"
            stroke="#a2aa5c"
            strokeWidth="1.5"
          />
          <path d="M22 13Q27 8 32 13" fill="#e6e7a3" stroke="#a2aa5c" strokeWidth="1.2" />
          {/* Rodaja amarillo pálido */}
          <circle cx="44" cy="42" r="12" fill="#d7dc89" stroke="#9ea656" strokeWidth="1.4" />
          <circle cx="44" cy="42" r="9.4" fill="#f7f0be" />
          {[0, 60, 120, 180, 240, 300].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <line
                key={i}
                x1="44"
                y1="42"
                x2={44 + Math.cos(rad) * 8.4}
                y2={42 + Math.sin(rad) * 8.4}
                stroke="#f5f7da"
                strokeWidth="1.5"
              />
            );
          })}
          <circle cx="44" cy="42" r="1.8" fill="#fff9e3" />
          {glint('M16 26Q18 20 24 19')}
          <circle cx="24" cy="36" r="1" fill="#b4ba6b" />
          <circle cx="19" cy="42" r="1" fill="#b4ba6b" />
          <circle cx="29" cy="44" r="1" fill="#b4ba6b" />
        </g>
      );

    case 'limon':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Hojita */}
          <path d="M28 14Q35 6 44 9Q39 18 29 16Z" fill="#77ad6f" stroke="#53824d" strokeWidth="1.3" />
          <path d="M27 16V10" fill="none" stroke={brownDark} strokeWidth="2.2" />
          {/* Limón verde mexicano redondo */}
          <circle cx="26" cy="34" r="18" fill="#7fb674" stroke="#55874c" strokeWidth="1.5" />
          <path d="M12 31A16 16 0 0 1 39 22" fill="none" stroke="#99ca8c" strokeWidth="3.5" opacity=".6" />
          {/* Mitad partida mostrando gajos verde menta jugosos */}
          <circle cx="43" cy="41" r="13" fill="#639b59" stroke="#477540" strokeWidth="1.4" />
          <circle cx="43" cy="41" r="10.2" fill="#e5f2d6" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <line
                key={i}
                x1="43"
                y1="41"
                x2={43 + Math.cos(rad) * 9.3}
                y2={41 + Math.sin(rad) * 9.3}
                stroke="#f5fbec"
                strokeWidth="1.4"
              />
            );
          })}
          <circle cx="43" cy="41" r="8.2" fill="#a8d68d" opacity=".45" />
          <circle cx="43" cy="41" r="1.9" fill="#f7fced" />
          {glint('M15 27Q18 21 25 20')}
          <circle cx="19" cy="38" r="1" fill="#598c50" />
          <circle cx="25" cy="43" r="1" fill="#598c50" />
        </g>
      );

    // ── 3 REFINAMIENTOS PLANIFICADOS (refineInFase6) ────────────────────────────
    case 'pote':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Frasco de vidrio transparente con tapa metálica dorada (para frasco) */}
          <path
            d="M19 19H45Q50 23 50 31V47Q50 56 41 56H23Q14 56 14 47V31Q14 23 19 19Z"
            fill="#dff0f7"
            stroke={blueDark}
            strokeWidth="1.5"
          />
          <path d="M16 32H48V47Q48 53 41 53H23Q16 53 16 47Z" fill="#cde6f0" opacity=".75" />
          <rect x="20" y="33" width="24" height="14" rx="4" fill="#fff6e6" stroke="#d4b995" strokeWidth="1.2" />
          <path d="M24 38H40M26 42H38" stroke="#c8a98a" strokeWidth="1.6" />
          <rect x="18" y="13" width="28" height="7" rx="3" fill={gold} stroke={goldDark} strokeWidth="1.4" />
          <path d="M21 15H43M21 18H43" stroke="#fff3c9" strokeWidth="1.2" />
          <rect x="16" y="9" width="32" height="5" rx="2.5" fill="#e0ba72" stroke={goldDark} strokeWidth="1.3" />
          {glint('M19 25V47M23 23Q28 21 34 21')}
        </g>
      );

    case 'polo':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Playera infantil cuello redondo sin cuello camisero ni botones */}
          <path
            d="M21 11Q32 21 43 11L51 15L60 28L49 34L44 26V54Q32 56 20 54V26L15 34L4 28L13 15Z"
            fill="#9fd1c2"
            stroke="#6d9e90"
            strokeWidth="1.5"
          />
          <path d="M21 11Q32 21 43 11Q39 17 32 17Q25 17 21 11Z" fill="#e4f2ed" stroke="#6d9e90" strokeWidth="1.3" />
          <path d="M20 38H44V44H20Z" fill="#eef6f3" opacity=".82" />
          <path d="M32 24L33.5 28L37.8 28.3L34.5 31L35.5 35L32 32.6L28.5 35L29.5 31L26.2 28.3L30.5 28Z" fill={gold} stroke={goldDark} strokeWidth="0.9" />
          {glint('M15 19L10 26M23 20V31')}
        </g>
      );

    case 'quema':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Fogata cálida con troncos cruzados, piedras y llamas suaves */}
          <path d="M12 50L50 41M14 41L52 50" stroke="#9e7657" strokeWidth="7" />
          <path d="M12 50L50 41M14 41L52 50" stroke="#c7a07e" strokeWidth="3.2" />
          <ellipse cx="18" cy="53" rx="6" ry="3.8" fill="#c0b7c2" stroke={ink} strokeWidth="1.1" />
          <ellipse cx="32" cy="54.5" rx="6.5" ry="3.8" fill="#a9a2b0" stroke={ink} strokeWidth="1.1" />
          <ellipse cx="46" cy="53" rx="6" ry="3.8" fill="#c0b7c2" stroke={ink} strokeWidth="1.1" />
          <path
            d="M32 7Q42 18 39 27Q47 22 46 33Q45 45 32 45Q19 45 18 33Q17 23 24 27Q21 16 32 7Z"
            fill="#e98e75"
            stroke="#c16854"
            strokeWidth="1.3"
          />
          <path
            d="M32 16Q38 25 36 32Q41 30 40 37Q38 43 32 43Q26 43 24 37Q23 30 27 32Q26 24 32 16Z"
            fill="#f5bc7e"
          />
          <path d="M32 27Q36 32 35 38Q32 42 29 38Q28 32 32 27Z" fill="#fce8a9" />
          <circle cx="21" cy="15" r="1.7" fill={gold} />
          <circle cx="44" cy="14" r="1.5" fill={coral} />
          <circle cx="38" cy="8" r="1.3" fill={gold} />
        </g>
      );

    // ── 17 MEJORAS VISUALES ACTIVAS (hojas vocabulario-01..08) ──────────────────
    case 'brazo':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Brazo infantil flexionado amigable con manga */}
          <path d="M10 30H24V49H10Q6 44 6 39Q6 34 10 30Z" fill={blue} stroke={blueDark} strokeWidth="1.5" />
          <path
            d="M23 34Q34 29 44 33Q47 24 44 17Q43 11 49 11Q55 11 56 17Q57 25 54 37Q52 48 40 49H23Z"
            fill={skin}
            stroke={skinLine}
            strokeWidth="1.5"
          />
          {/* Hombro / bíceps suave */}
          <path d="M27 36Q34 26 42 32" fill="none" stroke="#d5a387" strokeWidth="1.5" />
          {/* Manita cerrada al extremo del antebrazo */}
          <circle cx="49.5" cy="14" r="6.2" fill={skin} stroke={skinLine} strokeWidth="1.4" />
          <path d="M46 14H53M46 17Q49.5 18 53 16.5" fill="none" stroke={skinLine} strokeWidth="1.3" />
          <path d="M13 33V46" stroke="#dbeaf2" strokeWidth="2.2" />
          {glint('M29 33Q34 30 39 32')}
        </g>
      );

    case 'brocha':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          <g transform="rotate(-22 32 32)">
            {/* Mango de madera */}
            <path d="M27 7Q32 4 37 7L36 27H28Z" fill={brown} stroke={brownDark} strokeWidth="1.4" />
            <circle cx="32" cy="11" r="2.2" fill="#fff6ea" stroke={brownDark} strokeWidth="1" />
            {/* Casquillo metálico plateado */}
            <rect x="24" y="27" width="16" height="8" rx="2" fill="#c7d1dc" stroke="#7d8a99" strokeWidth="1.4" />
            <path d="M25 31H39" stroke="#eef3f7" strokeWidth="1.3" />
            {/* Cerdas anchas con pintura azul cielo */}
            <path d="M22 35H42L45 53Q32 57 19 53Z" fill="#e9d2ad" stroke={brownDark} strokeWidth="1.4" />
            <path d="M20.5 44Q27 48 32 44Q37 48 43.5 44L45 53Q32 57 19 53Z" fill={blue} stroke={blueDark} strokeWidth="1.3" />
            <path d="M26 36V44M32 36V43M38 36V44" stroke="#c7a980" strokeWidth="1.3" />
            <circle cx="29" cy="57" r="2.2" fill={blue} stroke={blueDark} strokeWidth="0.9" />
          </g>
        </g>
      );

    case 'codo':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Brazo doblado en L señalando el codo */}
          <path d="M12 12L26 33L49 23" fill="none" stroke={skinLine} strokeWidth="15" />
          <path d="M12 12L26 33L49 23" fill="none" stroke={skin} strokeWidth="12" />
          {/* Manga superior pastel */}
          <path d="M7 9L19 6L24 20L12 24Z" fill={blue} stroke={blueDark} strokeWidth="1.4" />
          {/* Manita */}
          <circle cx="51.5" cy="21" r="5.5" fill={skin} stroke={skinLine} strokeWidth="1.3" />
          {/* Halo y flecha señalando el codo */}
          <circle cx="25.5" cy="36.5" r="8.2" fill="#e4d8f2" opacity=".68" stroke={lavDark} strokeWidth="1.4" strokeDasharray="3 2.5" />
          <path d="M15 54L22.5 44M17 44.5L23 43.5L22.5 49.5" fill="none" stroke={lavDark} strokeWidth="2.4" />
        </g>
      );

    case 'dulce':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Paleta de caramelo en espiral (claramente distinta al caramelo envuelto) */}
          <rect x="29.5" y="36" width="5" height="20" rx="2.5" fill="#fff6ea" stroke="#cbb8a8" strokeWidth="1.3" />
          <circle cx="32" cy="24" r="16.5" fill={pink} stroke={pinkDark} strokeWidth="1.5" />
          <path
            d="M32 24C32 20 37 20 37 24C37 30 27 31 26 24C25 15 39 13 42 23C45 34 31 41 21 34"
            fill="none"
            stroke="#fff7f0"
            strokeWidth="3.5"
          />
          <path
            d="M32 24C32 21 35 21 35 24C35 28 29 29 28 24C27 17 37 15 40 23"
            fill="none"
            stroke="#a2d6c7"
            strokeWidth="1.8"
          />
          <path d="M26 39L32 42L38 39L35 45L32 42L29 45Z" fill={blue} stroke={blueDark} strokeWidth="1.1" />
          {glint('M20 17Q24 11 31 11')}
        </g>
      );

    case 'elfo':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Elfo de cuento con cabello claro, diadema de hojas y túnica lila (distinto al duende verde) */}
          <path d="M16 26Q4 20 6 26Q10 31 17 32M48 26Q60 20 58 26Q54 31 47 32" fill={skin} stroke={skinLine} strokeWidth="1.3" />
          <path d="M15 29Q12 10 32 9Q52 10 49 29L51 45H13Z" fill="#efd89a" stroke="#c3a765" strokeWidth="1.2" />
          <path d="M17 56Q19 41 32 41Q45 41 47 56Z" fill={lav} stroke={lavDark} strokeWidth="1.4" />
          <path d="M24 41L32 48L40 41" fill="none" stroke={cream} strokeWidth="2.2" />
          <ellipse cx="32" cy="28" rx="13" ry="13.5" fill={skin} stroke={skinLine} strokeWidth="1.3" />
          <path d="M19 25Q22 14 32 15Q42 14 45 25Q37 19 32 21Q27 19 19 25Z" fill="#efd89a" />
          {/* Diadema de hojitas con estrella */}
          <path d="M19 18Q25 14 32 15Q39 14 45 18" fill="none" stroke={greenDark} strokeWidth="1.8" />
          <path d="M24 15Q20 10 26 10Q28 12 24 15ZM40 15Q44 10 38 10Q36 12 40 15Z" fill={green} stroke={greenDark} strokeWidth="1" />
          <path d="M32 9L33.5 13L37.5 13.5L34.3 15.8L35.2 19.5L32 17.3L28.8 19.5L29.7 15.8L26.5 13.5L30.5 13Z" fill={gold} stroke={goldDark} strokeWidth="0.9" />
          {eye(27, 29, 1.5)}
          {eye(37, 29, 1.5)}
          {smile('M29 35Q32 37.5 35 35')}
          <ellipse cx="23.5" cy="32.5" rx="2.3" ry="1.4" fill={pink} />
          <ellipse cx="40.5" cy="32.5" rx="2.3" ry="1.4" fill={pink} />
        </g>
      );

    case 'ninita_vocab':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Niñita pequeña (toddler) con moñitos rosas y mameluco pastel (distinta a nina_vocab) */}
          <circle cx="19" cy="21" r="6" fill="#a87d63" stroke="#805e49" strokeWidth="1.2" />
          <circle cx="45" cy="21" r="6" fill="#a87d63" stroke="#805e49" strokeWidth="1.2" />
          <path d="M17 17L22 20L17 23ZM24 20L19 17L24 23Z" fill={pink} stroke={pinkDark} strokeWidth="1" />
          <path d="M40 17L45 20L40 23ZM47 20L42 17L47 23Z" fill={pink} stroke={pinkDark} strokeWidth="1" />
          <circle cx="32" cy="27" r="11.5" fill={skin} stroke={skinLine} strokeWidth="1.3" />
          <path d="M21 25Q23 15 32 16Q41 15 43 25Q37 20 32 22Q27 20 21 25Z" fill="#a87d63" />
          {eye(28, 28, 1.4)}
          {eye(36, 28, 1.4)}
          {smile('M29.5 33Q32 35.5 34.5 33')}
          <ellipse cx="24.5" cy="31.5" rx="2.4" ry="1.5" fill={pink} />
          <ellipse cx="39.5" cy="31.5" rx="2.4" ry="1.5" fill={pink} />
          {/* Vestidito/mameluco pequeño con estrella */}
          <path d="M25 38H39L44 51H20Z" fill="#f2cbd7" stroke={pinkDark} strokeWidth="1.3" />
          <path d="M27 51V55.5M37 51V55.5" stroke={skin} strokeWidth="4.2" />
          <path d="M32 42L33.2 44.8L36.2 45L33.9 46.8L34.7 49.6L32 48L29.3 49.6L30.1 46.8L27.8 45L30.8 44.8Z" fill={gold} />
          <circle cx="25" cy="40" r="2.2" fill={cream} />
          <circle cx="39" cy="40" r="2.2" fill={cream} />
        </g>
      );

    case 'mesita':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Mesita auxiliar con cajón y lamparita (distinta a mesa) */}
          <path d="M19 42L17 55M45 42L47 55" stroke={brownDark} strokeWidth="4.5" />
          <rect x="16" y="30" width="32" height="14" rx="4" fill="#dfbe9a" stroke={brownDark} strokeWidth="1.4" />
          <rect x="20" y="33.5" width="24" height="7" rx="2.5" fill="#f1d8ba" stroke={brownDark} strokeWidth="1.1" />
          <circle cx="32" cy="37" r="2" fill={gold} stroke={goldDark} strokeWidth="0.9" />
          <path d="M12 28H52Q53 31 50 32H14Q11 31 12 28Z" fill="#c9a37d" stroke={brownDark} strokeWidth="1.4" />
          {/* Lamparita pastel encima */}
          <rect x="27.5" y="25.5" width="9" height="2.6" rx="1.3" fill={brown} stroke={brownDark} strokeWidth="1" />
          <path d="M32 25.5V19" stroke={brownDark} strokeWidth="2.4" />
          <path d="M23 19L26 9H38L41 19Z" fill={lav} stroke={lavDark} strokeWidth="1.3" />
          <ellipse cx="32" cy="19" rx="9" ry="1.8" fill="#fff5d9" stroke={lavDark} strokeWidth="1" />
          {glint('M26 15L28 11')}
        </g>
      );

    case 'nudo':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Cuerda trenzada con nudo simple bien definido (cruces arriba/abajo claros) */}
          <path d="M5 38Q16 40 24 33" fill="none" stroke={brownDark} strokeWidth="9.5" />
          <path d="M5 38Q16 40 24 33" fill="none" stroke="#dcc099" strokeWidth="6.2" />
          <path d="M40 31Q48 39 59 37" fill="none" stroke={brownDark} strokeWidth="9.5" />
          <path d="M40 31Q48 39 59 37" fill="none" stroke="#dcc099" strokeWidth="6.2" />
          {/* Aro del nudo */}
          <path d="M22 36Q17 15 32 14Q46 15 41 34Q37 44 27 42" fill="none" stroke={brownDark} strokeWidth="9.5" />
          <path d="M22 36Q17 15 32 14Q46 15 41 34Q37 44 27 42" fill="none" stroke="#e9cfa8" strokeWidth="6.2" />
          {/* Banda frontal que cruza encima */}
          <path d="M19 37Q29 24 44 35" fill="none" stroke={brownDark} strokeWidth="9.8" />
          <path d="M19 37Q29 24 44 35" fill="none" stroke="#dfc197" strokeWidth="6.5" />
          {/* Veta de torsión */}
          <path d="M10 36L12 41M15 34L17 39M28 11L30 17M35 12L33 18M28 28L30 33M35 28L37 33M48 32L46 38M53 34L51 40" stroke="#9e7a58" strokeWidth="1.4" />
          {/* Puntas cortadas de la cuerda */}
          <ellipse cx="5.5" cy="38" rx="1.8" ry="3.2" fill="#c7a57c" stroke={brownDark} strokeWidth="1" />
          <ellipse cx="58.5" cy="37" rx="1.8" ry="3.2" fill="#c7a57c" stroke={brownDark} strokeWidth="1" />
        </g>
      );

    case 'puno_vocab':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Puño cerrado frontal con 4 dedos doblados y pulgar cruzado */}
          <path d="M23 44H42L41 55Q32 58 24 55Z" fill={skin} stroke={skinLine} strokeWidth="1.4" />
          <rect x="13" y="18" width="38" height="29" rx="11" fill={skin} stroke={skinLine} strokeWidth="1.5" />
          {/* 4 dedos doblados */}
          {[
            [15, 16, 9, 17],
            [24, 13, 9, 19],
            [33, 14, 9, 18],
            [42, 17, 9, 16],
          ].map(([x, y, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx="4.5" fill="#f3ccb0" stroke={skinLine} strokeWidth="1.4" />
          ))}
          {/* Pulgar doblado cruzando por delante */}
          <path
            d="M15 33Q13 27 21 27H37Q42 27 42 32Q42 37 35 37H22Q17 37 15 33Z"
            fill="#f5d2b8"
            stroke={skinLine}
            strokeWidth="1.5"
          />
          <path d="M21 31H24" stroke="#fff6ea" strokeWidth="1.8" />
          {glint('M19 19V22M28 16V19M37 17V20')}
        </g>
      );

    case 'pipa':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Pipa de juguete pastel para hacer burbujas (cero aspecto de pipa de fumar) */}
          <path d="M12 42Q27 43 34 38Q39 34 40 27H50Q50 38 40 44Q28 50 12 47Q8 45 12 42Z" fill={pink} stroke={pinkDark} strokeWidth="1.5" />
          <path d="M8 43Q8 39 14 40V49Q8 50 8 43Z" fill={gold} stroke={goldDark} strokeWidth="1.3" />
          <ellipse cx="45" cy="27" rx="7" ry="3.2" fill={blue} stroke={blueDark} strokeWidth="1.3" />
          <circle cx="45" cy="26.5" r="3" fill="#dff3fb" />
          {/* Burbujas iridiscentes flotando */}
          <circle cx="41" cy="14" r="6.5" fill="#e5f4fc" stroke="#8cb6cc" strokeWidth="1.2" opacity=".9" />
          <path d="M37.5 11.5Q39 9.5 41.5 10" stroke="#fff" strokeWidth="1.8" fill="none" />
          <circle cx="53" cy="16" r="4.5" fill="#f3e6f7" stroke="#b099c4" strokeWidth="1.1" opacity=".9" />
          <circle cx="51" cy="14" r="1.1" fill="#fff" />
          <circle cx="29" cy="17" r="4" fill="#e5f7ee" stroke="#8ebaa5" strokeWidth="1.1" opacity=".9" />
          <circle cx="49" cy="7" r="2.6" fill="#fff0e3" stroke="#d4aa90" strokeWidth="1" opacity=".9" />
        </g>
      );

    case 'sueter':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Suéter tejido azul cielo de MANGA LARGA con puños y pretina */}
          <path
            d="M21 10Q32 16 43 10L53 16L60 44L51 47L45 27V54H19V27L13 47L4 44L11 16Z"
            fill={blue}
            stroke={blueDark}
            strokeWidth="1.5"
          />
          <path d="M21 10Q32 17 43 10Q39 19 32 19Q25 19 21 10Z" fill="#dcebf3" stroke={blueDark} strokeWidth="1.3" />
          {/* Puños y pretina acanalados */}
          <path d="M4.5 41L13.5 43.5L13 47.5L4 44.5Z" fill="#89aec7" stroke={blueDark} strokeWidth="1.1" />
          <path d="M59.5 41L50.5 43.5L51 47.5L60 44.5Z" fill="#89aec7" stroke={blueDark} strokeWidth="1.1" />
          <rect x="19" y="49" width="26" height="5.5" rx="2" fill="#89aec7" stroke={blueDark} strokeWidth="1.2" />
          <path d="M23 49.5V54M27.5 49.5V54M32 49.5V54M36.5 49.5V54M41 49.5V54" stroke="#dcebf3" strokeWidth="1.1" />
          {/* Greca pastel tejida en el pecho */}
          <path d="M20 31L24 27L28 31L32 27L36 31L40 27L44 31" fill="none" stroke="#fff5e6" strokeWidth="2.4" />
          <path d="M20 37H44" fill="none" stroke={gold} strokeWidth="2.4" />
        </g>
      );

    case 'tela':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Rollo cilíndrico de tela estampada con extremo desplegado */}
          <path
            d="M15 24Q21 40 16 52Q28 57 42 54Q47 41 40 27Z"
            fill="#f2cad6"
            stroke={pinkDark}
            strokeWidth="1.4"
          />
          <circle cx="26" cy="40" r="2.2" fill="#fff6ea" />
          <circle cx="35" cy="46" r="2.2" fill={gold} />
          <circle cx="27" cy="49" r="1.9" fill={blue} />
          <circle cx="37" cy="36" r="1.8" fill="#fff6ea" />
          <path d="M13 13H50V29H13Z" fill={pink} stroke={pinkDark} strokeWidth="1.5" />
          <ellipse cx="13" cy="21" rx="5.5" ry="8" fill="#f7e4d4" stroke={pinkDark} strokeWidth="1.4" />
          <path d="M13 17Q10 21 13 25Q16 22 14 19" fill="none" stroke="#b67d90" strokeWidth="1.3" />
          <ellipse cx="50" cy="21" rx="5.2" ry="8" fill={pink} stroke={pinkDark} strokeWidth="1.4" />
          <circle cx="25" cy="19" r="2.2" fill="#fff6ea" />
          <circle cx="35" cy="23" r="2.2" fill={gold} />
          <circle cx="43" cy="18" r="2" fill={blue} />
          {glint('M19 16H45')}
        </g>
      );

    case 'traje':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Saco infantil elegante azul pastel con camisa crema y moño coral */}
          <path
            d="M21 10L11 16L6 40L14 42L18 27L16 54H48L46 27L50 42L58 40L53 16L43 10L32 28Z"
            fill="#8ca7c4"
            stroke="#617b96"
            strokeWidth="1.5"
          />
          {/* Camisa crema central */}
          <path d="M23 10H41L32 33Z" fill="#fff8ee" stroke="#c7bcb2" strokeWidth="1.1" />
          {/* Solapas */}
          <path d="M21 10L29 22L25 27L19 14ZM43 10L35 22L39 27L45 14Z" fill="#a7bfd8" stroke="#617b96" strokeWidth="1.2" />
          {/* Moño coral */}
          <path d="M25 14L32 17L25 20ZM39 14L32 17L39 20Z" fill={coral} stroke="#b66f66" strokeWidth="1.1" />
          <circle cx="32" cy="17" r="2.2" fill="#e9b2a8" stroke="#b66f66" strokeWidth="0.9" />
          {/* Botones y pañuelito */}
          <circle cx="32" cy="39" r="1.8" fill={gold} />
          <circle cx="32" cy="46" r="1.8" fill={gold} />
          <path d="M38 29H44L43 26L40 27Z" fill="#fff6ea" stroke="#b67d90" strokeWidth="0.9" />
        </g>
      );

    case 'trapo':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Trapo cuadrado de limpieza doblado en pliegue suave con cuadros pastel y dobladillo */}
          <path
            d="M12 20L46 15L55 44L20 51Z"
            fill="#8ec4b0"
            stroke="#5f9481"
            strokeWidth="1.5"
          />
          {/* Pliegue frontal desplegado */}
          <path
            d="M12 20L42 21Q46 31 49 48Q32 52 12 49Q9 36 12 20Z"
            fill="#bce4d4"
            stroke="#5f9481"
            strokeWidth="1.5"
          />
          {/* Cuadritos suaves tipo trapo de cocina */}
          <path d="M12 31Q29 33 45 31M12 40Q30 42 47 40" fill="none" stroke="#96ccb8" strokeWidth="4" opacity=".65" />
          <path d="M23 21Q23 35 23 49M35 21Q36 35 37 49" fill="none" stroke="#96ccb8" strokeWidth="4" opacity=".65" />
          {/* Dobladillo cosido */}
          <path d="M15 46Q30 48 45 45" fill="none" stroke="#fffaf0" strokeWidth="1.5" strokeDasharray="2.5 2.5" />
          <path d="M16 24L40 24.5" fill="none" stroke="#fffaf0" strokeWidth="1.4" strokeDasharray="2.5 2.5" />
          {/* Etiqueta/trabilla en la esquina */}
          <path d="M43 16Q48 10 50 15" fill="none" stroke="#5f9481" strokeWidth="2.1" />
          {/* Pequeñas gotitas/brillos de limpieza */}
          <path d="M51 24L52 26.2L54.2 27L52 27.8L51 30L50 27.8L47.8 27L50 26.2Z" fill="#fff2bf" stroke="#c2a05b" strokeWidth="0.8" />
        </g>
      );

    case 'zapato':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Zapato/tenis infantil orgánico azul con puntera crema y agujetas (ALPHABET Z) */}
          <path
            d="M9 44V26Q9 20 15 21Q20 26 27 25L33 17Q36 16 39 21L44 31Q56 32 58 41V46H9Z"
            fill={blue}
            stroke={blueDark}
            strokeWidth="1.5"
          />
          {/* Puntera crema */}
          <path d="M46 33Q55 34 57 42V45H44Q44 37 46 33Z" fill="#fff7ea" stroke={blueDark} strokeWidth="1.2" />
          {/* Suela suave */}
          <rect x="7" y="45" width="52" height="7.5" rx="3.8" fill="#f7efe3" stroke="#9d91a3" strokeWidth="1.4" />
          <path d="M11 49H55" stroke="#d9cfcc" strokeWidth="1.3" />
          {/* Agujetas */}
          <path d="M31 24L38 26M34 28L41 30M37 32L44 34" stroke="#fff9f0" strokeWidth="2.3" />
          <circle cx="17" cy="36" r="3" fill="#dcebf3" stroke={blueDark} strokeWidth="0.9" />
          {glint('M14 27Q15 35 19 40')}
        </g>
      );

    case 'bano_vocab':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Escena clara y contrastada de baño infantil */}
          <rect x="5" y="7" width="54" height="48" rx="9" fill="#e5f2f7" stroke={blueDark} strokeWidth="1.4" />
          <path d="M6 34H58M19 8V34M32 8V34M45 8V34" stroke="#c4dee8" strokeWidth="1.2" />
          {/* Espejo con brillo */}
          <rect x="10" y="11" width="17" height="16" rx="5" fill="#bfe2f0" stroke={blueDark} strokeWidth="1.4" />
          {glint('M14 15L19 13M14 20L21 15')}
          {/* Lavabo con llave */}
          <path d="M18.5 31V27Q18.5 24 22 25" fill="none" stroke="#7d8f9e" strokeWidth="2.4" />
          <path d="M8 31H29Q27 39 18.5 39Q10 39 8 31Z" fill="#fffaf2" stroke="#7b96a6" strokeWidth="1.4" />
          <path d="M14 39H23L24.5 54H12.5Z" fill="#fffaf2" stroke="#7b96a6" strokeWidth="1.4" />
          {/* Inodoro claro */}
          <rect x="44" y="21" width="11" height="16" rx="3" fill="#fffaf2" stroke="#7b96a6" strokeWidth="1.4" />
          <path d="M46 24H53" stroke={blueDark} strokeWidth="1.6" />
          <path d="M35 37H53Q53 45 44 45Q35 45 35 37Z" fill="#fffaf2" stroke="#7b96a6" strokeWidth="1.4" />
          <path d="M38 45H50L49 54H39Z" fill="#fffaf2" stroke="#7b96a6" strokeWidth="1.4" />
        </g>
      );

    case 'miel':
      return (
        <g strokeLinejoin="round" strokeLinecap="round">
          {shadow}
          {/* Frasco redondeado de miel dorada con tapita de tela, panal y palito mielero */}
          <path
            d="M17 20H41Q49 27 49 38Q49 54 36 55H22Q9 54 9 38Q9 27 17 20Z"
            fill="#eec062"
            stroke="#b58638"
            strokeWidth="1.5"
          />
          <path d="M14 36Q14 49 25 51H36Q44 49 44 37" fill="#e0a843" opacity=".45" />
          {/* Etiqueta crema con hexágono de panal */}
          <rect x="17" y="31" width="24" height="15" rx="4" fill="#fff6e4" stroke="#c89e5a" strokeWidth="1.2" />
          <path d="M29 34L33 36.2V40.8L29 43L25 40.8V36.2Z" fill="#f0c86d" stroke="#b58638" strokeWidth="1.1" />
          {/* Tapita de tela pastel */}
          <path d="M16 14Q29 10 42 14L44 22Q36 20 32 23Q28 20 22 23Q18 20 14 22Z" fill="#f2d6c7" stroke={pinkDark} strokeWidth="1.3" />
          <path d="M16 19H42" stroke="#b58638" strokeWidth="1.8" />
          {/* Gotita escurriendo */}
          <path d="M40 22Q44 26 42 30Q40 33 38 29Q37 26 40 22Z" fill="#f5d57a" stroke="#b58638" strokeWidth="1" />
          {/* Palito mielero a la derecha */}
          <path d="M49 35L57 10" stroke={brownDark} strokeWidth="3.2" />
          <ellipse cx="56" cy="13" rx="4.5" ry="6" transform="rotate(18 56 13)" fill="#d6ad78" stroke={brownDark} strokeWidth="1.2" />
          <path d="M52 11L59 13.5M51.5 14L58.5 16.5" stroke="#8a6544" strokeWidth="1.2" />
          {glint('M15 29Q14 35 16 41')}
        </g>
      );

    default:
      return null;
  }
};
