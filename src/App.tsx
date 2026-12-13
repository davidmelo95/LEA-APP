import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Compass,
  Lock,
  Map as MapIcon,
  Play,
  Sparkles,
  Star,
  Trophy,
  Volume2,
} from 'lucide-react';
import { ACCESSORIES, CompanionArt } from './art/CompanionArt';
import { EduIllustration } from './art/EduIllustration';
import { LeaLogo } from './art/LeaLogo';
import { WorldObjectArt } from './art/WorldObjectArt';
import { WorldStage } from './components/WorldStage';
import {
  ChildTopBar,
  ExitConfirmModal,
  InstructionBanner,
  SessionResultCard,
} from './components/GameHud';
import { RewardsAlbum } from './components/RewardsAlbum';
import { MonoLaunchSelection, MonoSelectorHub } from './components/MonoSelectorHub';
import { AdventureMap } from './components/AdventureMap';
import { AdultGateModal, ParentPanel } from './components/ParentPanel';
import { OnboardingWizard } from './components/OnboardingWizard';
import { MathGameKind, NumbersAndMathGames, RoundOutcome } from './games/NumbersAndMathGames';
import { LiteracyGameKind, LiteracyGames } from './games/LiteracyGames';
import { WritingTraceGame } from './games/WritingTraceGame';
import { MemoryMatchGame, PuzzleGame } from './games/MemoryAndPuzzleGames';
import { InteractiveStoryGame, LogicPatternGame } from './games/LogicAndStoriesGames';
import { OfflineIndicator } from './pwa/OfflineIndicator';
import { PWAInstallButton } from './pwa/PWAInstallButton';
import { audioEngine } from './audio/audioEngine';
import {
  ADVENTURE_LEVELS,
  AdventureLevel,
  ALL_AREAS,
  CORE_AREAS,
  didMasterLevel,
  getLevelById,
  getNextRecommendedLevel,
  LevelParams,
  NEW_AREAS,
} from './data/levels';
import { INTERACTIVE_STORIES } from './data/stories';
import { TraceCategory } from './data/strokes';
import { WORLDS } from './data/worlds';
import { pickMotivationalPhrase } from './data/phrases';
import {
  applySessionOutcomeToSkill,
  computeSessionStars,
  createInitialItemMastery,
  createInitialSkillProgress,
  evaluateLevelContentEvidence,
  getAdaptiveReviewItems,
  inferItemCategory,
  recordAttemptOnItem,
  recordAttemptOnSkill,
  resolveEffectiveDifficulty,
} from './engine/adaptive';
import { selectNextWorld } from './engine/worldRotation';
import {
  getPostSessionContinuation,
  planSessionRoundMechanics,
  PostSessionAction,
} from './engine/sessionPlanner';
import { useLeaRouter, ViewState as RouterViewState } from './hooks/useLeaRouter';
import {
  createInitialDatabase,
  loadDatabase,
  requestPersistentStorage,
  saveDatabase,
} from './storage/storage';
import {
  AreaId,
  CompanionAccessoryId,
  CompanionId,
  CompanionMood,
  ConcreteDifficulty,
  LeaDatabase,
  LogicKind,
  MemoryVariant,
  Profile,
  WorldId,
} from './types/lea';

interface ActivePlayMeta {
  area: AreaId;
  skillId: string;
  title: string;
  gameFamily: 'math' | 'literacy' | 'writing' | 'memory' | 'puzzle' | 'logic' | 'story';
  primaryMechanic: string;
  mathKind?: MathGameKind;
  literacyKind?: LiteracyGameKind;
  monoMode?: { type: 'random' | 'family' | 'single'; value?: string };
  writingCategory?: TraceCategory;
  memoryVariant?: MemoryVariant;
  memoryPairsOverride?: number;
  puzzlePiecesOverride?: 2 | 4 | 6 | 9 | 12 | 16 | 25 | 36;
  puzzleDifficultyOverride?: ConcreteDifficulty;
  logicKindOverride?: LogicKind;
  storyId?: string;
  levelId?: string;
  levelParams?: LevelParams;
  levelDifficultyOverride?: ConcreteDifficulty;
}

interface SessionResultState {
  area: AreaId;
  stars: 1 | 2 | 3;
  subtitle: string;
  lastMeta: ActivePlayMeta;
  continuation: PostSessionAction;
}

function buildPlayMetaFromLevel(level: AdventureLevel): ActivePlayMeta {
  const base = {
    area: level.area,
    skillId: level.skillId,
    title: `Nivel ${level.stageNumber} · ${level.title}`,
    primaryMechanic: level.mechanic,
    levelId: level.id,
    levelParams: level.params,
    levelDifficultyOverride: level.difficulty,
  };

  switch (level.mechanic) {
    case 'count':
    case 'findNum':
    case 'bubblesNum':
    case 'sumVisual':
    case 'sumStars':
    case 'subVisual':
    case 'subStars':
      return { ...base, gameFamily: 'math', mathKind: level.mechanic as MathGameKind };

    case 'monoListen':
    case 'monoBubbles':
    case 'monoComplete':
    case 'buildWord':
    case 'phraseRead':
    case 'phonological':
    case 'abcPicture':
    case 'abcCase':
    case 'abcBubbles':
    case 'abcFind':
      return {
        ...base,
        gameFamily: 'literacy',
        literacyKind: level.mechanic as LiteracyGameKind,
      };

    case 'trace':
      return {
        ...base,
        gameFamily: 'writing',
        writingCategory: (level.params.writingCategory as TraceCategory | undefined) ?? 'trazos',
      };

    case 'memory':
      return {
        ...base,
        gameFamily: 'memory',
        memoryVariant: level.params.memoryVariant ?? 'imagen_imagen',
        memoryPairsOverride: level.params.memoryPairs,
      };

    case 'puzzle':
      return {
        ...base,
        gameFamily: 'puzzle',
        puzzlePiecesOverride: level.params.puzzlePieces,
        puzzleDifficultyOverride: level.params.puzzleDifficulty ?? level.difficulty,
      };

    case 'compare':
    case 'pattern':
    case 'oddOne':
    case 'sequence':
    case 'classify':
    case 'differences':
    case 'hidden':
    case 'shadows':
    case 'shapes':
    case 'maze':
    case 'soundSeq':
      return {
        ...base,
        gameFamily: 'logic',
        logicKindOverride: (level.params.logicKind ?? level.mechanic) as LogicKind,
      };

    case 'story':
      return {
        ...base,
        gameFamily: 'story',
        storyId: level.params.storyId ?? INTERACTIVE_STORIES[0].id,
      };

    default:
      return { ...base, gameFamily: 'math', mathKind: 'count' };
  }
}

function buildMetaFromAction(action: PostSessionAction): ActivePlayMeta {
  if (action.level) {
    const base = buildPlayMetaFromLevel(action.level);
    if (action.kind === 'reinforce_alt') {
      // Launch same level using the alternate reinforcement mechanic
      return {
        ...base,
        primaryMechanic: action.mechanic,
        mathKind: base.gameFamily === 'math' ? (action.mechanic as MathGameKind) : base.mathKind,
        literacyKind:
          base.gameFamily === 'literacy' ? (action.mechanic as LiteracyGameKind) : base.literacyKind,
        logicKindOverride:
          base.gameFamily === 'logic' ? (action.mechanic as LogicKind) : base.logicKindOverride,
      };
    }
    return base;
  }

  const areaInfo = ALL_AREAS.find((a) => a.id === action.area) ?? ALL_AREAS[0];
  const base = {
    area: action.area,
    skillId: areaInfo.skillId,
    title: action.label,
    primaryMechanic: action.mechanic,
    levelDifficultyOverride: action.difficultyOverride,
  };

  if (['count', 'findNum', 'bubblesNum', 'sumVisual', 'sumStars', 'subVisual', 'subStars'].includes(action.mechanic)) {
    return { ...base, gameFamily: 'math', mathKind: action.mechanic as MathGameKind };
  }
  if (
    ['monoListen', 'monoBubbles', 'monoComplete', 'buildWord', 'phraseRead', 'phonological', 'abcPicture', 'abcCase', 'abcBubbles', 'abcFind'].includes(
      action.mechanic,
    )
  ) {
    return { ...base, gameFamily: 'literacy', literacyKind: action.mechanic as LiteracyGameKind };
  }
  if (action.mechanic === 'trace') {
    return { ...base, gameFamily: 'writing', writingCategory: 'trazos' };
  }
  if (action.mechanic === 'memory') {
    return { ...base, gameFamily: 'memory', memoryVariant: action.memoryVariant ?? 'imagen_imagen' };
  }
  if (action.mechanic === 'puzzle') {
    return { ...base, gameFamily: 'puzzle', puzzlePiecesOverride: 6 };
  }
  if (action.mechanic === 'story') {
    return { ...base, gameFamily: 'story', storyId: INTERACTIVE_STORIES[0].id };
  }
  return { ...base, gameFamily: 'logic', logicKindOverride: (action.logicKind ?? action.mechanic) as LogicKind };
}

function shouldSkipOnboardingViaQuery(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1' || params.get('skipOnboarding') === '1';
}

