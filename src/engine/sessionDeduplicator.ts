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
}

export function createSessionHistory(): SessionHistory {
  return {
    usedKeys: new Set<string>(),
    orderedKeys: [],
    modeCounter: new Map<string, number>(),
  };
}

export function resetSessionHistory(history: SessionHistory): void {
  history.usedKeys.clear();
  history.orderedKeys.length = 0;
  history.modeCounter.clear();
}

export function recordSessionSignature(history: SessionHistory, signature: string): void {
  history.usedKeys.add(signature);
  history.orderedKeys.push(signature);
}

export function getUnusedSignatures(history: SessionHistory, allSignatures: string[]): string[] {
  return allSignatures.filter((sig) => !history.usedKeys.has(sig));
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
): { item: T; signature: string; presentationVariant: number; repeated: boolean } {
  if (candidates.length === 0) {
    throw new Error('pickUniqueSessionItem called with empty candidate list');
  }

  const unused = candidates.filter((c) => !history.usedKeys.has(getSignature(c)));

  if (unused.length > 0) {
    let chosen: T;
    if (scorer) {
      const scored = unused
        .map((c) => ({ item: c, score: scorer(c) }))
        .sort((a, b) => b.score - a.score);
      // Slight variety among top tied/close candidates without breaking adaptive priority
      const topScore = scored[0].score;
      const topBand = scored.filter((s) => topScore - s.score <= 6).slice(0, 3);
      chosen = topBand[Math.floor(Math.random() * topBand.length)].item;
    } else {
      chosen = unused[Math.floor(Math.random() * unused.length)];
    }

    const sig = getSignature(chosen);
    recordSessionSignature(history, sig);
    const variant = history.modeCounter.get(sig) ?? 0;
    history.modeCounter.set(sig, variant + 1);
    return { item: chosen, signature: sig, presentationVariant: variant, repeated: false };
  }

  // Narrow pool exhausted: choose least-recently-used item and vary presentation mode
  const lastIndexMap = new Map<string, number>();
  history.orderedKeys.forEach((k, idx) => lastIndexMap.set(k, idx));
  const sortedByOldest = [...candidates].sort(
    (a, b) => (lastIndexMap.get(getSignature(a)) ?? -1) - (lastIndexMap.get(getSignature(b)) ?? -1),
  );
  const chosen = sortedByOldest[0];
  const sig = getSignature(chosen);
  recordSessionSignature(history, sig);
  const variant = history.modeCounter.get(sig) ?? 1;
  history.modeCounter.set(sig, variant + 1);
  return { item: chosen, signature: sig, presentationVariant: variant, repeated: true };
}
