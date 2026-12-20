import { SYLLABLE_FAMILIES, type ReadingModality } from './curriculum';
import { AreaId, ConcreteDifficulty, LevelStatus, LogicKind, MemoryVariant, Profile } from '../types/lea';

export interface AdventureArea {
  id: AreaId;
  title: string;
  subtitle: string;
  artKey: string;
  colorFrom: string;
  colorTo: string;
  group: 'core' | 'new';
  skillId: string;
  spokenIntro: string;
  clipFile?: string;
}

export interface LevelParams {
  /** Number range for counting / number recognition */
  numberRange?: [number, number];
  /** Max total for addition/subtraction */
  mathMax?: number;
  /** Lower total/minuend in an advanced symbolic challenge. */
  mathMin?: number;
  /** Child creates a sentence by choosing compatible subject, verb and object. */
  phraseCompose?: boolean;
  /** Exact allowed syllable families for mono / words / phrases */
  allowedFamilies?: string[];
  /** Explicit sentence pool for practice with mastered syllables only */
  allowedPhraseIds?: string[];
  phraseOrderOnly?: boolean;
  /** Specific letter keys for alphabet levels */
  allowedLetters?: string[];
  /** Max word tier */
  wordMaxTier?: ConcreteDifficulty;
  /** Phonological exercise subtype */
  phonologicalKind?: 'rhyme' | 'initialSound' | 'syllableCount';
  /** Write directly into words and sentence gaps, separate from tracing. */
  writingMode?: 'word'|'blank'|'sentence';
  /** Writing trace category */
  writingCategory?: 'trazos' | 'figuras' | 'vocales' | 'numeros' | 'letras' | 'silabas' | 'palabras';
  /** Memory game variant & pair count */
  memoryVariant?: MemoryVariant;
  memoryPairs?: number;
  /** Puzzle concrete difficulty & explicit piece count (2, 4, 6, 9, 12, 16, 25, 36) */
  puzzleDifficulty?: ConcreteDifficulty;
  puzzlePieces?: 2 | 4 | 6 | 9 | 12 | 16 | 25 | 36;
  /** Logic focus (11 mechanics) */
  logicKind?: LogicKind;
  /** Specific story ID */
  storyId?: string;
  /** Target item IDs tracked for content evidence before mastery */
  targetItemIds: string[];
  /** Only themed practice restricts targets exactly; adventure behavior is unchanged. */
  strictStudyTargets?:boolean;
}

export interface AdventureLevel {
  id: string;
  area: AreaId;
  stageNumber: number;
  title: string;
  description: string;
  objective: string;
  difficulty: ConcreteDifficulty;
  mechanic: string;
  skillId: string;
  readingModality?: ReadingModality;
  prerequisites: string[];
  params: LevelParams;
}

/**
 * Preserves the exact order of the 5 original areas first:
 * 1. Números, 2. Sumas, 3. Familias silábicas (id: 'mono'), 4. Palabras y frases (id: 'silabas'), 5. Abecedario
 * Followed cleanly by the 6 new LEA 2.0 core areas.
 */
export const CORE_AREAS: AdventureArea[] = [
  {
    id: 'numeros',
    title: 'Números',
    subtitle: 'Contar y buscar',
    artKey: 'numeros',
    colorFrom: '#fb7185',
    colorTo: '#f43f5e',
    group: 'core',
    skillId: 'math_count',
    spokenIntro: 'Números. Vamos a contar y encontrar números.',
    clipFile: 'inst_find_num.mp3',
  },
  {
    id: 'sumas',
    title: 'Sumas',
    subtitle: 'Sumar con dibujos',
    artKey: 'sumas',
    colorFrom: '#fbbf24',
    colorTo: '#f97316',
    group: 'core',
    skillId: 'math_add',
    spokenIntro: 'Sumas. Vamos a juntar objetos y descubrir el total.',
  },
  {
    id: 'mono',
    title: 'Familias silábicas',
    subtitle: 'ma · me · mi · mo · mu',
    artKey: 'mono_sil',
    colorFrom: '#a78bfa',
    colorTo: '#7c3aed',
    group: 'core',
    skillId: 'read_syllables',
    spokenIntro: 'Elige la familia de sílabas que quieres practicar.',
    clipFile: 'inst_mono_choose.mp3',
  },
  {
    id: 'silabas',
    title: 'Palabras y frases',
    subtitle: 'Armar palabras y frases',
    artKey: 'silabas',
    colorFrom: '#2dd4bf',
    colorTo: '#0d9488',
    group: 'core',
    skillId: 'read_words',
    spokenIntro: 'Escucha la palabra y toca sus sílabas en orden.',
    clipFile: 'inst_word_build.mp3',
  },
  {
    id: 'abc',
    title: 'Abecedario',
    subtitle: 'Sonidos y las 27 letras',
    artKey: 'abc',
    colorFrom: '#60a5fa',
    colorTo: '#2563eb',
    group: 'core',
    skillId: 'read_abc',
    spokenIntro: 'Abecedario. Explora y encuentra todas las letras y sonidos.',
    clipFile: 'inst_abc_explore.mp3',
  },
];

export const NEW_AREAS: AdventureArea[] = [
  {
    id: 'restas',
    title: 'Restas',
    subtitle: 'Quitar y descubrir',
    artKey: 'restas',
    colorFrom: '#fb923c',
    colorTo: '#ea580c',
    group: 'new',
    skillId: 'math_sub',
    spokenIntro: 'Restas. Vamos a quitar objetos y ver cuántos quedan.',
  },
  {
    id: 'escritura',
    title: 'Escritura',
    subtitle: 'Trazar con el dedo',
    artKey: 'escritura',
    colorFrom: '#34d399',
    colorTo: '#059669',
    group: 'new',
    skillId: 'write_trace',
    spokenIntro: 'Escritura. Sigue el camino brillante con tu dedo.',
  },
  {
    id: 'memorama',
    title: 'Memorama',
    subtitle: 'Encuentra las parejas',
    artKey: 'memorama',
    colorFrom: '#f472b6',
    colorTo: '#db2777',
    group: 'new',
    skillId: 'logic_memory',
    spokenIntro: 'Memorama. Voltea las tarjetas y encuentra cada pareja.',
  },
  {
    id: 'rompecabezas',
    title: 'Rompecabezas',
    subtitle: 'Arma la aventura',
    artKey: 'rompecabezas',
    colorFrom: '#818cf8',
    colorTo: '#4f46e5',
    group: 'new',
    skillId: 'logic_puzzle',
    spokenIntro: 'Rompecabezas. Coloca cada pieza en su lugar.',
  },
  {
    id: 'logica',
    title: 'Lógica',
    subtitle: 'Patrones y comparar',
    artKey: 'logica',
    colorFrom: '#38bdf8',
    colorTo: '#0284c7',
    group: 'new',
    skillId: 'logic_patterns',
    spokenIntro: 'Lógica. Descubre patrones y dónde hay más.',
  },
  {
    id: 'cuentos',
    title: 'Cuentos',
    subtitle: 'Historias interactivas',
    artKey: 'cuentos',
    colorFrom: '#c084fc',
    colorTo: '#9333ea',
    group: 'new',
    skillId: 'read_stories',
    spokenIntro: 'Cuentos interactivos. Escucha, toca las palabras y decide la historia.',
  },
];

export const ALL_AREAS: AdventureArea[] = [...CORE_AREAS, ...NEW_AREAS];

interface StageBlueprint {
  title: string;
  description: string;
  objective: string;
  difficulty: ConcreteDifficulty;
  mechanic: string;
  readingModality?: ReadingModality;
  params: LevelParams;
}

function makeRangeTargets(prefix: string, min: number, max: number): string[] {
  const out: string[] = [];
  for (let n = min; n <= max && out.length < 10; n++) out.push(`${prefix}_${n}`);
  return out;
}

/**
 * Generates 165 genuinely distinct, pedagogically progressive levels (15 per area × 11 areas).
 * Every stage defines real educational parameters, explicit objectives, prerequisites, and target items.
 */
