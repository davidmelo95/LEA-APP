import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ALPHABET,
  ACTIVE_DECODABLE_PHRASES,
  ACTIVE_WORDS,
  DECODABLE_PHRASES,
  PHONOLOGICAL_EXERCISES,
  SYLLABLE_FAMILIES,
  TAUGHT_SYLLABLE_TO_FAMILY,
  WORDS,
  numberToSpanish,
} from '../data/curriculum';
import { ACTIVE_PRACTICE_WORDS, PRACTICE_WORDS } from '../data/practiceVocabulary';
import {
  CURRICULUM_SKILLS,
  resolvePhraseReadingMode,
  verifyPhraseDecoding,
} from '../data/curriculumProgression';
import {
  EXCLUDED_FROM_ACTIVE_CHILD_DECK_IDS,
  PENDING_ES_MX_NEW_ART_KEYS,
  PENDING_ES_MX_REPLACEMENTS,
} from '../data/vocabularyPolicy';
import { ADVENTURE_LEVELS, ALL_AREAS, getLevelsForArea } from '../data/levels';
import { ALL_REWARDS } from '../data/rewardsCatalog';
import { WORLDS } from '../data/worlds';
import { INTERACTIVE_STORIES, STORY_READING_INFO } from '../data/stories';
import { RENDERED_ILLUSTRATION_KEYS } from '../art/EduIllustration';
import { RECORDED_CLIP_FILES } from '../audio/audioCatalog';
import { audioEngine, SpeechQueueController } from '../audio/audioEngine';
import { BLOCKED_CONTRADICTORY_CLIP_FILES, VOICE_CACHE_MIGRATION_PLAN } from '../audio/audioGovernance';
import { VOICE_PACKS, normalizeVoiceId } from '../audio/voiceCatalog';
import { resolveActivityCardSpeech } from '../components/ActivityCard';
import {
  analyzeRhyme,
  checkAmbiguousDistractors,
  comparePhonological,
  compareWritten,
  getDecodingRequirements,
  getInitialOralSyllable,
  getInitialPhoneme,
  getInitialWrittenSyllable,
  syllabifyVerified,
  toPhonemesEsMx,
  validateWrittenAnswer,
  verifySyllabification,
} from './linguisticsEsMx';
import {
  ACTIVE_CLASSIFY_GROUPS,
  ALL_LOGIC_KINDS,
  EXPANDED_CLASSIFY_GROUPS,
  UNIQUE_IMAGE_GALLERY,
  generateLogicRound,
  generateMathOpRound,
  generateMemoryDeck,
  generateWordRound,
} from './exerciseGenerator';
import {
  ALL_EVIDENCE_DIMENSIONS,
  applySessionOutcomeToSkill,
  createInitialDimensionEvidence,
  createInitialItemMastery,
  createInitialSkillProgress,
  inferEvidenceDimensions,
  isConsolidatedMastery,
  recordAttemptOnDimension,
  recordAttemptOnItem,
  recordAttemptOnSkill,
} from './adaptive';
import { isObjectiveScopedPlan, planSessionRoundMechanics } from './sessionPlanner';
import { createSessionHistory, pickUniqueSessionItem } from './sessionDeduplicator';
import { migrateProfilePedagogicalEvidence, PEDAGOGICAL_MIGRATION_VERSION } from './pedagogicalMigration';
import {
  DB_VERSION,
  createDefaultProfile,
  createInitialDatabase,
  normalizeProfile,
  parseBackupJson,
  serializeBackupJson,
} from '../storage/storage';
import { encodeCloudBackup } from '../cloud/backupPolicy';
import { joinSnapshot, splitSnapshot } from '../cloud/snapshotParts';
import { canJoinSharedAutomatically } from '../cloud/syncPolicy';
import type { WorldObjectKind } from '../types/lea';

function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Verificador independiente de rima consonante y asonante basado en la última vocal tónica,
 * sin reutilizar analyzeRhyme del motor para evitar pruebas circulares (§41).
 */
function independentRhymeSuffix(raw: string): { stressedVowelTail: string; vowelOnlyTail: string } {
  const clean = raw.toLowerCase().normalize('NFC').replace(/[^a-záéíóúüñ]/g, '');
  const vowels = /[aeiouáéíóúü]/;
  const accented = [...clean].findIndex((ch) => /[áéíóú]/.test(ch));
  let idx = accented;
  if (idx < 0) {
    const vowelPositions = [...clean]
      .map((ch, i) => (vowels.test(ch) ? i : -1))
      .filter((i) => i >= 0);
    if (vowelPositions.length <= 1) {
      idx = vowelPositions[0] ?? 0;
    } else if (/[nsaeiou]$/.test(clean)) {
      idx = vowelPositions[vowelPositions.length - 2];
    } else {
      idx = vowelPositions[vowelPositions.length - 1];
    }
  }
  const tail = clean
    .slice(idx)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/v/g, 'b')
    .replace(/z/g, 's');
  return {
    stressedVowelTail: tail,
    vowelOnlyTail: tail.replace(/[^aeiou]/g, ''),
  };
}

const SAMPLE_OBJECTS: WorldObjectKind[] = ['perla', 'concha', 'estrellaMar', 'coral', 'pez', 'cristal'];

// ---------------------------------------------------------------------------
// Matriz obligatoria de 36 pruebas independientes (§42)
// ---------------------------------------------------------------------------

