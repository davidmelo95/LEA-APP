import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { buildFullAudioCatalog, findRecordedText, normalizeClipText, RECORDED_CLIP_FILES } from './audioCatalog';
import { audioEngine, SpeechQueueController, type SpeechItem } from './audioEngine';
import { PHONOLOGICAL_EXERCISES } from '../data/curriculum';
import { INTERACTIVE_STORIES } from '../data/stories';
import { ALL_LOGIC_KINDS, EXPANDED_CLASSIFY_GROUPS, generateLogicRound } from '../engine/exerciseGenerator';
import { STUDY_GROUPS } from '../engine/topicStudy';
import { pickMotivationalPhrase } from '../data/phrases';
import type { WorldObjectKind } from '../types/lea';

const VOICE_DIRS = ['public/audio/femenina-natural', 'public/audio/masculina'] as const;
const voiceFiles = VOICE_DIRS.map((dir) => new Set(fs.readdirSync(path.resolve(dir))));
const existsInBothVoices = (file: string) => voiceFiles[0].has(file) && voiceFiles[1].has(file);

test('Audio: las carpetas femenina y masculina contienen exactamente los mismos archivos MP3', () => {
  const onlyFem = [...voiceFiles[0]].filter((f) => !voiceFiles[1].has(f));
  const onlyMasc = [...voiceFiles[1]].filter((f) => !voiceFiles[0].has(f));
  assert.deepEqual(onlyFem, []);
  assert.deepEqual(onlyMasc, []);
  assert.ok(voiceFiles[0].size >= 4098);
});

test('Audio: los 9 pares de fonología antes ambiguos ahora resuelven correctamente en ambas voces', () => {
  const previouslyBroken = [
    '¿Qué dibujo rima con gato?',
    '¿Qué dibujo rima con luna?',
    '¿Qué dibujo rima con mano?',
    '¿Qué dibujo rima con sopa?',
    '¿Qué dibujo rima con pala?',
    '¿Cuántas sílabas tiene la palabra sol?',
    '¿Cuántas sílabas tiene la palabra mesa?',
    '¿Cuántas sílabas tiene la palabra tomate?',
    '¿Cuántas sílabas tiene la palabra mariposa?',
  ];
  for (const prompt of previouslyBroken) {
    const clip = audioEngine.resolveRecordedClip({ text: prompt, contentType: 'phonological' });
    assert.ok(clip, `No se resolvió: ${prompt}`);
    assert.ok(existsInBothVoices(clip), `Falta MP3 en ambas voces para ${prompt}: ${clip}`);
  }
  // Cross-category homographs stay null in untyped lookup to prevent wrong audio.
  assert.equal(findRecordedText('ñu'), undefined);
  assert.equal(findRecordedText('uno'), undefined);
  assert.equal(findRecordedText('uno', 'numeros'), 'num_1.mp3');
  assert.equal(findRecordedText('uno', 'palabras'), 'word_uno.mp3');
  assert.equal(findRecordedText('ñu', 'silabas'), 'sil_nnu.mp3');
  assert.equal(findRecordedText('ñu', 'palabras'), 'word_nu_animal.mp3');
});

test('Audio: todos los ejercicios fonológicos activos (980) resuelven clip grabado existente en ambas voces', () => {
  assert.equal(PHONOLOGICAL_EXERCISES.length, 980);
  for (const ex of PHONOLOGICAL_EXERCISES) {
    const clip = audioEngine.resolveRecordedClip({ text: ex.promptSpoken, contentType: 'phonological' });
    assert.ok(clip, `Sin clip para ejercicio fonológico ${ex.id}: ${ex.promptSpoken}`);
    assert.ok(existsInBothVoices(clip), `Clip ausente en alguna voz: ${clip}`);
  }
});

test('Audio: todas las páginas de los 16 cuentos tienen narración grabada en ambas voces', () => {
  for (const story of INTERACTIVE_STORIES) {
    story.pages.forEach((page, idx) => {
      const clipFile = `story_${story.id}_p${idx + 1}.mp3`;
      assert.ok(RECORDED_CLIP_FILES.has(clipFile), `No registrado: ${clipFile}`);
      assert.ok(existsInBothVoices(clipFile), `Falta en alguna voz: ${clipFile}`);
      const resolved = audioEngine.resolveRecordedClip({ clipFile, text: page.fullText, contentType: 'story' });
      assert.ok(resolved && existsInBothVoices(resolved));
    });
  }
});

