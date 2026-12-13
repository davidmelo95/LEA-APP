import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { EduIllustration } from '../art/EduIllustration';
import {
  ALPHABET,
  AlphabetEntry,
  SYLLABLE_FAMILIES,
} from '../data/curriculum';
import { LevelParams } from '../data/levels';
import { pickMotivationalPhrase } from '../data/phrases';
import { audioEngine } from '../audio/audioEngine';
import { getErrorScaffolding } from '../engine/adaptive';
import {
  AdaptiveGenContext,
  generateAdaptiveSyllableRound,
  generateAlphabetRound,
  generatePhonologicalRound,
  generatePhraseRound,
  generateWordRound,
  shuffle,
} from '../engine/exerciseGenerator';
import { ConcreteDifficulty, ItemMastery } from '../types/lea';
import { RoundOutcome } from './NumbersAndMathGames';

export type LiteracyGameKind =
  | 'monoListen'
  | 'monoBubbles'
  | 'monoComplete'
  | 'buildWord'
  | 'abcFind'
  | 'abcPicture'
  | 'abcBubbles'
  | 'abcCase'
  | 'abcExplore'
  | 'phonological'
  | 'phraseRead';

interface Props {
  kind: LiteracyGameKind;
  monoMode?: { type: 'random' | 'family' | 'single'; value?: string };
  roundNumber: number;
  difficulty: ConcreteDifficulty;
  hintSignal: number;
  itemMastery?: Record<string, ItemMastery>;
  levelParams?: LevelParams;
  onPromptChange: (text: string) => void;
  onCompanionMood: (mood: 'idle' | 'happy' | 'thinking' | 'encourage') => void;
  onRoundComplete: (outcome: RoundOutcome) => void;
  onAttemptLog: (
    correct: boolean,
    itemId: string,
    firstTry: boolean,
    confusedWith?: string,
    assisted?: boolean,
  ) => void;
}

const FLOAT_POS = [
  { left: '6%', top: '8%' },
  { left: '38%', top: '4%' },
  { left: '68%', top: '10%' },
  { left: '12%', top: '50%' },
  { left: '44%', top: '47%' },
  { left: '70%', top: '52%' },
];