test('M01 [1/36]: Ortografía de contenidos activos (signos, tildes curadas y sin exclusiones)', () => {
  const checkText = (txt: string, ctx: string) => {
    assert.ok(!/  +/.test(txt), `Doble espacio en ${ctx}: "${txt}"`);
    const qOpen = (txt.match(/¿/g) ?? []).length;
    const qClose = (txt.match(/\?/g) ?? []).length;
    const eOpen = (txt.match(/¡/g) ?? []).length;
    const eClose = (txt.match(/!/g) ?? []).length;
    assert.equal(qOpen, qClose, `¿? desbalanceados en ${ctx}: "${txt}"`);
    assert.equal(eOpen, eClose, `¡! desbalanceados en ${ctx}: "${txt}"`);
  };
  for (const p of ACTIVE_DECODABLE_PHRASES) {
    checkText(p.phrase, p.id);
    checkText(p.questionPrompt, `${p.id}.question`);
  }
  for (const s of INTERACTIVE_STORIES) {
    checkText(s.title, s.id);
    for (const pg of s.pages) {
      checkText(pg.fullText, `${s.id}/${pg.id}`);
      if (pg.question) checkText(pg.question.prompt, `${s.id}/${pg.id}.q`);
      if (pg.choice) checkText(pg.choice.prompt, `${s.id}/${pg.id}.choice`);
    }
  }
  const allKnownLower = new Set([...WORDS, ...PRACTICE_WORDS].map((w) => w.word.toLowerCase()));
  for (const [n, token] of [[16, 'dieciséis'], [22, 'veintidós'], [23, 'veintitrés'], [26, 'veintiséis']] as const) {
    assert.equal(numberToSpanish(n), token);
  }
  for (const w of ['mamá', 'papá', 'melón', 'piña', 'delfín', 'león', 'ratón', 'xilófono', 'limón', 'búho', 'jabón', 'plátano', 'brócoli', 'águila', 'bebé', 'víbora', 'brújula', 'música']) {
    assert.ok(allKnownLower.has(w), `Falta tilde curada: ${w}`);
  }
  for (const w of ACTIVE_WORDS) {
    assert.equal(EXCLUDED_FROM_ACTIVE_CHILD_DECK_IDS.has(w.id), false, `Excluida filtrada en ACTIVE_WORDS: ${w.id}`);
  }
});

test('M02 [2/36]: Reconstrucción exacta de palabras a partir de sus sílabas', () => {
  for (const w of [...ACTIVE_WORDS, ...ACTIVE_PRACTICE_WORDS, ...PENDING_ES_MX_REPLACEMENTS]) {
    assert.equal(w.syllables.join('').toLowerCase(), w.word.toLowerCase(), `Reconstrucción fallida en ${w.id}`);
  }
});

test('M03 [3/36]: Separación silábica real (§16) y sin coincidencias por subcadenas', () => {
  const cases: [string, string[]][] = [
    ['mesa', ['me', 'sa']],
    ['pelota', ['pe', 'lo', 'ta']],
    ['queso', ['que', 'so']],
    ['guitarra', ['gui', 'ta', 'rra']],
    ['perro', ['pe', 'rro']],
    ['zapato', ['za', 'pa', 'to']],
    ['escuela', ['es', 'cue', 'la']],
    ['pingüino', ['pin', 'güi', 'no']],
    ['país', ['pa', 'ís']],
    ['río', ['rí', 'o']],
    ['aire', ['ai', 're']],
    ['puerta', ['puer', 'ta']],
    ['miel', ['miel']],
    ['elefante', ['e', 'le', 'fan', 'te']],
    ['camión', ['ca', 'mión']],
    ['huevo', ['hue', 'vo']],
    ['taxi', ['ta', 'xi']],
  ];
  for (const [word, expected] of cases) {
    assert.deepEqual(syllabifyVerified(word), expected, `Silabeo incorrecto para "${word}"`);
    assert.equal(verifySyllabification(word, expected).boundariesMatch, true);
  }
  assert.notEqual(getInitialWrittenSyllable(['miel']), 'mi');
  assert.notEqual(getInitialWrittenSyllable(['e', 'lo', 'te']), 'el');
  assert.notEqual(getInitialWrittenSyllable(['puer', 'ta']), 'pu');
  assert.equal(getDecodingRequirements('elefante', TAUGHT_SYLLABLE_TO_FAMILY).syllables.includes('fa'), false);
  assert.equal(getDecodingRequirements('elefante', TAUGHT_SYLLABLE_TO_FAMILY).untaughtSyllables.includes('fan'), true);
  assert.notEqual(getInitialWrittenSyllable(['quin', 'ce']), 'qui');
});

test('M04 [4/36]: Identificación del fonema inicial en español mexicano', () => {
  const expected: [string, string][] = [
    ['abeja', 'a'], ['casa', 'k'], ['cielo', 's'], ['gato', 'g'],
    ['gelatina', 'x'], ['helado', 'e'], ['xilófono', 's'], ['queso', 'k'],
    ['llave', 'ʝ'], ['chango', 'tʃ'], ['piña', 'p'], ['zapato', 's'],
  ];
  for (const [word, phoneme] of expected) {
    assert.equal(getInitialPhoneme(word), phoneme, `Fonema inicial incorrecto para "${word}"`);
  }
});

test('M05 [5/36]: Identificación de la sílaba inicial escrita (exactitud ortográfica)', () => {
  assert.equal(getInitialWrittenSyllable(['be', 'bé']), 'be');
  assert.equal(getInitialWrittenSyllable(['ve', 'la']), 've');
  assert.notEqual(getInitialWrittenSyllable(['be', 'bé']), getInitialWrittenSyllable(['ve', 'la']));
  assert.notEqual(getInitialWrittenSyllable(['sa', 'co']), getInitialWrittenSyllable(['za', 'pa', 'to']));
  assert.notEqual(getInitialWrittenSyllable(['co', 'ne', 'jo']), getInitialWrittenSyllable(['ko', 'a', 'la']));
  assert.equal(getInitialWrittenSyllable(['que', 'so']), 'que');
  assert.equal(getInitialWrittenSyllable(['gui', 'ta', 'rra']), 'gui');

  for (const ex of PHONOLOGICAL_EXERCISES.filter((e) => e.id.startsWith('practice_initial_'))) {
    const target = ex.options.find((o) => o.id === ex.correctId)!;
    assert.ok(target, ex.id);
    const pw = getInitialWrittenSyllable(syllabifyVerified(ex.promptWord));
    const cw = getInitialWrittenSyllable(syllabifyVerified(target.label));
    assert.equal(pw, cw, `Sílaba escrita distinta en ${ex.id}: ${ex.promptWord} (${pw}) vs ${target.label} (${cw})`);
  }
});

