import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applySessionOutcomeToSkill,
  computeSessionStars,
  createInitialItemMastery,
  createInitialSkillProgress,
  evaluateLevelContentEvidence,
  getAdaptiveReviewItems,
  getErrorScaffolding,
  recordAttemptOnItem,
  recordAttemptOnSkill,
  resolveEffectiveDifficulty,
} from './adaptive';
import { createDefaultProfile } from '../storage/storage';

test('never counts a post-error correct answer as firstTryCorrect even without a hint', () => {
  let sk = createInitialSkillProgress('read_mono', 'mono', 1000);
  let item = createInitialItemMastery('mi', 'syllable', 'mono', 'read_mono', 1000);

  // First attempt: child confuses 'mi' with 'me'
  sk = recordAttemptOnSkill(sk, {
    correct: false,
    firstTry: true,
    assisted: false,
    itemId: 'mi',
    confusedWith: 'me',
    timestamp: 2000,
  });
  item = recordAttemptOnItem(item, {
    correct: false,
    firstTry: true,
    assisted: false,
    confusedWith: 'me',
    timestamp: 2000,
  });

  // Second attempt on same round: child gets it right WITHOUT hint, but NOT on first try
  sk = recordAttemptOnSkill(sk, {
    correct: true,
    firstTry: false,
    assisted: false,
    itemId: 'mi',
    timestamp: 3000,
  });
  item = recordAttemptOnItem(item, {
    correct: true,
    firstTry: false,
    assisted: false,
    timestamp: 3000,
  });

  assert.equal(sk.attempts, 2);
  assert.equal(sk.correct, 1);
  assert.equal(sk.firstTryCorrect, 0, 'retry without hint must NEVER increment firstTryCorrect on skill');
  assert.equal(sk.assistedCorrect, 0);
  assert.equal(sk.confusions['me↔mi'], 1);

  assert.equal(item.attempts, 2);
  assert.equal(item.correct, 1);
  assert.equal(item.firstTryCorrect, 0, 'retry without hint must NEVER increment firstTryCorrect on item');
  assert.equal(item.confusions['me'], 1);
});

test('distinguishes historical mastery from recent mastery so old mistakes do not block recovery', () => {
  let sk = createInitialSkillProgress('read_mono', 'mono', 1000);
  // 6 old mistakes
  for (let i = 0; i < 6; i++) {
    sk = recordAttemptOnSkill(sk, {
      correct: false,
      firstTry: true,
      assisted: false,
      itemId: 'mi',
      confusedWith: 'me',
      timestamp: 2000 + i * 100,
    });
  }
  const afterOldErrors = sk.recentMastery;
  assert.equal(afterOldErrors, 0);

  // 12 consecutive autonomous first-try successes later
  for (let i = 0; i < 12; i++) {
    sk = recordAttemptOnSkill(sk, {
      correct: true,
      firstTry: true,
      assisted: false,
      itemId: 'mi',
      timestamp: 10000 + i * 100,
    });
  }

  assert.equal(sk.recentMastery, 100, 'recent window should reflect full current mastery');
  assert.ok(sk.historicalMastery < sk.recentMastery, 'historical mastery preserves history while recent recovers');
  assert.ok(sk.mastery >= 80, 'blended mastery should be strong despite old errors');

  const s1 = applySessionOutcomeToSkill(sk, 95, 20000, true);
  const s2 = applySessionOutcomeToSkill(s1.updated, 95, 30000, true);
  assert.equal(s2.updated.level, 2, 'child who recovered must be allowed to advance');
});

