import type { LeaDatabase } from '../types/lea';
import { normalizeProfile } from '../storage/storage';

export const KEEP_LOCAL_PREFS_KEY = 'lea_cloud_keep_local_prefs_v1';

const CANONICAL_AUDIO = {
  voiceId: 'femenina-natural' as const,
  voiceVolume: 1,
  sfxVolume: 0.75,
  musicVolume: 0.28,
  speechRate: 1.0,
};

const CANONICAL_ACCESSIBILITY = {
  reducedMotion: false,
  vibrationEnabled: true,
  showCompanion: true,
  quietAmbient: false,
};

export function readKeepLocalDevicePrefs(): boolean {
  try {
    if (typeof localStorage === 'undefined') return true;
    return localStorage.getItem(KEEP_LOCAL_PREFS_KEY) !== '0';
  } catch {
    return true;
  }
}

export function writeKeepLocalDevicePrefs(keep: boolean): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(KEEP_LOCAL_PREFS_KEY, keep ? '1' : '0');
  } catch {
    // Storage unavailable; caller keeps state in memory.
  }
}

/**
 * Preserves per-device audio and accessibility settings for profiles that already
 * exist locally. Brand-new profile IDs from another device keep their incoming settings.
 */
export function applyLocalDevicePreferences(
  incoming: LeaDatabase,
  local: LeaDatabase,
  keepLocal: boolean,
): LeaDatabase {
  if (!keepLocal) return incoming;
  const localById = new Map(local.profiles.map((p) => [p.id, p]));
  let changed = false;
  const profiles = incoming.profiles.map((p) => {
    const existing = localById.get(p.id);
    if (!existing) return p;
    changed = true;
    return {
      ...p,
      audio: { ...existing.audio },
      accessibility: { ...existing.accessibility },
    };
  });
  return changed ? { ...incoming, profiles } : incoming;
}

/**
 * Replaces device-local audio and accessibility values with fixed canonical values
 * so changing volume/voice/reducedMotion on one device does not cause false sync conflicts.
 */
export function stripDevicePreferencesForHash(db: LeaDatabase): LeaDatabase {
  return {
    ...db,
    profiles: db.profiles.map((raw) => {
      const p = normalizeProfile(raw);
      return {
        ...p,
        audio: { ...CANONICAL_AUDIO },
        accessibility: { ...CANONICAL_ACCESSIBILITY },
      };
    }),
  };
}