export function buildAdventureLevels(): AdventureLevel[] {
  const blueprintsByArea: Record<AreaId, StageBlueprint[]> = {
    numeros: [
      { title: 'Contar 1 al 3', description: 'Cantidades 1–3', objective: 'Contar objetos tocándolos uno por uno del 1 al 3.', difficulty: 1, mechanic: 'count', params: { numberRange: [1, 3], targetItemIds: makeRangeTargets('count', 1, 3) } },
      { title: 'Reconocer 1 al 3', description: 'Cifras 1–3', objective: 'Identificar las cifras 1, 2 y 3 al escucharlas.', difficulty: 1, mechanic: 'findNum', params: { numberRange: [1, 3], targetItemIds: makeRangeTargets('num', 1, 3) } },
      { title: 'Burbujas 1 al 3', description: 'Atrapa 1–3', objective: 'Relacionar sonido y cifra del 1 al 3 en movimiento.', difficulty: 1, mechanic: 'bubblesNum', params: { numberRange: [1, 3], targetItemIds: makeRangeTargets('num', 1, 3) } },
      { title: 'Contar 1 al 5', description: 'Cantidades 1–5', objective: 'Contar colecciones de hasta 5 objetos sin repetir.', difficulty: 2, mechanic: 'count', params: { numberRange: [1, 5], targetItemIds: makeRangeTargets('count', 1, 5) } },
      { title: 'Buscar 1 al 5', description: 'Cifras 1–5', objective: 'Reconocer cifras del 1 al 5 entre opciones cercanas.', difficulty: 2, mechanic: 'findNum', params: { numberRange: [1, 5], targetItemIds: makeRangeTargets('num', 1, 5) } },
      { title: 'Burbujas 1 al 5', description: 'Atrapa 1–5', objective: 'Afianzar el reconocimiento visual de 1 a 5.', difficulty: 2, mechanic: 'bubblesNum', params: { numberRange: [1, 5], targetItemIds: makeRangeTargets('num', 1, 5) } },
      { title: 'Contar 4 al 8', description: 'Cantidades 4–8', objective: 'Contar cantidades medianas del 4 al 8 en orden.', difficulty: 3, mechanic: 'count', params: { numberRange: [4, 8], targetItemIds: makeRangeTargets('count', 4, 8) } },
      { title: 'Contar hasta 10', description: 'Cantidades 1–10', objective: 'Dominar el conteo completo hasta 10 objetos.', difficulty: 3, mechanic: 'count', params: { numberRange: [5, 10], targetItemIds: makeRangeTargets('count', 5, 10) } },
      { title: 'Cifras 1 al 10', description: 'Buscar 1–10', objective: 'Distinguir todas las cifras del 1 al 10 (incluyendo 6 y 9).', difficulty: 3, mechanic: 'findNum', params: { numberRange: [1, 10], targetItemIds: makeRangeTargets('num', 1, 10) } },
      { title: 'Burbujas hasta 10', description: 'Atrapa 1–10', objective: 'Consolidar números del 1 al 10 en burbujas.', difficulty: 3, mechanic: 'bubblesNum', params: { numberRange: [1, 10], targetItemIds: makeRangeTargets('num', 1, 10) } },
      { title: 'Números 11 al 15', description: 'Decena inicial', objective: 'Reconocer los números del 11 al 15.', difficulty: 4, mechanic: 'findNum', params: { numberRange: [11, 15], targetItemIds: makeRangeTargets('num', 11, 15) } },
      { title: 'Números 11 al 20', description: 'Hasta el 20', objective: 'Identificar cifras del 11 al 20 al escucharlas.', difficulty: 4, mechanic: 'findNum', params: { numberRange: [11, 20], targetItemIds: makeRangeTargets('num', 11, 20) } },
      { title: 'Burbujas hasta 20', description: 'Atrapa 10–20', objective: 'Reconocer números del 10 al 20 con rapidez tranquila.', difficulty: 4, mechanic: 'bubblesNum', params: { numberRange: [10, 20], targetItemIds: makeRangeTargets('num', 10, 20) } },
      { title: 'Números hasta 50', description: 'Decenas 20–50', objective: 'Identificar números de dos cifras hasta 50.', difficulty: 5, mechanic: 'findNum', params: { numberRange: [20, 50], targetItemIds: ['num_20', 'num_25', 'num_30', 'num_40', 'num_50'] } },
      { title: 'Desafío hasta 100', description: 'Centena 50–100', objective: 'Reconocer números de dos cifras y el 100.', difficulty: 5, mechanic: 'findNum', params: { numberRange: [50, 100], targetItemIds: ['num_50', 'num_60', 'num_75', 'num_90', 'num_100'] } },
    ],

    sumas: [
      { title: 'Juntar hasta 3', description: 'Sumas 1+1, 1+2', objective: 'Comprender la suma juntando 2 grupos pequeños.', difficulty: 1, mechanic: 'sumVisual', params: { mathMax: 3, targetItemIds: ['add_1_1', 'add_1_2', 'add_2_1'] } },
      { title: 'Sumas hasta 4', description: 'Dibujos hasta 4', objective: 'Contar dos grupos de objetos que suman hasta 4.', difficulty: 1, mechanic: 'sumVisual', params: { mathMax: 4, targetItemIds: ['add_1_2', 'add_2_2', 'add_1_3'] } },
      { title: 'Sumas hasta 5', description: 'Dibujos hasta 5', objective: 'Resolver sumas concretas hasta 5 con objetos del mundo.', difficulty: 1, mechanic: 'sumVisual', params: { mathMax: 5, targetItemIds: ['add_2_2', 'add_2_3', 'add_1_4'] } },
      { title: 'Estrellas hasta 5', description: 'Cálculo hasta 5', objective: 'Elegir la suma correcta hasta 5 reduciendo apoyo visual.', difficulty: 1, mechanic: 'sumStars', params: { mathMax: 5, targetItemIds: ['add_1_2', 'add_2_3', 'add_3_2'] } },
      { title: 'Sumas hasta 6', description: 'Dibujos hasta 6', objective: 'Sumar cantidades que alcanzan el 6 (incluyendo dobles 3+3).', difficulty: 2, mechanic: 'sumVisual', params: { mathMax: 6, targetItemIds: ['add_3_3', 'add_2_4', 'add_4_2'] } },
      { title: 'Sumas hasta 7', description: 'Dibujos hasta 7', objective: 'Combinar grupos hasta 7 con voz natural.', difficulty: 2, mechanic: 'sumVisual', params: { mathMax: 7, targetItemIds: ['add_3_4', 'add_4_3', 'add_2_5'] } },
      { title: 'Sumas hasta 8', description: 'Dibujos hasta 8', objective: 'Resolver sumas visuales hasta 8.', difficulty: 2, mechanic: 'sumVisual', params: { mathMax: 8, targetItemIds: ['add_4_4', 'add_5_3', 'add_3_5'] } },
      { title: 'Estrellas hasta 8', description: 'Cálculo hasta 8', objective: 'Resolver sumas hasta 8 sin depender de contar cada objeto.', difficulty: 2, mechanic: 'sumStars', params: { mathMax: 8, targetItemIds: ['add_3_4', 'add_5_3', 'add_4_4'] } },
      { title: 'Sumas hasta 9', description: 'Dibujos hasta 9', objective: 'Sumar dos colecciones hasta 9.', difficulty: 3, mechanic: 'sumVisual', params: { mathMax: 9, targetItemIds: ['add_4_5', 'add_5_4', 'add_6_3'] } },
      { title: 'Amigos del 10', description: 'Sumas hasta 10', objective: 'Dominar sumas hasta 10 (5+5, 6+4, 7+3).', difficulty: 3, mechanic: 'sumVisual', params: { mathMax: 10, targetItemIds: ['add_5_5', 'add_6_4', 'add_7_3'] } },
      { title: 'Estrellas del 10', description: 'Mental hasta 10', objective: 'Resolver sumas hasta 10 en formato simbólico.', difficulty: 3, mechanic: 'sumStars', params: { mathMax: 10, targetItemIds: ['add_5_5', 'add_4_5', 'add_6_4'] } },
      { title: 'Cruzar la decena', description: 'Sumas hasta 12', objective: 'Sumar superando el 10 hasta 12.', difficulty: 4, mechanic: 'sumVisual', params: { mathMax: 12, targetItemIds: ['add_6_5', 'add_7_5', 'add_6_6'] } },
      { title: 'Sumas hasta 15', description: 'Cálculo hasta 15', objective: 'Resolver sumas de hasta 15 con seguridad.', difficulty: 4, mechanic: 'sumStars', params: { mathMax: 15, targetItemIds: ['add_8_5', 'add_7_6', 'add_9_5'] } },
      { title: 'Sumas hasta 18', description: 'Cálculo hasta 18', objective: 'Resolver sumas simbólicas hasta 18.', difficulty: 5, mechanic: 'sumStars', params: { mathMax: 18, targetItemIds: ['add_9_7', 'add_8_8', 'add_9_9'] } },
      { title: 'Gran Reto 20', description: 'Sumas hasta 20', objective: 'Dominar todas las sumas hasta 20.', difficulty: 5, mechanic: 'sumStars', params: { mathMax: 20, targetItemIds: ['add_10_8', 'add_12_7', 'add_10_10'] } },
    ],

    mono: [
      { title: 'Familia M (ma-mu)', description: 'ma · me · mi · mo · mu', objective: 'Reconocer al oído las 5 sílabas de la M.', difficulty: 1, mechanic: 'monoListen', params: { allowedFamilies: ['M'], targetItemIds: ['ma', 'me', 'mi', 'mo', 'mu'] } },
      { title: 'Burbujas de la M', description: 'Atrapa ma-mu', objective: 'Distinguir ma, me, mi, mo y mu entre burbujas.', difficulty: 1, mechanic: 'monoBubbles', params: { allowedFamilies: ['M'], targetItemIds: ['ma', 'me', 'mi', 'mo', 'mu'] } },
      { title: 'Familia P (pa-pu)', description: 'pa · pe · pi · po · pu', objective: 'Reconocer al oído las 5 sílabas de la P.', difficulty: 1, mechanic: 'monoListen', params: { allowedFamilies: ['P'], targetItemIds: ['pa', 'pe', 'pi', 'po', 'pu'] } },
      { title: 'Mezcla M y P', description: 'M + P juntas', objective: 'Diferenciar sílabas con M y P (ma/pa, me/pe, mi/pi).', difficulty: 1, mechanic: 'monoComplete', params: { allowedFamilies: ['M', 'P'], targetItemIds: ['ma', 'pa', 'me', 'pe', 'mi', 'pi'] } },
      { title: 'Familia S (sa-su)', description: 'sa · se · si · so · su', objective: 'Reconocer y leer la familia de la S.', difficulty: 1, mechanic: 'monoListen', params: { allowedFamilies: ['S'], targetItemIds: ['sa', 'se', 'si', 'so', 'su'] } },
      { title: 'Mezcla M, P y S', description: 'Repaso M · P · S', objective: 'Consolidar las tres primeras familias silábicas.', difficulty: 2, mechanic: 'monoBubbles', params: { allowedFamilies: ['M', 'P', 'S'], targetItemIds: ['ma', 'pa', 'sa', 'me', 'pe', 'se'] } },
      { title: 'Familia L (la-lu)', description: 'la · le · li · lo · lu', objective: 'Identificar la familia de la L.', difficulty: 2, mechanic: 'monoListen', params: { allowedFamilies: ['L'], targetItemIds: ['la', 'le', 'li', 'lo', 'lu'] } },
      { title: 'Familia T (ta-tu)', description: 'ta · te · ti · to · tu', objective: 'Identificar la familia de la T.', difficulty: 2, mechanic: 'monoComplete', params: { allowedFamilies: ['T'], targetItemIds: ['ta', 'te', 'ti', 'to', 'tu'] } },
      { title: 'Familia N (na-nu)', description: 'na · ne · ni · no · nu', objective: 'Diferenciar N de M (na/ma, ne/me, ni/mi).', difficulty: 2, mechanic: 'monoListen', params: { allowedFamilies: ['M', 'N'], targetItemIds: ['na', 'ne', 'ni', 'no', 'nu'] } },
      { title: 'Familia D (da-du)', description: 'da · de · di · do · du', objective: 'Reconocer la familia de la D.', difficulty: 2, mechanic: 'monoBubbles', params: { allowedFamilies: ['D'], targetItemIds: ['da', 'de', 'di', 'do', 'du'] } },
      { title: '7 familias base', description: 'M P S L T N D', objective: 'Dominar las 35 sílabas básicas mezcladas.', difficulty: 3, mechanic: 'monoListen', params: { allowedFamilies: ['M', 'P', 'S', 'L', 'T', 'N', 'D'], targetItemIds: ['ma', 'pe', 'si', 'lo', 'tu', 'na', 'de'] } },
      { title: 'Familias F, B y V', description: 'fa · ba · va', objective: 'Incorporar las familias F, B y V del español mexicano.', difficulty: 3, mechanic: 'monoListen', params: { allowedFamilies: ['F', 'B', 'V'], targetItemIds: ['fa', 'fo', 'ba', 'bu', 'va'] } },
      { title: 'Familias R, J, Ñ y CH', description: 'ra · ja · ña · cha', objective: 'Leer sílabas con R, J, Ñ y dígrafo CH.', difficulty: 4, mechanic: 'monoComplete', params: { allowedFamilies: ['R', 'J', 'Ñ', 'CH'], targetItemIds: ['ra', 'ro', 'ji', 'ña', 'cho'] } },
      { title: 'C/QU, G/GU e Inversas', description: 'ca · que · ga · es · al', objective: 'Dominar ca/co/cu/que/qui, ga/go/gu/gue/gui y sílabas inversas (al, el, es, en, un).', difficulty: 4, mechanic: 'monoListen', params: { allowedFamilies: ['C', 'G', 'INV'], targetItemIds: ['ca', 'que', 'ga', 'es', 'al'] } },
      { title: 'Sílabas trabadas', description: 'pla · tra · bra', objective: 'Leer grupos consonánticos PL, TR y BR.', difficulty: 5, mechanic: 'monoBubbles', params: { allowedFamilies: ['PL', 'TR', 'BR'], targetItemIds: ['pla', 'plu', 'tre', 'tro', 'bri'] } },
    ],

    silabas: [
      { title: 'Palabras con M', description: 'mamá · mimo', objective: 'Construir primeras palabras usando solo sílabas con M.', difficulty: 1, mechanic: 'buildWord', params: { allowedFamilies: ['M'], wordMaxTier: 1, targetItemIds: ['mama', 'mimo', 'ama'] } },
      { title: 'Palabras con M y P', description: 'mapa · papá · puma', objective: 'Armar palabras de 2 sílabas combinando M y P.', difficulty: 1, mechanic: 'buildWord', params: { allowedFamilies: ['M', 'P'], wordMaxTier: 1, targetItemIds: ['mapa', 'papa', 'puma'] } },
      { title: 'Palabras con M, P y S', description: 'mesa · sapo · sopa', objective: 'Construir palabras cortas con M, P y S.', difficulty: 1, mechanic: 'buildWord', params: { allowedFamilies: ['M', 'P', 'S'], wordMaxTier: 1, targetItemIds: ['mesa', 'sapo', 'sopa', 'suma'] } },
      { title: 'Primera frase (M)', description: 'Mi mamá me ama', objective: 'Leer y comprender una frase muy breve con M.', difficulty: 1, mechanic: 'phraseRead', params: { allowedFamilies: ['M'], targetItemIds: ['phrase_mi_mama'] } },
      { title: 'Palabras con L', description: 'pala · lupa · sala', objective: 'Armar palabras incorporando la familia L.', difficulty: 2, mechanic: 'buildWord', params: { allowedFamilies: ['M', 'P', 'S', 'L'], wordMaxTier: 2, targetItemIds: ['pala', 'lupa', 'sala', 'lima'] } },
      { title: 'Palabras con T', description: 'pato · moto · tela', objective: 'Construir palabras de 2 sílabas con T.', difficulty: 2, mechanic: 'buildWord', params: { allowedFamilies: ['M', 'P', 'S', 'L', 'T'], wordMaxTier: 2, targetItemIds: ['pato', 'moto', 'tela', 'lata'] } },
      { title: 'Palabras de 3 sílabas', description: 'tomate · pelota · maleta', objective: 'Ordenar 3 sílabas con familias ya aprendidas.', difficulty: 2, mechanic: 'buildWord', params: { allowedFamilies: ['M', 'P', 'S', 'L', 'T'], wordMaxTier: 2, targetItemIds: ['tomate', 'pelota', 'maleta', 'paloma'] } },
      { title: 'Palabras con N', description: 'luna · mono · mano', objective: 'Construir palabras con la familia N.', difficulty: 2, mechanic: 'buildWord', params: { allowedFamilies: ['M', 'P', 'S', 'L', 'T', 'N'], wordMaxTier: 2, targetItemIds: ['luna', 'mono', 'mano', 'nota'] } },
      { title: 'Frases con M, P, S, L, N', description: 'Pepe usa la pala', objective: 'Leer oraciones cortas decodificables y comprenderlas.', difficulty: 2, mechanic: 'phraseRead', params: { allowedFamilies: ['M', 'P', 'S', 'L', 'T', 'N'], targetItemIds: ['phrase_exp_usa_memo_pala', 'phrase_exp_pasa_lola_pelota', 'phrase_exp_toma_tito_sopa'] } },
      { title: 'Palabras con D', description: 'dedo · dado · nido', objective: 'Armar palabras de 2 y 3 sílabas con D.', difficulty: 3, mechanic: 'buildWord', params: { allowedFamilies: ['M', 'P', 'S', 'L', 'T', 'N', 'D'], wordMaxTier: 3, targetItemIds: ['dedo', 'dado', 'nido', 'moneda'] } },
      { title: 'Frases de 4 palabras', description: 'Mi mono toma la pelota', objective: 'Comprender frases completas de 4 a 5 palabras.', difficulty: 3, mechanic: 'phraseRead', params: { allowedFamilies: ['M', 'P', 'S', 'L', 'T', 'N', 'D'], targetItemIds: ['phrase_new_mono_toma_pelota', 'phrase_exp_mide_dani_mesa', 'phrase_exp_pide_lola_paleta'] } },
      { title: 'Palabras con F, B y V', description: 'nube · foca · vaca', objective: 'Ampliar vocabulario con F, B, V y C.', difficulty: 3, mechanic: 'buildWord', params: { allowedFamilies: ['M', 'P', 'S', 'L', 'T', 'N', 'D', 'F', 'B', 'V', 'C'], wordMaxTier: 3, targetItemIds: ['nube', 'foca', 'casa', 'vaca'] } },
      { title: 'Palabras con R, G y Ñ', description: 'gato · piña · sirena', objective: 'Construir palabras con R suave, G y Ñ.', difficulty: 4, mechanic: 'buildWord', params: { allowedFamilies: ['M', 'P', 'S', 'L', 'T', 'N', 'D', 'F', 'B', 'V', 'C', 'G', 'R', 'Ñ'], wordMaxTier: 4, targetItemIds: ['gato', 'pina', 'corona', 'sirena'] } },
      { title: 'Comprensión avanzada', description: 'Frases largas', objective: 'Leer oraciones con R, G, C y F y elegir su sentido.', difficulty: 4, mechanic: 'phraseRead', params: { allowedFamilies: ['M', 'P', 'S', 'L', 'T', 'N', 'D', 'F', 'B', 'V', 'C', 'G', 'R', 'Ñ'], targetItemIds: ['phrase_exp_decora_lola_casa', 'phrase_exp_mira_tito_nube', 'phrase_exp_lava_dani_ropa'] } },
      { title: 'Palabras de 4 sílabas y trabadas', description: 'mariposa · plato · trineo', objective: 'Armar palabras largas con todas las familias ya dominadas.', difficulty: 5, mechanic: 'buildWord', params: { allowedFamilies: ['M', 'P', 'S', 'L', 'T', 'N', 'D', 'F', 'B', 'V', 'C', 'G', 'R', 'J', 'Ñ', 'CH', 'INV', 'PL', 'TR', 'BR'], wordMaxTier: 5, targetItemIds: ['plato', 'mariposa', 'trineo'] } },
    ],

    abc: [
      { title: 'Rimas divertidas', description: 'Conciencia fonológica', objective: 'Identificar palabras que riman solo escuchando y mirando dibujos.', difficulty: 1, mechanic: 'phonological', params: { phonologicalKind: 'rhyme', targetItemIds: ['rhyme_gato', 'rhyme_luna', 'rhyme_mano', 'rhyme_sopa'] } },
      { title: 'Sonido inicial', description: '¿Con qué sonido empieza?', objective: 'Identificar dibujos cuyos nombres empiezan con el mismo sonido.', difficulty: 1, mechanic: 'phonological', params: { phonologicalKind: 'initialSound', targetItemIds: ['phoneme_m', 'phoneme_s', 'phoneme_p', 'phoneme_l'] } },
      { title: 'Vocales A E I O U', description: 'Encuentra vocales', objective: 'Reconocer las 5 vocales por su sonido e imagen.', difficulty: 1, mechanic: 'abcPicture', params: { allowedLetters: ['a', 'e', 'i', 'o', 'u'], targetItemIds: ['a', 'e', 'i', 'o', 'u'] } },
      { title: 'Vocales mayúscula y minúscula', description: 'A↔a · E↔e', objective: 'Emparejar cada vocal mayúscula con su minúscula.', difficulty: 1, mechanic: 'abcCase', params: { allowedLetters: ['a', 'e', 'i', 'o', 'u'], targetItemIds: ['a', 'e', 'i', 'o', 'u'] } },
      { title: 'Contar sílabas con aplausos', description: 'Segmentación oral', objective: 'Contar oralmente cuántas sílabas tiene una palabra.', difficulty: 2, mechanic: 'phonological', params: { phonologicalKind: 'syllableCount', targetItemIds: ['sylcount_sol', 'sylcount_mesa', 'sylcount_tomate'] } },
      { title: 'Consonantes M, P, S, L', description: 'Primeras consonantes', objective: 'Reconocer M, P, S y L con sus dibujos.', difficulty: 2, mechanic: 'abcPicture', params: { allowedLetters: ['m', 'p', 's', 'l'], targetItemIds: ['m', 'p', 's', 'l'] } },
      { title: 'Consonantes T, N, D, F', description: 'Nuevas consonantes', objective: 'Reconocer T, N, D y F (incluyendo D de Delfín).', difficulty: 2, mechanic: 'abcPicture', params: { allowedLetters: ['t', 'n', 'd', 'f'], targetItemIds: ['t', 'n', 'd', 'f'] } },
      { title: 'Burbujas de letras base', description: 'Vocales + M P S L', objective: 'Atrapar letras frecuentes en burbujas.', difficulty: 2, mechanic: 'abcBubbles', params: { allowedLetters: ['a', 'e', 'i', 'o', 'u', 'm', 'p', 's', 'l', 't'], targetItemIds: ['m', 'p', 's', 'l', 't'] } },
      { title: 'Mayúscula y minúscula (base)', description: 'M↔m · D↔d · B↔b', objective: 'Diferenciar mayúsculas y minúsculas (reforzando b/d).', difficulty: 3, mechanic: 'abcCase', params: { allowedLetters: ['m', 'p', 's', 'l', 't', 'n', 'd', 'b'], targetItemIds: ['b', 'd', 'p', 'm', 'n'] } },
      { title: 'Consonantes B, C, G, R, J, V', description: 'Grupo intermedio', objective: 'Asociar B, C, G, R, J y V con su dibujo y reconocer sus sonidos en español mexicano.', difficulty: 3, mechanic: 'abcPicture', params: { allowedLetters: ['b', 'c', 'g', 'r', 'j', 'v'], targetItemIds: ['b', 'c', 'g', 'r', 'j', 'v'] } },
      { title: 'Busca en todo el ABC (1)', description: 'Selecciona la letra', objective: 'Localizar vocales y consonantes fáciles en el abecedario completo.', difficulty: 3, mechanic: 'abcFind', params: { allowedLetters: ['a', 'e', 'i', 'o', 'u', 'm', 'p', 's', 'l', 't', 'n', 'd'], targetItemIds: ['d', 'm', 's', 'l', 'p'] } },
      { title: 'Letras Ñ, H, Q, Y, Z', description: 'Letras especiales', objective: 'Reconocer Ñ, H muda, Q, Y y Z.', difficulty: 4, mechanic: 'abcPicture', params: { allowedLetters: ['nn', 'h', 'q', 'y', 'z'], targetItemIds: ['nn', 'h', 'q', 'y', 'z'] } },
      { title: 'Burbujas del abecedario', description: 'Todas las letras', objective: 'Identificar cualquiera de las 27 letras del español.', difficulty: 4, mechanic: 'abcBubbles', params: { targetItemIds: ['nn', 'b', 'd', 'g', 'r', 'z'] } },
      { title: 'Mayúscula y minúscula completo', description: '27 letras', objective: 'Dominar pares mayúscula/minúscula de la A a la Z.', difficulty: 5, mechanic: 'abcCase', params: { targetItemIds: ['b', 'd', 'p', 'q', 'nn', 'g'] } },
      { title: 'Maestro del Abecedario', description: 'Las 27 letras con Ñ', objective: 'Encontrar cualquier letra del español al escuchar “Selecciona la X de Y”.', difficulty: 5, mechanic: 'abcFind', params: { targetItemIds: ['a', 'd', 'nn', 'q', 'x', 'z'] } },
    ],

    restas: [
      { title: 'Quitar 1 (hasta 3)', description: 'Restas 2−1, 3−1', objective: 'Tocar 1 objeto para quitarlo y contar cuántos quedan.', difficulty: 1, mechanic: 'subVisual', params: { mathMax: 3, targetItemIds: ['sub_2_1', 'sub_3_1'] } },
      { title: 'Quitar hasta 4', description: 'Restas hasta 4', objective: 'Practicar quitar 1 o 2 objetos de un grupo de 4.', difficulty: 1, mechanic: 'subVisual', params: { mathMax: 4, targetItemIds: ['sub_4_1', 'sub_4_2', 'sub_3_2'] } },
      { title: 'Quitar hasta 5', description: 'Restas hasta 5', objective: 'Resolver restas interactivas hasta 5.', difficulty: 1, mechanic: 'subVisual', params: { mathMax: 5, targetItemIds: ['sub_5_1', 'sub_5_2', 'sub_5_3'] } },
      { title: 'Estrellas hasta 5', description: 'Resta rápida 1–5', objective: 'Resolver restas hasta 5 en formato visual ligero.', difficulty: 1, mechanic: 'subStars', params: { mathMax: 5, targetItemIds: ['sub_4_2', 'sub_5_2', 'sub_5_3'] } },
      { title: 'Quitar hasta 6', description: 'Restas hasta 6', objective: 'Quitar objetos de grupos de 6 sin resultados negativos.', difficulty: 2, mechanic: 'subVisual', params: { mathMax: 6, targetItemIds: ['sub_6_2', 'sub_6_3', 'sub_6_4'] } },
      { title: 'Quitar hasta 7', description: 'Restas hasta 7', objective: 'Comprender cuánto queda al quitar en grupos de 7.', difficulty: 2, mechanic: 'subVisual', params: { mathMax: 7, targetItemIds: ['sub_7_2', 'sub_7_3', 'sub_7_4'] } },
      { title: 'Quitar hasta 8', description: 'Restas hasta 8', objective: 'Resolver restas interactivas hasta 8.', difficulty: 2, mechanic: 'subVisual', params: { mathMax: 8, targetItemIds: ['sub_8_3', 'sub_8_4', 'sub_8_5'] } },
      { title: 'Estrellas hasta 8', description: 'Cálculo hasta 8', objective: 'Elegir el resultado de restas hasta 8.', difficulty: 2, mechanic: 'subStars', params: { mathMax: 8, targetItemIds: ['sub_7_3', 'sub_8_4', 'sub_6_2'] } },
      { title: 'Quitar hasta 9', description: 'Restas hasta 9', objective: 'Resolver restas con dibujos hasta 9.', difficulty: 3, mechanic: 'subVisual', params: { mathMax: 9, targetItemIds: ['sub_9_3', 'sub_9_4', 'sub_9_5'] } },
      { title: 'Restas desde 10', description: 'Restas hasta 10', objective: 'Dominar restas quitando a partir de 10.', difficulty: 3, mechanic: 'subVisual', params: { mathMax: 10, targetItemIds: ['sub_10_3', 'sub_10_5', 'sub_10_4'] } },
      { title: 'Estrellas hasta 10', description: 'Mental hasta 10', objective: 'Resolver restas simbólicas hasta 10.', difficulty: 3, mechanic: 'subStars', params: { mathMax: 10, targetItemIds: ['sub_10_4', 'sub_9_5', 'sub_10_6'] } },
      { title: 'Restas hasta 12', description: 'Decena inicial', objective: 'Restar cantidades de hasta 12.', difficulty: 4, mechanic: 'subVisual', params: { mathMax: 12, targetItemIds: ['sub_12_4', 'sub_11_5', 'sub_12_6'] } },
      { title: 'Restas hasta 15', description: 'Cálculo hasta 15', objective: 'Resolver restas hasta 15 sin apoyo gráfico.', difficulty: 4, mechanic: 'subStars', params: { mathMax: 15, targetItemIds: ['sub_15_5', 'sub_14_6', 'sub_13_4'] } },
      { title: 'Restas hasta 18', description: 'Cálculo hasta 18', objective: 'Resolver restas hasta 18.', difficulty: 5, mechanic: 'subStars', params: { mathMax: 18, targetItemIds: ['sub_18_6', 'sub_17_8', 'sub_16_7'] } },
      { title: 'Gran Reto Resta 20', description: 'Restas hasta 20', objective: 'Dominar restas completas hasta 20.', difficulty: 5, mechanic: 'subStars', params: { mathMax: 20, targetItemIds: ['sub_20_7', 'sub_19_8', 'sub_20_10'] } },
    ],

    escritura: [
      { title: 'Líneas y olas', description: 'Pre-escritura 1', objective: 'Controlar el dedo en líneas rectas y curvas suaves.', difficulty: 1, mechanic: 'trace', params: { writingCategory: 'trazos', targetItemIds: ['linea_horizontal', 'linea_vertical', 'ola'] } },
      { title: 'Zigzag y círculos', description: 'Pre-escritura 2', objective: 'Realizar cambios de dirección y círculos completos.', difficulty: 1, mechanic: 'trace', params: { writingCategory: 'trazos', targetItemIds: ['zigzag', 'circulo'] } },
      { title: 'Trazos libres guiados', description: 'Motricidad fina', objective: 'Completar todos los caminos básicos con precisión suave.', difficulty: 1, mechanic: 'trace', params: { writingCategory: 'trazos', targetItemIds: ['linea_horizontal', 'ola', 'zigzag', 'circulo'] } },
      { title: 'Vocales A, E, I', description: 'Primeras vocales', objective: 'Trazar las vocales A, E e I siguiendo el orden numerado.', difficulty: 2, mechanic: 'trace', params: { writingCategory: 'vocales', targetItemIds: ['vocal_A', 'vocal_E', 'vocal_I'] } },
      { title: 'Vocales O y U', description: 'Vocales curvas', objective: 'Trazar vocales redondeadas O y U.', difficulty: 2, mechanic: 'trace', params: { writingCategory: 'vocales', targetItemIds: ['vocal_O', 'vocal_U'] } },
      { title: 'Todas las vocales', description: 'A E I O U', objective: 'Escribir las 5 vocales con guía intermedia.', difficulty: 2, mechanic: 'trace', params: { writingCategory: 'vocales', targetItemIds: ['vocal_A', 'vocal_E', 'vocal_I', 'vocal_O', 'vocal_U'] } },
      { title: 'Números 1, 2 y 3', description: 'Primeros números', objective: 'Trazar los números 1, 2 y 3.', difficulty: 2, mechanic: 'trace', params: { writingCategory: 'numeros', targetItemIds: ['num_1', 'num_2', 'num_3'] } },
      { title: 'Números 4 y 5', description: 'Números 4–5', objective: 'Trazar los números 4 y 5 con dos trazos.', difficulty: 3, mechanic: 'trace', params: { writingCategory: 'numeros', targetItemIds: ['num_4', 'num_5'] } },
      { title: 'Números 1 al 5 completos', description: 'Cifras 1–5', objective: 'Escribir del 1 al 5 con guía más delgada.', difficulty: 3, mechanic: 'trace', params: { writingCategory: 'numeros', targetItemIds: ['num_1', 'num_2', 'num_3', 'num_4', 'num_5'] } },
      { title: 'Consonantes M y P', description: 'Trazar M y P', objective: 'Escribir las letras M y P.', difficulty: 3, mechanic: 'trace', params: { writingCategory: 'letras', targetItemIds: ['letra_M', 'letra_P'] } },
      { title: 'Consonantes S y L', description: 'Trazar S y L', objective: 'Escribir S curva y L recta.', difficulty: 3, mechanic: 'trace', params: { writingCategory: 'letras', targetItemIds: ['letra_S', 'letra_L'] } },
      { title: 'Consonantes D y T', description: 'Trazar D y T', objective: 'Escribir las letras D y T.', difficulty: 4, mechanic: 'trace', params: { writingCategory: 'letras', targetItemIds: ['letra_D', 'letra_T'] } },
      { title: 'Vocales sin pista ancha', description: 'Guía fina vocales', objective: 'Trazar vocales con menos apoyo visual.', difficulty: 4, mechanic: 'trace', params: { writingCategory: 'vocales', targetItemIds: ['vocal_A', 'vocal_E', 'vocal_O', 'vocal_U'] } },
      { title: 'Consonantes con guía fina', description: 'M P S L D T', objective: 'Escribir consonantes frecuentes con trazado fino.', difficulty: 5, mechanic: 'trace', params: { writingCategory: 'letras', targetItemIds: ['letra_M', 'letra_P', 'letra_S', 'letra_L', 'letra_D', 'letra_T'] } },
      { title: 'Taller de caligrafía', description: 'Repaso completo', objective: 'Trazar con soltura letras y números.', difficulty: 5, mechanic: 'trace', params: { writingCategory: 'numeros', targetItemIds: ['num_1', 'num_2', 'num_3', 'num_4', 'num_5'] } },
    ],

    memorama: [
      { title: '4 cartas · Imagen e imagen', description: '2 parejas visuales', objective: 'Comprender el volteo de parejas con 4 tarjetas del mundo.', difficulty: 1, mechanic: 'memory', params: { memoryVariant: 'imagen_imagen', memoryPairs: 2, targetItemIds: ['mem_img_2'] } },
      { title: '4 cartas · Letra y dibujo', description: '2 parejas ABC', objective: 'Emparejar letra inicial con su ilustración.', difficulty: 1, mechanic: 'memory', params: { memoryVariant: 'letra_dibujo', memoryPairs: 2, targetItemIds: ['mem_abc_2'] } },
      { title: '4 cartas · Número y cantidad', description: '2 parejas numéricas', objective: 'Asociar cifra y cantidad exacta contable.', difficulty: 1, mechanic: 'memory', params: { memoryVariant: 'numero_cantidad', memoryPairs: 2, targetItemIds: ['mem_num_2'] } },
      { title: '6 cartas · Letra y letra', description: '3 parejas A↔A', objective: 'Reconocer letras iguales en memoria visual.', difficulty: 2, mechanic: 'memory', params: { memoryVariant: 'letra_letra', memoryPairs: 3, targetItemIds: ['mem_ll_3'] } },
      { title: '6 cartas · Mayúscula/minúscula', description: '3 parejas A↔a', objective: 'Asociar mayúsculas y minúsculas jugando memorama.', difficulty: 2, mechanic: 'memory', params: { memoryVariant: 'mayus_minus', memoryPairs: 3, targetItemIds: ['mem_case_3'] } },
      { title: '6 cartas · Sonido e imagen', description: '3 parejas auditivas', objective: 'Escuchar una palabra y encontrar su dibujo.', difficulty: 2, mechanic: 'memory', params: { memoryVariant: 'sonido_imagen', memoryPairs: 3, targetItemIds: ['mem_si_3'] } },
      { title: '8 cartas · Sílaba y sílaba', description: '4 parejas MA↔MA', objective: 'Memorizar y emparejar sílabas básicas.', difficulty: 3, mechanic: 'memory', params: { memoryVariant: 'silaba_silaba', memoryPairs: 4, targetItemIds: ['mem_ss_4'] } },
      { title: '8 cartas · Sílaba e imagen', description: '4 parejas sílaba↔dibujo', objective: 'Asociar sílaba inicial con su dibujo correspondiente.', difficulty: 3, mechanic: 'memory', params: { memoryVariant: 'silaba_imagen', memoryPairs: 4, targetItemIds: ['mem_simg_4'] } },
      { title: '8 cartas · Sumas y resultados', description: '4 sumas inequívocas', objective: 'Asociar cada suma con su resultado único.', difficulty: 3, mechanic: 'memory', params: { memoryVariant: 'suma_resultado', memoryPairs: 4, targetItemIds: ['mem_sum_4'] } },
      { title: '12 cartas · Palabra e imagen', description: '6 parejas lectoras', objective: 'Leer palabras cortas y unirlas con su ilustración.', difficulty: 4, mechanic: 'memory', params: { memoryVariant: 'palabra_imagen', memoryPairs: 6, targetItemIds: ['mem_pi_6'] } },
      { title: '12 cartas · Restas y resultados', description: '6 restas inequívocas', objective: 'Resolver restas y emparejar su resultado único.', difficulty: 4, mechanic: 'memory', params: { memoryVariant: 'resta_resultado', memoryPairs: 6, targetItemIds: ['mem_res_6'] } },
      { title: '12 cartas · Sonido y letra', description: '6 parejas fonémicas', objective: 'Escuchar cada letra y encontrar su grafía.', difficulty: 4, mechanic: 'memory', params: { memoryVariant: 'sonido_letra', memoryPairs: 6, targetItemIds: ['mem_sl_6'] } },
      { title: '16 cartas · Palabra e imagen', description: '8 parejas lectoras', objective: 'Consolidar lectura rápida con 16 tarjetas.', difficulty: 5, mechanic: 'memory', params: { memoryVariant: 'palabra_imagen', memoryPairs: 8, targetItemIds: ['mem_pi_8'] } },
      { title: '20 cartas · Gran Memorama', description: '10 parejas ABC', objective: 'Tablero avanzado de 20 tarjetas.', difficulty: 5, mechanic: 'memory', params: { memoryVariant: 'letra_dibujo', memoryPairs: 10, targetItemIds: ['mem_abc_10'] } },
      { title: '24 cartas · Maestro Memoria', description: '12 parejas completas', objective: 'Reto experto de 24 tarjetas sin repeticiones.', difficulty: 5, mechanic: 'memory', params: { memoryVariant: 'mayus_minus', memoryPairs: 12, targetItemIds: ['mem_case_12'] } },
    ],

    rompecabezas: [
      { title: 'Rompecabezas 2 piezas', description: '2 mitades', objective: 'Unir las 2 mitades de una escena ilustrada.', difficulty: 1, mechanic: 'puzzle', params: { puzzleDifficulty: 1, puzzlePieces: 2, targetItemIds: ['puz_2_1'] } },
      { title: 'Rompecabezas 2×2 (1)', description: '4 piezas grandes', objective: 'Encajar 4 fragmentos reales de una escena con guía suave.', difficulty: 1, mechanic: 'puzzle', params: { puzzleDifficulty: 1, puzzlePieces: 4, targetItemIds: ['puz_4_1'] } },
      { title: 'Rompecabezas 2×2 (2)', description: '4 piezas sin guía', objective: 'Observar bordes y colores para armar 4 piezas.', difficulty: 1, mechanic: 'puzzle', params: { puzzleDifficulty: 1, puzzlePieces: 4, targetItemIds: ['puz_4_2'] } },
      { title: 'Rompecabezas 3×2 (1)', description: '6 piezas', objective: 'Armar una escena dividida en 6 fragmentos reales.', difficulty: 2, mechanic: 'puzzle', params: { puzzleDifficulty: 2, puzzlePieces: 6, targetItemIds: ['puz_6_1'] } },
      { title: 'Rompecabezas 3×2 (2)', description: '6 piezas', objective: 'Reconocer colores y formas en 6 partes.', difficulty: 2, mechanic: 'puzzle', params: { puzzleDifficulty: 2, puzzlePieces: 6, targetItemIds: ['puz_6_2'] } },
      { title: 'Rompecabezas 3×3 (1)', description: '9 piezas', objective: 'Armar una escena completa en cuadrícula de 3×3.', difficulty: 3, mechanic: 'puzzle', params: { puzzleDifficulty: 3, puzzlePieces: 9, targetItemIds: ['puz_9_1'] } },
      { title: 'Rompecabezas 3×3 (2)', description: '9 piezas', objective: 'Identificar esquinas, bordes y pieza central.', difficulty: 3, mechanic: 'puzzle', params: { puzzleDifficulty: 3, puzzlePieces: 9, targetItemIds: ['puz_9_2'] } },
      { title: 'Rompecabezas 4×3 (1)', description: '12 piezas', objective: 'Avanzar a 12 fragmentos con observación visual.', difficulty: 3, mechanic: 'puzzle', params: { puzzleDifficulty: 4, puzzlePieces: 12, targetItemIds: ['puz_12_1'] } },
      { title: 'Rompecabezas 4×3 (2)', description: '12 piezas', objective: 'Completar 12 piezas con seguridad espacial.', difficulty: 4, mechanic: 'puzzle', params: { puzzleDifficulty: 4, puzzlePieces: 12, targetItemIds: ['puz_12_2'] } },
      { title: 'Rompecabezas 4×4 (1)', description: '16 piezas', objective: 'Armar 16 piezas reales de una gran escena.', difficulty: 4, mechanic: 'puzzle', params: { puzzleDifficulty: 4, puzzlePieces: 16, targetItemIds: ['puz_16_1'] } },
      { title: 'Rompecabezas 4×4 (2)', description: '16 piezas libre', objective: 'Completar 16 piezas con vista previa opcional.', difficulty: 4, mechanic: 'puzzle', params: { puzzleDifficulty: 5, puzzlePieces: 16, targetItemIds: ['puz_16_2'] } },
      { title: 'Rompecabezas 5×5 (1)', description: '25 piezas', objective: 'Reto avanzado de 25 piezas con bandeja paginada.', difficulty: 5, mechanic: 'puzzle', params: { puzzleDifficulty: 5, puzzlePieces: 25, targetItemIds: ['puz_25_1'] } },
      { title: 'Rompecabezas 5×5 (2)', description: '25 piezas', objective: 'Consolidar el armado de 25 piezas.', difficulty: 5, mechanic: 'puzzle', params: { puzzleDifficulty: 5, puzzlePieces: 25, targetItemIds: ['puz_25_2'] } },
      { title: 'Rompecabezas 6×6 (1)', description: '36 piezas', objective: 'Gran desafío experto de 36 piezas.', difficulty: 5, mechanic: 'puzzle', params: { puzzleDifficulty: 5, puzzlePieces: 36, targetItemIds: ['puz_36_1'] } },
      { title: 'Maestro Rompecabezas', description: '36 piezas libre', objective: 'Dominar rompecabezas de hasta 36 piezas.', difficulty: 5, mechanic: 'puzzle', params: { puzzleDifficulty: 5, puzzlePieces: 36, targetItemIds: ['puz_36_2'] } },
    ],

    logica: [
      { title: '¿Dónde hay más?', description: 'Comparar 1–4', objective: 'Comparar visualmente dos grupos pequeños.', difficulty: 1, mechanic: 'compare', params: { logicKind: 'compare', targetItemIds: ['logic_compare_1'] } },
      { title: 'Patrones AB', description: 'A · B · A · ?', objective: 'Descubrir qué objeto sigue en un patrón alternado.', difficulty: 1, mechanic: 'pattern', params: { logicKind: 'pattern', targetItemIds: ['logic_pattern_1'] } },
      { title: 'Encuentra el intruso', description: 'El diferente', objective: 'Detectar el objeto distinto entre 4 dibujos.', difficulty: 1, mechanic: 'oddOne', params: { logicKind: 'oddOne', targetItemIds: ['logic_odd_1'] } },
      { title: 'Figuras geométricas', description: 'Círculo · Cuadrado · Triángulo', objective: 'Reconocer figuras geométricas y colores.', difficulty: 1, mechanic: 'shapes', params: { logicKind: 'shapes', targetItemIds: ['logic_shapes_1'] } },
      { title: 'Sombras mágicas', description: 'Asocia siluetas', objective: 'Relacionar cada figura con su sombra exacta.', difficulty: 2, mechanic: 'shadows', params: { logicKind: 'shadows', targetItemIds: ['logic_shadows_1'] } },
      { title: 'Clasificar grupos', description: '¿Dónde va?', objective: 'Agrupar objetos por familia o categoría.', difficulty: 2, mechanic: 'classify', params: { logicKind: 'classify', targetItemIds: ['logic_classify_1'] } },
      { title: 'Secuencias lógicas', description: 'Ordena el paso', objective: 'Ordenar qué sucede primero, después y al final.', difficulty: 2, mechanic: 'sequence', params: { logicKind: 'sequence', targetItemIds: ['logic_seq_1'] } },
      { title: 'Objeto oculto', description: 'Atención visual', objective: 'Localizar el objeto escondido dentro de la escena.', difficulty: 2, mechanic: 'hidden', params: { logicKind: 'hidden', targetItemIds: ['logic_hidden_1'] } },
      { title: 'Encuentra la diferencia', description: 'Observa dos escenas', objective: 'Comparar dos escenas y tocar lo que cambió.', difficulty: 3, mechanic: 'differences', params: { logicKind: 'differences', targetItemIds: ['logic_diff_1'] } },
      { title: 'Laberinto mágico', description: 'Encuentra el camino', objective: 'Guiar a tu amigo por el camino correcto hasta el tesoro.', difficulty: 3, mechanic: 'maze', params: { logicKind: 'maze', targetItemIds: ['logic_maze_1'] } },
      { title: 'Secuencia sonora', description: 'Escucha y repite', objective: 'Recordar y repetir una secuencia de sonidos en orden.', difficulty: 3, mechanic: 'soundSeq', params: { logicKind: 'soundSeq', targetItemIds: ['logic_sound_1'] } },
      { title: 'Patrones ABC', description: 'A · B · C · ?', objective: 'Completar patrones de 3 elementos repetidos.', difficulty: 4, mechanic: 'pattern', params: { logicKind: 'pattern', targetItemIds: ['logic_pattern_4'] } },
      { title: 'Diferencias finas', description: 'Observación avanzada', objective: 'Detectar cambios sutiles entre dos escenas.', difficulty: 4, mechanic: 'differences', params: { logicKind: 'differences', targetItemIds: ['logic_diff_2'] } },
      { title: 'Laberinto experto', description: 'Ruta larga', objective: 'Resolver un laberinto con varios giros.', difficulty: 5, mechanic: 'maze', params: { logicKind: 'maze', targetItemIds: ['logic_maze_2'] } },
      { title: 'Mente Detective', description: 'Mezcla lógica', objective: 'Superar retos combinados de lógica y memoria.', difficulty: 5, mechanic: 'soundSeq', params: { logicKind: 'soundSeq', targetItemIds: ['logic_sound_2'] } },
    ],

    cuentos: [
      { title: 'La luna y el sapo', description: 'Cuento nivel 1', objective: 'Escuchar, tocar palabras y responder comprensión del cuento 1.', difficulty: 1, mechanic: 'story', params: { storyId: 'luna_y_sapo', targetItemIds: ['q_luna_sapo_1'] } },
      { title: 'El jardín de las hadas', description: 'Cuento mágico', objective: 'Escuchar y comprender la aventura en el jardín luminoso.', difficulty: 1, mechanic: 'story', params: { storyId: 'jardin_hadas', targetItemIds: ['q_hadas_1'] } },
      { title: 'El dado del dinosaurio', description: 'Cuento con D y N', objective: 'Escuchar y comprender la historia del dinosaurio.', difficulty: 2, mechanic: 'story', params: { storyId: 'dado_dinosaurio', targetItemIds: ['q_dino_1'] } },
      { title: 'La sirena y la perla', description: 'Lectura y conteo', objective: 'Comprender un cuento que integra conteo en el mar.', difficulty: 2, mechanic: 'story', params: { storyId: 'sirena_perla', targetItemIds: ['q_sirena_1'] } },
      { title: 'El mono y el mapa', description: 'Decisiones y comprensión', objective: 'Elegir el camino del mono y recordar el inicio de la historia.', difficulty: 2, mechanic: 'story', params: { storyId: 'mono_mapa', targetItemIds: ['q_mono_mapa_1'] } },
      { title: 'El pingüino de cristal', description: 'Palacio de Hielo', objective: 'Escuchar la historia helada y responder preguntas.', difficulty: 2, mechanic: 'story', params: { storyId: 'pinguino_cristal', targetItemIds: ['q_pinguino_1'] } },
      { title: 'La mariposa y el faro', description: 'Cuento nivel 3', objective: 'Escuchar la narración, acompañar las palabras escritas y responder preguntas de comprensión.', difficulty: 3, mechanic: 'story', params: { storyId: 'mariposa_faro', targetItemIds: ['q_faro_1'] } },
      { title: 'El cohete de las estrellas', description: 'Aventura espacial', objective: 'Escuchar y comprender un viaje espacial interactivo.', difficulty: 3, mechanic: 'story', params: { storyId: 'cohete_estrellas', targetItemIds: ['q_cohete_1'] } },
      { title: 'Cuento y frase: Sapo', description: 'Lectura acompañada', objective: 'Escuchar y leer frases cortas sobre el sapo y la luna.', difficulty: 2, mechanic: 'phraseRead', readingModality: 'lectura_acompanada', params: { allowedFamilies: ['M', 'P', 'S', 'L', 'T', 'N'], targetItemIds: ['phrase_sapo_salta', 'phrase_sopa_mesa'] } },
      { title: 'Cuento y frase: Mono', description: 'Lectura acompañada', objective: 'Escuchar y leer frases del mono y el pato.', difficulty: 3, mechanic: 'phraseRead', readingModality: 'lectura_acompanada', params: { allowedFamilies: ['M', 'P', 'S', 'L', 'T', 'N'], targetItemIds: ['phrase_mono_mapa', 'phrase_pato_pelota'] } },
      { title: 'Relectura: Dinosaurio', description: 'Lectura acompañada', objective: 'Releer acompañando el texto y comprender la historia.', difficulty: 3, mechanic: 'story', readingModality: 'lectura_acompanada', params: { storyId: 'dado_dinosaurio', targetItemIds: ['q_dino_1'] } },
      { title: 'Relectura: Sirena', description: 'Lectura acompañada', objective: 'Practicar comprensión y conteo en el océano.', difficulty: 3, mechanic: 'story', readingModality: 'lectura_acompanada', params: { storyId: 'sirena_perla', targetItemIds: ['q_sirena_1'] } },
      { title: 'Frases de aventura', description: 'Oraciones acompañadas', objective: 'Comprender oraciones con gato, sirena y mariposa.', difficulty: 4, mechanic: 'phraseRead', readingModality: 'lectura_acompanada', params: { allowedFamilies: ['M', 'P', 'S', 'L', 'T', 'N', 'D', 'F', 'B', 'V', 'C', 'G', 'R', 'Ñ'], targetItemIds: ['phrase_gato_casa', 'phrase_sirena_corona'] } },
      { title: 'Relectura: Mariposa y faro', description: 'Lectura acompañada', objective: 'Releer las oraciones del faro con apoyo de la narración.', difficulty: 4, mechanic: 'story', readingModality: 'lectura_acompanada', params: { storyId: 'mariposa_faro', targetItemIds: ['q_faro_1'] } },
      { title: 'Gran Biblioteca LEA', description: 'Maratón de lectura', objective: 'Disfrutar y comprender el cuento espacial completo.', difficulty: 5, mechanic: 'story', readingModality: 'lectura_acompanada', params: { storyId: 'cohete_estrellas', targetItemIds: ['q_cohete_1'] } },
    ],
  };

  const levels: AdventureLevel[] = [];
  for (const area of ALL_AREAS) {
    const stages = blueprintsByArea[area.id];
    stages.forEach((bp, idx) => {
      const stageNumber = idx + 1;
      const id = `${area.id}_lv_${stageNumber}`;
      const prerequisites = stageNumber === 1 ? [] : [`${area.id}_lv_${stageNumber - 1}`];
      const readingModality: ReadingModality | undefined =
        bp.readingModality ??
        (area.id === 'silabas'
          ? 'lectura_autonoma'
          : area.id === 'cuentos'
            ? bp.mechanic === 'story' && stageNumber <= 8
              ? 'comprension_oral'
              : 'lectura_acompanada'
            : area.id === 'abc'
              ? bp.mechanic === 'phonological'
                ? 'comprension_oral'
                : 'lectura_acompanada'
              : area.id === 'mono'
                ? 'lectura_acompanada'
                : undefined);
      levels.push({
        id,
        area: area.id,
        stageNumber,
        title: bp.title,
        description: bp.description,
        objective: bp.objective,
        difficulty: bp.difficulty,
        mechanic: bp.mechanic,
        skillId: area.skillId,
        ...(readingModality ? { readingModality } : {}),
        prerequisites,
        params: bp.params,
      });
    });
  }
  return levels;
}

