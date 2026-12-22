/**
 * Gobernanza léxica es-MX derivada de LEA_AUDITORIA_VOCABULARIO.csv (Fase 2: 618/618 revisadas).
 *
 * Preserva todos los IDs históricos en WORDS/DECODABLE_WORDS/PRACTICE_WORDS para no romper
 * migraciones, perfiles ni referencias históricas. Los bancos jugables activos (ACTIVE_*)
 * excluyen las 85 entradas retiradas, relegadas o pendientes de sustitución.
 *
 * Cumplimiento §40: los 34 reemplazos/refuerzos es-MX viven tipados en
 * PENDING_ES_MX_REPLACEMENTS (alias PROMOTED_ES_MX_REPLACEMENTS) con
 * audioStatus: 'integrado_muse' tras recibir sus MP3 de Muse (Lote 3 `1a8c318`).
 */

export type LexicalAuditAction =
  | 'CONSERVAR'
  | 'CORREGIR'
  | 'RELEGAR_ORAL'
  | 'SUSTITUIR'
  | 'RETIRAR_ACTIVO';

export interface LexicalCorrectionNote {
  id: string;
  currentWord: string;
  targetPhase: 'Fase 4.2' | 'Fase 5.5' | 'Fase 5.5/6' | 'Fase 6' | 'Fase 4.2/8';
  reason: string;
}

export type PendingEsMxArtStrategy =
  | { kind: 'reuse_existing_art'; artKey: string; refineInFase6?: boolean }
  | { kind: 'new_art_fase6'; artKey: string; visualBrief: string };

export interface PendingEsMxWordSpec {
  id: string;
  word: string;
  syllables: string[];
  mode: 'decodificable' | 'oral';
  requiredFamilies: string[];
  category: string;
  replacesLegacyId?: string;
  artStrategy: PendingEsMxArtStrategy;
  audioStatus: 'pendiente_muse' | 'integrado_muse';
}

/** 15 entradas retiradas del banco activo infantil (IDs históricos conservados). */
export const RETIRED_HISTORICAL_WORD_IDS: ReadonlySet<string> = new Set([
  'banana',
  'banera',
  'pupusa',
  'faro_luz',
  'valija',
  'ribete',
  'guiñapo',
  'botijo',
  'lucha',
  'faja',
  'mota',
  'fosa',
  'paño',
  'colada',
  'elmo',
]);

/** 41 entradas relegadas fuera del banco básico activo infantil (IDs históricos conservados). */
export const RELEGATED_EXPANSION_WORD_IDS: ReadonlySet<string> = new Set([
  'oral_nandu',
  'silo',
  'plisado',
  'dínamo',
  'batea',
  'bípedo',
  'jabato',
  'joropo',
  'brocado',
  'mijo',
  'pupa',
  'nabo',
  'veleta',
  'voto',
  'viruta',
  'novato',
  'balada',
  'batuta',
  'bobina',
  'bolero',
  'bóveda',
  'vega',
  'velada',
  'vinilo',
  'regata',
  'retina',
  'rotula',
  'ñame',
  'añejo',
  'capote',
  'casaca',
  'cuco',
  'trama',
  'tripa',
  'trusa',
  'brida',
  'canape',
  'muda',
  'mimosa',
  'remada',
  'fusible',
]);

/** 29 sustituciones es-MX aprobadas (ID histórico -> nuevo ID ya integrado con Lote 3 de Muse). */
export const LEGACY_TO_ES_MX_REPLACEMENT: Readonly<Record<string, string>> = {
  sesamo: 'ajonjoli',
  soda: 'refresco',
  nevera: 'refrigerador',
  rulo: 'ruleta',
  chopo: 'ocho_vocab',
  chupete: 'chupon',
  enchufe: 'clavija',
  coche: 'carro',
  chaqueta: 'chamarra',
  mopa: 'trapeador',
  pote: 'frasco',
  nata: 'crema',
  batido: 'licuado',
  voluta: 'pavo',
  guedeja: 'guerrero',
  babucha: 'pantufla',
  seta: 'hongo',
  tiza: 'gis',
  guisante: 'chicharo',
  pomo: 'perilla',
  polo: 'playera',
  saco: 'costal',
  quema: 'fogata',
  'púa': 'plumilla',
  pito: 'silbato',
  enfado: 'enojo',
  botica: 'farmacia',
  canita_popote: 'menique',
  tobogan: 'resbaladilla',
};

