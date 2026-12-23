const SHARED_BACKUP_ID = 'shared-progress-v1';

export const ARCHIVE_PREFIX = 'archive-';
export const MAX_ARCHIVE_COPIES = 6;
export const MIN_ARCHIVE_KEEP = 2;
export const ARCHIVE_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;
export const MAX_OTHER_DEVICE_COPIES = 4;
export const STALE_DEVICE_MAX_AGE_MS = 60 * 24 * 60 * 60 * 1000;
export const MAX_TOTAL_COPIES = 14;

export type CloudCopyCategory = 'shared' | 'current_device' | 'archive' | 'other_device';

export interface RetentionCopyMeta {
  id: string;
  savedAt: number;
  localRevision?: number;
}

/**
 * Generates an archive document ID strictly matching Firestore rule:
 * `^[a-zA-Z0-9-]{16,64}$` (length = 32 chars).
 */
export function makeArchiveCopyId(): string {
  const token =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 24)
      : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 14)}`.padEnd(24, '0').slice(0, 24);
  return `${ARCHIVE_PREFIX}${token}`;
}

export function classifyCloudCopy(id: string, currentInstallationId: string): CloudCopyCategory {
  if (id === SHARED_BACKUP_ID) return 'shared';
  if (currentInstallationId && id === currentInstallationId) return 'current_device';
  if (id.startsWith(ARCHIVE_PREFIX)) return 'archive';
  return 'other_device';
}

function compareNewestFirst(a: RetentionCopyMeta, b: RetentionCopyMeta): number {
  if (b.savedAt !== a.savedAt) return b.savedAt - a.savedAt;
  const revA = a.localRevision ?? 0;
  const revB = b.localRevision ?? 0;
  if (revB !== revA) return revB - revA;
  return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
}

/**
 * Computes a conservative retention cleanup plan compatible with Spark quotas and
 * existing Firestore rules. Never deletes the shared copy, the current installation,
 * or the sole copy.
 */
export function planRetentionCleanup<T extends RetentionCopyMeta>(
  copies: T[],
  options: { currentInstallationId: string; now?: number },
): { keep: T[]; toDelete: T[] } {
  if (copies.length <= 1) {
    return { keep: [...copies], toDelete: [] };
  }
  const now = options.now ?? Date.now();
  const sorted = [...copies].sort(compareNewestFirst);
  const keepSet = new Set<string>();
  const deleteIds = new Set<string>();

  const archives: T[] = [];
  const otherDevices: T[] = [];

  for (const copy of sorted) {
    const kind = classifyCloudCopy(copy.id, options.currentInstallationId);
    if (kind === 'shared' || kind === 'current_device') {
      keepSet.add(copy.id);
    } else if (kind === 'archive') {
      archives.push(copy);
    } else {
      otherDevices.push(copy);
    }
  }

  archives.forEach((copy, idx) => {
    if (idx < MIN_ARCHIVE_KEEP) {
      keepSet.add(copy.id);
    } else if (idx < MAX_ARCHIVE_COPIES && (copy.savedAt <= 0 || now - copy.savedAt <= ARCHIVE_MAX_AGE_MS)) {
      keepSet.add(copy.id);
    } else {
      deleteIds.add(copy.id);
    }
  });

  otherDevices.forEach((copy, idx) => {
    if (idx < MAX_OTHER_DEVICE_COPIES) {
      keepSet.add(copy.id);
    } else if (copy.savedAt > 0 && now - copy.savedAt > STALE_DEVICE_MAX_AGE_MS) {
      deleteIds.add(copy.id);
    } else {
      keepSet.add(copy.id);
    }
  });

  // Enforce MAX_TOTAL_COPIES by trimming oldest removable copies first (archives, then other devices).
  // Never trim shared, current_device, or the MIN_ARCHIVE_KEEP newest archives unless necessary for cap.
  if (keepSet.size > MAX_TOTAL_COPIES) {
    const trimCandidates: T[] = [];
    for (let i = archives.length - 1; i >= MIN_ARCHIVE_KEEP; i--) {
      if (keepSet.has(archives[i].id)) trimCandidates.push(archives[i]);
    }
    for (let i = otherDevices.length - 1; i >= MAX_OTHER_DEVICE_COPIES; i--) {
      if (keepSet.has(otherDevices[i].id)) trimCandidates.push(otherDevices[i]);
    }
    for (let i = otherDevices.length - 1; i >= 0 && i < MAX_OTHER_DEVICE_COPIES; i--) {
      if (keepSet.has(otherDevices[i].id)) trimCandidates.push(otherDevices[i]);
    }
    for (let i = archives.length - 1; i >= 0 && i < MIN_ARCHIVE_KEEP; i--) {
      if (keepSet.has(archives[i].id)) trimCandidates.push(archives[i]);
    }
    for (const candidate of trimCandidates) {
      if (keepSet.size <= MAX_TOTAL_COPIES) break;
      keepSet.delete(candidate.id);
      deleteIds.add(candidate.id);
    }
  }

  // Final guard: never return empty keep if input was non-empty.
  if (keepSet.size === 0 && sorted.length > 0) {
    keepSet.add(sorted[0].id);
    deleteIds.delete(sorted[0].id);
  }

  const keep: T[] = [];
  const toDelete: T[] = [];
  for (const copy of sorted) {
    if (deleteIds.has(copy.id)) toDelete.push(copy);
    else keep.push(copy);
  }
  return { keep, toDelete };
}
