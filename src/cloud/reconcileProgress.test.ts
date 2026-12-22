import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createInitialDatabase, normalizeProfile, createDefaultProfile } from '../storage/storage';
import { reconcileDatabases } from './reconcileProgress';
import { applyLocalDevicePreferences } from './devicePreferences';
import { progressHash } from './syncPolicy';
import type { LeaDatabase, ItemMastery, SessionRecord, Profile } from '../types/lea';

function makeBase(): LeaDatabase {
  const fresh = createInitialDatabase();
  const p = normalizeProfile(fresh.profiles[0]);
  const itemA: ItemMastery = {
    itemId: 'ma',
    category: 'syllable',
    area: 'mono',
    skillId: 'mono_basic',
    attempts: 2,
    correct: 1,
    firstTryCorrect: 1,
    assistedCorrect: 0,
    recentAutonomous: [true, false],
    historicalMastery: 45,
    recentMastery: 50,
    mastery: 32,
    confusions: { me: 1 },
    lastPracticedAt: 1000,
    nextReviewAt: 2000,
  };
  const baseProfile: Profile = {
    ...p,
    totalStarsEarned: 30,
    completedLevels: ['abc_lv_1'],
    practicedLevels: ['abc_lv_1'],
    areaStars: { abc: 2 },
    levelStars: { abc_lv_1: 2 },
    levelBestAccuracy: { abc_lv_1: 75 },
    itemMastery: { ma: itemA },
    skills: {
      mono_basic: {
        skillId: 'mono_basic',
        area: 'mono',
        attempts: 2,
        correct: 1,
        firstTryCorrect: 1,
        assistedCorrect: 0,
        recentAutonomous: [true, false],
        sessionsCompleted: 1,
        historicalMastery: 45,
        recentMastery: 50,
        mastery: 12,
        level: 1,
        confusions: { 'ma↔me': 1 },
        lastPracticedAt: 1000,
        nextReviewAt: 2000,
      },
    },
    evidenceByDimension: {
      auditory_recognition: {
        dimension: 'auditory_recognition',
        attempts: 2,
        autonomousAttempts: 2,
        autonomousCorrect: 1,
        assistedCorrect: 0,
        recentAutonomous: [true, false],
        mastery: 25,
        lastPracticedAt: 1000,
      },
    },
    sessions: [
      {
        id: 'sess_base_1',
        timestamp: 1000,
        area: 'mono',
        gameType: 'monoListen',
        worldId: 'hadas',
        stars: 2,
        autonomousAccuracy: 50,
        totalItems: 6,
        durationSec: 40,
      },
    ],
    rewardProgress: {
      ...p.rewardProgress!,
      spentStars: 0,
      earnedIds: [...p.rewardProgress!.earnedIds],
      storyIds: ['luna_sapo'],
      dispenser: {
        shortSessionProgress: 0,
        recentCategories: ['wearable'],
        pendingMeritIds: ['trophy_first'],
      },
      petPosition: { x: 100, y: 120 },
    },
    updatedAt: 1000,
  };
  return { ...fresh, updatedAt: 1000, profiles: [normalizeProfile(baseProfile)] };
}

function sess(id: string, ts: number, stars: 1 | 2 | 3 = 3): SessionRecord {
  return {
    id,
    timestamp: ts,
    area: 'mono',
    gameType: 'monoListen',
    worldId: 'hadas',
    stars,
    autonomousAccuracy: 90,
    totalItems: 6,
    durationSec: 50,
  };
}

