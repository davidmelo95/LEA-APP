import { ALL_SYLLABLES, ACTIVE_WORDS, numberToSpanish } from './curriculum';
import { PROMOTED_ES_MX_WORD_IDS } from './vocabularyPolicy';

export interface TracePoint {
  x: number; // normalized 0..100
  y: number; // normalized 0..100
}

export type TraceCategory =
  | 'trazos'
  | 'figuras'
  | 'vocales'
  | 'numeros'
  | 'letras'
  | 'silabas'
  | 'palabras';

export interface TraceGuide {
  id: string;
  label: string;
  spokenText: string;
  clipFile?: string;
  category: TraceCategory;
  difficulty: 1 | 2 | 3 | 4 | 5;
  strokes: TracePoint[][];
}

/**
 * Helper to lay out multi-character syllable/word traces cleanly side-by-side in 0..100 coordinates.
 */
function combineLetterStrokes(letterStrokes: TracePoint[][][], tight=false): TracePoint[][] {
  const count = letterStrokes.length;
  if(tight){
    // Optical spacing by actual ink bounds, including the naturally narrow digit 1.
    const boxes=letterStrokes.map(strokes=>{const xs=strokes.flat().map(p=>p.x);return {strokes,min:Math.min(...xs),width:Math.max(...xs)-Math.min(...xs)};});
    const scale=.70,gap=7,total=boxes.reduce((n,b)=>n+b.width*scale,0)+gap*(boxes.length-1);
    let left=(100-total)/2;
    return boxes.flatMap(b=>{const x=left;left+=b.width*scale+gap;return b.strokes.map(stroke=>stroke.map(p=>({x:x+(p.x-b.min)*scale,y:12+p.y*.76})));});
  }
  const padding = 6;
  const gap = 4;
  const slotW = (100 - padding * 2 - gap * (count - 1)) / count;
  const out: TracePoint[][] = [];

  letterStrokes.forEach((strokes, idx) => {
    const offsetX = padding + idx * (slotW + gap);
    strokes.forEach((s) => {
      out.push(
        s.map((pt) => ({
          x: Math.round(offsetX + (pt.x/100) * slotW),
          y: Math.round(12 + (pt.y / 100) * 76),
        })),
      );
    });
  });
  return out;
}

const S_A: TracePoint[][] = [
  [{ x: 50, y: 16 }, { x: 36, y: 50 }, { x: 22, y: 84 }],
  [{ x: 50, y: 16 }, { x: 64, y: 50 }, { x: 78, y: 84 }],
  [{ x: 32, y: 58 }, { x: 50, y: 58 }, { x: 68, y: 58 }],
];
const S_O: TracePoint[][] = [
  [
    { x: 50, y: 18 }, { x: 74, y: 30 }, { x: 78, y: 50 }, { x: 74, y: 70 },
    { x: 50, y: 82 }, { x: 26, y: 70 }, { x: 22, y: 50 }, { x: 26, y: 30 }, { x: 50, y: 18 },
  ],
];
const S_S: TracePoint[][] = [
  [{ x: 68, y: 24 }, { x: 46, y: 18 }, { x: 30, y: 30 }, { x: 48, y: 48 }, { x: 70, y: 64 }, { x: 54, y: 82 }, { x: 28, y: 76 }],
];
const S_L: TracePoint[][] = [
  [{ x: 32, y: 18 }, { x: 32, y: 52 }, { x: 32, y: 82 }, { x: 72, y: 82 }],
];
const S_M: TracePoint[][] = [
  [{ x: 20, y: 82 }, { x: 20, y: 20 }],
  [{ x: 20, y: 20 }, { x: 50, y: 56 }, { x: 80, y: 20 }],
  [{ x: 80, y: 20 }, { x: 80, y: 82 }],
];
const S_P: TracePoint[][] = [
  [{ x: 32, y: 18 }, { x: 32, y: 52 }, { x: 32, y: 84 }],
  [{ x: 32, y: 18 }, { x: 62, y: 20 }, { x: 72, y: 34 }, { x: 62, y: 50 }, { x: 32, y: 50 }],
];
const S_U: TracePoint[][] = [
  [{ x: 26, y: 20 }, { x: 26, y: 58 }, { x: 36, y: 78 }, { x: 50, y: 82 }, { x: 64, y: 78 }, { x: 74, y: 58 }, { x: 74, y: 20 }],
];
const S_N: TracePoint[][] = [
  [{ x: 26, y: 82 }, { x: 26, y: 20 }],
  [{ x: 26, y: 20 }, { x: 50, y: 52 }, { x: 74, y: 82 }],
  [{ x: 74, y: 82 }, { x: 74, y: 20 }],
];

