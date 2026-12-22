/**
 * Full-session deduplicator (§13):
 * Guarantees that identical exercises NEVER repeat accidentally inside the same
 * session while alternative candidates exist, and rotates presentation modes
 * whenever a focused reinforcement session has a narrow candidate pool.
 */
export interface SessionHistory {
  usedKeys: Set<string>;
  orderedKeys: string[];
  modeCounter: Map<string, number>;
  categoryCounts?: Map<string, number>;
  lastCategory?: string;
}

export function createSessionHistory(): SessionHistory {
  return {
    usedKeys: new Set<string>(),
    orderedKeys: [],
    modeCounter: new Map<string, number>(),
    categoryCounts: new Map<string, number>(),
    lastCategory: undefined,
  };
}

export function resetSessionHistory(history: SessionHistory): void {
  history.usedKeys.clear();
  history.orderedKeys.length = 0;
  history.modeCounter.clear();
  history.categoryCounts?.clear();
  history.lastCategory = undefined;
}

export function recordSessionSignature(history: SessionHistory, signature: string): void {
  history.usedKeys.add(signature);
  history.orderedKeys.push(signature);
}

export function getUnusedSignatures(history: SessionHistory, allSignatures: string[]): string[] {
  return allSignatures.filter((sig) => !history.usedKeys.has(sig));
}

export function getDistinctSignatureCount(history: SessionHistory): number {
  return history.usedKeys.size;
}

export function hasConsecutiveRepeat(history: SessionHistory): boolean {
  for (let i = 1; i < history.orderedKeys.length; i++) {
    if (history.orderedKeys[i] === history.orderedKeys[i - 1]) return true;
  }
  return false;
}

function recordCategory(history: SessionHistory, category: string): void {
  if (!history.categoryCounts) history.categoryCounts = new Map<string, number>();
  history.categoryCounts.set(category, (history.categoryCounts.get(category) ?? 0) + 1);
  history.lastCategory = category;
}

/**
 * Picks a candidate whose signature has NOT been used anywhere in the current session.
 * If every item in a narrow reinforcement pool has been exhausted, picks the least
 * recently used candidate and increments its presentation variant index so the child
 * experiences a fresh pedagogical angle instead of an identical screen.
 */
export function pickUniqueSessionItem<T>(
  history: SessionHistory,
  candidates: T[],
  getSignature: (item: T) => string,
  scorer?: (item: T) => number,
  options?: {
    rng?: () => number;
    getCategory?: (item: T) => string;
  },
): { item: T; signature: string; presentationVariant: number; repeated: boolean } {
  if (candidates.length === 0) {
    throw new Error('pickUniqueSessionItem called with empty candidate list');
  }

  const rng = options?.rng ?? Math.random;
  const getCategory = options?.getCategory;
  const catCounts = history.categoryCounts ?? new Map<string, number>();

  const pickByCategory = (band: T[]): T => {
    if (!getCategory || band.length <= 1) {
      return band[Math.floor(rng() * band.length)];
    }
    const nonConsecutive = band.filter((c) => getCategory(c) !== history.lastCategory);
    const pool = nonConsecutive.length > 0 ? nonConsecutive : band;
    const minCount = Math.min(...pool.map((c) => catCounts.get(getCategory(c)) ?? 0));
    const leastUsed = pool.filter((c) => (catCounts.get(getCategory(c)) ?? 0) === minCount);
    return leastUsed[Math.floor(rng() * leastUsed.length)];
  };

  const unused = candidates.filter((c) => !history.usedKeys.has(getSignature(c)));

  if (unused.length > 0) {
    let chosen: T;
    if (scorer) {
      const scored = unused
        .map((c) => ({ item: c, score: scorer(c) }))
        .sort((a, b) => b.score - a.score);
      // Slight variety among top tied/close candidates without breaking adaptive priority
      const topScore = scored[0].score;
      const topBand = scored.filter((s) => topScore - s.score <= 6).slice(0, getCategory ? 6 : 3);
      chosen = pickByCategory(topBand.map((s) => s.item));
    } else {
      chosen = pickByCategory(unused);
    }

    const sig = getSignature(chosen);
    recordSessionSignature(history, sig);
    if (getCategory) recordCategory(history, getCategory(chosen));
    const variant = history.modeCounter.get(sig) ?? 0;
    history.modeCounter.set(sig, variant + 1);
    return { item: chosen, signature: sig, presentationVariant: variant, repeated: false };
  }

  // Narrow pool exhausted: choose least-recently-used item and vary presentation mode
  const lastIndexMap = new Map<string, number>();
  history.orderedKeys.forEach((k, idx) => lastIndexMap.set(k, idx));
  const sortedByOldest = [...candidates].sort((a, b) => {
    const idxDiff = (lastIndexMap.get(getSignature(a)) ?? -1) - (lastIndexMap.get(getSignature(b)) ?? -1);
    if (idxDiff !== 0) return idxDiff;
    if (getCategory) {
      const aSame = getCategory(a) === history.lastCategory ? 1 : 0;
      const bSame = getCategory(b) === history.lastCategory ? 1 : 0;
      if (aSame !== bSame) return aSame - bSame;
    }
    return 0;
  });
  const chosen = sortedByOldest[0];
  const sig = getSignature(chosen);
  recordSessionSignature(history, sig);
  if (getCategory) recordCategory(history, getCategory(chosen));
  const variant = history.modeCounter.get(sig) ?? 1;
  history.modeCounter.set(sig, variant + 1);
  return { item: chosen, signature: sig, presentationVariant: variant, repeated: true };
}
