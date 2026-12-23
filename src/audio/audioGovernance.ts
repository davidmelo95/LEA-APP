import { ALPHABET } from '../data/curriculum';
import { ALL_REWARDS } from '../data/rewardsCatalog';
import { PENDING_ES_MX_REPLACEMENTS } from '../data/vocabularyPolicy';
import { supplementalClipFile, type AudioCatalogEntry } from './audioCatalog';
import { MUSE_RECORDED_FILES } from './recordedFiles';

export type AudioAuditState =
  | 'CONSERVAR'
  | 'REUTILIZAR'
  | 'REGENERAR'
  | 'NUEVA'
  | 'RETIRAR_ACTIVO'
  | 'REVISION_AUDITIVA_PENDIENTE';

export type AudioPriority = 'P0_critica' | 'P1_alta' | 'P2_media' | 'P3_baja' | 'N/A';

export type AudioOriginTag = 'orig_630' | 'lote2_3467' | 'lote3_122' | 'pendiente_nuevo' | 'versionado_nuevo';

export interface AudioGovernanceEntry {
  id: string;
  fileName: string;
  replacesFileName?: string;
  category: AudioCatalogEntry['category'] | 'premios';
  previousText: string;
  newText: string;
  expectedPronunciation: string;
  syllableSeparation: string;
  usageContext: string;
  museInstructions: string;
  changeReason: string;
  requiredVoice: string;
  state: AudioAuditState;
  priority: AudioPriority;
  origin: AudioOriginTag;
}

export const BOTH_OFFICIAL_VOICES = 'ambas (femenina-natural, masculina)';
export const FEMENINA_ONLY_VOICE = 'femenina-natural';
export const MASCULINA_ONLY_VOICE = 'masculina';

export function entryRequiresVoice(
  entry: Pick<AudioGovernanceEntry, 'requiredVoice'>,
  voice: 'femenina-natural' | 'masculina',
): boolean {
  return entry.requiredVoice === BOTH_OFFICIAL_VOICES || entry.requiredVoice === voice;
}

/**
 * Clips existentes en disco cuyo contenido contradice textos corregidos o fue
 * sustituido históricamente (incluidos los 6 archivos reemplazados por Lote 3).
 * Nunca deben resolverse en runtime (§40), pero se preservan byte a byte en
 * public/audio/* como respaldo histórico (§38).
 */
export const BLOCKED_CONTRADICTORY_CLIP_FILES: ReadonlySet<string> = new Set([
  'extra_f9564f35.mp3', // "¿Qué planeta visita primero el gato astronauta?" (error astronómico)
  'extra_d562f3f9.mp3', // "Toca la figura que es un estrella." (error de género)
  'extra_27e23754.mp3', // "Monosílabos. Toca el dado o elige una familia para practicar." (nombre obsoleto)
  'extra_9bb58024.mp3', // "Sílabas. Escucha la palabra y ármala en orden." (nombre obsoleto)
  'phono_phoneme_l.mp3', // sustituido por phono_phoneme_l_letra.mp3
  'phono_phoneme_m.mp3', // sustituido por phono_phoneme_m_letra.mp3
  'phono_phoneme_p.mp3', // sustituido por phono_phoneme_p_letra.mp3
  'phono_phoneme_s.mp3', // sustituido por phono_phoneme_s_letra.mp3
  // Sustituidos por Lote 3 (1a8c318), preservados intactos en disco:
  'story_mono_mapa_p2.mp3', // sustituido por story_mono_mapa_p2_v2.mp3 ("melón")
  'abc_y.mp3', // sustituido por abc_y_v2.mp3 ("Yoyo" llana es-MX)
  'sel_y.mp3', // sustituido por sel_y_v2.mp3 ("Yoyo" llana es-MX)
  'extra_79f90c81.mp3', // sustituido por extra_e5f9b685.mp3 ("Yoyo")
  'extra_1ace3d02.mp3', // sustituido por extra_8ecef39e.mp3 ("Y de Yoyo")
  'phono_practice_count_oral_yoyo.mp3', // sustituido por phono_practice_count_oral_yoyo_v2.mp3
]);

/**
 * Grupos de clasificación puestos en cuarentena §40 en generateLogicRound.
 * Vacío desde Lote 3 (1a8c318): lugares_extra ya cuenta con extra_a173f550.mp3.
 */
export const PENDING_AUDIO_QUARANTINED_CLASSIFY_GROUP_IDS: ReadonlySet<string> = new Set([]);

/**
 * 7 clips cortos de Lote 3 señalados en public/audio/informe-audios.md por haber
 * requerido puntuación auxiliar ante la detección de idioma del motor.
 */
export const LOTE3_SHORT_CLIP_REVIEW_FILES: ReadonlySet<string> = new Set([
  'letter_name_b.mp3',
  'letter_name_c.mp3',
  'letter_name_j.mp3',
  'letter_name_n.mp3',
  'letter_name_q.mp3',
  'word_bicho.mp3',
  'word_enojo.mp3',
]);

/**
 * Plan de caché PWA y versionado tras integrar Lote 3 de Muse (v3 -> v4) sin
 * sobrescribir los 1,260 MP3 originales ni servir audios obsoletos desde caché.
 */
export const VOICE_CACHE_MIGRATION_PLAN = {
  currentCaches: {
    'femenina-natural': 'lea-voice-femenina-v4',
    masculina: 'lea-voice-masculina-v4',
  },
  purgedLegacyCaches: [
    'lea-voice-clips-v1',
    'lea-voice-clips-v2',
    'lea-voice-femenina-v3',
    'lea-voice-masculina-v3',
  ],
  nextCachesOnMuseDelivery: {
    'femenina-natural': 'lea-voice-femenina-v5',
    masculina: 'lea-voice-masculina-v5',
  },
  originalPreservationRule:
    'Conservar byte a byte los 630 archivos por voz de manifest.json (1,260 totales), los 3,467 de lote 2 y los 122 de lote 3 (4,219 por voz / 8,438 totales); toda regeneración usa nombre versionado (*_v2.mp3 o nuevo hash extra_*.mp3).',
} as const;

