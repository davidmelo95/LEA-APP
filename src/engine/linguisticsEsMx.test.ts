import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SPANISH_ALPHABET_LETTERS,
  SPANISH_DIGRAPHS,
  analyzeRhyme,
  checkAmbiguousDistractors,
  comparePhonological,
  compareWritten,
  getDecodingRequirements,
  getInitialOralSyllable,
  getInitialPhoneme,
  getInitialWrittenSyllable,
  getStressedSyllableIndex,
  getWrittenSyllableKey,
  stripAcuteAccentOnly,
  syllabifyVerified,
  toPhonemesEsMx,
  toPhonologicalEsMx,
  validateWrittenAnswer,
  verifySyllabification,
} from './linguisticsEsMx';
import { ACTIVE_WORDS, PHONOLOGICAL_EXERCISES, SYLLABLE_FAMILIES, WORDS } from '../data/curriculum';
import { ACTIVE_PRACTICE_WORDS, PRACTICE_WORDS } from '../data/practiceVocabulary';

test('F3.0: abecedario oficial de 27 letras (sin CH/LL) y 5 dígrafos', () => {
  assert.equal(SPANISH_ALPHABET_LETTERS.length, 27);
  const letters = SPANISH_ALPHABET_LETTERS.map((l) => l.letter);
  assert.ok(letters.includes('Ñ'));
  assert.ok(!letters.includes('CH'));
  assert.ok(!letters.includes('LL'));
  assert.deepEqual([...SPANISH_DIGRAPHS], ['ch', 'll', 'rr', 'qu', 'gu']);
  assert.equal(SPANISH_ALPHABET_LETTERS.find((l) => l.letter === 'V')?.officialName, 'uve');
  assert.equal(SPANISH_ALPHABET_LETTERS.find((l) => l.letter === 'Y')?.officialName, 'ye');
  assert.equal(SPANISH_ALPHABET_LETTERS.find((l) => l.letter === 'Ñ')?.officialName, 'eñe');
  assert.deepEqual(SPANISH_ALPHABET_LETTERS.find((l) => l.letter === 'H')?.commonPhonemes, []);
});

test('F3.1: familia B/V (homófonas en es-MX, distintas ortográficamente)', () => {
  for (const [a, b] of [
    ['vela', 'bebé'],
    ['vaca', 'banana'],
    ['bata', 'vaso'],
    ['bici', 'víbora'],
  ] as const) {
    assert.equal(getInitialPhoneme(a), 'b', a);
    assert.equal(getInitialPhoneme(b), 'b', b);
    assert.equal(getInitialOralSyllable(a), getInitialOralSyllable(b), `${a}/${b}`);
    assert.notEqual(getInitialWrittenSyllable(a), getInitialWrittenSyllable(b), `${a}/${b}`);
  }
  assert.equal(comparePhonological('baca', 'vaca'), true);
  assert.equal(compareWritten('baca', 'vaca'), false);
});

test('F3.2: familia S/C/Z (seseo mexicano en audio, distinción estricta escrita)', () => {
  assert.equal(getInitialOralSyllable('saca'), getInitialOralSyllable('zapato'));
  assert.equal(getInitialOralSyllable('sapo'), getInitialOralSyllable('zapato'));
  assert.notEqual(getInitialWrittenSyllable('saco'), getInitialWrittenSyllable('zapato'));
  assert.equal(comparePhonological('casa', 'caza'), true);
  assert.equal(compareWritten('casa', 'caza'), false);
  assert.equal(getInitialPhoneme('cielo'), 's');
  assert.equal(getInitialPhoneme('silla'), 's');
  assert.equal(getInitialOralSyllable('cielo'), 'sie');
  assert.equal(getInitialOralSyllable('silla'), 'si');
});

test('F3.3: familia C/Q/K (mismo fonema /k/, ortografía estricta)', () => {
  assert.equal(getInitialOralSyllable('cose'), getInitialOralSyllable('koala'));
  assert.equal(getInitialOralSyllable('corona'), getInitialOralSyllable('koala'));
  assert.notEqual(getInitialWrittenSyllable('cose'), getInitialWrittenSyllable('koala'));
  assert.equal(getInitialPhoneme('queso'), 'k');
  assert.equal(getInitialPhoneme('kilo'), 'k');
  assert.equal(comparePhonological('queso', 'keso'), true);
  assert.equal(compareWritten('queso', 'keso'), false);
  assert.equal(compareWritten('queso', 'qeso'), false);
});

