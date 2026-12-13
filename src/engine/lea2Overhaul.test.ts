import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { VOICE_PACK_LIST, normalizeVoiceId } from '../audio/voiceCatalog';
import { SpeechQueueController } from '../audio/audioEngine';
import { pickNewestDatabase, parseBackupJson, createDefaultProfile, createInitialDatabase } from '../storage/storage';
import {
  ADVENTURE_LEVELS,
  ALL_AREAS,
  didMasterLevel,
  getLevelStatus,
  getLevelsForArea,
  isLevelUnlocked,
  LEVEL_MASTERY_THRESHOLD,
} from '../data/levels';
import { DECODABLE_PHRASES } from '../data/curriculum';
import { INTERACTIVE_STORIES } from '../data/stories';
import { TRACE_GUIDES } from '../data/strokes';
import { planSessionRoundMechanics, getPostSessionContinuation } from './sessionPlanner';
import {
  ALL_LOGIC_KINDS,
  generateLogicRound,
  generateMemoryDeck,
  generatePuzzlePieces,
} from './exerciseGenerator';
import { buildPhraseSpokenSequence } from '../games/LiteracyGames';
import { MemoryVariant, WorldObjectKind } from '../types/lea';

const SAMPLE_OBJECTS: WorldObjectKind[] = ['perla', 'concha', 'coral', 'pez', 'estrellaMar'];

test('AUDIO INTEGRITY: 630 + 630 Muse MP3 files remain completely intact on disk', () => {
  const femDir = path.resolve(process.cwd(), 'public/audio/femenina-natural');
  const mascDir = path.resolve(process.cwd(), 'public/audio/masculina');
  const femFiles = fs.readdirSync(femDir).filter((f) => f.endsWith('.mp3'));
  const mascFiles = fs.readdirSync(mascDir).filter((f) => f.endsWith('.mp3'));
  assert.equal(femFiles.length, 630, `Expected 630 female MP3s, found ${femFiles.length}`);
  assert.equal(mascFiles.length, 630, `Expected 630 male MP3s, found ${mascFiles.length}`);
  assert.deepEqual([...femFiles].sort(), [...mascFiles].sort(), 'Both voice packs must have matching filenames');
});

test('2-VOICE REQUIREMENT: only femenina-natural and masculina exist, and legacy child voices migrate cleanly', () => {
  assert.equal(VOICE_PACK_LIST.length, 2);
  assert.deepEqual(
    VOICE_PACK_LIST.map((v) => v.id),
    ['femenina-natural', 'masculina'],
  );
  assert.equal(normalizeVoiceId('infantil-femenina'), 'femenina-natural');
  assert.equal(normalizeVoiceId('infantil-masculina'), 'masculina');
  assert.equal(normalizeVoiceId('masculina'), 'masculina');
  assert.equal(normalizeVoiceId('unknown'), 'femenina-natural');

  // Verify parseBackupJson migrates a legacy backup with infantil-masculina
  const legacyDb = createInitialDatabase(null);
  (legacyDb.profiles[0].audio as { voiceId: string }).voiceId = 'infantil-masculina';
  const parsed = parseBackupJson(JSON.stringify(legacyDb));
  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    assert.equal(parsed.data.profiles[0].audio.voiceId, 'masculina');
  }
});

test('SPEECH QUEUE: FIFO counting plays in order and interrupted promises ALWAYS resolve cleanly', async () => {
  const played: string[] = [];
  const queue = new SpeechQueueController(async (item) => {
    await new Promise((r) => setTimeout(r, 15));
    played.push(item.text);
  });

  // Enqueue 1, 2, 3 without interrupting
  const p1 = queue.enqueue({ text: 'uno' });
  const p2 = queue.enqueue({ text: 'dos' });
  const p3 = queue.enqueue({ text: 'tres' });
  await Promise.all([p1, p2, p3]);
  assert.deepEqual(played, ['uno', 'dos', 'tres']);

  // Now interrupt mid-sequence and confirm old promise resolves (never hangs!)
  played.length = 0;
  const slowQueue = new SpeechQueueController(async (item, _token, _rate, registerCancel) => {
    await new Promise<void>((resolve) => {
      let cancelled = false;
      const t = setTimeout(() => {
        if (!cancelled) played.push(item.text);
        resolve();
      }, 40);
      registerCancel(() => {
        cancelled = true;
        clearTimeout(t);
        resolve();
      });
    });
  });

  const interrupted = slowQueue.playPrioritySequence([{ text: 'viejo_1' }, { text: 'viejo_2' }]);
  const replacement = slowQueue.playPrioritySequence([{ text: 'nuevo' }]);
  await Promise.all([interrupted, replacement]);
  assert.deepEqual(played, ['nuevo']);
});

