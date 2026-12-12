import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, Turtle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { EduIllustration } from '../art/EduIllustration';
import { WORLDS } from '../data/worlds';
import { INTERACTIVE_STORIES, InteractiveStory } from '../data/stories';
import { pickMotivationalPhrase } from '../data/phrases';
import { audioEngine } from '../audio/audioEngine';
import { generateLogicRound } from '../engine/exerciseGenerator';
import { ConcreteDifficulty, WorldId } from '../types/lea';
import { RoundOutcome } from './NumbersAndMathGames';

/* ==================== LÓGICA Y PATRONES ==================== */

interface LogicProps {
  roundNumber: number;
  difficulty: ConcreteDifficulty;
  worldId: WorldId;
  onPromptChange: (text: string) => void;
  onCompanionMood: (mood: 'idle' | 'happy' | 'thinking' | 'encourage') => void;
  onRoundComplete: (outcome: RoundOutcome) => void;
  onAttemptLog: (correct: boolean, itemId: string, confusedWith?: string, assisted?: boolean) => void;
}

export const LogicPatternGame: React.FC<LogicProps> = ({
  roundNumber,
  difficulty,
  worldId,
  onPromptChange,
  onCompanionMood,
  onRoundComplete,
  onAttemptLog,
}) => {
  const world = WORLDS[worldId];
  const startTimeRef = useRef(Date.now());
  const [errors, setErrors] = useState(0);
  const [locked, setLocked] = useState(false);
  const [badId, setBadId] = useState<string | null>(null);
  const [goodId, setGoodId] = useState<string | null>(null);

  const forcedKind = (['compare', 'pattern', 'oddOne'] as const)[(roundNumber - 1) % 3];
  const round = useMemo(
    () => generateLogicRound(difficulty, world.objects, forcedKind),
    [difficulty, worldId, roundNumber, forcedKind],
  );

  useEffect(() => {
    startTimeRef.current = Date.now();
    setErrors(0);
    setLocked(false);
    setBadId(null);
    setGoodId(null);
    onCompanionMood('idle');
    onPromptChange(round.promptText);
    audioEngine.setLastPrompt([{ text: round.promptText }]);
    audioEngine.playSequence([{ text: round.promptText }]);
  }, [round, roundNumber]);

  const judge = (ok: boolean, id: string) => {
    if (locked) return;
    if (ok) {
      setLocked(true);
      setGoodId(id);
      onCompanionMood('happy');
      audioEngine.playSfx('ding');
      onAttemptLog(true, `logic_${round.kind}`, undefined, false);
      const praise = pickMotivationalPhrase('acierto', true);
      audioEngine.playSequence([{ clipFile: praise.clipFile, text: praise.text }]).then(() => {
        setTimeout(() => {
          onRoundComplete({
            itemId: `logic_${round.kind}`,
            firstTry: errors === 0,
            assisted: false,
            responseMs: Date.now() - startTimeRef.current,
          });
        }, 360);
      });
    } else {
      setErrors((e) => e + 1);
      setBadId(id);
      onCompanionMood('encourage');
      audioEngine.playSfx('wrong');
      onAttemptLog(false, `logic_${round.kind}`, id, false);
      const errP = pickMotivationalPhrase('error', true);
      audioEngine.playSequence([{ clipFile: errP.clipFile, text: errP.text }]);
      setTimeout(() => setBadId(null), 500);
    }
  };

  if (round.kind === 'compare') {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {(['left', 'right'] as const).map((side) => {
          const count = side === 'left' ? round.leftCount! : round.rightCount!;
          const isGood = goodId === side;
          const isBad = badId === side;
          return (
            <button
              key={side}
              type="button"
              onClick={() => judge(side === round.correctSide, side)}
              aria-label={`Grupo con ${count} objetos`}
              className={`lea-card lea-btn-tactile flex min-h-48 flex-col items-center justify-center gap-3 p-6 ${
                isGood
                  ? 'bg-emerald-100 ring-4 ring-emerald-400'
                  : isBad
                    ? 'animate-lea-shake bg-rose-50'
                    : ''
              }`}
            >
              <div className="flex flex-wrap justify-center gap-2">
                {Array.from({ length: count }, (_, i) => (
                  <WorldObjectArt key={i} kind={round.compareObj!} size={48} />
                ))}
              </div>
              <span className="text-2xl font-bold text-slate-700 tabular-nums">{count}</span>
            </button>
          );
        })}
      </div>
    );
  }

  if (round.kind === 'pattern') {
    return (
      <div className="lea-card flex flex-col items-center gap-6 p-6">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {round.sequence!.map((obj, idx) => (
            <div key={idx} className="flex h-20 w-20 items-center justify-center rounded-2xl bg-sky-50 p-2 shadow-inner">
              <WorldObjectArt kind={obj} size={56} />
            </div>
          ))}
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-dashed border-amber-400 bg-amber-50 text-3xl font-bold text-amber-600">
            ?
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {round.patternOptions!.map((obj) => {
            const isGood = goodId === obj;
            const isBad = badId === obj;
            return (
              <button
                key={obj}
                type="button"
                onClick={() => judge(obj === round.correctObj, obj)}
                aria-label={`Elegir ${obj}`}
                className={`lea-btn-tactile flex h-24 w-24 items-center justify-center rounded-3xl p-3 ${
                  isGood
                    ? 'bg-emerald-500 ring-4 ring-emerald-300'
                    : isBad
                      ? 'animate-lea-shake bg-rose-100'
                      : 'bg-white ring-2 ring-sky-100'
                }`}
              >
                <WorldObjectArt kind={obj} size={62} />
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="lea-card flex flex-wrap items-center justify-center gap-4 p-6">
      {round.oddItems!.map((item) => {
        const isGood = goodId === item.id;
        const isBad = badId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => judge(item.isOdd, item.id)}
            aria-label={`Figura ${item.id}`}
            className={`lea-btn-tactile flex h-24 w-24 items-center justify-center rounded-3xl p-3 sm:h-28 sm:w-28 ${
              isGood
                ? 'bg-emerald-500 ring-4 ring-emerald-300'
                : isBad
                  ? 'animate-lea-shake bg-rose-100'
                  : 'bg-white ring-2 ring-sky-100'
            }`}
          >
            <WorldObjectArt kind={item.obj} size={66} />
          </button>
        );
      })}
    </div>
  );
};

/* ==================== CUENTOS INTERACTIVOS DECODIFICABLES ==================== */

interface StoryProps {
  storyId: string;
  onPromptChange: (text: string) => void;
  onCompanionMood: (mood: 'idle' | 'happy' | 'thinking' | 'encourage') => void;
  onStoryComplete: (stars: 1 | 2 | 3) => void;
}

export const InteractiveStoryGame: React.FC<StoryProps> = ({
  storyId,
  onPromptChange,
  onCompanionMood,
  onStoryComplete,
}) => {
  const story: InteractiveStory =
    INTERACTIVE_STORIES.find((s) => s.id === storyId) ?? INTERACTIVE_STORIES[0];

  const [pageIdx, setPageIdx] = useState(0);
  const [activeWordIdx, setActiveWordIdx] = useState<number | null>(null);
  const [choiceFeedback, setChoiceFeedback] = useState<string | null>(null);
  const [questionDone, setQuestionDone] = useState(false);

  const page = story.pages[pageIdx];

  useEffect(() => {
    setPageIdx(0);
    setChoiceFeedback(null);
    setQuestionDone(false);
  }, [storyId]);

  useEffect(() => {
    setActiveWordIdx(null);
    setChoiceFeedback(null);
    setQuestionDone(false);
    onCompanionMood('idle');
    onPromptChange(story.title);
    audioEngine.setLastPrompt([{ text: page.fullText }]);
    audioEngine.playSequence([{ text: page.fullText }]);
  }, [pageIdx, story]);

  const readPage = (slow: boolean) => {
    audioEngine.playSequence([{ text: page.fullText }], slow ? 0.74 : 0.94);
  };

  const handleWordTap = (word: string, idx: number) => {
    setActiveWordIdx(idx);
    const clean = word.replace(/[.,¡!¿?]/g, '');
    audioEngine.playSfx('pop');
    audioEngine.playImmediateClip({ text: clean });
    setTimeout(() => setActiveWordIdx(null), 650);
  };

  return (
    <div className="lea-card flex flex-col items-center gap-5 p-5 sm:p-8">
      {/* Illustrated Scene */}
      <div className="flex w-full items-center justify-center gap-6 rounded-3xl bg-gradient-to-b from-sky-50 to-amber-50/70 px-4 py-7">
        {page.artKeys.map((art, i) => (
          <EduIllustration
            key={`${art}_${i}`}
            artKey={art}
            size={84}
            className="animate-lea-float"
          />
        ))}
      </div>

      {/* Tappable Decodable Words */}
      <div className="flex flex-wrap items-center justify-center gap-2 text-center">
        {page.words.map((w, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleWordTap(w, idx)}
            className={`rounded-2xl px-3.5 py-2 text-2xl font-bold transition-all sm:text-3xl ${
              activeWordIdx === idx
                ? 'scale-110 bg-amber-300 text-amber-950 shadow'
                : 'bg-white text-slate-800 hover:bg-sky-50'
            }`}
          >
            {w}
          </button>
        ))}
      </div>

      {/* Normal & Slow Read Controls */}
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => readPage(false)}
          className="lea-btn-tactile flex min-h-12 items-center gap-2 rounded-2xl bg-sky-500 px-5 py-2 text-base font-bold text-white"
        >
          <Volume2 className="h-5 w-5" />
          Escuchar
        </button>
        <button
          type="button"
          onClick={() => readPage(true)}
          className="lea-btn-tactile flex min-h-12 items-center gap-2 rounded-2xl bg-teal-500 px-5 py-2 text-base font-bold text-white"
        >
          <Turtle className="h-5 w-5" />
          Despacito
        </button>
      </div>

      {/* Interactive Branching Choice */}
      {page.choice && !choiceFeedback && (
        <div className="w-full rounded-3xl bg-purple-50 p-4 text-center">
          <p className="mb-3 text-lg font-bold text-purple-900">{page.choice.prompt}</p>
          <div className="flex flex-wrap justify-center gap-3">
            {page.choice.options.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => {
                  setChoiceFeedback(opt.spokenFeedback);
                  onCompanionMood('happy');
                  audioEngine.playSfx('sparkle');
                  audioEngine.playSequence([{ text: opt.spokenFeedback }]).then(() => {
                    setTimeout(() => setPageIdx(opt.nextPageIndex), 700);
                  });
                }}
                className="lea-btn-tactile flex items-center gap-3 rounded-2xl bg-white px-5 py-3 text-lg font-bold text-slate-800"
              >
                <EduIllustration artKey={opt.artKey} size={42} />
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {choiceFeedback && (
        <div className="animate-lea-pop rounded-2xl bg-emerald-50 px-5 py-3 text-lg font-bold text-emerald-800">
          {choiceFeedback}
        </div>
      )}

      {/* Illustrated Comprehension Question */}
      {page.question && (
        <div className="w-full rounded-3xl bg-amber-50 p-4 text-center">
          <p className="mb-3 text-lg font-bold text-amber-950">{page.question.prompt}</p>
          <div className="flex flex-wrap justify-center gap-3">
            {page.question.options.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => {
                  if (opt.correct) {
                    setQuestionDone(true);
                    onCompanionMood('happy');
                    audioEngine.playSfx('ding');
                    const winP = pickMotivationalPhrase('finNivel', true);
                    audioEngine.playSequence([{ clipFile: winP.clipFile, text: winP.text }]).then(() => {
                      setTimeout(() => onStoryComplete(3), 550);
                    });
                  } else {
                    onCompanionMood('encourage');
                    audioEngine.playSfx('wrong');
                    audioEngine.playSequence([{ text: 'Escuchemos el cuento otra vez para descubrirlo.' }]);
                  }
                }}
                className={`lea-btn-tactile flex items-center gap-2.5 rounded-2xl px-5 py-3 text-lg font-bold ${
                  questionDone && opt.correct
                    ? 'bg-emerald-500 text-white'
                    : 'bg-white text-slate-800'
                }`}
              >
                <EduIllustration artKey={opt.artKey} size={40} />
                {opt.label}
                {questionDone && opt.correct && <CheckCircle2 className="h-5 w-5" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Next page button when page has no choice/question */}
      {!page.choice && !page.question && pageIdx < story.pages.length - 1 && (
        <button
          type="button"
          onClick={() => {
            audioEngine.playSfx('pop');
            setPageIdx((i) => i + 1);
          }}
          className="lea-btn-tactile flex min-h-14 items-center gap-2 rounded-2xl bg-emerald-500 px-7 py-3 text-xl font-bold text-white"
        >
          Siguiente página
          <ArrowRight className="h-6 w-6" />
        </button>
      )}
    </div>
  );
};
