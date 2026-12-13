export type AreaId =
  | 'numeros'
  | 'sumas'
  | 'mono'
  | 'silabas'
  | 'abc'
  | 'restas'
  | 'escritura'
  | 'memorama'
  | 'rompecabezas'
  | 'logica'
  | 'cuentos';

export type DifficultyMode =
  | 'auto'
  | 'principiante'
  | 'facil'
  | 'intermedio'
  | 'avanzado'
  | 'experto';

export type ConcreteDifficulty = 1 | 2 | 3 | 4 | 5;

export type WorldPreferenceGroup = 'nina' | 'nino' | 'todas' | 'personalizado';

export type WorldId =
  | 'sirenas'
  | 'hielo'
  | 'bosque'
  | 'luciernagas'
  | 'baile'
  | 'biblioteca'
  | 'heroes'
  | 'plataformas'
  | 'espacio'
  | 'dinosaurios'
  | 'oceano'
  | 'robots';

export type CompanionId = 'coral' | 'chispa' | 'bit' | 'brisa' | 'astro' | 'dino';

export type CompanionAccessoryId = 'none' | 'corona' | 'estrella' | 'lentes' | 'capa' | 'flor';

export type VoiceId =
  | 'femenina-natural'
  | 'masculina'
  | 'infantil-femenina'
  | 'infantil-masculina';

export type ItemCategory =
  | 'letter'
  | 'phoneme'
  | 'vowel'
  | 'syllable'
  | 'syllableFamily'
  | 'word'
  | 'phrase'
  | 'number'
  | 'mathAdd'
  | 'mathSub'
  | 'writing'
  | 'memory'
  | 'puzzle'
  | 'logic'
  | 'story';

export type WorldObjectKind =
  | 'perla'
  | 'concha'
  | 'estrellaMar'
  | 'coral'
  | 'pez'
  | 'cristal'
  | 'copo'
  | 'coronaHielo'
  | 'pinguino'
  | 'gemaAzul'
  | 'manzana'
  | 'florMagica'
  | 'hongoBosque'
  | 'mariposa'
  | 'bellota'
  | 'farol'
  | 'luciernaga'
  | 'pincel'
  | 'florSolar'
  | 'coronaFloral'
  | 'escudo'
  | 'rayo'
  | 'estrellaHeroe'
  | 'capa'
  | 'medalla'
  | 'moneda'
  | 'hongoPlat'
  | 'estrellaPlat'
  | 'bloque'
  | 'florPlat'
  | 'planeta'
  | 'cohete'
  | 'estrellaFugaz'
  | 'luna'
  | 'satelite'
  | 'huevoDino'
  | 'huella'
  | 'hojaDino'
  | 'dinoBebe'
  | 'gemaAmbar';

export interface WorldPalette {
  skyTop: string;
  skyBottom: string;
  surfaceTint: string;
  accent: string;
  accentDark: string;
  secondary: string;
  textOnSky: string;
  cardBorder: string;
  badgeBg: string;
  isDarkSky?: boolean;
}

export interface WorldTheme {
  id: WorldId;
  name: string;
  shortName: string;
  group: 'nina' | 'nino';
  backdropImage?: string;
  palette: WorldPalette;
  objects: WorldObjectKind[];
  rewardName: string;
  rewardObject: WorldObjectKind;
  particleType: 'bubbles' | 'snow' | 'petals' | 'fireflies' | 'sparks' | 'coins' | 'stars' | 'leaves';
  ambientLabel: string;
  puzzleTitle: string;
}

/**
 * Granular per-item tracking (letters, phonemes, vowels, syllables, families, words,
 * numbers, math operations, writing traces, comprehension, etc.) distinguishing
 * historical mastery from recent performance so old errors never trap a child.
 */
export interface ItemMastery {
  itemId: string;
  category: ItemCategory;
  area: AreaId;
  skillId: string;
  attempts: number;
  correct: number;
  firstTryCorrect: number;
  assistedCorrect: number;
  /** Rolling window of the last 8 autonomous outcomes (true = 1st-try autonomous hit) */
  recentAutonomous: boolean[];
  /** Historical lifetime mastery (0..100) */
  historicalMastery: number;
  /** Recent performance mastery over rolling window (0..100) */
  recentMastery: number;
  /** Combined adaptive mastery weighted toward recent progress (0..100) */
  mastery: number;
  /** Map of confused item IDs -> count (e.g. for item 'mi': { me: 3 }) */
  confusions: Record<string, number>;
  lastPracticedAt: number;
  nextReviewAt: number;
}

export interface SkillProgress {
  skillId: string;
  area: AreaId;
  attempts: number;
  correct: number;
  firstTryCorrect: number;
  assistedCorrect: number;
  /** Rolling window of last 12 autonomous outcomes for recent vs historical separation */
  recentAutonomous: boolean[];
  sessionsCompleted: number;
  historicalMastery: number;
  recentMastery: number;
  mastery: number; // 0..100
  level: ConcreteDifficulty;
  confusions: Record<string, number>;
  lastPracticedAt: number;
  nextReviewAt: number;
}

export interface AttemptRecord {
  id: string;
  timestamp: number;
  area: AreaId;
  skillId: string;
  itemId: string;
  category?: ItemCategory;
  correct: boolean;
  firstTry: boolean;
  assisted: boolean;
  confusedWith?: string;
  responseMs: number;
}

export interface SessionRecord {
  id: string;
  timestamp: number;
  area: AreaId;
  levelId?: string;
  gameType: string;
  worldId: WorldId;
  stars: 1 | 2 | 3;
  autonomousAccuracy: number; // 0..100
  totalItems: number;
  durationSec: number;
}

export interface AudioSettings {
  voiceId: VoiceId;
  voiceVolume: number; // 0..1
  sfxVolume: number; // 0..1
  musicVolume: number; // 0..1
  speechRate: number; // 0.7..1.25
}

export interface AccessibilitySettings {
  reducedMotion: boolean;
  vibrationEnabled: boolean;
  showCompanion: boolean;
  quietAmbient: boolean;
}

export interface WorldRotationSettings {
  preference: WorldPreferenceGroup;
  autoRotate: boolean;
  fixedWorldId: WorldId | null;
  favorites: WorldId[];
  excluded: WorldId[];
  customSelected: WorldId[];
  history: WorldId[];
}

export interface Profile {
  id: string;
  name: string;
  age: number;
  genderPref?: 'nina' | 'nino' | 'neutro';
  companionId: CompanionId;
  accessoryId: CompanionAccessoryId;
  unlockedAccessories: CompanionAccessoryId[];
  difficultyMode: DifficultyMode;
  areaDifficulty: Partial<Record<AreaId, DifficultyMode>>;
  sessionLength: 4 | 6 | 8;
  audio: AudioSettings;
  accessibility: AccessibilitySettings;
  worldRotation: WorldRotationSettings;
  skills: Record<string, SkillProgress>;
  /** Granular mastery per individual item (letter, syllable, word, number, op, trace, etc.) */
  itemMastery: Record<string, ItemMastery>;
  areaStars: Partial<Record<AreaId, number>>;
  /** Map of levelId -> highest stars earned (1..3) */
  levelStars: Record<string, 1 | 2 | 3>;
  completedLevels: string[];
  collectibles: Record<WorldId, number>;
  recentAttempts: AttemptRecord[];
  sessions: SessionRecord[];
  createdAt: number;
  updatedAt: number;
}

export interface LeaDatabase {
  version: number;
  activeProfileId: string;
  profiles: Profile[];
  legacyMigrated: boolean;
  legacyBackup?: Record<string, number>;
}
