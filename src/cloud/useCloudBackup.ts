import { useCallback, useEffect, useRef, useState } from 'react';
import type { LeaDatabase } from '../types/lea';
import { BACKUP_INTERVAL_MS, encodeCloudBackup } from './backupPolicy';
import type { CloudCopy } from './firebaseClient';
import type { User } from 'firebase/auth';

const CONSENT_KEY = 'lea_cloud_consent_v1';
const INSTALLATION_KEY = 'lea_cloud_installation_v1';
function read(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}
function installation(): string {
  const old = read(INSTALLATION_KEY);
  if (old && /^[a-zA-Z0-9-]{16,64}$/.test(old)) return old;
  const id = crypto.randomUUID();
  localStorage.setItem(INSTALLATION_KEY, id);
  return id;
}
function message(error: unknown) {
  return error instanceof Error ? error.message : 'No se pudo conectar con Firebase.';
}

export function useCloudBackup(db: LeaDatabase, loaded: boolean, parentOpen: boolean) {
  const [client, setClient] = useState<typeof import('./firebaseClient') | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [consent, setConsent] = useState(() => read(CONSENT_KEY));
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('Sin respaldo en la nube');
  const [copies, setCopies] = useState<CloudCopy[]>([]);
  const [lastSaved, setLastSaved] = useState<number | null>(null);
  const latest = useRef(db);
  latest.current = db;
  const activeUid = useRef<string | null>(null);
  const inFlight = useRef(false);
  const lastUploaded = useRef<{uid:string;payload:string}|null>(null);
  const receipt = useRef<{key:string;revision:number|null}|null>(null);
  const enabled = Boolean(user && consent === user.uid);
  const shouldLoad = parentOpen || Boolean(consent);

  useEffect(() => {
    if (!shouldLoad) return;
    let live = true;
    import('./firebaseClient').then(c => {if(live)setClient(c);}).catch(e => {if(live)setStatus(message(e));});
    return () => {live=false;};
  }, [shouldLoad]);

  useEffect(() => {
    if (!client) return;
    const unsubscribe = client.observeAccount(account => {
      activeUid.current = account?.uid ?? null;
      setUser(account);
      setCopies([]);
      setLastSaved(null);
      lastUploaded.current = null;
      receipt.current = null;
      setStatus(account ? 'Cuenta conectada' : 'Sin sesión de Google');
    }, error => setStatus(message(error)));
    return () => {activeUid.current=null;unsubscribe();};
  }, [client]);

  useEffect(() => {
    const changed = (event: StorageEvent) => {
      if (event.key === CONSENT_KEY || event.key === null) setConsent(read(CONSENT_KEY));
    };
    window.addEventListener('storage',changed);
    return () => window.removeEventListener('storage',changed);
  }, []);

  const backupNow = useCallback(async (force = true) => {
    if (!client || !loaded || !user || read(CONSENT_KEY) !== user.uid || activeUid.current !== user.uid || inFlight.current) return;
    if (!navigator.onLine) {setStatus('Sin internet; el progreso sigue guardado en este dispositivo.');return;}
    const uid = user.uid;
    inFlight.current = true;
    try {
      const next = encodeCloudBackup(latest.current);
      if (!force && lastUploaded.current?.uid === uid && lastUploaded.current.payload === next.payload) return;
      setStatus('Guardando respaldo…');
      const id = installation();
      const key = 'lea_cloud_receipt_v1_'+uid+'_'+id;
      if (receipt.current?.key !== key) {
        const value = read(key);
        const parsed = value === null ? null : Number(value);
        receipt.current = {key,revision:parsed!==null&&Number.isSafeInteger(parsed)&&parsed>0?parsed:null};
      }
      await client.uploadCopy(uid, id, next, receipt.current.revision, ()=>activeUid.current===uid&&read(CONSENT_KEY)===uid);
      receipt.current = {key,revision:next.localRevision};
      try {localStorage.setItem(key,String(next.localRevision));} catch {/* a future reload must reconcile before writing */}
      if (activeUid.current !== uid || read(CONSENT_KEY) !== uid) return;
      lastUploaded.current = {uid,payload:next.payload};
      setLastSaved(Date.now());
      setStatus('Respaldo actualizado');
    } catch (e) {
      if (activeUid.current === uid) setStatus(message(e));
    } finally {inFlight.current=false;}
  },[client,loaded,user]);

  useEffect(() => {
    if (!enabled || !loaded) return;
    const attempt = () => {void backupNow(false);};
    const timer = window.setInterval(attempt,BACKUP_INTERVAL_MS);
    window.addEventListener('online',attempt);
    attempt();
    return () => {window.clearInterval(timer);window.removeEventListener('online',attempt);};
  },[enabled,loaded,backupNow]);

  async function signIn() {
    if (!client || busy) return;
    setBusy(true);
    try {await client.loginGoogle();}
    catch(e) {setStatus(message(e));}
    finally {setBusy(false);}
  }
  async function signOut() {
    if (!client || busy) return;
    setBusy(true);
    try {
      localStorage.removeItem(CONSENT_KEY);
      setConsent(null);
      setCopies([]);
      await client.logoutGoogle();
    } catch(e) {setStatus(message(e));}
    finally {setBusy(false);}
  }
  function enable() {
    if (!user) return;
    try {
      installation();
      localStorage.setItem(CONSENT_KEY,user.uid);
      setConsent(user.uid);
      setStatus('Respaldo automático activado');
    } catch(e) {setStatus(message(e));}
  }
  function disable() {
    try {localStorage.removeItem(CONSENT_KEY);setConsent(null);setStatus('Respaldo automático pausado');}
    catch(e){setStatus(message(e));}
  }
  async function refreshCopies() {
    if (!user || !client || busy) return;
    const uid = user.uid;
    setBusy(true);
    try {
      const result = await client.listCopies(uid);
      if (activeUid.current === uid) setCopies(result);
    } catch(e) {if(activeUid.current===uid)setStatus(message(e));}
    finally {setBusy(false);}
  }
  return {ready:Boolean(client),user,enabled,busy,status,copies,lastSaved,signIn,signOut,enable,disable,backupNow,refreshCopies};
}
export type CloudBackupController = ReturnType<typeof useCloudBackup>;
