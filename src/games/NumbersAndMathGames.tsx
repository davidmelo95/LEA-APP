import { DEFAULT_AIDS,extraAudio,continuousVisual,visualHint,canRequestAid,canRequestVisual } from '../engine/learningAids';
import type { LearningAids } from '../types/lea';
import React, { useEffect, useRef, useState } from 'react';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { pickWorldObjectForRound, WORLDS } from '../data/worlds';
import { numberClip, numberToSpanish, sumClip } from '../data/curriculum';
import { LevelParams } from '../data/levels';
import { pickMotivationalPhrase } from '../data/phrases';
import { audioEngine } from '../audio/audioEngine';
import { getErrorScaffolding } from '../engine/adaptive';
import { emitEffectFromEvent } from '../engine/effectsBus';
import {
  AdaptiveGenContext,
  generateCountRound,
  generateMathOpRound,
} from '../engine/exerciseGenerator';
import {
  createSessionHistory,
  recordSessionSignature,
  resetSessionHistory,
} from '../engine/sessionDeduplicator';
import { MagicalBubbleStage } from '../components/MagicalBubbleStage';
import { getDynamicObjectSize, useViewportFit } from '../hooks/useViewportFit';
import {
  CompanionMood,
  ConcreteDifficulty,
  ItemMastery,
  WorldId,
  WorldObjectKind,
} from '../types/lea';

export type NumbersGameKind =
  | 'count'
  | 'findNumber'
  | 'bubbles'
  | 'stars'
  | 'addition'
  | 'subtraction';

export type MathGameKind =
  | NumbersGameKind
  | 'findNum'
  | 'bubblesNum'
  | 'sumVisual'
  | 'sumStars'
  | 'subVisual'
  | 'subStars';

export interface RoundOutcome {
  itemId: string;
  firstTry: boolean;
  assisted: boolean;
  responseMs: number;
  practiceExampleIds?: string[];
}

