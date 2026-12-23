import fs from 'node:fs';
import path from 'node:path';
import {
  buildFullAudioCatalog,
  normalizeClipText,
  supplementalClipFile,
  type AudioCatalogEntry,
} from '../src/audio/audioCatalog';
import {
  AUDIO_NEW_SPECS,
  AUDIO_REGENERATION_SPECS,
  BLOCKED_CONTRADICTORY_CLIP_FILES,
  BOTH_OFFICIAL_VOICES,
  LOTE3_DELIVERED_NEW_SPECS,
  LOTE3_DELIVERED_REGENERATION_SPECS,
  VOICE_CACHE_MIGRATION_PLAN,
  assessHumanAudioReview,
  entryRequiresVoice,
  type AudioGovernanceEntry,
  type AudioOriginTag,
} from '../src/audio/audioGovernance';
import { MUSE_RECORDED_FILES } from '../src/audio/recordedFiles';
import { ALPHABET, DECODABLE_PHRASES, SYLLABLE_FAMILIES, WORDS } from '../src/data/curriculum';
import { PRACTICE_WORDS, PROMOTED_ES_MX_PRACTICE_WORDS } from '../src/data/practiceVocabulary';
import { INTERACTIVE_STORIES } from '../src/data/stories';
import {
  EXCLUDED_ACTIVE_PHRASE_IDS,
  EXCLUDED_FROM_ACTIVE_CHILD_DECK_IDS,
} from '../src/data/vocabularyPolicy';

const OUT_DIR = 'muse-entrega';
const FEM_DIR = 'public/audio/femenina-natural';
const MASC_DIR = 'public/audio/masculina';
const CSV_HEADER = [
  'id',
  'archivo_mp3',
  'categoria',
  'texto_anterior',
  'texto_nuevo',
  'pronunciacion_esperada',
  'separacion_silabica',
  'contexto_uso',
  'indicaciones_muse',
  'motivo_cambio',
  'voz_requerida',
  'estado',
  'prioridad',
  'origen_mp3',
] as const;

function csvCell(value: string): string {
  return `"${value.replaceAll('"', '""').replaceAll('\r', ' ').replaceAll('\n', ' ')}"`;
}

function toCsv(rows: AudioGovernanceEntry[], voiceOverride?: string): string {
  const lines = [CSV_HEADER.join(',')];
  for (const r of rows) {
    const cols = [
      r.id,
      r.fileName,
      r.category,
      r.previousText,
      r.newText,
      r.expectedPronunciation,
      r.syllableSeparation,
      r.usageContext,
      r.museInstructions,
      r.changeReason,
      voiceOverride ?? r.requiredVoice,
      r.state,
      r.priority,
      r.origin,
    ];
    lines.push(cols.map(csvCell).join(','));
  }
  return `${lines.join('\n')}\n`;
}

function isValidMp3Header(buf: Buffer): boolean {
  if (buf.length < 4) return false;
  if (buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33) return true; // ID3v2
  if (buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0) return true; // MPEG sync
  return false;
}

function readHeader(filePath: string): Buffer {
  const buf = Buffer.alloc(16);
  const fd = fs.openSync(filePath, 'r');
  try {
    fs.readSync(fd, buf, 0, 16, 0);
  } finally {
    fs.closeSync(fd);
  }
  return buf;
}

function inferSyllableSep(text: string): string {
  return syllableByWord.get(normalizeClipText(text)) ?? '';
}

const syllableByWord = new Map<string, string>();
for (const w of [...WORDS, ...PRACTICE_WORDS]) {
  const k = normalizeClipText(w.word);
  if (!syllableByWord.has(k) && w.syllables.length > 0) {
    syllableByWord.set(k, w.syllables.join('-'));
  }
}

