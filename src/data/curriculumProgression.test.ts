import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ALPHABET,
  CURRICULUM_SKILLS,
  DECODABLE_PHRASES,
  DECODABLE_WORDS,
  getControlledPhrasePool,
  getGuidedSentences,
  getPhraseDecodingVerification,
  GUIDED_SENTENCE_SYLLABLES,
  isPhraseAutonomousDecodable,
  SYLLABLE_FAMILIES,
  SYLLABLE_FAMILY_METADATA,
  TAUGHT_SYLLABLE_TO_FAMILY,
  UNTAPPED_ORTHOGRAPHIC_AND_COMPLEX_GROUPS,
} from './curriculum';
import { resolvePhraseReadingMode } from './curriculumProgression';
import { ADVENTURE_LEVELS, ALL_AREAS } from './levels';
import { getStoryReadingInfo, INTERACTIVE_STORIES } from './stories';
import { getDecodingRequirements, SPANISH_ALPHABET_LETTERS } from '../engine/linguisticsEsMx';
import { audioEngine } from '../audio/audioEngine';
import { createInitialItemMastery, recordAttemptOnItem } from '../engine/adaptive';
import type { ItemMastery } from '../types/lea';

const VOICE_DIRS = ['public/audio/femenina-natural', 'public/audio/masculina'] as const;
const voiceFiles = VOICE_DIRS.map((dir) => new Set(fs.readdirSync(path.resolve(dir))));
const existsInBothVoices = (file: string) => voiceFiles[0].has(file) && voiceFiles[1].has(file);

test('F4.1: áreas conservan sus 11 IDs históricos, renombran Monosílabos y resuelven audio sin contradicción', () => {
  const expectedIds = [
    'numeros', 'sumas', 'mono', 'silabas', 'abc',
    'restas', 'escritura', 'memorama', 'rompecabezas', 'logica', 'cuentos',
  ];
  assert.deepEqual(ALL_AREAS.map((a) => a.id), expectedIds);

  const mono = ALL_AREAS.find((a) => a.id === 'mono')!;
  const silabas = ALL_AREAS.find((a) => a.id === 'silabas')!;
  assert.equal(mono.title, 'Familias silábicas');
  assert.equal(silabas.title, 'Palabras y frases');
  assert.equal(mono.clipFile, undefined);
  assert.equal(silabas.clipFile, undefined);
  assert.equal(mono.spokenIntro, 'Familias silábicas. Elige una familia de sílabas para practicar.');
  assert.equal(silabas.spokenIntro, 'Palabras y frases. Arma palabras y lee oraciones cortas.');

  for (const area of ALL_AREAS) {
    assert.ok(!/monos[ií]lab/i.test(area.title), `Título impreciso en ${area.id}: ${area.title}`);
    assert.ok(!/monos[ií]lab/i.test(area.spokenIntro), `spokenIntro impreciso en ${area.id}: ${area.spokenIntro}`);
    const resolved = audioEngine.resolveRecordedClip({ clipFile: area.clipFile, text: area.spokenIntro, contentType: 'instruction' });
    assert.ok(resolved && existsInBothVoices(resolved), `Sin clip válido en ambas voces para área ${area.id}`);
  }

  assert.equal(ADVENTURE_LEVELS.length, 165);
  const abcLv2 = ADVENTURE_LEVELS.find((l) => l.id === 'abc_lv_2')!;
  assert.equal(abcLv2.title, 'Sonido inicial');
  assert.equal(abcLv2.readingModality, 'comprension_oral');

  const cuentosLv14 = ADVENTURE_LEVELS.find((l) => l.id === 'cuentos_lv_14')!;
  assert.equal(cuentosLv14.description, 'Lectura acompañada');
  assert.equal(cuentosLv14.readingModality, 'lectura_acompanada');

  for (const lv of ADVENTURE_LEVELS.filter((l) => l.mechanic === 'story')) {
    assert.notEqual(lv.readingModality, 'lectura_autonoma', `${lv.id} no debe declararse lectura autónoma`);
    assert.ok(!/lectura aut[oó]noma/i.test(lv.description), `${lv.id} tiene descripción contradictoria`);
  }
});