/**
 * 65 guided writing activities covering:
 * - Pre-writing motor strokes (6)
 * - Geometric shapes (5)
 * - Uppercase & lowercase vowels (10)
 * - All digits 0-9 (10)
 * - All 27 Spanish letters including Ñ (27)
 * - Syllables (4) & Simple words (3)
 */
const BASE_TRACE_GUIDES: TraceGuide[] = [
  // ---- 1. PRE-WRITING MOTOR STROKES (6) ----
  {
    id: 'linea_horizontal',
    label: '—',
    spokenText: 'Traza una línea recta de izquierda a derecha',
    category: 'trazos',
    difficulty: 1,
    strokes: [[{ x: 16, y: 50 }, { x: 38, y: 50 }, { x: 62, y: 50 }, { x: 84, y: 50 }]],
  },
  {
    id: 'linea_vertical',
    label: '|',
    spokenText: 'Traza una línea de arriba hacia abajo',
    category: 'trazos',
    difficulty: 1,
    strokes: [[{ x: 50, y: 16 }, { x: 50, y: 40 }, { x: 50, y: 62 }, { x: 50, y: 84 }]],
  },
  {
    id: 'linea_diagonal',
    label: '╱',
    spokenText: 'Traza una línea inclinada hacia arriba',
    category: 'trazos',
    difficulty: 1,
    strokes: [[{ x: 20, y: 80 }, { x: 40, y: 60 }, { x: 60, y: 40 }, { x: 80, y: 20 }]],
  },
  {
    id: 'ola',
    label: '∿',
    spokenText: 'Sigue las olas suaves con tu dedo',
    category: 'trazos',
    difficulty: 1,
    strokes: [[{ x: 14, y: 55 }, { x: 28, y: 30 }, { x: 46, y: 70 }, { x: 66, y: 30 }, { x: 86, y: 55 }]],
  },
  {
    id: 'zigzag',
    label: '⚡',
    spokenText: 'Sigue el camino en zigzag',
    category: 'trazos',
    difficulty: 1,
    strokes: [[{ x: 16, y: 70 }, { x: 35, y: 28 }, { x: 52, y: 72 }, { x: 70, y: 28 }, { x: 86, y: 70 }]],
  },
  {
    id: 'espiral',
    label: '🌀',
    spokenText: 'Traza una espiral mágica hacia adentro',
    category: 'trazos',
    difficulty: 2,
    strokes: [[
      { x: 50, y: 16 }, { x: 80, y: 30 }, { x: 82, y: 64 }, { x: 54, y: 84 },
      { x: 24, y: 70 }, { x: 26, y: 36 }, { x: 52, y: 32 }, { x: 64, y: 52 }, { x: 48, y: 58 },
    ]],
  },

  // ---- 2. GEOMETRIC SHAPES (5) ----
  {
    id: 'circulo',
    label: '○',
    spokenText: 'Traza un círculo grande y suave',
    category: 'figuras',
    difficulty: 1,
    strokes: S_O,
  },
  {
    id: 'cuadrado',
    label: '□',
    spokenText: 'Traza un cuadrado con cuatro lados iguales',
    category: 'figuras',
    difficulty: 1,
    strokes: [[{ x: 24, y: 24 }, { x: 76, y: 24 }, { x: 76, y: 76 }, { x: 24, y: 76 }, { x: 24, y: 24 }]],
  },
  {
    id: 'triangulo',
    label: '△',
    spokenText: 'Traza un triángulo con tres puntas',
    category: 'figuras',
    difficulty: 1,
    strokes: [[{ x: 50, y: 18 }, { x: 80, y: 78 }, { x: 20, y: 78 }, { x: 50, y: 18 }]],
  },
  {
    id: 'rombo',
    label: '◇',
    spokenText: 'Traza un rombo brillante',
    category: 'figuras',
    difficulty: 2,
    strokes: [[{ x: 50, y: 16 }, { x: 80, y: 50 }, { x: 50, y: 84 }, { x: 20, y: 50 }, { x: 50, y: 16 }]],
  },
  {
    id: 'estrella_forma',
    label: '☆',
    spokenText: 'Traza una estrella mágica',
    category: 'figuras',
    difficulty: 2,
    strokes: [[
      { x: 50, y: 14 }, { x: 62, y: 40 }, { x: 86, y: 44 }, { x: 68, y: 62 },
      { x: 74, y: 86 }, { x: 50, y: 74 }, { x: 26, y: 86 }, { x: 32, y: 62 },
      { x: 14, y: 44 }, { x: 38, y: 40 }, { x: 50, y: 14 },
    ]],
  },

  // ---- 3. VOWELS UPPER & LOWER (10) ----
  { id: 'vocal_A', label: 'A', spokenText: 'Traza la vocal A mayúscula de Abeja', clipFile: 'abc_a.mp3', category: 'vocales', difficulty: 2, strokes: S_A },
  {
    id: 'vocal_E', label: 'E', spokenText: 'Traza la vocal E mayúscula de Elefante', clipFile: 'abc_e.mp3', category: 'vocales', difficulty: 2,
    strokes: [
      [{ x: 30, y: 18 }, { x: 30, y: 50 }, { x: 30, y: 82 }],
      [{ x: 30, y: 18 }, { x: 54, y: 18 }, { x: 74, y: 18 }],
      [{ x: 30, y: 50 }, { x: 52, y: 50 }, { x: 66, y: 50 }],
      [{ x: 30, y: 82 }, { x: 54, y: 82 }, { x: 74, y: 82 }],
    ],
  },
  {
    id: 'vocal_I', label: 'I', spokenText: 'Traza la vocal I mayúscula de Iguana', clipFile: 'abc_i.mp3', category: 'vocales', difficulty: 2,
    strokes: [
      [{ x: 50, y: 18 }, { x: 50, y: 50 }, { x: 50, y: 82 }],
      [{ x: 34, y: 18 }, { x: 50, y: 18 }, { x: 66, y: 18 }],
      [{ x: 34, y: 82 }, { x: 50, y: 82 }, { x: 66, y: 82 }],
    ],
  },
  { id: 'vocal_O', label: 'O', spokenText: 'Traza la vocal O mayúscula de Oso', clipFile: 'abc_o.mp3', category: 'vocales', difficulty: 2, strokes: S_O },
  { id: 'vocal_U', label: 'U', spokenText: 'Traza la vocal U mayúscula de Uva', clipFile: 'abc_u.mp3', category: 'vocales', difficulty: 2, strokes: S_U },
  {
    id: 'vocal_a', label: 'a', spokenText: 'Traza la vocal a minúscula', clipFile: 'abc_a.mp3', category: 'vocales', difficulty: 2,
    strokes: [
      [{ x: 66, y: 42 }, { x: 50, y: 34 }, { x: 32, y: 46 }, { x: 32, y: 68 }, { x: 50, y: 78 }, { x: 66, y: 66 }],
      [{ x: 66, y: 38 }, { x: 66, y: 60 }, { x: 68, y: 78 }],
    ],
  },
  {
    id: 'vocal_e', label: 'e', spokenText: 'Traza la vocal e minúscula', clipFile: 'abc_e.mp3', category: 'vocales', difficulty: 2,
    strokes: [[{ x: 32, y: 56 }, { x: 70, y: 56 }, { x: 66, y: 38 }, { x: 46, y: 34 }, { x: 30, y: 52 }, { x: 36, y: 74 }, { x: 66, y: 76 }]],
  },
  {
    id: 'vocal_i', label: 'i', spokenText: 'Traza la vocal i minúscula con su puntito', clipFile: 'abc_i.mp3', category: 'vocales', difficulty: 2,
    strokes: [
      [{ x: 50, y: 40 }, { x: 50, y: 60 }, { x: 50, y: 80 }],
      [{ x: 48, y: 24 }, { x: 52, y: 24 }],
    ],
  },
  {
    id: 'vocal_o', label: 'o', spokenText: 'Traza la vocal o minúscula', clipFile: 'abc_o.mp3', category: 'vocales', difficulty: 2,
    strokes: [[{ x: 50, y: 34 }, { x: 68, y: 46 }, { x: 68, y: 68 }, { x: 50, y: 78 }, { x: 32, y: 68 }, { x: 32, y: 46 }, { x: 50, y: 34 }]],
  },
  {
    id: 'vocal_u', label: 'u', spokenText: 'Traza la vocal u minúscula', clipFile: 'abc_u.mp3', category: 'vocales', difficulty: 2,
    strokes: [
      [{ x: 32, y: 38 }, { x: 32, y: 66 }, { x: 48, y: 78 }, { x: 66, y: 68 }],
      [{ x: 66, y: 38 }, { x: 66, y: 60 }, { x: 68, y: 78 }],
    ],
  },

  // ---- 4. ALL DIGITS 0..9 (10) ----
  { id: 'num_0', label: '0', spokenText: 'Traza el número cero', clipFile: 'num_0.mp3', category: 'numeros', difficulty: 2, strokes: S_O },
  {
    id: 'num_1', label: '1', spokenText: 'Traza el número uno', clipFile: 'num_1.mp3', category: 'numeros', difficulty: 2,
    strokes: [[{ x: 36, y: 32 }, { x: 52, y: 18 }, { x: 52, y: 52 }, { x: 52, y: 84 }]],
  },
  {
    id: 'num_2', label: '2', spokenText: 'Traza el número dos', clipFile: 'num_2.mp3', category: 'numeros', difficulty: 2,
    strokes: [[{ x: 28, y: 32 }, { x: 44, y: 18 }, { x: 66, y: 24 }, { x: 70, y: 40 }, { x: 48, y: 62 }, { x: 28, y: 82 }, { x: 74, y: 82 }]],
  },
  {
    id: 'num_3', label: '3', spokenText: 'Traza el número tres', clipFile: 'num_3.mp3', category: 'numeros', difficulty: 3,
    strokes: [[{ x: 30, y: 24 }, { x: 54, y: 18 }, { x: 70, y: 30 }, { x: 52, y: 48 }, { x: 72, y: 66 }, { x: 54, y: 82 }, { x: 28, y: 76 }]],
  },
  {
    id: 'num_4', label: '4', spokenText: 'Traza el número cuatro', clipFile: 'num_4.mp3', category: 'numeros', difficulty: 3,
    strokes: [
      [{ x: 60, y: 18 }, { x: 36, y: 56 }, { x: 74, y: 56 }],
      [{ x: 60, y: 18 }, { x: 60, y: 54 }, { x: 60, y: 84 }],
    ],
  },
  {
    id: 'num_5', label: '5', spokenText: 'Traza el número cinco', clipFile: 'num_5.mp3', category: 'numeros', difficulty: 3,
    strokes: [[{ x: 70, y: 20 }, { x: 34, y: 20 }, { x: 32, y: 46 }, { x: 56, y: 46 }, { x: 72, y: 62 }, { x: 58, y: 82 }, { x: 30, y: 78 }]],
  },
  {
    id: 'num_6', label: '6', spokenText: 'Traza el número seis', clipFile: 'num_6.mp3', category: 'numeros', difficulty: 3,
    strokes: [[{ x: 66, y: 20 }, { x: 42, y: 26 }, { x: 30, y: 52 }, { x: 34, y: 76 }, { x: 56, y: 82 }, { x: 72, y: 66 }, { x: 56, y: 50 }, { x: 34, y: 56 }]],
  },
  {
    id: 'num_7', label: '7', spokenText: 'Traza el número siete', clipFile: 'num_7.mp3', category: 'numeros', difficulty: 3,
    strokes: [[{ x: 26, y: 20 }, { x: 52, y: 20 }, { x: 74, y: 20 }, { x: 56, y: 52 }, { x: 40, y: 84 }]],
  },
  {
    id: 'num_8', label: '8', spokenText: 'Traza el número ocho', clipFile: 'num_8.mp3', category: 'numeros', difficulty: 4,
    strokes: [[
      { x: 50, y: 18 }, { x: 32, y: 28 }, { x: 40, y: 46 }, { x: 66, y: 60 },
      { x: 54, y: 82 }, { x: 32, y: 72 }, { x: 42, y: 50 }, { x: 66, y: 34 }, { x: 50, y: 18 },
    ]],
  },
  {
    id: 'num_9', label: '9', spokenText: 'Traza el número nueve', clipFile: 'num_9.mp3', category: 'numeros', difficulty: 4,
    strokes: [
      [{ x: 68, y: 36 }, { x: 52, y: 18 }, { x: 30, y: 32 }, { x: 38, y: 52 }, { x: 64, y: 48 }],
      [{ x: 68, y: 34 }, { x: 64, y: 60 }, { x: 54, y: 84 }],
    ],
  },

  // ---- 5. ALL 27 SPANISH LETTERS INCLUDING Ñ ----
  { id: 'letra_A', label: 'A', spokenText: 'Traza la letra A de Abeja', clipFile: 'abc_a.mp3', category: 'letras', difficulty: 2, strokes: S_A },
  {
    id: 'letra_B', label: 'B', spokenText: 'Traza la letra B de Ballena', clipFile: 'abc_b.mp3', category: 'letras', difficulty: 3,
    strokes: [
      [{ x: 30, y: 18 }, { x: 30, y: 50 }, { x: 30, y: 82 }],
      [{ x: 30, y: 18 }, { x: 62, y: 22 }, { x: 66, y: 36 }, { x: 56, y: 48 }, { x: 30, y: 48 }],
      [{ x: 30, y: 48 }, { x: 66, y: 54 }, { x: 70, y: 68 }, { x: 58, y: 82 }, { x: 30, y: 82 }],
    ],
  },
  {
    id: 'letra_C', label: 'C', spokenText: 'Traza la letra C de Casa', clipFile: 'abc_c.mp3', category: 'letras', difficulty: 3,
    strokes: [[{ x: 72, y: 26 }, { x: 50, y: 18 }, { x: 28, y: 34 }, { x: 26, y: 58 }, { x: 46, y: 82 }, { x: 72, y: 74 }]],
  },
  {
    id: 'letra_D', label: 'D', spokenText: 'Traza la letra D de Delfín', clipFile: 'abc_d.mp3', category: 'letras', difficulty: 3,
    strokes: [
      [{ x: 30, y: 18 }, { x: 30, y: 50 }, { x: 30, y: 82 }],
      [{ x: 30, y: 18 }, { x: 60, y: 22 }, { x: 76, y: 50 }, { x: 60, y: 78 }, { x: 30, y: 82 }],
    ],
  },
  {
    id: 'letra_E', label: 'E', spokenText: 'Traza la letra E de Elefante', clipFile: 'abc_e.mp3', category: 'letras', difficulty: 2,
    strokes: [
      [{ x: 30, y: 18 }, { x: 30, y: 50 }, { x: 30, y: 82 }],
      [{ x: 30, y: 18 }, { x: 72, y: 18 }],
      [{ x: 30, y: 50 }, { x: 64, y: 50 }],
      [{ x: 30, y: 82 }, { x: 72, y: 82 }],
    ],
  },
  {
    id: 'letra_F', label: 'F', spokenText: 'Traza la letra F de Foca', clipFile: 'abc_f.mp3', category: 'letras', difficulty: 3,
    strokes: [
      [{ x: 32, y: 18 }, { x: 32, y: 50 }, { x: 32, y: 84 }],
      [{ x: 32, y: 18 }, { x: 72, y: 18 }],
      [{ x: 32, y: 50 }, { x: 64, y: 50 }],
    ],
  },
  {
    id: 'letra_G', label: 'G', spokenText: 'Traza la letra G de Gato', clipFile: 'abc_g.mp3', category: 'letras', difficulty: 4,
    strokes: [[{ x: 72, y: 26 }, { x: 50, y: 18 }, { x: 26, y: 36 }, { x: 26, y: 64 }, { x: 48, y: 82 }, { x: 74, y: 72 }, { x: 74, y: 52 }, { x: 52, y: 52 }]],
  },
  {
    id: 'letra_H', label: 'H', spokenText: 'Traza la letra H de Helado', clipFile: 'abc_h.mp3', category: 'letras', difficulty: 3,
    strokes: [
      [{ x: 28, y: 18 }, { x: 28, y: 50 }, { x: 28, y: 82 }],
      [{ x: 72, y: 18 }, { x: 72, y: 50 }, { x: 72, y: 82 }],
      [{ x: 28, y: 50 }, { x: 50, y: 50 }, { x: 72, y: 50 }],
    ],
  },
  {
    id: 'letra_I', label: 'I', spokenText: 'Traza la letra I de Iguana', clipFile: 'abc_i.mp3', category: 'letras', difficulty: 2,
    strokes: [
      [{ x: 50, y: 18 }, { x: 50, y: 50 }, { x: 50, y: 82 }],
      [{ x: 34, y: 18 }, { x: 66, y: 18 }],
      [{ x: 34, y: 82 }, { x: 66, y: 82 }],
    ],
  },
  {
    id: 'letra_J', label: 'J', spokenText: 'Traza la letra J de Jirafa', clipFile: 'abc_j.mp3', category: 'letras', difficulty: 3,
    strokes: [
      [{ x: 32, y: 18 }, { x: 68, y: 18 }],
      [{ x: 58, y: 18 }, { x: 58, y: 64 }, { x: 46, y: 82 }, { x: 28, y: 74 }],
    ],
  },
  {
    id: 'letra_K', label: 'K', spokenText: 'Traza la letra K de Koala', clipFile: 'abc_k.mp3', category: 'letras', difficulty: 4,
    strokes: [
      [{ x: 30, y: 18 }, { x: 30, y: 50 }, { x: 30, y: 82 }],
      [{ x: 72, y: 18 }, { x: 50, y: 36 }, { x: 30, y: 52 }],
      [{ x: 38, y: 46 }, { x: 56, y: 64 }, { x: 74, y: 82 }],
    ],
  },
  { id: 'letra_L', label: 'L', spokenText: 'Traza la letra L de León', clipFile: 'abc_l.mp3', category: 'letras', difficulty: 3, strokes: S_L },
  { id: 'letra_M', label: 'M', spokenText: 'Traza la letra M de Mono', clipFile: 'abc_m.mp3', category: 'letras', difficulty: 3, strokes: S_M },
  { id: 'letra_N', label: 'N', spokenText: 'Traza la letra N de Nube', clipFile: 'abc_n.mp3', category: 'letras', difficulty: 3, strokes: S_N },
  {
    id: 'letra_NN', label: 'Ñ', spokenText: 'Traza la letra Ñ de Ñandú con su virgulilla', clipFile: 'abc_nn.mp3', category: 'letras', difficulty: 4,
    strokes: [
      [{ x: 26, y: 84 }, { x: 26, y: 32 }],
      [{ x: 26, y: 32 }, { x: 50, y: 58 }, { x: 74, y: 84 }],
      [{ x: 74, y: 84 }, { x: 74, y: 32 }],
      [{ x: 30, y: 20 }, { x: 44, y: 14 }, { x: 58, y: 22 }, { x: 72, y: 16 }],
    ],
  },
  { id: 'letra_O', label: 'O', spokenText: 'Traza la letra O de Oso', clipFile: 'abc_o.mp3', category: 'letras', difficulty: 2, strokes: S_O },
  { id: 'letra_P', label: 'P', spokenText: 'Traza la letra P de Perro', clipFile: 'abc_p.mp3', category: 'letras', difficulty: 3, strokes: S_P },
  {
    id: 'letra_Q', label: 'Q', spokenText: 'Traza la letra Q de Queso', clipFile: 'abc_q.mp3', category: 'letras', difficulty: 4,
    strokes: [
      ...S_O,
      [{ x: 56, y: 66 }, { x: 70, y: 78 }, { x: 82, y: 86 }],
    ],
  },
  {
    id: 'letra_R', label: 'R', spokenText: 'Traza la letra R de Ratón', clipFile: 'abc_r.mp3', category: 'letras', difficulty: 3,
    strokes: [
      [{ x: 30, y: 18 }, { x: 30, y: 50 }, { x: 30, y: 82 }],
      [{ x: 30, y: 18 }, { x: 62, y: 20 }, { x: 70, y: 34 }, { x: 60, y: 48 }, { x: 30, y: 48 }],
      [{ x: 48, y: 48 }, { x: 62, y: 66 }, { x: 74, y: 82 }],
    ],
  },
  { id: 'letra_S', label: 'S', spokenText: 'Traza la letra S de Sol', clipFile: 'abc_s.mp3', category: 'letras', difficulty: 3, strokes: S_S },
  {
    id: 'letra_T', label: 'T', spokenText: 'Traza la letra T de Tigre', clipFile: 'abc_t.mp3', category: 'letras', difficulty: 3,
    strokes: [
      [{ x: 22, y: 20 }, { x: 50, y: 20 }, { x: 78, y: 20 }],
      [{ x: 50, y: 20 }, { x: 50, y: 52 }, { x: 50, y: 84 }],
    ],
  },
  { id: 'letra_U', label: 'U', spokenText: 'Traza la letra U de Uva', clipFile: 'abc_u.mp3', category: 'letras', difficulty: 2, strokes: S_U },
  {
    id: 'letra_V', label: 'V', spokenText: 'Traza la letra V de Vaca', clipFile: 'abc_v.mp3', category: 'letras', difficulty: 3,
    strokes: [[{ x: 24, y: 20 }, { x: 38, y: 54 }, { x: 50, y: 82 }, { x: 64, y: 54 }, { x: 76, y: 20 }]],
  },
  {
    id: 'letra_W', label: 'W', spokenText: 'Traza la letra W de Wafle', clipFile: 'abc_w.mp3', category: 'letras', difficulty: 4,
    strokes: [[{ x: 14, y: 20 }, { x: 28, y: 82 }, { x: 50, y: 44 }, { x: 72, y: 82 }, { x: 86, y: 20 }]],
  },
  {
    id: 'letra_X', label: 'X', spokenText: 'Traza la letra X de Xilófono', clipFile: 'abc_x.mp3', category: 'letras', difficulty: 4,
    strokes: [
      [{ x: 24, y: 20 }, { x: 50, y: 50 }, { x: 76, y: 82 }],
      [{ x: 76, y: 20 }, { x: 50, y: 50 }, { x: 24, y: 82 }],
    ],
  },
  {
    id: 'letra_Y', label: 'Y', spokenText: 'Traza la letra Y de Yoyo', clipFile: 'abc_y_v2.mp3', category: 'letras', difficulty: 4,
    strokes: [
      [{ x: 24, y: 20 }, { x: 50, y: 52 }],
      [{ x: 76, y: 20 }, { x: 50, y: 52 }],
      [{ x: 50, y: 52 }, { x: 50, y: 84 }],
    ],
  },
  {
    id: 'letra_Z', label: 'Z', spokenText: 'Traza la letra Z de Zorro', clipFile: 'abc_z.mp3', category: 'letras', difficulty: 4,
    strokes: [[{ x: 24, y: 22 }, { x: 76, y: 22 }, { x: 50, y: 52 }, { x: 24, y: 82 }, { x: 76, y: 82 }]],
  },

  // ---- 6. SYLLABLES (4) ----
  { id: 'sil_MA', label: 'MA', spokenText: 'Traza la sílaba ma', clipFile: 'sil_ma.mp3', category: 'silabas', difficulty: 4, strokes: combineLetterStrokes([S_M, S_A]) },
  { id: 'sil_PA', label: 'PA', spokenText: 'Traza la sílaba pa', clipFile: 'sil_pa.mp3', category: 'silabas', difficulty: 4, strokes: combineLetterStrokes([S_P, S_A]) },
  { id: 'sil_SA', label: 'SA', spokenText: 'Traza la sílaba sa', clipFile: 'sil_sa.mp3', category: 'silabas', difficulty: 4, strokes: combineLetterStrokes([S_S, S_A]) },
  { id: 'sil_LA', label: 'LA', spokenText: 'Traza la sílaba la', clipFile: 'sil_la.mp3', category: 'silabas', difficulty: 4, strokes: combineLetterStrokes([S_L, S_A]) },

  // ---- 7. SIMPLE WORDS (3) ----
  { id: 'pal_OSO', label: 'OSO', spokenText: 'Traza la palabra oso', clipFile: 'word_oso.mp3', category: 'palabras', difficulty: 5, strokes: combineLetterStrokes([S_O, S_S, S_O]) },
  { id: 'pal_SOL', label: 'SOL', spokenText: 'Traza la palabra sol', clipFile: 'word_sol.mp3', category: 'palabras', difficulty: 5, strokes: combineLetterStrokes([S_S, S_O, S_L]) },
  { id: 'pal_LUNA', label: 'LUNA', spokenText: 'Traza la palabra luna', clipFile: 'word_luna.mp3', category: 'palabras', difficulty: 5, strokes: combineLetterStrokes([S_L, S_U, S_N, S_A]) },
];

