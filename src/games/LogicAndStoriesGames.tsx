import { DEFAULT_AIDS,visualHint,canRequestAid,extraAudio } from '../engine/learningAids';
import type { LearningAids } from '../types/lea';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Gauge, Volume2 } from 'lucide-react';
import { ILLUSTRATION_CATALOG } from '../art/illustrationCatalog';
import { EduIllustration } from '../art/EduIllustration';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { WORLDS } from '../data/worlds';
import { INTERACTIVE_STORIES, InteractiveStory, STORY_READING_INFO } from '../data/stories';
import { pickMotivationalPhrase } from '../data/phrases';
import { audioEngine } from '../audio/audioEngine';
import { emitEffectFromEvent } from '../engine/effectsBus';
import { generateLogicRound, LogicRound, LogicSessionHistory, shuffle } from '../engine/exerciseGenerator';
import { getDynamicObjectSize, useViewportFit } from '../hooks/useViewportFit';
import { computeBalancedSquareGrid } from '../engine/boardLayout';
import { CompanionMood, ConcreteDifficulty, LogicKind, WorldId } from '../types/lea';
import { RoundOutcome } from './NumbersAndMathGames';

/* ===================== LÓGICA Y COGNICIÓN (ALL 11 MECHANICS, LIVING WORLD) ===================== */

interface LogicProps {
  worldId: WorldId;
  roundNumber: number;
  difficulty: ConcreteDifficulty;
  logicKindOverride?: LogicKind;
  hintSignal?: number;
  learningAids?:LearningAids;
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

const ShapeSvg: React.FC<{
  shape: 'circle' | 'square' | 'triangle' | 'star' | 'diamond' | 'hexagon';
  size?: number;
}> = ({ shape, size = 54 }) => {
  switch (shape) {
    case 'circle':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <circle cx="32" cy="32" r="24" fill="#38bdf8" stroke="#0284c7" strokeWidth="4" />
        </svg>
      );
    case 'square':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <rect x="10" y="10" width="44" height="44" rx="6" fill="#f472b6" stroke="#db2777" strokeWidth="4" />
        </svg>
      );
    case 'triangle':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <polygon points="32,8 56,54 8,54" fill="#4ade80" stroke="#16a34a" strokeWidth="4" strokeLinejoin="round" />
        </svg>
      );
    case 'star':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <polygon
            points="32,6 39,23 58,25 44,37 48,56 32,46 16,56 20,37 6,25 25,23"
            fill="#facc15"
            stroke="#ca8a04"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'diamond':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <polygon points="32,6 56,32 32,58 8,32" fill="#a78bfa" stroke="#7c3aed" strokeWidth="4" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
          <polygon
            points="32,6 54,19 54,45 32,58 10,45 10,19"
            fill="#fb923c"
            stroke="#ea580c"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};


