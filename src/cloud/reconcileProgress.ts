import {
  isLearningRewardArea,
  normalizeRewardProgress,
  SHOP_FURNITURE,
  SHOP_WEARABLES,
} from '../data/motivation';
import { normalizeProfile } from '../storage/storage';
import type {
  AreaId,
  AttemptRecord,
  CollectibleCategory,
  ConcreteDifficulty,
  DimensionEvidence,
  EvidenceDimension,
  ItemMastery,
  LeaDatabase,
  Profile,
  RewardDispenserState,
  RewardEconomy,
  RewardProgress,
  SessionRecord,
  SkillProgress,
  TopicStudyProgress,
  WorldId,
} from '../types/lea';
import { applyLocalDevicePreferences } from './devicePreferences';

const RECENT_ITEM_WINDOW = 8;
const RECENT_SKILL_WINDOW = 12;
const MAX_SESSIONS = 80;
const MAX_ATTEMPTS = 300;
const MAX_DISCREET_CONTEXTS = 8;
const MAX_DISCREET_SESSIONS = 6;
const MAX_RECENT_CATEGORIES = 8;

const SHOP_PRICE_BY_ID = new Map<string, number>(
  [...SHOP_WEARABLES, ...SHOP_FURNITURE]
    .filter((item) => typeof item.price === 'number' && item.price > 0)
    .map((item) => [item.id, item.price!]),
);

export interface SnapshotMetrics {
  profiles: number;
  totalStars: number;
  spentStars: number;
  completedLevels: number;
  sessions: number;
  earnedItems: number;
  unlockedTreasures: number;
}

export interface ReconcileProfileSummary {
  profileId: string;
  mode: '3-way' | '2-way' | 'only-local' | 'only-remote';
  duplicatePurchasesPrevented: number;
  preservedWeaknessItems: number;
}

export interface ReconcileOptions {
  keepLocalDevicePrefs?: boolean;
  now?: number;
}

export interface ReconcileResult {
  merged: LeaDatabase;
  mode: '3-way' | '2-way';
  localSummary: SnapshotMetrics;
  remoteSummary: SnapshotMetrics;
  mergedSummary: SnapshotMetrics;
  profileSummaries: ReconcileProfileSummary[];
  duplicatePurchasesPrevented: number;
  preservedWeaknessItems: number;
}

function nonnegative(x: unknown): number {
  return typeof x === 'number' && Number.isFinite(x) ? Math.max(0, Math.floor(x)) : 0;
}

function stableJson(value: unknown): string {
  const ordered = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(ordered);
    if (v !== null && typeof v === 'object') {
      return Object.fromEntries(
        Object.entries(v as Record<string, unknown>)
          .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
          .map(([k, item]) => [k, ordered(item)]),
      );
    }
    return v;
  };
  return JSON.stringify(ordered(value));
}

function pickField<T>(
  localVal: T,
  remoteVal: T,
  baseVal: T | undefined,
  preferLocal: boolean,
): T {
  if (baseVal !== undefined) {
    const baseStr = stableJson(baseVal);
    const localChanged = stableJson(localVal) !== baseStr;
    const remoteChanged = stableJson(remoteVal) !== baseStr;
    if (!localChanged && remoteChanged) return remoteVal;
    if (localChanged && !remoteChanged) return localVal;
  }
  if (stableJson(localVal) === stableJson(remoteVal)) return localVal;
  return preferLocal ? localVal : remoteVal;
}

function dedupeUnion<T extends string>(a: readonly T[] | undefined, b: readonly T[] | undefined): T[] {
  return [...new Set([...(a ?? []), ...(b ?? [])])];
}

function mergeCounter(
  local: number,
  remote: number,
  base: number | undefined,
): number {
  const l = nonnegative(local);
  const r = nonnegative(remote);
  if (base !== undefined) {
    const b = nonnegative(base);
    const dl = Math.max(0, l - b);
    const dr = Math.max(0, r - b);
    return Math.max(l, r, b + dl + dr);
  }
  return Math.max(l, r);
}

function mergeMaxMap<K extends string>(
  local: Partial<Record<K, number>> | undefined,
  remote: Partial<Record<K, number>> | undefined,
): Partial<Record<K, number>> {
  const keys = new Set<string>([...Object.keys(local ?? {}), ...Object.keys(remote ?? {})]);
  const out: Partial<Record<K, number>> = {};
  for (const k of keys) {
    const key = k as K;
    out[key] = Math.max(nonnegative(local?.[key]), nonnegative(remote?.[key]));
  }
  return out;
}

function mergeCounterMap<K extends string>(
  local: Partial<Record<K, number>> | undefined,
  remote: Partial<Record<K, number>> | undefined,
  base: Partial<Record<K, number>> | undefined,
): Partial<Record<K, number>> {
  const keys = new Set<string>([
    ...Object.keys(local ?? {}),
    ...Object.keys(remote ?? {}),
    ...Object.keys(base ?? {}),
  ]);
  const out: Partial<Record<K, number>> = {};
  for (const k of keys) {
    const key = k as K;
    const baseVal = base && Object.prototype.hasOwnProperty.call(base, key) ? base[key] : undefined;
    const merged = mergeCounter(local?.[key] ?? 0, remote?.[key] ?? 0, baseVal);
    if (merged > 0) out[key] = merged;
  }
  return out;
}

