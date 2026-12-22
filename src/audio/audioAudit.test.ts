import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { buildFullAudioCatalog, findRecordedText, normalizeClipText, RECORDED_CLIP_FILES } from './audioCatalog';
import { audioEngine, SpeechQueueController, type SpeechItem } from './audioEngine';
import { PHONOLOGICAL_EXERCISES } from '../data/curriculum';
import { INTERACTIVE_STORIES } from '../data/stories';
import {
  ACTIVE_CLASSIFY_GROUPS,
  ALL_LOGIC_KINDS,
  EXPANDED_CLASSIFY_GROUPS,
  generateLogicRound,
} from '../engine/exerciseGenerator';
import { STUDY_GROUPS } from '../engine/topicStudy';
import { pickMotivationalPhrase } from '../data/phrases';
import { ALL_AREAS } from '../data/levels';
import { numberToSpanish } from '../data/curriculum';
import {
  AUDIO_REGENERATION_SPECS,
  BLOCKED_CONTRADICTORY_CLIP_FILES,
  LOTE3_SHORT_CLIP_REVIEW_FILES,
  LOTE4_HUMAN_REVIEW_REGENERATION_SPECS,
  entryRequiresVoice,
} from './audioGovernance';
import { resolveActivityCardSpeech } from '../components/ActivityCard';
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

test('Audio: todos los ejercicios fonológicos activos (1,015) resuelven clip grabado existente en ambas voces', () => {
  assert.equal(PHONOLOGICAL_EXERCISES.length, 1015);
  for (const ex of PHONOLOGICAL_EXERCISES) {
    const clip = audioEngine.resolveRecordedClip({ clipFile: ex.clipFile, text: ex.promptSpoken, contentType: 'phonological' });
    assert.ok(clip, `Sin clip para ejercicio fonológico ${ex.id}: ${ex.promptSpoken}`);
    assert.ok(existsInBothVoices(clip), `Clip ausente en alguna voz: ${clip}`);
  }
});

