import { getDecodingRequirements, getWrittenSyllableKey } from '../engine/linguisticsEsMx';
import type { AreaId, ConcreteDifficulty } from '../types/lea';

export type ReadingModality = 'comprension_oral' | 'lectura_acompanada' | 'lectura_autonoma';

export type SyllableFamilyStructure =
  | 'cv_inicial'
  | 'cv_extendida'
  | 'digrafo'
  | 'regla_ortografica'
  | 'inversa_vc'
  | 'trabada_ccv';

export interface SyllableFamilyMeta {
  key: string;
  displayTitle: string;
  shortBadge: string;
  structure: SyllableFamilyStructure;
  stage: ConcreteDifficulty;
  phoneticNoteEsMx: string;
  scarceSyllables?: Readonly<Record<string, string>>;
  recommendedModesForScarce?: readonly ('listen' | 'wordSound')[];
}

export interface UntappedPhoneticGroup {
  id: string;
  title: string;
  examplesEsMx: readonly string[];
  category:
    | 'regla_ortografica'
    | 'digrafo'
    | 'seseo_yeismo'
    | 'h_muda'
    | 'prestamos'
    | 'silaba_cerrada_cvc'
    | 'trabada_ccv'
    | 'diptongos_hiatos';
  phoneticNoteEsMx: string;
  forceFiveSyllables: false;
}

export interface CurriculumSkill {
  id: string;
  order: number;
  name: string;
  sepPhase: string;
  ferreiroStage: string;
  softPrerequisites: readonly string[];
  leaAreas: readonly AreaId[];
  mechanics: readonly string[];
  readingModality?: ReadingModality;
  masteryCriteria: string;
}

export interface PhraseDecodingVerification {
  decodable: boolean;
  syllables: string[];
  requiredSyllables: string[];
  requiredFamilies: string[];
  untaughtSyllables: string[];
  readingModality: 'lectura_autonoma' | 'lectura_acompanada';
}

export interface StoryReadingClassification {
  readingModality: ReadingModality;
  decodable: boolean;
  untaughtSyllables: string[];
  requiredFamilies: string[];
}

/**
 * Progresión flexible de 18 habilidades alineada con SEP Lenguajes (Fases 2 y 3)
 * y psicogénesis de la lengua escrita (Ferreiro y Teberosky).
 * No es una escalera rígida: combina oralidad, conciencia fonológica y decodificación.
 */
