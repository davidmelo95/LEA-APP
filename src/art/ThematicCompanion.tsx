import { WardrobeLayer } from './WardrobeArt';
import type { WardrobeSelection } from '../types/lea';
import { ALL_WEARABLES,wearableColor } from '../data/motivation';
import { getPet } from '../data/pets';
import React, { useState } from 'react';
import { WORLDS } from '../data/worlds';
import { CompanionAccessoryId, CompanionId, CompanionMood, WorldId } from '../types/lea';


interface Props {
  companionId?: CompanionId;
  worldId: WorldId;
  mood?: CompanionMood;
  accessory?: CompanionAccessoryId;
  outfitId?: 'auto'|WorldId;
  wardrobe?: WardrobeSelection;
  personalized?: boolean;
  decorative?: boolean;
  reducedMotion?: boolean;
  onTap?: () => void;
  className?: string;
}

type CostumeVariant =
  | 'fairy'
  | 'mermaid'
  | 'winter'
  | 'forest'
  | 'royal'
  | 'hero'
  | 'space'
  | 'explorer'
  | 'builder'
  | 'rainbow' | 'personal';

function getWorldCostume(worldId: WorldId): CostumeVariant {
  switch (worldId) {
    case 'hadas':
    case 'deseos':
    case 'luciernagas':
    case 'monstruos':
      return 'fairy';
    case 'sirenas':
    case 'submarinos':
      return 'mermaid';
    case 'hielo':
    case 'ninja':
      return 'winter';
    case 'bosque':
    case 'arquera':
    case 'guerreraDragon':
      return 'forest';
    case 'baile':
    case 'biblioteca':
    case 'suenos':
    case 'milEstrellas':
    case 'caballeros':
      return 'royal';
    case 'heroes':
    case 'detectives':
    case 'trueno':
    case 'legendarios':
    case 'campeones':
      return 'hero';
    case 'espacio':
    case 'estrellasGuardianes':
    case 'robots':
      return 'space';
    case 'dinosaurios':
    case 'oceano':
    case 'reinoDragones':
    case 'plataformas':
      return 'explorer';
    case 'velocidad':
    case 'juguetes':
    case 'construccion':
      return 'builder';
    case 'criaturas':
    default:
      return 'rainbow';
  }
}

/**
 * Exact approved Fantasía contemporánea animated storybook companion from LEA_diseno_aprobado.html,
 * enhanced with natural eye-blinking, gentle tap reaction, equipped accessory support,
 * and thematic costumes for all 32 worlds.
 */