function computeBlendedMastery(
  attempts: number,
  firstTryCorrect: number,
  assistedCorrect: number,
  recentAutonomous: boolean[],
  minEvidence: number,
): { historicalMastery: number; recentMastery: number; mastery: number } {
  if (attempts === 0) return { historicalMastery: 0, recentMastery: 0, mastery: 0 };
  const histAuto = (firstTryCorrect / attempts) * 100;
  const assistedBonus = Math.min(10, (assistedCorrect / attempts) * 18);
  const historicalMastery = Math.round(Math.min(100, histAuto * 0.9 + assistedBonus));
  const recentHits = recentAutonomous.filter(Boolean).length;
  const recentMastery =
    recentAutonomous.length > 0
      ? Math.round((recentHits / recentAutonomous.length) * 100)
      : historicalMastery;
  const evidenceFactor = Math.min(1, attempts / minEvidence);
  const blended =
    recentAutonomous.length >= 3 ? recentMastery * 0.72 + historicalMastery * 0.28 : historicalMastery;
  const mastery = Math.round(Math.min(100, blended * evidenceFactor));
  return { historicalMastery, recentMastery, mastery };
}

function computeDimensionMastery(autonomousAttempts: number, recentAutonomous: boolean[]): number {
  if (autonomousAttempts === 0 || recentAutonomous.length === 0) return 0;
  const recentHits = recentAutonomous.filter(Boolean).length;
  const evidenceFactor = Math.min(1, autonomousAttempts / 4);
  return Math.round(Math.min(100, (recentHits / recentAutonomous.length) * 100 * evidenceFactor));
}

function mergeRecentWindow(
  localArr: boolean[] | undefined,
  remoteArr: boolean[] | undefined,
  baseArr: boolean[] | undefined,
  localTs: number,
  remoteTs: number,
  maxLen: number,
  localDeltaCount?: number,
  remoteDeltaCount?: number,
): boolean[] {
  const l = Array.isArray(localArr) ? localArr : [];
  const r = Array.isArray(remoteArr) ? remoteArr : [];
  const localIsNewer = localTs >= remoteTs;

  if (baseArr !== undefined) {
    const b = Array.isArray(baseArr) ? baseArr : [];
    const lDelta =
      localDeltaCount !== undefined
        ? l.slice(Math.max(0, l.length - Math.min(localDeltaCount, l.length)))
        : l.length > b.length
          ? l.slice(b.length)
          : [];
    const rDelta =
      remoteDeltaCount !== undefined
        ? r.slice(Math.max(0, r.length - Math.min(remoteDeltaCount, r.length)))
        : r.length > b.length
          ? r.slice(b.length)
          : [];
    if (lDelta.length > 0 && rDelta.length > 0) {
      const merged = localIsNewer ? [...b, ...rDelta, ...lDelta] : [...b, ...lDelta, ...rDelta];
      return merged.slice(-maxLen);
    }
    if (lDelta.length > 0) return l.slice(-maxLen);
    if (rDelta.length > 0) return r.slice(-maxLen);
    // Same lengths (e.g. rolling window already full): preserve failures from whichever side differs.
    if (stableJson(l) !== stableJson(b) && stableJson(r) === stableJson(b)) return l.slice(-maxLen);
    if (stableJson(r) !== stableJson(b) && stableJson(l) === stableJson(b)) return r.slice(-maxLen);
    if (stableJson(l) !== stableJson(r)) {
      const merged = localIsNewer ? [...r, ...l] : [...l, ...r];
      return merged.slice(-maxLen);
    }
    return l.slice(-maxLen);
  }

  if (stableJson(l) === stableJson(r)) return l.slice(-maxLen);
  const merged = localIsNewer ? [...r, ...l] : [...l, ...r];
  return merged.slice(-maxLen);
}

function earliestPositive(a: number, b: number): number {
  const posA = Number.isFinite(a) && a > 0 ? a : 0;
  const posB = Number.isFinite(b) && b > 0 ? b : 0;
  if (posA > 0 && posB > 0) return Math.min(posA, posB);
  return posA || posB;
}

function mergeByIdSorted<T extends { id: string; timestamp: number }>(
  a: readonly T[] | undefined,
  b: readonly T[] | undefined,
  limit: number,
): T[] {
  const map = new Map<string, T>();
  for (const item of a ?? []) map.set(item.id, item);
  for (const item of b ?? []) {
    if (!map.has(item.id)) map.set(item.id, item);
  }
  return [...map.values()]
    .sort((x, y) => (x.timestamp !== y.timestamp ? x.timestamp - y.timestamp : x.id < y.id ? -1 : x.id > y.id ? 1 : 0))
    .slice(-limit);
}

