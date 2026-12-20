import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import {
  ALPHABET,
  DECODABLE_PHRASES,
  DECODABLE_WORDS,
  PHONOLOGICAL_EXERCISES,
  SYLLABLE_FAMILIES,
  WORDS,
} from '../src/data/curriculum';
import { PRACTICE_DECODABLE_WORDS, PRACTICE_WORDS } from '../src/data/practiceVocabulary';
import { EXPANDED_WORDS } from '../src/data/vocabularyExpansion';
import { WRITING_EXERCISES } from '../src/data/writingPractice';
import { TRACE_GUIDES } from '../src/data/strokes';
import { INTERACTIVE_STORIES } from '../src/data/stories';
import { ILLUSTRATION_CATALOG } from '../src/art/illustrationCatalog';
import { buildFullAudioCatalog } from '../src/audio/audioCatalog';

const CSV_PATH = 'LEA_AUDITORIA_VOCABULARIO.csv';

const HEADERS = [
  'id',
  'banco_origen',
  'palabra_actual',
  'estado_ortografico',
  'uso_es_mx',
  'edad_adecuada',
  'categoria_semantica',
  'clasificacion_1_7',
  'silabas_actuales',
  'silabas_verificadas',
  'decodificable_o_oral',
  'grafias_complejas',
  'homonimia_ambiguedad',
  'artKey',
  'ilustracion_nota',
  'audio_impacto',
  'accion',
  'propuesta_es_mx',
  'dependencias',
  'lote',
  'estado_revision',
] as const;

type HeaderKey = (typeof HEADERS)[number];
type CsvRow = Record<HeaderKey, string>;

const PRESERVED_HUMAN_FIELDS: readonly HeaderKey[] = [
  'estado_ortografico',
  'uso_es_mx',
  'edad_adecuada',
  'categoria_semantica',
  'clasificacion_1_7',
  'silabas_verificadas',
  'grafias_complejas',
  'homonimia_ambiguedad',
  'ilustracion_nota',
  'audio_impacto',
  'accion',
  'propuesta_es_mx',
  'estado_revision',
];

const PRIORITY_14_IDS = [
  'banana',
  'sesamo',
  'cometa',
  'banera',
  'silo',
  'soda',
  'nevera',
  'rulo',
  'chopo',
  'chupete',
  'enchufe',
  'plisado',
  'coche',
  'chaqueta',
] as const;

const V02_CANDIDATE_KEYS = new Set([
  'mopa',
  'pupusa',
  'pote',
  'nata',
  'dinamo',
  'faro_luz',
  'batea',
  'batido',
  'bipedo',
  'valija',
  'voluta',
  'ribete',
  'jabato',
  'joropo',
  'guedeja',
  'guinapo',
  'brocado',
  'babucha',
  'botijo',
  'seta',
  'tiza',
  'guisante',
]);

interface UnifiedEntry {
  id: string;
  word: string;
  syllables: string[];
  artKey: string;
  inWords: boolean;
  inExpanded: boolean;
  inPractice: boolean;
  sources: string[];
  decodableStatus: 'decodificable' | 'oral' | 'solo_alfabeto';
  alphabetKey?: string;
  alphabetIndex?: number;
}