export const ThematicCompanion: React.FC<Props> = ({
  worldId,
  companionId,
  mood = 'idle',
  accessory = 'none',
  outfitId = 'auto',
  wardrobe,
  personalized = false,
  decorative = false,
  reducedMotion = false,
  onTap,
  className = '',
}) => {
  const [tickled, setTickled] = useState(false);
  const world = WORLDS[worldId] ?? WORLDS.hadas;
  const pet=getPet(companionId);
  const costumeWorld=outfitId==='auto'?world:(WORLDS[outfitId]??world);
  const costume:CostumeVariant = personalized?'personal':getWorldCostume(costumeWorld.id);
  const selection=personalized?wardrobe:undefined;
  const garment=ALL_WEARABLES.find(item=>item.id===selection?.clothes?.id&&item.slot==='clothes');
  const cloth=garment?wearableColor(garment,selection?.clothes?.color??0):personalized?pet.accent:costumeWorld.palette.cloth;
  const backItem=ALL_WEARABLES.find(item=>item.id===selection?.back?.id&&item.slot==='back');
  const Wrapper=decorative?'div':'button';
  const oldAccessory=wardrobe?'none':accessory;
  const isHappy = tickled || mood === 'happy' || mood === 'celebrate';

  const handleClick = () => {
    setTickled(true);
    window.setTimeout(() => setTickled(false), 950);
    onTap?.();
  };

  return (
    <Wrapper
      type={decorative?undefined:'button'}
      onClick={decorative?undefined:handleClick}
      aria-label={decorative?undefined:`Saludar a ${pet.name} en ${world.name}`}
      data-pet-id={pet.id}
      data-outfit-id={outfitId}
      className={`group relative mx-auto block border-0 bg-transparent p-0 focus-visible:rounded-3xl ${className}`}
      data-companion-world={world.id}
      data-companion-costume={costume}
    >
      <svg
        viewBox="0 0 180 150"
        className={`lea-mascot-svg overflow-visible ${
          reducedMotion ? '' : tickled ? 'animate-lea-bounce' : 'animate-lea-bob'
        }`}
        role="img"
        aria-hidden="true"
      >
        {/* Soft ground shadow */}
        <ellipse cx="90" cy="137" rx="50" ry="8" fill="#4f6766" opacity="0.14" />

        {/* BACK COSTUME LAYERS (wings, cape) */}
        {(!selection?.back && (costume === 'fairy' || oldAccessory === 'alas')) && (
          <g>
            <path
              d="M73 114Q11 70 35 43Q65 27 87 87Q109 27 145 43Q165 69 109 114Z"
              fill={costumeWorld.id === 'luciernagas' ? '#d4eef0' : '#d1bce8'}
              stroke="#b4a0cf"
              strokeWidth="1.5"
            />
            <path
              d="M38 47L86 101M143 47L95 101"
              stroke="#f8ecff"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        )}

        {(!selection?.back && (costume === 'hero' || oldAccessory === 'capa')) && (
          <path
            d="M62 106 L34 132 Q90 124 146 132 L118 106 Z"
            fill="#df8888"
            stroke="#c16c6c"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        )}

        <WardrobeLayer selection={selection} layer="back" species={pet.species} fur={pet.fur}/>
        {/* Torso / tunic tinted to active world cloth */}
        <ellipse cx="90" cy="116" rx="31" ry="23" fill={cloth} />
        <WardrobeLayer selection={selection} layer="clothes" species={pet.species} fur={pet.fur}/>

        {/* Shared rounded storybook face, species-specific silhouettes. Luna keeps original geometry. */}
        {pet.species==='rabbit'&&<g>
          <ellipse cx="70" cy="37" rx="12" ry="30" transform="rotate(-15 70 37)" fill="#e5c5ac"/>
          <ellipse cx="110" cy="37" rx="12" ry="30" transform="rotate(15 110 37)" fill="#e5c5ac"/>
          <ellipse cx="70" cy="36" rx="5" ry="19" transform="rotate(-15 70 36)" fill="#efc4cb"/>
          <ellipse cx="110" cy="36" rx="5" ry="19" transform="rotate(15 110 36)" fill="#efc4cb"/>
        </g>}
        {pet.species==='cat'&&<g><path d="M50 67Q44 35 51 23Q69 24 80 52M100 52Q112 24 129 23Q136 40 130 67" fill={pet.detail}/><path d="M55 48L55 32 70 48M110 48L125 32 125 48" fill="#efbec3"/><path d="M116 126Q148 129 145 103" stroke={pet.fur} strokeWidth="10" strokeLinecap="round" fill="none"/></g>}
        {pet.species==='bear'&&<g>{[55,125].map(x=><g key={x}><circle cx={x} cy="49" r="18" fill={pet.detail}/><circle cx={x} cy="49" r="10" fill="#e9bdbc"/></g>)}</g>}
        {pet.species==='dog'&&<g><path d="M58 46Q30 37 27 72Q25 96 42 99Q54 95 60 70M122 46Q150 37 153 72Q155 96 138 99Q126 95 120 70" fill={pet.detail}/><path d="M116 126Q140 132 147 114" fill="none" stroke={pet.detail} strokeWidth="9" strokeLinecap="round"/></g>}
        {pet.species==='lion'&&<g><path d="M90 28Q102 20 112 34Q132 28 140 48Q157 53 148 72Q160 91 143 104Q139 125 115 122Q90 138 67 122Q44 125 38 104Q20 93 32 73Q23 52 40 47Q48 29 69 34Q77 22 90 28Z" fill="#c58d5e"/><circle cx="55" cy="45" r="14" fill={pet.fur}/><circle cx="125" cy="45" r="14" fill={pet.fur}/><circle cx="55" cy="45" r="7" fill="#d99b8c"/><circle cx="125" cy="45" r="7" fill="#d99b8c"/></g>}
        {pet.species==='dino'&&<g>
 <path d="M112 123Q139 133 151 112Q155 107 157 113Q160 139 124 140Z" fill="#82b69a"/>
 <ellipse cx="70" cy="136" rx="13" ry="7" fill="#8bbfa2"/><ellipse cx="109" cy="136" rx="13" ry="7" fill="#8bbfa2"/>
 <path d="M53 66Q38 54 50 44Q55 39 65 46Q61 28 72 28Q83 28 86 40Q93 20 103 27Q111 32 109 43Q127 33 134 45L127 66Z" fill="#7bac87"/>
 {!garment&&<ellipse cx="90" cy="127" rx="16" ry="9" fill="#e9edbf"/>}
 </g>}
        {pet.species==='dino'?<g><path d="M47 79Q40 47 69 40Q95 33 117 47Q135 60 135 84Q147 102 129 112Q91 126 54 110Q38 103 47 79Z" fill="#a6d0ad"/><ellipse cx="90" cy="96" rx="34" ry="17" fill="#dbe8ba"/><circle cx="85" cy="86" r="1.8" fill="#66866a"/><circle cx="95" cy="86" r="1.8" fill="#66866a"/></g>:<rect x="49" y="49" width="82" height="66" rx="32" fill={pet.fur}/>} 
        {pet.species==='dog'&&<path d="M52 71Q52 51 74 51Q86 68 70 88Q54 94 52 71Z" fill={pet.detail} opacity=".55"/>}
        {['dog','bear','lion'].includes(pet.species)&&<ellipse cx="90" cy="91" rx="21" ry="15" fill="#fff1dc" opacity=".62"/>}
        {pet.species==='dino'&&<g fill={pet.detail} opacity=".65"><circle cx="61" cy="62" r="3"/><circle cx="69" cy="57" r="2.5"/><circle cx="118" cy="61" r="3"/></g>}
        {pet.species==='cat'&&<g stroke="#986f61" strokeWidth="1.4" strokeLinecap="round"><path d="M50 85l-11 -3M50 90l-11 2M130 85l11 -3M130 90l11 2"/></g>}
        {!personalized&&pet.group==='nina'&&pet.species!=='rabbit'&&<g transform="translate(126 48)"><path d="M0 0Q-14 -11 -15 -1Q-16 9 0 3Q16 10 15 -1Q14 -11 0 0Z" fill="#dca2ba"/><circle r="4" fill="#f3d3a1"/></g>}

        {/* Eyes with natural blink or happy arcs */}
        {isHappy ? (
          <g stroke="#524c55" strokeWidth="2.8" fill="none" strokeLinecap="round">
            <path d="M70 79 Q76 72 82 79" />
            <path d="M99 79 Q105 72 111 79" />
          </g>
        ) : (
          <g className={reducedMotion ? '' : 'animate-lea-blink'}>
            <ellipse cx="76" cy="77" rx="3.5" ry="4.5" fill="#524c55" />
            <ellipse cx="105" cy="77" rx="3.5" ry="4.5" fill="#524c55" />
            <circle cx="74.8" cy="75.5" r="1.2" fill="#ffffff" />
            <circle cx="103.8" cy="75.5" r="1.2" fill="#ffffff" />
          </g>
        )}

        {/* Nose, smile, rosy cheeks */}
        {pet.species!=='dino'&&<ellipse cx="90" cy="87" rx="4" ry="3" fill="#b38383" />}
        {isHappy ? (
          <path d="M82 93 Q90 103 98 93" stroke="#796068" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M84 94 Q90 100 96 94" stroke="#796068" strokeWidth="2" fill="none" strokeLinecap="round" />
        )}
        <ellipse cx="65" cy="88" rx="7" ry="4" fill="#e8a9a4" opacity={isHappy ? 0.95 : 0.85} />
        <ellipse cx="116" cy="88" rx="7" ry="4" fill="#e8a9a4" opacity={isHappy ? 0.95 : 0.85} />

        {/* FRONT WORLD-THEMATIC GEAR */}
        {!selection?.neck && costume === 'winter' && (
          <g>
            <path
              d="M65 110Q90 122 115 110M104 116L113 136"
              stroke="#9bb4dc"
              strokeWidth="9"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="122" cy="54" r="5" fill="#eaf6ff" stroke="#9bb4dc" strokeWidth="1.5" />
          </g>
        )}

        {costume === 'mermaid' && (
          <g>
            <path
              d="M90 123Q120 101 145 121Q129 141 112 129M143 122Q161 103 167 120Q158 140 143 122"
              fill="#80bfbe"
            />
            <circle cx="122" cy="55" r="5.5" fill="#eab5c9" />
            <circle cx="122" cy="55" r="2.2" fill="#fff0de" />
          </g>
        )}

        {!selection?.head && costume === 'fairy' && (
          <path
            d="M119 52L121 42 130 37 131 47 139 52 130 57 126 65 123 57Z"
            fill="#edcf85"
          />
        )}

        {!selection?.head && costume === 'forest' && (
          <g transform="translate(120 50)">
            <ellipse cx="-6" cy="2" rx="7" ry="4" transform="rotate(-24 -6 2)" fill="#85b98e" />
            <ellipse cx="6" cy="2" rx="7" ry="4" transform="rotate(24 6 2)" fill="#85b98e" />
            <circle cx="0" cy="0" r="5" fill="#e8a0bc" />
            <circle cx="0" cy="0" r="2.2" fill="#f7d687" />
          </g>
        )}

        {!selection?.head && costume === 'royal' && (
          <g transform="translate(90 48)">
            <path
              d="M-16 4 L-12 -10 L0 -2 L12 -10 L16 4 Z"
              fill="#f1ca6f"
              stroke="#cfa145"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="0" cy="-2" r="2.4" fill="#e496b4" />
          </g>
        )}

        {costume === 'hero' && (
          <g>
            <circle cx="90" cy="118" r="9" fill="#fffdf7" />
            <path
              d="M90 111 L92.2 115.6 L97.2 116.2 L93.5 119.5 L94.4 124.2 L90 121.8 L85.6 124.2 L86.5 119.5 L82.8 116.2 L87.8 115.6 Z"
              fill="#e9b858"
            />
          </g>
        )}

        {costume === 'space' && (
          <g>
            <path
              d="M46 82 A44 44 0 0 1 134 82"
              fill="rgba(220, 240, 255, 0.2)"
              stroke="#9ec2e4"
              strokeWidth="3"
            />
            <circle cx="90" cy="118" r="6" fill="#f5d57c" />
          </g>
        )}

        {!selection?.neck && costume === 'explorer' && (
          <g>
            <path
              d="M66 109 Q90 121 114 109"
              stroke="#d99f6c"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="90" cy="118" r="5" fill="#f2d07c" />
          </g>
        )}

        {!selection?.head && costume === 'builder' && (
          <g transform="translate(90 49)">
            <path d="M-20 4 C-20 -12 20 -12 20 4 Z" fill="#f1c766" stroke="#cca041" strokeWidth="1.5" />
            <rect x="-24" y="2" width="48" height="5" rx="2.5" fill="#e3b450" />
          </g>
        )}

        {!selection?.head && costume === 'rainbow' && (
          <g transform="translate(122 52)">
            <path d="M-12 6 A12 12 0 0 1 12 6" fill="none" stroke="#e9a4ad" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M-8 6 A8 8 0 0 1 8 6" fill="none" stroke="#f3cf88" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M-4 6 A4 4 0 0 1 4 6" fill="none" stroke="#9ecae4" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        )}

        {/* EQUIPPED PLAYER ACCESSORY (preserves unlockable Tesoros accessories) */}
        {oldAccessory === 'lentes' && (
          <g stroke="#524c55" strokeWidth="2.2" fill="rgba(205,234,251,0.38)">
            <rect x="64" y="70" width="22" height="14" rx="5" />
            <rect x="94" y="70" width="22" height="14" rx="5" />
            <line x1="86" y1="77" x2="94" y2="77" />
          </g>
        )}
        {oldAccessory === 'corona' && costume !== 'royal' && (
          <g transform="translate(90 48)">
            <path d="M-15 4 L-11 -9 L0 -2 L11 -9 L15 4 Z" fill="#f1ca6f" stroke="#cfa145" strokeWidth="1.5" />
          </g>
        )}
        {oldAccessory === 'flor' && costume !== 'forest' && (
          <g transform="translate(122 54)">
            <circle cx="0" cy="0" r="6" fill="#e8a0bc" />
            <circle cx="0" cy="0" r="2.8" fill="#f7d687" />
          </g>
        )}
        {oldAccessory === 'sombrero' && (
          <g transform="translate(90 48)">
            <ellipse cx="0" cy="4" rx="22" ry="5" fill="#9c82c7" />
            <path d="M-12 3 L0 -22 L12 3 Z" fill="#8267b0" />
            <circle cx="0" cy="-8" r="2.5" fill="#f5d57c" />
          </g>
        )}
        {(oldAccessory === 'medalla' || oldAccessory === 'estrella') && (
          <g transform="translate(90 120)">
            <circle r="7" fill="#f1ca6f" stroke="#cfa145" strokeWidth="1.5" />
          </g>
        )}
        {oldAccessory === 'mochila' && <g><rect x="115" y="106" width="23" height="29" rx="8" fill="#a3b99a" stroke="#72937b" strokeWidth="1.5"/><rect x="119" y="120" width="15" height="10" rx="3" fill="#d9e3b6"/><path d="M115 110Q105 118 109 135" stroke="#72937b" strokeWidth="4" fill="none"/></g>}
        {oldAccessory === 'casco' && costume !== 'space' && <g><path d="M44 83A46 46 0 0 1 136 83V95" stroke="#9ec2e4" strokeWidth="5" fill="none"/><path d="M52 103Q90 122 128 103" stroke="#c4dbea" strokeWidth="6" fill="none"/></g>}
        {oldAccessory === 'varita' && (
          <g transform="translate(136 96) rotate(22)">
            <line x1="0" y1="22" x2="0" y2="0" stroke="#d594b7" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M0 -10 L3 -3 L10 -2 L4 3 L6 10 L0 6 L-6 10 L-4 3 L-10 -2 L-3 -3 Z" fill="#f5d57c" />
          </g>
        )}
        {backItem?.shape==='pack'&&<g fill="none" stroke={wearableColor(backItem,selection?.back?.color??0)} strokeWidth="3.5" strokeLinecap="round"><path d="M68 114Q65 125 70 132M112 114Q115 125 110 132"/></g>}
        <WardrobeLayer selection={selection} layer="front" species={pet.species} fur={pet.fur}/>
      </svg>
    </Wrapper>
  );
};
