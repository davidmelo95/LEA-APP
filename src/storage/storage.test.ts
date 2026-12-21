import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialDatabase,
  migrateLegacyProgress,
  parseBackupJson,
  serializeBackupJson,
  createDefaultProfile,
} from './storage';
import { ALL_WORLD_IDS } from '../data/worlds';

test('migrates legacy leah_progress_v2 stars idempotently and preserves backup', () => {
  const profile = createDefaultProfile();
  const legacyJson = JSON.stringify({ count: 3, sumVisual: 2, mono: 3, abcFind: 2 });
  const mig = migrateLegacyProgress(profile, legacyJson);

  assert.equal(mig.migrated, true);
  assert.equal(mig.profile.areaStars.numeros, 3);
  assert.equal(mig.profile.areaStars.sumas, 2);
  assert.equal(mig.profile.areaStars.mono, 3);
  assert.equal(mig.profile.areaStars.abc, 2);
  assert.deepEqual(mig.backup, { count: 3, sumVisual: 2, mono: 3, abcFind: 2 });
});

test('parseBackupJson validates valid exports, normalizes v2 profiles to v3 (12 worlds + itemMastery), and rejects corrupted data', () => {
  const db = createInitialDatabase(null);
  const raw = JSON.stringify(db);
  const parsed = parseBackupJson(raw);
  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    assert.equal(parsed.data.profiles[0].name, 'Leah');
    for (const wid of ALL_WORLD_IDS) {
      assert.equal(typeof parsed.data.profiles[0].collectibles[wid], 'number');
    }
  }

  // Simulate older v2 backup missing itemMastery, levelStars, and new 4 worlds
  const v2Like = JSON.parse(raw);
  v2Like.version = 2;
  delete v2Like.profiles[0].itemMastery;
  delete v2Like.profiles[0].levelStars;
  delete v2Like.profiles[0].collectibles.baile;
  delete v2Like.profiles[0].collectibles.robots;
  const parsedV2 = parseBackupJson(JSON.stringify(v2Like));
  assert.equal(parsedV2.ok, true);
  if (parsedV2.ok) {
    assert.deepEqual(parsedV2.data.profiles[0].itemMastery, {});
    assert.deepEqual(parsedV2.data.profiles[0].levelStars, {});
    assert.equal(parsedV2.data.profiles[0].collectibles.baile, 0);
    assert.equal(parsedV2.data.profiles[0].collectibles.robots, 0);
  }

  const badJson = parseBackupJson('{broken');
  assert.equal(badJson.ok, false);

  const emptyProfiles = parseBackupJson(JSON.stringify({ version: 2, profiles: [] }));
  assert.equal(emptyProfiles.ok, false);
});

test('petPosition survives backup serialization round-trip and remains optional for legacy backups', () => {
  const db = createInitialDatabase(null);
  const withPet = {
    ...db,
    profiles: [
      {
        ...db.profiles[0],
        rewardProgress: {
          ...db.profiles[0].rewardProgress!,
          petPosition: { x: 210.5, y: 142.2 },
        },
      },
    ],
  };
  const roundTrip = parseBackupJson(serializeBackupJson(withPet));
  assert.equal(roundTrip.ok, true);
  if (roundTrip.ok) {
    assert.deepEqual(roundTrip.data.profiles[0].rewardProgress?.petPosition, { x: 210.5, y: 142.2 });
  }
  const legacyParsed = parseBackupJson(serializeBackupJson(db));
  assert.equal(legacyParsed.ok, true);
  if (legacyParsed.ok) {
    assert.equal(legacyParsed.data.profiles[0].rewardProgress?.petPosition, undefined);
  }
});

test('dispenser state survives JSON backup serialization round-trip and remains optional for legacy backups', () => {
  const db = createInitialDatabase(null);
  const withDispenser = {
    ...db,
    profiles: [
      {
        ...db.profiles[0],
        rewardProgress: {
          ...db.profiles[0].rewardProgress!,
          dispenser: {
            shortSessionProgress: 1 as const,
            recentCategories: ['wearable' as const, 'furniture' as const],
            pendingMeritIds: ['trophy_first'],
            lastProcessedSessionId: 'sess_test_1',
            lastGranted: {
              id: 'wear_hadas_0',
              category: 'wearable' as const,
              name: 'Prenda prueba',
              worldId: 'hadas' as const,
              grantedAt: 1700000000000,
              sessionId: 'sess_test_0',
              target: { section: 'vestidor' as const, itemId: 'wear_hadas_0', slot: 'head' as const, worldId: 'hadas' as const, subView: 'items' as const },
            },
          },
        },
      },
    ],
  };
  const roundTrip = parseBackupJson(serializeBackupJson(withDispenser));
  assert.equal(roundTrip.ok, true);
  if (roundTrip.ok) {
    const disp = roundTrip.data.profiles[0].rewardProgress?.dispenser;
    assert.equal(disp?.shortSessionProgress, 1);
    assert.deepEqual(disp?.recentCategories, ['wearable', 'furniture']);
    assert.deepEqual(disp?.pendingMeritIds, ['trophy_first']);
    assert.equal(disp?.lastProcessedSessionId, 'sess_test_1');
    assert.equal(disp?.lastGranted?.id, 'wear_hadas_0');
  }
  const legacyParsed = parseBackupJson(serializeBackupJson(db));
  assert.equal(legacyParsed.ok, true);
  if (legacyParsed.ok) {
    assert.equal(legacyParsed.data.profiles[0].rewardProgress?.dispenser, undefined);
  }
});