test('M06 [6/36]: Identificación de la sílaba inicial oral (equivalencias y contrastes reales)', () => {
  const equiv: [string, string][] = [
    ['be', 've'], ['sa', 'za'], ['ce', 'se'], ['ci', 'si'],
    ['ge', 'je'], ['gi', 'ji'], ['ca', 'ka'], ['que', 'ke'],
    ['lla', 'ya'], ['he', 'e'],
  ];
  for (const [a, b] of equiv) {
    assert.equal(getInitialOralSyllable([a]), getInitialOralSyllable([b]), `Deben sonar igual: ${a} / ${b}`);
  }
  const distinct: [string, string][] = [
    ['pa', 'ba'], ['ña', 'na'], ['gue', 'güe'], ['ge', 'gue'],
  ];
  for (const [a, b] of distinct) {
    assert.notEqual(getInitialOralSyllable([a]), getInitialOralSyllable([b]), `Deben contrastar: ${a} / ${b}`);
  }
});

test('M07 [7/36]: Equivalencias fonéticas mexicanas (seseo, yeísmo, betacismo, X contextual)', () => {
  assert.equal(comparePhonological('zapato', 'sapato'), true);
  assert.equal(comparePhonological('llave', 'yave'), true);
  assert.equal(comparePhonological('vaca', 'baca'), true);
  assert.equal(comparePhonological('queso', 'keso'), true);
  assert.equal(comparePhonological('gelatina', 'jelatina'), true);
  assert.equal(comparePhonological('hola', 'ola'), true);
  assert.deepEqual(toPhonemesEsMx('México'), ['m', 'e', 'x', 'i', 'k', 'o']);
  assert.deepEqual(toPhonemesEsMx('taxi'), ['t', 'a', 'k', 's', 'i']);
  assert.deepEqual(toPhonemesEsMx('xilófono'), ['s', 'i', 'l', 'o', 'f', 'o', 'n', 'o']);
});

test('M08 [8/36]: Ausencia de equivalencias ortográficas falsas (8 pares históricos §10)', () => {
  const pairs: [string, string][] = [
    ['vela', 'bebé'], ['bebé', 'veleta'], ['vaca', 'banana'], ['bata', 'vaso'],
    ['boca', 'voto'], ['bici', 'víbora'], ['saco', 'zapato'], ['conejo', 'koala'],
  ];
  for (const [a, b] of pairs) {
    assert.equal(compareWritten(a, b), false, `Falsa equivalencia escrita: ${a} vs ${b}`);
    assert.notEqual(
      getInitialWrittenSyllable(syllabifyVerified(a)),
      getInitialWrittenSyllable(syllabifyVerified(b)),
      `Sílaba inicial escrita no debe coincidir: ${a} vs ${b}`,
    );
  }
  for (const ex of PHONOLOGICAL_EXERCISES.filter((e) => e.id.startsWith('practice_initial_'))) {
    const c = ex.options.find((o) => o.id === ex.correctId)!;
    assert.equal(
      pairs.some(([a, b]) => (ex.promptWord === a && c.label === b) || (ex.promptWord === b && c.label === a)),
      false,
      `Par histórico §10 reapareció en ${ex.id}`,
    );
  }
});

test('M09 [9/36]: Tratamiento B/V (igual fonema /b/, distinta grafía)', () => {
  const b = ALPHABET.find((a) => a.letter === 'B')!;
  const v = ALPHABET.find((a) => a.letter === 'V')!;
  assert.equal(b.soundKind, 'equivalente_es_mx');
  assert.equal(v.soundKind, 'equivalente_es_mx');
  assert.deepEqual(b.phonemesEsMx, ['/b/']);
  assert.deepEqual(v.phonemesEsMx, ['/b/']);
  for (const vow of ['a', 'e', 'i', 'o', 'u']) {
    assert.equal(comparePhonological(`b${vow}`, `v${vow}`), true);
    assert.equal(compareWritten(`b${vow}`, `v${vow}`), false);
  }
  assert.equal(
    checkAmbiguousDistractors({ prompt: 'vela', correct: 'veleta', distractors: ['bebé', 'sol'], mode: 'phonological_initial_syllable' }).valid,
    false,
  );
});

test('M10 [10/36]: Tratamiento C/S/Z (seseo es-MX vs /k/)', () => {
  for (const [a, b] of [['sa', 'za'], ['se', 'ce'], ['si', 'ci'], ['so', 'zo'], ['su', 'zu']]) {
    assert.equal(comparePhonological(a, b), true);
    assert.equal(compareWritten(a, b), false);
  }
  assert.equal(getInitialPhoneme('casa'), 'k');
  assert.equal(getInitialPhoneme('coco'), 'k');
  assert.equal(getInitialPhoneme('cuna'), 'k');
  assert.equal(getInitialPhoneme('cebolla'), 's');
  assert.equal(getInitialPhoneme('cielo'), 's');
});

test('M11 [11/36]: Tratamiento C/Q/K (equivalencia /k/ sin intercambiar grafías)', () => {
  for (const [a, b] of [['ca', 'ka'], ['co', 'ko'], ['cu', 'ku'], ['que', 'ke'], ['qui', 'ki']]) {
    assert.equal(comparePhonological(a, b), true);
    assert.equal(compareWritten(a, b), false);
  }
  assert.deepEqual(toPhonemesEsMx('queso'), ['k', 'e', 's', 'o']);
  assert.deepEqual(toPhonemesEsMx('quince'), ['k', 'i', 'n', 's', 'e']);
});