test('F3.4: familia G/J (/g/ vs /x/ diferenciadas en fonología y grafía)', () => {
  assert.equal(getInitialPhoneme('gato'), 'g');
  assert.equal(getInitialPhoneme('jirafa'), 'x');
  assert.notEqual(getInitialPhoneme('gato'), getInitialPhoneme('jirafa'));
  assert.equal(getInitialOralSyllable('gelatina'), getInitialOralSyllable('jefe'));
  assert.equal(getInitialOralSyllable('jerga'), 'xeɾ');
  assert.equal(getInitialOralSyllable('gema'), getInitialOralSyllable('jefe'));
  assert.equal(getInitialPhoneme('jinete'), 'x');
  assert.notEqual(getInitialWrittenSyllable('gema'), getInitialWrittenSyllable('jefe'));
});

test('F3.5: familia GU/GÜ (diéresis conservada en fonología y ortografía)', () => {
  assert.deepEqual(syllabifyVerified('guitarra'), ['gui', 'ta', 'rra']);
  assert.deepEqual(syllabifyVerified('pingüino'), ['pin', 'güi', 'no']);
  assert.deepEqual(syllabifyVerified('cigüeña'), ['ci', 'güe', 'ña']);
  assert.deepEqual(syllabifyVerified('agüita'), ['a', 'güi', 'ta']);
  assert.deepEqual(syllabifyVerified('ungüento'), ['un', 'güen', 'to']);

  assert.equal(toPhonologicalEsMx('guitarra'), 'gitara');
  assert.equal(comparePhonological('pingüino', 'pinguino'), false);
  assert.equal(compareWritten('pingüino', 'pinguino', { tolerateAcuteAccent: true }), false);
  assert.equal(stripAcuteAccentOnly('PINGÜINO'), 'PINGÜINO');
  assert.equal(getWrittenSyllableKey('GÜI'), 'güi');
});

test('F3.6: familia LL/Y (yeísmo mexicano y Y vocálica)', () => {
  assert.equal(getInitialPhoneme('lluvia'), 'ʝ');
  assert.equal(getInitialPhoneme('yoyo'), 'ʝ');
  assert.equal(comparePhonological('calló', 'cayó'), true);
  assert.equal(compareWritten('calló', 'cayó'), false);
  assert.deepEqual(toPhonemesEsMx('rey'), ['r', 'e', 'i']);
  assert.deepEqual(toPhonemesEsMx('buey'), ['b', 'u', 'e', 'i']);
  assert.deepEqual(toPhonemesEsMx('y'), ['i']);
});

test('F3.7: familia R/RR (vibrante múltiple posicional vs simple)', () => {
  assert.equal(getInitialPhoneme('ratón'), 'r');
  assert.deepEqual(toPhonemesEsMx('enredo'), ['e', 'n', 'r', 'e', 'd', 'o']);
  assert.deepEqual(toPhonemesEsMx('pera'), ['p', 'e', 'ɾ', 'a']);
  assert.deepEqual(toPhonemesEsMx('perra'), ['p', 'e', 'r', 'a']);
  assert.deepEqual(toPhonemesEsMx('perro'), ['p', 'e', 'r', 'o']);
  assert.deepEqual(toPhonemesEsMx('carro'), ['k', 'a', 'r', 'o']);
  assert.equal(comparePhonological('pera', 'perra'), false);
});

test('F3.8: H muda y dígrafo CH indivisible', () => {
  assert.equal(getInitialPhoneme('helado'), 'e');
  assert.equal(getInitialPhoneme('elefante'), 'e');
  assert.equal(getInitialOralSyllable('helado'), 'e');
  assert.equal(getInitialPhoneme('huevo'), 'u');
  assert.equal(getInitialPhoneme('hueso'), 'u');
  assert.equal(comparePhonological('hola', 'ola'), true);
  assert.equal(compareWritten('hola', 'ola'), false);
  assert.equal(getInitialPhoneme('chile'), 'tʃ');
  assert.equal(getInitialPhoneme('chico'), 'tʃ');
});

test('F3.9: Ñ es letra independiente (Ñ ≠ N)', () => {
  assert.equal(comparePhonological('niño', 'nino'), false);
  assert.equal(compareWritten('niño', 'nino', { tolerateAcuteAccent: true }), false);
  assert.equal(compareWritten('piña', 'pina', { tolerateAcuteAccent: true }), false);
  assert.equal(compareWritten('año', 'ano', { tolerateAcuteAccent: true }), false);
  assert.equal(stripAcuteAccentOnly('MAÑANA'), 'MAÑANA');
});

