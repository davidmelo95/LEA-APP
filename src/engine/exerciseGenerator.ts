import {
  ALPHABET,
  ALL_SYLLABLES,
  CORE_SYLLABLES,
  numberClip,
  numberToSpanish,
  sumClip,
  SYLLABLE_FAMILIES,
  SYLLABLE_MAP,
  WORDS,
  AlphabetEntry,
  SyllableEntry,
  WordEntry,
} from '../data/curriculum';
import { ConcreteDifficulty, WorldObjectKind } from '../types/lea';

export function shuffle<T>(arr: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pickRandom<T>(arr: readonly T[], rng: () => number = Math.random): T {
  return arr[Math.floor(rng() * arr.length)];
}

export function sampleUnique<T>(
  pool: readonly T[],
  count: number,
  excludePredicate?: (item: T) => boolean,
  rng: () => number = Math.random,
): T[] {
  const filtered = excludePredicate ? pool.filter((x) => !excludePredicate(x)) : [...pool];
  return shuffle(filtered, rng).slice(0, count);
}

/**
 * Counting round generator adapted to difficulty (1..5):
 * Lv1: 1..4, Lv2: 2..6, Lv3: 3..10, Lv4: 6..15, Lv5: 10..20
 */
export interface CountRound {
  target: number;
  options: number[];
  spokenQuestion: string;
}

export function generateCountRound(
  difficulty: ConcreteDifficulty,
  rng: () => number = Math.random,
): CountRound {
  const ranges: Record<ConcreteDifficulty, [number, number]> = {
    1: [1, 4],
    2: [2, 6],
    3: [3, 10],
    4: [6, 14],
    5: [10, 18],
  };
  const [min, max] = ranges[difficulty];
  const target = min + Math.floor(rng() * (max - min + 1));
  const optionCount = difficulty <= 2 ? 3 : 4;

  const nearbyPool: number[] = [];
  for (let d = -3; d <= 3; d++) {
    const candidate = target + d;
    if (candidate >= 1 && candidate !== target && candidate <= max + 2) {
      nearbyPool.push(candidate);
    }
  }
  const distractors = sampleUnique(nearbyPool, optionCount - 1, undefined, rng);
  return {
    target,
    options: shuffle([target, ...distractors], rng),
    spokenQuestion: '¿Cuántos contaste? Toca el número correcto.',
  };
}

/**
 * Addition & Subtraction exercise generator.
 * Guarantees non-negative results for subtraction and unique non-ambiguous distractors.
 */
export interface MathOpRound {
  op: 'add' | 'sub';
  a: number;
  b: number;
  answer: number;
  options: number[];
  spokenPrompt: string;
  clipFile?: string;
  showVisualObjects: boolean;
}

export function generateMathOpRound(
  op: 'add' | 'sub',
  difficulty: ConcreteDifficulty,
  rng: () => number = Math.random,
): MathOpRound {
  const maxSumByLevel: Record<ConcreteDifficulty, number> = {
    1: 5,
    2: 8,
    3: 10,
    4: 15,
    5: 20,
  };
  const maxTotal = maxSumByLevel[difficulty];
  let a: number;
  let b: number;
  let answer: number;

  if (op === 'add') {
    if (difficulty <= 3 && rng() < 0.65) {
      // Favor recorded natural MP3 sum pairs on levels 1-3 when possible
      const allRecorded: [number, number][] = [
        [1, 1], [1, 2], [2, 2], [2, 3], [1, 4], [3, 3], [4, 3], [3, 4], [2, 5], [5, 3], [4, 5], [5, 5],
      ];
      const recorded = allRecorded.filter(([x, y]) => x + y <= maxTotal);
      [a, b] = pickRandom(recorded, rng);
    } else {
      a = 1 + Math.floor(rng() * Math.max(1, maxTotal - 2));
      const maxB = Math.max(1, maxTotal - a);
      b = 1 + Math.floor(rng() * maxB);
    }
    answer = a + b;
  } else {
    // Non-negative subtraction: a >= b, a >= 2
    a = 2 + Math.floor(rng() * (maxTotal - 1));
    b = 1 + Math.floor(rng() * (a - 1));
    answer = a - b;
  }

  const optionCount = difficulty <= 2 ? 3 : 4;
  const distractorPool: number[] = [];
  for (let delta = -3; delta <= 3; delta++) {
    const val = answer + delta;
    if (val >= 0 && val !== answer && val <= maxTotal + 2) {
      distractorPool.push(val);
    }
  }
  const distractors = sampleUnique(distractorPool, optionCount - 1, undefined, rng);
  const options = shuffle([answer, ...distractors], rng);

  const spokenPrompt =
    op === 'add'
      ? `¿Cuánto es ${numberToSpanish(a)} más ${numberToSpanish(b)}?`
      : `Tienes ${numberToSpanish(a)} y quitas ${numberToSpanish(b)}. ¿Cuántos quedan?`;

  return {
    op,
    a,
    b,
    answer,
    options,
    spokenPrompt,
    clipFile: op === 'add' ? sumClip(a, b) : undefined,
    showVisualObjects: difficulty <= 4,
  };
}

/**
 * Syllable round generator (supports random mixed, specific family, or single syllable).
 */
export function getSyllablePool(
  mode: { type: 'random' | 'family' | 'single'; value?: string },
  difficulty: ConcreteDifficulty,
): SyllableEntry[] {
  if (mode.type === 'single' && mode.value && SYLLABLE_MAP[mode.value]) {
    return [SYLLABLE_MAP[mode.value]];
  }
  if (mode.type === 'family' && mode.value && SYLLABLE_FAMILIES[mode.value]) {
    return SYLLABLE_FAMILIES[mode.value];
  }
  if (difficulty <= 2) {
    return CORE_SYLLABLES.filter((s) => s.tier <= difficulty);
  }
  return ALL_SYLLABLES.filter((s) => s.tier <= difficulty);
}

export function generateSyllableChoices(
  target: SyllableEntry,
  difficulty: ConcreteDifficulty,
  rng: () => number = Math.random,
): SyllableEntry[] {
  const count = difficulty === 1 ? 3 : 4;
  const sameFamily = SYLLABLE_FAMILIES[target.family] || CORE_SYLLABLES;
  const distractors = sampleUnique(sameFamily, count - 1, (s) => s.syllable === target.syllable, rng);
  return shuffle([target, ...distractors], rng);
}

/**
 * Decodable word generator filtered by difficulty tier.
 */
export function generateWordRound(
  difficulty: ConcreteDifficulty,
  rng: () => number = Math.random,
): WordEntry {
  const pool = WORDS.filter((w) => w.tier <= difficulty);
  return pickRandom(pool.length > 0 ? pool : WORDS.slice(0, 8), rng);
}

/**
 * Alphabet choice round generator.
 */
export function generateAlphabetRound(
  difficulty: ConcreteDifficulty,
  rng: () => number = Math.random,
): { target: AlphabetEntry; options: AlphabetEntry[] } {
  const pool = ALPHABET.filter((a) => a.tier <= Math.max(2, difficulty));
  const target = pickRandom(pool, rng);
  const distractors = sampleUnique(pool, 2, (a) => a.key === target.key, rng);
  return {
    target,
    options: shuffle([target, ...distractors], rng),
  };
}

/**
 * Memory Match (Memorama) unambiguous pair generator.
 * Variants: 'objetos' | 'letras' | 'mayus_minus' | 'numero_cantidad' | 'sumas'
 */
export type MemoryVariant = 'objetos' | 'letras' | 'mayus_minus' | 'numero_cantidad' | 'sumas';

export interface MemoryCardData {
  uid: string;
  pairId: string;
  kind: 'object' | 'text' | 'count' | 'letterArt';
  label: string;
  subLabel?: string;
  objectKind?: WorldObjectKind;
  artKey?: string;
  count?: number;
  spokenText: string;
  clipFile?: string;
}

export function generateMemoryDeck(
  variant: MemoryVariant,
  pairCount: number,
  worldObjects: WorldObjectKind[],
  rng: () => number = Math.random,
): MemoryCardData[] {
  const cards: MemoryCardData[] = [];

  if (variant === 'objetos') {
    const chosen: WorldObjectKind[] = [];
    for (let i = 0; i < pairCount; i++) {
      chosen.push(worldObjects[i % worldObjects.length]);
    }
    // Ensure distinct pairIds; if more pairs than objects, pair with alphabet illustrations
    const artKeys = ['abeja', 'delfin', 'gato', 'leon', 'sol', 'luna', 'flor', 'oso', 'perro', 'tigre'];
    for (let i = 0; i < pairCount; i++) {
      if (i < worldObjects.length) {
        const obj = worldObjects[i];
        const pairId = `obj_${obj}_${i}`;
        const base = {
          pairId,
          kind: 'object' as const,
          label: '',
          objectKind: obj,
          spokenText: '¡Encuentra su pareja!',
        };
        cards.push({ ...base, uid: `${pairId}_a` }, { ...base, uid: `${pairId}_b` });
      } else {
        const art = artKeys[(i - worldObjects.length) % artKeys.length];
        const pairId = `art_${art}_${i}`;
        const base = {
          pairId,
          kind: 'letterArt' as const,
          label: '',
          artKey: art,
          spokenText: art,
        };
        cards.push({ ...base, uid: `${pairId}_a` }, { ...base, uid: `${pairId}_b` });
      }
    }
  } else if (variant === 'mayus_minus') {
    const picked = sampleUnique(ALPHABET, pairCount, undefined, rng);
    for (const a of picked) {
      const pairId = `case_${a.key}`;
      cards.push(
        {
          uid: `${pairId}_upper`,
          pairId,
          kind: 'text',
          label: a.letter,
          spokenText: `${a.letter} de ${a.word}`,
          clipFile: a.clipAbc,
        },
        {
          uid: `${pairId}_lower`,
          pairId,
          kind: 'text',
          label: a.lower,
          spokenText: `${a.letter} minúscula`,
          clipFile: a.clipAbc,
        },
      );
    }
  } else if (variant === 'letras') {
    const picked = sampleUnique(ALPHABET, pairCount, undefined, rng);
    for (const a of picked) {
      const pairId = `abc_${a.key}`;
      cards.push(
        {
          uid: `${pairId}_L`,
          pairId,
          kind: 'text',
          label: a.letter,
          spokenText: `${a.letter} de ${a.word}`,
          clipFile: a.clipAbc,
        },
        {
          uid: `${pairId}_art`,
          pairId,
          kind: 'letterArt',
          label: a.word,
          artKey: a.artKey,
          spokenText: `${a.letter} de ${a.word}`,
          clipFile: a.clipAbc,
        },
      );
    }
  } else if (variant === 'numero_cantidad') {
    const nums = sampleUnique([1, 2, 3, 4, 5, 6, 7, 8, 9], pairCount, undefined, rng);
    const obj = worldObjects[0];
    for (const n of nums) {
      const pairId = `num_${n}`;
      cards.push(
        {
          uid: `${pairId}_digit`,
          pairId,
          kind: 'text',
          label: String(n),
          spokenText: numberToSpanish(n),
          clipFile: numberClip(n),
        },
        {
          uid: `${pairId}_qty`,
          pairId,
          kind: 'count',
          label: '',
          count: n,
          objectKind: obj,
          spokenText: numberToSpanish(n),
          clipFile: numberClip(n),
        },
      );
    }
  } else {
    // 'sumas': strictly UNIQUE results so no two sum cards share the same answer!
    const uniqueSumCandidates: [number, number][] = [
      [1, 1], // 2
      [1, 2], // 3
      [2, 2], // 4
      [2, 3], // 5
      [3, 3], // 6
      [4, 3], // 7
      [5, 3], // 8
      [4, 5], // 9
      [5, 5], // 10
    ];
    const picked = sampleUnique(uniqueSumCandidates, Math.min(pairCount, uniqueSumCandidates.length), undefined, rng);
    for (const [a, b] of picked) {
      const sum = a + b;
      const pairId = `sum_${sum}`;
      cards.push(
        {
          uid: `${pairId}_expr`,
          pairId,
          kind: 'text',
          label: `${a} + ${b}`,
          spokenText: `${numberToSpanish(a)} más ${numberToSpanish(b)}`,
          clipFile: sumClip(a, b),
        },
        {
          uid: `${pairId}_res`,
          pairId,
          kind: 'text',
          label: String(sum),
          spokenText: numberToSpanish(sum),
          clipFile: numberClip(sum),
        },
      );
    }
  }

  return shuffle(cards, rng);
}

/**
 * Logic & Patterns round generator (compare quantities, ABAB / ABC sequences, odd one out).
 */
export interface LogicRound {
  kind: 'compare' | 'pattern' | 'oddOne';
  promptText: string;
  // compare
  leftCount?: number;
  rightCount?: number;
  compareObj?: WorldObjectKind;
  correctSide?: 'left' | 'right';
  // pattern
  sequence?: WorldObjectKind[];
  patternOptions?: WorldObjectKind[];
  correctObj?: WorldObjectKind;
  // oddOne
  oddItems?: { id: string; obj: WorldObjectKind; isOdd: boolean }[];
}

export function generateLogicRound(
  difficulty: ConcreteDifficulty,
  worldObjects: WorldObjectKind[],
  forcedKind?: 'compare' | 'pattern' | 'oddOne',
  rng: () => number = Math.random,
): LogicRound {
  const kind = forcedKind ?? pickRandom(['compare', 'pattern', 'oddOne'] as const, rng);

  if (kind === 'compare') {
    const maxN = difficulty <= 2 ? 6 : 10;
    const left = 1 + Math.floor(rng() * maxN);
    let right = 1 + Math.floor(rng() * maxN);
    while (right === left) {
      right = 1 + Math.floor(rng() * maxN);
    }
    return {
      kind: 'compare',
      promptText: '¿En qué lado hay más?',
      leftCount: left,
      rightCount: right,
      compareObj: worldObjects[0],
      correctSide: left > right ? 'left' : 'right',
    };
  }

  if (kind === 'pattern') {
    const [o1, o2, o3] = [worldObjects[0], worldObjects[1], worldObjects[2]];
    const isABC = difficulty >= 3;
    const sequence = isABC ? [o1, o2, o3, o1, o2] : [o1, o2, o1, o2];
    const correctObj = isABC ? o3 : o1;
    const options = shuffle([o1, o2, o3], rng);
    return {
      kind: 'pattern',
      promptText: 'Mira la fila con atención. ¿Qué figura sigue?',
      sequence,
      patternOptions: options,
      correctObj,
    };
  }

  // oddOne
  const normalObj = worldObjects[0];
  const oddObj = worldObjects[1];
  const count = difficulty <= 2 ? 4 : 6;
  const oddIndex = Math.floor(rng() * count);
  const oddItems = Array.from({ length: count }, (_, idx) => ({
    id: `odd_${idx}`,
    obj: idx === oddIndex ? oddObj : normalObj,
    isOdd: idx === oddIndex,
  }));
  return {
    kind: 'oddOne',
    promptText: '¿Cuál dibujo es diferente a los demás?',
    oddItems,
  };
}
