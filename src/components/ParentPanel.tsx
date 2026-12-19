import { CloudBackupPanel } from './CloudBackupPanel';
import type { CloudBackupController } from '../cloud/useCloudBackup';
import { AUDIO_AID_LABELS,VISUAL_AID_LABELS,getLearningAids,normalizeLearningAids } from '../engine/learningAids';
import { LearningItemLabel } from '../art/LearningItemLabel';
import { starBalance, ALL_WEARABLES, SLOTS, REWARD_PACES, RARITIES, isEarned, rewardEconomy, setRewardPace, relockWearables, wearableRarity, progressForPrize } from '../data/motivation';
import { WearableIcon } from '../art/WardrobeArt';
import { originalDesign } from '../data/originalWardrobeDesigns';
import type { RewardPace } from '../types/lea';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { ThematicCompanion } from '../art/ThematicCompanion';
import { WorldPreferences } from './WorldPreferences';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  Download,
  Globe2,
  HardDriveDownload,
  Lock,
  Plus,
  ShieldCheck,
  Sliders,
  Sparkles,
  Star,
  Trash2,
  Upload,
  User,
  Volume2,
  Wand2,
  X,
} from 'lucide-react';
import { ADVENTURE_LEVELS, ALL_AREAS, getNextRecommendedLevel } from '../data/levels';
import { WORLD_LIST } from '../data/worlds';
import { VOICE_PACK_LIST } from '../audio/voiceCatalog';
import { audioEngine } from '../audio/audioEngine';
import { getAdaptiveReviewItems, getPracticeSuggestions } from '../engine/adaptive';
import { createDefaultProfile, parseBackupJson, serializeBackupJson } from '../storage/storage';
import { CompanionArt } from '../art/CompanionArt';
import { PWAInstallButton } from '../pwa/PWAInstallButton';
import {
  AreaId,
  DifficultyMode,
  LeaDatabase,
  Profile,
  VoiceId,
  WorldId,
  WorldPreferenceGroup,
} from '../types/lea';

interface GateProps {
  onUnlock: () => void;
  onCancel: () => void;
}

