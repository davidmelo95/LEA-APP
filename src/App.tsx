import { getLearningAids,canRequestAid } from './engine/learningAids';
import { finishRewardProgress, grantSessionReward, normalizeRewardProgress, isLearningRewardArea, learningCredit, starBalance } from './data/motivation';
import { normalizePet, canEquipOutfit } from './data/pets';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Map as MapIcon } from 'lucide-react';
import {
  BottomNavIcon,
  CategoryArtIcon,
  CategoryArtKind,
  HOME_CATEGORIES,
  ListenSpeakerIcon,
  PlayTriangleIcon,
  StarGlyphIcon,
} from './art/CategoryIcons';
import { creativeSentencePool } from './components/SentenceComposer';
import { ADVANCED_MATH_RANGES, advancedMathStatus } from './engine/advancedMath';
import { getGuidedSentences, SYLLABLE_FAMILIES } from './data/curriculum';
import { LeaLogo } from './art/LeaLogo';
import { ThematicCompanion } from './art/ThematicCompanion';
import { StudyHub,StudyBookIcon } from './components/StudyHub';
import {STUDY_GROUPS,getStudyTopic,nextStudyStep,recordTopicSession,getTopicStatus,type StudyTopic} from './engine/topicStudy';
import { ActivityCard } from './components/ActivityCard';
import { WorldStage } from './components/WorldStage';
import {
  ChildTopBar,
  ExitConfirmModal,
  InstructionBanner,
  SessionResultCard,
} from './components/GameHud';
import { RewardsAlbum, ALBUM_LABELS } from './components/RewardsAlbum';
import { MonoLaunchSelection, MonoSelectorHub } from './components/MonoSelectorHub';
import { AdventureMap } from './components/AdventureMap';
import { AdultGateModal, ParentPanel } from './components/ParentPanel';
import { useCloudBackup } from './cloud/useCloudBackup';
import { OnboardingWizard } from './components/OnboardingWizard';
import { MathGameKind, NumbersAndMathGames, RoundOutcome } from './games/NumbersAndMathGames';
import { LiteracyGameKind, LiteracyGames } from './games/LiteracyGames';
import { WritingTraceGame } from './games/WritingTraceGame';
import { WritingWordsGame } from './games/WritingWordsGame';
import { TWO_DIGIT_GUIDES } from './data/strokes';
import { nextWritingMode, type WritingMode } from './data/writingPractice';
import { MemoryMatchGame, PuzzleGame } from './games/MemoryAndPuzzleGames';
import { InteractiveStoryGame, LogicPatternGame } from './games/LogicAndStoriesGames';
import { OfflineIndicator } from './pwa/OfflineIndicator';
import { audioEngine, buildStarRewardAnnouncement } from './audio/audioEngine';
import { musicEngine } from './audio/musicEngine';
import { VOICE_PACK_LIST } from './audio/voiceCatalog';
import {
  AdventureLevel,
  ALL_AREAS,
  didMasterLevel,
  isCompletionBasedArea,
  getReadingPrerequisite,
  getGuidedRecommendation,
  LevelParams,
} from './data/levels';
import { INTERACTIVE_STORIES } from './data/stories';
import { TraceCategory } from './data/strokes';
import { ALL_WORLD_IDS, WORLDS } from './data/worlds';
import {
  applySessionOutcomeToSkill,
  computeSessionStars,
  createInitialItemMastery,
  createInitialSkillProgress,
  evaluateLevelContentEvidence,
  getAdaptiveReviewItems,
  inferEvidenceDimensions,
  inferItemCategory,
  masteryEvidenceId,
  recordAttemptOnDimensions,
  recordAttemptOnItem,
  recordAttemptOnSkill,
  resolveEffectiveDifficulty,
} from './engine/adaptive';
import { selectNextWorld, getEligibleWorlds } from './engine/worldRotation';
import { WorldPreferences } from './components/WorldPreferences';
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
  HomeCategoryId,
  LeaDatabase,
  LogicKind,
  MemoryVariant,
  Profile,
  WorldId,
  WorldRewardItem,
} from './types/lea';

interface ActivePlayMeta {
  studyTopicId?:string;
  studyStepId?:string;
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
  returnToLevelId?: string;
  levelParams?: LevelParams;
  levelDifficultyOverride?: ConcreteDifficulty;
}

interface SessionResultState {
  area: AreaId;
  stars: 1 | 2 | 3;
  subtitle: string;
  unlockedReward: WorldRewardItem | null;
  isNewReward: boolean;
  grantedReward: import('./types/lea').GrantedCollectibleRecord | null;
  shortSessionProgress?: 0 | 1;
  lastMeta: ActivePlayMeta;
  continuation: PostSessionAction;
  creditedStars?: number;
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

