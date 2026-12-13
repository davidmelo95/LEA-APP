import React from 'react';
import { Lock, Check, Sparkles, Star } from 'lucide-react';
import { ACCESSORIES, COMPANIONS, CompanionArt } from '../art/CompanionArt';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { WORLD_LIST } from '../data/worlds';
import { audioEngine } from '../audio/audioEngine';
import { CompanionAccessoryId, CompanionId, Profile, WorldId } from '../types/lea';

interface Props {
  profile: Profile;
  totalStars: number;
  onSelectCompanion: (id: CompanionId) => void;
  onSelectAccessory: (id: CompanionAccessoryId) => void;
  onPreviewWorld: (worldId: WorldId) => void;
}

export const RewardsAlbum: React.FC<Props> = ({
  profile,
  totalStars,
  onSelectCompanion,
  onSelectAccessory,
  onPreviewWorld,
}) => {
  const totalTreasures = Object.values(profile.collectibles).reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-6 pb-8">
      {/* Companion Showcase & Wardrobe */}
      <section className="lea-card p-5 sm:p-6">
        <div className="flex flex-col items-center gap-5 sm:flex-row">
          <div className="flex flex-col items-center rounded-3xl bg-gradient-to-b from-sky-50 to-indigo-50 p-5 shadow-inner">
            <CompanionArt
              id={profile.companionId}
              accessory={profile.accessoryId}
              mood="happy"
              size={128}
              className="animate-lea-float"
            />
            <span className="mt-2 text-lg font-bold text-slate-800">
              {COMPANIONS.find((c) => c.id === profile.companionId)?.name}
            </span>
          </div>

          <div className="w-full flex-1 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-bold text-slate-800">Tu amigo y tesoros</h2>
              <div className="flex items-center gap-2 rounded-2xl bg-amber-100 px-4 py-2 text-base font-bold text-amber-900">
                <Star className="h-5 w-5 fill-amber-400 text-amber-500" />
                {totalStars} estrellas · {totalTreasures} tesoros
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-500">
                Elige tu acompañante
              </p>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                {COMPANIONS.map((c) => {
                  const selected = profile.companionId === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        audioEngine.playSfx('sparkle');
                        audioEngine.playSequence([{ text: `¡Hola! Soy ${c.name}, ${c.role}.` }]);
                        onSelectCompanion(c.id);
                      }}
                      className={`lea-btn-tactile flex flex-col items-center rounded-2xl p-2.5 text-center ${
                        selected
                          ? 'bg-emerald-50 ring-4 ring-emerald-400'
                          : 'bg-white ring-1 ring-slate-200'
                      }`}
                    >
                      <CompanionArt id={c.id} size={56} mood={selected ? 'happy' : 'idle'} />
                      <span className="mt-1 text-sm font-bold text-slate-800">{c.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-wide text-slate-500">
                Accesorios desbloqueables con estrellas
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {ACCESSORIES.map((acc) => {
                  const unlocked =
                    totalStars >= acc.unlockStars || profile.unlockedAccessories.includes(acc.id);
                  const active = profile.accessoryId === acc.id;
                  return (
                    <button
                      key={acc.id}
                      type="button"
                      disabled={!unlocked}
                      onClick={() => {
                        if (!unlocked) return;
                        audioEngine.playSfx('ding');
                        onSelectAccessory(acc.id);
                      }}
                      className={`lea-btn-tactile flex items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 text-left ${
                        active
                          ? 'bg-amber-100 text-amber-950 ring-3 ring-amber-400'
                          : unlocked
                            ? 'bg-white text-slate-800 ring-1 ring-slate-200'
                            : 'cursor-not-allowed bg-slate-100 text-slate-400 opacity-75'
                      }`}
                    >
                      <span className="text-sm font-bold">{acc.name}</span>
                      {active ? (
                        <Check className="h-5 w-5 shrink-0 text-amber-700" />
                      ) : unlocked ? (
                        <Sparkles className="h-4 w-4 shrink-0 text-amber-500" />
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-bold">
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

      {/* World Treasure Vitrine */}
      <section className="lea-card p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div>
            <h3 className="text-xl font-bold text-slate-800">
              Álbum de los {WORLD_LIST.length} mundos
            </h3>
            <p className="text-sm font-medium text-slate-600">
              Toca cualquier mundo para visitarlo ahora y ver sus tesoros.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {WORLD_LIST.map((w) => {
            const count = profile.collectibles[w.id] || 0;
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => {
                  audioEngine.playSfx('pop');
                  audioEngine.playSequence([{ text: w.name }]);
                  onPreviewWorld(w.id);
                }}
                className="lea-btn-tactile flex flex-col items-center rounded-3xl p-4 text-center"
                style={{
                  background: `linear-gradient(180deg, ${w.palette.skyTop}33 0%, ${w.palette.badgeBg} 100%)`,
                  border: `2px solid ${w.palette.cardBorder}`,
                }}
              >
                <WorldObjectArt kind={w.rewardObject} size={58} />
                <span className="mt-2 text-base font-bold text-slate-800">{w.shortName}</span>
                <span className="text-xs font-semibold text-slate-600">{w.rewardName}</span>
                <span
                  className="mt-2 inline-flex items-center gap-1 rounded-xl px-3 py-1 text-sm font-bold text-white"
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
