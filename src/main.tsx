import React from 'react';
import ReactDOM from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App';
import { LandscapeGate } from './components/LandscapeGate';
import './index.css';

// Register Service Worker safely for offline PWA support
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  try {
    registerSW({
      immediate: true,
      onRegisteredSW(_swUrl, registration) {
        if (registration) {
          registration.update().catch(() => {});
        }
      },
      onRegisterError() {
        // Non-blocking fallback when SW is restricted in preview frames
      },
    });
  } catch {
    // ignore
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LandscapeGate><App /></LandscapeGate>
  </React.StrictMode>,
);
