import { normalizeLearningAids } from '../engine/learningAids';
import {
  PEDAGOGICAL_MIGRATION_VERSION,
  migrateProfilePedagogicalEvidence,
} from '../engine/pedagogicalMigration';
import { normalizeRewardProgress,isLearningRewardArea } from '../data/motivation';
import { getLevelsForArea } from '../data/levels';
import { normalizePet, canEquipOutfit } from '../data/pets';
import {
  ALL_WORLD_IDS,
  BOY_WORLDS,
  GIRL_WORLDS,
} from '../data/worlds';
import { deriveInitialUnlockedRewards } from '../data/rewardsCatalog';
import { normalizeVoiceId } from '../audio/voiceCatalog';
import {
  AreaId,
  CompanionId,
  LeaDatabase,
  Profile,
  WorldId,
  WorldPreferenceGroup,
} from '../types/lea';

export const DB_VERSION = 4;
export const STORAGE_KEY = 'lea_app_db_v2';
export const LEGACY_KEY = 'leah_progress_v2';
const IDB_NAME = 'lea_app_idb';
const IDB_STORE = 'state';

function createEmptyCollectibles(): Record<WorldId, number> {
  const rec = {} as Record<WorldId, number>;
  for (const id of ALL_WORLD_IDS) {
    rec[id] = 0;
  }
  return rec;
}

export function computeDatabaseTimestamp(db: LeaDatabase | null | undefined): number {
  if (!db || !Array.isArray(db.profiles)) return 0;
  const maxProfile = db.profiles.reduce((max, p) => Math.max(max, Number(p?.updatedAt) || 0), 0);
  return Math.max(Number(db.updatedAt) || 0, maxProfile);
}

/**
 * Pure conflict resolver between IndexedDB and localStorage copies:
 * chooses whichever valid snapshot has the newer timestamp (never silently overwrites newer progress).
 */
export function pickNewestDatabase(
  fromIdb: LeaDatabase | null,
  fromLocal: LeaDatabase | null,
): LeaDatabase | null {
  const validIdb = fromIdb && Array.isArray(fromIdb.profiles) && fromIdb.profiles.length > 0 ? fromIdb : null;
  const validLocal = fromLocal && Array.isArray(fromLocal.profiles) && fromLocal.profiles.length > 0 ? fromLocal : null;
  if (!validIdb && !validLocal) return null;
  if (validIdb && !validLocal) return validIdb;
  if (!validIdb && validLocal) return validLocal;
  const idbTs = computeDatabaseTimestamp(validIdb);
  const localTs = computeDatabaseTimestamp(validLocal);
  return localTs > idbTs ? validLocal : validIdb;
}

