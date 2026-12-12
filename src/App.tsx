import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Compass,
  Lock,
  Sparkles,
  Star,
  Trophy,
  Volume2,
} from 'lucide-react';
import { ACCESSORIES, CompanionArt } from './art/CompanionArt';
import { EduIllustration } from './art/EduIllustration';
import { WorldObjectArt } from './art/WorldObjectArt';
import { WorldStage } from './components/WorldStage';
import { ChildTopBar, InstructionBanner, SessionResultCard } from './components/GameHud';
import { RewardsAlbum } from './components/RewardsAlbum';
import { MonoLaunchSelection, MonoSelectorHub } from './components/MonoSelectorHub';
import { AdultGateModal, ParentPanel } from './components/ParentPanel';
import { MathGameKind, NumbersAndMathGames, RoundOutcome } from './games/NumbersAndMathGames';
import { LiteracyGameKind, LiteracyGames } from './games/LiteracyGames';
import { WritingTraceGame } from './games/WritingTraceGame';
import { MemoryMatchGame, PuzzleGame } from './games/MemoryAndPuzzleGames';
import { InteractiveStoryGame, LogicPatternGame } from './games/LogicAndStoriesGames';
import { OfflineIndicator } from './pwa/OfflineIndicator';
import { PWAInstallButton } from './pwa/PWAInstallButton';
import { audioEngine } from './audio/audioEngine';
import { ALL_AREAS, CORE_AREAS, NEW_AREAS } from './data/levels';
import { INTERACTIVE_STORIES } from './data/stories';
import { WORLDS } from './data/worlds';
import { pickMotivationalPhrase } from './data/phrases';
import {
  applySessionOutcomeToSkill,
  computeSessionStars,
  createInitialSkillProgress,
  recordAttemptOnSkill,
  resolveEffectiveDifficulty,
} from './engine/adaptive';
import { selectNextWorld } from './engine/worldRotation';
import { MemoryVariant } from './engine/exerciseGenerator';
import { createInitialDatabase, loadDatabase, saveDatabase } from './storage/storage';
import {
  AreaId,
  CompanionAccessoryId,
  CompanionId,
  ConcreteDifficulty,
  LeaDatabase,
  Profile,
  WorldId,
} from './types/lea';

type ViewState =
  | { screen: 'home' }
  | { screen: 'album' }
  | { screen: 'parent' }
  | { screen: 'submenu'; area: AreaId }
  | {
      screen: 'play';
      area: AreaId;
      skillId: string;
      title: string;
      gameFamily: 'math' | 'literacy' | 'writing' | 'memory' | 'puzzle' | 'logic' | 'story';
      mathKind?: MathGameKind;
      literacyKind?: LiteracyGameKind;
      monoMode?: { type: 'random' | 'family' | 'single'; value?: string };
      writingCategory?: 'trazos' | 'vocales' | 'numeros' | 'letras';
      memoryVariant?: MemoryVariant;
      puzzleDifficultyOverride?: ConcreteDifficulty;
      storyId?: string;
    }
  | {
      screen: 'result';
      area: AreaId;
      stars: 1 | 2 | 3;
      subtitle: string;
      lastPlayView: Extract<ViewState, { screen: 'play' }>;
    };

