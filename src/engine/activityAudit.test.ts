import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ACTIVE_DECODABLE_PHRASES,
  ACTIVE_DECODABLE_WORDS,
  DECODABLE_PHRASES,
  getControlledPhrasePool,
  getGuidedSentences,
  GUIDED_SENTENCE_SYLLABLES,
  SYLLABLE_FAMILIES,
  TAUGHT_SYLLABLE_TO_FAMILY,
} from '../data/curriculum';
import { WRITING_EXERCISES } from '../data/writingPractice';
import { INTERACTIVE_STORIES } from '../data/stories';
import { getLevelById } from '../data/levels';
import { NON_CONCRETE_IMAGE_ART_KEYS } from '../data/vocabularyPolicy';
import {
  comparePhonological,
  getInitialPhoneme,
  getWrittenSyllableKey,
  toPhonologicalEsMx,
} from './linguisticsEsMx';
import {
  EXPANDED_CLASSIFY_GROUPS,
  generateCountRound,
  generateLogicRound,
  generateMathOpRound,
  generateMemoryDeck,
  generatePhraseRound,
  generateWordRound,
  UNIQUE_IMAGE_GALLERY,
} from './exerciseGenerator';
import { getSyllableExamples } from './syllablePractice';
import { createInitialItemMastery, recordAttemptOnItem } from './adaptive';
import { audioEngine } from '../audio/audioEngine';
import type { ConcreteDifficulty, ItemMastery, WorldObjectKind } from '../types/lea';

const VOICE_DIRS = ['public/audio/femenina-natural', 'public/audio/masculina'] as const;
const voiceFiles = VOICE_DIRS.map((dir) => new Set(fs.readdirSync(path.resolve(dir))));
const existsInBothVoices = (file: string) => voiceFiles[0].has(file) && voiceFiles[1].has(file);

const seeded = (initial: number) => {
  let n = initial >>> 0;
  return () => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
    return n / 4294967296;
  };
};

const SAMPLE_WORLD_OBJECTS: WorldObjectKind[] = [
  'perla',
  'concha',
  'estrellaMar',
  'coral',
  'pez',
  'cristal',
];

test('F5.4 buildWord: 0 distractores duplicados por tilde u homófonos es-MX en las palabras activas', () => {
  let checked = 0;
  for (const w of ACTIVE_DECODABLE_WORDS) {
    for (let seed = 1; seed <= 5; seed++) {
      const round = generateWordRound(w.tier, seeded(seed * 997 + checked), {
        levelParams: {
          strictStudyTargets: true,
          targetItemIds: [w.id],
          wordMaxTier: 5,
        },
      });
      assert.equal(round.word.id, w.id);
      const targetCount = w.syllables.length;
      const targetWritten = new Set(w.syllables.map((s) => getWrittenSyllableKey(s)));
      const targetPhonological = new Set(w.syllables.map((s) => toPhonologicalEsMx(s)));

      // Separar las instancias exactas de la palabra objetivo de los distractores agregados.
      const remainingTarget = [...w.syllables];
      const distractors: string[] = [];
      for (const tile of round.syllableChoices) {
        const idx = remainingTarget.indexOf(tile);
        if (idx >= 0) remainingTarget.splice(idx, 1);
        else distractors.push(tile);
      }
      assert.equal(remainingTarget.length, 0);
      assert.ok(round.syllableChoices.length > targetCount);

      const seenDistWritten = new Set<string>();
      const seenDistPhono = new Set<string>();
      for (const d of distractors) {
        const wk = getWrittenSyllableKey(d);
        const pk = toPhonologicalEsMx(d);
        assert.ok(
          !targetWritten.has(wk),
          `Distractor duplicado por tilde/grafía en ${w.id}: "${d}" vs ${w.syllables.join('-')}`,
        );
        assert.ok(
          !w.syllables.some((ts) => comparePhonological(ts, d)) && !targetPhonological.has(pk),
          `Distractor homófono en ${w.id}: "${d}" vs ${w.syllables.join('-')}`,
        );
        assert.ok(
          !seenDistWritten.has(wk) && !seenDistPhono.has(pk),
          `Par de distractores equivalentes en ${w.id}: "${d}" en [${distractors.join(',')}]`,
        );
        seenDistWritten.add(wk);
        seenDistPhono.add(pk);
      }
      checked++;
    }
  }
  assert.equal(checked, ACTIVE_DECODABLE_WORDS.length * 5);
});