    case 'writeText':
      return { ...base, gameFamily:'writing',skillId:'write_text_'+(level.params.writingMode??'word') };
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
  if (action.mechanic === 'writeText') { return {...base,gameFamily:'writing',skillId:'write_text_word',levelParams:{writingMode:'word',targetItemIds:[]}}; }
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

function getQueryOverride(): { skipOnboarding: boolean; worldId?: WorldId } {
  if (typeof window === 'undefined') return { skipOnboarding: false };
  const params = new URLSearchParams(window.location.search);
  const skipOnboarding = params.get('autostart') === '1' || params.get('skipOnboarding') === '1';
  const rawWorld = params.get('world') as WorldId | null;
  const worldId = rawWorld && ALL_WORLD_IDS.includes(rawWorld) ? rawWorld : undefined;
  return { skipOnboarding, worldId };
}

function InitialVoiceOffer({onClose}:{onClose:()=>void}){
 const [busy,setBusy]=useState(false),[status,setStatus]=useState(''),[selected,setSelected]=useState<string[]>(VOICE_PACK_LIST.map(p=>p.id));
 const abort=useRef<AbortController|null>(null);
 useEffect(()=>()=>abort.current?.abort(),[]);
 const download=async()=>{const ctrl=new AbortController();abort.current=ctrl;setBusy(true);let complete=true;try{for(const pack of VOICE_PACK_LIST.filter(p=>selected.includes(p.id))){if(ctrl.signal.aborted){complete=false;break;}const r=await audioEngine.downloadVoicePackOffline(pack.id,(n,total)=>setStatus(pack.shortLabel+': '+n+'/'+total),ctrl.signal);if(r.aborted||r.failed||r.cached!==r.total||r.quotaExceeded)complete=false;}if(complete){setStatus('¡Voces listas para jugar sin internet!');onClose();}else setStatus('Descarga incompleta. Puedes continuar después desde Zona de Padres.');}catch{setStatus('No se pudo completar la descarga. Inténtalo después desde Zona de Padres.');}finally{setBusy(false)}};
 return <div className="lea-voice-offer" role="dialog" aria-modal="true" aria-label="Descargar voces"><section><h2 className="text-xl font-black">¿Descargamos las voces de LEA?</h2><p className="text-sm mt-2">Así podrás escuchar las instrucciones aunque no tengas internet. Puedes elegir una o ambas voces.</p><div className="my-3 flex flex-wrap gap-3">{VOICE_PACK_LIST.map(p=><label key={p.id} className="flex items-center gap-2"><input type="checkbox" checked={selected.includes(p.id)} disabled={busy} onChange={e=>setSelected(old=>e.target.checked?[...old,p.id]:old.filter(id=>id!==p.id))}/>{p.shortLabel} (~{p.approxSizeMb} MB)</label>)}</div>{status&&<p role="status" className="text-sm mb-2">{status}</p>}<div className="flex flex-wrap gap-2"><button type="button" disabled={busy||!selected.length} onClick={()=>void download()}>Descargar voces</button><button type="button" onClick={()=>{abort.current?.abort();onClose()}}>{busy?'Cancelar y jugar':'Ahora no'}</button></div></section></div>
}
export function App() {
  const [db, setDb] = useState<LeaDatabase>(() => createInitialDatabase(null));
  const [loaded, setLoaded] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [showAdultGate, setShowAdultGate] = useState(false);
  const ambientPetRef=useRef<HTMLDivElement>(null);
  const [offerVoices,setOfferVoices]=useState(false);
  const voiceOfferChecked=useRef(false);
  const [activeWorldId, setActiveWorldId] = useState<WorldId>('hadas');
  const manualWorldSettingsRef=useRef(false);
  const [previewWorldId, setPreviewWorldId] = useState<WorldId | null>(null);
  const [showWorldPreview, setShowWorldPreview] = useState(false);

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
  const finishedSessionRef=useRef<number|null>(null);
  const acceptedRoundRef=useRef(0);
  const saveRequestRef=useRef(0);
  const hasActiveProgressRef = useRef<boolean>(false);
  const dbRef = useRef(db);
  dbRef.current = db;

  const router = useLeaRouter({
    initialView: { kind: 'home' },
    dismissOverlay:()=>{
      if(pendingExitTarget){setPendingExitTarget(null);return true;}
      if(showAdultGate){setShowAdultGate(false);return true;}
      if(showWorldPreview){setShowWorldPreview(false);return true;}
      if(sessionResult){setSessionResult(null);hasActiveProgressRef.current=false;}
      return false;
    },
    shouldConfirmExit: () => !sessionResult,
    onRequestExitConfirm: (target) => {
      audioEngine.playSequence([{ text: '¿Quieres salir del juego o seguimos jugando?' }]);
      setPendingExitTarget(target);
    },
  });

  const activeProfile: Profile = useMemo(() => {
    return db.profiles.find((p) => p.id === db.activeProfileId) ?? db.profiles[0];
  }, [db]);

  const greetedProfileRef = useRef<string | null>(null);
  const totalStars = useMemo(() => {
    return activeProfile.totalStarsEarned ?? 0;
  }, [activeProfile]);

  const lastSession=activeProfile.sessions?.[activeProfile.sessions.length-1];
  const lastMonoMode=lastSession?.area==='mono'&&!lastSession.levelId&&!lastSession.studyTopicId?lastSession.monoMode:undefined;
  const resumeMono=lastMonoMode && (lastMonoMode.type==='family'&&Boolean(SYLLABLE_FAMILIES[lastMonoMode.value??'']) || lastMonoMode.type==='single'&&Object.values(SYLLABLE_FAMILIES).some(f=>f.some(s=>s.syllable===lastMonoMode.value)));
  const recommendedPlan=useMemo(()=>getGuidedRecommendation(activeProfile),[activeProfile]);
  const recommendedLevel=recommendedPlan.level;

  useEffect(()=>{if(!loaded||router.view.kind!=='home'||voiceOfferChecked.current||getQueryOverride().skipOnboarding)return;voiceOfferChecked.current=true;try{if(localStorage.getItem('lea_voice_offer_v1'))return;localStorage.setItem('lea_voice_offer_v1','shown');}catch{}void audioEngine.getAllOfflineVoiceCounts().then(counts=>{if(VOICE_PACK_LIST.some(p=>counts[p.id]<p.recordedClipsCount))setOfferVoices(true)}).catch(()=>setOfferVoices(true));},[loaded,router.view.kind]);
  // Attempt audio automatically, then retry after a genuine user gesture (Android autoplay policy).
  useEffect(() => {
    if (!loaded || router.view.kind !== 'home') return;
    const greeting = {clipFile:'hello.mp3',text:'¡Hola! Elige un juego para aprender y divertirte.'};
    if (greetedProfileRef.current !== activeProfile.id) {
      greetedProfileRef.current = activeProfile.id;
      musicEngine.unlockAndStart();
      void audioEngine.playSequence([greeting]);
    }
    const retry = () => {
      musicEngine.unlockAndStart();
      if(audioEngine.wasAutoplayBlocked()) void audioEngine.playSequence([greeting]);
    };
    window.addEventListener('pointerup',retry,{passive:true});
    window.addEventListener('keydown',retry);
    return () => {
      window.removeEventListener('pointerup',retry);
      window.removeEventListener('keydown',retry);
    };
  }, [loaded, router.view.kind, activeProfile.id]);

  // Pick a clear foreground patch in each actual rendered SVG world, rather than
  // using one fixed corner for all 32 compositions. Avoid named actors and props.
  useEffect(()=>{
    if(router.view.kind!=='play'||!activeProfile.accessibility.showCompanion)return;
    let frame=0;
    const place=()=>{const pet=ambientPetRef.current,stage=pet?.parentElement;if(!pet||!stage)return;const bounds=stage.getBoundingClientRect(),scene=stage.parentElement?.querySelector('[data-scene-world]');if(!scene)return;
      if(bounds.height<380){pet.style.visibility='hidden';return;}
      const obstacles=Array.from(scene.querySelectorAll('[data-organic-touch],[data-landscape-prop],[data-organic-anchor]:not([data-organic-anchor="terrain"]) > g')).map(el=>el.getBoundingClientRect()).filter(b=>b.width>8&&b.height>8&&b.width<bounds.width*.65&&b.height<bounds.height*.9);
      const w=Math.min(108,Math.max(48,bounds.width*.09)),pad=8;
      pet.style.width=w+'px';
      const realH=Math.max(w*1.18,pet.getBoundingClientRect().height||w*1.35);
      const preferred=activeWorldId==='deseos'?[.43,.48,.35,.55,.08,.83]:[.035,.86,.15,.73,.30,.60,.46];
      const candidates=preferred.flatMap(x=>[.02,.09,.17].map(bottom=>({x:Math.min(bounds.width-w-pad,Math.max(pad,bounds.width*x)),y:Math.min(bounds.height-realH-pad,Math.max(pad,bounds.height-realH-bounds.height*bottom))})));
      const overlap=(x:number,y:number,b:DOMRect)=>Math.max(0,Math.min(bounds.left+x+w+pad,b.right)-Math.max(bounds.left+x-pad,b.left))*Math.max(0,Math.min(bounds.top+y+realH+pad,b.bottom)-Math.max(bounds.top+y-pad,b.top));
      const best=candidates.map((p,i)=>({...p,score:obstacles.reduce((sum,b)=>sum+overlap(p.x,p.y,b),0)+i*.01})).sort((a,b)=>a.score-b.score)[0];
      if(!best){pet.style.visibility='hidden';return;}
      pet.style.left=best.x+'px';pet.style.bottom='auto';pet.style.top=best.y+'px';
      pet.style.visibility=(best.y<pad||best.y+realH>bounds.height-2||best.score>w*realH*.18)?'hidden':'visible';
    };
    const schedule=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(place)};
    schedule();window.addEventListener('resize',schedule);const observer=new ResizeObserver(schedule);if(ambientPetRef.current?.parentElement)observer.observe(ambientPetRef.current.parentElement);
    return()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',schedule);observer.disconnect()};
  },[router.view.kind,activeWorldId,activeProfile.accessibility.showCompanion,activeProfile.companionId]);
  // Installed WebAPKs and browsers differ: restore immersive mode on the first
  // genuine gesture if the manifest has not already made the window fullscreen.
  useEffect(()=>{
    const installed=window.matchMedia('(display-mode: standalone)').matches||window.matchMedia('(display-mode: fullscreen)').matches;
    if(!installed||!document.documentElement.requestFullscreen)return;
    const enter=(event:PointerEvent)=>{if((event.target as HTMLElement)?.closest?.('input,textarea,select,[role="dialog"]'))return;if(!document.fullscreenElement&&!window.matchMedia('(display-mode: fullscreen)').matches)void document.documentElement.requestFullscreen().catch(()=>{});window.removeEventListener('pointerup',enter);};
    window.addEventListener('pointerup',enter);
    return()=>window.removeEventListener('pointerup',enter);
  },[]);
  // Retry Web Audio and HTMLAudioElement on all screens after a gesture; some mobile browsers suspend or re-lock them on resume.
  useEffect(() => {
    const unlock = () => {
      musicEngine.unlockAndStart();
      audioEngine.unlock();
      if (router.getCurrentView().kind === 'play' && audioEngine.consumeAutoplayRetry()) {
        void audioEngine.replayPrompt();
      }
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('pointerup', unlock, { passive: true });
    window.addEventListener('keydown', unlock);
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('pointerup', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [router]);

  // Load persisted database, request persistent storage, clean legacy caches, and open OnboardingWizard if new profile
  useEffect(() => {
    let mounted = true;
    const query = getQueryOverride();
    requestPersistentStorage().catch(() => {});
    audioEngine.cleanupLegacyAudioCaches().catch(() => {});

    loadDatabase().then((loadedDb) => {
      if (!mounted) return;
      dbRef.current=loadedDb;
      setDb(loadedDb);
      const prof =
        loadedDb.profiles.find((p) => p.id === loadedDb.activeProfileId) ?? loadedDb.profiles[0];
      audioEngine.configure(prof.audio);
      if (query.worldId) {
        setActiveWorldId(query.worldId);
      } else {
        const initialPick = selectNextWorld(prof.worldRotation);
        setActiveWorldId(initialPick.nextWorldId);
      }
      setLoaded(true);

      if (!prof.onboardingCompleted && !query.skipOnboarding) {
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

  // Keep gentle local ambient music aligned to current screen & world (constant across rounds 1..6!)
  useEffect(() => {
    musicEngine.setVolume(router.view.kind === 'parent' ? 0 : activeProfile.audio.musicVolume);
    if (sessionResult) {
      musicEngine.setTheme('result',activeWorldId);
    } else if (router.view.kind === 'play') {
      musicEngine.setTheme(WORLDS[activeWorldId]?.musicTheme ?? 'fairy',activeWorldId);
    } else if (router.view.kind !== 'parent') {
      musicEngine.setTheme(WORLDS[activeWorldId]?.musicTheme ?? 'fairy',activeWorldId);
    }
  }, [activeProfile.audio.musicVolume, activeWorldId, router.view.kind, sessionResult, previewWorldId]);

  const persistDb = useCallback((nextDb: LeaDatabase) => {
    const request=++saveRequestRef.current;
    const stamped: LeaDatabase = { ...nextDb, updatedAt: Math.max(Date.now(),(dbRef.current.updatedAt??0)+1) };
    dbRef.current = stamped;
    setDb(stamped);
    saveDatabase(stamped)
      .then(result => {if(request===saveRequestRef.current)setSaveError(result.ok?null:result.error??'No se pudo guardar el progreso.');})
      .catch((err) => {
        if(request!==saveRequestRef.current)return;
        setSaveError(
          err instanceof Error
            ? err.message
            : 'No se pudo guardar en la memoria del dispositivo. Revisa el espacio disponible.',
        );
      });
  }, []);

  const applyCloudRemote=useCallback(async(incoming:LeaDatabase,expected:LeaDatabase):Promise<LeaDatabase|null>=>{
    const view=router.getCurrentView().kind;
    if((view!=='home'&&view!=='parent')||dbRef.current!==expected)return null;
    const request=++saveRequestRef.current;
    const stamped={...incoming,updatedAt:Math.max(Date.now(),(expected.updatedAt??0)+1,incoming.updatedAt??0)};
    // Update synchronously before any game can start with the old profile.
    dbRef.current=stamped;setDb(stamped);
    setPreviewWorldId(null);audioEngine.stopAll();
    const prof=stamped.profiles.find(p=>p.id===stamped.activeProfileId)??stamped.profiles[0];
    setActiveWorldId(selectNextWorld(prof.worldRotation).nextWorldId);
    const result=await saveDatabase(stamped);
    if(request===saveRequestRef.current)setSaveError(result.ok?null:result.error??'No se pudo guardar el progreso recuperado.');
    if(!result.ok)throw new Error(result.error??'No se pudo guardar el progreso recuperado.');
    return stamped;
  },[router.getCurrentView]);
  const cloudBackup=useCloudBackup(db,loaded,router.view.kind==='parent',(router.view.kind==='home'||router.view.kind==='parent')&&!sessionResult,applyCloudRemote);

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

  const initialPromptForPlayMeta = (meta: ActivePlayMeta): string => {
    if (meta.gameFamily === 'writing' && meta.levelParams?.writingMode) {
      if (meta.levelParams.writingMode === 'word') return 'Escucha y escribe la palabra.';
      if (meta.levelParams.writingMode === 'blank') return 'Completa los espacios de la oración.';
      return 'Escucha y escribe toda la oración.';
    }
    return '';
  };

  const launchPlayMeta = useCallback(
    (meta: ActivePlayMeta, shouldRotate = true) => {
      audioEngine.stopAll();
      const query = getQueryOverride();
      // Keep world fixed during the entire session (rounds 1..6); only rotate when starting a new session
      if (previewWorldId) {
        setActiveWorldId(previewWorldId);
        setPreviewWorldId(null);
      } else if (shouldRotate && (!query.worldId||manualWorldSettingsRef.current)) {
        rotateWorld();
      }
      setSessionResult(null);
      setActivePlayMeta(meta);
      setRound(1);
      setSessionOutcomes([]);
      setHintSignal(0);
      setCompanionMood('idle');
      setPromptText(initialPromptForPlayMeta(meta));
      hasActiveProgressRef.current = false;
      sessionStartRef.current = Date.now();
      sessionKeyRef.current += 1;
      finishedSessionRef.current=null;
      acceptedRoundRef.current=0;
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
      },{replace:router.view.kind==='play'});
    },
    [rotateWorld, router, previewWorldId],
  );

  const launchWriting=(mode:WritingMode)=>launchPlayMeta({area:'escritura',skillId:'write_text_'+mode,title:mode==='word'?'Escribe palabras':mode==='blank'?'Completa la oración':'Escribe oraciones',gameFamily:'writing',primaryMechanic:'writeText',levelParams:{writingMode:mode,targetItemIds:[]}});
  const launchTwoDigits=()=>launchPlayMeta({area:'escritura',skillId:'write_trace',title:'Números de dos cifras · 10 al 99',gameFamily:'writing',primaryMechanic:'trace',writingCategory:'numeros',levelDifficultyOverride:Math.max(2,resolveEffectiveDifficulty(activeProfile,'escritura','write_trace')) as ConcreteDifficulty,levelParams:{targetItemIds:TWO_DIGIT_GUIDES.filter(g=>g.difficulty<=Math.max(2,resolveEffectiveDifficulty(activeProfile,'escritura','write_trace'))).map(g=>g.id),writingCategory:'numeros'}});
  const launchStudyTopic = (topic:StudyTopic) => {
    const step=nextStudyStep(topic,activeProfile);
    const meta=buildPlayMetaFromLevel(step.level);
    launchPlayMeta({...meta,levelId:undefined,title:topic.title+' · '+step.label,studyTopicId:topic.id,studyStepId:step.id});
  };

  const launchLevel = useCallback(
    (level: AdventureLevel, returnToLevelId?: string) => {
      const prerequisite=getReadingPrerequisite(level,activeProfile);
      if(prerequisite){launchPlayMeta({...buildPlayMetaFromLevel(prerequisite),returnToLevelId:level.id});return;}
      const meta = {...buildPlayMetaFromLevel(level),returnToLevelId};
      if (meta.gameFamily === 'story' && meta.storyId) {
        const story = INTERACTIVE_STORIES.find((s) => s.id === meta.storyId);
        if (story && activeProfile.worldRotation.autoRotate && getEligibleWorlds(activeProfile.worldRotation).includes(story.worldId)) {
          setActiveWorldId(story.worldId);
          launchPlayMeta(meta, false);
          return;
        }
      }
      launchPlayMeta(meta, true);
    },
    [launchPlayMeta, activeProfile],
  );

  const launchAdaptiveReview = useCallback(() => {
    const reviewItems = getAdaptiveReviewItems(activeProfile).filter(item=>['mono','abc','silabas','sumas','restas','numeros'].includes(item.area));
    if (reviewItems.length === 0) {
      launchLevel(recommendedLevel,recommendedPlan.returnToLevelId);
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
  }, [activeProfile, launchLevel, launchPlayMeta, recommendedLevel, recommendedPlan.returnToLevelId]);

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

  const openCategoryMenu = useCallback(
    (category: HomeCategoryId) => {
      audioEngine.playSfx('pop');
      const spoken: Record<HomeCategoryId, string> = {
        reading: 'Lectura. Elige tu aventura de letras, sílabas o cuentos.',
        writing: 'Escritura. Elige qué quieres trazar hoy.',
        math: 'Matemáticas. Elige números, sumas o restas.',
        games: 'Juegos. Elige memorama, rompecabezas o lógica.',
      };
      audioEngine.playSequence([{ text: spoken[category] }]);
      router.navigate({ kind: 'categoryMenu', category });
    },
    [router],
  );

  const renderedSessionKey=router.view.kind==='play'?router.view.sessionKey:-1;
  const canAcceptGameEvent=useCallback(()=>{
    const current=router.getCurrentView();
    return current.kind==='play'&&current.sessionKey===renderedSessionKey&&sessionKeyRef.current===renderedSessionKey&&finishedSessionRef.current!==renderedSessionKey;
  },[router.getCurrentView,renderedSessionKey]);

  const finishSession = useCallback(
    (meta: ActivePlayMeta, stars: 1 | 2 | 3, autonomousAccuracy: number, totalItems: number, practiceExampleIds: string[] = []) => {
      if(!canAcceptGameEvent())return;
      finishedSessionRef.current=renderedSessionKey;
      const now = Date.now();
      const durationSec = Math.max(5, Math.round((now - sessionStartRef.current) / 1000));
      const worldUsed = activeWorldId;
      hasActiveProgressRef.current = false;

      const boardCompleted=isCompletionBasedArea(meta.area)&&totalItems>0;
      const mastered = boardCompleted||didMasterLevel(autonomousAccuracy);

      const beforeProfile = dbRef.current.profiles.find((p) => p.id === dbRef.current.activeProfileId) ?? activeProfile;
      const learningReward = isLearningRewardArea(meta.area) && totalItems > 0;
      const credit=learningCredit(beforeProfile,{area:meta.area,totalItems,autonomousAccuracy,timestamp:now,levelId:meta.levelId,studyTopicId:meta.studyTopicId,studyStepId:meta.studyStepId,gameType:meta.primaryMechanic+(meta.levelParams?.writingMode?':'+meta.levelParams.writingMode:meta.writingCategory?':'+meta.writingCategory+(meta.levelParams?.targetItemIds.some(id=>/^num_[1-9][0-9]$/.test(id))?':two':''):''),monoMode:meta.area==='mono'?meta.monoMode:undefined,mathChallenge:meta.levelParams?.mathMin&&meta.levelParams.mathMax?{min:meta.levelParams.mathMin,max:meta.levelParams.mathMax}:undefined,assessment:!meta.levelParams?.phraseCompose});
      const sessionId = `sess_${now}_${renderedSessionKey}`;

      let updatedProfileSnapshot: Profile = beforeProfile;
      let grantedReward: import('./types/lea').GrantedCollectibleRecord | null = null;
      let unlockedWorldReward: WorldRewardItem | null = null;
      let shortSessionProgress: 0 | 1 = beforeProfile.rewardProgress?.dispenser?.shortSessionProgress ?? 0;
      updateActiveProfile((p) => {
        const currentSkill =
          p.skills[meta.skillId] ?? createInitialSkillProgress(meta.skillId, meta.area, now);

        let contentEvidenceReady = true;
        if (meta.levelParams?.targetItemIds?.length && ['mono','numeros','sumas','restas','abc','silabas','escritura'].includes(meta.area)) {
          const ids=meta.levelParams.targetItemIds.map(id=>meta.area==='escritura'&&id.startsWith('num_')?'trace_'+id:id);
          const ev = evaluateLevelContentEvidence(ids, p.itemMastery ?? {}, meta.area);
          contentEvidenceReady = ev.ready;
        }

        const sessionSkill = meta.levelParams?.phraseCompose ? currentSkill : applySessionOutcomeToSkill(
          currentSkill,
          autonomousAccuracy,
          now,
          contentEvidenceReady,
        ).updated;

        // A narrow study topic contributes real mastery and session evidence, but cannot
        // on its own promote/demote the entire broad skill difficulty.
        const updatedSkill=meta.studyTopicId?{...sessionSkill,level:currentSkill.level}:sessionSkill;

        const nextAreaStars = {
          ...p.areaStars,
          [meta.area]: Math.max(p.areaStars[meta.area] || 0, stars),
        };

        const prevCompleted = p.completedLevels ?? [];
        const nextCompletedLevels =
          meta.levelId && mastered && (!['mono','numeros','sumas','restas','abc','silabas'].includes(meta.area) || contentEvidenceReady) && !prevCompleted.includes(meta.levelId)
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
            id: sessionId,
            timestamp: now,
            area: meta.area,
            studyTopicId:meta.studyTopicId,
            studyStepId:meta.studyStepId,
            gameType: meta.levelParams?.phraseCompose?'sentenceCompose':meta.levelParams?.writingMode?'writeText:'+meta.levelParams.writingMode:meta.writingCategory?'trace:'+meta.writingCategory+(meta.levelParams?.targetItemIds?.some(id=>/^num_[1-9][0-9]$/.test(id))?':two':''):meta.primaryMechanic,
            assessment:!meta.levelParams?.phraseCompose,
            practiceExampleIds:practiceExampleIds.length?Array.from(new Set(practiceExampleIds)).slice(0,40):undefined,
            monoMode: meta.area==='mono'?meta.monoMode:undefined,
            returnToLevelId:meta.returnToLevelId,
            mathChallenge:!meta.studyTopicId&&meta.levelParams?.mathMin&&meta.levelParams.mathMax?{min:meta.levelParams.mathMin,max:meta.levelParams.mathMax}:undefined,
            levelId: meta.levelId,
            worldId: worldUsed,
            stars,
            autonomousAccuracy,
            totalItems,
            durationSec,
          },
        ].slice(-80);

        const nextTotalStarsEarned = (p.totalStarsEarned ?? 0) + (learningReward ? Math.floor(stars*credit.units/4) : 0);

        const advancedMathSuccesses={...(p.advancedMathSuccesses??{})};
        if(!meta.studyTopicId&&meta.levelParams?.mathMin&&meta.levelParams.mathMax&&autonomousAccuracy>=85){const key=meta.area+'_'+meta.levelParams.mathMax;const previous=(p.sessions??[]).filter(s=>s.area===meta.area&&s.mathChallenge?.max===meta.levelParams?.mathMax&&s.autonomousAccuracy>=85).length;advancedMathSuccesses[key]=Math.max(advancedMathSuccesses[key]??0,previous)+1;}
        const nextProfile: Profile = {
          ...p,
          advancedMathSuccesses,
          topicStudy:meta.studyTopicId&&meta.studyStepId?{...p.topicStudy,[meta.studyTopicId]:recordTopicSession(p.topicStudy?.[meta.studyTopicId],meta.studyStepId,boardCompleted?100:autonomousAccuracy,now)}:p.topicStudy,
          skills: { ...p.skills, [meta.skillId]: updatedSkill },
          areaStars: nextAreaStars,
          completedLevels: nextCompletedLevels,
          practicedLevels: nextPracticedLevels,
          levelBestAccuracy: nextLevelBestAccuracy,
          levelStars: nextLevelStars,
          totalStarsEarned: nextTotalStarsEarned,
          sessions: nextSessions,
          updatedAt: now,
        };
        const beforeSnap = normalizeRewardProgress(p);
        nextProfile.rewardProgress = finishRewardProgress(
          { ...p, rewardProgress: beforeSnap },
          nextProfile,
          meta.area,
          meta.storyId,
          learningReward ? worldUsed : undefined,
          credit,
        );
        const dispensed = grantSessionReward(p, nextProfile, {
          sessionId,
          area: meta.area,
          worldId: worldUsed,
          totalItems,
          now,
        });
        grantedReward = dispensed.granted;
        unlockedWorldReward = dispensed.unlockedWorldReward;
        shortSessionProgress = dispensed.shortSessionProgress;
        updatedProfileSnapshot = dispensed.profile;
        return dispensed.profile;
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
          returnToLevelId:meta.returnToLevelId,
          fixedMechanic:(meta.levelParams?.mathMax??0)>20,
          difficulty: effDiff,
        },
        updatedProfileSnapshot,
        { autonomousAccuracy, stars },
      );

      // Exact star & reward Spanish narration (Spec §17 + Anexo AE)
      const announcement = buildStarRewardAnnouncement(
        stars,
        unlockedWorldReward,
        Boolean(unlockedWorldReward),
        Boolean(grantedReward && !unlockedWorldReward),
      );
      audioEngine.playSfx('fanfare');
      audioEngine.playSequence(announcement.items);

      const statusNote =
        meta.levelParams?.phraseCompose?'¡Creaste tus propias oraciones!':meta.levelId && !updatedProfileSnapshot.completedLevels?.includes(meta.levelId)
          ? `¡Muy bien practicado! (${autonomousAccuracy}% — sigamos practicando para dominar este nivel)`
          : `${meta.title} · ${WORLDS[worldUsed].name}`;

      setSessionResult({
        area: meta.area,
        stars,
        subtitle: statusNote,
        unlockedReward: unlockedWorldReward,
        isNewReward: Boolean(unlockedWorldReward),
        grantedReward,
        shortSessionProgress,
        lastMeta: meta,
        continuation,
        creditedStars:Math.max(0,(updatedProfileSnapshot.totalStarsEarned??0)-(beforeProfile.totalStarsEarned??0)),
      });
    },
    [activeProfile, activeWorldId, updateActiveProfile, canAcceptGameEvent, renderedSessionKey],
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
      meta?: {
        mechanic?: string;
        memoryVariant?: MemoryVariant;
        writingMode?: WritingMode;
        sessionId?: string;
        ambiguous?: boolean;
      },
    ) => {
      if(!canAcceptGameEvent())return;
      hasActiveProgressRef.current = true;
      const now = Date.now();
      const effectiveFirstTry = correct && firstTry && !assisted;
      const dims = inferEvidenceDimensions({
        area,
        mechanic: meta?.mechanic,
        itemId,
        skillId,
        memoryVariant: meta?.memoryVariant,
        writingMode: meta?.writingMode,
      });

      updateActiveProfile((p) => {
        const currentSkill = p.skills[skillId] ?? createInitialSkillProgress(skillId, area, now);
        const updatedSkill = recordAttemptOnSkill(currentSkill, {
          correct,
          firstTry: effectiveFirstTry,
          assisted: Boolean(assisted),
          confusedWith,
          itemId,
          timestamp: now,
          ambiguous: meta?.ambiguous,
        });

        // Number tracing must not teach the recognition engine that a numeral has been identified.
        const evidenceId=masteryEvidenceId(area,itemId);
        const legacy=p.itemMastery?.[itemId];
        const previousItem=p.itemMastery?.[evidenceId]??(legacy?.area===area?{...legacy,itemId:evidenceId,category:inferItemCategory(area,evidenceId)}:undefined);
        const conflicting=p.itemMastery?.[evidenceId];
        const oldId=conflicting&&conflicting.area!==area?masteryEvidenceId(conflicting.area,evidenceId):evidenceId;
        const preservedTrace=conflicting&&oldId!==evidenceId&&!p.itemMastery?.[oldId]?{[oldId]:{...conflicting,itemId:oldId,category:inferItemCategory(conflicting.area,oldId)}}:{};
        const currentItem =
          (previousItem?.area===area?previousItem:undefined) ??
          createInitialItemMastery(evidenceId, inferItemCategory(area, evidenceId), area, skillId, now);
        const updatedItem = recordAttemptOnItem(currentItem, {
          correct,
          firstTry: effectiveFirstTry,
          assisted: Boolean(assisted),
          confusedWith,
          timestamp: now,
          contextKey: `${meta?.mechanic ?? skillId}:${evidenceId}`,
          sessionId: meta?.sessionId,
          ambiguous: meta?.ambiguous,
        });

        const nextDimensions = dims.primary
          ? recordAttemptOnDimensions(p.evidenceByDimension, dims, {
              correct,
              firstTry: effectiveFirstTry,
              assisted: Boolean(assisted),
              timestamp: now,
              ambiguous: meta?.ambiguous,
            })
          : p.evidenceByDimension;

        const nextAttempts = [
          ...p.recentAttempts,
          {
            id: `att_${now}_${Math.random().toString(36).slice(2, 6)}`,
            timestamp: now,
            area,
            skillId,
            itemId,
            ...(dims.primary ? { dimension: dims.primary } : {}),
            evidenceQuality: (meta?.ambiguous ? 'ambiguous_discarded' : 'valid') as 'ambiguous_discarded' | 'valid',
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
          itemMastery: { ...(p.itemMastery ?? {}), ...preservedTrace, [evidenceId]: updatedItem },
          ...(nextDimensions ? { evidenceByDimension: nextDimensions } : {}),
          recentAttempts: nextAttempts,
          updatedAt: now,
        };
      });
    },
    [updateActiveProfile,canAcceptGameEvent],
  );

  const handleRoundComplete = useCallback(
    (outcome: RoundOutcome) => {
      if (!canAcceptGameEvent() || !activePlayMeta || round<=acceptedRoundRef.current) return;
      acceptedRoundRef.current=round;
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
        const stars = activePlayMeta.levelParams?.phraseCompose?3:computeSessionStars(autonomousPct);
        finishSession(activePlayMeta, stars, autonomousPct, nextOutcomes.length,nextOutcomes.flatMap(o=>o.practiceExampleIds??[]));
      } else {
        setHintSignal(0);
        setRound((r) => r + 1);
      }
    },
    [activePlayMeta, activeProfile.sessionLength, finishSession, round, canAcceptGameEvent, sessionOutcomes],
  );

  const totalRoundsForBar =
    router.view.kind === 'play' && activePlayMeta?.gameFamily === 'writing'
      ? Math.min(4, activeProfile.sessionLength)
      : activeProfile.sessionLength;

  const currentDifficulty: ConcreteDifficulty =
    router.view.kind === 'play' && activePlayMeta
      ? activePlayMeta.levelDifficultyOverride ??
        resolveEffectiveDifficulty(activeProfile, activePlayMeta.area, activePlayMeta.skillId)
      : 1;

  const numericParams=activePlayMeta?.area==='numeros'&&!activePlayMeta.levelParams?.numberRange?{...activePlayMeta.levelParams,targetItemIds:activePlayMeta.levelParams?.targetItemIds??[],numberRange:[1,activePlayMeta.primaryMechanic==='count'?(currentDifficulty<=1?5:currentDifficulty<=2?8:10):([5,10,20,50,100][currentDifficulty-1])] as [number,number]}:activePlayMeta?.levelParams;
  const areaSessionIndex = activePlayMeta ? (activeProfile.rewardProgress?.sessionsByArea?.[activePlayMeta.area] ?? 0) : 0;
  const roundPlans = useMemo(() => {
    if (router.view.kind !== 'play' || !activePlayMeta) return [];
    const isFixed =
      Boolean(activePlayMeta.studyTopicId) || Boolean(activeProfile.fixedMechanicMode) || (activePlayMeta.levelParams?.mathMax??0)>20 ||
      (Boolean(activePlayMeta.levelId)&&(['numeros','abc','sumas','restas'].includes(activePlayMeta.area))) ||
      (activePlayMeta.gameFamily==='logic' && activePlayMeta.levelId!=='logica_lv_15') ||
      activePlayMeta.literacyKind === 'abcExplore' ||
      activePlayMeta.gameFamily === 'memory' ||
      activePlayMeta.gameFamily === 'puzzle' ||
      activePlayMeta.gameFamily === 'story' ||
      activePlayMeta.gameFamily === 'writing';
    return planSessionRoundMechanics(activePlayMeta.area, activePlayMeta.primaryMechanic, totalRoundsForBar, {
      fixedMechanicMode: isFixed,
      difficulty: currentDifficulty,
      hasAllowedFamilies: Boolean(activePlayMeta.levelParams?.allowedFamilies?.length),
      numericMax:numericParams?.numberRange?.[1],
      sessionIndex: areaSessionIndex,
      concreteMathOnly: !activePlayMeta.levelParams?.mathMax && (activePlayMeta.primaryMechanic==='sumVisual'||activePlayMeta.primaryMechanic==='subVisual') && !Array.from({length:5},(_,i)=>i+1).every(n=>{const m=activeProfile.itemMastery?.[`count_${n}`];return !!m&&m.recentMastery>=70&&m.firstTryCorrect>=2;}),
    });
  }, [activePlayMeta, activeProfile.fixedMechanicMode, areaSessionIndex, currentDifficulty, router.view.kind, totalRoundsForBar,numericParams?.numberRange?.[1],activeProfile.itemMastery]);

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
          cloudBackup={cloudBackup}
          activeProfile={activeProfile}
          saveError={saveError}
          onUpdateProfile={updateActiveProfile}
          onSwitchProfile={(profileId) => {
            const nextDb = { ...db, activeProfileId: profileId };
            persistDb(nextDb);
            const prof = nextDb.profiles.find((p) => p.id === profileId);
            if (prof) {
              audioEngine.stopAll();
              audioEngine.configure(prof.audio);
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
            audioEngine.stopAll();
            audioEngine.configure(newProf.audio);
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
          onImportDatabase={async(importedDb) => {
            const request=++saveRequestRef.current;
            const restored={...importedDb,updatedAt:Math.max(Date.now(),(dbRef.current.updatedAt??0)+1,importedDb.updatedAt??0)};
            const result=await saveDatabase(restored);
            if(!result.ok){if(request===saveRequestRef.current)setSaveError(result.error??'No se pudo guardar el respaldo.');return result;}
            dbRef.current=restored;
            setDb(restored);
            setSaveError(null);
            setPreviewWorldId(null);
            audioEngine.stopAll();
            const prof =
              importedDb.profiles.find((p) => p.id === importedDb.activeProfileId) ??
              importedDb.profiles[0];
            const pick = selectNextWorld(prof.worldRotation);
            setActiveWorldId(pick.nextWorldId);
            return result;
          }}
          onReopenOnboarding={() => router.navigate({ kind: 'onboarding' })}
          onClose={() => { manualWorldSettingsRef.current=true; const current=dbRef.current.profiles.find(p=>p.id===dbRef.current.activeProfileId) ?? activeProfile; setPreviewWorldId(null); setActiveWorldId(selectNextWorld(current.worldRotation).nextWorldId); handleGoBack(true); }}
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

  const speakHomeGreeting = () => {
    musicEngine.unlockAndStart();
    audioEngine.playSfx('sparkle');
    audioEngine.playSequence([
      {
        clipFile: 'hello.mp3', text: '¡Hola! Elige un juego para aprender y divertirte.',
      },
    ]);
  };

  // Shared bottom nav bar (Inicio, Aventura, Tesoros, Padres) matching LEA_diseno_aprobado.html
  const renderBottomNav = (activeTab: 'home' | 'map' | 'rewards' | 'settings') => (
    <nav className="lea-bottom-nav" aria-label="Navegación principal">
      <button
        type="button"
        data-active={activeTab === 'home' ? 'true' : 'false'}
        aria-current={activeTab === 'home' ? 'page' : undefined}
        onClick={() => {
          audioEngine.playSfx('pop');
          handleGoHome(true);
        }}
      >
        <BottomNavIcon kind="home" />
        Inicio
      </button>
      <button
        type="button"
        data-testid="open-adventure-map"
        data-active={activeTab === 'map' ? 'true' : 'false'}
        aria-current={activeTab === 'map' ? 'page' : undefined}
        onClick={() => {
          audioEngine.playSfx('pop');
          audioEngine.playSequence([{ text: 'Mi aventura. Elige tu siguiente nivel.' }]);
          router.navigate({ kind: 'map' });
        }}
      >
        <BottomNavIcon kind="map" />
        Aventura
      </button>
      <button
        type="button"
        data-testid="open-rewards-album"
        data-active={activeTab === 'rewards' ? 'true' : 'false'}
        aria-current={activeTab === 'rewards' ? 'page' : undefined}
        onClick={() => {
          audioEngine.playSfx('pop');
          audioEngine.playSequence([{ text: 'Tus tesoros, estrellas y amigos.' }]);
          router.navigate({ kind: 'album' });
        }}
      >
        <BottomNavIcon kind="rewards" />
        Tesoros
      </button>
      <button
        type="button"
        data-testid="open-parent-gate"
        data-active={activeTab === 'settings' ? 'true' : 'false'}
        aria-current={activeTab === 'settings' ? 'page' : undefined}
        onClick={() => {
          audioEngine.playSfx('pop');
          router.armOverlay();
          setShowAdultGate(true);
        }}
      >
        <BottomNavIcon kind="settings" />
        Padres
      </button>
    </nav>
  );

  // Category submenu definitions preserving 100% of existing educational areas & modalities
  const renderCategorySubmenu = (category: HomeCategoryId) => {
    type CatEntry = {
      id: string;
      title: string;
      sub: string;
      art: CategoryArtKind;
      onClick: () => void;
    };

    const meta: Record<HomeCategoryId, { title: string; items: CatEntry[] }> = {
      reading: {
        title: 'Lectura',
        items: [
          {
            id: 'vocales',
            title: 'Vocales y sonidos',
            sub: 'Rimas y conciencia fonológica paso a paso',
            art: 'sounds',
            onClick: () =>
              launchPlayMeta({
                area: 'abc',
                skillId: 'read_abc',
                title: 'Vocales y sonidos',
                gameFamily: 'literacy',
                primaryMechanic: 'phonological',
                literacyKind: 'phonological',
              }),
          },
          {
            id: 'abc',
            title: 'Abecedario',
            sub: '27 letras con Ñ, dibujos, burbujas y mayúsculas',
            art: 'alphabet',
            onClick: () => openArea('abc'),
          },
          {
            id: 'mono',
            title: 'Familias silábicas',
            sub: 'ma, me, mi, mo, mu y todas las familias',
            art: 'syllables',
            onClick: () => openArea('mono'),
          },
          {
            id: 'silabas',
            title: 'Formar palabras',
            sub: 'Construye palabras ordenando sílabas',
            art: 'words',
            onClick: () =>
              launchPlayMeta({
                area: 'silabas',
                skillId: 'read_words',
                title: 'Construir palabras',
                gameFamily: 'literacy',
                primaryMechanic: 'buildWord',
                literacyKind: 'buildWord',
              }),
          },
          {
            id: 'frases',
            title: 'Frases cortas',
            sub: 'Escucha, lee y arma frases divertidas',
            art: 'phrase',
            onClick: () =>
              launchPlayMeta({
                area: 'silabas',
                skillId: 'read_words',
                title: 'Leer frases cortas',
                gameFamily: 'literacy',
                primaryMechanic: 'phraseRead',
                literacyKind: 'phraseRead',
              }),
          },
          {
            id: 'cuentos',
            title: 'Cuentos interactivos',
            sub: 'Escucha historias y responde preguntas',
            art: 'story',
            onClick: () => openArea('cuentos'),
          },
        ],
      },
      writing: {
        title: 'Escritura',
        items: [
          {
            id: 'trazos',
            title: 'Trazos suaves',
            sub: 'Líneas, olas y caminos guiados',
            art: 'pencil',
            onClick: () =>
              launchPlayMeta({
                area: 'escritura',
                skillId: 'write_trace',
                title: 'Escritura · Trazos',
                gameFamily: 'writing',
                primaryMechanic: 'trace',
                writingCategory: 'trazos',
              }),
          },
          {
            id: 'figuras',
            title: 'Figuras y formas',
            sub: 'Círculo, triángulo y estrella',
            art: 'pencil',
            onClick: () =>
              launchPlayMeta({
                area: 'escritura',
                skillId: 'write_trace',
                title: 'Escritura · Figuras',
                gameFamily: 'writing',
                primaryMechanic: 'trace',
                writingCategory: 'figuras',
              }),
          },
          {
            id: 'vocales',
            title: 'Vocales y letras',
            sub: 'Practica mayúsculas, minúsculas y las 27 letras',
            art: 'pencil',
            onClick: () => openArea('escritura'),
          },
          {
            id: 'numeros',
            title: 'Números del 0 al 9',
            sub: 'Traza cada número con guía de flechas',
            art: 'pencil',
            onClick: () =>
              launchPlayMeta({
                area: 'escritura',
                skillId: 'write_trace',
                title: 'Escritura · Números',
                gameFamily: 'writing',
                primaryMechanic: 'trace',
                writingCategory: 'numeros',
                levelParams:{writingCategory:'numeros',targetItemIds:Array.from({length:10},(_,i)=>'num_'+i)},
              }),
          },
          {id:'dosCifras',title:'Números del 10 al 99',sub:'Traza las dos cifras juntas',art:'pencil',onClick:launchTwoDigits},
          {id:'writeWord',title:'Escribe palabras',sub:'Escucha y escribe con el dedo',art:'pencil',onClick:()=>launchWriting('word')},
          {id:'writeBlank',title:'Completa oraciones',sub:'Escribe en los espacios',art:'pencil',onClick:()=>launchWriting('blank')},
          {id:'writeSentence',title:'Escribe oraciones',sub:'De dos a varias palabras',art:'pencil',onClick:()=>launchWriting('sentence')},
          {
            id: 'silabas',
            title: 'Sílabas y palabras',
            sub: 'Escribe ma, pa, sol, oso y luna',
            art: 'pencil',
            onClick: () =>
              launchPlayMeta({
                area: 'escritura',
                skillId: 'write_trace',
                title: 'Escritura · Palabras',
                gameFamily: 'writing',
                primaryMechanic: 'trace',
                writingCategory: 'palabras',
              }),
          },
        ],
      },
      math: {
        title: 'Matemáticas',
        items: [
          {
            id: 'conteo',
            title: 'Números y conteo',
            sub: 'Cuenta objetos del mundo paso a paso',
            art: 'math',
            onClick: () =>
              launchPlayMeta({
                area: 'numeros',
                skillId: 'math_count',
                title: 'Cuenta y toca',
                gameFamily: 'math',
                primaryMechanic: 'count',
                mathKind: 'count',
              }),
          },
          {
            id: 'sumas',
            title: 'Sumas',
            sub: 'Junta objetos o atrapa estrellas de suma',
            art: 'math',
            onClick: () => openArea('sumas'),
          },
          {
            id: 'restas',
            title: 'Restas',
            sub: 'Quita objetos y descubre cuántos quedan',
            art: 'math',
            onClick: () => openArea('restas'),
          },
          {
            id: 'burbujas',
            title: 'Burbujas mágicas y números',
            sub: 'Busca el número o atrapa burbujas flotantes',
            art: 'math',
            onClick: () => openArea('numeros'),
          },
        ],
      },
      games: {
        title: 'Juegos',
        items: [
          {
            id: 'memorama',
            title: 'Memorama',
            sub: '12 modalidades: dibujos, letras, sílabas y sumas',
            art: 'puzzle',
            onClick: () => openArea('memorama'),
          },
          {
            id: 'rompecabezas',
            title: 'Rompecabezas',
            sub: 'Desde 2 hasta 36 piezas con guía suave',
            art: 'puzzle',
            onClick: () => openArea('rompecabezas'),
          },
          {
            id: 'logica',
            title: 'Lógica y observación',
            sub: 'Patrones, sombras, laberintos y secuencias',
            art: 'puzzle',
            onClick: () => openArea('logica'),
          },
          {
            id: 'repaso',
            title: 'Repaso mágico adaptativo',
            sub: 'Practica justo lo que necesitas reforzar',
            art: 'gift',
            onClick: () => launchAdaptiveReview(),
          },
        ],
      },
    };

    const current = meta[category];

    return (
      <div className="lea-nav-content mx-auto flex w-full max-w-[460px] flex-1 flex-col lg:max-w-2xl">
        <div className="mb-3 flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleGoBack()}
            aria-label="Regresar"
            className="lea-iconbtn text-2xl font-bold"
          >
            ‹
          </button>
          <h2
            className="rounded-xl px-3 py-1.5 text-xl font-extrabold"
            style={{ backgroundColor: '#fffdf7', color: 'var(--lea-ink)' }}
          >
            {current.title}
          </h2>
        </div>

        <div className="lea-category-menu-grid lea-activity-grid grid flex-1 gap-3 content-start">
          {current.items.map((item) => (
            <ActivityCard key={item.id} data-category-item={item.id} activity={category==='writing'||(category==='reading'&&item.id==='vocales')?category+':'+item.id:item.id} title={item.title} sub={item.sub} onClick={item.onClick}/>
          ))}
        </div>

        {renderBottomNav('home')}
      </div>
    );
  };

  return (
    <WorldStage
      worldId={activeWorldId}
      gameplayMode={isPlayingScreen || Boolean(sessionResult)}
      reducedMotion={activeProfile.accessibility.reducedMotion}
      quietAmbient={
        activeProfile.accessibility.quietAmbient ||
        (isPlayingScreen && activePlayMeta?.gameFamily === 'writing')
      }
    >
      {isPlayingScreen && activeProfile.accessibility.showCompanion && <div ref={ambientPetRef} className="lea-ambient-pet" data-pet-world={activeWorldId} aria-hidden="true"><ThematicCompanion worldId={activeWorldId} companionId={activeProfile.companionId} accessory={activeProfile.accessoryId} outfitId={activeProfile.outfitId} wardrobe={activeProfile.rewardProgress?.wardrobe} personalized={activeProfile.rewardProgress?.customWardrobe} mood={companionMood} decorative reducedMotion={activeProfile.accessibility.reducedMotion}/></div>}
      {offerVoices&&router.view.kind==='home'&&<InitialVoiceOffer onClose={()=>setOfferVoices(false)}/>}
      {/* ==================== APPROVED HOME SCREEN (FANTASÍA CONTEMPORÁNEA) ==================== */}
      {router.view.kind === 'home' && (
        <div
          className="lea-nav-content mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-between lg:max-w-[920px]"
          data-testid="home-screen"
        >
          {/* 1. Compact Top Bar: Brand left, Stars + Audio button right */}
          <header className="flex items-center justify-between gap-2">
            <LeaLogo variant="main" animated={!activeProfile.accessibility.reducedMotion} />

            <div className="flex items-center gap-2">
              <button type="button" className="lea-iconbtn lea-preview-trigger" aria-label="Elegir mundos" title="Elegir mundos" onClick={() => {router.armOverlay();setShowWorldPreview(true);}}>
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z" strokeLinejoin="round"/></svg><span className="text-[9px] font-bold leading-none">Mundos</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  audioEngine.playSfx('pop');
                  router.navigate({ kind: 'album' });
                }}
                aria-label={`Tienes ${starBalance(activeProfile)} estrellas disponibles. Abrir mis tesoros`}
                className="lea-stars-pill"
              >
                <StarGlyphIcon size={19} />
                <span className="tabular-nums">{starBalance(activeProfile)}</span>
              </button>

              <button
                type="button"
                onClick={speakHomeGreeting}
                aria-label="Escuchar saludo"
                className="lea-iconbtn"
              >
                <ListenSpeakerIcon size={22} />
              </button>
            </div>
          </header>

          {/* Main Home Body: exact vertical order on mobile, balanced 2-column showcase on desktop */}
          <main className="lea-home-landscape my-auto grid items-center">
            {/* Left/Top Column: Animated Thematic Mascot + Greeting Bubble + Continuar jugando */}
            <div className="lea-home-welcome flex min-w-0 flex-col">
              <div className="my-1.5 text-center sm:my-3">
                {activeProfile.accessibility.showCompanion && (
                  <ThematicCompanion
                    companionId={activeProfile.companionId}
                    worldId={activeWorldId}
                    mood={companionMood}
                    accessory={activeProfile.accessoryId}
                    outfitId={activeProfile.outfitId}
                    wardrobe={activeProfile.rewardProgress?.wardrobe}
                    personalized={activeProfile.rewardProgress?.customWardrobe}
                    reducedMotion={activeProfile.accessibility.reducedMotion}
                    onTap={speakHomeGreeting}
                  />
                )}

                <div className="lea-greeting-bubble mt-0.5">
                  <h1 className="lea-greeting-title">¡Hola, {activeProfile.name}!</h1>
                  <p className="lea-greeting-sub">Hoy nos espera una nueva aventura.</p>
                </div>
              </div>

              <button
                type="button"
                data-testid="home-primary-cta"
                onClick={() => {
                  musicEngine.unlockAndStart();
                  audioEngine.playSfx('sparkle');
                  if(resumeMono&&lastMonoMode){
                    const kind:LiteracyGameKind=lastSession?.gameType==='monoComplete'?'monoComplete':lastSession?.gameType==='monoBubbles'?'monoBubbles':'monoListen';
                    launchPlayMeta({area:'mono',skillId:'read_syllables',title:'Seguir con '+lastMonoMode.value,gameFamily:'literacy',primaryMechanic:kind,literacyKind:kind,monoMode:lastMonoMode});
                  }else launchLevel(recommendedLevel,recommendedPlan.returnToLevelId);
                }}
                className="lea-resume-btn mt-2"
              >
                <span className="lea-play-box">
                  <PlayTriangleIcon size={24} />
                </span>
                <span className="min-w-0 flex-1">
                  <b className="block text-base font-extrabold leading-tight">Continuar jugando</b>
                  <small className="mt-1 block truncate text-xs font-semibold text-[#595665]">
                    {resumeMono ? 'Familias silábicas · '+lastMonoMode?.value : (recommendedPlan.returnToLevelId?'Preparar lectura · ':'')+recommendedAreaInfo.title+' · Nivel '+recommendedLevel.stageNumber}
                  </small>
                </span>
                <span className="ml-auto text-2xl font-bold leading-none opacity-80" aria-hidden="true">
                  ›
                </span>
              </button>
              <button type="button" className="lea-study-entry" data-testid="open-study-hub" onClick={()=>router.navigate({kind:'study'})}><StudyBookIcon size={34}/><span><b>Estudiar por temas</b><small>Elige lo que quieres aprender</small></span><span aria-hidden="true">›</span></button>
            </div>

            {/* Right/Bottom Column: "¿Qué quieres aprender?" + 4 Pastel Category Tiles */}
            <div className="lea-home-learning flex min-w-0 flex-col">
              <h2 className="lea-section-title mt-4 mb-2.5 lg:mt-0">¿Qué quieres aprender?</h2>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5" data-testid="home-category-grid">
                {HOME_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    data-home-category={cat.id}
                    onClick={() => openCategoryMenu(cat.id)}
                    className="lea-category-tile"
                    style={{ backgroundColor: cat.tileBg }}
                  >
                    <CategoryArtIcon kind={cat.art} />
                    <span>{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </main>

          {/* 7. Bottom Navigation Bar: Inicio, Aventura, Tesoros, Padres */}
          {renderBottomNav('home')}
        </div>
      )}

      {showWorldPreview && router.view.kind === 'home' && (
        <div className="lea-preview-overlay" role="dialog" aria-modal="true" aria-label="Revisión de mundos">
          <section className="lea-preview-panel">
            <header><h2>Explorar mundos</h2><button className="lea-iconbtn" type="button" onClick={() => {setShowWorldPreview(false);router.closeOverlay();}} aria-label="Cerrar">×</button></header>
            <div className="lea-preview-content">
              <div className="lea-preview-prefs">
                <WorldPreferences settings={activeProfile.worldRotation} onChange={settings=>{ manualWorldSettingsRef.current=true; updateActiveProfile(p=>({...p,worldRotation:settings,updatedAt:Date.now()})); setPreviewWorldId(null); setActiveWorldId(selectNextWorld(settings).nextWorldId); }}/>
              </div>
              <div className="lea-preview-worlds">
                <div className="lea-preview-worlds-heading"><h3 className="font-bold">Probar un escenario</h3><p>Vista previa para una sola sesión. No cambia tus preferencias guardadas.</p></div>
                <button className="lea-preview-auto" type="button" onClick={() => { setPreviewWorldId(null); setActiveWorldId(selectNextWorld(activeProfile.worldRotation).nextWorldId); setShowWorldPreview(false);router.closeOverlay(); }}>Volver a rotación automática</button>
                <div className="lea-preview-list">
                  {Object.values(WORLDS).map((item) => (
                    <button type="button" key={item.id} aria-pressed={previewWorldId === item.id} onClick={() => { setPreviewWorldId(item.id); setActiveWorldId(item.id); setShowWorldPreview(false);router.closeOverlay(); }}>
                      <span style={{ backgroundColor: item.palette.soft, borderColor: item.palette.accent }} aria-hidden="true" />
                      <strong>{item.name}</strong>
                      {previewWorldId === item.id && <span aria-label="Seleccionado">✓</span>}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ==================== 4 CATEGORY SUBMENUS ==================== */}
      {router.view.kind === 'categoryMenu' && renderCategorySubmenu(router.view.category)}
      {router.view.kind==='study'&&<div className="lea-study-screen lea-nav-content mx-auto flex w-full flex-1 flex-col"><ChildTopBar title={STUDY_GROUPS.find(g=>g.id===(router.view.kind==='study'?router.view.group:undefined))?.title??'Estudiar por temas'} worldId={activeWorldId} onBack={()=>handleGoBack()} onHome={()=>handleGoHome()} onReplayAudio={()=>void audioEngine.playSequence([{text:'Elige un tema para practicar.'}])}/><StudyHub key={router.view.group??'root'} profile={activeProfile} group={router.view.group} onGroup={group=>router.navigate({kind:'study',group})} onStart={launchStudyTopic}/></div>}

      {/* ==================== ADVENTURE MAP ==================== */}
      {router.view.kind === 'map' && (
        <div className="lea-nav-content mx-auto flex w-full max-w-4xl flex-1 flex-col">
          <ChildTopBar
            title="Mi aventura"
            worldId={activeWorldId}
            onBack={() => handleGoBack()}
            onHome={() => handleGoHome()}
            onReplayAudio={() =>
              audioEngine.playSequence([
                { text: 'Mi aventura. Elige un nivel desbloqueado o toca jugar para continuar.' },
              ])
            }
          />
          <AdventureMap
            profile={activeProfile}
            initialArea={router.view.focusArea}
            onPlayLevel={launchLevel}
            onStartAdaptiveReview={launchAdaptiveReview}
            onOpenFreePractice={(area) => openArea(area)}
            onStory={(id)=>{const story=INTERACTIVE_STORIES.find(s=>s.id===id);if(story)launchPlayMeta({area:'cuentos',skillId:'read_stories',title:story.title,gameFamily:'story',primaryMechanic:'story',storyId:id},true);}}
          />
          {renderBottomNav('map')}
        </div>
      )}

      {/* ==================== ALBUM & TREASURES (320 REWARDS + 30 FRIENDS) ==================== */}
      {router.view.kind === 'album' && (
        <div data-collection-room={router.view.section??"menu"} className={`lea-album-screen mx-auto flex w-full min-w-0 flex-1 flex-col ${router.view.section ? "lea-album-room-screen" : "lea-nav-content lea-album-lobby"}`}>
          <ChildTopBar
            title={router.view.section ? ALBUM_LABELS[router.view.section] : "Mis tesoros"}
            worldId={activeWorldId}
            onBack={() => handleGoBack()}
            onHome={() => handleGoHome()}
          />
          <RewardsAlbum
            section={router.view.section}
            focus={router.view.focus}
            onOpenSection={(section)=>router.navigate({kind:"album",section}, {replace:router.view.kind==="album" && !!router.view.section})}
            profile={activeProfile}
            totalStars={totalStars}
            onSelectCompanion={(id: CompanionId) =>
              updateActiveProfile((p) => ({ ...p, companionId: normalizePet(id,p.genderPref), updatedAt: Date.now() }))
            }
            onSelectAccessory={(id: CompanionAccessoryId) =>
              updateActiveProfile((p) => ({ ...p, accessoryId: id, unlockedAccessories:[...new Set([...(p.unlockedAccessories??[]),id])], updatedAt: Date.now() }))
            }
            activeWorldId={activeWorldId}
            onRewardProgress={(action)=>updateActiveProfile(p=>({...p,rewardProgress:action(p),updatedAt:Date.now()}))}
            onSelectOutfit={(id)=>updateActiveProfile(p=>canEquipOutfit(p,id)?{...p,outfitId:id,rewardProgress:{...normalizeRewardProgress(p),customWardrobe:false},updatedAt:Date.now()}:p)}
            onPreviewWorld={(wId: WorldId) => { if(getEligibleWorlds(activeProfile.worldRotation).includes(wId)){setPreviewWorldId(wId);setActiveWorldId(wId);handleGoHome();} }}
          />
          {!router.view.section && renderBottomNav('rewards')}
        </div>
      )}

      {/* ==================== MONOSÍLABOS HUB ==================== */}
      {router.view.kind === 'monoHub' && (
        <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col">
          <ChildTopBar
            title="Familias silábicas"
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
                className="lea-stars-pill px-3 text-xs font-bold"
              >
                <MapIcon className="h-4 w-4" />
                <span className="hidden sm:inline">Niveles</span>
              </button>
            }
          />
          {(() => { const phrases=getGuidedSentences(activeProfile.itemMastery); const creative=creativeSentencePool(phrases); return <section className="lea-card lea-mono-sentence-banner"><div className="lea-mono-sentence-heading"><strong>Forma tus oraciones</strong><p>Con sílabas que ya dominas sin ayuda.</p></div><div className="lea-mono-sentence-actions"><button type="button" disabled={!phrases.length} className="lea-collection-secondary" onClick={()=>launchPlayMeta({area:'silabas',skillId:'read_words',title:'Armar oraciones con mis sílabas',gameFamily:'literacy',primaryMechanic:'phraseRead',literacyKind:'phraseRead',levelParams:{targetItemIds:phrases.map(p=>p.id),allowedPhraseIds:phrases.map(p=>p.id),phraseOrderOnly:true}})}>{phrases.length?'Armar oraciones · '+phrases.length+' disponibles':'Practica sílabas para desbloquear'}</button><button type="button" disabled={creative.length<2} className="lea-collection-secondary" onClick={()=>launchPlayMeta({area:'silabas',skillId:'read_words',title:'Crear mi propia oración',gameFamily:'literacy',primaryMechanic:'phraseRead',literacyKind:'phraseRead',levelParams:{targetItemIds:[],allowedPhraseIds:creative.map(p=>p.id),phraseCompose:true}})}>{creative.length>=2?'Crear mi propia oración · '+creative.length:'Aprende más sílabas para crear'}</button></div></section> })()}
          <MonoSelectorHub
            itemMastery={activeProfile.itemMastery}
            onStart={(sel: MonoLaunchSelection) => {
              launchPlayMeta({
                area: 'mono',
                skillId: 'read_syllables',
                title:
                  sel.type === 'random'
                    ? 'Familias silábicas · Mezcladas'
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
        </div>
      )}

      {/* ==================== AREA SUBMENUS (FANTASÍA CONTEMPORÁNEA CARDS) ==================== */}
      {router.view.kind === 'areaMenu' && (
        <div className="lea-activity-screen mx-auto flex w-full max-w-4xl flex-1 flex-col">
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
                    className="lea-stars-pill px-3 text-xs font-bold"
                  >
                    <MapIcon className="h-4 w-4" />
                    <span className="hidden sm:inline">Niveles</span>
                  </button>
                }
              />
            );
          })()}

          {router.view.area === 'silabas' && (
            <div className="lea-activity-grid">
              {(
                [
                  { kind: 'buildWord' as LiteracyGameKind, title: 'Construir palabras', sub: 'Escucha y ordena las sílabas paso a paso', art: 'silabas', bg: '#f0e5fa' },
                  { kind: 'phraseRead' as LiteracyGameKind, title: 'Leer frases cortas', sub: 'Escucha, lee o arma frases divertidas', art: 'cuentos', bg: '#e2edf7' },
                ]
              ).map((item) => (
                <ActivityCard key={item.kind}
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
                  activity={item.kind} title={item.title} sub={item.sub} />
              ))}
            </div>
          )}

          {router.view.area === 'numeros' && (
            <div className="lea-activity-grid">
              {(
                [
                  { kind: 'count' as MathGameKind, title: 'Cuenta y toca', sub: 'Toca cada objeto y cuenta en voz alta', art: 'numeros', bg: '#e2f0e4' },
                  { kind: 'findNum' as MathGameKind, title: 'Busca el número', sub: 'Escucha y elige el número correcto', art: 'estrella', bg: '#fff0d6' },
                  { kind: 'bubblesNum' as MathGameKind, title: 'Burbujas mágicas', sub: 'Atrapa la burbuja con el número', art: 'globo', bg: '#e2edf7' },
                  { kind: 'stars' as MathGameKind, title: 'Estrellas de números', sub: 'Escucha y atrapa la estrella correcta', art: 'estrella', bg: '#fff0d6' },
                ]
              ).map((item) => (
                <ActivityCard key={item.kind}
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
                  activity={item.kind} title={item.title} sub={item.sub} />
              ))}
            </div>
          )}

          {router.view.area === 'sumas' && (
            <div className="lea-activity-grid">
              {(
                [
                  { kind: 'sumVisual' as MathGameKind, title: 'Suma con dibujos', sub: 'Junta los objetos del mundo y descubre el total', bg: '#e2f0e4' },
                  { kind: 'sumStars' as MathGameKind, title: 'Estrellas de suma', sub: 'Atrapa la estrella dorada con el resultado', bg: '#fff0d6' },
                ]
              ).map((item) => (
                <ActivityCard key={item.kind}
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
                  activity={item.kind} title={item.title} sub={item.sub} />
              ))}
            </div>
          )}

          {router.view.area === 'restas' && (
            <div className="lea-activity-grid">
              {(
                [
                  { kind: 'subVisual' as MathGameKind, title: 'Quita y descubre', sub: 'Toca los objetos y cuenta cuántos quedan', bg: '#fff0d6' },
                  { kind: 'subStars' as MathGameKind, title: 'Estrellas de resta', sub: 'Atrapa la estrella con la respuesta correcta', bg: '#f0e5fa' },
                ]
              ).map((item) => (
                <ActivityCard key={item.kind}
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
                  activity={item.kind} title={item.title} sub={item.sub} />
              ))}
            </div>
          )}

          {(router.view.area==='sumas'||router.view.area==='restas')&&(()=>{
            const area=router.view.area;
            const kind:MathGameKind=area==='sumas'?'sumStars':'subStars';
            return <section className="lea-card lea-advanced-math mt-3 flex flex-col gap-2 p-3"><h3 className="font-extrabold">Retos de cálculo avanzado</h3><p className="text-xs">Se desbloquean al dominar los números y las operaciones anteriores.</p>{ADVANCED_MATH_RANGES.map((range,index)=>{const status=advancedMathStatus(activeProfile,area,index);return <button key={range.max} type="button" disabled={!status.available} data-earned={status.available} className="lea-collection-secondary text-left" onClick={()=>launchPlayMeta({area,skillId:area==='sumas'?'math_add':'math_sub',title:'Reto hasta '+range.max,gameFamily:'math',primaryMechanic:kind,mathKind:kind,levelDifficultyOverride:5,levelParams:{mathMin:range.min,mathMax:range.max,targetItemIds:[]}})}><strong>Hasta {range.max}</strong><span className="block text-xs">{status.reason}</span></button>})}</section>;
          })()}
          {router.view.area === 'abc' && (
            <div className="lea-activity-grid">
              {(
                [
                  { kind: 'phonological' as LiteracyGameKind, title: 'Rimas y sonidos', sub: 'Conciencia fonológica y sonidos iniciales', art: 'gato', bg: '#f0e5fa' },
                  { kind: 'abcFind' as LiteracyGameKind, title: 'Busca la letra', sub: '“Selecciona la D de Delfín”', art: 'delfin', bg: '#e2edf7' },
                  { kind: 'abcPicture' as LiteracyGameKind, title: 'Toca el dibujo', sub: '¿Qué dibujo empieza con esta letra?', art: 'abeja', bg: '#fff0d6' },
                  { kind: 'abcBubbles' as LiteracyGameKind, title: 'Burbujas de letras', sub: 'Atrapa la burbuja de la letra correcta', art: 'estrella', bg: '#e2f0e4' },
                  { kind: 'abcCase' as LiteracyGameKind, title: 'Mayúscula y minúscula', sub: 'Empareja A con a, M con m', art: 'abc', bg: '#f0e5fa' },
                  { kind: 'abcExplore' as LiteracyGameKind, title: 'Explorar las 27 letras', sub: 'Toca cualquier letra de la A a la Z (con Ñ)', art: 'cuentos', bg: '#fff0d6' },
                ]
              ).map((item) => (
                <ActivityCard key={item.kind}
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
                  activity={item.kind} title={item.title} sub={item.sub} />
              ))}
            </div>
          )}

          {router.view.area === 'escritura' && (
            <div className="lea-activity-grid">
              {(
                [
                  { cat: 'trazos' as TraceCategory, title: 'Trazos suaves', sub: 'Líneas, olas y zigzag', bg: '#e2f0e4' },
                  { cat: 'figuras' as TraceCategory, title: 'Figuras', sub: 'Círculo, triángulo y estrella', bg: '#e2edf7' },
                  { cat: 'vocales' as TraceCategory, title: 'Vocales', sub: 'Mayúsculas y minúsculas', bg: '#f0e5fa' },
                  { cat: 'numeros' as TraceCategory, title: 'Números 0 al 9', sub: 'Traza cada dígito', bg: '#fff0d6' },
                  { cat: 'letras' as TraceCategory, title: 'Abecedario (27)', sub: 'De la A a la Z con Ñ', bg: '#f0e5fa' },
                  { cat: 'silabas' as TraceCategory, title: 'Sílabas', sub: 'ma, pa, sa, lu', bg: '#e2f0e4' },
                  { cat: 'palabras' as TraceCategory, title: 'Palabras', sub: 'sol, oso, luna', bg: '#fff0d6' },
                ]
              ).map((item) => (
                <ActivityCard key={item.cat}
                  type="button"
                  onClick={() =>
                    launchPlayMeta({
                      area: 'escritura',
                      skillId: 'write_trace',
                      title: `Escritura · ${item.title}`,
                      gameFamily: 'writing',
                      primaryMechanic: 'trace',
                      writingCategory: item.cat,
                      ...(item.cat==='numeros'?{levelParams:{writingCategory:'numeros' as const,targetItemIds:Array.from({length:10},(_,i)=>'num_'+i)}}:{}),
                    })
                  }
                  activity={item.cat} title={item.title} sub={item.sub} />
              ))}
              <ActivityCard activity="writing:numerosDos" title="Números del 10 al 99" sub="Las dos cifras juntas" onClick={launchTwoDigits}/>
              <ActivityCard activity="writing:writeWord" title="Escribe palabras" sub="Escucha y escribe" onClick={()=>launchWriting('word')}/>
              <ActivityCard activity="writing:writeBlank" title="Completa oraciones" sub="Escribe en los espacios" onClick={()=>launchWriting('blank')}/>
              <ActivityCard activity="writing:writeSentence" title="Escribe oraciones" sub="De dos a varias palabras" onClick={()=>launchWriting('sentence')}/>
            </div>
          )}

          {router.view.area === 'memorama' && (
            <div className="lea-activity-grid">
              {(
                [
                  { variant: 'imagen_imagen', title: 'Imagen ↔ Imagen', sub: 'Tesoros y dibujos' },
                  { variant: 'letra_letra', title: 'Letra ↔ Letra', sub: 'Parejas del ABC' },
                  { variant: 'mayus_minus', title: 'A ↔ a', sub: 'Mayúscula y minúscula' },
                  { variant: 'letra_dibujo', title: 'Letra ↔ Dibujo', sub: 'Sonido inicial' },
                  { variant: 'silaba_silaba', title: 'Sílaba ↔ Sílaba', sub: 'ma, pe, si, lo' },
                  { variant: 'silaba_imagen', title: 'Sílaba ↔ Dibujo', sub: 'Sílaba con palabra' },
                  { variant: 'palabra_imagen', title: 'Palabra ↔ Dibujo', sub: 'Lectura directa' },
                  { variant: 'numero_cantidad', title: 'Número ↔ Cantidad', sub: 'Cuenta exacta' },
                  { variant: 'suma_resultado', title: 'Suma ↔ Resultado', sub: 'Cálculo mental' },
                  { variant: 'resta_resultado', title: 'Resta ↔ Resultado', sub: 'Diferencias únicas' },
                  { variant: 'sonido_imagen', title: 'Sonido ↔ Dibujo', sub: 'Memoria auditiva' },
                  { variant: 'sonido_letra', title: 'Sonido ↔ Letra', sub: 'Escucha la letra' },
                ] as { variant: MemoryVariant; title: string; sub: string }[]
              ).map((item) => (
                <ActivityCard key={item.variant}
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
                  activity={item.variant} title={item.title} sub={item.sub} />
              ))}
            </div>
          )}

          {router.view.area === 'rompecabezas' && (
            <div className="lea-activity-grid">
              {(
                [
                  { pieces: 2 as const, diff: 1 as ConcreteDifficulty, title: '2 piezas', sub: 'Primer paso' },
                  { pieces: 4 as const, diff: 1 as ConcreteDifficulty, title: '4 piezas', sub: 'Muy fácil' },
                  { pieces: 6 as const, diff: 2 as ConcreteDifficulty, title: '6 piezas', sub: 'Fácil' },
                  { pieces: 9 as const, diff: 3 as ConcreteDifficulty, title: '9 piezas', sub: 'Intermedio' },
                  { pieces: 12 as const, diff: 3 as ConcreteDifficulty, title: '12 piezas', sub: 'Aventura' },
                  { pieces: 16 as const, diff: 4 as ConcreteDifficulty, title: '16 piezas', sub: 'Avanzado' },
                  { pieces: 25 as const, diff: 5 as ConcreteDifficulty, title: '25 piezas', sub: 'Experto' },
                  { pieces: 36 as const, diff: 5 as ConcreteDifficulty, title: '36 piezas', sub: 'Gran maestro' },
                ]
              ).map((item) => (
                <ActivityCard key={item.pieces}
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
                  activity={'puzzle:'+item.pieces} title={item.title} sub={item.sub} />
              ))}
            </div>
          )}

          {router.view.area === 'logica' && (
            <div className="lea-activity-grid">
              {(
                [
                  { kind: 'compare' as LogicKind, title: 'Más o menos', sub: 'Compara cantidades' },
                  { kind: 'pattern' as LogicKind, title: 'Patrones', sub: '¿Qué sigue?' },
                  { kind: 'oddOne' as LogicKind, title: 'El diferente', sub: 'Observación fina' },
                  { kind: 'sequence' as LogicKind, title: 'Secuencias', sub: 'De menor a mayor' },
                  { kind: 'classify' as LogicKind, title: 'Clasificar', sub: '¿A qué grupo va?' },
                  { kind: 'differences' as LogicKind, title: 'Diferencias', sub: 'Encuentra el detalle' },
                  { kind: 'hidden' as LogicKind, title: 'Objeto oculto', sub: 'Ojos de detective' },
                  { kind: 'shadows' as LogicKind, title: 'Sombras', sub: 'Une la silueta' },
                  { kind: 'shapes' as LogicKind, title: 'Figuras', sub: 'Círculo, rombo y más' },
                  { kind: 'maze' as LogicKind, title: 'Laberinto', sub: 'Sigue el camino' },
                  { kind: 'soundSeq' as LogicKind, title: 'Secuencia sonora', sub: 'Escucha el orden' },
                ]
              ).map((item) => (
                <ActivityCard key={item.kind}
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
                  activity={item.kind} title={item.title} sub={item.sub} />
              ))}
            </div>
          )}

          {router.view.area === 'cuentos' && (
            <div className="lea-activity-grid">
              {INTERACTIVE_STORIES.map((story) => (
                <ActivityCard key={story.id}
                  type="button"
                  onClick={() => {
                    const allowed=activeProfile.worldRotation.autoRotate&&getEligibleWorlds(activeProfile.worldRotation).includes(story.worldId);
                    if(allowed) setActiveWorldId(story.worldId);
                    launchPlayMeta(
                      {
                        area: 'cuentos',
                        skillId: 'read_stories',
                        title: story.title,
                        gameFamily: 'story',
                        primaryMechanic: 'story',
                        storyId: story.id,
                      },
                      !allowed,
                    );
                  }}
                  activity={story.id} title={story.title} sub={story.subtitle} cover={story.coverArt}/>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ==================== ACTIVE GAME PLAY (ZERO-SCROLL FIT) ==================== */}
      {isPlayingScreen && activePlayMeta && (
        <div
          className="lea-activity-stage mx-auto flex min-h-0 min-w-0 w-full flex-1 flex-col overflow-hidden"
          data-game-family={activePlayMeta.gameFamily} data-mechanic={activePlayMeta.primaryMechanic}
          data-testid="active-gameplay-stage" data-study-topic={activePlayMeta.studyTopicId} data-study-step={activePlayMeta.studyStepId}
        >
          <ChildTopBar
            title={world.name}
            showHomeBtn
            worldId={activeWorldId}
            onBack={() => handleGoBack()}
            onHome={() => handleGoHome()}
            onReplayAudio={() => audioEngine.replayPrompt()}
            showHintBtn={canRequestAid(getLearningAids(activeProfile,activePlayMeta.area))}
            onHint={() => {
              if(!canRequestAid(getLearningAids(activeProfile,activePlayMeta.area)))return;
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

          <main className="lea-activity-body flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
            {activePlayMeta.gameFamily === 'math' && activePlayMeta.mathKind && (
              <NumbersAndMathGames
                key={sessionKeyRef.current}
                reducedMotion={activeProfile.accessibility.reducedMotion}
                kind={(activeRoundPlan?.mechanic as MathGameKind) ?? activePlayMeta.mathKind}
                roundNumber={round}
                difficulty={currentDifficulty}
                worldId={activeWorldId}
                learningAids={getLearningAids(activeProfile,activePlayMeta.area)}
                hintSignal={hintSignal}
                itemMastery={activeProfile.itemMastery}
                levelParams={numericParams}
                onPromptChange={(text)=>{if(canAcceptGameEvent())setPromptText(text);}}
                onCompanionMood={(mood)=>{if(canAcceptGameEvent())setCompanionMood(mood);}}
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
                    {
                      mechanic: activeRoundPlan?.mechanic ?? activePlayMeta.primaryMechanic,
                      memoryVariant: activePlayMeta.memoryVariant,
                      writingMode: activePlayMeta.levelParams?.writingMode,
                      sessionId: `sess_live_${sessionKeyRef.current}`,
                    },
                  )
                }
              />
            )}

            {activePlayMeta.gameFamily === 'literacy' && activePlayMeta.literacyKind && (
              <LiteracyGames
                key={sessionKeyRef.current}
                recentPracticeExampleIds={(activeProfile.sessions??[]).filter(s=>s.area==='mono').slice(-8).flatMap(s=>s.practiceExampleIds??[])}
                practiceSessionIndex={activeProfile.rewardProgress?.sessionsByArea?.mono??0}
                allowPracticeVariants={!activeProfile.fixedMechanicMode}
                reducedMotion={activeProfile.accessibility.reducedMotion}
                kind={(activeRoundPlan?.mechanic as LiteracyGameKind) ?? activePlayMeta.literacyKind}
                monoMode={activePlayMeta.monoMode}
                roundNumber={round}
                difficulty={currentDifficulty}
                worldId={activeWorldId}
                learningAids={getLearningAids(activeProfile,activePlayMeta.area)}
                hintSignal={hintSignal}
                itemMastery={activeProfile.itemMastery}
                levelParams={activePlayMeta.levelParams}
                onPromptChange={(text)=>{if(canAcceptGameEvent())setPromptText(text);}}
                onCompanionMood={(mood)=>{if(canAcceptGameEvent())setCompanionMood(mood);}}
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
                    {
                      mechanic: activeRoundPlan?.mechanic ?? activePlayMeta.primaryMechanic,
                      memoryVariant: activePlayMeta.memoryVariant,
                      writingMode: activePlayMeta.levelParams?.writingMode,
                      sessionId: `sess_live_${sessionKeyRef.current}`,
                    },
                  )
                }
              />
            )}

            {activePlayMeta.gameFamily === 'writing' && activePlayMeta.levelParams?.writingMode && (
              <WritingWordsGame key={sessionKeyRef.current} mode={activePlayMeta.levelParams.writingMode} roundNumber={round} difficulty={currentDifficulty} learningAids={getLearningAids(activeProfile,activePlayMeta.area)} hintSignal={hintSignal} itemMastery={activeProfile.itemMastery} levelParams={activePlayMeta.levelParams}
                onPromptChange={text=>{if(canAcceptGameEvent())setPromptText(text)}} onCompanionMood={mood=>{if(canAcceptGameEvent())setCompanionMood(mood)}} onRoundComplete={handleRoundComplete} onAttemptLog={(ok,id,first,confused,assisted)=>handleAttemptLog(activePlayMeta.area,activePlayMeta.skillId,ok,id,first,confused,assisted,{mechanic:activeRoundPlan?.mechanic??activePlayMeta.primaryMechanic,memoryVariant:activePlayMeta.memoryVariant,writingMode:activePlayMeta.levelParams?.writingMode,sessionId:`sess_live_${sessionKeyRef.current}`})}/>
            )}
            {activePlayMeta.gameFamily === 'writing' && activePlayMeta.writingCategory && (
              <WritingTraceGame
                key={sessionKeyRef.current}
                category={activePlayMeta.writingCategory}
                roundNumber={round}
                difficulty={currentDifficulty}
                worldId={activeWorldId}
                learningAids={getLearningAids(activeProfile,activePlayMeta.area)}
                hintSignal={hintSignal}
                itemMastery={activeProfile.itemMastery}
                levelParams={activePlayMeta.levelParams}
                onPromptChange={(text)=>{if(canAcceptGameEvent())setPromptText(text);}}
                onCompanionMood={(mood)=>{if(canAcceptGameEvent())setCompanionMood(mood);}}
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
                    {
                      mechanic: activeRoundPlan?.mechanic ?? activePlayMeta.primaryMechanic,
                      memoryVariant: activePlayMeta.memoryVariant,
                      writingMode: activePlayMeta.levelParams?.writingMode,
                      sessionId: `sess_live_${sessionKeyRef.current}`,
                    },
                  )
                }
              />
            )}

            {activePlayMeta.gameFamily === 'memory' && activePlayMeta.memoryVariant && (
              <MemoryMatchGame
                key={sessionKeyRef.current}
                variant={activePlayMeta.memoryVariant}
                difficulty={currentDifficulty}
                worldId={activeWorldId}
                learningAids={getLearningAids(activeProfile,activePlayMeta.area)}
                hintSignal={hintSignal}
                memoryPairsOverride={activePlayMeta.memoryPairsOverride}
                onPromptChange={(text)=>{if(canAcceptGameEvent())setPromptText(text);}}
                onCompanionMood={(mood)=>{if(canAcceptGameEvent())setCompanionMood(mood);}}
                onAttemptLog={(ok, itemId, firstTry, confused, assisted) =>
                  handleAttemptLog(
                    activePlayMeta.area,
                    activePlayMeta.skillId,
                    ok,
                    itemId,
                    firstTry,
                    confused,
                    assisted,
                    {
                      mechanic: activeRoundPlan?.mechanic ?? activePlayMeta.primaryMechanic,
                      memoryVariant: activePlayMeta.memoryVariant,
                      writingMode: activePlayMeta.levelParams?.writingMode,
                      sessionId: `sess_live_${sessionKeyRef.current}`,
                    },
                  )
                }
                onGameComplete={(stars, accuracy, totalItems) =>
                  finishSession(activePlayMeta, stars, accuracy, totalItems)
                }
              />
            )}

            {activePlayMeta.gameFamily === 'puzzle' && (
              <PuzzleGame
                key={sessionKeyRef.current}
                difficulty={activePlayMeta.puzzleDifficultyOverride ?? currentDifficulty}
                puzzlePiecesOverride={activePlayMeta.puzzlePiecesOverride}
                worldId={activeWorldId}
                learningAids={getLearningAids(activeProfile,activePlayMeta.area)}
                hintSignal={hintSignal}
                onPromptChange={(text)=>{if(canAcceptGameEvent())setPromptText(text);}}
                onCompanionMood={(mood)=>{if(canAcceptGameEvent())setCompanionMood(mood);}}
                onAttemptLog={(ok, itemId, firstTry, confused, assisted) =>
                  handleAttemptLog(
                    activePlayMeta.area,
                    activePlayMeta.skillId,
                    ok,
                    itemId,
                    firstTry,
                    confused,
                    assisted,
                    {
                      mechanic: activeRoundPlan?.mechanic ?? activePlayMeta.primaryMechanic,
                      memoryVariant: activePlayMeta.memoryVariant,
                      writingMode: activePlayMeta.levelParams?.writingMode,
                      sessionId: `sess_live_${sessionKeyRef.current}`,
                    },
                  )
                }
                onGameComplete={(stars, accuracy, totalItems) =>
                  finishSession(activePlayMeta, stars, accuracy, totalItems)
                }
              />
            )}

            {activePlayMeta.gameFamily === 'logic' && (
              <LogicPatternGame
                key={sessionKeyRef.current}
                roundNumber={round}
                difficulty={currentDifficulty}
                worldId={activeWorldId}
                learningAids={getLearningAids(activeProfile,activePlayMeta.area)}
                hintSignal={hintSignal}
                logicKindOverride={activeRoundPlan?.logicKind ?? activePlayMeta.logicKindOverride}
                onPromptChange={(text)=>{if(canAcceptGameEvent())setPromptText(text);}}
                onCompanionMood={(mood)=>{if(canAcceptGameEvent())setCompanionMood(mood);}}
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
                    {
                      mechanic: activeRoundPlan?.logicKind ?? activeRoundPlan?.mechanic ?? activePlayMeta.primaryMechanic,
                      memoryVariant: activePlayMeta.memoryVariant,
                      writingMode: activePlayMeta.levelParams?.writingMode,
                      sessionId: `sess_live_${sessionKeyRef.current}`,
                    },
                  )
                }
              />
            )}

            {activePlayMeta.gameFamily === 'story' && activePlayMeta.storyId && (
              <InteractiveStoryGame
                key={sessionKeyRef.current}
                learningAids={getLearningAids(activeProfile,activePlayMeta.area)}
                hintSignal={hintSignal}
                storyId={activePlayMeta.storyId}
                onPromptChange={(text)=>{if(canAcceptGameEvent())setPromptText(text);}}
                onCompanionMood={(mood)=>{if(canAcceptGameEvent())setCompanionMood(mood);}}
                onWorldChange={(wId) => {if(canAcceptGameEvent())setActiveWorldId(wId);}}
                onAttemptLog={(ok, itemId, firstTry, confused, assisted) =>
                  handleAttemptLog(
                    activePlayMeta.area,
                    activePlayMeta.skillId,
                    ok,
                    itemId,
                    firstTry,
                    confused,
                    assisted,
                    {
                      mechanic: activeRoundPlan?.mechanic ?? activePlayMeta.primaryMechanic,
                      memoryVariant: activePlayMeta.memoryVariant,
                      writingMode: activePlayMeta.levelParams?.writingMode,
                      sessionId: `sess_live_${sessionKeyRef.current}`,
                    },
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

      {/* ==================== SESSION CELEBRATION ==================== */}
      {sessionResult && (
        <SessionResultCard
          outfitId={activeProfile.outfitId}
          rewardProfile={activeProfile}
          learningRewards={isLearningRewardArea(sessionResult.area)}
          grantedReward={sessionResult.grantedReward}
          shortSessionProgress={sessionResult.shortSessionProgress}
          creditedStars={sessionResult.creditedStars}
          onOpenRewards={(target)=>{setSessionResult(null);router.navigate(target?{kind:'album',section:target.section,focus:target}:{kind:'album'},{replace:true});}}
          stars={sessionResult.stars}
          worldId={activeWorldId}
          unlockedReward={sessionResult.unlockedReward}
          isNewReward={sessionResult.isNewReward}
          companionId={activeProfile.companionId}
          accessoryId={activeProfile.accessoryId}
          showCompanion={activeProfile.accessibility.showCompanion}
          subtitle={sessionResult.subtitle}
          reducedMotion={activeProfile.accessibility.reducedMotion}
          nextLevelTitle={sessionResult.lastMeta.levelParams?.writingMode&&!sessionResult.lastMeta.studyTopicId?(nextWritingMode(sessionResult.lastMeta.levelParams.writingMode,activeProfile.itemMastery)===sessionResult.lastMeta.levelParams.writingMode?'Seguir escribiendo':sessionResult.lastMeta.levelParams.writingMode==='word'?'Avanzar: completa oraciones':'Avanzar: escribe oraciones'):sessionResult.lastMeta.studyTopicId&&getStudyTopic(sessionResult.lastMeta.studyTopicId)?(getTopicStatus(getStudyTopic(sessionResult.lastMeta.studyTopicId)!,activeProfile).ready?'Repasar · ':'Seguir · ')+nextStudyStep(getStudyTopic(sessionResult.lastMeta.studyTopicId)!,activeProfile).label:sessionResult.lastMeta.monoMode?.type === 'family' || sessionResult.lastMeta.monoMode?.type === 'single' ? 'Seguir con '+sessionResult.lastMeta.monoMode.value : sessionResult.continuation.label}
          onNextLevel={() => {
            const topic=getStudyTopic(sessionResult.lastMeta.studyTopicId);
            if(topic){launchStudyTopic(topic);return;}
            if(sessionResult.lastMeta.levelParams?.writingMode){launchWriting(nextWritingMode(sessionResult.lastMeta.levelParams.writingMode,activeProfile.itemMastery));return;}
            if(sessionResult.lastMeta.writingCategory==='numeros'&&sessionResult.lastMeta.levelParams?.targetItemIds?.some(id=>/^num_(?:[1-9][0-9])$/.test(id))){launchTwoDigits();return;}
            const nextAction = sessionResult.continuation;
            if (nextAction.level && nextAction.kind === 'next_level') {
              launchLevel(nextAction.level,nextAction.returnToLevelId);
            } else {
              const next = buildMetaFromAction(nextAction);
              const previous = sessionResult.lastMeta;
              // A free-practice continuation retains the exact selected family, syllable,
              // writing category, story, memory variant and puzzle parameters.
              if (nextAction.area === previous.area && !nextAction.level) {
                launchPlayMeta({
                  ...previous,
                  primaryMechanic: (previous.levelParams?.mathMax??0)>20?previous.primaryMechanic:nextAction.mechanic,
                  mathKind: previous.gameFamily === 'math' ? ((previous.levelParams?.mathMax??0)>20?previous.mathKind:nextAction.mechanic as MathGameKind) : previous.mathKind,
                  literacyKind: previous.gameFamily === 'literacy' ? nextAction.mechanic as LiteracyGameKind : previous.literacyKind,
                  logicKindOverride: previous.gameFamily === 'logic' ? nextAction.mechanic as LogicKind : previous.logicKindOverride,
                  levelDifficultyOverride: previous.levelDifficultyOverride,
                }, true);
              } else {
                launchPlayMeta(next, true);
              }
            }
          }}
          tracePractice={sessionResult.lastMeta.primaryMechanic==='trace'}
          onReturnActivity={()=>handleGoBack(true)}
          onPlayAgain={() => launchPlayMeta(sessionResult.lastMeta, true)}
          onHome={() => {
            setSessionResult(null);
            router.goHome(true);
          }}
        />
      )}

      {/* Exit Confirmation Modal during active game with progress */}
      <ExitConfirmModal
        personalized={activeProfile.rewardProgress?.customWardrobe}
        wardrobe={activeProfile.rewardProgress?.wardrobe}
        outfitId={activeProfile.outfitId}
        accessoryId={activeProfile.accessoryId}
        worldId={activeWorldId}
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
            if(target.kind==='home')router.goHome(true);
            else router.goBack(true);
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
          onCancel={() => {setShowAdultGate(false);router.closeOverlay();}}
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
