import { VoiceId } from '../types/lea';

export interface VoicePackInfo {
  id: VoiceId;
  label: string;
  description: string;
  language: string;
  recordedClipsCount: number;
  status: 'disponible' | 'respaldo_dispositivo';
  statusNote: string;
  basePath: string;
  ttsPitch: number;
  ttsRateOffset: number;
  preferredTtsKeywords: string[];
}

export const VOICE_PACKS: Record<VoiceId, VoicePackInfo> = {
  'femenina-natural': {
    id: 'femenina-natural',
    label: 'Maestra (Femenina natural)',
    description: 'Voz femenina cálida en español latinoamericano con 138 clips naturales pregrabados.',
    language: 'es-MX',
    recordedClipsCount: 138,
    status: 'disponible',
    statusNote: '138 clips naturales pregrabados disponibles offline + respaldo en español para frases nuevas.',
    basePath: './audio/femenina-natural',
    ttsPitch: 1.08,
    ttsRateOffset: -0.06,
    preferredTtsKeywords: ['paulina', 'dalia', 'sabina', 'sofia', 'paloma', 'elena', 'monica', 'mexic', 'es-mx', 'es-419', 'es-us', 'google español'],
  },
  masculina: {
    id: 'masculina',
    label: 'Maestro (Masculina)',
    description: 'Voz masculina amable en español latinoamericano.',
    language: 'es-MX',
    recordedClipsCount: 0,
    status: 'respaldo_dispositivo',
    statusNote: 'Paquete MP3 pendiente de grabación; usa voz española masculina del dispositivo (sin inglés).',
    basePath: './audio/masculina',
    ttsPitch: 0.82,
    ttsRateOffset: -0.08,
    preferredTtsKeywords: ['jorge', 'diego', 'carlos', 'raul', 'juan', 'alvaro', 'es-mx', 'es-419', 'es-us'],
  },
  'infantil-femenina': {
    id: 'infantil-femenina',
    label: 'Amiguita (Infantil femenina)',
    description: 'Voz juvenil femenina alegre en español latinoamericano.',
    language: 'es-MX',
    recordedClipsCount: 0,
    status: 'respaldo_dispositivo',
    statusNote: 'Paquete MP3 pendiente de grabación; usa voz española juvenil/aguda del dispositivo.',
    basePath: './audio/infantil-femenina',
    ttsPitch: 1.28,
    ttsRateOffset: -0.04,
    preferredTtsKeywords: ['paulina', 'sofia', 'dalia', 'es-mx', 'es-419', 'es-us'],
  },
  'infantil-masculina': {
    id: 'infantil-masculina',
    label: 'Amiguito (Infantil masculina)',
    description: 'Voz juvenil masculina alegre en español latinoamericano.',
    language: 'es-MX',
    recordedClipsCount: 0,
    status: 'respaldo_dispositivo',
    statusNote: 'Paquete MP3 pendiente de grabación; usa voz española juvenil del dispositivo.',
    basePath: './audio/infantil-masculina',
    ttsPitch: 1.18,
    ttsRateOffset: -0.04,
    preferredTtsKeywords: ['diego', 'jorge', 'es-mx', 'es-419', 'es-us'],
  },
};

export const VOICE_PACK_LIST: VoicePackInfo[] = Object.values(VOICE_PACKS);

/**
 * Exact set of the 138 real MP3 clips extracted from juego-de-aprendizaje-exportable.html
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