/** 29 IDs históricos marcados para sustitución por léxico natural es-MX. */
export const SUBSTITUTED_LEGACY_WORD_IDS: ReadonlySet<string> = new Set(
  Object.keys(LEGACY_TO_ES_MX_REPLACEMENT),
);

/** Unión exacta de las 85 entradas excluidas del banco activo infantil. */
export const EXCLUDED_FROM_ACTIVE_CHILD_DECK_IDS: ReadonlySet<string> = new Set([
  ...RETIRED_HISTORICAL_WORD_IDS,
  ...RELEGATED_EXPANSION_WORD_IDS,
  ...SUBSTITUTED_LEGACY_WORD_IDS,
]);

/** artKeys correspondientes a las 85 entradas excluidas (única diferencia id/artKey: oral_nandu -> nandu). */
export const EXCLUDED_FROM_ACTIVE_CHILD_DECK_ART_KEYS: ReadonlySet<string> = new Set(
  [...EXCLUDED_FROM_ACTIVE_CHILD_DECK_IDS].map((id) => (id === 'oral_nandu' ? 'nandu' : id)),
);

/**
 * Fase 6 (§40) -> integradas en Fase 11 (Lote 3 Muse `1a8c318`): 10 claves de arte nuevas
 * creadas para las sustituciones/refuerzos es-MX. Ya activas con audio Muse verificado.
 */
export const PENDING_ES_MX_NEW_ART_KEYS: ReadonlySet<string> = new Set([
  'ruleta',
  'ocho_vocab',
  'pavo',
  'guerrero',
  'menique',
  'lechuga',
  'ninera',
  'noche',
  'bicho',
  'feliz',
]);

/** 24 claves de arte reutilizadas por reemplazos es-MX promovidos en Fase 11 (Lote 3 Muse). */
export const PROMOTED_ES_MX_REUSED_ART_KEYS: ReadonlySet<string> = new Set([
  'sesamo',
  'soda',
  'nevera',
  'chupete',
  'enchufe',
  'coche',
  'chaqueta',
  'mopa',
  'pote',
  'nata',
  'batido',
  'babucha',
  'seta',
  'tiza',
  'guisante',
  'pomo',
  'polo',
  'saco',
  'quema',
  'púa',
  'pito',
  'enfado',
  'botica',
  'tobogan',
]);

/** 61 claves de arte que permanecen excluidas del flujo activo (85 excluidas - 24 reutilizadas). */
export const EXCLUDED_ART_KEYS_WITHOUT_PROMOTED_REUSE: ReadonlySet<string> = new Set(
  [...EXCLUDED_FROM_ACTIVE_CHILD_DECK_ART_KEYS].filter((k) => !PROMOTED_ES_MX_REUSED_ART_KEYS.has(k)),
);

export function isWordActiveForChild(id: string): boolean {
  return !EXCLUDED_FROM_ACTIVE_CHILD_DECK_IDS.has(id);
}

export function isArtKeyActiveForChild(artKey: string): boolean {
  return !EXCLUDED_ART_KEYS_WITHOUT_PROMOTED_REUSE.has(artKey);
}

/** 6 entradas clasificadas CORREGIR en la auditoría léxica, trazadas a su fase exacta. */
export const LEXICAL_CORRECTION_NOTES: readonly LexicalCorrectionNote[] = [
  {
    id: 'abc_waffle',
    currentWord: 'Waffle',
    targetPhase: 'Fase 4.2',
    reason: 'Revisar préstamo en ALPHABET (W) y su guía fonética/ejemplo es-MX sin romper abc_w.mp3 antes de revisión auditiva.',
  },
  {
    id: 'oral_yoyo',
    currentWord: 'yoyó',
    targetPhase: 'Fase 4.2/8',
    reason: 'Integrado en Fase 11 (Lote 3 Muse 1a8c318): ALPHABET y oral_yoyo usan "Yoyo"/"yoyo" con los 5 clips versionados (abc_y_v2.mp3, sel_y_v2.mp3, extra_e5f9b685.mp3, extra_8ecef39e.mp3, phono_practice_count_oral_yoyo_v2.mp3). Los 5 clips previos permanecen bloqueados y preservados en disco.',
  },
  {
    id: 'cometa',
    currentWord: 'COMETA',
    targetPhase: 'Fase 6',
    reason: 'El SVG actual dibuja un papalote (juguete); redibujar como cometa celeste (astro con cola brillante) para eliminar ambigüedad en México.',
  },
  {
    id: 'copa',
    currentWord: 'COPA',
    targetPhase: 'Fase 5.5/6',
    reason: 'El SVG actual dibuja un trofeo dorado que duplica trofeo_vocab y contradice frases como "lava la copa"; alinear arte y frases.',
  },
  {
    id: 'lima',
    currentWord: 'LIMA',
    targetPhase: 'Fase 6',
    reason: 'Par en espejo con oral_limon: redibujar como lima dulce mexicana amarillo-verdosa con ápice característico.',
  },
  {
    id: 'oral_limon',
    currentWord: 'limón',
    targetPhase: 'Fase 6',
    reason: 'Par en espejo con lima: redibujar como limón verde mexicano redondo en lugar de limón amarillo europeo.',
  },
];

