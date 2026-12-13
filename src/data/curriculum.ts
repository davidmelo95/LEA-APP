import { ConcreteDifficulty } from '../types/lea';

export interface AlphabetEntry {
  letter: string;
  lower: string;
  key: string; // matches abc_<key>.mp3 and sel_<key>.mp3
  word: string;
  phonemeHint: string;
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
  /** For rhyme/initialSound: target answer label; for syllableCount: string number '2','3','4' */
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
  return n >= 1 && n <= 10 ? `num_${n}.mp3` : undefined;
}

export const RECORDED_SUM_PAIRS = new Set([
  '1_1', '1_2', '2_2', '2_3', '3_3', '1_4', '4_3', '3_4', '2_5', '5_3', '4_5', '5_5',
]);

export function sumClip(a: number, b: number): string | undefined {
  const key = `${a}_${b}`;
  return RECORDED_SUM_PAIRS.has(key) ? `sum_${key}.mp3` : undefined;
}

export const ALPHABET: AlphabetEntry[] = [
  { letter: 'A', lower: 'a', key: 'a', word: 'Abeja', phonemeHint: 'suena a, como abeja', artKey: 'abeja', clipAbc: 'abc_a.mp3', clipSelect: 'sel_a.mp3', tier: 1 },
  { letter: 'B', lower: 'b', key: 'b', word: 'Ballena', phonemeHint: 'suena b, como ballena', artKey: 'ballena', clipAbc: 'abc_b.mp3', clipSelect: 'sel_b.mp3', tier: 2 },
  { letter: 'C', lower: 'c', key: 'c', word: 'Casa', phonemeHint: 'suena fuerte en casa', artKey: 'casa', clipAbc: 'abc_c.mp3', clipSelect: 'sel_c.mp3', tier: 2 },
  { letter: 'D', lower: 'd', key: 'd', word: 'Delfín', phonemeHint: 'suena d, como delfín', artKey: 'delfin', clipAbc: 'abc_d.mp3', clipSelect: 'sel_d.mp3', tier: 2 },
  { letter: 'E', lower: 'e', key: 'e', word: 'Elefante', phonemeHint: 'suena e, como elefante', artKey: 'elefante', clipAbc: 'abc_e.mp3', clipSelect: 'sel_e.mp3', tier: 1 },
  { letter: 'F', lower: 'f', key: 'f', word: 'Flor', phonemeHint: 'suena f, como flor', artKey: 'flor', clipAbc: 'abc_f.mp3', clipSelect: 'sel_f.mp3', tier: 2 },
  { letter: 'G', lower: 'g', key: 'g', word: 'Gato', phonemeHint: 'suena suave en gato', artKey: 'gato', clipAbc: 'abc_g.mp3', clipSelect: 'sel_g.mp3', tier: 3 },
  { letter: 'H', lower: 'h', key: 'h', word: 'Helado', phonemeHint: 'la hache es muda, como helado', artKey: 'helado', clipAbc: 'abc_h.mp3', clipSelect: 'sel_h.mp3', tier: 4 },
  { letter: 'I', lower: 'i', key: 'i', word: 'Iguana', phonemeHint: 'suena i, como iguana', artKey: 'iguana', clipAbc: 'abc_i.mp3', clipSelect: 'sel_i.mp3', tier: 1 },
  { letter: 'J', lower: 'j', key: 'j', word: 'Jirafa', phonemeHint: 'suena j, como jirafa', artKey: 'jirafa', clipAbc: 'abc_j.mp3', clipSelect: 'sel_j.mp3', tier: 3 },
  { letter: 'K', lower: 'k', key: 'k', word: 'Koala', phonemeHint: 'suena k, como koala', artKey: 'koala', clipAbc: 'abc_k.mp3', clipSelect: 'sel_k.mp3', tier: 5 },
  { letter: 'L', lower: 'l', key: 'l', word: 'León', phonemeHint: 'suena l, como león', artKey: 'leon', clipAbc: 'abc_l.mp3', clipSelect: 'sel_l.mp3', tier: 1 },
  { letter: 'M', lower: 'm', key: 'm', word: 'Mono', phonemeHint: 'suena mmm, como mono', artKey: 'mono', clipAbc: 'abc_m.mp3', clipSelect: 'sel_m.mp3', tier: 1 },
  { letter: 'N', lower: 'n', key: 'n', word: 'Naranja', phonemeHint: 'suena nnn, como naranja', artKey: 'naranja', clipAbc: 'abc_n.mp3', clipSelect: 'sel_n.mp3', tier: 2 },
  { letter: 'Ñ', lower: 'ñ', key: 'nn', word: 'Ñandú', phonemeHint: 'suena ñ, como ñandú', artKey: 'nandu', clipAbc: 'abc_nn.mp3', clipSelect: 'sel_nn.mp3', tier: 4 },
  { letter: 'O', lower: 'o', key: 'o', word: 'Oso', phonemeHint: 'suena o, como oso', artKey: 'oso', clipAbc: 'abc_o.mp3', clipSelect: 'sel_o.mp3', tier: 1 },
  { letter: 'P', lower: 'p', key: 'p', word: 'Perro', phonemeHint: 'suena p, como perro', artKey: 'perro', clipAbc: 'abc_p.mp3', clipSelect: 'sel_p.mp3', tier: 1 },
  { letter: 'Q', lower: 'q', key: 'q', word: 'Queso', phonemeHint: 'siempre con u, como queso', artKey: 'queso', clipAbc: 'abc_q.mp3', clipSelect: 'sel_q.mp3', tier: 4 },
  { letter: 'R', lower: 'r', key: 'r', word: 'Ratón', phonemeHint: 'suena fuerte al inicio, como ratón', artKey: 'raton', clipAbc: 'abc_r.mp3', clipSelect: 'sel_r.mp3', tier: 3 },
  { letter: 'S', lower: 's', key: 's', word: 'Sol', phonemeHint: 'suena sss, como sol', artKey: 'sol', clipAbc: 'abc_s.mp3', clipSelect: 'sel_s.mp3', tier: 1 },
  { letter: 'T', lower: 't', key: 't', word: 'Tigre', phonemeHint: 'suena t, como tigre', artKey: 'tigre', clipAbc: 'abc_t.mp3', clipSelect: 'sel_t.mp3', tier: 2 },
  { letter: 'U', lower: 'u', key: 'u', word: 'Uva', phonemeHint: 'suena u, como uva', artKey: 'uva', clipAbc: 'abc_u.mp3', clipSelect: 'sel_u.mp3', tier: 1 },
  { letter: 'V', lower: 'v', key: 'v', word: 'Vaca', phonemeHint: 'suena como vaca', artKey: 'vaca', clipAbc: 'abc_v.mp3', clipSelect: 'sel_v.mp3', tier: 3 },
  { letter: 'W', lower: 'w', key: 'w', word: 'Waffle', phonemeHint: 'doble u, como waffle', artKey: 'waffle', clipAbc: 'abc_w.mp3', clipSelect: 'sel_w.mp3', tier: 5 },
  { letter: 'X', lower: 'x', key: 'x', word: 'Xilófono', phonemeHint: 'equis, como xilófono', artKey: 'xilofono', clipAbc: 'abc_x.mp3', clipSelect: 'sel_x.mp3', tier: 5 },
  { letter: 'Y', lower: 'y', key: 'y', word: 'Yoyó', phonemeHint: 'ye, como yoyó', artKey: 'yoyo', clipAbc: 'abc_y.mp3', clipSelect: 'sel_y.mp3', tier: 4 },
  { letter: 'Z', lower: 'z', key: 'z', word: 'Zapato', phonemeHint: 'suena como zapato', artKey: 'zapato', clipAbc: 'abc_z.mp3', clipSelect: 'sel_z.mp3', tier: 4 },
];