test('Audio: todas las páginas de los 16 cuentos tienen narración grabada en ambas voces', () => {
  for (const story of INTERACTIVE_STORIES) {
    story.pages.forEach((page, idx) => {
      const clipFile = page.clipFile ?? `story_${story.id}_p${idx + 1}.mp3`;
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

test('Fase 11: integridad binaria de los 8,438 MP3 y preservación exacta de los 630 originales por voz', () => {
  const origManifest = JSON.parse(
    fs.readFileSync(path.resolve('public/audio/femenina-natural/manifest.json'), 'utf8'),
  ) as { clips: { file: string; bytes: number }[] };
  assert.equal(origManifest.clips.length, 630);
  const mp3Files = [...voiceFiles[0]].filter((f) => f.endsWith('.mp3')).sort();
  assert.equal(mp3Files.length, 4219);

  for (const clip of origManifest.clips) {
    assert.ok(existsInBothVoices(clip.file), `Falta archivo original en alguna voz: ${clip.file}`);
  }

  const validHeader = (buf: Buffer) =>
    (buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33) ||
    (buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0);

  for (const dir of VOICE_DIRS) {
    for (const file of mp3Files) {
      const fullPath = path.resolve(dir, file);
      const stat = fs.statSync(fullPath);
      assert.ok(stat.size >= 2500, `MP3 demasiado pequeño (${stat.size} B): ${dir}/${file}`);
      const buf = Buffer.alloc(16);
      const fd = fs.openSync(fullPath, 'r');
      try {
        fs.readSync(fd, buf, 0, 16, 0);
      } finally {
        fs.closeSync(fd);
      }
      assert.ok(validHeader(buf), `Cabecera MP3/ID3 inválida: ${dir}/${file}`);
    }
  }
});

test('Fase 11 §40: 14 clips contradictorios/sustituidos bloqueados, aislamiento letter/word y palabras-número', () => {
  assert.equal(BLOCKED_CONTRADICTORY_CLIP_FILES.size, 14);
  for (const blocked of BLOCKED_CONTRADICTORY_CLIP_FILES) {
    assert.ok(existsInBothVoices(blocked), `Clip bloqueado debe seguir preservado en disco: ${blocked}`);
    assert.equal(
      audioEngine.resolveRecordedClip({ clipFile: blocked, text: 'texto sin coincidencia zzz' }),
      undefined,
      `No debe resolverse clip contradictorio bloqueado: ${blocked}`,
    );
  }
  assert.equal(
    audioEngine.resolveRecordedClip({ text: '¿Qué planeta visita primero el gato astronauta?' }),
    undefined,
  );
  assert.equal(
    audioEngine.resolveRecordedClip({ text: 'Toca la figura que es un estrella.' }),
    undefined,
  );
  assert.equal(
    audioEngine.resolveRecordedClip({ text: 'Monosílabos. Toca el dado o elige una familia para practicar.' }),
    undefined,
  );
  assert.equal(
    audioEngine.resolveRecordedClip({ text: 'Sílabas. Escucha la palabra y ármala en orden.' }),
    undefined,
  );

  // Nombres oficiales aislados de letra (Lote 3) vs palabras homónimas (sin fuga desde palabras)
  assert.equal(audioEngine.resolveRecordedClip({ text: 'a', contentType: 'letter' }), 'letter_name_a.mp3');
  assert.equal(audioEngine.resolveRecordedClip({ text: 'ese', contentType: 'letter' }), 'letter_name_s.mp3');
  assert.equal(audioEngine.resolveRecordedClip({ text: 'M', contentType: 'letter' }), 'letter_name_m.mp3');
  assert.equal(audioEngine.resolveRecordedClip({ text: 'a', contentType: 'word' }), 'extra_e40c292c.mp3');
  assert.equal(audioEngine.resolveRecordedClip({ text: 'ese', contentType: 'word' }), 'extra_6799a9e4.mp3');
  assert.equal(audioEngine.resolveRecordedClip({ text: 'gato', contentType: 'letter' }), undefined);

  // Clips dedicados recién conectados por Lote 3 (`1a8c318`)
  assert.equal(
    audioEngine.resolveRecordedClip({ text: 'Toca la figura que es una estrella.', contentType: 'instruction' }),
    'extra_8817d11a.mp3',
  );
  assert.equal(
    audioEngine.resolveRecordedClip({ text: '¿A dónde viaja primero el gato astronauta?', contentType: 'story' }),
    'extra_37117591.mp3',
  );
  assert.equal(
    audioEngine.resolveRecordedClip({
      clipFile: 'story_mono_mapa_p2_v2.mp3',
      text: 'En la isla encuentra un melón y una piña.',
      contentType: 'story',
    }),
    'story_mono_mapa_p2_v2.mp3',
  );
  assert.equal(
    audioEngine.resolveRecordedClip({ clipFile: 'abc_y_v2.mp3', text: 'Y, de Yoyo.', contentType: 'letter' }),
    'abc_y_v2.mp3',
  );
  assert.equal(
    audioEngine.resolveRecordedClip({ clipFile: 'sel_y_v2.mp3', text: 'Selecciona la Y de Yoyo.', contentType: 'letter' }),
    'sel_y_v2.mp3',
  );
  assert.equal(
    audioEngine.resolveRecordedClip({
      clipFile: 'phono_practice_count_oral_yoyo_v2.mp3',
      text: '¿Cuántas sílabas tiene la palabra yoyo?',
      contentType: 'phonological',
    }),
    'phono_practice_count_oral_yoyo_v2.mp3',
  );
  assert.equal(
    audioEngine.resolveRecordedClip(resolveActivityCardSpeech('writing:writeWord', 'Escribe', 'sub')),
    audioEngine.resolveRecordedClip({ text: 'Escucha y escribe la palabra.', contentType: 'instruction' }),
  );
  assert.equal(
    audioEngine.resolveRecordedClip(resolveActivityCardSpeech('maze', 'Laberinto', 'sub')),
    audioEngine.resolveRecordedClip({ text: 'Recorre el laberinto hasta llegar al tesoro.', contentType: 'instruction' }),
  );
  for (const rewardMsg of [
    '¡Conseguiste un nuevo muñeco de nieve!',
    '¡Conseguiste un nuevo ramo tropical!',
    '¡Conseguiste una nueva tabla de surf!',
    '¡Conseguiste un nuevo ukelele!',
    '¡Conseguiste un nuevo collar de flores!',
    '¡Conseguiste un nuevo coco tropical!',
  ]) {
    const clip = audioEngine.resolveRecordedClip({ text: rewardMsg });
    assert.ok(clip && existsInBothVoices(clip), `Falta anuncio dedicado de premio Lote 3: ${rewardMsg}`);
  }

  // Palabras-número resuelven a num_*.mp3; 'uno' conserva word_uno.mp3
  assert.equal(audioEngine.resolveRecordedClip({ text: 'dos', contentType: 'word' }), 'num_2.mp3');
  assert.equal(audioEngine.resolveRecordedClip({ text: 'tres', contentType: 'word' }), 'num_3.mp3');
  assert.equal(audioEngine.resolveRecordedClip({ text: 'ocho', contentType: 'word' }), 'num_8.mp3');
  assert.equal(audioEngine.resolveRecordedClip({ text: 'trece', contentType: 'word' }), 'num_13.mp3');
  assert.equal(audioEngine.resolveRecordedClip({ text: 'quince', contentType: 'word' }), 'num_15.mp3');
  assert.equal(audioEngine.resolveRecordedClip({ text: 'uno', contentType: 'word' }), 'word_uno.mp3');
  assert.equal(audioEngine.resolveRecordedClip({ text: 'uno', contentType: 'number' }), 'num_1.mp3');
});

test('Fase 11 §40: lugares_extra activado con extra_a173f550.mp3 y todos los grupos tienen consigna real', () => {
  assert.ok(EXPANDED_CLASSIFY_GROUPS.some((g) => g.id === 'lugares_extra'));
  assert.equal(ACTIVE_CLASSIFY_GROUPS.some((g) => g.id === 'lugares_extra'), true);
  assert.equal(
    audioEngine.resolveRecordedClip({ text: '¿Cuál de estos pertenece al grupo de Lugares?', contentType: 'instruction' }),
    'extra_a173f550.mp3',
  );

  for (const grp of ACTIVE_CLASSIFY_GROUPS) {
    const prompt = `¿Cuál de estos pertenece al grupo de ${grp.label}?`;
    const parts = audioEngine.expandRecordedSpeech({ text: prompt, contentType: 'instruction' });
    assert.ok(parts.length > 0, `Sin expansión para ${grp.id}`);
    for (const part of parts) {
      const clip = audioEngine.resolveRecordedClip(part);
      assert.ok(clip && existsInBothVoices(clip), `Sin clip real para grupo ${grp.id}: ${prompt}`);
      assert.notEqual(clip, 'inst_catch.mp3', `Grupo activo ${grp.id} no debe caer a inst_catch.mp3`);
    }
  }
});

test('Fase 11: UI (ActivityCard, AdventureMap, StudyHub y WritingTraceGame) sin altavoces mudos', () => {
  const activityKeys = [
    'reading:vocales', 'abc', 'mono', 'silabas', 'frases', 'cuentos',
    'writing:trazos', 'writing:figuras', 'writing:vocales', 'writing:numeros',
    'writing:dosCifras', 'writing:numerosDos', 'writing:writeWord', 'writing:writeBlank',
    'writing:writeSentence', 'writing:silabas',
    'conteo', 'sumas', 'restas', 'burbujas', 'memorama', 'rompecabezas', 'logica', 'repaso',
    'buildWord', 'phraseRead',
    'count', 'findNum', 'bubblesNum', 'stars', 'sumVisual', 'sumStars', 'subVisual', 'subStars',
    'phonological', 'abcFind', 'abcPicture', 'abcBubbles', 'abcCase', 'abcExplore',
    'trazos', 'figuras', 'vocales', 'numeros', 'letras', 'palabras',
    'imagen_imagen', 'letra_letra', 'mayus_minus', 'letra_dibujo', 'silaba_silaba', 'silaba_imagen',
    'palabra_imagen', 'numero_cantidad', 'suma_resultado', 'resta_resultado', 'sonido_imagen', 'sonido_letra',
    'puzzle:2', 'puzzle:4', 'puzzle:6', 'puzzle:9', 'puzzle:12', 'puzzle:16', 'puzzle:25', 'puzzle:36',
    ...ALL_LOGIC_KINDS,
    ...INTERACTIVE_STORIES.map((s) => s.id),
  ];
  for (const key of activityKeys) {
    const item = resolveActivityCardSpeech(key, key, 'sub');
    const clip = audioEngine.resolveRecordedClip(item);
    assert.ok(clip && existsInBothVoices(clip), `ActivityCard sin clip válido para "${key}"`);
    assert.ok(!BLOCKED_CONTRADICTORY_CLIP_FILES.has(clip));
  }

  for (const area of ALL_AREAS) {
    const introClip = audioEngine.resolveRecordedClip({ clipFile: area.clipFile, text: area.spokenIntro });
    assert.ok(introClip && existsInBothVoices(introClip), `AdventureMap intro sin clip para ${area.id}`);
  }
  assert.ok(audioEngine.resolveRecordedClip({ text: 'Mi aventura. Elige tu siguiente nivel.' }));
  assert.ok(audioEngine.resolveRecordedClip({ text: numberToSpanish(15), contentType: 'number' }));

  // StudyHub word:uno / word:nu_animal
  assert.equal(audioEngine.resolveRecordedClip({ text: 'UNO', contentType: 'word' }), 'word_uno.mp3');
  assert.equal(audioEngine.resolveRecordedClip({ text: 'ÑU', contentType: 'word' }), 'word_nu_animal.mp3');

  // WritingTraceGame pista y avance manual
  for (const txt of [
    'Toca el punto verde y sigue el camino.',
    'Toca el punto verde. Sigue el camino.',
    'Vamos a seguir practicando.',
    '¡Buen intento! Vamos al siguiente trazo para seguir practicando.',
  ]) {
    const parts = audioEngine.expandRecordedSpeech({ text: txt });
    assert.ok(
      parts.length > 0 && parts.every((p) => {
        const c = audioEngine.resolveRecordedClip(p);
        return Boolean(c && existsInBothVoices(c));
      }),
      `WritingTraceGame sin clip válido para "${txt}"`,
    );
  }
});

test('Fase 11: integridad de los 8 entregables oficiales para Muse (Micro-lote 4: 6 *_v2.mp3 / 7 grabaciones)', () => {
  const requiredFiles = [
    'muse-entrega/MUSE_AUDIO_NUEVOS.csv',
    'muse-entrega/MUSE_AUDIO_REGENERAR.csv',
    'muse-entrega/MUSE_AUDIO_CONSERVAR.csv',
    'muse-entrega/MUSE_AUDIO_RETIRAR.csv',
    'muse-entrega/MUSE_AUDIO_REVISION_PENDIENTE.csv',
    'muse-entrega/MUSE_AUDIO_MANIFEST.json',
    'muse-entrega/MUSE_INSTRUCCIONES_DE_GRABACION.md',
    'LEA_AUDITORIA_AUDIO.md',
    'muse-entrega/lotes-femenina/MUSE_FEMENINA_NUEVOS.csv',
    'muse-entrega/lotes-femenina/MUSE_FEMENINA_REGENERAR.csv',
    'muse-entrega/lotes-masculina/MUSE_MASCULINA_NUEVOS.csv',
    'muse-entrega/lotes-masculina/MUSE_MASCULINA_REGENERAR.csv',
  ];
  for (const rel of requiredFiles) {
    assert.ok(fs.existsSync(path.resolve(rel)), `Falta entregable Muse: ${rel}`);
  }

  const expectedHeader =
    'id,archivo_mp3,categoria,texto_anterior,texto_nuevo,pronunciacion_esperada,separacion_silabica,contexto_uso,indicaciones_muse,motivo_cambio,voz_requerida,estado,prioridad,origen_mp3';
  const countRows = (rel: string) => {
    const lines = fs.readFileSync(path.resolve(rel), 'utf8').trim().split('\n');
    assert.equal(lines[0], expectedHeader, `Cabecera inesperada en ${rel}`);
    return lines.length - 1;
  };

  const manifest = JSON.parse(fs.readFileSync(path.resolve('muse-entrega/MUSE_AUDIO_MANIFEST.json'), 'utf8'));
  assert.equal(countRows('muse-entrega/MUSE_AUDIO_NUEVOS.csv'), manifest.deliverableCounts.NUEVA);
  assert.equal(countRows('muse-entrega/MUSE_AUDIO_REGENERAR.csv'), manifest.deliverableCounts.REGENERAR);
  assert.equal(countRows('muse-entrega/MUSE_AUDIO_CONSERVAR.csv'), manifest.deliverableCounts.CONSERVAR_CSV_ROWS);
  assert.equal(countRows('muse-entrega/MUSE_AUDIO_RETIRAR.csv'), manifest.deliverableCounts.RETIRAR_CSV_ROWS);
  assert.equal(
    countRows('muse-entrega/MUSE_AUDIO_REVISION_PENDIENTE.csv'),
    manifest.deliverableCounts.REVISION_PENDIENTE_CSV_ROWS,
  );
  assert.equal(
    countRows('muse-entrega/lotes-femenina/MUSE_FEMENINA_NUEVOS.csv'),
    manifest.voices['femenina-natural'].batches.nuevosCount,
  );
  assert.equal(
    countRows('muse-entrega/lotes-femenina/MUSE_FEMENINA_REGENERAR.csv'),
    manifest.voices['femenina-natural'].batches.regenerarCount,
  );
  assert.equal(
    countRows('muse-entrega/lotes-masculina/MUSE_MASCULINA_NUEVOS.csv'),
    manifest.voices.masculina.batches.nuevosCount,
  );
  assert.equal(
    countRows('muse-entrega/lotes-masculina/MUSE_MASCULINA_REGENERAR.csv'),
    manifest.voices.masculina.batches.regenerarCount,
  );

  const p = manifest.diskPartitionByState;
  assert.equal(
    p.CONSERVAR + p.REUTILIZAR + p.REGENERAR_OLD_ON_DISK + p.RETIRAR_ACTIVO + p.REVISION_AUDITIVA_PENDIENTE,
    4219,
  );
  assert.equal(p.REGENERAR_OLD_ON_DISK, 6);
  assert.equal(manifest.binaryAudit.badHeadersCount, 0);
  assert.equal(manifest.binaryAudit.tinyFilesCount, 0);
  assert.equal(manifest.inventoryOriginPerVoice.orig_630, 630);
  assert.equal(manifest.inventoryOriginPerVoice.lote2_3467, 3467);
  assert.equal(manifest.inventoryOriginPerVoice.lote3_122, 122);
  assert.equal(manifest.deliverableCounts.REGENERAR, 6);
  assert.equal(manifest.deliverableCounts.NUEVA, 0);
  assert.equal(manifest.deliverableCounts.totalToRecordFemenina, 3);
  assert.equal(manifest.deliverableCounts.totalToRecordMasculina, 4);
  assert.equal(manifest.deliverableCounts.totalToRecordBothVoices, 7);
  assert.equal(manifest.deliverableCounts.parityCopyCleanVoiceCount, 5);
  assert.equal(manifest.deliverableCounts.REVISION_PENDIENTE_CSV_ROWS, 178);
  assert.equal(manifest.catalogSnapshot.pendingCatalogFiles.length, 0);
  assert.equal(AUDIO_REGENERATION_SPECS.length, 6);

  const regCsv = fs.readFileSync(path.resolve('muse-entrega/MUSE_AUDIO_REGENERAR.csv'), 'utf8');
  const femRegCsv = fs.readFileSync(path.resolve('muse-entrega/lotes-femenina/MUSE_FEMENINA_REGENERAR.csv'), 'utf8');
  const mascRegCsv = fs.readFileSync(path.resolve('muse-entrega/lotes-masculina/MUSE_MASCULINA_REGENERAR.csv'), 'utf8');
  for (const spec of LOTE4_HUMAN_REVIEW_REGENERATION_SPECS) {
    assert.ok(spec.fileName.endsWith('_v2.mp3'), `Target debe estar versionado (*_v2.mp3): ${spec.fileName}`);
    assert.ok(!existsInBothVoices(spec.fileName), `Target no debe colisionar con MP3 existente: ${spec.fileName}`);
    assert.ok(spec.replacesFileName && existsInBothVoices(spec.replacesFileName), `Original debe preservarse en disco: ${spec.replacesFileName}`);
    assert.ok(AUDIO_REGENERATION_SPECS.some((s) => s.fileName === spec.fileName), `Falta en AUDIO_REGENERATION_SPECS: ${spec.fileName}`);
    assert.ok(regCsv.includes(`"${spec.fileName}"`), `Falta en MUSE_AUDIO_REGENERAR.csv: ${spec.fileName}`);
    assert.equal(
      femRegCsv.includes(`"${spec.fileName}"`),
      entryRequiresVoice(spec, 'femenina-natural'),
      `Filtrado femenino incorrecto para ${spec.fileName}`,
    );
    assert.equal(
      mascRegCsv.includes(`"${spec.fileName}"`),
      entryRequiresVoice(spec, 'masculina'),
      `Filtrado masculino incorrecto para ${spec.fileName}`,
    );
  }

  const revCsv = fs.readFileSync(path.resolve('muse-entrega/MUSE_AUDIO_REVISION_PENDIENTE.csv'), 'utf8');
  const replacedSet = new Set<string>(manifest.regenerarReplacedDiskFiles);
  for (const shortFile of LOTE3_SHORT_CLIP_REVIEW_FILES) {
    if (replacedSet.has(shortFile)) {
      const spec = LOTE4_HUMAN_REVIEW_REGENERATION_SPECS.find((s) => s.replacesFileName === shortFile);
      assert.ok(spec, `Falta spec Micro-lote 4 para ${shortFile}`);
      const regRow = regCsv.split('\n').find((line) => line.includes(`"${spec.fileName}"`));
      assert.ok(regRow && regRow.includes('"P1_alta"'), `Reemplazo ${spec.fileName} debe estar en REGENERAR P1_alta`);
      assert.ok(!revCsv.includes(`"${shortFile}"`), `${shortFile} no debe duplicarse en REVISION_PENDIENTE`);
    } else {
      const row = revCsv.split('\n').find((line) => line.includes(`"${shortFile}"`));
      assert.ok(row, `Falta clip corto Lote 3 en revisión humana: ${shortFile}`);
      assert.ok(row.includes('"P1_alta"'), `Clip corto Lote 3 debe tener prioridad P1_alta: ${shortFile}`);
    }
  }
});

