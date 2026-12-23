import React from 'react';
import type { CloudBackupController } from '../cloud/useCloudBackup';
import { classifyCloudCopy, type CloudCopyCategory } from '../cloud/retentionPolicy';
import { parseBackupJson } from '../storage/storage';

const COPY_CATEGORY_LABELS: Record<CloudCopyCategory, string> = {
  shared: 'Copia compartida',
  current_device: 'Este dispositivo',
  archive: 'Archivo de conflicto',
  other_device: 'Otro dispositivo',
};

export function CloudBackupPanel({cloud}:{cloud:CloudBackupController}) {
  const [consentChecked,setConsentChecked] = React.useState(false);
  const [confirmMerge,setConfirmMerge]=React.useState(false);
  const [confirmShared,setConfirmShared]=React.useState(false);
  const [confirmLocal,setConfirmLocal]=React.useState(false);
  const [pendingDeleteId,setPendingDeleteId]=React.useState<string|null>(null);
  const [downloadError,setDownloadError] = React.useState('');
  React.useEffect(()=>{setConsentChecked(false);setDownloadError('');setConfirmMerge(false);setConfirmShared(false);setConfirmLocal(false);setPendingDeleteId(null);},[cloud.user?.uid]);
  function download(payload:string,id:string) {
    const parsed = parseBackupJson(payload);
    if (!parsed.ok) {setDownloadError('El respaldo no es compatible con esta versión de LEA.');return;}
    setDownloadError('');
    const url = URL.createObjectURL(new Blob([payload],{type:'application/json'}));
    const a = document.createElement('a');
    a.href=url;a.download='lea-nube-'+id.slice(0,8)+'.json';
    document.body.appendChild(a);a.click();a.remove();
    window.setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  const buttonClass='rounded-xl bg-indigo-700 px-3 py-1.5 text-xs font-bold text-white disabled:opacity-50';
  const secondaryBtn='rounded-xl border px-3 py-1.5 text-xs font-bold disabled:opacity-50';
  const preview=cloud.conflictPreview;
  return <section data-testid="cloud-backup" className="lea-parent-card lea-parent-cloud-card space-y-2 rounded-2xl bg-white p-4 shadow-sm text-slate-800">
    <h2 className="text-base font-bold leading-tight">Mi cuenta y respaldo en la nube</h2>
    <p className="text-xs text-slate-600">Opcional, solo para adultos. LEA conserva siempre el guardado local y funciona sin cuenta ni internet.</p>
    {!cloud.user ? <button type="button" disabled={!cloud.ready||cloud.busy} className={buttonClass} onClick={()=>void cloud.signIn()}>Iniciar sesión con Google</button> : <>
      <p className="break-all text-sm font-semibold">{cloud.user.email??'Cuenta de Google conectada'}</p>
      {!cloud.enabled ? <>
        <label className="flex items-start gap-2 text-xs"><input type="checkbox" checked={consentChecked} onChange={e=>setConsentChecked(e.target.checked)}/>Autorizo guardar los perfiles infantiles, preferencias, avances y premios de este dispositivo en Firebase, asociados a mi cuenta de Google.</label>
        <button type="button" className={buttonClass} disabled={!consentChecked||cloud.busy} onClick={cloud.enable}>Activar respaldo automático</button>
      </> : <div className="flex flex-wrap gap-2">
        <button type="button" className={buttonClass} onClick={()=>void cloud.backupNow()}>Respaldar ahora</button>
        <button type="button" className={secondaryBtn} onClick={cloud.disable}>Pausar respaldo</button>
      </div>}
      {cloud.enabled&&<div className="space-y-2 rounded-xl border border-indigo-100 p-2.5">
        <h3 className="text-sm font-bold">Continuar en otros dispositivos</h3>
        <p className="text-xs text-slate-600">Usa la misma cuenta de Google y activa la sincronización en cada equipo. Un dispositivo nuevo sin avances recupera automáticamente la copia compartida al volver a Inicio (su configuración anterior queda archivada). Si ambos equipos tienen avances propios, LEA te permite combinarlos sin duplicar estrellas ni compras, o elegir una copia.</p>
        <label className="flex items-start gap-2 text-xs">
          <input
            type="checkbox"
            data-testid="cloud-keep-local-prefs"
            checked={cloud.keepLocalDevicePrefs}
            onChange={e=>cloud.setKeepLocalDevicePrefs(e.target.checked)}
          />
          <span>Conservar volumen, voz y accesibilidad de este dispositivo al sincronizar</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {cloud.syncEnabled?<button type="button" className={secondaryBtn} onClick={cloud.disableSync}>Pausar sincronización</button>:<button type="button" className={buttonClass} onClick={cloud.enableSync}>Activar sincronización</button>}
          {cloud.syncEnabled&&<button type="button" className={secondaryBtn} disabled={cloud.busy} onClick={()=>void cloud.backupNow(false)}>Comprobar sincronización ahora</button>}
        </div>
        <p role="status" className="text-xs font-medium break-words">{cloud.syncStatus}</p>
        {cloud.syncEnabled&&cloud.conflict&&<div data-testid="cloud-conflict-panel" className="space-y-2 rounded-xl bg-amber-50 p-2.5">
          <p className="text-xs font-bold">Avances diferentes</p>
          <p className="text-xs">LEA archiva las copias anteriores antes de aplicar cualquier decisión. Descarga tus respaldos antes si deseas conservar copia local.</p>
          {preview&&<div data-testid="cloud-reconcile-preview" className="space-y-1.5 rounded-lg border border-amber-200 bg-white p-2 text-xs">
            <p className="font-semibold text-slate-700">
              {preview.mode==='3-way'?'Conciliación con base común (3 vías)':'Conciliación sin base común (2 vías, conservadora)'}
              {preview.duplicatePurchasesPrevented>0?` · ${preview.duplicatePurchasesPrevented} compra(s) duplicada(s) evitada(s)`:''}
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-0.5 pr-2 font-semibold">Métrica</th>
                    <th className="py-0.5 pr-2 font-semibold">Este</th>
                    <th className="py-0.5 pr-2 font-semibold">Nube</th>
                    <th className="py-0.5 font-semibold text-indigo-700">Combinado</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="pr-2">Estrellas</td><td className="pr-2">{preview.localSummary.totalStars}</td><td className="pr-2">{preview.remoteSummary.totalStars}</td><td className="font-bold text-indigo-700">{preview.mergedSummary.totalStars}</td></tr>
                  <tr><td className="pr-2">Niveles</td><td className="pr-2">{preview.localSummary.completedLevels}</td><td className="pr-2">{preview.remoteSummary.completedLevels}</td><td className="font-bold text-indigo-700">{preview.mergedSummary.completedLevels}</td></tr>
                  <tr><td className="pr-2">Sesiones</td><td className="pr-2">{preview.localSummary.sessions}</td><td className="pr-2">{preview.remoteSummary.sessions}</td><td className="font-bold text-indigo-700">{preview.mergedSummary.sessions}</td></tr>
                  <tr><td className="pr-2">Artículos</td><td className="pr-2">{preview.localSummary.earnedItems}</td><td className="pr-2">{preview.remoteSummary.earnedItems}</td><td className="font-bold text-indigo-700">{preview.mergedSummary.earnedItems}</td></tr>
                </tbody>
              </table>
            </div>
            <label className="flex items-start gap-2 pt-0.5 text-xs"><input type="checkbox" checked={confirmMerge} onChange={e=>setConfirmMerge(e.target.checked)}/>Confirmo combinar ambos avances sin duplicar estrellas ni compras y conservando las áreas por reforzar.</label>
            <button type="button" data-testid="cloud-merge-btn" className={buttonClass} disabled={!confirmMerge||cloud.busy} onClick={()=>{setConfirmMerge(false);void cloud.mergeCopies();}}>Archivar ambas copias y combinar avances</button>
          </div>}
          <label className="flex items-start gap-2 text-xs"><input type="checkbox" checked={confirmShared} onChange={e=>setConfirmShared(e.target.checked)}/>Confirmo que quiero continuar con los avances compartidos en lugar de los actuales.</label>
          <button type="button" className={secondaryBtn} disabled={!confirmShared||cloud.busy} onClick={()=>{setConfirmShared(false);void cloud.useSharedCopy();}}>Archivar mis avances y recuperar copia compartida</button>
          <label className="flex items-start gap-2 text-xs"><input type="checkbox" checked={confirmLocal} onChange={e=>setConfirmLocal(e.target.checked)}/>Confirmo que quiero compartir los avances de este dispositivo en lugar de los de la nube.</label>
          <button type="button" className={secondaryBtn} disabled={!confirmLocal||cloud.busy} onClick={()=>{setConfirmLocal(false);void cloud.useLocalCopy();}}>Archivar copia compartida y usar mis avances</button>
        </div>}
      </div>}
      <div className="flex flex-wrap gap-2">
        <button type="button" className={secondaryBtn} disabled={cloud.busy} onClick={()=>void cloud.refreshCopies()}>Ver respaldos de mis dispositivos</button>
        <button type="button" className={secondaryBtn} disabled={cloud.busy} onClick={()=>void cloud.signOut()}>Cerrar sesión</button>
      </div>
      {cloud.copies.map(copy=>{
        const category=classifyCloudCopy(copy.id,cloud.installationId);
        const canDelete=category==='archive'||category==='other_device';
        const confirming=pendingDeleteId===copy.id;
        return <div key={copy.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-indigo-50 p-2.5">
          <div className="min-w-0 text-xs">
            <strong>{COPY_CATEGORY_LABELS[category]}{category==='archive'||category==='other_device'?' · '+copy.id.slice(-6):''}</strong>
            <p className="text-slate-600">{copy.savedAt?new Date(copy.savedAt).toLocaleString('es-MX'):'Fecha no disponible'}</p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button type="button" className={buttonClass} onClick={()=>download(copy.payload,copy.id)}>Descargar JSON</button>
            {canDelete&&!confirming&&<button type="button" className={secondaryBtn} disabled={cloud.busy} onClick={()=>setPendingDeleteId(copy.id)}>Eliminar</button>}
            {canDelete&&confirming&&<>
              <button type="button" className="rounded-xl bg-rose-700 px-2.5 py-1.5 text-xs font-bold text-white disabled:opacity-50" disabled={cloud.busy} onClick={()=>{setPendingDeleteId(null);void cloud.deleteBackupCopy(copy.id);}}>Confirmar</button>
              <button type="button" className={secondaryBtn} disabled={cloud.busy} onClick={()=>setPendingDeleteId(null)}>Cancelar</button>
            </>}
          </div>
        </div>;
      })}
      <p className="text-xs text-slate-600">Retención automática: se conservan hasta 6 archivos recientes y nunca se elimina la copia compartida ni este dispositivo. Para recuperar una copia, descárgala y usa Importar JSON abajo. Cerrar sesión no elimina respaldos ni progreso local.</p>
    </>}
    <p role="status" className="text-xs font-medium break-words">{cloud.status}</p>
    {cloud.lastSaved!==null&&<p className="text-xs">Última confirmación: {new Date(cloud.lastSaved).toLocaleString('es-MX')}</p>}
    {downloadError&&<p role="alert" className="text-xs text-rose-700">{downloadError}</p>}
  </section>;
}
