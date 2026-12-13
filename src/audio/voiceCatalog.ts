import { VoiceId } from '../types/lea';

export interface VoicePackInfo {
  id: VoiceId;
  categoryLabel: 'Mujer' | 'Hombre' | 'Niña' | 'Niño';
  label: string;
  description: string;
  language: string;
  priorityOrder: 1 | 2 | 3 | 4;
  recordedClipsCount: number;
  status: 'parcial_reutilizado' | 'pendiente_grabacion';
  statusNote: string;
  basePath: string;
  /** Keep pitch near 1.0 so TTS never sounds artificially chipmunk-like. */
  ttsPitch: number;
  ttsRateOffset: number;
  preferredTtsKeywords: string[];
  recommendedBatchVoice: string;
}

/**
 * 4 Voice Categories required by master spec (§15):
 * Mujer, Hombre, Niña, Niño.
 *
 * IMPORTANT HONESTY NOTE:
 * - Pitch-shifting an adult TTS voice is NOT considered a natural child voice.
 * - Priority #1 is completing 100% natural Spanish (es-MX) MP3 coverage for "Mujer"
 *   via scripts/generate-audio-pack.mjs (using free local edge-tts or piper, or real voice recording),
 *   and then generating dedicated natural voice packs for Hombre, Niña, and Niño.
 */
export const VOICE_PACKS: Record<VoiceId, VoicePackInfo> = {
  'femenina-natural': {
    id: 'femenina-natural',
    categoryLabel: 'Mujer',
    label: 'Mujer (Español latinoamericano)',
    description: 'Voz femenina cálida y clara en español mexicano/latinoamericano. Prioridad 1 para cobertura total.',
    language: 'es-MX',
    priorityOrder: 1,
    recordedClipsCount: 138,
    status: 'parcial_reutilizado',
    statusNote:
      '138 MP3 reutilizados de la versión anterior (pendientes de auditoría auditiva) + respaldo TTS español mexicano para textos nuevos. Usa scripts/generate-audio-pack.mjs para completar el paquete offline.',
    basePath: './audio/femenina-natural',
    ttsPitch: 1.0,
    ttsRateOffset: -0.05,
    preferredTtsKeywords: [
      'dalia',
      'paulina',
      'sabina',
      'sofia',
      'paloma',
      'elena',
      'monica',
      'es-mx',
      'es-419',
      'es-us',
      'google español',
    ],
    recommendedBatchVoice: 'es-MX-DaliaNeural',
  },
  masculina: {
    id: 'masculina',
    categoryLabel: 'Hombre',
    label: 'Hombre (Español latinoamericano)',
    description: 'Voz masculina amable y clara en español mexicano/latinoamericano.',
    language: 'es-MX',
    priorityOrder: 2,
    recordedClipsCount: 0,
    status: 'pendiente_grabacion',
    statusNote:
      'Paquete MP3 pendiente de generación por lotes (0 MP3 grabados). Mientras tanto usa voz masculina en español del dispositivo (sin inglés).',
    basePath: './audio/masculina',
    ttsPitch: 0.96,
    ttsRateOffset: -0.06,
    preferredTtsKeywords: ['jorge', 'diego', 'carlos', 'raul', 'juan', 'alvaro', 'es-mx', 'es-419', 'es-us'],
    recommendedBatchVoice: 'es-MX-JorgeNeural',
  },
  'infantil-femenina': {
    id: 'infantil-femenina',
    categoryLabel: 'Niña',
    label: 'Niña (Voz infantil femenina)',
    description: 'Voz infantil femenina natural (requiere grabación real o modelo infantil dedicado; NO subir tono a voz adulta).',
    language: 'es-MX',
    priorityOrder: 3,
    recordedClipsCount: 0,
    status: 'pendiente_grabacion',
    statusNote:
      'Paquete MP3 infantil pendiente. No se altera artificialmente el tono de voz adulta; usa voz española juvenil nativa si el dispositivo la tiene o respaldo es-MX natural.',
    basePath: './audio/infantil-femenina',
    ttsPitch: 1.04,
    ttsRateOffset: -0.03,
    preferredTtsKeywords: ['marina', 'nur', 'sofia', 'paulina', 'dalia', 'es-mx', 'es-419', 'es-us'],
    recommendedBatchVoice: 'es-MX-MarinaNeural',
  },
  'infantil-masculina': {
    id: 'infantil-masculina',
    categoryLabel: 'Niño',
    label: 'Niño (Voz infantil masculina)',
    description: 'Voz infantil masculina natural (requiere grabación real o modelo infantil dedicado; NO subir tono a voz adulta).',
    language: 'es-MX',
    priorityOrder: 4,
    recordedClipsCount: 0,
    status: 'pendiente_grabacion',
    statusNote:
      'Paquete MP3 infantil pendiente. No se altera artificialmente el tono de voz adulta; usa voz española juvenil nativa si el dispositivo la tiene o respaldo es-MX natural.',
    basePath: './audio/infantil-masculina',
    ttsPitch: 1.0,
    ttsRateOffset: -0.03,
    preferredTtsKeywords: ['yago', 'diego', 'jorge', 'es-mx', 'es-419', 'es-us'],
    recommendedBatchVoice: 'es-MX-YagoNeural',
  },
};

