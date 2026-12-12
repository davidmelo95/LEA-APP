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
  artKey: string;
  clipFile?: string;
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
  { letter: 'A', lower: 'a', key: 'a', word: 'Abeja', phonemeHint: 'aaa', artKey: 'abeja', clipAbc: 'abc_a.mp3', clipSelect: 'sel_a.mp3', tier: 1 },
  { letter: 'B', lower: 'b', key: 'b', word: 'Ballena', phonemeHint: 'bbb', artKey: 'ballena', clipAbc: 'abc_b.mp3', clipSelect: 'sel_b.mp3', tier: 2 },
  { letter: 'C', lower: 'c', key: 'c', word: 'Casa', phonemeHint: 'ccc', artKey: 'casa', clipAbc: 'abc_c.mp3', clipSelect: 'sel_c.mp3', tier: 2 },
  { letter: 'D', lower: 'd', key: 'd', word: 'Delfín', phonemeHint: 'ddd', artKey: 'delfin', clipAbc: 'abc_d.mp3', clipSelect: 'sel_d.mp3', tier: 2 },
  { letter: 'E', lower: 'e', key: 'e', word: 'Elefante', phonemeHint: 'eee', artKey: 'elefante', clipAbc: 'abc_e.mp3', clipSelect: 'sel_e.mp3', tier: 1 },
  { letter: 'F', lower: 'f', key: 'f', word: 'Flor', phonemeHint: 'fff', artKey: 'flor', clipAbc: 'abc_f.mp3', clipSelect: 'sel_f.mp3', tier: 2 },
  { letter: 'G', lower: 'g', key: 'g', word: 'Gato', phonemeHint: 'ggg', artKey: 'gato', clipAbc: 'abc_g.mp3', clipSelect: 'sel_g.mp3', tier: 3 },
  { letter: 'H', lower: 'h', key: 'h', word: 'Helado', phonemeHint: 'hache muda', artKey: 'helado', clipAbc: 'abc_h.mp3', clipSelect: 'sel_h.mp3', tier: 4 },
  { letter: 'I', lower: 'i', key: 'i', word: 'Iguana', phonemeHint: 'iii', artKey: 'iguana', clipAbc: 'abc_i.mp3', clipSelect: 'sel_i.mp3', tier: 1 },
  { letter: 'J', lower: 'j', key: 'j', word: 'Jirafa', phonemeHint: 'jjj', artKey: 'jirafa', clipAbc: 'abc_j.mp3', clipSelect: 'sel_j.mp3', tier: 3 },
  { letter: 'K', lower: 'k', key: 'k', word: 'Koala', phonemeHint: 'kkk', artKey: 'koala', clipAbc: 'abc_k.mp3', clipSelect: 'sel_k.mp3', tier: 5 },
  { letter: 'L', lower: 'l', key: 'l', word: 'León', phonemeHint: 'lll', artKey: 'leon', clipAbc: 'abc_l.mp3', clipSelect: 'sel_l.mp3', tier: 1 },
  { letter: 'M', lower: 'm', key: 'm', word: 'Mono', phonemeHint: 'mmm', artKey: 'mono', clipAbc: 'abc_m.mp3', clipSelect: 'sel_m.mp3', tier: 1 },
  { letter: 'N', lower: 'n', key: 'n', word: 'Naranja', phonemeHint: 'nnn', artKey: 'naranja', clipAbc: 'abc_n.mp3', clipSelect: 'sel_n.mp3', tier: 2 },
  { letter: 'Ñ', lower: 'ñ', key: 'nn', word: 'Ñandú', phonemeHint: 'ñññ', artKey: 'nandu', clipAbc: 'abc_nn.mp3', clipSelect: 'sel_nn.mp3', tier: 4 },
  { letter: 'O', lower: 'o', key: 'o', word: 'Oso', phonemeHint: 'ooo', artKey: 'oso', clipAbc: 'abc_o.mp3', clipSelect: 'sel_o.mp3', tier: 1 },
  { letter: 'P', lower: 'p', key: 'p', word: 'Perro', phonemeHint: 'ppp', artKey: 'perro', clipAbc: 'abc_p.mp3', clipSelect: 'sel_p.mp3', tier: 1 },
  { letter: 'Q', lower: 'q', key: 'q', word: 'Queso', phonemeHint: 'cu', artKey: 'queso', clipAbc: 'abc_q.mp3', clipSelect: 'sel_q.mp3', tier: 4 },
  { letter: 'R', lower: 'r', key: 'r', word: 'Ratón', phonemeHint: 'rrr', artKey: 'raton', clipAbc: 'abc_r.mp3', clipSelect: 'sel_r.mp3', tier: 3 },
  { letter: 'S', lower: 's', key: 's', word: 'Sol', phonemeHint: 'sss', artKey: 'sol', clipAbc: 'abc_s.mp3', clipSelect: 'sel_s.mp3', tier: 1 },
  { letter: 'T', lower: 't', key: 't', word: 'Tigre', phonemeHint: 'ttt', artKey: 'tigre', clipAbc: 'abc_t.mp3', clipSelect: 'sel_t.mp3', tier: 2 },
  { letter: 'U', lower: 'u', key: 'u', word: 'Uva', phonemeHint: 'uuu', artKey: 'uva', clipAbc: 'abc_u.mp3', clipSelect: 'sel_u.mp3', tier: 1 },
  { letter: 'V', lower: 'v', key: 'v', word: 'Vaca', phonemeHint: 'vvv', artKey: 'vaca', clipAbc: 'abc_v.mp3', clipSelect: 'sel_v.mp3', tier: 3 },
  { letter: 'W', lower: 'w', key: 'w', word: 'Waffle', phonemeHint: 'doble u', artKey: 'waffle', clipAbc: 'abc_w.mp3', clipSelect: 'sel_w.mp3', tier: 5 },
  { letter: 'X', lower: 'x', key: 'x', word: 'Xilófono', phonemeHint: 'equis', artKey: 'xilofono', clipAbc: 'abc_x.mp3', clipSelect: 'sel_x.mp3', tier: 5 },
  { letter: 'Y', lower: 'y', key: 'y', word: 'Yoyó', phonemeHint: 'ye', artKey: 'yoyo', clipAbc: 'abc_y.mp3', clipSelect: 'sel_y.mp3', tier: 4 },
  { letter: 'Z', lower: 'z', key: 'z', word: 'Zapato', phonemeHint: 'zzz', artKey: 'zapato', clipAbc: 'abc_z.mp3', clipSelect: 'sel_z.mp3', tier: 4 },
];

