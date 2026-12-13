import {
  AreaId,
  AttemptRecord,
  ConcreteDifficulty,
  DifficultyMode,
  ItemCategory,
  ItemMastery,
  Profile,
  SkillProgress,
} from '../types/lea';

export interface AdaptiveGuidance {
  showHint: boolean;
  showDemonstration: boolean;
  recommendation: 'advance' | 'maintain' | 'reinforce' | 'insufficient_data';
  reason: string;
}

export interface AdaptiveSelectionResult<T> {
  chosen: T;
  reason: 'confusion' | 'reinforce' | 'spaced_review' | 'new_content' | 'balanced';
  confusedDistractorIds: string[];
}

const MODE_TO_LEVEL: Record<Exclude<DifficultyMode, 'auto'>, ConcreteDifficulty> = {
  principiante: 1,
  facil: 2,
  intermedio: 3,
  avanzado: 4,
  experto: 5,
};

const RECENT_ITEM_WINDOW = 8;
const RECENT_SKILL_WINDOW = 12;

export function createInitialSkillProgress(
  skillId: string,
  area: AreaId,
  now = Date.now(),
): SkillProgress {
  return {
    skillId,
    area,
    attempts: 0,
    correct: 0,
    firstTryCorrect: 0,
    assistedCorrect: 0,
    recentAutonomous: [],
    sessionsCompleted: 0,
    historicalMastery: 0,
    recentMastery: 0,
    mastery: 0,
    level: 1,
    confusions: {},
    lastPracticedAt: now,
    nextReviewAt: now,
  };
}

export function createInitialItemMastery(
  itemId: string,
  category: ItemCategory,
  area: AreaId,
  skillId: string,
  now = Date.now(),
): ItemMastery {
  return {
    itemId,
    category,
    area,
    skillId,
    attempts: 0,
    correct: 0,
    firstTryCorrect: 0,
    assistedCorrect: 0,
    recentAutonomous: [],
    historicalMastery: 0,
    recentMastery: 0,
    mastery: 0,
    confusions: {},
    lastPracticedAt: now,
    nextReviewAt: now,
  };
}

/** Avoid crediting a different learning activity with an identically named item. */
export function masteryEvidenceId(area:AreaId,itemId:string):string {
  if(area==='escritura'&&itemId.startsWith('num_'))return 'trace_'+itemId;
  if(area==='memorama'&&/^(num_|sub_|add_)/.test(itemId))return 'memory_'+itemId;
  if(area==='cuentos'&&/^(phrase_|listen_phrase_|order_phrase_)/.test(itemId))return 'story_'+itemId;
  return itemId;
}

export function inferItemCategory(area: AreaId, itemId: string): ItemCategory {
  if (area === 'escritura') return 'writing';
  if (area === 'memorama') return 'memory';
  if (area === 'cuentos') return 'story';
  if (itemId.startsWith('phoneme_') || itemId.startsWith('rhyme_') || itemId.startsWith('sylcount_')) return 'phoneme';
  if (itemId.startsWith('phrase_')||itemId.startsWith('listen_phrase_')||itemId.startsWith('order_phrase_')) return 'phrase';
  if (itemId.startsWith('fam_')) return 'syllableFamily';
  if (itemId.startsWith('add_')) return 'mathAdd';
  if (itemId.startsWith('sub_')) return 'mathSub';
  if (itemId.startsWith('count_') || itemId.startsWith('num_')) return 'number';
  if (area === 'abc') {
    const clean = itemId.replace(/^abc_/, '').toLowerCase();
    return ['a', 'e', 'i', 'o', 'u'].includes(clean) ? 'vowel' : 'letter';
  }
  if (area === 'mono') return 'syllable';
  if (area === 'silabas') return 'word';
  if (area === 'numeros') return 'number';
  if (area === 'sumas') return 'mathAdd';
  if (area === 'restas') return 'mathSub';
  if (area === 'rompecabezas') return 'puzzle';
  return 'logic';
}

/**
 * Resolves the effective concrete difficulty (1..5) for a given area & skill.
 * Respects parent per-area manual override > global manual override > adaptive skill level.
 */
export function resolveEffectiveDifficulty(
  profile: Profile,
  area: AreaId,
  skillId: string,
): ConcreteDifficulty {
  const areaOverride = profile.areaDifficulty[area];
  if (areaOverride && areaOverride !== 'auto') {
    return MODE_TO_LEVEL[areaOverride];
  }
  if (profile.difficultyMode !== 'auto') {
    return MODE_TO_LEVEL[profile.difficultyMode];
  }
  const progress = profile.skills[skillId];
  return progress ? progress.level : 1;
}