/**
 * Safely hydrates older LEA 2.0 profiles (v2/v3 -> v4) without losing any data.
 * Migrates legacy child voices to the 2 official recorded voices (femenina-natural / masculina),
 * computes persistent totalStarsEarned, and skips onboarding for profiles that already have real progress.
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

  const sessions = Array.isArray(raw.sessions) ? raw.sessions : [];
  const completedLevels = Array.isArray(raw.completedLevels) ? raw.completedLevels : [];
  const practicedLevels = Array.isArray(raw.practicedLevels) ? raw.practicedLevels : [];
  const areaStars = raw.areaStars ?? {};
  const levelStars = raw.levelStars ?? {};
  const levelBestAccuracy = raw.levelBestAccuracy ?? {};

  // Recreational ratings are preserved but never reconstructed as spendable stars.
  const derivedSessionStars = sessions.filter(s=>isLearningRewardArea(s.area)).reduce((acc, s) => acc + (Number(s.stars) || 0), 0);
  const derivedAreaStars = Object.entries(areaStars).filter(([area])=>isLearningRewardArea(area as AreaId)).reduce((acc, [,n]) => acc + (Number(n) || 0), 0);
  const recreationalLevels=new Set((['memorama','rompecabezas','logica'] as const).flatMap(a=>getLevelsForArea(a).map(l=>l.id)));
  const derivedLevelStars = Object.entries(levelStars).filter(([id])=>!recreationalLevels.has(id)).reduce((acc, [,n]) => acc + (Number(n) || 0), 0);
  const minStars = Math.max(derivedSessionStars, derivedAreaStars, derivedLevelStars);
  const totalStarsEarned =
    raw.rewardProgress?.economy?.version===2 ? Math.max(0,Number(raw.totalStarsEarned)||0) : typeof raw.totalStarsEarned === 'number' ? Math.max(raw.totalStarsEarned, minStars) : minStars;

  const hasExistingProgress =
    sessions.length > 0 ||
    completedLevels.length > 0 ||
    practicedLevels.length > 0 ||
    Object.keys(areaStars).length > 0 ||
    Object.keys(skills).length > 0 ||
    Object.keys(raw.itemMastery ?? {}).length > 0;

  const onboardingCompleted =
    typeof raw.onboardingCompleted === 'boolean' ? raw.onboardingCompleted : hasExistingProgress;

  const rawDims = raw.evidenceByDimension;
  let evidenceByDimension: Profile['evidenceByDimension'];
  if (rawDims && typeof rawDims === 'object') {
    const cleaned: NonNullable<Profile['evidenceByDimension']> = {};
    for (const [dim, entry] of Object.entries(rawDims)) {
      if (entry && typeof entry === 'object' && typeof entry.attempts === 'number') {
        cleaned[dim as keyof NonNullable<Profile['evidenceByDimension']>] = {
          dimension: entry.dimension ?? (dim as keyof NonNullable<Profile['evidenceByDimension']>),
          attempts: Math.max(0, Number(entry.attempts) || 0),
          autonomousAttempts: Math.max(0, Number(entry.autonomousAttempts) || 0),
          autonomousCorrect: Math.max(0, Number(entry.autonomousCorrect) || 0),
          assistedCorrect: Math.max(0, Number(entry.assistedCorrect) || 0),
          recentAutonomous: Array.isArray(entry.recentAutonomous) ? entry.recentAutonomous.slice(-12) : [],
          mastery: Math.max(0, Math.min(100, Number(entry.mastery) || 0)),
          lastPracticedAt: Number(entry.lastPracticedAt) || 0,
        };
      }
    }
    if (Object.keys(cleaned).length > 0) evidenceByDimension = cleaned;
  }

  const normalized:Profile = {
    ...raw,
    companionId: normalizePet(raw.companionId,raw.genderPref),
    outfitId: raw.outfitId && (raw.outfitId==='auto'||ALL_WORLD_IDS.includes(raw.outfitId)) && canEquipOutfit(raw,raw.outfitId)?raw.outfitId:'auto',
    onboardingCompleted,
    priorityAreas: Array.isArray(raw.priorityAreas) ? raw.priorityAreas : [],
    fixedMechanicMode: Boolean(raw.fixedMechanicMode),
    learningAids:normalizeLearningAids(raw.learningAids),
    parentUnlockAllLevels: Boolean(raw.parentUnlockAllLevels),
    audio: {
      voiceId: normalizeVoiceId(raw.audio?.voiceId),
      voiceVolume: typeof raw.audio?.voiceVolume === 'number' ? raw.audio.voiceVolume : 1,
      sfxVolume: typeof raw.audio?.sfxVolume === 'number' ? raw.audio.sfxVolume : 0.75,
      musicVolume: typeof raw.audio?.musicVolume === 'number' ? raw.audio.musicVolume : 0.28,
      speechRate: typeof raw.audio?.speechRate === 'number' ? raw.audio.speechRate : 1.0,
    },
    skills,
    itemMastery: raw.itemMastery ?? {},
    areaStars,
    levelStars,
    levelBestAccuracy,
    practicedLevels,
    completedLevels,
    totalStarsEarned,
    collectibles,
    unlockedRewardIds: Array.isArray(raw.unlockedRewardIds)
      ? raw.unlockedRewardIds
      : deriveInitialUnlockedRewards(collectibles),
    recentAttempts: Array.isArray(raw.recentAttempts) ? raw.recentAttempts : [],
    sessions,
    ...(evidenceByDimension ? { evidenceByDimension } : {}),
  };
  normalized.rewardProgress=normalizeRewardProgress(normalized);
  return migrateProfilePedagogicalEvidence(normalized);
}

export function createDefaultProfile(options?: {
  id?: string;
  name?: string;
  age?: number;
  genderPref?: 'nina' | 'nino' | 'neutro';
  companionId?: CompanionId;
  worldPreference?: WorldPreferenceGroup;
  onboardingCompleted?: boolean;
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
    onboardingCompleted: options?.onboardingCompleted ?? false,
    priorityAreas: [],
    fixedMechanicMode: false,
    learningAids:normalizeLearningAids(undefined),
    parentUnlockAllLevels: false,
    companionId: normalizePet(options?.companionId,options?.genderPref),
    outfitId: 'auto',
    accessoryId: 'none',
    unlockedAccessories: ['none'],
    difficultyMode: 'auto',
    areaDifficulty: {},
    sessionLength: 6,
    audio: {
      voiceId: 'femenina-natural',
      voiceVolume: 1,
      sfxVolume: 0.75,
      musicVolume: 0.28,
      speechRate: 1.0,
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
    levelBestAccuracy: {},
    practicedLevels: [],
    completedLevels: [],
    totalStarsEarned: 0,
    collectibles: createEmptyCollectibles(),
    unlockedRewardIds: [],
    recentAttempts: [],
    sessions: [],
    pedagogicalMigrationVersion: PEDAGOGICAL_MIGRATION_VERSION,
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

    const totalMigratedStars = Object.values(nextStars).reduce((acc, n) => acc + (n || 0), 0);

    return {
      profile: {
        ...profile,
        areaStars: nextStars,
        totalStarsEarned: Math.max(profile.totalStarsEarned ?? 0, totalMigratedStars),
        onboardingCompleted: true,
        updatedAt: Date.now(),
      },
      migrated: true,
      backup: parsed,
    };
  } catch {
    return { profile, migrated: false };
  }
}

export function createInitialDatabase(legacyRaw?: string | null): LeaDatabase {
  const baseProfile = createDefaultProfile({
    id: 'leah_default',
    name: 'Leah',
    age: 6,
    genderPref: 'nina',
    onboardingCompleted: false,
  });
  const mig = migrateLegacyProgress(baseProfile, legacyRaw ?? null);
  return {
    version: DB_VERSION,
    activeProfileId: mig.profile.id,
    profiles: [mig.profile],
    legacyMigrated: mig.migrated,
    legacyBackup: mig.backup,
    updatedAt: Date.now(),
  };
}

/** Full database snapshot, not a summary or selected-profile export. */
export function serializeBackupJson(db:LeaDatabase):string{return JSON.stringify(db,null,2);}

