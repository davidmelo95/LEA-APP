import { MUSE_RECORDED_FILES } from './recordedFiles';
import { VoiceId } from '../types/lea';

export interface VoicePackInfo {
  id: VoiceId;
  categoryLabel: 'Femenina' | 'Masculina';
  label: string;
  shortLabel: string;
  description: string;
  language: string;
  priorityOrder: 1 | 2;
  recordedClipsCount: number;
  approxSizeMb: number;
  cacheName: string;
  status: 'completo';
  statusNote: string;
  basePath: string;
  ttsPitch: number;
  ttsRateOffset: number;
  preferredTtsKeywords: string[];
}

export const LEGACY_VOICE_CACHE_NAMES = ['lea-voice-clips-v1', 'lea-voice-clips-v2'] as const;

/**
 * 2 official natural Spanish (es-MX) recorded voice packs (630 MP3 each = 1,260 total).
 * Preserves 100% of the Muse audio packs in public/audio/femenina-natural and public/audio/masculina.
 */
export const VOICE_PACKS: Record<VoiceId, VoicePackInfo> = {
  'femenina-natural': {
    id: 'femenina-natural',
    categoryLabel: 'Femenina',
    label: 'Voz femenina (Español latinoamericano)',
    shortLabel: 'Voz femenina',
    description: 'Voz femenina natural, alegre y clara en español mexicano (630 audios grabados).',
    language: 'es-MX',
    priorityOrder: 1,
    recordedClipsCount: MUSE_RECORDED_FILES.size,
    approxSizeMb: 34,
    cacheName: 'lea-voice-femenina-v3',
    status: 'completo',
    statusNote:
      'Grabaciones de Muse en español latinoamericano. Las locuciones faltantes usan respaldo de voz española del dispositivo.',
    basePath: './audio/femenina-natural',
    ttsPitch: 1.0,
    ttsRateOffset: -0.04,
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
  },
  masculina: {
    id: 'masculina',
    categoryLabel: 'Masculina',
    label: 'Voz masculina (Español latinoamericano)',
    shortLabel: 'Voz masculina',
    description: 'Voz masculina natural, amable y clara en español mexicano (630 audios grabados).',
    language: 'es-MX',
    priorityOrder: 2,
    recordedClipsCount: MUSE_RECORDED_FILES.size,
    approxSizeMb: 34,
    cacheName: 'lea-voice-masculina-v3',
    status: 'completo',
    statusNote:
      'Grabaciones de Muse en español latinoamericano. Las locuciones faltantes usan respaldo de voz española del dispositivo.',
    basePath: './audio/masculina',
    ttsPitch: 0.96,
    ttsRateOffset: -0.05,
    preferredTtsKeywords: ['jorge', 'diego', 'carlos', 'raul', 'juan', 'alvaro', 'es-mx', 'es-419', 'es-us'],
  },
};

export const VOICE_PACK_LIST: VoicePackInfo[] = [
  VOICE_PACKS['femenina-natural'],
  VOICE_PACKS.masculina,
];

/**
 * Safely migrates any legacy voice ID (such as infantil-femenina / infantil-masculina)
 * to one of the 2 supported natural MP3 voices without losing profile data.
 */
export function normalizeVoiceId(raw: string | undefined | null): VoiceId {
  if (raw === 'masculina' || raw === 'infantil-masculina') {
    return 'masculina';
  }
  return 'femenina-natural';
}

export function getVoiceCacheName(voiceId: VoiceId): string {
  return VOICE_PACKS[normalizeVoiceId(voiceId)].cacheName;
}