export const CURRICULUM_SKILLS: readonly CurriculumSkill[] = [
  {
    id: 'skill_01_oral_vocab',
    order: 1,
    name: 'Comprensión oral y vocabulario cotidiano es-MX',
    sepPhase: 'Fase 2 (Preescolar)',
    ferreiroStage: 'Presilábico',
    softPrerequisites: [],
    leaAreas: ['cuentos', 'abc'],
    mechanics: ['story', 'phonological'],
    readingModality: 'comprension_oral',
    masteryCriteria: 'Asocia la palabra escuchada con su dibujo correcto en al menos 80 % de ítems nuevos.',
  },
  {
    id: 'skill_02_everyday_sounds',
    order: 2,
    name: 'Reconocimiento de sonidos y secuencias cotidianas',
    sepPhase: 'Fase 2 (Preescolar)',
    ferreiroStage: 'Presilábico',
    softPrerequisites: ['skill_01_oral_vocab'],
    leaAreas: ['logica'],
    mechanics: ['soundSeq'],
    masteryCriteria: 'Distingue y repite secuencias sonoras sencillas en orden.',
  },
  {
    id: 'skill_03_word_awareness',
    order: 3,
    name: 'Conciencia de palabras (léxica)',
    sepPhase: 'Fase 2–3 (1.º)',
    ferreiroStage: 'Presilábico',
    softPrerequisites: ['skill_01_oral_vocab'],
    leaAreas: ['silabas', 'cuentos'],
    mechanics: ['phraseRead', 'story'],
    readingModality: 'lectura_acompanada',
    masteryCriteria: 'Reconoce espacios y ordena palabras escuchadas en frases breves.',
  },
  {
    id: 'skill_04_vowels',
    order: 4,
    name: 'Reconocimiento de vocales (A, E, I, O, U)',
    sepPhase: 'Fase 2–3 (1.º)',
    ferreiroStage: 'Presilábico–Silábico',
    softPrerequisites: ['skill_01_oral_vocab'],
    leaAreas: ['abc', 'escritura'],
    mechanics: ['abcPicture', 'abcCase', 'abcBubbles', 'trace'],
    readingModality: 'lectura_acompanada',
    masteryCriteria: 'Identifica mayúscula, minúscula y sonido de las 5 vocales sin ayuda.',
  },
  {
    id: 'skill_05_oral_syllables',
    order: 5,
    name: 'Conciencia silábica oral y rima',
    sepPhase: 'Fase 2–3 (1.º)',
    ferreiroStage: 'Silábico',
    softPrerequisites: ['skill_01_oral_vocab'],
    leaAreas: ['abc'],
    mechanics: ['phonological'],
    readingModality: 'comprension_oral',
    masteryCriteria: 'Cuenta golpes de voz y reconoce rimas y misma sílaba/sonido inicial al escuchar.',
  },
  {
    id: 'skill_06_letter_sound',
    order: 6,
    name: 'Correspondencia letra–sonido (nombre vs sonido)',
    sepPhase: 'Fase 3 (1.º)',
    ferreiroStage: 'Silábico–Alfabético',
    softPrerequisites: ['skill_04_vowels', 'skill_05_oral_syllables'],
    leaAreas: ['abc', 'memorama'],
    mechanics: ['abcPicture', 'abcCase', 'abcBubbles', 'abcFind', 'memory'],
    readingModality: 'lectura_acompanada',
    masteryCriteria: 'Asocia cada una de las 27 letras con su dibujo y distingue nombre de la letra y sonido.',
  },
  {
    id: 'skill_07_simple_cv_syllables',
    order: 7,
    name: 'Reconocimiento de familias silábicas simples (CV)',
    sepPhase: 'Fase 3 (1.º)',
    ferreiroStage: 'Silábico–Alfabético',
    softPrerequisites: ['skill_04_vowels', 'skill_06_letter_sound'],
    leaAreas: ['mono'],
    mechanics: ['monoListen', 'monoBubbles', 'monoComplete'],
    readingModality: 'lectura_acompanada',
    masteryCriteria: 'Al menos 2 aciertos autónomos de primer intento y dominio reciente >= 70 % por sílaba.',
  },
  {
    id: 'skill_08_syllable_blending',
    order: 8,
    name: 'Unión de sílabas para formar palabras',
    sepPhase: 'Fase 3 (1.º)',
    ferreiroStage: 'Silábico–Alfabético',
    softPrerequisites: ['skill_07_simple_cv_syllables'],
    leaAreas: ['silabas', 'mono'],
    mechanics: ['buildWord', 'monoComplete'],
    readingModality: 'lectura_autonoma',
    masteryCriteria: 'Reconstruye palabras reales de 2 a 3 sílabas usando únicamente familias aprendidas.',
  },
  {
    id: 'skill_09_known_word_reading',
    order: 9,
    name: 'Lectura autónoma de palabras conocidas',
    sepPhase: 'Fase 3 (1.º)',
    ferreiroStage: 'Alfabético',
    softPrerequisites: ['skill_08_syllable_blending'],
    leaAreas: ['silabas', 'memorama'],
    mechanics: ['buildWord', 'memory'],
    readingModality: 'lectura_autonoma',
    masteryCriteria: 'Lee palabras decodificables y las relaciona con su dibujo sin audio automático del objetivo.',
  },
  {
    id: 'skill_10_syllable_segmentation',
    order: 10,
    name: 'Separación de palabras en sílabas reales',
    sepPhase: 'Fase 3 (1.º–2.º)',
    ferreiroStage: 'Silábico–Alfabético',
    softPrerequisites: ['skill_05_oral_syllables', 'skill_08_syllable_blending'],
    leaAreas: ['abc', 'silabas'],
    mechanics: ['phonological', 'buildWord'],
    readingModality: 'lectura_acompanada',
    masteryCriteria: 'Respeta límites silábicos reales (diptongos, hiatos, dígrafos y sílabas cerradas).',
  },
  {
    id: 'skill_11_complex_syllables',
    order: 11,
    name: 'Sílabas inversas (VC), cerradas (CVC) y trabadas (CCV)',
    sepPhase: 'Fase 3 (1.º–2.º)',
    ferreiroStage: 'Alfabético',
    softPrerequisites: ['skill_07_simple_cv_syllables', 'skill_10_syllable_segmentation'],
    leaAreas: ['mono', 'silabas'],
    mechanics: ['monoListen', 'monoBubbles', 'monoComplete', 'buildWord'],
    readingModality: 'lectura_autonoma',
    masteryCriteria: 'Distingue familias inversas (al/el/es/en/un) y trabadas (PL/TR/BR) sin recortar subcadenas.',
  },
  {
    id: 'skill_12_digraphs_orthography',
    order: 12,
    name: 'Dígrafos y reglas ortográficas (CH, C/QU, G/GU, GÜ, LL/Y, RR, H, X)',
    sepPhase: 'Fase 3 (2.º)',
    ferreiroStage: 'Alfabético',
    softPrerequisites: ['skill_07_simple_cv_syllables', 'skill_09_known_word_reading'],
    leaAreas: ['mono', 'abc', 'silabas'],
    mechanics: ['monoListen', 'monoComplete', 'abcPicture', 'buildWord'],
    readingModality: 'lectura_acompanada',
    masteryCriteria: 'Reconoce dígrafos indivisibles y sonidos múltiples de C, G, R y X en contexto visual.',
  },
  {
    id: 'skill_13_short_sentence_reading',
    order: 13,
    name: 'Lectura de oraciones breves decodificables',
    sepPhase: 'Fase 3 (1.º–2.º)',
    ferreiroStage: 'Alfabético',
    softPrerequisites: ['skill_03_word_awareness', 'skill_09_known_word_reading'],
    leaAreas: ['silabas'],
    mechanics: ['phraseRead'],
    readingModality: 'lectura_autonoma',
    masteryCriteria: 'Lee oraciones cuyas sílabas reales están dominadas y demuestra comprensión sin ayuda.',
  },
  {
    id: 'skill_14_literal_comprehension',
    order: 14,
    name: 'Comprensión literal de oraciones e historias',
    sepPhase: 'Fase 3 (1.º–2.º)',
    ferreiroStage: 'Alfabético',
    softPrerequisites: ['skill_01_oral_vocab', 'skill_13_short_sentence_reading'],
    leaAreas: ['silabas', 'cuentos'],
    mechanics: ['phraseRead', 'story'],
    readingModality: 'lectura_acompanada',
    masteryCriteria: 'Responde quién, qué y dónde con evidencia directa del texto o narración.',
  },
  {
    id: 'skill_15_guided_writing',
    order: 15,
    name: 'Escritura guiada (trazado y direccionalidad)',
    sepPhase: 'Fase 2–3 (1.º)',
    ferreiroStage: 'Presilábico–Silábico',
    softPrerequisites: [],
    leaAreas: ['escritura'],
    mechanics: ['trace'],
    masteryCriteria: 'Traza líneas, figuras, vocales, números, letras, sílabas y palabras respetando dirección.',
  },
  {
    id: 'skill_16_progressive_writing',
    order: 16,
    name: 'Escritura autónoma progresiva',
    sepPhase: 'Fase 3 (1.º–2.º)',
    ferreiroStage: 'Silábico–Alfabético',
    softPrerequisites: ['skill_06_letter_sound', 'skill_15_guided_writing'],
    leaAreas: ['escritura'],
    mechanics: ['writeText'],
    masteryCriteria: 'Escribe palabras y frases (tilde visible y tolerada inicialmente; Ñ≠N y Ü≠U estrictas).',
  },
  {
    id: 'skill_17_contextual_orthography',
    order: 17,
    name: 'Ortografía inicial contextualizada (B/V, C/S/Z, G/J, H, Ü, tildes)',
    sepPhase: 'Fase 3 (2.º)',
    ferreiroStage: 'Alfabético',
    softPrerequisites: ['skill_12_digraphs_orthography', 'skill_16_progressive_writing'],
    leaAreas: ['escritura', 'silabas'],
    mechanics: ['writeText', 'buildWord'],
    readingModality: 'lectura_autonoma',
    masteryCriteria: 'Recupera grafías convencionales con modelo previo y contexto visual, nunca solo por oído.',
  },
  {
    id: 'skill_18_short_text_comprehension',
    order: 18,
    name: 'Comprensión global e inferencial de textos breves',
    sepPhase: 'Fase 3 (2.º)',
    ferreiroStage: 'Alfabético',
    softPrerequisites: ['skill_14_literal_comprehension'],
    leaAreas: ['cuentos'],
    mechanics: ['story'],
    readingModality: 'lectura_acompanada',
    masteryCriteria: 'Comprende la secuencia y sentido global de cuentos breves con apoyo de lectura o escucha.',
  },
];