function mergeItemMasteryEntry(
  local: ItemMastery | undefined,
  remote: ItemMastery | undefined,
  base: ItemMastery | undefined,
): ItemMastery {
  if (local && !remote) return local;
  if (remote && !local) return remote;
  const l = local!;
  const r = remote!;
  const baseAtt = base?.attempts;
  const baseCorr = base?.correct;
  const baseFirst = base?.firstTryCorrect;
  const baseAss = base?.assistedCorrect;

  const attempts = mergeCounter(l.attempts, r.attempts, baseAtt);
  const correct = Math.min(attempts, mergeCounter(l.correct, r.correct, baseCorr));
  const firstTryCorrect = Math.min(correct, mergeCounter(l.firstTryCorrect, r.firstTryCorrect, baseFirst));
  const assistedCorrect = Math.min(correct, mergeCounter(l.assistedCorrect, r.assistedCorrect, baseAss));

  const lDelta = base ? Math.max(0, l.attempts - base.attempts) : undefined;
  const rDelta = base ? Math.max(0, r.attempts - base.attempts) : undefined;
  const recentAutonomous = mergeRecentWindow(
    l.recentAutonomous,
    r.recentAutonomous,
    base?.recentAutonomous,
    l.lastPracticedAt,
    r.lastPracticedAt,
    RECENT_ITEM_WINDOW,
    lDelta,
    rDelta,
  );

  const confusions = mergeCounterMap(l.confusions, r.confusions, base?.confusions) as Record<string, number>;
  const { historicalMastery, recentMastery, mastery } = computeBlendedMastery(
    attempts,
    firstTryCorrect,
    assistedCorrect,
    recentAutonomous,
    3,
  );

  const distinctContextKeys = dedupeUnion(l.distinctContextKeys, r.distinctContextKeys).slice(-MAX_DISCREET_CONTEXTS);
  const distinctSessionIds = dedupeUnion(l.distinctSessionIds, r.distinctSessionIds).slice(-MAX_DISCREET_SESSIONS);
  const newer = l.lastPracticedAt >= r.lastPracticedAt ? l : r;

  const evidenceQuality =
    l.evidenceQuality === 'historical_retired' || r.evidenceQuality === 'historical_retired'
      ? 'historical_retired'
      : l.evidenceQuality === 'valid' ||
          r.evidenceQuality === 'valid' ||
          (base !== undefined && attempts > base.attempts)
        ? 'valid'
        : l.evidenceQuality ?? r.evidenceQuality;

  return {
    ...(newer),
    itemId: l.itemId,
    category: l.category,
    area: l.area,
    skillId: l.skillId,
    attempts,
    correct,
    firstTryCorrect,
    assistedCorrect,
    recentAutonomous,
    historicalMastery,
    recentMastery,
    mastery,
    confusions,
    lastPracticedAt: Math.max(l.lastPracticedAt, r.lastPracticedAt),
    nextReviewAt: earliestPositive(l.nextReviewAt, r.nextReviewAt),
    ...(distinctContextKeys.length ? { distinctContextKeys } : {}),
    ...(distinctSessionIds.length ? { distinctSessionIds } : {}),
    ...(evidenceQuality ? { evidenceQuality } : {}),
  };
}

function mergeSkillEntry(
  local: SkillProgress | undefined,
  remote: SkillProgress | undefined,
  base: SkillProgress | undefined,
): SkillProgress {
  if (local && !remote) return local;
  if (remote && !local) return remote;
  const l = local!;
  const r = remote!;

  const attempts = mergeCounter(l.attempts, r.attempts, base?.attempts);
  const correct = Math.min(attempts, mergeCounter(l.correct, r.correct, base?.correct));
  const firstTryCorrect = Math.min(correct, mergeCounter(l.firstTryCorrect, r.firstTryCorrect, base?.firstTryCorrect));
  const assistedCorrect = Math.min(correct, mergeCounter(l.assistedCorrect, r.assistedCorrect, base?.assistedCorrect));
  const sessionsCompleted = mergeCounter(l.sessionsCompleted, r.sessionsCompleted, base?.sessionsCompleted);

  const lDelta = base ? Math.max(0, l.attempts - base.attempts) : undefined;
  const rDelta = base ? Math.max(0, r.attempts - base.attempts) : undefined;
  const recentAutonomous = mergeRecentWindow(
    l.recentAutonomous,
    r.recentAutonomous,
    base?.recentAutonomous,
    l.lastPracticedAt,
    r.lastPracticedAt,
    RECENT_SKILL_WINDOW,
    lDelta,
    rDelta,
  );

  const confusions = mergeCounterMap(l.confusions, r.confusions, base?.confusions) as Record<string, number>;
  const { historicalMastery, recentMastery, mastery } = computeBlendedMastery(
    attempts,
    firstTryCorrect,
    assistedCorrect,
    recentAutonomous,
    8,
  );
  const level = (mastery < 60 ? Math.min(l.level, r.level) : Math.max(l.level, r.level)) as ConcreteDifficulty;

  return {
    skillId: l.skillId,
    area: l.area,
    attempts,
    correct,
    firstTryCorrect,
    assistedCorrect,
    recentAutonomous,
    sessionsCompleted,
    historicalMastery,
    recentMastery,
    mastery,
    level,
    confusions,
    lastPracticedAt: Math.max(l.lastPracticedAt, r.lastPracticedAt),
    nextReviewAt: earliestPositive(l.nextReviewAt, r.nextReviewAt),
  };
}

