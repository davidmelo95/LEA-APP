import { VoiceId } from '../types/lea';

export interface VoicePackInfo {
  id: VoiceId;
  categoryLabel: 'Mujer' | 'Hombre' | 'Niña' | 'Niño';
  label: string;
  description: string;
  language: string;
  priorityOrder: 1 | 2 | 3 | 4;
  recordedClipsCount: number;
  status: 'completo_juvenil' | 'parcial_reutilizado' | 'pendiente_grabacion';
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
    description: 'Voz femenina juvenil, alegre y clara en español mexicano/latinoamericano. Prioridad 1 para cobertura total.',
    language: 'es-MX',
    priorityOrder: 1,
    recordedClipsCount: 630,
    status: 'completo_juvenil',
    statusNote:
      'Paquete juvenil completo: 630 MP3 grabados en español mexicano (pendientes de auditoría auditiva) + respaldo TTS español mexicano solo para textos fuera del catálogo.',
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
    description: 'Voz masculina juvenil, amable y clara en español mexicano/latinoamericano.',
    language: 'es-MX',
    priorityOrder: 2,
    recordedClipsCount: 630,
    status: 'completo_juvenil',
    statusNote:
      'Paquete juvenil completo: 630 MP3 grabados en español mexicano (pendientes de auditoría auditiva) + respaldo TTS español mexicano solo para textos fuera del catálogo.',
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
 * El conjunto de clips grabados disponibles se deriva del catálogo completo
 * en audioCatalog.ts (RECORDED_CLIP_FILES); Mujer y Hombre comparten el
 * mismo catálogo de archivos en carpetas distintas.
 */
