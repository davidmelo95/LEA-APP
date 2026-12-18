import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, type User } from 'firebase/auth';
import { collection, doc, getDocsFromServer, getFirestore, runTransaction, serverTimestamp } from 'firebase/firestore';
import { backupDecision, type BackupRecord } from './backupPolicy';

// Public web SDK configuration, not an administrator key or a service account.
// Access to educational data is enforced by the UID-scoped Firestore rules.
const config = {
  apiKey: "AIzaSyD2rCWj_IsnGIUOvpdzr2A3An0tBF-FZ-8",
  authDomain: "leah-87d26.firebaseapp.com",
  projectId: "leah-87d26",
  storageBucket: "leah-87d26.firebasestorage.app",
  messagingSenderId: "1005302310107",
  appId: "1:1005302310107:web:1095000776309a65af58fe"
};
function app() { return getApps().some(a => a.name === 'lea-cloud') ? getApp('lea-cloud') : initializeApp(config, 'lea-cloud'); }
function auth() { return getAuth(app()); }
function store() { return getFirestore(app()); }
export function observeAccount(callback: (user: User | null) => void, onError: (error: Error) => void) {
  return onAuthStateChanged(auth(), callback, onError);
}
export function loginGoogle() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  return signInWithPopup(auth(), provider);
}
export function logoutGoogle() { return signOut(auth()); }
export type CloudCopy = BackupRecord & { id: string; savedAt: number };
function assertAccount(uid: string) {
  if (auth().currentUser?.uid !== uid) throw new Error('La cuenta de Google cambió.');
}
export async function uploadCopy(uid: string, installation: string, next: BackupRecord, expectedRevision: number | null, stillAllowed: () => boolean) {
  assertAccount(uid);
  const ref = doc(store(), 'leaAccounts', uid, 'deviceBackups', installation);
  return runTransaction(store(), async tx => {
    assertAccount(uid);
    if (!stillAllowed()) throw new Error('Respaldo automático pausado.');
    const old = await tx.get(ref);
    const previous = old.exists() ? old.data() as BackupRecord : undefined;
    const action = backupDecision(previous, next, expectedRevision);
    if (action === 'conflict') throw new Error('Hay un respaldo más reciente de este dispositivo. Descárgalo antes de continuar.');
    if (!stillAllowed()) throw new Error('Respaldo automático pausado.');
    if (action === 'write') tx.set(ref, { ...next, savedAt: serverTimestamp() });
    return action;
  });
}
export async function listCopies(uid: string): Promise<CloudCopy[]> {
  assertAccount(uid);
  const result = await getDocsFromServer(collection(store(), 'leaAccounts', uid, 'deviceBackups'));
  assertAccount(uid);
  return result.docs.map(d => {
    const value = d.data();
    return { id: d.id, payload: String(value.payload), localRevision: Number(value.localRevision), savedAt: value.savedAt?.toMillis?.() ?? 0 };
  }).sort((a,b) => b.savedAt-a.savedAt);
}
