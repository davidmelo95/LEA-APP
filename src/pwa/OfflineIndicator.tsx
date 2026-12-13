import React from 'react';
import { useOnlineStatus } from './usePWAInstall';

/** Offline is a normal mode of play, not a modal error. Never cover game controls. */
export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  return <span role="status" aria-live="polite" className="sr-only">{isOnline ? '' : 'Modo sin internet activo. Tu progreso se guarda en el dispositivo.'}</span>;
};