/**
 * Exactamente 8 clips clasificados REGENERAR y ya entregados en Lote 3 (`1a8c318`).
 * Los archivos reemplazados que pertenecen a orig_630 se preservan intactos en disco
 * y las nuevas grabaciones usan nombres versionados (*_v2.mp3) o hashes extra_*.mp3 nuevos.
 */
export const LOTE3_DELIVERED_REGENERATION_SPECS: readonly AudioGovernanceEntry[] = [
  {
    id: 'story_mono_mapa_p2_v2',
    fileName: 'story_mono_mapa_p2_v2.mp3',
    replacesFileName: 'story_mono_mapa_p2.mp3',
    category: 'cuentos',
    previousText: 'En la isla encuentra un tomate y una piña.',
    newText: 'En la isla encuentra un melón y una piña.',
    expectedPronunciation: 'en la is-la en-cuen-tra un me-lón y u-na pi-ña',
    syllableSeparation: 'me-lón / pi-ña',
    usageContext: 'Cuento "El mono y el mapa", página 2 (narración sincronizada con opciones "La piña" y "El melón").',
    museInstructions: 'Narración infantil cálida y expresiva es-MX, ritmo pausado. Reemplaza lógicamente a story_mono_mapa_p2.mp3 (orig_630 preservado).',
    changeReason: 'Alinear narración con la elección "El melón" (antes decía "tomate").',
    requiredVoice: BOTH_OFFICIAL_VOICES,
    state: 'REGENERAR',
    priority: 'P0_critica',
    origin: 'versionado_nuevo',
  },
  {
    id: 'extra_37117591',
    fileName: 'extra_37117591.mp3',
    replacesFileName: 'extra_f9564f35.mp3',
    category: 'cuentos',
    previousText: '¿Qué planeta visita primero el gato astronauta?',
    newText: '¿A dónde viaja primero el gato astronauta?',
    expectedPronunciation: '¿a dón-de via-ja pri-me-ro el ga-to as-tro-nau-ta?',
    syllableSeparation: '',
    usageContext: 'Cuento "Viaje a las estrellas", página 2 (pregunta de elección; pendiente §40).',
    museInstructions: 'Entonación interrogativa amable y clara es-MX. No reutilizar extra_f9564f35.mp3.',
    changeReason: 'Corregir error astronómico: la Luna es satélite natural, no planeta.',
    requiredVoice: BOTH_OFFICIAL_VOICES,
    state: 'REGENERAR',
    priority: 'P0_critica',
    origin: 'pendiente_nuevo',
  },
  {
    id: 'extra_8817d11a',
    fileName: 'extra_8817d11a.mp3',
    replacesFileName: 'extra_d562f3f9.mp3',
    category: 'instrucciones',
    previousText: 'Toca la figura que es un estrella.',
    newText: 'Toca la figura que es una estrella.',
    expectedPronunciation: 'to-ca la fi-gu-ra que es u-na es-tre-lla',
    syllableSeparation: '',
    usageContext: 'Lógica → Figuras geométricas ("estrella" femenino; pendiente §40).',
    museInstructions: 'Instrucción clara, amable y natural es-MX, destacando suavemente "una estrella".',
    changeReason: 'Corregir concordancia de género ("un estrella" → "una estrella").',
    requiredVoice: BOTH_OFFICIAL_VOICES,
    state: 'REGENERAR',
    priority: 'P0_critica',
    origin: 'pendiente_nuevo',
  },
  {
    id: 'abc_y_v2',
    fileName: 'abc_y_v2.mp3',
    replacesFileName: 'abc_y.mp3',
    category: 'letras',
    previousText: 'Y, de Yoyó.',
    newText: 'Y, de Yoyo.',
    expectedPronunciation: 'ye, de YO-yo (/ʝe de ˈʝo.ʝo/)',
    syllableSeparation: 'yo-yo',
    usageContext: 'Abecedario letra Y (bandera revisar_fase8_oxitona_yoyo).',
    museInstructions: 'Pronunciar la letra como "ye" y la palabra como llana mexicana "YO-yo" (sin acento final "yo-YÓ"). Reemplaza lógicamente a abc_y.mp3 (orig_630 preservado).',
    changeReason: 'Alinear con norma cotidiana es-MX "yoyo" (llana) en lugar de "yoyó" (aguda).',
    requiredVoice: BOTH_OFFICIAL_VOICES,
    state: 'REGENERAR',
    priority: 'P1_alta',
    origin: 'versionado_nuevo',
  },
  {
    id: 'sel_y_v2',
    fileName: 'sel_y_v2.mp3',
    replacesFileName: 'sel_y.mp3',
    category: 'letras',
    previousText: 'Selecciona la Y de Yoyó.',
    newText: 'Selecciona la Y de Yoyo.',
    expectedPronunciation: 'se-lec-cio-na la ye de YO-yo (/ˈʝo.ʝo/)',
    syllableSeparation: 'yo-yo',
    usageContext: 'Abecedario "Busca la letra" y "Burbujas de letras" para Y.',
    museInstructions: 'Pronunciar "ye" y "YO-yo" (llana mexicana). Reemplaza lógicamente a sel_y.mp3 (orig_630 preservado).',
    changeReason: 'Alinear consigna de selección con grafía preferida es-MX "Yoyo".',
    requiredVoice: BOTH_OFFICIAL_VOICES,
    state: 'REGENERAR',
    priority: 'P1_alta',
    origin: 'versionado_nuevo',
  },
  {
    id: supplementalClipFile('Yoyo').replace('.mp3', ''),
    fileName: supplementalClipFile('Yoyo'),
    replacesFileName: 'extra_79f90c81.mp3',
    category: 'palabras',
    previousText: 'Yoyó',
    newText: 'Yoyo',
    expectedPronunciation: 'YO-yo (/ˈʝo.ʝo/)',
    syllableSeparation: 'yo-yo',
    usageContext: 'Palabra ilustrativa aislada para la letra Y en Abecedario y Memorama.',
    museInstructions: 'Palabra aislada llana mexicana "YO-yo", natural y sin exagerar el yeísmo.',
    changeReason: 'Sustituir pronunciación aguda "yoyó" por llana mexicana "yoyo".',
    requiredVoice: BOTH_OFFICIAL_VOICES,
    state: 'REGENERAR',
    priority: 'P1_alta',
    origin: 'versionado_nuevo',
  },
  {
    id: supplementalClipFile('Encuentra la minúscula de Y de Yoyo').replace('.mp3', ''),
    fileName: supplementalClipFile('Encuentra la minúscula de Y de Yoyo'),
    replacesFileName: 'extra_1ace3d02.mp3',
    category: 'letras',
    previousText: 'Encuentra la minúscula de Y de Yoyó',
    newText: 'Encuentra la minúscula de Y de Yoyo',
    expectedPronunciation: 'en-cuen-tra la mi-nús-cu-la de ye de YO-yo',
    syllableSeparation: 'yo-yo',
    usageContext: 'Abecedario "Mayúscula y minúscula" para letra Y.',
    museInstructions: 'Pausa suave tras "minúscula de ye"; pronunciar "YO-yo" llana es-MX.',
    changeReason: 'Alinear consigna de mayúscula/minúscula con grafía preferida es-MX "Yoyo".',
    requiredVoice: BOTH_OFFICIAL_VOICES,
    state: 'REGENERAR',
    priority: 'P1_alta',
    origin: 'versionado_nuevo',
  },
  {
    id: 'phono_practice_count_oral_yoyo_v2',
    fileName: 'phono_practice_count_oral_yoyo_v2.mp3',
    replacesFileName: 'phono_practice_count_oral_yoyo.mp3',
    category: 'fonologia',
    previousText: '¿Cuántas sílabas tiene la palabra yoyó?',
    newText: '¿Cuántas sílabas tiene la palabra yoyo?',
    expectedPronunciation: '¿cuán-tas sí-la-bas tie-ne la pa-la-bra YO-yo?',
    syllableSeparation: 'yo-yo',
    usageContext: 'Conciencia fonológica — conteo de sílabas para "yoyo" (2 sílabas).',
    museInstructions: 'Ritmo lento y claro; pronunciar "YO-yo" llana es-MX sin silabear artificialmente.',
    changeReason: 'Alinear pregunta de conteo silábico con grafía y acentuación es-MX "yoyo".',
    requiredVoice: BOTH_OFFICIAL_VOICES,
    state: 'REGENERAR',
    priority: 'P1_alta',
    origin: 'versionado_nuevo',
  },
];

