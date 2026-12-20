import React from 'react';
import type { CloudBackupController } from '../cloud/useCloudBackup';
import { parseBackupJson } from '../storage/storage';

export function CloudBackupPanel({cloud}:{cloud:CloudBackupController}) {
  const [consentChecked,setConsentChecked] = React.useState(false);
  const [confirmShared,setConfirmShared]=React.useState(false);
  const [confirmLocal,setConfirmLocal]=React.useState(false);
  const [downloadError,setDownloadError] = React.useState('');
  React.useEffect(()=>{setConsentChecked(false);setDownloadError('');setConfirmShared(false);setConfirmLocal(false);},[cloud.user?.uid]);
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
  return <section data-testid="cloud-backup" className="lea-parent-card lea-parent-cloud-card space-y-2 rounded-2xl bg-white p-4 shadow-sm text-slate-800">
    <h2 className="text-base font-bold leading-tight">Mi cuenta y respaldo en la nube</h2>
    <p className="text-xs text-slate-600">Opcional, solo para adultos. LEA conserva siempre el guardado local y funciona sin cuenta ni internet.</p>
    {!cloud.user ? <button type="button" disabled={!cloud.ready||cloud.busy} className={buttonClass} onClick={()=>void cloud.signIn()}>Iniciar sesión con Google</button> : <>
      <p className="break-all text-sm font-semibold">{cloud.user.email??'Cuenta de Google conectada'}</p>
      {!cloud.enabled ? <>
        <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={consentChecked} onChange={e=>setConsentChecked(e.target.checked)}/>Autorizo guardar los perfiles infantiles, preferencias, avances y premios de este dispositivo en Firebase, asociados a mi cuenta de Google.</label>
        <button type="button" className={buttonClass} disabled={!consentChecked||cloud.busy} onClick={cloud.enable}>Activar respaldo automático</button>
      </> : <div className="flex flex-wrap gap-2">
        <button type="button" className={buttonClass} onClick={()=>void cloud.backupNow()}>Respaldar ahora</button>
        <button type="button" className="rounded-xl border px-3 py-2 font-bold" onClick={cloud.disable}>Pausar respaldo</button>
      </div>}
      {cloud.enabled&&<div className="space-y-2 rounded-xl border border-indigo-100 p-3">
        <h3 className="font-bold">Continuar en otros dispositivos</h3>
        <p className="text-sm">Usa la misma cuenta de Google y activa la sincronización en cada equipo. Un dispositivo nuevo sin avances recupera automáticamente la copia compartida al volver a Inicio (su configuración anterior queda archivada). Si ya tiene avances propios, LEA pide una decisión antes de sustituirlos.</p>
        {cloud.syncEnabled?<button type="button" className="rounded-xl border px-3 py-2 font-bold" onClick={cloud.disableSync}>Pausar sincronización</button>:<button type="button" className={buttonClass} onClick={cloud.enableSync}>Activar sincronización</button>}
        {cloud.syncEnabled&&<button type="button" className="rounded-xl border px-3 py-2 font-bold" disabled={cloud.busy} onClick={()=>void cloud.backupNow(false)}>Comprobar sincronización ahora</button>}
        <p role="status" className="text-sm break-words">{cloud.syncStatus}</p>
        {cloud.syncEnabled&&cloud.conflict&&<div className="space-y-2 rounded-xl bg-amber-50 p-3">
          <p className="text-sm font-bold">Avances diferentes</p>
          <p className="text-sm">Puedes elegir la copia local o la compartida; LEA archiva la copia que no se elija. Los avances no se suman automáticamente. Revisa y descarga tus respaldos antes de elegir.</p>
          <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={confirmShared} onChange={e=>setConfirmShared(e.target.checked)}/>Confirmo que quiero continuar con los avances compartidos en lugar de los actuales.</label>
          <button type="button" className={buttonClass} disabled={!confirmShared||cloud.busy} onClick={()=>{setConfirmShared(false);void cloud.useSharedCopy();}}>Archivar mis avances y recuperar copia compartida</button>
          <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={confirmLocal} onChange={e=>setConfirmLocal(e.target.checked)}/>Confirmo que quiero compartir los avances de este dispositivo en lugar de los de la nube.</label>
          <button type="button" className={buttonClass} disabled={!confirmLocal||cloud.busy} onClick={()=>{setConfirmLocal(false);void cloud.useLocalCopy();}}>Archivar copia compartida y usar mis avances</button>
        </div>}
      </div>}
      <div className="flex flex-wrap gap-2">
        <button type="button" className="rounded-xl border px-3 py-2 font-bold" disabled={cloud.busy} onClick={()=>void cloud.refreshCopies()}>Ver respaldos de mis dispositivos</button>
        <button type="button" className="rounded-xl border px-3 py-2 font-bold" disabled={cloud.busy} onClick={()=>void cloud.signOut()}>Cerrar sesión</button>
      </div>
      {cloud.copies.map(copy=><div key={copy.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-indigo-50 p-3">
        <div className="text-sm"><strong>{copy.id==='shared-progress-v1'?'Copia compartida':'Copia '+copy.id.slice(0,8)}</strong><p>{copy.savedAt?new Date(copy.savedAt).toLocaleString('es-MX'):'Fecha no disponible'}</p></div>
        <button type="button" className={buttonClass} onClick={()=>download(copy.payload,copy.id)}>Descargar JSON</button>
      </div>)}
      <p className="text-xs text-slate-600">Para recuperar una copia, descárgala y usa Importar JSON abajo. Exporta primero tus datos actuales. Si ambos dispositivos cambiaron desde su última sincronización, se conservan copias separadas en vez de sumar los avances. Cerrar sesión no elimina respaldos ni progreso local.</p>
    </>}
    <p role="status" className="text-sm font-medium break-words">{cloud.status}</p>
    {cloud.lastSaved!==null&&<p className="text-xs">Última confirmación: {new Date(cloud.lastSaved).toLocaleString('es-MX')}</p>}
    {downloadError&&<p role="alert" className="text-sm text-rose-700">{downloadError}</p>}
  </section>;
}
