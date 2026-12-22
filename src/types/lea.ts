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

export type HomeCategoryId = 'reading' | 'writing' | 'math' | 'games';

export type MusicThemeId =
  | 'home'
  | 'fairy'
  | 'sea'
  | 'ice'
  | 'forest'
  | 'space'
  | 'heroes'
  | 'palace'
  | 'workshop'
  | 'result';

export type RewardCategory =
  | 'accesorio'
  | 'vestuario'
  | 'objeto_magico'
  | 'decoracion'
  | 'mascota'
  | 'medalla'
  | 'tesoro'
  | 'variante';

export interface WorldRewardItem {
  id: string;
  worldId: WorldId;
  name: string;
  category: RewardCategory;
  objectKind: WorldObjectKind;
  unlockHint: string;
  article: 'un nuevo' | 'una nueva' | 'unos nuevos' | 'unas nuevas';
  order: number;
}

export type DifficultyMode =
  | 'auto'
  | 'principiante'
  | 'facil'
  | 'intermedio'
  | 'avanzado'
  | 'experto';

export type ConcreteDifficulty = 1 | 2 | 3 | 4 | 5;

export type WorldPreferenceGroup = 'nina' | 'nino' | 'todas' | 'personalizado';

/**
 * Full 32-world catalog (Spec §13.1 + §13.2 + mandatory Jardín de las Hadas).
 * Preserves all 12 legacy WorldId keys for 100% profile backwards compatibility.
 */
export type WorldId =
  // 14 Niña / Fantasía / Cuentos
  | 'sirenas'
  | 'hielo'
  | 'hadas'
  | 'guerreraDragon'
  | 'bosque'
  | 'baile'
  | 'biblioteca'
  | 'luciernagas'
  | 'suenos'
  | 'milEstrellas'
  | 'oceano'
  | 'arquera'
  | 'deseos'
  | 'reinoDragones'
  // 18 Niño / Aventuras / Superhéroes / Videojuegos
  | 'heroes'
  | 'trueno'
  | 'estrellasGuardianes'
  | 'detectives'
  | 'legendarios'
  | 'velocidad'
  | 'robots'
  | 'plataformas'
  | 'campeones'
  | 'espacio'
  | 'juguetes'
  | 'dinosaurios'
  | 'monstruos'
  | 'submarinos'
  | 'construccion'
  | 'ninja'
  | 'caballeros'
  | 'criaturas';

/**
 * 30 truly distinct original animated companions (Spec §12).
 * Preserves the 6 legacy IDs ('coral', 'chispa', 'bit', 'brisa', 'astro', 'dino').
 */
export type CompanionId =
  | 'coral'
  | 'chispa'
  | 'bit'
  | 'brisa'
  | 'astro'
  | 'dino'
  | 'hadaLila'
  | 'sirenaNube'
  | 'princesaSol'
  | 'unicornioEstrella'
  | 'mariposaLuz'
  | 'gatitoMiel'
  | 'conejitaLuna'
  | 'dragoncitoRosa'
  | 'cisneCristal'
  | 'zorritaBosque'
  | 'panditaBambu'
  | 'ositoNieve'
  | 'superRayo'
  | 'capitanEscudo'
  | 'heroinaEstrella'
  | 'guardianTrueno'
  | 'ninjaSombra'
  | 'robotChispita'
  | 'astronautaLeo'
  | 'pilotoTurbo'
  | 'pirataOlas'
  | 'caballeroValor'
  | 'buhoSabio'
  | 'zorroExplorador'
  | 'gatitaMiel'
  | 'ositaNube'
  | 'perritaLola'
  | 'leonLeo'
  | 'perritoTito';

export type CompanionMood =
  | 'idle'
  | 'happy'
  | 'surprised'
  | 'curious'
  | 'thinking'
  | 'celebrate'
  | 'encourage'
  | 'rest';

/**
 * 10 unlockable accessories + 'none' (preserves legacy 'estrella' normalized to 'medalla' or kept seamlessly).
 */
export type CompanionAccessoryId =
  | 'none'
  | 'corona'
  | 'sombrero'
  | 'alas'
  | 'capa'
  | 'lentes'
  | 'casco'
  | 'varita'
  | 'mochila'
  | 'flor'
  | 'medalla'
  | 'estrella';

export type VoiceId = 'femenina-natural' | 'masculina';

export type LegacyVoiceId = VoiceId | 'infantil-femenina' | 'infantil-masculina';

export type LevelStatus =
  | 'locked'
  | 'available'
  | 'in_progress'
  | 'practiced'
  | 'mastered'
  | 'needs_review';