export const AdultGateModal: React.FC<GateProps> = ({ onUnlock, onCancel }) => {
  const [holdPct, setHoldPct] = useState(0);
  const holdIntervalRef = useRef<number | null>(null);
  const [mathAnswer, setMathAnswer] = useState('');
  const [mathError, setMathError] = useState(false);

  const challenge = useMemo(() => {
    const a = 6 + Math.floor(Math.random() * 6);
    const b = 4 + Math.floor(Math.random() * 6);
    return { a, b, sum: a + b };
  }, []);

  useEffect(() => {
    return () => {
      if (holdIntervalRef.current) window.clearInterval(holdIntervalRef.current);
    };
  }, []);

  const startHold = () => {
    if (holdIntervalRef.current) window.clearInterval(holdIntervalRef.current);
    const started = Date.now();
    holdIntervalRef.current = window.setInterval(() => {
      const pct = Math.min(100, ((Date.now() - started) / 1200) * 100);
      setHoldPct(pct);
      if (pct >= 100) {
        if (holdIntervalRef.current) window.clearInterval(holdIntervalRef.current);
        onUnlock();
      }
    }, 30);
  };

  const cancelHold = () => {
    if (holdIntervalRef.current) {
      window.clearInterval(holdIntervalRef.current);
      holdIntervalRef.current = null;
    }
    setHoldPct(0);
  };

  const handleMathSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Number(mathAnswer.trim()) === challenge.sum) {
      onUnlock();
    } else {
      setMathError(true);
    }
  };

  return (
    <div
      className="lea-adult-gate fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-3 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Acceso para padres y madres"
    >
      <div className="lea-card lea-adult-gate-card w-full max-w-lg p-4">
        <div className="lea-adult-gate-header flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700">
            <Lock className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Zona de Padres</h2>
            <p className="text-sm text-slate-600">Solo para adultos (progreso, voces y ajustes)</p>
          </div>
        </div>

        <div className="lea-adult-gate-body mt-5 space-y-4">
          <div className="lea-adult-gate-hold space-y-3">
            <button
              type="button"
              onPointerDown={startHold}
              onPointerUp={cancelHold}
              onPointerLeave={cancelHold}
              onPointerCancel={cancelHold}
              className="relative w-full overflow-hidden rounded-2xl bg-indigo-600 px-5 py-4 text-center text-base font-bold text-white shadow-md select-none active:scale-[0.99]"
            >
              <span
                className="pointer-events-none absolute inset-y-0 left-0 bg-emerald-500/80 transition-[width] duration-75"
                style={{ width: `${holdPct}%` }}
              />
              <span className="relative z-10">
                Mantén presionado aquí 1 segundo para entrar
              </span>
            </button>

            <div className="lea-adult-gate-divider relative flex items-center justify-center text-xs font-bold uppercase tracking-wider text-slate-400">
              <span className="bg-white px-3">o responde esta suma</span>
            </div>
          </div>

          <div className="lea-adult-gate-math space-y-2">
            <form onSubmit={handleMathSubmit} className="flex flex-wrap items-center gap-2">
              <label htmlFor="adult-math-input" className="text-base font-bold text-slate-700">
                ¿Cuánto es {challenge.a} + {challenge.b}?
              </label>
              <input
                id="adult-math-input"
                type="number"
                inputMode="none"
                value={mathAnswer}
                onChange={(e) => {
                  setMathAnswer(e.target.value);
                  setMathError(false);
                }}
                className="w-20 rounded-xl border-2 border-slate-200 px-3 py-2 text-center text-lg font-bold text-slate-800 focus:border-indigo-500 focus:outline-none"
                placeholder="?"
              />
              <button
                type="submit"
                className="rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-700"
              >
                Entrar
              </button>
            </form>
            <div className="lea-parent-keypad" aria-label="Teclado numérico">{[1,2,3,4,5,6,7,8,9,0].map(n=><button type="button" key={n} onClick={()=>{setMathAnswer(v=>(v+String(n)).slice(0,3));setMathError(false)}}>{n}</button>)}<button type="button" aria-label="Borrar número" onClick={()=>setMathAnswer(v=>v.slice(0,-1))}>⌫</button></div>
            {mathError && (
              <p className="text-xs font-semibold text-rose-600">
                Intenta de nuevo con el resultado correcto.
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="lea-adult-gate-cancel mt-5 w-full rounded-xl bg-slate-100 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-200"
        >
          Volver al juego
        </button>
      </div>
    </div>
  );
};

interface ParentPanelProps {
  db: LeaDatabase;
  cloudBackup: CloudBackupController;
  activeProfile: Profile;
  saveError?: string | null;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onSwitchProfile: (profileId: string) => void;
  onAddProfile: (profile: Profile) => void;
  onDeleteProfile: (profileId: string) => void;
  onImportDatabase: (db: LeaDatabase) => Promise<{ok:boolean;error?:string}>;
  onReopenOnboarding?: () => void;
  onClose: () => void;
}

type ParentTab = 'premios' | 'inicio' | 'progreso' | 'perfiles' | 'aprendizaje' | 'voz' | 'mundos' | 'accesibilidad' | 'respaldo';

const DIFF_LABELS: Record<DifficultyMode, string> = {
  auto: 'Automático (Adaptativo)',
  principiante: '1 · Principiante',
  facil: '2 · Fácil',
  intermedio: '3 · Intermedio',
  avanzado: '4 · Avanzado',
  experto: '5 · Experto',
};

export const ParentPanel: React.FC<ParentPanelProps> = ({
  db,
  cloudBackup,
  activeProfile,
  saveError,
  onUpdateProfile,
  onSwitchProfile,
  onAddProfile,
  onDeleteProfile,
  onImportDatabase,
  onReopenOnboarding,
  onClose,
}) => {
  const [tab, setTab] = useState<ParentTab>('inicio');
  const [voiceCounts, setVoiceCounts] = useState<Record<VoiceId, number>>({
    'femenina-natural': 0,
    masculina: 0,
  });
  const [downloadingVoiceId, setDownloadingVoiceId] = useState<VoiceId | null>(null);
  const [downloadProgress, setDownloadProgress] = useState({ loaded: 0, total: VOICE_PACK_LIST[0].recordedClipsCount });
  const [downloadStatusMsg, setDownloadStatusMsg] = useState<string | null>(null);
  const abortCtrlRef = useRef<AbortController | null>(null);
  const [pendingBackup,setPendingBackup]=useState<LeaDatabase|null>(null);
  const [restoringBackup,setRestoringBackup]=useState(false);
  const [importStatus, setImportStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState(6);
  const [newWorldPref, setNewWorldPref] = useState<WorldPreferenceGroup>('todas');
  const newCompanion: Profile['companionId'] = 'conejitaLuna';

  const [audioNotice, setAudioNotice] = useState<string | null>(() => audioEngine.getNotice().message);

  useEffect(() => {
    audioEngine.getAllOfflineVoiceCounts().then(setVoiceCounts).catch(() => {});
    return audioEngine.subscribeNotice((notice) => setAudioNotice(notice.message));
  }, []);

  useEffect(() => {
    return () => {
      abortCtrlRef.current?.abort();
    };
  }, []);

  const suggestions = useMemo(() => getPracticeSuggestions(activeProfile), [activeProfile]);
  const weakItems = useMemo(() => getAdaptiveReviewItems(activeProfile).slice(0, 8), [activeProfile]);
  const nextRecommended = useMemo(() => getNextRecommendedLevel(activeProfile), [activeProfile]);
  const completedLevelsCount = activeProfile.completedLevels?.length ?? 0;

  const handleDownloadOfflineVoice = async (voiceId: VoiceId) => {
    abortCtrlRef.current?.abort();
    const ctrl = new AbortController();
    abortCtrlRef.current = ctrl;
    setDownloadingVoiceId(voiceId);
    setDownloadStatusMsg(null);
    setDownloadProgress({ loaded: 0, total: VOICE_PACK_LIST[0].recordedClipsCount });

    try {
    const res = await audioEngine.downloadVoicePackOffline(
      voiceId,
      (loaded, total) => setDownloadProgress({ loaded, total }),
      ctrl.signal,
    );
    const updatedCounts = await audioEngine.getAllOfflineVoiceCounts();
    setVoiceCounts(updatedCounts);
    setDownloadingVoiceId(null);

    if (res.quotaExceeded) {
      setDownloadStatusMsg(
        'Memoria del dispositivo casi llena: se guardaron los clips que cupieron. Libera espacio e inténtalo de nuevo.',
      );
    } else if (res.aborted) {
      setDownloadStatusMsg(
        `Descarga pausada (${res.cached}/${res.total} clips guardados). Puedes continuar cuando gustes.`,
      );
    } else if(res.failed>0||res.cached!==res.total){
      setDownloadStatusMsg(`Descarga incompleta (${res.cached}/${res.total}). Revisa la conexión y vuelve a intentarlo.`);
    } else {
      setDownloadStatusMsg(
        `¡Voz guardada sin internet! ${res.cached}/${res.total} archivos MP3 listos en caché.`,
      );
    }
    }catch{setDownloadStatusMsg('No se pudo acceder al almacenamiento de audio. Revisa el espacio y vuelve a intentarlo.');setDownloadingVoiceId(null);}
  };

  const handleCancelDownload = () => {
    abortCtrlRef.current?.abort();
  };

  const handleExportJson = () => {
    const blob = new Blob([serializeBackupJson(db)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lea-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(()=>URL.revokeObjectURL(url),1000);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportStatus(null);
    setPendingBackup(null);
    try {
      const text = await file.text();
      const parsed = parseBackupJson(text);
      if (parsed.ok) {
        setPendingBackup(parsed.data);
      } else {
        setImportStatus({ ok: false, msg: parsed.error });
      }
    } catch {
      setImportStatus({ ok: false, msg: 'No se pudo leer el archivo seleccionado.' });
    }
    e.target.value = '';
  };

  const confirmRestore=async()=>{
    if(!pendingBackup||restoringBackup)return;
    setRestoringBackup(true);
    try{
      const result=await onImportDatabase(pendingBackup);
      setImportStatus({ok:result.ok,msg:result.ok?'Respaldo completo restaurado y guardado correctamente.':result.error??'No se pudo guardar el respaldo. Conserva tu archivo y vuelve a intentarlo.'});
      if(result.ok)setPendingBackup(null);
    }catch{setImportStatus({ok:false,msg:'No se pudo restaurar el respaldo.'});}
    finally{setRestoringBackup(false);}
  };

  const handleCreateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newName.trim();
    if (!clean) return;
    const created = createDefaultProfile({
      name: clean,
      age: newAge,
      worldPreference: newWorldPref,
      genderPref: newWorldPref === 'nina' ? 'nina' : newWorldPref === 'nino' ? 'nino' : 'neutro',
      onboardingCompleted: true,
    });
    onAddProfile(created);
    setNewName('');
  };

  const toggleWorldList = (field: 'favorites' | 'excluded' | 'customSelected', worldId: WorldId) => {
    onUpdateProfile((p) => {
      const current = p.worldRotation[field];
      const next = current.includes(worldId)
        ? current.filter((w) => w !== worldId)
        : [...current, worldId];
      return {
        ...p,
        worldRotation: {
          ...p.worldRotation,
          [field]: next,
        },
        updatedAt: Date.now(),
      };
    });
  };

  return (
    <div className="lea-parent-shell min-h-dvh bg-[#f5f2ee] text-slate-800" data-testid="parent-redesign">
      <div className="lea-parent-inner mx-auto max-w-5xl px-4 py-5 sm:px-6">
        {/* Header */}
        <header className="lea-parent-header mb-4 flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={()=>{if(tab==='inicio')onClose();else{setTab('inicio');window.scrollTo(0,0);}}}
              className="flex h-11 shrink-0 items-center gap-1.5 rounded-2xl bg-slate-900 px-3.5 text-sm font-bold text-white hover:bg-slate-800"
            >
              <ArrowLeft className="h-4 w-4" />
              {tab==='inicio'?'Volver a jugar':'Todos los ajustes'}
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-xl font-bold text-slate-900 sm:text-2xl">
                Ajustes para padres
              </h1>
              <p className="truncate text-xs font-semibold text-slate-500">
                Perfil activo: {activeProfile.name} ({activeProfile.age} años) · {starBalance(activeProfile)}★ disponibles
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {onReopenOnboarding && (
              <button
                type="button"
                onClick={onReopenOnboarding}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-100"
              >
                <Wand2 className="h-4 w-4" />
                Asistente inicial
              </button>
            )}
            {db.legacyMigrated && (
              <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                <ShieldCheck className="h-4 w-4" />
                Progreso anterior conservado
              </span>
            )}
          </div>
        </header>

        {saveError && (
          <div
            role="alert"
            className="mb-3 flex items-center gap-2 rounded-2xl border border-rose-300 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-800"
          >
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>Aviso de guardado local: {saveError}</span>
          </div>
        )}

        {tab==='inicio'&&<div className="lea-parent-home space-y-2.5">
 <section className="lea-parent-overview"><div className="w-16 shrink-0"><ThematicCompanion worldId="hadas" companionId={activeProfile.companionId} outfitId={activeProfile.outfitId} wardrobe={activeProfile.rewardProgress?.wardrobe} personalized={activeProfile.rewardProgress?.customWardrobe} decorative reducedMotion/></div><div className="min-w-0 flex-1"><h2 className="text-lg font-black leading-tight">{activeProfile.name}</h2><p className="text-xs font-semibold text-[#574469]">{completedLevelsCount}/{ADVENTURE_LEVELS.length} niveles dominados · {starBalance(activeProfile)} ★ disponibles · {activeProfile.sessionLength} ejercicios/sesión</p></div></section>
 <h2 className="lea-parent-menu-title text-sm font-black">¿Qué quieres ajustar?</h2>
 <nav className="lea-parent-menu-grid" aria-label="Secciones del panel de padres">
 {([{id:'progreso',label:'Progreso',desc:'Qué aprendió y qué repasar',Icon:BarChart3},{id:'perfiles',label:'Perfiles',desc:'Nombre, edad y perfiles',Icon:User},{id:'aprendizaje',label:'Aprendizaje',desc:'Dificultad y ayudas',Icon:Sliders},{id:'voz',label:'Voz y sonidos',desc:'Voz, volumen y offline',Icon:Volume2},{id:'mundos',label:'Escenarios',desc:'Fantasía, aventuras o fijos',Icon:Globe2},{id:'accesibilidad',label:'Accesibilidad',desc:'Animación, vibración y guía',Icon:Sparkles},{id:'premios',label:'Premios y accesorios',desc:'Ritmo y accesorios',Icon:Star},{id:'respaldo',label:'Instalación y respaldo',desc:'Instalar, nube y JSON',Icon:HardDriveDownload}] as const).map(t=><button key={t.id} type="button" data-parent-tab={t.id} className="lea-parent-option" onClick={()=>{setTab(t.id);window.scrollTo(0,0)}}><span className="lea-parent-icon"><t.Icon size={20}/></span><span className="min-w-0 flex-1"><strong className="block truncate">{t.label}</strong><small className="block truncate text-slate-600">{t.desc}</small></span><span aria-hidden="true" className="text-slate-400">›</span></button>)}
 </nav></div>}

        {tab==='premios'&&<ParentRewards key={activeProfile.id} profile={activeProfile} onUpdate={onUpdateProfile}/>}
        {/* TAB 1: PROGRESO */}
        {tab === 'progreso' && (
          <div className="lea-parent-stack space-y-3">
            <section className="lea-parent-kpis">
              <div className="lea-parent-kpi rounded-2xl bg-white shadow-sm">
                <div className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                  Mapa de Aventuras
                </div>
                <div className="mt-0.5 text-xl font-bold text-indigo-700 tabular-nums">
                  {completedLevelsCount} / {ADVENTURE_LEVELS.length}
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-slate-600 truncate">
                  Siguiente: {nextRecommended.title}
                </div>
              </div>
              <div className="lea-parent-kpi rounded-2xl bg-white shadow-sm">
                <div className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                  Estrellas totales
                </div>
                <div className="mt-0.5 text-xl font-bold text-amber-600 tabular-nums">
                  {activeProfile.totalStarsEarned ?? 0}★
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-slate-600 truncate">
                  Disponibles: {starBalance(activeProfile)}★
                </div>
              </div>
              <div className="lea-parent-kpi rounded-2xl bg-white shadow-sm">
                <div className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                  Contenidos practicados
                </div>
                <div className="mt-0.5 text-xl font-bold text-emerald-700 tabular-nums">
                  {Object.keys(activeProfile.itemMastery ?? {}).length}
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-slate-600 truncate">
                  Letras, sílabas, palabras y núm.
                </div>
              </div>
              <div className="lea-parent-kpi rounded-2xl bg-white shadow-sm">
                <div className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                  Para repasar
                </div>
                <div className="mt-0.5 text-xl font-bold text-violet-700 tabular-nums">
                  {weakItems.length}
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-slate-600 truncate">
                  Prioridad adaptativa
                </div>
              </div>
            </section>

            {weakItems.length > 0 && (
              <section className="lea-parent-card rounded-3xl bg-white p-5 shadow-sm">
                <h2 className="mb-1 text-lg font-bold text-slate-900">
                  Qué necesita repasar
                </h2>
                <p className="mb-3 text-xs text-slate-500">
                  Si el sistema detecta una confusión específica (por ejemplo, mi ↔ me), genera más ejercicios con ese contraste.
                </p>
                <div className="lea-parent-grid-4 grid grid-cols-1 gap-2.5">
                  {weakItems.map((it) => {
                    const confPairs = Object.entries(it.confusions).sort((a, b) => b[1] - a[1]);
                    return (
                      <div key={it.itemId} className="lea-parent-subcard rounded-2xl border border-amber-200 bg-amber-50/50 p-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-base font-bold text-slate-900"><LearningItemLabel id={it.itemId}/></span>
                          <span className="rounded-lg bg-white px-2 py-0.5 text-xs font-bold text-amber-800">
                            Reciente {it.recentMastery}%
                          </span>
                        </div>
                        <div className="mt-1 text-[11px] text-slate-600">
                          Histórico: {it.historicalMastery}% · Intentos: {it.attempts}
                        </div>
                        {confPairs.length > 0 && (
                          <div className="mt-1.5 text-[11px] font-bold text-rose-700">
                            Confundido con: {confPairs.map(([k,v])=><span key={k} className="inline-flex items-center gap-1 mr-1"><LearningItemLabel id={k} small/> ({v})</span>)}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            <section className="lea-parent-card rounded-3xl bg-white p-5 shadow-sm">
              <h2 className="mb-2 flex items-center gap-2 text-lg font-bold text-slate-900">
                <Sparkles className="h-5 w-5 text-amber-500" />
                Qué practicar después
              </h2>
              <div className="lea-parent-grid-3 grid grid-cols-1 gap-2.5">
                {suggestions.map((s) => {
                  const areaInfo = ALL_AREAS.find((a) => a.id === s.area);
                  return (
                    <div
                      key={s.skillId}
                      className="lea-parent-subcard rounded-2xl border border-indigo-100 bg-indigo-50/60 p-3"
                    >
                      <div className="text-sm font-bold text-indigo-900">
                        {areaInfo?.title ?? s.area}
                      </div>
                      <p className="mt-1 text-xs font-medium text-slate-600">{s.focusItems?.length?'Practicar con apoyo visual:':s.reason}</p>{s.focusItems?.length?<div className="flex flex-wrap gap-2 mt-2 text-xs">{s.focusItems.map(id=><LearningItemLabel key={id} id={id} small/>)}</div>:null}
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="lea-parent-card rounded-3xl bg-white p-5 shadow-sm">
              <h2 className="mb-1 text-lg font-bold text-slate-900">
                Dominio por área educativa
              </h2>
              <p className="mb-3 text-xs text-slate-500">
                Distingue aciertos autónomos (sin pista) de aciertos asistidos. Si un área tiene menos de 6 intentos, se marca como “Datos insuficientes”.
              </p>

              <div className="lea-parent-grid-2 grid grid-cols-1 gap-2.5">
                {ALL_AREAS.map((area) => {
                  const sk = activeProfile.skills[area.skillId];
                  const attempts = sk?.attempts ?? 0;
                  const autonomousPct =
                    attempts > 0 ? Math.round(((sk?.firstTryCorrect ?? 0) / attempts) * 100) : 0;
                  const assistedCount = sk?.assistedCorrect ?? 0;
                  const confusions = sk
                    ? Object.entries(sk.confusions).sort((a, b) => b[1] - a[1]).slice(0, 3)
                    : [];

                  return (
                    <div key={area.id} className="lea-parent-subcard rounded-2xl border border-slate-200 p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="break-words text-sm font-bold text-slate-900">{area.title}</div>
                          <div className="text-[11px] text-slate-500">
                            Nivel adaptativo: {sk?.level ?? 1} / 5 · Sesiones: {sk?.sessionsCompleted ?? 0}
                          </div>
                        </div>
                        <span
                          className={`shrink-0 rounded-xl px-2 py-0.5 text-[11px] font-bold ${
                            attempts < 6
                              ? 'bg-slate-100 text-slate-600'
                              : (sk?.mastery ?? 0) >= 75
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {attempts < 6 ? 'Datos insuficientes' : `${sk?.mastery ?? 0}% dominio`}
                        </span>
                      </div>

                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-indigo-500 transition-all"
                          style={{
                            width: `${attempts < 6 ? Math.min(25, attempts * 4) : sk?.mastery ?? 0}%`,
                          }}
                        />
                      </div>

                      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] text-slate-600">
                        <span>Intentos: <strong>{attempts}</strong></span>
                        <span>Reciente: <strong>{sk?.recentMastery ?? 0}%</strong></span>
                        <span>Histórico: <strong>{sk?.historicalMastery ?? 0}%</strong></span>
                        <span>Autónomo 1er intento: <strong>{autonomousPct}%</strong></span>
                        <span>Con pista: <strong>{assistedCount}</strong></span>
                      </div>

                      {confusions.length > 0 && (
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px]">
                          <span className="font-semibold text-rose-700">Confusiones:</span>
                          {confusions.map(([pair, cnt]) => (
                            <span
                              key={pair}
                              className="rounded-lg bg-rose-50 px-2 py-0.5 font-bold text-rose-700"
                            >
                              <LearningItemLabel id={pair.split(/→|↔|\|/).pop()??pair} small/> ({cnt})
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: PERFILES Y NIVEL */}
        {tab === 'perfiles' && (
          <div className="lea-parent-stack space-y-4">
            <section className="lea-parent-card rounded-3xl bg-white p-5 shadow-sm">
              <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-slate-900">
                <User className="h-5 w-5 text-indigo-600" />
                Perfiles en este dispositivo
              </h2>
              <div className="lea-parent-grid-2 grid grid-cols-1 gap-2.5">
                {db.profiles.map((p) => {
                  const isCurrent = p.id === activeProfile.id;
                  return (
                    <div
                      key={p.id}
                      className={`lea-parent-subcard flex items-center justify-between gap-2.5 rounded-2xl border p-3 ${
                        isCurrent ? 'border-indigo-400 bg-indigo-50/70' : 'border-slate-200 bg-white'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onSwitchProfile(p.id)}
                        className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                      >
                        <div className="lea-profile-pet lea-parent-profile-pet w-12 shrink-0"><ThematicCompanion worldId="hadas" companionId={p.companionId} accessory={p.accessoryId} outfitId={p.outfitId} decorative reducedMotion /></div>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-bold text-slate-900">
                            {p.name} {isCurrent && <span className="text-xs text-indigo-600">(Activo)</span>}
                          </div>
                          <div className="truncate text-xs text-slate-500">
                            {p.age} años · Mundos: {p.worldRotation.preference}
                          </div>
                        </div>
                      </button>
                      {db.profiles.length > 1 && (
                        <button
                          type="button"
                          onClick={() => onDeleteProfile(p.id)}
                          aria-label={`Eliminar perfil ${p.name}`}
                          className="shrink-0 rounded-xl p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              <form onSubmit={handleCreateProfile} className="lea-parent-profile-form mt-3 rounded-2xl bg-slate-50 p-3.5">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Nombre (ej. Mateo)"
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold"
                />
                <select
                  value={newAge}
                  onChange={(e) => setNewAge(Number(e.target.value))}
                  aria-label="Edad del nuevo perfil"
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold"
                >
                  {[4, 5, 6, 7, 8].map((a) => (
                    <option key={a} value={a}>{a} años</option>
                  ))}
                </select>
                <select
                  value={newWorldPref}
                  onChange={(e) => setNewWorldPref(e.target.value as WorldPreferenceGroup)}
                  aria-label="Preferencia de mundos"
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold"
                >
                  <option value="nina">Mundos Niña</option>
                  <option value="nino">Mundos Niño</option>
                  <option value="todas">Todos los mundos</option>
                </select>
                <button
                  type="submit"
                  className="flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-indigo-600 px-3.5 py-2 text-sm font-bold text-white hover:bg-indigo-700"
                >
                  <Plus className="h-4 w-4" />
                  Crear perfil
                </button>
                <p className="lea-parent-form-note text-[11px] font-bold text-slate-500">Puedes elegir una de las ocho mascotas en Tesoros.</p>
              </form>
            </section>

          </div>
        )}
        {tab==='aprendizaje'&&(<div className="lea-parent-stack space-y-3">
            {/* Difficulty, Session Mode & Unlock Controls */}
            <section className="lea-parent-card rounded-2xl bg-white p-3.5 shadow-sm">
              <h2 className="mb-2 text-base font-bold text-slate-900">
                Ritmo de aprendizaje de {activeProfile.name}
              </h2>

              <div className="lea-parent-grid-2 grid grid-cols-2 gap-2.5">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Modo de dificultad global
                  </label>
                  <select
                    value={activeProfile.difficultyMode}
                    onChange={(e) =>
                      onUpdateProfile((p) => ({
                        ...p,
                        difficultyMode: e.target.value as DifficultyMode,
                        updatedAt: Date.now(),
                      }))
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-800"
                  >
                    {(Object.keys(DIFF_LABELS) as DifficultyMode[]).map((m) => (
                      <option key={m} value={m}>{DIFF_LABELS[m]}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Ejercicios por sesión
                  </label>
                  <div className="flex gap-1.5">
                    {([4, 6, 8] as const).map((len) => (
                      <button
                        key={len}
                        type="button"
                        onClick={() =>
                          onUpdateProfile((p) => ({ ...p, sessionLength: len, updatedAt: Date.now() }))
                        }
                        className={`flex-1 rounded-xl py-2 text-xs font-bold ${
                          activeProfile.sessionLength === len
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {len} rondas
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lea-parent-grid-2 mt-2.5 grid grid-cols-1 gap-2">
                <label className="lea-parent-toggle flex cursor-pointer items-start justify-between gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <div>
                    <div className="text-sm font-bold text-slate-800">
                      Desbloquear todos los niveles (Práctica libre)
                    </div>
                    <div className="text-xs text-slate-500">
                      Permite abrir cualquiera de los 165 niveles del mapa sin esperar prerrequisitos.
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={Boolean(activeProfile.parentUnlockAllLevels)}
                    onChange={(e) =>
                      onUpdateProfile((p) => ({
                        ...p,
                        parentUnlockAllLevels: e.target.checked,
                        updatedAt: Date.now(),
                      }))
                    }
                    className="mt-0.5 h-5 w-5 shrink-0 accent-indigo-600"
                  />
                </label>

                <label className="lea-parent-toggle flex cursor-pointer items-start justify-between gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <div>
                    <div className="text-sm font-bold text-slate-800">
                      Mantener una sola mecánica fija por sesión
                    </div>
                    <div className="text-xs text-slate-500">
                      Si está desactivado, LEA alterna mecánicas compatibles entre rondas para mayor variedad.
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={Boolean(activeProfile.fixedMechanicMode)}
                    onChange={(e) =>
                      onUpdateProfile((p) => ({
                        ...p,
                        fixedMechanicMode: e.target.checked,
                        updatedAt: Date.now(),
                      }))
                    }
                    className="mt-0.5 h-5 w-5 shrink-0 accent-indigo-600"
                  />
                </label>
              </div>

              <section className="lea-parent-card mt-2.5 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-3" data-learning-aids>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900">Ayudas por materia</h3>
                  <button type="button" className="rounded-xl bg-white px-2.5 py-1 text-xs font-bold text-indigo-700" onClick={()=>onUpdateProfile(p=>({...p,learningAids:normalizeLearningAids(undefined),updatedAt:Date.now()}))}>Restablecer ayudas recomendadas</button>
                </div>
                <p className="mt-0.5 text-[11px] text-slate-600">Se guardan para {activeProfile.name} en todas las sesiones. No cambian la dificultad; en conteo sin ayuda no se lee el total y en escritura se conserva el modelo tenue.</p>
                <div className="lea-parent-aids-grid mt-2 grid gap-2">
                  {ALL_AREAS.map(area=>{
                    const aids=getLearningAids(activeProfile,area.id);
                    return <div key={area.id} className="lea-parent-aid-card rounded-xl bg-white p-2.5" data-aid-area={area.id}>
                      <h4 className="mb-1.5 text-xs font-bold text-slate-800">{area.title}</h4>
                      <div className="lea-parent-aid-selects">
                        <label className="block text-[11px] font-semibold text-slate-600">Auditiva
                          <select aria-label={'Ayuda auditiva para '+area.title} data-aid-audio={area.id} value={aids.audio} className="mt-0.5 w-full rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-800" onChange={e=>{const audio=e.target.value as typeof aids.audio;onUpdateProfile(p=>({...p,learningAids:{...p.learningAids,[area.id]:{...getLearningAids(p,area.id),audio}},updatedAt:Date.now()}));}}>
                            {Object.entries(AUDIO_AID_LABELS).map(([id,label])=><option key={id} value={id}>{label}</option>)}
                          </select>
                        </label>
                        <label className="block text-[11px] font-semibold text-slate-600">Visual
                          <select aria-label={'Ayuda visual para '+area.title} data-aid-visual={area.id} value={aids.visual} className="mt-0.5 w-full rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-800" onChange={e=>{const visual=e.target.value as typeof aids.visual;onUpdateProfile(p=>({...p,learningAids:{...p.learningAids,[area.id]:{...getLearningAids(p,area.id),visual}},updatedAt:Date.now()}));}}>
                            {Object.entries(VISUAL_AID_LABELS).map(([id,label])=><option key={id} value={id}>{label}</option>)}
                          </select>
                        </label>
                      </div>
                    </div>;
                  })}
                </div>
              </section>

              <details className="mt-3">
                <summary className="mb-2 text-sm font-bold text-slate-700 cursor-pointer">Dificultad por materia (avanzado)</summary>
                <div className="lea-parent-grid-3 grid grid-cols-1 gap-2">
                  {ALL_AREAS.map((area) => (
                    <div key={area.id} className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-2.5 py-1.5">
                      <span className="truncate text-xs font-bold text-slate-700">{area.title}</span>
                      <select
                        value={activeProfile.areaDifficulty[area.id] ?? 'auto'}
                        onChange={(e) => {
                          const val = e.target.value as DifficultyMode;
                          onUpdateProfile((p) => ({
                            ...p,
                            areaDifficulty: { ...p.areaDifficulty, [area.id as AreaId]: val },
                            updatedAt: Date.now(),
                          }));
                        }}
                        aria-label={`Dificultad para ${area.title}`}
                        className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-bold text-slate-700"
                      >
                        {(Object.keys(DIFF_LABELS) as DifficultyMode[]).map((m) => (
                          <option key={m} value={m}>{DIFF_LABELS[m]}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </details>
            </section>
          </div>
        )}

        {/* TAB 3: VOZ Y AUDIO (STRICTLY 2 OFFICIAL RECORDED VOICES + PER-VOICE OFFLINE CACHE) */}
        {tab === 'voz' && (
          <div className="lea-parent-stack space-y-4">
            <section className="lea-parent-card rounded-3xl bg-white p-5 shadow-sm">
              <h2 className="mb-1 text-lg font-bold text-slate-900">
                Voces oficiales en español latinoamericano (2 voces grabadas)
              </h2>
              <p className="mb-3 text-xs text-slate-500">
                LEA usa {VOICE_PACK_LIST[0].recordedClipsCount.toLocaleString('es-MX')} archivos MP3 de Muse por voz. No usa la voz del sistema. Descarga la voz elegida para jugar sin internet.
              </p>

              {audioNotice && (
                <div
                  role="alert"
                  className="mb-3 rounded-2xl border border-amber-300 bg-amber-50 p-2.5 text-xs font-semibold text-amber-900"
                >
                  <strong>Aviso de reproducción:</strong> {audioNotice}
                </div>
              )}

              <div className="grid grid-cols-2 gap-2.5" data-testid="voice-selector-grid">
                {VOICE_PACK_LIST.map((pack) => {
                  const selected = activeProfile.audio.voiceId === pack.id;
                  const cached = voiceCounts[pack.id] ?? 0;
                  const isDownloadingThis = downloadingVoiceId === pack.id;
                  return (
                    <div
                      key={pack.id}
                      data-voice-card={pack.id}
                      className={`lea-parent-voice-card flex flex-col justify-between rounded-2xl border-2 p-3.5 ${
                        selected ? 'border-indigo-500 bg-indigo-50/70' : 'border-slate-200 bg-white'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="truncate text-sm font-bold text-slate-900">{pack.label}</span>
                          <span className="shrink-0 rounded-lg bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                            {pack.recordedClipsCount} MP3
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600">{pack.statusNote}</p>
                        <p className="mt-1 text-[11px] font-bold text-emerald-700">
                          Caché offline: {cached}/{pack.recordedClipsCount} · ~{pack.approxSizeMb} MB
                        </p>
                      </div>

                      <div className="mt-2 space-y-1.5">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              const nextAudio = { ...activeProfile.audio, voiceId: pack.id as VoiceId };
                              audioEngine.configure(nextAudio);
                              onUpdateProfile((p) => ({ ...p, audio: nextAudio, updatedAt: Date.now() }));
                            }}
                            className={`flex-1 rounded-xl py-2 text-xs font-bold ${
                              selected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {selected ? 'Voz activa' : 'Seleccionar'}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const nextAudio = { ...activeProfile.audio, voiceId: pack.id as VoiceId };
                              audioEngine.configure(nextAudio);
                              audioEngine.playSequence([
                                {
                                  clipFile: 'hello.mp3',
                                  text: '¡Hola! Elige un juego para aprender y divertirte.',
                                },
                              ]);
                            }}
                            className="flex items-center gap-1 rounded-xl bg-amber-400 px-2.5 py-2 text-xs font-bold text-amber-950"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                            Probar
                          </button>
                        </div>

                        {isDownloadingThis ? (
                          <div className="space-y-1 rounded-xl bg-white p-2 ring-1 ring-emerald-200">
                            <div className="flex items-center justify-between text-xs font-bold text-emerald-800">
                              <span>Descargando {downloadProgress.loaded}/{downloadProgress.total}...</span>
                              <button
                                type="button"
                                onClick={handleCancelDownload}
                                className="inline-flex items-center gap-1 rounded-lg bg-rose-100 px-2 py-0.5 text-rose-700"
                              >
                                <X className="h-3 w-3" />
                                Pausar
                              </button>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-emerald-100">
                              <div
                                className="h-full bg-emerald-500 transition-all"
                                style={{
                                  width: `${Math.round((downloadProgress.loaded / Math.max(1, downloadProgress.total)) * 100)}%`,
                                }}
                              />
                            </div>
                          </div>
                        ) : (
                          <button
                            type="button"
                            disabled={downloadingVoiceId !== null}
                            onClick={() => handleDownloadOfflineVoice(pack.id)}
                            className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-2.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
                          >
                            <HardDriveDownload className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">
                              {cached >= pack.recordedClipsCount
                                ? `Verificar caché (${pack.recordedClipsCount})`
                                : cached > 0
                                  ? `Continuar (${cached}/${pack.recordedClipsCount})`
                                  : `Descargar offline (${pack.recordedClipsCount})`}
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {downloadStatusMsg && (
                <p className="mt-2 rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800">
                  {downloadStatusMsg}
                </p>
              )}
            </section>

            {/* Volume, Ambient Music & Rate Controls */}
            <section className="lea-parent-card lea-parent-sliders grid grid-cols-2 gap-3 rounded-2xl bg-white p-3.5 shadow-sm lg:grid-cols-4">
              <div>
                <label className="flex justify-between text-sm font-bold text-slate-700">
                  <span>Volumen de voz</span>
                  <span>{Math.round(activeProfile.audio.voiceVolume * 100)}%</span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={activeProfile.audio.voiceVolume}
                  onChange={(e) => {
                    const voiceVolume = Number(e.target.value);
                    const next = { ...activeProfile.audio, voiceVolume };
                    audioEngine.configure(next);
                    onUpdateProfile((p) => ({ ...p, audio: next, updatedAt: Date.now() }));
                  }}
                  className="mt-1 w-full accent-indigo-600"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-sm font-bold text-slate-700">
                  <label htmlFor="parent-music-volume">Música ambiental</label>
                  <button
                    type="button"
                    data-testid="toggle-music-mute"
                    onClick={() => {
                      const musicVolume = activeProfile.audio.musicVolume > 0.01 ? 0 : 0.28;
                      const next = { ...activeProfile.audio, musicVolume };
                      audioEngine.configure(next);
                      onUpdateProfile((p) => ({ ...p, audio: next, updatedAt: Date.now() }));
                    }}
                    className="rounded-lg bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700"
                  >
                    {activeProfile.audio.musicVolume > 0.01
                      ? `${Math.round(activeProfile.audio.musicVolume * 100)}%`
                      : 'Silenciada'}
                  </button>
                </div>
                <input
                  id="parent-music-volume"
                  data-testid="music-volume-slider"
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={activeProfile.audio.musicVolume}
                  onChange={(e) => {
                    const musicVolume = Number(e.target.value);
                    const next = { ...activeProfile.audio, musicVolume };
                    audioEngine.configure(next);
                    onUpdateProfile((p) => ({ ...p, audio: next, updatedAt: Date.now() }));
                  }}
                  className="mt-1 w-full accent-indigo-600"
                />
                <p className="mt-1 text-[11px] text-slate-500">
                  Baja automáticamente cuando habla la voz.
                </p>
              </div>

              <div>
                <label className="flex justify-between text-sm font-bold text-slate-700">
                  <span>Volumen de efectos</span>
                  <span>{Math.round(activeProfile.audio.sfxVolume * 100)}%</span>
                </label>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={activeProfile.audio.sfxVolume}
                  onChange={(e) => {
                    const sfxVolume = Number(e.target.value);
                    const next = { ...activeProfile.audio, sfxVolume };
                    audioEngine.configure(next);
                    onUpdateProfile((p) => ({ ...p, audio: next, updatedAt: Date.now() }));
                  }}
                  className="mt-1 w-full accent-indigo-600"
                />
              </div>

              <div>
                <label className="flex justify-between text-sm font-bold text-slate-700">
                  <span>Velocidad de lectura</span>
                  <span>{activeProfile.audio.speechRate.toFixed(2)}×</span>
                </label>
                <input
                  type="range"
                  min={0.75}
                  max={1.15}
                  step={0.03}
                  value={activeProfile.audio.speechRate}
                  onChange={(e) => {
                    const speechRate = Number(e.target.value);
                    const next = { ...activeProfile.audio, speechRate };
                    audioEngine.configure(next);
                    onUpdateProfile((p) => ({ ...p, audio: next, updatedAt: Date.now() }));
                  }}
                  className="mt-1 w-full accent-indigo-600"
                />
              </div>
            </section>

            <section className="lea-parent-card lea-parent-muse-bar rounded-2xl bg-white p-3 shadow-sm">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-slate-800">Auditoría de audios para Muse</p>
                <p className="text-[11px] text-slate-600">Descarga las locuciones pendientes del catálogo y las detectadas en esta sesión (sin grabaciones ni progreso).</p>
              </div>
              <button type="button" data-testid="export-missing-audio" className="shrink-0 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white" onClick={()=>{const rows=audioEngine.exportMissingSpeech();const blob=new Blob([JSON.stringify(rows,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='LEA-audios-pendientes-Muse.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}}>Descargar lista de audios pendientes</button>
            </section>
          </div>
        )}

        {/* TAB 4: MUNDOS DINÁMICOS */}
        {tab === 'mundos' && (
          <div className="lea-parent-stack space-y-4">
            <section className="lea-parent-card rounded-3xl bg-white p-5 shadow-sm">
              <h2 className="mb-1 text-lg font-bold text-slate-900">
                Rotación dinámica de mundos (32 mundos)
              </h2>
              <p className="mb-3 text-xs text-slate-500">
                Los escenarios cambian automáticamente al pasar a una nueva actividad sin alterar el progreso ni la dificultad. Nunca cambian a mitad de un ejercicio.
              </p>

              <WorldPreferences settings={activeProfile.worldRotation} onChange={worldRotation=>onUpdateProfile(p=>({...p,worldRotation,updatedAt:Date.now()}))}/>
              <details className="mt-3"><summary className="text-sm font-bold cursor-pointer">Favoritos y exclusiones (avanzado)</summary>
              <div className="lea-parent-grid-4 mt-3 grid grid-cols-1 gap-2.5">
                {WORLD_LIST.map((w) => {
                  const isFav = activeProfile.worldRotation.favorites.includes(w.id);
                  const isExc = activeProfile.worldRotation.excluded.includes(w.id);
                  const isCustom = activeProfile.worldRotation.customSelected.includes(w.id);

                  return (
                    <div
                      key={w.id}
                      className="lea-parent-subcard rounded-2xl border p-3"
                      style={{
                        borderColor: w.palette.cardBorder,
                        backgroundColor: `${w.palette.badgeBg}66`,
                      }}
                    >
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900"><WorldObjectArt kind={w.rewardObject} size={32}/><span className="min-w-0 truncate">{w.name}</span></div>
                      <div className="text-[11px] font-semibold text-slate-500">
                        Grupo: {w.group === 'nina' ? 'Niña' : 'Niño'} · Premio: {w.rewardName}
                      </div>

                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleWorldList('favorites', w.id)}
                          className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold ${
                            isFav ? 'bg-amber-400 text-amber-950' : 'bg-white text-slate-600'
                          }`}
                        >
                          <Star className="h-3.5 w-3.5" />
                          Favorito
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWorldList('excluded', w.id)}
                          className={`rounded-lg px-2 py-1 text-xs font-bold ${
                            isExc ? 'bg-rose-600 text-white' : 'bg-white text-slate-600'
                          }`}
                        >
                          {isExc ? 'Oculto' : 'Activo'}
                        </button>
                        {activeProfile.worldRotation.preference === 'personalizado' && (
                          <button
                            type="button"
                            onClick={() => toggleWorldList('customSelected', w.id)}
                            className={`rounded-lg px-2 py-1 text-xs font-bold ${
                              isCustom ? 'bg-emerald-600 text-white' : 'bg-white text-slate-500'
                            }`}
                          >
                            {isCustom ? 'Incluido' : 'Incluir'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div></details>
            </section>
          </div>
        )}

        {/* TAB 5: ACCESIBILIDAD, PWA Y RESPALDO */}
        {tab === 'accesibilidad' && (
          <div className="lea-parent-stack space-y-4">
            <section className="lea-parent-card rounded-3xl bg-white p-5 shadow-sm">
              <h2 className="mb-2 text-lg font-bold text-slate-900">Accesibilidad sensorial</h2>
              <div className="lea-parent-grid-2 grid grid-cols-1 gap-2.5">
                {(
                  [
                    {
                      key: 'reducedMotion',
                      title: 'Reducir animaciones y partículas',
                      desc: 'Ideal para menor estímulo visual o ahorro de batería.',
                    },
                    {
                      key: 'quietAmbient',
                      title: 'Escenario tranquilo',
                      desc: 'Desactiva partículas flotantes en todos los mundos.',
                    },
                    {
                      key: 'showCompanion',
                      title: 'Mostrar acompañante animado',
                      desc: 'El personaje saluda, celebra y repite instrucciones al tocarlo.',
                    },
                    {
                      key: 'vibrationEnabled',
                      title: 'Vibración suave al acertar',
                      desc: 'Respuesta táctil ligera en tablets compatibles.',
                    },
                  ] as const
                ).map((item) => (
                  <label
                    key={item.key}
                    className="lea-parent-toggle flex cursor-pointer items-start justify-between gap-2.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-3"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-800">{item.title}</div>
                      <div className="text-xs text-slate-500">{item.desc}</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={activeProfile.accessibility[item.key]}
                      onChange={(e) =>
                        onUpdateProfile((p) => ({
                          ...p,
                          accessibility: {
                            ...p.accessibility,
                            [item.key]: e.target.checked,
                          },
                          updatedAt: Date.now(),
                        }))
                      }
                      className="mt-0.5 h-5 w-5 shrink-0 accent-indigo-600"
                    />
                  </label>
                ))}
              </div>
            </section>

          </div>
        )}
        {tab==='respaldo'&&(<div className="lea-parent-stack lea-parent-respaldo-grid">
            <CloudBackupPanel cloud={cloudBackup}/>
            <section className="lea-parent-card flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm">
              <div className="space-y-2">
                <h2 className="text-base font-bold leading-tight text-slate-900">Instalar LEA</h2>
                <p className="text-xs text-slate-600">
                  Instala LEA en la pantalla principal de la tablet Android o iPad para abrirla a pantalla completa y sin conexión.
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <PWAInstallButton />
                  <a
                    href="./juego-de-aprendizaje-exportable.html"
                    className="text-xs font-bold text-indigo-600 underline"
                  >
                    Versión clásica original
                  </a>
                </div>
              </div>

              <div className="space-y-2 border-t border-slate-100 pt-2">
                <h2 className="text-base font-bold leading-tight text-slate-900">Respaldo completo de LEA</h2>
                <p className="text-xs text-slate-600">
                  Exporta perfiles, aprendizaje, historial, ajustes, niveles, estrellas, logros, tesoros, vestidor, casita y compras en JSON. Los audios offline se descargan en cada dispositivo.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-slate-800"
                  >
                    <Download className="h-4 w-4" />
                    Exportar respaldo
                  </button>

                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-indigo-100 px-3 py-2 text-xs font-bold text-indigo-800 hover:bg-indigo-200">
                    <Upload className="h-4 w-4" />
                    Importar JSON
                    <input
                      type="file"
                      accept="application/json,.json"
                      disabled={restoringBackup}
                      onChange={handleImportFile}
                      className="hidden"
                    />
                  </label>
                </div>

                {pendingBackup&&(
                  <div role="group" aria-label="Confirmar restauración" data-testid="backup-confirm" className="space-y-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-slate-800">
                    <strong>Restaurar {pendingBackup.profiles.length} {pendingBackup.profiles.length===1?'perfil':'perfiles'}</strong>
                    <p>Este archivo reemplazará todos los perfiles y ajustes actuales. Exporta un respaldo de los datos actuales antes de continuar.</p>
                    <div className="flex flex-wrap gap-2">
                      <button type="button" disabled={restoringBackup} onClick={()=>void confirmRestore()} className="rounded-xl bg-indigo-700 px-3 py-2 font-bold text-white" data-testid="backup-restore-confirm">{restoringBackup?'Guardando…':'Restaurar respaldo completo'}</button>
                      <button type="button" disabled={restoringBackup} onClick={()=>setPendingBackup(null)} className="rounded-xl bg-white px-3 py-2 font-bold" data-testid="backup-restore-cancel">Cancelar</button>
                    </div>
                  </div>
                )}
                {importStatus && (
                  <div
                    className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold ${
                      importStatus.ok ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    {importStatus.msg}
                  </div>
                )}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};

function ParentRewards({profile,onUpdate}:{profile:Profile;onUpdate:(fn:(p:Profile)=>Profile)=>void}){
 const [slot,setSlot]=useState('all'),[world,setWorld]=useState('all'),[query,setQuery]=useState(''),[redesigned,setRedesigned]=useState(false),[mode,setMode]=useState<'owned'|'reset'>('owned'),[picked,setPicked]=useState<string[]>([]),[confirm,setConfirm]=useState(false);
 const e=rewardEconomy(profile);
 const owned=ALL_WEARABLES.filter(a=>isEarned(profile,a));
 const list=ALL_WEARABLES.filter(a=>(mode==='owned'?isEarned(profile,a):Object.prototype.hasOwnProperty.call(e.relocked,a.id))&&(slot==='all'||a.slot===slot)&&(world==='all'||a.world===world)&&(!redesigned||Boolean(originalDesign(a.id)))&&(a.name.toLocaleLowerCase('es').includes(query.toLocaleLowerCase('es').trim())));
 const visiblePicked=picked.filter(id=>list.some(a=>a.id===id));
 const clear=()=>{setPicked([]);setConfirm(false)};
 const filter=(fn:()=>void)=>{fn();clear()};
 return <div className="lea-parent-stack space-y-3" data-testid="parent-rewards">
  <section className="lea-parent-card rounded-3xl bg-white p-5 shadow-sm">
   <h2 className="text-lg font-black text-slate-900">Ritmo de recompensas</h2>
   <p className="text-xs text-slate-600">Los premios obtenidos se conservan. Las sesiones nuevas, la práctica de dificultades y los repasos espaciados aportan crédito; repetir por acumular aporta menos.</p>
   <div className="lea-parent-grid-2 mt-2 grid gap-2">{(Object.keys(REWARD_PACES) as RewardPace[]).map(pace=><button key={pace} type="button" data-reward-pace={pace} aria-pressed={e.pace===pace} className={'lea-parent-subcard rounded-xl border p-2.5 text-left '+(e.pace===pace?'border-indigo-600 bg-indigo-50':'border-slate-200')} onClick={()=>onUpdate(p=>({...p,rewardProgress:setRewardPace(p,pace),updatedAt:Date.now()}))}><strong className="text-xs">{REWARD_PACES[pace].label}{pace==='extendido'?' (recomendado)':''}</strong><span className="block text-[11px] text-slate-600">{REWARD_PACES[pace].thresholds.join(' · ')} sesiones válidas</span></button>)}</div>
   <p className="mt-2 text-[11px] text-slate-500">De común a mítico. Los premios superiores también piden evidencias de aprendizaje.</p>
  </section>
  <section className="lea-parent-card rounded-3xl bg-white p-5 shadow-sm">
   <h2 className="text-lg font-black text-slate-900">Administrar accesorios</h2>
   <p className="text-xs text-slate-600">{owned.length} de {ALL_WEARABLES.length} prendas disponibles. Puedes volver a bloquear las que elijas; no se borran avances, niveles, estrellas ni conocimientos. Si estaba puesta, se retira del atuendo.</p>
   <div className="my-2 flex flex-wrap items-center gap-2"><button type="button" aria-pressed={mode==='owned'} className="rounded-xl bg-indigo-100 px-3 py-1.5 text-xs font-bold" onClick={()=>filter(()=>setMode('owned'))}>Disponibles ({owned.length})</button><button type="button" aria-pressed={mode==='reset'} className="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold" onClick={()=>filter(()=>setMode('reset'))}>Por recuperar ({Object.keys(e.relocked).length})</button><label className="ml-auto flex items-center gap-1.5 text-xs font-bold"><input type="checkbox" checked={redesigned} onChange={ev=>filter(()=>setRedesigned(ev.target.checked))}/> Solo rediseñadas</label></div>
   <div className="lea-parent-grid-3 grid gap-2"><label className="text-xs font-bold">Categoría<select className="mt-0.5 block w-full rounded-lg border p-1.5" value={slot} onChange={ev=>filter(()=>setSlot(ev.target.value))}><option value="all">Todas</option>{SLOTS.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></label><label className="text-xs font-bold">Mundo<select className="mt-0.5 block w-full rounded-lg border p-1.5" value={world} onChange={ev=>filter(()=>setWorld(ev.target.value))}><option value="all">Todos</option>{WORLD_LIST.map(w=><option key={w.id} value={w.id}>{w.name}</option>)}</select></label><label className="text-xs font-bold">Buscar<input className="mt-0.5 block w-full rounded-lg border p-1.5" value={query} onChange={ev=>filter(()=>setQuery(ev.target.value))} placeholder="Nombre de la prenda"/></label></div>
   <div className="my-2 flex flex-wrap items-center gap-2"><button type="button" className="rounded-xl bg-slate-100 px-2.5 py-1.5 text-xs font-bold" onClick={()=>{setPicked(list.map(a=>a.id));setConfirm(false)}}>Seleccionar visibles ({list.length})</button><button type="button" className="rounded-xl bg-slate-100 px-2.5 py-1.5 text-xs" onClick={clear}>Deseleccionar</button><span className="text-xs">{visiblePicked.length} seleccionados</span></div>
   <div className="lea-parent-wearable-grid max-h-[55vh] overflow-y-auto">{list.map(a=><label key={a.id} className={'flex cursor-pointer flex-col items-center rounded-xl border p-2 text-center '+(picked.includes(a.id)?'border-indigo-600 bg-indigo-50':'border-slate-200')}><input type="checkbox" aria-label={a.name} checked={picked.includes(a.id)} onChange={ev=>{setConfirm(false);setPicked(old=>ev.target.checked?[...old,a.id]:old.filter(id=>id!==a.id))}}/><WearableIcon item={a}/><strong className="text-xs leading-tight">{a.name}</strong><span className="text-[10px] text-slate-600">{RARITIES[wearableRarity(a)]}</span>{mode==='reset'&&<small>{progressForPrize(profile,a).label}</small>}</label>)}</div>
   {!list.length&&<p className="py-3 text-sm text-slate-500">No hay prendas con estos filtros.</p>}
   {!confirm?<button type="button" data-testid="parent-relock-selected" disabled={!visiblePicked.length} className="mt-3 w-full rounded-xl bg-indigo-700 p-2.5 text-sm font-bold text-white disabled:opacity-40" onClick={()=>setConfirm(true)}>{mode==='owned'?'Volver a bloquear':'Restaurar'} {visiblePicked.length} accesorios</button>:<div role="alert" className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-3"><p className="text-xs">{mode==='owned'?'Las prendas seleccionadas deberán ganarse otra vez desde cero. Las compradas deberán volver a adquirirse. No se devuelve el precio anterior.':'Las prendas seleccionadas volverán a estar disponibles sin requisitos.'}</p><div className="mt-2 flex gap-2"><button type="button" className="rounded-xl bg-indigo-700 px-3 py-2 text-xs font-bold text-white" data-testid="parent-confirm-relock" onClick={()=>{onUpdate(p=>relockWearables(p,visiblePicked,mode==='reset'));clear()}}>Confirmar</button><button type="button" className="rounded-xl bg-white px-3 py-2 text-xs" onClick={()=>setConfirm(false)}>Cancelar</button></div></div>}
  </section>
 </div>;
}