test('F5.5/F5.6 frases y escritura: excluyen phrase_exp_dame_pomo preservando 311 IDs históricos', () => {
  assert.equal(DECODABLE_PHRASES.length, 311);
  assert.equal(ACTIVE_DECODABLE_PHRASES.length, 310);
  assert.ok(DECODABLE_PHRASES.some((p) => p.id === 'phrase_exp_dame_pomo'));
  assert.ok(!ACTIVE_DECODABLE_PHRASES.some((p) => p.id === 'phrase_exp_dame_pomo'));
  assert.ok(GUIDED_SENTENCE_SYLLABLES.phrase_exp_dame_pomo);

  const allFamilies = Object.keys(SYLLABLE_FAMILIES);
  const controlled = getControlledPhrasePool(allFamilies, 5);
  assert.equal(controlled.length, 283);
  assert.ok(!controlled.some((p) => p.id === 'phrase_exp_dame_pomo'));

  const fullMastery: Record<string, ItemMastery> = {};
  for (const syl of Object.keys(TAUGHT_SYLLABLE_TO_FAMILY)) {
    let rec = createInitialItemMastery(syl, 'syllable', 'mono', 'read_syllables');
    for (let i = 0; i < 2; i++) {
      rec = recordAttemptOnItem(rec, {
        correct: true,
        firstTry: true,
        assisted: false,
        timestamp: 1000 + i,
      });
    }
    fullMastery[syl] = rec;
  }
  const guided = getGuidedSentences(fullMastery);
  assert.equal(guided.length, 283);
  assert.ok(!guided.some((p) => p.id === 'phrase_exp_dame_pomo'));

  for (let seed = 1; seed <= 30; seed++) {
    const r = generatePhraseRound(5, seeded(seed * 313));
    assert.notEqual(r.entry.id, 'phrase_exp_dame_pomo');
    assert.ok(!/\bpomo\b/i.test(r.entry.phrase));
  }

  assert.equal(WRITING_EXERCISES.length, 1034);
  assert.ok(!WRITING_EXERCISES.some((ex) => ex.id.includes('phrase_exp_dame_pomo')));
  assert.ok(!WRITING_EXERCISES.some((ex) => /\bpomo\b/i.test(ex.spoken)));
});

test('F5.7 Memorama: cero colisiones fonéticas en letra_dibujo, silaba_silaba y silaba_imagen (40 semillas × 12 parejas)', () => {
  for (let seed = 1; seed <= 40; seed++) {
    const ldDeck = generateMemoryDeck('letra_dibujo', 12, SAMPLE_WORLD_OBJECTS, seeded(seed * 101), 5);
    assert.equal(ldDeck.length, 24);
    const seenPh = new Set<string>();
    for (const card of ldDeck.filter((c) => c.kind === 'letterArt')) {
      const ph = getInitialPhoneme(card.spokenText);
      assert.ok(!seenPh.has(ph), `Colisión de fonema inicial en letra_dibujo seed=${seed}: ${card.spokenText} (${ph})`);
      seenPh.add(ph);
    }

    const ssDeck = generateMemoryDeck('silaba_silaba', 12, SAMPLE_WORLD_OBJECTS, seeded(seed * 211), 5);
    assert.equal(ssDeck.length, 24);
    const seenSylSounds = new Set<string>();
    const seenPairIds = new Set<string>();
    for (const card of ssDeck) {
      if (seenPairIds.has(card.pairId)) continue;
      seenPairIds.add(card.pairId);
      const sound = toPhonologicalEsMx(card.label);
      assert.ok(!seenSylSounds.has(sound), `Colisión homófona en silaba_silaba seed=${seed}: ${card.label} (${sound})`);
      seenSylSounds.add(sound);
    }

    const siDeck = generateMemoryDeck('silaba_imagen', 12, SAMPLE_WORLD_OBJECTS, seeded(seed * 307), 5);
    assert.equal(siDeck.length, 24);
    const seenSiSounds = new Set<string>();
    for (const textCard of siDeck.filter((c) => c.kind === 'text')) {
      const sound = toPhonologicalEsMx(textCard.label);
      assert.ok(!seenSiSounds.has(sound), `Colisión homófona en silaba_imagen seed=${seed}: ${textCard.label}`);
      seenSiSounds.add(sound);
      const artCard = siDeck.find((c) => c.pairId === textCard.pairId && c.kind === 'letterArt');
      assert.ok(artCard?.artKey);
      assert.ok(
        getSyllableExamples(textCard.label).some(
          (w) => w.position === 0 && w.artKey === artCard.artKey && w.word === artCard.spokenText,
        ),
      );
    }
  }
});

test('F5.8 cuentos: título real en cuentos_lv_6, rigor astronómico en cohete_estrellas y banderas §40', () => {
  const lv6 = getLevelById('cuentos_lv_6');
  assert.ok(lv6);
  assert.equal(lv6.title, 'El reino de cristal');
  assert.equal(lv6.params.storyId, 'pinguino_cristal');

  const cohete = INTERACTIVE_STORIES.find((s) => s.id === 'cohete_estrellas');
  assert.ok(cohete);
  const e2 = cohete.pages.find((p) => p.id === 'e2');
  assert.ok(e2?.choice);
  assert.ok(!/planeta/i.test(e2.choice.prompt));
  assert.equal(e2.audioReviewFlag, undefined);
  assert.equal(
    audioEngine.resolveRecordedClip({ text: e2.choice.prompt, contentType: 'story' }),
    'extra_37117591.mp3',
  );
  const e2Parts = audioEngine.expandRecordedSpeech({ text: e2.choice.prompt, contentType: 'story' });
  assert.ok(e2Parts.length > 0);
  for (const part of e2Parts) {
    const clip = audioEngine.resolveRecordedClip(part);
    assert.ok(clip && existsInBothVoices(clip), `Audio faltante para cohete e2: ${part.text}`);
  }

  const monoMapa = INTERACTIVE_STORIES.find((s) => s.id === 'mono_mapa');
  const m2 = monoMapa?.pages.find((p) => p.id === 'm2');
  assert.equal(m2?.clipFile, 'story_mono_mapa_p2_v2.mp3');
  assert.equal(m2?.audioReviewFlag, undefined);
  assert.ok(m2?.fullText.includes('melón y una piña'));

  for (const st of INTERACTIVE_STORIES) {
    assert.ok(!/lectura\s+(aut[oó]noma|avanzada|comprensiva)/i.test(st.subtitle), `${st.id}: ${st.subtitle}`);
  }
});