export type MemoryVariant =
  | 'imagen_imagen'
  | 'letra_letra'
  | 'mayus_minus'
  | 'letra_dibujo'
  | 'silaba_silaba'
  | 'silaba_imagen'
  | 'numero_cantidad'
  | 'palabra_imagen'
  | 'suma_resultado'
  | 'resta_resultado'
  | 'sonido_imagen'
  | 'sonido_letra';

export type LogicKind =
  | 'pattern'
  | 'sequence'
  | 'classify'
  | 'compare'
  | 'differences'
  | 'oddOne'
  | 'hidden'
  | 'shadows'
  | 'shapes'
  | 'maze'
  | 'soundSeq';

export type PhraseMode = 'listen_comprehend' | 'read_with_me' | 'read_comprehend';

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
  | 'gemaAmbar'
  // Expanded original objects for Jardín de las Hadas & 32-world catalog
  | 'varita'
  | 'alaHada'
  | 'pocion'
  | 'semilla'
  | 'gemaMagica'
  | 'farolChino'
  | 'abanico'
  | 'zapatoCristal'
  | 'alfombra'
  | 'arco'
  | 'nenufar'
  | 'telarana'
  | 'martillo'
  | 'bateria'
  | 'auto'
  | 'trenJuguete'
  | 'submarino'
  | 'camion'
  | 'pergamino'
  | 'huevoMagico'
  // Additional rich thematic educational objects (10-15 per world)
  | 'hojaMagica'
  | 'campanilla'
  | 'caracol'
  | 'caballitoMar'
  | 'espejoHielo'
  | 'bufanda'
  | 'libroMagico'
  | 'llaveDorada'
  | 'estrellaDeseo'
  | 'brujula'
  | 'engraje'
  | 'telescopio'
  | 'cascoObra'
  | 'banderin'
  | 'cristalRosa'
  | 'nubeSuave'
  | 'hadaAzul'
  | 'hadaVerde'
  | 'cangrejoRojo'
  | 'pezRayado'
  | 'pezGlobo'
  | 'barcoVela'
  | 'cerditoManchas'
  | 'tablaSurf'
  | 'amigoIsla' // Legacy key, renders a tropical bouquet.
  | 'ramoIsla'
  | 'ukelele'
  | 'collarFlores'
  | 'cocoIsla'
  | 'florTropical'
  | 'olaMar'
  | 'camaleonVerde'
  | 'lamparaFlotante'
  | 'torreMagica'
  | 'conejitoBosque'
  | 'cervatillo'
  | 'rosaRoja'
  | 'velaViva'
  | 'teteraViva'
  | 'lamparaDeseos'
  | 'flecha'
  | 'diana'
  | 'arana'
  | 'planeador'
  | 'cascoNordico'
  | 'guerreroNordico'
  | 'murcielago'
  | 'cartaPoker'
  | 'heroeVolador'
  | 'armaduraRobot'
  | 'tuberiaVerde'
  | 'ositoJuguete'
  | 'cometaJuguete'
  | 'pterosaurio'
  | 'triceratops'
  | 'estegosaurio'
  | 'volcan'
  | 'monstruoAmigo'
  | 'puertaMagica'
  | 'gruaObra'
  | 'conoObra'
  | 'excavadora'
  | 'ninjaAmigo'
  | 'estrellaNinja'
  | 'caballeroAmigo'
  | 'caballo'
  | 'dragonAmigo'
  | 'unicornio'
  | 'ranaVerde'
  | 'nenufarRosa'
  | 'palmera'
  | 'casitaArquera'
  | 'palacioHielo'
  | 'munecoNieve'
  | 'pagodaFlor'
  | 'florCerezo'
  | 'candelabroReal'
  | 'relojMedianoche'
  | 'autoCarrera'
  | 'banderaMeta'
  | 'copaCampeon'
  | 'sirenaPelirroja'
  | 'balonCampeon'
  | 'astronautaAmigo'
  | 'roverLunar'
  | 'buzoAmigo'
  | 'pulpoAmigo'
  | 'palacioEstrellas';

export type WorldParticleKind =
  | 'bubbles'
  | 'snow'
  | 'petals'
  | 'fireflies'
  | 'sparks'
  | 'coins'
  | 'stars'
  | 'leaves'
  | 'fairyDust'
  | 'crystals'
  | 'flowers'
  | 'lightning';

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
  // Fantasía contemporánea approved tokens (matching LEA_diseno_aprobado.html)
  ink: string;
  soft: string;
  sky: string;
  hills: [string, string, string];
  land: string;
  edge: string;
  cloth: string;
}

