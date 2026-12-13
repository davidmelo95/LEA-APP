import React, { useEffect, useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { EduIllustration } from '../art/EduIllustration';
import {
  ALPHABET,
  AlphabetEntry,
  DecodablePhraseEntry,
  PhonologicalEntry,
  SYLLABLE_FAMILIES,
  SyllableEntry,
  WordEntry,
} from '../data/curriculum';
import { LevelParams } from '../data/levels';
import { pickMotivationalPhrase } from '../data/phrases';
import { WORLDS } from '../data/worlds';
import { audioEngine } from '../audio/audioEngine';
import { getErrorScaffolding } from '../engine/adaptive';
import { emitEffectFromEvent } from '../engine/effectsBus';
import {
  AdaptiveGenContext,
  generateAdaptiveSyllableRound,
  generateAlphabetRound,
  generatePhonologicalRound,
  generatePhraseRound,
  generateWordRound,
  shuffle,
} from '../engine/exerciseGenerator';
import {
  createSessionHistory,
  recordSessionSignature,
  resetSessionHistory,
} from '../engine/sessionDeduplicator';
import { useViewportFit } from '../hooks/useViewportFit';
import { CompanionMood, ConcreteDifficulty, ItemMastery, WorldId } from '../types/lea';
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
  worldId?: WorldId;
  monoMode?: { type: 'random' | 'family' | 'single'; value?: string };
  roundNumber: number;
  difficulty: ConcreteDifficulty;
  hintSignal: number;
  itemMastery?: Record<string, ItemMastery>;
  levelParams?: LevelParams;
  onPromptChange: (text: string) => void;
  onCompanionMood: (mood: CompanionMood) => void;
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
  { left: '38%', top: '5%' },
  { left: '68%', top: '10%' },
  { left: '12%', top: '52%' },
  { left: '44%', top: '48%' },
  { left: '70%', top: '54%' },
];

type GeneratedLiteracyRound =
  | {
      type: 'monoListen' | 'monoBubbles' | 'monoComplete';
      target: SyllableEntry;
      choices: SyllableEntry[];
      positions: { left: string; top: string }[];
    }
  | { type: 'buildWord'; word: WordEntry; tiles: { s: string; id: number }[] }
  | { type: 'phonological'; entry: PhonologicalEntry }
  | {
      type: 'phraseRead';
      entry: DecodablePhraseEntry;
      options: { label: string; artKey: string; correct: boolean }[];
    }
  | { type: 'abcExplore' }
  | { type: 'abcFind'; target: AlphabetEntry }
  | {
      type: 'abcBubbles';
      target: AlphabetEntry;
      options: AlphabetEntry[];
      positions: { left: string; top: string }[];
    }
  | { type: 'abcPicture' | 'abcCase'; target: AlphabetEntry; options: AlphabetEntry[] };

