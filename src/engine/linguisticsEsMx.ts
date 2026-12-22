/**
 * Motor lingüístico centralizado para español mexicano (es-MX).
 * Módulo puro sin dependencias de src/data/* (cero referencias circulares).
 *
 * Distingue explícitamente:
 * - Ortografía estricta (grafemas, dígrafos, ñ ≠ n, ü ≠ u, b ≠ v, s ≠ c ≠ z, c ≠ q ≠ k, g ≠ j)
 * - Fonología es-MX (seseo, yeísmo, b/v homófonos, h muda, r/rr posicional, x contextual, ü pronunciada)
 * - Separación silábica real (RAE/ASALE: diptongos, triptongos, hiatos, h intervocálica, CCV/CVC/VC)
 * - Acento prosódico y rima (consonante, asonante, ninguna)
 * - Validación de escritura inicial (tilde aguda tolerada) vs ortografía estricta
 * - Detección de distractores ambiguos y cálculo de requisitos decodificables sin subcadenas
 */

export const SPANISH_DIGRAPHS = ['ch', 'll', 'rr', 'qu', 'gu'] as const;
export type SpanishDigraph = (typeof SPANISH_DIGRAPHS)[number];

export interface AlphabetLetterInfo {
  letter: string;
  lower: string;
  officialName: string;
  graphemes: string[];
  commonPhonemes: string[];
  notes: string;
}

/**
 * Las 27 letras oficiales del abecedario español (RAE/ASALE 2010).
 * CH y LL son dígrafos, no letras independientes del abecedario.
 */
export const SPANISH_ALPHABET_LETTERS: readonly AlphabetLetterInfo[] = [
  { letter: 'A', lower: 'a', officialName: 'a', graphemes: ['a', 'á'], commonPhonemes: ['a'], notes: 'Vocal abierta.' },
  { letter: 'B', lower: 'b', officialName: 'be', graphemes: ['b'], commonPhonemes: ['b'], notes: 'En es-MX suena igual que la V.' },
  { letter: 'C', lower: 'c', officialName: 'ce', graphemes: ['c', 'ch'], commonPhonemes: ['k', 's', 'tʃ'], notes: '/k/ ante a,o,u; /s/ (seseo) ante e,i; dígrafo CH = /tʃ/.' },
  { letter: 'D', lower: 'd', officialName: 'de', graphemes: ['d'], commonPhonemes: ['d'], notes: 'Consonante oclusiva/aproximante dental.' },
  { letter: 'E', lower: 'e', officialName: 'e', graphemes: ['e', 'é'], commonPhonemes: ['e'], notes: 'Vocal media anterior.' },
  { letter: 'F', lower: 'f', officialName: 'efe', graphemes: ['f'], commonPhonemes: ['f'], notes: 'Consonante fricativa labiodental.' },
  { letter: 'G', lower: 'g', officialName: 'ge', graphemes: ['g', 'gu', 'gü'], commonPhonemes: ['g', 'x'], notes: '/g/ ante a,o,u y en gu+e/i (u muda); /g+u/ en gü+e/i; /x/ ante e,i.' },
  { letter: 'H', lower: 'h', officialName: 'hache', graphemes: ['h'], commonPhonemes: [], notes: 'Muda en español fuera del dígrafo CH.' },
  { letter: 'I', lower: 'i', officialName: 'i', graphemes: ['i', 'í'], commonPhonemes: ['i'], notes: 'Vocal cerrada anterior.' },
  { letter: 'J', lower: 'j', officialName: 'jota', graphemes: ['j'], commonPhonemes: ['x'], notes: 'Suena /x/ ante cualquier vocal.' },
  { letter: 'K', lower: 'k', officialName: 'ka', graphemes: ['k'], commonPhonemes: ['k'], notes: 'Suena /k/, igual que C (a,o,u) y QU (e,i).' },
  { letter: 'L', lower: 'l', officialName: 'ele', graphemes: ['l', 'll'], commonPhonemes: ['l', 'ʝ'], notes: 'Dígrafo LL suena /ʝ/ en yeísmo mexicano.' },
  { letter: 'M', lower: 'm', officialName: 'eme', graphemes: ['m'], commonPhonemes: ['m'], notes: 'Consonante nasal bilabial.' },
  { letter: 'N', lower: 'n', officialName: 'ene', graphemes: ['n'], commonPhonemes: ['n'], notes: 'Consonante nasal alveolar (distinta de Ñ).' },
  { letter: 'Ñ', lower: 'ñ', officialName: 'eñe', graphemes: ['ñ'], commonPhonemes: ['ɲ'], notes: 'Letra independiente en español (Ñ ≠ N).' },
  { letter: 'O', lower: 'o', officialName: 'o', graphemes: ['o', 'ó'], commonPhonemes: ['o'], notes: 'Vocal media posterior.' },
  { letter: 'P', lower: 'p', officialName: 'pe', graphemes: ['p'], commonPhonemes: ['p'], notes: 'Consonante oclusiva bilabial sorda.' },
  { letter: 'Q', lower: 'q', officialName: 'cu', graphemes: ['qu'], commonPhonemes: ['k'], notes: 'En español aparece en el dígrafo QU ante e, i con u muda.' },
  { letter: 'R', lower: 'r', officialName: 'erre', graphemes: ['r', 'rr'], commonPhonemes: ['ɾ', 'r'], notes: 'Múltiple /r/ al inicio, tras n/l/s y en RR; simple /ɾ/ en el resto.' },
  { letter: 'S', lower: 's', officialName: 'ese', graphemes: ['s'], commonPhonemes: ['s'], notes: 'En es-MX comparte sonido /s/ con Z y C (e,i).' },
  { letter: 'T', lower: 't', officialName: 'te', graphemes: ['t'], commonPhonemes: ['t'], notes: 'Consonante oclusiva dental sorda.' },
  { letter: 'U', lower: 'u', officialName: 'u', graphemes: ['u', 'ú', 'ü'], commonPhonemes: ['u'], notes: 'Vocal cerrada posterior; diéresis ü indica pronunciación tras g.' },
  { letter: 'V', lower: 'v', officialName: 'uve', graphemes: ['v'], commonPhonemes: ['b'], notes: 'En es-MX suena igual que la B.' },
  { letter: 'W', lower: 'w', officialName: 'doble u', graphemes: ['w'], commonPhonemes: ['w'], notes: 'Usada en préstamos (waffle, kiwi, web).' },
  { letter: 'X', lower: 'x', officialName: 'equis', graphemes: ['x'], commonPhonemes: ['k', 's', 'x'], notes: 'Según palabra en es-MX: /ks/ (taxi), /s/ (xilófono) o /x/ (México).' },
  { letter: 'Y', lower: 'y', officialName: 'ye', graphemes: ['y'], commonPhonemes: ['ʝ', 'i'], notes: 'Consonante /ʝ/ ante vocal (yeísmo); vocal /i/ aislada o final tras vocal.' },
  { letter: 'Z', lower: 'z', officialName: 'zeta', graphemes: ['z'], commonPhonemes: ['s'], notes: 'En es-MX suena /s/ (seseo).' },
];