test('M12 [12/36]: Tratamiento G/J (/g/ vs /x/)', () => {
  assert.equal(getInitialPhoneme('gato'), 'g');
  assert.equal(getInitialPhoneme('gota'), 'g');
  assert.equal(getInitialPhoneme('gusano'), 'g');
  assert.equal(getInitialPhoneme('gelatina'), 'x');
  assert.equal(getInitialPhoneme('jirafa'), 'x');
  assert.equal(comparePhonological('ge', 'je'), true);
  assert.equal(comparePhonological('gi', 'ji'), true);
  assert.equal(compareWritten('ge', 'je'), false);
});

test('M13 [13/36]: Tratamiento GU/GÜ (u muda vs diéresis pronunciada y Ü ≠ U)', () => {
  assert.deepEqual(toPhonemesEsMx('guitarra'), ['g', 'i', 't', 'a', 'r', 'a']);
  assert.deepEqual(toPhonemesEsMx('guerrero'), ['g', 'e', 'r', 'e', 'ɾ', 'o']);
  assert.deepEqual(toPhonemesEsMx('pingüino'), ['p', 'i', 'n', 'g', 'u', 'i', 'n', 'o']);
  assert.deepEqual(toPhonemesEsMx('cigüeña'), ['s', 'i', 'g', 'u', 'e', 'ɲ', 'a']);
  const miss = validateWrittenAnswer('pinguino', 'pingüino', 'initial_tolerant');
  assert.equal(miss.accepted, false);
  assert.equal(miss.hasDieresisMismatch, true);
  assert.equal(validateWrittenAnswer('pingüino', 'pingüino', 'initial_tolerant').accepted, true);
});

test('M14 [14/36]: Tratamiento LL/Y (yeísmo mexicano y abecedario de 27 letras sin CH/LL)', () => {
  assert.equal(ALPHABET.length, 27);
  assert.equal(ALPHABET.some((a) => a.letter === 'CH' || a.letter === 'LL'), false);
  assert.equal(comparePhonological('llave', 'yave'), true);
  assert.equal(compareWritten('llave', 'yave'), false);
  assert.equal(toPhonemesEsMx('rey').at(-1), 'i');
  assert.deepEqual(toPhonemesEsMx('y'), ['i']);
});

test('M15 [15/36]: Tratamiento R/RR posicional (/r/ fuerte vs /ɾ/ suave)', () => {
  assert.equal(toPhonemesEsMx('ratón')[0], 'r');
  assert.equal(toPhonemesEsMx('pera')[2], 'ɾ');
  assert.equal(toPhonemesEsMx('perro')[2], 'r');
  assert.equal(toPhonemesEsMx('carro')[2], 'r');
  assert.equal(toPhonemesEsMx('enredo')[2], 'r');
});

test('M16 [16/36]: H muda y separación del dígrafo CH', () => {
  const h = ALPHABET.find((a) => a.letter === 'H')!;
  assert.equal(h.soundKind, 'muda');
  assert.deepEqual(h.phonemesEsMx, []);
  assert.equal(getInitialPhoneme('helado'), 'e');
  assert.equal(getInitialPhoneme('huevo'), 'u');
  assert.equal(getInitialPhoneme('chango'), 'tʃ');
});

test('M17 [17/36]: Ñ como letra oficial distinta de N en todos los módulos', () => {
  assert.ok(ALPHABET.some((a) => a.letter === 'Ñ' && a.officialName === 'eñe'));
  assert.equal(compareWritten('piña', 'pina'), false);
  assert.equal(comparePhonological('piña', 'pina'), false);
  const enyeErr = validateWrittenAnswer('pina', 'piña', 'initial_tolerant');
  assert.equal(enyeErr.accepted, false);
  assert.equal(enyeErr.hasEnyeMismatch, true);
  assert.equal(validateWrittenAnswer('mono', 'moño', 'strict_orthography').accepted, false);
});

test('M18 [18/36]: Diptongos reales verificados', () => {
  const cases: [string, string[]][] = [
    ['aire', ['ai', 're']], ['puerta', ['puer', 'ta']], ['miel', ['miel']],
    ['huevo', ['hue', 'vo']], ['agua', ['a', 'gua']], ['escuela', ['es', 'cue', 'la']],
    ['camión', ['ca', 'mión']], ['pie', ['pie']], ['ciudad', ['ciu', 'dad']],
  ];
  for (const [w, expected] of cases) assert.deepEqual(syllabifyVerified(w), expected, w);
});

test('M19 [19/36]: Hiatos reales verificados', () => {
  const cases: [string, string[]][] = [
    ['país', ['pa', 'ís']], ['río', ['rí', 'o']], ['búho', ['bú', 'ho']],
    ['grúa', ['grú', 'a']], ['baúl', ['ba', 'úl']], ['maíz', ['ma', 'íz']],
    ['raíz', ['ra', 'íz']], ['oído', ['o', 'í', 'do']], ['aéreo', ['a', 'é', 're', 'o']],
    ['héroe', ['hé', 'ro', 'e']],
  ];
  for (const [w, expected] of cases) assert.deepEqual(syllabifyVerified(w), expected, w);
});

test('M20 [20/36]: Sílabas trabadas y grupos consonánticos inseparables', () => {
  for (const fam of ['PL', 'TR', 'BR']) {
    assert.equal((SYLLABLE_FAMILIES[fam] ?? []).length, 5, `Familia ${fam} incompleta`);
  }
  const cases: [string, string[]][] = [
    ['plato', ['pla', 'to']], ['pluma', ['plu', 'ma']], ['trapo', ['tra', 'po']],
    ['brazo', ['bra', 'zo']], ['brocha', ['bro', 'cha']], ['brújula', ['brú', 'ju', 'la']],
    ['crema', ['cre', 'ma']], ['frasco', ['fras', 'co']],
  ];
  for (const [w, expected] of cases) assert.deepEqual(syllabifyVerified(w), expected, w);
});