/**
 * Validates and parses an imported JSON backup safely (supports v2, v3 & v4 schemas).
 */
export function parseBackupJson(raw: string): { ok: true; data: LeaDatabase } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(raw) as Partial<LeaDatabase>;
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: 'El archivo no contiene un formato JSON válido.' };
    }
    if (typeof parsed.version !== 'number' || !Number.isInteger(parsed.version) || parsed.version > DB_VERSION) {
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
    if(new Set(parsed.profiles.map(p=>p.id)).size!==parsed.profiles.length){return {ok:false,error:'El respaldo contiene perfiles duplicados.'};}
    const normalizedProfiles = (parsed.profiles as Profile[]).map(normalizeProfile);
    const activeId = normalizedProfiles.some((p) => p.id === parsed.activeProfileId)
      ? (parsed.activeProfileId as string)
      : normalizedProfiles[0].id;

    return {
      ok: true,
      data: {
        ...parsed,
        version: DB_VERSION,
        activeProfileId: activeId,
        profiles: normalizedProfiles,
        legacyMigrated: Boolean(parsed.legacyMigrated),
        legacyBackup: parsed.legacyBackup,
        updatedAt: parsed.updatedAt ?? Date.now(),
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
      let settled=false;
      const finish=(db:IDBDatabase|null)=>{if(settled){db?.close();return;}settled=true;clearTimeout(timer);resolve(db);};
      const timer=setTimeout(()=>finish(null),3000);
      req.onsuccess = () => finish(req.result);
      req.onerror = () => finish(null);
      req.onblocked = () => finish(null);
    } catch {
      resolve(null);
    }
  });
}

