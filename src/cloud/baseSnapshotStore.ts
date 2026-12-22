import type { LeaDatabase } from '../types/lea';

const CLOUD_META_IDB_NAME = 'lea_cloud_meta_idb';
const CLOUD_META_IDB_VERSION = 1;
const SYNC_BASE_STORE = 'sync_bases';

function openCloudMetaDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(CLOUD_META_IDB_NAME, CLOUD_META_IDB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(SYNC_BASE_STORE)) {
          db.createObjectStore(SYNC_BASE_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

/**
 * Loads the last known common snapshot for 3-way sync reconciliation.
 * Stored in its own IndexedDB (`lea_cloud_meta_idb`) so `lea_app_idb` and
 * `DB_VERSION = 4` remain completely untouched.
 */
export async function loadBaseSnapshot(uid: string): Promise<LeaDatabase | null> {
  const db = await openCloudMetaDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(SYNC_BASE_STORE, 'readonly');
      const req = tx.objectStore(SYNC_BASE_STORE).get(uid);
      req.onsuccess = () => {
        const raw = req.result;
        resolve(typeof raw === 'string' ? (JSON.parse(raw) as LeaDatabase) : null);
      };
      req.onerror = () => resolve(null);
      tx.oncomplete = () => db.close();
      tx.onerror = () => db.close();
    } catch {
      try { db.close(); } catch { /* ignore */ }
      resolve(null);
    }
  });
}

export async function saveBaseSnapshot(uid: string, snapshot: LeaDatabase): Promise<void> {
  const db = await openCloudMetaDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(SYNC_BASE_STORE, 'readwrite');
      tx.objectStore(SYNC_BASE_STORE).put(JSON.stringify(snapshot), uid);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      try { db.close(); } catch { /* ignore */ }
      resolve();
    }
  });
}

export async function clearBaseSnapshot(uid: string): Promise<void> {
  const db = await openCloudMetaDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(SYNC_BASE_STORE, 'readwrite');
      tx.objectStore(SYNC_BASE_STORE).delete(uid);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      try { db.close(); } catch { /* ignore */ }
      resolve();
    }
  });
}