function mergeDimensionEntry(
  local: DimensionEvidence | undefined,
  remote: DimensionEvidence | undefined,
  base: DimensionEvidence | undefined,
): DimensionEvidence {
  if (local && !remote) return local;
  if (remote && !local) return remote;
  const l = local!;
  const r = remote!;

  const attempts = mergeCounter(l.attempts, r.attempts, base?.attempts);
  const autonomousAttempts = Math.min(
    attempts,
    mergeCounter(l.autonomousAttempts, r.autonomousAttempts, base?.autonomousAttempts),
  );
  const autonomousCorrect = Math.min(
    autonomousAttempts,
    mergeCounter(l.autonomousCorrect, r.autonomousCorrect, base?.autonomousCorrect),
  );
  const assistedCorrect = Math.min(
    attempts,
    mergeCounter(l.assistedCorrect, r.assistedCorrect, base?.assistedCorrect),
  );

  const lDelta = base ? Math.max(0, l.autonomousAttempts - base.autonomousAttempts) : undefined;
  const rDelta = base ? Math.max(0, r.autonomousAttempts - base.autonomousAttempts) : undefined;
  const recentAutonomous = mergeRecentWindow(
    l.recentAutonomous,
    r.recentAutonomous,
    base?.recentAutonomous,
    l.lastPracticedAt,
    r.lastPracticedAt,
    RECENT_SKILL_WINDOW,
    lDelta,
    rDelta,
  );

  return {
    dimension: l.dimension,
    attempts,
    autonomousAttempts,
    autonomousCorrect,
    assistedCorrect,
    recentAutonomous,
    mastery: computeDimensionMastery(autonomousAttempts, recentAutonomous),
    lastPracticedAt: Math.max(l.lastPracticedAt, r.lastPracticedAt),
  };
}

function mergeTopicStudyEntry(
  local: TopicStudyProgress | undefined,
  remote: TopicStudyProgress | undefined,
  base: TopicStudyProgress | undefined,
): TopicStudyProgress {
  if (local && !remote) return local;
  if (remote && !local) return remote;
  const l = local!;
  const r = remote!;
  const stepIds = new Set([...Object.keys(l.steps ?? {}), ...Object.keys(r.steps ?? {})]);
  const steps: TopicStudyProgress['steps'] = {};
  for (const stepId of stepIds) {
    const ls = l.steps?.[stepId];
    const rs = r.steps?.[stepId];
    const bs = base?.steps?.[stepId];
    if (ls && !rs) steps[stepId] = ls;
    else if (rs && !ls) steps[stepId] = rs;
    else if (ls && rs) {
      steps[stepId] = {
        sessions: mergeCounter(ls.sessions, rs.sessions, bs?.sessions),
        accuracy: Math.max(nonnegative(ls.accuracy), nonnegative(rs.accuracy)),
        updatedAt: Math.max(ls.updatedAt, rs.updatedAt),
      };
    }
  }
  const newer = l.updatedAt >= r.updatedAt ? l : r;
  return {
    sessions: mergeCounter(l.sessions, r.sessions, base?.sessions),
    lastStep: newer.lastStep,
    updatedAt: Math.max(l.updatedAt, r.updatedAt),
    steps,
  };
}