export const ADVENTURE_LEVELS: AdventureLevel[] = buildAdventureLevels();

export function getLevelsForArea(area: AreaId): AdventureLevel[] {
  return ADVENTURE_LEVELS.filter((l) => l.area === area);
}

export function getLevelById(levelId: string): AdventureLevel | undefined {
  return ADVENTURE_LEVELS.find((l) => l.id === levelId);
}

/**
 * Mastery threshold for unlocking the next level automatically:
 * Requires >= 70% autonomous accuracy so finishing with heavy hints or repeated errors
 * marks the stage as "practiced" (celebrated warmly!) without unlocking harder prerequisites prematurely.
 */
export const LEVEL_MASTERY_THRESHOLD = 70;

/** Hidden-card discovery and spatial construction are practice, not literacy tests. */
export function isCompletionBasedArea(area:AreaId):boolean {return area==='memorama'||area==='rompecabezas';}

export function didMasterLevel(autonomousAccuracy: number): boolean {
  return autonomousAccuracy >= LEVEL_MASTERY_THRESHOLD;
}

/**
 * A level is unlocked if:
 * - Stage 1 (no prerequisites), OR
 * - All prerequisites are mastered (in completedLevels), OR
 * - Parent explicitly enabled `parentUnlockAllLevels` (Práctica libre).
 */
