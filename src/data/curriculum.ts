import { ConcreteDifficulty } from '../types/lea';
import { EXPANDED_WORDS } from './vocabularyExpansion';
import { PRACTICE_DECODABLE_WORDS, PRACTICE_WORDS, ACTIVE_PRACTICE_WORDS } from './practiceVocabulary';
import { isPhraseActiveForChild, isWordActiveForChild } from './vocabularyPolicy';
import { buildPracticePhonology } from './practicePhonology';
import { EXPANDED_SENTENCES, EXPANDED_SENTENCE_SYLLABLES } from './sentenceExpansion';
import { getWrittenSyllableKey } from '../engine/linguisticsEsMx';
import {
  verifyPhraseDecoding,
  type PhraseDecodingVerification,
} from './curriculumProgression';

export {
  CURRICULUM_SKILLS,
  SYLLABLE_FAMILY_METADATA,
  UNTAPPED_ORTHOGRAPHIC_AND_COMPLEX_GROUPS,
  type ReadingModality,
  type PhraseDecodingVerification,
} from './curriculumProgression';

export type AlphabetSoundKind =
  | 'vocal'
  | 'consonante_unico'
  | 'consonante_multiple'
  | 'muda'
  | 'equivalente_es_mx';

export interface AlphabetEntry {
  letter: string;
  lower: string;
  key: string; // matches abc_<key>.mp3 and sel_<key>.mp3
  word: string;
  phonemeHint: string;
  officialName: string;
  soundKind: AlphabetSoundKind;
  phonemesEsMx: readonly string[];
  orthographicNote?: string;
  additionalExamplesEsMx?: readonly string[];
  preferredSpellingEsMx?: string;
  audioReviewFlag?:
    | 'revisar_fase8_oxitona_yoyo'
    | 'revisar_fase8_nandu_frecuencia'
    | 'revisar_fase8_waffle_prestamo';
  pendingAudioClipsFase8?: readonly string[];
  artKey: string;
  clipAbc: string;
  clipSelect: string;
  tier: ConcreteDifficulty;
}

export interface SyllableEntry {
  syllable: string;
  family: string;
  word: string;
  artKey: string;
  clipFile?: string; // exists for all 35 original CV syllables
  tier: ConcreteDifficulty;
}

export interface WordEntry {
  id: string;
  word: string;
  syllables: string[];
  requiredFamilies: string[]; // strict pedagogical prerequisite: only taught consonant families
  artKey: string;
  clipFile?: string;
  tier: ConcreteDifficulty;
}

export interface PhonologicalEntry {
  id: string;
  kind: 'rhyme' | 'initialSound' | 'syllableCount';
  promptWord: string;
  promptArt: string;
  promptSpoken: string;
  correctId: string;
  options: { id: string; label: string; artKey?: string; spoken: string }[];
  tier: ConcreteDifficulty;
}

export interface DecodablePhraseEntry {
  id: string;
  phrase: string;
  words: string[];
  requiredFamilies: string[];
  questionPrompt: string;
  correctArt: string;
  correctLabel: string;
  distractors: { label: string; artKey: string }[];
  tier: ConcreteDifficulty;
}

export const SPANISH_NUMBERS: Record<number, string> = {
  0: 'cero', 1: 'uno', 2: 'dos', 3: 'tres', 4: 'cuatro', 5: 'cinco',
  6: 'seis', 7: 'siete', 8: 'ocho', 9: 'nueve', 10: 'diez',
  11: 'once', 12: 'doce', 13: 'trece', 14: 'catorce', 15: 'quince',
  16: 'dieciséis', 17: 'diecisiete', 18: 'dieciocho', 19: 'diecinueve', 20: 'veinte',
  21: 'veintiuno', 22: 'veintidós', 23: 'veintitrés', 24: 'veinticuatro', 25: 'veinticinco',
  26: 'veintiséis', 27: 'veintisiete', 28: 'veintiocho', 29: 'veintinueve', 30: 'treinta',
  40: 'cuarenta', 50: 'cincuenta', 60: 'sesenta', 70: 'setenta', 80: 'ochenta', 90: 'noventa', 100: 'cien',
};

export function numberToSpanish(n: number): string {
  if (SPANISH_NUMBERS[n]) return SPANISH_NUMBERS[n];
  if (n > 30 && n < 100) {
    const tens = Math.floor(n / 10) * 10;
    const units = n % 10;
    return `${SPANISH_NUMBERS[tens]} y ${SPANISH_NUMBERS[units]}`;
  }
  return String(n);
}

export function numberClip(n: number): string | undefined {
  return Number.isInteger(n) && n >= 0 && n <= 100 ? `num_${n}.mp3` : undefined;
}

export const RECORDED_SUM_PAIRS = new Set([
  '1_1', '1_2', '2_2', '2_3', '3_3', '1_4', '4_3', '3_4', '2_5', '5_3', '4_5', '5_5',
]);

export function sumClip(a: number, b: number): string | undefined {
  const key = `${a}_${b}`;
  return RECORDED_SUM_PAIRS.has(key) ? `sum_${key}.mp3` : undefined;
}

