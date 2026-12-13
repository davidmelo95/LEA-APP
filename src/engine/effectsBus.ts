import type React from 'react';
import { WorldParticleKind } from '../types/lea';

export type EffectStyle =
  | 'tap'
  | 'success'
  | 'celebrate'
  | 'pop'
  | 'snap'
  | 'trail'
  | 'hint'
  | 'encourage';

export interface EffectBurstEvent {
  id: string;
  x: number; // viewport clientX in px
  y: number; // viewport clientY in px
  style: EffectStyle;
  worldParticle?: WorldParticleKind;
  color?: string;
  count?: number;
  label?: string;
}

type Listener = (event: EffectBurstEvent) => void;

const listeners = new Set<Listener>();
let seq = 0;

export function subscribeEffects(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function emitEffect(params: Omit<EffectBurstEvent, 'id'>): void {
  if (typeof window === 'undefined') return;
  seq += 1;
  const evt: EffectBurstEvent = {
    id: `fx_${Date.now()}_${seq}`,
    ...params,
  };
  listeners.forEach((fn) => fn(evt));
}

export function emitEffectFromElement(
  el: HTMLElement | null | undefined,
  style: EffectStyle,
  worldParticle?: WorldParticleKind,
  extra?: Partial<Pick<EffectBurstEvent, 'color' | 'count' | 'label'>>,
): void {
  if (typeof window === 'undefined') return;
  let x = window.innerWidth * 0.5;
  let y = window.innerHeight * 0.45;
  if (el) {
    const rect = el.getBoundingClientRect();
    x = rect.left + rect.width / 2;
    y = rect.top + rect.height / 2;
  }
  emitEffect({ x, y, style, worldParticle, ...extra });
}

export function emitEffectFromEvent(
  e: React.MouseEvent<HTMLElement> | React.PointerEvent<HTMLElement> | undefined,
  style: EffectStyle,
  worldParticle?: WorldParticleKind,
  extra?: Partial<Pick<EffectBurstEvent, 'color' | 'count' | 'label'>>,
): void {
  if (typeof window === 'undefined') return;
  if (e && typeof e.clientX === 'number' && (e.clientX !== 0 || e.clientY !== 0)) {
    emitEffect({ x: e.clientX, y: e.clientY, style, worldParticle, ...extra });
    return;
  }
  emitEffectFromElement(e?.currentTarget as HTMLElement | undefined, style, worldParticle, extra);
}
