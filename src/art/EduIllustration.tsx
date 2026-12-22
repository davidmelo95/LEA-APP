import React from 'react';
import { EsMxVisualArt, ES_MX_NEW_ART_CATALOG, ES_MX_VISUAL_ART_KEYS } from './EsMxVisualArt';
import { OrganicCardArt, ORGANIC_ART_KEYS } from './OrganicCardArt';
import { PRACTICE_ILLUSTRATIONS, PracticeVocabularyArt } from './PracticeVocabularyArt';
import { EXPANSION_ILLUSTRATIONS, VocabularyExpansionArt } from './VocabularyExpansionArt';
import { hasValidatedIllustration } from './illustrationCatalog';

interface Props {
  artKey: string;
  size?: number;
  className?: string;
}

/**
 * Set of every artKey that has a dedicated, unmistakable SVG renderer below.
 * Exported so automated unit tests can guarantee 100% catalog ↔ renderer coverage
 * with ZERO silent fallback stars.
 */
export const RENDERED_ILLUSTRATION_KEYS = new Set<string>([
  ...Object.keys(ES_MX_NEW_ART_CATALOG),
  ...Object.keys(EXPANSION_ILLUSTRATIONS),
  ...Object.keys(PRACTICE_ILLUSTRATIONS),
  'numeros', 'sumas', 'restas', 'mono_sil', 'silabas', 'abc', 'escritura', 'memorama', 'rompecabezas', 'logica', 'cuentos',
  'abeja', 'ballena', 'buho', 'delfin', 'dino', 'elefante', 'foca', 'gato', 'gusano', 'iguana', 'jirafa', 'koala', 'leon',
  'lobo', 'mariposa', 'mono', 'mula', 'nandu', 'oso', 'paloma', 'pato', 'perro', 'pollo', 'puma', 'rana', 'raton', 'sapo',
  'serpiente', 'tigre', 'vaca',
  'banana', 'chocolate', 'churro', 'cumple', 'dona', 'elote', 'ensalada', 'helado', 'jengibre', 'jugo', 'lima', 'limon',
  'masa', 'melon', 'miel', 'naranja', 'pepino', 'pina', 'queso', 'sopa', 'taco', 'tomate', 'tuna', 'uva', 'waffle',
  'brisa', 'estrella', 'flor', 'fuego', 'gota', 'loma', 'luna', 'nido', 'nube', 'ola', 'pluma', 'sol', 'trigo', 'tulipan', 'volcan',
  'brazo', 'chef', 'dama', 'dedo', 'mama', 'mano', 'mimo', 'muneca', 'nene', 'papa', 'pelo', 'saludo', 'sirena',
  'casa', 'faro', 'feria', 'piso', 'sala',
  'bici', 'moto', 'tren', 'vuelo',
  'almohada', 'bota', 'brillo', 'brocha', 'brujula', 'chaleco', 'copa', 'corazon', 'corona', 'cuna', 'dado', 'diploma',
  'ducha', 'fiesta', 'globo', 'guitarra', 'jarra', 'joya', 'juguete', 'lana', 'lapiz', 'lata', 'libro', 'lupa', 'maleta',
  'mapa', 'mesa', 'moneda', 'mono_lazo', 'nota', 'nudo', 'pala', 'pelota', 'peso', 'pipa', 'plato', 'pliego', 'pomo', 'puerta',
  'quince', 'reloj', 'rueda', 'silla', 'sueter', 'tapa', 'taza', 'tela', 'traje', 'trompo', 'truco', 'uno', 'vela', 'violin',
  'xilofono', 'yoyo', 'zapato',
]);

/**
 * Original soft 2.5D storybook SVG illustrations for educational areas,
 * alphabet entries, syllable words, and interactive story scenes.
 * Every single registered word has its own dedicated unmistakable illustration —
 * ZERO silent yellow star fallbacks!
 */