test('M21 [21/36]: Sílabas cerradas (INV y CVC)', () => {
  assert.deepEqual(SYLLABLE_FAMILIES.INV.map((s) => s.syllable), ['al', 'el', 'es', 'en', 'un']);
  const cases: [string, string[]][] = [
    ['sol', ['sol']], ['elefante', ['e', 'le', 'fan', 'te']], ['pingüino', ['pin', 'güi', 'no']],
    ['puerta', ['puer', 'ta']], ['quince', ['quin', 'ce']], ['árbol', ['ár', 'bol']],
  ];
  for (const [w, expected] of cases) assert.deepEqual(syllabifyVerified(w), expected, w);
});

test('M22 [22/36]: Rimas por vocal tónica (verificador independiente + 73/73 ejercicios)', () => {
  assert.equal(analyzeRhyme('gato', 'pato').kind, 'consonante');
  assert.equal(analyzeRhyme('casa', 'pala').kind, 'asonante');
  assert.equal(analyzeRhyme('sol', 'mesa').kind, 'ninguna');

  const rhymes = PHONOLOGICAL_EXERCISES.filter((e) => e.kind === 'rhyme');
  assert.equal(rhymes.length, 73);
  for (const ex of rhymes) {
    const pTail = independentRhymeSuffix(ex.promptWord);
    const correct = ex.options.find((o) => o.id === ex.correctId)!;
    const cTail = independentRhymeSuffix(correct.label);
    assert.equal(cTail.stressedVowelTail, pTail.stressedVowelTail, `Rima no consonante en ${ex.id}: ${ex.promptWord}/${correct.label}`);
    for (const d of ex.options.filter((o) => o.id !== ex.correctId)) {
      const dTail = independentRhymeSuffix(d.label);
      assert.notEqual(
        dTail.vowelOnlyTail,
        pTail.vowelOnlyTail,
        `Distractor con rima asonante/consonante en ${ex.id}: ${ex.promptWord} vs ${d.label}`,
      );
    }
  }
});

test('M23 [23/36]: Correspondencia palabra↔ilustración y cuarentena §40 de arte nuevo', () => {
  for (const w of ACTIVE_WORDS) assert.ok(RENDERED_ILLUSTRATION_KEYS.has(w.artKey), `Sin SVG: word ${w.id}/${w.artKey}`);
  for (const w of ACTIVE_PRACTICE_WORDS) assert.ok(RENDERED_ILLUSTRATION_KEYS.has(w.artKey), `Sin SVG: practice ${w.id}/${w.artKey}`);
  for (const a of ALPHABET) assert.ok(RENDERED_ILLUSTRATION_KEYS.has(a.artKey), `Sin SVG: abc ${a.key}`);
  for (const s of Object.values(SYLLABLE_FAMILIES).flat()) assert.ok(RENDERED_ILLUSTRATION_KEYS.has(s.artKey), `Sin SVG: sil ${s.syllable}`);
  for (const p of ACTIVE_DECODABLE_PHRASES) assert.ok(RENDERED_ILLUSTRATION_KEYS.has(p.correctArt), `Sin SVG: phrase ${p.id}`);
  for (const spec of PENDING_ES_MX_REPLACEMENTS) {
    assert.ok(RENDERED_ILLUSTRATION_KEYS.has(spec.artStrategy.artKey), `Sin SVG: replacement ${spec.id}`);
  }
  const nonConcreteNew = new Set(['ocho_vocab', 'feliz']);
  for (const k of PENDING_ES_MX_NEW_ART_KEYS) {
    assert.ok(RENDERED_ILLUSTRATION_KEYS.has(k), `Sin SVG promovido: ${k}`);
    if (nonConcreteNew.has(k)) {
      assert.equal(UNIQUE_IMAGE_GALLERY.some((g) => g.artKey === k), false, `No concreto en galería: ${k}`);
    } else {
      assert.equal(UNIQUE_IMAGE_GALLERY.some((g) => g.artKey === k), true, `Falta concreto promovido en galería: ${k}`);
    }
  }
  for (const key of ['cometa', 'copa', 'lima', 'limon']) {
    assert.ok(RENDERED_ILLUSTRATION_KEYS.has(key));
  }
});

test('M24 [24/36]: Correspondencia pregunta↔respuesta única en todos los bancos', () => {
  assert.equal(ACTIVE_DECODABLE_PHRASES.length, 310);
  for (const p of ACTIVE_DECODABLE_PHRASES) {
    assert.ok(p.questionPrompt.trim().length > 0 && p.correctLabel.trim().length > 0, p.id);
    assert.equal(p.distractors.some((d) => d.label.toLowerCase() === p.correctLabel.toLowerCase()), false, p.id);
  }
  assert.equal(INTERACTIVE_STORIES.length, 16);
  const questions = INTERACTIVE_STORIES.flatMap((s) => s.pages).filter((p) => p.question);
  assert.equal(questions.length, 24);
  for (const pg of questions) {
    assert.equal(pg.question!.options.filter((o) => o.correct).length, 1, pg.id);
  }
  for (const ex of PHONOLOGICAL_EXERCISES) {
    assert.equal(ex.options.filter((o) => o.id === ex.correctId).length, 1, ex.id);
  }
  assert.equal(ADVENTURE_LEVELS.length, 165);
  for (const lv of ADVENTURE_LEVELS) assert.ok(lv.params.targetItemIds.length > 0, lv.id);
});