/**
 * Exactamente 6 reemplazos versionados (*_v2.mp3) confirmados por escucha humana
 * del propietario el 22-12-2026 (Micro-lote 4: 7 grabaciones efectivas en Muse:
 * 3 femenina-natural + 4 masculina). Los archivos originales se preservan byte a
 * byte en disco y siguen activos hasta integrar Micro-lote 4 para no dejar mudas
 * las actividades (§40). Las 5 contrapartes limpias se copiarán para paridad 1:1
 * al momento de la integración.
 */
export const LOTE4_HUMAN_REVIEW_REGENERATION_SPECS: readonly AudioGovernanceEntry[] = [
  {
    id: 'word_masa_v2',
    fileName: 'word_masa_v2.mp3',
    replacesFileName: 'word_masa.mp3',
    category: 'palabras',
    previousText: 'masa',
    newText: 'masa',
    expectedPronunciation: 'MA-sa (palabra completa es-MX única, ~0.7–0.9 s)',
    syllableSeparation: 'ma-sa',
    usageContext: 'Palabra decodificable y vocabulario ilustrado "masa" (orig_630 preservado en disco).',
    museInstructions: 'Grabar SOLO voz masculina. Una sola emisión natural y nítida en es-MX: "masa" (~0.7–0.9 s), sin repetir ni alargar. La voz femenina original (0.84 s) está limpia y se copiará para paridad al integrar.',
    changeReason: 'Escucha humana (22-12-2026): word_masa.mp3 masculina dura 4.23 s y se duplica; femenina está limpia.',
    requiredVoice: MASCULINA_ONLY_VOICE,
    state: 'REGENERAR',
    priority: 'P1_alta',
    origin: 'versionado_nuevo',
  },
  {
    id: 'letter_name_c_v2',
    fileName: 'letter_name_c_v2.mp3',
    replacesFileName: 'letter_name_c.mp3',
    category: 'letras',
    previousText: 'ce',
    newText: 'ce',
    expectedPronunciation: 'Nombre oficial aislado "ce" (/se/, ~0.5–0.7 s)',
    syllableSeparation: 'ce',
    usageContext: 'Abecedario y Memorama de letras: nombre oficial aislado de la letra C (lote3_122 preservado en disco).',
    museInstructions: 'Grabar SOLO voz femenina-natural. Pronunciar únicamente el nombre de la letra C en español mexicano: "ce" (/se/, ~0.5–0.7 s), SIN etiquetas de pausa ni palabras extra. Si el motor necesita ancla de idioma, usar frase portadora breve es-MX y recortar limpiamente dejando solo "ce". La voz masculina original (0.53 s) está limpia y se copiará para paridad al integrar.',
    changeReason: 'Escucha humana (22-12-2026): letter_name_c.mp3 femenina dice "ce-puase" (1.40 s); masculina está limpia.',
    requiredVoice: FEMENINA_ONLY_VOICE,
    state: 'REGENERAR',
    priority: 'P1_alta',
    origin: 'versionado_nuevo',
  },
  {
    id: 'letter_name_q_v2',
    fileName: 'letter_name_q_v2.mp3',
    replacesFileName: 'letter_name_q.mp3',
    category: 'letras',
    previousText: 'cu',
    newText: 'cu',
    expectedPronunciation: 'Nombre oficial aislado "cu" (/ku/, ~0.5–0.7 s)',
    syllableSeparation: 'cu',
    usageContext: 'Abecedario y Memorama de letras: nombre oficial aislado de la letra Q (lote3_122 preservado en disco).',
    museInstructions: 'Grabar AMBAS voces. Pronunciar únicamente el nombre de la letra Q en español mexicano: "cu" (/ku/, una sola sílaba clara, ~0.5–0.7 s), NUNCA "kyu" en inglés ni texto extra. Si el motor requiere ancla de idioma, usar frase portadora breve es-MX (p. ej. "La letra es cu.") y recortar limpiamente dejando solo "cu".',
    changeReason: 'Escucha humana (22-12-2026): letter_name_q.mp3 presenta defecto en ambas voces (1.18 s fem / 1.97 s masc).',
    requiredVoice: BOTH_OFFICIAL_VOICES,
    state: 'REGENERAR',
    priority: 'P1_alta',
    origin: 'versionado_nuevo',
  },
  {
    id: 'sil_vi_v2',
    fileName: 'sil_vi_v2.mp3',
    replacesFileName: 'sil_vi.mp3',
    category: 'silabas',
    previousText: 'vi',
    newText: 'vi',
    expectedPronunciation: 'Sílaba aislada es-MX "vi" (/bi/, idéntica a "bi", ~0.5–0.7 s)',
    syllableSeparation: 'vi',
    usageContext: 'Familias silábicas (familia V): sílaba aislada "vi" (orig_630 preservado en disco).',
    museInstructions: 'Grabar SOLO voz masculina. Pronunciar la sílaba española "vi" (/bi/, mismo sonido bilabial que "bi" en español mexicano, ~0.5–0.7 s), NUNCA en inglés ("vee"/"six"). Si el motor detecta inglés, usar frase portadora breve es-MX y recortar limpiamente dejando solo "vi". La voz femenina original (0.71 s) está limpia y se copiará para paridad al integrar.',
    changeReason: 'Escucha humana (22-12-2026): sil_vi.mp3 masculina se pronuncia en inglés (1.53 s); femenina está limpia.',
    requiredVoice: MASCULINA_ONLY_VOICE,
    state: 'REGENERAR',
    priority: 'P1_alta',
    origin: 'versionado_nuevo',
  },
  {
    id: 'sil_gue_v2',
    fileName: 'sil_gue_v2.mp3',
    replacesFileName: 'sil_gue.mp3',
    category: 'silabas',
    previousText: 'gue',
    newText: 'gue',
    expectedPronunciation: 'Sílaba aislada es-MX "gue" (/ge/, u muda como en "guerrero", ~0.5–0.7 s)',
    syllableSeparation: 'gue',
    usageContext: 'Familias silábicas (familia G/GU): sílaba aislada "gue" (orig_630 preservado en disco).',
    museInstructions: 'Grabar SOLO voz masculina. Una sola emisión corta y limpia de la sílaba española "gue" (/ge/, u muda como en "guerrero", ~0.5–0.7 s), sin alargar ni duplicar la vocal ("gue-e"). La voz femenina original (0.71 s) está limpia y se copiará para paridad al integrar.',
    changeReason: 'Escucha humana (22-12-2026): sil_gue.mp3 masculina pronuncia "gue-e" (1.27 s); femenina está limpia.',
    requiredVoice: MASCULINA_ONLY_VOICE,
    state: 'REGENERAR',
    priority: 'P1_alta',
    origin: 'versionado_nuevo',
  },
  {
    id: 'sil_qui_v2',
    fileName: 'sil_qui_v2.mp3',
    replacesFileName: 'sil_qui.mp3',
    category: 'silabas',
    previousText: 'qui',
    newText: 'qui',
    expectedPronunciation: 'Sílaba abierta es-MX "qui" (/ki/, u muda como en "quince", sin consonante final, ~0.5–0.7 s)',
    syllableSeparation: 'qui',
    usageContext: 'Familias silábicas (familia QU): sílaba aislada "qui" (orig_630 preservado en disco).',
    museInstructions: 'Grabar SOLO voz femenina-natural. Pronunciar la sílaba abierta española "qui" (/ki/, u muda como en "queso"/"quince", SIN consonante "m" o "n" al final, ~0.5–0.7 s), normalizada a -16 LUFS. La voz masculina original (0.62 s) está limpia y se copiará para paridad al integrar.',
    changeReason: 'Escucha humana (22-12-2026): sil_qui.mp3 femenina pronuncia "quim" (1.18 s, RMS -27.2 dB); masculina está limpia.',
    requiredVoice: FEMENINA_ONLY_VOICE,
    state: 'REGENERAR',
    priority: 'P1_alta',
    origin: 'versionado_nuevo',
  },
];

