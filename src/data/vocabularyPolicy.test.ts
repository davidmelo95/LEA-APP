import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  EXCLUDED_ART_KEYS_WITHOUT_PROMOTED_REUSE,
  EXCLUDED_FROM_ACTIVE_CHILD_DECK_ART_KEYS,
  EXCLUDED_FROM_ACTIVE_CHILD_DECK_IDS,
  LEGACY_TO_ES_MX_REPLACEMENT,
  LEXICAL_CORRECTION_NOTES,
  PENDING_ES_MX_REPLACEMENTS,
  PROMOTED_ES_MX_REUSED_ART_KEYS,
  RELEGATED_EXPANSION_WORD_IDS,
  RETIRED_HISTORICAL_WORD_IDS,
  SUBSTITUTED_LEGACY_WORD_IDS,
  isArtKeyActiveForChild,
  isWordActiveForChild,
} from './vocabularyPolicy';
import {
  ACTIVE_DECODABLE_WORDS,
  ACTIVE_WORDS,
  DECODABLE_WORDS,
  PHONOLOGICAL_EXERCISES,
  SYLLABLE_FAMILIES,
  SYLLABLE_MAP,
  WORDS,
  getWordsForFamilies,
} from './curriculum';
import {
  ACTIVE_PRACTICE_DECODABLE_WORDS,
  ACTIVE_PRACTICE_WORDS,
  PRACTICE_DECODABLE_WORDS,
  PRACTICE_WORDS,
  normalizeSyllable,
} from './practiceVocabulary';
import { WRITING_EXERCISES } from './writingPractice';
import { TRACE_GUIDES } from './strokes';
import { getSyllableCoverage, getSyllableExamples } from '../engine/syllablePractice';
import { EXPANDED_CLASSIFY_GROUPS, UNIQUE_IMAGE_GALLERY } from '../engine/exerciseGenerator';
import { STUDY_TOPICS } from '../engine/topicStudy';
import { ILLUSTRATION_CATALOG } from '../art/illustrationCatalog';