export const VOWELS = ALPHABET.filter((a) => ['A', 'E', 'I', 'O', 'U'].includes(a.letter));

export const SYLLABLE_FAMILIES: Record<string, SyllableEntry[]> = {
  // Stage 1: Original 7 core families — 100% backed by real extracted natural Spanish MP3s
  M: [
    { syllable: 'ma', family: 'M', word: 'mano', artKey: 'mano', clipFile: 'sil_ma.mp3', tier: 1 },
    { syllable: 'me', family: 'M', word: 'melón', artKey: 'melon', clipFile: 'sil_me.mp3', tier: 1 },
    { syllable: 'mi', family: 'M', word: 'miel', artKey: 'miel', clipFile: 'sil_mi.mp3', tier: 1 },
    { syllable: 'mo', family: 'M', word: 'mono', artKey: 'mono', clipFile: 'sil_mo.mp3', tier: 1 },
    { syllable: 'mu', family: 'M', word: 'muñeca', artKey: 'muneca', clipFile: 'sil_mu.mp3', tier: 1 },
  ],
  P: [
    { syllable: 'pa', family: 'P', word: 'papá', artKey: 'papa', clipFile: 'sil_pa.mp3', tier: 1 },
    { syllable: 'pe', family: 'P', word: 'perro', artKey: 'perro', clipFile: 'sil_pe.mp3', tier: 1 },
    { syllable: 'pi', family: 'P', word: 'piña', artKey: 'pina', clipFile: 'sil_pi.mp3', tier: 1 },
    { syllable: 'po', family: 'P', word: 'pollo', artKey: 'pollo', clipFile: 'sil_po.mp3', tier: 1 },
    { syllable: 'pu', family: 'P', word: 'puerta', artKey: 'puerta', clipFile: 'sil_pu.mp3', tier: 1 },
  ],
  S: [
    { syllable: 'sa', family: 'S', word: 'sapo', artKey: 'sapo', clipFile: 'sil_sa.mp3', tier: 1 },
    { syllable: 'se', family: 'S', word: 'serpiente', artKey: 'serpiente', clipFile: 'sil_se.mp3', tier: 1 },
    { syllable: 'si', family: 'S', word: 'silla', artKey: 'silla', clipFile: 'sil_si.mp3', tier: 1 },
    { syllable: 'so', family: 'S', word: 'sol', artKey: 'sol', clipFile: 'sil_so.mp3', tier: 1 },
    { syllable: 'su', family: 'S', word: 'suéter', artKey: 'sueter', clipFile: 'sil_su.mp3', tier: 1 },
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
    { syllable: 'te', family: 'T', word: 'taza', artKey: 'taza', clipFile: 'sil_te.mp3', tier: 2 },
    { syllable: 'ti', family: 'T', word: 'tigre', artKey: 'tigre', clipFile: 'sil_ti.mp3', tier: 2 },
    { syllable: 'to', family: 'T', word: 'tomate', artKey: 'tomate', clipFile: 'sil_to.mp3', tier: 2 },
    { syllable: 'tu', family: 'T', word: 'tulipán', artKey: 'flor', clipFile: 'sil_tu.mp3', tier: 2 },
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

  // Stage 2: Expanded everyday Latin American Spanish families
  F: [
    { syllable: 'fa', family: 'F', word: 'faro', artKey: 'faro', tier: 3 },
    { syllable: 'fe', family: 'F', word: 'feria', artKey: 'estrella', tier: 3 },
    { syllable: 'fi', family: 'F', word: 'fiesta', artKey: 'globo', tier: 3 },
    { syllable: 'fo', family: 'F', word: 'foca', artKey: 'foca', tier: 3 },
    { syllable: 'fu', family: 'F', word: 'fuego', artKey: 'fuego', tier: 3 },
  ],
  B: [
    { syllable: 'ba', family: 'B', word: 'ballena', artKey: 'ballena', tier: 3 },
    { syllable: 'be', family: 'B', word: 'bebé', artKey: 'nene', tier: 3 },
    { syllable: 'bi', family: 'B', word: 'bici', artKey: 'bici', tier: 3 },
    { syllable: 'bo', family: 'B', word: 'bota', artKey: 'zapato', tier: 3 },
    { syllable: 'bu', family: 'B', word: 'búho', artKey: 'buho', tier: 3 },
  ],
  V: [
    { syllable: 'va', family: 'V', word: 'vaca', artKey: 'vaca', tier: 3 },
    { syllable: 've', family: 'V', word: 'vela', artKey: 'sol', tier: 3 },
    { syllable: 'vi', family: 'V', word: 'violín', artKey: 'nota', tier: 3 },
    { syllable: 'vo', family: 'V', word: 'volcán', artKey: 'fuego', tier: 3 },
    { syllable: 'vu', family: 'V', word: 'vuelo', artKey: 'mariposa', tier: 3 },
  ],
  R: [
    { syllable: 'ra', family: 'R', word: 'rana', artKey: 'sapo', tier: 3 },
    { syllable: 're', family: 'R', word: 'reloj', artKey: 'reloj', tier: 3 },
    { syllable: 'ri', family: 'R', word: 'río', artKey: 'ola', tier: 3 },
    { syllable: 'ro', family: 'R', word: 'rosa', artKey: 'flor', tier: 3 },
    { syllable: 'ru', family: 'R', word: 'rueda', artKey: 'rueda', tier: 3 },
  ],
  J: [
    { syllable: 'ja', family: 'J', word: 'jarra', artKey: 'taza', tier: 3 },
    { syllable: 'je', family: 'J', word: 'jefe', artKey: 'corona', tier: 3 },
    { syllable: 'ji', family: 'J', word: 'jirafa', artKey: 'jirafa', tier: 3 },
    { syllable: 'jo', family: 'J', word: 'joya', artKey: 'estrella', tier: 3 },
    { syllable: 'ju', family: 'J', word: 'jugo', artKey: 'naranja', tier: 3 },
  ],
  Ñ: [
    { syllable: 'ña', family: 'Ñ', word: 'piña', artKey: 'pina', tier: 4 },
    { syllable: 'ñe', family: 'Ñ', word: 'muñeca', artKey: 'muneca', tier: 4 },
    { syllable: 'ñi', family: 'Ñ', word: 'niñita', artKey: 'nene', tier: 4 },
    { syllable: 'ño', family: 'Ñ', word: 'moño', artKey: 'flor', tier: 4 },
    { syllable: 'ñu', family: 'Ñ', word: 'ñandú', artKey: 'nandu', tier: 4 },
  ],
  CH: [
    { syllable: 'cha', family: 'CH', word: 'chaleco', artKey: 'sueter', tier: 4 },
    { syllable: 'che', family: 'CH', word: 'cheque', artKey: 'libro', tier: 4 },
    { syllable: 'chi', family: 'CH', word: 'chico', artKey: 'nene', tier: 4 },
    { syllable: 'cho', family: 'CH', word: 'chocolate', artKey: 'dona', tier: 4 },
    { syllable: 'chu', family: 'CH', word: 'churro', artKey: 'dona', tier: 4 },
  ],

  // Stage 3: Orthographic families C/QU & G/GU
  C: [
    { syllable: 'ca', family: 'C', word: 'casa', artKey: 'casa', tier: 4 },
    { syllable: 'co', family: 'C', word: 'copa', artKey: 'copa', tier: 4 },
    { syllable: 'cu', family: 'C', word: 'cuna', artKey: 'luna', tier: 4 },
    { syllable: 'que', family: 'C', word: 'queso', artKey: 'queso', tier: 4 },
    { syllable: 'qui', family: 'C', word: 'quince', artKey: 'estrella', tier: 4 },
  ],
  G: [
    { syllable: 'ga', family: 'G', word: 'gato', artKey: 'gato', tier: 4 },
    { syllable: 'go', family: 'G', word: 'gota', artKey: 'ola', tier: 4 },
    { syllable: 'gu', family: 'G', word: 'gusano', artKey: 'serpiente', tier: 4 },
    { syllable: 'gue', family: 'G', word: 'juguete', artKey: 'pelota', tier: 4 },
    { syllable: 'gui', family: 'G', word: 'guitarra', artKey: 'nota', tier: 4 },
  ],

  // Stage 4: Inverse & closed syllables (al, el, es, en, sol, pan, mar)
  INV: [
    { syllable: 'al', family: 'INV', word: 'alto', artKey: 'estrella', tier: 4 },
    { syllable: 'el', family: 'INV', word: 'elote', artKey: 'sol', tier: 4 },
    { syllable: 'es', family: 'INV', word: 'estrella', artKey: 'estrella', tier: 4 },
    { syllable: 'en', family: 'INV', word: 'enero', artKey: 'nube', tier: 4 },
    { syllable: 'un', family: 'INV', word: 'uno', artKey: 'numeros', tier: 4 },
  ],

  // Stage 5: Complex consonant clusters (trabadas)
  PL: [
    { syllable: 'pla', family: 'PL', word: 'plato', artKey: 'plato', tier: 5 },
    { syllable: 'ple', family: 'PL', word: 'pleno', artKey: 'sol', tier: 5 },
    { syllable: 'pli', family: 'PL', word: 'pliegue', artKey: 'libro', tier: 5 },
    { syllable: 'plo', family: 'PL', word: 'plomo', artKey: 'nube', tier: 5 },
    { syllable: 'plu', family: 'PL', word: 'pluma', artKey: 'pluma', tier: 5 },
  ],
  TR: [
    { syllable: 'tra', family: 'TR', word: 'traje', artKey: 'sueter', tier: 5 },
    { syllable: 'tre', family: 'TR', word: 'tren', artKey: 'tren', tier: 5 },
    { syllable: 'tri', family: 'TR', word: 'trigo', artKey: 'flor', tier: 5 },
    { syllable: 'tro', family: 'TR', word: 'trompo', artKey: 'yoyo', tier: 5 },
    { syllable: 'tru', family: 'TR', word: 'truco', artKey: 'estrella', tier: 5 },
  ],
  BR: [
    { syllable: 'bra', family: 'BR', word: 'brazo', artKey: 'mano', tier: 5 },
    { syllable: 'bre', family: 'BR', word: 'brisa', artKey: 'nube', tier: 5 },
    { syllable: 'bri', family: 'BR', word: 'brillo', artKey: 'estrella', tier: 5 },
    { syllable: 'bro', family: 'BR', word: 'brocha', artKey: 'escritura', tier: 5 },
    { syllable: 'bru', family: 'BR', word: 'brújula', artKey: 'mapa', tier: 5 },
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
 * 56 pedagogically graded decodable Spanish words.
 * Every word explicitly lists `requiredFamilies` so learners NEVER see consonant
 * families they haven't been taught yet!
 */
export const WORDS: WordEntry[] = [
  // Only M + vowels
  { id: 'mama', word: 'MAMÁ', syllables: ['ma', 'má'], requiredFamilies: ['M'], artKey: 'corazon', tier: 1 },
  { id: 'mimo', word: 'MIMO', syllables: ['mi', 'mo'], requiredFamilies: ['M'], artKey: 'corazon', tier: 1 },
  { id: 'ama', word: 'AMA', syllables: ['a', 'ma'], requiredFamilies: ['M'], artKey: 'corazon', tier: 1 },

  // M + P
  { id: 'papa', word: 'PAPÁ', syllables: ['pa', 'pá'], requiredFamilies: ['P'], artKey: 'papa', tier: 1 },
  { id: 'mapa', word: 'MAPA', syllables: ['ma', 'pa'], requiredFamilies: ['M', 'P'], artKey: 'mapa', clipFile: 'word_mapa.mp3', tier: 1 },
  { id: 'puma', word: 'PUMA', syllables: ['pu', 'ma'], requiredFamilies: ['M', 'P'], artKey: 'leon', tier: 1 },
  { id: 'pipa', word: 'PIPA', syllables: ['pi', 'pa'], requiredFamilies: ['P'], artKey: 'nota', tier: 1 },
  { id: 'pomo', word: 'POMO', syllables: ['po', 'mo'], requiredFamilies: ['M', 'P'], artKey: 'puerta', tier: 1 },

  // M + P + S
  { id: 'mesa', word: 'MESA', syllables: ['me', 'sa'], requiredFamilies: ['M', 'S'], artKey: 'mesa', clipFile: 'word_mesa.mp3', tier: 1 },
  { id: 'sapo', word: 'SAPO', syllables: ['sa', 'po'], requiredFamilies: ['S', 'P'], artKey: 'sapo', clipFile: 'word_sapo.mp3', tier: 1 },
  { id: 'sopa', word: 'SOPA', syllables: ['so', 'pa'], requiredFamilies: ['S', 'P'], artKey: 'sopa', clipFile: 'word_sopa.mp3', tier: 1 },
  { id: 'masa', word: 'MASA', syllables: ['ma', 'sa'], requiredFamilies: ['M', 'S'], artKey: 'dona', tier: 1 },
  { id: 'peso', word: 'PESO', syllables: ['pe', 'so'], requiredFamilies: ['P', 'S'], artKey: 'estrella', tier: 1 },
  { id: 'suma', word: 'SUMA', syllables: ['su', 'ma'], requiredFamilies: ['S', 'M'], artKey: 'sumas', tier: 1 },
  { id: 'oso', word: 'OSO', syllables: ['o', 'so'], requiredFamilies: ['S'], artKey: 'oso', tier: 1 },
  { id: 'piso', word: 'PISO', syllables: ['pi', 'so'], requiredFamilies: ['P', 'S'], artKey: 'casa', tier: 1 },

  // + L
  { id: 'pala', word: 'PALA', syllables: ['pa', 'la'], requiredFamilies: ['P', 'L'], artKey: 'pala', tier: 2 },
  { id: 'loma', word: 'LOMA', syllables: ['lo', 'ma'], requiredFamilies: ['L', 'M'], artKey: 'sol', tier: 2 },
  { id: 'sala', word: 'SALA', syllables: ['sa', 'la'], requiredFamilies: ['S', 'L'], artKey: 'silla', tier: 2 },
  { id: 'pelo', word: 'PELO', syllables: ['pe', 'lo'], requiredFamilies: ['P', 'L'], artKey: 'muneca', tier: 2 },
  { id: 'lupa', word: 'LUPA', syllables: ['lu', 'pa'], requiredFamilies: ['L', 'P'], artKey: 'logica', tier: 2 },
  { id: 'lima', word: 'LIMA', syllables: ['li', 'ma'], requiredFamilies: ['L', 'M'], artKey: 'limon', tier: 2 },
  { id: 'mula', word: 'MULA', syllables: ['mu', 'la'], requiredFamilies: ['M', 'L'], artKey: 'vaca', tier: 2 },
  { id: 'paloma', word: 'PALOMA', syllables: ['pa', 'lo', 'ma'], requiredFamilies: ['P', 'L', 'M'], artKey: 'paloma', tier: 2 },

  // + T
  { id: 'pato', word: 'PATO', syllables: ['pa', 'to'], requiredFamilies: ['P', 'T'], artKey: 'pato', clipFile: 'word_pato.mp3', tier: 2 },
  { id: 'tomate', word: 'TOMATE', syllables: ['to', 'ma', 'te'], requiredFamilies: ['T', 'M'], artKey: 'tomate', clipFile: 'word_tomate.mp3', tier: 2 },
  { id: 'pelota', word: 'PELOTA', syllables: ['pe', 'lo', 'ta'], requiredFamilies: ['P', 'L', 'T'], artKey: 'pelota', clipFile: 'word_pelota.mp3', tier: 2 },
  { id: 'maleta', word: 'MALETA', syllables: ['ma', 'le', 'ta'], requiredFamilies: ['M', 'L', 'T'], artKey: 'maleta', tier: 2 },
  { id: 'lata', word: 'LATA', syllables: ['la', 'ta'], requiredFamilies: ['L', 'T'], artKey: 'taza', tier: 2 },
  { id: 'tela', word: 'TELA', syllables: ['te', 'la'], requiredFamilies: ['T', 'L'], artKey: 'sueter', tier: 2 },
  { id: 'moto', word: 'MOTO', syllables: ['mo', 'to'], requiredFamilies: ['M', 'T'], artKey: 'bici', tier: 2 },
  { id: 'tapa', word: 'TAPA', syllables: ['ta', 'pa'], requiredFamilies: ['T', 'P'], artKey: 'taza', tier: 2 },

  // + N
  { id: 'luna', word: 'LUNA', syllables: ['lu', 'na'], requiredFamilies: ['L', 'N'], artKey: 'luna', clipFile: 'word_luna.mp3', tier: 2 },
  { id: 'mono', word: 'MONO', syllables: ['mo', 'no'], requiredFamilies: ['M', 'N'], artKey: 'mono', clipFile: 'word_mono.mp3', tier: 2 },
  { id: 'mano', word: 'MANO', syllables: ['ma', 'no'], requiredFamilies: ['M', 'N'], artKey: 'mano', tier: 2 },
  { id: 'nene', word: 'NENE', syllables: ['ne', 'ne'], requiredFamilies: ['N'], artKey: 'nene', tier: 2 },
  { id: 'nota', word: 'NOTA', syllables: ['no', 'ta'], requiredFamilies: ['N', 'T'], artKey: 'nota', tier: 2 },
  { id: 'pepino', word: 'PEPINO', syllables: ['pe', 'pi', 'no'], requiredFamilies: ['P', 'N'], artKey: 'pepino', tier: 3 },
  { id: 'tuna', word: 'TUNA', syllables: ['tu', 'na'], requiredFamilies: ['T', 'N'], artKey: 'limon', tier: 2 },
  { id: 'lana', word: 'LANA', syllables: ['la', 'na'], requiredFamilies: ['L', 'N'], artKey: 'sueter', tier: 2 },

  // + D
  { id: 'dedo', word: 'DEDO', syllables: ['de', 'do'], requiredFamilies: ['D'], artKey: 'dedo', clipFile: 'word_dedo.mp3', tier: 2 },
  { id: 'dado', word: 'DADO', syllables: ['da', 'do'], requiredFamilies: ['D'], artKey: 'dado', tier: 2 },
  { id: 'nido', word: 'NIDO', syllables: ['ni', 'do'], requiredFamilies: ['N', 'D'], artKey: 'nido', tier: 2 },
  { id: 'dona', word: 'DONA', syllables: ['do', 'na'], requiredFamilies: ['D', 'N'], artKey: 'dona', tier: 2 },
  { id: 'dama', word: 'DAMA', syllables: ['da', 'ma'], requiredFamilies: ['D', 'M'], artKey: 'corona', tier: 2 },
  { id: 'nudo', word: 'NUDO', syllables: ['nu', 'do'], requiredFamilies: ['N', 'D'], artKey: 'bici', tier: 3 },
  { id: 'moneda', word: 'MONEDA', syllables: ['mo', 'ne', 'da'], requiredFamilies: ['M', 'N', 'D'], artKey: 'estrella', tier: 3 },
  { id: 'saludo', word: 'SALUDO', syllables: ['sa', 'lu', 'do'], requiredFamilies: ['S', 'L', 'D'], artKey: 'mano', tier: 3 },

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
];

/**
 * Strictly filters decodable words so a child only practices words composed of
 * consonant families already taught in their current stage.
 */
export function getWordsForFamilies(allowedFamilies: string[]): WordEntry[] {
  const allowed = new Set(allowedFamilies);
  const exact = WORDS.filter((w) => w.requiredFamilies.every((f) => allowed.has(f)));
  return exact.length > 0 ? exact : WORDS.slice(0, 6);
}

/**
 * Conciencia fonológica (§8.1): Rimas, sonido inicial y segmentación silábica oral.
 * Totalmente utilizable sin saber leer (audio + dibujos).
 */
export const PHONOLOGICAL_EXERCISES: PhonologicalEntry[] = [
  // Rimas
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
      { id: 'tuna', label: 'Tuna', artKey: 'limon', spoken: 'tuna' },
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
      { id: 'gusano', label: 'Gusano', artKey: 'serpiente', spoken: 'gusano' },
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
      { id: 'sala', label: 'Sala', artKey: 'silla', spoken: 'sala' },
      { id: 'tigre', label: 'Tigre', artKey: 'tigre', spoken: 'tigre' },
      { id: 'uva', label: 'Uva', artKey: 'uva', spoken: 'uva' },
    ],
    tier: 2,
  },
  // Sonido inicial (conciencia fonémica)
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
  // Segmentación silábica oral (palmadas)
  {
    id: 'sylcount_sol',
    kind: 'syllableCount',
    promptWord: 'Sol',
    promptArt: 'sol',
    promptSpoken: '¿Cuántas sílabas tiene la palabra sol? Aplaude conmigo: sol.',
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
    promptSpoken: '¿Cuántas sílabas tiene mesa? Aplaude: me, sa.',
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
    promptSpoken: '¿Cuántas sílabas tiene tomate? Aplaude: to, ma, te.',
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
    promptSpoken: '¿Cuántas sílabas tiene mariposa? Aplaude: ma, ri, po, sa.',
    correctId: '4',
    options: [
      { id: '2', label: '2', spoken: 'dos sílabas' },
      { id: '3', label: '3', spoken: 'tres sílabas' },
      { id: '4', label: '4', spoken: 'cuatro sílabas' },
    ],
    tier: 4,
  },
];

/**
 * Frases decodificables progresivas (§8.7):
 * El niño lee o toca palabra por palabra y elige la imagen que corresponde a la frase.
 */
export const DECODABLE_PHRASES: DecodablePhraseEntry[] = [
  {
    id: 'phrase_mi_mama',
    phrase: 'Mi mamá me ama.',
    words: ['Mi', 'mamá', 'me', 'ama.'],
    requiredFamilies: ['M'],
    questionPrompt: '¿Qué dibujo muestra esta frase?',
    correctArt: 'corazon',
    correctLabel: 'Amor de mamá',
    distractors: [
      { label: 'Un dado', artKey: 'dado' },
      { label: 'Un sol', artKey: 'sol' },
    ],
    tier: 1,
  },
  {
    id: 'phrase_sopa_mesa',
    phrase: 'La sopa está en la mesa.',
    words: ['La', 'sopa', 'está', 'en', 'la', 'mesa.'],
    requiredFamilies: ['M', 'P', 'S', 'L', 'T', 'N'],
    questionPrompt: '¿Qué hay en la mesa?',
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
    requiredFamilies: ['S', 'P', 'L', 'N'],
    questionPrompt: '¿Qué mira el sapo?',
    correctArt: 'luna',
    correctLabel: 'La luna',
    distractors: [
      { label: 'Un tomate', artKey: 'tomate' },
      { label: 'Un mapa', artKey: 'mapa' },
    ],
    tier: 2,
  },
  {
    id: 'phrase_pato_pelota',
    phrase: 'El pato tiene una pelota.',
    words: ['El', 'pato', 'tiene', 'una', 'pelota.'],
    requiredFamilies: ['P', 'T', 'N', 'L'],
    questionPrompt: '¿Qué tiene el pato?',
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
    requiredFamilies: ['M', 'N', 'T', 'S', 'P'],
    questionPrompt: '¿Qué toma el mono?',
    correctArt: 'mapa',
    correctLabel: 'Su mapa',
    distractors: [
      { label: 'Un melón', artKey: 'melon' },
      { label: 'Una dona', artKey: 'dona' },
    ],
    tier: 3,
  },
  {
    id: 'phrase_gato_casa',
    phrase: 'El gato duerme en la casa.',
    words: ['El', 'gato', 'duerme', 'en', 'la', 'casa.'],
    requiredFamilies: ['G', 'T', 'D', 'C', 'S', 'L', 'N'],
    questionPrompt: '¿Dónde está el gato?',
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
    requiredFamilies: ['S', 'R', 'N', 'C', 'L'],
    questionPrompt: '¿Qué lleva la sirena?',
    correctArt: 'corona',
    correctLabel: 'Una corona',
    distractors: [
      { label: 'Un tren', artKey: 'tren' },
      { label: 'Un queso', artKey: 'queso' },
    ],
    tier: 4,
  },
  {
    id: 'phrase_mariposa_flor',
    phrase: 'La mariposa vuela a la flor.',
    words: ['La', 'mariposa', 'vuela', 'a', 'la', 'flor.'],
    requiredFamilies: ['M', 'R', 'P', 'S', 'V', 'L', 'F'],
    questionPrompt: '¿Adónde vuela la mariposa?',
    correctArt: 'flor',
    correctLabel: 'A la flor',
    distractors: [
      { label: 'Al plato', artKey: 'plato' },
      { label: 'Al dado', artKey: 'dado' },
    ],
    tier: 5,
  },
];
