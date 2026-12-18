import React, { useState } from 'react';
import { Dices, Play, Volume2 } from 'lucide-react';
import {
  CORE_FAMILY_KEYS,
  EXPANDED_FAMILY_KEYS,
  SYLLABLE_FAMILIES,
} from '../data/curriculum';
import { getSyllableExamples } from '../engine/syllablePractice';
import type { ItemMastery } from '../types/lea';
import { EduIllustration } from '../art/EduIllustration';
import { audioEngine } from '../audio/audioEngine';

export interface MonoLaunchSelection {
  type: 'random' | 'family' | 'single';
  value?: string;
  mechanic: 'monoListen' | 'monoBubbles' | 'monoComplete';
}

interface Props {
  onStart: (selection: MonoLaunchSelection) => void;
  itemMastery?:Record<string,ItemMastery>;
}

const FAMILY_COLORS: Record<string, string> = {
  M: '#ec4899',
  P: '#f97316',
  S: '#10b981',
  L: '#0ea5e9',
  T: '#8b5cf6',
  N: '#eab308',
  D: '#f43f5e',
  F: '#14b8a6',
  B: '#6366f1',
  R: '#ef4444',
  C: '#06b6d4',
  PL: '#a855f7',
  TR: '#d97706',
};

export const MonoSelectorHub: React.FC<Props> = ({ onStart,itemMastery={} }) => {
  const mastered=(s:string)=>itemMastery[s]?.category==='syllable'&&itemMastery[s].firstTryCorrect>=2&&itemMastery[s].recentMastery>=70;
  const familyInfo=(key:string)=>{const items=SYLLABLE_FAMILIES[key];return {examples:new Set(items.flatMap(s=>getSyllableExamples(s.syllable).map(w=>w.id))).size,mastered:items.filter(s=>mastered(s.syllable)).length,total:items.length};};
  const [mechanic, setMechanic] = useState<'monoListen' | 'monoBubbles' | 'monoComplete'>('monoListen');

  return (
    <div className="space-y-5 pb-8">
      {/* Mode selector (Listen / Bubbles / Complete) */}
      <div className="lea-mono-mode-grid">
        {(
          [
            { id: 'monoListen', label: 'Escucha y elige' },
            { id: 'monoBubbles', label: 'Atrapa la sílaba' },
            { id: 'monoComplete', label: 'Completa la palabra' },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              audioEngine.playSfx('pop');
              audioEngine.playSequence([{ text: m.label }]);
              setMechanic(m.id);
            }}
            aria-pressed={mechanic===m.id}
            className={`lea-mono-mode lea-btn-tactile rounded-2xl text-base font-bold ${
              mechanic === m.id
                ? 'bg-[#e3d5ee] text-[#574366]'
                : 'bg-[#fff9ee] text-[#574366]'
            }`}
          >
            <span className="lea-mono-mode-picture" aria-hidden="true">{m.id==='monoListen'?<><Volume2 size={30}/><b>ma</b></>:m.id==='monoBubbles'?<><i>ma</i><i>pa</i></>:<><EduIllustration artKey="pato" size={56}/><b>__ to</b></>}</span>{m.label}
          </button>
        ))}
      </div>

      {/* Giant Mixed Random Card (preserved from original app!) */}
      <button
        type="button"
        onClick={() => {
          audioEngine.playSfx('sparkle');
          onStart({ type: 'random', mechanic });
        }}
        className="lea-btn-tactile flex w-full items-center justify-between gap-4 rounded-3xl bg-[#d6c2e7] p-5 text-left text-[#59456c] shadow-lg sm:p-6"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/20">
            <Dices className="h-10 w-10 text-white" strokeWidth={2.4} />
          </div>
          <div>
            <div className="text-2xl font-bold sm:text-3xl">¡De todo un poco!</div>
            <div className="text-sm font-semibold text-[#59456c] sm:text-base">
              Mezcla de sílabas con dificultad adaptativa
            </div>
          </div>
        </div>
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-fuchsia-600">
          <Play className="h-7 w-7 fill-current" />
        </div>
      </button>

      {/* Core 7 Families (M, P, S, L, T, N, D) */}
      <div>
        <h3 className="mb-2.5 text-lg font-bold text-slate-800 drop-shadow-xs">
          Familias principales (con voz natural grabada)
        </h3>
        <div className="lea-mono-families grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {CORE_FAMILY_KEYS.map((famKey) => {
            const items = SYLLABLE_FAMILIES[famKey];
            const color = FAMILY_COLORS[famKey] || '#8b5cf6';
            const info=familyInfo(famKey);
            return (
              <div
                key={famKey}
                className="lea-card flex flex-col gap-3 p-4"
                style={{ borderTop: `6px solid ${color}` }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-2xl text-2xl font-bold text-white shadow-xs"
                      style={{ backgroundColor: color }}
                    >
                      {famKey}
                    </span>
                    <div>
                      <div className="text-lg font-bold text-slate-800">Familia de la {famKey}</div>
                      <div className="text-xs font-semibold text-slate-500">
                        Toca una sílaba para escucharla y practicarla
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    data-mono-family={famKey}
                    aria-label={'Jugar familia '+famKey}
                    onClick={() => {
                      audioEngine.playSfx('pop');
                      onStart({ type: 'family', value: famKey, mechanic });
                    }}
                    className="lea-btn-tactile flex h-12 items-center gap-1.5 rounded-2xl px-4 text-sm font-bold text-white"
                    style={{ backgroundColor: color }}
                  >
                    <Play className="h-4 w-4 fill-current" />
                    Jugar
                  </button>
                </div>

                <div className="text-xs font-semibold text-slate-600" data-family-progress={famKey}>{info.mastered} de {info.total} sílabas dominadas · {info.examples} palabras para escuchar</div>
                <div className="grid grid-cols-5 gap-2">
                  {items.map((item) => (
                    <button
                      key={item.syllable}
                      type="button"
                      data-mono-syllable={item.syllable}
                      data-mono-mastered={mastered(item.syllable)}
                      onClick={() => {
                        audioEngine.playImmediateClip({
                          clipFile: item.clipFile,
                          text: item.syllable,
                        });
                        onStart({ type: 'single', value: item.syllable, mechanic });
                      }}
                      className="lea-btn-tactile flex min-h-14 flex-col items-center justify-center rounded-2xl bg-slate-50 text-slate-800 ring-1 ring-slate-200 hover:bg-amber-50"
                    >
                      <span className="text-xl font-bold leading-none">{item.syllable}</span>
                      <Volume2 className="mt-1 h-3.5 w-3.5 text-slate-400" />
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Expanded Families (F, B, R, C, PL, TR) */}
      <div>
        <h3 className="mb-2.5 text-lg font-bold text-slate-800 drop-shadow-xs">
          Nuevas familias y sílabas avanzadas
        </h3>
        <div className="lea-mono-families grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {EXPANDED_FAMILY_KEYS.map((famKey) => {
            const items = SYLLABLE_FAMILIES[famKey];
            const color = FAMILY_COLORS[famKey] || '#6366f1';
            const info=familyInfo(famKey);
            return (
              <div
                key={famKey}
                className="lea-card flex flex-col gap-3 p-4"
                style={{ borderTop: `5px solid ${color}` }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-lg font-bold text-slate-800">Familia {famKey}</span>
                  <button
                    type="button"
                    data-mono-family={famKey}
                    aria-label={'Jugar familia '+famKey}
                    onClick={() => {
                      audioEngine.playSfx('pop');
                      onStart({ type: 'family', value: famKey, mechanic });
                    }}
                    className="lea-btn-tactile flex h-10 items-center gap-1 rounded-xl px-3 text-sm font-bold text-white"
                    style={{ backgroundColor: color }}
                  >
                    <Play className="h-4 w-4 fill-current" />
                    Jugar
                  </button>
                </div>
                <div className="text-xs font-semibold text-slate-600" data-family-progress={famKey}>{info.mastered} de {info.total} sílabas dominadas · {info.examples} palabras para escuchar</div>
                <div className="grid grid-cols-5 gap-1.5">
                  {items.map((item) => (
                    <button
                      key={item.syllable}
                      type="button"
                      data-mono-syllable={item.syllable}
                      data-mono-mastered={mastered(item.syllable)}
                      onClick={() => {
                        audioEngine.playImmediateClip({
                          text: item.syllable,
                        });
                        onStart({ type: 'single', value: item.syllable, mechanic });
                      }}
                      className="lea-btn-tactile flex min-h-12 items-center justify-center rounded-xl bg-slate-50 text-base font-bold text-slate-800 ring-1 ring-slate-200"
                    >
                      {item.syllable}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