export const ALPHABET: AlphabetEntry[] = [
  { letter: 'A', lower: 'a', key: 'a', word: 'Abeja', officialName: 'a', soundKind: 'vocal', phonemesEsMx: ['/a/'], phonemeHint: 'se llama a y suena /a/, como en abeja', artKey: 'abeja', clipAbc: 'abc_a.mp3', clipSelect: 'sel_a.mp3', tier: 1 },
  { letter: 'B', lower: 'b', key: 'b', word: 'Ballena', officialName: 'be', soundKind: 'equivalente_es_mx', phonemesEsMx: ['/b/'], phonemeHint: 'se llama be y suena /b/, como en ballena (igual que V al hablar)', orthographicNote: 'En español mexicano B y V representan el mismo sonido /b/. Distinguir su escritura solo con apoyo visual y contexto.', artKey: 'ballena', clipAbc: 'abc_b.mp3', clipSelect: 'sel_b.mp3', tier: 2 },
  { letter: 'C', lower: 'c', key: 'c', word: 'Casa', officialName: 'ce', soundKind: 'consonante_multiple', phonemesEsMx: ['/k/', '/s/'], phonemeHint: 'se llama ce; suena /k/ con a, o, u (casa) y /s/ con e, i (cielo)', orthographicNote: 'Tiene dos sonidos en México: /k/ en ca, co, cu (como Q/K) y /s/ en ce, ci por seseo (como S/Z).', additionalExamplesEsMx: ['casa', 'copa', 'cuna', 'cielo', 'cebolla'], artKey: 'casa', clipAbc: 'abc_c.mp3', clipSelect: 'sel_c.mp3', tier: 2 },
  { letter: 'D', lower: 'd', key: 'd', word: 'Delfín', officialName: 'de', soundKind: 'consonante_unico', phonemesEsMx: ['/d/'], phonemeHint: 'se llama de y suena /d/, como en delfín', artKey: 'delfin', clipAbc: 'abc_d.mp3', clipSelect: 'sel_d.mp3', tier: 2 },
  { letter: 'E', lower: 'e', key: 'e', word: 'Elefante', officialName: 'e', soundKind: 'vocal', phonemesEsMx: ['/e/'], phonemeHint: 'se llama e y suena /e/, como en elefante', artKey: 'elefante', clipAbc: 'abc_e.mp3', clipSelect: 'sel_e.mp3', tier: 1 },
  { letter: 'F', lower: 'f', key: 'f', word: 'Flor', officialName: 'efe', soundKind: 'consonante_unico', phonemesEsMx: ['/f/'], phonemeHint: 'se llama efe y suena /f/, como en flor', artKey: 'flor', clipAbc: 'abc_f.mp3', clipSelect: 'sel_f.mp3', tier: 2 },
  { letter: 'G', lower: 'g', key: 'g', word: 'Gato', officialName: 'ge', soundKind: 'consonante_multiple', phonemesEsMx: ['/g/', '/x/'], phonemeHint: 'se llama ge; suena /g/ en gato, gota, gusano, gue, gui y /x/ en ge, gi', orthographicNote: 'En gue/gui la u es muda (guitarra); en güe/güi lleva diéresis y sí suena (pingüino). En ge/gi suena /x/ como J.', additionalExamplesEsMx: ['gato', 'guitarra', 'pingüino', 'gelatina'], artKey: 'gato', clipAbc: 'abc_g.mp3', clipSelect: 'sel_g.mp3', tier: 3 },
  { letter: 'H', lower: 'h', key: 'h', word: 'Helado', officialName: 'hache', soundKind: 'muda', phonemesEsMx: [], phonemeHint: 'se llama hache y en español es muda; en helado suena la e', orthographicNote: 'No tiene sonido propio salvo cuando forma el dígrafo CH (/tʃ/). En ejercicios orales se compara con la vocal siguiente.', additionalExamplesEsMx: ['helado', 'huevo', 'hoja', 'hola'], artKey: 'helado', clipAbc: 'abc_h.mp3', clipSelect: 'sel_h.mp3', tier: 4 },
  { letter: 'I', lower: 'i', key: 'i', word: 'Iguana', officialName: 'i', soundKind: 'vocal', phonemesEsMx: ['/i/'], phonemeHint: 'se llama i y suena /i/, como en iguana', artKey: 'iguana', clipAbc: 'abc_i.mp3', clipSelect: 'sel_i.mp3', tier: 1 },
  { letter: 'J', lower: 'j', key: 'j', word: 'Jirafa', officialName: 'jota', soundKind: 'equivalente_es_mx', phonemesEsMx: ['/x/'], phonemeHint: 'se llama jota y suena /x/, como en jirafa', orthographicNote: 'Suena /x/ igual que GE y GI; distinguir su escritura solo con apoyo visual.', artKey: 'jirafa', clipAbc: 'abc_j.mp3', clipSelect: 'sel_j.mp3', tier: 3 },
  { letter: 'K', lower: 'k', key: 'k', word: 'Koala', officialName: 'ka', soundKind: 'equivalente_es_mx', phonemesEsMx: ['/k/'], phonemeHint: 'se llama ka y suena /k/, como en koala', orthographicNote: 'Comparte el sonido /k/ con C (ca/co/cu) y QU (que/qui). Aparece sobre todo en préstamos.', additionalExamplesEsMx: ['koala', 'kiwi', 'kilo'], artKey: 'koala', clipAbc: 'abc_k.mp3', clipSelect: 'sel_k.mp3', tier: 5 },
  { letter: 'L', lower: 'l', key: 'l', word: 'León', officialName: 'ele', soundKind: 'consonante_unico', phonemesEsMx: ['/l/'], phonemeHint: 'se llama ele y suena /l/, como en león', orthographicNote: 'Cuando aparecen dos juntas (LL), forman un dígrafo con sonido /ʝ/ en México.', artKey: 'leon', clipAbc: 'abc_l.mp3', clipSelect: 'sel_l.mp3', tier: 1 },
  { letter: 'M', lower: 'm', key: 'm', word: 'Mono', officialName: 'eme', soundKind: 'consonante_unico', phonemesEsMx: ['/m/'], phonemeHint: 'se llama eme y suena /m/, como en mono', artKey: 'mono', clipAbc: 'abc_m.mp3', clipSelect: 'sel_m.mp3', tier: 1 },
  { letter: 'N', lower: 'n', key: 'n', word: 'Naranja', officialName: 'ene', soundKind: 'consonante_unico', phonemesEsMx: ['/n/'], phonemeHint: 'se llama ene y suena /n/, como en naranja', artKey: 'naranja', clipAbc: 'abc_n.mp3', clipSelect: 'sel_n.mp3', tier: 2 },
  { letter: 'Ñ', lower: 'ñ', key: 'nn', word: 'Ñandú', officialName: 'eñe', soundKind: 'consonante_unico', phonemesEsMx: ['/ɲ/'], phonemeHint: 'se llama eñe y suena /ɲ/, como en piña, niña o ñandú', orthographicNote: 'Letra propia del español (Ñ ≠ N). En México es más común en medio de palabras cotidianas.', additionalExamplesEsMx: ['piña', 'niña', 'moño', 'ñu'], audioReviewFlag: 'revisar_fase8_nandu_frecuencia', pendingAudioClipsFase8: ['abc_nn.mp3', 'sel_nn.mp3'], artKey: 'nandu', clipAbc: 'abc_nn.mp3', clipSelect: 'sel_nn.mp3', tier: 4 },
  { letter: 'O', lower: 'o', key: 'o', word: 'Oso', officialName: 'o', soundKind: 'vocal', phonemesEsMx: ['/o/'], phonemeHint: 'se llama o y suena /o/, como en oso', artKey: 'oso', clipAbc: 'abc_o.mp3', clipSelect: 'sel_o.mp3', tier: 1 },
  { letter: 'P', lower: 'p', key: 'p', word: 'Perro', officialName: 'pe', soundKind: 'consonante_unico', phonemesEsMx: ['/p/'], phonemeHint: 'se llama pe y suena /p/, como en perro', artKey: 'perro', clipAbc: 'abc_p.mp3', clipSelect: 'sel_p.mp3', tier: 1 },
  { letter: 'Q', lower: 'q', key: 'q', word: 'Queso', officialName: 'cu', soundKind: 'equivalente_es_mx', phonemesEsMx: ['/k/'], phonemeHint: 'se llama cu; va siempre con u muda en que, qui y suena /k/, como en queso', orthographicNote: 'No se escribe sola: forma el dígrafo QU delante de e o i. Comparte sonido /k/ con C (ca/co/cu) y K.', additionalExamplesEsMx: ['queso', 'quince', 'quimono'], artKey: 'queso', clipAbc: 'abc_q.mp3', clipSelect: 'sel_q.mp3', tier: 4 },
  { letter: 'R', lower: 'r', key: 'r', word: 'Ratón', officialName: 'erre', soundKind: 'consonante_multiple', phonemesEsMx: ['/r/', '/ɾ/'], phonemeHint: 'se llama erre; suena fuerte (/r/) al inicio (ratón) y suave (/ɾ/) entre vocales (pera)', orthographicNote: 'Entre vocales, el sonido fuerte se escribe con el dígrafo RR (perro, carro).', additionalExamplesEsMx: ['ratón', 'pera', 'perro', 'enredo'], artKey: 'raton', clipAbc: 'abc_r.mp3', clipSelect: 'sel_r.mp3', tier: 3 },
  { letter: 'S', lower: 's', key: 's', word: 'Sol', officialName: 'ese', soundKind: 'equivalente_es_mx', phonemesEsMx: ['/s/'], phonemeHint: 'se llama ese y suena /s/, como en sol', orthographicNote: 'Por seseo mexicano suena igual que Z y CE/CI. No inventar distinción artificial al hablar.', artKey: 'sol', clipAbc: 'abc_s.mp3', clipSelect: 'sel_s.mp3', tier: 1 },
  { letter: 'T', lower: 't', key: 't', word: 'Tigre', officialName: 'te', soundKind: 'consonante_unico', phonemesEsMx: ['/t/'], phonemeHint: 'se llama te y suena /t/, como en tigre', artKey: 'tigre', clipAbc: 'abc_t.mp3', clipSelect: 'sel_t.mp3', tier: 2 },
  { letter: 'U', lower: 'u', key: 'u', word: 'Uva', officialName: 'u', soundKind: 'vocal', phonemesEsMx: ['/u/'], phonemeHint: 'se llama u y suena /u/, como en uva', orthographicNote: 'Es muda en que/qui y gue/gui; con diéresis (ü) sí se pronuncia en güe/güi (pingüino).', artKey: 'uva', clipAbc: 'abc_u.mp3', clipSelect: 'sel_u.mp3', tier: 1 },
  { letter: 'V', lower: 'v', key: 'v', word: 'Vaca', officialName: 'uve', soundKind: 'equivalente_es_mx', phonemesEsMx: ['/b/'], phonemeHint: 'se llama uve y suena /b/, igual que B, como en vaca', orthographicNote: 'En español mexicano V y B representan el mismo sonido /b/. Distinguir su escritura solo con apoyo visual.', artKey: 'vaca', clipAbc: 'abc_v.mp3', clipSelect: 'sel_v.mp3', tier: 3 },
  { letter: 'W', lower: 'w', key: 'w', word: 'Waffle', officialName: 'doble u', soundKind: 'equivalente_es_mx', phonemesEsMx: ['/w/', '/gw/', '/b/'], phonemeHint: 'se llama doble u y en préstamos cotidianos como waffle suena /w/ o /gw/', orthographicNote: 'Usada casi exclusivamente en préstamos lingüísticos. Se conserva "Waffle" mientras abc_w.mp3 esté vigente.', additionalExamplesEsMx: ['waffle', 'kiwi', 'wifi'], audioReviewFlag: 'revisar_fase8_waffle_prestamo', pendingAudioClipsFase8: ['abc_w.mp3', 'sel_w.mp3'], artKey: 'waffle', clipAbc: 'abc_w.mp3', clipSelect: 'sel_w.mp3', tier: 5 },
  { letter: 'X', lower: 'x', key: 'x', word: 'Xilófono', officialName: 'equis', soundKind: 'consonante_multiple', phonemesEsMx: ['/s/', '/ks/', '/x/'], phonemeHint: 'se llama equis; suena /s/ en xilófono, /ks/ en taxi y /x/ en México', orthographicNote: 'Conserva la grafía histórica en nombres mexicanos como México (/x/), además de /ks/ intervocálica y /s/ inicial.', additionalExamplesEsMx: ['xilófono', 'taxi', 'México'], artKey: 'xilofono', clipAbc: 'abc_x.mp3', clipSelect: 'sel_x.mp3', tier: 5 },
  { letter: 'Y', lower: 'y', key: 'y', word: 'Yoyó', preferredSpellingEsMx: 'Yoyo', officialName: 'ye', soundKind: 'consonante_multiple', phonemesEsMx: ['/ʝ/', '/i/'], phonemeHint: 'se llama ye; suena /ʝ/ antes de vocal (yoyo, yema) e /i/ al final o sola (rey, y)', orthographicNote: 'En México hay yeísmo: LL y Y consonántica comparten sonido /ʝ/. Grafía preferida es-MX: "Yoyo" (sin tilde); texto visible sincronizado con MP3 hasta Fase 8.', additionalExamplesEsMx: ['yoyo', 'yema', 'rey'], audioReviewFlag: 'revisar_fase8_oxitona_yoyo', pendingAudioClipsFase8: ['abc_y.mp3', 'sel_y.mp3', 'extra_79f90c81.mp3', 'extra_1ace3d02.mp3', 'phono_practice_count_oral_yoyo.mp3'], artKey: 'yoyo', clipAbc: 'abc_y.mp3', clipSelect: 'sel_y.mp3', tier: 4 },
  { letter: 'Z', lower: 'z', key: 'z', word: 'Zapato', officialName: 'zeta', soundKind: 'equivalente_es_mx', phonemesEsMx: ['/s/'], phonemeHint: 'se llama zeta y en México suena /s/, igual que S, como en zapato', orthographicNote: 'Por seseo mexicano suena /s/ igual que S y CE/CI. No enseñar distinción artificial solo por oído.', artKey: 'zapato', clipAbc: 'abc_z.mp3', clipSelect: 'sel_z.mp3', tier: 4 },
];

export const VOWELS = ALPHABET.filter((a) => ['A', 'E', 'I', 'O', 'U'].includes(a.letter));

