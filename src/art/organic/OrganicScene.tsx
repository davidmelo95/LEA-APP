import React, { useId, useMemo, useRef } from 'react';
import { useOrganicInteractions } from './useOrganicInteractions';
import type { WorldId } from '../../types/lea';
import { FAIRY_FOREST_ART } from './FairyForestArt';
import { MERMAID_KINGDOM_ART } from './MermaidKingdomArt';
import { ICE_PALACE_ART } from './IcePalaceArt';
import { OCEAN_ADVENTURE_ART } from './OceanAdventureArt';
import { ENCHANTED_TOWER_ART } from './EnchantedTowerArt';

import { WARRIOR_DRAGON_ART, ENCHANTED_FOREST_ART, ROYAL_BALLROOM_ART, MAGIC_LIBRARY_ART, DREAM_KINGDOM_ART } from './StorybookBlockArt';

import { THOUSAND_STARS_ART } from './ThousandStarsArt';
import { ARCHER_FOREST_ART } from './ArcherForestArt';

import { HERO_CITY_ART, THUNDER_REALM_ART, STAR_GUARDIANS_ART, DETECTIVE_CITY_ART, ROBOT_WORKSHOP_ART } from './AdventureBlockArt';

import { RACING_ART, PLATFORM_REALM_ART, CHAMPION_ISLAND_ART, SPACE_EXPLORERS_ART, DINOSAUR_VALLEY_ART } from './AdventureSecondBlockArt';

import { TOY_ROOM_ART, FRIENDLY_MONSTER_ART, SUBMARINE_EXPLORERS_ART, CONSTRUCTION_CITY_ART, SOCCER_STADIUM_ART } from './AdventureThirdBlockArt';

import { WISH_LAKE_ART, STAR_FRIENDS_ISLAND_ART, LEGENDARY_HEROES_ART, KNIGHTS_CASTLE_ART, MAGICAL_CREATURES_ART } from './FinalBlockArt';

type SceneDefinition = { art: string; width: number; height: number };
/** Only local, reviewed artwork may enter this registry. No remote or user-provided markup. */
const ORGANIC_SCENES: Partial<Record<WorldId, SceneDefinition>> = {
  hadas: { art: FAIRY_FOREST_ART, width: 1000, height: 562 },
  sirenas: { art: MERMAID_KINGDOM_ART, width: 1000, height: 562 },
  hielo: { art: ICE_PALACE_ART, width: 1000, height: 562 },
  oceano: { art: OCEAN_ADVENTURE_ART, width: 1000, height: 562 },
  luciernagas: { art: ENCHANTED_TOWER_ART, width: 1000, height: 562 },
  guerreraDragon: { art: WARRIOR_DRAGON_ART, width: 1000, height: 562 },
  bosque: { art: ENCHANTED_FOREST_ART, width: 1000, height: 562 },
  baile: { art: ROYAL_BALLROOM_ART, width: 1000, height: 562 },
  biblioteca: { art: MAGIC_LIBRARY_ART, width: 1000, height: 562 },
  suenos: { art: DREAM_KINGDOM_ART, width: 1000, height: 562 },
  milEstrellas: { art: THOUSAND_STARS_ART, width: 1000, height: 562 },
  arquera: { art: ARCHER_FOREST_ART, width: 1000, height: 562 },
  heroes: { art: HERO_CITY_ART, width: 1000, height: 562 },
  trueno: { art: THUNDER_REALM_ART, width: 1000, height: 562 },
  estrellasGuardianes: { art: STAR_GUARDIANS_ART, width: 1000, height: 562 },
  detectives: { art: DETECTIVE_CITY_ART, width: 1000, height: 562 },
  robots: { art: ROBOT_WORKSHOP_ART, width: 1000, height: 562 },
  velocidad: { art: RACING_ART, width: 1000, height: 562 },
  plataformas: { art: PLATFORM_REALM_ART, width: 1000, height: 562 },
  campeones: { art: CHAMPION_ISLAND_ART, width: 1000, height: 562 },
  espacio: { art: SPACE_EXPLORERS_ART, width: 1000, height: 562 },
  dinosaurios: { art: DINOSAUR_VALLEY_ART, width: 1000, height: 562 },
  juguetes: { art: TOY_ROOM_ART, width: 1000, height: 562 },
  monstruos: { art: FRIENDLY_MONSTER_ART, width: 1000, height: 562 },
  submarinos: { art: SUBMARINE_EXPLORERS_ART, width: 1000, height: 562 },
  construccion: { art: CONSTRUCTION_CITY_ART, width: 1000, height: 562 },
  ninja: { art: SOCCER_STADIUM_ART, width: 1000, height: 562 },
  deseos: { art: WISH_LAKE_ART, width: 1000, height: 562 },
  reinoDragones: { art: STAR_FRIENDS_ISLAND_ART, width: 1000, height: 562 },
  legendarios: { art: LEGENDARY_HEROES_ART, width: 1000, height: 562 },
  caballeros: { art: KNIGHTS_CASTLE_ART, width: 1000, height: 562 },
  criaturas: { art: MAGICAL_CREATURES_ART, width: 1000, height: 562 },
};
export const ORGANIC_WORLD_IDS = ['hadas','sirenas','hielo','oceano','luciernagas','guerreraDragon','bosque','baile','biblioteca','suenos','milEstrellas','arquera','heroes','trueno','estrellasGuardianes','detectives','robots','velocidad','plataformas','campeones','espacio','dinosaurios','juguetes','monstruos','submarinos','construccion','ninja','deseos','reinoDragones','legendarios','caballeros','criaturas'] as const;
export type OrganicWorldId = typeof ORGANIC_WORLD_IDS[number];