/**
 * 34 reemplazos y refuerzos es-MX aprobados (29 sustituciones directas + 5 refuerzos decodificables/orales).
 * Integrados en Fase 11 tras recibir los 244 MP3 de Lote 3 de Muse (`1a8c318`).
 */
export const PENDING_ES_MX_REPLACEMENTS: readonly PendingEsMxWordSpec[] = [
  {
    id: 'ajonjoli',
    word: 'ajonjolí',
    syllables: ['a', 'jon', 'jo', 'lí'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Alimentos cotidianos',
    replacesLegacyId: 'sesamo',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'sesamo' },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'refresco',
    word: 'refresco',
    syllables: ['re', 'fres', 'co'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Alimentos cotidianos',
    replacesLegacyId: 'soda',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'soda' },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'refrigerador',
    word: 'refrigerador',
    syllables: ['re', 'fri', 'ge', 'ra', 'dor'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Casa y habitaciones',
    replacesLegacyId: 'nevera',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'nevera' },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'ruleta',
    word: 'ruleta',
    syllables: ['ru', 'le', 'ta'],
    mode: 'decodificable',
    requiredFamilies: ['R', 'L', 'T'],
    category: 'Juguetes',
    replacesLegacyId: 'rulo',
    artStrategy: {
      kind: 'new_art_fase6',
      artKey: 'ruleta',
      visualBrief: 'Ruleta infantil giratoria de colores pastel con flecha indicadora y base estable.',
    },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'ocho_vocab',
    word: 'ocho',
    syllables: ['o', 'cho'],
    mode: 'decodificable',
    requiredFamilies: ['CH'],
    category: 'Escuela',
    replacesLegacyId: 'chopo',
    artStrategy: {
      kind: 'new_art_fase6',
      artKey: 'ocho_vocab',
      visualBrief: 'Número 8 grande redondeado en estilo pastel con ocho puntitos suaves contables.',
    },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'chupon',
    word: 'chupón',
    syllables: ['chu', 'pón'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Objetos de uso diario',
    replacesLegacyId: 'chupete',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'chupete' },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'clavija',
    word: 'clavija',
    syllables: ['cla', 'vi', 'ja'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Casa y habitaciones',
    replacesLegacyId: 'enchufe',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'enchufe' },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'carro',
    word: 'carro',
    syllables: ['ca', 'rro'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Transporte',
    replacesLegacyId: 'coche',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'coche' },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'chamarra',
    word: 'chamarra',
    syllables: ['cha', 'ma', 'rra'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Ropa',
    replacesLegacyId: 'chaqueta',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'chaqueta' },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'trapeador',
    word: 'trapeador',
    syllables: ['tra', 'pe', 'a', 'dor'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Casa y habitaciones',
    replacesLegacyId: 'mopa',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'mopa' },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'frasco',
    word: 'frasco',
    syllables: ['fras', 'co'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Casa y habitaciones',
    replacesLegacyId: 'pote',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'pote', refineInFase6: true },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'crema',
    word: 'crema',
    syllables: ['cre', 'ma'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Alimentos cotidianos',
    replacesLegacyId: 'nata',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'nata' },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'licuado',
    word: 'licuado',
    syllables: ['li', 'cua', 'do'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Alimentos cotidianos',
    replacesLegacyId: 'batido',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'batido' },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'pavo',
    word: 'pavo',
    syllables: ['pa', 'vo'],
    mode: 'decodificable',
    requiredFamilies: ['P', 'V'],
    category: 'Animales',
    replacesLegacyId: 'voluta',
    artStrategy: {
      kind: 'new_art_fase6',
      artKey: 'pavo',
      visualBrief: 'Pavo (guajolote) amigable de plumaje café y abanico pastel con moco rojo suave.',
    },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'guerrero',
    word: 'guerrero',
    syllables: ['gue', 'rre', 'ro'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Oficios',
    replacesLegacyId: 'guedeja',
    artStrategy: {
      kind: 'new_art_fase6',
      artKey: 'guerrero',
      visualBrief: 'Guerrero infantil de cuento con casco redondeado y escudo de estrella, sin violencia.',
    },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'pantufla',
    word: 'pantufla',
    syllables: ['pan', 'tu', 'fla'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Ropa',
    replacesLegacyId: 'babucha',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'babucha' },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'hongo',
    word: 'hongo',
    syllables: ['hon', 'go'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Naturaleza',
    replacesLegacyId: 'seta',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'seta' },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'gis',
    word: 'gis',
    syllables: ['gis'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Útiles escolares',
    replacesLegacyId: 'tiza',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'tiza' },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'chicharo',
    word: 'chícharo',
    syllables: ['chí', 'cha', 'ro'],
    mode: 'decodificable',
    requiredFamilies: ['CH', 'R'],
    category: 'Frutas y verduras',
    replacesLegacyId: 'guisante',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'guisante' },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'perilla',
    word: 'perilla',
    syllables: ['pe', 'ri', 'lla'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Casa y habitaciones',
    replacesLegacyId: 'pomo',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'pomo' },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'playera',
    word: 'playera',
    syllables: ['pla', 'ye', 'ra'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Ropa',
    replacesLegacyId: 'polo',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'polo', refineInFase6: true },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'costal',
    word: 'costal',
    syllables: ['cos', 'tal'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Objetos de uso diario',
    replacesLegacyId: 'saco',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'saco' },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'fogata',
    word: 'fogata',
    syllables: ['fo', 'ga', 'ta'],
    mode: 'decodificable',
    requiredFamilies: ['F', 'G', 'T'],
    category: 'Naturaleza',
    replacesLegacyId: 'quema',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'quema', refineInFase6: true },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'plumilla',
    word: 'plumilla',
    syllables: ['plu', 'mi', 'lla'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Objetos de uso diario',
    replacesLegacyId: 'púa',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'púa' },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'silbato',
    word: 'silbato',
    syllables: ['sil', 'ba', 'to'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Deportes',
    replacesLegacyId: 'pito',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'pito' },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'enojo',
    word: 'enojo',
    syllables: ['e', 'no', 'jo'],
    mode: 'decodificable',
    requiredFamilies: ['N', 'J'],
    category: 'Emociones',
    replacesLegacyId: 'enfado',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'enfado' },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'farmacia',
    word: 'farmacia',
    syllables: ['far', 'ma', 'cia'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Objetos de uso diario',
    replacesLegacyId: 'botica',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'botica' },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'menique',
    word: 'meñique',
    syllables: ['me', 'ñi', 'que'],
    mode: 'decodificable',
    requiredFamilies: ['M', 'Ñ', 'C'],
    category: 'Cuerpo humano',
    replacesLegacyId: 'canita_popote',
    artStrategy: {
      kind: 'new_art_fase6',
      artKey: 'menique',
      visualBrief: 'Mano infantil abierta con el dedo meñique destacado suavemente con flecha o brillo pastel.',
    },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'resbaladilla',
    word: 'resbaladilla',
    syllables: ['res', 'ba', 'la', 'di', 'lla'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Juguetes',
    replacesLegacyId: 'tobogan',
    artStrategy: { kind: 'reuse_existing_art', artKey: 'tobogan' },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'lechuga',
    word: 'lechuga',
    syllables: ['le', 'chu', 'ga'],
    mode: 'decodificable',
    requiredFamilies: ['L', 'CH', 'G'],
    category: 'Frutas y verduras',
    artStrategy: {
      kind: 'new_art_fase6',
      artKey: 'lechuga',
      visualBrief: 'Lechuga fresca verde claro con hojas rizadas redondeadas en capas.',
    },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'ninera',
    word: 'niñera',
    syllables: ['ni', 'ñe', 'ra'],
    mode: 'decodificable',
    requiredFamilies: ['N', 'Ñ', 'R'],
    category: 'Oficios',
    artStrategy: {
      kind: 'new_art_fase6',
      artKey: 'ninera',
      visualBrief: 'Persona joven sonriente cuidando y leyendo un cuento a una niña o bebé.',
    },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'noche',
    word: 'noche',
    syllables: ['no', 'che'],
    mode: 'decodificable',
    requiredFamilies: ['N', 'CH'],
    category: 'Naturaleza',
    artStrategy: {
      kind: 'new_art_fase6',
      artKey: 'noche',
      visualBrief: 'Escena suave de cielo nocturno azul índigo pastel con luna creciente, nubes y estrellitas.',
    },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'bicho',
    word: 'bicho',
    syllables: ['bi', 'cho'],
    mode: 'decodificable',
    requiredFamilies: ['B', 'CH'],
    category: 'Animales',
    artStrategy: {
      kind: 'new_art_fase6',
      artKey: 'bicho',
      visualBrief: 'Insecto pequeño simpático tipo catarina o escarabajo pastel con antenitas sobre una hoja.',
    },
    audioStatus: 'integrado_muse',
  },
  {
    id: 'feliz',
    word: 'feliz',
    syllables: ['fe', 'liz'],
    mode: 'oral',
    requiredFamilies: [],
    category: 'Emociones',
    artStrategy: {
      kind: 'new_art_fase6',
      artKey: 'feliz',
      visualBrief: 'Carita infantil sonriente con mejillas rosadas y ojitos alegres en estilo pastel.',
    },
    audioStatus: 'integrado_muse',
  },
];