type PuzzleTap = (id:string,e:React.MouseEvent<HTMLButtonElement>)=>void;
function seededLogic(seed:string){
 let s=2166136261;for(const ch of seed)s=Math.imul(s^ch.charCodeAt(0),16777619);
 return ()=>{s=(Math.imul(s,1664525)+1013904223)|0;return (s>>>0)/4294967296};
}
// Perfect maze: randomized depth-first carving produces connected cells and no cycles.
function buildMaze(rows:number,cols:number,seed:string){
 const rng=seededLogic(seed),walls=Array.from({length:rows*cols},()=>[true,true,true,true]),seen=new Set([0]),stack=[0];
 const neighbor=(id:number,d:number)=>{const y=Math.floor(id/cols),x=id%cols;const ny=y+[-1,0,1,0][d],nx=x+[0,1,0,-1][d];return ny>=0&&ny<rows&&nx>=0&&nx<cols?ny*cols+nx:-1};
 while(stack.length){const id=stack[stack.length-1],opts=[0,1,2,3].filter(d=>neighbor(id,d)>=0&&!seen.has(neighbor(id,d)));if(!opts.length){stack.pop();continue}const d=opts[Math.floor(rng()*opts.length)],n=neighbor(id,d);walls[id][d]=false;walls[n][(d+2)%4]=false;seen.add(n);stack.push(n)}
 const links=(id:number)=>[0,1,2,3].filter(d=>!walls[id][d]).map(d=>neighbor(id,d));
 const route=(start:number)=>{const todo=[[start]],visited=new Set([start]);while(todo.length){const p=todo.shift()!,last=p[p.length-1];if(last===rows*cols-1)return p;for(const n of links(last))if(!visited.has(n)){visited.add(n);todo.push([...p,n])}}return []};
 return {walls,links,route};
}
function RealMaze({seed,difficulty,goalArt,showHint,locked,complete}:{seed:string;difficulty:ConcreteDifficulty;goalArt:string;showHint:boolean;locked:boolean;complete:PuzzleTap}){
 const rows=difficulty<=2?4:difficulty===3?5:6,cols=rows+2;
 const maze=useMemo(()=>buildMaze(rows,cols,seed),[rows,cols,seed]);
 const [trail,setTrail]=useState([0]);const [message,setMessage]=useState('Arrastra el dedo por el camino hasta el tesoro.');
 const trailRef=useRef([0]),boardRef=useRef<HTMLDivElement>(null),pointer=useRef<number|null>(null),lastPoint=useRef<{x:number;y:number}|null>(null),finished=useRef(false);
 const current=trail[trail.length-1],goal=rows*cols-1,hint=maze.route(current)[1];
 const advance=(id:number,e:React.MouseEvent<HTMLButtonElement>|React.PointerEvent<HTMLDivElement>)=>{
  if(locked||finished.current)return false;
  const oldTrail=trailRef.current,from=oldTrail[oldTrail.length-1];if(id===from)return true;
  if(!maze.links(from).includes(id)){setMessage('Busca una salida sin cruzar las paredes.');return false;}
  const old=oldTrail.indexOf(id),next=old>=0?oldTrail.slice(0,old+1):[...oldTrail,id];trailRef.current=next;setTrail(next);setMessage('¡Sigue el camino!');
  if(id===goal){finished.current=true;setMessage('¡Encontraste el tesoro!');complete('maze_goal',e as unknown as React.MouseEvent<HTMLButtonElement>);}
  return true;
 };
 const cellAt=(x:number,y:number)=>{const b=boardRef.current?.getBoundingClientRect();if(!b||x<b.left||x>=b.right||y<b.top||y>=b.bottom)return -1;return Math.min(rows-1,Math.floor((y-b.top)/b.height*rows))*cols+Math.min(cols-1,Math.floor((x-b.left)/b.width*cols))};
 const center=(id:number)=>{const b=boardRef.current!.getBoundingClientRect();return {x:b.left+(id%cols+.5)*b.width/cols,y:b.top+(Math.floor(id/cols)+.5)*b.height/rows}};
 const down=(e:React.PointerEvent<HTMLDivElement>)=>{if(locked||finished.current||pointer.current!==null||(e.pointerType==='mouse'&&e.button!==0))return;const id=cellAt(e.clientX,e.clientY),from=trailRef.current.at(-1)!;if(id<0||id!==from&&!maze.links(from).includes(id))return;e.preventDefault();pointer.current=e.pointerId;try{e.currentTarget.setPointerCapture(e.pointerId)}catch{};if(id!==from)advance(id,e);lastPoint.current={x:e.clientX,y:e.clientY}};
 const move=(e:React.PointerEvent<HTMLDivElement>)=>{if(pointer.current!==e.pointerId||!lastPoint.current||finished.current)return;const b=boardRef.current!.getBoundingClientRect(),step=Math.max(2,Math.min(b.width/cols,b.height/rows)/5);const samples=e.nativeEvent.getCoalescedEvents?.()??[];for(const p of (samples.length?samples:[e.nativeEvent])){const a:{x:number;y:number}=lastPoint.current!,dx:number=p.clientX-a.x,dy:number=p.clientY-a.y,n:number=Math.max(1,Math.ceil(Math.hypot(dx,dy)/step));for(let i=1;i<=n;i++){const x:number=a.x+dx*i/n,y:number=a.y+dy*i/n,id:number=cellAt(x,y);if(id<0||!advance(id,e)){lastPoint.current=center(trailRef.current.at(-1)!);return;}lastPoint.current={x,y};if(finished.current)return;}}};
 const stop=(e:React.PointerEvent<HTMLDivElement>)=>{if(pointer.current===e.pointerId){pointer.current=null;lastPoint.current=null;}};
 const points=trail.map(id=>(id%cols+.5)+','+(Math.floor(id/cols)+.5)).join(' ');
 return <div className="lea-real-maze" data-game-stage="logica" data-logic-kind="maze" data-logic-layout="maze"><div className="lea-maze-status"><span>Guía al explorador hasta el tesoro</span><span role="status">{message}</span></div><div ref={boardRef} className="lea-maze-board" onPointerDown={down} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop} style={{gridTemplateColumns:'repeat('+cols+',minmax(0,1fr))',gridTemplateRows:'repeat('+rows+',minmax(0,1fr))',aspectRatio:cols+'/'+rows}}>{maze.walls.map((wall,id)=><button key={id} type="button" aria-label={'Casilla '+(Math.floor(id/cols)+1)+', '+(id%cols+1)+(id===goal?', tesoro':'')} data-maze-cell={id} data-maze-current={current===id} data-maze-open={maze.links(id).join(',')} onClick={e=>{if(e.detail===0)advance(id,e)}} style={{borderTopColor:wall[0]?'#769581':'transparent',borderRightColor:wall[1]?'#769581':'transparent',borderBottomColor:wall[2]?'#769581':'transparent',borderLeftColor:wall[3]?'#769581':'transparent',background:trail.includes(id)?'#f4df9f':showHint&&id===hint?'#c9e6bc':'#fff8e9'}}>{current===id?<span className="lea-maze-player" aria-hidden="true">🐾</span>:id===goal?<EduIllustration artKey={goalArt} size={38}/>:null}</button>)}<svg className="lea-maze-trail" viewBox={'0 0 '+cols+' '+rows} preserveAspectRatio="none" aria-hidden="true"><polyline points={points} fill="none" stroke="#b79955" strokeWidth=".16" strokeLinecap="round" strokeLinejoin="round" opacity=".9"/></svg></div></div>;
}
const DIFF_REGIONS=[{x:19,y:30,label:'árbol'},{x:54,y:39,label:'casa'},{x:78,y:18,label:'cielo'},{x:77,y:72,label:'estanque'},{x:23,y:76,label:'flores'},{x:49,y:83,label:'camino'}];
function DifferenceScene({changes,variant,second}:{changes:Set<number>;variant:number;second:boolean}){
 const changed=(i:number)=>second&&changes.has(i);
 const sky=['#d9e9ef','#e5dcef','#f6e2ce'][variant%3],land=['#b7d4a8','#b5ccba','#d3d7a0'][variant%3];
 return <svg viewBox="0 0 320 205" aria-hidden="true" className="lea-diff-art"><rect width="320" height="205" fill={sky}/><path d="M0 97Q52 61 110 98T222 87T320 97V205H0Z" fill="#c9d9c0"/><path d="M0 119Q85 96 165 120T320 116V205H0Z" fill={land}/>
 <circle cx="251" cy="32" r={changed(2)?13:20} fill="#f1cb81"/><path d="M16 23Q25 12 39 19Q52 7 68 21Q84 17 92 29Q82 37 18 33Z" fill="#fff8e7"/>
 <path d="M52 112L57 58H70L76 112Z" fill="#b58b69"/><path d="M25 66Q9 40 32 30Q38 9 60 22Q83 9 96 31Q119 47 99 70Q78 92 51 76Q31 87 25 66Z" fill="#7da992"/>{(changed(0)?[47,79]:[47,79,65]).map((x,i)=><circle key={x} cx={x} cy={43+i*9} r="5" fill="#dd8f85"/>)}
 <path d="M132 77H211V128H132Z" fill="#f5ddbd" stroke="#bc9c87" strokeWidth="2"/><path d="M120 79L170 39 221 79Z" fill={changed(1)?'#84aeb3':'#c29baf'} stroke="#9d8799" strokeWidth="2"/><rect x="163" y="98" width="18" height="30" rx="4" fill="#a78a79"/><rect x="140" y="85" width="15" height="15" rx="2" fill="#c1dbe5"/><rect x="190" y="85" width="15" height="15" rx="2" fill="#c1dbe5"/>
 <path d="M168 128Q165 146 151 162Q135 182 129 205H182Q174 178 181 160Q182 143 177 128Z" fill="#e9ceae"/>
 <ellipse cx="246" cy="151" rx="54" ry="29" fill="#9fcdd5"/><path d="M205 150Q232 157 261 150M239 167Q259 172 279 163" fill="none" stroke="#d9eff0" strokeWidth="2" strokeLinecap="round"/><g transform={'translate('+(changed(3)?264:235)+' 143)'}><ellipse rx="12" ry="7" fill="#eac67b"/><circle cx="8" cy="-8" r="6" fill="#eac67b"/><path d="M14-8L22-5 14-3Z" fill="#d79970"/><circle cx="10" cy="-9" r="1.3" fill="#63585c"/></g>
 {[44,71,92].map((x,i)=><g key={x} transform={'translate('+x+' '+(157+i%2*13)+')'}><path d="M0 10V-8M0 4L-7-1" stroke="#719c79" strokeWidth="3" strokeLinecap="round"/>{[0,1,2,3,4].map(p=><ellipse key={p} cx="0" cy="-6" rx="4.6" ry="7" transform={'rotate('+p*72+' 0 -6)'} fill={changed(4)?'#b0a4d5':'#e4a4ae'}/>)}<circle cy="-6" r="3.5" fill="#f2d58a"/></g>)}
 <g transform="translate(150 176)"><ellipse rx="16" ry="4" fill="#c3b89e" opacity=".5"/><path d="M-9 1V-7H9V1Z" fill="#ac9884"/><path d="M-16-7Q-16-20 0-20Q16-20 16-7Z" fill={changed(5)?'#a8bddb':'#da9c83'}/><circle cx="-6" cy="-12" r="2" fill="#fff0d8"/><circle cx="5" cy="-15" r="2.5" fill="#fff0d8"/></g></svg>;
}
function RealDifferences({seed,difficulty,locked,showHint,complete,fail}:{seed:string;difficulty:ConcreteDifficulty;locked:boolean;showHint:boolean;complete:PuzzleTap;fail:PuzzleTap}){
 const count=difficulty<=2?2:difficulty<=3?3:4;const rng=useMemo(()=>seededLogic(seed),[seed]);const puzzle=useMemo(()=>({variant:Math.floor(rng()*3),changes:new Set(shuffle([0,1,2,3,4,5],rng).slice(0,count))}),[rng,count]);const [found,setFound]=useState<number[]>([]);
 const select=(idx:number,e:React.MouseEvent<HTMLButtonElement>)=>{if(locked||found.includes(idx))return;if(!puzzle.changes.has(idx)){fail('difference_'+idx,e);return}const next=[...found,idx];setFound(next);audioEngine.playSfx('pop');if(next.length===count)complete('differences_complete',e)};
 const hint=[...puzzle.changes].find(i=>!found.includes(i));
 return <div className="lea-real-differences" data-game-stage="logica" data-logic-kind="differences" data-logic-layout="differences"><div className="lea-diff-count" role="status">Encuentra {count} diferencias · {found.length}/{count}</div><div className="lea-diff-pair">{[false,true].map(second=><div className="lea-diff-scene" key={String(second)} aria-label={second?'Segunda escena':'Primera escena'}><DifferenceScene changes={puzzle.changes} variant={puzzle.variant} second={second}/>{DIFF_REGIONS.map((r,i)=><button key={i} type="button" aria-label={'Comparar '+r.label} data-difference-region={i} data-found={found.includes(i)} data-hint={showHint&&hint===i} onClick={e=>select(i,e)} style={{left:r.x+'%',top:r.y+'%'}}>{found.includes(i)?'✓':''}</button>)}</div>)}</div></div>;
}

