import React, { useId, useMemo } from 'react';
import type { WorldId } from '../../types/lea';
import { FAIRY_FOREST_ART } from './FairyForestArt';

/** Only local, reviewed artwork may enter this registry. No remote or user-provided markup. */
const ORGANIC_SCENES: Partial<Record<WorldId, { art: string; viewBox: string }>> = {
  hadas: { art: FAIRY_FOREST_ART, viewBox: '0 0 1000 562' },
};
export const ORGANIC_WORLD_IDS = ['hadas'] as const;
export type OrganicWorldId = typeof ORGANIC_WORLD_IDS[number];

/** Reusable composition layer. Uniform SVG scaling, instance-safe definitions and no raster fallback.
 * The parent panorama keeps viewport geometry. Each authored scene has its own safe center.
 * CSS movement is inherited from the stage's reduced-motion / visibility settings.
 */
export function OrganicScene({worldId, width, height}: {worldId: OrganicWorldId; width: number; height: number}) {
  const prefix = 'lea-organic-' + useId().replace(/[^a-zA-Z0-9_-]/g, '') + '-';
  const scene = ORGANIC_SCENES[worldId]!;
  const art = useMemo(() => scene.art.replace(/(id="|href="#|url\(#)art-/g, '$1' + prefix), [scene.art, prefix]);
  return <svg data-organic-scene={worldId} x={0} y={0} width={width} height={height} viewBox={scene.viewBox}
    preserveAspectRatio="xMidYMid slice" overflow="hidden" aria-hidden="true" dangerouslySetInnerHTML={{__html: art}} />;
}