export const SYLLABLE_FAMILIES: Record<string, SyllableEntry[]> = {
  // Stage 1: Original 7 core families — 100% backed by real extracted natural Spanish MP3s
  M: [
    { syllable: 'ma', family: 'M', word: 'mano', artKey: 'mano', clipFile: 'sil_ma.mp3', tier: 1 },
    { syllable: 'me', family: 'M', word: 'melón', artKey: 'melon', clipFile: 'sil_me.mp3', tier: 1 },
    { syllable: 'mi', family: 'M', word: 'mimo', artKey: 'mimo', clipFile: 'sil_mi.mp3', tier: 1 },
    { syllable: 'mo', family: 'M', word: 'mono', artKey: 'mono', clipFile: 'sil_mo.mp3', tier: 1 },
    { syllable: 'mu', family: 'M', word: 'muñeca', artKey: 'muneca', clipFile: 'sil_mu.mp3', tier: 1 },
  ],
  P: [
    { syllable: 'pa', family: 'P', word: 'papá', artKey: 'papa', clipFile: 'sil_pa.mp3', tier: 1 },
    { syllable: 'pe', family: 'P', word: 'perro', artKey: 'perro', clipFile: 'sil_pe.mp3', tier: 1 },
    { syllable: 'pi', family: 'P', word: 'piña', artKey: 'pina', clipFile: 'sil_pi.mp3', tier: 1 },
    { syllable: 'po', family: 'P', word: 'pollo', artKey: 'pollo', clipFile: 'sil_po.mp3', tier: 1 },
    { syllable: 'pu', family: 'P', word: 'puma', artKey: 'puma', clipFile: 'sil_pu.mp3', tier: 1 },
  ],
  S: [
    { syllable: 'sa', family: 'S', word: 'sapo', artKey: 'sapo', clipFile: 'sil_sa.mp3', tier: 1 },
    { syllable: 'se', family: 'S', word: 'seda', artKey: 'seda', clipFile: 'sil_se.mp3', tier: 1 },
    { syllable: 'si', family: 'S', word: 'silla', artKey: 'silla', clipFile: 'sil_si.mp3', tier: 1 },
    { syllable: 'so', family: 'S', word: 'sopa', artKey: 'sopa', clipFile: 'sil_so.mp3', tier: 1 },
    { syllable: 'su', family: 'S', word: 'sudadera', artKey: 'sudadera', clipFile: 'sil_su.mp3', tier: 1 },
  ],
  L: [
    { syllable: 'la', family: 'L', word: 'lápiz', artKey: 'lapiz', clipFile: 'sil_la.mp3', tier: 2 },
    { syllable: 'le', family: 'L', word: 'león', artKey: 'leon', clipFile: 'sil_le.mp3', tier: 2 },
    { syllable: 'li', family: 'L', word: 'limón', artKey: 'limon', clipFile: 'sil_li.mp3', tier: 2 },
    { syllable: 'lo', family: 'L', word: 'lobo', artKey: 'lobo', clipFile: 'sil_lo.mp3', tier: 2 },
    { syllable: 'lu', family: 'L', word: 'luna', artKey: 'luna', clipFile: 'sil_lu.mp3', tier: 2 },
  ],
  T: [
    { syllable: 'ta', family: 'T', word: 'taco', artKey: 'taco', clipFile: 'sil_ta.mp3', tier: 2 },
    { syllable: 'te', family: 'T', word: 'tela', artKey: 'tela', clipFile: 'sil_te.mp3', tier: 2 },
    { syllable: 'ti', family: 'T', word: 'tigre', artKey: 'tigre', clipFile: 'sil_ti.mp3', tier: 2 },
    { syllable: 'to', family: 'T', word: 'tomate', artKey: 'tomate', clipFile: 'sil_to.mp3', tier: 2 },
    { syllable: 'tu', family: 'T', word: 'tulipán', artKey: 'tulipan', clipFile: 'sil_tu.mp3', tier: 2 },
  ],
  N: [
    { syllable: 'na', family: 'N', word: 'naranja', artKey: 'naranja', clipFile: 'sil_na.mp3', tier: 2 },
    { syllable: 'ne', family: 'N', word: 'nene', artKey: 'nene', clipFile: 'sil_ne.mp3', tier: 2 },
    { syllable: 'ni', family: 'N', word: 'nido', artKey: 'nido', clipFile: 'sil_ni.mp3', tier: 2 },
    { syllable: 'no', family: 'N', word: 'nota', artKey: 'nota', clipFile: 'sil_no.mp3', tier: 2 },
    { syllable: 'nu', family: 'N', word: 'nube', artKey: 'nube', clipFile: 'sil_nu.mp3', tier: 2 },
  ],
  D: [
    { syllable: 'da', family: 'D', word: 'dado', artKey: 'dado', clipFile: 'sil_da.mp3', tier: 2 },
    { syllable: 'de', family: 'D', word: 'dedo', artKey: 'dedo', clipFile: 'sil_de.mp3', tier: 2 },
    { syllable: 'di', family: 'D', word: 'dinosaurio', artKey: 'dino', clipFile: 'sil_di.mp3', tier: 2 },
    { syllable: 'do', family: 'D', word: 'dona', artKey: 'dona', clipFile: 'sil_do.mp3', tier: 2 },
    { syllable: 'du', family: 'D', word: 'ducha', artKey: 'ducha', clipFile: 'sil_du.mp3', tier: 2 },
  ],

  // Stage 2: Expanded everyday Latin American Spanish families — 100% exact artKey match
  F: [
    { syllable: 'fa', family: 'F', word: 'faro', artKey: 'faro', tier: 3 },
    { syllable: 'fe', family: 'F', word: 'feria', artKey: 'feria', tier: 3 },
    { syllable: 'fi', family: 'F', word: 'ficha', artKey: 'ficha', tier: 3 },
    { syllable: 'fo', family: 'F', word: 'foca', artKey: 'foca', tier: 3 },
    { syllable: 'fu', family: 'F', word: 'fuga', artKey: 'fuga', tier: 3 },
  ],
  B: [
    { syllable: 'ba', family: 'B', word: 'ballena', artKey: 'ballena', tier: 3 },
    { syllable: 'be', family: 'B', word: 'bebé', artKey: 'bebe_vocab', tier: 3 },
    { syllable: 'bi', family: 'B', word: 'bici', artKey: 'bici', tier: 3 },
    { syllable: 'bo', family: 'B', word: 'bota', artKey: 'bota', tier: 3 },
    { syllable: 'bu', family: 'B', word: 'búho', artKey: 'buho', tier: 3 },
  ],
  V: [
    { syllable: 'va', family: 'V', word: 'vaca', artKey: 'vaca', tier: 3 },
    { syllable: 've', family: 'V', word: 'vela', artKey: 'vela', tier: 3 },
    { syllable: 'vi', family: 'V', word: 'víbora', artKey: 'vibora', tier: 3 },
    { syllable: 'vo', family: 'V', word: 'volante', artKey: 'volante', tier: 3 },
    { syllable: 'vu', family: 'V', word: 'válvula', artKey: 'válvula', tier: 3 },
  ],
  R: [
    { syllable: 'ra', family: 'R', word: 'rana', artKey: 'rana', tier: 3 },
    { syllable: 're', family: 'R', word: 'reloj', artKey: 'reloj', tier: 3 },
    { syllable: 'ri', family: 'R', word: 'río', artKey: 'rio_vocab', tier: 3 },
    { syllable: 'ro', family: 'R', word: 'rosa', artKey: 'rosa', tier: 3 },
    { syllable: 'ru', family: 'R', word: 'ruta', artKey: 'ruta', tier: 3 },
  ],
  J: [
    { syllable: 'ja', family: 'J', word: 'jarra', artKey: 'jarra', tier: 3 },
    { syllable: 'je', family: 'J', word: 'jefe', artKey: 'jefe', tier: 3 },
    { syllable: 'ji', family: 'J', word: 'jirafa', artKey: 'jirafa', tier: 3 },
    { syllable: 'jo', family: 'J', word: 'joya', artKey: 'joya', tier: 3 },
    { syllable: 'ju', family: 'J', word: 'jugo', artKey: 'jugo', tier: 3 },
  ],
  Ñ: [
    { syllable: 'ña', family: 'Ñ', word: 'piña', artKey: 'pina', clipFile: 'sil_nna.mp3', tier: 4 },
    { syllable: 'ñe', family: 'Ñ', word: 'muñeca', artKey: 'muneca', clipFile: 'sil_nne.mp3', tier: 4 },
    { syllable: 'ñi', family: 'Ñ', word: 'niñita', artKey: 'ninita_vocab', clipFile: 'sil_nni.mp3', tier: 4 },
    { syllable: 'ño', family: 'Ñ', word: 'moño', artKey: 'mono_lazo', clipFile: 'sil_nno.mp3', tier: 4 },
    { syllable: 'ñu', family: 'Ñ', word: 'ñu', artKey: 'nu_animal', clipFile: 'sil_nnu.mp3', tier: 4 },
  ],
  CH: [
    { syllable: 'cha', family: 'CH', word: 'chaleco', artKey: 'chaleco', tier: 4 },
    { syllable: 'che', family: 'CH', word: 'chelo', artKey: 'chelo', tier: 4 },
    { syllable: 'chi', family: 'CH', word: 'chico', artKey: 'chico', tier: 4 },
    { syllable: 'cho', family: 'CH', word: 'chocolate', artKey: 'chocolate', tier: 4 },
    { syllable: 'chu', family: 'CH', word: 'churro', artKey: 'churro', tier: 4 },
  ],

  // Stage 3: Orthographic families C/QU & G/GU
  C: [
    { syllable: 'ca', family: 'C', word: 'casa', artKey: 'casa', tier: 4 },
    { syllable: 'co', family: 'C', word: 'copa', artKey: 'copa', tier: 4 },
    { syllable: 'cu', family: 'C', word: 'cuna', artKey: 'cuna', tier: 4 },
    { syllable: 'que', family: 'C', word: 'queso', artKey: 'queso', tier: 4 },
    { syllable: 'qui', family: 'C', word: 'quimono', artKey: 'quimono', tier: 4 },
  ],
  G: [
    { syllable: 'ga', family: 'G', word: 'gato', artKey: 'gato', tier: 4 },
    { syllable: 'go', family: 'G', word: 'gota', artKey: 'gota', tier: 4 },
    { syllable: 'gu', family: 'G', word: 'gusano', artKey: 'gusano', tier: 4 },
    { syllable: 'gue', family: 'G', word: 'juguete', artKey: 'juguete', tier: 4 },
    { syllable: 'gui', family: 'G', word: 'guitarra', artKey: 'guitarra', tier: 4 },
  ],

  // Stage 4: Inverse & closed syllables
  INV: [
    { syllable: 'al', family: 'INV', word: 'almohada', artKey: 'almohada', tier: 4 },
    { syllable: 'el', family: 'INV', word: 'elfo', artKey: 'elfo', tier: 4 },
    { syllable: 'es', family: 'INV', word: 'estrella', artKey: 'estrella', tier: 4 },
    { syllable: 'en', family: 'INV', word: 'ensalada', artKey: 'ensalada', tier: 4 },
    { syllable: 'un', family: 'INV', word: 'ungüento', artKey: 'unguento', tier: 4 },
  ],

  // Stage 5: Complex consonant clusters (trabadas)
  PL: [
    { syllable: 'pla', family: 'PL', word: 'plato', artKey: 'plato', tier: 5 },
    { syllable: 'ple', family: 'PL', word: 'cumple', artKey: 'cumple', tier: 5 },
    { syllable: 'pli', family: 'PL', word: 'aplica', artKey: 'aplica', tier: 5 },
    { syllable: 'plo', family: 'PL', word: 'diploma', artKey: 'diploma', tier: 5 },
    { syllable: 'plu', family: 'PL', word: 'pluma', artKey: 'pluma', tier: 5 },
  ],
  TR: [
    { syllable: 'tra', family: 'TR', word: 'traje', artKey: 'traje', tier: 5 },
    { syllable: 'tre', family: 'TR', word: 'trébol', artKey: 'trebol', tier: 5 },
    { syllable: 'tri', family: 'TR', word: 'trigo', artKey: 'trigo', tier: 5 },
    { syllable: 'tro', family: 'TR', word: 'trono', artKey: 'trono', tier: 5 },
    { syllable: 'tru', family: 'TR', word: 'truco', artKey: 'truco', tier: 5 },
  ],
  BR: [
    { syllable: 'bra', family: 'BR', word: 'brazo', artKey: 'brazo', tier: 5 },
    { syllable: 'bre', family: 'BR', word: 'brecha', artKey: 'brecha', tier: 5 },
    { syllable: 'bri', family: 'BR', word: 'brillo', artKey: 'brillo', tier: 5 },
    { syllable: 'bro', family: 'BR', word: 'brocha', artKey: 'brocha', tier: 5 },
    { syllable: 'bru', family: 'BR', word: 'brújula', artKey: 'brujula', tier: 5 },
  ],
};

