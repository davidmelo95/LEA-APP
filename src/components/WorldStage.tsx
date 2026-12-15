import React, { useEffect, useState } from 'react';
import { WorldScenes32 } from '../art/WorldScenes32';
import { WORLDS } from '../data/worlds';
import { useViewportFit } from '../hooks/useViewportFit';
import { WorldId } from '../types/lea';
import { EffectsLayer } from './EffectsLayer';

interface Props {
  worldId: WorldId;
  reducedMotion?: boolean;
  quietAmbient?: boolean;
  /** Locks the stage to exact 100dvh zero-scroll during active game sessions */
  gameplayMode?: boolean;
  children: React.ReactNode;
}

/**
 * Full-bleed Fantasía contemporánea world stage.
 * - Replaces legacy raster/AI backdrops with 32 original living SVG worlds (WorldScenes32)
 * - Injects active world CSS variables (--lea-ink, --lea-accent, --lea-soft, --lea-land, --lea-edge)
 * - Automatically pauses all decorative CSS animations when the browser tab is hidden
 * - Preserves full-height zero-scroll layout during gameplay and scrollable flow for menus/maps
 */
export const WorldStage: React.FC<Props> = ({
  worldId,
  reducedMotion = false,
  quietAmbient = false,
  gameplayMode = false,
  children,
}) => {
  const world = WORLDS[worldId] ?? WORLDS.hadas;
  const fit = useViewportFit();
  const [tabHidden, setTabHidden] = useState<boolean>(
    typeof document !== 'undefined' ? document.hidden : false,
  );

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    // Android WebAPKs take the navigation-bar colour from the manifest. The
    // page theme still follows the world for the upper system bar where supported.
    // Android may use the live theme-color for both system bars. Prioritize the requested black navigation bar on Android.
    const android=/Android/i.test(navigator.userAgent);
    if(meta) meta.content = android ? '#000000' : world.palette.accent;
    document.documentElement.style.backgroundColor = '#000000';
    document.body.style.backgroundColor = '#000000';
    const root=document.getElementById('root');if(root)root.style.backgroundColor='#000000';
    document.documentElement.style.setProperty('--lea-system-color','#000000');
  }, [world.palette.accent]);

  const cssVars: React.CSSProperties = {
    ['--lea-ink' as string]: world.palette.ink,
    ['--lea-accent' as string]: world.palette.accent,
    ['--lea-soft' as string]: world.palette.soft,
    ['--lea-land' as string]: world.palette.land,
    ['--lea-edge' as string]: world.palette.edge,
    ['--lea-ui-unit' as string]: Math.max(.76,Math.min(1.55,Math.min(fit.width/1000,fit.height/562)))+'rem',
    backgroundColor: world.palette.soft,
    color: world.palette.ink,
  };

  return (
    <div
      className={`relative w-full transition-colors duration-500 ${
        gameplayMode ? 'lea-gameplay-lock flex flex-col' : 'min-h-dvh overflow-x-clip'
      } ${reducedMotion ? 'lea-reduced-motion' : ''} ${tabHidden ? 'lea-paused' : ''}`}
      data-world-id={world.id}
      data-ambient-interactions={!gameplayMode && !quietAmbient && !tabHidden ? "true" : "false"}
      data-gameplay-mode={gameplayMode ? 'true' : 'false'}
      style={cssVars}
    >
      {/* Living Original Vector World Scenery (all 32 worlds, 6+ animated actors each) */}
      {!fit.isPortrait && <WorldScenes32
        world={world}
        isPortrait={false}
        aspect={fit.width / Math.max(1,fit.height)}
        reducedMotion={reducedMotion || quietAmbient}
      />}

      {/* Foreground Game / Navigation Content */}
      <div
        className={`relative z-10 mx-auto flex w-full flex-col ${
          gameplayMode
            ? 'lea-gameplay-content min-h-0 min-w-0 flex-1 overflow-hidden px-3 py-2.5 sm:px-6 sm:py-4'
            : 'lea-menu-stage min-h-dvh min-w-0'
        }`}
      >
        {children}
      </div>

      {/* Global GPU Micro-Interaction & Celebration Effects Layer */}
      <EffectsLayer reducedMotion={reducedMotion} />
      <div className="lea-system-inset" aria-hidden="true"/>
    </div>
  );
};