const REUSE_NOTES_BY_FILE: Record<string, { previousText: string; reason: string; context: string }> = {
  'hello.mp3': {
    previousText: '¡Hola! Elige un juego para aprender y divertirte.',
    context: 'Saludo inicial e ítem motivacion/rg_1 (explica 630 archivos vs 631 entradas en pending-audio-report.json).',
    reason: 'Reutilizado para evitar duplicar grabación idéntica (hello y rg_1 comparten hello.mp3).',
  },
  'num_2.mp3': {
    previousText: 'dos',
    context: 'Numeral 2 y palabra-número activa "dos" (PRACTICE_WORDS + cuento regalo_oso).',
    reason: 'Reutilizado desde contentType "word" hacia categoría "numeros" sin grabar archivo duplicado.',
  },
  'num_3.mp3': {
    previousText: 'tres',
    context: 'Numeral 3 y palabra-número activa "tres" (cuento sirena_perla).',
    reason: 'Reutilizado desde contentType "word" hacia categoría "numeros" sin grabar archivo duplicado.',
  },
  'num_8.mp3': {
    previousText: 'ocho',
    context: 'Numeral 8 y reemplazo es-MX ocho_vocab (sustituye a chopo).',
    reason: 'Reutilizado sin grabar nuevo MP3; pronunciación idéntica en es-MX.',
  },
  'num_13.mp3': {
    previousText: 'trece',
    context: 'Numeral 13 y palabra-número activa "trece" (PRACTICE_WORDS).',
    reason: 'Reutilizado desde contentType "word" hacia categoría "numeros" sin grabar archivo duplicado.',
  },
  'num_15.mp3': {
    previousText: 'quince',
    context: 'Numeral 15 y palabra-número activa "quince" (PRACTICE_WORDS).',
    reason: 'Reutilizado desde contentType "word" hacia categoría "numeros" sin grabar archivo duplicado.',
  },
  [supplementalClipFile('¡Buen intento! Vamos al siguiente trazo para seguir practicando.')]: {
    previousText: 'Vamos a seguir practicando.',
    context: 'Avance manual en WritingTraceGame.tsx (antes sin clip grabado).',
    reason: 'Reutilizado desde lote2_3467 con redacción cálida equivalente.',
  },
  'extra_dce8548e.mp3': {
    previousText: '¿Cuál de estos pertenece al grupo de alimentos?',
    context: 'Alias de Lógica → Clasificar objetos (comida_extra).',
    reason: 'Reutilizado desde lote2_3467 ("Frutas y comida").',
  },
  'extra_e079764f.mp3': {
    previousText: 'Encuentra las diferencias entre las dos escenas.',
    context: 'Alias de Lógica → Diferencias.',
    reason: 'Reutilizado desde lote2_3467 con consigna más clara para prelectores.',
  },
  'count_q.mp3': {
    previousText: 'Cuenta los objetos y elige cuántos hay.',
    context: 'Alias de Conteo sin ayuda extra (Anexo O).',
    reason: 'Reutilizado desde orig_630 para mantener instrucción esencial neutra.',
  },
};

function countBy<T>(items: readonly T[], fn: (item: T) => string): Record<string, number> {
  const out: Record<string, number> = {};
  for (const it of items) {
    const k = fn(it);
    out[k] = (out[k] ?? 0) + 1;
  }
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
}

