import { useCallback, useEffect, useRef, useState } from 'react';
import type { LeaDatabase } from '../types/lea';
import { BACKUP_INTERVAL_MS, encodeCloudBackup } from './backupPolicy';
import type { CloudCopy } from './firebaseClient';
import type { User } from 'firebase/auth';
import { canJoinSharedAutomatically, planSync, progressHash, type SyncBase } from './syncPolicy';
import { snapshotDigest } from './snapshotParts';
import { parseBackupJson } from '../storage/storage';
import {
  applyLocalDevicePreferences,
  readKeepLocalDevicePrefs,
  writeKeepLocalDevicePrefs,
} from './devicePreferences';
import { loadBaseSnapshot, saveBaseSnapshot } from './baseSnapshotStore';
import { reconcileDatabases, type ReconcileResult } from './reconcileProgress';
import { makeArchiveCopyId, planRetentionCleanup } from './retentionPolicy';

const CONSENT_KEY = 'lea_cloud_consent_v1';
const SYNC_KEY = 'lea_cloud_sync_v1';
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
function peekInstallationId(): string {
  const old = read(INSTALLATION_KEY);
  return old && /^[a-zA-Z0-9-]{16,64}$/.test(old) ? old : '';
}
function message(error: unknown) {
  return error instanceof Error ? error.message : 'No se pudo conectar con Firebase.';
}

