import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Lock,
  Play,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
} from 'lucide-react';
import { EduIllustration } from '../art/EduIllustration';
import {
  ADVENTURE_LEVELS,
  AdventureLevel,
  ALL_AREAS,
  getLevelsForArea,
  getLevelStatus,
  getNextRecommendedLevel,
  isLevelUnlocked,
  LEVEL_MASTERY_THRESHOLD,
} from '../data/levels';
import { getAdaptiveReviewItems } from '../engine/adaptive';
import { audioEngine } from '../audio/audioEngine';
import { AreaId, LevelStatus, Profile } from '../types/lea';

interface Props {
  profile: Profile;
  initialArea?: AreaId;
  onPlayLevel: (level: AdventureLevel) => void;
  onStartAdaptiveReview: () => void;
  onOpenFreePractice: (area: AreaId) => void;
}

const CHAPTER_LABELS = [
  { min: 1, max: 3, title: 'Etapa 1 · Primeros pasos', badge: 'bg-emerald-100 text-emerald-800' },
  { min: 4, max: 6, title: 'Etapa 2 · Explorador', badge: 'bg-sky-100 text-sky-800' },
  { min: 7, max: 9, title: 'Etapa 3 · Aventura', badge: 'bg-indigo-100 text-indigo-800' },
  { min: 10, max: 12, title: 'Etapa 4 · Campeón', badge: 'bg-purple-100 text-purple-800' },
  { min: 13, max: 15, title: 'Etapa 5 · Maestro', badge: 'bg-amber-100 text-amber-900' },
];

const STATUS_META: Record<
  LevelStatus,
  { label: string; cardClass: string; badgeClass: string; numClass: string }
> = {
  mastered: {
    label: 'Dominado',
    cardClass: 'border-emerald-300 bg-emerald-50/85',
    badgeClass: 'bg-emerald-100 text-emerald-800',
    numClass: 'bg-emerald-500 text-white',
  },
  needs_review: {
    label: 'Repaso',
    cardClass: 'border-violet-300 bg-violet-50/85 ring-2 ring-violet-200',
    badgeClass: 'bg-violet-200 text-violet-900',
    numClass: 'bg-violet-600 text-white',
  },
  practiced: {
    label: 'Practicado',
    cardClass: 'border-sky-300 bg-sky-50/85',
    badgeClass: 'bg-sky-100 text-sky-800',
    numClass: 'bg-sky-500 text-white',
  },
  in_progress: {
    label: 'En proceso',
    cardClass: 'border-orange-300 bg-orange-50/85',
    badgeClass: 'bg-orange-100 text-orange-900',
    numClass: 'bg-orange-500 text-white',
  },
  available: {
    label: 'Disponible',
    cardClass: 'border-amber-400 bg-amber-50/90 shadow-md ring-2 ring-amber-300/60',
    badgeClass: 'bg-amber-200 text-amber-950',
    numClass: 'bg-amber-400 text-amber-950',
  },
  locked: {
    label: 'Bloqueado',
    cardClass: 'border-slate-200 bg-slate-50/80 opacity-75',
    badgeClass: 'bg-slate-200 text-slate-600',
    numClass: 'bg-slate-200 text-slate-500',
  },
};

