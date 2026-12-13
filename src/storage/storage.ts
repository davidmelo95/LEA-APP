import {
  ALL_WORLD_IDS,
  BOY_WORLDS,
  GIRL_WORLDS,
} from '../data/worlds';
import {
  AreaId,
  CompanionId,
  LeaDatabase,
  Profile,
  WorldId,
  WorldPreferenceGroup,
} from '../types/lea';

export const DB_VERSION = 3;
export const STORAGE_KEY = 'lea_app_db_v2';
export const LEGACY_KEY = 'leah_progress_v2';
const IDB_NAME = 'lea_app_idb';
const IDB_STORE = 'state';

function createEmptyCollectibles(): Record<WorldId, number> {
  return {
    sirenas: 0,
    hielo: 0,
    bosque: 0,
    luciernagas: 0,
    baile: 0,
    biblioteca: 0,
    heroes: 0,
    plataformas: 0,
    espacio: 0,
    dinosaurios: 0,
    oceano: 0,
    robots: 0,
  };
}

/**
 * Safely hydrates older LEA 2.0 profiles (v2 -> v3) without losing any data.
 */
export function normalizeProfile(raw: Profile): Profile {
  const collectibles = { ...createEmptyCollectibles(), ...(raw.collectibles ?? {}) };
  const skills = Object.fromEntries(
    Object.entries(raw.skills ?? {}).map(([k, sk]) => [
      k,
      {
        ...sk,
        recentAutonomous: Array.isArray(sk.recentAutonomous) ? sk.recentAutonomous : [],
        historicalMastery: typeof sk.historicalMastery === 'number' ? sk.historicalMastery : sk.mastery ?? 0,
        recentMastery: typeof sk.recentMastery === 'number' ? sk.recentMastery : sk.mastery ?? 0,
      },
    ]),
  );

  return {
    ...raw,
    skills,
    itemMastery: raw.itemMastery ?? {},
    levelStars: raw.levelStars ?? {},
    completedLevels: Array.isArray(raw.completedLevels) ? raw.completedLevels : [],
    collectibles,
    recentAttempts: Array.isArray(raw.recentAttempts) ? raw.recentAttempts : [],
    sessions: Array.isArray(raw.sessions) ? raw.sessions : [],
  };
}

export function createDefaultProfile(options?: {
  id?: string;
  name?: string;
  age?: number;
  genderPref?: 'nina' | 'nino' | 'neutro';
  companionId?: CompanionId;
  worldPreference?: WorldPreferenceGroup;
}): Profile {
  const now = Date.now();
  const pref: WorldPreferenceGroup =
    options?.worldPreference ??
    (options?.genderPref === 'nino'
      ? 'nino'
      : options?.genderPref === 'neutro'
        ? 'todas'
        : 'nina');

  return {
    id: options?.id ?? `profile_${now}`,
    name: options?.name ?? 'Leah',
    age: options?.age ?? 6,
    genderPref: options?.genderPref ?? 'nina',
    companionId: options?.companionId ?? 'coral',
    accessoryId: 'none',
    unlockedAccessories: ['none'],
    difficultyMode: 'auto',
    areaDifficulty: {},
    sessionLength: 6,
    audio: {
      voiceId: 'femenina-natural',
      voiceVolume: 1,
      sfxVolume: 0.75,
      musicVolume: 0.35,
      speechRate: 0.94,
    },
    accessibility: {
      reducedMotion: false,
      vibrationEnabled: true,
      showCompanion: true,
      quietAmbient: false,
    },
    worldRotation: {
      preference: pref,
      autoRotate: true,
      fixedWorldId: null,
      favorites: pref === 'nina' ? [GIRL_WORLDS[0]] : pref === 'nino' ? [BOY_WORLDS[0]] : [],
      excluded: [],
      customSelected: [...ALL_WORLD_IDS],
      history: [],
    },
    skills: {},
    itemMastery: {},
    areaStars: {},
    levelStars: {},
    completedLevels: [],
    collectibles: createEmptyCollectibles(),
    recentAttempts: [],
    sessions: [],
    createdAt: now,
    updatedAt: now,
  };
}

/**
 * Migrates legacy `leah_progress_v2` stars into a LEA 2.0 Profile idempotently.
 */