/** Reutilizaciones verificadas existentes en disco (evitan grabaciones innecesarias §39). */
export const AUDIO_REUSE_SPECS: readonly AudioGovernanceEntry[] = [
  {
    id: 'reuse_rg_1_hello',
    fileName: 'hello.mp3',
    category: 'motivacion',
    previousText: '¡Hola! Elige un juego para aprender y divertirte.',
    newText: '¡Hola! Elige un juego para aprender y divertirte.',
    expectedPronunciation: '¡ho-la! e-li-ge un jue-go pa-ra a-pren-der y di-ver-tir-te',
    syllableSeparation: '',
    usageContext: 'Entrada duplicada del catálogo: instrucciones/hello y motivacion/rg_1 apuntan a hello.mp3 (explica 630 archivos vs 631 entradas en pending-audio-report.json).',
    museInstructions: 'No grabar de nuevo; reutilizar hello.mp3.',
    changeReason: 'Mismo texto exacto y tono cálido compatible en ambos contextos.',
    requiredVoice: BOTH_OFFICIAL_VOICES,
    state: 'REUTILIZAR',
    priority: 'N/A',
    origin: 'orig_630',
  },
  {
    id: 'reuse_ocho_vocab_num_8',
    fileName: 'num_8.mp3',
    category: 'palabras',
    previousText: 'ocho',
    newText: 'ocho',
    expectedPronunciation: 'o-cho',
    syllableSeparation: 'o-cho',
    usageContext: 'Reemplazo es-MX ocho_vocab (sustituye a chopo) reutiliza el MP3 de número 8.',
    museInstructions: 'No grabar de nuevo; reutilizar num_8.mp3.',
    changeReason: 'Pronunciación idéntica en español mexicano para el numeral y la palabra.',
    requiredVoice: BOTH_OFFICIAL_VOICES,
    state: 'REUTILIZAR',
    priority: 'N/A',
    origin: 'orig_630',
  },
  {
    id: 'reuse_palabras_numero_activas',
    fileName: 'num_2.mp3;num_3.mp3;num_13.mp3;num_15.mp3',
    category: 'palabras',
    previousText: 'dos / tres / trece / quince',
    newText: 'dos / tres / trece / quince',
    expectedPronunciation: 'dos / tres / tre-ce / quin-ce',
    syllableSeparation: 'dos / tres / tre-ce / quin-ce',
    usageContext: 'Palabras-número activas en PRACTICE_WORDS (dos, trece, quince) y cuentos (sirena_perla: "tres", regalo_oso: "dos").',
    museInstructions: 'No grabar de nuevo; resolveRecordedClip respalda contentType "word" con categoría "numeros".',
    changeReason: 'Evitar silencio en runtime y duplicación innecesaria de grabaciones numéricas.',
    requiredVoice: BOTH_OFFICIAL_VOICES,
    state: 'REUTILIZAR',
    priority: 'N/A',
    origin: 'orig_630',
  },
  {
    id: 'reuse_avance_manual_trazo',
    fileName: supplementalClipFile('¡Buen intento! Vamos al siguiente trazo para seguir practicando.'),
    category: 'instrucciones',
    previousText: 'Vamos a seguir practicando.',
    newText: '¡Buen intento! Vamos al siguiente trazo para seguir practicando.',
    expectedPronunciation: '¡buen in-ten-to! va-mos al si-guien-te tra-zo pa-ra se-guir prac-ti-can-do',
    syllableSeparation: '',
    usageContext: 'Avance manual en WritingTraceGame.tsx (antes mudo).',
    museInstructions: 'No grabar de nuevo; ya existe en lote2_3467.',
    changeReason: 'Reutilizar grabación exacta existente de retroalimentación amable en trazos.',
    requiredVoice: BOTH_OFFICIAL_VOICES,
    state: 'REUTILIZAR',
    priority: 'N/A',
    origin: 'lote2_3467',
  },
  {
    id: 'reuse_classify_alimentos',
    fileName: 'extra_dce8548e.mp3',
    category: 'instrucciones',
    previousText: '¿Cuál de estos pertenece al grupo de alimentos?',
    newText: '¿Cuál de estos pertenece al grupo de Frutas y comida?',
    expectedPronunciation: '¿cuál de es-tos per-te-ne-ce al gru-po de fru-tas y co-mi-da?',
    syllableSeparation: '',
    usageContext: 'Alias en audioEngine.ts para grupo comida_extra de Clasificar objetos.',
    museInstructions: 'No grabar de nuevo; alias semánticamente equivalente en lote2_3467.',
    changeReason: 'Equivalencia pedagógica infantil entre "alimentos" y "Frutas y comida".',
    requiredVoice: BOTH_OFFICIAL_VOICES,
    state: 'REUTILIZAR',
    priority: 'N/A',
    origin: 'lote2_3467',
  },
  {
    id: 'reuse_differences',
    fileName: 'extra_e079764f.mp3',
    category: 'instrucciones',
    previousText: 'Encuentra las diferencias entre las dos escenas.',
    newText: 'Mira con atención: una tarjeta tiene un detalle diferente. ¡Tócala!',
    expectedPronunciation: 'mi-ra con a-ten-ción: u-na tar-je-ta tie-ne un de-ta-lle di-fe-ren-te. ¡tó-ca-la!',
    syllableSeparation: '',
    usageContext: 'Alias en audioEngine.ts para Lógica → Diferencias.',
    museInstructions: 'No grabar de nuevo; consigna precisa y ya grabada.',
    changeReason: 'Consigna existente más clara para niños prelectores.',
    requiredVoice: BOTH_OFFICIAL_VOICES,
    state: 'REUTILIZAR',
    priority: 'N/A',
    origin: 'lote2_3467',
  },
  {
    id: 'reuse_count_no_guiado',
    fileName: 'count_q.mp3',
    category: 'instrucciones',
    previousText: 'Cuenta los objetos y elige cuántos hay.',
    newText: '¿Cuántos contaste en total? Toca el número correcto.',
    expectedPronunciation: '¿cuán-tos con-tas-te en to-tal? to-ca el nú-me-ro co-rrec-to',
    syllableSeparation: '',
    usageContext: 'Alias en audioEngine.ts para Conteo con apoyo auditivo independiente/bajo demanda (Anexo O).',
    museInstructions: 'No grabar de nuevo; reutilizar count_q.mp3.',
    changeReason: 'Mantiene instrucción esencial sin dar ayuda extra automática.',
    requiredVoice: BOTH_OFFICIAL_VOICES,
    state: 'REUTILIZAR',
    priority: 'N/A',
    origin: 'orig_630',
  },
];