export const VOWELS = ALPHABET.filter((a) => ['A', 'E', 'I', 'O', 'U'].includes(a.letter));

export const SYLLABLE_FAMILIES: Record<string, SyllableEntry[]> = {
  // Original 7 core families — 100% backed by real extracted natural Spanish MP3s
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
  // Stage 2 expanded families (Latin American Spanish accurate)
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
  R: [
    { syllable: 'ra', family: 'R', word: 'rana', artKey: 'sapo', tier: 3 },
    { syllable: 're', family: 'R', word: 'reloj', artKey: 'reloj', tier: 3 },
    { syllable: 'ri', family: 'R', word: 'río', artKey: 'ola', tier: 3 },
    { syllable: 'ro', family: 'R', word: 'rosa', artKey: 'flor', tier: 3 },
    { syllable: 'ru', family: 'R', word: 'rueda', artKey: 'rueda', tier: 3 },
  ],
  C: [
    { syllable: 'ca', family: 'C', word: 'casa', artKey: 'casa', tier: 4 },
    { syllable: 'co', family: 'C', word: 'copa', artKey: 'copa', tier: 4 },
    { syllable: 'cu', family: 'C', word: 'cuna', artKey: 'luna', tier: 4 },
    { syllable: 'que', family: 'C', word: 'queso', artKey: 'queso', tier: 4 },
    { syllable: 'qui', family: 'C', word: 'quince', artKey: 'estrella', tier: 4 },
  ],
  // Stage 3 complex clusters (trabadas)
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
};

export const CORE_FAMILY_KEYS = ['M', 'P', 'S', 'L', 'T', 'N', 'D'] as const;
export const EXPANDED_FAMILY_KEYS = ['F', 'B', 'R', 'C', 'PL', 'TR'] as const;
export const ALL_SYLLABLES: SyllableEntry[] = Object.values(SYLLABLE_FAMILIES).flat();
export const CORE_SYLLABLES: SyllableEntry[] = CORE_FAMILY_KEYS.flatMap((k) => SYLLABLE_FAMILIES[k]);
export const SYLLABLE_MAP: Record<string, SyllableEntry> = Object.fromEntries(
  ALL_SYLLABLES.map((s) => [s.syllable, s]),
);