/**
 * Computes weighted mastery blending recent performance (70%) and historical mastery (30%)
 * so old mistakes never trap a child who has clearly improved, while still requiring
 * sufficient evidence before declaring mastery.
 */
function computeBlendedMastery(
  attempts: number,
  firstTryCorrect: number,
  assistedCorrect: number,
  recentAutonomous: boolean[],
  minEvidence: number,
): { historicalMastery: number; recentMastery: number; mastery: number } {
  if (attempts === 0) {
    return { historicalMastery: 0, recentMastery: 0, mastery: 0 };
  }
  const histAuto = (firstTryCorrect / attempts) * 100;
  const assistedBonus = Math.min(10, (assistedCorrect / attempts) * 18);
  const historicalMastery = Math.round(Math.min(100, histAuto * 0.9 + assistedBonus));

  const recentHits = recentAutonomous.filter(Boolean).length;
  const recentMastery =
    recentAutonomous.length > 0
      ? Math.round((recentHits / recentAutonomous.length) * 100)
      : historicalMastery;

  const evidenceFactor = Math.min(1, attempts / minEvidence);
  const blended = recentAutonomous.length >= 3
    ? recentMastery * 0.72 + historicalMastery * 0.28
    : historicalMastery;

  const mastery = Math.round(Math.min(100, blended * evidenceFactor));
  return { historicalMastery, recentMastery, mastery };
}

/**
 * Pure update of a SkillProgress record when an attempt completes.
 * Strictly honors `attempt.firstTry` (never counting a post-error retry as 1st-try autonomous).
 */
export function recordAttemptOnSkill(
  current: SkillProgress,
  attempt: Pick<AttemptRecord, 'correct' | 'firstTry' | 'assisted' | 'confusedWith' | 'itemId' | 'timestamp'>,
): SkillProgress {
  const attempts = current.attempts + 1;
  const isAutonomousFirstTry = attempt.correct && attempt.firstTry && !attempt.assisted;
  const correct = current.correct + (attempt.correct ? 1 : 0);
  const firstTryCorrect = current.firstTryCorrect + (isAutonomousFirstTry ? 1 : 0);
  const assistedCorrect =
    current.assistedCorrect + (attempt.correct && attempt.assisted ? 1 : 0);

  const recentAutonomous = [
    ...(current.recentAutonomous ?? []),
    isAutonomousFirstTry,
  ].slice(-RECENT_SKILL_WINDOW);

  const confusions = { ...current.confusions };
  if (!attempt.correct && attempt.confusedWith && attempt.confusedWith !== attempt.itemId) {
    const pairKey = [attempt.itemId, attempt.confusedWith].sort().join('↔');
    confusions[pairKey] = (confusions[pairKey] || 0) + 1;
  }

  const { historicalMastery, recentMastery, mastery } = computeBlendedMastery(
    attempts,
    firstTryCorrect,
    assistedCorrect,
    recentAutonomous,
    8,
  );

  return {
    ...current,
    attempts,
    correct,
    firstTryCorrect,
    assistedCorrect,
    recentAutonomous,
    historicalMastery,
    recentMastery,
    mastery,
    confusions,
    lastPracticedAt: attempt.timestamp,
  };
}

/**
 * Pure update of granular ItemMastery (for a specific letter, syllable, number, word, op, etc.)
 * including per-item spaced repetition interval and confusion counter decay on autonomous success.
 */
