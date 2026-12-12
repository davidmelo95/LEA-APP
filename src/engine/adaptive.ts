import {
  AreaId,
  AttemptRecord,
  ConcreteDifficulty,
  DifficultyMode,
  Profile,
  SkillProgress,
} from '../types/lea';

export interface AdaptiveGuidance {
  showHint: boolean;
  showDemonstration: boolean;
  recommendation: 'advance' | 'maintain' | 'reinforce' | 'insufficient_data';
  reason: string;
}

const MODE_TO_LEVEL: Record<Exclude<DifficultyMode, 'auto'>, ConcreteDifficulty> = {
  principiante: 1,
  facil: 2,
  intermedio: 3,
  avanzado: 4,
  experto: 5,
};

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
    sessionsCompleted: 0,
    mastery: 0,
    level: 1,
    confusions: {},
    lastPracticedAt: now,
    nextReviewAt: now,
  };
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
 * Pure update of a SkillProgress record when an attempt completes.
 * Explicitly separates autonomous first-try accuracy from hint-assisted answers.
 */
export function recordAttemptOnSkill(
  current: SkillProgress,
  attempt: Pick<AttemptRecord, 'correct' | 'firstTry' | 'assisted' | 'confusedWith' | 'itemId' | 'timestamp'>,
): SkillProgress {
  const attempts = current.attempts + 1;
  const correct = current.correct + (attempt.correct ? 1 : 0);
  const firstTryCorrect =
    current.firstTryCorrect + (attempt.correct && attempt.firstTry && !attempt.assisted ? 1 : 0);
  const assistedCorrect =
    current.assistedCorrect + (attempt.correct && attempt.assisted ? 1 : 0);

  const confusions = { ...current.confusions };
  if (!attempt.correct && attempt.confusedWith && attempt.confusedWith !== attempt.itemId) {
    const pairKey = [attempt.itemId, attempt.confusedWith].sort().join('↔');
    confusions[pairKey] = (confusions[pairKey] || 0) + 1;
  }

  // Autonomous ratio drives mastery; assisted answers give partial credit without declaring mastery
  const autonomousScore = (firstTryCorrect / attempts) * 100;
  const assistedBonus = Math.min(12, (assistedCorrect / attempts) * 20);
  // Require enough evidence before reaching high mastery (anti-lucky-streak safeguard)
  const evidenceFactor = Math.min(1, attempts / 8);
  const mastery = Math.round(Math.min(100, (autonomousScore * 0.88 + assistedBonus) * evidenceFactor));

  return {
    ...current,
    attempts,
    correct,
    firstTryCorrect,
    assistedCorrect,
    mastery,
    confusions,
    lastPracticedAt: attempt.timestamp,
  };
}

/**
 * Evaluates end-of-session progression using LEA 2.0 adaptive heuristics:
 * - >= 85% autonomous accuracy with >= 2 completed sessions & >= 8 total attempts -> advance level
 * - 60%..84% -> maintain & vary practice
 * - < 60% -> reinforce with more support (gently step down if above level 1)
 */
export function applySessionOutcomeToSkill(
  current: SkillProgress,
  sessionAutonomousAccuracy: number,
  now = Date.now(),
): { updated: SkillProgress; guidance: AdaptiveGuidance } {
  const sessionsCompleted = current.sessionsCompleted + 1;
  let level = current.level;
  let recommendation: AdaptiveGuidance['recommendation'] = 'maintain';
  let reason = 'Buen ritmo: mantenemos la práctica variada para consolidar.';

  if (current.attempts < 6) {
    recommendation = 'insufficient_data';
    reason = 'Datos insuficientes todavía para cambiar de nivel.';
  } else if (
    sessionAutonomousAccuracy >= 85 &&
    current.mastery >= 75 &&
    sessionsCompleted >= 2 &&
    current.attempts >= 8
  ) {
    if (level < 5) {
      level = (level + 1) as ConcreteDifficulty;
    }
    recommendation = 'advance';
    reason = 'Dominio autónomo sólido en varias sesiones: listo para el siguiente nivel.';
  } else if (sessionAutonomousAccuracy < 60) {
    if (level > 1 && current.mastery < 55) {
      level = (level - 1) as ConcreteDifficulty;
    }
    recommendation = 'reinforce';
    reason = 'Conviene reforzar con más apoyos visuales y auditivos.';
  }

  // Spaced repetition interval: mastered skills reviewed later; reinforced skills reviewed sooner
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
 * Picks which skills are due for spaced review or need gentle reinforcement.
 */
export function getPracticeSuggestions(
  profile: Profile,
  now = Date.now(),
): { skillId: string; area: AreaId; reason: string }[] {
  const entries = Object.values(profile.skills);
  if (entries.length === 0) {
    return [
      {
        skillId: 'math_count',
        area: 'numeros',
        reason: 'Excelente punto de inicio: contar objetos en voz alta.',
      },
      {
        skillId: 'read_abc',
        area: 'abc',
        reason: 'Explorar el abecedario con dibujos y voz natural.',
      },
    ];
  }

  const suggestions: { skillId: string; area: AreaId; reason: string; priority: number }[] = [];
  for (const sk of entries) {
    if (sk.attempts >= 4 && sk.mastery < 60) {
      suggestions.push({
        skillId: sk.skillId,
        area: sk.area,
        reason: `Reforzar con calma (${sk.mastery}% dominio autónomo).`,
        priority: 100 - sk.mastery,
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
    .slice(0, 3)
    .map(({ skillId, area, reason }) => ({ skillId, area, reason }));
}