export const AdventureMap: React.FC<Props> = ({
  profile,
  initialArea,
  onPlayLevel,
  onStartAdaptiveReview,
  onOpenFreePractice,
}) => {
  const recommended = useMemo(() => getNextRecommendedLevel(profile), [profile]);
  const [selectedArea, setSelectedArea] = useState<AreaId>(initialArea ?? recommended.area);

  const completedSet = useMemo(() => new Set(profile.completedLevels ?? []), [profile.completedLevels]);
  const reviewItems = useMemo(() => getAdaptiveReviewItems(profile), [profile]);
  const areaLevels = useMemo(() => getLevelsForArea(selectedArea), [selectedArea]);
  const activeAreaInfo = ALL_AREAS.find((a) => a.id === selectedArea) ?? ALL_AREAS[0];
  const recommendedAreaInfo = ALL_AREAS.find((a) => a.id === recommended.area) ?? ALL_AREAS[0];

  const totalCompleted = completedSet.size;
  const totalLevels = ADVENTURE_LEVELS.length;

  return (
    <div className="space-y-5 pb-10">
      {/* Top Spotlight Row: Next Recommended Level + Adaptive Review */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div
          className="lea-card relative flex flex-col justify-between gap-4 overflow-hidden p-5 sm:flex-row sm:items-center lg:col-span-2"
          style={{ borderTop: `6px solid ${recommendedAreaInfo.colorFrom}` }}
        >
          <div className="flex items-center gap-4">
            <div
              className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl p-2 shadow-sm"
              style={{
                background: `linear-gradient(135deg, ${recommendedAreaInfo.colorFrom}, ${recommendedAreaInfo.colorTo})`,
              }}
            >
              <EduIllustration artKey={recommendedAreaInfo.artKey} size={62} />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-xl bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                <Compass className="h-3.5 w-3.5" />
                Siguiente nivel recomendado · {totalCompleted}/{totalLevels} dominados
              </div>
              <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
                {recommendedAreaInfo.title} · Nivel {recommended.stageNumber}: {recommended.title}
              </h2>
              <p className="mt-0.5 text-sm font-semibold text-slate-600">{recommended.objective}</p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => {
                audioEngine.playSfx('pop');
                audioEngine.playSequence([
                  {
                    text: `Siguiente aventura: ${recommendedAreaInfo.title}, nivel ${recommended.stageNumber}. ${recommended.title}. ${recommended.objective}`,
                  },
                ]);
              }}
              aria-label="Escuchar objetivo del siguiente nivel"
              className="lea-btn-tactile flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-900"
            >
              <Volume2 className="h-6 w-6" />
            </button>
            <button
              type="button"
              data-testid="play-recommended-level"
              onClick={() => {
                audioEngine.playSfx('sparkle');
                onPlayLevel(recommended);
              }}
              className="lea-btn-tactile flex h-14 items-center gap-2 rounded-2xl bg-emerald-500 px-6 text-lg font-bold text-white shadow-md"
            >
              <Play className="h-6 w-6 fill-current" />
              ¡Jugar!
            </button>
          </div>
        </div>

        {/* Adaptive Review Card */}
        <div className="lea-card flex flex-col justify-between gap-3 border-t-6 border-violet-500 p-5">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-violet-100 px-2.5 py-0.5 text-xs font-bold text-violet-900">
              <Sparkles className="h-3.5 w-3.5" />
              Repaso adaptativo
            </div>
            <h3 className="mt-1 text-lg font-bold text-slate-900">Repaso mágico</h3>
            {reviewItems.length > 0 ? (
              <>
                <p className="mt-0.5 text-xs font-semibold text-slate-600">
                  Practica justo lo que más te ayuda hoy:
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {reviewItems.slice(0, 4).map((item) => (
                    <span
                      key={item.itemId}
                      className="rounded-lg bg-violet-50 px-2 py-0.5 text-xs font-bold text-violet-800 ring-1 ring-violet-200"
                    >
                      {item.itemId.replace(/^(count_|num_|bubble_num_|add_|sub_)/, '')}
                    </span>
                  ))}
                </div>
              </>
            ) : (
              <p className="mt-0.5 text-xs font-semibold text-slate-600">
                ¡Excelente ritmo! Cuando detectemos letras, sílabas o números para reforzar, aparecerán aquí.
              </p>
            )}
          </div>

          <button
            type="button"
            data-testid="adaptive-review-btn"
            onClick={() => {
              audioEngine.playSfx('sparkle');
              onStartAdaptiveReview();
            }}
            className="lea-btn-tactile flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-violet-600 px-4 py-2.5 text-base font-bold text-white"
          >
            <RefreshCw className="h-5 w-5" />
            {reviewItems.length > 0 ? 'Practicar repaso' : 'Práctica rápida'}
          </button>
        </div>
      </div>

      {/* Area Selector Strip */}
      <div
        className="lea-card flex gap-2.5 overflow-x-auto p-3"
        role="tablist"
        aria-label="Áreas del mapa de aventuras"
      >
        {ALL_AREAS.map((area) => {
          const areaCount = getLevelsForArea(area.id).filter((l) => completedSet.has(l.id)).length;
          const active = selectedArea === area.id;
          return (
            <button
              key={area.id}
              type="button"
              role="tab"
              aria-selected={active}
              data-map-area={area.id}
              onClick={() => {
                audioEngine.playSfx('pop');
                setSelectedArea(area.id);
              }}
              className={`lea-btn-tactile flex shrink-0 items-center gap-2.5 rounded-2xl px-3.5 py-2 text-left transition-all ${
                active ? 'text-white shadow-md' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
              style={
                active
                  ? { background: `linear-gradient(135deg, ${area.colorFrom}, ${area.colorTo})` }
                  : undefined
              }
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/25">
                <EduIllustration artKey={area.artKey} size={34} />
              </div>
              <div>
                <div className="text-sm font-bold leading-tight">{area.title}</div>
                <div className={`text-xs font-bold ${active ? 'text-white/90' : 'text-slate-500'}`}>
                  {areaCount}/15
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Area Header + Free Practice Shortcut */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <div className="lea-podium rounded-2xl px-4 py-2">
          <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
            Camino de {activeAreaInfo.title} (15 niveles)
          </h2>
          <p className="text-xs font-semibold text-slate-600 sm:text-sm">
            Alcanza {LEVEL_MASTERY_THRESHOLD}% de dominio autónomo para abrir el siguiente nivel.
            {profile.parentUnlockAllLevels ? ' (Todos abiertos por Panel de Padres)' : ''}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            audioEngine.playSfx('pop');
            onOpenFreePractice(selectedArea);
          }}
          className="lea-btn-tactile flex min-h-12 items-center gap-2 rounded-2xl bg-white px-4 py-2 text-sm font-bold text-slate-800 shadow-sm"
        >
          <Sparkles className="h-4 w-4 text-amber-500" />
          Práctica libre de {activeAreaInfo.title}
        </button>
      </div>

      {/* 15 Progressive Levels Grouped in 5 Chapters with 6 Explicit States */}
      <div className="space-y-4">
        {CHAPTER_LABELS.map((chapter) => {
          const slice = areaLevels.filter(
            (lv) => lv.stageNumber >= chapter.min && lv.stageNumber <= chapter.max,
          );
          return (
            <section key={chapter.title} className="lea-card p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className={`rounded-xl px-3 py-1 text-xs font-bold ${chapter.badge}`}>
                  {chapter.title}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {slice.map((lv) => {
                  const status = getLevelStatus(lv, profile);
                  const meta = STATUS_META[status];
                  const unlocked = isLevelUnlocked(lv, profile.completedLevels ?? [], profile);
                  const stars = profile.levelStars?.[lv.id] ?? 0;
                  const bestAcc = profile.levelBestAccuracy?.[lv.id];

                  return (
                    <div
                      key={lv.id}
                      data-level-card={lv.id}
                      data-level-status={status}
                      className={`relative flex flex-col justify-between gap-3 rounded-2xl border-2 p-4 transition-all ${meta.cardClass}`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`flex h-9 w-9 items-center justify-center rounded-xl text-base font-bold ${meta.numClass}`}
                          >
                            {lv.stageNumber}
                          </span>

                          <div className="flex items-center gap-1.5">
                            <span className={`rounded-lg px-2 py-0.5 text-[11px] font-bold ${meta.badgeClass}`}>
                              {meta.label}
                            </span>
                            {stars > 0 && (
                              <div className="flex items-center gap-0.5" aria-label={`${stars} estrellas`}>
                                {[1, 2, 3].map((n) => (
                                  <Star
                                    key={n}
                                    className={`h-3.5 w-3.5 ${
                                      n <= stars
                                        ? 'fill-amber-400 text-amber-500'
                                        : 'fill-slate-200 text-slate-300'
                                    }`}
                                  />
                                ))}
                              </div>
                            )}
                            {!unlocked && <Lock className="h-4 w-4 text-slate-400" aria-label="Bloqueado" />}
                          </div>
                        </div>

                        <h3 className="mt-2.5 text-base font-bold text-slate-900">{lv.title}</h3>
                        <p className="mt-0.5 text-xs font-semibold text-slate-600">{lv.description}</p>
                        <p className="mt-1 text-[11px] leading-snug text-slate-500">{lv.objective}</p>
                        {typeof bestAcc === 'number' && (
                          <p className="mt-1 text-[11px] font-bold text-slate-600">
                            Mejor dominio: {bestAcc}%
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            audioEngine.playSfx('pop');
                            audioEngine.playSequence([
                              {
                                text: unlocked
                                  ? `Nivel ${lv.stageNumber}: ${lv.title}. ${lv.objective}`
                                  : `Nivel ${lv.stageNumber} bloqueado. Domina primero el nivel ${lv.stageNumber - 1}.`,
                              },
                            ]);
                          }}
                          aria-label={`Escuchar nivel ${lv.stageNumber}`}
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-slate-700 shadow-xs ring-1 ring-slate-200"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          disabled={!unlocked}
                          onClick={() => {
                            audioEngine.playSfx('sparkle');
                            onPlayLevel(lv);
                          }}
                          className={`lea-btn-tactile flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl px-3 text-sm font-bold ${
                            status === 'mastered'
                              ? 'bg-emerald-600 text-white'
                              : status === 'needs_review'
                                ? 'bg-violet-600 text-white'
                                : unlocked
                                  ? 'bg-indigo-600 text-white'
                                  : 'cursor-not-allowed bg-slate-200 text-slate-500 shadow-none'
                          }`}
                        >
                          {status === 'mastered' ? (
                            <>
                              <CheckCircle2 className="h-4 w-4" />
                              Repetir
                            </>
                          ) : status === 'needs_review' ? (
                            <>
                              <RotateCcw className="h-4 w-4" />
                              Repasar
                            </>
                          ) : status === 'practiced' || status === 'in_progress' ? (
                            <>
                              <Play className="h-4 w-4 fill-current" />
                              Seguir
                            </>
                          ) : unlocked ? (
                            <>
                              <Play className="h-4 w-4 fill-current" />
                              Jugar
                            </>
                          ) : (
                            <>
                              <Lock className="h-3.5 w-3.5" />
                              Bloqueado
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
