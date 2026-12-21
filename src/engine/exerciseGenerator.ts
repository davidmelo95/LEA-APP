import { ILLUSTRATION_CATALOG } from '../art/illustrationCatalog';
import { getSyllableExamples } from './syllablePractice';
import { comparePhonological, getInitialPhoneme, getWrittenSyllableKey, toPhonologicalEsMx } from './linguisticsEsMx';
import { isConcreteImageArtKey, NON_CLASSIFY_MEMBER_ART_KEYS } from '../data/vocabularyPolicy';
import { PENDING_AUDIO_QUARANTINED_CLASSIFY_GROUP_IDS } from '../audio/audioGovernance';
import {
  ACTIVE_DECODABLE_PHRASES,
  ALPHABET,
  AlphabetEntry,
  CORE_SYLLABLES,
  DECODABLE_PHRASES,
  DecodablePhraseEntry,
  getWordsForFamilies,
  getControlledPhrasePool,
  numberClip,
  numberToSpanish,
  PHONOLOGICAL_EXERCISES,
  PhonologicalEntry,
  sumClip,
  SYLLABLE_FAMILIES,
  SyllableEntry,
  VOWELS,
  WordEntry,
  ACTIVE_WORDS,
  ACTIVE_DECODABLE_WORDS,
} from '../data/curriculum';
import { LevelParams } from '../data/levels';
import { selectAdaptiveItem } from './adaptive';
import {
  ConcreteDifficulty,
  ItemMastery,
  LogicKind,
  MemoryVariant as CanonicalMemoryVariant,
  WorldObjectKind,
} from '../types/lea';

export type MemoryVariant = CanonicalMemoryVariant;

export interface AdaptiveGenContext {
  itemMastery?: Record<string, ItemMastery>;
  numberItemKind?: 'count'|'num';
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
  const [requestedMin, requestedMax] = ctx?.levelParams?.numberRange ?? defaultRanges[difficulty];
  const candidates: number[] = [];
  const itemKind=ctx?.numberItemKind??'count';
  // Free recognition progresses through contiguous evidence, not global difficulty alone.
  let frontier=0;
  if(!ctx?.levelParams?.targetItemIds?.length){
    while(frontier<requestedMax){const m=ctx?.itemMastery?.[`${itemKind}_${frontier+1}`];if(!m||m.area!=='numeros'||m.recentMastery<70||m.firstTryCorrect<2)break;frontier++;}
  }
  const max=!ctx?.levelParams?.targetItemIds?.length?Math.min(requestedMax,Math.max(itemKind==='count'?3:5,frontier+(itemKind==='count'?2:3)),itemKind==='count'?10:100):requestedMax;
  const min=!ctx?.levelParams?.targetItemIds?.length?Math.min(requestedMin,Math.max(1,frontier+1),max):Math.min(requestedMin,max);
  for (let n = min; n <= max; n++) candidates.push(n);

  const exact=ctx?.levelParams?.strictStudyTargets?candidates.filter(n=>ctx.levelParams!.targetItemIds.includes(itemKind+'_'+n)):candidates;
  const selection = selectAdaptiveItem(
    exact.length?exact:candidates,
    (n) => `${itemKind}_${n}`,
    ctx?.itemMastery,
    { excludeIds: ctx?.excludeItemIds, now: ctx?.now, rng, preferredIds:ctx?.levelParams?.targetItemIds },
  );
  const target = selection.chosen;
  const optionCount = difficulty <= 3 ? 3 : 4;

  const distractors: number[] = [];
  for (const conf of selection.confusedDistractorIds) {
    const parsed = Number(conf.replace(/^(count_|num_)/, ''));
    if (!Number.isNaN(parsed) && parsed !== target && parsed >= 1 && parsed<=max && !distractors.includes(parsed)) {
      distractors.push(parsed);
    }
  }