function buildNewAudioSpecs(): AudioGovernanceEntry[] {
  const out: AudioGovernanceEntry[] = [];

  // P0 (1): Desbloquea el grupo lugares_extra en Clasificar objetos (§40)
  const lugaresText = '¿Cuál de estos pertenece al grupo de Lugares?';
  out.push({
    id: supplementalClipFile(lugaresText).replace('.mp3', ''),
    fileName: supplementalClipFile(lugaresText),
    category: 'instrucciones',
    previousText: '',
    newText: lugaresText,
    expectedPronunciation: '¿cuál de es-tos per-te-ne-ce al gru-po de lu-ga-res?',
    syllableSeparation: '',
    usageContext: 'Lógica → Clasificar objetos (grupo lugares_extra, hoy en cuarentena §40).',
    museInstructions: 'Entonación interrogativa cálida es-MX; enfatizar claramente "lugares".',
    changeReason: 'El alias temporal caía a inst_catch.mp3 sin nombrar el grupo "Lugares".',
    requiredVoice: BOTH_OFFICIAL_VOICES,
    state: 'NUEVA',
    priority: 'P0_critica',
    origin: 'pendiente_nuevo',
  });

  // P1 (33): Palabras nuevas/sustituidas es-MX (ocho_vocab reutiliza num_8.mp3)
  for (const spec of PENDING_ES_MX_REPLACEMENTS) {
    if (spec.id === 'ocho_vocab') continue;
    const syl = spec.syllables.join('-');
    out.push({
      id: `word_${spec.id}`,
      fileName: `word_${spec.id}.mp3`,
      category: 'palabras',
      previousText: spec.replacesLegacyId ? `(sustituye ID histórico: ${spec.replacesLegacyId})` : '',
      newText: spec.word,
      expectedPronunciation: `${syl} (palabra completa es-MX "${spec.word}")`,
      syllableSeparation: syl,
      usageContext: `Vocabulario activo ${spec.mode} (${spec.category}), pendiente §40.`,
      museInstructions: `Pronunciar palabra aislada "${spec.word}" con dicción mexicana natural, clara y sin silabear artificialmente.`,
      changeReason: spec.replacesLegacyId
        ? `Reemplazo es-MX de "${spec.replacesLegacyId}" aprobado en Fase 2.`
        : 'Refuerzo léxico infantil es-MX aprobado en Fase 2.',
      requiredVoice: BOTH_OFFICIAL_VOICES,
      state: 'NUEVA',
      priority: 'P1_alta',
      origin: 'pendiente_nuevo',
    });
  }

  // P1 (9): Instrucciones dedicadas que hoy usan alias aproximados
  const dedicatedInstructions: { text: string; ctx: string; reason: string }[] = [
    {
      text: 'Toca el punto verde y sigue el camino.',
      ctx: 'WritingTraceGame pista visual/auditiva.',
      reason: 'Alinear instrucción de pista con el punto verde real del lienzo (hoy alias a camino azul).',
    },
    {
      text: 'Recorre el laberinto hasta llegar al tesoro.',
      ctx: 'Lógica → Laberinto (maze).',
      reason: 'Hoy usa alias genérico de trazado inst_writing.mp3.',
    },
    {
      text: 'Crea tu propia oración. Elige quién, qué hace y con qué objeto.',
      ctx: 'SentenceComposer introducción.',
      reason: 'Hoy usa alias de ordenación extra_aa78cbdf.mp3.',
    },
    {
      text: 'Elige quién hace algo.',
      ctx: 'SentenceComposer paso 1 (sujeto).',
      reason: 'Hoy usa alias genérico de frase.',
    },
    {
      text: 'Elige qué hace.',
      ctx: 'SentenceComposer paso 2 (verbo).',
      reason: 'Hoy usa alias genérico de frase.',
    },
    {
      text: 'Elige el objeto.',
      ctx: 'SentenceComposer paso 3 (objeto).',
      reason: 'Hoy usa alias genérico de frase.',
    },
    {
      text: 'Escucha y escribe la palabra.',
      ctx: 'WritingWordsGame modo word.',
      reason: 'Hoy usa alias de armar sílabas inst_word_build.mp3.',
    },
    {
      text: 'Completa los espacios de la oración.',
      ctx: 'WritingWordsGame modo blank.',
      reason: 'Hoy usa alias de sílaba faltante inst_mono_complete.mp3.',
    },
    {
      text: 'Escucha y escribe toda la oración.',
      ctx: 'WritingWordsGame modo sentence.',
      reason: 'Hoy usa alias de ordenar palabras extra_aa78cbdf.mp3.',
    },
  ];
  for (const ins of dedicatedInstructions) {
    const file = supplementalClipFile(ins.text);
    out.push({
      id: file.replace('.mp3', ''),
      fileName: file,
      category: 'instrucciones',
      previousText: '',
      newText: ins.text,
      expectedPronunciation: ins.text.toLowerCase(),
      syllableSeparation: '',
      usageContext: ins.ctx,
      museInstructions: 'Instrucción infantil clara, pausada y amable es-MX. Leer texto exacto.',
      changeReason: ins.reason,
      requiredVoice: BOTH_OFFICIAL_VOICES,
      state: 'NUEVA',
      priority: 'P1_alta',
      origin: 'pendiente_nuevo',
    });
  }

  // P2 (2): Intros de secciones renombradas en Fase 4
  const renamedSectionIntros: { text: string; ctx: string; reason: string }[] = [
    {
      text: 'Familias silábicas. Elige una familia de sílabas para practicar.',
      ctx: 'Entrada del área Familias silábicas (id: mono).',
      reason: 'Sustituir intro histórica "Monosílabos..." (extra_27e23754.mp3 bloqueado).',
    },
    {
      text: 'Palabras y frases. Arma palabras y lee oraciones cortas.',
      ctx: 'Entrada del área Palabras y frases (id: silabas).',
      reason: 'Sustituir intro histórica "Sílabas..." (extra_9bb58024.mp3 bloqueado).',
    },
  ];
  for (const ins of renamedSectionIntros) {
    const file = supplementalClipFile(ins.text);
    out.push({
      id: file.replace('.mp3', ''),
      fileName: file,
      category: 'instrucciones',
      previousText: '',
      newText: ins.text,
      expectedPronunciation: ins.text.toLowerCase(),
      syllableSeparation: '',
      usageContext: ins.ctx,
      museInstructions: 'Tono acogedor es-MX con pausa breve tras el nombre de la sección.',
      changeReason: ins.reason,
      requiredVoice: BOTH_OFFICIAL_VOICES,
      state: 'NUEVA',
      priority: 'P2_media',
      origin: 'pendiente_nuevo',
    });
  }

  // P2 (2): Consignas explícitas sonido vs grafía (§12)
  const phonoModePrompts: { text: string; ctx: string; reason: string }[] = [
    {
      text: '¿Qué palabra empieza con estas letras?',
      ctx: 'Ejercicios de reconocimiento de sílaba inicial escrita (§12).',
      reason: 'Diferenciar explícitamente evaluación ortográfica visual de conciencia fonológica oral.',
    },
    {
      text: '¿Cuál empieza con el mismo sonido?',
      ctx: 'Ejercicios de conciencia fonológica de sonido inicial (§12).',
      reason: 'Aclarar consigna auditiva sin confundir nombre de letra con fonema.',
    },
  ];
  for (const ins of phonoModePrompts) {
    const file = supplementalClipFile(ins.text);
    out.push({
      id: file.replace('.mp3', ''),
      fileName: file,
      category: 'fonologia',
      previousText: '',
      newText: ins.text,
      expectedPronunciation: ins.text.toLowerCase(),
      syllableSeparation: '',
      usageContext: ins.ctx,
      museInstructions: 'Entonación clara y pausada es-MX; enfatizar "letras" o "sonido".',
      changeReason: ins.reason,
      requiredVoice: BOTH_OFFICIAL_VOICES,
      state: 'NUEVA',
      priority: 'P2_media',
      origin: 'pendiente_nuevo',
    });
  }

  // P2 (27): Nombres oficiales aislados de las letras (§21, §36)
  for (const entry of ALPHABET) {
    out.push({
      id: `letter_name_${entry.key}`,
      fileName: `letter_name_${entry.key}.mp3`,
      category: 'letras',
      previousText: '',
      newText: entry.officialName,
      expectedPronunciation: `Nombre oficial aislado "${entry.officialName}" (${entry.phonemeHint})`,
      syllableSeparation: '',
      usageContext: `Abecedario y Memorama de letras: pronunciar solo el nombre oficial de ${entry.letter} (separado de su sonido y de la palabra ejemplo).`,
      museInstructions: `Leer únicamente el nombre oficial "${entry.officialName}" en es-MX, claro y sin añadir "de ${entry.word}".`,
      changeReason: 'Cubrir los 27 nombres oficiales aislados de letra sin caer a clips de palabras (§21/§36).',
      requiredVoice: BOTH_OFFICIAL_VOICES,
      state: 'NUEVA',
      priority: 'P2_media',
      origin: 'pendiente_nuevo',
    });
  }

  // P2 (34): Preguntas de conteo silábico para los reemplazos es-MX (practicePhonology.ts admite 1..5 sílabas)
  for (const spec of PENDING_ES_MX_REPLACEMENTS) {
    if (spec.syllables.length < 1 || spec.syllables.length > 5) continue;
    const syl = spec.syllables.join('-');
    const prompt = `¿Cuántas sílabas tiene la palabra ${spec.word.toLowerCase()}?`;
    out.push({
      id: `phono_practice_count_${spec.id}`,
      fileName: `phono_practice_count_${spec.id}.mp3`,
      category: 'fonologia',
      previousText: '',
      newText: prompt,
      expectedPronunciation: `¿cuán-tas sí-la-bas tie-ne la pa-la-bra ${syl}? (pronunciada fluida)`,
      syllableSeparation: syl,
      usageContext: `Conciencia fonológica — conteo de sílabas (${spec.syllables.length} sílabas) para reemplazo es-MX "${spec.word}".`,
      museInstructions: 'Ritmo lento y claro; pronunciar la palabra de forma natural sin pausas entre sílabas (no regalar la respuesta).',
      changeReason: 'Completar ejercicio de conteo silábico cuando se active PENDING_ES_MX_REPLACEMENTS.',
      requiredVoice: BOTH_OFFICIAL_VOICES,
      state: 'NUEVA',
      priority: 'P2_media',
      origin: 'pendiente_nuevo',
    });
  }

  // P3 (6): Anuncios específicos de premios entregados en Lote 3 (`1a8c318`).
  // Lista explícita para no perderlos al sincronizar recordedFiles.ts.
  const LOTE3_DELIVERED_REWARD_IDS = new Set([
    'hielo_r4',
    'reinoDragones_r1',
    'reinoDragones_r2',
    'reinoDragones_r3',
    'reinoDragones_r4',
    'reinoDragones_r5',
  ]);
  for (const reward of ALL_REWARDS) {
    if (!LOTE3_DELIVERED_REWARD_IDS.has(reward.id)) continue;
    const lowerName = reward.name.charAt(0).toLowerCase() + reward.name.slice(1);
    const text = `¡Conseguiste ${reward.article} ${lowerName}!`;
    const file = supplementalClipFile(text);
    out.push({
      id: file.replace('.mp3', ''),
      fileName: file,
      category: 'premios',
      previousText: '',
      newText: text,
      expectedPronunciation: text.toLowerCase(),
      syllableSeparation: '',
      usageContext: `Celebración específica de premio ${reward.id} (entregada en Lote 3).`,
      museInstructions: 'Tono alegre y festivo es-MX.',
      changeReason: 'Opcional de personalización ya integrada con Lote 3.',
      requiredVoice: BOTH_OFFICIAL_VOICES,
      state: 'NUEVA',
      priority: 'P3_baja',
      origin: 'lote3_122',
    });
  }

  return out;
}

