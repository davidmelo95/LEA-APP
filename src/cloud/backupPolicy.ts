import type { LeaDatabase } from '../types/lea';

// Leave generous room for document metadata and Firestore's 1 MiB document limit.
export const MAX_BACKUP_BYTES = 750_000;
export const BACKUP_INTERVAL_MS = 30_000;
export type BackupRecord = { payload: string; localRevision: number };

export function encodeCloudBackup(db: LeaDatabase): BackupRecord {
  const payload = JSON.stringify(db);
  if (new TextEncoder().encode(payload).length > MAX_BACKUP_BYTES) {
    throw new Error('El respaldo supera el límite de esta versión. Conserva el respaldo JSON manual.');
  }
  const localRevision = db.updatedAt;
  if (typeof localRevision !== 'number' || !Number.isSafeInteger(localRevision) || localRevision <= 0) {
    throw new Error('El progreso no tiene una revisión válida.');
  }
  return { payload, localRevision };
}

export function backupDecision(previous: BackupRecord | undefined, next: BackupRecord, expectedRevision?: number | null): 'write' | 'unchanged' | 'conflict' {
  if (!previous) return expectedRevision == null ? 'write' : 'conflict';
  if (previous.payload === next.payload) return 'unchanged';
  if (expectedRevision !== undefined && previous.localRevision !== expectedRevision) return 'conflict';
  // Never allow a stale tab to replace a newer snapshot of the same installation.
  return previous.localRevision >= next.localRevision ? 'conflict' : 'write';
}
