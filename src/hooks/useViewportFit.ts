import { useEffect, useState } from 'react';

export interface ViewportFit {
  width: number;
  height: number;
  isPortrait: boolean;
  isLandscape: boolean;
  /** Very short height like 640x360 or 844x390 landscape phones */
  isUltraCompactHeight: boolean;
  /** Compact height like 320x568, 360x640, or short landscape */
  isCompactHeight: boolean;
  /** Narrow phones <= 380px */
  isNarrowWidth: boolean;
  isMobile: boolean;
  isTablet: boolean;
  /** Use side-by-side 2-column game layout (visual left, answers right) */
  useTwoColumn: boolean;
  /** Recommended touch target size in px (always >= 48) */
  touchTarget: number;
  /** Suggested educational illustration size in px for current viewport */
  artSize: number;
  /** Suggested countable world object size in px */
  worldObjectSize: number;
}

/**
 * Dynamically scales game objects UP when there are fewer items on screen (e.g., 2-3 pearls
 * render large and lush rather than tiny specks), and scales down gracefully for 8-10 items
 * so everything always fits cleanly within the viewport without scrolling (§6).
 */
export function getDynamicObjectSize(fit: ViewportFit, itemCount: number): number {
  const count=Math.max(1,itemCount);
  const base=count<=3?96:count<=5?80:count<=8?66:56;
  const ratio=Math.min(fit.width/1000,fit.height/620);
  return Math.round(Math.max(32,Math.min(144,base*Math.max(.62,Math.min(1.5,ratio)))));
}

function measureViewport(): ViewportFit {
  const width = typeof window !== 'undefined' ? window.innerWidth : 1024;
  const height = typeof window !== 'undefined' ? window.innerHeight : 768;
  const isLandscape = width > height;
  const isPortrait = !isLandscape;
  const isUltraCompactHeight = height <= 430;
  const isCompactHeight = height <= 660;
  const isNarrowWidth = width <= 380;
  const isMobile = Math.min(width, height) < 600;
  const isTablet = Math.min(width, height) >= 600 && width < 1280;
  const useTwoColumn = isLandscape && (height <= 560 || width >= 640);

  const scale=Math.min(width/1000,height/620);
  const artSize=Math.round(Math.max(54,Math.min(180,112*scale)));
  const worldObjectSize=Math.round(Math.max(40,Math.min(110,76*scale)));

  return {
    width,
    height,
    isPortrait,
    isLandscape,
    isUltraCompactHeight,
    isCompactHeight,
    isNarrowWidth,
    isMobile,
    isTablet,
    useTwoColumn,
    touchTarget: 48,
    artSize,
    worldObjectSize,
  };
}

/**
 * Centralized dynamic viewport & orientation hook so every game screen
 * adapts seamlessly to width, height, and orientation with zero mandatory scroll.
 */
export function useViewportFit(): ViewportFit {
  const [fit, setFit] = useState<ViewportFit>(() => measureViewport());

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let rafId = 0;

    const update = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setFit(measureViewport());
      });
    };

    window.addEventListener('resize', update, { passive: true });
    window.addEventListener('orientationchange', update, { passive: true });
    const vv = window.visualViewport;
    vv?.addEventListener('resize', update, { passive: true });

    update();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
      vv?.removeEventListener('resize', update);
    };
  }, []);

  return fit;
}