export interface WorldTheme {
  id: WorldId;
  name: string;
  shortName: string;
  musicTheme?: MusicThemeId;
  group: 'nina' | 'nino';
  backdropImage?: string;
  palette: WorldPalette;
  objects: WorldObjectKind[];
  rewardName: string;
  rewardObject: WorldObjectKind;
  particleType: WorldParticleKind;
  ambientLabel: string;
  puzzleTitle: string;
  sceneFamily:
    | 'underwater'
    | 'ice'
    | 'fairy'
    | 'forest'
    | 'palace'
    | 'night'
    | 'city'
    | 'platform'
    | 'space'
    | 'prehistoric'
    | 'workshop'
    | 'adventure';
}

/** 13 dimensiones educativas independientes para registro de evidencia (§30). */
export type EvidenceDimension =
  | 'auditory_recognition'
  | 'visual_recognition'
  | 'letter_identification'
  | 'grapheme_phoneme'
  | 'syllable_recognition'
  | 'segmentation'
  | 'decoding'
  | 'autonomous_reading'
  | 'oral_comprehension'
  | 'reading_comprehension'
  | 'writing'
  | 'orthography'
  | 'vocabulary';

export type EvidenceQuality =
  | 'valid'
  | 'ambiguous_discarded'
  | 'inconclusive_legacy'
  | 'historical_retired';

export interface DimensionEvidence {
  dimension: EvidenceDimension;
  attempts: number;
  autonomousAttempts: number;
  autonomousCorrect: number;
  assistedCorrect: number;
  recentAutonomous: boolean[];
  mastery: number;
  lastPracticedAt: number;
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
  recentAutonomous: boolean[];
  historicalMastery: number;
  recentMastery: number;
  mastery: number;
  confusions: Record<string, number>;
  lastPracticedAt: number;
  nextReviewAt: number;
  /** Hasta 8 contextos únicos con acierto autónomo (antimemorización repetitiva §31). */
  distinctContextKeys?: string[];
  /** Hasta 6 sesiones únicas con acierto autónomo (§31). */
  distinctSessionIds?: string[];
  lastContextKey?: string;
  sameContextStreak?: number;
  evidenceQuality?: EvidenceQuality;
  evidenceQualityReason?: string;
}

export interface SkillProgress {
  skillId: string;
  area: AreaId;
  attempts: number;
  correct: number;
  firstTryCorrect: number;
  assistedCorrect: number;
  recentAutonomous: boolean[];
  sessionsCompleted: number;
  historicalMastery: number;
  recentMastery: number;
  mastery: number;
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
  dimension?: EvidenceDimension;
  evidenceQuality?: EvidenceQuality;
  correct: boolean;
  firstTry: boolean;
  assisted: boolean;
  confusedWith?: string;
  responseMs: number;
}

export interface TopicStudyProgress {sessions:number;lastStep:string;updatedAt:number;steps:Record<string,{sessions:number;accuracy:number;updatedAt:number}>}

export interface SessionRecord {
  studyTopicId?:string;
  studyStepId?:string;
  id: string;
  timestamp: number;
  area: AreaId;
  levelId?: string;
  gameType: string;
  /** Optional practice scope; legacy sessions without it remain valid. */
  monoMode?: {type:'random'|'family'|'single';value?:string};
  /** Guided reading goal to return to after targeted prerequisite practice. */
  returnToLevelId?: string;
  mathChallenge?: {min:number;max:number};
  /** Creative sessions earn rewards but do not measure academic accuracy. */
  assessment?: boolean;
  /** Examples actually displayed in a completed syllable session (bounded by session history). */
  practiceExampleIds?: string[];
  worldId: WorldId;
  stars: 1 | 2 | 3;
  autonomousAccuracy: number;
  totalItems: number;
  durationSec: number;
}