test('F3.10: X contextual es-MX, W y K', () => {
  assert.equal(toPhonologicalEsMx('México'), 'mexiko');
  assert.equal(toPhonologicalEsMx('taxi'), 'taksi');
  assert.equal(toPhonologicalEsMx('xilófono'), 'silofono');
  assert.equal(getInitialPhoneme('xilófono'), 's');
  assert.equal(getInitialPhoneme('kilo'), 'k');
  assert.equal(getInitialPhoneme('waffle'), 'w');
  assert.equal(getInitialPhoneme('kiwi'), 'k');
  assert.ok(toPhonemesEsMx('kiwi').includes('w'));
});

test('F3.11: diptongos, triptongos, hiatos y verificación exhaustiva de las 617 palabras', () => {
  const manualCases: Array<[string, string[]]> = [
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
    ['búho', ['bú', 'ho']],
    ['almohada', ['al', 'mo', 'ha', 'da']],
    ['guía', ['guí', 'a']],
    ['quínoa', ['quí', 'no', 'a']],
    ['ungüento', ['un', 'güen', 'to']],
    ['buey', ['buey']],
    ['rey', ['rey']],
    ['waffle', ['wa', 'fle']],
  ];
  for (const [word, expected] of manualCases) {
    assert.deepEqual(syllabifyVerified(word), expected, word);
  }

  const allHist = Array.from(
    new Map([...WORDS, ...PRACTICE_WORDS].map((w) => [w.word.toLowerCase(), w])).values(),
  );
  assert.equal(allHist.length, 617);
  for (const w of allHist) {
    const res = verifySyllabification(w.word, w.syllables);
    assert.equal(
      res.valid,
      true,
      `Silabeo inválido en ${w.id} (${w.word}): data=${w.syllables.join('-')} expected=${res.expected.join('-')}`,
    );
  }
});

test('F3.12: sílabas VC/CVC/CCV y getDecodingRequirements sin coincidencia por subcadena', () => {
  const sylMap: Record<string, string> = {};
  for (const [fam, entries] of Object.entries(SYLLABLE_FAMILIES)) {
    for (const s of entries) sylMap[s.syllable] = fam;
  }

  const miel = getDecodingRequirements('miel', sylMap);
  assert.equal(miel.decodable, false);
  assert.ok(!miel.syllables.includes('mi'));
  assert.deepEqual(miel.untaughtSyllables, ['miel']);

  const elote = getDecodingRequirements('elote', sylMap);
  assert.equal(elote.decodable, true);
  assert.equal(elote.syllables[0], 'e');
  assert.ok(!elote.syllables.includes('el'));

  const puerta = getDecodingRequirements('puerta', sylMap);
  assert.equal(puerta.decodable, false);
  assert.equal(puerta.syllables[0], 'puer');
  assert.ok(!puerta.syllables.includes('pu'));

  const elefante = getDecodingRequirements('elefante', sylMap);
  assert.equal(elefante.decodable, false);
  assert.deepEqual(elefante.untaughtSyllables, ['fan']);

  const quince = getDecodingRequirements('quince', sylMap);
  assert.equal(quince.decodable, false);
  assert.equal(quince.syllables[0], 'quin');

  assert.equal(getDecodingRequirements('escuela', sylMap).decodable, false);
  assert.equal(getDecodingRequirements('plato', sylMap).decodable, true);
  assert.deepEqual(getDecodingRequirements('tren', sylMap).untaughtSyllables, ['tren']);
  assert.deepEqual(getDecodingRequirements('brazo', sylMap).untaughtSyllables, ['zo']);
  assert.equal(getDecodingRequirements('brocha', sylMap).decodable, true);
});

