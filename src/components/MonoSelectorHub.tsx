import React, { useState } from 'react';
import { Dices, Play, Volume2 } from 'lucide-react';
import {
  CORE_FAMILY_KEYS,
  EXPANDED_FAMILY_KEYS,
  SYLLABLE_FAMILIES,
} from '../data/curriculum';
import { SYLLABLE_FAMILY_METADATA } from '../data/curriculumProgression';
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
    <div className="lea-mono-hub pb-6">
      {/* Compact Top Strip: 3 modes + Mixed Launch */}
      <div className="lea-mono-top-strip">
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
              aria-pressed={mechanic === m.id}
              className={`lea-mono-mode lea-btn-tactile rounded-2xl font-bold ${
                mechanic === m.id
                  ? 'bg-[#e3d5ee] text-[#574366]'
                  : 'bg-[#fff9ee] text-[#574366]'
              }`}
            >
              <span className="lea-mono-mode-picture" aria-hidden="true">
                {m.id === 'monoListen' ? (
                  <><Volume2 size={22} /><b>ma</b></>
                ) : m.id === 'monoBubbles' ? (
                  <><i>ma</i><i>pa</i></>
                ) : (
                  <><EduIllustration artKey="pato" size={38} /><b>__to</b></>
                )}
              </span>
              <span className="lea-mono-mode-label">{m.label}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            audioEngine.playSfx('sparkle');
            onStart({ type: 'random', mechanic });
          }}
          className="lea-mono-mixed-btn lea-btn-tactile rounded-2xl bg-[#d6c2e7] text-left text-[#4d3860] shadow-md"
        >
          <span className="lea-mono-mixed-icon" aria-hidden="true">
            <Dices className="h-6 w-6 text-white" strokeWidth={2.4} />
          </span>
          <span className="min-w-0 flex-1">
            <strong className="block lea-mono-mixed-title">¡De todo un poco!</strong>
            <small className="block lea-mono-mixed-sub">Mezcla adaptativa</small>
          </span>
          <span className="lea-mono-mixed-play" aria-hidden="true">
            <Play className="h-4 w-4 fill-current" />
          </span>
        </button>
      </div>

      {/* Core 7 Families (M, P, S, L, T, N, D) */}
      <div>
        <h3 className="lea-mono-section-title">
          Familias iniciales (sílabas simples)
        </h3>
        <div className="lea-mono-core-grid">
          {CORE_FAMILY_KEYS.map((famKey) => {
            const items = SYLLABLE_FAMILIES[famKey];
            const color = FAMILY_COLORS[famKey] || '#8b5cf6';
            const info = familyInfo(famKey);
            const meta = SYLLABLE_FAMILY_METADATA[famKey];
            return (
              <div
                key={famKey}
                data-family-stage={meta?.structure}
                className="lea-card lea-mono-family-card"
                style={{ borderTop: `5px solid ${color}` }}
              >
                <div className="lea-mono-family-head">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="lea-mono-family-badge" style={{ backgroundColor: color }}>
                      {famKey}
                    </span>
                    <div className="min-w-0">
                      <div className="lea-mono-family-title truncate">{meta?.displayTitle ?? `Familia ${famKey}`}</div>
                      <div className="lea-mono-family-meta truncate" data-family-progress={famKey}>
                        {info.mastered}/{info.total} dominadas · {info.examples} palabras
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    data-mono-family={famKey}
                    aria-label={'Jugar familia ' + famKey}
                    onClick={() => {
                      audioEngine.playSfx('pop');
                      onStart({ type: 'family', value: famKey, mechanic });
                    }}
                    className="lea-mono-play-btn lea-btn-tactile"
                    style={{ backgroundColor: color }}
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Jugar
                  </button>
                </div>

                <div className="lea-mono-syll-grid">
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
                      className="lea-btn-tactile lea-mono-syll-btn"
                    >
                      <span>{item.syllable}</span>
                      <Volume2 className="h-3 w-3 text-slate-400" />
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Expanded Families (F, B, V, R, J, Ñ, CH, C/QU, G/GU, INV, PL, TR, BR) */}
      <div>
        <h3 className="lea-mono-section-title">
          Más familias, dígrafos, inversas y trabadas
        </h3>
        <div className="lea-mono-exp-grid">
          {EXPANDED_FAMILY_KEYS.map((famKey) => {
            const items = SYLLABLE_FAMILIES[famKey];
            const color = FAMILY_COLORS[famKey] || '#6366f1';
            const info = familyInfo(famKey);
            const meta = SYLLABLE_FAMILY_METADATA[famKey];
            return (
              <div
                key={famKey}
                data-family-stage={meta?.structure}
                className="lea-card lea-mono-family-card lea-mono-family-compact"
                style={{ borderTop: `4px solid ${color}` }}
              >
                <div className="lea-mono-family-head">
                  <div className="min-w-0">
                    <span className="lea-mono-family-title">{meta?.displayTitle ?? `Familia ${famKey}`}</span>
                    <div className="lea-mono-family-meta truncate" data-family-progress={famKey}>
                      {info.mastered}/{info.total} · {info.examples} pal.
                    </div>
                  </div>
                  <button
                    type="button"
                    data-mono-family={famKey}
                    aria-label={'Jugar familia ' + famKey}
                    onClick={() => {
                      audioEngine.playSfx('pop');
                      onStart({ type: 'family', value: famKey, mechanic });
                    }}
                    className="lea-mono-play-btn lea-btn-tactile"
                    style={{ backgroundColor: color }}
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Jugar
                  </button>
                </div>
                <div className="lea-mono-syll-grid">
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
                      className="lea-btn-tactile lea-mono-syll-btn"
                    >
                      <span>{item.syllable}</span>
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
