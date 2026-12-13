import React, { useEffect, useState } from 'react';
import { EffectBurstEvent, subscribeEffects } from '../engine/effectsBus';
import { WorldParticleKind } from '../types/lea';

interface ActiveParticle {
  id: string;
  x: number;
  y: number;
  dx: number;
  dy: number;
  size: number;
  color: string;
  shape: 'circle' | 'star' | 'bubble' | 'petal' | 'diamond' | 'heart' | 'coin' | 'bolt' | 'leaf';
  durationMs: number;
  rotateDeg: number;
}

interface ActiveRipple {
  id: string;
  x: number;
  y: number;
  color: string;
  label?: string;
}

const MAX_PARTICLES = 42;

function paletteForParticle(kind?: WorldParticleKind, override?: string): string[] {
  if (override) return [override, '#fde047', '#ffffff', '#f472b6'];
  switch (kind) {
    case 'bubbles':
      return ['#7dd3fc', '#2dd4bf', '#f9a8d4', '#ffffff'];
    case 'snow':
    case 'crystals':
      return ['#e0f2fe', '#7dd3fc', '#c4b5fd', '#ffffff'];
    case 'fairyDust':
    case 'flowers':
      return ['#f9a8d4', '#fde047', '#c084fc', '#86efac'];
    case 'petals':
    case 'leaves':
      return ['#4ade80', '#fde047', '#f472b6', '#fb923c'];
    case 'fireflies':
      return ['#fef08a', '#fbbf24', '#a78bfa', '#ffffff'];
    case 'coins':
      return ['#facc15', '#f59e0b', '#fef08a', '#fb7185'];
    case 'lightning':
    case 'sparks':
      return ['#facc15', '#38bdf8', '#fb7185', '#ffffff'];
    case 'stars':
    default:
      return ['#fde047', '#38bdf8', '#f472b6', '#a78bfa'];
  }
}

function shapeForParticle(kind?: WorldParticleKind, style?: EffectBurstEvent['style']): ActiveParticle['shape'] {
  if (style === 'celebrate') return 'star';
  if (style === 'encourage') return 'heart';
  switch (kind) {
    case 'bubbles':
      return 'bubble';
    case 'snow':
    case 'crystals':
      return 'diamond';
    case 'fairyDust':
    case 'stars':
      return 'star';
    case 'flowers':
    case 'petals':
      return 'petal';
    case 'leaves':
      return 'leaf';
    case 'coins':
      return 'coin';
    case 'lightning':
      return 'bolt';
    default:
      return 'circle';
  }
}