test('F3.13: rimas reales es-MX y auditoría exhaustiva de los 1,015 PHONOLOGICAL_EXERCISES activos', () => {
  assert.equal(getStressedSyllableIndex('camión'), 1);
  assert.equal(getStressedSyllableIndex('gato'), 0);
  assert.equal(getStressedSyllableIndex('árbol'), 0);

  assert.equal(analyzeRhyme('gato', 'pato').kind, 'consonante');
  assert.equal(analyzeRhyme('casa', 'caza').kind, 'consonante');
  assert.equal(analyzeRhyme('camión', 'león').kind, 'consonante');
  assert.equal(analyzeRhyme('mano', 'gato').kind, 'asonante');
  assert.equal(analyzeRhyme('gato', 'luna').kind, 'ninguna');
  assert.equal(analyzeRhyme('gato', 'gato').kind, 'ninguna');

  assert.equal(PHONOLOGICAL_EXERCISES.length, 1015);

  const allActive = Array.from(
    new Map([...ACTIVE_WORDS, ...ACTIVE_PRACTICE_WORDS].map((w) => [w.word.toLowerCase(), w])).values(),
  );
  const byId = new Map(allActive.map((w) => [w.id, w]));

  const initialExercises = PHONOLOGICAL_EXERCISES.filter((e) => e.id.startsWith('practice_initial_'));
  assert.equal(initialExercises.length, 368);
  for (const ex of initialExercises) {
    const promptWord = allActive.find((w) => w.word.toLowerCase() === ex.promptWord.toLowerCase())!;
    const correctWord = byId.get(ex.correctId)!;
    assert.equal(
      getInitialWrittenSyllable(promptWord.syllables),
      getInitialWrittenSyllable(correctWord.syllables),
      `Grafía inicial mixta en ${ex.id}: ${promptWord.word} vs ${correctWord.word}`,
    );
    assert.equal(
      getInitialOralSyllable(promptWord.syllables),
      getInitialOralSyllable(correctWord.syllables),
      `Sílaba oral distinta en ${ex.id}`,
    );
    const distractors = ex.options.filter((o) => o.id !== ex.correctId).map((o) => o.label);
    const check = checkAmbiguousDistractors({
      prompt: ex.promptWord,
      correct: correctWord.word,
      distractors,
      mode: 'phonological_initial_syllable',
    });
    assert.equal(check.valid, true, `${ex.id}: ${check.reason}`);
  }

  const rhymes = PHONOLOGICAL_EXERCISES.filter((e) => e.kind === 'rhyme');
  assert.equal(rhymes.length, 73);
  for (const r of rhymes) {
    const correct = r.options.find((o) => o.id === r.correctId)!;
    assert.equal(analyzeRhyme(r.promptWord, correct.label).kind, 'consonante', r.id);
    const distractors = r.options.filter((o) => o.id !== r.correctId).map((o) => o.label);
    const check = checkAmbiguousDistractors({
      prompt: r.promptWord,
      correct: correct.label,
      distractors,
      mode: 'rhyme_consonante',
    });
    assert.equal(check.valid, true, `${r.id}: ${check.reason}`);
  }

  const counts = PHONOLOGICAL_EXERCISES.filter((e) => e.kind === 'syllableCount');
  assert.equal(counts.length, 570);
  for (const c of counts) {
    assert.equal(c.correctId, String(syllabifyVerified(c.promptWord).length), c.id);
  }
});

test('F3.14: validación de escritura inicial vs ortografía estricta y detector de distractores', () => {
  const mamaTol = validateWrittenAnswer('mama', 'mamá', 'initial_tolerant');
  assert.equal(mamaTol.accepted, true);
  assert.equal(mamaTol.exactOrthography, false);
  assert.equal(mamaTol.missingAccentOnly, true);

  const mamaStrict = validateWrittenAnswer('mama', 'mamá', 'strict_orthography');
  assert.equal(mamaStrict.accepted, false);
  assert.equal(mamaStrict.missingAccentOnly, true);

  const ninoTol = validateWrittenAnswer('nino', 'niño', 'initial_tolerant');
  assert.equal(ninoTol.accepted, false);
  assert.equal(ninoTol.hasEnyeMismatch, true);

  const pinguinoTol = validateWrittenAnswer('pinguino', 'pingüino', 'initial_tolerant');
  assert.equal(pinguinoTol.accepted, false);
  assert.equal(pinguinoTol.hasDieresisMismatch, true);

  assert.equal(
    checkAmbiguousDistractors({
      prompt: 'vela',
      correct: 'venado',
      distractors: ['bebé', 'mesa'],
      mode: 'phonological_initial_syllable',
    }).valid,
    false,
  );
  assert.equal(
    checkAmbiguousDistractors({
      prompt: 'saco',
      correct: 'sapo',
      distractors: ['zapato', 'luna'],
      mode: 'written_initial_syllable',
    }).valid,
    false,
  );
  assert.equal(
    checkAmbiguousDistractors({
      prompt: 'gato',
      correct: 'pato',
      distractors: ['mano', 'sol'],
      mode: 'rhyme_consonante',
    }).valid,
    false,
  );
  assert.equal(
    checkAmbiguousDistractors({
      prompt: 'gato',
      correct: 'pato',
      distractors: ['sol', 'luna'],
      mode: 'rhyme_consonante',
    }).valid,
    true,
  );
});
