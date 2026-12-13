import React, { useState } from 'react';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { audioEngine } from '../audio/audioEngine';
import { WORLDS } from '../data/worlds';
import { emitEffectFromEvent } from '../engine/effectsBus';
import { WorldId, WorldObjectKind } from '../types/lea';

interface Props {
  worldId: WorldId;
  quietAmbient?: boolean;
  gameplayMode?: boolean;
}

interface PropConfig {
  id: string;
  label: string;
  obj: WorldObjectKind;
  reaction: string;
  positionClass: string;
  sfx: 'pop' | 'sparkle' | 'snap';
}

function propsForWorld(worldId: WorldId): PropConfig[] {
  const world = WORLDS[worldId];
  const [o1, o2] = world.objects;

  if (worldId === 'hadas') {
    return [
      {
        id: 'hadas_varita',
        label: 'Tocar varita mágica de hada',
        obj: 'varita',
        reaction: '¡Polvo de hadas!',
        positionClass: 'bottom-2.5 left-2.5 sm:bottom-4 sm:left-4',
        sfx: 'sparkle',
      },
      {
        id: 'hadas_flor',
        label: 'Tocar flor encantada',
        obj: 'florMagica',
        reaction: '¡Pétalos mágicos!',
        positionClass: 'bottom-2.5 right-2.5 sm:bottom-4 sm:right-4',
        sfx: 'pop',
      },
    ];
  }

  return [
    {
      id: `${worldId}_prop_left`,
      label: `Explorar ${world.shortName}`,
      obj: o1,
      reaction: `¡${world.ambientLabel}!`,
      positionClass: 'bottom-2.5 left-2.5 sm:bottom-4 sm:left-4',
      sfx: 'sparkle',
    },
    {
      id: `${worldId}_prop_right`,
      label: `Sorpresa de ${world.shortName}`,
      obj: o2 ?? world.rewardObject,
      reaction: `¡${world.rewardName}!`,
      positionClass: 'bottom-2.5 right-2.5 sm:bottom-4 sm:right-4',
      sfx: 'pop',
    },
  ];
}

/**
 * Interactive scenic world props (§5):
 * Now ALWAYS visible and tappable on mobile, tablets, and desktop (removed `hidden xl:block`!)
 * Positioned in unobtrusive bottom corners so they never cover game answers while making
 * every world feel genuinely alive and interactive.
 */
export const WorldInteractiveProps: React.FC<Props> = ({
  worldId,
  quietAmbient = false,
  gameplayMode = false,
}) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const world = WORLDS[worldId];
  if (quietAmbient) return null;

  const propsList = propsForWorld(worldId);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      aria-label="Elementos interactivos del escenario"
      data-world-props-layer="true"
    >
      {propsList.map((prop, idx) => {
        const isPop = activeId === prop.id;
        const pos = gameplayMode
          ? idx === 0
            ? 'top-[40%] left-1.5 sm:top-auto sm:bottom-3.5 sm:left-3.5'
            : 'top-[40%] right-1.5 sm:top-auto sm:bottom-3.5 sm:right-3.5'
          : prop.positionClass;
        return (
          <div key={prop.id} className={`pointer-events-auto absolute ${pos}`}>
            <button
              type="button"
              data-world-prop={prop.id}
              onClick={(e) => {
                audioEngine.playSfx(prop.sfx);
                emitEffectFromEvent(e, 'celebrate', world.particleType, {
                  label: prop.reaction,
                  count: 10,
                });
                setActiveId(prop.id);
                window.setTimeout(() => setActiveId(null), 900);
              }}
              aria-label={prop.label}
              title={prop.label}
              className={`group relative flex items-center justify-center rounded-full border-2 border-white/90 bg-white/85 shadow-lg backdrop-blur-sm transition-transform hover:scale-110 active:scale-90 ${
                gameplayMode ? 'h-11 w-11 sm:h-13 sm:w-13' : 'h-13 w-13 sm:h-15 sm:w-15'
              } ${isPop ? 'animate-lea-celebrate scale-115 bg-amber-100/95' : 'animate-lea-float'}`}
            >
              <WorldObjectArt kind={prop.obj} size={gameplayMode ? 28 : 38} />
            </button>
          </div>
        );
      })}
    </div>
  );
};
