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

import {
  ALL_EVIDENCE_DIMENSIONS,
  createInitialDimensionEvidence,
  inferEvidenceDimensions,
  inferItemCategory,
  isConsolidatedMastery,
  recordAttemptOnDimension,
  recordAttemptOnDimensions,
  selectAdaptiveItem,
  getPracticeSuggestions,
} from './adaptive';

test('F7.1: separa las 13 dimensiones sin confundir comprensión oral con lectura autónoma', () => {
  assert.equal(ALL_EVIDENCE_DIMENSIONS.length, 13);
  assert.equal(new Set(ALL_EVIDENCE_DIMENSIONS).size, 13);

  const storyDims = inferEvidenceDimensions({ area: 'cuentos', mechanic: 'story', itemId: 'story_cohete_e2' });
  assert.equal(storyDims.primary, 'oral_comprehension');
  assert.ok(!storyDims.secondary.includes('autonomous_reading'));

  const listenPhraseDims = inferEvidenceDimensions({ area: 'silabas', mechanic: 'phraseRead', itemId: 'listen_phrase_mi_mama' });
  assert.equal(listenPhraseDims.primary, 'oral_comprehension');
  assert.ok(!listenPhraseDims.secondary.includes('autonomous_reading'));

  const monoListenDims = inferEvidenceDimensions({ area: 'mono', mechanic: 'monoListen', itemId: 'ma' });
  assert.equal(monoListenDims.primary, 'auditory_recognition');
  assert.ok(monoListenDims.secondary.includes('syllable_recognition'));

  const abcPicDims = inferEvidenceDimensions({ area: 'abc', mechanic: 'abcPicture', itemId: 'abc_m' });
  assert.equal(abcPicDims.primary, 'grapheme_phoneme');

  const buildWordDims = inferEvidenceDimensions({ area: 'silabas', mechanic: 'buildWord', itemId: 'mesa' });
  assert.equal(buildWordDims.primary, 'decoding');
  assert.ok(buildWordDims.secondary.includes('segmentation'));

  const traceDims = inferEvidenceDimensions({ area: 'escritura', mechanic: 'trace', itemId: 'let_A' });
  assert.equal(traceDims.primary, 'writing');

  const writeTextDims = inferEvidenceDimensions({ area: 'escritura', mechanic: 'writeText', skillId: 'write_text_word', itemId: 'write_word_mesa' });
  assert.equal(writeTextDims.primary, 'writing');
  assert.ok(writeTextDims.secondary.includes('orthography'));

  const strictOrtho = inferEvidenceDimensions({ area: 'escritura', mechanic: 'writeText', itemId: 'write_word_pinguino', strictOrthography: true });
  assert.equal(strictOrtho.primary, 'orthography');

  const memMath = inferEvidenceDimensions({ area: 'memorama', memoryVariant: 'suma_resultado', itemId: 'memory_add_2_3' });
  assert.equal(memMath.primary, null);

  // Actualizar comprensión oral nunca incrementa autonomous_reading
  const map = recordAttemptOnDimensions(undefined, listenPhraseDims, {
    correct: true,
    firstTry: true,
    assisted: false,
    timestamp: 1000,
  });
  assert.equal(map.oral_comprehension?.autonomousCorrect, 1);
  assert.equal(map.autonomous_reading, undefined);
});

test('F7.1 §31: ayudas nunca suman dominio autónomo e intentos ambiguos no contaminan métricas', () => {
  let dim = createInitialDimensionEvidence('decoding', 1000);
  for (let i = 0; i < 6; i++) {
    dim = recordAttemptOnDimension(dim, {
      correct: true,
      firstTry: true,
      assisted: true,
      timestamp: 2000 + i * 100,
    });
  }
  assert.equal(dim.attempts, 6);
  assert.equal(dim.assistedCorrect, 6);
  assert.equal(dim.autonomousAttempts, 0);
  assert.equal(dim.autonomousCorrect, 0);
  assert.equal(dim.mastery, 0);

  // Intento ambiguo no cambia skill, item ni dimension
  const cleanDim = recordAttemptOnDimension(dim, {
    correct: false,
    firstTry: true,
    assisted: false,
    timestamp: 9000,
    ambiguous: true,
  });
  assert.deepEqual(cleanDim, dim);

  const sk = createInitialSkillProgress('read_mono', 'mono', 1000);
  const skAfterAmbig = recordAttemptOnSkill(sk, {
    correct: false,
    firstTry: true,
    assisted: false,
    itemId: 'ma',
    confusedWith: 'me',
    timestamp: 5000,
    ambiguous: true,
  });
  assert.deepEqual(skAfterAmbig, sk);

  const it = createInitialItemMastery('ma', 'syllable', 'mono', 'read_mono', 1000);
  const itAfterAmbig = recordAttemptOnItem(it, {
    correct: false,
    firstTry: true,
    assisted: false,
    confusedWith: 'me',
    timestamp: 5000,
    ambiguous: true,
  });
  assert.deepEqual(itAfterAmbig, it);
});