  const nearbyPool: number[] = [];
  for (let n = Math.max(1, target - 4); n <= max; n++) {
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
    itemId: `${itemKind}_${target}`,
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
  // Free practice advances from concrete small sums/rests only after evidence.
  const requestedTotal=ctx?.levelParams?.mathMax ?? maxSumByLevel[difficulty];
  let learned=0;
  if(!ctx?.levelParams?.mathMax){
    for(let n=2;n<=requestedTotal;n++){
      const pairs=Array.from({length:n-1},(_,i)=>op==='add'?`${op}_${i+1}_${n-i-1}`:`${op}_${n}_${i+1}`);
      if(!pairs.every(id=>{const m=ctx?.itemMastery?.[id];return !!m&&m.recentMastery>=70&&m.firstTryCorrect>=2;}))break;
      learned=n;
    }
  }
  const maxTotal=ctx?.levelParams?.mathMax??Math.min(requestedTotal,Math.max(5,learned+2));
  const minTotal = Math.min(maxTotal,Math.max(2,ctx?.levelParams?.mathMin??2));

  const pairs: [number, number][] = [];
  if (op === 'add') {
    for (let x = 1; x < maxTotal; x++) {
      for (let y = 1; y <= maxTotal - x; y++) {
        if(x+y>=minTotal)pairs.push([x, y]);
      }
    }
  } else {
    for (let x = minTotal; x <= maxTotal; x++) {
      for (let y = 1; y <= x; y++) {
        pairs.push([x, y]);
      }
    }
  }

  let pool = pairs;
  if (op === 'add' && difficulty <= 3 && !ctx?.levelParams?.targetItemIds?.length && (!ctx?.itemMastery || Object.keys(ctx.itemMastery).length === 0) && rng() < 0.2) {
    const allRecorded: [number, number][] = [
      [1, 1], [1, 2], [2, 2], [2, 3], [1, 4], [3, 3], [4, 3], [3, 4], [2, 5], [5, 3], [4, 5], [5, 5],
    ];
    const filtered = allRecorded.filter(([x, y]) => x + y <= maxTotal&&x+y>=minTotal);
    if (filtered.some(([x,y])=>!ctx?.excludeItemIds?.includes(`${op}_${x}_${y}`))) pool = filtered;
  }

  const exact=ctx?.levelParams?.strictStudyTargets?pool.filter(([x,y])=>ctx.levelParams!.targetItemIds.includes(op+'_'+x+'_'+y)):pool;
  const selection = selectAdaptiveItem(
    exact.length?exact:pool,
    ([x, y]) => `${op}_${x}_${y}`,
    ctx?.itemMastery,
    { excludeIds: ctx?.excludeItemIds, now: ctx?.now, rng, preferredIds:ctx?.levelParams?.targetItemIds },
  );

  const [a, b] = selection.chosen;
  const answer = op === 'add' ? a + b : a - b;
  const optionCount = difficulty <= 3 ? 3 : 4;
  const distractorPool: number[] = [];
  for (let n = Math.max(0, answer - 4); n <= maxTotal; n++) {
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
  // In Mexican Spanish B/V, S/C/Z, C/Q/K and G/J share pronunciations; never put spoken homophones in competition.
  const equivalent=(s:SyllableEntry)=>s.syllable!==target.syllable&&comparePhonological(s.syllable,target.syllable);
  const safePool=pool.filter(s=>!equivalent(s));
  const fullPool = safePool.length >= optionCount ? safePool : (SYLLABLE_FAMILIES[target.family] ?? safePool).filter(s=>!equivalent(s));
  const distractors: SyllableEntry[] = [];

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
  const strictTargets=new Set(ctx?.levelParams?.strictStudyTargets?ctx.levelParams.targetItemIds:[]);
  const targetPool=strictTargets.size?pool.filter(s=>strictTargets.has(s.syllable)):pool;
  const needed = targetPool.filter(s=>ctx?.levelParams?.targetItemIds.includes(s.syllable) && !ctx?.excludeItemIds?.includes(s.syllable) && ((ctx?.itemMastery?.[s.syllable]?.recentMastery ?? 0)<70||(ctx?.itemMastery?.[s.syllable]?.firstTryCorrect??0)<2));
  const selection = selectAdaptiveItem(
    needed.length ? needed : targetPool.length?targetPool:pool,
    (s) => s.syllable,
    ctx?.itemMastery,
    { excludeIds: ctx?.excludeItemIds, now: ctx?.now, rng, preferredIds:ctx?.levelParams?.targetItemIds },
  );
  const optCount = difficulty <= 3 ? 3 : 4;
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
    pool = ACTIVE_DECODABLE_WORDS.filter((w) => w.tier <= difficulty);
  }
  if(!pool.length && ctx?.levelParams?.allowedFamilies?.length) throw new Error('No hay palabras decodificables para las familias seleccionadas');
  const strictTargets=new Set(ctx?.levelParams?.strictStudyTargets?ctx.levelParams.targetItemIds:[]);
  if(strictTargets.size){const filtered=pool.filter(w=>strictTargets.has(w.id));if(filtered.length)pool=filtered;}
  const activePool = pool.length > 0 ? pool : ACTIVE_DECODABLE_WORDS.slice(0, 10);

  const selection = selectAdaptiveItem(
    activePool,
    (w) => w.id,
    ctx?.itemMastery,
    { excludeIds: ctx?.excludeItemIds, now: ctx?.now, rng, preferredIds:ctx?.levelParams?.targetItemIds },
  );
  const chosen = selection.chosen;

  const extraDistractors = Math.max(1,3-chosen.syllables.length,difficulty>=3?2:1);
  const distractorSource =
    ctx?.levelParams?.allowedFamilies && ctx.levelParams.allowedFamilies.length > 0
      ? ctx.levelParams.allowedFamilies.flatMap((f) => SYLLABLE_FAMILIES[f] ?? [])
      : CORE_SYLLABLES;
  const distractorPool = (distractorSource.length > 0 ? distractorSource : CORE_SYLLABLES).filter(
    (s) => !chosen.syllables.some(
      (ts) =>
        getWrittenSyllableKey(ts) === getWrittenSyllableKey(s.syllable) ||
        comparePhonological(ts, s.syllable),
    ),
  );
  const extra: string[] = [];
  const usedWritten = new Set<string>(chosen.syllables.map((ts) => getWrittenSyllableKey(ts)));
  const usedPhonological = new Set<string>(chosen.syllables.map((ts) => toPhonologicalEsMx(ts)));
  for (const candidate of shuffle(distractorPool, rng)) {
    if (extra.length >= extraDistractors) break;
    const wk = getWrittenSyllableKey(candidate.syllable);
    const pk = toPhonologicalEsMx(candidate.syllable);
    if (usedWritten.has(wk) || usedPhonological.has(pk)) continue;
    usedWritten.add(wk);
    usedPhonological.add(pk);
    extra.push(candidate.syllable);
  }
  if (extra.length < extraDistractors) {
    for (const candidate of shuffle(CORE_SYLLABLES, rng)) {
      if (extra.length >= extraDistractors) break;
      const wk = getWrittenSyllableKey(candidate.syllable);
      const pk = toPhonologicalEsMx(candidate.syllable);
      if (usedWritten.has(wk) || usedPhonological.has(pk)) continue;
      usedWritten.add(wk);
      usedPhonological.add(pk);
      extra.push(candidate.syllable);
    }
  }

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
  // A narrow curricular scope must remain narrow, even when there are fewer choices than requested.
  const activePool = pool.length ? pool : ALPHABET;
  const exact=ctx?.levelParams?.strictStudyTargets?activePool.filter(a=>ctx.levelParams!.targetItemIds.includes(a.key)):activePool;
  const choicePool=ctx?.levelParams?.strictStudyTargets&&activePool.length<optionCount?ALPHABET:activePool;

  const selection = selectAdaptiveItem(
    exact.length?exact:activePool,
    (a) => a.key,
    ctx?.itemMastery,
    { excludeIds: ctx?.excludeItemIds, now: ctx?.now, rng, preferredIds:ctx?.levelParams?.targetItemIds },
  );
  const target = selection.chosen;

  const distractors: AlphabetEntry[] = [];
  for (const cid of selection.confusedDistractorIds) {
    const match = choicePool.find((a) => a.key === cid && a.key !== target.key);
    if (match && !distractors.some((d) => d.key === match.key)) {
      distractors.push(match);
    }
  }
  const rest = sampleUnique(
    choicePool,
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
  const targets=new Set(ctx?.levelParams?.targetItemIds??[]);
  let pool = PHONOLOGICAL_EXERCISES.filter((e) => (!kind || e.kind === kind) && (e.tier <= Math.max(2, difficulty)||targets.has(e.id)));
  if (pool.length === 0) {
    pool = kind ? PHONOLOGICAL_EXERCISES.filter((e) => e.kind === kind) : PHONOLOGICAL_EXERCISES;
  }
  const selection = selectAdaptiveItem(
    pool,
    (p) => p.id,
    ctx?.itemMastery,
    { excludeIds: ctx?.excludeItemIds, now: ctx?.now, rng, preferredIds:ctx?.levelParams?.targetItemIds },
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
  let pool = ACTIVE_DECODABLE_PHRASES;
  if (ctx?.levelParams?.allowedPhraseIds?.length) {
    const ids = new Set(ctx.levelParams.allowedPhraseIds);
    const activeFiltered = ACTIVE_DECODABLE_PHRASES.filter((p) => ids.has(p.id));
    const filtered = activeFiltered.length > 0 ? activeFiltered : DECODABLE_PHRASES.filter((p) => ids.has(p.id));
    if(!filtered.length) throw new Error('No hay oraciones disponibles en el alcance elegido');
    pool=filtered;
  } else if (ctx?.levelParams?.allowedFamilies && ctx.levelParams.allowedFamilies.length > 0) {
    const filtered=getControlledPhrasePool(ctx.levelParams.allowedFamilies,difficulty);
    if(!filtered.length) throw new Error('No hay oraciones decodificables para las familias seleccionadas');
    pool=filtered;
  } else {
    const filtered = ACTIVE_DECODABLE_PHRASES.filter((p) => p.tier <= difficulty);
    if (filtered.length > 0) pool = filtered;
  }

  const selection = selectAdaptiveItem(
    pool,
    (p) => p.id,
    ctx?.itemMastery,
    { excludeIds: ctx?.excludeItemIds, now: ctx?.now, rng, preferredIds:ctx?.levelParams?.targetItemIds },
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

/* ==================== MEMORAMA (ALL 12 VARIANTS, ZERO DUPLICATE VISUALS) ==================== */

export type LegacyMemoryVariant =
  | MemoryVariant
  | 'objetos'
  | 'letras'
  | 'sumas'
  | 'visual'
  | 'numbers'
  | 'letters'
  | 'syllables';

export function normalizeMemoryVariant(variant: LegacyMemoryVariant): MemoryVariant {
  switch (variant) {
    case 'objetos':
    case 'visual':
      return 'imagen_imagen';
    case 'letras':
    case 'letters':
      return 'letra_dibujo';
    case 'sumas':
      return 'suma_resultado';
    case 'numbers':
      return 'numero_cantidad';
    case 'syllables':
      return 'silaba_imagen';
    default:
      return variant;
  }
}

export interface MemoryCardData {
  uid: string;
  pairId: string;
  kind: 'object' | 'text' | 'count' | 'letterArt' | 'audio';
  label: string;
  subLabel?: string;
  objectKind?: WorldObjectKind;
  artKey?: string;
  count?: number;
  spokenText: string;
  clipFile?: string;
  /** Semantic fingerprint used by unit tests to prove no two distinct pairs render identical visuals */
  visualKey: string;
}

const BASE_IMAGE_GALLERY: { artKey: string; word: string }[] = [
  { artKey: 'abeja', word: 'abeja' },
  { artKey: 'delfin', word: 'delfín' },
  { artKey: 'gato', word: 'gato' },
  { artKey: 'leon', word: 'león' },
  { artKey: 'sol', word: 'sol' },
  { artKey: 'luna', word: 'luna' },
  { artKey: 'flor', word: 'flor' },
  { artKey: 'oso', word: 'oso' },
  { artKey: 'perro', word: 'perro' },
  { artKey: 'tigre', word: 'tigre' },
  { artKey: 'mariposa', word: 'mariposa' },
  { artKey: 'ballena', word: 'ballena' },
  { artKey: 'elefante', word: 'elefante' },
  { artKey: 'jirafa', word: 'jirafa' },
  { artKey: 'dino', word: 'dinosaurio' },
  { artKey: 'helado', word: 'helado' },
  { artKey: 'corona', word: 'corona' },
  { artKey: 'pelota', word: 'pelota' },
  { artKey: 'guitarra', word: 'guitarra' },
  { artKey: 'tren', word: 'tren' },
];

export const UNIQUE_IMAGE_GALLERY=Array.from(new Map([...BASE_IMAGE_GALLERY,...Object.values(ILLUSTRATION_CATALOG).filter(e=>e.category!=='area'&&isConcreteImageArtKey(e.id)).map(e=>({artKey:e.id,word:e.word}))].map(e=>[e.artKey,e])).values());

export function generateMemoryDeck(
  rawVariant: LegacyMemoryVariant,
  requestedPairCount: number,
  worldObjects: WorldObjectKind[],
  rng: () => number = Math.random,
  difficulty:ConcreteDifficulty=5,
): MemoryCardData[] {
  const variant = normalizeMemoryVariant(rawVariant);
  const pairCount = Math.max(2, Math.min(12, requestedPairCount));
  const cards: MemoryCardData[] = [];

  if (variant === 'imagen_imagen') {
    const uniqueWorldObjs = Array.from(new Set(worldObjects));
    const gallery = shuffle(UNIQUE_IMAGE_GALLERY, rng);
    const chosenVisuals: (
      | { type: 'world'; obj: WorldObjectKind }
      | { type: 'art'; artKey: string; word: string }
    )[] = [];

    for (const obj of shuffle(uniqueWorldObjs, rng)) {
      if (chosenVisuals.length >= Math.ceil(pairCount/2)) break;
      chosenVisuals.push({ type: 'world', obj });
    }
    for (const item of gallery) {
      if (chosenVisuals.length >= pairCount) break;
      chosenVisuals.push({ type: 'art', artKey: item.artKey, word: item.word });
    }

    chosenVisuals.forEach((entry, idx) => {
      if (entry.type === 'world') {
        const pairId = `img_w_${entry.obj}`;
        const base: Omit<MemoryCardData, 'uid'> = {
          pairId,
          kind: 'object',
          label: '',
          objectKind: entry.obj,
          spokenText: '¡Encuentra su pareja!',
          visualKey: `world:${entry.obj}`,
        };
        cards.push({ ...base, uid: `${pairId}_a_${idx}` }, { ...base, uid: `${pairId}_b_${idx}` });
      } else {
        const pairId = `img_a_${entry.artKey}`;
        const base: Omit<MemoryCardData, 'uid'> = {
          pairId,
          kind: 'letterArt',
          label: '',
          artKey: entry.artKey,
          spokenText: entry.word,
          visualKey: `art:${entry.artKey}`,
        };
        cards.push({ ...base, uid: `${pairId}_a_${idx}` }, { ...base, uid: `${pairId}_b_${idx}` });
      }
    });
  } else if (variant === 'letra_letra') {
    const picked = sampleUnique(ALPHABET, pairCount, undefined, rng);
    for (const a of picked) {
      const pairId = `ll_${a.key}`;
      const base: Omit<MemoryCardData, 'uid'> = {
        pairId,
        kind: 'text',
        label: a.letter,
        spokenText: `${a.letter} de ${a.word}`,
        clipFile: a.clipAbc,
        visualKey: `letter:${a.letter}`,
      };
      cards.push({ ...base, uid: `${pairId}_a` }, { ...base, uid: `${pairId}_b` });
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
          spokenText: `${a.letter} mayúscula`,
          visualKey: `upper:${a.letter}`,
        },
        {
          uid: `${pairId}_lower`,
          pairId,
          kind: 'text',
          label: a.lower,
          spokenText: `${a.letter} minúscula`,
          visualKey: `lower:${a.lower}`,
        },
      );
    }
  } else if (variant === 'letra_dibujo') {
    const seenPhonemes = new Set<string>();
    const picked: AlphabetEntry[] = [];
    for (const a of shuffle(ALPHABET, rng)) {
      const ph = getInitialPhoneme(a.word);
      if (seenPhonemes.has(ph)) continue;
      seenPhonemes.add(ph);
      picked.push(a);
      if (picked.length === pairCount) break;
    }
    for (const a of picked) {
      const pairId = `ld_${a.key}`;
      cards.push(
        {
          uid: `${pairId}_letter`,
          pairId,
          kind: 'text',
          label: a.letter,
          spokenText: `${a.letter} de ${a.word}`,
          clipFile: a.clipAbc,
          visualKey: `letter:${a.letter}`,
        },
        {
          uid: `${pairId}_art`,
          pairId,
          kind: 'letterArt',
          label: a.word,
          artKey: a.artKey,
          spokenText: a.word,
          visualKey: `art:${a.artKey}`,
        },
      );
    }
  } else if (variant === 'silaba_silaba') {
    const allSyl = Object.values(SYLLABLE_FAMILIES).flat();
    const seenSounds = new Set<string>();
    const picked: SyllableEntry[] = [];
    for (const s of shuffle(allSyl, rng)) {
      const sound = toPhonologicalEsMx(s.syllable);
      if (seenSounds.has(sound)) continue;
      seenSounds.add(sound);
      picked.push(s);
      if (picked.length === pairCount) break;
    }
    for (const s of picked) {
      const pairId = `ss_${s.syllable}`;
      const base: Omit<MemoryCardData, 'uid'> = {
        pairId,
        kind: 'text',
        label: s.syllable,
        spokenText: s.syllable,
        clipFile: s.clipFile,
        visualKey: `syl:${s.syllable}`,
      };
      cards.push({ ...base, uid: `${pairId}_a` }, { ...base, uid: `${pairId}_b` });
    }
  } else if (variant === 'silaba_imagen') {
    // Only actual initial syllables. All displayed images and sounds are unique.
    const seenArt=new Set<string>(),seenSound=new Set<string>();
    const picked:{s:SyllableEntry;example:ReturnType<typeof getSyllableExamples>[number]}[]=[];
    const syllables=shuffle(Object.values(SYLLABLE_FAMILIES).flat().filter(s=>s.tier<=difficulty),rng);
    for(const s of syllables){
      const sound=toPhonologicalEsMx(s.syllable);
      if(seenSound.has(sound))continue;
      const example=shuffle(getSyllableExamples(s.syllable).filter(w=>w.position===0&&!seenArt.has(w.artKey)),rng)[0];
      if(!example)continue;
      picked.push({s,example});seenArt.add(example.artKey);seenSound.add(sound);
      if(picked.length===pairCount)break;
    }
    for(const {s,example} of picked){
      const pairId='si_'+s.syllable;
      cards.push({uid:pairId+'_syl',pairId,kind:'text',label:s.syllable,spokenText:s.syllable,clipFile:s.clipFile,visualKey:'syl:'+s.syllable},
      {uid:pairId+'_art',pairId,kind:'letterArt',label:'',artKey:example.artKey,spokenText:example.word,visualKey:'art:'+example.artKey});
    }
  } else if (variant === 'palabra_imagen') {
    const seenArt = new Set<string>();
    const uniqueWords = ACTIVE_DECODABLE_WORDS.filter((w) => w.tier<=difficulty).filter((w) => {
      if (seenArt.has(w.artKey)) return false;
      seenArt.add(w.artKey);
      return true;
    });
    const picked = sampleUnique(uniqueWords, pairCount, undefined, rng);
    for (const w of picked) {
      const pairId = `pi_${w.id}`;
      cards.push(
        {
          uid: `${pairId}_word`,
          pairId,
          kind: 'text',
          label: w.word,
          spokenText: w.word,
          clipFile: w.clipFile,
          visualKey: `word:${w.word}`,
        },
        {
          uid: `${pairId}_art`,
          pairId,
          kind: 'letterArt',
          label: '',
          artKey: w.artKey,
          spokenText: w.word,
          clipFile: w.clipFile,
          visualKey: `art:${w.artKey}`,
        },
      );
    }
  } else if (variant === 'numero_cantidad') {
    // Exact countable quantities 1..10 (up to 10 pairs, cap to 10 so every dot count is clearly countable)
    const maxCountPairs = Math.min(pairCount, 10);
    const nums = sampleUnique([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], maxCountPairs, undefined, rng);
    const objects=worldObjects.length?worldObjects:['estrellaMar' as WorldObjectKind];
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
          visualKey: `digit:${n}`,
        },
        {
          uid: `${pairId}_qty`,
          pairId,
          kind: 'count',
          label: '',
          count: n,
          objectKind: pickRandom(objects,rng),
          spokenText: numberToSpanish(n),
          clipFile: numberClip(n),
          visualKey: `count:${n}`,
        },
      );
    }
  } else if (variant === 'suma_resultado') {
    // Sample a different decomposition for each unique result, bounded by difficulty.
    const max=[5,8,10,15,20][difficulty-1];
    const results=sampleUnique(Array.from({length:max-1},(_,i)=>i+2),Math.min(pairCount,max-1),undefined,rng);
    const picked=results.map(total=>{const a=1+Math.floor(rng()*(total-1));return [a,total-a] as [number,number];});
    for (const [a, b] of picked) {
      const sum = a + b;
      const pairId = `sum_${a}_${b}_${sum}`;
      cards.push(
        {
          uid: `${pairId}_expr`,
          pairId,
          kind: 'text',
          label: `${a} + ${b}`,
          spokenText: `${numberToSpanish(a)} más ${numberToSpanish(b)}`,
          clipFile: sumClip(a, b),
          visualKey: `expr:${a}+${b}`,
        },
        {
          uid: `${pairId}_res`,
          pairId,
          kind: 'text',
          label: String(sum),
          spokenText: numberToSpanish(sum),
          clipFile: numberClip(sum),
          visualKey: `ans:${sum}`,
        },
      );
    }
  } else if (variant === 'resta_resultado') {
    const max=[5,8,10,15,20][difficulty-1];
    const results=sampleUnique(Array.from({length:max-1},(_,i)=>i+1),Math.min(pairCount,max-1),undefined,rng);
    const picked=results.map(diff=>{const b=1+Math.floor(rng()*(max-diff));return [diff+b,b] as [number,number];});
    for (const [a, b] of picked) {
      const diff = a - b;
      const pairId = `sub_${a}_${b}_${diff}`;
      cards.push(
        {
          uid: `${pairId}_expr`,
          pairId,
          kind: 'text',
          label: `${a} − ${b}`,
          spokenText: `${numberToSpanish(a)} menos ${numberToSpanish(b)}`,
          visualKey: `expr:${a}-${b}`,
        },
        {
          uid: `${pairId}_res`,
          pairId,
          kind: 'text',
          label: String(diff),
          spokenText: numberToSpanish(diff),
          clipFile: numberClip(diff),
          visualKey: `ans:${diff}`,
        },
      );
    }
  } else if (variant === 'sonido_imagen') {
    const seenArt = new Set<string>();
    const uniqueWords = ACTIVE_WORDS.filter((w) => {
      if (seenArt.has(w.artKey)) return false;
      seenArt.add(w.artKey);
      return true;
    });
    const picked = sampleUnique(uniqueWords, pairCount, undefined, rng);
    for (const w of picked) {
      const pairId = `sndimg_${w.id}`;
      cards.push(
        {
          uid: `${pairId}_audio`,
          pairId,
          kind: 'audio',
          label: 'Escucha',
          spokenText: w.word,
          clipFile: w.clipFile,
          visualKey: `audio:${w.word}`,
        },
        {
          uid: `${pairId}_art`,
          pairId,
          kind: 'letterArt',
          label: '',
          artKey: w.artKey,
          spokenText: w.word,
          clipFile: w.clipFile,
          visualKey: `art:${w.artKey}`,
        },
      );
    }
  } else {
    // sonido_letra
    const picked = sampleUnique(ALPHABET, pairCount, undefined, rng);
    for (const a of picked) {
      const pairId = `sndlet_${a.key}`;
      cards.push(
        {
          uid: `${pairId}_audio`,
          pairId,
          kind: 'audio',
          label: 'Escucha',
          spokenText: `${a.letter} de ${a.word}`,
          clipFile: a.clipAbc,
          visualKey: `audio:${a.key}`,
        },
        {
          uid: `${pairId}_letter`,
          pairId,
          kind: 'text',
          label: a.letter,
          spokenText: `${a.letter} de ${a.word}`,
          clipFile: a.clipAbc,
          visualKey: `letter:${a.letter}`,
        },
      );
    }
  }