export const CORE_FAMILY_KEYS = ['M', 'P', 'S', 'L', 'T', 'N', 'D'] as const;
export const EXPANDED_FAMILY_KEYS = ['F', 'B', 'V', 'R', 'J', 'Ñ', 'CH', 'C', 'G', 'INV', 'PL', 'TR', 'BR'] as const;
export const ALL_SYLLABLES: SyllableEntry[] = Object.values(SYLLABLE_FAMILIES).flat();
export const CORE_SYLLABLES: SyllableEntry[] = CORE_FAMILY_KEYS.flatMap((k) => SYLLABLE_FAMILIES[k]);
export const SYLLABLE_MAP: Record<string, SyllableEntry> = Object.fromEntries(
  ALL_SYLLABLES.map((s) => [s.syllable, s]),
);

/**
 * Stable vocabulary catalog, including legacy oral-only words. Guided reading uses DECODABLE_WORDS.
 */
export const WORDS: WordEntry[] = [
  // Only M + vowels
  { id: 'mama', word: 'MAMÁ', syllables: ['ma', 'má'], requiredFamilies: ['M'], artKey: 'mama', tier: 1 },
  { id: 'mimo', word: 'MIMO', syllables: ['mi', 'mo'], requiredFamilies: ['M'], artKey: 'mimo', tier: 1 },
  { id: 'ama', word: 'AMA', syllables: ['a', 'ma'], requiredFamilies: ['M'], artKey: 'corazon', tier: 1 },

  // M + P
  { id: 'papa', word: 'PAPÁ', syllables: ['pa', 'pá'], requiredFamilies: ['P'], artKey: 'papa', tier: 1 },
  { id: 'mapa', word: 'MAPA', syllables: ['ma', 'pa'], requiredFamilies: ['M', 'P'], artKey: 'mapa', clipFile: 'word_mapa.mp3', tier: 1 },
  { id: 'puma', word: 'PUMA', syllables: ['pu', 'ma'], requiredFamilies: ['M', 'P'], artKey: 'puma', tier: 1 },
  { id: 'pipa', word: 'PIPA', syllables: ['pi', 'pa'], requiredFamilies: ['P'], artKey: 'pipa', tier: 1 },
  { id: 'pomo', word: 'POMO', syllables: ['po', 'mo'], requiredFamilies: ['M', 'P'], artKey: 'pomo', tier: 1 },

  // M + P + S
  { id: 'mesa', word: 'MESA', syllables: ['me', 'sa'], requiredFamilies: ['M', 'S'], artKey: 'mesa', clipFile: 'word_mesa.mp3', tier: 1 },
  { id: 'sapo', word: 'SAPO', syllables: ['sa', 'po'], requiredFamilies: ['S', 'P'], artKey: 'sapo', clipFile: 'word_sapo.mp3', tier: 1 },
  { id: 'sopa', word: 'SOPA', syllables: ['so', 'pa'], requiredFamilies: ['S', 'P'], artKey: 'sopa', clipFile: 'word_sopa.mp3', tier: 1 },
  { id: 'masa', word: 'MASA', syllables: ['ma', 'sa'], requiredFamilies: ['M', 'S'], artKey: 'masa', tier: 1 },
  { id: 'peso', word: 'PESO', syllables: ['pe', 'so'], requiredFamilies: ['P', 'S'], artKey: 'peso', tier: 1 },
  { id: 'suma', word: 'SUMA', syllables: ['su', 'ma'], requiredFamilies: ['S', 'M'], artKey: 'sumas', tier: 1 },
  { id: 'oso', word: 'OSO', syllables: ['o', 'so'], requiredFamilies: ['S'], artKey: 'oso', tier: 1 },
  { id: 'piso', word: 'PISO', syllables: ['pi', 'so'], requiredFamilies: ['P', 'S'], artKey: 'piso', tier: 1 },

  // + L
  { id: 'pala', word: 'PALA', syllables: ['pa', 'la'], requiredFamilies: ['P', 'L'], artKey: 'pala', tier: 2 },
  { id: 'loma', word: 'LOMA', syllables: ['lo', 'ma'], requiredFamilies: ['L', 'M'], artKey: 'loma', tier: 2 },
  { id: 'sala', word: 'SALA', syllables: ['sa', 'la'], requiredFamilies: ['S', 'L'], artKey: 'sala', tier: 2 },
  { id: 'pelo', word: 'PELO', syllables: ['pe', 'lo'], requiredFamilies: ['P', 'L'], artKey: 'pelo', tier: 2 },
  { id: 'lupa', word: 'LUPA', syllables: ['lu', 'pa'], requiredFamilies: ['L', 'P'], artKey: 'lupa', tier: 2 },
  { id: 'lima', word: 'LIMA', syllables: ['li', 'ma'], requiredFamilies: ['L', 'M'], artKey: 'lima', tier: 2 },
  { id: 'mula', word: 'MULA', syllables: ['mu', 'la'], requiredFamilies: ['M', 'L'], artKey: 'mula', tier: 2 },
  { id: 'paloma', word: 'PALOMA', syllables: ['pa', 'lo', 'ma'], requiredFamilies: ['P', 'L', 'M'], artKey: 'paloma', tier: 2 },

  // + T
  { id: 'pato', word: 'PATO', syllables: ['pa', 'to'], requiredFamilies: ['P', 'T'], artKey: 'pato', clipFile: 'word_pato.mp3', tier: 2 },
  { id: 'tomate', word: 'TOMATE', syllables: ['to', 'ma', 'te'], requiredFamilies: ['T', 'M'], artKey: 'tomate', clipFile: 'word_tomate.mp3', tier: 2 },
  { id: 'pelota', word: 'PELOTA', syllables: ['pe', 'lo', 'ta'], requiredFamilies: ['P', 'L', 'T'], artKey: 'pelota', clipFile: 'word_pelota.mp3', tier: 2 },
  { id: 'maleta', word: 'MALETA', syllables: ['ma', 'le', 'ta'], requiredFamilies: ['M', 'L', 'T'], artKey: 'maleta', tier: 2 },
  { id: 'lata', word: 'LATA', syllables: ['la', 'ta'], requiredFamilies: ['L', 'T'], artKey: 'lata', tier: 2 },
  { id: 'tela', word: 'TELA', syllables: ['te', 'la'], requiredFamilies: ['T', 'L'], artKey: 'tela', tier: 2 },
  { id: 'moto', word: 'MOTO', syllables: ['mo', 'to'], requiredFamilies: ['M', 'T'], artKey: 'moto', tier: 2 },
  { id: 'tapa', word: 'TAPA', syllables: ['ta', 'pa'], requiredFamilies: ['T', 'P'], artKey: 'tapa', tier: 2 },

  // + N
  { id: 'luna', word: 'LUNA', syllables: ['lu', 'na'], requiredFamilies: ['L', 'N'], artKey: 'luna', clipFile: 'word_luna.mp3', tier: 2 },
  { id: 'mono', word: 'MONO', syllables: ['mo', 'no'], requiredFamilies: ['M', 'N'], artKey: 'mono', clipFile: 'word_mono.mp3', tier: 2 },
  { id: 'mano', word: 'MANO', syllables: ['ma', 'no'], requiredFamilies: ['M', 'N'], artKey: 'mano', tier: 2 },
  { id: 'nene', word: 'NENE', syllables: ['ne', 'ne'], requiredFamilies: ['N'], artKey: 'nene', tier: 2 },
  { id: 'nota', word: 'NOTA', syllables: ['no', 'ta'], requiredFamilies: ['N', 'T'], artKey: 'nota', tier: 2 },
  { id: 'pepino', word: 'PEPINO', syllables: ['pe', 'pi', 'no'], requiredFamilies: ['P', 'N'], artKey: 'pepino', tier: 3 },
  { id: 'tuna', word: 'TUNA', syllables: ['tu', 'na'], requiredFamilies: ['T', 'N'], artKey: 'tuna', tier: 2 },
  { id: 'lana', word: 'LANA', syllables: ['la', 'na'], requiredFamilies: ['L', 'N'], artKey: 'lana', tier: 2 },

  // + D
  { id: 'dedo', word: 'DEDO', syllables: ['de', 'do'], requiredFamilies: ['D'], artKey: 'dedo', clipFile: 'word_dedo.mp3', tier: 2 },
  { id: 'dado', word: 'DADO', syllables: ['da', 'do'], requiredFamilies: ['D'], artKey: 'dado', tier: 2 },
  { id: 'nido', word: 'NIDO', syllables: ['ni', 'do'], requiredFamilies: ['N', 'D'], artKey: 'nido', tier: 2 },
  { id: 'dona', word: 'DONA', syllables: ['do', 'na'], requiredFamilies: ['D', 'N'], artKey: 'dona', tier: 2 },
  { id: 'dama', word: 'DAMA', syllables: ['da', 'ma'], requiredFamilies: ['D', 'M'], artKey: 'dama', tier: 2 },
  { id: 'nudo', word: 'NUDO', syllables: ['nu', 'do'], requiredFamilies: ['N', 'D'], artKey: 'nudo', tier: 3 },
  { id: 'moneda', word: 'MONEDA', syllables: ['mo', 'ne', 'da'], requiredFamilies: ['M', 'N', 'D'], artKey: 'moneda', tier: 3 },
  { id: 'saludo', word: 'SALUDO', syllables: ['sa', 'lu', 'do'], requiredFamilies: ['S', 'L', 'D'], artKey: 'saludo', tier: 3 },

  // Stage 3+: F, B, V, R, C, G, Ñ, clusters
  { id: 'nube', word: 'NUBE', syllables: ['nu', 'be'], requiredFamilies: ['N', 'B'], artKey: 'nube', tier: 3 },
  { id: 'casa', word: 'CASA', syllables: ['ca', 'sa'], requiredFamilies: ['C', 'S'], artKey: 'casa', tier: 3 },
  { id: 'gato', word: 'GATO', syllables: ['ga', 'to'], requiredFamilies: ['G', 'T'], artKey: 'gato', tier: 3 },
  { id: 'foca', word: 'FOCA', syllables: ['fo', 'ca'], requiredFamilies: ['F', 'C'], artKey: 'foca', tier: 3 },
  { id: 'faro', word: 'FARO', syllables: ['fa', 'ro'], requiredFamilies: ['F', 'R'], artKey: 'faro', tier: 3 },
  { id: 'vaca', word: 'VACA', syllables: ['va', 'ca'], requiredFamilies: ['V', 'C'], artKey: 'vaca', tier: 3 },
  { id: 'pina', word: 'PIÑA', syllables: ['pi', 'ña'], requiredFamilies: ['P', 'Ñ'], artKey: 'pina', tier: 4 },
  { id: 'banana', word: 'BANANA', syllables: ['ba', 'na', 'na'], requiredFamilies: ['B', 'N'], artKey: 'banana', tier: 4 },
  { id: 'corona', word: 'CORONA', syllables: ['co', 'ro', 'na'], requiredFamilies: ['C', 'R', 'N'], artKey: 'corona', tier: 4 },
  { id: 'sirena', word: 'SIRENA', syllables: ['si', 're', 'na'], requiredFamilies: ['S', 'R', 'N'], artKey: 'sirena', tier: 4 },
  { id: 'plato', word: 'PLATO', syllables: ['pla', 'to'], requiredFamilies: ['PL', 'T'], artKey: 'plato', tier: 5 },
  { id: 'mariposa', word: 'MARIPOSA', syllables: ['ma', 'ri', 'po', 'sa'], requiredFamilies: ['M', 'R', 'P', 'S'], artKey: 'mariposa', tier: 5 },
  { id: 'elefante', word: 'ELEFANTE', syllables: ['e', 'le', 'fan', 'te'], requiredFamilies: ['L', 'F', 'N', 'T'], artKey: 'elefante', tier: 5 },

  // Additional illustrated vocabulary; existing IDs and assets preserved.
  { id: 'ola', word: 'OLA', syllables: ["o","la"], requiredFamilies: ["L"], artKey: 'ola', tier: 1 },
  { id: 'taco', word: 'TACO', syllables: ["ta","co"], requiredFamilies: ["T","C"], artKey: 'taco', tier: 3 },
  { id: 'gota', word: 'GOTA', syllables: ["go","ta"], requiredFamilies: ["G","T"], artKey: 'gota', tier: 3 },
  { id: 'copa', word: 'COPA', syllables: ["co","pa"], requiredFamilies: ["C","P"], artKey: 'copa', tier: 3 },
  { id: 'cuna', word: 'CUNA', syllables: ["cu","na"], requiredFamilies: ["C","N"], artKey: 'cuna', tier: 3 },
  { id: 'bota', word: 'BOTA', syllables: ["bo","ta"], requiredFamilies: ["B","T"], artKey: 'bota', tier: 3 },
  { id: 'lobo', word: 'LOBO', syllables: ["lo","bo"], requiredFamilies: ["L","B"], artKey: 'lobo', tier: 3 },
  { id: 'uva', word: 'UVA', syllables: ["u","va"], requiredFamilies: ["V"], artKey: 'uva', tier: 3 },
  { id: 'rana', word: 'RANA', syllables: ["ra","na"], requiredFamilies: ["R","N"], artKey: 'rana', tier: 4 },
  { id: 'jirafa', word: 'JIRAFA', syllables: ["ji","ra","fa"], requiredFamilies: ["J","R","F"], artKey: 'jirafa', tier: 4 },
  { id: 'abeja', word: 'ABEJA', syllables: ["a","be","ja"], requiredFamilies: ["B","J"], artKey: 'abeja', tier: 4 },
  { id: 'gusano', word: 'GUSANO', syllables: ["gu","sa","no"], requiredFamilies: ["G","S","N"], artKey: 'gusano', tier: 4 },
  { id: 'elote', word: 'ELOTE', syllables: ["e","lo","te"], requiredFamilies: ["L","T"], artKey: 'elote', tier: 2 },
  { id: 'queso', word: 'QUESO', syllables: ["que","so"], requiredFamilies: ["C","S"], artKey: 'queso', tier: 3 },
  { id: 'jugo', word: 'JUGO', syllables: ["ju","go"], requiredFamilies: ["J","G"], artKey: 'jugo', tier: 4 },
  { id: 'ducha', word: 'DUCHA', syllables: ["du","cha"], requiredFamilies: ["D","CH"], artKey: 'ducha', tier: 4 },
  { id: 'muneca', word: 'MUÑECA', syllables: ["mu","ñe","ca"], requiredFamilies: ["M","Ñ","C"], artKey: 'muneca', tier: 4 },
  { id: 'pluma', word: 'PLUMA', syllables: ["plu","ma"], requiredFamilies: ["PL","M"], artKey: 'pluma', tier: 5 },
  { id: 'brocha', word: 'BROCHA', syllables: ["bro","cha"], requiredFamilies: ["BR","CH"], artKey: 'brocha', tier: 5 },
  { id: 'chocolate', word: 'CHOCOLATE', syllables: ["cho","co","la","te"], requiredFamilies: ["CH","C","L","T"], artKey: 'chocolate', tier: 5 },
  ...EXPANDED_WORDS,
  ...PRACTICE_DECODABLE_WORDS,
];