test('requires level content evidence before advancing skill level', () => {
  let sk = createInitialSkillProgress('read_mono', 'mono', 1000);
  for (let i = 0; i < 10; i++) {
    sk = recordAttemptOnSkill(sk, {
      correct: true,
      firstTry: true,
      assisted: false,
      itemId: 'ma',
      timestamp: 2000 + i * 100,
    });
  }
  const s1 = applySessionOutcomeToSkill(sk, 100, 4000, false);
  const s2 = applySessionOutcomeToSkill(s1.updated, 100, 5000, false);
  assert.equal(s2.updated.level, 1, 'should not advance when contentEvidenceReady is false');

  const itemMap = {
    ma: { ...createInitialItemMastery('ma', 'syllable', 'mono', 'read_mono', 1000), attempts: 3, firstTryCorrect: 2, recentMastery: 90, mastery: 85 },
    me: { ...createInitialItemMastery('me', 'syllable', 'mono', 'read_mono', 1000), attempts: 2, firstTryCorrect: 2, recentMastery: 80, mastery: 75 },
    mi: { ...createInitialItemMastery('mi', 'syllable', 'mono', 'read_mono', 1000), attempts: 2, firstTryCorrect: 2, recentMastery: 75, mastery: 72 },
  };
  const weakEvidence = evaluateLevelContentEvidence(['ma', 'me', 'mi', 'mo', 'mu'], { ma: itemMap.ma });
  assert.equal(weakEvidence.ready, false);

  const partialEvidence = evaluateLevelContentEvidence(['ma', 'me', 'mi', 'mo', 'mu'], itemMap);
  assert.equal(partialEvidence.ready, false);
  const solidEvidence = evaluateLevelContentEvidence(['ma', 'me', 'mi'], itemMap);
  assert.equal(solidEvidence.ready, true);
  assert.equal(evaluateLevelContentEvidence(['ma'],{ma:{...itemMap.ma,firstTryCorrect:1}},'mono').ready,false);
  assert.equal(evaluateLevelContentEvidence(['ma'],itemMap,'numeros').ready,false);
});

test('decays item confusions gently upon autonomous mastery and surfaces overdue items in getAdaptiveReviewItems', () => {
  const now = 100_000;
  let mi = createInitialItemMastery('mi', 'syllable', 'mono', 'read_mono', now - 10_000);
  mi = recordAttemptOnItem(mi, { correct: false, firstTry: true, assisted: false, confusedWith: 'me', timestamp: now - 9000 });
  mi = recordAttemptOnItem(mi, { correct: false, firstTry: true, assisted: false, confusedWith: 'me', timestamp: now - 8000 });
  assert.equal(mi.confusions['me'], 2);

  mi = recordAttemptOnItem(mi, { correct: true, firstTry: true, assisted: false, timestamp: now - 7000 });
  assert.equal(mi.confusions['me'], 1);

  const overdue = {
    ...createInitialItemMastery('sa', 'syllable', 'mono', 'read_mono', now - 90_000),
    attempts: 4,
    recentMastery: 90,
    mastery: 85,
    nextReviewAt: now - 5000,
  };
  const masteredFuture = {
    ...createInitialItemMastery('ma', 'syllable', 'mono', 'read_mono', now - 1000),
    attempts: 5,
    recentMastery: 100,
    mastery: 95,
    nextReviewAt: now + 999_999,
  };

  const profile = createDefaultProfile();
  profile.itemMastery = { mi, sa: overdue, ma: masteredFuture };

  const reviewList = getAdaptiveReviewItems(profile, now);
  assert.equal(reviewList.length, 2, 'only confused and overdue items should be returned');
  assert.equal(reviewList[0].itemId, 'mi', 'active confusion must rank first');
  assert.equal(reviewList[1].itemId, 'sa', 'overdue spaced review item must rank second');
});

test('error scaffolding triggers hint at 2 errors and demonstration at 3 errors', () => {
  assert.deepEqual(getErrorScaffolding(1), { showHint: false, showDemonstration: false });
  assert.deepEqual(getErrorScaffolding(2), { showHint: true, showDemonstration: false });
  assert.deepEqual(getErrorScaffolding(3), { showHint: true, showDemonstration: true });
});

test('stars are always 1 to 3, never 0', () => {
  assert.equal(computeSessionStars(0), 1);
  assert.equal(computeSessionStars(50), 1);
  assert.equal(computeSessionStars(65), 2);
  assert.equal(computeSessionStars(90), 3);
});

test('manual difficulty overrides adaptive skill level cleanly', () => {
  const profile = createDefaultProfile();
  profile.difficultyMode = 'avanzado';
  assert.equal(resolveEffectiveDifficulty(profile, 'sumas', 'math_add'), 4);
  profile.areaDifficulty.sumas = 'principiante';
  assert.equal(resolveEffectiveDifficulty(profile, 'sumas', 'math_add'), 1);
});