test('STORAGE CONFLICT RESOLUTION: pickNewestDatabase chooses freshest copy and preserves independent totalStarsEarned', () => {
  const older = createInitialDatabase(null);
  older.updatedAt = 1000;
  older.profiles[0].updatedAt = 1000;
  older.profiles[0].totalStarsEarned = 12;

  const newer = createInitialDatabase(null);
  newer.updatedAt = 5000;
  newer.profiles[0].updatedAt = 5000;
  newer.profiles[0].totalStarsEarned = 95;

  const winner = pickNewestDatabase(older, newer);
  assert.equal(winner?.profiles[0].totalStarsEarned, 95);
  assert.equal(pickNewestDatabase(newer, older)?.profiles[0].totalStarsEarned, 95);
});

test('MASTERY-GATED LEVELS: requires >= 70% accuracy, supports all 6 LevelStatus states, and respects parentUnlockAllLevels', () => {
  assert.equal(didMasterLevel(LEVEL_MASTERY_THRESHOLD - 1), false);
  assert.equal(didMasterLevel(LEVEL_MASTERY_THRESHOLD), true);

  const profile = createDefaultProfile();
  const areaLevels = getLevelsForArea('numeros');
  const lv1 = areaLevels[0];
  const lv2 = areaLevels[1];

  assert.equal(getLevelStatus(lv1, profile), 'available');
  assert.equal(getLevelStatus(lv2, profile), 'locked');

  // Practiced at 50% (not mastered) -> practiced or in_progress, lv2 still locked
  profile.practicedLevels = [lv1.id];
  profile.levelBestAccuracy = { [lv1.id]: 50 };
  const status50 = getLevelStatus(lv1, profile);
  assert.ok(status50 === 'in_progress' || status50 === 'practiced', `Unexpected status ${status50}`);
  assert.equal(isLevelUnlocked(lv2, profile.completedLevels, profile), false);

  // Mastered at 85% -> mastered & unlocks lv2
  profile.completedLevels = [lv1.id];
  profile.levelBestAccuracy = { [lv1.id]: 85 };
  assert.equal(getLevelStatus(lv1, profile), 'mastered');
  assert.equal(isLevelUnlocked(lv2, profile.completedLevels, profile), true);

  // Overdue target items -> needs_review
  const now = 2_000_000;
  const targetId = lv1.params.targetItemIds[0];
  if (targetId) {
    profile.itemMastery[targetId] = {
      itemId: targetId,
      category: 'number',
      area: 'numeros',
      skillId: lv1.skillId,
      attempts: 4,
      correct: 2,
      firstTryCorrect: 2,
      assistedCorrect: 0,
      recentAutonomous: [false, true, false, false],
      recentMastery: 25,
      historicalMastery: 50,
      mastery: 35,
      nextReviewAt: now - 1000,
      confusions: {},
      lastPracticedAt: now - 10_000,
    };
    assert.equal(getLevelStatus(lv1, profile, now), 'needs_review');
  }

  // Parent unlock all override
  const lockedProfile = createDefaultProfile();
  lockedProfile.parentUnlockAllLevels = true;
  assert.equal(isLevelUnlocked(areaLevels[14], [], lockedProfile), true);
});

test('SESSION PLANNER: alternates compatible mechanics, respects fixedMechanicMode, and guarantees post-session continuation everywhere', () => {
  const varied = planSessionRoundMechanics('numeros', 'count', 6, { fixedMechanicMode: false });
  assert.equal(varied.length, 6);
  assert.ok(new Set(varied.map((r) => r.mechanic)).size >= 2, 'Expected varied mechanics across rounds');

  const fixed = planSessionRoundMechanics('numeros', 'count', 6, { fixedMechanicMode: true });
  assert.equal(new Set(fixed.map((r) => r.mechanic)).size, 1);

  const profile = createDefaultProfile();
  for (const area of ALL_AREAS) {
    const firstLevel = getLevelsForArea(area.id)[0];
    const nextAction = getPostSessionContinuation(
      { area: area.id, mechanic: firstLevel.mechanic, levelId: firstLevel.id, difficulty: 1 },
      profile,
      { autonomousAccuracy: 90, stars: 3 },
    );
    assert.ok(nextAction.label.length > 0);
    assert.ok(nextAction.mechanic.length > 0);

    // Also test free-practice (no levelId)
    const freeAction = getPostSessionContinuation(
      { area: area.id, mechanic: firstLevel.mechanic, difficulty: 2 },
      profile,
      { autonomousAccuracy: 60, stars: 1 },
    );
    assert.ok(freeAction.label.length > 0);
  }
});

