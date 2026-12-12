import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applySessionOutcomeToSkill,
  computeSessionStars,
  createInitialSkillProgress,
  getErrorScaffolding,
  recordAttemptOnSkill,
  resolveEffectiveDifficulty,
} from './adaptive';
import { createDefaultProfile } from '../storage/storage';

test('separates autonomous accuracy from hint-assisted answers and tracks confusion pairs', () => {
  let sk = createInitialSkillProgress('read_abc', 'abc', 1000);
  sk = recordAttemptOnSkill(sk, {
    correct: false,
    firstTry: true,
    assisted: false,
    itemId: 'B',
    confusedWith: 'D',
    timestamp: 2000,
  });
  sk = recordAttemptOnSkill(sk, {
    correct: true,
    firstTry: false,
    assisted: true,
    itemId: 'B',
    timestamp: 3000,
  });

  assert.equal(sk.attempts, 2);
  assert.equal(sk.correct, 1);
  assert.equal(sk.firstTryCorrect, 0);
  assert.equal(sk.assistedCorrect, 1);
  assert.equal(sk.confusions['B↔D'], 1);
  // Mastery must stay low when answers were assisted & evidence is small
  assert.ok(sk.mastery < 20);
});

test('does not advance level from a single lucky session; advances after >= 2 strong autonomous sessions', () => {
  let sk = createInitialSkillProgress('math_add', 'sumas', 1000);
  for (let i = 0; i < 6; i++) {
    sk = recordAttemptOnSkill(sk, {
      correct: true,
      firstTry: true,
      assisted: false,
      itemId: `sum_${i}`,
      timestamp: 2000 + i * 100,
    });
  }
  const s1 = applySessionOutcomeToSkill(sk, 100, 3000);
  assert.equal(s1.updated.level, 1, 'should not advance after only 1 session');

  sk = s1.updated;
  for (let i = 0; i < 6; i++) {
    sk = recordAttemptOnSkill(sk, {
      correct: true,
      firstTry: true,
      assisted: false,
      itemId: `sum2_${i}`,
      timestamp: 4000 + i * 100,
    });
  }
  const s2 = applySessionOutcomeToSkill(sk, 100, 5000);
  assert.equal(s2.updated.level, 2, 'should advance to level 2 after 2 strong autonomous sessions');
  assert.equal(s2.guidance.recommendation, 'advance');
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