export const EduIllustration: React.FC<Props> = ({ artKey, size = 56, className = '' }) => {
  const render = () => {
    if (ES_MX_VISUAL_ART_KEYS.has(artKey)) return <EsMxVisualArt artKey={artKey} />;
    if(ORGANIC_ART_KEYS.has(artKey))return <OrganicCardArt artKey={artKey}/>;
    if (Object.hasOwn(PRACTICE_ILLUSTRATIONS,artKey)) return <PracticeVocabularyArt artKey={artKey}/>;
    if (Object.hasOwn(EXPANSION_ILLUSTRATIONS,artKey)) return <VocabularyExpansionArt artKey={artKey}/>;
    switch (artKey) {
      // Main Hub Area Icons
      case 'numeros':
        return (
          <g>
            <rect x="8" y="10" width="22" height="22" rx="7" fill="#ffffff" opacity="0.95" />
            <text x="19" y="27" textAnchor="middle" fontSize="16" fontWeight="800" fill="#e11d48">1</text>
            <rect x="34" y="10" width="22" height="22" rx="7" fill="#fef08a" />
            <text x="45" y="27" textAnchor="middle" fontSize="16" fontWeight="800" fill="#b45309">2</text>
            <rect x="21" y="35" width="22" height="22" rx="7" fill="#bae6fd" />
            <text x="32" y="52" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0369a1">3</text>
          </g>
        );
      case 'sumas':
        return (
          <g>
            <circle cx="32" cy="32" r="24" fill="#ffffff" opacity="0.92" stroke="#fdba74" strokeWidth="2.5" />
            <rect x="27" y="16" width="10" height="32" rx="5" fill="#ea580c" />
            <rect x="16" y="27" width="32" height="10" rx="5" fill="#ea580c" />
          </g>
        );
      case 'restas':
        return (
          <g>
            <circle cx="32" cy="32" r="24" fill="#ffffff" opacity="0.92" stroke="#fdba74" strokeWidth="2.5" />
            <rect x="16" y="27" width="32" height="10" rx="5" fill="#ea580c" />
          </g>
        );
      case 'mono_sil':
        return (
          <g>
            <rect x="8" y="14" width="48" height="36" rx="16" fill="#ffffff" opacity="0.95" />
            <path d="M22 48 L16 56 L30 50 Z" fill="#ffffff" opacity="0.95" />
            <text x="32" y="39" textAnchor="middle" fontSize="20" fontWeight="800" fill="#7c3aed">ma</text>
          </g>
        );
      case 'silabas':
        return (
          <g>
            <rect x="7" y="18" width="24" height="28" rx="8" fill="#ffffff" opacity="0.96" />
            <text x="19" y="38" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f766e">lu</text>
            <rect x="33" y="18" width="24" height="28" rx="8" fill="#fef08a" />
            <text x="45" y="38" textAnchor="middle" fontSize="14" fontWeight="800" fill="#92400e">na</text>
          </g>
        );
      case 'abc':
        return (
          <g>
            <rect x="7" y="14" width="50" height="36" rx="12" fill="#ffffff" opacity="0.95" />
            <text x="32" y="39" textAnchor="middle" fontSize="20" fontWeight="800" fill="#1d4ed8">ABC</text>
          </g>
        );
      case 'escritura':
        return (
          <g>
            <path d="M12 46 Q24 22 36 42 T54 24" stroke="#ffffff" strokeWidth="5" fill="none" strokeLinecap="round" strokeDasharray="4 6" />
            <g transform="translate(36, 12) rotate(32)">
              <rect x="0" y="0" width="9" height="24" rx="3" fill="#fde047" />
              <polygon points="0,24 9,24 4.5,32" fill="#fed7aa" />
              <polygon points="3,29 6,29 4.5,32" fill="#1e293b" />
            </g>
          </g>
        );
      case 'memorama':
        return (
          <g>
            <rect x="10" y="14" width="24" height="32" rx="7" fill="#ffffff" opacity="0.95" transform="rotate(-10 22 30)" />
            <rect x="28" y="16" width="24" height="32" rx="7" fill="#fef08a" transform="rotate(10 40 32)" />
            <path d="M40 25 L42 30 L47 30.5 L43 34 L44.5 39 L40 36 L35.5 39 L37 34 L33 30.5 L38 30 Z" fill="#db2777" />
          </g>
        );
      case 'rompecabezas':
        return (
          <g>
            <path d="M14 16 H29 C29 11 37 11 37 16 H48 V29 C53 29 53 37 48 37 V48 H14 Z" fill="#ffffff" opacity="0.95" />
            <circle cx="29" cy="33" r="6" fill="#6366f1" opacity="0.28" />
          </g>
        );
      case 'logica':
        return (
          <g>
            <circle cx="18" cy="32" r="10" fill="#fef08a" />
            <rect x="30" y="22" width="20" height="20" rx="5" fill="#ffffff" opacity="0.95" />
            <polygon points="32,10 40,20 24,20" fill="#fbcfe8" />
          </g>
        );
      case 'cuentos':
        return (
          <g>
            <path d="M10 18 Q21 14 32 20 Q43 14 54 18 V48 Q43 44 32 50 Q21 44 10 48 Z" fill="#ffffff" opacity="0.96" />
            <line x1="32" y1="20" x2="32" y2="50" stroke="#a855f7" strokeWidth="2.5" />
            <circle cx="21" cy="32" r="4" fill="#fbbf24" />
            <line x1="38" y1="28" x2="48" y2="28" stroke="#c084fc" strokeWidth="3" strokeLinecap="round" />
            <line x1="38" y1="36" x2="48" y2="36" stroke="#c084fc" strokeWidth="3" strokeLinecap="round" />
          </g>
        );

      // Animals (100% distinct!)
      case 'abeja':
        return (
          <g>
            <ellipse cx="25" cy="21" rx="8" ry="6" fill="#e0f2fe" stroke="#bae6fd" strokeWidth="1.5" />
            <ellipse cx="39" cy="21" rx="8" ry="6" fill="#e0f2fe" stroke="#bae6fd" strokeWidth="1.5" />
            <ellipse cx="32" cy="36" rx="18" ry="13" fill="#facc15" stroke="#ca8a04" strokeWidth="1.8" />
            <rect x="26" y="24" width="5" height="24" fill="#334155" />
            <rect x="36" y="25" width="5" height="22" fill="#334155" />
            <circle cx="19" cy="34" r="2.5" fill="#1e293b" />
            <path d="M15 39 Q19 42 22 39" stroke="#78350f" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'ballena':
        return (
          <g>
            <path d="M12 38 C12 22 26 18 40 22 C48 24 52 32 52 38 C52 46 42 48 28 48 C18 48 12 45 12 38 Z" fill="#38bdf8" />
            <path d="M50 36 L60 28 L58 44 Z" fill="#0284c7" />
            <path d="M16 42 Q28 48 40 43" fill="#e0f2fe" />
            <circle cx="22" cy="34" r="2.6" fill="#0f172a" />
            <path d="M30 18 Q28 10 22 12 M32 18 Q34 10 40 12" stroke="#7dd3fc" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'buho':
        return (
          <g>
            <polygon points="18,18 22,10 28,16" fill="#7c3aed" />
            <polygon points="46,18 42,10 36,16" fill="#7c3aed" />
            <ellipse cx="32" cy="36" rx="18" ry="20" fill="#8b5cf6" />
            <ellipse cx="32" cy="43" rx="11" ry="10" fill="#ede9fe" />
            <circle cx="25" cy="27" r="6.5" fill="#ffffff" />
            <circle cx="39" cy="27" r="6.5" fill="#ffffff" />
            <circle cx="25" cy="27" r="3" fill="#0f172a" />
            <circle cx="39" cy="27" r="3" fill="#0f172a" />
            <polygon points="29,31 35,31 32,37" fill="#f59e0b" />
          </g>
        );
      case 'delfin':
        return (
          <g>
            <path d="M10 42 C14 20 34 14 48 24 C53 27 57 30 57 32 C50 34 46 33 42 36 C36 42 26 42 20 46 L10 48 Z" fill="#38bdf8" />
            <path d="M29 22 L35 11 L38 22 Z" fill="#0284c7" />
            <circle cx="44" cy="27" r="2.3" fill="#0f172a" />
            <path d="M12 52 Q24 48 36 52 Q48 56 56 51" stroke="#7dd3fc" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'dino':
        return (
          <g>
            <path d="M14 48 C14 34 22 30 30 30 L34 16 C35 12 46 12 48 18 C49 23 44 26 39 26 L38 36 C44 36 48 41 48 48 Z" fill="#22c55e" stroke="#15803d" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="25" cy="27" r="3" fill="#facc15" />
            <circle cx="29" cy="20" r="3" fill="#facc15" />
            <circle cx="42" cy="18" r="2.2" fill="#0f172a" />
            <rect x="20" y="48" width="6" height="6" rx="2" fill="#15803d" />
            <rect x="36" y="48" width="6" height="6" rx="2" fill="#15803d" />
          </g>
        );
      case 'elefante':
        return (
          <g>
            <ellipse cx="17" cy="32" rx="10" ry="13" fill="#94a3b8" />
            <ellipse cx="47" cy="32" rx="10" ry="13" fill="#94a3b8" />
            <circle cx="32" cy="32" r="16" fill="#cbd5e1" />
            <path d="M32 36 C32 48 36 54 44 50" stroke="#94a3b8" strokeWidth="7" fill="none" strokeLinecap="round" />
            <circle cx="26" cy="29" r="2.4" fill="#1e293b" />
            <circle cx="38" cy="29" r="2.4" fill="#1e293b" />
          </g>
        );
      case 'foca':
        return (
          <g>
            <ellipse cx="30" cy="38" rx="18" ry="13" fill="#94a3b8" />
            <circle cx="30" cy="25" r="10" fill="#cbd5e1" />
            <circle cx="26" cy="23" r="2" fill="#0f172a" />
            <circle cx="34" cy="23" r="2" fill="#0f172a" />
            <ellipse cx="30" cy="28" rx="3.5" ry="2.5" fill="#1e293b" />
            <circle cx="49" cy="18" r="6" fill="#f43f5e" />
            <path d="M45 14 Q49 18 53 22" stroke="#fde047" strokeWidth="2" />
          </g>
        );
      case 'gato':
        return (
          <g>
            <polygon points="16,28 20,12 31,22" fill="#fb923c" />
            <polygon points="48,28 44,12 33,22" fill="#fb923c" />
            <circle cx="32" cy="35" r="17" fill="#fdba74" />
            <circle cx="26" cy="33" r="2.6" fill="#1e293b" />
            <circle cx="38" cy="33" r="2.6" fill="#1e293b" />
            <polygon points="29,38 35,38 32,41" fill="#f43f5e" />
            <path d="M11 36 L21 37 M43 37 L53 36" stroke="#78350f" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        );
      case 'gusano':
        return (
          <g>
            <circle cx="15" cy="40" r="7" fill="#84cc16" stroke="#4d7c0f" strokeWidth="1.8" />
            <circle cx="25" cy="35" r="8" fill="#4ade80" stroke="#15803d" strokeWidth="1.8" />
            <circle cx="36" cy="39" r="8" fill="#84cc16" stroke="#4d7c0f" strokeWidth="1.8" />
            <circle cx="47" cy="31" r="10" fill="#22c55e" stroke="#15803d" strokeWidth="2" />
            <line x1="44" y1="21" x2="41" y2="14" stroke="#15803d" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="50" y1="21" x2="53" y2="14" stroke="#15803d" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="41" cy="13" r="2.2" fill="#facc15" />
            <circle cx="53" cy="13" r="2.2" fill="#facc15" />
            <circle cx="44" cy="29" r="2" fill="#0f172a" />
            <circle cx="51" cy="29" r="2" fill="#0f172a" />
            <path d="M44 35 Q47.5 38 51 35" stroke="#064e3b" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'iguana':
        return (
          <g>
            <path d="M10 46 Q20 48 28 42" stroke="#15803d" strokeWidth="6" fill="none" strokeLinecap="round" />
            <ellipse cx="34" cy="38" rx="14" ry="9" fill="#22c55e" stroke="#15803d" strokeWidth="2" />
            <circle cx="47" cy="29" r="8" fill="#4ade80" stroke="#15803d" strokeWidth="2" />
            <polygon points="24,29 27,22 30,29" fill="#84cc16" />
            <polygon points="31,28 34,21 37,28" fill="#84cc16" />
            <polygon points="38,26 41,19 44,26" fill="#84cc16" />
            <circle cx="49" cy="27" r="2" fill="#0f172a" />
            <path d="M45 36 Q48 41 51 36" fill="#facc15" />
          </g>
        );
      case 'jirafa':
        return (
          <g>
            <rect x="26" y="28" width="12" height="26" rx="5" fill="#facc15" />
            <circle cx="32" cy="24" r="12" fill="#fde047" />
            <line x1="27" y1="10" x2="28" y2="16" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
            <line x1="37" y1="10" x2="36" y2="16" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
            <circle cx="28" cy="23" r="2.2" fill="#1e293b" />
            <circle cx="36" cy="23" r="2.2" fill="#1e293b" />
            <circle cx="31" cy="40" r="3" fill="#d97706" />
          </g>
        );
      case 'koala':
        return (
          <g>
            <circle cx="15" cy="26" r="10" fill="#94a3b8" />
            <circle cx="15" cy="26" r="5" fill="#e2e8f0" />
            <circle cx="49" cy="26" r="10" fill="#94a3b8" />
            <circle cx="49" cy="26" r="5" fill="#e2e8f0" />
            <circle cx="32" cy="35" r="17" fill="#cbd5e1" />
            <circle cx="25" cy="32" r="2.4" fill="#0f172a" />
            <circle cx="39" cy="32" r="2.4" fill="#0f172a" />
            <ellipse cx="32" cy="37" rx="5" ry="6.5" fill="#334155" />
            <ellipse cx="48" cy="49" rx="7" ry="4" transform="rotate(-25 48 49)" fill="#22c55e" />
          </g>
        );
      case 'leon':
        return (
          <g>
            <circle cx="32" cy="33" r="22" fill="#ea580c" />
            <circle cx="32" cy="33" r="15" fill="#fde047" />
            <circle cx="26" cy="31" r="2.4" fill="#1e293b" />
            <circle cx="38" cy="31" r="2.4" fill="#1e293b" />
            <polygon points="29,36 35,36 32,39" fill="#9a3412" />
          </g>
        );
      case 'lobo':
        return (
          <g>
            <polygon points="16,28 20,10 30,22" fill="#475569" />
            <polygon points="48,28 44,10 34,22" fill="#475569" />
            <circle cx="32" cy="35" r="17" fill="#64748b" />
            <path d="M20 38 Q32 52 44 38 Q32 34 20 38 Z" fill="#e2e8f0" />
            <circle cx="26" cy="31" r="2.4" fill="#facc15" />
            <circle cx="38" cy="31" r="2.4" fill="#facc15" />
            <circle cx="26" cy="31" r="1.2" fill="#0f172a" />
            <circle cx="38" cy="31" r="1.2" fill="#0f172a" />
            <polygon points="28,39 36,39 32,43" fill="#0f172a" />
          </g>
        );
      case 'mariposa':
        return (
          <g>
            <ellipse cx="20" cy="26" rx="11" ry="9" fill="#fbbf24" />
            <ellipse cx="44" cy="26" rx="11" ry="9" fill="#fbbf24" />
            <ellipse cx="22" cy="40" rx="8" ry="7" fill="#f472b6" />
            <ellipse cx="42" cy="40" rx="8" ry="7" fill="#f472b6" />
            <rect x="29" y="18" width="6" height="28" rx="3" fill="#4c1d95" />
          </g>
        );
      case 'mono':
        return (
          <g>
            <circle cx="14" cy="32" r="8" fill="#92400e" />
            <circle cx="50" cy="32" r="8" fill="#92400e" />
            <circle cx="32" cy="33" r="17" fill="#92400e" />
            <ellipse cx="32" cy="37" rx="13" ry="11" fill="#fed7aa" />
            <circle cx="26" cy="31" r="2.4" fill="#1e293b" />
            <circle cx="38" cy="31" r="2.4" fill="#1e293b" />
            <path d="M27 40 Q32 44 37 40" stroke="#78350f" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'mula':
        return (
          <g>
            <ellipse cx="23" cy="14" rx="4" ry="11" transform="rotate(-14 23 14)" fill="#78350f" />
            <ellipse cx="41" cy="14" rx="4" ry="11" transform="rotate(14 41 14)" fill="#78350f" />
            <ellipse cx="32" cy="34" rx="15" ry="17" fill="#a16207" />
            <ellipse cx="32" cy="43" rx="11" ry="8" fill="#fde68a" />
            <circle cx="26" cy="31" r="2.4" fill="#0f172a" />
            <circle cx="38" cy="31" r="2.4" fill="#0f172a" />
            <circle cx="28" cy="43" r="1.8" fill="#78350f" />
            <circle cx="36" cy="43" r="1.8" fill="#78350f" />
          </g>
        );
      case 'nandu':
        return (
          <g>
            <ellipse cx="30" cy="44" rx="15" ry="11" fill="#94a3b8" />
            <path d="M36 38 L40 16" stroke="#cbd5e1" strokeWidth="7" strokeLinecap="round" />
            <circle cx="41" cy="15" r="7" fill="#cbd5e1" />
            <circle cx="43" cy="14" r="1.8" fill="#0f172a" />
            <polygon points="47,14 55,16 47,18" fill="#f59e0b" />
            <line x1="25" y1="53" x2="25" y2="59" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
            <line x1="35" y1="53" x2="35" y2="59" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'oso':
        return (
          <g>
            <circle cx="17" cy="21" r="8" fill="#92400e" />
            <circle cx="47" cy="21" r="8" fill="#92400e" />
            <circle cx="32" cy="35" r="18" fill="#b45309" />
            <ellipse cx="32" cy="41" rx="9" ry="7" fill="#fde68a" />
            <circle cx="25" cy="31" r="2.5" fill="#0f172a" />
            <circle cx="39" cy="31" r="2.5" fill="#0f172a" />
            <ellipse cx="32" cy="38" rx="4" ry="3" fill="#1e293b" />
          </g>
        );
      case 'paloma':
        return (
          <g>
            <path d="M12 36 C16 20 30 22 36 30 C44 20 54 22 52 34 C46 44 34 48 20 46 Z" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="23" cy="28" r="7" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.8" />
            <circle cx="21" cy="27" r="1.8" fill="#0f172a" />
            <polygon points="16,28 10,30 16,32" fill="#f59e0b" />
            <path d="M36 34 Q46 28 50 38" stroke="#cbd5e1" strokeWidth="2.5" fill="none" />
          </g>
        );
      case 'pato':
        return (
          <g>
            <ellipse cx="34" cy="42" rx="16" ry="11" fill="#facc15" stroke="#eab308" strokeWidth="1.8" />
            <circle cx="25" cy="26" r="10" fill="#fde047" stroke="#eab308" strokeWidth="1.8" />
            <circle cx="22" cy="24" r="2.2" fill="#0f172a" />
            <ellipse cx="14" cy="28" rx="6" ry="3.2" fill="#f97316" />
            <path d="M12 52 Q24 48 36 52 Q48 56 54 52" stroke="#38bdf8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'perro':
        return (
          <g>
            <ellipse cx="14" cy="35" rx="7" ry="13" fill="#78350f" />
            <ellipse cx="50" cy="35" rx="7" ry="13" fill="#78350f" />
            <circle cx="32" cy="34" r="17" fill="#d97706" />
            <circle cx="26" cy="31" r="2.6" fill="#0f172a" />
            <circle cx="38" cy="31" r="2.6" fill="#0f172a" />
            <ellipse cx="32" cy="38" rx="4.2" ry="3.2" fill="#1e293b" />
            <rect x="22" y="48" width="20" height="5" rx="2.5" fill="#ef4444" />
            <circle cx="32" cy="52" r="2.5" fill="#facc15" />
          </g>
        );
      case 'pollo':
        return (
          <g>
            <path d="M27 12 C28 7 32 7 33 11 C35 8 39 9 38 14 Z" fill="#ef4444" />
            <ellipse cx="32" cy="41" rx="15" ry="12" fill="#fef08a" stroke="#eab308" strokeWidth="1.8" />
            <circle cx="32" cy="24" r="11" fill="#fde047" stroke="#eab308" strokeWidth="1.8" />
            <circle cx="28" cy="23" r="2.1" fill="#0f172a" />
            <circle cx="36" cy="23" r="2.1" fill="#0f172a" />
            <polygon points="28,27 36,27 32,32" fill="#f97316" />
          </g>
        );
      case 'puma':
        return (
          <g>
            <polygon points="18,24 20,13 28,20" fill="#d97706" />
            <polygon points="46,24 44,13 36,20" fill="#d97706" />
            <circle cx="32" cy="34" r="16" fill="#f59e0b" />
            <ellipse cx="32" cy="40" rx="8" ry="6" fill="#fef3c7" />
            <circle cx="26" cy="31" r="2.4" fill="#1e293b" />
            <circle cx="38" cy="31" r="2.4" fill="#1e293b" />
            <polygon points="29,37 35,37 32,40" fill="#78350f" />
            <path d="M12 37 L21 38 M43 38 L52 37" stroke="#78350f" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        );
      case 'rana':
        return (
          <g>
            <ellipse cx="32" cy="50" rx="22" ry="7" fill="#16a34a" />
            <circle cx="24" cy="23" r="6" fill="#4ade80" />
            <circle cx="40" cy="23" r="6" fill="#4ade80" />
            <ellipse cx="32" cy="37" rx="16" ry="12" fill="#22c55e" />
            <circle cx="24" cy="23" r="2.8" fill="#0f172a" />
            <circle cx="40" cy="23" r="2.8" fill="#0f172a" />
            <path d="M24 38 Q32 44 40 38" stroke="#064e3b" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'raton':
        return (
          <g>
            <circle cx="17" cy="22" r="10" fill="#cbd5e1" />
            <circle cx="47" cy="22" r="10" fill="#cbd5e1" />
            <circle cx="17" cy="22" r="5" fill="#fbcfe8" />
            <circle cx="47" cy="22" r="5" fill="#fbcfe8" />
            <circle cx="32" cy="36" r="15" fill="#e2e8f0" />
            <circle cx="27" cy="34" r="2.2" fill="#0f172a" />
            <circle cx="37" cy="34" r="2.2" fill="#0f172a" />
            <circle cx="32" cy="40" r="3" fill="#f472b6" />
          </g>
        );
      case 'sapo':
        return (
          <g>
            <circle cx="22" cy="22" r="7" fill="#65a30d" />
            <circle cx="42" cy="22" r="7" fill="#65a30d" />
            <ellipse cx="32" cy="38" rx="20" ry="14" fill="#4d7c0f" />
            <ellipse cx="32" cy="43" rx="13" ry="7" fill="#d9f99d" />
            <circle cx="22" cy="22" r="3" fill="#0f172a" />
            <circle cx="42" cy="22" r="3" fill="#0f172a" />
            <path d="M22 39 Q32 46 42 39" stroke="#1a2e05" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'serpiente':
        return (
          <g>
            <path d="M14 44 C14 34 26 34 26 42 C26 49 38 49 38 38 C38 26 48 24 50 22" fill="none" stroke="#22c55e" strokeWidth="10" strokeLinecap="round" />
            <circle cx="49" cy="21" r="8" fill="#16a34a" />
            <circle cx="47" cy="19" r="2" fill="#ffffff" />
            <circle cx="47.5" cy="19" r="1" fill="#0f172a" />
            <path d="M56 22 L61 20 M56 22 L61 24" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
          </g>
        );
      case 'tigre':
        return (
          <g>
            <circle cx="17" cy="22" r="7" fill="#fb923c" />
            <circle cx="47" cy="22" r="7" fill="#fb923c" />
            <circle cx="32" cy="35" r="17" fill="#fb923c" />
            <path d="M26 20 L28 26 M32 18 L32 25 M38 20 L36 26" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="26" cy="34" r="2.5" fill="#0f172a" />
            <circle cx="38" cy="34" r="2.5" fill="#0f172a" />
            <polygon points="29,39 35,39 32,42" fill="#f43f5e" />
          </g>
        );
      case 'vaca':
        return (
          <g>
            <circle cx="32" cy="34" r="17" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
            <circle cx="22" cy="26" r="5" fill="#334155" />
            <ellipse cx="32" cy="42" rx="12" ry="7" fill="#fbcfe8" />
            <circle cx="26" cy="31" r="2.5" fill="#0f172a" />
            <circle cx="38" cy="31" r="2.5" fill="#0f172a" />
          </g>
        );

      // Food & Fruits (100% distinct!)
      case 'banana':
        return (
          <path d="M16 42 C24 46 42 38 48 18 C51 28 46 46 28 50 C20 52 14 48 16 42 Z" fill="#facc15" stroke="#ca8a04" strokeWidth="2.5" strokeLinejoin="round" />
        );
      case 'chocolate':
        return (
          <g>
            <rect x="14" y="12" width="36" height="40" rx="5" fill="#78350f" stroke="#451a03" strokeWidth="2.2" />
            <line x1="26" y1="14" x2="26" y2="50" stroke="#92400e" strokeWidth="2" />
            <line x1="38" y1="14" x2="38" y2="50" stroke="#92400e" strokeWidth="2" />
            <line x1="16" y1="25" x2="48" y2="25" stroke="#92400e" strokeWidth="2" />
            <line x1="16" y1="38" x2="48" y2="38" stroke="#92400e" strokeWidth="2" />
            <path d="M12 36 H52 V52 H12 Z" fill="#f43f5e" opacity="0.92" />
          </g>
        );
      case 'churro':
        return (
          <g transform="rotate(-32 32 32)">
            <rect x="24" y="8" width="16" height="48" rx="8" fill="#d97706" stroke="#92400e" strokeWidth="2.2" />
            <line x1="29" y1="11" x2="29" y2="53" stroke="#fbbf24" strokeWidth="2.4" />
            <line x1="35" y1="11" x2="35" y2="53" stroke="#fbbf24" strokeWidth="2.4" />
            <circle cx="28" cy="20" r="1.4" fill="#fef3c7" />
            <circle cx="36" cy="34" r="1.4" fill="#fef3c7" />
          </g>
        );
      case 'cumple':
        return (
          <g>
            <rect x="14" y="30" width="36" height="22" rx="5" fill="#fbcfe8" stroke="#db2777" strokeWidth="2" />
            <path d="M14 34 Q20 40 26 34 Q32 40 38 34 Q44 40 50 34" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
            <rect x="29" y="18" width="6" height="12" rx="2" fill="#38bdf8" />
            <path d="M32 9 C36 13 36 17 32 18 C28 17 28 13 32 9 Z" fill="#facc15" />
          </g>
        );
      case 'dona':
        return (
          <g>
            <circle cx="32" cy="32" r="20" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
            <circle cx="32" cy="32" r="16" fill="#f472b6" />
            <circle cx="32" cy="32" r="7" fill="#ffffff" />
            <circle cx="24" cy="22" r="2" fill="#fde047" />
            <circle cx="40" cy="24" r="2" fill="#38bdf8" />
            <circle cx="39" cy="41" r="2" fill="#4ade80" />
            <circle cx="23" cy="40" r="2" fill="#ffffff" />
          </g>
        );
      case 'elote':
        return (
          <g>
            <ellipse cx="32" cy="28" rx="11" ry="18" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
            <path d="M23 20 H41 M22 27 H42 M23 34 H41" stroke="#eab308" strokeWidth="1.8" />
            <path d="M18 34 C18 48 26 54 32 54 C28 45 26 38 18 34 Z" fill="#22c55e" />
            <path d="M46 34 C46 48 38 54 32 54 C36 45 38 38 46 34 Z" fill="#16a34a" />
          </g>
        );
      case 'ensalada':
        return (
          <g>
            <circle cx="24" cy="28" r="9" fill="#4ade80" />
            <circle cx="38" cy="27" r="9" fill="#22c55e" />
            <circle cx="32" cy="24" r="6" fill="#ef4444" />
            <circle cx="42" cy="30" r="4" fill="#facc15" />
            <path d="M12 32 H52 C52 46 43 52 32 52 C21 52 12 46 12 32 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
          </g>
        );
      case 'helado':
        return (
          <g>
            <polygon points="21,32 43,32 32,56" fill="#f59e0b" />
            <circle cx="26" cy="26" r="10" fill="#f9a8d4" />
            <circle cx="38" cy="26" r="10" fill="#93c5fd" />
            <circle cx="32" cy="18" r="10" fill="#fef08a" />
            <circle cx="32" cy="10" r="3.5" fill="#ef4444" />
          </g>
        );
      case 'jengibre':
        return (
          <g>
            <circle cx="32" cy="20" r="10" fill="#b45309" />
            <rect x="23" y="29" width="18" height="20" rx="7" fill="#b45309" />
            <rect x="12" y="30" width="40" height="7" rx="3.5" fill="#b45309" />
            <circle cx="29" cy="19" r="1.8" fill="#ffffff" />
            <circle cx="35" cy="19" r="1.8" fill="#ffffff" />
            <path d="M28 24 Q32 27 36 24" stroke="#ffffff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            <circle cx="32" cy="36" r="2.3" fill="#ef4444" />
            <circle cx="32" cy="43" r="2.3" fill="#22c55e" />
          </g>
        );
      case 'jugo':
        return (
          <g>
            <line x1="38" y1="10" x2="34" y2="24" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
            <polygon points="18,22 46,22 42,54 22,54" fill="#fb923c" stroke="#ea580c" strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="20" y="22" width="24" height="5" fill="#fed7aa" />
          </g>
        );
      case 'lima':
        return (
          <g>
            <circle cx="32" cy="32" r="20" fill="#22c55e" stroke="#15803d" strokeWidth="2.5" />
            <circle cx="32" cy="32" r="15" fill="#bef264" />
            <line x1="32" y1="17" x2="32" y2="47" stroke="#ffffff" strokeWidth="2" />
            <line x1="17" y1="32" x2="47" y2="32" stroke="#ffffff" strokeWidth="2" />
            <line x1="21" y1="21" x2="43" y2="43" stroke="#ffffff" strokeWidth="1.8" />
            <line x1="43" y1="21" x2="21" y2="43" stroke="#ffffff" strokeWidth="1.8" />
          </g>
        );
      case 'limon':
        return (
          <g>
            <ellipse cx="32" cy="36" rx="20" ry="14" fill="#fde047" stroke="#ca8a04" strokeWidth="2.2" />
            <ellipse cx="36" cy="17" rx="8" ry="4" transform="rotate(-20 36 17)" fill="#22c55e" />
            <ellipse cx="26" cy="31" rx="4" ry="2.2" fill="#ffffff" opacity="0.55" />
          </g>
        );
      case 'masa':
        return (
          <g>
            {/* Bowl with soft flour dough + wooden rolling pin — unmistakable MASA */}
            <ellipse cx="32" cy="31" rx="17" ry="12" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
            <ellipse cx="26" cy="27" rx="5" ry="3" fill="#ffffff" opacity="0.7" />
            <path d="M12 34 H52 C51 47 43 53 32 53 C21 53 13 47 12 34 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="2.2" />
            <g transform="translate(8, 12) rotate(-14)">
              <rect x="6" y="4" width="32" height="7" rx="3.5" fill="#d97706" stroke="#92400e" strokeWidth="1.5" />
              <rect x="1" y="5.5" width="5" height="4" rx="2" fill="#92400e" />
              <rect x="38" y="5.5" width="5" height="4" rx="2" fill="#92400e" />
            </g>
          </g>
        );
      case 'melon':
        return (
          <g>
            <circle cx="32" cy="35" r="18" fill="#86efac" stroke="#16a34a" strokeWidth="2.2" />
            <path d="M24 19 Q28 35 24 51 M40 19 Q36 35 40 51" stroke="#15803d" strokeWidth="2" fill="none" />
            <path d="M32 10 L32 17" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'miel':
        return (
          <g>
            <rect x="17" y="22" width="30" height="30" rx="10" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
            <rect x="20" y="14" width="24" height="8" rx="4" fill="#92400e" />
            <ellipse cx="32" cy="36" rx="8" ry="6" fill="#fef08a" />
          </g>
        );
      case 'naranja':
        return (
          <g>
            <circle cx="32" cy="36" r="18" fill="#fb923c" stroke="#ea580c" strokeWidth="2" />
            <ellipse cx="35" cy="15" rx="7" ry="4" transform="rotate(-25 35 15)" fill="#22c55e" />
            <circle cx="24" cy="34" r="1.4" fill="#ea580c" />
            <circle cx="28" cy="40" r="1.4" fill="#ea580c" />
            <ellipse cx="25" cy="29" rx="3" ry="5" fill="#ffffff" opacity="0.35" />
          </g>
        );
      case 'pepino':
        return (
          <g transform="rotate(-25 32 32)">
            <rect x="12" y="23" width="40" height="18" rx="9" fill="#22c55e" stroke="#15803d" strokeWidth="2.5" />
            <circle cx="22" cy="29" r="1.5" fill="#15803d" />
            <circle cx="32" cy="34" r="1.5" fill="#15803d" />
            <circle cx="42" cy="29" r="1.5" fill="#15803d" />
          </g>
        );
      case 'pina':
        return (
          <g>
            <path d="M32 7 L23 22 H41 Z" fill="#22c55e" />
            <ellipse cx="32" cy="38" rx="14" ry="16" fill="#facc15" stroke="#d97706" strokeWidth="2" />
            <path d="M23 30 L41 44 M41 30 L23 44" stroke="#d97706" strokeWidth="1.6" />
          </g>
        );
      case 'queso':
        return (
          <g>
            <polygon points="10,46 54,46 50,20 14,32" fill="#facc15" stroke="#eab308" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="26" cy="38" r="3.5" fill="#d97706" opacity="0.6" />
            <circle cx="40" cy="34" r="4.5" fill="#d97706" opacity="0.6" />
          </g>
        );
      case 'sopa':
        return (
          <g>
            <path d="M12 32 H52 C52 46 43 52 32 52 C21 52 12 46 12 32 Z" fill="#f43f5e" />
            <ellipse cx="32" cy="32" rx="20" ry="5" fill="#fde047" />
            <path d="M24 22 Q26 16 24 12 M34 22 Q36 16 34 12" stroke="#94a3b8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'taco':
        return (
          <g>
            <path d="M12 44 C12 22 52 22 52 44 Z" fill="#fbbf24" stroke="#b45309" strokeWidth="2.5" />
            <path d="M16 34 Q24 25 32 32 Q40 25 48 34" fill="none" stroke="#22c55e" strokeWidth="5" strokeLinecap="round" />
            <circle cx="25" cy="31" r="3" fill="#ef4444" />
            <circle cx="39" cy="31" r="3" fill="#ef4444" />
          </g>
        );
      case 'tomate':
        return (
          <g>
            <circle cx="32" cy="36" r="18" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" />
            <path d="M22 22 L32 16 L42 22 L32 24 Z" fill="#22c55e" />
            <line x1="32" y1="12" x2="32" y2="18" stroke="#15803d" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="25" cy="31" rx="3" ry="5" fill="#ffffff" opacity="0.35" />
          </g>
        );
      case 'tuna':
        return (
          <g>
            <ellipse cx="32" cy="34" rx="14" ry="18" fill="#4ade80" stroke="#15803d" strokeWidth="2.2" />
            <ellipse cx="32" cy="35" rx="9" ry="13" fill="#f43f5e" opacity="0.82" />
            <circle cx="29" cy="29" r="1.4" fill="#fef08a" />
            <circle cx="35" cy="34" r="1.4" fill="#fef08a" />
            <circle cx="30" cy="40" r="1.4" fill="#fef08a" />
            <circle cx="35" cy="42" r="1.4" fill="#fef08a" />
          </g>
        );
      case 'uva':
        return (
          <g>
            <circle cx="25" cy="26" r="7" fill="#9333ea" />
            <circle cx="39" cy="26" r="7" fill="#9333ea" />
            <circle cx="32" cy="24" r="7" fill="#a855f7" />
            <circle cx="28" cy="36" r="7" fill="#a855f7" />
            <circle cx="36" cy="36" r="7" fill="#9333ea" />
            <circle cx="32" cy="46" r="7" fill="#7e22ce" />
            <path d="M32 10 L32 17" stroke="#22c55e" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        );
      case 'waffle':
        return (
          <g>
            <rect x="12" y="12" width="40" height="40" rx="10" fill="#f59e0b" stroke="#b45309" strokeWidth="2.5" />
            <line x1="25" y1="14" x2="25" y2="50" stroke="#b45309" strokeWidth="2.5" />
            <line x1="39" y1="14" x2="39" y2="50" stroke="#b45309" strokeWidth="2.5" />
            <line x1="14" y1="25" x2="50" y2="25" stroke="#b45309" strokeWidth="2.5" />
            <line x1="14" y1="39" x2="50" y2="39" stroke="#b45309" strokeWidth="2.5" />
            <rect x="27" y="27" width="10" height="10" rx="2" fill="#fef08a" />
          </g>
        );

      // Nature & Sky
      case 'brisa':
        return (
          <g>
            <path d="M10 24 H38 C44 24 44 16 38 16" fill="none" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
            <path d="M12 34 H48 C54 34 54 42 48 42" fill="none" stroke="#0ea5e9" strokeWidth="4" strokeLinecap="round" />
            <path d="M16 44 H34" fill="none" stroke="#7dd3fc" strokeWidth="3.5" strokeLinecap="round" />
            <ellipse cx="48" cy="20" rx="6" ry="3.2" transform="rotate(-25 48 20)" fill="#4ade80" />
          </g>
        );
      case 'estrella':
        return (
          <g>
            <path d="M32 10 L38.5 24 L54 26 L42.5 36.5 L45.5 52 L32 44.5 L18.5 52 L21.5 36.5 L10 26 L25.5 24 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="28" cy="30" r="2.1" fill="#78350f" />
            <circle cx="36" cy="30" r="2.1" fill="#78350f" />
          </g>
        );
      case 'flor':
        return (
          <g>
            <circle cx="32" cy="18" r="9" fill="#f472b6" />
            <circle cx="45" cy="28" r="9" fill="#f472b6" />
            <circle cx="40" cy="43" r="9" fill="#f472b6" />
            <circle cx="24" cy="43" r="9" fill="#f472b6" />
            <circle cx="19" cy="28" r="9" fill="#f472b6" />
            <circle cx="32" cy="32" r="9" fill="#fde047" />
          </g>
        );
      case 'fuego':
        return (
          <g>
            <path d="M32 10 C42 22 48 30 46 42 C44 50 38 54 32 54 C24 54 18 48 18 40 C18 30 24 22 32 10 Z" fill="#f97316" />
            <path d="M32 24 C38 32 40 38 38 45 C37 49 35 51 32 51 C28 51 25 48 25 43 C25 37 28 31 32 24 Z" fill="#facc15" />
          </g>
        );
      case 'gota':
        return (
          <g>
            <path d="M32 10 C44 26 48 36 46 44 C44 51 38 54 32 54 C26 54 20 51 18 44 C16 36 20 26 32 10 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="2.5" />
            <ellipse cx="26" cy="39" rx="3" ry="6" fill="#e0f2fe" opacity="0.85" />
          </g>
        );
      case 'loma':
        return (
          <g>
            <rect x="8" y="10" width="48" height="44" rx="10" fill="#bae6fd" />
            <path d="M8 46 Q24 20 42 36 Q50 42 56 38 V54 H8 Z" fill="#4ade80" stroke="#16a34a" strokeWidth="2" />
            <path d="M26 54 Q30 40 34 34" stroke="#fef08a" strokeWidth="4" fill="none" strokeLinecap="round" />
            <circle cx="48" cy="18" r="5" fill="#facc15" />
          </g>
        );
      case 'luna':
        return (
          <path d="M40 12 C25 14 16 26 18 39 C20 50 32 56 44 52 C34 50 28 42 28 32 C28 22 33 15 40 12 Z" fill="#fef08a" stroke="#eab308" strokeWidth="2.5" />
        );
      case 'nido':
        return (
          <g>
            <ellipse cx="26" cy="27" rx="5" ry="7" fill="#bae6fd" stroke="#38bdf8" strokeWidth="1.8" />
            <ellipse cx="38" cy="27" rx="5" ry="7" fill="#fde68a" stroke="#f59e0b" strokeWidth="1.8" />
            <path d="M12 32 C12 48 52 48 52 32 Z" fill="#92400e" stroke="#78350f" strokeWidth="2.5" />
            <path d="M16 37 Q32 42 48 37" fill="none" stroke="#b45309" strokeWidth="2.5" />
          </g>
        );
      case 'nube':
        return (
          <path d="M18 44 H48 C53 44 56 40 56 35 C56 30 52 27 47 27 C46 19 39 14 31 15 C24 16 19 21 19 28 C14 29 10 33 10 38 C10 42 13 44 18 44 Z" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2.5" />
        );
      case 'ola':
        return (
          <g>
            <path d="M8 46 C14 22 34 16 44 24 C48 28 44 35 38 32 C34 30 34 26 38 25 C28 24 22 34 26 42 H54 V48 H8 Z" fill="#0ea5e9" stroke="#0284c7" strokeWidth="2" />
            <path d="M14 48 Q24 44 34 48 Q44 52 54 48" fill="none" stroke="#bae6fd" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'pluma':
        return (
          <g>
            <path d="M16 50 C20 26 36 12 52 12 C50 28 38 42 20 48 Z" fill="#a855f7" stroke="#7e22ce" strokeWidth="2" />
            <line x1="14" y1="52" x2="46" y2="18" stroke="#f3e8ff" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );
      case 'sol':
        return (
          <g>
            <circle cx="32" cy="32" r="15" fill="#facc15" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="32"
                y1="7"
                x2="32"
                y2="13"
                stroke="#f59e0b"
                strokeWidth="4"
                strokeLinecap="round"
                transform={`rotate(${deg} 32 32)`}
              />
            ))}
          </g>
        );
      case 'trigo':
        return (
          <g>
            <line x1="32" y1="14" x2="32" y2="54" stroke="#ca8a04" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="25" cy="22" rx="6" ry="3.5" transform="rotate(30 25 22)" fill="#facc15" />
            <ellipse cx="39" cy="22" rx="6" ry="3.5" transform="rotate(-30 39 22)" fill="#facc15" />
            <ellipse cx="25" cy="32" rx="6" ry="3.5" transform="rotate(30 25 32)" fill="#fbbf24" />
            <ellipse cx="39" cy="32" rx="6" ry="3.5" transform="rotate(-30 39 32)" fill="#fbbf24" />
            <ellipse cx="32" cy="14" rx="4" ry="6" fill="#fde047" />
          </g>
        );
      case 'tulipan':
        return (
          <g>
            <line x1="32" y1="34" x2="32" y2="54" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" />
            <path d="M32 48 Q20 44 18 36 Q26 38 32 45 Z" fill="#22c55e" />
            <path d="M20 22 C20 34 25 38 32 38 C39 38 44 34 44 22 L38 14 L32 22 L26 14 Z" fill="#f43f5e" stroke="#be123c" strokeWidth="2" strokeLinejoin="round" />
          </g>
        );
      case 'volcan':
        return (
          <g>
            <polygon points="10,52 26,22 38,22 54,52" fill="#78350f" stroke="#451a03" strokeWidth="2" strokeLinejoin="round" />
            <path d="M26 22 Q32 30 38 22 L36 30 L32 26 L28 31 Z" fill="#f97316" />
            <circle cx="28" cy="14" r="5" fill="#cbd5e1" />
            <circle cx="36" cy="12" r="6" fill="#e2e8f0" />
            <path d="M32 20 Q32 12 36 10" stroke="#facc15" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        );

      // People & Body
      case 'brazo':
        return (
          <g>
            <path d="M14 44 C14 34 24 30 34 32 L42 20 C45 16 52 19 50 25 L43 40 C40 46 32 48 22 48 Z" fill="#fed7aa" stroke="#ea580c" strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="46" cy="21" r="6" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" />
          </g>
        );
      case 'chef':
        return (
          <g>
            <path d="M18 30 C12 28 12 18 20 18 C22 11 42 11 44 18 C52 18 52 28 46 30 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="2.2" />
            <rect x="19" y="30" width="26" height="10" rx="2" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="32" cy="48" r="7" fill="#fed7aa" />
          </g>
        );
      case 'dama':
        return (
          <g>
            <ellipse cx="32" cy="19" rx="18" ry="5" fill="#a855f7" />
            <path d="M22 19 C22 10 42 10 42 19 Z" fill="#9333ea" />
            <circle cx="32" cy="30" r="11" fill="#fed7aa" />
            <circle cx="28" cy="29" r="1.8" fill="#1e293b" />
            <circle cx="36" cy="29" r="1.8" fill="#1e293b" />
            <path d="M28 34 Q32 37 36 34" stroke="#e11d48" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M20 54 C20 42 44 42 44 54 Z" fill="#ec4899" />
          </g>
        );
      case 'dedo':
        return (
          <g>
            <rect x="26" y="12" width="12" height="36" rx="6" fill="#fed7aa" stroke="#ea580c" strokeWidth="2.2" />
            <rect x="28.5" y="15" width="7" height="8" rx="3" fill="#ffedd5" />
            <path d="M18 42 C18 52 46 52 46 42 Z" fill="#fdba74" />
          </g>
        );
      case 'mama':
        return (
          <g>
            <path d="M16 32 C16 14 48 14 48 32 V40 H16 Z" fill="#78350f" />
            <circle cx="32" cy="28" r="12" fill="#fed7aa" />
            <circle cx="28" cy="27" r="2" fill="#1e293b" />
            <circle cx="36" cy="27" r="2" fill="#1e293b" />
            <path d="M28 33 Q32 36 36 33" stroke="#e11d48" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <path d="M18 54 C18 42 46 42 46 54 Z" fill="#f472b6" />
            <path d="M48 18 C46 15 43 16 43 19 C43 22 48 25 48 25 C48 25 53 22 53 19 C53 16 50 15 48 18 Z" fill="#f43f5e" />
          </g>
        );
      case 'mano':
        return (
          <g>
            <rect x="20" y="28" width="24" height="24" rx="10" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" />
            <rect x="19" y="13" width="5.5" height="19" rx="2.8" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.8" />
            <rect x="26" y="10" width="5.5" height="21" rx="2.8" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.8" />
            <rect x="33" y="11" width="5.5" height="20" rx="2.8" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.8" />
            <rect x="40" y="16" width="5" height="17" rx="2.5" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.8" />
            <rect x="12" y="29" width="11" height="6" rx="3" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.8" transform="rotate(-24 17 32)" />
          </g>
        );
      case 'mimo':
        return (
          <g>
            <ellipse cx="32" cy="14" rx="14" ry="5" fill="#1e293b" />
            <circle cx="32" cy="27" r="12" fill="#ffffff" stroke="#334155" strokeWidth="2" />
            <circle cx="27" cy="26" r="2" fill="#0f172a" />
            <circle cx="37" cy="26" r="2" fill="#0f172a" />
            <path d="M27 32 Q32 36 37 32" stroke="#e11d48" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <path d="M18 54 C18 41 46 41 46 54 Z" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
            <line x1="22" y1="46" x2="42" y2="46" stroke="#1e293b" strokeWidth="3" />
            <line x1="20" y1="51" x2="44" y2="51" stroke="#1e293b" strokeWidth="3" />
          </g>
        );
      case 'muneca':
        return (
          <g>
            <circle cx="20" cy="20" r="6" fill="#92400e" />
            <circle cx="44" cy="20" r="6" fill="#92400e" />
            <circle cx="32" cy="23" r="11" fill="#fed7aa" />
            <circle cx="28" cy="22" r="1.8" fill="#1e293b" />
            <circle cx="36" cy="22" r="1.8" fill="#1e293b" />
            <path d="M28 27 Q32 30 36 27" fill="none" stroke="#e11d48" strokeWidth="2" strokeLinecap="round" />
            <path d="M22 34 H42 L48 54 H16 Z" fill="#f472b6" stroke="#db2777" strokeWidth="2" strokeLinejoin="round" />
          </g>
        );
      case 'nene':
        return (
          <g>
            <circle cx="32" cy="30" r="16" fill="#fed7aa" stroke="#fb923c" strokeWidth="2" />
            <path d="M28 14 C30 9 36 9 36 15" fill="none" stroke="#92400e" strokeWidth="3" strokeLinecap="round" />
            <circle cx="26" cy="29" r="2.2" fill="#1e293b" />
            <circle cx="38" cy="29" r="2.2" fill="#1e293b" />
            <circle cx="32" cy="37" r="4.5" fill="#38bdf8" />
          </g>
        );
      case 'papa':
        return (
          <g>
            <circle cx="32" cy="24" r="13" fill="#fed7aa" />
            <path d="M19 22 C20 11 44 11 45 22 Z" fill="#475569" />
            <circle cx="27" cy="23" r="2" fill="#1e293b" />
            <circle cx="37" cy="23" r="2" fill="#1e293b" />
            <path d="M26 29 Q32 33 38 29" fill="none" stroke="#7c2d12" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M18 54 C18 41 46 41 46 54 Z" fill="#3b82f6" />
          </g>
        );
      case 'pelo':
        return (
          <g>
            {/* Unmistakable flowing wavy hair locks with comb */}
            <path d="M16 14 C10 26 16 40 12 52 C22 46 28 34 26 14 Z" fill="#92400e" />
            <path d="M26 12 C22 28 30 42 24 54 C36 48 40 34 38 12 Z" fill="#b45309" />
            <path d="M36 14 C34 28 42 40 38 52 C48 46 52 30 46 14 Z" fill="#78350f" />
            <path d="M22 24 Q26 32 22 40 M34 22 Q38 32 34 42" stroke="#f59e0b" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <rect x="44" y="34" width="12" height="18" rx="3" fill="#ec4899" />
            <line x1="40" y1="38" x2="45" y2="38" stroke="#ec4899" strokeWidth="2" />
            <line x1="40" y1="43" x2="45" y2="43" stroke="#ec4899" strokeWidth="2" />
            <line x1="40" y1="48" x2="45" y2="48" stroke="#ec4899" strokeWidth="2" />
          </g>
        );
      case 'saludo':
        return (
          <g>
            <g transform="rotate(-12 32 36)">
              <rect x="22" y="28" width="22" height="22" rx="9" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" />
              <rect x="21" y="14" width="5" height="17" rx="2.5" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.6" />
              <rect x="28" y="11" width="5" height="19" rx="2.5" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.6" />
              <rect x="35" y="13" width="5" height="17" rx="2.5" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.6" />
            </g>
            <path d="M12 20 Q16 14 22 14" stroke="#38bdf8" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M46 18 Q52 22 54 28" stroke="#38bdf8" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'sirena':
        return (
          <g>
            <circle cx="32" cy="24" r="12" fill="#fed7aa" />
            <path d="M20 22 C22 10 42 10 44 22" fill="#f472b6" />
            <path d="M24 38 C24 48 34 54 46 52 C40 46 42 40 40 38 Z" fill="#14b8a6" />
          </g>
        );

      // Places
      case 'casa':
        return (
          <g>
            <rect x="15" y="28" width="34" height="26" rx="4" fill="#fef3c7" stroke="#fbbf24" strokeWidth="2" />
            <polygon points="10,30 32,11 54,30" fill="#f43f5e" />
            <rect x="27" y="38" width="10" height="16" rx="4" fill="#92400e" />
            <rect x="19" y="33" width="6" height="6" rx="1.5" fill="#38bdf8" />
          </g>
        );
      case 'faro':
        return (
          <g>
            <polygon points="24,52 28,22 36,22 40,52" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
            <rect x="26" y="30" width="12" height="6" fill="#ef4444" />
            <rect x="25" y="42" width="14" height="6" fill="#ef4444" />
            <rect x="26" y="15" width="12" height="8" rx="2" fill="#fde047" />
            <polygon points="24,15 40,15 32,8" fill="#ef4444" />
            <polygon points="38,19 56,12 56,26" fill="#fef08a" opacity="0.65" />
          </g>
        );
      case 'feria':
        return (
          <g>
            <circle cx="32" cy="28" r="18" fill="none" stroke="#ec4899" strokeWidth="3.5" />
            <line x1="32" y1="10" x2="32" y2="46" stroke="#f59e0b" strokeWidth="2" />
            <line x1="14" y1="28" x2="50" y2="28" stroke="#f59e0b" strokeWidth="2" />
            <polygon points="22,54 32,28 42,54" fill="none" stroke="#64748b" strokeWidth="3" strokeLinejoin="round" />
            <circle cx="32" cy="10" r="4" fill="#38bdf8" />
            <circle cx="50" cy="28" r="4" fill="#facc15" />
            <circle cx="14" cy="28" r="4" fill="#4ade80" />
          </g>
        );
      case 'piso':
        return (
          <g>
            <polygon points="10,36 32,20 54,36 32,52" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
            <polygon points="21,28 32,20 43,28 32,36" fill="#38bdf8" />
            <polygon points="21,44 32,36 43,44 32,52" fill="#38bdf8" />
            <polygon points="10,36 21,28 32,36 21,44" fill="#fde047" />
            <polygon points="32,36 43,28 54,36 43,44" fill="#fde047" />
          </g>
        );
      case 'sala':
        return (
          <g>
            <rect x="8" y="12" width="48" height="40" rx="8" fill="#fef3c7" stroke="#fbbf24" strokeWidth="2" />
            <rect x="14" y="29" width="30" height="13" rx="5" fill="#ec4899" />
            <rect x="12" y="34" width="6" height="10" rx="2.5" fill="#be185d" />
            <rect x="40" y="34" width="6" height="10" rx="2.5" fill="#be185d" />
            <line x1="50" y1="26" x2="50" y2="44" stroke="#78350f" strokeWidth="2.5" />
            <polygon points="45,26 55,26 53,18 47,18" fill="#facc15" />
            <ellipse cx="29" cy="48" rx="14" ry="3" fill="#38bdf8" />
          </g>
        );

      // Transport
      case 'bici':
        return (
          <g>
            <circle cx="18" cy="42" r="10" fill="none" stroke="#334155" strokeWidth="3.5" />
            <circle cx="46" cy="42" r="10" fill="none" stroke="#334155" strokeWidth="3.5" />
            <path d="M18 42 L30 26 H42 L46 42 M30 26 L34 42 H18" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="26" y1="22" x2="34" y2="22" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        );
      case 'moto':
        return (
          <g>
            <circle cx="17" cy="44" r="9" fill="#334155" />
            <circle cx="17" cy="44" r="4" fill="#cbd5e1" />
            <circle cx="47" cy="44" r="9" fill="#334155" />
            <circle cx="47" cy="44" r="4" fill="#cbd5e1" />
            <path d="M16 40 L26 26 H42 L48 38 H22 Z" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" strokeLinejoin="round" />
            <path d="M40 26 L45 18 H51" stroke="#334155" strokeWidth="3" fill="none" strokeLinecap="round" />
            <circle cx="51" cy="26" r="3" fill="#fde047" />
          </g>
        );
      case 'tren':
        return (
          <g>
            <rect x="14" y="24" width="36" height="20" rx="5" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" />
            <rect x="34" y="14" width="14" height="12" rx="3" fill="#3b82f6" />
            <rect x="18" y="16" width="7" height="9" rx="2" fill="#334155" />
            <circle cx="22" cy="46" r="5" fill="#1e293b" />
            <circle cx="42" cy="46" r="5" fill="#1e293b" />
          </g>
        );
      case 'vuelo':
        return (
          <g>
            <path d="M10 34 L48 22 C54 20 56 26 50 30 L18 42 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="2" />
            <polygon points="24,28 32,12 38,25" fill="#0ea5e9" />
            <polygon points="26,38 38,48 40,34" fill="#0284c7" />
            <circle cx="45" cy="25" r="2.5" fill="#ffffff" />
          </g>
        );

      // Everyday Objects & Concepts
      case 'almohada':
        return (
          <g>
            <rect x="10" y="18" width="44" height="28" rx="12" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2.5" />
            <circle cx="26" cy="30" r="3" fill="#fbbf24" />
            <circle cx="38" cy="34" r="2.5" fill="#f472b6" />
          </g>
        );
      case 'bota':
        return (
          <g>
            <path d="M22 12 H38 V36 L48 39 C52 40 52 50 47 50 H20 V12 Z" fill="#facc15" stroke="#ca8a04" strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="20" y="48" width="30" height="4" rx="2" fill="#92400e" />
          </g>
        );
      case 'brillo':
        return (
          <g>
            <path d="M32 8 L36 26 L54 30 L36 34 L32 52 L28 34 L10 30 L28 26 Z" fill="#fde047" stroke="#f59e0b" strokeWidth="2" />
            <path d="M16 12 L18 18 L24 20 L18 22 L16 28 L14 22 L8 20 L14 18 Z" fill="#38bdf8" />
          </g>
        );
      case 'brocha':
        return (
          <g>
            <rect x="27" y="10" width="10" height="18" rx="4" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
            <rect x="20" y="28" width="24" height="6" rx="2" fill="#94a3b8" />
            <rect x="20" y="34" width="24" height="18" rx="3" fill="#fef3c7" stroke="#ca8a04" strokeWidth="2" />
            <path d="M20 44 Q26 48 32 45 Q38 49 44 44 V52 H20 Z" fill="#0ea5e9" />
          </g>
        );
      case 'brujula':
        return (
          <g>
            <circle cx="32" cy="32" r="20" fill="#fef3c7" stroke="#d97706" strokeWidth="3.5" />
            <polygon points="32,16 37,32 32,34 27,32" fill="#ef4444" />
            <polygon points="32,48 37,32 32,30 27,32" fill="#3b82f6" />
            <circle cx="32" cy="32" r="3" fill="#1e293b" />
          </g>
        );
      case 'chaleco':
        return (
          <g>
            <path d="M18 14 H26 L32 24 L38 14 H46 L48 50 H16 Z" fill="#10b981" stroke="#047857" strokeWidth="2.2" strokeLinejoin="round" />
            <line x1="32" y1="24" x2="32" y2="50" stroke="#047857" strokeWidth="2" />
            <circle cx="32" cy="32" r="2" fill="#fef08a" />
            <circle cx="32" cy="40" r="2" fill="#fef08a" />
          </g>
        );
      case 'copa':
        return (
          <g>
            <path d="M18 14 H46 V24 C46 33 40 38 32 38 C24 38 18 33 18 24 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="2.5" />
            <line x1="32" y1="38" x2="32" y2="49" stroke="#d97706" strokeWidth="4.5" />
            <rect x="22" y="48" width="20" height="5" rx="2.5" fill="#d97706" />
          </g>
        );
      case 'corazon':
        return (
          <path d="M32 52 C14 40 10 28 14 20 C18 13 27 14 32 21 C37 14 46 13 50 20 C54 28 50 40 32 52 Z" fill="#f43f5e" stroke="#be123c" strokeWidth="2.5" />
        );
      case 'corona':
        return (
          <path d="M12 46 L10 22 L23 32 L32 14 L41 32 L54 22 L52 46 Z" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2.5" strokeLinejoin="round" />
        );
      case 'cuna':
        return (
          <g>
            <rect x="12" y="20" width="40" height="24" rx="4" fill="#fef3c7" stroke="#b45309" strokeWidth="3" />
            <line x1="20" y1="20" x2="20" y2="44" stroke="#b45309" strokeWidth="2.5" />
            <line x1="28" y1="20" x2="28" y2="44" stroke="#b45309" strokeWidth="2.5" />
            <line x1="36" y1="20" x2="36" y2="44" stroke="#b45309" strokeWidth="2.5" />
            <line x1="44" y1="20" x2="44" y2="44" stroke="#b45309" strokeWidth="2.5" />
            <path d="M10 48 Q32 56 54 48" stroke="#92400e" strokeWidth="4" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'dado':
        return (
          <g>
            <rect x="14" y="14" width="36" height="36" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="2.5" />
            <circle cx="24" cy="24" r="3" fill="#1e293b" />
            <circle cx="40" cy="24" r="3" fill="#1e293b" />
            <circle cx="32" cy="32" r="3" fill="#e11d48" />
            <circle cx="24" cy="40" r="3" fill="#1e293b" />
            <circle cx="40" cy="40" r="3" fill="#1e293b" />
          </g>
        );
      case 'diploma':
        return (
          <g transform="rotate(-18 32 32)">
            <rect x="12" y="24" width="40" height="16" rx="8" fill="#fef3c7" stroke="#d97706" strokeWidth="2.2" />
            <rect x="28" y="23" width="8" height="18" fill="#ef4444" />
            <polygon points="28,41 32,50 36,41" fill="#dc2626" />
          </g>
        );
      case 'ducha':
        return (
          <g>
            <path d="M16 14 H34 C40 14 42 18 42 24" fill="none" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
            <path d="M30 24 H54 L50 32 H34 Z" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
            <line x1="36" y1="37" x2="34" y2="48" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" strokeDasharray="3 4" />
            <line x1="42" y1="37" x2="42" y2="50" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" strokeDasharray="3 4" />
            <line x1="48" y1="37" x2="50" y2="48" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" strokeDasharray="3 4" />
          </g>
        );
      case 'fiesta':
        return (
          <g>
            <polygon points="32,10 14,50 50,50" fill="#a855f7" stroke="#7e22ce" strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="32" cy="10" r="4.5" fill="#facc15" />
            <circle cx="28" cy="34" r="3" fill="#fde047" />
            <circle cx="38" cy="40" r="3" fill="#38bdf8" />
            <circle cx="24" cy="44" r="2.5" fill="#f472b6" />
          </g>
        );
      case 'globo':
        return (
          <g>
            <ellipse cx="32" cy="26" rx="15" ry="18" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" />
            <ellipse cx="26" cy="20" rx="3.5" ry="6" fill="#fca5a5" opacity="0.7" />
            <polygon points="29,44 35,44 32,48" fill="#b91c1c" />
            <path d="M32 48 Q28 53 34 58" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
          </g>
        );
      case 'guitarra':
        return (
          <g transform="rotate(-30 32 32)">
            <rect x="29" y="8" width="6" height="22" rx="2" fill="#78350f" />
            <ellipse cx="32" cy="40" rx="14" ry="15" fill="#f59e0b" stroke="#92400e" strokeWidth="2.2" />
            <circle cx="32" cy="38" r="5" fill="#451a03" />
          </g>
        );
      case 'jarra':
        return (
          <g>
            <path d="M44 22 H50 C54 22 54 38 50 38 H44" fill="none" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
            <path d="M16 18 L20 14 H44 V46 C44 51 39 54 32 54 C25 54 20 51 20 46 V22 Z" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M22 32 H42 V46 C42 49 38 51 32 51 C26 51 22 49 22 46 Z" fill="#38bdf8" />
          </g>
        );
      case 'joya':
        return (
          <g>
            <polygon points="20,16 44,16 54,28 32,54 10,28" fill="#ec4899" stroke="#be185d" strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="20,16 44,16 38,28 26,28" fill="#fbcfe8" opacity="0.85" />
            <line x1="10" y1="28" x2="54" y2="28" stroke="#be185d" strokeWidth="1.8" />
          </g>
        );
      case 'juguete':
        return (
          <g>
            <rect x="12" y="34" width="19" height="19" rx="4" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" />
            <text x="21.5" y="48" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">A</text>
            <rect x="33" y="34" width="19" height="19" rx="4" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="2" />
            <text x="42.5" y="48" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">B</text>
            <rect x="22" y="14" width="20" height="19" rx="4" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
            <text x="32" y="28" textAnchor="middle" fontSize="12" fontWeight="800" fill="#78350f">C</text>
          </g>
        );
      case 'lana':
        return (
          <g>
            <circle cx="32" cy="34" r="18" fill="#a855f7" stroke="#7e22ce" strokeWidth="2.2" />
            <path d="M18 28 Q32 20 46 30 M16 38 Q32 30 48 40 M24 18 Q30 34 22 48" stroke="#e9d5ff" strokeWidth="2.4" fill="none" />
            <path d="M46 46 Q54 52 56 44" stroke="#7e22ce" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'lapiz':
        return (
          <g transform="rotate(-35 32 32)">
            <rect x="26" y="14" width="12" height="32" rx="2" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
            <rect x="26" y="10" width="12" height="7" rx="2" fill="#f472b6" />
            <polygon points="26,46 38,46 32,57" fill="#fed7aa" stroke="#ca8a04" strokeWidth="1.5" />
            <polygon points="30,53 34,53 32,57" fill="#1e293b" />
          </g>
        );
      case 'lata':
        return (
          <g>
            <rect x="18" y="14" width="28" height="38" rx="6" fill="#38bdf8" stroke="#0284c7" strokeWidth="2.5" />
            <ellipse cx="32" cy="14" rx="14" ry="4" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
            <rect x="20" y="26" width="24" height="12" fill="#fef08a" />
          </g>
        );
      case 'libro':
        return (
          <g>
            <path d="M10 18 Q21 14 32 20 Q43 14 54 18 V48 Q43 44 32 50 Q21 44 10 48 Z" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.5" strokeLinejoin="round" />
            <line x1="32" y1="20" x2="32" y2="50" stroke="#0369a1" strokeWidth="2.5" />
            <line x1="16" y1="28" x2="27" y2="30" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="37" y1="30" x2="48" y2="28" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );
      case 'lupa':
        return (
          <g>
            <line x1="40" y1="40" x2="53" y2="53" stroke="#92400e" strokeWidth="6" strokeLinecap="round" />
            <circle cx="28" cy="28" r="16" fill="#e0f2fe" stroke="#0284c7" strokeWidth="4" />
            <path d="M20 22 Q24 18 30 19" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'maleta':
        return (
          <g>
            <path d="M24 20 V14 H40 V20" fill="none" stroke="#92400e" strokeWidth="3.5" strokeLinecap="round" />
            <rect x="12" y="20" width="40" height="30" rx="6" fill="#0ea5e9" stroke="#0369a1" strokeWidth="2.5" />
            <line x1="22" y1="20" x2="22" y2="50" stroke="#fde047" strokeWidth="3.5" />
            <line x1="42" y1="20" x2="42" y2="50" stroke="#fde047" strokeWidth="3.5" />
          </g>
        );
      case 'mapa':
        return (
          <g>
            <polygon points="10,16 26,12 38,18 54,14 54,48 38,52 26,46 10,50" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
            <path d="M18 38 Q30 24 44 34" stroke="#ef4444" strokeWidth="3" fill="none" strokeDasharray="4 4" />
            <circle cx="44" cy="34" r="3.5" fill="#ef4444" />
          </g>
        );
      case 'mesa':
        return (
          <g>
            <rect x="10" y="22" width="44" height="10" rx="4" fill="#d97706" />
            <rect x="16" y="32" width="6" height="22" rx="2" fill="#92400e" />
            <rect x="42" y="32" width="6" height="22" rx="2" fill="#92400e" />
          </g>
        );
      case 'moneda':
        return (
          <g>
            <circle cx="32" cy="32" r="20" fill="#facc15" stroke="#b45309" strokeWidth="3" />
            <circle cx="32" cy="32" r="14" fill="none" stroke="#fde047" strokeWidth="2.2" />
            <text x="32" y="38" textAnchor="middle" fontSize="18" fontWeight="800" fill="#92400e">$</text>
          </g>
        );
      case 'mono_lazo':
        return (
          <g>
            <path d="M32 32 L12 18 C10 28 10 36 12 46 Z" fill="#f472b6" stroke="#db2777" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M32 32 L52 18 C54 28 54 36 52 46 Z" fill="#f472b6" stroke="#db2777" strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="32" cy="32" r="7" fill="#ec4899" stroke="#be185d" strokeWidth="2" />
          </g>
        );
      case 'nota':
        return (
          <g>
            <path d="M26 44 V18 L48 12 V38" fill="none" stroke="#7c3aed" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx="21" cy="45" rx="7" ry="5.5" fill="#8b5cf6" />
            <ellipse cx="43" cy="39" rx="7" ry="5.5" fill="#8b5cf6" />
          </g>
        );
      case 'nudo':
        return (
          <g>
            <path d="M10 38 C18 38 22 22 32 22 C42 22 46 38 54 38" fill="none" stroke="#d97706" strokeWidth="7" strokeLinecap="round" />
            <path d="M14 26 C22 26 26 42 32 42 C38 42 42 26 50 26" fill="none" stroke="#f59e0b" strokeWidth="7" strokeLinecap="round" />
            <circle cx="32" cy="32" r="7" fill="#b45309" stroke="#fef3c7" strokeWidth="2" />
          </g>
        );
      case 'pala':
        return (
          <g>
            <line x1="32" y1="14" x2="32" y2="34" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
            <rect x="24" y="10" width="16" height="6" rx="3" fill="#d97706" />
            <path d="M21 34 H43 V44 C43 51 38 54 32 54 C26 54 21 51 21 44 Z" fill="#64748b" stroke="#334155" strokeWidth="2" />
          </g>
        );
      case 'pelota':
        return (
          <g>
            <circle cx="32" cy="32" r="20" fill="#ffffff" stroke="#38bdf8" strokeWidth="3" />
            <path d="M20 16 Q32 32 20 48 M44 16 Q32 32 44 48" stroke="#f43f5e" strokeWidth="4" fill="none" />
          </g>
        );
      case 'peso':
        return (
          <g>
            <circle cx="32" cy="32" r="21" fill="#e2e8f0" stroke="#64748b" strokeWidth="3" />
            <circle cx="32" cy="32" r="14" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
            <text x="32" y="38" textAnchor="middle" fontSize="15" fontWeight="900" fill="#78350f">$1</text>
          </g>
        );
      case 'pipa':
        return (
          <g>
            {/* Playful soap bubble pipe */}
            <path d="M12 24 L36 36 C42 39 46 36 46 30 H34 V40 C34 46 44 48 48 40" fill="none" stroke="#92400e" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx="40" cy="30" rx="8" ry="4" fill="#b45309" />
            <circle cx="44" cy="18" r="6" fill="#bae6fd" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="52" cy="12" r="4" fill="#fbcfe8" stroke="#f472b6" strokeWidth="1.8" />
          </g>
        );
      case 'plato':
        return (
          <g>
            <circle cx="32" cy="32" r="21" fill="#ffffff" stroke="#94a3b8" strokeWidth="3" />
            <circle cx="32" cy="32" r="13" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
          </g>
        );
      case 'pliego':
        return (
          <g>
            <polygon points="14,12 40,12 50,22 50,52 14,52" fill="#ffffff" stroke="#64748b" strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points="40,12 40,22 50,22" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" strokeLinejoin="round" />
            <line x1="20" y1="28" x2="42" y2="28" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="20" y1="36" x2="42" y2="36" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );
      case 'pomo':
        return (
          <g>
            {/* Golden round doorknob on plate — unmistakable POMO */}
            <rect x="22" y="10" width="20" height="44" rx="10" fill="#cbd5e1" stroke="#64748b" strokeWidth="2.2" />
            <circle cx="32" cy="32" r="12" fill="#facc15" stroke="#b45309" strokeWidth="2.5" />
            <circle cx="28" cy="28" r="3.5" fill="#fef9c3" />
          </g>
        );
      case 'puerta':
        return (
          <g>
            <rect x="18" y="10" width="28" height="44" rx="4" fill="#b45309" stroke="#78350f" strokeWidth="2.5" />
            <rect x="23" y="16" width="18" height="12" rx="2" fill="#d97706" />
            <rect x="23" y="33" width="18" height="14" rx="2" fill="#d97706" />
            <circle cx="40" cy="32" r="3" fill="#fde047" />
          </g>
        );
      case 'quince':
        return (
          <g>
            <rect x="10" y="12" width="44" height="40" rx="12" fill="#ede9fe" stroke="#7c3aed" strokeWidth="3" />
            <text x="32" y="41" textAnchor="middle" fontSize="24" fontWeight="900" fill="#6d28d9">15</text>
          </g>
        );
      case 'reloj':
        return (
          <g>
            <circle cx="32" cy="32" r="20" fill="#ffffff" stroke="#3b82f6" strokeWidth="4" />
            <line x1="32" y1="32" x2="32" y2="20" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="32" y1="32" x2="42" y2="36" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
            <circle cx="32" cy="32" r="3" fill="#1e293b" />
          </g>
        );
      case 'rueda':
        return (
          <g>
            <circle cx="32" cy="32" r="20" fill="#334155" />
            <circle cx="32" cy="32" r="12" fill="#cbd5e1" />
            <circle cx="32" cy="32" r="5" fill="#475569" />
            <line x1="32" y1="20" x2="32" y2="44" stroke="#64748b" strokeWidth="2.5" />
            <line x1="20" y1="32" x2="44" y2="32" stroke="#64748b" strokeWidth="2.5" />
          </g>
        );
      case 'silla':
        return (
          <g>
            <rect x="20" y="12" width="24" height="18" rx="4" fill="#d97706" stroke="#92400e" strokeWidth="2" />
            <rect x="18" y="30" width="28" height="7" rx="3" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
            <line x1="22" y1="37" x2="22" y2="54" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
            <line x1="42" y1="37" x2="42" y2="54" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      case 'sueter':
        return (
          <g>
            <path d="M22 14 H42 L54 26 L46 34 L42 29 V50 H22 V29 L18 34 L10 26 Z" fill="#0ea5e9" stroke="#0369a1" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M24 34 H40" stroke="#bae6fd" strokeWidth="4" strokeLinecap="round" />
            <path d="M24 42 H40" stroke="#fde047" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'tapa':
        return (
          <g>
            <path d="M25 22 C25 14 39 14 39 22" fill="none" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
            <path d="M10 42 C12 24 52 24 54 42 Z" fill="#cbd5e1" stroke="#475569" strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="8" y="41" width="48" height="6" rx="3" fill="#94a3b8" />
          </g>
        );
      case 'taza':
        return (
          <g>
            <path d="M44 26 H49 C53 26 53 38 49 38 H44" fill="none" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
            <path d="M16 22 H44 V38 C44 46 38 50 30 50 C22 50 16 46 16 38 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="2.5" />
            <path d="M24 14 Q26 10 24 8 M34 14 Q36 10 34 8" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        );
      case 'tela':
        return (
          <g>
            <rect x="14" y="14" width="36" height="36" rx="5" fill="#f472b6" stroke="#db2777" strokeWidth="2.2" />
            <circle cx="24" cy="24" r="3" fill="#fef08a" />
            <circle cx="40" cy="24" r="3" fill="#fef08a" />
            <circle cx="32" cy="34" r="3" fill="#fef08a" />
            <circle cx="24" cy="42" r="3" fill="#fef08a" />
            <circle cx="40" cy="42" r="3" fill="#fef08a" />
          </g>
        );
      case 'traje':
        return (
          <g>
            <path d="M18 14 H46 L52 50 H12 Z" fill="#1e3a8a" stroke="#1e293b" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="24,14 40,14 32,32" fill="#ffffff" />
            <polygon points="28,20 36,20 32,26" fill="#ef4444" />
          </g>
        );
      case 'trompo':
        return (
          <g>
            <rect x="29" y="10" width="6" height="8" rx="2" fill="#92400e" />
            <path d="M16 20 H48 C48 34 39 46 32 52 C25 46 16 34 16 20 Z" fill="#f43f5e" stroke="#be123c" strokeWidth="2.2" />
            <path d="M19 28 H45" stroke="#fde047" strokeWidth="4" />
            <path d="M23 36 H41" stroke="#38bdf8" strokeWidth="3.5" />
            <line x1="32" y1="52" x2="32" y2="57" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'truco':
        return (
          <g>
            <rect x="20" y="18" width="24" height="26" rx="3" fill="#1e293b" />
            <rect x="20" y="36" width="24" height="5" fill="#ec4899" />
            <ellipse cx="32" cy="44" rx="20" ry="5" fill="#334155" />
            <line x1="42" y1="10" x2="54" y2="24" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="42" cy="10" r="3.5" fill="#fde047" />
          </g>
        );
      case 'uno':
        return (
          <g>
            <rect x="12" y="12" width="40" height="40" rx="12" fill="#fef08a" stroke="#eab308" strokeWidth="3" />
            <text x="32" y="42" textAnchor="middle" fontSize="28" fontWeight="900" fill="#b45309">1</text>
          </g>
        );
      case 'vela':
        return (
          <g>
            <rect x="23" y="26" width="18" height="28" rx="4" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.2" />
            <path d="M32 10 C38 17 38 23 32 25 C26 23 26 17 32 10 Z" fill="#f97316" />
            <path d="M32 15 C35 19 35 22 32 24 C29 22 29 19 32 15 Z" fill="#fde047" />
          </g>
        );
      case 'violin':
        return (
          <g transform="rotate(-24 32 32)">
            <rect x="29" y="8" width="6" height="18" rx="2" fill="#451a03" />
            <ellipse cx="32" cy="30" rx="11" ry="9" fill="#b45309" stroke="#78350f" strokeWidth="2" />
            <ellipse cx="32" cy="43" rx="14" ry="11" fill="#b45309" stroke="#78350f" strokeWidth="2" />
            <line x1="32" y1="12" x2="32" y2="48" stroke="#fde68a" strokeWidth="1.8" />
          </g>
        );
      case 'xilofono':
        return (
          <g>
            <rect x="10" y="16" width="8" height="34" rx="4" fill="#ef4444" />
            <rect x="21" y="19" width="8" height="29" rx="4" fill="#f97316" />
            <rect x="32" y="22" width="8" height="24" rx="4" fill="#eab308" />
            <rect x="43" y="25" width="8" height="19" rx="4" fill="#22c55e" />
            <rect x="52" y="28" width="6" height="14" rx="3" fill="#3b82f6" />
            <line x1="10" y1="32" x2="58" y2="35" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'yoyo':
        return (
          <g>
            <path d="M32 8 C40 12 40 20 32 24" fill="none" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="32" cy="38" r="16" fill="#ec4899" stroke="#be185d" strokeWidth="2.5" />
            <circle cx="32" cy="38" r="9" fill="#fbcfe8" />
            <circle cx="32" cy="38" r="3.5" fill="#ec4899" />
          </g>
        );
      case 'zapato':
        return (
          <g>
            <path d="M12 44 V26 H28 L38 34 H50 C54 34 54 44 50 44 Z" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="2.2" strokeLinejoin="round" />
            <line x1="28" y1="28" x2="33" y2="32" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="25" y1="31" x2="30" y2="35" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        );

      default:
        // NEVER return a silent yellow star! Explicit diagnostic tile if unregistered.
        return (
          <g data-missing-illustration={artKey}>
            <rect x="8" y="8" width="48" height="48" rx="12" fill="#fee2e2" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="4 4" />
            <text x="32" y="38" textAnchor="middle" fontSize="22" fontWeight="900" fill="#dc2626">?</text>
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
      data-art-key={artKey}
      data-art-valid={hasValidatedIllustration(artKey) ? 'true' : 'false'}
    >
      {render()}
    </svg>
  );
};