/** Compose real uppercase stroke guides, retaining all original IDs and paths. */
const letterGuides=new Map(BASE_TRACE_GUIDES.filter(g=>g.category==='letras').map(g=>[g.label,g.strokes]));
const existingIds=new Set(BASE_TRACE_GUIDES.map(g=>g.id));
function buildTextTrace(label:string):TracePoint[][]|undefined{
  const chars=Array.from(label.toUpperCase());
  const strokes=chars.map(c=>letterGuides.get(c.replace(/[ÁÉÍÓÚ]/g,v=>v.normalize('NFD')[0])));
  if(strokes.some(s=>!s))return undefined;
  // Add the written accent to the corresponding character instead of silently removing it.
  const complete=strokes.map((s,i)=>/[ÁÉÍÓÚ]/.test(chars[i])?[...s!,[{x:50,y:12},{x:62,y:3}]]:s!);
  return combineLetterStrokes(complete);
}
const addedSyllables:TraceGuide[]=ALL_SYLLABLES.flatMap(s=>{
  const label=s.syllable.toUpperCase(),id='sil_'+label;
  if(existingIds.has(id))return [];
  const strokes=buildTextTrace(label);
  return strokes?[{id,label,spokenText:'Traza la sílaba '+s.syllable,category:'silabas',difficulty:s.tier<=2?3:4,strokes}]:[];
});
const addedWords:TraceGuide[]=ACTIVE_WORDS.filter(w=>w.word.length<=5&&w.word.length>=2&&!PROMOTED_ES_MX_WORD_IDS.has(w.id)).flatMap(w=>{
  const label=w.word.toUpperCase(),id='pal_'+label;
  if(existingIds.has(id))return [];
  const strokes=buildTextTrace(label);
  return strokes?[{id,label,spokenText:'Traza la palabra '+w.word.toLowerCase(),category:'palabras',difficulty:label.length<=3?4:5,strokes}]:[];
});
const digits=new Map(BASE_TRACE_GUIDES.filter(g=>g.category==='numeros').map(g=>[g.label,g.strokes]));
export const TWO_DIGIT_GUIDES:TraceGuide[]=Array.from({length:90},(_,i)=>{
 const n=i+10,label=String(n);
 return {id:'num_'+n,label,spokenText:numberToSpanish(n),clipFile:'num_'+n+'.mp3',category:'numeros',difficulty:n<=20?2:n<=39?3:n<=69?4:5,strokes:combineLetterStrokes(Array.from(label,c=>digits.get(c)!),true)};
});
export const TRACE_GUIDES:TraceGuide[]=[...BASE_TRACE_GUIDES,...TWO_DIGIT_GUIDES,...new Map([...addedSyllables,...addedWords].map(g=>[g.id,g])).values()];

