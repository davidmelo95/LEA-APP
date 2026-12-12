export interface TracePoint {
  x: number; // normalized 0..100
  y: number; // normalized 0..100
}

export interface TraceGuide {
  id: string;
  label: string;
  spokenText: string;
  clipFile?: string;
  category: 'trazos' | 'vocales' | 'numeros' | 'letras';
  difficulty: 1 | 2 | 3 | 4 | 5;
  strokes: TracePoint[][];
}

export const TRACE_GUIDES: TraceGuide[] = [
  // Pre-writing motor strokes (Level 1)
  {
    id: 'linea_horizontal',
    label: '—',
    spokenText: 'Traza una línea recta de izquierda a derecha',
    category: 'trazos',
    difficulty: 1,
    strokes: [
      [
        { x: 18, y: 50 },
        { x: 38, y: 50 },
        { x: 60, y: 50 },
        { x: 82, y: 50 },
      ],
    ],
  },
  {
    id: 'linea_vertical',
    label: '|',
    spokenText: 'Traza una línea de arriba hacia abajo',
    category: 'trazos',
    difficulty: 1,
    strokes: [
      [
        { x: 50, y: 18 },
        { x: 50, y: 40 },
        { x: 50, y: 62 },
        { x: 50, y: 84 },
      ],
    ],
  },
  {
    id: 'ola',
    label: '∿',
    spokenText: 'Sigue las olas suaves con tu dedo',
    category: 'trazos',
    difficulty: 1,
    strokes: [
      [
        { x: 14, y: 55 },
        { x: 28, y: 30 },
        { x: 46, y: 70 },
        { x: 66, y: 30 },
        { x: 86, y: 55 },
      ],
    ],
  },
  {
    id: 'zigzag',
    label: '⚡',
    spokenText: 'Sigue el camino en zigzag',
    category: 'trazos',
    difficulty: 1,
    strokes: [
      [
        { x: 16, y: 70 },
        { x: 35, y: 28 },
        { x: 52, y: 72 },
        { x: 70, y: 28 },
        { x: 86, y: 70 },
      ],
    ],
  },
  {
    id: 'circulo',
    label: '○',
    spokenText: 'Traza un círculo grande y suave',
    category: 'trazos',
    difficulty: 1,
    strokes: [
      [
        { x: 50, y: 18 },
        { x: 75, y: 28 },
        { x: 82, y: 50 },
        { x: 72, y: 74 },
        { x: 50, y: 82 },
        { x: 26, y: 74 },
        { x: 18, y: 50 },
        { x: 28, y: 26 },
        { x: 50, y: 18 },
      ],
    ],
  },

  // Vowels (Level 2)
  {
    id: 'vocal_A',
    label: 'A',
    spokenText: 'Traza la letra A de Abeja',
    clipFile: 'abc_a.mp3',
    category: 'vocales',
    difficulty: 2,
    strokes: [
      [{ x: 50, y: 16 }, { x: 38, y: 50 }, { x: 24, y: 84 }],
      [{ x: 50, y: 16 }, { x: 62, y: 50 }, { x: 76, y: 84 }],
      [{ x: 34, y: 58 }, { x: 50, y: 58 }, { x: 66, y: 58 }],
    ],
  },
  {
    id: 'vocal_E',
    label: 'E',
    spokenText: 'Traza la letra E de Elefante',
    clipFile: 'abc_e.mp3',
    category: 'vocales',
    difficulty: 2,
    strokes: [
      [{ x: 30, y: 18 }, { x: 30, y: 50 }, { x: 30, y: 82 }],
      [{ x: 30, y: 18 }, { x: 54, y: 18 }, { x: 74, y: 18 }],
      [{ x: 30, y: 50 }, { x: 52, y: 50 }, { x: 66, y: 50 }],
      [{ x: 30, y: 82 }, { x: 54, y: 82 }, { x: 74, y: 82 }],
    ],
  },
  {
    id: 'vocal_I',
    label: 'I',
    spokenText: 'Traza la letra I de Iguana',
    clipFile: 'abc_i.mp3',
    category: 'vocales',
    difficulty: 2,
    strokes: [
      [{ x: 50, y: 18 }, { x: 50, y: 50 }, { x: 50, y: 82 }],
      [{ x: 34, y: 18 }, { x: 50, y: 18 }, { x: 66, y: 18 }],
      [{ x: 34, y: 82 }, { x: 50, y: 82 }, { x: 66, y: 82 }],
    ],
  },
  {
    id: 'vocal_O',
    label: 'O',
    spokenText: 'Traza la letra O de Oso',
    clipFile: 'abc_o.mp3',
    category: 'vocales',
    difficulty: 2,
    strokes: [
      [
        { x: 50, y: 18 },
        { x: 74, y: 30 },
        { x: 78, y: 50 },
        { x: 74, y: 70 },
        { x: 50, y: 82 },
        { x: 26, y: 70 },
        { x: 22, y: 50 },
        { x: 26, y: 30 },
        { x: 50, y: 18 },
      ],
    ],
  },
  {
    id: 'vocal_U',
    label: 'U',
    spokenText: 'Traza la letra U de Uva',
    clipFile: 'abc_u.mp3',
    category: 'vocales',
    difficulty: 2,
    strokes: [
      [
        { x: 28, y: 20 },
        { x: 28, y: 58 },
        { x: 36, y: 78 },
        { x: 50, y: 82 },
        { x: 64, y: 78 },
        { x: 72, y: 58 },
        { x: 72, y: 20 },
      ],
    ],
  },

  // Numbers 1..9 (Level 2-3)
  {
    id: 'num_1',
    label: '1',
    spokenText: 'Traza el número uno',
    clipFile: 'num_1.mp3',
    category: 'numeros',
    difficulty: 2,
    strokes: [
      [{ x: 36, y: 32 }, { x: 52, y: 18 }, { x: 52, y: 52 }, { x: 52, y: 84 }],
    ],
  },
  {
    id: 'num_2',
    label: '2',
    spokenText: 'Traza el número dos',
    clipFile: 'num_2.mp3',
    category: 'numeros',
    difficulty: 2,
    strokes: [
      [
        { x: 28, y: 32 },
        { x: 44, y: 18 },
        { x: 66, y: 24 },
        { x: 70, y: 40 },
        { x: 48, y: 62 },
        { x: 28, y: 82 },
        { x: 74, y: 82 },
      ],
    ],
  },
  {
    id: 'num_3',
    label: '3',
    spokenText: 'Traza el número tres',
    clipFile: 'num_3.mp3',
    category: 'numeros',
    difficulty: 3,
    strokes: [
      [
        { x: 30, y: 24 },
        { x: 54, y: 18 },
        { x: 70, y: 30 },
        { x: 52, y: 48 },
        { x: 72, y: 66 },
        { x: 54, y: 82 },
        { x: 28, y: 76 },
      ],
    ],
  },
  {
    id: 'num_4',
    label: '4',
    spokenText: 'Traza el número cuatro',
    clipFile: 'num_4.mp3',
    category: 'numeros',
    difficulty: 3,
    strokes: [
      [{ x: 60, y: 18 }, { x: 36, y: 56 }, { x: 74, y: 56 }],
      [{ x: 60, y: 18 }, { x: 60, y: 54 }, { x: 60, y: 84 }],
    ],
  },
  {
    id: 'num_5',
    label: '5',
    spokenText: 'Traza el número cinco',
    clipFile: 'num_5.mp3',
    category: 'numeros',
    difficulty: 3,
    strokes: [
      [{ x: 70, y: 20 }, { x: 34, y: 20 }, { x: 32, y: 46 }, { x: 56, y: 46 }, { x: 72, y: 62 }, { x: 58, y: 82 }, { x: 30, y: 78 }],
    ],
  },

  // Key Consonants (Level 3-4)
  {
    id: 'letra_M',
    label: 'M',
    spokenText: 'Traza la letra M de Mono',
    clipFile: 'abc_m.mp3',
    category: 'letras',
    difficulty: 3,
    strokes: [
      [{ x: 22, y: 82 }, { x: 22, y: 20 }],
      [{ x: 22, y: 20 }, { x: 50, y: 56 }, { x: 78, y: 20 }],
      [{ x: 78, y: 20 }, { x: 78, y: 82 }],
    ],
  },
  {
    id: 'letra_P',
    label: 'P',
    spokenText: 'Traza la letra P de Perro',
    clipFile: 'abc_p.mp3',
    category: 'letras',
    difficulty: 3,
    strokes: [
      [{ x: 32, y: 18 }, { x: 32, y: 52 }, { x: 32, y: 84 }],
      [{ x: 32, y: 18 }, { x: 62, y: 20 }, { x: 72, y: 34 }, { x: 62, y: 50 }, { x: 32, y: 50 }],
    ],
  },
  {
    id: 'letra_S',
    label: 'S',
    spokenText: 'Traza la letra S de Sol',
    clipFile: 'abc_s.mp3',
    category: 'letras',
    difficulty: 3,
    strokes: [
      [
        { x: 68, y: 24 },
        { x: 46, y: 18 },
        { x: 30, y: 30 },
        { x: 48, y: 48 },
        { x: 70, y: 64 },
        { x: 54, y: 82 },
        { x: 28, y: 76 },
      ],
    ],
  },
  {
    id: 'letra_L',
    label: 'L',
    spokenText: 'Traza la letra L de León',
    clipFile: 'abc_l.mp3',
    category: 'letras',
    difficulty: 3,
    strokes: [
      [{ x: 32, y: 18 }, { x: 32, y: 52 }, { x: 32, y: 82 }, { x: 72, y: 82 }],
    ],
  },
  {
    id: 'letra_D',
    label: 'D',
    spokenText: 'Traza la letra D de Delfín',
    clipFile: 'abc_d.mp3',
    category: 'letras',
    difficulty: 4,
    strokes: [
      [{ x: 30, y: 18 }, { x: 30, y: 50 }, { x: 30, y: 82 }],
      [{ x: 30, y: 18 }, { x: 60, y: 22 }, { x: 76, y: 50 }, { x: 60, y: 78 }, { x: 30, y: 82 }],
    ],
  },
  {
    id: 'letra_T',
    label: 'T',
    spokenText: 'Traza la letra T de Tigre',
    clipFile: 'abc_t.mp3',
    category: 'letras',
    difficulty: 3,
    strokes: [
      [{ x: 22, y: 20 }, { x: 50, y: 20 }, { x: 78, y: 20 }],
      [{ x: 50, y: 20 }, { x: 50, y: 52 }, { x: 50, y: 84 }],
    ],
  },
];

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
    passed: coverage >= 0.72,
  };
}
