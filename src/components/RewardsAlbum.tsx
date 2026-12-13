import React, { useState } from 'react';
import { Lock, Check, Sparkles } from 'lucide-react';
import {
  ACCESSORIES,
  COMPANIONS,
  CompanionArt,
  CompanionCategory,
} from '../art/CompanionArt';
import { StarGlyphIcon } from '../art/CategoryIcons';
import { WorldObjectArt } from '../art/WorldObjectArt';
import {
  getWorldRewards,
  TOTAL_CATALOG_REWARDS,
} from '../data/rewardsCatalog';
import { WORLD_LIST, WORLDS } from '../data/worlds';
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

export const RewardsAlbum: React.FC<Props> = ({
  profile,
  totalStars,
  onSelectCompanion,
  onSelectAccessory,
  onPreviewWorld,
}) => {
  const [sectionTab, setSectionTab] = useState<'tesoros' | 'amigos'>('tesoros');
  const [companionCat, setCompanionCat] = useState<'todos' | CompanionCategory>('todos');
  const [worldFilter, setWorldFilter] = useState<'todos' | 'nina' | 'nino'>('todos');
  const [selectedWorldId, setSelectedWorldId] = useState<WorldId>('hadas');
  const [moodIdx, setMoodIdx] = useState(0);

  const unlockedSet = new Set(profile.unlockedRewardIds ?? []);
  const totalUnlocked = unlockedSet.size;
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

  const selectedWorld = WORLDS[selectedWorldId] ?? WORLDS.hadas;
  const selectedWorldRewards = getWorldRewards(selectedWorld.id);

  return (
    <div className="space-y-4 pb-6">
      {/* Summary Header & Clean Mode Tabs */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl p-3.5"
        style={{ backgroundColor: '#fffdf7', color: 'var(--lea-ink)' }}
      >
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5 rounded-xl bg-[#f7f2e4] px-3 py-1.5 text-sm font-extrabold">
            <StarGlyphIcon size={18} />
            <span className="tabular-nums">{totalStars}</span>
          </div>
          <div className="text-sm font-extrabold">
            {totalUnlocked} / {TOTAL_CATALOG_REWARDS} tesoros
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('pop');
              setSectionTab('tesoros');
            }}
            className="min-h-10 rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition"
            style={{
              backgroundColor: sectionTab === 'tesoros' ? 'var(--lea-accent)' : '#efeaf5',
              color: sectionTab === 'tesoros' ? '#ffffff' : 'var(--lea-ink)',
            }}
          >
            Tesoros (320)
          </button>
          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('pop');
              setSectionTab('amigos');
            }}
            className="min-h-10 rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition"
            style={{
              backgroundColor: sectionTab === 'amigos' ? 'var(--lea-accent)' : '#efeaf5',
              color: sectionTab === 'amigos' ? '#ffffff' : 'var(--lea-ink)',
            }}
          >
            Amigos y Accesorios
          </button>
        </div>
      </div>

      {/* SECTION 1: 32 WORLDS × 10 COLLECTIBLE REWARDS = 320 TREASURES */}
      {sectionTab === 'tesoros' && (
        <>
          {/* Active World 10-Reward Collection Vitrine */}
          <section
            className="rounded-3xl p-4 sm:p-5"
            style={{ backgroundColor: '#fffdf7', color: 'var(--lea-ink)' }}
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-extrabold">{selectedWorld.name}</h2>
                <p className="text-xs font-semibold text-[#595665]">
                  10 tesoros coleccionables de este mundo ·{' '}
                  {selectedWorldRewards.filter((r) => unlockedSet.has(r.id)).length}/10 conseguidos
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  audioEngine.playSfx('sparkle');
                  onPreviewWorld(selectedWorld.id);
                  audioEngine.playSequence([{ text: `¡Visitamos ${selectedWorld.name}!` }]);
                }}
                className="min-h-10 rounded-xl px-3.5 py-1.5 text-xs font-extrabold text-white"
                style={{ backgroundColor: selectedWorld.palette.accent }}
              >
                Usar este mundo
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
              {selectedWorldRewards.map((item) => {
                const isUnlocked = unlockedSet.has(item.id);
                return (
                  <div
                    key={item.id}
                    className="flex flex-col items-center rounded-2xl p-3 text-center"
                    style={{
                      backgroundColor: isUnlocked ? selectedWorld.palette.soft : '#f3f1f6',
                      opacity: isUnlocked ? 1 : 0.72,
                    }}
                  >
                    <div className={isUnlocked ? '' : 'grayscale opacity-45'}>
                      <WorldObjectArt kind={item.objectKind} size={46} />
                    </div>
                    <span className="mt-1.5 text-xs font-extrabold leading-tight">
                      {item.name}
                    </span>
                    <span className="mt-0.5 text-[10px] font-semibold text-[#595665]">
                      {isUnlocked ? 'Conseguido' : 'Por descubrir'}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* All 32 Worlds Grid */}
          <section
            className="rounded-3xl p-4 sm:p-5"
            style={{ backgroundColor: '#fffdf7', color: 'var(--lea-ink)' }}
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-extrabold">
                Explora los {WORLD_LIST.length} mundos mágicos
              </h3>
              <div className="flex gap-1.5">
                {(
                  [
                    { id: 'todos', label: `Todos (${WORLD_LIST.length})` },
                    { id: 'nina', label: 'Fantasía (16)' },
                    { id: 'nino', label: 'Aventura (16)' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      audioEngine.playSfx('pop');
                      setWorldFilter(f.id);
                    }}
                    className="min-h-9 rounded-xl px-3 py-1 text-xs font-extrabold"
                    style={{
                      backgroundColor: worldFilter === f.id ? 'var(--lea-accent)' : '#efeaf5',
                      color: worldFilter === f.id ? '#ffffff' : 'var(--lea-ink)',
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {visibleWorlds.map((w) => {
                const wRewards = getWorldRewards(w.id);
                const unlockedCount = wRewards.filter((r) => unlockedSet.has(r.id)).length;
                const isSelected = w.id === selectedWorldId;
                return (
                  <button
                    key={w.id}
                    type="button"
                    data-world-card={w.id}
                    onClick={(e) => {
                      audioEngine.playSfx('sparkle');
                      emitEffectFromElement(e.currentTarget, 'tap', w.particleType);
                      setSelectedWorldId(w.id);
                      onPreviewWorld(w.id);
                      audioEngine.playSequence([{ text: w.name }]);
                    }}
                    className="flex flex-col items-center rounded-2xl p-3 text-center transition-transform active:scale-95"
                    style={{
                      backgroundColor: w.palette.soft,
                      boxShadow: isSelected
                        ? `0 0 0 3px ${w.palette.accent}`
                        : `0 3px 0 ${w.palette.edge}55`,
                      color: w.palette.ink,
                    }}
                  >
                    <WorldObjectArt kind={w.rewardObject} size={48} />
                    <span className="mt-1.5 text-sm font-extrabold leading-tight">{w.shortName}</span>
                    <span
                      className="mt-1.5 rounded-lg px-2 py-0.5 text-[11px] font-extrabold text-white"
                      style={{ backgroundColor: w.palette.accent }}
                    >
                      {unlockedCount}/10
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </>
      )}

      {/* SECTION 2: 30 AVATARS & 10 UNLOCKABLE ACCESSORIES */}
      {sectionTab === 'amigos' && (
        <section
          className="rounded-3xl p-4 sm:p-5"
          style={{ backgroundColor: '#fffdf7', color: 'var(--lea-ink)' }}
        >
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
            <button
              type="button"
              onClick={(e) => {
                setMoodIdx((moodIdx + 1) % PREVIEW_MOODS.length);
                audioEngine.playSfx('sparkle');
                emitEffectFromElement(e.currentTarget, 'celebrate', 'stars');
              }}
              className="flex shrink-0 flex-col items-center rounded-2xl p-4 transition-transform active:scale-95"
              style={{ backgroundColor: currentCompanion.bgTint }}
            >
              <CompanionArt
                id={profile.companionId}
                accessory={profile.accessoryId}
                mood={previewMood}
                size={112}
                className="animate-lea-bob"
              />
              <span className="mt-2 text-base font-extrabold">{currentCompanion.name}</span>
              <span className="text-xs font-semibold text-[#595665]">{currentCompanion.role}</span>
            </button>

            <div className="w-full flex-1 space-y-4">
              <div>
                <div className="mb-2 flex flex-wrap gap-1.5">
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
                      className="min-h-9 rounded-xl px-3 py-1 text-xs font-extrabold"
                      style={{
                        backgroundColor: companionCat === tab.id ? 'var(--lea-accent)' : '#efeaf5',
                        color: companionCat === tab.id ? '#ffffff' : 'var(--lea-ink)',
                      }}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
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
                        className="flex flex-col items-center rounded-2xl bg-white p-2 text-center transition-transform active:scale-95"
                        style={{
                          boxShadow: selected ? '0 0 0 3px var(--lea-accent)' : '0 2px 0 rgba(60,53,85,0.1)',
                        }}
                      >
                        <CompanionArt id={c.id} size={46} mood={selected ? 'happy' : 'idle'} />
                        <span className="mt-1 truncate text-xs font-extrabold">{c.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-extrabold uppercase tracking-wide text-[#595665]">
                  Accesorios para tu acompañante
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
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
                        className="flex min-h-11 items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs font-extrabold transition"
                        style={{
                          backgroundColor: active ? '#f6e7c4' : unlocked ? '#f6f3fa' : '#f1eff4',
                          opacity: unlocked ? 1 : 0.65,
                        }}
                      >
                        <span>{acc.name}</span>
                        {active ? (
                          <Check className="h-4 w-4 shrink-0" />
                        ) : unlocked ? (
                          <Sparkles className="h-4 w-4 shrink-0 text-[#d8a645]" />
                        ) : (
                          <span className="inline-flex shrink-0 items-center gap-0.5">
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
      )}
    </div>
  );
};