export function migrateLegacyProgress(
  profile: Profile,
  legacyRaw: string | null,
): { profile: Profile; migrated: boolean; backup?: Record<string, number> } {
  if (!legacyRaw) return { profile, migrated: false };
  try {
    const parsed = JSON.parse(legacyRaw) as Record<string, number>;
    if (!parsed || typeof parsed !== 'object') return { profile, migrated: false };

    const mapToArea: Record<string, AreaId> = {
      count: 'numeros',
      findNum: 'numeros',
      bubblesNum: 'numeros',
      sumVisual: 'sumas',
      sumStars: 'sumas',
      mono: 'mono',
      buildWord: 'silabas',
      abcFind: 'abc',
      abcPicture: 'abc',
      abcBubbles: 'abc',
    };

    const nextStars: Partial<Record<AreaId, number>> = { ...profile.areaStars };
    let anyMigrated = false;

    for (const [k, stars] of Object.entries(parsed)) {
      const area = mapToArea[k];
      if (area && typeof stars === 'number' && stars > 0) {
        nextStars[area] = Math.max(nextStars[area] || 0, Math.min(3, Math.round(stars)));
        anyMigrated = true;
      }
    }

    if (!anyMigrated) return { profile, migrated: false };

    return {
      profile: { ...profile, areaStars: nextStars, updatedAt: Date.now() },
      migrated: true,
      backup: parsed,
    };
  } catch {
    return { profile, migrated: false };
  }
}

export function createInitialDatabase(legacyRaw?: string | null): LeaDatabase {
  const baseProfile = createDefaultProfile({ id: 'leah_default', name: 'Leah', age: 6, genderPref: 'nina' });
  const mig = migrateLegacyProgress(baseProfile, legacyRaw ?? null);
  return {
    version: DB_VERSION,
    activeProfileId: mig.profile.id,
    profiles: [mig.profile],
    legacyMigrated: mig.migrated,
    legacyBackup: mig.backup,
  };
}

/**
 * Validates and parses an imported JSON backup safely (supports v2 & v3 schemas).
 */
export function parseBackupJson(raw: string): { ok: true; data: LeaDatabase } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(raw) as Partial<LeaDatabase>;
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: 'El archivo no contiene un formato JSON válido.' };
    }
    if (typeof parsed.version !== 'number' || parsed.version > DB_VERSION + 1) {
      return { ok: false, error: 'La versión del respaldo no es compatible.' };
    }
    if (!Array.isArray(parsed.profiles) || parsed.profiles.length === 0) {
      return { ok: false, error: 'El respaldo no contiene perfiles educativos.' };
    }
    for (const p of parsed.profiles) {
      if (!p || typeof p.id !== 'string' || typeof p.name !== 'string') {
        return { ok: false, error: 'Uno de los perfiles del respaldo está incompleto.' };
      }
    }
    const normalizedProfiles = (parsed.profiles as Profile[]).map(normalizeProfile);
    const activeId = normalizedProfiles.some((p) => p.id === parsed.activeProfileId)
      ? (parsed.activeProfileId as string)
      : normalizedProfiles[0].id;

    return {
      ok: true,
      data: {
        version: DB_VERSION,
        activeProfileId: activeId,
        profiles: normalizedProfiles,
        legacyMigrated: Boolean(parsed.legacyMigrated),
        legacyBackup: parsed.legacyBackup,
      },
    };
  } catch {
    return { ok: false, error: 'No se pudo leer el archivo JSON. Verifica que no esté dañado.' };
  }
}

function openIdb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function loadDatabase(): Promise<LeaDatabase> {
  const idb = await openIdb();
  if (idb) {
    const fromIdb = await new Promise<LeaDatabase | null>((resolve) => {
      try {
        const tx = idb.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(STORAGE_KEY);
        req.onsuccess = () => resolve((req.result as LeaDatabase) ?? null);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    if (fromIdb && Array.isArray(fromIdb.profiles) && fromIdb.profiles.length > 0) {
      return {
        ...fromIdb,
        version: DB_VERSION,
        profiles: fromIdb.profiles.map(normalizeProfile),
      };
    }
  }

  if (typeof localStorage !== 'undefined') {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = parseBackupJson(raw);
      if (parsed.ok) return parsed.data;
    }
    const legacyRaw = localStorage.getItem(LEGACY_KEY);
    const fresh = createInitialDatabase(legacyRaw);
    await saveDatabase(fresh);
    return fresh;
  }

  return createInitialDatabase(null);
}

export async function saveDatabase(db: LeaDatabase): Promise<{ ok: boolean; error?: string }> {
  let savedLocal = false;
  let savedIdb = false;

  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
      savedLocal = true;
    } catch {
      savedLocal = false;
    }
  }

  const idb = await openIdb();
  if (idb) {
    savedIdb = await new Promise<boolean>((resolve) => {
      try {
        const tx = idb.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(db, STORAGE_KEY);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch {
        resolve(false);
      }
    });
  }

  if (!savedLocal && !savedIdb) {
    return {
      ok: false,
      error: 'No se pudo guardar el progreso en el dispositivo (almacenamiento lleno o bloqueado).',
    };
  }
  return { ok: true };
}