/** Mapa canónico de sílabas escritas enseñadas -> familia curricular (100 sílabas, 20 familias). */
export const TAUGHT_SYLLABLE_TO_FAMILY: Readonly<Record<string, string>> = Object.fromEntries(
  Object.entries(SYLLABLE_MAP).map(([syl, entry]) => [getWrittenSyllableKey(syl), entry.family]),
);

/** The existing ELEFANTE entry is preserved for oral exercises and historic IDs;
 * FAN is not in the 100 taught syllables. Never require it in guided decoding. */
export const DECODABLE_WORDS = WORDS.filter((w) =>
  w.syllables.every((raw) => {
    const s = getWrittenSyllableKey(raw);
    return /^[aeiou]$/.test(s) || Object.hasOwn(TAUGHT_SYLLABLE_TO_FAMILY, s);
  }),
);
/** Active child-facing vocabulary (es-MX policy), excluding retired/relegated/substituted legacy IDs. */
export const ACTIVE_WORDS: WordEntry[] = WORDS.filter((w) => isWordActiveForChild(w.id));
export const ACTIVE_DECODABLE_WORDS: WordEntry[] = DECODABLE_WORDS.filter((w) => isWordActiveForChild(w.id));
export function getWordsForFamilies(allowedFamilies: string[]): WordEntry[] {
  const allowed = new Set(allowedFamilies);
  const exact = ACTIVE_DECODABLE_WORDS.filter((w) => w.requiredFamilies.every((f) => allowed.has(f)));
  return exact;
}

/**
 * Conciencia fonológica (§8.1): Rimas, sonido inicial y segmentación silábica oral.
 */
