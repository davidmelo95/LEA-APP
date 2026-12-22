import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ACTIVE_DECODABLE_PHRASES,
  ACTIVE_WORDS,
  ALPHABET,
  PHONOLOGICAL_EXERCISES,
  SYLLABLE_FAMILIES,
  TAUGHT_SYLLABLE_TO_FAMILY,
} from '../data/curriculum';
import { ACTIVE_PRACTICE_WORDS } from '../data/practiceVocabulary';
import {
  EXCLUDED_ACTIVE_PHRASE_IDS,
  EXCLUDED_FROM_ACTIVE_CHILD_DECK_IDS,
  PROMOTED_ES_MX_WORD_IDS,
} from '../data/vocabularyPolicy';
import { WRITING_EXERCISES } from '../data/writingPractice';
import { RENDERED_ILLUSTRATION_KEYS } from '../art/EduIllustration';
import { audioEngine } from '../audio/audioEngine';
import {
  ACTIVE_CLASSIFY_GROUPS,
  ALL_LOGIC_KINDS,
  UNIQUE_IMAGE_GALLERY,
  generateAdaptiveSyllableRound,
  generateAlphabetRound,
  generateCountRound,
  generateLogicRound,
  generateMathOpRound,
  generateMemoryDeck,
  generatePhonologicalRound,
  generatePhraseRound,
  generateWordRound,
} from './exerciseGenerator';
import { checkAmbiguousDistractors, compareWritten, syllabifyVerified } from './linguisticsEsMx';
import { planSessionRoundMechanics } from './sessionPlanner';
import { createSessionHistory, pickUniqueSessionItem } from './sessionDeduplicator';
import { createInitialItemMastery, recordAttemptOnItem } from './adaptive';
import type { ConcreteDifficulty, LearningAids, MemoryVariant, WorldObjectKind } from '../types/lea';

const VOICE_DIRS = ['public/audio/femenina-natural', 'public/audio/masculina'] as const;
const voiceFiles = VOICE_DIRS.map((d) => new Set(fs.readdirSync(path.resolve(d))));
const existsInBothVoices = (file: string) => voiceFiles[0].has(file) && voiceFiles[1].has(file);

const SAMPLE_OBJECTS: WorldObjectKind[] = ['perla', 'concha', 'estrellaMar', 'coral', 'pez', 'cristal'];

function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function loadAuditedCsvIds(): Set<string> {
  const raw = fs.readFileSync(path.resolve('LEA_AUDITORIA_VOCABULARIO.csv'), 'utf8').trim().split('\n');
  const ids = new Set<string>();
  for (const line of raw.slice(1)) {
    const first = line.split(',')[0]?.replace(/^"|"$/g, '').trim();
    if (first) ids.add(first);
  }
  return ids;
}