  return shuffle(cards, rng);
}

/* ==================== ROMPECABEZAS (TRUE SPLIT-IMAGE GRIDS 2..36) ==================== */

export type PuzzlePieceCount = 2 | 4 | 6 | 9 | 12 | 16 | 25 | 36;

export function getPuzzleGridDimensions(pieces: number): { cols: number; rows: number; total: PuzzlePieceCount } {
  if (pieces <= 2) return { cols: 2, rows: 1, total: 2 };
  if (pieces <= 4) return { cols: 2, rows: 2, total: 4 };
  if (pieces <= 6) return { cols: 3, rows: 2, total: 6 };
  if (pieces <= 9) return { cols: 3, rows: 3, total: 9 };
  if (pieces <= 12) return { cols: 4, rows: 3, total: 12 };
  if (pieces <= 16) return { cols: 4, rows: 4, total: 16 };
  if (pieces <= 25) return { cols: 5, rows: 5, total: 25 };
  return { cols: 6, rows: 6, total: 36 };
}

export interface PuzzlePieceDescriptor {
  index: number;
  row: number;
  col: number;
  /** ViewBox slice in a 600x400 master illustration */
  vx: number;
  vy: number;
  vw: number;
  vh: number;
}

export function generatePuzzlePieces(
  pieces: number,
  rng: () => number = Math.random,
): {
  cols: number;
  rows: number;
  total: PuzzlePieceCount;
  ordered: PuzzlePieceDescriptor[];
  shuffledIndices: number[];
} {
  const { cols, rows, total } = getPuzzleGridDimensions(pieces);
  const vw = 600 / cols;
  const vh = 400 / rows;
  const ordered: PuzzlePieceDescriptor[] = [];
  for (let i = 0; i < total; i++) {
    const row = Math.floor(i / cols);
    const col = i % cols;
    ordered.push({
      index: i,
      row,
      col,
      vx: col * vw,
      vy: row * vh,
      vw,
      vh,
    });
  }
  const indices = ordered.map((p) => p.index);
  let shuffledIndices = shuffle(indices, rng);
  // Guarantee at least one piece is out of place so it's never pre-solved
  if (shuffledIndices.every((v, idx) => v === idx) && shuffledIndices.length >= 2) {
    shuffledIndices = [shuffledIndices[1], shuffledIndices[0], ...shuffledIndices.slice(2)];
  }
  return { cols, rows, total, ordered, shuffledIndices };
}