export async function requestPersistentStorage(): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.storage && typeof navigator.storage.persist === 'function') {
      const already = await navigator.storage.persisted?.();
      if (already) return true;
      return await navigator.storage.persist();
    }
  } catch {
    // ignore
  }
  return false;
}

export async function loadDatabase(): Promise<LeaDatabase> {
  let fromIdb: LeaDatabase | null = null;
  let fromLocal: LeaDatabase | null = null;

  const idb = await openIdb();
  if (idb) {
    fromIdb = await new Promise<LeaDatabase | null>((resolve) => {
      try {
        const tx = idb.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(STORAGE_KEY);
        req.onsuccess = () => resolve((req.result as LeaDatabase) ?? null);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    idb.close();
  }

  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
    if (raw) {
      const parsed = parseBackupJson(raw);
      if (parsed.ok) fromLocal = parsed.data;
    }
  } catch { /* Private browsing or blocked local storage: rely on IndexedDB. */ }

  const chosen = pickNewestDatabase(fromIdb, fromLocal);
  if (chosen) {
    const hydrated: LeaDatabase = {
      ...chosen,
      version: DB_VERSION,
      profiles: chosen.profiles.map(normalizeProfile),
      updatedAt: computeDatabaseTimestamp(chosen) || Date.now(),
    };
    return hydrated;
  }

  let legacyRaw:string|null=null;
  try {legacyRaw=typeof localStorage !== 'undefined'?localStorage.getItem(LEGACY_KEY):null;}catch{}
  const fresh = createInitialDatabase(legacyRaw);
  await saveDatabase(fresh);
  return fresh;
}

/**
 * Save the latest snapshot to localStorage synchronously at the time of the
 * action (Android can suspend or kill the page before an async queue drains).
 * IndexedDB remains serialized; both copies use exactly the same timestamp.
 */
type SaveResult={ok:boolean;error?:string};
let writeQueue:Promise<SaveResult>=Promise.resolve({ok:true});
let lastSubmittedTimestamp=0;

async function performIndexedSave(stamped:LeaDatabase,savedLocal:boolean):Promise<SaveResult>{
 let savedIdb=false;
 const idb=await openIdb();
 if(idb){
  try{
   savedIdb=await new Promise<boolean>(resolve=>{
    try{
     const tx=idb.transaction(IDB_STORE,'readwrite');
     let settled=false;
     const finish=(ok:boolean)=>{if(settled)return;settled=true;clearTimeout(timer);resolve(ok);};
     const timer=setTimeout(()=>{try{tx.abort();}catch{}finish(false);},4000);
     tx.oncomplete=()=>finish(true);
     tx.onerror=()=>finish(false);
     tx.onabort=()=>finish(false);
     tx.objectStore(IDB_STORE).put(stamped,STORAGE_KEY);
    }catch{resolve(false);}
   });
  }finally{idb.close();}
 }
 return savedLocal||savedIdb?{ok:true}:{ok:false,error:'No se pudo guardar el progreso en el dispositivo (almacenamiento lleno o bloqueado).'};
}

export function saveDatabase(db:LeaDatabase):Promise<SaveResult>{
 const stamp=Math.max(Date.now(),computeDatabaseTimestamp(db),lastSubmittedTimestamp+1);
 lastSubmittedTimestamp=stamp;
 const stamped:LeaDatabase={...db,version:DB_VERSION,updatedAt:stamp};
 let savedLocal=false;
 try{
  if(typeof localStorage!=='undefined'){localStorage.setItem(STORAGE_KEY,JSON.stringify(stamped));savedLocal=true;}
 }catch{/* IndexedDB can still save independently. */}
 writeQueue=writeQueue.then(()=>performIndexedSave(stamped,savedLocal),()=>performIndexedSave(stamped,savedLocal));
 return writeQueue;
}