export function App() {
  const [db, setDb] = useState<LeaDatabase>(() => createInitialDatabase(null));
  const [loaded, setLoaded] = useState(false);
  const [view, setView] = useState<ViewState>({ screen: 'home' });
  const [showAdultGate, setShowAdultGate] = useState(false);
  const [activeWorldId, setActiveWorldId] = useState<WorldId>('sirenas');

  // Session runtime state
  const [round, setRound] = useState(1);
  const [promptText, setPromptText] = useState('');
  const [companionMood, setCompanionMood] = useState<'idle' | 'happy' | 'thinking' | 'encourage'>('idle');
  const [hintSignal, setHintSignal] = useState(0);
  const [sessionOutcomes, setSessionOutcomes] = useState<RoundOutcome[]>([]);
  const sessionStartRef = useRef<number>(Date.now());
  const dbRef = useRef(db);
  dbRef.current = db;

  const activeProfile: Profile = useMemo(() => {
    return db.profiles.find((p) => p.id === db.activeProfileId) ?? db.profiles[0];
  }, [db]);

  const totalStars = useMemo(() => {
    const areaTotal = Object.values(activeProfile.areaStars).reduce((a, b) => a + (b || 0), 0);
    const sessionTotal = activeProfile.sessions.reduce((a, s) => a + s.stars, 0);
    return Math.max(areaTotal, sessionTotal);
  }, [activeProfile]);

  const totalTreasures = useMemo(() => {
    return Object.values(activeProfile.collectibles).reduce((a, b) => a + (b || 0), 0);
  }, [activeProfile]);

  // Load persisted IndexedDB / localStorage on mount
  useEffect(() => {
    let mounted = true;
    loadDatabase().then((loadedDb) => {
      if (!mounted) return;
      setDb(loadedDb);
      const prof = loadedDb.profiles.find((p) => p.id === loadedDb.activeProfileId) ?? loadedDb.profiles[0];
      audioEngine.configure(prof.audio);
      const initialPick = selectNextWorld(prof.worldRotation);
      setActiveWorldId(initialPick.nextWorldId);
      setLoaded(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Keep audio engine synced with active profile
  useEffect(() => {
    audioEngine.configure(activeProfile.audio);
  }, [activeProfile.audio]);

  const persistDb = useCallback((nextDb: LeaDatabase) => {
    setDb(nextDb);
    saveDatabase(nextDb).catch(() => {});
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

  // Rotate thematic world cleanly between activities (§28)
  const rotateWorld = useCallback((): WorldId => {
    const prof = dbRef.current.profiles.find((p) => p.id === dbRef.current.activeProfileId) ?? dbRef.current.profiles[0];
    const { nextWorldId, updatedHistory } = selectNextWorld(prof.worldRotation, activeWorldId);
    setActiveWorldId(nextWorldId);
    updateActiveProfile((p) => ({
      ...p,
      worldRotation: { ...p.worldRotation, history: updatedHistory },
    }));
    return nextWorldId;
  }, [activeWorldId, updateActiveProfile]);

  const goHome = useCallback(() => {
    audioEngine.stopAll();
    setCompanionMood('idle');
    setView({ screen: 'home' });
  }, []);

  const launchPlayView = useCallback(
    (playConfig: Extract<ViewState, { screen: 'play' }>, shouldRotate = true) => {
      audioEngine.stopAll();
      if (shouldRotate) {
        rotateWorld();
      }
      setRound(1);
      setSessionOutcomes([]);
      setHintSignal(0);
      setCompanionMood('idle');
      setPromptText('');
      sessionStartRef.current = Date.now();
      setView(playConfig);
    },
    [rotateWorld],
  );

  const openArea = useCallback(
    (areaId: AreaId) => {
      const areaInfo = ALL_AREAS.find((a) => a.id === areaId);
      audioEngine.playSfx('pop');
      if (areaInfo) {
        audioEngine.playSequence([{ clipFile: areaInfo.clipFile, text: areaInfo.spokenIntro }]);
      }

      if (areaId === 'silabas') {
        launchPlayView({
          screen: 'play',
          area: 'silabas',
          skillId: 'read_words',
          title: 'Sílabas y Palabras',
          gameFamily: 'literacy',
          literacyKind: 'buildWord',
        });
        return;
      }
      if (areaId === 'logica') {
        launchPlayView({
          screen: 'play',
          area: 'logica',
          skillId: 'logic_patterns',
          title: 'Lógica y Patrones',
          gameFamily: 'logic',
        });
        return;
      }
      setView({ screen: 'submenu', area: areaId });
    },
    [launchPlayView],
  );

  const finishSession = useCallback(
    (
      playView: Extract<ViewState, { screen: 'play' }>,
      stars: 1 | 2 | 3,
      autonomousAccuracy: number,
      totalItems: number,
    ) => {
      const now = Date.now();
      const durationSec = Math.max(5, Math.round((now - sessionStartRef.current) / 1000));
      const worldUsed = activeWorldId;

      updateActiveProfile((p) => {
        const currentSkill =
          p.skills[playView.skillId] ?? createInitialSkillProgress(playView.skillId, playView.area, now);
        const { updated: updatedSkill } = applySessionOutcomeToSkill(
          currentSkill,
          autonomousAccuracy,
          now,
        );

        const nextCollectibles = {
          ...p.collectibles,
          [worldUsed]: (p.collectibles[worldUsed] || 0) + 1,
        };

        const nextAreaStars = {
          ...p.areaStars,
          [playView.area]: Math.max(p.areaStars[playView.area] || 0, stars),
        };

        const nextSessions = [
          ...p.sessions,
          {
            id: `sess_${now}`,
            timestamp: now,
            area: playView.area,
            gameType:
              playView.mathKind ??
              playView.literacyKind ??
              playView.writingCategory ??
              playView.memoryVariant ??
              playView.storyId ??
              playView.gameFamily,
            worldId: worldUsed,
            stars,
            autonomousAccuracy,
            totalItems,
            durationSec,
          },
        ].slice(-80);

        const nextTotalStars = nextSessions.reduce((acc, s) => acc + s.stars, 0);
        const unlockedAccessories = Array.from(
          new Set<CompanionAccessoryId>([
            ...p.unlockedAccessories,
            ...ACCESSORIES.filter((a) => nextTotalStars >= a.unlockStars).map((a) => a.id),
          ]),
        );

        return {
          ...p,
          skills: { ...p.skills, [playView.skillId]: updatedSkill },
          areaStars: nextAreaStars,
          collectibles: nextCollectibles,
          sessions: nextSessions,
          unlockedAccessories,
          updatedAt: now,
        };
      });

      if (activeProfile.accessibility.vibrationEnabled && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        try {
          navigator.vibrate([40, 30, 60]);
        } catch {
          // ignore
        }
      }

      const winPhrase = pickMotivationalPhrase('finNivel');
      audioEngine.playSfx('fanfare');
      audioEngine.playSequence([{ clipFile: 'win.mp3', text: winPhrase.text }]);

      setView({
        screen: 'result',
        area: playView.area,
        stars,
        subtitle: `${playView.title} · ${WORLDS[worldUsed].name}`,
        lastPlayView: playView,
      });
    },
    [activeProfile.accessibility.vibrationEnabled, activeWorldId, updateActiveProfile],
  );

  const handleAttemptLog = useCallback(
    (
      area: AreaId,
      skillId: string,
      correct: boolean,
      itemId: string,
      confusedWith?: string,
      assisted?: boolean,
    ) => {
      const now = Date.now();
      updateActiveProfile((p) => {
        const current = p.skills[skillId] ?? createInitialSkillProgress(skillId, area, now);
        const updated = recordAttemptOnSkill(current, {
          correct,
          firstTry: correct && !assisted,
          assisted: Boolean(assisted),
          confusedWith,
          itemId,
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
            firstTry: correct && !assisted,
            assisted: Boolean(assisted),
            confusedWith,
            responseMs: 0,
          },
        ].slice(-120);

        return {
          ...p,
          skills: { ...p.skills, [skillId]: updated },
          recentAttempts: nextAttempts,
          updatedAt: now,
        };
      });
    },
    [updateActiveProfile],
  );

  const handleRoundComplete = useCallback(
    (outcome: RoundOutcome) => {
      if (view.screen !== 'play') return;
      const nextOutcomes = [...sessionOutcomes, outcome];
      setSessionOutcomes(nextOutcomes);

      const targetRounds =
        view.gameFamily === 'writing' ? Math.min(4, activeProfile.sessionLength) : activeProfile.sessionLength;

      if (round >= targetRounds) {
        const autonomousHits = nextOutcomes.filter((o) => o.firstTry && !o.assisted).length;
        const autonomousPct = Math.round((autonomousHits / nextOutcomes.length) * 100);
        const stars = computeSessionStars(autonomousPct);
        finishSession(view, stars, autonomousPct, nextOutcomes.length);
      } else {
        setRound((r) => r + 1);
      }
    },
    [activeProfile.sessionLength, finishSession, round, sessionOutcomes, view],
  );

  // Parent Panel View
  if (view.screen === 'parent') {
    return (
      <>
        <ParentPanel
          db={db}
          activeProfile={activeProfile}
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
          onClose={goHome}
        />
        <OfflineIndicator />
      </>
    );
  }

  const world = WORLDS[activeWorldId];
  const currentDifficulty: ConcreteDifficulty =
    view.screen === 'play'
      ? resolveEffectiveDifficulty(activeProfile, view.area, view.skillId)
      : 1;

  const isMultiRoundGame =
    view.screen === 'play' &&
    (view.gameFamily === 'math' ||
      (view.gameFamily === 'literacy' && view.literacyKind !== 'abcExplore') ||
      view.gameFamily === 'writing' ||
      view.gameFamily === 'logic');

  const totalRoundsForBar =
    view.screen === 'play' && view.gameFamily === 'writing'
      ? Math.min(4, activeProfile.sessionLength)
      : activeProfile.sessionLength;

  return (
    <WorldStage
      worldId={activeWorldId}
      reducedMotion={activeProfile.accessibility.reducedMotion}
      quietAmbient={activeProfile.accessibility.quietAmbient || (view.screen === 'play' && view.gameFamily === 'writing')}
    >
      <div className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-3 py-3 sm:px-6 sm:py-5">
        {/* ==================== HOME SCREEN ==================== */}
        {view.screen === 'home' && (
          <div className="flex flex-1 flex-col">
            {/* Compact Living Top Bar */}
            <header className="mb-4 flex flex-wrap items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playSfx('sparkle');
                  audioEngine.playSequence([
                    {
                      clipFile: 'hello.mp3',
                      text: `¡Hola ${activeProfile.name}! Estamos en ${world.name}. Elige tu aventura.`,
                    },
                  ]);
                }}
                className="lea-card flex items-center gap-3 px-3.5 py-2 text-left transition-transform active:scale-95"
              >
                {activeProfile.accessibility.showCompanion && (
                  <CompanionArt
                    id={activeProfile.companionId}
                    accessory={activeProfile.accessoryId}
                    mood="happy"
                    size={54}
                    className="animate-lea-float shrink-0"
                  />
                )}
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xl font-bold tracking-tight text-slate-800 sm:text-2xl">
                      LEA
                    </span>
                    <span className="rounded-xl bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800">
                      {activeProfile.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold text-slate-500">
                    <Volume2 className="h-3.5 w-3.5 text-orange-500" />
                    Tócame para escuchar
                  </div>
                </div>
              </button>

              <div className="flex flex-wrap items-center gap-2">
                {/* Active World Switcher Pill */}
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playSfx('sparkle');
                    const nextId = rotateWorld();
                    audioEngine.playSequence([{ text: `¡Viajamos a ${WORLDS[nextId].name}!` }]);
                  }}
                  aria-label={`Mundo actual ${world.name}. Toca para cambiar de mundo`}
                  className="lea-btn-tactile flex h-12 items-center gap-2 rounded-2xl bg-white/95 px-3.5 text-sm font-bold text-slate-800"
                >
                  <WorldObjectArt kind={world.rewardObject} size={30} />
                  <span className="hidden sm:inline">{world.shortName}</span>
                  <Compass className="h-4 w-4 text-sky-600" />
                </button>

                {/* Rewards Album */}
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playSfx('pop');
                    audioEngine.playSequence([{ text: 'Tus estrellas, tesoros y acompañantes.' }]);
                    setView({ screen: 'album' });
                  }}
                  aria-label="Abrir álbum de premios y acompañantes"
                  className="lea-btn-tactile flex h-12 items-center gap-2 rounded-2xl bg-amber-400 px-3.5 text-sm font-bold text-amber-950"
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

                {/* Adult Gate Button */}
                <button
                  type="button"
                  onClick={() => setShowAdultGate(true)}
                  aria-label="Panel para padres"
                  className="lea-btn-tactile flex h-12 items-center gap-1.5 rounded-2xl bg-slate-900/85 px-3.5 text-xs font-bold text-white backdrop-blur-xs"
                >
                  <Lock className="h-4 w-4" />
                  <span className="hidden sm:inline">Padres</span>
                </button>
              </div>
            </header>

            {/* Section 1: Original 5 Core Areas in Exact Order (§4 & §12) */}
            <section aria-label="Aventuras principales" className="mb-5">
              <div className="mb-2.5 flex items-center justify-between px-1">
                <h2
                  className="text-lg font-bold sm:text-xl"
                  style={{
                    color: world.palette.textOnSky,
                    textShadow: world.palette.isDarkSky
                      ? '0 2px 8px rgba(0,0,0,0.4)'
                      : '0 2px 6px rgba(255,255,255,0.85)',
                  }}
                >
                  Aventuras principales
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                {CORE_AREAS.map((area) => {
                  const starsEarned = activeProfile.areaStars[area.id] || 0;
                  const isAbc = area.id === 'abc';
                  return (
                    <button
                      key={area.id}
                      type="button"
                      data-area-card={area.id}
                      onClick={() => openArea(area.id)}
                      className={`lea-btn-tactile group relative flex overflow-hidden rounded-3xl p-4 text-left text-white shadow-lg sm:p-5 ${
                        isAbc
                          ? 'col-span-2 flex-row items-center justify-between gap-4'
                          : 'flex-col items-center justify-between text-center sm:flex-row sm:text-left'
                      }`}
                      style={{
                        background: `linear-gradient(135deg, ${area.colorFrom} 0%, ${area.colorTo} 100%)`,
                      }}
                    >
                      <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
                        <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl bg-white/25 p-1.5 backdrop-blur-xs transition-transform group-hover:scale-105 sm:h-20 sm:w-20">
                          <EduIllustration artKey={area.artKey} size={64} />
                        </div>
                        <div>
                          <div className="text-xl font-bold leading-tight drop-shadow-xs sm:text-2xl">
                            {area.title}
                          </div>
                          <div className="mt-0.5 text-xs font-semibold text-white/90 sm:text-sm">
                            {area.subtitle}
                          </div>
                        </div>
                      </div>

                      <div className="mt-2 flex items-center gap-0.5 rounded-2xl bg-black/15 px-2.5 py-1 sm:mt-0">
                        {[1, 2, 3].map((i) => (
                          <Star
                            key={i}
                            className={`h-5 w-5 ${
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

            {/* Section 2: New LEA 2.0 Adventures */}
            <section aria-label="Nuevas aventuras LEA 2.0" className="pb-6">
              <div className="mb-2.5 flex items-center gap-2 px-1">
                <Sparkles className="h-5 w-5 text-amber-500" />
                <h2
                  className="text-lg font-bold sm:text-xl"
                  style={{
                    color: world.palette.textOnSky,
                    textShadow: world.palette.isDarkSky
                      ? '0 2px 8px rgba(0,0,0,0.4)'
                      : '0 2px 6px rgba(255,255,255,0.85)',
                  }}
                >
                  Más juegos y cuentos
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
                {NEW_AREAS.map((area) => {
                  const starsEarned = activeProfile.areaStars[area.id] || 0;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      data-area-card={area.id}
                      onClick={() => openArea(area.id)}
                      className="lea-btn-tactile group flex flex-col items-center justify-between rounded-3xl p-4 text-center text-white shadow-lg"
                      style={{
                        background: `linear-gradient(145deg, ${area.colorFrom} 0%, ${area.colorTo} 100%)`,
                      }}
                    >
                      <div className="mb-2 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/25 p-1.5 transition-transform group-hover:scale-105">
                        <EduIllustration artKey={area.artKey} size={56} />
                      </div>
                      <div className="text-lg font-bold leading-tight drop-shadow-xs sm:text-xl">
                        {area.title}
                      </div>
                      <div className="mt-0.5 text-xs font-semibold text-white/90">
                        {area.subtitle}
                      </div>
                      <div className="mt-2.5 flex items-center gap-0.5 rounded-xl bg-black/15 px-2 py-0.5">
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

        {/* ==================== ALBUM & COMPANIONS ==================== */}
        {view.screen === 'album' && (
          <>
            <ChildTopBar title="Tus Tesoros y Amigos" worldId={activeWorldId} onHome={goHome} />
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

        {/* ==================== AREA SUBMENUS ==================== */}
        {view.screen === 'submenu' && (
          <>
            <ChildTopBar
              title={ALL_AREAS.find((a) => a.id === view.area)?.title ?? 'Elige tu juego'}
              worldId={activeWorldId}
              onHome={goHome}
              onReplayAudio={() => {
                const a = ALL_AREAS.find((x) => x.id === view.area);
                if (a) audioEngine.playSequence([{ clipFile: a.clipFile, text: a.spokenIntro }]);
              }}
            />

            {/* Monosílabos Hub */}
            {view.area === 'mono' && (
              <MonoSelectorHub
                onStart={(sel: MonoLaunchSelection) => {
                  launchPlayView({
                    screen: 'play',
                    area: 'mono',
                    skillId: 'read_syllables',
                    title:
                      sel.type === 'random'
                        ? 'Monosílabos · Mezclados'
                        : sel.type === 'family'
                          ? `Familia de la ${sel.value}`
                          : `Sílaba ${sel.value}`,
                    gameFamily: 'literacy',
                    literacyKind: sel.mechanic,
                    monoMode: { type: sel.type, value: sel.value },
                  });
                }}
              />
            )}

            {/* Números Submenu */}
            {view.area === 'numeros' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {(
                  [
                    {
                      kind: 'count' as MathGameKind,
                      title: 'Cuenta y toca',
                      sub: 'Toca cada objeto y cuenta en voz alta',
                      art: 'numeros',
                      grad: 'from-rose-400 to-pink-600',
                    },
                    {
                      kind: 'findNum' as MathGameKind,
                      title: 'Busca el número',
                      sub: 'Escucha y elige el número correcto',
                      art: 'estrella',
                      grad: 'from-sky-400 to-blue-600',
                    },
                    {
                      kind: 'bubblesNum' as MathGameKind,
                      title: 'Burbujas mágicas',
                      sub: 'Atrapa la burbuja con el número',
                      art: 'globo',
                      grad: 'from-teal-400 to-emerald-600',
                    },
                  ]
                ).map((item) => (
                  <button
                    key={item.kind}
                    type="button"
                    onClick={() =>
                      launchPlayView({
                        screen: 'play',
                        area: 'numeros',
                        skillId: 'math_count',
                        title: item.title,
                        gameFamily: 'math',
                        mathKind: item.kind,
                      })
                    }
                    className={`lea-btn-tactile flex flex-col items-center rounded-3xl bg-gradient-to-br ${item.grad} p-6 text-center text-white shadow-lg`}
                  >
                    <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-2xl bg-white/25">
                      <EduIllustration artKey={item.art} size={64} />
                    </div>
                    <span className="text-2xl font-bold">{item.title}</span>
                    <span className="mt-1 text-sm font-semibold text-white/90">{item.sub}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Sumas Submenu */}
            {view.area === 'sumas' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {(
                  [
                    {
                      kind: 'sumVisual' as MathGameKind,
                      title: 'Suma con dibujos',
                      sub: 'Junta los objetos del mundo y descubre el total',
                      grad: 'from-amber-400 to-orange-500',
                    },
                    {
                      kind: 'sumStars' as MathGameKind,
                      title: 'Estrellas de suma',
                      sub: 'Elige la respuesta correcta con pistas visuales',
                      grad: 'from-yellow-400 to-amber-600',
                    },
                  ]
                ).map((item) => (
                  <button
                    key={item.kind}
                    type="button"
                    onClick={() =>
                      launchPlayView({
                        screen: 'play',
                        area: 'sumas',
                        skillId: 'math_add',
                        title: item.title,
                        gameFamily: 'math',
                        mathKind: item.kind,
                      })
                    }
                    className={`lea-btn-tactile flex flex-col items-center rounded-3xl bg-gradient-to-br ${item.grad} p-7 text-center text-white shadow-lg`}
                  >
                    <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-2xl bg-white/25">
                      <EduIllustration artKey="sumas" size={64} />
                    </div>
                    <span className="text-2xl font-bold">{item.title}</span>
                    <span className="mt-1 text-sm font-semibold text-white/90">{item.sub}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Restas Submenu */}
            {view.area === 'restas' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {(
                  [
                    {
                      kind: 'subVisual' as MathGameKind,
                      title: 'Quita y descubre',
                      sub: 'Toca los objetos para quitarlos y contar cuántos quedan',
                      grad: 'from-orange-400 to-rose-500',
                    },
                    {
                      kind: 'subStars' as MathGameKind,
                      title: 'Reto de restas',
                      sub: 'Observa cuántos quedan y toca el número',
                      grad: 'from-rose-400 to-red-600',
                    },
                  ]
                ).map((item) => (
                  <button
                    key={item.kind}
                    type="button"
                    onClick={() =>
                      launchPlayView({
                        screen: 'play',
                        area: 'restas',
                        skillId: 'math_sub',
                        title: item.title,
                        gameFamily: 'math',
                        mathKind: item.kind,
                      })
                    }
                    className={`lea-btn-tactile flex flex-col items-center rounded-3xl bg-gradient-to-br ${item.grad} p-7 text-center text-white shadow-lg`}
                  >
                    <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-2xl bg-white/25">
                      <EduIllustration artKey="restas" size={64} />
                    </div>
                    <span className="text-2xl font-bold">{item.title}</span>
                    <span className="mt-1 text-sm font-semibold text-white/90">{item.sub}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Abecedario Submenu */}
            {view.area === 'abc' && (
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {(
                  [
                    {
                      kind: 'abcFind' as LiteracyGameKind,
                      title: 'Busca la letra',
                      sub: '“Selecciona la D de Delfín” con voz natural',
                      art: 'delfin',
                      grad: 'from-blue-400 to-indigo-600',
                    },
                    {
                      kind: 'abcPicture' as LiteracyGameKind,
                      title: 'Toca el dibujo',
                      sub: '¿Qué dibujo empieza con esta letra?',
                      art: 'abeja',
                      grad: 'from-sky-400 to-cyan-600',
                    },
                    {
                      kind: 'abcBubbles' as LiteracyGameKind,
                      title: 'Burbujas de letras',
                      sub: 'Atrapa la burbuja de la letra correcta',
                      art: 'estrella',
                      grad: 'from-violet-400 to-purple-600',
                    },
                    {
                      kind: 'abcCase' as LiteracyGameKind,
                      title: 'Mayúscula y minúscula',
                      sub: 'Empareja A con a, M con m',
                      art: 'abc',
                      grad: 'from-emerald-400 to-teal-600',
                    },
                    {
                      kind: 'abcExplore' as LiteracyGameKind,
                      title: 'Explorar las 27 letras',
                      sub: 'Toca cualquier letra de la A a la Z (con Ñ)',
                      art: 'libro',
                      grad: 'from-amber-400 to-orange-500',
                    },
                  ]
                ).map((item) => (
                  <button
                    key={item.kind}
                    type="button"
                    onClick={() =>
                      launchPlayView({
                        screen: 'play',
                        area: 'abc',
                        skillId: 'read_abc',
                        title: item.title,
                        gameFamily: 'literacy',
                        literacyKind: item.kind,
                      })
                    }
                    className={`lea-btn-tactile flex flex-col items-center rounded-3xl bg-gradient-to-br ${item.grad} p-5 text-center text-white shadow-lg`}
                  >
                    <div className="mb-2.5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/25">
                      <EduIllustration artKey={item.art} size={54} />
                    </div>
                    <span className="text-xl font-bold">{item.title}</span>
                    <span className="mt-1 text-xs font-semibold text-white/90">{item.sub}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Escritura Submenu */}
            {view.area === 'escritura' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {(
                  [
                    {
                      cat: 'trazos' as const,
                      title: 'Trazos suaves',
                      sub: 'Líneas, olas, zigzag y círculos',
                      grad: 'from-emerald-400 to-teal-600',
                    },
                    {
                      cat: 'vocales' as const,
                      title: 'Vocales A E I O U',
                      sub: 'Traza cada vocal con colores mágicos',
                      grad: 'from-sky-400 to-indigo-600',
                    },
                    {
                      cat: 'numeros' as const,
                      title: 'Números 1 al 5',
                      sub: 'Sigue la dirección de cada número',
                      grad: 'from-amber-400 to-orange-500',
                    },
                    {
                      cat: 'letras' as const,
                      title: 'Letras M, P, S, L, D, T',
                      sub: 'Practica las letras principales',
                      grad: 'from-fuchsia-400 to-purple-600',
                    },
                  ]
                ).map((item) => (
                  <button
                    key={item.cat}
                    type="button"
                    onClick={() =>
                      launchPlayView({
                        screen: 'play',
                        area: 'escritura',
                        skillId: 'write_trace',
                        title: `Escritura · ${item.title}`,
                        gameFamily: 'writing',
                        writingCategory: item.cat,
                      })
                    }
                    className={`lea-btn-tactile flex flex-col items-center rounded-3xl bg-gradient-to-br ${item.grad} p-6 text-center text-white shadow-lg`}
                  >
                    <div className="mb-2.5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/25">
                      <EduIllustration artKey="escritura" size={56} />
                    </div>
                    <span className="text-2xl font-bold">{item.title}</span>
                    <span className="mt-1 text-sm font-semibold text-white/90">{item.sub}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Memorama Submenu */}
            {view.area === 'memorama' && (
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {(
                  [
                    {
                      variant: 'objetos',
                      title: 'Tesoros del mundo',
                      sub: 'Parejas ilustradas de la aventura actual',
                      grad: 'from-pink-400 to-rose-600',
                    },
                    {
                      variant: 'letras',
                      title: 'Letra y dibujo',
                      sub: 'Une cada letra con su ilustración',
                      grad: 'from-violet-400 to-indigo-600',
                    },
                    {
                      variant: 'mayus_minus',
                      title: 'Mayúscula y minúscula',
                      sub: 'Encuentra A con a, S con s',
                      grad: 'from-sky-400 to-blue-600',
                    },
                    {
                      variant: 'numero_cantidad',
                      title: 'Número y cantidad',
                      sub: 'Une el número con los objetos contados',
                      grad: 'from-amber-400 to-orange-600',
                    },
                    {
                      variant: 'sumas',
                      title: 'Sumas y resultado',
                      sub: 'Une cada suma con su número correcto',
                      grad: 'from-emerald-400 to-teal-600',
                    },
                  ] as { variant: MemoryVariant; title: string; sub: string; grad: string }[]
                ).map((item) => (
                  <button
                    key={item.variant}
                    type="button"
                    onClick={() =>
                      launchPlayView({
                        screen: 'play',
                        area: 'memorama',
                        skillId: 'logic_memory',
                        title: `Memorama · ${item.title}`,
                        gameFamily: 'memory',
                        memoryVariant: item.variant,
                      })
                    }
                    className={`lea-btn-tactile flex flex-col items-center rounded-3xl bg-gradient-to-br ${item.grad} p-5 text-center text-white shadow-lg`}
                  >
                    <div className="mb-2.5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/25">
                      <EduIllustration artKey="memorama" size={54} />
                    </div>
                    <span className="text-xl font-bold">{item.title}</span>
                    <span className="mt-1 text-xs font-semibold text-white/90">{item.sub}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Rompecabezas Submenu */}
            {view.area === 'rompecabezas' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {(
                  [
                    { diff: 1 as ConcreteDifficulty, title: '4 piezas (2×2)', sub: 'Ideal para comenzar', grad: 'from-emerald-400 to-teal-600' },
                    { diff: 2 as ConcreteDifficulty, title: '6 piezas (3×2)', sub: 'Nivel fácil', grad: 'from-sky-400 to-blue-600' },
                    { diff: 3 as ConcreteDifficulty, title: '9 piezas (3×3)', sub: 'Nivel intermedio', grad: 'from-indigo-400 to-violet-600' },
                    { diff: 4 as ConcreteDifficulty, title: '12 piezas (4×3)', sub: 'Gran desafío', grad: 'from-fuchsia-400 to-pink-600' },
                  ]
                ).map((item) => (
                  <button
                    key={item.diff}
                    type="button"
                    onClick={() =>
                      launchPlayView({
                        screen: 'play',
                        area: 'rompecabezas',
                        skillId: 'logic_puzzle',
                        title: `Rompecabezas · ${item.title}`,
                        gameFamily: 'puzzle',
                        puzzleDifficultyOverride: item.diff,
                      })
                    }
                    className={`lea-btn-tactile flex flex-col items-center rounded-3xl bg-gradient-to-br ${item.grad} p-6 text-center text-white shadow-lg`}
                  >
                    <div className="mb-2.5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/25">
                      <EduIllustration artKey="rompecabezas" size={56} />
                    </div>
                    <span className="text-2xl font-bold">{item.title}</span>
                    <span className="mt-1 text-sm font-semibold text-white/90">{item.sub}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Cuentos Submenu */}
            {view.area === 'cuentos' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {INTERACTIVE_STORIES.map((story) => (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => {
                      setActiveWorldId(story.worldId);
                      launchPlayView(
                        {
                          screen: 'play',
                          area: 'cuentos',
                          skillId: 'read_stories',
                          title: story.title,
                          gameFamily: 'story',
                          storyId: story.id,
                        },
                        false,
                      );
                    }}
                    className="lea-btn-tactile lea-card flex flex-col items-center p-6 text-center"
                  >
                    <div className="mb-3 flex h-24 w-24 items-center justify-center rounded-3xl bg-purple-50 p-2">
                      <EduIllustration artKey={story.coverArt} size={78} />
                    </div>
                    <span className="text-xl font-bold text-slate-800">{story.title}</span>
                    <span className="mt-1 text-sm font-semibold text-slate-500">{story.subtitle}</span>
                    <span className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-purple-600 px-4 py-1.5 text-sm font-bold text-white">
                      <BookOpen className="h-4 w-4" />
                      Leer y escuchar
                    </span>
                  </button>
                ))}
              </div>
            )}
          </>
        )}

        {/* ==================== ACTIVE GAME PLAY ==================== */}
        {view.screen === 'play' && (
          <div className="flex flex-1 flex-col">
            <ChildTopBar
              title={view.title}
              worldId={activeWorldId}
              onHome={goHome}
              onReplayAudio={() => audioEngine.replayPrompt()}
              showHintBtn={view.gameFamily === 'math' || (view.gameFamily === 'literacy' && view.literacyKind !== 'abcExplore')}
              onHint={() => {
                audioEngine.playSfx('sparkle');
                setHintSignal((h) => h + 1);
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
            />

            <main className="flex-1 pb-6">
              {view.gameFamily === 'math' && view.mathKind && (
                <NumbersAndMathGames
                  kind={view.mathKind}
                  roundNumber={round}
                  difficulty={currentDifficulty}
                  worldId={activeWorldId}
                  hintSignal={hintSignal}
                  onPromptChange={setPromptText}
                  onCompanionMood={setCompanionMood}
                  onRoundComplete={handleRoundComplete}
                  onAttemptLog={(ok, itemId, confused, assisted) =>
                    handleAttemptLog(view.area, view.skillId, ok, itemId, confused, assisted)
                  }
                />
              )}

              {view.gameFamily === 'literacy' && view.literacyKind && (
                <LiteracyGames
                  kind={view.literacyKind}
                  monoMode={view.monoMode}
                  roundNumber={round}
                  difficulty={currentDifficulty}
                  hintSignal={hintSignal}
                  onPromptChange={setPromptText}
                  onCompanionMood={setCompanionMood}
                  onRoundComplete={handleRoundComplete}
                  onAttemptLog={(ok, itemId, confused, assisted) =>
                    handleAttemptLog(view.area, view.skillId, ok, itemId, confused, assisted)
                  }
                />
              )}

              {view.gameFamily === 'writing' && view.writingCategory && (
                <WritingTraceGame
                  category={view.writingCategory}
                  roundNumber={round}
                  difficulty={currentDifficulty}
                  onPromptChange={setPromptText}
                  onCompanionMood={setCompanionMood}
                  onRoundComplete={handleRoundComplete}
                  onAttemptLog={(ok, itemId, confused, assisted) =>
                    handleAttemptLog(view.area, view.skillId, ok, itemId, confused, assisted)
                  }
                />
              )}

              {view.gameFamily === 'memory' && view.memoryVariant && (
                <MemoryMatchGame
                  variant={view.memoryVariant}
                  difficulty={currentDifficulty}
                  worldId={activeWorldId}
                  onPromptChange={setPromptText}
                  onCompanionMood={setCompanionMood}
                  onGameComplete={(stars, accuracy) => finishSession(view, stars, accuracy, 1)}
                />
              )}

              {view.gameFamily === 'puzzle' && (
                <PuzzleGame
                  difficulty={view.puzzleDifficultyOverride ?? currentDifficulty}
                  worldId={activeWorldId}
                  onPromptChange={setPromptText}
                  onCompanionMood={setCompanionMood}
                  onGameComplete={(stars, accuracy) => finishSession(view, stars, accuracy, 1)}
                />
              )}

              {view.gameFamily === 'logic' && (
                <LogicPatternGame
                  roundNumber={round}
                  difficulty={currentDifficulty}
                  worldId={activeWorldId}
                  onPromptChange={setPromptText}
                  onCompanionMood={setCompanionMood}
                  onRoundComplete={handleRoundComplete}
                  onAttemptLog={(ok, itemId, confused, assisted) =>
                    handleAttemptLog(view.area, view.skillId, ok, itemId, confused, assisted)
                  }
                />
              )}

              {view.gameFamily === 'story' && view.storyId && (
                <InteractiveStoryGame
                  storyId={view.storyId}
                  onPromptChange={setPromptText}
                  onCompanionMood={setCompanionMood}
                  onStoryComplete={(stars) => finishSession(view, stars, 100, 1)}
                />
              )}
            </main>
          </div>
        )}

        {/* ==================== SESSION CELEBRATION ==================== */}
        {view.screen === 'result' && (
          <SessionResultCard
            stars={view.stars}
            worldId={activeWorldId}
            companionId={activeProfile.companionId}
            accessoryId={activeProfile.accessoryId}
            showCompanion={activeProfile.accessibility.showCompanion}
            subtitle={view.subtitle}
            reducedMotion={activeProfile.accessibility.reducedMotion}
            onPlayAgain={() => launchPlayView(view.lastPlayView, true)}
            onHome={goHome}
          />
        )}
      </div>

      {showAdultGate && (
        <AdultGateModal
          onUnlock={() => {
            setShowAdultGate(false);
            audioEngine.stopAll();
            setView({ screen: 'parent' });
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