export const VOICE_PACK_LIST: VoicePackInfo[] = Object.values(VOICE_PACKS);

/**
 * Exact set of the 138 MP3 clips extracted from juego-de-aprendizaje-exportable.html.
 * Marked honestly as 'grabado_por_auditar' in audioCatalog.ts until verified by ear.
 */
export const RECORDED_FEMENINA_CLIPS = new Set<string>([
  'abc_a.mp3', 'abc_b.mp3', 'abc_c.mp3', 'abc_d.mp3', 'abc_e.mp3', 'abc_f.mp3', 'abc_g.mp3',
  'abc_h.mp3', 'abc_i.mp3', 'abc_j.mp3', 'abc_k.mp3', 'abc_l.mp3', 'abc_m.mp3', 'abc_n.mp3',
  'abc_nn.mp3', 'abc_o.mp3', 'abc_p.mp3', 'abc_q.mp3', 'abc_r.mp3', 'abc_s.mp3', 'abc_t.mp3',
  'abc_u.mp3', 'abc_v.mp3', 'abc_w.mp3', 'abc_x.mp3', 'abc_y.mp3', 'abc_z.mp3',
  'count_q.mp3', 'hello.mp3', 'inst_abc_explore.mp3', 'inst_abc_picture.mp3', 'inst_catch.mp3',
  'inst_count.mp3', 'inst_find_num.mp3', 'inst_mono_choose.mp3', 'inst_mono_complete.mp3',
  'inst_mono_listen.mp3', 'inst_word_build.mp3',
  'num_1.mp3', 'num_2.mp3', 'num_3.mp3', 'num_4.mp3', 'num_5.mp3',
  'num_6.mp3', 'num_7.mp3', 'num_8.mp3', 'num_9.mp3', 'num_10.mp3',
  'praise1.mp3', 'praise2.mp3', 'praise3.mp3', 'praise4.mp3',
  'sel_a.mp3', 'sel_b.mp3', 'sel_c.mp3', 'sel_d.mp3', 'sel_e.mp3', 'sel_f.mp3', 'sel_g.mp3',
  'sel_h.mp3', 'sel_i.mp3', 'sel_j.mp3', 'sel_k.mp3', 'sel_l.mp3', 'sel_m.mp3', 'sel_n.mp3',
  'sel_nn.mp3', 'sel_o.mp3', 'sel_p.mp3', 'sel_q.mp3', 'sel_r.mp3', 'sel_s.mp3', 'sel_t.mp3',
  'sel_u.mp3', 'sel_v.mp3', 'sel_w.mp3', 'sel_x.mp3', 'sel_y.mp3', 'sel_z.mp3',
  'sil_da.mp3', 'sil_de.mp3', 'sil_di.mp3', 'sil_do.mp3', 'sil_du.mp3',
  'sil_la.mp3', 'sil_le.mp3', 'sil_li.mp3', 'sil_lo.mp3', 'sil_lu.mp3',
  'sil_ma.mp3', 'sil_me.mp3', 'sil_mi.mp3', 'sil_mo.mp3', 'sil_mu.mp3',
  'sil_na.mp3', 'sil_ne.mp3', 'sil_ni.mp3', 'sil_no.mp3', 'sil_nu.mp3',
  'sil_pa.mp3', 'sil_pe.mp3', 'sil_pi.mp3', 'sil_po.mp3', 'sil_pu.mp3',
  'sil_sa.mp3', 'sil_se.mp3', 'sil_si.mp3', 'sil_so.mp3', 'sil_su.mp3',
  'sil_ta.mp3', 'sil_te.mp3', 'sil_ti.mp3', 'sil_to.mp3', 'sil_tu.mp3',
  'sum_1_1.mp3', 'sum_1_2.mp3', 'sum_1_4.mp3', 'sum_2_2.mp3', 'sum_2_3.mp3', 'sum_2_5.mp3',
  'sum_3_3.mp3', 'sum_3_4.mp3', 'sum_4_3.mp3', 'sum_4_5.mp3', 'sum_5_3.mp3', 'sum_5_5.mp3',
  'tryagain.mp3', 'win.mp3',
  'word_dedo.mp3', 'word_luna.mp3', 'word_mapa.mp3', 'word_mesa.mp3', 'word_mono.mp3',
  'word_pato.mp3', 'word_pelota.mp3', 'word_sapo.mp3', 'word_sopa.mp3', 'word_tomate.mp3',
]);