export const LOTE3_DELIVERED_NEW_SPECS: readonly AudioGovernanceEntry[] = buildNewAudioSpecs();
export const AUDIO_REGENERATION_SPECS: readonly AudioGovernanceEntry[] = [
  ...LOTE3_DELIVERED_REGENERATION_SPECS,
  ...LOTE4_HUMAN_REVIEW_REGENERATION_SPECS,
].filter((e) => !MUSE_RECORDED_FILES.has(e.fileName));
export const AUDIO_NEW_SPECS: readonly AudioGovernanceEntry[] =
  LOTE3_DELIVERED_NEW_SPECS.filter((e) => !MUSE_RECORDED_FILES.has(e.fileName));

/** Archivos con bandera específica de escucha humana prioritaria. */
export const HIGH_RISK_WORD_STEMS: ReadonlySet<string> = new Set([
  // Diéresis
  'pinguino', 'pingüino', 'ciguena', 'cigüeña', 'aguita', 'agüita', 'verguenza', 'vergüenza',
  // X
  'xilofono', 'xilófono', 'taxi', 'mexico', 'méxico',
  // Préstamos
  'koala', 'kiwi', 'kilo', 'kiosco', 'karate', 'waffle',
  // Hiatos
  'pais', 'país', 'rio', 'río', 'buho', 'búho', 'grua', 'grúa', 'baul', 'baúl',
  'maiz', 'maíz', 'raiz', 'raíz', 'oido', 'oído', 'aereo', 'aéreo', 'heroe', 'héroe',
  // Mexicanismos clave
  'elote', 'jitomate', 'papalote', 'popote', 'totopo', 'camote',
  'molcajete', 'pinata', 'piñata', 'comal', 'agave', 'nopal', 'zopilote',
  // Homógrafos
  'uno', 'nu_animal',
]);