export function recordAttemptOnItem(
  current: ItemMastery,
  attempt: Pick<AttemptRecord, 'correct' | 'firstTry' | 'assisted' | 'confusedWith' | 'timestamp'>,
): ItemMastery {
  const attempts = current.attempts + 1;
  const isAutonomousFirstTry = attempt.correct && attempt.firstTry && !attempt.assisted;
  const correct = current.correct + (attempt.correct ? 1 : 0);
  const firstTryCorrect = current.firstTryCorrect + (isAutonomousFirstTry ? 1 : 0);
  const assistedCorrect =
    current.assistedCorrect + (attempt.correct && attempt.assisted ? 1 : 0);

  const recentAutonomous = [
    ...(current.recentAutonomous ?? []),
    isAutonomousFirstTry,
  ].slice(-RECENT_ITEM_WINDOW);

  const confusions = { ...current.confusions };
  if (!attempt.correct && attempt.confusedWith && attempt.confusedWith !== current.itemId) {
    confusions[attempt.confusedWith] = (confusions[attempt.confusedWith] || 0) + 1;
  } else if (isAutonomousFirstTry) {
    // Gently decay resolved confusions as the child proves autonomous mastery
    for (const key of Object.keys(confusions)) {
      if (confusions[key] > 1) {
        confusions[key] -= 1;
      } else {
        delete confusions[key];
      }
    }
  }

  const { historicalMastery, recentMastery, mastery } = computeBlendedMastery(
    attempts,
    firstTryCorrect,
    assistedCorrect,
    recentAutonomous,
    3,
  );

  // Per-item spaced repetition schedule
  let reviewHours = 12;
  if (!attempt.correct) {
    reviewHours = 0; // Immediate / same-session reinforcement priority
  } else if (isAutonomousFirstTry && recentMastery >= 80 && attempts >= 3) {
    reviewHours = 72;
  } else if (isAutonomousFirstTry) {
    reviewHours = 24;
  } else {
    reviewHours = 4; // Retry or assisted hit -> revisit soon
  }

  return {
    ...current,
    attempts,
    correct,
    firstTryCorrect,
    assistedCorrect,
    recentAutonomous,
    historicalMastery,
    recentMastery,
    mastery,
    confusions,
    lastPracticedAt: attempt.timestamp,
    nextReviewAt: attempt.timestamp + reviewHours * 3600 * 1000,
  };
}

/**
 * Adaptive weighted selector used by ALL exercise generators.
 * Actively prioritizes:
 * 1) Items with active confusions (e.g., child confused 'mi' with 'me') -> huge weight + returns confused distractors
 * 2) Items with low recent mastery (< 70%)
 * 3) Items due for spaced repetition (nextReviewAt <= now)
 * 4) Unpracticed items from the current level
 * 5) Balanced review of mastered items (so known items still appear occasionally without boredom)
 */
export function selectAdaptiveItem<T>(
  candidates: T[],
  getItemId: (item: T) => string,
  itemMasteryMap: Record<string, ItemMastery> | undefined,
  options?: {
    excludeIds?: string[];
    now?: number;
    rng?: () => number;
    preferredIds?: string[];
  },
): AdaptiveSelectionResult<T> {
  const now = options?.now ?? Date.now();
  const rng = options?.rng ?? Math.random;
  const exclude = new Set(options?.excludeIds ?? []);

  const pool = candidates.filter((c) => !exclude.has(getItemId(c)));
  const available = pool.length > 0 ? pool : candidates;
  const preferred=new Set(options?.preferredIds??[]);
  const focus=available.filter(c=>preferred.has(getItemId(c))&&((itemMasteryMap?.[getItemId(c)]?.recentMastery??0)<70||(itemMasteryMap?.[getItemId(c)]?.firstTryCorrect??0)<2));
  // Cool down recently mastered items across sessions, but never exclude a weak or due item.
  const recent=new Set(Object.values(itemMasteryMap??{}).filter(e=>e.recentMastery>=85&&e.firstTryCorrect>=2&&e.nextReviewAt>now&&Object.keys(e.confusions??{}).length===0).sort((a,b)=>b.lastPracticedAt-a.lastPracticedAt).slice(0,8).map(e=>e.itemId));
  const fresh=available.filter(c=>!recent.has(getItemId(c)));
  const activePool=focus.length?focus:fresh.length?fresh:available;

  if (!itemMasteryMap || Object.keys(itemMasteryMap).length === 0) {
    const idx = Math.floor(rng() * activePool.length);
    return {
      chosen: activePool[idx],
      reason: 'new_content',
      confusedDistractorIds: [],
    };
  }

  const scored = activePool.map((item) => {
    const id = getItemId(item);
    const rec = itemMasteryMap[id];

    if (!rec || rec.attempts === 0) {
      return {
        item,
        weight: 2.2,
        reason: 'new_content' as const,
        confusedIds: [] as string[],
      };
    }

    const confusionEntries = Object.entries(rec.confusions).sort((a, b) => b[1] - a[1]);
    const totalConfusions = confusionEntries.reduce((acc, [, n]) => acc + n, 0);
    const confusedIds = confusionEntries.map(([k]) => k);

    let weight = 1.0;
    let reason: AdaptiveSelectionResult<T>['reason'] = 'balanced';

    if (totalConfusions > 0) {
      // Strong boost when the child has active confusions on this item
      weight = 6.5 + Math.min(6, totalConfusions * 2.5);
      reason = 'confusion';
    } else if (rec.recentMastery < 70) {
      weight = 4.5 + ((70 - rec.recentMastery) / 70) * 3.0;
      reason = 'reinforce';
    } else if (rec.nextReviewAt <= now) {
      weight = 3.2;
      reason = 'spaced_review';
    } else if (rec.attempts < 3) {
      weight = 2.4;
      reason = 'new_content';
    } else {
      weight = 0.85;
      reason = 'balanced';
    }

    return { item, weight, reason, confusedIds };
  });

  const totalWeight = scored.reduce((sum, s) => sum + s.weight, 0);
  let pick = rng() * totalWeight;
  let selected = scored[scored.length - 1];
  for (const s of scored) {
    pick -= s.weight;
    if (pick <= 0) {
      selected = s;
      break;
    }
  }

  return {
    chosen: selected.item,
    reason: selected.reason,
    confusedDistractorIds: selected.confusedIds,
  };
}