export const LiteracyGames: React.FC<Props> = ({
  kind,
  worldId = 'sirenas',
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
  const world = WORLDS[worldId];
  const fit = useViewportFit();
  const startTimeRef = useRef(Date.now());
  const sessionHistoryRef = useRef(createSessionHistory());
  const roundCacheRef = useRef<Map<string, GeneratedLiteracyRound>>(new Map());

  const [errors, setErrors] = useState(0);
  const [assisted, setAssisted] = useState(false);
  const [locked, setLocked] = useState(false);
  const [goodKey, setGoodKey] = useState<string | null>(null);
  const [badKey, setBadKey] = useState<string | null>(null);

  const [builtSlots, setBuiltSlots] = useState<string[]>([]);
  const [usedTileIds, setUsedTileIds] = useState<number[]>([]);
  const [activePhraseWord, setActivePhraseWord] = useState<number | null>(null);
  const [abcPage, setAbcPage] = useState(0);

  const sessionKey = `${kind}_${monoMode.type}_${monoMode.value ?? ''}_${difficulty}_${levelParams?.allowedFamilies?.join(',') ?? ''}`;
  const prevSessionKeyRef = useRef(sessionKey);
  if (prevSessionKeyRef.current !== sessionKey) {
    resetSessionHistory(sessionHistoryRef.current);
    roundCacheRef.current.clear();
    prevSessionKeyRef.current = sessionKey;
  } else if (roundNumber === 1 && !roundCacheRef.current.has(`${sessionKey}_r1`)) {
    resetSessionHistory(sessionHistoryRef.current);
    roundCacheRef.current.clear();
  }

  const cacheKey = `${sessionKey}_r${roundNumber}`;
  let roundData = roundCacheRef.current.get(cacheKey);
  if (!roundData) {
    const excludeAll = Array.from(sessionHistoryRef.current.usedKeys);
    const ctx: AdaptiveGenContext = {
      itemMastery,
      excludeItemIds: excludeAll,
      levelParams,
    };

    if (kind === 'monoListen' || kind === 'monoBubbles' || kind === 'monoComplete') {
      const { target, options } = generateAdaptiveSyllableRound(difficulty, monoMode, Math.random, ctx);
      recordSessionSignature(sessionHistoryRef.current, target.syllable);
      roundData = {
        type: kind,
        target,
        choices: options,
        positions: shuffle(FLOAT_POS).slice(0, options.length),
      };
    } else if (kind === 'buildWord') {
      const { word, syllableChoices } = generateWordRound(difficulty, Math.random, ctx);
      recordSessionSignature(sessionHistoryRef.current, word.id);
      roundData = {
        type: 'buildWord',
        word,
        tiles: syllableChoices.map((s, idx) => ({ s, id: idx })),
      };
    } else if (kind === 'phonological') {
      const entry = generatePhonologicalRound(difficulty, Math.random, ctx);
      recordSessionSignature(sessionHistoryRef.current, entry.id);
      roundData = { type: 'phonological', entry };
    } else if (kind === 'phraseRead') {
      const data = generatePhraseRound(difficulty, Math.random, ctx);
      recordSessionSignature(sessionHistoryRef.current, data.entry.id);
      roundData = { type: 'phraseRead', ...data };
    } else if (kind === 'abcExplore') {
      roundData = { type: 'abcExplore' };
    } else if (kind === 'abcFind') {
      const abc = generateAlphabetRound(difficulty, 4, Math.random, ctx);
      recordSessionSignature(sessionHistoryRef.current, abc.target.key);
      roundData = { type: 'abcFind', target: abc.target };
    } else if (kind === 'abcBubbles') {
      const abc = generateAlphabetRound(difficulty, difficulty <= 2 ? 4 : 5, Math.random, ctx);
      recordSessionSignature(sessionHistoryRef.current, abc.target.key);
      roundData = {
        type: 'abcBubbles',
        target: abc.target,
        options: abc.options,
        positions: shuffle(FLOAT_POS).slice(0, abc.options.length),
      };
    } else {
      const abc = generateAlphabetRound(difficulty, difficulty <= 2 ? 3 : 4, Math.random, ctx);
      recordSessionSignature(sessionHistoryRef.current, abc.target.key);
      roundData = { type: kind, target: abc.target, options: abc.options };
    }
    roundCacheRef.current.set(cacheKey, roundData);
  }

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
              { clipFile: roundData.target.clipFile, text: roundData.target.syllable, contentType: 'syllable' as const },
            ]
          : [{ clipFile: roundData.target.clipFile, text: roundData.target.syllable, contentType: 'syllable' as const }];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    } else if (roundData.type === 'monoBubbles') {
      onPromptChange('Revienta la burbuja con la sílaba que escuchas.');
      const items =
        roundNumber === 1
          ? [
              { clipFile: 'inst_catch.mp3', text: 'Toca solamente la que te pido.' },
              { clipFile: roundData.target.clipFile, text: roundData.target.syllable, contentType: 'syllable' as const },
            ]
          : [{ clipFile: roundData.target.clipFile, text: roundData.target.syllable, contentType: 'syllable' as const }];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    } else if (roundData.type === 'monoComplete') {
      onPromptChange(`Mira el dibujo de ${roundData.target.word}. ¿Qué sílaba falta?`);
      const items = [
        { clipFile: 'inst_mono_complete.mp3', text: 'Mira el dibujo. ¿Qué sílaba falta para completar la palabra?' },
        { text: roundData.target.word, contentType: 'word' as const },
      ];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    } else if (roundData.type === 'buildWord') {
      onPromptChange('Escucha la palabra y toca sus sílabas en orden.');
      const items =
        roundNumber === 1
          ? [
              { clipFile: 'inst_word_build.mp3', text: 'Escucha la palabra y toca sus sílabas en orden.' },
              { clipFile: roundData.word.clipFile, text: roundData.word.word.toLowerCase(), contentType: 'word' as const },
            ]
          : [{ clipFile: roundData.word.clipFile, text: roundData.word.word.toLowerCase(), contentType: 'word' as const }];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    } else if (roundData.type === 'phonological') {
      onPromptChange(roundData.entry.promptSpoken);
      const items = [{ text: roundData.entry.promptSpoken }];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    } else if (roundData.type === 'phraseRead') {
      onPromptChange(`Toca las palabras y elige el dibujo de: "${roundData.entry.phrase}"`);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cacheKey]);

  useEffect(() => {
    if (hintSignal > 0) {
      setAssisted(true);
      setErrors((e) => Math.max(e, 2));
      const p = pickMotivationalPhrase('pista', false);
      onCompanionMood('encourage');
      audioEngine.playSequence([{ text: p.text }]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hintSignal]);

  const scaffolding = getErrorScaffolding(errors);
  const compact = fit.isUltraCompactHeight || fit.isCompactHeight;

  const judgeChoice = (
    chosenId: string,
    targetId: string,
    spokenClip: string | undefined,
    spokenText: string,
    e?: React.MouseEvent<HTMLButtonElement>,
    contentType?: 'syllable' | 'word' | 'letter',
  ) => {
    if (locked) return;
    const wasFirstTry = errors === 0;
    const wasAssisted = assisted || scaffolding.showHint;

    if (chosenId === targetId) {
      setLocked(true);
      setGoodKey(chosenId);
      onCompanionMood('celebrate');
      audioEngine.playSfx('ding');
      emitEffectFromEvent(e, 'celebrate', world.particleType);
      onAttemptLog(true, targetId, wasFirstTry && !wasAssisted, undefined, wasAssisted);
      const praise = pickMotivationalPhrase(errors > 0 ? 'reintento' : 'acierto', true);
      audioEngine
        .playSequence([
          { clipFile: spokenClip, text: spokenText, contentType },
          { clipFile: praise.clipFile, text: praise.text },
        ])
        .then(() => {
          window.setTimeout(() => {
            onRoundComplete({
              itemId: targetId,
              firstTry: wasFirstTry && !wasAssisted,
              assisted: wasAssisted,
              responseMs: Date.now() - startTimeRef.current,
            });
          }, 340);
        });
    } else {
      const nextErr = errors + 1;
      setErrors(nextErr);
      setBadKey(chosenId);
      onCompanionMood('encourage');
      audioEngine.playSfx('wrong');
      emitEffectFromEvent(e, 'encourage', world.particleType);
      onAttemptLog(false, targetId, false, chosenId, false);
      const errP = nextErr >= 2 ? pickMotivationalPhrase('pista', false) : pickMotivationalPhrase('error', true);
      audioEngine.playSequence([
        { clipFile: spokenClip, text: spokenText, contentType },
        { clipFile: errP.clipFile, text: errP.text },
      ]);
      window.setTimeout(() => setBadKey(null), 480);
    }
  };

  /* ---- 0A. CONCIENCIA FONOLÓGICA ---- */
  if (roundData.type === 'phonological') {
    const { entry } = roundData;
    const optArtSize = fit.isUltraCompactHeight ? 42 : compact ? 52 : 64;

    return (
      <div
        className={`lea-glass-stage flex min-h-0 flex-1 overflow-hidden rounded-3xl ${
          fit.useTwoColumn
            ? 'flex-row items-center justify-around gap-3 p-3'
            : 'flex-col items-center justify-center gap-3 p-3 sm:p-5'
        }`}
        data-game-stage="phonological"
      >
        <button
          type="button"
          onClick={(e) => {
            emitEffectFromEvent(e, 'tap', world.particleType);
            audioEngine.playSequence([{ text: entry.promptSpoken }]);
          }}
          aria-label={`Escuchar ${entry.promptWord}`}
          className={`lea-btn-tactile flex shrink-0 flex-col items-center gap-1 rounded-3xl bg-gradient-to-br from-sky-50 to-indigo-50 ring-2 ring-sky-200 ${
            fit.isUltraCompactHeight ? 'px-5 py-2' : 'px-6 py-3'
          }`}
        >
          <EduIllustration artKey={entry.promptArt} size={fit.artSize} />
          <div className="flex items-center gap-1.5 text-lg font-extrabold text-slate-800 sm:text-xl">
            <span>{entry.promptWord}</span>
            <Volume2 className="h-4 w-4 text-sky-600" />
          </div>
        </button>

        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
          {entry.options.map((opt) => {
            const isCorrect = opt.id === entry.correctId;
            const isGood = goodKey === opt.id || (goodKey === entry.id && isCorrect);
            const isBad = badKey === opt.id;
            const isHint = scaffolding.showHint && isCorrect;
            return (
              <button
                key={opt.id}
                type="button"
                data-answer-option={opt.id}
                onClick={(e) =>
                  judgeChoice(isCorrect ? entry.id : opt.id, entry.id, undefined, opt.spoken, e, 'word')
                }
                className={`lea-btn-tactile flex flex-col items-center justify-center gap-1 rounded-3xl ${
                  fit.isUltraCompactHeight
                    ? 'min-h-20 min-w-22 px-3 py-2'
                    : 'min-h-24 min-w-24 px-4 py-2.5 sm:min-h-30 sm:min-w-30 sm:px-5'
                } ${
                  isGood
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
                    <EduIllustration artKey={opt.artKey} size={optArtSize} />
                    <span className="text-sm font-bold sm:text-base">{opt.label}</span>
                  </>
                ) : (
                  <>
                    <span className="text-3xl font-extrabold sm:text-4xl">{opt.label}</span>
                    <div className="flex gap-1" aria-hidden="true">
                      {Array.from({ length: Number(opt.label) || 1 }, (_, idx) => (
                        <span key={idx} className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      ))}
                    </div>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* ---- 0B. LECTURA DE FRASES CORTAS DECODIFICABLES ---- */
  if (roundData.type === 'phraseRead') {
    const { entry, options } = roundData;
    const words = entry.phrase.split(' ');
    const optArtSize = fit.isUltraCompactHeight ? 42 : compact ? 52 : 66;

    return (
      <div
        className={`lea-glass-stage flex min-h-0 flex-1 overflow-hidden rounded-3xl ${
          fit.useTwoColumn
            ? 'flex-row items-center justify-around gap-3 p-3'
            : 'flex-col items-center justify-center gap-3 p-3 sm:p-5'
        }`}
        data-game-stage="phraseRead"
      >
        <div className="flex max-w-md flex-wrap items-center justify-center gap-1.5 rounded-2xl bg-amber-50/90 p-2.5 ring-2 ring-amber-200 sm:p-3.5">
          {words.map((w, idx) => (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                setActivePhraseWord(idx);
                audioEngine.playSfx('pop');
                emitEffectFromEvent(e, 'tap', world.particleType);
                audioEngine.playImmediateClip({ text: w.replace(/[.,¡!¿?]/g, ''), contentType: 'word' });
                window.setTimeout(() => setActivePhraseWord(null), 550);
              }}
              className={`min-h-12 rounded-xl px-3 py-1.5 font-extrabold transition-all ${
                fit.isUltraCompactHeight ? 'text-base' : 'text-lg sm:text-2xl'
              } ${
                activePhraseWord === idx
                  ? 'scale-105 bg-amber-400 text-amber-950 shadow'
                  : 'bg-white text-slate-800 hover:bg-sky-50'
              }`}
            >
              {w}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
          {options.map((opt) => {
            const optId = opt.correct ? entry.id : `dist_${opt.label}`;
            const isGood = goodKey === optId;
            const isBad = badKey === optId;
            const isHint = scaffolding.showHint && opt.correct;
            return (
              <button
                key={opt.label}
                type="button"
                data-answer-option={opt.label}
                onClick={(e) => judgeChoice(optId, entry.id, undefined, opt.label, e, 'word')}
                className={`lea-btn-tactile flex flex-col items-center justify-center gap-1 rounded-3xl ${
                  fit.isUltraCompactHeight
                    ? 'min-h-20 min-w-22 px-3 py-2'
                    : 'min-h-24 min-w-24 px-4 py-2.5 sm:min-h-32 sm:min-w-32 sm:px-5'
                } ${
                  isGood
                    ? 'bg-emerald-500 text-white'
                    : isBad
                      ? 'animate-lea-shake bg-rose-100 text-rose-800'
                      : isHint
                        ? 'animate-lea-hint bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                        : 'bg-white text-slate-800 ring-2 ring-teal-100'
                }`}
              >
                <EduIllustration artKey={opt.artKey} size={optArtSize} />
                <span className="text-xs font-bold sm:text-base">{opt.label}</span>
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
      <div
        className="lea-glass-stage flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden rounded-3xl p-3 sm:p-6"
        data-game-stage="monoListen"
      >
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
          {choices.map((s) => {
            const isGood = goodKey === s.syllable;
            const isBad = badKey === s.syllable;
            const isHint = scaffolding.showHint && s.syllable === target.syllable;
            return (
              <button
                key={s.syllable}
                type="button"
                data-answer-option={s.syllable}
                onClick={(e) => judgeChoice(s.syllable, target.syllable, s.clipFile, s.syllable, e, 'syllable')}
                className={`lea-btn-tactile flex flex-col items-center justify-center gap-1 rounded-3xl ${
                  fit.isUltraCompactHeight
                    ? 'min-h-20 min-w-24 px-4 py-2'
                    : 'min-h-24 min-w-26 px-5 py-3 sm:min-h-32 sm:min-w-32'
                } ${
                  isGood
                    ? 'bg-emerald-500 text-white'
                    : isBad
                      ? 'animate-lea-shake bg-rose-100 text-rose-800'
                      : isHint
                        ? 'animate-lea-hint bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                        : 'bg-white text-slate-800 ring-2 ring-purple-100'
                }`}
              >
                <span className={`${fit.isUltraCompactHeight ? 'text-3xl' : 'text-4xl sm:text-5xl'} font-extrabold`}>
                  {s.syllable}
                </span>
                <div className="flex items-center gap-1 text-xs font-bold opacity-80 sm:text-sm">
                  <EduIllustration artKey={s.artKey} size={fit.isUltraCompactHeight ? 20 : 26} />
                  <span>{s.word}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* ---- 2. MONO BUBBLES (Zero-Scroll Fluid Stage) ---- */
  if (roundData.type === 'monoBubbles') {
    const { target, choices, positions } = roundData;
    const sizeCls = fit.isUltraCompactHeight
      ? 'h-16 w-16 text-2xl'
      : fit.isNarrowWidth
        ? 'h-18 w-18 text-2xl'
        : 'h-22 w-22 text-3xl sm:h-26 sm:w-26 sm:text-4xl';

    return (
      <div
        className="lea-glass-stage relative min-h-0 w-full flex-1 overflow-hidden rounded-3xl p-3"
        data-game-stage="monoBubbles"
      >
        {choices.map((s, idx) => {
          const pos = positions[idx] || FLOAT_POS[idx];
          const isGood = goodKey === s.syllable;
          const isBad = badKey === s.syllable;
          const isHint = scaffolding.showHint && s.syllable === target.syllable;
          return (
            <button
              key={s.syllable}
              type="button"
              data-answer-option={s.syllable}
              onClick={(e) => judgeChoice(s.syllable, target.syllable, s.clipFile, s.syllable, e, 'syllable')}
              style={{
                left: pos.left,
                top: pos.top,
                animationDelay: `${idx * 0.36}s`,
                background: isGood
                  ? 'radial-gradient(circle at 30% 30%, #bbf7d0, #34d399)'
                  : 'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.96), rgba(221,214,254,0.9) 58%, rgba(167,139,250,0.88))',
              }}
              className={`animate-lea-float absolute flex items-center justify-center rounded-full border-4 border-white font-extrabold text-slate-800 shadow-lg ${sizeCls} ${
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
      <div
        className={`lea-glass-stage flex min-h-0 flex-1 overflow-hidden rounded-3xl ${
          fit.useTwoColumn
            ? 'flex-row items-center justify-around gap-3 p-3'
            : 'flex-col items-center justify-center gap-3 p-3 sm:p-5'
        }`}
        data-game-stage="monoComplete"
      >
        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              emitEffectFromEvent(e, 'tap', world.particleType);
              audioEngine.playSequence([{ text: target.word, contentType: 'word' }]);
            }}
            aria-label={`Escuchar la palabra ${target.word}`}
            className="lea-btn-tactile flex items-center justify-center rounded-3xl bg-purple-50 p-3"
          >
            <EduIllustration artKey={target.artKey} size={fit.artSize} />
          </button>

          <div className="flex items-center gap-2">
            <span className="flex h-13 min-w-16 items-center justify-center rounded-2xl border-4 border-dashed border-purple-400 bg-purple-50 px-3 text-2xl font-extrabold text-purple-600 sm:h-15 sm:text-3xl">
              {goodKey ? goodKey.toUpperCase() : '?'}
            </span>
            <span className="flex h-13 items-center justify-center rounded-2xl bg-slate-100 px-4 text-2xl font-extrabold text-slate-800 sm:h-15 sm:text-3xl">
              {remainder}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
          {choices.map((s) => {
            const isGood = goodKey === s.syllable;
            const isBad = badKey === s.syllable;
            const isHint = scaffolding.showHint && s.syllable === target.syllable;
            return (
              <button
                key={s.syllable}
                type="button"
                data-answer-option={s.syllable}
                onClick={(e) => judgeChoice(s.syllable, target.syllable, s.clipFile, s.syllable, e, 'syllable')}
                className={`lea-btn-tactile flex min-h-14 min-w-18 items-center justify-center rounded-2xl px-5 text-3xl font-extrabold sm:min-h-18 sm:min-w-22 sm:text-4xl ${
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

  /* ---- 4. BUILD WORD BY SYLLABLES (Snapping Tiles + Mini Celebration) ---- */
  if (roundData.type === 'buildWord') {
    const { word, tiles } = roundData;
    const expectedSyllable = word.syllables[builtSlots.length];

    const handleTileTap = (tile: { s: string; id: number }, e: React.MouseEvent<HTMLButtonElement>) => {
      if (locked || usedTileIds.includes(tile.id)) return;
      const cleanSil = tile.s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      const clipFile = `sil_${cleanSil}.mp3`;
      const wasFirstTry = errors === 0;
      const wasAssisted = assisted || scaffolding.showHint;

      if (tile.s === expectedSyllable) {
        const nextBuilt = [...builtSlots, tile.s];
        setBuiltSlots(nextBuilt);
        setUsedTileIds((prev) => [...prev, tile.id]);
        audioEngine.playSfx('snap');
        emitEffectFromEvent(e, 'snap', world.particleType, { label: tile.s });
        audioEngine.playImmediateClip({ clipFile, text: tile.s, contentType: 'syllable' });

        if (nextBuilt.length === word.syllables.length) {
          setLocked(true);
          onCompanionMood('celebrate');
          onAttemptLog(true, word.id, wasFirstTry && !wasAssisted, undefined, wasAssisted);
          const praise = pickMotivationalPhrase(errors > 0 ? 'reintento' : 'acierto', true);
          window.setTimeout(() => {
            audioEngine.playSfx('ding');
            emitEffectFromEvent(e, 'celebrate', world.particleType, { label: word.word });
            audioEngine
              .playSequence([
                { clipFile: word.clipFile, text: word.word.toLowerCase(), contentType: 'word' },
                { clipFile: praise.clipFile, text: praise.text },
              ])
              .then(() => {
                window.setTimeout(() => {
                  onRoundComplete({
                    itemId: word.id,
                    firstTry: wasFirstTry && !wasAssisted,
                    assisted: wasAssisted,
                    responseMs: Date.now() - startTimeRef.current,
                  });
                }, 360);
              });
          }, 380);
        }
      } else {
        setErrors((prev) => prev + 1);
        setBadKey(String(tile.id));
        onCompanionMood('encourage');
        audioEngine.playSfx('wrong');
        emitEffectFromEvent(e, 'encourage', world.particleType);
        onAttemptLog(false, word.id, false, tile.s, false);
        const errP = pickMotivationalPhrase('error', true);
        audioEngine.playSequence([
          { clipFile, text: tile.s, contentType: 'syllable' },
          { clipFile: errP.clipFile, text: errP.text },
        ]);
        window.setTimeout(() => setBadKey(null), 480);
      }
    };

    const wordComplete = builtSlots.length === word.syllables.length;

    return (
      <div
        className={`lea-glass-stage flex min-h-0 flex-1 overflow-hidden rounded-3xl ${
          fit.useTwoColumn
            ? 'flex-row items-center justify-around gap-3 p-3'
            : 'flex-col items-center justify-center gap-3 p-3 sm:p-5'
        }`}
        data-game-stage="buildWord"
      >
        <div className="flex flex-col items-center gap-2.5">
          <button
            type="button"
            onClick={(e) => {
              emitEffectFromEvent(e, 'tap', world.particleType);
              audioEngine.playSequence([{ clipFile: word.clipFile, text: word.word.toLowerCase(), contentType: 'word' }]);
            }}
            aria-label={`Escuchar la palabra ${word.word}`}
            className={`lea-btn-tactile flex items-center justify-center rounded-3xl bg-teal-50 p-3 transition-transform ${
              wordComplete ? 'animate-lea-celebrate ring-4 ring-emerald-400' : ''
            }`}
          >
            <EduIllustration artKey={word.artKey} size={fit.artSize} />
          </button>

          <div className="flex flex-wrap justify-center gap-2">
            {word.syllables.map((_, i) => {
              const val = builtSlots[i];
              return (
                <span
                  key={i}
                  className={`flex h-13 min-w-16 items-center justify-center rounded-2xl px-3.5 text-2xl font-extrabold transition-all sm:h-16 sm:min-w-20 sm:text-3xl ${
                    val
                      ? 'animate-lea-snap border-4 border-teal-400 bg-teal-50 text-teal-900 shadow-sm'
                      : 'border-4 border-dashed border-slate-300 bg-white/80 text-slate-400'
                  }`}
                >
                  {val ? val : '· ·'}
                </span>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
          {tiles.map((t) => {
            const used = usedTileIds.includes(t.id);
            const isBad = badKey === String(t.id);
            const isHint = scaffolding.showHint && !used && t.s === expectedSyllable;
            return (
              <button
                key={t.id}
                type="button"
                data-answer-option={t.s}
                disabled={used}
                onClick={(e) => handleTileTap(t, e)}
                className={`lea-btn-tactile flex min-h-14 min-w-18 items-center justify-center rounded-2xl px-5 text-3xl font-extrabold transition-opacity sm:min-h-18 sm:min-w-22 sm:text-4xl ${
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

  /* ---- 5. FULL SPANISH ALPHABET (Zero-Scroll Paged on Compact Screens!) ---- */
  if (roundData.type === 'abcExplore' || roundData.type === 'abcFind') {
    const isFind = roundData.type === 'abcFind';
    const target: AlphabetEntry | null = roundData.type === 'abcFind' ? roundData.target : null;

    // For abcFind, keep a focused visible set on small screens containing the target + neighbors/distractors
    // so there is NEVER mandatory scrolling to find the answer!
    let displayLetters: AlphabetEntry[];
    if (isFind && target) {
      if (levelParams?.allowedLetters && levelParams.allowedLetters.length > 0 && levelParams.allowedLetters.length <= 12) {
        displayLetters = ALPHABET.filter((a) => levelParams.allowedLetters!.includes(a.key));
        if (!displayLetters.some((a) => a.key === target.key)) displayLetters = [target, ...displayLetters.slice(0, 8)];
      } else if (fit.isMobile || fit.isCompactHeight) {
        // Show 9 clear alphabet cards (target + 8 nearby/distinct letters) that always fit 100% inside viewport!
        const targetIdx = ALPHABET.findIndex((a) => a.key === target.key);
        const start = Math.max(0, Math.min(ALPHABET.length - 9, targetIdx - 4));
        displayLetters = ALPHABET.slice(start, start + 9);
      } else {
        displayLetters = ALPHABET;
      }
    } else {
      // abcExplore: paginate 9 per page on compact/mobile viewports so all 27 letters are reachable with zero scroll!
      const perPage = fit.isMobile || fit.isCompactHeight ? 9 : 27;
      const totalPages = Math.ceil(ALPHABET.length / perPage);
      const safePage = abcPage % totalPages;
      displayLetters = ALPHABET.slice(safePage * perPage, safePage * perPage + perPage);
    }

    const showPager = !isFind && (fit.isMobile || fit.isCompactHeight);
    const totalPages = 3;

    return (
      <div
        className="lea-glass-stage flex min-h-0 flex-1 flex-col justify-between gap-2 overflow-hidden rounded-3xl p-2.5 sm:p-4"
        data-game-stage={roundData.type}
      >
        <div
          className={`grid min-h-0 flex-1 gap-1.5 sm:gap-2 ${
            displayLetters.length <= 9
              ? fit.useTwoColumn
                ? 'grid-cols-5'
                : 'grid-cols-3'
              : 'grid-cols-9'
          }`}
        >
          {displayLetters.map((entry) => {
            const isGood = goodKey === entry.key;
            const isBad = badKey === entry.key;
            const isHint = isFind && scaffolding.showHint && target?.key === entry.key;
            return (
              <button
                key={entry.key}
                type="button"
                data-answer-option={entry.key}
                onClick={(e) => {
                  if (!isFind) {
                    audioEngine.playSfx('pop');
                    emitEffectFromEvent(e, 'tap', world.particleType, { label: entry.letter });
                    audioEngine.playSequence([
                      { clipFile: entry.clipAbc, text: `${entry.letter} de ${entry.word}` },
                    ]);
                    setGoodKey(entry.key);
                    window.setTimeout(() => setGoodKey(null), 500);
                  } else if (target) {
                    judgeChoice(entry.key, target.key, entry.clipAbc, `${entry.letter} de ${entry.word}`, e);
                  }
                }}
                aria-label={`${entry.letter} ${entry.lower} de ${entry.word}`}
                className={`lea-btn-tactile flex min-h-12 flex-col items-center justify-center rounded-2xl p-1 text-center ${
                  isGood
                    ? 'bg-emerald-500 text-white'
                    : isBad
                      ? 'animate-lea-shake bg-rose-100 text-rose-900'
                      : isHint
                        ? 'animate-lea-hint bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                        : 'bg-white/95 text-slate-800'
                }`}
              >
                <span className="text-lg font-extrabold leading-none sm:text-2xl">
                  {entry.letter}{' '}
                  <span className="text-sm font-semibold opacity-70">{entry.lower}</span>
                </span>
                <EduIllustration
                  artKey={entry.artKey}
                  size={fit.isUltraCompactHeight ? 24 : displayLetters.length > 12 ? 28 : 36}
                />
                {!fit.isUltraCompactHeight && (
                  <span className="max-w-full truncate text-[10px] font-bold opacity-80 sm:text-xs">
                    {entry.word}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {showPager && (
          <div className="flex shrink-0 items-center justify-center gap-2">
            {['A – I', 'J – Q', 'R – Z'].map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                onClick={() => {
                  audioEngine.playSfx('pop');
                  setAbcPage(idx);
                }}
                className={`min-h-12 rounded-2xl px-4 text-sm font-extrabold transition-all ${
                  abcPage % totalPages === idx
                    ? 'bg-sky-500 text-white shadow'
                    : 'bg-white text-slate-700'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  /* ---- 6. ABC BUBBLES ---- */
  if (roundData.type === 'abcBubbles') {
    const { target, options, positions } = roundData;
    const sizeCls = fit.isUltraCompactHeight
      ? 'h-16 w-16 text-2xl'
      : fit.isNarrowWidth
        ? 'h-18 w-18 text-3xl'
        : 'h-22 w-22 text-4xl sm:h-26 sm:w-26 sm:text-5xl';

    return (
      <div
        className="lea-glass-stage relative min-h-0 w-full flex-1 overflow-hidden rounded-3xl p-3"
        data-game-stage="abcBubbles"
      >
        {options.map((entry, idx) => {
          const pos = positions[idx] || FLOAT_POS[idx];
          const isGood = goodKey === entry.key;
          const isBad = badKey === entry.key;
          const isHint = scaffolding.showHint && entry.key === target.key;
          return (
            <button
              key={entry.key}
              type="button"
              data-answer-option={entry.key}
              onClick={(e) =>
                judgeChoice(entry.key, target.key, entry.clipAbc, `${entry.letter} de ${entry.word}`, e)
              }
              style={{
                left: pos.left,
                top: pos.top,
                animationDelay: `${idx * 0.38}s`,
                background: isGood
                  ? 'radial-gradient(circle at 30% 30%, #bbf7d0, #34d399)'
                  : 'radial-gradient(circle at 30% 28%, rgba(255,255,255,0.96), rgba(191,219,254,0.9) 58%, rgba(96,165,250,0.88))',
              }}
              className={`animate-lea-float absolute flex items-center justify-center rounded-full border-4 border-white font-extrabold text-slate-800 shadow-lg ${sizeCls} ${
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
  const optArtSize = fit.isUltraCompactHeight ? 42 : compact ? 54 : 68;

  return (
    <div
      className={`lea-glass-stage flex min-h-0 flex-1 overflow-hidden rounded-3xl ${
        fit.useTwoColumn && isCase
          ? 'flex-row items-center justify-around gap-3 p-3'
          : 'flex-col items-center justify-center gap-3 p-3 sm:p-6'
      }`}
      data-game-stage={roundData.type}
    >
      {isCase && (
        <div
          className={`flex shrink-0 flex-col items-center justify-center rounded-3xl bg-sky-100 font-extrabold text-sky-900 shadow-inner ${
            fit.isUltraCompactHeight ? 'h-20 w-20 text-5xl' : 'h-24 w-24 text-6xl sm:h-28 sm:w-28'
          }`}
        >
          {target.letter}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        {options.map((entry) => {
          const isGood = goodKey === entry.key;
          const isBad = badKey === entry.key;
          const isHint = scaffolding.showHint && entry.key === target.key;
          return (
            <button
              key={entry.key}
              type="button"
              data-answer-option={entry.key}
              onClick={(e) =>
                judgeChoice(entry.key, target.key, entry.clipAbc, `${entry.letter} de ${entry.word}`, e)
              }
              aria-label={isCase ? `Letra minúscula ${entry.lower}` : entry.word}
              className={`lea-btn-tactile flex flex-col items-center justify-center gap-1 rounded-3xl ${
                fit.isUltraCompactHeight
                  ? 'min-h-20 min-w-22 px-4 py-2'
                  : 'min-h-26 min-w-26 px-5 py-3 sm:min-h-32 sm:min-w-32'
              } ${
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
                <span className={`${fit.isUltraCompactHeight ? 'text-4xl' : 'text-5xl sm:text-6xl'} font-extrabold`}>
                  {entry.lower}
                </span>
              ) : (
                <>
                  <EduIllustration artKey={entry.artKey} size={optArtSize} />
                  <span className="text-sm font-bold opacity-85 sm:text-base">{entry.word}</span>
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