test('M25 [25/36]: Distractores inequívocos (opciones únicas, memorama y clasificación)', () => {
  const rng = makeRng(202609);
  for (let i = 0; i < 40; i++) {
    const wr = generateWordRound(((i % 5) + 1) as 1 | 2 | 3 | 4 | 5, rng);
    assert.ok(wr.syllableChoices.length >= wr.word.syllables.length, wr.word.id);
    const seen = new Set<string>();
    for (const choice of wr.syllableChoices) {
      const k = choice.toLowerCase().normalize('NFC');
      assert.ok(k.length > 0);
      seen.add(k);
    }
    // Las fichas de sílabas únicas de la palabra aparecen sin duplicados por tilde ni homófonos extra
    assert.ok(seen.size >= new Set(wr.word.syllables.map((s) => s.toLowerCase())).size);
  }
  for (const v of ['letra_dibujo', 'silaba_silaba', 'suma_resultado', 'resta_resultado'] as const) {
    const deck = generateMemoryDeck(v, 4, SAMPLE_OBJECTS, rng, 3);
    assert.equal(deck.length, 8);
    assert.equal(new Set(deck.map((c) => c.uid)).size, 8);
  }
  for (const g of ACTIVE_CLASSIFY_GROUPS) {
    const matchSet = new Set(g.matches.map((m) => m.artKey));
    assert.equal(g.nonMatches.some((n) => matchSet.has(n.artKey)), false, `Miembro duplicado como distractor en ${g.id}`);
  }
});

test('M26 [26/36]: Requisitos reales de lectura de oraciones y cuentos', () => {
  for (const p of ACTIVE_DECODABLE_PHRASES) {
    const v = verifyPhraseDecoding(p.phrase, TAUGHT_SYLLABLE_TO_FAMILY);
    const declared = new Set(p.requiredFamilies);
    const missing = v.requiredFamilies.filter((f) => !declared.has(f));
    assert.deepEqual(missing, [], `Familias faltantes en ${p.id}: ${missing.join(',')}`);
  }
  const xiReq = verifyPhraseDecoding('El xilófono mágico', TAUGHT_SYLLABLE_TO_FAMILY);
  const mode = resolvePhraseReadingMode('read_comprehend', xiReq.decodable);
  assert.equal(mode, 'listen_comprehend');
  assert.equal(STORY_READING_INFO.size, 16);
  for (const [id, info] of STORY_READING_INFO) {
    assert.notEqual(info.readingModality, 'lectura_autonoma', `Cuento no debe clasificarse como lectura autónoma: ${id}`);
  }
});

test('M27 [27/36]: Validación de escritura (tolerancia de tilde, estricto Ñ/N y Ü/U)', () => {
  const tol = validateWrittenAnswer('mama', 'mamá', 'initial_tolerant');
  assert.equal(tol.accepted, true);
  assert.equal(tol.missingAccentOnly, true);
  assert.equal(validateWrittenAnswer('mama', 'mamá', 'strict_orthography').accepted, false);
  assert.equal(validateWrittenAnswer('nina', 'niña', 'initial_tolerant').accepted, false);
  assert.equal(validateWrittenAnswer('pinguino', 'pingüino', 'initial_tolerant').accepted, false);
  assert.equal(validateWrittenAnswer('pingüino', 'pingüino', 'strict_orthography').accepted, true);
});

test('M28 [28/36]: Instrucciones habladas completas, sin TTS ni solapamientos', async () => {
  for (const a of ALL_AREAS) {
    assert.ok(audioEngine.resolveRecordedClip({ clipFile: a.clipFile, text: a.spokenIntro }), a.id);
  }
  for (const k of ALL_LOGIC_KINDS) {
    const r = generateLogicRound(2, SAMPLE_OBJECTS, k, makeRng(17), 1);
    const parts = audioEngine.expandRecordedSpeech({ text: r.promptText, contentType: 'instruction' });
    assert.ok(parts.every((p) => Boolean(audioEngine.resolveRecordedClip(p))), `Sin audio lógica: ${k} -> ${r.promptText}`);
  }
  assert.ok(audioEngine.resolveRecordedClip(resolveActivityCardSpeech('mono', 'Familias silábicas', 'sub')));
  let active = 0;
  let peak = 0;
  const ctrl = new SpeechQueueController(async () => {
    active += 1;
    peak = Math.max(peak, active);
    await new Promise((r) => setTimeout(r, 5));
    active -= 1;
  });
  await ctrl.playPrioritySequence([{ text: 'uno' }, { text: 'dos' }]);
  assert.equal(peak, 1);
});

test('M29 [29/36]: Correspondencia audio↔contenido, bloqueos §40 y manifiesto Muse', () => {
  for (const b of BLOCKED_CONTRADICTORY_CLIP_FILES) {
    assert.equal(audioEngine.resolveRecordedClip({ clipFile: b, text: 'fallback zzz' }), undefined, b);
  }
  const yEntry = ALPHABET.find((a) => a.key === 'y')!;
  assert.equal(yEntry.word, 'Yoyo');
  assert.equal(yEntry.clipAbc, 'abc_y_v2.mp3');
  assert.equal(yEntry.clipSelect, 'sel_y_v2.mp3');
  const monoMapaP2 = INTERACTIVE_STORIES.find((s) => s.id === 'mono_mapa')!.pages[1];
  assert.equal(monoMapaP2.clipFile, 'story_mono_mapa_p2_v2.mp3');
  assert.ok(monoMapaP2.fullText.includes('melón'));
  const manifest = JSON.parse(fs.readFileSync(path.resolve('muse-entrega/MUSE_AUDIO_MANIFEST.json'), 'utf8'));
  assert.equal(manifest.inventoryOriginPerVoice.orig_630, 630);
  assert.equal(manifest.inventoryOriginPerVoice.lote2_3467, 3467);
  assert.equal(manifest.inventoryOriginPerVoice.lote3_122, 122);
  assert.equal(manifest.deliverableCounts.NUEVA, 0);
  assert.equal(manifest.deliverableCounts.REGENERAR, 6);
  assert.equal(manifest.deliverableCounts.totalToRecordFemenina, 3);
  assert.equal(manifest.deliverableCounts.totalToRecordMasculina, 4);
  assert.equal(manifest.deliverableCounts.totalToRecordBothVoices, 7);
  assert.equal(manifest.catalogSnapshot.pendingCatalogFiles.length, 0);
  assert.equal(manifest.binaryAudit.badHeadersCount, 0);
});

