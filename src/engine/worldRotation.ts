import { ALL_WORLD_IDS, BOY_WORLDS, GIRL_WORLDS } from '../data/worlds';
import { WorldId, WorldRotationSettings } from '../types/lea';

/**
 * Resolves the active pool of eligible worlds based on preference group,
 * custom selections, and exclusions. Guarantees at least 1 world is always returned.
 */
export function getEligibleWorlds(settings: WorldRotationSettings): WorldId[] {
  let base: WorldId[];
  if (settings.preference === 'nina') {
    base = [...GIRL_WORLDS];
  } else if (settings.preference === 'nino') {
    base = [...BOY_WORLDS];
  } else if (settings.preference === 'personalizado') {
    base = settings.customSelected.length > 0 ? [...settings.customSelected] : [...ALL_WORLD_IDS];
  } else {
    base = [...ALL_WORLD_IDS];
  }

  const filtered = base.filter((id) => !settings.excluded.includes(id));
  if (filtered.length > 0) return filtered;

  // Keep the chosen group even if an older profile excluded every world in it.
  return base.length ? base : ['hadas'];
}

/**
 * Selects the next rotating world theme for a new activity/session.
 * Rules (§28):
 * - If autoRotate is false and fixedWorldId is set, keep that fixed world.
 * - Avoid repeating the immediately preceding world (and last 2 worlds when >= 3 exist).
 * - Distribute evenly across eligible worlds with mild boost for favorites.
 * - Never fails even if only 1 world is eligible.
 */
export function selectNextWorld(
  settings: WorldRotationSettings,
  currentWorldId?: WorldId,
  rng: () => number = Math.random,
): { nextWorldId: WorldId; updatedHistory: WorldId[] } {
  if (!settings.autoRotate && settings.fixedWorldId && getEligibleWorlds(settings).includes(settings.fixedWorldId)) {
    return {
      nextWorldId: settings.fixedWorldId,
      updatedHistory: appendHistory(settings.history, settings.fixedWorldId),
    };
  }

  const eligible = getEligibleWorlds(settings);
  if (eligible.length === 1) {
    return {
      nextWorldId: eligible[0],
      updatedHistory: appendHistory(settings.history, eligible[0]),
    };
  }

  const recentWindowSize = eligible.length >= 4 ? 2 : 1;
  const recent = new Set<WorldId>(settings.history.slice(-recentWindowSize));
  if (currentWorldId) recent.add(currentWorldId);

  let candidates = eligible.filter((id) => !recent.has(id));
  if (candidates.length === 0) {
    candidates = eligible.filter((id) => id !== currentWorldId);
  }
  if (candidates.length === 0) {
    candidates = eligible;
  }

  // Balance frequency: prefer less-recently-seen worlds + mild favorite boost
  const counts: Record<string, number> = {};
  for (const h of settings.history.slice(-16)) {
    counts[h] = (counts[h] || 0) + 1;
  }

  const weighted: { id: WorldId; weight: number }[] = candidates.map((id) => {
    const uses = counts[id] || 0;
    const balanceWeight = 1 / (1 + uses * 0.7);
    const favBoost = settings.favorites.includes(id) ? 1.45 : 1.0;
    return { id, weight: balanceWeight * favBoost };
  });

  const totalWeight = weighted.reduce((acc, w) => acc + w.weight, 0);
  let pickPoint = rng() * totalWeight;
  let chosen = weighted[weighted.length - 1].id;
  for (const w of weighted) {
    pickPoint -= w.weight;
    if (pickPoint <= 0) {
      chosen = w.id;
      break;
    }
  }

  return {
    nextWorldId: chosen,
    updatedHistory: appendHistory(settings.history, chosen),
  };
}

function appendHistory(history: WorldId[], worldId: WorldId): WorldId[] {
  const next = [...history, worldId];
  return next.slice(-24);
}

/** Changing a group exits fixed/preview mode; old exclusions cannot silently override the new choice. */
export function changeWorldPreference(settings:WorldRotationSettings, preference:WorldRotationSettings['preference']):WorldRotationSettings {
  const next={...settings,preference,autoRotate:true,fixedWorldId:null};
  if(preference==='personalizado' && !next.customSelected.length) next.customSelected=getEligibleWorlds(settings);
  const base=preference==='nina'?GIRL_WORLDS:preference==='nino'?BOY_WORLDS:preference==='personalizado'?next.customSelected:ALL_WORLD_IDS;
  if(base.every(id=>next.excluded.includes(id))) next.excluded=next.excluded.filter(id=>!base.includes(id));
  return next;
}