test('Bloque A (exhaustivo): bancos finitos activos sin exclusiones, sin cuarentena y auditados en CSV', () => {
  const auditedIds = loadAuditedCsvIds();
  assert.equal(auditedIds.size, 618);

  for (const w of ACTIVE_WORDS) {
    assert.equal(EXCLUDED_FROM_ACTIVE_CHILD_DECK_IDS.has(w.id), false, w.id);
    assert.ok(auditedIds.has(w.id) || PROMOTED_ES_MX_WORD_IDS.has(w.id), `Palabra sin auditar ni promoción es-MX: ${w.id}`);
    assert.ok(RENDERED_ILLUSTRATION_KEYS.has(w.artKey), `Sin SVG: ${w.artKey}`);
    const clip = audioEngine.resolveRecordedClip({ clipFile: w.clipFile, text: w.word.toLowerCase(), contentType: 'word' });
    assert.ok(clip && existsInBothVoices(clip), `Sin clip en ambas voces para palabra activa ${w.id}`);
  }

  for (const pw of ACTIVE_PRACTICE_WORDS) {
    assert.equal(EXCLUDED_FROM_ACTIVE_CHILD_DECK_IDS.has(pw.id), false, pw.id);
    assert.ok(auditedIds.has(pw.id) || PROMOTED_ES_MX_WORD_IDS.has(pw.id), `PracticeWord sin auditar ni promoción es-MX: ${pw.id}`);
    assert.ok(RENDERED_ILLUSTRATION_KEYS.has(pw.artKey), `Sin SVG: ${pw.artKey}`);
    const clip = audioEngine.resolveRecordedClip({ text: pw.word, contentType: 'word' });
    assert.ok(clip && existsInBothVoices(clip), `Sin clip en ambas voces para practiceWord ${pw.id}`);
  }

  for (const p of ACTIVE_DECODABLE_PHRASES) {
    assert.equal(EXCLUDED_ACTIVE_PHRASE_IDS.has(p.id), false, p.id);
    assert.ok(RENDERED_ILLUSTRATION_KEYS.has(p.correctArt), p.id);
    assert.ok(p.questionPrompt.length > 0, p.id);
    for (const tok of p.phrase.split(/\s+/)) {
      const clean = tok.replace(/[.,¡!¿?]/g, '');
      const clip = audioEngine.resolveRecordedClip({ text: clean, contentType: 'word' });
      assert.ok(clip && existsInBothVoices(clip), `Frase ${p.id} palabra sin clip: ${clean}`);
    }
  }

  for (const ex of WRITING_EXERCISES) {
    if (ex.art) {
      assert.ok(RENDERED_ILLUSTRATION_KEYS.has(ex.art), ex.id);
    }
    const exp = audioEngine.expandRecordedSpeech({ text: ex.spoken, contentType: ex.mode === 'word' ? 'word' : 'phrase' });
    assert.ok(
      exp.every((part) => {
        const c = audioEngine.resolveRecordedClip(part);
        return Boolean(c && existsInBothVoices(c));
      }),
      `Sin audio para ejercicio de escritura ${ex.id}`,
    );
  }

  assert.equal(PHONOLOGICAL_EXERCISES.length, 1015);
  for (const ex of PHONOLOGICAL_EXERCISES) {
    assert.equal(ex.options.filter((o) => o.id === ex.correctId).length, 1, ex.id);
    assert.equal(new Set(ex.options.map((o) => o.id)).size, ex.options.length, ex.id);
    const clip = audioEngine.resolveRecordedClip({ clipFile: ex.clipFile, text: ex.promptSpoken, contentType: 'phonological' });
    assert.ok(clip && existsInBothVoices(clip), ex.id);
  }

  for (const g of UNIQUE_IMAGE_GALLERY) {
    assert.notEqual(g.artKey, 'ocho_vocab', 'ocho_vocab no debe estar en UNIQUE_IMAGE_GALLERY');
    assert.notEqual(g.artKey, 'feliz', 'feliz no debe estar en UNIQUE_IMAGE_GALLERY');
    assert.ok(RENDERED_ILLUSTRATION_KEYS.has(g.artKey), g.artKey);
  }
  for (const promotedConcrete of ['ruleta', 'pavo', 'lechuga', 'bicho']) {
    assert.ok(UNIQUE_IMAGE_GALLERY.some((g) => g.artKey === promotedConcrete), `Falta en galería: ${promotedConcrete}`);
  }
  assert.equal(ACTIVE_CLASSIFY_GROUPS.some((g) => g.id === 'lugares_extra'), true);
});