/** Excepciones fonológicas curadas es-MX para la letra X (clave sin tilde aguda, minúsculas). */
export const X_PHONEME_EXCEPTIONS: Readonly<Record<string, readonly string[]>> = {
  mexico: ['x'],
  mexicano: ['x'],
  mexicana: ['x'],
  mexicanos: ['x'],
  mexicanas: ['x'],
  oaxaca: ['x'],
  oaxaqueno: ['x'],
  oaxaquena: ['x'],
  xalapa: ['x'],
  texas: ['x'],
  xilofono: ['s'],
  xochimilco: ['s'],
  xenofobia: ['s'],
  taxi: ['k', 's'],
  examen: ['k', 's'],
  texto: ['k', 's'],
  exito: ['k', 's'],
  boxeo: ['k', 's'],
  oxigeno: ['k', 's'],
  saxofon: ['k', 's'],
  galaxia: ['k', 's'],
};

/** Préstamos comunes con W en vocabulario infantil mexicano. */
export const W_LOANWORD_PHONEMES: Readonly<Record<string, readonly string[]>> = {
  waffle: ['w'],
  kiwi: ['w'],
  waterpolo: ['w'],
  web: ['w'],
};

/** Excepciones verificadas de segmentación silábica RAE/ASALE. */
export const SYLLABIFICATION_EXCEPTIONS: Readonly<Record<string, readonly string[]>> = {
  subrayar: ['sub', 'ra', 'yar'],
  deshielo: ['des', 'hie', 'lo'],
  prohibir: ['prohi', 'bir'],
  ahijado: ['ahi', 'ja', 'do'],
  guion: ['guion'],
  'guión': ['guión'],
  truhan: ['tru', 'han'],
  waffle: ['wa', 'fle'],
};

const INSEPARABLE_CLUSTERS = new Set([
  'pr', 'br', 'tr', 'dr', 'cr', 'gr', 'fr',
  'pl', 'bl', 'cl', 'gl', 'fl',
]);