export const LogicGame: React.FC<LogicProps> = ({
  worldId,
  roundNumber,
  difficulty,
  logicKindOverride,
  hintSignal = 0,
  learningAids=DEFAULT_AIDS,
  onPromptChange,
  onCompanionMood,
  onRoundComplete,
  onAttemptLog,
}) => {
  const world = WORLDS[worldId];
  const fit = useViewportFit();
  const startTimeRef = useRef(Date.now());
  const roundCacheRef = useRef<Map<number, LogicRound>>(new Map());
  const sessionHistoryRef = useRef<LogicSessionHistory>({
    oddKeys: [],
    mainKeys: [],
    oddTraits: [],
    lastOddIndex: null,
  });

  const [errors, setErrors] = useState(0);
  const [assisted, setAssisted] = useState(false);
  const [locked, setLocked] = useState(false);
  const [goodId, setGoodId] = useState<string | null>(null);
  const [badId, setBadId] = useState<string | null>(null);
  // Multi-tap state for `sequence` (ascending order)
  const [pickedSeqIds, setPickedSeqIds] = useState<string[]>([]);
  const [oddEl, setOddEl] = useState<HTMLDivElement | null>(null);
  const oddRef = useCallback((node: HTMLDivElement | null) => setOddEl(node), []);
  const [oddSize, setOddSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });

  useEffect(() => {
    if (!oddEl) return;
    const measure = () => {
      const r = oddEl.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        setOddSize((prev) =>
          Math.abs(prev.w - Math.round(r.width)) > 1 || Math.abs(prev.h - Math.round(r.height)) > 1
            ? { w: Math.round(r.width), h: Math.round(r.height) }
            : prev,
        );
      }
    };
    measure();
    const obs = new ResizeObserver(measure);
    obs.observe(oddEl);
    return () => obs.disconnect();
  }, [oddEl]);

  if (roundNumber === 1 && roundCacheRef.current.size > 1) {
    roundCacheRef.current.clear();
    sessionHistoryRef.current = { oddKeys: [], mainKeys: [], oddTraits: [], lastOddIndex: null };
  }

  let round = roundCacheRef.current.get(roundNumber);
  if (!round) {
    round = generateLogicRound(
      difficulty,
      world.objects,
      logicKindOverride,
      Math.random,
      roundNumber,
      sessionHistoryRef.current,
    );
    roundCacheRef.current.set(roundNumber, round);
  }

  useEffect(() => {
    startTimeRef.current = Date.now();
    setErrors(0);
    setAssisted(false);
    setLocked(false);
    setGoodId(null);
    setBadId(null);
    setPickedSeqIds([]);
    onCompanionMood('idle');
    onPromptChange(round!.promptText);
    const items = [{ text: round!.promptText }];
    audioEngine.setLastPrompt(items);
    audioEngine.playSequence(items);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roundNumber, worldId, logicKindOverride]);

  useEffect(() => {
    if (hintSignal > 0 && canRequestAid(learningAids)) {
      setAssisted(true);
      onCompanionMood('encourage');
      if(learningAids.audio!=='independent')audioEngine.playSequence([{ text: learningAids.visual==='minimal'?round!.promptText:'Mira con calma la opción que brilla de color dorado.' }]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hintSignal]);

  const showHint = visualHint(learningAids,errors,assisted);

  const completeRound = (id: string, e: React.MouseEvent<HTMLButtonElement>) => {
    const wasFirstTry = errors === 0;
    const wasAssisted = assisted || showHint;
    setLocked(true);
    setGoodId(id);
    onCompanionMood('celebrate');
    audioEngine.playSfx('ding');
    emitEffectFromEvent(e, 'celebrate', world.particleType);
    onAttemptLog(true, round!.itemId, wasFirstTry && !wasAssisted, undefined, wasAssisted);
    const p = pickMotivationalPhrase('acierto', true);
    audioEngine.playFeedbackSequence([{ clipFile: p.clipFile, text: p.text }]).then(() => {
      window.setTimeout(() => {
        onRoundComplete({
          itemId: round!.itemId,
          firstTry: wasFirstTry && !wasAssisted,
          assisted: wasAssisted,
          responseMs: Date.now() - startTimeRef.current,
        });
      }, 280);
    });
  };

  const failAttempt = (id: string, e: React.MouseEvent<HTMLButtonElement>) => {
    setErrors((prev) => prev + 1);
    setBadId(id);
    onCompanionMood('encourage');
    audioEngine.playSfx('wrong');
    emitEffectFromEvent(e, 'encourage', world.particleType);
    onAttemptLog(false, round!.itemId, false, id, false);
    const p = pickMotivationalPhrase('error', true);
    audioEngine.playSequence([{ clipFile: p.clipFile, text: p.text },...(extraAudio(learningAids,errors+1)?[{text:round!.promptText}]:[])]);
    window.setTimeout(() => setBadId(null), 460);
  };

  const judge = (id: string, isCorrect: boolean, e: React.MouseEvent<HTMLButtonElement>) => {
    if (locked) return;
    if (isCorrect) completeRound(id, e);
    else failAttempt(id, e);
  };

  /* 1. COMPARE */
  if (round.kind === 'compare' && round.leftGroup && round.middleGroup && round.rightGroup) {
    const maxCount = Math.max(round.leftGroup.count,round.middleGroup.count,round.rightGroup.count);
    const objSz = Math.min(fit.isLandscape?58:Math.max(24,(fit.width-66)/9),getDynamicObjectSize(fit,maxCount));
    return (
      <div
        className="lea-open-stage grid min-h-0 flex-1 grid-cols-3 items-center gap-2 overflow-hidden px-1 py-1 sm:gap-4 sm:px-3"
        data-game-stage="logica" data-logic-layout="compare"
        data-logic-kind="compare"
      >
        {[
          { id: 'left', group: round.leftGroup, win: round.correctSide === 'left' },
          { id: 'middle', group: round.middleGroup, win: round.correctSide === 'middle' },
          { id: 'right', group: round.rightGroup, win: round.correctSide === 'right' },
        ].map((g) => (
          <button
            key={g.id}
            type="button"
            data-answer-option={g.id}
            onClick={(e) => judge(g.id, g.win, e)}
            className={`lea-tile-3d flex h-full max-h-64 min-h-0 min-w-0 flex-wrap content-center items-center justify-center gap-1 rounded-3xl p-1.5 sm:p-3 ${
              goodId === g.id
                ? 'bg-emerald-400/95 ring-4 ring-emerald-200'
                : badId === g.id
                  ? 'animate-lea-shake bg-rose-100'
                  : showHint && g.win
                    ? 'animate-lea-hint bg-amber-100 ring-4 ring-amber-400'
                    : 'bg-white/88'
            }`}
          >
            {Array.from({ length: g.group.count }, (_, idx) => (
              <WorldObjectArt key={idx} kind={g.group.kind} size={objSz} />
            ))}
          </button>
        ))}
      </div>
    );
  }

  /* 2. PATTERN */
  if (round.kind === 'pattern' && round.sequence && round.patternOptions) {
    const seqSize = fit.isUltraCompactHeight ? 34 : fit.isCompactHeight ? 42 : 52;
    return (
      <div
        className={`lea-open-stage flex min-h-0 flex-1 overflow-hidden px-1 py-1 sm:px-3 ${
          fit.useTwoColumn
            ? 'flex-row items-center justify-around gap-3'
            : 'flex-col items-center justify-center gap-4'
        }`}
        data-game-stage="logica" data-logic-layout="pattern"
        data-logic-kind="pattern"
      >
        <div className="lea-podium flex flex-wrap items-center justify-center gap-2 rounded-3xl p-3 sm:p-4">
          {round.sequence.map((obj, idx) => (
            <div key={idx} className="rounded-2xl bg-white/95 p-1.5 shadow">
              <WorldObjectArt kind={obj} size={seqSize} />
            </div>
          ))}
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-dashed border-amber-400 bg-white/90 text-2xl font-extrabold text-amber-600 sm:h-16 sm:w-16">
            ?
          </div>
        </div>

        <div className="lea-dock-tray flex flex-wrap items-center justify-center gap-3 rounded-3xl p-2.5 sm:p-3">
          {round.patternOptions.map((obj) => {
            const isWin = obj === round.correctObject;
            return (
              <button
                key={obj}
                type="button"
                data-answer-option={obj}
                onClick={(e) => judge(obj, isWin, e)}
                className={`lea-tile-3d flex h-18 w-18 items-center justify-center rounded-3xl sm:h-24 sm:w-24 ${
                  goodId === obj
                    ? 'bg-emerald-500'
                    : badId === obj
                      ? 'animate-lea-shake bg-rose-100'
                      : showHint && isWin
                        ? 'animate-lea-hint bg-amber-100 ring-4 ring-amber-400'
                        : 'bg-white'
                }`}
              >
                <WorldObjectArt kind={obj} size={fit.isUltraCompactHeight ? 42 : 56} />
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* 3. ODD ONE OUT */
  if (round.kind === 'oddOne' && round.oddItems) {
    const count = round.oddItems.length;
    const sq = computeBalancedSquareGrid(
      count,
      oddSize.w > 0 ? oddSize.w : Math.min(fit.width - 32, 760),
      oddSize.h > 0 ? oddSize.h : Math.max(120, fit.height - 150),
      156,
    );
    const artSize = Math.max(32, Math.round(sq.tileSize * 0.62));
    return (
      <div
        ref={oddRef}
        className="lea-open-stage lea-odd-one-stage flex min-h-0 flex-1 items-center justify-center overflow-hidden p-2"
        data-game-stage="logica" data-logic-layout="oddOne"
        data-logic-kind="oddOne"
      >
        <div
          className="lea-odd-one-grid grid"
          style={{
            gridTemplateColumns: `repeat(${sq.cols}, ${sq.tileSize}px)`,
            gridTemplateRows: `repeat(${sq.rows}, ${sq.tileSize}px)`,
            gap: `${sq.gap}px`,
          }}
        >
          {round.oddItems.map((it) => {
            const tileArtSize =
              it.variant === 'large'
                ? Math.max(38, Math.round(sq.tileSize * 0.78))
                : it.variant === 'small'
                  ? Math.max(22, Math.round(sq.tileSize * 0.36))
                  : artSize;
            const useTint =
              Boolean(it.tintBg) && goodId !== it.id && badId !== it.id && !(showHint && it.isOdd);
            return (
              <button
                key={it.id}
                type="button"
                data-answer-option={it.id}
                data-odd-trait={it.oddTrait}
                data-odd-variant={it.variant}
                onClick={(e) => judge(it.id, it.isOdd, e)}
                style={
                  useTint
                    ? {
                        backgroundColor: it.tintBg,
                        borderColor: it.tintBorder,
                        borderWidth: '3px',
                        borderStyle: 'solid',
                      }
                    : undefined
                }
                className={`lea-tile-3d lea-odd-one-tile flex items-center justify-center rounded-3xl ${
                  goodId === it.id
                    ? 'bg-emerald-500 ring-4 ring-emerald-200'
                    : badId === it.id
                      ? 'animate-lea-shake bg-rose-100'
                      : showHint && it.isOdd
                        ? 'animate-lea-hint bg-amber-100 ring-4 ring-amber-400'
                        : useTint
                          ? ''
                          : 'bg-white/95'
                }`}
              >
                <span
                  className="inline-flex items-center justify-center"
                  style={it.variant === 'flipped' ? { transform: 'scaleX(-1)' } : undefined}
                >
                  {it.artKey ? (
                    <EduIllustration artKey={it.artKey} size={tileArtSize} />
                  ) : (
                    <WorldObjectArt kind={it.kind} size={tileArtSize} />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* 4. SEQUENCE (SMALLEST TO LARGEST) */
  if (round.kind === 'sequence' && round.orderItems) {
    const nextExpected = [...round.orderItems].sort((a,b)=>a.value-b.value)[pickedSeqIds.length]?.value;
    const objSz = fit.isUltraCompactHeight ? 24 : 32;
    return (
      <div
        className="lea-open-stage flex min-h-0 flex-1 flex-col items-center justify-center gap-3 overflow-hidden px-1"
        data-game-stage="logica" data-logic-layout="sequence"
        data-logic-kind="sequence"
      >
        <div className="lea-podium rounded-full px-4 py-1 text-xs font-extrabold text-slate-800 sm:text-sm">
          Toca en orden: {pickedSeqIds.length} / {round.orderItems.length}
        </div>
        <div className="lea-order-grid grid w-full max-w-2xl grid-cols-2 gap-2.5 sm:grid-cols-4">
          {round.orderItems.map((it) => {
            const done = pickedSeqIds.includes(it.id);
            const isNext = it.value === nextExpected;
            return (
              <button
                key={it.id}
                type="button"
                disabled={done}
                data-answer-option={it.id}
                onClick={(e) => {
                  if (locked || done) return;
                  if (isNext) {
                    const nextPicked = [...pickedSeqIds, it.id];
                    setPickedSeqIds(nextPicked);
                    audioEngine.playSfx('pop');
                    emitEffectFromEvent(e, 'tap', world.particleType, { label: String(it.value) });
                    if (nextPicked.length === round!.orderItems!.length) {
                      completeRound(it.id, e);
                    }
                  } else {
                    failAttempt(it.id, e);
                  }
                }}
                className={`lea-tile-3d flex min-h-26 flex-wrap content-center items-center justify-center gap-1 rounded-3xl p-2.5 ${
                  done
                    ? 'bg-emerald-400/95 ring-2 ring-emerald-200'
                    : badId === it.id
                      ? 'animate-lea-shake bg-rose-100'
                      : showHint && isNext
                        ? 'animate-lea-hint bg-amber-100 ring-4 ring-amber-400'
                        : 'bg-white/92'
                }`}
              >
                {Array.from({ length: it.value }, (_, idx) => (
                  <WorldObjectArt key={idx} kind={it.worldObj ?? world.rewardObject} size={objSz} />
                ))}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  /* 5. CLASSIFY */
  if (round.kind === 'classify' && round.classifyOptions && round.categoryExamples) {
    const matchedOpt = goodId ? round.classifyOptions.find((o) => o.id === goodId && o.belongs) : null;
    const exampleSz = fit.isUltraCompactHeight ? 34 : 48;
    const optSz = fit.isUltraCompactHeight ? 40 : 54;
    return (
      <div
        className={`lea-open-stage lea-classify-stage flex min-h-0 flex-1 overflow-hidden px-2 py-1 ${
          fit.useTwoColumn
            ? 'flex-row items-center justify-center gap-3'
            : 'flex-col items-center justify-center gap-3'
        }`}
        data-game-stage="logica" data-logic-layout="classify"
        data-logic-kind="classify"
      >
        <div
          className="lea-classify-nest"
          style={{
            background: `linear-gradient(155deg, #fffdf7 0%, ${world.palette.soft} 100%)`,
            borderColor: world.palette.cardBorder,
          }}
        >
          <span className="lea-classify-charm" aria-hidden="true">
            <WorldObjectArt kind={world.rewardObject} size={fit.isUltraCompactHeight ? 24 : 30} />
          </span>
          <div
            className="lea-classify-ribbon"
            style={{ background: world.palette.badgeBg, color: world.palette.ink }}
          >
            <span>{round.categoryLabel}</span>
          </div>
          <div className="lea-classify-examples">
            {round.categoryExamples.map((art) => (
              <div key={art} className="lea-classify-polaroid">
                <EduIllustration artKey={art} size={exampleSz} />
                <span className="lea-picture-label">{ILLUSTRATION_CATALOG[art]?.word}</span>
              </div>
            ))}
            <div
              className={`lea-classify-welcome-slot ${matchedOpt ? 'is-matched' : ''}`}
              aria-hidden="true"
            >
              {matchedOpt ? (
                <>
                  <EduIllustration artKey={matchedOpt.artKey} size={exampleSz} />
                  <span className="lea-picture-label text-emerald-800">{matchedOpt.label}</span>
                </>
              ) : (
                <span className="lea-classify-q">?</span>
              )}
            </div>
          </div>
        </div>

        <div className="lea-classify-tray">
          <span className="lea-classify-tray-hint">¿Cuál va en este grupo?</span>
          <div className="lea-classify-options">
            {round.classifyOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                data-answer-option={opt.id}
                onClick={(e) => judge(opt.id, opt.belongs, e)}
                className={`lea-tile-3d lea-classify-card ${
                  goodId === opt.id
                    ? 'is-good'
                    : badId === opt.id
                      ? 'animate-lea-shake is-bad'
                      : showHint && opt.belongs
                        ? 'animate-lea-hint is-hint'
                        : ''
                }`}
              >
                <div className="lea-classify-card-art">
                  <EduIllustration artKey={opt.artKey} size={optSz} />
                </div>
                <span className="lea-classify-card-label">{opt.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* 6. Compare two actual illustrated scenes. */
  if(round.kind==='differences'){
    return <RealDifferences key={roundNumber+round.itemId} seed={round.itemId+roundNumber} difficulty={difficulty} locked={locked} showHint={showHint} complete={completeRound} fail={failAttempt}/>;
  }
  /* 7. Search freely distributed objects in the living world. */
  if(round.kind==='hidden'&&round.hiddenTarget&&round.hiddenField){
    const locations=[[12,24],[37,15],[66,25],[87,18],[20,76],[43,65],[70,78],[88,62]];
    return <div className="lea-hidden-game" data-game-stage="logica" data-logic-kind="hidden" data-logic-layout="hidden"><div className="lea-hidden-target"><span>Busca:</span><EduIllustration artKey={round.hiddenTarget.artKey} size={72}/><strong>{round.hiddenTarget.label}</strong></div><div className="lea-hidden-field">{round.hiddenField.map((cell,i)=><button key={cell.id} type="button" data-answer-option={cell.id} aria-label={ILLUSTRATION_CATALOG[cell.artKey]?.word??cell.artKey} data-highlight={goodId===cell.id||showHint&&cell.isTarget} data-wrong={badId===cell.id} onClick={e=>judge(cell.id,cell.isTarget,e)} style={{left:locations[i][0]+'%',top:locations[i][1]+'%'}}><EduIllustration artKey={cell.artKey} size={64}/></button>)}</div></div>;
  }

  /* 8. SHADOWS */
  if (round.kind === 'shadows' && round.shadowTarget && round.shadowOptions) {
    return (
      <div
        className={`lea-open-stage flex min-h-0 flex-1 overflow-hidden px-1 ${
          fit.useTwoColumn
            ? 'flex-row items-center justify-around gap-3'
            : 'flex-col items-center justify-center gap-3'
        }`}
        data-game-stage="logica" data-logic-layout="shadows"
        data-logic-kind="shadows"
      >
        <div className="lea-podium flex flex-col items-center justify-center rounded-3xl p-4 sm:p-6">
          <div style={{ filter: 'brightness(0) contrast(1.2)', opacity: 0.85 }}>
            <EduIllustration artKey={round.shadowTarget.artKey} size={fit.isUltraCompactHeight ? 90 : 128} />
          </div>
        </div>
        <div className="lea-dock-tray flex flex-wrap justify-center gap-2.5 rounded-3xl p-2.5">
          {round.shadowOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              data-answer-option={opt.id}
              onClick={(e) => judge(opt.id, opt.isCorrect, e)}
              className={`lea-tile-3d flex min-h-20 min-w-22 flex-col items-center justify-center gap-1 rounded-2xl p-2 sm:min-h-24 sm:min-w-24 ${
                goodId === opt.id
                  ? 'bg-emerald-500 text-white'
                  : badId === opt.id
                    ? 'animate-lea-shake bg-rose-100'
                    : showHint && opt.isCorrect
                      ? 'animate-lea-hint bg-amber-100 ring-4 ring-amber-400'
                      : 'bg-white'
              }`}
            >
              <EduIllustration artKey={opt.artKey} size={fit.isUltraCompactHeight ? 60 : 82} />
              <span className="text-xs font-extrabold">{opt.label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  /* 9. SHAPES */
  if (round.kind === 'shapes' && round.shapeTarget && round.shapeOptions) {
    return (
      <div
        className="lea-open-stage flex min-h-0 flex-1 flex-col items-center justify-center gap-4 overflow-hidden px-1"
        data-game-stage="logica" data-logic-layout="shapes"
        data-logic-kind="shapes"
      >
        <div className="lea-podium rounded-full px-5 py-1.5 text-lg font-extrabold capitalize text-indigo-900 sm:text-2xl">
          {round.shapeTarget.label}
        </div>
        <div className="lea-dock-tray flex flex-wrap justify-center gap-3 rounded-3xl p-3">
          {round.shapeOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              data-answer-option={opt.id}
              onClick={(e) => judge(opt.id, opt.isCorrect, e)}
              className={`lea-tile-3d flex h-22 w-22 items-center justify-center rounded-3xl sm:h-26 sm:w-26 ${
                goodId === opt.id
                  ? 'bg-emerald-400'
                  : badId === opt.id
                    ? 'animate-lea-shake bg-rose-100'
                    : showHint && opt.isCorrect
                      ? 'animate-lea-hint bg-amber-100 ring-4 ring-amber-400'
                      : 'bg-white'
              }`}
            >
              <ShapeSvg shape={opt.id} size={fit.isUltraCompactHeight ? 44 : 58} />
            </button>
          ))}
        </div>
      </div>
    );
  }

  /* 10. Navigate a real connected maze with walls and dead ends. */
  if(round.kind==='maze'&&round.mazeGoalArt){
    return <RealMaze key={roundNumber+round.itemId} seed={round.itemId+roundNumber} difficulty={difficulty} goalArt={round.mazeGoalArt} showHint={showHint} locked={locked} complete={completeRound}/>;
  }

  /* 11. SOUND SEQUENCE */
  return (
    <div
      className="lea-open-stage flex min-h-0 flex-1 flex-col items-center justify-center gap-3 overflow-hidden px-1"
      data-game-stage="logica" data-logic-layout="soundSeq"
      data-logic-kind="soundSeq"
    >
      <button
        type="button"
        onClick={() => audioEngine.playSequence([{ text: round!.promptText }])}
        className="lea-btn-tactile flex min-h-12 items-center gap-2 rounded-full bg-amber-400 px-5 text-sm font-extrabold text-amber-950 shadow-lg"
      >
        <Volume2 className="h-5 w-5" />
        Escuchar el orden otra vez
      </button>

      <div className="lea-sound-sequence-options grid w-full max-w-2xl gap-2">
        {(round.soundSeqOptions ?? []).map((opt) => (
          <button
            key={opt.id}
            type="button"
            data-answer-option={opt.id}
            onClick={(e) => judge(opt.id, opt.isCorrect, e)}
            className={`lea-tile-3d flex min-h-18 items-center justify-center gap-2 rounded-3xl px-3.5 py-2.5 ${
              goodId === opt.id
                ? 'bg-emerald-500'
                : badId === opt.id
                  ? 'animate-lea-shake bg-rose-100'
                  : showHint && opt.isCorrect
                    ? 'animate-lea-hint bg-amber-100 ring-4 ring-amber-400'
                    : 'bg-white/95'
            }`}
          >
            {opt.items.map((it, idx) => (
              <div key={idx} className="flex items-center gap-1">
                <EduIllustration artKey={it.artKey} size={fit.isUltraCompactHeight ? 28 : 44} />
                {idx < opt.items.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                )}
              </div>
            ))}
          </button>
        ))}
      </div>
    </div>
  );
};

export const LogicPatternGame = LogicGame;

/* ===================== CUENTOS INTERACTIVOS (8 STORIES, SPOKEN QUESTIONS & WORD HIGHLIGHT) ===================== */

interface StoryProps {
  storyId?: string;
  learningAids?:LearningAids;
  hintSignal?:number;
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
  learningAids=DEFAULT_AIDS,
  hintSignal=0,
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
  const [slowMode, setSlowMode] = useState(learningAids.audio==='guided');
  const [questionAid,setQuestionAid]=useState(false);
  const [answeredQuestion, setAnsweredQuestion] = useState(false);
  const [wrongOptionId, setWrongOptionId] = useState<string | null>(null);
  const [questionErrorsOnPage, setQuestionErrorsOnPage] = useState(0);
  const storyStatsRef = useRef({ questionsTotal: 0, firstTryCorrect: 0, totalWrong: 0 });
  const questionOrderRef=useRef(new Map<string,NonNullable<InteractiveStory['pages'][number]['question']>['options']>());
  const highlightTimersRef = useRef<number[]>([]);

  const clearWordTimers = () => {
    highlightTimersRef.current.forEach((id) => window.clearTimeout(id));
    highlightTimersRef.current = [];
  };

  const narratePage = (page: InteractiveStory['pages'][number], isSlow: boolean) => {
    clearWordTimers();
    const rate = isSlow ? 0.78 : 1.0;
    const msPerWord = isSlow ? 520 : 340;
    if(learningAids.visual==='guided'||(learningAids.visual!=='minimal'&&isSlow))page.words.forEach((_, idx) => {
      const t = window.setTimeout(() => setActiveWordIdx(idx), idx * msPerWord);
      highlightTimersRef.current.push(t);
    });
    const clearT = window.setTimeout(() => setActiveWordIdx(null), page.words.length * msPerWord + 260);
    highlightTimersRef.current.push(clearT);

    // Speak BOTH the story text AND any choice or comprehension question prompt aloud!
    const storyClipFile = page.clipFile ?? (selectedStory ? `story_${selectedStory.id}_p${pageIdx + 1}.mp3` : undefined);
    const items: { clipFile?: string; text: string; contentType?: 'story' | 'instruction'; rateOverride?: number }[] = [
      { clipFile: storyClipFile, text: page.fullText, contentType: 'story', rateOverride: rate },
    ];
    if (page.choice) {
      items.push({ text: page.choice.prompt, contentType: 'story', rateOverride: rate });
    } else if (page.question) {
      items.push({ text: page.question.prompt, contentType: 'story', rateOverride: rate });
    }
    audioEngine.setLastPrompt(items);
    void audioEngine.playSequence(items);
  };

  useEffect(() => {
    return () => clearWordTimers();
  }, []);

  useEffect(() => {
    if (!selectedStory) {
      onPromptChange('Elige un cuento mágico para escuchar, leer y vivir la aventura.');
      audioEngine.setLastPrompt([{
        clipFile: 'extra_888e24f9.mp3',
        text: 'Cuentos interactivos. Escucha, toca las palabras y decide la historia.',
        contentType: 'instruction',
      }]);
    } else {
      const page = selectedStory.pages[pageIdx];
      onWorldChange?.(selectedStory.worldId);
      onPromptChange(`Cuento: ${selectedStory.title}`);
      setAnsweredQuestion(false);
      setWrongOptionId(null);
      setQuestionErrorsOnPage(0);
      setQuestionAid(false);
      narratePage(page, slowMode);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedStory, pageIdx]);

  useEffect(()=>{
    if(hintSignal>0&&selectedStory&&canRequestAid(learningAids)){
      setQuestionAid(true);
      if(learningAids.audio!=='independent')narratePage(selectedStory.pages[pageIdx],true);
    }
  },[hintSignal]);

  if (!selectedStory) {
    return (
      <div
        className="lea-open-stage grid min-h-0 flex-1 grid-cols-1 gap-2.5 overflow-y-auto px-1 py-1 sm:grid-cols-2 lg:grid-cols-4"
        data-game-stage="cuentos-menu"
      >
        {INTERACTIVE_STORIES.map((st) => (
          <button
            key={st.id}
            type="button"
            data-reading-modality={STORY_READING_INFO.get(st.id)?.readingModality ?? 'comprension_oral'}
            onClick={(e) => {
              audioEngine.playSfx('pop');
              emitEffectFromEvent(e, 'tap', WORLDS[st.worldId].particleType);
              storyStatsRef.current = { questionsTotal: 0, firstTryCorrect: 0, totalWrong: 0 };
              setSelectedStory(st);
              setPageIdx(0);
            }}
            className="lea-tile-3d flex items-center gap-3 rounded-3xl bg-white/92 p-3 text-left"
          >
            <div className="flex h-15 w-15 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 to-pink-100">
              <EduIllustration artKey={st.coverArt} size={46} />
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-base font-extrabold text-slate-800">{st.title}</h3>
              <p className="text-xs font-semibold text-slate-500">{st.subtitle}</p>
            </div>
          </button>
        ))}
      </div>
    );
  }

  const page = selectedStory.pages[pageIdx];
  const questionKey=selectedStory.id+'_'+page.id;
  if(page.question&&!questionOrderRef.current.has(questionKey))questionOrderRef.current.set(questionKey,shuffle(page.question.options));
  const questionOptions=questionOrderRef.current.get(questionKey)??[];
  const isLast = pageIdx === selectedStory.pages.length - 1;
  const worldParticle = WORLDS[selectedStory.worldId].particleType;

  return (
    <div
      className={`lea-open-stage flex min-h-0 flex-1 overflow-hidden px-1 py-0.5 sm:px-3 ${
        fit.useTwoColumn
          ? 'flex-row items-center justify-between gap-3'
          : 'flex-col items-center justify-between gap-2'
      }`}
      data-game-stage="cuentos"
      data-reading-modality={STORY_READING_INFO.get(selectedStory.id)?.readingModality ?? 'comprension_oral'}
    >
      {/* Story Illustration & Word-by-Word Interactive Text */}
      <div className="lea-story-page lea-podium flex min-h-0 min-w-0 flex-1 flex-col items-center justify-center gap-2 rounded-3xl p-3 sm:p-4">
        <div className="lea-story-art flex flex-wrap items-center justify-center gap-3">
          {page.artKeys.map((k, idx) => (
            <div key={idx} className="flex flex-col items-center rounded-2xl bg-white/95 p-1.5 shadow">
              <EduIllustration artKey={k} size={fit.isUltraCompactHeight ? 36 : 52} /><span className="lea-picture-label">{ILLUSTRATION_CATALOG[k]?.word}</span>
            </div>
          ))}
        </div>

        <div className="lea-story-words flex min-w-0 flex-wrap items-center justify-center gap-1.5">
          {page.words.map((w, idx) => (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                setActiveWordIdx(idx);
                audioEngine.playSfx('pop');
                emitEffectFromEvent(e, 'tap', worldParticle);
                audioEngine.playImmediateClip({
                  text: w.replace(/[.,¡!¿?:;«»"]/g, ''),
                  contentType: 'word',
                  rateOverride: slowMode ? 0.78 : 1.0,
                });
                window.setTimeout(() => setActiveWordIdx(null), 500);
              }}
              className={`min-h-10 rounded-xl px-2.5 py-1 font-extrabold transition-all ${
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

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => narratePage(page, slowMode)}
            className="lea-btn-tactile flex min-h-11 items-center gap-1.5 rounded-full bg-amber-400 px-4 text-xs font-extrabold text-amber-950 sm:text-sm"
          >
            <Volume2 className="h-4 w-4" />
            Leer página
          </button>
          <button
            type="button"
            onClick={() => {
              const nextSlow = !slowMode;
              setSlowMode(nextSlow);
              narratePage(page, nextSlow);
            }}
            className={`lea-btn-tactile flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-xs font-extrabold sm:text-sm ${
              slowMode ? 'bg-indigo-600 text-white' : 'bg-white/95 text-indigo-800'
            }`}
          >
            <Gauge className="h-4 w-4" />
            {slowMode ? 'Velocidad: Lenta' : 'Velocidad: Normal'}
          </button>
        </div>
      </div>

      {/* Interactive Branching Choice, Spoken Comprehension Question, or Next Page */}
      <div
        className={`lea-story-actions lea-dock-tray flex shrink-0 min-w-0 flex-col items-center justify-center gap-2 rounded-3xl p-3 ${
          fit.useTwoColumn ? 'w-[44%] max-w-[290px]' : 'w-full'
        }`}
      >
        {page.choice ? (
          <>
            <button
              type="button"
              onClick={() => audioEngine.playSequence([{ text: page.choice!.prompt }])}
              className="flex items-center gap-1.5 text-center text-sm font-extrabold text-purple-900"
            >
              <Volume2 className="h-4 w-4 shrink-0 text-purple-600" />
              <span>{page.choice.prompt}</span>
            </button>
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
                    // Free narrative choice: does NOT inflate or distort comprehension accuracy!
                    audioEngine.playFeedbackSequence([{ text: opt.spokenFeedback }]).then(() => {
                      setPageIdx(opt.nextPageIndex);
                    });
                  }}
                  className="lea-tile-3d flex min-h-12 flex-col items-center gap-1 rounded-2xl bg-white px-3 py-2 text-sm font-extrabold text-purple-900"
                >
                  <EduIllustration artKey={opt.artKey} size={32} />
                  <span className="lea-picture-label">{ILLUSTRATION_CATALOG[opt.artKey]?.word ?? opt.label}</span>{ILLUSTRATION_CATALOG[opt.artKey]?.word?.toLowerCase()!==opt.label.toLowerCase()&&<span className="text-xs leading-tight text-center">{opt.label}</span>}
                </button>
              ))}
            </div>
          </>
        ) : page.question && !answeredQuestion ? (
          <>
            <button
              type="button"
              onClick={() => audioEngine.playSequence([{ text: page.question!.prompt }])}
              className="flex items-center gap-1.5 text-center text-sm font-extrabold text-teal-950"
            >
              <Volume2 className="h-4 w-4 shrink-0 text-teal-600" />
              <span>{page.question.prompt}</span>
            </button>
            <div className="flex flex-wrap justify-center gap-2">
              {questionOptions.map((opt) => {
                const isBad = wrongOptionId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    data-answer-option={opt.id}
                    onClick={(e) => {
                      if (opt.correct) {
                        const wasAssisted=questionAid||visualHint(learningAids,questionErrorsOnPage);
                        const wasFirstTry = questionErrorsOnPage === 0&&!wasAssisted;
                        storyStatsRef.current.questionsTotal += 1;
                        if (wasFirstTry) storyStatsRef.current.firstTryCorrect += 1;
                        onAttemptLog?.(true, page.question!.id, wasFirstTry, undefined, wasAssisted);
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
                        audioEngine.playSequence([{ clipFile: p.clipFile, text: p.text },...(extraAudio(learningAids,questionErrorsOnPage+1)?[{text:page.question!.prompt}]:[])]);
                        window.setTimeout(() => setWrongOptionId(null), 500);
                      }
                    }}
                    className={`lea-tile-3d flex min-h-12 flex-col items-center gap-1 rounded-2xl px-3 py-2 text-sm font-extrabold ${
                      isBad
                        ? 'animate-lea-shake bg-rose-100 text-rose-800'
                        : opt.correct&&visualHint(learningAids,questionErrorsOnPage,questionAid)?'bg-amber-100 ring-4 ring-amber-400 text-slate-900':'bg-white text-teal-900'
                    }`}
                  >
                    <EduIllustration artKey={opt.artKey} size={32} />
                    <span className="lea-picture-label">{ILLUSTRATION_CATALOG[opt.artKey]?.word ?? opt.label}</span>{ILLUSTRATION_CATALOG[opt.artKey]?.word?.toLowerCase()!==opt.label.toLowerCase()&&<span className="text-xs leading-tight text-center">{opt.label}</span>}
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
                  questionsTotal > 0 ? Math.round((firstTryCorrect / questionsTotal) * 100) : 0;
                const stars: 1 | 2 | 3 = accuracy >= 80 ? 3 : accuracy >= 50 ? 2 : 1;
                onStoryComplete(stars, accuracy, questionsTotal);
              } else {
                setPageIdx((i) => i + 1);
              }
            }}
            className="lea-btn-tactile flex min-h-13 items-center gap-2 rounded-2xl bg-emerald-500 px-6 text-base font-extrabold text-white shadow-lg"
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