import { normalizeProfile } from './storage';
import { createInitialItemMastery } from '../engine/adaptive';

test('F7.3: migración pedagógica v0→v1 es idempotente y preserva progreso, estrellas, premios y compras', () => {
  const legacy = createDefaultProfile({ name: 'Sofía' });
  delete legacy.pedagogicalMigrationVersion;
  legacy.totalStarsEarned = 42;
  legacy.areaStars = { abc: 3, silabas: 2 };
  legacy.completedLevels = ['abc_lv_1', 'mono_lv_1'];
  legacy.unlockedRewardIds = ['hadas_r1', 'hadas_r2'];
  legacy.itemMastery = {
    practice_initial_vela: {
      ...createInitialItemMastery('practice_initial_vela', 'letter', 'abc', 'read_abc', 1000),
      attempts: 3,
      recentMastery: 33,
      confusions: { bebe: 2 },
    },
    banana: {
      ...createInitialItemMastery('banana', 'word', 'silabas', 'read_words', 1000),
      attempts: 2,
      firstTryCorrect: 2,
      recentMastery: 100,
    },
    phrase_exp_dame_pomo: {
      ...createInitialItemMastery('phrase_exp_dame_pomo', 'phrase', 'silabas', 'read_words', 1000),
      attempts: 1,
      recentMastery: 100,
    },
    ma: {
      ...createInitialItemMastery('ma', 'syllable', 'mono', 'read_syllables', 1000),
      attempts: 4,
      firstTryCorrect: 4,
      recentMastery: 100,
    },
  };
  legacy.recentAttempts = [
    { id: 'a1', timestamp: 1000, area: 'abc', skillId: 'read_abc', itemId: 'practice_initial_vela', correct: false, firstTry: true, assisted: false, confusedWith: 'bebe', responseMs: 1200 },
    { id: 'a2', timestamp: 1200, area: 'mono', skillId: 'read_syllables', itemId: 'ma', correct: true, firstTry: true, assisted: false, responseMs: 800 },
  ];

  const once = normalizeProfile(legacy);
  const twice = normalizeProfile(once);
  assert.deepEqual(twice, once);

  assert.equal(once.pedagogicalMigrationVersion, 1);
  assert.equal(once.updatedAt, legacy.updatedAt);
  assert.equal(once.totalStarsEarned, 42);
  assert.deepEqual(once.completedLevels, ['abc_lv_1', 'mono_lv_1']);
  assert.deepEqual(once.unlockedRewardIds, ['hadas_r1', 'hadas_r2']);
  assert.equal(Object.keys(once.itemMastery).length, 4);

  assert.equal(once.itemMastery.practice_initial_vela.category, 'phoneme');
  assert.equal(once.itemMastery.practice_initial_vela.evidenceQuality, 'inconclusive_legacy');
  assert.equal(once.itemMastery.banana.evidenceQuality, 'historical_retired');
  assert.equal(once.itemMastery.phrase_exp_dame_pomo.evidenceQuality, 'historical_retired');
  assert.equal(once.itemMastery.ma.evidenceQuality, undefined);
  assert.equal(once.recentAttempts[0].evidenceQuality, 'inconclusive_legacy');
  assert.equal(once.recentAttempts[1].evidenceQuality, undefined);
});

test('F7.4: evidenceByDimension, pedagogicalMigrationVersion y telemetría de contexto sobreviven ida y vuelta JSON', () => {
  const db = createInitialDatabase(null);
  const enriched = {
    ...db,
    profiles: [
      {
        ...db.profiles[0],
        evidenceByDimension: {
          decoding: {
            dimension: 'decoding' as const,
            attempts: 4,
            autonomousAttempts: 4,
            autonomousCorrect: 3,
            assistedCorrect: 0,
            recentAutonomous: [true, true, false, true],
            mastery: 75,
            lastPracticedAt: 1700000000000,
          },
        },
        itemMastery: {
          ma: {
            ...createInitialItemMastery('ma', 'syllable', 'mono', 'read_syllables', 1700000000000),
            distinctContextKeys: ['monoListen:ma', 'monoComplete:ma'],
            distinctSessionIds: ['sess_1', 'sess_2'],
            evidenceQuality: 'valid' as const,
          },
        },
      },
    ],
  };

  const parsed = parseBackupJson(serializeBackupJson(enriched));
  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    const p = parsed.data.profiles[0];
    assert.equal(p.pedagogicalMigrationVersion, 1);
    assert.equal(p.evidenceByDimension?.decoding?.mastery, 75);
    assert.deepEqual(p.itemMastery.ma.distinctContextKeys, ['monoListen:ma', 'monoComplete:ma']);
    assert.equal(p.itemMastery.ma.evidenceQuality, 'valid');
  }
});