/* ==================== LOGIC & COGNITIVE GAMES (ALL 11 MECHANICS) ==================== */

export type OddOneTrait = 'object' | 'category' | 'size' | 'color' | 'orientation';
export type OddOneVariant = 'normal' | 'large' | 'small' | 'tinted' | 'flipped';

export interface LogicSessionHistory {
  oddKeys: string[];
  mainKeys: string[];
  oddTraits: OddOneTrait[];
  lastOddIndex: number | null;
}

export interface LogicRound {
  kind: LogicKind;
  itemId: string;
  promptText: string;
  // compare
  leftGroup?: { kind: WorldObjectKind; count: number };
  rightGroup?: { kind: WorldObjectKind; count: number };
  middleGroup?: {kind:WorldObjectKind;count:number};
  askMore?: boolean;
  correctSide?: 'left' | 'middle' | 'right';
  // pattern
  sequence?: WorldObjectKind[];
  patternOptions?: WorldObjectKind[];
  correctObject?: WorldObjectKind;
  // oddOne
  oddItems?: {
    id: string;
    kind: WorldObjectKind;
    artKey?: string;
    variant?: OddOneVariant;
    tintBg?: string;
    tintBorder?: string;
    oddTrait?: OddOneTrait;
    isOdd: boolean;
  }[];
  // sequence (growing/temporal order)
  orderPrompt?: string;
  orderItems?: { id: string; label: string; value: number; artKey?: string; worldObj?: WorldObjectKind }[];
  // classify (belongs to group)
  categoryLabel?: string;
  categoryExamples?: string[];
  classifyOptions?: { id: string; label: string; artKey: string; belongs: boolean }[];
  // differences (find the card with the subtle difference)
  diffCards?: { id: string; baseArt: string; extraArt?: string; flipped?: boolean; isDifferent: boolean }[];
  // hidden (find target art among distractors)
  hiddenTarget?: { artKey: string; label: string };
  hiddenField?: { id: string; artKey: string; isTarget: boolean }[];
  // shadows (match silhouette to colored art)
  shadowTarget?: { artKey: string; label: string };
  shadowOptions?: { id: string; artKey: string; label: string; isCorrect: boolean }[];
  // shapes (geometric figure identification)
  shapeTarget?: { id: 'circle' | 'square' | 'triangle' | 'star' | 'diamond' | 'hexagon'; label: string };
  shapeOptions?: { id: 'circle' | 'square' | 'triangle' | 'star' | 'diamond' | 'hexagon'; label: string; isCorrect: boolean }[];
  // maze (step-by-step path choices to reach treasure)
  mazePaths?: { id: string; color: string; label: string; artKey: string; reachesGoal: boolean }[];
  mazeGoalArt?: string;
  // soundSeq (listen to sequence and pick matching visual order)
  soundSeqTargets?: { id: string; word: string; artKey: string }[];
  soundSeqOptions?: { id: string; items: { word: string; artKey: string }[]; isCorrect: boolean }[];
}