function mergeEconomy(
  localRp: RewardProgress,
  remoteRp: RewardProgress,
  baseRp: RewardProgress | undefined,
  mergedEarnedSet: Set<string>,
  preferLocal: boolean,
): RewardEconomy | undefined {
  const le = localRp.economy;
  const re = remoteRp.economy;
  const be = baseRp?.economy;
  if (!le && !re) return undefined;
  const srcL = le ?? re!;
  const srcR = re ?? le!;
  const scopeKeys = new Set([
    ...Object.keys(srcL.scopes ?? {}),
    ...Object.keys(srcR.scopes ?? {}),
  ]);
  const scopes: RewardEconomy['scopes'] = {};
  for (const k of scopeKeys) {
    const ls = srcL.scopes?.[k];
    const rs = srcR.scopes?.[k];
    const bs = be?.scopes?.[k];
    if (ls && !rs) scopes[k] = ls;
    else if (rs && !ls) scopes[k] = rs;
    else if (ls && rs) {
      if (ls.day === rs.day) {
        const sameBase = bs && bs.day === ls.day ? bs.count : undefined;
        scopes[k] = {
          lastAt: Math.max(ls.lastAt, rs.lastAt),
          day: ls.day,
          count: mergeCounter(ls.count, rs.count, sameBase),
          lastAccuracy: Math.max(ls.lastAccuracy ?? 0, rs.lastAccuracy ?? 0),
        };
      } else {
        scopes[k] = ls.day > rs.day ? ls : rs;
      }
    }
  }

  const relocked: Record<string, number> = {};
  const relockedKeys = new Set([
    ...Object.keys(srcL.relocked ?? {}),
    ...Object.keys(srcR.relocked ?? {}),
  ]);
  for (const k of relockedKeys) {
    if (mergedEarnedSet.has(k)) continue;
    const val = srcL.relocked?.[k] ?? srcR.relocked?.[k];
    if (typeof val === 'number' && Number.isFinite(val)) relocked[k] = val;
  }

  return {
    version: 2,
    pace: pickField(srcL.pace, srcR.pace, be?.pace, preferLocal),
    byWorld: mergeCounterMap(srcL.byWorld, srcR.byWorld, be?.byWorld),
    byArea: mergeCounterMap(srcL.byArea, srcR.byArea, be?.byArea),
    scopes,
    reviews: mergeCounter(srcL.reviews, srcR.reviews, be?.reviews),
    relocked,
  };
}

function mergeDispenser(
  localRp: RewardProgress,
  remoteRp: RewardProgress,
  mergedEarnedSet: Set<string>,
  mergedUnlockedTreasures: Set<string>,
  preferLocal: boolean,
): RewardDispenserState | undefined {
  const ld = localRp.dispenser;
  const rd = remoteRp.dispenser;
  if (!ld && !rd) return undefined;

  const localGrantedAt = ld?.lastGranted?.grantedAt ?? 0;
  const remoteGrantedAt = rd?.lastGranted?.grantedAt ?? 0;
  const useLocalLast =
    localGrantedAt !== remoteGrantedAt ? localGrantedAt > remoteGrantedAt : preferLocal;

  const pendingMeritIds = dedupeUnion(ld?.pendingMeritIds, rd?.pendingMeritIds).filter(
    (id) => !mergedEarnedSet.has(id) && !mergedUnlockedTreasures.has(id),
  );
  const lc = ld?.recentCategories ?? [];
  const rc = rd?.recentCategories ?? [];
  const recentCategories = (
    stableJson(lc) === stableJson(rc)
      ? [...lc]
      : useLocalLast
        ? [...rc, ...lc]
        : [...lc, ...rc]
  ).slice(-MAX_RECENT_CATEGORIES) as CollectibleCategory[];

  const shortSessionProgress = Math.max(
    ld?.shortSessionProgress ?? 0,
    rd?.shortSessionProgress ?? 0,
  ) as 0 | 1;

  const lastSource = useLocalLast ? ld : rd;
  return {
    shortSessionProgress,
    recentCategories,
    pendingMeritIds,
    ...(lastSource?.lastProcessedSessionId
      ? { lastProcessedSessionId: lastSource.lastProcessedSessionId }
      : {}),
    ...(lastSource?.lastGranted ? { lastGranted: lastSource.lastGranted } : {}),
  };
}

