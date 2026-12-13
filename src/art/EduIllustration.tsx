import React from 'react';

interface Props {
  artKey: string;
  size?: number;
  className?: string;
}

/**
 * Original soft 2.5D storybook SVG illustrations for educational areas,
 * alphabet entries, syllable words, and interactive story scenes.
 * Avoids relying on platform emojis as primary art.
 */
export const EduIllustration: React.FC<Props> = ({ artKey, size = 56, className = '' }) => {
  const render = () => {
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
            <circle cx="32" cy="32" r="24" fill="#ffffff" opacity="0.92" />
            <rect x="27" y="16" width="10" height="32" rx="5" fill="#ea580c" />
            <rect x="16" y="27" width="32" height="10" rx="5" fill="#ea580c" />
          </g>
        );
      case 'restas':
        return (
          <g>
            <circle cx="32" cy="32" r="24" fill="#ffffff" opacity="0.92" />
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
            <circle cx="29" cy="33" r="6" fill="#6366f1" opacity="0.25" />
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

      // Alphabet & Vocabulary Original Illustrations
      case 'abeja':
        return (
          <g>
            <ellipse cx="26" cy="22" rx="8" ry="6" fill="#e0f2fe" />
            <ellipse cx="38" cy="22" rx="8" ry="6" fill="#e0f2fe" />
            <ellipse cx="32" cy="36" rx="18" ry="13" fill="#facc15" />
            <rect x="26" y="24" width="5" height="24" fill="#334155" />
            <rect x="36" y="25" width="5" height="22" fill="#334155" />
            <circle cx="20" cy="34" r="2.5" fill="#1e293b" />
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
      case 'casa':
        return (
          <g>
            <rect x="15" y="28" width="34" height="26" rx="4" fill="#fef3c7" stroke="#fbbf24" strokeWidth="2" />
            <polygon points="10,30 32,11 54,30" fill="#f43f5e" />
            <rect x="27" y="38" width="10" height="16" rx="4" fill="#92400e" />
            <rect x="19" y="33" width="6" height="6" rx="1.5" fill="#38bdf8" />
          </g>
        );
      case 'delfin':
        return (
          <g>
            <path d="M12 40 C16 20 34 14 48 24 C52 27 56 30 56 32 C50 34 46 33 42 36 C36 42 26 42 20 46 L12 48 Z" fill="#38bdf8" />
            <path d="M29 22 L35 12 L38 22 Z" fill="#0284c7" />
            <circle cx="44" cy="27" r="2.2" fill="#0f172a" />
          </g>
        );
      case 'elefante':
        return (
          <g>
            <ellipse cx="18" cy="32" rx="10" ry="13" fill="#94a3b8" />
            <ellipse cx="46" cy="32" rx="10" ry="13" fill="#94a3b8" />
            <circle cx="32" cy="32" r="16" fill="#cbd5e1" />
            <path d="M32 36 C32 48 36 54 44 50" stroke="#94a3b8" strokeWidth="7" fill="none" strokeLinecap="round" />
            <circle cx="26" cy="29" r="2.4" fill="#1e293b" />
            <circle cx="38" cy="29" r="2.4" fill="#1e293b" />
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
      case 'gato':
        return (
          <g>
            <polygon points="16,28 20,12 31,22" fill="#fb923c" />
            <polygon points="48,28 44,12 33,22" fill="#fb923c" />
            <circle cx="32" cy="35" r="17" fill="#fdba74" />
            <circle cx="26" cy="33" r="2.6" fill="#1e293b" />
            <circle cx="38" cy="33" r="2.6" fill="#1e293b" />
            <polygon points="29,38 35,38 32,41" fill="#f43f5e" />
            <path d="M12 36 L21 37 M43 37 L52 36" stroke="#78350f" strokeWidth="1.8" strokeLinecap="round" />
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
      case 'iguana':
      case 'sapo':
      case 'dino':
        return (
          <g>
            <circle cx="23" cy="22" r="7" fill="#4ade80" />
            <circle cx="41" cy="22" r="7" fill="#4ade80" />
            <ellipse cx="32" cy="37" rx="19" ry="14" fill="#22c55e" />
            <circle cx="23" cy="22" r="3" fill="#0f172a" />
            <circle cx="41" cy="22" r="3" fill="#0f172a" />
            <path d="M23 39 Q32 46 41 39" stroke="#064e3b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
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
      case 'oso':
        return (
          <g>
            <circle cx="17" cy="23" r="9" fill={artKey === 'koala' ? '#94a3b8' : '#b45309'} />
            <circle cx="47" cy="23" r="9" fill={artKey === 'koala' ? '#94a3b8' : '#b45309'} />
            <circle cx="32" cy="35" r="18" fill={artKey === 'koala' ? '#cbd5e1' : '#d97706'} />
            <circle cx="25" cy="32" r="2.6" fill="#0f172a" />
            <circle cx="39" cy="32" r="2.6" fill="#0f172a" />
            <ellipse cx="32" cy="38" rx="4.5" ry="5.5" fill="#1e293b" />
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
      case 'naranja':
      case 'tomate':
      case 'melon':
      case 'limon': {
        const fill =
          artKey === 'tomate' ? '#ef4444' : artKey === 'melon' ? '#a3e635' : artKey === 'limon' ? '#fde047' : '#fb923c';
        return (
          <g>
            <circle cx="32" cy="36" r="18" fill={fill} />
            <ellipse cx="35" cy="15" rx="7" ry="4" transform="rotate(-25 35 15)" fill="#22c55e" />
            <ellipse cx="25" cy="30" rx="3" ry="6" fill="#ffffff" opacity="0.4" />
          </g>
        );
      }
      case 'pato':
      case 'pollo':
      case 'nandu':
      case 'paloma':
      case 'buho':
        return (
          <g>
            <ellipse cx="32" cy="40" rx="16" ry="13" fill={artKey === 'paloma' ? '#e2e8f0' : artKey === 'buho' ? '#a78bfa' : '#fde047'} />
            <circle cx="32" cy="24" r="12" fill={artKey === 'paloma' ? '#f8fafc' : artKey === 'buho' ? '#c084fc' : '#facc15'} />
            <circle cx="28" cy="22" r="2.2" fill="#1e293b" />
            <circle cx="36" cy="22" r="2.2" fill="#1e293b" />
            <polygon points="28,26 36,26 32,31" fill="#f97316" />
          </g>
        );
      case 'perro':
      case 'lobo':
        return (
          <g>
            <ellipse cx="15" cy="34" rx="7" ry="13" fill={artKey === 'lobo' ? '#64748b' : '#92400e'} />
            <ellipse cx="49" cy="34" rx="7" ry="13" fill={artKey === 'lobo' ? '#64748b' : '#92400e'} />
            <circle cx="32" cy="34" r="17" fill={artKey === 'lobo' ? '#94a3b8' : '#d97706'} />
            <circle cx="26" cy="31" r="2.6" fill="#0f172a" />
            <circle cx="38" cy="31" r="2.6" fill="#0f172a" />
            <ellipse cx="32" cy="38" rx="4" ry="3" fill="#1e293b" />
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
      case 'luna':
        return (
          <path d="M40 12 C25 14 16 26 18 39 C20 50 32 56 44 52 C34 50 28 42 28 32 C28 22 33 15 40 12 Z" fill="#fef08a" stroke="#eab308" strokeWidth="2.5" />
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
      case 'mesa':
        return (
          <g>
            <rect x="10" y="22" width="44" height="10" rx="4" fill="#d97706" />
            <rect x="16" y="32" width="6" height="22" rx="2" fill="#92400e" />
            <rect x="42" y="32" width="6" height="22" rx="2" fill="#92400e" />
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
      case 'pelota':
        return (
          <g>
            <circle cx="32" cy="32" r="20" fill="#ffffff" stroke="#38bdf8" strokeWidth="3" />
            <path d="M20 16 Q32 32 20 48 M44 16 Q32 32 44 48" stroke="#f43f5e" strokeWidth="4" fill="none" />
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
      case 'miel':
        return (
          <g>
            <rect x="17" y="22" width="30" height="30" rx="10" fill="#f59e0b" stroke="#fbbf24" strokeWidth="2" />
            <rect x="20" y="14" width="24" height="8" rx="4" fill="#92400e" />
            <ellipse cx="32" cy="36" rx="8" ry="6" fill="#fef08a" />
          </g>
        );
      case 'pina':
        return (
          <g>
            <path d="M32 8 L24 22 H40 Z" fill="#22c55e" />
            <ellipse cx="32" cy="38" rx="14" ry="16" fill="#facc15" stroke="#d97706" strokeWidth="2" />
          </g>
        );
      case 'zapato':
        return (
          <path d="M14 44 V26 H28 L38 34 H50 C54 34 54 44 50 44 Z" fill="#3b82f6" stroke="#93c5fd" strokeWidth="2" strokeLinejoin="round" />
        );
      case 'nube':
        return (
          <path d="M18 44 H48 C53 44 56 40 56 35 C56 30 52 27 47 27 C46 19 39 14 31 15 C24 16 19 21 19 28 C14 29 10 33 10 38 C10 42 13 44 18 44 Z" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="2.5" />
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
      case 'corona':
        return (
          <path d="M12 46 L10 22 L23 32 L32 14 L41 32 L54 22 L52 46 Z" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2.5" strokeLinejoin="round" />
        );
      case 'sirena':
        return (
          <g>
            <circle cx="32" cy="24" r="12" fill="#fed7aa" />
            <path d="M20 22 C22 10 42 10 44 22" fill="#f472b6" />
            <path d="M24 38 C24 48 34 54 46 52 C40 46 42 40 40 38 Z" fill="#14b8a6" />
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
      case 'puerta':
        return (
          <g>
            <rect x="18" y="10" width="28" height="44" rx="4" fill="#b45309" stroke="#78350f" strokeWidth="2.5" />
            <rect x="23" y="16" width="18" height="12" rx="2" fill="#d97706" />
            <rect x="23" y="33" width="18" height="14" rx="2" fill="#d97706" />
            <circle cx="40" cy="32" r="3" fill="#fde047" />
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
      case 'lapiz':
        return (
          <g transform="rotate(-35 32 32)">
            <rect x="26" y="14" width="12" height="32" rx="2" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
            <rect x="26" y="10" width="12" height="7" rx="2" fill="#f472b6" />
            <polygon points="26,46 38,46 32,57" fill="#fed7aa" stroke="#ca8a04" strokeWidth="1.5" />
            <polygon points="30,53 34,53 32,57" fill="#1e293b" />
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
      case 'taza':
        return (
          <g>
            <path d="M44 26 H49 C53 26 53 38 49 38 H44" fill="none" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
            <path d="M16 22 H44 V38 C44 46 38 50 30 50 C22 50 16 46 16 38 Z" fill="#38bdf8" stroke="#0284c7" strokeWidth="2.5" />
            <path d="M24 14 Q26 10 24 8 M34 14 Q36 10 34 8" fill="none" stroke="#94a3b8" strokeWidth="2.2" strokeLinecap="round" />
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
      case 'nido':
        return (
          <g>
            <ellipse cx="26" cy="27" rx="5" ry="7" fill="#bae6fd" stroke="#38bdf8" strokeWidth="1.8" />
            <ellipse cx="38" cy="27" rx="5" ry="7" fill="#fde68a" stroke="#f59e0b" strokeWidth="1.8" />
            <path d="M12 32 C12 48 52 48 52 32 Z" fill="#92400e" stroke="#78350f" strokeWidth="2.5" />
            <path d="M16 37 Q32 42 48 37" fill="none" stroke="#b45309" strokeWidth="2.5" />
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
      case 'dedo':
        return (
          <g>
            <rect x="26" y="12" width="12" height="36" rx="6" fill="#fed7aa" stroke="#ea580c" strokeWidth="2.2" />
            <rect x="28.5" y="15" width="7" height="8" rx="3" fill="#ffedd5" />
            <path d="M18 42 C18 52 46 52 46 42 Z" fill="#fdba74" />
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
      case 'globo':
        return (
          <g>
            <ellipse cx="32" cy="26" rx="15" ry="18" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" />
            <ellipse cx="26" cy="20" rx="3.5" ry="6" fill="#fca5a5" opacity="0.7" />
            <polygon points="29,44 35,44 32,48" fill="#b91c1c" />
            <path d="M32 48 Q28 53 34 58" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
          </g>
        );
      case 'foca':
        return (
          <g>
            <ellipse cx="32" cy="36" rx="18" ry="13" fill="#94a3b8" />
            <circle cx="32" cy="24" r="10" fill="#cbd5e1" />
            <circle cx="28" cy="22" r="2" fill="#0f172a" />
            <circle cx="36" cy="22" r="2" fill="#0f172a" />
            <ellipse cx="32" cy="27" rx="3.5" ry="2.5" fill="#1e293b" />
            <circle cx="48" cy="18" r="5" fill="#f43f5e" />
          </g>
        );
      case 'fuego':
        return (
          <g>
            <path d="M32 10 C42 22 48 30 46 42 C44 50 38 54 32 54 C24 54 18 48 18 40 C18 30 24 22 32 10 Z" fill="#f97316" />
            <path d="M32 24 C38 32 40 38 38 45 C37 49 35 51 32 51 C28 51 25 48 25 43 C25 37 28 31 32 24 Z" fill="#facc15" />
          </g>
        );
      case 'bici':
        return (
          <g>
            <circle cx="18" cy="42" r="10" fill="none" stroke="#334155" strokeWidth="3.5" />
            <circle cx="46" cy="42" r="10" fill="none" stroke="#334155" strokeWidth="3.5" />
            <path d="M18 42 L30 26 H42 L46 42 M30 26 L34 42 H18" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="26" y1="22" x2="34" y2="22" stroke="#1e293b" strokeWidth="3.5" strokeLinecap="round" />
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
      case 'ola':
        return (
          <g>
            <path d="M8 46 C14 22 34 16 44 24 C48 28 44 35 38 32 C34 30 34 26 38 25 C28 24 22 34 26 42 H54 V48 H8 Z" fill="#0ea5e9" stroke="#0284c7" strokeWidth="2" />
            <path d="M14 48 Q24 44 34 48 Q44 52 54 48" fill="none" stroke="#bae6fd" strokeWidth="3" strokeLinecap="round" />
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
      case 'libro':
        return (
          <g>
            <path d="M10 18 Q21 14 32 20 Q43 14 54 18 V48 Q43 44 32 50 Q21 44 10 48 Z" fill="#38bdf8" stroke="#0369a1" strokeWidth="2.5" strokeLinejoin="round" />
            <line x1="32" y1="20" x2="32" y2="50" stroke="#0369a1" strokeWidth="2.5" />
            <line x1="16" y1="28" x2="27" y2="30" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="37" y1="30" x2="48" y2="28" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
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
      case 'plato':
        return (
          <g>
            <circle cx="32" cy="32" r="21" fill="#ffffff" stroke="#94a3b8" strokeWidth="3" />
            <circle cx="32" cy="32" r="13" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="2" />
          </g>
        );
      case 'pluma':
        return (
          <g>
            <path d="M16 50 C20 26 36 12 52 12 C50 28 38 42 20 48 Z" fill="#a855f7" stroke="#7e22ce" strokeWidth="2" />
            <line x1="14" y1="52" x2="46" y2="18" stroke="#f3e8ff" strokeWidth="2.5" strokeLinecap="round" />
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
      case 'corazon':
        return (
          <path d="M32 52 C14 40 10 28 14 20 C18 13 27 14 32 21 C37 14 46 13 50 20 C54 28 50 40 32 52 Z" fill="#f43f5e" stroke="#be123c" strokeWidth="2.5" />
        );
      case 'pala':
        return (
          <g>
            <line x1="32" y1="14" x2="32" y2="34" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
            <rect x="24" y="10" width="16" height="6" rx="3" fill="#d97706" />
            <path d="M21 34 H43 V44 C43 51 38 54 32 54 C26 54 21 51 21 44 Z" fill="#64748b" stroke="#334155" strokeWidth="2" />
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
      case 'pepino':
        return (
          <g transform="rotate(-25 32 32)">
            <rect x="12" y="23" width="40" height="18" rx="9" fill="#22c55e" stroke="#15803d" strokeWidth="2.5" />
            <circle cx="22" cy="29" r="1.5" fill="#15803d" />
            <circle cx="32" cy="34" r="1.5" fill="#15803d" />
            <circle cx="42" cy="29" r="1.5" fill="#15803d" />
          </g>
        );
      case 'banana':
        return (
          <path d="M16 42 C24 46 42 38 48 18 C51 28 46 46 28 50 C20 52 14 48 16 42 Z" fill="#facc15" stroke="#ca8a04" strokeWidth="2.5" strokeLinejoin="round" />
        );
      case 'estrella':
      default:
        return (
          <g>
            <path d="M32 10 L38.5 24 L54 26 L42.5 36.5 L45.5 52 L32 44.5 L18.5 52 L21.5 36.5 L10 26 L25.5 24 Z" fill="#fbbf24" stroke="#fde047" strokeWidth="2.5" strokeLinejoin="round" />
            <circle cx="28" cy="30" r="2.2" fill="#78350f" />
            <circle cx="36" cy="30" r="2.2" fill="#78350f" />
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
      {render()}
    </svg>
  );
};
