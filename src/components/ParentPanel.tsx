import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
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
} from 'lucide-react';
import { ADVENTURE_LEVELS, ALL_AREAS, getNextRecommendedLevel } from '../data/levels';
import { WORLD_LIST } from '../data/worlds';
import { VOICE_PACK_LIST } from '../audio/voiceCatalog';
import { audioEngine } from '../audio/audioEngine';
import { getAdaptiveReviewItems, getPracticeSuggestions } from '../engine/adaptive';
import { createDefaultProfile, parseBackupJson } from '../storage/storage';
import { COMPANIONS, CompanionArt } from '../art/CompanionArt';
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

/**
 * Adult Gate (§22): Prevents accidental child entry into settings.
 * Supports either pressing & holding for 1.2s OR answering a quick adult math question.
 */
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Acceso para padres y madres"
    >
      <div className="lea-card w-full max-w-md p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700">
            <Lock className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Zona de Padres</h2>
            <p className="text-sm text-slate-600">Solo para adultos (progreso, voces y ajustes)</p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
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

          <div className="relative flex items-center justify-center text-xs font-bold uppercase tracking-wider text-slate-400">
            <span className="bg-white px-3">o responde esta suma</span>
          </div>

          <form onSubmit={handleMathSubmit} className="flex items-center gap-2">
            <label htmlFor="adult-math-input" className="text-base font-bold text-slate-700">
              ¿Cuánto es {challenge.a} + {challenge.b}?
            </label>
            <input
              id="adult-math-input"
              type="number"
              inputMode="numeric"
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
          {mathError && (
            <p className="text-xs font-semibold text-rose-600">
              Intenta de nuevo con el resultado correcto.
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="mt-5 w-full rounded-xl bg-slate-100 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-200"
        >
          Volver al juego
        </button>
      </div>
    </div>
  );
};

interface ParentPanelProps {
  db: LeaDatabase;
  activeProfile: Profile;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onSwitchProfile: (profileId: string) => void;
  onAddProfile: (profile: Profile) => void;
  onDeleteProfile: (profileId: string) => void;
  onImportDatabase: (db: LeaDatabase) => void;
  onClose: () => void;
}

