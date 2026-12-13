import {
  ALPHABET,
  AlphabetEntry,
  CORE_SYLLABLES,
  DECODABLE_PHRASES,
  DecodablePhraseEntry,
  getWordsForFamilies,
  numberClip,
  numberToSpanish,
  PHONOLOGICAL_EXERCISES,
  PhonologicalEntry,
  sumClip,
  SYLLABLE_FAMILIES,
  SyllableEntry,
  VOWELS,
  WordEntry,
  WORDS,
} from '../data/curriculum';
import { LevelParams } from '../data/levels';
import { selectAdaptiveItem } from './adaptive';
import { ConcreteDifficulty, ItemMastery, WorldObjectKind } from '../types/lea';

export interface AdaptiveGenContext {
  itemMastery?: Record<string, ItemMastery>;
  excludeItemIds?: string[];
  levelParams?: LevelParams;
  now?: number;
}

export function shuffle<T>(items: T[], rng: () => number = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function pickRandom<T>(items: T[], rng: () => number = Math.random): T {
  return items[Math.floor(rng() * items.length)];
}

export function sampleUnique<T>(
  items: T[],
  count: number,
  excludeFn?: (item: T) => boolean,
  rng: () => number = Math.random,
): T[] {
  const pool = excludeFn ? items.filter((x) => !excludeFn(x)) : [...items];
  return shuffle(pool, rng).slice(0, Math.min(count, pool.length));
}

/* ==================== NUMBERS & COUNTING ==================== */

export interface CountRound {
  target: number;
  options: number[];
  objectKind: WorldObjectKind;
  spokenTarget: string;
  clipFile?: string;
  itemId: string;
}

export function generateCountRound(
  difficulty: ConcreteDifficulty,
  worldObjects: WorldObjectKind[],
  rng: () => number = Math.random,
  ctx?: AdaptiveGenContext,
): CountRound {
  const defaultRanges: Record<ConcreteDifficulty, [number, number]> = {
    1: [1, 3],
    2: [1, 5],
    3: [1, 10],
    4: [4, 15],
    5: [6, 20],
  };
  const [min, max] = ctx?.levelParams?.numberRange ?? defaultRanges[difficulty];
  const candidates: number[] = [];
  for (let n = min; n <= max; n++) candidates.push(n);

  const selection = selectAdaptiveItem(
    candidates,
    (n) => `count_${n}`,
    ctx?.itemMastery,
    { excludeIds: ctx?.excludeItemIds, now: ctx?.now, rng },
  );
  const target = selection.chosen;
  const optionCount = difficulty <= 2 ? 3 : 4;

  const distractors: number[] = [];
  // Include confused numbers first if valid in range
  for (const conf of selection.confusedDistractorIds) {
    const parsed = Number(conf.replace(/^(count_|num_)/, ''));
    if (!Number.isNaN(parsed) && parsed !== target && parsed >= 1 && !distractors.includes(parsed)) {
      distractors.push(parsed);
    }
  }

  const nearbyPool: number[] = [];
  for (let n = Math.max(1, target - 4); n <= Math.max(max, target + 4); n++) {
    if (n !== target && !distractors.includes(n)) nearbyPool.push(n);
  }
  while (distractors.length < optionCount - 1 && nearbyPool.length > 0) {
    const idx = Math.floor(rng() * nearbyPool.length);
    distractors.push(nearbyPool.splice(idx, 1)[0]);
  }

  return {
    target,
    options: shuffle([target, ...distractors.slice(0, optionCount - 1)], rng),
    objectKind: pickRandom(worldObjects, rng),
    spokenTarget: numberToSpanish(target),
    clipFile: numberClip(target),
    itemId: `count_${target}`,
  };
}

export function generateFindNumberRange(
  difficulty: ConcreteDifficulty,
  levelParams?: LevelParams,
): [number, number] {
  if (levelParams?.numberRange) return levelParams.numberRange;
  const map: Record<ConcreteDifficulty, [number, number]> = {
    1: [1, 5],
    2: [1, 10],
    3: [1, 20],
    4: [1, 50],
    5: [1, 100],
  };
  return map[difficulty];
}

/* ==================== ADDITION & SUBTRACTION ==================== */

export interface MathOpRound {
  op: 'add' | 'sub';
  a: number;
  b: number;
  answer: number;
  options: number[];
  objectKind: WorldObjectKind;
  spokenPrompt: string;
  clipFile?: string;
  itemId: string;
}

export function generateMathOpRound(
  op: 'add' | 'sub',
  difficulty: ConcreteDifficulty,
  worldObjects: WorldObjectKind[],
  rng: () => number = Math.random,
  ctx?: AdaptiveGenContext,
): MathOpRound {
  const maxSumByLevel: Record<ConcreteDifficulty, number> = {
    1: 5,
    2: 8,
    3: 10,
    4: 15,
    5: 20,
  };
  const maxTotal = ctx?.levelParams?.mathMax ?? maxSumByLevel[difficulty];

  // Build candidate pairs respecting maxTotal (and strictly non-negative for subtraction)
  const pairs: [number, number][] = [];
  if (op === 'add') {
    for (let x = 1; x < maxTotal; x++) {
      for (let y = 1; y <= maxTotal - x; y++) {
        pairs.push([x, y]);
      }
    }
  } else {
    for (let x = 2; x <= maxTotal; x++) {
      for (let y = 1; y < x; y++) {
        pairs.push([x, y]);
      }
    }
  }

  // Prefer recorded pairs slightly on add <= 10 if no adaptive mastery data yet
  let pool = pairs;
  if (op === 'add' && difficulty <= 3 && (!ctx?.itemMastery || Object.keys(ctx.itemMastery).length === 0) && rng() < 0.6) {
    const allRecorded: [number, number][] = [
      [1, 1], [1, 2], [2, 2], [2, 3], [1, 4], [3, 3], [4, 3], [3, 4], [2, 5], [5, 3], [4, 5], [5, 5],
    ];
    const filtered = allRecorded.filter(([x, y]) => x + y <= maxTotal);
    if (filtered.length > 0) pool = filtered;
  }

  const selection = selectAdaptiveItem(
    pool,
    ([x, y]) => `${op}_${x}_${y}`,
    ctx?.itemMastery,
    { excludeIds: ctx?.excludeItemIds, now: ctx?.now, rng },
  );

  const [a, b] = selection.chosen;
  const answer = op === 'add' ? a + b : a - b;
  const optionCount = difficulty <= 2 ? 3 : 4;
  const distractorPool: number[] = [];
  for (let n = Math.max(1, answer - 4); n <= Math.max(maxTotal, answer + 4); n++) {
    if (n !== answer) distractorPool.push(n);
  }
  const distractors = sampleUnique(distractorPool, optionCount - 1, undefined, rng);

  const spokenPrompt =
    op === 'add'
      ? `¿Cuánto es ${numberToSpanish(a)} más ${numberToSpanish(b)}?`
      : `¿Cuánto es ${numberToSpanish(a)} menos ${numberToSpanish(b)}?`;

  return {
    op,
    a,
    b,
    answer,
    options: shuffle([answer, ...distractors], rng),
    objectKind: pickRandom(worldObjects, rng),
    spokenPrompt,
    clipFile: op === 'add' ? sumClip(a, b) : undefined,
    itemId: `${op}_${a}_${b}`,
  };
}

/* ==================== SYLLABLES & WORDS (ADAPTIVE & FAMILY-GATED) ==================== */

export function getSyllablePool(
  difficulty: ConcreteDifficulty,
  mode?: { type: 'random' | 'family' | 'single'; value?: string },
  levelParams?: LevelParams,
): SyllableEntry[] {
  if (mode?.type === 'family' && mode.value && SYLLABLE_FAMILIES[mode.value]) {
    return SYLLABLE_FAMILIES[mode.value];
  }
  if (mode?.type === 'single' && mode.value) {
    const all = Object.values(SYLLABLE_FAMILIES).flat();
    const match = all.find((s) => s.syllable === mode.value);
    return match ? [match] : CORE_SYLLABLES;
  }
  if (levelParams?.allowedFamilies && levelParams.allowedFamilies.length > 0) {
    const list = levelParams.allowedFamilies.flatMap((f) => SYLLABLE_FAMILIES[f] ?? []);
    if (list.length > 0) return list;
  }
  const all = Object.values(SYLLABLE_FAMILIES).flat();
  const filtered = all.filter((s) => s.tier <= difficulty);
  return filtered.length >= 5 ? filtered : CORE_SYLLABLES;
}

export function generateSyllableChoices(
  target: SyllableEntry,
  pool: SyllableEntry[],
  optionCount: number,
  rng: () => number = Math.random,
  confusedIds: string[] = [],
): SyllableEntry[] {
  const fullPool = pool.length >= optionCount ? pool : Object.values(SYLLABLE_FAMILIES).flat();
  const distractors: SyllableEntry[] = [];

  // CRITICAL ADAPTIVE RULE: if the child confused 'mi' with 'me', actively include 'me'
  // as a contrast option so the child learns to discriminate them!
  for (const cid of confusedIds) {
    const match = fullPool.find((s) => s.syllable === cid && s.syllable !== target.syllable);
    if (match && !distractors.some((d) => d.syllable === match.syllable)) {
      distractors.push(match);
    }
  }

  const remaining = sampleUnique(
    fullPool,
    Math.max(0, optionCount - 1 - distractors.length),
    (s) => s.syllable === target.syllable || distractors.some((d) => d.syllable === s.syllable),
    rng,
  );
  return shuffle([target, ...distractors, ...remaining].slice(0, optionCount), rng);
}

export function generateAdaptiveSyllableRound(
  difficulty: ConcreteDifficulty,
  mode: { type: 'random' | 'family' | 'single'; value?: string } | undefined,
  rng: () => number = Math.random,
  ctx?: AdaptiveGenContext,
): { target: SyllableEntry; options: SyllableEntry[]; reason: string } {
  const pool = getSyllablePool(difficulty, mode, ctx?.levelParams);
  const selection = selectAdaptiveItem(
    pool,
    (s) => s.syllable,
    ctx?.itemMastery,
    { excludeIds: ctx?.excludeItemIds, now: ctx?.now, rng },
  );
  const optCount = difficulty <= 2 ? 3 : 4;
  const options = generateSyllableChoices(
    selection.chosen,
    pool,
    optCount,
    rng,
    selection.confusedDistractorIds,
  );
  return { target: selection.chosen, options, reason: selection.reason };
}

export function generateWordRound(
  difficulty: ConcreteDifficulty,
  rng: () => number = Math.random,
  ctx?: AdaptiveGenContext,
): { word: WordEntry; syllableChoices: string[] } {
  let pool: WordEntry[];
  if (ctx?.levelParams?.allowedFamilies && ctx.levelParams.allowedFamilies.length > 0) {
    pool = getWordsForFamilies(ctx.levelParams.allowedFamilies);
    if (ctx.levelParams.wordMaxTier) {
      const tiered = pool.filter((w) => w.tier <= ctx.levelParams!.wordMaxTier!);
      if (tiered.length > 0) pool = tiered;
    }
  } else {
    pool = WORDS.filter((w) => w.tier <= difficulty);
  }
  const activePool = pool.length > 0 ? pool : WORDS.slice(0, 10);

  const selection = selectAdaptiveItem(
    activePool,
    (w) => w.id,
    ctx?.itemMastery,
    { excludeIds: ctx?.excludeItemIds, now: ctx?.now, rng },
  );
  const chosen = selection.chosen;

  const extraDistractors = difficulty >= 3 ? 2 : difficulty === 2 ? 1 : 0;
  const distractorSource =
    ctx?.levelParams?.allowedFamilies && ctx.levelParams.allowedFamilies.length > 0
      ? ctx.levelParams.allowedFamilies.flatMap((f) => SYLLABLE_FAMILIES[f] ?? [])
      : CORE_SYLLABLES;
  const extra = sampleUnique(
    distractorSource.length > 0 ? distractorSource : CORE_SYLLABLES,
    extraDistractors,
    (s) => chosen.syllables.includes(s.syllable),
    rng,
  ).map((s) => s.syllable);

  return {
    word: chosen,
    syllableChoices: shuffle([...chosen.syllables, ...extra], rng),
  };
}

export function generateAlphabetRound(
  difficulty: ConcreteDifficulty,
  optionCount: number,
  rng: () => number = Math.random,
  ctx?: AdaptiveGenContext,
): { target: AlphabetEntry; options: AlphabetEntry[]; reason: string } {
  let pool: AlphabetEntry[];
  if (ctx?.levelParams?.allowedLetters && ctx.levelParams.allowedLetters.length > 0) {
    const allowed = new Set(ctx.levelParams.allowedLetters);
    pool = ALPHABET.filter((a) => allowed.has(a.key));
  } else {
    pool =
      difficulty === 1
        ? [...VOWELS, ...ALPHABET.filter((a) => ['M', 'P', 'S', 'L'].includes(a.letter))]
        : ALPHABET.filter((a) => a.tier <= difficulty);
  }
  const activePool = pool.length >= optionCount ? pool : ALPHABET;

  const selection = selectAdaptiveItem(
    activePool,
    (a) => a.key,
    ctx?.itemMastery,
    { excludeIds: ctx?.excludeItemIds, now: ctx?.now, rng },
  );
  const target = selection.chosen;

  const distractors: AlphabetEntry[] = [];
  for (const cid of selection.confusedDistractorIds) {
    const match = ALPHABET.find((a) => a.key === cid && a.key !== target.key);
    if (match && !distractors.some((d) => d.key === match.key)) {
      distractors.push(match);
    }
  }
  const rest = sampleUnique(
    activePool,
    Math.max(0, optionCount - 1 - distractors.length),
    (a) => a.key === target.key || distractors.some((d) => d.key === a.key),
    rng,
  );
  return {
    target,
    options: shuffle([target, ...distractors, ...rest].slice(0, optionCount), rng),
    reason: selection.reason,
  };
}

/* ==================== PHONOLOGICAL AWARENESS & DECODABLE PHRASES ==================== */

export function generatePhonologicalRound(
  difficulty: ConcreteDifficulty,
  rng: () => number = Math.random,
  ctx?: AdaptiveGenContext,
): PhonologicalEntry {
  const kind = ctx?.levelParams?.phonologicalKind;
  let pool = PHONOLOGICAL_EXERCISES.filter((e) => (!kind || e.kind === kind) && e.tier <= Math.max(2, difficulty));
  if (pool.length === 0) {
    pool = kind ? PHONOLOGICAL_EXERCISES.filter((e) => e.kind === kind) : PHONOLOGICAL_EXERCISES;
  }
  const selection = selectAdaptiveItem(
    pool,
    (p) => p.id,
    ctx?.itemMastery,
    { excludeIds: ctx?.excludeItemIds, now: ctx?.now, rng },
  );
  return {
    ...selection.chosen,
    options: shuffle(selection.chosen.options, rng),
  };
}

export function generatePhraseRound(
  difficulty: ConcreteDifficulty,
  rng: () => number = Math.random,
  ctx?: AdaptiveGenContext,
): { entry: DecodablePhraseEntry; options: { label: string; artKey: string; correct: boolean }[] } {
  let pool = DECODABLE_PHRASES;
  if (ctx?.levelParams?.allowedFamilies && ctx.levelParams.allowedFamilies.length > 0) {
    const allowed = new Set(ctx.levelParams.allowedFamilies);
    const filtered = DECODABLE_PHRASES.filter((p) => p.requiredFamilies.every((f) => allowed.has(f)));
    if (filtered.length > 0) pool = filtered;
  } else {
    const filtered = DECODABLE_PHRASES.filter((p) => p.tier <= difficulty);
    if (filtered.length > 0) pool = filtered;
  }

  const selection = selectAdaptiveItem(
    pool,
    (p) => p.id,
    ctx?.itemMastery,
    { excludeIds: ctx?.excludeItemIds, now: ctx?.now, rng },
  );
  const entry = selection.chosen;
  const options = shuffle(
    [
      { label: entry.correctLabel, artKey: entry.correctArt, correct: true },
      ...entry.distractors.map((d) => ({ ...d, correct: false })),
    ],
    rng,
  );
  return { entry, options };
}

/* ==================== MEMORAMA (UNAMBIGUOUS PAIRS) ==================== */

export type MemoryVariant =
  | 'objetos'
  | 'letras'
  | 'mayus_minus'
  | 'numero_cantidad'
  | 'sumas';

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
    const uniqueSumCandidates: [number, number][] = [
      [1, 1], [1, 2], [2, 2], [2, 3], [3, 3], [4, 3], [5, 3], [4, 5], [5, 5],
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

/* ==================== LOGIC & PATTERNS ==================== */

export interface LogicRound {
  kind: 'compare' | 'pattern' | 'oddOne';
  promptText: string;
  leftGroup?: { kind: WorldObjectKind; count: number };
  rightGroup?: { kind: WorldObjectKind; count: number };
  correctSide?: 'left' | 'right';
  sequence?: WorldObjectKind[];
  patternOptions?: WorldObjectKind[];
  correctObject?: WorldObjectKind;
  oddItems?: { id: string; kind: WorldObjectKind; isOdd: boolean }[];
}

export function generateLogicRound(
  difficulty: ConcreteDifficulty,
  worldObjects: WorldObjectKind[],
  forcedKind?: LogicRound['kind'],
  rng: () => number = Math.random,
): LogicRound {
  const kind = forcedKind ?? pickRandom(['compare', 'pattern', 'oddOne'] as const, rng);

  if (kind === 'compare') {
    const max = difficulty <= 2 ? 5 : difficulty === 3 ? 8 : 10;
    const obj = pickRandom(worldObjects, rng);
    let left = 1 + Math.floor(rng() * max);
    let right = 1 + Math.floor(rng() * max);
    if (left === right) right = right < max ? right + 1 : Math.max(1, right - 1);
    return {
      kind: 'compare',
      promptText: '¿En qué caja hay MÁS dibujos? Toca la que tiene más.',
      leftGroup: { kind: obj, count: left },
      rightGroup: { kind: obj, count: right },
      correctSide: left > right ? 'left' : 'right',
    };
  }

  if (kind === 'pattern') {
    const picked = sampleUnique(worldObjects, 3, undefined, rng);
    const [a, b, c] = picked;
    const isABC = difficulty >= 3 && Boolean(c);
    const sequence = isABC ? [a, b, c, a, b] : [a, b, a, b];
    const correctObject = isABC ? c : a;
    return {
      kind: 'pattern',
      promptText: 'Observa el orden. ¿Qué dibujo sigue en el patrón?',
      sequence,
      patternOptions: shuffle(picked.slice(0, 3), rng),
      correctObject,
    };
  }

  const [mainObj, oddObj] = sampleUnique(worldObjects, 2, undefined, rng);
  const total = difficulty <= 2 ? 4 : 5;
  const items = Array.from({ length: total - 1 }, (_, i) => ({
    id: `same_${i}`,
    kind: mainObj,
    isOdd: false,
  }));
  items.push({ id: 'odd_target', kind: oddObj, isOdd: true });
  return {
    kind: 'oddOne',
    promptText: 'Mira bien todos los dibujos y toca el que es DIFERENTE.',
    oddItems: shuffle(items, rng),
  };
}