test('F4.2: ALPHABET conserva las 27 letras oficiales (sin CH/LL), separa nombre vs sonido y mantiene sincronía §40', () => {
  assert.equal(ALPHABET.length, 27);
  assert.deepEqual(
    ALPHABET.map((a) => a.letter),
    SPANISH_ALPHABET_LETTERS.map((l) => l.letter),
  );
  assert.deepEqual(
    ALPHABET.map((a) => a.officialName),
    SPANISH_ALPHABET_LETTERS.map((l) => l.officialName),
  );
  assert.ok(!ALPHABET.some((a) => a.letter === 'CH' || a.letter === 'LL'));

  for (const entry of ALPHABET) {
    assert.ok(entry.officialName.trim().length > 0, `Falta officialName en ${entry.letter}`);
    assert.ok(entry.phonemeHint.includes(entry.officialName), `phonemeHint debe nombrar ${entry.officialName} en ${entry.letter}`);
    assert.ok(existsInBothVoices(entry.clipAbc), `Falta ${entry.clipAbc}`);
    assert.ok(existsInBothVoices(entry.clipSelect), `Falta ${entry.clipSelect}`);
  }

  const byKey = Object.fromEntries(ALPHABET.map((a) => [a.key, a]));
  assert.deepEqual(byKey.h.phonemesEsMx, []);
  assert.equal(byKey.h.soundKind, 'muda');
  assert.deepEqual(byKey.b.phonemesEsMx, ['/b/']);
  assert.deepEqual(byKey.v.phonemesEsMx, ['/b/']);
  assert.deepEqual(byKey.s.phonemesEsMx, ['/s/']);
  assert.deepEqual(byKey.z.phonemesEsMx, ['/s/']);
  assert.ok(byKey.c.phonemesEsMx.length >= 2);
  assert.ok(byKey.g.phonemesEsMx.length >= 2);
  assert.ok(byKey.r.phonemesEsMx.length >= 2);
  assert.ok(byKey.x.phonemesEsMx.length >= 3);
  assert.ok(byKey.y.phonemesEsMx.length >= 2);

  // Lote 3 (`1a8c318`): Y estandarizada a "Yoyo" (llana es-MX) con clips versionados v2 y previos preservados en disco.
  assert.equal(byKey.y.word, 'Yoyo');
  assert.equal(byKey.y.clipAbc, 'abc_y_v2.mp3');
  assert.equal(byKey.y.clipSelect, 'sel_y_v2.mp3');
  assert.equal(byKey.y.audioReviewFlag, undefined);
  assert.equal(byKey.y.pendingAudioClipsFase8, undefined);
  for (const clip of ['abc_y.mp3', 'sel_y.mp3', 'extra_79f90c81.mp3', 'extra_1ace3d02.mp3', 'phono_practice_count_oral_yoyo.mp3']) {
    assert.ok(existsInBothVoices(clip), `Clip previo sustituido debe permanecer preservado en disco: ${clip}`);
  }

  assert.equal(byKey.nn.word, 'Ñandú');
  assert.equal(byKey.nn.audioReviewFlag, 'revisar_fase8_nandu_frecuencia');
  assert.deepEqual(byKey.nn.pendingAudioClipsFase8, ['abc_nn.mp3', 'sel_nn.mp3']);

  assert.equal(byKey.w.word, 'Waffle');
  assert.equal(byKey.w.audioReviewFlag, 'revisar_fase8_waffle_prestamo');
  assert.deepEqual(byKey.w.pendingAudioClipsFase8, ['abc_w.mp3', 'sel_w.mp3']);
});

