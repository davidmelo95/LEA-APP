import type { LeaDatabase } from '../types/lea';
import { splitSnapshot } from './snapshotParts';
export const BACKUP_INTERVAL_MS = 30_000;
export type BackupRecord = { payload: string; localRevision: number };

export function encodeCloudBackup(db: LeaDatabase): BackupRecord {
  const payload = JSON.stringify(db);
  splitSnapshot(payload); // Reject oversized snapshots before touching the server.
  const localRevision = db.updatedAt;
  if (typeof localRevision !== 'number' || !Number.isSafeInteger(localRevision) || localRevision <= 0) throw new Error('El progreso no tiene una revisión válida.');
  return { payload, localRevision };
}
export function backupDecision(previous: BackupRecord | undefined, next: BackupRecord, expectedRevision?: number | null): 'write' | 'unchanged' | 'conflict' {
  if (!previous) return expectedRevision == null ? 'write' : 'conflict';
  if (previous.payload === next.payload) return 'unchanged';
  if (expectedRevision !== undefined && previous.localRevision !== expectedRevision) return 'conflict';
  return previous.localRevision >= next.localRevision ? 'conflict' : 'write';
}
