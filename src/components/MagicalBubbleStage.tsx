import React, { useEffect, useRef, useState } from 'react';
import { useViewportFit } from '../hooks/useViewportFit';

export interface FloatingTargetItem {
  id: string;
  label: string;
  sublabel?: string;
  isHinted?: boolean;
  isWrong?: boolean;
  isCorrect?: boolean;
}

interface MagicalBubbleStageProps {
  items: FloatingTargetItem[];
  variant: 'bubble' | 'star';
  reducedMotion?: boolean;
  disabled?: boolean;
  onSelect: (item: FloatingTargetItem, e: React.MouseEvent<HTMLButtonElement>) => void;
}

interface DriftState {
  x: number; // % 10..90
  y: number; // % 14..84
  vx: number; // % per second
  vy: number; // % per second
  phase: number;
}

/**
 * Generates well-separated initial positions across the open stage so bubbles/stars never overlap
 * and are immediately visible and tappable on every resolution (320px to 1920px).
 */
function buildInitialDriftStates(count: number, cols: number): DriftState[] {
  const safeCols = Math.max(1, cols);
  const rows = Math.max(1, Math.ceil(count / safeCols));
  return Array.from({ length: count }, (_, i) => {
    const col = i % safeCols;
    const row = Math.floor(i / safeCols);
    const cellW = 80 / safeCols;
    const cellH = 66 / rows;
    const x = 10 + cellW * (col + 0.5) + (rows === 1 ? 0 : (i % 2 === 0 ? -1 : 1) * Math.min(3, cellW * 0.1));
    const y = rows === 1 ? 50 + (i % 2 === 0 ? -5 : 5) : 17 + cellH * (row + 0.5) + ((i % 3 === 0 ? -1 : 1) * Math.min(3, cellH * 0.1));
    const dirX = i % 2 === 0 ? 1 : -1;
    const dirY = i % 3 === 0 ? -1 : 1;
    return {
      x: Math.max(12, Math.min(88, x)),
      y: Math.max(18, Math.min(82, y)),
      vx: dirX * (2.4 + (i % 3) * 0.6),
      vy: rows === 1 ? dirY * 1.4 : dirY * (1.9 + ((i + 1) % 3) * 0.5),
      phase: i * 1.15,
    };
  });
}

/**
 * Translucent iridescent drifting Magical Bubbles & illustrated 5-point Golden Stars (§17).
 * Bubbles float smoothly across the open living world without ever expiring or frustrating the child.
 */