test('F4.3: las 20 familias silábicas tienen metadatos estructurales completos y 12 grupos futuros sin cuotas artificiales', () => {
  const familyKeys = Object.keys(SYLLABLE_FAMILIES).sort();
  assert.equal(familyKeys.length, 20);
  assert.deepEqual(Object.keys(SYLLABLE_FAMILY_METADATA).sort(), familyKeys);
  assert.equal(Object.keys(TAUGHT_SYLLABLE_TO_FAMILY).length, 100);

  const structures = new Set(Object.values(SYLLABLE_FAMILY_METADATA).map((m) => m.structure));
  for (const expected of ['cv_inicial', 'cv_extendida', 'digrafo', 'regla_ortografica', 'inversa_vc', 'trabada_ccv'] as const) {
    assert.ok(structures.has(expected), `Falta estructura ${expected}`);
  }

  assert.equal(SYLLABLE_FAMILY_METADATA.CH.structure, 'digrafo');
  assert.equal(SYLLABLE_FAMILY_METADATA.C.structure, 'regla_ortografica');
  assert.equal(SYLLABLE_FAMILY_METADATA.G.structure, 'regla_ortografica');
  assert.equal(SYLLABLE_FAMILY_METADATA.INV.structure, 'inversa_vc');
  assert.ok(SYLLABLE_FAMILY_METADATA.V.scarceSyllables?.vu);
  assert.ok(SYLLABLE_FAMILY_METADATA.Ñ.scarceSyllables?.ñu);
  assert.ok(SYLLABLE_FAMILY_METADATA.INV.scarceSyllables?.un);

  assert.equal(UNTAPPED_ORTHOGRAPHIC_AND_COMPLEX_GROUPS.length, 12);
  assert.ok(UNTAPPED_ORTHOGRAPHIC_AND_COMPLEX_GROUPS.every((g) => g.forceFiveSyllables === false));
});

