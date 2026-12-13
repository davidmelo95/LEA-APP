import React, { useState } from 'react';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { audioEngine } from '../audio/audioEngine';
import { WorldId, WorldObjectKind } from '../types/lea';

interface Props {
  worldId: WorldId;
}

interface ScenicPropDef {
  id: string;
  label: string;
  objectKind: WorldObjectKind;
  positionClass: string;
  floatDelay: string;
  reactionText: string;
}

const PROPS_BY_WORLD: Record<WorldId, ScenicPropDef[]> = {
  sirenas: [
    { id: 'clam', label: 'Concha marina interactiva', objectKind: 'concha', positionClass: 'left-3 bottom-6', floatDelay: '0s', reactionText: '¡Burbujas!' },
    { id: 'fish', label: 'Pez curioso', objectKind: 'pez', positionClass: 'right-4 bottom-8', floatDelay: '1.2s', reactionText: '¡Glup!' },
  ],
  hielo: [
    { id: 'penguin', label: 'Pingüino saludando', objectKind: 'pinguino', positionClass: 'left-3 bottom-6', floatDelay: '0.2s', reactionText: '¡Hola!' },
    { id: 'crystal', label: 'Cristal de aurora', objectKind: 'cristal', positionClass: 'right-4 bottom-8', floatDelay: '1.1s', reactionText: '¡Brilla!' },
  ],
  bosque: [
    { id: 'flower', label: 'Flor mágica del bosque', objectKind: 'florMagica', positionClass: 'left-3 bottom-6', floatDelay: '0s', reactionText: '¡Florece!' },
    { id: 'butterfly', label: 'Mariposa viajera', objectKind: 'mariposa', positionClass: 'right-4 bottom-10', floatDelay: '0.9s', reactionText: '¡Aleteo!' },
  ],
  luciernagas: [
    { id: 'lantern', label: 'Farol brillante', objectKind: 'farol', positionClass: 'left-3 bottom-6', floatDelay: '0.3s', reactionText: '¡Luz!' },
    { id: 'firefly', label: 'Luciérnaga dorada', objectKind: 'luciernaga', positionClass: 'right-4 bottom-10', floatDelay: '1.4s', reactionText: '¡Chispa!' },
  ],
  baile: [
    { id: 'crown', label: 'Corona brillante', objectKind: 'coronaFloral', positionClass: 'left-3 bottom-6', floatDelay: '0.1s', reactionText: '¡Gala!' },
    { id: 'pearl', label: 'Perla musical', objectKind: 'perla', positionClass: 'right-4 bottom-8', floatDelay: '1.0s', reactionText: '¡Danza!' },
  ],
  biblioteca: [
    { id: 'quill', label: 'Pincel de cuentos', objectKind: 'pincel', positionClass: 'left-3 bottom-6', floatDelay: '0.2s', reactionText: '¡Magia!' },
    { id: 'moon', label: 'Luna lectora', objectKind: 'luna', positionClass: 'right-4 bottom-8', floatDelay: '1.3s', reactionText: '¡Cuento!' },
  ],
  heroes: [
    { id: 'shield', label: 'Escudo estelar', objectKind: 'escudo', positionClass: 'left-3 bottom-6', floatDelay: '0s', reactionText: '¡Poder!' },
    { id: 'bolt', label: 'Rayo de energía', objectKind: 'rayo', positionClass: 'right-4 bottom-8', floatDelay: '0.8s', reactionText: '¡Zas!' },
  ],
  plataformas: [
    { id: 'coin', label: 'Moneda dorada giratoria', objectKind: 'moneda', positionClass: 'left-3 bottom-6', floatDelay: '0.2s', reactionText: '¡Plin!' },
    { id: 'star', label: 'Estrella saltarina', objectKind: 'estrellaPlat', positionClass: 'right-4 bottom-8', floatDelay: '1.1s', reactionText: '¡Salto!' },
  ],
  espacio: [
    { id: 'rocket', label: 'Cohete explorador', objectKind: 'cohete', positionClass: 'left-3 bottom-6', floatDelay: '0.1s', reactionText: '¡Despegue!' },
    { id: 'planet', label: 'Planeta con anillos', objectKind: 'planeta', positionClass: 'right-4 bottom-8', floatDelay: '1.2s', reactionText: '¡Órbita!' },
  ],
  dinosaurios: [
    { id: 'egg', label: 'Huevo de dinosaurio', objectKind: 'huevoDino', positionClass: 'left-3 bottom-6', floatDelay: '0.2s', reactionText: '¡Crac!' },
    { id: 'dino', label: 'Dinosaurio bebé', objectKind: 'dinoBebe', positionClass: 'right-4 bottom-8', floatDelay: '1.0s', reactionText: '¡Ruar!' },
  ],
  oceano: [
    { id: 'starfish', label: 'Estrella de mar', objectKind: 'estrellaMar', positionClass: 'left-3 bottom-6', floatDelay: '0.2s', reactionText: '¡Splash!' },
    { id: 'coral', label: 'Coral colorido', objectKind: 'coral', positionClass: 'right-4 bottom-8', floatDelay: '1.1s', reactionText: '¡Ola!' },
  ],
  robots: [
    { id: 'sat', label: 'Robot satélite', objectKind: 'satelite', positionClass: 'left-3 bottom-6', floatDelay: '0.1s', reactionText: '¡Bip-bop!' },
    { id: 'medal', label: 'Engranaje invento', objectKind: 'medalla', positionClass: 'right-4 bottom-8', floatDelay: '1.2s', reactionText: '¡Clic!' },
  ],
};

/**
 * Living interactive scenic props placed gently in the bottom-left and bottom-right corners
 * on wider viewports (lg+) so they enrich every world with tactile delight without ever
 * obstructing central gameplay cards.
 */
export const WorldInteractiveProps: React.FC<Props> = ({ worldId }) => {
  const [poppedId, setPoppedId] = useState<string | null>(null);
  const props = PROPS_BY_WORLD[worldId] ?? PROPS_BY_WORLD.sirenas;

  const triggerProp = (prop: ScenicPropDef) => {
    setPoppedId(prop.id);
    audioEngine.playSfx('sparkle');
    setTimeout(() => {
      setPoppedId((curr) => (curr === prop.id ? null : curr));
    }, 950);
  };

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 hidden overflow-hidden xl:block"
      aria-label="Elementos interactivos del escenario"
    >
      {props.map((prop) => {
        const active = poppedId === prop.id;
        return (
          <button
            key={`${worldId}_${prop.id}`}
            type="button"
            data-world-prop={prop.id}
            onClick={() => triggerProp(prop)}
            aria-label={prop.label}
            style={{ animationDelay: prop.floatDelay }}
            className={`pointer-events-auto animate-lea-float fixed ${prop.positionClass} flex flex-col items-center rounded-3xl bg-white/55 p-2.5 shadow-md backdrop-blur-xs transition-transform hover:scale-110 active:scale-95 ${
              active ? 'scale-120 bg-amber-100/90 ring-4 ring-amber-300' : ''
            }`}
          >
            {active && (
              <span className="animate-lea-pop mb-1 rounded-xl bg-amber-400 px-2 py-0.5 text-xs font-bold text-amber-950 shadow-xs">
                {prop.reactionText}
              </span>
            )}
            <WorldObjectArt kind={prop.objectKind} size={52} />
          </button>
        );
      })}
    </div>
  );
};
