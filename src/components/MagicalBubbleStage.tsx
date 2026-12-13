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
function buildInitialDriftStates(count: number): DriftState[] {
  const cols = count <= 2 ? 2 : count <= 4 ? 2 : count <= 6 ? 3 : 4;
  const rows = Math.ceil(count / cols);
  return Array.from({ length: count }, (_, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const cellW = 76 / cols;
    const cellH = 66 / rows;
    const x = 12 + cellW * (col + 0.5) + ((i % 2 === 0 ? -1 : 1) * Math.min(4, cellW * 0.14));
    const y = 17 + cellH * (row + 0.5) + ((i % 3 === 0 ? -1 : 1) * Math.min(4, cellH * 0.14));
    const dirX = i % 2 === 0 ? 1 : -1;
    const dirY = i % 3 === 0 ? -1 : 1;
    return {
      x: Math.max(14, Math.min(86, x)),
      y: Math.max(18, Math.min(82, y)),
      vx: dirX * (2.6 + (i % 3) * 0.8),
      vy: dirY * (2.1 + ((i + 1) % 3) * 0.7),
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
  const [positions, setPositions] = useState<DriftState[]>(() => buildInitialDriftStates(items.length));
  const statesRef = useRef<DriftState[]>(positions);

  // Reset layout cleanly when the set of item IDs changes
  const idsKey = items.map((i) => i.id).join('|');
  useEffect(() => {
    const next = buildInitialDriftStates(items.length);
    statesRef.current = next;
    setPositions(next);
  }, [idsKey, items.length]);

  useEffect(() => {
    if (reducedMotion || disabled) return;
    let rafId = 0;
    let lastTs = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      const cur = statesRef.current;
      const next = cur.map((b, idx) => {
        let nx = b.x + b.vx * dt;
        let ny = b.y + b.vy * dt + Math.sin(now * 0.0014 + b.phase) * 0.06;
        let nvx = b.vx;
        let nvy = b.vy;

        // Soft gentle bounce inside safe visible playfield bounds so no bubble is ever clipped offscreen
        if (nx < 14) {
          nx = 14;
          nvx = Math.abs(nvx);
        } else if (nx > 86) {
          nx = 86;
          nvx = -Math.abs(nvx);
        }

        if (ny < 18) {
          ny = 18;
          nvy = Math.abs(nvy);
        } else if (ny > 82) {
          ny = 82;
          nvy = -Math.abs(nvy);
        }

        // Gentle repulsion from nearby bubbles so labels remain crisp and tappable
        for (let j = 0; j < cur.length; j++) {
          if (j === idx) continue;
          const other = cur[j];
          const dx = nx - other.x;
          const dy = ny - other.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.1 && dist < 20) {
            const push = (20 - dist) * 0.04;
            nx += (dx / dist) * push;
            ny += (dy / dist) * push;
          }
        }

        return {
          ...b,
          x: Math.max(13, Math.min(87, nx)),
          y: Math.max(17, Math.min(83, ny)),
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

  const bubbleSize = fit.isUltraCompactHeight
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
      className="relative w-full flex-1 min-h-[180px] select-none overflow-hidden"
    >
      {items.map((item, idx) => {
        const pos = positions[idx] ?? { x: 50, y: 50 };
        const stateClass = item.isCorrect
          ? 'scale-115 ring-4 ring-emerald-300'
          : item.isWrong
            ? 'animate-lea-shake opacity-80'
            : item.isHinted
              ? 'animate-lea-hint ring-4 ring-amber-300'
              : '';

        if (variant === 'star') {
          return (
            <button
              key={item.id}
              type="button"
              disabled={disabled}
              data-testid={`floating-star-${item.id}`}
              onClick={(e) => onSelect(item, e)}
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                width: bubbleSize * 1.12,
                height: bubbleSize * 1.12,
                transform: 'translate(-50%, -50%)',
              }}
              className={`absolute flex items-center justify-center transition-transform active:scale-90 ${stateClass}`}
            >
              <svg
                viewBox="0 0 120 120"
                className="w-full h-full drop-shadow-[0_10px_14px_rgba(180,83,9,0.34)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={`starGrad-${idx}`} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={item.isCorrect ? '#6ee7b7' : '#fef08a'} />
                    <stop offset="55%" stopColor={item.isCorrect ? '#10b981' : '#facc15'} />
                    <stop offset="100%" stopColor={item.isCorrect ? '#059669' : '#f59e0b'} />
                  </linearGradient>
                </defs>
                <path
                  d="M60 6 L75.5 39.5 L112 44 L85 69 L92 106 L60 88 L28 106 L35 69 L8 44 L44.5 39.5 Z"
                  fill={`url(#starGrad-${idx})`}
                  stroke="#ffffff"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                <ellipse cx="51" cy="36" rx="11" ry="5" fill="#ffffff" opacity="0.55" transform="rotate(-18 51 36)" />
              </svg>
              <span
                className={`absolute font-black text-amber-950 drop-shadow-[0_1px_0_rgba(255,255,255,0.9)] ${fontSizeClass}`}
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
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              width: bubbleSize,
              height: bubbleSize,
              transform: 'translate(-50%, -50%)',
            }}
            className={`absolute flex flex-col items-center justify-center active:scale-90 ${stateClass}`}
          >
            <div
              className={`lea-bubble-glass w-full h-full flex flex-col items-center justify-center ${
                reducedMotion ? '' : 'animate-lea-bubble-wobble'
              } ${
                item.isCorrect
                  ? '!border-emerald-300 !bg-emerald-200/60'
                  : item.isHinted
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
            </div>
          </button>
        );
      })}
    </div>
  );
};