export interface AudioSettings {
  voiceId: VoiceId;
  voiceVolume: number;
  sfxVolume: number;
  musicVolume: number;
  speechRate: number;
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

export type WardrobeSlot = 'head'|'face'|'clothes'|'back'|'neck'|'hand';
export type RoomSlot = 'bed'|'rug'|'window'|'plant'|'shelf'|'lamp'|'toy'|'wall';
export type WardrobeSelection = Partial<Record<WardrobeSlot,{id:string;color:0|1|2}>>;
export type RewardPace = 'rapido'|'equilibrado'|'extendido'|'coleccionista';
export interface RewardEconomy {
  version: 2;
  pace: RewardPace;
  /** Four units = one full learning session; integers avoid rounding drift. */
  byWorld: Partial<Record<WorldId,number>>;
  byArea: Partial<Record<AreaId,number>>;
  scopes: Record<string,{lastAt:number;day:number;count:number;lastAccuracy?:number}>;
  reviews: number;
  /** Fresh learning required after a parent voluntarily relocks a garment. */
  relocked: Record<string,number>;
}
export type CollectibleCategory = 'wearable' | 'furniture' | 'sticker' | 'treasure' | 'trophy';

export interface RewardFocusTarget {
  section: 'tesoros' | 'vestidor' | 'casita' | 'estampitas' | 'logros';
  itemId: string;
  worldId?: WorldId;
  slot?: WardrobeSlot | RoomSlot;
  subView?: 'items' | 'outfits';
}

export interface GrantedCollectibleRecord {
  id: string;
  category: CollectibleCategory;
  name: string;
  worldId?: WorldId;
  grantedAt: number;
  sessionId: string;
  target: RewardFocusTarget;
}

export interface RewardDispenserState {
  /** Counts completed 4-activity (and short 1..5 educational) sessions awaiting the 2nd session grant. */
  shortSessionProgress: 0 | 1;
  /** Most recent granted categories (max 8) for balanced non-monopolizing alternation. */
  recentCategories: CollectibleCategory[];
  /** Earned merit IDs (trophies, mission/mastered items, etc.) waiting to be delivered 1 per eligible session. */
  pendingMeritIds: string[];
  /** Last processed session ID for strict idempotency across reloads/replays. */
  lastProcessedSessionId?: string;
  /** Last granted collectible record for display/sync integrity. */
  lastGranted?: GrantedCollectibleRecord;
}

export interface RewardProgress {
  economy?: RewardEconomy;
  dispenser?: RewardDispenserState;
  sessionsByArea: Partial<Record<AreaId,number>>;
  /** Lifetime learning sessions by world; separate from recreational activity. */
  learningByWorld?: Partial<Record<WorldId,number>>;
  storyIds: string[];
  earnedIds: string[];
  wardrobe: WardrobeSelection;
  customWardrobe?: boolean;
  spentStars?: number;
  room: Partial<Record<RoomSlot,string>>;
  /** Room-space coordinates in the 360 × 300 illustration, independent of viewport. */
  roomPositions?: Partial<Record<RoomSlot,{x:number;y:number}>>;
  /** Free pet coordinates in the 360 × 300 room illustration, independent of viewport. */
  petPosition?: {x:number;y:number};
  goalId?: string;
}

export type AudioAidMode='independent'|'adaptive'|'guided';
export type VisualAidMode='minimal'|'onDemand'|'adaptive'|'guided';
export interface LearningAids { audio:AudioAidMode; visual:VisualAidMode; }

export interface Profile {
  id: string;
  name: string;
  age: number;
  genderPref?: 'nina' | 'nino' | 'neutro';
  onboardingCompleted?: boolean;
  priorityAreas?: AreaId[];
  fixedMechanicMode?: boolean;
  parentUnlockAllLevels?: boolean;
  companionId: CompanionId;
  accessoryId: CompanionAccessoryId;
  /** Missing or auto follows the active world. Other values are earned outfits. */
  outfitId?: 'auto' | WorldId;
  rewardProgress?: RewardProgress;
  unlockedAccessories: CompanionAccessoryId[];
  difficultyMode: DifficultyMode;
  areaDifficulty: Partial<Record<AreaId, DifficultyMode>>;
  learningAids?:Partial<Record<AreaId,LearningAids>>;
  sessionLength: 4 | 6 | 8;
  audio: AudioSettings;
  accessibility: AccessibilitySettings;
  worldRotation: WorldRotationSettings;
  skills: Record<string, SkillProgress>;
  itemMastery: Record<string, ItemMastery>;
  areaStars: Partial<Record<AreaId, number>>;
  levelStars: Record<string, 1 | 2 | 3>;
  levelBestAccuracy?: Record<string, number>;
  practicedLevels?: string[];
  completedLevels: string[];
  totalStarsEarned?: number;
  /** Persistent successful challenge counts, independent of the last 80 sessions. */
  advancedMathSuccesses?: Record<string,number>;
  collectibles: Record<WorldId, number>;
  unlockedRewardIds?: string[];
  recentAttempts: AttemptRecord[];
  sessions: SessionRecord[];
  topicStudy?: Record<string,TopicStudyProgress>;
  evidenceByDimension?: Partial<Record<EvidenceDimension, DimensionEvidence>>;
  pedagogicalMigrationVersion?: number;
  createdAt: number;
  updatedAt: number;
}

export interface LeaDatabase {
  version: number;
  activeProfileId: string;
  profiles: Profile[];
  legacyMigrated: boolean;
  legacyBackup?: Record<string, number>;
  updatedAt?: number;
}