test('MEMORAMA: all 12 variants generate valid decks up to 24 cards with ZERO duplicate visuals across distinct pairs', () => {
  const allVariants: MemoryVariant[] = [
    'imagen_imagen',
    'letra_letra',
    'mayus_minus',
    'letra_dibujo',
    'silaba_silaba',
    'silaba_imagen',
    'numero_cantidad',
    'palabra_imagen',
    'suma_resultado',
    'resta_resultado',
    'sonido_imagen',
    'sonido_letra',
  ];

  for (const variant of allVariants) {
    const requestedPairs = variant === 'numero_cantidad' ? 10 : 12;
    const deck = generateMemoryDeck(variant, requestedPairs, SAMPLE_OBJECTS);
    assert.equal(deck.length, requestedPairs * 2, `Variant ${variant} card count mismatch`);

    const byPair = new Map<string, typeof deck>();
    for (const card of deck) {
      const list = byPair.get(card.pairId) ?? [];
      list.push(card);
      byPair.set(card.pairId, list);
    }
    assert.equal(byPair.size, requestedPairs, `Variant ${variant} pair count mismatch`);

    // Ensure no two distinct pairs share identical visualKey (prevents ambiguous matches!)
    const seenVisualPairs = new Map<string, string>();
    for (const [pairId, cards] of byPair.entries()) {
      assert.equal(cards.length, 2);
      for (const c of cards) {
        const owner = seenVisualPairs.get(c.visualKey);
        assert.ok(
          !owner || owner === pairId,
          `Variant ${variant}: visualKey "${c.visualKey}" collides between pairs ${owner} and ${pairId}`,
        );
        seenVisualPairs.set(c.visualKey, pairId);
      }
    }
  }
});

test('ROMPECABEZAS: split-image grids cover 2, 4, 6, 9, 12, 16, 25, 36 pieces cleanly covering 600x400 artwork', () => {
  const sizes = [2, 4, 6, 9, 12, 16, 25, 36] as const;
  for (const count of sizes) {
    const spec = generatePuzzlePieces(count);
    assert.equal(spec.total, count);
    assert.equal(spec.cols * spec.rows, count);
    assert.equal(spec.ordered.length, count);
    assert.equal(spec.shuffledIndices.length, count);
    const totalArea = spec.ordered.reduce((acc, p) => acc + p.vw * p.vh, 0);
    assert.ok(Math.abs(totalArea - 600 * 400) < 0.01, `Puzzle ${count} area mismatch`);
    assert.equal(
      spec.shuffledIndices.every((v, i) => v === i),
      false,
      `Puzzle ${count} must never start already solved`,
    );
  }
});

test('LOGIC (11 mechanics), PHRASES (28 + spoken questionPrompt), WRITING (65 guides), STORIES (8 stories)', () => {
  assert.equal(ALL_LOGIC_KINDS.length, 11);
  for (const kind of ALL_LOGIC_KINDS) {
    const round = generateLogicRound(2, SAMPLE_OBJECTS, kind);
    assert.equal(round.kind, kind);
    assert.ok(round.promptText.length >= 10);
  }

  assert.ok(DECODABLE_PHRASES.length >= 28, `Expected >= 28 phrases, got ${DECODABLE_PHRASES.length}`);
  for (const entry of DECODABLE_PHRASES) {
    const spoken = buildPhraseSpokenSequence(entry, 'listen_comprehend');
    assert.equal(spoken.length, 2);
    assert.equal(spoken[0].text, entry.phrase);
    assert.equal(spoken[1].text, entry.questionPrompt);
  }

  assert.ok(TRACE_GUIDES.length >= 65, `Expected >= 65 writing trace guides, got ${TRACE_GUIDES.length}`);
  assert.equal(INTERACTIVE_STORIES.length, 8);
  const storyIds = new Set(INTERACTIVE_STORIES.map((s) => s.id));
  for (const lv of ADVENTURE_LEVELS.filter((l) => l.area === 'cuentos' && l.mechanic === 'story')) {
    assert.ok(lv.params.storyId && storyIds.has(lv.params.storyId), `Missing story ${lv.params.storyId}`);
  }
});