export const WORDS: WordEntry[] = [
  // Original 10 words with real extracted MP3 clips
  { id: 'mesa', word: 'MESA', syllables: ['me', 'sa'], artKey: 'mesa', clipFile: 'word_mesa.mp3', tier: 1 },
  { id: 'luna', word: 'LUNA', syllables: ['lu', 'na'], artKey: 'luna', clipFile: 'word_luna.mp3', tier: 1 },
  { id: 'sapo', word: 'SAPO', syllables: ['sa', 'po'], artKey: 'sapo', clipFile: 'word_sapo.mp3', tier: 1 },
  { id: 'pato', word: 'PATO', syllables: ['pa', 'to'], artKey: 'pato', clipFile: 'word_pato.mp3', tier: 1 },
  { id: 'dedo', word: 'DEDO', syllables: ['de', 'do'], artKey: 'dedo', clipFile: 'word_dedo.mp3', tier: 1 },
  { id: 'mono', word: 'MONO', syllables: ['mo', 'no'], artKey: 'mono', clipFile: 'word_mono.mp3', tier: 1 },
  { id: 'sopa', word: 'SOPA', syllables: ['so', 'pa'], artKey: 'sopa', clipFile: 'word_sopa.mp3', tier: 1 },
  { id: 'mapa', word: 'MAPA', syllables: ['ma', 'pa'], artKey: 'mapa', clipFile: 'word_mapa.mp3', tier: 1 },
  { id: 'tomate', word: 'TOMATE', syllables: ['to', 'ma', 'te'], artKey: 'tomate', clipFile: 'word_tomate.mp3', tier: 2 },
  { id: 'pelota', word: 'PELOTA', syllables: ['pe', 'lo', 'ta'], artKey: 'pelota', clipFile: 'word_pelota.mp3', tier: 2 },
  // Progressive 2-, 3-, and 4-syllable decodable words reusing taught families
  { id: 'mama', word: 'MAMÁ', syllables: ['ma', 'má'], artKey: 'corazon', tier: 1 },
  { id: 'papa', word: 'PAPÁ', syllables: ['pa', 'pá'], artKey: 'papa', tier: 1 },
  { id: 'mano', word: 'MANO', syllables: ['ma', 'no'], artKey: 'mano', tier: 1 },
  { id: 'pala', word: 'PALA', syllables: ['pa', 'la'], artKey: 'pala', tier: 2 },
  { id: 'dado', word: 'DADO', syllables: ['da', 'do'], artKey: 'dado', tier: 2 },
  { id: 'nube', word: 'NUBE', syllables: ['nu', 'be'], artKey: 'nube', tier: 2 },
  { id: 'casa', word: 'CASA', syllables: ['ca', 'sa'], artKey: 'casa', tier: 3 },
  { id: 'gato', word: 'GATO', syllables: ['ga', 'to'], artKey: 'gato', tier: 3 },
  { id: 'foca', word: 'FOCA', syllables: ['fo', 'ca'], artKey: 'foca', tier: 3 },
  { id: 'maleta', word: 'MALETA', syllables: ['ma', 'le', 'ta'], artKey: 'maleta', tier: 3 },
  { id: 'paloma', word: 'PALOMA', syllables: ['pa', 'lo', 'ma'], artKey: 'paloma', tier: 3 },
  { id: 'pepino', word: 'PEPINO', syllables: ['pe', 'pi', 'no'], artKey: 'pepino', tier: 3 },
  { id: 'banana', word: 'BANANA', syllables: ['ba', 'na', 'na'], artKey: 'banana', tier: 4 },
  { id: 'corona', word: 'CORONA', syllables: ['co', 'ro', 'na'], artKey: 'corona', tier: 4 },
  { id: 'sirena', word: 'SIRENA', syllables: ['si', 're', 'na'], artKey: 'sirena', tier: 4 },
  { id: 'mariposa', word: 'MARIPOSA', syllables: ['ma', 'ri', 'po', 'sa'], artKey: 'mariposa', tier: 5 },
  { id: 'elefante', word: 'ELEFANTE', syllables: ['e', 'le', 'fan', 'te'], artKey: 'elefante', tier: 5 },
];