export const MagicalBubbleStage: React.FC<MagicalBubbleStageProps> = ({
  items,
  variant,
  reducedMotion = false,
  disabled = false,
  onSelect,
}) => {
  const fit = useViewportFit();
  const stageRef = useRef<HTMLDivElement>(null);
  const [stage,setStage] = useState({width:300,height:300});
  const stageSizeRef = useRef(stage);
  useEffect(()=>{ const el=stageRef.current;if(!el)return;const measure=()=>{const next={width:el.clientWidth,height:el.clientHeight};stageSizeRef.current=next;setStage(next);};measure();const observer=new ResizeObserver(measure);observer.observe(el);return()=>observer.disconnect();},[]);

  const isWideShort = stage.height > 0 && stage.height < 210 && stage.width / Math.max(1, stage.height) >= 2.1;
  const cols = isWideShort ? Math.max(1, Math.min(items.length, 4)) : items.length <= 4 ? 2 : items.length <= 6 ? 3 : 4;
  const rows = Math.max(1, Math.ceil(items.length / cols));

  const idealSize = fit.isUltraCompactHeight
    ? items.length <= 4
      ? 72
      : 62
    : fit.isNarrowWidth
      ? items.length <= 4
        ? 86
        : 74
      : fit.width >= 1024
        ? items.length <= 4
          ? 122
          : 106
        : items.length <= 4
          ? 102
          : 88;

  const bubbleSize = Math.max(24, Math.min(idealSize, (stage.width / cols) * 0.72, (stage.height / rows) * 0.72));
  const starSize = Math.min(bubbleSize * 1.06, (stage.width / cols) * 0.78, (stage.height / rows) * 0.78);
  const diameterRef = useRef(variant === 'star' ? starSize : bubbleSize);
  diameterRef.current = variant === 'star' ? starSize : bubbleSize;

  const [positions, setPositions] = useState<DriftState[]>(() => buildInitialDriftStates(items.length, cols));
  const statesRef = useRef<DriftState[]>(positions);

  // Reset layout cleanly when the set of item IDs or grid columns change
  const idsKey = items.map((i) => i.id).join('|');
  useEffect(() => {
    const next = buildInitialDriftStates(items.length, cols);
    statesRef.current = next;
    setPositions(next);
  }, [idsKey, items.length, cols]);

  useEffect(() => {
    if (reducedMotion || disabled) return;
    let rafId = 0;
    let lastTs = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      const cur = statesRef.current;
      const { width: sw, height: sh } = stageSizeRef.current;
      const safeW = Math.max(1, sw);
      const safeH = Math.max(1, sh);
      const dPx = diameterRef.current;
      const marginX = Math.min(48, ((dPx / 2 + 10) / safeW) * 100);
      const marginY = Math.min(48, ((dPx / 2 + 8) / safeH) * 100);
      const minDistPx = dPx * 1.1;

      const next = cur.map((b, idx) => {
        let nx = b.x + b.vx * dt;
        let ny = b.y + b.vy * dt + Math.sin(now * 0.0014 + b.phase) * 0.05;
        let nvx = b.vx;
        let nvy = b.vy;

        // Soft gentle bounce inside safe visible playfield bounds so no bubble is ever clipped offscreen
        if (nx < marginX) {
          nx = marginX;
          nvx = Math.abs(nvx);
        } else if (nx > 100 - marginX) {
          nx = 100 - marginX;
          nvx = -Math.abs(nvx);
        }

        if (ny < marginY) {
          ny = marginY;
          nvy = Math.abs(nvy);
        } else if (ny > 100 - marginY) {
          ny = 100 - marginY;
          nvy = -Math.abs(nvy);
        }

        // Pixel-space repulsion so stars/bubbles never overlap on wide-short or compact stages
        for (let j = 0; j < cur.length; j++) {
          if (j === idx) continue;
          const other = cur[j];
          const dxPx = ((nx - other.x) / 100) * safeW;
          const dyPx = ((ny - other.y) / 100) * safeH;
          const distPx = Math.hypot(dxPx, dyPx);
          if (distPx > 0.1 && distPx < minDistPx) {
            const pushPx = (minDistPx - distPx) * 0.45;
            nx += ((dxPx / distPx) * pushPx * 100) / safeW;
            ny += ((dyPx / distPx) * pushPx * 100) / safeH;
          }
        }

        return {
          ...b,
          x: Math.max(marginX, Math.min(100 - marginX, nx)),
          y: Math.max(marginY, Math.min(100 - marginY, ny)),
          vx: nvx,
          vy: nvy,
        };
      });

      statesRef.current = next;
      setPositions(next);
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, disabled, idsKey]);
  const fontSizeClass =
    items.some((i) => i.label.length >= 3)
      ? fit.isUltraCompactHeight
        ? 'text-lg'
        : 'text-2xl sm:text-3xl'
      : fit.isUltraCompactHeight
        ? 'text-2xl'
        : 'text-3xl sm:text-4xl';

  return (
    <div
      data-testid={variant === 'bubble' ? 'magical-bubble-stage' : 'magical-star-stage'}
      ref={stageRef}
      className="relative w-full flex-1 min-h-0 self-stretch select-none overflow-visible"
    >
      {items.map((item, idx) => {
        const pos = positions[idx] ?? { x: 50, y: 50 };
        const diameter=variant==='star'?starSize:bubbleSize;
        const marginX=Math.min(50,(diameter/2+10)/Math.max(1,stage.width)*100);
        const marginY=Math.min(50,(diameter/2+10)/Math.max(1,stage.height)*100);
        const x=Math.max(marginX,Math.min(100-marginX,pos.x));
        const y=Math.max(marginY,Math.min(100-marginY,pos.y));
        const stateClass = item.isCorrect
          ? 'lea-bubble-popped'
          : item.isWrong
            ? 'animate-lea-shake opacity-80'
            : item.isHinted
              ? 'animate-lea-hint ring-4 ring-amber-300'
              : '';

        const palette=[['#fff5c7','#f6d57e','#dc9c46'],['#fce2ef','#eeb1cf','#cb78aa'],['#e1f6ff','#a8d9ee','#619bc8'],['#e9e0ff','#c8b3eb','#9b79c9'],['#e8f6d9','#b9dda5','#78b290']][idx%5];
        if (variant === 'star') {
          return (
            <button
              key={item.id}
              type="button"
              disabled={disabled}
              data-testid={`floating-star-${item.id}`}
              data-star-correct={Boolean(item.isCorrect)}
              data-reduced-motion={reducedMotion}
              onClick={(e) => onSelect(item, e)}
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: starSize,
                height: starSize,
                background: 'transparent', border: 0, boxShadow: 'none', padding: 0,
                transform: 'translate(-50%, -50%)',
              }}
              className={`lea-floating-star ${item.isCorrect?'lea-star-correct':''} absolute flex items-center justify-center ${item.isWrong ? 'opacity-70' : ''} ${item.isHinted ? 'lea-star-hinted' : ''}`}
            >
              <svg
                viewBox="-9 -9 138 138"
                className="lea-star-art w-full h-full overflow-visible drop-shadow-[0_4px_3px_rgba(133,84,35,0.23)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={`starGrad-${idx}`} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={item.isCorrect ? '#fffef0' : palette[0]} />
                    <stop offset="55%" stopColor={item.isCorrect ? '#ffe17b' : palette[1]} />
                    <stop offset="100%" stopColor={item.isCorrect ? '#f3b940' : palette[2]} />
                  </linearGradient>
                </defs>
                <path
                  d="M53 13 Q60 1 67 13 L79 37 Q81 41 86 42 L111 46 Q122 49 114 57 L94 76 Q91 79 92 84 L96 106 Q98 117 87 112 L63 100 Q60 98 57 100 L33 112 Q22 117 24 106 L28 84 Q29 79 26 76 L6 57 Q-2 49 9 46 L34 42 Q39 41 41 37 Z"
                  fill={`url(#starGrad-${idx})`}
                  stroke={item.isCorrect?'#d99a28':item.isHinted ? '#986a32' : palette[2]}
                  strokeWidth={item.isHinted ? 5 : 3}
                  strokeLinejoin="round"
                />
                <path d="M45 35L55 15Q60 7 65 15L73 31" fill="none" stroke="white" strokeWidth="5" opacity=".72" strokeLinecap="round"/><ellipse cx="36" cy="48" rx="9" ry="3.5" fill="white" opacity=".75" transform="rotate(-16 36 48)"/>
              </svg>
              {item.isCorrect&&<div className="lea-star-success-rays" aria-hidden="true">{Array.from({length:8},(_,i)=><i key={i} style={{"--ray-angle":i*45+"deg","--ray-delay":(i%3)*35+"ms"} as React.CSSProperties}>✦</i>)}</div>}
              <span
                className={`absolute font-black text-slate-900 drop-shadow-[0_1px_0_rgba(255,255,255,0.9)] ${fontSizeClass}`} style={{fontSize:Math.max(15,starSize*.30)}}
              >
                {item.label}
              </span>
            </button>
          );
        }

        return (
          <button
            key={item.id}
            type="button"
            disabled={disabled}
            data-testid={`floating-bubble-${item.id}`}
            onClick={(e) => onSelect(item, e)}
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: bubbleSize,
              height: bubbleSize,
              transform: 'translate(-50%, -50%)',
            }}
            data-bubble-popped={Boolean(item.isCorrect)}
            aria-label={item.label}
            className={`lea-bubble-target absolute flex flex-col items-center justify-center ${stateClass}`}
          >
            {item.isCorrect?<div className="lea-bubble-burst" aria-hidden="true">{Array.from({length:8},(_,n)=><i key={n} style={{'--burst-angle':n*45+'deg','--burst-color':['#a7dcec','#e9b6d7','#f9e2a4','#b9d9be'][n%4]} as React.CSSProperties}/>)}</div>:<div
              className={`lea-bubble-glass w-full h-full flex flex-col items-center justify-center ${
                reducedMotion ? '' : 'animate-lea-bubble-wobble'
              } ${
                item.isHinted
                    ? '!border-amber-300'
                    : ''
              }`}
              style={{ animationDelay: `${idx * 0.45}s` }}
            >
              <span
                className={`font-black text-slate-900 leading-none ${fontSizeClass}`}
                style={{
                  textShadow:
                    '0 2px 0 rgba(255,255,255,0.95), 0 0 12px rgba(255,255,255,0.9)',
                }}
              >
                {item.label}
              </span>
              {item.sublabel && (
                <span className="mt-0.5 text-[11px] font-extrabold text-slate-800 bg-white/70 px-1.5 rounded-full">
                  {item.sublabel}
                </span>
              )}
            </div>}
          </button>
        );
      })}
    </div>
  );
};