const STRONG_VOWELS = new Set(['a', 'e', 'o', 'á', 'é', 'ó']);
const WEAK_UNSTRESSED_VOWELS = new Set(['i', 'u', 'ü']);
const WEAK_STRESSED_VOWELS = new Set(['í', 'ú']);
const ACUTE_ACCENT_REGEX = /[áéíóúÁÉÍÓÚ]/;
const PUNCTUATION_REGEX = /[.,!?¿¡;:«»"“”()[\]{}]/g;

export interface GraphemePhonemeUnit {
  grapheme: string;
  phonemes: string[];
  note?: string;
}

export interface SyllabificationCheck {
  valid: boolean;
  reconstructedMatches: boolean;
  boundariesMatch: boolean;
  expected: string[];
}

export type RhymeKind = 'consonante' | 'asonante' | 'ninguna';

export interface RhymeAnalysis {
  kind: RhymeKind;
  stressedTailA: string;
  stressedTailB: string;
  vowelTailA: string;
  vowelTailB: string;
}

export type WritingValidationMode = 'initial_tolerant' | 'strict_orthography';

export interface WritingValidationResult {
  accepted: boolean;
  exactOrthography: boolean;
  missingAccentOnly: boolean;
  hasDieresisMismatch: boolean;
  hasEnyeMismatch: boolean;
}

export type DistractorCheckMode =
  | 'phonological_initial_phoneme'
  | 'phonological_initial_syllable'
  | 'written_initial_syllable'
  | 'rhyme_consonante'
  | 'rhyme_asonante'
  | 'written_exact'
  | 'oral_word';

export interface DistractorCheckInput {
  prompt: string;
  correct: string;
  distractors: readonly string[];
  mode: DistractorCheckMode;
  rejectAssonantInConsonantRhyme?: boolean;
  rejectOralHomophoneInWritten?: boolean;
}

export interface DistractorCheckResult {
  valid: boolean;
  ambiguousDistractors: string[];
  reason?: string;
}

export interface DecodingRequirementsResult {
  decodable: boolean;
  syllables: string[];
  requiredFamilies: string[];
  untaughtSyllables: string[];
}

/* ==================== ORTOGRAFÍA Y NORMALIZACIÓN ==================== */

/** Limpia puntuación periférica/espacios conservando NFC, tildes, ñ y ü. */
export function normalizeWrittenClean(text: string): string {
  return text
    .normalize('NFC')
    .replace(PUNCTUATION_REGEX, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Elimina únicamente la tilde aguda (\u0301).
 * Conserva SIEMPRE la virgulilla de la Ñ/ñ (\u0303) y la diéresis de la Ü/ü (\u0308).
 */
export function stripAcuteAccentOnly(text: string): string {
  return text.normalize('NFD').replace(/\u0301/g, '').normalize('NFC');
}

/**
 * Clave ortográfica de sílaba (reemplaza normalizaciones ad-hoc).
 * Conserva b≠v, s≠c≠z, c≠q≠k, g≠j, ñ≠n y ü≠u.
 */
export function getWrittenSyllableKey(syllable: string): string {
  return stripAcuteAccentOnly(normalizeWrittenClean(syllable)).toLocaleLowerCase('es-MX');
}

/** Comparación estricta de grafías; nunca aplica equivalencias fonológicas. */
export function compareWritten(
  a: string,
  b: string,
  options: { ignoreCase?: boolean; tolerateAcuteAccent?: boolean } = {},
): boolean {
  const { ignoreCase = true, tolerateAcuteAccent = false } = options;
  let left = normalizeWrittenClean(a);
  let right = normalizeWrittenClean(b);
  if (tolerateAcuteAccent) {
    left = stripAcuteAccentOnly(left);
    right = stripAcuteAccentOnly(right);
  }
  if (ignoreCase) {
    left = left.toLocaleLowerCase('es-MX');
    right = right.toLocaleLowerCase('es-MX');
  }
  return left === right;
}

function unaccentVowel(ch: string): string {
  return stripAcuteAccentOnly(ch);
}

function isVowelChar(ch: string): boolean {
  return STRONG_VOWELS.has(ch) || WEAK_UNSTRESSED_VOWELS.has(ch) || WEAK_STRESSED_VOWELS.has(ch);
}

function isPlainVowel(ch: string): boolean {
  return ['a', 'e', 'i', 'o', 'u'].includes(stripAcuteAccentOnly(ch));
}

function isFrontVowel(ch: string | undefined): boolean {
  return ch === 'e' || ch === 'i' || ch === 'é' || ch === 'í';
}

/* ==================== SILABEO VERIFICADO RAE/ASALE ==================== */

interface SylAtom {
  text: string;
  kind: 'C' | 'V' | 'H';
}

function tokenizeForSyllables(word: string): SylAtom[] {
  const chars = Array.from(word);
  const atoms: SylAtom[] = [];
  let i = 0;

  while (i < chars.length) {
    const ch = chars[i];
    const next = chars[i + 1];
    const afterNext = chars[i + 2];

    // Dígrafos indivisibles en posición de consonante
    if ((ch === 'c' && next === 'h') || (ch === 'l' && next === 'l') || (ch === 'r' && next === 'r')) {
      atoms.push({ text: ch + next, kind: 'C' });
      i += 2;
      continue;
    }
    if (ch === 'q' && next === 'u' && isFrontVowel(afterNext)) {
      atoms.push({ text: 'qu', kind: 'C' });
      i += 2;
      continue;
    }
    if (ch === 'g' && next === 'u' && isFrontVowel(afterNext)) {
      atoms.push({ text: 'gu', kind: 'C' });
      i += 2;
      continue;
    }

    if (ch === 'h') {
      atoms.push({ text: 'h', kind: 'H' });
      i += 1;
      continue;
    }

    // Y funciona como vocal en diptongo/triptongo al final de palabra o ante consonante tras vocal
    if (
      ch === 'y' &&
      i > 0 &&
      isVowelChar(chars[i - 1]) &&
      (next === undefined || !isVowelChar(next))
    ) {
      atoms.push({ text: 'y', kind: 'V' });
      i += 1;
      continue;
    }

    if (isVowelChar(ch)) {
      atoms.push({ text: ch, kind: 'V' });
      i += 1;
      continue;
    }

    atoms.push({ text: ch, kind: 'C' });
    i += 1;
  }

  return atoms;
}

function formsHiatus(v1: string, v2: string): boolean {
  const s1 = STRONG_VOWELS.has(v1);
  const s2 = STRONG_VOWELS.has(v2);
  const ws1 = WEAK_STRESSED_VOWELS.has(v1);
  const ws2 = WEAK_STRESSED_VOWELS.has(v2);

  if (s1 && s2) return true;
  if (ws1 && s2) return true;
  if (s1 && ws2) return true;
  if (unaccentVowel(v1) === unaccentVowel(v2) && !WEAK_UNSTRESSED_VOWELS.has(v1)) return true;
  if (WEAK_UNSTRESSED_VOWELS.has(v1) && WEAK_UNSTRESSED_VOWELS.has(v2) && v1 === v2) return true;
  if ((ws1 && WEAK_UNSTRESSED_VOWELS.has(v2)) || (WEAK_UNSTRESSED_VOWELS.has(v1) && ws2)) return true;
  return false;
}

/**
 * Separación silábica real conforme a reglas RAE/ASALE y excepciones verificadas.
 * Respeta dígrafos (ch, ll, rr, qu, gu), diéresis (güe/güi), h intervocálica,
 * grupos inseparables (pr, br, tr, dr, cr, gr, fr, pl, bl, cl, gl, fl),
 * diptongos, triptongos e hiatos.
 */
export function syllabifyVerified(rawWord: string): string[] {
  const clean = normalizeWrittenClean(rawWord).toLocaleLowerCase('es-MX');
  if (!clean) return [];
  const token = clean.split(' ')[0];
  if (Object.hasOwn(SYLLABIFICATION_EXCEPTIONS, token)) {
    return [...SYLLABIFICATION_EXCEPTIONS[token]];
  }

  const atoms = tokenizeForSyllables(token);
  const vowelIndices: number[] = [];
  atoms.forEach((atom, idx) => {
    if (atom.kind === 'V') vowelIndices.push(idx);
  });
  if (vowelIndices.length <= 1) return [token];

  // Determinar posiciones de corte (índice en `atoms` donde inicia la nueva sílaba)
  const breaks: number[] = [];
  for (let vi = 0; vi < vowelIndices.length - 1; vi++) {
    const startV = vowelIndices[vi];
    const endV = vowelIndices[vi + 1];
    const between = atoms.slice(startV + 1, endV);
    const hasOnlyH = between.length > 0 && between.every((a) => a.kind === 'H');

    // Vocales adyacentes (con posible h transparente en medio)
    if (between.length === 0 || hasOnlyH) {
      if (formsHiatus(atoms[startV].text, atoms[endV].text)) {
        breaks.push(hasOnlyH ? startV + 1 : endV);
      }
      continue;
    }

    // Filtrar h muda solo para evaluar grupos consonánticos si hiciera falta
    const consIndices: number[] = [];
    for (let idx = startV + 1; idx < endV; idx++) {
      consIndices.push(idx);
    }
    const cCount = consIndices.length;

    if (cCount === 1) {
      breaks.push(consIndices[0]);
    } else if (cCount === 2) {
      const a = atoms[consIndices[0]].text;
      const b = atoms[consIndices[1]].text;
      if (INSEPARABLE_CLUSTERS.has(a + b)) {
        breaks.push(consIndices[0]);
      } else {
        breaks.push(consIndices[1]);
      }
    } else if (cCount === 3) {
      const b = atoms[consIndices[1]].text;
      const c = atoms[consIndices[2]].text;
      if (INSEPARABLE_CLUSTERS.has(b + c)) {
        breaks.push(consIndices[1]);
      } else {
        breaks.push(consIndices[2]);
      }
    } else {
      breaks.push(consIndices[cCount - 2]);
    }
  }

  const syllables: string[] = [];
  let cursor = 0;
  for (const br of breaks) {
    syllables.push(atoms.slice(cursor, br).map((a) => a.text).join(''));
    cursor = br;
  }
  syllables.push(atoms.slice(cursor).map((a) => a.text).join(''));
  return syllables.filter(Boolean);
}

/** Verifica una segmentación silábica propuesta tanto en reconstrucción como en límites reales. */
export function verifySyllabification(
  word: string,
  providedSyllables: readonly string[],
): SyllabificationCheck {
  const expected = syllabifyVerified(word);
  const cleanWord = normalizeWrittenClean(word).toLocaleLowerCase('es-MX');
  const normProvided = providedSyllables.map((s) => normalizeWrittenClean(s).toLocaleLowerCase('es-MX'));
  const reconstructedMatches = normProvided.join('') === cleanWord;
  const boundariesMatch =
    normProvided.length === expected.length &&
    normProvided.every((syl, idx) => syl === expected[idx]);
  return {
    valid: reconstructedMatches && boundariesMatch,
    reconstructedMatches,
    boundariesMatch,
    expected,
  };
}

/* ==================== GRAFEMA–FONEMA Y FONOLOGÍA es-MX ==================== */

function analyzeWordGraphemePhoneme(rawWord: string): GraphemePhonemeUnit[] {
  const clean = normalizeWrittenClean(rawWord).toLocaleLowerCase('es-MX');
  if (!clean) return [];
  const xKey = stripAcuteAccentOnly(clean);
  const chars = Array.from(clean);
  const units: GraphemePhonemeUnit[] = [];
  let i = 0;

  while (i < chars.length) {
    const ch = chars[i];
    const prev = chars[i - 1];
    const next = chars[i + 1];
    const afterNext = chars[i + 2];

    if (ch === ' ') {
      i += 1;
      continue;
    }

    // Dígrafos
    if (ch === 'c' && next === 'h') {
      units.push({ grapheme: 'ch', phonemes: ['tʃ'], note: 'Dígrafo indivisible /tʃ/' });
      i += 2;
      continue;
    }
    if (ch === 'l' && next === 'l') {
      units.push({ grapheme: 'll', phonemes: ['ʝ'], note: 'Yeísmo es-MX' });
      i += 2;
      continue;
    }
    if (ch === 'r' && next === 'r') {
      units.push({ grapheme: 'rr', phonemes: ['r'], note: 'Vibrante múltiple' });
      i += 2;
      continue;
    }
    if (ch === 'q' && next === 'u' && isFrontVowel(afterNext)) {
      units.push({ grapheme: 'qu', phonemes: ['k'], note: 'U muda ante e/i' });
      i += 2;
      continue;
    }
    if (ch === 'g' && next === 'u' && isFrontVowel(afterNext)) {
      units.push({ grapheme: 'gu', phonemes: ['g'], note: 'U muda ante e/i' });
      i += 2;
      continue;
    }
    if (ch === 'g' && next === 'ü' && isFrontVowel(afterNext)) {
      units.push({ grapheme: 'gü', phonemes: ['g', 'u'], note: 'Diéresis pronunciada ante e/i' });
      i += 2;
      continue;
    }

    // Vocales
    if (isPlainVowel(ch)) {
      const base = stripAcuteAccentOnly(ch) === 'ü' ? 'u' : stripAcuteAccentOnly(ch);
      units.push({ grapheme: ch, phonemes: [base] });
      i += 1;
      continue;
    }
    if (ch === 'ü') {
      units.push({ grapheme: 'ü', phonemes: ['u'], note: 'Diéresis pronunciada' });
      i += 1;
      continue;
    }

    // Consonantes con equivalencias o reglas contextuales es-MX
    if (ch === 'b' || ch === 'v') {
      units.push({ grapheme: ch, phonemes: ['b'], note: 'B/V homófonas en es-MX' });
    } else if (ch === 's' || ch === 'z') {
      units.push({ grapheme: ch, phonemes: ['s'], note: 'Seseo es-MX' });
    } else if (ch === 'c') {
      if (isFrontVowel(next)) {
        units.push({ grapheme: 'c', phonemes: ['s'], note: 'Seseo es-MX ante e/i' });
      } else {
        units.push({ grapheme: 'c', phonemes: ['k'], note: 'C oclusiva ante a/o/u/cons' });
      }
    } else if (ch === 'k') {
      units.push({ grapheme: 'k', phonemes: ['k'], note: 'Mismo fonema que C(a/o/u) y QU(e/i)' });
    } else if (ch === 'g') {
      if (isFrontVowel(next)) {
        units.push({ grapheme: 'g', phonemes: ['x'], note: 'G fricativa ante e/i (igual que J)' });
      } else {
        units.push({ grapheme: 'g', phonemes: ['g'] });
      }
    } else if (ch === 'j') {
      units.push({ grapheme: 'j', phonemes: ['x'] });
    } else if (ch === 'h') {
      units.push({ grapheme: 'h', phonemes: [], note: 'H muda en español' });
    } else if (ch === 'ñ') {
      units.push({ grapheme: 'ñ', phonemes: ['ɲ'], note: 'Letra independiente Ñ ≠ N' });
    } else if (ch === 'y') {
      const vocalic =
        chars.length === 1 ||
        ((next === undefined || !isVowelChar(next)) && prev !== undefined && isVowelChar(prev));
      units.push({
        grapheme: 'y',
        phonemes: [vocalic ? 'i' : 'ʝ'],
        note: vocalic ? 'Y vocálica /i/' : 'Yeísmo es-MX /ʝ/',
      });
    } else if (ch === 'r') {
      const strongR = prev === undefined || prev === 'n' || prev === 'l' || prev === 's';
      units.push({
        grapheme: 'r',
        phonemes: [strongR ? 'r' : 'ɾ'],
        note: strongR ? 'Vibrante múltiple posicional' : 'Vibrante simple',
      });
    } else if (ch === 'x') {
      const exc = Object.hasOwn(X_PHONEME_EXCEPTIONS, xKey) ? X_PHONEME_EXCEPTIONS[xKey] : undefined;
      if (exc) {
        units.push({ grapheme: 'x', phonemes: [...exc], note: `Excepción es-MX (${xKey})` });
      } else if (i === 0) {
        units.push({ grapheme: 'x', phonemes: ['s'], note: 'X inicial por omisión en es-MX' });
      } else {
        units.push({ grapheme: 'x', phonemes: ['k', 's'], note: 'X intervocálica/final /ks/' });
      }
    } else if (ch === 'w') {
      const loan = Object.hasOwn(W_LOANWORD_PHONEMES, xKey) ? W_LOANWORD_PHONEMES[xKey] : undefined;
      units.push({ grapheme: 'w', phonemes: loan ? [...loan] : ['w'], note: 'Préstamo con W' });
    } else {
      units.push({ grapheme: ch, phonemes: [ch] });
    }

    i += 1;
  }

  return units;
}

/** Analiza la correspondencia grafema -> fonemas es-MX de una palabra o frase. */
export function analyzeGraphemePhoneme(text: string): GraphemePhonemeUnit[] {
  const words = normalizeWrittenClean(text).split(' ').filter(Boolean);
  return words.flatMap((w) => analyzeWordGraphemePhoneme(w));
}

/** Devuelve la secuencia de fonemas es-MX de una palabra o frase. */
export function toPhonemesEsMx(text: string): string[] {
  return analyzeGraphemePhoneme(text).flatMap((u) => u.phonemes);
}

/** Representación fonológica es-MX plana (solo para comparación auditiva, NUNCA ortográfica). */
export function toPhonologicalEsMx(text: string): string {
  return normalizeWrittenClean(text)
    .split(' ')
    .filter(Boolean)
    .map((w) => analyzeWordGraphemePhoneme(w).flatMap((u) => u.phonemes).join(''))
    .join(' ');
}

/** Compara dos palabras, sílabas o frases según su pronunciación real en español mexicano. */
export function comparePhonological(a: string, b: string): boolean {
  return toPhonologicalEsMx(a) === toPhonologicalEsMx(b);
}

/* ==================== SONIDO Y SÍLABA INICIAL ==================== */

/** Primer fonema real pronunciado en es-MX (ignora H muda; respeta CH, LL, Ñ, X contextual). */
export function getInitialPhoneme(word: string): string {
  const phonemes = toPhonemesEsMx(word);
  return phonemes[0] ?? '';
}

/** Sílaba inicial escrita real (sin coincidencia por subcadena). */
export function getInitialWrittenSyllable(
  wordOrSyllables: string | readonly string[],
  options: { preserveAccent?: boolean } = {},
): string {
  const first =
    typeof wordOrSyllables === 'string'
      ? (syllabifyVerified(wordOrSyllables)[0] ?? '')
      : (wordOrSyllables[0] ?? '');
  const clean = normalizeWrittenClean(first).toLocaleLowerCase('es-MX');
  return options.preserveAccent ? clean : stripAcuteAccentOnly(clean);
}

/**
 * Sílaba inicial oral (es-MX) calculada con contexto de palabra completa
 * (preserva excepciones de X y distingue R inicial múltiple).
 */
export function getInitialOralSyllable(wordOrSyllables: string | readonly string[]): string {
  const syllables =
    typeof wordOrSyllables === 'string'
      ? syllabifyVerified(wordOrSyllables)
      : wordOrSyllables.map((s) => normalizeWrittenClean(s).toLocaleLowerCase('es-MX'));
  const first = syllables[0] ?? '';
  if (!first) return '';
  const fullWord = syllables.join('');
  const firstLen = Array.from(first).length;
  const units = analyzeWordGraphemePhoneme(fullWord);
  let consumed = 0;
  const out: string[] = [];
  for (const unit of units) {
    if (consumed >= firstLen) break;
    out.push(...unit.phonemes);
    consumed += Array.from(unit.grapheme).length;
  }
  return out.join('');
}

/* ==================== ACENTO PROSÓDICO Y RIMAS ==================== */

/** Índice (0-based) de la sílaba tónica conforme a reglas de acentuación del español. */
export function getStressedSyllableIndex(wordOrSyllables: string | readonly string[]): number {
  const syllables =
    typeof wordOrSyllables === 'string' ? syllabifyVerified(wordOrSyllables) : [...wordOrSyllables];
  if (syllables.length <= 1) return 0;

  const explicit = syllables.findIndex((s) => ACUTE_ACCENT_REGEX.test(s));
  if (explicit >= 0) return explicit;

  const lastWord = normalizeWrittenClean(syllables[syllables.length - 1]).toLocaleLowerCase('es-MX');
  const lastChar = Array.from(lastWord).at(-1) ?? '';
  // Palabras terminadas en vocal, n o s son llanas por omisión; el resto son agudas.
  if (isPlainVowel(lastChar) || lastChar === 'n' || lastChar === 's') {
    return syllables.length - 2;
  }
  return syllables.length - 1;
}

function getStressedVowelIndexInSyllable(syllable: string): number {
  const chars = Array.from(syllable);
  const explicit = chars.findIndex((c) => ACUTE_ACCENT_REGEX.test(c));
  if (explicit >= 0) return explicit;

  const vowelPositions: number[] = [];
  chars.forEach((c, idx) => {
    if (isVowelChar(c) || (c === 'y' && idx === chars.length - 1 && idx > 0 && isVowelChar(chars[idx - 1]))) {
      vowelPositions.push(idx);
    }
  });
  if (vowelPositions.length <= 1) return vowelPositions[0] ?? 0;

  const strongPos = vowelPositions.find((p) => STRONG_VOWELS.has(chars[p]));
  if (strongPos !== undefined) return strongPos;
  // Diptongo de dos débiles (ej. ciu-dad, ui): el acento recae en la segunda
  return vowelPositions[vowelPositions.length - 1];
}

function getRhymeTails(word: string): { stressedTail: string; vowelTail: string } {
  const syllables = syllabifyVerified(word);
  if (!syllables.length) return { stressedTail: '', vowelTail: '' };

  const stressedIdx = getStressedSyllableIndex(syllables);
  const stressedSyl = syllables[stressedIdx];
  const vowelPosInSyl = getStressedVowelIndexInSyllable(stressedSyl);
  const charOffset =
    syllables.slice(0, stressedIdx).reduce((sum, s) => sum + Array.from(s).length, 0) + vowelPosInSyl;

  const fullWord = syllables.join('');
  const units = analyzeWordGraphemePhoneme(fullWord);
  let consumed = 0;
  const tailPhonemes: string[] = [];

  for (const unit of units) {
    const uLen = Array.from(unit.grapheme).length;
    if (consumed + uLen > charOffset) {
      tailPhonemes.push(...unit.phonemes);
    }
    consumed += uLen;
  }

  const stressedTail = tailPhonemes.join('');
  const vowelTail = tailPhonemes.filter((p) => /^[aeiou]$/.test(p)).join('');
  return { stressedTail, vowelTail };
}

/**
 * Analiza la rima fonológica es-MX desde la vocal tónica real.
 * Considera seseo, yeísmo, equivalencia B/V y distinción R/RR.
 */
export function analyzeRhyme(wordA: string, wordB: string): RhymeAnalysis {
  const tailsA = getRhymeTails(wordA);
  const tailsB = getRhymeTails(wordB);
  const sameWord =
    normalizeWrittenClean(wordA).toLocaleLowerCase('es-MX') ===
    normalizeWrittenClean(wordB).toLocaleLowerCase('es-MX');

  let kind: RhymeKind = 'ninguna';
  if (!sameWord && tailsA.stressedTail && tailsA.stressedTail === tailsB.stressedTail) {
    kind = 'consonante';
  } else if (!sameWord && tailsA.vowelTail && tailsA.vowelTail === tailsB.vowelTail) {
    kind = 'asonante';
  }

  return {
    kind,
    stressedTailA: tailsA.stressedTail,
    stressedTailB: tailsB.stressedTail,
    vowelTailA: tailsA.vowelTail,
    vowelTailB: tailsB.vowelTail,
  };
}

/* ==================== VALIDACIÓN DE ESCRITURA ==================== */

/**
 * Valida una respuesta escrita diferenciando escritura inicial tolerante vs ortografía estricta.
 * - Rechaza SIEMPRE confusión Ñ/N y Ü/U en ambos modos.
 * - En 'initial_tolerant' acepta omisión de tilde aguda (áéíóú) y reporta missingAccentOnly.
 */
export function validateWrittenAnswer(
  actual: string,
  expected: string,
  mode: WritingValidationMode = 'initial_tolerant',
): WritingValidationResult {
  const left = normalizeWrittenClean(actual).toLocaleUpperCase('es-MX');
  const right = normalizeWrittenClean(expected).toLocaleUpperCase('es-MX');

  const exactOrthography = left === right;
  const noAcuteLeft = stripAcuteAccentOnly(left);
  const noAcuteRight = stripAcuteAccentOnly(right);
  const matchesWithoutAcute = noAcuteLeft === noAcuteRight;

  const stripEnye = (s: string) => s.normalize('NFD').replace(/\u0303/g, '').normalize('NFC');
  const stripDieresis = (s: string) => s.normalize('NFD').replace(/\u0308/g, '').normalize('NFC');

  const hasEnyeMismatch = !matchesWithoutAcute && stripEnye(noAcuteLeft) === stripEnye(noAcuteRight);
  const hasDieresisMismatch =
    !matchesWithoutAcute && stripDieresis(noAcuteLeft) === stripDieresis(noAcuteRight);
  const missingAccentOnly = !exactOrthography && matchesWithoutAcute;

  const accepted =
    mode === 'strict_orthography' ? exactOrthography : exactOrthography || missingAccentOnly;

  return {
    accepted,
    exactOrthography,
    missingAccentOnly,
    hasDieresisMismatch,
    hasEnyeMismatch,
  };
}

/* ==================== DISTRACTORES Y DECODIFICABILIDAD ==================== */

/**
 * Detecta distractores ambiguos según el objetivo educativo real del ejercicio.
 * Evita falsos errores por equivalencias fonéticas es-MX o rimas asonantes.
 */
export function checkAmbiguousDistractors(input: DistractorCheckInput): DistractorCheckResult {
  const {
    prompt,
    correct,
    distractors,
    mode,
    rejectAssonantInConsonantRhyme = true,
    rejectOralHomophoneInWritten = true,
  } = input;

  const ambiguous: string[] = [];

  for (const distractor of distractors) {
    if (mode === 'phonological_initial_phoneme') {
      if (getInitialPhoneme(distractor) === getInitialPhoneme(prompt)) {
        ambiguous.push(distractor);
      }
    } else if (mode === 'phonological_initial_syllable') {
      if (getInitialOralSyllable(distractor) === getInitialOralSyllable(prompt)) {
        ambiguous.push(distractor);
      }
    } else if (mode === 'written_initial_syllable') {
      const sameWritten =
        getInitialWrittenSyllable(distractor) === getInitialWrittenSyllable(prompt);
      const sameOral =
        rejectOralHomophoneInWritten &&
        getInitialOralSyllable(distractor) === getInitialOralSyllable(prompt);
      if (sameWritten || sameOral) {
        ambiguous.push(distractor);
      }
    } else if (mode === 'rhyme_consonante') {
      const rhyme = analyzeRhyme(prompt, distractor).kind;
      if (rhyme === 'consonante' || (rejectAssonantInConsonantRhyme && rhyme === 'asonante')) {
        ambiguous.push(distractor);
      }
    } else if (mode === 'rhyme_asonante') {
      if (analyzeRhyme(prompt, distractor).kind !== 'ninguna') {
        ambiguous.push(distractor);
      }
    } else if (mode === 'written_exact') {
      if (compareWritten(distractor, correct, { tolerateAcuteAccent: false })) {
        ambiguous.push(distractor);
      }
    } else if (mode === 'oral_word') {
      if (comparePhonological(distractor, correct)) {
        ambiguous.push(distractor);
      }
    }
  }

  return {
    valid: ambiguous.length === 0,
    ambiguousDistractors: ambiguous,
    reason:
      ambiguous.length > 0
        ? `Distractor(es) ambiguo(s) en modo ${mode}: ${ambiguous.join(', ')}`
        : undefined,
  };
}

/**
 * Calcula los requisitos reales de decodificación de una palabra u oración
 * únicamente por sílabas completas verificadas (nunca subcadenas).
 */
export function getDecodingRequirements(
  wordOrSentence: string,
  taughtSyllableToFamily: Readonly<Record<string, string>>,
): DecodingRequirementsResult {
  const words = normalizeWrittenClean(wordOrSentence).split(' ').filter(Boolean);
  const syllables: string[] = [];
  const required = new Set<string>();
  const untaught = new Set<string>();

  for (const word of words) {
    for (const syl of syllabifyVerified(word)) {
      const key = getWrittenSyllableKey(syl);
      syllables.push(key);
      if (/^[aeiou]$/.test(key)) continue;
      if (Object.hasOwn(taughtSyllableToFamily, key)) {
        required.add(taughtSyllableToFamily[key]);
      } else {
        untaught.add(key);
      }
    }
  }

  return {
    decodable: untaught.size === 0,
    syllables,
    requiredFamilies: [...required],
    untaughtSyllables: [...untaught],
  };
}