test('F7.1 §31: antimemorización repetitiva exige variedad de contexto o sesión para consolidar', () => {
  let item = createInitialItemMastery('ma', 'syllable', 'mono', 'read_mono', 1000);
  for (let i = 0; i < 3; i++) {
    item = recordAttemptOnItem(item, {
      correct: true,
      firstTry: true,
      assisted: false,
      contextKey: 'monoListen:ma',
      sessionId: 'sess_1',
      timestamp: 10_000 + i * 1000,
    });
  }
  assert.equal(item.firstTryCorrect, 3);
  assert.equal(item.sameContextStreak, 3);
  assert.ok(item.nextReviewAt - item.lastPracticedAt <= 24 * 3600 * 1000);
  assert.equal(isConsolidatedMastery(item), false);

  // Un segundo contexto distinto consolida el dominio
  const varied = recordAttemptOnItem(item, {
    correct: true,
    firstTry: true,
    assisted: false,
    contextKey: 'monoComplete:ma',
    sessionId: 'sess_1',
    timestamp: 20_000,
  });
  assert.equal(isConsolidatedMastery(varied), true);

  // applySessionOutcomeToSkill bloquea avance si distinctContextCount < 2
  let sk = createInitialSkillProgress('read_mono', 'mono', 1000);
  for (let i = 0; i < 10; i++) {
    sk = recordAttemptOnSkill(sk, { correct: true, firstTry: true, assisted: false, itemId: 'ma', timestamp: 2000 + i });
  }
  const s1 = applySessionOutcomeToSkill(sk, 100, 3000, true, { distinctContextCount: 1 });
  const s2 = applySessionOutcomeToSkill(s1.updated, 100, 4000, true, { distinctContextCount: 1 });
  assert.equal(s2.updated.level, 1);
  assert.equal(s2.guidance.recommendation, 'maintain');
  const s3 = applySessionOutcomeToSkill(s2.updated, 100, 5000, true, { distinctContextCount: 2 });
  assert.equal(s3.updated.level, 2);
  assert.equal(s3.guidance.recommendation, 'advance');
});

test('F7.1/F7.3: inferItemCategory corrige practice_* y excluye evidencia legacy inconclusa de falsas debilidades', () => {
  assert.equal(inferItemCategory('abc', 'practice_initial_vela'), 'phoneme');
  assert.equal(inferItemCategory('abc', 'practice_rhyme_gato'), 'phoneme');
  assert.equal(inferItemCategory('abc', 'practice_count_sol'), 'phoneme');

  const now = 50_000;
  const legacyItem: ReturnType<typeof createInitialItemMastery> = {
    ...createInitialItemMastery('practice_initial_vela', 'phoneme', 'abc', 'read_abc', now - 5000),
    attempts: 3,
    recentMastery: 33,
    mastery: 33,
    confusions: { bebe: 2 },
    evidenceQuality: 'inconclusive_legacy',
    evidenceQualityReason: 'ambiguous_initial_sound_pre_fase3',
  };
  const retiredItem: ReturnType<typeof createInitialItemMastery> = {
    ...createInitialItemMastery('banana', 'word', 'silabas', 'read_words', now - 5000),
    attempts: 2,
    recentMastery: 0,
    confusions: { manzana: 1 },
    evidenceQuality: 'historical_retired',
  };
  const profile = createDefaultProfile();
  profile.skills = { read_abc: { ...createInitialSkillProgress('read_abc', 'abc', now - 5000), attempts: 3, nextReviewAt: now + 99_999 } };
  profile.itemMastery = { practice_initial_vela: legacyItem, banana: retiredItem };

  assert.equal(getAdaptiveReviewItems(profile, now).length, 0);
  assert.equal(getPracticeSuggestions(profile, now).length, 0);

  const sel = selectAdaptiveItem(['practice_initial_vela'], (x) => x, profile.itemMastery, { now, rng: () => 0 });
  assert.equal(sel.reason, 'new_content');
  assert.deepEqual(sel.confusedDistractorIds, []);

  // Recuperación natural tras un nuevo intento limpio
  const recovered = recordAttemptOnItem(legacyItem, {
    correct: true,
    firstTry: true,
    assisted: false,
    timestamp: now,
  });
  assert.equal(recovered.evidenceQuality, 'valid');
  assert.equal(recovered.evidenceQualityReason, undefined);
});