export function isLevelUnlocked(
  level: AdventureLevel,
  completedLevels: string[],
  profile?: Pick<Profile, 'parentUnlockAllLevels'>,
): boolean {
  if (profile?.parentUnlockAllLevels) return true;
  if (level.prerequisites.length === 0) return true;
  const done = new Set(completedLevels);
  return level.prerequisites.every((req) => done.has(req));
}

/**
 * Explicit pedagogic state for every Adventure Map level (§11):
 * - locked: prerequisites not yet mastered
 * - mastered: completed with >= 70% autonomous accuracy (unless target items became due for review)
 * - needs_review: previously mastered, now has active confusions or overdue spaced review on target items
 * - practiced: played and finished, but below mastery threshold (gentle reinforcement recommended)
 * - in_progress: has some attempts on target items without finishing a session yet
 * - available: unlocked and ready to begin
 */
export function getLevelStatus(
  level: AdventureLevel,
  profile: Profile,
  now = Date.now(),
): LevelStatus {
  const completedSet = new Set(profile.completedLevels ?? []);
  const practicedSet = new Set(profile.practicedLevels ?? []);
  const unlocked = isLevelUnlocked(level, profile.completedLevels ?? [], profile);

  if (!unlocked) return 'locked';
  const evidence=(id:string)=>level.area==='escritura'&&id.startsWith('num_')?(profile.itemMastery?.['trace_'+id]??(profile.itemMastery?.[id]?.area==='escritura'?profile.itemMastery[id]:undefined)):profile.itemMastery?.[id];

  if (completedSet.has(level.id)) {
    const needsReview = level.params.targetItemIds.some((id) => {
      const rec = evidence(id);
      if (!rec || rec.attempts === 0) return false;
      const hasConfusions = Object.keys(rec.confusions ?? {}).length > 0;
      const weakRecent = rec.attempts >= 2 && rec.recentMastery < 65;
      const overdue = rec.nextReviewAt > 0 && rec.nextReviewAt <= now && rec.recentMastery < 85;
      return hasConfusions || weakRecent || overdue;
    });
    return needsReview ? 'needs_review' : 'mastered';
  }

  if (practicedSet.has(level.id)) {
    return 'practiced';
  }

  const hasAnyAttempt = level.params.targetItemIds.some((id) => (evidence(id)?.attempts ?? 0) > 0);
  if (hasAnyAttempt) {
    return 'in_progress';
  }

  return 'available';
}

