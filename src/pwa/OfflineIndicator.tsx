import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from './usePWAInstall';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-3 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-2xl bg-slate-900/90 px-4 py-2 text-sm font-bold text-amber-200 shadow-lg backdrop-blur-xs"
    >
      <WifiOff className="h-4 w-4 shrink-0" />
      Modo sin internet activo · tu progreso se guarda en el dispositivo
    </div>
  );
};