export const PHONOLOGICAL_EXERCISES: PhonologicalEntry[] = [
  {
    id: 'rhyme_gato',
    kind: 'rhyme',
    promptWord: 'Gato',
    promptArt: 'gato',
    promptSpoken: '¿Qué dibujo rima con gato?',
    correctId: 'pato',
    options: [
      { id: 'pato', label: 'Pato', artKey: 'pato', spoken: 'pato' },
      { id: 'luna', label: 'Luna', artKey: 'luna', spoken: 'luna' },
      { id: 'sol', label: 'Sol', artKey: 'sol', spoken: 'sol' },
    ],
    tier: 1,
  },
  {
    id: 'rhyme_luna',
    kind: 'rhyme',
    promptWord: 'Luna',
    promptArt: 'luna',
    promptSpoken: '¿Qué dibujo rima con luna?',
    correctId: 'tuna',
    options: [
      { id: 'tuna', label: 'Tuna', artKey: 'tuna', spoken: 'tuna' },
      { id: 'mesa', label: 'Mesa', artKey: 'mesa', spoken: 'mesa' },
      { id: 'dado', label: 'Dado', artKey: 'dado', spoken: 'dado' },
    ],
    tier: 1,
  },
  {
    id: 'rhyme_mano',
    kind: 'rhyme',
    promptWord: 'Mano',
    promptArt: 'mano',
    promptSpoken: '¿Qué dibujo rima con mano?',
    correctId: 'gusano',
    options: [
      { id: 'gusano', label: 'Gusano', artKey: 'gusano', spoken: 'gusano' },
      { id: 'flor', label: 'Flor', artKey: 'flor', spoken: 'flor' },
      { id: 'vaca', label: 'Vaca', artKey: 'vaca', spoken: 'vaca' },
    ],
    tier: 1,
  },
  {
    id: 'rhyme_sopa',
    kind: 'rhyme',
    promptWord: 'Sopa',
    promptArt: 'sopa',
    promptSpoken: '¿Qué dibujo rima con sopa?',
    correctId: 'copa',
    options: [
      { id: 'copa', label: 'Copa', artKey: 'copa', spoken: 'copa' },
      { id: 'oso', label: 'Oso', artKey: 'oso', spoken: 'oso' },
      { id: 'perro', label: 'Perro', artKey: 'perro', spoken: 'perro' },
    ],
    tier: 1,
  },
  {
    id: 'rhyme_pala',
    kind: 'rhyme',
    promptWord: 'Pala',
    promptArt: 'pala',
    promptSpoken: '¿Qué dibujo rima con pala?',
    correctId: 'sala',
    options: [
      { id: 'sala', label: 'Sala', artKey: 'sala', spoken: 'sala' },
      { id: 'tigre', label: 'Tigre', artKey: 'tigre', spoken: 'tigre' },
      { id: 'uva', label: 'Uva', artKey: 'uva', spoken: 'uva' },
    ],
    tier: 2,
  },
  {
    id: 'phoneme_m',
    kind: 'initialSound',
    promptWord: 'Mono',
    promptArt: 'mono',
    promptSpoken: '¿Qué dibujo empieza con el mismo sonido que mono?',
    correctId: 'mesa',
    options: [
      { id: 'mesa', label: 'Mesa', artKey: 'mesa', spoken: 'mesa' },
      { id: 'sapo', label: 'Sapo', artKey: 'sapo', spoken: 'sapo' },
      { id: 'luna', label: 'Luna', artKey: 'luna', spoken: 'luna' },
    ],
    tier: 1,
  },
  {
    id: 'phoneme_s',
    kind: 'initialSound',
    promptWord: 'Sol',
    promptArt: 'sol',
    promptSpoken: '¿Qué dibujo empieza con el mismo sonido que sol?',
    correctId: 'sapo',
    options: [
      { id: 'sapo', label: 'Sapo', artKey: 'sapo', spoken: 'sapo' },
      { id: 'pato', label: 'Pato', artKey: 'pato', spoken: 'pato' },
      { id: 'dado', label: 'Dado', artKey: 'dado', spoken: 'dado' },
    ],
    tier: 1,
  },
  {
    id: 'phoneme_p',
    kind: 'initialSound',
    promptWord: 'Perro',
    promptArt: 'perro',
    promptSpoken: '¿Qué dibujo empieza con el mismo sonido que perro?',
    correctId: 'pelota',
    options: [
      { id: 'pelota', label: 'Pelota', artKey: 'pelota', spoken: 'pelota' },
      { id: 'mono', label: 'Mono', artKey: 'mono', spoken: 'mono' },
      { id: 'nube', label: 'Nube', artKey: 'nube', spoken: 'nube' },
    ],
    tier: 1,
  },
  {
    id: 'phoneme_l',
    kind: 'initialSound',
    promptWord: 'León',
    promptArt: 'leon',
    promptSpoken: '¿Qué dibujo empieza con el mismo sonido que león?',
    correctId: 'luna',
    options: [
      { id: 'luna', label: 'Luna', artKey: 'luna', spoken: 'luna' },
      { id: 'tomate', label: 'Tomate', artKey: 'tomate', spoken: 'tomate' },
      { id: 'casa', label: 'Casa', artKey: 'casa', spoken: 'casa' },
    ],
    tier: 2,
  },
  {
    id: 'sylcount_sol',
    kind: 'syllableCount',
    promptWord: 'Sol',
    promptArt: 'sol',
    promptSpoken: '¿Cuántas sílabas tiene la palabra sol?',
    correctId: '1',
    options: [
      { id: '1', label: '1', spoken: 'una sílaba' },
      { id: '2', label: '2', spoken: 'dos sílabas' },
      { id: '3', label: '3', spoken: 'tres sílabas' },
    ],
    tier: 2,
  },
  {
    id: 'sylcount_mesa',
    kind: 'syllableCount',
    promptWord: 'Mesa',
    promptArt: 'mesa',
    promptSpoken: '¿Cuántas sílabas tiene la palabra mesa?',
    correctId: '2',
    options: [
      { id: '1', label: '1', spoken: 'una sílaba' },
      { id: '2', label: '2', spoken: 'dos sílabas' },
      { id: '3', label: '3', spoken: 'tres sílabas' },
    ],
    tier: 2,
  },
  {
    id: 'sylcount_tomate',
    kind: 'syllableCount',
    promptWord: 'Tomate',
    promptArt: 'tomate',
    promptSpoken: '¿Cuántas sílabas tiene la palabra tomate?',
    correctId: '3',
    options: [
      { id: '2', label: '2', spoken: 'dos sílabas' },
      { id: '3', label: '3', spoken: 'tres sílabas' },
      { id: '4', label: '4', spoken: 'cuatro sílabas' },
    ],
    tier: 3,
  },
  {
    id: 'sylcount_mariposa',
    kind: 'syllableCount',
    promptWord: 'Mariposa',
    promptArt: 'mariposa',
    promptSpoken: '¿Cuántas sílabas tiene la palabra mariposa?',
    correctId: '4',
    options: [
      { id: '2', label: '2', spoken: 'dos sílabas' },
      { id: '3', label: '3', spoken: 'tres sílabas' },
      { id: '4', label: '4', spoken: 'cuatro sílabas' },
    ],
    tier: 4,
  },
  ...buildPracticePhonology(ACTIVE_WORDS, ACTIVE_PRACTICE_WORDS),
];