test('F5.9 matemáticas: conteo y operaciones sin negativos ni opciones duplicadas', () => {
  for (const diff of [1, 2, 3, 4, 5] as ConcreteDifficulty[]) {
    for (let seed = 1; seed <= 15; seed++) {
      const c = generateCountRound(diff, SAMPLE_WORLD_OBJECTS, seeded(seed * 17 + diff));
      assert.ok(c.target >= 1);
      assert.equal(new Set(c.options).size, c.options.length);
      assert.ok(c.options.includes(c.target));

      const add = generateMathOpRound('add', diff, SAMPLE_WORLD_OBJECTS, seeded(seed * 29 + diff));
      assert.equal(add.answer, add.a + add.b);
      assert.ok(add.answer >= 0);
      assert.equal(new Set(add.options).size, add.options.length);
      assert.ok(add.options.includes(add.answer));

      const sub = generateMathOpRound('sub', diff, SAMPLE_WORLD_OBJECTS, seeded(seed * 43 + diff));
      assert.equal(sub.answer, sub.a - sub.b);
      assert.ok(sub.answer >= 0);
      assert.equal(new Set(sub.options).size, sub.options.length);
      assert.ok(sub.options.includes(sub.answer));
    }
  }
});

test('F5.10 lógica: concordancia una estrella, galería concreta con audio y grupos de clasificación depurados', () => {
  let sawStar = false;
  for (let seed = 1; seed <= 60; seed++) {
    const r = generateLogicRound(5, SAMPLE_WORLD_OBJECTS, 'shapes', seeded(seed * 61), seed);
    assert.ok(!/\bun estrella\b/i.test(r.promptText), `Error de género: ${r.promptText}`);
    if (r.shapeTarget?.id === 'star') {
      sawStar = true;
      assert.equal(r.promptText, 'Toca la figura que es una estrella.');
      const expanded = audioEngine.expandRecordedSpeech({ text: r.promptText, contentType: 'instruction' });
      assert.ok(expanded.length > 0);
      for (const part of expanded) {
        const clip = audioEngine.resolveRecordedClip(part);
        assert.ok(clip && existsInBothVoices(clip), `Audio faltante para una estrella: ${part.text}`);
        assert.notEqual(clip, 'extra_d562f3f9.mp3', 'No debe reproducir el MP3 obsoleto "un estrella"');
      }
    }
  }
  assert.ok(sawStar, 'Las semillas deben ejercitar la figura estrella');

  assert.ok(UNIQUE_IMAGE_GALLERY.length > 300);
  for (const item of UNIQUE_IMAGE_GALLERY) {
    assert.ok(!NON_CONCRETE_IMAGE_ART_KEYS.has(item.artKey), `Clave no concreta en galería: ${item.artKey}`);
    const clip = audioEngine.resolveRecordedClip({ text: item.word, contentType: 'word' });
    assert.ok(clip && existsInBothVoices(clip), `Falta clip de palabra en ambas voces para ${item.artKey}:${item.word}`);
  }

  assert.ok(EXPANDED_CLASSIFY_GROUPS.length >= 8);
  const badMembers = new Set(['joroba', 'galope', 'aleta', 'plumaje', 'manada', 'pata', 'entero', 'cumple', 'rápido', 'subida', 'piso']);
  for (const group of EXPANDED_CLASSIFY_GROUPS) {
    assert.equal(group.label[0], group.label[0].toLocaleUpperCase('es-MX'), `Etiqueta sin mayúscula inicial: ${group.label}`);
    for (const m of group.matches) {
      assert.ok(!NON_CONCRETE_IMAGE_ART_KEYS.has(m.artKey), `Miembro no concreto en ${group.id}: ${m.artKey}`);
      assert.ok(!badMembers.has(m.artKey), `Falso miembro en ${group.id}: ${m.artKey}`);
      if (group.id === 'vehiculos_extra') {
        assert.notEqual(m.artKey, 'vuelo', 'vuelo (acción) no debe entrar en vehiculos_extra');
      }
    }
    for (const nm of group.nonMatches) {
      assert.ok(!NON_CONCRETE_IMAGE_ART_KEYS.has(nm.artKey), `Distractor no concreto en ${group.id}: ${nm.artKey}`);
    }
  }
});