test('3-way offline divergence sums star deltas, unions sessions/levels, preserves weaknesses and earliest review', () => {
  const base = makeBase();
  const bp = base.profiles[0];

  const local: LeaDatabase = {
    ...base,
    updatedAt: 3000,
    profiles: [
      normalizeProfile({
        ...bp,
        totalStarsEarned: 33,
        completedLevels: ['abc_lv_1', 'mono_lv_1'],
        areaStars: { abc: 2, mono: 3 },
        sessions: [...bp.sessions, sess('sess_local_1', 3000, 3)],
        itemMastery: {
          ma: {
            ...bp.itemMastery.ma,
            attempts: 4,
            correct: 1,
            firstTryCorrect: 1,
            recentAutonomous: [true, false, false, false],
            confusions: { me: 3 },
            lastPracticedAt: 3000,
            nextReviewAt: 3100,
          },
        },
        updatedAt: 3000,
      }),
    ],
  };

  const remote: LeaDatabase = {
    ...base,
    updatedAt: 4000,
    profiles: [
      normalizeProfile({
        ...bp,
        totalStarsEarned: 32,
        completedLevels: ['abc_lv_1', 'numeros_lv_1'],
        areaStars: { abc: 3, numeros: 2 },
        sessions: [...bp.sessions, sess('sess_remote_1', 4000, 2)],
        itemMastery: {
          ma: {
            ...bp.itemMastery.ma,
            attempts: 3,
            correct: 2,
            firstTryCorrect: 2,
            recentAutonomous: [true, false, true],
            confusions: { me: 1, mi: 1 },
            lastPracticedAt: 4000,
            nextReviewAt: 9999,
          },
        },
        updatedAt: 4000,
      }),
    ],
  };

  const result = reconcileDatabases(local, remote, base, { now: 5000 });
  const mp = result.merged.profiles[0];
  assert.equal(result.mode, '3-way');
  assert.equal(mp.totalStarsEarned, 35); // 30 + 3 + 2
  assert.deepEqual(new Set(mp.completedLevels), new Set(['abc_lv_1', 'mono_lv_1', 'numeros_lv_1']));
  assert.equal(mp.sessions.length, 3);
  assert.equal(mp.areaStars.abc, 3);
  assert.equal(mp.areaStars.mono, 3);
  assert.equal(mp.areaStars.numeros, 2);

  // Weaknesses & confusions from both sides are preserved, never wiped.
  assert.equal(mp.itemMastery.ma.attempts, 5); // 2 + 2 + 1
  assert.equal(mp.itemMastery.ma.correct, 2); // 1 + 0 + 1
  assert.equal(mp.itemMastery.ma.confusions.me, 3);
  assert.equal(mp.itemMastery.ma.confusions.mi, 1);
  assert.equal(mp.itemMastery.ma.nextReviewAt, 3100);
  assert.ok(mp.itemMastery.ma.mastery < 70);
  assert.ok(result.preservedWeaknessItems >= 1);
});

test('3-way prevents double-charging identical shop purchase made offline on both devices', () => {
  const base = makeBase();
  const bp = base.profiles[0];
  const local: LeaDatabase = {
    ...base,
    updatedAt: 3000,
    profiles: [
      normalizeProfile({
        ...bp,
        rewardProgress: {
          ...bp.rewardProgress!,
          spentStars: 15, // shop_rose = 15
          earnedIds: [...bp.rewardProgress!.earnedIds, 'shop_rose'],
        },
        updatedAt: 3000,
      }),
    ],
  };
  const remote: LeaDatabase = {
    ...base,
    updatedAt: 3500,
    profiles: [
      normalizeProfile({
        ...bp,
        rewardProgress: {
          ...bp.rewardProgress!,
          spentStars: 15, // same shop_rose bought offline on B
          earnedIds: [...bp.rewardProgress!.earnedIds, 'shop_rose'],
        },
        updatedAt: 3500,
      }),
    ],
  };
  const result = reconcileDatabases(local, remote, base, { now: 4000 });
  const mp = result.merged.profiles[0];
  assert.equal(result.duplicatePurchasesPrevented, 1);
  assert.equal(mp.rewardProgress!.spentStars, 15);
  assert.equal(mp.rewardProgress!.earnedIds.filter((id) => id === 'shop_rose').length, 1);
});

