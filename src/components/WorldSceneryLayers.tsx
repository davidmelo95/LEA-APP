import React from 'react';
import { WorldObjectArt } from '../art/WorldObjectArt';
import { WorldTheme } from '../types/lea';

interface Props {
  world: WorldTheme;
  isPortrait: boolean;
  reducedMotion: boolean;
}

/**
 * Rich, custom, orientation-adapted 2.5D cartoon vector architecture & nature scenery
 * ensuring every one of the 32 worlds feels unmistakably alive and differentiated (§14–§16).
 */
export const WorldSceneryLayers: React.FC<Props> = ({ world, isPortrait, reducedMotion }) => {
  const vb = isPortrait ? '0 0 600 1000' : '0 0 1200 650';
  const h = isPortrait ? 1000 : 650;
  const w = isPortrait ? 600 : 1200;

  return (
    <>
      {/* Architectural & Landscape Horizon tailored per sceneFamily */}
      <svg
        className="pointer-events-none fixed inset-0 h-full w-full"
        viewBox={vb}
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        {world.sceneFamily === 'fairy' && (
          <g>
            {/* Golden sun rays */}
            <circle cx={w * 0.82} cy={h * 0.14} r={isPortrait ? 58 : 70} fill="#fef08a" opacity="0.45" />
            <circle cx={w * 0.82} cy={h * 0.14} r={isPortrait ? 38 : 46} fill="#fffbeb" opacity="0.7" />
            {/* Rolling pastel emerald fairy hills */}
            <path
              d={`M0 ${h * 0.78} Q${w * 0.25} ${h * 0.68} ${w * 0.55} ${h * 0.76} T${w} ${h * 0.72} V${h} H0 Z`}
              fill="#6ee7b7"
              opacity="0.55"
            />
            <path
              d={`M0 ${h * 0.86} Q${w * 0.32} ${h * 0.79} ${w * 0.68} ${h * 0.88} T${w} ${h * 0.83} V${h} H0 Z`}
              fill="#34d399"
              opacity="0.65"
            />
            {/* Sparkling waterfall on right */}
            <path
              d={`M${w * 0.85} ${h * 0.73} Q${w * 0.88} ${h * 0.86} ${w * 0.82} ${h} H${w * 0.94} Q${w * 0.96} ${h * 0.86} ${w * 0.91} ${h * 0.72} Z`}
              fill="#bae6fd"
              opacity="0.72"
            />
            {/* Cozy Toadstool Fairy House on left */}
            <g transform={`translate(${w * 0.06}, ${h * 0.7})`}>
              <rect x="18" y="34" width="44" height="46" rx="14" fill="#fef3c7" stroke="#f59e0b" strokeWidth="3" />
              <path d="M2 42 C2 6 78 6 78 42 Z" fill="#f472b6" stroke="#db2777" strokeWidth="3" />
              <circle cx="24" cy="24" r="6" fill="#ffffff" opacity="0.9" />
              <circle cx="52" cy="20" r="7" fill="#ffffff" opacity="0.9" />
              <circle cx="64" cy="33" r="4" fill="#ffffff" opacity="0.9" />
              <path d="M32 80 V58 Q40 50 48 58 V80 Z" fill="#92400e" />
              <circle cx="44" cy="68" r="2.2" fill="#fde047" />
            </g>
          </g>
        )}

        {world.sceneFamily === 'underwater' && (
          <g>
            {/* Shimmering ocean sunbeams from surface */}
            <polygon points={`${w * 0.18},0 ${w * 0.34},0 ${w * 0.16},${h} 0,${h}`} fill="#ffffff" opacity="0.14" />
            <polygon points={`${w * 0.54},0 ${w * 0.7},0 ${w * 0.56},${h} ${w * 0.38},${h}`} fill="#ffffff" opacity="0.12" />
            {/* Sandy ocean floor & coral reef */}
            <path
              d={`M0 ${h * 0.83} Q${w * 0.3} ${h * 0.77} ${w * 0.62} ${h * 0.84} T${w} ${h * 0.8} V${h} H0 Z`}
              fill="#fde68a"
              opacity="0.58"
            />
            {/* Distant underwater mermaid castle silhouette */}
            <g transform={`translate(${w * 0.74}, ${h * 0.66})`} opacity="0.55">
              <rect x="20" y="35" width="70" height="65" rx="8" fill="#a5f3fc" />
              <polygon points="20,35 35,4 50,35" fill="#f472b6" />
              <polygon points="60,35 75,0 90,35" fill="#c084fc" />
              <path d="M46 100 V72 Q55 62 64 72 V100 Z" fill="#0e7490" />
            </g>
          </g>
        )}

        {world.sceneFamily === 'ice' && (
          <g>
            {/* Soft Aurora ribbons */}
            <path
              d={`M0 ${h * 0.18} Q${w * 0.3} ${h * 0.06} ${w * 0.65} ${h * 0.18} T${w} ${h * 0.12}`}
              stroke="#a5f3fc"
              strokeWidth="28"
              strokeLinecap="round"
              fill="none"
              opacity="0.28"
            />
            <path
              d={`M0 ${h * 0.24} Q${w * 0.38} ${h * 0.13} ${w * 0.72} ${h * 0.25} T${w} ${h * 0.2}`}
              stroke="#e9d5ff"
              strokeWidth="18"
              strokeLinecap="round"
              fill="none"
              opacity="0.24"
            />
            {/* Snowy mountains & crystal spires */}
            <polygon points={`0,${h} ${w * 0.24},${h * 0.66} ${w * 0.5},${h}`} fill="#e0f2fe" opacity="0.6" />
            <polygon points={`${w * 0.45},${h} ${w * 0.78},${h * 0.62} ${w * 1.08},${h}`} fill="#bae6fd" opacity="0.55" />
            <path
              d={`M0 ${h * 0.85} Q${w * 0.35} ${h * 0.78} ${w * 0.72} ${h * 0.86} T${w} ${h * 0.82} V${h} H0 Z`}
              fill="#ffffff"
              opacity="0.72"
            />
          </g>
        )}

        {world.sceneFamily === 'space' && (
          <g>
            {/* Nebula clouds */}
            <circle cx={w * 0.22} cy={h * 0.26} r={w * 0.2} fill="#a855f7" opacity="0.16" />
            <circle cx={w * 0.8} cy={h * 0.3} r={w * 0.22} fill="#38bdf8" opacity="0.16" />
            {/* Ringed planet */}
            <g transform={`translate(${w * 0.82}, ${h * 0.2})`}>
              <circle cx="0" cy="0" r="34" fill="#fb923c" opacity="0.85" />
              <ellipse cx="0" cy="2" rx="56" ry="12" fill="none" stroke="#fde047" strokeWidth="5" opacity="0.75" transform="rotate(-16)" />
            </g>
            {/* Moon crater horizon */}
            <path
              d={`M0 ${h * 0.88} Q${w * 0.5} ${h * 0.79} ${w} ${h * 0.88} V${h} H0 Z`}
              fill="#475569"
              opacity="0.65"
            />
          </g>
        )}

        {(world.sceneFamily === 'palace' || world.sceneFamily === 'night') && (
          <g>
            <circle cx={w * 0.82} cy={h * 0.16} r="44" fill="#fef08a" opacity="0.65" />
            <path
              d={`M0 ${h * 0.82} Q${w * 0.3} ${h * 0.75} ${w * 0.65} ${h * 0.83} T${w} ${h * 0.78} V${h} H0 Z`}
              fill={world.palette.accent}
              opacity="0.34"
            />
            {/* Royal tower silhouette */}
            <g transform={`translate(${w * 0.08}, ${h * 0.62})`} opacity="0.45">
              <rect x="16" y="42" width="44" height="90" rx="6" fill="#fef9c3" />
              <polygon points="10,44 38,0 66,44" fill={world.palette.secondary} />
              <circle cx="38" cy="70" r="10" fill="#fde047" />
            </g>
          </g>
        )}

        {(world.sceneFamily === 'forest' || world.sceneFamily === 'prehistoric') && (
          <g>
            <circle cx={w * 0.84} cy={h * 0.16} r="50" fill="#fef08a" opacity="0.48" />
            <path
              d={`M0 ${h * 0.8} Q${w * 0.28} ${h * 0.7} ${w * 0.58} ${h * 0.79} T${w} ${h * 0.74} V${h} H0 Z`}
              fill="#4ade80"
              opacity="0.45"
            />
            <path
              d={`M0 ${h * 0.88} Q${w * 0.4} ${h * 0.82} ${w * 0.76} ${h * 0.9} T${w} ${h * 0.85} V${h} H0 Z`}
              fill="#22c55e"
              opacity="0.55"
            />
          </g>
        )}

        {(world.sceneFamily === 'city' ||
          world.sceneFamily === 'platform' ||
          world.sceneFamily === 'workshop' ||
          world.sceneFamily === 'adventure') && (
          <g>
            {/* Fluffy stylized clouds */}
            <g fill="#ffffff" opacity="0.45">
              <ellipse cx={w * 0.18} cy={h * 0.16} rx="58" ry="22" />
              <ellipse cx={w * 0.21} cy={h * 0.14} rx="36" ry="24" />
              <ellipse cx={w * 0.78} cy={h * 0.19} rx="64" ry="24" />
              <ellipse cx={w * 0.81} cy={h * 0.16} rx="38" ry="24" />
            </g>
            {/* Playful stepped hills / hero skyline */}
            <path
              d={`M0 ${h * 0.82} Q${w * 0.25} ${h * 0.74} ${w * 0.55} ${h * 0.82} T${w} ${h * 0.77} V${h} H0 Z`}
              fill="#ffffff"
              opacity="0.25"
            />
            <path
              d={`M0 ${h * 0.88} Q${w * 0.35} ${h * 0.82} ${w * 0.7} ${h * 0.89} T${w} ${h * 0.85} V${h} H0 Z`}
              fill={world.palette.accent}
              opacity="0.34"
            />
          </g>
        )}
      </svg>

      {/* Layer 2: Multi-Trajectory Living Animated Actors */}
      {!reducedMotion && (
        <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
          {world.sceneFamily === 'underwater' && (
            <>
              <div className="animate-lea-swim absolute left-0 top-[22%] opacity-85">
                <WorldObjectArt kind="pez" size={48} />
              </div>
              <div
                className="animate-lea-swim absolute left-0 top-[68%] opacity-80"
                style={{ animationDelay: '-7s', animationDuration: '19s' }}
              >
                <WorldObjectArt kind="pez" size={34} />
              </div>
              <div className="animate-lea-sway absolute bottom-1 left-[4%] opacity-85">
                <WorldObjectArt kind="coral" size={68} />
              </div>
              <div
                className="animate-lea-sway absolute bottom-1 right-[5%] opacity-85"
                style={{ animationDelay: '-1.6s' }}
              >
                <WorldObjectArt kind="concha" size={56} />
              </div>
            </>
          )}

          {(world.sceneFamily === 'fairy' || world.sceneFamily === 'forest') && (
            <>
              {/* Animated fluttering fairy / butterfly actors */}
              <div className="animate-lea-fairy absolute left-[6%] top-[20%] opacity-90">
                <WorldObjectArt kind={world.sceneFamily === 'fairy' ? 'alaHada' : 'mariposa'} size={46} />
              </div>
              <div
                className="animate-lea-fairy absolute right-[9%] top-[30%] opacity-85"
                style={{ animationDelay: '-3.1s' }}
              >
                <WorldObjectArt kind="mariposa" size={40} />
              </div>
              <div className="animate-lea-sway absolute bottom-1 left-[4%] opacity-85">
                <WorldObjectArt kind="florMagica" size={58} />
              </div>
              <div
                className="animate-lea-sway absolute bottom-1 right-[5%] opacity-85"
                style={{ animationDelay: '-2.1s' }}
              >
                <WorldObjectArt kind="hongoBosque" size={56} />
              </div>
            </>
          )}

          {world.sceneFamily === 'ice' && (
            <>
              <div className="animate-lea-spin-slow absolute left-[7%] top-[18%] opacity-80">
                <WorldObjectArt kind="copo" size={46} />
              </div>
              <div className="animate-lea-float absolute bottom-2 right-[6%] opacity-85">
                <WorldObjectArt kind="munecoNieve" size={54} />
              </div>
              <div
                className="animate-lea-float-slow absolute right-[9%] top-[26%] opacity-80"
                style={{ animationDelay: '-1.4s' }}
              >
                <WorldObjectArt kind="cristal" size={44} />
              </div>
            </>
          )}

          {world.sceneFamily === 'space' && (
            <>
              <div className="animate-lea-fairy absolute left-[7%] top-[26%] opacity-90">
                <WorldObjectArt kind="cohete" size={48} />
              </div>
              <div className="animate-lea-float-slow absolute right-[8%] top-[64%] opacity-85">
                <WorldObjectArt kind="satelite" size={46} />
              </div>
            </>
          )}

          {world.sceneFamily !== 'underwater' &&
            world.sceneFamily !== 'fairy' &&
            world.sceneFamily !== 'forest' &&
            world.sceneFamily !== 'ice' &&
            world.sceneFamily !== 'space' && (
              <>
                <div className="animate-lea-float-slow absolute left-[5%] top-[22%] opacity-80">
                  <WorldObjectArt kind={world.objects[1] ?? world.rewardObject} size={46} />
                </div>
                <div
                  className="animate-lea-float absolute right-[6%] top-[28%] opacity-80"
                  style={{ animationDelay: '1.2s' }}
                >
                  <WorldObjectArt kind={world.objects[2] ?? world.rewardObject} size={44} />
                </div>
                <div className="animate-lea-sway absolute bottom-1 right-[5%] opacity-75">
                  <WorldObjectArt kind={world.rewardObject} size={50} />
                </div>
              </>
            )}
        </div>
      )}
    </>
  );
};