/**
 * Checks whether the child has demonstrated real mastery of the target items for a level
 * (preventing accidental level advancement without evidence on the actual contents).
 */
export function evaluateLevelContentEvidence(
  targetItemIds: string[],
  itemMasteryMap: Record<string, ItemMastery>,
  expectedArea?: AreaId,
): { ready: boolean; coveredCount: number; masteredCount: number; ratio: number } {
  if (targetItemIds.length === 0) {
    return { ready: true, coveredCount: 0, masteredCount: 0, ratio: 1 };
  }
  let coveredCount = 0;
  let masteredCount = 0;
  const uniqueIds=[...new Set(targetItemIds)];
  for (const id of uniqueIds) {
    const rec = itemMasteryMap[id];
    if (rec && rec.attempts > 0 && (!expectedArea||rec.area===expectedArea)) {
      coveredCount++;
      if (rec.recentMastery >= 70 && rec.firstTryCorrect >= 2) {
        masteredCount++;
      }
    }
  }
  const ratio = masteredCount / uniqueIds.length;
  return {
    ready: coveredCount === uniqueIds.length && ratio === 1,
    coveredCount,
    masteredCount,
    ratio,
  };
}

/**
 * Evaluates end-of-session progression using LEA 2.0 adaptive heuristics:
 * - Uses recent mastery (not penalized forever by old historical errors)
 * - Checks optional level content evidence before proposing advancement
 * - >= 85% autonomous accuracy with >= 2 completed sessions & >= 8 attempts -> advance level
 * - 60%..84% -> maintain & vary practice
 * - < 60% -> reinforce with more support (gently step down if above level 1)
 */
export function applySessionOutcomeToSkill(
  current: SkillProgress,
  sessionAutonomousAccuracy: number,
  now = Date.now(),
  contentEvidenceReady = true,
): { updated: SkillProgress; guidance: AdaptiveGuidance } {
  const sessionsCompleted = current.sessionsCompleted + 1;
  let level = current.level;
  let recommendation: AdaptiveGuidance['recommendation'] = 'maintain';
  let reason = 'Buen ritmo: mantenemos la práctica variada para consolidar.';

  const effectiveMastery =
    (current.recentAutonomous?.length ?? 0) >= 4
      ? Math.max(current.mastery, current.recentMastery)
      : current.mastery;

  if (current.attempts < 6) {
    recommendation = 'insufficient_data';
    reason = 'Datos insuficientes todavía para cambiar de nivel.';
  } else if (
    sessionAutonomousAccuracy >= 85 &&
    effectiveMastery >= 75 &&
    sessionsCompleted >= 2 &&
    current.attempts >= 8 &&
    contentEvidenceReady
  ) {
    if (level < 5) {
      level = (level + 1) as ConcreteDifficulty;
    }
    recommendation = 'advance';
    reason = 'Dominio autónomo sólido en desempeño reciente y varias sesiones: listo para avanzar.';
  } else if (sessionAutonomousAccuracy < 60) {
    if (level > 1 && effectiveMastery < 55) {
      level = (level - 1) as ConcreteDifficulty;
    }
    recommendation = 'reinforce';
    reason = 'Conviene reforzar con más apoyos visuales y auditivos.';
  }

  const hoursUntilReview =
    recommendation === 'advance' ? 72 : recommendation === 'maintain' ? 24 : 4;

  const updated: SkillProgress = {
    ...current,
    sessionsCompleted,
    level,
    lastPracticedAt: now,
    nextReviewAt: now + hoursUntilReview * 3600 * 1000,
  };

  return {
    updated,
    guidance: {
      showHint: false,
      showDemonstration: false,
      recommendation,
      reason,
    },
  };
}