export function useCloudBackup(db: LeaDatabase, loaded: boolean, parentOpen: boolean, safeView: boolean, applyRemote:(incoming:LeaDatabase,expected:LeaDatabase)=>Promise<LeaDatabase|null>) {
  const [client, setClient] = useState<typeof import('./firebaseClient') | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [consent, setConsent] = useState(() => read(CONSENT_KEY));
  const [syncConsent,setSyncConsent]=useState(()=>read(SYNC_KEY));
  const [keepLocalDevicePrefs,setKeepLocalPrefsState]=useState(()=>readKeepLocalDevicePrefs());
  const keepLocalPrefsRef=useRef(keepLocalDevicePrefs);
  keepLocalPrefsRef.current=keepLocalDevicePrefs;
  const [installationId,setInstallationId]=useState(()=>peekInstallationId());
  const [syncStatus,setSyncStatus]=useState('Sin sincronización entre dispositivos');
  const [conflict,setConflict]=useState(false);
  const [conflictPreview,setConflictPreview]=useState<ReconcileResult|null>(null);
  const conflictFingerprint=useRef('');
  const blockedByTab=useRef(false);
  const baseRef=useRef<{uid:string;base:SyncBase|null}|null>(null);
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
  const syncEnabled=Boolean(enabled&&user&&syncConsent===user.uid);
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
      baseRef.current=null;
      conflictFingerprint.current='';
      setConflict(false);
      setConflictPreview(null);
      setSyncStatus(account?'Sincronización pendiente':'Sin sesión de Google');
      setStatus(account ? 'Cuenta conectada' : 'Sin sesión de Google');
    }, error => setStatus(message(error)));
    return () => {activeUid.current=null;unsubscribe();};
  }, [client]);

  useEffect(() => {
    const changed = (event: StorageEvent) => {
      if (event.key === CONSENT_KEY || event.key === null) setConsent(read(CONSENT_KEY));
      if (event.key === SYNC_KEY || event.key === null) setSyncConsent(read(SYNC_KEY));
      if(event.key?.startsWith('lea_cloud_base_v1_')&&baseRef.current&&event.key==='lea_cloud_base_v1_'+baseRef.current.uid) {
        // Another tab has advanced the baseline. Stop this tab instead of reinterpreting stale progress.
        blockedByTab.current=true;
        setConflict(true);setConflictPreview(null);setSyncStatus('Otra pestaña sincronizó. Cierra esta pestaña y vuelve a abrir LEA.');
        try{localStorage.removeItem(SYNC_KEY);}catch{}
        setSyncConsent(null);
      }
    };
    window.addEventListener('storage',changed);
    return () => window.removeEventListener('storage',changed);
  }, []);

  const getBase=useCallback((uid:string):SyncBase|null=>{
    if(baseRef.current?.uid===uid)return baseRef.current.base;
    let base:SyncBase|null=null;
    try{const v=JSON.parse(read('lea_cloud_base_v1_'+uid)??'null');if(v&&typeof v.localHash==='string'&&typeof v.remoteDigest==='string'&&Number.isSafeInteger(v.revision))base=v;}catch{}
    baseRef.current={uid,base};return base;
  },[]);
  const recordBase=useCallback((uid:string,base:SyncBase,snapshot?:LeaDatabase)=>{
    localStorage.setItem('lea_cloud_base_v1_'+uid,JSON.stringify(base));
    baseRef.current={uid,base};
    if(snapshot)void saveBaseSnapshot(uid,snapshot);
  },[]);
  const syncAllowed=useCallback((uid:string)=>!blockedByTab.current&&activeUid.current===uid&&read(CONSENT_KEY)===uid&&read(SYNC_KEY)===uid,[]);
  const pruneOldCopies=useCallback(async(uid:string)=>{
    if(!client||!syncAllowed(uid))return;
    try{
      const currentId=installation();
      const heads=await client.listCopyHeads(uid);
      if(!syncAllowed(uid))return;
      const {toDelete}=planRetentionCleanup(heads,{currentInstallationId:currentId});
      for(const item of toDelete){
        if(!syncAllowed(uid))return;
        await client.deleteCopy(uid,item.id);
      }
    }catch{
      // Retention cleanup is best-effort and must never block sync or lose progress.
    }
  },[client,syncAllowed]);
  const setKeepLocalDevicePrefs=useCallback((keep:boolean)=>{
    writeKeepLocalDevicePrefs(keep);
    keepLocalPrefsRef.current=keep;
    setKeepLocalPrefsState(keep);
    conflictFingerprint.current='';
  },[]);

  const syncShared=useCallback(async(uid:string,local:LeaDatabase)=>{
    if(!client||!syncAllowed(uid))return;
    try{
      const ignoreDevicePreferences=keepLocalPrefsRef.current;
      const hash=await progressHash(local,{ignoreDevicePreferences});
      const base=getBase(uid);
      const remote=await client.readCopyHead(uid,client.SHARED_ID);
      if(!syncAllowed(uid)||latest.current!==local)return;
      const decision=planSync(hash,remote,base);
      if(decision==='conflict'){
        const fingerprint=hash+':'+(remote?.digest??'missing')+':'+(remote?.localRevision??0)+':'+(ignoreDevicePreferences?'1':'0');
        if(conflictFingerprint.current===fingerprint){setConflict(true);return;}
        // Matching semantic contents can safely establish a common baseline, even after reinstall.
        const copy=remote?await client.readCopy(uid,client.SHARED_ID):null;
        if(!syncAllowed(uid)||latest.current!==local)return;
        const parsed=copy?parseBackupJson(copy.payload):null;
        if(copy&&parsed?.ok&&await progressHash(parsed.data,{ignoreDevicePreferences})===hash&&syncAllowed(uid)&&latest.current===local){
          recordBase(uid,{localHash:hash,remoteDigest:copy.digest,revision:copy.localRevision},local);
          conflictFingerprint.current='';setConflict(false);setConflictPreview(null);setSyncStatus('Dispositivos sincronizados');return;
        }
        if(copy&&parsed?.ok&&!base&&canJoinSharedAutomatically(local)){
          // Preserve even the initial setup/preferences, then join the existing shared profile.
          // Recheck both sides after the network write; never replace progress that appeared meanwhile.
          if(!safeView){setSyncStatus('Hay avances compartidos; se recuperarán al volver a Inicio.');return;}
          await client.uploadCopy(uid,makeArchiveCopyId(),encodeCloudBackup(local),null,()=>syncAllowed(uid));
          const head=await client.readCopyHead(uid,client.SHARED_ID);
          if(!head||head.digest!==copy.digest||head.localRevision!==copy.localRevision||!syncAllowed(uid)||latest.current!==local)return;
          const incoming=applyLocalDevicePreferences(parsed.data,local,ignoreDevicePreferences);
          const restored=await applyRemote(incoming,local);
          if(!restored){setSyncStatus('Hay avances nuevos; se aplicarán al volver a Inicio.');return;}
          if(!syncAllowed(uid))return;
          recordBase(uid,{localHash:await progressHash(restored,{ignoreDevicePreferences}),remoteDigest:copy.digest,revision:copy.localRevision},restored);
          conflictFingerprint.current='';setConflict(false);setConflictPreview(null);setSyncStatus('Avances compartidos recuperados; configuración anterior archivada.');
          void pruneOldCopies(uid);
          return;
        }
        if(copy&&parsed?.ok){
          const baseSnapshot=await loadBaseSnapshot(uid);
          if(!syncAllowed(uid)||latest.current!==local)return;
          setConflictPreview(reconcileDatabases(local,parsed.data,baseSnapshot,{keepLocalDevicePrefs:ignoreDevicePreferences}));
        }else{
          setConflictPreview(null);
        }
        conflictFingerprint.current=fingerprint;
        setConflict(true);setSyncStatus('Hay avances diferentes. Se conservaron las copias; un adulto puede combinarlas o elegir una.');return;
      }
      if(decision==='idle'){setConflict(false);setConflictPreview(null);setSyncStatus('Dispositivos sincronizados');return;}
      if(decision==='initialize'||decision==='upload'){
        const next=encodeCloudBackup(local);
        next.localRevision=Math.max(Date.now(),(remote?.localRevision??0)+1);
        const digest=await snapshotDigest(next.payload);
        if(!syncAllowed(uid)||latest.current!==local)return;
        const revision=await client.uploadCopy(uid,client.SHARED_ID,next,remote?.localRevision??null,()=>syncAllowed(uid));
        if(!syncAllowed(uid))return;
        recordBase(uid,{localHash:hash,remoteDigest:digest,revision},local);
        setConflict(false);setConflictPreview(null);setSyncStatus('Avances compartidos actualizados');return;
      }
      const copy=await client.readCopy(uid,client.SHARED_ID);
      if(!copy||!syncAllowed(uid)||latest.current!==local)return;
      const parsed=parseBackupJson(copy.payload);
      if(!parsed.ok)throw new Error(parsed.error);
      const incoming=applyLocalDevicePreferences(parsed.data,local,ignoreDevicePreferences);
      const restored=await applyRemote(incoming,local);
      if(!restored){setSyncStatus('Hay avances nuevos en la nube; se aplicarán al volver a Inicio.');return;}
      if(!syncAllowed(uid))return;
      recordBase(uid,{localHash:await progressHash(restored,{ignoreDevicePreferences}),remoteDigest:copy.digest,revision:copy.localRevision},restored);
      setConflict(false);setConflictPreview(null);setSyncStatus('Avances de otro dispositivo recuperados');
    }catch(e){if(syncAllowed(uid))setSyncStatus(message(e));}
  },[client,applyRemote,getBase,recordBase,syncAllowed,safeView,pruneOldCopies]);

  const backupNow = useCallback(async (force = true) => {
    if (!client || !loaded || !user || read(CONSENT_KEY) !== user.uid || activeUid.current !== user.uid || inFlight.current) return;
    if (!navigator.onLine) {setStatus('Sin internet; el progreso sigue guardado en este dispositivo.');return;}
    const uid = user.uid;
    inFlight.current = true;
    const local=latest.current;
    try {
      const next = encodeCloudBackup(local);
      if (!force && lastUploaded.current?.uid === uid && lastUploaded.current.payload === next.payload) return;
      setStatus('Guardando respaldo…');
      const id = installation();
      setInstallationId(id);
      const key = 'lea_cloud_receipt_v1_'+uid+'_'+id;
      if (receipt.current?.key !== key) {
        const value = read(key);
        const parsed = value === null ? null : Number(value);
        receipt.current = {key,revision:parsed!==null&&Number.isSafeInteger(parsed)&&parsed>0?parsed:null};
      }
      const revision=await client.uploadCopy(uid, id, next, receipt.current.revision, ()=>activeUid.current===uid&&read(CONSENT_KEY)===uid);
      receipt.current = {key,revision};
      try {localStorage.setItem(key,String(revision));} catch {/* a future reload must reconcile before writing */}
      if (activeUid.current !== uid || read(CONSENT_KEY) !== uid) return;
      lastUploaded.current = {uid,payload:next.payload};
      setLastSaved(Date.now());
      setStatus('Respaldo actualizado');
    } catch (e) {
      if (activeUid.current === uid) setStatus(message(e));
    } finally {
      // A stale receipt or failed device backup must not block shared progress.
      try {if(activeUid.current===uid&&navigator.onLine)await syncShared(uid,latest.current);}
      finally {inFlight.current=false;}
    }
  },[client,loaded,user,syncShared]);

  useEffect(() => {
    if (!enabled || !loaded) return;
    const attempt = () => {void backupNow(false);};
    const timer = window.setInterval(attempt,BACKUP_INTERVAL_MS);
    const visible=()=>{if(document.visibilityState==='visible')attempt();};
    window.addEventListener('online',attempt);
    window.addEventListener('focus',attempt);
    document.addEventListener('visibilitychange',visible);
    attempt();
    return () => {window.clearInterval(timer);window.removeEventListener('online',attempt);window.removeEventListener('focus',attempt);document.removeEventListener('visibilitychange',visible);};
  },[enabled,loaded,backupNow,syncEnabled]);

  // Promptly push completed sessions and pull when returning to a safe view.
  // Coalesce successive local changes; retain the periodic retry as a fallback.
  useEffect(()=>{
    if(!enabled||!loaded||!syncEnabled||!safeView)return;
    const timer=window.setTimeout(()=>void backupNow(false),1000);
    return ()=>window.clearTimeout(timer);
  },[db,enabled,loaded,syncEnabled,safeView,backupNow]);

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
      localStorage.removeItem(SYNC_KEY);
      setSyncConsent(null);
      setConsent(null);
      setCopies([]);
      setConflictPreview(null);
      await client.logoutGoogle();
    } catch(e) {setStatus(message(e));}
    finally {setBusy(false);}
  }
  function enable() {
    if (!user) return;
    try {
      setInstallationId(installation());
      localStorage.setItem(CONSENT_KEY,user.uid);
      setConsent(user.uid);
      setStatus('Respaldo automático activado');
    } catch(e) {setStatus(message(e));}
  }
  function disable() {
    try {localStorage.removeItem(CONSENT_KEY);localStorage.removeItem(SYNC_KEY);setSyncConsent(null);setConsent(null);setConflictPreview(null);setStatus('Respaldo automático pausado');}
    catch(e){setStatus(message(e));}
  }
  function enableSync(){
    if(!user||!enabled)return;
    if(blockedByTab.current){setSyncStatus('Cierra esta pestaña y vuelve a abrir LEA antes de activar la sincronización.');return;}
    try{localStorage.setItem(SYNC_KEY,user.uid);setSyncConsent(user.uid);setSyncStatus('Comprobando avances compartidos…');}
    catch(e){setSyncStatus(message(e));}
  }
  function disableSync(){
    try{localStorage.removeItem(SYNC_KEY);setSyncConsent(null);setConflict(false);setConflictPreview(null);setSyncStatus('Sincronización pausada');}
    catch(e){setSyncStatus(message(e));}
  }
  async function mergeCopies(){
    if(!client||!user||!syncEnabled||inFlight.current||!parentOpen)return;
    const uid=user.uid,local=latest.current;
    const ignoreDevicePreferences=keepLocalPrefsRef.current;
    inFlight.current=true;setBusy(true);
    try{
      const copy=await client.readCopy(uid,client.SHARED_ID);
      if(!copy)throw new Error('No existe una copia compartida.');
      const parsed=parseBackupJson(copy.payload);if(!parsed.ok)throw new Error(parsed.error);
      if(!syncAllowed(uid)||latest.current!==local)return;
      // Archive BOTH snapshots separately before mutating the shared copy or local storage.
      await client.uploadCopy(uid,makeArchiveCopyId(),encodeCloudBackup(local),null,()=>syncAllowed(uid));
      await client.uploadCopy(uid,makeArchiveCopyId(),{payload:copy.payload,localRevision:Math.max(1,copy.localRevision)},null,()=>syncAllowed(uid));
      const head=await client.readCopyHead(uid,client.SHARED_ID);
      if(!head||head.digest!==copy.digest||head.localRevision!==copy.localRevision||!syncAllowed(uid)||latest.current!==local)throw new Error('Los avances cambiaron durante la conciliación; intenta de nuevo.');
      const baseSnapshot=await loadBaseSnapshot(uid);
      if(!syncAllowed(uid)||latest.current!==local)return;
      const {merged}=reconcileDatabases(local,parsed.data,baseSnapshot,{keepLocalDevicePrefs:ignoreDevicePreferences});
      const next=encodeCloudBackup(merged);
      next.localRevision=Math.max(Date.now(),copy.localRevision+1);
      const digest=await snapshotDigest(next.payload);
      const revision=await client.uploadCopy(uid,client.SHARED_ID,next,copy.localRevision,()=>syncAllowed(uid));
      if(!syncAllowed(uid))return;
      const restored=await applyRemote(merged,local);
      if(!restored){
        setConflictPreview(null);
        throw new Error('Los avances combinados ya están en la nube; vuelve a Inicio para aplicarlos localmente.');
      }
      if(!syncAllowed(uid))return;
      recordBase(uid,{localHash:await progressHash(restored,{ignoreDevicePreferences}),remoteDigest:digest,revision},restored);
      conflictFingerprint.current='';setConflict(false);setConflictPreview(null);
      setSyncStatus('Avances combinados sin duplicar; ambas copias anteriores quedaron archivadas.');
      void pruneOldCopies(uid);
    }catch(e){if(syncAllowed(uid))setSyncStatus(message(e));}
    finally{inFlight.current=false;setBusy(false);}
  }
  async function useSharedCopy(){
    if(!client||!user||!syncEnabled||inFlight.current||!parentOpen)return;
    const uid=user.uid,local=latest.current;
    const ignoreDevicePreferences=keepLocalPrefsRef.current;
    inFlight.current=true;setBusy(true);
    try{
      const copy=await client.readCopy(uid,client.SHARED_ID);
      if(!copy)throw new Error('No existe una copia compartida.');
      const parsed=parseBackupJson(copy.payload);if(!parsed.ok)throw new Error(parsed.error);
      if(!syncAllowed(uid)||latest.current!==local)return;
      // Preserve a separate conflict archive before replacing any local data.
      const archive=encodeCloudBackup(local);
      await client.uploadCopy(uid,makeArchiveCopyId(),archive,null,()=>syncAllowed(uid));
      const head=await client.readCopyHead(uid,client.SHARED_ID);
      if(!head||head.digest!==copy.digest||head.localRevision!==copy.localRevision||!syncAllowed(uid)||latest.current!==local)throw new Error('Los avances cambiaron durante la recuperación; intenta de nuevo.');
      const incoming=applyLocalDevicePreferences(parsed.data,local,ignoreDevicePreferences);
      const restored=await applyRemote(incoming,local);
      if(!restored)throw new Error('No se pudo recuperar la copia. El respaldo anterior se conservó.');
      if(!syncAllowed(uid))return;
      recordBase(uid,{localHash:await progressHash(restored,{ignoreDevicePreferences}),remoteDigest:copy.digest,revision:copy.localRevision},restored);
      conflictFingerprint.current='';setConflict(false);setConflictPreview(null);
      setSyncStatus('Copia compartida recuperada; la anterior quedó archivada.');
      void pruneOldCopies(uid);
    }catch(e){if(syncAllowed(uid))setSyncStatus(message(e));}
    finally{inFlight.current=false;setBusy(false);}
  }
  async function useLocalCopy(){
    if(!client||!user||!syncEnabled||inFlight.current||!parentOpen)return;
    const uid=user.uid,local=latest.current;
    const ignoreDevicePreferences=keepLocalPrefsRef.current;
    inFlight.current=true;setBusy(true);
    try{
      const copy=await client.readCopy(uid,client.SHARED_ID);
      if(!syncAllowed(uid)||latest.current!==local)return;
      if(copy) {
        // Never replace another device's shared progress until its prior copy is archived.
        await client.uploadCopy(uid,makeArchiveCopyId(),{payload:copy.payload,localRevision:Math.max(1,copy.localRevision)},null,()=>syncAllowed(uid));
      }
      if(!syncAllowed(uid)||latest.current!==local)throw new Error('Los avances cambiaron durante la recuperación; intenta de nuevo.');
      const next=encodeCloudBackup(local);
      next.localRevision=Math.max(Date.now(),(copy?.localRevision??0)+1);
      const digest=await snapshotDigest(next.payload);
      const hash=await progressHash(local,{ignoreDevicePreferences});
      if(!syncAllowed(uid)||latest.current!==local)return;
      const revision=await client.uploadCopy(uid,client.SHARED_ID,next,copy?.localRevision??null,()=>syncAllowed(uid));
      if(!syncAllowed(uid))return;
      recordBase(uid,{localHash:hash,remoteDigest:digest,revision},local);
      conflictFingerprint.current='';setConflict(false);setConflictPreview(null);
      setSyncStatus('Avances locales compartidos; la copia anterior quedó archivada si existía.');
      void pruneOldCopies(uid);
    }catch(e){if(syncAllowed(uid))setSyncStatus(message(e));}
    finally{inFlight.current=false;setBusy(false);}
  }
  async function deleteBackupCopy(copyId: string) {
    if (!user || !client || busy) return;
    const uid = user.uid;
    const currentId = peekInstallationId();
    if (copyId === client.SHARED_ID || (currentId && copyId === currentId)) {
      setStatus('No se puede eliminar la copia compartida ni el respaldo activo de este dispositivo.');
      return;
    }
    setBusy(true);
    try {
      await client.deleteCopy(uid, copyId);
      if (activeUid.current === uid) {
        setCopies(prev => prev.filter(c => c.id !== copyId));
        setStatus('Copia antigua eliminada.');
      }
    } catch (e) {
      if (activeUid.current === uid) setStatus(message(e));
    } finally {
      setBusy(false);
    }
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
  return {
    ready:Boolean(client),
    user,
    enabled,
    busy,
    status,
    copies,
    lastSaved,
    signIn,
    signOut,
    enable,
    disable,
    backupNow,
    refreshCopies,
    syncEnabled,
    syncStatus,
    conflict,
    conflictPreview,
    keepLocalDevicePrefs,
    setKeepLocalDevicePrefs,
    installationId,
    enableSync,
    disableSync,
    mergeCopies,
    useSharedCopy,
    useLocalCopy,
    deleteBackupCopy,
  };
}
export type CloudBackupController = ReturnType<typeof useCloudBackup>;