function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQ) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        inQ = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQ = true;
    } else if (ch === ',') {
      out.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

function loadAuditRows(): Record<string, string>[] {
  const raw = fs.readFileSync('LEA_AUDITORIA_VOCABULARIO.csv', 'utf8').trim().split('\n');
  const header = parseCsvLine(raw[0]);
  return raw.slice(1).map((line) => {
    const cols = parseCsvLine(line);
    const obj: Record<string, string> = {};
    header.forEach((h, i) => {
      obj[h] = cols[i] ?? '';
    });
    return obj;
  });
}

test('vocabularyPolicy coincide 1:1 con LEA_AUDITORIA_VOCABULARIO.csv (618/618 revisadas)', () => {
  const rows = loadAuditRows();
  assert.equal(rows.length, 618);
  assert.equal(rows.filter((r) => r.estado_revision === 'pendiente').length, 0);

  const byAction = (action: string) => rows.filter((r) => r.accion === action);
  const retiredCsv = new Set(byAction('RETIRAR_ACTIVO').map((r) => r.id));
  const relegatedCsv = new Set(byAction('RELEGAR_ORAL').map((r) => r.id));
  const substitutedCsv = new Set(byAction('SUSTITUIR').map((r) => r.id));
  const correctedCsv = new Set(byAction('CORREGIR').map((r) => r.id));
  const keptCsv = byAction('CONSERVAR');

  assert.equal(keptCsv.length, 527);
  assert.deepEqual(RETIRED_HISTORICAL_WORD_IDS, retiredCsv);
  assert.deepEqual(RELEGATED_EXPANSION_WORD_IDS, relegatedCsv);
  assert.deepEqual(SUBSTITUTED_LEGACY_WORD_IDS, substitutedCsv);
  assert.equal(new Set(LEXICAL_CORRECTION_NOTES.map((n) => n.id)).size, correctedCsv.size);
  assert.deepEqual(new Set(LEXICAL_CORRECTION_NOTES.map((n) => n.id)), correctedCsv);

  // Conjuntos disjuntos y unión exacta de 85
  assert.equal(
    RETIRED_HISTORICAL_WORD_IDS.size +
      RELEGATED_EXPANSION_WORD_IDS.size +
      SUBSTITUTED_LEGACY_WORD_IDS.size,
    85,
  );
  assert.equal(EXCLUDED_FROM_ACTIVE_CHILD_DECK_IDS.size, 85);

  const expectedArtKeys = new Set(
    rows
      .filter((r) => ['RETIRAR_ACTIVO', 'RELEGAR_ORAL', 'SUSTITUIR'].includes(r.accion))
      .map((r) => r.artKey),
  );
  assert.deepEqual(EXCLUDED_FROM_ACTIVE_CHILD_DECK_ART_KEYS, expectedArtKeys);

  for (const id of EXCLUDED_FROM_ACTIVE_CHILD_DECK_IDS) {
    assert.equal(isWordActiveForChild(id), false, id);
  }
  for (const key of EXCLUDED_ART_KEYS_WITHOUT_PROMOTED_REUSE) {
    assert.equal(isArtKeyActiveForChild(key), false, key);
  }
  for (const key of PROMOTED_ES_MX_REUSED_ART_KEYS) {
    assert.equal(isArtKeyActiveForChild(key), true, `artKey reutilizado debe estar activo: ${key}`);
  }
});

test('IDs históricos se preservan mientras los bancos ACTIVE_* excluyen las 85 entradas e incluyen las 34 promociones es-MX', () => {
  assert.equal(WORDS.length, 501);
  assert.equal(DECODABLE_WORDS.length, 500);
  assert.equal(PRACTICE_WORDS.length, 467);
  assert.equal(PRACTICE_DECODABLE_WORDS.length, 351);

  assert.equal(ACTIVE_WORDS.length, 432);
  assert.equal(ACTIVE_DECODABLE_WORDS.length, 431);
  assert.equal(ACTIVE_PRACTICE_WORDS.length, 420);
  assert.equal(ACTIVE_PRACTICE_DECODABLE_WORDS.length, 286);
  assert.equal(getWordsForFamilies(Object.keys(SYLLABLE_FAMILIES)).length, 431);

  // ELEFANTE se conserva solo oral en histórico y activo
  assert.ok(WORDS.some((w) => w.id === 'elefante'));
  assert.ok(ACTIVE_WORDS.some((w) => w.id === 'elefante'));
  assert.ok(!DECODABLE_WORDS.some((w) => w.id === 'elefante'));
  assert.ok(!ACTIVE_DECODABLE_WORDS.some((w) => w.id === 'elefante'));

  // Cero filtración de IDs excluidas en bancos jugables
  for (const w of ACTIVE_WORDS) assert.ok(isWordActiveForChild(w.id), w.id);
  for (const w of ACTIVE_DECODABLE_WORDS) assert.ok(isWordActiveForChild(w.id), w.id);
  for (const w of ACTIVE_PRACTICE_WORDS) assert.ok(isWordActiveForChild(w.id), w.id);
  for (const w of ACTIVE_PRACTICE_DECODABLE_WORDS) assert.ok(isWordActiveForChild(w.id), w.id);

  const coverage = getSyllableCoverage();
  assert.equal(Object.keys(coverage).length, 100);
  for (const [syl, count] of Object.entries(coverage)) {
    assert.ok(count >= 1, `Sílaba sin ejemplo activo: ${syl}`);
    for (const ex of getSyllableExamples(syl)) {
      assert.ok(isWordActiveForChild(ex.id), `${syl}:${ex.id}`);
    }
  }
  assert.ok(SYLLABLE_FAMILIES.PL.some((s) => s.syllable === 'pli' && s.word === 'aplica'));
  assert.ok(!SYLLABLE_FAMILIES.PL.some((s) => s.word === 'plisado'));

  for (const ex of PHONOLOGICAL_EXERCISES) {
    assert.ok(isArtKeyActiveForChild(ex.promptArt), `phono promptArt inactivo: ${ex.id}:${ex.promptArt}`);
    for (const opt of ex.options) {
      assert.ok(isWordActiveForChild(opt.id), `phono opt.id inactivo: ${ex.id}:${opt.id}`);
      if (opt.artKey) {
        assert.ok(isArtKeyActiveForChild(opt.artKey), `phono opt.artKey inactivo: ${ex.id}:${opt.artKey}`);
      }
    }
  }

  for (const w of WRITING_EXERCISES.filter((e) => e.mode === 'word')) {
    const rawId = w.id.replace(/^write_word_/, '');
    assert.ok(isWordActiveForChild(rawId), `writing word inactivo: ${w.id}`);
  }

  const excludedUpperLabels = new Set(
    [...WORDS, ...PRACTICE_WORDS]
      .filter((w) => !isWordActiveForChild(w.id))
      .map((w) => w.word.toUpperCase()),
  );
  for (const g of TRACE_GUIDES.filter((t) => t.category === 'palabras')) {
    assert.ok(!excludedUpperLabels.has(g.label), `TRACE_GUIDES contiene palabra excluida: ${g.id}`);
  }

  for (const item of UNIQUE_IMAGE_GALLERY) {
    assert.ok(isArtKeyActiveForChild(item.artKey), `UNIQUE_IMAGE_GALLERY artKey inactivo: ${item.artKey}`);
  }
  for (const group of EXPANDED_CLASSIFY_GROUPS) {
    for (const ex of group.examples) {
      assert.ok(isArtKeyActiveForChild(ex), `classify example inactivo: ${group.id}:${ex}`);
    }
    for (const m of group.matches) {
      assert.ok(isArtKeyActiveForChild(m.artKey), `classify match inactivo: ${group.id}:${m.artKey}`);
    }
    for (const nm of group.nonMatches) {
      assert.ok(isArtKeyActiveForChild(nm.artKey), `classify nonMatch inactivo: ${group.id}:${nm.artKey}`);
    }
  }
  for (const topic of STUDY_TOPICS.filter((t) => t.id.startsWith('word:'))) {
    const id = topic.id.slice('word:'.length);
    assert.ok(isWordActiveForChild(id), `STUDY_TOPICS palabra inactiva: ${topic.id}`);
  }
});

test('Las 34 especificaciones PROMOTED_ES_MX_REPLACEMENTS son válidas y están integradas tras Lote 3 de Muse', () => {
  assert.equal(PENDING_ES_MX_REPLACEMENTS.length, 34);
  const historicalIds = new Set([...WORDS.map((w) => w.id), ...PRACTICE_WORDS.map((w) => w.id)]);
  const historicalWords = new Set([
    ...WORDS.map((w) => w.word.toLowerCase()),
    ...PRACTICE_WORDS.map((w) => w.word.toLowerCase()),
  ]);
  const activeWordIds = new Set(ACTIVE_WORDS.map((w) => w.id));
  const activePracticeIds = new Set(ACTIVE_PRACTICE_WORDS.map((w) => w.id));
  const pendingIds = new Set<string>();

  for (const spec of PENDING_ES_MX_REPLACEMENTS) {
    assert.ok(!pendingIds.has(spec.id), `ID duplicado en PENDING: ${spec.id}`);
    pendingIds.add(spec.id);
    assert.ok(!historicalIds.has(spec.id), `Reutiliza ID histórico: ${spec.id}`);
    assert.ok(!historicalWords.has(spec.word.toLowerCase()), `Colisión de palabra histórica: ${spec.word}`);
    assert.ok(activePracticeIds.has(spec.id), `Falta en ACTIVE_PRACTICE_WORDS tras Lote 3: ${spec.id}`);
    if (spec.mode === 'decodificable') {
      assert.ok(activeWordIds.has(spec.id), `Falta decodificable en ACTIVE_WORDS tras Lote 3: ${spec.id}`);
    } else {
      assert.ok(!activeWordIds.has(spec.id), `Oral no debe entrar a ACTIVE_WORDS: ${spec.id}`);
    }
    assert.equal(spec.audioStatus, 'integrado_muse', spec.id);
    assert.equal(
      spec.syllables.join('').toLowerCase(),
      spec.word.toLowerCase(),
      `Reconstrucción silábica inválida: ${spec.id}`,
    );

    if (spec.mode === 'decodificable') {
      const normalized = spec.syllables.map(normalizeSyllable);
      for (const syl of normalized) {
        assert.ok(
          /^[aeiou]$/.test(syl) || Object.hasOwn(SYLLABLE_MAP, syl),
          `Sílaba fuera de mapa decodificable en ${spec.id}: ${syl}`,
        );
      }
      const expectedFamilies = [
        ...new Set(normalized.map((syl) => SYLLABLE_MAP[syl]?.family).filter(Boolean)),
      ];
      assert.deepEqual([...spec.requiredFamilies].sort(), [...expectedFamilies].sort(), spec.id);
    } else {
      assert.deepEqual(spec.requiredFamilies, [], spec.id);
    }

    if (spec.artStrategy.kind === 'reuse_existing_art') {
      assert.ok(
        ILLUSTRATION_CATALOG[spec.artStrategy.artKey],
        `artKey reutilizado inexistente en catálogo: ${spec.id} -> ${spec.artStrategy.artKey}`,
      );
    } else {
      assert.ok(spec.artStrategy.visualBrief.trim().length > 10, spec.id);
    }

    if (spec.replacesLegacyId) {
      assert.equal(
        LEGACY_TO_ES_MX_REPLACEMENT[spec.replacesLegacyId],
        spec.id,
        `Mapeo inverso inconsistente: ${spec.replacesLegacyId} -> ${spec.id}`,
      );
    }
  }

  // Las 29 sustituciones tienen su especificación correspondiente
  for (const [legacyId, replacementId] of Object.entries(LEGACY_TO_ES_MX_REPLACEMENT)) {
    assert.ok(pendingIds.has(replacementId), `Falta spec para ${legacyId} -> ${replacementId}`);
    assert.equal(
      PENDING_ES_MX_REPLACEMENTS.find((s) => s.id === replacementId)?.replacesLegacyId,
      legacyId,
      `replacesLegacyId no coincide para ${replacementId}`,
    );
  }
});