/**
 * Tolerant coverage evaluator for young children (4-8 years).
 * Checks how many guide checkpoints are within `tolerance` normalized units of drawn points.
 */
export function evaluateTraceCoverage(
  guide: TraceGuide,
  drawnPoints: TracePoint[],
  tolerance = 14,
): { coverage: number; passed: boolean } {
  const checkpoints = guide.strokes.flat();
  if (checkpoints.length === 0) return { coverage: 1, passed: true };
  if (drawnPoints.length < 4) return { coverage: 0, passed: false };

  let covered = 0;
  for (const cp of checkpoints) {
    const hit = drawnPoints.some(
      (pt) => Math.hypot(pt.x - cp.x, pt.y - cp.y) <= tolerance,
    );
    if (hit) covered++;
  }
  const coverage = covered / checkpoints.length;
  return {
    coverage,
    passed: coverage >= 0.7,
  };
}


/** Ordered, densely sampled checkpoints: a child must follow every stroke to its end. */
export function sampleTraceStroke(stroke: TracePoint[], spacing = 5): TracePoint[] {
  if (!stroke.length) return [];
  const points = [stroke[0]];
  for (let i = 1; i < stroke.length; i++) {
    const a = stroke[i - 1], b = stroke[i];
    const n = Math.max(1, Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/spacing));
    for(let j=1;j<=n;j++) points.push({x:a.x+(b.x-a.x)*j/n,y:a.y+(b.y-a.y)*j/n});
  }
  return points;
}
export function advanceTraceCheckpoint(points: TracePoint[], index: number, finger: TracePoint, tolerance = 9): number {
  // Never jump ahead to unrelated portions of the shape.
  if(index >= points.length) return index;
  if(Math.hypot(points[index].x-finger.x,points[index].y-finger.y)>tolerance) return index;
  return index+1;
}