function renderShape(p: ActiveParticle) {
  switch (p.shape) {
    case 'bubble':
      return (
        <svg width={p.size} height={p.size} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9.5" fill={p.color} fillOpacity="0.32" stroke="#ffffff" strokeWidth="2" />
          <circle cx="9" cy="8.5" r="2.3" fill="#ffffff" opacity="0.88" />
        </svg>
      );
    case 'star':
      return (
        <svg width={p.size} height={p.size} viewBox="0 0 24 24">
          <path
            d="M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z"
            fill={p.color}
            stroke="#ffffff"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'diamond':
      return (
        <svg width={p.size} height={p.size} viewBox="0 0 24 24">
          <polygon points="12,2 21,12 12,22 3,12" fill={p.color} stroke="#ffffff" strokeWidth="1.4" />
        </svg>
      );
    case 'petal':
      return (
        <svg width={p.size} height={p.size} viewBox="0 0 24 24">
          <path d="M12 3 C18 7 19 16 12 21 C5 16 6 7 12 3 Z" fill={p.color} stroke="#ffffff" strokeWidth="1" />
        </svg>
      );
    case 'leaf':
      return (
        <svg width={p.size} height={p.size} viewBox="0 0 24 24">
          <path d="M4 18 C5 7 14 4 21 5 C20 14 13 20 4 18 Z" fill={p.color} stroke="#ffffff" strokeWidth="1" />
        </svg>
      );
    case 'heart':
      return (
        <svg width={p.size} height={p.size} viewBox="0 0 24 24">
          <path
            d="M12 20 C6 15.5 3 11.8 4.4 8.2 C5.6 5.4 9 5.5 12 8.5 C15 5.5 18.4 5.4 19.6 8.2 C21 11.8 18 15.5 12 20 Z"
            fill={p.color}
          />
        </svg>
      );
    case 'coin':
      return (
        <svg width={p.size} height={p.size} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9.5" fill="#facc15" stroke="#b45309" strokeWidth="2" />
          <rect x="10" y="7" width="4" height="10" rx="2" fill="#fef08a" />
        </svg>
      );
    case 'bolt':
      return (
        <svg width={p.size} height={p.size} viewBox="0 0 24 24">
          <polygon points="14,2 5,13 11,13 10,22 19,11 13,11" fill={p.color} stroke="#ffffff" strokeWidth="1" />
        </svg>
      );
    default:
      return (
        <svg width={p.size} height={p.size} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="8" fill={p.color} />
        </svg>
      );
  }
}

interface EffectsLayerProps {
  reducedMotion?: boolean;
}

/**
 * Global GPU-accelerated micro-interaction & celebration particle overlay.
 * Renders themed bursts from exact touch coordinates without blocking pointer events.
 */
export const EffectsLayer: React.FC<EffectsLayerProps> = ({ reducedMotion = false }) => {
  const [particles, setParticles] = useState<ActiveParticle[]>([]);
  const [ripples, setRipples] = useState<ActiveRipple[]>([]);

  useEffect(() => {
    const unsub = subscribeEffects((evt) => {
      const prefersReduced =
        reducedMotion ||
        (typeof window !== 'undefined' &&
          window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

      const colors = paletteForParticle(evt.worldParticle, evt.color);
      const rippleId = `${evt.id}_rip`;

      setRipples((prev) => [
        ...prev.slice(-5),
        { id: rippleId, x: evt.x, y: evt.y, color: colors[0], label: evt.label },
      ]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== rippleId));
      }, 650);

      if (prefersReduced) return;

      const baseCount =
        evt.count ??
        (evt.style === 'celebrate'
          ? 24
          : evt.style === 'success' || evt.style === 'snap'
            ? 16
            : evt.style === 'trail'
              ? 5
              : 9);

      const shape = shapeForParticle(evt.worldParticle, evt.style);
      const nextParticles: ActiveParticle[] = [];

      for (let i = 0; i < baseCount; i++) {
        const angle = (Math.PI * 2 * i) / baseCount + (Math.random() * 0.42 - 0.21);
        const speed =
          evt.style === 'celebrate'
            ? 84 + Math.random() * 110
            : evt.style === 'success' || evt.style === 'pop' || evt.style === 'snap'
              ? 60 + Math.random() * 76
              : 34 + Math.random() * 44;
        const size =
          evt.style === 'celebrate'
            ? 20 + Math.random() * 12
            : evt.style === 'success' || evt.style === 'snap'
              ? 17 + Math.random() * 10
              : evt.style === 'trail'
                ? 11 + Math.random() * 6
                : 14 + Math.random() * 8;
        const durationMs = evt.style === 'celebrate' ? 980 : evt.style === 'success' ? 780 : 640;
        nextParticles.push({
          id: `${evt.id}_p_${i}`,
          x: evt.x,
          y: evt.y,
          dx: Math.cos(angle) * speed,
          dy: Math.sin(angle) * speed - (evt.style === 'celebrate' ? 44 : 26),
          size,
          color: colors[i % colors.length],
          shape:
            (evt.style === 'celebrate' || evt.style === 'success') && i % 2 === 0
              ? 'star'
              : shape,
          durationMs,
          rotateDeg: Math.round((Math.random() - 0.5) * 280),
        });
      }

      const ids = new Set(nextParticles.map((p) => p.id));
      setParticles((prev) => [...prev, ...nextParticles].slice(-MAX_PARTICLES));
      window.setTimeout(() => {
        setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
      }, evt.style === 'celebrate' ? 1020 : 820);
    });

    return unsub;
  }, [reducedMotion]);

  if (particles.length === 0 && ripples.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      aria-hidden="true"
      data-effects-layer="true"
    >
      {ripples.map((r) => (
        <div
          key={r.id}
          className="lea-fx-ripple fixed -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${r.x}px`, top: `${r.y}px` }}
        >
          <span
            className="block h-14 w-14 rounded-full border-4 opacity-80"
            style={{ borderColor: r.color }}
          />
          {r.label && (
            <span className="lea-fx-float-label absolute left-1/2 top-0 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-full bg-white/95 px-2.5 py-0.5 text-sm font-extrabold text-slate-800 shadow-md">
              {r.label}
            </span>
          )}
        </div>
      ))}

      {particles.map((p) => (
        <div
          key={p.id}
          className="lea-fx-particle fixed -translate-x-1/2 -translate-y-1/2"
          style={
            {
              left: `${p.x}px`,
              top: `${p.y}px`,
              '--fx-dx': `${p.dx.toFixed(1)}px`,
              '--fx-dy': `${p.dy.toFixed(1)}px`,
              '--fx-rot': `${p.rotateDeg}deg`,
              animationDuration: `${p.durationMs}ms`,
            } as React.CSSProperties
          }
        >
          {renderShape(p)}
        </div>
      ))}
    </div>
  );
};