type ParentTab = 'progreso' | 'perfiles' | 'voz' | 'mundos' | 'respaldo';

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
  activeProfile,
  onUpdateProfile,
  onSwitchProfile,
  onAddProfile,
  onDeleteProfile,
  onImportDatabase,
  onClose,
}) => {
  const [tab, setTab] = useState<ParentTab>('progreso');
  const [cachedCount, setCachedCount] = useState(0);
  const [downloadingVoice, setDownloadingVoice] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState({ loaded: 0, total: 630 });
  const [importStatus, setImportStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  // New profile form
  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState(6);
  const [newWorldPref, setNewWorldPref] = useState<WorldPreferenceGroup>('todas');
  const [newCompanion, setNewCompanion] = useState<Profile['companionId']>('coral');

  const [audioNotice, setAudioNotice] = useState<string | null>(() => audioEngine.getNotice().message);

  useEffect(() => {
    audioEngine.getOfflineVoicePackCount().then(setCachedCount).catch(() => {});
    return audioEngine.subscribeNotice((notice) => setAudioNotice(notice.message));
  }, []);

  const suggestions = useMemo(() => getPracticeSuggestions(activeProfile), [activeProfile]);
  const weakItems = useMemo(() => getAdaptiveReviewItems(activeProfile).slice(0, 8), [activeProfile]);
  const nextRecommended = useMemo(() => getNextRecommendedLevel(activeProfile), [activeProfile]);
  const completedLevelsCount = activeProfile.completedLevels?.length ?? 0;

  const handleDownloadOfflineVoice = async () => {
    setDownloadingVoice(true);
    setDownloadProgress({ loaded: 0, total: 630 });
    const offlineVoiceId =
      activeProfile.audio.voiceId === 'masculina' ? 'masculina' : 'femenina-natural';
    const res = await audioEngine.downloadVoicePackOffline(offlineVoiceId, (loaded, total) => {
      setDownloadProgress({ loaded, total });
    });
    setCachedCount(res.cached);
    setDownloadingVoice(false);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lea-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseBackupJson(text);
      if (parsed.ok) {
        onImportDatabase(parsed.data);
        setImportStatus({ ok: true, msg: 'Respaldo restaurado correctamente.' });
      } else {
        setImportStatus({ ok: false, msg: parsed.error });
      }
    } catch {
      setImportStatus({ ok: false, msg: 'No se pudo leer el archivo seleccionado.' });
    }
    e.target.value = '';
  };

  const handleCreateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newName.trim();
    if (!clean) return;
    const created = createDefaultProfile({
      name: clean,
      age: newAge,
      worldPreference: newWorldPref,
      companionId: newCompanion,
      genderPref: newWorldPref === 'nina' ? 'nina' : newWorldPref === 'nino' ? 'nino' : 'neutro',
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
    <div className="min-h-dvh bg-slate-100 text-slate-800">
      <div className="mx-auto max-w-5xl px-4 py-5 sm:px-6">
        {/* Header */}
        <header className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex h-12 items-center gap-2 rounded-2xl bg-slate-900 px-4 text-sm font-bold text-white hover:bg-slate-800"
            >
              <ArrowLeft className="h-5 w-5" />
              Volver a jugar
            </button>
            <div>
              <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
                Panel de Padres · LEA 2.0
              </h1>
              <p className="text-xs font-semibold text-slate-500">
                Perfil activo: {activeProfile.name} ({activeProfile.age} años)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {db.legacyMigrated && (
              <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                <ShieldCheck className="h-4 w-4" />
                Progreso anterior conservado
              </span>
            )}
          </div>
        </header>

        {/* Navigation Tabs */}
        <nav className="mb-5 flex flex-wrap gap-2" aria-label="Secciones del panel de padres">
          {(
            [
              { id: 'progreso', label: 'Progreso', icon: BarChart3 },
              { id: 'perfiles', label: 'Perfiles y Nivel', icon: Sliders },
              { id: 'voz', label: 'Voz y Audio', icon: Volume2 },
              { id: 'mundos', label: 'Mundos Dinámicos', icon: Globe2 },
              { id: 'respaldo', label: 'Accesibilidad y App', icon: HardDriveDownload },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold transition ${
                  active
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* TAB 1: PROGRESO */}
        {tab === 'progreso' && (
          <div className="space-y-5">
            {/* Adventure Map Summary */}
            <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-3xl bg-white p-4 shadow-sm">
                <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Mapa de Aventuras
                </div>
                <div className="mt-1 text-2xl font-bold text-indigo-700 tabular-nums">
                  {completedLevelsCount} / {ADVENTURE_LEVELS.length} niveles
                </div>
                <div className="mt-1 text-xs font-semibold text-slate-600">
                  Siguiente sugerido: {nextRecommended.title}
                </div>
              </div>
              <div className="rounded-3xl bg-white p-4 shadow-sm">
                <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Ítems individuales seguidos
                </div>
                <div className="mt-1 text-2xl font-bold text-emerald-700 tabular-nums">
                  {Object.keys(activeProfile.itemMastery ?? {}).length}
                </div>
                <div className="mt-1 text-xs font-semibold text-slate-600">
                  Letras, sílabas, palabras, números y trazos
                </div>
              </div>
              <div className="rounded-3xl bg-white p-4 shadow-sm">
                <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  En cola de repaso adaptativo
                </div>
                <div className="mt-1 text-2xl font-bold text-amber-600 tabular-nums">
                  {weakItems.length}
                </div>
                <div className="mt-1 text-xs font-semibold text-slate-600">
                  Los generadores priorizan estos ítems automáticamente
                </div>
              </div>
            </section>

            {/* Individual Item Mastery & Active Confusions */}
            {weakItems.length > 0 && (
              <section className="rounded-3xl bg-white p-5 shadow-sm">
                <h2 className="mb-1 text-lg font-bold text-slate-900">
                  Elementos individuales a reforzar ahora
                </h2>
                <p className="mb-3 text-xs text-slate-500">
                  Si el sistema detecta una confusión específica (por ejemplo, mi ↔ me), genera más ejercicios con ese contraste.
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  {weakItems.map((it) => {
                    const confPairs = Object.entries(it.confusions).sort((a, b) => b[1] - a[1]);
                    return (
                      <div key={it.itemId} className="rounded-2xl border border-amber-200 bg-amber-50/50 p-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-base font-bold text-slate-900">{it.itemId}</span>
                          <span className="rounded-lg bg-white px-2 py-0.5 text-xs font-bold text-amber-800">
                            Reciente {it.recentMastery}%
                          </span>
                        </div>
                        <div className="mt-1 text-[11px] text-slate-600">
                          Histórico: {it.historicalMastery}% · Intentos: {it.attempts}
                        </div>
                        {confPairs.length > 0 && (
                          <div className="mt-1.5 text-[11px] font-bold text-rose-700">
                            Confundido con: {confPairs.map(([k, v]) => `${k} (${v})`).join(', ')}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Recommendations */}
            <section className="rounded-3xl bg-white p-5 shadow-sm">
              <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-slate-900">
                <Sparkles className="h-5 w-5 text-amber-500" />
                Sugerencias del motor adaptativo
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {suggestions.map((s) => {
                  const areaInfo = ALL_AREAS.find((a) => a.id === s.area);
                  return (
                    <div
                      key={s.skillId}
                      className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-3.5"
                    >
                      <div className="text-sm font-bold text-indigo-900">
                        {areaInfo?.title ?? s.area}
                      </div>
                      <p className="mt-1 text-xs font-medium text-slate-600">{s.reason}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Skill Mastery Table */}
            <section className="rounded-3xl bg-white p-5 shadow-sm">
              <h2 className="mb-1 text-lg font-bold text-slate-900">
                Dominio por área educativa
              </h2>
              <p className="mb-4 text-xs text-slate-500">
                Distingue aciertos autónomos (sin pista) de aciertos asistidos. Si un área tiene
                menos de 6 intentos, se marca como “Datos insuficientes”.
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ALL_AREAS.map((area) => {
                  const sk = activeProfile.skills[area.skillId];
                  const attempts = sk?.attempts ?? 0;
                  const autonomousPct =
                    attempts > 0 ? Math.round(((sk?.firstTryCorrect ?? 0) / attempts) * 100) : 0;
                  const assistedCount = sk?.assistedCorrect ?? 0;
                  const confusions = sk ? Object.entries(sk.confusions).sort((a, b) => b[1] - a[1]).slice(0, 3) : [];

                  return (
                    <div
                      key={area.id}
                      className="rounded-2xl border border-slate-200 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="text-base font-bold text-slate-900">{area.title}</div>
                          <div className="text-xs text-slate-500">
                            Nivel adaptativo: {sk?.level ?? 1} / 5 · Sesiones: {sk?.sessionsCompleted ?? 0}
                          </div>
                        </div>
                        <span
                          className={`rounded-xl px-2.5 py-1 text-xs font-bold ${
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

                      <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-indigo-500 transition-all"
                          style={{ width: `${attempts < 6 ? Math.min(25, attempts * 4) : sk?.mastery ?? 0}%` }}
                        />
                      </div>

                      <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                        <span>Intentos: <strong>{attempts}</strong></span>
                        <span>Reciente: <strong>{sk?.recentMastery ?? 0}%</strong></span>
                        <span>Histórico: <strong>{sk?.historicalMastery ?? 0}%</strong></span>
                        <span>Autónomo 1er intento: <strong>{autonomousPct}%</strong></span>
                        <span>Con pista: <strong>{assistedCount}</strong></span>
                        <span>Estrellas: <strong>{activeProfile.areaStars[area.id] ?? 0}</strong></span>
                      </div>

                      {confusions.length > 0 && (
                        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
                          <span className="font-semibold text-rose-700">Confusiones frecuentes:</span>
                          {confusions.map(([pair, cnt]) => (
                            <span
                              key={pair}
                              className="rounded-lg bg-rose-50 px-2 py-0.5 font-bold text-rose-700"
                            >
                              {pair} ({cnt})
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Recent Sessions */}
            <section className="rounded-3xl bg-white p-5 shadow-sm">
              <h2 className="mb-3 text-lg font-bold text-slate-900">Sesiones recientes</h2>
              {activeProfile.sessions.length === 0 ? (
                <p className="text-sm text-slate-500">
                  Aún no hay sesiones completadas en este perfil.
                </p>
              ) : (
                <div className="space-y-2">
                  {activeProfile.sessions.slice(-8).reverse().map((s) => (
                    <div
                      key={s.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-slate-50 px-4 py-2.5 text-sm"
                    >
                      <span className="font-bold text-slate-800">
                        {ALL_AREAS.find((a) => a.id === s.area)?.title ?? s.area} · {s.gameType}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        Mundo: {s.worldId} · Precisión autónoma: {s.autonomousAccuracy}% · {s.stars}★
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {/* TAB 2: PERFILES Y NIVEL */}
        {tab === 'perfiles' && (
          <div className="space-y-5">
            <section className="rounded-3xl bg-white p-5 shadow-sm">
              <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-slate-900">
                <User className="h-5 w-5 text-indigo-600" />
                Perfiles en este dispositivo
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {db.profiles.map((p) => {
                  const isCurrent = p.id === activeProfile.id;
                  return (
                    <div
                      key={p.id}
                      className={`flex items-center justify-between gap-3 rounded-2xl border p-3.5 ${
                        isCurrent ? 'border-indigo-400 bg-indigo-50/70' : 'border-slate-200 bg-white'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onSwitchProfile(p.id)}
                        className="flex flex-1 items-center gap-3 text-left"
                      >
                        <CompanionArt id={p.companionId} accessory={p.accessoryId} size={48} />
                        <div>
                          <div className="text-base font-bold text-slate-900">
                            {p.name} {isCurrent && <span className="text-xs text-indigo-600">(Activo)</span>}
                          </div>
                          <div className="text-xs text-slate-500">
                            {p.age} años · Mundos: {p.worldRotation.preference}
                          </div>
                        </div>
                      </button>
                      {db.profiles.length > 1 && (
                        <button
                          type="button"
                          onClick={() => onDeleteProfile(p.id)}
                          aria-label={`Eliminar perfil ${p.name}`}
                          className="rounded-xl p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              <form onSubmit={handleCreateProfile} className="mt-4 grid grid-cols-1 gap-3 rounded-2xl bg-slate-50 p-4 sm:grid-cols-5">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Nombre (ej. Mateo)"
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold sm:col-span-2"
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
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-700"
                >
                  <Plus className="h-4 w-4" />
                  Crear perfil
                </button>
                <div className="flex flex-wrap items-center gap-2 sm:col-span-5">
                  <span className="text-xs font-bold text-slate-500">Acompañante inicial:</span>
                  {COMPANIONS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setNewCompanion(c.id)}
                      className={`rounded-xl px-2.5 py-1 text-xs font-bold ${
                        newCompanion === c.id ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600'
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </form>
            </section>

            {/* Difficulty & Session Length */}
            <section className="rounded-3xl bg-white p-5 shadow-sm">
              <h2 className="mb-3 text-lg font-bold text-slate-900">
                Dificultad y duración de sesión ({activeProfile.name})
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700">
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
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-bold text-slate-800"
                  >
                    {(Object.keys(DIFF_LABELS) as DifficultyMode[]).map((m) => (
                      <option key={m} value={m}>{DIFF_LABELS[m]}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700">
                    Ejercicios por sesión
                  </label>
                  <div className="flex gap-2">
                    {([4, 6, 8] as const).map((len) => (
                      <button
                        key={len}
                        type="button"
                        onClick={() =>
                          onUpdateProfile((p) => ({ ...p, sessionLength: len, updatedAt: Date.now() }))
                        }
                        className={`flex-1 rounded-xl py-2.5 text-sm font-bold ${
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

              <div className="mt-5">
                <h3 className="mb-2 text-sm font-bold text-slate-700">
                  Ajuste manual por área (opcional)
                </h3>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {ALL_AREAS.map((area) => (
                    <div key={area.id} className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2">
                      <span className="text-sm font-bold text-slate-700">{area.title}</span>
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
              </div>
            </section>
          </div>
        )}

        {/* TAB 3: VOZ Y AUDIO */}
        {tab === 'voz' && (
          <div className="space-y-5">
            <section className="rounded-3xl bg-white p-5 shadow-sm">
              <h2 className="mb-1 text-lg font-bold text-slate-900">
                Selección de voz en español latinoamericano
              </h2>
              <p className="mb-4 text-xs text-slate-500">
                LEA prioriza clips de voz humana natural pregrabados y nunca cambia a voz en inglés.
              </p>

              {audioNotice && (
                <div
                  role="alert"
                  className="mb-4 rounded-2xl border border-amber-300 bg-amber-50 p-3.5 text-xs font-semibold text-amber-900"
                >
                  <strong>Aviso de voz del dispositivo:</strong> {audioNotice}
                </div>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {VOICE_PACK_LIST.map((pack) => {
                  const selected = activeProfile.audio.voiceId === pack.id;
                  return (
                    <div
                      key={pack.id}
                      className={`flex flex-col justify-between rounded-2xl border p-4 ${
                        selected ? 'border-indigo-500 bg-indigo-50/70' : 'border-slate-200 bg-white'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-base font-bold text-slate-900">
                            {pack.categoryLabel} · {pack.label.split(' (')[1]?.replace(')', '') ?? ''}
                          </span>
                          <span
                            className={`rounded-lg px-2 py-0.5 text-[11px] font-bold ${
                              pack.status === 'parcial_reutilizado'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {pack.status === 'parcial_reutilizado'
                              ? `${pack.recordedClipsCount} MP3 (por auditar)`
                              : 'Pendiente de lote MP3'}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-600">{pack.statusNote}</p>
                      </div>

                      <div className="mt-3 flex items-center gap-2">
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
                                clipFile: pack.id === 'femenina-natural' || pack.id === 'masculina' ? 'hello.mp3' : undefined,
                                text: `¡Hola ${activeProfile.name}! Vamos a jugar y aprender juntos.`,
                              },
                            ]);
                          }}
                          className="flex items-center gap-1 rounded-xl bg-amber-400 px-3 py-2 text-xs font-bold text-amber-950"
                        >
                          <Volume2 className="h-4 w-4" />
                          Probar
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Volume & Rate Sliders + Offline Audio Cache */}
            <section className="grid grid-cols-1 gap-4 rounded-3xl bg-white p-5 shadow-sm sm:grid-cols-2">
              <div className="space-y-4">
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
                    <span>Velocidad de voz</span>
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
              </div>

              <div className="flex flex-col justify-between rounded-2xl bg-slate-50 p-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Voz natural sin internet (Offline)
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    Guarda los 630 clips MP3 reales de la voz juvenil seleccionada (Mujer u Hombre) en la memoria de la tablet
                    para jugar en viajes o sin Wi-Fi.
                  </p>
                  <p className="mt-2 text-xs font-bold text-emerald-700">
                    Clips guardados en caché: {cachedCount} / 630
                  </p>
                </div>

                <button
                  type="button"
                  disabled={downloadingVoice}
                  onClick={handleDownloadOfflineVoice}
                  className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-60"
                >
                  <HardDriveDownload className="h-4 w-4" />
                  {downloadingVoice
                    ? `Descargando ${downloadProgress.loaded}/${downloadProgress.total}...`
                    : 'Descargar voz offline (630 clips)'}
                </button>
              </div>
            </section>
          </div>
        )}

        {/* TAB 4: MUNDOS DINÁMICOS (§28) */}
        {tab === 'mundos' && (
          <div className="space-y-5">
            <section className="rounded-3xl bg-white p-5 shadow-sm">
              <h2 className="mb-1 text-lg font-bold text-slate-900">
                Rotación dinámica de mundos (§28)
              </h2>
              <p className="mb-4 text-xs text-slate-500">
                Los escenarios cambian automáticamente al pasar a una nueva actividad sin alterar el
                progreso ni la dificultad. Nunca cambian a mitad de un ejercicio.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700">
                    Grupo de ambientaciones
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        {
                          id: 'nina',
                          label: `Niña (${WORLD_LIST.filter((w) => w.group === 'nina').length} mundos)`,
                        },
                        {
                          id: 'nino',
                          label: `Niño (${WORLD_LIST.filter((w) => w.group === 'nino').length} mundos)`,
                        },
                        { id: 'todas', label: `Todos (${WORLD_LIST.length} mundos)` },
                        { id: 'personalizado', label: 'Personalizado' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          onUpdateProfile((p) => ({
                            ...p,
                            worldRotation: { ...p.worldRotation, preference: opt.id },
                            updatedAt: Date.now(),
                          }))
                        }
                        className={`rounded-xl px-3 py-2.5 text-xs font-bold ${
                          activeProfile.worldRotation.preference === opt.id
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 rounded-2xl bg-slate-50 p-4">
                  <label className="flex cursor-pointer items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-800">
                      Cambiar mundo automáticamente entre actividades
                    </span>
                    <input
                      type="checkbox"
                      checked={activeProfile.worldRotation.autoRotate}
                      onChange={(e) =>
                        onUpdateProfile((p) => ({
                          ...p,
                          worldRotation: {
                            ...p.worldRotation,
                            autoRotate: e.target.checked,
                            fixedWorldId: e.target.checked ? null : p.worldRotation.fixedWorldId ?? 'sirenas',
                          },
                          updatedAt: Date.now(),
                        }))
                      }
                      className="h-5 w-5 accent-indigo-600"
                    />
                  </label>

                  {!activeProfile.worldRotation.autoRotate && (
                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-600">
                        Mundo fijo seleccionado
                      </label>
                      <select
                        value={activeProfile.worldRotation.fixedWorldId ?? 'sirenas'}
                        onChange={(e) =>
                          onUpdateProfile((p) => ({
                            ...p,
                            worldRotation: {
                              ...p.worldRotation,
                              fixedWorldId: e.target.value as WorldId,
                            },
                            updatedAt: Date.now(),
                          }))
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-bold"
                      >
                        {WORLD_LIST.map((w) => (
                          <option key={w.id} value={w.id}>{w.name}</option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              </div>

              {/* Per-world Favorites, Exclusions & Custom Pool */}
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {WORLD_LIST.map((w) => {
                  const isFav = activeProfile.worldRotation.favorites.includes(w.id);
                  const isExc = activeProfile.worldRotation.excluded.includes(w.id);
                  const isCustom = activeProfile.worldRotation.customSelected.includes(w.id);

                  return (
                    <div
                      key={w.id}
                      className="rounded-2xl border p-3.5"
                      style={{
                        borderColor: w.palette.cardBorder,
                        backgroundColor: `${w.palette.badgeBg}66`,
                      }}
                    >
                      <div className="text-sm font-bold text-slate-900">{w.name}</div>
                      <div className="text-[11px] font-semibold text-slate-500">
                        Grupo: {w.group === 'nina' ? 'Niña' : 'Niño'} · Premio: {w.rewardName}
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5">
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
              </div>
            </section>
          </div>
        )}

        {/* TAB 5: ACCESIBILIDAD, PWA Y RESPALDO */}
        {tab === 'respaldo' && (
          <div className="space-y-5">
            <section className="rounded-3xl bg-white p-5 shadow-sm">
              <h2 className="mb-3 text-lg font-bold text-slate-900">Accesibilidad sensorial</h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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
                    className="flex cursor-pointer items-start justify-between gap-3 rounded-2xl border border-slate-200 p-3.5"
                  >
                    <div>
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
                      className="mt-1 h-5 w-5 accent-indigo-600"
                    />
                  </label>
                ))}
              </div>
            </section>

            <section className="grid grid-cols-1 gap-4 rounded-3xl bg-white p-5 shadow-sm sm:grid-cols-2">
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900">Instalar como App (PWA)</h2>
                <p className="text-xs text-slate-600">
                  Instala LEA en la pantalla principal de la tablet Android o iPad para abrirla a
                  pantalla completa y sin conexión.
                </p>
                <PWAInstallButton />
                <div className="pt-2">
                  <a
                    href="./juego-de-aprendizaje-exportable.html"
                    className="text-xs font-bold text-indigo-600 underline"
                  >
                    Abrir versión clásica original (archivo exportable conservado)
                  </a>
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="text-lg font-bold text-slate-900">Respaldo de progreso (JSON)</h2>
                <p className="text-xs text-slate-600">
                  Exporta todos los perfiles y estrellas en un archivo JSON para trasladarlos a otra
                  tablet o restaurarlos después.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-800"
                  >
                    <Download className="h-4 w-4" />
                    Exportar respaldo
                  </button>

                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-indigo-100 px-4 py-2.5 text-sm font-bold text-indigo-800 hover:bg-indigo-200">
                    <Upload className="h-4 w-4" />
                    Importar JSON
                    <input
                      type="file"
                      accept="application/json"
                      onChange={handleImportFile}
                      className="hidden"
                    />
                  </label>
                </div>

                {importStatus && (
                  <div
                    className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold ${
                      importStatus.ok
                        ? 'bg-emerald-50 text-emerald-800'
                        : 'bg-rose-50 text-rose-700'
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