/** 34 reemplazos/refuerzos es-MX ya promovidos al banco activo tras integrar Lote 3 de Muse. */
export const PROMOTED_ES_MX_REPLACEMENTS: readonly PendingEsMxWordSpec[] = PENDING_ES_MX_REPLACEMENTS;
export const PROMOTED_ES_MX_WORD_IDS: ReadonlySet<string> = new Set(
  PROMOTED_ES_MX_REPLACEMENTS.map((spec) => spec.id),
);

/**
 * Fase 5 (F5.5/F5.6): Frases históricas excluidas de los pools jugables activos
 * por contener vocabulario retirado o pendiente de sustitución en Fase 2.
 * Se conservan sus IDs en DECODABLE_PHRASES (311) para audioCatalog y trazabilidad histórica.
 */
export const EXCLUDED_ACTIVE_PHRASE_IDS: ReadonlySet<string> = new Set([
  'phrase_exp_dame_pomo',
]);

export function isPhraseActiveForChild(phraseId: string): boolean {
  return !EXCLUDED_ACTIVE_PHRASE_IDS.has(phraseId);
}

/**
 * Fase 5 (F5.10): Claves del catálogo visual que representan verbos, adjetivos,
 * conceptos abstractos o numerales sin clip de palabra concreto. Se excluyen de
 * UNIQUE_IMAGE_GALLERY (hidden, shadows, soundSeq, oddOne, maze) y de los
 * distractores de EXPANDED_CLASSIFY_GROUPS sin retirarlas de sus ejercicios léxicos.
 */