/**
 * Metadatos pedagógicos y estructurales para las 20 familias enseñadas en SYLLABLE_FAMILIES.
 * Separa explícitamente sílabas simples CV, extendidas, dígrafo CH, reglas ortográficas C/QU y G/GU,
 * sílabas inversas VC y grupos consonánticos trabados CCV.
 */
export const SYLLABLE_FAMILY_METADATA: Readonly<Record<string, SyllableFamilyMeta>> = {
  M: {
    key: 'M',
    displayTitle: 'Familia M',
    shortBadge: 'Simple CV',
    structure: 'cv_inicial',
    stage: 1,
    phoneticNoteEsMx: 'Sílabas directas simples ma, me, mi, mo, mu con sonido /m/ constante.',
  },
  P: {
    key: 'P',
    displayTitle: 'Familia P',
    shortBadge: 'Simple CV',
    structure: 'cv_inicial',
    stage: 1,
    phoneticNoteEsMx: 'Sílabas directas simples pa, pe, pi, po, pu con sonido /p/ constante.',
  },
  S: {
    key: 'S',
    displayTitle: 'Familia S',
    shortBadge: 'Simple CV',
    structure: 'cv_inicial',
    stage: 1,
    phoneticNoteEsMx: 'Sílabas directas sa, se, si, so, su; en México suena /s/ igual que Z y CE/CI.',
  },
  L: {
    key: 'L',
    displayTitle: 'Familia L',
    shortBadge: 'Simple CV',
    structure: 'cv_inicial',
    stage: 2,
    phoneticNoteEsMx: 'Sílabas directas simples la, le, li, lo, lu con sonido /l/.',
  },
  T: {
    key: 'T',
    displayTitle: 'Familia T',
    shortBadge: 'Simple CV',
    structure: 'cv_inicial',
    stage: 2,
    phoneticNoteEsMx: 'Sílabas directas simples ta, te, ti, to, tu con sonido /t/.',
  },
  N: {
    key: 'N',
    displayTitle: 'Familia N',
    shortBadge: 'Simple CV',
    structure: 'cv_inicial',
    stage: 2,
    phoneticNoteEsMx: 'Sílabas directas simples na, ne, ni, no, nu; contrasta con M y con Ñ.',
  },
  D: {
    key: 'D',
    displayTitle: 'Familia D',
    shortBadge: 'Simple CV',
    structure: 'cv_inicial',
    stage: 2,
    phoneticNoteEsMx: 'Sílabas directas simples da, de, di, do, du; distinguir visualmente d/b y d/p.',
  },
  F: {
    key: 'F',
    displayTitle: 'Familia F',
    shortBadge: 'CV extendida',
    structure: 'cv_extendida',
    stage: 3,
    phoneticNoteEsMx: 'Sílabas directas fa, fe, fi, fo, fu con sonido /f/ constante.',
  },
  B: {
    key: 'B',
    displayTitle: 'Familia B',
    shortBadge: 'CV extendida',
    structure: 'cv_extendida',
    stage: 3,
    phoneticNoteEsMx: 'En español mexicano suena /b/, igual que V; distinguir ortográficamente solo con apoyo visual.',
  },
  V: {
    key: 'V',
    displayTitle: 'Familia V',
    shortBadge: 'CV extendida',
    structure: 'cv_extendida',
    stage: 3,
    phoneticNoteEsMx: 'En español mexicano suena /b/, igual que B; nunca inventar pronunciación labiodental artificial.',
    scarceSyllables: {
      vu: 'Solo aparece en posición medial en el banco activo (válvula); usar escucha o palabra en contexto en vez de forzar elección inicial.',
    },
    recommendedModesForScarce: ['listen', 'wordSound'],
  },
  R: {
    key: 'R',
    displayTitle: 'Familia R',
    shortBadge: 'CV extendida',
    structure: 'cv_extendida',
    stage: 3,
    phoneticNoteEsMx: 'Al inicio de palabra suena vibrante múltiple (/r/, rana); entre vocales suena simple (/ɾ/, pera).',
  },
  J: {
    key: 'J',
    displayTitle: 'Familia J',
    shortBadge: 'CV extendida',
    structure: 'cv_extendida',
    stage: 3,
    phoneticNoteEsMx: 'Sílabas ja, je, ji, jo, ju con sonido /x/; comparte sonido con GE y GI.',
  },
  Ñ: {
    key: 'Ñ',
    displayTitle: 'Familia Ñ',
    shortBadge: 'CV extendida',
    structure: 'cv_extendida',
    stage: 4,
    phoneticNoteEsMx: 'Letra propia del español (nunca intercambiable con N). En México aparece sobre todo en posición medial.',
    scarceSyllables: {
      ñe: 'Pocas palabras infantiles activas (muñeca).',
      ñi: 'Muy escasa en banco activo (niñita; meñique pendiente en Fase 6/8).',
      ñu: 'Muy escasa en vocabulario infantil (ñu).',
    },
    recommendedModesForScarce: ['listen', 'wordSound'],
  },
  CH: {
    key: 'CH',
    displayTitle: 'Dígrafo CH',
    shortBadge: 'Dígrafo',
    structure: 'digrafo',
    stage: 4,
    phoneticNoteEsMx: 'Dígrafo indivisible con sonido /tʃ/; no es una letra adicional del abecedario de 27 letras.',
    scarceSyllables: {
      cho: '2 ejemplos activos hasta integrar ocho/bicho en Fase 6/8.',
      chu: '2 ejemplos activos hasta integrar lechuga/chupón en Fase 6/8.',
    },
    recommendedModesForScarce: ['listen', 'wordSound'],
  },
  C: {
    key: 'C',
    displayTitle: 'C y QU',
    shortBadge: 'Regla /k/',
    structure: 'regla_ortografica',
    stage: 4,
    phoneticNoteEsMx: 'Agrupa ca, co, cu y el dígrafo que, qui (con u muda) por su sonido /k/. Excluye ce, ci (que en México suenan /s/).',
  },
  G: {
    key: 'G',
    displayTitle: 'G y GU',
    shortBadge: 'Regla /g/',
    structure: 'regla_ortografica',
    stage: 4,
    phoneticNoteEsMx: 'Agrupa ga, go, gu y el dígrafo gue, gui (con u muda) por su sonido /g/. Excluye ge, gi (/x/) y güe, güi (/gw/).',
  },
  INV: {
    key: 'INV',
    displayTitle: 'Inversas VC',
    shortBadge: 'Inversas',
    structure: 'inversa_vc',
    stage: 4,
    phoneticNoteEsMx: 'Sílabas inversas vocal + consonante (al, el, es, en, un) frecuentes en artículos y palabras cotidianas.',
    scarceSyllables: {
      el: '1 ejemplo ilustrado activo (elfo), además de artículo "el".',
      un: '1 ejemplo ilustrado activo (ungüento), además de artículo "un".',
    },
    recommendedModesForScarce: ['listen', 'wordSound'],
  },
  PL: {
    key: 'PL',
    displayTitle: 'Trabadas PL',
    shortBadge: 'Trabadas',
    structure: 'trabada_ccv',
    stage: 5,
    phoneticNoteEsMx: 'Grupo consonántico CCV (pla, ple, pli, plo, plu) para etapa alfabética avanzada.',
  },
  TR: {
    key: 'TR',
    displayTitle: 'Trabadas TR',
    shortBadge: 'Trabadas',
    structure: 'trabada_ccv',
    stage: 5,
    phoneticNoteEsMx: 'Grupo consonántico CCV (tra, tre, tri, tro, tru) para etapa alfabética avanzada.',
  },
  BR: {
    key: 'BR',
    displayTitle: 'Trabadas BR',
    shortBadge: 'Trabadas',
    structure: 'trabada_ccv',
    stage: 5,
    phoneticNoteEsMx: 'Grupo consonántico CCV (bra, bre, bri, bro, bru) para etapa alfabética avanzada.',
  },
};