/** Whole syllables, words and two-digit numbers are always visible together.
 * Scale the vertical extent to keep multi-character glyphs legible, not stretched. */
export function tracePracticePages(guide:TraceGuide):{label:string;strokes:TracePoint[][]}[]{
 const count=Array.from(guide.label).length;
 if(count<2||!['palabras','silabas','numeros'].includes(guide.category))return [{label:guide.label,strokes:guide.strokes}];
 const yScale=count<=2?.92:count===3?.78:count===4?.61:.52;
 return [{label:guide.label,strokes:guide.strokes.map(s=>s.map(p=>({x:p.x,y:50+(p.y-50)*yScale})))}];
}
/** Progress is monotonic across lifts, short pauses, and pointer cancellation.
 *  Checkpoints are sequential; a single tap cannot finish a long path.
 *  A tighter final tolerance prevents a nearby crossing from finishing a loop. */
export function advancePracticeSegment(points:TracePoint[],index:number,from:TracePoint,to:TracePoint,tolerance=10):number{
  if(index>=points.length)return index;
  const steps=Math.max(1,Math.ceil(Math.hypot(to.x-from.x,to.y-from.y)/1.25));
  let next=index;
  for(let i=0;i<=steps&&next<points.length;i++){
    const p={x:from.x+(to.x-from.x)*i/steps,y:from.y+(to.y-from.y)*i/steps};
    const goal=points[next],radius=next===points.length-1?Math.min(7,tolerance):tolerance;
    if(Math.hypot(goal.x-p.x,goal.y-p.y)<=radius)next++;
  }
  return next;
}
