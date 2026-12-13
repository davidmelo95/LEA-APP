import React, { useState } from 'react';
import { Lock, Check, Sparkles, Star } from 'lucide-react';
import {
  ACCESSORIES,
  COMPANIONS,
  CompanionArt,
  CompanionCategory,
} from '../art/CompanionArt';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { WORLD_LIST } from '../data/worlds';
import { audioEngine } from '../audio/audioEngine';
import { emitEffectFromElement } from '../engine/effectsBus';
import {
  CompanionAccessoryId,
  CompanionId,
  CompanionMood,
  Profile,
  WorldId,
} from '../types/lea';

interface Props {
  profile: Profile;
  totalStars: number;
  onSelectCompanion: (id: CompanionId) => void;
  onSelectAccessory: (id: CompanionAccessoryId) => void;
  onPreviewWorld: (worldId: WorldId) => void;
}

const PREVIEW_MOODS: CompanionMood[] = [
  'happy',
  'celebrate',
  'surprised',
  'curious',
  'thinking',
  'encourage',
  'rest',
  'idle',
];

const MOOD_LABELS: Record<CompanionMood, string> = {
  idle: 'Listo',
  happy: 'Feliz',
  celebrate: '¡Celebrando!',
  surprised: 'Sorprendido',
  curious: 'Curioso',
  thinking: 'Pensando',
  encourage: 'Te anima',
  rest: 'Descansando',
};

