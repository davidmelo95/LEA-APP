import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Sparkles, Volume2 } from 'lucide-react';
import { CompanionArt, COMPANIONS } from '../art/CompanionArt';
import { LeaLogo } from '../art/LeaLogo';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { ALL_AREAS } from '../data/levels';
import { ALL_WORLD_IDS, BOY_WORLDS, GIRL_WORLDS, WORLDS } from '../data/worlds';
import { VOICE_PACK_LIST } from '../audio/voiceCatalog';
import { audioEngine } from '../audio/audioEngine';
import {
  AreaId,
  CompanionId,
  DifficultyMode,
  Profile,
  VoiceId,
  WorldId,
  WorldPreferenceGroup,
} from '../types/lea';

interface OnboardingWizardProps {
  profile: Profile;
  onComplete: (updated: Profile) => void;
  onSkip: () => void;
}

const FEATURED_COMPANIONS: CompanionId[] = [
  'coral',
  'hadaLila',
  'unicornioEstrella',
  'sirenaNube',
  'gatitoMiel',
  'mariposaLuz',
  'chispa',
  'superRayo',
  'dino',
  'astro',
  'bit',
  'zorroExplorador',
];

export const OnboardingWizard: React.FC<OnboardingWizardProps> = ({
  profile,
  onComplete,
  onSkip,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [name, setName] = useState(profile.name || 'Leah');
  const [age, setAge] = useState<number>(profile.age || 6);
  const [genderPref, setGenderPref] = useState<'nina' | 'nino' | 'neutro'>(profile.genderPref ?? 'nina');
  const [worldGroup, setWorldGroup] = useState<WorldPreferenceGroup>(profile.worldRotation.preference ?? 'nina');
  const [favorites, setFavorites] = useState<WorldId[]>(
    profile.worldRotation.favorites.length > 0 ? profile.worldRotation.favorites : ['hadas', 'sirenas'],
  );
  const [companionId, setCompanionId] = useState<CompanionId>(profile.companionId ?? 'coral');
  const [voiceId, setVoiceId] = useState<VoiceId>(profile.audio.voiceId ?? 'femenina-natural');
  const [difficultyMode, setDifficultyMode] = useState<DifficultyMode>(profile.difficultyMode ?? 'auto');
  const [priorityAreas, setPriorityAreas] = useState<AreaId[]>(
    profile.priorityAreas && profile.priorityAreas.length > 0
      ? profile.priorityAreas
      : ['mono', 'silabas', 'numeros'],
  );
  const [sessionLength, setSessionLength] = useState<4 | 6 | 8>(profile.sessionLength ?? 6);
  const [reducedMotion, setReducedMotion] = useState<boolean>(profile.accessibility.reducedMotion);

  const stepPrompts: Record<1 | 2 | 3 | 4, string> = {
    1: '¡Hola! Bienvenida a LEA. Vamos a preparar tu aventura mágica.',
    2: 'Elige los mundos mágicos que más te gusten para jugar.',
    3: 'Escoge tu amigo acompañante y la voz que te guiará.',
    4: 'Ajusta el ritmo de aprendizaje. Todo puede cambiarse después en el Panel de Padres.',
  };

  useEffect(() => {
    audioEngine.configure({ ...profile.audio, voiceId });
    audioEngine.setLastPrompt([{ text: stepPrompts[step], contentType: 'instruction' }]);
    void audioEngine.playSequence([{ text: stepPrompts[step], contentType: 'instruction' }]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const handleGenderChange = (next: 'nina' | 'nino' | 'neutro') => {
    setGenderPref(next);
    if (next === 'nina') {
      setWorldGroup('nina');
      setFavorites(['hadas', 'sirenas', 'hielo']);
    } else if (next === 'nino') {
      setWorldGroup('nino');
      setFavorites(['heroes', 'dinosaurios', 'espacio']);
    } else {
      setWorldGroup('todas');
      setFavorites(['hadas', 'espacio', 'dinosaurios']);
    }
  };

  const toggleFavorite = (id: WorldId) => {
    audioEngine.playSfx('pop');
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((w) => w !== id) : [...prev, id].slice(-6),
    );
  };

  const togglePriorityArea = (id: AreaId) => {
    audioEngine.playSfx('pop');
    setPriorityAreas((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id],
    );
  };

  const previewVoice = (vid: VoiceId) => {
    setVoiceId(vid);
    audioEngine.configure({ ...profile.audio, voiceId: vid });
    audioEngine.playSfx('sparkle');
    void audioEngine.playSequence([
      {
        clipFile: 'praise_1.mp3',
        text: '¡Excelente! Vamos a aprender jugando juntos.',
        contentType: 'instruction',
      },
    ]);
  };

  const handleFinish = () => {
    audioEngine.playSfx('fanfare');
    const cleanName = name.trim() || 'Leah';
    const nextProfile: Profile = {
      ...profile,
      name: cleanName,
      age,
      genderPref,
      onboardingCompleted: true,
      companionId,
      difficultyMode,
      priorityAreas,
      sessionLength,
      audio: {
        ...profile.audio,
        voiceId,
      },
      accessibility: {
        ...profile.accessibility,
        reducedMotion,
      },
      worldRotation: {
        ...profile.worldRotation,
        preference: worldGroup,
        autoRotate: true,
        fixedWorldId: null,
        favorites: favorites.length > 0 ? favorites : [worldGroup === 'nino' ? 'heroes' : 'hadas'],
        customSelected:
          worldGroup === 'personalizado' && favorites.length > 0 ? favorites : [...ALL_WORLD_IDS],
      },
      updatedAt: Date.now(),
    };
    onComplete(nextProfile);
  };

  const worldCandidates =
    worldGroup === 'nina'
      ? GIRL_WORLDS.slice(0, 8)
      : worldGroup === 'nino'
        ? BOY_WORLDS.slice(0, 8)
        : [
            'hadas',
            'sirenas',
            'hielo',
            'bosque',
            'heroes',
            'dinosaurios',
            'espacio',
            'plataformas',
          ] as WorldId[];

  return (
    <div
      data-testid="onboarding-wizard"
      className="min-h-dvh w-full flex flex-col items-center justify-center p-2 sm:p-5 overflow-y-auto"
    >
      <div className="w-full max-w-3xl rounded-[2rem] bg-white/95 border-4 border-white shadow-[0_18px_40px_rgba(14,116,144,0.22)] p-4 sm:p-6 flex flex-col gap-4">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <LeaLogo variant="compact" className="h-11 w-auto" />
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-sky-600">
                Paso {step} de 4
              </div>
              <h1 className="text-lg sm:text-2xl font-black text-slate-800 leading-tight">
                {step === 1 && '¿Quién va a jugar hoy?'}
                {step === 2 && 'Elige tus mundos mágicos'}
                {step === 3 && 'Tu amigo y la voz guía'}
                {step === 4 && 'Ritmo y preferencias'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => audioEngine.replayPrompt()}
              className="lea-btn w-11 h-11 rounded-full bg-sky-100 text-sky-700 border-2 border-sky-200 flex items-center justify-center"
              aria-label="Escuchar explicación"
            >
              <Volume2 className="w-5 h-5" />
            </button>
            <button
              type="button"
              data-testid="onboarding-skip"
              onClick={onSkip}
              className="lea-btn px-3 py-2 rounded-full bg-slate-100 text-slate-600 font-extrabold text-xs sm:text-sm border border-slate-200"
            >
              Omitir
            </button>
          </div>
        </div>

        {/* Step progress bar */}
        <div className="grid grid-cols-4 gap-2">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`h-2.5 rounded-full transition-all ${
                s <= step ? 'bg-gradient-to-r from-sky-400 to-fuchsia-500' : 'bg-slate-200'
              }`}
            />
          ))}
        </div>

        {/* STEP 1: Name, Age & Optional Style */}
        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-4 items-center">
            <div className="flex flex-col items-center justify-center p-3 rounded-3xl bg-gradient-to-b from-sky-50 to-pink-50 border-2 border-sky-100">
              <CompanionArt id={companionId} mood="happy" size={112} />
              <span className="mt-1 text-xs font-extrabold text-sky-700">¡Hola, {name || 'amigo'}!</span>
            </div>

            <div className="flex flex-col gap-3">
              <div>
                <label htmlFor="onb-name" className="block text-sm font-extrabold text-slate-700 mb-1">
                  Nombre de la niña o niño
                </label>
                <input
                  id="onb-name"
                  data-testid="onboarding-name-input"
                  type="text"
                  maxLength={22}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Leah"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-sky-200 text-lg font-extrabold text-slate-800 bg-sky-50/40 focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <div className="text-sm font-extrabold text-slate-700 mb-1.5">Edad aproximada</div>
                <div className="flex flex-wrap gap-2">
                  {[4, 5, 6, 7, 8].map((a) => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => {
                        audioEngine.playSfx('pop');
                        setAge(a);
                      }}
                      className={`lea-btn px-4 py-2 rounded-2xl font-black text-base border-2 ${
                        age === a
                          ? 'bg-sky-500 text-white border-sky-600 shadow-md'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {a} años
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-sm font-extrabold text-slate-700 mb-1.5">
                  Estilo de aventuras preferido (opcional)
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'nina' as const, label: 'Hadas y Fantasía' },
                    { id: 'nino' as const, label: 'Héroes y Aventura' },
                    { id: 'neutro' as const, label: 'Todos mezclados' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        audioEngine.playSfx('pop');
                        handleGenderChange(opt.id);
                      }}
                      className={`lea-btn px-3 py-2.5 rounded-2xl font-extrabold text-xs sm:text-sm border-2 text-center ${
                        genderPref === opt.id
                          ? 'bg-fuchsia-500 text-white border-fuchsia-600 shadow-md'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Worlds & Favorites */}
        {step === 2 && (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'nina' as const, label: 'Fantasía y Hadas (14)' },
                { id: 'nino' as const, label: 'Aventura y Héroes (18)' },
                { id: 'todas' as const, label: 'Todos los mundos (32)' },
                { id: 'personalizado' as const, label: 'Solo mis favoritos' },
              ].map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => {
                    audioEngine.playSfx('pop');
                    setWorldGroup(g.id);
                  }}
                  className={`lea-btn px-3.5 py-2 rounded-full font-extrabold text-xs sm:text-sm border-2 ${
                    worldGroup === g.id
                      ? 'bg-sky-500 text-white border-sky-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>

            <p className="text-xs sm:text-sm font-bold text-slate-600">
              Toca los mundos que más le gusten para darles prioridad (los mundos cambian solos en cada juego):
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {worldCandidates.map((wid) => {
                const w = WORLDS[wid];
                const selected = favorites.includes(wid);
                return (
                  <button
                    key={wid}
                    type="button"
                    onClick={() => toggleFavorite(wid)}
                    className={`lea-btn p-2.5 rounded-2xl border-2 flex flex-col items-center gap-1.5 text-center transition-all ${
                      selected
                        ? 'border-fuchsia-500 ring-2 ring-fuchsia-300 shadow-md'
                        : 'border-slate-200 bg-white'
                    }`}
                    style={{
                      background: `linear-gradient(160deg, ${w.palette.skyTop}33, ${w.palette.skyBottom}55)`,
                    }}
                  >
                    <WorldObjectArt kind={w.rewardObject} size={44} />
                    <span className="text-xs font-black text-slate-800 leading-tight">{w.shortName}</span>
                    {selected && (
                      <span className="text-[10px] font-black text-fuchsia-700 bg-white/90 px-2 py-0.5 rounded-full">
                        Favorito
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 3: Companion + 2 Official Voices */}
        {step === 3 && (
          <div className="flex flex-col gap-4">
            <div>
              <div className="text-sm font-extrabold text-slate-700 mb-2">
                Elige tu amigo acompañante
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {FEATURED_COMPANIONS.map((cid) => {
                  const meta = COMPANIONS.find((c) => c.id === cid);
                  const active = companionId === cid;
                  return (
                    <button
                      key={cid}
                      type="button"
                      onClick={() => {
                        audioEngine.playSfx('sparkle');
                        setCompanionId(cid);
                      }}
                      className={`lea-btn p-2 rounded-2xl border-2 flex flex-col items-center gap-1 ${
                        active
                          ? 'bg-sky-50 border-sky-500 ring-2 ring-sky-300 shadow-md'
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      <CompanionArt id={cid} mood={active ? 'happy' : 'idle'} size={54} />
                      <span className="text-[11px] font-black text-slate-700 leading-tight text-center">
                        {meta?.name ?? cid}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="text-sm font-extrabold text-slate-700 mb-2">
                Elige la voz en español latinoamericano (toca para escuchar)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {VOICE_PACK_LIST.map((vp) => {
                  const active = voiceId === vp.id;
                  return (
                    <button
                      key={vp.id}
                      type="button"
                      data-testid={`onboarding-voice-${vp.id}`}
                      onClick={() => previewVoice(vp.id)}
                      className={`lea-btn p-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 ${
                        active
                          ? 'bg-gradient-to-r from-sky-500 to-indigo-500 text-white border-indigo-600 shadow-md'
                          : 'bg-slate-50 text-slate-800 border-slate-200'
                      }`}
                    >
                      <div>
                        <div className="font-black text-base">{vp.shortLabel}</div>
                        <div className={`text-xs font-bold ${active ? 'text-sky-100' : 'text-slate-500'}`}>
                          630 audios grabados · Español latino
                        </div>
                      </div>
                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                          active ? 'bg-white/25 text-white' : 'bg-sky-100 text-sky-700'
                        }`}
                      >
                        <Volume2 className="w-5 h-5" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Difficulty, Priorities & Session Length */}
        {step === 4 && (
          <div className="flex flex-col gap-3.5">
            <div>
              <div className="text-sm font-extrabold text-slate-700 mb-1.5">Dificultad inicial</div>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'auto' as const, label: 'Automática (Recomendado)' },
                  { id: 'principiante' as const, label: 'Principiante' },
                  { id: 'facil' as const, label: 'Fácil' },
                  { id: 'intermedio' as const, label: 'Intermedio' },
                ].map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => {
                      audioEngine.playSfx('pop');
                      setDifficultyMode(d.id);
                    }}
                    className={`lea-btn px-3.5 py-2 rounded-2xl font-extrabold text-xs sm:text-sm border-2 ${
                      difficultyMode === d.id
                        ? 'bg-emerald-500 text-white border-emerald-600'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sm font-extrabold text-slate-700 mb-1.5">
                Áreas prioritarias (opcional)
              </div>
              <div className="flex flex-wrap gap-2">
                {ALL_AREAS.slice(0, 8).map((area) => {
                  const active = priorityAreas.includes(area.id);
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => togglePriorityArea(area.id)}
                      className={`lea-btn px-3 py-1.5 rounded-full text-xs font-extrabold border-2 ${
                        active
                          ? 'bg-violet-500 text-white border-violet-600'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      {area.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <div className="text-sm font-extrabold text-slate-700 mb-1.5">Duración de cada juego</div>
                <div className="flex gap-2">
                  {([4, 6, 8] as const).map((len) => (
                    <button
                      key={len}
                      type="button"
                      onClick={() => {
                        audioEngine.playSfx('pop');
                        setSessionLength(len);
                      }}
                      className={`lea-btn flex-1 py-2 rounded-2xl font-black text-sm border-2 ${
                        sessionLength === len
                          ? 'bg-amber-400 text-amber-950 border-amber-500'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {len} retos
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-sm font-extrabold text-slate-700 mb-1.5">Animaciones</div>
                <button
                  type="button"
                  onClick={() => setReducedMotion((v) => !v)}
                  className={`lea-btn w-full py-2 px-3 rounded-2xl font-extrabold text-xs sm:text-sm border-2 ${
                    reducedMotion
                      ? 'bg-sky-100 text-sky-900 border-sky-400'
                      : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  {reducedMotion ? 'Movimiento reducido activado' : 'Animaciones completas mágicas'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer navigation */}
        <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4)}
              className="lea-btn px-4 py-2.5 rounded-2xl bg-slate-100 text-slate-700 font-extrabold text-sm flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              Atrás
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              type="button"
              data-testid="onboarding-next"
              onClick={() => {
                audioEngine.playSfx('pop');
                setStep((s) => (s + 1) as 1 | 2 | 3 | 4);
              }}
              className="lea-btn px-6 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-fuchsia-500 text-white font-black text-base shadow-lg flex items-center gap-2"
            >
              Siguiente
              <ArrowRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="button"
              data-testid="onboarding-finish"
              onClick={handleFinish}
              className="lea-btn px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-black text-base shadow-lg flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              ¡Empezar a jugar!
              <Check className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