test('F4.4: progresión de 18 habilidades es acíclica y toda palabra/frase/cuento verifica sus requisitos reales', () => {
  assert.equal(CURRICULUM_SKILLS.length, 18);
  assert.deepEqual(
    CURRICULUM_SKILLS.map((s) => s.order),
    Array.from({ length: 18 }, (_, i) => i + 1),
  );
  const byId = new Map(CURRICULUM_SKILLS.map((s) => [s.id, s]));
  assert.equal(byId.size, 18);
  for (const skill of CURRICULUM_SKILLS) {
    for (const req of skill.softPrerequisites) {
      const target = byId.get(req);
      assert.ok(target, `Prerrequisito inexistente ${req} en ${skill.id}`);
      assert.ok(target.order < skill.order, `Orden/ciclo inválido: ${req} -> ${skill.id}`);
    }
  }

  // 500 DECODABLE_WORDS verificadas 1:1 con getDecodingRequirements.
  assert.equal(DECODABLE_WORDS.length, 500);
  for (const w of DECODABLE_WORDS) {
    const req = getDecodingRequirements(w.word, TAUGHT_SYLLABLE_TO_FAMILY);
    assert.equal(req.decodable, true, `Palabra no decodificable en DECODABLE_WORDS: ${w.id} (${req.untaughtSyllables.join(',')})`);
    assert.deepEqual([...new Set(w.requiredFamilies)].sort(), [...new Set(req.requiredFamilies)].sort(), w.id);
  }

  // 311 DECODABLE_PHRASES: 0 familias declaradas faltantes.
  assert.equal(DECODABLE_PHRASES.length, 311);
  let autonomousCount = 0;
  let accompaniedClassicCount = 0;
  for (const p of DECODABLE_PHRASES) {
    const req = getDecodingRequirements(p.phrase, TAUGHT_SYLLABLE_TO_FAMILY);
    const declared = new Set(p.requiredFamilies);
    const missing = req.requiredFamilies.filter((f) => !declared.has(f));
    assert.deepEqual(missing, [], `Familias faltantes en ${p.id} ("${p.phrase}")`);

    const v = getPhraseDecodingVerification(p);
    assert.equal(v.decodable, req.decodable, p.id);
    if (v.decodable) autonomousCount++;
    else accompaniedClassicCount++;
  }
  assert.equal(autonomousCount, 293); // 284 guiadas + 9 clásicas decodificables
  assert.equal(accompaniedClassicCount, 18); // 18 clásicas protegidas como acompañadas

  // Las 284 frases guiadas son estrictamente decodificables; los pools guiados jamás filtran sílabas no enseñadas.
  const guidedIds = Object.keys(GUIDED_SENTENCE_SYLLABLES);
  assert.equal(guidedIds.length, 284);
  for (const id of guidedIds) {
    const p = DECODABLE_PHRASES.find((x) => x.id === id)!;
    assert.ok(p, `Falta frase guiada ${id}`);
    assert.equal(isPhraseAutonomousDecodable(p), true, `Frase guiada no decodificable: ${id}`);
  }

  const allFamilies = Object.keys(SYLLABLE_FAMILIES);
  const fullPool = getControlledPhrasePool(allFamilies, 5);
  // Fase 5 (F5.5): phrase_exp_dame_pomo se excluye de pools activos; DECODABLE_PHRASES conserva 311 IDs y GUIDED_SENTENCE_SYLLABLES conserva 284.
  assert.equal(fullPool.length, 283);
  assert.ok(!fullPool.some((p) => p.id === 'phrase_exp_dame_pomo'));
  assert.ok(fullPool.every((p) => isPhraseAutonomousDecodable(p)));

  const fullMastery: Record<string, ItemMastery> = {};
  for (const syl of Object.keys(TAUGHT_SYLLABLE_TO_FAMILY)) {
    let rec = createInitialItemMastery(syl, 'syllable', 'mono', 'read_syllables');
    for (let i = 0; i < 2; i++) rec = recordAttemptOnItem(rec, { correct: true, firstTry: true, assisted: false, timestamp: 1000 + i });
    fullMastery[syl] = rec;
  }
  const guidedSentences = getGuidedSentences(fullMastery);
  assert.equal(guidedSentences.length, 283);
  assert.ok(!guidedSentences.some((p) => p.id === 'phrase_exp_dame_pomo'));
  assert.ok(guidedSentences.every((p) => isPhraseAutonomousDecodable(p)));

  // Guarda de modalidad en phraseRead.
  for (const id of ['phrase_gato_casa', 'phrase_elefante_plato', 'phrase_pato_pelota']) {
    const entry = DECODABLE_PHRASES.find((p) => p.id === id)!;
    assert.equal(isPhraseAutonomousDecodable(entry), false, id);
    assert.equal(resolvePhraseReadingMode('read_comprehend', isPhraseAutonomousDecodable(entry)), 'listen_comprehend');
  }
  for (const id of ['phrase_mi_mama', 'phrase_exp_toma_tito_sopa']) {
    const entry = DECODABLE_PHRASES.find((p) => p.id === id)!;
    assert.equal(isPhraseAutonomousDecodable(entry), true, id);
    assert.equal(resolvePhraseReadingMode('read_comprehend', isPhraseAutonomousDecodable(entry)), 'read_comprehend');
  }

  // Los 16 cuentos reales se clasifican honestamente (nunca lectura autónoma).
  assert.equal(INTERACTIVE_STORIES.length, 16);
  for (const story of INTERACTIVE_STORIES) {
    const info = getStoryReadingInfo(story.id);
    assert.ok(info, `Falta clasificación lectora para ${story.id}`);
    assert.equal(info.decodable, false, story.id);
    assert.equal(info.readingModality, 'comprension_oral', story.id);
    assert.ok(info.untaughtSyllables.length > 0, story.id);
  }
});