/**
 * Picks the next recommended playable level for a profile:
 * prioritizes practiced/needs_review stages, priority areas from onboarding, weak recent mastery,
 * and balanced progression across core areas.
 */
/** Find an unmet reading prerequisite without revoking any earned levels. */
export function getReadingPrerequisite(level: AdventureLevel, profile: Profile): AdventureLevel | undefined {
  if (profile.parentUnlockAllLevels || (level.area!=='silabas'&&!(level.area==='cuentos'&&level.mechanic==='phraseRead'))) return undefined;
  const families=level.params.allowedFamilies ?? [];
  const missing=families.filter(f=>{
    const entries=SYLLABLE_FAMILIES[f]??[];
    return !entries.length || !entries.every(s=>{
      const e=profile.itemMastery?.[s.syllable];
      return e?.category==='syllable' && e.firstTryCorrect>=2 && e.recentMastery>=70;
    });
  });
  if(!missing.length) return undefined;
  const levels=getLevelsForArea('mono');
  const done=new Set(profile.completedLevels??[]);
  const matching=levels.filter(l=>l.params.allowedFamilies?.some(f=>missing.includes(f)));
  const target=matching.find(l=>!done.has(l.id))??matching[0];
  if(!target)return undefined;
  const chosen=levels.find(l=>!done.has(l.id)&&l.stageNumber<=target.stageNumber&&isLevelUnlocked(l,profile.completedLevels??[],profile))??target;
  const needed=(chosen.params.allowedFamilies??[]).flatMap(f=>SYLLABLE_FAMILIES[f]??[]).filter(s=>{const e=profile.itemMastery?.[s.syllable];return e?.category!=='syllable'||e.firstTryCorrect<2||e.recentMastery<70;}).map(s=>s.syllable);
  return needed.length?{...chosen,params:{...chosen.params,targetItemIds:needed}}:chosen;
}