export const HIGH_RISK_SYLLABLE_PATTERN =
  /^sil_(?:ce|ci|ge|gi|gue|gui|que|qui|za|ze|zi|zo|zu|va|ve|vi|vo|vu|ha|he|hi|ho|hu|lla|lle|lli|llo|llu|nna|nne|nni|nno|nnu|xa|xe|xi|xo|xu|ra|re|ri|ro|ru)\.mp3$/;

export const KEY_REVIEW_NUMBER_FILES: ReadonlySet<string> = new Set([
  'num_0.mp3', 'num_1.mp3', 'num_16.mp3', 'num_22.mp3', 'num_23.mp3', 'num_26.mp3', 'num_100.mp3',
]);

export interface HumanReviewAssessment {
  needsReview: boolean;
  priority: AudioPriority;
  reason: string;
}

/**
 * Clasifica si un archivo existente en disco (no retirado ni regenerado) debe
 * figurar en MUSE_AUDIO_REVISION_PENDIENTE.csv para escucha humana dirigida.
 */
export function assessHumanAudioReview(
  fileName: string,
  spokenText: string,
  category: string,
  sizeRatio: number,
): HumanReviewAssessment {
  if (LOTE3_SHORT_CLIP_REVIEW_FILES.has(fileName)) {
    return {
      needsReview: true,
      priority: 'P1_alta',
      reason: 'Clip corto de Lote 3 generado con puntuación auxiliar (informe-audios.md): verificar pronunciación natural es-MX sin corte.',
    };
  }
  if (fileName === 'word_masa.mp3' || sizeRatio > 2.5) {
    return {
      needsReview: true,
      priority: 'P1_alta',
      reason: `Anomalía binaria de tamaño entre voces (ratio ${sizeRatio.toFixed(2)}×). Confirmar que no haya silencio ni palabra truncada/extra.`,
    };
  }
  if (fileName === 'abc_nn.mp3' || fileName === 'sel_nn.mp3' || spokenText.toLocaleLowerCase('es-MX') === 'ñandú') {
    return {
      needsReview: true,
      priority: 'P1_alta',
      reason: 'Bandera revisar_fase8_nandu_frecuencia: verificar claridad de "eñe" y naturalidad de "Ñandú" en es-MX.',
    };
  }
  if (fileName === 'abc_w.mp3' || fileName === 'sel_w.mp3' || spokenText.toLocaleLowerCase('es-MX') === 'waffle') {
    return {
      needsReview: true,
      priority: 'P1_alta',
      reason: 'Bandera revisar_fase8_waffle_prestamo: verificar pronunciación mexicana natural de "doble u" y préstamo "waffle".',
    };
  }
  if (HIGH_RISK_SYLLABLE_PATTERN.test(fileName)) {
    return {
      needsReview: true,
      priority: 'P1_alta',
      reason: 'Sílaba aislada fonéticamente sensible (ce/ci, ge/gi, gue/gui, que/qui, z, v, h muda, ll, ñ, x o r): confirmar sonido limpio sin deletrear ni distinción artificial.',
    };
  }
  if (fileName.startsWith('sil_')) {
    return {
      needsReview: true,
      priority: 'P2_media',
      reason: 'Sílaba aislada: confirmar pronunciación abierta natural sin deletrear letra por letra.',
    };
  }
  if (fileName.startsWith('abc_') || fileName.startsWith('sel_')) {
    return {
      needsReview: true,
      priority: 'P2_media',
      reason: 'Letra del abecedario: confirmar nombre oficial es-MX, seseo y yeísmo naturales sin exageración.',
    };
  }
  if (KEY_REVIEW_NUMBER_FILES.has(fileName)) {
    return {
      needsReview: true,
      priority: 'P2_media',
      reason: 'Numeral clave (cero, tilde o par homógrafo num_1 vs word_uno): confirmar acentuación prosódica es-MX.',
    };
  }
  const lower = spokenText.toLocaleLowerCase('es-MX');
  const wordStem = fileName.startsWith('word_') ? fileName.slice(5, -4) : '';
  if (
    category === 'palabras' &&
    (HIGH_RISK_WORD_STEMS.has(lower) || HIGH_RISK_WORD_STEMS.has(wordStem))
  ) {
    return {
      needsReview: true,
      priority: 'P2_media',
      reason: 'Palabra activa delicada (diéresis, X, préstamo, hiato, mexicanismo u homógrafo): confirmar pronunciación natural es-MX.',
    };
  }
  return { needsReview: false, priority: 'N/A', reason: '' };
}