export const RewardsAlbum: React.FC<Props> = ({
  profile,
  totalStars,
  onSelectCompanion,
  onSelectAccessory,
  onPreviewWorld,
}) => {
  const [companionCat, setCompanionCat] = useState<'todos' | CompanionCategory>('todos');
  const [worldFilter, setWorldFilter] = useState<'todos' | 'nina' | 'nino'>('todos');
  const [moodIdx, setMoodIdx] = useState(0);

  const totalTreasures = Object.values(profile.collectibles).reduce((a, b) => a + b, 0);
  const previewMood = PREVIEW_MOODS[moodIdx];
  const currentCompanion = COMPANIONS.find((c) => c.id === profile.companionId) ?? COMPANIONS[0];

  const visibleCompanions =
    companionCat === 'todos'
      ? COMPANIONS
      : COMPANIONS.filter((c) => c.category === companionCat);

  const visibleWorlds =
    worldFilter === 'todos'
      ? WORLD_LIST
      : WORLD_LIST.filter((w) => w.group === worldFilter);

  const girlWorldCount = WORLD_LIST.filter((w) => w.group === 'nina').length;
  const boyWorldCount = WORLD_LIST.filter((w) => w.group === 'nino').length;

  return (
    <div className="space-y-5 pb-8">
      {/* Companion Showcase & Wardrobe (30 Avatars + 10 Accessories) */}
      <section className="lea-card p-4 sm:p-6">
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
          {/* Interactive Featured Avatar */}
          <button
            type="button"
            onClick={(e) => {
              const nextIdx = (moodIdx + 1) % PREVIEW_MOODS.length;
              setMoodIdx(nextIdx);
              audioEngine.playSfx('sparkle');
              emitEffectFromElement(e.currentTarget, 'celebrate', 'stars');
            }}
            className="flex shrink-0 flex-col items-center rounded-3xl p-4 shadow-inner transition-transform active:scale-95"
            style={{ backgroundColor: currentCompanion.bgTint }}
          >
            <CompanionArt
              id={profile.companionId}
              accessory={profile.accessoryId}
              mood={previewMood}
              size={120}
              className="animate-lea-float"
            />
            <span className="mt-2 text-lg font-bold text-slate-800">
              {currentCompanion.name}
            </span>
            <span className="text-xs font-semibold text-slate-600">
              {currentCompanion.role}
            </span>
            <span className="mt-1.5 rounded-xl bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700 shadow-xs">
              Tócame · {MOOD_LABELS[previewMood]}
            </span>
          </button>

          <div className="w-full flex-1 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-slate-800 sm:text-2xl">
                Tus {COMPANIONS.length} amigos y tesoros
              </h2>
              <div className="flex items-center gap-2 rounded-2xl bg-amber-100 px-3.5 py-1.5 text-sm font-bold text-amber-900 sm:text-base">
                <Star className="h-5 w-5 fill-amber-400 text-amber-500" />
                {totalStars}★ · {totalTreasures} tesoros
              </div>
            </div>

            {/* Category filter tabs for 30 avatars */}
            <div>
              <div className="mb-2.5 flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'todos', label: `Todos (${COMPANIONS.length})` },
                    { id: 'fantasia', label: 'Fantasía' },
                    { id: 'animales', label: 'Animales' },
                    { id: 'heroes', label: 'Héroes' },
                    { id: 'exploradores', label: 'Exploradores' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      audioEngine.playSfx('pop');
                      setCompanionCat(tab.id);
                    }}
                    className={`min-h-10 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                      companionCat === tab.id
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-6">
                {visibleCompanions.map((c) => {
                  const selected = profile.companionId === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      data-avatar-option={c.id}
                      onClick={(e) => {
                        audioEngine.playSfx('sparkle');
                        emitEffectFromElement(e.currentTarget, 'tap', 'fairyDust');
                        audioEngine.playSequence([{ text: `¡Hola! Soy ${c.name}, ${c.role}.` }]);
                        onSelectCompanion(c.id);
                      }}
                      className={`lea-btn-tactile flex flex-col items-center rounded-2xl p-2 text-center ${
                        selected
                          ? 'bg-emerald-50 ring-3 ring-emerald-400'
                          : 'bg-white ring-1 ring-slate-200'
                      }`}
                    >
                      <CompanionArt id={c.id} size={50} mood={selected ? 'happy' : 'idle'} />
                      <span className="mt-1 truncate text-xs font-bold text-slate-800">
                        {c.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 10 Unlockable Accessories */}
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                10 accesorios desbloqueables con estrellas
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                {ACCESSORIES.map((acc) => {
                  const unlocked =
                    totalStars >= acc.unlockStars || profile.unlockedAccessories.includes(acc.id);
                  const active = profile.accessoryId === acc.id;
                  return (
                    <button
                      key={acc.id}
                      type="button"
                      disabled={!unlocked}
                      onClick={(e) => {
                        if (!unlocked) return;
                        audioEngine.playSfx('ding');
                        emitEffectFromElement(e.currentTarget, 'success', 'stars');
                        onSelectAccessory(acc.id);
                      }}
                      className={`lea-btn-tactile flex min-h-12 items-center justify-between gap-2 rounded-2xl px-3 py-2 text-left ${
                        active
                          ? 'bg-amber-100 text-amber-950 ring-3 ring-amber-400'
                          : unlocked
                            ? 'bg-white text-slate-800 ring-1 ring-slate-200'
                            : 'cursor-not-allowed bg-slate-100 text-slate-400 opacity-75'
                      }`}
                    >
                      <span className="text-xs font-bold sm:text-sm">{acc.name}</span>
                      {active ? (
                        <Check className="h-4 w-4 shrink-0 text-amber-700" />
                      ) : unlocked ? (
                        <Sparkles className="h-4 w-4 shrink-0 text-amber-500" />
                      ) : (
                        <span className="inline-flex shrink-0 items-center gap-0.5 text-xs font-bold">
                          <Lock className="h-3.5 w-3.5" />
                          {acc.unlockStars}★
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* World Treasure Vitrine (All 32 Living Worlds incl. Jardín de las Hadas) */}
      <section className="lea-card p-4 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-slate-800">
              Álbum de los {WORLD_LIST.length} mundos mágicos
            </h3>
            <p className="text-xs font-medium text-slate-600 sm:text-sm">
              Toca cualquier mundo para visitarlo ahora y ver sus tesoros.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'todos', label: `Todos (${WORLD_LIST.length})` },
                { id: 'nina', label: `Fantasía (${girlWorldCount})` },
                { id: 'nino', label: `Aventura (${boyWorldCount})` },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  audioEngine.playSfx('pop');
                  setWorldFilter(f.id);
                }}
                className={`min-h-10 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  worldFilter === f.id
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {visibleWorlds.map((w) => {
            const count = profile.collectibles[w.id] || 0;
            const isFairy = w.id === 'hadas';
            return (
              <button
                key={w.id}
                type="button"
                data-world-card={w.id}
                onClick={(e) => {
                  audioEngine.playSfx('sparkle');
                  emitEffectFromElement(e.currentTarget, 'tap', w.particleType);
                  audioEngine.playSequence([{ text: w.name }]);
                  onPreviewWorld(w.id);
                }}
                className={`lea-btn-tactile relative flex flex-col items-center rounded-3xl p-3.5 text-center ${
                  isFairy ? 'ring-2 ring-fuchsia-400' : ''
                }`}
                style={{
                  background: `linear-gradient(180deg, ${w.palette.skyTop}33 0%, ${w.palette.badgeBg} 100%)`,
                  border: `2px solid ${w.palette.cardBorder}`,
                }}
              >
                <WorldObjectArt kind={w.rewardObject} size={54} />
                <span className="mt-1.5 text-sm font-bold text-slate-800 sm:text-base">
                  {w.shortName}
                </span>
                <span className="text-[11px] font-semibold text-slate-600">{w.rewardName}</span>
                <span
                  className="mt-2 inline-flex items-center gap-1 rounded-xl px-2.5 py-0.5 text-xs font-bold text-white"
                  style={{ backgroundColor: w.palette.accent }}
                >
                  × {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