function getNextLearningTarget(profile: Profile): AdventureLevel {
  const done = new Set(profile.completedLevels ?? []);
  const practiced = new Set(profile.practicedLevels ?? []);
  const priorityAreas = new Set(profile.priorityAreas ?? []);

  const unlockedPending = ADVENTURE_LEVELS.filter(
    (lv) => !done.has(lv.id) && isLevelUnlocked(lv, profile.completedLevels ?? [], profile),
  );

  if (unlockedPending.length === 0) {
    const needsReview = ADVENTURE_LEVELS.find((lv) => getLevelStatus(lv, profile) === 'needs_review');
    return needsReview ?? ADVENTURE_LEVELS[0];
  }

  // Resume the last explicitly chosen curriculum area before balancing unrelated areas.
  const last=profile.sessions?.[profile.sessions.length-1];
  if(last){
    const goal=last.returnToLevelId?getLevelById(last.returnToLevelId):undefined;
    if(goal&&(goal.area==='silabas'||goal.mechanic==='phraseRead')&&!done.has(goal.id)&&isLevelUnlocked(goal,profile.completedLevels??[],profile))return goal;
    const current=last.levelId?getLevelById(last.levelId):undefined;
    const same=(current&&!done.has(current.id)&&isLevelUnlocked(current,profile.completedLevels??[],profile)?current:undefined)
      ?? unlockedPending.find(l=>l.area===last.area);
    if(same)return same;
  }
  const scored = unlockedPending.map((lv) => {
    const sk = profile.skills[lv.skillId];
    const completedInArea = (profile.completedLevels ?? []).filter((id) =>
      id.startsWith(`${lv.area}_lv_`),
    ).length;
    const isCore = CORE_AREAS.some((c) => c.id === lv.area);
    let score = 0;
    if (practiced.has(lv.id)) score += 32;
    if (priorityAreas.has(lv.area)) score += 28;
    if (sk && sk.attempts >= 3 && sk.recentMastery < 70) score += 40;
    if (isCore) score += 15;
    score -= completedInArea * 4;
    score -= lv.stageNumber * 0.5;
    return { lv, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored[0].lv;
}

/** A guided detour has a named destination, so it never becomes an unrelated new path. */
export function getGuidedRecommendation(profile: Profile): {level: AdventureLevel;returnToLevelId?:string} {
  const goal=getNextLearningTarget(profile);
  const prerequisite=getReadingPrerequisite(goal,profile);
  return prerequisite?{level:prerequisite,returnToLevelId:goal.id}:{level:goal};
}
export function getNextRecommendedLevel(profile: Profile): AdventureLevel {
  return getGuidedRecommendation(profile).level;
}