/**
 * 12 grupos fonéticos/ortográficos aún fuera de las 100 sílabas enseñadas.
 * Documentados explícitamente para progresión futura y escucha acompañada,
 * sin forzar 5 sílabas artificiales por letra ni palabras raras.
 */
export const UNTAPPED_ORTHOGRAPHIC_AND_COMPLEX_GROUPS: readonly UntappedPhoneticGroup[] = [
  {
    id: 'CE_CI',
    title: 'Sílabas CE y CI',
    examplesEsMx: ['cebolla', 'cielo', 'dulce', 'ciruela'],
    category: 'seseo_yeismo',
    phoneticNoteEsMx: 'Por seseo mexicano suenan /se/ y /si/, iguales a SE y SI. Enseñar solo con apoyo visual y contexto.',
    forceFiveSyllables: false,
  },
  {
    id: 'GE_GI',
    title: 'Sílabas GE y GI',
    examplesEsMx: ['gelatina', 'girasol', 'gigante'],
    category: 'regla_ortografica',
    phoneticNoteEsMx: 'Suenan /xe/ y /xi/, iguales a JE y JI. Nunca pedir distinción ortográfica únicamente por oído.',
    forceFiveSyllables: false,
  },
  {
    id: 'GUE_GUI_DIERESIS',
    title: 'Sílabas GÜE y GÜI (diéresis)',
    examplesEsMx: ['pingüino', 'paragüitas', 'cigüeña', 'agüita'],
    category: 'regla_ortografica',
    phoneticNoteEsMx: 'La diéresis (¨) indica que la U sí se pronuncia (/gwe/, /gwi/). Ü y U nunca son equivalentes ortográficamente.',
    forceFiveSyllables: false,
  },
  {
    id: 'Z_SESEO',
    title: 'Familia Z (seseo mexicano)',
    examplesEsMx: ['zapato', 'zanahoria', 'zoológico', 'brazo', 'azul'],
    category: 'seseo_yeismo',
    phoneticNoteEsMx: 'En México suena /s/, igual que S y CE/CI. Introducir con palabras conocidas y modelo escrito visible.',
    forceFiveSyllables: false,
  },
  {
    id: 'DIGRAFO_LL',
    title: 'Dígrafo LL (yeísmo)',
    examplesEsMx: ['lluvia', 'llave', 'pollo', 'silla'],
    category: 'digrafo',
    phoneticNoteEsMx: 'Dígrafo indivisible (no es letra 29 del abecedario). En México suele pronunciarse /ʝ/, igual que Y consonántica.',
    forceFiveSyllables: false,
  },
  {
    id: 'Y_CONSONANTE_Y_VOCAL',
    title: 'Letra Y (consonante y vocal)',
    examplesEsMx: ['yoyo', 'yema', 'rey', 'hoy', 'y'],
    category: 'seseo_yeismo',
    phoneticNoteEsMx: 'Antes de vocal suena /ʝ/ (yeísmo con LL); en posición final o como conjunción suena /i/.',
    forceFiveSyllables: false,
  },
  {
    id: 'DIGRAFO_RR',
    title: 'Dígrafo RR entre vocales',
    examplesEsMx: ['perro', 'carro', 'tierra', 'gorro'],
    category: 'digrafo',
    phoneticNoteEsMx: 'Representa vibrante múltiple /r/ entre vocales; contrasta con la r simple /ɾ/ (pera / perra).',
    forceFiveSyllables: false,
  },
  {
    id: 'H_MUDA',
    title: 'Letra H muda',
    examplesEsMx: ['helado', 'huevo', 'hoja', 'hueso', 'hola'],
    category: 'h_muda',
    phoneticNoteEsMx: 'No representa sonido en español estándar; en ejercicios orales se compara con la vocal siguiente.',
    forceFiveSyllables: false,
  },
  {
    id: 'K_X_W',
    title: 'Letras K, X y W',
    examplesEsMx: ['koala', 'kiwi', 'México', 'taxi', 'xilófono', 'waffle'],
    category: 'prestamos',
    phoneticNoteEsMx: 'X presenta tres valores principales en México (/x/ en México, /ks/ en taxi, /s/ en xilófono). K y W aparecen sobre todo en préstamos.',
    forceFiveSyllables: false,
  },
  {
    id: 'CVC_CERRADAS',
    title: 'Sílabas cerradas (CVC)',
    examplesEsMx: ['sol', 'pan', 'mar', 'con', 'fan', 'sal', 'mil'],
    category: 'silaba_cerrada_cvc',
    phoneticNoteEsMx: 'Sílabas con consonante en coda. Explican por qué palabras cotidianas como "elefante" (e-le-fan-te) o "sol" no son CV.',
    forceFiveSyllables: false,
  },
  {
    id: 'CCV_ADICIONALES',
    title: 'Otros grupos trabados (BL, CL, FL, GL, CR, DR, FR, GR, PR)',
    examplesEsMx: ['blusa', 'flor', 'globo', 'fresa', 'dragón', 'crema', 'princesa'],
    category: 'trabada_ccv',
    phoneticNoteEsMx: 'Se introducen gradualmente tras consolidar PL, TR y BR sin saturar con 5 sílabas artificiales por grupo.',
    forceFiveSyllables: false,
  },
  {
    id: 'DIPTONGOS_HIATOS',
    title: 'Diptongos, triptongos e hiatos',
    examplesEsMx: ['miel', 'puerta', 'agua', 'aire', 'país', 'río', 'día'],
    category: 'diptongos_hiatos',
    phoneticNoteEsMx: 'Mantienen límites silábicos reales (ej. miel es monosílabo; pa-ís y rí-o tienen hiato acentual).',
    forceFiveSyllables: false,
  },
];