function main() {
  const femFiles = fs.readdirSync(FEM_DIR).filter((f) => f.endsWith('.mp3')).sort();
  const mascFiles = fs.readdirSync(MASC_DIR).filter((f) => f.endsWith('.mp3')).sort();
  if (JSON.stringify(femFiles) !== JSON.stringify(mascFiles)) {
    throw new Error('Las carpetas femenina-natural y masculina no tienen paridad exacta de MP3.');
  }
  if (femFiles.length !== MUSE_RECORDED_FILES.size) {
    throw new Error(`Paridad rota con recordedFiles.ts: disco=${femFiles.length}, manifest=${MUSE_RECORDED_FILES.size}`);
  }

  const origManifest = JSON.parse(fs.readFileSync(path.join(FEM_DIR, 'manifest.json'), 'utf8')) as {
    clips: { file: string; bytes: number }[];
  };
  const origSet = new Set(origManifest.clips.map((c) => c.file));
  if (origSet.size !== 630) {
    throw new Error(`Esperaba 630 archivos en manifest.json, encontré ${origSet.size}`);
  }
  for (const f of origSet) {
    if (!femFiles.includes(f)) throw new Error(`Falta archivo original en disco: ${f}`);
  }

  const batch2List = JSON.parse(
    fs.readFileSync('Muse Audios/LEA-audios-pendientes-Muse.json', 'utf8'),
  ) as { fileName: string; category: string; text: string }[];
  const batch2Map = new Map(batch2List.map((r) => [r.fileName, r]));
  const lote3Set = new Set([
    ...LOTE3_DELIVERED_NEW_SPECS.map((s) => s.fileName),
    ...LOTE3_DELIVERED_REGENERATION_SPECS.map((s) => s.fileName),
  ]);
  if (lote3Set.size !== 122) {
    throw new Error(`Esperaba 122 archivos únicos en Lote 3, encontré ${lote3Set.size}`);
  }
  for (const f of lote3Set) {
    if (!femFiles.includes(f)) throw new Error(`Falta archivo de Lote 3 en disco: ${f}`);
  }

  // Binary audit across all 8,438 MP3s (4,219 por voz)
  let femTotalBytes = 0;
  let mascTotalBytes = 0;
  const badHeaders: { voice: string; fileName: string }[] = [];
  const tinyFiles: { fileName: string; femBytes: number; mascBytes: number }[] = [];
  const sizeRatioByFile = new Map<string, number>();
  const ratioAnomalies: { fileName: string; femBytes: number; mascBytes: number; ratio: number }[] = [];

  for (const f of femFiles) {
    const fp = path.join(FEM_DIR, f);
    const mp = path.join(MASC_DIR, f);
    const fsStat = fs.statSync(fp);
    const msStat = fs.statSync(mp);
    femTotalBytes += fsStat.size;
    mascTotalBytes += msStat.size;
    if (!isValidMp3Header(readHeader(fp))) badHeaders.push({ voice: 'femenina-natural', fileName: f });
    if (!isValidMp3Header(readHeader(mp))) badHeaders.push({ voice: 'masculina', fileName: f });
    if (fsStat.size < 2500 || msStat.size < 2500) {
      tinyFiles.push({ fileName: f, femBytes: fsStat.size, mascBytes: msStat.size });
    }
    const ratio = Math.max(fsStat.size, msStat.size) / Math.max(1, Math.min(fsStat.size, msStat.size));
    sizeRatioByFile.set(f, ratio);
    if (ratio > 2.5) {
      ratioAnomalies.push({ fileName: f, femBytes: fsStat.size, mascBytes: msStat.size, ratio: Number(ratio.toFixed(2)) });
    }
  }

  // Catalog maps
  const catalog = buildFullAudioCatalog();
  const catalogByFile = new Map<string, AudioCatalogEntry[]>();
  for (const e of catalog) {
    const arr = catalogByFile.get(e.fileName) ?? [];
    arr.push(e);
    catalogByFile.set(e.fileName, arr);
  }

  // Identify words excluded vs still referenced by active banks (e.g. ñandú via ALPHABET Ñ)
  const excludedWordIdsByFile = new Map<string, string>();
  const excludedWordTexts = new Set<string>();
  for (const w of [...WORDS, ...PRACTICE_WORDS]) {
    if (!EXCLUDED_FROM_ACTIVE_CHILD_DECK_IDS.has(w.id)) continue;
    excludedWordIdsByFile.set(`word_${w.id}.mp3`, w.id);
    excludedWordTexts.add(normalizeClipText(w.word));
  }
  const activeWordTexts = new Set<string>([
    ...WORDS.filter((w) => !EXCLUDED_FROM_ACTIVE_CHILD_DECK_IDS.has(w.id)).map((w) => normalizeClipText(w.word)),
    ...PRACTICE_WORDS.filter((w) => !EXCLUDED_FROM_ACTIVE_CHILD_DECK_IDS.has(w.id)).map((w) => normalizeClipText(w.word)),
    ...PROMOTED_ES_MX_PRACTICE_WORDS.map((w) => normalizeClipText(w.word)),
    ...ALPHABET.map((a) => normalizeClipText(a.word)),
    ...Object.values(SYLLABLE_FAMILIES).flat().map((s) => normalizeClipText(s.word)),
    ...DECODABLE_PHRASES.filter((p) => !EXCLUDED_ACTIVE_PHRASE_IDS.has(p.id)).flatMap((p) =>
      p.phrase.split(/\s+/).map((tok) => normalizeClipText(tok)),
    ),
    ...INTERACTIVE_STORIES.flatMap((s) => s.pages.flatMap((p) => p.words.map((tok) => normalizeClipText(tok)))),
  ]);
  const retiredOnlyTexts = new Set([...excludedWordTexts].filter((t) => !activeWordTexts.has(t)));

  // Exact set of disk files still pending replacement by active REGENERAR specs (0 after Lote 3)
  const regenSourceFiles = new Set<string>();
  for (const spec of AUDIO_REGENERATION_SPECS) {
    if (spec.replacesFileName) regenSourceFiles.add(spec.replacesFileName);
  }
  for (const f of regenSourceFiles) {
    if (!femFiles.includes(f)) throw new Error(`replacesFileName no existe en disco: ${f}`);
  }
  const deliveredRegenByReplacedFile = new Map(
    LOTE3_DELIVERED_REGENERATION_SPECS.filter((s) => s.replacesFileName).map((s) => [s.replacesFileName!, s]),
  );

  const conservarRows: AudioGovernanceEntry[] = [];
  const retirarRows: AudioGovernanceEntry[] = [];
  const revisionRows: AudioGovernanceEntry[] = [];
  const partitionCounts = {
    CONSERVAR: 0,
    REUTILIZAR: 0,
    REGENERAR_OLD_ON_DISK: 0,
    RETIRAR_ACTIVO: 0,
    REVISION_AUDITIVA_PENDIENTE: 0,
  };

  for (const f of femFiles) {
    const origin: AudioOriginTag = lote3Set.has(f)
      ? 'lote3_122'
      : origSet.has(f)
        ? 'orig_630'
        : 'lote2_3467';
    const catEntries = catalogByFile.get(f) ?? [];
    const primary = catEntries[0];
    const b2 = batch2Map.get(f);
    const replacedSpec = deliveredRegenByReplacedFile.get(f);
    const spokenText = primary?.spokenText ?? replacedSpec?.previousText ?? b2?.text ?? f.replace('.mp3', '');
    const category = (
      primary?.category ??
      (replacedSpec?.category === 'premios' ? 'motivacion' : replacedSpec?.category) ??
      (b2?.category as AudioCatalogEntry['category']) ??
      'fonologia'
    );
    const ratio = sizeRatioByFile.get(f) ?? 1;

    // 1. REGENERAR (old file preserved on disk, logical replacement listed in MUSE_AUDIO_REGENERAR.csv)
    if (regenSourceFiles.has(f)) {
      partitionCounts.REGENERAR_OLD_ON_DISK += 1;
      continue;
    }

    // 2. RETIRAR_ACTIVO (preserved byte a byte on disk; excluded from active runtime)
    const isBlocked = BLOCKED_CONTRADICTORY_CLIP_FILES.has(f);
    const isUncatalogued = catEntries.length === 0;
    const isExcludedPhrase = primary ? EXCLUDED_ACTIVE_PHRASE_IDS.has(primary.id) : false;
    const isExcludedWordFile = excludedWordIdsByFile.has(f);
    const isExcludedExtraWord =
      primary?.category === 'palabras' &&
      f.startsWith('extra_') &&
      retiredOnlyTexts.has(normalizeClipText(primary.spokenText));

    if (isBlocked || isUncatalogued || isExcludedPhrase || isExcludedWordFile || isExcludedExtraWord) {
      let reason = '';
      if (isBlocked && f.startsWith('phono_phoneme_')) {
        reason = 'Sustituido históricamente por phono_phoneme_*_letra.mp3; bloqueado en runtime §40 y preservado en disco.';
      } else if (isBlocked && replacedSpec) {
        reason = `Sustituido por ${replacedSpec.fileName} en Lote 3 de Muse (1a8c318); bloqueado en runtime §40 y preservado intacto en disco.`;
      } else if (isBlocked) {
        reason = 'Clip histórico obsoleto (ver BLOCKED_CONTRADICTORY_CLIP_FILES); bloqueado en runtime §40 y preservado en disco.';
      } else if (isExcludedPhrase) {
        reason = 'Frase excluida en Fase 5 (EXCLUDED_ACTIVE_PHRASE_IDS: contiene "pomo").';
      } else if (isExcludedWordFile || isExcludedExtraWord) {
        const wid = excludedWordIdsByFile.get(f) ?? primary?.id ?? f;
        reason = `Vocablo excluido del banco infantil activo en Fase 2 (${wid}); ID histórico preservado.`;
      } else if (f.startsWith('phono_practice_')) {
        reason = 'Ejercicio fonológico retirado del banco activo en Fases 2–3 (ambigüedad ortográfica o vocablo excluido).';
      } else if (b2?.text.startsWith('Traza la palabra ') || b2?.text.startsWith('Empieza en el círculo amarillo')) {
        reason = 'Guía de trazado de palabra excluida en Fase 2 (vocabulario relegado/retirado/sustituido).';
      } else {
        reason = 'Clip histórico fuera del catálogo activo actual (preservado físicamente §38).';
      }
      retirarRows.push({
        id: primary?.id ?? f.replace('.mp3', ''),
        fileName: f,
        category,
        previousText: spokenText,
        newText: '',
        expectedPronunciation: '',
        syllableSeparation: inferSyllableSep(spokenText),
        usageContext: isUncatalogued
          ? 'Fuera del catálogo activo (preservado en disco como respaldo histórico).'
          : `ID de catálogo "${primary?.id}" (excluido del flujo infantil activo).`,
        museInstructions: 'NO regenerar ni eliminar físicamente del respaldo histórico.',
        changeReason: reason,
        requiredVoice: 'ninguna (preservar archivo existente)',
        state: 'RETIRAR_ACTIVO',
        priority: 'N/A',
        origin,
      });
      partitionCounts.RETIRAR_ACTIVO += 1;
      continue;
    }

    // 3. REVISION_AUDITIVA_PENDIENTE
    const review = assessHumanAudioReview(f, spokenText, category, ratio);
    if (review.needsReview) {
      revisionRows.push({
        id: primary?.id ?? f.replace('.mp3', ''),
        fileName: f,
        category,
        previousText: spokenText,
        newText: spokenText,
        expectedPronunciation: primary?.expectedPronunciation ?? spokenText,
        syllableSeparation: inferSyllableSep(spokenText),
        usageContext: `Revisión humana dirigida de archivo activo (${origin}, ratio tamaño ${ratio.toFixed(2)}×).`,
        museInstructions: 'Escuchar ambas voces (femenina-natural y masculina). Solo regenerar si el oído detecta truncado, silencio o acento incorrecto.',
        changeReason: review.reason,
        requiredVoice: BOTH_OFFICIAL_VOICES,
        state: 'REVISION_AUDITIVA_PENDIENTE',
        priority: review.priority,
        origin,
      });
      partitionCounts.REVISION_AUDITIVA_PENDIENTE += 1;
      continue;
    }

    // 4. CONSERVAR / REUTILIZAR
    const reuse = REUSE_NOTES_BY_FILE[f];
    if (reuse) {
      conservarRows.push({
        id: primary?.id ?? f.replace('.mp3', ''),
        fileName: f,
        category,
        previousText: reuse.previousText,
        newText: spokenText,
        expectedPronunciation: primary?.expectedPronunciation ?? spokenText,
        syllableSeparation: inferSyllableSep(spokenText),
        usageContext: reuse.context,
        museInstructions: 'No grabar de nuevo; conservar y reutilizar archivo existente.',
        changeReason: reuse.reason,
        requiredVoice: 'ninguna (conservar archivo existente)',
        state: 'REUTILIZAR',
        priority: 'N/A',
        origin,
      });
      partitionCounts.REUTILIZAR += 1;
    } else {
      conservarRows.push({
        id: primary?.id ?? f.replace('.mp3', ''),
        fileName: f,
        category,
        previousText: spokenText,
        newText: spokenText,
        expectedPronunciation: primary?.expectedPronunciation ?? spokenText,
        syllableSeparation: inferSyllableSep(spokenText),
        usageContext:
          catEntries.length > 1
            ? `Compartido en catálogo por ${catEntries.map((c) => `${c.category}/${c.id}`).join(', ')}.`
            : `Activo en catálogo (${category}/${primary?.id ?? f}).`,
        museInstructions: 'No grabar de nuevo; conservar byte a byte.',
        changeReason: 'Texto y estructura alineados con el estándar lingüístico es-MX actual; integridad binaria verificada.',
        requiredVoice: 'ninguna (conservar archivo existente)',
        state: 'CONSERVAR',
        priority: 'N/A',
        origin,
      });
      partitionCounts.CONSERVAR += 1;
    }
  }

  const totalUniqueOnDisk =
    partitionCounts.CONSERVAR +
    partitionCounts.REUTILIZAR +
    partitionCounts.REGENERAR_OLD_ON_DISK +
    partitionCounts.RETIRAR_ACTIVO +
    partitionCounts.REVISION_AUDITIVA_PENDIENTE;

  if (totalUniqueOnDisk !== femFiles.length) {
    throw new Error(`Partición incompleta: suma=${totalUniqueOnDisk}, disco=${femFiles.length}`);
  }

  const nuevosRows = [...AUDIO_NEW_SPECS].sort((a, b) => a.priority.localeCompare(b.priority) || a.fileName.localeCompare(b.fileName));
  const regenerarRows = [...AUDIO_REGENERATION_SPECS].sort((a, b) => a.priority.localeCompare(b.priority) || a.fileName.localeCompare(b.fileName));
  const sortedConservar = [...conservarRows].sort((a, b) => a.fileName.localeCompare(b.fileName));
  const sortedRetirar = [...retirarRows].sort((a, b) => a.fileName.localeCompare(b.fileName));
  const sortedRevision = [...revisionRows].sort((a, b) => a.priority.localeCompare(b.priority) || a.fileName.localeCompare(b.fileName));

  // Verify no duplicate target fileName across NUEVOS + REGENERAR and zero overwrite of existing disk files
  const targetNames = new Set<string>();
  const femSet = new Set(femFiles);
  for (const r of [...nuevosRows, ...regenerarRows]) {
    if (targetNames.has(r.fileName)) throw new Error(`Nombre destino duplicado entre NUEVA/REGENERAR: ${r.fileName}`);
    if (femSet.has(r.fileName)) throw new Error(`Nombre destino colisiona con archivo existente en disco: ${r.fileName}`);
    targetNames.add(r.fileName);
  }

  fs.mkdirSync(path.join(OUT_DIR, 'lotes-femenina'), { recursive: true });
  fs.mkdirSync(path.join(OUT_DIR, 'lotes-masculina'), { recursive: true });

  fs.writeFileSync(path.join(OUT_DIR, 'MUSE_AUDIO_NUEVOS.csv'), toCsv(nuevosRows));
  fs.writeFileSync(path.join(OUT_DIR, 'MUSE_AUDIO_REGENERAR.csv'), toCsv(regenerarRows));
  fs.writeFileSync(path.join(OUT_DIR, 'MUSE_AUDIO_CONSERVAR.csv'), toCsv(sortedConservar));
  fs.writeFileSync(path.join(OUT_DIR, 'MUSE_AUDIO_RETIRAR.csv'), toCsv(sortedRetirar));
  fs.writeFileSync(path.join(OUT_DIR, 'MUSE_AUDIO_REVISION_PENDIENTE.csv'), toCsv(sortedRevision));

  // Separated voice batches (only actionable recording work required for each voice)
  const femNuevosRows = nuevosRows.filter((r) => entryRequiresVoice(r, 'femenina-natural'));
  const femRegenerarRows = regenerarRows.filter((r) => entryRequiresVoice(r, 'femenina-natural'));
  const mascNuevosRows = nuevosRows.filter((r) => entryRequiresVoice(r, 'masculina'));
  const mascRegenerarRows = regenerarRows.filter((r) => entryRequiresVoice(r, 'masculina'));

  const parityCopyCleanVoiceSpecs: {
    voice: 'femenina-natural' | 'masculina';
    sourceFileName: string;
    targetFileName: string;
    note: string;
  }[] = [];
  for (const voice of ['femenina-natural', 'masculina'] as const) {
    for (const r of regenerarRows) {
      if (r.replacesFileName && !entryRequiresVoice(r, voice)) {
        parityCopyCleanVoiceSpecs.push({
          voice,
          sourceFileName: r.replacesFileName,
          targetFileName: r.fileName,
          note: `Copiar contraparte limpia existente (${voice}/${r.replacesFileName}) a ${r.fileName} al integrar para mantener paridad 1:1 sin sobrescribir originales.`,
        });
      }
    }
  }
  parityCopyCleanVoiceSpecs.sort(
    (a, b) => a.voice.localeCompare(b.voice) || a.targetFileName.localeCompare(b.targetFileName),
  );

  fs.writeFileSync(path.join(OUT_DIR, 'lotes-femenina', 'MUSE_FEMENINA_NUEVOS.csv'), toCsv(femNuevosRows, 'femenina-natural'));
  fs.writeFileSync(path.join(OUT_DIR, 'lotes-femenina', 'MUSE_FEMENINA_REGENERAR.csv'), toCsv(femRegenerarRows, 'femenina-natural'));
  fs.writeFileSync(path.join(OUT_DIR, 'lotes-masculina', 'MUSE_MASCULINA_NUEVOS.csv'), toCsv(mascNuevosRows, 'masculina'));
  fs.writeFileSync(path.join(OUT_DIR, 'lotes-masculina', 'MUSE_MASCULINA_REGENERAR.csv'), toCsv(mascRegenerarRows, 'masculina'));

  const totalToRecordFemenina = femNuevosRows.length + femRegenerarRows.length;
  const totalToRecordMasculina = mascNuevosRows.length + mascRegenerarRows.length;

  const manifest = {
    schemaVersion: 1,
    standardLanguage: 'es-MX',
    phase:
      AUDIO_REGENERATION_SPECS.length > 0
        ? 'Fase 11 (Lote 3 integrado + Micro-lote 4 correctivo pendiente)'
        : 'Fase 11 (Lote 3 Muse integrado)',
    csvColumns: CSV_HEADER,
    voices: {
      'femenina-natural': {
        museVoiceId: 'avocado_v2:vdc_11859_es_mx',
        diskDir: FEM_DIR,
        onDiskFiles: femFiles.length,
        totalBytes: femTotalBytes,
        totalMB: Number((femTotalBytes / 1024 / 1024).toFixed(2)),
        batches: {
          nuevosCsv: `${OUT_DIR}/lotes-femenina/MUSE_FEMENINA_NUEVOS.csv`,
          regenerarCsv: `${OUT_DIR}/lotes-femenina/MUSE_FEMENINA_REGENERAR.csv`,
          nuevosCount: femNuevosRows.length,
          regenerarCount: femRegenerarRows.length,
        },
      },
      masculina: {
        museVoiceId: 'avocado_v2:vdc_NOID15_es_mx',
        diskDir: MASC_DIR,
        onDiskFiles: mascFiles.length,
        totalBytes: mascTotalBytes,
        totalMB: Number((mascTotalBytes / 1024 / 1024).toFixed(2)),
        batches: {
          nuevosCsv: `${OUT_DIR}/lotes-masculina/MUSE_MASCULINA_NUEVOS.csv`,
          regenerarCsv: `${OUT_DIR}/lotes-masculina/MUSE_MASCULINA_REGENERAR.csv`,
          nuevosCount: mascNuevosRows.length,
          regenerarCount: mascRegenerarRows.length,
        },
      },
    },
    inventoryOriginPerVoice: {
      orig_630: origSet.size,
      lote2_3467: batch2List.length,
      lote3_122: lote3Set.size,
      totalUniqueOnDisk,
    },
    catalogSnapshot: {
      totalCatalogEntries: catalog.length,
      uniqueCatalogFiles: catalogByFile.size,
      duplicateFileMappings: [{ fileName: 'hello.mp3', ids: ['hello', 'rg_1'] }],
      pendingCatalogFiles: catalog.filter((c) => c.status === 'pendiente').map((c) => c.fileName).sort(),
    },
    binaryAudit: {
      totalMp3Checked: femFiles.length + mascFiles.length,
      badHeadersCount: badHeaders.length,
      badHeaders,
      tinyFilesCount: tinyFiles.length,
      tinyFiles,
      ratioAnomaliesCount: ratioAnomalies.length,
      ratioAnomalies,
    },
    pendingAudioReportNote:
      'public/audio/pending-audio-report.json es un snapshot histórico del 2026-12-13 (630 archivos por voz / 631 entradas de catálogo porque hello.mp3 cubre hello + rg_1; incluía placeholders infantil-femenina/infantil-masculina descartados posteriormente). No se sobrescribe.',
    runtimeGuards: {
      blockedContradictoryClipFiles: [...BLOCKED_CONTRADICTORY_CLIP_FILES].sort(),
      quarantinedClassifyGroupIds: [],
    },
    cacheMigrationPlan: VOICE_CACHE_MIGRATION_PLAN,
    diskPartitionByState: {
      ...partitionCounts,
      totalUniqueOnDisk,
    },
    deliverableCounts: {
      NUEVA: nuevosRows.length,
      REGENERAR: regenerarRows.length,
      CONSERVAR_CSV_ROWS: sortedConservar.length,
      RETIRAR_CSV_ROWS: sortedRetirar.length,
      REVISION_PENDIENTE_CSV_ROWS: sortedRevision.length,
      totalToRecordPerVoice: nuevosRows.length + regenerarRows.length,
      totalToRecordFemenina,
      totalToRecordMasculina,
      parityCopyCleanVoiceCount: parityCopyCleanVoiceSpecs.length,
      totalToRecordBothVoices: totalToRecordFemenina + totalToRecordMasculina,
    },
    parityCopyCleanVoiceSpecs,
    byPriority: {
      NUEVA: countBy(nuevosRows, (r) => r.priority),
      REGENERAR: countBy(regenerarRows, (r) => r.priority),
      REVISION_AUDITIVA_PENDIENTE: countBy(sortedRevision, (r) => r.priority),
    },
    byCategory: {
      NUEVA: countBy(nuevosRows, (r) => r.category),
      REGENERAR: countBy(regenerarRows, (r) => r.category),
      CONSERVAR_Y_REUTILIZAR: countBy(sortedConservar, (r) => r.category),
      RETIRAR_ACTIVO: countBy(sortedRetirar, (r) => r.category),
      REVISION_AUDITIVA_PENDIENTE: countBy(sortedRevision, (r) => r.category),
    },
    regenerarReplacedDiskFiles: [...regenSourceFiles].sort(),
    deliveredLote3ReplacedDiskFiles: LOTE3_DELIVERED_REGENERATION_SPECS.map((s) => s.replacesFileName)
      .filter((f): f is string => Boolean(f))
      .sort(),
  };

  fs.writeFileSync(path.join(OUT_DIR, 'MUSE_AUDIO_MANIFEST.json'), `${JSON.stringify(manifest, null, 2)}\n`);

  console.log(JSON.stringify({
    diskPartitionByState: manifest.diskPartitionByState,
    deliverableCounts: manifest.deliverableCounts,
    byPriority: manifest.byPriority,
    binaryAudit: manifest.binaryAudit,
  }, null, 2));
}

main();