export function App() {
  const [db, setDb] = useState<LeaDatabase>(() => createInitialDatabase(null));
  const [loaded, setLoaded] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [showAdultGate, setShowAdultGate] = useState(false);
  const [activeWorldId, setActiveWorldId] = useState<WorldId>('hadas');

  // Active gameplay & session runtime state
  const [activePlayMeta, setActivePlayMeta] = useState<ActivePlayMeta | null>(null);
  const [sessionResult, setSessionResult] = useState<SessionResultState | null>(null);
  const [pendingExitTarget, setPendingExitTarget] = useState<RouterViewState | null>(null);
  const [round, setRound] = useState(1);
  const [promptText, setPromptText] = useState('');
  const [companionMood, setCompanionMood] = useState<CompanionMood>('idle');
  const [hintSignal, setHintSignal] = useState(0);
  const [sessionOutcomes, setSessionOutcomes] = useState<RoundOutcome[]>([]);
  const sessionStartRef = useRef<number>(Date.now());
  const sessionKeyRef = useRef<number>(1);
  const hasActiveProgressRef = useRef<boolean>(false);
  const dbRef = useRef(db);
  dbRef.current = db;

  const router = useLeaRouter({
    initialView: { kind: 'home' },
    shouldConfirmExit: () => hasActiveProgressRef.current && !sessionResult,
    onRequestExitConfirm: (target) => {
      audioEngine.playSequence([{ text: '¿Quieres salir del juego o seguimos jugando?' }]);
      setPendingExitTarget(target);
    },
  });

  const activeProfile: Profile = useMemo(() => {
    return db.profiles.find((p) => p.id === db.activeProfileId) ?? db.profiles[0];
  }, [db]);

  const totalStars = useMemo(() => {
    const areaTotal = Object.values(activeProfile.areaStars).reduce((a, b) => a + (b || 0), 0);
    const sessionTotal = activeProfile.sessions.reduce((a, s) => a + s.stars, 0);
    return Math.max(activeProfile.totalStarsEarned ?? 0, areaTotal, sessionTotal);
  }, [activeProfile]);

  const totalTreasures = useMemo(() => {
    return Object.values(activeProfile.collectibles).reduce((a, b) => a + (b || 0), 0);
  }, [activeProfile]);

  const recommendedLevel = useMemo(
    () => getNextRecommendedLevel(activeProfile),
    [activeProfile],
  );

  // Load persisted database, request persistent storage, clean legacy caches, and open OnboardingWizard if new profile
  useEffect(() => {
    let mounted = true;
    requestPersistentStorage().catch(() => {});
    audioEngine.cleanupLegacyAudioCaches().catch(() => {});

    loadDatabase().then((loadedDb) => {
      if (!mounted) return;
      setDb(loadedDb);
      const prof =
        loadedDb.profiles.find((p) => p.id === loadedDb.activeProfileId) ?? loadedDb.profiles[0];
      audioEngine.configure(prof.audio);
      const initialPick = selectNextWorld(prof.worldRotation);
      setActiveWorldId(initialPick.nextWorldId);
      setLoaded(true);

      if (!prof.onboardingCompleted && !shouldSkipOnboardingViaQuery()) {
        router.navigate({ kind: 'onboarding' }, { replace: true });
      }
    });
    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    audioEngine.configure(activeProfile.audio);
  }, [activeProfile.audio]);

  const persistDb = useCallback((nextDb: LeaDatabase) => {
    const stamped: LeaDatabase = { ...nextDb, updatedAt: Date.now() };
    setDb(stamped);
    saveDatabase(stamped)
      .then(() => setSaveError(null))
      .catch((err) => {
        setSaveError(
          err instanceof Error
            ? err.message
            : 'No se pudo guardar en la memoria del dispositivo. Revisa el espacio disponible.',
        );
      });
  }, []);

  const updateActiveProfile = useCallback(
    (updater: (p: Profile) => Profile) => {
      const curr = dbRef.current;
      const nextProfiles = curr.profiles.map((p) =>
        p.id === curr.activeProfileId ? updater(p) : p,
      );
      persistDb({ ...curr, profiles: nextProfiles });
    },
    [persistDb],
  );

  const rotateWorld = useCallback((): WorldId => {
    const prof =
      dbRef.current.profiles.find((p) => p.id === dbRef.current.activeProfileId) ??
      dbRef.current.profiles[0];
    const { nextWorldId, updatedHistory } = selectNextWorld(prof.worldRotation, activeWorldId);
    setActiveWorldId(nextWorldId);
    updateActiveProfile((p) => ({
      ...p,
      worldRotation: { ...p.worldRotation, history: updatedHistory },
    }));
    return nextWorldId;
  }, [activeWorldId, updateActiveProfile]);

  const handleGoHome = useCallback(
    (force = false) => {
      if (sessionResult) {
        setSessionResult(null);
        hasActiveProgressRef.current = false;
        router.goHome(true);
        return;
      }
      router.goHome(force);
    },
    [router, sessionResult],
  );

  const handleGoBack = useCallback(
    (force = false) => {
      if (sessionResult) {
        setSessionResult(null);
        hasActiveProgressRef.current = false;
        router.goBack(true);
        return;
      }
      router.goBack(force);
    },
    [router, sessionResult],
  );

  const launchPlayMeta = useCallback(
    (meta: ActivePlayMeta, shouldRotate = true) => {
      audioEngine.stopAll();
      if (shouldRotate) {
        rotateWorld();
      }
      setSessionResult(null);
      setActivePlayMeta(meta);
      setRound(1);
      setSessionOutcomes([]);
      setHintSignal(0);
      setCompanionMood('idle');
      setPromptText('');
      hasActiveProgressRef.current = false;
      sessionStartRef.current = Date.now();
      sessionKeyRef.current += 1;
      router.navigate({
        kind: 'play',
        area: meta.area,
        mechanic: meta.primaryMechanic,
        levelId: meta.levelId,
        difficultyOverride: meta.levelDifficultyOverride,
        memoryVariant: meta.memoryVariant,
        memoryPairs: meta.memoryPairsOverride,
        puzzlePieces: meta.puzzlePiecesOverride,
        logicKind: meta.logicKindOverride,
        writingCategory: meta.writingCategory,
        storyId: meta.storyId,
        sessionKey: sessionKeyRef.current,
      });
    },
    [rotateWorld, router],
  );

  const launchLevel = useCallback(
    (level: AdventureLevel) => {
      const meta = buildPlayMetaFromLevel(level);
      if (meta.gameFamily === 'story' && meta.storyId) {
        const story = INTERACTIVE_STORIES.find((s) => s.id === meta.storyId);
        if (story) {
          setActiveWorldId(story.worldId);
          launchPlayMeta(meta, false);
          return;
        }
      }
      launchPlayMeta(meta, true);
    },
    [launchPlayMeta],
  );

  const launchAdaptiveReview = useCallback(() => {
    const reviewItems = getAdaptiveReviewItems(activeProfile);
    if (reviewItems.length === 0) {
      launchLevel(recommendedLevel);
      return;
    }
    const top = reviewItems[0];
    if (top.area === 'mono') {
      launchPlayMeta({
        area: 'mono',
        skillId: 'read_syllables',
        title: 'Repaso mágico · Sílabas',
        gameFamily: 'literacy',
        primaryMechanic: 'monoListen',
        literacyKind: 'monoListen',
        monoMode: { type: 'random' },
      });
    } else if (top.area === 'abc') {
      launchPlayMeta({
        area: 'abc',
        skillId: 'read_abc',
        title: 'Repaso mágico · Letras',
        gameFamily: 'literacy',
        primaryMechanic: 'abcPicture',
        literacyKind: 'abcPicture',
      });
    } else if (top.area === 'silabas') {
      launchPlayMeta({
        area: 'silabas',
        skillId: 'read_words',
        title: 'Repaso mágico · Palabras',
        gameFamily: 'literacy',
        primaryMechanic: 'buildWord',
        literacyKind: 'buildWord',
      });
    } else if (top.area === 'sumas') {
      launchPlayMeta({
        area: 'sumas',
        skillId: 'math_add',
        title: 'Repaso mágico · Sumas',
        gameFamily: 'math',
        primaryMechanic: 'sumVisual',
        mathKind: 'sumVisual',
      });
    } else if (top.area === 'restas') {
      launchPlayMeta({
        area: 'restas',
        skillId: 'math_sub',
        title: 'Repaso mágico · Restas',
        gameFamily: 'math',
        primaryMechanic: 'subVisual',
        mathKind: 'subVisual',
      });
    } else {
      launchPlayMeta({
        area: 'numeros',
        skillId: 'math_count',
        title: 'Repaso mágico · Números',
        gameFamily: 'math',
        primaryMechanic: 'findNum',
        mathKind: 'findNum',
      });
    }
  }, [activeProfile, launchLevel, launchPlayMeta, recommendedLevel]);

  const openArea = useCallback(
    (areaId: AreaId) => {
      const areaInfo = ALL_AREAS.find((a) => a.id === areaId);
      audioEngine.playSfx('pop');
      if (areaInfo) {
        audioEngine.playSequence([{ clipFile: areaInfo.clipFile, text: areaInfo.spokenIntro }]);
      }
      if (areaId === 'mono') {
        router.navigate({ kind: 'monoHub' });
        return;
      }
      router.navigate({ kind: 'areaMenu', area: areaId });
    },
    [router],
  );

  const finishSession = useCallback(
    (meta: ActivePlayMeta, stars: 1 | 2 | 3, autonomousAccuracy: number, totalItems: number) => {
      const now = Date.now();
      const durationSec = Math.max(5, Math.round((now - sessionStartRef.current) / 1000));
      const worldUsed = activeWorldId;
      hasActiveProgressRef.current = false;

      const mastered = didMasterLevel(autonomousAccuracy);

      // Update profile with mastery-gated completedLevels, practicedLevels, levelBestAccuracy & independent totalStarsEarned
      let updatedProfileSnapshot: Profile = activeProfile;
      updateActiveProfile((p) => {
        const currentSkill =
          p.skills[meta.skillId] ?? createInitialSkillProgress(meta.skillId, meta.area, now);

        let contentEvidenceReady = true;
        if (meta.levelParams?.targetItemIds && meta.levelParams.targetItemIds.length > 0) {
          const ev = evaluateLevelContentEvidence(meta.levelParams.targetItemIds, p.itemMastery ?? {});
          contentEvidenceReady = ev.ready;
        }

        const { updated: updatedSkill } = applySessionOutcomeToSkill(
          currentSkill,
          autonomousAccuracy,
          now,
          contentEvidenceReady,
        );

        const nextCollectibles = {
          ...p.collectibles,
          [worldUsed]: (p.collectibles[worldUsed] || 0) + 1,
        };

        const nextAreaStars = {
          ...p.areaStars,
          [meta.area]: Math.max(p.areaStars[meta.area] || 0, stars),
        };

        // CRITICAL MASTERY GATE: Only mark level mastered (`completedLevels`) if autonomousAccuracy >= 70%!
        const prevCompleted = p.completedLevels ?? [];
        const nextCompletedLevels =
          meta.levelId && mastered && !prevCompleted.includes(meta.levelId)
            ? [...prevCompleted, meta.levelId]
            : prevCompleted;

        const prevPracticed = p.practicedLevels ?? [];
        const nextPracticedLevels =
          meta.levelId && !prevPracticed.includes(meta.levelId)
            ? [...prevPracticed, meta.levelId]
            : prevPracticed;

        const nextLevelBestAccuracy = { ...(p.levelBestAccuracy ?? {}) };
        if (meta.levelId) {
          nextLevelBestAccuracy[meta.levelId] = Math.max(
            nextLevelBestAccuracy[meta.levelId] ?? 0,
            autonomousAccuracy,
          );
        }

        const nextLevelStars = { ...(p.levelStars ?? {}) };
        if (meta.levelId) {
          nextLevelStars[meta.levelId] = Math.max(
            nextLevelStars[meta.levelId] || 0,
            stars,
          ) as 1 | 2 | 3;
        }

        const nextSessions = [
          ...p.sessions,
          {
            id: `sess_${now}`,
            timestamp: now,
            area: meta.area,
            gameType: meta.primaryMechanic,
            levelId: meta.levelId,
            worldId: worldUsed,
            stars,
            autonomousAccuracy,
            totalItems,
            durationSec,
          },
        ].slice(-80);

        const nextTotalStarsEarned = (p.totalStarsEarned ?? 0) + stars;
        const unlockedAccessories = Array.from(
          new Set<CompanionAccessoryId>([
            ...p.unlockedAccessories,
            ...ACCESSORIES.filter((a) => nextTotalStarsEarned >= a.unlockStars).map((a) => a.id),
          ]),
        );

        const nextProfile: Profile = {
          ...p,
          skills: { ...p.skills, [meta.skillId]: updatedSkill },
          areaStars: nextAreaStars,
          completedLevels: nextCompletedLevels,
          practicedLevels: nextPracticedLevels,
          levelBestAccuracy: nextLevelBestAccuracy,
          levelStars: nextLevelStars,
          totalStarsEarned: nextTotalStarsEarned,
          collectibles: nextCollectibles,
          sessions: nextSessions,
          unlockedAccessories,
          updatedAt: now,
        };
        updatedProfileSnapshot = nextProfile;
        return nextProfile;
      });

      if (
        activeProfile.accessibility.vibrationEnabled &&
        typeof navigator !== 'undefined' &&
        'vibrate' in navigator
      ) {
        try {
          navigator.vibrate([40, 30, 60]);
        } catch {
          // ignore
        }
      }

      const effDiff =
        meta.levelDifficultyOverride ?? resolveEffectiveDifficulty(activeProfile, meta.area, meta.skillId);
      const continuation = getPostSessionContinuation(
        {
          area: meta.area,
          mechanic: meta.primaryMechanic,
          levelId: meta.levelId,
          difficulty: effDiff,
        },
        updatedProfileSnapshot,
        { autonomousAccuracy, stars },
      );

      const winPhrase = pickMotivationalPhrase('finNivel', true);
      audioEngine.playSfx('fanfare');
      audioEngine.playSequence([{ clipFile: winPhrase.clipFile, text: winPhrase.text }]);

      const statusNote =
        meta.levelId && !mastered
          ? `¡Muy bien practicado! (${autonomousAccuracy}% — sigamos practicando para dominar este nivel)`
          : `${meta.title} · ${WORLDS[worldUsed].name}`;

      setSessionResult({
        area: meta.area,
        stars,
        subtitle: statusNote,
        lastMeta: meta,
        continuation,
      });
    },
    [activeProfile, activeWorldId, updateActiveProfile],
  );

  const handleAttemptLog = useCallback(
    (
      area: AreaId,
      skillId: string,
      correct: boolean,
      itemId: string,
      firstTry: boolean,
      confusedWith?: string,
      assisted?: boolean,
    ) => {
      hasActiveProgressRef.current = true;
      const now = Date.now();
      const effectiveFirstTry = correct && firstTry && !assisted;

      updateActiveProfile((p) => {
        const currentSkill = p.skills[skillId] ?? createInitialSkillProgress(skillId, area, now);
        const updatedSkill = recordAttemptOnSkill(currentSkill, {
          correct,
          firstTry: effectiveFirstTry,
          assisted: Boolean(assisted),
          confusedWith,
          itemId,
          timestamp: now,
        });

        const currentItem =
          p.itemMastery?.[itemId] ??
          createInitialItemMastery(itemId, inferItemCategory(area, itemId), area, skillId, now);
        const updatedItem = recordAttemptOnItem(currentItem, {
          correct,
          firstTry: effectiveFirstTry,
          assisted: Boolean(assisted),
          confusedWith,
          timestamp: now,
        });

        const nextAttempts = [
          ...p.recentAttempts,
          {
            id: `att_${now}_${Math.random().toString(36).slice(2, 6)}`,
            timestamp: now,
            area,
            skillId,
            itemId,
            correct,
            firstTry: effectiveFirstTry,
            assisted: Boolean(assisted),
            confusedWith,
            responseMs: 0,
          },
        ].slice(-120);

        return {
          ...p,
          skills: { ...p.skills, [skillId]: updatedSkill },
          itemMastery: { ...(p.itemMastery ?? {}), [itemId]: updatedItem },
          recentAttempts: nextAttempts,
          updatedAt: now,
        };
      });
    },
    [updateActiveProfile],
  );

  const handleRoundComplete = useCallback(
    (outcome: RoundOutcome) => {
      if (router.view.kind !== 'play' || !activePlayMeta) return;
      hasActiveProgressRef.current = true;
      const nextOutcomes = [...sessionOutcomes, outcome];
      setSessionOutcomes(nextOutcomes);

      const targetRounds =
        activePlayMeta.gameFamily === 'writing'
          ? Math.min(4, activeProfile.sessionLength)
          : activeProfile.sessionLength;

      if (round >= targetRounds) {
        const autonomousHits = nextOutcomes.filter((o) => o.firstTry && !o.assisted).length;
        const autonomousPct = Math.round((autonomousHits / nextOutcomes.length) * 100);
        const stars = computeSessionStars(autonomousPct);
        finishSession(activePlayMeta, stars, autonomousPct, nextOutcomes.length);
      } else {
        setRound((r) => r + 1);
      }
    },
    [activePlayMeta, activeProfile.sessionLength, finishSession, round, router.view.kind, sessionOutcomes],
  );

  // Plan varied compatible mechanics per round (respecting fixedMechanicMode!)
  const totalRoundsForBar =
    router.view.kind === 'play' && activePlayMeta?.gameFamily === 'writing'
      ? Math.min(4, activeProfile.sessionLength)
      : activeProfile.sessionLength;

  const currentDifficulty: ConcreteDifficulty =
    router.view.kind === 'play' && activePlayMeta
      ? activePlayMeta.levelDifficultyOverride ??
        resolveEffectiveDifficulty(activeProfile, activePlayMeta.area, activePlayMeta.skillId)
      : 1;

  const roundPlans = useMemo(() => {
    if (router.view.kind !== 'play' || !activePlayMeta) return [];
    // Never alternate away from explicit abcExplore or single-round games
    const isFixed =
      Boolean(activeProfile.fixedMechanicMode) ||
      activePlayMeta.literacyKind === 'abcExplore' ||
      activePlayMeta.gameFamily === 'memory' ||
      activePlayMeta.gameFamily === 'puzzle' ||
      activePlayMeta.gameFamily === 'story' ||
      activePlayMeta.gameFamily === 'writing';
    return planSessionRoundMechanics(activePlayMeta.area, activePlayMeta.primaryMechanic, totalRoundsForBar, {
      fixedMechanicMode: isFixed,
      difficulty: currentDifficulty,
      hasAllowedFamilies: Boolean(activePlayMeta.levelParams?.allowedFamilies?.length),
    });
  }, [activePlayMeta, activeProfile.fixedMechanicMode, currentDifficulty, router.view.kind, totalRoundsForBar]);

  const activeRoundPlan = roundPlans[Math.max(0, Math.min(round - 1, roundPlans.length - 1))];

  // ==================== ONBOARDING WIZARD ====================
  if (router.view.kind === 'onboarding') {
    return (
      <WorldStage
        worldId={activeWorldId}
        reducedMotion={activeProfile.accessibility.reducedMotion}
        quietAmbient={false}
      >
        <OnboardingWizard
          profile={activeProfile}
          onComplete={(updated) => {
            updateActiveProfile(() => ({ ...updated, onboardingCompleted: true, updatedAt: Date.now() }));
            const nextPick = selectNextWorld(updated.worldRotation);
            setActiveWorldId(nextPick.nextWorldId);
            router.navigate({ kind: 'home' }, { replace: true });
          }}
          onSkip={() => {
            updateActiveProfile((p) => ({ ...p, onboardingCompleted: true, updatedAt: Date.now() }));
            router.navigate({ kind: 'home' }, { replace: true });
          }}
        />
        <OfflineIndicator />
      </WorldStage>
    );
  }

  // ==================== PARENT PANEL ====================
  if (router.view.kind === 'parent') {
    return (
      <>
        <ParentPanel
          db={db}
          activeProfile={activeProfile}
          saveError={saveError}
          onUpdateProfile={updateActiveProfile}
          onSwitchProfile={(profileId) => {
            const nextDb = { ...db, activeProfileId: profileId };
            persistDb(nextDb);
            const prof = nextDb.profiles.find((p) => p.id === profileId);
            if (prof) {
              const pick = selectNextWorld(prof.worldRotation);
              setActiveWorldId(pick.nextWorldId);
            }
          }}
          onAddProfile={(newProf) => {
            const nextDb = {
              ...db,
              activeProfileId: newProf.id,
              profiles: [...db.profiles, newProf],
            };
            persistDb(nextDb);
            const pick = selectNextWorld(newProf.worldRotation);
            setActiveWorldId(pick.nextWorldId);
          }}
          onDeleteProfile={(profileId) => {
            if (db.profiles.length <= 1) return;
            const remaining = db.profiles.filter((p) => p.id !== profileId);
            const nextActive =
              db.activeProfileId === profileId ? remaining[0].id : db.activeProfileId;
            persistDb({ ...db, activeProfileId: nextActive, profiles: remaining });
          }}
          onImportDatabase={(importedDb) => {
            persistDb(importedDb);
            const prof =
              importedDb.profiles.find((p) => p.id === importedDb.activeProfileId) ??
              importedDb.profiles[0];
            const pick = selectNextWorld(prof.worldRotation);
            setActiveWorldId(pick.nextWorldId);
          }}
          onReopenOnboarding={() => router.navigate({ kind: 'onboarding' })}
          onClose={() => handleGoHome(true)}
        />
        <OfflineIndicator />
      </>
    );
  }

  const world = WORLDS[activeWorldId];
  const isPlayingScreen = router.view.kind === 'play' && !sessionResult;
  const isMultiRoundGame =
    isPlayingScreen &&
    activePlayMeta !== null &&
    (activePlayMeta.gameFamily === 'math' ||
      (activePlayMeta.gameFamily === 'literacy' && activePlayMeta.literacyKind !== 'abcExplore') ||
      activePlayMeta.gameFamily === 'writing' ||
      activePlayMeta.gameFamily === 'logic');

  const recommendedAreaInfo =
    ALL_AREAS.find((a) => a.id === recommendedLevel.area) ?? ALL_AREAS[0];

  return (
    <WorldStage
      worldId={activeWorldId}
      gameplayMode={isPlayingScreen}
      reducedMotion={activeProfile.accessibility.reducedMotion}
      quietAmbient={
        activeProfile.accessibility.quietAmbient ||
        (isPlayingScreen && activePlayMeta?.gameFamily === 'writing')
      }
    >
      <div
        className={
          isPlayingScreen
            ? 'mx-auto flex h-full w-full max-w-5xl flex-col overflow-hidden px-2 py-1 sm:px-4 sm:py-2'
            : 'mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-3 py-3 sm:px-6 sm:py-5'
        }
      >
        {/* ==================== REDESIGNED LIVING-WORLD HOME SCREEN ==================== */}
        {router.view.kind === 'home' && (
          <div className="flex flex-1 flex-col">
            <header className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playSfx('sparkle');
                  audioEngine.playSequence([
                    {
                      text: `¡Hola ${activeProfile.name}! Estamos en ${world.name}. Toca continuar aprendiendo o elige un juego.`,
                    },
                  ]);
                }}
                className="lea-cloud-banner flex items-center gap-2.5 px-3 py-1.5 text-left transition-transform active:scale-95"
              >
                {activeProfile.accessibility.showCompanion && (
                  <CompanionArt
                    id={activeProfile.companionId}
                    accessory={activeProfile.accessoryId}
                    mood="happy"
                    size={50}
                    className="animate-lea-float shrink-0"
                  />
                )}
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <LeaLogo variant="compact" animated={!activeProfile.accessibility.reducedMotion} />
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-extrabold text-amber-900">
                      {activeProfile.name}
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-1 text-[11px] font-bold text-slate-600">
                    <Volume2 className="h-3.5 w-3.5 text-orange-500" />
                    {world.shortName} · Tócame
                  </div>
                </div>
              </button>

              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playSfx('sparkle');
                    const nextId = rotateWorld();
                    audioEngine.playSequence([{ text: `¡Viajamos a ${WORLDS[nextId].name}!` }]);
                  }}
                  aria-label={`Mundo actual ${world.name}. Toca para cambiar de mundo`}
                  className="lea-btn-tactile flex h-12 items-center gap-1.5 rounded-2xl bg-white/95 px-3 text-xs font-extrabold text-slate-800 sm:text-sm"
                >
                  <WorldObjectArt kind={world.rewardObject} size={28} />
                  <Compass className="h-4 w-4 text-sky-600" />
                </button>

                <button
                  type="button"
                  data-testid="open-adventure-map"
                  onClick={() => {
                    audioEngine.playSfx('pop');
                    audioEngine.playSequence([{ text: 'Mapa de aventuras. Elige tu siguiente nivel.' }]);
                    router.navigate({ kind: 'map' });
                  }}
                  aria-label="Abrir mapa de aventuras con 165 niveles"
                  className="lea-btn-tactile flex h-12 items-center gap-1.5 rounded-2xl bg-indigo-600 px-3 text-xs font-extrabold text-white sm:px-3.5 sm:text-sm"
                >
                  <MapIcon className="h-5 w-5" />
                  <span>Mapa</span>
                  <span className="rounded-lg bg-white/20 px-1.5 py-0.5 text-[11px] tabular-nums">
                    {(activeProfile.completedLevels ?? []).length}/{ADVENTURE_LEVELS.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playSfx('pop');
                    audioEngine.playSequence([{ text: 'Tus estrellas, tesoros y acompañantes.' }]);
                    router.navigate({ kind: 'album' });
                  }}
                  aria-label="Abrir álbum de premios y acompañantes"
                  className="lea-btn-tactile flex h-12 items-center gap-1.5 rounded-2xl bg-amber-400 px-3 text-xs font-extrabold text-amber-950 sm:text-sm"
                >
                  <Trophy className="h-5 w-5" />
                  <span>{totalStars}★</span>
                  {totalTreasures > 0 && (
                    <span className="hidden rounded-lg bg-amber-200 px-1.5 py-0.5 text-xs sm:inline">
                      {totalTreasures}
                    </span>
                  )}
                </button>

                <PWAInstallButton compact />

                <button
                  type="button"
                  data-testid="open-parent-gate"
                  onClick={() => setShowAdultGate(true)}
                  aria-label="Panel para padres"
                  className="lea-btn-tactile flex h-12 items-center gap-1.5 rounded-2xl bg-slate-900/85 px-3 text-xs font-bold text-white backdrop-blur-xs"
                >
                  <Lock className="h-4 w-4" />
                  <span className="hidden sm:inline">Padres</span>
                </button>
              </div>
            </header>

            {/* ONE Dominant Primary Action Hero: ¡Continuar aprendiendo! */}
            <section aria-label="Tu siguiente aventura" className="mb-4">
              <div className="lea-cloud-banner flex flex-col items-start justify-between gap-3 p-4 sm:flex-row sm:items-center sm:px-5">
                <div className="flex items-center gap-3.5">
                  <div
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl p-1.5 shadow-md"
                    style={{
                      background: `linear-gradient(135deg, ${recommendedAreaInfo.colorFrom}, ${recommendedAreaInfo.colorTo})`,
                    }}
                  >
                    <EduIllustration artKey={recommendedAreaInfo.artKey} size={50} />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-indigo-700">
                      <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                      Siguiente aventura · Nivel {recommendedLevel.stageNumber}
                    </div>
                    <div className="text-lg font-black text-slate-900 sm:text-xl">
                      {recommendedAreaInfo.title}: {recommendedLevel.title}
                    </div>
                    <div className="text-xs font-semibold text-slate-600">{recommendedLevel.objective}</div>
                  </div>
                </div>

                <div className="flex w-full shrink-0 items-center gap-2 sm:w-auto">
                  <button
                    type="button"
                    data-testid="home-primary-cta"
                    onClick={() => {
                      audioEngine.playSfx('sparkle');
                      launchLevel(recommendedLevel);
                    }}
                    className="lea-btn-tactile flex h-13 flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 text-base font-black text-white shadow-lg sm:flex-none"
                  >
                    <Play className="h-5 w-5 fill-current" />
                    ¡Continuar aprendiendo!
                  </button>
                </div>
              </div>
            </section>

            {/* Section 1: Core Areas */}
            <section aria-label="Aventuras principales" className="mb-4">
              <div className="mb-2 flex items-center justify-between px-1">
                <h2
                  className="text-base font-black sm:text-lg"
                  style={{
                    color: world.palette.textOnSky,
                    textShadow: world.palette.isDarkSky
                      ? '0 2px 8px rgba(0,0,0,0.45)'
                      : '0 2px 6px rgba(255,255,255,0.9)',
                  }}
                >
                  Aventuras principales
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-3.5">
                {CORE_AREAS.map((area) => {
                  const starsEarned = activeProfile.areaStars[area.id] || 0;
                  const isAbc = area.id === 'abc';
                  return (
                    <button
                      key={area.id}
                      type="button"
                      data-area-card={area.id}
                      onClick={() => openArea(area.id)}
                      className={`lea-tile-3d group relative flex overflow-hidden rounded-3xl p-3.5 text-left text-white shadow-lg sm:p-4 ${
                        isAbc
                          ? 'col-span-2 flex-row items-center justify-between gap-4'
                          : 'flex-col items-center justify-between text-center sm:flex-row sm:text-left'
                      }`}
                      style={{
                        background: `linear-gradient(135deg, ${area.colorFrom} 0%, ${area.colorTo} 100%)`,
                      }}
                    >
                      <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-3.5">
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/25 p-1.5 backdrop-blur-xs transition-transform group-hover:scale-105 sm:h-18 sm:w-18">
                          <EduIllustration artKey={area.artKey} size={58} />
                        </div>
                        <div>
                          <div className="text-lg font-black leading-tight drop-shadow-xs sm:text-xl">
                            {area.title}
                          </div>
                          <div className="mt-0.5 text-xs font-semibold text-white/90">
                            {area.subtitle}
                          </div>
                        </div>
                      </div>

                      <div className="mt-1.5 flex items-center gap-0.5 rounded-2xl bg-black/15 px-2.5 py-1 sm:mt-0">
                        {[1, 2, 3].map((i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 sm:h-5 sm:w-5 ${
                              i <= starsEarned
                                ? 'fill-amber-300 text-amber-200'
                                : 'fill-white/20 text-white/40'
                            }`}
                          />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Section 2: More Games & Stories */}
            <section aria-label="Más juegos y cuentos" className="pb-6">
              <div className="mb-2 flex items-center gap-2 px-1">
                <Sparkles className="h-4 w-4 text-amber-400" />
                <h2
                  className="text-base font-black sm:text-lg"
                  style={{
                    color: world.palette.textOnSky,
                    textShadow: world.palette.isDarkSky
                      ? '0 2px 8px rgba(0,0,0,0.45)'
                      : '0 2px 6px rgba(255,255,255,0.9)',
                  }}
                >
                  Juegos creativos, lógica y cuentos
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5">
                {NEW_AREAS.map((area) => {
                  const starsEarned = activeProfile.areaStars[area.id] || 0;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      data-area-card={area.id}
                      onClick={() => openArea(area.id)}
                      className="lea-tile-3d group flex flex-col items-center justify-between rounded-3xl p-3.5 text-center text-white shadow-lg"
                      style={{
                        background: `linear-gradient(145deg, ${area.colorFrom} 0%, ${area.colorTo} 100%)`,
                      }}
                    >
                      <div className="mb-1.5 flex h-15 w-15 items-center justify-center rounded-2xl bg-white/25 p-1.5 transition-transform group-hover:scale-105">
                        <EduIllustration artKey={area.artKey} size={50} />
                      </div>
                      <div className="text-base font-black leading-tight drop-shadow-xs sm:text-lg">
                        {area.title}
                      </div>
                      <div className="mt-0.5 text-[11px] font-semibold text-white/90">
                        {area.subtitle}
                      </div>
                      <div className="mt-2 flex items-center gap-0.5 rounded-xl bg-black/15 px-2 py-0.5">
                        {[1, 2, 3].map((i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i <= starsEarned
                                ? 'fill-amber-300 text-amber-200'
                                : 'fill-white/20 text-white/40'
                            }`}
                          />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ==================== ADVENTURE MAP ==================== */}
        {router.view.kind === 'map' && (
          <>
            <ChildTopBar
              title="Mapa de Aventuras"
              worldId={activeWorldId}
              onBack={() => handleGoBack()}
              onHome={() => handleGoHome()}
              onReplayAudio={() =>
                audioEngine.playSequence([
                  { text: 'Mapa de aventuras. Elige un nivel desbloqueado o toca jugar para continuar.' },
                ])
              }
            />
            <AdventureMap
              profile={activeProfile}
              initialArea={router.view.focusArea}
              onPlayLevel={launchLevel}
              onStartAdaptiveReview={launchAdaptiveReview}
              onOpenFreePractice={(area) => openArea(area)}
            />
          </>
        )}

        {/* ==================== ALBUM & COMPANIONS ==================== */}
        {router.view.kind === 'album' && (
          <>
            <ChildTopBar
              title="Tus Tesoros y Amigos"
              worldId={activeWorldId}
              onBack={() => handleGoBack()}
              onHome={() => handleGoHome()}
            />
            <RewardsAlbum
              profile={activeProfile}
              totalStars={totalStars}
              onSelectCompanion={(id: CompanionId) =>
                updateActiveProfile((p) => ({ ...p, companionId: id, updatedAt: Date.now() }))
              }
              onSelectAccessory={(id: CompanionAccessoryId) =>
                updateActiveProfile((p) => ({ ...p, accessoryId: id, updatedAt: Date.now() }))
              }
              onPreviewWorld={(wId: WorldId) => setActiveWorldId(wId)}
            />
          </>
        )}

        {/* ==================== MONOSÍLABOS HUB ==================== */}
        {router.view.kind === 'monoHub' && (
          <>
            <ChildTopBar
              title="Monosílabos"
              worldId={activeWorldId}
              onBack={() => handleGoBack()}
              onHome={() => handleGoHome()}
              onReplayAudio={() => {
                const a = ALL_AREAS.find((x) => x.id === 'mono');
                if (a) audioEngine.playSequence([{ clipFile: a.clipFile, text: a.spokenIntro }]);
              }}
              rightSlot={
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playSfx('pop');
                    router.navigate({ kind: 'map', focusArea: 'mono' });
                  }}
                  className="lea-btn-tactile flex h-12 items-center gap-1.5 rounded-2xl bg-indigo-600 px-3 text-xs font-bold text-white sm:text-sm"
                >
                  <MapIcon className="h-5 w-5" />
                  <span className="hidden sm:inline">Niveles</span>
                </button>
              }
            />
            <MonoSelectorHub
              onStart={(sel: MonoLaunchSelection) => {
                launchPlayMeta({
                  area: 'mono',
                  skillId: 'read_syllables',
                  title:
                    sel.type === 'random'
                      ? 'Monosílabos · Mezclados'
                      : sel.type === 'family'
                        ? `Familia de la ${sel.value}`
                        : `Sílaba ${sel.value}`,
                  gameFamily: 'literacy',
                  primaryMechanic: sel.mechanic,
                  literacyKind: sel.mechanic,
                  monoMode: { type: sel.type, value: sel.value },
                });
              }}
            />
          </>
        )}

        {/* ==================== AREA SUBMENUS ==================== */}
        {router.view.kind === 'areaMenu' && (
          <>
            {(() => {
              const areaId = router.view.area;
              const areaInfo = ALL_AREAS.find((a) => a.id === areaId);
              return (
                <ChildTopBar
                  title={areaInfo?.title ?? 'Elige tu juego'}
                  worldId={activeWorldId}
                  onBack={() => handleGoBack()}
                  onHome={() => handleGoHome()}
                  onReplayAudio={() => {
                    if (areaInfo) {
                      audioEngine.playSequence([{ clipFile: areaInfo.clipFile, text: areaInfo.spokenIntro }]);
                    }
                  }}
                  rightSlot={
                    <button
                      type="button"
                      onClick={() => {
                        audioEngine.playSfx('pop');
                        router.navigate({ kind: 'map', focusArea: areaId });
                      }}
                      className="lea-btn-tactile flex h-12 items-center gap-1.5 rounded-2xl bg-indigo-600 px-3 text-xs font-bold text-white sm:text-sm"
                    >
                      <MapIcon className="h-5 w-5" />
                      <span className="hidden sm:inline">Niveles</span>
                    </button>
                  }
                />
              );
            })()}

            {router.view.area === 'silabas' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {(
                  [
                    {
                      kind: 'buildWord' as LiteracyGameKind,
                      title: 'Construir palabras',
                      sub: 'Escucha y ordena las sílabas paso a paso',
                      art: 'silabas',
                      grad: 'from-teal-400 to-emerald-600',
                    },
                    {
                      kind: 'phraseRead' as LiteracyGameKind,
                      title: 'Leer frases cortas',
                      sub: 'Escucha, lee o arma frases divertidas',
                      art: 'cuentos',
                      grad: 'from-sky-400 to-indigo-600',
                    },
                  ]
                ).map((item) => (
                  <button
                    key={item.kind}
                    type="button"
                    onClick={() =>
                      launchPlayMeta({
                        area: 'silabas',
                        skillId: 'read_words',
                        title: item.title,
                        gameFamily: 'literacy',
                        primaryMechanic: item.kind,
                        literacyKind: item.kind,
                      })
                    }
                    className={`lea-tile-3d flex flex-col items-center rounded-3xl bg-gradient-to-br ${item.grad} p-6 text-center text-white shadow-lg`}
                  >
                    <div className="mb-3 flex h-18 w-18 items-center justify-center rounded-2xl bg-white/25">
                      <EduIllustration artKey={item.art} size={60} />
                    </div>
                    <span className="text-2xl font-black">{item.title}</span>
                    <span className="mt-1 text-sm font-semibold text-white/90">{item.sub}</span>
                  </button>
                ))}
              </div>
            )}

            {router.view.area === 'numeros' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {(
                  [
                    { kind: 'count' as MathGameKind, title: 'Cuenta y toca', sub: 'Toca cada objeto y cuenta en voz alta', art: 'numeros', grad: 'from-rose-400 to-pink-600' },
                    { kind: 'findNum' as MathGameKind, title: 'Busca el número', sub: 'Escucha y elige el número correcto', art: 'estrella', grad: 'from-sky-400 to-blue-600' },
                    { kind: 'bubblesNum' as MathGameKind, title: 'Burbujas mágicas', sub: 'Atrapa la burbuja con el número', art: 'globo', grad: 'from-teal-400 to-emerald-600' },
                  ]
                ).map((item) => (
                  <button
                    key={item.kind}
                    type="button"
                    onClick={() =>
                      launchPlayMeta({
                        area: 'numeros',
                        skillId: 'math_count',
                        title: item.title,
                        gameFamily: 'math',
                        primaryMechanic: item.kind,
                        mathKind: item.kind,
                      })
                    }
                    className={`lea-tile-3d flex flex-col items-center rounded-3xl bg-gradient-to-br ${item.grad} p-6 text-center text-white shadow-lg`}
                  >
                    <div className="mb-3 flex h-18 w-18 items-center justify-center rounded-2xl bg-white/25">
                      <EduIllustration artKey={item.art} size={60} />
                    </div>
                    <span className="text-2xl font-black">{item.title}</span>
                    <span className="mt-1 text-sm font-semibold text-white/90">{item.sub}</span>
                  </button>
                ))}
              </div>
            )}

            {router.view.area === 'sumas' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {(
                  [
                    { kind: 'sumVisual' as MathGameKind, title: 'Suma con dibujos', sub: 'Junta los objetos del mundo y descubre el total', grad: 'from-amber-400 to-orange-500' },
                    { kind: 'sumStars' as MathGameKind, title: 'Estrellas de suma', sub: 'Atrapa la estrella dorada con el resultado', grad: 'from-yellow-400 to-amber-600' },
                  ]
                ).map((item) => (
                  <button
                    key={item.kind}
                    type="button"
                    onClick={() =>
                      launchPlayMeta({
                        area: 'sumas',
                        skillId: 'math_add',
                        title: item.title,
                        gameFamily: 'math',
                        primaryMechanic: item.kind,
                        mathKind: item.kind,
                      })
                    }
                    className={`lea-tile-3d flex flex-col items-center rounded-3xl bg-gradient-to-br ${item.grad} p-6 text-center text-white shadow-lg`}
                  >
                    <div className="mb-3 flex h-18 w-18 items-center justify-center rounded-2xl bg-white/25">
                      <EduIllustration artKey="sumas" size={60} />
                    </div>
                    <span className="text-2xl font-black">{item.title}</span>
                    <span className="mt-1 text-sm font-semibold text-white/90">{item.sub}</span>
                  </button>
                ))}
              </div>
            )}

            {router.view.area === 'restas' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {(
                  [
                    { kind: 'subVisual' as MathGameKind, title: 'Quita y descubre', sub: 'Toca los objetos para que vuelen y cuenta cuántos quedan', grad: 'from-orange-400 to-rose-500' },
                    { kind: 'subStars' as MathGameKind, title: 'Estrellas de resta', sub: 'Atrapa la estrella con la respuesta correcta', grad: 'from-rose-400 to-red-600' },
                  ]
                ).map((item) => (
                  <button
                    key={item.kind}
                    type="button"
                    onClick={() =>
                      launchPlayMeta({
                        area: 'restas',
                        skillId: 'math_sub',
                        title: item.title,
                        gameFamily: 'math',
                        primaryMechanic: item.kind,
                        mathKind: item.kind,
                      })
                    }
                    className={`lea-tile-3d flex flex-col items-center rounded-3xl bg-gradient-to-br ${item.grad} p-6 text-center text-white shadow-lg`}
                  >
                    <div className="mb-3 flex h-18 w-18 items-center justify-center rounded-2xl bg-white/25">
                      <EduIllustration artKey="restas" size={60} />
                    </div>
                    <span className="text-2xl font-black">{item.title}</span>
                    <span className="mt-1 text-sm font-semibold text-white/90">{item.sub}</span>
                  </button>
                ))}
              </div>
            )}

            {router.view.area === 'abc' && (
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {(
                  [
                    { kind: 'phonological' as LiteracyGameKind, title: 'Rimas y sonidos', sub: 'Conciencia fonológica: rimas y sonidos iniciales', art: 'gato', grad: 'from-pink-400 to-rose-600' },
                    { kind: 'abcFind' as LiteracyGameKind, title: 'Busca la letra', sub: '“Selecciona la D de Delfín” con voz natural', art: 'delfin', grad: 'from-blue-400 to-indigo-600' },
                    { kind: 'abcPicture' as LiteracyGameKind, title: 'Toca el dibujo', sub: '¿Qué dibujo empieza con esta letra?', art: 'abeja', grad: 'from-sky-400 to-cyan-600' },
                    { kind: 'abcBubbles' as LiteracyGameKind, title: 'Burbujas de letras', sub: 'Atrapa la burbuja de la letra correcta', art: 'estrella', grad: 'from-violet-400 to-purple-600' },
                    { kind: 'abcCase' as LiteracyGameKind, title: 'Mayúscula y minúscula', sub: 'Empareja A con a, M con m', art: 'abc', grad: 'from-emerald-400 to-teal-600' },
                    { kind: 'abcExplore' as LiteracyGameKind, title: 'Explorar las 27 letras', sub: 'Toca cualquier letra de la A a la Z (con Ñ)', art: 'cuentos', grad: 'from-amber-400 to-orange-500' },
                  ]
                ).map((item) => (
                  <button
                    key={item.kind}
                    type="button"
                    onClick={() =>
                      launchPlayMeta({
                        area: 'abc',
                        skillId: 'read_abc',
                        title: item.title,
                        gameFamily: 'literacy',
                        primaryMechanic: item.kind,
                        literacyKind: item.kind,
                      })
                    }
                    className={`lea-tile-3d flex flex-col items-center rounded-3xl bg-gradient-to-br ${item.grad} p-5 text-center text-white shadow-lg`}
                  >
                    <div className="mb-2 flex h-15 w-15 items-center justify-center rounded-2xl bg-white/25">
                      <EduIllustration artKey={item.art} size={50} />
                    </div>
                    <span className="text-xl font-black">{item.title}</span>
                    <span className="mt-1 text-xs font-semibold text-white/90">{item.sub}</span>
                  </button>
                ))}
              </div>
            )}

            {router.view.area === 'escritura' && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {(
                  [
                    { cat: 'trazos' as TraceCategory, title: 'Trazos suaves', sub: 'Líneas, olas y zigzag', grad: 'from-emerald-400 to-teal-600' },
                    { cat: 'figuras' as TraceCategory, title: 'Figuras', sub: 'Círculo, triángulo y estrella', grad: 'from-cyan-400 to-sky-600' },
                    { cat: 'vocales' as TraceCategory, title: 'Vocales', sub: 'Mayúsculas y minúsculas', grad: 'from-sky-400 to-indigo-600' },
                    { cat: 'numeros' as TraceCategory, title: 'Números 0 al 9', sub: 'Traza cada dígito', grad: 'from-amber-400 to-orange-500' },
                    { cat: 'letras' as TraceCategory, title: 'Abecedario (27)', sub: 'De la A a la Z con Ñ', grad: 'from-fuchsia-400 to-purple-600' },
                    { cat: 'silabas' as TraceCategory, title: 'Sílabas', sub: 'ma, pa, sa, lu', grad: 'from-rose-400 to-pink-600' },
                    { cat: 'palabras' as TraceCategory, title: 'Palabras', sub: 'sol, oso, luna', grad: 'from-violet-400 to-indigo-600' },
                  ]
                ).map((item) => (
                  <button
                    key={item.cat}
                    type="button"
                    onClick={() =>
                      launchPlayMeta({
                        area: 'escritura',
                        skillId: 'write_trace',
                        title: `Escritura · ${item.title}`,
                        gameFamily: 'writing',
                        primaryMechanic: 'trace',
                        writingCategory: item.cat,
                      })
                    }
                    className={`lea-tile-3d flex flex-col items-center rounded-3xl bg-gradient-to-br ${item.grad} p-4 text-center text-white shadow-lg`}
                  >
                    <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/25">
                      <EduIllustration artKey="escritura" size={46} />
                    </div>
                    <span className="text-lg font-black">{item.title}</span>
                    <span className="mt-0.5 text-xs font-semibold text-white/90">{item.sub}</span>
                  </button>
                ))}
              </div>
            )}

            {router.view.area === 'memorama' && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {(
                  [
                    { variant: 'imagen_imagen', title: 'Imagen ↔ Imagen', sub: 'Tesoros y dibujos', grad: 'from-pink-400 to-rose-600' },
                    { variant: 'letra_letra', title: 'Letra ↔ Letra', sub: 'Parejas del ABC', grad: 'from-blue-400 to-indigo-600' },
                    { variant: 'mayus_minus', title: 'A ↔ a', sub: 'Mayúscula y minúscula', grad: 'from-sky-400 to-blue-600' },
                    { variant: 'letra_dibujo', title: 'Letra ↔ Dibujo', sub: 'Sonido inicial', grad: 'from-violet-400 to-purple-600' },
                    { variant: 'silaba_silaba', title: 'Sílaba ↔ Sílaba', sub: 'ma, pe, si, lo', grad: 'from-teal-400 to-emerald-600' },
                    { variant: 'silaba_imagen', title: 'Sílaba ↔ Dibujo', sub: 'Sílaba con palabra', grad: 'from-emerald-400 to-green-600' },
                    { variant: 'palabra_imagen', title: 'Palabra ↔ Dibujo', sub: 'Lectura directa', grad: 'from-cyan-400 to-teal-600' },
                    { variant: 'numero_cantidad', title: 'Número ↔ Cantidad', sub: 'Cuenta exacta', grad: 'from-amber-400 to-orange-600' },
                    { variant: 'suma_resultado', title: 'Suma ↔ Resultado', sub: 'Cálculo mental', grad: 'from-orange-400 to-red-500' },
                    { variant: 'resta_resultado', title: 'Resta ↔ Resultado', sub: 'Diferencias únicas', grad: 'from-rose-400 to-pink-600' },
                    { variant: 'sonido_imagen', title: 'Sonido ↔ Dibujo', sub: 'Memoria auditiva', grad: 'from-fuchsia-400 to-purple-600' },
                    { variant: 'sonido_letra', title: 'Sonido ↔ Letra', sub: 'Escucha la letra', grad: 'from-indigo-400 to-violet-600' },
                  ] as { variant: MemoryVariant; title: string; sub: string; grad: string }[]
                ).map((item) => (
                  <button
                    key={item.variant}
                    type="button"
                    onClick={() =>
                      launchPlayMeta({
                        area: 'memorama',
                        skillId: 'logic_memory',
                        title: `Memorama · ${item.title}`,
                        gameFamily: 'memory',
                        primaryMechanic: 'memory',
                        memoryVariant: item.variant,
                      })
                    }
                    className={`lea-tile-3d flex flex-col items-center rounded-3xl bg-gradient-to-br ${item.grad} p-4 text-center text-white shadow-lg`}
                  >
                    <div className="mb-1.5 flex h-13 w-13 items-center justify-center rounded-2xl bg-white/25">
                      <EduIllustration artKey="memorama" size={44} />
                    </div>
                    <span className="text-base font-black">{item.title}</span>
                    <span className="mt-0.5 text-[11px] font-semibold text-white/90">{item.sub}</span>
                  </button>
                ))}
              </div>
            )}

            {router.view.area === 'rompecabezas' && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {(
                  [
                    { pieces: 2 as const, diff: 1 as ConcreteDifficulty, title: '2 piezas (2×1)', sub: 'Primer paso', grad: 'from-emerald-400 to-teal-500' },
                    { pieces: 4 as const, diff: 1 as ConcreteDifficulty, title: '4 piezas (2×2)', sub: 'Muy fácil', grad: 'from-teal-400 to-cyan-600' },
                    { pieces: 6 as const, diff: 2 as ConcreteDifficulty, title: '6 piezas (3×2)', sub: 'Fácil', grad: 'from-sky-400 to-blue-600' },
                    { pieces: 9 as const, diff: 3 as ConcreteDifficulty, title: '9 piezas (3×3)', sub: 'Intermedio', grad: 'from-indigo-400 to-violet-600' },
                    { pieces: 12 as const, diff: 3 as ConcreteDifficulty, title: '12 piezas (4×3)', sub: 'Aventura', grad: 'from-violet-400 to-purple-600' },
                    { pieces: 16 as const, diff: 4 as ConcreteDifficulty, title: '16 piezas (4×4)', sub: 'Avanzado', grad: 'from-fuchsia-400 to-pink-600' },
                    { pieces: 25 as const, diff: 5 as ConcreteDifficulty, title: '25 piezas (5×5)', sub: 'Experto', grad: 'from-rose-400 to-orange-500' },
                    { pieces: 36 as const, diff: 5 as ConcreteDifficulty, title: '36 piezas (6×6)', sub: 'Gran maestro', grad: 'from-amber-400 to-orange-600' },
                  ]
                ).map((item) => (
                  <button
                    key={item.pieces}
                    type="button"
                    onClick={() =>
                      launchPlayMeta({
                        area: 'rompecabezas',
                        skillId: 'logic_puzzle',
                        title: `Rompecabezas · ${item.title}`,
                        gameFamily: 'puzzle',
                        primaryMechanic: 'puzzle',
                        puzzlePiecesOverride: item.pieces,
                        puzzleDifficultyOverride: item.diff,
                      })
                    }
                    className={`lea-tile-3d flex flex-col items-center rounded-3xl bg-gradient-to-br ${item.grad} p-4 text-center text-white shadow-lg`}
                  >
                    <div className="mb-1.5 flex h-13 w-13 items-center justify-center rounded-2xl bg-white/25">
                      <EduIllustration artKey="rompecabezas" size={44} />
                    </div>
                    <span className="text-lg font-black">{item.title}</span>
                    <span className="mt-0.5 text-xs font-semibold text-white/90">{item.sub}</span>
                  </button>
                ))}
              </div>
            )}

            {router.view.area === 'logica' && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {(
                  [
                    { kind: 'compare' as LogicKind, title: 'Más o menos', sub: 'Compara cantidades', grad: 'from-sky-400 to-blue-600' },
                    { kind: 'pattern' as LogicKind, title: 'Patrones', sub: '¿Qué sigue?', grad: 'from-indigo-400 to-violet-600' },
                    { kind: 'oddOne' as LogicKind, title: 'El diferente', sub: 'Observación fina', grad: 'from-rose-400 to-pink-600' },
                    { kind: 'sequence' as LogicKind, title: 'Secuencias', sub: 'De menor a mayor', grad: 'from-emerald-400 to-teal-600' },
                    { kind: 'classify' as LogicKind, title: 'Clasificar', sub: '¿A qué grupo va?', grad: 'from-amber-400 to-orange-600' },
                    { kind: 'differences' as LogicKind, title: 'Diferencias', sub: 'Encuentra el detalle', grad: 'from-fuchsia-400 to-purple-600' },
                    { kind: 'hidden' as LogicKind, title: 'Objeto oculto', sub: 'Ojos de detective', grad: 'from-teal-400 to-cyan-600' },
                    { kind: 'shadows' as LogicKind, title: 'Sombras', sub: 'Une la silueta', grad: 'from-slate-600 to-indigo-700' },
                    { kind: 'shapes' as LogicKind, title: 'Figuras', sub: 'Círculo, rombo y más', grad: 'from-orange-400 to-rose-500' },
                    { kind: 'maze' as LogicKind, title: 'Laberinto', sub: 'Sigue el camino', grad: 'from-lime-500 to-emerald-600' },
                    { kind: 'soundSeq' as LogicKind, title: 'Secuencia sonora', sub: 'Escucha el orden', grad: 'from-violet-500 to-fuchsia-600' },
                  ]
                ).map((item) => (
                  <button
                    key={item.kind}
                    type="button"
                    onClick={() =>
                      launchPlayMeta({
                        area: 'logica',
                        skillId: 'logic_patterns',
                        title: `Lógica · ${item.title}`,
                        gameFamily: 'logic',
                        primaryMechanic: item.kind,
                        logicKindOverride: item.kind,
                      })
                    }
                    className={`lea-tile-3d flex flex-col items-center rounded-3xl bg-gradient-to-br ${item.grad} p-4 text-center text-white shadow-lg`}
                  >
                    <div className="mb-1.5 flex h-13 w-13 items-center justify-center rounded-2xl bg-white/25">
                      <EduIllustration artKey="logica" size={44} />
                    </div>
                    <span className="text-base font-black">{item.title}</span>
                    <span className="mt-0.5 text-[11px] font-semibold text-white/90">{item.sub}</span>
                  </button>
                ))}
              </div>
            )}

            {router.view.area === 'cuentos' && (
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                {INTERACTIVE_STORIES.map((story) => (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => {
                      setActiveWorldId(story.worldId);
                      launchPlayMeta(
                        {
                          area: 'cuentos',
                          skillId: 'read_stories',
                          title: story.title,
                          gameFamily: 'story',
                          primaryMechanic: 'story',
                          storyId: story.id,
                        },
                        false,
                      );
                    }}
                    className="lea-tile-3d lea-card flex flex-col items-center p-5 text-center"
                  >
                    <div className="mb-2.5 flex h-20 w-20 items-center justify-center rounded-3xl bg-purple-50 p-2">
                      <EduIllustration artKey={story.coverArt} size={66} />
                    </div>
                    <span className="text-lg font-black text-slate-800">{story.title}</span>
                    <span className="mt-0.5 text-xs font-semibold text-slate-500">{story.subtitle}</span>
                    <span className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-purple-600 px-3.5 py-1.5 text-xs font-bold text-white">
                      <BookOpen className="h-4 w-4" />
                      Leer y escuchar
                    </span>
                  </button>
                ))}
              </div>
            )}
          </>
        )}

        {/* ==================== ACTIVE GAME PLAY (ZERO-SCROLL FIT) ==================== */}
        {isPlayingScreen && activePlayMeta && (
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden" data-testid="active-gameplay-stage">
            <ChildTopBar
              title={activePlayMeta.title}
              worldId={activeWorldId}
              onBack={() => handleGoBack()}
              onHome={() => handleGoHome()}
              onReplayAudio={() => audioEngine.replayPrompt()}
              showHintBtn
              onHint={() => {
                audioEngine.playSfx('sparkle');
                setCompanionMood('encourage');
                setHintSignal((h) => h + 1);
                if (
                  activePlayMeta.gameFamily === 'memory' ||
                  activePlayMeta.gameFamily === 'puzzle' ||
                  activePlayMeta.gameFamily === 'writing' ||
                  activePlayMeta.gameFamily === 'logic' ||
                  activePlayMeta.gameFamily === 'story' ||
                  activePlayMeta.literacyKind === 'abcExplore'
                ) {
                  audioEngine.replayPrompt();
                }
              }}
            />

            <InstructionBanner
              text={promptText || '¡Listos para jugar!'}
              companionId={activeProfile.companionId}
              accessoryId={activeProfile.accessoryId}
              showCompanion={activeProfile.accessibility.showCompanion}
              mood={companionMood}
              onReplay={() => audioEngine.replayPrompt()}
              round={isMultiRoundGame ? round : undefined}
              totalRounds={isMultiRoundGame ? totalRoundsForBar : undefined}
              mechanicBadge={isMultiRoundGame ? activeRoundPlan?.label : undefined}
            />

            <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
              {activePlayMeta.gameFamily === 'math' && activePlayMeta.mathKind && (
                <NumbersAndMathGames
                  kind={(activeRoundPlan?.mechanic as MathGameKind) ?? activePlayMeta.mathKind}
                  roundNumber={round}
                  difficulty={currentDifficulty}
                  worldId={activeWorldId}
                  hintSignal={hintSignal}
                  itemMastery={activeProfile.itemMastery}
                  levelParams={activePlayMeta.levelParams}
                  onPromptChange={setPromptText}
                  onCompanionMood={setCompanionMood}
                  onRoundComplete={handleRoundComplete}
                  onAttemptLog={(ok, itemId, firstTry, confused, assisted) =>
                    handleAttemptLog(
                      activePlayMeta.area,
                      activePlayMeta.skillId,
                      ok,
                      itemId,
                      firstTry,
                      confused,
                      assisted,
                    )
                  }
                />
              )}

              {activePlayMeta.gameFamily === 'literacy' && activePlayMeta.literacyKind && (
                <LiteracyGames
                  kind={(activeRoundPlan?.mechanic as LiteracyGameKind) ?? activePlayMeta.literacyKind}
                  monoMode={activePlayMeta.monoMode}
                  roundNumber={round}
                  difficulty={currentDifficulty}
                  worldId={activeWorldId}
                  hintSignal={hintSignal}
                  itemMastery={activeProfile.itemMastery}
                  levelParams={activePlayMeta.levelParams}
                  onPromptChange={setPromptText}
                  onCompanionMood={setCompanionMood}
                  onRoundComplete={handleRoundComplete}
                  onAttemptLog={(ok, itemId, firstTry, confused, assisted) =>
                    handleAttemptLog(
                      activePlayMeta.area,
                      activePlayMeta.skillId,
                      ok,
                      itemId,
                      firstTry,
                      confused,
                      assisted,
                    )
                  }
                />
              )}

              {activePlayMeta.gameFamily === 'writing' && activePlayMeta.writingCategory && (
                <WritingTraceGame
                  category={activePlayMeta.writingCategory}
                  roundNumber={round}
                  difficulty={currentDifficulty}
                  worldId={activeWorldId}
                  hintSignal={hintSignal}
                  itemMastery={activeProfile.itemMastery}
                  levelParams={activePlayMeta.levelParams}
                  onPromptChange={setPromptText}
                  onCompanionMood={setCompanionMood}
                  onRoundComplete={handleRoundComplete}
                  onAttemptLog={(ok, itemId, firstTry, confused, assisted) =>
                    handleAttemptLog(
                      activePlayMeta.area,
                      activePlayMeta.skillId,
                      ok,
                      itemId,
                      firstTry,
                      confused,
                      assisted,
                    )
                  }
                />
              )}

              {activePlayMeta.gameFamily === 'memory' && activePlayMeta.memoryVariant && (
                <MemoryMatchGame
                  variant={activePlayMeta.memoryVariant}
                  difficulty={currentDifficulty}
                  worldId={activeWorldId}
                  hintSignal={hintSignal}
                  memoryPairsOverride={activePlayMeta.memoryPairsOverride}
                  onPromptChange={setPromptText}
                  onCompanionMood={setCompanionMood}
                  onAttemptLog={(ok, itemId, firstTry, confused, assisted) =>
                    handleAttemptLog(
                      activePlayMeta.area,
                      activePlayMeta.skillId,
                      ok,
                      itemId,
                      firstTry,
                      confused,
                      assisted,
                    )
                  }
                  onGameComplete={(stars, accuracy, totalItems) =>
                    finishSession(activePlayMeta, stars, accuracy, totalItems)
                  }
                />
              )}

              {activePlayMeta.gameFamily === 'puzzle' && (
                <PuzzleGame
                  difficulty={activePlayMeta.puzzleDifficultyOverride ?? currentDifficulty}
                  puzzlePiecesOverride={activePlayMeta.puzzlePiecesOverride}
                  worldId={activeWorldId}
                  hintSignal={hintSignal}
                  onPromptChange={setPromptText}
                  onCompanionMood={setCompanionMood}
                  onAttemptLog={(ok, itemId, firstTry, confused, assisted) =>
                    handleAttemptLog(
                      activePlayMeta.area,
                      activePlayMeta.skillId,
                      ok,
                      itemId,
                      firstTry,
                      confused,
                      assisted,
                    )
                  }
                  onGameComplete={(stars, accuracy, totalItems) =>
                    finishSession(activePlayMeta, stars, accuracy, totalItems)
                  }
                />
              )}

              {activePlayMeta.gameFamily === 'logic' && (
                <LogicPatternGame
                  roundNumber={round}
                  difficulty={currentDifficulty}
                  worldId={activeWorldId}
                  hintSignal={hintSignal}
                  logicKindOverride={activeRoundPlan?.logicKind ?? activePlayMeta.logicKindOverride}
                  onPromptChange={setPromptText}
                  onCompanionMood={setCompanionMood}
                  onRoundComplete={handleRoundComplete}
                  onAttemptLog={(ok, itemId, firstTry, confused, assisted) =>
                    handleAttemptLog(
                      activePlayMeta.area,
                      activePlayMeta.skillId,
                      ok,
                      itemId,
                      firstTry,
                      confused,
                      assisted,
                    )
                  }
                />
              )}

              {activePlayMeta.gameFamily === 'story' && activePlayMeta.storyId && (
                <InteractiveStoryGame
                  storyId={activePlayMeta.storyId}
                  onPromptChange={setPromptText}
                  onCompanionMood={setCompanionMood}
                  onWorldChange={(wId) => setActiveWorldId(wId)}
                  onAttemptLog={(ok, itemId, firstTry, confused, assisted) =>
                    handleAttemptLog(
                      activePlayMeta.area,
                      activePlayMeta.skillId,
                      ok,
                      itemId,
                      firstTry,
                      confused,
                      assisted,
                    )
                  }
                  onStoryComplete={(stars, accuracy, totalQuestions) =>
                    finishSession(activePlayMeta, stars, accuracy, totalQuestions)
                  }
                />
              )}
            </main>
          </div>
        )}

        {/* ==================== SESSION CELEBRATION (ALWAYS HAS PRIMARY "CONTINUAR") ==================== */}
        {sessionResult && (
          <SessionResultCard
            stars={sessionResult.stars}
            worldId={activeWorldId}
            companionId={activeProfile.companionId}
            accessoryId={activeProfile.accessoryId}
            showCompanion={activeProfile.accessibility.showCompanion}
            subtitle={sessionResult.subtitle}
            reducedMotion={activeProfile.accessibility.reducedMotion}
            nextLevelTitle={sessionResult.continuation.label}
            onNextLevel={() => {
              const nextAction = sessionResult.continuation;
              if (nextAction.level && nextAction.kind === 'next_level') {
                launchLevel(nextAction.level);
              } else {
                launchPlayMeta(buildMetaFromAction(nextAction), true);
              }
            }}
            onPlayAgain={() => launchPlayMeta(sessionResult.lastMeta, true)}
            onHome={() => {
              const fromLevel = sessionResult.lastMeta.levelId;
              const area = sessionResult.area;
              setSessionResult(null);
              if (fromLevel) {
                router.navigate({ kind: 'map', focusArea: area });
              } else {
                router.goHome(true);
              }
            }}
          />
        )}
      </div>

      {/* Exit Confirmation Modal during active game with progress */}
      <ExitConfirmModal
        open={pendingExitTarget !== null}
        companionId={activeProfile.companionId}
        onStay={() => {
          audioEngine.playSfx('pop');
          setPendingExitTarget(null);
        }}
        onConfirmExit={() => {
          const target = pendingExitTarget;
          setPendingExitTarget(null);
          hasActiveProgressRef.current = false;
          setSessionResult(null);
          if (target) {
            router.navigate(target, { replace: true });
          } else {
            router.goHome(true);
          }
        }}
      />

      {showAdultGate && (
        <AdultGateModal
          onUnlock={() => {
            setShowAdultGate(false);
            audioEngine.stopAll();
            router.navigate({ kind: 'parent' });
          }}
          onCancel={() => setShowAdultGate(false)}
        />
      )}

      {!loaded && (
        <div className="sr-only" aria-live="polite">
          Cargando LEA 2.0
        </div>
      )}

      <OfflineIndicator />
    </WorldStage>
  );
}

export default App;