export const LiteracyGames: React.FC<Props> = ({
  kind,
  monoMode = { type: 'random' },
  roundNumber,
  difficulty,
  hintSignal,
  itemMastery,
  levelParams,
  onPromptChange,
  onCompanionMood,
  onRoundComplete,
  onAttemptLog,
}) => {
  const startTimeRef = useRef(Date.now());
  const usedItemIdsRef = useRef<string[]>([]);
  const [errors, setErrors] = useState(0);
  const [assisted, setAssisted] = useState(false);
  const [locked, setLocked] = useState(false);
  const [goodKey, setGoodKey] = useState<string | null>(null);
  const [badKey, setBadKey] = useState<string | null>(null);

  // Word builder state
  const [builtSlots, setBuiltSlots] = useState<string[]>([]);
  const [usedTileIds, setUsedTileIds] = useState<number[]>([]);
  // Active word highlight in phrase reading
  const [activePhraseWord, setActivePhraseWord] = useState<number | null>(null);

  useEffect(() => {
    if (roundNumber === 1) {
      usedItemIdsRef.current = [];
    }
  }, [roundNumber, kind]);

  const roundData = useMemo(() => {
    const ctx: AdaptiveGenContext = {
      itemMastery,
      excludeItemIds: usedItemIdsRef.current.slice(-3),
      levelParams,
    };

    if (kind === 'monoListen' || kind === 'monoBubbles' || kind === 'monoComplete') {
      const { target, options } = generateAdaptiveSyllableRound(difficulty, monoMode, Math.random, ctx);
      usedItemIdsRef.current.push(target.syllable);
      return {
        type: kind,
        target,
        choices: options,
        positions: shuffle(FLOAT_POS).slice(0, options.length),
      };
    }
    if (kind === 'buildWord') {
      const { word, syllableChoices } = generateWordRound(difficulty, Math.random, ctx);
      usedItemIdsRef.current.push(word.id);
      const tiles = syllableChoices.map((s, idx) => ({ s, id: idx }));
      return { type: 'buildWord' as const, word, tiles };
    }
    if (kind === 'phonological') {
      const entry = generatePhonologicalRound(difficulty, Math.random, ctx);
      usedItemIdsRef.current.push(entry.id);
      return { type: 'phonological' as const, entry };
    }
    if (kind === 'phraseRead') {
      const data = generatePhraseRound(difficulty, Math.random, ctx);
      usedItemIdsRef.current.push(data.entry.id);
      return { type: 'phraseRead' as const, ...data };
    }
    if (kind === 'abcExplore') {
      return { type: 'abcExplore' as const };
    }
    if (kind === 'abcFind') {
      const abc = generateAlphabetRound(difficulty, 4, Math.random, ctx);
      usedItemIdsRef.current.push(abc.target.key);
      return { type: 'abcFind' as const, target: abc.target };
    }
    if (kind === 'abcBubbles') {
      const abc = generateAlphabetRound(difficulty, difficulty <= 2 ? 4 : 5, Math.random, ctx);
      usedItemIdsRef.current.push(abc.target.key);
      return {
        type: 'abcBubbles' as const,
        target: abc.target,
        options: abc.options,
        positions: shuffle(FLOAT_POS).slice(0, abc.options.length),
      };
    }
    // abcPicture or abcCase
    const abc = generateAlphabetRound(difficulty, difficulty <= 2 ? 3 : 4, Math.random, ctx);
    usedItemIdsRef.current.push(abc.target.key);
    return { type: kind, target: abc.target, options: abc.options };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, monoMode.type, monoMode.value, roundNumber, difficulty, levelParams]);

  useEffect(() => {
    startTimeRef.current = Date.now();
    setErrors(0);
    setAssisted(false);
    setLocked(false);
    setGoodKey(null);
    setBadKey(null);
    setBuiltSlots([]);
    setUsedTileIds([]);
    setActivePhraseWord(null);
    onCompanionMood('idle');

    if (roundData.type === 'monoListen') {
      onPromptChange('Escucha con atención y toca la sílaba que suena.');
      const items =
        roundNumber === 1
          ? [
              { clipFile: 'inst_mono_listen.mp3', text: 'Escucha bien y toca la sílaba que suena.' },
              { clipFile: roundData.target.clipFile, text: roundData.target.syllable },
            ]
          : [{ clipFile: roundData.target.clipFile, text: roundData.target.syllable }];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    } else if (roundData.type === 'monoBubbles') {
      onPromptChange('Revienta la burbuja con la sílaba que escuchas.');
      const items =
        roundNumber === 1
          ? [
              { clipFile: 'inst_catch.mp3', text: 'Toca solamente la que te pido.' },
              { clipFile: roundData.target.clipFile, text: roundData.target.syllable },
            ]
          : [{ clipFile: roundData.target.clipFile, text: roundData.target.syllable }];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    } else if (roundData.type === 'monoComplete') {
      onPromptChange(`Mira el dibujo de ${roundData.target.word}. ¿Qué sílaba falta?`);
      const items = [
        { clipFile: 'inst_mono_complete.mp3', text: 'Mira el dibujo. ¿Qué sílaba falta para completar la palabra?' },
        { text: roundData.target.word },
      ];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    } else if (roundData.type === 'buildWord') {
      onPromptChange('Escucha la palabra y toca sus sílabas en orden.');
      const items =
        roundNumber === 1
          ? [
              { clipFile: 'inst_word_build.mp3', text: 'Escucha la palabra y toca sus sílabas en orden.' },
              { clipFile: roundData.word.clipFile, text: roundData.word.word.toLowerCase() },
            ]
          : [{ clipFile: roundData.word.clipFile, text: roundData.word.word.toLowerCase() }];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    } else if (roundData.type === 'phonological') {
      onPromptChange(roundData.entry.promptSpoken);
      const items = [{ text: roundData.entry.promptSpoken }];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    } else if (roundData.type === 'phraseRead') {
      const prompt = `Lee o toca las palabras: "${roundData.entry.phrase}". ¿Qué dibujo corresponde?`;
      onPromptChange(prompt);
      const items = [{ text: `${roundData.entry.phrase}. Toca el dibujo correcto.` }];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    } else if (roundData.type === 'abcExplore') {
      const text = 'Toca cualquier letra para escuchar su nombre y su palabra.';
      onPromptChange(text);
      const items = [{ clipFile: 'inst_abc_explore.mp3', text }];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    } else if (roundData.type === 'abcFind') {
      const t = roundData.target;
      const text = `Selecciona la ${t.letter} de ${t.word}`;
      onPromptChange(text);
      const items = [{ clipFile: t.clipSelect, text }];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    } else if (roundData.type === 'abcPicture') {
      const t = roundData.target;
      onPromptChange('Escucha la letra y toca el dibujo que empieza con ella.');
      const items =
        roundNumber === 1
          ? [
              { clipFile: 'inst_abc_picture.mp3', text: 'Escucha la letra y toca el dibujo que va con ella.' },
              { clipFile: t.clipAbc, text: `${t.letter} de ${t.word}` },
            ]
          : [{ clipFile: t.clipAbc, text: `${t.letter} de ${t.word}` }];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    } else if (roundData.type === 'abcBubbles') {
      const t = roundData.target;
      const text = `Revienta la burbuja de la ${t.letter} de ${t.word}`;
      onPromptChange(text);
      const items = [{ clipFile: t.clipSelect, text: `Selecciona la ${t.letter} de ${t.word}` }];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    } else if (roundData.type === 'abcCase') {
      const t = roundData.target;
      const text = `Encuentra la minúscula de la letra ${t.letter}`;
      onPromptChange(text);
      const items = [{ clipFile: t.clipAbc, text: `Encuentra la minúscula de ${t.letter} de ${t.word}` }];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    }
  }, [roundData, roundNumber]);

  useEffect(() => {
    if (hintSignal > 0) {
      setAssisted(true);
      setErrors((e) => Math.max(e, 2));
      const p = pickMotivationalPhrase('pista', false);
      onCompanionMood('encourage');
      audioEngine.playSequence([{ text: p.text }]);
    }
  }, [hintSignal]);

  const scaffolding = getErrorScaffolding(errors);

  const judgeChoice = (
    chosenId: string,
    targetId: string,
    spokenClip: string | undefined,
    spokenText: string,
  ) => {
    if (locked) return;
    const wasFirstTry = errors === 0;
    const wasAssisted = assisted || scaffolding.showHint;

    if (chosenId === targetId) {
      setLocked(true);
      setGoodKey(chosenId);
      onCompanionMood('happy');
      audioEngine.playSfx('ding');
      onAttemptLog(true, targetId, wasFirstTry && !wasAssisted, undefined, wasAssisted);
      const praise = pickMotivationalPhrase(errors > 0 ? 'reintento' : 'acierto', true);
      audioEngine
        .playSequence([
          { clipFile: spokenClip, text: spokenText },
          { clipFile: praise.clipFile, text: praise.text },
        ])
        .then(() => {
          setTimeout(() => {
            onRoundComplete({
              itemId: targetId,
              firstTry: wasFirstTry && !wasAssisted,
              assisted: wasAssisted,
              responseMs: Date.now() - startTimeRef.current,
            });
          }, 360);
        });
    } else {
      const nextErr = errors + 1;
      setErrors(nextErr);
      setBadKey(chosenId);
      onCompanionMood('encourage');
      audioEngine.playSfx('wrong');
      onAttemptLog(false, targetId, false, chosenId, false);
      const errP = nextErr >= 2 ? pickMotivationalPhrase('pista', false) : pickMotivationalPhrase('error', true);
      audioEngine.playSequence([
        { clipFile: spokenClip, text: spokenText },
        { clipFile: errP.clipFile, text: errP.text },
      ]);
      setTimeout(() => setBadKey(null), 500);
    }
  };

  /* ---- 0A. CONCIENCIA FONOLÓGICA (RIMAS, SONIDO INICIAL, PALMADAS DE SÍLABAS) ---- */
  if (roundData.type === 'phonological') {
    const { entry } = roundData;
    const correctOpt = entry.options.find((o) => o.id === entry.correctId);

    return (
      <div className="lea-card flex flex-col items-center gap-5 p-6 sm:p-8">
        <button
          type="button"
          onClick={() => audioEngine.playSequence([{ text: entry.promptSpoken }])}
          aria-label={`Escuchar ${entry.promptWord}`}
          className="lea-btn-tactile flex flex-col items-center gap-2 rounded-3xl bg-gradient-to-br from-sky-50 to-indigo-50 px-8 py-4 ring-2 ring-sky-200"
        >
          <EduIllustration artKey={entry.promptArt} size={86} />
          <div className="flex items-center gap-2 text-2xl font-bold text-slate-800">
            <span>{entry.promptWord}</span>
            <Volume2 className="h-5 w-5 text-sky-600" />
          </div>
        </button>

        <div className="flex flex-wrap justify-center gap-4">
          {entry.options.map((opt) => {
            const isCorrect = opt.id === entry.correctId;
            const isGood = goodKey === opt.id;
            const isBad = badKey === opt.id;
            const isHint = scaffolding.showHint && isCorrect;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  judgeChoice(
                    isCorrect ? entry.id : opt.id,
                    entry.id,
                    undefined,
                    opt.spoken,
                  )
                }
                className={`lea-btn-tactile flex min-h-32 min-w-32 flex-col items-center justify-center gap-2 rounded-3xl px-6 py-4 ${
                  isGood || (goodKey === entry.id && isCorrect)
                    ? 'bg-emerald-500 text-white'
                    : isBad
                      ? 'animate-lea-shake bg-rose-100 text-rose-800'
                      : isHint
                        ? 'animate-lea-hint bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                        : 'bg-white text-slate-800 ring-2 ring-sky-100'
                }`}
              >
                {opt.artKey ? (
                  <>
                    <EduIllustration artKey={opt.artKey} size={66} />
                    <span className="text-lg font-bold">{opt.label}</span>
                  </>
                ) : (
                  <>
                    <span className="text-4xl font-bold">{opt.label}</span>
                    <div className="flex gap-1.5" aria-hidden="true">
                      {Array.from({ length: Number(opt.label) || 1 }, (_, idx) => (
                        <span key={idx} className="h-3.5 w-3.5 rounded-full bg-amber-400" />
                      ))}
                    </div>
                  </>
                )}
              </button>
            );
          })}
        </div>

        {correctOpt && scaffolding.showHint && (
          <p className="text-sm font-bold text-amber-700">
            Pista: escucha con atención el sonido que se parece.
          </p>
        )}
      </div>
    );
  }

  /* ---- 0B. LECTURA DE FRASES CORTAS DECODIFICABLES ---- */
  if (roundData.type === 'phraseRead') {
    const { entry, options } = roundData;
    const words = entry.phrase.split(' ');
    return (
      <div className="lea-card flex flex-col items-center gap-6 p-6 sm:p-8">
        {/* Tappable decodable phrase words */}
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-3xl bg-amber-50/80 px-5 py-4 ring-2 ring-amber-200">
          {words.map((w, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setActivePhraseWord(idx);
                audioEngine.playSfx('pop');
                audioEngine.playImmediateClip({ text: w.replace(/[.,¡!¿?]/g, '') });
                setTimeout(() => setActivePhraseWord(null), 600);
              }}
              className={`rounded-2xl px-3.5 py-2 text-2xl font-bold transition-all sm:text-3xl ${
                activePhraseWord === idx
                  ? 'scale-110 bg-amber-400 text-amber-950 shadow'
                  : 'bg-white text-slate-800 hover:bg-sky-50'
              }`}
            >
              {w}
            </button>
          ))}
        </div>

        {/* Illustrated comprehension choices */}
        <div className="flex flex-wrap justify-center gap-4">
          {options.map((opt) => {
            const optId = opt.correct ? entry.id : `dist_${opt.label}`;
            const isGood = goodKey === optId;
            const isBad = badKey === optId;
            const isHint = scaffolding.showHint && opt.correct;
            return (
              <button
                key={opt.label}
                type="button"
                onClick={() => judgeChoice(optId, entry.id, undefined, opt.label)}
                className={`lea-btn-tactile flex min-h-36 min-w-36 flex-col items-center justify-center gap-2 rounded-3xl px-6 py-4 ${
                  isGood
                    ? 'bg-emerald-500 text-white'
                    : isBad
                      ? 'animate-lea-shake bg-rose-100 text-rose-800'
                      : isHint
                        ? 'animate-lea-hint bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                        : 'bg-white text-slate-800 ring-2 ring-teal-100'
                }`}
              >
                <EduIllustration artKey={opt.artKey} size={74} />
                <span className="text-lg font-bold">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* ---- 1. MONO LISTEN ---- */
  if (roundData.type === 'monoListen') {
    const { target, choices } = roundData;
    return (
      <div className="lea-card flex flex-col items-center p-6 sm:p-8">
        <div className="flex flex-wrap justify-center gap-4 sm:gap-5">
          {choices.map((s) => {
            const isGood = goodKey === s.syllable;
            const isBad = badKey === s.syllable;
            const isHint = scaffolding.showHint && s.syllable === target.syllable;
            return (
              <button
                key={s.syllable}
                type="button"
                onClick={() => judgeChoice(s.syllable, target.syllable, s.clipFile, s.syllable)}
                className={`lea-btn-tactile flex min-h-32 min-w-32 flex-col items-center justify-center gap-1 rounded-3xl px-6 py-4 ${
                  isGood
                    ? 'bg-emerald-500 text-white'
                    : isBad
                      ? 'animate-lea-shake bg-rose-100 text-rose-800'
                      : isHint
                        ? 'animate-lea-hint bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                        : 'bg-white text-slate-800 ring-2 ring-purple-100'
                }`}
              >
                <span className="text-5xl font-bold">{s.syllable}</span>
                <div className="flex items-center gap-1.5 text-sm font-bold opacity-80">
                  <EduIllustration artKey={s.artKey} size={26} />
                  <span>{s.word}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* ---- 2. MONO BUBBLES ---- */
  if (roundData.type === 'monoBubbles') {
    const { target, choices, positions } = roundData;
    return (
      <div className="lea-card relative min-h-[340px] w-full overflow-hidden p-4 sm:min-h-[390px]">
        {choices.map((s, idx) => {
          const pos = positions[idx] || FLOAT_POS[idx];
          const isGood = goodKey === s.syllable;
          const isBad = badKey === s.syllable;
          const isHint = scaffolding.showHint && s.syllable === target.syllable;
          return (
            <button
              key={s.syllable}
              type="button"
              onClick={() => judgeChoice(s.syllable, target.syllable, s.clipFile, s.syllable)}
              style={{
                left: pos.left,
                top: pos.top,
                animationDelay: `${idx * 0.4}s`,
                background: isGood
                  ? 'radial-gradient(circle at 30% 30%, #bbf7d0, #34d399)'
                  : 'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.96), rgba(221,214,254,0.88) 58%, rgba(167,139,250,0.88))',
              }}
              className={`animate-lea-float absolute flex h-24 w-24 items-center justify-center rounded-full border-4 border-white text-4xl font-bold text-slate-800 shadow-lg sm:h-28 sm:w-28 ${
                isBad ? 'animate-lea-shake' : ''
              } ${isHint ? 'ring-4 ring-amber-400' : ''}`}
            >
              {s.syllable}
            </button>
          );
        })}
      </div>
    );
  }

  /* ---- 3. MONO COMPLETE WORD ---- */
  if (roundData.type === 'monoComplete') {
    const { target, choices } = roundData;
    const remainder = target.word.slice(target.syllable.length).toUpperCase();
    return (
      <div className="lea-card flex flex-col items-center gap-5 p-6">
        <button
          type="button"
          onClick={() => audioEngine.playSequence([{ text: target.word }])}
          aria-label={`Escuchar la palabra ${target.word}`}
          className="lea-btn-tactile flex h-28 w-28 items-center justify-center rounded-3xl bg-purple-50 p-3"
        >
          <EduIllustration artKey={target.artKey} size={86} />
        </button>

        <div className="flex items-center gap-2">
          <span className="flex h-16 min-w-20 items-center justify-center rounded-2xl border-4 border-dashed border-purple-400 bg-purple-50 px-4 text-3xl font-bold text-purple-600">
            {goodKey ? goodKey.toUpperCase() : '?'}
          </span>
          <span className="flex h-16 items-center justify-center rounded-2xl bg-slate-100 px-5 text-3xl font-bold text-slate-800">
            {remainder}
          </span>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {choices.map((s) => {
            const isGood = goodKey === s.syllable;
            const isBad = badKey === s.syllable;
            const isHint = scaffolding.showHint && s.syllable === target.syllable;
            return (
              <button
                key={s.syllable}
                type="button"
                onClick={() => judgeChoice(s.syllable, target.syllable, s.clipFile, s.syllable)}
                className={`lea-btn-tactile flex h-22 min-w-24 items-center justify-center rounded-3xl px-6 text-4xl font-bold ${
                  isGood
                    ? 'bg-emerald-500 text-white'
                    : isBad
                      ? 'animate-lea-shake bg-rose-100 text-rose-800'
                      : isHint
                        ? 'animate-lea-hint bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                        : 'bg-white text-slate-800 ring-2 ring-purple-100'
                }`}
              >
                {s.syllable}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* ---- 4. BUILD WORD BY SYLLABLES ---- */
  if (roundData.type === 'buildWord') {
    const { word, tiles } = roundData;
    const expectedSyllable = word.syllables[builtSlots.length];

    const handleTileTap = (tile: { s: string; id: number }) => {
      if (locked || usedTileIds.includes(tile.id)) return;
      const cleanSil = tile.s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      const clipFile = `sil_${cleanSil}.mp3`;
      const wasFirstTry = errors === 0;
      const wasAssisted = assisted || scaffolding.showHint;

      if (tile.s === expectedSyllable) {
        const nextBuilt = [...builtSlots, tile.s];
        setBuiltSlots(nextBuilt);
        setUsedTileIds((prev) => [...prev, tile.id]);
        audioEngine.playSfx('pop');
        audioEngine.playImmediateClip({ clipFile, text: tile.s });

        if (nextBuilt.length === word.syllables.length) {
          setLocked(true);
          onCompanionMood('happy');
          onAttemptLog(true, word.id, wasFirstTry && !wasAssisted, undefined, wasAssisted);
          const praise = pickMotivationalPhrase(errors > 0 ? 'reintento' : 'acierto', true);
          setTimeout(() => {
            audioEngine.playSfx('ding');
            audioEngine
              .playSequence([
                { clipFile: word.clipFile, text: word.word.toLowerCase() },
                { clipFile: praise.clipFile, text: praise.text },
              ])
              .then(() => {
                setTimeout(() => {
                  onRoundComplete({
                    itemId: word.id,
                    firstTry: wasFirstTry && !wasAssisted,
                    assisted: wasAssisted,
                    responseMs: Date.now() - startTimeRef.current,
                  });
                }, 400);
              });
          }, 420);
        }
      } else {
        setErrors((e) => e + 1);
        setBadKey(String(tile.id));
        onCompanionMood('encourage');
        audioEngine.playSfx('wrong');
        onAttemptLog(false, word.id, false, tile.s, false);
        const errP = pickMotivationalPhrase('error', true);
        audioEngine.playSequence([
          { clipFile, text: tile.s },
          { clipFile: errP.clipFile, text: errP.text },
        ]);
        setTimeout(() => setBadKey(null), 500);
      }
    };

    return (
      <div className="lea-card flex flex-col items-center gap-5 p-6">
        <button
          type="button"
          onClick={() => audioEngine.playSequence([{ clipFile: word.clipFile, text: word.word.toLowerCase() }])}
          aria-label={`Escuchar la palabra ${word.word}`}
          className="lea-btn-tactile flex h-32 w-32 items-center justify-center rounded-3xl bg-teal-50 p-3"
        >
          <EduIllustration artKey={word.artKey} size={96} />
        </button>

        <div className="flex flex-wrap justify-center gap-2.5">
          {word.syllables.map((_, i) => {
            const val = builtSlots[i];
            return (
              <span
                key={i}
                className={`flex h-18 min-w-20 items-center justify-center rounded-2xl px-4 text-3xl font-bold transition-all ${
                  val
                    ? 'animate-lea-pop border-4 border-teal-400 bg-teal-50 text-teal-900'
                    : 'border-4 border-dashed border-slate-300 bg-slate-50 text-slate-400'
                }`}
              >
                {val ? val : '· ·'}
              </span>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {tiles.map((t) => {
            const used = usedTileIds.includes(t.id);
            const isBad = badKey === String(t.id);
            const isHint = scaffolding.showHint && !used && t.s === expectedSyllable;
            return (
              <button
                key={t.id}
                type="button"
                disabled={used}
                onClick={() => handleTileTap(t)}
                className={`lea-btn-tactile flex h-22 min-w-24 items-center justify-center rounded-3xl px-6 text-4xl font-bold transition-opacity ${
                  used
                    ? 'pointer-events-none opacity-20'
                    : isBad
                      ? 'animate-lea-shake bg-rose-100 text-rose-800'
                      : isHint
                        ? 'animate-lea-hint bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                        : 'bg-white text-slate-800 ring-2 ring-teal-100'
                }`}
              >
                {t.s}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* ---- 5. FULL SPANISH ALPHABET ---- */
  if (roundData.type === 'abcExplore' || roundData.type === 'abcFind') {
    const isFind = roundData.type === 'abcFind';
    const target: AlphabetEntry | null = isFind ? roundData.target : null;
    const displayLetters =
      isFind && levelParams?.allowedLetters && levelParams.allowedLetters.length > 0 && levelParams.allowedLetters.length <= 12
        ? ALPHABET.filter((a) => levelParams.allowedLetters!.includes(a.key))
        : ALPHABET;

    return (
      <div
        className={
          displayLetters.length <= 12
            ? 'grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5'
            : 'grid grid-cols-3 gap-2.5 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9'
        }
      >
        {displayLetters.map((entry) => {
          const isGood = goodKey === entry.key;
          const isBad = badKey === entry.key;
          const isHint = isFind && scaffolding.showHint && target?.key === entry.key;
          return (
            <button
              key={entry.key}
              type="button"
              onClick={() => {
                if (!isFind) {
                  audioEngine.playSfx('pop');
                  audioEngine.playSequence([
                    { clipFile: entry.clipAbc, text: `${entry.letter} de ${entry.word}` },
                  ]);
                  setGoodKey(entry.key);
                  setTimeout(() => setGoodKey(null), 550);
                } else if (target) {
                  judgeChoice(entry.key, target.key, entry.clipAbc, `${entry.letter} de ${entry.word}`);
                }
              }}
              aria-label={`${entry.letter} ${entry.lower} de ${entry.word}`}
              className={`lea-btn-tactile flex min-h-28 flex-col items-center justify-center gap-0.5 rounded-2xl p-2 text-center ${
                isGood
                  ? 'bg-emerald-500 text-white'
                  : isBad
                    ? 'animate-lea-shake bg-rose-100 text-rose-900'
                    : isHint
                      ? 'animate-lea-hint bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                      : 'bg-white/95 text-slate-800'
              }`}
            >
              <span className="text-2xl font-bold leading-none sm:text-3xl">
                {entry.letter}{' '}
                <span className="text-lg font-semibold opacity-70">{entry.lower}</span>
              </span>
              <EduIllustration artKey={entry.artKey} size={40} />
              <span className="text-xs font-bold opacity-80">{entry.word}</span>
            </button>
          );
        })}
      </div>
    );
  }

  /* ---- 6. ABC BUBBLES ---- */
  if (roundData.type === 'abcBubbles') {
    const { target, options, positions } = roundData;
    return (
      <div className="lea-card relative min-h-[340px] w-full overflow-hidden p-4 sm:min-h-[390px]">
        {options.map((entry, idx) => {
          const pos = positions[idx] || FLOAT_POS[idx];
          const isGood = goodKey === entry.key;
          const isBad = badKey === entry.key;
          const isHint = scaffolding.showHint && entry.key === target.key;
          return (
            <button
              key={entry.key}
              type="button"
              onClick={() => judgeChoice(entry.key, target.key, entry.clipAbc, `${entry.letter} de ${entry.word}`)}
              style={{
                left: pos.left,
                top: pos.top,
                animationDelay: `${idx * 0.42}s`,
                background: isGood
                  ? 'radial-gradient(circle at 30% 30%, #bbf7d0, #34d399)'
                  : 'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.96), rgba(191,219,254,0.88) 58%, rgba(96,165,250,0.88))',
              }}
              className={`animate-lea-float absolute flex h-24 w-24 items-center justify-center rounded-full border-4 border-white text-4xl font-bold text-slate-800 shadow-lg sm:h-28 sm:w-28 sm:text-5xl ${
                isBad ? 'animate-lea-shake' : ''
              } ${isHint ? 'ring-4 ring-amber-400' : ''}`}
            >
              {entry.letter}
            </button>
          );
        })}
      </div>
    );
  }

  /* ---- 7. ABC PICTURE OR UPPERCASE/LOWERCASE MATCH ---- */
  if (roundData.type !== 'abcPicture' && roundData.type !== 'abcCase') {
    return null;
  }
  const { target, options } = roundData;
  const isCase = roundData.type === 'abcCase';

  return (
    <div className="lea-card flex flex-col items-center gap-6 p-6 sm:p-8">
      {isCase && (
        <div className="flex h-28 w-28 flex-col items-center justify-center rounded-3xl bg-sky-100 text-6xl font-bold text-sky-900 shadow-inner">
          {target.letter}
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-5">
        {options.map((entry) => {
          const isGood = goodKey === entry.key;
          const isBad = badKey === entry.key;
          const isHint = scaffolding.showHint && entry.key === target.key;
          return (
            <button
              key={entry.key}
              type="button"
              onClick={() => judgeChoice(entry.key, target.key, entry.clipAbc, `${entry.letter} de ${entry.word}`)}
              aria-label={isCase ? `Letra minúscula ${entry.lower}` : entry.word}
              className={`lea-btn-tactile flex h-32 min-w-32 flex-col items-center justify-center gap-1 rounded-3xl px-6 py-4 ${
                isGood
                  ? 'bg-emerald-500 text-white'
                  : isBad
                    ? 'animate-lea-shake bg-rose-100 text-rose-800'
                    : isHint
                      ? 'animate-lea-hint bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                      : 'bg-white text-slate-800 ring-2 ring-sky-100'
              }`}
            >
              {isCase ? (
                <span className="text-6xl font-bold">{entry.lower}</span>
              ) : (
                <>
                  <EduIllustration artKey={entry.artKey} size={74} />
                  <span className="text-base font-bold opacity-80">{entry.word}</span>
                </>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const AVAILABLE_FAMILIES = Object.keys(SYLLABLE_FAMILIES);