function mergeProfilePair(
  localRaw: Profile,
  remoteRaw: Profile,
  baseRaw: Profile | undefined,
  keepLocalDevicePrefs: boolean,
): { profile: Profile; summary: ReconcileProfileSummary } {
  const l = normalizeProfile(localRaw);
  const r = normalizeProfile(remoteRaw);
  const b = baseRaw ? normalizeProfile(baseRaw) : undefined;
  const preferLocal = l.updatedAt >= r.updatedAt;

  const lRp = l.rewardProgress!;
  const rRp = r.rewardProgress!;
  const bRp = b?.rewardProgress;

  const sessions = mergeByIdSorted<SessionRecord>(l.sessions, r.sessions, MAX_SESSIONS);
  const recentAttempts = mergeByIdSorted<AttemptRecord>(l.recentAttempts, r.recentAttempts, MAX_ATTEMPTS);

  const completedLevels = dedupeUnion(l.completedLevels, r.completedLevels);
  const practicedLevels = dedupeUnion(l.practicedLevels, r.practicedLevels);
  const unlockedRewardIds = dedupeUnion(l.unlockedRewardIds, r.unlockedRewardIds);
  const unlockedAccessories = dedupeUnion(l.unlockedAccessories, r.unlockedAccessories);
  const storyIds = dedupeUnion(lRp.storyIds, rRp.storyIds);
  const earnedIds = dedupeUnion(lRp.earnedIds, rRp.earnedIds);
  const earnedSet = new Set(earnedIds);
  const unlockedTreasureSet = new Set(unlockedRewardIds);

  const areaStars = mergeMaxMap<AreaId>(l.areaStars, r.areaStars);
  const levelStars = mergeMaxMap<string>(l.levelStars, r.levelStars) as Record<string, 1 | 2 | 3>;
  const levelBestAccuracy = mergeMaxMap<string>(l.levelBestAccuracy, r.levelBestAccuracy) as Record<string, number>;
  const collectibles = {
    ...l.collectibles,
    ...mergeMaxMap<WorldId>(l.collectibles, r.collectibles),
  } as Record<WorldId, number>;

  // Star economy: 3-way delta minus verified overlapping session stars & duplicate shop purchases.
  const lTotal = nonnegative(l.totalStarsEarned);
  const rTotal = nonnegative(r.totalStarsEarned);
  const lSpent = nonnegative(lRp.spentStars);
  const rSpent = nonnegative(rRp.spentStars);
  let totalStarsEarned: number;
  let spentStars: number;
  let duplicatePurchasesPrevented = 0;

  if (b && bRp) {
    const bTotal = nonnegative(b.totalStarsEarned);
    const bSpent = nonnegative(bRp.spentStars);
    const deltaLocal = Math.max(0, lTotal - bTotal);
    const deltaRemote = Math.max(0, rTotal - bTotal);

    const baseSessionIds = new Set((b.sessions ?? []).map((s) => s.id));
    const localNewSessions = new Map(
      (l.sessions ?? []).filter((s) => !baseSessionIds.has(s.id)).map((s) => [s.id, s]),
    );
    let overlapStars = 0;
    for (const rs of r.sessions ?? []) {
      if (!baseSessionIds.has(rs.id) && localNewSessions.has(rs.id) && isLearningRewardArea(rs.area)) {
        overlapStars += nonnegative(rs.stars);
      }
    }
    const cappedOverlapStars = Math.min(overlapStars, deltaLocal, deltaRemote);
    totalStarsEarned = Math.max(lTotal, rTotal, bTotal + deltaLocal + deltaRemote - cappedOverlapStars);

    const deltaLocalSpent = Math.max(0, lSpent - bSpent);
    const deltaRemoteSpent = Math.max(0, rSpent - bSpent);
    const baseEarned = new Set(bRp.earnedIds);
    const localNewEarned = new Set(lRp.earnedIds.filter((id) => !baseEarned.has(id)));
    let overlapSpend = 0;
    for (const id of rRp.earnedIds) {
      if (!baseEarned.has(id) && localNewEarned.has(id)) {
        const price = SHOP_PRICE_BY_ID.get(id);
        if (price !== undefined) {
          overlapSpend += price;
          duplicatePurchasesPrevented++;
        }
      }
    }
    const deduction = Math.min(overlapSpend, deltaLocalSpent, deltaRemoteSpent);
    spentStars = Math.min(totalStarsEarned, Math.max(0, bSpent + deltaLocalSpent + deltaRemoteSpent - deduction));
  } else {
    totalStarsEarned = Math.max(lTotal, rTotal);
    spentStars = Math.min(totalStarsEarned, Math.max(lSpent, rSpent));
  }

  // Adaptive learning maps
  const itemKeys = new Set([...Object.keys(l.itemMastery ?? {}), ...Object.keys(r.itemMastery ?? {})]);
  const itemMastery: Record<string, ItemMastery> = {};
  for (const k of itemKeys) {
    itemMastery[k] = mergeItemMasteryEntry(l.itemMastery?.[k], r.itemMastery?.[k], b?.itemMastery?.[k]);
  }

  const skillKeys = new Set([...Object.keys(l.skills ?? {}), ...Object.keys(r.skills ?? {})]);
  const skills: Record<string, SkillProgress> = {};
  for (const k of skillKeys) {
    skills[k] = mergeSkillEntry(l.skills?.[k], r.skills?.[k], b?.skills?.[k]);
  }

  const dimKeys = new Set<EvidenceDimension>([
    ...(Object.keys(l.evidenceByDimension ?? {}) as EvidenceDimension[]),
    ...(Object.keys(r.evidenceByDimension ?? {}) as EvidenceDimension[]),
  ]);
  const evidenceByDimension: Partial<Record<EvidenceDimension, DimensionEvidence>> = {};
  for (const dim of dimKeys) {
    const mergedDim = mergeDimensionEntry(
      l.evidenceByDimension?.[dim],
      r.evidenceByDimension?.[dim],
      b?.evidenceByDimension?.[dim],
    );
    if (mergedDim) evidenceByDimension[dim] = mergedDim;
  }

  const topicKeys = new Set([...Object.keys(l.topicStudy ?? {}), ...Object.keys(r.topicStudy ?? {})]);
  const topicStudy: Record<string, TopicStudyProgress> = {};
  for (const k of topicKeys) {
    topicStudy[k] = mergeTopicStudyEntry(l.topicStudy?.[k], r.topicStudy?.[k], b?.topicStudy?.[k]);
  }

  const advancedMathSuccesses = mergeCounterMap(
    l.advancedMathSuccesses,
    r.advancedMathSuccesses,
    b?.advancedMathSuccesses,
  ) as Record<string, number>;

  const sessionsByArea = mergeCounterMap(lRp.sessionsByArea, rRp.sessionsByArea, bRp?.sessionsByArea);
  const learningByWorld = mergeCounterMap(lRp.learningByWorld, rRp.learningByWorld, bRp?.learningByWorld);
  const economy = mergeEconomy(lRp, rRp, bRp, earnedSet, preferLocal);
  const dispenser = mergeDispenser(lRp, rRp, earnedSet, unlockedTreasureSet, preferLocal);

  const mergedRp: RewardProgress = {
    ...(economy ? { economy } : {}),
    ...(dispenser ? { dispenser } : {}),
    sessionsByArea,
    learningByWorld,
    storyIds,
    earnedIds,
    wardrobe: pickField(lRp.wardrobe, rRp.wardrobe, bRp?.wardrobe, preferLocal),
    customWardrobe: pickField(lRp.customWardrobe, rRp.customWardrobe, bRp?.customWardrobe, preferLocal),
    spentStars,
    room: pickField(lRp.room, rRp.room, bRp?.room, preferLocal),
    roomPositions: pickField(lRp.roomPositions, rRp.roomPositions, bRp?.roomPositions, preferLocal),
    ...(pickField(lRp.petPosition, rRp.petPosition, bRp?.petPosition, preferLocal)
      ? { petPosition: pickField(lRp.petPosition, rRp.petPosition, bRp?.petPosition, preferLocal) }
      : {}),
    ...(pickField(lRp.goalId, rRp.goalId, bRp?.goalId, preferLocal)
      ? { goalId: pickField(lRp.goalId, rRp.goalId, bRp?.goalId, preferLocal) }
      : {}),
  };

  const mergedCandidate: Profile = {
    ...l,
    name: pickField(l.name, r.name, b?.name, preferLocal),
    age: pickField(l.age, r.age, b?.age, preferLocal),
    genderPref: pickField(l.genderPref, r.genderPref, b?.genderPref, preferLocal),
    onboardingCompleted: Boolean(l.onboardingCompleted || r.onboardingCompleted),
    priorityAreas: pickField(l.priorityAreas, r.priorityAreas, b?.priorityAreas, preferLocal),
    fixedMechanicMode: pickField(l.fixedMechanicMode, r.fixedMechanicMode, b?.fixedMechanicMode, preferLocal),
    parentUnlockAllLevels: pickField(
      l.parentUnlockAllLevels,
      r.parentUnlockAllLevels,
      b?.parentUnlockAllLevels,
      preferLocal,
    ),
    companionId: pickField(l.companionId, r.companionId, b?.companionId, preferLocal),
    accessoryId: pickField(l.accessoryId, r.accessoryId, b?.accessoryId, preferLocal),
    outfitId: pickField(l.outfitId, r.outfitId, b?.outfitId, preferLocal),
    difficultyMode: pickField(l.difficultyMode, r.difficultyMode, b?.difficultyMode, preferLocal),
    areaDifficulty: pickField(l.areaDifficulty, r.areaDifficulty, b?.areaDifficulty, preferLocal),
    learningAids: pickField(l.learningAids, r.learningAids, b?.learningAids, preferLocal),
    sessionLength: pickField(l.sessionLength, r.sessionLength, b?.sessionLength, preferLocal),
    audio: keepLocalDevicePrefs ? { ...l.audio } : pickField(l.audio, r.audio, b?.audio, preferLocal),
    accessibility: keepLocalDevicePrefs
      ? { ...l.accessibility }
      : pickField(l.accessibility, r.accessibility, b?.accessibility, preferLocal),
    worldRotation: pickField(l.worldRotation, r.worldRotation, b?.worldRotation, preferLocal),
    skills,
    itemMastery,
    areaStars,
    levelStars,
    levelBestAccuracy,
    practicedLevels,
    completedLevels,
    totalStarsEarned,
    ...(Object.keys(advancedMathSuccesses).length ? { advancedMathSuccesses } : {}),
    collectibles,
    unlockedRewardIds,
    unlockedAccessories,
    recentAttempts,
    sessions,
    ...(Object.keys(topicStudy).length ? { topicStudy } : {}),
    ...(Object.keys(evidenceByDimension).length ? { evidenceByDimension } : {}),
    pedagogicalMigrationVersion: Math.max(
      l.pedagogicalMigrationVersion ?? 0,
      r.pedagogicalMigrationVersion ?? 0,
    ),
    rewardProgress: mergedRp,
    createdAt: Math.min(l.createdAt || Date.now(), r.createdAt || Date.now()),
    updatedAt: Math.max(l.updatedAt || 0, r.updatedAt || 0),
  };

  mergedCandidate.rewardProgress = normalizeRewardProgress(mergedCandidate);
  const normalized = normalizeProfile(mergedCandidate);

  const preservedWeaknessItems = Object.values(normalized.itemMastery ?? {}).filter(
    (entry) => entry.mastery < 70 || Object.keys(entry.confusions ?? {}).length > 0,
  ).length;

  return {
    profile: normalized,
    summary: {
      profileId: normalized.id,
      mode: b ? '3-way' : '2-way',
      duplicatePurchasesPrevented,
      preservedWeaknessItems,
    },
  };
}