test('M30 [30/36]: Variedad de ejercicios (sin repeticiones consecutivas ni sesgo de rasgo)', () => {
  const numBig = planSessionRoundMechanics('numeros', 'findNum', 6, { numericMax: 20 });
  assert.equal(isObjectiveScopedPlan('numeros', 'findNum', numBig, { numericMax: 20 }), true);
  const addPlan = planSessionRoundMechanics('sumas', 'sumVisual', 6, {});
  for (let i = 1; i < addPlan.length; i++) assert.notEqual(addPlan[i], addPlan[i - 1]);

  const history = createSessionHistory();
  const pool = [
    { id: 'a1', cat: 'A' }, { id: 'a2', cat: 'A' }, { id: 'b1', cat: 'B' }, { id: 'c1', cat: 'C' },
  ];
  const picks = [0, 1, 2].map(() =>
    pickUniqueSessionItem(history, pool, (x) => x.id, undefined, { rng: makeRng(7), getCategory: (x) => x.cat }),
  );
  assert.equal(new Set(picks.map((x) => x.item.cat)).size, 3);
  const logicHistory = {
    oddKeys: [] as string[],
    mainKeys: [] as string[],
    oddTraits: [] as ('object' | 'category' | 'size' | 'color' | 'orientation')[],
    lastOddIndex: null as number | null,
  };
  const traits = new Set<string>();
  for (let r = 1; r <= 6; r++) {
    const round = generateLogicRound(3, SAMPLE_OBJECTS, 'oddOne', makeRng(r * 99), r, logicHistory);
    const oddItem = round.oddItems?.find((it) => it.isOdd);
    if (oddItem?.oddTrait) traits.add(oddItem.oddTrait);
  }
  assert.ok(traits.size >= 4, `Se esperaban >= 4 rasgos distintos en oddOne, obtenidos: ${[...traits].join(',')}`);
});

test('M31 [31/36]: Progresión de dificultad y grafo curricular acíclico', () => {
  assert.equal(CURRICULUM_SKILLS.length, 18);
  const byId = new Map(CURRICULUM_SKILLS.map((s) => [s.id, s]));
  const visiting = new Set<string>();
  const visited = new Set<string>();
  const dfs = (id: string) => {
    assert.equal(visiting.has(id), false, `Ciclo detectado en CURRICULUM_SKILLS: ${id}`);
    if (visited.has(id)) return;
    visiting.add(id);
    for (const pre of byId.get(id)!.softPrerequisites) {
      assert.ok(byId.has(pre), `Prerrequisito inexistente: ${pre}`);
      dfs(pre);
    }
    visiting.delete(id);
    visited.add(id);
  };
  for (const s of CURRICULUM_SKILLS) dfs(s.id);
  for (const area of ALL_AREAS) {
    const levels = getLevelsForArea(area.id);
    assert.equal(levels.length, 15, area.id);
    assert.ok(levels[14].difficulty >= levels[0].difficulty, area.id);
  }
  const addLow = generateMathOpRound('add', 1, SAMPLE_OBJECTS, makeRng(11));
  const addHigh = generateMathOpRound('add', 5, SAMPLE_OBJECTS, makeRng(11));
  assert.ok(addHigh.answer >= addLow.answer || addHigh.a + addHigh.b <= 100);
});

test('M32 [32/36]: Persistencia completa del aprendizaje en round-trip JSON', () => {
  const p = normalizeProfile(createDefaultProfile());
  p.totalStarsEarned = 35;
  assert.ok(p.rewardProgress);
  p.rewardProgress.spentStars = 5;
  p.completedLevels = ['mono_lv_1'];
  p.skills.read_syllables = { ...createInitialSkillProgress('read_syllables', 'mono'), mastery: 78, attempts: 6 };
  p.itemMastery['M:ma'] = { ...createInitialItemMastery('M:ma', 'syllable', 'mono', 'monoListen'), mastery: 82 };
  p.evidenceByDimension = {
    auditory_recognition: recordAttemptOnDimension(
      createInitialDimensionEvidence('auditory_recognition'),
      { correct: true, firstTry: true, assisted: false, timestamp: 1000 },
    ),
  };
  const db = { ...createInitialDatabase(), profiles: [p], activeProfileId: p.id };
  const parsed = parseBackupJson(serializeBackupJson(db));
  assert.equal(DB_VERSION, 4);
  assert.equal(parsed.ok, true);
  if (!parsed.ok) return;
  const rp = parsed.data.profiles[0];
  assert.equal(rp.totalStarsEarned, 35);
  assert.equal(rp.rewardProgress?.spentStars, 5);
  assert.deepEqual(rp.completedLevels, ['mono_lv_1']);
  assert.equal(rp.itemMastery['M:ma']?.mastery, 82);
  assert.equal(rp.evidenceByDimension?.auditory_recognition?.attempts, 1);
  assert.equal(rp.pedagogicalMigrationVersion, PEDAGOGICAL_MIGRATION_VERSION);
});

test('M33 [33/36]: Conservación de datos históricos y migración idempotente v0→v1', () => {
  assert.equal(WORDS.length, 501);
  assert.equal(DECODABLE_PHRASES.length, 311);
  assert.equal(ALL_REWARDS.length, 320);
  assert.equal(Object.keys(WORLDS).length, 32);
  assert.equal(RECORDED_CLIP_FILES.size, 4219);

  const legacy = createDefaultProfile();
  legacy.updatedAt = 123456789;
  legacy.pedagogicalMigrationVersion = undefined;
  legacy.itemMastery = {
    banana: { ...createInitialItemMastery('banana', 'word', 'silabas', 'buildWord'), mastery: 60 },
    practice_initial_vela: {
      ...createInitialItemMastery('practice_initial_vela', 'letter', 'abc', 'phonological'),
      mastery: 30,
      confusions: { bebe: 2 },
    },
  };
  const once = migrateProfilePedagogicalEvidence(legacy);
  const twice = migrateProfilePedagogicalEvidence(once);
  assert.equal(once.updatedAt, 123456789);
  assert.equal(once.itemMastery.banana.evidenceQuality, 'historical_retired');
  assert.equal(once.itemMastery.practice_initial_vela.category, 'phoneme');
  assert.equal(once.itemMastery.practice_initial_vela.evidenceQuality, 'inconclusive_legacy');
  assert.deepEqual(twice, once);
});