const CLASSIFY_GROUPS: {
  id: string;
  label: string;
  examples: string[];
  matches: { artKey: string; label: string }[];
  nonMatches: { artKey: string; label: string }[];
}[] = [
  {
    id: 'animales',
    label: 'Animales',
    examples: ['gato', 'oso'],
    matches: [
      { artKey: 'leon', label: 'león' },
      { artKey: 'delfin', label: 'delfín' },
      { artKey: 'pato', label: 'pato' },
      { artKey: 'vaca', label: 'vaca' },
    ],
    nonMatches: [
      { artKey: 'mesa', label: 'mesa' },
      { artKey: 'pelota', label: 'pelota' },
      { artKey: 'zapato', label: 'zapato' },
      { artKey: 'libro', label: 'libro' },
    ],
  },
  {
    id: 'frutas',
    label: 'Frutas y comida',
    examples: ['pina', 'platano'],
    matches: [
      { artKey: 'naranja', label: 'naranja' },
      { artKey: 'uva', label: 'uva' },
      { artKey: 'melon', label: 'melón' },
      { artKey: 'tomate', label: 'tomate' },
    ],
    nonMatches: [
      { artKey: 'tren', label: 'tren' },
      { artKey: 'guitarra', label: 'guitarra' },
      { artKey: 'bota', label: 'bota' },
      { artKey: 'reloj', label: 'reloj' },
    ],
  },
  {
    id: 'transporte',
    label: 'Vehículos',
    examples: ['tren', 'bici'],
    matches: [
      { artKey: 'moto', label: 'moto' },
      { artKey: 'vuelo', label: 'avión' },
    ],
    nonMatches: [
      { artKey: 'flor', label: 'flor' },
      { artKey: 'sopa', label: 'sopa' },
      { artKey: 'rana', label: 'rana' },
      { artKey: 'luna', label: 'luna' },
    ],
  },
  {
    id: 'cielo',
    label: 'Naturaleza y cielo',
    examples: ['sol', 'luna'],
    matches: [
      { artKey: 'estrella', label: 'estrella' },
      { artKey: 'nube', label: 'nube' },
      { artKey: 'flor', label: 'flor' },
    ],
    nonMatches: [
      { artKey: 'dado', label: 'dado' },
      { artKey: 'silla', label: 'silla' },
      { artKey: 'taza', label: 'taza' },
      { artKey: 'lapiz', label: 'lápiz' },
    ],
  },
];

