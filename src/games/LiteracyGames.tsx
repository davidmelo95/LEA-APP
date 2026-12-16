import { DEFAULT_AIDS,extraAudio,visualHint,canRequestAid } from '../engine/learningAids';
import type { LearningAids } from '../types/lea';
import React, { useEffect, useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { SentenceComposer, creativeSentencePool } from '../components/SentenceComposer';
import { EduIllustration } from '../art/EduIllustration';
import {
  ALPHABET,
  AlphabetEntry,
  DecodablePhraseEntry,
  PhonologicalEntry,
  SYLLABLE_FAMILIES,
  SyllableEntry,
  WordEntry,
  DECODABLE_PHRASES,
} from '../data/curriculum';
import { LevelParams } from '../data/levels';
import { pickMotivationalPhrase } from '../data/phrases';
import { WORLDS } from '../data/worlds';
import { audioEngine } from '../audio/audioEngine';
import { getErrorScaffolding } from '../engine/adaptive';
import { makeSyllablePractice, practiceStyleForRound, describePosition, type PracticeRound } from '../engine/syllablePractice';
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
import { MagicalBubbleStage } from '../components/MagicalBubbleStage';
import { useViewportFit } from '../hooks/useViewportFit';
import { CompanionMood, ConcreteDifficulty, ItemMastery, PhraseMode, WorldId } from '../types/lea';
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
  learningAids?:LearningAids;
  reducedMotion?: boolean;
  itemMastery?: Record<string, ItemMastery>;
  levelParams?: LevelParams;
  recentPracticeExampleIds?: string[];
  practiceSessionIndex?: number;
  allowPracticeVariants?: boolean;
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

type GeneratedLiteracyRound =
  | {
      type: 'monoListen' | 'monoBubbles' | 'monoComplete';
      target: SyllableEntry;
      choices: SyllableEntry[];
      practice: PracticeRound;
    }
  | { type: 'buildWord'; word: WordEntry; tiles: { s: string; id: number }[] }
  | { type: 'phonological'; entry: PhonologicalEntry }
  | {
      type: 'phraseRead';
      mode: PhraseMode;
      entry: DecodablePhraseEntry;
      options: { label: string; artKey: string; correct: boolean }[];
      shuffledWords: { word: string; id: number }[];
    }
  | { type: 'abcExplore' }
  | { type: 'abcFind'; target: AlphabetEntry }
  | {
      type: 'abcBubbles';
      target: AlphabetEntry;
      options: AlphabetEntry[];
    }
  | { type: 'abcPicture' | 'abcCase'; target: AlphabetEntry; options: AlphabetEntry[] };

/**
 * Pure helper exported for regression tests verifying Short Phrases always speak their specific question (§21).
 */
export function buildPhraseSpokenSequence(entry: DecodablePhraseEntry, mode: PhraseMode) {
  if (mode === 'read_with_me') {
    return [
      { text: entry.phrase, contentType: 'phrase' as const },
      { text: 'Ahora toca las palabras en orden para armar la frase.', contentType: 'instruction' as const },
    ];
  }
  // Reading comprehension begins with the question only; the sentence is not read for the child.
  return mode==='read_comprehend'
    ? [{ text: entry.questionPrompt, contentType: 'instruction' as const }]
    : [{ text: entry.phrase, contentType: 'phrase' as const },{ text: entry.questionPrompt, contentType: 'instruction' as const }];
}

export const LiteracyGames: React.FC<Props> = ({
  kind,
  worldId = 'hadas',
  monoMode = { type: 'random' },
  roundNumber,
  difficulty,
  hintSignal,
  learningAids=DEFAULT_AIDS,
  reducedMotion = false,
  itemMastery,
  levelParams,
  recentPracticeExampleIds=[],
  practiceSessionIndex=0,
  allowPracticeVariants=true,
  onPromptChange,
  onCompanionMood,
  onRoundComplete,
  onAttemptLog,
}) => {
  const world = WORLDS[worldId] ?? WORLDS.hadas;
  const fit = useViewportFit();
  const startTimeRef = useRef(Date.now());
  const sessionHistoryRef = useRef(createSessionHistory());
  const practiceExamplesRef=useRef<string[]>([]);
  const roundCacheRef = useRef<Map<string, GeneratedLiteracyRound>>(new Map());

  const [errors, setErrors] = useState(0);
  const [assisted, setAssisted] = useState(false);
  const [locked, setLocked] = useState(false);
  const [goodKey, setGoodKey] = useState<string | null>(null);
  const [badKey, setBadKey] = useState<string | null>(null);

  const [builtSlots, setBuiltSlots] = useState<string[]>([]);
  const [usedTileIds, setUsedTileIds] = useState<number[]>([]);
  const [activePhraseWord, setActivePhraseWord] = useState<number | null>(null);
  const [slowPhrase, setSlowPhrase] = useState(false);


  // Deduplication scoped by curriculum area so alternating mechanics in a session never repeat the same syllable/letter/word
  const areaBucket = kind.startsWith('mono')
    ? 'mono'
    : kind.startsWith('abc')
      ? 'abc'
      : kind;
  const dedupScopeKey = `${areaBucket}_${monoMode.type}_${monoMode.value ?? ''}_${difficulty}_${levelParams?.allowedFamilies?.join(',') ?? ''}`;
  const prevScopeRef = useRef(dedupScopeKey);
  if (prevScopeRef.current !== dedupScopeKey) {
    resetSessionHistory(sessionHistoryRef.current);
    practiceExamplesRef.current=[];
    roundCacheRef.current.clear();
    prevScopeRef.current = dedupScopeKey;
  } else if (roundNumber === 1 && !roundCacheRef.current.has(`${kind}_r1`)) {
    resetSessionHistory(sessionHistoryRef.current);
    practiceExamplesRef.current=[];
    roundCacheRef.current.clear();
  }

  const cacheKey = `${kind}_r${roundNumber}`;
  let roundData = roundCacheRef.current.get(cacheKey);
  if (!roundData) {
    const excludeAll = Array.from(sessionHistoryRef.current.usedKeys);
    const ctx: AdaptiveGenContext = {
      itemMastery,
      excludeItemIds: excludeAll,
      levelParams,
    };

    if (kind === 'monoListen' || kind === 'monoBubbles' || kind === 'monoComplete') {
      const {target,options}=generateAdaptiveSyllableRound(difficulty,monoMode,Math.random,ctx);
      const style=practiceStyleForRound(kind,roundNumber,practiceSessionIndex,allowPracticeVariants);
      const practice=makeSyllablePractice(target,options,style,practiceExamplesRef.current,recentPracticeExampleIds,itemMastery);
      practiceExamplesRef.current.push(...practice.exampleIds);
      recordSessionSignature(sessionHistoryRef.current,target.syllable);
      roundData={type:kind,target,choices:options,practice};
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
      if(!levelParams?.phraseCompose)recordSessionSignature(sessionHistoryRef.current, data.entry.id);
      // Cycle cleanly across all 3 pedagogical phrase modes (§21)
      const modes: PhraseMode[] = ['listen_comprehend', 'read_comprehend', 'read_with_me'];
      const mode: PhraseMode = levelParams?.phraseOrderOnly ? 'read_with_me' : levelParams?.targetItemIds?.length ? (roundNumber===1?'listen_comprehend':'read_comprehend') : modes[(roundNumber - 1) % modes.length];
      roundData = {
        type: 'phraseRead',
        mode,
        ...data,
        shuffledWords: shuffle(data.entry.words.map((word, id) => ({ word, id }))),
      };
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

    if ((roundData.type==='monoListen'||roundData.type==='monoComplete')&&roundData.practice.style!=='listen') {
      const practice=roundData.practice;
      const prompt=practice.style==='imageChoice'?'¿Qué dibujo empieza con '+roundData.target.syllable+'?':practice.style==='complete'?'¿Qué sílaba falta en la palabra?':'Escucha la palabra. ¿Qué sílaba oyes '+describePosition(practice.example!)+'?';
      onPromptChange(prompt);
      const instruction=practice.style==='imageChoice'?{clipFile:'inst_phonological.mp3',text:'Escucha con atención los sonidos de las palabras y elige el dibujo.'}:practice.style==='complete'?{clipFile:'inst_mono_complete.mp3',text:'Mira el dibujo. ¿Qué sílaba falta para completar la palabra?'}:{clipFile:'inst_mono_listen.mp3',text:'Escucha bien y toca la sílaba que suena.'};
      const items=[instruction,...(practice.style==='imageChoice'?[{clipFile:roundData.target.clipFile,text:roundData.target.syllable,contentType:'syllable' as const}]:practice.example?[{text:practice.example.word,contentType:'word' as const}]:[])];
      audioEngine.setLastPrompt(items);void audioEngine.playSequence(items);
    } else if (roundData.type === 'monoListen'||roundData.type === 'monoComplete') {
      onPromptChange('Escucha con atención y toca la sílaba que suena.');
      const items =
        roundNumber === 1
          ? [
              { clipFile: 'inst_mono_listen.mp3', text: 'Escucha bien y toca la sílaba que suena.' },
              { clipFile: roundData.target.clipFile, text: roundData.target.syllable, contentType: 'syllable' as const },
            ]
          : [{ clipFile: roundData.target.clipFile, text: roundData.target.syllable, contentType: 'syllable' as const }];
      audioEngine.setLastPrompt(items);
      void audioEngine.playSequence(items);
    } else if (roundData.type === 'monoBubbles') {
      onPromptChange('Revienta la burbuja mágica con la sílaba que escuchas.');
      const items =
        roundNumber === 1
          ? [
              { clipFile: 'inst_catch.mp3', text: 'Toca solamente la que te pido.' },
              { clipFile: roundData.target.clipFile, text: roundData.target.syllable, contentType: 'syllable' as const },
            ]
          : [{ clipFile: roundData.target.clipFile, text: roundData.target.syllable, contentType: 'syllable' as const }];
      audioEngine.setLastPrompt(items);
      void audioEngine.playSequence(items);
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
      void audioEngine.playSequence(items);
    } else if (roundData.type === 'phonological') {
      onPromptChange(roundData.entry.promptSpoken);
      const items = [{ text: roundData.entry.promptSpoken }];
      audioEngine.setLastPrompt(items);
      void audioEngine.playSequence(items);
    } else if (roundData.type === 'phraseRead') {
      // ALWAYS speak the exact specific comprehension question (§21)
      const spokenItems = levelParams?.phraseCompose?[{text:'Crea tu propia oración. Elige quién, qué hace y con qué objeto.',contentType:'instruction' as const}]:buildPhraseSpokenSequence(roundData.entry, roundData.mode);
      onPromptChange(
        levelParams?.phraseCompose?'Crea tu propia oración':roundData.mode === 'read_with_me'
          ? `Ordena la frase: "${roundData.entry.phrase}"`
          : roundData.entry.questionPrompt,
      );
      audioEngine.setLastPrompt(spokenItems);
      void audioEngine.playSequence(spokenItems, slowPhrase ? 0.82 : undefined);
    } else if (roundData.type === 'abcExplore') {
      const text = 'Toca cualquier letra para escuchar su nombre y su palabra.';
      onPromptChange(text);
      const items = [{ clipFile: 'inst_abc_explore.mp3', text }];
      audioEngine.setLastPrompt(items);
      void audioEngine.playSequence(items);
    } else if (roundData.type === 'abcFind') {
      const t = roundData.target;
      const text = `Selecciona la ${t.letter} de ${t.word}`;
      onPromptChange(text);
      const items = [{ clipFile: t.clipSelect, text }];
      audioEngine.setLastPrompt(items);
      void audioEngine.playSequence(items);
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
      void audioEngine.playSequence(items);
    } else if (roundData.type === 'abcBubbles') {
      const t = roundData.target;
      const text = `Revienta la burbuja de la ${t.letter} de ${t.word}`;
      onPromptChange(text);
      const items = [{ clipFile: t.clipSelect, text: `Selecciona la ${t.letter} de ${t.word}` }];
      audioEngine.setLastPrompt(items);
      void audioEngine.playSequence(items);
    } else if (roundData.type === 'abcCase') {
      const t = roundData.target;
      const text = `Encuentra la minúscula de la letra ${t.letter}`;
      onPromptChange(text);
      const items = [{ text: `Encuentra la minúscula de ${t.letter} de ${t.word}` }];
      audioEngine.setLastPrompt(items);
      void audioEngine.playSequence(items);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cacheKey]);

  useEffect(() => {
    if (hintSignal > 0 && canRequestAid(learningAids)) {
      setAssisted(true);
      const p = pickMotivationalPhrase('pista', false);
      onCompanionMood('encourage');
      if(learningAids.audio!=='independent')afterFeedback(audioEngine.playSequence([{ text: p.text }]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hintSignal]);

  const scaffolding = {...getErrorScaffolding(errors),showHint:visualHint(learningAids,errors,assisted)};
  const compact = fit.isUltraCompactHeight || fit.isCompactHeight;

  // Audio failures or slow offline playback must never strand a completed round.
  const afterFeedback=(speech:Promise<void>,onDone:()=>void)=>{
    let finished=false;
    const done=()=>{if(finished)return;finished=true;window.clearTimeout(timer);onDone();};
    const timer=window.setTimeout(done,5000);
    void speech.then(done,done);
  };

  const judgeChoice = (
    chosenId: string,
    targetId: string,
    spokenClip: string | undefined,
    spokenText: string,
    e?: React.MouseEvent<HTMLButtonElement>,
    contentType?: 'syllable' | 'word' | 'letter',
    sfxKind: 'reward' | 'bubblePop' = 'reward',
  ) => {
    if (locked) return;
    const wasFirstTry = errors === 0;
    const wasAssisted = assisted || scaffolding.showHint;
    const evidenceId=roundData.type==='phraseRead'&&roundData.mode==='listen_comprehend'?'listen_'+targetId:targetId;

    if (chosenId === targetId) {
      setLocked(true);
      setGoodKey(chosenId);
      onCompanionMood('celebrate');
      audioEngine.playSfx(sfxKind);
      emitEffectFromEvent(e, 'celebrate', world.particleType, { label: '★' });
      onAttemptLog(true, evidenceId, wasFirstTry && !wasAssisted, undefined, wasAssisted);
      const praise = pickMotivationalPhrase(errors > 0 ? 'reintento' : 'acierto', true);
      void audioEngine
        .playSequence([
          { clipFile: spokenClip, text: spokenText, contentType },
          { clipFile: praise.clipFile, text: praise.text },
        ]), () => {
          window.setTimeout(() => {
            onRoundComplete({
              itemId: evidenceId,
              practiceExampleIds: 'practice' in roundData?roundData.practice.exampleIds:undefined,
              firstTry: wasFirstTry && !wasAssisted,
              assisted: wasAssisted,
              responseMs: Date.now() - startTimeRef.current,
            });
          }, 320);
        });
    } else {
      const nextErr = errors + 1;
      setErrors(nextErr);
      setBadKey(chosenId);
      onCompanionMood('encourage');
      audioEngine.playSfx('wrong');
      emitEffectFromEvent(e, 'encourage', world.particleType);
      onAttemptLog(false, evidenceId, false, chosenId, false);
      const errP = extraAudio(learningAids,nextErr) ? pickMotivationalPhrase('pista', false) : pickMotivationalPhrase('error', true);
      void audioEngine.playSequence([
        ...(extraAudio(learningAids,nextErr)?[{ clipFile: spokenClip, text: spokenText, contentType }]:[]),
        { clipFile: errP.clipFile, text: errP.text },
      ]);
      window.setTimeout(() => setBadKey(null), 480);
    }
  };

  /* ---- 0A. CONCIENCIA FONOLÓGICA ---- */
  if (roundData.type === 'phonological') {
    const { entry } = roundData;
    const optArtSize = fit.isUltraCompactHeight ? 32 : fit.isNarrowWidth ? 38 : compact ? 48 : 64;

    return (
      <div
        className={`lea-open-stage flex min-h-0 flex-1 overflow-hidden ${
          fit.useTwoColumn
            ? 'flex-row items-center justify-around gap-3 px-2'
            : 'flex-col items-center justify-center gap-4 px-1'
        }`}
        data-game-stage="phonological"
      >
        <button
          type="button"
          onClick={(e) => {
            emitEffectFromEvent(e, 'tap', world.particleType);
            afterFeedback(audioEngine.playSequence([{ text: entry.promptWord,contentType:'word' }]);
          }}
          aria-label={`Escuchar ${entry.promptWord}`}
          className="lea-tile-3d flex shrink-0 flex-col items-center gap-1 rounded-3xl px-4 py-2"
        >
          <EduIllustration artKey={entry.promptArt} size={Math.min(fit.artSize,fit.isUltraCompactHeight?56:96)} />
          <div className="flex items-center gap-1.5 text-lg font-black text-slate-800 sm:text-xl">
            <span className="lea-picture-label">{entry.promptWord}</span>
          </div>
          <span className="lea-audio-pill"><Volume2/></span>
        </button>

        <div className="lea-literacy-option-grid grid w-full max-w-sm min-w-0 grid-cols-3 items-stretch gap-1.5 sm:gap-3">
          {entry.options.map((opt) => {
            const isCorrect = opt.id === entry.correctId;
            const isGood = goodKey === opt.id || (goodKey === entry.id && isCorrect);
            const isBad = badKey === opt.id;
            const isHint = scaffolding.showHint && isCorrect;
            return (
              <div key={opt.id} className="flex min-w-0 flex-col items-center gap-1">
              <button
                type="button"
                data-answer-option={opt.id}
                aria-label={opt.label}
                onClick={(e) =>
                  judgeChoice(isCorrect ? entry.id : opt.id, entry.id, undefined, opt.spoken, e, 'word')
                }
                className={`lea-tile-3d flex w-full min-w-0 flex-col items-center justify-center gap-1 rounded-2xl ${
                  fit.isUltraCompactHeight
                    ? 'min-h-18 px-1 py-1'
                    : 'min-h-20 px-1 py-2 sm:min-h-28 sm:px-2'
                } ${
                  isGood
                    ? '!bg-emerald-500 !text-white !border-emerald-300'
                    : isBad
                      ? 'animate-lea-shake !bg-rose-100 text-rose-800'
                      : isHint
                        ? 'animate-lea-hint !bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                        : 'text-slate-800'
                }`}
              >
                {opt.artKey ? (
                  <>
                    <EduIllustration artKey={opt.artKey} size={optArtSize} />
                    <span className="lea-picture-label">{opt.label}</span>
                  </>
                ) : (
                  <>
                    <span className="text-3xl font-black sm:text-5xl">{opt.label}</span>
                    <div className="flex gap-1" aria-hidden="true">
                      {Array.from({ length: Number(opt.label) || 1 }, (_, idx) => (
                        <span key={idx} className="h-3 w-3 rounded-full bg-amber-400" />
                      ))}
                    </div>
                  </>
                )}
              </button>
              {opt.artKey&&<button type="button" aria-label={'Escuchar '+opt.spoken} className="lea-audio-pill lea-audio-pill-small" onClick={()=>void audioEngine.playSequence([{text:opt.spoken,contentType:'word'}])}><Volume2/></button>}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  /* ---- 0B. LECTURA DE FRASES CORTAS (3 MODOS REALES + PREGUNTA ESPECÍFICA HABLADA §21) ---- */
  if (roundData.type === 'phraseRead') {
    if(levelParams?.phraseCompose){
      const entries=creativeSentencePool(DECODABLE_PHRASES.filter(p=>levelParams.allowedPhraseIds?.includes(p.id)));
      const unused=entries.filter(p=>!sessionHistoryRef.current.usedKeys.has(p.id));
      return <SentenceComposer key={cacheKey} entries={unused.length?unused:entries} onComplete={entry=>{
        recordSessionSignature(sessionHistoryRef.current,entry.id);
        onCompanionMood('celebrate');
        // Creative choices are rewarded, not misrepresented as a scored reading assessment.
        onRoundComplete({itemId:entry.id,firstTry:false,assisted:true,responseMs:Date.now()-startTimeRef.current});
      }}/>;
    }
    const { entry, options, mode, shuffledWords } = roundData;
    const optArtSize = fit.isUltraCompactHeight ? 48 : compact ? 60 : 76;

    const handleWordOrderTap = (tile: { word: string; id: number }, e: React.MouseEvent<HTMLButtonElement>) => {
      if (locked || usedTileIds.includes(tile.id)) return;
      const expected = entry.words[builtSlots.length];
      const wasFirstTry = errors === 0;
      const wasAssisted = assisted || scaffolding.showHint;

      if (tile.word === expected) {
        const nextBuilt = [...builtSlots, tile.word];
        setBuiltSlots(nextBuilt);
        setUsedTileIds((prev) => [...prev, tile.id]);
        audioEngine.playSfx('snap');
        emitEffectFromEvent(e, 'snap', world.particleType, { label: tile.word });
        void audioEngine.enqueueClip({ text: tile.word.replace(/[.,¡!¿?]/g, ''), contentType: 'word' });

        if (nextBuilt.length === entry.words.length) {
          setLocked(true);
          onCompanionMood('celebrate');
          onAttemptLog(true, 'order_'+entry.id, wasFirstTry && !wasAssisted, undefined, wasAssisted);
          const praise = pickMotivationalPhrase(errors > 0 ? 'reintento' : 'acierto', true);
          window.setTimeout(() => {
            audioEngine.playSfx('reward');
            emitEffectFromEvent(e, 'celebrate', world.particleType, { label: '★' });
            void audioEngine
              .playSequence([
                { text: entry.phrase, contentType: 'phrase' },
                { clipFile: praise.clipFile, text: praise.text },
              ]), () => {
                window.setTimeout(() => {
                  onRoundComplete({
                    itemId: 'order_'+entry.id,
                    firstTry: wasFirstTry && !wasAssisted,
                    assisted: wasAssisted,
                    responseMs: Date.now() - startTimeRef.current,
                  });
                }, 340);
              });
          }, 300);
        }
      } else {
        setErrors((prev) => prev + 1);
        setBadKey(String(tile.id));
        onCompanionMood('encourage');
        audioEngine.playSfx('wrong');
        emitEffectFromEvent(e, 'encourage', world.particleType);
        onAttemptLog(false, 'order_'+entry.id, false, tile.word, false);
        afterFeedback(audioEngine.playSequence([
          { text: tile.word.replace(/[.,¡!¿?]/g, ''), contentType: 'word' },
          { text: 'Escucha otra vez el orden de la frase.' },
        ]);
        window.setTimeout(() => setBadKey(null), 460);
      }
    };

    const readPhraseAloud = () => {
      if(mode==='read_comprehend')setAssisted(true);
      const seq = mode==='read_comprehend'?[{text:entry.phrase,contentType:'phrase' as const},...buildPhraseSpokenSequence(entry,mode)]:buildPhraseSpokenSequence(entry, mode);
      void audioEngine.playSequence(seq, slowPhrase ? 0.8 : undefined);
    };

    return (
      <div
        className={`lea-open-stage flex min-h-0 flex-1 overflow-hidden ${
          fit.useTwoColumn
            ? 'flex-row items-center justify-around gap-3 px-2'
            : 'flex-col items-center justify-center gap-3 px-2'
        }`}
        data-game-stage="phraseRead"
        data-phrase-mode={mode}
      >
        {/* Phrase Sentence Panel */}
        <div className="lea-phrase-panel lea-dock-tray flex min-w-0 max-w-lg flex-col items-center gap-2 rounded-3xl p-3 sm:p-4">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-black text-indigo-700">
              {mode === 'listen_comprehend'
                ? 'Escucha y comprende'
                : mode === 'read_with_me'
                  ? 'Lee y ordena'
                  : 'Lee y comprende'}
            </span>
            <button
              type="button"
              onClick={() => {
                if(mode==='read_comprehend')setAssisted(true);
                setSlowPhrase((v) => !v);
                void audioEngine.playSequence([{ text: entry.phrase, contentType: 'phrase' }], !slowPhrase ? 0.8 : 1.0);
              }}
              className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-black text-amber-900"
            >
              {slowPhrase ? 'Lento' : 'Normal'}
            </button>
            <button
              type="button"
              onClick={readPhraseAloud}
              aria-label="Escuchar frase completa"
              className="lea-audio-pill"
            >
              <Volume2/>
            </button>
          </div>

          {mode === 'read_with_me' ? (
            <div className="flex flex-wrap justify-center gap-1.5">
              {entry.words.map((_, i) => {
                const placed = builtSlots[i];
                return (
                  <span
                    key={i}
                    className={`flex min-h-11 min-w-14 items-center justify-center rounded-xl px-3 text-base font-black sm:text-xl ${
                      placed
                        ? 'animate-lea-snap bg-emerald-100 text-emerald-900 border-2 border-emerald-400'
                        : 'border-2 border-dashed border-slate-400 bg-white/75 text-slate-400'
                    }`}
                  >
                    {placed ?? '___'}
                  </span>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {entry.words.map((w, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    if(mode==='read_comprehend')setAssisted(true);
                    setActivePhraseWord(idx);
                    audioEngine.playSfx('pop');
                    emitEffectFromEvent(e, 'tap', world.particleType);
                    audioEngine.playImmediateClip({ text: w.replace(/[.,¡!¿?]/g, ''), contentType: 'word' });
                    window.setTimeout(() => setActivePhraseWord(null), 550);
                  }}
                  className={`min-h-11 rounded-xl px-3 py-1 font-black transition-all ${
                    fit.isUltraCompactHeight ? 'text-base' : 'text-lg sm:text-2xl'
                  } ${
                    activePhraseWord === idx
                      ? 'scale-105 bg-amber-400 text-amber-950 shadow'
                      : 'bg-white text-slate-800 hover:bg-sky-50 shadow-sm'
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
          )}

          {mode !== 'read_with_me' && (
            <p className="text-center text-sm font-black text-indigo-900 sm:text-base">
              {entry.questionPrompt}
            </p>
          )}
        </div>

        {/* Interactive Answer Area */}
        {mode === 'read_with_me' ? (
          <div className="lea-phrase-options flex min-w-0 flex-wrap items-center justify-center gap-2.5 max-w-md">
            {shuffledWords.map((tile) => {
              const used = usedTileIds.includes(tile.id);
              const isBad = badKey === String(tile.id);
              const isHint = scaffolding.showHint && !used && tile.word === entry.words[builtSlots.length];
              return (
                <button
                  key={tile.id}
                  type="button"
                  disabled={used}
                  data-answer-option={tile.word}
                  onClick={(e) => handleWordOrderTap(tile, e)}
                  className={`lea-tile-3d min-h-13 rounded-2xl px-4 py-2 text-lg font-black sm:text-2xl ${
                    used
                      ? 'pointer-events-none opacity-20'
                      : isBad
                        ? 'animate-lea-shake !bg-rose-100 text-rose-800'
                        : isHint
                          ? 'animate-lea-hint !bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                          : 'text-slate-800'
                  }`}
                >
                  {tile.word}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="lea-literacy-choices flex min-w-0 flex-wrap items-center justify-center gap-3 sm:gap-4">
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
                  className={`lea-tile-3d flex flex-col items-center justify-center gap-1 rounded-3xl ${
                    fit.isUltraCompactHeight
                      ? 'min-h-22 min-w-24 px-3 py-2'
                      : 'min-h-28 min-w-28 px-4 py-3 sm:min-h-34 sm:min-w-34 sm:px-5'
                  } ${
                    isGood
                      ? '!bg-emerald-500 !text-white !border-emerald-300'
                      : isBad
                        ? 'animate-lea-shake !bg-rose-100 text-rose-800'
                        : isHint
                          ? 'animate-lea-hint !bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                          : 'text-slate-800'
                  }`}
                >
                  <EduIllustration artKey={opt.artKey} size={optArtSize} />
                  <span className="text-xs font-black sm:text-base">{opt.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  /* ---- Contextual syllable practice. All variants retain the same syllable target. ---- */
  if(roundData.type==='monoListen'||roundData.type==='monoComplete'){
    const {target,choices,practice}=roundData;
    const example=practice.example;
    const cue=practice.style==='imageChoice';
    const complete=practice.style==='complete'&&example;
    const sound=practice.style==='wordSound'&&example;
    const compactArt=fit.isUltraCompactHeight?38:fit.isNarrowWidth?54:72;
    const tone=(id:string)=>goodKey===id?'!bg-emerald-500 !text-white !border-emerald-300':badKey===id?'animate-lea-shake !bg-rose-100 text-rose-800':scaffolding.showHint&&id===target.syllable?'animate-lea-hint !bg-amber-100 ring-4 ring-amber-400 text-slate-900':'text-slate-800';
    return <div className={`lea-open-stage flex min-h-0 flex-1 overflow-hidden p-2 ${fit.useTwoColumn&&!cue?'flex-row items-center justify-around gap-2':'flex-col items-center justify-center gap-2'}`} data-game-stage={roundData.type} data-practice-style={practice.style} data-target-syllable={target.syllable}>
      {cue&&<div className="lea-cloud-banner flex items-center justify-center gap-2 px-4 py-2">
        <span className="text-3xl font-black text-slate-800">{target.syllable.toUpperCase()}</span>
        <button type="button" className="lea-audio-pill" aria-label="Escuchar la sílaba" onClick={()=>void audioEngine.playSequence([{clipFile:target.clipFile,text:target.syllable,contentType:'syllable'}])}><Volume2/></button>
      </div>}
      {(sound||complete)&&example&&<div className="flex shrink-0 flex-col items-center gap-1.5" data-practice-example={example.id}>
        <button type="button" aria-label={'Escuchar '+example.word} className="lea-tile-3d flex flex-col items-center justify-center gap-1 rounded-2xl p-2" onClick={()=>void audioEngine.playSequence([{text:example.word,contentType:'word'}])}><EduIllustration artKey={example.artKey} size={compactArt}/><span className="lea-picture-label">{example.word}</span><span className="lea-audio-pill"><Volume2/></span></button>
        {complete?<div className="lea-cloud-banner flex max-w-full flex-wrap items-center justify-center gap-1 px-2 py-1">
          {example.syllables.map((syllable,index)=><span key={index} className={`flex min-h-10 min-w-10 items-center justify-center rounded-xl px-2 text-xl font-black ${index===example.position?'border-2 border-dashed border-purple-400 bg-purple-50 text-purple-600':'bg-slate-100 text-slate-800'}`}>{index===example.position?(goodKey?syllable.toUpperCase():'?'):syllable.toUpperCase()}</span>)}
        </div>:<div className="flex flex-col items-center gap-1"><div className="flex gap-1" aria-label={describePosition(example)}>{example.syllables.map((_,index)=><span key={index} className={`h-5 w-7 rounded-md border-2 ${index===example.position?'border-violet-500 bg-violet-200':'border-slate-300 bg-white/80'}`}/>)}</div><span className="rounded-xl bg-white/90 px-3 py-1 text-xs font-bold text-slate-700">{describePosition(example)}</span></div>}
      </div>}
      {cue?<div className="lea-mono-picture-options flex w-full min-w-0 flex-wrap items-center justify-center gap-2">
        {practice.imageOptions?.map(({syllable,example:word})=><div key={syllable.syllable} className="flex flex-col items-center gap-1" data-practice-example={word.id}>
          <button type="button" data-answer-option={syllable.syllable} aria-label={'Elegir dibujo: '+word.word} onClick={e=>judgeChoice(syllable.syllable,target.syllable,undefined,word.word,e,'word')} className={`lea-tile-3d flex flex-col items-center rounded-2xl p-2 ${tone(syllable.syllable)}`}><EduIllustration artKey={word.artKey} size={compactArt}/><span className="lea-picture-label">{word.word}</span></button>
          <button type="button" aria-label={'Escuchar '+word.word} onClick={()=>void audioEngine.playSequence([{text:word.word,contentType:'word'}])} className="lea-audio-pill"><Volume2/></button>
        </div>)}
      </div>:<div className="lea-syllable-options flex w-full flex-wrap items-center justify-center gap-2">
        {choices.map(s=><button type="button" key={s.syllable} data-answer-option={s.syllable} onClick={e=>judgeChoice(s.syllable,target.syllable,s.clipFile,s.syllable,e,'syllable')} className={`lea-tile-3d lea-syllable-card flex min-h-16 min-w-20 items-center justify-center rounded-2xl px-4 py-2 text-3xl font-black sm:text-4xl ${tone(s.syllable)}`}>{s.syllable}</button>)}
      </div>}
    </div>;
  }

  /* ---- 2. MONO BUBBLES (Real Iridescent Drifting Soap Bubbles §17) ---- */
  if (roundData.type === 'monoBubbles') {
    const { target, choices } = roundData;
    return (
      <div
        className="lea-open-stage relative flex min-h-0 w-full flex-1 flex-col overflow-hidden"
        data-game-stage="monoBubbles"
      >
        <MagicalBubbleStage
          variant="bubble"
          reducedMotion={reducedMotion}
          disabled={locked}
          items={choices.map((s) => ({
            id: s.syllable,
            label: s.syllable,
            isCorrect: goodKey === s.syllable,
            isWrong: badKey === s.syllable,
            isHinted: scaffolding.showHint && s.syllable === target.syllable,
          }))}
          onSelect={(item, e) => {
            const s = choices.find((c) => c.syllable === item.id);
            if (!s) return;
            judgeChoice(s.syllable, target.syllable, s.clipFile, s.syllable, e, 'syllable', 'bubblePop');
          }}
        />
      </div>
    );
  }

  /* ---- 4. BUILD WORD BY SYLLABLES ---- */
  if (roundData.type === 'buildWord') {
    const { word, tiles } = roundData;
    const expectedSyllable = word.syllables[builtSlots.length];

    const handleTileTap = (tile: { s: string; id: number }, e: React.MouseEvent<HTMLButtonElement>) => {
      if (locked || usedTileIds.includes(tile.id)) return;
      const cleanSil = tile.s.toLowerCase().replace(/[áéíóú]/g,c=>c.normalize('NFD')[0]);
      const clipFile = cleanSil.includes('ñ') ? `sil_${cleanSil.replace('ñ', 'nn')}.mp3` : `sil_${cleanSil}.mp3`;
      const wasFirstTry = errors === 0;
      const wasAssisted = assisted || scaffolding.showHint;

      if (tile.s === expectedSyllable) {
        const nextBuilt = [...builtSlots, tile.s];
        setBuiltSlots(nextBuilt);
        setUsedTileIds((prev) => [...prev, tile.id]);
        audioEngine.playSfx('snap');
        emitEffectFromEvent(e, 'snap', world.particleType, { label: tile.s });
        void audioEngine.enqueueClip({ clipFile, text: tile.s, contentType: 'syllable' });

        if (nextBuilt.length === word.syllables.length) {
          setLocked(true);
          onCompanionMood('celebrate');
          onAttemptLog(true, word.id, wasFirstTry && !wasAssisted, undefined, wasAssisted);
          const praise = pickMotivationalPhrase(errors > 0 ? 'reintento' : 'acierto', true);
          window.setTimeout(() => {
            audioEngine.playSfx('reward');
            emitEffectFromEvent(e, 'celebrate', world.particleType, { label: `★ ${word.word}` });
            void audioEngine
              .playSequence([
                { clipFile: word.clipFile, text: word.word.toLowerCase(), contentType: 'word' },
                { clipFile: praise.clipFile, text: praise.text },
              ]), () => {
                window.setTimeout(() => {
                  onRoundComplete({
                    itemId: word.id,
                    firstTry: wasFirstTry && !wasAssisted,
                    assisted: wasAssisted,
                    responseMs: Date.now() - startTimeRef.current,
                  });
                }, 340);
              });
          }, 340);
        }
      } else {
        setErrors((prev) => prev + 1);
        setBadKey(String(tile.id));
        onCompanionMood('encourage');
        audioEngine.playSfx('wrong');
        emitEffectFromEvent(e, 'encourage', world.particleType);
        onAttemptLog(false, word.id, false, tile.s, false);
        const errP = pickMotivationalPhrase('error', true);
        void audioEngine.playSequence([
          { clipFile, text: tile.s, contentType: 'syllable' },
          { clipFile: errP.clipFile, text: errP.text },
        ]);
        window.setTimeout(() => setBadKey(null), 480);
      }
    };

    const wordComplete = builtSlots.length === word.syllables.length;

    return (
      <div
        className={`lea-open-stage flex min-h-0 flex-1 overflow-hidden ${
          fit.useTwoColumn
            ? 'flex-row items-center justify-around gap-3 px-2'
            : 'flex-col items-center justify-center gap-4 px-2'
        }`}
        data-game-stage="buildWord"
      >
        <div className="lea-word-model flex min-w-0 flex-col items-center gap-3">
          <button
            type="button"
            onClick={(e) => {
              emitEffectFromEvent(e, 'tap', world.particleType);
              void audioEngine.playSequence([{ clipFile: word.clipFile, text: word.word.toLowerCase(), contentType: 'word' }]);
            }}
            aria-label={`Escuchar la palabra ${word.word}`}
            className={`lea-tile-3d flex flex-col items-center justify-center gap-1 rounded-3xl p-3 transition-transform ${
              wordComplete ? 'animate-lea-celebrate ring-4 ring-emerald-400' : ''
            }`}
          >
            <EduIllustration artKey={word.artKey} size={fit.artSize} />
            <span className="lea-picture-label">{word.word}</span><span className="lea-audio-pill"><Volume2/></span>
          </button>

          <div className="lea-cloud-banner flex flex-wrap justify-center gap-2 px-4 py-2">
            {word.syllables.map((_, i) => {
              const val = builtSlots[i];
              return (
                <span
                  key={i}
                  className={`flex h-13 min-w-16 items-center justify-center rounded-2xl px-3.5 text-2xl font-black transition-all sm:h-16 sm:min-w-20 sm:text-3xl ${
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

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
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
                className={`lea-tile-3d flex min-h-16 min-w-20 items-center justify-center rounded-2xl px-5 text-3xl font-black transition-opacity sm:min-h-20 sm:min-w-24 sm:text-4xl ${
                  used
                    ? 'pointer-events-none opacity-20'
                    : isBad
                      ? 'animate-lea-shake !bg-rose-100 text-rose-800'
                      : isHint
                        ? 'animate-lea-hint !bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                        : 'text-slate-800'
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

  /* ---- 5. FULL SPANISH ALPHABET (Zero-Scroll Paged on Compact Screens) ---- */
  if (roundData.type === 'abcExplore' || roundData.type === 'abcFind') {
    const isFind = roundData.type === 'abcFind';
    const target: AlphabetEntry | null = roundData.type === 'abcFind' ? roundData.target : null;

    const displayLetters = ALPHABET;
    const columns = fit.isLandscape ? 9 : 5;
    const rows = Math.ceil(displayLetters.length / columns);
    const colors = ['#fce3e7','#ffefd4','#e0f1e4','#e0ebfa','#eee2fa','#f9e7d9'];
    const illustrationInk:Record<string,string>={abeja:'#a17b28',ballena:'#547fa6',casa:'#a77760',delfin:'#547fa6',elefante:'#8076a1',flor:'#ae6488',gato:'#a57549',helado:'#b16d93',iguana:'#53865c',jirafa:'#a27a38',koala:'#776e94',leon:'#a87c3d',mono:'#99724c',naranja:'#b27932',nandu:'#927a65',oso:'#9c765a',perro:'#a17b56',queso:'#a38a38',raton:'#777a99',sol:'#ac8428',tigre:'#a16d40',uva:'#8665a6',vaca:'#766b87',waffle:'#a27a4b',xilofono:'#8066a5',yoyo:'#b16d93',zapato:'#547fa6'};
    const letterInks=['#a66e83','#a38435','#51816b','#587fa4','#8568a6','#a16d4e'];
    return (
      <div
        className="lea-open-stage flex min-h-0 flex-1 flex-col justify-between gap-2 overflow-hidden p-1.5 sm:p-2.5"
        data-game-stage={roundData.type}
      >
        <div className="lea-alphabet-fit"><div
          className="lea-alphabet-grid grid gap-1"
          style={{gridTemplateColumns:`repeat(${columns},minmax(0,1fr))`,gridTemplateRows:`repeat(${rows},auto)`,['--abc-columns' as string]:columns,['--abc-rows' as string]:rows}}
        >
          {displayLetters.map((entry, index) => {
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
                    void audioEngine.playSequence([
                      { clipFile: entry.clipAbc, text: `${entry.letter} de ${entry.word}` },
                    ]);
                    setGoodKey(entry.key);
                    window.setTimeout(() => setGoodKey(null), 500);
                  } else if (target) {
                    judgeChoice(entry.key, target.key, entry.clipAbc, `${entry.letter} de ${entry.word}`, e);
                  }
                }}
                aria-label={`${entry.letter} ${entry.lower} de ${entry.word}`}
                style={{outline: isGood || isBad || isHint ? undefined : '2px solid '+colors[index % colors.length],outlineOffset:'-2px',color:isGood?undefined:(illustrationInk[entry.artKey]??letterInks[index%letterInks.length])}}
                className={`lea-tile-3d lea-alphabet-card flex min-h-0 min-w-0 flex-col items-center justify-center rounded-xl p-0.5 text-center ${
                  isGood
                    ? '!bg-emerald-500 !text-white !border-emerald-300'
                    : isBad
                      ? 'animate-lea-shake !bg-rose-100 text-rose-900'
                      : isHint
                        ? 'animate-lea-hint !bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                        : 'text-slate-800'
                }`}
              >
                <span className="lea-alphabet-letter font-black leading-none">
                  {entry.letter}{' '}
                  <span className="lea-alphabet-lower font-bold opacity-80">{entry.lower}</span>
                </span>
                <EduIllustration
                  artKey={entry.artKey}
                  size={fit.isUltraCompactHeight ? 24 : fit.isCompactHeight ? 27 : 40}
                />
                {(
                  <span className="lea-alphabet-word max-w-full font-extrabold opacity-90">
                    {entry.word}
                  </span>
                )}
              </button>
            );
          })}
        </div></div>

      </div>
    );
  }

  /* ---- 6. ABC BUBBLES (Real Iridescent Drifting Soap Bubbles §17) ---- */
  if (roundData.type === 'abcBubbles') {
    const { target, options } = roundData;
    return (
      <div
        className="lea-open-stage relative flex min-h-0 w-full flex-1 flex-col overflow-hidden"
        data-game-stage="abcBubbles"
      >
        <MagicalBubbleStage
          variant="bubble"
          reducedMotion={reducedMotion}
          disabled={locked}
          items={options.map((entry) => ({
            id: entry.key,
            label: entry.letter,
            isCorrect: goodKey === entry.key,
            isWrong: badKey === entry.key,
            isHinted: scaffolding.showHint && entry.key === target.key,
          }))}
          onSelect={(item, e) => {
            const entry = options.find((o) => o.key === item.id);
            if (!entry) return;
            judgeChoice(entry.key, target.key, entry.clipAbc, `${entry.letter} de ${entry.word}`, e, 'letter', 'bubblePop');
          }}
        />
      </div>
    );
  }

  /* ---- 7. ABC PICTURE OR UPPERCASE/LOWERCASE MATCH ---- */
  if (roundData.type !== 'abcPicture' && roundData.type !== 'abcCase') {
    return null;
  }
  const { target, options } = roundData;
  const isCase = roundData.type === 'abcCase';
  const optArtSize = fit.isUltraCompactHeight ? 48 : compact ? 60 : 80;

  return (
    <div
      className={`lea-open-stage flex min-h-0 flex-1 overflow-hidden ${
        fit.useTwoColumn && isCase
          ? 'flex-row items-center justify-around gap-3 px-2'
          : 'flex-col items-center justify-center gap-4 px-2'
      }`}
      data-game-stage={roundData.type}
    >
      {isCase && (
        <div
          className={`lea-tile-3d flex shrink-0 flex-col items-center justify-center rounded-3xl !bg-sky-100 font-black text-sky-900 ${
            fit.isUltraCompactHeight ? 'h-22 w-22 text-5xl' : 'h-28 w-28 text-6xl sm:h-32 sm:w-32 sm:text-7xl'
          }`}
        >
          {target.letter}
        </div>
      )}

      <div className="lea-alphabet-choices flex min-w-0 flex-wrap items-center justify-center gap-3.5 sm:gap-5">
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
              className={`lea-tile-3d flex flex-col items-center justify-center gap-1.5 rounded-3xl ${
                fit.isUltraCompactHeight
                  ? 'min-h-22 min-w-24 px-4 py-2'
                  : 'min-h-28 min-w-28 px-5 py-3 sm:min-h-36 sm:min-w-36'
              } ${
                isGood
                  ? '!bg-emerald-500 !text-white !border-emerald-300'
                  : isBad
                    ? 'animate-lea-shake !bg-rose-100 text-rose-800'
                    : isHint
                      ? 'animate-lea-hint !bg-amber-100 text-slate-900 ring-4 ring-amber-400'
                      : 'text-slate-800'
              }`}
            >
              {isCase ? (
                <span className={`${fit.isUltraCompactHeight ? 'text-4xl' : 'text-5xl sm:text-7xl'} font-black`}>
                  {entry.lower}
                </span>
              ) : (
                <>
                  <EduIllustration artKey={entry.artKey} size={optArtSize} />
                  <span className="text-sm font-black opacity-90 sm:text-base">{entry.word}</span>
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
