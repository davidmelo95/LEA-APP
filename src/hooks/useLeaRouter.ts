import { useCallback, useEffect, useRef, useState } from 'react';
import { AreaId, ConcreteDifficulty, HomeCategoryId, LogicKind, MemoryVariant, RewardFocusTarget } from '../types/lea';
import type {StudyGroup} from '../engine/topicStudy';
import { audioEngine } from '../audio/audioEngine';

export type AlbumSection = 'tesoros' | 'vestidor' | 'mascotas' | 'casita' | 'logros' | 'estampitas';

export type ViewState =
  | { kind: 'onboarding' }
  | { kind: 'home' }
  | { kind: 'categoryMenu'; category: HomeCategoryId }
  | { kind: 'map'; focusArea?: AreaId }
  | { kind: 'areaMenu'; area: AreaId }
  | { kind: 'monoHub' }
  | { kind: 'study'; group?:StudyGroup }
  | {
      kind: 'play';
      area: AreaId;
      mechanic: string;
      levelId?: string;
      difficultyOverride?: ConcreteDifficulty;
      monoFamily?: string;
      memoryVariant?: MemoryVariant;
      memoryPairs?: number;
      puzzlePieces?: 2 | 4 | 6 | 9 | 12 | 16 | 25 | 36;
      logicKind?: LogicKind;
      writingCategory?: 'trazos' | 'figuras' | 'vocales' | 'numeros' | 'letras' | 'silabas' | 'palabras';
      storyId?: string;
      reviewMode?: boolean;
      sessionKey: number;
    }
  | { kind: 'album'; section?: AlbumSection; focus?: RewardFocusTarget }
  | { kind: 'parent' };

function encodeViewHash(view: ViewState): string {
  switch (view.kind) {
    case 'onboarding':
      return '#onboarding';
    case 'home':
      return '#home';
    case 'categoryMenu':
      return `#category/${view.category}`;
    case 'map':
      return view.focusArea ? `#map/${view.focusArea}` : '#map';
    case 'areaMenu':
      return `#area/${view.area}`;
    case 'study':
      return view.group?'#study/'+view.group:'#study';
    case 'monoHub':
      return '#area/mono';
    case 'play':
      return `#play/${view.area}/${view.mechanic}${view.levelId ? `/${view.levelId}` : ''}`;
    case 'album':
      return view.section ? '#album/'+view.section : '#album';
    case 'parent':
      return '#parent';
  }
}

export interface LeaRouterOptions {
  initialView: ViewState;
  dismissOverlay?:()=>boolean;
  /** Returns true if leaving the current view requires a gentle child confirmation (active game with progress). */
  shouldConfirmExit: () => boolean;
  /** Called when the user attempts to leave a protected view (e.g. Android Back button during a game). */
  onRequestExitConfirm: (targetView: ViewState) => void;
}

/**
 * History-API-backed router for LEA 2.0 so Android physical/gesture Back button and browser Back
 * returns through real screen history, stops stale audio, and protects active game sessions where the host permits.
 */