/** Preserve the full height; widen or narrow only the continuous terrain.
 * Detailed artwork remains uniformly scaled and anchored to the relevant edge.
 * The same approved composition is retained at its original aspect ratio.
 */
export function organicFrame(scene: Pick<SceneDefinition, 'width'|'height'>, width: number, height: number) {
  const canvasWidth = scene.height * Math.max(1, width / Math.max(1, height));
  const offset = (scene.width - canvasWidth) / 2;
  const transform = (anchor: string) => {
    if (anchor.startsWith('snow-')) {
      const x = Number(anchor.slice(5));
      if (Number.isFinite(x)) return `translate(${offset + x * (canvasWidth / scene.width - 1)} 0)`;
    }
    switch (anchor) {
      case 'terrain': return `translate(${offset} 0) scale(${canvasWidth / scene.width} 1)`;
      case 'left': return `translate(${offset} 0)`;
      case 'right': return `translate(${-offset} 0)`;
      case 'left-soft': return `translate(${offset * .6} 0)`;
      case 'right-soft': return `translate(${-offset * .6} 0)`;
      default: return 'translate(0 0)';
    }
  };
  return {viewBox: `${offset} 0 ${canvasWidth} ${scene.height}`, transform};
}

/** SVG compositor with isolated ids and no raster fallback.
 * CSS movement inherits the stage's reduced-motion and visibility settings.
 */
export function OrganicScene({worldId, width, height}: {worldId: OrganicWorldId; width: number; height: number}) {
  const prefix = 'lea-organic-' + useId().replace(/[^a-zA-Z0-9_-]/g, '') + '-';
  const scene = ORGANIC_SCENES[worldId]!;
  const frame = useMemo(() => organicFrame(scene,width,height), [scene,width,height]);
  const art = useMemo(() => scene.art
    .replace(/(id="|href="#|url\(#)art-/g, '$1' + prefix)
    .replace(/<g data-organic-anchor="([^"]+)">/g, (_, anchor: string) =>
      `<g data-organic-anchor="${anchor}" transform="${frame.transform(anchor)}">`),
    [scene.art, prefix, frame]);
  const svgRef = useRef<SVGSVGElement>(null);
  useOrganicInteractions(svgRef, art);
  return <svg ref={svgRef} data-organic-scene={worldId} x={0} y={0} width={width} height={height} viewBox={frame.viewBox}
    preserveAspectRatio="xMidYMid meet" overflow="hidden" aria-hidden="true" dangerouslySetInnerHTML={{__html: art}} />;
}