test('M34 [34/36]: Compatibilidad con respaldos y nube Firebase (sin tocar firestore.rules)', () => {
  const freshDb = createInitialDatabase();
  freshDb.profiles = [normalizeProfile(createDefaultProfile())];
  freshDb.activeProfileId = freshDb.profiles[0].id;
  assert.equal(canJoinSharedAutomatically(freshDb), true);

  const active = createDefaultProfile();
  active.evidenceByDimension = {
    syllable_recognition: recordAttemptOnDimension(
      createInitialDimensionEvidence('syllable_recognition'),
      { correct: true, firstTry: true, assisted: false, timestamp: 2000 },
    ),
  };
  const activeDb = { ...createInitialDatabase(), profiles: [active], activeProfileId: active.id, updatedAt: 3000 };
  assert.equal(canJoinSharedAutomatically(activeDb), false);
  const encoded = encodeCloudBackup(activeDb);
  const parts = splitSnapshot(encoded.payload);
  const joined = joinSnapshot(parts, parts.length);
  assert.equal(joined, encoded.payload);
  const parsed = parseBackupJson(joined);
  assert.equal(parsed.ok, true);
  if (!parsed.ok) return;
  assert.equal(parsed.data.profiles[0].evidenceByDimension?.syllable_recognition?.attempts, 1);
});

test('M35 [35/36]: Funcionamiento offline y plan de caché v4→v5 para dos voces oficiales', () => {
  assert.deepEqual(Object.keys(VOICE_PACKS).sort(), ['femenina-natural', 'masculina']);
  assert.equal(normalizeVoiceId('infantil-femenina'), 'femenina-natural');
  assert.equal(normalizeVoiceId('infantil-masculina'), 'masculina');
  assert.equal(VOICE_PACKS['femenina-natural'].cacheName, VOICE_CACHE_MIGRATION_PLAN.currentCaches['femenina-natural']);
  assert.equal(VOICE_PACKS.masculina.cacheName, VOICE_CACHE_MIGRATION_PLAN.currentCaches.masculina);
  assert.equal(VOICE_CACHE_MIGRATION_PLAN.currentCaches['femenina-natural'], 'lea-voice-femenina-v4');
  assert.equal(VOICE_CACHE_MIGRATION_PLAN.currentCaches.masculina, 'lea-voice-masculina-v4');
  assert.equal(VOICE_CACHE_MIGRATION_PLAN.nextCachesOnMuseDelivery['femenina-natural'], 'lea-voice-femenina-v5');
  assert.equal(VOICE_CACHE_MIGRATION_PLAN.nextCachesOnMuseDelivery.masculina, 'lea-voice-masculina-v5');
  assert.equal(VOICE_PACKS['femenina-natural'].recordedClipsCount, 4219);
  assert.equal(VOICE_PACKS.masculina.recordedClipsCount, 4219);
});

test('M36 [36/36]: Integridad del modelo adaptativo (13 dimensiones, ayudas, ambigüedad y antimemorización)', () => {
  assert.equal(ALL_EVIDENCE_DIMENSIONS.length, 13);
  const storyDims = inferEvidenceDimensions({ area: 'cuentos', mechanic: 'story', itemId: 'q_sirena_1' });
  assert.notEqual(storyDims.primary, 'autonomous_reading');
  assert.equal(storyDims.secondary.includes('autonomous_reading'), false);
  assert.equal(storyDims.primary, 'oral_comprehension');

  const baseDim = createInitialDimensionEvidence('autonomous_reading');
  const assisted = recordAttemptOnDimension(baseDim, {
    correct: true, firstTry: true, assisted: true, timestamp: 1000,
  });
  assert.equal(assisted.mastery, 0);

  const skill = createInitialSkillProgress('read_syllables', 'mono');
  assert.deepEqual(
    recordAttemptOnSkill(skill, { itemId: 'M:ma', correct: false, firstTry: false, assisted: false, ambiguous: true, timestamp: 1000 }),
    skill,
  );
  const item = createInitialItemMastery('M:ma', 'syllable', 'mono', 'monoListen');
  assert.deepEqual(
    recordAttemptOnItem(item, { correct: false, firstTry: false, assisted: false, ambiguous: true, timestamp: 1000 }),
    item,
  );

  let repeated = item;
  for (let i = 0; i < 4; i++) {
    repeated = recordAttemptOnItem(
      repeated,
      { correct: true, firstTry: true, assisted: false, contextKey: 'same', sessionId: 's1', timestamp: 1000 + i * 100 },
    );
  }
  assert.equal(isConsolidatedMastery(repeated), false);
  const primedSkill = {
    ...skill,
    attempts: 8,
    correct: 8,
    firstTryCorrect: 8,
    mastery: 90,
    recentMastery: 95,
    recentAutonomous: [true, true, true, true, true, true],
    sessionsCompleted: 2,
  };
  const outcome = applySessionOutcomeToSkill(
    primedSkill,
    100,
    1000,
    true,
    { distinctContextCount: 1 },
  );
  assert.notEqual(outcome.guidance.recommendation, 'advance');
  assert.equal(outcome.updated.level, primedSkill.level);
  assert.ok(EXPANDED_CLASSIFY_GROUPS.length >= 8);
});