export const NON_CONCRETE_IMAGE_ART_KEYS: ReadonlySet<string> = new Set([
  'plegable', 'dorado', 'morado', 'roto', 'cosido', 'plateado', 'plegado', 'duplica',
  'broma', 'futuro', 'envio', 'aseo', 'meta', 'vocales', 'uno', 'dos', 'trece', 'quince',
  'ocho_vocab', 'feliz', 'enfado',
  'corazon', 'rápido', 'entero', 'cumple', 'traba', 'fuga', 'eco', 'subida', 'truco',
  'saludo', 'risa', 'beso', 'paso', 'soplo', 'guiño', 'judo', 'sube', 'nada', 'toma',
  'trepa', 'trota', 'ensena', 'aplica', 'amasa', 'apaga', 'apila', 'cose', 'decora',
  'dibuja', 'lava', 'seca', 'mide', 'cava', 'pela', 'pide', 'saca', 'suda', 'tira',
  'toca', 'baja', 'reposa', 'sujeta',
]);

export function isConcreteImageArtKey(artKey: string): boolean {
  return isArtKeyActiveForChild(artKey) && !NON_CONCRETE_IMAGE_ART_KEYS.has(artKey);
}

/**
 * Fase 5 (F5.10): Partes del cuerpo, acciones o atributos que comparten categoría
 * en ILLUSTRATION_CATALOG pero no son miembros inequívocos para "Clasificar objetos".
 */
export const NON_CLASSIFY_MEMBER_ART_KEYS: Readonly<Record<string, ReadonlySet<string>>> = {
  animal: new Set(['joroba', 'galope', 'aleta', 'plumaje', 'manada', 'pata']),
  comida: new Set(['entero', 'cumple']),
  transporte: new Set(['rápido', 'vuelo']),
  lugar: new Set(['subida', 'piso']),
};