export function summarizeSnapshot(db: LeaDatabase): SnapshotMetrics {
  let totalStars = 0;
  let spentStars = 0;
  let completedLevels = 0;
  let sessions = 0;
  let earnedItems = 0;
  let unlockedTreasures = 0;

  for (const raw of db.profiles) {
    const p = normalizeProfile(raw);
    totalStars += nonnegative(p.totalStarsEarned);
    spentStars += nonnegative(p.rewardProgress?.spentStars);
    completedLevels += new Set(p.completedLevels ?? []).size;
    sessions += (p.sessions ?? []).length;
    earnedItems += new Set(p.rewardProgress?.earnedIds ?? []).size;
    unlockedTreasures += new Set(p.unlockedRewardIds ?? []).size;
  }

  return {
    profiles: db.profiles.length,
    totalStars,
    spentStars,
    completedLevels,
    sessions,
    earnedItems,
    unlockedTreasures,
  };
}

export function reconcileDatabases(
  local: LeaDatabase,
  remote: LeaDatabase,
  base?: LeaDatabase | null,
  options?: ReconcileOptions,
): ReconcileResult {
  const keepLocalDevicePrefs = options?.keepLocalDevicePrefs !== false;
  const now = options?.now ?? Date.now();
  const mode: '3-way' | '2-way' = base ? '3-way' : '2-way';

  const localMap = new Map(local.profiles.map((p) => [p.id, p]));
  const remoteMap = new Map(remote.profiles.map((p) => [p.id, p]));
  const baseMap = new Map((base?.profiles ?? []).map((p) => [p.id, p]));
  const allIds = [...new Set([...localMap.keys(), ...remoteMap.keys()])];

  const profiles: Profile[] = [];
  const profileSummaries: ReconcileProfileSummary[] = [];
  let duplicatePurchasesPrevented = 0;
  let preservedWeaknessItems = 0;

  for (const id of allIds) {
    const lp = localMap.get(id);
    const rp = remoteMap.get(id);
    const bp = baseMap.get(id);

    if (lp && rp) {
      const { profile, summary } = mergeProfilePair(lp, rp, bp, keepLocalDevicePrefs);
      profiles.push(profile);
      profileSummaries.push(summary);
      duplicatePurchasesPrevented += summary.duplicatePurchasesPrevented;
      preservedWeaknessItems += summary.preservedWeaknessItems;
    } else if (lp) {
      const normalized = normalizeProfile(lp);
      const weaknesses = Object.values(normalized.itemMastery ?? {}).filter(
        (entry) => entry.mastery < 70 || Object.keys(entry.confusions ?? {}).length > 0,
      ).length;
      profiles.push(normalized);
      profileSummaries.push({
        profileId: normalized.id,
        mode: 'only-local',
        duplicatePurchasesPrevented: 0,
        preservedWeaknessItems: weaknesses,
      });
      preservedWeaknessItems += weaknesses;
    } else if (rp) {
      const normalized = normalizeProfile(rp);
      const weaknesses = Object.values(normalized.itemMastery ?? {}).filter(
        (entry) => entry.mastery < 70 || Object.keys(entry.confusions ?? {}).length > 0,
      ).length;
      profiles.push(normalized);
      profileSummaries.push({
        profileId: normalized.id,
        mode: 'only-remote',
        duplicatePurchasesPrevented: 0,
        preservedWeaknessItems: weaknesses,
      });
      preservedWeaknessItems += weaknesses;
    }
  }

  const activeProfileId = profiles.some((p) => p.id === local.activeProfileId)
    ? local.activeProfileId
    : profiles.some((p) => p.id === remote.activeProfileId)
      ? remote.activeProfileId
      : profiles[0]?.id ?? local.activeProfileId;

  const legacyBackup =
    local.legacyBackup || remote.legacyBackup
      ? { ...mergeMaxMap(local.legacyBackup, remote.legacyBackup) } as Record<string, number>
      : undefined;

  const mergedRaw: LeaDatabase = {
    version: Math.max(local.version, remote.version),
    activeProfileId,
    profiles,
    legacyMigrated: Boolean(local.legacyMigrated || remote.legacyMigrated),
    ...(legacyBackup ? { legacyBackup } : {}),
    updatedAt: Math.max(now, local.updatedAt ?? 0, remote.updatedAt ?? 0),
  };

  // Ensure device-local preference contract holds identically across single/multi-profile merges.
  const merged = applyLocalDevicePreferences(mergedRaw, local, keepLocalDevicePrefs);

  return {
    merged,
    mode,
    localSummary: summarizeSnapshot(local),
    remoteSummary: summarizeSnapshot(remote),
    mergedSummary: summarizeSnapshot(merged),
    profileSummaries,
    duplicatePurchasesPrevented,
    preservedWeaknessItems,
  };
}