/** Explicit catalog categories, with no ambiguous "not in category" labels. */
export const EXPANDED_CLASSIFY_GROUPS=[
  ...CLASSIFY_GROUPS,
  ...([
    {id:'animales_extra',label:'Animales',category:'animal'},
    {id:'comida_extra',label:'Alimentos',category:'comida'},
    {id:'vehiculos_extra',label:'Vehículos',category:'transporte'},
    {id:'lugares_extra',label:'Lugares',category:'lugar'},
  ] as const).map(group=>{
    const excludedMembers=NON_CLASSIFY_MEMBER_ART_KEYS[group.category];
    const matches=Object.values(ILLUSTRATION_CATALOG)
      .filter(e=>e.category===group.category&&isConcreteImageArtKey(e.id)&&!excludedMembers?.has(e.id))
      .map(e=>({artKey:e.id,label:e.word}));
    const nonMatches=Object.values(ILLUSTRATION_CATALOG)
      .filter(e=>e.category!==group.category&&e.category!=='area'&&e.category!=='fantasia'&&e.category!=='persona'&&isConcreteImageArtKey(e.id))
      .map(e=>({artKey:e.id,label:e.word}));
    return {id:group.id,label:group.label,examples:matches.slice(0,2).map(e=>e.artKey),matches:matches.slice(2),nonMatches};
  })
].filter(g=>g.matches.length>0&&g.nonMatches.length>=3);

/** Grupos activos en runtime: excluye cuarentena §40 (lugares_extra) hasta recibir clip Muse dedicado. */
export const ACTIVE_CLASSIFY_GROUPS = EXPANDED_CLASSIFY_GROUPS.filter(
  (g) => !PENDING_AUDIO_QUARANTINED_CLASSIFY_GROUP_IDS.has(g.id),
);

const SHAPE_BANK: { id: 'circle' | 'square' | 'triangle' | 'star' | 'diamond' | 'hexagon'; label: string; article: 'un' | 'una' }[] = [
  { id: 'circle', label: 'círculo', article: 'un' },
  { id: 'square', label: 'cuadrado', article: 'un' },
  { id: 'triangle', label: 'triángulo', article: 'un' },
  { id: 'star', label: 'estrella', article: 'una' },
  { id: 'diamond', label: 'rombo', article: 'un' },
  { id: 'hexagon', label: 'hexágono', article: 'un' },
];

export const ALL_LOGIC_KINDS: LogicKind[] = [
  'compare',
  'pattern',
  'oddOne',
  'sequence',
  'classify',
  'differences',
  'hidden',
  'shadows',
  'shapes',
  'maze',
  'soundSeq',
];

const ODD_ASYMMETRIC_KEYS: readonly string[] = [
  'pato', 'tren', 'bici', 'zapato', 'guitarra', 'elefante', 'leon', 'delfin',
  'taza', 'mano', 'conejo', 'gato', 'perro', 'vaca', 'mono', 'oso', 'rana', 'bota', 'pala',
];

const ODD_COLOR_TINTS: readonly { bg: string; border: string }[] = [
  { bg: '#dbeafe', border: '#2563eb' },
  { bg: '#fce7f3', border: '#db2777' },
  { bg: '#fef3c7', border: '#d97706' },
  { bg: '#dcfce7', border: '#16a34a' },
  { bg: '#ede9fe', border: '#7c3aed' },
];

const ALL_ODD_TRAITS: readonly OddOneTrait[] = ['object', 'category', 'size', 'color', 'orientation'];

function placeOddAtVariedIndex<T>(
  normals: T[],
  odd: T,
  lastOddIndex: number | null,
  rng: () => number,
): { items: T[]; oddIndex: number } {
  const total = normals.length + 1;
  const candidateIndices = Array.from({ length: total }, (_, idx) => idx);
  const allowed =
    total > 1 && lastOddIndex !== null
      ? candidateIndices.filter((idx) => idx !== lastOddIndex)
      : candidateIndices;
  const oddIndex = pickRandom(allowed, rng);
  const shuffledNormals = shuffle(normals, rng);
  const items = [...shuffledNormals.slice(0, oddIndex), odd, ...shuffledNormals.slice(oddIndex)];
  return { items, oddIndex };
}