/**
 * Determines in-round scaffolding after consecutive errors on a single item.
 * Spec §6: 2 consecutive errors -> friendly visual + spoken hint; 3+ -> gentle demonstration.
 */
export function getErrorScaffolding(consecutiveErrors: number): {
  showHint: boolean;
  showDemonstration: boolean;
} {
  return {
    showHint: consecutiveErrors >= 2,
    showDemonstration: consecutiveErrors >= 3,
  };
}

/**
 * Computes stars for a completed session: ALWAYS 1 to 3 stars (never 0 stars).
 */
export function computeSessionStars(autonomousAccuracy: number): 1 | 2 | 3 {
  if (autonomousAccuracy >= 85) return 3;
  if (autonomousAccuracy >= 55) return 2;
  return 1;
}

/**
 * Picks which items & skills are due for spaced review or need gentle reinforcement.
 */
export function getPracticeSuggestions(
  profile: Profile,
  now = Date.now(),
): { skillId: string; area: AreaId; reason: string; focusItems?: string[] }[] {
  const entries = Object.values(profile.skills);
  const itemEntries = Object.values(profile.itemMastery ?? {});

  if (entries.length === 0 && itemEntries.length === 0) {
    return [
      {
        skillId: 'math_count',
        area: 'numeros',
        reason: 'Excelente punto de inicio: contar objetos del 1 al 3 en voz alta.',
      },
      {
        skillId: 'read_abc',
        area: 'abc',
        reason: 'Explorar vocales y letras con dibujos y voz natural.',
      },
    ];
  }

  const suggestions: {
    skillId: string;
    area: AreaId;
    reason: string;
    priority: number;
    focusItems?: string[];
  }[] = [];

  for (const sk of entries) {
    const weakItems = itemEntries
      .filter(
        (it) =>
          it.skillId === sk.skillId &&
          (Object.keys(it.confusions).length > 0 || (it.attempts >= 2 && it.recentMastery < 70)),
      )
      .slice(0, 4)
      .map((it) => it.itemId);

    const effective = (sk.recentAutonomous?.length ?? 0) >= 4 ? sk.recentMastery : sk.mastery;
    if (weakItems.length > 0) {
      suggestions.push({
        skillId: sk.skillId,
        area: sk.area,
        reason: `Reforzar ítems específicos (${weakItems.join(', ')}) con apoyo visual.`,
        priority: 120 - effective,
        focusItems: weakItems,
      });
    } else if (sk.attempts >= 4 && effective < 60) {
      suggestions.push({
        skillId: sk.skillId,
        area: sk.area,
        reason: `Reforzar con calma (${effective}% desempeño reciente).`,
        priority: 100 - effective,
      });
    } else if (sk.nextReviewAt <= now) {
      suggestions.push({
        skillId: sk.skillId,
        area: sk.area,
        reason: 'Repaso espaciado recomendado para afianzar lo aprendido.',
        priority: 50,
      });
    }
  }

  return suggestions
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 4)
    .map(({ skillId, area, reason, focusItems }) => ({ skillId, area, reason, focusItems }));
}

/**
 * Returns items across the whole profile that need adaptive review right now
 * (confusions, weak recent mastery, or overdue spaced review).
 */
export function getAdaptiveReviewItems(
  profile: Profile,
  now = Date.now(),
): ItemMastery[] {
  const items = Object.values(profile.itemMastery ?? {});
  return items
    .filter(
      (it) =>
        Object.keys(it.confusions).length > 0 ||
        (it.attempts >= 2 && it.recentMastery < 70) ||
        (it.attempts >= 1 && it.nextReviewAt <= now),
    )
    .sort((a, b) => {
      const confA = Object.values(a.confusions).reduce((s, n) => s + n, 0);
      const confB = Object.values(b.confusions).reduce((s, n) => s + n, 0);
      if (confB !== confA) return confB - confA;
      return a.recentMastery - b.recentMastery;
    });
}