export const DECODABLE_PHRASES: DecodablePhraseEntry[] = [
  // Tier 1: M, P, S
  {
    id: 'phrase_mi_mama',
    phrase: 'Mi mamá me ama.',
    words: ['Mi', 'mamá', 'me', 'ama.'],
    requiredFamilies: ['M'],
    questionPrompt: '¿Quién me ama en esta frase?',
    correctArt: 'mama',
    correctLabel: 'Mi mamá',
    distractors: [
      { label: 'Un dado', artKey: 'dado' },
      { label: 'Un sol', artKey: 'sol' },
    ],
    tier: 1,
  },
  {
    id: 'phrase_papa_mapa',
    phrase: 'Papá mira el mapa.',
    words: ['Papá', 'mira', 'el', 'mapa.'],
    requiredFamilies: ['P', 'M', 'R', 'INV'],
    questionPrompt: '¿Qué mira papá?',
    correctArt: 'mapa',
    correctLabel: 'El mapa',
    distractors: [
      { label: 'Un puma', artKey: 'puma' },
      { label: 'Una mesa', artKey: 'mesa' },
    ],
    tier: 1,
  },
  {
    id: 'phrase_puma_salta',
    phrase: 'El puma pisa la loma.',
    words: ['El', 'puma', 'pisa', 'la', 'loma.'],
    requiredFamilies: ['INV', 'P', 'M', 'S', 'L'],
    questionPrompt: '¿Qué animal camina por la loma?',
    correctArt: 'puma',
    correctLabel: 'El puma',
    distractors: [
      { label: 'Un pato', artKey: 'pato' },
      { label: 'Un gato', artKey: 'gato' },
    ],
    tier: 1,
  },
  {
    id: 'phrase_mi_mesa',
    phrase: 'Esa es mi mesa.',
    words: ['Esa', 'es', 'mi', 'mesa.'],
    requiredFamilies: ['S', 'INV', 'M'],
    questionPrompt: '¿De qué mueble habla la frase?',
    correctArt: 'mesa',
    correctLabel: 'La mesa',
    distractors: [
      { label: 'Una pala', artKey: 'pala' },
      { label: 'Un sol', artKey: 'sol' },
    ],
    tier: 1,
  },
  {
    id: 'phrase_sol_sale',
    phrase: 'El sol sale hoy.',
    words: ['El', 'sol', 'sale', 'hoy.'],
    requiredFamilies: ['INV', 'S', 'L'],
    questionPrompt: '¿Qué brilla en el cielo?',
    correctArt: 'sol',
    correctLabel: 'El sol',
    distractors: [
      { label: 'La luna', artKey: 'luna' },
      { label: 'Una nube', artKey: 'nube' },
    ],
    tier: 1,
  },
  {
    id: 'phrase_memo_suma',
    phrase: 'Memo suma muy bien.',
    words: ['Memo', 'suma', 'muy', 'bien.'],
    requiredFamilies: ['M', 'S'],
    questionPrompt: '¿Qué está haciendo Memo?',
    correctArt: 'sumas',
    correctLabel: 'Una suma',
    distractors: [
      { label: 'Una sopa', artKey: 'sopa' },
      { label: 'Un sapo', artKey: 'sapo' },
    ],
    tier: 1,
  },

  // Tier 2: M, P, S, L, T, N
  {
    id: 'phrase_sopa_mesa',
    phrase: 'La sopa está en la mesa.',
    words: ['La', 'sopa', 'está', 'en', 'la', 'mesa.'],
    requiredFamilies: ['L', 'S', 'P', 'INV', 'T', 'M'],
    questionPrompt: '¿Qué comida está en la mesa?',
    correctArt: 'sopa',
    correctLabel: 'La sopa',
    distractors: [
      { label: 'Un pato', artKey: 'pato' },
      { label: 'La luna', artKey: 'luna' },
    ],
    tier: 2,
  },
  {
    id: 'phrase_sapo_salta',
    phrase: 'El sapo ve la luna.',
    words: ['El', 'sapo', 've', 'la', 'luna.'],
    requiredFamilies: ['INV', 'S', 'P', 'V', 'L', 'N'],
    questionPrompt: '¿Qué está mirando el sapo en el cielo?',
    correctArt: 'luna',
    correctLabel: 'La luna',
    distractors: [
      { label: 'Un tomate', artKey: 'tomate' },
      { label: 'Un mapa', artKey: 'mapa' },
    ],
    tier: 2,
  },
  {
    id: 'phrase_pala_suelo',
    phrase: 'Pepe usa su pala.',
    words: ['Pepe', 'usa', 'su', 'pala.'],
    requiredFamilies: ['P', 'S', 'L'],
    questionPrompt: '¿Qué herramienta usa Pepe?',
    correctArt: 'pala',
    correctLabel: 'Su pala',
    distractors: [
      { label: 'Una lupa', artKey: 'lupa' },
      { label: 'Una moto', artKey: 'moto' },
    ],
    tier: 2,
  },
  {
    id: 'phrase_lupa_mira',
    phrase: 'Lola mira con su lupa.',
    words: ['Lola', 'mira', 'con', 'su', 'lupa.'],
    requiredFamilies: ['L', 'M', 'R', 'S', 'P'],
    questionPrompt: '¿Con qué mira Lola de cerca?',
    correctArt: 'lupa',
    correctLabel: 'Su lupa',
    distractors: [
      { label: 'Una lata', artKey: 'lata' },
      { label: 'Una pelota', artKey: 'pelota' },
    ],
    tier: 2,
  },
  {
    id: 'phrase_tomate_rojo',
    phrase: 'Ese tomate es muy rico.',
    words: ['Ese', 'tomate', 'es', 'muy', 'rico.'],
    requiredFamilies: ['S', 'T', 'M', 'INV', 'R', 'C'],
    questionPrompt: '¿Qué alimento es muy rico?',
    correctArt: 'tomate',
    correctLabel: 'El tomate',
    distractors: [
      { label: 'Una lima', artKey: 'lima' },
      { label: 'Un melón', artKey: 'melon' },
    ],
    tier: 2,
  },
  {
    id: 'phrase_pato_nada',
    phrase: 'El pato nada en el lago.',
    words: ['El', 'pato', 'nada', 'en', 'el', 'lago.'],
    requiredFamilies: ['INV', 'P', 'T', 'N', 'D', 'L', 'G'],
    questionPrompt: '¿Qué animal está nadando?',
    correctArt: 'pato',
    correctLabel: 'El pato',
    distractors: [
      { label: 'Un mono', artKey: 'mono' },
      { label: 'Un sapo', artKey: 'sapo' },
    ],
    tier: 2,
  },
  {
    id: 'phrase_moto_rapida',
    phrase: 'Tito pasea en moto.',
    words: ['Tito', 'pasea', 'en', 'moto.'],
    requiredFamilies: ['T', 'P', 'S', 'INV', 'M'],
    questionPrompt: '¿En qué pasea Tito?',
    correctArt: 'moto',
    correctLabel: 'En moto',
    distractors: [
      { label: 'En tren', artKey: 'tren' },
      { label: 'En bici', artKey: 'bici' },
    ],
    tier: 2,
  },
  {
    id: 'phrase_mano_limpia',
    phrase: 'Lavo mi mano con agua.',
    words: ['Lavo', 'mi', 'mano', 'con', 'agua.'],
    requiredFamilies: ['L', 'V', 'M', 'N'],
    questionPrompt: '¿Qué parte del cuerpo se lava?',
    correctArt: 'mano',
    correctLabel: 'La mano',
    distractors: [
      { label: 'Un dedo', artKey: 'dedo' },
      { label: 'Una luna', artKey: 'luna' },
    ],
    tier: 2,
  },

  // Tier 3: + D, F, B, V, C
  {
    id: 'phrase_pato_pelota',
    phrase: 'El pato tiene una pelota.',
    words: ['El', 'pato', 'tiene', 'una', 'pelota.'],
    requiredFamilies: ['INV', 'P', 'T', 'N', 'L'],
    questionPrompt: '¿Qué juguete tiene el pato?',
    correctArt: 'pelota',
    correctLabel: 'Una pelota',
    distractors: [
      { label: 'Una maleta', artKey: 'maleta' },
      { label: 'Un dado', artKey: 'dado' },
    ],
    tier: 3,
  },
  {
    id: 'phrase_mono_mapa',
    phrase: 'El mono toma su mapa.',
    words: ['El', 'mono', 'toma', 'su', 'mapa.'],
    requiredFamilies: ['INV', 'M', 'N', 'T', 'S', 'P'],
    questionPrompt: '¿Qué objeto toma el mono?',
    correctArt: 'mapa',
    correctLabel: 'Su mapa',
    distractors: [
      { label: 'Un melón', artKey: 'melon' },
      { label: 'Una dona', artKey: 'dona' },
    ],
    tier: 3,
  },
  {
    id: 'phrase_dado_mesa',
    phrase: 'El dado rueda en la sala.',
    words: ['El', 'dado', 'rueda', 'en', 'la', 'sala.'],
    requiredFamilies: ['INV', 'D', 'L', 'S'],
    questionPrompt: '¿Qué juguete está rodando?',
    correctArt: 'dado',
    correctLabel: 'El dado',
    distractors: [
      { label: 'Un nido', artKey: 'nido' },
      { label: 'Una dona', artKey: 'dona' },
    ],
    tier: 3,
  },
  {
    id: 'phrase_nido_arbol',
    phrase: 'Hay un nido en la rama.',
    words: ['Hay', 'un', 'nido', 'en', 'la', 'rama.'],
    requiredFamilies: ['INV', 'N', 'D', 'L', 'R', 'M'],
    questionPrompt: '¿Qué hay en la rama?',
    correctArt: 'nido',
    correctLabel: 'Un nido',
    distractors: [
      { label: 'Una nube', artKey: 'nube' },
      { label: 'Una foca', artKey: 'foca' },
    ],
    tier: 3,
  },
  {
    id: 'phrase_foca_mar',
    phrase: 'La foca juega con olas.',
    words: ['La', 'foca', 'juega', 'con', 'olas.'],
    requiredFamilies: ['L', 'F', 'C', 'G'],
    questionPrompt: '¿Qué animal marino está jugando?',
    correctArt: 'foca',
    correctLabel: 'La foca',
    distractors: [
      { label: 'Una vaca', artKey: 'vaca' },
      { label: 'Un delfín', artKey: 'delfin' },
    ],
    tier: 3,
  },
  {
    id: 'phrase_nube_blanca',
    phrase: 'La nube flota muy alto.',
    words: ['La', 'nube', 'flota', 'muy', 'alto.'],
    requiredFamilies: ['L', 'N', 'B', 'T', 'INV'],
    questionPrompt: '¿Qué flota muy alto en el cielo?',
    correctArt: 'nube',
    correctLabel: 'La nube',
    distractors: [
      { label: 'Un tren', artKey: 'tren' },
      { label: 'Una flor', artKey: 'flor' },
    ],
    tier: 3,
  },
  {
    id: 'phrase_vaca_campo',
    phrase: 'La vaca come pasto verde.',
    words: ['La', 'vaca', 'come', 'pasto', 'verde.'],
    requiredFamilies: ['L', 'V', 'C', 'M', 'T', 'D'],
    questionPrompt: '¿Qué animal come pasto?',
    correctArt: 'vaca',
    correctLabel: 'La vaca',
    distractors: [
      { label: 'Un oso', artKey: 'oso' },
      { label: 'Un gato', artKey: 'gato' },
    ],
    tier: 3,
  },
  {
    id: 'phrase_moneda_oro',
    phrase: 'Diana encontró una moneda.',
    words: ['Diana', 'encontró', 'una', 'moneda.'],
    requiredFamilies: ['N', 'INV', 'TR', 'M', 'D'],
    questionPrompt: '¿Qué tesoro encontró Diana?',
    correctArt: 'moneda',
    correctLabel: 'Una moneda',
    distractors: [
      { label: 'Una corona', artKey: 'corona' },
      { label: 'Un mapa', artKey: 'mapa' },
    ],
    tier: 3,
  },

  // Tier 4: + G, R, Ñ, J, Q
  {
    id: 'phrase_gato_casa',
    phrase: 'El gato duerme en la casa.',
    words: ['El', 'gato', 'duerme', 'en', 'la', 'casa.'],
    requiredFamilies: ['INV', 'G', 'T', 'M', 'L', 'C', 'S'],
    questionPrompt: '¿Dónde está durmiendo el gato?',
    correctArt: 'casa',
    correctLabel: 'En la casa',
    distractors: [
      { label: 'En un faro', artKey: 'faro' },
      { label: 'En una nube', artKey: 'nube' },
    ],
    tier: 4,
  },
  {
    id: 'phrase_sirena_corona',
    phrase: 'La sirena lleva una corona.',
    words: ['La', 'sirena', 'lleva', 'una', 'corona.'],
    requiredFamilies: ['L', 'S', 'R', 'N', 'V', 'C'],
    questionPrompt: '¿Qué lleva la sirena en su cabeza?',
    correctArt: 'corona',
    correctLabel: 'Una corona',
    distractors: [
      { label: 'Un tren', artKey: 'tren' },
      { label: 'Un queso', artKey: 'queso' },
    ],
    tier: 4,
  },
  {
    id: 'phrase_pina_dulce',
    phrase: 'La piña amarilla es dulce.',
    words: ['La', 'piña', 'amarilla', 'es', 'dulce.'],
    requiredFamilies: ['L', 'P', 'Ñ', 'M', 'R', 'INV'],
    questionPrompt: '¿Qué fruta amarilla es dulce?',
    correctArt: 'pina',
    correctLabel: 'La piña',
    distractors: [
      { label: 'Una uva', artKey: 'uva' },
      { label: 'Un tomate', artKey: 'tomate' },
    ],
    tier: 4,
  },
  {
    id: 'phrase_faro_brilla',
    phrase: 'El faro ilumina el mar.',
    words: ['El', 'faro', 'ilumina', 'el', 'mar.'],
    requiredFamilies: ['INV', 'F', 'R', 'L', 'M', 'N'],
    questionPrompt: '¿Qué torre ilumina el mar?',
    correctArt: 'faro',
    correctLabel: 'El faro',
    distractors: [
      { label: 'La luna', artKey: 'luna' },
      { label: 'Una casa', artKey: 'casa' },
    ],
    tier: 4,
  },

  // Tier 5: Trabadas & 4-syllable words
  {
    id: 'phrase_mariposa_flor',
    phrase: 'La mariposa vuela a la flor.',
    words: ['La', 'mariposa', 'vuela', 'a', 'la', 'flor.'],
    requiredFamilies: ['L', 'M', 'R', 'P', 'S'],
    questionPrompt: '¿Adónde vuela la mariposa?',
    correctArt: 'flor',
    correctLabel: 'A la flor',
    distractors: [
      { label: 'Al plato', artKey: 'plato' },
      { label: 'Al dado', artKey: 'dado' },
    ],
    tier: 5,
  },
  {
    id: 'phrase_elefante_plato',
    phrase: 'El elefante come en su plato.',
    words: ['El', 'elefante', 'come', 'en', 'su', 'plato.'],
    requiredFamilies: ['INV', 'L', 'T', 'C', 'M', 'S', 'PL'],
    questionPrompt: '¿En dónde come el elefante?',
    correctArt: 'plato',
    correctLabel: 'En su plato',
    distractors: [
      { label: 'En su maleta', artKey: 'maleta' },
      { label: 'En un tren', artKey: 'tren' },
    ],
    tier: 5,
  },
  // Short controlled sentences for early word ordering.
  { id: 'phrase_new_mi_mama_mima', phrase: "Mi mamá me mima.", words: ["Mi","mamá","me","mima."], requiredFamilies: ["M"], questionPrompt: "¿Quién me mima?", correctArt: 'mama', correctLabel: "Mi mamá", distractors: [{"label":"Un oso","artKey":"oso"},{"label":"Una luna","artKey":"luna"}], tier: 1 },
  { id: 'phrase_new_mama_ama', phrase: "Mamá me ama.", words: ["Mamá","me","ama."], requiredFamilies: ["M"], questionPrompt: "¿Quién me ama?", correctArt: 'mama', correctLabel: "Mamá", distractors: [{"label":"Un oso","artKey":"oso"},{"label":"Una luna","artKey":"luna"}], tier: 1 },
  { id: 'phrase_new_papa_me_mima', phrase: "Papá me mima.", words: ["Papá","me","mima."], requiredFamilies: ["P","M"], questionPrompt: "¿Quién me mima?", correctArt: 'papa', correctLabel: "Papá", distractors: [{"label":"Un oso","artKey":"oso"},{"label":"Una luna","artKey":"luna"}], tier: 1 },
  { id: 'phrase_new_mi_papa_me_ama', phrase: "Mi papá me ama.", words: ["Mi","papá","me","ama."], requiredFamilies: ["M","P"], questionPrompt: "¿Quién me ama?", correctArt: 'papa', correctLabel: "Mi papá", distractors: [{"label":"Un oso","artKey":"oso"},{"label":"Una luna","artKey":"luna"}], tier: 1 },
  { id: 'phrase_new_mi_mesa', phrase: "Mamá usa mi mesa.", words: ["Mamá","usa","mi","mesa."], requiredFamilies: ["M","S"], questionPrompt: "¿Qué usa mamá?", correctArt: 'mesa', correctLabel: "Mesa", distractors: [{"label":"Un oso","artKey":"oso"},{"label":"Una luna","artKey":"luna"}], tier: 1 },
  { id: 'phrase_new_mi_sopa', phrase: "Mi mamá me pasa sopa.", words: ["Mi","mamá","me","pasa","sopa."], requiredFamilies: ["M","S","P"], questionPrompt: "¿Qué me pasa mamá?", correctArt: 'sopa', correctLabel: "Sopa", distractors: [{"label":"Un oso","artKey":"oso"},{"label":"Una luna","artKey":"luna"}], tier: 1 },
  { id: 'phrase_new_mama_amasa', phrase: "Mamá amasa.", words: ["Mamá","amasa."], requiredFamilies: ["M","S"], questionPrompt: "¿Quién amasa?", correctArt: 'mama', correctLabel: "Mamá", distractors: [{"label":"Un oso","artKey":"oso"},{"label":"Una luna","artKey":"luna"}], tier: 1 },
  { id: 'phrase_new_pepe_usa_pala', phrase: "Pepe usa la pala.", words: ["Pepe","usa","la","pala."], requiredFamilies: ["P","S","L"], questionPrompt: "¿Qué usa Pepe?", correctArt: 'pala', correctLabel: "Pala", distractors: [{"label":"Un oso","artKey":"oso"},{"label":"Una luna","artKey":"luna"}], tier: 2 },
  { id: 'phrase_new_lola_toma_sopa', phrase: "Lola toma sopa.", words: ["Lola","toma","sopa."], requiredFamilies: ["L","T","M","S","P"], questionPrompt: "¿Qué toma Lola?", correctArt: 'sopa', correctLabel: "Sopa", distractors: [{"label":"Un oso","artKey":"oso"},{"label":"Una luna","artKey":"luna"}], tier: 2 },
  { id: 'phrase_new_tito_usa_moto', phrase: "Tito usa su moto.", words: ["Tito","usa","su","moto."], requiredFamilies: ["T","S","M"], questionPrompt: "¿Qué usa Tito?", correctArt: 'moto', correctLabel: "Moto", distractors: [{"label":"Un oso","artKey":"oso"},{"label":"Una luna","artKey":"luna"}], tier: 2 },
  { id: 'phrase_new_lola_toma_tomate', phrase: "Lola toma tomate.", words: ["Lola","toma","tomate."], requiredFamilies: ["L","T","M"], questionPrompt: "¿Qué toma Lola?", correctArt: 'tomate', correctLabel: "Tomate", distractors: [{"label":"Un oso","artKey":"oso"},{"label":"Una luna","artKey":"luna"}], tier: 2 },
  { id: 'phrase_new_nina_toma_mapa', phrase: "Nena toma su mapa.", words: ["Nena","toma","su","mapa."], requiredFamilies: ["N","T","M","S","P"], questionPrompt: "¿Qué toma Nena?", correctArt: 'mapa', correctLabel: "Mapa", distractors: [{"label":"Un oso","artKey":"oso"},{"label":"Una luna","artKey":"luna"}], tier: 2 },
  { id: 'phrase_new_mono_toma_pelota', phrase: "Mi mono toma la pelota.", words: ["Mi","mono","toma","la","pelota."], requiredFamilies: ["M","N","T","L","P"], questionPrompt: "¿Qué toma Mono?", correctArt: 'pelota', correctLabel: "Pelota", distractors: [{"label":"Un oso","artKey":"oso"},{"label":"Una luna","artKey":"luna"}], tier: 3 },
  { id: 'phrase_new_dame_dado', phrase: "Dame mi dado.", words: ["Dame","mi","dado."], requiredFamilies: ["D","M"], questionPrompt: "¿Qué pide?", correctArt: 'dado', correctLabel: "Dado", distractors: [{"label":"Un oso","artKey":"oso"},{"label":"Una luna","artKey":"luna"}], tier: 3 },
  { id: 'phrase_new_dame_maleta', phrase: "Dame la maleta.", words: ["Dame","la","maleta."], requiredFamilies: ["D","M","L","T"], questionPrompt: "¿Qué pide?", correctArt: 'maleta', correctLabel: "Maleta", distractors: [{"label":"Un oso","artKey":"oso"},{"label":"Una luna","artKey":"luna"}], tier: 3 },
  { id: 'phrase_new_mi_gato_toma', phrase: "Mi gato toma sopa.", words: ["Mi","gato","toma","sopa."], requiredFamilies: ["M","G","T","S","P"], questionPrompt: "¿Qué toma mi gato?", correctArt: 'sopa', correctLabel: "Sopa", distractors: [{"label":"Un oso","artKey":"oso"},{"label":"Una luna","artKey":"luna"}], tier: 4 },
  ...EXPANDED_SENTENCES,
];