test('Audio: todas las variantes de lógica, clasificación, estudio, familias silábicas, escritura y celebración resuelven en ambas voces', () => {
  const sampleObjects: WorldObjectKind[] = ['perla', 'concha', 'estrellaMar', 'coral', 'pez', 'cristal'];
  const promptsToVerify: SpeechItem[] = [
    { text: 'Cuenta los objetos y elige cuántos hay.', contentType: 'instruction' },
    { text: 'Escucha y elige', contentType: 'instruction' },
    { text: 'Atrapa la sílaba', contentType: 'instruction' },
    { text: 'Atrapa burbujas', contentType: 'instruction' },
    { text: 'Completa la palabra', contentType: 'instruction' },
    { text: 'Escucha y escribe la palabra.', contentType: 'instruction' },
    { text: 'Completa los espacios de la oración.', contentType: 'instruction' },
    { text: 'Escucha y escribe toda la oración.', contentType: 'instruction' },
    { text: 'Elige un tema para practicar.', contentType: 'instruction' },
    { text: '¡Muy bien!' },
    { text: '¡Excelente lectura!' },
    { text: 'Mira con calma la opción que brilla de color dorado.' },
    { clipFile: 'extra_888e24f9.mp3', text: 'Cuentos interactivos. Escucha, toca las palabras y decide la historia.' },
    { clipFile: 'phrase_pr_2.mp3', text: '¡Mira qué premio tan especial desbloqueaste!' },
    ...STUDY_GROUPS.map((g) => ({ text: g.title, contentType: 'instruction' as const })),
    ...EXPANDED_CLASSIFY_GROUPS.map((g) => ({
      text: `¿Cuál de estos pertenece al grupo de ${g.label}?`,
      contentType: 'instruction' as const,
    })),
    ...ALL_LOGIC_KINDS.map((kind) => ({
      text: generateLogicRound(3, sampleObjects, kind, () => 0.15, 1).promptText,
      contentType: 'instruction' as const,
    })),
    { text: pickMotivationalPhrase('acierto', true).text, clipFile: pickMotivationalPhrase('acierto', true).clipFile },
  ];

  for (const item of promptsToVerify) {
    const expanded = audioEngine.expandRecordedSpeech(item);
    assert.ok(expanded.length > 0, `Expansión vacía: ${item.text}`);
    for (const part of expanded) {
      const clip = audioEngine.resolveRecordedClip(part);
      assert.ok(clip, `Prompt sin grabación ni alias válido: "${item.text}" -> "${part.text}"`);
      assert.ok(existsInBothVoices(clip), `Clip ausente en alguna voz (${clip}) para "${item.text}"`);
    }
  }

  // Catalog integrity check: every recorded entry exists in both voice directories.
  const missingCatalogFiles = buildFullAudioCatalog()
    .filter((e) => e.status === 'grabado_por_auditar' && !existsInBothVoices(e.fileName))
    .map((e) => `${e.fileName} (${normalizeClipText(e.spokenText)})`);
  assert.deepEqual(missingCatalogFiles, []);
});

test('Audio: SpeechQueueController reproduce en secuencia sin solapamiento y cancela limpio', async () => {
  const events: string[] = [];
  let active = 0;
  let maxConcurrent = 0;

  const ctrl = new SpeechQueueController(async (item, _token, _rate, registerCancel) => {
    active += 1;
    maxConcurrent = Math.max(maxConcurrent, active);
    events.push(`start:${item.text}`);
    await new Promise<void>((resolve) => {
      const t = setTimeout(() => {
        events.push(`end:${item.text}`);
        resolve();
      }, 15);
      registerCancel(() => {
        clearTimeout(t);
        events.push(`cancel:${item.text}`);
        resolve();
      });
    });
    active -= 1;
  });

  const firstRun = ctrl.playPrioritySequence([{ text: 'a' }, { text: 'b' }]);
  await new Promise((r) => setTimeout(r, 5));
  const secondRun = ctrl.playPrioritySequence([{ text: 'c' }]);
  await Promise.all([firstRun, secondRun]);

  assert.equal(maxConcurrent, 1, 'Nunca deben solaparse dos locuciones');
  assert.ok(events.includes('cancel:a'), 'La prioridad nueva debe cancelar la locución anterior');
  assert.ok(!events.includes('start:b'), 'Los elementos en cola cancelados no deben arrancar');
  assert.ok(events.includes('end:c'), 'La nueva instrucción debe completarse');
});