interface Props {
  kind: MathGameKind;
  worldId: WorldId;
  roundNumber: number;
  difficulty: ConcreteDifficulty;
  hintSignal: number;
  learningAids?:LearningAids;
  reducedMotion?: boolean;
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

interface GeneratedMathRound {
  itemId: string;
  target: number;
  a: number;
  b: number;
  choices: number[];
  objKind: WorldObjectKind;
  useStarChoices: boolean;
}

export const NumbersAndMathGames: React.FC<Props> = ({
  kind: rawKind,
  worldId,
  roundNumber,
  difficulty,
  hintSignal,
  learningAids=DEFAULT_AIDS,
  reducedMotion = false,
  itemMastery,
  levelParams,
  onPromptChange,
  onCompanionMood,
  onRoundComplete,
  onAttemptLog,
}) => {
  const kind: NumbersGameKind =
    rawKind === 'findNum'
      ? 'findNumber'
      : rawKind === 'bubblesNum'
        ? 'bubbles'
        : rawKind === 'sumVisual' || rawKind === 'sumStars'
          ? 'addition'
          : rawKind === 'subVisual' || rawKind === 'subStars'
            ? 'subtraction'
            : rawKind;

  const isStarMath = rawKind === 'sumStars' || rawKind === 'subStars';

  const world = WORLDS[worldId] ?? WORLDS.hadas;
  const fit = useViewportFit();
  const fieldRef=useRef<HTMLDivElement|null>(null);
  const [fieldSize,setFieldSize]=useState({width:0,height:0});
  useEffect(()=>{const el=fieldRef.current;if(!el)return;const update=()=>{const {width,height}=el.getBoundingClientRect();setFieldSize(prev=>Math.abs(prev.width-width)<1&&Math.abs(prev.height-height)<1?prev:{width,height});};update();const observer=new ResizeObserver(update);observer.observe(el);return()=>observer.disconnect();},[kind,isStarMath]);
  const startTimeRef = useRef(Date.now());
  const objectOffsetRef=useRef(Math.floor(Math.random()*10));
  const sessionHistoryRef = useRef(createSessionHistory());
  const roundCacheRef = useRef<Map<string, GeneratedMathRound>>(new Map());

  const [errors, setErrors] = useState(0);
  const [assisted, setAssisted] = useState(false);
  const [locked, setLocked] = useState(false);
  const [countedIndices, setCountedIndices] = useState<number[]>([]);
  const [gatheredIndices, setGatheredIndices] = useState<number[]>([]);
  const [removedIndices, setRemovedIndices] = useState<number[]>([]);
  const [flyingIdx, setFlyingIdx] = useState<number | null>(null);
  const [answerChosen, setAnswerChosen] = useState<number | null>(null);
  const [wrongChoice, setWrongChoice] = useState<number | null>(null);
  const [feedbackText, setFeedbackText] = useState('Toca la respuesta correcta.');

  // Scope session history per curriculum slice so deduplication works across alternating mechanics
  const rangeTag = levelParams?.numberRange ? `${levelParams.numberRange[0]}_${levelParams.numberRange[1]}` : '';
  const dedupScopeKey = `${kind === 'addition' ? 'add' : kind === 'subtraction' ? 'sub' : 'num'}_${difficulty}_${rangeTag}_${levelParams?.mathMax ?? ''}_${levelParams?.mathMin??''}`;
  const prevScopeRef = useRef(dedupScopeKey);
  if (prevScopeRef.current !== dedupScopeKey) {
    resetSessionHistory(sessionHistoryRef.current);
    roundCacheRef.current.clear();
    prevScopeRef.current = dedupScopeKey;
  } else if (roundNumber === 1 && !roundCacheRef.current.has(`${rawKind}_r1`)) {
    resetSessionHistory(sessionHistoryRef.current);
    roundCacheRef.current.clear();
  }

  const cacheKey = `${rawKind}_r${roundNumber}`;
  let roundData = roundCacheRef.current.get(cacheKey);
  if (!roundData) {
    const excludeAll = Array.from(sessionHistoryRef.current.usedKeys);
    const ctx: AdaptiveGenContext = {
      itemMastery,
      excludeItemIds: excludeAll,
      levelParams,
    };
    const objKind: WorldObjectKind = pickWorldObjectForRound(world.id, roundNumber+objectOffsetRef.current);

    if (kind === 'addition') {
      const prob = generateMathOpRound('add', difficulty, world.objects, Math.random, ctx);
      recordSessionSignature(sessionHistoryRef.current, prob.itemId);
      roundData = {
        itemId: prob.itemId,
        target: prob.answer,
        a: prob.a,
        b: prob.b,
        choices: prob.options,
        objKind,
        useStarChoices: isStarMath,
      };
    } else if (kind === 'subtraction') {
      const prob = generateMathOpRound('sub', difficulty, world.objects, Math.random, ctx);
      recordSessionSignature(sessionHistoryRef.current, prob.itemId);
      roundData = {
        itemId: prob.itemId,
        target: prob.answer,
        a: prob.a,
        b: prob.b,
        choices: prob.options,
        objKind,
        useStarChoices: isStarMath,
      };
    } else {
      const effectiveCtx: AdaptiveGenContext =
        kind === 'count' && !levelParams?.numberRange
          ? {
              ...ctx,
              levelParams: {
                targetItemIds: levelParams?.targetItemIds ?? [],
                ...levelParams,
                numberRange: [1, difficulty <= 1 ? 5 : difficulty <= 2 ? 8 : 10],
              },
            }
          : ctx;
      const generated = generateCountRound(difficulty, world.objects, Math.random, {...effectiveCtx,numberItemKind:kind==='count'?'count':'num'});
      recordSessionSignature(sessionHistoryRef.current, generated.itemId);
      roundData = {
        itemId: generated.itemId,
        target: generated.target,
        a: generated.target,
        b: 0,
        choices: generated.options,
        objKind,
        useStarChoices: kind === 'stars',
      };
    }
    roundCacheRef.current.set(cacheKey, roundData);
  }

  useEffect(() => {
    startTimeRef.current = Date.now();
    setErrors(0);
    setAssisted(false);
    setLocked(false);
    setCountedIndices([]);
    setGatheredIndices([]);
    setRemovedIndices([]);
    setFlyingIdx(null);
    setAnswerChosen(null);
    setWrongChoice(null);
    setFeedbackText('Toca la respuesta correcta.');
    onCompanionMood('idle');

    if (kind === 'count') {
      onPromptChange('¿Cuántos objetos hay en total?');
      const items = learningAids.audio==='guided'?[{ clipFile: 'inst_count.mp3', text: 'Toca cada objeto uno por uno y cuenta conmigo.' }]:[{text:'Cuenta los objetos y elige cuántos hay.'}];
      audioEngine.setLastPrompt(items);
      void audioEngine.playSequence(items);
    } else if (kind === 'findNumber') {
      onPromptChange(learningAids.visual==='guided'?`Toca el número ${numberToSpanish(roundData.target)}.`:'Escucha y elige el número.');
      const items =
        roundNumber === 1
          ? [
              { clipFile: 'inst_find_num.mp3', text: 'Busca el número que vas a escuchar.' },
              { clipFile: numberClip(roundData.target), text: numberToSpanish(roundData.target), contentType: 'number' as const },
            ]
          : [{ clipFile: numberClip(roundData.target), text: numberToSpanish(roundData.target), contentType: 'number' as const }];
      audioEngine.setLastPrompt(items);
      void audioEngine.playSequence(items);
    } else if (kind === 'bubbles') {
      onPromptChange(learningAids.visual==='guided'?`Toca la burbuja con el número ${roundData.target}.`:'Escucha y atrapa la burbuja correcta.');
      const items =
        roundNumber === 1
          ? [
              { clipFile: 'inst_catch.mp3', text: 'Toca solamente el que te pido.' },
              { clipFile: numberClip(roundData.target), text: numberToSpanish(roundData.target), contentType: 'number' as const },
            ]
          : [{ clipFile: numberClip(roundData.target), text: numberToSpanish(roundData.target), contentType: 'number' as const }];
      audioEngine.setLastPrompt(items);
      void audioEngine.playSequence(items);
    } else if (kind === 'stars') {
      onPromptChange(learningAids.visual==='guided'?`Atrapa la estrella del número ${roundData.target}.`:'Escucha y atrapa la estrella correcta.');
      const items = [{ clipFile: 'inst_catch.mp3', text: 'Toca solamente el que te pido.' }, { clipFile: numberClip(roundData.target), text: numberToSpanish(roundData.target), contentType: 'number' as const }];
      audioEngine.setLastPrompt(items);
      void audioEngine.playSequence(items);
    } else if (kind === 'addition') {
      onPromptChange(
        isStarMath
          ? `Atrapa la estrella correcta: ${roundData.a} + ${roundData.b}`
          : '¿Cuántos hay en total?',
      );
      const clip = sumClip(roundData.a, roundData.b);
      const items = [
        {
          clipFile: clip,
          text: `¿Cuánto es ${numberToSpanish(roundData.a)} más ${numberToSpanish(roundData.b)}?`,
          contentType: 'math' as const,
        },
      ];
      audioEngine.setLastPrompt(items);
      void audioEngine.playSequence(items);
    } else if (kind === 'subtraction') {
      onPromptChange(
        isStarMath
          ? `Atrapa la estrella correcta: ${roundData.a} − ${roundData.b}`
          : roundData.b === 1
            ? 'Toca 1 para quitarlo. ¿Cuántos quedan?'
            : `Toca ${roundData.b} para quitarlos. ¿Cuántos quedan?`,
      );
      const items = [
        {
          text: isStarMath
            ? `¿Cuánto es ${numberToSpanish(roundData.a)} menos ${numberToSpanish(roundData.b)}?`
            : `Tienes ${numberToSpanish(roundData.a)} y quitas ${numberToSpanish(roundData.b)}. Toca ${numberToSpanish(roundData.b)} para ver cuántos quedan.`,
          contentType: 'math' as const,
        },
      ];
      audioEngine.setLastPrompt(items);
      void audioEngine.playSequence(items);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cacheKey]);

  useEffect(() => {
    if (hintSignal > 0 && canRequestAid(learningAids)) {
      setAssisted(true);
      const hintPhrase = pickMotivationalPhrase('pista', false);
      setFeedbackText(canRequestVisual(learningAids)?'Mira la pista y cuenta despacito.':'Escucha la instrucción y vuelve a intentarlo.');
      onCompanionMood('encourage');
      if(learningAids.audio!=='independent')void audioEngine.playSequence([{ text: hintPhrase.text }]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hintSignal]);

  const [requestedAid,setRequestedAid]=useState(false);
  useEffect(()=>setRequestedAid(false),[cacheKey]);
  useEffect(()=>{if(hintSignal>0&&canRequestAid(learningAids))setRequestedAid(true);},[hintSignal]);
  const scaffolding = {...getErrorScaffolding(errors),showHint:visualHint(learningAids,errors,requestedAid)};
  const spokenCount=extraAudio(learningAids,errors)||(requestedAid&&learningAids.audio!=='independent');
  const showCountTotal=continuousVisual(learningAids,errors,requestedAid);
  const markCounted=learningAids.visual==='guided'||learningAids.visual==='adaptive'||(learningAids.visual==='onDemand'&&requestedAid);

  const handleCountTap = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (locked || countedIndices.includes(idx)) return;
    const next = [...countedIndices, idx];
    setCountedIndices(next);

    const n = next.length;
    setFeedbackText(showCountTotal?`Contados: ${n}`:'Sigue contando.');
    if(spokenCount||showCountTotal)setAssisted(true);
    audioEngine.playSfx('count');
    emitEffectFromEvent(e, 'pop', world.particleType, showCountTotal?{ label: String(n) }:undefined);
    if(spokenCount)void audioEngine.enqueueClip({
      clipFile: numberClip(n),
      text: numberToSpanish(n),
      contentType: 'number',
    });

    if (n === roundData.target) {
      onCompanionMood('curious');
      setFeedbackText(showCountTotal?`Contados: ${n} · ¡Toca el número!`:'¡Toca el número!');
      const q = [{ clipFile: 'count_q.mp3', text: '¿Cuántos contaste en total? Toca el número correcto.' }];
      audioEngine.setLastPrompt(q);
      void audioEngine.enqueueClip(q[0]);
    }
  };

  const handleGatherTap = (globalIdx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (locked || gatheredIndices.includes(globalIdx)) return;
    const next = [...gatheredIndices, globalIdx];
    setGatheredIndices(next);
    const n = next.length;
    setFeedbackText(showCountTotal?`Contados: ${n}`:'Sigue contando.');
    if(spokenCount||showCountTotal)setAssisted(true);
    audioEngine.playSfx('count');
    emitEffectFromEvent(e, 'pop', world.particleType, showCountTotal?{ label: String(n) }:undefined);
    if(spokenCount)void audioEngine.enqueueClip({
      clipFile: numberClip(n),
      text: numberToSpanish(n),
      contentType: 'number',
    });
    if (n === roundData.a + roundData.b) {
      onCompanionMood('curious');
      setFeedbackText(showCountTotal?`Contados: ${n} · ¡Toca la respuesta!`:'¡Toca la respuesta!');
    }
  };

  const handleRemoveTap = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (locked || flyingIdx!==null || removedIndices.includes(idx) || removedIndices.length >= roundData.b) return;
    setFlyingIdx(idx);
    audioEngine.playSfx('bubblePop');
    emitEffectFromEvent(e, 'pop', world.particleType, { label: '-1' });

    window.setTimeout(() => {
      setRemovedIndices((prev) => {
        if (prev.includes(idx)) return prev;
        const next = [...prev, idx];
        setFeedbackText(showCountTotal?`Quitados: ${next.length} de ${roundData.b}`:'Quita los objetos que indica la resta.');
        if(showCountTotal)setAssisted(true);
        if (next.length === roundData.b) {
          onCompanionMood('curious');
          setFeedbackText(`Quitaste ${roundData.b}. ¿Cuántos quedaron?`);
          if(spokenCount)void audioEngine.playSequence([
            { text: `¡Muy bien! Quitaste ${numberToSpanish(roundData.b)}. ¿Cuántos quedaron?` },
          ]);
        }
        return next;
      });
      setFlyingIdx(null);
    }, 240);
  };

  const handleAnswer = (val: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (locked) return;
    // On concrete subtraction, do not score before the child has actually removed the requested quantity.
    if(kind==='subtraction'&&!isStarMath&&roundData.a<=12&&removedIndices.length<roundData.b){setFeedbackText('Primero quita los objetos que indica la resta.');return;}
    const wasFirstTry = errors === 0;
    const wasAssisted = assisted || scaffolding.showHint || (learningAids.visual==='guided'&&['findNumber','bubbles','stars'].includes(kind));

    if (val === roundData.target) {
      setLocked(true);
      setAnswerChosen(val);
      setFeedbackText(
        val <= 1
          ? `¡Muy bien! Es ${numberToSpanish(val)}.`
          : `¡Muy bien! Son ${numberToSpanish(val)}.`,
      );
      onCompanionMood('celebrate');
      audioEngine.playSfx(kind === 'bubbles' ? 'bubblePop' : 'reward');
      emitEffectFromEvent(e, 'celebrate', world.particleType, { label: `★ ${val}` });
      onAttemptLog(true, roundData.itemId, wasFirstTry && !wasAssisted, undefined, wasAssisted);

      const praise = pickMotivationalPhrase(errors > 0 ? 'reintento' : 'acierto', true);
      void audioEngine
        .playFeedbackSequence([
          { clipFile: numberClip(val), text: numberToSpanish(val), contentType: 'number' },
          { clipFile: praise.clipFile, text: praise.text },
        ])
        .then(() => {
          window.setTimeout(() => {
            onRoundComplete({
              itemId: roundData.itemId,
              firstTry: wasFirstTry && !wasAssisted,
              assisted: wasAssisted,
              responseMs: Date.now() - startTimeRef.current,
            });
          }, 340);
        });
    } else {
      const nextErrors = errors + 1;
      setErrors(nextErrors);
      setWrongChoice(val);
      if(kind==='count')setCountedIndices([]);
      if(kind==='addition')setGatheredIndices([]);
      setFeedbackText('Intenta contar los objetos otra vez.');
      onCompanionMood('encourage');
      audioEngine.playSfx('wrong');
      emitEffectFromEvent(e, 'encourage', world.particleType);
      onAttemptLog(false, roundData.itemId, false, `num_${val}`, false);

      const errPhrase =
        extraAudio(learningAids,nextErrors) ? pickMotivationalPhrase('pista', false) : pickMotivationalPhrase('error', true);
      void audioEngine.playSequence([
        ...(extraAudio(learningAids,nextErrors)?[{ clipFile: numberClip(val), text: numberToSpanish(val), contentType: 'number' as const }]:[]),
        { clipFile: errPhrase.clipFile, text: errPhrase.text },
      ]);
      window.setTimeout(() => setWrongChoice(null), 550);
    }
  };

  const renderChoicesGrid = (choices: number[]) => (
    <div
      className={`lea-math-answers grid w-full shrink-0 gap-2.5 ${
        choices.length === 4 ? 'grid-cols-4' : choices.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
      }`}
    >
      {choices.map((n) => {
        const isGood = answerChosen === n;
        const isBad = wrongChoice === n;
        const isHint = scaffolding.showHint && n === roundData.target && !isGood;
        return (
          <button
            key={n}
            type="button"
            data-answer-option={n}
            onClick={(e) => handleAnswer(n, e)}
            className={`lea-choice-btn ${
              isGood
                ? 'lea-choice-good'
                : isBad
                  ? 'lea-choice-retry animate-lea-shake'
                  : isHint
                    ? 'animate-lea-hint ring-3 ring-[#eabb5c]'
                    : ''
            }`}
          >
            {n}
          </button>
        );
      })}
    </div>
  );

  const compact = fit.isUltraCompactHeight || fit.isCompactHeight;

  // Reserve room for the HUD, answers and feedback. Fit actual rows instead of imposing tiny fixed caps.
  const fitObjects = (count: number, split = false) => {
    const n=Math.max(1,count);
    const width=Math.max(36,(fieldSize.width||Math.min(fit.width-36,640))-12-(split?42:0));
    const height=Math.max(30,(fieldSize.height||Math.max(48,fit.height-195))-12);
    const limit=getDynamicObjectSize(fit,n);
    let best=16;
    for(let rows=1;rows<=n;rows++){
      const cols=split?Math.ceil(roundData.a/rows)+Math.ceil(roundData.b/rows):Math.ceil(n/rows);
      const size=Math.floor(Math.min((width-8*(cols-1))/Math.max(1,cols),(height-8*(rows-1))/rows))-8;
      best=Math.max(best,size);
    }
    return Math.max(16,Math.min(limit,best));
  };
  const groupWidth=(count:number,size:number,split:boolean)=>{
    const h=Math.max(40,(fieldSize.height||Math.max(48,fit.height-195))-12);
    const rows=Math.max(1,Math.floor((h+8)/(size+16)));
    const cols=Math.max(1,Math.ceil(count/rows));
    return split?Math.min(Math.max(28,(fieldSize.width||fit.width)*.65),cols*(size+16)+4):cols*(size+16)+4;
  };

  /* ---- 1. COUNTING ON ORGANIC WORLD ISLAND ---- */
  if (kind === 'count') {
    const objSize = fitObjects(roundData.target);

    return (
      <div
        className="flex min-h-0 flex-1 flex-col items-center justify-between overflow-hidden pb-1"
        data-game-stage="count"
        data-aid-audio={learningAids.audio} data-aid-visual={learningAids.visual} data-count-total-visible={showCountTotal} data-count-audio-enabled={spokenCount}
      >
        <div ref={fieldRef} className="lea-count-field">
          <div
            className="lea-island w-full flex-wrap justify-center gap-2 px-4"
            style={{width:groupWidth(roundData.target,objSize,false)}}
            aria-label="Objetos interactivos para contar"
          >
            {Array.from({ length: roundData.target }, (_, idx) => {
              const isCounted = countedIndices.includes(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => handleCountTap(idx, e)}
                  aria-label={markCounted&&isCounted?'Objeto contado':'Contar objeto'}
                  className={`lea-obj-btn lea-math-sticker ${markCounted&&isCounted ? 'lea-obj-hit' : ''}`}
                  style={{ animationDelay: `${-(idx % 3)}s` }}
                >
                  <WorldObjectArt kind={roundData.objKind} size={objSize} />
                </button>
              );
            })}
          </div>
        </div>

        {renderChoicesGrid(roundData.choices)}

        <div className="lea-feedback-bar mt-2.5">{feedbackText}</div>
      </div>
    );
  }

  /* ---- 2. FIND NUMBER ---- */
  if (kind === 'findNumber') {
    const showVisualDots = showCountTotal && difficulty <= 2 && roundData.target <= 10;
    const visualObjSize = fitObjects(roundData.target);
    return (
      <div
        className="flex min-h-0 flex-1 flex-col items-center justify-between overflow-hidden pb-1"
        data-game-stage="findNumber"
      >
        <div ref={fieldRef} className="lea-count-field">
          {showVisualDots ? (
            <div className="lea-island w-full flex-wrap justify-center gap-2 px-5" style={{width:groupWidth(roundData.target,visualObjSize,false)}}>
              {Array.from({ length: roundData.target }, (_, idx) => (
                <span key={idx} className="lea-math-sticker inline-block animate-lea-bob" style={{ animationDelay: `${-(idx % 3)}s` }}>
                  <WorldObjectArt kind={roundData.objKind} size={visualObjSize} />
                </span>
              ))}
            </div>
          ) : (
            <div className="lea-math-pill">?</div>
          )}
        </div>

        {renderChoicesGrid(roundData.choices)}

        <div className="lea-feedback-bar mt-2.5">{feedbackText}</div>
      </div>
    );
  }

  /* ---- 3. BUBBLES & STARS ---- */
  if (kind === 'bubbles' || kind === 'stars') {
    return (
      <div
        className="relative flex min-h-0 w-full flex-1 flex-col overflow-hidden"
        data-game-stage={kind}
      >
        <MagicalBubbleStage
          variant={kind === 'stars' ? 'star' : 'bubble'}
          reducedMotion={reducedMotion}
          disabled={locked}
          items={roundData.choices.map((n) => ({
            id: String(n),
            label: String(n),
            isCorrect: answerChosen === n,
            isWrong: wrongChoice === n,
            isHinted: scaffolding.showHint && n === roundData.target,
          }))}
          onSelect={(item, e) => handleAnswer(Number(item.id), e)}
        />
      </div>
    );
  }

  /* ---- 4. EXACT APPROVED ADDITION & SUBTRACTION STAGE ---- */
  const isSub = kind === 'subtraction';
  const showObjectHelp = !isStarMath && roundData.a <= 12 && roundData.b <= 12;
  const totalShown = isSub ? roundData.a : roundData.a + roundData.b;
  const objSize = fitObjects(totalShown, !isSub);

  return (
    <div
      className="flex min-h-0 flex-1 flex-col items-center justify-between overflow-hidden pb-1"
      data-game-stage={kind}
    >
      {/* Clean Math Equation Pill matching LEA_diseno_aprobado.html */}
      <div className={`lea-math-pill shrink-0 ${compact ? 'mt-1 !text-3xl' : 'mt-2'}`}>
        {roundData.a}{' '}
        <span className="lea-math-operator">{isSub ? '−' : '+'}</span>{' '}
        {roundData.b}{' '}
        <span className="lea-math-operator">=</span>{' '}
        {answerChosen !== null ? answerChosen : '?'}
      </div>

      {/* Center Interactive Islands Stage */}
      <div ref={fieldRef} className="lea-count-field lea-math-operation gap-2 py-2">
        {showObjectHelp && !isSub && (
          <>
            <div className="lea-island flex-wrap justify-center gap-1 px-2" style={{ flex: `0 1 ${groupWidth(roundData.a,objSize,true)}px` }}>
              {Array.from({ length: roundData.a }, (_, i) => {
                const hit = gatheredIndices.includes(i);
                return (
                  <button
                    key={`a-${i}`}
                    type="button"
                    onClick={(e) => handleGatherTap(i, e)}
                    aria-label={`Contar objeto ${i + 1}`}
                    className={`lea-obj-btn lea-math-sticker ${markCounted&&hit ? 'lea-obj-hit' : ''}`}
                    style={{ animationDelay: `${-(i % 3)}s` }}
                  >
                    <WorldObjectArt kind={roundData.objKind} size={objSize} />
                  </button>
                );
              })}
            </div>

            <div className="lea-math-operator lea-math-island-operator shrink-0 text-3xl font-extrabold">
              +
            </div>

            <div className="lea-island flex-wrap justify-center gap-1 px-2" style={{ flex: `0 1 ${groupWidth(roundData.b,objSize,true)}px` }}>
              {Array.from({ length: roundData.b }, (_, i) => {
                const globalIdx = roundData.a + i;
                const hit = gatheredIndices.includes(globalIdx);
                return (
                  <button
                    key={`b-${i}`}
                    type="button"
                    onClick={(e) => handleGatherTap(globalIdx, e)}
                    aria-label={`Contar objeto ${globalIdx + 1}`}
                    className={`lea-obj-btn lea-math-sticker ${markCounted&&hit ? 'lea-obj-hit' : ''}`}
                    style={{ animationDelay: `${-((i + 1) % 3)}s` }}
                  >
                    <WorldObjectArt kind={roundData.objKind} size={objSize} />
                  </button>
                );
              })}
            </div>
          </>
        )}

        {showObjectHelp && isSub && (
          <div className="lea-island w-full flex-wrap justify-center gap-1.5 px-4" style={{width:groupWidth(roundData.a,objSize,false)}}>
            {Array.from({ length: roundData.a }, (_, idx) => {
              const removed = removedIndices.includes(idx);
              const flying = flyingIdx === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={removed}
                  onClick={(e) => handleRemoveTap(idx, e)}
                  aria-label={removed ? 'Objeto quitado' : `Quitar objeto ${idx + 1}`}
                  className={`lea-obj-btn lea-math-sticker ${flying ? 'animate-lea-fly-away' : removed ? 'scale-75 opacity-25' : ''}`}
                  style={{ animationDelay: `${-(idx % 3)}s` }}
                >
                  <WorldObjectArt kind={roundData.objKind} size={objSize} />
                </button>
              );
            })}
          </div>
        )}

        {isStarMath && (
          <MagicalBubbleStage
            variant="star"
            reducedMotion={reducedMotion}
            disabled={locked}
            items={roundData.choices.map((n) => ({
              id: String(n),
              label: String(n),
              isCorrect: answerChosen === n,
              isWrong: wrongChoice === n,
              isHinted: scaffolding.showHint && n === roundData.target,
            }))}
            onSelect={(item, e) => handleAnswer(Number(item.id), e)}
          />
        )}
      </div>

      {!isStarMath && renderChoicesGrid(roundData.choices)}

      {!isStarMath && <div className="lea-feedback-bar mt-2.5">{feedbackText}</div>}
    </div>
  );
};