/**
 * Verifica los requisitos reales de decodificación de una oración a partir de su texto real
 * (nunca confiando únicamente en metadatos declarados).
 */
export function verifyPhraseDecoding(
  phraseText: string,
  taughtSyllableToFamily: Readonly<Record<string, string>>,
): PhraseDecodingVerification {
  const req = getDecodingRequirements(phraseText, taughtSyllableToFamily);
  const requiredSyllables = [...new Set(req.syllables.filter((s) => !/^[aeiou]$/.test(getWrittenSyllableKey(s))))];
  return {
    decodable: req.decodable,
    syllables: req.syllables,
    requiredSyllables,
    requiredFamilies: req.requiredFamilies,
    untaughtSyllables: req.untaughtSyllables,
    readingModality: req.decodable ? 'lectura_autonoma' : 'lectura_acompanada',
  };
}

/**
 * Garantiza que ninguna oración con sílabas no enseñadas se presente en modo
 * de lectura autónoma silenciosa (`read_comprehend`).
 */
export function resolvePhraseReadingMode(
  requestedMode: 'listen_comprehend' | 'read_comprehend' | 'read_with_me',
  isAutonomousDecodable: boolean,
): 'listen_comprehend' | 'read_comprehend' | 'read_with_me' {
  if (requestedMode === 'read_comprehend' && !isAutonomousDecodable) {
    return 'listen_comprehend';
  }
  return requestedMode;
}

/**
 * Clasifica la modalidad real de lectura de un cuento evaluando todas sus páginas
 * contra el mapa de sílabas enseñadas. Nunca etiqueta como lectura autónoma un texto
 * que contenga sílabas aún no enseñadas.
 */
export function classifyStoryReadingModality(
  pagesText: readonly string[],
  taughtSyllableToFamily: Readonly<Record<string, string>>,
): StoryReadingClassification {
  const combined = pagesText.join(' ');
  const req = getDecodingRequirements(combined, taughtSyllableToFamily);
  return {
    readingModality: req.decodable ? 'lectura_autonoma' : 'comprension_oral',
    decodable: req.decodable,
    untaughtSyllables: req.untaughtSyllables,
    requiredFamilies: req.requiredFamilies,
  };
}