test('3-way charges both distinct offline shop purchases without exceeding earned stars', () => {
  const base = makeBase();
  const bp = base.profiles[0];
  const local: LeaDatabase = {
    ...base,
    updatedAt: 3000,
    profiles: [
      normalizeProfile({
        ...bp,
        rewardProgress: {
          ...bp.rewardProgress!,
          spentStars: 15, // shop_rose
          earnedIds: [...bp.rewardProgress!.earnedIds, 'shop_rose'],
        },
        updatedAt: 3000,
      }),
    ],
  };
  const remote: LeaDatabase = {
    ...base,
    updatedAt: 3500,
    profiles: [
      normalizeProfile({
        ...bp,
        rewardProgress: {
          ...bp.rewardProgress!,
          spentStars: 15, // shop_room_bed = 15
          earnedIds: [...bp.rewardProgress!.earnedIds, 'shop_room_bed'],
        },
        updatedAt: 3500,
      }),
    ],
  };
  const result = reconcileDatabases(local, remote, base, { now: 4000 });
  const mp = result.merged.profiles[0];
  assert.equal(result.duplicatePurchasesPrevented, 0);
  assert.equal(mp.rewardProgress!.spentStars, 30);
  assert.ok(mp.rewardProgress!.earnedIds.includes('shop_rose'));
  assert.ok(mp.rewardProgress!.earnedIds.includes('shop_room_bed'));
  assert.ok(mp.rewardProgress!.spentStars! <= mp.totalStarsEarned!);
});

test('2-way merge without base never inflates stars or double-charges', () => {
  const base = makeBase();
  const bp = base.profiles[0];
  const local: LeaDatabase = {
    ...base,
    updatedAt: 2000,
    profiles: [
      normalizeProfile({
        ...bp,
        totalStarsEarned: 35,
        rewardProgress: { ...bp.rewardProgress!, spentStars: 15, earnedIds: [...bp.rewardProgress!.earnedIds, 'shop_rose'] },
        completedLevels: ['abc_lv_1', 'mono_lv_1'],
      }),
    ],
  };
  const remote: LeaDatabase = {
    ...base,
    updatedAt: 2500,
    profiles: [
      normalizeProfile({
        ...bp,
        totalStarsEarned: 38,
        rewardProgress: { ...bp.rewardProgress!, spentStars: 15, earnedIds: [...bp.rewardProgress!.earnedIds, 'shop_rose'] },
        completedLevels: ['abc_lv_1', 'sumas_lv_1'],
      }),
    ],
  };
  const result = reconcileDatabases(local, remote, null, { now: 3000 });
  const mp = result.merged.profiles[0];
  assert.equal(result.mode, '2-way');
  assert.equal(mp.totalStarsEarned, 38); // max, NOT 35 + 38
  assert.equal(mp.rewardProgress!.spentStars, 15);
  assert.deepEqual(new Set(mp.completedLevels), new Set(['abc_lv_1', 'mono_lv_1', 'sumas_lv_1']));
});

test('3-way merges distinct cosmetic fields, dispenser merits, evidenceByDimension, and multiple profiles', () => {
  const base = makeBase();
  const bp = base.profiles[0];
  const extraProfile = createDefaultProfile({ id: 'profile_hermano', name: 'Mateo', age: 5, genderPref: 'nino' });

  const local: LeaDatabase = {
    ...base,
    updatedAt: 3000,
    profiles: [
      normalizeProfile({
        ...bp,
        rewardProgress: {
          ...bp.rewardProgress!,
          petPosition: { x: 220, y: 180 }, // changed on local
          dispenser: {
            shortSessionProgress: 1,
            recentCategories: ['wearable', 'furniture'],
            pendingMeritIds: ['trophy_first', 'trophy_ten'],
          },
        },
        evidenceByDimension: {
          ...bp.evidenceByDimension,
          auditory_recognition: {
            ...bp.evidenceByDimension!.auditory_recognition!,
            attempts: 4,
            autonomousAttempts: 4,
            autonomousCorrect: 3,
            recentAutonomous: [true, false, true, true],
            mastery: 75,
            lastPracticedAt: 3000,
          },
        },
        updatedAt: 3000,
      }),
    ],
  };

  const remote: LeaDatabase = {
    ...base,
    updatedAt: 3500,
    profiles: [
      normalizeProfile({
        ...bp,
        rewardProgress: {
          ...bp.rewardProgress!,
          wardrobe: { head: { id: 'shop_rose', color: 1 } }, // changed on remote
          earnedIds: [...bp.rewardProgress!.earnedIds, 'shop_rose', 'trophy_first'],
          dispenser: {
            shortSessionProgress: 0,
            recentCategories: ['sticker'],
            pendingMeritIds: ['trophy_variety'],
          },
        },
        evidenceByDimension: {
          ...bp.evidenceByDimension,
          oral_comprehension: {
            dimension: 'oral_comprehension',
            attempts: 2,
            autonomousAttempts: 2,
            autonomousCorrect: 2,
            assistedCorrect: 0,
            recentAutonomous: [true, true],
            mastery: 50,
            lastPracticedAt: 3500,
          },
        },
        updatedAt: 3500,
      }),
      extraProfile,
    ],
  };

  const result = reconcileDatabases(local, remote, base, { now: 4000 });
  assert.equal(result.merged.profiles.length, 2);
  const mp = result.merged.profiles.find((p) => p.id === bp.id)!;
  assert.deepEqual(mp.rewardProgress!.petPosition, { x: 220, y: 180 });
  assert.deepEqual(mp.rewardProgress!.wardrobe, { head: { id: 'shop_rose', color: 1 } });
  assert.equal(mp.rewardProgress!.dispenser!.shortSessionProgress, 1);
  // trophy_first is already in merged earnedIds -> filtered out of pendingMeritIds
  assert.deepEqual(
    new Set(mp.rewardProgress!.dispenser!.pendingMeritIds),
    new Set(['trophy_ten', 'trophy_variety']),
  );
  assert.ok(mp.evidenceByDimension?.auditory_recognition);
  assert.ok(mp.evidenceByDimension?.oral_comprehension);
  assert.ok(result.merged.profiles.some((p) => p.id === 'profile_hermano'));
});