function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function csvEscape(value: string): string {
  if (/[",\r\n]/.test(value)) {
    return `"${value.replaceAll('"', '""')}"`;
  }
  return value;
}

function parseCsv(content: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < content.length; i++) {
    const ch = content[i];
    if (inQuotes) {
      if (ch === '"') {
        if (content[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (ch !== '\r') {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function loadExistingRows(): Map<string, CsvRow> {
  const existing = new Map<string, CsvRow>();
  if (!existsSync(CSV_PATH)) return existing;
  const parsed = parseCsv(readFileSync(CSV_PATH, 'utf8'));
  if (parsed.length < 2) return existing;
  const header = parsed[0];
  for (let r = 1; r < parsed.length; r++) {
    const cols = parsed[r];
    if (!cols.length || (cols.length === 1 && cols[0] === '')) continue;
    const obj = {} as CsvRow;
    for (let c = 0; c < HEADERS.length; c++) {
      const key = HEADERS[c];
      const idx = header.indexOf(key);
      obj[key] = idx >= 0 ? (cols[idx] ?? '') : '';
    }
    if (obj.id) existing.set(obj.id, obj);
  }
  return existing;
}

function buildUnifiedEntries(): UnifiedEntry[] {
  const decIds = new Set(DECODABLE_WORDS.map((w) => w.id));
  const pDecIds = new Set(PRACTICE_DECODABLE_WORDS.map((w) => w.id));
  const map = new Map<string, UnifiedEntry>();

  for (const w of WORDS) {
    map.set(w.id, {
      id: w.id,
      word: w.word,
      syllables: [...w.syllables],
      artKey: w.artKey,
      inWords: true,
      inExpanded: false,
      inPractice: false,
      sources: ['WORDS'],
      decodableStatus: decIds.has(w.id) ? 'decodificable' : 'oral',
    });
  }

  for (const w of EXPANDED_WORDS) {
    const entry = map.get(w.id);
    if (entry) {
      entry.inExpanded = true;
      entry.sources.push('EXPANDED_WORDS');
    } else {
      map.set(w.id, {
        id: w.id,
        word: w.word,
        syllables: [...w.syllables],
        artKey: w.artKey,
        inWords: false,
        inExpanded: true,
        inPractice: false,
        sources: ['EXPANDED_WORDS'],
        decodableStatus: decIds.has(w.id) ? 'decodificable' : 'oral',
      });
    }
  }

  for (const w of PRACTICE_WORDS) {
    const entry = map.get(w.id);
    if (entry) {
      entry.inPractice = true;
      entry.sources.push('PRACTICE_WORDS');
      if (pDecIds.has(w.id) && entry.decodableStatus !== 'decodificable') {
        entry.decodableStatus = 'decodificable';
      }
    } else {
      map.set(w.id, {
        id: w.id,
        word: w.word,
        syllables: [...w.syllables],
        artKey: w.artKey,
        inWords: false,
        inExpanded: false,
        inPractice: true,
        sources: ['PRACTICE_WORDS'],
        decodableStatus: pDecIds.has(w.id) ? 'decodificable' : 'oral',
      });
    }
  }

  const allCurrent = () => [...map.values()];
  ALPHABET.forEach((alpha, idx) => {
    const hit = allCurrent().find(
      (e) => e.artKey === alpha.artKey || e.word.toLowerCase() === alpha.word.toLowerCase(),
    );
    if (hit) {
      hit.sources.push(`ALPHABET(${alpha.letter})`);
      hit.alphabetKey = alpha.key;
      hit.alphabetIndex = idx;
    } else {
      const id = `abc_${alpha.artKey}`;
      map.set(id, {
        id,
        word: alpha.word,
        syllables: [],
        artKey: alpha.artKey,
        inWords: false,
        inExpanded: false,
        inPractice: false,
        sources: [`ALPHABET(${alpha.letter})`],
        decodableStatus: 'solo_alfabeto',
        alphabetKey: alpha.key,
        alphabetIndex: idx,
      });
    }
  });

  return [...map.values()];
}

function assignBatches(entries: UnifiedEntry[]): Array<{ entry: UnifiedEntry; lote: string }> {
  const byId = new Map(entries.map((e) => [e.id, e]));
  const assigned = new Set<string>();
  const out: Array<{ entry: UnifiedEntry; lote: string }> = [];

  const abcEntries = entries
    .filter((e) => e.alphabetIndex !== undefined)
    .sort((a, b) => (a.alphabetIndex ?? 0) - (b.alphabetIndex ?? 0));
  for (const e of abcEntries) {
    out.push({ entry: e, lote: 'V01' });
    assigned.add(e.id);
  }
  for (const id of PRIORITY_14_IDS) {
    const e = byId.get(id);
    if (e && !assigned.has(e.id)) {
      out.push({ entry: e, lote: 'V01' });
      assigned.add(e.id);
    }
  }

  const v02Explicit = entries.filter(
    (e) => !assigned.has(e.id) && (V02_CANDIDATE_KEYS.has(norm(e.id)) || V02_CANDIDATE_KEYS.has(norm(e.word))),
  );
  for (const e of v02Explicit) {
    out.push({ entry: e, lote: 'V02' });
    assigned.add(e.id);
  }

  const remainingWords = entries.filter((e) => !assigned.has(e.id) && e.inWords);
  const v02Fill = remainingWords.slice(0, 20);
  for (const e of v02Fill) {
    out.push({ entry: e, lote: 'V02' });
    assigned.add(e.id);
  }

  const wordsForV03ToV12 = remainingWords.slice(20);
  const v03ToV12Sizes = [44, 44, 44, 44, 44, 44, 44, 43, 43, 43];
  let cursor = 0;
  v03ToV12Sizes.forEach((size, idx) => {
    const lote = `V${String(idx + 3).padStart(2, '0')}`;
    const slice = wordsForV03ToV12.slice(cursor, cursor + size);
    cursor += slice.length;
    for (const e of slice) {
      out.push({ entry: e, lote });
      assigned.add(e.id);
    }
  });
  if (cursor !== wordsForV03ToV12.length) {
    throw new Error(`WORDS sobrantes tras V12: ${wordsForV03ToV12.length - cursor}`);
  }

  const remainingPractice = entries.filter((e) => !assigned.has(e.id));
  const v13ToV15Sizes = [33, 33, 32];
  let pCursor = 0;
  v13ToV15Sizes.forEach((size, idx) => {
    const lote = `V${String(idx + 13).padStart(2, '0')}`;
    const slice = remainingPractice.slice(pCursor, pCursor + size);
    pCursor += slice.length;
    for (const e of slice) {
      out.push({ entry: e, lote });
      assigned.add(e.id);
    }
  });
  if (pCursor !== remainingPractice.length) {
    throw new Error(`PRACTICE_WORDS sobrantes tras V15: ${remainingPractice.length - pCursor}`);
  }

  return out;
}

function main() {
  const entries = buildUnifiedEntries();
  if (entries.length !== 618) {
    throw new Error(`Se esperaban 618 entradas unificadas y se obtuvieron ${entries.length}`);
  }

  const batches = assignBatches(entries);
  const existing = loadExistingRows();
  const audioCatalog = buildFullAudioCatalog();
  const famEntries = Object.values(SYLLABLE_FAMILIES).flat();
  const storyTexts = INTERACTIVE_STORIES.map((s) => JSON.stringify(s).toLowerCase());
  const illMetaMap = ILLUSTRATION_CATALOG as Record<string, { meaning?: string } | undefined>;

  const rows: CsvRow[] = batches.map(({ entry, lote }) => {
    const wLower = entry.word.toLowerCase();
    const wordRegex = new RegExp(`(^|[^a-záéíóúüñ])${escapeRegExp(wLower)}([^a-záéíóúüñ]|$)`, 'i');
    const id = entry.id;
    const art = entry.artKey;

    const fams = famEntries
      .filter((f) => f.artKey === art || f.word.toLowerCase() === wLower)
      .map((f) => `${f.family}:${f.syllable}`);
    const phono = PHONOLOGICAL_EXERCISES.filter(
      (p) =>
        p.promptArt === art ||
        p.promptWord.toLowerCase() === wLower ||
        p.options.some((o) => o.artKey === art || o.id === id),
    ).length;
    const phrases = DECODABLE_PHRASES.filter(
      (p) =>
        p.correctArt === art ||
        p.words.some((t) => t.toLowerCase().replace(/[.,!?¿¡;:]/g, '') === wLower),
    ).length;
    const writing = WRITING_EXERCISES.filter(
      (w) => w.art === art || w.words.some((t) => t.toLowerCase() === wLower),
    ).length;
    const traces = TRACE_GUIDES.filter(
      (t) => t.artKey === art || t.label.toLowerCase() === wLower,
    ).length;
    const stories = storyTexts.filter(
      (txt) => txt.includes(`"${art.toLowerCase()}"`) || wordRegex.test(txt),
    ).length;

    const audioFiles = [
      ...new Set(
        audioCatalog
          .filter(
            (c) =>
              c.id === id ||
              c.id === `word_${id}` ||
              (entry.alphabetKey !== undefined && c.id === `abc_${entry.alphabetKey}`) ||
              c.visibleText.toLowerCase() === wLower ||
              c.fileName === `word_${id}.mp3` ||
              c.fileName === `word_${art}.mp3`,
          )
          .map((c) => c.fileName),
      ),
    ].sort();

    const depsParts: string[] = [];
    if (fams.length) depsParts.push(`fams:${fams.join('|')}`);
    depsParts.push(
      `phono:${phono}`,
      `phrases:${phrases}`,
      `writing:${writing}`,
      `traces:${traces}`,
      `stories:${stories}`,
    );

    const row: CsvRow = {
      id,
      banco_origen: entry.sources.join('+'),
      palabra_actual: entry.word,
      estado_ortografico: '',
      uso_es_mx: '',
      edad_adecuada: '',
      categoria_semantica: '',
      clasificacion_1_7: '',
      silabas_actuales: entry.syllables.join('-'),
      silabas_verificadas: '',
      decodificable_o_oral: entry.decodableStatus,
      grafias_complejas: '',
      homonimia_ambiguedad: '',
      artKey: art,
      ilustracion_nota: illMetaMap[art]?.meaning ?? '',
      audio_impacto: audioFiles.join(', '),
      accion: '',
      propuesta_es_mx: '',
      dependencias: depsParts.join('; '),
      lote,
      estado_revision: 'pendiente',
    };

    const prev = existing.get(id);
    if (prev && prev.estado_revision && prev.estado_revision !== 'pendiente') {
      for (const field of PRESERVED_HUMAN_FIELDS) {
        row[field] = prev[field];
      }
    }

    return row;
  });

  const csvLines = [
    HEADERS.join(','),
    ...rows.map((r) => HEADERS.map((h) => csvEscape(r[h])).join(',')),
  ];
  writeFileSync(CSV_PATH, `${csvLines.join('\n')}\n`, 'utf8');

  const counts = new Map<string, number>();
  for (const r of rows) counts.set(r.lote, (counts.get(r.lote) ?? 0) + 1);
  console.log(`Exportado ${CSV_PATH}: ${rows.length} filas`);
  for (const [lote, count] of [...counts.entries()].sort()) {
    console.log(`  ${lote}: ${count}`);
  }
}

main();