export function generateLogicRound(
  difficulty: ConcreteDifficulty,
  worldObjects: WorldObjectKind[],
  forcedKind?: LogicKind,
  rng: () => number = Math.random,
  roundIndex = 1,
  sessionHistory?: LogicSessionHistory,
): LogicRound {
  const kind = forcedKind ?? ALL_LOGIC_KINDS[(roundIndex - 1) % ALL_LOGIC_KINDS.length];
  const uniqueObjs = Array.from(new Set(worldObjects));
  const safeObjs: WorldObjectKind[] =
    uniqueObjs.length >= 3 ? uniqueObjs : ['estrellaMar', 'coronaHielo', 'gemaAzul', 'florMagica'];

  if (kind === 'compare') {
    const max = difficulty <= 2 ? 5 : difficulty === 3 ? 7 : 9;
    const obj = pickRandom(safeObjs, rng);
    const askMore = roundIndex % 2 === 1;
    const [left,middle,right]=sampleUnique(Array.from({length:max},(_,i)=>i+1),3,undefined,rng);
    const counts=[left,middle,right];
    const winner=askMore?Math.max(...counts):Math.min(...counts);
    const correctSide=(['left','middle','right'] as const)[counts.indexOf(winner)];
    return {
      kind: 'compare',
      itemId: `logic_compare_${left}_${right}_${askMore ? 'more' : 'less'}`, // Preserve evidence ID format.
      promptText: askMore
        ? '¿En qué caja hay MÁS dibujos? Toca la que tiene más.'
        : '¿En qué caja hay MENOS dibujos? Toca la que tiene menos.',
      leftGroup: { kind: obj, count: left },
      rightGroup: { kind: obj, count: right },
      middleGroup: {kind:obj,count:middle},
      askMore,
      correctSide,
    };
  }

  if (kind === 'pattern') {
    const picked = sampleUnique(safeObjs, 3, undefined, rng);
    const [a, b, c] = picked;
    const templates=difficulty<=1?[[a,b]]:difficulty===2?[[a,b],[a,a,b],[a,b,b]]:difficulty<=4?[[a,b,c],[a,a,b],[a,b,b],[a,b,a,c]]:[[a,b,c],[a,a,b,b],[a,b,a,c],[a,b,c,b],[a,a,b,c]];
    const unit=templates[(roundIndex-1)%templates.length];
    const length=unit.length*2-1+(roundIndex%2);
    const sequence=Array.from({length},(_,i)=>unit[i%unit.length]);
    const correctObject=unit[length%unit.length];
    return {
      kind: 'pattern',
      itemId: `logic_pattern_${unit.join('_')}_${length}`,
      promptText: 'Observa el orden. ¿Qué dibujo sigue en el patrón?',
      sequence,
      patternOptions: shuffle(picked.slice(0, 3), rng),
      correctObject,
    };
  }

  if (kind === 'oddOne') {
    const total = difficulty <= 2 ? 4 : 6;
    const usedOdd = new Set(sessionHistory?.oddKeys ?? []);
    const usedMain = new Set(sessionHistory?.mainKeys ?? []);
    const lastOddKey = sessionHistory?.oddKeys.at(-1);
    const lastMainKey = sessionHistory?.mainKeys.at(-1);
    const lastTrait = sessionHistory?.oddTraits.at(-1);
    const traitCounts = new Map<OddOneTrait, number>(ALL_ODD_TRAITS.map((t) => [t, 0]));
    for (const t of sessionHistory?.oddTraits ?? []) traitCounts.set(t, (traitCounts.get(t) ?? 0) + 1);

    const eligibleTraits = ALL_ODD_TRAITS.filter((t) => t !== lastTrait);
    const minTraitCount = Math.min(...eligibleTraits.map((t) => traitCounts.get(t) ?? 0));
    const preferredTraits = eligibleTraits.filter((t) => (traitCounts.get(t) ?? 0) === minTraitCount);
    const trait = pickRandom(preferredTraits.length ? preferredTraits : eligibleTraits, rng);

    const fallbackKind = safeObjs[0];
    let mainKey = '';
    let oddKey = '';
    let normals: NonNullable<LogicRound['oddItems']> = [];
    let oddItem: NonNullable<LogicRound['oddItems']>[number];

    const galleryByCat = new Map<string, string[]>();
    for (const entry of UNIQUE_IMAGE_GALLERY) {
      const cat = ILLUSTRATION_CATALOG[entry.artKey]?.category;
      if (!cat || cat === 'area') continue;
      const list = galleryByCat.get(cat) ?? [];
      list.push(entry.artKey);
      galleryByCat.set(cat, list);
    }
    const largeCats = [...galleryByCat.entries()].filter(([, list]) => list.length >= total);

    const usedBaseOdd = new Set((sessionHistory?.oddKeys ?? []).map((x) => x.split(':')[0]));
    const usedBaseMain = new Set((sessionHistory?.mainKeys ?? []).map((x) => x.split(':').at(-1) ?? x));
    const lastBaseOdd = lastOddKey?.split(':')[0];
    const lastBaseMain = lastMainKey?.split(':').at(-1);

    const pickUnusedArt = (pool: string[], excludeKey?: string): string => {
      const fresh = pool.filter((k) => !usedBaseOdd.has(k) && !usedBaseMain.has(k) && k !== excludeKey && k !== lastBaseOdd && k !== lastBaseMain);
      if (fresh.length) return pickRandom(fresh, rng);
      const nonLast = pool.filter((k) => !usedBaseOdd.has(k) && k !== excludeKey && k !== lastBaseOdd);
      if (nonLast.length) return pickRandom(nonLast, rng);
      return pickRandom(pool.filter((k) => k !== excludeKey && k !== lastBaseOdd), rng);
    };

    if (trait === 'category' && largeCats.length >= 2) {
      const mainCatEntry = pickRandom(largeCats, rng);
      const otherCats = largeCats.filter(([c]) => c !== mainCatEntry[0]);
      const oddCatEntry = pickRandom(otherCats, rng);
      const mainPool = mainCatEntry[1].filter((k) => k !== lastMainKey);
      const chosenNormals = sampleUnique(
        mainPool.length >= total - 1 ? mainPool : mainCatEntry[1],
        total - 1,
        undefined,
        rng,
      );
      const oddArt = pickUnusedArt(oddCatEntry[1]);
      mainKey = `cat:${mainCatEntry[0]}:${chosenNormals[0]}`;
      oddKey = oddArt;
      normals = chosenNormals.map((artKey, i) => ({
        id: `same_${i}`,
        kind: fallbackKind,
        artKey,
        variant: 'normal',
        oddTrait: 'category',
        isOdd: false,
      }));
      oddItem = {
        id: 'odd_target',
        kind: fallbackKind,
        artKey: oddArt,
        variant: 'normal',
        oddTrait: 'category',
        isOdd: true,
      };
    } else if (trait === 'size') {
      const pool = UNIQUE_IMAGE_GALLERY.map((g) => g.artKey);
      const chosenArt = pickUnusedArt(pool);
      const isLarge = rng() < 0.5;
      mainKey = `size:${chosenArt}`;
      oddKey = `${chosenArt}:${isLarge ? 'large' : 'small'}`;
      normals = Array.from({ length: total - 1 }, (_, i) => ({
        id: `same_${i}`,
        kind: fallbackKind,
        artKey: chosenArt,
        variant: isLarge ? 'small' : 'large',
        oddTrait: 'size',
        isOdd: false,
      }));
      oddItem = {
        id: 'odd_target',
        kind: fallbackKind,
        artKey: chosenArt,
        variant: isLarge ? 'large' : 'small',
        oddTrait: 'size',
        isOdd: true,
      };
    } else if (trait === 'color') {
      const pool = UNIQUE_IMAGE_GALLERY.map((g) => g.artKey);
      const chosenArt = pickUnusedArt(pool);
      const tint = ODD_COLOR_TINTS[Math.floor(rng() * ODD_COLOR_TINTS.length)];
      mainKey = `color:${chosenArt}`;
      oddKey = `${chosenArt}:${tint.bg}`;
      normals = Array.from({ length: total - 1 }, (_, i) => ({
        id: `same_${i}`,
        kind: fallbackKind,
        artKey: chosenArt,
        variant: 'normal',
        tintBg: '#fffdf8',
        tintBorder: '#e2d7c5',
        oddTrait: 'color',
        isOdd: false,
      }));
      oddItem = {
        id: 'odd_target',
        kind: fallbackKind,
        artKey: chosenArt,
        variant: 'tinted',
        tintBg: tint.bg,
        tintBorder: tint.border,
        oddTrait: 'color',
        isOdd: true,
      };
    } else if (trait === 'orientation') {
      const validAsym = ODD_ASYMMETRIC_KEYS.filter((k) => Boolean(ILLUSTRATION_CATALOG[k]));
      const chosenArt = pickUnusedArt(validAsym);
      mainKey = `orient:${chosenArt}`;
      oddKey = `${chosenArt}:flipped`;
      normals = Array.from({ length: total - 1 }, (_, i) => ({
        id: `same_${i}`,
        kind: fallbackKind,
        artKey: chosenArt,
        variant: 'normal',
        oddTrait: 'orientation',
        isOdd: false,
      }));
      oddItem = {
        id: 'odd_target',
        kind: fallbackKind,
        artKey: chosenArt,
        variant: 'flipped',
        oddTrait: 'orientation',
        isOdd: true,
      };
    } else {
      const unusedOddWorldObjs = safeObjs.filter((o) => !usedOdd.has(o) && o !== lastOddKey);
      const unusedMainWorldObjs = safeObjs.filter((o) => !usedMain.has(o) && o !== lastMainKey);
      if (unusedOddWorldObjs.length > 0 && unusedMainWorldObjs.length > 0 && safeObjs.length >= 2) {
        const oddObj = pickRandom(unusedOddWorldObjs, rng);
        const mainPool = unusedMainWorldObjs.filter((o) => o !== oddObj);
        const mainObj = mainPool.length
          ? pickRandom(mainPool, rng)
          : pickRandom(safeObjs.filter((o) => o !== oddObj), rng);
        mainKey = mainObj;
        oddKey = oddObj;
        normals = Array.from({ length: total - 1 }, (_, i) => ({
          id: `same_${i}`,
          kind: mainObj,
          variant: 'normal',
          oddTrait: 'object',
          isOdd: false,
        }));
        oddItem = {
          id: 'odd_target',
          kind: oddObj,
          variant: 'normal',
          oddTrait: 'object',
          isOdd: true,
        };
      } else {
        const pool = UNIQUE_IMAGE_GALLERY.map((g) => g.artKey);
        const mainArt = pickUnusedArt(pool);
        const oddArt = pickUnusedArt(pool, mainArt);
        mainKey = mainArt;
        oddKey = oddArt;
        normals = Array.from({ length: total - 1 }, (_, i) => ({
          id: `same_${i}`,
          kind: fallbackKind,
          artKey: mainArt,
          variant: 'normal',
          oddTrait: 'object',
          isOdd: false,
        }));
        oddItem = {
          id: 'odd_target',
          kind: fallbackKind,
          artKey: oddArt,
          variant: 'normal',
          oddTrait: 'object',
          isOdd: true,
        };
      }
    }

    const { items, oddIndex } = placeOddAtVariedIndex(
      normals,
      oddItem,
      sessionHistory?.lastOddIndex ?? null,
      rng,
    );
    if (sessionHistory) {
      sessionHistory.oddKeys.push(oddKey);
      sessionHistory.mainKeys.push(mainKey);
      sessionHistory.oddTraits.push(trait);
      sessionHistory.lastOddIndex = oddIndex;
    }

    return {
      kind: 'oddOne',
      itemId: `logic_odd_${trait}_${mainKey}_${oddKey}`,
      promptText: 'Mira bien todos los dibujos y toca el que es DIFERENTE.',
      oddItems: items,
    };
  }

  if (kind === 'sequence') {
    const obj = pickRandom(safeObjs, rng);
    const size=difficulty<=2?3:4;
    const max=difficulty<=2?5:difficulty===3?7:9;
    const values=sampleUnique(Array.from({length:max},(_,i)=>i+1),size,undefined,rng).sort((a,b)=>a-b);
    const orderItems = shuffle(
      values.map((v) => ({
        id: `seq_${v}`,
        label: String(v),
        value: v,
        worldObj: obj,
      })),
      rng,
    );
    return {
      kind: 'sequence',
      itemId: `logic_seq_${values.join('_')}`,
      promptText: 'Toca los grupos del más pequeño al más grande.',
      orderPrompt: 'Ordena de menor a mayor',
      orderItems,
    };
  }

  if (kind === 'classify') {
    const grp = pickRandom(ACTIVE_CLASSIFY_GROUPS, rng);
    const good = pickRandom(grp.matches, rng);
    const bads = sampleUnique(grp.nonMatches, difficulty <= 2 ? 2 : 3, undefined, rng);
    return {
      kind: 'classify',
      itemId: `logic_classify_${grp.id}_${good.artKey}`,
      promptText: `¿Cuál de estos pertenece al grupo de ${grp.label}?`,
      categoryLabel: grp.label,
      categoryExamples: grp.examples,
      classifyOptions: shuffle(
        [
          { id: good.artKey, label: good.label, artKey: good.artKey, belongs: true },
          ...bads.map((b) => ({ id: b.artKey, label: b.label, artKey: b.artKey, belongs: false })),
        ],
        rng,
      ),
    };
  }

  if (kind === 'differences') {
    const [base, extra] = sampleUnique(UNIQUE_IMAGE_GALLERY, 2, undefined, rng);
    const total = difficulty <= 2 ? 3 : 4;
    const diffCards = Array.from({ length: total }, (_, idx) => ({
      id: idx === 0 ? 'diff_winner' : `diff_same_${idx}`,
      baseArt: base.artKey,
      extraArt: idx === 0 ? extra.artKey : undefined,
      isDifferent: idx === 0,
    }));
    return {
      kind: 'differences',
      itemId: `logic_diff_${base.artKey}_${extra.artKey}`,
      promptText: 'Encuentra las diferencias entre las dos escenas.',
      diffCards: shuffle(diffCards, rng),
    };
  }

  if (kind === 'hidden') {
    const picked = sampleUnique(UNIQUE_IMAGE_GALLERY, difficulty <= 2 ? 6 : 8, undefined, rng);
    const target = picked[0];
    const field = picked.map((it, idx) => ({
      id: idx === 0 ? `hidden_target_${it.artKey}` : `hidden_d_${idx}_${it.artKey}`,
      artKey: it.artKey,
      isTarget: idx === 0,
    }));
    return {
      kind: 'hidden',
      itemId: `logic_hidden_${target.artKey}`,
      promptText: `¡Ojos de detective! Encuentra dónde está escondido: ${target.word}.`,
      hiddenTarget: { artKey: target.artKey, label: target.word },
      hiddenField: shuffle(field, rng),
    };
  }

  if (kind === 'shadows') {
    const picked = sampleUnique(UNIQUE_IMAGE_GALLERY, difficulty <= 2 ? 3 : 4, undefined, rng);
    const target = picked[0];
    return {
      kind: 'shadows',
      itemId: `logic_shadow_${target.artKey}`,
      promptText: '¿De qué dibujo es esta sombra mágica? Tócalo.',
      shadowTarget: { artKey: target.artKey, label: target.word },
      shadowOptions: shuffle(
        picked.map((it, idx) => ({
          id: it.artKey,
          artKey: it.artKey,
          label: it.word,
          isCorrect: idx === 0,
        })),
        rng,
      ),
    };
  }

  if (kind === 'shapes') {
    const pool = difficulty <= 2 ? SHAPE_BANK.slice(0, 4) : SHAPE_BANK;
    const picked = sampleUnique(pool, difficulty <= 2 ? 3 : 4, undefined, rng);
    const target = picked[0];
    return {
      kind: 'shapes',
      itemId: `logic_shape_${target.id}`,
      promptText: `Toca la figura que es ${target.article} ${target.label}.`,
      shapeTarget: target,
      shapeOptions: shuffle(
        picked.map((s, idx) => ({
          ...s,
          isCorrect: idx === 0,
        })),
        rng,
      ),
    };
  }

  if (kind === 'maze') {
    const goal = pickRandom(UNIQUE_IMAGE_GALLERY, rng);
    const winner=Math.floor(rng()*3);
    const paths = shuffle(
      [
        { id: 'camino_sol', color: '#f59e0b', label: 'Camino dorado', artKey: 'sol', reachesGoal: false },
        { id: 'camino_nube', color: '#38bdf8', label: 'Camino azul', artKey: 'nube', reachesGoal: false },
        { id: 'camino_flor', color: '#ec4899', label: 'Camino rosa', artKey: 'flor', reachesGoal: false },
      ].map((path,i)=>({...path,reachesGoal:i===winner})),
      rng,
    );
    return {
      kind: 'maze',
      itemId: `logic_maze_${goal.artKey}_${roundIndex}`,
      promptText: 'Recorre el laberinto hasta llegar al tesoro.',
      mazePaths: paths,
      mazeGoalArt: goal.artKey,
    };
  }

  // soundSeq
  const seqLen = difficulty <= 2 ? 2 : difficulty<=4?3:4;
  const picked = sampleUnique(UNIQUE_IMAGE_GALLERY, seqLen + 1, undefined, rng);
  const targets = picked.slice(0, seqLen).map((it) => ({ id: it.artKey, word: it.word, artKey: it.artKey }));
  const wrong1 = [...targets].reverse();
  const wrong2 = [picked[seqLen], ...targets.slice(1)].map((it) => ({ word: it.word, artKey: it.artKey }));
  return {
    kind: 'soundSeq',
    itemId: `logic_soundseq_${targets.map((t) => t.id).join('_')}`,
    promptText: `Escucha el orden: ${targets.map((t) => t.word).join(', ')}. Toca la tarjeta con ese mismo orden.`,
    soundSeqTargets: targets,
    soundSeqOptions: shuffle(
      [
        { id: 'seq_correct', items: targets.map(({ word, artKey }) => ({ word, artKey })), isCorrect: true },
        { id: 'seq_rev', items: wrong1.map(({ word, artKey }) => ({ word, artKey })), isCorrect: false },
        { id: 'seq_alt', items: wrong2, isCorrect: false },
      ],
      rng,
    ),
  };
}