/** Explicit syllable evidence for guided sentence practice. Only controlled CV/vowel sentences are admitted. */
export const GUIDED_SENTENCE_SYLLABLES: Record<string,string[]> = {
  ...EXPANDED_SENTENCE_SYLLABLES,
  phrase_mi_mama:['mi','ma','me'],
  phrase_new_mi_mama_mima:['mi','ma','me'],
  phrase_new_mama_ama:['ma','me'],
  phrase_new_papa_me_mima:['pa','me','mi','ma'],
  phrase_new_mi_papa_me_ama:['mi','pa','me','ma'],
  phrase_new_mi_mesa:['ma','sa','mi','me'],
  phrase_new_mi_sopa:['mi','ma','me','pa','sa','so'],
  phrase_new_mama_amasa:['ma','sa'],
  phrase_new_pepe_usa_pala:['pe','sa','pa','la'],
  phrase_new_lola_toma_sopa:['lo','la','to','ma','so','pa'],
  phrase_new_tito_usa_moto:['ti','to','sa','su','mo'],
  phrase_new_lola_toma_tomate:['lo','la','to','ma','te'],
  phrase_new_nina_toma_mapa:['ne','na','to','ma','su','pa'],
  phrase_new_mono_toma_pelota:['mi','mo','no','to','ma','la','pe','lo','ta'],
  phrase_new_dame_dado:['da','me','mi','do'],
  phrase_new_dame_maleta:['da','me','la','ma','le','ta'],
  phrase_new_mi_gato_toma:['mi','ga','to','ma','so','pa'],
};
/** Verificación real por texto de las 311 frases (nunca solo por metadatos declarados). */
export const PHRASE_DECODING_VERIFICATION: ReadonlyMap<string, PhraseDecodingVerification> = new Map(
  DECODABLE_PHRASES.map((p) => [p.id, verifyPhraseDecoding(p.phrase, TAUGHT_SYLLABLE_TO_FAMILY)]),
);

export function getPhraseDecodingVerification(
  entryOrId: DecodablePhraseEntry | string,
): PhraseDecodingVerification {
  if (typeof entryOrId === 'string') {
    const cached = PHRASE_DECODING_VERIFICATION.get(entryOrId);
    if (cached) return cached;
    const found = DECODABLE_PHRASES.find((p) => p.id === entryOrId);
    if (found) return verifyPhraseDecoding(found.phrase, TAUGHT_SYLLABLE_TO_FAMILY);
    return verifyPhraseDecoding(entryOrId, TAUGHT_SYLLABLE_TO_FAMILY);
  }
  return (
    PHRASE_DECODING_VERIFICATION.get(entryOrId.id) ??
    verifyPhraseDecoding(entryOrId.phrase, TAUGHT_SYLLABLE_TO_FAMILY)
  );
}

export function isPhraseAutonomousDecodable(entry: DecodablePhraseEntry): boolean {
  return getPhraseDecodingVerification(entry).decodable;
}

/** Frases jugables activas para la niña (excluye léxico retirado de Fase 2; DECODABLE_PHRASES conserva los 311 IDs históricos). */
export const ACTIVE_DECODABLE_PHRASES: DecodablePhraseEntry[] = DECODABLE_PHRASES.filter((p) =>
  isPhraseActiveForChild(p.id),
);

/** Controlled pool for a curricular scope; verifies real phrase text and never falls back to unknown families. */
export function getControlledPhrasePool(families: string[], difficulty: ConcreteDifficulty) {
  const allowed = new Set(families);
  const pool = ACTIVE_DECODABLE_PHRASES.filter((p) => {
    if (!GUIDED_SENTENCE_SYLLABLES[p.id]) return false;
    const v = getPhraseDecodingVerification(p);
    return v.decodable && v.requiredFamilies.every((f) => allowed.has(f));
  });
  const tiered = pool.filter((p) => p.tier <= difficulty);
  return tiered.length ? tiered : pool;
}

export function getGuidedSentences(mastery: Record<string, import('../types/lea').ItemMastery> = {}) {
  return ACTIVE_DECODABLE_PHRASES.filter((p) => {
    if (!GUIDED_SENTENCE_SYLLABLES[p.id]) return false;
    const v = getPhraseDecodingVerification(p);
    if (!v.decodable) return false;
    return v.requiredSyllables.every((s) => {
      const evidence = mastery[s];
      return evidence?.category === 'syllable' && evidence.firstTryCorrect >= 2 && evidence.recentMastery >= 70;
    });
  });
}
