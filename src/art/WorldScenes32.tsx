import { WorldObjectArt } from './WorldObjectArt';
import { RevisedWorldScene } from './RevisedWorldScenes';
import { REVISED_MOTIFS } from '../data/worldMotifs';
import React from 'react';
import { WorldId, WorldTheme } from '../types/lea';
import { WorldTerrain, WorldEnvironmentDetails, usesCustomTerrain } from './WorldEnvironmentDetails';

interface Props {
  world: WorldTheme;
  isPortrait?: boolean;
  reducedMotion?: boolean;
}

/* ============================================================================
 * REUSABLE FANTASÍA CONTEMPORÁNEA ANIMATED ACTOR PRIMITIVES
 * Soft storybook pastels, organic curves, zero harsh outlines.
 * ========================================================================== */

const ButterflyActor: React.FC<{ x: number; y: number; scale?: number; color?: string; delay?: string }> = ({
  x,
  y,
  scale = 1,
  color = '#c69ed9',
  delay = '0s',
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <g className="animate-lea-actor" style={{ animationDelay: delay }}>
      <path
        d="M0 0Q-25-26-27-5Q-26 15-3 8Q-20 29 0 20Q19 29 5 8Q29 16 28-5Q27-25 0 0Z"
        fill={color}
      />
      <path d="M0-3V17" stroke="#9678ad" strokeWidth="3" strokeLinecap="round" />
    </g>
  </g>
);

const FishActor: React.FC<{ x: number; y: number; scale?: number; flip?: boolean; body?: string; tail?: string; delay?: string }> = ({
  x,
  y,
  scale = 1,
  flip = false,
  body = '#edba8b',
  tail = '#dc9c92',
  delay = '0s',
}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
    <g className="animate-lea-swim" style={{ animationDelay: delay }}>
      <ellipse rx="20" ry="13" fill={body} />
      <path d="M15 0L34-14V14Z" fill={tail} />
      <circle cx="-9" cy="-2" r="2.5" fill="#456a77" />
    </g>
  </g>
);

const BirdActor: React.FC<{ x: number; y: number; color?: string; scale?: number; delay?: string }> = ({
  x,
  y,
  color = '#fffdf8',
  scale = 1,
  delay = '0s',
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <g className="animate-lea-actor" style={{ animationDelay: delay }}>
      <path d="M-16 2 Q-8 -10 0 0 Q8 -10 16 2" fill="none" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
    </g>
  </g>
);

const CloudActor: React.FC<{ x: number; y: number; scale?: number; color?: string; opacity?: number; delay?: string }> = ({
  x,
  y,
  scale = 1,
  color = '#ffffff',
  opacity = 0.72,
  delay = '0s',
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    <g className="animate-lea-cloud" style={{ animationDelay: delay }}>
      <ellipse cx="0" cy="0" rx="28" ry="13" fill={color} />
      <circle cx="-12" cy="-6" r="11" fill={color} />
      <circle cx="8" cy="-8" r="13" fill={color} />
      <circle cx="20" cy="-1" r="9" fill={color} />
    </g>
  </g>
);

const FairySpriteActor: React.FC<{ x: number; y: number; color?: string; delay?: string }> = ({
  x,
  y,
  color = '#f8e6a8',
  delay = '0s',
}) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="animate-lea-actor" style={{ animationDelay: delay }}>
      <ellipse cx="-6" cy="-4" rx="7" ry="4" transform="rotate(-24 -6 -4)" fill="#f4e6ff" opacity="0.88" />
      <ellipse cx="6" cy="-4" rx="7" ry="4" transform="rotate(24 6 -4)" fill="#f4e6ff" opacity="0.88" />
      <circle r="4.5" fill={color} />
    </g>
  </g>
);

const RisingBubbles: React.FC = () => (
  <g fill="none" stroke="#ffffff" strokeWidth="2.4">
    <circle className="animate-lea-bubble-rise" cx="46" cy="270" r="9" style={{ animationDelay: '0s' }} />
    <circle className="animate-lea-bubble-rise" cx="343" cy="145" r="12" style={{ animationDelay: '-2.2s' }} />
    <circle className="animate-lea-bubble-rise" cx="353" cy="400" r="6" style={{ animationDelay: '-4.1s' }} />
    <circle className="animate-lea-bubble-rise" cx="95" cy="490" r="7" style={{ animationDelay: '-1.5s' }} />
    <circle className="animate-lea-bubble-rise" cx="290" cy="320" r="5" style={{ animationDelay: '-3.3s' }} />
  </g>
);

/**
 * Exact 18 continuous top-to-bottom falling snowflakes from LEA_diseno_aprobado.html.
 * Uses CSS keyframes `lea-snowfall` from y=-90 to y=780 so flakes NEVER freeze or float sideways.
 */
const ContinuousSnowfall: React.FC<{ count?: number; width?: number }> = ({ count = 18, width = 390 }) => (
  <g className="lea-snow-layer" data-snow-count={count}>
    {Array.from({ length: count }, (_, i) => {
      const x = (i * 83 + 18) % width;
      const y = -60 + (i % 4) * 15;
      const r = 3 + (i % 3) * 1.6;
      const dur = `${8 + (i % 5)}s`;
      const delay = `-${(i * 0.91).toFixed(2)}s`;
      return (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g
            className="animate-lea-snow"
            style={{ ['--dur' as string]: dur, ['--delay' as string]: delay }}
            stroke="#ffffff"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            <path
              d={`M-${r} 0H${r}M0 -${r}V${r}M-${(r * 0.72).toFixed(1)} -${(r * 0.72).toFixed(1)}L${(r * 0.72).toFixed(1)} ${(r * 0.72).toFixed(1)}M-${(r * 0.72).toFixed(1)} ${(r * 0.72).toFixed(1)}L${(r * 0.72).toFixed(1)} -${(r * 0.72).toFixed(1)}`}
            />
          </g>
        </g>
      );
    })}
  </g>
);

const FallingPetals: React.FC<{ color1: string; color2: string }> = ({ color1, color2 }) => (
  <g>
    {Array.from({ length: 10 }, (_, i) => {
      const x = (i * 41 + 22) % 370;
      const dur = `${10 + (i % 4) * 2}s`;
      const delay = `-${(i * 1.2).toFixed(1)}s`;
      return (
        <g key={i} transform={`translate(${x} -40)`}>
          <g className="animate-lea-snow" style={{ ['--dur' as string]: dur, ['--delay' as string]: delay }}>
            <ellipse rx="5.5" ry="3.2" fill={i % 2 === 0 ? color1 : color2} opacity="0.86" />
          </g>
        </g>
      );
    })}
  </g>
);

const SparkleGroup: React.FC<{ color?: string }> = ({ color = '#fff7dd' }) => (
  <g fill={color} className="animate-lea-twinkle">
    <circle cx="40" cy="109" r="4" />
    <circle cx="310" cy="166" r="4" />
    <circle cx="25" cy="480" r="3" />
    <circle cx="363" cy="400" r="4" />
    <circle cx="195" cy="86" r="3" />
    <circle cx="342" cy="520" r="3.5" />
  </g>
);

/* ============================================================================
 * 32 DISTINCT, UNMISTAKABLE VECTOR WORLD LANDMARKS & LIVING ACTORS
 * Every WorldId has its own unique architectural/natural focal landmark + 6+ actors.
 * ========================================================================== */

function renderWorldLandmarkAndActors(id: WorldId): React.ReactNode {
  switch (id) {
    /* 1. JARDÍN DE LAS HADAS — EXACT APPROVED PROTOTYPE */
    case 'hadas':
      return (
        <g data-landmark="hadas-mushroom-garden">
          {/* Enchanted tree canopy edges */}
          <g fill="#99b8a4">
            <ellipse cx="5" cy="18" rx="62" ry="45" />
            <ellipse cx="372" cy="35" rx="67" ry="43" />
          </g>
          <path d="M0 0H25Q14 110 0 175Z" fill="#ac998b" />
          {/* Floating butterflies + glowing fairy sprites */}
          <ButterflyActor x={52} y={180} color="#c69ed9" delay="0s" />
          <ButterflyActor x={333} y={140} scale={0.75} color="#e5a6c7" delay="-2s" />
          <FairySpriteActor x={118} y={118} delay="-1s" />
          <FairySpriteActor x={274} y={214} delay="-3s" />
          {/* Exact mushroom house */}
          <g transform="translate(349 280)">
            <rect x="-19" y="0" width="38" height="52" rx="5" fill="#f0d7aa" />
            <path d="M-32 0Q0-66 32 0Z" fill="#cc9abd" />
            <circle cx="-9" cy="-18" r="5" fill="#fce6ed" />
            <circle cx="11" cy="-24" r="3.5" fill="#fce6ed" />
            <path d="M-7 52V29Q0 16 7 29V52Z" fill="#a6899b" />
          </g>
          {/* Enchanted garden foreground flowers */}
          <g transform="translate(12 520)">
            <path d="M0 52V0M0 39L26 16" stroke="#639e78" strokeWidth="6" strokeLinecap="round" />
            <circle r="13" fill="#e3b0d0" />
            <circle cx="26" cy="16" r="9" fill="#f6d28d" />
          </g>
          <CloudActor x={125} y={76} scale={0.62} opacity={0.55} />
        </g>
      );

    /* 2. REINO DE LAS SIRENAS — EXACT APPROVED PROTOTYPE */
    case 'sirenas':
      return (
        <g data-landmark="sirenas-coral-palace">
          {/* Underwater light rays */}
          <path d="M0 0H52L173 375H136Z M182 0H214L335 360H306Z" fill="#ffffff" opacity="0.3" />
          {/* Soft distant underwater shell palace */}
          <g transform="translate(200 250)" opacity="0.72">
            <path d="M-64 56 V6 Q-44 -28 -24 6 V56 Z" fill="#9bd0d8" />
            <path d="M-26 56 V-16 Q0 -62 26 -16 V56 Z" fill="#b4e0e6" />
            <path d="M24 56 V6 Q44 -28 64 6 V56 Z" fill="#9bd0d8" />
            <circle cx="0" cy="-62" r="5" fill="#fff3c9" />
            <path d="M-11 56 V32 Q0 18 11 32 V56 Z" fill="#e8f9fb" />
          </g>
          {/* Swimming pastel fish */}
          <FishActor x={42} y={175} body="#edba8b" tail="#dc9c92" delay="0s" />
          <FishActor x={330} y={247} scale={0.9} flip body="#e8b8cb" tail="#d296b1" delay="-2s" />
          <FishActor x={98} y={325} scale={0.62} body="#f0cf8c" tail="#dca678" delay="-3.5s" />
          {/* Coral branches & swaying kelp */}
          <path d="M12 430V278M12 349Q-15 335 1 309M12 387Q47 360 42 329" fill="none" stroke="#d7a0b5" strokeWidth="15" strokeLinecap="round" />
          <path d="M375 430Q335 366 352 285M375 430Q392 350 383 298" fill="none" stroke="#78b8ac" strokeWidth="16" strokeLinecap="round" />
          <RisingBubbles />
        </g>
      );

    /* 3. PALACIO DE HIELO — EXACT APPROVED PROTOTYPE WITH PROMINENT CASTLE + 18 FALLING SNOWFLAKES */
    case 'hielo':
      return (
        <g data-landmark="hielo-crystal-castle">
          {/* The palace rests on a snowy ridge connected to the foreground by a path. */}
          <rect width="390" height="690" fill="#dcebf7" />
          <circle cx="312" cy="112" r="37" fill="#fffaf2" opacity=".8" />
          <path d="M0 310L62 126 113 232 161 100 230 255 292 89 390 303V432H0Z" fill="#b8cce3" />
          <path d="M35 204L62 126 88 181 73 175 61 188 49 178Z M124 193L161 100 197 178 171 161 157 179 146 163Z M255 179L292 89 338 193 304 163 290 174 277 158Z" fill="#f5faff" />
          <path d="M0 333Q71 262 141 294Q196 309 253 283T390 318V690H0Z" fill="#c4deef" />
          <path d="M0 420Q102 335 195 352Q294 319 390 388V690H0Z" fill="#e9f5fc" />
          {/* Castle base and long icy approach share the same ground plane. */}
          <path d="M66 353L112 311 273 311 326 351 284 380 109 381Z" fill="#b6d4e9" />
          <path d="M178 353H213L250 445 218 511 294 690H76L163 510 145 450Z" fill="#c0dce9" />
          <path d="M186 366L173 450 191 510 118 690M204 366L225 446 207 510 263 690" fill="none" stroke="#f4fbff" strokeWidth="3" opacity=".8" />
          <g transform="translate(195 339)" stroke="#91b7d2" strokeWidth="1.2" strokeLinejoin="round">
            {/* Rear towers, buttresses, faceted roofs and front palace wings. */}
            <path d="M-89 0V-120L-63-181 -37-120V0M37 0V-120L63-181 89-120V0" fill="#c5dcef" />
            <path d="M-63-181L-63-120H-37Z M63-181V-120H89Z" fill="#9fbddf" />
            <path d="M-32 0V-166L0-237 32-166V0Z" fill="#d0e8f7" />
            <path d="M0-237V-166H32Z" fill="#a5c5e7" />
            <path d="M-102 0V-88H-57V-105H57V-88H102V0Z" fill="#d2e9f6" />
            <path d="M-110-88L-80-151 -50-88Z M50-88L80-151 110-88Z" fill="#b1cfe9" />
            <path d="M-80-151V-88H-50Z M80-151V-88H110Z" fill="#96b8dc" />
            <path d="M-57-105L0-139 57-105Z" fill="#eef8ff" />
            {[-81,-61,-20,20,61,81].map((x,i)=><path key={x} d={`M${x-6} ${-70+(i%2)*8}v27h12v-27q-6-12-12 0Z`} fill="#f8fdff" />)}
            <path d="M-7-154v31H7v-31Q0-170-7-154Z" fill="#fffdf4" />
            <path d="M-18 0V-32Q0-60 18-32V0Z" fill="#8db9db" />
            <path d="M0-47V0M-18-12H18" fill="none" stroke="#e8f7ff" strokeWidth="2" />
            <path d="M-107 0H107L116 9H-116Z" fill="#eaf6ff" />
          </g>
          {/* Snowbanks overlap the ridge edges, grounding the building. */}
          <path d="M0 400Q54 350 113 359Q90 384 75 421Q34 465 0 450Z M390 389Q342 345 280 359Q322 395 322 432L390 449Z" fill="#f5fbff" />
          <g fill="#acd6ea" stroke="#92bed7" strokeWidth="1.1">
            <path d="M28 504L12 467 24 438 42 463 48 503Z M48 503L45 463 62 445 72 479 65 505Z" />
            <path d="M339 481L330 438 345 414 362 445 360 484Z M361 484L367 452 379 441 386 483Z" />
          </g>
          <g transform="translate(42 558)">
            <ellipse cy="24" rx="30" ry="7" fill="#b9d8e8" opacity=".6"/>
            <circle r="24" fill="#fff"/><circle cy="-32" r="17" fill="#fff"/>
            <path d="M-17-16Q0-9 17-16M9-12L17 3" stroke="#9a90bd" strokeWidth="7" fill="none" strokeLinecap="round"/>
            <circle cx="-5" cy="-34" r="2" fill="#4c657d"/><circle cx="5" cy="-34" r="2" fill="#4c657d"/>
            <path d="M0-29L12-26 0-23Z" fill="#db9864"/>
          </g>
          <ContinuousSnowfall count={24} />
        </g>
      );

    /* 4. BOSQUE ENCANTADO */
    case 'bosque':
      return (
        <g data-landmark="bosque-enchanted-cottage">
          <CloudActor x={90} y={84} scale={0.75} />
          {/* Tall storybook pine silhouettes */}
          <g fill="#7fa884" opacity="0.85">
            <polygon points="36,340 70,180 104,340" />
            <polygon points="300,335 340,175 380,335" />
          </g>
          {/* Woodland cottage */}
          <g transform="translate(200 278)">
            <rect x="-46" y="0" width="92" height="62" rx="8" fill="#f6e7cb" stroke="#ccb48f" strokeWidth="1.8" />
            <path d="M-56 4 L0 -46 L56 4 Z" fill="#cb8b7a" />
            <rect x="24" y="-34" width="12" height="24" rx="2" fill="#b47c6e" />
            <path d="M-12 62 V28 Q0 16 12 28 V62 Z" fill="#9a7b61" />
            <circle cx="-27" cy="28" r="10" fill="#fff5cc" stroke="#b99e77" strokeWidth="2" />
            <circle cx="27" cy="28" r="10" fill="#fff5cc" stroke="#b99e77" strokeWidth="2" />
          </g>
          <BirdActor x={145} y={132} color="#5e8768" />
          <BirdActor x={268} y={108} color="#5e8768" scale={0.8} delay="-2s" />
          <ButterflyActor x={52} y={445} scale={0.78} color="#e5b07c" delay="-1s" />
          <FallingPetals color1="#a5cf9a" color2="#f2cf83" />
        </g>
      );

    /* 5. REINO DE LOS DESEOS */
    case 'deseos':
      return (
        <g data-landmark="deseos-lantern-tower">
          <CloudActor x={74} y={96} scale={0.7} opacity={0.45} />
          {/* Storybook spire tower */}
          <g transform="translate(200 248)">
            <rect x="-28" y="-34" width="56" height="148" rx="6" fill="#f3e5cf" stroke="#ccb99e" strokeWidth="1.6" />
            <path d="M-38 -34 L0 -126 L38 -34 Z" fill="#a88ac4" />
            <path d="M-13 6 Q0 -12 13 6 V36 H-13 Z" fill="#fae39d" />
            <circle cx="0" cy="-126" r="5" fill="#f6d57d" />
          </g>
          {/* Rising golden lanterns */}
          {[
            [62, 220, '0s'],
            [114, 155, '-1.4s'],
            [295, 190, '-2.8s'],
            [338, 285, '-0.9s'],
            [78, 395, '-3.4s'],
            [316, 440, '-2.1s'],
          ].map(([lx, ly, d], i) => (
            <g key={i} transform={`translate(${lx} ${ly})`}>
              <g className="animate-lea-bubble-rise" style={{ animationDelay: String(d) }}>
                <rect x="-8" y="-11" width="16" height="20" rx="5" fill="#fae192" stroke="#d5a64d" strokeWidth="1.4" />
                <ellipse cx="0" cy="0" rx="4" ry="6" fill="#fffdf0" opacity="0.85" />
              </g>
            </g>
          ))}
        </g>
      );

    /* 6. ISLA DE MONSTRUOS AMIGOS */
    case 'monstruos':
      return (
        <g data-landmark="monstruos-crystal-tree">
          {/* Giant glowing willow tree */}
          <g transform="translate(198 258)">
            <path d="M-22 110 Q-16 30 -32 -12 H32 Q16 30 22 110 Z" fill="#8b766c" />
            <ellipse cx="0" cy="-26" rx="92" ry="52" fill="#8bb9b3" opacity="0.82" />
            <ellipse cx="-44" cy="-6" rx="44" ry="34" fill="#9bc9c2" opacity="0.82" />
            <ellipse cx="44" cy="-6" rx="44" ry="34" fill="#9bc9c2" opacity="0.82" />
            {/* Hanging glowing strands */}
            {[-64, -36, -10, 18, 44, 68].map((sx, idx) => (
              <g key={idx}>
                <line x1={sx} y1="6" x2={sx} y2={48 + (idx % 3) * 14} stroke="#d4f4ef" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
                <circle cx={sx} cy={50 + (idx % 3) * 14} r="4.5" fill="#fae596" className="animate-lea-twinkle" />
              </g>
            ))}
          </g>
          <FairySpriteActor x={68} y={195} delay="0s" />
          <FairySpriteActor x={324} y={175} delay="-1.8s" />
          <FairySpriteActor x={56} y={465} delay="-2.9s" />
          <FairySpriteActor x={338} y={485} delay="-0.7s" />
        </g>
      );

    /* 7. SALÓN DE BAILE REAL */
    case 'baile':
      return (
        <g data-landmark="baile-royal-ballroom">
          <rect width="390" height="690" fill="#f4e6ee"/>
          <path d="M0 0H390V78Q195 44 0 78Z" fill="#d9c4e1"/>
          <rect y="410" width="390" height="280" fill="#ead9ce"/>
          <path d="M0 410H390M195 410L40 690M195 410L350 690M195 410V690M0 510H390M0 595H390" stroke="#cbb3bf" strokeWidth="1.5" fill="none"/>
          {[24,142,260].map((x)=><g key={x}>
            <path d={`M${x} 374V162Q${x+42} 71 ${x+84} 162V374Z`} fill="#c9deed" stroke="#c4a7ca" strokeWidth="6"/>
            <path d={`M${x+42} 123V374M${x} 230H${x+84}`} stroke="#f8f3f9" strokeWidth="3"/>
            <path d={`M${x+4} 277Q${x+43} 243 ${x+80} 277V371H${x+4}Z`} fill="#b7cbbb"/>
            <path d={`M${x-6} 116Q${x+29} 148 ${x+5} 280L${x-12} 303V116Z M${x+90} 116Q${x+55} 148 ${x+79} 280L${x+96} 303V116Z`} fill="#d5a8be"/>
          </g>)}
          {[12,130,248,378].map(x=><g key={x}><rect x={x-9} y="88" width="18" height="330" rx="4" fill="#fff8f1"/><path d={`M${x-13} 90H${x+13}M${x-14} 411H${x+14}`} stroke="#d2b6c6" strokeWidth="6" strokeLinecap="round"/></g>)}
          <g transform="translate(195 70)"><g className="animate-lea-sway">
            <path d="M0-70V29M-37 25Q-34 70 0 63Q34 70 37 25M-50 18Q-48 62 0 63Q48 62 50 18" fill="none" stroke="#c5a16b" strokeWidth="3" strokeLinecap="round"/>
            {[-50,-37,0,37,50].map((x,i)=><g key={x} transform={`translate(${x} ${i===2?45:12})`}><rect x="-4" y="-8" width="8" height="15" rx="2" fill="#fffaf0"/><path d="M0-20Q-7-10 0-8Q7-10 0-20Z" fill="#ecc56c" className="animate-lea-twinkle"/></g>)}
            <path d="M0 63L-6 76 0 87 6 76Z" fill="#b6d7e8"/>
          </g></g>
          <ellipse cx="195" cy="560" rx="137" ry="50" fill="#d8b9d3" opacity=".65"/>
          <ellipse cx="195" cy="560" rx="121" ry="39" fill="none" stroke="#f9edf5" strokeWidth="3"/>
          <g transform="translate(130 181)"><rect x="-13" y="-30" width="26" height="78" rx="10" fill="#99765d" stroke="#c6a36b" strokeWidth="3"/><circle cy="-10" r="16" fill="#fff3d9" stroke="#b98c58" strokeWidth="3"/><path d="M0 -10V-22" stroke="#68584c" strokeWidth="2.8" strokeLinecap="round"/><circle cy="-10" r="2" fill="#68584c"/><text y="-23" textAnchor="middle" fontSize="5" fill="#68584c">12</text><rect x="-7" y="11" width="14" height="27" rx="7" fill="#e2c9a8"/><path d="M0 12V29" stroke="#937344" strokeWidth="2"/><circle cy="31" r="5" fill="#e3b96c"/></g>
          <g transform="translate(166 565)"><WorldObjectArt kind="zapatoCristal" size={58}/></g>
        </g>
      );

    /* 8. REINO DEL DRAGÓN DE AGUA */
    case 'guerreraDragon':
      return (
        <g data-landmark="guerreraDragon-pagoda">
          <CloudActor x={305} y={95} scale={0.72} />
          {/* Layered blossom pagoda */}
          <g transform="translate(196 272)">
            <rect x="-46" y="20" width="92" height="48" rx="4" fill="#fff6e9" />
            <path d="M-66 22 Q0 2 66 22 L52 4 H-52 Z" fill="#d9878c" />
            <rect x="-34" y="-22" width="68" height="28" rx="3" fill="#fff6e9" />
            <path d="M-54 -20 Q0 -40 54 -20 L40 -36 H-40 Z" fill="#d9878c" />
            <path d="M-36 -54 Q0 -88 36 -54 Z" fill="#e59ca1" />
            <rect x="-12" y="34" width="24" height="34" rx="10" fill="#a87074" />
          </g>
          {/* Cherry blossom boughs */}
          <path d="M0 130 Q55 152 94 128" stroke="#99776d" strokeWidth="5" fill="none" strokeLinecap="round" />
          <circle cx="38" cy="136" r="14" fill="#f0b6c7" />
          <circle cx="68" cy="144" r="12" fill="#f5cad7" />
          <circle cx="92" cy="126" r="10" fill="#f0b6c7" />
          <BirdActor x={292} y={142} color="#b86d78" />
          <FallingPetals color1="#f5bdd0" color2="#fce0e8" />
        </g>
      );

    /* 9. CASTILLO DE LOS SUEÑOS */
    case 'suenos':
      return (
        <g data-landmark="suenos-storybook-castle">
          <CloudActor x={72} y={90} scale={0.76} />
          <CloudActor x={320} y={115} scale={0.62} delay="-4s" />
          {/* Grand pastel royal castle */}
          <g transform="translate(198 256)">
            <rect x="-78" y="8" width="156" height="84" rx="6" fill="#fff6e8" stroke="#d8c3a5" strokeWidth="1.6" />
            <rect x="-86" y="-24" width="32" height="116" rx="4" fill="#f7ebda" />
            <rect x="54" y="-24" width="32" height="116" rx="4" fill="#f7ebda" />
            <rect x="-24" y="-56" width="48" height="148" rx="4" fill="#fff9ef" />
            <path d="M-92 -24 L-70 -78 L-48 -24 Z" fill="#9fb2de" />
            <path d="M48 -24 L70 -78 L92 -24 Z" fill="#9fb2de" />
            <path d="M-32 -56 L0 -124 L32 -56 Z" fill="#b89ad4" />
            <path d="M0 -124 V-142 L20 -134 L0 -126" fill="#f2cc72" stroke="#f2cc72" strokeWidth="2" />
            <path d="M-18 92 V48 Q0 24 18 48 V92 Z" fill="#d3b497" />
          </g>
          <BirdActor x={108} y={140} color="#7d8fb8" />
          <BirdActor x={294} y={162} color="#7d8fb8" scale={0.82} delay="-1.8s" />
        </g>
      );

    /* 10. PALACIO DE LAS MIL ESTRELLAS */
    case 'milEstrellas':
      return (
        <g data-landmark="milEstrellas-domed-palace">
          {/* Crescent sun/moon aura + Arabian domes */}
          <g transform="translate(198 258)">
            <rect x="-76" y="16" width="152" height="74" rx="6" fill="#faebd2" />
            {/* Onion domes */}
            <path d="M-74 16 Q-54 -44 -34 16 Z" fill="#d9a574" />
            <path d="M34 16 Q54 -44 74 16 Z" fill="#d9a574" />
            <path d="M-36 16 Q0 -84 36 16 Z" fill="#c993c7" />
            <circle cx="0" cy="-42" r="5" fill="#f5d47b" />
            <path d="M-18 90 V42 Q0 20 18 42 V90 Z" fill="#b8849e" />
          </g>
          {/* Floating magic carpet actor */}
          <g transform="translate(76 172)">
            <g className="animate-lea-actor">
              <polygon points="-24,6 -8,-10 24,-4 8,12" fill="#a887c7" stroke="#f2cc72" strokeWidth="2" />
            </g>
          </g>
          <CloudActor x={306} y={96} scale={0.65} color="#fff6e0" />
          <BirdActor x={290} y={176} color="#9e7457" />
        </g>
      );

    /* 11. VALLE DE LA ARQUERA */
    case 'arquera':
      return (
        <g data-landmark="arquera-stone-arch">
          <CloudActor x={84} y={84} scale={0.82} />
          <CloudActor x={308} y={106} scale={0.68} delay="-5s" />
          {/* Celtic stone arch + waterfall stream */}
          <g transform="translate(196 270)">
            <path d="M-64 78 V8 Q0 -52 64 8 V78 H34 V24 Q0 -6 -34 24 V78 Z" fill="#c7cfc5" stroke="#9faaa0" strokeWidth="2" />
            <path d="M-12 24 Q0 52 -6 88 Q8 64 12 24 Z" fill="#a7d7e0" opacity="0.85" />
          </g>
          <BirdActor x={115} y={154} color="#588565" />
          <BirdActor x={286} y={142} color="#588565" scale={0.8} delay="-2s" />
          <FairySpriteActor x={72} y={248} color="#96e0d4" delay="-1.2s" />
          <FairySpriteActor x={324} y={265} color="#96e0d4" delay="-2.8s" />
        </g>
      );

    /* 12. BOSQUE DE LUCIÉRNAGAS */
    case 'luciernagas':
      return (
        <g data-landmark="luciernagas-lily-pond">
          {/* Calm moonlit pond reflection + wooden dock */}
          <ellipse cx="195" cy="340" rx="150" ry="44" fill="#9bc7be" opacity="0.65" />
          <g transform="translate(195 292)">
            <ellipse cx="-68" cy="48" rx="28" ry="11" fill="#77ae87" />
            <circle cx="-68" cy="44" r="7" fill="#eab3c8" />
            <ellipse cx="74" cy="52" rx="32" ry="12" fill="#77ae87" />
            <circle cx="74" cy="48" r="8" fill="#f3d485" />
            {/* Storybook gazebo bridge */}
            <path d="M-46 38 Q0 4 46 38" fill="none" stroke="#a68a73" strokeWidth="9" strokeLinecap="round" />
          </g>
          {/* Floating fireflies */}
          {[
            [62, 180, '0s'],
            [138, 224, '-1.5s'],
            [274, 178, '-2.6s'],
            [334, 260, '-0.8s'],
            [86, 448, '-2.2s'],
            [316, 422, '-3.4s'],
          ].map(([fx, fy, d], i) => (
            <g key={i} transform={`translate(${fx} ${fy})`}>
              <g className="animate-lea-actor" style={{ animationDelay: String(d) }}>
                <circle r="8" fill="#f8e396" opacity="0.35" />
                <circle r="3.8" fill="#fff6c4" />
              </g>
            </g>
          ))}
        </g>
      );

    /* 13. CIUDAD DE HÉROES */
    case 'heroes':
      return (
        <g data-landmark="heroes-skyline">
          <CloudActor x={76} y={84} scale={0.78} />
          <CloudActor x={316} y={96} scale={0.68} delay="-4s" />
          {/* Friendly pastel hero skyline */}
          <g transform="translate(195 268)" fill="#a8bedd" stroke="#85a0c8" strokeWidth="1.5">
            <rect x="-132" y="-12" width="44" height="114" rx="6" />
            <rect x="-78" y="-44" width="52" height="146" rx="6" fill="#b7cae6" />
            <rect x="-18" y="-76" width="54" height="178" rx="8" fill="#c7d8f0" />
            <rect x="44" y="-34" width="48" height="136" rx="6" fill="#b7cae6" />
            <rect x="100" y="-8" width="42" height="110" rx="6" />
            {/* Warm lit windows */}
            <g fill="#fff8de" stroke="none">
              <rect x="-66" y="-26" width="10" height="14" rx="3" />
              <rect x="-48" y="-26" width="10" height="14" rx="3" />
              <rect x="-4" y="-56" width="12" height="16" rx="3" />
              <rect x="14" y="-56" width="12" height="16" rx="3" />
              <rect x="58" y="-16" width="10" height="14" rx="3" />
            </g>
          </g>
          {/* Gliding mini hero kite/cape */}
          <g transform="translate(86 156)">
            <g className="animate-lea-actor">
              <path d="M-14 6 L0 -12 L14 6 L0 2 Z" fill="#e18a87" />
              <circle cx="0" cy="-6" r="4" fill="#fae199" />
            </g>
          </g>
          <BirdActor x={302} y={156} color="#6683b0" />
        </g>
      );

    /* 14. BASE DE DETECTIVES */
    case 'detectives':
      return (
        <g data-landmark="detectives-bridge-towers">
          <CloudActor x={295} y={88} scale={0.72} />
          {/* Twin bridge towers with delicate silk web */}
          <g transform="translate(195 268)">
            <rect x="-112" y="-36" width="38" height="136" rx="6" fill="#b3c4df" />
            <rect x="74" y="-36" width="38" height="136" rx="6" fill="#b3c4df" />
            <path d="M-74 -12 Q0 42 74 -12" fill="none" stroke="#ffffff" strokeWidth="2.4" opacity="0.82" />
            <path d="M-74 16 Q0 62 74 16" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.72" />
            <path d="M-74 44 Q0 76 74 44" fill="none" stroke="#ffffff" strokeWidth="1.8" opacity="0.62" />
            <line x1="0" y1="-26" x2="0" y2="72" stroke="#ffffff" strokeWidth="1.8" opacity="0.7" />
          </g>
          <BirdActor x={122} y={136} color="#5d78a4" />
          <BirdActor x={264} y={148} color="#5d78a4" scale={0.8} delay="-2s" />
        </g>
      );

    /* 15. FORTALEZA DEL TRUENO */
    case 'trueno':
      return (
        <g data-landmark="trueno-rainbow-bridge">
          <CloudActor x={72} y={96} scale={0.8} />
          <CloudActor x={316} y={96} scale={0.76} delay="-3.5s" />
          {/* Golden celestial citadel + pastel rainbow arch */}
          <g transform="translate(196 266)">
            <path d="M-120 72 Q0 -40 120 72" fill="none" stroke="#f3d284" strokeWidth="10" opacity="0.7" />
            <path d="M-112 72 Q0 -30 112 72" fill="none" stroke="#e9a9c2" strokeWidth="8" opacity="0.65" />
            <path d="M-104 72 Q0 -20 104 72" fill="none" stroke="#9fc7e4" strokeWidth="8" opacity="0.65" />
            <rect x="-42" y="-30" width="84" height="96" rx="8" fill="#efe2c4" stroke="#cfb888" strokeWidth="1.8" />
            <polygon points="-24,-30 0,-104 24,-30" fill="#e7c677" />
            <polygon points="-46,-10 -32,-62 -18,-10" fill="#d9b974" />
            <polygon points="18,-10 32,-62 46,-10" fill="#d9b974" />
          </g>
          <BirdActor x={100} y={168} color="#7483ab" />
        </g>
      );

    /* 16. CIUDAD DE ROBOTS */
    case 'robots':
      return (
        <g data-landmark="robots-geodesic-dome">
          <CloudActor x={84} y={88} scale={0.74} />
          {/* Friendly geodesic science dome */}
          <g transform="translate(196 274)">
            <path d="M-92 66 A92 92 0 0 1 92 66 Z" fill="#cde6f4" stroke="#8cb9d4" strokeWidth="2" />
            <path d="M-64 66 Q0 -12 64 66 M-28 66 Q0 -24 28 66 M-84 30 H84 M-68 0 H68" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.78" />
            <circle cx="0" cy="-26" r="10" fill="#f5d57d" />
          </g>
          {/* Hovering friendly drone/bot */}
          <g transform="translate(72 174)">
            <g className="animate-lea-actor">
              <rect x="-14" y="-10" width="28" height="20" rx="8" fill="#9bc2df" />
              <circle cx="-5" cy="0" r="2.5" fill="#fffdf7" />
              <circle cx="5" cy="0" r="2.5" fill="#fffdf7" />
            </g>
          </g>
          <g transform="translate(324 188)">
            <g className="animate-lea-actor" style={{ animationDelay: '-2.2s' }}>
              <circle r="11" fill="#e6c478" />
              <circle r="5" fill="#fffdf7" />
            </g>
          </g>
        </g>
      );

    /* 17. HÉROES LEGENDARIOS */
    case 'legendarios':
      return (
        <g data-landmark="legendarios-star-fort">
          <CloudActor x={78} y={86} scale={0.74} />
          <CloudActor x={312} y={102} scale={0.68} delay="-4s" />
          {/* Star emblem command fort */}
          <g transform="translate(196 270)">
            <path d="M-90 72 V-8 L-58 -24 H58 L90 -8 V72 Z" fill="#d9e5f3" stroke="#99b1cf" strokeWidth="2" />
            <circle cx="0" cy="24" r="28" fill="#8caad4" />
            <circle cx="0" cy="24" r="18" fill="#fffdf7" />
            <path d="M0 10 L4 19 L14 20 L6 27 L8 36 L0 31 L-8 36 L-6 27 L-14 20 L-4 19 Z" fill="#df8888" />
          </g>
          <BirdActor x={118} y={148} color="#5877a3" />
          <BirdActor x={282} y={142} color="#5877a3" scale={0.8} delay="-1.9s" />
        </g>
      );

    /* 18. PISTA DE VELOCIDAD */
    case 'velocidad':
      return (
        <g data-landmark="velocidad-race-loop">
          <CloudActor x={90} y={84} scale={0.72} />
          {/* Sweeping pastel track arch + checkered flags */}
          <g transform="translate(196 276)">
            <path d="M-135 58 Q0 -62 135 58" fill="none" stroke="#e4c2a2" strokeWidth="18" strokeLinecap="round" />
            <path d="M-135 58 Q0 -62 135 58" fill="none" stroke="#fffdf7" strokeWidth="3.5" strokeDasharray="10 10" />
            {/* Moving mini race car along foreground */}
            <g className="animate-lea-vehicle">
              <rect x="-24" y="54" width="48" height="18" rx="8" fill="#e18782" />
              <rect x="-12" y="45" width="24" height="12" rx="5" fill="#d5ecfa" />
              <circle cx="-13" cy="74" r="6" fill="#4f5666" />
              <circle cx="13" cy="74" r="6" fill="#4f5666" />
            </g>
          </g>
          <BirdActor x={294} y={138} color="#b06964" />
        </g>
      );

    /* 19. GALAXIA ESTELAR */
    case 'espacio':
      return (
        <g data-landmark="espacio-ringed-planets">
          {/* Pastel ringed planet + rocket */}
          <g transform="translate(196 226)">
            <ellipse cx="0" cy="8" rx="92" ry="26" transform="rotate(-16 0 8)" fill="none" stroke="#f5dc99" strokeWidth="9" opacity="0.82" />
            <circle r="48" fill="#b79dd9" />
            <path d="M-44 -8 Q0 -20 44 -2" fill="none" stroke="#e7a6c2" strokeWidth="8" opacity="0.65" />
            <path d="M-86 24 Q0 42 86 -10" fill="none" stroke="#f5dc99" strokeWidth="8" strokeLinecap="round" />
          </g>
          <circle cx="68" cy="148" r="20" fill="#9bc9e6" />
          {/* Animated rocket */}
          <g transform="translate(316 176) rotate(-32)">
            <g className="animate-lea-actor">
              <path d="M0 -24 C12 -14 14 4 12 18 H-12 C-14 4 -12 -14 0 -24 Z" fill="#fffdf7" />
              <circle cx="0" cy="-2" r="5.5" fill="#8dc4e6" />
              <path d="M-6 18 L0 32 L6 18 Z" fill="#f3bd73" />
            </g>
          </g>
          <SparkleGroup color="#fff5c9" />
        </g>
      );

    /* 20. GUARDIANES DE LAS ESTRELLAS */
    case 'estrellasGuardianes':
      return (
        <g data-landmark="estrellasGuardianes-orbital-ring">
          {/* Orbital wheel space station */}
          <g transform="translate(196 232)">
            <ellipse cx="0" cy="0" rx="88" ry="30" fill="none" stroke="#c8dcf2" strokeWidth="14" />
            <rect x="-18" y="-44" width="36" height="88" rx="14" fill="#eef6ff" stroke="#99b8dc" strokeWidth="2" />
            <circle cx="0" cy="0" r="14" fill="#8dc4e6" />
            <rect x="-118" y="-12" width="32" height="24" rx="4" fill="#89bedd" />
            <rect x="86" y="-12" width="32" height="24" rx="4" fill="#89bedd" />
          </g>
          {/* Orbiting satellite actor */}
          <g transform="translate(76 154)">
            <g className="animate-lea-actor">
              <rect x="-18" y="-6" width="12" height="12" rx="2" fill="#9bc7e6" />
              <rect x="6" y="-6" width="12" height="12" rx="2" fill="#9bc7e6" />
              <circle r="7" fill="#fffdf7" />
            </g>
          </g>
          <SparkleGroup color="#fff5c9" />
        </g>
      );

    /* 21. MUNDO DE LOS BLOQUES */
    case 'plataformas':
      return (
        <g data-landmark="plataformas-floating-blocks">
          <CloudActor x={76} y={84} scale={0.78} />
          <CloudActor x={312} y={100} scale={0.72} delay="-4s" />
          {/* Floating sunny storybook bricks & pipe hills */}
          <g transform="translate(196 258)">
            <rect x="-86" y="-26" width="44" height="44" rx="10" fill="#f0c86d" stroke="#c99c42" strokeWidth="2" />
            <rect x="-22" y="-26" width="44" height="44" rx="10" fill="#e39d78" stroke="#bf7a56" strokeWidth="2" />
            <rect x="42" y="-26" width="44" height="44" rx="10" fill="#f0c86d" stroke="#c99c42" strokeWidth="2" />
            <circle cx="-64" cy="-4" r="7" fill="#fffdf7" />
            <circle cx="64" cy="-4" r="7" fill="#fffdf7" />
            {/* Floating coin actor */}
            <g className="animate-lea-actor" transform="translate(0 -66)">
              <circle r="16" fill="#f2cc76" stroke="#fff6d4" strokeWidth="2.5" />
            </g>
          </g>
          <BirdActor x={290} y={162} color="#588a68" />
        </g>
      );

    /* 22. VALLE DE LOS DINOSAURIOS */
    case 'dinosaurios':
      return (
        <g data-landmark="dinosaurios-volcano-palms">
          <CloudActor x={78} y={86} scale={0.76} />
          {/* Friendly gentle volcano + palm trees */}
          <g transform="translate(200 264)">
            <path d="M-112 88 L-28 -58 H28 L112 88 Z" fill="#b3a69b" />
            <path d="M-28 -58 Q0 -44 28 -58 L42 -32 Q0 -20 -42 -32 Z" fill="#e5a287" />
            {/* Soft puff clouds rising from volcano */}
            <circle cx="0" cy="-84" r="16" fill="#fff6eb" opacity="0.72" className="animate-lea-bubble-rise" />
            <circle cx="22" cy="-106" r="12" fill="#fff6eb" opacity="0.6" className="animate-lea-bubble-rise" style={{ animationDelay: '-2s' }} />
          </g>
          {/* Friendly long-neck silhouette */}
          <g transform="translate(68 350)" fill="#7bb68a">
            <ellipse cx="0" cy="24" rx="28" ry="18" />
            <path d="M16 14 Q26 -24 34 -34 Q42 -38 44 -28 Q36 -18 28 20 Z" />
          </g>
          <BirdActor x={306} y={146} color="#588565" />
        </g>
      );

    /* 23. CIELO DE DRAGONES */
    case 'reinoDragones':
      return (
        <g data-landmark="reinoDragones-sky-citadel">
          <CloudActor x={84} y={92} scale={0.78} />
          {/* Floating mountain peaks + stone sanctuary */}
          <g transform="translate(198 264)">
            <path d="M-110 86 L-36 -54 L40 86 Z" fill="#c7b2d4" />
            <path d="M-18 86 L52 -74 L120 86 Z" fill="#b59cc8" />
            <rect x="-26" y="-8" width="52" height="62" rx="6" fill="#f5e9dc" />
            <path d="M-32 -8 L0 -46 L32 -8 Z" fill="#d98e8c" />
          </g>
          {/* Friendly gliding baby dragon actor */}
          <g transform="translate(76 164)">
            <g className="animate-lea-dragon">
              <path d="M-24 2 Q-8 -18 0 -4 Q12 -18 24 2 Q10 6 0 12 Q-10 6 -24 2 Z" fill="#d88f9e" />
              <circle cx="14" cy="-2" r="6" fill="#e5a2af" />
            </g>
          </g>
          <SparkleGroup color="#f9e4a8" />
        </g>
      );

    /* 24. BIBLIOTECA ENCANTADA */
    case 'biblioteca':
      return (
        <g data-landmark="biblioteca-arch-hall">
          <CloudActor x={82} y={84} scale={0.78} />
          <CloudActor x={312} y={96} scale={0.7} delay="-3.5s" />
          {/* Storybook enchanted arched library hall */}
          <g transform="translate(196 266)">
            <path d="M-92 84 V-12 Q0 -74 92 -12 V84 Z" fill="#f7eedd" stroke="#d5c1a1" strokeWidth="2" />
            <path d="M-56 84 V14 Q0 -26 56 14 V84 Z" fill="#e9dac2" />
            {/* Warm bookshelves & pastel spines */}
            <rect x="-42" y="20" width="12" height="24" rx="3" fill="#c99ec4" />
            <rect x="-27" y="16" width="12" height="28" rx="3" fill="#92bdd4" />
            <rect x="-12" y="22" width="12" height="22" rx="3" fill="#e6b773" />
            <rect x="4" y="18" width="12" height="26" rx="3" fill="#98c4a0" />
            <rect x="19" y="21" width="12" height="23" rx="3" fill="#e29d9c" />
            <line x1="-46" y1="45" x2="36" y2="45" stroke="#b59777" strokeWidth="3.5" strokeLinecap="round" />
            {/* Rose window */}
            <circle cx="0" cy="-26" r="14" fill="#fae6a8" stroke="#d3b26d" strokeWidth="2" />
          </g>
          {/* Floating open storybook actors */}
          <g transform="translate(68 176)">
            <g className="animate-lea-actor">
              <path d="M-16 4 Q-8 -6 0 2 Q8 -6 16 4 V14 Q8 8 0 14 Q-8 8 -16 14 Z" fill="#fffdf7" stroke="#c3b1d8" strokeWidth="1.6" />
            </g>
          </g>
          <g transform="translate(322 184)">
            <g className="animate-lea-actor" style={{ animationDelay: '-2.1s' }}>
              <path d="M-14 4 Q-7 -5 0 2 Q7 -5 14 4 V13 Q7 8 0 13 Q-7 8 -14 13 Z" fill="#fffdf7" stroke="#b8d4c8" strokeWidth="1.6" />
            </g>
          </g>
          <SparkleGroup color="#fae49e" />
        </g>
      );

    /* 25. MUNDO DE JUGUETES */
    case 'juguetes':
      return (
        <g data-landmark="juguetes-block-castle">
          <CloudActor x={84} y={86} scale={0.75} />
          {/* Pastel wooden building blocks castle */}
          <g transform="translate(196 268)">
            <rect x="-78" y="16" width="52" height="58" rx="8" fill="#9bc2df" />
            <rect x="-26" y="-10" width="52" height="84" rx="8" fill="#f3cd76" />
            <rect x="26" y="16" width="52" height="58" rx="8" fill="#e8a4b8" />
            <polygon points="-78,16 -52,-24 -26,16" fill="#e4948c" />
            <polygon points="-26,-10 0,-56 26,-10" fill="#98c4a0" />
            <polygon points="26,16 52,-24 78,16" fill="#b79dd9" />
          </g>
          {/* Floating balloon actors */}
          <g transform="translate(58 176)">
            <g className="animate-lea-actor">
              <ellipse rx="14" ry="18" fill="#e8a0bc" />
              <line x1="0" y1="18" x2="0" y2="42" stroke="#99879e" strokeWidth="2" />
            </g>
          </g>
          <g transform="translate(332 162)">
            <g className="animate-lea-actor" style={{ animationDelay: '-2.2s' }}>
              <ellipse rx="13" ry="17" fill="#96c7df" />
              <line x1="0" y1="17" x2="0" y2="40" stroke="#99879e" strokeWidth="2" />
            </g>
          </g>
        </g>
      );

    /* 26. EXPEDICIÓN SUBMARINA */
    case 'submarinos':
      return (
        <g data-landmark="submarinos-yellow-sub">
          <path d="M24 0H76L190 365H150Z M210 0H244L350 350H320Z" fill="#ffffff" opacity="0.24" />
          {/* Friendly storybook yellow submarine */}
          <g transform="translate(196 250)">
            <g className="animate-lea-swim">
              <rect x="-12" y="-52" width="24" height="24" rx="6" fill="#dfa858" />
              <ellipse rx="74" ry="36" fill="#f1cd72" stroke="#cca54d" strokeWidth="2.2" />
              <circle cx="-26" cy="0" r="12" fill="#9bd2e8" stroke="#ffffff" strokeWidth="3" />
              <circle cx="8" cy="0" r="12" fill="#9bd2e8" stroke="#ffffff" strokeWidth="3" />
              <circle cx="42" cy="0" r="12" fill="#9bd2e8" stroke="#ffffff" strokeWidth="3" />
              <rect x="-92" y="-12" width="16" height="24" rx="4" fill="#e18c84" />
            </g>
          </g>
          <FishActor x={52} y={168} scale={0.78} body="#e9a9bc" tail="#cf88a0" />
          <FishActor x={332} y={346} scale={0.84} flip body="#edba8b" tail="#dc9c92" delay="-2.4s" />
          <RisingBubbles />
        </g>
      );

    /* 27. CIUDAD EN CONSTRUCCIÓN */
    case 'construccion':
      return (
        <g data-landmark="construccion-friendly-crane">
          <CloudActor x={76} y={84} scale={0.78} />
          <CloudActor x={314} y={98} scale={0.68} delay="-3.5s" />
          {/* Friendly sunny crane & colorful building */}
          <g transform="translate(196 266)">
            <rect x="-82" y="14" width="76" height="72" rx="8" fill="#f7e6c9" stroke="#d5be97" strokeWidth="2" />
            <rect x="28" y="-68" width="16" height="154" rx="4" fill="#f1c86b" />
            <rect x="-46" y="-68" width="128" height="14" rx="5" fill="#f1c86b" />
            <line x1="-18" y1="-54" x2="-18" y2="-16" stroke="#8a7c6d" strokeWidth="2.5" />
            <rect x="-32" y="-16" width="28" height="22" rx="5" fill="#89b8d8" className="animate-lea-actor" />
          </g>
          <BirdActor x={116} y={142} color="#9e7f54" />
        </g>
      );

    /* 28. ARENA DE CAMPEONES */
    case 'campeones':
      return (
        <g data-landmark="campeones-colosseum-flags">
          <CloudActor x={84} y={88} scale={0.74} />
          <CloudActor x={310} y={102} scale={0.66} delay="-4s" />
          {/* Sunny pastel triumph arch + pennants */}
          <g transform="translate(196 268)">
            <path d="M-92 78 V-14 H92 V78 H48 V22 Q0 -14 -48 22 V78 Z" fill="#f6ead6" stroke="#d4c0a1" strokeWidth="2" />
            <polygon points="-86,-14 -86,-56 -56,-42 -86,-28" fill="#e28d88" />
            <polygon points="86,-14 86,-56 56,-42 86,-28" fill="#82b2d8" />
            <circle cx="0" cy="-14" r="14" fill="#f3cd70" />
          </g>
          <BirdActor x={122} y={146} color="#9a7254" />
          <FallingPetals color1="#f5d57c" color2="#e8a4b8" />
        </g>
      );

    /* 29. AVENTURA EN EL OCÉANO */
    case 'oceano':
      return (
        <g data-landmark="oceano-palm-cove">
          <CloudActor x={80} y={86} scale={0.8} />
          {/* Tropical island palm & treasure arch */}
          <g transform="translate(198 278)">
            <ellipse cx="0" cy="56" rx="112" ry="34" fill="#edd9b8" />
            {/* Curving palm trunk */}
            <path d="M-12 52 Q-28 -10 12 -64" fill="none" stroke="#b58d68" strokeWidth="14" strokeLinecap="round" />
            <path d="M12 -64 Q-32 -84 -52 -52 Q-14 -56 12 -64 Z" fill="#7cb88b" />
            <path d="M12 -64 Q56 -84 74 -48 Q38 -56 12 -64 Z" fill="#7cb88b" />
            <path d="M12 -64 Q-12 -102 28 -96 Q24 -76 12 -64 Z" fill="#8dc69b" />
            {/* Cute treasure chest */}
            <rect x="24" y="24" width="38" height="24" rx="6" fill="#c99363" stroke="#f2cc76" strokeWidth="2.5" />
          </g>
          <BirdActor x={108} y={148} color="#4d8a87" />
          <BirdActor x={294} y={136} color="#4d8a87" scale={0.8} delay="-2s" />
        </g>
      );

    /* 30. VALLE NINJA */
    case 'ninja':
      return (
        <g data-landmark="ninja-mountain-sanctuary">
          {/* Tall alpine peaks + cozy timber chalet */}
          <path d="M0 304 L98 118 L194 282 L288 106 L390 304 Z" fill="#b8cbe4" />
          <path d="M98 118 L66 184 L98 168 L130 184 Z M288 106 L252 174 L288 158 L322 174 Z" fill="#ffffff" />
          <g transform="translate(196 292)">
            <rect x="-42" y="0" width="84" height="54" rx="6" fill="#e9d2b5" />
            <path d="M-54 4 L0 -42 L54 4 Z" fill="#ffffff" stroke="#b9d0e6" strokeWidth="2" />
            <rect x="-12" y="18" width="24" height="22" rx="4" fill="#fae39d" />
          </g>
          <ContinuousSnowfall count={14} />
        </g>
      );

    /* 31. REINO DE CABALLEROS */
    case 'caballeros':
      return (
        <g data-landmark="caballeros-prism-spires">
          <CloudActor x={84} y={92} scale={0.72} color="#fff6fb" />
          {/* Faceted rose-lilac crystal palace */}
          <g transform="translate(196 254)">
            <polygon points="0,-124 38,-14 26,86 -26,86 -38,-14" fill="#e7c6ec" stroke="#c39bcc" strokeWidth="1.8" />
            <polygon points="-78,86 -56,-56 -24,86" fill="#cde6f7" stroke="#9fc4e2" strokeWidth="1.6" />
            <polygon points="78,86 56,-56 24,86" fill="#f3cce0" stroke="#d49eb9" strokeWidth="1.6" />
            <polygon points="0,-124 0,86 26,86 38,-14" fill="#d9b2e2" opacity="0.65" />
          </g>
          <FairySpriteActor x={72} y={182} color="#f5d4ef" delay="0s" />
          <FairySpriteActor x={324} y={196} color="#cde6f7" delay="-2s" />
          <SparkleGroup color="#ffffff" />
        </g>
      );

    /* 32. PRADERA DE CRIATURAS */
    case 'criaturas':
    default:
      return (
        <g data-landmark="criaturas-pastel-rainbow">
          <CloudActor x={72} y={182} scale={0.85} />
          <CloudActor x={318} y={182} scale={0.85} delay="-3s" />
          {/* Soft pastel rainbow arch */}
          <g transform="translate(195 292)" fill="none" strokeLinecap="round" opacity="0.78">
            <path d="M-136 0 A136 136 0 0 1 136 0" stroke="#e9a4ad" strokeWidth="13" />
            <path d="M-123 0 A123 123 0 0 1 123 0" stroke="#f3cf88" strokeWidth="13" />
            <path d="M-110 0 A110 110 0 0 1 110 0" stroke="#9fd0a8" strokeWidth="13" />
            <path d="M-97 0 A97 97 0 0 1 97 0" stroke="#9ecae4" strokeWidth="13" />
            <path d="M-84 0 A84 84 0 0 1 84 0" stroke="#c8ace2" strokeWidth="13" />
          </g>
          <ButterflyActor x={64} y={142} scale={0.8} color="#e7a5c2" />
          <ButterflyActor x={324} y={136} scale={0.75} color="#9bc7e6" delay="-2.2s" />
          <BirdActor x={196} y={102} color="#6d8ea6" />
        </g>
      );
  }
}

/**
 * Full-bleed living SVG world stage for all 32 LEA 2.0 worlds.
 * Follows the exact composition of LEA_diseno_aprobado.html in portrait (`0 0 390 690`)
 * and expands harmoniously on wider viewports so landmarks stay well-framed on all 12 resolutions.
 */
export const WorldScenes32: React.FC<Props> = ({ world, isPortrait = true, reducedMotion = false }) => {
  if(REVISED_MOTIFS[world.id])return <RevisedWorldScene world={world} reducedMotion={reducedMotion}/>;
  const { sky, hills } = world.palette;
  const dedicatedScene = world.id === 'hielo' || world.id === 'baile';
  const customTerrain=usesCustomTerrain(world);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${reducedMotion ? 'lea-reduced-motion' : ''}`}
      data-scene-world={world.id}
      aria-hidden="true"
    >
      <svg
        viewBox={isPortrait ? '0 0 390 690' : '0 0 780 690'}
        preserveAspectRatio="xMidYMid slice"
        className="block h-full w-full"
      >
        {/* Dedicated compositions own their ground plane; no generic hills behind interiors. */}
        {dedicatedScene && <rect width={isPortrait ? 390 : 780} height="690" fill={world.id === 'hielo' ? '#dcebf7' : '#f4e6ee'} />}
        {customTerrain && <WorldTerrain world={world} width={isPortrait?390:780}/>}
        {!dedicatedScene && !customTerrain && <>
        {/* Layer 1: Soft pastel sky + gentle sun/moon glow */}
        <rect width={isPortrait ? 390 : 780} height="690" fill={sky} />
        <circle
          cx={isPortrait ? 300 : 620}
          cy="136"
          r="52"
          fill="#fff5d1"
          opacity="0.62"
        />

        {/* Layer 2: Three organic undulating pastel hills */}
        {isPortrait ? (
          <>
            <path d="M0 260Q86 185 195 260T390 217V690H0Z" fill={hills[0]} />
            <path d="M0 416Q88 336 202 410T390 375V690H0Z" fill={hills[1]} />
            <path d="M0 550Q91 480 196 548T390 509V690H0Z" fill={hills[2]} />
          </>
        ) : (
          <>
            <path d="M0 260 Q175 180 390 258 T780 220 V690 H0 Z" fill={hills[0]} />
            <path d="M0 418 Q185 338 395 408 T780 378 V690 H0 Z" fill={hills[1]} />
            <path d="M0 552 Q190 482 390 546 T780 510 V690 H0 Z" fill={hills[2]} />
          </>
        )}

        </>}
        {/* Layer 3: world-specific landmark and animated actors */}
        <g transform={isPortrait ? undefined : dedicatedScene ? 'scale(2 1)' : 'translate(195 0)'}>
          {renderWorldLandmarkAndActors(world.id)}
          <WorldEnvironmentDetails world={world}/>
          {/* Subtle ambient sparkles on every world */}
          {!dedicatedScene && <SparkleGroup />}
        </g>

        {/* Landscape side balance: extra gentle clouds & actors on wide screens */}
        {!isPortrait && !dedicatedScene && !customTerrain && (
          <g>
            <CloudActor x={98} y={118} scale={0.86} opacity={0.62} />
            <CloudActor x={684} y={144} scale={0.8} opacity={0.58} delay="-4.5s" />
            {(world.id === 'hielo' || world.id === 'ninja') && (
              <>
                <g transform="translate(0 0)">
                  <ContinuousSnowfall count={8} width={220} />
                </g>
                <g transform="translate(560 0)">
                  <ContinuousSnowfall count={8} width={220} />
                </g>
              </>
            )}
          </g>
        )}
      </svg>
    </div>
  );
};