test('Bloque B (multi-semilla): generadores dinámicos con dificultades, familias, perfiles previos y ayudas', () => {
  const familyKeys = Object.keys(SYLLABLE_FAMILIES);
  const knowledgeProfiles = [
    ['M', 'P'],
    ['M', 'P', 'S', 'L', 'T', 'N', 'D'],
    familyKeys,
  ];
  const memoryVariants: MemoryVariant[] = [
    'imagen_imagen', 'letra_letra', 'mayus_minus', 'letra_dibujo',
    'silaba_silaba', 'silaba_imagen', 'palabra_imagen', 'numero_cantidad',
    'suma_resultado', 'resta_resultado', 'sonido_imagen', 'sonido_letra',
  ];
  const aidConfigs: LearningAids[] = [
    { visual: 'guided', audio: 'guided' },
    { visual: 'adaptive', audio: 'adaptive' },
    { visual: 'onDemand', audio: 'adaptive' },
    { visual: 'minimal', audio: 'independent' },
  ];

  const legacyMastery = {
    practice_initial_vela: {
      ...createInitialItemMastery('practice_initial_vela', 'phoneme', 'abc', 'phonological'),
      mastery: 25,
      evidenceQuality: 'inconclusive_legacy' as const,
      confusions: { bebe: 2 },
    },
  };

  for (let seed = 1; seed <= 15; seed++) {
    const rng = makeRng(seed * 7919);
    const diff = (((seed - 1) % 5) + 1) as ConcreteDifficulty;
    const fam = familyKeys[(seed - 1) % familyKeys.length];
    const knownFams = knowledgeProfiles[seed % knowledgeProfiles.length];
    const aids = aidConfigs[seed % aidConfigs.length];

    const sylRound = generateAdaptiveSyllableRound(diff, { type: 'family', value: fam }, rng, {
      itemMastery: legacyMastery,
    });
    assert.ok(sylRound.options.some((o) => compareWritten(o.syllable, sylRound.target.syllable)));
    assert.equal(new Set(sylRound.options.map((o) => o.syllable)).size, sylRound.options.length);

    const abcRound = generateAlphabetRound(diff, 4, rng, { itemMastery: legacyMastery });
    assert.ok(abcRound.options.some((o) => o.key === abcRound.target.key));
    assert.equal(new Set(abcRound.options.map((o) => o.key)).size, abcRound.options.length);
    assert.ok(ALPHABET.some((a) => a.key === abcRound.target.key));

    const phonoRound = generatePhonologicalRound(diff, rng, { itemMastery: legacyMastery });
    assert.equal(phonoRound.options.filter((o) => o.id === phonoRound.correctId).length, 1);

    const wordRound = generateWordRound(diff, rng, {
      levelParams: { allowedFamilies: knownFams, targetItemIds: [] },
      itemMastery: legacyMastery,
    });
    assert.equal(EXCLUDED_FROM_ACTIVE_CHILD_DECK_IDS.has(wordRound.word.id), false);
    assert.ok(wordRound.syllableChoices.length >= wordRound.word.syllables.length);

    const phraseRound = generatePhraseRound(diff, rng, {
      levelParams: { allowedFamilies: knownFams, targetItemIds: [] },
      itemMastery: legacyMastery,
    });
    assert.equal(EXCLUDED_ACTIVE_PHRASE_IDS.has(phraseRound.entry.id), false);
    assert.equal(phraseRound.options.filter((o) => o.correct).length, 1);

    const cnt = generateCountRound(diff, SAMPLE_OBJECTS, rng, { itemMastery: legacyMastery });
    assert.ok(cnt.options.includes(cnt.target));
    const add = generateMathOpRound('add', diff, SAMPLE_OBJECTS, rng);
    assert.equal(add.answer, add.a + add.b);
    assert.ok(add.options.includes(add.answer));
    const sub = generateMathOpRound('sub', diff, SAMPLE_OBJECTS, rng);
    assert.equal(sub.answer, sub.a - sub.b);
    assert.ok(sub.answer >= 0 && sub.options.includes(sub.answer));

    for (const v of memoryVariants) {
      const pairs = ([2, 4, 6] as const)[(seed + v.length) % 3];
      const deck = generateMemoryDeck(v, pairs, SAMPLE_OBJECTS, rng, diff);
      // Anexo N: en dificultad 1 (max=5) sólo existen 4 resultados positivos únicos (2..5 en suma, 1..4 en resta).
      const expectedPairs = (v === 'suma_resultado' || v === 'resta_resultado') && diff === 1 ? Math.min(pairs, 4) : pairs;
      assert.equal(deck.length, expectedPairs * 2, `${v} seed=${seed} diff=${diff}`);
      const counts = new Map<string, number>();
      for (const c of deck) counts.set(c.pairId, (counts.get(c.pairId) ?? 0) + 1);
      assert.ok([...counts.values()].every((n) => n === 2));
      if (v === 'suma_resultado' || v === 'resta_resultado') {
        const answers = deck.filter((c) => c.uid.endsWith('_res')).map((c) => c.label);
        assert.equal(new Set(answers).size, answers.length, `Resultados duplicados en ${v} seed=${seed}`);
      }
    }

    for (const kind of ALL_LOGIC_KINDS) {
      const round = generateLogicRound(diff, SAMPLE_OBJECTS, kind, rng, seed);
      assert.equal(round.kind, kind);
      if (kind === 'classify') {
        const parts = audioEngine.expandRecordedSpeech({ text: round.promptText, contentType: 'instruction' });
        assert.ok(parts.length > 0, `Sin expansión para classify: ${round.promptText}`);
        for (const part of parts) {
          const clip = audioEngine.resolveRecordedClip(part);
          assert.ok(clip && existsInBothVoices(clip) && clip !== 'inst_catch.mp3', `Classify sin clip real: ${round.promptText}`);
        }
        assert.equal(round.classifyOptions!.filter((o) => o.belongs).length, 1);
      }
      if (kind === 'oddOne') {
        assert.equal(round.oddItems!.filter((x) => x.isOdd).length, 1);
      }
      if (kind === 'maze') {
        assert.equal(round.mazePaths!.filter((p) => p.reachesGoal).length, 1);
      }
    }

    const baseItem = createInitialItemMastery(`M:${sylRound.target.syllable}`, 'syllable', 'mono', 'monoListen');
    const afterAttempt = recordAttemptOnItem(baseItem, {
      correct: true,
      firstTry: true,
      assisted: aids.visual === 'guided',
      contextKey: `mono_${seed}`,
      sessionId: `sess_${seed}`,
      timestamp: 1000 + seed,
    });
    assert.equal(afterAttempt.firstTryCorrect, aids.visual === 'guided' ? 0 : 1);
    assert.equal(afterAttempt.assistedCorrect, aids.visual === 'guided' ? 1 : 0);
  }

  const areaMechanics: Record<string, string> = {
    numeros: 'findNum', sumas: 'sumVisual', restas: 'subVisual',
    mono: 'monoListen', silabas: 'buildWord', abc: 'abcFind',
    escritura: 'trace', memorama: 'memory', rompecabezas: 'puzzle',
    logica: 'pattern', cuentos: 'story',
  };
  for (const [area, mech] of Object.entries(areaMechanics)) {
    const plan = planSessionRoundMechanics(area as Parameters<typeof planSessionRoundMechanics>[0], mech, 6, { numericMax: 20 });
    assert.equal(plan.length, 6, area);
    if (['numeros', 'sumas', 'restas', 'mono', 'silabas', 'abc'].includes(area)) {
      for (let i = 1; i < plan.length; i++) {
        assert.notEqual(plan[i], plan[i - 1], `Repetición consecutiva de mecánica en ${area}: ${plan.join(',')}`);
      }
    }
  }

  for (const ex of PHONOLOGICAL_EXERCISES.filter((e) => e.id.startsWith('practice_initial_')).slice(0, 30)) {
    const correct = ex.options.find((o) => o.id === ex.correctId)!;
    const distractors = ex.options.filter((o) => o.id !== ex.correctId).map((o) => o.label);
    const res = checkAmbiguousDistractors({
      prompt: ex.promptWord,
      correct: correct.label,
      distractors,
      mode: 'phonological_initial_syllable',
    });
    assert.equal(res.valid, true, `Distractor ambiguo en ${ex.id}: ${res.reason ?? res.ambiguousDistractors.join(', ')}`);
  }

  const history = createSessionHistory();
  const words6 = ACTIVE_WORDS.slice(0, 12);
  const picked = Array.from({ length: 6 }, () =>
    pickUniqueSessionItem(history, words6, (w) => w.id, undefined, {
      rng: makeRng(4242),
      getCategory: (w) => syllabifyVerified(w.word)[0] ?? w.word[0],
    }),
  );
  assert.equal(new Set(picked.map((w) => w.item.id)).size, 6);
  assert.equal(Object.keys(TAUGHT_SYLLABLE_TO_FAMILY).length, 100);
});
