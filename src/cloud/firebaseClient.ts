import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, type User } from 'firebase/auth';
import { collection, doc, getDocsFromServer, getDocFromServer, getFirestore, runTransaction, serverTimestamp, writeBatch } from 'firebase/firestore';
import { type BackupRecord } from './backupPolicy';
import { splitSnapshot, joinSnapshot, snapshotDigest, MAX_PARTS } from './snapshotParts';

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
export function observeAccount(callback: (user: User | null) => void, onError: (error: Error) => void) { return onAuthStateChanged(auth(), callback, onError); }
export function loginGoogle() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  return signInWithPopup(auth(), provider);
}
export function logoutGoogle() { return signOut(auth()); }
export type CloudCopy = BackupRecord & { id: string; savedAt: number; digest: string };
export const SHARED_ID = 'shared-progress-v1';
function assertAccount(uid: string) {
  if (auth().currentUser?.uid !== uid) throw new Error('La cuenta de Google cambió.');
}
function copyRef(uid:string,id:string) {return doc(store(),'leaAccounts',uid,'deviceBackups',id);}
export async function uploadCopy(uid: string, installation: string, next: BackupRecord, expectedRevision: number | null, stillAllowed: () => boolean):Promise<number> {
  assertAccount(uid);
  const parts=splitSnapshot(next.payload), digest=await snapshotDigest(next.payload);
  const ref=copyRef(uid,installation);
  return runTransaction(store(), async tx => {
    assertAccount(uid);
    if (!stillAllowed()) throw new Error('Respaldo automático pausado.');
    const old=await tx.get(ref), previous=old.data();
    const oldCount=previous?.partCount??0;
    if(!Number.isInteger(oldCount)||oldCount<0||oldCount>MAX_PARTS)throw new Error('Formato de respaldo incompatible.');
    if(previous && (previous.digest===digest||previous.payload===next.payload)) return Number(previous.localRevision);
    if((previous?previous.localRevision:null)!==expectedRevision || (previous && previous.localRevision>=next.localRevision))throw new Error('Hay otro respaldo más reciente. Se conservaron ambas copias; revisa el respaldo antes de continuar.');
    if(!stillAllowed())throw new Error('Respaldo automático pausado.');
    tx.set(ref,{digest,partCount:parts.length,localRevision:next.localRevision,savedAt:serverTimestamp()});
    parts.forEach((payload,i)=>tx.set(doc(ref,'parts',String(i)),{payload,digest,index:i}));
    for(let i=parts.length;i<oldCount;i++)tx.delete(doc(ref,'parts',String(i)));
    return next.localRevision;
  });
}
export async function readCopyHead(uid:string,id:string):Promise<{digest:string;localRevision:number}|null>{
  assertAccount(uid);
  const snap=await getDocFromServer(copyRef(uid,id));
  assertAccount(uid);
  if(!snap.exists())return null;
  const data=snap.data();
  if(!Number.isSafeInteger(data.localRevision)||typeof data.digest!=='string')throw new Error('Copia compartida incompatible.');
  return {digest:data.digest,localRevision:data.localRevision};
}
export async function readCopy(uid:string,id:string):Promise<CloudCopy|null>{
  assertAccount(uid);
  const ref=copyRef(uid,id);
  const result=await runTransaction(store(),async tx=>{
    assertAccount(uid);
    const snap=await tx.get(ref);
    if(!snap.exists())return null;
    const data=snap.data();
    const localRevision=Number(data.localRevision),savedAt=data.savedAt?.toMillis?.()??0;
    if(typeof data.payload==='string')return {id,payload:data.payload,localRevision,savedAt,digest:await snapshotDigest(data.payload)};
    const n=data.partCount;
    if(!Number.isInteger(n)||n<1||n>MAX_PARTS||typeof data.digest!=='string')throw new Error('Respaldo incompatible.');
    const parts=await Promise.all(Array.from({length:n},(_,i)=>tx.get(doc(ref,'parts',String(i)))));
    const payload=joinSnapshot(parts.map((part,i)=>{
      const p=part.data();
      if(!p||p.index!==i||p.digest!==data.digest)throw new Error('Respaldo incompleto.');
      return p.payload as string;
    }),n);
    if(await snapshotDigest(payload)!==data.digest)throw new Error('Respaldo dañado: no se restauró.');
    return {id,payload,localRevision,savedAt,digest:data.digest as string};
  });
  assertAccount(uid);
  return result;
}
export type CloudCopyHead = { id: string; digest: string; localRevision: number; partCount: number; savedAt: number };
export async function listCopyHeads(uid: string): Promise<CloudCopyHead[]> {
  assertAccount(uid);
  const result = await getDocsFromServer(collection(store(), 'leaAccounts', uid, 'deviceBackups'));
  assertAccount(uid);
  const heads: CloudCopyHead[] = [];
  for (const d of result.docs) {
    const data = d.data();
    const localRevision = Number(data.localRevision);
    if (!Number.isSafeInteger(localRevision) || localRevision <= 0) continue;
    const savedAt = data.savedAt?.toMillis?.() ?? 0;
    const partCount = Number.isInteger(data.partCount) ? Number(data.partCount) : 0;
    const digest = typeof data.digest === 'string' ? data.digest : '';
    heads.push({ id: d.id, digest, localRevision, partCount, savedAt });
  }
  return heads.sort((a, b) => b.savedAt - a.savedAt);
}
export async function deleteCopy(uid: string, id: string): Promise<void> {
  assertAccount(uid);
  if (id === SHARED_ID) throw new Error('No se permite eliminar la copia compartida activa.');
  const ref = copyRef(uid, id);
  const partsSnap = await getDocsFromServer(collection(ref, 'parts'));
  assertAccount(uid);
  const batch = writeBatch(store());
  for (const p of partsSnap.docs) batch.delete(p.ref);
  batch.delete(ref);
  await batch.commit();
  assertAccount(uid);
}
export async function listCopies(uid: string): Promise<CloudCopy[]> {
  assertAccount(uid);
  const result=await getDocsFromServer(collection(store(),'leaAccounts',uid,'deviceBackups'));
  const copies=await Promise.all(result.docs.map(d=>readCopy(uid,d.id)));
  assertAccount(uid);
  return copies.filter((c):c is CloudCopy=>c!==null).sort((a,b)=>b.savedAt-a.savedAt);
}
