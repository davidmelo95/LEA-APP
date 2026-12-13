import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Volume2 } from 'lucide-react';
import { EduIllustration } from '../art/EduIllustration';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { WORLDS } from '../data/worlds';
import { INTERACTIVE_STORIES, InteractiveStory } from '../data/stories';
import { pickMotivationalPhrase } from '../data/phrases';
import { audioEngine } from '../audio/audioEngine';
import { emitEffectFromEvent } from '../engine/effectsBus';
import { shuffle } from '../engine/exerciseGenerator';
import { useViewportFit } from '../hooks/useViewportFit';
import { CompanionMood, ConcreteDifficulty, WorldId, WorldObjectKind } from '../types/lea';
import { RoundOutcome } from './NumbersAndMathGames';

/* ===================== LÓGICA Y COMPARACIONES (ZERO-SCROLL) ===================== */
interface LogicProps {
  worldId: WorldId;
  roundNumber: number;
  difficulty: ConcreteDifficulty;
  logicKindOverride?: 'compare' | 'pattern' | 'oddOne';
  hintSignal?: number;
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

type LogicRound =
  | { type: 'compare'; leftCount: number; rightCount: number; askMore: boolean; obj: WorldObjectKind }
  | { type: 'pattern'; sequence: WorldObjectKind[]; answer: WorldObjectKind; options: WorldObjectKind[] }
  | { type: 'oddOne'; items: { id: string; obj: WorldObjectKind; isOdd: boolean }[] };

export const LogicGame: React.FC<LogicProps> = ({
  worldId,
  roundNumber,
  difficulty,
  logicKindOverride,
  hintSignal = 0,
  onPromptChange,
  onCompanionMood,
  onRoundComplete,
  onAttemptLog,
}) => {
  const world = WORLDS[worldId];
  const fit = useViewportFit();
  const startTimeRef = useRef(Date.now());
  const roundCacheRef = useRef<Map<number, LogicRound>>(new Map());

  const [errors, setErrors] = useState(0);
  const [assisted, setAssisted] = useState(false);
  const [locked, setLocked] = useState(false);
  const [goodId, setGoodId] = useState<string | null>(null);
  const [badId, setBadId] = useState<string | null>(null);

  if (roundNumber === 1 && roundCacheRef.current.size > 1) {
    roundCacheRef.current.clear();
  }

  let round = roundCacheRef.current.get(roundNumber);
  if (!round) {
    const mode =
      logicKindOverride === 'compare'
        ? 0
        : logicKindOverride === 'pattern'
          ? 1
          : logicKindOverride === 'oddOne'
            ? 2
            : (roundNumber - 1) % 3;
    if (mode === 0) {
      const maxN = difficulty <= 2 ? 5 : 7;
      const leftCount = 2 + Math.floor(Math.random() * (maxN - 1));
      let rightCount = 1 + Math.floor(Math.random() * maxN);
      if (rightCount === leftCount) rightCount = leftCount === maxN ? leftCount - 1 : leftCount + 1;
      round = {
        type: 'compare',
        leftCount,
        rightCount,
        askMore: roundNumber % 2 === 1,
        obj: world.objects[0],
      };
    } else if (mode === 1) {
      const [a, b, c] = world.objects;
      const sequence: WorldObjectKind[] = difficulty <= 2 ? [a, b, a, b, a] : [a, b, c, a, b];
      const answer: WorldObjectKind = difficulty <= 2 ? b : c;
      round = { type: 'pattern', sequence, answer, options: shuffle([a, b, c]) };
    } else {
      const common = world.objects[0];
      const odd = world.objects[3] || world.objects[1];
      const items = shuffle([
        { id: 'c1', obj: common, isOdd: false },
        { id: 'c2', obj: common, isOdd: false },
        { id: 'c3', obj: common, isOdd: false },
        { id: 'odd', obj: odd, isOdd: true },
      ]);
      round = { type: 'oddOne', items };
    }
    roundCacheRef.current.set(roundNumber, round);
  }

  useEffect(() => {
    startTimeRef.current = Date.now();
    setErrors(0);
    setAssisted(false);
    setLocked(false);
    setGoodId(null);
    setBadId(null);
    onCompanionMood('idle');

    let prompt = '';
    if (round!.type === 'compare') {
      prompt = round!.askMore
        ? '¿Qué grupo tiene MÁS objetos? Tócalo.'
        : '¿Qué grupo tiene MENOS objetos? Tócalo.';
    } else if (round!.type === 'pattern') {
      prompt = 'Observa la secuencia. ¿Qué objeto sigue ahora?';
    } else {
      prompt = 'Tres dibujos son iguales y uno es diferente. ¡Toca el diferente!';
    }
    onPromptChange(prompt);
    audioEngine.setLastPrompt([{ text: prompt }]);
    audioEngine.playSequence([{ text: prompt }]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roundNumber, worldId]);

  useEffect(() => {
    if (hintSignal > 0) {
      setAssisted(true);
      setErrors((e) => Math.max(e, 2));
      onCompanionMood('encourage');
      audioEngine.playSequence([{ text: 'Mira con calma el que brilla de color dorado.' }]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hintSignal]);

  const showHint = errors >= 2;
  const itemKey = `${round.type}_${roundNumber}`;

  const judge = (id: string, isCorrect: boolean, e: React.MouseEvent<HTMLButtonElement>) => {
    if (locked) return;
    const wasFirstTry = errors === 0;
    const wasAssisted = assisted || showHint;
    if (isCorrect) {
      setLocked(true);
      setGoodId(id);
      onCompanionMood('celebrate');
      audioEngine.playSfx('ding');
      emitEffectFromEvent(e, 'celebrate', world.particleType);
      onAttemptLog(true, itemKey, wasFirstTry && !wasAssisted, undefined, wasAssisted);
      const p = pickMotivationalPhrase('acierto', true);
      audioEngine.playSequence([{ clipFile: p.clipFile, text: p.text }]).then(() => {
        window.setTimeout(() => {
          onRoundComplete({
            itemId: itemKey,
            firstTry: wasFirstTry && !wasAssisted,
            assisted: wasAssisted,
            responseMs: Date.now() - startTimeRef.current,
          });
        }, 320);
      });
    } else {
      setErrors((prev) => prev + 1);
      setBadId(id);
      onCompanionMood('encourage');
      audioEngine.playSfx('wrong');
      emitEffectFromEvent(e, 'encourage', world.particleType);
      onAttemptLog(false, itemKey, false, id, false);
      const p = pickMotivationalPhrase('error', true);
      audioEngine.playSequence([{ clipFile: p.clipFile, text: p.text }]);
      window.setTimeout(() => setBadId(null), 460);
    }
  };

  if (round.type === 'compare') {
    const leftWins = round.askMore ? round.leftCount > round.rightCount : round.leftCount < round.rightCount;
    const objSz = fit.isUltraCompactHeight ? 32 : fit.isCompactHeight ? 38 : 46;
    return (
      <div
        className="lea-glass-stage grid min-h-0 flex-1 grid-cols-2 items-center gap-3 overflow-hidden rounded-3xl p-3 sm:gap-5 sm:p-5"
        data-game-stage="logica"
      >
        {[
          { id: 'left', count: round.leftCount, win: leftWins },
          { id: 'right', count: round.rightCount, win: !leftWins },
        ].map((g) => (
          <button
            key={g.id}
            type="button"
            data-answer-option={g.id}
            onClick={(e) => judge(g.id, g.win, e)}
            className={`lea-btn-tactile flex h-full max-h-60 min-h-32 flex-wrap content-center items-center justify-center gap-1.5 rounded-3xl p-3 ${
              goodId === g.id
                ? 'bg-emerald-500 ring-4 ring-emerald-300'
                : badId === g.id
                  ? 'animate-lea-shake bg-rose-100'
                  : showHint && g.win
                    ? 'animate-lea-hint bg-amber-100 ring-4 ring-amber-400'
                    : 'bg-white ring-2 ring-indigo-100'
            }`}
          >
            {Array.from({ length: g.count }, (_, idx) => (
              <WorldObjectArt key={idx} kind={round.obj} size={objSz} />
            ))}
          </button>
        ))}
      </div>
    );
  }

  if (round.type === 'pattern') {
    const seqSize = fit.isUltraCompactHeight ? 32 : fit.isCompactHeight ? 38 : 48;
    return (
      <div
        className={`lea-glass-stage flex min-h-0 flex-1 overflow-hidden rounded-3xl p-3 sm:p-5 ${
          fit.useTwoColumn
            ? 'flex-row items-center justify-around gap-3'
            : 'flex-col items-center justify-center gap-4'
        }`}
        data-game-stage="logica"
      >
        <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl bg-indigo-50/90 p-2.5 sm:gap-2.5 sm:p-3.5">
          {round.sequence.map((obj, idx) => (
            <div key={idx} className="rounded-2xl bg-white p-1.5 shadow-sm">
              <WorldObjectArt kind={obj} size={seqSize} />
            </div>
          ))}
          <div className="flex h-13 w-13 items-center justify-center rounded-2xl border-4 border-dashed border-indigo-400 bg-white text-2xl font-extrabold text-indigo-500 sm:h-16 sm:w-16">
            ?
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {round.options.map((obj) => {
            const isWin = obj === round.answer;
            return (
              <button
                key={obj}
                type="button"
                data-answer-option={obj}
                onClick={(e) => judge(obj, isWin, e)}
                className={`lea-btn-tactile flex h-18 w-18 items-center justify-center rounded-3xl sm:h-24 sm:w-24 ${
                  goodId === obj
                    ? 'bg-emerald-500'
                    : badId === obj
                      ? 'animate-lea-shake bg-rose-100'
                      : showHint && isWin
                        ? 'animate-lea-hint bg-amber-100 ring-4 ring-amber-400'
                        : 'bg-white ring-2 ring-indigo-100'
                }`}
              >
                <WorldObjectArt kind={obj} size={fit.isUltraCompactHeight ? 40 : 54} />
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      className="lea-glass-stage grid min-h-0 flex-1 grid-cols-2 items-center gap-3 overflow-hidden rounded-3xl p-3 sm:grid-cols-4 sm:p-5"
      data-game-stage="logica"
    >
      {round.items.map((it) => (
        <button
          key={it.id}
          type="button"
          data-answer-option={it.id}
          onClick={(e) => judge(it.id, it.isOdd, e)}
          className={`lea-btn-tactile flex h-full max-h-44 min-h-24 items-center justify-center rounded-3xl p-2 ${
            goodId === it.id
              ? 'bg-emerald-500'
              : badId === it.id
                ? 'animate-lea-shake bg-rose-100'
                : showHint && it.isOdd
                  ? 'animate-lea-hint bg-amber-100 ring-4 ring-amber-400'
                  : 'bg-white ring-2 ring-indigo-100'
          }`}
        >
          <WorldObjectArt kind={it.obj} size={fit.isUltraCompactHeight ? 44 : 60} />
        </button>
      ))}
    </div>
  );
};

export const LogicPatternGame = LogicGame;

/* ===================== CUENTOS INTERACTIVOS (ZERO-SCROLL ADAPTIVE) ===================== */
interface StoryProps {
  storyId?: string;
  onPromptChange: (text: string) => void;
  onCompanionMood: (mood: CompanionMood) => void;
  onWorldChange?: (worldId: WorldId) => void;
  onStoryComplete: (stars: 1 | 2 | 3, accuracy: number, totalQuestions: number) => void;
  onAttemptLog?: (
    correct: boolean,
    itemId: string,
    firstTry: boolean,
    confusedWith?: string,
    assisted?: boolean,
  ) => void;
}

export const InteractiveStoriesGame: React.FC<StoryProps> = ({
  storyId,
  onPromptChange,
  onCompanionMood,
  onWorldChange,
  onStoryComplete,
  onAttemptLog,
}) => {
  const fit = useViewportFit();
  const [selectedStory, setSelectedStory] = useState<InteractiveStory | null>(() =>
    storyId ? INTERACTIVE_STORIES.find((s) => s.id === storyId) ?? null : null,
  );
  const [pageIdx, setPageIdx] = useState(0);
  const [activeWordIdx, setActiveWordIdx] = useState<number | null>(null);
  const [answeredQuestion, setAnsweredQuestion] = useState(false);
  const [wrongOptionId, setWrongOptionId] = useState<string | null>(null);
  const [questionErrorsOnPage, setQuestionErrorsOnPage] = useState(0);
  const storyStatsRef = useRef({ questionsTotal: 0, firstTryCorrect: 0, totalWrong: 0 });

  useEffect(() => {
    if (!selectedStory) {
      onPromptChange('Elige un cuento mágico para escuchar, leer y elegir la aventura.');
      audioEngine.setLastPrompt([{ text: 'Elige un cuento para leer y escuchar juntos.' }]);
    } else {
      const page = selectedStory.pages[pageIdx];
      onWorldChange?.(selectedStory.worldId);
      onPromptChange(`Cuento: ${selectedStory.title}`);
      setAnsweredQuestion(false);
      setWrongOptionId(null);
      setQuestionErrorsOnPage(0);
      const items = [{ text: page.fullText }];
      audioEngine.setLastPrompt(items);
      audioEngine.playSequence(items);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedStory, pageIdx]);

  if (!selectedStory) {
    return (
      <div
        className="lea-glass-stage grid min-h-0 flex-1 grid-cols-1 gap-2.5 overflow-y-auto rounded-3xl p-3 sm:grid-cols-2 lg:grid-cols-3"
        data-game-stage="cuentos-menu"
      >
        {INTERACTIVE_STORIES.map((st) => (
          <button
            key={st.id}
            type="button"
            onClick={(e) => {
              audioEngine.playSfx('pop');
              emitEffectFromEvent(e, 'tap', WORLDS[st.worldId].particleType);
              storyStatsRef.current = { questionsTotal: 0, firstTryCorrect: 0, totalWrong: 0 };
              setSelectedStory(st);
              setPageIdx(0);
            }}
            className="lea-card lea-btn-tactile flex items-center gap-3 p-3.5 text-left"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 to-pink-100">
              <EduIllustration artKey={st.coverArt} size={50} />
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-lg font-extrabold text-slate-800">{st.title}</h3>
              <p className="text-xs font-semibold text-slate-500">{st.subtitle}</p>
            </div>
          </button>
        ))}
      </div>
    );
  }

  const page = selectedStory.pages[pageIdx];
  const isLast = pageIdx === selectedStory.pages.length - 1;
  const worldParticle = WORLDS[selectedStory.worldId].particleType;

  return (
    <div
      className={`lea-glass-stage flex min-h-0 flex-1 overflow-hidden rounded-3xl p-3 sm:p-5 ${
        fit.useTwoColumn
          ? 'flex-row items-center justify-between gap-3'
          : 'flex-col items-center justify-between gap-2.5'
      }`}
      data-game-stage="cuentos"
    >
      {/* Left / Top: Illustration + Interactive Tappable Words */}
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-2">
        <div className="flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-50 via-white to-sky-50 px-4 py-2 shadow-inner">
          {page.artKeys.map((k, idx) => (
            <EduIllustration key={idx} artKey={k} size={fit.isUltraCompactHeight ? 44 : 58} />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {page.words.map((w, idx) => (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                setActiveWordIdx(idx);
                audioEngine.playSfx('pop');
                emitEffectFromEvent(e, 'tap', worldParticle);
                audioEngine.playImmediateClip({ text: w.replace(/[.,]/g, ''), contentType: 'word' });
                window.setTimeout(() => setActiveWordIdx(null), 500);
              }}
              className={`min-h-11 rounded-xl px-2.5 py-1 font-extrabold transition-all ${
                fit.isUltraCompactHeight ? 'text-base' : 'text-lg sm:text-2xl'
              } ${
                activeWordIdx === idx
                  ? 'scale-105 bg-amber-400 text-amber-950 shadow'
                  : 'bg-white/95 text-slate-800 hover:bg-sky-50'
              }`}
            >
              {w}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => audioEngine.playSequence([{ text: page.fullText }])}
          className="lea-btn-tactile flex min-h-12 items-center gap-1.5 rounded-2xl bg-amber-400 px-4 text-sm font-extrabold text-amber-950"
        >
          <Volume2 className="h-4 w-4" />
          Leer página
        </button>
      </div>

      {/* Right / Bottom: Branching Choice, Comprehension Question, or Continue */}
      <div
        className={`flex shrink-0 flex-col items-center justify-center gap-2 ${
          fit.useTwoColumn
            ? 'w-[44%] max-w-[270px] border-l-2 border-white/70 pl-3'
            : 'w-full border-t-2 border-white/70 pt-2'
        }`}
      >
        {page.choice ? (
          <>
            <p className="text-center text-sm font-extrabold text-purple-800">{page.choice.prompt}</p>
            <div className="flex flex-wrap justify-center gap-2">
              {page.choice.options.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  data-answer-option={opt.label}
                  onClick={(e) => {
                    onCompanionMood('celebrate');
                    audioEngine.playSfx('sparkle');
                    emitEffectFromEvent(e, 'success', worldParticle);
                    audioEngine.playSequence([{ text: opt.spokenFeedback }]).then(() => {
                      setPageIdx(opt.nextPageIndex);
                    });
                  }}
                  className="lea-btn-tactile flex min-h-12 items-center gap-2 rounded-2xl bg-purple-50 px-3.5 py-2 text-sm font-extrabold text-purple-900 ring-2 ring-purple-200"
                >
                  <EduIllustration artKey={opt.artKey} size={32} />
                  {opt.label}
                </button>
              ))}
            </div>
          </>
        ) : page.question && !answeredQuestion ? (
          <>
            <p className="text-center text-sm font-extrabold text-teal-900">{page.question.prompt}</p>
            <div className="flex flex-wrap justify-center gap-2">
              {page.question.options.map((opt) => {
                const isBad = wrongOptionId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    data-answer-option={opt.id}
                    onClick={(e) => {
                      if (opt.correct) {
                        const wasFirstTry = questionErrorsOnPage === 0;
                        storyStatsRef.current.questionsTotal += 1;
                        if (wasFirstTry) storyStatsRef.current.firstTryCorrect += 1;
                        onAttemptLog?.(true, page.question!.id, wasFirstTry, undefined, false);
                        setAnsweredQuestion(true);
                        onCompanionMood('celebrate');
                        audioEngine.playSfx('ding');
                        emitEffectFromEvent(e, 'celebrate', worldParticle);
                        const p = pickMotivationalPhrase(wasFirstTry ? 'acierto' : 'reintento', true);
                        audioEngine.playSequence([{ clipFile: p.clipFile, text: p.text }]);
                      } else {
                        setQuestionErrorsOnPage((prev) => prev + 1);
                        storyStatsRef.current.totalWrong += 1;
                        setWrongOptionId(opt.id);
                        onAttemptLog?.(false, page.question!.id, false, opt.id, false);
                        onCompanionMood('encourage');
                        audioEngine.playSfx('wrong');
                        emitEffectFromEvent(e, 'encourage', worldParticle);
                        const p = pickMotivationalPhrase('error', true);
                        audioEngine.playSequence([{ clipFile: p.clipFile, text: p.text }]);
                        window.setTimeout(() => setWrongOptionId(null), 500);
                      }
                    }}
                    className={`lea-btn-tactile flex min-h-12 items-center gap-2 rounded-2xl px-3.5 py-2 text-sm font-extrabold ${
                      isBad
                        ? 'animate-lea-shake bg-rose-100 text-rose-800'
                        : 'bg-teal-50 text-teal-900 ring-2 ring-teal-200'
                    }`}
                  >
                    <EduIllustration artKey={opt.artKey} size={32} />
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <button
            type="button"
            data-answer-option="story_next"
            onClick={(e) => {
              audioEngine.playSfx('pop');
              emitEffectFromEvent(e, 'tap', worldParticle);
              if (isLast) {
                const { questionsTotal, firstTryCorrect } = storyStatsRef.current;
                const accuracy =
                  questionsTotal > 0 ? Math.round((firstTryCorrect / questionsTotal) * 100) : 70;
                const stars: 1 | 2 | 3 = accuracy >= 80 ? 3 : accuracy >= 50 ? 2 : 1;
                onStoryComplete(stars, accuracy, Math.max(1, questionsTotal));
              } else {
                setPageIdx((i) => i + 1);
              }
            }}
            className="lea-btn-tactile flex min-h-13 items-center gap-2 rounded-2xl bg-emerald-500 px-6 text-base font-extrabold text-white"
          >
            {isLast ? 'Terminar cuento' : 'Siguiente página'}
            <ArrowRight className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  );
};

export const InteractiveStoryGame = InteractiveStoriesGame;