export function useLeaRouter({
  initialView,
  dismissOverlay,
  shouldConfirmExit,
  onRequestExitConfirm,
}: LeaRouterOptions) {
  const [view, setView] = useState<ViewState>(initialView);
  const stackRef = useRef<ViewState[]>([initialView]);
  const viewRef = useRef<ViewState>(initialView);
  viewRef.current = view;

  const dismissRef=useRef(dismissOverlay);dismissRef.current=dismissOverlay;
  const shouldConfirmRef = useRef(shouldConfirmExit);
  shouldConfirmRef.current = shouldConfirmExit;

  const onConfirmRef = useRef(onRequestExitConfirm);
  onConfirmRef.current = onRequestExitConfirm;

  const overlayArmedRef=useRef(false);
  const closingOverlayRef=useRef(false);
  const returningHomeRef=useRef(false);
  const syncHistoryGuard = useCallback((nextView: ViewState, mode: 'push' | 'replace' = 'push', overlay=false) => {
    if (typeof window === 'undefined' || !window.history) return;
    const hash = encodeViewHash(nextView);
    const state = { leaView: nextView, depth: stackRef.current.length, overlay };
    try {
      if (mode === 'replace') {
        window.history.replaceState(state, '', hash);
      } else {
        window.history.pushState(state, '', hash);
      }
    } catch {
      // ignore sandboxed iframe history errors
    }
  }, []);

  // Keep real screen entries. Do not insert artificial entries on mount: Chromium can skip them.
  useEffect(() => {
    syncHistoryGuard(initialView, 'replace');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const navigate = useCallback(
    (nextView: ViewState, options?: { replace?: boolean }) => {
      audioEngine.stopAll();
      if(JSON.stringify(viewRef.current)===JSON.stringify(nextView))return;
      if (options?.replace) {
        stackRef.current = [...stackRef.current.slice(0, -1), nextView];
        syncHistoryGuard(nextView, 'replace');
      } else {
        stackRef.current = [...stackRef.current.slice(-24), nextView];
        // A dialog that opens a new screen consumes its existing history entry.
        syncHistoryGuard(nextView, overlayArmedRef.current?'replace':'push');
      }
      overlayArmedRef.current=false;
      viewRef.current = nextView;
      setView(nextView);
    },
    [syncHistoryGuard],
  );

  const computeBackTarget = useCallback((current: ViewState): ViewState => {
    // Check explicit stack first (skipping identical kind+area if needed)
    if (stackRef.current.length > 1) {
      const prev = [...stackRef.current.slice(0,-1)].reverse().find(v=>JSON.stringify(v)!==JSON.stringify(current));
      if (prev && prev.kind !== 'onboarding') {
        return prev;
      }
    }
    if(current.kind==='study'&&current.group)return {kind:'study'};
    if (current.kind === 'album' && current.section) return {kind:'album'};
    if (current.kind === 'play') {
      if (current.levelId) return { kind: 'map', focusArea: current.area };
      if (current.area === 'mono') return { kind: 'monoHub' };
      return { kind: 'areaMenu', area: current.area };
    }
    return { kind: 'home' };
  }, []);

  // Read synchronously: delayed game callbacks must see the current route, not a previous render.
  const getCurrentView=useCallback(()=>viewRef.current,[]);
  const pendingInternalBack=useRef(false);
  const restoringProtectedEntry=useRef(false);
  const goBack = useCallback(
    (force = false) => {
      if(!force&&dismissRef.current?.())return;
      const current = viewRef.current;
      if (current.kind === 'home' || current.kind === 'onboarding') return;
      const target = computeBackTarget(current);
      if (!force && current.kind === 'play' && shouldConfirmRef.current()) {
        onConfirmRef.current(target);
        return;
      }
      audioEngine.stopAll();
      if(pendingInternalBack.current)return;
      if(stackRef.current.length>1 && typeof window!=='undefined' && window.history.state?.leaView){pendingInternalBack.current=true;window.history.back();return;}
      const index=stackRef.current.slice(0,-1).map(v=>JSON.stringify(v)).lastIndexOf(JSON.stringify(target));
      stackRef.current=index>=0?stackRef.current.slice(0,index+1):[target];
      syncHistoryGuard(target, 'replace');
      viewRef.current = target;
      setView(target);
    },
    [computeBackTarget, syncHistoryGuard],
  );

  const goHome = useCallback(
    (force = false) => {
      const current = viewRef.current;
      if (current.kind === 'home') return;
      const target: ViewState = { kind: 'home' };
      if (!force && current.kind === 'play' && shouldConfirmRef.current()) {
        onConfirmRef.current(target);
        return;
      }
      audioEngine.stopAll();
      const depth=stackRef.current.length+(overlayArmedRef.current?1:0);
      stackRef.current = [target];
      overlayArmedRef.current=false;
      viewRef.current = target;
      setView(target);
      if(depth>1&&typeof window!=='undefined'&&window.history.state?.leaView){
        returningHomeRef.current=true;
        window.history.go(1-depth);
      }else syncHistoryGuard(target,'replace');
    },
    [syncHistoryGuard],
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = () => {
      const current = viewRef.current;
      if(returningHomeRef.current){returningHomeRef.current=false;syncHistoryGuard({kind:'home'},'replace');return;}
      if(closingOverlayRef.current){closingOverlayRef.current=false;overlayArmedRef.current=false;syncHistoryGuard(current,'replace');return;}
      if(overlayArmedRef.current){overlayArmedRef.current=false;dismissRef.current?.();syncHistoryGuard(current,'replace');return;}
      if(restoringProtectedEntry.current){restoringProtectedEntry.current=false;return;}
      const internal=pendingInternalBack.current;pendingInternalBack.current=false;
      if(!internal&&dismissRef.current?.()){syncHistoryGuard(current,'replace');return;}
      if (current.kind === 'home' || current.kind === 'onboarding') return;
      const target = computeBackTarget(current);
      if (!internal && current.kind === 'play' && shouldConfirmRef.current()) {
        // Restore the existing entry instead of pushing after browser Back (Chromium skips those entries).
        restoringProtectedEntry.current=true;
        window.history.forward();
        onConfirmRef.current(target);
        return;
      }
      audioEngine.stopAll();
      const index=stackRef.current.slice(0,-1).map(v=>JSON.stringify(v)).lastIndexOf(JSON.stringify(target));
      stackRef.current=index>=0?stackRef.current.slice(0,index+1):[target];
      syncHistoryGuard(target,'replace');
      viewRef.current = target;
      setView(target);
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [computeBackTarget, syncHistoryGuard]);

  // Called directly from a tap before opening an overlay, so the browser has
  // a same-document history entry with user activation behind it.
  const armOverlay=useCallback(()=>{
    if(overlayArmedRef.current)return;
    overlayArmedRef.current=true;
    syncHistoryGuard(viewRef.current,'push',true);
  },[syncHistoryGuard]);
  const closeOverlay=useCallback(()=>{
    if(!overlayArmedRef.current)return;
    overlayArmedRef.current=false;
    if(typeof window!=='undefined'&&window.history.state?.overlay){
      closingOverlayRef.current=true;
      window.history.back();
    }else syncHistoryGuard(viewRef.current,'replace');
  },[syncHistoryGuard]);
  const canGoBack = view.kind !== 'home' && view.kind !== 'onboarding';

  return {
    view,
    getCurrentView,
    setViewDirectly: setView,
    navigate,
    armOverlay,
    closeOverlay,
    goBack,
    goHome,
    canGoBack,
  };
}
