import React, { useState } from 'react';
import { Download, CheckCircle2, Share, X } from 'lucide-react';
import { usePWAInstall } from './usePWAInstall';

interface Props {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<Props> = ({ compact = false }) => {
  const { canInstall, isInstalled, isIOS, promptInstall } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    if (compact) return null;
    return (
      <div className="inline-flex items-center gap-2 rounded-2xl bg-emerald-100 px-4 py-2.5 text-sm font-bold text-emerald-800">
        <CheckCircle2 className="h-5 w-5" />
        LEA ya está instalada en este dispositivo
      </div>
    );
  }

  if (!canInstall && !isIOS) {
    if (compact) return null;
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
        Para instalar en tablet Android o computadora, abre el menú del navegador y elige{' '}
        <strong className="text-slate-800">“Instalar aplicación”</strong> o{' '}
        <strong className="text-slate-800">“Agregar a pantalla principal”</strong>.
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          if (canInstall) {
            promptInstall();
          } else if (isIOS) {
            setShowIOSGuide(true);
          }
        }}
        className={`lea-btn-tactile inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 font-bold text-white ${
          compact ? 'px-3.5 py-2 text-sm' : 'min-h-12 px-5 py-3 text-base'
        }`}
      >
        <Download className="h-5 w-5" />
        Instalar LEA
      </button>

      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Cómo instalar LEA en iPad o iPhone"
        >
          <div className="lea-card w-full max-w-md p-6">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xl font-bold text-slate-800">Instalar en iPad o iPhone</h3>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Cerrar instrucciones"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <ol className="mt-4 space-y-3 text-base text-slate-700">
              <li className="flex items-start gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                  1
                </span>
                <span>
                  Toca el botón <Share className="mx-1 inline h-4 w-4 text-indigo-600" />{' '}
                  <strong>Compartir</strong> en la barra de Safari.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                  2
                </span>
                <span>
                  Elige <strong>“Agregar a pantalla de inicio”</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                  3
                </span>
                <span>Pulsa <strong>“Agregar”</strong> para abrir LEA a pantalla completa y sin internet.</span>
              </li>
            </ol>
          </div>
        </div>
      )}
    </>
  );
};
