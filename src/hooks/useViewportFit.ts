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
  const safeCount = Math.max(1, itemCount);
  if (fit.isUltraCompactHeight) {
    if (safeCount <= 3) return 60;
    if (safeCount <= 5) return 52;
    if (safeCount <= 8) return 44;
    return 38;
  }
  if (fit.isNarrowWidth && fit.isCompactHeight) {
    if (safeCount <= 3) return 68;
    if (safeCount <= 5) return 56;
    if (safeCount <= 8) return 46;
    return 40;
  }
  if (fit.isCompactHeight) {
    if (safeCount <= 3) return 76;
    if (safeCount <= 5) return 64;
    if (safeCount <= 8) return 52;
    return 44;
  }
  if (fit.width >= 1024) {
    if (safeCount <= 3) return 108;
    if (safeCount <= 5) return 88;
    if (safeCount <= 8) return 72;
    return 62;
  }
  if (fit.width >= 768) {
    if (safeCount <= 3) return 96;
    if (safeCount <= 5) return 80;
    if (safeCount <= 8) return 66;
    return 56;
  }
  // Standard phones (390x844, 412x915)
  if (safeCount <= 3) return 84;
  if (safeCount <= 5) return 70;
  if (safeCount <= 8) return 58;
  return 50;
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

  let artSize = 112;
  if (isUltraCompactHeight) artSize = 64;
  else if (isCompactHeight && isNarrowWidth) artSize = 72;
  else if (isCompactHeight) artSize = 84;
  else if (width < 430) artSize = 96;
  else if (width >= 1200) artSize = 132;
  else if (width >= 900) artSize = 120;

  let worldObjectSize = 68;
  if (isUltraCompactHeight) worldObjectSize = 48;
  else if (isNarrowWidth && isCompactHeight) worldObjectSize = 50;
  else if (isCompactHeight) worldObjectSize = 58;
  else if (width >= 1024) worldObjectSize = 76;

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