test('reconcileDatabases is idempotent on an already merged snapshot', async () => {
  const base = makeBase();
  const result1 = reconcileDatabases(base, base, base, { now: 5000 });
  const result2 = reconcileDatabases(result1.merged, result1.merged, base, { now: 6000 });
  assert.equal(await progressHash(result1.merged), await progressHash(result2.merged));
});

test('device preferences remain local on sync and are ignored when ignoreDevicePreferences=true', async () => {
  const base = makeBase();
  const bp = base.profiles[0];
  const local: LeaDatabase = {
    ...base,
    profiles: [
      {
        ...bp,
        audio: { voiceId: 'masculina', voiceVolume: 0.4, sfxVolume: 0.2, musicVolume: 0, speechRate: 0.9 },
        accessibility: { reducedMotion: true, vibrationEnabled: false, showCompanion: true, quietAmbient: true },
      },
    ],
  };
  const remote: LeaDatabase = {
    ...base,
    profiles: [
      {
        ...bp,
        audio: { voiceId: 'femenina-natural', voiceVolume: 1, sfxVolume: 0.8, musicVolume: 0.3, speechRate: 1.0 },
        accessibility: { reducedMotion: false, vibrationEnabled: true, showCompanion: true, quietAmbient: false },
      },
    ],
  };

  // Default hash still distinguishes prefs (backward compatibility).
  assert.notEqual(await progressHash(local), await progressHash(remote));
  // Device-independent hash matches when only audio/accessibility differ.
  assert.equal(
    await progressHash(local, { ignoreDevicePreferences: true }),
    await progressHash(remote, { ignoreDevicePreferences: true }),
  );
  // Real progress differences still change the hash even with ignoreDevicePreferences=true.
  const moreStars: LeaDatabase = {
    ...remote,
    profiles: [{ ...remote.profiles[0], totalStarsEarned: (remote.profiles[0].totalStarsEarned ?? 0) + 1 }],
  };
  assert.notEqual(
    await progressHash(local, { ignoreDevicePreferences: true }),
    await progressHash(moreStars, { ignoreDevicePreferences: true }),
  );

  const applied = applyLocalDevicePreferences(remote, local, true);
  assert.equal(applied.profiles[0].audio.voiceId, 'masculina');
  assert.equal(applied.profiles[0].audio.musicVolume, 0);
  assert.equal(applied.profiles[0].accessibility.reducedMotion, true);
  assert.equal(applyLocalDevicePreferences(remote, local, false).profiles[0].audio.voiceId, 'femenina-natural');
});
